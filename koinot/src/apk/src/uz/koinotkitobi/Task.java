package uz.koinotkitobi;

public class Task implements Runnable {
    private final Bridge br; private final int kind; private final boolean flag; private final String a, b;
    public Task(Bridge br, int kind, boolean flag, String a, String b) { this.br = br; this.kind = kind; this.flag = flag; this.a = a; this.b = b; }
    @Override public void run() { br.run(kind, flag, a, b); }
}
