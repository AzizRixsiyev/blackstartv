package uz.blackstar.kozoynak;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.bluetooth.BluetoothDevice;
import android.content.BroadcastReceiver;
import android.content.ContentUris;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.SharedPreferences;
import android.content.pm.ServiceInfo;
import android.database.ContentObserver;
import android.database.Cursor;
import android.location.Location;
import android.media.AudioAttributes;
import android.media.AudioFormat;
import android.media.AudioTrack;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.KeyEvent;
import org.json.JSONObject;

/**
 * Doimiy fon xizmati: ko'zoynak tugmasi (1/2/3 marta), SOS, yangi rasm/videolarni Telegramga yuborish,
 * ko'zoynak uzilganda joyni saqlash, eslatma va xabarlarni ovozda o'qish.
 */
public class GlassService extends Service {
    public static GlassService I;
    public static MainActivity front;   // ilova oynasi ochiq bo'lsa

    private final Handler h = new Handler(Looper.getMainLooper());
    private Speaker spk;
    private Voice voice;
    private MediaSession ms;
    private int presses = 0;
    private ContentObserver obs;
    private long lastMedia;
    private boolean busy = false;

    public static void start(Context c) {
        Intent i = new Intent(c, GlassService.class);
        try { if (Build.VERSION.SDK_INT >= 26) c.startForegroundService(i); else c.startService(i); } catch (Exception e) { }
    }

    public static void say(Context c, String text) {
        if (I != null) { I.speakAuto(text); return; }
        Intent i = new Intent(c, GlassService.class).putExtra("say", text);
        try { c.startForegroundService(i); } catch (Exception e) { }
    }

    @Override public IBinder onBind(Intent i) { return null; }

    @Override
    public void onCreate() {
        super.onCreate();
        I = this;
        goForeground();
        spk = new Speaker(this);
        voice = new Voice(this);
        lastMedia = System.currentTimeMillis() / 1000;
        setupSession();
        IntentFilter f = new IntentFilter();
        f.addAction(BluetoothDevice.ACTION_ACL_DISCONNECTED);
        f.addAction(BluetoothDevice.ACTION_ACL_CONNECTED);
        if (Build.VERSION.SDK_INT >= 33) registerReceiver(bt, f, Context.RECEIVER_EXPORTED); else registerReceiver(bt, f);
        obs = new ContentObserver(h) { @Override public void onChange(boolean self, Uri u) { h.removeCallbacks(scan); h.postDelayed(scan, 2500); } };
        try {
            getContentResolver().registerContentObserver(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, true, obs);
            getContentResolver().registerContentObserver(MediaStore.Video.Media.EXTERNAL_CONTENT_URI, true, obs);
        } catch (Exception e) { }
    }

    private void goForeground() {
        NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        nm.createNotificationChannel(new NotificationChannel("glass", "Ko'zoynak xizmati", NotificationManager.IMPORTANCE_LOW));
        PendingIntent pi = PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class), PendingIntent.FLAG_IMMUTABLE);
        Notification n = new Notification.Builder(this, "glass")
            .setContentTitle("Black Star Ko'zoynak")
            .setContentText("2 marta tegish — yordamchi, uzoq bosish — avto tarjima")
            .setSmallIcon(R.drawable.ic_stat).setContentIntent(pi).setOngoing(true).build();
        // ilova yopiq bo'lsa ham mikrofon va joylashuv ishlashi uchun turlar; ruxsat yetmasa — kamroq turlar bilan
        boolean mic = checkSelfPermission(android.Manifest.permission.RECORD_AUDIO) == 0;
        boolean loc = checkSelfPermission(android.Manifest.permission.ACCESS_FINE_LOCATION) == 0;
        int dev = ServiceInfo.FOREGROUND_SERVICE_TYPE_CONNECTED_DEVICE | (projWanted && Build.VERSION.SDK_INT >= 29 ? ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PROJECTION : 0);
        int[] tries = {
            dev | (mic ? ServiceInfo.FOREGROUND_SERVICE_TYPE_MICROPHONE : 0) | (loc ? ServiceInfo.FOREGROUND_SERVICE_TYPE_LOCATION : 0),
            dev | (loc ? ServiceInfo.FOREGROUND_SERVICE_TYPE_LOCATION : 0),
            dev,
            ServiceInfo.FOREGROUND_SERVICE_TYPE_LOCATION,
        };
        for (int t : tries) {
            try { if (Build.VERSION.SDK_INT >= 29) startForeground(1, n, t); else startForeground(1, n); return; } catch (Exception e) { }
        }
        stopSelf();
    }

    @Override
    public int onStartCommand(Intent i, int flags, int id) {
        GlassSync.startWatch(this);
        GlassSync.warmUp(this);   // ko'zoynakka oldindan ulanib turadi — rasm/video tugmasi darhol ishlaydi
        if (i != null) {
            if (i.hasExtra("say")) speakAuto(i.getStringExtra("say"));
            if (Intent.ACTION_MEDIA_BUTTON.equals(i.getAction())) {
                KeyEvent k = i.getParcelableExtra(Intent.EXTRA_KEY_EVENT);
                if (k != null) key(k);
            }
            if ("sos".equals(i.getAction())) sos();
            if ("proj".equals(i.getAction())) startProjection(i.getIntExtra("code", 0), (Intent) i.getParcelableExtra("data"));
        }
        return START_STICKY;
    }

    @Override
    public void onDestroy() {
        I = null;
        try { unregisterReceiver(bt); } catch (Exception e) { }
        if (obs != null) getContentResolver().unregisterContentObserver(obs);
        if (ms != null) ms.release();
        if (spk != null) spk.shutdown();
        super.onDestroy();
    }

    SharedPreferences p() { return Net.prefs(this); }

    // ---------------- ko'zoynak tugmasi ----------------
    private void setupSession() {
        ms = new MediaSession(this, "BlackStarKozoynak");
        ms.setCallback(new MediaSession.Callback() {
            @Override public boolean onMediaButtonEvent(Intent i) {
                KeyEvent k = i.getParcelableExtra(Intent.EXTRA_KEY_EVENT);
                if (k != null) key(k);
                return true;
            }
        });
        ms.setPlaybackState(new PlaybackState.Builder()
            .setActions(PlaybackState.ACTION_PLAY_PAUSE | PlaybackState.ACTION_PLAY | PlaybackState.ACTION_PAUSE | PlaybackState.ACTION_SKIP_TO_NEXT | PlaybackState.ACTION_SKIP_TO_PREVIOUS)
            .setState(PlaybackState.STATE_PAUSED, 0, 1f).build());
        ms.setActive(true);
        claim();
    }

    /** Tugma bosilishi bizning ilovaga kelishi uchun qisqa jim ovoz chalinadi. */
    public void claim() {
        new Thread(() -> {
            try {
                int rate = 16000, n = rate / 4;
                AudioTrack t = new AudioTrack.Builder()
                    .setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_MUSIC).build())
                    .setAudioFormat(new AudioFormat.Builder().setEncoding(AudioFormat.ENCODING_PCM_16BIT).setSampleRate(rate).setChannelMask(AudioFormat.CHANNEL_OUT_MONO).build())
                    .setBufferSizeInBytes(n * 2).setTransferMode(AudioTrack.MODE_STATIC).build();
                t.write(new short[n], 0, n);
                ms.setPlaybackState(new PlaybackState.Builder().setActions(PlaybackState.ACTION_PLAY_PAUSE).setState(PlaybackState.STATE_PLAYING, 0, 1f).build());
                t.play();
                Thread.sleep(400);
                t.release();
                ms.setPlaybackState(new PlaybackState.Builder().setActions(PlaybackState.ACTION_PLAY_PAUSE | PlaybackState.ACTION_PLAY | PlaybackState.ACTION_PAUSE | PlaybackState.ACTION_SKIP_TO_NEXT).setState(PlaybackState.STATE_PAUSED, 0, 1f).build());
            } catch (Exception e) { }
        }).start();
    }

    /**
     * AIMB-G2 (CyanGlasses) sensori: 2 marta tegish = PLAY_PAUSE, uzoq bosish = NEXT, 3 marta tegish = PREVIOUS.
     * Boshqa ko'zoynaklar uchun: PLAY_PAUSE ni 1/2/3 marta bosish ham ishlaydi.
     */
    void key(KeyEvent k) {
        if (k.getAction() != KeyEvent.ACTION_DOWN || k.getRepeatCount() > 0) return;
        if (sosPending) { cancelSos(); return; }
        int c = k.getKeyCode();
        if (c == KeyEvent.KEYCODE_MEDIA_NEXT) { press(2); return; }
        if (c == KeyEvent.KEYCODE_MEDIA_PREVIOUS) { press(2); return; }
        if (c == KeyEvent.KEYCODE_HEADSETHOOK || c == KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE || c == KeyEvent.KEYCODE_MEDIA_PLAY || c == KeyEvent.KEYCODE_MEDIA_PAUSE) {
            presses++;
            h.removeCallbacks(count);
            h.postDelayed(count, 750);
        }
    }

    private final Runnable count = () -> { int n = presses; presses = 0; press(n); };

    void press(int n) {
        // Jonli tarjima ishlayapti: 2 marta tegish — «Men gapiraman», uzoq bosish — rejim almashadi
        Live L = Live.cur;
        if (L != null && L.running()) {
            if (n >= 2) { L.setMode(!L.talk()); say(this, L.talk() ? "Suhbat rejimi" : "Tinglash rejimi"); }
            else { if (!L.turn()) beep(); L.myTurn(); }
            return;
        }
        MainActivity a = front;
        if (n >= 2) { toggleConvo(); return; }   // uzoq bosish: avto suhbat yoqish/o'chirish
        if (a != null) { a.js("onGlassButton", String.valueOf(n)); return; }
        if (n <= 1) backgroundAsk("assistant", "uz", null);
        else toggleConvo();
    }

    /** Ilova yopiq bo'lsa ham: eshitadi → serverga → javobni quloqqa aytadi. */
    void backgroundAsk(final String mode, final String lang, final String to) {
        if (busy) { voice.cancel(); spk.stop(); busy = false; return; }
        busy = true;
        beep();
        voice.listen(lang, new Voice.Cb() {
            public void partial(String t) { }
            public void error(String m) { busy = false; speakAuto(m); }
            public void result(final String audio) {
                new Thread(() -> {
                    try {
                        JSONObject b = new JSONObject().put("mode", mode).put("audio", audio).put("audioType", "audio/mp4").put("from", lang).put("to", to == null ? "uz" : to);
                        JSONObject r = Net.post(GlassService.this, "/ai", b);
                        busy = false;
                        if (r == null) { speakAuto("Internet yoki server bilan aloqa yo'q"); return; }
                        String ans = r.optString("text", r.optString("msg", "Javob kelmadi"));
                        if ("translate".equals(mode) && to != null && !"uz".equals(to)) spk.speakLoud(ans, to); else speakAuto(ans);
                    } catch (Exception e) { busy = false; }
                }).start();
            }
        });
    }

    // ---------------- Avto suhbat (tugmasiz, uzluksiz tarjima) ----------------
    public boolean convo = false;
    private Stream stream;
    private final java.util.concurrent.ExecutorService net = java.util.concurrent.Executors.newSingleThreadExecutor();
    private final java.util.ArrayDeque<String[]> queue = new java.util.ArrayDeque<>();   // {turi, matn/wav, til}
    private boolean playing = false;

    public void toggleConvo() { setConvo(!convo); }

    private Live live;

    public void setConvo(boolean on) {
        if (on == convo) return;
        convo = on;
        voice.cancel(); spk.stop();
        synchronized (queue) { queue.clear(); playing = false; }
        beep();
        if (front != null) front.js("onConvoState", on ? "1" : "0");
        if (on) {
            spk.setOnDone(() -> h.post(this::playNext));
            spk.speak("Jonli tarjima yoqildi", "uz");
            // 1-yo'l: Google jonli tarjimasi (tabiiy ovoz, uzluksiz). Ishlamasa — 2-yo'l: bo'lak-bo'lak tarjima.
            live = new Live(this, new Live.Cb() {
                public void state(String st) { }
                public void text(boolean mine, String heard, String tr) {
                    if (front != null) front.js("onConvo", Bridge.q(mine ? "me" : "th") + "," + Bridge.q(heard) + "," + Bridge.q(tr));
                }
                public void failed(String why) { h.post(() -> { if (convo) startChunked(); }); }
            });
            h.postDelayed(() -> { if (convo && live != null) live.start(p().getString("otherLang", "en")); }, 1500);
        } else {
            if (live != null) live.stop();
            live = null;
            if (stream != null) stream.stop();
            stream = null;
            spk.setOnDone(null);
            spk.speak("Jonli tarjima o'chirildi", "uz");
        }
    }

    /** Zaxira yo'l: gapni bo'laklab serverga yuborish. */
    private void startChunked() {
        if (live != null) live.stop();
        live = null;
        stream = new Stream(new Stream.Cb() {
            public void segment(final byte[] wav) { net.submit(() -> process(wav)); }
            public void level(boolean speaking) { }
        });
        stream.start();
    }

    /** Har bir bo'lak: tarjima (+ kerak bo'lsa tabiiy ovoz) — yozish bu paytda davom etadi. */
    private void process(byte[] wav) {
        if (!convo) return;
        try {
            String other = p().getString("otherLang", "en");
            JSONObject r = Net.post(this, "/ai", new JSONObject().put("mode", "auto_translate")
                .put("audio", Base64.encodeToString(wav, Base64.NO_WRAP)).put("audioType", "audio/wav").put("to", other));
            if (r == null || !convo) return;
            String heard = r.optString("heard", ""), text = r.optString("text", "");
            if (heard.isEmpty() || text.isEmpty()) return;
            boolean mine = "uz".equals(r.optString("lang"));
            if (front != null) front.js("onConvo", Bridge.q(mine ? "me" : "th") + "," + Bridge.q(heard) + "," + Bridge.q(text));
            String[] item;
            if (mine) item = new String[]{ "phone".equals(p().getString("myOut", "phone")) ? "loud" : "say", text, other };
            else if (p().getBoolean("convoNatural", false)) {
                JSONObject t = Net.post(this, "/tts", new JSONObject().put("text", text).put("lang", "uz").put("voice", p().getString("voice", "m")));
                item = t != null && t.has("wav") ? new String[]{ "wav", t.getString("wav"), "uz" } : new String[]{ "say", text, "uz" };
            } else item = new String[]{ "say", text, "uz" };       // eng tez: telefon ovozi, ko'zoynakda
            synchronized (queue) { queue.addLast(item); }
            h.post(() -> { if (!playing) playNext(); });
        } catch (Exception e) { }
    }

    private void playNext() {
        String[] it;
        synchronized (queue) { it = queue.pollFirst(); playing = it != null; }
        if (stream != null) stream.pause(false);
        if (it == null || !convo) { playing = false; return; }
        if ("loud".equals(it[0])) { if (stream != null) stream.pause(true); spk.speakLoud(it[1], it[2]); }   // o'z ovozini eshitmasin
        else if ("wav".equals(it[0])) spk.playWav(it[1]);
        else spk.speak(it[1], it[2]);
    }

    void beep() {
        try {
            Vibrator v = (Vibrator) getSystemService(VIBRATOR_SERVICE);
            v.vibrate(VibrationEffect.createOneShot(60, VibrationEffect.DEFAULT_AMPLITUDE));
        } catch (Exception e) { }
        try { new android.media.ToneGenerator(android.media.AudioManager.STREAM_MUSIC, 60).startTone(android.media.ToneGenerator.TONE_PROP_BEEP, 120); } catch (Exception e) { }
    }

    /** O'zbekcha matn: serverning tabiiy ovozi (sozlamada yoqilgan bo'lsa), aks holda telefon ovozi. */
    public void speakAuto(final String text) {
        if (text == null || text.isEmpty()) return;
        if (!"1".equals(p().getString("srvVoiceOff", "")) && !p().getString("token", "").isEmpty()) {
            new Thread(() -> {
                try {
                    JSONObject r = Net.post(this, "/tts", new JSONObject().put("text", text).put("lang", "uz").put("voice", p().getString("voice", "m")));
                    if (r != null && r.has("wav")) { final String w = r.getString("wav"); h.post(() -> spk.playWav(w)); return; }
                } catch (Exception e) { }
                h.post(() -> spk.speak(text, "uz"));
            }).start();
        } else spk.speak(text, "uz");
    }

    public void speakLang(String text, String lang) { spk.speak(text, lang); }

    // ---------------- SOS ----------------
    private boolean sosPending = false;
    private final Runnable sosRun = () -> { sosPending = false; sos(); };

    /** Tasodifan bosilmasligi uchun: 6 soniya ichida istalgan tegish bilan bekor qilsa bo'ladi. */
    public void sosCountdown() {
        if (sosPending) { cancelSos(); return; }
        sosPending = true;
        try { ((Vibrator) getSystemService(VIBRATOR_SERVICE)).vibrate(VibrationEffect.createOneShot(300, VibrationEffect.DEFAULT_AMPLITUDE)); } catch (Exception e) { }
        spk.speak("SOS olti soniyadan keyin yuboriladi. Bekor qilish uchun ko'zoynakka ikki marta teging.", "uz");
        if (front != null) front.js("onSosCountdown", "6");
        h.postDelayed(sosRun, 6500);
    }

    public void cancelSos() {
        sosPending = false;
        h.removeCallbacks(sosRun);
        spk.speak("SOS bekor qilindi", "uz");
        if (front != null) front.js("onSosCancel", "");
    }

    public void sos() {
        try {
            Vibrator v = (Vibrator) getSystemService(VIBRATOR_SERVICE);
            v.vibrate(VibrationEffect.createWaveform(new long[]{0, 400, 150, 400, 150, 400}, -1));
        } catch (Exception e) { }
        spk.speak("SOS yuborilmoqda", "uz");
        if (front != null) front.js("onSosStart", "1");
        Geo.get(this, loc -> new Thread(() -> {
            double lat = loc == null ? 0 : loc.getLatitude(), lon = loc == null ? 0 : loc.getLongitude();
            int sent = 0;
            try {
                JSONObject r = Net.post(this, "/sos", new JSONObject().put("lat", lat).put("lon", lon));
                if (r != null) sent = r.optInt("sent", 0);
            } catch (Exception e) { }
            final boolean okAny = sent > 0;
            final String msg = okAny ? "SOS yuborildi. Yaqinlaringizga joylashuvingiz ketdi." : "SOS yuborib bo'lmadi. Internetni tekshiring.";
            h.post(() -> { spk.speak(msg, "uz"); if (front != null) front.js("onSosDone", okAny ? "1" : "0"); });
        }).start());
    }


    // ---------------- ko'zoynagim qayerda ----------------
    private final BroadcastReceiver bt = new BroadcastReceiver() {
        @Override public void onReceive(Context c, Intent i) {
            BluetoothDevice d = i.getParcelableExtra(BluetoothDevice.EXTRA_DEVICE);
            String name = "";
            try { name = d == null ? "" : String.valueOf(d.getName()); } catch (SecurityException e) { }
            String mine = p().getString("glass", "");
            if (!mine.isEmpty() && !name.equalsIgnoreCase(mine)) return;
            if (mine.isEmpty() && !name.isEmpty()) {
                // birinchi ulangan audio qurilmani eslab qolamiz
                if (BluetoothDevice.ACTION_ACL_CONNECTED.equals(i.getAction())) h.postDelayed(() -> { if (Voice.glassesConnected(GlassService.this)) p().edit().putString("glass", fname(i)).apply(); }, 3000);
                return;
            }
            final String ev = BluetoothDevice.ACTION_ACL_DISCONNECTED.equals(i.getAction()) ? "off" : "on";
            if (ev.equals("on")) { claim(); return; }
            Geo.get(GlassService.this, loc -> {
                if (loc == null) return;
                p().edit().putString("lastLoc", loc.getLatitude() + "," + loc.getLongitude() + "," + System.currentTimeMillis()).apply();
                new Thread(() -> { try { Net.post(GlassService.this, "/lost", new JSONObject().put("lat", loc.getLatitude()).put("lon", loc.getLongitude()).put("ev", ev)); } catch (Exception e) { } }).start();
            });
        }
    };

    private String fname(Intent i) {
        try { BluetoothDevice d = i.getParcelableExtra(BluetoothDevice.EXTRA_DEVICE); return d == null ? "" : String.valueOf(d.getName()); } catch (SecurityException e) { return ""; }
    }

    // ---------------- yangi rasm/video → Telegram ----------------
    private final Runnable scan = () -> new Thread(this::scanNew).start();

    private synchronized void scanNew() {
        SharedPreferences p = p();
        String bucket = p.getString("bucket", "");
        if (!p.getBoolean("autoSend", false) && (bucket.isEmpty() || !p.getBoolean("autoDescribe2", false))) { lastMedia = System.currentTimeMillis() / 1000; return; }
        long since = lastMedia;
        for (int kind = 0; kind < 2; kind++) {
            Uri base = kind == 0 ? MediaStore.Images.Media.EXTERNAL_CONTENT_URI : MediaStore.Video.Media.EXTERNAL_CONTENT_URI;
            String sel = MediaStore.MediaColumns.DATE_ADDED + ">?" + (bucket.isEmpty() ? "" : " AND " + MediaStore.MediaColumns.BUCKET_DISPLAY_NAME + "=?");
            String[] args = bucket.isEmpty() ? new String[]{String.valueOf(since)} : new String[]{String.valueOf(since), bucket};
            try (Cursor c = getContentResolver().query(base, new String[]{MediaStore.MediaColumns._ID, MediaStore.MediaColumns.DISPLAY_NAME, MediaStore.MediaColumns.DATE_ADDED, MediaStore.MediaColumns.SIZE, MediaStore.MediaColumns.BUCKET_DISPLAY_NAME}, sel, args, MediaStore.MediaColumns.DATE_ADDED + " ASC")) {
                while (c != null && c.moveToNext()) {
                    long id = c.getLong(0), added = c.getLong(2), size = c.getLong(3);
                    lastMedia = Math.max(lastMedia, added);
                    Uri u = ContentUris.withAppendedId(base, id);
                    if (GlassSync.BUCKET.equals(c.getString(4))) continue;   // bevosita olingan — o'zi yuboradi
                    if (kind == 0 && !bucket.isEmpty() && p.getBoolean("autoDescribe2", false)) describe(u);
                    if (!p.getBoolean("autoSend", false) || size > 20L * 1024 * 1024) continue;
                    upload(u, c.getString(1), kind == 0 ? "photo" : "video");
                }
            } catch (Exception e) { }
        }
    }

    public void describePublic(Uri u) { describe(u); }

    // ---------------- Telefonning ichki ovozi (YouTube tarjimasi uchun) ----------------
    public static volatile android.media.projection.MediaProjection proj;
    private boolean projWanted = false;

    private void startProjection(int code, Intent data) {
        try {
            projWanted = true;
            goForeground();   // Android 14: avval mediaProjection turidagi xizmat, keyin ruxsat
            android.media.projection.MediaProjectionManager m = (android.media.projection.MediaProjectionManager) getSystemService(MEDIA_PROJECTION_SERVICE);
            proj = m.getMediaProjection(code, data);
            if (proj != null) proj.registerCallback(new android.media.projection.MediaProjection.Callback() {
                @Override public void onStop() { proj = null; }
            }, h);
        } catch (Exception e) { proj = null; }
        MainActivity a = front;
        if (a != null) a.projReady(proj != null);
    }

    public void stopProjection() {
        try { if (proj != null) proj.stop(); } catch (Exception e) { }
        proj = null;
        if (projWanted) { projWanted = false; goForeground(); }
    }

    /** Ko'zoynakdan kelgan yangi rasmni AI ga ko'rsatib, nima ekanini quloqqa aytadi. */
    private void describe(Uri u) {
        try {
            android.graphics.BitmapFactory.Options o = new android.graphics.BitmapFactory.Options();
            o.inSampleSize = 2;
            android.graphics.Bitmap bm = android.graphics.BitmapFactory.decodeStream(getContentResolver().openInputStream(u), null, o);
            if (bm == null) return;
            float sc = Math.min(1f, 1280f / Math.max(bm.getWidth(), bm.getHeight()));
            android.graphics.Bitmap sm = android.graphics.Bitmap.createScaledBitmap(bm, Math.round(bm.getWidth() * sc), Math.round(bm.getHeight() * sc), true);
            java.io.ByteArrayOutputStream bo = new java.io.ByteArrayOutputStream();
            sm.compress(android.graphics.Bitmap.CompressFormat.JPEG, 82, bo);
            JSONObject r = Net.post(this, "/ai", new JSONObject().put("mode", p().getString("photoMode", "describe")).put("image", Base64.encodeToString(bo.toByteArray(), Base64.NO_WRAP)).put("to", "uz"));
            if (r != null && r.has("text")) {
                final String t = r.getString("text");
                h.post(() -> { speakAuto(t); if (front != null) front.js("onAutoPhoto", Bridge.q(t)); });
            }
        } catch (Exception e) { }
    }

    public static boolean upload(Context ctx, Uri u, String name, String type) {
        try {
            byte[] data = Net.bytes(ctx.getContentResolver().openInputStream(u), 20L * 1024 * 1024);
            JSONObject r = Net.post(ctx, "/media", new JSONObject().put("type", type).put("name", name).put("data", Base64.encodeToString(data, Base64.NO_WRAP)));
            return r != null && r.optInt("ok", 0) == 1;
        } catch (Exception e) { return false; }
    }

    private void upload(Uri u, String name, String type) { upload(this, u, name, type); }
}
