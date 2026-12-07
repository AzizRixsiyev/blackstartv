package uz.blackstar.kozoynak;

import android.app.Notification;
import android.app.PendingIntent;
import android.app.RemoteInput;
import android.content.Intent;
import android.os.Bundle;
import android.service.notification.NotificationListenerService;
import android.service.notification.StatusBarNotification;

/** Telegram (va boshqa messenjer) xabarlarini ko'zoynak ulangan paytda quloqqa o'qiydi; ovoz bilan javob berish. */
public class TgListener extends NotificationListenerService {
    static Notification.Action lastReply;
    static String lastFrom = "";
    private static long lastSpoken = 0;
    private static String lastKey = "";

    static final String[] APPS = {"org.telegram.messenger", "org.telegram.messenger.web", "org.thunderdog.challegram", "com.whatsapp", "com.whatsapp.w4b"};

    static String appName(String pkg) { return pkg.contains("whatsapp") ? "WhatsApp" : "Telegram"; }

    @Override
    public void onNotificationPosted(StatusBarNotification sbn) {
        String pkg = sbn.getPackageName();
        boolean ok = false;
        for (String a : APPS) if (a.equals(pkg)) ok = true;
        if (!ok) return;
        if (!Net.prefs(this).getBoolean("readMsg", false)) return;
        if (Net.prefs(this).getBoolean("onlyGlasses", true) && !Voice.glassesConnected(this)) return;
        Notification n = sbn.getNotification();
        if ((n.flags & Notification.FLAG_GROUP_SUMMARY) != 0) return;
        Bundle ex = n.extras;
        String from = String.valueOf(ex.getCharSequence(Notification.EXTRA_TITLE, ""));
        CharSequence[] lines = ex.getCharSequenceArray(Notification.EXTRA_TEXT_LINES);
        String text = lines != null && lines.length > 0 ? String.valueOf(lines[lines.length - 1]) : String.valueOf(ex.getCharSequence(Notification.EXTRA_TEXT, ""));
        if (text.isEmpty() || text.equals("null")) return;
        String key = from + "|" + text;
        long now = System.currentTimeMillis();
        if (key.equals(lastKey) && now - lastSpoken < 5000) return;
        lastKey = key; lastSpoken = now;
        if (n.actions != null) for (Notification.Action a : n.actions) {
            if (a.getRemoteInputs() != null && a.getRemoteInputs().length > 0) { lastReply = a; lastFrom = from; }
        }
        if (text.length() > 300) text = text.substring(0, 300) + "...";
        String say = appName(pkg) + ". " + from + ": " + text;
        if (GlassService.front != null) GlassService.front.js("onMessage", Bridge.q(from) + "," + Bridge.q(text));
        GlassService.say(this, say);
    }

    /** Oxirgi xabarga javob yuborish. */
    static boolean reply(android.content.Context c, String text) {
        Notification.Action a = lastReply;
        if (a == null) return false;
        try {
            Intent i = new Intent();
            Bundle b = new Bundle();
            for (RemoteInput r : a.getRemoteInputs()) b.putCharSequence(r.getResultKey(), text);
            RemoteInput.addResultsToIntent(a.getRemoteInputs(), i, b);
            a.actionIntent.send(c, 0, i);
            return true;
        } catch (PendingIntent.CanceledException e) {
            return false;
        }
    }
}
