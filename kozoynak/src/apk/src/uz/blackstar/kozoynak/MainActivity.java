package uz.blackstar.kozoynak;

import android.app.Activity;
import android.content.ContentValues;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Color;
import android.graphics.Matrix;
import android.media.ExifInterface;
import android.net.Uri;
import android.os.Bundle;
import android.provider.MediaStore;
import android.util.Base64;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebResourceRequest;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;

public class MainActivity extends Activity {
    WebView web;
    Speaker spk;
    Voice voice;
    Compass compass;
    Uri shotUri;
    Live live;

    private String projOther = null;

    /** «Telefon ovozi» rejimi: avval ichki ovozni olishga ruxsat, keyin jonli tarjima */
    void liveStart(String other) {
        if ("screen".equals(Net.prefs(this).getString("liveMode", "talk")) && GlassService.proj == null && android.os.Build.VERSION.SDK_INT >= 29) {
            projOther = other;
            runOnUiThread(() -> {
                try {
                    if (GlassService.I == null) GlassService.start(this);
                    android.media.projection.MediaProjectionManager m = (android.media.projection.MediaProjectionManager) getSystemService(MEDIA_PROJECTION_SERVICE);
                    startActivityForResult(m.createScreenCaptureIntent(), 23);
                } catch (Exception e) { js("onLiveStatus", Bridge.q("❌ Telefon ovozini olib bo'lmadi")); js("onConvoState", "0"); }
            });
            return;
        }
        liveStartNow(other);
    }

    void projReady(boolean ok) {
        runOnUiThread(() -> {
            if (ok && projOther != null) liveStartNow(projOther);
            else if (!ok) { js("onLiveStatus", Bridge.q("❌ Telefon ovozini olishga ruxsat berilmadi")); js("onConvoState", "0"); }
            projOther = null;
        });
    }

    void liveStartNow(String other) {
        runOnUiThread(() -> {
            if (GlassService.I != null && GlassService.I.convo) GlassService.I.setConvo(false);
            if (live != null) live.stop();
            getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            live = new Live(this, new Live.Cb() {
                public void state(String st) { js("onLiveStatus", Bridge.q(Live.label(st))); js("onLiveTurn", Bridge.q(st)); }
                public void text(boolean mine, String heard, String tr) { js("onConvo", Bridge.q(mine ? "me" : "th") + "," + Bridge.q(heard) + "," + Bridge.q(tr)); }
                public void failed(String why) { js("onLiveStatus", Bridge.q("❌ Ulanib bo'lmadi: " + why)); js("onConvoState", "0"); runOnUiThread(() -> getWindow().clearFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)); }
            });
            live.start(other);
        });
    }

    void liveStop() {
        runOnUiThread(() -> {
            if (GlassService.I != null) GlassService.I.stopProjection();
            if (live != null) live.stop();
            live = null;
            getWindow().clearFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            js("onLiveStatus", Bridge.q(""));
        });
    }
    String pending = "";

    void handle(Intent i) {
        if (i != null && Intent.ACTION_VOICE_COMMAND.equals(i.getAction())) {
            pending = "assistant";
            js("onGlassButton", "1");   // sahifa yuklangan bo'lsa darhol; aks holda JS pending() orqali oladi
        }
    }

    @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); setIntent(i); handle(i); }
    String shotMode = "";

    public void js(final String fn, final String args) {
        runOnUiThread(() -> { if (web != null) web.evaluateJavascript("window." + fn + "&&window." + fn + "(" + args + ")", null); });
    }

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().setStatusBarColor(Color.BLACK);
        getWindow().setNavigationBarColor(Color.BLACK);
        spk = new Speaker(this);
        spk.setOnDone(() -> js("onSpeakEnd", ""));
        voice = new Voice(this);
        compass = new Compass(this);
        web = new WebView(this);
        web.setBackgroundColor(Color.BLACK);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setTextZoom(100);
        s.setMediaPlaybackRequiresUserGesture(false);
        web.setWebChromeClient(new WebChromeClient() {
            // Kitob tarjimoni: faqat o'z sahifamizga, faqat kamera (mikrofonsiz)
            @Override public void onPermissionRequest(final android.webkit.PermissionRequest r) {
                runOnUiThread(() -> {
                    boolean cam = false;
                    for (String x : r.getResources()) if (android.webkit.PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(x)) cam = true;
                    if (cam && "file".equals(r.getOrigin().getScheme()) && checkSelfPermission(android.Manifest.permission.CAMERA) == android.content.pm.PackageManager.PERMISSION_GRANTED)
                        r.grant(new String[]{android.webkit.PermissionRequest.RESOURCE_VIDEO_CAPTURE});
                    else r.deny();
                });
            }
        });
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if ("file".equals(u.getScheme())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { }
                return true;
            }
        });
        web.addJavascriptInterface(new Bridge(this), "Android");
        setContentView(web);
        web.loadUrl("file:///android_asset/index.html");
        if (Net.prefs(this).getBoolean("service", false)) GlassService.start(this);
        handle(getIntent());
    }

    @Override protected void onResume() { super.onResume(); GlassService.front = this; js("onResumeApp", ""); }
    @Override protected void onPause() { js("onPauseApp", ""); if (GlassService.front == this) GlassService.front = null; compass.stop(); super.onPause(); }
    @Override protected void onDestroy() { if (live != null) live.stop(); spk.shutdown(); voice.cancel(); super.onDestroy(); }

    @Override
    public void onBackPressed() { js("onBack", ""); }

    public void exit() { runOnUiThread(() -> moveTaskToBack(true)); }

    // ---------------- kamera ----------------
    void takePhoto(String mode) {
        shotMode = mode;
        try {
            ContentValues v = new ContentValues();
            v.put(MediaStore.Images.Media.DISPLAY_NAME, "kz_" + System.currentTimeMillis() + ".jpg");
            v.put(MediaStore.Images.Media.MIME_TYPE, "image/jpeg");
            v.put(MediaStore.Images.Media.RELATIVE_PATH, "Pictures/BlackStarKozoynak");
            shotUri = getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v);
            Intent i = new Intent(MediaStore.ACTION_IMAGE_CAPTURE);
            i.putExtra(MediaStore.EXTRA_OUTPUT, shotUri);
            i.addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
            startActivityForResult(i, 21);
        } catch (Exception e) { js("onPhotoError", Bridge.q("Kamera ochilmadi")); }
    }

    void pickPhoto(String mode) {
        shotMode = mode;
        Intent i = new Intent(Intent.ACTION_PICK, MediaStore.Images.Media.EXTERNAL_CONTENT_URI);
        try { startActivityForResult(i, 22); } catch (Exception e) { js("onPhotoError", Bridge.q("Galereya ochilmadi")); }
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req == 23) {
            if (res == RESULT_OK && data != null) {
                Intent i = new Intent(this, GlassService.class).setAction("proj").putExtra("code", res).putExtra("data", data);
                try { startForegroundService(i); } catch (Exception e) { projReady(false); }
            } else projReady(false);
            return;
        }
        if (req == 21) {
            if (res == RESULT_OK && shotUri != null) sendPhoto(shotUri);
            else { try { if (shotUri != null) getContentResolver().delete(shotUri, null, null); } catch (Exception e) { } js("onPhotoError", Bridge.q("")); }
        } else if (req == 22) {
            if (res == RESULT_OK && data != null && data.getData() != null) sendPhoto(data.getData());
            else js("onPhotoError", Bridge.q(""));
        } else if (req == 23) {
            js("onPermsDone", "");
        }
    }

    void sendPhoto(final Uri u) {
        new Thread(() -> {
            String b64 = jpeg(u, "page".equals(shotMode) ? 2048 : 1280);
            if (b64 == null) js("onPhotoError", Bridge.q("Rasmni o'qib bo'lmadi"));
            else js("onPhoto", Bridge.q(shotMode) + "," + Bridge.q(b64));
        }).start();
    }

    /** Rasmni kichraytirib, to'g'ri burib JPEG base64 ga aylantiradi. */
    String jpeg(Uri u, int max) {
        try {
            BitmapFactory.Options o = new BitmapFactory.Options();
            o.inJustDecodeBounds = true;
            InputStream is = getContentResolver().openInputStream(u);
            BitmapFactory.decodeStream(is, null, o);
            is.close();
            int sample = 1;
            while (Math.max(o.outWidth, o.outHeight) / (sample * 2) >= max) sample *= 2;
            o = new BitmapFactory.Options();
            o.inSampleSize = sample;
            is = getContentResolver().openInputStream(u);
            Bitmap bm = BitmapFactory.decodeStream(is, null, o);
            is.close();
            if (bm == null) return null;
            int rot = 0;
            try {
                is = getContentResolver().openInputStream(u);
                int ori = new ExifInterface(is).getAttributeInt(ExifInterface.TAG_ORIENTATION, 1);
                is.close();
                rot = ori == 6 ? 90 : ori == 3 ? 180 : ori == 8 ? 270 : 0;
            } catch (Exception e) { }
            float sc = Math.min(1f, (float) max / Math.max(bm.getWidth(), bm.getHeight()));
            Matrix m = new Matrix();
            m.postScale(sc, sc);
            if (rot != 0) m.postRotate(rot);
            Bitmap out = Bitmap.createBitmap(bm, 0, 0, bm.getWidth(), bm.getHeight(), m, true);
            ByteArrayOutputStream bo = new ByteArrayOutputStream();
            out.compress(Bitmap.CompressFormat.JPEG, 82, bo);
            return Base64.encodeToString(bo.toByteArray(), Base64.NO_WRAP);
        } catch (Exception e) { return null; }
    }

    @Override
    public void onRequestPermissionsResult(int req, String[] p, int[] r) {
        js("onPermsDone", "");
    }
}
