// Darslar ma'lumoti
const SECTIONS = [
 {t:"I. Kirish", l:[[1,"Koinot — o'qiladigan kitob","Al-Alim"],[2,"Hamma narsa o'lchov bilan","Al-Muqtadir"]]},
 {t:"II. Harakat va kuch", l:[[3,"Hamma narsa harakatda","Al-Qayyum"],[4,"Inersiya","Al-Hakim"],[5,"Kuch va tezlanish","Al-Qaviy"],[6,"Ta'sir va aks ta'sir","Al-Adl"],[7,"Tortishish","Al-Jome'"],[8,"Ishqalanish","Al-Latif"],[9,"Bosim, suzish va uchish","Ar-Rahmon"]]},
 {t:"III. Energiya", l:[[10,"Ish va energiya","Al-Qodir"],[11,"Energiyaning saqlanishi","Al-Hasib"],[12,"Quyosh — energiya manbai","Ar-Razzoq"]]},
 {t:"IV. Issiqlik va suv", l:[[13,"Harorat va issiqlik","Ar-Rahim"],[14,"Suvning g'aroyib xossasi","Ar-Rauf"],[15,"Bug'lanish va yomg'ir","Al-Muhyi"]]},
 {t:"V. To'lqin va tovush", l:[[16,"Tebranish va to'lqin","Al-Badi'"],[17,"Tovush va eshitish","As-Sami'"]]},
 {t:"VI. Yorug'lik", l:[[18,"Yorug'lik nima?","An-Nur"],[19,"Ko'z va ko'rish","Al-Basir"],[20,"Ranglar va kamalak","Al-Musavvir"],[21,"Soya","Al-Qobiz"]]},
 {t:"VII. Elektr va magnit", l:[[22,"Zaryad va chaqmoq","Al-Aziz"],[23,"Magnit va Yerning qalqoni","Al-Hafiz"],[24,"Tanamizdagi elektr","Al-Xoliq"]]},
 {t:"VIII. Atom", l:[[25,"Atom — eng kichik zarra","Al-Xobir"],[26,"Atom ichidagi tartib","Al-Malik"],[27,"Yulduzlar — elementlar ustaxonasi","Al-Bori'"]]},
 {t:"IX. Koinot", l:[[28,"Yorug'lik tezligi va vaqt","Al-Avval, Al-Oxir"],[29,"Kengayib borayotgan koinot","Al-Vosi'"],[30,"Nozik sozlangan koinot","Al-Ahad"]]}
];

const LESSONS = {
 1: {
  title:"Koinot — o'qiladigan kitob",
  parts:[
   {lbl:"1 · Savol", h:"Yozuv yozuvchisiz bo'ladimi?", html:`
     <p>Tasavvur qiling, cho'lda yurib, qumga chiroyli harflar bilan yozilgan bir jumlani ko'rdingiz. Hech kim «Buni shamol tasodifan yozibdi» demaydi. Har bir odam darrov «Bu yerda kimdir bo'lgan, u yozishni biladi» deb o'ylaydi.</p>
     <p>Endi tepaga, osmonga qarang. Quyosh har kuni bir soniya ham kechikmasdan chiqadi. Oy har oy bir xil yo'ldan o'tadi. Tashlagan toshingiz har safar bir xil qonun bilan yerga tushadi.</p>
     <p class="big-q">Agar bir qator yozuv yozuvchisiz bo'lmasa, butun koinot kitobi Yozuvchisiz bo'la oladimi?</p>`},
   {lbl:"2 · Ilm", h:"Fizika nima?", html:`
     <p>«Fizika» so'zi yunoncha <b>«physis»</b> so'zidan olingan, uning ma'nosi «tabiat, borliq». Fizika atrofimizdagi narsalar qanday harakat qilishini, nima uchun shunday harakat qilishini va qanday qonunlarga bo'ysunishini o'rganadi.</p>
     <p>Fizikaning uchta asosiy ish quroli bor:</p>
     <ul>
      <li><b>Kuzatish.</b> Olim diqqat bilan qaraydi. Masalan, olma doim pastga tushadi, hech qachon yon tomonga uchib ketmaydi.</li>
      <li><b>Tajriba.</b> Olim kuzatganini sinab ko'radi. Turli narsalarni tashlab, ularning qancha vaqtda tushishini o'lchaydi.</li>
      <li><b>Qonun.</b> Tajriba har safar bir xil natija bersa, olim uni qonun sifatida yozib qo'yadi. Masalan, Yer yuzasida havo qarshiligi bo'lmasa, tushayotgan har qanday narsa har soniyada tezligini taxminan 9,8 m/s ga oshiradi.</li>
     </ul>
     <p>Eng ajablanarlisi shuki, bu qonunlar hamma joyda bir xil ishlaydi: Toshkentda ham, Makkada ham, Oyda ham, milliardlab kilometr uzoqdagi yulduzlarda ham. Yorug'lik, tortishish va elektr qonunlari butun koinot uchun bitta.</p>
     <p>Fizikani o'rganish mumkinligining sababi ham shu. Agar qonunlar har kuni o'zgarib tursa, hech qanday ilm bo'lmas edi.</p>`},
   {lbl:"3 · Chuqurroq", h:"Ilmiy usul va musulmon olimlari", deep:true, html:`
     <p>Yuqoridagi misoldagi qonun formula bilan shunday yoziladi:</p>
     <div class="formula">v = g · t,&nbsp;&nbsp; g ≈ 9,8 m/s²</div>
     <p>Bu yerda <b>v</b> — tezlik, <b>t</b> — vaqt, <b>g</b> esa erkin tushish tezlanishi. Fizikada ba'zi kattaliklar butun koinotda o'zgarmaydi. Ularni «fizik doimiylar» deyiladi. Masalan, yorug'lik tezligi sekundiga 299 792 458 metrga teng va u hamma joyda bir xil.</p>
     <p>Kuzatish, tajriba va qonun tartibidagi ilmiy usulni rivojlantirganlar orasida musulmon olimlari ham bor:</p>
     <ul>
      <li><b>Ibn al-Haysam (965–1040).</b> «Kitob al-manozir» («Optika kitobi») asarida yorug'likni tajriba bilan o'rgangan. U har bir fikrni tajribada sinab ko'rishni talab qilgan. Shuning uchun uni ko'pincha «tajribaviy usulning otasi» deb atashadi.</li>
      <li><b>Abu Rayhon Beruniy (973–1048).</b> Vatandoshimiz. U tog' cho'qqisidan ufqqa qarab, Yerning radiusini o'lchagan. U topgan natija (taxminan 6340 km) hozirgi aniq qiymatga (6371 km) juda yaqin chiqqan.</li>
     </ul>
     <p>Bu olimlar uchun ilm va imon bir-biriga qarshi bo'lmagan. Ular koinotni o'rganishni Allohning ijodini tanish deb bilganlar.</p>`},
   {lbl:"4 · Tafakkur", h:"Kitob bo'lsa, uning Yozuvchisi bor", html:`
     <p>Fizik «qonun» so'zini ishlatadi. Lekin qonun o'zi hech narsa qila olmaydi. Masalan, yo'l harakati qoidasi qog'ozda yozilgan bo'ladi, mashinani esa haydovchi boshqaradi. Tortishish qonuni ham toshni yerga tushirmaydi, u faqat toshning qanday tushishini tasvirlaydi.</p>
     <p>Demak, savol tug'iladi: <b>qonunni kim qo'ydi va har soniyada butun koinotda uni kim ijro etmoqda?</b></p>
     <p>Ateistik darsliklar bu savolga «tabiat» deb javob beradi. Ammo tabiatning ko'zi ham, ilmi ham, irodasi ham yo'q. Ko'rmaydigan va bilmaydigan narsa milliardlab yulduzlarga bitta aniq qonunni qanday yuklay oladi?</p>
     <p>Risola-i Nur bu holatni shunday misol bilan tushuntiradi: koinot — bu ulkan kitob. Uning har bir sahifasi — bir olam, har bir satri — bir jonzot, har bir harfi — bir zarra. Bir harf ham yozuvchisiz bo'lmaydi. Bunday mukammal kitob esa cheksiz ilm egasini ko'rsatadi.</p>
     <p>Fizikaning har bir qonuni shu kitobning bir satridir. Biz uni o'qiyotganimizda aslida Allohning ilmi, hikmati va qudratini o'qiyapmiz. Bu kursning maqsadi ham shu: fizikani o'qish orqali Allohni tanish.</p>`},
   {lbl:"5 · Allohning ismi", h:"Al-Alim — Biluvchi", html:`
     <div class="name"><div class="arn">العَلِيمُ</div><div class="uzn">Al-Alim</div><div class="mn">Biluvchi</div></div>
     <p>Al-Alim — hamma narsani, uning zohirini ham, botinini ham, o'tmishini ham, kelajagini ham to'liq biluvchi Zot, degani.</p>
     <p>Uning ilmi fizikada qanday ko'rinadi?</p>
     <ul>
      <li>Har bir atom, har bir yulduz o'z qonuniga aniq bo'ysunadi. Qonun berish uchun esa avval bilish kerak.</li>
      <li>Inson asrlar davomida bu qonunlarning bir qismini zo'rg'a kashf qildi. Ular esa milliardlab yillardan beri xatosiz ishlab kelmoqda.</li>
      <li>Olim ilmni koinotdan «o'qib oladi». Demak, ilm avval koinotga yozib qo'yilgan. Uni Yozgan Zot — Al-Alim.</li>
     </ul>
     <p>Olimning ilmi — koinot kitobining bir necha satrini o'qish, xolos. Al-Alimning ilmi esa butun kitobni Yozgan ilmdir.</p>`},
   {lbl:"6 · Oyat va hadis", h:"Oli Imron, 190–191", html:`
     <p class="ar">إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ ﴿١٩٠﴾ الَّذِينَ يَذْكُرُونَ اللَّهَ قِيَامًا وَقُعُودًا وَعَلَىٰ جُنُوبِهِمْ وَيَتَفَكَّرُونَ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ رَبَّنَا مَا خَلَقْتَ هَٰذَا بَاطِلًا سُبْحَانَكَ فَقِنَا عَذَابَ النَّارِ ﴿١٩١﴾</p>
     <p><b>Ma'nosi (qisqacha):</b> osmonlar va yerning yaratilishida, kecha bilan kunduzning almashinib turishida aql egalari uchun oyat-belgilar bor. Ular turganda ham, o'tirganda ham, yonboshlab yotganda ham Allohni zikr qiladilar. Osmonlar va yerning yaratilishi haqida tafakkur qilib: «Robbimiz, buni behuda yaratmading. Sen poksan, bizni do'zax azobidan saqla», deydilar.</p>
     <p>Bu oyatlarda ikki ish birga zikr qilingan: <b>zikr</b> (Allohni eslash) va <b>tafakkur</b> (yaratilishni o'rganish). Fizika — tafakkurning bir yo'li.</p>
     <hr style="border:0;border-top:1px solid var(--line);margin:18px 0">
     <p><b>Hadis.</b> Rasululloh sollallohu alayhi vasallam: «Ilm talab qilish har bir musulmonga farzdir», deganlar.</p>
     <p class="src">Ibn Moja, 224-hadis</p>
     <p class="note">Eslatma: bu hadisning sanadlari haqida muhaddislar turlicha fikr bildirgan. Ko'p yo'llar bilan rivoyat qilingani uchun ba'zi olimlar, masalan Albaniy, uni sahih deb baholagan. Oyat ma'nosining to'liq matni keyingi versiyada Alouddin Mansur tarjimasidan qo'shiladi.</p>`},
  ],
  quiz:[
   {q:"«Fizika» so'zi qaysi ma'noni anglatadi?", o:["Hisob-kitob","Tabiat, borliq","Osmon","Harakat"], a:1},
   {q:"Fizikaning uchta asosiy ish quroli qaysilar?", o:["O'qish, yozish, hisoblash","Kuzatish, tajriba, qonun","Savol, javob, baho","Rasm, sxema, jadval"], a:1},
   {q:"Fizika qonunlari qayerda bir xil ishlaydi?", o:["Faqat Yerda","Faqat Quyosh tizimida","Butun koinotda","Faqat laboratoriyada"], a:2},
   {q:"Yerning radiusini tog' cho'qqisidan turib o'lchagan vatandoshimiz kim?", o:["Ibn Sino","Al-Xorazmiy","Abu Rayhon Beruniy","Ulug'bek"], a:2},
   {q:"Oli Imron 190–191-oyatlarda aql egalari qaysi ikki ishni birga qilishi aytilgan?", o:["Savdo va safar","Zikr va tafakkur","Ro'za va hajj","O'qish va yozish"], a:1}
  ],
  think:"Qonun toshni yerga tushirmaydi, u faqat toshning qanday tushishini tasvirlaydi. Unda toshni har safar aynan shu qonun bo'yicha kim tushirmoqda? O'z so'zlaring bilan 3–4 gap yozib ko'r."
 },
 2: {
  title:"Hamma narsa o'lchov bilan",
  parts:[
   {lbl:"1 · Savol", h:"Nonga ham o'lchov kerak", html:`
     <p>Onangiz non yopayotganini ko'rganmisiz? Bir siqim tuz kam bo'lsa, non bemaza chiqadi. Bir siqim ko'p bo'lsa, uni yeb bo'lmaydi. Yaxshi non uchun har bir narsa o'z o'lchovida bo'lishi kerak.</p>
     <p>Endi Yerga qarang. Havodagi kislorod 21% atrofida turadi. Yer Quyoshdan shunday masofada joylashganki, suv qaynab bug'lanib ketmaydi ham, butunlay muzlab qolmaydi ham. Yerning tortish kuchi havoni ushlab turishga yetadi, lekin bizni yerga yopishtirib qo'ymaydi.</p>
     <p class="big-q">Agar bir non uchun o'lchov kerak bo'lsa, butun dunyo uchun o'lchovni kim qo'ydi?</p>`},
   {lbl:"2 · Ilm", h:"O'lchash nima?", html:`
     <p>O'lchash — bir narsani boshqa, oldindan kelishib olingan narsa bilan solishtirish demakdir. Masalan, «stol 2 metr» degani, stolning uzunligi bir metrdan ikki marta uzun degani.</p>
     <p>Har bir o'lchovning ikki qismi bor: <b>son</b> va <b>birlik</b>. «5» deyish yetmaydi: 5 metrmi, 5 kilogrammmi yoki 5 sekundmi?</p>
     <p>Dunyo olimlari 7 ta asosiy birlik ustida kelishib olgan:</p>
     <table class="tbl"><tr><th>Kattalik</th><th>Birlik</th><th>Belgi</th></tr>
      <tr><td>Uzunlik</td><td>metr</td><td>m</td></tr><tr><td>Massa</td><td>kilogramm</td><td>kg</td></tr>
      <tr><td>Vaqt</td><td>sekund</td><td>s</td></tr><tr><td>Elektr toki</td><td>amper</td><td>A</td></tr>
      <tr><td>Harorat</td><td>kelvin</td><td>K</td></tr><tr><td>Modda miqdori</td><td>mol</td><td>mol</td></tr>
      <tr><td>Yorug'lik kuchi</td><td>kandela</td><td>cd</td></tr></table>
     <p>Koinotdagi o'lchamlar shu qadar turli-tumanki, kishi hayratga tushadi:</p>
     <ul>
      <li><b>Atom</b> — taxminan 0,0000000001 metr. Bitta soch tolasining eniga taxminan bir million atom sig'adi.</li>
      <li><b>Inson bo'yi</b> — o'rtacha 1,7 metr.</li>
      <li><b>Yerning diametri</b> — 12 742 km.</li>
      <li><b>Yerdan Quyoshgacha</b> — taxminan 150 million km.</li>
      <li><b>Somon yo'li galaktikamiz</b> — taxminan 100 000 yorug'lik yili. Bitta yorug'lik yili taxminan 9,5 trillion km ga teng.</li>
     </ul>
     <p>Eng kichigidan eng kattasigacha hammasi aniq o'lchov bilan turibdi.</p>`},
   {lbl:"3 · Chuqurroq", h:"Fizik doimiylar va «Hikmat tarozisi»", deep:true, html:`
     <p>Koinotda ba'zi sonlar hech qachon o'zgarmaydi. Ularni fizik doimiylar deyiladi:</p>
     <table class="tbl"><tr><th>Doimiy</th><th>Qiymati</th></tr>
      <tr><td>Yorug'lik tezligi, c</td><td>299 792 458 m/s</td></tr>
      <tr><td>Tortishish doimiysi, G</td><td>6,674 × 10⁻¹¹ N·m²/kg²</td></tr>
      <tr><td>Elektron zaryadi, e</td><td>1,602 × 10⁻¹⁹ C</td></tr>
      <tr><td>Plank doimiysi, h</td><td>6,626 × 10⁻³⁴ J·s</td></tr></table>
     <p>Yorug'lik tezligi koinotdagi eng katta tezlik. G jismlar bir-birini qanchalik kuchli tortishini belgilaydi. Elektron zaryadi elektr kuchlarining kattaligini, Plank doimiysi esa atom olamidagi energiya «ulushlarini» belgilaydi.</p>
     <p>Bu sonlar shunchalik barqarorki, 2019-yildan boshlab olimlar asosiy birliklarni ular orqali belgilaydi. Masalan, kilogramm endi Parijdagi metall namuna bilan emas, Plank doimiysi orqali aniqlanadi. Ya'ni inson o'z o'lchov tizimini koinotga qo'yilgan o'lchovga tayantirdi.</p>
     <p>O'lchov ilmiga musulmon olimlari ham katta hissa qo'shgan:</p>
     <ul>
      <li><b>Abu Rayhon Beruniy</b> ko'plab metall va qimmatbaho toshlarning zichligini (solishtirma og'irligini) o'lchagan. Uning natijalari hozirgi qiymatlarga juda yaqin.</li>
      <li><b>Al-Xoziniy</b> 1121-yilda «Kitob mizon al-hikma» («Hikmat tarozisi kitobi») asarini yozgan. Unda u o'ta aniq tarozilar va moddalarning zichlik jadvallarini tasvirlagan. Asar nomidagi «mizon» so'zi Qur'onda ham uchraydi.</li>
     </ul>`},
   {lbl:"4 · Tafakkur", h:"O'lchovni kim qo'ydi?", html:`
     <p>Tikuvchi kostyum tikishdan oldin odamning bo'yini, yelkasini, qo'lining uzunligini o'lchaydi. Shundagina kiyim egnimizga tushadi. Hech kim «bu kostyum o'z-o'zidan o'lchovli bo'lib qolgan» demaydi.</p>
     <p>Koinot esa o'lchovli kiyim kabi bizga moslab «tikilgan»:</p>
     <ul>
      <li>Yorug'lik tezligi, tortishish kuchi, elektron zaryadi — hammasi aniq bir son.</li>
      <li>Olimlar hisoblashicha, bu sonlarning ba'zilari biroz boshqacha bo'lganida, yulduzlar ham, atomlar ham, hayot ham bo'lmas edi.</li>
      <li>Bu sonlarni inson qo'ymagan, u ularni faqat topib oldi.</li>
     </ul>
     <p>O'lchovni qo'yish uchun uch narsa kerak: natijani oldindan <b>bilish</b>, aniq son <b>tanlash</b> va uni hamma joyda <b>ushlab turish</b>. «Tabiat»da na ilm, na tanlov, na qudrat bor. Demak, bu o'lchovlar har narsani o'lchov bilan yaratgan Zotning ishidir.</p>
     <p>Risola-i Nur bu holatni «qadar» so'zi bilan ifodalaydi. Qadar — bu har bir narsaga Alloh tomonidan berilgan aniq o'lcham va tartib. Har bir narsa o'z qadari bilan yaratilgan, bu esa Yaratuvchining ilmi va hikmatini ko'rsatadi.</p>`},
   {lbl:"5 · Allohning ismi", h:"Al-Muqtadir", html:`
     <div class="name"><div class="arn">المُقْتَدِرُ</div><div class="uzn">Al-Muqtadir</div><div class="mn">Har narsaga to'liq qodir, o'lchov Egasi</div></div>
     <p>Al-Muqtadir so'zi «qadr» o'zagidan olingan. U qudrati to'liq, xohlagan narsasini aniq o'lchov bilan amalga oshiruvchi Zot degan ma'noni bildiradi.</p>
     <p>Bu ism fizikada qanday ko'rinadi?</p>
     <ul>
      <li>Eng kichik zarradan eng ulkan galaktikagacha hamma narsaning aniq o'lchami bor.</li>
      <li>O'lchovlar milliardlab yillardan beri o'zgarmay turibdi. Bu — ularni Qo'ygan Zotning qudrati doimiy ekaniga belgi.</li>
      <li>Inson asbob-uskunalar bilan o'lchab, faqat Allohning qo'ygan o'lchovlarini «o'qiydi».</li>
     </ul>
     <p>Mo'min o'lchovni ko'rganida tasodifni emas, Al-Muqtadirni eslaydi.</p>`},
   {lbl:"6 · Oyat va hadis", h:"Qamar, 49 · Ra'd, 8", html:`
     <p class="ar">إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ ﴿٤٩﴾</p>
     <p><b>Ma'nosi (qisqacha):</b> albatta, Biz har bir narsani o'lchov (qadar) bilan yaratdik. <span class="src">— Qamar, 49</span></p>
     <p class="ar">وَكُلُّ شَيْءٍ عِندَهُ بِمِقْدَارٍ</p>
     <p><b>Ma'nosi (qisqacha):</b> Uning huzurida har bir narsa o'z miqdori bilandir. <span class="src">— Ra'd, 8</span></p>
     <p>Diqqat qiling: oyatda ishlatilgan «miqdor» so'zi o'zbek tilida ham «o'lchov, son» ma'nosida ishlatiladi. Fizika aynan miqdorlarni o'rganadigan ilmdir.</p>
     <hr style="border:0;border-top:1px solid var(--line);margin:18px 0">
     <p class="ar">إِنَّ اللَّهَ كَتَبَ الْإِحْسَانَ عَلَى كُلِّ شَيْءٍ</p>
     <p><b>Hadis.</b> Rasululloh sollallohu alayhi vasallam: «Albatta, Alloh har bir narsada ehsonni (ishni chiroyli va puxta qilishni) yozdi», deganlar.</p>
     <p class="src">Shaddod ibn Avs roziyallohu anhudan · Muslim, 1955-hadis</p>
     <p>Alloh O'zi yaratgan narsalarini mukammal o'lchov bilan yaratdi. Bizdan ham ishimizni puxta va o'lchov bilan qilishimizni talab qiladi.</p>`},
  ],
  quiz:[
   {q:"Har bir o'lchov qaysi ikki qismdan iborat?", o:["Son va birlik","Uzunlik va og'irlik","Metr va sekund","Savol va javob"], a:0},
   {q:"Massaning asosiy birligi qaysi?", o:["Gramm","Tonna","Kilogramm","Nyuton"], a:2},
   {q:"Yorug'likning tezligi qancha?", o:["Sekundiga 300 km","Sekundiga 299 792 458 m","Soatiga 1 million km","Har joyda har xil"], a:1},
   {q:"«Kitob mizon al-hikma» («Hikmat tarozisi kitobi») asarini kim yozgan?", o:["Ibn Sino","Al-Xoziniy","Ibn al-Haysam","Al-Farg'oniy"], a:1},
   {q:"Qamar surasining 49-oyatida nima deyilgan?", o:["Har bir narsa o'lchov bilan yaratilgan","Osmon yetti qavat","Har bir narsa juft yaratilgan","Yer beshik qilingan"], a:0}
  ],
  think:"Uyingizdagi bir narsani olib, uning o'lchovi biroz boshqacha bo'lganida nima bo'lishini o'ylab ko'ring. Masalan, eshik juda past yoki choynak juda katta bo'lsa. Keyin shu fikrni Yer va Quyoshga ko'chirib, 3–4 gap yozing."
 }
};


// Asmoul Husno kolleksiyasi (har dars uchun bitta ism)
const NAMES = {
 1:["العَلِيمُ","Al-Alim","Biluvchi"], 2:["المُقْتَدِرُ","Al-Muqtadir","Har narsaga to'liq qodir, o'lchov Egasi"],
 3:["القَيُّومُ","Al-Qayyum","Hamma narsani tutib, boshqarib turuvchi"], 4:["الحَكِيمُ","Al-Hakim","Hikmat egasi"],
 5:["القَوِيُّ","Al-Qaviy","Kuchli"], 6:["العَدْلُ","Al-Adl","Odil"], 7:["الجَامِعُ","Al-Jome'","Jamlovchi"],
 8:["اللَّطِيفُ","Al-Latif","Lutfli, nozik ishlarni biluvchi"], 9:["الرَّحْمٰنُ","Ar-Rahmon","O'ta mehribon"],
 10:["القَادِرُ","Al-Qodir","Qodir"], 11:["الحَسِيبُ","Al-Hasib","Hisob-kitob qiluvchi"], 12:["الرَّزَّاقُ","Ar-Razzoq","Rizq beruvchi"],
 13:["الرَّحِيمُ","Ar-Rahim","Rahmli"], 14:["الرَّؤُوفُ","Ar-Rauf","O'ta shafqatli"], 15:["المُحْيِي","Al-Muhyi","Hayot beruvchi"],
 16:["البَدِيعُ","Al-Badi'","Misli yo'q qilib yaratuvchi"], 17:["السَّمِيعُ","As-Sami'","Eshituvchi"], 18:["النُّورُ","An-Nur","Nur"],
 19:["البَصِيرُ","Al-Basir","Ko'ruvchi"], 20:["المُصَوِّرُ","Al-Musavvir","Surat beruvchi"], 21:["القَابِضُ","Al-Qobiz","Tutib turuvchi"],
 22:["العَزِيزُ","Al-Aziz","Qudratli, g'olib"], 23:["الحَفِيظُ","Al-Hafiz","Saqlovchi"], 24:["الخَالِقُ","Al-Xoliq","Yaratuvchi"],
 25:["الخَبِيرُ","Al-Xobir","Har narsadan xabardor"], 26:["المَلِكُ","Al-Malik","Podshoh, mulk Egasi"], 27:["البَارِئُ","Al-Bori'","Yo'qdan bor qiluvchi"],
 28:["الأَوَّلُ · الآخِرُ","Al-Avval, Al-Oxir","Avval va Oxir"], 29:["الوَاسِعُ","Al-Vosi'","Keng"], 30:["الأَحَدُ","Al-Ahad","Yagona"]
};

// ---------- Rasmlar (SVG), tajribalar va ulashish matni ----------
const FIG = {
 cycle:`<svg viewBox="0 0 320 200" class="fig" role="img" aria-label="Kuzatish, tajriba, qonun">
  <defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--gold)"/></marker></defs>
  <g font-size="13" text-anchor="middle" fill="var(--text)">
   <circle cx="60" cy="140" r="44" fill="var(--card2)" stroke="var(--gold)"/><text x="60" y="137" font-size="22">👁</text><text x="60" y="160">Kuzatish</text>
   <circle cx="160" cy="52" r="44" fill="var(--card2)" stroke="var(--gold)"/><text x="160" y="49" font-size="22">⚗</text><text x="160" y="72">Tajriba</text>
   <circle cx="260" cy="140" r="44" fill="var(--card2)" stroke="var(--gold)"/><text x="260" y="137" font-size="22">📜</text><text x="260" y="160">Qonun</text>
  </g>
  <g stroke="var(--gold)" stroke-width="2" fill="none" marker-end="url(#ah)">
   <path d="M88,106 Q105,72 120,66"/><path d="M200,66 Q218,74 232,106"/><path d="M215,160 Q160,186 106,160"/>
  </g></svg>`,
 beruniy:`<svg viewBox="0 0 320 230" class="fig" role="img" aria-label="Beruniy usuli">
  <circle cx="160" cy="300" r="190" fill="var(--card2)" stroke="var(--muted)"/>
  <path d="M120,118 L150,72 L180,118 Z" fill="var(--gold)" opacity=".85"/>
  <line x1="150" y1="72" x2="310" y2="150" stroke="var(--gold2)" stroke-dasharray="5 4"/>
  <line x1="150" y1="72" x2="310" y2="72" stroke="var(--muted)" stroke-dasharray="2 4"/>
  <path d="M200,72 A50,50 0 0,1 196,94" stroke="var(--gold2)" fill="none"/>
  <text x="214" y="88" font-size="13" fill="var(--gold2)">α</text>
  <line x1="160" y1="300" x2="150" y2="72" stroke="var(--muted)"/>
  <text x="122" y="70" font-size="12" fill="var(--text)">tog' (h)</text>
  <text x="166" y="210" font-size="13" fill="var(--text)">R</text>
  <text x="250" y="140" font-size="12" fill="var(--text)">ufq</text>
  <text x="160" y="226" font-size="12" text-anchor="middle" fill="var(--muted)">R = h·cos α / (1 − cos α)</text></svg>`,
 zone:`<svg viewBox="0 0 320 170" class="fig" role="img" aria-label="Yashash zonasi">
  <circle cx="20" cy="85" r="34" fill="#f5b942"/><circle cx="20" cy="85" r="44" fill="#f5b942" opacity=".2"/>
  <rect x="140" y="10" width="70" height="150" rx="10" fill="#3fb67a" opacity=".22"/>
  <text x="175" y="26" font-size="11" text-anchor="middle" fill="var(--ok)">suv suyuq</text>
  <circle cx="110" cy="85" r="8" fill="#e8c27a"/><text x="110" y="112" font-size="11" text-anchor="middle" fill="var(--text)">Venera</text><text x="110" y="126" font-size="10" text-anchor="middle" fill="var(--bad)">≈ 460°C</text>
  <circle cx="175" cy="85" r="9" fill="#4a90d9"/><text x="175" y="112" font-size="11" text-anchor="middle" fill="var(--text)">Yer</text><text x="175" y="126" font-size="10" text-anchor="middle" fill="var(--ok)">≈ 15°C</text>
  <circle cx="255" cy="85" r="6" fill="#d0643c"/><text x="255" y="112" font-size="11" text-anchor="middle" fill="var(--text)">Mars</text><text x="255" y="126" font-size="10" text-anchor="middle" fill="#7fb2ff">≈ −60°C</text>
  <text x="160" y="160" font-size="11" text-anchor="middle" fill="var(--muted)">o'rtacha sirt harorati</text></svg>`,
 scale:`<svg viewBox="0 0 320 300" class="fig" role="img" aria-label="O'lchamlar zinapoyasi">
  <line x1="60" y1="20" x2="60" y2="280" stroke="var(--gold)" stroke-width="2"/>
  <g font-size="13" fill="var(--text)">
   <circle cx="60" cy="270" r="6" fill="var(--gold)"/><text x="78" y="266">Atom</text><text x="78" y="281" fill="var(--muted)" font-size="11">10⁻¹⁰ m</text>
   <circle cx="60" cy="222" r="6" fill="var(--gold)"/><text x="78" y="218">Hujayra</text><text x="78" y="233" fill="var(--muted)" font-size="11">10⁻⁵ m</text>
   <circle cx="60" cy="174" r="6" fill="var(--gold)"/><text x="78" y="170">Inson</text><text x="78" y="185" fill="var(--muted)" font-size="11">≈ 1,7 m</text>
   <circle cx="60" cy="126" r="6" fill="var(--gold)"/><text x="78" y="122">Yer</text><text x="78" y="137" fill="var(--muted)" font-size="11">1,3 × 10⁷ m</text>
   <circle cx="60" cy="78" r="6" fill="var(--gold)"/><text x="78" y="74">Yer — Quyosh</text><text x="78" y="89" fill="var(--muted)" font-size="11">1,5 × 10¹¹ m</text>
   <circle cx="60" cy="30" r="6" fill="var(--gold)"/><text x="78" y="26">Galaktika</text><text x="78" y="41" fill="var(--muted)" font-size="11">≈ 10²¹ m</text>
  </g>
  <text x="30" y="150" font-size="11" fill="var(--muted)" transform="rotate(-90 30 150)" text-anchor="middle">har pog'ona — minglab, millionlab marta katta</text></svg>`
};

const EXTRAS = {
 1:{ figs:{1:{svg:'cycle',cap:"Ilmiy usul: kuzatish → tajriba → qonun, va yana kuzatish"}, 2:{svg:'beruniy',cap:"Beruniy usuli: tog' balandligi h va ufqqa qarash burchagi α orqali Yer radiusi R topiladi"}},
     sim:{after:1, id:'fall'},
     share:{quote:"Agar bir qator yozuv yozuvchisiz bo'lmasa, butun koinot kitobi Yozuvchisiz bo'la oladimi?",
            ar:"إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ",
            mean:"Osmonlar va yerning yaratilishida, kecha va kunduzning almashinishida aql egalari uchun oyatlar bor. — Oli Imron, 190"} },
 2:{ figs:{0:{svg:'zone',cap:"Yer Quyoshdan aynan suv suyuq holda qoladigan masofada joylashgan"}, 1:{svg:'scale',cap:"Atomdan galaktikagacha — hammasi aniq o'lchov bilan"}},
     sim:{after:2, id:'orbit'},
     share:{quote:"Agar bir non uchun o'lchov kerak bo'lsa, butun dunyo uchun o'lchovni kim qo'ydi?",
            ar:"إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ",
            mean:"Albatta, Biz har bir narsani o'lchov bilan yaratdik. — Qamar, 49"} }
};
