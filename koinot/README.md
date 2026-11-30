# Koinot Kitobi — Fizika

Fizikani Tavhid asosida o'rgatadigan ilova (APK).

- `KoinotKitobi.apk` — oxirgi versiya
- `version.json` — ilova shu fayl orqali yangi versiyani tekshiradi
- `src/www/` — ilovaning o'zi: `lessons.js` (darslar), `sims.js` (tajribalar), `app.js` (mantiq), `index.html` (ko'rinish)
- `src/apk/` — Android qobig'i (WebView)
- `src/build.sh` — APK yig'ish skripti
- `signing/koinot.keystore.enc` — imzo kaliti, shifrlangan (parol egasida)

Yangi versiya chiqarish:
1. `src/www/lessons.js` ga dars qo'shish, `src/www/app.js` da `APP_VERSION` ni oshirish
2. `src/apk/AndroidManifest.xml` da `versionCode`/`versionName` ni oshirish
3. Kalitni ochish: `openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -in signing/koinot.keystore.enc -out src/koinot.keystore` (shifr paroli va kalitning ichki paroli egasida)
4. `mkdir -p src/apk/assets && cp src/www/* src/apk/assets/ && KS_PASS=... ./src/build.sh` → `src/KoinotKitobi.apk`
5. `KoinotKitobi.apk` va `version.json` ni yangilash
