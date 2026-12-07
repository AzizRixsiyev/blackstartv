package uz.blackstar.kozoynak;

import android.content.Context;
import android.content.SharedPreferences;
import android.provider.Settings;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import org.json.JSONObject;

/** Server bilan aloqa (fon xizmati uchun; ilova oynasi JS fetch ishlatadi). */
public class Net {
    public static SharedPreferences prefs(Context c) { return c.getSharedPreferences("kz", Context.MODE_PRIVATE); }

    public static String device(Context c) {
        return Settings.Secure.getString(c.getContentResolver(), Settings.Secure.ANDROID_ID);
    }

    /** Server manzili + device + token qo'shib POST qiladi. Javob JSON yoki null. */
    public static JSONObject post(Context c, String path, JSONObject body) {
        HttpURLConnection h = null;
        try {
            SharedPreferences p = prefs(c);
            String server = p.getString("server", "");
            if (server.isEmpty()) return null;
            body.put("device", device(c));
            body.put("token", p.getString("token", ""));
            h = (HttpURLConnection) new URL(server + path).openConnection();
            h.setConnectTimeout(15000);
            h.setReadTimeout(90000);
            h.setDoOutput(true);
            h.setRequestMethod("POST");
            h.setRequestProperty("content-type", "application/json");
            byte[] data = body.toString().getBytes("UTF-8");
            h.setFixedLengthStreamingMode(data.length);
            OutputStream os = h.getOutputStream();
            os.write(data);
            os.close();
            int code = h.getResponseCode();
            InputStream is = code < 400 ? h.getInputStream() : h.getErrorStream();
            return new JSONObject(read(is));
        } catch (Exception e) {
            return null;
        } finally {
            if (h != null) h.disconnect();
        }
    }

    public static String read(InputStream is) throws Exception {
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        byte[] buf = new byte[16384];
        int n;
        while ((n = is.read(buf)) > 0) b.write(buf, 0, n);
        is.close();
        return b.toString("UTF-8");
    }

    public static byte[] bytes(InputStream is, long max) throws Exception {
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        byte[] buf = new byte[65536];
        int n;
        long t = 0;
        while ((n = is.read(buf)) > 0) { b.write(buf, 0, n); t += n; if (t > max) throw new Exception("fayl juda katta"); }
        is.close();
        return b.toByteArray();
    }
}
