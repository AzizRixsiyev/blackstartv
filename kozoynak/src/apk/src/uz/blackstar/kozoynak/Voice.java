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

    public void listen(final String lang, final Cb c) {
        ui.post(() -> {
            cancelNow();
            cb = c;
            if (!SpeechRecognizer.isRecognitionAvailable(ctx)) { c.error("Telefonda nutqni tanish xizmati yo'q (Google ilovasini o'rnating)"); return; }
            micOn();
            sr = SpeechRecognizer.createSpeechRecognizer(ctx);
            sr.setRecognitionListener(this);
            Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
            i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
            i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, tag(lang));
            i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, tag(lang));
            i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
            i.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS, 1800L);
            // sco ulanishi uchun biroz kutamiz
            ui.postDelayed(() -> { try { if (sr != null) sr.startListening(i); } catch (Exception e) { c.error("Mikrofon band"); } }, sco ? 600 : 0);
        });
    }

    public void cancel() { ui.post(this::cancelNow); }

    private void cancelNow() {
        if (sr != null) { try { sr.cancel(); sr.destroy(); } catch (Exception e) { } sr = null; }
        micOff();
    }

    private void finish() { ui.post(this::cancelNow); }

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
        Cb c = cb; cb = null; finish();
        if (c == null) return;
        if (r == null || r.isEmpty() || r.get(0).trim().isEmpty()) c.error("Eshitilmadi, qaytadan gapiring");
        else c.result(r.get(0));
    }

    @Override public void onError(int e) {
        Cb c = cb; cb = null; finish();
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
