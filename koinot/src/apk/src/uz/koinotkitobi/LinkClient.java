package uz.koinotkitobi;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class LinkClient extends WebViewClient {
    private final Activity act;
    public LinkClient(Activity a) { act = a; }

    @Override
    public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        Uri u = r.getUrl();
        String sc = u.getScheme();
        if ("http".equals(sc) || "https".equals(sc)) {
            try { act.startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { }
            return true;
        }
        return false;
    }
}
