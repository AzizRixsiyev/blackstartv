package uz.blackstar.kozoynak;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.URI;
import java.security.SecureRandom;
import javax.net.ssl.SSLSocket;
import javax.net.ssl.SSLSocketFactory;

/** Oddiy WebSocket mijozi (wss://), tashqi kutubxonasiz. */
public class Ws {
    public interface L { void open(); void text(String msg); void closed(int code, String reason); }

    private SSLSocket sock;
    private OutputStream out;
    private volatile boolean alive = false;
    private final L l;
    private final SecureRandom rnd = new SecureRandom();

    public Ws(L listener) { l = listener; }

    public boolean alive() { return alive; }

    public void connect(final String url) {
        new Thread(() -> {
            try {
                URI u = new URI(url);
                sock = (SSLSocket) SSLSocketFactory.getDefault().createSocket(u.getHost(), 443);
                sock.setTcpNoDelay(true);
                sock.startHandshake();
                out = sock.getOutputStream();
                InputStream in = sock.getInputStream();
                byte[] k = new byte[16]; rnd.nextBytes(k);
                String key = android.util.Base64.encodeToString(k, android.util.Base64.NO_WRAP);
                String path = u.getRawPath() + (u.getRawQuery() != null ? "?" + u.getRawQuery() : "");
                String req = "GET " + path + " HTTP/1.1\r\nHost: " + u.getHost() + "\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n"
                    + "Sec-WebSocket-Key: " + key + "\r\nSec-WebSocket-Version: 13\r\n\r\n";
                out.write(req.getBytes("UTF-8")); out.flush();
                String head = readHead(in);
                if (!head.startsWith("HTTP/1.1 101")) { l.closed(-1, head.split("\r\n")[0]); close(); return; }
                alive = true;
                l.open();
                readLoop(in);
            } catch (Exception e) {
                boolean was = alive; alive = false;
                l.closed(was ? 1006 : -1, String.valueOf(e.getMessage()));
            }
        }, "kz-ws").start();
    }

    private static String readHead(InputStream in) throws Exception {
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        int c, n = 0;
        while ((c = in.read()) != -1) {
            b.write(c);
            n = (c == '\r' || c == '\n') ? n + 1 : 0;
            if (n == 4) break;
        }
        return b.toString("UTF-8");
    }

    private void readLoop(InputStream in) throws Exception {
        ByteArrayOutputStream msg = new ByteArrayOutputStream();
        while (alive) {
            int b0 = in.read(); if (b0 < 0) break;
            int b1 = in.read(); if (b1 < 0) break;
            int op = b0 & 0x0f; boolean fin = (b0 & 0x80) != 0;
            long len = b1 & 0x7f;
            if (len == 126) len = (in.read() << 8) | in.read();
            else if (len == 127) { len = 0; for (int i = 0; i < 8; i++) len = (len << 8) | in.read(); }
            byte[] mask = null;
            if ((b1 & 0x80) != 0) { mask = new byte[4]; readFully(in, mask); }
            byte[] p = new byte[(int) len];
            readFully(in, p);
            if (mask != null) for (int i = 0; i < p.length; i++) p[i] ^= mask[i % 4];
            if (op == 8) {
                int code = p.length >= 2 ? ((p[0] & 0xff) << 8) | (p[1] & 0xff) : 1000;
                String reason = p.length > 2 ? new String(p, 2, p.length - 2, "UTF-8") : "";
                alive = false; l.closed(code, reason); close(); return;
            }
            if (op == 9) { frame(10, p); continue; }
            if (op == 10) continue;
            msg.write(p);
            if (fin) { l.text(msg.toString("UTF-8")); msg.reset(); }
        }
        if (alive) { alive = false; l.closed(1006, "uzildi"); }
    }

    private static void readFully(InputStream in, byte[] b) throws Exception {
        int off = 0;
        while (off < b.length) { int r = in.read(b, off, b.length - off); if (r < 0) throw new Exception("eof"); off += r; }
    }

    public boolean send(String text) {
        try { frame(1, text.getBytes("UTF-8")); return true; } catch (Exception e) { return false; }
    }

    private synchronized void frame(int op, byte[] p) throws Exception {
        if (out == null) throw new Exception("ulanmagan");
        ByteArrayOutputStream f = new ByteArrayOutputStream(p.length + 14);
        f.write(0x80 | op);
        if (p.length < 126) f.write(0x80 | p.length);
        else if (p.length < 65536) { f.write(0x80 | 126); f.write(p.length >> 8); f.write(p.length & 0xff); }
        else { f.write(0x80 | 127); for (int i = 7; i >= 0; i--) f.write((int) (((long) p.length >> (8 * i)) & 0xff)); }
        byte[] m = new byte[4]; rnd.nextBytes(m);
        f.write(m);
        byte[] x = new byte[p.length];
        for (int i = 0; i < p.length; i++) x[i] = (byte) (p[i] ^ m[i % 4]);
        f.write(x);
        out.write(f.toByteArray());
        out.flush();
    }

    public void close() {
        boolean was = alive; alive = false;
        try { if (was) frame(8, new byte[]{0x03, (byte) 0xe8}); } catch (Exception e) { }
        try { if (sock != null) sock.close(); } catch (Exception e) { }
    }
}
