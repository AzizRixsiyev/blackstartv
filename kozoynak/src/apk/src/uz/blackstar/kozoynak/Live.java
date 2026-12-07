package uz.blackstar.kozoynak;

import android.content.Context;
import android.media.AudioAttributes;
import android.media.AudioDeviceInfo;
import android.media.AudioFormat;
import android.media.AudioManager;
import android.media.AudioRecord;
import android.media.AudioTrack;
import android.media.MediaRecorder;
import android.os.Build;
import android.util.Base64;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Jonli tarjima (Gemini Live Translate): mikrofon oqimi ikki sessiyaga ketadi.
 *  A: istalgan tildan → o'zbekcha, ko'zoynakda eshitiladi (o'zbekcha gapda jim turadi).
 *  B: o'zbekchadan → suhbatdosh tiliga, telefon karnayidan (chet tildagi gapda jim turadi).
 */
public class Live {
    public interface Cb { void state(String s); void text(boolean mine, String heard, String translated); void failed(String why); }

    private final Context ctx;
    private final Cb cb;
    private volatile boolean on = false;
    private Ws wsA, wsB;
    private Player pA, pB;
    private Thread mic;
    private String other = "en";
    private final StringBuilder inA = new StringBuilder(), outA = new StringBuilder(), inB = new StringBuilder(), outB = new StringBuilder();
    private int retries = 0;
    // Til aniqlash: har oqim (0=A, 1=B) va umumiy (ikkala oqim bir xil ovozni eshitadi)
    private final String[] lang = {"", ""}; private final long[] langAt = {0, 0};
    private volatile String sLang = ""; private volatile long sLangAt = 0;
    private final long[] lastAudio = {0, 0}, freshAfter = {0, 0};
    private final java.io.ByteArrayOutputStream[] hold = {new java.io.ByteArrayOutputStream(), new java.io.ByteArrayOutputStream()};
    private final long[] holdT = {0, 0};
    private final boolean[] segOk = {false, false};
    private final boolean[] echo = {false, false};
    // Rejim: Tinglash (faqat → o'zbekcha, ko'zoynakda) yoki Suhbat (o'z gapingiz — tugma bilan)
    public static volatile Live cur;
    private volatile boolean talkMode = true, myTurn = false, heard = false;
    private volatile long turnStart = 0, lastVoice = 0;

    public boolean talk() { return talkMode; }
    public boolean turn() { return myTurn; }
    private String idle() { return talkMode ? "talk" : "listen"; }

    /** Rejimni almashtirish (ko'zoynakda uzoq bosish yoki ilovadan) */
    public void setMode(boolean talk) {
        talkMode = talk; myTurn = false;
        Net.prefs(ctx).edit().putString("liveMode", talk ? "talk" : "listen").apply();
        cb.state(idle());
    }

    /** «Men gapiraman»: o'zbekcha gapingiz suhbatdosh tiliga. Yana bosilsa — tugatadi. */
    public void myTurn() {
        if (!on) return;
        if (!talkMode) { talkMode = true; Net.prefs(ctx).edit().putString("liveMode", "talk").apply(); }
        if (myTurn) { myTurn = false; cb.state(idle()); return; }
        heard = false; turnStart = System.currentTimeMillis(); myTurn = true;
        cb.state("me");
    }

    /** Holat kodini ekranga yoziladigan matnga aylantiradi */
    public static String label(String st) {
        if ("listen".equals(st)) return "✅ 🎬 Tinglash: chet tildagi gap ko'zoynakda o'zbekcha eshitiladi";
        if ("talk".equals(st)) return "✅ 🗣 Suhbat: u gapirsa — tarjima ko'zoynakda. O'zingiz gapirish uchun ko'zoynakni 2 marta bosing yoki «Men gapiraman»";
        if ("me".equals(st)) return "✅ 🎙 Siz gapiring (o'zbekcha) — to'xtasangiz o'zi tarjima qiladi";
        if ("speak".equals(st)) return "✅ 🔊 Tarjima telefondan aytilmoqda...";
        return st;
    }

    public Live(Context c, Cb callback) { ctx = c.getApplicationContext(); cb = callback; }

    public boolean running() { return on; }

    public void start(String otherLang) {
        if (on) return;
        on = true; retries = 0; other = otherLang; cur = this; myTurn = false;
        talkMode = !"listen".equals(Net.prefs(ctx).getString("liveMode", "talk"));
        pA = new Player(false); pB = new Player("phone".equals(Net.prefs(ctx).getString("myOut", "phone")));
        connect();
    }

    public void stop() {
        on = false; myTurn = false;
        if (cur == this) cur = null;
        if (wsA != null) wsA.close();
        if (wsB != null) wsB.close();
        if (pA != null) pA.release();
        if (pB != null) pB.release();
    }

    private void connect() {
        cb.state("Ulanmoqda...");
        new Thread(() -> {
            try {
                JSONObject r = Net.post(ctx, "/live", new JSONObject().put("uses", 2));
                if (r == null || !r.has("token")) { fail(r == null ? "Internet yo'q" : r.optString("msg", "Jonli tarjima ishlamadi")); return; }
                String url = "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage." + r.optString("api", "v1beta")
                    + ".GenerativeService.BidiGenerateContentConstrained?access_token=" + java.net.URLEncoder.encode(r.getString("token"), "UTF-8");
                String model = r.optString("model", "gemini-3.5-live-translate-preview");
                wsA = session(url, model, "uz", true);
                wsB = session(url, model, other, false);
                if (mic == null || !mic.isAlive()) { mic = new Thread(this::micLoop, "kz-live-mic"); mic.start(); }
            } catch (Exception e) { fail(String.valueOf(e.getMessage())); }
        }).start();
    }

    private void fail(String why) {
        if (!on) return;
        if (retries++ < 3) { try { Thread.sleep(800); } catch (Exception e) { } connect(); return; }
        on = false; cb.failed(why);
    }

    private Ws session(String url, final String model, final String target, final boolean toUz) {
        final Ws[] ref = new Ws[1];
        ref[0] = new Ws(new Ws.L() {
            public void open() {
                try {
                    JSONObject tc = new JSONObject().put("targetLanguageCode", target).put("echoTargetLanguage", false);
                    JSONObject setup = new JSONObject().put("model", "models/" + model)
                        .put("generationConfig", new JSONObject().put("responseModalities", new JSONArray().put("AUDIO")).put("translationConfig", tc))
                        .put("inputAudioTranscription", new JSONObject()).put("outputAudioTranscription", new JSONObject());
                    ref[0].send(new JSONObject().put("setup", setup).toString());
                } catch (Exception e) { }
            }
            public void text(String msg) {
                try {
                    JSONObject m = new JSONObject(msg);
                    if (m.has("setupComplete")) { retries = 0; if (toUz) cb.state(myTurn ? "me" : idle()); return; }
                    if (m.has("error")) { cb.state("Xato: " + m.optJSONObject("error").optString("message")); return; }
                    JSONObject sc = m.optJSONObject("serverContent");
                    if (sc == null) return;
                    StringBuilder in = toUz ? inA : inB, out = toUz ? outA : outB;
                    JSONObject it = sc.optJSONObject("inputTranscription"), ot = sc.optJSONObject("outputTranscription");
                    final int k = toUz ? 0 : 1;
                    long now = System.currentTimeMillis();
                    if (it != null) {
                        String t = it.optString("text");
                        in.append(t);
                        String d = detect(it.optString("languageCode", ""), t);
                        if (!d.isEmpty()) { lang[k] = d; langAt[k] = now; sLang = d; sLangAt = now; }
                    }
                    if (ot != null) out.append(ot.optString("text"));
                    // Aks-sado: tarjima asl gapning o'zi bo'lsa (o'zbekcha gap o'zbekchaga) — darhol o'chiramiz
                    if (toUz && !echo[0] && similar(in.toString(), out.toString())) { echo[0] = true; hold[0].reset(); pA.cut(); }
                    JSONObject mt = sc.optJSONObject("modelTurn");
                    JSONArray parts = mt == null ? null : mt.optJSONArray("parts");
                    for (int i = 0; parts != null && i < parts.length(); i++) {
                        JSONObject d = parts.getJSONObject(i).optJSONObject("inlineData");
                        if (d == null) continue;
                        byte[] pcm = Base64.decode(d.optString("data"), Base64.DEFAULT);
                        // tanaffusdan keyingi yangi ovoz bo'lagi — tilini yangidan aniqlaymiz
                        if (now - lastAudio[k] > 700) { freshAfter[k] = lastAudio[k]; segOk[k] = false; echo[k] = false; hold[k].reset(); holdT[k] = now; }
                        lastAudio[k] = now;
                        hold[k].write(pcm, 0, pcm.length);
                    }
                    // Qaror: shu bo'lakdan keyin kelgan til ma'lumoti bo'yicha
                    String lg = curLang(k);
                    boolean wanted;
                    if (!toUz) wanted = true;   // B faqat «Men gapiraman» paytida eshitadi — hammasi kerak
                    else if (echo[0]) wanted = false;
                    else if (!lg.isEmpty()) {
                        boolean isUz = lg.startsWith("uz");
                        wanted = toUz ? !isUz : isUz;
                    } else {
                        // til hali noma'lum: 2.5 s kutamiz, keyin A eshittiradi, B jim
                        wanted = toUz && hold[k].size() > 0 && now - holdT[k] > 2500;
                        if (!wanted) { if (toUz ? false : now - holdT[k] > 2500) hold[k].reset(); }
                    }
                    if (hold[k].size() > 0 && (!lg.isEmpty() || wanted || echo[k])) {
                        if (wanted) { byte[] b = hold[k].toByteArray(); (toUz ? pA : pB).write(b); segOk[k] = true; }
                        hold[k].reset();
                    }
                    if (!lg.isEmpty() && !wanted) segOk[k] = false;
                    if ((sc.optBoolean("turnComplete") || sc.optBoolean("generationComplete") || out.length() > 140) && out.length() > 0) {
                        String lgt = curLang(toUz ? 0 : 1);
                        boolean show = !toUz || ((lgt.isEmpty() || !lgt.startsWith("uz")) && !similar(in.toString(), out.toString()));
                        if (show) cb.text(!toUz, in.toString().trim(), out.toString().trim());
                        in.setLength(0); out.setLength(0);
                    }
                } catch (Exception e) { }
            }
            public void closed(int code, String reason) {
                if (!on) return;
                if (toUz) cb.state("Qayta ulanmoqda... (" + code + " " + (reason == null ? "" : reason) + ")");
                // sessiya tugasa (vaqt chegarasi) — yangisini ochamiz
                if (toUz) { if (wsB != null) wsB.close(); connectLater(reason); }
                else if (wsA != null && wsA.alive()) wsA.close();   // A yopilganda ikkalasi qayta ulanadi
            }
        });
        ref[0].connect(url);
        return ref[0];
    }

    /** Tarjima so'zlarining ko'pi asl gapda bor bo'lsa — bu aks-sado (bir tildan o'sha tilga) */
    static boolean similar(String a, String b) {
        String[] wb = norm(b).split(" ");
        if (wb.length < 2) return false;
        java.util.HashSet<String> sa = new java.util.HashSet<>(java.util.Arrays.asList(norm(a).split(" ")));
        int hit = 0, n = 0;
        for (String w : wb) { if (w.isEmpty()) continue; n++; if (sa.contains(w)) hit++; }
        return n >= 2 && hit * 10 >= n * 6;
    }
    private static String norm(String t) {
        return t.toLowerCase().replaceAll("[’‘ʻʼ`']", "").replaceAll("[^\\p{L}\\p{N}]+", " ").trim();
    }

    /** Shu ovoz bo'lagi uchun yangi (tanaffusdan keyingi) til ma'lumoti, yo'q bo'lsa "" */
    private String curLang(int k) {
        long f = freshAfter[k];
        if (langAt[k] > f && !lang[k].isEmpty()) return lang[k];
        if (sLangAt > f && !sLang.isEmpty()) return sLang;
        return "";
    }

    /** languageCode bo'lsa o'sha; bo'lmasa matndan taxmin */
    private String detect(String lc, String t) {
        lc = lc == null ? "" : lc.trim().toLowerCase();
        if (!lc.isEmpty() && !lc.startsWith("und")) return lc;
        if (t == null || t.trim().length() < 3) return "";
        String s = " " + t.toLowerCase() + " ";
        int cyr = 0, lat = 0;
        for (char c : s.toCharArray()) { if (c >= '\u0400' && c <= '\u04FF') cyr++; else if (c >= 'a' && c <= 'z') lat++; }
        if (cyr > lat) return other.startsWith("uz") ? "" : (other.equals("ru") || other.equals("kk") || other.equals("tg") ? other : "ru");
        if (s.matches(".*(o'|g'|o‘|g‘|oʻ|gʻ| va | men | sen | bu | nima | qanday | kerak | yo'q | ha | emas | uchun | bilan |mi\\?| bor ).*")) return "uz";
        return "";
    }

    private void connectLater(String reason) {
        if (!on) return;
        new Thread(() -> { try { Thread.sleep(500); } catch (Exception e) { } if (on) fail(reason); }).start();
    }

    /** Mikrofon: 100 ms bo'laklar ikkala sessiyaga. Telefon karnayi gapirayotganda — jimlik yuboriladi. */
    private double noise = 300;

    private void micLoop() {
        int rate = 16000, chunk = 1600;
        int min = AudioRecord.getMinBufferSize(rate, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT);
        AudioRecord ar;
        try {
            ar = new AudioRecord(MediaRecorder.AudioSource.VOICE_COMMUNICATION, rate, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT, Math.max(min, rate));
            ar.startRecording();
        } catch (Exception e) { fail("Mikrofon ochilmadi"); return; }
        short[] buf = new short[chunk];
        byte[] bytes = new byte[chunk * 2];
        byte[] silence = new byte[chunk * 2];
        long muteSince = 0;
        String lastSt = "";
        while (on) {
            int n = 0;
            while (n < chunk && on) { int r = ar.read(buf, n, chunk - n); if (r <= 0) break; n += r; }
            if (n < chunk) continue;
            long now = System.currentTimeMillis();
            boolean mute = pB != null && pB.loudOnPhone && pB.busy();
            if (mute) { if (muteSince == 0) muteSince = now; if (now - muteSince > 12000) mute = false; } else muteSince = 0;
            // ovoz balandligi — «Men gapiraman» qachon tugaganini bilish uchun
            long sum = 0; for (int i = 0; i < chunk; i++) sum += (long) buf[i] * buf[i];
            double rms = Math.sqrt(sum / (double) chunk);
            double thr = Math.max(650, noise * 2.6);
            if (rms < thr) noise = noise * 0.97 + rms * 0.03;
            if (myTurn) {
                if (mute) turnStart = now;
                else {
                    if (rms > thr) { heard = true; lastVoice = now; }
                    if ((heard && now - lastVoice > 1300) || (!heard && now - turnStart > 7000) || now - turnStart > 30000) { myTurn = false; cb.state(idle()); }
                }
            }
            String st = mute ? "speak" : myTurn ? "me" : idle();
            if (!st.equals(lastSt)) { lastSt = st; cb.state(st); }
            for (int i = 0; i < chunk; i++) { bytes[2 * i] = (byte) (buf[i] & 0xff); bytes[2 * i + 1] = (byte) ((buf[i] >> 8) & 0xff); }
            String micMsg = "{\"realtimeInput\":{\"audio\":{\"data\":\"" + Base64.encodeToString(bytes, Base64.NO_WRAP) + "\",\"mimeType\":\"audio/pcm;rate=16000\"}}}";
            String silMsg = "{\"realtimeInput\":{\"audio\":{\"data\":\"" + Base64.encodeToString(silence, Base64.NO_WRAP) + "\",\"mimeType\":\"audio/pcm;rate=16000\"}}}";
            // A (→ o'zbekcha): sizning navbatingizda va telefon gapirayotganda — jimlik
            // B (o'zbekcha →): faqat «Men gapiraman» paytida mikrofonni eshitadi
            if (wsA != null && wsA.alive()) wsA.send(!mute && !myTurn ? micMsg : silMsg);
            if (wsB != null && wsB.alive()) wsB.send(!mute && myTurn ? micMsg : silMsg);
            if ((wsA == null || !wsA.alive()) && (wsB == null || !wsB.alive())) { try { Thread.sleep(50); } catch (Exception e) { } }
        }
        try { ar.stop(); ar.release(); } catch (Exception e) { }
    }

    /** 24 kHz PCM oqimini ijro etadi (ko'zoynak yoki telefon karnayi). */
    class Player {
        final AudioTrack t;
        final boolean loudOnPhone;
        private volatile long written = 0, lastWrite = 0;

        Player(boolean speaker) {
            loudOnPhone = speaker;
            int rate = 24000;
            int min = AudioTrack.getMinBufferSize(rate, AudioFormat.CHANNEL_OUT_MONO, AudioFormat.ENCODING_PCM_16BIT);
            t = new AudioTrack.Builder()
                .setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build())
                .setAudioFormat(new AudioFormat.Builder().setEncoding(AudioFormat.ENCODING_PCM_16BIT).setSampleRate(rate).setChannelMask(AudioFormat.CHANNEL_OUT_MONO).build())
                .setBufferSizeInBytes(Math.max(min, rate)).setTransferMode(AudioTrack.MODE_STREAM).build();
            if (speaker && Build.VERSION.SDK_INT >= 28) {
                AudioManager am = (AudioManager) ctx.getSystemService(Context.AUDIO_SERVICE);
                for (AudioDeviceInfo d : am.getDevices(AudioManager.GET_DEVICES_OUTPUTS))
                    if (d.getType() == AudioDeviceInfo.TYPE_BUILTIN_SPEAKER) { t.setPreferredDevice(d); break; }
            }
            try {
                AudioManager am = (AudioManager) ctx.getSystemService(Context.AUDIO_SERVICE);
                int max = am.getStreamMaxVolume(AudioManager.STREAM_MUSIC), want = max * (speaker ? 90 : 70) / 100;
                if (am.getStreamVolume(AudioManager.STREAM_MUSIC) < want) am.setStreamVolume(AudioManager.STREAM_MUSIC, want, 0);
            } catch (Exception e) { }
            t.play();
        }

        private volatile long playEnd = 0;

        /** Ovoz yozilganda tugash vaqtini hisoblaymiz (ijro holatiga bog'liq emas — qotib qolmaydi). */
        synchronized void write(byte[] pcm) {
            long now = System.currentTimeMillis();
            long dur = pcm.length / 2 * 1000L / 24000;
            playEnd = Math.max(playEnd, now) + dur;
            lastWrite = now;
            try { t.write(pcm, 0, pcm.length); written += pcm.length / 2; } catch (Exception e) { }
        }

        /** Tarjima hali aytilyaptimi (+350 ms zaxira). */
        /** Navbatdagi (hali aytilmagan) ovozni tashlab yuboradi */
        synchronized void cut() {
            try { t.pause(); t.flush(); t.play(); } catch (Exception e) { }
            playEnd = System.currentTimeMillis();
        }

        boolean busy() { return System.currentTimeMillis() < playEnd + 600; }

        void release() { try { t.stop(); t.release(); } catch (Exception e) { } }
    }
}
