package uz.blackstar.kozoynak;

import android.content.Context;
import android.location.Location;
import android.location.LocationListener;
import android.location.LocationManager;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;

/** Bir martalik joylashuv: tezkor oxirgi joy + 12 soniya ichida yangisi. */
public class Geo {
    public interface Cb { void got(Location l); }

    public static void get(Context c, final Cb cb) {
        final LocationManager lm = (LocationManager) c.getSystemService(Context.LOCATION_SERVICE);
        final Handler h = new Handler(Looper.getMainLooper());
        final boolean[] done = {false};
        Location best = null;
        try {
            for (String p : lm.getProviders(true)) {
                Location l = lm.getLastKnownLocation(p);
                if (l != null && (best == null || l.getTime() > best.getTime())) best = l;
            }
        } catch (SecurityException e) { cb.got(null); return; }
        final Location last = best;
        final LocationListener ll = new LocationListener() {
            public void onLocationChanged(Location l) {
                if (done[0]) return;
                done[0] = true;
                try { lm.removeUpdates(this); } catch (Exception e) { }
                cb.got(l);
            }
            public void onStatusChanged(String p, int s, Bundle b) { }
            public void onProviderEnabled(String p) { }
            public void onProviderDisabled(String p) { }
        };
        try {
            if (lm.isProviderEnabled(LocationManager.GPS_PROVIDER)) lm.requestLocationUpdates(LocationManager.GPS_PROVIDER, 0, 0, ll, Looper.getMainLooper());
            if (lm.isProviderEnabled(LocationManager.NETWORK_PROVIDER)) lm.requestLocationUpdates(LocationManager.NETWORK_PROVIDER, 0, 0, ll, Looper.getMainLooper());
        } catch (Exception e) { }
        // juda eski bo'lmagan oxirgi joy bo'lsa, 4 soniyada qaytaramiz; aks holda 12 soniya kutamiz
        boolean fresh = last != null && System.currentTimeMillis() - last.getTime() < 3 * 60000;
        h.postDelayed(() -> {
            if (done[0]) return;
            done[0] = true;
            try { lm.removeUpdates(ll); } catch (Exception e) { }
            cb.got(last);
        }, fresh ? 4000 : 12000);
    }
}
