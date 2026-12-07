package uz.blackstar.kozoynak;

import android.content.Context;
import android.media.AudioAttributes;
import android.os.Build;
import android.media.MediaPlayer;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.util.Base64;
import java.io.File;
import java.io.FileOutputStream;
import java.util.Locale;

/** Ovozli o'qish: telefon TTS (har qanday til) va server WAV ovozi (o'zbekcha). */
public class Speaker extends UtteranceProgressListener implements TextToSpeech.OnInitListener {
    public interface Done { void done(); }

    private final Context ctx;
    private TextToSpeech tts;
    private boolean ready = false;
    private String[] pending = null;
    private MediaPlayer mp;
    private Done onDone;

    public Speaker(Context c) {
        ctx = c.getApplicationContext();
        tts = new TextToSpeech(ctx, this);
    }

    public void setOnDone(Done d) { onDone = d; }

    // Musiqa ovozi kanali: ko'zoynakda ham, telefonda ham to'liq balandlikda eshitiladi
    static AudioAttributes attrs() {
        return new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build();
    }

    /** Ovoz juda past bo'lsa, kamida shu foizgacha ko'taradi. */
    void loud(int percent) {
        try {
            android.media.AudioManager am = (android.media.AudioManager) ctx.getSystemService(Context.AUDIO_SERVICE);
            int max = am.getStreamMaxVolume(android.media.AudioManager.STREAM_MUSIC);
            int want = max * percent / 100;
            if (am.getStreamVolume(android.media.AudioManager.STREAM_MUSIC) < want) am.setStreamVolume(android.media.AudioManager.STREAM_MUSIC, want, 0);
        } catch (Exception e) { }
    }


    /** Suhbatdosh eshitishi uchun: telefon karnayidan baland ovozda (ko'zoynak ulangan bo'lsa ham). */
    public void speakLoud(String text, String lang) {
        if (!ready) { speak(text, lang); return; }
        stop();
        loud(90);
        Locale l = loc(lang == null ? "en" : lang);
        if (tts.isLanguageAvailable(l) < TextToSpeech.LANG_AVAILABLE) l = Locale.US;
        tts.setLanguage(l);
        tts.setSpeechRate(0.95f);
        File f = new File(ctx.getCacheDir(), "loud.wav");
        tts.synthesizeToFile(text, new Bundle(), f, "loudfile");
    }

    private void playFileOnSpeaker(File f) {
        try {
            mp = new MediaPlayer();
            mp.setAudioAttributes(attrs());
            mp.setDataSource(f.getAbsolutePath());
            mp.prepare();
            if (Build.VERSION.SDK_INT >= 28) {
                android.media.AudioManager am = (android.media.AudioManager) ctx.getSystemService(Context.AUDIO_SERVICE);
                for (android.media.AudioDeviceInfo d : am.getDevices(android.media.AudioManager.GET_DEVICES_OUTPUTS)) {
                    if (d.getType() == android.media.AudioDeviceInfo.TYPE_BUILTIN_SPEAKER) { mp.setPreferredDevice(d); break; }
                }
            }
            mp.setOnCompletionListener(m -> { m.release(); if (mp == m) mp = null; fire(); });
            mp.start();
        } catch (Exception e) { fire(); }
    }

    @Override
    public void onInit(int status) {
        if (status != TextToSpeech.SUCCESS) return;
        tts.setOnUtteranceProgressListener(this);
        tts.setAudioAttributes(attrs());
        ready = true;
        if (pending != null) { String[] p = pending; pending = null; speak(p[0], p[1]); }
    }

    /** Telefon TTSida shu til bormi: 2 = bor, 1 = yuklab olish kerak, 0 = yo'q */
    public int has(String lang) {
        if (!ready) return -1;
        int r = tts.isLanguageAvailable(loc(lang));
        if (r >= TextToSpeech.LANG_AVAILABLE) return 2;
        return r == TextToSpeech.LANG_MISSING_DATA ? 1 : 0;
    }

    static Locale loc(String l) {
        switch (l) {
            case "zh": return Locale.SIMPLIFIED_CHINESE;
            case "en": return Locale.US;
            case "ko": return Locale.KOREAN;
            case "ja": return Locale.JAPANESE;
            default: return new Locale(l);
        }
    }

    public void speak(String text, String lang) {
        if (!ready) { pending = new String[]{text, lang}; return; }
        stop();
        Locale l = loc(lang == null ? "uz" : lang);
        if (tts.isLanguageAvailable(l) < TextToSpeech.LANG_AVAILABLE) {
            // o'zbek ovozi yo'q bo'lsa — turkcha talaffuz o'zbek lotiniga eng yaqin
            l = "uz".equals(lang) ? new Locale("tr") : Locale.getDefault();
        }
        tts.setLanguage(l);
        tts.setSpeechRate(0.95f);
        loud(70);
        String[] parts = text.split("(?<=[.!?。！？])\\s*");
        int max = Math.max(200, TextToSpeech.getMaxSpeechInputLength() - 10);
        Bundle b = new Bundle();
        for (int i = 0; i < parts.length; i++) {
            String p = parts[i].length() > max ? parts[i].substring(0, max) : parts[i];
            tts.speak(p, TextToSpeech.QUEUE_ADD, b, i == parts.length - 1 ? "end" : "u" + i);
        }
    }

    /** Serverdan kelgan base64 WAV ni ijro etadi (Bluetooth ko'zoynakka chiqadi). */
    public void playWav(String b64) {
        stop();
        loud(70);
        try {
            File f = new File(ctx.getCacheDir(), "say.wav");
            FileOutputStream o = new FileOutputStream(f);
            o.write(Base64.decode(b64, Base64.DEFAULT));
            o.close();
            mp = new MediaPlayer();
            mp.setAudioAttributes(attrs());
            mp.setDataSource(f.getAbsolutePath());
            mp.setOnCompletionListener(m -> { m.release(); if (mp == m) mp = null; fire(); });
            mp.prepare();
            mp.start();
        } catch (Exception e) { fire(); }
    }

    private void fire() { if (onDone != null) onDone.done(); }

    public void stop() {
        pending = null;
        if (tts != null && ready) tts.stop();
        if (mp != null) { try { mp.stop(); mp.release(); } catch (Exception e) { } mp = null; }
    }

    public void shutdown() { stop(); if (tts != null) tts.shutdown(); }

    @Override public void onStart(String id) { }
    @Override public void onDone(String id) {
        if ("loudfile".equals(id)) { final File f = new File(ctx.getCacheDir(), "loud.wav"); new android.os.Handler(android.os.Looper.getMainLooper()).post(() -> playFileOnSpeaker(f)); return; }
        if ("end".equals(id)) fire();
    }
    @Override public void onError(String id) { fire(); }
}
