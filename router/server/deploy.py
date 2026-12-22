#!/usr/bin/env python3
"""Router Yordamchi Cloudflare serverini (router-yordam) GitHub Actions orqali o'qish/joylash.
REJIM fayli: "oqi" — joriy serverni o'qib, mantiq qismini logga chiqaradi (hech narsa o'zgarmaydi);
"joyla" — worker.js ni joriy usta sahifasi (TECH_HTML) bilan birlashtirib joylaydi va sinaydi.
Kerak: CLOUDFLARE_API_TOKEN (repo secret). Hech qanday sir logga chiqmaydi."""
import json, os, re, sys, time, uuid, urllib.request, urllib.error, email, email.policy

TOKEN = os.environ['CLOUDFLARE_API_TOKEN']
NAME = 'router-yordam'
HERE = os.path.dirname(os.path.abspath(__file__))
API = 'https://api.cloudflare.com/client/v4'


def cf(method, path, data=None, ctype=None, raw=False):
    h = {'Authorization': 'Bearer ' + TOKEN}
    if ctype: h['Content-Type'] = ctype
    rq = urllib.request.Request(API + path, data=data, method=method, headers=h)
    try:
        with urllib.request.urlopen(rq, timeout=60) as r:
            body, ct = r.read(), r.headers.get('Content-Type', '')
    except urllib.error.HTTPError as e:
        body, ct = e.read(), e.headers.get('Content-Type', '')
        if raw: return e.code, body, ct
        try: j = json.loads(body)
        except Exception: j = {'raw': body[:300].decode('utf-8', 'replace')}
        print('HTTP', e.code, method, path, json.dumps(j.get('errors', j))[:600]); sys.exit(1)
    return (200, body, ct) if raw else json.loads(body)


def mask(s):
    return re.sub(r'[A-Za-z0-9_\-]{28,}', '***', s)


def get_script(acc):
    code, body, ct = cf('GET', f'/accounts/{acc}/workers/scripts/{NAME}/content/v2', raw=True)
    if code != 200:
        code, body, ct = cf('GET', f'/accounts/{acc}/workers/scripts/{NAME}', raw=True)
    if code != 200: print('Skriptni o\'qib bo\'lmadi', code); sys.exit(1)
    if 'multipart' in ct:
        msg = email.message_from_bytes(b'Content-Type: ' + ct.encode() + b'\r\n\r\n' + body, policy=email.policy.default)
        parts = [(p.get_filename() or p.get_param('name', header='content-disposition'), p.get_payload(decode=True)) for p in msg.iter_parts()]
        js = [p for p in parts if p[1] and b'TECH_HTML' in p[1]] or [p for p in parts if p[1]]
        return js[0][1].decode('utf-8')
    return body.decode('utf-8')


def split_html(src):
    i = src.find('const TECH_HTML = ')
    if i < 0: return None, src
    j = i + len('const TECH_HTML = ')
    val, end = json.JSONDecoder().raw_decode(src, j)
    return val, src[:j] + '__TECH_HTML__' + src[end:]


def http(method, url, obj=None):
    data = json.dumps(obj).encode() if obj is not None else None
    rq = urllib.request.Request(url, data=data, method=method, headers={'Content-Type': 'application/json', 'User-Agent': 'router-yordam-test'})
    try:
        with urllib.request.urlopen(rq, timeout=30) as r: return r.status, json.loads(r.read() or b'{}')
    except urllib.error.HTTPError as e:
        try: return e.code, json.loads(e.read() or b'{}')
        except Exception: return e.code, {}


def smoke(base):
    ok = True
    def chk(name, cond, extra=''):
        nonlocal ok
        print(('  ✓ ' if cond else '  ✗ ') + name, extra); ok = ok and bool(cond)
    s, r = http('POST', base + '/api/session', {'ip': '192.168.100.9'})
    chk('eski usta sessiyasi /api/session', s == 200 and re.fullmatch(r'\d{6}', str(r.get('code', ''))))
    if s == 200: http('POST', base + '/api/end', {'code': r['code'], 'secret': r['secret']})
    if '/api/home/' not in open(os.path.join(HERE, 'worker.js')).read():
        s, h = http('POST', base + '/api/home/new', {})
        chk("uy qurilmasi yo'li olib tashlangan", s == 404)
        return ok
    s, h = http('POST', base + '/api/home/new', {'ip': '192.168.100.7', 'name': 'sinov'})
    chk('uy qurilmasi /api/home/new', s == 200 and h.get('hid') and h.get('okey'))
    if not ok: return False
    hid, sec, okey = h['hid'], h['secret'], h['okey']
    s, p = http('POST', base + '/api/home/poll', {'code': hid, 'secret': sec, 'ip': '192.168.100.7'})
    chk('uy qurilmasi poll', s == 200 and not p.get('ended'))
    s, j = http('POST', base + '/api/home/join', {'code': hid, 'key': 'NOTOGRI0000'})
    chk("noto'g'ri kalit rad etiladi", s == 403)
    s, j = http('POST', base + '/api/home/join', {'code': hid, 'key': okey})
    chk('egasi ulanadi', s == 200 and j.get('phoneOnline') and j.get('ip') == '192.168.100.7')
    s, j = http('POST', base + '/api/join', {'code': hid, 'key': okey})
    chk('uy kodi usta yo\'li bilan ochilmaydi', s in (403, 404))
    http('POST', base + '/api/home/q', {'code': hid, 'key': okey, 'rid': 'r1', 'req': {'method': 'GET', 'path': '/x'}})
    s, p = http('POST', base + '/api/home/poll', {'code': hid, 'secret': sec})
    chk('buyruq uy qurilmasiga yetdi', s == 200 and p.get('tech') and len(p.get('q', [])) == 1 and p['q'][0]['rid'] == 'r1')
    http('POST', base + '/api/home/reply', {'code': hid, 'secret': sec, 'rid': 'r1', 'res': {'status': 200, 'text': 'ok'}})
    s, r = http('POST', base + '/api/home/results', {'code': hid, 'key': okey})
    chk('javob egasiga qaytdi', s == 200 and r.get('r') and r['r'][0]['res']['text'] == 'ok')
    s, k = http('POST', base + '/api/home/rekey', {'code': hid, 'secret': sec})
    s2, j = http('POST', base + '/api/home/join', {'code': hid, 'key': okey})
    chk('kod yangilangach eski kalit ishlamaydi', s == 200 and k.get('okey') and s2 == 403)
    http('POST', base + '/api/home/end', {'code': hid, 'secret': sec})
    s, p = http('POST', base + '/api/home/poll', {'code': hid, 'secret': sec})
    chk("o'chirilgach tugaydi", p.get('ended'))
    return ok


def main():
    mode = open(os.path.join(HERE, 'REJIM')).read().strip()
    acc = cf('GET', '/accounts')['result'][0]['id']
    st = cf('GET', f'/accounts/{acc}/workers/scripts/{NAME}/settings')['result']
    binds = st.get('bindings', [])
    print('Bog\'lamalar:', [(b.get('type'), b.get('name')) for b in binds], '| compat:', st.get('compatibility_date'))
    sub = cf('GET', f'/accounts/{acc}/workers/subdomain')['result']['subdomain']
    base = f'https://{NAME}.{sub}.workers.dev'
    src = get_script(acc)
    html, logic = split_html(src)
    print('Joriy skript:', len(src), 'belgi; usta sahifasi:', len(html or ''), 'belgi')
    if mode == 'oqi':
        print('----- joriy server mantiqi (usta sahifasisiz) -----')
        print(mask(logic))
        print('----- tugadi -----')
        return
    if mode != 'joyla': print('REJIM noma\'lum'); sys.exit(1)
    if not html: print('Joriy skriptda TECH_HTML topilmadi — to\'xtatildi'); sys.exit(1)
    new = open(os.path.join(HERE, 'worker.js')).read()
    assert '__TECH_HTML__' in new
    new = new.replace('__TECH_HTML__', json.dumps(html, ensure_ascii=False), 1)
    keep = [b for b in binds if b.get('type') not in ('secret_text', 'secret_key')]
    meta = {'main_module': 'worker.js', 'compatibility_date': st.get('compatibility_date') or '2024-09-23',
            'bindings': keep, 'keep_bindings': ['secret_text', 'secret_key']}
    if st.get('compatibility_flags'): meta['compatibility_flags'] = st['compatibility_flags']
    bd = '----' + uuid.uuid4().hex
    body = (f'--{bd}\r\nContent-Disposition: form-data; name="metadata"\r\nContent-Type: application/json\r\n\r\n{json.dumps(meta)}\r\n'
            f'--{bd}\r\nContent-Disposition: form-data; name="worker.js"; filename="worker.js"\r\nContent-Type: application/javascript+module\r\n\r\n').encode() + new.encode('utf-8') + f'\r\n--{bd}--\r\n'.encode()
    r = cf('PUT', f'/accounts/{acc}/workers/scripts/{NAME}', data=body, ctype='multipart/form-data; boundary=' + bd)
    print('Joylandi:', r.get('success'))
    st2 = cf('GET', f'/accounts/{acc}/workers/scripts/{NAME}/settings')['result']
    print('Bog\'lamalar endi:', [(b.get('type'), b.get('name')) for b in st2.get('bindings', [])])
    time.sleep(8)
    if not smoke(base):
        print('SINOV O\'TMADI — eski kod qaytarilmoqda')
        body = (f'--{bd}\r\nContent-Disposition: form-data; name="metadata"\r\nContent-Type: application/json\r\n\r\n{json.dumps(meta)}\r\n'
                f'--{bd}\r\nContent-Disposition: form-data; name="worker.js"; filename="worker.js"\r\nContent-Type: application/javascript+module\r\n\r\n').encode() + src.encode('utf-8') + f'\r\n--{bd}--\r\n'.encode()
        cf('PUT', f'/accounts/{acc}/workers/scripts/{NAME}', data=body, ctype='multipart/form-data; boundary=' + bd)
        sys.exit(1)
    print('HAMMASI O\'TDI')


main()
