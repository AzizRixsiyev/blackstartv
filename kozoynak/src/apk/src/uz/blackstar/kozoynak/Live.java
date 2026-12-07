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
    private volatile String langA = "", langB = "";   // har bir oqim eshitgan gap tili

    public Live(Context c, Cb callback) { ctx = c.getApplicationContext(); cb = callback; }

    public boolean running() { return on; }

    public void start(String otherLang) {
        if (on) return;
        on = true; retries = 0; other = otherLang;
        pA = new Player(false); pB = new Player("phone".equals(Net.prefs(ctx).getString("myOut", "phone")));
        connect();
    }

    public void stop() {
        on = false;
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
                    if (m.has("setupComplete")) { retries = 0; if (toUz) cb.state("on"); return; }
                    if (m.has("error")) { cb.state("Xato: " + m.optJSONObject("error").optString("message")); return; }
                    JSONObject sc = m.optJSONObject("serverContent");
                    if (sc == null) return;
                    StringBuilder in = toUz ? inA : inB, out = toUz ? outA : outB;
                    JSONObject it = sc.optJSONObject("inputTranscription"), ot = sc.optJSONObject("outputTranscription");
                    if (it != null) {
                        in.append(it.optString("text"));
                        String lc = it.optString("languageCode", "");
                        if (!lc.isEmpty()) { if (toUz) langA = lc; else langB = lc; }
                    }
                    // Faqat kerakli yo'nalish: A — chet tildagi gap (o'zbekcha emas), B — o'zbekcha gap
                    String lg = toUz ? langA : langB;
                    boolean isUz = lg.toLowerCase().startsWith("uz");
                    boolean wanted = toUz ? !isUz : isUz;
                    if (ot != null) out.append(ot.optString("text"));
                    JSONObject mt = sc.optJSONObject("modelTurn");
                    if (mt != null) {
                        JSONArray parts = mt.optJSONArray("parts");
                        for (int i = 0; parts != null && i < parts.length(); i++) {
                            JSONObject d = parts.getJSONObject(i).optJSONObject("inlineData");
                            if (d != null && wanted) (toUz ? pA : pB).write(Base64.decode(d.optString("data"), Base64.DEFAULT));
                        }
                    }
                    if ((sc.optBoolean("turnComplete") || sc.optBoolean("generationComplete") || out.length() > 140) && out.length() > 0) {
                        if (wanted) cb.text(!toUz, in.toString().trim(), out.toString().trim());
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

    private void connectLater(String reason) {
        if (!on) return;
        new Thread(() -> { try { Thread.sleep(500); } catch (Exception e) { } if (on) fail(reason); }).start();
    }

    /** Mikrofon: 100 ms bo'laklar ikkala sessiyaga. Telefon karnayi gapirayotganda — jimlik yuboriladi. */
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
        boolean wasMute = false;
        long muteSince = 0;
        cb.state("on");
        while (on) {
            int n = 0;
            while (n < chunk && on) { int r = ar.read(buf, n, chunk - n); if (r <= 0) break; n += r; }
            if (n < chunk) continue;
            boolean mute = pB != null && pB.loudOnPhone && pB.busy();
            if (mute) { if (muteSince == 0) muteSince = System.currentTimeMillis(); if (System.currentTimeMillis() - muteSince > 12000) mute = false; } else muteSince = 0;
            if (mute != wasMute) { wasMute = mute; cb.state(mute ? "speak" : "on"); }
            byte[] src = silence;
            if (!mute) { for (int i = 0; i < chunk; i++) { bytes[2 * i] = (byte) (buf[i] & 0xff); bytes[2 * i + 1] = (byte) ((buf[i] >> 8) & 0xff); } src = bytes; }
            String msg = "{\"realtimeInput\":{\"audio\":{\"data\":\"" + Base64.encodeToString(src, Base64.NO_WRAP) + "\",\"mimeType\":\"audio/pcm;rate=16000\"}}}";
            if (wsA != null && wsA.alive()) wsA.send(msg);
            if (wsB != null && wsB.alive()) wsB.send(msg);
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
        boolean busy() { return System.currentTimeMillis() < playEnd + 350; }

        void release() { try { t.stop(); t.release(); } catch (Exception e) { } }
    }
}
