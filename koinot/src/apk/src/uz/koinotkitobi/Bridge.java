package uz.koinotkitobi;

import android.content.ContentValues;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.net.Uri;
import android.os.Build;
import android.provider.MediaStore;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.widget.Toast;
import java.io.OutputStream;

public class Bridge {
    private final MainActivity act;
    public Bridge(MainActivity a) { act = a; }

    @JavascriptInterface
    public void setBars(final boolean light) {
        act.runOnUiThread(new Task(this, 1, light, null, null));
    }

    @JavascriptInterface
    public void speak(String text) { act.speaker().speak(text, 0.95f); }

    @JavascriptInterface
    public void stopSpeak() { act.speaker().stop(); }

    @JavascriptInterface
    public String ttsLang() { return act.speaker().getLang(); }

    @JavascriptInterface
    public void openTtsSettings() { act.runOnUiThread(new Task(this, 4, false, null, null)); }

    @JavascriptInterface
    public void setReminder(final boolean on, final int h, final int m) {
        ReminderReceiver.save(act, on, h, m);
        ReminderReceiver.schedule(act);
        if (on) act.runOnUiThread(new Task(this, 2, false, null, null));
    }

    @JavascriptInterface
    public void shareImage(final String b64, final String text) {
        act.runOnUiThread(new Task(this, 3, false, b64, text));
    }

    void run(int kind, boolean flag, String a, String b) {
        if (kind == 1) act.setLightBars(flag);
        else if (kind == 2) act.askNotifPermission();
        else if (kind == 4) act.openTts();
        else doShare(a, b);
    }

    private void doShare(String b64, String text) {
        try {
            byte[] data = Base64.decode(b64, Base64.DEFAULT);
            Uri uri;
            String name = "koinot_" + System.currentTimeMillis() + ".png";
            if (Build.VERSION.SDK_INT >= 29) {
                ContentValues v = new ContentValues();
                v.put(MediaStore.Images.Media.DISPLAY_NAME, name);
                v.put(MediaStore.Images.Media.MIME_TYPE, "image/png");
                v.put(MediaStore.Images.Media.RELATIVE_PATH, "Pictures/KoinotKitobi");
                uri = act.getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v);
                OutputStream os = act.getContentResolver().openOutputStream(uri);
                os.write(data);
                os.close();
            } else {
                act.askStoragePermission();
                Bitmap bmp = BitmapFactory.decodeByteArray(data, 0, data.length);
                String u = MediaStore.Images.Media.insertImage(act.getContentResolver(), bmp, name, "Koinot Kitobi");
                if (u == null) throw new Exception("saqlanmadi");
                uri = Uri.parse(u);
            }
            Intent i = new Intent(Intent.ACTION_SEND);
            i.setType("image/png");
            i.putExtra(Intent.EXTRA_STREAM, uri);
            i.putExtra(Intent.EXTRA_TEXT, text);
            i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            act.startActivity(Intent.createChooser(i, "Ulashish"));
        } catch (Exception e) {
            Toast.makeText(act, "Ulashib bo'lmadi: " + e.getMessage(), Toast.LENGTH_LONG).show();
        }
    }
}
