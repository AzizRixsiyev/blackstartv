// Astronomiya kitobi — I bo'lim: Osmonga qarash (1–7-darslar)
const AST = {
  id:'astro', title:'Astronomiya', short:'Astronomiya', sub:'Osmon, sayyoralar va yulduzlar', icon:'🔭', total:40,
  c1:'#3b1b5a', c2:'#1a0b2a', done:'done-astro', pre:'astro-',
  ayah:["إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ","«Osmonlar va yerning yaratilishida, kecha va kunduzning almashinishida aql egalari uchun belgilar bor» — Oli Imron, 190 (ma'nosi)"],
  SECTIONS:[
    {t:"I. Osmonga qarash", l:[[1,"Osmon — hammaga ochiq kitob","Al-Fotir"],[2,"Kecha va kunduz","Al-Aziz, Al-Alim"],[3,"To'rt fasl","Al-Hakim"],[4,"Oyning yuzlari","Al-Mubdi', Al-Muid"],[5,"Tutilishlar","Al-Haqq"],[6,"Burjlar va Qutb yulduzi","Al-Hodiy"],[7,"Vaqt va taqvim","Al-Boqiy"]]},
    {t:"II. Samarqanddan teleskopgacha", l:[[8,"Yer dumaloq: Eratosfen va Beruniy",""],[9,"Farg'oniy, Battoniy va usturlob",""],[10,"Ulug'bek rasadxonasi",""],[11,"Kopernik va Kepler: orbita siri",""],[12,"Galiley va teleskop",""],[13,"Nurni o'qish: ranglardan Webb gacha",""]]},
    {t:"III. Quyosh oilasi", l:[[14,"Quyosh",""],[15,"Merkuriy va Venera",""],[16,"Yer — kosmosdagi beshik",""],[17,"Oy — hamroh",""],[18,"Mars",""],[19,"Yupiter va Saturn",""],[20,"Uran, Neptun va chekka olam",""],[21,"Kometa, asteroid va uchar yulduz",""]]},
    {t:"IV. Yulduzlar", l:[[22,"Yulduzgacha qancha yo'l?",""],[23,"Yulduz rangi nima deydi?",""],[24,"Yulduz tug'ilishi",""],[25,"Yulduz o'limi",""],[26,"Neytron yulduz va pulsar",""],[27,"Qora tuynuk",""]]},
    {t:"V. Galaktikalar va koinot", l:[[28,"Somon yo'li",""],[29,"Galaktikalar shahri",""],[30,"Eng qadimgi nur",""],[31,"Qorong'u modda va energiya",""],[32,"Boshqa quyoshlar sayyoralari",""],[33,"Koinotda yolg'izmizmi?",""]]},
    {t:"VI. Inson va osmon", l:[[34,"Raketa: osmonga yo'l",""],[35,"Sun'iy yo'ldosh va GPS",""],[36,"Oydagi qadam",""],[37,"Vaznsizlikda hayot",""],[38,"Munajjimlik va astronomiya",""],[39,"Koinotning oxiri",""],[40,"Arshi a'zim Robbi",""]]}
  ],
  NAMES:{
    1:["الْفَاطِرُ","Al-Fotir","Osmonlar va yerni o'xshashi bo'lmagan holda ilk bor bunyod etuvchi"],
    2:["الْعَزِيزُ الْعَلِيمُ","Al-Aziz, Al-Alim","G'olib va hamma narsani biluvchi: hisobi buzilmas Zot"],
    3:["الْحَكِيمُ","Al-Hakim","Har ishi hikmatli"],
    4:["الْمُبْدِئُ الْمُعِيدُ","Al-Mubdi', Al-Muid","Avval boshdan yaratuvchi va qayta tiklovchi"],
    5:["الْحَقُّ","Al-Haqq","Haq; Undan o'zgasi o'tkinchi va botil"],
    6:["الْهَادِي","Al-Hodiy","Yo'l ko'rsatuvchi, hidoyat qiluvchi"],
    7:["الْبَاقِي","Al-Boqiy","Hamma narsa o'tganda ham abadiy qoluvchi"]
  },
  LESSONS:{}, EXTRAS:{}, PLUS:{}, KEY:{}, SECSUM:[], AUDIO:{}, SOURCES:{}, GLOSS:[], BIBKEYS:[]
};

(function(){
const B1="Boshlanishi", KI="Astronomiya", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=AST.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const FZ=(n,t)=>`<a href="#fizika/dars-${n}">${t}</a>`;
const L=AST.LESSONS, E=AST.EXTRAS;

// ================= 1-dars =================
L[1]={ title:"Osmon — hammaga ochiq kitob", parts:[
 {lbl:B1, h:"Botib ketadigan narsa", html:`
  <p>Tun tushdi. Yosh bir yigit osmonga qaradi va yorqin yulduzni ko'rdi. Atrofidagi butun xalq yulduzlarga sig'inar edi. U ham ovoz chiqarib: «Mana shu mening Robbim», dedi. Yulduz sekin g'arbga og'di va <b>botib ketdi</b>. «Botib ketadiganlarni sevmayman», dedi u. Keyin Oy chiqdi, undan kattaroq. U ham botdi. Tongda Quyosh chiqdi: «Bu eng kattasi-ku!» Kechqurun u ham botdi.</p>
  <p>Bu yigit — Ibrohim alayhissalom. Mufassirlarning ko'pi bu gaplarni qavmiga dalil ko'rsatish uchun aytilgan, deb tushuntirgan. U hech qanday asbobsiz, faqat ko'z va aql bilan ish ko'rdi: kuzatdi, solishtirdi, xulosa chiqardi. Astronomiya ham xuddi shu uch qadamdan boshlanadi.</p>`},
 {lbl:KI, h:"Bugun osmonda nima bor?", html:`
  <p>Shahardan uzoqroqqa, qorong'u joyga chiqing va ko'zingiz o'rganishi uchun 20 daqiqa kuting (telefonga qaramang). Shunda bir vaqtning o'zida <b>2–3 ming</b> yulduz ko'rasiz. «Osmonda son-sanoqsiz yulduz» deymiz, lekin oddiy ko'z ko'radigani butun osmonda olti-to'qqiz mingcha, xolos. Yarmi esa doim oyog'imiz ostida.</p>
  <p>Toshkent markazida-chi? Balki 20–30 ta. Yulduzlar kamaygani yo'q: chiroqlar nuri havodagi changda sochilib, ularni yuvib yuboradi. Bugun dunyo aholisining uchdan biridan ko'pi <b>Somon yo'lini</b> hech qachon ko'rmaydi. Buvilarimiz esa uni har kecha ko'rgan. Tajribada shahar chiroqlarini o'chirib ko'ring.</p>`},
 {lbl:KI, h:"Nuqtalarni ajratish", html:`
  <p>Osmondagi yorug' nuqtalar bir xil emas. Ajratishning oddiy yo'li bor:</p>
  <ul><li><b>Milt-milt qilsa</b> — yulduz. U shunchalik uzoqki, bitta nuqta. Havoning har bir tebranishi uni qaltiratadi.</li>
  <li><b>Tinch yonsa</b> — sayyora. U yaqin, mitti gardish bo'lib ko'rinadi. Kechqurun g'arbda yoki tongda sharqda eng yorqini — Venera.</li>
  <li><b>Bir tekis suzib o'tsa</b> — sun'iy yo'ldosh. Miltillovchi rangli chiroq bo'lsa — samolyot.</li>
  <li><b>Bir lahzada chiziq tortsa</b> — meteor, no'xatdan kichik tosh.</li></ul>
  <p>Yana bir narsa: siz osmonning <b>hozirini</b> emas, o'tmishini ko'ryapsiz. Eng yorqin yulduz — Sirius (arabcha Shi'ro) nuri bizga 8,6 yilda yetadi (${FZ(28,"yorug'lik tezligi")} darsi). Qutb yulduzining bugun ko'rayotganingiz nuri esa to'rt asrdan ko'proq oldin, teleskop hali ixtiro qilinmagan paytda yo'lga chiqqan.</p>`},
 {lbl:CH, h:"Quyoshga emas, uni yaratganga", html:`
  <p>Ibrohim alayhissalom nega yulduzning <b>botishidan</b> dalil keltirdi? Chiqishi ham harakat edi-ku. Chunki botish — hojatmandlik. Botgan narsa seni ko'rmaydi, eshitmaydi, unga yo'l buyurilgan. Buyruq bajaruvchi buyruq egasi bo'la olmaydi. Uning xulosasi:</p>
  ${AR("إِنِّي وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيفًا ۖ وَمَا أَنَا مِنَ الْمُشْرِكِينَ")}
  <p><b>Ma'nosi:</b> Men yuzimni osmonlar va yerni yaratgan Zotga, haqqa moyil holda yuzlantirdim. Men mushriklardan emasman. <span class="src">— An'om, 79</span></p>
  <p>Bugun yulduzga sig'inadigan odam kam. Lekin savol o'sha: ko'zni qamashtirgan har bir narsa — boylik, mashhurlik, quvvat — botadimi? Botsa, unga suyanib bo'lmaydi.</p>
  <p>Astronomiya yulduz qanday yonishini, qachon so'nishini aytadi. «Nega u bor?» degan savolda esa teleskop ham bizga qo'shilib, osmonga jim qaraydi.</p>`},
 {lbl:D, h:"Yorug'lik o'lchovi", deep:true, html:`
  <p>Ikki ming yil avval Gipparx eng yorqin yulduzlarni «birinchi», arang ko'rinadiganlarini «oltinchi» deb atagan. Bu o'lchov — <b>yulduz kattaligi</b> — bugun ham ishlatiladi: son qancha kichik bo'lsa, yulduz shuncha yorqin. Besh birlik farq — aniq 100 marta. Sirius −1,5, Venera −4,6, to'lin Oy −12,7, Quyosh −26,7.</p>
  <p>Kosmosdan qaraganda osmon kunduzi ham qop-qora va yulduzlar miltillamaydi. Moviylik ham, miltillash ham — havoning ishi.</p>
  <p>Yulduz va sayyorani odam har doim ham ajratavermagan. Arabcha «sayyora» — yuruvchi, sayr etuvchi degani: yulduzlar bir-biriga nisbatan joyidan qimirlamaydi, sayyoralar esa ular orasida kezib yuradi. Butun astronomiya tarixi shu kezish sirini yechishdan iborat bo'ldi.</p>`},
 {lbl:X, h:"Kechaning uchdan biri", html:`
  <p>Ibn Abbos (roziyallohu anhumo) bolaligida xolasi Maymuna onamizning uyida tunagan. U hikoya qiladi: kechaning oxirgi uchdan birida Payg'ambarimiz (sollallohu alayhi vasallam) turib o'tirdilar, <b>osmonga qaradilar</b> va o'qidilar:</p>
  ${AR("إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ")}
  <p><b>Ma'nosi:</b> Osmonlar va yerning yaratilishida, kecha va kunduzning almashinishida aql egalari uchun belgilar bor. <span class="src">— Oli Imron, 190</span></p>
  <p>Keyin tahorat olib, namozga turdilar (Buxoriy, 4569). Demak, osmonga qarash — sunnat, tafakkur — ibodatga eshik ekan. Bu eshikni yaratgan Zotning ismi:</p>
  ${NM(1)}
  <p>Kitobimizning birinchi vazifasi: bugun kechqurun tashqariga chiqing va 5 daqiqa jim osmonga qarang. Qolgan 39 dars shu qarashni boyitadi.</p>`}
 ],
 quiz:[
  {q:"Qorong'u joyda oddiy ko'z bir vaqtda taxminan nechta yulduz ko'radi?", o:["100","2–3 ming","1 million","Son-sanoqsiz"], a:1},
  {q:"Tinch, miltillamay yonadigan yorqin nuqta ko'pincha nima?", o:["Yulduz","Sayyora","Meteor","Samolyot"], a:1},
  {q:"Shaharda yulduzlar nega kam ko'rinadi?", o:["Ular shahar ustida yo'q","Chiroqlar nuri havoda sochilib, ularni yuvib yuboradi","Havo issiq","Oy to'sadi"], a:1},
  {q:"Ibrohim alayhissalom yulduzning qaysi holatidan dalil keltirgan?", o:["Yorqinligidan","Botishidan","Rangidan","Kattaligidan"], a:1},
  {q:"Payg'ambarimiz (s.a.v.) kechasi osmonga qarab qaysi suradan o'qiganlar?", o:["Oli Imron","Yosin","Mulk","Buruj"], a:0}],
 think:"Hayotingizda ko'zingizni qamashtirgan, keyin esa «botib ketgan» narsa bo'lganmi? U sizga nimani o'rgatdi?"
};
E[1]={ sim:{after:1,id:'aSky'}, share:{quote:"Botib ketadigan narsaga suyanib bo'lmaydi.", ar:"إِنِّي وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ", mean:"«Men yuzimni osmonlar va yerni yaratgan Zotga yuzlantirdim» — An'om, 79"} };

// ================= 2-dars =================
L[2]={ title:"Kecha va kunduz", parts:[
 {lbl:B1, h:"Hech qachon to'xtamagan azon", html:`
  <p>Toshkentda bomdod azoni aytildi. Muazzin tugatishi bilan yarim soat o'tmay Samarqandda, keyin Buxoroda, Xivada, Tehronda, Bag'dodda... Azon g'arbga qarab yuradi. U Afrika qirg'og'iga yetganda, Indoneziyada allaqachon peshin. Bir azon tugab, yer yuzida azonsiz lahza qolmaydi.</p>
  <p>Azonni g'arbga kim haydayapti? Tong. Tongni-chi? Quyosh yuryapti deysizmi? Yo'q. Yuradigan — <b>biz</b>.</p>`},
 {lbl:KI, h:"Aylanayotgan uy", html:`
  <p>Yer o'z o'qi atrofida g'arbdan sharqqa aylanadi. Toshkent kengligida siz hozir, o'tirgan joyingizda, soatiga <b>1250 kilometr</b> tezlikda uchyapsiz: yo'lovchi samolyotidan ham tez. Nega sezmaymiz? Chunki uy ham, havo ham, choy ham birga ketyapti va harakat silliq (${FZ(4,"inersiya")} darsi). Tekis ketayotgan poyezdda ham choy to'kilmaydi.</p>
  <p>Sharning Quyoshga qaragan yarmida — kunduz, teskarisida — tun. Chegara doim surilib boradi. Yer 24 soatda 360 daraja buriladi, demak, soatiga 15 daraja. Shuning uchun dunyo <b>soat mintaqalariga</b> bo'lingan. Toshkentda tush bo'lganda Makkada ertalab, Nyu-Yorkda chuqur tun. Tajribada Yerni o'zingiz aylantirib, shaharlarni kuzating.</p>`},
 {lbl:KI, h:"Buni qanday isbotlashdi?", html:`
  <p>1851-yilda Leon Fuko Parijdagi Panteon gumbaziga 67 metrli sim bilan og'ir shar osib, tebratib yubordi. Soatlar o'tib, tebranish yo'nalishi <b>burilib</b> qoldi. Sharni hech kim burmagan edi: tagidagi yer burilgan edi. Odamlar o'z ko'zi bilan Yerning aylanishini ko'rdi.</p>
  <p>Undan sakkiz asr avval vatandoshimiz <b>Abu Rayhon Beruniy</b> as-Sijziyning «zavraqiy» usturlobini ko'rgan. Bu asbob osmon emas, Yer aylanadi degan taxmin bilan yasalgan edi. Beruniy yozadi: Yer aylansa ham, osmon aylansa ham hisob bir xil chiqadi, uni ajratish qiyin masala. U masalani halol ochiq qoldirdi. Dalil bo'lmasa, da'vo ham yo'q: olim odobi.</p>`},
 {lbl:CH, h:"Salla kabi o'raladi", html:`
  <p>Qur'on kecha va kunduzning almashinishini ko'z oldiga keltirish uchun bitta fe'l ishlatadi: <b>«yukavviru»</b>. Arab bu so'zni boshga salla o'rashda ishlatadi:</p>
  ${AR("يُكَوِّرُ اللَّيْلَ عَلَى النَّهَارِ وَيُكَوِّرُ النَّهَارَ عَلَى اللَّيْلِ")}
  <p><b>Ma'nosi:</b> U kechani kunduz ustiga o'raydi va kunduzni kecha ustiga o'raydi. <span class="src">— Zumar, 5</span></p>
  <p>Imom Faxruddin ar-Roziy sakkiz yuz yil avval tafsirida bir ajoyib fikr aytgan: Yer kurra bo'lgani uchun, sen tayin qilgan <b>har bir soat</b> uning bir joyida tong, boshqasida peshin, uchinchisida asr, to'rtinchisida shom, beshinchisida xufton bo'ladi. Darsimizning boshidagi azonni u soatsiz va xaritasiz ko'rgan.</p>
  <p>Fan aylanish tezligini millisekundgacha o'lchaydi. Lekin kecha bilan kunduz — bir-biriga zid ikki narsa — nega birgalikda bitta hayotga xizmat qiladi? Roziy aynan shu yordamlashuvni belgi deb biladi: zidlar o'z holicha bir-birini buzishi kerak edi.</p>`},
 {lbl:D, h:"24 soat ham aniq emas", deep:true, html:`
  <p>Yer to'liq bir marta <b>23 soat 56 daqiqa 4 soniyada</b> aylanadi. Qolgan to'rt daqiqa qayerdan? Bir kunda Yer Quyosh atrofida ham bir darajaga yaqin siljiydi. Quyosh yana tepaga kelishi uchun ozgina ko'proq burilish kerak. Shu sababli yulduzlar har kecha to'rt daqiqa ertaroq chiqadi va fasl almashsa, osmon manzarasi ham almashadi.</p>
  <p>Oy tortishi suv ko'tarilishi orqali Yerni sekin tormozlaydi: kun yuz yilda taxminan 2 millisekundga uzayadi. To'rt yuz million yil avvalgi marjon toshlaridagi kunlik halqalar sanalganda, o'sha paytda yil <b>400 kunga</b> yaqin bo'lgani chiqdi: kun qisqaroq edi.</p>
  <p>Agar Yer Oy kabi sekin aylanganda, kunduz ikki hafta kuydirar, tun ikki hafta muzlatar edi. Oyda kunduzi +120, kechasi −130 daraja va undan ham past.</p>`},
 {lbl:X, h:"Tongni yorib chiqaruvchi", html:`
  <p>Azon to'xtamaydi, chunki tong to'xtamaydi. Biz soatiga ming kilometrdan tez uchayotgan uyda tinch uxlaymiz va har safar tongga yetkaziladi. Birinchi marta emas: bir yarim trillion martadan ko'p.</p>
  ${AR("فَالِقُ الْإِصْبَاحِ وَجَعَلَ اللَّيْلَ سَكَنًا وَالشَّمْسَ وَالْقَمَرَ حُسْبَانًا ۚ ذَٰلِكَ تَقْدِيرُ الْعَزِيزِ الْعَلِيمِ")}
  <p><b>Ma'nosi:</b> U tongni yorib chiqaruvchidir. Kechani orom, Quyosh va Oyni hisob (vositasi) qildi. Bu — Aziz va Alim Zotning o'lchovidir. <span class="src">— An'om, 96</span></p>
  ${NM(2)}
  <p>Roziy tongni loyqa dengiz ichidan oqib o'tayotgan <b>tiniq ariqchaga</b> o'xshatadi: na loyqa uni xiralashtiradi, na u loyqaga qorishadi. Ertaga tongda derazaga qarab, shu ariqchani toping.</p>`}
 ],
 quiz:[
  {q:"Yer o'z o'qi atrofida qaysi tomonga aylanadi?", o:["Sharqdan g'arbga","G'arbdan sharqqa","Shimoldan janubga","Aylanmaydi"], a:1},
  {q:"Yer bir soatda necha daraja buriladi?", o:["1","15","24","90"], a:1},
  {q:"Fuko mayatnigi nimani ko'rsatdi?", o:["Yerning aylanishini","Oyning og'irligini","Havo bosimini","Quyosh yoshini"], a:0},
  {q:"Zumar surasidagi «yukavviru» so'zi nimani anglatadi?", o:["Yoritadi","O'raydi","Yashiradi","Sanaydi"], a:1},
  {q:"Roziy fikricha, bir vaqtning o'zida yer yuzida nima bo'ladi?", o:["Hamma joyda tun","Bir joyda tong, boshqasida peshin, yana birida shom","Hamma joyda peshin","Faqat kunduz"], a:1}],
 think:"Hozir dunyoning qaysi burchagida kimdir bomdodga turyapti, kimdir xuftonni o'qiyapti. Ular uchun bitta duo yozing."
};
E[2]={ sim:{after:1,id:'aSpin'}, share:{quote:"Azon to'xtamaydi, chunki tong to'xtamaydi.", ar:"يُكَوِّرُ اللَّيْلَ عَلَى النَّهَارِ وَيُكَوِّرُ النَّهَارَ عَلَى اللَّيْلِ", mean:"«U kechani kunduz ustiga o'raydi va kunduzni kecha ustiga o'raydi» — Zumar, 5"} };

// ================= 3-dars =================
L[3]={ title:"To'rt fasl", parts:[
 {lbl:B1, h:"Qishda Quyosh yaqinroq!", html:`
  <p>Savol: yozda nega issiq? Ko'pchilik o'ylamasdan javob beradi: «Yer Quyoshga yaqinlashadi». Mantiqli. Va <b>butunlay teskari</b>. Yer Quyoshga eng yaqin kuni — 3-yanvar atrofida, chillaning o'rtasida! Iyulda esa u besh million kilometr uzoqroqda bo'ladi.</p>
  <p>Yana bir jumboq: Toshkentda qorbo'ron bo'lganda, Avstraliyada bolalar dengizda cho'miladi. Quyosh bitta, masofa bitta. Unda faslni nima yasaydi?</p>`},
 {lbl:KI, h:"Egilgan o'q", html:`
  <p>Yer tik turmaydi. Uning o'qi <b>23,4 daraja</b> egilgan va yil davomida doim bir tomonga, Qutb yulduziga qarab turadi. Yer Quyosh atrofida aylanib yurar ekan, iyunda shimoliy yarmi Quyoshga engashadi, dekabrda esa undan chetga og'adi.</p>
  <p>Engashganda ikki narsa o'zgaradi. Birinchisi, nur <b>tikroq</b> tushadi. Fonarni stolga tik tuting: kichik, yorqin doira. Qiya tuting: katta, xira dog'. Nur o'sha, faqat yoyilib ketdi. Ikkinchisi, kun <b>uzayadi</b>.</p>
  <p>Toshkentda 21-iyunda Quyosh peshinda 72 darajagacha ko'tariladi, kunduz 15 soatu 10 daqiqa. 21-dekabrda atigi 25 daraja va 9 soatu 12 daqiqa. Yerni orbita bo'ylab o'zingiz yuritib, bularni kuzating.</p>`},
 {lbl:KI, h:"To'rt burilish nuqtasi", html:`
  <ul><li><b>20–21-mart, Navro'z:</b> kun va tun teng, Quyosh aniq sharqdan chiqadi.</li>
  <li><b>21-iyun:</b> eng uzun kun.</li>
  <li><b>22–23-sentabr:</b> yana tenglik.</li>
  <li><b>21–22-dekabr:</b> eng uzun tun. Ertasidan boshlab kun uzaya boshlaydi, garchi sovuq hali oldinda bo'lsa ham.</li></ul>
  <p>Nega eng sovuq payt dekabr emas, yanvar? Chunki yer va suv issiqni sekin beradi, sekin oladi: qozon o'chirilgach ham bir muddat issiq turadi. Iyulning jaziramasi ham shundan. Bobolarimizning <b>chilla</b> hisobi — qirq kun qishda, qirq kun yozda — shu kechikishni aniq tutgan.</p>
  <p>Ekvatorda kun yil bo'yi deyarli teng, fasllar ham yo'q hisobi. Qutbda esa yarim yil kunduz, yarim yil tun.</p>`},
 {lbl:CH, h:"Ikki mashriq", html:`
  <p>Bir yil davomida derazangizdan Quyosh chiqadigan joyni belgilab boring. Yozda u shimoli-sharqdan, qishda janubi-sharqdan chiqadi. Ikki chekka nuqta orasi Toshkentda 60 darajadan ortiq! Rahmon surasida shunday oyat bor:</p>
  ${AR("رَبُّ الْمَشْرِقَيْنِ وَرَبُّ الْمَغْرِبَيْنِ")}
  <p><b>Ma'nosi:</b> U ikki mashriqning Robbi va ikki mag'ribning Robbidir. <span class="src">— Rahmon, 17</span></p>
  <p>Eng qadimgi mufassirlar, jumladan Mujohid, buni aynan <b>qish mashrig'i va yoz mashrig'i</b> deb tushuntirgan. Bu keyin topilgan «ilmiy mo'jiza» emas, balki osmonga qarab yashagan odamlar darrov tushungan gap. Biz esa derazaga qaramay qo'ydik.</p>
  <p>Fan 23,4 daraja qayerdan kelganini taxmin qiladi: Yer yoshligidagi ulkan to'qnashuv. Lekin to'qnashuv tasodifan 90 daraja ham qilib qo'yishi mumkin edi. Unda butun yarimshar yarim yil kuyib, yarim yil muzlar edi.</p>`},
 {lbl:D, h:"Oy — langar", deep:true, html:`
  <p>O'q egikligi 41 ming yilda 22,1 va 24,5 daraja oralig'ida ozgina tebranadi. Bu o'zgarishlar muzlik davrlarining kelishi va ketishiga ta'sir qiladi. Uni bu tor yo'lakda ushlab turishda <b>Oyning</b> hissasi katta: u langardek muvozanat beradi. Marsda bunday langar yo'q va uning o'qi million yillar davomida keskin tebranib turgan.</p>
  <p>Musulmon astronomlari bu burchakni bir necha marta qayta o'lchashgan. Roziy tafsirida raqamlar bor: Batlaymus 23°51′, Ma'mun davri olimlari 23°35′ topgan. U oradagi farq sabablarini ham muhokama qiladi. Haqiqatan egiklik asta kamayib boryapti. Ulug'bek esa Samarqandda 23°30′17″ deb o'lchagan, xatosi bir daqiqadan ham kam (10-dars).</p>
  <p>Yerning Quyosh atrofidagi yo'li deyarli doira, farqi atigi 1,7 foiz. Quyoshga yaqin paytda Yer tezroq yuradi, shuning uchun shimoldagi qish yozdan besh kuncha qisqa.</p>`},
 {lbl:X, h:"Egiklikdagi hikmat", html:`
  <p>Yozni masofa emas, <b>egiklik</b> yasaydi. O'q tik bo'lganda, fasl bo'lmas edi: bitta mangu mart. Bug'doy sovuq yemay boshoqlamaydi, o'rik qishsiz gullamaydi, tog'da qor yig'ilmaydi.</p>
  <p>Ozgina egilish butun dunyoning dasturxonini yoydi. To'g'ri turgan narsagina mukammal degan kim?</p>
  ${NM(3)}
  ${AR("وَهُوَ الَّذِي فِي السَّمَاءِ إِلَٰهٌ وَفِي الْأَرْضِ إِلَٰهٌ ۚ وَهُوَ الْحَكِيمُ الْعَلِيمُ")}
  <p><b>Ma'nosi:</b> U osmonda ham iloh, yerda ham ilohdir. U Hakim va Alimdir. <span class="src">— Zuxruf, 84</span></p>
  <p>Derazangizdan Quyosh qaysi uy yoki daraxt ustidan chiqayotganini bugun belgilab qo'ying. Bir oydan keyin yana qarang.</p>`}
 ],
 quiz:[
  {q:"Yer Quyoshga qachon eng yaqin bo'ladi?", o:["Iyulda","Yanvar boshida","Martda","Sentabrda"], a:1},
  {q:"Fasllarning asosiy sababi nima?", o:["Masofa","Yer o'qining egikligi","Oy","Shamol"], a:1},
  {q:"Qiya tushgan nur nega kamroq isitadi?", o:["Sovuqroq","Kattaroq yuzaga yoyiladi","Sekinroq","Rangi boshqa"], a:1},
  {q:"Kun va tun qachon teng bo'ladi?", o:["Navro'z va 22–23-sentabrda","21-iyunda","21-dekabrda","Har oyda"], a:0},
  {q:"«Ikki mashriq»ni qadimgi mufassirlar qanday tushuntirgan?", o:["Ikki quyosh","Qish va yoz mashrig'i","Ikki shahar","Ikki dengiz"], a:1}],
 think:"Hayotingizdagi qaysi «qiyshiqlik» yoki qiyinchilik keyin fasllar kabi barakaga aylandi?"
};
E[3]={ sim:{after:1,id:'aSeason'}, share:{quote:"Yozni yaqinlik emas, egiklik yasaydi.", ar:"رَبُّ الْمَشْرِقَيْنِ وَرَبُّ الْمَغْرِبَيْنِ", mean:"«U ikki mashriqning Robbi va ikki mag'ribning Robbidir» — Rahmon, 17"} };

// ================= 4-dars =================
L[4]={ title:"Oyning yuzlari", parts:[
 {lbl:B1, h:"Sahobalarning savoli", html:`
  <p>Muoz ibn Jabal va Sa'laba ibn G'anm (roziyallohu anhumo) Payg'ambarimiz (sollallohu alayhi vasallam) oldilariga keldi. Savollari bolalarnikidek sodda va olimlarnikidek chuqur edi: hilol nega <b>ipdek ingichka</b> bo'lib chiqadi, keyin to'lib boradi, so'ng yana kichrayib, boshlangan holiga qaytadi? Nega Quyosh kabi bir xil turmaydi?</p>
  <p>Bu savolni Roziy o'z tafsirida keltiradi. Siz ham bolaligingizda so'ragansiz. Javobni bilasizmi? Ko'pchilik «Yerning soyasi tushadi» deydi. Bu — xato.</p>`},
 {lbl:KI, h:"Yarmi doim yorug'", html:`
  <p>Oy o'zi nur sochmaydi, u Quyosh yoritgan tosh shar. Uning <b>yarmi har doim yorug'</b>, xuddi Yer kabi. O'zgaradigan narsa bitta: biz yorug' yarmining <b>qanchasini</b> ko'ryapmiz.</p>
  <p>Oy Quyosh tomonda bo'lsa, yorug' yuzi bizdan teskari: ko'rinmaydi, yangi oy. Bir-ikki kundan keyin chetidan ingichka <b>hilol</b> chiqadi. Bir haftada yarmi, ikki haftada Yerning narigi tomoniga o'tib, to'liq yuzi — to'lin oy (badr). Keyin teskarisiga.</p>
  <p>Bir aylanish — <b>29 yarim kun</b>. Shuning uchun qamariy oy goh 29, goh 30 kun. Payg'ambarimiz (sollallohu alayhi vasallam) buni barmoqlari bilan ko'rsatib berganlar (Buxoriy, 1908). Oyni o'zingiz aylantiring: tepadan ham, Yerdan ham ko'rasiz.</p>`},
 {lbl:KI, h:"Osmon soati", html:`
  <p>Endi Oyga qarab vaqtni ham ayta olasiz:</p>
  <ul><li><b>Hilol</b> kechqurun g'arbda, Quyosh botgan joy ustida turadi va tez botadi.</li>
  <li><b>Yarim oy</b> (o'ng yarmi yorug') kechqurun janubda, yarim tunda botadi.</li>
  <li><b>To'lin oy</b> Quyosh botganda sharqdan chiqadi va tun bo'yi turadi.</li>
  <li><b>Oxirgi chorak</b> (chap yarmi yorug') yarim tunda chiqadi, ertalab ham ko'rinadi.</li></ul>
  <p>Bizning yarimsharda oddiy qoida: o'ng tomoni yorug' bo'lsa — <b>o'syapti</b>, chap tomoni — <b>kichrayapti</b>. Oy har kuni o'rtacha 50 daqiqa kechroq chiqadi.</p>
  <p>Oy bizga doim <b>bir yuzini</b> ko'rsatadi, chunki o'z o'qi atrofida ham, Yer atrofida ham bir xil vaqtda aylanadi. Orqa tomonini odamzod faqat 1959-yilda, kosmik apparat suratida ko'rdi. U «qorong'u tomon» emas: u yerda ham Quyosh chiqadi.</p>`},
 {lbl:CH, h:"Savolga berilgan javob", html:`
  <p>Sahobalarning savoliga oyat nozil bo'ldi. Lekin unda na orbita, na burchak bor:</p>
  ${AR("يَسْأَلُونَكَ عَنِ الْأَهِلَّةِ ۖ قُلْ هِيَ مَوَاقِيتُ لِلنَّاسِ وَالْحَجِّ")}
  <p><b>Ma'nosi:</b> Sendan yangi oylar haqida so'raydilar. Ayt: «Ular odamlar uchun va haj uchun vaqt o'lchovlaridir». <span class="src">— Baqara, 189</span></p>
  <p>Ular «qanday?» deb so'radi, javob «<b>nima uchun?</b>» bo'lib keldi. Roziy ham savol hilolning o'zgarib turishidagi foyda va hikmat haqida bo'lganini aytadi. «Qanday»ini topishni esa aqlimizga qoldirdi: kuzating, hisoblang.</p>
  <p>Mana ikki kitobning ish taqsimoti. Teleskop hilolning qalinligini daqiqagacha hisoblaydi. Lekin u Ramazon nega ko'ngilga boshqacha kirishini aytib bera olmaydi.</p>`},
 {lbl:D, h:"Eski xurmo shoxi", deep:true, html:`
  <p>Yosin surasida Oy manzillaridan o'tib, oxirida «eski xurmo shoxiga» o'xshab qolishi aytiladi (39-oyat). Xurmo bandi qurigach, <b>ingichkalashadi, egiladi va sarg'ayadi</b>. Oxirgi hilolni tong oldidan sharqda ko'rgan odam bu o'xshatishning aniqligiga qoyil qoladi: uchala belgi ham bor.</p>
  <p>Qadimgi arablar Oy yo'lini 28 <b>manzilga</b> bo'lgan. Oy yulduzlarga nisbatan 27,3 kunda aylanib chiqadi. Lekin bu orada Yer ham siljiydi, shuning uchun fazalar 29,53 kunda takrorlanadi.</p>
  <p>Hilol paytida Oyning qorong'u qismi ham xira kulrang ko'rinadi. Bu — <b>Yer nuri</b>: Quyosh nuri okean va bulutlarimizdan qaytib, Oyni yoritadi, undan yana ko'zimizga keladi. O'sha lahzada siz o'z uyingizning shu'lasini Oyda ko'rasiz.</p>
  <p>Yangi hilolni ko'rish qiyin san'at: yangi oydan keyin odatda kamida 15–20 soat o'tishi kerak. Shuning uchun turli mamlakatlarda Ramazon ba'zan bir kun farq bilan boshlanadi.</p>`},
 {lbl:X, h:"Qayta tiklanadigan nur", html:`
  <p>Oy har oy yo'qoladi va har oy qaytadi. Hech kim uni ko'rmay qolganda «tugadi» deb yig'lamaydi, chunki bilamizki, hilol keladi. Payg'ambarimiz (sollallohu alayhi vasallam) hilolni ko'rganda shunday derdilar:</p>
  ${AR("اللَّهُمَّ أَهْلِلْهُ عَلَيْنَا بِالْيُمْنِ وَالإِيمَانِ وَالسَّلاَمَةِ وَالإِسْلاَمِ رَبِّي وَرَبُّكَ اللَّهُ")}
  <p><b>Ma'nosi:</b> Allohim, uni bizga baraka, iymon, salomatlik va Islom bilan chiqar. (Ey hilol!) Mening Robbim ham, sening Robbing ham Allohdir. <span class="src">— Termiziy, 3451</span></p>
  <p>Oyga sig'inmaymiz, u bilan <b>birga</b> sig'inamiz. Yo'qlikdan boshlovchi va qaytaruvchi Zotning ismlari:</p>
  ${NM(4)}
  ${AR("إِنَّهُ هُوَ يُبْدِئُ وَيُعِيدُ")}
  <p><b>Ma'nosi:</b> Albatta, U avval boshdan yaratadi va qaytaradi. <span class="src">— Buruj, 13</span></p>
  <p>Bugun Oy qaysi yuzini ko'rsatyapti? Chiqib qarang va qaysi tomoni yorug'ligini ayting: o'syaptimi yoki kichrayaptimi?</p>`}
 ],
 quiz:[
  {q:"Oy fazalari nega bo'ladi?", o:["Yer soyasi tushadi","Yorug' yarmining har xil qismini ko'ramiz","Bulut to'sadi","Oy kichrayadi"], a:1},
  {q:"Fazalar necha kunda takrorlanadi?", o:["7","15","29,5","365"], a:2},
  {q:"To'lin oy qachon chiqadi?", o:["Yarim tunda","Quyosh botgan paytda sharqdan","Tongda","Peshinda"], a:1},
  {q:"Bizda Oyning o'ng tomoni yorug' bo'lsa, u...", o:["O'syapti","Kichrayapti","Tutilyapti","To'lgan"], a:0},
  {q:"Qur'on hilol haqidagi savolga qanday javob bergan?", o:["U vaqt o'lchovidir","U yulduzdir","U sirdir","U ilohdir"], a:0}],
 think:"Hozir hayotingiz Oyning qaysi fazasida: hilol, to'lin yoki so'nib borayotgan? Keyingi faza nima ekanini unutmang."
};
E[4]={ sim:{after:1,id:'aMoon'}, share:{quote:"Oy yo'qolganda yig'lamaymiz: hilol kelishini bilamiz.", ar:"قُلْ هِيَ مَوَاقِيتُ لِلنَّاسِ وَالْحَجِّ", mean:"«Ayt: ular odamlar uchun va haj uchun vaqt o'lchovlaridir» — Baqara, 189"} };

// ================= 5-dars =================
L[5]={ title:"Tutilishlar", parts:[
 {lbl:B1, h:"Eng qayg'uli kun", html:`
  <p>Madina, hijriy o'ninchi yil. Payg'ambarimizning (sollallohu alayhi vasallam) hali ikki yoshga ham to'lmagan o'g'illari <b>Ibrohim</b> vafot etdi. O'sha kuni ertalab Quyosh qoraya boshladi. Odamlar larzaga keldi: «Quyosh Ibrohimning o'limi uchun tutildi!»</p>
  <p>Yolg'onchi payg'ambar bo'lganda, shu gapning o'zi yetardi: jim tursa, butun shahar mo'jizaga ishonadi. Yuragi yaralangan ota esa minbarga chiqib, odamlarning gapini <b>rad etdi</b> (Buxoriy, 1043). Bugun astronomlar o'sha tutilishni hisoblab topgan: milodiy 632-yil 27-yanvar. Hisobga ko'ra, Madinada Quyosh diametrining beshdan to'rt qismi to'silgan.</p>`},
 {lbl:KI, h:"Uch shar bir chiziqda", html:`
  <p><b>Quyosh tutilishi:</b> Oy Quyosh bilan Yer orasiga kiradi va soyasi Yerga tushadi. Faqat yangi oyda bo'ladi. <b>Oy tutilishi:</b> Oy Yerning soyasiga kiradi. Faqat to'lin oyda.</p>
  <p>Unda nega har oy tutilish bo'lmaydi? Chunki Oy yo'li Yer yo'liga nisbatan <b>5 daraja</b> qiyshiq. Oy ko'pincha Quyoshning sal tepasidan yoki sal pastidan o'tib ketadi. Faqat yiliga ikki-uch marta uchalasi aniq bir chiziqqa tushadi.</p>
  <p>Quyosh tutilishini faqat ingichka yo'lakdagi odamlar to'liq ko'radi, Oy tutilishini esa tun bo'lgan butun yarimshar. Tajribada Oyni ko'tarib-tushirib, tutilishni o'zingiz hosil qiling.</p>`},
 {lbl:KI, h:"To'rt yuz va to'rt yuz", html:`
  <p>To'liq tutilishda Oy Quyoshni <b>tanganing ustiga tanga</b> qo'ygandek yopadi. Qizig'i shundaki, Quyosh Oydan 400 marta katta va 400 marta uzoq. Shuning uchun osmonda ikkisi bir xil ko'rinadi. Oy sal kichik yoki uzoqroq bo'lganda, Quyoshning oltin <b>toji</b>ni hech qachon ko'rmas edik.</p>
  <p>Oy yiliga 3,8 santimetr uzoqlashmoqda. Bir necha yuz million yildan keyin to'liq tutilish bo'lmaydi. Biz aynan shu oraliqda yashayapmiz.</p>
  <p>2027-yil 2-avgustda to'liq tutilish yo'lagi <b>Makka</b> ustidan o'tadi, Toshkentda esa Quyoshning cheti sezilar-sezilmas kemtiladi. 2030-yil 1-iyunda Toshkentda Quyosh diametrining 60 foizdan ortig'i yopiladi: belgilab qo'ying!</p>
  <p class="note"><b>Ko'zni saqlang.</b> Quyoshga hech qachon oddiy ko'z, qora ko'zoynak, dudlangan shisha yoki telefon orqali tikilmang: to'r parda <b>og'riqsiz</b> kuyadi va tiklanmaydi. Faqat ISO 12312-2 belgili tutilish ko'zoynagi. Uyda oson yo'l: qog'ozga igna bilan teshik oching, orqangizni Quyoshga qiling va soyadagi mitti Quyoshni tomosha qiling. Oy tutilishiga esa bemalol qarasa bo'ladi.</p>`},
 {lbl:CH, h:"Minbardagi so'z", html:`
  <p>Ibrohim vafot etgan kuni aytilgan gap astronomiya tarixida ham, tavhid tarixida ham burilish nuqtasi:</p>
  ${AR("إِنَّ الشَّمْسَ وَالْقَمَرَ لاَ يَخْسِفَانِ لِمَوْتِ أَحَدٍ وَلاَ لِحَيَاتِهِ، وَلَكِنَّهُمَا آيَتَانِ مِنْ آيَاتِ اللَّهِ، فَإِذَا رَأَيْتُمُوهَا فَصَلُّوا")}
  <p><b>Ma'nosi:</b> Quyosh va Oy birovning o'limi uchun ham, hayoti uchun ham tutilmaydi. Ular Allohning belgilaridan ikki belgidir. Tutilishni ko'rsangiz, namoz o'qing. <span class="src">— Buxoriy, 1042</span></p>
  <p>Bitta jumlada <b>uch ish</b> qilindi. Xurofot olib tashlandi: osmon odamlarning taqdiriga qarab ishlamaydi. Qonun ochiq qoldirildi: demak, uni o'rgansa bo'ladi. Va hayrat saqlab qolindi: hisoblab bo'ladigan narsa ham belgi bo'laveradi.</p>
  <p>Tutilish soniyagacha hisoblangan bo'lsa, nega namoz? Chunki namoz sababni bilmaganimiz uchun emas, <b>egasini eslaganimiz</b> uchun.</p>`},
 {lbl:D, h:"Hisoblangan osmon", deep:true, html:`
  <p>Bobilliklar tutilishlar <b>18 yil 11 kunda</b> takrorlanishini payqagan: bu davr «saros» deyiladi. Bugun kompyuter ming yil oldingi va keyingi tutilishlarni ham ko'rsatadi.</p>
  <p>Beruniy 1019-yilda Lag'mon yaqinida Quyosh tutilishini kuzatib, yozib qoldirgan va ko'zni saqlash uchun Quyoshning suvdagi aksiga qarashni maslahat bergan. (Bugun bu ham yetarli himoya emas.) Musulmon astronomlarining tutilish yozuvlari ming yildan keyin olimlarga Yer aylanishining sekinlashishini o'lchashda yordam berdi.</p>
  <p>To'liq Oy tutilishida Oy yo'qolmaydi, <b>misrang qizil</b> bo'ladi. Sababi — Yer havosi qizil nurni egib, soya ichiga yo'naltiradi. O'sha lahzada Oydan qaraganda, Yer atrofida bir vaqtda hamma tong va shomlarning qizil halqasi ko'rinar edi.</p>
  <p>1919-yildagi tutilish paytida yulduz nuri Quyosh yonida egilishi o'lchanib, Eynshteyn nazariyasi tasdiqlangan (27-dars).</p>`},
 {lbl:X, h:"Haqiqat dardan ustun", html:`
  <p>O'sha kuni eng oson yo'l — jim turish edi. Farzandini yo'qotgan ota esa dardi ustiga chiqib, haqni aytdi. Payg'ambarlikning dalilini qidirgan odamga shu birgina kun yetadi.</p>
  ${NM(5)}
  ${AR("ذَٰلِكَ بِأَنَّ اللَّهَ هُوَ الْحَقُّ وَأَنَّ مَا يَدْعُونَ مِن دُونِهِ هُوَ الْبَاطِلُ")}
  <p><b>Ma'nosi:</b> Bu — Allohning O'zi haq ekani va ular Undan o'zga iltijo qilayotgan narsalar botil ekani uchundir. <span class="src">— Hajj, 62</span></p>
  <p>Bugun birov sizga foydali, lekin noto'g'ri gapni aytsa, Madinadagi o'sha minbarni eslang.</p>`}
 ],
 quiz:[
  {q:"Quyosh tutilishida nima bo'ladi?", o:["Yer Oyni to'sadi","Oy Quyosh bilan Yer orasiga kiradi","Quyosh o'chadi","Bulut to'sadi"], a:1},
  {q:"Nega har oy tutilish bo'lmaydi?", o:["Oy yo'li 5 daraja qiyshiq","Oy juda kichik","Quyosh uzoq","Havo to'sadi"], a:0},
  {q:"Oy va Quyosh nega bir xil kattalikda ko'rinadi?", o:["Hajmi teng","Quyosh 400 marta katta va 400 marta uzoq","Tasodifan yorqin","Havo kattalashtiradi"], a:1},
  {q:"Tutilishga nima bilan qarash xavfsiz?", o:["Qora ko'zoynak","Dudlangan shisha","ISO 12312-2 belgili maxsus ko'zoynak","Telefon"], a:2},
  {q:"Payg'ambarimiz (s.a.v.) o'g'illari vafoti kuni tutilish haqida nima dedilar?", o:["U Ibrohim uchun tutildi","Quyosh va Oy hech kimning o'limi uchun tutilmaydi","Bu yomon belgi","Hech narsa demadilar"], a:1}],
 think:"Siz bilgan qaysi xurofot — qora mushuk, singan oyna, «yomon kun» — shu hadis oldida quladi?"
};
E[5]={ sim:{after:1,id:'aEclipse'}, share:{quote:"Namoz sababni bilmaganimiz uchun emas, egasini eslaganimiz uchun.", ar:"وَلَكِنَّهُمَا آيَتَانِ مِنْ آيَاتِ اللَّهِ", mean:"«Ular Allohning belgilaridan ikki belgidir» — Buxoriy, 1042"} };

// ================= 6-dars =================
L[6]={ title:"Burjlar va Qutb yulduzi", parts:[
 {lbl:B1, h:"Telefon o'chib qolsa", html:`
  <p>Qizilqum, tun. Mashina qumga botdi, telefon o'chdi. Atrof bir xil qorong'ulik. Yo'l shimolda, qishloq ham o'sha yoqda, lekin shimol qayerda? Bundan ming yil avvalgi karvonboshi bu savolga kulib qo'ygan bo'lardi. U boshini ko'tarar va <b>besh soniyada</b> javob topardi.</p>
  <p>Uning asbobi hozir ham o'z joyida. Zaryadi tugamaydi, tarmoq so'ramaydi. Faqat biz o'qishni unutdik.</p>`},
 {lbl:KI, h:"Besh qadamda shimol", html:`
  <p>Osmonda cho'michga o'xshagan yetti yulduzni toping: <b>Katta Ayiq</b> cho'michi (xalqimizda Yetti qaroqchi). Cho'michning dastasidan <b>uzoqdagi</b> devorini, ya'ni chetdagi ikki yulduzni birlashtiring va chiziqni cho'mich og'zi tomonga <b>besh baravar</b> davom ettiring. Yolg'iz, o'rtacha yorqin yulduzga borasiz. Bu — <b>Qutb yulduzi</b> (xalqimizda Temir qoziq). U turgan tomon — shimol.</p>
  <p>Nega u qimirlamaydi? Yer o'qining shimoliy uchi deyarli aynan unga qaragan. Butun osmon aylanganda, u charxning o'rtasidagi mix kabi joyida turadi. Bobolarimiz otlarni shu qoziqqa bog'langan deb o'xshatgan.</p>
  <p>Yana bir siri bor: Qutb yulduzining ufqdan balandligi — siz turgan joyning <b>kengligi</b>. Toshkentda 41 daraja. Tajribada shimolga va janubga sayohat qilib ko'ring.</p>`},
 {lbl:KI, h:"Burj nima?", html:`
  <p>Odamlar yulduzlarni eslab qolish uchun ularni rasmga birlashtirgan: ovchi, ayiq, chayon. Astronomlar bugun osmonni <b>88 burjga</b> bo'ladi, xuddi xaritadagi viloyatlar kabi. Lekin bir burjdagi yulduzlar qo'shni emas: biri yaqin, biri ming marta uzoq bo'lishi mumkin. Biz ularni bir tekislikda ko'rganimiz uchun yaqin tuyuladi.</p>
  <ul><li><b>Qishda</b> janubda Javzo (Orion): bir qatorda uch yulduz — kamar. Undan pastga tushsangiz, Sirius.</li>
  <li><b>Yozda</b> tepada uchburchak: Vega, Deneb, Altair.</li></ul>
  <p>Bu nomlarga quloq soling: <b>Altair</b> — at-toir (uchuvchi), <b>Vega</b> — al-voqi' (qo'nuvchi), <b>Deneb</b> — zanab (dum), <b>Aldebaran</b>, <b>Rigel</b> — rijl (oyoq). Butun dunyo astronomlari osmonni hozir ham arabcha o'qiydi. Buning sababchilaridan biri — Abdurahmon <b>as-So'fiy</b>, 964-yilda yozilgan «Turg'un yulduzlar kitobi» muallifi.</p>`},
 {lbl:CH, h:"Zulmatdagi yo'l ko'rsatkich", html:`
  <p>Qur'on yulduzlarning bir foydasini hayotiy ehtiyoj orqali eslatadi:</p>
  ${AR("وَهُوَ الَّذِي جَعَلَ لَكُمُ النُّجُومَ لِتَهْتَدُوا بِهَا فِي ظُلُمَاتِ الْبَرِّ وَالْبَحْرِ")}
  <p><b>Ma'nosi:</b> U siz uchun yulduzlarni quruqlik va dengiz zulmatlarida yo'l topishingiz uchun qilib qo'ygan Zotdir. <span class="src">— An'om, 97</span></p>
  <p>«Yo'l topish» so'zi arabchada <b>«ihtido»</b>, hidoyat bilan bir o'zakdan. Zulmatda adashgan odamga osmondan yo'l ko'rsatib qo'ygan Zot, hayotda adashganga yo'l ko'rsatmaydimi?</p>
  <p>Roziy yana bir savol beradi: aylanayotgan sharda istalgan nuqta qutb bo'lishi mumkin edi. Aynan shu ikki nuqta <b>nega tanlangan</b>? Fan bugun «Yer shunday aylangani uchun» deydi. Bu to'g'ri, ammo Roziyning savoli bir qadam orqada turibdi: «shunday»ni kim tayin qildi?</p>
  <p class="note">Yulduzlar yo'l ko'rsatadi, <b>taqdir emas</b>. Tug'ilgan burjingiz fe'lingizni ham, ertangizni ham belgilamaydi. Bu haqda 38-darsda alohida gaplashamiz.</p>`},
 {lbl:D, h:"Qutb ham almashadi", deep:true, html:`
  <p>Yer aylanayotgan pildiroqdek sekin chayqaladi: o'qi 26 ming yilda bir aylana chizadi (<b>pretsessiya</b>). Ehromlar qurilganda qutbda Ajdar burjidagi Suban turgan. 12 ming yildan keyin esa Vega yaqiniga boradi. Roziy ham tafsirida o'sha zamon olimlari turg'un yulduzlarning bu sekin siljishini o'lchaganini, har oltmish olti yilda bir daraja chiqqanini yozgan. Bugungi o'lchov — 72 yilda bir daraja. Sakkiz asrlik kitob uchun hayratlanarli.</p>
  <p>Shu siljish tufayli Quyosh bugun «Hamal kunlari»da Hut burjida turadi. Gazetadagi burj sanalari ikki ming yil eskirgan. Buning ustiga Quyosh aslida o'n ikki emas, o'n uchta burjdan o'tadi.</p>
  <p>Qutb yulduzi osmondagi eng yorqini emas, 45-o'rinlar atrofida. U bizdan 430 yorug'lik yili uzoqda. As-So'fiy kitobida «kichik bulut» degan yozuv ham bor: bu Andromeda galaktikasining bizga yetib kelgan eng qadimgi tasviri (29-dars).</p>`},
 {lbl:X, h:"Joyida turgan yulduz", html:`
  <p>Osmonda minglab yulduz aylanadi, faqat bittasi joyida. Yo'lni ham aynan o'shandan topamiz, eng yorqinidan emas. Hayotda ham adashganda eng shovqinli odamga emas, joyidan <b>qimirlamaydiganga</b> qaraladi.</p>
  <p>Muso alayhissalom Fir'avnga Robbini ikki so'z bilan tanitgan edilar: yaratdi va yo'l ko'rsatdi:</p>
  ${AR("رَبُّنَا الَّذِي أَعْطَىٰ كُلَّ شَيْءٍ خَلْقَهُ ثُمَّ هَدَىٰ")}
  <p><b>Ma'nosi:</b> Robbimiz har bir narsaga o'z xilqatini bergan, so'ng yo'l ko'rsatgan Zotdir. <span class="src">— Toha, 50</span></p>
  ${NM(6)}
  <p>Bugun Yetti qaroqchini topib, beshga ko'paytiring. Qutb yulduzini farzandingizga ham ko'rsating: u buni bir umr eslab qoladi.</p>`}
 ],
 quiz:[
  {q:"Qutb yulduzini qaysi burj yordamida topamiz?", o:["Chayon","Katta Ayiq (Yetti qaroqchi)","Javzo","Asad"], a:1},
  {q:"Qutb yulduzi nega joyida turadi?", o:["Eng og'ir","Yer o'qi deyarli unga qaragan","Eng yaqin","Eng yorqin"], a:1},
  {q:"Toshkentda Qutb yulduzi ufqdan necha daraja balandda?", o:["0","41","66","90"], a:1},
  {q:"Altair, Deneb, Rigel nomlari qaysi tildan?", o:["Yunon","Lotin","Arab","Xitoy"], a:2},
  {q:"An'om surasi 97-oyatda yulduzlarning qaysi foydasi aytilgan?", o:["Taqdirni bilish","Zulmatda yo'l topish","Isitish","Yomg'ir"], a:1}],
 think:"Hayotingizdagi «qutb yulduzi» — joyidan qimirlamaydigan odam yoki tamoyil — kim, nima?"
};
E[6]={ sim:{after:1,id:'aPole'}, share:{quote:"Yo'lni eng yorqin yulduzdan emas, joyidan qimirlamaydiganidan topamiz.", ar:"جَعَلَ لَكُمُ النُّجُومَ لِتَهْتَدُوا بِهَا", mean:"«U siz uchun yulduzlarni yo'l topishingiz uchun qilib qo'ygan» — An'om, 97"} };

// ================= 7-dars =================
L[7]={ title:"Vaqt va taqvim", parts:[
 {lbl:B1, h:"Yo'qolgan o'n kun", html:`
  <p>1582-yil 4-oktabr, Rim. Odamlar uxlashga yotdi. Ertalab turishsa, sana — <b>15-oktabr</b>. O'n kun g'oyib bo'lgan! Kimdir ijara haqi uchun janjallashdi, kimdir umrim qisqardi deb qo'rqdi. Aslida hech kimning bir soniyasi ham yo'qolmagan edi. Shunchaki qog'ozdagi taqvim osmondan ortda qolgan va uni quvib yetish kerak edi.</p>
  <p>Demak, vaqtni taqvim emas, <b>osmon</b> yuritadi. Taqvim esa uni quvadi.</p>`},
 {lbl:KI, h:"Uch xil g'ildirak", html:`
  <p>Osmonda uchta soat bor. <b>Kun</b> — Yerning o'z atrofida aylanishi. <b>Oy</b> — Oyning fazalari, 29,53 kun. <b>Yil</b> — Yerning Quyosh atrofida aylanishi, 365,2422 kun. Muammo shundaki, ular bir-biriga <b>butun bo'linmaydi</b>. Har xil taqvim — shu muammoning har xil yechimi.</p>
  <ul><li><b>Shamsiy</b> taqvim Quyoshga qaraydi. Ortiqcha 0,2422 kun to'rt yilda bir kun bo'ladi: kabisa yili. Lekin bu sal ko'p, shuning uchun 1900-yil kabisa emas, 2000-yil esa kabisa.</li>
  <li><b>Qamariy</b> (hijriy) taqvim Oyga qaraydi. 12 oy = 354 kun, shamsiydan 11 kun qisqa. Shu sababli Ramazon har yili 11 kun oldinga siljib, <b>33 yilda</b> butun faslni aylanib chiqadi.</li></ul>
  <p>Hikmatini ko'ring: umri davomida har bir musulmon ro'zaning ham jaziramasini, ham qisqa qish kunini tatiydi va dunyoning hech bir burchagi abadiy uzun kunda qolib ketmaydi.</p>`},
 {lbl:KI, h:"Namoz — osmon soati", html:`
  <p>Besh vaqt namoz Quyoshning holatiga bog'langan. Bomdod — ufqda tong yorishganda, peshin — Quyosh eng baland nuqtadan og'ganda, asr — soya uzunligi buyumning bir yoki ikki baravariga (va peshindagi soyaga) yetganda, shom — botganda, xufton — shafaq yo'qolganda. Har namozxon kuniga besh marta <b>astronom</b>. Tajribada kun va soatni surib, Quyosh yo'lini kuzating.</p>
  <p>Shu ehtiyoj ilmni harakatga keltirgan: jome masjidlarida <b>muvaqqit</b> — vaqt hisoblovchi olim lavozimi bo'lgan, qibla burchagini topish uchun sferik trigonometriya rivojlangan.</p>
  <p>Mana sizga asbobsiz qibla: yilda ikki kun, <b>28-may va 16-iyul</b> atrofida Quyosh aynan Ka'ba ustida turadi. Toshkent vaqti bilan 28-mayda 14:17 da, 16-iyulda 14:26 da Quyoshga yuzlaning: qiblaga qaragan bo'lasiz (Quyoshning o'ziga tikilmang, tayoq soyasining teskarisiga qarang).</p>`},
 {lbl:CH, h:"Yillar sanog'i uchun", html:`
  <p>Osmondagi ikki chiroq nega shunchalik aniq yuradi? Bitta sababini Qur'on ochiq aytadi:</p>
  ${AR("هُوَ الَّذِي جَعَلَ الشَّمْسَ ضِيَاءً وَالْقَمَرَ نُورًا وَقَدَّرَهُ مَنَازِلَ لِتَعْلَمُوا عَدَدَ السِّنِينَ وَالْحِسَابَ")}
  <p><b>Ma'nosi:</b> U Quyoshni ziyo, Oyni nur qilgan va yillar sanog'ini hamda hisobni bilishingiz uchun unga manzillarni o'lchab bergan Zotdir. <span class="src">— Yunus, 5</span></p>
  <p>Bu yerda ikki xil so'z bor: Quyosh — <b>«ziyo»</b>, Oy — <b>«nur»</b>. Ko'p mufassirlar ziyoni o'zidan chiqadigan, kuchli va issiq yorug'lik, nurni esa mayinroq yorug'lik deb izohlagan.</p>
  <p>Fan vaqtni sekundning milliarddan biri aniqligida o'lchaydi. Lekin «vaqt nima?» degan savolga fizik ham, faylasuf ham hali kelishgan javob bera olmagan (${FZ(28,"yorug'lik tezligi va vaqt")}). Biz uni sanaymiz, sarflaymiz, ammo bir daqiqasini ham yaratolmaymiz.</p>`},
 {lbl:D, h:"Xayyom va Kahf hisobi", deep:true, html:`
  <p>1079-yilda <b>Umar Xayyom</b> boshchiligidagi olimlar Isfahonda Jaloliy taqvimini tuzdi: 33 yilda 8 kabisa. Uning o'rtacha yili 365,2424 kun. Besh asrdan keyin joriy qilingan Grigoriy taqvimidan (365,2425) ham aniqroq. Bugungi Eron taqvimi shuning davomi.</p>
  <p>Hijriy taqvimni hazrati <b>Umar</b> (roziyallohu anhu) 17-hijriy yilda joriy qilgan. Boshlanish nuqtasi qilib tug'ilish ham, vafot ham emas, <b>hijrat</b> tanlangan: ya'ni ko'chish, o'zgarish.</p>
  <p>Kahf surasida yigitlar g'orda «uch yuz yil va yana to'qqiz yil» qolgani aytiladi (25-oyat). Hisoblab ko'ring: 300 shamsiy yil × 365,2422 = 109 573 kun. Buni 354,367 ga bo'lsangiz, 309,2 qamariy yil chiqadi. Ba'zi mufassirlar «to'qqiz»ni aynan shu ikki hisob farqi deb izohlagan, boshqalari boshqacha tushungan.</p>
  <p>Bugun vaqtni osmon emas, seziy atomi o'lchaydi: soniya — uning 9 192 631 770 marta tebranishi. Atom soati bilan Yer aylanishi orasida farq yig'ilsa, 1972-yildan beri ba'zan bitta «qo'shimcha soniya» qo'yib kelinadi.</p>`},
 {lbl:X, h:"O'tuvchi va qoluvchi", html:`
  <p>Birinchi bo'lim tugadi. Kun Yerning aylanishi, oy — hilolning nafasi, yil — uzun safar ekan. Uchala g'ildirak ham bizni bir tomonga olib boradi. Namoz haqida shunday deyilgan:</p>
  ${AR("إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا")}
  <p><b>Ma'nosi:</b> Albatta, namoz mo'minlarga vaqti belgilangan farzdir. <span class="src">— Niso, 103</span></p>
  <p>Oqayotgan daryoda beshta qoziq: ushlab, nafas rostlaysiz. Daryo esa oqadi:</p>
  ${AR("كُلُّ مَنْ عَلَيْهَا فَانٍ ۝ وَيَبْقَىٰ وَجْهُ رَبِّكَ ذُو الْجَلَالِ وَالْإِكْرَامِ")}
  <p><b>Ma'nosi:</b> Yer yuzidagi har bir jon foniydir. Ulug'lik va ikrom egasi bo'lgan Robbingning yuzi (zoti) esa boqiydir. <span class="src">— Rahmon, 26–27</span></p>
  ${NM(7)}
  <p>Yulduzlar ham, taqvimlar ham o'tadi. Boqiy Zot uchun sarflangan daqiqagina qoladi. Bugungi kuningizda shunday daqiqa nechta edi?</p>`}
 ],
 quiz:[
  {q:"1582-yilda nega 10 kun «yo'qoldi»?", o:["Yer tez aylandi","Taqvim osmondan orqada qolgani uchun tuzatildi","Oy yo'qoldi","Xato chop etildi"], a:1},
  {q:"Hijriy yil shamsiydan taxminan necha kun qisqa?", o:["1","11","30","100"], a:1},
  {q:"Ramazon barcha fasllarni taxminan necha yilda aylanib chiqadi?", o:["4","12","33","100"], a:2},
  {q:"Jaloliy taqvimini kim boshchiligida tuzishgan?", o:["Umar Xayyom","Ulug'bek","Galiley","Beruniy"], a:0},
  {q:"Yunus surasida Quyosh va Oy manzillari nima uchun deyilgan?", o:["Yillar sanog'i va hisobni bilish uchun","Bezak uchun","Issiqlik uchun","Sig'inish uchun"], a:0}],
 think:"Kecha 24 soatingiz qayerga ketdi? Yozib chiqing va «boqiy» bo'lib qoladigan daqiqalarni belgilang."
};
E[7]={ sim:{after:2,id:'aDay'}, share:{quote:"Vaqtni taqvim emas, osmon yuritadi. Taqvim uni quvadi.", ar:"لِتَعْلَمُوا عَدَدَ السِّنِينَ وَالْحِسَابَ", mean:"«...yillar sanog'ini va hisobni bilishingiz uchun» — Yunus, 5"} };

Object.assign(AST.KEY,{
 1:"Osmonni ko'z va aql bilan kuzatish — astronomiyaning boshi; miltillagan nuqta yulduz, tinch yongani sayyora.",
 2:"Kecha va kunduz Yerning o'z o'qi atrofida g'arbdan sharqqa aylanishidan; har soatda 15 daraja.",
 3:"Fasllarni masofa emas, Yer o'qining 23,4 daraja egikligi hosil qiladi.",
 4:"Oyning yarmi doim yorug'; fazalar — biz uning qanchasini ko'rishimiz. Doira 29,5 kunda aylanadi.",
 5:"Tutilish — uch sharning bir chiziqqa tushishi; u hech kimning o'limi yoki hayoti uchun bo'lmaydi.",
 6:"Yetti qaroqchidan besh baravar masofada Qutb yulduzi: u shimolni va balandligi bilan kenglikni ko'rsatadi.",
 7:"Kun, oy va yil osmondagi uch aylanish; ular bir-biriga butun bo'linmagani uchun taqvimlar har xil."
});
AST.SECSUM[0]="Birinchi bo'limda hech qanday asbob ishlatmadik: faqat ko'z, aql va sabr. Botib ketadigan narsalardan boqiyni izlashni Ibrohim alayhissalomdan o'rgandik. Yer aylanib, tongni sallaga o'xshatib o'raydi. O'qi egilib, faslni yoyadi. Oy har oy yo'qdan qaytadi. Tutilish esa qo'rquv emas, namozga chaqiriq ekan. Qutb yulduzi joyida turib yo'l ko'rsatdi, taqvim esa osmonni quvib ulgurmadi. Fotir, Aziz va Alim, Hakim, Mubdi' va Muid, Haqq, Hodiy, Boqiy: osmon shu ismlarni kecha-kunduz takrorlaydi. Keyingi bo'limda bobolarimiz qo'liga asbob oladi: Beruniy tog'ga chiqadi, Ulug'bek tepalikka rasadxona quradi.";

AST.PLUS={
 1:{qiyos:`<p>Shovqinli bozorda do'stingizning shivirlashini eshitmaysiz, lekin u gapiryapti. Shahar chirog'i ham shunday: yulduz o'z joyida, ko'zimiz band. Ko'ngil ham dunyo shovqinida shivirni eshitmay qoladi.</p><p><b>Qiyos qayerda tugaydi:</b> bozordan chiqsangiz, do'stingiz ovozi darrov keladi. Ko'z esa qorong'uga o'rganishi uchun 20 daqiqa so'raydi.</p>`,
  masala:[
   {q:"Sirius 8,6 yorug'lik yili uzoqda. Bugun ko'rayotgan nuringiz qaysi yili yo'lga chiqqan (hozir 2027 bo'lsa)?", a:"2027 − 8,6 ≈ 2018-yil."},
   {q:"5 birlik farq 100 marta yorqinlik. 10 birlik-chi?", a:"100 × 100 = 10 000 marta."},
   {q:"Ko'zga 2500 yulduz ko'rinadi. Shaharda ularning 1 foizi qolsa, nechta?", a:"25 ta."}]},
 2:{qiyos:`<p>Karuselda o'tirgan bola: «Butun bog' aylanyapti!» deydi. Bog' tinch, karusel aylanyapti. Poyezd qo'zg'alganda ham bir lahza vokzal yurib ketgandek bo'ladi.</p><p><b>Qiyos qayerda tugaydi:</b> karusel tebranadi va to'xtaydi, boshingiz aylanadi. Yer esa milliardlab yil silliq aylanadi.</p>`,
  masala:[
   {q:"Makka Toshkentdan taxminan 29,5 daraja g'arbda. Quyosh u yerda qancha kech chiqadi?", a:"29,5 ÷ 15 ≈ 2 soat (kun uzunligi teng bo'lgan paytda)."},
   {q:"Ekvator uzunligi 40 000 km. U yerdagi odam soatiga qancha tezlikda aylanadi?", a:"40 000 ÷ 24 ≈ 1667 km."},
   {q:"Yulduz bugun soat 22:00 da chiqdi. 30 kundan keyin-chi (kuniga 4 daqiqa ertaroq)?", a:"120 daqiqa ertaroq: 20:00 da."}]},
 3:{qiyos:`<p>Kabobni ko'mirga tik tutsangiz, tez pishadi. Qiya tutsangiz, issiqlik yoyiladi. Yer ham Quyoshga «yelkasini» goh tik, goh qiya tutadi.</p><p><b>Qiyos qayerda tugaydi:</b> kabobga masofa juda muhim. Yer uchun esa masofa farqi atigi 3 foizcha, burchak undan ancha kuchli ta'sir qiladi.</p>`,
  masala:[
   {q:"Quyosh peshindagi eng katta balandligi = 90 − kenglik + 23,4. Toshkentda (41,3)?", a:"72,1 daraja."},
   {q:"Qishda: 90 − 41,3 − 23,4 = ?", a:"25,3 daraja."},
   {q:"30 daraja burchakda tushgan nur tik tushganiga nisbatan necha marta kattaroq yuzaga yoyiladi (sin 30 = 0,5)?", a:"2 marta, demak, har kvadrat metrga yarmi tushadi."}]},
 4:{qiyos:`<p>Kechqurun lampa oldida olmani ko'z balandligida ushlab, o'zingiz atrofingizda aylaning. Olma hilol, yarim, to'lin bo'lib chiqadi. Olma o'zgarmadi, sizning joyingiz o'zgardi.</p><p><b>Qiyos qayerda tugaydi:</b> xonada siz aylanasiz. Osmonda esa Oyning o'zi sizni aylanadi.</p>`,
  masala:[
   {q:"12 qamariy oy × 29,53 kun = ?", a:"354,4 kun."},
   {q:"Hilol bugun 18:00 da botsa, 3 kundan keyin taxminan soat nechada botadi (kuniga 50 daqiqa)?", a:"150 daqiqa keyin: 20:30 atrofida."},
   {q:"To'lin oydan yangi oygacha necha kun?", a:"29,5 ÷ 2 ≈ 15 kun."}]},
 5:{qiyos:`<p>Bosh barmog'ingiz bilan uzoqdagi ko'p qavatli uyni to'sib qo'yasiz. Barmoq kichik, lekin yaqin. Oy ham shunday.</p><p><b>Qiyos qayerda tugaydi:</b> barmoqni istagan narsangizga moslaysiz. Oy bilan Quyoshning bir xil ko'rinishi esa bizga tayyor berilgan.</p>`,
  masala:[
   {q:"Quyosh diametri 1 392 000 km, Oyniki 3474 km. Necha marta katta?", a:"≈ 400 marta."},
   {q:"Saros davri 18 yil 11 kun. 2027-yil 2-avgust tutilishiga o'xshashi qachon takrorlanadi?", a:"2045-yil 12-avgust atrofida."},
   {q:"Oy yiliga 3,8 sm uzoqlashadi. 100 yilda-chi?", a:"3,8 metr."}]},
 6:{qiyos:`<p>Aylanayotgan charxning o'rtasidagi mix qimirlamaydi, chetidagi nuqta katta aylana chizadi. Shovqinli to'yda ham bitta oqsoqol joyida o'tiradi, hamma uning atrofida.</p><p><b>Qiyos qayerda tugaydi:</b> mix charxni ushlab turadi. Qutb yulduzi esa osmonni ushlamaydi, faqat o'qimiz unga to'g'ri kelgan.</p>`,
  masala:[
   {q:"Qutb yulduzi ufqdan 21 daraja balandda. Siz qaysi shahar kengligidasiz: Toshkent (41) yoki Makka (21)?", a:"Makka."},
   {q:"Shimolga 111 km yursangiz, Qutb yulduzi 1 daraja ko'tariladi. 555 km yursangiz-chi?", a:"5 daraja."},
   {q:"Pretsessiya 72 yilda 1 daraja. To'liq aylana necha yil?", a:"72 × 360 ≈ 25 900 yil."}]},
 7:{qiyos:`<p>Uch hamkor har 1, 29,5 va 365,24 kunda uchrashmoqchi. Hech qachon uchalasi bir kunga aniq tushmaydi, kimdir kutishi kerak. Kabisa yili — o'sha kutish.</p><p><b>Qiyos qayerda tugaydi:</b> hamkorlar kelishib, jadvalni o'zgartira oladi. Osmon esa jadvalini bizga moslamaydi, biz unga moslashamiz.</p>`,
  masala:[
   {q:"365,2422 − 354,367 = ?", a:"≈ 10,9 kun: Ramazon har yili shuncha oldinga suriladi."},
   {q:"365 ÷ 10,9 ≈ ? Bu nimani bildiradi?", a:"≈ 33,5: Ramazon shuncha yilda yilni aylanib chiqadi."},
   {q:"33 shamsiy yoshga kirgan odam qamariy hisobda necha yoshda?", a:"33 × 365,2422 ÷ 354,367 ≈ 34 yosh."}]}
};
Object.assign(BIB,{
  roziyT:"Faxruddin ar-Roziy, «Mafotih al-g'ayb» (Tafsiri kabir), Baqara 164 va 189-oyatlar tafsiri (XII–XIII asr).",
  tabariy:"Ibn Jarir at-Tabariy, «Jomi' al-bayon» (Mujohid va boshqa salaf mufassirlari rivoyatlari).",
  falchi:"F. Falchi va boshqalar, «The new world atlas of artificial night sky brightness», Science Advances, 2016.",
  carroll:"B. Carroll, D. Ostlie, «An Introduction to Modern Astrophysics» (Zamonaviy astrofizikaga kirish).",
  openastro:"A. Fraknoi va boshqalar, «Astronomy», OpenStax, 2022 (ochiq darslik).",
  foucault:"L. Foucault, Yerning aylanishini mayatnik bilan ko'rsatish, 1851.",
  meeus:"J. Meeus, «Astronomical Algorithms»; tutilish va Quyosh balandligi hisoblari PyEphem dasturida qilingan.",
  espenak:"F. Espenak, J. Meeus, NASA, «Five Millennium Canon of Solar Eclipses».",
  sufi:"Abdurahmon as-So'fiy, «Suvar al-kavokib as-sobita» (Turg'un yulduzlar kitobi), 964.",
  richards:"E. G. Richards, «Mapping Time: The Calendar and its History», 1998.",
  king:"D. A. King, «In Synchrony with the Heavens» (musulmon olamida vaqt hisobi va qibla), 2004."
});
AST.BIBKEYS=['roziyT','tabariy','falchi','carroll','openastro','foucault','meeus','espenak','sufi','richards','king'];
AST.SOURCES={
 1:[["quran","An'om, 76–79; Oli Imron, 190"],["bukhari","4569-hadis"],["falchi"],["openastro"]],
 2:[["quran","Zumar, 5; An'om, 96"],["roziyT"],["beruniyQ"],["foucault"],["openastro"]],
 3:[["quran","Rahmon, 17; Zuxruf, 84"],["tabariy"],["roziyT"],["meeus"],["carroll"]],
 4:[["quran","Baqara, 189; Yosin, 39; Buruj, 13"],["bukhari","1908-hadis"],["hadisuz","Termiziy 3451"],["roziyT"],["openastro"]],
 5:[["quran","Hajj, 62"],["bukhari","1042- va 1043-hadislar"],["espenak"],["meeus"],["beruniyQ"]],
 6:[["quran","An'om, 97; Toha, 50"],["roziyT"],["sufi"],["carroll"]],
 7:[["quran","Yunus, 5; Niso, 103; Rahmon, 26–27; Kahf, 25"],["richards"],["king"],["meeus"]]
};
AST.GLOSS=[
 ["Burj","Osmonning yulduzlar rasmi bilan nomlangan bo'lagi; jami 88 ta. (Astronomiya, 6)"],
 ["Faza","Oyning yorug' qismi ko'rinishi: hilol, yarim, to'lin. (Astronomiya, 4)"],
 ["Hilol","Yangi oydan keyingi ingichka Oy. (Astronomiya, 4)"],
 ["Kabisa yili","366 kunlik yil. (Astronomiya, 7)"],
 ["Kenglik","Joyning ekvatordan shimol yoki janubga uzoqligi, darajada. (Astronomiya, 6)"],
 ["Pretsessiya","Yer o'qining 26 ming yillik sekin chayqalishi. (Astronomiya, 6)"],
 ["Qutb yulduzi","Yer o'qi yo'nalgan, joyidan deyarli siljimaydigan yulduz; Temir qoziq. (Astronomiya, 6)"],
 ["Saros","Tutilishlar takrorlanadigan 18 yil 11 kunlik davr. (Astronomiya, 5)"],
 ["Sayyora","Yulduz atrofida aylanadigan, o'zi nur sochmaydigan yirik jism. (Astronomiya, 1)"],
 ["Yorug'lik yili","Yorug'lik bir yilda bosadigan masofa: 9,46 trillion km. (Astronomiya, 1)"],
 ["Yulduz kattaligi","Yorqinlik o'lchovi: son kichik bo'lsa, yulduz yorqinroq. (Astronomiya, 1)"]
];
})();
