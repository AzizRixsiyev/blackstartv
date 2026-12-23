// Kimyo kitobi — I bo'lim: Modda va uning tili (1–6-darslar)
const KIM = {
  id:'kimyo', title:'Kimyo', short:'Kimyo', sub:'Moddalar va ularning o\'zgarishi', icon:'⚗', total:40,
  c1:'#6a3f1a', c2:'#2a1a0b', done:'done-kimyo', pre:'kimyo-',
  ayah:["وَخَلَقَ كُلَّ شَيْءٍ فَقَدَّرَهُ تَقْدِيرًا","«U har bir narsani yaratdi va uni aniq o'lchov bilan o'lchab qo'ydi» — Furqon, 2 (ma'nosi)"],
  SECTIONS:[
    {t:"I. Modda va uning tili", l:[[1,"Kimyo nima? Bitta shamning hikoyasi","Al-Xoliq"],[2,"Element, birikma, aralashma","Al-Boriy"],[3,"Davriy jadval","Al-Muqaddim, Al-Muaxxir"],[4,"Elektronlar: moddaning fe'l-atvori","Al-Mu'tiy"],[5,"Kimyoviy bog': osh tuzi siri","Al-Barr"],[6,"Molekulaning shakli","Al-Jamil"]]},
    {t:"II. Reaksiyalar: bir narsaning boshqasiga aylanishi", l:[[7,"Hech narsa yo'qolmaydi",""],[8,"Mol — zarralarni sanash",""],[9,"Issiq va sovuq reaksiyalar",""],[10,"Reaksiya tezligi",""],[11,"Katalizator",""],[12,"Kimyoviy muvozanat",""],[13,"Olov va zang",""]]},
    {t:"III. Suv va eritmalar", l:[[14,"Erish siri",""],[15,"Kislota va ishqor",""],[16,"pH — nordonlik o'lchovi",""],[17,"Tuzlar olami",""],[18,"Suvni tozalash",""],[19,"Dengiz va qon: buferlar",""]]},
    {t:"IV. Metallar va yer boyliklari", l:[[20,"Temir",""],[21,"Oltin va kumush",""],[22,"Qotishmalar",""],[23,"Qumdan chipgacha: kremniy",""],[24,"Batareya va elektroliz",""],[25,"Loy, gips va sement",""]]},
    {t:"V. Uglerod olami", l:[[26,"Uglerod: ko'mir va olmos",""],[27,"Neft va gaz",""],[28,"Spirt: dori va zahar",""],[29,"Yog' va sovun",""],[30,"Qand, kraxmal va paxta",""],[31,"Oqsil kimyosi",""],[32,"Plastmassa",""],[33,"Hid va ta'm",""]]},
    {t:"VI. Kimyo va hayot", l:[[34,"Oshxona — uydagi laboratoriya",""],[35,"O'g'it va non",""],[36,"Dori qanday yaratiladi",""],[37,"Zahar va me'yor",""],[38,"Havo va iqlim",""],[39,"Alkimyodan kimyoga: Jobir va Roziy",""],[40,"Zarradan Yaratuvchiga",""]]}
  ],
  NAMES:{
    1:["الْخَالِقُ","Al-Xoliq","Har bir narsani o'lchab, yo'qdan yaratuvchi"],
    2:["الْبَارِئُ","Al-Boriy","Yaratganini bir-biridan ajratib, nuqsonsiz bunyod etuvchi"],
    3:["الْمُقَدِّمُ الْمُؤَخِّرُ","Al-Muqaddim, Al-Muaxxir","Xohlaganini oldinga, xohlaganini keyinga qo'yuvchi: har narsani o'z o'rniga tartiblovchi"],
    4:["الْمُعْطِي","Al-Mu'tiy","Ato etuvchi: har kimga va har narsaga unga loyig'ini beruvchi"],
    5:["الْبَرُّ","Al-Barr","Bandalariga cheksiz yaxshilik qiluvchi"],
    6:["الْجَمِيلُ","Al-Jamil","Go'zal: har bir go'zallik Undan"]
  },
  LESSONS:{}, EXTRAS:{}, PLUS:{}, KEY:{}, SECSUM:[], AUDIO:{}, SOURCES:{}, GLOSS:[], BIBKEYS:[]
};

(function(){
const B1="Boshlanishi", KI="Kimyo", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=KIM.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const FZ=(n,t)=>`<a href="#fizika/dars-${n}">${t}</a>`;
const BL=(n,t)=>`<a href="#bio/dars-${n}">${t}</a>`;
const L=KIM.LESSONS, E=KIM.EXTRAS;

// ================= 1-dars: Kimyo nima? =================
L[1]={ title:"Kimyo nima? Bitta shamning hikoyasi", parts:[
 {lbl:B1, h:"Sham qayerga ketdi?", html:`
  <p>1860-yilning qishida Londonda mashhur olim Maykl Faradey bolalar uchun ma'ruza o'qidi. Zalda hamma undan elektr yoki magnit haqida hikoya kutgan edi. Faradey esa stolga bitta oddiy sham qo'ydi va oltita ma'ruzaning hammasini shu sham haqida o'qidi. U tabiatni o'rganishga kirish uchun shamdan yaxshiroq eshik yo'qligini aytgan edi.</p>
  <p>Siz ham bitta shamni yoqib, kuzating. Bir soatdan keyin u kaltaroq bo'ladi, uch-to'rt soatdan keyin deyarli hech narsa qolmaydi. Kul ham yo'q, chiqindi ham yo'q. Yaxshi, qo'lingizda turgan mum qayerga ketdi? «Yonib ketdi» deymiz. Lekin «yonib ketdi» degani nima degani? Kimyo aynan shu savoldan boshlanadi.</p>`},
 {lbl:KI, h:"Ikki xil o'zgarish", html:`
  <p>Shamga diqqat bilan qarasangiz, unda ikki xil o'zgarishni ko'rasiz. Pilik atrofida qattiq mum erib, tiniq suyuqlikka aylanadi. Sham o'chsa, bu suyuqlik yana qotadi va yana o'sha mum bo'ladi. Demak, modda o'zgarmadi, faqat ko'rinishini almashtirdi. Bunday o'zgarish <b>fizik o'zgarish</b> deyiladi: muzning erishi, suvning qaynashi, qog'ozning yirtilishi ham shunday.</p>
  <p>Olovning ichida esa boshqa ish bo'ladi. Suyuq mum pilik bo'ylab ko'tariladi, qizib bug'ga aylanadi va shu bug' havodagi <b>kislorod</b> bilan qo'shilib yonadi. Natijada mum ham, kislorod ham yo'qoladi va ularning o'rnida butunlay boshqa ikki modda paydo bo'ladi: <b>suv bug'i</b> va <b>karbonat angidrid</b> gazi. Ularni sovitsangiz ham, siqsangiz ham, qaytib mum bo'lmaydi. Bu — <b>kimyoviy o'zgarish</b>, ya'ni <b>reaksiya</b>.</p>
  <div class="formula">mum + kislorod → karbonat angidrid + suv + issiqlik va nur</div>
  <p>Ishonmasangiz, quruq sovuq qoshiqni olov ustida bir soniya tuting: unda mayda tomchilar paydo bo'ladi. Olovdan suv chiqdi! Quyidagi tajribada sham ustiga idish yopib, unga nima yetishmay qolishini kuzating.</p>`},
 {lbl:KI, h:"Kimyo nimani o'rganadi", html:`
  <p>Idish kichik bo'lsa, sham tez o'chdi, katta bo'lsa — uzoqroq yondi. Olovga faqat mum emas, havodagi kislorod ham kerak ekan. Qizig'i shundaki, sham o'chganda idishda kislorod hali butunlay tugamagan bo'ladi: havoda 21 foiz edi, taxminan 16 foizga tushganda alanga o'zini ushlab tura olmay qoladi. Yong'inni ko'rpa bilan yopib o'chirishning siri ham shu.</p>
  <p>Endi <b>kimyo</b>ga ta'rif bera olamiz: u moddalar nimadan tuzilganini, qanday xossaga ega ekanini va bir modda qanday qilib boshqasiga aylanishini o'rganadi. Fizika sham qanday yorug'lik sochishini so'raydi, kimyo esa mum nimaga aylanganini.</p>
  <p>Bu savollar juda uzoqqa boradi. Xamirning ko'tarilishi, temirning zanglashi, sutning ivishi, choyning damlanishi, ovqatning hazm bo'lishi, bargning ${BL(6,"nurdan qand yasashi")} — hammasi reaksiya. Hozir, shu gapni o'qiyotganingizda, tanangizda har soniyada son-sanoqsiz reaksiya bo'lyapti. Siz ham, qaysidir ma'noda, sekin yonayotgan shamsiz: nonni kislorod bilan «yoqib», suv, karbonat angidrid va issiqlik chiqarasiz.</p>`},
 {lbl:CH, h:"Har lahza yangi ish", html:`
  <p>Kimyo reaksiyada qaysi modda nimaga aylanishini va qancha issiqlik chiqishini aniq aytib beradi. Lekin bir savolni u o'ziga masala qilib olmaydi: nega moddalarning o'zgarish qobiliyati bor? Agar mum hech narsa bilan qo'shilmaydigan bo'lganida, olov ham, non ham, hayot ham bo'lmas edi. Agar hamma narsa hamma narsa bilan to'xtovsiz qo'shilaverganida, dunyo bir kunda kulga aylanardi. Olam shu ikkisining orasida turibdi: moddalar o'zgaradi, lekin qonun bilan, o'z vaqtida va o'z o'lchovida.</p>
  <p>Qur'on olamni bir marta qurib, tashlab qo'yilgan bino kabi emas, har lahza yangi ish bo'layotgan joy sifatida tasvirlaydi:</p>
  ${AR("كُلَّ يَوْمٍ هُوَ فِي شَأْنٍ")}
  <p><b>Ma'nosi:</b> U har kuni (har lahza) bir ishdadir. <span class="src">— Rahmon, 29</span></p>
  <p>Mufassirlar buni «yaratadi, rizq beradi, tiriltiradi, o'ldiradi, birini ko'taradi, birini tushiradi» deb izohlaganlar. Bitta sham alangasida bir soniyada bo'layotgan aylanishlarni sanab chiqishga umrimiz yetmaydi, U esa butun olamni shunday boshqaradi.</p>`},
 {lbl:D, h:"Shamning hisob-kitobi", deep:true, html:`
  <p>Parafin — uglerod va vodorod atomlaridan tuzilgan uzun zanjirli molekulalar aralashmasi. O'rtacha bittasining yonishini shunday yozish mumkin:</p>
  <div class="formula">C₂₅H₅₂ + 38 O₂ → 25 CO₂ + 26 H₂O</div>
  <p>Chap va o'ng tomonni sanab chiqing: uglerod 25 ta va 25 ta, vodorod 52 ta va 52 ta, kislorod 76 ta va 76 ta. Hech bir atom yo'qolmagan ham, qo'shilmagan ham — faqat sheriklarini almashtirgan. Bu qonunga 7-darsda alohida to'xtalamiz.</p>
  <p>Og'irlikda esa kutilmagan natija chiqadi: 100 gramm sham yonganda taxminan 310 gramm karbonat angidrid va 130 gramm suv hosil bo'ladi, jami 440 gramm. Ortiqcha 340 grammi — havodan olingan kislorod. Demak, sham «yo'qolmagan», balki to'rt baravar og'irroq, lekin ko'zga ko'rinmas narsaga aylangan.</p>
  <p>Alanganing sariq rangi esa hali yonib ulgurmagan mayda qurum zarralarining cho'g'lanishidan. Oq qog'ozni alanga ustida bir lahza tutsangiz, qora dog' qoladi: bu — o'sha qurum.</p>`},
 {lbl:X, h:"O'zgaruvchi olam, o'zgarmas Yaratuvchi", html:`
  <p>Bitta shamdan boshladik va ikki xil o'zgarishni ajratdik: biri faqat ko'rinishni, ikkinchisi moddaning o'zini almashtiradi. Mum yo'qolib ketmadi, u suv va havoga aylandi.</p>
  <p>Biz «yasaymiz» deganimizda, bor narsadan boshqasini hosil qilamiz: undan non, mumdan nur. Hech bir kimyogar bitta atomni ham yo'qdan yaratmagan. Moddalarning o'zini ham, ularning bir-biriga aylanish qonunini ham yaratgan Zotning ismi:</p>
  ${NM(1)}
  ${AR("قُلِ اللَّهُ خَالِقُ كُلِّ شَيْءٍ وَهُوَ الْوَاحِدُ الْقَهَّارُ")}
  <p><b>Ma'nosi:</b> Ayting: «Alloh har bir narsaning Yaratuvchisidir. U yagona va hamma narsa ustidan g'olibdir». <span class="src">— Ra'd, 16</span></p>
  <p>Bugun oshxonada bir narsa pishayotganda to'xtab, o'zingizdan so'rang: bu yerda qaysi o'zgarish fizik, qaysi biri kimyoviy?</p>`}
 ],
 quiz:[
  {q:"Qaysi biri kimyoviy o'zgarish?", o:["Muzning erishi","Shamning yonishi","Qog'ozning yirtilishi","Suvning qaynashi"], a:1},
  {q:"Sham yonganda qaysi ikki modda hosil bo'ladi?", o:["Kislorod va azot","Karbonat angidrid va suv","Tuz va suv","Vodorod va kul"], a:1},
  {q:"Idish ostidagi sham nega o'chadi?", o:["Mum tugaydi","Kislorod kamayib ketadi","Idish sovuq bo'lgani uchun","Yorug'lik chiqmagani uchun"], a:1},
  {q:"100 g sham yonganda hosil bo'lgan moddalar nega 100 g dan og'ir?", o:["Havodagi kislorod qo'shilgani uchun","Issiqlik og'ir bo'lgani uchun","O'lchov xatosi","Atomlar ko'paygani uchun"], a:0},
  {q:"«U har kuni bir ishdadir» — qaysi oyat?", o:["Ra'd, 16","Rahmon, 29","Furqon, 2","Yosin, 80"], a:1}],
 think:"Bugun ko'rgan uchta o'zgarishni yozing. Har biri fizikmi yoki kimyoviymi? Qanday bildingiz?"
};
E[1]={ sim:{after:1,id:'kCandle'}, share:{quote:"Sham yo'qolmaydi. U suv va havoga aylanadi. Olamda hech narsa bekorga ketmaydi.", ar:"كُلَّ يَوْمٍ هُوَ فِي شَأْنٍ", mean:"«U har kuni bir ishdadir» — Rahmon, 29"} };

// ================= 2-dars: Element, birikma, aralashma =================
L[2]={ title:"Element, birikma, aralashma", parts:[
 {lbl:B1, h:"Ikki ming yillik xato", html:`
  <p>Qadimgi yunonlar olam to'rt narsadan — tuproq, suv, havo va olovdan tuzilgan deb o'ylagan. Bu fikr shunchalik ishonarli ediki, ikki ming yil davomida deyarli hech kim shubha qilmadi. Suv — suv-da, uni yana nimaga bo'lish mumkin?</p>
  <p>1780-yillarda ingliz olimi Genri Kavendish bir g'alati gazni yoqdi. U metallga kislota quyganda ajralgan, havodan o'n to'rt marta yengil gaz edi. Gaz yongach, idish devorida tomchilar paydo bo'ldi. Kavendish ularni tekshirib ko'rdi: bu toza <b>suv</b> edi. Fransuz olimi Antuan Lavuazye esa teskari yo'ldan yurib, suvni parchaladi va undan ikki xil gaz oldi. «Oddiy» deb hisoblangan suv ikki narsadan yasalgan ekan.</p>`},
 {lbl:KI, h:"Uch xil modda", html:`
  <p>Shu kundan boshlab moddalarni aniq ajratish mumkin bo'ldi. Boshqa moddalarga ajralmaydigan, bir xil atomlardan tuzilgan modda <b>element</b> deyiladi: temir, oltin, kislorod, uglerod. Bugun 118 ta element ma'lum, shulardan 90 dan ortig'i tabiatda uchraydi, qolganlarini odam laboratoriyada hosil qilgan.</p>
  <p>Ikki yoki undan ko'p element <b>aniq nisbatda</b> bir-biriga bog'lansa, <b>birikma</b> hosil bo'ladi. Suvda har ikkita vodorod atomiga bitta kislorod to'g'ri keladi — H₂O. Buloq suvida ham, ko'z yoshida ham, kosmosdagi muzda ham nisbat bir xil. Bu nisbatni o'zgartirsangiz, boshqa modda chiqadi: H₂O₂ — jarohatga quyiladigan vodorod peroksid, uni ichib bo'lmaydi.</p>
  <p>Moddalar bir-biriga bog'lanmasdan shunchaki yonma-yon tursa, bu <b>aralashma</b>. Havo, choy, tuproq, sho'rva, dengiz suvi — aralashmalar. Ularda nisbat erkin: choyni quyuq ham, suyuq ham damlash mumkin. Eng muhimi, aralashmadagi har bir modda o'z xossasini saqlaydi va shuning uchun uni qaytadan ajratib olsa bo'ladi. Quyida temir, qum va tuz aralashib ketgan. Ularni to'g'ri tartibda ajratib ko'ring.</p>`},
 {lbl:KI, h:"Butun boshqa, qismlar boshqa", html:`
  <p>Siz har bir moddaning o'ziga xos fe'lidan foydalandingiz: temir magnitga tortiladi, tuz suvda eriydi, qum esa na unisini, na bunisini qiladi. Kimyogarlar neftni benzin va kerosinga, qonni tarkibiy qismlarga, atirguldan atirni xuddi shu mantiq bilan ajratadi. Haydash va filtrlash asboblarini IX–X asrlarda Jobir ibn Hayyon va Abu Bakr ar-Roziy keng qo'llagan. «Alkimyo» so'zining o'zi ham arabcha «al-kimiyo»dan olingan.</p>
  <p>Birikma esa butunlay boshqa olam. Vodorod — portlab yonadigan gaz. Kislorod — olovni kuchaytiradigan gaz. Ikkalasini bog'lasangiz, olovni <b>o'chiradigan</b> suyuqlik chiqadi. Suvning na namligi, na chanqoq bosishi vodorodda ham, kislorodda ham yo'q edi. Birikmada qismlar shunchaki qo'shilmaydi, ulardan yangi narsa dunyoga keladi.</p>`},
 {lbl:CH, h:"Yangi xossa qayerdan keldi?", html:`
  <p>Bugungi kimyogar atomlar qanday joylashganini bilsa, suvning ko'p xossalarini hisoblab chiqa oladi. Bu katta yutuq. Lekin hisob «shunday bo'ladi» deb ko'rsatadi, xolos. Portlovchi va yondiruvchi ikki gazdan aynan hayot suyuqligi chiqadigan qilib qo'yilgan qonunning o'zi hisobning ichidan chiqmaydi, u hisobga tayyor holda beriladi.</p>
  <p>Yana bir e'tiborli narsa: ichimlik suvimiz sho'r dengizdan keladi. Quyosh dengizni bug'latadi, tuz pastda qoladi, suv yuqoriga ko'tariladi va toza holda yog'adi. Siz hozirgina tuzni suvdan ajratish uchun aynan shu usulni ishlatdingiz. Qur'on shu ajratishni eslatib, so'raydi:</p>
  ${AR("أَفَرَأَيْتُمُ الْمَاءَ الَّذِي تَشْرَبُونَ ۝ أَأَنتُمْ أَنزَلْتُمُوهُ مِنَ الْمُزْنِ أَمْ نَحْنُ الْمُنزِلُونَ ۝ لَوْ نَشَاءُ جَعَلْنَاهُ أُجَاجًا فَلَوْلَا تَشْكُرُونَ")}
  <p><b>Ma'nosi:</b> Ichayotgan suvingizni o'ylab ko'rdingizmi? Uni bulutdan siz tushirdingizmi yoki Biz tushiruvchimizmi? Agar xohlasak, uni sho'r qilib qo'yardik. Shukr qilmaysizmi? <span class="src">— Voqea, 68–70</span></p>
  <p>Suv bug'lanadigan, tuz esa bug'lanmaydigan bo'lib yaratilgani uchun yomg'ir chuchuk. Shu bitta farq bo'lmaganida, quruqlikda daraxt ham, odam ham yashay olmas edi.</p>`},
 {lbl:D, h:"Tanangizdagi elementlar", deep:true, html:`
  <p>Yuz o'n sakkiz elementdan tanangizning 96 foizini atigi to'rttasi tashkil qiladi: kislorod (65%), uglerod (18%), vodorod (10%) va azot (3%). Qolganlarining ulushi kichik, lekin o'rni katta: kalsiy va fosfor — suyakda, temir — qonda, natriy va kaliy — asab signalida, yod — qalqonsimon bezda.</p>
  <p>Butun tanadagi temir 3–4 gramm, ya'ni bitta mixcha. Yod esa atigi 15–20 milligramm. Shu zarracha yetishmasa, bolaning aqliy rivojlanishi orqada qolishi mumkin. Shuning uchun ko'p mamlakatlarda, jumladan O'zbekistonda, osh tuzi yodlanadi.</p>
  <p>Birikmalar soni esa elementlardan beqiyos ko'p: hozirgacha yuz milliondan ortiq modda ro'yxatga olingan. Yuzga yaqin «harf»dan yuz millionlab «so'z».</p>`},
 {lbl:X, h:"Ajratib yaratuvchi", html:`
  <p>Element — bir xil atomlar. Birikma — aniq nisbatda bog'langan elementlar va yangi xossa. Aralashma — yonma-yon turgan, har biri o'zligini saqlagan moddalar.</p>
  <p>Har bir moddaga boshqasidan ajralib turadigan fe'l berilgan. Shu farqlar bo'lmasa, na suv tozalanar, na temir qumdan ajralar, na qon tanlab ish ko'rar edi. Yaratganini bir-biridan ajratib, har birini o'ziga xos qilib bunyod etgan Zotning ismi:</p>
  ${NM(2)}
  ${AR("هُوَ اللَّهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ ۖ لَهُ الْأَسْمَاءُ الْحُسْنَىٰ")}
  <p><b>Ma'nosi:</b> U — Alloh, Yaratuvchi, Bunyod etuvchi, Surat beruvchidir. Go'zal ismlar Unikidir. <span class="src">— Hashr, 24</span></p>
  <p>Bugun suv ichayotganda bir lahza to'xtang: qo'lingizda portlovchi va yondiruvchi ikki gazdan yasalgan, dengizdan ajratib berilgan ne'mat turibdi.</p>`}
 ],
 quiz:[
  {q:"Qaysi biri element?", o:["Suv","Havo","Oltin","Osh tuzi"], a:2},
  {q:"Birikmaning aralashmadan asosiy farqi nima?", o:["Doim suyuq bo'ladi","Elementlar aniq nisbatda bog'langan va yangi xossa paydo bo'lgan","Uni magnit bilan ajratsa bo'ladi","Faqat laboratoriyada olinadi"], a:1},
  {q:"Tuzli suvdan tuzni qanday ajratib olamiz?", o:["Magnit bilan","Suvni bug'latib","Elakdan o'tkazib","Aralashtirib"], a:1},
  {q:"Inson tanasining taxminan 96 foizini nechta element tashkil qiladi?", o:["4 ta","20 ta","60 ta","118 ta"], a:0},
  {q:"«Agar xohlasak, uni sho'r qilib qo'yardik. Shukr qilmaysizmi?» — qaysi oyat?", o:["Hashr, 24","Voqea, 70","Mulk, 30","Nahl, 66"], a:1}],
 think:"Oshxonangizdan bittadan element, birikma va aralashma toping. (Maslahat: alyumin folga, suv, salat.)"
};
E[2]={ sim:{after:1,id:'kSeparate'}, share:{quote:"Portlovchi gaz va yondiruvchi gazdan olovni o'chiradigan suv yaratildi.", ar:"لَوْ نَشَاءُ جَعَلْنَاهُ أُجَاجًا فَلَوْلَا تَشْكُرُونَ", mean:"«Agar xohlasak, uni sho'r qilib qo'yardik. Shukr qilmaysizmi?» — Voqea, 70"} };

// ================= 3-dars: Davriy jadval =================
L[3]={ title:"Davriy jadval", parts:[
 {lbl:B1, h:"Bo'sh qoldirilgan kataklar", html:`
  <p>1869-yilda rus olimi Dmitriy Mendeleyev talabalar uchun darslik yozayotgan edi va bir muammoga duch keldi: 63 ta ma'lum elementni qaysi tartibda tushuntirish kerak? U har bir elementni alohida qog'ozga yozib, ularni og'irligi bo'yicha qator qilib terdi. Shunda bir narsa ko'zga tashlandi: ma'lum oraliqdan keyin xossalar <b>takrorlana boshlar</b> edi.</p>
  <p>Lekin ba'zi joylarda qator buzilib qolardi. Boshqa odam bo'lganida, «demak, qoida noto'g'ri» deb tashlab ketardi. Mendeleyev esa qoidaga ishondi va kataklarni <b>bo'sh qoldirdi</b>: «Bu yerda hali topilmagan element bor». Hatto uchtasining og'irligi va xossalarini oldindan yozib qo'ydi.</p>`},
 {lbl:KI, h:"Bashorat ro'yobga chiqdi", html:`
  <p>Olti yil o'tib, 1875-yilda fransuz olimi Lekok de Buabodran yangi metall — galliyni topdi. Uning zichligini o'lchab, 4,7 deb e'lon qildi. Mendeleyev elementni umrida ko'rmagan edi, lekin xat yozib, «qaytadan o'lchang, 5,9 atrofida bo'lishi kerak» dedi. Metallni yaxshiroq tozalab, qayta o'lchashdi: 5,9 chiqdi. 1886-yilda topilgan germaniy ham bashoratga deyarli to'liq mos keldi: Mendeleyev atom massasini 72 degan edi, tajribada 72,6 chiqdi.</p>
  <p>Bugun bilamizki, elementlarning haqiqiy «tartib raqami» og'irlik emas, yadrodagi <b>protonlar soni</b> (fizika kitobining ${FZ(26,"atom ichidagi tartib")} darsini eslang). Birinchi — vodorod, bitta proton. Ikkinchi — geliy, ikkita. Va shu tariqa bitta ham raqam tashlab ketilmagan holda 118 gacha.</p>
  <p>Jadvaldagi har bir <b>ustun</b> — bir oila: a'zolarining fe'li o'xshash. Har bir <b>qator</b> — yangi davr: xossalar boshidan takrorlanadi. Quyida dastlabki yigirmata element bor, ularni bosib, tanishib chiqing.</p>`},
 {lbl:KI, h:"Bir ustun — bir oila", html:`
  <p>Birinchi ustundagi litiy, natriy va kaliyga qarang: uchalasi ham yumshoq metall, pichoq bilan kesiladi va suvga tashlasangiz, jazavaga tushib, vodorod ajratadi. Ettinchi (jadvalda 17-) ustundagi ftor va xlor — o'tkir, zaharli gazlar. Oxirgi ustundagi geliy, neon va argon esa deyarli hech kim bilan ishi yo'q, tinch gazlar.</p>
  <p>Jadvalning amaliy foydasi katta. Stronsiy kalsiyning ostida turadi, demak, u organizmda suyakka boradi — shifokorlar uchun bu muhim ogohlantirish. Kremniy uglerodning ostida, shuning uchun u ham to'rtta bog' hosil qiladi — chiplar shunga asoslangan. Bir elementni bilsangiz, uning butun ustuni haqida taxmin qila olasiz.</p>
  <p>Demak, olamning barcha moddalari — tog'lar, dengizlar, daraxtlar, siz va men — bitta varaqqa sig'adigan jadvalning kataklaridan yig'ilgan.</p>`},
 {lbl:CH, h:"Tartib topildi, ixtiro qilinmadi", html:`
  <p>Mendeleyev jadvalni o'zi o'ylab chiqarganida, galliy unga bo'ysunmagan bo'lardi. Galliy odam bilmasdan ancha oldin, Yer paydo bo'lganidan beri o'sha joyda, o'sha xossalar bilan turgan edi. Olim tartibni yaratmadi, uni <b>o'qidi</b>. Oldindan aytilgan elementning keyin topilishi ham faqat tartib haqiqatan mavjud bo'lsa mumkin.</p>
  <p>Kvant fizikasi bugun bu takrorlanishni elektronlarning joylashuvi bilan tushuntiradi (keyingi darsda ko'ramiz). Lekin savol yo'qolmaydi, faqat chuqurlashadi: nega elektronlar aynan shunday qonunga bo'ysunadi va nega bu qonun sayyora, hujayra va aql uchun kerakli har bir elementni beradi? Qur'on narsalarning manbasi va o'lchovi haqida shunday deydi:</p>
  ${AR("وَإِن مِّن شَيْءٍ إِلَّا عِندَنَا خَزَائِنُهُ وَمَا نُنَزِّلُهُ إِلَّا بِقَدَرٍ مَّعْلُومٍ")}
  <p><b>Ma'nosi:</b> Hech bir narsa yo'qki, uning xazinalari Bizning huzurimizda bo'lmasa. Biz uni faqat ma'lum o'lchov bilan tushiramiz. <span class="src">— Hijr, 21</span></p>
  <p>Oyat davriy jadval haqida deyish to'g'ri bo'lmaydi. Lekin jadvalni ko'rgan odam «ma'lum o'lchov» so'zining ma'nosini boshqacha his qiladi.</p>`},
 {lbl:D, h:"Jadvalning chekkalari", deep:true, html:`
  <p>Koinotdagi oddiy moddaning og'irlik bo'yicha to'rtdan uch qismi vodorod, deyarli qolgan hammasi geliy. Biz uchun muhim bo'lgan kislorod, uglerod va temir ikki foizcha, xolos. Ular qayerda «pishirilgani»ni fizika kitobining ${FZ(27,"yulduzlar darsida")} ko'rgan edik.</p>
  <p>Vismutdan (83) keyingi barcha elementlar radioaktiv: yadrosi katta va beqaror. Uran (92) milliardlab yil chidaydi, 118-element — oganesson esa soniyaning mingdan biridan ham kam yashaydi. Uning atomlari dunyoda sanoqligina hosil qilingan.</p>
  <p>Elementlarning xalqaro belgilari ko'pincha lotincha nomidan: temir — Fe (ferrum), oltin — Au (aurum), natriy — Na, kaliy — K. Oxirgisi lotinchaga arabcha «al-qaliy» (o'simlik kuli) so'zidan kirgan.</p>`},
 {lbl:X, h:"Har narsa o'z o'rnida", html:`
  <p>Tartibga ishongan bir olim ko'rmagan narsasini oldindan aytib berdi. Yuz o'n sakkiz element — tartib raqami bo'yicha bitta ham bo'sh joysiz qator, ustunlarda esa o'xshash oilalar.</p>
  <p>Har narsani o'z o'rniga qo'yib, birini oldinga, birini keyinga tartiblagan Zotning ismlari:</p>
  ${NM(3)}
  <p>Payg'ambarimiz (sollallohu alayhi vasallam) tungi namozda shunday duo qilar edilar:</p>
  ${AR("أَنْتَ الْمُقَدِّمُ وَأَنْتَ الْمُؤَخِّرُ لَا إِلَهَ إِلَّا أَنْتَ")}
  <p><b>Ma'nosi:</b> Oldinga qo'yuvchi ham Sensan, keyinga qo'yuvchi ham Sensan. Sendan o'zga iloh yo'q. <span class="src">— Buxoriy, 1120; Muslim, 771</span></p>
  <p>Hayotda ham ba'zan «mening o'rnim qayerda?» deb qiynalamiz. Eng yengil vodorodning ham, eng og'ir uranning ham jadvalda aniq joyi bor. Sizniki ham bor.</p>`}
 ],
 quiz:[
  {q:"Elementning davriy jadvaldagi tartib raqami nimani bildiradi?", o:["Og'irligini","Yadrodagi protonlar sonini","Topilgan yilini","Rangini"], a:1},
  {q:"Mendeleyev jadvalda nega bo'sh kataklar qoldirgan?", o:["Xato qilgani uchun","Hali topilmagan elementlar borligiga ishongani uchun","Joy yetmagani uchun","Chiroyli bo'lishi uchun"], a:1},
  {q:"Bir ustundagi elementlar qanday bo'ladi?", o:["Bir xil og'irlikda","Fe'li o'xshash","Hammasi gaz","Hammasi zaharli"], a:1},
  {q:"Kaliy (K) nomi qaysi so'zdan kelib chiqqan?", o:["Arabcha «al-qaliy» — o'simlik kuli","Yunoncha «quyosh»","Olim ismidan","Shahar nomidan"], a:0},
  {q:"«Biz uni faqat ma'lum o'lchov bilan tushiramiz» — qaysi oyat?", o:["Hijr, 21","Qamar, 49","Ra'd, 16","Mulk, 3"], a:0}],
 think:"Mendeleyev qonunga ishongani uchun ko'rmagan narsasini aytib bera oldi. Siz ko'rmasdan, lekin dalil bilan ishonadigan narsalar bormi? Misol yozing."
};
E[3]={ sim:{after:1,id:'kPtable'}, share:{quote:"Olim tartibni yaratmadi. U tartibni o'qidi.", ar:"وَمَا نُنَزِّلُهُ إِلَّا بِقَدَرٍ مَّعْلُومٍ", mean:"«Biz uni faqat ma'lum o'lchov bilan tushiramiz» — Hijr, 21"} };

// ================= 4-dars: Elektronlar =================
L[4]={ title:"Elektronlar: moddaning fe'l-atvori", parts:[
 {lbl:B1, h:"«Dangasa» gaz", html:`
  <p>1890-yillarda ingliz olimi lord Reley azotning zichligini o'lchab, g'alati holatga duch keldi. Havodan olingan azotning bir litri 1,257 gramm, kimyoviy birikmadan olingan azotniki esa 1,251 gramm chiqardi. Farq pashshaning og'irligidan ham kichik edi. Ko'pchilik buni xatoga yo'yardi. Reley esa ikki yil shu mitti farqning ortidan yurdi.</p>
  <p>1894-yilda u kimyogar Uilyam Ramzay bilan birga javobni topdi: havoda hech kim bilmagan yana bir gaz bor ekan. Uni qizdirishdi, elektr uchqunidan o'tkazishdi, eng o'tkir moddalarga qo'shishdi — u hech narsa bilan qo'shilmadi. Shuning uchun unga yunoncha «dangasa» degan nom berishdi: <b>argon</b>. Siz har nafasda uning bir foizini yutib, o'zgarishsiz qaytarib chiqarasiz.</p>
  <p>Nega natriy suvni ko'rishi bilan portlaydi-yu, argon hech kimga qo'shilmaydi? Javob atomning eng chekkasida.</p>`},
 {lbl:KI, h:"Qavatlar va sakkiz qoidasi", html:`
  <p>Atomdagi elektronlar yadro atrofida tartibsiz emas, <b>qavat-qavat</b> joylashadi. Birinchi qavatga ko'pi bilan 2 ta, ikkinchisiga 8 ta sig'adi. Kimyoda deyarli hamma ishni eng <b>tashqi qavat</b> hal qiladi, chunki ikki atom uchrashganda bir-biriga aynan shu tomoni bilan tegadi.</p>
  <p>Tashqi qavat to'lgan bo'lsa, atom «tinch»: unga hech narsa kerak emas. Neon va argonning tashqi qavatida 8 tadan elektron bor, geliyda esa 2 ta — uning yagona qavati shu bilan to'la. Qolgan atomlar esa xuddi shu holatga intiladi:</p>
  <ul><li>Tashqarida <b>1–3 ta</b> elektron bo'lsa, ularni <b>berib</b> yuborish osonroq. Bular — metallar.</li><li>Tashqarida <b>5–7 ta</b> bo'lsa, yetishmaganini <b>olib</b> to'ldirish osonroq. Bular — nometallar.</li><li>Tashqarida <b>4 ta</b> bo'lsa, atom ko'pincha <b>baham ko'radi</b>. Uglerod shunday, va bu uni hayot elementi qiladi.</li></ul>
  <p>Mana, davriy jadvaldagi takrorlanishning siri: har bir yangi qatorda yangi qavat boshlanadi va xuddi o'sha tashqi sonlar qaytadan keladi. Atomni o'zingiz yig'ib ko'ring.</p>`},
 {lbl:KI, h:"Fe'ldan taqdirga", html:`
  <p>Natriyda tashqi qavatda bitta, xlorda yettita elektron. Biri bermoqchi, biri olmoqchi — ular uchrashsa nima bo'lishi keyingi darsning mavzusi. Kalsiy ikkita beradi, kislorod ikkita oladi: ohak (CaO) bittaga bitta nisbatda. Alyuminiy uchta beradi, shuning uchun ikkita alyuminiyga uchta kislorod to'g'ri keladi: Al₂O₃.</p>
  <p>Ko'rdingizmi, birikmaning formulasi yodlanadigan narsa emas, <b>hisob-kitob</b> ekan. Tashqi qavatni bilsangiz, H₂O ni ham, NH₃ (ammiak) ni ham, CH₄ (tabiiy gaz) ni ham o'zingiz chiqarib olasiz: vodorodga bitta elektron yetishmaydi, kislorodga ikkita, azotga uchta, uglerodga to'rtta.</p>
  <p>«Dangasa» argon esa aynan shu fe'li bilan foydali: payvandchi cho'g'langan metallni havodan argon bilan to'sadi, oynalar orasiga issiqlik chiqmasligi uchun argon to'ldiriladi. Olamda ishsiz narsa yo'q, har birining xizmati o'z fe'liga mos.</p>`},
 {lbl:CH, h:"Kim yo'lga soldi?", html:`
  <p>«Atom elektron berishni xohlaydi», «sakkiztaga intiladi» deymiz. Bu qulay gap, lekin atomda xohish ham, bilim ham yo'q. U sanashni bilmaydi. Aniqroq aytsak, elektronlar energiyasi eng past joylashuvga keladi. Kvant fizikasi buni juda aniq hisoblaydi. Lekin «nega aynan shunday qonun bor?» degan savolda fizik ham, kimyogar ham to'xtaydi: qonun topiladi, lekin u o'zini o'zi yozmagan.</p>
  <p>Aqlsiz zarraning har safar bexato bir xil yo'l tutishi Qur'ondagi ikki so'zni eslatadi: o'lchab qo'ydi va yo'lga soldi.</p>
  ${AR("سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى ۝ الَّذِي خَلَقَ فَسَوَّىٰ ۝ وَالَّذِي قَدَّرَ فَهَدَىٰ")}
  <p><b>Ma'nosi:</b> Eng oliy Robbingning ismini poklab yod et. U yaratib, raso qilgan Zotdir. U o'lchab, yo'lga solgan Zotdir. <span class="src">— A'lo, 1–3</span></p>
  <p>Har kuni sajdada «Subhana Robbiyal a'lo» deymiz. Bu tasbeh aynan shu oyatdan. Peshonangiz yerga tekkanda, peshona ham, yer ham o'z yo'lidan adashmaydigan elektronlardan tuzilganini eslang.</p>`},
 {lbl:D, h:"Sakkiz qoidasining chegarasi", deep:true, html:`
  <p>«Sakkiz qoidasi» dastlabki yigirmata element uchun juda yaxshi ishlaydi, lekin mutlaq qonun emas. Temir va mis kabi metallarda ichkari qavatlar ham ishga aralashadi, shuning uchun temir goh ikkita, goh uchta elektron beradi. Oltingugurt va fosfor ba'zan sakkiztadan ko'prog'i bilan bog'langandek ko'rinadi.</p>
  <p>«Butunlay dangasa» gaz ham yo'q ekan: 1962-yilda Nil Bartlett ksenonni birikmaga kiritdi. Argonning birikmasi esa 2000-yilda, minus 250 daraja atrofidagi sovuqda olindi.</p>
  <p>Elektronlar aslida halqa bo'ylab aylanadigan sharcha ham emas. Ular yadro atrofida bulutdek yoyilgan va bu bulutlarning shakli (orbitallar) molekulaning shaklini belgilaydi. Bunga 6-darsda qaytamiz. Darsdagi halqali rasm — haqiqatning soddalashtirilgan, lekin foydali xaritasi.</p>`},
 {lbl:X, h:"Har kimga loyig'ini bergan", html:`
  <p>Pashsha og'irligidan ham kichik farqdan havodagi noma'lum gaz topildi. Atomning fe'lini uning tashqi elektronlari belgilaydi: kimdir beradi, kimdir oladi, kimdir baham ko'radi.</p>
  <p>Olamning butun boyligi shu berish va olishga qurilgan. Lekin beruvchining o'zi ham avval olgan bo'ladi. Hammaga loyig'ini ato etgan, Undan oluvchi yo'q Zotning ismi:</p>
  ${NM(4)}
  ${AR("كُلًّا نُّمِدُّ هَٰؤُلَاءِ وَهَٰؤُلَاءِ مِنْ عَطَاءِ رَبِّكَ ۚ وَمَا كَانَ عَطَاءُ رَبِّكَ مَحْظُورًا")}
  <p><b>Ma'nosi:</b> Barchasiga — bularga ham, ularga ham Robbingning atosidan berib turamiz. Robbingning atosi hech kimdan man etilgan emas. <span class="src">— Isro, 20</span></p>
  <p>Payg'ambarimiz (sollallohu alayhi vasallam): «Alloh beruvchidir, men esa taqsimlovchiman», deganlar (Buxoriy, 3116). Bugun kimgadir bir narsa berayotganingizda eslang: siz ham taqsimlovchisiz, xolos.</p>`}
 ],
 quiz:[
  {q:"Atomning kimyoviy fe'lini asosan nima belgilaydi?", o:["Yadroning rangi","Tashqi qavatdagi elektronlar","Neytronlar soni","Atomning yoshi"], a:1},
  {q:"Argon nega deyarli hech narsa bilan birikmaydi?", o:["Juda og'ir","Tashqi qavati to'la","Juda sovuq","Elektroni yo'q"], a:1},
  {q:"Tashqi qavatida 1 ta elektroni bor atom odatda nima qiladi?", o:["Uni beradi","Yana 7 ta oladi","Yadrosini almashtiradi","Hech narsa"], a:0},
  {q:"Azotga 3 ta elektron yetishmaydi, vodorodga 1 ta. Ammiak formulasi qanday?", o:["NH","NH₃","N₃H","N₂H"], a:1},
  {q:"«U o'lchab, yo'lga solgan Zotdir» — qaysi oyat?", o:["A'lo, 3","Isro, 20","Hijr, 21","Rahmon, 29"], a:0}],
 think:"Reley deyarli sezilmaydigan farqni «xato» deb tashlab yubormadi. Siz hayotingizda qaysi mayda belgiga e'tibor berishingiz kerak?"
};
E[4]={ sim:{after:1,id:'kShells'}, share:{quote:"Atom sanashni bilmaydi, lekin hech qachon adashmaydi.", ar:"وَالَّذِي قَدَّرَ فَهَدَىٰ", mean:"«U o'lchab, yo'lga solgan Zotdir» — A'lo, 3"} };

// ================= 5-dars: Kimyoviy bog' =================
L[5]={ title:"Kimyoviy bog': osh tuzi siri", parts:[
 {lbl:B1, h:"Ikki xavfli modda", html:`
  <p>Natriy — kumushrang, yumshoq metall. Uni kerosin ostida saqlashadi, chunki suvga tegsa, shiddat bilan yonib, portlashi mumkin. Xlor — sarg'ish-yashil, bo'g'uvchi gaz. 1915-yil aprelida Belgiyaning Ipr shahri yonida u birinchi marta katta miqyosda qurol sifatida ishlatilgan va minglab askarning o'pkasini kuydirgan.</p>
  <p>Endi shu ikkisini qo'shing. Kuchli yorug'lik va issiqlik chiqadi, so'ng idish tubida oq kukun qoladi. Uni tatib ko'rsangiz bo'ladi: bu <b>osh tuzi</b>. Kecha palovingizga solingan, tomirlaringizda oqayotgan, usiz yuragingiz ura olmaydigan modda.</p>
  <p>Zahar bilan portlovchi qanday qilib ne'matga aylandi?</p>`},
 {lbl:KI, h:"Berish va olish", html:`
  <p>O'tgan darsdan bilamiz: natriyning tashqi qavatida bitta ortiqcha elektron, xlorda esa bittasi yetishmaydi. Uchrashganda natriy elektronini xlorga beradi. Endi natriyda bitta manfiy zarra kam — u musbat zaryadlandi (Na⁺). Xlorda bitta ortiq — u manfiy bo'ldi (Cl⁻). Zaryadlangan atomlar <b>ion</b> deyiladi, qarama-qarshi zaryadlar esa bir-birini tortadi (fizika kitobining ${FZ(22,"zaryad darsini")} eslang). Bu — <b>ion bog'</b>.</p>
  <p>Ikki atomning hech biri elektronini butunlay bergisi kelmasa, ular elektronlarni <b>o'rtaga qo'yib</b>, birga ishlatadi. Bu — <b>kovalent bog'</b>. Suv, havodagi kislorod, qand, yog', DNK — shunday bog'langan. Metallarda esa tashqi elektronlar hech kimniki emas, umumiy «dengiz» bo'lib oqib yuradi. Bu — <b>metall bog'</b>; metall shuning uchun tok o'tkazadi, egiladi va yaltiraydi.</p>
  <p>Berish, baham ko'rish va umumiy mulk — moddani ushlab turgan uch xil munosabat. Quyida ikki elementni tanlab, ular qaysi yo'l bilan bog'lanishini ko'ring.</p>`},
 {lbl:KI, h:"Tuz bitta emas, milliardlar", html:`
  <p>Tuz donasida alohida «natriy-xlor juftliklari» yo'q. Har bir natriy oltita xlor bilan, har bir xlor oltita natriy bilan o'ralgan va bu tartib uch tomonga milliardlab marta takrorlangan. Shuning uchun tuz donasi kattalashtiruvchi oynada mitti <b>kubchaga</b> o'xshaydi: ko'zga ko'rinadigan shakl ko'rinmas tartibning aksidir. Uni eritish uchun 801 daraja kerak, suvga solsangiz esa bir daqiqada tarqalib ketadi.</p>
  <p>Tanangizda tuzning ionlari asab signalini tashiydi (biologiya kitobining ${BL(24,"miya va asab")} darsi), suvni hujayra ichi va tashqarisida ushlab turadi. Lekin bu yerda ham o'lchov bor: Jahon sog'liqni saqlash tashkiloti kattalarga kuniga 5 grammdan, ya'ni bir choy qoshiqdan kam tuz iste'mol qilishni tavsiya etadi.</p>
  <p class="note">Xavfsizlik: natriy va xlor bilan tajribani hech qachon uyda qilmang. Uyda ham bir xavf bor: xlorli oqartirgichni kislotali tozalagich (sirka, hojatxona vositasi) yoki nashatir bilan aralashtirmang — zaharli gaz ajraladi.</p>`},
 {lbl:CH, h:"Bog'lash kimning ishi?", html:`
  <p>Kimyo ikki atom qanday bog'lanishini hisoblab beradi. Ulfat bo'lmagan ikki narsadan yangi, foydali bir narsa chiqishini esa har safar hayrat bilan ko'radi. Natriyni o'rganib, uning ovqatga lazzat berishini bashorat qila olmaysiz. Xlorga qarab, unda yurak urishi uchun kerakli narsa borligi xayolingizga kelmaydi.</p>
  <p>Odamlar orasida ham shunday bo'lgan. Madinadagi Avs va Xazraj qabilalari yuz yilcha bir-birining qonini to'kkan, so'ng iymon ularni aka-uka qilgan. Qur'on bu bog'lanishni eslatadi:</p>
  ${AR("وَأَلَّفَ بَيْنَ قُلُوبِهِمْ ۚ لَوْ أَنفَقْتَ مَا فِي الْأَرْضِ جَمِيعًا مَّا أَلَّفْتَ بَيْنَ قُلُوبِهِمْ وَلَٰكِنَّ اللَّهَ أَلَّفَ بَيْنَهُمْ")}
  <p><b>Ma'nosi:</b> U ularning qalblarini birlashtirdi. Agar yerdagi hamma narsani sarflasangiz ham, ularning qalblarini birlashtira olmas edingiz. Lekin Alloh ularni birlashtirdi. <span class="src">— Anfol, 63</span></p>
  <p>Oyat atomlar haqida emas, qalblar haqida. Lekin ikkisida ham bir xil dars bor: yaqinlashtirish bizning harakatimiz, bir narsaga aylantirish esa Undan.</p>`},
 {lbl:D, h:"Bog'ning kuchi", deep:true, html:`
  <p>Atomning elektronni o'ziga tortish kuchi <b>elektromanfiylik</b> deyiladi va 0 dan 4 gacha shkalada o'lchanadi. Eng «ochko'zi» — ftor (4,0), keyin kislorod (3,4), xlor (3,2). Natriyniki 0,9. Ikki atom orasidagi farq katta bo'lsa (taxminan 1,7–2 dan yuqori), bog' ionga yaqin; kichik bo'lsa — kovalent. Oraliqda elektronlar bir tomonga og'ishgan <b>qutbli</b> bog' turadi. Suv shunday va uning ko'p g'aroyib xossalari shundan.</p>
  <p>Bog'ni uzish uchun energiya kerak, bog' hosil bo'lganda esa energiya ajraladi. Azot molekulasida ikki atom uchta umumiy juft bilan bog'langan (N≡N) — bu eng mustahkam bog'lardan biri. Shuning uchun havoning 78 foizi azot bo'lsa ham, o'simlik uni to'g'ridan-to'g'ri ola olmaydi. Bu jumboqqa 35-darsda, «O'g'it va non»da qaytamiz.</p>
  <p>Atomlar orasidagi masofa ham aniq: tuzda natriy va xlor markazlari orasi 0,28 nanometr. Bir millimetrda taxminan uch yarim million atom qator turadi.</p>`},
 {lbl:X, h:"Zahardan ne'mat", html:`
  <p>Portlovchi metall va zaharli gazdan dasturxondagi tuz chiqdi. Atomlar uch yo'l bilan bog'lanadi: beradi, baham ko'radi yoki umumiy qiladi. Har safar butun narsa qismlardan boshqacha.</p>
  <p>Zahar bo'lishi mumkin bo'lgan narsani rizqqa aylantirgan, bandalariga cheksiz yaxshilik qiluvchi Zotning ismi:</p>
  ${NM(5)}
  ${AR("إِنَّا كُنَّا مِن قَبْلُ نَدْعُوهُ ۖ إِنَّهُ هُوَ الْبَرُّ الرَّحِيمُ")}
  <p><b>Ma'nosi:</b> Albatta, biz ilgari ham Unga duo qilar edik. Albatta, U cheksiz yaxshilik qiluvchi va rahmlidir. <span class="src">— Tur, 28</span></p>
  <p>Bugun ovqatga tuz sepayotganda bir chimdimga qarang. Va kimdir bilan orangiz sovuq bo'lsa, birinchi bo'lib siz «elektron bering»: bitta qo'ng'iroq yangi bog'ning boshlanishi bo'lishi mumkin.</p>`}
 ],
 quiz:[
  {q:"Osh tuzi qaysi ikki elementdan tuzilgan?", o:["Natriy va xlor","Kalsiy va kislorod","Kaliy va yod","Natriy va kislorod"], a:0},
  {q:"Ion bog'da nima bo'ladi?", o:["Elektron bir atomdan ikkinchisiga o'tadi","Elektronlar birga ishlatiladi","Yadrolar qo'shiladi","Proton almashadi"], a:0},
  {q:"Suv molekulasidagi atomlar qanday bog'langan?", o:["Metall bog' bilan","Kovalent bog' bilan","Bog'lanmagan","Magnit bilan"], a:1},
  {q:"Metallar nega tok o'tkazadi?", o:["Og'ir bo'lgani uchun","Umumiy, erkin yuradigan elektronlari bor","Yaltiroq bo'lgani uchun","Ichida suv bor"], a:1},
  {q:"«Yerdagi hamma narsani sarflasangiz ham, qalblarini birlashtira olmas edingiz» — qaysi oyat?", o:["Tur, 28","Anfol, 63","Hujurot, 10","Isro, 20"], a:1}],
 think:"Alohida turganda zararli yoki foydasiz, lekin birlashganda foydali bo'lgan yana qanday narsalar yoki odamlarni bilasiz?"
};
E[5]={ sim:{after:1,id:'kBond'}, share:{quote:"Portlovchi metall + zaharli gaz = dasturxondagi tuz. Yaxshilik qiluvchi Zot shunday bog'laydi.", ar:"إِنَّهُ هُوَ الْبَرُّ الرَّحِيمُ", mean:"«Albatta, U cheksiz yaxshilik qiluvchi va rahmlidir» — Tur, 28"} };

// ================= 6-dars: Molekulaning shakli =================
L[6]={ title:"Molekulaning shakli", parts:[
 {lbl:B1, h:"Ko'zgudagi hid", html:`
  <p>Ikki idishda ikki suyuqlik bor. Birini hidlaysiz — yalpiz. Ikkinchisi — zira qo'shilgan qora nonni eslatuvchi karaviya (tmin) hidi. Kimyogar ikkalasini tekshirib, hayron qoladi: atomlari ham, soni ham, kim kim bilan bog'langani ham bir xil. Ikkalasi ham <b>karvon</b> deb ataladigan modda, formulasi C₁₀H₁₄O.</p>
  <p>Farq faqat bittada: bir molekula ikkinchisining <b>ko'zgudagi aksi</b>, xuddi o'ng va chap qo'lingiz kabi. Burningiz esa buni darhol ajratadi. Demak, moddaning taqdirini nafaqat tarkib, balki <b>shakl</b> ham hal qilar ekan.</p>`},
 {lbl:KI, h:"Molekula o'z shaklini qayerdan oladi", html:`
  <p>Qoida sodda. Atom atrofidagi elektron juftlari hammasi manfiy, shuning uchun bir-biridan <b>iloji boricha uzoqroqqa</b> qochadi. Bir necha havo sharini uchidan birga bog'lab ko'ring: ikkitasi qarama-qarshi turadi, uchtasi uchburchak, to'rttasi esa piramidaga o'xshash shakl hosil qiladi. Molekulalar ham aynan shunday.</p>
  <p>Karbonat angidridda (CO₂) ikki yo'nalish bor — molekula tayoqchadek <b>to'g'ri</b>. Metanda (CH₄) to'rtta bog' bor — to'rt tomonga qaragan <b>tetraedr</b>, burchagi 109,5°. Suvda esa kislorodning ikkita bog'idan tashqari, bog'lanishda qatnashmagan yana ikki juft elektroni bor. Ular ko'rinmaydi, lekin joy egallaydi va vodorodlarni itaradi. Natijada suv molekulasi <b>bukilgan</b>: 104,5°.</p>
  <p>Shakllarni aylantirib, solishtirib ko'ring.</p>`},
 {lbl:KI, h:"Bir burchak — bir sayyora", html:`
  <p>Suvdagi bukilish kichik narsadek tuyuladi. Lekin aynan shu tufayli molekulaning bir tomoni ozgina manfiy, ikkinchi tomoni ozgina musbat bo'lib qoladi. Suv molekulalari bir-biriga magnitchalardek yopishadi. Shuning uchun suv xona haroratida suyuq. Unga juda o'xshash, lekin bir-biriga sust yopishadigan vodorod sulfid (H₂S) esa minus 60 darajadayoq gazga aylanadi.</p>
  <p>Agar suv molekulasi karbonat angidriddek to'g'ri bo'lganida, bu qutblar bir-birini yo'qqa chiqarar, suv oddiy haroratda gaz bo'lib uchib ketardi. Dengiz ham, qon ham, ko'z yoshi ham bo'lmasdi. Suvning qolgan sirlarini fizika kitobining ${FZ(14,"suv haqidagi darsida")} ko'rgansiz.</p>
  <p>Hayot ham shaklga qurilgan. ${BL(4,"Oqsil")} o'z ishini faqat to'g'ri buklanganida bajaradi, dori kasallik nuqtasiga kalit qulfga tushgandek tushadi. Kalitning tarkibi emas, tishlarining shakli muhim.</p>`},
 {lbl:CH, h:"Nega hayot bitta qo'lni tanladi?", html:`
  <p>Tabiatdagi oqsillar deyarli butunlay faqat «chap qo'l» aminokislotalardan, DNK esa faqat «o'ng qo'l» qanddan tuzilgan. Laboratoriyada oddiy yo'l bilan bu moddalarni yasasangiz, ikki xili teng aralash chiqadi. Hayot nega va qanday qilib bittasini «tanlagan»? Olimlar bir necha faraz taklif qilgan, lekin hozircha ishonchli javob yo'q. Biz bilganimiz shuki, aralash bo'lganida, oqsil to'g'ri buklana olmas edi.</p>
  <p>Burchaklar, yo'nalishlar, o'ng va chap — bularning hech birini atomning o'zi o'ylab topmagan. Eng ulkan narsada ham, eng kichigida ham puxta ish ko'rinadi:</p>
  ${AR("صُنْعَ اللَّهِ الَّذِي أَتْقَنَ كُلَّ شَيْءٍ")}
  <p><b>Ma'nosi:</b> (Bu) har bir narsani puxta, mukammal qilgan Allohning san'atidir. <span class="src">— Naml, 88</span></p>
  <p>Oyat tog'lar haqidagi xabardan keyin keladi. «Har bir narsa» esa tog'ni ham, uni tashkil qilgan molekulaning burchagini ham o'z ichiga oladi.</p>`},
 {lbl:D, h:"Ko'zgu molekulalarni kim topdi?", deep:true, html:`
  <p>1848-yilda yigirma besh yoshli Lui Paster vino cho'kindisidan olingan kristallarni mikroskopda ko'rib, ularning ikki xil ekanini payqadi: birining qirrasi o'ngga, ikkinchisiniki chapga qaragan. U sabr bilan ularni qisqichda birma-bir ajratib chiqdi. Eritilganda biri nur tebranishini o'ngga, ikkinchisi chapga burdi. Shunday qilib, molekulalarning uch o'lchamli shakli borligiga birinchi dalil topildi.</p>
  <p>Bu farq tibbiyotda juda muhim: ko'p dorilarning bir «qo'li» davo, ikkinchisi foydasiz yoki zararli bo'lishi mumkin. Shuning uchun yangi dorilarda har ikki shakl alohida tekshiriladi. Bu mavzuga 36-darsda qaytamiz.</p>
  <p>Shakl qoidasi kimyoda VSEPR (elektron juftlarining o'zaro itarilishi) deb ataladi. Ko'rinmas juftlar ko'rinadiganlardan ko'proq joy oladi: metanda burchak 109,5°, bitta ko'rinmas jufti bor ammiakda 107°, ikkitasi bor suvda 104,5°.</p>`},
 {lbl:X, h:"Go'zal va go'zallikni sevuvchi", html:`
  <p>Bir xil atomlar, boshqa shakl — boshqa hid, boshqa taqdir. Molekulaning shakli elektronlarning bir-biridan qochishidan kelib chiqadi, suvning mitti bukilishi esa butun sayyorani yashashga yaroqli qiladi.</p>
  <p>Shu bilan birinchi bo'lim tugadi. Element, bog', shakl — moddaning alifbosi qo'limizda. Bu alifboda hamma narsa foydali bo'lishi bilan birga chiroyli ham: tuzning kubi, qorning olti qirrasi, olmosning yaltirashi. Bu go'zallikning Egasi haqida Payg'ambarimiz (sollallohu alayhi vasallam) shunday deganlar:</p>
  ${NM(6)}
  ${AR("إِنَّ اللَّهَ جَمِيلٌ يُحِبُّ الْجَمَالَ")}
  <p><b>Ma'nosi:</b> Albatta, Alloh go'zaldir va go'zallikni sevadi. <span class="src">— Muslim, 91</span></p>
  <p>Ishingizni, uyingizni, so'zingizni bugun ozgina chiroyliroq qiling. Atomlar buni jim turib bajaradi, biz esa tanlab bajarishimiz mumkin.</p>`}
 ],
 quiz:[
  {q:"Yalpiz va karaviya hidini beruvchi karvon molekulalari nimasi bilan farq qiladi?", o:["Atomlar soni bilan","Bir-birining ko'zgudagi aksi ekani bilan","Rangi bilan","Og'irligi bilan"], a:1},
  {q:"Suv molekulasining burchagi taxminan qancha?", o:["90°","104,5°","120°","180°"], a:1},
  {q:"Elektron juftlari nega bir-biridan uzoqlashadi?", o:["Hammasi manfiy zaryadli bo'lgani uchun","Og'ir bo'lgani uchun","Shamol tufayli","Yadro itargani uchun"], a:0},
  {q:"Suv molekulasi to'g'ri chiziqdek bo'lganida nima bo'lardi?", o:["Muz bo'lib qolardi","Odatdagi haroratda gaz bo'lardi","Hech narsa o'zgarmasdi","Metallga aylanardi"], a:1},
  {q:"«Har bir narsani puxta qilgan Allohning san'ati» — qaysi oyat?", o:["Naml, 88","Hashr, 24","Sajda, 7","Tur, 28"], a:0}],
 think:"Birinchi bo'limda sizni eng hayratga solgan bitta narsa nima edi? Uni bugun kimga aytib berasiz?"
};
E[6]={ sim:{after:1,id:'kShape'}, share:{quote:"Suv molekulasidagi mitti burchak bo'lmasa, dengiz ham, qon ham, ko'z yoshi ham bo'lmasdi.", ar:"صُنْعَ اللَّهِ الَّذِي أَتْقَنَ كُلَّ شَيْءٍ", mean:"«Har bir narsani puxta qilgan Allohning san'ati» — Naml, 88"} };

Object.assign(KIM.KEY,{
 1:"Kimyoviy o'zgarishda modda yo'qolmaydi, atomlari sherik almashtirib, butunlay boshqa moddaga aylanadi.",
 2:"Element — bir xil atomlar, birikma — aniq nisbatdagi yangi modda, aralashma — ajratsa bo'ladigan yonma-yon moddalar.",
 3:"Elementlar protonlar soni bo'yicha bo'sh joysiz qator, xossalari esa davriy takrorlanadi: bir ustun — bir oila.",
 4:"Atomning fe'lini tashqi qavatdagi elektronlar belgilaydi: kimdir beradi, kimdir oladi, kimdir baham ko'radi.",
 5:"Atomlar elektronni berib-olib, baham ko'rib yoki umumiy qilib bog'lanadi va qismlarda yo'q xossali yangi narsa chiqadi.",
 6:"Molekulaning xossasini tarkibi bilan birga shakli ham belgilaydi; shakl elektron juftlarining bir-biridan qochishidan."
});
KIM.SECSUM[0]="Birinchi bo'limda moddaning alifbosini o'rgandik. Bitta sham bizga yo'qolish degan narsa yo'qligini, faqat aylanish borligini ko'rsatdi. Yuzga yaqin element aniq nisbatda qo'shilib, yuz millionlab moddani hosil qiladi. Ularning hammasi bitta jadvalda, o'z o'rnida turadi. Atomning tashqi elektronlari kimga qo'shilishini, qo'shilish yo'li yangi moddaning xossasini, shakli esa hatto hidini belgilaydi. Portlovchi va zaharli narsadan tuz, ikki gazdan suv chiqdi. Har qadamda o'lchov, tartib va yaxshilik ko'rinadi. Keyingi bo'limda bu alifbo bilan gaplar tuzamiz: reaksiyalarga o'tamiz.";

Object.assign(KIM.PLUS,{
 1:{qiyos:`<p>Reaksiya — harflarni qayta terishga o'xshaydi. «Olma» so'zining harflaridan «malo» chiqadi: harflar o'sha, ma'no boshqa. Eski g'ishtli uyni buzib, o'sha g'ishtlardan ko'prik qurishingiz ham mumkin. Pul almashtirganda ham qiymat yo'qolmaydi, ko'rinishi o'zgaradi.</p><p><b>Qiyos qayerda tugaydi:</b> harf yoki g'ishtni odam teradi. Atomlar esa sharoit bo'lsa, o'ziga qo'yilgan qonun bilan har safar bir xil teriladi va yo'l-yo'lakay issiqlik beradi yoki oladi.</p>`,
  masala:[
   {q:"Sham soatiga 6 gramm yonadi. 90 grammlik sham necha soatga yetadi?", a:"90 ÷ 6 = 15 soat."},
   {q:"Havodagi kislorod 21%, sham taxminan 16% da o'chadi. 1 litrli idishda sham qancha kislorod ishlatib ulguradi?", a:"1 litrda 210 ml kislorod bor. 160 ml qolganda o'chadi: 210 − 160 = 50 ml atrofida (taxminan)."},
   {q:"100 g sham yonib, 310 g karbonat angidrid va 130 g suv hosil qildi. Havodan qancha kislorod olingan?", a:"310 + 130 = 440 g. 440 − 100 = 340 g kislorod."}]},
 2:{qiyos:`<p>Element — harf, birikma — so'z, aralashma — bir qutiga solingan aralash so'zlar. Musiqada ham shunday: yetti nota, son-sanoqsiz kuy. Un, suv va tuzdan pishgan nonni qaytib unga aylantirib bo'lmaydi, lekin yong'oq va mayizni aralashtirsangiz, qaytadan terib olasiz.</p><p><b>Qiyos qayerda tugaydi:</b> so'zning ma'nosini odamlar kelishib belgilaydi. Birikmaning xossasi esa kelishuv emas: suv hamma joyda va hamma zamonda bir xil.</p>`,
  masala:[
   {q:"Dengiz suvining 1 litrida taxminan 35 g tuz bor. 1 kg tuz olish uchun necha litr suvni bug'latish kerak?", a:"1000 ÷ 35 ≈ 28,6 litr."},
   {q:"Og'irligi 70 kg odamning 65 foizi kislorod. Bu necha kilogramm?", a:"70 × 0,65 = 45,5 kg. Uning ko'p qismi suv tarkibida."},
   {q:"Suvda 2 g vodorodga 16 g kislorod to'g'ri keladi. 90 g suvda necha gramm vodorod bor?", a:"2 + 16 = 18 g suvda 2 g vodorod. 90 ÷ 18 = 5 marta, 5 × 2 = 10 g vodorod."}]},
 3:{qiyos:`<p>Davriy jadval taqvimga o'xshaydi: kunlar raqami ortib boradi, lekin har yetti kunda juma qaytib keladi. Musiqada ham har sakkizinchi nota avvalgisiga ohangdosh. Kutubxonada kitobning raqami uning mavzusini ham aytib turadi.</p><p><b>Qiyos qayerda tugaydi:</b> haftani yetti kun qilib odamlar yuritadi, kutubxona raqamini kutubxonachi qo'yadi. Elementlarning takrorlanishini esa hech bir odam belgilamagan, biz uni faqat topdik.</p>`,
  masala:[
   {q:"Atomda 11 proton bor. Bu 20 ta element ichida qaysi biri va u qaysi oilaga o'xshaydi?", a:"11 — natriy. Litiy (3) va kaliy (19) bilan bir ustunda: yumshoq, suv bilan shiddatli metall."},
   {q:"3, 11, 19 — bir ustundagi elementlarning raqamlari. Oradagi farq nechta?", a:"11 − 3 = 8 va 19 − 11 = 8. Xossalar shu yerda har 8 elementdan keyin takrorlanadi."},
   {q:"Mendeleyev germaniyning zichligini 5,5 deb aytgan, tajribada 5,35 chiqqan. Xatosi necha foiz?", a:"(5,5 − 5,35) ÷ 5,35 ≈ 0,028, ya'ni 3 foizga yaqin."}]},
 4:{qiyos:`<p>Atomlar bozordagi odamlarga o'xshaydi: birida ortiqcha mol bor, ikkinchisiga aynan shu yetishmaydi, uchinchisi esa hamma narsasi to'la bo'lib, choyxonada o'tiribdi. Futbolda ham o'n bir o'yinchi to'lgan jamoa yangi odam qidirmaydi.</p><p><b>Qiyos qayerda tugaydi:</b> sotuvchi hisoblaydi, narxlashadi, ba'zan aldanadi. Atomda esa niyat ham, xotira ham yo'q, shunga qaramay u hech qachon xato qilmaydi.</p>`,
  masala:[
   {q:"Kislorodda 8 ta elektron bor. Birinchi qavatda 2 ta. Tashqi qavatda nechta va nechtasi yetishmaydi?", a:"8 − 2 = 6 ta. 8 taga yetishi uchun 2 ta kerak. Shuning uchun suv H₂O."},
   {q:"Magniy (12 elektron) nechta elektron beradi va kislorod bilan qanday formula hosil qiladi?", a:"2 + 8 + 2: tashqarida 2 ta, ikkalasini beradi. Kislorodga aynan 2 ta kerak: MgO."},
   {q:"Havoning 0,93 foizi argon. Bir nafasda 0,5 litr havo olsangiz, qancha argon yutasiz?", a:"0,5 × 0,0093 ≈ 0,0047 litr, ya'ni 5 ml ga yaqin. Hammasini o'zgarishsiz qaytarasiz."}]},
 5:{qiyos:`<p>Ion bog' — sovg'a: biri beradi, ikkinchisi oladi va ular bog'lanib qoladi. Kovalent bog' — sherikchilik: ikki kishi bitta do'konni birga yuritadi. Metall bog' — mahalladagi umumiy hashar: mehnat hech kimniki emas, hammaniki.</p><p><b>Qiyos qayerda tugaydi:</b> odamlar munosabati o'zgaradi, unutiladi. Atomlar orasidagi bog'ning kuchi va uzunligi esa hamma joyda bir xil.</p>`,
  masala:[
   {q:"Kalsiy 2 ta elektron beradi, xlor 1 ta oladi. Kalsiy xlorid formulasi qanday?", a:"Bitta kalsiyga ikkita xlor kerak: CaCl₂."},
   {q:"Tuzning og'irlik bo'yicha 39 foizi natriy. 5 g tuzda necha gramm natriy bor?", a:"5 × 0,39 ≈ 2 g natriy. Oziq-ovqat yorlig'idagi «natriy» shu sonni bildiradi."},
   {q:"Tuzda natriy va xlor markazlari orasi 0,28 nm. 1 mm qatorda nechta atom turadi?", a:"1 mm = 1 000 000 nm. 1 000 000 ÷ 0,28 ≈ 3,6 million atom."}]},
 6:{qiyos:`<p>O'ng qo'lqop chap qo'lga tushmaydi, garchi barmoqlari ham, matosi ham bir xil. Kalitning og'irligi emas, tishlari eshikni ochadi. Bir xil g'ishtdan ham masjid, ham devor qurish mumkin — farq joylashuvda.</p><p><b>Qiyos qayerda tugaydi:</b> kalit va qo'lqopni usta o'ylab yasaydi. Molekulaning shaklini esa hech qaysi atom «loyihalamagan», u qonundan kelib chiqadi. Qonunning loyihasi kimniki — bu savol esa kimyodan tashqarida.</p>`,
  masala:[
   {q:"Uchta havo shari uchidan bog'langan va bir tekislikda bir-biridan eng uzoq joylashgan. Oralaridagi burchak qancha?", a:"360 ÷ 3 = 120°."},
   {q:"Metan, ammiak va suv burchaklari 109,5°, 107° va 104,5°. Har bir ko'rinmas juft burchakni taxminan qancha kichraytiradi?", a:"109,5 − 107 = 2,5° va 107 − 104,5 = 2,5°. Har safar taxminan 2,5°."},
   {q:"Suv 100 °C da, vodorod sulfid −60 °C da qaynaydi. Farq necha daraja?", a:"100 − (−60) = 160 daraja. Buning asosiy sababi — suv molekulalarining bir-biriga kuchli yopishishi."}]}
});
Object.assign(BIB,{
  faraday:"M. Faraday, «The Chemical History of a Candle» (Shamning kimyoviy tarixi), 1860–1861-yilgi ma'ruzalar.",
  cavendish:"H. Cavendish, «Experiments on Air», Phil. Trans. Royal Society, 1784; A. Lavoisier, suvni parchalash tajribalari, 1783–1785.",
  roziyK:"Abu Bakr ar-Roziy, «Kitob al-asror» — moddalar tasnifi, haydash va filtrlash asboblari, X asr.",
  mendel:"D. Mendeleyev, «Elementlar xossalarining atom og'irligiga bog'liqligi», 1869; 1871-yilgi bashoratlari (galliy, skandiy, germaniy).",
  rayleigh:"Lord Rayleigh va W. Ramsay, «Argon, a New Constituent of the Atmosphere», Phil. Trans., 1895.",
  iupac:"IUPAC, «Periodic Table of the Elements» va «Gold Book» — atamalar va atom massalari.",
  atkins:"P. Atkins, L. Jones, «Chemical Principles» (Kimyo asoslari), darslik.",
  brown:"T. Brown va boshq., «Chemistry: The Central Science» (Kimyo — markaziy fan), darslik.",
  pauling:"L. Pauling, «The Nature of the Chemical Bond» (Kimyoviy bog'ning tabiati), 1939.",
  pasteurK:"L. Pasteur, vino kislotasi kristallarining ko'zgu shakllari haqidagi ishlari, 1848.",
  carvone:"L. Friedman, J. Miller, «Odor Incongruity and Chirality», Science, 1971 — karvonning ikki shakli va hidi.",
  whoSalt:"JSST, «Guideline: Sodium intake for adults and children», 2012."
});
KIM.BIBKEYS=['faraday','cavendish','roziyK','mendel','rayleigh','iupac','atkins','brown','pauling','pasteurK','carvone','whoSalt'];
KIM.SOURCES={
 1:[["quran","Rahmon, 29; Ra'd, 16; Furqon, 2"],["faraday"],["brown"]],
 2:[["quran","Voqea, 68–70; Hashr, 24"],["cavendish"],["roziyK"],["iupac"],["brown"]],
 3:[["quran","Hijr, 21"],["bukhari","1120-hadis"],["muslim","771-hadis"],["mendel"],["iupac"]],
 4:[["quran","A'lo, 1–3; Isro, 20"],["bukhari","3116-hadis"],["rayleigh"],["atkins"]],
 5:[["quran","Anfol, 63; Tur, 28"],["pauling"],["whoSalt"],["atkins"]],
 6:[["quran","Naml, 88"],["muslim","91-hadis"],["pasteurK"],["carvone"],["atkins"]]
};
KIM.GLOSS=[
 ["Aralashma","Bir-biriga bog'lanmagan, har biri o'z xossasini saqlagan moddalar to'plami. (Kimyo, 2)"],
 ["Birikma","Ikki yoki undan ko'p elementning aniq nisbatda bog'lanishidan hosil bo'lgan modda. (Kimyo, 2)"],
 ["Davriy jadval","Elementlarning protonlar soni bo'yicha tartibi; bir ustunda fe'li o'xshashlari turadi. (Kimyo, 3)"],
 ["Element","Bir xil atomlardan tuzilgan, kimyoviy yo'l bilan bo'linmaydigan modda. (Kimyo, 2)"],
 ["Elektromanfiylik","Atomning umumiy elektronlarni o'ziga tortish kuchi. (Kimyo, 5)"],
 ["Ion","Elektron berib yoki olib, zaryadlangan atom yoki atomlar guruhi. (Kimyo, 5)"],
 ["Ion bog'","Qarama-qarshi zaryadli ionlarning bir-birini tortib turishi. (Kimyo, 5)"],
 ["Kovalent bog'","Atomlarning elektronlarni birgalikda ishlatib bog'lanishi. (Kimyo, 5)"],
 ["Ko'zgu molekulalar","Tarkibi bir xil, lekin o'ng va chap qo'l kabi bir-birining aksi bo'lgan molekulalar. (Kimyo, 6)"],
 ["Metall bog'","Metall atomlarining umumiy, erkin elektronlar orqali bog'lanishi. (Kimyo, 5)"],
 ["Reaksiya","Bir modda atomlari qayta joylashib, boshqa moddaga aylanishi. (Kimyo, 1)"],
 ["Tashqi qavat","Atomning eng chetdagi elektronlari; kimyoviy fe'lni belgilaydi. (Kimyo, 4)"]
];
})();
