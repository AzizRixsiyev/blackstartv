package uz.blackstar.kozoynak;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import java.util.Calendar;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Eslatmalar (dori, uchrashuv, namoz). Ro'yxat JSON ko'rinishida saqlanadi:
 * [{"id":1,"h":8,"m":0,"text":"Dori ichish vaqti","days":"1234567","on":true}]
 */
public class Alarm extends BroadcastReceiver {

    @Override
    public void onReceive(Context c, Intent i) {
        String a = i.getAction();
        if (Intent.ACTION_BOOT_COMPLETED.equals(a) || Intent.ACTION_MY_PACKAGE_REPLACED.equals(a)) {
            scheduleAll(c);
            if (Net.prefs(c).getBoolean("service", false)) GlassService.start(c);
            return;
        }
        String text = i.getStringExtra("text");
        int id = i.getIntExtra("id", 0);
        notify(c, id, text);
        GlassService.say(c, text);
        scheduleAll(c);
    }

    static void notify(Context c, int id, String text) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        nm.createNotificationChannel(new NotificationChannel("remind", "Eslatmalar", NotificationManager.IMPORTANCE_HIGH));
        PendingIntent pi = PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class), PendingIntent.FLAG_IMMUTABLE);
        Notification n = new Notification.Builder(c, "remind").setContentTitle("⏰ Eslatma").setContentText(text)
            .setSmallIcon(R.drawable.ic_stat).setAutoCancel(true).setContentIntent(pi).build();
        nm.notify(100 + id, n);
    }

    public static void save(Context c, String json) {
        Net.prefs(c).edit().putString("reminders", json).apply();
        scheduleAll(c);
    }

    static void scheduleAll(Context c) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        try {
            JSONArray arr = new JSONArray(Net.prefs(c).getString("reminders", "[]"));
            // avvalgilarini bekor qilamiz (id 0..199)
            for (int k = 0; k < 200; k++) {
                PendingIntent old = PendingIntent.getBroadcast(c, 1000 + k, new Intent(c, Alarm.class), PendingIntent.FLAG_NO_CREATE | PendingIntent.FLAG_IMMUTABLE);
                if (old != null) { am.cancel(old); old.cancel(); }
            }
            for (int k = 0; k < arr.length(); k++) {
                JSONObject r = arr.getJSONObject(k);
                if (!r.optBoolean("on", true)) continue;
                long t = next(r.getInt("h"), r.getInt("m"), r.optString("days", "1234567"));
                if (t <= 0) continue;
                int id = r.optInt("id", k) % 200;
                Intent i = new Intent(c, Alarm.class).putExtra("text", r.optString("text", "Eslatma")).putExtra("id", id);
                PendingIntent pi = PendingIntent.getBroadcast(c, 1000 + id, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
                if (Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms()) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, pi);
                else am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, pi);
            }
        } catch (Exception e) { }
    }

    /** days: "1234567" — 1 = dushanba ... 7 = yakshanba */
    static long next(int h, int m, String days) {
        Calendar now = Calendar.getInstance();
        for (int add = 0; add < 8; add++) {
            Calendar c = Calendar.getInstance();
            c.add(Calendar.DAY_OF_YEAR, add);
            c.set(Calendar.HOUR_OF_DAY, h); c.set(Calendar.MINUTE, m); c.set(Calendar.SECOND, 0); c.set(Calendar.MILLISECOND, 0);
            int dow = c.get(Calendar.DAY_OF_WEEK); // 1=yakshanba
            int uzDay = dow == Calendar.SUNDAY ? 7 : dow - 1;
            if (days.indexOf((char) ('0' + uzDay)) < 0) continue;
            if (c.getTimeInMillis() > now.getTimeInMillis() + 1000) return c.getTimeInMillis();
        }
        return -1;
    }
}
