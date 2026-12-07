package uz.blackstar.kozoynak;

import android.content.Context;
import android.content.Intent;
import android.media.AudioDeviceInfo;
import android.media.AudioManager;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import java.util.ArrayList;
import java.util.List;

/** Nutqni tanish. Ko'zoynak ulangan bo'lsa, uning mikrofonidan eshitadi. */
public class Voice implements RecognitionListener {
    public interface Cb { void partial(String t); void result(String t); void error(String msg); }

    private final Context ctx;
    private final Handler ui = new Handler(Looper.getMainLooper());
    private SpeechRecognizer sr;
    private Cb cb;
    private boolean sco = false;

    public Voice(Context c) { ctx = c.getApplicationContext(); }

    static String tag(String l) {
        switch (l) {
            case "uz": return "uz-UZ"; case "ru": return "ru-RU"; case "en": return "en-US"; case "zh": return "zh-CN";
            case "tr": return "tr-TR"; case "ar": return "ar-SA"; case "ko": return "ko-KR"; case "de": return "de-DE";
            case "ja": return "ja-JP"; case "kk": return "kk-KZ"; case "tg": return "tg-TJ";
            default: return l;
        }
    }

    public static boolean glassesConnected(Context c) {
        AudioManager am = (AudioManager) c.getSystemService(Context.AUDIO_SERVICE);
        for (AudioDeviceInfo d : am.getDevices(AudioManager.GET_DEVICES_INPUTS)) {
            if (d.getType() == AudioDeviceInfo.TYPE_BLUETOOTH_SCO) return true;
        }
        for (AudioDeviceInfo d : am.getDevices(AudioManager.GET_DEVICES_OUTPUTS)) {
            int t = d.getType();
            if (t == AudioDeviceInfo.TYPE_BLUETOOTH_A2DP || t == AudioDeviceInfo.TYPE_BLUETOOTH_SCO || (Build.VERSION.SDK_INT >= 31 && t == 26 /* BLE_HEADSET */)) return true;
        }
        return false;
    }

    /** Ko'zoynak mikrofonini yoqish (Bluetooth SCO). */
    void micOn() {
        AudioManager am = (AudioManager) ctx.getSystemService(Context.AUDIO_SERVICE);
        try {
            if (Build.VERSION.SDK_INT >= 31) {
                List<AudioDeviceInfo> l = am.getAvailableCommunicationDevices();
                for (AudioDeviceInfo d : l) {
                    if (d.getType() == AudioDeviceInfo.TYPE_BLUETOOTH_SCO || d.getType() == 26) { sco = am.setCommunicationDevice(d); break; }
                }
            } else if (am.isBluetoothScoAvailableOffCall()) {
                am.startBluetoothSco(); am.setBluetoothScoOn(true); sco = true;
            }
        } catch (Exception e) { sco = false; }
    }

    void micOff() {
        if (!sco) return;
        AudioManager am = (AudioManager) ctx.getSystemService(Context.AUDIO_SERVICE);
        try {
            if (Build.VERSION.SDK_INT >= 31) am.clearCommunicationDevice();
            else { am.setBluetoothScoOn(false); am.stopBluetoothSco(); }
        } catch (Exception e) { }
        sco = false;
    }

    // ---------------- ovozni yozib olish (serverdagi AI tushunadi) ----------------
    private android.media.MediaRecorder rec;
    private java.io.File recFile;
    private Runnable poll;
    private long t0, lastLoud;
    private boolean heard;
    private int floor;

    /** Gapni yozib oladi: gap tugagach (1,3 soniya jimlik) o'zi to'xtaydi va base64 audio qaytaradi. */
    private boolean far = false;   // suhbatdosh gapirsa: telefon mikrofoni, sezgirroq

    public void listen(final String lang, final Cb c) { listen(lang, c, true); }

    public void listen(final String lang, final Cb c, final boolean useGlassesMic) {
        ui.post(() -> {
            cancelNow();
            cb = c;
            far = !useGlassesMic;
            if (useGlassesMic) micOn();
            ui.postDelayed(() -> begin(), sco ? 700 : 0);
        });
    }

    private void begin() {
        try {
            recFile = new java.io.File(ctx.getCacheDir(), "gap.m4a");
            rec = new android.media.MediaRecorder();
            rec.setAudioSource(sco ? android.media.MediaRecorder.AudioSource.VOICE_COMMUNICATION : android.media.MediaRecorder.AudioSource.MIC);
            rec.setOutputFormat(android.media.MediaRecorder.OutputFormat.MPEG_4);
            rec.setAudioEncoder(android.media.MediaRecorder.AudioEncoder.AAC);
            rec.setAudioChannels(1);
            rec.setAudioSamplingRate(16000);
            rec.setAudioEncodingBitRate(32000);
            rec.setOutputFile(recFile.getAbsolutePath());
            rec.prepare();
            rec.start();
        } catch (Exception e) {
            rec = null; Cb c = cb; cb = null; micOff();
            if (c != null) c.error("Mikrofonni ochib bo'lmadi. Mikrofonga ruxsat bering.");
            return;
        }
        t0 = System.currentTimeMillis(); lastLoud = t0; heard = false; floor = 0;
        if (cb != null) cb.partial("🎙 Gapiring...");
        poll = new Runnable() { public void run() { tick(); } };
        ui.postDelayed(poll, 150);
    }

    private void tick() {
        if (rec == null) return;
        long now = System.currentTimeMillis();
        int amp = 0;
        try { amp = rec.getMaxAmplitude(); } catch (Exception e) { }
        if (now - t0 < 450) { floor = Math.max(floor, amp); ui.postDelayed(poll, 150); return; }
        int thr = far ? Math.max(700, floor * 2 + 250) : Math.max(1500, floor * 2 + 500);
        if (amp > thr) { lastLoud = now; if (!heard && cb != null) cb.partial("🎙 Eshityapman..."); heard = true; }
        if (heard && now - lastLoud > (far ? 1600 : 1300)) { finish(true); return; }
        if (!heard && now - t0 > (far ? 10000 : 7000)) { finish(false); return; }
        if (now - t0 > 25000) { finish(true); return; }
        ui.postDelayed(poll, 150);
    }

    /** Foydalanuvchi o'zi to'xtatsa — yozilganini yuboradi. */
    public void done() { ui.post(() -> { if (rec != null) finish(true); }); }

    private void finish(boolean send) {
        if (poll != null) ui.removeCallbacks(poll);
        boolean ok = true;
        try { rec.stop(); } catch (Exception e) { ok = false; }
        try { rec.release(); } catch (Exception e) { }
        rec = null;
        micOff();
        final Cb c = cb; cb = null;
        if (c == null) return;
        if (!send || !ok) { c.error("Eshitilmadi, qaytadan gapiring"); return; }
        try {
            byte[] d = Net.bytes(new java.io.FileInputStream(recFile), 4L * 1024 * 1024);
            if (d.length < 2000) { c.error("Eshitilmadi, qaytadan gapiring"); return; }
            c.result(android.util.Base64.encodeToString(d, android.util.Base64.NO_WRAP));
        } catch (Exception e) { c.error("Yozuvni o'qib bo'lmadi"); }
    }

    public void cancel() { ui.post(this::cancelNow); }

    private void cancelNow() {
        if (poll != null) ui.removeCallbacks(poll);
        if (rec != null) { try { rec.stop(); } catch (Exception e) { } try { rec.release(); } catch (Exception e) { } rec = null; }
        if (sr != null) { try { sr.cancel(); sr.destroy(); } catch (Exception e) { } sr = null; }
        cb = null;
        micOff();
    }

    @Override public void onReadyForSpeech(Bundle p) { }
    @Override public void onBeginningOfSpeech() { }
    @Override public void onRmsChanged(float v) { }
    @Override public void onBufferReceived(byte[] b) { }
    @Override public void onEndOfSpeech() { }
    @Override public void onEvent(int t, Bundle p) { }

    @Override public void onPartialResults(Bundle b) {
        ArrayList<String> r = b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
        if (cb != null && r != null && !r.isEmpty()) cb.partial(r.get(0));
    }

    @Override public void onResults(Bundle b) {
        ArrayList<String> r = b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
        Cb c = cb; cb = null; cancel();
        if (c == null) return;
        if (r == null || r.isEmpty() || r.get(0).trim().isEmpty()) c.error("Eshitilmadi, qaytadan gapiring");
        else c.result(r.get(0));
    }

    @Override public void onError(int e) {
        Cb c = cb; cb = null; cancel();
        if (c == null) return;
        String m;
        switch (e) {
            case SpeechRecognizer.ERROR_NO_MATCH: case SpeechRecognizer.ERROR_SPEECH_TIMEOUT: m = "Eshitilmadi, qaytadan gapiring"; break;
            case SpeechRecognizer.ERROR_NETWORK: case SpeechRecognizer.ERROR_NETWORK_TIMEOUT: m = "Internet yo'q"; break;
            case SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS: m = "Mikrofonga ruxsat bering"; break;
            case 12: case 13: m = "Bu til telefoningizda tanilmaydi. Google ilovasida tilni yuklab oling."; break;
            default: m = "Nutqni tanishda xato (" + e + ")";
        }
        c.error(m);
    }
}
