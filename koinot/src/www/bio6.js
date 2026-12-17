// Biologiya va tibbiyot — V bo'lim: Kasallik qanday paydo bo'ladi (28–33-darslar)
(function(){
const B1="Boshlanishi", BI="Tibbiyot", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=BIO.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const FZ=(n,t)=>`<a href="#fizika/dars-${n}">${t}</a>`;
const BL=(n,t)=>`<a href="#bio/dars-${n}">${t}</a>`;
const L=BIO.LESSONS, E=BIO.EXTRAS;
const MED=`<p class="note">Bu dars kasallik qanday paydo bo'lishini tushuntiradi, tashxis yoki davolanish bo'yicha maslahat emas. Belgilar sezsangiz, shifokorga murojaat qiling.</p>`;
Object.assign(BIO.NAMES,{
  28:["الْحَفِيظُ","Al-Hafiz","Hamma narsani asrab, qo'riqlab turuvchi"],
  29:["الْعَدْلُ","Al-Adl","Har narsani adolat bilan o'z o'rniga qo'yuvchi"],
  30:["الْمُؤْمِنُ","Al-Mu'min","Omonlik beruvchi, xavfdan saqlovchi"],
  31:["اللَّطِيفُ","Al-Latif","Nozik yo'llar bilan, bilinmasdan yaxshilik yetkazuvchi"],
  32:["الرَّحِيمُ","Ar-Rahim","Bandalariga alohida mehr ko'rsatuvchi"],
  33:["الْحَسِيبُ","Al-Hasib","Har bir narsaning hisobini oluvchi va kifoya qiluvchi"]
});

// ================= 28: Immunitet =================
L[28]={ title:"Immunitet — ichki qo'riqchi", parts:[
 {lbl:B1, h:"Har kuni bo'ladigan urush", html:`
  <p>Bugun nafas olgan havongizda, tekkan eshik dastasida, yegan nonda son-sanoqsiz mikrob bor edi. Ularning ko'pi zararsiz, lekin ba'zilari kasallik qo'zg'ata oladi. Shunga qaramay, siz ko'pincha sog'lom yurasiz. Chunki tanangizda kechayu kunduz to'xtamaydigan qo'riqchilar armiyasi bor.</p>
  <p>Bu bo'limda kasallik qanday paydo bo'lishini o'rganamiz. Avval tanani nima himoya qilishini bilib olaylik.</p>`},
 {lbl:BI, h:"Ikki qavatli mudofaa", html:`
  <p>Birinchi qavat — <b>tug'ma immunitet</b>. U har qanday begona narsaga darhol javob beradi. Teri va shilliq pardalar (15-dars) devor vazifasini bajaradi. Oshqozon kislotasi, ko'z yoshi va so'lakdagi fermentlar mikroblarni o'ldiradi. Devordan o'tgan mikrobni esa «yeyuvchi hujayralar» — <b>neytrofillar</b> va <b>makrofaglar</b> — qidirib topib, yutib yuboradi.</p>
  <p>Ikkinchi qavat — <b>orttirilgan immunitet</b>. U sekinroq ishga tushadi, lekin juda aniq nishonga oladi. <b>B-limfotsitlar</b> antitela ishlab chiqaradi: antitela — har bir mikrobning o'ziga xos qismiga aniq mos keladigan «kalit». <b>T-limfotsitlar</b> esa mikrob kirib olgan hujayralarni topib yo'q qiladi va butun javobni boshqaradi.</p>
  <p>Eng muhim xususiyat — <b>xotira</b>. Bir marta yengilgan mikrob tanada «eslab qolinadi». U ikkinchi marta kirganda javob tez va kuchli bo'ladi va ko'pincha odam kasal bo'lganini sezmaydi ham. Quyidagi tajribada birinchi va ikkinchi yuqtirishni solishtiring.</p>`},
 {lbl:BI, h:"Milliardlab kalit", html:`
  <p>Tajriba ko'rsatdi: birinchi uchrashuvda orttirilgan immunitet bir haftacha «o'rganadi» va mikrob shu vaqt ichida ko'payib olib, odamni kasal qiladi. Ikkinchi marta esa xotira hujayralari bir-ikki kunda javob beradi va mikrob kuchga kira olmaydi. Vaksina aynan shu xotirani xavfsiz yo'l bilan hosil qiladi (30-dars).</p>
  <p>Immun tizimi hali hech qachon ko'rmagan mikrobni qanday taniydi? 1970-yillarda yapon olimi Susumu Tonegava javobni topdi va Nobel mukofotini oldi: B-limfotsit yetilayotganda antitela genining bo'laklari tasodifiy tarzda qaytadan «yig'iladi». Natijada har bir limfotsit o'ziga xos kalitga ega bo'ladi va tanada milliardlab turli kalit oldindan tayyor turadi. Mikrob kirganda unga mos kalitli hujayra topiladi va tez ko'paytiriladi.</p>
  <p>Immunitet o'zining hujayralariga hujum qilmasligi ham kerak. Buning uchun yosh limfotsitlar maxsus «maktab»dan — ko'krak bezi (timus) va suyak iligidan o'tadi: o'z tanasiga qarshi kalitli hujayralar shu yerda saralab yo'q qilinadi. Bu saralash buzilsa, autoimmun kasalliklar paydo bo'ladi (36-dars).</p>`},
 {lbl:CH, h:"O'zini va begonani ajratish", html:`
  <p>Immunologiya tizimning qismlarini batafsil o'rgangan. Lekin uning yaxlit ishi hayratli: u millionlab begona narsalarni taniydi, o'z tanasini esa tanimaydi; ona qornidagi bolani — yarmi otadan kelgan «begona» to'qimani — to'qqiz oy hujum qilmasdan asraydi; foydali ichak bakteriyalariga tegmaydi, zararlilarini esa quvadi. Har bir qaror milliardlab hujayra o'rtasidagi «kelishuv»dan chiqadi va ularning hech biri butun manzarani bilmaydi.</p>
  <p>Qur'on insonning ko'rinmas qo'riqchilari borligini aytadi:</p>
  ${AR("لَهُ مُعَقِّبَاتٌ مِّن بَيْنِ يَدَيْهِ وَمِنْ خَلْفِهِ يَحْفَظُونَهُ مِنْ أَمْرِ اللَّهِ")}
  <p><b>Ma'nosi:</b> Uning (insonning) oldidan va ortidan navbatma-navbat keladigan (farishtalar) bor, ular uni Allohning amri bilan qo'riqlaydilar. <span class="src">— Ra'd, 11</span></p>
  <p class="note">Mufassirlar bu oyatdagi qo'riqchilarni farishtalar deb izohlagan; oyat immunitet haqida emas. Biz uni bu yerda qo'riqlashning ko'p qavatli ekaniga — ko'rinmas va ko'rinadigan himoyalarga — e'tibor qaratish uchun keltirdik.</p>`},
 {lbl:D, h:"Immunitet raqamlarda", deep:true, html:`
  <p>Bir mikrolitr qonda 4 000–10 000 leykotsit bor (19-dars) va ularning yarmidan ko'pi neytrofillar. Neytrofil bir necha soatdan bir necha kungacha yashaydi; suyak iligi kuniga yuz milliardga yaqin yangisini chiqaradi. Yiring — jang maydonida halok bo'lgan neytrofillar to'plami.</p>
  <p>Tanadagi limfa tugunlari — immun hujayralarining «shtab»lari. Kasallik paytida bo'yin yoki qo'ltiq ostidagi tugunlar kattalashib og'rishi u yerda jang ketayotganini bildiradi.</p>`},
 {lbl:X, h:"Asrab turuvchi", html:`
  <p>Har kungi ko'rinmas urushdan boshlab, ikki qavatli mudofaani, milliardlab kalitni va xotirani ko'rdik. Tana har lahzada begonani tanib, o'zini asraydi.</p>
  <p>Hamma narsani asrab, qo'riqlab turuvchi Zotning ismi:</p>
  ${NM(28)}
  ${AR("فَاللَّهُ خَيْرٌ حَافِظًا ۖ وَهُوَ أَرْحَمُ الرَّاحِمِينَ")}
  <p><b>Ma'nosi:</b> Alloh eng yaxshi saqlovchidir va U rahm qiluvchilarning eng rahmlisidir. <span class="src">— Yusuf, 64</span></p>
  <p>Immunitetni kuchaytiradigan «sehrli dori» yo'q. Uni yetarli uyqu (27-dars), to'g'ri ovqat, harakat va o'z vaqtida vaksina qo'llab-quvvatlaydi.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Mikrobni darhol, har qanday begona narsaga qarshi javob beradigan himoya qaysi?", o:["Tug'ma immunitet","Orttirilgan immunitet","Vaksina","Antibiotik"], a:0},
  {q:"Antitelalarni qaysi hujayralar ishlab chiqaradi?", o:["Eritrotsitlar","B-limfotsitlar","Trombotsitlar","Neyronlar"], a:1},
  {q:"Ikkinchi yuqtirishda javob nega tezroq bo'ladi?", o:["Mikrob zaiflashgani uchun","Immun xotira hujayralari tufayli","Harorat pastligi uchun","Tasodifan"], a:1},
  {q:"Antitelalar xilma-xilligining sirini ochgan olim kim?", o:["Paster","Susumu Tonegava","Jenner","Fleming"], a:1},
  {q:"«Alloh eng yaxshi saqlovchidir» — qaysi oyat?", o:["Yusuf, 64","Ra'd, 11","Baqara, 255","Hashr, 23"], a:0}],
 think:"Immunitet «o'zini» va «begona»ni ajratadi. Inson jamiyatida bu ajratish qachon foydali va qachon zararli bo'lishi mumkin?"
};
E[28]={ sim:{after:1,id:'immune'}, share:{quote:"Tanada milliardlab turli «kalit» oldindan tayyor turadi — hali ko'rilmagan mikroblar uchun.", ar:"فَاللَّهُ خَيْرٌ حَافِظًا", mean:"«Alloh eng yaxshi saqlovchidir» — Yusuf, 64"} };

// ================= 29: Mikroblar =================
L[29]={ title:"Mikroblar: do'st va dushman", parts:[
 {lbl:B1, h:"Qo'l yuvishning tarixi", html:`
  <p>1847-yilda Vena shifoxonasida vengriyalik shifokor Ignats Zemmelveys g'alati narsani payqadi: shifokorlar ishlaydigan tug'ruq bo'limida onalar tug'ruqdan keyingi isitmadan doyalar ishlaydigan bo'limdagiga qaraganda bir necha barobar ko'p o'lardi. Shifokorlar esa ko'pincha murdalarni yorgandan keyin to'g'ridan-to'g'ri tug'ruqqa kelardi.</p>
  <p>U shifokorlarga qo'llarini xlorli suvda yuvishni buyurdi va o'lim keskin kamaydi. O'sha paytda hech kim mikroblar haqida bilmasdi va hamkasblari uni masxara qilishdi. Bugun esa qo'l yuvish — tibbiyotdagi eng ko'p hayot saqlagan odatlardan biri.</p>`},
 {lbl:BI, h:"Ko'zga ko'rinmas olam", html:`
  <p>Mikroblarni birinchi bo'lib XVII asrda gollandiyalik savdogar Antoni van Levenguk o'zi yasagan mikroskopda ko'rdi va ularni «hayvonchalar» deb atadi. Ularning kasallik qo'zg'atishi esa XIX asr oxirida Lui Paster va Robert Kox ishlari bilan isbotlandi. Kox 1882-yilda sil kasalligining bakteriyasini topdi va qaysi mikrob qaysi kasallikni qo'zg'atishini isbotlash qoidalarini ishlab chiqdi.</p>
  <p>Mikroblar har xil. <b>Bakteriyalar</b> — bitta hujayrali tirik mavjudotlar (1-dars). <b>Viruslar</b> — hujayrasiz, faqat begona hujayra ichida ko'payadigan zarralar. <b>Zamburug'lar</b> va <b>parazitlar</b> ham kasallik qo'zg'atishi mumkin. Antibiotiklar faqat bakteriyalarga ta'sir qiladi, viruslarga emas: shuning uchun shamollash va grippda antibiotik foyda bermaydi (44-dars).</p>
  <p>Quyidagi tajribada Zemmelveys ko'rgan raqamlarni ko'ring.</p>`},
 {lbl:BI, h:"Ko'pchilik — do'st", html:`
  <p>Raqamlar aniq gapiradi: qo'l yuvish joriy qilingandan keyin shifokorlar bo'limidagi o'lim o'n foizdan bir foizga yaqin tushdi. Bitta oddiy odat ko'plab onaning hayotini saqlab qoldi.</p>
  <p>Ammo mikroblarni faqat dushman deb bilish xato. Kasallik qo'zg'atadigan mikroblar — juda kichik ozchilik. Tuproqdagi bakteriyalar o'lik moddani parchalab, o'simliklarga oziq qaytaradi (13-dars). Ba'zilari havodagi azotni tuproqqa bog'laydi. Qatiq, pishloq, non xamiri, sirka mikroblar yordamida tayyorlanadi. Ichakdagi bakteriyalar hazmga yordam beradi va zararli mikroblarga joy qoldirmaydi (21-dars). Ko'plab antibiotiklar va dorilar ham mikroblardan olingan.</p>
  <p>Kasallik ko'pincha muvozanat buzilganda paydo bo'ladi: zararli mikrob tanaga kerakli yo'l bilan kirdi, immunitet zaiflashdi yoki foydali mikroblar yo'q qilindi.</p>`},
 {lbl:CH, h:"Eng kichikda ham hikmat", html:`
  <p>Bugun biz mikroblar dunyosining kichik bir qisminigina bilamiz: olimlarning hisobicha, Yerdagi mikrob turlarining katta qismi hali tasvirlanmagan. Ular Yerdagi hayotning eng qadimgi va eng ko'p shakli, okeanlardagi kislorodning bir qismini ishlab chiqaradi va moddalar aylanishini yuritadi.</p>
  <p>Qur'on kichik maxluqni misol keltirishdan tortinmasligini aytadi:</p>
  ${AR("إِنَّ اللَّهَ لَا يَسْتَحْيِي أَن يَضْرِبَ مَثَلًا مَّا بَعُوضَةً فَمَا فَوْقَهَا")}
  <p><b>Ma'nosi:</b> Albatta, Alloh pashsha (chivin) yoki undan ham kattaroq (yoki kichikroq) narsani misol qilib keltirishdan uyalmaydi. <span class="src">— Baqara, 26</span></p>
  <p>Oyatdagi «fama fawqaha» iborasini mufassirlarning bir qismi «undan kattaroq», boshqalari «undan ham kichikroq» deb izohlagan. Chivin bezgak parazitini tashiydi va har yili yuz minglab insonning o'limiga sabab bo'ladi: eng kichik maxluq ham katta oqibatga ega.</p>`},
 {lbl:D, h:"Karantin — sunnatdagi asos", html:`
  <p>Payg'ambarimiz sollallohu alayhi vasallam: «Biror yerda vabo (toun) borligini eshitsangiz, u yerga kirmang. Agar siz turgan yerda vabo tarqalsa, undan qochib chiqmang», deganlar (Buxoriy 5728, Muslim 2219). Bu ko'rsatma — bugungi karantin qoidasining mohiyati: yuqumli kasallik tarqalgan joyga kirmaslik va undan tashqariga olib chiqmaslik.</p>
  <p>Bugungi tibbiyotda qo'l yuvish uchun sovun bilan kamida yigirma soniya tavsiya etiladi: sovun ko'p viruslarning yog'li qobig'ini buzadi va mikroblarni teridan ajratib, suv bilan yuvib ketishga yordam beradi.</p>`},
 {lbl:X, h:"Adolatli Zot", html:`
  <p>Zemmelveysning qo'l yuvish voqeasidan boshlab, mikroblar olamini, ularning dushman ozchiligini va do'st ko'pchiligini ko'rdik. Har bir mikrobning o'z o'rni bor va muvozanat buzilganda kasallik keladi.</p>
  <p>Har narsani adolat bilan o'z o'rniga qo'yuvchi Zotning ismi:</p>
  ${NM(29)}
  ${AR("وَتَمَّتْ كَلِمَتُ رَبِّكَ صِدْقًا وَعَدْلًا")}
  <p><b>Ma'nosi:</b> Robbingning so'zi rostlik va adolat bilan to'la bo'ldi. <span class="src">— An'om, 115</span></p>
  <p>Bugun qo'lingizni sovun bilan yigirma soniya yuving — bu Zemmelveys hayotini bergan kashfiyot va sunnatdagi poklikning davomi.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Qo'l yuvish onalar o'limini kamaytirishini birinchi bo'lib ko'rsatgan shifokor kim?", o:["Ibn Sino","Ignats Zemmelveys","Robert Kox","Fleming"], a:1},
  {q:"Antibiotiklar qaysi mikroblarga ta'sir qiladi?", o:["Viruslarga","Bakteriyalarga","Hamma mikroblarga","Hech qaysisiga"], a:1},
  {q:"Sil kasalligi bakteriyasini kim topgan?", o:["Robert Kox","Paster","Levenguk","Jenner"], a:0},
  {q:"Mikroblarning ko'pchiligi haqida qaysi gap to'g'ri?", o:["Hammasi zararli","Ko'pchiligi zararsiz yoki foydali","Hammasi virus","Ular faqat suvda yashaydi"], a:1},
  {q:"«Vabo bor yerga kirmang, bor yerdan chiqmang» hadisi qaysi to'plamlarda?", o:["Buxoriy va Muslim","Faqat Ibn Moja","Faqat Termiziy","Hech qaysida"], a:0}],
 think:"Zemmelveysning to'g'ri fikrini o'z davrida ko'pchilik rad etgan. Nima uchun to'g'ri fikr ba'zan qiyinchilik bilan qabul qilinadi?"
};
E[29]={ sim:{after:1,id:'semmel'}, share:{quote:"Bitta oddiy odat — qo'l yuvish — onalar o'limini o'n barobarga kamaytirdi.", ar:"وَتَمَّتْ كَلِمَتُ رَبِّكَ صِدْقًا وَعَدْلًا", mean:"«Robbingning so'zi rostlik va adolat bilan to'la bo'ldi» — An'om, 115"} };

// ================= 30: Vaksina =================
L[30]={ title:"Yuqumli kasalliklar va vaksina", parts:[
 {lbl:B1, h:"Yo'q qilingan kasallik", html:`
  <p>Chechak ming yillar davomida insoniyatning eng dahshatli dushmanlaridan biri edi: kasallanganlarning har uchinchisigacha o'lar, tirik qolganlarning yuzida chuqur izlar, ba'zilarida ko'rlik qolar edi. Faqat XX asrning o'zida u yuz millionlab odamning hayotini olgan.</p>
  <p>1980-yilda Jahon sog'liqni saqlash tashkiloti chechak Yer yuzidan butunlay yo'q qilinganini e'lon qildi. Bu insoniyat tarixida bitta kasallik ustidan qozonilgan eng katta g'alaba. Uning qurolini bugun o'rganamiz.</p>`},
 {lbl:BI, h:"Xavfsiz «mashq»", html:`
  <p>28-darsda immun xotirani ko'rdik: bir marta yengilgan mikrob ikkinchi marta qiyinchiliksiz qaytariladi. <b>Vaksina</b> — shu xotirani kasallikni boshdan kechirmasdan hosil qilish usuli. Unda kasallik qo'zg'atuvchisining o'ldirilgan yoki zaiflashtirilgan shakli, uning bir bo'lagi yoki o'sha bo'lakni yasash ko'rsatmasi bo'ladi. Immun tizimi «mashq» qiladi va haqiqiy mikrob kelganda tayyor turadi.</p>
  <p>G'oyaning ildizi eski. XVIII asr boshida Usmonli imperiyasida sog'lom odamlarga chechak yarasidan ozgina material yuborish (variolyatsiya) odat bo'lgan; ingliz elchisining rafiqasi Meri Montegyu buni 1717-yilda Istanbulda ko'rib, Angliyaga olib bordi. 1796-yilda ingliz shifokori Edvard Jenner xavfsizroq yo'lni topdi: sigir chechagi (yengil kasallik) bilan emlangan odamlar haqiqiy chechakdan himoyalanishini ko'rsatdi. «Vaksina» so'zi lotincha «vacca» — sigir so'zidan.</p>
  <p>Vaksina faqat emlangan odamni emas, atrofdagilarni ham himoya qiladi. Quyidagi tajribada emlanganlar ulushini o'zgartirib, kasallik qanday tarqalishini ko'ring.</p>`},
 {lbl:BI, h:"Jamoa immuniteti", html:`
  <p>Tajriba ko'rsatdi: emlanganlar kam bo'lsa, kasallik bir kishidan butun jamoaga tarqaladi. Emlanganlar ulushi ma'lum chegaradan oshsa, mikrob yangi «uy» topa olmaydi va tarqalish o'z-o'zidan to'xtaydi. Bu <b>jamoa immuniteti</b> deyiladi. U emlab bo'lmaydiganlarni — chaqaloqlarni, ba'zi kasallarni — himoya qiladi.</p>
  <p>Chegara kasallikning yuqumliligiga bog'liq. Qizamiq eng yuqumli kasalliklardan biri: bitta bemor himoyasiz o'n ikki-o'n sakkiz kishini yuqtiradi, shuning uchun jamoaning taxminan to'qson besh foizi himoyalangan bo'lishi kerak.</p>
  <p>Jahon sog'liqni saqlash tashkiloti boshchiligidagi 2024-yilgi tadqiqotga ko'ra, so'nggi ellik yilda emlash kamida 154 million hayotni saqlab qolgan — har daqiqada olti hayot. Ularning 101 millioni chaqaloqlar. Eng ko'p hayotni — 94 millionga yaqin — qizamiq vaksinasi saqlagan.</p>`},
 {lbl:CH, h:"Sababga amal qilish", html:`
  <p>Vaksinalarning ham kamdan-kam nojo'ya ta'sirlari bor va ular ilmiy jihatdan doimiy kuzatiladi. Har bir vaksina keng qo'llanishdan oldin o'n minglab odamda sinovdan o'tadi va keyin ham millionlab dozalar bo'yicha nazorat davom etadi. Sog'liqni saqlash tashkilotlarining xulosasi bir: tavsiya etilgan vaksinalarning foydasi xavfidan beqiyos ko'p.</p>
  <p>Islom ta'limoti sababga amal qilishga buyuradi. Payg'ambarimiz sollallohu alayhi vasallam: «Har bir dardning davosi bor. Dardga uning davosi yetkazilsa, Allohning izni bilan shifo topadi», deganlar (Muslim, 2204). Qur'on esa o'zini halokatga tashlashdan qaytaradi:</p>
  ${AR("وَلَا تُلْقُوا بِأَيْدِيكُمْ إِلَى التَّهْلُكَةِ ۛ وَأَحْسِنُوا ۛ إِنَّ اللَّهَ يُحِبُّ الْمُحْسِنِينَ")}
  <p><b>Ma'nosi:</b> O'z qo'llaringiz bilan o'zingizni halokatga tashlamang va yaxshilik qiling. Albatta, Alloh yaxshilik qiluvchilarni sevadi. <span class="src">— Baqara, 195</span></p>
  <p>Shifo Allohdan, vosita esa biz qilishimiz kerak bo'lgan ish. Tuya haqidagi mashhur hadisdagidek: avval bog'la, keyin tavakkul qil (Termiziy, 2517).</p>`},
 {lbl:D, h:"Vaksinalar tarixi raqamlarda", deep:true, html:`
  <table class="tbl"><tr><th>Yil</th><th>Voqea</th></tr>
   <tr><td>1717</td><td>Meri Montegyu Istanbulda variolyatsiyani ko'radi</td></tr>
   <tr><td>1796</td><td>Jenner chechak vaksinasini sinaydi</td></tr>
   <tr><td>1885</td><td>Paster quturish vaksinasini qo'llaydi</td></tr>
   <tr><td>1955</td><td>Poliomielit vaksinasi (Salk)</td></tr>
   <tr><td>1980</td><td>Chechak butunlay yo'q qilingani e'lon qilinadi</td></tr></table>
  <p>Bugun o'ttizdan ortiq xavfli kasallikka qarshi vaksina bor. Poliomielit (bolalar falaji) yo'q qilinish arafasida: vaksina tufayli yigirma milliondan ortiq odam yura oladi, aks holda ular falaj bo'lib qolardi.</p>`},
 {lbl:X, h:"Omonlik beruvchi", html:`
  <p>Chechakning yo'q qilinishidan boshlab, vaksinaning «xavfsiz mashq» ekanini, jamoa immunitetini va ellik yilda 154 million hayotni ko'rdik.</p>
  <p>Omonlik beruvchi, xavfdan saqlovchi Zotning ismi:</p>
  ${NM(30)}
  ${AR("الَّذِي أَطْعَمَهُم مِّن جُوعٍ وَآمَنَهُم مِّنْ خَوْفٍ")}
  <p><b>Ma'nosi:</b> U ularni ochlikdan to'ydirgan va qo'rquvdan omon qilgan Zotdir. <span class="src">— Quraysh, 4</span></p>
  <p>Oilangizdagi bolalarning emlash daftarchasini tekshiring: kechikkan emlash bo'lsa, oilaviy poliklinikaga murojaat qiling.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Vaksina immun tizimiga nima beradi?", o:["Tayyor antibiotik","Kasallikni boshdan kechirmasdan immun xotira","Vitamin","Qon"], a:1},
  {q:"Chechak vaksinasini 1796-yilda kim sinab ko'rgan?", o:["Edvard Jenner","Robert Kox","Ibn Sino","Fleming"], a:0},
  {q:"Chechak Yer yuzidan yo'q qilingani qaysi yili e'lon qilindi?", o:["1900","1945","1980","2020"], a:2},
  {q:"«Jamoa immuniteti» nimani anglatadi?", o:["Hamma kasal bo'ladi","Ko'pchilik himoyalangani uchun kasallik tarqala olmaydi","Faqat kattalar himoyalanadi","Hech kim emlanmaydi"], a:1},
  {q:"«Har bir dardning davosi bor» hadisi qaysi to'plamda?", o:["Muslim","Faqat Termiziy","Faqat Abu Dovud","Hech qaysida"], a:0}],
 think:"Emlanish nafaqat o'zini, balki boshqalarni ham himoya qiladi. Hayotda yana qanday ishlar borki, ular faqat birga qilinganda foyda beradi?"
};
E[30]={ sim:{after:1,id:'herd'}, share:{quote:"Ellik yilda vaksinalar kamida 154 million hayotni saqlab qoldi — har daqiqada olti hayot.", ar:"وَآمَنَهُم مِّنْ خَوْفٍ", mean:"«Ularni qo'rquvdan omon qildi» — Quraysh, 4"} };

// ================= 31: Yallig'lanish va isitma =================
L[31]={ title:"Yallig'lanish va isitma", parts:[
 {lbl:B1, h:"Qizarish, shish, og'riq", html:`
  <p>Barmog'ingizga tikan kirdi. Bir kundan keyin atrofi qizardi, shishdi, issiq bo'lib qoldi va og'riy boshladi. Ikki ming yil oldin rimlik tabib Tsels aynan shu to'rt belgini yozib qoldirgan: qizarish, issiqlik, shish va og'riq. Bu — <b>yallig'lanish</b>.</p>
  <p>Ko'pchilik yallig'lanishni kasallikning o'zi deb biladi. Aslida u ko'pincha tananing davolash ishi. Bugun shu ishni va uning katta ko'rinishi — isitmani o'rganamiz.</p>`},
 {lbl:BI, h:"Jarohatga yordam jo'natish", html:`
  <p>Tikan bilan birga mikroblar ham kirdi. Shikastlangan to'qima va qo'riqchi hujayralar kimyoviy «tashvish signali» chiqaradi. Signal mahalliy qon tomirlarini kengaytiradi — joy qizaradi va issiq bo'ladi. Tomir devorlari o'tkazuvchan bo'lib, qondan suyuqlik va oq qon hujayralari to'qimaga chiqadi — joy shishadi. Xuddi shu moddalar nerv uchlarini sezgir qiladi — og'riq paydo bo'ladi va bizni o'sha joyni asrashga majbur qiladi.</p>
  <p>Ya'ni yallig'lanishning har bir belgisi — ishning bir qismi: qizarish va issiqlik ko'proq qon olib keladi, shish askarlarni yetkazadi, og'riq ehtiyot bo'lishga chaqiradi.</p>
  <p>Butun tana bo'ylab kasallikda esa yallig'lanish moddalari miyaga yetib boradi va tana termostatini yuqoriga suradi. Quyidagi tajribada isitma qanday boshlanib, qanday tugashini ko'ring.</p>`},
 {lbl:BI, h:"Termostat yuqoriga surilganda", html:`
  <p>Tajriba ko'rsatdi: isitma boshlanganda miyadagi «belgilangan harorat» ko'tariladi. Tana hozirgi 37 darajani «sovuq» deb hisoblaydi: odam titraydi, et uvishadi, ko'rpaga o'raladi — tana issiqlik ishlab chiqarmoqda. Harorat yangi darajaga yetgach, titroq to'xtaydi. Kasallik yengilgach, belgilangan harorat qaytib tushadi va tana endi «issiq» bo'lib qoladi: ter chiqadi, harorat tushadi.</p>
  <p>Isitmaning foydasi bor: ko'p mikroblar yuqori haroratda sekin ko'payadi, immun hujayralari esa tezroq ishlaydi. Shuning uchun har qanday isitmani darhol tushirish shart emas. Lekin juda yuqori isitma (taxminan 40 darajadan yuqori) xavfli: 4-darsda ko'rganimizdek, oqsillarning shakli buzila boshlaydi. Chaqaloqlarda va kichik bolalarda isitma, ayniqsa tez ko'tarilsa, shifokorga murojaat qilishni talab qiladi.</p>
  <p>Yallig'lanish uzoq cho'zilib, to'xtamasa — <b>surunkali yallig'lanish</b> — u zararli bo'ladi: tomirlar devorini, bo'g'imlarni va boshqa to'qimalarni asta buzadi. Yurak kasalliklari va diabetning rivojlanishida ham uning hissasi bor.</p>`},
 {lbl:CH, h:"Kasallikda ham yaxshilik", html:`
  <p>Tibbiyot yallig'lanishni boshqaradigan yuzlab moddani biladi va dorilar bilan ularga ta'sir qila oladi. Ammo tizimning nozikligi hayratli: u kerakli joyda yonadi, kerakli vaqtda o'chadi, va bu ikkisining muvozanati buzilsa, himoya kasallikka aylanadi.</p>
  <p>Islom kasallikka faqat zarar sifatida qaramaydi. Payg'ambarimiz sollallohu alayhi vasallam: «Musulmonga yetgan har bir charchoq, kasallik, g'am, qayg'u, ozor va g'amginlik — hatto unga kirgan tikan ham — sababli Alloh uning gunohlaridan bir qismini kechiradi», deganlar (Buxoriy 5641, Muslim 2573). Isitma haqida esa: «Isitma jahannam issig'idandir, uni suv bilan sovutinglar», deganlar (Buxoriy 5723, Muslim 2209) — bu bugungi tibbiyotdagi sovuq kompress tavsiyasiga mos.</p>
  ${AR("وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ")}
  <p><b>Ma'nosi:</b> Va kasal bo'lsam, U menga shifo beradi. <span class="src">— Shuaro, 80</span></p>
  <p>Ibrohim alayhissalomning bu so'zida odob bor: kasallikni o'ziga, shifoni Allohga nisbat beradi.</p>`},
 {lbl:D, h:"Harorat raqamlarda", deep:true, html:`
  <table class="tbl"><tr><th>Harorat (qo'ltiqda, taxminan)</th><th>Holat</th></tr>
   <tr><td>36,0–37,0 °C</td><td>me'yor (kun davomida biroz o'zgaradi)</td></tr>
   <tr><td>37,1–38,0 °C</td><td>yengil ko'tarilish</td></tr>
   <tr><td>38,1–39,0 °C</td><td>isitma</td></tr>
   <tr><td>39,1–40,0 °C</td><td>yuqori isitma</td></tr>
   <tr><td>40 °C dan yuqori</td><td>xavfli — zudlik bilan tibbiy yordam</td></tr></table>
  <p>Chegaralar manbaga va o'lchash joyiga qarab biroz farq qiladi. Uch oylikkacha chaqaloqda 38 °C va undan yuqori harorat har doim shifokorga murojaat sababi hisoblanadi.</p>`},
 {lbl:X, h:"Nozik yaxshilik qiluvchi", html:`
  <p>Barmoqqa kirgan tikandan boshlab, yallig'lanishning to'rt belgisini, isitma termostatini va himoyaning kasallikka aylanish chegarasini ko'rdik. Og'riq va issiqlik ham ko'pincha yordamning bir qismi.</p>
  <p>Nozik yo'llar bilan, bilinmasdan yaxshilik yetkazuvchi Zotning ismi:</p>
  ${NM(31)}
  ${AR("إِنَّ رَبِّي لَطِيفٌ لِّمَا يَشَاءُ ۚ إِنَّهُ هُوَ الْعَلِيمُ الْحَكِيمُ")}
  <p><b>Ma'nosi:</b> Albatta, Robbim xohlagan narsasiga lutf qiluvchidir. Albatta, U biluvchi, hikmatlidir. <span class="src">— Yusuf, 100</span></p>
  <p>Yusuf alayhissalom bu so'zni qudug'u zindondan keyin, butun voqeaning oxirida aytgan: qiyinchilikning ichida yashiringan yaxshilik oxirida ko'rinadi.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Yallig'lanishning klassik to'rt belgisi qaysilar?", o:["Qizarish, issiqlik, shish, og'riq","Yo'tal, aksirish, ter, titroq","Ochlik, chanqoq, uyqu, charchoq","Rang, hid, ta'm, tovush"], a:0},
  {q:"Isitma boshlanganda odam nega titraydi?", o:["Muzlab qolgani uchun","Miya belgilangan haroratni ko'tardi va tana issiqlik ishlab chiqarmoqda","Qon kamaygani uchun","Tasodifan"], a:1},
  {q:"Isitmaning tanaga foydasi bormi?", o:["Yo'q, faqat zarar","Ha, ko'p mikroblar sekinlashadi, immunitet tezlashadi","Faqat bolalarda","Faqat qishda"], a:1},
  {q:"Qaysi harorat xavfli va zudlik bilan yordam talab qiladi?", o:["36,6 °C","37,2 °C","38 °C","40 °C dan yuqori"], a:3},
  {q:"«Va kasal bo'lsam, U menga shifo beradi» — qaysi oyat?", o:["Shuaro, 80","Yusuf, 100","Baqara, 195","Quraysh, 4"], a:0}],
 think:"Isitma va og'riq yoqimsiz, lekin ko'pincha himoyaning bir qismi. Hayotingizda yoqimsiz, ammo oxir-oqibat foydali bo'lgan voqea bo'lganmi?"
};
E[31]={ sim:{after:1,id:'fever'}, share:{quote:"Isitma — tananing jangga tayyorlanishi: termostat yuqoriga surildi.", ar:"وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ", mean:"«Va kasal bo'lsam, U menga shifo beradi» — Shuaro, 80"} };

// ================= 32: Og'riq =================
L[32]={ title:"Og'riq — xabarchi", parts:[
 {lbl:B1, h:"Og'riqni sezmaydigan bola", html:`
  <p>Dunyoda juda kam uchraydigan irsiy kasallik bor: u bilan tug'ilgan odam og'riqni umuman sezmaydi. Bu baxt kabi tuyulishi mumkin. Aslida esa bunday bolalar tilini tishlab yaralaydi, qaynoq narsani ushlab kuyadi, suyagi sinsa ham yurishda davom etadi va ko'pincha og'ir jarohatlar bilan yashaydi.</p>
  <p>Og'riq — yoqimsiz, lekin hayotiy zarur tuyg'u. Bugun u qanday ishlashini o'rganamiz.</p>`},
 {lbl:BI, h:"Og'riq yo'li", html:`
  <p>Teri, mushak, bo'g'im va ichki a'zolarda maxsus nerv uchlari — <b>nosiseptorlar</b> bor. Ular to'qimaga zarar yetkazadigan ta'sirni — kuchli bosim, kesish, yuqori yoki past harorat, kimyoviy moddalar — sezadi. Signal orqa miyaga, u yerdan bosh miyaga boradi. Ba'zan orqa miya miyani kutmasdan javob beradi: qo'l qaynoq choynakdan darhol tortib olinadi (fizika kitobining ${FZ(24,"24-darsi")}).</p>
  <p>Og'riq signalining ikki xil yo'li bor: tez, o'tkir «ignaday» og'riq va keyin keladigan sekin, simillovchi og'riq. Shuning uchun barmoqni urib olganda avval keskin, keyin uzoq davom etadigan og'riq seziladi.</p>
  <p>Ichki a'zolardan kelgan og'riq ko'pincha boshqa joyda seziladi, chunki ularning nervlari orqa miyaga teri nervlari bilan bir joyda kiradi va miya chalkashadi. Bu <b>ko'chma og'riq</b> deyiladi va shifokor uchun muhim belgi. Quyidagi tajribada a'zoni tanlab, uning og'rig'i qayerda sezilishini ko'ring.</p>`},
 {lbl:BI, h:"Miya og'riqni boshqaradi", html:`
  <p>Ko'rdingizki, yurak og'rig'i chap qo'lda yoki jag'da, ko'richak og'rig'i avval kindik atrofida sezilishi mumkin. Shuning uchun «qayerim og'riyapti» bilan «qayerda kasallik bor» har doim bir xil emas — buni shifokor aniqlaydi.</p>
  <p>Og'riq faqat nerv signali emas, miya uni qayta ishlaydi. Urib olgan joyni ishqalaganda og'riq kamayadi: tegish signali orqa miyada og'riq signalining yo'lini qisman «yopadi». Diqqat chalg'iganda, masalan o'yin paytida, jarohat kamroq seziladi. Qo'rquv va xavotir esa og'riqni kuchaytiradi. Tana o'zining og'riq qoldiruvchi moddalarini — endorfinlarni — ham ishlab chiqaradi.</p>
  <p>Ba'zan og'riq jarohat bitgandan keyin ham uzoq davom etadi — <b>surunkali og'riq</b>. Bunda og'riq tizimining o'zi «sozlamasi» buzilgan bo'ladi va bu alohida davolashni talab qiladi.</p>`},
 {lbl:CH, h:"Og'riqning ma'nosi", html:`
  <p>Ilm og'riqning yo'llarini va moddalarini biladi. Lekin og'riqning «qanday tuyulishi» — uni his qilish tajribasining o'zi — sezgilar darsidagi kabi (25-dars) ochiq savol bo'lib qoladi. Bir xil jarohat bir odamga chidab bo'lmas, ikkinchisiga yengil tuyulishi mumkin.</p>
  <p>Qur'on og'riqni insonlarning umumiy holati sifatida tilga oladi va unga umid bilan qarashni o'rgatadi:</p>
  ${AR("إِن تَكُونُوا تَأْلَمُونَ فَإِنَّهُمْ يَأْلَمُونَ كَمَا تَأْلَمُونَ ۖ وَتَرْجُونَ مِنَ اللَّهِ مَا لَا يَرْجُونَ")}
  <p><b>Ma'nosi:</b> Agar sizlar og'riq chekayotgan bo'lsangiz, ular ham sizlar kabi og'riq chekmoqdalar. Sizlar esa Allohdan ular umid qilmaydigan narsani umid qilasizlar. <span class="src">— Niso, 104</span></p>
  <p>Og'riq bir xil, lekin uni ko'tarish yo'li har xil: umid bilan yoki umidsiz.</p>`},
 {lbl:D, h:"Og'riq — tibbiy belgi", deep:true, html:`
  <p>Shifokorlar og'riqni o'lchash uchun ko'pincha 0 dan 10 gacha shkala ishlatadi: 0 — og'riq yo'q, 10 — tasavvur qilib bo'lmas darajada kuchli. Og'riqning joyi, xarakteri (o'tkir, simillovchi, sanchuvchi), qachon boshlangani va nima bilan kuchayishi tashxis uchun muhim ma'lumot.</p>
  <p>Ba'zi og'riqlar zudlik bilan tez yordam chaqirishni talab qiladi: ko'krakdagi siquvchi og'riq (ayniqsa qo'l yoki jag'ga tarqalsa), to'satdan boshlangan juda kuchli bosh og'rig'i, qorinning kuchli va kuchayib borayotgan og'rig'i.</p>`},
 {lbl:X, h:"Mehribon Zot", html:`
  <p>Og'riqni sezmaydigan boladan boshlab, nosiseptorlarni, ko'chma og'riqni va miyaning og'riqni boshqarishini ko'rdik. Og'riq — bizni xavfdan ogohlantiradigan mehrli xabarchi.</p>
  <p>Bandalariga alohida mehr ko'rsatuvchi Zotning ismi:</p>
  ${NM(32)}
  ${AR("وَأَيُّوبَ إِذْ نَادَىٰ رَبَّهُ أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ")}
  <p><b>Ma'nosi:</b> Ayyubni (eslang), u Robbiga: «Menga zarar (dard) yetdi, Sen rahmlilarning eng rahmlisisan», deb nido qilganida. <span class="src">— Anbiyo, 83</span></p>
  <p>Ayyub alayhissalom uzoq yillar dardga sabr qildi va duosida ham shikoyat emas, Allohning rahmatini eslatdi. Bugun og'riq chekayotgan bir tanishingizni yo'qlang.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Og'riqni sezuvchi maxsus nerv uchlari nima deyiladi?", o:["Nosiseptorlar","Fotoretseptorlar","Nefronlar","Alveolalar"], a:0},
  {q:"Og'riqni umuman sezmaydigan odam uchun asosiy xavf nima?", o:["Hech qanday xavf yo'q","Jarohatlarni sezmay, og'ir shikastlanishi","Ko'p uxlashi","Semirishi"], a:1},
  {q:"Yurak og'rig'i ko'pincha qayerda sezilishi mumkin?", o:["O'ng tizzada","Chap qo'l va jag'da","Tovonda","Quloqda"], a:1},
  {q:"Urib olgan joyni ishqalaganda og'riq nega kamayadi?", o:["Qon to'xtaydi","Tegish signali og'riq yo'lini qisman yopadi","Teri qalinlashadi","Tasodifan"], a:1},
  {q:"«Menga zarar yetdi, Sen rahmlilarning eng rahmlisisan» — kimning duosi?", o:["Ayyub alayhissalom","Yunus alayhissalom","Ibrohim alayhissalom","Muso alayhissalom"], a:0}],
 think:"Og'riq bo'lmasa, biz xavfni sezmas edik. Hayotda «og'riqli, lekin foydali ogohlantirish» bo'lgan holatlarga misol keltiring."
};
E[32]={ sim:{after:1,id:'referred'}, share:{quote:"Og'riq — yoqimsiz, lekin hayotni saqlovchi xabarchi.", ar:"أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ", mean:"«Menga dard yetdi, Sen rahmlilarning eng rahmlisisan» — Anbiyo, 83"} };

// ================= 33: Yurak-qon tomir kasalliklari =================
L[33]={ title:"Yurak-qon tomir kasalliklari", parts:[
 {lbl:B1, h:"Dunyodagi birinchi qotil", html:`
  <p>Yer yuzida eng ko'p odamni urush ham, yuqumli kasallik ham emas, yurak va qon tomir kasalliklari olib ketadi. Jahon sog'liqni saqlash tashkiloti ma'lumotiga ko'ra, 2022-yilda ulardan taxminan 19,8 million kishi vafot etgan — dunyodagi barcha o'limlarning uchdan biriga yaqini. Shundan 85 foizi yurak xuruji (infarkt) va insult.</p>
  <p>18–19-darslarda sog'lom yurak va tomirlarni o'rgandik. Endi ular qanday buzilishini va eng muhimi — bunga ko'pincha qanday yo'l qo'ymaslik mumkinligini ko'ramiz.</p>`},
 {lbl:BI, h:"Tomir ichidagi «zang»", html:`
  <p>Ko'p yurak-qon tomir kasalliklarining asosi — <b>ateroskleroz</b>. Yillar davomida arteriya devoriga yog'lar (asosan «yomon» xolesterin), yallig'lanish hujayralari va kalsiy to'planib, <b>blyashka</b> hosil qiladi. Blyashka tomirni toraytiradi va devorini qattiqlashtiradi. Bu jarayon ko'pincha yoshlikdan boshlanadi va o'nlab yillar sezilmaydi.</p>
  <p>Agar blyashka yorilsa, ustida qon laxtasi paydo bo'ladi (19-dars: qon ivishi) va u tomirni butunlay to'sishi mumkin. Yurak mushagini oziqlantiradigan tomir to'silsa — <b>infarkt</b>: mushakning bir qismi kislorodsiz qolib, o'ladi (18-dars: yurak mushagi qayta tiklanmaydi). Miya tomiri to'silsa yoki yorilsa — <b>insult</b>.</p>
  <p>Quyidagi tajribada xavf omillarini yoqib-o'chirib, ular tomirga qanday ta'sir qilishini ko'ring. (Bu haqiqiy xavf hisoblagichi emas, faqat soddalashtirilgan ko'rgazma.)</p>`},
 {lbl:BI, h:"Jim qotil — yuqori bosim", html:`
  <p>Tajriba ko'rsatdi: xavf omillari bir-birini kuchaytiradi. Eng asosiylari — tamaki, yuqori qon bosimi, tuzni ko'p iste'mol qilish, harakatsizlik, ortiqcha vazn, qandli diabet va yuqori xolesterin. JSST ta'kidlaganidek, yurak-qon tomir kasalliklarining aksariyatini shu xulq-atvor omillariga e'tibor berish orqali oldini olish mumkin.</p>
  <p><b>Yuqori qon bosimi</b> (gipertoniya) ko'pincha hech qanday belgi bermaydi, shuning uchun uni «jim qotil» deyishadi. Uni bilishning yagona yo'li — bosimni muntazam o'lchash. Katta odamda 140/90 mm sim. ust. va undan yuqori bosim (takroriy o'lchovlarda) gipertoniya hisoblanadi. JSST kattalarga kuniga 5 grammdan (bir choy qoshiqdan) kam tuz iste'mol qilishni tavsiya etadi.</p>
  <p><b>Insult belgilarini</b> bilish hayot saqlaydi. Yuz bir tomonga qiyshaysa, bir qo'l kuchsizlansa, nutq buzilsa — darhol tez yordam chaqiring: har daqiqada millionlab miya hujayrasi nobud bo'ladi va erta davolash oqibatlarni keskin kamaytiradi.</p>`},
 {lbl:CH, h:"Isrofning hisobi", html:`
  <p>Yurak-qon tomir kasalliklari ko'p jihatdan zamonaviy turmush tarzining hisobi: ortiqcha ovqat, ortiqcha tuz va shakar, kam harakat, tamaki. Tana yillar davomida har bir ortiqchalikni «hisobga yozib» boradi va hisob ko'pincha birdaniga keladi.</p>
  <p>Qur'on ovqatlanishda me'yorni buyuradi:</p>
  ${AR("وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا ۚ إِنَّهُ لَا يُحِبُّ الْمُسْرِفِينَ")}
  <p><b>Ma'nosi:</b> Yenglar, ichinglar va isrof qilmanglar. Albatta, U isrof qiluvchilarni sevmaydi. <span class="src">— A'rof, 31</span></p>
  <p>21-darsdagi «qorinning uchdan biri» haqidagi hadis bilan birga bu oyat yurakni asrashning eng arzon «dori»sini ko'rsatadi: me'yor. Albatta, kasallik faqat xulqdan emas, irsiyat va yoshdan ham keladi, va kasal bo'lgan odamni ayblash to'g'ri emas.</p>`},
 {lbl:D, h:"Qon bosimi raqamlarda", deep:true, html:`
  <table class="tbl"><tr><th>Qon bosimi (mm sim. ust.)</th><th>Holat (kattalar, taxminan)</th></tr>
   <tr><td>120/80 dan past</td><td>maqbul</td></tr>
   <tr><td>120–139 / 80–89</td><td>yuqori-me'yor, kuzatish kerak</td></tr>
   <tr><td>140/90 va yuqori</td><td>gipertoniya (takroriy o'lchovlarda)</td></tr>
   <tr><td>180/120 va yuqori</td><td>xavfli darajada yuqori — zudlik bilan shifokor</td></tr></table>
  <p>Birinchi son (sistolik) — yurak qisqarganda tomirdagi bosim, ikkinchisi (diastolik) — yurak bo'shashganda. Tashxis bitta o'lchov bilan emas, turli kunlardagi bir necha o'lchov bilan qo'yiladi.</p>`},
 {lbl:X, h:"Hisob oluvchi", html:`
  <p>Dunyodagi birinchi o'lim sababidan boshlab, aterosklerozni, infarkt va insultni, jim qotil — gipertoniyani va oldini olish yo'llarini ko'rdik.</p>
  <p>Har bir narsaning hisobini oluvchi va kifoya qiluvchi Zotning ismi:</p>
  ${NM(33)}
  ${AR("وَكَفَىٰ بِاللَّهِ حَسِيبًا")}
  <p><b>Ma'nosi:</b> Hisob oluvchi sifatida Allohning O'zi kifoya. <span class="src">— Niso, 6</span></p>
  <p>Agar 40 yoshdan oshgan bo'lsangiz yoki oilada yurak kasalligi bo'lsa, qon bosimingizni yiliga kamida bir marta o'lchatib turing. Bugun ovqatga qo'shadigan tuzni ozgina kamaytiring.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Dunyoda eng ko'p o'limga sabab bo'ladigan kasalliklar guruhi qaysi?", o:["Yuqumli kasalliklar","Yurak-qon tomir kasalliklari","Allergiya","Jarohatlar"], a:1},
  {q:"Arteriya devorida blyashka to'planishi nima deyiladi?", o:["Ateroskleroz","Anemiya","Allergiya","Artrit"], a:0},
  {q:"Nega yuqori qon bosimini «jim qotil» deyishadi?", o:["Juda shovqinsiz yurak uradi","Ko'pincha belgi bermaydi","Faqat tunda bo'ladi","Faqat keksalarda"], a:1},
  {q:"JSST kattalarga kuniga qancha tuzdan kam iste'mol qilishni tavsiya etadi?", o:["1 g","5 g","20 g","50 g"], a:1},
  {q:"«Yenglar, ichinglar va isrof qilmanglar» — qaysi oyat?", o:["A'rof, 31","Niso, 6","Abasa, 24","Baqara, 195"], a:0}],
 think:"Yurak kasalliklarining ko'p xavf omillari yillar davomida sezilmasdan to'planadi. Hayotda yana qanday «sekin to'planadigan» xavflar bor va ularga qanday e'tibor berish mumkin?"
};
E[33]={ sim:{after:1,id:'artery'}, share:{quote:"Yurak kasalliklarining aksariyatini oldini olish mumkin — me'yor, harakat va tamakidan voz kechish bilan.", ar:"وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا", mean:"«Yenglar, ichinglar va isrof qilmanglar» — A'rof, 31"} };

// ================= Qo'shimchalar =================
Object.assign(BIO.KEY,{
 28:"Immunitet ikki qavatli: tug'ma himoya darhol, orttirilgani aniq nishon bilan javob beradi va mikrobni eslab qoladi.",
 29:"Mikroblarning ko'pchiligi zararsiz yoki foydali; kasallik qo'zg'atuvchi ozchilikdan qo'l yuvish va karantin himoya qiladi.",
 30:"Vaksina kasallikni boshdan kechirmasdan immun xotira beradi; ko'pchilik emlansa, jamoa immuniteti hosil bo'ladi.",
 31:"Yallig'lanish va isitma ko'pincha tananing davolash ishi; lekin juda kuchli yoki surunkali bo'lsa, zararli.",
 32:"Og'riq — xavfdan ogohlantiruvchi xabarchi; ichki a'zo og'rig'i boshqa joyda sezilishi mumkin.",
 33:"Yurak-qon tomir kasalliklari — dunyodagi birinchi o'lim sababi; ularning aksariyatini xavf omillarini kamaytirib oldini olish mumkin."
});
Object.assign(BIO.PLUS,{
 28:{qiyos:`<p>Immunitet — davlatning mudofaa tizimiga o'xshaydi: chegara (teri), patrul (neytrofillar), maxsus kuchlar (T-hujayralar), razvedka va arxiv (xotira hujayralari). Antivirus dasturi ham yangi virusni «imzo»si bo'yicha eslab qoladi.</p><p><b>Qiyos qayerda tugaydi:</b> antivirusga yangi imzoni dasturchi qo'shadi. Immun tizimi esa hali ko'rilmagan mikrob uchun ham milliardlab «imzo»ni oldindan tayyorlab qo'yadi va kerakligini o'zi tanlaydi.</p>`,
  masala:[
   {q:"Bakteriya har 30 daqiqada ikki barobar ko'payadi. 1 ta bakteriyadan 5 soatda nechta bo'ladi (immunitet bo'lmasa)?", a:"5 soat = 10 marta ikkilanish: 2¹⁰ = 1024 ta. Immunitet bo'lmasa, bir kunda son astronomik bo'lardi."},
   {q:"Birinchi yuqtirishda immun javob 7 kunda, ikkinchisida 2 kunda kuchayadi. Bakteriya kuniga 10 barobar ko'paysa, javob kelguncha birinchi va ikkinchi holatda necha barobar ko'payadi?", a:"Birinchi: 10⁷ = 10 million barobar. Ikkinchi: 10² = 100 barobar. Xotira farqi — yuz ming barobar."},
   {q:"Suyak iligi kuniga 100 milliard neytrofil chiqarsa, soatiga nechta?", a:"100 000 000 000 ÷ 24 ≈ 4,2 milliard neytrofil soatiga."}]},
 29:{qiyos:`<p>Mikroblar dunyosi — katta shaharga o'xshaydi: aholining ko'pchiligi halol mehnatkash (non yopadi, chiqindini tashiydi), ozchiligi esa jinoyatchi. Shaharni hamma odamni qamab emas, tartib va qoidalar bilan himoya qilishadi.</p><p><b>Qiyos qayerda tugaydi:</b> shaharda jinoyatchini yuzidan tanib bo'lmaydi. Mikroblar orasida esa immun tizimi «do'st» va «dushman»ni molekulalar darajasida farqlaydi va do'stlarga tegmaydi.</p>`,
  masala:[
   {q:"Zemmelveys bo'limida 1846-yilda 4000 tug'ruqdan 459 tasida ona vafot etgan. Bu necha foiz?", a:"459 ÷ 4000 ≈ 0,115, ya'ni taxminan 11,5 foiz — har to'qqiz onadan biri."},
   {q:"Qo'l yuvishdan keyin o'lim 1,3 foizga tushdi. Yiliga 4000 tug'ruqda nechta ona hayoti saqlanadi (11,5% bilan solishtirganda)?", a:"4000 × (0,115 − 0,013) = 4000 × 0,102 ≈ 408 ta ona."},
   {q:"Qo'lni 20 soniya yuvish tavsiya etiladi. Kuniga 8 marta yuvsangiz, jami necha daqiqa?", a:"8 × 20 = 160 soniya ≈ 2 daqiqa 40 soniya — kuniga uch daqiqadan kam vaqt."}]},
 30:{qiyos:`<p>Vaksina — «o'quv mashqi». O't o'chiruvchilar haqiqiy yong'indan oldin mashq qiladi, uchuvchilar trenajyorda uchadi, talabalar imtihondan oldin sinov testini yechadi. Jamoa immuniteti esa o'rmondagi yong'inga qarshi yo'laklarga o'xshaydi: olov o'ta olmaydigan bo'shliqlar yong'inni to'xtatadi.</p><p><b>Qiyos qayerda tugaydi:</b> mashqni odamlar uyushtiradi. Vaksinada esa biz faqat «mashq materialini» beramiz — qolgan murakkab o'rganish ishini immun tizimi o'zi bajaradi.</p>`,
  masala:[
   {q:"Ellik yilda 154 million hayot saqlangan. Bu yiliga o'rtacha qancha?", a:"154 000 000 ÷ 50 ≈ 3,1 million hayot yiliga."},
   {q:"Qizamiqda bitta bemor 15 kishini yuqtiradi. Jamoa immuniteti chegarasi taxminan 1 − 1/R formulasi bilan topiladi. Uni hisoblang.", a:"1 − 1/15 ≈ 0,93, ya'ni taxminan 93 foiz. Shuning uchun qizamiq uchun 95 foiz atrofida qamrov tavsiya etiladi."},
   {q:"Grippda bitta bemor o'rtacha 1,5 kishini yuqtiradi. Jamoa immuniteti chegarasi qancha?", a:"1 − 1/1,5 ≈ 0,33, ya'ni taxminan 33 foiz. Yuqumliligi kam kasallik uchun chegara ham past."}]},
 31:{qiyos:`<p>Yallig'lanish — yong'in signalizatsiyasi va o't o'chiruvchilarga o'xshaydi: signal chalinadi, yo'llar ochiladi, brigada yetib keladi. Isitma — butun shaharda e'lon qilingan favqulodda holat: hamma tizim jang rejimiga o'tadi.</p><p><b>Qiyos qayerda tugaydi:</b> signalizatsiya yong'in o'chgach o'zini o'zi o'chirmaydi — uni odam o'chiradi. Yallig'lanish esa ish tugagach o'zini o'zi o'chiradigan maxsus moddalar ham ishlab chiqaradi; bu o'chirish ishlamasa, surunkali kasallik boshlanadi.</p>`,
  masala:[
   {q:"Harorat 37 °C dan 39 °C ga ko'tarildi. Necha foizga oshdi (Selsiy bo'yicha)?", a:"2 ÷ 37 ≈ 0,054, ya'ni taxminan 5,4 foiz."},
   {q:"Isitmada har bir daraja ko'tarilish moddalar almashinuvini taxminan 10 foizga tezlashtiradi. 39 °C da (2 daraja yuqori) qancha?", a:"Taxminan 20 foizga tez. Shuning uchun isitmada ko'proq suv va energiya kerak bo'ladi."},
   {q:"Bemor 38,5 °C bilan soat 8:00 da, 39,2 °C bilan 12:00 da. Harorat soatiga qanchadan ko'tarilgan?", a:"0,7 °C ÷ 4 soat = 0,175 °C soatiga."}]},
 32:{qiyos:`<p>Og'riq — signalizatsiya va tutun datchigiga o'xshaydi: yoqimsiz ovoz, lekin yong'indan ogohlantiradi. Mashinadagi «chek engine» chirog'i ham shunday: o'chirib qo'yish oson, lekin sababini topish kerak.</p><p><b>Qiyos qayerda tugaydi:</b> datchikning ovozi har doim bir xil. Og'riq esa miya tomonidan «tahrirlanadi»: qo'rquvda kuchayadi, diqqat chalg'iganda susayadi, ba'zan esa jarohat bitgandan keyin ham davom etadi.</p>`,
  masala:[
   {q:"Tez og'riq signali 20 m/s, sekin og'riq signali 1 m/s tezlikda yuradi. Oyoqdan miyagacha 1,5 m. Ikkisi miyaga qancha vaqt farq bilan yetadi?", a:"Tez: 1,5 ÷ 20 = 0,075 s. Sekin: 1,5 ÷ 1 = 1,5 s. Farq ≈ 1,4 soniya — avval keskin, keyin simillovchi og'riq."},
   {q:"Bemor og'riqni ertalab 8, kechqurun 3 deb baholadi (0–10 shkala). Og'riq necha foizga kamaygan?", a:"(8 − 3) ÷ 8 = 0,625, ya'ni 62,5 foiz."},
   {q:"Yurak og'rig'i chap qo'lda sezilsa-yu, odam faqat qo'lni davolasa, nima bo'lishi mumkin?", a:"Asl sabab — yurak — e'tiborsiz qoladi va infarkt xavfi o'tkazib yuboriladi. Shuning uchun ko'chma og'riqni shifokor tekshirishi kerak."}]},
 33:{qiyos:`<p>Ateroskleroz — quvur ichida zang va ohak to'planishiga o'xshaydi: suv bosimi oshadi, oqim kamayadi, bir kuni quvur to'liq tiqiladi. Qon bosimi esa shinadagi havo bosimiga o'xshaydi: juda yuqori bo'lsa, shina va quvurlar tezroq eskiradi.</p><p><b>Qiyos qayerda tugaydi:</b> zanglagan quvurni almashtirish mumkin. Tomirlarni esa almashtirish juda qiyin — ko'pincha faqat aylanma yo'l (shunt) qilinadi. Shuning uchun oldini olish davolashdan ancha osonroq.</p>`,
  masala:[
   {q:"Dunyoda 2022-yilda 19,8 million kishi yurak-qon tomir kasalligidan vafot etgan va bu barcha o'limlarning 32 foizi. Jami o'limlar taxminan qancha bo'lgan?", a:"19,8 ÷ 0,32 ≈ 62 million."},
   {q:"Odam kuniga 11 g tuz iste'mol qiladi. JSST tavsiyasi — 5 g dan kam. Necha foizga kamaytirish kerak?", a:"(11 − 5) ÷ 11 ≈ 0,55 — kamida 55 foizga."},
   {q:"Tomir radiusi yarmiga torayganda, oqim (Puazeyl qonuniga ko'ra radiusning 4-darajasiga bog'liq) necha barobar kamayadi?", a:"2⁴ = 16 barobar. Tomirning ozgina torayishi oqimni keskin kamaytiradi."}]}
});
Object.assign(BIB,{
  tonegawa:"S. Tonegawa, antitela xilma-xilligining genetik asosi; Fiziologiya va tibbiyot bo'yicha Nobel mukofoti, 1987.",
  janeway:"K. Murphy, C. Weaver, «Janeway's Immunobiology» (Immunobiologiya), darslik.",
  semmelweis:"I. Semmelweis, «Die Ätiologie, der Begriff und die Prophylaxis des Kindbettfiebers», 1861.",
  kochTB:"R. Koch, sil qo'zg'atuvchisining kashf etilishi, 1882.",
  epi50:"A. Shattock va boshq., «Contribution of vaccination to improved child survival: modelling 50 years of the Expanded Programme on Immunization», The Lancet, 2024; JSST xabari, 24.04.2024.",
  jenner:"E. Jenner, «An Inquiry into the Causes and Effects of the Variolae Vaccinae», 1798.",
  whosmallpox:"JSST, chechakning yo'q qilinishi to'g'risidagi rasmiy e'lon, 1980.",
  melzack:"R. Melzack, P. Wall, «Pain mechanisms: a new theory» (darvoza nazariyasi), Science, 1965.",
  whocvd:"JSST, «Cardiovascular diseases (CVDs)» ma'lumot varag'i, 2025 (2022-yil ma'lumotlari).",
  whosalt:"JSST, tuz iste'moli va qon bosimi bo'yicha tavsiyalar."
});
BIO.BIBKEYS.push('tonegawa','janeway','semmelweis','kochTB','epi50','jenner','whosmallpox','melzack','whocvd','whosalt');
Object.assign(BIO.SOURCES,{
 28:[["quran","Ra'd, 11; Yusuf, 64"],["tonegawa"],["janeway"]],
 29:[["quran","Baqara, 26; An'om, 115"],["bukhari","5728-hadis"],["muslim","2219-hadis"],["semmelweis"],["kochTB"]],
 30:[["quran","Baqara, 195; Quraysh, 4"],["muslim","2204-hadis"],["hadisuz","Termiziy, 2517"],["jenner"],["whosmallpox"],["epi50"]],
 31:[["quran","Shuaro, 80; Yusuf, 100"],["bukhari","5641, 5723-hadislar"],["muslim","2573, 2209-hadislar"],["janeway"],["guyton"]],
 32:[["quran","Niso, 104; Anbiyo, 83"],["melzack"],["guyton"]],
 33:[["quran","A'rof, 31; Niso, 6"],["whocvd"],["whosalt"],["guyton"]]
});
BIO.GLOSS.push(
 ["Antitela","B-limfotsitlar ishlab chiqaradigan, mikrobning aniq bir qismiga yopishuvchi oqsil. (Biologiya, 28)"],
 ["Ateroskleroz","Arteriya devorida yog' va kalsiy blyashkalari to'planishi. (Biologiya, 33)"],
 ["Gipertoniya","Doimiy yuqori qon bosimi. (Biologiya, 33)"],
 ["Infarkt","Tomir to'silishi sababli yurak mushagi bir qismining nobud bo'lishi. (Biologiya, 33)"],
 ["Insult","Miya tomirining to'silishi yoki yorilishi. (Biologiya, 33)"],
 ["Jamoa immuniteti","Ko'pchilik himoyalangani uchun kasallikning tarqala olmasligi. (Biologiya, 30)"],
 ["Limfotsit","Orttirilgan immunitetning asosiy hujayrasi (B va T). (Biologiya, 28)"],
 ["Nosiseptor","Og'riqni sezuvchi nerv uchi. (Biologiya, 32)"],
 ["Vaksina","Kasallikni boshdan kechirmasdan immun xotira hosil qiluvchi preparat. (Biologiya, 30)"],
 ["Yallig'lanish","Jarohat va infeksiyaga qarshi tananing mahalliy himoya javobi. (Biologiya, 31)"]
);
})();
