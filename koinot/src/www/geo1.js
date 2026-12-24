// Geografiya kitobi — I bo'lim: Xarita va sayyora (1–7-darslar)
const GEO = {
  id:'geo', title:'Geografiya', short:'Geografiya', sub:'Yer, tog\'lar, dengizlar va odamlar', icon:'🌍', total:40,
  c1:'#1b4a5a', c2:'#0b222a', done:'done-geo', pre:'geo-',
  ayah:["قُلْ سِيرُوا فِي الْأَرْضِ فَانظُرُوا كَيْفَ بَدَأَ الْخَلْقَ","«Ayting: Yer yuzi bo'ylab yuring va yaratishni qanday boshlaganiga nazar soling» — Ankabut, 20 (ma'nosi)"],
  SECTIONS:[
    {t:"I. Xarita va sayyora", l:[[1,"Yer yuzi bo'ylab yuring","Al-Xoliq"],[2,"Xarita: dumaloqni yoyish","Al-Muhit"],[3,"Kenglik va uzunlik","Robbul-mashoriq"],[4,"Tog' va vodiy: balandlik xaritasi","Al-A'lo"],[5,"Oyog'imiz ostida nima bor?","Al-Xabir"],[6,"Suzuvchi qit'alar","Fa''olun lima yurid"],[7,"Soat mintaqalari","Al-Muqallib"]]},
    {t:"II. Tosh va olov", l:[[8,"Tog' qanday ko'tariladi?",""],[9,"Zilzila",""],[10,"Vulqon",""],[11,"Toshlar daftari",""],[12,"Tuproq",""],[13,"Shamol va suv: ikki haykaltarosh",""],[14,"Yer osti xazinalari",""]]},
    {t:"III. Suv", l:[[15,"Okean",""],[16,"Okean ichidagi daryolar",""],[17,"Ikki dengiz chegarasi",""],[18,"Daryoning umri",""],[19,"Muzliklar",""],[20,"Yer osti suvi va buloq",""],[21,"Orol",""]]},
    {t:"IV. Havo", l:[[22,"Shamol nega esadi?",""],[23,"Bulut va yomg'ir",""],[24,"Dovul va momaqaldiroq",""],[25,"Iqlim mintaqalari",""],[26,"Ob-havoni bashorat qilish",""],[27,"O'zgarayotgan iqlim",""]]},
    {t:"V. Yerning liboslari", l:[[28,"Cho'l",""],[29,"O'rmon",""],[30,"Dasht va yaylov",""],[31,"Qutblar",""],[32,"Orollar va marjon",""],[33,"O'zbekiston tabiati",""]]},
    {t:"VI. Odam va Yer", l:[[34,"Xalqlar va tillar",""],[35,"Shaharlar",""],[36,"Ipak yo'li",""],[37,"Suv, non va yer",""],[38,"Makka va qibla",""],[39,"Omonatdagi yer",""],[40,"Yer boshqa yerga almashtirilgan kun",""]]}
  ],
  NAMES:{
    1:["الْخَالِقُ","Al-Xoliq","Har narsani o'lchab, yo'qdan yaratuvchi"],
    2:["الْمُحِيطُ","Al-Muhit","Ilmi va qudrati hamma narsani o'rab olgan"],
    3:["رَبُّ الْمَشَارِقِ وَالْمَغَارِبِ","Robbul-mashoriqi val-mag'orib","Barcha kunchiqar va kunbotarlarning Robbi"],
    4:["الْأَعْلَىٰ","Al-A'lo","Eng oliy; Undan yuqori hech narsa yo'q"],
    5:["الْخَبِيرُ","Al-Xabir","Eng yashirin narsadan ham xabardor"],
    6:["فَعَّالٌ لِّمَا يُرِيدُ","Fa''olun lima yurid","Istagan narsasini, albatta, qiluvchi"],
    7:["مُقَلِّبُ اللَّيْلِ وَالنَّهَارِ","Muqallibul-layli van-nahor","Kecha va kunduzni aylantirib turuvchi"]
  },
  LESSONS:{}, EXTRAS:{}, PLUS:{}, KEY:{}, SECSUM:[], AUDIO:{}, SOURCES:{}, GLOSS:[], BIBKEYS:[]
};

(function(){
const B1="Boshlanishi", KI="Geografiya", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=GEO.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const AS=(n,t)=>`<a href="#astro/dars-${n}">${t}</a>`, FZ=(n,t)=>`<a href="#fizika/dars-${n}">${t}</a>`;
const L=GEO.LESSONS, E=GEO.EXTRAS;

// ================= 1-dars =================
L[1]={ title:"Yer yuzi bo'ylab yuring", parts:[
 {lbl:B1, h:"Yolg'iz chiqqan yigit", html:`
  <p>1325-yil yozi, Tanja shahri, Marokash. Yigirma bir yoshli <b>Ibn Battuta</b> eshakka mindi. Na hamrohi bor, na karvoni. Ota-onasi tirik edi, keyin yozadi: ulardan ajralish og'ir bo'ldi, qushlar inini tark etgandek uydan chiqdim. Niyati Makkaga borib, haj qilib qaytish edi.</p>
  <p>Qaytdi. Lekin <b>yigirma to'rt yildan</b> keyin. Orada Misr, Shom, Bag'dod, Sharqiy Afrika, Xorazm, Buxoro, Samarqand, Dehli, Maldiv va Xitoy bor edi. Jami yo'li 110 ming kilometrdan oshadi: Yerni deyarli uch marta aylanish. Dvigatelsiz, xaritasiz, telefonsiz.</p>`},
 {lbl:KI, h:"Bitta savol: qayerda va nega?", html:`
  <p>Tarix «qachon?» deb so'raydi. Geografiya esa: <b>«qayerda? va nega aynan o'sha yerda?»</b> Nega Toshkent aynan shu joyda? Chunki tog'dan Chirchiq suvi tushadi va karvon yo'li kesishadi. Nega Qizilqum cho'l? Chunki okean bulutlari bu yergacha quruqlab yetadi. Nega qahva Braziliyada, choy Seylonda o'sadi?</p>
  <p>Bu fanning qiziq joyi shuki, u hammasini <b>bog'laydi</b>: tosh, suv, havo, o'simlik va odam. Tog' bulutni to'xtatadi, bulut daryo beradi, daryo shahar quradi, shahar til va taom yaratadi.</p>
  <p>Tajribada globusni aylantirib, Ibn Battuta bilan birga yuring.</p>`},
 {lbl:KI, h:"Xorazm qovuni", html:`
  <p>U ko'rgan narsasini solishtirib yozardi. Xorazm haqida: bozorlari shunchalik gavjumki, dengiz to'lqinidek tebranadi; <b>qovuniga</b> esa sharqda ham, g'arbda ham teng kelmaydi, quritib Hindistonga ham, Xitoyga ham olib borishadi. Samarqandni eng katta va eng go'zal shaharlardan deb ataydi. Yetti asr oldingi shaharlarimizni biz bugun shu begona yigitning <b>ko'zi bilan</b> ko'ramiz.</p>
  <p>Hammasi oson bo'lmagan. Uni qaroqchilar talagan, kemasi cho'kkan, vabo yillarida yurgan. Va eng og'iri: onasining vafotini uyiga yetishiga oz qolganda eshitgan.</p>
  <p>Kitobi ham yolg'iz uning qo'lidan emas: sulton buyrug'i bilan Ibn Juzay yozib olgan. Tadqiqotchilar ba'zi joylarini (masalan, Bulg'or safarini) <b>shubhali</b> deb hisoblaydi. Sayohatchini ham xaritaga solishtirib o'qiymiz.</p>`},
 {lbl:CH, h:"Yuring va qarang", html:`
  ${AR("قُلْ سِيرُوا فِي الْأَرْضِ فَانظُرُوا كَيْفَ بَدَأَ الْخَلْقَ")}
  <p><b>Ma'nosi:</b> Ayting: «Yer yuzi bo'ylab yuring va (Alloh) yaratishni qanday boshlaganiga nazar soling». <span class="src">— Ankabut, 20</span></p>
  <p>Oyatda ikki buyruq bor: <b>yuring</b> va <b>qarang</b>. Birinchisini bugun samolyot ham bajaradi. Ikkinchisini esa hech kim biz uchun qilolmaydi. Dunyoni aylanib, faqat suratga tushib qaytish mumkin. Hovlidan chiqmay, bitta toshga qarab o'ylanish ham mumkin.</p>
  <p>Geografiya joyning o'lchamini, iqlimini, aholisini aytadi. O'sha joyda turganda yurakda nima bo'lishini esa <b>borgan</b> odam biladi.</p>`},
 {lbl:D, h:"Hisoblagan, o'lchagan, yozgan", deep:true, html:`
  <p>Bizdan chiqqan geograflar ko'p. <b>Al-Xorazmiy</b> 2400 dan ortiq joyning koordinatasini jadval qilib, Ptolemeyning xatolarini tuzatgan. <b>Ahmad Farg'oniy</b> Nil suvini o'lchaydigan inshootni tiklagan. <b>Beruniy</b> Hindiston haqida kitob yozish uchun sanskrit tilini o'rgangan va Gang tekisligi qachondir <b>dengiz bo'lgan</b>, uni daryo loyi to'ldirgan, degan xulosaga kelgan: qazilgan toshlar tog'dan uzoqlashgan sari maydalashib borishini ko'rgan.</p>
  <p>Beruniyning yo'li ibratli. U boshqa xalq haqida yozganda avval ularning o'z so'zini keltirgan, keyin fikrini aytgan. «Eshitgan bilan ko'rgan teng emas», deydi kitobining boshida.</p>
  <p>Bugungi geograf ham piyoda yuradi, ham yo'ldoshdan qaraydi. Telefoningizdagi xarita, kasallik tarqalishi, qayerga maktab qurish: hammasida shu fan ishlaydi.</p>`},
 {lbl:X, h:"Uydan chiqqan yo'l", html:`
  <p>Bitta savol bilan uydan chiqqan odam haqida Payg'ambarimiz (sollallohu alayhi vasallam) dedilar:</p>
  ${AR("مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ")}
  <p><b>Ma'nosi:</b> Kim ilm izlab bir yo'lga tushsa, Alloh unga jannatga boradigan yo'lni oson qiladi. <span class="src">— Termiziy, 2646</span></p>
  <p>Qirq dars yo'l yuramiz: xaritadan tosh qa'rigacha, okeandan bulutgacha, cho'ldan shahargacha. Har manzilda bir savol: buni kim yaratgan?</p>
  ${AR("اللَّهُ خَالِقُ كُلِّ شَيْءٍ")}
  <p><b>Ma'nosi:</b> Alloh har bir narsani yaratuvchidir. <span class="src">— Zumar, 62</span></p>
  ${NM(1)}
  <p>Birinchi vazifa: bugun har kuni yuradigan yo'lingizdan emas, <b>boshqa ko'chadan</b> qayting. Uchta yangi narsa toping.</p>`}
 ],
 quiz:[
  {q:"Geografiyaning asosiy savoli qaysi?", o:["Qachon?","Qayerda va nega aynan o'sha yerda?","Kim?","Qancha turadi?"], a:1},
  {q:"Ibn Battuta safarga necha yoshida chiqqan?", o:["12","21","40","60"], a:1},
  {q:"U Xorazmning nimasiga qoyil qolgan?", o:["Qovuniga","Baliqlariga","Kemalariga","Qahvasiga"], a:0},
  {q:"Beruniy Gang tekisligi haqida qanday xulosa qilgan?", o:["Vulqon bo'lgan","Qachondir dengiz bo'lib, daryo loyi to'ldirgan","Muzlik bo'lgan","Doim shunday bo'lgan"], a:1},
  {q:"Ankabut surasidagi ikki buyruq qaysi?", o:["Yuring va qarang","Yozing va sanang","Kuting va so'rang","Quring va eking"], a:0}],
 think:"Tug'ilib o'sgan joyingizni Ibn Battutaga ko'rsatsangiz, birinchi nimani ko'rsatardingiz?"
};
E[1]={ sim:{after:1,id:'gTravel'}, share:{quote:"Dunyoni aylanib, faqat suratga tushib qaytish mumkin. Bitta toshga qarab o'ylanish ham mumkin.", ar:"قُلْ سِيرُوا فِي الْأَرْضِ فَانظُرُوا كَيْفَ بَدَأَ الْخَلْقَ", mean:"«Yer yuzi bo'ylab yuring va yaratishni qanday boshlaganiga nazar soling» — Ankabut, 20"} };

// ================= 2-dars =================
L[2]={ title:"Xarita: dumaloqni yoyish", parts:[
 {lbl:B1, h:"Shoh, olim va kumush disk", html:`
  <p>1154-yil, Sitsiliya. Xristian shoh Rojer II musulmon olimi <b>Al-Idrisiyni</b> saroyiga taklif qildi: «Menga dunyoni chizib ber». Al-Idrisiy o'n besh yil sayyohlarni, dengizchilarni birma-bir so'roq qildi. Ikki kishining gapi mos kelsa — yozdi, kelmasa — yana so'radi. Oxirida odam bo'yidan katta <b>kumush diskka</b> yetti iqlimni o'ydirdi va kitob yozdi.</p>
  <p>Xaritani ochsangiz, hayron qolasiz: Yevropa pastda, Afrika tepada. <b>Teskari!</b> Yo'q, xato emas. U zamonda musulmon xaritachilar ko'pincha janubni tepaga qo'yardi. Kosmosda tepa ham, past ham yo'q. Unda xaritaning yana nimasi shunchaki <b>odat</b>?</p>`},
 {lbl:KI, h:"Apelsin po'stlog'i", html:`
  <p>Apelsinni archib, po'stini yirtmasdan stolga yoying. Bo'lmaydi: yo yirtiladi, yo cho'ziladi. Yer ham shunday. 1827-yilda buyuk matematik Gauss buni isbotladi: dumaloq yuzani tekislikka <b>buzmasdan yoyib bo'lmaydi</b>. Demak, dunyoning har qanday yassi xaritasi biror narsada <b>yolg'on</b> gapiradi. Yo kattalikda, yo shaklda, yo masofada.</p>
  <p>Maktab devoridagi va telefoningizdagi xarita ko'pincha <b>Merkator</b> usulida. U 1569-yilda dengizchilar uchun tuzilgan: burchak to'g'ri, kompas bilan yurish oson. Buning evaziga qutbga yaqin yerlar shishib ketadi. Grenlandiya Afrikadek ko'rinadi. Aslida Afrika undan <b>14 marta</b> katta!</p>
  <p>Tajribada Grenlandiyani ekvatorga suring. Ko'zingizga ishonmaysiz.</p>`},
 {lbl:KI, h:"Kichrayib qolgan Afrika", html:`
  <p>Afrikaning ichiga AQSh, Xitoy, Hindiston va Yevropaning ko'p qismi <b>birga</b> sig'adi. Xaritada esa u odmigina ko'rinadi. Bolaligidan shu xaritaga qaragan odam qaysi yurt «katta va muhim» ekanini ham noto'g'ri his qilib ulg'ayadi.</p>
  <p>Xaritadan nima so'rayotganingizga qarab, turini tanlang:</p>
  <ul><li>maydonlarni solishtirish — <b>teng maydonli</b> xarita;</li><li>yo'l topish — Merkator;</li><li>haqiqatga eng yaqini — <b>globus</b>.</li></ul>
  <p>Xarita yana ko'p narsani tanlaydi: nimani markazga qo'yish, nimani tashlab yuborish, joyni qanday atash. Shuning uchun <b>«buni kim, nima uchun chizgan?»</b> degan savol har qanday xarita va har qanday yangilik uchun yaraydi.</p>`},
 {lbl:CH, h:"To'shalgan yer", html:`
  ${AR("وَالْأَرْضَ فَرَشْنَاهَا فَنِعْمَ الْمَاهِدُونَ")}
  <p><b>Ma'nosi:</b> Yerni esa to'shab qo'ydik. Biz naqadar yaxshi to'shovchilarmiz! <span class="src">— Zoriyot, 48</span></p>
  <p>Ba'zilar «to'shadik» so'zini olib, Qur'on yerni yassi degan, deydi. Mufassirlar bunga allaqachon javob bergan. Imom Roziy, masalan: juda katta sharning har bir bo'lagi ustidagi odamga <b>tekis</b> tuyuladi. «To'shak» shakl haqida emas, <b>qulaylik</b> haqida: ustida uxlasa, eksa, yursa bo'ladi. Yer dumaloqligini musulmon olimlari o'lchagan ham (${AS(8,"Beruniy")}).</p>
  <p>Xaritachi yerni qog'ozga yoyolmay ovora. U Zot esa dumaloq sharni oyog'imiz ostiga shunday to'shaganki, <b>bukikligini sezmaymiz</b>.</p>`},
 {lbl:D, h:"Bizning xaritachilarimiz", deep:true, html:`
  <p><b>Al-Xorazmiy</b> 833-yilda «Yer surati» kitobini yozdi. Ptolemey O'rta dengizni haddan tashqari cho'zib, 62 daraja degan edi. Xorazmiy uni 50 atrofiga tushirdi, haqiqatga ancha yaqinlashtirdi (aslida 42).</p>
  <p><b>Mahmud Qoshg'ariy</b> 1070-yillarda turkiy xalqlar lug'atiga dunyo xaritasini chizdi. Uning markazida Makka ham, Rim ham emas, <b>Bolosog'un</b> — turkiy shahar turadi. Bu uning kitobi mavzusi edi: tillarni aynan shu yerdan boshlab yoydi. Har xarita chizgan odamning <b>qayerda turganini</b> ko'rsatadi.</p>
  <p>Al-Idrisiyning kumush diski olti yil o'tib g'alayonda talandi va eritib yuborildi. Kitobi esa qoldi. Yana o'sha saboq: kumush yo'qoladi, <b>jadval qoladi</b>.</p>
  <p>Bugun ham bo'sh joy bor. Okean tubining yuqori aniqlikdagi xaritasi hali <b>uchdan bir qismi ham</b> tayyor emas. Oy va Mars yuzini dengizimiz tubidan yaxshiroq bilamiz.</p>`},
 {lbl:X, h:"Xaritasi butun", html:`
  <p>Biz bir tomonni to'g'rilasak, ikkinchisi buziladi. Hammasini birdan, buzmasdan ko'radigan <b>nazar</b> bizda yo'q. Odamlar haqidagi fikrimiz ham shunday xarita: birining kamchiligini shishirib chizamiz, birining fazilatini kichraytirib.</p>
  ${AR("أَلَا إِنَّهُ بِكُلِّ شَيْءٍ مُّحِيطٌ")}
  <p><b>Ma'nosi:</b> Ogoh bo'ling, albatta, U har bir narsani qamrab oluvchidir. <span class="src">— Fussilat, 54</span></p>
  ${NM(2)}
  <p>Bugun kimdir haqida hukm chiqarishdan oldin so'rang: xaritamning <b>qaysi joyi shishgan</b>?</p>`}
 ],
 quiz:[
  {q:"Nega har qanday yassi dunyo xaritasi biror narsani buzadi?", o:["Chizuvchi xato qilgan","Dumaloq yuzani tekislikka buzmasdan yoyib bo'lmaydi","Qog'oz kichik","Rang yetmagan"], a:1},
  {q:"Afrika Grenlandiyadan necha marta katta?", o:["Teng","2","14","100"], a:2},
  {q:"Al-Idrisiy xaritasida tepada qaysi tomon edi?", o:["Shimol","Janub","Sharq","G'arb"], a:1},
  {q:"Mahmud Qoshg'ariy xaritasi markazida qaysi shahar?", o:["Rim","Makka","Bolosog'un","Parij"], a:2},
  {q:"Zoriyot surasidagi «to'shadik» so'zi nima haqida?", o:["Yer yassiligi","Yer yashashga qulay qilingani","Gilam to'qish","Uy qurish"], a:1}],
 think:"Hayot xaritangizda nima keragidan katta chizilgan? Nima esa haqiqatda ulkan-u, sizda kichkina?"
};
E[2]={ sim:{after:1,id:'gMerc'}, share:{quote:"Har xarita chizgan odamning qayerda turganini ko'rsatadi.", ar:"أَلَا إِنَّهُ بِكُلِّ شَيْءٍ مُّحِيطٌ", mean:"«U har bir narsani qamrab oluvchidir» — Fussilat, 54"} };

// ================= 3-dars =================
L[3]={ title:"Kenglik va uzunlik", parts:[
 {lbl:B1, h:"Ikki shahar, bitta tutilish", html:`
  <p>997-yil 24-may kechasi. Xorazmdagi Kot shahrida yigirma to'rt yoshli <b>Beruniy</b> Oyga qarab turibdi. Ayni shu paytda ikki ming kilometr g'arbda, Bag'dodda, <b>Abul Vafo</b> ham Oyga qarab turibdi. Ikkisi oldindan xat orqali kelishgan: Oy tutilganda har kim o'z shahrining vaqtini yozadi.</p>
  <p>Tutilish hammaga <b>bir lahzada</b> ko'rinadi. Soatlar esa farq qildi: taxminan bir soatga. Shu farqdan ikkisi shaharlar orasidagi masofani hisoblab chiqdi. Telefonsiz, yo'ldoshsiz. Ular nimani tushungan edi?</p>`},
 {lbl:KI, h:"Yerning katak daftari", html:`
  <p>Yer yuzidagi har bir nuqtaning <b>ikki sonli</b> manzili bor:</p>
  <ul><li><b>Kenglik</b> — ekvatordan qancha shimol yoki janubda: 0 dan 90 gacha. Har darajasi 111 kilometr.</li>
  <li><b>Uzunlik</b> — Grinvichdan qancha sharq yoki g'arbda: 0 dan 180 gacha.</li></ul>
  <p>Toshkent — 41° shimol, 69° sharq. Makka — 21° shimol, 40° sharq. Ekvator tabiiy chiziq: Yer shu yerda eng semiz. Boshlang'ich meridian esa <b>kelishuv</b>, 1884-yilda konferensiyada ovoz bilan Londonning Grinvichidan o'tkazilgan.</p>
  <p>Tajribada chiziqlarni surib, shaharlarni toping. O'yin ham bor.</p>`},
 {lbl:KI, h:"Yigirma ming funtlik soat", html:`
  <p>Kenglikni topish oson: Qutb yulduzi ufqdan qancha baland bo'lsa, kengligingiz shuncha (${AS(6,"6-dars")}). Uzunlik esa <b>ming yillik bosh og'riq</b> edi. Yer aylanadi: 15 daraja — bir soat. Demak, uyingizda soat necha ekanini bilsangiz, bo'ldi. Lekin chayqalgan kemada qaysi soat to'g'ri yuradi?</p>
  <p>1707-yilda ingliz floti qayerdaligini bilmay, qoyaga urildi: to'rt kema, ming besh yuzga yaqin odam. Hukumat 20 ming funt mukofot e'lon qildi. Olimlar osmondan javob izladi. Uni esa o'qimagan <b>duradgor Jon Harrison</b> topdi: qirq yildan ortiq mehnat qilib, dengizda ham adashmaydigan soat yasadi. 1761-yilgi sinovda soat 81 kunda atigi <b>besh soniya</b> orqada qoldi.</p>
  <p>Mukofotning to'lig'ini unga uzoq vaqt berishmadi: «Oddiy duradgor yecha olmaydi».</p>`},
 {lbl:CH, h:"Mashriqlar va mag'riblar", html:`
  ${AR("فَلَا أُقْسِمُ بِرَبِّ الْمَشَارِقِ وَالْمَغَارِبِ إِنَّا لَقَادِرُونَ")}
  <p><b>Ma'nosi:</b> Mashriqlar va mag'riblarning Robbi bilan qasamki, Biz, albatta, qodirmiz. <span class="src">— Ma'orij, 40</span></p>
  <p>Nega ko'plikda: <b>mashriqlar</b>? Mufassirlar aytadi: Quyosh yil bo'yi har kuni boshqa nuqtadan chiqadi. Globusga qaragan odam yana birini qo'shadi: shu daqiqada bir joyda tong otyapti, bir joyda kun botyapti. Kunchiqar bitta emas, u Yer bo'ylab <b>to'xtovsiz yuradi</b>.</p>
  <p>Uzunlik darajasini odam ovoz bilan kelishib qo'ydi. Kunchiqarning yo'lini esa hech bir konferensiya belgilamagan.</p>`},
 {lbl:D, h:"Dengizdan eng uzoq xalq", deep:true, html:`
  <p>O'zbekiston 37° va 46° shimoliy kenglik orasida: Italiya, Ispaniya va Nyu-York bilan <b>bir qatorda</b>. Unda nega bizda qish qattiqroq? Chunki okean uzoq (25-dars). Dunyoda dengizga chiqish uchun kamida <b>ikki davlatdan</b> o'tishi kerak bo'lgan bor-yo'g'i ikki mamlakat bor: Lixtenshteyn va O'zbekiston.</p>
  <p>Beruniy keyinchalik «Shaharlar orasidagi masofani aniqlash» kitobini yozdi. Asosiy maqsadlaridan biri G'aznadan <b>qiblani</b> topish edi. U qochqinlikda, kitoblari yo'q paytda ham o'lchashdan to'xtamagan: doskaga burchak o'lchagich chizib olgan.</p>
  <p>Telefoningiz xaritasida bir nuqtani bosib turing: <b>41.3111, 69.2797</b> ga o'xshash ikki son chiqadi. Verguldan keyingi to'rtinchi raqam — o'n metr. Qutqaruvchiga manzil aytolmasangiz, shu ikki sonni ayting.</p>
  <p class="note"><b>Foydali:</b> tog'ga yoki cho'lga chiqishdan oldin yaqinlaringizga koordinatani yuborishni o'rganib qo'ying. 112 ga qo'ng'iroqda u hayotni saqlaydi.</p>`},
 {lbl:X, h:"Manzilingiz ma'lum", html:`
  <p>Duradgor ham, qochqin olim ham bitta savolga umr berdi: <b>men qayerdaman?</b> Savol faqat dengizchiniki emas. Unga javob topish uchun ikki narsa kerak: o'zgarmaydigan nuqta va to'g'ri soat.</p>
  <p>Musulmonda ikkalasi ham bor: <b>qibla va namoz vaqti</b>. Dunyoning qayerida bo'lmasin, kuniga besh marta u o'z o'rnini qayta topadi.</p>
  ${NM(3)}
  <p>Ertaga tongda Quyosh qaysi uy yoki daraxt ortidan chiqqanini belgilab qo'ying. Bir oydan keyin yana qarang.</p>`}
 ],
 quiz:[
  {q:"Beruniy va Abul Vafo shaharlar orasidagi masofani nima yordamida topgan?", o:["Karvon","Oy tutilishini bir vaqtda kuzatib","Kompas","Kema"], a:1},
  {q:"Bir daraja kenglik taxminan qancha?", o:["1 km","111 km","1000 km","15 km"], a:1},
  {q:"Yer bir soatda necha daraja aylanadi?", o:["1","15","90","360"], a:1},
  {q:"Dengizda uzunlikni aniqlaydigan soatni kim yasagan?", o:["Nyuton","Duradgor Jon Harrison","Merkator","Kolumb"], a:1},
  {q:"Dengizga chiqish uchun ikki davlatdan o'tishi kerak bo'lgan mamlakatlar?", o:["O'zbekiston va Lixtenshteyn","Mo'g'uliston va Chexiya","Afg'oniston va Nepal","Qozog'iston va Chad"], a:0}],
 think:"Adashganingizda qaytadigan «o'zgarmas nuqtangiz» nima?"
};
E[3]={ sim:{after:1,id:'gCoord'}, share:{quote:"Kunchiqar bitta emas, u Yer bo'ylab to'xtovsiz yuradi.", ar:"فَلَا أُقْسِمُ بِرَبِّ الْمَشَارِقِ وَالْمَغَارِبِ", mean:"«Mashriqlar va mag'riblarning Robbi bilan qasam» — Ma'orij, 40"} };

// ================= 4-dars =================
L[4]={ title:"Tog' va vodiy: balandlik xaritasi", parts:[
 {lbl:B1, h:"Bormagan tog'ini o'lchagan odam", html:`
  <p>1852-yil, Hindiston. Rivoyat qilishlaricha, bengaliyalik hisobchi <b>Radhanat Sikdar</b> boshlig'ining xonasiga kirib: «Janob, men dunyoning eng baland tog'ini topdim», deydi. U tog'ga chiqmagan, hatto yaqiniga ham bormagan. Qo'lida yuzlab kilometr naridan o'lchangan <b>burchaklar</b> va qog'oz bor edi, xolos.</p>
  <p>Hisobi 8840 metr chiqdi. Bugungi yo'ldoshlar bilan o'lchangani — <b>8849</b>. To'qqiz metr farq! Tog'ga esa u emas, inglizlarning sobiq boshlig'i Everest nomi qo'yildi. Mahalliy xalq uni asrlar davomida <b>Chomolungma</b> deb kelgan.</p>`},
 {lbl:KI, h:"Tog'ni qog'ozga tushirish", html:`
  <p>Yassi qog'ozda balandlikni qanday ko'rsatasiz? Tasavvur qiling, tog'ni sekin suv bosyapti. Suv har 100 metr ko'tarilganda, qirg'oq chizig'ini chizib boring. Tepadan qarasangiz, ichma-ich halqalar chiqadi. Bular — <b>gorizontallar</b>.</p>
  <p>O'qish oson: chiziqlar <b>zich</b> bo'lsa — tik yonbag'ir, <b>siyrak</b> bo'lsa — yotiq. Yo'l tanlaganda, tajribali sayyoh avval shu chiziqlarga qaraydi. To'g'ri yo'l emas, <b>siyrak chiziqli</b> yo'l tezroq olib boradi.</p>
  <p>Tajribada yerni suv bostirib, gorizontallar qanday tug'ilishini ko'ring.</p>`},
 {lbl:KI, h:"Yerning past-balandi", html:`
  <p>Quruqlik Yer yuzining atigi <b>29 foizi</b>. Uning o'rtacha balandligi 800 metr, okeanning o'rtacha chuqurligi esa 3700. Hamma tog'ni okeanga ag'darib, tekislasak, butun Yerni ikki yarim kilometrcha <b>suv</b> bosardi. Quruqlik borligi — o'z-o'zidan tushunarli narsa emas.</p>
  <ul><li>Eng baland: Chomolungma, <b>8849 m</b>.</li><li>Eng chuqur: Mariana cho'kmasi, 10 900 metrdan ortiq. Chomolungmani solsangiz, ustida yana <b>ikki kilometr</b> suv qoladi.</li><li>Quruqlikdagi eng past joy: O'lik dengiz qirg'og'i, dengiz sathidan 430 metrdan ortiq past.</li></ul>
  <p>Bizda: eng past joy Mingbuloq cho'kmasi, dengizdan 12 metr past. Eng balandi haqida darsliklar hali Hazrati Sultonni (4643 m) yozadi. 2023-yilda esa alpinistlar o'lchab, uning yonidagi <b>Alpomish</b> cho'qqisi balandroq ekanini aniqladi: <b>4668 metr</b>.</p>`},
 {lbl:CH, h:"Qanday o'rnatilganiga qaramaysizmi?", html:`
  ${AR("أَفَلَا يَنظُرُونَ إِلَى الْإِبِلِ كَيْفَ خُلِقَتْ ۝ وَإِلَى السَّمَاءِ كَيْفَ رُفِعَتْ ۝ وَإِلَى الْجِبَالِ كَيْفَ نُصِبَتْ")}
  <p><b>Ma'nosi:</b> Ular tuyaga qaramaydilarmi, qanday yaratilgan? Osmonga — qanday ko'tarilgan? Tog'larga — qanday o'rnatilgan? <span class="src">— G'oshiya, 17–19</span></p>
  <p>Cho'lda tuya ustida ketayotgan odamni tasavvur qiling: yaqinida tuyasi, tepasida osmon, oldida tog', ostida yer. Oyat uning <b>ko'zi yuradigan tartibda</b> kelgan. Savol «tog' qancha?» emas, <b>«qanday?»</b>.</p>
  <p>«Qanday»ga geologiya javob beradi va biz uni keyingi bo'limda o'qiymiz. Ammo tog' oldida turgan odam negadir ovozini pasaytiradi. Metr bilan o'lchanmaydigan bu <b>kichrayish hissi</b> ham tog'ning bir vazifasi bo'lsa kerak.</p>`},
 {lbl:D, h:"Eng baland qaysi?", deep:true, html:`
  <p>Savol ayyor. Dengiz sathidan — Chomolungma. Tagidan uchigacha — Gavayidagi <b>Mauna-Kea</b>: 10 kilometrdan ortiq, lekin yarmidan ko'pi suv ostida. Yer markazidan eng uzoq nuqta esa Ekvadordagi <b>Chimboraso</b>: Yer ekvatorda qappaygani uchun u Chomolungmadan ikki kilometr «balandroq». Javob <b>qayerdan o'lchashingizga</b> bog'liq.</p>
  <p>«Dengiz sathi»ning o'zi ham silliq emas. Tortishish joyiga qarab farq qilgani uchun okean yuzasida yuz metrlik «tepalik va chuqurlar» bor. Kema uni sezmaydi.</p>
  <p>Balandlashgan sari havo siyraklashadi: har kilometrda taxminan <b>6,5 daraja</b> sovuq. 8000 metrdan yuqorisi «o'lim zonasi»: tana u yerda tiklanmaydi, faqat sarflanadi.</p>
  <p class="note"><b>Tog'da:</b> 2500 metrdan yuqorida bosh og'rig'i, ko'ngil aynishi — balandlik kasalligi belgisi bo'lishi mumkin. Ko'tarilishni to'xtating. Kuchaysa, nafas qissa yoki es-hush chalkashsa, darrov <b>pastga tushing</b> va yordam chaqiring.</p>`},
 {lbl:X, h:"Tepada takbir, pastda tasbeh", html:`
  <p>Sahoba Jobir (roziyallohu anhu) Payg'ambarimiz (sollallohu alayhi vasallam) bilan safarlarini eslab, aytadi:</p>
  ${AR("كُنَّا إِذَا صَعِدْنَا كَبَّرْنَا، وَإِذَا نَزَلْنَا سَبَّحْنَا")}
  <p><b>Ma'nosi:</b> Tepaga ko'tarilsak, takbir aytardik, pastga tushsak, tasbeh aytardik. <span class="src">— Buxoriy, 2993</span></p>
  <p>Ulamolar hikmatini shunday aytgan: balandga chiqqan ko'ngil o'zini katta ko'radi, shunda <b>Allohu akbar</b>. Pastga tushganda, pastlikdan pok Zotni eslaydi: <b>Subhanalloh</b>. Sajda ham eng past nuqta va u yerda aynan shu ismni aytamiz:</p>
  ${AR("سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى")}
  <p><b>Ma'nosi:</b> Eng oliy Robbingning ismini poklab yod et. <span class="src">— A'lo, 1</span></p>
  ${NM(4)}
  <p>Bugun zinadan chiqayotganda takbir, tushayotganda tasbeh aytib ko'ring. Hayotingiz ko'tarilish-tushishlarida ham.</p>`}
 ],
 quiz:[
  {q:"Xaritada gorizontallar zich bo'lsa, bu nima?", o:["Ko'l","Tik yonbag'ir","Tekislik","Shahar"], a:1},
  {q:"Radhanat Sikdar tog' balandligini qanday topgan?", o:["Chiqib","Uzoqdan o'lchangan burchaklardan hisoblab","Samolyotda","Taxmin qilib"], a:1},
  {q:"Quruqlik Yer yuzining necha foizi?", o:["10","29","50","71"], a:1},
  {q:"2023-yilgi o'lchovga ko'ra, O'zbekistonning eng baland cho'qqisi?", o:["Chimyon","Alpomish, 4668 m","Hazrati Sulton","Mingbuloq"], a:1},
  {q:"Sahobalar tepaga chiqqanda nima aytishgan?", o:["Tasbeh","Takbir","Salom","Hech narsa"], a:1}],
 think:"Hozir hayotingizning ko'tarilishidamisiz yoki tushishidami? Shunga mos zikringiz qaysi?"
};
E[4]={ sim:{after:1,id:'gRelief'}, share:{quote:"To'g'ri yo'l emas, siyrak chiziqli yo'l tezroq olib boradi.", ar:"كُنَّا إِذَا صَعِدْنَا كَبَّرْنَا، وَإِذَا نَزَلْنَا سَبَّحْنَا", mean:"«Tepaga ko'tarilsak, takbir, pastga tushsak, tasbeh aytardik» — Buxoriy, 2993"} };

// ================= 5-dars =================
L[5]={ title:"Oyog'imiz ostida nima bor?", parts:[
 {lbl:B1, h:"Yigirma yil qazilgan quduq", html:`
  <p>1970-yil, Rossiyaning Kola yarimoroli, Norvegiya chegarasi yaqini. Sovet olimlari Yerga eng chuqur quduqni qazishni boshladi. Neft uchun emas: <b>bilish uchun</b>. Teshikning eni likopchadek, atigi 23 santimetr. Yigirma yilga yaqin mehnatdan keyin 12 262 metrga yetdi va to'xtadi: tubida 100 daraja kutilgan edi, <b>180</b> chiqdi. Tosh plastilindek yumshab, burg'uni qisib qo'ydi.</p>
  <p>Bugun u zanglagan qopqoq bilan yopilgan, ustiga oyoq qo'ysangiz, bemalol yopiladi. Yer markazigacha bo'lgan yo'lning qancha qismini o'tishdi? <b>0,2 foizini</b>. Yer olma bo'lsa, po'stini ham teshmadik.</p>`},
 {lbl:KI, h:"Tarvuzni so'ymasdan bilish", html:`
  <p>Bozorda tarvuzni qanday tanlaysiz? <b>Chertib</b>, ovozini eshitasiz. Olimlar ham shunday qildi. Yerni kim chertadi? <b>Zilzila.</b> Uning to'lqini butun sayyora ichidan o'tib, narigi tomondan chiqadi. Qattiq joyda tezlashadi, yumshoqda sekinlashadi, suyuqlikdan bir turi umuman <b>o'tmaydi</b>.</p>
  <p>1936-yilda daniyalik <b>Inge Lemann</b> yozuvlarda bo'lmasligi kerak bo'lgan zaif to'lqinlarni ko'rdi. U ma'lumotni qutilardagi kartochkalarga yozib, qo'lda solishtirardi. Xulosa: suyuq yadro ichida yana bitta <b>qattiq sharcha</b> bor. Hech kim bormagan joydagi sharni qog'ozdan topdi. U 104 yil yashadi.</p>`},
 {lbl:KI, h:"Pastga tushamiz", html:`
  <ul><li><b>Po'stloq</b> — quruqlikda 30–70 kilometr, okean ostida 7. Butun hayot shuning ustida.</li>
  <li><b>Mantiya</b> — 2900 kilometrgacha. Ko'pchilik uni lava dengizi deb o'ylaydi. Yo'q, u <b>qattiq tosh</b>, faqat juda sekin, tirnoq o'sishidek oqadi.</li>
  <li><b>Tashqi yadro</b> — suyuq temir. Aylanib, Yerning magnit qalqonini yaratadi (${FZ(23,"fizika, 23")}).</li>
  <li><b>Ichki yadro</b> — Oydan sal kichikroq qattiq temir shar. Harorati Quyosh yuzasidek, <b>5000 darajadan ortiq</b>. Nega erimaydi? Bosim: 3,6 million atmosfera uni qisib turadi.</li></ul>
  <p>Shaxtada har kilometrda 25–30 daraja issiq. Issiqning yarmiga yaqini tosh ichidagi uran va toriyning parchalanishidan, qolgani Yer tug'ilganidan qolgan. Tajribada markazga tushing.</p>`},
 {lbl:CH, h:"Tuproq ostidagi", html:`
  ${AR("لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ وَمَا بَيْنَهُمَا وَمَا تَحْتَ الثَّرَىٰ")}
  <p><b>Ma'nosi:</b> Osmonlardagi, yerdagi, ikkisi orasidagi va nam tuproq ostidagi narsalar Unikidir. <span class="src">— Toha, 6</span></p>
  <p>«Saro» — nam tuproq. Quduq qazigan odam biladi: quruq tuproq ostidan nami chiqadi, ko'pchilik uchun «past» degan narsa shu yerda tugaydi. Oyat esa <b>undan ham pastini</b> eslatadi va izohini bermaydi.</p>
  <p>Biz 13 milliard yorug'lik yili naridagi galaktikani ko'ramiz-u, oyog'imiz ostidagi 13 kilometrga yetolmaymiz. Eng yaqin narsa eng noma'lum bo'lib chiqdi. <b>O'z ichimiz</b> ham shunday emasmi?</p>`},
 {lbl:D, h:"Yadro bilan bog'liq bahslar", deep:true, html:`
  <p>Yangiliklarda ba'zan «Yer yadrosi to'xtadi!» deb yozishadi. Aslida gap ichki sharning yuzaga nisbatan <b>sal tez yoki sal sekin</b> aylanishi haqida. 2010-yillarda u sekinlashgani ko'rilgan, sababi va davriyligi hali bahsda. Hayotimizga xavfi yo'q.</p>
  <p>Mantiyadan bizga <b>olmos</b> xabar olib keladi: u 150 kilometrdan chuqurda tug'iladi va qadimgi vulqonlar bilan otilib chiqadi. 2014-yilda bir olmos ichida suv saqlagan mineral topildi: mantiya toshlari ichida <b>okeanlarcha suv</b> qamalgan bo'lishi mumkin. Ko'l bo'lib emas, tosh tarkibida.</p>
  <p>Eng chuqur shaxta — Janubiy Afrikadagi oltin koni, to'rt kilometrga yaqin. Devorlari 60 darajadan issiq, ichkariga muz haydashadi. Odam <b>oltin uchun</b> shu yergacha tushgan.</p>
  <p>Yer ichining issig'i foydali ham: Islandiyada uylarning ko'pi shu bilan isitiladi.</p>`},
 {lbl:X, h:"Xantal donasi", html:`
  <p>Luqmoni Hakim o'g'liga nasihat qilib, eng yashirin joyni o'ylab topadi. Qoya ichi! Bugungi geolog ham bundan yashirinroq joyni topolmaydi:</p>
  ${AR("يَا بُنَيَّ إِنَّهَا إِن تَكُ مِثْقَالَ حَبَّةٍ مِّنْ خَرْدَلٍ فَتَكُن فِي صَخْرَةٍ أَوْ فِي السَّمَاوَاتِ أَوْ فِي الْأَرْضِ يَأْتِ بِهَا اللَّهُ ۚ إِنَّ اللَّهَ لَطِيفٌ خَبِيرٌ")}
  <p><b>Ma'nosi:</b> Ey o'g'ilcham! U (qilgan ishing) xantal donasi og'irligida bo'lib, qoya ichida yoki osmonlarda yoki yer ostida bo'lsa ham, Alloh uni keltiradi. Albatta, Alloh nozik bilguvchi va xabardordir. <span class="src">— Luqmon, 16</span></p>
  ${NM(5)}
  <p>Bugun hech kim bilmaydigan bitta yaxshilik qiling va <b>hech kimga aytmang</b>. Uni qoya ichiga qo'ying.</p>`}
 ],
 quiz:[
  {q:"Eng chuqur quduq (Kola) necha kilometr?", o:["2","12","120","1200"], a:1},
  {q:"Olimlar Yer ichini asosan qanday biladi?", o:["Qazib","Zilzila to'lqinlaridan","Kamera tushirib","Taxmin qilib"], a:1},
  {q:"Mantiya qanday holatda?", o:["Suyuq lava dengizi","Juda sekin oqadigan qattiq tosh","Gaz","Bo'shliq"], a:1},
  {q:"Ichki yadroni kim aniqlagan?", o:["Inge Lemann","Beruniy","Jyul Vern","Vegener"], a:0},
  {q:"Issiq bo'lsa ham, ichki yadro nega qattiq?", o:["Muzlagan","Ulkan bosim qisib turadi","Olmosdan","Suv sovutadi"], a:1}],
 think:"Ichingizning qaysi qatlamiga hali tushib ko'rmagansiz?"
};
E[5]={ sim:{after:2,id:'gDeep'}, share:{quote:"Eng yaqin narsa eng noma'lum bo'lib chiqdi. O'z ichimiz ham shunday emasmi?", ar:"إِنَّ اللَّهَ لَطِيفٌ خَبِيرٌ", mean:"«Albatta, Alloh nozik bilguvchi va xabardordir» — Luqmon, 16"} };

// ================= 6-dars =================
L[6]={ title:"Suzuvchi qit'alar", parts:[
 {lbl:B1, h:"Yirtilgan gazeta", html:`
  <p>1910-yil. Ob-havo olimi <b>Alfred Vegener</b> yangi atlasni varaqlab, bir narsadan ko'zini uzolmay qoldi: Braziliyaning sharqiy qirg'og'i Afrikaning g'arbiy qirg'og'iga <b>yirtilgan qog'ozdek</b> mos tushardi. Qidira boshladi: ikki qit'ada bir xil qoyalar, bir xil qadimiy sudralib yuruvchi suyaklari. U okeanni suzib o'ta olmasdi-ku!</p>
  <p>1912-yilda u e'lon qildi: qit'alar bir paytlar <b>bitta</b> bo'lgan, keyin suzib ketgan. Geologlar masxara qildi: «Ob-havochi, o'z ishingni qil!» U bir savolga javob topolmasdi: qit'ani nima suradi? 1930-yilda Grenlandiya muzida, do'stlariga oziq-ovqat yetkazib qaytayotib, halok bo'ldi. Ellik yoshda.</p>`},
 {lbl:KI, h:"Qizlar gapi", html:`
  <p>1952-yil. Amerikalik xaritachi <b>Mari Tarp</b> kema olib kelgan minglab chuqurlik raqamini qog'ozga tushirardi. Ayol bo'lgani uchun uning o'zini kemaga qo'yishmagan. Atlantika okeani o'rtasidan ulkan tog' tizmasi chiqdi, uning ustida esa uzun <b>yoriq</b>. «Yer shu yerda ajralyapti!» dedi u. Hamkasbi: «Qizlar gapi», deb qo'l siltadi. Bir yildan keyin zilzilalar xaritasini ustiga qo'yishsa — aynan <b>o'sha yoriq</b> bo'ylab tizilgan ekan.</p>
  <p>Vegener haq edi. Yer po'stlog'i yaxlit emas: o'n beshtacha katta <b>plita</b>. Ostidagi mantiya sekin oqadi, plitalar esa ustida yuradi. Tezligi yiliga 2–10 santimetr, <b>tirnog'ingiz o'sishidek</b>. Tajribada vaqtni 240 million yil orqaga suring.</p>`},
 {lbl:KI, h:"Uch xil uchrashuv", html:`
  <ul><li><b>Ajralish.</b> Yoriqdan yangi tosh chiqadi: Atlantika har yili 2–3 santimetr kengayadi. Kolumb zamonidan beri o'n metrdan ortiq.</li>
  <li><b>To'qnashuv.</b> Hindiston 50 million yil avval Osiyoga urildi va hali itaryapti. Himolay, Pomir va <b>Tyanshan</b> — shu zarbaning ajinlari. Bizning zilzilalarimiz ham (9-dars).</li>
  <li><b>Ishqalanib o'tish.</b> Ikki plita yonma-yon siljiydi: Kaliforniya va Turkiyadagi yoriqlar.</li></ul>
  <p>Qit'alar bir marta emas, bir necha marta yig'ilib, ajralgan. Oxirgisining nomi — <b>Pangeya</b>, «butun yer». Taxminlarga ko'ra, yana 200–250 million yildan keyin ular qaytadan birlashadi.</p>`},
 {lbl:CH, h:"Qotib turibdi deb o'ylaysan", html:`
  ${AR("وَتَرَى الْجِبَالَ تَحْسَبُهَا جَامِدَةً وَهِيَ تَمُرُّ مَرَّ السَّحَابِ ۚ صُنْعَ اللَّهِ الَّذِي أَتْقَنَ كُلَّ شَيْءٍ")}
  <p><b>Ma'nosi:</b> Tog'larni ko'rib, qotib turibdi deb o'ylaysan. Holbuki ular bulut o'tgandek o'tadi. Bu har narsani mukammal qilgan Allohning san'atidir. <span class="src">— Naml, 88</span></p>
  <p>Ko'pchilik bu oyatni qit'alar suzishiga dalil qiladi. Rostini aytaylik: oldingi oyat sur chalinishi haqida va <b>mufassirlarning ko'pi</b> buni Qiyomat manzarasi deb tushungan. Dunyodagi harakat deb izohlagan zamonaviy olimlar ham bor. Ikkisi bir-birini inkor qilmaydi, lekin ehtimolni <b>isbot</b> deb atamaymiz.</p>
  <p>Baribir oyatdagi bitta so'z har ikki holda ham bizga: <b>«deb o'ylaysan»</b>. Ko'zimiz qotgan degan narsa yurgan bo'lishi mumkin.</p>`},
 {lbl:D, h:"Toshga yozilgan kompas", deep:true, html:`
  <p>Yakuniy isbot magnitdan keldi. Lava sovuganda, ichidagi temir zarrachalar kompas mildek shimolga qarab <b>qotadi</b>. Yer magnit qutblari esa vaqti-vaqti bilan almashadi. Okean tubini o'lchashganda, yoriqning ikki tomonida <b>bir xil yo'l-yo'l naqsh</b> chiqdi, ko'zgudagidek. Ya'ni tub ikki tomonga teng surilgan. 1960-yillarda bahs tugadi.</p>
  <p>Bugun GPS bilan o'lchaymiz: Gavayi Yaponiyaga yiliga 6–8 santimetr yaqinlashyapti. Avstraliya shunchalik tez yuradiki, 2017-yilda mamlakat o'z xaritasini <b>1,8 metrga</b> surib, tuzatib qo'ydi.</p>
  <p>Plitalarni nima yurgizishi haqida bahs butunlay tugamagan: asosiy kuch chekkasi og'irlashib, mantiyaga <b>cho'kayotgan</b> qismning tortishi deb hisoblanadi.</p>
  <p>Venerada ham, Marsda ham bunday plitalar topilmagan. Ular esa uglerodni aylantirib, iqlimimizni saqlab turadi. Zilzila — <b>tirik sayyora</b>ning narxi.</p>`},
 {lbl:X, h:"Bir yilda ikki santimetr", html:`
  <p>Yiliga ikki santimetr Himolayni ko'tardi. Vegener natijani ko'rmadi, Tarp yillab kutdi. Biz esa bir haftada natija chiqmasa, tashlab qo'yamiz.</p>
  ${AR("فَعَّالٌ لِّمَا يُرِيدُ")}
  <p><b>Ma'nosi:</b> U istagan narsasini, albatta, qiluvchidir. <span class="src">— Buruj, 16</span></p>
  ${NM(6)}
  <p>Bitta kichik ishni tanlang: kuniga bir oyat, o'n so'z, o'n daqiqa piyoda. U <b>qotib turgandek</b> ko'rinadi. Bir yildan keyin tog'ga qarang.</p>`}
 ],
 quiz:[
  {q:"Vegenerni nima o'ylantirgan?", o:["Ikki qit'a qirg'og'ining mos kelishi","Bulutlar shakli","Kemalar tezligi","Oy fazalari"], a:0},
  {q:"Okean o'rtasidagi yoriqni xaritada kim payqagan?", o:["Mari Tarp","Kolumb","Harrison","Al-Idrisiy"], a:0},
  {q:"Plitalar qanday tezlikda yuradi?", o:["Soatiga 1 km","Yiliga bir necha santimetr","Kuniga 1 metr","Yurmaydi"], a:1},
  {q:"Tyanshan va Himolay nima natijasida ko'tarilgan?", o:["Hindistonning Osiyoga urilishi","Shamol","Meteorit","Daryo"], a:0},
  {q:"Naml 88 ni mufassirlarning ko'pi nima haqida deb tushungan?", o:["Bulut turlari","Qiyomat manzarasi","Kema yo'li","Tog' koni"], a:1}],
 think:"Hayotingizda «qotib qolgan» deb o'ylaganingiz, aslida esa sekin yurayotgan nima bor?"
};
E[6]={ sim:{after:1,id:'gDrift'}, share:{quote:"Yiliga ikki santimetr Himolayni ko'tardi.", ar:"وَتَرَى الْجِبَالَ تَحْسَبُهَا جَامِدَةً وَهِيَ تَمُرُّ مَرَّ السَّحَابِ", mean:"«Tog'larni qotib turibdi deb o'ylaysan, holbuki ular bulut o'tgandek o'tadi» — Naml, 88"} };

// ================= 7-dars =================
L[7]={ title:"Soat mintaqalari", parts:[
 {lbl:B1, h:"Yo'qolgan kun", html:`
  <p>1522-yil iyuli. Magellan ekspeditsiyasidan qolgan bitta kema uch yildan keyin Yerni aylanib qaytyapti. O'n sakkizta horg'in odam orolga suv so'rab tushdi va hayratda qoldi: orolda <b>payshanba</b>, kema kundaligida esa <b>chorshanba</b>. Kundalik har kuni to'ldirilgan, birorta kun tashlab ketilmagan. Bir kun qayoqqa g'oyib bo'ldi?</p>
  <p>Bu jumboqni ikki asr oldin Suriyada olim va hokim <b>Abul Fido</b> yechib qo'ygan edi. U yozadi: uch kishi bir joydan yo'lga chiqsin. Biri g'arbga, biri sharqqa ketib, Yerni aylanib qaytsin, uchinchisi kutib tursin. G'arbga ketgani bir kun <b>kam</b>, sharqqa ketgani bir kun <b>ortiq</b> sanagan bo'ladi.</p>`},
 {lbl:KI, h:"Har shaharda o'z peshini", html:`
  <p>Yer 24 soatda 360 daraja aylanadi: <b>har 15 darajaga bir soat</b>. Quyosh Toshkentda tikka turganda, Nukusda hali 40 daqiqacha erta, Buxoroda 20 daqiqacha. Qadimda har shahar o'z peshini bilan yashagan va hech kimga xalaqit bermagan.</p>
  <p>Keyin <b>poyezd</b> keldi. Har bekatda boshqa soat, jadval chalkash, to'qnashuvlar. 1876-yilda muhandis <b>Sendford Fleming</b> jadvaldagi bitta xato tufayli poyezdga kechikib, tunni bekatda o'tkazdi va o'ylay boshladi: Yerni 24 bo'lakka bo'lsak-chi? 1884-yilda dunyo shunga kelishdi.</p>
  <p>Tajribada vaqtni yurgizib, tun soyasi Yer ustidan qanday suzishini ko'ring.</p>`},
 {lbl:KI, h:"Chiziqni kim chizadi?", html:`
  <p>Mintaqalar tekis emas, chunki ularni tabiat emas, <b>davlatlar</b> chizadi. Xitoy besh mintaqaga cho'zilgan, lekin butun mamlakat bitta soatda yashaydi: g'arbiy chekkada Quyosh qishda soat o'nda chiqadi. Nepal qo'shnisidan 15 daqiqa farq qiladi. O'zbekistonning hammasi bitta vaqtda: <b>UTC+5</b>. Shuning uchun Xivada Quyosh Andijondagidan bir soatdan ko'proq kech botadi.</p>
  <p>Tinch okeanda <b>sana chizig'i</b> bor. Undan g'arbga o'tsangiz, bir kun oldinga sakraysiz, sharqqa o'tsangiz, kechaga qaytasiz. Chiziqning ikki tomonidagi ikki orolcha orasi to'rt kilometr: birida bugun, birida kecha.</p>`},
 {lbl:CH, h:"Tinimsiz quvish", html:`
  ${AR("يُغْشِي اللَّيْلَ النَّهَارَ يَطْلُبُهُ حَثِيثًا")}
  <p><b>Ma'nosi:</b> U kechani kunduzga yopadi. U esa uni shoshilib quvib boradi. <span class="src">— A'rof, 54</span></p>
  <p>Yer yuzida turgan odam uchun kecha «keladi» va «ketadi». Kosmosdan qaragan ko'z esa <b>quvish</b>ni ko'radi: soya nurning ortidan soatiga ming olti yuz kilometr tezlikda yuguradi va hech qachon yetmaydi.</p>
  <p>Soat mintaqasi — bizning kelishuvimiz. Namoz esa unga qaramaydi: u <b>Quyoshning o'ziga</b> bog'langan. Shu sababli bir shaharda ikki kishining soati farq qilsa ham, shomi bitta.</p>`},
 {lbl:D, h:"To'xtamaydigan azon", deep:true, html:`
  <p>Bomdod soyasi Yer bo'ylab yuradi. Indoneziyada azon tugar-tugamas, Malayziyada boshlanadi, keyin Bangladesh, Hindiston, Pokiston, <b>Toshkent</b>, Eron, Makka, Qohira, Marokash... U yerda bomdod aytilganda, Indoneziyada allaqachon peshinga yaqin. Demak, Yer yuzida deyarli <b>har daqiqada</b> qayerdadir azon aytilyapti.</p>
  <p>Uzoq parvozda tana adashadi: ichki soat eski shaharda qolgan. Har bir mintaqaga ko'nikish uchun taxminan <b>bir kun</b> kerak. Sharqqa uchish og'irroq, chunki kun qisqaradi.</p>
  <p class="note"><b>Uzoq safarda:</b> yangi joyning kunduzgi nuriga chiqing, kechqurun yorug' ekrandan qoching. Doimiy dori ichsangiz (masalan, insulin), vaqtini qanday surishni safardan <b>oldin</b> shifokoringiz bilan kelishing.</p>
  <p>Kosmik stansiyada kuniga 16 marta tong otadi. Ular kelishib olgan: Grinvich vaqti. Qutbda esa hamma meridian bitta nuqtada, istagan soatingizni tanlaysiz.</p>`},
 {lbl:X, h:"Zamonni so'kmang", html:`
  <p>«Zamon yomon bo'lib ketdi», deymiz. Payg'ambarimiz (sollallohu alayhi vasallam) Allohdan rivoyat qilib, shunday deganlar: odam bolasi zamonni so'kib, Menga ozor beradi, zamonni (yurgizuvchi) Menman:</p>
  ${AR("أُقَلِّبُ اللَّيْلَ وَالنَّهَارَ")}
  <p><b>Ma'nosi:</b> Kecha va kunduzni Men aylantiraman. <span class="src">— Muslim, 2246</span></p>
  ${NM(7)}
  <p>Birinchi bo'lim tugadi. Bugun kechqurun Quyosh botayotganda o'ylang: sizda botayotgan shu Quyosh ayni daqiqada kimningdir derazasiga <b>birinchi nur</b> bo'lib tushyapti.</p>`}
 ],
 quiz:[
  {q:"Yer 15 darajaga aylanishi uchun qancha vaqt ketadi?", o:["1 daqiqa","1 soat","1 kun","15 soat"], a:1},
  {q:"Yerni g'arbga qarab aylangan sayohatchi kunlarni qanday sanaydi?", o:["Bir kun kam","Bir kun ortiq","To'g'ri","Ikki kun ortiq"], a:0},
  {q:"Soat mintaqalarini joriy etishga nima majbur qilgan?", o:["Kemalar","Poyezdlar","Samolyot","Telefon"], a:1},
  {q:"Bu jumboqni Magellandan ikki asr oldin kim yechgan?", o:["Abul Fido","Merkator","Fleming","Harrison"], a:0},
  {q:"Xivada Quyosh nega Andijondagidan kech botadi?", o:["Issiq","G'arbroqda, soat esa bitta","Balandroq","Dengizga yaqin"], a:1}],
 think:"Ayni shu daqiqada dunyoning narigi tomonida kimdir nima qilayotgan bo'lsa kerak? Unga bir duo qiling."
};
E[7]={ sim:{after:1,id:'gTime'}, share:{quote:"Sizda botayotgan Quyosh ayni daqiqada kimningdir derazasiga birinchi nur bo'lib tushyapti.", ar:"يُغْشِي اللَّيْلَ النَّهَارَ يَطْلُبُهُ حَثِيثًا", mean:"«U kechani kunduzga yopadi, u esa uni shoshilib quvib boradi» — A'rof, 54"} };

Object.assign(GEO.KEY,{
 1:"Geografiya «qayerda va nega aynan o'sha yerda?» deb so'raydi va tosh, suv, havo, odamni bog'laydi.",
 2:"Yassi xarita albatta biror narsani buzadi; Merkatorda qutbga yaqin yerlar shishib ko'rinadi.",
 3:"Har nuqtaning manzili — kenglik va uzunlik; uzunlikni topish uchun aniq soat kerak: 15° = 1 soat.",
 4:"Gorizontallar zich joy — tik, siyrak joy — yotiq; O'zbekistonning eng baland nuqtasi 4668 metr.",
 5:"Yer ichini zilzila to'lqinlaridan bilamiz: po'stloq, qattiq mantiya, suyuq va qattiq temir yadro.",
 6:"Yer po'stlog'i plitalardan iborat, ular yiliga bir necha santimetr yurib, tog' ko'taradi, okean ochadi.",
 7:"Mintaqalar odamlar kelishuvi, kecha va kunduz esa Yer aylanishidan; g'arbga aylangan bir kun kam sanaydi."
});
GEO.SECSUM[0]="Birinchi bo'limda uyimizning rejasini chizdik. Ibn Battuta bilan yo'lga chiqdik, xaritaning halol yolg'onini ko'rdik, ikki son bilan istalgan nuqtani topdik. Gorizontallardan tog' yasadik, zilzila to'lqini bilan yadrogacha tushdik, 240 million yil orqaga qaytib, qit'alarni birlashtirdik va tun soyasi ortidan yugurdik. Al-Xoliq, Al-Muhit, mashriqlar Robbi, Al-A'lo, Al-Xabir, istaganini qiluvchi va kecha-kunduzni aylantiruvchi Zotga hamd. Endi oyog'imiz ostidagi tosh va olovga yaqinroq boramiz.";

Object.assign(GEO.PLUS,{
 1:{qiyos:`<p>Hovlingizdagi o'rikni olaylik. Nega aynan shu burchakda? Quyosh tushadi, ariq yaqin, shamol to'silgan. Geograf butun Yerga shu hovliga qaragandek qaraydi.</p><p><b>Qiyos qayerda tugaydi:</b> o'rikni siz ekkansiz. Daryo va tog'ning o'rnini odam tanlamagan.</p>`,
  masala:[
   {q:"110 000 km ni kuniga 35 km dan yursangiz, necha kun?", a:"≈ 3140 kun, 8,6 yil faqat yo'lda."},
   {q:"Ekvator 40 000 km. 110 000 km necha aylanish?", a:"2,75 marta."},
   {q:"Tanja–Toshkent samolyotda (900 km/soat) 6500 km. Necha soat?", a:"≈ 7 soat. Ibn Battutaga bir necha yil ketgan."}]},
 2:{qiyos:`<p>Koptokni qog'ozga o'rab ko'ring: qirralarida albatta burma hosil bo'ladi. Xaritachi bu burmani yo'q qilolmaydi, faqat <b>qayerga yashirishni</b> tanlaydi.</p><p><b>Qiyos qayerda tugaydi:</b> burma ko'zga tashlanadi. Xaritadagi buzilish esa jimgina turadi, aytmasa, bilmaysiz.</p>`,
  masala:[
   {q:"Afrika 30,4 mln km², Grenlandiya 2,17 mln km². Necha marta?", a:"14 marta."},
   {q:"Merkatorda 60° kenglikda uzunlik 2 marta cho'ziladi. Maydon-chi?", a:"2 × 2 = 4 marta."},
   {q:"Masshtab 1:1 000 000. Xaritada 3 sm. Haqiqatda?", a:"30 km."}]},
 3:{qiyos:`<p>Kinoteatrda joyingiz ikki son bilan topiladi: qator va o'rin. Yer ham ulkan zal: qatori — kenglik, o'rni — uzunlik.</p><p><b>Qiyos qayerda tugaydi:</b> zalda o'rinlar teng. Yerda esa uzunlik chiziqlari qutbga borib, bitta nuqtada tutashadi.</p>`,
  masala:[
   {q:"Toshkent 41,3°, Makka 21,4° kenglikda. Shimol–janub bo'yicha farqi necha km?", a:"19,9 × 111 ≈ 2200 km."},
   {q:"Uzunlik farqi 30°. Mahalliy vaqt farqi?", a:"2 soat."},
   {q:"Soat 1 daqiqaga adashsa, ekvatorda qancha xato?", a:"0,25° × 111 ≈ 28 km."}]},
 4:{qiyos:`<p>Piyolani teskari qo'yib, suvga asta botiring va har santimetrda chiziq torting. Tepadan qarasangiz — xaritadagi tepalik.</p><p><b>Qiyos qayerda tugaydi:</b> piyola silliq va simmetrik. Tog'da esa chiziqlar har jilg'ada ichkariga bukiladi.</p>`,
  masala:[
   {q:"Gorizontallar orasi 100 m, siz 6 chiziq kesib o'tdingiz. Qancha ko'tarildingiz?", a:"≈ 600 metr."},
   {q:"Toshkentda 30°. 3000 m balandlikdagi cho'qqida (6,5°/km, Toshkent 450 m)?", a:"30 − 2,55 × 6,5 ≈ 13°."},
   {q:"Mariana 10 900 m. Har 10 m da 1 atmosfera. Bosim?", a:"≈ 1090 atmosfera: tirnoq ustida bir tonna."}]},
 5:{qiyos:`<p>Tuxumni qaynatib, qoq o'rtasidan kesing: po'choq, oqi, sarig'i. Yer ham taxminan shunday, po'chog'i esa undan ham yupqa.</p><p><b>Qiyos qayerda tugaydi:</b> tuxum ichi tinch. Yer ichi esa milliardlab yildan beri aylanib, oqib turibdi.</p>`,
  masala:[
   {q:"Har km da 25° issiq. 4 km shaxtada (yuzada 20°)?", a:"≈ 120° chiqardi; amalda u yerda gradient kichik, 60–65°."},
   {q:"Yer radiusi 6371 km. Kola qudug'i necha foizi?", a:"12,3 ÷ 6371 ≈ 0,2%."},
   {q:"Markazgacha liftda 40 km/soat bilan?", a:"≈ 160 soat: olti kundan ortiq."}]},
 6:{qiyos:`<p>Qaynayotgan sut yuzidagi qaymoqqa qarang: bir joyda yirtiladi, bir joyda burishib qalinlashadi. Plitalar ham shunday.</p><p><b>Qiyos qayerda tugaydi:</b> sut suyuq va tez qaynaydi. Mantiya esa qattiq tosh, harakati million yillarda bilinadi.</p>`,
  masala:[
   {q:"Atlantika yiliga 2,5 sm kengayadi. 1492 dan beri?", a:"534 × 2,5 ≈ 13 metr."},
   {q:"Shu tezlikda 5000 km okean necha yilda ochiladi?", a:"200 million yil. Aynan shunday bo'lgan!"},
   {q:"Tog' yiliga 5 mm ko'tarilsa, 1 million yilda?", a:"5000 metr (yemirilish bo'lmasa)."}]},
 7:{qiyos:`<p>Aylanma karuselda o'tiribsiz, bir chekkada chiroq bor. Har aylanganda yuzingizga nur tushadi, yoningizdagiga sal keyinroq. Hech kimning «tongi» noto'g'ri emas.</p><p><b>Qiyos qayerda tugaydi:</b> karusel to'xtaydi. Yer esa to'xtamaydi.</p>`,
  masala:[
   {q:"Toshkentda (UTC+5) soat 20:00. Makkada (UTC+3)?", a:"18:00."},
   {q:"Andijon 72,3°, Xiva 60,4° sharq. Quyosh farqi?", a:"11,9 × 4 daqiqa ≈ 48 daqiqa. Kenglik va fasl ham qo'shilib, ba'zan bir soatga yaqinlashadi."},
   {q:"Ekvatorda soya tezligi: 40 075 km ÷ 24?", a:"≈ 1670 km/soat."}]}
});
Object.assign(BIB,{
  battuta:"Ibn Battuta, «Tuhfat an-nuzzor» (Sayohatnoma), 1355; R. Dunn, «The Adventures of Ibn Battuta», 1986.",
  beruniyH:"Abu Rayhon Beruniy, «Hindiston», 1030.",
  idrisiy:"Al-Idrisiy, «Nuzhat al-mushtoq», 1154; J. Harley, D. Woodward, «The History of Cartography», 2-jild, 1992.",
  xorazmiyS:"Al-Xorazmiy, «Kitob surat al-arz», 833.",
  qoshgariy:"Mahmud Qoshg'ariy, «Devonu lug'otit turk», 1070-yillar.",
  gaussM:"C. F. Gauss, egri yuzalar haqida, 1827; J. Snyder, «Flattening the Earth», 1993.",
  sobelL:"D. Sobel, «Longitude», 1995.",
  everestH:"Xitoy va Nepal, Chomolungma balandligi: 8848,86 m, 2020; J. Keay, «The Great Arc», 2000.",
  alpomish:"American Alpine Club, Alpomish cho'qqisi: 4668 m, 2023; O'zA xabari, 2024.",
  kolaQ:"Kola o'ta chuqur qudug'i natijalari, 1984–1990.",
  lemann:"I. Lehmann, «P'», 1936.",
  vegener:"A. Wegener, «Die Entstehung der Kontinente und Ozeane», 1915.",
  tarp:"M. Tharp, B. Heezen, okean tubi xaritasi; H. Felt, «Soundings», 2012.",
  muller19:"R. D. Müller va boshqalar, 250 million yillik plitalar modeli, Tectonics, 2019 (CC BY 4.0): 6-dars tajribasi shu model asosida.",
  birdP:"P. Bird, plitalar chegaralari modeli, 2003.",
  natearth:"Natural Earth: ochiq xarita ma'lumotlari.",
  abulfido:"Abul Fido, «Taqvim al-buldon», 1321.",
  zonesT:"C. Blaise, «Time Lord: Sir Sandford Fleming», 2000."
});
GEO.BIBKEYS.push('battuta','beruniyH','idrisiy','xorazmiyS','qoshgariy','gaussM','sobelL','everestH','alpomish','kolaQ','lemann','vegener','tarp','muller19','birdP','natearth','abulfido','zonesT');
Object.assign(GEO.SOURCES,{
 1:[["quran","Ankabut, 20; Zumar, 62"],["hadisuz","Termiziy, 2646-hadis"],["battuta"],["beruniyH"],["xorazmiyS"]],
 2:[["quran","Zoriyot, 48; Fussilat, 54"],["idrisiy"],["xorazmiyS"],["qoshgariy"],["gaussM"]],
 3:[["quran","Ma'orij, 40"],["ibnkasir"],["beruniyT"],["sobelL"]],
 4:[["quran","G'oshiya, 17–19; A'lo, 1"],["bukhari","2993-hadis"],["everestH"],["alpomish"]],
 5:[["quran","Toha, 6; Luqmon, 16"],["kolaQ"],["lemann"]],
 6:[["quran","Naml, 88; Buruj, 16"],["ibnkasir"],["vegener"],["tarp"],["muller19"],["birdP"]],
 7:[["quran","A'rof, 54"],["muslim","2246-hadis"],["abulfido"],["zonesT"]]
});
GEO.GLOSS.push(
 ["Gorizontal","Xaritada bir xil balandlikdagi nuqtalarni tutashtiruvchi chiziq. (Geografiya, 4)"],
 ["Uzunlik (geografik)","Boshlang'ich meridiandan sharq yoki g'arbga burchak masofa. (Geografiya, 3)"],
 ["Mantiya","Po'stloq bilan yadro orasidagi, juda sekin oqadigan qattiq tosh qatlam. (Geografiya, 5)"],
 ["Pangeya","240 million yil avval hamma qit'alar birlashgan ulkan quruqlik. (Geografiya, 6)"],
 ["Plita (litosfera)","Yer po'stlog'ining mantiya ustida yuradigan ulkan bo'lagi. (Geografiya, 6)"],
 ["Proyeksiya (xarita)","Dumaloq Yerni tekis qog'ozga tushirish usuli. (Geografiya, 2)"],
 ["Sana chizig'i","Tinch okeandagi, kesib o'tganda sana o'zgaradigan shartli chiziq. (Geografiya, 7)"]
);
})();
