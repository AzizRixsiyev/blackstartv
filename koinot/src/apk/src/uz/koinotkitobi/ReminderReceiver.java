package uz.koinotkitobi;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import java.util.Calendar;

public class ReminderReceiver extends BroadcastReceiver {
    static final String CH = "kunlik";
    static final String ACT = "uz.koinotkitobi.REMIND";
    static final String[] LINES = {
        "Bugun osmonga bir qarang: Quyosh bir soniya ham kechikmadi. Uni kim boshqarmoqda?",
        "Har bir narsa o'lchov bilan yaratilgan (Qamar, 49). Bugun atrofingizdagi bitta o'lchovga e'tibor bering.",
        "Koinot — ulkan kitob. Bugun uning bitta sahifasini o'qing.",
        "Tashlagan toshingiz har safar bir xil qonun bilan tushadi. Qonunni Qo'ygan kim?",
        "Olim ilmni koinotdan o'qib oladi. Demak, u avval yozib qo'yilgan.",
        "Osmonlar va yerning yaratilishida aql egalari uchun oyatlar bor (Oli Imron, 190).",
        "Bir siqim tuz nonni buzadi. Dunyodagi o'lchovlarni kim shunchalik aniq qo'ydi?"
    };

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("rem", Context.MODE_PRIVATE); }

    static void save(Context c, boolean on, int h, int m) {
        prefs(c).edit().putBoolean("on", on).putInt("h", h).putInt("m", m).apply();
    }

    static PendingIntent pi(Context c) {
        Intent i = new Intent(c, ReminderReceiver.class).setAction(ACT);
        return PendingIntent.getBroadcast(c, 1, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static void schedule(Context c) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        PendingIntent p = pi(c);
        am.cancel(p);
        SharedPreferences sp = prefs(c);
        if (!sp.getBoolean("on", false)) return;
        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.HOUR_OF_DAY, sp.getInt("h", 20));
        cal.set(Calendar.MINUTE, sp.getInt("m", 0));
        cal.set(Calendar.SECOND, 0);
        if (cal.getTimeInMillis() <= System.currentTimeMillis()) cal.add(Calendar.DAY_OF_YEAR, 1);
        am.setInexactRepeating(AlarmManager.RTC_WAKEUP, cal.getTimeInMillis(), AlarmManager.INTERVAL_DAY, p);
    }

    @Override
    public void onReceive(Context c, Intent intent) {
        if (Intent.ACTION_BOOT_COMPLETED.equals(intent.getAction())) { schedule(c); return; }
        if (!ACT.equals(intent.getAction())) return;
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 26) {
            nm.createNotificationChannel(new NotificationChannel(CH, "Kunlik tafakkur", NotificationManager.IMPORTANCE_DEFAULT));
        }
        String line = LINES[Calendar.getInstance().get(Calendar.DAY_OF_YEAR) % LINES.length];
        Intent open = new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        PendingIntent op = PendingIntent.getActivity(c, 2, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Notification.Builder nb = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(c, CH) : new Notification.Builder(c);
        nb.setSmallIcon(R.drawable.ic_stat)
          .setContentTitle("✦ Bugungi tafakkur")
          .setContentText(line)
          .setStyle(new Notification.BigTextStyle().bigText(line))
          .setContentIntent(op)
          .setAutoCancel(true);
        try { nm.notify(11, nb.build()); } catch (Exception e) { }
    }
}
