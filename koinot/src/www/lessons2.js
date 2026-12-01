// 3–10-darslar
const HR = `<hr style="border:0;border-top:1px solid var(--line);margin:18px 0">`;
Object.assign(LESSONS, {
 3: {
  title:"Hamma narsa harakatda",
  parts:[
   {lbl:"1 · Savol", h:"Qimirlamay o'tiribsizmi?", html:`
     <p>Hozir bu darsni qimirlamasdan o'qiyapsizmi? Aslida bu ko'rinishdagina shunday.</p>
     <p>Yer o'z o'qi atrofida aylanmoqda va Toshkent bilan birga siz ham soatiga taxminan 1250 km tezlikda harakat qilyapsiz. Bundan tashqari, Yer sizni Quyosh atrofida sekundiga 30 km tezlikda olib yuribdi. Bu tezlik o'qdan ham o'ttiz baravar tez.</p>
     <p class="big-q">Shunday tezlikda uchib ketyapmiz-u, hech narsani sezmaymiz. Bu ulkan kemani shunchalik silliq boshqarib turgan kim?</p>`},
   {lbl:"2 · Ilm", h:"Harakat va tezlik", html:`
     <p>Harakat — jismning vaqt o'tishi bilan joyini o'zgartirishi.</p>
     <p>Lekin «joy o'zgardi» deyish uchun nimaga nisbatan o'zgarganini aytish kerak. Avtobusda o'tirgan odam yonidagi yo'lovchiga nisbatan tinch turibdi. Bekatdagi odamga nisbatan esa u harakatda. Fizikada buni <b>harakatning nisbiyligi</b> deyiladi.</p>
     <p>Harakatning tez yoki sekinligini <b>tezlik</b> ko'rsatadi. Tezlik — vaqt birligi ichida bosib o'tilgan yo'l. U m/s yoki km/soat bilan o'lchanadi. 1 m/s 3,6 km/soatga teng.</p>
     <table class="tbl"><tr><th>Nima</th><th>Tezligi</th></tr>
      <tr><td>Piyoda odam</td><td>≈ 5 km/soat</td></tr><tr><td>Shahardagi avtomobil</td><td>60 km/soat</td></tr>
      <tr><td>Yo'lovchi samolyoti</td><td>≈ 900 km/soat</td></tr><tr><td>Havodagi tovush</td><td>343 m/s</td></tr>
      <tr><td>Toshkentning Yer o'qi atrofida aylanishi</td><td>≈ 350 m/s</td></tr><tr><td>Yerning Quyosh atrofida harakati</td><td>30 km/s</td></tr>
      <tr><td>Quyoshning Galaktika atrofida harakati</td><td>≈ 230 km/s</td></tr><tr><td>Yorug'lik</td><td>300 000 km/s</td></tr></table>
     <p>Koinotda tinch turgan narsaning o'zi yo'q: atomlar tebranadi, sayyoralar aylanadi, yulduzlar galaktika bo'ylab suzadi.</p>`},
   {lbl:"3 · Chuqurroq", h:"Formula, masala va olimlar", deep:true, html:`
     <p>Tekis harakatda tezlik shunday hisoblanadi:</p>
     <div class="formula">v = s / t</div>
     <p>Bu yerda v — tezlik, s — bosib o'tilgan yo'l, t — shu yo'lga ketgan vaqt.</p>
     <p><b>Masala.</b> Toshkentdan Samarqandgacha taxminan 300 km. Mashina bu yo'lni 4 soatda bosib o'tdi. Uning o'rtacha tezligi qancha? <b>Yechim:</b> v = 300 km ÷ 4 soat = 75 km/soat.</p>
     <p><b>Yerning bir yillik yo'li.</b> Yer Quyosh atrofida radiusi taxminan 150 million km bo'lgan aylana bo'ylab harakatlanadi. Bu aylananing uzunligi 2πr ≈ 940 million km. Yer bu yo'lni har yili bosib o'tadi va bir kun ham kechikmaydi.</p>
     <ul>
      <li><b>Ahmad al-Farg'oniy (IX asr)</b> «Astronomiya asoslari» kitobida Quyosh, Oy va sayyoralarning harakatini tushuntirgan. Bu kitob lotin tiliga tarjima qilinib, Yevropada asrlar davomida darslik bo'lgan.</li>
      <li><b>Abu Rayhon Beruniy</b> Yerning o'z o'qi atrofida aylanishi masalasini ilmiy jihatdan muhokama qilgan.</li>
     </ul>`},
   {lbl:"4 · Tafakkur", h:"Harakat bor, ammo tartib buzilmaydi", html:`
     <p>Katta shaharning chorrahasini tasavvur qiling. Minglab mashinalar harakatlanmoqda, lekin svetofor yoki militsioner bo'lmasa, bir necha daqiqada avariya bo'ladi.</p>
     <p>Koinotda esa milliardlab yulduzlar, sayyoralar va yo'ldoshlar ulkan tezlikda harakat qilmoqda. Shunga qaramay:</p>
     <ul>
      <li>Quyosh har kuni o'z vaqtida chiqadi. Hatto quyosh tutilishini ham yuzlab yil oldindan, daqiqasigacha hisoblash mumkin.</li>
      <li>Oy oy sayin bir xil manzillardan o'tadi.</li>
      <li>Yer milliardlab yillardan beri o'z yo'lidan chiqmagan.</li>
     </ul>
     <p>Harakat o'z-o'zidan tartibni keltirib chiqarmaydi, aksincha, tartibni buzishga moyil bo'ladi. Demak, bu harakatlarni har lahzada tutib, boshqarib turgan Zot bor.</p>
     <p>Risola-i Nur koinotni har lahza yangilanib turadigan ulkan bir zavodga o'xshatadi. Unda har bir g'ildirak o'z o'rnida aylanadi, bittasi ham boshqasiga xalaqit bermaydi. Bunday zavod bir lahza ham Boshqaruvchisiz qola olmaydi.</p>`},
   {lbl:"5 · Allohning ismi", h:"Al-Qayyum", html:`
     <div class="name"><div class="arn">القَيُّومُ</div><div class="uzn">Al-Qayyum</div><div class="mn">Hamma narsani tutib, boshqarib turuvchi</div></div>
     <p>Al-Qayyum — O'zi hech narsaga muhtoj bo'lmagan holda, butun mavjudotni har lahzada tutib, boshqarib turuvchi Zot.</p>
     <ul>
      <li>Yer bir soniya ham to'xtamaydi, chunki uni boshqarib turgan Zot hech qachon charchamaydi va uxlamaydi.</li>
      <li>Sayyoralar orbitada bir lahza ham «qarovsiz» qolmaydi.</li>
      <li>Biz soatiga minglab kilometr tezlikda uchyapmiz, lekin bu harakat bizga beshikdek tinch tuyuladi. Bu — Al-Qayyumning rahmati.</li>
     </ul>`},
   {lbl:"6 · Oyat va hadis", h:"Yosin, 38–40 · Oyatul Kursi", html:`
     <p class="ar">وَالشَّمْسُ تَجْرِي لِمُسْتَقَرٍّ لَّهَا ۚ ذَٰلِكَ تَقْدِيرُ الْعَزِيزِ الْعَلِيمِ ﴿٣٨﴾ وَالْقَمَرَ قَدَّرْنَاهُ مَنَازِلَ حَتَّىٰ عَادَ كَالْعُرْجُونِ الْقَدِيمِ ﴿٣٩﴾ لَا الشَّمْسُ يَنبَغِي لَهَا أَن تُدْرِكَ الْقَمَرَ وَلَا اللَّيْلُ سَابِقُ النَّهَارِ ۚ وَكُلٌّ فِي فَلَكٍ يَسْبَحُونَ ﴿٤٠﴾</p>
     <p><b>Ma'nosi (qisqacha):</b> Quyosh o'z qarorgohi tomon oqib boradi. Bu — Aziz va Alim Zotning o'lchovidir. Oyga ham manzillar belgiladik, oxiri u eski xurmo shoxidek ingichka bo'lib qoladi. Quyosh Oyga yetib ololmaydi, kecha ham kunduzdan o'zib ketmaydi. Ularning har biri o'z falakida suzib yuradi.</p>
     <p class="note">«O'z qarorgohi tomon oqib boradi» iborasini mufassirlar turlicha izohlagan. Bu yerda oyat kashfiyotga «bashorat» sifatida emas, harakatdagi tartibni tafakkur qilishga chaqiriq sifatida keltirilyapti.</p>
     <p class="ar">اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ</p>
     <p><b>Ma'nosi (qisqacha):</b> Alloh — Undan o'zga iloh yo'q. U Tirik va hamma narsani tutib turuvchi. Uni na mudroq, na uyqu tutadi. <span class="src">— Baqara, 255</span></p>
     ${HR}
     <p><b>Hadis.</b> Rasululloh sollallohu alayhi vasallam Ubay ibn Ka'bdan Allohning Kitobidagi eng ulug' oyat qaysi ekanini so'radilar. U «Allohu laa ilaaha illaa huval Hayyul Qayyum» deb javob berganida, Payg'ambarimiz uning ko'ksiga urib: «Ilm senga muborak bo'lsin, ey Abul Munzir!» dedilar.</p>
     <p class="src">Muslim, 810-hadis</p>`}
  ],
  quiz:[
   {q:"Harakat nima?", o:["Jismning og'irligi","Jismning vaqt o'tishi bilan joyini o'zgartirishi","Jismning rangi","Jismning hajmi"], a:1},
   {q:"Avtobusda o'tirgan yo'lovchi kimga nisbatan tinch turibdi?", o:["Bekatdagi odamga","Daraxtlarga","Yonidagi yo'lovchiga","Quyoshga"], a:2},
   {q:"Yer Quyosh atrofida qanday tezlikda harakatlanadi?", o:["30 km/soat","300 m/s","30 km/s","Yer harakatlanmaydi"], a:2},
   {q:"Mashina 300 km yo'lni 4 soatda bosib o'tdi. O'rtacha tezligi qancha?", o:["60 km/soat","75 km/soat","1200 km/soat","304 km/soat"], a:1},
   {q:"«Har biri o'z falakida suzib yuradi» qaysi oyatda?", o:["Yosin, 40","Qamar, 49","Baqara, 255","Oli Imron, 190"], a:0}
  ],
  think:"Siz har soniyada 30 km yo'l bosyapsiz, lekin choyingiz piyoladan to'kilmaydi. Nima uchun buni sezmaymiz va bu qanday rahmat? 3–4 gap yozing."
 },

 4: {
  title:"Inersiya",
  parts:[
   {lbl:"1 · Savol", h:"Nega oldinga silkinamiz?", html:`
     <p>Avtobus keskin tormoz bersa, yo'lovchilar oldinga silkinib ketadi. Avtobus birdan yursa, aksincha, orqaga tashlanadilar. Hech kim ularni itarmadi-ku!</p>
     <p class="big-q">Jism o'z-o'zidan to'xtay oladimi yoki o'z-o'zidan yura oladimi?</p>`},
   {lbl:"2 · Ilm", h:"Nyutonning birinchi qonuni", html:`
     <p><b>Inersiya</b> — jismning o'z holatini saqlashga intilishi. Tinch turgan jism tinch turaveradi, harakatdagi jism esa harakatini davom ettiradi.</p>
     <p>Isaak Nyuton buni birinchi qonun qilib yozgan: <b>jismga kuch ta'sir qilmasa, u tinch turaveradi yoki to'g'ri chiziq bo'ylab bir xil tezlikda harakatini davom ettiradi.</b></p>
     <ul>
      <li>Avtobus to'xtaganda tanamiz oldinga harakatini davom ettirmoqchi bo'ladi, shuning uchun silkinamiz. Xavfsizlik kamari aynan shundan saqlaydi.</li>
      <li>Dasturxonni tez tortsangiz, ustidagi idishlar o'rnida qoladi.</li>
      <li>«Voyajer-1» zondi 1977-yilda uchirilgan. U hozir ham dvigatelsiz, sekundiga taxminan 17 km tezlikda uchib bormoqda, chunki koinotda uni to'xtatadigan narsa deyarli yo'q.</li>
     </ul>
     <p>Jismning massasi qancha katta bo'lsa, inersiyasi ham shuncha katta bo'ladi. Shuning uchun yuk mashinasini to'xtatish yengil mashinadan ancha qiyin.</p>`},
   {lbl:"3 · Chuqurroq", h:"Galiley, Nyuton va Ibn Sino", deep:true, html:`
     <p>Qadimda ko'pchilik «harakatni davom ettirish uchun doim kuch kerak» deb o'ylagan. Chunki Yerda har qanday harakat oxiri to'xtaydi.</p>
     <p>Aslida jismni ishqalanish va havo qarshiligi to'xtatadi. Galiley qiya tekisliklarda tajriba qilib, ishqalanish qancha kam bo'lsa, shar shuncha uzoqqa dumalashini ko'rsatdi. Nyuton bu fikrni umumiy qonunga aylantirdi.</p>
     <p><b>Ibn Sino</b> «Kitob ash-Shifo» asarida «mayl» haqida yozgan. Uning fikricha, otilgan jismga berilgan mayl tashqi to'siq bo'lmasa saqlanib qoladi va bo'shliqda harakat to'xtamay davom etardi. Bu fikr inersiya tushunchasining ilk qadamlaridan biri hisoblanadi.</p>`},
   {lbl:"4 · Tafakkur", h:"Modda o'zini o'zi o'zgartira olmaydi", html:`
     <p>Inersiya qonuni bizga juda muhim haqiqatni aytadi: <b>modda o'z holatini o'zi o'zgartira olmaydi.</b> Tosh o'zi yura boshlamaydi, harakatdagi koptok o'zi burilmaydi.</p>
     <p>Unda koinotdagi cheksiz o'zgarishlarni nima keltirib chiqarmoqda? Urug' unadi, bulut yog'adi, yulduzlar tug'iladi. Agar modda o'zi hech narsani o'zgartira olmasa, bu o'zgarishlarning sababi moddaning tashqarisida bo'lishi kerak.</p>
     <p>Inersiyaning hikmati ham bor. Yer «yoqilg'isiz» aylanaveradi, chunki uning harakati saqlanadi. Agar inersiya bo'lmaganida, sayyoralar bir lahzada to'xtab qolardi. Hikmat egasi harakatni saqlash qonunini qo'yib, butun koinotni tejamkor va barqaror qildi.</p>`},
   {lbl:"5 · Allohning ismi", h:"Al-Hakim", html:`
     <div class="name"><div class="arn">الحَكِيمُ</div><div class="uzn">Al-Hakim</div><div class="mn">Hikmat egasi</div></div>
     <p>Al-Hakim — har bir ishni o'z o'rnida, eng to'g'ri maqsad bilan qiluvchi Zot.</p>
     <ul>
      <li>Inersiya sayyoralarni harakatda saqlaydi, bu ularning orbitasini barqaror qiladi.</li>
      <li>Shu qonun tufayli tanamiz avtobusda silkinadi. Bu bizni ehtiyot bo'lishga va kamar taqishga o'rgatadi.</li>
      <li>Har bir qonun bir emas, minglab foydalarni o'z ichiga oladi. Hikmatning belgisi ham shu.</li>
     </ul>`},
   {lbl:"6 · Oyat", h:"Fotir, 41", html:`
     <p class="ar">إِنَّ اللَّهَ يُمْسِكُ السَّمَاوَاتِ وَالْأَرْضَ أَن تَزُولَا ۚ وَلَئِن زَالَتَا إِنْ أَمْسَكَهُمَا مِنْ أَحَدٍ مِّن بَعْدِهِ ۚ إِنَّهُ كَانَ حَلِيمًا غَفُورًا</p>
     <p><b>Ma'nosi (qisqacha):</b> Albatta, Alloh osmonlar va yerni zavol topishidan ushlab turadi. Agar ular zavol topsa, Undan keyin ularni hech kim ushlab tura olmaydi. U Halim va Mag'firatli Zotdir.</p>
     <p>Fizikada «inersiya» deb atalgan narsa — osmonlar va yerni o'z yo'lida ushlab turgan ilohiy qonunning bir ko'rinishi.</p>`}
  ],
  quiz:[
   {q:"Inersiya nima?", o:["Jismning o'z holatini saqlashga intilishi","Jismning og'irligi","Ishqalanish kuchi","Jismning rangi"], a:0},
   {q:"Avtobus keskin to'xtaganda yo'lovchilar qaysi tomonga silkinadi?", o:["Orqaga","Oldinga","Yuqoriga","Hech qayoqqa"], a:1},
   {q:"Qaysi jismning inersiyasi katta?", o:["Velosiped","Yengil mashina","Yuk mashinasi","Hammasi bir xil"], a:2},
   {q:"«Voyajer-1» nega dvigatelsiz uchishda davom etyapti?", o:["Unda shamol bor","Koinotda uni to'xtatadigan kuch deyarli yo'q","U Quyoshga tortilyapti","U to'xtab qolgan"], a:1},
   {q:"«Mayl» haqida yozgan olim kim?", o:["Ibn Sino","Al-Farg'oniy","Ulug'bek","Al-Xorazmiy"], a:0}
  ],
  think:"Agar modda o'z holatini o'zi o'zgartira olmasa, bahorda daraxtlarning gullashini qanday tushuntirasiz? 3–4 gap yozing."
 },

 5: {
  title:"Kuch va tezlanish",
  parts:[
   {lbl:"1 · Savol", h:"Bo'sh arava va to'la arava", html:`
     <p>Bozorda bo'sh aravani bir qo'l bilan oson itarasiz. Unga qop-qop kartoshka ortilsa, ikki qo'llab zo'rg'a qo'zg'atasiz.</p>
     <p class="big-q">Kuch, massa va harakat o'rtasida qanday aniq bog'lanish bor?</p>`},
   {lbl:"2 · Ilm", h:"Nyutonning ikkinchi qonuni", html:`
     <p><b>Kuch</b> — jismning harakatini o'zgartiradigan ta'sir: uni yurgizadi, to'xtatadi yoki yo'nalishini buradi. Kuch <b>nyuton (N)</b> bilan o'lchanadi. 1 N taxminan 100 grammlik narsaning og'irligiga teng.</p>
     <p><b>Tezlanish</b> — tezlikning qanchalik tez o'zgarishi. Mashina 0 dan 100 km/soatgacha 5 soniyada yetsa, uning tezlanishi katta bo'ladi.</p>
     <p>Nyutonning ikkinchi qonuni: <b>kuch qancha katta bo'lsa, tezlanish shuncha katta. Massa qancha katta bo'lsa, tezlanish shuncha kichik.</b></p>
     <div class="formula">F = m · a</div>
     <p>To'la aravaning massasi katta, shuning uchun bir xil kuch bilan itarganda u sekinroq tezlashadi.</p>`},
   {lbl:"3 · Chuqurroq", h:"Masala va tabiatning to'rt kuchi", deep:true, html:`
     <p><b>Masala.</b> Massasi 1000 kg bo'lgan mashinaga 2000 N kuch ta'sir qilmoqda. Tezlanishi qancha? <b>Yechim:</b> a = F ÷ m = 2000 ÷ 1000 = 2 m/s². Ya'ni mashinaning tezligi har soniyada 2 m/s ga oshadi.</p>
     <p>Kuchning nafaqat kattaligi, balki <b>yo'nalishi</b> ham bor. Ikki kishi arqonni qarama-qarshi tomonga bir xil kuch bilan tortsa, arqon joyidan siljimaydi.</p>
     <p>Olimlar butun koinotdagi kuchlarni to'rtta asosiy kuchga keltirgan:</p>
     <table class="tbl"><tr><th>Kuch</th><th>Vazifasi</th></tr>
      <tr><td>Tortishish</td><td>Sayyoralar va yulduzlarni ushlab turadi</td></tr>
      <tr><td>Elektromagnit</td><td>Atomlarni, yorug'likni, elektrni boshqaradi</td></tr>
      <tr><td>Kuchli yadro kuchi</td><td>Atom yadrosini bir butun qilib turadi</td></tr>
      <tr><td>Kuchsiz yadro kuchi</td><td>Ba'zi yadro o'zgarishlarini boshqaradi, Quyoshning yonishida ishtirok etadi</td></tr></table>`},
   {lbl:"4 · Tafakkur", h:"Kuchning Manbai", html:`
     <p>Inson eng kuchli bo'lganda ham bir necha yuz kilogramm yukni ko'tara oladi. Quyosh esa 3,8 × 10²⁶ vatt quvvat bilan nur sochadi. U bir soniyada chiqaradigan energiya butun insoniyat bir yilda ishlatadigan energiyadan yuz minglab marta ko'p.</p>
     <p>Kuchli yadro kuchi bo'lmaganida, birorta atom yadrosi bir butun bo'lib turolmasdi. Tortishish kuchi bo'lmaganida, sayyoralar tarqalib ketardi.</p>
     <p>Bu kuchlarning hech biri o'zi tug'ilmagan va o'z kattaligini o'zi tanlamagan. Kuch — qudratning ko'rinishi. Koinotdagi cheksiz kuchlar cheksiz Qudrat egasini ko'rsatadi.</p>
     <p>Shuning uchun mo'min «Laa havla va laa quvvata illaa billah» deydi: kuch ham, quvvat ham faqat Alloh bilan.</p>`},
   {lbl:"5 · Allohning ismi", h:"Al-Qaviy", html:`
     <div class="name"><div class="arn">القَوِيُّ</div><div class="uzn">Al-Qaviy</div><div class="mn">Kuchli</div></div>
     <p>Al-Qaviy — kuchi to'liq, hech qachon zaiflashmaydigan va charchamaydigan Zot.</p>
     <ul>
      <li>Insonning kuchi ovqat bilan keladi va charchoq bilan ketadi.</li>
      <li>Al-Qaviyning kuchi uchun katta va kichik farqsiz: galaktikani ushlab turish ham, atomni ushlab turish ham Unga bir xil oson.</li>
     </ul>`},
   {lbl:"6 · Oyat va hadis", h:"Zoriyot, 58", html:`
     <p class="ar">إِنَّ اللَّهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ</p>
     <p><b>Ma'nosi (qisqacha):</b> Albatta, Allohning O'zi rizq beruvchi, quvvat egasi va mustahkamdir.</p>
     ${HR}
     <p class="ar">الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ، وَفِي كُلٍّ خَيْرٌ</p>
     <p><b>Hadis.</b> «Kuchli mo'min Allohga zaif mo'mindan yaxshiroq va suyukliroqdir. Ikkalasida ham yaxshilik bor.»</p>
     <p class="src">Abu Hurayra roziyallohu anhudan · Muslim, 2664-hadis</p>
     <p>Kuch Allohdan keladigan ne'mat. Uni yaxshilikka sarflash — shukrning bir ko'rinishi.</p>`}
  ],
  quiz:[
   {q:"Kuch qaysi birlikda o'lchanadi?", o:["Kilogramm","Nyuton","Metr","Vatt"], a:1},
   {q:"Nyutonning ikkinchi qonuni formulasi qaysi?", o:["v = s / t","F = m · a","E = m · g · h","p = F / S"], a:1},
   {q:"1000 kg mashinaga 2000 N kuch ta'sir qilsa, tezlanishi qancha?", o:["0,5 m/s²","2 m/s²","20 m/s²","2000 m/s²"], a:1},
   {q:"Atom yadrosini bir butun qilib turadigan kuch qaysi?", o:["Tortishish","Ishqalanish","Kuchli yadro kuchi","Elastiklik"], a:2},
   {q:"«Allohning O'zi rizq beruvchi, quvvat egasi va mustahkamdir» qaysi oyatda?", o:["Zoriyot, 58","Yosin, 40","Ra'd, 2","Mulk, 15"], a:0}
  ],
  think:"Bugun qaysi ishlarda kuch sarfladingiz? Bu kuch sizga qayerdan keldi? Zanjirni orqaga qarab yozib ko'ring: kuch → ovqat → ... 3–4 gap."
 },

 6: {
  title:"Ta'sir va aks ta'sir",
  parts:[
   {lbl:"1 · Savol", h:"Qayiqdan sakrash", html:`
     <p>Kichik qayiqdan qirg'oqqa sakrasangiz, qayiq orqaga suzib ketadi. Miltiqdan o'q uzilganda miltiq yelkaga «tepadi».</p>
     <p class="big-q">Nega har bir itarishga javob qaytadi?</p>`},
   {lbl:"2 · Ilm", h:"Nyutonning uchinchi qonuni", html:`
     <p>Nyutonning uchinchi qonuni: <b>bir jism ikkinchisiga kuch bilan ta'sir qilsa, ikkinchisi ham birinchisiga xuddi shunday kattalikdagi, lekin qarama-qarshi yo'nalgan kuch bilan ta'sir qiladi.</b></p>
     <ul>
      <li><b>Yurish.</b> Oyog'imiz yerni orqaga itaradi, yer esa bizni oldinga itaradi.</li>
      <li><b>Suzish.</b> Qo'llarimiz suvni orqaga suradi, suv bizni oldinga suradi.</li>
      <li><b>Qush.</b> Qanotlar havoni pastga itaradi, havo qushni yuqoriga ko'taradi.</li>
      <li><b>Raketa.</b> Raketa gazni orqaga otadi, gaz raketani oldinga itaradi.</li>
     </ul>
     <p>Kuchlar doim juft bo'lib keladi. Yolg'iz kuch tabiatda uchramaydi.</p>`},
   {lbl:"3 · Chuqurroq", h:"Nega kuchlar bir-birini yo'qotmaydi?", deep:true, html:`
     <div class="formula">F₁₂ = − F₂₁</div>
     <p>Ta'sir va aks ta'sir kuchlari kattaligi bo'yicha teng, lekin ular <b>har xil jismlarga</b> qo'yilgan. Shuning uchun ular bir-birini yo'qotmaydi. Qayiq va siz bir xil kuch olasiz, lekin qayiqning massasi kichikroq bo'lsa, u tezroq harakatlanadi (F = m·a).</p>
     <p><b>Raketa havosiz koinotda qanday uchadi?</b> Unga havoga tayanish kerak emas. U o'zidan chiqarayotgan gazga tayanadi. Shuning uchun raketa koinotda ham tezlasha oladi.</p>
     <p>Bu qonundan yana bir muhim qonun kelib chiqadi: yopiq tizimda <b>impuls</b> (p = m·v) saqlanadi.</p>`},
   {lbl:"4 · Tafakkur", h:"Juftlik va muvozanat", html:`
     <p>Olamga qarasangiz, hamma narsa juft-juft yaratilganini ko'rasiz: musbat va manfiy zaryad, magnitning shimoliy va janubiy qutbi, ta'sir va aks ta'sir, kecha va kunduz.</p>
     <p>Bu juftlik olamda muvozanatni saqlaydi. Agar kuchlar juft bo'lmaganida, har bir itarish dunyoni muvozanatdan chiqarib yuborardi.</p>
     <p>Bu qonun ma'naviy hayotimizga ham bir misol bo'la oladi. Fizikada har bir ta'sirga javob qaytgani kabi, Qur'on ham har bir amalning, hatto zarra miqdoridagisining ham, javobi borligini aytadi. Albatta, bu fizikaviy dalil emas, tafakkur uchun misol, xolos.</p>`},
   {lbl:"5 · Allohning ismi", h:"Al-Adl", html:`
     <div class="name"><div class="arn">العَدْلُ</div><div class="uzn">Al-Adl</div><div class="mn">Odil</div></div>
     <p>Al-Adl — har bir narsani o'z o'rniga qo'yuvchi, hech kimga zarracha zulm qilmaydigan Zot.</p>
     <ul>
      <li>Fizikada kuchlar hech qachon «adolatsiz» bo'lmaydi: ta'sir qancha bo'lsa, aks ta'sir ham shuncha.</li>
      <li>Bu aniq muvozanat butun koinotda bir xil ishlaydi. Bu Al-Adlning qo'ygan o'lchovidir.</li>
     </ul>`},
   {lbl:"6 · Oyat va hadis", h:"Zoriyot, 49 · Zalzala, 7–8", html:`
     <p class="ar">وَمِن كُلِّ شَيْءٍ خَلَقْنَا زَوْجَيْنِ لَعَلَّكُمْ تَذَكَّرُونَ</p>
     <p><b>Ma'nosi (qisqacha):</b> Har bir narsadan juft yaratdik, shoyad eslasangiz. <span class="src">— Zoriyot, 49</span></p>
     <p class="ar">فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ ﴿٧﴾ وَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ ﴿٨﴾</p>
     <p><b>Ma'nosi (qisqacha):</b> Kim zarra miqdorida yaxshilik qilsa, uni ko'radi. Kim zarra miqdorida yomonlik qilsa, uni ham ko'radi. <span class="src">— Zalzala, 7–8</span></p>
     ${HR}
     <p class="ar">الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ يَشُدُّ بَعْضُهُ بَعْضًا</p>
     <p><b>Hadis.</b> «Mo'min mo'min uchun binoga o'xshaydi, uning bir qismi boshqa qismini mustahkamlab turadi.»</p>
     <p class="src">Abu Muso roziyallohu anhudan · Buxoriy 481, Muslim 2585</p>
     <p>Binoda har bir g'isht qo'shnisiga tayanadi va uni ushlab turadi: kuchlar juft bo'lib, bir-birini mustahkamlaydi.</p>`}
  ],
  quiz:[
   {q:"Nyutonning uchinchi qonuni nima haqida?", o:["Inersiya","Ta'sir va aks ta'sir","Tortishish","Ishqalanish"], a:1},
   {q:"Biz yurganimizda oyog'imiz yerni qaysi tomonga itaradi?", o:["Oldinga","Orqaga","Yuqoriga","Hech qayoqqa"], a:1},
   {q:"Raketa havosiz koinotda nimaga tayanib uchadi?", o:["Havoga","Yulduzlarga","O'zidan chiqarayotgan gazga","Uchmaydi"], a:2},
   {q:"Nega ta'sir va aks ta'sir kuchlari bir-birini yo'qotmaydi?", o:["Ular har xil jismlarga qo'yilgan","Ular har xil kattalikda","Ular bir yo'nalishda","Ular yo'qotadi"], a:0},
   {q:"«Har bir narsadan juft yaratdik» qaysi oyatda?", o:["Zoriyot, 49","Qamar, 49","Fotir, 41","Yosin, 38"], a:0}
  ],
  think:"Atrofingizdagi uchta «juftlik»ni toping (fizikada yoki hayotda). Ular qanday muvozanat yaratadi? 3–4 gap yozing."
 },

 7: {
  title:"Tortishish",
  parts:[
   {lbl:"1 · Savol", h:"Nega Oy qulab tushmaydi?", html:`
     <p>Qo'lingizdagi olmani qo'yib yuborsangiz, u yerga tushadi. Oy ham Yerga tortiladi. Lekin u milliardlab yillardan beri osmonda turibdi.</p>
     <p class="big-q">Oyni osmonda ko'rinmas ip bilan kim ushlab turibdi?</p>`},
   {lbl:"2 · Ilm", h:"Butun olam tortishish qonuni", html:`
     <p>Nyuton kashf etgan qonun: <b>koinotdagi har qanday ikki jism bir-birini tortadi.</b> Massasi katta bo'lsa, tortish kuchliroq. Masofa uzoqlashsa, tortish kuchsizlanadi.</p>
     <ul>
      <li>Bizning <b>og'irligimiz</b> — Yerning bizni tortish kuchi.</li>
      <li>Oy aslida doim Yerga «tushib» turibdi. Lekin u yon tomonga sekundiga taxminan 1 km tezlikda harakatlanadi. Shuning uchun u Yerga yetib kelmaydi, uni aylanib o'tadi.</li>
      <li>Dengizlardagi suv ko'tarilishi va pasayishini (qalqish) Oy va Quyoshning tortishi keltirib chiqaradi.</li>
      <li>Tortishish chang va gazni yig'ib, yulduz va sayyoralarni hosil qiladi.</li>
     </ul>`},
   {lbl:"3 · Chuqurroq", h:"Formula va Al-Xoziniy", deep:true, html:`
     <div class="formula">F = G · m₁ · m₂ / r²</div>
     <p>Bu yerda G — tortishish doimiysi (2-darsda ko'rgan edik), m₁ va m₂ — jismlarning massasi, r — ular orasidagi masofa. Masofa 2 marta oshsa, kuch 4 marta kamayadi.</p>
     <p>Yer yuzasida erkin tushish tezlanishi 9,8 m/s². Oyda u 1,6 m/s², ya'ni taxminan olti barobar kam. Shuning uchun Oyda odam 6 barobar yengil bo'ladi.</p>
     <p><b>Al-Xoziniy</b> «Hikmat tarozisi» kitobida jismning og'irligi uning Yer markazidan qancha uzoqligiga qarab o'zgaradi, degan fikrni yozgan. Bu tortishish haqidagi muhim ilk fikrlardan biri edi.</p>`},
   {lbl:"4 · Tafakkur", h:"Ustunsiz osmon", html:`
     <p>Katta binoni ko'tarish uchun ustunlar, temir-beton kerak. Osmonda esa milliardlab ulkan jismlar ko'rinadigan birorta ustunsiz turibdi.</p>
     <p>Ularni ushlab turgan narsa — ko'rinmas tortishish kuchi. Lekin u ham faqat bir vosita. Tortishish o'z kuchini, o'z formulasini o'zi tanlamagan. Agar u biroz kuchliroq bo'lganida, yulduzlar tez yonib tugardi. Biroz kuchsizroq bo'lganida, yulduzlar umuman hosil bo'lmasdi.</p>
     <p>Tortishish chang zarralarini jamlab, yulduz va sayyoralar yasaydi, ularni bir-birlariga bog'lab, oilalarga — tizim va galaktikalarga birlashtiradi. Bu — Jamlovchi Zotning ishi.</p>`},
   {lbl:"5 · Allohning ismi", h:"Al-Jome'", html:`
     <div class="name"><div class="arn">الجَامِعُ</div><div class="uzn">Al-Jome'</div><div class="mn">Jamlovchi</div></div>
     <p>Al-Jome' — tarqoq narsalarni jamlovchi, hamma narsani bir joyga to'plashga qodir Zot.</p>
     <ul>
      <li>Tortishish orqali chang bulutlari yulduzlarga, yulduzlar galaktikalarga jamlanadi.</li>
      <li>Qiyomat kuni barcha insonlarni bir joyga jamlash ham Unga oson.</li>
     </ul>`},
   {lbl:"6 · Oyat", h:"Ra'd, 2", html:`
     <p class="ar">اللَّهُ الَّذِي رَفَعَ السَّمَاوَاتِ بِغَيْرِ عَمَدٍ تَرَوْنَهَا ۖ ثُمَّ اسْتَوَىٰ عَلَى الْعَرْشِ ۖ وَسَخَّرَ الشَّمْسَ وَالْقَمَرَ ۖ كُلٌّ يَجْرِي لِأَجَلٍ مُّسَمًّى</p>
     <p><b>Ma'nosi (qisqacha):</b> Alloh osmonlarni siz ko'radigan ustunlarsiz ko'tarib qo'ydi. So'ng Arshga istivo qildi. Quyosh va Oyni bo'ysundirdi. Ularning har biri belgilangan muddatgacha oqib boradi.</p>
     <p class="note">«Ko'radigan ustunlarsiz» iborasini ba'zi mufassirlar «ustunlar bor, lekin siz ularni ko'rmaysiz» ma'nosida ham izohlagan. Bu yerda u tortishish haqida tafakkur uchun keltirilyapti.</p>`}
  ],
  quiz:[
   {q:"Butun olam tortishish qonunini kim kashf etgan?", o:["Galiley","Nyuton","Eynshteyn","Arximed"], a:1},
   {q:"Ikki jism orasidagi masofa 2 marta oshsa, tortishish kuchi qanday o'zgaradi?", o:["2 marta oshadi","2 marta kamayadi","4 marta kamayadi","O'zgarmaydi"], a:2},
   {q:"Nega Oy Yerga qulab tushmaydi?", o:["Uni hech narsa tortmaydi","U yon tomonga tez harakatlanib, Yerni aylanib o'tadi","U juda yengil","Uni Quyosh ushlab turibdi"], a:1},
   {q:"Oyda odam Yerdagiga nisbatan necha barobar yengil?", o:["2","6","10","100"], a:1},
   {q:"«Osmonlarni ko'radigan ustunlarsiz ko'tardi» qaysi oyatda?", o:["Ra'd, 2","Fotir, 41","Mulk, 15","Zoriyot, 47"], a:0}
  ],
  think:"Agar tortishish bir kunga yo'qolsa, sizning xonangizda nima bo'lardi? Shundan kelib chiqib, bu kuchning qanday ne'mat ekanini 3–4 gapda yozing."
 },

 8: {
  title:"Ishqalanish",
  parts:[
   {lbl:"1 · Savol", h:"Muz ustida yurish", html:`
     <p>Qishda muz ustida yurish qanchalik qiyin! Oyog'ingiz sirpanib ketadi, mashinalar to'xtay olmaydi.</p>
     <p class="big-q">Agar ishqalanish butunlay yo'qolsa, dunyo qanday bo'lardi?</p>`},
   {lbl:"2 · Ilm", h:"Ishqalanish kuchi", html:`
     <p><b>Ishqalanish</b> — bir-biriga tegib turgan sirtlar orasida harakatga qarshilik qiladigan kuch. Hatto silliq ko'ringan sirt ham mikroskop ostida g'adir-budir bo'ladi.</p>
     <p>Ishqalanishning turlari: sirpanish ishqalanishi, dumalash ishqalanishi (u ancha kichik, shuning uchun g'ildirak ixtiro qilingan) va tinchlikdagi ishqalanish.</p>
     <p><b>Foydasi:</b> yurish, mashinaning tormoz berishi, qo'lda narsa ushlash, mix va burama, tugun va arqon, hatto qalam bilan yozish ham ishqalanish tufayli bo'ladi.</p>
     <p><b>Zarari:</b> detallar yeyiladi, energiya issiqlikka aylanib isrof bo'ladi. Shuning uchun dvigatellar moylanadi.</p>`},
   {lbl:"3 · Chuqurroq", h:"Ishqalanish koeffitsienti va tormoz yo'li", deep:true, html:`
     <div class="formula">F = μ · N</div>
     <p>Bu yerda μ (myu) — ishqalanish koeffitsienti, N — sirtga bosim kuchi. Taxminiy qiymatlar:</p>
     <table class="tbl"><tr><th>Sirtlar</th><th>μ (taxminan)</th></tr>
      <tr><td>Shina — quruq asfalt</td><td>0,7</td></tr><tr><td>Shina — ho'l asfalt</td><td>0,4</td></tr>
      <tr><td>Shina — qor</td><td>0,2</td></tr><tr><td>Shina — muz</td><td>0,1</td></tr></table>
     <p>Mashinaning tormoz yo'li: d = v² / (2·μ·g). Tezlik 2 marta oshsa, tormoz yo'li 4 marta uzayadi. Muzda esa tormoz yo'li quruq yo'lga nisbatan taxminan 7 barobar uzun bo'ladi. Shuning uchun qishda sekin yurish kerak.</p>`},
   {lbl:"4 · Tafakkur", h:"Ko'rinmas, nozik ne'mat", html:`
     <p>Ishqalanishni hech kim sezmaydi, unga hech kim shukr qilmaydi. Lekin u bir lahza yo'qolsa: kiyimlarimizdagi iplar yechilib ketardi, qo'limizdagi qoshiq tushib ketardi, birorta qadam tashlay olmasdik.</p>
     <p>Ishqalanish ham aniq o'lchovda berilgan. Juda katta bo'lsa, hech narsani qimirlatib bo'lmasdi. Juda kichik bo'lsa, hamma narsa sirpanib ketardi. Bizga ham yurishga, ham to'xtashga imkon beradigan nozik o'rtacha miqdor tanlangan.</p>
     <p>Mana shunday ko'rinmas, nozik va hisobsiz ne'matlarni beruvchi Zot — Al-Latif.</p>`},
   {lbl:"5 · Allohning ismi", h:"Al-Latif", html:`
     <div class="name"><div class="arn">اللَّطِيفُ</div><div class="uzn">Al-Latif</div><div class="mn">Lutfli, nozik ishlarni biluvchi</div></div>
     <p>Al-Latif — eng nozik ishlarni biluvchi va bandalariga ular sezmaydigan yo'llar bilan lutf ko'rsatuvchi Zot.</p>
     <ul>
      <li>Biz ishqalanishni ko'rmaymiz, ammo u har bir qadamimizda xizmat qiladi.</li>
      <li>Yerni biz uchun «bo'ysunuvchi» qilib qo'ygan ham Uning lutfi.</li>
     </ul>`},
   {lbl:"6 · Oyat", h:"Mulk, 15 · Sho'ro, 19", html:`
     <p class="ar">هُوَ الَّذِي جَعَلَ لَكُمُ الْأَرْضَ ذَلُولًا فَامْشُوا فِي مَنَاكِبِهَا وَكُلُوا مِن رِّزْقِهِ ۖ وَإِلَيْهِ النُّشُورُ</p>
     <p><b>Ma'nosi (qisqacha):</b> U sizlar uchun yerni bo'ysunuvchi qilib qo'ygan Zotdir. Bas, uning yelkalarida yuringlar va Uning rizqidan yenglar. Qayta tirilish ham Uning huzuriga. <span class="src">— Mulk, 15</span></p>
     <p class="ar">اللَّهُ لَطِيفٌ بِعِبَادِهِ</p>
     <p><b>Ma'nosi:</b> Alloh bandalariga lutf qiluvchidir. <span class="src">— Sho'ro, 19</span></p>
     <p>Yer ustida bemalol yura olishimiz — ishqalanish kabi ko'plab nozik qonunlarning birgalikdagi natijasi.</p>`}
  ],
  quiz:[
   {q:"Ishqalanish kuchi nimaga qarshilik qiladi?", o:["Issiqlikka","Harakatga","Yorug'likka","Tovushga"], a:1},
   {q:"Qaysi ishqalanish eng kichik?", o:["Sirpanish","Dumalash","Tinchlikdagi","Hammasi teng"], a:1},
   {q:"Tezlik 2 marta oshsa, tormoz yo'li necha marta uzayadi?", o:["2","3","4","O'zgarmaydi"], a:2},
   {q:"Qaysi sirtda shinaning ishqalanishi eng kam?", o:["Quruq asfalt","Ho'l asfalt","Qor","Muz"], a:3},
   {q:"«Yerni sizlar uchun bo'ysunuvchi qilib qo'ydi» qaysi oyatda?", o:["Mulk, 15","Mulk, 19","Ra'd, 2","Yosin, 80"], a:0}
  ],
  think:"Uyingizda ishqalanish yordam beradigan 5 ta narsani toping. Agar ularning birida ishqalanish yo'qolsa, nima bo'lardi? 3–4 gap yozing."
 },

 9: {
  title:"Bosim, suzish va uchish",
  parts:[
   {lbl:"1 · Savol", h:"Mix cho'kadi, kema suzadi", html:`
     <p>Kichkina temir mix suvga tashlansa, darhol cho'kadi. Lekin minglab tonnalik temir kemalar okeanda bemalol suzadi. Yuzlab tonnalik samolyotlar esa havoda uchadi.</p>
     <p class="big-q">Bu og'ir narsalarni suv va havoda nima ushlab turibdi?</p>`},
   {lbl:"2 · Ilm", h:"Bosim va Arximed qonuni", html:`
     <p><b>Bosim</b> — yuzaga ta'sir qiluvchi kuch. Bir xil kuch kichik yuzaga tushsa, bosim katta bo'ladi. Shuning uchun o'tkir pichoq oson kesadi, chang'i esa qorga botmaydi. Bosim <b>paskal (Pa)</b> bilan o'lchanadi.</p>
     <p><b>Havo bosimi.</b> Havo ham og'irlikka ega. Dengiz sathida havo har bir kvadrat santimetrga taxminan 1 kg kuch bilan bosadi. Biz buni sezmaymiz, chunki tanamiz ichidagi bosim uni muvozanatlaydi.</p>
     <p><b>Arximed qonuni.</b> Suyuqlikka botirilgan jismni suyuqlik yuqoriga itaradi. Bu itarish kuchi jism siqib chiqargan suyuqlikning og'irligiga teng. Kemaning ichi bo'sh, shuning uchun u juda ko'p suvni siqib chiqaradi va suzadi.</p>
     <p><b>Uchish.</b> Samolyot qanotining shakli shunday qilinganki, havo uni aylanib o'tayotganda qanot ostidagi bosim ustidagidan katta bo'ladi. Shu farq samolyotni yuqoriga ko'taradi.</p>`},
   {lbl:"3 · Chuqurroq", h:"Formulalar va «Hikmat tarozisi»", deep:true, html:`
     <div class="formula">p = F / S &nbsp;&nbsp;·&nbsp;&nbsp; F<sub>A</sub> = ρ · g · V</div>
     <p>Bu yerda ρ (ro) — suyuqlik zichligi, V — jismning suvga botgan hajmi.</p>
     <p><b>Masala.</b> Hajmi 1 m³ bo'lgan jism chuchuk suvga to'liq botirildi. Uni itaruvchi kuch qancha? <b>Yechim:</b> F = 1000 · 9,8 · 1 = 9800 N. Bu taxminan 1 tonnalik yukning og'irligiga teng.</p>
     <p>Jism zichligi suyuqlik zichligidan kam bo'lsa — suzadi, ko'p bo'lsa — cho'kadi. Muzning zichligi suvnikidan kam, shuning uchun aysberglar suzadi.</p>
     <p><b>Al-Xoziniy</b> «Hikmat tarozisi» asarida moddalarni havoda va suvda tortib, ularning zichligini o'ta aniq aniqlagan. Bu usul aynan Arximed qonuniga asoslangan.</p>`},
   {lbl:"4 · Tafakkur", h:"Qushni havoda kim tutib turibdi?", html:`
     <p>Qushga qarang. Uning suyaklari ichi g'ovak va yengil, patlari esa havoni ushlab qoladigan qilib ajoyib terilgan. Qanotlarining shakli samolyot qanotidan ham mukammalroq.</p>
     <p>Inson samolyot yasashni o'rganish uchun asrlar davomida qushlarni kuzatdi. Qush esa bu bilimni hech kimdan o'rganmagan. Uning tanasi tug'ilganidanoq uchishga moslab yaratilgan.</p>
     <p>Qur'on aytadi: qushlarni havoda Rahmondan boshqa hech kim tutib turmaydi. Fizik qonunlar — bu tutib turishning vositalari. Bu qonunlarni qo'ygan va qushni ularga moslab yaratgan esa Rahmondir.</p>`},
   {lbl:"5 · Allohning ismi", h:"Ar-Rahmon", html:`
     <div class="name"><div class="arn">الرَّحْمٰنُ</div><div class="uzn">Ar-Rahmon</div><div class="mn">O'ta mehribon</div></div>
     <p>Ar-Rahmon — rahmati butun borliqni qamrab olgan Zot.</p>
     <ul>
      <li>Havo bosimi bizni ezib qo'ymaydi, chunki tanamiz unga moslab yaratilgan.</li>
      <li>Suv kemalarni ko'taradi, havo qushlarni tutadi. Bularning har biri — rahmatning ko'rinishi.</li>
     </ul>`},
   {lbl:"6 · Oyat", h:"Mulk, 19 · Sho'ro, 32", html:`
     <p class="ar">أَوَلَمْ يَرَوْا إِلَى الطَّيْرِ فَوْقَهُمْ صَافَّاتٍ وَيَقْبِضْنَ ۚ مَا يُمْسِكُهُنَّ إِلَّا الرَّحْمَٰنُ ۚ إِنَّهُ بِكُلِّ شَيْءٍ بَصِيرٌ</p>
     <p><b>Ma'nosi (qisqacha):</b> Ular ustlaridagi qanot yozib va yig'ib uchayotgan qushlarga qaramaydilarmi? Ularni Rahmondan boshqa hech kim tutib turmaydi. Albatta, U har bir narsani Ko'ruvchidir. <span class="src">— Mulk, 19</span></p>
     <p class="ar">وَمِنْ آيَاتِهِ الْجَوَارِ فِي الْبَحْرِ كَالْأَعْلَامِ</p>
     <p><b>Ma'nosi:</b> Dengizda tog'lardek suzib yurgan kemalar ham Uning oyatlaridandir. <span class="src">— Sho'ro, 32</span></p>`}
  ],
  quiz:[
   {q:"Bosim nima?", o:["Jismning og'irligi","Yuzaga ta'sir qiluvchi kuch","Jismning tezligi","Jismning hajmi"], a:1},
   {q:"Nega o'tkir pichoq oson kesadi?", o:["U og'ir","Kuch kichik yuzaga tushadi, bosim katta bo'ladi","U temirdan","U sovuq"], a:1},
   {q:"Arximed qonuni bo'yicha suzib chiqaruvchi kuch nimaga teng?", o:["Jismning og'irligiga","Siqib chiqarilgan suyuqlik og'irligiga","Havo bosimiga","Nolga"], a:1},
   {q:"Nega aysberglar suzadi?", o:["Muzning zichligi suvnikidan kam","Ular sho'r","Shamol ushlab turadi","Ular cho'kadi"], a:0},
   {q:"«Ularni Rahmondan boshqa hech kim tutib turmaydi» — qaysi oyat?", o:["Mulk, 19","Sho'ro, 32","Mulk, 15","Ra'd, 2"], a:0}
  ],
  think:"Uyda sinab ko'ring: bir stakan suvga tuxum soling — u cho'kadi. Keyin 3–4 qoshiq tuz qo'shib aralashtiring. Nima bo'ldi va nima uchun? 3–4 gap yozing."
 },

 10: {
  title:"Ish va energiya",
  parts:[
   {lbl:"1 · Savol", h:"Umumiy narsa nima?", html:`
     <p>Gaz plitasida qozon qaynaydi. Mashina benzin bilan yuradi. Siz non yeb ishlaysiz. Lampochka elektrdan yonadi.</p>
     <p class="big-q">Bularning hammasini harakatga keltirayotgan bitta umumiy narsa nima va u aslida qayerdan keladi?</p>`},
   {lbl:"2 · Ilm", h:"Ish va energiya", html:`
     <p>Fizikada <b>ish</b> — kuch ta'sirida jismning siljishi. Og'ir yukni ko'tarsangiz, ish bajarasiz. Devorni qancha itarsangiz ham, u siljimasa, fizik ma'noda ish bajarilmagan bo'ladi.</p>
     <p><b>Energiya</b> — ish bajarish qobiliyati. U <b>joul (J)</b> bilan o'lchanadi. Energiyaning ko'p turlari bor:</p>
     <ul>
      <li><b>Kinetik</b> — harakat energiyasi: oqayotgan suv, esayotgan shamol.</li>
      <li><b>Potensial</b> — balandlik yoki siqilish energiyasi: tog'dagi suv, tortilgan kamon.</li>
      <li><b>Kimyoviy</b> — ovqat, o'tin, benzin ichida jamlangan energiya.</li>
      <li><b>Issiqlik, elektr, yorug'lik va yadro energiyasi.</b></li>
     </ul>
     <p>Energiya bir turdan boshqasiga o'tadi. Masalan, Chorvoq GESida tog'dan tushgan suvning energiyasi turbinani aylantiradi va elektrga aylanadi. Bu elektr esa uyingizdagi chiroqda yorug'lik va issiqlikka aylanadi.</p>`},
   {lbl:"3 · Chuqurroq", h:"Formulalar va hisob", deep:true, html:`
     <div class="formula">A = F · s &nbsp;·&nbsp; E<sub>k</sub> = m·v²/2 &nbsp;·&nbsp; E<sub>p</sub> = m·g·h</div>
     <p><b>Masala.</b> 1 kg kitobni stoldan 2 m balandlikdagi tokchaga qo'ydingiz. Qancha ish bajardingiz? <b>Yechim:</b> E = 1 · 9,8 · 2 = 19,6 J.</p>
     <p>Ovqatdagi energiya kaloriya bilan o'lchanadi: 1 kkal = 4184 J. Katta odam kuniga taxminan 2000–2500 kkal energiya oladi. Bu kitobni tokchaga yuz minglab marta qo'yishga yetadigan energiya!</p>
     <p>Tezlik 2 marta oshsa, kinetik energiya 4 marta oshadi. Shuning uchun tez yurgan mashinaning avariyasi juda xavfli bo'ladi.</p>`},
   {lbl:"4 · Tafakkur", h:"Yashil daraxtdan olov", html:`
     <p>Qishda o'tin yoqib isinamiz. Bu issiqlik qayerdan keldi? Daraxt yillar davomida quyosh nurini barglari orqali tutib, uni yog'och ichida kimyoviy energiya sifatida saqlab borgan. O'tin yonganda, o'sha jamlangan quyosh nuri issiqlik va yorug'lik bo'lib qaytadi.</p>
     <p>Bir bo'lak non ham shunday: bug'doy quyosh nurini tutgan, biz uni yeb, o'sha energiya bilan yuramiz. Benzin va ko'mir ham million yillar oldin yashagan o'simliklarning jamlangan energiyasidir.</p>
     <p>Demak, energiya zanjirining deyarli hammasi Quyoshga borib taqaladi. Quyoshni esa yoqib qo'ygan va energiyani shunday ajoyib zanjir qilib aylantirib turgan Zot — Al-Qodir.</p>`},
   {lbl:"5 · Allohning ismi", h:"Al-Qodir", html:`
     <div class="name"><div class="arn">القَادِرُ</div><div class="uzn">Al-Qodir</div><div class="mn">Qodir</div></div>
     <p>Al-Qodir — xohlagan narsasini qilishga to'liq qodir Zot.</p>
     <ul>
      <li>Yashil, ho'l daraxtdan olov chiqarish — energiyani bir ko'rinishdan boshqasiga aylantirish Uning qudratining belgisi.</li>
      <li>Inson energiyani faqat bir turdan boshqasiga o'tkaza oladi, uni yo'qdan bor qila olmaydi.</li>
     </ul>`},
   {lbl:"6 · Oyat", h:"Yosin, 80 · Voqea, 71–72", html:`
     <p class="ar">الَّذِي جَعَلَ لَكُم مِّنَ الشَّجَرِ الْأَخْضَرِ نَارًا فَإِذَا أَنتُم مِّنْهُ تُوقِدُونَ</p>
     <p><b>Ma'nosi (qisqacha):</b> U sizlar uchun yashil daraxtdan olov chiqargan Zotdir. Mana, sizlar undan olov yoqasizlar. <span class="src">— Yosin, 80</span></p>
     <p class="ar">أَفَرَأَيْتُمُ النَّارَ الَّتِي تُورُونَ ﴿٧١﴾ أَأَنتُمْ أَنشَأْتُمْ شَجَرَتَهَا أَمْ نَحْنُ الْمُنشِئُونَ ﴿٧٢﴾</p>
     <p><b>Ma'nosi (qisqacha):</b> Siz yoqayotgan olovni ko'rdingizmi? Uning daraxtini sizlar paydo qildingizmi yoki Biz paydo qiluvchimizmi? <span class="src">— Voqea, 71–72</span></p>`}
  ],
  quiz:[
   {q:"Energiya qaysi birlikda o'lchanadi?", o:["Nyuton","Joul","Paskal","Metr"], a:1},
   {q:"Tog'dagi suvda qanday energiya bor?", o:["Kinetik","Potensial","Yadro","Yo'q"], a:1},
   {q:"1 kg kitobni 2 m ko'targanda qancha ish bajariladi (g = 9,8)?", o:["2 J","9,8 J","19,6 J","196 J"], a:2},
   {q:"O'tin yonganda chiqadigan energiya asli qayerdan kelgan?", o:["Yerdan","Daraxt tutgan quyosh nuridan","Havodan","Yo'qdan"], a:1},
   {q:"«Yashil daraxtdan olov chiqargan Zot» qaysi oyatda?", o:["Yosin, 80","Voqea, 71","Ibrohim, 33","Naba, 13"], a:0}
  ],
  think:"Bugun yegan ovqatingizning energiyasini zanjir qilib Quyoshgacha yozib chiqing: men → ovqat → ... → Quyosh. Zanjirning oxirida Kim turibdi? 3–4 gap."
 }
});

Object.assign(FIG, {
 earth:`<svg viewBox="0 0 320 210" class="fig" role="img" aria-label="Yerning harakatlari">
  <defs><marker id="ah2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--gold)"/></marker></defs>
  <ellipse cx="160" cy="105" rx="130" ry="72" fill="none" stroke="var(--line)" stroke-dasharray="4 5"/>
  <circle cx="160" cy="105" r="24" fill="#f5b942"/><text x="160" y="146" font-size="11" text-anchor="middle" fill="var(--muted)">Quyosh</text>
  <circle cx="275" cy="70" r="13" fill="#4a90d9"/>
  <path d="M262,52 A20,20 0 1,1 290,58" fill="none" stroke="var(--gold2)" stroke-width="2" marker-end="url(#ah2)"/>
  <path d="M290,95 Q300,125 282,150" fill="none" stroke="var(--gold)" stroke-width="2" marker-end="url(#ah2)"/>
  <text x="210" y="26" font-size="11" fill="var(--gold2)">o'z o'qi atrofida: 1 kunda</text>
  <text x="208" y="190" font-size="11" fill="var(--gold)">Quyosh atrofida: 30 km/s, 1 yilda</text></svg>`,
 ship:`<svg viewBox="0 0 320 170" class="fig" role="img" aria-label="Arximed kuchi">
  <rect x="0" y="80" width="320" height="90" fill="#4a90d9" opacity=".25"/>
  <path d="M40,70 L150,70 L135,105 L55,105 Z" fill="var(--gold)" opacity=".85"/>
  <line x1="95" y1="160" x2="95" y2="112" stroke="var(--ok)" stroke-width="3" marker-end="url(#ah3)"/>
  <defs><marker id="ah3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ok)"/></marker></defs>
  <text x="104" y="150" font-size="11" fill="var(--ok)">Arximed kuchi</text>
  <rect x="235" y="135" width="10" height="26" fill="#888"/><text x="240" y="128" font-size="11" text-anchor="middle" fill="var(--text)">mix</text>
  <text x="95" y="60" font-size="11" text-anchor="middle" fill="var(--text)">ichi bo'sh kema</text>
  <text x="160" y="96" font-size="10" text-anchor="middle" fill="var(--muted)">suv sathi</text></svg>`
});

Object.assign(EXTRAS, {
 3:{ figs:{1:{svg:'earth',cap:"Yer bir vaqtning o'zida o'z o'qi atrofida ham, Quyosh atrofida ham aylanadi"}}, sim:{after:1,id:'speed'},
     share:{quote:"Siz hozir sekundiga 30 km tezlikda Quyosh atrofida uchyapsiz va buni sezmaysiz ham. Sizni kim ko'tarib yuribdi?",
            ar:"وَكُلٌّ فِي فَلَكٍ يَسْبَحُونَ", mean:"Ularning har biri o'z falakida suzib yuradi. — Yosin, 40"} },
 4:{ sim:{after:1,id:'puck'},
     share:{quote:"Modda o'z holatini o'zi o'zgartira olmaydi. Koinotdagi har bir o'zgarish tashqaridan kelgan bir Amrni ko'rsatadi.",
            ar:"إِنَّ اللَّهَ يُمْسِكُ السَّمَاوَاتِ وَالْأَرْضَ أَن تَزُولَا", mean:"Albatta, Alloh osmonlar va yerni zavol topishidan ushlab turadi. — Fotir, 41"} },
 5:{ sim:{after:1,id:'cart'},
     share:{quote:"Kuch — qudratning ko'rinishi. Koinotdagi cheksiz kuchlar cheksiz Qudrat egasini ko'rsatadi.",
            ar:"إِنَّ اللَّهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ", mean:"Albatta, Allohning O'zi rizq beruvchi, quvvat egasi va mustahkamdir. — Zoriyot, 58"} },
 6:{ sim:{after:1,id:'skaters'},
     share:{quote:"Kuchlar doim juft bo'lib keladi. Juftlik olamdagi muvozanatni saqlaydi.",
            ar:"وَمِن كُلِّ شَيْءٍ خَلَقْنَا زَوْجَيْنِ لَعَلَّكُمْ تَذَكَّرُونَ", mean:"Har bir narsadan juft yaratdik, shoyad eslasangiz. — Zoriyot, 49"} },
 7:{ sim:{after:1,id:'cannon'},
     share:{quote:"Osmondagi milliardlab ulkan jismlar ko'rinadigan birorta ustunsiz turibdi.",
            ar:"اللَّهُ الَّذِي رَفَعَ السَّمَاوَاتِ بِغَيْرِ عَمَدٍ تَرَوْنَهَا", mean:"Alloh osmonlarni siz ko'radigan ustunlarsiz ko'tarib qo'ydi. — Ra'd, 2"} },
 8:{ sim:{after:2,id:'brake'},
     share:{quote:"Ishqalanishni hech kim sezmaydi, lekin u bir lahza yo'qolsa, birorta qadam tashlay olmasdik.",
            ar:"اللَّهُ لَطِيفٌ بِعِبَادِهِ", mean:"Alloh bandalariga lutf qiluvchidir. — Sho'ro, 19"} },
 9:{ figs:{1:{svg:'ship',cap:"Kema ichi bo'sh bo'lgani uchun ko'p suvni siqib chiqaradi va Arximed kuchi uni ko'taradi"}}, sim:{after:2,id:'float'},
     share:{quote:"Inson uchishni qushlardan o'rgandi. Qush esa bu bilimni hech kimdan o'rganmagan.",
            ar:"مَا يُمْسِكُهُنَّ إِلَّا الرَّحْمَٰنُ", mean:"Ularni Rahmondan boshqa hech kim tutib turmaydi. — Mulk, 19"} },
 10:{ sim:{after:2,id:'ramp'},
     share:{quote:"O'tin yonganda, daraxt yillar davomida jamlagan quyosh nuri issiqlik bo'lib qaytadi.",
            ar:"الَّذِي جَعَلَ لَكُم مِّنَ الشَّجَرِ الْأَخْضَرِ نَارًا", mean:"U sizlar uchun yashil daraxtdan olov chiqargan Zotdir. — Yosin, 80"} }
});
