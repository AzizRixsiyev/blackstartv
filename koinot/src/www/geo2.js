// Geografiya kitobi — II bo'lim: Tosh va olov (8–14-darslar)
(function(){
const B1="Boshlanishi", KI="Geografiya", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=GEO.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const AS=(n,t)=>`<a href="#astro/dars-${n}">${t}</a>`, KM=(n,t)=>`<a href="#kimyo/dars-${n}">${t}</a>`;
const L=GEO.LESSONS, E=GEO.EXTRAS;
Object.assign(GEO.NAMES,{
  8:["الْمَتِينُ","Al-Matin","Quvvati mustahkam, hech narsa charchatmaydigan"],
  9:["السَّلَامُ","As-Salom","Omonlik va tinchlik manbai"],
  10:["الْوَاحِدُ الْقَهَّارُ","Al-Vohid, Al-Qahhor","Yagona va hamma narsa ustidan g'olib"],
  11:["الْعَزِيزُ الْغَفُورُ","Al-Aziz, Al-G'afur","Qudratli va kechiruvchi"],
  12:["الزَّارِعُ","Az-Zori'","Urug'ni undiruvchi, ekinni ko'kartiruvchi"],
  13:["الْغَنِيُّ الْحَلِيمُ","Al-G'aniy, Al-Halim","Hech kimga muhtoj emas va shoshilmaydi"],
  14:["النَّافِعُ","An-Nofi'","Foyda beruvchi; foydali narsani qoldiruvchi"]
});
for(let n=8;n<=14;n++) GEO.SECTIONS[1].l.find(x=>x[0]===n)[2]=GEO.NAMES[n][1];

// ================= 8-dars =================
L[8]={ title:"Tog' qanday ko'tariladi?", parts:[
 {lbl:B1, h:"Cho'qqidagi chig'anoq", html:`
  <p>Himolayning eng tepasidagi toshni sindirsangiz, ichidan <b>dengiz jonivorlari</b> qoldig'i chiqadi. Chomolungma cho'qqisi okean tubida cho'kkan ohaktoshdan iborat! Bizning Chimyon va Hisor tog'larida ham chig'anoq topish mumkin.</p>
  <p>Ming yil avval <b>Ibn Sino</b> buni ko'rib, xulosa qilgan: bu yerlar qachondir suv ostida bo'lgan. Tog'lar ikki sababdan paydo bo'ladi, deb yozgan u: yo yerning kuchli harakatidan ko'tariladi, yo suv va shamol atrofini yemirib, qattiq joyi qoladi. Va qo'shib qo'ygan: bunga <b>juda uzoq vaqt</b> ketgan. Yevropa bu fikrga yetti yuz yildan keyin keldi.</p>`},
 {lbl:KI, h:"Gilamni itaring", html:`
  <p>Polda yotgan gilamning ikki chetidan itaring: o'rtasi burma bo'lib ko'tariladi. Hindiston Osiyoni shunday itaryapti (6-dars). Tosh ham sekin va kuchli bosimda <b>bukiladi</b>. Chimyonga chiqsangiz, yo'l chetidagi qoyada egilgan qatlamlarni ko'zingiz bilan ko'rasiz.</p>
  <ul><li><b>Burmali tog'</b> — Himolay, Alp;</li><li><b>Palaxsali tog'</b> — yoriq bo'ylab butun bo'lak ko'tarilgan: Tyanshan asosan shunday yangilangan;</li><li><b>Vulqon tog'i</b> — Fudzi, Kilimanjaro.</li></ul>
  <p>Yosh tog' o'tkir va baland, qarigani yumaloq va past. Ural bir paytlar baland bo'lgan, bugun esa tepaliklar. Tog'ning <b>ajini</b> bizniki bilan teskari: yoshligida ko'p, qariganda silliq.</p>`},
 {lbl:KI, h:"Ko'rinmaydigan yarmi", html:`
  <p>1850-yillarda Hindistonda o'lchovchilar jumboqqa duch keldi. Ulkan Himolay ip uchidagi toshchani (shoqulni) o'ziga tortishi kerak, lekin <b>kutilganidan ancha kam</b> tortdi. Go'yo tog' ichi bo'shdek. Javobi: tog' ostida yengil tosh juda chuqur botib turibdi va og'ir mantiyaning o'rnini egallagan. Ya'ni tog'ning <b>ildizi</b> bor.</p>
  <p>Suvdagi muz yoki yog'ochdek: qancha qalin bo'lsa, shuncha chuqur botadi. Tibet ostida po'stloq 70 kilometr, tekislikda 35–40. Tepasi yemirilsa, yengillashib, <b>yana ko'tariladi</b>.</p>
  <p>Tajribada tog'ni qalinlashtiring va ildiziga qarang.</p>`},
 {lbl:CH, h:"Qoziqlar", html:`
  ${AR("أَلَمْ نَجْعَلِ الْأَرْضَ مِهَادًا ۝ وَالْجِبَالَ أَوْتَادًا")}
  <p><b>Ma'nosi:</b> Yerni to'shak qilib qo'ymadikmi? Tog'larni esa qoziqlar? <span class="src">— Naba, 6–7</span></p>
  <p>Chodir qozig'ining katta qismi <b>yer ostida</b> bo'ladi. Tog' ildizini bilgan odam bu so'zda to'xtab qoladi va bu go'zal moslik. Lekin ikki narsani halol aytaylik. Mufassirlar qoziqni <b>barqarorlik</b> ma'nosida tushungan. «Tog'lar zilzilani to'xtatadi» degan ilmiy da'vo esa to'g'ri emas: kuchli zilzilalarning ko'pi aynan tog'li o'lkalarda bo'ladi.</p>
  <p>Oyatni o'zimiz qo'shgan da'vodan himoya qilishimiz kerak. Qozig'i ko'rinmaydigan chodirda uxlayotgan odamga esa bitta savol qoladi: kim qoqqan?</p>`},
 {lbl:D, h:"Poyga: ko'tarilish va yemirilish", deep:true, html:`
  <p>Himolay yiliga 5–10 millimetr ko'tariladi, daryo va muzlar esa deyarli shuncha yemiradi. Hosil bo'lgan loy Gang va Brahmaputra orqali dengizga ketib, Bengal ko'rfazida qalinligi <b>o'n kilometrdan ortiq</b> cho'kindi hosil qilgan. Bangladesh Himolay kukunidan yasalgan mamlakat.</p>
  <p>Tog' cheksiz o'solmaydi: taxminan 9–10 kilometrdan oshsa, tagidagi tosh o'z og'irligini ko'tarolmay oqa boshlaydi. Marsda tortishish kuchsiz, shuning uchun u yerda 22 kilometrli tog' bor (${AS(18,"Mars")}).</p>
  <p>Tog'lar suv minorasi ham: dunyo aholisining har to'rtinchisi tog'dan tushgan suvni ichadi. Bizda deyarli <b>hammamiz</b>.</p>
  <p>Shimoliy Yevropa 10 ming yil oldin erigan muz og'irligidan qutulib, hali ham ko'tarilyapti: Finlyandiya har yili dengizdan bir necha kvadrat kilometr yangi yer «oladi».</p>`},
 {lbl:X, h:"Charchamaydigan quvvat", html:`
  <p>Tog'ni million yil itarib turish uchun qanday kuch kerak? Biz bir yaxshi odatni uch hafta ushlab turolmaymiz.</p>
  ${AR("إِنَّ اللَّهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ")}
  <p><b>Ma'nosi:</b> Albatta, Allohning O'zi rizq beruvchi, quvvat egasi va mustahkamdir. <span class="src">— Zoriyot, 58</span></p>
  ${NM(8)}
  <p>Tog'ga chiqsangiz, sindirilgan toshning ichiga qarang. Balki bir chig'anoq sizni <b>dengizning tubi</b> cho'qqiga aylanishi mumkinligiga ishontirar.</p>`}
 ],
 quiz:[
  {q:"Chomolungma cho'qqisi nimadan iborat?", o:["Lava","Okean tubida cho'kkan ohaktosh","Muz","Oltin"], a:1},
  {q:"Tog' «ildizi» nima?", o:["Daraxt ildizi","Tog' ostida chuqur botib turgan yengil po'stloq","G'or","Vulqon"], a:1},
  {q:"Ibn Sino tog' paydo bo'lishi haqida nima degan?", o:["Bir kechada chiqqan","Yer harakatidan yoki atrofi yemirilishidan, uzoq vaqtda","Osmondan tushgan","Odamlar yasagan"], a:1},
  {q:"Qari tog' qanday ko'rinadi?", o:["O'tkir va baland","Yumaloq va past","Oq","Qizil"], a:1},
  {q:"«Tog'lar zilzilani to'xtatadi» degan gap to'g'rimi?", o:["Ha","Yo'q, zilzilalarning ko'pi tog'li o'lkalarda bo'ladi","Faqat Osiyoda","Faqat qishda"], a:1}],
 think:"Sizni hozir ikki tomondan itarayotgan bosim nimani ko'tarayotgan bo'lishi mumkin?"
};
E[8]={ sim:{after:2,id:'gMount'}, share:{quote:"Tog'ning ajini teskari: yoshligida ko'p, qariganda silliq.", ar:"وَالْجِبَالَ أَوْتَادًا", mean:"«Tog'larni qoziqlar qilib qo'ymadikmi?» — Naba, 7"} };

// ================= 9-dars =================
L[9]={ title:"Zilzila", parts:[
 {lbl:B1, h:"Soat 5 dan 23 daqiqa o'tganda", html:`
  <p>1966-yil 26-aprel tongi. Toshkent uxlayapti. Birdan yer ostidan gumburlash keldi va bir necha soniyada eski shaharning paxsa uylari o'tirib qoldi. Kuchi dunyo o'lchovida <b>o'rtacha</b> edi: 5,2. Lekin o'chog'i shaharning naq tagida, bor-yo'g'i sakkiz kilometrcha chuqurlikda edi.</p>
  <p>Uch yuz mingga yaqin odam boshpanasiz qoldi. Marhumlar oz bo'ldi: ko'pchilik uylar bir qavatli, zarba esa <b>tikkasiga</b> bo'lgan. Keyin butun mamlakatdan quruvchilar keldi, hovlilarda chodirlar, umumiy qozonlar. Bobolaringizdan so'rang: o'sha bahorni ular qo'rquv bilan emas, <b>hamjihatlik</b> bilan eslaydi.</p>`},
 {lbl:KI, h:"Bukilgan tayoq", html:`
  <p>Quruq shoxni asta buking. Bukiladi, bukiladi va — <b>qars!</b> Plitalar ham yuzlab yil bir-birini itaradi, yoriq esa ishqalanib, tishlashib turadi. Bir kuni tishlashi yetmaydi va bir necha soniyada metrlab siljiydi. Yig'ilgan kuch to'lqin bo'lib tarqaladi.</p>
  <p>Avval tez, lekin yumshoq <b>birinchi to'lqin</b> keladi: tovushdek, gumburlab. Keyin sekinroq, lekin xavfli <b>ikkinchisi</b>: yonga silkitadi. Oradagi soniyalar o'choqqacha bo'lgan masofani aytadi va bu — sizning <b>vaqtingiz</b>.</p>
  <p><b>Magnituda</b> portlash kuchini aytadi, bitta son. Har bir birlik energiyani <b>32 marta</b> oshiradi. <b>Ball</b> esa aynan sizning ko'changizda qanday silkinganini. Bir zilzilaning magnitudasi bitta, bali har joyda har xil.</p>`},
 {lbl:KI, h:"Zilzila emas, bino o'ldiradi", html:`
  <p>Har bir binoning o'z <b>tebranish maromi</b> bor, belanchakdek. Yer shu maromda silkitsa, bino tobora kuchliroq chayqaladi: <b>rezonans</b>. Past uy tez silkinishdan, baland bino sekin silkinishdan qo'rqadi. Yumshoq tuproq esa tebranishni kuchaytiradi. Tajribada o'z uyingizni sinab ko'ring.</p>
  <p class="note"><b>Silkinganda:</b> uyda bo'lsangiz, yugurmang. Pastga cho'king, <b>mustahkam stol ostiga</b> kiring yoki derazasiz ichki devor yoniga o'tiring, bosh va bo'yningizni yoping. Deraza, shkaf, qandildan uzoqlashing. Lift va zinaga <b>chiqmang</b>: eng ko'p jarohat shu yerda. Ko'chada bo'lsangiz, bino va simlardan ochiq joyga o'ting.</p>
  <p class="note"><b>Silkinish to'xtagach:</b> gaz va elektrni o'chiring, gugurt yoqmang, oyoq kiyim kiying, zinadan chiqing. Qaytalanishi (afterchok) mumkin. Yordam: <b>112</b> yoki <b>101</b>.</p>
  <p class="note"><b>Bugun qiling (15 daqiqa):</b> shkaf va kitob javonini devorga mahkamlang, karavot tepasidan og'ir narsani oling, oila bilan uchrashadigan joyni kelishing, eshik yoniga suv, fonar, dori va hujjat nusxasi solingan sumka qo'ying.</p>`},
 {lbl:CH, h:"«Unga nima bo'ldi?»", html:`
  ${AR("إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا ۝ وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا ۝ وَقَالَ الْإِنسَانُ مَا لَهَا")}
  <p><b>Ma'nosi:</b> Yer o'zining (dahshatli) zilzilasi bilan silkinganda, yer yuklarini chiqarganda va inson: «Unga nima bo'ldi?» deganda... <span class="src">— Zalzala, 1–3</span></p>
  <p>Bu — Qiyomat zilzilasi. Bugungi zilzilalar esa uni <b>eslatadi</b>. Har safar kimdir: «Falonchilar gunohi uchun», deydi. Bunday hukm chiqarishga haqqimiz yo'q: vayrona ostida go'daklar ham qoladi. Payg'ambarimiz (sollallohu alayhi vasallam) esa devor ostida qolib vafot etgan mo'minni <b>shahidlar</b> qatorida sanaganlar (Buxoriy, 2829).</p>
  <p>Fan «qachon?» degan savolga javob topolmagan: kun va soatini aytadigan <b>ishonchli usul yo'q</b>. «Ertaga zilzila bo'ladi» degan xabar tarqatgan odam bilmagan narsasini aytyapti. Bilganimiz — qayerda bo'lishi mumkin va qanday qurish kerak.</p>`},
 {lbl:D, h:"Yaxshi qurilgan uy", deep:true, html:`
  <p>Taqqoslang. 2010-yilda Gaitida 7,0 magnitudali zilzila yuz mingdan ortiq odamni oldi. O'sha yili Chilida <b>8,8</b> bo'ldi, energiyasi besh yuz marta ko'p. U yerda besh yuzdan ziyod odam halok bo'ldi. Farq tabiatda emas, <b>qurilish qoidasida</b>. 2023-yil Turkiya va Suriyada 50 mingdan ortiq kishi vafot etdi, ko'p bino qog'ozda «mustahkam», aslida ustuni kesilgan yoki betoni o'g'irlangan edi.</p>
  <p>Uyingiz tashuvchi ustuni yoki devorini kesib, do'kon qilish — butun podyezdning joniga qo'l urishdir.</p>
  <p>Bizning yurt faol mintaqada: Andijon (1902), Gazli (1976 va 1984) va Toshkent buni ko'rgan. Buxorodagi qadimgi ustalar g'isht devor tagiga <b>qamish qatlami</b> yoki yog'och bog'lam qo'ygan: silkinishni yumshatadi. Minorai Kalon to'qqiz asrdan beri turibdi.</p>
  <p>Telefonlar endi ogohlantiradi: birinchi to'lqinni sezib, ikkinchisidan bir necha <b>soniya</b> oldin xabar beradi. Android telefonlarda sozlamalarning «Xavfsizlik va favqulodda holatlar» bo'limidan tekshirib qo'ying.</p>`},
 {lbl:X, h:"Omonlik beruvchi", html:`
  <p>Oyoq ostidagi yer — eng ishonchli narsamiz. U ham qimirlaganda, odam tayanchini boshqa joydan izlaydi. Musibat yetganda aytiladigan so'z bor:</p>
  ${AR("الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ")}
  <p><b>Ma'nosi:</b> Ularga musibat yetganda: «Albatta, biz Allohnikimiz va, albatta, Unga qaytuvchilarmiz», deydilar. <span class="src">— Baqara, 156</span></p>
  ${NM(9)}
  <p>As-Salomning bandasi atrofiga <b>omonlik</b> tarqatadi. Bugun shkafni devorga mahkamlash ham shu ismning amali. Tuyani bog'lab, keyin tavakkul qilish — shu.</p>`}
 ],
 quiz:[
  {q:"Silkinish paytida uyda nima qilish kerak?", o:["Liftga chopish","Mustahkam stol ostiga kirib, boshni yopish","Balkonga chiqish","Derazadan sakrash"], a:1},
  {q:"Magnituda bir birlikka oshsa, energiya necha marta oshadi?", o:["2","10","32","100"], a:2},
  {q:"Zilzila kuni va soatini oldindan aytib bo'ladimi?", o:["Ha","Yo'q, ishonchli usul yo'q","Faqat yozda","Faqat yulduzlardan"], a:1},
  {q:"Binolar nega qattiqroq chayqaladi?", o:["Rang","Yer tebranishi bino maromiga mos kelganda (rezonans)","Shamol","Oy"], a:1},
  {q:"Devor ostida qolib vafot etgan mo'min hadisda kim deb sanalgan?", o:["Gunohkor","Shahid","G'arib","Hech kim"], a:1}],
 think:"Hozir atrofingizga qarang: silkinsa, birinchi nima yiqiladi? Uni bugun mahkamlay olasizmi?"
};
E[9]={ sim:{after:2,id:'gQuake'}, share:{quote:"Zilzila emas, yomon qurilgan bino o'ldiradi.", ar:"إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ", mean:"«Albatta, biz Allohnikimiz va Unga qaytuvchilarmiz» — Baqara, 156"} };

// ================= 10-dars =================
L[10]={ title:"Vulqon", parts:[
 {lbl:B1, h:"Makkajo'xori dalasida tug'ilgan tog'", html:`
  <p>1943-yil 20-fevral, Meksika. Dehqon <b>Dionisio Pulido</b> dalasini shudgorlayapti. Yer oyog'i ostida isib, vishillay boshladi, keyin yorildi va kul puflab chiqara boshladi. U yoriqni tuproq bilan yopmoqchi bo'ldi! Ertasi kuni o'sha joyda odam bo'yidan baland tepa turardi. Bir haftada — 100 metrdan ortiq. Bir yilda — <b>330 metr</b>.</p>
  <p>Parikutin vulqoni to'qqiz yil otildi va jim bo'ldi. Ikki qishloq lava ostida qoldi, faqat cherkov minorasi chiqib turibdi. Olimlar birinchi marta vulqonning <b>tug'ilishidan o'limigacha</b> ko'rdi.</p>`},
 {lbl:KI, h:"Chayqatilgan ichimlik", html:`
  <p>Yer ostidagi tosh nega eriydi? Chuqurda issiq, lekin bosim uni qisib turadi. Plitalar ajralgan joyda bosim tushadi yoki cho'kayotgan plita <b>suv</b> olib kiradi, va tosh suyuqlanadi: <b>magma</b>. Yengil bo'lgani uchun ko'tariladi. Ichida erigan gaz bor. Gazli suv qopqog'ini ochgandek.</p>
  <p>Hammasi ikki narsaga bog'liq: magma qancha <b>quyuq</b> va gaz qancha <b>ko'p</b>.</p>
  <ul><li>Suyuq + gaz oz: sokin oqadi. Gavayi. Yonidan piyoda qochsa bo'ladi.</li>
  <li>Quyuq + gaz ko'p: tiqilib qoladi va <b>portlaydi</b>. Vezuviy, Krakatau.</li></ul>
  <p>Tajribada ikkalasini o'zgartirib, vulqonni otiltiring.</p>`},
 {lbl:KI, h:"Yozsiz yil", html:`
  <p>1815-yil aprelida Indoneziyadagi <b>Tambora</b> portladi: yozma tarixdagi eng kuchlisi. Kuli va gazi osmonga chiqib, butun Yerni yupqa parda bilan o'radi. Keyingi yil Yevropada va Amerikada iyunda qor yog'di. Hosil nobud bo'ldi, ocharchilik. Bitta tog' — butun dunyoning <b>noni</b>.</p>
  <p>Eng xavflisi lava emas. Issiq kul va gaz <b>quyuni</b> soatiga yuzlab kilometr tezlikda tushadi, undan qochib bo'lmaydi. 79-yilda Pompeyni shu bosgan.</p>
  <p>Bugun yarim milliarddan ortiq odam vulqon yonida yashaydi. Nega ketmaydi? Chunki kuli chiriganda, dunyodagi eng <b>unumdor tuproqlardan</b> biriga aylanadi. O'zbekistonda faol vulqon yo'q, lekin Chotqol va Qurama tog'lari qadimgi vulqon toshlariga boy: mis va oltinimiz ham shulardan.</p>`},
 {lbl:CH, h:"Madina yonidagi olov", html:`
  <p>Payg'ambarimiz (sollallohu alayhi vasallam) shunday degan edilar:</p>
  ${AR("لاَ تَقُومُ السَّاعَةُ حَتَّى تَخْرُجَ نَارٌ مِنْ أَرْضِ الْحِجَازِ، تُضِيءُ أَعْنَاقَ الإِبِلِ بِبُصْرَى")}
  <p><b>Ma'nosi:</b> Hijoz yeridan bir olov chiqib, Busrodagi tuyalar bo'ynini yoritmaguncha, soat (qiyomat) bo'lmaydi. <span class="src">— Buxoriy, 7118</span></p>
  <p>1256-yil yozida Madina yaqinida yer silkindi va uch oycha lava otildi. Kechasi shahar ko'chalari yorishdi. O'sha paytda yashagan <b>Abu Shoma</b> Madinadan kelgan xatlarni kitobiga ko'chirgan, imom Navaviy va Qurtubiy ham aynan shu voqeani hadis bilan bog'lagan. Busro Suriyada, u yerda ham yorug'lik ko'rilgani haqida guvohliklar yozilgan. Lava oqimi bugun ham <b>yo'ldoshdan ko'rinadi</b>.</p>
  <p>Bu galgi moslik internet taxmini emas: voqeani <b>o'z davri ulamolari</b> yozgan, izini geologlar o'lchagan. Dalil bilan taxminning farqi shunda.</p>`},
 {lbl:D, h:"Eng baland ovoz", deep:true, html:`
  <p>1883-yilda <b>Krakatau</b> portlashi 4800 kilometr naridagi orolda to'p ovozidek eshitilgan: Toshkentdan Londongacha bo'lgan masofaga yaqin. Havo zarbasi Yerni bir necha marta aylanib o'tgan. To'lqindan 36 ming kishi halok bo'lgan.</p>
  <p>1991-yilda Filippindagi Pinatubo portlashidan oldin olimlar belgilarni o'qib, <b>o'n minglab</b> odamni ko'chirishga ulgurdi. Zilziladan farqli, vulqon ko'pincha oldindan ogohlantiradi: mayda silkinishlar, yer shishishi, gaz.</p>
  <p>Vulqonlarning ko'pi Tinch okean atrofidagi <b>«olov halqasi»</b>da. Eng ko'pi esa suv ostida, biz ularni ko'rmaymiz ham. Gavayi orollari — okean tubidan ko'tarilgan vulqonlar cho'qqisi.</p>
  <p>Qiziq tomoni: qadimgi Yerga havo va suvning bir qismini aynan vulqonlar chiqargan. Vayron qiluvchi olov <b>nafasimizning</b> ham boshlanishi.</p>`},
 {lbl:X, h:"Yagona g'olib", html:`
  <p>Dionisio yoriqni tuproq bilan yopmoqchi bo'lgan edi. Kulgili, lekin tanish: biz ham o'zimizdan katta narsani shunday yopmoqchi bo'lamiz. Keyin esa bir qadam orqaga chekinib, qaraymiz.</p>
  ${AR("قُلِ اللَّهُ خَالِقُ كُلِّ شَيْءٍ وَهُوَ الْوَاحِدُ الْقَهَّارُ")}
  <p><b>Ma'nosi:</b> Ayting: «Alloh har narsani yaratuvchidir. U yagona va (hamma narsa ustidan) g'olibdir». <span class="src">— Ra'd, 16</span></p>
  ${NM(10)}
  <p>G'azab ham magma: quyuqlashib, gazi yig'ilsa, portlaydi. Uni <b>kichik-kichik</b> chiqarib turing: gapiring, tahorat oling, yuring.</p>`}
 ],
 quiz:[
  {q:"Vulqon qachon kuchli portlaydi?", o:["Magma suyuq, gazi oz bo'lsa","Magma quyuq, gazi ko'p bo'lsa","Yomg'ir yog'sa","Sovuq bo'lsa"], a:1},
  {q:"1815-yilgi Tambora portlashi nimaga olib keldi?", o:["Issiq qish","Yozsiz yil va ocharchilik","Yangi qit'a","Hech narsa"], a:1},
  {q:"Odamlar nega vulqon yonida yashaydi?", o:["Issiq uchun","Tuprog'i juda unumdor","Bilmaydi","Oltin uchun"], a:1},
  {q:"Madina yaqinidagi 1256-yilgi olovni kim yozib qoldirgan?", o:["O'z davri ulamolari, masalan, Abu Shoma","Hech kim","Kolumb","Faqat internet"], a:0},
  {q:"Vulqon zilziladan nimasi bilan farq qiladi?", o:["Ko'pincha oldindan belgi beradi","Doim kechasi bo'ladi","Xavfsiz","Faqat orollarda"], a:0}],
 think:"Ichingizda yig'ilayotgan «gaz» nima? Uni portlashdan oldin qanday chiqarasiz?"
};
E[10]={ sim:{after:1,id:'gVolc'}, share:{quote:"G'azab ham magma: quyuqlashib, gazi yig'ilsa, portlaydi.", ar:"وَهُوَ الْوَاحِدُ الْقَهَّارُ", mean:"«U yagona va g'olibdir» — Ra'd, 16"} };

// ================= 11-dars =================
L[11]={ title:"Toshlar daftari", parts:[
 {lbl:B1, h:"Vaqt qa'riga qaragandek", html:`
  <p>1788-yil, Shotlandiya qirg'og'i. Dehqon va olim <b>Jeyms Xatton</b> ikki do'stini qayiqda bir qoyaga olib keldi. Pastda tik turgan kulrang qatlamlar, ularning ustida yotiq qizil qatlamlar. Do'stlaridan biri keyin yozadi: vaqtning tubsiz qa'riga bunchalik uzoq qarashdan <b>boshimiz aylandi</b>.</p>
  <p>Nega? Chunki shu bitta qoyada butun hikoya bor: loy dengiz tubiga cho'kkan, toshga aylangan, ko'tarilib, tikka turib qolgan, tepasi yemirilgan, yana suv bosgan, ustiga yangi qatlam yotgan. Har bosqichga <b>millionlab yil</b>. Tosh jim turadi, lekin yozib boradi.</p>`},
 {lbl:KI, h:"Uch oila", html:`
  <ul><li><b>Otqindi</b> — olovdan. Yer ostida sekin sovisa, yirik donali <b>granit</b>. Yuzada tez sovisa, mayda <b>bazalt</b>.</li>
  <li><b>Cho'kindi</b> — suvdan. Qum — qumtosh, loy — slanes, chig'anoqlar — <b>ohaktosh</b>. Qatlam-qatlam bo'ladi, ichida qoldiqlar uchraydi.</li>
  <li><b>O'zgargan</b> — bosim va issiqdan. Ohaktosh qisilib-qizisa, <b>marmar</b> bo'ladi: Navoiydagi mashhur G'ozg'on marmari ham shunday.</li></ul>
  <p>Eng chiroylisi: ular bir-biriga <b>aylanadi</b>. Granit yemirilib qum, qum qotib qumtosh, qumtosh qizib kvarsit, u erib yana magma. Boshi ham, oxiri ham yo'q aylana. Tajribada bitta toshni butun aylanadan o'tkazing.</p>`},
 {lbl:KI, h:"Qo'lingizdagi toshni o'qing", html:`
  <ul><li>Yaltiroq donalari ko'rinsa — sekin sovigan, chuqurdan chiqqan.</li>
  <li>Qatlami bo'lsa — suv yoki shamol yotqizgan. Pastki qatlam odatda <b>eskiroq</b>.</li>
  <li>Yumaloq bo'lsa — daryo dumalatgan. Qirrali bo'lsa — yaqindan tushgan.</li>
  <li>Sirka tomizganda pufaklasa — <b>ohaktosh</b> (${KM(15,"kislota darsi")}ga o'xshash hodisa).</li>
  <li>Teshik-teshik va yengil bo'lsa — lava ko'pigi. Hammomdagi oyoq toshi.</li></ul>
  <p>Toshning yoshini undagi uran asta qo'rg'oshinga aylanishidan o'lchaymiz: tabiatning qum soati. Yerdagi eng qadimgi mineral donasi — Avstraliyadagi sirkon, <b>4,4 milliard</b> yosh. Yerning o'zi 4,54.</p>`},
 {lbl:CH, h:"Oq, qizil va qop-qora", html:`
  ${AR("وَمِنَ الْجِبَالِ جُدَدٌ بِيضٌ وَحُمْرٌ مُّخْتَلِفٌ أَلْوَانُهَا وَغَرَابِيبُ سُودٌ")}
  <p><b>Ma'nosi:</b> Tog'larda ham oq, qizil, turli rangdagi yo'l-yo'l qatlamlar va qop-qora (toshlar) bor. <span class="src">— Fotir, 27</span></p>
  <p>«Judad» — tog'dagi yo'llar, chiziqlar. Geolog bu oyatni o'qib, rangni <b>o'qiy</b> boshlaydi: qizil — zanglagan temir, kislorodli davr. Qora — uglerod, botqoq yoki chuqur dengiz. Oq — tuz, ohak yoki gips: qurigan dengiz.</p>
  <p>Tosh qaysi davrda qanday hosil bo'lganini aytadi. Lekin oyat rang haqida gapirib turib, birdan boshqa narsaga o'tadi. Nimaga? Buni xulosada ko'ramiz.</p>`},
 {lbl:D, h:"Bobolarimiz va toshlar", deep:true, html:`
  <p><b>Beruniy</b> «Mineralogiya» kitobida ellikdan ortiq mineral va metallni tasvirlab, o'n sakkiztasining <b>solishtirma og'irligini</b> o'lchagan. Natijalari bugungisiga hayratli yaqin. Asbobi oddiy: to'la idish, tosh va toshib chiqqan suv. Soxta javohirni ham shu yo'l bilan ajratgan.</p>
  <p>Badaxshon la'li va lojuvardi ming yillar davomida Misr va Bobilga borgan. Ulug'bek madrasasidagi ko'k koshinlar rangi ham toshdan: kobalt va lojuvarddan.</p>
  <p>Yer tarixini bitta kunga sig'dirsak, toshlarda dinozavrlar 22:45 da ko'rinadi, odam esa oxirgi <b>bir necha soniyada</b>. Shu soniyada biz toshga yangi qatlam qo'shyapmiz: plastik, beton, radioaktiv chang. Kelajak geologi bizni shundan taniydi.</p>
  <p>Qoldiqlar kamdan-kam saqlanadi: tirik jonning millionlab qismidan bittasi. Daftarning ko'p varag'i <b>yo'qolgan</b>.</p>`},
 {lbl:X, h:"Kim qo'rqadi?", html:`
  <p>Rang-barang tog'lar, odamlar, jonzotlar... va oyat shu yerda burilib, kutilmagan xulosa qiladi:</p>
  ${AR("إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ ۗ إِنَّ اللَّهَ عَزِيزٌ غَفُورٌ")}
  <p><b>Ma'nosi:</b> Allohdan bandalari ichida faqat olimlar(gina haqiqiy) qo'rqadi. Albatta, Alloh qudratli va kechiruvchidir. <span class="src">— Fotir, 28</span></p>
  <p>Toshlar haqidagi gapdan keyin olim! Bu — ko'p yodlagan emas, <b>ko'rib ta'sirlangan</b> odam. Xattonning do'stini boshi aylantirgan o'sha his.</p>
  ${NM(11)}
  <p>Bugun yo'ldan bitta tosh oling. Unga besh daqiqa qarang: qayerdan kelgan, nimani ko'rgan? U sizdan <b>milliard yil</b> katta bo'lishi mumkin.</p>`}
 ],
 quiz:[
  {q:"Ohaktosh bosim va issiqda nimaga aylanadi?", o:["Granitga","Marmarga","Qumga","Oltinga"], a:1},
  {q:"Granit donalari nega yirik?", o:["Tez sovigan","Yer ostida sekin sovigan","Suvda yuvilgan","Shamoldan"], a:1},
  {q:"Qatlamlarda qaysi biri odatda eskiroq?", o:["Eng ustki","Eng pastki","O'rtadagi","Hammasi bir xil"], a:1},
  {q:"Beruniy javohirlarni nimasi bilan ajratgan?", o:["Rangi bilangina","Solishtirma og'irligi","Narxi","Hidi"], a:1},
  {q:"Tog'dagi qizil rang ko'pincha nimadan?", o:["Zanglagan temirdan","Olovdan","Bo'yoqdan","Oltindan"], a:0}],
 think:"Hayotingiz daftarida qaysi qatlam eng qiyin davrda yotqizilgan? Undan keyin ustiga nima qurildi?"
};
E[11]={ sim:{after:1,id:'gRock'}, share:{quote:"Tosh jim turadi, lekin yozib boradi.", ar:"إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ", mean:"«Allohdan bandalari ichida olimlargina (haqiqiy) qo'rqadi» — Fotir, 28"} };

// ================= 12-dars =================
L[12]={ title:"Tuproq", parts:[
 {lbl:B1, h:"Qora yakshanba", html:`
  <p>1935-yil 14-aprel, Amerika. Tushdan keyin ufqdan qop-qora devor keldi: balandligi ikki kilometr. Bu bo'ron emas, <b>dalalarning o'zi</b> edi. Odam qo'lini ko'rolmay qoldi, qushlar qochib, holdan toydi. O'n yil oldin dehqonlar u yerdagi asrlik o'tloqni ag'darib, bug'doy ekkan, qurg'oqchilik kelganda esa tuproqni ushlaydigan <b>ildiz qolmagan</b> edi.</p>
  <p>Ikki yarim million odam ko'chib ketdi. Olim Xyu Bennet Vashingtonda senatorlarga gapirayotganda, chang poytaxtga ham yetib keldi. U derazani ko'rsatdi: «Mana, janoblar, men aytgan narsa». Qonun qabul qilindi.</p>`},
 {lbl:KI, h:"Tirik mato", html:`
  <p>Tuproq — kukun bo'lgan tosh emas. Yarmi mineral, chorak qismi suv, chorak qismi havo, bir necha foizi <b>chirindi</b>. Bitta choy qoshig'ida milliardga yaqin bakteriya bor. Yomg'irdan keyingi o'sha yoqimli hidni ham bakteriyalar chiqaradi.</p>
  <p>Bir santimetr tuproq hosil bo'lishiga o'rtacha <b>yuz yildan bir necha yuz yilgacha</b> ketadi. Bitta kuchli sel uni bir soatda olib ketadi. Shuning uchun tuproqni inson umri o'lchovida <b>tiklanmaydigan</b> boylik deyishadi.</p>
  <p>Darvin umrining oxirgi kitobini <b>chuvalchangga</b> bag'ishladi: ular bir gektarda yiliga tonnalab tuproqni tanasidan o'tkazib, yumshatadi. Bobodehqon ham bilardi: chuvalchangi bor yer — tirik yer.</p>`},
 {lbl:KI, h:"Qum, loy va ular orasi", html:`
  <p>Bir siqim nam tuproqni kaftingizda eshib ko'ring. Sochilib ketsa — <b>qum</b>: suv darrov o'tib ketadi. Ipdek cho'zilsa — <b>loy</b>: suvni tutadi, lekin ildizni bo'g'adi. Eng yaxshisi — <b>soz tuproq</b>, uchalasining aralashmasi. Tajribada o'z tuprog'ingizni aralashtirib, suv quying.</p>
  <p>Bizning katta dardimiz — <b>sho'rlanish</b>. Sug'oriladigan yerlarimizning yarmiga yaqini turli darajada sho'rlangan. Ko'p suv quyilsa, yer osti suvi ko'tariladi, bug'lanadi, tuzini esa <b>yuzada qoldiradi</b>. Dalaga ko'proq suv berish har doim ham yordam emas.</p>
  <p class="note"><b>Hovlingiz uchun:</b> barg va o't chiqitini yoqmang, kompost qiling. Yalang'och yerni barg yoki somon bilan yoping: suvni saqlaydi. Har yili bir joyga bir xil ekin ekmang. Kunduzi emas, kechqurun yoki tongda sug'oring.</p>`},
 {lbl:CH, h:"Yaxshi yer", html:`
  ${AR("وَالْبَلَدُ الطَّيِّبُ يَخْرُجُ نَبَاتُهُ بِإِذْنِ رَبِّهِ ۖ وَالَّذِي خَبُثَ لَا يَخْرُجُ إِلَّا نَكِدًا")}
  <p><b>Ma'nosi:</b> Yaxshi yerning o'simligi Robbining izni bilan (mo'l) chiqadi. Yomonidan esa faqat arang, ozgina chiqadi. <span class="src">— A'rof, 58</span></p>
  <p>Mufassirlar buni <b>qalbga</b> misol deydi: bir xil yomg'ir ikki yerga yog'adi, biri ko'karadi, biri yo'q. Yomg'ir — nasihat, tuproq — tinglovchi. Muammo ko'pincha yomg'irda emas.</p>
  <p>Agronom tuproqni laboratoriyada tahlil qiladi. Quruq donning ichida nima <b>uyg'onib</b>, yorug'lik qayoqda ekanini bilib, tepaga intilishini esa hayrat bilan kuzatadi. Kimyosini aytamiz, uyg'onishning o'zi hamon mo'jizaday ko'rinadi.</p>`},
 {lbl:D, h:"Oyoq ostidagi uglerod", deep:true, html:`
  <p>Tuproqda butun havodagidan <b>ikki-uch marta ko'p uglerod</b> yotibdi. Chirindi kamaysa, u havoga chiqadi, ko'paysa, yerga qaytadi. Demak, sog'lom dala iqlimga ham yordam beradi.</p>
  <p>Ukraina va Qozog'istonning shimolidagi <b>qora tuproq</b> qalinligi bir metrgacha. Bizda asosan bo'z tuproq: chirindisi oz, lekin mineralga boy, suv va mehnat bersangiz, saxiy.</p>
  <p>Dunyoda har yili o'n milliardlab tonna unumdor tuproq yo'qoladi deb baholanadi. Bug'doyzor, uy va yo'l ostida qolgani esa <b>butunlay</b> ketadi. Eng yaxshi yerga qurilish qilib, non uchun yomon yerga chiqish — keyingi avloddan olingan qarz.</p>
  <p>Zarafshon va Farg'ona dehqonlari asrlar davomida daryo loyqasini dalaga yotqizib, <b>o'zi tuproq yasagan</b>. Ba'zi vohalarda bunday madaniy qatlam ikki-uch metr.</p>`},
 {lbl:X, h:"Kim undiradi?", html:`
  ${AR("أَفَرَأَيْتُم مَّا تَحْرُثُونَ ۝ أَأَنتُمْ تَزْرَعُونَهُ أَمْ نَحْنُ الزَّارِعُونَ")}
  <p><b>Ma'nosi:</b> Ekayotgan narsangizni ko'rdingizmi? Uni siz undirasizmi yoki undiruvchi Bizmizmi? <span class="src">— Voqea, 63–64</span></p>
  <p>Dehqon ag'daradi, ekadi, suv beradi. <b>Undirmaydi.</b> Shuning uchun u kechasi xotirjam uxlay oladi. Ota-ona, ustoz ham shunday: ekamiz, sug'oramiz, ko'karishini esa Undan so'raymiz.</p>
  ${NM(12)}
  <p>Siz ham ekib ko'ring, hatto balkondagi tuvakka bo'lsa ham. Payg'ambarimiz (sollallohu alayhi vasallam) aytadilar: musulmon ekkan narsadan qush, odam yoki hayvon yesa, unga <b>sadaqa</b> bo'ladi (Buxoriy, 2320).</p>`}
 ],
 quiz:[
  {q:"1935-yilgi «Qora yakshanba»ga nima sabab bo'lgan?", o:["Vulqon","O'tloq ag'darilib, tuproqni ushlaydigan ildiz qolmagani","Zilzila","Urush"], a:1},
  {q:"Bir santimetr tuproq taxminan qancha vaqtda hosil bo'ladi?", o:["Bir oyda","Bir yilda","Yuz yil va undan ortiqda","Bir kunda"], a:2},
  {q:"Ortiqcha sug'orish nega sho'rlantiradi?", o:["Suv tuzli","Yer osti suvi ko'tarilib bug'lanadi, tuzi yuzada qoladi","O'g'itdan","Shamoldan"], a:1},
  {q:"Nam tuproq kaftda ipdek cho'zilsa, bu nima?", o:["Qum","Loy","Shag'al","Kul"], a:1},
  {q:"Yaxshi yer misolini mufassirlar nimaga o'xshatgan?", o:["Uyga","Qalbga","Oltinga","Kitobga"], a:1}],
 think:"Eshitgan nasihatlaringiz qaysi yerga tushyapti: qum, loy yoki soz tuproqqami?"
};
E[12]={ sim:{after:2,id:'gSoil'}, share:{quote:"Bir xil yomg'ir ikki yerga yog'adi. Muammo ko'pincha yomg'irda emas.", ar:"أَأَنتُمْ تَزْرَعُونَهُ أَمْ نَحْنُ الزَّارِعُونَ", mean:"«Uni siz undirasizmi yoki undiruvchi Bizmizmi?» — Voqea, 64"} };

// ================= 13-dars =================
L[13]={ title:"Shamol va suv: ikki haykaltarosh", parts:[
 {lbl:B1, h:"Noma'lum daryoga tushgan qayiqlar", html:`
  <p>1869-yil yozi. Bir qo'lini urushda yo'qotgan geolog <b>Jon Pauell</b> to'qqiz kishi va to'rt yog'och qayiq bilan noma'lum daryoga tushdi. Xaritada u yer oq dog' edi. Ikki yonda tik devor ko'tarilib boraverdi: yuz metr, besh yuz, bir yarim kilometr. Osmon ingichka tasma bo'lib qoldi. Pauell devorga qarab, tosh kitobni <b>varaqlab</b> borardi: har kilometrda yuz million yil orqaga.</p>
  <p>Buyuk Kanyonni kim o'ygan? Dinamit emas, zilzila ham emas. Pastda, sariq loyqa bo'lib oqayotgan <b>suv</b>. Unga besh-olti million yil kerak bo'lgan, xolos.</p>`},
 {lbl:KI, h:"Suvning tishi — qum", html:`
  <p>Toza suv toshni sekin eritadi. Lekin ichida <b>qum</b> bo'lsa, u qumqog'ozga aylanadi. Sharsharaning tagida aylanib yurgan shag'al qozondek chuqur o'yadi. Suv ikki marta tez oqsa, ko'tara oladigan toshi ikki marta emas, <b>o'nlab marta</b> og'irlashadi: sel shuning uchun uydek xarsangni olib ketadi.</p>
  <p>Yana bir usul — <b>muz</b>. Yoriqqa kirgan suv muzlasa, 9 foiz kengayadi va qoyani yoradi. Tog'da kechasi «qars» etgan tovush — shu. Daraxt ildizi ham sekin-asta xuddi shunday qiladi.</p>
  <p>Tajribada yomg'ir yog'diring va million yillarni bir daqiqada ko'ring.</p>`},
 {lbl:KI, h:"Shamolning ishi", html:`
  <p>Shamol qumni bir metrdan baland ko'tarolmaydi. Shuning uchun cho'ldagi qoyalar <b>qo'ziqorindek</b>: tagi yeyilgan, tepasi keng. Barxan esa yuradi: qum yotiq tomonidan dumalab chiqadi, tik tomonidan sirpanib tushadi va butun tepalik yiliga metrlab <b>ko'chadi</b>. Qizilqumda qishloq va yo'llarni saqsovul shundan saqlaydi.</p>
  <p>Eng mayda chang esa uzoqqa uchadi. Sahroi Kabir changi okeandan o'tib, <b>Amazon o'rmonini</b> fosfor bilan oziqlantiradi. Bir joyning yo'qotishi — boshqa joyning rizqi.</p>
  <p class="note"><b>Selda:</b> tog'da osmon qorayib, soy suvi birdan loyqalansa yoki guvillash eshitilsa, soy bo'ylab yugurmang, darrov <b>yonbag'irga, yuqoriga</b> chiqing. Quruq soy tubiga chodir tikmang. Suv bosgan yo'ldan mashinada o'tmang: yarim metrli oqim yengil mashinani suradi.</p>`},
 {lbl:CH, h:"Silliq tosh ustidagi tuproq", html:`
  <p>Qur'on eroziyani bitta jumlada chizadi, lekin tosh haqida emas, <b>riyo</b> haqida:</p>
  ${AR("فَمَثَلُهُ كَمَثَلِ صَفْوَانٍ عَلَيْهِ تُرَابٌ فَأَصَابَهُ وَابِلٌ فَتَرَكَهُ صَلْدًا")}
  <p><b>Ma'nosi:</b> U ustida (yupqa) tuproq bo'lgan silliq toshga o'xshaydi: kuchli yomg'ir quyib, uni yalang'och holda qoldiradi. <span class="src">— Baqara, 264</span></p>
  <p>Berganini minnat qilgan yoki odamlar ko'rsin deb bergan kishi misoli shu. Tashqaridan qarasangiz — yer, eksa bo'ladi. Bitta yomg'ir esa fosh qiladi: ostida <b>ildiz tutgan hech narsa yo'q</b> edi.</p>
  <p>Geolog tuproq qalinligini o'lchaydi. Amalning qalinligini esa faqat yomg'ir ko'rsatadi.</p>`},
 {lbl:D, h:"Ikki yil turib, bir kechada", deep:true, html:`
  <p>Yemirilish tekis yurmaydi. Daryo yillab deyarli hech narsa qilmaydi, keyin bitta katta toshqinda <b>o'n yillik ishni</b> qiladi. Tog'lar tabiiy ravishda ming yilda 10 santimetrdan bir metrgacha pasayadi. Haydalgan yalang'och dala esa o'nlab marta tezroq yemiriladi.</p>
  <p>Bizdagi yumshoq <b>lyoss</b> tuprog'i — muzlik davrida shamol keltirgan chang. Quruqda mustahkam, unda g'or uylar ham o'yilgan, namlansa, o'tirib ketadi: jarlar va ko'chkilar shundan. Bahorda Ohangaron va Surxon yonbag'irlarida ko'chki xavfi ko'payadi.</p>
  <p>To'g'on daryoning loyini ushlab qoladi: ombor to'lib boradi, pastdagi delta esa «ovqatsiz» qolib, kichrayadi.</p>
  <p>Oydagi iz millionlab yil turadi (${AS(36,"Oydagi qadam")}), sizning izingiz bir kecha. Yerning yuzi doim yangi. <b>O'chirg'ichi bor</b> sayyorada yashaymiz.</p>`},
 {lbl:X, h:"Oz, lekin doim", html:`
  <p>Tomchi toshni kuchi bilan emas, <b>takrori</b> bilan teshadi. Payg'ambarimiz (sollallohu alayhi vasallam) amal haqida xuddi shuni aytganlar:</p>
  ${AR("وَأَنَّ أَحَبَّ الأَعْمَالِ أَدْوَمُهَا إِلَى اللَّهِ، وَإِنْ قَلَّ")}
  <p><b>Ma'nosi:</b> Allohga eng suyukli amal — oz bo'lsa ham, davomli bo'lganidir. <span class="src">— Buxoriy, 6464</span></p>
  <p>Riyo haqidagi oyatdan oldin esa shunday kelgan: minnat ergashadigan sadaqadan yaxshi so'z afzal:</p>
  ${AR("قَوْلٌ مَّعْرُوفٌ وَمَغْفِرَةٌ خَيْرٌ مِّن صَدَقَةٍ يَتْبَعُهَا أَذًى ۗ وَاللَّهُ غَنِيٌّ حَلِيمٌ")}
  <p><b>Ma'nosi:</b> Yaxshi so'z va kechirish ortidan ozor keladigan sadaqadan yaxshiroqdir. Alloh behojat va halimdir. <span class="src">— Baqara, 263</span></p>
  ${NM(13)}`}
 ],
 quiz:[
  {q:"Suv toshni asosan nima yordamida o'yadi?", o:["Rangi","Olib yurgan qum va shag'ali","Harorati","Tovushi"], a:1},
  {q:"Sel kelganda qayoqqa qochish kerak?", o:["Soy bo'ylab pastga","Yonbag'irga, yuqoriga","Ko'prik ostiga","Mashinaga"], a:1},
  {q:"Muz qoyani qanday yoradi?", o:["Eritadi","Suv muzlab, kengayadi","Tortadi","Bo'yaydi"], a:1},
  {q:"Baqara 264 dagi silliq tosh kimga misol?", o:["Dehqonga","Odamlar ko'rsin deb berganga","Tijoratchiga","Sayyohga"], a:1},
  {q:"Allohga eng suyukli amal qanday?", o:["Eng katta","Oz bo'lsa ham davomli","Eng qiyin","Hammaga ko'rinadigan"], a:1}],
 think:"Hayotingizda qaysi mayda, lekin har kuni takrorlanadigan narsa sizni o'yib, shakl beryapti?"
};
E[13]={ sim:{after:1,id:'gErode'}, share:{quote:"Tomchi toshni kuchi bilan emas, takrori bilan teshadi.", ar:"وَأَنَّ أَحَبَّ الأَعْمَالِ أَدْوَمُهَا إِلَى اللَّهِ، وَإِنْ قَلَّ", mean:"«Allohga eng suyukli amal — oz bo'lsa ham, davomli bo'lgani» — Buxoriy, 6464"} };

// ================= 14-dars =================
L[14]={ title:"Yer osti xazinalari", parts:[
 {lbl:B1, h:"Cho'ldagi eng katta chuqur", html:`
  <p>Qizilqum. 1958-yil. Geologlar ilgari firuza izlangan tepaliklar atrofida tosh namunasi oladi. Tahlil natijasi keladi: <b>oltin</b>. Ko'zga ko'rinmaydi, yaltiramaydi, tosh oddiy kulrang. Bir tonnasida bor-yo'g'i bir necha gramm.</p>
  <p>Bugun Muruntov — dunyodagi <b>eng katta ochiq oltin koni</b>. Chuqurligi 600 metrdan ortiq, ustidan qarasangiz, uydek samosvallar chumolidek. Uni kosmosdan ham ko'rish mumkin. 2025-yilda O'zbekiston 130 tonnaga yaqin oltin qazib oldi. Xo'sh, oltin nega aynan shu yerga yig'ilib qolgan?</p>`},
 {lbl:KI, h:"Tabiatning yig'uvchilari", html:`
  <p>Yer po'stlog'ida oltin deyarli hamma joyda bor, lekin hech narsa: ming tonna toshda uch-to'rt gramm. Kon bo'lishi uchun kimdir uni <b>minglab marta quyultirishi</b> kerak. Yig'uvchilar:</p>
  <ul><li><b>Qaynoq suv.</b> Yer qa'rida metallni eritib, yoriq bo'ylab chiqadi, sovuganda cho'ktiradi. Muruntov, Olmaliq misi.</li>
  <li><b>Daryo.</b> Og'ir oltin zarrasini burilishda qoldiradi. Zarafshon — «zar sochuvchi».</li>
  <li><b>Dengiz.</b> Milliardlab mayda jonzotlar cho'kib, qizib, <b>neft va gazga</b> aylanadi. Gazli va Sho'rtan osti qadimgi dengiz.</li>
  <li><b>Botqoq.</b> Daraxtlar ko'milib, ko'mir bo'ladi: Angren, 150 million yil oldingi o'rmon.</li>
  <li><b>Quyosh.</b> Dengizni quritib, tuz qoldiradi: Tepaqo'ton, Xo'jaikon.</li></ul>
  <p>Tajribada cheklangan pulingiz bilan konni toping.</p>`},
 {lbl:KI, h:"Telefoningizdagi jadval", html:`
  <p>Qo'lingizdagi telefon — jajji kon: mis, oltin, litiy, kobalt, qalay va yana o'nlab element. Bir tonna eski telefonda oltin bir tonna rudadagidan <b>o'nlab marta ko'p</b>. Eng boy kon — tortmangizda yotibdi.</p>
  <p>Boylik doim baxt keltirmaydi. Ba'zi neft va olmosga boy mamlakatlar qo'shnilaridan kambag'alroq: urush, poraxo'rlik, bitta mahsulotga qaram bo'lish. Buni iqtisodchilar <b>«resurs la'nati»</b> deydi. Konsiz Yaponiya va Shveysariya esa bilim bilan boyidi. Farq yer ostida emas, <b>yer ustidagi odamlarda</b>.</p>
  <p class="note"><b>Foydali:</b> eski batareyka va telefonni axlatga tashlamang: og'ir metallari tuproq va suvga o'tadi. Maxsus qutilarga yoki ustaxonalarga topshiring.</p>`},
 {lbl:CH, h:"Xazinalari Bizda", html:`
  ${AR("وَإِن مِّن شَيْءٍ إِلَّا عِندَنَا خَزَائِنُهُ وَمَا نُنَزِّلُهُ إِلَّا بِقَدَرٍ مَّعْلُومٍ")}
  <p><b>Ma'nosi:</b> Xazinalari Bizning huzurimizda bo'lmagan biror narsa yo'q. Biz uni faqat ma'lum o'lchov bilan tushiramiz. <span class="src">— Hijr, 21</span></p>
  <p>«Ma'lum o'lchov» ne'matning o'zi ekanini kon ko'rsatadi. Temir arzon va ko'p, chunki <b>hammaga kerak</b>. Oltin oz, shuning uchun o'lchov va omonat bo'la oldi. Teskari bo'lganda, tegirmon ham, ko'prik ham bo'lmasdi.</p>
  <p>Geolog konning qancha qolganini hisoblaydi. Neftga 100 million yil ketgan, biz uni <b>ikki asrda</b> yoqib tugatyapmiz. «Olishga haqqimiz bormi va qancha?» degan savol geologiyaning emas, <b>insofning</b> savoli.</p>`},
 {lbl:D, h:"Izlash san'ati", deep:true, html:`
  <p>Geolog ko'r-ko'rona qazimaydi. Magnit, tortishish, tok o'tkazishini o'lchaydi, buloq suvini, hatto <b>daraxt bargini</b> tahlil qiladi: ildiz chuqurdan metall tortadi. Termitlar uyasidagi tuproq Afrikada bir necha konni ko'rsatgan. Keyin quduq qaziladi: yuzta umidli joydan ko'pi bilan bir-ikkitasi kon bo'ladi.</p>
  <p>Bizning yurt mis bo'yicha ham dunyoning yetakchilari qatorida, uran, kumush, volfram ham bor. Qurama tog'laridagi qadimgi <b>Ilok</b> kumush konlari X asrda butun islom olamini tangaga ta'minlagan. Beruniy va Ibn Sino davrining iqtisodi shu kumushda aylangan.</p>
  <p>Kon yopilgach, u yerni tiklash — konni ochishdan ham mas'uliyatli. Yuvindi suv havzalari yuz yillab nazorat talab qiladi.</p>
  <p>Kelajak: metallning ko'pini <b>qayta ishlashdan</b> olish mumkin. Alyuminiyni qayta eritish rudadan olishdan <b>20 marta</b> kam energiya yeydi. Yuz yil oldin eritilgan alyuminiyning to'rtdan uchi hamon ishlab yuribdi.</p>`},
 {lbl:X, h:"Ko'pik ketadi", html:`
  <p>Metall eritgan odam biladi: qozon yuzida ko'pik qaynaydi, baland va ko'zga tashlanadi. Uni sidirib tashlashadi. Ostida esa <b>og'ir va jim</b> metall qoladi. Qur'on haq va botilni aynan shunga o'xshatadi:</p>
  ${AR("فَأَمَّا الزَّبَدُ فَيَذْهَبُ جُفَاءً ۖ وَأَمَّا مَا يَنفَعُ النَّاسَ فَيَمْكُثُ فِي الْأَرْضِ")}
  <p><b>Ma'nosi:</b> Ko'pik behuda ketadi. Odamlarga foyda beradigan narsa esa yerda qoladi. <span class="src">— Ra'd, 17</span></p>
  ${NM(14)}
  <p>Bo'lim tugadi. Bugungi kuningizni qozonga solib eritsangiz, qancha ko'pik, qancha <b>metall</b> chiqadi? Odamlarga foydasi tekkan qismi — o'sha qoladigani.</p>`}
 ],
 quiz:[
  {q:"Oltin koni qanday hosil bo'ladi?", o:["Osmondan tushadi","Qaynoq suv metallni eritib, yoriqlarda to'playdi","Daraxtdan","Muzdan"], a:1},
  {q:"Muruntov nimasi bilan mashhur?", o:["Dunyodagi eng katta ochiq oltin koni","Eng katta ko'l","Vulqon","Eng baland tog'"], a:0},
  {q:"Neft va gaz asosan nimadan hosil bo'lgan?", o:["Daraxtlardan","Qadimgi dengiz mayda jonzotlaridan","Toshdan","Tuzdan"], a:1},
  {q:"«Resurs la'nati» nima?", o:["Jin","Boy konli mamlakatning poraxo'rlik va qaramlik tufayli kambag'al qolishi","Kon qulashi","Tuzli suv"], a:1},
  {q:"Ra'd 17 da yerda nima qoladi deyilgan?", o:["Ko'pik","Odamlarga foyda beradigan narsa","Oltin","Hech narsa"], a:1}],
 think:"Sizdan keyin yerda qoladigan «metall»ingiz nima?"
};
E[14]={ sim:{after:1,id:'gMine'}, share:{quote:"Ko'pik ko'zga tashlanadi, metall esa og'ir va jim.", ar:"وَأَمَّا مَا يَنفَعُ النَّاسَ فَيَمْكُثُ فِي الْأَرْضِ", mean:"«Odamlarga foyda beradigan narsa esa yerda qoladi» — Ra'd, 17"} };

Object.assign(GEO.KEY,{
 8:"Tog' plitalar bosimidan ko'tariladi va ostida chuqur ildizi bo'ladi; zilzilani esa to'xtatmaydi.",
 9:"Zilzila — yorilgan yoriq to'lqini; vaqtini aytib bo'lmaydi, lekin mustahkam uy va tayyorgarlik jonni saqlaydi.",
 10:"Quyuq va gazli magma portlaydi, suyug'i sokin oqadi; vulqon ko'pincha oldindan belgi beradi.",
 11:"Toshlar uch oila: otqindi, cho'kindi va o'zgargan; ular bir-biriga aylanib turadi.",
 12:"Tuproq — tirik mato: bir santimetri asrlarda tug'iladi, bir selda yo'qoladi.",
 13:"Suv, muz va shamol tog'ni takror bilan yemiradi; selda soydan yuqoriga chiqiladi.",
 14:"Kon — tabiat minglab marta quyultirgan modda; boylikning foydasi esa yer ustidagi odamga bog'liq."
});
GEO.SECSUM[1]="Ikkinchi bo'limda oyoq ostidagi olam bilan tanishdik. Dengiz tubi cho'qqiga chiqqanini, tog'ning ko'rinmas ildizini ko'rdik. Toshkentning 1966-yil tongini esladik va shkafni devorga mahkamladik. Vulqonda portlash va sokinlik sababini, toshda yozilgan daftarni, bir santimetr tuproqning asrlik umrini, tomchining sabrini va konning o'lchovini o'qidik. Matin, Salom, Qahhor, G'afur, Zori', Halim va Nofi' ismlari bilan tafakkur qildik. Tosh va olovdan keyin navbat — suvga.";

Object.assign(GEO.PLUS,{
 8:{qiyos:`<p>Suvda suzayotgan yog'och taxtalar: yupqasi sal ko'rinadi, qalini baland chiqadi va shuncha chuqur botadi. Ustidan ozgina kesib olsangiz, taxta ko'tariladi.</p><p><b>Qiyos qayerda tugaydi:</b> suv bir zumda moslashadi. Mantiya esa qattiq tosh, ko'tarilish ming yillab davom etadi.</p>`,
  masala:[
   {q:"Tog' yiliga 5 mm ko'tarilib, 4 mm yemirilsa, 1 million yilda?", a:"1 mm × 1 000 000 = 1000 metr."},
   {q:"Po'stloq zichligi 2,8, mantiyaniki 3,3. Har 1 km balandlikka ildiz: 2,8 ÷ 0,5 = ?", a:"5,6 km: ildiz tog'ning o'zidan besh-olti marta uzun."},
   {q:"5 km baland tog' ildizi?", a:"≈ 28 km. Ustiga oddiy po'stloq 35 km: jami ≈ 68 km. Tibetda aynan shunday."}]},
 9:{qiyos:`<p>Momaqaldiroqda avval chaqmoq ko'rinadi, keyin gumburlaydi. Oradagi soniyalarni sanab, masofani topasiz. Zilzilaning ikki to'lqini ham shunday.</p><p><b>Qiyos qayerda tugaydi:</b> gumburlash zararsiz. Zilzilaning ikkinchi to'lqini esa eng xavflisi.</p>`,
  masala:[
   {q:"Birinchi to'lqin 6 km/s, ikkinchisi 3,5 km/s. 100 km narida oralig'i?", a:"28,6 − 16,7 ≈ 12 soniya."},
   {q:"5 magnituda bilan 7 magnituda energiyasi farqi?", a:"32 × 32 ≈ 1000 marta."},
   {q:"10 qavatli bino maromi (qavat × 0,1)?", a:"≈ 1 soniyada bir chayqaladi."}]},
 10:{qiyos:`<p>Asal va suvni naychadan puflang. Suvda pufak osongina chiqadi, asalda esa yig'ilib, sachraydi. Magma ham shunday.</p><p><b>Qiyos qayerda tugaydi:</b> asal qaynoq emas. Magma 700–1200 daraja va ichidagi gaz ming marta kengayadi.</p>`,
  masala:[
   {q:"Parikutin birinchi yilda 330 m o'sdi. Kuniga o'rtacha?", a:"≈ 0,9 metr."},
   {q:"Krakatau ovozi 4800 km ga (340 m/s) qancha vaqtda yetgan?", a:"≈ 14 100 soniya: to'rt soat."},
   {q:"Lava soatiga 5 km oqyapti, siz 6 km yurasiz. Bir soatda qancha uzoqlashasiz?", a:"1 km. Lavadan ko'pincha piyoda qochsa bo'ladi, kul quyunidan esa yo'q."}]},
 11:{qiyos:`<p>Shokolad: eritib quysangiz — otqindi; maydalab, presslasangiz — cho'kindi; iliq qo'lda ezsangiz — o'zgargan. Uchalasi bitta shokolad.</p><p><b>Qiyos qayerda tugaydi:</b> shokoladni bir daqiqada aylantirasiz. Toshning bir aylanishi — yuz millionlab yil.</p>`,
  masala:[
   {q:"Cho'kindi ming yilda 5 sm yotadi. 100 metr qatlam?", a:"2 million yil."},
   {q:"Tosh 270 g, 100 ml suv siqib chiqardi. Zichligi?", a:"2,7: granit yoki marmar."},
   {q:"Taqinchoq 38,6 g, 2 ml suv siqdi. Sof oltinmi (19,3)?", a:"38,6 ÷ 2 = 19,3. Ha! Beruniy usuli."}]},
 12:{qiyos:`<p>Uch idish: birida elak, birida plastilin, birida gubka. Elak suv ushlamaydi, plastilin o'tkazmaydi, gubka esa ushlab, asta beradi. Yaxshi tuproq — gubka.</p><p><b>Qiyos qayerda tugaydi:</b> gubka o'lik. Tuproqni esa milliardlab jon ushlab turadi.</p>`,
  masala:[
   {q:"1 sm tuproq 200 yilda hosil bo'lsa, 20 sm haydov qatlami?", a:"4000 yil."},
   {q:"1 gektarda 1 sm tuproq necha tonna (zichligi 1,3)?", a:"100 m³ × 1,3 = 130 tonna."},
   {q:"Suvda litriga 1 g tuz. Gektariga 8000 m³ suv quyilsa, qancha tuz keladi?", a:"8 tonna! Shuning uchun yuvish va drenaj kerak."}]},
 13:{qiyos:`<p>Har kuni bir marta zinaga bosasiz, hech narsa bilinmaydi. Eski madrasaning tosh zinasiga qarang: o'rtasi <b>chuqurlashgan</b>. Minglab yengil qadam.</p><p><b>Qiyos qayerda tugaydi:</b> zinani almashtirish mumkin. Yo'qolgan tog'ni esa faqat yer osti kuchlari qayta ko'taradi.</p>`,
  masala:[
   {q:"Kanyon 1600 m, 5 million yilda o'yilgan. Yiliga?", a:"0,32 mm: ikki varaq qog'oz."},
   {q:"Oqim tezligi 2 marta oshsa, ko'taradigan toshi 2⁶ marta og'irlashadi. Necha marta?", a:"64 marta."},
   {q:"Barxan yiliga 12 m yursa, 600 m dagi qishloqqa necha yilda yetadi?", a:"50 yilda."}]},
 14:{qiyos:`<p>Bir qop guruchga bir chimdim ziravor sochib yuboring. Endi uni yig'ib oling! Konsiz tog' shunday. Kon esa — ziravorni kimdir bir qoshiqqa to'plab qo'ygan joy.</p><p><b>Qiyos qayerda tugaydi:</b> ziravorni daqiqalarda sochasiz. Konni tabiat millionlab yilda yig'adi, biz bir necha o'n yilda olamiz.</p>`,
  masala:[
   {q:"1 tonnada 2 g oltin. 1 kg oltin uchun necha tonna ruda?", a:"500 tonna."},
   {q:"Uzuk 5 g. Unga qancha tosh maydalangan?", a:"≈ 2,5 tonna, chiqindi toshi bundan ham ko'p."},
   {q:"1 tonna telefonda 300 g oltin bo'lsa, rudadan (2 g) necha marta boy?", a:"150 marta."}]}
});
Object.assign(BIB,{
  sinoShifo:"Ibn Sino, «Shifo» kitobi, tog' va toshlarning paydo bo'lishi bo'limi, 1021–1023.",
  isostasy:"G. Airy, J. Pratt, Himolay va shoqul og'ishi haqida, 1855.",
  tosh66:"«Toshkent zilzilasi 26 aprel 1966 yil», Fan nashriyoti, 1971.",
  fvvZ:"O'zbekiston Favqulodda vaziyatlar vazirligi, zilzila vaqtida harakatlanish tavsiyalari; IFRC, «Drop, cover, hold on».",
  usgsQ:"USGS, zilzila magnitudasi, energiyasi va bashorat qilish haqida.",
  parikutin:"J. Luhr, T. Simkin, «Parícutin: The Volcano Born in a Mexican Cornfield», 1993.",
  tambora:"C. Oppenheimer, «Eruptions that Shook the World», 2011.",
  abushoma:"Abu Shoma, «Az-Zayl alo ar-Ravzatayn»; Navaviy, «Sharhu Muslim»; V. Camp va b., Madina yaqinidagi 1256-yilgi otilish, 1987.",
  xatton:"J. Playfair, Jeyms Xatton haqida, 1805.",
  beruniyM:"Abu Rayhon Beruniy, «Mineralogiya» (Al-Jamohir), 1040-yillar.",
  darvinCh:"Ch. Darwin, chuvalchanglar haqida, 1881.",
  faoSoil:"FAO, dunyo tuproq resurslari holati, 2015; O'zbekiston yerlarining sho'rlanishi haqidagi ma'lumotlar.",
  dustbowl:"D. Worster, «Dust Bowl», 1979.",
  pauell:"J. W. Powell, Kolorado daryosi va kanyonlari tadqiqoti, 1875.",
  muruntov:"Navoiy kon-metallurgiya kompaniyasi va kun.uz, 2026: Muruntov ma'lumotlari; invest.gov.uz: 2025-yilda ≈130 t oltin.",
  craig:"J. Craig va boshqalar, «Resources of the Earth», 2011."
});
GEO.BIBKEYS.push('sinoShifo','isostasy','tosh66','fvvZ','usgsQ','parikutin','tambora','abushoma','xatton','beruniyM','darvinCh','faoSoil','dustbowl','pauell','muruntov','craig');
Object.assign(GEO.SOURCES,{
 8:[["quran","Naba, 6–7; Zoriyot, 58"],["ibnkasir"],["sinoShifo"],["isostasy"]],
 9:[["quran","Zalzala, 1–3; Baqara, 156"],["bukhari","2829-hadis"],["tosh66"],["fvvZ"],["usgsQ"]],
 10:[["quran","Ra'd, 16"],["bukhari","7118-hadis"],["abushoma"],["parikutin"],["tambora"]],
 11:[["quran","Fotir, 27–28"],["xatton"],["beruniyM"]],
 12:[["quran","A'rof, 58; Voqea, 63–64"],["bukhari","2320-hadis"],["ibnkasir"],["dustbowl"],["faoSoil"],["darvinCh"]],
 13:[["quran","Baqara, 263–264"],["bukhari","6464-hadis"],["pauell"]],
 14:[["quran","Hijr, 21; Ra'd, 17"],["muruntov"],["craig"]]
});
GEO.GLOSS.push(
 ["Barxan","Shamol suradigan yarim oy shaklidagi qum tepasi. (Geografiya, 13)"],
 ["Chirindi (gumus)","Tuproqdagi chirigan o'simlik va jonzot qoldig'i. (Geografiya, 12)"],
 ["Cho'kindi jins","Suv yoki shamol yotqizgan, keyin qotgan tosh. (Geografiya, 11)"],
 ["Eroziya","Suv, shamol va muzning yerni yemirishi. (Geografiya, 13)"],
 ["Lava","Yer yuzasiga chiqqan magma. (Geografiya, 10)"],
 ["Lyoss","Shamol keltirgan changdan hosil bo'lgan, namda o'tiradigan yumshoq jins. (Geografiya, 13)"],
 ["Magma","Yer ostidagi erigan tosh. (Geografiya, 10)"],
 ["Magnituda","Zilzila o'chog'ida ajralgan kuch o'lchovi; har birligi 32 marta. (Geografiya, 9)"],
 ["Rezonans (binoda)","Yer tebranishi bino maromiga mos kelib, chayqalishni kuchaytirishi. (Geografiya, 9)"]
);
})();
