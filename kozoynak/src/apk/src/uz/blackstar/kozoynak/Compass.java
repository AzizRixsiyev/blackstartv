package uz.blackstar.kozoynak;

import android.content.Context;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;

/** Qibla uchun kompas: shimoldan burchak (gradus) ni JS ga uzatadi. */
public class Compass implements SensorEventListener {
    private final SensorManager sm;
    private final MainActivity act;
    private long lastSent = 0;
    private final float[] rot = new float[9], ori = new float[3];

    public Compass(MainActivity a) {
        act = a;
        sm = (SensorManager) a.getSystemService(Context.SENSOR_SERVICE);
    }

    public boolean start() {
        Sensor s = sm.getDefaultSensor(Sensor.TYPE_ROTATION_VECTOR);
        if (s == null) return false;
        sm.registerListener(this, s, SensorManager.SENSOR_DELAY_UI);
        return true;
    }

    public void stop() { sm.unregisterListener(this); }

    @Override
    public void onSensorChanged(SensorEvent e) {
        long now = System.currentTimeMillis();
        if (now - lastSent < 150) return;
        lastSent = now;
        SensorManager.getRotationMatrixFromVector(rot, e.values);
        SensorManager.getOrientation(rot, ori);
        double deg = (Math.toDegrees(ori[0]) + 360) % 360;
        act.js("onHeading", String.valueOf(Math.round(deg)));
    }

    @Override public void onAccuracyChanged(Sensor s, int a) { }
}
