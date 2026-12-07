package uz.blackstar.kozoynak;

import android.media.AudioFormat;
import android.media.AudioRecord;
import android.media.MediaRecorder;
import java.io.ByteArrayOutputStream;

/**
 * Uzluksiz eshitish: telefon mikrofonidan PCM oqimini o'qiydi, gapni qisqa bo'laklarga (pauza yoki ~3,5 soniya)
 * bo'lib, har birini darhol WAV ko'rinishida beradi. Yozish hech qachon to'xtamaydi — tarjima parallel ketadi.
 */
public class Stream {
    public interface Cb { void segment(byte[] wav); void level(boolean speaking); }

    private static final int RATE = 16000, FRAME = 320;           // 20 ms
    private volatile boolean run = false, paused = false;
    private Thread th;
    private final Cb cb;

    public Stream(Cb c) { cb = c; }

    public boolean running() { return run; }
    /** Telefon karnayi gapirayotganda o'z ovozini eshitmasligi uchun. */
    public void pause(boolean p) { paused = p; }

    public void start() {
        if (run) return;
        run = true;
        th = new Thread(this::loop, "kz-stream");
        th.start();
    }

    public void stop() { run = false; }

    private void loop() {
        int min = AudioRecord.getMinBufferSize(RATE, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT);
        AudioRecord ar;
        try {
            ar = new AudioRecord(MediaRecorder.AudioSource.VOICE_RECOGNITION, RATE, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT, Math.max(min, RATE));
            ar.startRecording();
        } catch (Exception e) { run = false; return; }
        short[] buf = new short[FRAME];
        ByteArrayOutputStream seg = new ByteArrayOutputStream();
        java.util.ArrayDeque<byte[]> pre = new java.util.ArrayDeque<>();   // gap boshidan oldingi 240 ms
        double floor = 300;
        boolean inSpeech = false;
        int silentMs = 0, segMs = 0, voicedMs = 0;
        while (run) {
            int n = ar.read(buf, 0, FRAME);
            if (n <= 0) continue;
            byte[] bytes = toBytes(buf, n);
            if (paused) { if (inSpeech) { seg.reset(); inSpeech = false; } pre.clear(); continue; }
            double sum = 0;
            for (int i = 0; i < n; i++) sum += (double) buf[i] * buf[i];
            double rms = Math.sqrt(sum / n);
            if (!inSpeech) floor = floor * 0.97 + Math.min(rms, floor * 3) * 0.03;     // shovqin darajasini kuzatish
            double thr = Math.max(380, floor * 2.6);
            boolean loud = rms > thr;
            if (!inSpeech) {
                pre.addLast(bytes);
                if (pre.size() > 12) pre.removeFirst();
                if (loud) {
                    inSpeech = true; seg.reset(); silentMs = 0; segMs = 0; voicedMs = 0;
                    for (byte[] b : pre) seg.write(b, 0, b.length);
                    pre.clear();
                    cb.level(true);
                }
                continue;
            }
            seg.write(bytes, 0, bytes.length);
            segMs += 20;
            if (loud) { silentMs = 0; voicedMs += 20; } else silentMs += 20;
            // bo'lakni yopish: qisqa pauza (550 ms), yoki 3,5 s dan keyin birinchi sokin joy, yoki 5 s
            boolean cut = silentMs >= 550 || (segMs >= 3500 && !loud) || segMs >= 5000;
            if (cut) {
                if (voicedMs >= 300) cb.segment(wav(seg.toByteArray()));
                seg.reset();
                boolean stillTalking = silentMs < 550;
                inSpeech = stillTalking;         // gap davom etsa, keyingi bo'lak darhol boshlanadi
                silentMs = 0; segMs = 0; voicedMs = 0;
                if (!stillTalking) cb.level(false);
            }
        }
        try { ar.stop(); ar.release(); } catch (Exception e) { }
    }

    private static byte[] toBytes(short[] s, int n) {
        byte[] b = new byte[n * 2];
        for (int i = 0; i < n; i++) { b[2 * i] = (byte) (s[i] & 0xff); b[2 * i + 1] = (byte) ((s[i] >> 8) & 0xff); }
        return b;
    }

    private static byte[] wav(byte[] pcm) {
        ByteArrayOutputStream o = new ByteArrayOutputStream(pcm.length + 44);
        try {
            o.write("RIFF".getBytes()); w32(o, 36 + pcm.length); o.write("WAVE".getBytes());
            o.write("fmt ".getBytes()); w32(o, 16); w16(o, 1); w16(o, 1); w32(o, RATE); w32(o, RATE * 2); w16(o, 2); w16(o, 16);
            o.write("data".getBytes()); w32(o, pcm.length); o.write(pcm);
        } catch (Exception e) { }
        return o.toByteArray();
    }
    private static void w32(ByteArrayOutputStream o, int v) { o.write(v & 0xff); o.write((v >> 8) & 0xff); o.write((v >> 16) & 0xff); o.write((v >> 24) & 0xff); }
    private static void w16(ByteArrayOutputStream o, int v) { o.write(v & 0xff); o.write((v >> 8) & 0xff); }
}
