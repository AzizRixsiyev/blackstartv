#!/usr/bin/env python3
"""Router Yordamchi APK'ni eski APK asosida qayta yig'ish: assets/index.html va versiya almashtiriladi,
APK Signature Scheme v2 bilan imzolanadi (minSdk 24). Foydalanish:
  build_apk.py OLD.apk index.html versionCode versionName key.pem cert.pem OUT.apk"""
import sys, zipfile, zlib, struct, hashlib, io, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
from cryptography import x509

old, html, vcode, vname, keyp, certp, out = sys.argv[1:8]
vcode = int(vcode)

# --- manifest: versionCode/versionName ---
def patch_manifest(b):
    b = bytearray(b); sp = 8
    typ, hsz, csz, cnt, scnt, flags, sstart, ststart = struct.unpack_from('<HHIIIIII', b, sp)
    utf8 = bool(flags & 0x100); offs = struct.unpack_from('<%dI' % cnt, b, sp + hsz); strs = []
    for o in offs:
        p = sp + sstart + o
        if utf8:
            n = b[p]; p += 1 + (1 if n & 0x80 else 0); n2 = b[p]; p += 1
            if n2 & 0x80: n2 = ((n2 & 0x7f) << 8) | b[p]; p += 1
            strs.append((bytes(b[p:p+n2]).decode(), p, n2, 'u8'))
        else:
            n = struct.unpack_from('<H', b, p)[0]; p += 2; strs.append((bytes(b[p:p+2*n]).decode('utf-16le'), p, n, 'u16'))
    names = [s[0] for s in strs]; vc, vn = names.index('versionCode'), names.index('versionName')
    p = sp + csz
    while p < len(b):
        t, hs, cs = struct.unpack_from('<HHI', b, p)
        if t == 0x0102:
            ac = struct.unpack_from('<H', b, p + 28)[0]; ast = p + 16 + struct.unpack_from('<H', b, p + 24)[0]
            for i in range(ac):
                a = ast + i * 20; ns, nm, raw = struct.unpack_from('<III', b, a)
                if nm == vc: struct.pack_into('<I', b, a + 16, vcode)
                if nm == vn:
                    s, pos, n, enc = strs[raw]; assert len(vname) == n, 'versionName uzunligi bir xil bo\'lsin'
                    b[pos:pos + (n if enc == 'u8' else 2 * n)] = vname.encode() if enc == 'u8' else vname.encode('utf-16le')
        p += cs
    return bytes(b)

# --- zip yozish (STORED fayllar 4 baytga tekislanadi) ---
zin = zipfile.ZipFile(old)
entries = []
for info in zin.infolist():
    if info.filename.startswith('META-INF/'): continue
    data = zin.read(info.filename)
    if info.filename == 'assets/index.html': data = open(html, 'rb').read()
    if info.filename == 'AndroidManifest.xml': data = patch_manifest(data)
    entries.append((info.filename, data, info.compress_type))
buf = io.BytesIO(); cd = io.BytesIO()
DOSTIME, DOSDATE = 0, (2026 - 1980) << 9 | 12 << 5 | 15
for name, data, ctype in entries:
    nb = name.encode(); crc = zlib.crc32(data) & 0xffffffff
    if ctype == zipfile.ZIP_STORED: comp = data; method = 0
    else: co = zlib.compressobj(9, zlib.DEFLATED, -15); comp = co.compress(data) + co.flush(); method = 8
    off = buf.tell(); extra = b''
    if method == 0:
        pad = (4 - (off + 30 + len(nb)) % 4) % 4; extra = b'\x00' * pad
    buf.write(struct.pack('<IHHHHHIIIHH', 0x04034b50, 20, 0x0800, method, DOSTIME, DOSDATE, crc, len(comp), len(data), len(nb), len(extra)) + nb + extra + comp)
    cd.write(struct.pack('<IHHHHHHIIIHHHHHII', 0x02014b50, 20, 20, 0x0800, method, DOSTIME, DOSDATE, crc, len(comp), len(data), len(nb), 0, 0, 0, 0, 0, off) + nb)
body, cdb = buf.getvalue(), cd.getvalue()
eocd = struct.pack('<IHHHHIIH', 0x06054b50, 0, 0, len(entries), len(entries), len(cdb), len(body), 0)

# --- v2 imzo ---
def chunks_digest(parts):
    ch = []
    for p in parts:
        for i in range(0, len(p), 1 << 20):
            c = p[i:i + (1 << 20)]; ch.append(hashlib.sha256(b'\xa5' + struct.pack('<I', len(c)) + c).digest())
    return hashlib.sha256(b'\x5a' + struct.pack('<I', len(ch)) + b''.join(ch)).digest()
lp = lambda b: struct.pack('<I', len(b)) + b
digest = chunks_digest([body, cdb, eocd])
key = serialization.load_pem_private_key(open(keyp, 'rb').read(), None)
cert = x509.load_pem_x509_certificate(open(certp, 'rb').read())
ALG = 0x0103  # RSASSA-PKCS1-v1_5 + SHA2-256
signed = lp(lp(struct.pack('<I', ALG) + lp(digest))) + lp(lp(cert.public_bytes(serialization.Encoding.DER))) + lp(b'')
sig = key.sign(signed, padding.PKCS1v15(), hashes.SHA256())
signer = lp(signed) + lp(lp(struct.pack('<I', ALG) + lp(sig))) + lp(key.public_key().public_bytes(serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo))
v2 = lp(lp(signer))
pair = struct.pack('<Q', 4 + len(v2)) + struct.pack('<I', 0x7109871a) + v2
bsize = len(pair) + 8 + 16
block = struct.pack('<Q', bsize) + pair + struct.pack('<Q', bsize) + b'APK Sig Block 42'
eocd2 = eocd[:16] + struct.pack('<I', len(body) + len(block)) + eocd[20:]
open(out, 'wb').write(body + block + cdb + eocd2)
print('OK', out, os.path.getsize(out))
