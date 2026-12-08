package uz.blackstar.kozoynak;

import android.bluetooth.BluetoothAdapter;
import android.bluetooth.BluetoothDevice;
import android.bluetooth.BluetoothGatt;
import android.bluetooth.BluetoothGattCallback;
import android.bluetooth.BluetoothGattCharacteristic;
import android.bluetooth.BluetoothGattDescriptor;
import android.bluetooth.BluetoothGattService;
import android.bluetooth.BluetoothManager;
import android.bluetooth.BluetoothProfile;
import android.bluetooth.le.ScanCallback;
import android.bluetooth.le.ScanResult;
import android.content.ContentValues;
import android.content.Context;
import android.content.SharedPreferences;
import android.net.ConnectivityManager;
import android.net.LinkProperties;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.NetworkRequest;
import android.net.RouteInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;
import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.URL;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.Semaphore;
import java.util.concurrent.TimeUnit;

/**
 * Ko'zoynakdagi rasm/videolarni CyanGlasses'siz olib keladi (HeyCyan protokoli, AIMB-G2 Pro = AQC).
 *  1) BLE: 0xBC kadr, buyruq 0x41, «02 01 04 02» — ko'zoynak o'z Wi-Fi nuqtasini yoqadi va nomi/parolini aytadi.
 *  2) Telefon shu nuqtaga ulanadi (faqat ko'zoynak uchun, internet mobil tarmoqda qoladi).
 *  3) GET /storage/sd0/C/DCIM/1/vf_list.txt (yoki /files/media.config) — fayllar ro'yxati, keyin har biri yuklanadi.
 *  4) «02 01 09» — uzatish rejimidan chiqish. Yangi fayllar galereyaga va Telegramga.
 * Protokol ochiq manba CyanBridge (Apache-2.0) hujjatlari asosida.
 */
public class GlassSync {
    public interface Cb { void status(String s); void done(int count, String error); }

    static final UUID SVC = UUID.fromString("de5bf728-d711-4e47-af26-65e3012a5dc7");
    static final UUID WR = UUID.fromString("de5bf72a-d711-4e47-af26-65e3012a5dc7");
    static final UUID NT = UUID.fromString("de5bf729-d711-4e47-af26-65e3012a5dc7");
    static final UUID CCCD = UUID.fromString("00002902-0000-1000-8000-00805f9b34fb");
    public static final String BUCKET = "BlackStar Kozoynak";

    static volatile boolean running = false;

    private final Context ctx;
    private final Cb cb;
    // ---- Doimiy Bluetooth aloqa (barcha buyruqlar uchun bitta; har safar qayta qidirilmaydi) ----
    private static volatile BluetoothGatt gatt;
    private static volatile BluetoothGattCharacteristic wr;
    private static final Semaphore writeDone = new Semaphore(0);
    private static volatile CountDownLatch ready = new CountDownLatch(1);
    private static volatile int lastStatus = 0;
    private static volatile BluetoothGattCharacteristic pendingWr;
    private static volatile String why = "";
    private static volatile boolean connected = false;
    private static volatile String linkName = "";
    private static volatile GlassSync active;     // xabarlarni hozir kutayotgan jarayon
    private static Context appCtx;
    private static final Object linkLock = new Object(), sendLock = new Object();
    private static volatile boolean connecting = false;
    private volatile String ssid = null, psk = null, nak = null;
    private volatile boolean acked = false;
    private volatile String replyHex = "";
    private volatile String bleIp = null, wifiErr = null, lastHttp = "";
    private ByteArrayOutputStream partial = null;
    private ConnectivityManager.NetworkCallback netCb;

    public GlassSync(Context c, Cb callback) { ctx = c.getApplicationContext(); cb = callback; appCtx = ctx; }

    public static boolean linked() { return connected && wr != null; }

    // ---------------- Avtomatik olish: ko'zoynakda yangi rasm/video paydo bo'lsa ----------------
    private volatile String countReply = null;
    private static Thread watcher;

    /** Har 15 soniyada ko'zoynakdan media sonini so'raydi (Bluetooth, juda yengil); o'zgarsa — o'zi olib keladi */
    public static synchronized void startWatch(Context c) {
        appCtx = c.getApplicationContext();
        if (Build.VERSION.SDK_INT < 29 || (watcher != null && watcher.isAlive())) return;
        watcher = new Thread(() -> {
            while (GlassService.I != null) {
                try {
                    Thread.sleep(15000);
                    SharedPreferences pr = Net.prefs(appCtx);
                    if ("1".equals(pr.getString("autoSyncOff", "")) || running) continue;
                    if (!linked()) { warmUp(appCtx); continue; }
                    String sig = probeCount();
                    if (sig == null) continue;
                    String old = pr.getString("glassCountSig", "");
                    if (sig.equals(old)) continue;
                    if (old.isEmpty()) { pr.edit().putString("glassCountSig", sig).apply(); continue; }   // birinchi marta — faqat eslab qolamiz
                    Thread.sleep(4000);   // ko'zoynak faylni saqlab bo'lishi uchun
                    final String fSig = sig;
                    new GlassSync(appCtx, new Cb() {
                        public void status(String st) { MainActivity a = GlassService.front; if (a != null) a.js("onGlassSync", Bridge.q(st) + ",0"); }
                        public void done(int n, String err) {
                            if (err == null) Net.prefs(appCtx).edit().putString("glassCountSig", fSig).apply();
                            MainActivity a = GlassService.front;
                            if (a != null && n > 0) a.js("onGlassSync", Bridge.q("✅ Ko'zoynakdan " + n + " ta yangi fayl olindi") + ",1");
                        }
                    }).start();
                } catch (Exception e) { }
            }
        }, "kz-glass-watch");
        watcher.start();
    }

    /** Media soni javobining «imzosi» (o'zgarsa — yangi rasm/video bor) */
    private static String probeCount() {
        GlassSync p = new GlassSync(appCtx, null);
        synchronized (linkLock) {
            if (running || !linked()) return null;
            active = p;
            try {
                p.send(0x41, new byte[]{0x02, 0x04});
                for (int i = 0; i < 20 && p.countReply == null; i++) Thread.sleep(100);
            } catch (Exception e) { }
            finally { if (active == p) active = null; }
        }
        return p.countReply;
    }

    /** Xizmat ishga tushganda: ko'zoynakka oldindan ulanib qo'yadi, uzilsa o'zi qayta ulanadi */
    public static void warmUp(Context c) {
        appCtx = c.getApplicationContext();
        if (Build.VERSION.SDK_INT < 29 || linked()) return;
        new Thread(() -> { try { ensureLink(appCtx, null); } catch (Exception e) { } }, "kz-glass-warm").start();
    }

    /** Aloqa bor bo'lsa darhol qaytadi; yo'q bo'lsa topib ulanadi */
    static void ensureLink(Context ctx, Cb cb) throws Exception {
        synchronized (linkLock) {
            if (linked()) return;
            BluetoothManager bm = (BluetoothManager) ctx.getSystemService(Context.BLUETOOTH_SERVICE);
            BluetoothAdapter ad = bm == null ? null : bm.getAdapter();
            if (ad == null || !ad.isEnabled()) throw new Exception("Bluetooth o'chiq");
            SharedPreferences pr = Net.prefs(ctx);
            String mac = pr.getString("glassBle", "");
            BluetoothDevice dev = null;
            // Avval ma'lum manzil bilan to'g'ridan-to'g'ri (qidiruvsiz)
            if (!mac.isEmpty()) { dev = ad.getRemoteDevice(mac); if (tryConnect(ctx, dev, pr.getString("glassBleName", ""), cb, 2)) return; }
            if (cb != null) cb.status("🔎 Ko'zoynak qidirilmoqda...");
            dev = find(ctx, ad);
            if (dev == null) throw new Exception("Ko'zoynak topilmadi. Yoqilganini va CyanBridge/CyanGlasses yopiqligini tekshiring");
            String name = ""; try { name = dev.getName() == null ? "" : dev.getName(); } catch (SecurityException e) { }
            pr.edit().putString("glassBle", dev.getAddress()).putString("glassBleName", name).apply();
            if (!tryConnect(ctx, dev, name, cb, 4))
                throw new Exception("Ko'zoynak bilan Bluetooth aloqa o'rnatilmadi (" + (why.isEmpty() ? "javob yo'q" : why) + "). Ko'zoynakni o'chirib yoqing va qayta bosing");
        }
    }

    private static boolean tryConnect(Context ctx, BluetoothDevice dev, String name, Cb cb, int attempts) throws Exception {
        connecting = true;
        try { return tryConnect0(ctx, dev, name, cb, attempts); } finally { connecting = false; }
    }

    private static boolean tryConnect0(Context ctx, BluetoothDevice dev, String name, Cb cb, int attempts) throws Exception {
        for (int attempt = 1; attempt <= attempts && wr == null; attempt++) {
            if (cb != null) cb.status("🔗 Ulanmoqda: " + name + (attempt > 1 ? " (" + attempt + "-urinish)" : ""));
            ready = new CountDownLatch(1); why = ""; lastStatus = 0;
            try { if (gatt != null) { gatt.disconnect(); gatt.close(); } } catch (Exception e) { }
            gatt = null;
            if (attempt > 1) Thread.sleep(1500);
            gatt = dev.connectGatt(ctx, attempt >= 3, gattCb, BluetoothDevice.TRANSPORT_LE);
            ready.await(attempt >= 3 ? 25 : 12, TimeUnit.SECONDS);
        }
        if (wr != null) linkName = name;
        return wr != null;
    }

    /** «Ko'zoynak rasmi»: ko'zoynak hozir rasmga oladi, faqat shu eng yangi rasm olinadi */
    private byte[] preCmd = null;          // Bluetooth buyrug'i (rasm/video)
    private String fetchKind = null;       // faqat eng yangi shu turdagi faylni olish
    private boolean onlyCmd = false, toTg = false;
    public volatile Uri newestPhoto = null;
    static final byte[] PHOTO = {0x02, 0x01, 0x01}, VIDEO_START = {0x02, 0x01, 0x02}, VIDEO_STOP = {0x02, 0x01, 0x03};

    /** «Ko'zoynak rasmi» (tahlil uchun): rasmga oladi va shu rasmni qaytaradi */
    public GlassSync shot() { preCmd = PHOTO; fetchKind = "photo"; return this; }
    /** «Rasmga olish»: rasmga oladi, galereya va Telegramga */
    public GlassSync photo() { preCmd = PHOTO; fetchKind = "photo"; toTg = true; return this; }
    /** Video yozishni boshlash (faqat buyruq) */
    public GlassSync videoStart() { preCmd = VIDEO_START; onlyCmd = true; return this; }
    /** Videoni to'xtatish va olib kelish, Telegramga */
    public GlassSync videoStop() { preCmd = VIDEO_STOP; fetchKind = "video"; toTg = true; return this; }

    public static boolean busy() { return running; }

    public void start() {
        if (running) { cb.done(0, "Ko'zoynakdan olish allaqachon ketyapti"); return; }
        running = true;
        new Thread(() -> {
            String err = null; int n = 0;
            try { n = run(); }
            catch (Exception e) { err = e.getMessage() == null ? e.toString() : e.getMessage(); }
            finally { cleanup(); running = false; }
            cb.done(n, err);
        }, "kz-glass-sync").start();
    }

    // ---------------- asosiy oqim ----------------
    private int run() throws Exception {
        if (Build.VERSION.SDK_INT < 29) throw new Exception("Android 10 yoki yangiroq kerak");
        active = this;
        ensureLink(ctx, cb);
        String name = linkName.isEmpty() ? Net.prefs(ctx).getString("glassBleName", "") : linkName;

        if (preCmd != null) {
            cb.status(preCmd == PHOTO ? "📸 Ko'zoynak rasmga olmoqda..." : preCmd == VIDEO_START ? "🎥 Video yozish boshlanmoqda..." : "⏹ Video to'xtatilmoqda...");
            send(0x41, preCmd);
            if (onlyCmd) { Thread.sleep(300); return 0; }
            if (preCmd == PHOTO) cb.status("✅ Rasmga olindi — telefonga olinmoqda...");
            Thread.sleep(preCmd == PHOTO ? 3000 : 3500);
        }
        cb.status("📶 Ko'zoynak Wi-Fi nuqtasi yoqilmoqda...");
        send(0x41, new byte[]{0x02, 0x01, 0x04, 0x02});
        long t0 = System.currentTimeMillis();
        while (ssid == null && nak == null && System.currentTimeMillis() - t0 < 12000) Thread.sleep(150);
        if (nak != null) throw new Exception(nak);
        Network net;
        if (ssid != null) {
            cb.status("📶 Ko'zoynakka ulanmoqda (" + ssid + ")...\nTelefon so'rasa — «Ulanish» ni bosing");
            net = join(ssid, psk, false);
        } else {
            // Ko'zoynak nomini aytmadi — nomi shu bilan boshlanadigan nuqtani qidiramiz
            String pre = prefix(name);
            cb.status("📶 Ko'zoynak Wi-Fi'si qidirilmoqda (" + pre + "...)\nTelefon so'rasa — «Ulanish» ni bosing");
            net = join(pre, "123456789", true);
            if (net == null) {
                cb.status("📶 2,4 GHz da qayta urinilmoqda...");
                send(0x41, new byte[]{0x02, 0x01, 0x04, 0x02, 0x02});
                Thread.sleep(4000);
                net = ssid != null ? join(ssid, psk, false) : join(pre, "123456789", true);
            }
        }
        if (net == null) throw new Exception("Ko'zoynak Wi-Fi nuqtasi topilmadi (javob: " + (acked ? replyHex : "yo'q") + "). Ko'zoynak batareyasi kam bo'lsa Wi-Fi yoqilmaydi — zaryadga qo'yib qayta urining");

        cb.status("📍 Ko'zoynak manzili aniqlanmoqda...");
        for (int i = 0; i < 25 && bleIp == null; i++) Thread.sleep(200);
        String ip = bleIp != null ? bleIp : gatewayIp(net);
        if (ip == null) throw new Exception("Ko'zoynak manzili aniqlanmadi");

        cb.status("📋 Fayllar ro'yxati olinmoqda...");
        List<String[]> files = list(net, ip);   // {url, nomi}
        SharedPreferences pr = Net.prefs(ctx);
        Set<String> seen = new HashSet<>(pr.getStringSet("glassSeen", new HashSet<String>()));
        List<String[]> fresh = new ArrayList<>();
        if (fetchKind != null) {
            String[] best = null;
            for (String[] f : files) if (fetchKind.equals(kind(f[1])) && (best == null || f[1].compareTo(best[1]) > 0)) best = f;
            boolean vid = "video".equals(fetchKind);
            if (best == null) { exitTransfer(); throw new Exception(vid ? "Ko'zoynakda video topilmadi" : "Ko'zoynakda rasm topilmadi"); }
            cb.status(vid ? "⬇️ Video olinmoqda..." : "⬇️ Rasm olinmoqda...");
            Uri u = download(net, best[0], best[1], fetchKind);
            exitTransfer(); releaseNet();
            if (u == null) throw new Exception("Rasmni yuklab bo'lmadi");
            seen.add(best[1]); pr.edit().putStringSet("glassSeen", new HashSet<>(seen)).apply();
            newestPhoto = u;
            Thread.sleep(1500);   // internet qaytishi uchun
            if (toTg && !"0".equals(pr.getString("glassToTg", "1"))) {
                cb.status("📤 Telegramga yuborilmoqda...");
                Thread.sleep(1500);
                GlassService.upload(ctx, u, best[1], fetchKind);
            }
            return 1;
        }
        for (String[] f : files) if (!seen.contains(f[1])) fresh.add(f);
        if (fresh.isEmpty()) { exitTransfer(); return 0; }

        List<Object[]> saved = new ArrayList<>();   // {Uri, nomi, turi}
        int i = 0;
        for (String[] f : fresh) {
            i++;
            cb.status("⬇️ Yuklanmoqda " + i + "/" + fresh.size() + ": " + f[1]);
            String type = kind(f[1]);
            Uri u = download(net, f[0], f[1], type);
            if (u == null) continue;
            seen.add(f[1]);
            pr.edit().putStringSet("glassSeen", new HashSet<>(seen)).apply();
            saved.add(new Object[]{u, f[1], type});
        }
        exitTransfer();
        releaseNet();

        // Internet qaytgach — Telegramga
        if (!"0".equals(pr.getString("glassToTg", "1"))) {
            Thread.sleep(2500);
            int k = 0;
            for (Object[] o : saved) {
                k++;
                String type = (String) o[2];
                if ("audio".equals(type)) continue;
                cb.status("📤 Telegramga yuborilmoqda " + k + "/" + saved.size());
                GlassService.upload(ctx, (Uri) o[0], (String) o[1], type);
            }
        }
        return saved.size();
    }

    // ---------------- BLE ----------------
    private static BluetoothDevice find(Context ctx, BluetoothAdapter ad) throws Exception {
        SharedPreferences pr = Net.prefs(ctx);
        String mac = pr.getString("glassBle", "");
        final Set<String> names = new HashSet<>();
        String saved = pr.getString("glassBleName", "");
        if (!saved.isEmpty()) names.add(saved);
        try { for (BluetoothDevice d : ad.getBondedDevices()) { String n = d.getName(); if (n != null && looksLikeGlasses(n)) names.add(n); } } catch (SecurityException e) { }
        final BluetoothDevice[] hit = new BluetoothDevice[1];
        final CountDownLatch got = new CountDownLatch(1);
        final String fMac = mac;
        ScanCallback sc = new ScanCallback() {
            @Override public void onScanResult(int type, ScanResult r) {
                BluetoothDevice d = r.getDevice();
                String n = r.getScanRecord() != null ? r.getScanRecord().getDeviceName() : null;
                if (n == null) { try { n = d.getName(); } catch (SecurityException e) { } }
                boolean ok = d.getAddress().equalsIgnoreCase(fMac) || (n != null && (names.contains(n) || looksLikeGlasses(n)));
                if (ok && hit[0] == null) { hit[0] = d; got.countDown(); }
            }
        };
        try {
            ad.getBluetoothLeScanner().startScan(sc);
            got.await(12, TimeUnit.SECONDS);
        } catch (SecurityException e) {
            throw new Exception("Bluetooth qidirish ruxsati yo'q — ilovaga ruxsat bering");
        } finally { try { ad.getBluetoothLeScanner().stopScan(sc); } catch (Exception e) { } }
        if (hit[0] == null && !mac.isEmpty()) hit[0] = ad.getRemoteDevice(mac);
        return hit[0];
    }

    static boolean looksLikeGlasses(String n) {
        String u = n.toUpperCase();
        return u.startsWith("AIMB") || u.contains("G2PRO") || u.contains("CYAN") || u.startsWith("M08") || u.startsWith("A02") || u.startsWith("M02");
    }

    private static final BluetoothGattCallback gattCb = new BluetoothGattCallback() {
        @Override public void onConnectionStateChange(BluetoothGatt g, int status, int state) {
            lastStatus = status;
            if (state == BluetoothProfile.STATE_CONNECTED) {
                connected = true;
                new Thread(() -> {
                    try { Thread.sleep(600); g.requestConnectionPriority(BluetoothGatt.CONNECTION_PRIORITY_HIGH); Thread.sleep(200); if (!g.discoverServices()) { why = "xizmatlar so'rovi rad etildi"; ready.countDown(); } }
                    catch (Exception e) { why = "ruxsat: " + e.getMessage(); ready.countDown(); }
                }).start();
            } else if (state == BluetoothProfile.STATE_DISCONNECTED) {
                connected = false; wr = null; if (why.isEmpty()) why = "uzildi, kod " + status; ready.countDown();
                // Doimiy aloqa: ko'zoynak yaqin bo'lsa o'zi qayta ulanadi (kam quvvat bilan)
                if (!connecting && appCtx != null && GlassService.I != null) {
                    final BluetoothDevice d = g.getDevice();
                    new Thread(() -> {
                        try { Thread.sleep(4000); synchronized (linkLock) { if (!linked() && !connecting) { ready = new CountDownLatch(1); try { g.close(); } catch (Exception e) { } gatt = d.connectGatt(appCtx, true, gattCb, BluetoothDevice.TRANSPORT_LE); } } } catch (Exception e) { }
                    }).start();
                }
            }
        }
        @Override public void onServicesDiscovered(BluetoothGatt g, int status) {
            BluetoothGattService s = g.getService(SVC);
            if (s == null) {
                StringBuilder sb = new StringBuilder();
                for (BluetoothGattService x : g.getServices()) { String u = x.getUuid().toString(); sb.append(u.substring(0, 8)).append(' '); }
                why = "kerakli xizmat yo'q; bor: " + sb.toString().trim() + " (holat " + status + ")";
                ready.countDown(); return;
            }
            BluetoothGattCharacteristic n = s.getCharacteristic(NT);
            BluetoothGattCharacteristic w = s.getCharacteristic(WR);
            if (w == null) { why = "yozish kanali yo'q"; ready.countDown(); return; }
            try {
                if (n != null) {
                    g.setCharacteristicNotification(n, true);
                    BluetoothGattDescriptor d = n.getDescriptor(CCCD);
                    if (d != null) { d.setValue(BluetoothGattDescriptor.ENABLE_NOTIFICATION_VALUE); if (g.writeDescriptor(d)) { pendingWr = w; return; } }
                }
            } catch (SecurityException e) { }
            wr = w; ready.countDown();
        }
        @Override public void onDescriptorWrite(BluetoothGatt g, BluetoothGattDescriptor d, int status) {
            wr = pendingWr; ready.countDown();
        }
        @Override public void onCharacteristicWrite(BluetoothGatt g, BluetoothGattCharacteristic c, int status) { writeDone.release(); }
        @Override public void onCharacteristicChanged(BluetoothGatt g, BluetoothGattCharacteristic c) { GlassSync a = active; if (a != null) a.onNotify(c.getValue()); }
    };

    private synchronized void onNotify(byte[] data) {
        if (data == null || data.length == 0) return;
        byte[] cand;
        if (partial != null && (data[0] & 0xFF) != 0xBC) { partial.write(data, 0, data.length); cand = partial.toByteArray(); }
        else { partial = null; cand = data; }
        if ((cand[0] & 0xFF) != 0xBC || cand.length < 6) { partial = null; return; }
        int len = (cand[2] & 0xFF) | ((cand[3] & 0xFF) << 8);
        if (cand.length < 6 + len) { if (partial == null) { partial = new ByteArrayOutputStream(); partial.write(cand, 0, cand.length); } return; }
        partial = null;
        int op = cand[1] & 0xFF;
        byte[] pl = new byte[len];
        System.arraycopy(cand, 6, pl, 0, len);
        if (op == 0x73 && len >= 1) {   // qurilma xabari: 08 = ko'zoynak IP manzili, 09 = Wi-Fi xatosi
            int t = pl[0] & 0xFF;
            if (t == 0x08 && len >= 5) bleIp = (pl[1] & 0xFF) + "." + (pl[2] & 0xFF) + "." + (pl[3] & 0xFF) + "." + (pl[4] & 0xFF);
            else if (t == 0x09) wifiErr = "Wi-Fi xatosi " + (len >= 2 ? (pl[1] & 0xFF) : 0) + (len >= 3 ? "/" + (pl[2] & 0xFF) : "");
            return;
        }
        if (op != 0x41) return;
        if (len >= 2 && pl[0] == 0x02 && pl[1] == 0x04) {   // media soni javobi
            StringBuilder hx = new StringBuilder();
            for (byte b : pl) hx.append(String.format("%02X", b & 0xFF));
            countReply = hx.toString();
            return;
        }
        if (len == 1 && (pl[0] & 0xFF) == 0x03) { nak = "Ko'zoynak buyruqni rad etdi (aktivatsiya so'rayapti). Bir marta CyanBridge'da ulab, keyin qayta urinib ko'ring"; return; }
        acked = true;
        StringBuilder hx = new StringBuilder();
        for (int i = 0; i < Math.min(pl.length, 8); i++) hx.append(String.format("%02X", pl[i] & 0xFF));
        replyHex = hx.toString();
        // 02 01 04 <holat> <ssidLen LE16> <pskLen LE16> <ssid> <psk>
        if (len >= 8 && pl[0] == 0x02 && pl[1] == 0x01 && pl[2] == 0x04) {
            int sl = (pl[4] & 0xFF) | ((pl[5] & 0xFF) << 8), kl = (pl[6] & 0xFF) | ((pl[7] & 0xFF) << 8);
            if (sl >= 1 && sl <= 32 && kl >= 8 && kl <= 63 && len >= 8 + sl + kl) {
                ssid = new String(pl, 8, sl).replace("\u0000", "").trim();
                psk = new String(pl, 8 + sl, kl).replace("\u0000", "").trim();
            }
        }
    }

    private void send(int op, byte[] payload) throws Exception { synchronized (sendLock) { send0(op, payload); } }

    private void send0(int op, byte[] payload) throws Exception {
        if (wr == null || gatt == null) throw new Exception("Ko'zoynak bilan aloqa uzildi — qayta bosing");
        int crc = payload.length == 0 ? 0xFFFF : crc16(payload);
        byte[] f = new byte[6 + payload.length];
        f[0] = (byte) 0xBC; f[1] = (byte) op;
        f[2] = (byte) (payload.length & 0xFF); f[3] = (byte) ((payload.length >> 8) & 0xFF);
        f[4] = (byte) (crc & 0xFF); f[5] = (byte) ((crc >> 8) & 0xFF);
        System.arraycopy(payload, 0, f, 6, payload.length);
        for (int off = 0; off < f.length; off += 20) {
            int n = Math.min(20, f.length - off);
            byte[] chunk = new byte[n];
            System.arraycopy(f, off, chunk, 0, n);
            wr.setWriteType(BluetoothGattCharacteristic.WRITE_TYPE_NO_RESPONSE);
            wr.setValue(chunk);
            writeDone.drainPermits();
            try { gatt.writeCharacteristic(wr); } catch (SecurityException e) { throw new Exception("Bluetooth ruxsati yo'q"); }
            writeDone.tryAcquire(1, TimeUnit.SECONDS);
        }
    }

    static int crc16(byte[] p) {
        int crc = 0xFFFF;
        for (byte b : p) {
            crc ^= (b & 0xFF);
            for (int i = 0; i < 8; i++) crc = (crc & 1) != 0 ? (crc >>> 1) ^ 0xA001 : crc >>> 1;
        }
        return crc & 0xFFFF;
    }

    /** Ko'zoynak nomi aytilmasa: «AIMB-G2pro_062C» + MAC → «AIMB-G2pro_AABBCCDD062C» */
    static String derivedSsid(String bleName, String bleMac) {
        String mac = bleMac.replace(":", "").toUpperCase();
        String name = bleName.trim();
        int us = name.lastIndexOf('_');
        if (us > 0 && name.substring(us + 1).equalsIgnoreCase(mac.substring(mac.length() - 4))) name = name.substring(0, us);
        if (name.length() > 20) name = name.substring(0, 20);
        return name + "_" + mac;
    }

    private void exitTransfer() { try { if (wr != null && connected) send(0x41, new byte[]{0x02, 0x01, 0x09}); } catch (Exception e) { } }

    // ---------------- Wi-Fi ----------------
    /** «AIMB-G2pro_062C» → «AIMB-G2pro_» */
    static String prefix(String bleName) {
        int us = bleName.lastIndexOf('_');
        return us > 0 ? bleName.substring(0, us + 1) : bleName;
    }

    private Network join(String s, String p, boolean isPrefix) throws Exception {
        releaseNet();
        final ConnectivityManager cm = (ConnectivityManager) ctx.getSystemService(Context.CONNECTIVITY_SERVICE);
        android.net.wifi.WifiNetworkSpecifier.Builder sb = new android.net.wifi.WifiNetworkSpecifier.Builder().setWpa2Passphrase(p);
        if (isPrefix) sb.setSsidPattern(new android.os.PatternMatcher(s, android.os.PatternMatcher.PATTERN_PREFIX)); else sb.setSsid(s);
        android.net.wifi.WifiNetworkSpecifier spec = sb.build();
        NetworkRequest req = new NetworkRequest.Builder().addTransportType(NetworkCapabilities.TRANSPORT_WIFI)
            .removeCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET).setNetworkSpecifier(spec).build();
        final Network[] got = new Network[1];
        final CountDownLatch l = new CountDownLatch(1);
        netCb = new ConnectivityManager.NetworkCallback() {
            @Override public void onAvailable(Network n) { got[0] = n; l.countDown(); }
            @Override public void onUnavailable() { l.countDown(); }
        };
        cm.requestNetwork(req, netCb, 45000);
        l.await(50, TimeUnit.SECONDS);
        return got[0];
    }

    private String gatewayIp(Network n) {
        ConnectivityManager cm = (ConnectivityManager) ctx.getSystemService(Context.CONNECTIVITY_SERVICE);
        for (int i = 0; i < 20; i++) {
            LinkProperties lp = cm.getLinkProperties(n);
            if (lp != null) {
                for (RouteInfo r : lp.getRoutes()) {
                    InetAddress g = r.getGateway();
                    if (r.isDefaultRoute() && g instanceof Inet4Address && !g.isAnyLocalAddress()) return g.getHostAddress();
                }
                for (RouteInfo r : lp.getRoutes()) {
                    InetAddress g = r.getGateway();
                    if (g instanceof Inet4Address && !g.isAnyLocalAddress()) return g.getHostAddress();
                }
                if (Build.VERSION.SDK_INT >= 30 && lp.getDhcpServerAddress() instanceof Inet4Address) return lp.getDhcpServerAddress().getHostAddress();
                for (android.net.LinkAddress la : lp.getLinkAddresses()) {
                    if (la.getAddress() instanceof Inet4Address) { byte[] b = la.getAddress().getAddress(); return (b[0] & 0xFF) + "." + (b[1] & 0xFF) + "." + (b[2] & 0xFF) + ".1"; }
                }
            }
            try { Thread.sleep(300); } catch (Exception e) { }
        }
        return null;
    }

    private List<String[]> list(Network net, String ip0) throws Exception {
        long end = System.currentTimeMillis() + 40000;
        String ip = ip0;
        while (System.currentTimeMillis() < end) {
            if (bleIp != null && !bleIp.equals(ip)) ip = bleIp;   // BLE keyinroq aytgan bo'lsa
            else if (bleIp == null) { String g = gatewayIp(net); if (g != null) ip = g; }
            byte[] b = get(net, "http://" + ip + ":80/storage/sd0/C/DCIM/1/vf_list.txt", 2 * 1024 * 1024, 8000);
            if (b != null) {
                List<String[]> out = new ArrayList<>();
                try {
                    JSONArray a = new JSONObject(new String(b, "UTF-8").trim()).getJSONArray("file_list");
                    for (int i = 0; i < a.length(); i++) {
                        String f = a.getJSONObject(i).optString("f", "").trim();
                        if (f.isEmpty() || kind(f) == null) continue;
                        out.add(new String[]{"http://" + ip + ":80/" + (f.startsWith("/") ? f.substring(1) : f), f.substring(f.lastIndexOf('/') + 1)});
                    }
                    return out;
                } catch (Exception e) { String t = new String(b, "UTF-8").trim(); lastHttp = "ro'yxat formati: " + (t.length() > 60 ? t.substring(0, 60) : t); }
            }
            byte[] m = get(net, "http://" + ip + "/files/media.config", 2 * 1024 * 1024, 8000);
            if (m != null) {
                List<String[]> out = new ArrayList<>();
                for (String line : new String(m, "UTF-8").split("\n")) {
                    String f = line.trim();
                    if (!f.isEmpty() && kind(f) != null) out.add(new String[]{"http://" + ip + "/files/" + f, f});
                }
                return out;
            }
            Thread.sleep(2000);
        }
        throw new Exception("Ko'zoynak fayllar ro'yxatini bermadi (manzil " + ip + ", " + (lastHttp.isEmpty() ? "javob yo'q" : lastHttp) + (wifiErr != null ? ", " + wifiErr : "") + ")");
    }

    static String kind(String name) {
        String e = name.substring(name.lastIndexOf('.') + 1).toLowerCase();
        if (e.equals("jpg") || e.equals("jpeg") || e.equals("png") || e.equals("heic")) return "photo";
        if (e.equals("mp4") || e.equals("mov") || e.equals("m4v")) return "video";
        if (e.equals("opus") || e.equals("wav") || e.equals("mp3") || e.equals("aac") || e.equals("m4a")) return "audio";
        return null;
    }

    private byte[] get(Network net, String url, long max, int timeout) {
        for (int attempt = 0; attempt < 2; attempt++) {
            HttpURLConnection c = null;
            try {
                c = (HttpURLConnection) net.openConnection(new URL(url));
                c.setConnectTimeout(5000); c.setReadTimeout(timeout);
                int code = c.getResponseCode();
                lastHttp = "HTTP " + code;
                if (code != 200) return null;
                try (InputStream in = c.getInputStream()) {
                    ByteArrayOutputStream bo = new ByteArrayOutputStream();
                    byte[] buf = new byte[64 * 1024]; int r; long tot = 0;
                    while ((r = in.read(buf)) > 0) { bo.write(buf, 0, r); tot += r; if (tot > max) return null; }
                    return bo.toByteArray();
                }
            } catch (Exception e) { lastHttp = e.getClass().getSimpleName() + (e.getMessage() != null ? ": " + e.getMessage() : ""); } finally { if (c != null) c.disconnect(); }
        }
        return null;
    }

    /** Faylni to'g'ridan-to'g'ri galereyaga oqim bilan yozadi (katta video ham xotirani to'ldirmaydi) */
    private Uri download(Network net, String url, String name, String type) {
        for (int attempt = 0; attempt < 2; attempt++) {
            HttpURLConnection c = null; Uri u = null;
            try {
                c = (HttpURLConnection) net.openConnection(new URL(url));
                c.setConnectTimeout(5000); c.setReadTimeout(60000);
                if (c.getResponseCode() != 200) continue;
                ContentValues v = new ContentValues();
                v.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
                Uri base;
                if ("photo".equals(type)) { base = MediaStore.Images.Media.EXTERNAL_CONTENT_URI; v.put(MediaStore.MediaColumns.MIME_TYPE, "image/jpeg"); v.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/" + BUCKET); }
                else if ("video".equals(type)) { base = MediaStore.Video.Media.EXTERNAL_CONTENT_URI; v.put(MediaStore.MediaColumns.MIME_TYPE, "video/mp4"); v.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_MOVIES + "/" + BUCKET); }
                else { base = MediaStore.Audio.Media.EXTERNAL_CONTENT_URI; v.put(MediaStore.MediaColumns.MIME_TYPE, name.toLowerCase().endsWith(".opus") ? "audio/ogg" : "audio/mpeg"); v.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_MUSIC + "/" + BUCKET); }
                v.put(MediaStore.MediaColumns.IS_PENDING, 1);
                u = ctx.getContentResolver().insert(base, v);
                if (u == null) return null;
                try (InputStream in = c.getInputStream(); OutputStream o = ctx.getContentResolver().openOutputStream(u)) {
                    byte[] buf = new byte[64 * 1024]; int r;
                    while ((r = in.read(buf)) > 0) o.write(buf, 0, r);
                }
                ContentValues done = new ContentValues();
                done.put(MediaStore.MediaColumns.IS_PENDING, 0);
                ctx.getContentResolver().update(u, done, null, null);
                return u;
            } catch (Exception e) {
                if (u != null) try { ctx.getContentResolver().delete(u, null, null); } catch (Exception x) { }
            } finally { if (c != null) c.disconnect(); }
        }
        return null;
    }

    private void releaseNet() {
        if (netCb == null) return;
        try { ((ConnectivityManager) ctx.getSystemService(Context.CONNECTIVITY_SERVICE)).unregisterNetworkCallback(netCb); } catch (Exception e) { }
        netCb = null;
    }

    private void cleanup() {
        releaseNet();
        if (active == this) active = null;   // Bluetooth aloqa ochiq qoladi — keyingi buyruq darhol ketadi
    }
}
