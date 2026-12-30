package uz.blackstar.kozoynak;

import android.Manifest;
import android.app.AlarmManager;
import android.content.ContentUris;
import android.content.Intent;
import android.content.SharedPreferences;
import android.database.Cursor;
import android.media.MediaRecorder;
import android.net.Uri;
import android.os.Build;
import android.os.PowerManager;
import android.provider.MediaStore;
import android.provider.Settings;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import java.io.File;
import java.io.FileInputStream;
import java.util.ArrayList;
import org.json.JSONArray;
import org.json.JSONObject;

/** JavaScript (ilova oynasi) → Android ko'prigi. */
public class Bridge implements Voice.Cb {
    private final MainActivity a;
    private MediaRecorder rec;
    private File recFile;
    private long recStart;

    public Bridge(MainActivity act) { a = act; }

    public static String q(String s) { return JSONObject.quote(s == null ? "" : s); }

    SharedPreferences p() { return Net.prefs(a); }

    // ---------- sozlamalar ----------
    @JavascriptInterface
    public String info() {
        try {
            JSONObject o = new JSONObject();
            o.put("device", Net.device(a));
            o.put("version", a.getPackageManager().getPackageInfo(a.getPackageName(), 0).versionName);
            o.put("code", a.getPackageManager().getPackageInfo(a.getPackageName(), 0).versionCode);
            o.put("glasses", Voice.glassesConnected(a));
            o.put("glassName", p().getString("glass", ""));
            
            o.put("service", GlassService.I != null);
            o.put("lastLoc", p().getString("lastLoc", ""));
            o.put("battery", ((PowerManager) a.getSystemService(a.POWER_SERVICE)).isIgnoringBatteryOptimizations(a.getPackageName()));
            o.put("exact", Build.VERSION.SDK_INT < 31 || ((AlarmManager) a.getSystemService(a.ALARM_SERVICE)).canScheduleExactAlarms());
            JSONObject perm = new JSONObject();
            String[] ps = {Manifest.permission.RECORD_AUDIO, Manifest.permission.CAMERA, Manifest.permission.ACCESS_FINE_LOCATION};
            for (String x : ps) perm.put(x.substring(x.lastIndexOf('.') + 1), a.checkSelfPermission(x) == 0);
            perm.put("BLUETOOTH_CONNECT", Build.VERSION.SDK_INT < 31 || a.checkSelfPermission("android.permission.BLUETOOTH_CONNECT") == 0);
            perm.put("MEDIA", a.checkSelfPermission(Build.VERSION.SDK_INT >= 33 ? "android.permission.READ_MEDIA_IMAGES" : Manifest.permission.READ_EXTERNAL_STORAGE) == 0);
            perm.put("NOTIFY", Build.VERSION.SDK_INT < 33 || a.checkSelfPermission("android.permission.POST_NOTIFICATIONS") == 0);
            o.put("perm", perm);
            return o.toString();
        } catch (Exception e) { return "{}"; }
    }

    @JavascriptInterface public void set(String k, String v) { p().edit().putString(k, v).apply(); }
    @JavascriptInterface public void setBool(String k, boolean v) { p().edit().putBoolean(k, v).apply(); }
    @JavascriptInterface public String get(String k) { return p().getString(k, ""); }

    @JavascriptInterface
    public void askPerms(String which) {
        ArrayList<String> l = new ArrayList<>();
        for (String w : which.split(",")) {
            switch (w.trim()) {
                case "mic": l.add(Manifest.permission.RECORD_AUDIO); break;
                case "cam": l.add(Manifest.permission.CAMERA); break;
                case "loc": l.add(Manifest.permission.ACCESS_FINE_LOCATION); l.add(Manifest.permission.ACCESS_COARSE_LOCATION); break;
                case "bt": if (Build.VERSION.SDK_INT >= 31) l.add("android.permission.BLUETOOTH_CONNECT"); break;
                case "media":
                    if (Build.VERSION.SDK_INT >= 33) { l.add("android.permission.READ_MEDIA_IMAGES"); l.add("android.permission.READ_MEDIA_VIDEO"); }
                    else l.add(Manifest.permission.READ_EXTERNAL_STORAGE);
                    break;
                case "sync":
                    if (Build.VERSION.SDK_INT >= 31) { l.add("android.permission.BLUETOOTH_SCAN"); l.add("android.permission.BLUETOOTH_CONNECT"); }
                    if (Build.VERSION.SDK_INT >= 33) l.add("android.permission.NEARBY_WIFI_DEVICES");
                    l.add(Manifest.permission.ACCESS_FINE_LOCATION);
                    break;
                case "notify": if (Build.VERSION.SDK_INT >= 33) l.add("android.permission.POST_NOTIFICATIONS"); break;
            }
        }
        if (l.isEmpty()) { a.js("onPermsDone", ""); return; }
        a.requestPermissions(l.toArray(new String[0]), 9);
    }

    @JavascriptInterface
    public void openSettings(String what) {
        Intent i;
        switch (what) {
            case "notif": i = new Intent("android.settings.ACTION_NOTIFICATION_LISTENER_SETTINGS"); break;
            case "bt": i = new Intent(Settings.ACTION_BLUETOOTH_SETTINGS); break;
            case "tts": i = new Intent("com.android.settings.TTS_SETTINGS"); break;
            case "exact": i = new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, Uri.parse("package:" + a.getPackageName())); break;
            case "battery": i = new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, Uri.parse("package:" + a.getPackageName())); break;
            default: i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + a.getPackageName()));
        }
        try { a.startActivity(i); } catch (Exception e) { try { a.startActivity(new Intent(Settings.ACTION_SETTINGS)); } catch (Exception e2) { } }
    }


    @JavascriptInterface public void openUrl(String u) { try { a.startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(u))); } catch (Exception e) { } }
    @JavascriptInterface public void exit() { a.exit(); }
    @JavascriptInterface public String pending() { String p = a.pending; a.pending = ""; return p; }
    @JavascriptInterface public void cancelSos() { if (GlassService.I != null) GlassService.I.cancelSos(); }

    // ---------- fon xizmati ----------
    @JavascriptInterface
    public void service(boolean on) {
        p().edit().putBoolean("service", on).apply();
        if (on) GlassService.start(a);
        else a.stopService(new Intent(a, GlassService.class));
    }

    @JavascriptInterface
    public void convo(boolean on) {
        if (GlassService.I != null) { GlassService.I.setConvo(on); return; }
        p().edit().putBoolean("service", true).apply();
        GlassService.start(a);
        new android.os.Handler(android.os.Looper.getMainLooper()).postDelayed(() -> { if (GlassService.I != null) GlassService.I.setConvo(on); }, 1200);
    }
    @JavascriptInterface public void liveStart(String other) { a.liveStart(other); }
    @JavascriptInterface public void liveStop() { a.liveStop(); }
    @JavascriptInterface public boolean glassSyncBusy() { return GlassSync.busy(); }
    @JavascriptInterface public void glassSync() {
        new GlassSync(a, new GlassSync.Cb() {
            public void status(String st) { a.js("onGlassSync", q(st) + ",0"); }
            public void done(int n, String err) { a.js("onGlassSync", q(err != null ? "❌ " + err : n == 0 ? "✅ Yangi rasm/video yo'q" : "✅ " + n + " ta fayl olindi — galereyada «" + GlassSync.BUCKET + "» va Telegramda") + ",1"); }
        }).start();
    }
    /** Bosh sahifadagi «Rasmga olish» / «Video»: what = photo | vstart | vstop */
    @JavascriptInterface public void glassCapture(final String what) {
        if (Build.VERSION.SDK_INT < 29) { a.js("onGlassCap", q(what) + "," + q("❌ Android 10 yoki yangiroq kerak")); return; }
        GlassSync g = new GlassSync(a, new GlassSync.Cb() {
            public void status(String st) { a.js("onGlassSync", q(st) + ",0"); }
            public void done(int n, String err) {
                String m = err != null ? "❌ " + err
                    : "vstart".equals(what) ? "🔴 Video yozilmoqda — tugatish uchun yana bosing"
                    : "vstop".equals(what) ? "✅ Video galereyada va Telegramda" : "✅ Rasm galereyada va Telegramda";
                a.js("onGlassCap", q(what) + "," + q(m));
            }
        });
        if ("photo".equals(what)) g.photo(); else if ("vstart".equals(what)) g.videoStart(); else g.videoStop();
        g.start();
    }
    @JavascriptInterface public void keepOn(final boolean on) {
        a.runOnUiThread(() -> { if (on) a.getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); else a.getWindow().clearFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); });
    }
    @JavascriptInterface public void liveTalk() { Live L = Live.cur; if (L != null) L.myTurn(); }
    @JavascriptInterface public void liveMode(String m) {
        if (!"listen".equals(m) && !"screen".equals(m)) m = "talk";
        Net.prefs(a).edit().putString("liveMode", m).apply();
        Live L = Live.cur;
        if (L != null) {
            // «Telefon ovozi» ga o'tish yoki undan chiqish — ruxsat kerak, shuning uchun qayta ishga tushiramiz
            boolean needRestart = "screen".equals(m) != "screen".equals(L.mode());
            if (needRestart) { String o = Net.prefs(a).getString("otherLang", "en"); a.liveStop(); a.liveStart(o); }
            else L.setMode(m);
        }
    }
    @JavascriptInterface public String liveModeGet() { Live L = Live.cur; return L != null ? L.mode() : Net.prefs(a).getString("liveMode", "talk"); }
    @JavascriptInterface public boolean liveOn() { return (a.live != null && a.live.running()) || (GlassService.I != null && GlassService.I.convo); }
    @JavascriptInterface public boolean convoOn() { return GlassService.I != null && GlassService.I.convo; }
    @JavascriptInterface public void claimButton() { if (GlassService.I != null) GlassService.I.claim(); }

    // ---------- ovoz ----------
    @JavascriptInterface
    public void listen(final String lang) {
        a.voice.listen(lang, this);
    }

    @Override public void partial(String t) { a.js("onListen", q("partial") + "," + q(t)); }
    @Override public void result(String t) { a.js("onListen", q("audio") + "," + q(t)); }
    @Override public void error(String m) { a.js("onListen", q("error") + "," + q(m)); }

    @JavascriptInterface public void listenFar(final String lang) { a.voice.listen(lang, this, false); }
    @JavascriptInterface public void speakLoud(String text, String lang) { a.spk.speakLoud(text, lang); }
    @JavascriptInterface public void stopListen() { a.voice.cancel(); }
    @JavascriptInterface public void doneListen() { a.voice.done(); }
    @JavascriptInterface public void speak(String text, String lang) { a.spk.speak(text, lang); }
    @JavascriptInterface public void playWav(String b64) { a.spk.playWav(b64); }
    @JavascriptInterface public void stopSpeak() { a.spk.stop(); }
    @JavascriptInterface public int ttsHas(String lang) { return a.spk.has(lang); }

    // ---------- rasm ----------
    @JavascriptInterface public void camera(String mode) { a.runOnUiThread(() -> a.takePhoto(mode)); }
    @JavascriptInterface public void gallery(String mode) { a.runOnUiThread(() -> a.pickPhoto(mode)); }

    /** Ko'zoynak hozir rasmga oladi va shu rasm to'g'ridan-to'g'ri olinadi (CyanGlasses'siz). */
    @JavascriptInterface
    public void lastPhoto(final String mode) {
        if (Build.VERSION.SDK_INT < 29) { a.js("onPhotoError", q("Android 10 yoki yangiroq kerak")); return; }
        final GlassSync[] g = new GlassSync[1];
        g[0] = new GlassSync(a, new GlassSync.Cb() {
            public void status(String st) { a.js("onGlassSync", q(st) + ",0"); }
            public void done(int n, String err) {
                Uri u = g[0].newestPhoto;
                if (u == null) { a.js("onPhotoError", q(err != null ? err : "Ko'zoynakdan rasm olinmadi")); return; }
                a.shotMode = mode;
                a.sendPhoto(u);
            }
        }).shot();
        g[0].start();
    }

    Uri latest(Uri base, String bucket) {
        String sel = bucket.isEmpty() ? null : MediaStore.MediaColumns.BUCKET_DISPLAY_NAME + "=?";
        String[] args = bucket.isEmpty() ? null : new String[]{bucket};
        try (Cursor c = a.getContentResolver().query(base, new String[]{MediaStore.MediaColumns._ID}, sel, args, MediaStore.MediaColumns.DATE_ADDED + " DESC")) {
            if (c != null && c.moveToFirst()) return ContentUris.withAppendedId(base, c.getLong(0));
        } catch (Exception e) { }
        return null;
    }

    /** Galereyadagi papkalar ro'yxati (ko'zoynak ilovasi saqlaydigan papkani tanlash uchun). */
    @JavascriptInterface
    public String buckets() {
        JSONObject cnt = new JSONObject();
        try (Cursor c = a.getContentResolver().query(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, new String[]{MediaStore.MediaColumns.BUCKET_DISPLAY_NAME}, null, null, null)) {
            while (c != null && c.moveToNext()) {
                String b = c.getString(0);
                if (b == null) continue;
                cnt.put(b, cnt.optInt(b, 0) + 1);
            }
        } catch (Exception e) { }
        return cnt.toString();
    }

    /** Oxirgi N ta rasm/videoni Telegramga yuborish. */
    @JavascriptInterface
    public void sendLatest(final int n) {
        new Thread(() -> {
            int ok = 0, tried = 0;
            String bucket = p().getString("bucket", "");
            Uri base = MediaStore.Images.Media.EXTERNAL_CONTENT_URI;
            String sel = bucket.isEmpty() ? null : MediaStore.MediaColumns.BUCKET_DISPLAY_NAME + "=?";
            String[] args = bucket.isEmpty() ? null : new String[]{bucket};
            try (Cursor c = a.getContentResolver().query(base, new String[]{MediaStore.MediaColumns._ID, MediaStore.MediaColumns.DISPLAY_NAME}, sel, args, MediaStore.MediaColumns.DATE_ADDED + " DESC")) {
                while (c != null && c.moveToNext() && tried < n) {
                    tried++;
                    if (GlassService.upload(a, ContentUris.withAppendedId(base, c.getLong(0)), c.getString(1), "photo")) ok++;
                    a.js("onSendProgress", tried + "," + n);
                }
            } catch (Exception e) { }
            a.js("onSendDone", ok + "," + tried);
        }).start();
    }

    // ---------- joylashuv, kompas ----------
    @JavascriptInterface
    public void location() {
        a.runOnUiThread(() -> Geo.get(a, l -> a.js("onLocation", l == null ? "null,null" : l.getLatitude() + "," + l.getLongitude())));
    }

    @JavascriptInterface public boolean compass(boolean on) { if (on) return a.compass.start(); a.compass.stop(); return true; }

    // ---------- SOS ----------
    @JavascriptInterface
    public void sos() {
        if (GlassService.I != null) { GlassService.I.sos(); return; }
        Intent i = new Intent(a, GlassService.class).setAction("sos");
        a.startForegroundService(i);
    }

    // ---------- xabarlar ----------


    // ---------- eslatmalar ----------
    @JavascriptInterface public void reminders(String json) { Alarm.save(a, json); }

    // ---------- dars yozuvi (konspekt) ----------
    @JavascriptInterface
    public String recStart(boolean glasses) {
        try {
            if (glasses) a.voice.micOn();
            recFile = new File(a.getCacheDir(), "dars.m4a");
            rec = new MediaRecorder();
            rec.setAudioSource(glasses ? MediaRecorder.AudioSource.VOICE_COMMUNICATION : MediaRecorder.AudioSource.MIC);
            rec.setOutputFormat(MediaRecorder.OutputFormat.MPEG_4);
            rec.setAudioEncoder(MediaRecorder.AudioEncoder.AAC);
            rec.setAudioChannels(1);
            rec.setAudioSamplingRate(16000);
            rec.setAudioEncodingBitRate(24000);
            rec.setMaxDuration(60 * 60 * 1000);
            rec.setOutputFile(recFile.getAbsolutePath());
            rec.setOnInfoListener((r, what, extra) -> { if (what == MediaRecorder.MEDIA_RECORDER_INFO_MAX_DURATION_REACHED) a.js("onRecLimit", ""); });
            rec.prepare();
            rec.start();
            recStart = System.currentTimeMillis();
            return "";
        } catch (Exception e) { rec = null; a.voice.micOff(); return "Yozib bo'lmadi: " + e.getMessage(); }
    }

    @JavascriptInterface
    public void recStop(final boolean send) {
        try { if (rec != null) { rec.stop(); rec.release(); } } catch (Exception e) { }
        rec = null;
        a.voice.micOff();
        final long sec = (System.currentTimeMillis() - recStart) / 1000;
        if (!send) return;
        if (sec < 5) { a.js("onLecture", q("error") + "," + q("Yozuv juda qisqa")); return; }
        new Thread(() -> {
            try {
                FileInputStream in = new FileInputStream(recFile);
                byte[] d = Net.bytes(in, 25L * 1024 * 1024);
                JSONObject r = Net.post(a, "/ai", new JSONObject().put("mode", "lecture").put("audio", Base64.encodeToString(d, Base64.NO_WRAP)).put("audioType", "audio/mp4"));
                if (r == null) a.js("onLecture", q("error") + "," + q("Server bilan aloqa yo'q"));
                else if (r.has("text")) a.js("onLecture", q("ok") + "," + q(r.getString("text")));
                else a.js("onLecture", q("error") + "," + q(r.optString("msg", "Xato")));
            } catch (Exception e) { a.js("onLecture", q("error") + "," + q(String.valueOf(e.getMessage()))); }
        }).start();
    }

    @JavascriptInterface public int recSeconds() { return rec == null ? -1 : (int) ((System.currentTimeMillis() - recStart) / 1000); }
}
