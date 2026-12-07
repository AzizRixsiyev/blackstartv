package uz.blackstar.kozoynak;

import android.content.Context;
import android.media.AudioAttributes;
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

    @Override
    public void onInit(int status) {
        if (status != TextToSpeech.SUCCESS) return;
        tts.setOnUtteranceProgressListener(this);
        tts.setAudioAttributes(new AudioAttributes.Builder()
            .setUsage(AudioAttributes.USAGE_ASSISTANT).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build());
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
        try {
            File f = new File(ctx.getCacheDir(), "say.wav");
            FileOutputStream o = new FileOutputStream(f);
            o.write(Base64.decode(b64, Base64.DEFAULT));
            o.close();
            mp = new MediaPlayer();
            mp.setAudioAttributes(new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_ASSISTANT).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build());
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
    @Override public void onDone(String id) { if ("end".equals(id)) fire(); }
    @Override public void onError(String id) { fire(); }
}
