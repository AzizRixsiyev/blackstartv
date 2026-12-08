#!/usr/bin/env python3
# O'zbek kanallari ro'yxati — O'zMTRK rasmiy saytining (mtrk.uz) ochiq API'sidan.
# Manzil o'zgarsa pl_uz.m3u o'zi yangilanadi. API ochilmasa — eski fayl qoladi.
import sys, json, urllib.request
API = "https://api.mtrk.uz/api/v1/tv/%s/?lang=uz"
GROUP = "\U0001F1FA\U0001F1FF O'zbek kanallari"
NAMES = {"ozbekiston":"O'zbekiston","ozbekiston-24":"O'zbekiston 24","yoshlar":"Yoshlar","sport":"Sport",
"futbol-tv":"Futbol TV","madaniyat-va-marifat":"Madaniyat va ma'rifat","toshkent":"Toshkent","navo":"Navo",
"dunyo-boylab":"Dunyo bo'ylab","ozbekiston-tarixi":"O'zbekiston tarixi","kinoteatr":"Kinoteatr","bolajon":"Bolajon","mahalla":"Mahalla",
"samarqand":"Samarqand","andijon":"Andijon","buxoro":"Buxoro","jizzax":"Jizzax","navoiy":"Navoiy",
"namangan":"Namangan","fargona":"Farg'ona","qashqadaryo":"Qashqadaryo","surxondaryo":"Surxondaryo",
"xorazm":"Xorazm","sirdaryo":"Sirdaryo","qaraqalpaqstan":"Qoraqalpog'iston","nurafshon-tv":"Nurafshon TV"}
ORDER = list(NAMES.keys())
def get(kind):
    req = urllib.request.Request(API % kind, headers={'User-Agent': 'Mozilla/5.0'})
    return json.loads(urllib.request.urlopen(req, timeout=60).read().decode('utf-8'))
def main():
    try: chans = get("channel-centerral-list") + get("channel-regional-list")
    except Exception as e:
        print("API ochilmadi (%s) — eski ro'yxat qoladi" % e); return
    chans = [c for c in chans if c.get("stream_url")]
    def key(c):
        s = c.get("slug") or ""
        return (ORDER.index(s) if s in ORDER else 500, s)
    chans.sort(key=key)
    if len(chans) < 8:
        print("faqat %d kanal — o'zgartirmaymiz" % len(chans)); return
    out = ["#EXTM3U"]
    for c in chans:
        s = c.get("slug") or ""
        nm = NAMES.get(s) or ("O'zbekiston tarixi" if "tarix" in s else "Qoraqalpog'iston" if "qoraqalpog" in s else c.get("name") or s)
        logo = (c.get("logo") or "").replace("http://", "https://")
        out.append('#EXTINF:-1 tvg-logo="%s" group-title="%s",%s' % (logo, GROUP, nm))
        out.append(c["stream_url"])
    open("pl_uz.m3u", "w").write("\n".join(out) + "\n")
    print("OK: %d kanal" % len(chans))
if __name__ == "__main__": main()
