package uz.koinotkitobi;

import android.webkit.WebView;

public class JsRun implements Runnable {
    private final WebView w; private final String js;
    public JsRun(WebView w, String js) { this.w = w; this.js = js; }
    @Override public void run() { try { w.evaluateJavascript(js, null); } catch (Exception e) { } }
}
