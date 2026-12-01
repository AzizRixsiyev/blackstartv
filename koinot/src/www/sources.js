// Manbalar: har bir dars oxirida va umumiy "Manbalar" sahifasida ko'rsatiladi
const BIB = {
 quran:   "Qur'oni Karim. Arabcha matn — Madina mus'hafi. O'zbekcha ma'nolar qisqacha bayon qilingan; to'liq tarjima: Alouddin Mansur, «Qur'oni Karim ma'nolarining tarjimasi» (quranenc.com).",
 bukhari: "Imom Buxoriy, «Al-Jome' as-sahih» (Sahihi Buxoriy).",
 muslim:  "Imom Muslim, «Al-Jome' as-sahih» (Sahihi Muslim).",
 ibnmaja: "Ibn Moja, «Sunan».",
 hadisuz: "Hadislarning o'zbekcha tarjimalari: hadis.islom.uz («Riyozus solihiyn» sharhi), hadeethenc.com.",
 nursi:   "Said Nursiy, «Risola-i Nur Kulliyoti» (o'zbekcha tarjimasi).",
 haysam:  "Ibn al-Haysam, «Kitob al-manozir» («Optika kitobi»), XI asr.",
 beruniyT:"Abu Rayhon Beruniy, «Tahdid nihoyat al-amokin» — Yer radiusini o'lchash usuli.",
 beruniyQ:"Abu Rayhon Beruniy, «Al-Qonun al-Mas'udiy».",
 beruniyJ:"Abu Rayhon Beruniy, «Kitob al-jamohir» — qimmatbaho toshlar va metallar zichligi.",
 xoziniy: "Al-Xoziniy, «Kitob mizon al-hikma» («Hikmat tarozisi kitobi»), 1121-yil.",
 fargoniy:"Ahmad al-Farg'oniy, «Kitob fi javome' ilm an-nujum» («Astronomiya asoslari»), IX asr.",
 ibnsino: "Ibn Sino, «Kitob ash-Shifo» — «mayl» nazariyasi.",
 newton:  "Isaak Nyuton, «Tabiiy falsafaning matematik asoslari» (Principia), 1687-yil.",
 newtonS: "Isaak Nyuton, «Dunyo tizimi haqida», 1728-yil — «Nyuton to'pi» fikriy tajribasi.",
 galiley: "Galileo Galiley, «Ikki yangi fan haqida suhbatlar», 1638-yil.",
 arximed: "Arximed, «Suzuvchi jismlar haqida», mil. avv. III asr.",
 codata:  "Fizik doimiylar: CODATA 2018 tavsiya etilgan qiymatlari (NIST, physics.nist.gov).",
 bipm:    "Xalqaro birliklar tizimi (SI): BIPM, «SI broshyurasi», 9-nashr (2019).",
 nasa:    "Sayyoralar va Quyosh ma'lumotlari: NASA, «Planetary Fact Sheet» (nssdc.gsfc.nasa.gov).",
 voyager: "«Voyajer» missiyasi: NASA JPL (voyager.jpl.nasa.gov).",
 iium:    "Jahon tajribasi: Xalqaro Islom universiteti Malayziya (IIUM), «Islamic Integrated Physics Textbook» va ENRICH usuli.",
 tables:  "Ishqalanish koeffitsientlari: umumiy fizika ma'lumotnomalaridagi taxminiy qiymatlar."
};

const SOURCES = {
 1:[["quran","Oli Imron, 190–191"],["ibnmaja","224-hadis"],["haysam"],["beruniyT"],["nursi","«koinot kitobi» tushunchasi"],["codata","yorug'lik tezligi"]],
 2:[["quran","Qamar, 49; Ra'd, 8"],["muslim","1955-hadis"],["xoziniy"],["beruniyJ"],["bipm"],["codata"],["nasa","Venera, Yer, Mars haroratlari"],["nursi","«qadar» tushunchasi"]],
 3:[["quran","Yosin, 38–40; Baqara, 255"],["muslim","810-hadis"],["fargoniy"],["beruniyQ"],["nasa","Yer va Quyosh tezliklari"],["nursi","koinotning har lahza yangilanishi"]],
 4:[["quran","Fotir, 41"],["newton","birinchi qonun"],["galiley"],["ibnsino"],["voyager"]],
 5:[["quran","Zoriyot, 58"],["muslim","2664-hadis"],["newton","ikkinchi qonun"],["nasa","Quyosh quvvati"]],
 6:[["quran","Zoriyot, 49; Zalzala, 7–8"],["bukhari","481-hadis"],["muslim","2585-hadis"],["newton","uchinchi qonun"]],
 7:[["quran","Ra'd, 2"],["newton","butun olam tortishish qonuni"],["newtonS"],["xoziniy","og'irlikning Yer markazigacha masofaga bog'liqligi"],["nasa","Oy ma'lumotlari"],["codata","tortishish doimiysi"]],
 8:[["quran","Mulk, 15; Sho'ro, 19"],["tables"]],
 9:[["quran","Mulk, 19; Sho'ro, 32"],["arximed"],["xoziniy","moddalarni havoda va suvda tortish"]],
 10:[["quran","Yosin, 80; Voqea, 71–72"],["bipm","joul va kaloriya"]]
};

const SRC_NOTE = "Dars matni Claude (Anthropic kompaniyasining sun'iy intellekti) yordamida yuqoridagi manbalar asosida tayyorlangan. Nashrdan oldin fizika o'qituvchisi va islomiy ilm egasi tomonidan tekshirilishi rejalashtirilgan. Xato topsangiz, bizga xabar bering.";

function sourcesHtml(n){
  const list=SOURCES[n]; if(!list) return '';
  const hasHadis = list.some(s=>['bukhari','muslim','ibnmaja'].includes(s[0]));
  const items = list.map(([k,d])=>`<li>${BIB[k]}${d?` <span class="tag">(${d})</span>`:''}</li>`).join('') + (hasHadis?`<li>${BIB.hadisuz}</li>`:'');
  return `<div class="part srcpart"><div class="lbl">📚 Manbalar</div><h3>Foydalanilgan manbalar</h3><ol class="srclist">${items}</ol><p class="note">${SRC_NOTE}</p></div>`;
}
