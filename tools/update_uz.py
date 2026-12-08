#!/usr/bin/env python3
# O'zbek kanallari ro'yxatini iptv-org (jamoa tomonidan yangilanadigan) manbadan
# qayta quradi. Kanal manzili o'zgarsa — pl_uz.m3u o'zi yangilanadi.
import re, sys, json, urllib.request

SRC = "https://raw.githubusercontent.com/iptv-org/iptv/master/streams/uz.m3u"
GROUP = "\U0001F1FA\U0001F1FF O'zbek kanallari"
# nom + iptv-org tvg-id (tartib shu bo'yicha)
KEEP = [("O'zbekiston","Ozbekiston.uz@SD"),("O'zbekiston 24","Ozbekiston24.uz@SD"),
("Yoshlar","Yoshlar.uz@SD"),("Sport","Sport.uz@SD"),("Futbol TV","FutbolTV.uz@HD"),
("Madaniyat va ma'rifat","Madaniyatvamarifat.uz@SD"),("Toshkent","Toshkent.uz@SD"),
("Navo","Navo.uz@SD"),("Dunyo bo'ylab","Dunyoboylab.uz@SD"),("O'zbekiston Tarixi","OzbekistonTarixi.uz@SD"),
("Bolajon","Bolajon.uz@SD"),("Milliy","Milliy.uz@SD"),("Sevimli TV","SevimliTV.uz@SD"),
("Zo'r TV","ZorTV.uz@SD"),("Kinoteatr","Kinoteatr.uz@SD"),("Mahalla","Mahalla.uz@SD"),
("Dasturxon TV","DasturxonTV.uz@SD"),("Taraqqiyot TV","TaraqqiyotTV.uz@SD"),
("Nurafshon TV","NurafshonTV.uz@SD"),("Renessans TV","RenessansTV.uz@SD"),
("Aqlvoy","Aqlvoy.uz@SD"),("Makon TV","MakonTV.uz@SD"),("Farg'ona MTRK","FargonaMTRK.uz@SD"),
("Navoiy MTRK","NavoiyMTRK.uz@SD"),("Qaraqalpaqstan","Qaraqalpaqstan.uz@SD"),
("Muz TV Uzbekistan","MuzTVUzbekistan.uz@SD"),("MY5","MY5.uz@SD"),("FTV","FTV.uz@SD"),
("UzReport TV","UzReportTV.uz@SD"),("BIZ TV","BIZTV.uz@SD"),("BIZ Cinema","BIZCinema.uz@SD"),
("BIZ Music","BIZMusic.uz@SD")]

def fetch(u):
    req=urllib.request.Request(u, headers={'User-Agent':'Mozilla/5.0'})
    return urllib.request.urlopen(req, timeout=60).read().decode('utf-8','ignore')

def main():
    txt=fetch(SRC)
    lines=txt.splitlines()
    # id -> list of urls (prefer https + cinerama)
    byid={}
    for a,b in zip(lines,lines[1:]):
        if a.startswith('#EXTINF') and b.startswith('http'):
            mid=re.search(r'tvg-id="([^"]*)"',a)
            if not mid: continue
            byid.setdefault(mid.group(1),[]).append(b.strip())
    def pick(urls):
        urls=sorted(urls, key=lambda u:(u.startswith('https'),'cinerama' in u), reverse=True)
        return urls[0] if urls else None
    out=["#EXTM3U"]; kept=0
    for nm,tid in KEEP:
        urls=byid.get(tid,[])
        u=pick(urls)
        if u:
            out.append('#EXTINF:-1 group-title="%s",%s'%(GROUP,nm)); out.append(u); kept+=1
    if kept < 12:
        print("ERROR: faqat %d kanal topildi — manba buzuq, o'zgartirmaymiz"%kept); sys.exit(2)
    open("pl_uz.m3u","w").write("\n".join(out)+"\n")
    print("OK: %d kanal yozildi"%kept)

if __name__=="__main__": main()
