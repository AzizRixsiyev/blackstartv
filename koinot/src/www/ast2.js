// Astronomiya kitobi — II bo'lim: Samarqanddan teleskopgacha (8–13-darslar)
(function(){
const B1="Boshlanishi", KI="Astronomiya", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=AST.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const FZ=(n,t)=>`<a href="#fizika/dars-${n}">${t}</a>`;
const L=AST.LESSONS, E=AST.EXTRAS;
Object.assign(AST.NAMES,{
  8:["الْبَاسِطُ","Al-Bosit","Yoyuvchi, kengaytiruvchi: yerni ham, rizqni ham"],
  9:["الْبَصِيرُ","Al-Basir","Hamma narsani ko'rib turuvchi"],
  10:["الرَّافِعُ","Ar-Rofi'","Ko'taruvchi: iymon va ilm ahlining darajasini baland qiluvchi"],
  11:["الْجَبَّارُ","Al-Jabbor","Irodasi hamma narsada o'tuvchi, singanni butlovchi"],
  12:["الْخَبِيرُ","Al-Xabir","Eng yashirin narsadan ham xabardor"],
  13:["النُّورُ","An-Nur","Osmonlar va yerning nuri"]
});
for(let n=8;n<=13;n++) AST.SECTIONS[1].l.find(x=>x[0]===n)[2]=AST.NAMES[n][1];

// ================= 8-dars =================
L[8]={ title:"Yer dumaloq: Eratosfen va Beruniy", parts:[
 {lbl:B1, h:"Tepalikdagi olim", html:`
  <p>XI asr boshi, bugungi Pokistondagi Nandana qal'asi. Mahmud G'aznaviy qo'shini jang bilan ovora. Xorazmlik bir olim esa yaqindagi tepalikka chiqib, tekislik ufqiga tikilib turibdi. Qo'lida gardishli asbob. U ufq chizig'i ko'z balandligidan <b>ozgina pastda</b> ekanini o'lchadi: 34 daqiqa, ya'ni yarim darajadan sal ko'proq.</p>
  <p>Tepadan tushib, hisobladi va butun Yerning kattaligini aytdi. Hech qayerga bormasdan, bitta tepalik va bitta burchak bilan. Bu odam — <b>Abu Rayhon Beruniy</b>. Qanday qilib yarim darajadan butun sayyora chiqdi?</p>`},
 {lbl:KI, h:"Ikki yo'l, bitta shar", html:`
  <p><b>Birinchi yo'l — soya.</b> Miloddan 200 yilcha avval Iskandariyalik Eratosfen eshitadi: janubdagi Siyena shahrida yozgi peshinda quduq tubiga Quyosh to'g'ri tushadi, soya yo'q. O'sha paytda Iskandariyada tayoq soyasi 7,2 daraja burchak beradi. Bu to'liq aylananing ellikdan biri. Demak, ikki shahar orasidagi yo'lni <b>50 ga</b> ko'paytirsak, Yer aylanasi chiqadi.</p>
  <p><b>Ikkinchi yo'l — tepalik.</b> Beruniy ikki shahar orasini qadamlab yurishni xohlamadi. Yer shar bo'lsa, tepaga chiqqan sari ufq <b>pastga egiladi</b>. Shar qancha kichik bo'lsa, egilish shuncha katta. Tepalik balandligi va shu burchak bo'lsa, trigonometriya radiusni beradi:</p>
  <div class="formula">R = h · cos θ ÷ (1 − cos θ)</div>
  <p>U tepalik balandligini 652 tirsak deb topgan, taxminan 321 metr. Endi o'zingiz tepalikka chiqib, Yerni o'lchang.</p>`},
 {lbl:KI, h:"Yer dumaloqligini uyda ham ko'rasiz", html:`
  <ul><li>Shimolga yursangiz, Qutb yulduzi ko'tariladi (6-dars). Tekis yerda u joyida qolar edi.</li>
  <li>Oy tutilganda Yer soyasi <b>doim yumaloq</b>. Har tomondan yumaloq soya beradigan yagona shakl — shar.</li>
  <li>Uzoqdagi kemaning avval machtasi ko'rinadi, keyin tanasi.</li>
  <li>Samarqandda Quyosh Toshkentdan ozgina kech botadi.</li></ul>
  <p>«O'rta asrda hamma yerni tekis deb o'ylagan» degan gap — keyin to'qilgan afsona. Musulmon astronomlari uchun Yerning sharligi boshlang'ich bilim edi. Xalifa Ma'mun IX asrda ikki guruh olimni cho'lga chiqarib, bir daraja necha mil ekanini <b>arqon bilan</b> o'lchatgan: 56 butun uchdan ikki mil.</p>`},
 {lbl:CH, h:"«Yoyilgan» degani «tekis» deganimi?", html:`
  <p>Qur'on insonni to'rt narsaga qarashga chaqiradi: tuyaga, osmonga, tog'larga va yerga:</p>
  ${AR("وَإِلَى الْأَرْضِ كَيْفَ سُطِحَتْ")}
  <p><b>Ma'nosi:</b> (Qaramaydilarmi) yerga, qanday yoyib qo'yilgan ekan? <span class="src">— G'oshiya, 20</span></p>
  <p>Ba'zilar shu oyatdan «demak, yer kurra emas» degan xulosa chiqarmoqchi bo'lgan. Imom Faxruddin ar-Roziy javob beradi: bu dalil <b>zaif</b>, chunki shar nihoyatda ulkan bo'lsa, uning har bir bo'lagi tekis yuzadek ko'rinadi. Sakkiz asrlik javob bugungi geometriya darsligidan olingandek.</p>
  <p>Oyat bizning ko'zimiz ko'rgan ne'mat haqida: yurish, uy qurish, ekish uchun yoyilgan yer. Aynan ulkanligi tufayli shar ham bo'lib, gilam ham bo'la oladi. Ikki haqiqat urishmaydi, faqat biri yaqindan, biri uzoqdan aytilgan.</p>`},
 {lbl:D, h:"Halol hisob", deep:true, html:`
  <p>Beruniy topgan radius bugungi 6371 kilometrdan atigi bir necha foiz farq qiladi: aniq raqam uning tirsagi necha santimetr bo'lganiga bog'liq. Ba'zi kitoblarda «17 kilometr xato qilgan, xolos» deyiladi. Bunga ehtiyot bo'laylik. Havo ufq nurini egadi, asbobi ham bunday burchak uchun chegarada edi. Demak, natijada mahorat bilan birga <b>omad</b> ham bor. Usulning o'zi esa shak-shubhasiz dahiyona.</p>
  <p>Yer mukammal shar ham emas: aylangani uchun ekvatorda bo'rtgan, qutblarda siqiq. Farq 21 kilometr, ya'ni metrli globusda 3 millimetr. Everest esa o'sha globusda 0,7 millimetr g'adir-budur bo'lar edi.</p>
  <p>Beruniy bir qit'a yo'qligini ham sezgan. Yer aylanasining beshdan ikkisi ma'lum quruqlik, qolgani faqat suvmi? U okean ortida, boshqa tomonda ham <b>yashaladigan quruqlik</b> bo'lishi mumkinligini yozgan. Kolumbdan deyarli besh asr avval.</p>`},
 {lbl:X, h:"Gilam ustidagi shar", html:`
  <p>Yarim darajali egilish butun sayyorani ochib berdi. Kattani ko'rish uchun undan chiqib ketish shart emas, diqqat bilan qarash yetadi.</p>
  ${AR("وَاللَّهُ جَعَلَ لَكُمُ الْأَرْضَ بِسَاطًا ۝ لِّتَسْلُكُوا مِنْهَا سُبُلًا فِجَاجًا")}
  <p><b>Ma'nosi:</b> Alloh sizlar uchun yerni bir bisot (gilam) qilib qo'ydi, undagi keng yo'llarda yurishingiz uchun. <span class="src">— Nuh, 19–20</span></p>
  ${NM(8)}
  <p>Ertaga oftobda bir tayoq tiking va soyasini o'lchang. Eratosfenga ham, Beruniyga ham bundan ortiq asbob kerak bo'lmagan.</p>`}
 ],
 quiz:[
  {q:"Beruniy Yer radiusini nimani o'lchab topgan?", o:["Oy soyasini","Tepalikdan ufqning egilish burchagini","Daryo uzunligini","Yulduz rangini"], a:1},
  {q:"Eratosfen nimadan foydalangan?", o:["Ikki shahardagi soya farqidan","Teleskopdan","Kompasdan","Kemadan"], a:0},
  {q:"Oy tutilishida Yer soyasi doim qanday?", o:["To'rtburchak","Yumaloq","Uchburchak","Chiziq"], a:1},
  {q:"Roziy «yoyilgan» so'ziga qanday izoh bergan?", o:["Yer tekis","Ulkan sharning har bo'lagi tekisdek ko'rinadi","Yer kub","Izoh bermagan"], a:1},
  {q:"Beruniy okean ortida nima bo'lishi mumkin degan?", o:["Yer cheti","Yashaladigan quruqlik","Olov","Muz devori"], a:1}],
 think:"Qaysi muammongiz yaqindan «tekis va cheksiz» ko'rinyapti? Tepaga chiqib qarasangiz, uning cheti qayerda?"
};
E[8]={ sim:{after:1,id:'aBeruniy'}, share:{quote:"Kattani ko'rish uchun undan chiqib ketish shart emas. Diqqat bilan qarash yetadi.", ar:"وَاللَّهُ جَعَلَ لَكُمُ الْأَرْضَ بِسَاطًا", mean:"«Alloh sizlar uchun yerni bir gilam qilib qo'ydi» — Nuh, 19"} };

// ================= 9-dars =================
L[9]={ title:"Farg'oniy, Battoniy va usturlob", parts:[
 {lbl:B1, h:"Kolumbning xatosi", html:`
  <p>1492-yil. Kolumb g'arbga suzib, Hindistonga yetmoqchi. Qirol maslahatchilari qarshi: «Yo'l juda uzoq, yetib borolmaysiz!» Kolumb esa kitobni ko'rsatadi: bir daraja — 56 butun uchdan ikki <b>mil</b>, demak Yer unchalik katta emas. Kitob muallifi — <b>Alfraganus</b>.</p>
  <p>Raqam to'g'ri edi. Xato bir so'zda edi: Alfraganus <b>arab mili</b>ni yozgan, taxminan 2 kilometr. Kolumb esa Rim mili, bir yarim kilometr, deb o'qigan. Yer unga chorak qismga kichik bo'lib ko'rindi. Maslahatchilar haq edi. Yo'lda Amerika chiqib qolmaganda, u halok bo'lardi.</p>
  <p>Alfraganus kim? Farg'onalik yurtdoshimiz <b>Ahmad al-Farg'oniy</b>.</p>`},
 {lbl:KI, h:"Qo'ldagi osmon", html:`
  <p>Al-Farg'oniy IX asrda Bag'dodda ishlagan. Uning osmon ilmi asoslari haqidagi kitobi lotinchaga o'girilib, asrlar davomida Yevropada darslik bo'lgan. Dante ham koinotni undan o'rgangan. Qohiradagi mashhur <b>Nil o'lchagichi</b> (861-yil) ham uning nomi bilan bog'lanadi, Oydagi bir kraterga ismi qo'yilgan.</p>
  <p>U <b>usturlob</b> nazariyasi haqida ham yozgan. Usturlob — o'rta asrning smartfoni: kaftdek jez gardish. Orqasidagi mil bilan Quyosh yoki yulduz balandligi o'lchanadi. Old tomonida osmon xaritasi tekislikka «yoyilgan», ustidagi panjara burilsa, yulduzlar xuddi osmondagidek aylanadi. Vaqtni, qiblani, Quyosh chiqishini, bino balandligini shu bilan topishgan.</p>
  <p>Eng asosiy ish — <b>balandlikni</b> o'lchash. Tajribada milni Quyoshga to'g'rilang va qayerdaligingizni toping.</p>`},
 {lbl:KI, h:"Qirq yil osmonga qaragan odam", html:`
  <p><b>Al-Battoniy</b> (taxminan 858–929) Raqqa shahrida <b>qirq yildan ortiq</b> kuzatuv olib bordi. Yil uzunligini 365 kun 5 soat 46 daqiqa 24 soniya deb topdi: haqiqiysidan atigi ikki daqiqayu yigirma soniya farq. U Quyosh Yerdan goh uzoq, goh yaqin bo'lishini kuzatib, <b>halqasimon tutilish</b> bo'lishi mumkinligini ko'rsatdi (5-dars). Besh yuz yildan keyin Kopernik kitobida uning ismini qayta-qayta tilga oladi.</p>
  <p>Yana bir vatandoshimiz: <b>al-Xorazmiy</b> tuzgan osmon jadvallari — «zij» — Qurtubadan Hindgacha ishlatilgan. Zij — bugungi tilda ma'lumotlar bazasi va hisoblash dasturi.</p>
  <p>Ularda bizdagi kompyuter ham, linza ham yo'q edi. Lekin bizda kam narsa bor edi: bitta savolga <b>qirq yil</b> sadoqat.</p>`},
 {lbl:CH, h:"Yana bir marta qara", html:`
  <p>Bir marta o'lchash — kuzatish emas. Olim qayta o'lchaydi, yana qayta. Mulk surasida ko'zga aynan shunday topshiriq beriladi:</p>
  ${AR("فَارْجِعِ الْبَصَرَ هَلْ تَرَىٰ مِن فُطُورٍ ۝ ثُمَّ ارْجِعِ الْبَصَرَ كَرَّتَيْنِ يَنقَلِبْ إِلَيْكَ الْبَصَرُ خَاسِئًا وَهُوَ حَسِيرٌ")}
  <p><b>Ma'nosi:</b> Ko'zingni qaytarib (yana) qara, biror yoriq ko'ryapsanmi? So'ng yana ikki bor qara. Ko'zing senga toliqqan va ojiz holda qaytadi. <span class="src">— Mulk, 3–4</span></p>
  <p>E'tibor bering: «ishon va ko'zingni yum» deyilmadi. <b>«Tekshir, xato qidir, yana tekshir»</b> deyildi. Bu dunyodagi eng dadil taklif: yasagan ishiga shunchalik ishongan Zotgina «nuqson top» deb chaqiradi.</p>
  <p>Battoniy qirq yil qaradi va soniyalar farqini topdi. Tartibsizlik topmadi. Har aniqroq asbob bizning xatomizni ko'rsatdi, osmonnikini emas.</p>`},
 {lbl:D, h:"Sharni tekislikka yoyish", deep:true, html:`
  <p>Usturlobning siri — <b>stereografik proyeksiya</b>: janubiy qutbdan nur chiqarib, osmon sharini ekvator tekisligiga tushirish. Bunda sharning har bir doirasi tekislikda ham doira bo'lib qoladi, burchaklar saqlanadi. Shu bois jezgar uni sirkul bilan chiza olgan. Al-Farg'oniy buning isbotini bayon qilgan. Bugun xuddi shu proyeksiya qutb xaritalarida ishlatiladi.</p>
  <p>X asrda Halabda ayol olima usturlob yasagani tarixda qolgan: <b>al-Ijliyya</b>, otasi va o'zi usta jezgar bo'lgan. As-So'fiy usturlobning ming xil ishlatilishini sanab chiqqan.</p>
  <p>Yaxshi usturlob balandlikni yarim daraja atrofida beradi. Soyadan vaqtni o'lchasangiz, xatosi bir necha daqiqa. Undan aniqrog'i uchun asbobni <b>kattalashtirish</b> kerak edi. Qanchalik katta? Buni keyingi darsda Samarqandda ko'ramiz.</p>`},
 {lbl:X, h:"Ko'rib turuvchi", html:`
  <p>Bitta so'zni noto'g'ri o'qish Kolumbni adashtirdi, bitta savolga sadoqat Battoniyni tarixga kiritdi. O'lchov birligini so'rash — ham ilm, ham omonat.</p>
  <p>Biz qaraymiz va charchaymiz. Shu suraning o'zida qushlarni havoda tutib turgan Zot haqida shunday deyiladi:</p>
  ${AR("إِنَّهُ بِكُلِّ شَيْءٍ بَصِيرٌ")}
  <p><b>Ma'nosi:</b> Albatta, U har bir narsani ko'rib turuvchidir. <span class="src">— Mulk, 19</span></p>
  ${NM(9)}
  <p>Bugun kimdir sizga raqam aytsa, bir savol bering: «Qaysi birlikda?» Kolumb shuni so'ramagan edi.</p>`}
 ],
 quiz:[
  {q:"Kolumbning Farg'oniy kitobidan qilgan xatosi nima edi?", o:["Raqamni noto'g'ri ko'chirgan","Arab milini Rim mili deb o'qigan","Kitobni o'qimagan","Xaritani teskari ushlagan"], a:1},
  {q:"Usturlob bilan eng avvalo nima o'lchanadi?", o:["Harorat","Yoritqichning balandligi","Og'irlik","Shamol"], a:1},
  {q:"Al-Battoniy necha yil kuzatuv olib borgan?", o:["Bir yil","Besh yil","Qirq yildan ortiq","Yuz yil"], a:2},
  {q:"«Zij» nima?", o:["Yulduz nomi","Osmon jadvallari to'plami","Kema","Shahar"], a:1},
  {q:"Mulk surasida ko'zga nima buyuriladi?", o:["Yumilish","Qayta-qayta qarab, yoriq qidirish","Yig'lash","Quyoshga tikilish"], a:1}],
 think:"Qaysi savolga qirq yil bo'lmasa ham, qirq kun sadoqat ko'rsata olasiz?"
};
E[9]={ sim:{after:1,id:'aAstrolab'}, share:{quote:"«Ishon va ko'zingni yum» deyilmadi. «Tekshir, yana tekshir» deyildi.", ar:"ثُمَّ ارْجِعِ الْبَصَرَ كَرَّتَيْنِ", mean:"«So'ng yana ikki bor qara» — Mulk, 4"} };

// ================= 10-dars =================
L[10]={ title:"Ulug'bek rasadxonasi", parts:[
 {lbl:B1, h:"Ot ustida hisoblagan shoh", html:`
  <p>Samarqand, 1420-yillar. Bir kishi ot ustida ketyapti. Yonidagilar oddiy sanani so'raydi. U esa Quyoshning o'sha kungi osmondagi o'rnini <b>xayolida</b> hisoblab chiqadi, daqiqalarigacha. Buni G'iyosiddin Jamshid al-Koshiy otasiga yozgan maktubida hayrat bilan aytadi: bizning podshoh olimlar davrasida oddiy talabadek bahslashadi va undan rad javob eshitsa, xafa bo'lmaydi.</p>
  <p>Bu podshoh — Amir Temurning nabirasi <b>Mirzo Ulug'bek</b>. Bobosi yerni olgan edi. Nabirasi osmonni tanladi.</p>`},
 {lbl:KI, h:"Qirq metrli asbob", html:`
  <p>Teleskop hali yo'q. Aniqlikni qanday oshirasiz? Usturlobda bir daraja — bir-ikki millimetr. Ko'z undan maydasini ajratolmaydi. Yechim sodda va aqlbovar qilmas: asbobni <b>kattalashtirish</b>.</p>
  <p>1420-yillarda Samarqand yaqinidagi tepalikda uch qavatli dumaloq bino qad rostladi. Ichida radiusi <b>40 metrli</b> marmar yoy, bir qismi tepalik bag'riga o'yib kirilgan. Unda bir daraja — 70 santimetr, bir daqiqa — bir santimetrdan ortiq! Tuynukdan tushgan Quyosh nuri yoy ustida siljir, olimlar zinada turib o'lchar edi.</p>
  <p>Asbob kattaligini o'zgartirib, ko'zning xatosi qanday kichrayishini ko'ring.</p>`},
 {lbl:KI, h:"Bir ming o'n sakkiz yulduz", html:`
  <p>Ulug'bek yolg'iz emas edi. Ustozi <b>Qozizoda Rumiy</b>, buyuk hisobchi <b>al-Koshiy</b>, shogirdi <b>Ali Qushchi</b>: Samarqand maktabi. Koshiy π sonini verguldan keyin <b>16 xonagacha</b> hisobladi, bu rekord deyarli ikki asr turdi.</p>
  <p>1437-yilga kelib «Ziji Ko'ragoniy» tayyor bo'ldi. Unda <b>1018 yulduz</b>. Ko'pining o'rni qayta kuzatilgan: Ptolemeydan 1300 yil keyin osmon yangidan o'lchandi. Yer o'qining egikligi 23°30′17″ chiqdi, o'sha davrdagi haqiqiy qiymatdan farqi atigi yarim daqiqacha (3-dars).</p>
  <p>Keyin fojia bo'ldi. 1449-yilda Ulug'bek o'g'li Abdullatif buyrug'i bilan o'ldirildi. Rasadxona ishlamay qoldi, vaqt o'tib vayron bo'ldi. Ali Qushchi esa kitobni bag'riga bosib, Istanbulga yetkazdi. Jadval XVII asrda Oksfordda chop etildi. 1908-yilda arxeolog Vasiliy Vyatkin eski vaqf hujjatidan joyini topib, tepalikni qazdi: marmar yoyning yer ostidagi qismi <b>butun</b> chiqdi.</p>`},
 {lbl:CH, h:"Devor va daraja", html:`
  <p>Bobosi qurgan saltanat bir asrda parchalandi. Nabirasi yozgan jadval olti asrdan beri o'qiladi. Nima ko'taradi odamni?</p>
  ${AR("يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ")}
  <p><b>Ma'nosi:</b> Alloh sizlardan iymon keltirganlarni va ilm berilganlarni darajalarga ko'taradi. <span class="src">— Mujodala, 11</span></p>
  <p>«Daraja» so'ziga qarang: astronom burchakni ham <b>daraja</b> bilan o'lchaydi. Oyatda esa iymon va ilm <b>yonma-yon</b> turibdi. Birini boshqasidan uzib tashlagan paytimiz rasadxonalarimiz ham quladi.</p>
  <p>Ulug'bekning Buxorodagi madrasasi eshigiga shu mazmundagi hadis bitilgan: ilm talab qilish har bir musulmonga <b>farzdir</b> (Ibn Moja, 224). Olimlar bu hadisning yo'llari haqida bahslashgan, ammo ma'nosini qabul qilgan.</p>`},
 {lbl:D, h:"Halol tarix", deep:true, html:`
  <p>Ko'p kitobda «Ulug'bek yil uzunligini bir daqiqadan kam xato bilan topgan» deyiladi: 365 kun 6 soat 10 daqiqa 8 soniya. Raqam jadvalda bor va haqiqatan juda aniq. Lekin yaqindagi tadqiqotlarda bu qiymat uning o'z kuzatuvidan emas, <b>avvalgi an'anadan</b> olingan degan fikr ham bor. Uning haqiqiy ulkan xizmati — yulduzlar jadvali: o'rta asr islom olamidagi yagona keng miqyosli yangi yulduz o'lchovi deb baholanadi.</p>
  <p>Ulug'bekka maqtov uydirish shart emas, rosti yetib ortadi.</p>
  <p>Yulduzlarning sekin siljishini (6-dars, pretsessiya) Samarqandda yiliga 51,4 soniya deb topishgan, bugungi qiymat 50,3. Ya'ni 70 yilda bir darajadan ozgina ortiq.</p>
  <p>Al-Koshiy sin 1° ni topish uchun taqribiy yechish usulini qo'llagan: javobni taxmin qil, formulaga qo'y, tuzat, yana qo'y. Bugungi har bir kompyuter hisobi aynan shu <b>takrorlash</b> usulida ishlaydi.</p>`},
 {lbl:X, h:"Yer ostida qolgan yoy", html:`
  <p>Tepadagi devorlar quladi, yerga chuqur kirgan yoy qoldi. Ilm ham, amal ham shunday: ko'rinib turgani emas, <b>ildiz otgani</b> saqlanadi.</p>
  ${NM(10)}
  <p>Samarqandga borsangiz, Registondan keyin albatta o'sha tepalikka ham chiqing. Zinadan pastga, yer ostidagi marmar yoyga qarang. Shu joyda bir podshoh toj emas, daraja yig'gan edi.</p>
  <p>Farzandingizga bugun bitta savol bering: «Osmonda nechta yulduz bor deb o'ylaysan?» Javobi muhim emas. Qizig'i — keyingi savoli.</p>`}
 ],
 quiz:[
  {q:"Ulug'bek aniqlikni qanday oshirgan?", o:["Teleskop bilan","Asbobni juda katta qilib","Balandroq tog'ga chiqib","Kompyuterda"], a:1},
  {q:"Samarqand rasadxonasidagi yoyning radiusi qancha edi?", o:["4 metr","40 metr","400 metr","1 metr"], a:1},
  {q:"Uning jadvalida nechta yulduz bor?", o:["88","365","1018","9000"], a:2},
  {q:"Kitobni Istanbulga kim yetkazgan?", o:["Ali Qushchi","Beruniy","Vyatkin","Koshiy"], a:0},
  {q:"Mujodala surasida kimlarning darajasi ko'tarilishi aytilgan?", o:["Boylarning","Iymon va ilm ahlining","Shohlarning","Sayyohlarning"], a:1}],
 think:"Sizdan yuz yildan keyin nima qoladi: devormi yoki daraja?"
};
E[10]={ sim:{after:1,id:'aSextant'}, share:{quote:"Bobosi yerni olgan edi. Nabirasi osmonni tanladi.", ar:"يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ", mean:"«Alloh iymon keltirganlarni va ilm berilganlarni darajalarga ko'taradi» — Mujodala, 11"} };

// ================= 11-dars =================
L[11]={ title:"Kopernik va Kepler: orbita siri", parts:[
 {lbl:B1, h:"Sakkiz daqiqalik farq", html:`
  <p>1600-yillar boshi, Praga. Iogann Kepler olti yildan beri Mars bilan «urush»da. Uning qo'lida ustozi Tixo Braening juda aniq kuzatuvlari bor. U Mars yo'lini doira deb olib, ajoyib model tuzdi. Deyarli hamma nuqta tushdi. Faqat ikkitasi chetda qoldi: <b>sakkiz daqiqa</b> burchak, qo'l uzunligidagi gugurt cho'pining qalinligicha.</p>
  <p>Boshqa odam «arzimas xato» derdi. Kepler esa dedi: Xudo bizga Tixodek sinchkov kuzatuvchini bergan ekan, bu farqni e'tiborsiz qoldirishga haqqim yo'q. U olti yillik mehnatini <b>chetga surib</b>, qaytadan boshladi. Shu sakkiz daqiqadan yangi astronomiya tug'ildi.</p>`},
 {lbl:KI, h:"Markazda kim?", html:`
  <p>Ptolemey modelida Yer markazda, sayyoralar esa doira ustidagi doiralarda yurar edi. Model ishlar edi, lekin tobora chigallashardi. Marog'a va Damashq olimlari — <b>Nasiruddin Tusiy</b>, <b>Ibn ash-Shotir</b> — uni tanqid qilib, yangi geometrik vositalar o'ylab topdi. 1543-yilda <b>Nikolay Kopernik</b> Quyoshni markazga qo'yganda, uning kitobida aynan shunday vositalar uchraydi. Ular unga qanday yetib borgani hali o'rganilyapti.</p>
  <p>Lekin Kopernik ham doiradan voz kechmadi. Oxirgi qadamni <b>Kepler</b> qo'ydi. Uchta qonun:</p>
  <ul><li><b>Birinchi:</b> sayyora yo'li — <b>ellips</b> (cho'zinchoq doira), Quyosh uning markazida emas, fokusida.</li>
  <li><b>Ikkinchi:</b> Quyoshga yaqinlashsa tezlashadi, uzoqlashsa sekinlashadi: teng vaqtda teng yuza chizadi.</li>
  <li><b>Uchinchi:</b> uzoqdagi sayyoraning yili uzunroq, qat'iy formula bilan.</li></ul>
  <p>Orbitani cho'zib, sayyorani kuzating.</p>`},
 {lbl:KI, h:"Bitta formula, sakkiz sayyora", html:`
  <p>Uchinchi qonunni sinaylik. Masofa Yernikidan necha marta katta bo'lsa (a), yili ham (T) shunday bog'langan:</p>
  <div class="formula">T² = a³</div>
  <p>Yupiter 5,2 marta uzoq. 5,2³ = 140,6. Ildizi — 11,86. Yupiter yili haqiqatan ham <b>11,86</b> yil! Saturn, Mars, kecha uchirilgan sun'iy yo'ldosh, hatto boshqa yulduz atrofidagi sayyoralar ham (ildizdagi son o'zgaradi) shu qonunga bo'ysunadi.</p>
  <p>Nega? Bu savolga Kepler emas, <b>Nyuton</b> javob berdi: olmani tushirgan kuch Oyni ham ushlab turibdi (${FZ(7,"tortishish")} darsi). Sayyora doim Quyoshga «tushyapti», lekin yon tezligi tufayli hech qachon tegmaydi.</p>
  <p>Marsning osmonda goho orqaga yurib qolgandek ko'rinishi ham yechildi: Yer uni «quvib o'tayotgan» payt. Yonma-yon ketgan poyezdni quvib o'tganda, u orqaga ketayotgandek bo'ladi.</p>`},
 {lbl:CH, h:"Suzayotganlar", html:`
  <p>Qur'on Quyosh, Oy, kecha va kunduzni sanab, ularning harakatiga bitta so'z tanlaydi: <b>«yasbahun»</b>, suzadilar:</p>
  ${AR("وَهُوَ الَّذِي خَلَقَ اللَّيْلَ وَالنَّهَارَ وَالشَّمْسَ وَالْقَمَرَ ۖ كُلٌّ فِي فَلَكٍ يَسْبَحُونَ")}
  <p><b>Ma'nosi:</b> U kecha va kunduzni, Quyosh va Oyni yaratgan Zotdir. Har biri bir falakda suzadi. <span class="src">— Anbiyo, 33</span></p>
  <p>Suzgan narsa arqonga osilmagan, relsda ham emas, lekin yo'lidan ham chiqmaydi. «Falak» — aylana yo'l. Mufassirlar bu so'z ustida har xil fikr bildirgan, bugungi orbitani oyatga <b>majburlab</b> o'qimaymiz. Ammo manzara chiroyli: jim, tayanchsiz, tartibli suzish.</p>
  <p>Kepler o'z qonunlarini topganda ibodatdagidek quvongan. U ilmni Yaratuvchining fikrini ortidan o'qish deb bilardi. Formula «<b>qanday</b> suzadi»ni aytadi. Nega olam formula bilan yozilgan, buni formulaning o'zi aytolmaydi.</p>`},
 {lbl:D, h:"Yer aylanishining isboti", deep:true, html:`
  <p>Kopernikka jiddiy e'tiroz bor edi: Yer yursa, yaqin yulduzlar uzoqlariga nisbatan siljib ko'rinishi kerak. Hech kim bunday siljishni ko'rmagan edi. Demak, yo Yer turibdi, yo yulduzlar <b>aqlga sig'mas darajada uzoq</b>. Javob uch asr kutdi: 1838-yilda Bessel birinchi siljishni o'lchadi (22-dars). Ikkinchisi to'g'ri chiqdi.</p>
  <p>Demak, Kopernikka qarshi chiqqanlarning hammasi johil emas edi, ular dalil so'ragan. Ilm shunday ishlaydi: to'g'ri g'oya ham dalilini kutadi.</p>
  <p>Orbitalar aslida deyarli doira. Yerniki 1,7 foiz, Marsniki 9 foiz cho'zilgan. Tixo o'lchovi biroz qo'polroq bo'lganda, Kepler farqni ko'rmas edi. Ulug'bek ham, Tixo ham teleskopsiz ishlagan: ellipsni oddiy ko'z topdi.</p>
  <p>Uchta jism bir-birini tortsa, yo'lini umumiy formula bilan yozib bo'lmaydi. Quyosh oilasi barqaror ko'rinadi, lekin milliardlab yildan keyingi holati faqat <b>ehtimol</b> bilan aytiladi.</p>`},
 {lbl:X, h:"Bo'ysungan olam", html:`
  <p>Sakkiz daqiqani e'tiborsiz qoldirmagan halollik osmon qonunini ochdi. Katta haqiqatlar ko'pincha biz yashirib qo'ygan kichik farqda kutib turadi.</p>
  <p>Yupiter ham, chang ham bitta formuladan chiqa olmaydi. Irodasi hamma narsada o'tadigan Zotning ismi:</p>
  ${NM(11)}
  ${AR("الْمُهَيْمِنُ الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ")}
  <p><b>Ma'nosi:</b> (U) hamma narsani qamrab turuvchi, g'olib, irodasi o'tuvchi va ulug'likka haqli Zotdir. <span class="src">— Hashr, 23</span></p>
  <p>«Jabbor»ning yana bir ma'nosi bor: singan suyakni <b>butlab bog'lovchi</b>. Sayyorani yo'lida tutgan qudrat singan ko'ngilni ham butlaydi.</p>`}
 ],
 quiz:[
  {q:"Kepler nega modelidan voz kechdi?", o:["Zerikdi","8 daqiqalik farq tufayli","Podshoh buyurdi","Mars yo'qoldi"], a:1},
  {q:"Sayyora yo'li qanday shaklda?", o:["Kvadrat","Ellips","To'g'ri chiziq","Uchburchak"], a:1},
  {q:"Sayyora Quyoshga yaqinlashganda...", o:["To'xtaydi","Tezlashadi","Sekinlashadi","Orqaga qaytadi"], a:1},
  {q:"Uchinchi qonun: masofa 4 marta katta bo'lsa, yil necha marta uzun (T² = a³)?", o:["4","8","16","64"], a:1},
  {q:"Anbiyo surasida Quyosh va Oy harakati qaysi so'z bilan aytilgan?", o:["Yuguradi","Suzadi","Uchadi","Turadi"], a:1}],
 think:"Hayotingizdagi qaysi «sakkiz daqiqalik farq»ni ko'rib, ko'rmaslikka olyapsiz?"
};
E[11]={ sim:{after:1,id:'aKepler'}, share:{quote:"Katta haqiqatlar ko'pincha biz yashirib qo'ygan kichik farqda kutib turadi.", ar:"كُلٌّ فِي فَلَكٍ يَسْبَحُونَ", mean:"«Har biri bir falakda suzadi» — Anbiyo, 33"} };

// ================= 12-dars =================
L[12]={ title:"Galiley va teleskop", parts:[
 {lbl:B1, h:"Kechasi joyini almashtirgan yulduzchalar", html:`
  <p>1610-yil 7-yanvar, Padua. Galileo Galiley o'zi silliqlagan naychani Yupiterga qaratdi va yonida uchta mitti «yulduz»ni ko'rdi, bir chiziqda. G'alati. Ertasiga qaradi: ular <b>boshqa tomonda</b>. Keyingi kecha — ikkita. Keyin to'rtta. Daftariga har kecha kichik doira va yulduzchalar chizib bordi.</p>
  <p>Bir haftada tushundi: bular yulduz emas, Yupiter atrofida <b>aylanayotgan oylar</b>. Osmondagi hamma narsa Yer atrofida aylanishi shart emas ekan! Shu birgina daftar ikki ming yillik tasavvurni silkitdi.</p>`},
 {lbl:KI, h:"Naychaning ikki hunari", html:`
  <p>Teleskop deganda ko'pchilik «kattalashtiradi» deydi. Lekin birinchi hunari boshqa: u <b>nur yig'adi</b>. Ko'z qorachig'i qorong'uda 7 millimetr. Diametri 70 millimetrli linza esa undan <b>yuz marta</b> ko'p nur yig'adi. Yomg'irda stakan bilan tog'ora qo'yib ko'ring: teshigi katta idish ko'p to'playdi.</p>
  <p>Ikkinchi hunari — <b>maydani ajratish</b>. Uzoqdagi ikki chiroqni ko'z bitta nuqta ko'radi, teleskop ikkita.</p>
  <p>Kattalashtirish esa uchinchi o'rinda. Shuning uchun do'konda «500 marta kattalashtiradi!» degan arzon naychaga aldanmang: nuri yetmasa, katta va <b>xira dog'</b> ko'rasiz. Diametriga qarang.</p>
  <p>Tajribada Galiley o'rniga o'tiring: naychani kuchaytiring va kechalarni birma-bir kuzatib, daftar yozing.</p>`},
 {lbl:KI, h:"To'rtta zarba", html:`
  <ul><li><b>Oyda tog'lar bor.</b> Osmon jismlari «mukammal billur» emas, soyali toshloq olam.</li>
  <li><b>Yupiterning oylari bor.</b></li>
  <li><b>Venera ham hilol bo'ladi</b>, to'ladi, kichrayadi. Bunday manzara faqat u Quyosh atrofida aylansa chiqadi.</li>
  <li><b>Somon yo'li</b> — bulut emas, son-sanoqsiz yulduz.</li></ul>
  <p>Bularning ildizida yana bir ism bor: <b>Ibn al-Haysam</b> (965–1040), Basradan. U ko'z nur chiqarmaydi, aksincha nur ko'zga kiradi deb tajriba bilan ko'rsatgan. «Kitob al-manozir» lotinchaga o'girilib, optikaga poydevor bo'ldi (${FZ(19,"ko'z va ko'rish")} darsi).</p>
  <p>Siz ham ko'ra olasiz: oddiy 10×50 durbin bilan Oy kraterlari, Yupiterning to'rt oyi, Hulkar (Surayyo) to'dasi ko'rinadi. Qo'lni devorga tirab turing. Durbin yoki teleskopni Quyoshga <b>hech qachon qaratmang</b>: bir lahzada ko'r qiladi.</p>`},
 {lbl:CH, h:"Ko'rayotganingiz va ko'rmayotganingiz", html:`
  <p>Galileyning ba'zi hamkasblari naychaga qarashdan <b>bosh tortgan</b>: «Osmonda yangi narsa bo'lishi mumkin emas». Ular uchun ko'rinmagan narsa yo'q edi. Qur'on esa ikkalasi bilan ham qasam ichadi:</p>
  ${AR("فَلَا أُقْسِمُ بِمَا تُبْصِرُونَ ۝ وَمَا لَا تُبْصِرُونَ")}
  <p><b>Ma'nosi:</b> Ko'rib turgan narsalaringizga qasam ichaman. Va ko'rmayotgan narsalaringizga ham. <span class="src">— Hoqqa, 38–39</span></p>
  <p>Yupiter oylari 1610-yilda paydo bo'lgani yo'q. Ular bobolarimiz boshi ustida ham aylangan, faqat hech kim bilmagan. Bugun ham boshimiz ustida biz bilmaydigan nimalar bor ekan?</p>
  <p>«Ko'rmadim, demak yo'q» — bu ilmning gapi emas. Teleskop bizga uzoqni ko'rsatishdan ham avval <b>ko'zimiz kichikligini</b> ko'rsatdi.</p>`},
 {lbl:D, h:"Sud va saboq", deep:true, html:`
  <p>Teleskopni Galiley ixtiro qilmagan: 1608-yilda gollandiyalik ko'zoynak ustasi Xans Lippersgey patent so'ragan. Galiley eshitib, o'zi yasadi va 20 martagacha yetkazdi.</p>
  <p>1633-yilda cherkov sudi uni Yer harakatini da'vo qilgani uchun aybladi va umrining oxirigacha uy qamog'ida ushladi. Bu voqea ko'pincha «din ilmga qarshi» deb umumlashtiriladi. Tarix murakkabroq: unda siyosat, shaxsiy adovat va dalil hali to'liq bo'lmagani ham bor edi. Islom olamida esa Yer aylanishi haqida Beruniy va Ali Qushchi bemalol yozgan, muammo keyinchalik boshqa narsada bo'ldi: biz <b>savol berishdan to'xtadik</b>.</p>
  <p>Bugungi katta teleskoplar linzali emas, <b>ko'zguli</b>: katta linza o'z og'irligidan egiladi. Chilida qurilayotgan ELT ko'zgusining diametri 39 metr bo'ladi. Qiziq o'xshashlik: Ulug'bek yoyining radiusi ham qirq metr edi.</p>
  <p>Yulduz miltillashini yengish uchun ko'zgular soniyada yuzlab marta shaklini o'zgartirib, havo tebranishini tuzatadi.</p>`},
 {lbl:X, h:"Yashiringanni biluvchi", html:`
  <p>Bir hafta davomida har kecha bitta sayyoraga qarab, daftar yuritgan odam osmonni o'zgartirdi. Naycha kerak edi, lekin undan ham ko'ra <b>«g'alati-ku»</b> deyishga jur'at kerak edi.</p>
  ${AR("لَّا تُدْرِكُهُ الْأَبْصَارُ وَهُوَ يُدْرِكُ الْأَبْصَارَ ۖ وَهُوَ اللَّطِيفُ الْخَبِيرُ")}
  <p><b>Ma'nosi:</b> Ko'zlar Uni idrok eta olmaydi, U esa ko'zlarni idrok etadi. U Latif va Xabirdir. <span class="src">— An'om, 103</span></p>
  ${NM(12)}
  <p>Durbiningiz bo'lsa, bugun Oyning yorug' va qorong'u qismi chegarasiga qarang: tog'larning soyasi eng aniq o'sha yerda ko'rinadi. Bo'lmasa ham, ko'zingizga rahmat ayting: olamdagi eng yaxshi yig'iladigan teleskop u.</p>`}
 ],
 quiz:[
  {q:"Galiley Yupiter yonida nimani topdi?", o:["Halqa","To'rtta aylanuvchi oy","Yangi yulduz","Kometa"], a:1},
  {q:"Teleskopning eng muhim vazifasi nima?", o:["Kattalashtirish","Nur yig'ish","Isitish","Bezak"], a:1},
  {q:"Veneraning hilol va to'lin bo'lishi nimani ko'rsatadi?", o:["U Quyosh atrofida aylanishini","U yulduz ekanini","Unda suv borligini","Yer tekisligini"], a:0},
  {q:"Ko'zga nur kirishini tajribada ko'rsatgan olim kim?", o:["Ibn al-Haysam","Kepler","Eratosfen","Kolumb"], a:0},
  {q:"Teleskopni nimaga qaratish mumkin emas?", o:["Oyga","Yupiterga","Quyoshga","Hulkarga"], a:2}],
 think:"«Bo'lishi mumkin emas» deb qarashdan bosh tortgan narsangiz bormi? Naychaga bir marta qarab ko'rasizmi?"
};
E[12]={ sim:{after:1,id:'aScope'}, share:{quote:"«Ko'rmadim, demak yo'q» — bu ilmning gapi emas.", ar:"فَلَا أُقْسِمُ بِمَا تُبْصِرُونَ ۝ وَمَا لَا تُبْصِرُونَ", mean:"«Ko'rib turgan va ko'rmayotgan narsalaringizga qasam ichaman» — Hoqqa, 38–39"} };

// ================= 13-dars =================
L[13]={ title:"Nurni o'qish: ranglardan Webb gacha", parts:[
 {lbl:B1, h:"«Hech qachon bilolmaymiz»", html:`
  <p>1835-yilda mashhur faylasuf Ogyust Kont ishonch bilan yozdi: yulduzlarning shaklini, masofasini bilishimiz mumkin, lekin <b>nimadan tuzilganini hech qachon</b> bilolmaymiz. Mantiqan haq edi: yulduzdan bir chimdim olib kelib bo'lmaydi-ku.</p>
  <p>Oradan chorak asr o'tmay, ikki olim Germaniyada gaz pechi oldida o'tirib, Quyoshning tarkibini aytib berdi. Hech qayerga bormasdan. Yulduz o'zi haqidagi xatni allaqachon yuborib bo'lgan ekan. Biz faqat <b>o'qishni</b> bilmas edik.</p>`},
 {lbl:KI, h:"Nurdagi shtrix-kod", html:`
  <p>Nurni prizmadan o'tkazsangiz, kamalak chiqadi (${FZ(20,"ranglar va kamalak")}). Quyosh kamalagiga juda sinchiklab qarasangiz, unda yuzlab <b>qora chiziq</b> bor. Har element o'ziga xos chiziqlarni yutadi: natriy ikkita sariq, vodorod qizil va ko'k. Xuddi do'kondagi shtrix-kod. Kodni o'qib, astronom yulduzda nima borligini, issiqligini, hatto yaqinlashyaptimi yoki uzoqlashyaptimi, aytib beradi.</p>
  <p>1868-yilda Quyosh nurida hech bir ma'lum elementga to'g'ri kelmaydigan sariq chiziq topildi. Unga Quyosh nomini berishdi: <b>geliy</b>. Yerda esa uni faqat 1895-yilda topishdi! Sharlarni uchiradigan gaz avval osmonda ochilgan.</p>
  <p>Lekin ko'zga ko'rinadigan kamalak — butun nurning <b>mitti bir bo'lagi</b>. Tajribada ko'zingizni almashtirib, bitta osmonga besh xil qarang.</p>`},
 {lbl:KI, h:"Kosmosdagi ko'z", html:`
  <p>Radio to'lqinlar chang orqali o'tadi, infraqizil nur sovuq va yashirin narsani ko'rsatadi, rentgen esa million daraja qizigan gazni. Yer havosi bularning ko'pini to'sadi: hayot uchun rahmat, astronom uchun to'siq. Shuning uchun teleskoplar <b>kosmosga</b> chiqarildi.</p>
  <ul><li><b>Habbl</b>, 1990-yildan beri: asosan ko'rinadigan nur.</li>
  <li><b>Jeyms Uebb (Webb)</b>, 2021-yil 25-dekabrda uchgan: infraqizil. Ko'zgusi 6,5 metr, <b>18 bo'lakdan</b> yig'ilgan va yupqa oltin bilan qoplangan. U Yerdan bir yarim million kilometr narida, tennis kortidek besh qavatli soyabon ortida, −230 darajada ishlaydi.</li></ul>
  <p>Nega sovuq? Issiq narsaning o'zi infraqizil nur sochadi. Issiq teleskop o'z shu'lasidan ko'r bo'lib qolar edi. Uni raketaga sig'dirish uchun origamidek buklashgan. Ochilishida 344 ta joyning <b>bittasi</b> ishlamasa, hammasi tugardi. Hech kim borib tuzatolmas edi. Hammasi ishladi.</p>`},
 {lbl:CH, h:"Osmonlarda nima bor?", html:`
  <p>Uebb suratlarini ko'rgan odam beixtiyor jim qoladi. Bu qarash esa bizga ancha avval buyurilgan:</p>
  ${AR("قُلِ انظُرُوا مَاذَا فِي السَّمَاوَاتِ وَالْأَرْضِ")}
  <p><b>Ma'nosi:</b> Ayting: «Osmonlar va yerda nimalar borligiga qaranglar!» <span class="src">— Yunus, 101</span></p>
  <p>«<b>Nimalar bor</b>»: aynan astronomning savoli. Oyatning davomi esa ogohlantiradi: belgilar iymon keltirmaydigan qavmga foyda bermaydi. Eng kuchli teleskop ham faqat nurni yig'adi. Uni ma'noga aylantirish — boshqa a'zoning ishi.</p>
  <p>O'ylab ko'ring: olam bizga nurda yozilgan xat yuboryapti, ko'zimiz esa aynan shu nurning eng ko'p yetib keladigan bo'lagiga moslangan. Kim yozuvchini o'quvchiga moslab qo'ydi?</p>`},
 {lbl:D, h:"Nur — bu vaqt", deep:true, html:`
  <p>Manba uzoqlashsa, chiziqlari <b>qizil tomonga</b> siljiydi, yaqinlashsa ko'kka. Tez yordam mashinasi yoningizdan o'tganda ovozi pasayishi kabi. Shu siljish koinot kengayishini ko'rsatdi (${FZ(29,"kengayib borayotgan koinot")}).</p>
  <p>Eng uzoq galaktikalarning ko'rinadigan nuri 13 milliard yil yo'l yurib, shunchalik cho'zilganki, endi infraqizil bo'lib qolgan. Uebb aynan shuning uchun infraqizil: u <b>koinotning bolaligini</b> ko'radi.</p>
  <p>2019-yilda sakkiz joydagi radioteleskoplar birga ishlab, Yer kattaligidagi bitta teleskopga aylandi va qora tuynuk soyasini suratga oldi (27-dars). 2015-yildan esa olamni nursiz ham «eshitamiz»: <b>gravitatsion to'lqinlar</b> orqali.</p>
  <p>Suratlardagi ranglar haqida halol gap: infraqizil va rentgen rangsiz. Olimlar uzun to'lqinga qizil, qisqasiga ko'k <b>berib chiqadi</b>. Bu yolg'on emas, tarjima: ko'zimiz tushunadigan tilga.</p>`},
 {lbl:X, h:"Nur ustiga nur", html:`
  <p>Tepalikdagi Beruniydan kosmosdagi oltin ko'zgugacha: ming yillik bitta savol. Ikkinchi bo'lim shu yerda tugaydi. Asboblar kattardi, savol o'sha: u yerda nima bor?</p>
  <p>Bilganimizning hammasi nur orqali keldi. Nurning o'zi-chi?</p>
  ${AR("اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ")}
  <p><b>Ma'nosi:</b> Alloh osmonlar va yerning nuridir. <span class="src">— Nur, 35</span></p>
  <p>Mufassirlar: osmon va yer ahlini hidoyat qiluvchi, ularni nurlantiruvchi, deb sharhlagan. Bu biz o'lchaydigan yorug'lik emas: U yorug'likni <b>yaratgan</b> Zot.</p>
  ${NM(13)}
  <p>Oyat «nur ustiga nur» deb davom etadi. Ko'zga nur yetmaydi, qalbga ham nur kerak. Bugun Uebbning bitta suratini topib, oilangiz bilan jim tomosha qiling.</p>`}
 ],
 quiz:[
  {q:"Yulduz tarkibini qanday bilamiz?", o:["Namuna olib","Nuridagi chiziqlardan","Taxmin qilib","Og'irligidan"], a:1},
  {q:"Qaysi element avval Quyoshda, keyin Yerda topilgan?", o:["Temir","Oltin","Geliy","Kislorod"], a:2},
  {q:"Uebb teleskopi asosan qaysi nurda ko'radi?", o:["Rentgen","Infraqizil","Ultrabinafsha","Radio"], a:1},
  {q:"Uebb nega sovuqda ishlaydi?", o:["Tejash uchun","O'z issiqlik nuri ko'rishiga xalaqit bermasligi uchun","Muzlatish uchun","Yengil bo'lishi uchun"], a:1},
  {q:"«Osmonlar va yerda nimalar borligiga qaranglar!» — qaysi sura?", o:["Yunus","Nur","Mulk","Hoqqa"], a:0}],
 think:"Sizga allaqachon yuborilgan, lekin «o'qilmagan» xat bormi: birovning mehri, bir belgi, bir imkoniyat?"
};
E[13]={ sim:{after:1,id:'aBands'}, share:{quote:"Yulduz xatni allaqachon yuborgan edi. Biz faqat o'qishni bilmasdik.", ar:"قُلِ انظُرُوا مَاذَا فِي السَّمَاوَاتِ وَالْأَرْضِ", mean:"«Osmonlar va yerda nimalar borligiga qaranglar!» — Yunus, 101"} };

Object.assign(AST.KEY,{
 8:"Soya farqi yoki tepalikdan ufqning egilishi — Yer kattaligini topish uchun bitta burchak yetadi.",
 9:"Usturlob yoritqich balandligini o'lchaydi, undan vaqt va joy chiqadi; raqamning birligini doim so'rang.",
 10:"Teleskopsiz aniqlik siri — katta asbob: 40 metrli yoyda bir daqiqa bir santimetrdan ortiq.",
 11:"Sayyoralar ellips bo'ylab yuradi, Quyoshga yaqinda tez; T² = a³.",
 12:"Teleskopning birinchi vazifasi — nur yig'ish; Yupiter oylari hamma narsa Yer atrofida aylanmasligini ko'rsatdi.",
 13:"Nurdagi chiziqlar yulduz tarkibini aytadi; ko'zga ko'rinadigan nur esa butun nurning mitti bo'lagi."
});
AST.SECSUM[1]="Ikkinchi bo'lim — qarashdan o'lchashga o'tish tarixi. Beruniy bitta tepalikdan butun Yerni o'lchadi, Roziy «yoyilgan» so'zini shar bilan yarashtirdi. Farg'oniy va Battoniy osmonni kaftga sig'dirdi, Ulug'bek esa asbobni tepalikdek katta qildi. Kepler sakkiz daqiqalik farqdan qochmadi, Galiley g'alati yulduzchalarni daftarga yozdi. Oxirida nurning o'zi xat bo'lib chiqdi. Asbob o'sdi, lekin har kashfiyotning onasi bitta: sabr, halollik va «yana bir qara». Bosit, Basir, Rofi', Jabbor, Xabir, Nur. Keyingi bo'limda uydan chiqamiz: Quyoshning olovidan kometaning muzigacha, o'z oilamizni ziyorat qilamiz.";

Object.assign(AST.PLUS,{
 8:{qiyos:`<p>Chumoli futbol to'pi ustida yurganini sezishi mumkin, stadion gumbazida yursa — yo'q. Shar qancha katta bo'lsa, oyog'imiz ostidagi bo'lagi shuncha tekis.</p><p><b>Qiyos qayerda tugaydi:</b> chumoli gumbazdan tushib ketadi. Yerda esa «past» doim markaz tomonda, hech qayerdan tushib bo'lmaydi.</p>`,
  masala:[
   {q:"Soya farqi 7,2°, shaharlar orasi 800 km. Yer aylanasi?", a:"360 ÷ 7,2 = 50; 50 × 800 = 40 000 km."},
   {q:"Aylana 40 000 km bo'lsa, radius (π ≈ 3,14)?", a:"40 000 ÷ 6,28 ≈ 6370 km."},
   {q:"Balandligi h metr joydan ufqqacha taxminan 3,57 × √h km. 100 metrli binodan-chi?", a:"3,57 × 10 ≈ 36 km."}]},
 9:{qiyos:`<p>Bugungi telefondagi xarita — usturlobning evarasi: ikkalasi ham «qayerdaman, soat necha, qibla qayoqda?» degan savolga javob beradi. Biri osmonga, biri sun'iy yo'ldoshga qaraydi.</p><p><b>Qiyos qayerda tugaydi:</b> telefon javobni tayyor beradi. Usturlob esa egasini osmonni <b>tushunishga</b> majbur qilardi.</p>`,
  masala:[
   {q:"56,67 arab mili × 1,973 km = bir daraja necha km? (Haqiqiysi 111 km)", a:"≈ 111,8 km: juda yaqin!"},
   {q:"Xuddi shu raqam Rim mili (1,48 km) bilan-chi?", a:"≈ 83,9 km: chorak qismga kichik."},
   {q:"Quyosh peshinda 48,7° balandda, tenglik kuni. Kenglik = 90 − balandlik. Qayerdasiz?", a:"41,3°: Toshkent."}]},
 10:{qiyos:`<p>Xat yozuvini kichik chizg'ichda o'lchash qiyin, uni devorga proyektorda kattalashtirsangiz oson. Ulug'bek osmonni marmar devorga «proyeksiya» qildi.</p><p><b>Qiyos qayerda tugaydi:</b> proyektor xatolarni ham kattalashtiradi. Katta asbobni aniq qurish esa o'zi alohida san'at.</p>`,
  masala:[
   {q:"Radiusi 40 m yoyda 1 daraja necha sm (2π × 40 ÷ 360)?", a:"≈ 0,698 m = 70 sm."},
   {q:"Unda 1 daqiqa (1/60 daraja)?", a:"70 ÷ 60 ≈ 1,16 sm."},
   {q:"Radiusi 10 sm usturlobda 1 daraja-chi?", a:"≈ 1,7 mm: 400 marta kichik."}]},
 11:{qiyos:`<p>Arg'imchoqda uchayotgan bola pastda eng tez, tepada sekin. Sayyora ham Quyoshga «tushganda» tezlashadi, «chiqqanda» sekinlashadi.</p><p><b>Qiyos qayerda tugaydi:</b> arg'imchoq havo va ishqalanishdan to'xtaydi. Bo'shliqda esa sayyorani to'xtatadigan narsa yo'q.</p>`,
  masala:[
   {q:"Mars 1,52 marta uzoq. Yili? (1,52³ = 3,51)", a:"√3,51 ≈ 1,87 yil."},
   {q:"Kometa yili 8 yil. O'rtacha masofasi? (a³ = 64)", a:"4 astronomik birlik."},
   {q:"Yer tezligi 30 km/s. Bir sutkada qancha yo'l bosadi?", a:"30 × 86 400 ≈ 2,6 million km."}]},
 12:{qiyos:`<p>Yomg'irni stakanda yig'sangiz, bir qultum, tog'orada — bir chelak. Teleskop — nur uchun tog'ora.</p><p><b>Qiyos qayerda tugaydi:</b> yomg'ir suvi qayerdan kelganini unutadi. Nur esa kelgan joyining suratini ham olib keladi.</p>`,
  masala:[
   {q:"Diametri 210 mm teleskop 7 mm qorachiqdan necha marta ko'p nur yig'adi?", a:"(210 ÷ 7)² = 900 marta."},
   {q:"Fokus 900 mm, okulyar 25 mm. Kattalashtirish?", a:"36 marta."},
   {q:"Io Yupiterni 1,77 kunda aylanadi. Bir haftada necha marta?", a:"7 ÷ 1,77 ≈ 4 marta."}]},
 13:{qiyos:`<p>Pianinoda o'nta oktava bor deylik, siz esa faqat bittasini eshitasiz. Ko'zimiz nurning aynan bitta «oktavasini» ko'radi, qolgan o'nlab oktava jim chalinyapti.</p><p><b>Qiyos qayerda tugaydi:</b> pianino tugmalari sanoqli. Nur to'lqini esa atomdan kichik ham, tog'dan katta ham bo'la oladi.</p>`,
  masala:[
   {q:"Uebb 1,5 mln km narida. Signal (300 000 km/s) necha soniyada keladi?", a:"5 soniya."},
   {q:"Ko'zgu 2,4 m (Habbl) va 6,5 m (Uebb). Yuzasi necha marta farq qiladi (teshik va qirralarni hisobga olmasak)?", a:"(6,5 ÷ 2,4)² ≈ 7 marta (amalda 6 martaga yaqin)."},
   {q:"344 ta qadamning har biri 99,9% ishonchli bo'lsa, hammasi ishlash ehtimoli (0,999³⁴⁴)?", a:"≈ 71 foiz. Shuning uchun har birini bundan ham ishonchli qilish kerak edi."}]}
});
Object.assign(BIB,{
  roziyG:"Faxruddin ar-Roziy, «Mafotih al-g'ayb», G'oshiya 20 va Ra'd 3-oyatlar tafsiri (yerning kurraligi haqida).",
  beruniyTah:"Abu Rayhon Beruniy, «Tahdid nihoyot al-amokin» (Geodeziya) va «Qonuni Mas'udiy»: Nandana o'lchovi.",
  sparav:"A. C. Sparavigna, «The Science of al-Biruni», 2013; J. Mercier, Beruniy geodeziyasi haqida.",
  fargJav:"Ahmad al-Farg'oniy, «Javomi' ilm an-nujum» va usturlob haqidagi kitobi, IX asr.",
  morison:"S. E. Morison, «Admiral of the Ocean Sea» (Kolumb hisoblaridagi xato haqida), 1942.",
  battoniy:"Al-Battoniy, «Kitob az-zij as-sobi'», X asr boshi.",
  bea:"«Biographical Encyclopedia of Astronomers» (Springer): Ulug'bek, Koshiy, Farg'oniy maqolalari.",
  koshiyM:"G'iyosiddin al-Koshiyning Samarqanddan otasiga maktublari, XV asr.",
  shchet:"A. Shchetnikov, Ulug'bek zijidagi qiymatlar tarixi haqidagi maqola (Schole jurnali).",
  keplerA:"J. Kepler, «Astronomia Nova», 1609; «Harmonices Mundi», 1619.",
  saliba:"G. Saliba, «Islamic Science and the Making of the European Renaissance», 2007.",
  galileyS:"G. Galilei, «Sidereus Nuncius» (Yulduzlar xabarchisi), 1610.",
  haysamM:"Ibn al-Haysam, «Kitob al-manozir», XI asr.",
  kirchhoff:"G. Kirchhoff, R. Bunsen, Quyosh spektri tahlili, 1859–1861; geliy: 1868 va 1895.",
  webb:"NASA/ESA/CSA, James Webb kosmik teleskopi rasmiy ma'lumotlari."
});
AST.BIBKEYS.push('roziyG','beruniyTah','sparav','fargJav','morison','battoniy','bea','koshiyM','shchet','keplerA','saliba','galileyS','haysamM','kirchhoff','webb');
Object.assign(AST.SOURCES,{
 8:[["quran","G'oshiya, 20; Nuh, 19–20"],["roziyG"],["beruniyTah"],["sparav"]],
 9:[["quran","Mulk, 3–4 va 19"],["fargJav"],["morison"],["battoniy"],["bea"]],
 10:[["quran","Mujodala, 11"],["hadisuz","Ibn Moja 224"],["koshiyM"],["bea"],["shchet"]],
 11:[["quran","Anbiyo, 33; Hashr, 23"],["keplerA"],["saliba"],["carroll"]],
 12:[["quran","Hoqqa, 38–39; An'om, 103"],["galileyS"],["haysamM"],["openastro"]],
 13:[["quran","Yunus, 101; Nur, 35"],["kirchhoff"],["webb"],["openastro"]]
});
AST.GLOSS.push(
 ["Astronomik birlik","Yer bilan Quyosh orasidagi o'rtacha masofa: 149,6 mln km. (Astronomiya, 11)"],
 ["Ellips","Cho'zinchoq doira; sayyoralar yo'lining shakli. (Astronomiya, 11)"],
 ["Infraqizil nur","Qizildan uzunroq to'lqinli, ko'zga ko'rinmas issiqlik nuri. (Astronomiya, 13)"],
 ["Orbita","Osmon jismining boshqasi atrofidagi yo'li. (Astronomiya, 11)"],
 ["Rasadxona","Osmonni kuzatish binosi. (Astronomiya, 10)"],
 ["Spektr","Nurning ranglarga (to'lqin uzunliklariga) ajralgan ko'rinishi. (Astronomiya, 13)"],
 ["Teleskop","Uzoqdan kelgan nurni yig'ib, tasvir beradigan asbob. (Astronomiya, 12)"],
 ["Usturlob","Yoritqich balandligini o'lchaydigan va osmon xaritasi bor gardishsimon asbob. (Astronomiya, 9)"],
 ["Zij","Osmon jismlari jadvallari to'plami. (Astronomiya, 9)"]
);
})();
