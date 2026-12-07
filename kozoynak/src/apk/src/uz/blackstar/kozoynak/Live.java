package uz.blackstar.kozoynak;

import android.content.Context;
import android.media.AudioAttributes;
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
 * Jonli tarjima.
 *  Chet tildagi gap → o'zbekcha: Gemini Live Translate oqimi, gap tugashini kutmasdan ko'zoynakda.
 *  O'zingizning o'zbekcha gapingiz (Suhbat, «Men gapiraman»): yozib olinadi → Gemini (o'zbekchani yaxshi tushunadi)
 *  → tarjima telefon karnayidan baland aytiladi.
 *  Rejimlar: Tinglash (telefon jim, uzoqdagi ovozga sezgir mikrofon) va Suhbat.
 */
public class Live {
    public interface Cb { void state(String s); void text(boolean mine, String heard, String translated); void failed(String why); }

    public static volatile Live cur;

    private final Context ctx;
    private final Cb cb;
    private volatile boolean on = false;
    private Ws ws;
    private Player pA;
    private Speaker spk;
    private Thread mic;
    private String other = "en";
    private final StringBuilder in = new StringBuilder(), out = new StringBuilder();
    private int retries = 0;

    private volatile String lang = "";
    private volatile long langAt = 0, lastAudio = 0, segStart = 0;
    private volatile boolean echo = false;

    private volatile boolean talkMode = true, screenMode = false, myTurn = false, heard = false, phoneBusy = false;
    private volatile long turnStart = 0, lastVoice = 0, phoneSince = 0;
    private final java.io.ByteArrayOutputStream turnBuf = new java.io.ByteArrayOutputStream();

    public Live(Context c, Cb callback) { ctx = c.getApplicationContext(); cb = callback; }

    public boolean running() { return on; }
    public boolean talk() { return talkMode; }
    public boolean turn() { return myTurn; }
    public String mode() { return screenMode ? "screen" : talkMode ? "talk" : "listen"; }
    private String idle() { return mode(); }

    public static String label(String st) {
        if ("screen".equals(st)) return "✅ 📺 Telefon ovozi: videodagi gap ko'zoynakda o'zbekcha eshitiladi";
        if ("listen".equals(st)) return "✅ 🎬 Tinglash: chet tildagi gap ko'zoynakda o'zbekcha eshitiladi";
        if ("talk".equals(st)) return "✅ 🗣 Suhbat: u gapirsa — tarjima ko'zoynakda. O'zingiz gapirish uchun ko'zoynakni 2 marta bosing yoki «Men gapiraman»";
        if ("me".equals(st)) return "✅ 🎙 Siz gapiring (o'zbekcha). Har gap tarjima qilinadi. Tugatish — yana bosing yoki 30 s jim turing";
        if ("tr".equals(st)) return "✅ ⏳ Gapingiz tarjima qilinmoqda...";
        if ("speak".equals(st)) return "✅ 🔊 Tarjima telefondan aytilmoqda...";
        return st;
    }

    public void setMode(boolean talk) { setMode(talk ? "talk" : "listen"); }

    public void setMode(String m) {
        screenMode = "screen".equals(m); talkMode = "talk".equals(m); myTurn = false;
        Net.prefs(ctx).edit().putString("liveMode", m).apply();
        cb.state(idle());
    }

    /** «Men gapiraman»: bosilganda yozadi, jim bo'lsangiz yoki yana bosilsa — tarjima qiladi. */
    public void myTurn() {
        if (!on) return;
        if (!talkMode) { talkMode = true; screenMode = false; Net.prefs(ctx).edit().putString("liveMode", "talk").apply(); }
        if (myTurn) { endTurn(); return; }
        synchronized (turnBuf) { turnBuf.reset(); }
        heard = false; turnStart = lastVoice = System.currentTimeMillis(); myTurn = true;
        scoOn();
        cb.state("me");
    }

    public void start(String otherLang) {
        if (on) return;
        on = true; retries = 0; other = otherLang; cur = this; myTurn = false;
        String m0 = Net.prefs(ctx).getString("liveMode", "talk");
        screenMode = "screen".equals(m0); talkMode = "talk".equals(m0) || (!screenMode && !"listen".equals(m0));
        pA = new Player();
        spk = new Speaker(ctx);
        spk.setOnDone(() -> { phoneBusy = false; speakNext(); });
        connect();
    }

    public void stop() {
        on = false; myTurn = false; scoOff();
        if (cur == this) cur = null;
        if (ws != null) ws.close();
        if (pA != null) pA.release();
        if (spk != null) spk.shutdown();
    }

    private void connect() {
        cb.state("Ulanmoqda...");
        new Thread(() -> {
            try {
                JSONObject r = Net.post(ctx, "/live", new JSONObject().put("uses", 1));
                if (r == null || !r.has("token")) { fail(r == null ? "Internet yo'q" : r.optString("msg", "Jonli tarjima ishlamadi")); return; }
                String url = "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage." + r.optString("api", "v1beta")
                    + ".GenerativeService.BidiGenerateContentConstrained?access_token=" + java.net.URLEncoder.encode(r.getString("token"), "UTF-8");
                ws = session(url, r.optString("model", "gemini-3.5-live-translate-preview"));
                if (mic == null || !mic.isAlive()) { mic = new Thread(this::micLoop, "kz-live-mic"); mic.start(); }
            } catch (Exception e) { fail(String.valueOf(e.getMessage())); }
        }).start();
    }

    private void fail(String why) {
        if (!on) return;
        if (retries++ < 3) { try { Thread.sleep(800); } catch (Exception e) { } connect(); return; }
        on = false; cb.failed(why);
    }

    private Ws session(String url, final String model) {
        final Ws[] ref = new Ws[1];
        ref[0] = new Ws(new Ws.L() {
            public void open() {
                try {
                    JSONObject tc = new JSONObject().put("targetLanguageCode", "uz").put("echoTargetLanguage", false);
                    JSONObject setup = new JSONObject().put("model", "models/" + model)
                        .put("generationConfig", new JSONObject().put("responseModalities", new JSONArray().put("AUDIO")).put("translationConfig", tc))
                        .put("inputAudioTranscription", new JSONObject()).put("outputAudioTranscription", new JSONObject());
                    ref[0].send(new JSONObject().put("setup", setup).toString());
                } catch (Exception e) { }
            }
            public void text(String msg) {
                try {
                    JSONObject m = new JSONObject(msg);
                    if (m.has("setupComplete")) { retries = 0; cb.state(myTurn ? "me" : idle()); return; }
                    if (m.has("error")) { cb.state("Xato: " + m.optJSONObject("error").optString("message")); return; }
                    JSONObject sc = m.optJSONObject("serverContent");
                    if (sc == null) return;
                    long now = System.currentTimeMillis();
                    JSONObject it = sc.optJSONObject("inputTranscription"), ot = sc.optJSONObject("outputTranscription");
                    if (it != null) {
                        String t = it.optString("text");
                        in.append(t);
                        String d = detect(it.optString("languageCode", ""), t);
                        if (!d.isEmpty()) { lang = d; langAt = now; }
                    }
                    if (ot != null) out.append(ot.optString("text"));
                    // Aks-sado: o'zbekcha gap o'zbekchaga «tarjima» qilinsa — o'chiramiz
                    if (!echo && similar(in.toString(), out.toString())) { echo = true; pA.cut(); }
                    JSONObject mt = sc.optJSONObject("modelTurn");
                    JSONArray parts = mt == null ? null : mt.optJSONArray("parts");
                    for (int i = 0; parts != null && i < parts.length(); i++) {
                        JSONObject d = parts.getJSONObject(i).optJSONObject("inlineData");
                        if (d == null) continue;
                        if (now - lastAudio > 700) { segStart = lastAudio; echo = false; }
                        lastAudio = now;
                        boolean uzSpeech = langAt > segStart && lang.startsWith("uz");
                        if (!echo && !uzSpeech) pA.write(Base64.decode(d.optString("data"), Base64.DEFAULT));
                    }
                    if ((sc.optBoolean("turnComplete") || sc.optBoolean("generationComplete") || out.length() > 140) && out.length() > 0) {
                        boolean uz = langAt > segStart && lang.startsWith("uz");
                        if (!uz && !similar(in.toString(), out.toString())) cb.text(false, in.toString().trim(), out.toString().trim());
                        in.setLength(0); out.setLength(0);
                    }
                } catch (Exception e) { }
            }
            public void closed(int code, String reason) {
                if (!on) return;
                cb.state("Qayta ulanmoqda... (" + code + " " + (reason == null ? "" : reason) + ")");
                connectLater(reason);
            }
        });
        ref[0].connect(url);
        return ref[0];
    }

    // ---------- O'zingizning gapingiz: yozuv → Gemini → telefon karnayi ----------
    private final java.util.concurrent.ExecutorService netQ = java.util.concurrent.Executors.newSingleThreadExecutor();
    private final java.util.ArrayDeque<String> sayQ = new java.util.ArrayDeque<>();
    private final java.util.concurrent.atomic.AtomicInteger pending = new java.util.concurrent.atomic.AtomicInteger();

    /** Navbatni tugatadi (oxirgi gapni ham tarjimaga yuboradi) */
    private void endTurn() {
        if (!myTurn) return;
        flushSeg();
        myTurn = false;
        scoOff();
        cb.state(pending.get() > 0 ? "tr" : idle());
    }

    /** Pauza bo'ldi — shu gapni tarjimaga yuboramiz, navbat davom etadi */
    private void flushSeg() {
        final byte[] pcm;
        synchronized (turnBuf) { pcm = turnBuf.toByteArray(); turnBuf.reset(); }
        boolean had = heard; heard = false;
        if (!had || pcm.length < 16000) return;   // < 0.5 s — gap yo'q
        pending.incrementAndGet();
        netQ.execute(() -> {
            try {
                JSONObject b = new JSONObject().put("mode", "translate").put("from", "uz").put("to", other)
                    .put("audio", Base64.encodeToString(wav(pcm), Base64.NO_WRAP)).put("audioType", "audio/wav");
                JSONObject r = Net.post(ctx, "/ai", b);
                String txt = r == null ? "" : r.optString("text", "");
                String h = r == null ? "" : r.optString("heard", "");
                if (r == null) cb.state("❌ Internet yo'q — qayta urinib ko'ring");
                else if (!h.isEmpty() && !txt.isEmpty()) {
                    cb.text(true, h, txt);
                    synchronized (sayQ) { sayQ.add(txt); }
                    speakNext();
                }
            } catch (Exception e) { }
            pending.decrementAndGet();
        });
    }

    private void speakNext() {
        String t;
        synchronized (sayQ) {
            if (!on || phoneBusy || sayQ.isEmpty()) return;
            t = sayQ.poll();
            phoneBusy = true; phoneSince = System.currentTimeMillis();
        }
        spk.speakLoud(t, other);
    }

    private static byte[] wav(byte[] pcm) {
        int rate = 16000, len = pcm.length;
        java.nio.ByteBuffer h = java.nio.ByteBuffer.allocate(44 + len).order(java.nio.ByteOrder.LITTLE_ENDIAN);
        h.put("RIFF".getBytes()).putInt(36 + len).put("WAVE".getBytes()).put("fmt ".getBytes()).putInt(16).putShort((short) 1).putShort((short) 1)
            .putInt(rate).putInt(rate * 2).putShort((short) 2).putShort((short) 16).put("data".getBytes()).putInt(len).put(pcm);
        return h.array();
    }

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

    private String detect(String lc, String t) {
        lc = lc == null ? "" : lc.trim().toLowerCase();
        if (!lc.isEmpty() && !lc.startsWith("und")) return lc;
        if (t == null || t.trim().length() < 3) return "";
        String s = " " + t.toLowerCase() + " ";
        if (s.matches(".*(o'|g'|o‘|g‘|oʻ|gʻ| va | men | sen | bu | nima | qanday | kerak | yo'q | emas | uchun | bilan ).*")) return "uz";
        return "";
    }

    private void connectLater(String reason) {
        if (!on) return;
        new Thread(() -> { try { Thread.sleep(500); } catch (Exception e) { } if (on) fail(reason); }).start();
    }

    private double noise = 300;

    private AudioRecord openMic(boolean listen) {
        int rate = 16000;
        int min = AudioRecord.getMinBufferSize(rate, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT);
        // Tinglash: uzoqdagi ovoz (televizor, ma'ruzachi) uchun shovqin bostirishsiz mikrofon
        int[] src = listen ? new int[]{ MediaRecorder.AudioSource.VOICE_RECOGNITION, MediaRecorder.AudioSource.MIC }
                           : new int[]{ MediaRecorder.AudioSource.VOICE_COMMUNICATION, MediaRecorder.AudioSource.MIC };
        for (int s : src) {
            try {
                AudioRecord ar = new AudioRecord(s, rate, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT, Math.max(min, rate));
                if (ar.getState() != AudioRecord.STATE_INITIALIZED) { ar.release(); continue; }
                ar.startRecording();
                return ar;
            } catch (Exception e) { }
        }
        return null;
    }

    // ---------- Ko'zoynak mikrofoni (Bluetooth SCO) — «Men gapiraman» paytida ----------
    private volatile boolean sco = false;
    private volatile long scoAt = 0;
    private volatile boolean glassFail = false;

    private void scoOn() {
        if (!Net.prefs(ctx).getBoolean("glassMic", true)) return;
        AudioManager am = (AudioManager) ctx.getSystemService(Context.AUDIO_SERVICE);
        try {
            if (android.os.Build.VERSION.SDK_INT >= 31) {
                for (android.media.AudioDeviceInfo d : am.getAvailableCommunicationDevices())
                    if (d.getType() == android.media.AudioDeviceInfo.TYPE_BLUETOOTH_SCO || d.getType() == 26) { sco = am.setCommunicationDevice(d); break; }
            } else if (am.isBluetoothScoAvailableOffCall()) { am.startBluetoothSco(); am.setBluetoothScoOn(true); sco = true; }
        } catch (Exception e) { sco = false; }
        scoAt = System.currentTimeMillis(); glassFail = false;
    }

    private void scoOff() {
        if (!sco) return;
        sco = false;
        AudioManager am = (AudioManager) ctx.getSystemService(Context.AUDIO_SERVICE);
        try {
            if (android.os.Build.VERSION.SDK_INT >= 31) am.clearCommunicationDevice();
            else { am.setBluetoothScoOn(false); am.stopBluetoothSco(); }
        } catch (Exception e) { }
    }

    /** Ko'zoynak mikrofoni bilan yozuvchi (topilmasa — null) */
    private AudioRecord openGlassMic() {
        try {
            AudioManager am = (AudioManager) ctx.getSystemService(Context.AUDIO_SERVICE);
            android.media.AudioDeviceInfo in = null;
            for (android.media.AudioDeviceInfo d : am.getDevices(AudioManager.GET_DEVICES_INPUTS))
                if (d.getType() == android.media.AudioDeviceInfo.TYPE_BLUETOOTH_SCO || d.getType() == 26) { in = d; break; }
            if (in == null) return null;
            int rate = 16000, min = AudioRecord.getMinBufferSize(rate, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT);
            AudioRecord ar = new AudioRecord(MediaRecorder.AudioSource.VOICE_COMMUNICATION, rate, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT, Math.max(min, rate));
            if (ar.getState() != AudioRecord.STATE_INITIALIZED) { ar.release(); return null; }
            ar.setPreferredDevice(in);
            ar.startRecording();
            return ar;
        } catch (Exception e) { return null; }
    }

    /** 0 = telefon mikrofoni (uzoq ovoz), 1 = telefon mikrofoni (suhbat), 2 = telefonning ichki ovozi */
    private int srcKind() { return screenMode && GlassService.proj != null ? 2 : talkMode ? 1 : 0; }

    private AudioRecord openSrc(int kind) {
        if (kind == 2) { AudioRecord c = openCapture(); if (c != null) return c; }
        return openMic(kind == 0);
    }

    /** Boshqa ilovalar (YouTube va h.k.) ijro etayotgan ovoz; o'zimizning tarjima ovozimiz kirmaydi */
    private AudioRecord openCapture() {
        if (Build.VERSION.SDK_INT < 29 || GlassService.proj == null) return null;
        try {
            android.media.AudioPlaybackCaptureConfiguration cfg = new android.media.AudioPlaybackCaptureConfiguration.Builder(GlassService.proj)
                .addMatchingUsage(AudioAttributes.USAGE_MEDIA).addMatchingUsage(AudioAttributes.USAGE_GAME).addMatchingUsage(AudioAttributes.USAGE_UNKNOWN)
                .excludeUid(android.os.Process.myUid()).build();
            AudioRecord ar = new AudioRecord.Builder().setAudioPlaybackCaptureConfig(cfg)
                .setAudioFormat(new AudioFormat.Builder().setEncoding(AudioFormat.ENCODING_PCM_16BIT).setSampleRate(16000).setChannelMask(AudioFormat.CHANNEL_IN_MONO).build())
                .setBufferSizeInBytes(32000).build();
            if (ar.getState() != AudioRecord.STATE_INITIALIZED) { ar.release(); return null; }
            ar.startRecording();
            return ar;
        } catch (Exception e) { return null; }
    }

    private void micLoop() {
        int chunk = 1600;
        int src = srcKind();
        AudioRecord ar = openSrc(src);
        if (ar == null) { fail("Mikrofon ochilmadi"); return; }
        short[] buf = new short[chunk];
        byte[] bytes = new byte[chunk * 2];
        String silMsg = "{\"realtimeInput\":{\"audio\":{\"data\":\"" + Base64.encodeToString(new byte[chunk * 2], Base64.NO_WRAP) + "\",\"mimeType\":\"audio/pcm;rate=16000\"}}}";
        String lastSt = "";
        boolean glass = false;
        while (on) {
            // «Men gapiraman»: ulanish tayyor bo'lgach ko'zoynak mikrofoniga o'tamiz, tugagach — telefon mikrofoniga
            boolean wantGlass = myTurn && sco && !glassFail && System.currentTimeMillis() - scoAt > 700;
            if (wantGlass != glass) {
                AudioRecord g = wantGlass ? openGlassMic() : null;
                if (!wantGlass || g != null) {
                    try { ar.stop(); ar.release(); } catch (Exception e) { }
                    ar = wantGlass ? g : openSrc(src);
                    if (ar == null) { fail("Mikrofon ochilmadi"); return; }
                    noise = 300;
                }
                glass = wantGlass && g != null;
                if (wantGlass && g == null) glassFail = true;   // ko'zoynak mikrofoni topilmadi — telefon mikrofonida davom
            }
            if (!glass && src != srcKind()) {   // rejim almashdi — mos manba
                try { ar.stop(); ar.release(); } catch (Exception e) { }
                src = srcKind(); ar = openSrc(src);
                if (ar == null) { fail("Mikrofon ochilmadi"); return; }
            }
            int n = 0;
            while (n < chunk && on) { int r = ar.read(buf, n, chunk - n); if (r <= 0) break; n += r; }
            if (n < chunk) continue;
            long now = System.currentTimeMillis();
            if (phoneBusy && now - phoneSince > 20000) phoneBusy = false;
            boolean mute = phoneBusy;
            long sum = 0; for (int i = 0; i < chunk; i++) sum += (long) buf[i] * buf[i];
            double rms = Math.sqrt(sum / (double) chunk);
            double thr = Math.max(650, noise * 2.6);
            if (rms < thr) noise = noise * 0.97 + rms * 0.03;
            for (int i = 0; i < chunk; i++) { bytes[2 * i] = (byte) (buf[i] & 0xff); bytes[2 * i + 1] = (byte) ((buf[i] >> 8) & 0xff); }
            if (myTurn) {
                if (mute || pending.get() > 0) lastVoice = Math.max(lastVoice, now - 3000);   // tarjima aytilayotganda kutish vaqti hisoblanmaydi
                if (!mute) {
                    synchronized (turnBuf) { turnBuf.write(bytes, 0, bytes.length); }
                    if (rms > thr) { heard = true; lastVoice = now; }
                    if (heard && now - lastVoice > 1100) flushSeg();          // gap tugadi — tarjimaga, navbat davom etadi
                    else if (!heard && now - lastVoice > 30000) endTurn();   // 30 s jimlik — navbat tugadi
                }
            }
            String st = mute ? "speak" : myTurn ? "me" : pending.get() > 0 ? "tr" : idle();
            if (!st.equals(lastSt)) { lastSt = st; cb.state(st); }
            // Suhbatdoshni tinglash: sizning navbatingizda va telefon gapirayotganda — jimlik
            String msg = (!mute && !myTurn) ? "{\"realtimeInput\":{\"audio\":{\"data\":\"" + Base64.encodeToString(bytes, Base64.NO_WRAP) + "\",\"mimeType\":\"audio/pcm;rate=16000\"}}}" : silMsg;
            if (ws != null && ws.alive()) ws.send(msg); else { try { Thread.sleep(50); } catch (Exception e) { } }
        }
        try { ar.stop(); ar.release(); } catch (Exception e) { }
    }

    /** 24 kHz PCM oqimini ko'zoynakda (joriy audio yo'li) ijro etadi. */
    class Player {
        final AudioTrack t;
        private volatile long playEnd = 0;

        Player() {
            int rate = 24000;
            int min = AudioTrack.getMinBufferSize(rate, AudioFormat.CHANNEL_OUT_MONO, AudioFormat.ENCODING_PCM_16BIT);
            t = new AudioTrack.Builder()
                .setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build())
                .setAudioFormat(new AudioFormat.Builder().setEncoding(AudioFormat.ENCODING_PCM_16BIT).setSampleRate(rate).setChannelMask(AudioFormat.CHANNEL_OUT_MONO).build())
                .setBufferSizeInBytes(Math.max(min, rate)).setTransferMode(AudioTrack.MODE_STREAM).build();
            try {
                AudioManager am = (AudioManager) ctx.getSystemService(Context.AUDIO_SERVICE);
                int max = am.getStreamMaxVolume(AudioManager.STREAM_MUSIC), want = max * 70 / 100;
                if (am.getStreamVolume(AudioManager.STREAM_MUSIC) < want) am.setStreamVolume(AudioManager.STREAM_MUSIC, want, 0);
            } catch (Exception e) { }
            t.play();
        }

        synchronized void write(byte[] pcm) {
            long now = System.currentTimeMillis();
            playEnd = Math.max(playEnd, now) + pcm.length / 2 * 1000L / 24000;
            try { t.write(pcm, 0, pcm.length); } catch (Exception e) { }
        }

        synchronized void cut() {
            try { t.pause(); t.flush(); t.play(); } catch (Exception e) { }
            playEnd = System.currentTimeMillis();
        }

        void release() { try { t.stop(); t.release(); } catch (Exception e) { } }
    }
}
