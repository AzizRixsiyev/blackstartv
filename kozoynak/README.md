# Black Star Ko'zoynak

Kamerali, Bluetooth tarjimon ko'zoynak sotib olgan mijozlar uchun ilova (APK) va Telegram bot.

📥 Ilova: [BlackStarKozoynak.apk](https://github.com/AzizRixsiyev/blackstartv/raw/main/kozoynak/BlackStarKozoynak.apk)

## Imkoniyatlar
- 🗣 Jonli tarjima (10+ til, ko'zoynak mikrofoni va dinamigi orqali)
- 📄 Rasmdan tarjima, 💱 narxni so'mga aylantirish
- 👁 «Nima ko'ryapman?», 📖 matnni ovozda o'qish
- ✅ Halol tekshiruv (mahsulot tarkibi)
- 🤖 O'zbekcha AI yordamchi
- 💬 Oflayn tayyor iboralar (internetsiz)
- 🎓 Dars konspekti, til o'rganish va talaffuz tekshiruvi
- 🕌 Namoz vaqti, qibla, ⏰ eslatmalar (dori, uchrashuv)
- ✉️ Telegram/WhatsApp xabarlarini quloqqa o'qish, ovoz bilan javob
- 🆘 SOS (ko'zoynak tugmasi 3 marta) — oilaga joylashuv, internet bo'lmasa SMS
- 📍 Ko'zoynagim qayerda (uzilgan joy)
- 📲 Rasm/videolar avtomatik Telegramga
- 🛡 Kafolat, brak murojaati, obuna — Telegram botda

Ko'zoynak tugmasi: 1 marta — yordamchi, 2 marta — tarjima, 3 marta — SOS.

## Tuzilishi
- `server/worker.js` — Cloudflare Worker: faollashtirish, obuna/limit, AI (Gemini), SOS, Telegram bot
- `src/www/` — ilova oynasi (`app.js`, `index.html`, `phrases.js`)
- `src/apk/` — Android qismi (Java): ovoz, Bluetooth, tugma, SOS, eslatma, xabarlar
- `src/build.sh` — APK yig'ish
- `signing/kozoynak.keystore.enc` — imzo kaliti (shifrlangan, parol egasida)

## Serverni ishga tushirish (bir marta)
1. @BotFather → yangi bot (masalan `BlackStarKozoynakBot`) → token.
2. https://aistudio.google.com/apikey → API kaliti (GEMINI_KEY).
3. Cloudflare → Workers → Create → nomi `kozoynak` → `server/worker.js` kodini qo'yish → Deploy.
4. Workers KV → namespace `KZ` yaratish → worker Settings → Bindings → KV, nomi `KZ`.
5. Worker Settings → Variables and Secrets: `BOT_TOKEN`, `GEMINI_KEY`, `HOOK_SECRET`, `ANY_SERIAL=1`. Keyin botga `/admin HOOK_SECRET` yozing — siz admin bo'lasiz.
6. Brauzerda `https://kozoynak.azizrixsiyev992.workers.dev/setup` ni bir marta ochish.

Admin buyruqlari (botda): `/serial S1 S2 ...` — seriya qo'shish, `/uzaytir SERIYA 30` — obunani uzaytirish.
Admin chatdagi murojaatga **reply** qilib yozilgan javob mijozga boradi.

## Yangi versiya chiqarish
1. `src/www/app.js` va `src/apk/AndroidManifest.xml` da versiyani oshirish
2. `openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -in signing/kozoynak.keystore.enc -out src/kozoynak.keystore`
3. `KS_PASS=... ./src/build.sh` (Android build-tools 35.0.0, platform 34)
4. `version.json` ni yangilash
