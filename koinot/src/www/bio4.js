// Biologiya va tibbiyot — IV bo'lim: Inson tanasi (14–20-darslar)
(function(){
const B1="Boshlanishi", BI="Tana", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=BIO.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const FZ=(n,t)=>`<a href="#fizika/dars-${n}">${t}</a>`;
const BL=(n,t)=>`<a href="#bio/dars-${n}">${t}</a>`;
const L=BIO.LESSONS, E=BIO.EXTRAS;
const MED=`<p class="note">Bu dars tananing qanday ishlashini tushuntiradi, davolanish bo'yicha maslahat emas. Sog'lig'ingiz haqida savol bo'lsa, shifokorga murojaat qiling.</p>`;
Object.assign(BIO.NAMES,{
  14:["الْكَرِيمُ","Al-Karim","Saxovatli: so'ramasdan, hisobsiz beruvchi va ulug' qilib yaratuvchi"],
  15:["السَّتَّارُ","As-Sattor","Ayblarni yopuvchi, bandasini to'sib, himoya qilib turuvchi"],
  16:["الْمَتِينُ","Al-Matin","Quvvati mustahkam, hech qachon zaiflashmaydigan"],
  17:["الْقَوِيُّ","Al-Qaviy","Kuchli: Unga hech bir ish og'irlik qilmaydi"],
  18:["الْقَيُّومُ","Al-Qayyum","O'zi turuvchi va har narsani tinimsiz tutib, boshqarib turuvchi"],
  19:["الْحَمِيدُ","Al-Hamid","Har bir ishi bilan maqtovga loyiq"],
  20:["الْمُحْيِي","Al-Muhyi","Hayot beruvchi, o'likni tiriltiruvchi"]
});

// ================= 14: Tana — hujayralar shahri =================
L[14]={ title:"Tana — hujayralar shahri", parts:[
 {lbl:B1, h:"Siz — o'ttiz yetti trillion", html:`
  <p>Birinchi bo'limda bitta hujayra — butun bir shahar ekanini ko'rgan edik. Endi tasavvur qiling: o'ttiz yetti trillion shunday shahar bir-biriga ulanib, bitta mamlakat — sizning tanangizni tashkil qiladi. Ularning har biri o'z ishini qiladi va hech biri «men kimga xizmat qilyapman» deb so'ramaydi.</p>
  <p>Bu bo'limda inson tanasining a'zolarini birma-bir o'rganamiz. Avval esa umumiy xaritani ko'raylik: hujayralar qanday qilib a'zo va tizimga birlashadi?</p>`},
 {lbl:BI, h:"Hujayradan tizimgacha", html:`
  <p>Bir xil ishni qiladigan hujayralar birgalikda <b>to'qima</b> hosil qiladi. Tanada asosiy to'rt xil to'qima bor: yuzalarni qoplaydigan <b>qoplovchi</b> (teri, ichak devori), tanani tutib turadigan <b>biriktiruvchi</b> (suyak, tog'ay, qon, yog'), qisqaradigan <b>mushak</b> va xabar tashiydigan <b>nerv</b> to'qimasi.</p>
  <p>Bir necha to'qima birlashib <b>a'zo</b>ni hosil qiladi: yurakda mushak to'qimasi qisqaradi, nerv to'qimasi ritmni boshqaradi, biriktiruvchi to'qima uni o'rab turadi, qoplovchi to'qima ichini silliq qiladi. Bir maqsadga xizmat qiladigan a'zolar esa <b>tizim</b>ga birlashadi: qon aylanish, nafas, hazm, ayiruv, tayanch-harakat, nerv, endokrin, immun, ko'payish tizimlari.</p>
  <p>Quyidagi tajribada tanani qavatma-qavat «ochib» ko'ring.</p>`},
 {lbl:BI, h:"Hamma bir-biriga bog'liq", html:`
  <p>Tizimlarning hech biri yolg'iz ishlamaydi. Mushak harakatlanishi uchun nafas kislorod olib kelishi, yurak uni qon bilan yetkazishi, hazm tizimi yoqilg'i berishi, buyrak chiqindini tozalashi, nerv buyruq berishi kerak. Bitta zinapoyadan chiqqaningizda ham shu tizimlarning hammasi bir vaqtda, soniyaning bir ulushida kelishib ishlaydi.</p>
  <p>Bu kelishuvni ta'minlaydigan narsa — tananing ichki holatini bir me'yorda ushlab turish qobiliyati. Fiziologlar uni <b>gomeostaz</b> deydi. Fizika kitobining ${FZ(13,"harorat darsida")} ko'rgan termostat shuning bir misoli. Qondagi qand, tuz, kislota darajasi, bosim, suv miqdori — yuzlab ko'rsatkich har lahzada o'lchanib, to'g'rilanib turadi.</p>
  <p>Tibbiyotning ko'p qismi aynan shu muvozanat qayerda va nima sababdan buzilganini topishdan iborat. Shuning uchun kasalliklarni o'rganishdan oldin sog'lom tanani yaxshi bilish kerak.</p>`},
 {lbl:CH, h:"Kim yig'ib turibdi?", html:`
  <p>Tananing hujayralari doimiy almashib turadi: 5-darsda ko'rganimizdek, har kuni yuz milliardlab hujayra yangilanadi. Atomlari ham almashadi: bugungi tanangizdagi atomlarning katta qismi bir necha yil oldin tanangizda yo'q edi. Shunga qaramay, siz o'sha odamsiz: yuzingiz, ovozingiz, xotirangiz saqlanadi.</p>
  <p>Daryo bilan solishtirish mumkin: suvi doim yangi, lekin daryo bitta. Daryoni o'zani ushlab turadi. Tanani esa nima ushlab turadi? Biologiya bu shaklni saqlovchi jarayonlarning ko'pini tasvirlaydi, lekin «men»ning o'zi nima ekanini ayta olmaydi.</p>
  <p>Qur'on insonning yaratilishini ikki qatlamda eslatadi: tana va unga puflangan ruh.</p>
  ${AR("الَّذِي خَلَقَكَ فَسَوَّاكَ فَعَدَلَكَ ﴿٧﴾ فِي أَيِّ صُورَةٍ مَّا شَاءَ رَكَّبَكَ ﴿٨﴾")}
  <p><b>Ma'nosi:</b> U seni yaratdi, so'ng to'g'riladi, so'ng mo'tadil qildi. Xohlagan suratida seni tarkib topdirdi. <span class="src">— Infitor, 7–8</span></p>
  <p>«Savvaka» — a'zolaringni o'z o'rniga qo'yib, to'g'rilab qo'ydi; «adalaka» — ularni bir-biriga mutanosib, muvozanatli qildi. Gomeostaz so'zining Qur'ondagi eng yaqin aksi shu «adl» — muvozanat.</p>`},
 {lbl:D, h:"Tana raqamlarda", deep:true, html:`
  <table class="tbl"><tr><th>Ko'rsatkich</th><th>Taxminiy qiymat (katta odam)</th></tr>
   <tr><td>Hujayralar soni</td><td>≈ 37 trillion</td></tr>
   <tr><td>Tanadagi bakteriyalar</td><td>≈ 38 trillion (asosan ichakda)</td></tr>
   <tr><td>Suv</td><td>tana massasining 50–60%</td></tr>
   <tr><td>Hujayra turlari</td><td>200 dan ortiq asosiy tur</td></tr>
   <tr><td>Kunlik energiya sarfi</td><td>≈ 2000–2500 kkal</td></tr></table>
  <p>Tanadagi bakteriyalar soni o'z hujayralarimiz soniga yaqin ekani 2016-yildagi hisob-kitobda aniqlangan. Ular haqida V bo'limda batafsil gaplashamiz.</p>`},
 {lbl:X, h:"Saxovat bilan yaratilgan", html:`
  <p>Hujayradan to'qimaga, to'qimadan a'zoga, a'zodan tizimga, tizimlardan bitta tirik tanaga. Bu tana sizdan hech narsa so'ramasdan har lahzada yuzlab ko'rsatkichni muvozanatda ushlab turibdi.</p>
  <p>So'ramasdan, hisobsiz beruvchi Zotning ismi:</p>
  ${NM(14)}
  ${AR("يَا أَيُّهَا الْإِنسَانُ مَا غَرَّكَ بِرَبِّكَ الْكَرِيمِ")}
  <p><b>Ma'nosi:</b> Ey inson, seni Karim Robbingga nisbatan nima aldab qo'ydi? <span class="src">— Infitor, 6</span></p>
  <p>Oyat insonni ayblamaydi, uyg'otadi: shuncha saxovat bilan yaratilgan odam qanday qilib beparvo bo'ladi? Bugun bir lahza to'xtab, nafas olayotganingizni, yuragingiz urayotganini his qiling — hech biriga siz buyruq bermadingiz.</p>`}
 ],
 quiz:[
  {q:"Bir xil ishni qiladigan hujayralar to'plami nima deyiladi?", o:["A'zo","To'qima","Tizim","Organizm"], a:1},
  {q:"Tanadagi asosiy to'qimalar nechta turga bo'linadi?", o:["2","4","10","100"], a:1},
  {q:"Tananing ichki holatini bir me'yorda ushlab turish nima deyiladi?", o:["Gomeostaz","Fotosintez","Mutatsiya","Migratsiya"], a:0},
  {q:"Tana massasining taxminan qancha qismi suv?", o:["10%","25%","50–60%","90%"], a:2},
  {q:"«U seni yaratdi, so'ng to'g'riladi, so'ng mo'tadil qildi» — qaysi oyat?", o:["Infitor, 7","Tin, 4","Mulk, 2","Nahl, 78"], a:0}],
 think:"Tanangizdagi atomlar bir necha yilda almashadi, siz esa o'sha odamsiz. «Men» degan narsa sizningcha nimada saqlanadi?"
};
E[14]={ sim:{after:1,id:'levels'}, share:{quote:"O'ttiz yetti trillion hujayra bitta tana bo'lib, sizdan so'ramasdan muvozanatni saqlaydi.", ar:"الَّذِي خَلَقَكَ فَسَوَّاكَ فَعَدَلَكَ", mean:"«U seni yaratdi, to'g'riladi va mo'tadil qildi» — Infitor, 7"} };

// ================= 15: Teri =================
L[15]={ title:"Teri — tirik libos", parts:[
 {lbl:B1, h:"Eng katta a'zo", html:`
  <p>Tananing eng katta a'zosi qaysi? Yurak ham, jigar ham emas. U — teri. Katta odamda uning yuzasi taxminan ikki kvadrat metr, og'irligi bir necha kilogramm. U bizni boshdan oyoqqa o'rab turadi va biz uni a'zo deb ham o'ylamaymiz.</p>
  <p>O'tgan darsda tananing umumiy xaritasini ko'rdik. Bugun uning tashqi chegarasidan boshlaymiz.</p>`},
 {lbl:BI, h:"Uch qavatli devor", html:`
  <p>Terining ustki qavati — <b>epidermis</b> — qog'ozdan sal qalin. Uning eng ostki qismida hujayralar to'xtovsiz bo'linadi va yuqoriga suriladi. Yo'lda ular keratin oqsili bilan to'lib, o'ladi va ustki qavatda yassi, qattiq tangachalarga aylanadi. Bu o'lik qavat — suv o'tkazmaydigan va mikroblarni kiritmaydigan qalqon. Har daqiqada o'n minglab shunday tangacha to'kiladi va epidermis taxminan bir oyda to'liq yangilanadi.</p>
  <p>Ostida — <b>derma</b>: unda kollagen tolalari (4-darsni eslang), qon tomirlar, nerv uchlari, ter bezlari va soch ildizlari joylashgan. Eng ostda — issiqlikni saqlovchi va zarbani yumshatuvchi <b>yog' qavati</b>.</p>
  <p>Terining eng muhim ishlaridan biri — tana haroratini boshqarish. Quyidagi tajribada tashqi haroratni o'zgartirib, teri qanday javob berishini ko'ring.</p>`},
 {lbl:BI, h:"Qalqon, termostat va sezgi", html:`
  <p>Ko'rganingizdek, issiqda teri tomirlari kengayadi va ter chiqadi: ter bug'lanib, issiqlikni olib ketadi. Sovuqda tomirlar torayadi, issiqlik ichkarida saqlanadi. Tanada ikki-to'rt million ter bezi bor va jaziramada ular soatiga bir litrdan ko'p ter chiqara oladi.</p>
  <p>Teri — sezgi a'zosi ham: unda tegishni, bosimni, issiq-sovuqni va og'riqni sezadigan millionlab nerv uchlari bor. Barmoq uchlarida ular ayniqsa zich, shuning uchun ko'zi ojiz odamlar barmoq bilan Brayl yozuvini o'qiy oladi.</p>
  <p>Quyosh nuri tushganda teri D vitaminini ishlab chiqaradi — suyaklar uchun zarur modda. Melanin pigmenti esa terini ultrabinafsha nurlardan himoya qiladi: fizika kitobidagi ${FZ(18,"ko'rinmas nurlar")} bu yerda ham hisobga olingan.</p>`},
 {lbl:CH, h:"Har kim o'z imzosi bilan", html:`
  <p>Barmoq uchlaridagi naqshlar ona qornidagi bolada uchinchi-to'rtinchi oyda shakllanadi va umr bo'yi o'zgarmaydi. Jarohatdan keyin ham teri xuddi o'sha naqsh bilan tiklanadi. Yer yuzidagi sakkiz milliard odamning ikkitasida ham — hatto egizaklarda ham — bir xil barmoq izi topilmagan.</p>
  <p>Ilm naqshning qanday hosil bo'lishini qisman tushuntiradi: teri qavatlarining notekis o'sishi va ona qornidagi bosim. Lekin har bir odamga o'ziga xos, takrorlanmas «imzo» berilganining o'zi hayratlanarli.</p>
  ${AR("أَيَحْسَبُ الْإِنسَانُ أَلَّن نَّجْمَعَ عِظَامَهُ ﴿٣﴾ بَلَىٰ قَادِرِينَ عَلَىٰ أَن نُّسَوِّيَ بَنَانَهُ ﴿٤﴾")}
  <p><b>Ma'nosi:</b> Inson Biz uning suyaklarini jamlay olmaymiz, deb o'ylaydimi? Yo'q, Biz uning barmoq uchlarini ham (asl holida) tekislab qo'yishga qodirmiz. <span class="src">— Qiyomat, 3–4</span></p>
  <p class="note">Oyat qayta tirilish haqida: suyaklarni jamlash u yoqda tursin, Alloh eng nozik a'zoni — barmoq uchlarini ham asl holiga keltiradi. Ba'zi zamonaviy mualliflar buni barmoq izlariga bog'laydi. Bu talqin tafakkur uchun keltirildi; oyatning asosiy ma'nosi — Allohning qayta yaratishga qudrati.</p>`},
 {lbl:D, h:"Teri raqamlarda", deep:true, html:`
  <p>Terining yuzasi o'rtacha 1,5–2 m², qalinligi ko'z qovog'ida yarim millimetrga yaqin, tovonda esa bir necha millimetr. Bir kvadrat santimetr terida yuzlab ter bezi va ko'plab nerv uchlari bor. Inson hayoti davomida kilogrammlab teri tangachalarini to'kadi: uydagi changning bir qismi aynan shular.</p>
  <p>Kuyish terining himoyasini buzgani uchun xavfli: katta kuyishda tana suv yo'qotadi va mikroblarga ochilib qoladi. Shuning uchun kuyishning yuzasi va chuqurligi juda muhim — bu haqda «Birinchi yordam» darsida gaplashamiz.</p>`},
 {lbl:X, h:"Yopib turuvchi", html:`
  <p>Eng katta a'zodan boshlab, terining qalqon, termostat, sezgi va vitamin zavodi ekanini ko'rdik. U bizni tashqi dunyodan to'sib turadi.</p>
  <p>Bandasini to'sib, himoya qilib, ayblarini yopib turuvchi Zotning ismi:</p>
  ${NM(15)}
  <p>Payg'ambarimiz sollallohu alayhi vasallam: «Kim bir musulmonning aybini yopsa, Alloh dunyo va oxiratda uning aybini yopadi», deganlar (Muslim, 2699). Teri tanani yopgani kabi, mo'min ham birodarining aybini yopadi. Bugun kimdir haqida eshitgan aybni boshqaga aytmang.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Tananing eng katta a'zosi qaysi?", o:["Jigar","Teri","Yurak","Miya"], a:1},
  {q:"Terining ustki qavati nima deyiladi?", o:["Derma","Epidermis","Yog' qavati","Mushak"], a:1},
  {q:"Issiqda teri tanani qanday sovitadi?", o:["Tomirlarni toraytirib","Ter chiqarib, bug'lantirib","Rangini o'zgartirib","Qalinlashib"], a:1},
  {q:"Quyosh nuri ta'sirida terida qaysi vitamin hosil bo'ladi?", o:["A","C","D","K"], a:2},
  {q:"«Biz uning barmoq uchlarini ham tekislab qo'yishga qodirmiz» — qaysi oyat?", o:["Qiyomat, 4","Infitor, 7","Tin, 4","Balad, 8"], a:0}],
 think:"Teri tanani yopib himoya qiladi. Inson hayotida «yopib turish» qayerlarda yaxshilik, qayerlarda esa yomonlik bo'lishi mumkin?"
};
E[15]={ sim:{after:1,id:'skin'}, share:{quote:"Sakkiz milliard odamning ikkitasida ham bir xil barmoq izi yo'q.", ar:"بَلَىٰ قَادِرِينَ عَلَىٰ أَن نُّسَوِّيَ بَنَانَهُ", mean:"«Biz uning barmoq uchlarini ham tekislashga qodirmiz» — Qiyomat, 4"} };

// ================= 16: Suyak =================
L[16]={ title:"Suyak — tirik tayanch", parts:[
 {lbl:B1, h:"Tosh emas, tirik to'qima", html:`
  <p>Muzeydagi skeletga qarab, suyakni o'lik, quruq narsa deb o'ylash oson. Aslida tanadagi suyak — tirik, qon tomirlari va nervlarga to'la, o'zini doimiy qayta quradigan a'zo. Singan suyak bitadi, og'ir yuk ko'targan sportchining suyagi qalinlashadi, kosmonavtning suyagi esa vaznsizlikda yupqalashadi.</p>
  <p>Bugun tananing tayanchini o'rganamiz va nima uchun suyak bunchalik yengil, ammo mustahkam ekanini ko'ramiz.</p>`},
 {lbl:BI, h:"Temirbeton kabi", html:`
  <p>Katta odamda 206 ta suyak bor. Chaqaloq esa uch yuzga yaqin suyak bilan tug'iladi: ularning ba'zilari keyinchalik birikib ketadi. Suyak ikki xil moddadan qurilgan. <b>Kollagen</b> tolalari unga egiluvchanlik beradi, <b>kalsiy fosfat</b> kristallari esa qattiqlik. Temirbetonda armatura va beton qanday ishlasa, suyakda ham xuddi shunday: faqat kristall bo'lsa, shishadek mo'rt bo'lardi; faqat kollagen bo'lsa, rezinadek egilardi.</p>
  <p>Uzun suyaklar ichi bo'sh naycha shaklida. Ichida esa <b>suyak iligi</b> bor: qizil iligi har soniyada millionlab yangi qon hujayrasi ishlab chiqaradi. Suyak uchlari esa g'ovak — mitti ustunchalar tarmog'idan iborat va bu ustunchalar aynan yuk tushadigan yo'nalishlar bo'ylab tizilgan.</p>
  <p>Nega naycha? Quyidagi tajribada bir xil miqdordagi materialdan yaxlit tayoq va naycha yasab, egilishga chidamliligini solishtiring.</p>`},
 {lbl:BI, h:"Doimiy qurilish maydoni", html:`
  <p>Tajriba ko'rsatdi: material chetga surilsa, naycha bir xil og'irlikda yaxlit tayoqdan ancha mustahkam bo'ladi. Muhandislar velosiped ramasi va ko'priklarni shuning uchun quvurdan yasaydi. Suyak bu yechimni tayyor holda olgan.</p>
  <p>Suyakda ikki xil hujayra doimiy ishlaydi: biri eski suyakni so'rib yo'q qiladi, ikkinchisi yangisini quradi. Katta odamda skeletning taxminan o'ndan biri har yili yangilanadi. Yuk ko'p tushgan joyda qurilish tezlashadi, yuk yo'q joyda suyak yupqalashadi. Shuning uchun harakat suyakni mustahkamlaydi, uzoq yotish esa zaiflashtiradi.</p>
  <p>Suyak — kalsiy ombori ham. Qondagi kalsiy kamaysa, tana uni suyakdan oladi; ko'paysa, suyakka joylaydi. Yoshi ulg'aygan sari, ayniqsa ayollarda, bu muvozanat buzilib, suyak g'ovaklashishi mumkin — bu haqda «Qarish» darsida gaplashamiz.</p>`},
 {lbl:CH, h:"Yo'qdan bor qilingan tayanch", html:`
  <p>Singan suyakning bitishi ajoyib jarayon. Avval qon laxtasi hosil bo'ladi, keyin yumshoq tog'aysimon «yamoq», keyin u qattiq suyakka aylanadi va oxirida oylar davomida asl shakliga qadar silliqlanadi. Shifokor faqat bo'laklarni to'g'ri joylashtirib, qimirlamasdan ushlab turadi. Bitkazadigan esa tananing o'zi.</p>
  <p>Qur'on Uzayr alayhissalom (yoki o'sha qissadagi kishi) haqidagi voqeada eshagining suyaklari qayta jamlanib, go'sht bilan qoplanishini ko'rsatadi:</p>
  ${AR("وَانظُرْ إِلَى الْعِظَامِ كَيْفَ نُنشِزُهَا ثُمَّ نَكْسُوهَا لَحْمًا")}
  <p><b>Ma'nosi:</b> Suyaklarga qara — ularni qanday ko'tarib (o'rniga qo'yib) olamiz, so'ng ularni go'sht bilan qoplaymiz. <span class="src">— Baqara, 259</span></p>
  <p>Oyat qayta tirilish mo''jizasi haqida. Lekin har kuni tanamizda kichik ko'lamda shunga o'xshash ish bo'lib turibdi: suyak buziladi va qayta quriladi, singan joy bitadi. Biz uni boshqarmaymiz.</p>`},
 {lbl:D, h:"Suyak raqamlarda", deep:true, html:`
  <p>Eng uzun suyak — son suyagi, bo'yning to'rtdan biriga yaqin. Eng kichigi — quloqdagi uzangicha, uch millimetr (fizika kitobining ${FZ(17,"tovush darsida")} uchragan edi). Skelet tana massasining taxminan 15 foizini tashkil qiladi.</p>
  <p>Suyakning mustahkamligi og'irligiga nisbatan juda yuqori: tik bosimga chidamliligi ba'zi qurilish materiallari bilan teng. Lekin u burilish va yon tomondan zarbaga kamroq chidamli: ko'p sinishlar aynan buralish va qiyshiq yiqilishda sodir bo'ladi.</p>`},
 {lbl:X, h:"Mustahkam Zot", html:`
  <p>Muzeydagi skeletdan boshlab, suyakning tirik, o'zini qayta quradigan, ichida qon zavodi bo'lgan a'zo ekanini ko'rdik. Uning shakli muhandislarning eng yaxshi yechimlariga o'xshaydi.</p>
  <p>Quvvati mustahkam, hech qachon zaiflashmaydigan Zotning ismi:</p>
  ${NM(16)}
  ${AR("إِنَّ اللَّهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ")}
  <p><b>Ma'nosi:</b> Albatta, Alloh O'zi rizq beruvchi, quvvat egasi, mustahkamdir. <span class="src">— Zoriyot, 58</span></p>
  <p>Bizning suyagimiz yosh bilan zaiflashadi, Allohning quvvati esa hech qachon. Bugun zinadan liftsiz chiqing: suyaklaringizga yuk berish ularning mustahkamligini oshiradi.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Katta odamda nechta suyak bor?", o:["106","206","306","50"], a:1},
  {q:"Suyakka qattiqlik beradigan modda qaysi?", o:["Kollagen","Kalsiy fosfat","Keratin","Yog'"], a:1},
  {q:"Qon hujayralari qayerda ishlab chiqariladi?", o:["Terida","Suyak iligida","Oshqozonda","O'pkada"], a:1},
  {q:"Nega uzun suyaklar naycha shaklida?", o:["Tasodifan","Bir xil materialda ko'proq mustahkamlik beradi","Yengilroq bo'lishi uchun yaxshi emas","Faqat chiroy uchun"], a:1},
  {q:"«Suyaklarga qara — ularni qanday ko'tarib olamiz, so'ng go'sht bilan qoplaymiz» — qaysi oyat?", o:["Baqara, 259","Qiyomat, 3","Zoriyot, 58","Infitor, 7"], a:0}],
 think:"Suyak yuk tushsa mustahkamlanadi, yuk tushmasa zaiflashadi. Inson xarakteri va irodasi uchun ham shunday qonun bormi?"
};
E[16]={ sim:{after:1,id:'tube'}, share:{quote:"Suyak — tosh emas, o'zini har yili qayta quradigan tirik tayanch.", ar:"وَانظُرْ إِلَى الْعِظَامِ كَيْفَ نُنشِزُهَا", mean:"«Suyaklarga qara — ularni qanday ko'tarib olamiz» — Baqara, 259"} };

// ================= 17: Mushak =================
L[17]={ title:"Mushak va harakat", parts:[
 {lbl:B1, h:"Bitta qadamda — yuzlab mushak", html:`
  <p>Bir qadam tashlash oddiy ko'rinadi. Aslida shu bir qadamda yuzga yaqin mushak kelishib ishlaydi: biri oyoqni ko'taradi, biri tizzani bukadi, boshqalari muvozanatni saqlaydi, qo'llar teskari tomonga silkinadi. Bularning hech birini o'ylab qilmaysiz.</p>
  <p>O'tgan darsda tananing tayanchini — suyakni ko'rdik. Bugun uni harakatga keltiradigan kuchni o'rganamiz.</p>`},
 {lbl:BI, h:"Molekulyar eshkakchilar", html:`
  <p>Tanada uch xil mushak bor. <b>Skelet mushaklari</b> suyaklarni harakatlantiradi va ularni xohlagancha boshqaramiz: ular 600 dan ortiq va tana massasining uchdan biridan ko'prog'ini tashkil qiladi. <b>Yurak mushagi</b> umr bo'yi to'xtamay ishlaydi. <b>Silliq mushaklar</b> esa oshqozon, ichak va tomirlar devorida bizning ixtiyorimizsiz qisqaradi.</p>
  <p>Mushak qanday qisqaradi? Mushak tolasining ichida ikki xil oqsil iplari — <b>aktin</b> va <b>miozin</b> — bir-birining orasiga kirib turadi. Nervdan signal kelganda miozinning mitti «boshchalari» aktin ipini ushlab, eshkak kabi tortadi, qo'yib yuboradi va yana ushlaydi. Millionlab boshchalar shunday tortganda iplar bir-biriga siljiydi va mushak qisqaradi. Har bir «eshkak urish» uchun ATF energiya tangasi sarflanadi (2-darsdagi mitoxondriyalarni eslang).</p>
  <p>Mushak faqat tortadi, itara olmaydi. Shuning uchun ular juft-juft ishlaydi: biri bukadi, ikkinchisi yozadi. Suyaklar esa richag vazifasini bajaradi. Quyidagi tajribada qo'lda yuk ko'targanda bitseps mushagi qanday kuch sarflashini hisoblang.</p>`},
 {lbl:BI, h:"Kuchdan tezlikka", html:`
  <p>Hisob ajablanarli natija berdi: bitseps qo'ldagi yukdan taxminan o'n barobar katta kuch bilan tortishi kerak. Bu «yomon loyiha» emasmi? Yo'q: mushak bir necha santimetr qisqarganda qo'l uchi o'n barobar ko'p yo'l bosadi va o'n barobar tez harakatlanadi. Fizika kitobining ${FZ(5,"kuch darsida")} va richag haqidagi qoida shu yerda: kuchdan yutqazib, tezlik va masofadan yutamiz. Tosh otish, yugurish, yozish uchun aynan tezlik kerak.</p>
  <p>Mushaklar mashq bilan kuchayadi: og'ir yuk tolalarda mikroskopik shikastlar keltiradi va tana ularni qalinroq qilib tiklaydi. Harakatsizlikda esa mushak tez kichrayadi: bir-ikki hafta yotgan odamning oyog'i sezilarli zaiflashadi.</p>
  <p>Mushak — tananing «pechkasi» ham. Sovuqda titraganimizda mushaklar foydali ish qilmasdan qisqarib, issiqlik chiqaradi (fizika kitobidagi ${FZ(13,"termostat")}).</p>`},
 {lbl:CH, h:"Iroda qayerdan boshlanadi?", html:`
  <p>«Qo'limni ko'taraman» deb qaror qildingiz va qo'l ko'tarildi. Fiziologiya bu zanjirning ko'p qismini kuzata oladi: miyaning harakat markazidagi neyronlar, orqa miya, nerv, mushak, aktin va miozin. Ammo zanjirning eng boshi — «xohladim» degan qarorning o'zi qanday qilib neyronlarni ishga tushiradi — falsafa va ilmning eng chuqur savollaridan biri bo'lib qolmoqda.</p>
  <p>Qur'on qiyomat kunida a'zolarning o'zlari guvohlik berishini aytadi:</p>
  ${AR("الْيَوْمَ نَخْتِمُ عَلَىٰ أَفْوَاهِهِمْ وَتُكَلِّمُنَا أَيْدِيهِمْ وَتَشْهَدُ أَرْجُلُهُم بِمَا كَانُوا يَكْسِبُونَ")}
  <p><b>Ma'nosi:</b> Bugun ularning og'izlariga muhr qo'yamiz, Bizga qo'llari gapiradi va oyoqlari qilib o'tgan ishlariga guvohlik beradi. <span class="src">— Yosin, 65</span></p>
  <p>Qo'l va oyoq — omonat. Ular bizning irodamizga bo'ysunadi, lekin o'zimizniki emas. Ularni nimaga ishlatganimiz so'raladi.</p>`},
 {lbl:D, h:"Mushak raqamlarda", deep:true, html:`
  <div class="formula">F<sub>mushak</sub> × d<sub>mushak</sub> = F<sub>yuk</sub> × d<sub>yuk</sub></div>
  <p>Bitseps tirsak bo'g'imidan taxminan 4 sm uzoqda biriktirilgan, kaftdagi yuk esa 30–35 sm uzoqda. Shuning uchun 5 kg (≈ 49 N) yukni ushlab turish uchun bitseps ≈ 49 × 35 ÷ 4 ≈ 430 N kuch bilan tortadi — bu 44 kg yukning og'irligiga teng.</p>
  <p>Eng kichik mushak — quloqdagi uzangicha suyagiga birikkan mushak, bir millimetrga yaqin. Ko'z mushaklari esa tanadagi eng tez mushaklardan: ular kuniga yuz minglab marta qisqaradi.</p>`},
 {lbl:X, h:"Kuchli Zot", html:`
  <p>Bitta qadamdan boshlab, aktin va miozinning molekulyar eshkaklarini, richag hisobini va mushakning mashq bilan kuchayishini ko'rdik.</p>
  <p>Unga hech bir ish og'irlik qilmaydigan, kuchli Zotning ismi:</p>
  ${NM(17)}
  ${AR("إِنَّ اللَّهَ لَقَوِيٌّ عَزِيزٌ")}
  <p><b>Ma'nosi:</b> Albatta, Alloh kuchli va g'olibdir. <span class="src">— Hajj, 40</span></p>
  <p>Payg'ambarimiz sollallohu alayhi vasallam: «Kuchli mo'min Allohga zaif mo'mindan ko'ra yaxshiroq va suyukliroqdir, holbuki ikkalasida ham yaxshilik bor», deganlar (Muslim, 2664). Bugun yigirma daqiqa piyoda yuring — mushaklaringiz ham omonat.</p>`}
 ],
 quiz:[
  {q:"Tanada necha xil mushak turi bor?", o:["1","2","3","6"], a:2},
  {q:"Mushak qisqarishida bir-biriga siljiydigan oqsil iplari qaysi?", o:["Keratin va kollagen","Aktin va miozin","Gemoglobin va insulin","DNK va RNK"], a:1},
  {q:"Mushak qanday harakat qila oladi?", o:["Faqat tortadi","Faqat itaradi","Ham tortadi, ham itaradi","Hech qanday"], a:0},
  {q:"Nega bitseps yukdan ko'p marta katta kuch sarflaydi?", o:["Mushak zaif","Richag: kuchdan yutqazib, tezlik va masofadan yutiladi","Suyak og'ir","Tasodifan"], a:1},
  {q:"«Kuchli mo'min zaif mo'mindan yaxshiroq» — qaysi to'plamda?", o:["Muslim","Ibn Moja","Termiziy","Abu Dovud"], a:0}],
 think:"Mushak mashq bilan kuchayadi va harakatsizlikda zaiflashadi. Bilim va iymon uchun ham shunday qoida bormi? Misol keltiring."
};
E[17]={ sim:{after:1,id:'lever'}, share:{quote:"Bitseps yukdan o'n barobar kuchli tortadi — kuchni tezlikka almashtiradi.", ar:"إِنَّ اللَّهَ لَقَوِيٌّ عَزِيزٌ", mean:"«Albatta, Alloh kuchli va g'olibdir» — Hajj, 40"} };

// ================= 18: Yurak =================
L[18]={ title:"Yurak", parts:[
 {lbl:B1, h:"Bir musht, bir umr", html:`
  <p>Mushtingizni qising — yuragingiz taxminan shu kattalikda. Og'irligi uch yuz grammga yaqin. Shu kichik a'zo ona qornidagi bolada uchinchi-to'rtinchi haftada ura boshlaydi va o'lim kunigacha bir lahza ham to'xtamaydi. Yetmish yillik umrda u ikki yarim milliard marta uradi.</p>
  <p>O'tgan darsda mushakni ko'rdik. Yurak — o'zgacha mushak: uni hech kim xohlab ishga tushirmaydi, hech kim to'xtatmaydi.</p>`},
 {lbl:BI, h:"To'rt xonali nasos", html:`
  <p>Yurak to'rt bo'lmadan iborat: ikkita <b>bo'lmacha</b> (tepada) va ikkita <b>qorincha</b> (pastda). Aslida bu bir-biriga yopishgan ikkita nasos. O'ng nasos tanadan qaytgan, kislorodi kam qonni o'pkaga yuboradi. Chap nasos o'pkadan kelgan, kislorodga to'yingan qonni butun tanaga haydaydi. Shuning uchun chap qorinchaning devori o'ngdagidan ancha qalin.</p>
  <p>Bo'lmalar orasida va katta tomirlar chiqishida <b>qopqoqlar</b> bor. Ular qonni faqat bir tomonga o'tkazadi. Shifokor eshitadigan «tuk-tak» tovushi — aynan shu qopqoqlarning yopilishi.</p>
  <p>Yurak har bir urishida taxminan 70 millilitr qon haydaydi. Quyidagi tajribada yurak urish tezligini o'zgartirib, u bir kunda va bir umrda qancha ish qilishini hisoblang.</p>`},
 {lbl:BI, h:"O'z elektr stansiyasi", html:`
  <p>Tinch holatda yurak daqiqasiga besh litrga yaqin qon haydaydi — tanadagi barcha qonni bir daqiqada aylantirib chiqadi. Bir kunda bu yetti ming litrdan oshadi. Yugurganda esa yurak tezligi va har urishdagi hajm oshib, daqiqasiga yigirma litrgacha yetishi mumkin.</p>
  <p>Yurakni miya ishga tushirmaydi. Uning devorida kichik hujayralar to'plami — <b>sinus tuguni</b> — bor: u o'zi har soniyada elektr impuls chiqaradi (fizika kitobining ${FZ(24,"tanadagi elektr darsida")} uchragan edi). Impuls bo'lmachalarni, keyin kichik kechikish bilan qorinchalarni qisqartiradi. Bu kechikish qon bo'lmachalardan qorinchalarga o'tib ulgurishi uchun kerak. Miya faqat tezlikni oshiradi yoki pasaytiradi. Yurak ko'chirib o'tkazilgan odamda ham, nervlari ulanmagan bo'lsa ham, yangi yurak o'z ritmida uraveradi.</p>
  <p>Shifokorlar yurakning elektr faoliyatini teri ustidan yozib oladi — bu <b>EKG</b>. Uning har bir to'lqini yurakning bir bo'lagi qanday ishlayotganini ko'rsatadi.</p>`},
 {lbl:CH, h:"Qalb — faqat nasosmi?", html:`
  <p>Tibbiyot yurakni nasos sifatida juda yaxshi biladi: uni sun'iy qopqoq bilan tuzatadi, ritmini sun'iy stimulyator bilan to'g'rilaydi, hatto ko'chirib o'tkazadi. Ammo insoniyat tarixida yurak har doim faqat nasos bo'lmagan: barcha tillarda his-tuyg'u va iymon «yurak»ka nisbat beriladi. Hozirgi ilm yurak va miya o'rtasida ikki tomonlama aloqa borligini, qayg'u va qo'rquv yurak ritmiga ta'sir qilishini, kuchli qayg'udan yurak vaqtincha zaiflashishi mumkinligini o'rganmoqda.</p>
  <p>Qur'on «qalb» so'zini asosan ma'naviy ma'noda — tushunish, iymon va niyat markazi sifatida ishlatadi:</p>
  ${AR("الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ اللَّهِ ۗ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ")}
  <p><b>Ma'nosi:</b> Ular iymon keltirgan va qalblari Allohning zikri bilan xotirjam bo'ladigan kishilardir. Ogoh bo'lingki, qalblar Allohning zikri bilan xotirjam bo'ladi. <span class="src">— Ra'd, 28</span></p>
  <p class="note">Qur'ondagi «qalb»ni faqat yurak a'zosi deb tushunish ham, uni a'zodan butunlay ajratish ham to'g'ri emas, degan fikrlar ulamolar orasida bor. Bu darsda biz ikkisini aralashtirmaymiz: nasos — fiziologiya, qalbning xotirjamligi — iymon masalasi.</p>`},
 {lbl:D, h:"Yurak raqamlarda", deep:true, html:`
  <table class="tbl"><tr><th>Ko'rsatkich</th><th>Taxminiy qiymat (katta odam)</th></tr>
   <tr><td>Tinch holatdagi urish</td><td>daqiqasiga 60–100 marta</td></tr>
   <tr><td>Bir urishdagi hajm</td><td>≈ 70 ml</td></tr>
   <tr><td>Daqiqalik hajm (tinch)</td><td>≈ 5 litr</td></tr>
   <tr><td>Kunlik urish</td><td>≈ 100 000 marta</td></tr>
   <tr><td>Og'irligi</td><td>≈ 250–350 g</td></tr></table>
  <p>Yurak mushagining hujayralari deyarli bo'linmaydi: katta odamda ularning yiliga taxminan bir foizgina yangilanadi. Shuning uchun infarktda o'lgan yurak mushagi tiklanmaydi va chandiq bilan almashadi. Bu haqda V bo'limda gaplashamiz.</p>`},
 {lbl:X, h:"Tinimsiz tutib turuvchi", html:`
  <p>Bir mushtdek a'zodan boshlab, to'rt xonali nasosni, uning o'z elektr stansiyasini va bir kunda yetti ming litr qonni ko'rdik. Yurak uxlaganimizda ham, unutganimizda ham uradi.</p>
  <p>O'zi turuvchi va har narsani tinimsiz tutib turuvchi Zotning ismi:</p>
  ${NM(18)}
  ${AR("اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ")}
  <p><b>Ma'nosi:</b> Alloh — Undan o'zga iloh yo'q. U Tirik, Qoyim (hamma narsani tutib turuvchi)dir. Uni mudroq ham, uyqu ham tutmaydi. <span class="src">— Baqara, 255</span></p>
  <p>Payg'ambarimiz: «Tanada bir parcha go'sht bor: u sog'lom bo'lsa, butun tana sog'lom bo'ladi; u buzilsa, butun tana buziladi. Ogoh bo'linglar, u — qalbdir», deganlar (Buxoriy 52, Muslim 1599). Bugun bilagingizdagi tomir urishini bir daqiqa sanang va har bir urish uchun shukr qiling.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Yurak nechta bo'lmadan iborat?", o:["2","3","4","6"], a:2},
  {q:"Qaysi qorinchaning devori qalinroq va nega?", o:["O'ng — qon o'pkaga boradi","Chap — qonni butun tanaga haydaydi","Ikkalasi bir xil","O'ng — og'irroq"], a:1},
  {q:"Yurakning ritmini kim boshlaydi?", o:["Miya","Sinus tuguni","O'pka","Oshqozon"], a:1},
  {q:"Tinch holatda yurak bir daqiqada taxminan qancha qon haydaydi?", o:["0,5 litr","5 litr","50 litr","500 litr"], a:1},
  {q:"«Qalblar Allohning zikri bilan xotirjam bo'ladi» — qaysi oyat?", o:["Ra'd, 28","Baqara, 255","Yosin, 65","Infitor, 6"], a:0}],
 think:"Yurak bizning buyrug'imizsiz uradi. Hayotingizda yana qanday ne'matlar borki, ular sizning ishtirokingizsiz ishlab turibdi?"
};
E[18]={ sim:{after:1,id:'heart'}, share:{quote:"Yurak bir kunda yetti ming litr qon haydaydi va bir marta ham sizdan ruxsat so'ramaydi.", ar:"أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ", mean:"«Ogoh bo'lingki, qalblar Allohning zikri bilan xotirjam bo'ladi» — Ra'd, 28"} };

// ================= 19: Qon va tomirlar =================
L[19]={ title:"Qon va tomirlar", parts:[
 {lbl:B1, h:"Besh litr daryo", html:`
  <p>Barmoqingiz qog'ozga kesildi — bir tomchi qizil suyuqlik chiqdi va bir necha daqiqada o'zi to'xtadi. Shu bir tomchida yuz millionlab hujayra bor, va u bir daqiqa oldin yuragingizdan o'tgan edi.</p>
  <p>O'tgan darsda yurakni — nasosni ko'rdik. Bugun u haydaydigan suyuqlikni va uning yo'llarini o'rganamiz.</p>`},
 {lbl:BI, h:"Qon nimadan iborat?", html:`
  <p>Katta odamda besh litrga yaqin qon bor. Uning yarmidan ko'pi — <b>plazma</b>: sarg'ish suyuqlik, unda suv, tuzlar, qand, oqsillar, gormonlar va chiqindilar erigan. Qolgani — hujayralar. Eng ko'pi — <b>qizil qon hujayralari</b> (eritrotsitlar): ular gemoglobin oqsili bilan to'la va kislorod tashiydi. <b>Oq qon hujayralari</b> (leykotsitlar) — tananing qo'riqchilari, ular haqida «Immunitet» darsida gaplashamiz. <b>Trombotsitlar</b> esa qon ketishini to'xtatuvchi mayda bo'laklar.</p>
  <p>Shifokor qonni probirkaga solib, tez aylantirsa (sentrifuga), u qavatlarga ajraladi. Quyidagi tajribada buni ko'ring.</p>`},
 {lbl:BI, h:"Tomirlar tarmog'i va qon ivishi", html:`
  <p>Qon uch xil tomirda yuradi. <b>Arteriyalar</b> qonni yurakdan olib ketadi: ularning devori qalin va egiluvchan, har urishda kengayib-torayadi — bilakda sanagan tomir urishi shu. <b>Venalar</b> qonni yurakka qaytaradi: ularda bosim past, shuning uchun ichida qonni orqaga qaytarmaydigan qopqoqlar bor. Ularning orasida — sochdan ham ingichka <b>kapillyarlar</b>: ularning devori bitta hujayra qalinligida va aynan shu yerda kislorod va oziq hujayralarga o'tadi.</p>
  <p>Tomir yorilganda bir necha soniyada uch qadamli himoya ishga tushadi: tomir torayadi, trombotsitlar yopishib «tiqin» hosil qiladi, keyin qondagi o'nlab oqsillar zanjir bo'lib bir-birini ishga tushiradi va fibrin iplari to'r to'qib, tiqinni mustahkamlaydi. Bu zanjirning birorta halqasi bo'lmasa, odam kichik jarohatdan ham ko'p qon yo'qotadi — gemofiliya kasalligi shunday.</p>
  <p>Lekin qon tomir ichida ivib qolmasligi ham kerak: aks holda tiqin yurak yoki miya tomirini to'sib qo'yadi. Tana ikki zid ishni — kerakli joyda tez ivishni va boshqa hamma joyda suyuq qolishni — doimiy muvozanatda ushlab turadi.</p>`},
 {lbl:CH, h:"Hayot qonda", html:`
  <p>Qon kislorod va oziqni olib boradi, chiqindini olib ketadi, issiqlikni tarqatadi, gormonlar orqali xabar yetkazadi, mikroblarga qarshi askarlarni jo'natadi va o'zini o'zi ta'mirlaydi. Tibbiyot qonni o'rnini bosadigan sun'iy suyuqliklar ustida o'nlab yillar ishladi, lekin hozircha uni to'liq almashtiradigan modda yaratilmagan. Shuning uchun qon topshirish hamon odam hayotini saqlab qoladigan eng muhim ishlardan biri.</p>
  <p>Qur'on bir insonning hayotini saqlab qolishni butun insoniyatni tiriltirishga tenglashtiradi:</p>
  ${AR("وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا")}
  <p><b>Ma'nosi:</b> Kim bir jonni tiriltirsa (o'limdan saqlab qolsa), go'yo barcha odamlarni tiriltirgan bo'ladi. <span class="src">— Moida, 32</span></p>`},
 {lbl:D, h:"Qon raqamlarda", deep:true, html:`
  <table class="tbl"><tr><th>Bir mikrolitr (1 mm³) qonda</th><th>Taxminiy me'yor</th></tr>
   <tr><td>Eritrotsitlar</td><td>4–6 million</td></tr>
   <tr><td>Leykotsitlar</td><td>4 000–10 000</td></tr>
   <tr><td>Trombotsitlar</td><td>150 000–400 000</td></tr>
   <tr><td>Gemoglobin (litrda)</td><td>ayollarda ≈ 120–150 g, erkaklarda ≈ 130–170 g</td></tr></table>
  <p>Me'yoriy oraliqlar laboratoriyaga qarab biroz farq qiladi. Tahlil qog'ozini qanday o'qishni «Tashxis» darsida o'rganamiz. Qizil qon hujayrasi taxminan 120 kun yashaydi va tana soniyasiga ikki-uch million yangisini ishlab chiqaradi. Bitta eritrotsitda taxminan 270 million gemoglobin molekulasi bor.</p>`},
 {lbl:X, h:"Maqtovga loyiq Zot", html:`
  <p>Bir tomchi qondan boshlab, uning tarkibini, tomirlar tarmog'ini va ivishning nozik muvozanatini ko'rdik. Qon — tananing rizq tashuvchi daryosi.</p>
  <p>Har bir ishi bilan maqtovga loyiq Zotning ismi:</p>
  ${NM(19)}
  ${AR("وَاللَّهُ هُوَ الْغَنِيُّ الْحَمِيدُ")}
  <p><b>Ma'nosi:</b> Alloh — behojat, maqtovga loyiq Zotdir. <span class="src">— Fotir, 15</span></p>
  <p>Agar sog'lig'ingiz imkon bersa va shifokor ruxsat bersa, yiliga bir-ikki marta qon topshirish — bir jonni saqlab qolish uchun eng oson yo'llardan biri.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Kislorodni qaysi qon hujayralari tashiydi?", o:["Oq qon hujayralari","Qizil qon hujayralari (eritrotsitlar)","Trombotsitlar","Plazma"], a:1},
  {q:"Qon yurakdan qaysi tomirlar orqali olib ketiladi?", o:["Venalar","Arteriyalar","Kapillyarlar","Limfa"], a:1},
  {q:"Kislorod hujayralarga qaysi tomirlarda o'tadi?", o:["Aortada","Kapillyarlarda","Venalarda","Yurakda"], a:1},
  {q:"Katta odamda taxminan qancha qon bor?", o:["0,5 litr","5 litr","15 litr","50 litr"], a:1},
  {q:"«Kim bir jonni tiriltirsa, go'yo barcha odamlarni tiriltirgan bo'ladi» — qaysi oyat?", o:["Moida, 32","Fotir, 15","Ra'd, 28","Baqara, 255"], a:0}],
 think:"Qon ham ivishi, ham suyuq qolishi kerak — ikki zid ish muvozanatda. Hayotingizda shunday «ikki zid narsani muvozanatda ushlash» kerak bo'lgan holatlar bormi?"
};
E[19]={ sim:{after:1,id:'centrifuge'}, share:{quote:"Bir tomchi qonda yuz millionlab hujayra bor va u bir daqiqa oldin yuragingizdan o'tgan.", ar:"وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا", mean:"«Kim bir jonni tiriltirsa, go'yo barcha odamlarni tiriltirgan bo'ladi» — Moida, 32"} };

// ================= 20: Nafas =================
L[20]={ title:"Nafas", parts:[
 {lbl:B1, h:"Bir daqiqa ham chidamaymiz", html:`
  <p>Odam ovqatsiz bir necha hafta, suvsiz bir necha kun yashay oladi. Havosiz esa bir necha daqiqadan keyin miya shikastlana boshlaydi. Shunga qaramay, nafas olishni deyarli hech qachon eslamaymiz: u uyquda ham, gapirganda ham davom etadi.</p>
  <p>O'tgan darsda qon kislorodni tashishini ko'rdik. Bugun u kislorodni qayerdan olishini o'rganamiz.</p>`},
 {lbl:BI, h:"Havo yo'li va pufakchalar", html:`
  <p>Burundan kirgan havo isitiladi, namlanadi va changdan tozalanadi. Keyin u kekirdak orqali ikkiga, so'ng to'rtga, sakkizga bo'linib boradigan bronxlar daraxtiga tushadi. Yigirmatacha bo'linishdan keyin eng ingichka shoxchalar mitti pufakchalar — <b>alveolalar</b> bilan tugaydi. Ikkala o'pkada ular taxminan yarim milliard.</p>
  <p>Har bir alveola kapillyarlar to'ri bilan o'ralgan. Havo va qon orasidagi devor shu qadar yupqaki, kislorod undan oson qonga o'tadi, karbonat angidrid esa qondan havoga chiqadi. Barcha alveolalarning umumiy yuzasi yetmish kvadrat metrga yaqin — badminton maydonchasidek, va u ko'krak qafasingizga sig'ib turibdi.</p>
  <p>Biz nafas olganda havoning 21 foizi kislorod, chiqarganda esa 16 foizga yaqin. Ya'ni har nafasda havodagi kislorodning faqat bir qismini olamiz. Quyidagi tajribada tinch holat va yugurishni solishtiring.</p>`},
 {lbl:BI, h:"Nafasni kim boshqaradi?", html:`
  <p>O'pkaning o'zida mushak yo'q. Uni ko'krak qafasi ostidagi gumbazsimon mushak — <b>diafragma</b> — va qovurg'alar orasidagi mushaklar harakatga keltiradi. Diafragma pastga tushganda ko'krak qafasi kengayadi, ichidagi bosim pasayadi va havo o'zi kirib keladi. Fizika kitobining ${FZ(9,"bosim darsi")}dagi qoida shu yerda ishlaydi.</p>
  <p>Nafas tezligini miya pastki qismidagi markaz boshqaradi. Qizig'i shundaki, u asosan kislorodga emas, qondagi <b>karbonat angidrid</b> miqdoriga qaraydi: CO₂ ko'paysa, qon biroz kislotalashadi va markaz nafasni tezlashtiradi. Shuning uchun nafasni uzoq ushlab turolmaymiz: kislorod tugashidan oldin CO₂ «signal» beradi.</p>
  <p>6-darsni eslang: biz chiqargan karbonat angidridni o'simlik oladi, u chiqargan kislorodni biz olamiz. Nafas — butun tirik olamni bog'lab turgan ip.</p>`},
 {lbl:CH, h:"Ilk nafas", html:`
  <p>Ona qornida bola o'pkasi bilan nafas olmaydi: kislorodni ona qonidan kindik orqali oladi, o'pkasi esa suyuqlikka to'la. Tug'ilgan zahoti bir necha soniyada ulkan o'zgarish bo'ladi: bola birinchi marta havo yutadi, o'pka yoyiladi, yurakdagi teshik yopila boshlaydi va qon yangi yo'lga buriladi. Hayotdagi eng birinchi ish — nafas, eng oxirgisi ham nafas.</p>
  <p>Fiziologiya bu o'zgarishning bosqichlarini biladi. Lekin ularning hammasi bir necha daqiqa ichida, oldindan tayyorlangan holda, bola hech narsani bilmagan paytda amalga oshishi — rejalashtirilgan ishning namunasi.</p>
  <p>Qur'on Odam alayhissalomning yaratilishini eslatib, unga ruh puflanganini aytadi:</p>
  ${AR("فَإِذَا سَوَّيْتُهُ وَنَفَخْتُ فِيهِ مِن رُّوحِي فَقَعُوا لَهُ سَاجِدِينَ")}
  <p><b>Ma'nosi:</b> Uni (yaratishni) tugatib, unga O'z (yaratgan) ruhimdan puflaganimda, unga sajda qilib yiqilinglar. <span class="src">— Hijr, 29</span></p>
  <p class="note">Oyatdagi «ruh» — nafas havosi emas, insonni tirik va idrokli qiladigan, mohiyati bizga noma'lum narsa (Isro, 85: «Ruh Robbimning ishidandir»). Bu yerda u nafas bilan aralashtirilmaydi; faqat tilimizda ham «jon» va «nafas» so'zlari yaqin ekani bejiz emasligiga e'tibor qaratiladi.</p>`},
 {lbl:D, h:"Nafas raqamlarda", deep:true, html:`
  <table class="tbl"><tr><th>Ko'rsatkich</th><th>Taxminiy qiymat (katta odam)</th></tr>
   <tr><td>Tinch holatda nafas soni</td><td>daqiqasiga 12–20 marta</td></tr>
   <tr><td>Bir nafas hajmi</td><td>≈ 0,5 litr</td></tr>
   <tr><td>Kunlik havo</td><td>≈ 10 000–12 000 litr</td></tr>
   <tr><td>Alveolalar soni</td><td>≈ 480 million</td></tr>
   <tr><td>Gaz almashinuv yuzasi</td><td>≈ 50–75 m²</td></tr></table>
  <p>Chekish alveolalar devorini asta buzadi va ular bir-biriga qo'shilib, yuzasi kamayadi. Natijada odam bir necha qadamdan keyin ham hansiraydi. Buzilgan alveolalar tiklanmaydi.</p>`},
 {lbl:X, h:"Hayot beruvchi", html:`
  <p>Havosiz bir daqiqa ham chidamasligimizdan boshlab, yarim milliard pufakchani, diafragmani va CO₂ ga qarab ishlaydigan nafas markazini ko'rdik. Har bir nafas — yangidan berilgan hayot ulushi.</p>
  <p>Hayot beruvchi, o'likni tiriltiruvchi Zotning ismi:</p>
  ${NM(20)}
  ${AR("وَهُوَ الَّذِي أَحْيَاكُمْ ثُمَّ يُمِيتُكُمْ ثُمَّ يُحْيِيكُمْ ۗ إِنَّ الْإِنسَانَ لَكَفُورٌ")}
  <p><b>Ma'nosi:</b> U sizlarni tiriltirgan, so'ng o'ldiradigan, so'ng yana tiriltiradigan Zotdir. Albatta, inson juda noshukrdir. <span class="src">— Hajj, 66</span></p>
  <p>Bugun bir daqiqa sekin, chuqur nafas oling: to'rtgacha sanab nafas oling, to'rtgacha sanab chiqaring. Har bir nafasni sanab bo'lmaydigan ne'mat sifatida his qiling.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"O'pkadagi gaz almashinuvi qayerda sodir bo'ladi?", o:["Kekirdakda","Alveolalarda","Diafragmada","Burunda"], a:1},
  {q:"Nafas olish uchun asosiy mushak qaysi?", o:["Yurak","Diafragma","Bitseps","Oshqozon"], a:1},
  {q:"Nafas markazi asosan qondagi qaysi moddaga qarab ishlaydi?", o:["Qand","Karbonat angidrid","Temir","Suv"], a:1},
  {q:"Chiqarilgan havoda kislorod taxminan necha foiz?", o:["0%","16%","21%","50%"], a:1},
  {q:"«U sizlarni tiriltirgan, so'ng o'ldiradigan, so'ng yana tiriltiradigan Zotdir» — qaysi oyat?", o:["Hajj, 66","Hijr, 29","Isro, 85","Moida, 32"], a:0}],
 think:"Biz chiqargan nafasni o'simlik oladi, u chiqarganini biz olamiz. Inson va tabiat o'rtasidagi yana qanday «almashinuvlar»ni bilasiz?"
};
E[20]={ sim:{after:1,id:'breath'}, share:{quote:"Ko'krak qafasingizda badminton maydonchasidek yuzali pufakchalar bor.", ar:"وَهُوَ الَّذِي أَحْيَاكُمْ ثُمَّ يُمِيتُكُمْ ثُمَّ يُحْيِيكُمْ", mean:"«U sizlarni tiriltirdi, so'ng o'ldiradi, so'ng yana tiriltiradi» — Hajj, 66"} };

// ================= Qo'shimchalar =================
Object.assign(BIO.KEY,{
 14:"Hujayralar to'qimaga, to'qimalar a'zoga, a'zolar tizimga birlashadi va tana yuzlab ko'rsatkichni muvozanatda ushlaydi.",
 15:"Teri — tananing eng katta a'zosi: qalqon, termostat, sezgi va D vitamini zavodi.",
 16:"Suyak — kollagen va kalsiydan qurilgan, naycha shaklidagi, o'zini doimiy qayta quradigan tirik a'zo.",
 17:"Mushak aktin va miozin iplarining siljishi bilan faqat tortadi; suyak-richag kuchni tezlikka almashtiradi.",
 18:"Yurak — o'z elektr stansiyasi bor to'rt xonali qo'sh nasos: kuniga ≈ 100 ming urish, 7 ming litr qon.",
 19:"Qon — plazma va hujayralardan iborat tashuvchi daryo; tomir ichida suyuq, jarohatda tez ivib qoladi.",
 20:"O'pkadagi yarim milliard alveolada kislorod qonga o'tadi; nafasni miya qondagi CO₂ ga qarab boshqaradi."
});
Object.assign(BIO.PLUS,{
 14:{qiyos:`<p>Tana tuzilishi — «qismdan butunga» zinapoyasi. Harf — so'z — gap — kitob. G'isht — devor — xona — bino. Askar — bo'lim — polk — qo'shin. Har bir qavat oldingisidan yangi xossa oladi: bitta g'ishtda «xona» yo'q, bitta harfda «ma'no» yo'q.</p><p><b>Qiyos qayerda tugaydi:</b> binoni quruvchi tashqaridan yig'adi. Tana esa ichkaridan, bitta hujayradan o'zi o'sib chiqadi va har bir qavat o'zini o'zi ta'mirlaydi.</p>`,
  masala:[
   {q:"70 kg odamning 60 foizi suv. Tanasida necha litr suv bor?", a:"70 × 0,6 = 42 kg, ya'ni taxminan 42 litr."},
   {q:"Kunlik energiya 2000 kkal. Uning 20 foizini miya ishlatadi. Bu necha kkal?", a:"2000 × 0,2 = 400 kkal."},
   {q:"Tanada 37 trillion hujayra va 38 trillion bakteriya bor. Bakteriyalar hujayralardan necha foiz ko'p?", a:"(38 − 37) ÷ 37 ≈ 0,027, ya'ni taxminan 3 foiz. Soni deyarli teng, lekin bakteriyalar juda mayda: ularning umumiy og'irligi 200 grammga yaqin."}]},
 15:{qiyos:`<p>Teri — «aqlli devor». Uyning tashqi devori ham shamol va yomg'irdan to'sadi, issiqni saqlaydi, deraza-eshik orqali kerakli narsani kiritadi. Zamonaviy binolarda haroratni o'lchab, ventilyatsiyani o'zi boshqaradigan tizimlar bor.</p><p><b>Qiyos qayerda tugaydi:</b> devor tirnalsa yoki teshilsa, usta chaqiriladi. Teri esa o'zini o'zi yamaydi va har oy butunlay yangilanadi, sezadi va D vitaminini ishlab chiqaradi.</p>`,
  masala:[
   {q:"Teri yuzasi 1,8 m². Kuyish tananing 9 foizini qamradi. Necha kvadrat metr teri kuygan?", a:"1,8 × 0,09 ≈ 0,16 m² — taxminan bitta qo'lning yuzasi."},
   {q:"Jaziramada odam soatiga 1 litr ter chiqardi. 4 soatlik ishda qancha suv yo'qotadi va 70 kg tananing necha foizi bu?", a:"4 litr ≈ 4 kg. 4 ÷ 70 ≈ 5,7 foiz — bu sezilarli suvsizlanish, shuning uchun issiqda muntazam suv ichish kerak."},
   {q:"Epidermis 28 kunda to'liq yangilansa, bir yilda necha marta yangilanadi?", a:"365 ÷ 28 ≈ 13 marta."}]},
 16:{qiyos:`<p>Suyak — temirbetonga o'xshaydi: armatura (kollagen) egiluvchanlik, beton (kalsiy) qattiqlik beradi. Ko'priklar va velosiped ramalari ham quvurdan yasaladi, chunki bir xil og'irlikda quvur mustahkamroq. Eyfel minorasining ustunlari ham yuk yo'nalishi bo'yicha qo'yilgan to'rdan iborat — xuddi suyak uchlaridagi ustunchalar kabi.</p><p><b>Qiyos qayerda tugaydi:</b> temirbeton vaqt o'tib charchaydi va yoriladi. Suyak esa o'zini har yili qayta quradi va yuk ko'p tushgan joyni o'zi mustahkamlaydi.</p>`,
  masala:[
   {q:"Katta odamning skeleti tana massasining 15 foizi. 80 kg odamning skeleti necha kg?", a:"80 × 0,15 = 12 kg."},
   {q:"Skeletning 10 foizi har yili yangilansa, taxminan necha yilda butun skelet yangilanadi?", a:"100 ÷ 10 = 10 yil atrofida."},
   {q:"Chaqaloqda 300 ta, katta odamda 206 ta suyak. Nechta suyak birikib ketgan (kamaygan)?", a:"300 − 206 = 94 ta."}]},
 17:{qiyos:`<p>Mushak va suyak — richag tizimi. Qaychi, omburdagi dastak, qayiq eshkagi, kran — hammasi richag. Ba'zilari kuchdan yutadi (ombur), ba'zilari tezlik va masofadan (eshkak, qarmoq).</p><p><b>Qiyos qayerda tugaydi:</b> qaychi o'zini o'zi kuchaytira olmaydi, mushak esa mashq bilan kuchayadi. Uning «motori» — millionlab molekulyar eshkaklar — har bir tolada o'zi yig'ilgan.</p>`,
  masala:[
   {q:"Bitseps tirsakdan 4 sm, kaftdagi yuk 32 sm uzoqda. 10 N yukni ushlash uchun bitseps qanday kuch bilan tortadi?", a:"F × 4 = 10 × 32, bundan F = 80 N — yukdan 8 barobar ko'p."},
   {q:"Bitseps 2 sm qisqarsa, kaftdagi yuk qancha ko'tariladi (yuqoridagi nisbat 1:8)?", a:"2 × 8 = 16 sm. Mushak oz yo'l bosadi, qo'l uchi esa ko'p — va 8 barobar tez."},
   {q:"Mushak tana massasining 40 foizi. 75 kg odamda necha kg mushak bor?", a:"75 × 0,4 = 30 kg."}]},
 18:{qiyos:`<p>Yurak — «o'zi ishga tushadigan nasos». Avtomobil dvigateli ham silindrlarni navbat bilan ishlatadi, quduq nasosi ham suvni bir tomonga haydash uchun qopqoq (klapan)lardan foydalanadi. Kardiostimulyator — inson yasagan «sinus tuguni».</p><p><b>Qiyos qayerda tugaydi:</b> eng yaxshi nasos ham yillar o'tib ta'mirga muhtoj bo'ladi va o'chirib qo'yiladi. Yurak esa bir lahza ham to'xtamasdan, ta'mirlanayotgan paytda ham ishlab, yetmish-sakson yil xizmat qiladi.</p>`,
  masala:[
   {q:"Yurak daqiqasiga 70 marta uradi. Bir kunda necha marta uradi?", a:"70 × 60 × 24 = 100 800 marta."},
   {q:"Har urishda 70 ml qon haydalsa, bir kunda qancha qon haydaladi?", a:"100 800 × 0,07 ≈ 7056 litr — yetti tonnadan ko'p."},
   {q:"70 yillik umrda yurak taxminan necha marta uradi?", a:"100 800 × 365 × 70 ≈ 2,6 milliard marta."}]},
 19:{qiyos:`<p>Qon tizimi — shaharning yo'l va transport tarmog'iga o'xshaydi. Katta yo'llar (arteriyalar), qaytish yo'llari (venalar), har bir eshikka boradigan tor ko'chalar (kapillyarlar). Yuk mashinalari (eritrotsitlar) mahsulot tashiydi, politsiya (leykotsitlar) qo'riqlaydi, ta'mirlash brigadasi (trombotsitlar) yo'l buzilganda yamoq qiladi.</p><p><b>Qiyos qayerda tugaydi:</b> shahar yo'llarida tirbandlik va avariya bo'lib turadi. Qon tizimida esa sog'lom odamda har bir hujayra har daqiqada o'z «yetkazmasini» oladi, va yo'llarning o'zi ham o'sadi, yangilanadi.</p>`,
  masala:[
   {q:"Qonda plazma 55 foiz. 5 litr qonda qancha plazma bor?", a:"5 × 0,55 = 2,75 litr."},
   {q:"1 mm³ qonda 5 million eritrotsit bor. 1 ml = 1000 mm³. 5 litr qonda nechta eritrotsit bor?", a:"5 mln × 1000 × 5000 = 25 000 000 000 000 = 25 trillion."},
   {q:"Eritrotsit 120 kun yashasa va jami 25 trillion bo'lsa, tana bir soniyada nechtasini yangilashi kerak?", a:"120 kun = 10 368 000 soniya. 25 trillion ÷ 10,4 mln ≈ 2,4 million hujayra soniyasiga."}]},
 20:{qiyos:`<p>O'pkadagi alveolalar — «katta yuzani kichik joyga sig'dirish» yechimi. Radiator qovurg'alari, sochiqdagi mayda tolalar, ichakdagi burmalar — hammasi yuzani oshirish uchun. Ko'p qavatli to'xtash joyi ham shunday: kichik yerga ko'p mashina sig'adi.</p><p><b>Qiyos qayerda tugaydi:</b> radiatorni zavod yasaydi va u o'zini tozalamaydi. O'pka esa o'zini changdan tozalaydi (tukchalar va shilliq bilan), bola ulg'ayganda alveolalar soni o'zi ko'payadi.</p>`,
  masala:[
   {q:"Odam daqiqasiga 15 marta, har safar 0,5 litr havo oladi. Bir daqiqada va bir kunda qancha havo oladi?", a:"15 × 0,5 = 7,5 l/daq. Kunda: 7,5 × 1440 = 10 800 litr."},
   {q:"Kirgan havoda kislorod 21%, chiqqanda 16%. Bir daqiqada (7,5 litr havo) qancha kislorod qonga o'tadi?", a:"7,5 × (0,21 − 0,16) = 7,5 × 0,05 = 0,375 litr kislorod daqiqasiga."},
   {q:"Yugurganda nafas daqiqasiga 40 marta, har safar 2 litr. Bu tinch holatdan (7,5 l/daq) necha barobar ko'p?", a:"40 × 2 = 80 l/daq. 80 ÷ 7,5 ≈ 10,7 barobar."}]}
});
Object.assign(BIB,{
  guyton:"J. Hall, A. Guyton, «Guyton and Hall Textbook of Medical Physiology» (Tibbiy fiziologiya), darslik.",
  gray:"«Gray's Anatomy» (Grey anatomiyasi), darslik.",
  sender16:"R. Sender, S. Fuchs, R. Milo, «Revised Estimates for the Number of Human and Bacteria Cells in the Body», PLoS Biology, 2016.",
  huxley:"A. Huxley, H. Huxley va boshq., mushak qisqarishining sirpanuvchi iplar nazariyasi, Nature, 1954.",
  bergmann:"O. Bergmann va boshq., «Evidence for cardiomyocyte renewal in humans», Science, 2009.",
  ochs:"M. Ochs va boshq., «The number of alveoli in the human lung», Am. J. Respir. Crit. Care Med., 2004.",
  who:"Jahon sog'liqni saqlash tashkiloti (JSST / WHO) ma'lumotlari va tavsiyalari."
});
BIO.BIBKEYS.push('guyton','gray','sender16','huxley','bergmann','ochs','who');
Object.assign(BIO.SOURCES,{
 14:[["quran","Infitor, 6–8"],["sender16"],["guyton"]],
 15:[["quran","Qiyomat, 3–4"],["muslim","2699-hadis"],["guyton"],["gray"]],
 16:[["quran","Baqara, 259; Zoriyot, 58"],["guyton"],["gray"]],
 17:[["quran","Yosin, 65; Hajj, 40"],["muslim","2664-hadis"],["huxley"],["guyton"]],
 18:[["quran","Ra'd, 28; Baqara, 255"],["bukhari","52-hadis"],["muslim","1599-hadis"],["bergmann"],["guyton"]],
 19:[["quran","Moida, 32; Fotir, 15"],["guyton"],["who"]],
 20:[["quran","Hijr, 29; Isro, 85; Hajj, 66"],["ochs"],["guyton"]]
});
BIO.GLOSS.push(
 ["Alveola","O'pkadagi mitti havo pufakchasi; gaz almashinuvi shu yerda. (Biologiya, 20)"],
 ["Arteriya","Qonni yurakdan olib ketuvchi tomir. (Biologiya, 19)"],
 ["Diafragma","Ko'krak va qorin bo'shlig'ini ajratuvchi, nafas oldiruvchi gumbazsimon mushak. (Biologiya, 20)"],
 ["EKG","Yurakning elektr faoliyatini teri ustidan yozib olish. (Biologiya, 18)"],
 ["Epidermis","Terining ustki, doimiy yangilanadigan qavati. (Biologiya, 15)"],
 ["Eritrotsit","Kislorod tashuvchi qizil qon hujayrasi. (Biologiya, 19)"],
 ["Gemoglobin","Eritrotsitdagi, kislorodni bog'lab tashuvchi oqsil. (Biologiya, 19)"],
 ["Gomeostaz","Tananing ichki holatini bir me'yorda ushlab turishi. (Biologiya, 14)"],
 ["Kapillyar","Devori bitta hujayra qalinligidagi eng ingichka qon tomir. (Biologiya, 19)"],
 ["Leykotsit","Oq qon hujayrasi — tana qo'riqchisi. (Biologiya, 19)"],
 ["Plazma","Qonning suyuq qismi. (Biologiya, 19)"],
 ["Sinus tuguni","Yurak ritmini boshlovchi «elektr stansiyasi». (Biologiya, 18)"],
 ["To'qima","Bir xil ishni qiluvchi hujayralar to'plami. (Biologiya, 14)"],
 ["Trombotsit","Qon ivishida qatnashadigan mayda qon bo'lakchasi. (Biologiya, 19)"],
 ["Vena","Qonni yurakka qaytaruvchi tomir. (Biologiya, 19)"]
);
})();
