# Koinot Kitobi — Fizika

Fizikani Tavhid asosida o'rgatadigan ilova (APK).

- `KoinotKitobi.apk` — oxirgi versiya
- `version.json` — ilova shu fayl orqali yangi versiyani tekshiradi
- `src/index.html` — darslar va butun ilova (bitta fayl)
- `src/apk/` — Android qobig'i (WebView)
- `src/build.sh` — APK yig'ish skripti
- `signing/koinot.keystore.enc` — imzo kaliti, shifrlangan (parol egasida)

Yangi versiya chiqarish:
1. `src/index.html` ga dars qo'shish, `APP_VERSION` ni oshirish
2. `src/apk/AndroidManifest.xml` da `versionCode`/`versionName` ni oshirish
3. Kalitni ochish: `openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -in signing/koinot.keystore.enc -out src/koinot.keystore` (shifr paroli va kalitning ichki paroli egasida)
4. `mkdir -p src/apk/assets && cp src/index.html src/apk/assets/ && KS_PASS=... ./src/build.sh` → `src/KoinotKitobi.apk`
5. `KoinotKitobi.apk` va `version.json` ni yangilash
