package uz.koinotkitobi;

import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import java.util.Locale;

public class Speaker extends UtteranceProgressListener implements TextToSpeech.OnInitListener {
    private final MainActivity act;
    private TextToSpeech tts;
    private boolean ready = false;
    private String lang = "";
    private String pending = null;
    private float rate = 0.95f;

    public Speaker(MainActivity a) {
        act = a;
        tts = new TextToSpeech(a, this);
    }

    @Override
    public void onInit(int status) {
        if (status != TextToSpeech.SUCCESS) { lang = "none"; return; }
        tts.setOnUtteranceProgressListener(this);
        String[][] tries = {{"uz", "UZ"}, {"uz", ""}, {"tr", "TR"}, {"ru", "RU"}};
        for (String[] t : tries) {
            Locale l = new Locale(t[0], t[1]);
            int r = tts.isLanguageAvailable(l);
            if (r >= TextToSpeech.LANG_AVAILABLE) { tts.setLanguage(l); lang = t[0]; break; }
        }
        if (lang.isEmpty()) lang = "default";
        ready = true;
        if (pending != null) { String p = pending; pending = null; speak(p, rate); }
    }

    public String getLang() { return ready ? lang : (lang.equals("none") ? "none" : "loading"); }

    public void speak(String text, float r) {
        rate = r;
        if (!ready) { pending = text; return; }
        tts.stop();
        tts.setSpeechRate(rate);
        String[] parts = text.split("(?<=[.!?])\\s+");
        int max = Math.max(200, TextToSpeech.getMaxSpeechInputLength() - 10);
        Bundle b = new Bundle();
        for (int i = 0; i < parts.length; i++) {
            String p = parts[i];
            if (p.length() > max) p = p.substring(0, max);
            String id = (i == parts.length - 1) ? "end" : ("u" + i);
            tts.speak(p, TextToSpeech.QUEUE_ADD, b, id);
        }
    }

    public void stop() {
        pending = null;
        if (tts != null) tts.stop();
    }

    public void shutdown() {
        if (tts != null) { tts.stop(); tts.shutdown(); }
    }

    @Override public void onStart(String id) { }
    @Override public void onDone(String id) { if ("end".equals(id)) act.jsEvent("onSpeakEnd"); }
    @Override public void onError(String id) { act.jsEvent("onSpeakEnd"); }
}
