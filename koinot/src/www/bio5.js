// Biologiya va tibbiyot — IV bo'lim davomi (21–27-darslar)
(function(){
const B1="Boshlanishi", BI="Tana", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=BIO.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const FZ=(n,t)=>`<a href="#fizika/dars-${n}">${t}</a>`;
const BL=(n,t)=>`<a href="#bio/dars-${n}">${t}</a>`;
const L=BIO.LESSONS, E=BIO.EXTRAS;
const MED=`<p class="note">Bu dars tananing qanday ishlashini tushuntiradi, davolanish bo'yicha maslahat emas. Sog'lig'ingiz haqida savol bo'lsa, shifokorga murojaat qiling.</p>`;
Object.assign(BIO.NAMES,{
  21:["الْمُقِيتُ","Al-Muqit","Har bir maxluqning ozig'ini va quvvatini yetkazib, saqlab turuvchi"],
  22:["الْقُدُّوسُ","Al-Quddus","Har qanday nuqson va kamchilikdan pok"],
  23:["الْحَكِيمُ","Al-Hakim","Har ishni hikmat bilan, o'z o'rnida va o'lchovida qiluvchi"],
  24:["الْمُحِيطُ","Al-Muhit","Ilmi va qudrati bilan hamma narsani qamrab oluvchi"],
  25:["الشَّهِيدُ","Ash-Shahid","Hamma narsaga guvoh, hech narsa Undan g'oyib emas"],
  26:["الْمُصَوِّرُ","Al-Musavvir","Har bir maxluqqa o'ziga xos surat va shakl beruvchi"],
  27:["الْمُمِيتُ","Al-Mumit","O'lim beruvchi: hayotni ham, o'limni ham O'z qo'lida tutuvchi"]
});

// ================= 21: Hazm =================
L[21]={ title:"Hazm", parts:[
 {lbl:B1, h:"Non qanday qilib qo'lga aylanadi?", html:`
  <p>Ertalab bir burda non yedingiz. Bir necha soatdan keyin undagi moddalar qoningizda, kechga borib esa ularning bir qismi mushak, teri yoki suyagingizning bo'lagiga aylangan. Non bilan qo'l orasida uzun va murakkab yo'l bor.</p>
  <p>O'tgan darslarda qon kislorod va oziqni tashishini ko'rdik. Bugun oziq qonga qanday tushishini o'rganamiz.</p>`},
 {lbl:BI, h:"Etti metrlik yo'l", html:`
  <p>Hazm og'izda boshlanadi: tishlar ovqatni maydalaydi, so'lakdagi ferment kraxmalni parchalay boshlaydi. Non uzoq chaynalsa shirin tuyulishi shundan: kraxmal qandga aylanmoqda. Keyin ovqat qizilo'ngach orqali <b>oshqozonga</b> tushadi. U yerda kuchli kislota mikroblarni o'ldiradi va oqsillarni parchalovchi fermentni ishga tushiradi. Oshqozon kislotasi shunchalik kuchliki, oshqozonning o'zini shilliq qavat himoya qiladi va devor hujayralari har bir necha kunda yangilanadi.</p>
  <p>Asosiy ish <b>ingichka ichakda</b> bo'ladi: uning uzunligi besh-yetti metr. Bu yerga oshqozon osti bezi fermentlarini, jigar esa yog'larni maydalovchi <b>o't suyuqligini</b> quyadi. Ovqat qandlar, aminokislotalar va yog' kislotalariga — 4-darsda ko'rgan «g'ishtlar»ga — ajraladi va ichak devoridan qonga so'riladi. Ingichka ichak devori millionlab barmoqsimon o'simtalar bilan qoplangan, shuning uchun uning so'rish yuzasi o'ttiz kvadrat metrdan oshadi.</p>
  <p><b>Yo'g'on ichakda</b> suv qayta so'riladi, qolgan qismni esa trillionlab bakteriyalar qayta ishlaydi. Quyidagi tajribada ovqatning tanadagi safarini kuzating.</p>`},
 {lbl:BI, h:"Ichkaridagi bog'", html:`
  <p>Ko'rganingizdek, ovqat bir-uch kun davomida tanadan o'tadi. Yo'g'on ichakdagi bakteriyalar — <b>mikrobiota</b> — biz hazm qila olmaydigan o'simlik tolalarini parchalaydi va ulardan ichak devorini oziqlantiruvchi moddalar, ba'zi vitaminlar ishlab chiqaradi. Ular zararli mikroblarga joy qoldirmaydi va immunitetni «o'rgatadi».</p>
  <p>Shuning uchun antibiotiklarni ehtiyotsiz ichish zararli: ular faqat kasallik qo'zg'atuvchini emas, foydali bakteriyalarni ham o'ldiradi. Sabzavot, meva va don mahsulotlaridagi tolalar esa bu «ichki bog'» uchun oziq.</p>
  <p>Hazmning hammasi biz o'ylamagan holda boshqariladi: ichak devoridagi silliq mushaklar to'lqin kabi qisqarib, ovqatni oldinga suradi, nerv tizimi esa har bir bo'limga qachon qancha suyuqlik chiqarishni «aytadi». Ichak devorida yuz milliondan ortiq nerv hujayrasi bor — shuning uchun uni ba'zan «ikkinchi miya» deyishadi.</p>`},
 {lbl:CH, h:"Qon va qoldiq orasidan — sof sut", html:`
  <p>Fiziologiya hazmning har bir bosqichini biladi. Ammo yaxlit manzara hayratli: tana o'zi yemaydigan narsani — o'tni, donni, boshqa hayvonning go'shtini — parchalab, o'zining tirik to'qimasiga aylantiradi, va bu jarayon zaharni zararsizlantiradi, mikrobni o'ldiradi, o'zini o'zi himoya qiladi.</p>
  <p>Qur'on bunday aylanishning bir misolini — sigir va qo'yning suti — alohida tilga oladi:</p>
  ${AR("وَإِنَّ لَكُمْ فِي الْأَنْعَامِ لَعِبْرَةً ۖ نُّسْقِيكُم مِّمَّا فِي بُطُونِهِ مِن بَيْنِ فَرْثٍ وَدَمٍ لَّبَنًا خَالِصًا سَائِغًا لِّلشَّارِبِينَ")}
  <p><b>Ma'nosi:</b> Chorva hayvonlarida sizlar uchun ibrat bor: Biz sizlarni ularning qornidagi narsalardan — hazm qoldig'i va qon orasidan — ichuvchilar uchun yoqimli, sof sut bilan sug'oramiz. <span class="src">— Nahl, 66</span></p>
  <p>Hazm bo'lgan ozuqadan moddalar qonga o'tadi, qondan esa sut bezlari sutni yasaydi. Ikki «iflos» narsa orasidan sof va yoqimli ichimlik chiqishi — o'tgan darslardagi kimyoviy zavodlarning yana bir mo''jizasi.</p>`},
 {lbl:D, h:"Hazm raqamlarda", deep:true, html:`
  <table class="tbl"><tr><th>Bo'lim</th><th>Ovqat qancha qoladi</th></tr>
   <tr><td>Og'iz va qizilo'ngach</td><td>bir necha daqiqa / soniya</td></tr>
   <tr><td>Oshqozon</td><td>2–4 soat</td></tr>
   <tr><td>Ingichka ichak</td><td>3–6 soat</td></tr>
   <tr><td>Yo'g'on ichak</td><td>10–60 soat</td></tr></table>
  <p>Kuniga bir-bir yarim litr so'lak ajraladi. Oshqozon kislotasining kislotaliligi pH 1,5–3,5 — limon sharbatidan kuchli. Ichakdagi bakteriyalar umumiy og'irligi 200 grammga yaqin, lekin ularning turlari minglab.</p>`},
 {lbl:X, h:"Ozuqani yetkazuvchi", html:`
  <p>Bir burda nondan boshlab, og'izdan yo'g'on ichakkacha bo'lgan yo'lni, kislotani, fermentlarni, o't suyuqligini va ichkaridagi bakteriyalar bog'ini ko'rdik.</p>
  <p>Har bir maxluqning ozig'ini va quvvatini yetkazib, saqlab turuvchi Zotning ismi:</p>
  ${NM(21)}
  ${AR("فَلْيَنظُرِ الْإِنسَانُ إِلَىٰ طَعَامِهِ")}
  <p><b>Ma'nosi:</b> Inson o'z taomiga bir qarasin. <span class="src">— Abasa, 24</span></p>
  <p>Payg'ambarimiz sollallohu alayhi vasallam: «Odam bolasi qornidan yomonroq idishni to'ldirmagan. Uning belini tutib turadigan bir necha luqma kifoya. Agar albatta yeyish kerak bo'lsa, uchdan biri taom, uchdan biri ichimlik, uchdan biri nafas uchun», deganlar (Termiziy 2380, Ibn Moja 3349). Bugun ovqatni shoshmasdan, yaxshilab chaynab yeng — hazm og'izda boshlanadi.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Oziq moddalar asosan qayerda qonga so'riladi?", o:["Oshqozonda","Ingichka ichakda","Yo'g'on ichakda","Og'izda"], a:1},
  {q:"Oshqozon devorini o'z kislotasidan nima himoya qiladi?", o:["Suyak","Shilliq qavat va hujayralarning tez yangilanishi","Yog'","Sochlar"], a:1},
  {q:"Yog'larni maydalovchi o't suyuqligini qaysi a'zo ishlab chiqaradi?", o:["Buyrak","Jigar","Yurak","O'pka"], a:1},
  {q:"Yo'g'on ichakdagi bakteriyalar nima qiladi?", o:["Faqat zarar keltiradi","Tolalarni parchalab, foydali moddalar ishlab chiqaradi","Qonni tozalaydi","Hech narsa"], a:1},
  {q:"«Inson o'z taomiga bir qarasin» — qaysi oyat?", o:["Abasa, 24","Nahl, 66","Nisa, 85","Mulk, 15"], a:0}],
 think:"Tana o'zi bo'lmagan narsani o'zining tirik qismiga aylantiradi. Ruhiy hayotda ham shunday «hazm» bormi — o'qigan, eshitgan narsamiz qanday qilib o'zimizning bir qismimizga aylanadi?"
};
E[21]={ sim:{after:1,id:'digest'}, share:{quote:"Ingichka ichakning so'rish yuzasi o'ttiz kvadrat metrdan oshadi — u sizning qorningizga sig'ib turibdi.", ar:"فَلْيَنظُرِ الْإِنسَانُ إِلَىٰ طَعَامِهِ", mean:"«Inson o'z taomiga bir qarasin» — Abasa, 24"} };

// ================= 22: Jigar va buyrak =================
L[22]={ title:"Tozalovchilar: jigar va buyrak", parts:[
 {lbl:B1, h:"Bir kunda 180 litr", html:`
  <p>Buyraklaringiz musht kattaligidagi ikki a'zo. Shu ikki kichik a'zo har kuni qon plazmasidan bir yuz sakson litrga yaqin suyuqlikni filtrlab o'tkazadi — bu katta vannaning hajmi. Shundan atigi bir yarim litri siydik bo'lib chiqadi, qolgan to'qson to'qqiz foizi qayta qonga qaytariladi.</p>
  <p>O'tgan darsda oziq qonga qanday tushishini ko'rdik. Bugun qonni kim tozalab turishini o'rganamiz.</p>`},
 {lbl:BI, h:"Buyrak — aqlli elak", html:`
  <p>Har bir buyrakda millionga yaqin <b>nefron</b> — mitti filtr bor. Nefronning boshida kapillyarlar chigali turadi: qon bosimi suv, tuz, qand va chiqindilarni undan kichik kapsulaga siqib chiqaradi, katta oqsillar va qon hujayralari esa qonda qoladi. So'ng bu suyuqlik uzun, egri-bugri naychadan o'tadi va naycha devori tanaga kerakli narsalarni — suvni, qandni, tuzlarni — kerakli miqdorda qayta so'rib oladi. Chiqindilar, ortiqcha tuz va suv esa siydik bo'lib ketadi.</p>
  <p>Buyrak faqat chiqindi chiqarmaydi. U qondagi suv va tuz miqdorini, kislotaliligini, qon bosimini boshqaradi, qizil qon hujayralari ishlab chiqarishni buyuradigan gormon va D vitaminining faol shaklini yasaydi.</p>
  <p>Quyidagi tajribada ichgan suv miqdorini o'zgartirib, buyrak qanday javob berishini ko'ring.</p>`},
 {lbl:BI, h:"Jigar — kimyo laboratoriyasi", html:`
  <p>Ko'rganingizdek, kam suv ichsangiz, buyrak suvni tejaydi va siydik quyuq, to'q rangda bo'ladi; ko'p ichsangiz — ortiqchasini chiqaradi. Siydik rangi tananing suv bilan ta'minlanishini ko'rsatuvchi oddiy belgi.</p>
  <p><b>Jigar</b> — tanadagi eng katta ichki a'zo, bir yarim kilogrammga yaqin. Ichakdan so'rilgan barcha qon avval jigardan o'tadi. Jigar zararli moddalarni — spirtni, dori qoldiqlarini, oqsil parchalanishidan chiqqan ammiakni — zararsiz moddalarga aylantiradi. U qandni glikogen ko'rinishida saqlaydi va kerak bo'lganda qonga chiqaradi, qon ivishi uchun oqsillar va o't suyuqligini ishlab chiqaradi. Olimlar uning yuzlab vazifasini sanab chiqqan.</p>
  <p>Jigarning eng hayratli xossasi — qayta tiklanishi. Uning to'rtdan uch qismi olib tashlansa ham, qolgan bo'lagi bir necha oyda deyarli asl hajmigacha o'sadi. Shuning uchun tirik odam o'z jigarining bir qismini yaqiniga hadya qilishi mumkin: ikkalasida ham jigar qayta o'sadi.</p>`},
 {lbl:CH, h:"Poklik — ichkaridan", html:`
  <p>Buyrak ishlamay qolsa, odam sun'iy buyrak — <b>dializ</b> apparatiga ulanadi: haftada uch marta, har safar to'rt soatcha. Bu apparat buyrakning faqat filtrlash ishini qisman bajaradi, gormonlarni ishlab chiqara olmaydi. Jigarning ishini to'liq bajaradigan apparat esa hali yaratilmagan. Tana har kuni indamasdan bajarayotgan ishni eng zamonaviy texnika ham to'liq takrorlay olmaydi.</p>
  <p>Islomda poklik iymonning yarmi deyilgan. Tashqi poklik — tahorat va g'usl — bizning qo'limizda. Ichki poklikni esa tana o'zi, bizning ishtirokimizsiz, har soniyada amalga oshirib turibdi.</p>
  ${AR("إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ الْمُتَطَهِّرِينَ")}
  <p><b>Ma'nosi:</b> Albatta, Alloh tavba qiluvchilarni va poklanuvchilarni sevadi. <span class="src">— Baqara, 222</span></p>
  <p>Oyatda tavba va poklanish yonma-yon keladi: biri qalbni, ikkinchisi tanani tozalaydi. Jigar va buyrak tanani har kuni yangidan tozalagani kabi, tavba eshigi ham har kuni ochiq.</p>`},
 {lbl:D, h:"Tozalovchilar raqamlarda", deep:true, html:`
  <table class="tbl"><tr><th>Ko'rsatkich</th><th>Taxminiy qiymat</th></tr>
   <tr><td>Buyraklar orqali o'tadigan qon</td><td>daqiqasiga ≈ 1,1–1,2 litr (yurak haydaydiganining ≈ 20%)</td></tr>
   <tr><td>Kunlik filtrlanadigan suyuqlik</td><td>≈ 180 litr</td></tr>
   <tr><td>Kunlik siydik</td><td>≈ 1–2 litr</td></tr>
   <tr><td>Nefronlar (bir buyrakda)</td><td>≈ 1 million</td></tr>
   <tr><td>Jigar og'irligi</td><td>≈ 1,4–1,6 kg</td></tr></table>
  <p>Spirtli ichimlik jigar hujayralarini bevosita zaharlaydi: uzoq vaqt ichish jigar to'qimasini chandiq bilan almashtiradi (sirroz) va bunda jigar endi qayta tiklana olmaydi.</p>`},
 {lbl:X, h:"Pok Zot", html:`
  <p>Bir kunda yuz sakson litr filtrlashdan boshlab, buyrakning aqlli elagini va jigarning laboratoriyasini ko'rdik. Ikkalasi ham qonni har lahzada tozalab, bizni ichkaridan pok tutadi.</p>
  <p>Har qanday nuqson va kamchilikdan pok Zotning ismi:</p>
  ${NM(22)}
  ${AR("يُسَبِّحُ لِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ الْمَلِكِ الْقُدُّوسِ الْعَزِيزِ الْحَكِيمِ")}
  <p><b>Ma'nosi:</b> Osmonlardagi va yerdagi narsalar Podshoh, Pok, G'olib va Hikmatli Allohga tasbeh aytadi. <span class="src">— Jumu'a, 1</span></p>
  <p>Payg'ambarimiz: «Poklik iymonning yarmidir», deganlar (Muslim, 223). Bugun kun davomida yetarli suv iching — buyraklaringizga eng oddiy yordam shu.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Buyraklar bir kunda taxminan qancha suyuqlikni filtrlaydi?", o:["1,5 litr","18 litr","180 litr","1800 litr"], a:2},
  {q:"Buyrakning mitti filtri nima deyiladi?", o:["Alveola","Nefron","Neyron","Ribosoma"], a:1},
  {q:"Ichakdan so'rilgan qon avval qaysi a'zodan o'tadi?", o:["Buyrak","Jigar","Yurak","O'pka"], a:1},
  {q:"Jigarning eng hayratli xossalaridan biri qaysi?", o:["Rangini o'zgartirishi","Qayta o'sib tiklanishi","Tovush chiqarishi","Nafas olishi"], a:1},
  {q:"«Alloh tavba qiluvchilarni va poklanuvchilarni sevadi» — qaysi oyat?", o:["Baqara, 222","Jumu'a, 1","Abasa, 24","Nahl, 66"], a:0}],
 think:"Tana har kuni ichkaridan o'zini tozalaydi. Inson ruhiy hayotida o'zini «tozalab» turish uchun nimalar qiladi va nima uchun bu muntazam bo'lishi kerak?"
};
E[22]={ sim:{after:1,id:'kidney'}, share:{quote:"Ikki kichik buyrak har kuni 180 litr suyuqlikni filtrlaydi va 99 foizini qaytarib beradi.", ar:"إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ الْمُتَطَهِّرِينَ", mean:"«Alloh tavba qiluvchilarni va poklanuvchilarni sevadi» — Baqara, 222"} };

// ================= 23: Gormonlar =================
L[23]={ title:"Gormonlar — kimyoviy xabarchilar", parts:[
 {lbl:B1, h:"Qo'rquvning ta'mi", html:`
  <p>Qorong'i ko'chada orqangizdan tez qadam tovushi eshitildi. Bir zumda yuragingiz tez ura boshladi, kaftlaringiz terladi, ko'z qorachig'i kengaydi, mushaklaringiz tarang tortildi. Siz hali hech narsa deb o'ylamadingiz, tana esa allaqachon qochishga yoki himoyaga tayyor.</p>
  <p>Buni bitta modda — <b>adrenalin</b> — qildi. Bugun tananing ikkinchi aloqa tizimini o'rganamiz: nervdan farqli, u sim orqali emas, qon orqali «xat» jo'natadi.</p>`},
 {lbl:BI, h:"Qon orqali yuboriladigan xatlar", html:`
  <p><b>Gormonlar</b> — maxsus bezlar qonga chiqaradigan kimyoviy xabarchilar. Ular qon bilan butun tanaga tarqaladi, lekin faqat o'ziga mos «qulf» — retseptori bor hujayralar ularni «o'qiydi». Masalan, adrenalinni buyrak usti bezlari chiqaradi va u yurak, tomirlar, jigar va mushaklarga bir vaqtda ta'sir qiladi.</p>
  <p>Eng muhim gormonal tizimlardan biri qondagi qandni boshqaradi. Ovqatdan keyin qandimiz ko'tariladi. Oshqozon osti bezi buni sezib, <b>insulin</b> chiqaradi: insulin hujayralarga «eshikni och, qandni ol» deydi va jigarga ortiqchani saqlab qo'yishni buyuradi. Qand tushib ketsa, boshqa gormon — glyukagon — jigarga zaxiradan qand chiqarishni buyuradi. Ikki gormon tarozining ikki pallasi kabi ishlaydi.</p>
  <p>Quyidagi tajribada ovqatdan keyin qon qandi va insulin qanday o'zgarishini kuzating. Keyin insulin ishlamaydigan holatni ko'ring.</p>`},
 {lbl:BI, h:"Ko'p ishning boshqaruvchilari", html:`
  <p>Insulin bo'lmasa yoki hujayralar unga javob bermasa, qand qonda to'planib qoladi — bu <b>qandli diabet</b>. U haqda V bo'limda batafsil gaplashamiz. 1921-yilda Kanadada Banting va Best insulinni ajratib olishgan va bu kashfiyot millionlab odamning hayotini saqlab qoldi.</p>
  <p>Boshqa gormonlar ham hayotning turli tomonlarini boshqaradi. Qalqonsimon bez gormonlari moddalar almashinuvi tezligini belgilaydi: ular kam bo'lsa, odam sovqotadi, holsizlanadi; ko'p bo'lsa, yuragi tez uradi, ozib ketadi. O'sish gormoni bolalikda bo'yni o'stiradi va asosan chuqur uyquda ajraladi. Melatonin qorong'ilikda chiqib, uyquga tayyorlaydi. Oksitotsin ona va bola orasidagi bog'liqlikda, tug'ruq va emizishda ishtirok etadi.</p>
  <p>Bu tizimning ustidan miya ostidagi no'xatdek kichik bez — <b>gipofiz</b> — va uni boshqaruvchi miya qismi nazorat qiladi. Ular boshqa bezlarga «qancha chiqar» degan buyruqni ham gormon orqali beradi.</p>`},
 {lbl:CH, h:"Mikrogrammlarda o'lchangan hayot", html:`
  <p>Gormonlar qonda nihoyatda oz miqdorda bo'ladi: ba'zilari bir litr qonda milliarddan bir gramm atrofida. Ammo shu oz miqdorning ozgina o'zgarishi bo'yni, vaznni, kayfiyatni, uyquni va hatto hayotni o'zgartiradi. Tana bu miqdorlarni har lahzada o'lchab, to'g'rilab turadi: biror gormon ko'paysa, uni chiqargan bez o'zi sekinlaydi — muhandislar bunday tizimni «teskari aloqa» deydi.</p>
  <p>Endokrinologiya bu zanjirlarning ko'pini xaritaga tushirgan. Lekin har bir halqaning o'lchovi aynan hayotga mos qilib qo'yilgani — fizika kitobidagi ${FZ(2,"«hamma narsa o'lchov bilan»")} qoidasining tanadagi eng nozik ko'rinishi.</p>
  ${AR("الَّذِي لَهُ مُلْكُ السَّمَاوَاتِ وَالْأَرْضِ ... وَخَلَقَ كُلَّ شَيْءٍ فَقَدَّرَهُ تَقْدِيرًا")}
  <p><b>Ma'nosi (qisqacha):</b> Osmonlar va yerning mulki Uniki... U har bir narsani yaratdi va uni aniq o'lchov bilan o'lchab qo'ydi. <span class="src">— Furqon, 2</span></p>`},
 {lbl:D, h:"Qon qandi raqamlarda", deep:true, html:`
  <table class="tbl"><tr><th>Holat</th><th>Och qoringa qon qandi (taxminan)</th></tr>
   <tr><td>Me'yor</td><td>3,9–5,5 mmol/l</td></tr>
   <tr><td>Oldingi holat (prediabet)</td><td>5,6–6,9 mmol/l</td></tr>
   <tr><td>Diabet</td><td>7,0 mmol/l va undan yuqori (takroriy tahlilda)</td></tr></table>
  <p>Chegaralar JSST va xalqaro diabet tashkilotlari tavsiyalariga asoslangan; laboratoriya va tashkilotga qarab biroz farq qilishi mumkin. Tashxisni faqat shifokor bir necha tahlil asosida qo'yadi.</p>
  <p>Katta odamning qonida (5 litr) jami 4–5 gramm qand bor — bir choy qoshiqdan kam. Bir stakan shirin gazli ichimlikda esa 25–35 gramm qand: tana uni tezda joylashtirishi uchun insulin keskin ko'tarilishi kerak.</p>`},
 {lbl:X, h:"Hikmatli Zot", html:`
  <p>Qo'rquv lahzasidan boshlab, qon orqali yuboriladigan kimyoviy xatlarni, insulin va glyukagon tarozisini va mikrogrammlarda o'lchangan muvozanatni ko'rdik.</p>
  <p>Har ishni hikmat bilan, o'z o'rnida va o'lchovida qiluvchi Zotning ismi:</p>
  ${NM(23)}
  ${AR("قَالُوا سُبْحَانَكَ لَا عِلْمَ لَنَا إِلَّا مَا عَلَّمْتَنَا ۖ إِنَّكَ أَنتَ الْعَلِيمُ الْحَكِيمُ")}
  <p><b>Ma'nosi:</b> (Farishtalar) dedilar: «Sen poksan! Bizda Sen o'rgatgandan boshqa ilm yo'q. Albatta, Sen O'zing biluvchi, hikmatlisan». <span class="src">— Baqara, 32</span></p>
  <p>Bugun shirin ichimlik o'rniga bir stakan suv iching — oshqozon osti bezingizga bir kunlik dam.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Gormonlar tanada qanday tarqaladi?", o:["Nerv orqali","Qon orqali","Havo orqali","Suyak orqali"], a:1},
  {q:"Qondagi qandni kamaytiruvchi gormon qaysi?", o:["Adrenalin","Insulin","Melatonin","Glyukagon"], a:1},
  {q:"Insulinni qaysi bez ishlab chiqaradi?", o:["Qalqonsimon bez","Oshqozon osti bezi","Gipofiz","Buyrak usti bezi"], a:1},
  {q:"Insulinni birinchi bo'lib ajratib olgan olimlar kim?", o:["Uotson va Krik","Banting va Best","Paster va Kox","Nyuton va Leybnits"], a:1},
  {q:"«U har bir narsani yaratdi va uni aniq o'lchov bilan o'lchab qo'ydi» — qaysi oyat?", o:["Furqon, 2","Baqara, 32","Jumu'a, 1","Qamar, 49"], a:0}],
 think:"Qo'rquvda tana bir zumda o'zini tayyorlaydi. Bu foydali reaksiya qachon zararli bo'lib qolishi mumkin (masalan, doimiy stressda)?"
};
E[23]={ sim:{after:1,id:'glucose'}, share:{quote:"Bir litr qonda milliarddan bir gramm gormon — va u bo'yingizni, uyqungizni, kayfiyatingizni boshqaradi.", ar:"وَخَلَقَ كُلَّ شَيْءٍ فَقَدَّرَهُ تَقْدِيرًا", mean:"«Har bir narsani yaratdi va uni aniq o'lchab qo'ydi» — Furqon, 2"} };

// ================= 24: Miya =================
L[24]={ title:"Miya va asab", parts:[
 {lbl:B1, h:"Bir yarim kilogramm koinot", html:`
  <p>Bosh suyagingiz ichida bir yarim kilogrammcha yumshoq, kulrang-pushti to'qima bor. U sakson olti milliardga yaqin nerv hujayrasidan iborat — Somon Yo'li galaktikasidagi yulduzlar soni bilan taqqoslanadigan son. Har bir neyron minglab boshqalari bilan ulangan va ulanishlar soni yuz trilliondan oshadi.</p>
  <p>Fizika kitobining ${FZ(24,"tanadagi elektr darsida")} neyron signallarini ko'rgan edik. Bugun ular birgalikda nima qilishini o'rganamiz.</p>`},
 {lbl:BI, h:"Bo'limlar va vazifalar", html:`
  <p>Miyaning eng katta qismi — burmalangan <b>katta yarimsharlar po'stlog'i</b>. Unda turli joylar turli ishga ixtisoslashgan: ensa qismi ko'rishga, chakka qismi eshitish va tilga, tepa qismi tegish va fazodagi holatga, peshona qismi esa reja tuzish, qaror qabul qilish va o'zini tutishga javob beradi. Miyacha muvozanat va harakatlarning aniqligini boshqaradi. Miya ustuni nafas, yurak urishi va uyg'oqlik kabi hayotiy ishlarni yuritadi.</p>
  <p>«Odam miyasining faqat o'n foizini ishlatadi» degan gap — afsona. Tasvirlash usullari ko'rsatadiki, kun davomida miyaning deyarli barcha qismlari faol, faqat har biri o'z vaqtida.</p>
  <p>Miyaning eng muhim ishlaridan biri — xotira. Qisqa muddatli xotira bir vaqtda bor-yo'g'i bir necha narsani ushlay oladi. Quyidagi tajribada o'zingiznikini sinab ko'ring.</p>`},
 {lbl:BI, h:"O'zgaradigan miya", html:`
  <p>Ko'pchilik odam bir qarashda yetti atrofida raqamni eslab qoladi. Uzoq muddatli xotira uchun esa miya ma'lumotni takrorlash, tushunish va uyqu orqali mustahkamlaydi: neyronlar orasidagi ulanishlar kuchayadi yoki yangilari hosil bo'ladi.</p>
  <p>Miya hayot davomida o'zgaradi — buni <b>neyroplastiklik</b> deyiladi. Londonda taksi haydovchilarining miyasini o'rganishganda, shaharning murakkab xaritasini yodlagan haydovchilarda xotira va yo'l topish bilan bog'liq qism kattaroq ekani aniqlangan. Yangi til, musiqa asbobi yoki hunar o'rgangan odamning miyasi jismonan o'zgaradi. Miya insultdan keyin ham ba'zi vazifalarni boshqa qismlarga o'tkazib, qisman tiklanadi.</p>
  <p>Qur'onni yod olgan hofizlar — miyaning bu imkoniyatining eng go'zal misollaridan biri: olti mingdan ortiq oyatni so'zma-so'z, yillar davomida xatosiz saqlash.</p>`},
 {lbl:CH, h:"Neyronlardan «men»gacha", html:`
  <p>Nevrologiya miyaning qaysi qismi nima qilishini, neyronlar qanday signal uzatishini juda batafsil biladi. Lekin eng katta savol ochiq: elektr va kimyoviy signallar qanday qilib his qilinadigan tajribaga — qizil rangni ko'rishga, onaning ovozini eshitishga, «men» degan tuyg'uga — aylanadi? Faylasuflar buni «ongning qiyin muammosi» deb atashadi va unga hozircha hech qanday nazariya qoniqarli javob bermagan.</p>
  <p>Qur'on idrok qobiliyatlarini omonat sifatida eslatadi va ulardan so'ralishini aytadi:</p>
  ${AR("وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهِ عِلْمٌ ۚ إِنَّ السَّمْعَ وَالْبَصَرَ وَالْفُؤَادَ كُلُّ أُولَٰئِكَ كَانَ عَنْهُ مَسْئُولًا")}
  <p><b>Ma'nosi:</b> O'zing bilmagan narsaning ortidan ergashma. Albatta, quloq, ko'z va qalb — bularning hammasi haqida so'raladi. <span class="src">— Isro, 36</span></p>
  <p>Oyatning birinchi qismi ilmiy usulning ham asosi: bilmagan narsani bilgandek gapirmaslik. Miyamiz ma'lumotni tez to'ldirib, xulosa chiqarishga moyil — fizika kitobidagi ${FZ(19,"ko'r nuqta")} buning misoli. Shuning uchun dalilsiz gapga ergashmaslik — ham diniy, ham ilmiy odob.</p>`},
 {lbl:D, h:"Miya raqamlarda", deep:true, html:`
  <table class="tbl"><tr><th>Ko'rsatkich</th><th>Taxminiy qiymat</th></tr>
   <tr><td>Neyronlar</td><td>≈ 86 milliard</td></tr>
   <tr><td>Og'irligi</td><td>≈ 1,3–1,4 kg (tana massasining ≈ 2%)</td></tr>
   <tr><td>Energiya sarfi</td><td>tananing ≈ 20%, ≈ 20 vatt</td></tr>
   <tr><td>Nerv signali tezligi</td><td>sekundiga 1 dan 120 metrgacha</td></tr></table>
  <p>Neyronlar sonini 2009-yilda braziliyalik olimlar miya to'qimasini eritib, hujayra yadrolarini sanash usuli bilan aniqlagan. Miya o'zi og'riqni sezmaydi: shuning uchun ba'zi miya operatsiyalari bemor hushida bo'lgan holda o'tkaziladi.</p>`},
 {lbl:X, h:"Hamma narsani qamrab oluvchi", html:`
  <p>Bir yarim kilogramm to'qimadan boshlab, miya bo'limlarini, xotirani, o'zgaradigan miyani va ongning ochiq savolini ko'rdik. Miya olamni o'rganadi, lekin o'zini to'liq tushuna olmaydi.</p>
  <p>Ilmi va qudrati bilan hamma narsani qamrab oluvchi Zotning ismi:</p>
  ${NM(24)}
  ${AR("أَلَا إِنَّهُمْ فِي مِرْيَةٍ مِّن لِّقَاءِ رَبِّهِمْ ۗ أَلَا إِنَّهُ بِكُلِّ شَيْءٍ مُّحِيطٌ")}
  <p><b>Ma'nosi:</b> Ogoh bo'linglar, ular Robbilariga uchrashishdan shubhadadirlar. Ogoh bo'linglar, albatta, U har bir narsani ihota qilguvchidir. <span class="src">— Fussilat, 54</span></p>
  <p>Bugun yangi bir narsani yod oling — bitta oyat, bitta hadis yoki bitta she'r misrasi. Miyangizda hozir yangi ulanishlar paydo bo'ladi.</p>`}
 ],
 quiz:[
  {q:"Inson miyasida taxminan nechta neyron bor?", o:["86 million","86 milliard","86 trillion","8600"], a:1},
  {q:"Reja tuzish va qaror qabul qilishga asosan miyaning qaysi qismi javob beradi?", o:["Ensa qismi","Peshona qismi","Miyacha","Miya ustuni"], a:1},
  {q:"«Odam miyasining faqat 10 foizini ishlatadi» degan gap haqida nima to'g'ri?", o:["To'g'ri","Afsona — miyaning deyarli hamma qismi faol","Faqat bolalarda to'g'ri","Faqat uyquda to'g'ri"], a:1},
  {q:"Miyaning hayot davomida o'zgarish qobiliyati nima deyiladi?", o:["Gomeostaz","Neyroplastiklik","Fotosintez","Migratsiya"], a:1},
  {q:"«Quloq, ko'z va qalb — bularning hammasi haqida so'raladi» — qaysi oyat?", o:["Isro, 36","Fussilat, 54","Nahl, 78","Mulk, 23"], a:0}],
 think:"Miya o'zini o'zi o'rganmoqda, lekin o'zini to'liq tushuna olmaydi. Sizningcha, bu nimani anglatadi?"
};
E[24]={ sim:{after:1,id:'memory'}, share:{quote:"Bosh suyagingizda galaktikadagi yulduzlarcha neyron bor — va ular o'zlarini to'liq tushuna olmaydi.", ar:"إِنَّ السَّمْعَ وَالْبَصَرَ وَالْفُؤَادَ كُلُّ أُولَٰئِكَ كَانَ عَنْهُ مَسْئُولًا", mean:"«Quloq, ko'z va qalb — hammasi haqida so'raladi» — Isro, 36"} };

// ================= 25: Sezgilar =================
L[25]={ title:"Sezgilar", parts:[
 {lbl:B1, h:"Beshdan ko'p", html:`
  <p>Maktabda besh sezgi o'rgatiladi: ko'rish, eshitish, hid, ta'm va tegish. Endi ko'zingizni yuming va burningiz uchiga barmog'ingizni tekkizing. Qo'lingiz qayerdaligini qanday bildingiz? Hech biri — na ko'z, na quloq — yordam bermadi. Bu oltinchi sezgi.</p>
  <p>Ko'rish va eshitishni fizika kitobining ${FZ(19,"ko'z")} va ${FZ(17,"quloq")} darslarida o'rgandik. Bugun qolgan sezgilarni va miyaning ulardan dunyo manzarasini qanday yig'ishini ko'ramiz.</p>`},
 {lbl:BI, h:"Retseptorlar oilasi", html:`
  <p>Har bir sezgi maxsus hujayralar — <b>retseptorlar</b> — bilan boshlanadi. Ular tashqi ta'sirni (nur, tovush, molekula, bosim, harorat) nerv signaliga aylantiradi. <b>Hid</b> uchun burun ichida to'rt yuzga yaqin turdagi retseptor bor: har bir hid ularning bir nechtasini o'ziga xos birikmada ishga tushiradi va miya bu birikmani taniydi. <b>Ta'm</b> til va tanglaydagi ta'm kurtaklari orqali sezildi: shirin, sho'r, nordon, achchiq va umami (go'sht, pishloq ta'mi). Tilning turli qismlari turli ta'mni sezadi degan «til xaritasi» — afsona: har bir qism hammasini sezadi.</p>
  <p>Ovqatning «mazasi» deb biladiganimizning katta qismi aslida hid: tumovda ovqat bemaza tuyulishi shundan. <b>Tegish</b> esa terida bosim, titrash, issiq, sovuq va og'riqni sezuvchi turli retseptorlardan iborat.</p>
  <p>Ichki quloqdagi suyuqlik to'la naychalar boshning aylanishi va og'ishini sezadi — bu <b>muvozanat</b> sezgisi. Mushak va paylardagi retseptorlar har bir a'zo qayerda turganini aytadi — bu boshidagi tajribadagi oltinchi sezgi. Shuningdek, ochlik, chanqoq va ichki a'zolar holatini sezish ham bor.</p>
  <p>Endi miya bu signallarni qanday «talqin» qilishini quyidagi tajribada ko'ring.</p>`},
 {lbl:BI, h:"Ko'rganimiz — talqin", html:`
  <p>Ikki chiziq aynan bir xil uzunlikda edi, lekin ko'zimiz ularni har xil ko'rdi. Bu — miyaning xatosi emas, uning odatiy ishi: u xom signalni emas, tajribaga asoslangan «talqin»ni ko'rsatadi. Odatda bu talqin bizga juda yaxshi xizmat qiladi — masalan, uzoqdagi odamni kichkina emas, uzoqda deb his qilamiz.</p>
  <p>Sezgilar bir-biri bilan ham bog'langan. Gapirayotgan odamning lablari va ovozi biroz mos kelmasa, eshitganimiz o'zgarib qoladi. Muvozanat sezgisi bilan ko'rish mos kelmasa — masalan, mashinada kitob o'qiganda — ko'ngil ayniydi.</p>
  <p>Shuning uchun ilm faqat sezgilarga emas, o'lchov asboblari va takroriy tajribaga tayanadi. Sezgilar — ne'mat, lekin ularning ham chegarasi bor.</p>`},
 {lbl:CH, h:"Guvohlik beradigan teri", html:`
  <p>Sezgilarimiz biz uchun dunyoga ochilgan derazalar. Ularning har biri nima ko'rganini, nima eshitganini, nimaga tekkanini miyaga yetkazadi. Ilm signalning yo'lini kuzata oladi, lekin miyaga kelgan elektr toki qanday qilib «atirgul hidi» yoki «onaning qo'li» tajribasiga aylanishini tushuntira olmaydi.</p>
  <p>Qur'on bu derazalarning oxiratda boshqacha vazifasi borligini aytadi:</p>
  ${AR("حَتَّىٰ إِذَا مَا جَاءُوهَا شَهِدَ عَلَيْهِمْ سَمْعُهُمْ وَأَبْصَارُهُمْ وَجُلُودُهُم بِمَا كَانُوا يَعْمَلُونَ")}
  <p><b>Ma'nosi:</b> Toki ular (do'zaxga) kelganlarida, quloqlari, ko'zlari va terilari ularning qilgan ishlariga qarshi guvohlik beradi. <span class="src">— Fussilat, 20</span></p>
  <p>Oyatda teri alohida tilga olinadi — tegish sezgisi orqali tananing eng katta «guvohi». Sezgilarimiz bugun bizga xizmat qiladi, ertaga esa biz haqimizda guvohlik beradi.</p>`},
 {lbl:D, h:"Sezgilar raqamlarda", deep:true, html:`
  <p>Ta'm kurtaklari soni katta odamda bir necha ming va ular taxminan har ikki haftada yangilanadi. Hid retseptorlari bir necha yuz turda va burun bo'shlig'ining yuqori qismidagi pochta markasidek joyga joylashgan. Barmoq uchida bir kvadrat santimetrda yuzlab tegish retseptori bor, orqada esa ancha kam: shuning uchun barmoq bilan ikki yaqin nuqtani ajratamiz, orqada esa ular bir nuqtadek seziladi.</p>
  <p>Ichki quloqdagi muvozanat a'zosi boshning burchakka og'ishini juda kichik qiymatlarda ham sezadi. Kosmonavtlar vaznsizlikda shu a'zo chalg'igani uchun birinchi kunlarda ko'ngil aynishini boshdan kechiradi.</p>`},
 {lbl:X, h:"Hamma narsaga guvoh", html:`
  <p>Burun uchiga tekkan barmoqdan boshlab, retseptorlar oilasini, miyaning talqinini va sezgilarning chegarasini ko'rdik. Biz dunyoni ko'rish, eshitish, hidlash, tatib ko'rish va ushlab ko'rish bilan taniymiz — va har birining o'z chegarasi bor.</p>
  <p>Hamma narsaga guvoh, hech narsa Undan g'oyib bo'lmaydigan Zotning ismi:</p>
  ${NM(25)}
  ${AR("وَاللَّهُ عَلَىٰ كُلِّ شَيْءٍ شَهِيدٌ")}
  <p><b>Ma'nosi:</b> Alloh har bir narsaga guvohdir. <span class="src">— Mujodala, 6</span></p>
  <p>Bugun ovqatlanganda bir luqmani ko'zni yumib yeng: ta'mi, hidi, harorati va yumshoqligini alohida his qiling. Bir luqmada bir nechta sezgi birgalikda ishlaydi.</p>`}
 ],
 quiz:[
  {q:"Ko'zni yumib ham qo'lingiz qayerdaligini bilish qaysi sezgi?", o:["Ta'm","A'zolar holatini sezish (proprioseptsiya)","Hid","Eshitish"], a:1},
  {q:"Tilning turli qismlari turli ta'mni sezadi degan «til xaritasi» haqida nima to'g'ri?", o:["To'g'ri","Afsona — har bir qism barcha ta'mni sezadi","Faqat bolalarda to'g'ri","Faqat shirin uchun to'g'ri"], a:1},
  {q:"Tumovda ovqat nega bemaza tuyuladi?", o:["Til ishlamaydi","Mazaning katta qismi hiddan keladi","Tishlar og'riydi","Oshqozon ishlamaydi"], a:1},
  {q:"Muvozanat sezgisi a'zosi qayerda joylashgan?", o:["Ko'zda","Ichki quloqda","Burunda","Tizzada"], a:1},
  {q:"«Quloqlari, ko'zlari va terilari guvohlik beradi» — qaysi oyat?", o:["Fussilat, 20","Mujodala, 6","Isro, 36","Yosin, 65"], a:0}],
 think:"Sezgilarimiz ba'zan bizni aldaydi (illyuziyalar). Unda biz biror narsaning haqiqatini qanday aniqlaymiz?"
};
E[25]={ sim:{after:1,id:'illusion'}, share:{quote:"Biz xom signalni emas, miyaning talqinini ko'ramiz.", ar:"وَاللَّهُ عَلَىٰ كُلِّ شَيْءٍ شَهِيدٌ", mean:"«Alloh har bir narsaga guvohdir» — Mujodala, 6"} };

// ================= 26: Ona qornida =================
L[26]={ title:"Ona qornidagi mo''jiza", parts:[
 {lbl:B1, h:"Bitta hujayradan chaqaloqqa", html:`
  <p>5-darsda har birimiz bitta hujayradan boshlanganimizni ko'rgan edik. Endi o'sha yo'lni bosqichma-bosqich kuzatamiz: to'qqiz oyga yaqin vaqtda nuqtadan kichik hujayra uch kilogrammdan ortiq, nafas olishga, emishga, yig'lashga tayyor bolaga aylanadi.</p>
  <p>Bu darsda inson tanasi bo'limini yakunlashdan oldin uning eng boshiga qaytamiz.</p>`},
 {lbl:BI, h:"Haftama-hafta", html:`
  <p>Tuxum hujayra otaning hujayrasi bilan qo'shilgach, hosil bo'lgan bitta hujayra — <b>zigota</b> — bo'lina boshlaydi va bir haftada bachadon devoriga joylashadi. Uchinchi-to'rtinchi haftada kelajak yurak naychasi ura boshlaydi, nerv tizimining asosi — nerv naychasi — hosil bo'ladi. Sakkizinchi haftaga borib barcha asosiy a'zolarning «loyihasi» tayyor bo'ladi, embrion bir yarim santimetrcha keladi. Shundan keyin u <b>homila</b> deb ataladi va asosiy ish — o'sish va yetilish.</p>
  <p>Uchinchi-to'rtinchi oyda barmoq izlari shakllanadi (15-dars). Beshinchi-oltinchi oyda bola tovushlarni eshita boshlaydi, onasining ovozini taniydi. Oxirgi oylarda o'pka yetiladi, miya juda tez o'sadi, teri ostida yog' to'planadi.</p>
  <p>Quyidagi tajribada haftalarni surib, bolaning o'sishini kuzating. (Haftalar shifokorlar odatda hisoblaganidek, oxirgi hayz kunidan sanalgan.)</p>`},
 {lbl:BI, h:"Uch qavatli himoya", html:`
  <p>Bola ona qornida uch qavatli himoyada o'sadi: ona qorin devori, bachadon devori va bolani o'rab turgan suv to'la parda. Suyuqlik uni zarbadan, sovuqdan, siqilishdan saqlaydi va unda bola erkin harakatlanib, mushaklarini mashq qiladi.</p>
  <p>Bola ona bilan <b>yo'ldosh</b> orqali bog'langan. Yo'ldoshda ona va bola qoni aralashmaydi: ular yupqa to'siq orqali kislorod, oziq va antitelalarni almashadi, chiqindilar esa onaga o'tadi. Shuning uchun onaning ovqati, chekishi va ichgan dorilari bolaga ta'sir qiladi.</p>
  <p>Tug'ilganda bir necha daqiqada katta o'zgarishlar bo'ladi: 20-darsda ko'rganimizdek, o'pka birinchi marta havo bilan to'ladi va yurakdagi qon yo'llari o'zgaradi.</p>`},
 {lbl:CH, h:"Kim chizadi?", html:`
  <p>Rivojlanish biologiyasi bu jarayonning ko'p qadamlarini biladi: qaysi gen qachon yoqiladi, qaysi signal hujayraga «sen yurak bo'lasan» yoki «sen ko'z bo'lasan» deydi. Ammo bitta hujayradagi DNK matnidan uch o'lchamli, yuz trillionlab ulanishli miyaga ega tana qanday qilib xatosiz «chiziladi» — bu hamon biologiyaning eng katta sirlaridan biri. Homiladorlik davomida miyada daqiqasiga o'rtacha yuz minglab yangi neyron hosil bo'ladi.</p>
  <p>Qur'on insonning bosqichma-bosqich yaratilishini batafsil bayon qiladi:</p>
  ${AR("ثُمَّ خَلَقْنَا النُّطْفَةَ عَلَقَةً فَخَلَقْنَا الْعَلَقَةَ مُضْغَةً فَخَلَقْنَا الْمُضْغَةَ عِظَامًا فَكَسَوْنَا الْعِظَامَ لَحْمًا ثُمَّ أَنشَأْنَاهُ خَلْقًا آخَرَ ۚ فَتَبَارَكَ اللَّهُ أَحْسَنُ الْخَالِقِينَ")}
  <p><b>Ma'nosi:</b> So'ng nutfani alaqa qildik, alaqani bir parcha go'sht (muzg'a) qildik, u parchani suyaklar qildik, suyaklarga go'sht kiydirdik. So'ngra uni boshqa bir xilqat qilib paydo qildik. Yaratuvchilarning eng go'zali Alloh barakotlidir. <span class="src">— Mu'minun, 14</span></p>
  <p class="note">Bu oyatlarni zamonaviy embriologiya bosqichlari bilan bir-bir taqqoslashga ko'p urinishlar bo'lgan; ularning ba'zilari ilmiy jihatdan bahsli. Bu darsda oyat «ilmiy bashorat» sifatida emas, insonning holatdan holatga o'tkazib yaratilishiga e'tibor qaratish uchun keltirildi. «Boshqa bir xilqat» — mufassirlar aytganidek, ruh puflanib, inson bo'lishi.</p>`},
 {lbl:D, h:"Homila raqamlarda", deep:true, html:`
  <table class="tbl"><tr><th>Hafta</th><th>Taxminiy bo'yi / vazni</th><th>Nima bo'ladi</th></tr>
   <tr><td>6</td><td>≈ 4–6 mm</td><td>yurak uradi (UZIda ko'rinadi)</td></tr>
   <tr><td>10</td><td>≈ 3 sm</td><td>embrion davri tugaydi, barcha a'zolar asosi bor</td></tr>
   <tr><td>20</td><td>≈ 25 sm, ≈ 300 g</td><td>ona harakatini sezadi</td></tr>
   <tr><td>28</td><td>≈ 37 sm, ≈ 1 kg</td><td>ko'z ochib-yumadi</td></tr>
   <tr><td>40</td><td>≈ 50 sm, ≈ 3,3 kg</td><td>tug'ilishga tayyor</td></tr></table>
  <p>Raqamlar o'rtacha; har bir bola o'z sur'atida o'sadi. Homiladorlik davomida muntazam shifokor ko'rigi ona va bola sog'lig'i uchun juda muhim.</p>`},
 {lbl:X, h:"Surat beruvchi", html:`
  <p>Bitta hujayradan boshlab, haftama-hafta o'sishni, uch qavatli himoyani va yo'ldoshni ko'rdik. Har birimiz shu yo'lni bosib, o'ziga xos chehra va barmoq izi bilan dunyoga kelganmiz.</p>
  <p>Har bir maxluqqa o'ziga xos surat va shakl beruvchi Zotning ismi:</p>
  ${NM(26)}
  ${AR("هُوَ الَّذِي يُصَوِّرُكُمْ فِي الْأَرْحَامِ كَيْفَ يَشَاءُ ۚ لَا إِلَٰهَ إِلَّا هُوَ الْعَزِيزُ الْحَكِيمُ")}
  <p><b>Ma'nosi:</b> U sizlarni bachadonlarda xohlaganicha surat beradigan Zotdir. Undan o'zga iloh yo'q, U g'olib va hikmatlidir. <span class="src">— Oli Imron, 6</span></p>
  <p>Bugun onangizga qo'ng'iroq qiling yoki uning duosini oling. Siz uning ichida to'qqiz oy shu mo''jiza bilan o'sgansiz.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Otalik va onalik hujayralari qo'shilgandan keyingi birinchi hujayra nima deyiladi?", o:["Neyron","Zigota","Eritrotsit","Alveola"], a:1},
  {q:"Embrion yuragi taxminan qachon ura boshlaydi?", o:["1-kunda","3–4-haftada","6-oyda","Tug'ilganda"], a:1},
  {q:"Ona va bola o'rtasida modda almashinuvi qaysi a'zo orqali bo'ladi?", o:["Yo'ldosh","Jigar","O'pka","Buyrak"], a:0},
  {q:"Yo'ldoshda ona va bola qoni aralashadimi?", o:["Ha, to'liq","Yo'q, yupqa to'siq orqali almashinadi","Faqat oxirgi oyda","Faqat tug'ilishda"], a:1},
  {q:"«U sizlarni bachadonlarda xohlaganicha surat beradi» — qaysi oyat?", o:["Oli Imron, 6","Mu'minun, 14","Infitor, 8","Zumar, 6"], a:0}],
 think:"Har birimiz bir xil yo'lni bosib, lekin bir-birimizga o'xshamagan holda tug'ilganmiz. Bu xilma-xillik siz uchun nimani anglatadi?"
};
E[26]={ sim:{after:1,id:'fetus'}, share:{quote:"To'qqiz oyda nuqtadan kichik hujayra nafas olishga tayyor chaqaloqqa aylanadi.", ar:"هُوَ الَّذِي يُصَوِّرُكُمْ فِي الْأَرْحَامِ كَيْفَ يَشَاءُ", mean:"«U sizlarni bachadonlarda xohlaganicha surat beradi» — Oli Imron, 6"} };

// ================= 27: Uyqu =================
L[27]={ title:"Uyqu", parts:[
 {lbl:B1, h:"Umrning uchdan biri", html:`
  <p>Agar siz yetmish yil yashasangiz, shundan yigirma uch yilga yaqinini uxlab o'tkazasiz. Uzoq vaqt olimlar uyquni shunchaki «dam olish», tananing o'chib turishi deb o'ylagan. Bugun ma'lum bo'ldiki, uyquda miya va tana juda faol ishlaydi — faqat boshqacha ishni qiladi.</p>
  <p>Inson tanasi bo'limining oxirgi darsida shu kundalik, lekin sirli holatni o'rganamiz.</p>`},
 {lbl:BI, h:"Uyquning sikllari", html:`
  <p>Uyqu bir tekis emas. U taxminan to'qson daqiqalik sikllardan iborat. Har bir siklda avval yengil uyqu, keyin <b>chuqur uyqu</b> keladi: miya to'lqinlari sekinlashadi, odamni uyg'otish qiyin bo'ladi. So'ng <b>REM</b> (ko'z tez harakati) bosqichi keladi: miya uyg'oq paytdagidek faol, ko'zlar yopiq qovoq ostida tez harakatlanadi, eng yorqin tushlar shu bosqichda ko'riladi, mushaklar esa deyarli butunlay bo'shashadi — tushda ko'rganimizni amalda bajarib qo'ymasligimiz uchun.</p>
  <p>Tunning birinchi yarmida chuqur uyqu ko'proq, ikkinchi yarmida — REM. Shuning uchun erta uyg'onib ketish asosan REM uyqusini kamaytiradi.</p>
  <p>Quyidagi tajribada uxlagan soatlaringizni o'zgartirib, nechta to'liq sikl hosil bo'lishini ko'ring.</p>`},
 {lbl:BI, h:"Uyquda nima bo'ladi?", html:`
  <p>Chuqur uyquda tana o'sish gormonini ko'p chiqaradi (23-dars): bolalar shu paytda o'sadi, kattalarning to'qimalari tiklanadi. Miya kun davomida o'rganilganni saralab, muhimini uzoq muddatli xotiraga o'tkazadi — imtihondan oldingi kecha uxlamaslik shuning uchun foydasiz. 2013-yilda olimlar sichqonlarda uyqu paytida miya hujayralari orasidagi bo'shliq kengayib, suyuqlik kunduzi to'plangan chiqindi moddalarni yuvib ketishini ko'rsatgan.</p>
  <p>Uyqusizlik tez ta'sir qiladi: bir kecha uxlamagan odamning diqqati va reaksiyasi ichkilik ichgan odamnikidek pasayadi. Uzoq muddatli uyqu yetishmovchiligi semirish, qandli diabet, yurak kasalliklari va tushkunlik xavfini oshiradi. Kattalarga odatda kechasiga kamida yetti soat uyqu tavsiya etiladi.</p>
  <p>Uyqu-uyg'oqlikni ichki «soat» boshqaradi: u yorug'likka qarab sozlanadi. Kechqurun qorong'ilikda melatonin chiqadi. Telefon ekranining yorqin nuri esa uni kechiktiradi.</p>`},
 {lbl:CH, h:"Kichik o'lim", html:`
  <p>Uyqu haqida ko'p narsa ma'lum bo'lsa ham, asosiy savol ochiq: nima uchun barcha hayvonlar uxlaydi? Uxlayotgan hayvon dushmanga himoyasiz, ovqat izlay olmaydi. Shunga qaramay, uyqu evolyutsiya nazariyasiga ko'ra ham, kuzatuvga ko'ra ham hamma joyda bor — demak, u hayot uchun juda zarur. Lekin uning barcha vazifalari hali to'liq aniqlanmagan.</p>
  <p>Qur'on uyquni o'limga o'xshatadi va ikkisini Allohning ishi sifatida yonma-yon qo'yadi:</p>
  ${AR("اللَّهُ يَتَوَفَّى الْأَنفُسَ حِينَ مَوْتِهَا وَالَّتِي لَمْ تَمُتْ فِي مَنَامِهَا ۖ فَيُمْسِكُ الَّتِي قَضَىٰ عَلَيْهَا الْمَوْتَ وَيُرْسِلُ الْأُخْرَىٰ إِلَىٰ أَجَلٍ مُّسَمًّى")}
  <p><b>Ma'nosi:</b> Alloh jonlarni o'lim vaqtida va o'lmaganini uyqusida oladi. So'ng o'limga hukm qilinganini ushlab qoladi, boshqasini belgilangan muddatgacha qaytarib yuboradi. <span class="src">— Zumar, 42</span></p>
  <p>Har kecha uxlab, har tong uyg'onish — har kungi kichik «o'lim va qayta tirilish». Uyqu ham ne'mat: «Uyqularingizni orom qildik» (Naba, 9 — ma'nosi).</p>`},
 {lbl:D, h:"Uyqu raqamlarda", deep:true, html:`
  <table class="tbl"><tr><th>Yosh</th><th>Tavsiya etilgan uyqu (sutkada)</th></tr>
   <tr><td>Chaqaloq (4–12 oy)</td><td>12–16 soat (kunduzgi bilan)</td></tr>
   <tr><td>Maktab yoshi (6–12)</td><td>9–12 soat</td></tr>
   <tr><td>O'smir (13–18)</td><td>8–10 soat</td></tr>
   <tr><td>Katta odam</td><td>7 soat va undan ko'p</td></tr></table>
  <p>Jadval Amerika uyqu tibbiyoti akademiyasi tavsiyalariga asoslangan. 1964-yilda bir o'smir tajriba sifatida o'n bir kun uxlamagan; bunday tajribalar bugun xavfli deb hisoblanadi va takrorlanmaydi.</p>`},
 {lbl:X, h:"Hayot va o'lim Egasi", html:`
  <p>Umrning uchdan biridan boshlab, uyqu sikllarini, chuqur uyqu va REMni, uyquda miyaning tozalanishi va xotiraning mustahkamlanishini ko'rdik. Har kecha biz jonimizni ixtiyorsiz topshiramiz va har tong u bizga qaytariladi.</p>
  <p>Hayotni ham, o'limni ham O'z qo'lida tutuvchi Zotning ismi:</p>
  ${NM(27)}
  ${AR("هُوَ يُحْيِي وَيُمِيتُ وَإِلَيْهِ تُرْجَعُونَ")}
  <p><b>Ma'nosi:</b> U tiriltiradi va o'ldiradi va Unga qaytarilasizlar. <span class="src">— Yunus, 56</span></p>
  <p>Payg'ambarimiz uxlashdan oldin «Bismika Allohumma amutu va ahyo» — «Allohim, Sening isming bilan o'laman va tirilaman», uyg'onganda esa «Bizni o'ldirgandan keyin tiriltirgan Allohga hamd bo'lsin, qaytish Ungadir» deb aytganlar (Buxoriy rivoyati). Shu bilan inson tanasi bo'limi tugadi. Bugun kechasi telefonni uxlashdan bir soat oldin chetga qo'ying va shu duoni o'qib yoting.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Bitta uyqu sikli taxminan qancha davom etadi?", o:["10 daqiqa","90 daqiqa","4 soat","8 soat"], a:1},
  {q:"Eng yorqin tushlar asosan qaysi bosqichda ko'riladi?", o:["Chuqur uyquda","REM uyqusida","Uyg'oq paytda","Uyquga ketishda"], a:1},
  {q:"O'sish gormoni asosan qachon ko'p chiqadi?", o:["Chuqur uyquda","Ovqatlanganda","Yugurganda","Tushlikda"], a:0},
  {q:"Kattalarga kechasiga odatda kamida qancha uyqu tavsiya etiladi?", o:["4 soat","5 soat","7 soat","12 soat"], a:2},
  {q:"«Alloh jonlarni o'lim vaqtida va o'lmaganini uyqusida oladi» — qaysi oyat?", o:["Zumar, 42","Yunus, 56","Naba, 9","Rum, 23"], a:0}],
 think:"Har kecha biz o'z ixtiyorimizsiz uxlaymiz va uyg'onishimiz bizga bog'liq emas. Bu fikr kechki va ertalabki kayfiyatingizni qanday o'zgartirishi mumkin?"
};
E[27]={ sim:{after:1,id:'sleep'}, share:{quote:"Har kecha jonimizni ixtiyorsiz topshiramiz va har tong u bizga qaytariladi.", ar:"اللَّهُ يَتَوَفَّى الْأَنفُسَ حِينَ مَوْتِهَا وَالَّتِي لَمْ تَمُتْ فِي مَنَامِهَا", mean:"«Alloh jonlarni o'lim vaqtida va o'lmaganini uyqusida oladi» — Zumar, 42"} };

// ================= Qo'shimchalar =================
Object.assign(BIO.KEY,{
 21:"Ovqat og'izdan ichakkacha parchalanib, ingichka ichakda qonga so'riladi; ichakdagi bakteriyalar ham hazmda qatnashadi.",
 22:"Buyrak kuniga 180 litrni filtrlab, 99 foizini qaytaradi; jigar zaharni zararsizlantiradi va qayta o'sa oladi.",
 23:"Gormonlar qon orqali tarqaladigan kimyoviy xabarchilar; insulin va glyukagon qon qandini muvozanatda ushlaydi.",
 24:"86 milliard neyronli miya hayot davomida o'zgaradi; ongning o'zi ilmda ochiq savol.",
 25:"Sezgilar beshdan ko'p; miya xom signalni emas, o'z talqinini ko'rsatadi.",
 26:"Bitta hujayra to'qqiz oyda uch qavatli himoyada, yo'ldosh orqali oziqlanib, chaqaloqqa aylanadi.",
 27:"Uyqu 90 daqiqalik sikllardan iborat; unda tana tiklanadi, xotira mustahkamlanadi, miya tozalanadi."
});
BIO.SECSUM[3]="To'rtinchi bo'limda inson tanasini boshdan oyoq o'rgandik. Hujayralar to'qima, a'zo va tizimga birlashib, yuzlab ko'rsatkichni muvozanatda ushlaydi. Teri himoya qiladi, suyak va mushak harakatlantiradi, yurak va qon oziq va kislorodni tashiydi, o'pka nafas oladi, ichak hazm qiladi, jigar va buyrak tozalaydi, gormonlar va miya boshqaradi, sezgilar dunyoni taniydi. Bularning hammasi bitta hujayradan ona qornida qurilgan va har kecha uyquda tiklanadi. Biz bu tizimlarning birortasini ham o'zimiz boshqarmaymiz.";
Object.assign(BIO.PLUS,{
 21:{qiyos:`<p>Hazm — «demontaj va qayta yig'ish». Eski uyni buzib, g'ishtlarini saralab, yangi uy qurish kabi: tana boshqa tirik mavjudotning oqsilini aminokislotalarga ajratadi va ulardan o'z oqsilini quradi. Qog'ozni qayta ishlash zavodi ham eski qog'ozni tolalarga ajratib, yangisini yasaydi.</p><p><b>Qiyos qayerda tugaydi:</b> zavodda xom ashyo saralanib keladi, ishchilar mashinalarni boshqaradi. Ichakda esa hammasi aralash keladi va hech kim boshqarmasdan, kerakli ferment kerakli joyda, kerakli miqdorda chiqadi.</p>`,
  masala:[
   {q:"Ingichka ichakning so'rish yuzasi 32 m². Bu necha kvadrat metrli xonaga teng (masalan, 4 m × 8 m)?", a:"4 × 8 = 32 m² — o'rtacha xona yoki sinf xonasining yarmidek."},
   {q:"Kuniga 1,5 litr so'lak ajraladi. Bir yilda qancha bo'ladi?", a:"1,5 × 365 ≈ 548 litr — yarim tonnadan ko'p."},
   {q:"Ovqat oshqozonda 3 soat, ingichka ichakda 5 soat, yo'g'on ichakda 30 soat qoldi. Jami necha soat yo'l bosdi?", a:"3 + 5 + 30 = 38 soat — bir yarim kundan ko'p."}]},
 22:{qiyos:`<p>Buyrak — «hammasini olib, keraklisini qaytarish» usulidagi filtr. Uyni tozalashda ham ba'zan hamma narsani chiqarib, keraklisini qayta joylaymiz. Kutubxona ham kitoblarni tekshirib, eskirganini hisobdan chiqaradi. Jigar esa zavodning chiqindilarni zararsizlantirish sexiga o'xshaydi.</p><p><b>Qiyos qayerda tugaydi:</b> sex buzilsa, uni ta'mirlash kerak. Jigar esa to'rtdan bir qismi qolsa ham o'zini qayta o'stiradi. Dializ apparati esa buyrakning faqat bir qismini bajara oladi.</p>`,
  masala:[
   {q:"Buyrak kuniga 180 litr filtrlaydi va 1,5 litr siydik chiqaradi. Necha foizi qaytariladi?", a:"(180 − 1,5) ÷ 180 ≈ 0,992, ya'ni 99,2 foiz."},
   {q:"Ikki buyrakda jami 2 million nefron. Har bir nefron kuniga o'rtacha qancha suyuqlik filtrlaydi?", a:"180 litr = 180 000 ml. 180 000 ÷ 2 000 000 = 0,09 ml — har bir mitti filtr kuniga bir necha tomchi."},
   {q:"Jigar 1,5 kg. Jarrohlikda 60 foizi olib tashlansa, qancha qoladi?", a:"1,5 × 0,4 = 0,6 kg. Bir necha oyda u deyarli asl hajmiga qaytadi."}]},
 23:{qiyos:`<p>Gormonal tizim — «termostat va radio» birikmasi. Konditsioner xona haroratini o'lchaydi va kerak bo'lganda yoqiladi-o'chiriladi — bu teskari aloqa. Radio esa bir vaqtda butun shaharga xabar tarqatadi, lekin faqat o'sha to'lqinga sozlangan priyomniklar uni eshitadi — gormon ham faqat retseptori bor hujayraga ta'sir qiladi.</p><p><b>Qiyos qayerda tugaydi:</b> konditsioner bitta ko'rsatkichni boshqaradi. Tanada esa yuzlab gormon bir-biriga bog'liq holda, bir vaqtning o'zida yuzlab ko'rsatkichni muvozanatda ushlaydi.</p>`,
  masala:[
   {q:"5 litr qonda 4,5 gramm qand bor. Bir litrda qancha?", a:"4,5 ÷ 5 = 0,9 gramm litrda. (Bu ≈ 5 mmol/l ga to'g'ri keladi — me'yor.)"},
   {q:"Bir stakan shirin ichimlikda 30 g qand bor. Bu qondagi umumiy qanddan (4,5 g) necha barobar ko'p?", a:"30 ÷ 4,5 ≈ 6,7 barobar. Tana uni tezda joylashtirishi kerak — insulin keskin ko'tariladi."},
   {q:"Och qoringa qon qandi 6,2 mmol/l chiqdi. Jadvalga ko'ra bu qaysi oraliqqa kiradi?", a:"5,6–6,9 oraliq — oldingi holat (prediabet). Tashxisni faqat shifokor qo'shimcha tahlillar asosida qo'yadi."}]},
 24:{qiyos:`<p>Miya ko'pincha kompyuterga o'xshatiladi: xotira, protsessor, kirish-chiqish qurilmalari. Shahar xaritasiga ham o'xshaydi: har bir mahallaning o'z vazifasi bor, yo'llar ularni bog'laydi. Ko'p ishlatiladigan yo'l kengaytiriladi — miyada ham ko'p ishlatilgan ulanish kuchayadi.</p><p><b>Qiyos qayerda tugaydi:</b> kompyuter hisoblaydi, lekin nima hisoblayotganini «his» qilmaydi. Miya esa nafaqat hisoblaydi — u ko'radi, quvonadi, sevadi, «men» deydi. Bu tajribaning qayerdan kelishini hech bir kompyuter qiyosi tushuntira olmaydi.</p>`,
  masala:[
   {q:"Miya tana massasining 2 foizini tashkil qiladi, lekin energiyaning 20 foizini ishlatadi. Bir kilogramm miya bir kilogramm tananing o'rtachasidan necha barobar ko'p energiya ishlatadi?", a:"20 ÷ 2 = 10 barobar."},
   {q:"Nerv signali 100 m/s tezlikda yuradi. Oyoq uchidan miyagacha 1,8 m bo'lsa, signal qancha vaqtda yetadi?", a:"1,8 ÷ 100 = 0,018 soniya — 18 millisekund."},
   {q:"Qisqa muddatli xotira 7 ta raqamni ushlasa, 21 xonali raqamni eslab qolish uchun uni nechta guruhga bo'lish qulay?", a:"21 ÷ 7 = 3 guruh. Telefon raqamlari shuning uchun guruh-guruh yoziladi."}]},
 25:{qiyos:`<p>Sezgilar — «turli tildagi tarjimonlar». Har bir retseptor o'z «tilidagi» xabarni (nur, tovush, molekula, bosim) bitta umumiy tilga — nerv signaliga tarjima qiladi. Xalqaro majlisda ham turli tildagi nutqlar bitta tilga tarjima qilinib, raisga yetkaziladi.</p><p><b>Qiyos qayerda tugaydi:</b> majlis raisi tarjimani eshitib, ma'nosini tushunadi. Miyada esa «rais» qayerda o'tirgani noma'lum: signallar qanday qilib tajribaga aylanishi ochiq savol.</p>`,
  masala:[
   {q:"Hidning 400 turdagi retseptoridan har bir hid 3 tasini ishga tushiradi deb faraz qilaylik. Taxminan nechta xil birikma bo'lishi mumkin? (400 × 399 × 398 ÷ 6)", a:"≈ 10,6 million. Shuning uchun inson juda ko'p hidni ajrata oladi."},
   {q:"Ta'm kurtaklari har 14 kunda yangilanadi. Bir yilda taxminan necha marta?", a:"365 ÷ 14 ≈ 26 marta."},
   {q:"Myuller-Layer illyuziyasida ikki chiziq 10 sm dan. Ko'pchilik birini 12 sm, ikkinchisini 9 sm deb baholadi. Farq necha foiz «ko'rinadi»?", a:"(12 − 9) ÷ 10 = 0,3, ya'ni 30 foiz farq — haqiqatda esa farq nol."}]},
 26:{qiyos:`<p>Ona qornidagi rivojlanish — «bitta urug'dan daraxt» kabi (7-dars). Qurilishda ham avval poydevor, keyin karkas, keyin devor va pardoz bo'ladi: embrion davrida «karkas» — barcha a'zolar asosi — sakkiz-o'n haftada quriladi, keyingi oylar o'sish va pardoz.</p><p><b>Qiyos qayerda tugaydi:</b> binoni ishchilar chizma bo'yicha tashqaridan quradi. Bola esa ichkaridan, o'z-o'zidan quriladi va chizmaning o'zi har bir hujayraning ichida saqlanadi.</p>`,
  masala:[
   {q:"Chaqaloq 3,3 kg tug'ildi. 20-haftada u 0,3 kg edi. Oxirgi 20 haftada necha barobar og'irlashgan?", a:"3,3 ÷ 0,3 = 11 barobar."},
   {q:"Homiladorlik 40 hafta. Bu necha kun va taxminan necha oy?", a:"40 × 7 = 280 kun ≈ 9 oy va bir necha kun."},
   {q:"Miyada daqiqasiga o'rtacha 250 000 neyron hosil bo'lsa, bir soatda nechta?", a:"250 000 × 60 = 15 million neyron soatiga."}]},
 27:{qiyos:`<p>Uyqu — «tungi ta'mirlash smenasi». Shahar ko'chalari tunda yuviladi, metro tunda ta'mirlanadi, do'konlar yopilib, omborlar to'ldiriladi. Kompyuter ham ba'zan qayta yuklanib, yangilanishlarni o'rnatadi.</p><p><b>Qiyos qayerda tugaydi:</b> tungi smenani rahbar tashkil qiladi va ishchilar biladi. Uyquda esa ta'mirlash biz bexabar holda, o'zimiz ixtiyorsiz «o'chib» qolganimizda o'z-o'zidan amalga oshadi.</p>`,
  masala:[
   {q:"Uyqu sikli 90 daqiqa. 7,5 soat uyquda nechta to'liq sikl bor?", a:"7,5 × 60 = 450 daqiqa. 450 ÷ 90 = 5 ta sikl."},
   {q:"70 yillik umrning uchdan biri uyqu bo'lsa, necha yil uxlab o'tadi?", a:"70 ÷ 3 ≈ 23 yil."},
   {q:"Siz soat 23:30 da yotdingiz va uxlab qolish 15 daqiqa oldi. 5 ta to'liq sikldan keyin uyg'onish uchun budilnikni necha ga qo'yish kerak?", a:"23:45 + 7 soat 30 daqiqa = 07:15."}]}
});
Object.assign(BIB,{
  helander:"H. Helander, L. Fändriks, «Surface area of the digestive tract — revisited», Scand. J. Gastroenterol., 2014.",
  banting:"F. Banting, C. Best, insulinni ajratib olish, 1921–1922; Fiziologiya va tibbiyot bo'yicha Nobel mukofoti, 1923.",
  azevedo:"F. Azevedo va boshq., «Equal numbers of neuronal and nonneuronal cells make the human brain...», J. Comp. Neurol., 2009.",
  maguire:"E. Maguire va boshq., «Navigation-related structural change in the hippocampi of taxi drivers», PNAS, 2000.",
  miller:"G. Miller, «The Magical Number Seven, Plus or Minus Two», Psychological Review, 1956.",
  moore:"K. Moore, T. Persaud, «The Developing Human» (Rivojlanayotgan inson), embriologiya darsligi.",
  xie:"L. Xie va boshq., «Sleep drives metabolite clearance from the adult brain», Science, 2013.",
  aasm:"Amerika uyqu tibbiyoti akademiyasi (AASM) uyqu davomiyligi bo'yicha tavsiyalari, 2015–2016.",
  ada:"Amerika diabet assotsiatsiyasi (ADA) va JSST qon qandi mezonlari."
});
BIO.BIBKEYS.push('helander','banting','azevedo','maguire','miller','moore','xie','aasm','ada');
Object.assign(BIO.SOURCES,{
 21:[["quran","Nahl, 66; Abasa, 24; Nisa, 85"],["hadisuz","Termiziy 2380; Ibn Moja 3349"],["helander"],["sender16"],["guyton"]],
 22:[["quran","Baqara, 222; Jumu'a, 1"],["muslim","223-hadis"],["guyton"]],
 23:[["quran","Furqon, 2; Baqara, 32"],["banting"],["ada"],["who"],["guyton"]],
 24:[["quran","Isro, 36; Fussilat, 54"],["azevedo"],["maguire"],["miller"],["guyton"]],
 25:[["quran","Fussilat, 20; Mujodala, 6"],["guyton"]],
 26:[["quran","Mu'minun, 12–14; Oli Imron, 6"],["moore"]],
 27:[["quran","Zumar, 42; Naba, 9; Yunus, 56"],["bukhari","uxlash duosi rivoyati"],["xie"],["aasm"]]
});
BIO.GLOSS.push(
 ["Gipofiz","Miya ostidagi, boshqa bezlarni boshqaruvchi kichik bez. (Biologiya, 23)"],
 ["Gormon","Qon orqali tarqaladigan kimyoviy xabarchi modda. (Biologiya, 23)"],
 ["Insulin","Qon qandini kamaytiruvchi, oshqozon osti bezi gormoni. (Biologiya, 23)"],
 ["Mikrobiota","Tanada (asosan ichakda) yashovchi foydali mikroblar jamoasi. (Biologiya, 21)"],
 ["Nefron","Buyrakning mitti filtri. (Biologiya, 22)"],
 ["Neyroplastiklik","Miyaning tajriba va o'rganish bilan o'zgarish qobiliyati. (Biologiya, 24)"],
 ["Retseptor","Ta'sirni nerv signaliga aylantiruvchi hujayra yoki molekula. (Biologiya, 25)"],
 ["REM uyqusi","Ko'z tez harakatlanadigan, tush ko'riladigan uyqu bosqichi. (Biologiya, 27)"],
 ["Yo'ldosh","Ona va homila o'rtasida modda almashinuvini ta'minlovchi a'zo. (Biologiya, 26)"],
 ["Zigota","Urug'lanishdan keyingi birinchi hujayra. (Biologiya, 26)"]
);
})();
