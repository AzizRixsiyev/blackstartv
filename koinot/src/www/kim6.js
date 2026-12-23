// Kimyo kitobi — VI bo'lim: Kimyo hayotimizda (34–40-darslar)
(function(){
const B1="Boshlanishi", KI="Kimyo", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=KIM.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const K=(n,t)=>`<a href="#kimyo/dars-${n}">${t}</a>`;
const L=KIM.LESSONS, E=KIM.EXTRAS;
Object.assign(KIM.NAMES,{
  34:["الرَّزَّاقُ","Ar-Razzoq","Barcha jonzotga rizq beruvchi"],
  35:["الْمُحْيِي","Al-Muhyi","Jon beruvchi, o'lik yerni tiriltiruvchi"],
  36:["الشَّافِي","Ash-Shofiy","Shifo beruvchi; Undan o'zga shifo beruvchi yo'q"],
  37:["الضَّارُّ النَّافِعُ","Ad-Dorr, An-Nofi'","Zarar ham, foyda ham faqat Uning izni bilan yetadi"],
  38:["الرَّءُوفُ","Ar-Rauf","Bandalariga juda shafqatli"],
  39:["الْعَلِيمُ","Al-Alim","Hamma narsani biluvchi; har bilimdonning ustidagi Bilguvchi"],
  40:["رَبُّ الْعَالَمِينَ","Robbul olamin","Zarradan yulduzgacha barcha olamlarning Robbi"]
});
for(let n=34;n<=40;n++) KIM.SECTIONS[5].l.find(x=>x[0]===n)[2]=KIM.NAMES[n][1];

// ================= 34-dars =================
L[34]={ title:"Oshxona — laboratoriya", parts:[
 {lbl:B1, h:"Palovning hidi qayerdan chiqdi?", html:`
  <p>Xom go'shtni hidlang: deyarli hech narsa. Xom piyoz achitadi. Xom sabzi — o't hidi. Endi qozonda yog' dog' bo'ldi, go'sht tushdi, piyoz qizardi... Va butun mahalla bildi: kimdir osh damlayapti. Bu hid masalliqlarning birortasida <b>yo'q edi</b>. U qozonda tug'ildi.</p>
  <p>Oshpaz o'zi bilmagan holda har kuni yuzlab yangi modda sintez qiladi. Uning kolbasi — qozon, spirtovkasi — o'choq, o'lchov asbobi — qoshiq va burun.</p>`},
 {lbl:KI, h:"Qizarish san'ati", html:`
  <p>1912-yilda fransuz shifokori Lui Mayyar oqsil munchoqlari (aminokislota) va qandni birga qizdirsa, jigarrang va xushbo'y bo'lishini ko'rdi. Bu <b>Mayyar reaksiyasi</b>: non yuzi, kabob, qovurilgan piyoz, qahva, sumalak — hammasi shu.</p>
  <p>Uning sharti bor: harorat <b>140 daraja atrofida</b>. Suv esa 100 darajada qaynaydi. Demak, masalliq ho'l ekan, u 100 dan oshmaydi va qizarmaydi, faqat dimlanadi. Sirni oshpazlar biladi: go'shtni artib quriting, qozonni qattiq qizdiring, birdan ko'p solmang.</p>
  <p>Lekin 180 darajadan oshsa, boshqa narsa boshlanadi: kuyish va <b>akrilamid</b>, kartoshka va nonda paydo bo'ladigan zararli modda. Qoida oddiy: <b>tillarang — yaxshi, qoraygan — olib tashlang</b>. Tajribada bo'lakni mukammal qovuring.</p>`},
 {lbl:KI, h:"Kichik sirlar", html:`
  <ul><li><b>Piyoz</b> kesilganda hujayrasi yirtilib, ikki modda uchrashadi va ko'zda kislota hosil qiladigan gaz chiqadi. Sovuq piyoz va o'tkir pichoq kam yig'latadi.</li>
  <li><b>Sabzi</b> rangi (karotin) yog'da eriydi. Shuning uchun palov yog'i tillarang, foydasi ham ko'proq so'riladi.</li>
  <li><b>Achitqi</b> gaz chiqarib xamirni ko'taradi (28-dars), kleykovina esa o'sha gazni ushlab turadigan to'r.</li>
  <li><b>Tuz</b> kabobga oldindan sepilsa, avval suvini chiqaradi, keyin yana ichiga oladi: go'sht sersuvroq bo'ladi.</li></ul>
  <p class="note"><b>Xavfsizlik.</b> Yonayotgan yog'ga hech qachon suv quymang: gazni o'chirib, qopqoq yoping. Qizil loviyani ivitib, kamida 10 daqiqa <b>qaynatib</b> pishiring, chalasi zaharlaydi. Yashil tusga kirgan yoki o'sgan kartoshkani bolaga bermang. <b>Uy konservasi</b>: qopqog'i shishgan yoki shubhali bankani tatib ham ko'rmang, chunki botulizm zahrining hidi ham, ta'mi ham bo'lmaydi. Ko'z qo'shaloq ko'rsa, yutish qiyinlashsa — darhol 103. Bir yoshgacha bolaga asal bermang.</p>`},
 {lbl:CH, h:"Taomiga bir qarasin", html:`
  <p>Qur'on insonga juda oddiy vazifa beradi. Uzoqqa borish, asbob olish shart emas:</p>
  ${AR("فَلْيَنظُرِ الْإِنسَانُ إِلَىٰ طَعَامِهِ")}
  <p><b>Ma'nosi:</b> Inson o'z taomiga bir (ibrat bilan) qarasin. <span class="src">— Abasa, 24</span></p>
  <p>Keyingi oyatlarda yomg'ir, yorilgan yer, don, uzum, zaytun, xurmo birma-bir sanaladi. Ya'ni likobchangizdagi bir qoshiq osh — bulut, tuproq, Quyosh, dehqon va oshpazning <b>uchrashgan joyi</b>.</p>
  <p>Mayyar reaksiyasida mingdan ortiq xushbo'y modda chiqadi. Kimyogar ularning ro'yxatini tuzadi. Lekin qizdirilgan oqsil va qandning aynan <b>bizga yoqadigan</b> hid chiqarishi ro'yxatda yo'q. Kuygan plastmassa ham molekula chiqaradi, u esa bizni qochiradi. Burun foydali va zararlini shunday ajratadigan qilib yaratilgan.</p>`},
 {lbl:D, h:"Qozon fizikasi", deep:true, html:`
  <p>Tez pishirgich ichida bosim ortib, suv 120 darajada qaynaydi va reaksiyalar bir necha baravar tezlashadi. Tog'da esa aksincha: 3000 metrda suv 90 darajada qaynaydi, no'xat pishavermaydi.</p>
  <p>Tuxum oqi 62 darajadan, sarig'i 68 atrofida quyuqlashadi. Shuning uchun past haroratda uzoq pishirilgan tuxum boshqacha chiqadi.</p>
  <p>Issiq ovqatni ikki soatdan ortiq stolda qoldirmang: 5 va 60 daraja oralig'ida bakteriyalar eng tez ko'payadi, har 20 daqiqada ikki baravar. Guruchda issiqqa chidamli sporalar bo'ladi, qayta isitish ularning zahrini yo'qotmaydi. Qolgan oshni tez sovitib, muzlatgichga qo'ying.</p>
  <p>Sumalakda shakar solinmaydi, lekin shirin. Undirilgan bug'doyda amilaza uyg'onib, kraxmalni qandga aylantiradi (30-dars). Tun bo'yi sekin qaynash esa Mayyar rangini beradi.</p>`},
 {lbl:X, h:"Oxirgi masalliq", html:`
  <p>Hid qozonda tug'ildi, chunki oqsil va qand issiqda uchrashdi. Oshxona — uydagi eng qadimgi laboratoriya, onalarimiz esa eng tajribali kimyogarlar.</p>
  <p>Masalliqni bozordan oldik, reaksiyani olov qildi. Rizqning o'zi esa kimdan?</p>
  ${NM(34)}
  ${AR("كُلُوا مِن طَيِّبَاتِ مَا رَزَقْنَاكُمْ وَاشْكُرُوا لِلَّهِ")}
  <p><b>Ma'nosi:</b> Biz sizlarga rizq qilib bergan pokiza narsalardan yenglar va Allohga shukr qilinglar. <span class="src">— Baqara, 172</span></p>
  <p>Payg'ambarimiz (sollallohu alayhi vasallam) Alloh bandasi taom yeb hamd aytishidan, suv ichib hamd aytishidan rozi bo'lishini xabar berganlar (Muslim, 2734). Bitta «Alhamdulilloh» — har qanday taomning oxirgi masallig'i. Bugun uni qozon boshidagi kishiga rahmat aytish bilan qo'shing.</p>`}
 ],
 quiz:[
  {q:"Mayyar reaksiyasi nimalar orasida ketadi?", o:["Yog' va suv","Aminokislota va qand","Tuz va sirka","Kislorod va temir"], a:1},
  {q:"Ho'l go'sht nega yaxshi qizarmaydi?", o:["Tuzi kam","Suv borligida harorat 100 darajadan oshmaydi","Rangi yo'q","Yog'i ko'p"], a:1},
  {q:"Yonayotgan yog' qanday o'chiriladi?", o:["Suv quyib","Gazni o'chirib, qopqoq yopib","Puflab","Un sepib"], a:1},
  {q:"Qopqog'i shishgan uy konservasi bilan nima qilinadi?", o:["Tatib ko'riladi","Isitib yeyiladi","Tatimasdan tashlab yuboriladi","Tuz qo'shiladi"], a:2},
  {q:"«Inson o'z taomiga bir qarasin» — qaysi sura?", o:["Abasa","Nahl","Taloq","Mulk"], a:0}],
 think:"Bugungi taomingiz sizga yetguncha necha odam va necha mavsumdan o'tdi? Sanab ko'ring."
};
E[34]={ sim:{after:1,id:'kCook'}, share:{quote:"Bir qoshiq osh — bulut, tuproq, Quyosh va dehqon uchrashgan joy.", ar:"فَلْيَنظُرِ الْإِنسَانُ إِلَىٰ طَعَامِهِ", mean:"«Inson o'z taomiga bir qarasin» — Abasa, 24"} };

// ================= 35-dars =================
L[35]={ title:"O'g'it va non", parts:[
 {lbl:B1, h:"Havodan olingan non", html:`
  <p>1898-yil. Ingliz kimyogari Uilyam Kruks minbarga chiqib, zalni sovuq terga botirdi: «Insoniyat ochlikka ketyapti. Tuproqdagi azot tugayapti». O'sha paytda dunyo dalalarini Chilidagi selitra va qush axlati boqardi, zaxira esa bir necha o'n yilga yetar edi.</p>
  <p>Eng alamlisi — azot boshimiz ustida edi. Havoning <b>78 foizi</b> azot! Har gektar dala tepasida 80 ming tonnaga yaqin. Ekin esa uning ichida turib och qolardi. Xuddi dengiz o'rtasida chanqagan odamdek.</p>`},
 {lbl:KI, h:"Uch qavatli qulf", html:`
  <p>Nega ekin havodagi azotni ololmaydi? 5-darsni eslang: azot molekulasida ikki atom <b>uchta bog'</b> bilan ushlashgan. Bu tabiatdagi eng mustahkam bog'lardan. 1909-yilda Frits Gaber uni ochadigan yo'l topdi: bosim, issiqlik va temir katalizator. Karl Bosh esa uni zavodga aylantirdi:</p>
  <div class="formula">N₂ + 3H₂ ⇌ 2NH₃</div>
  <p>Ammiakdan o'g'it qilinadi: karbamid, selitra. Hisob-kitoblarga ko'ra, bugun odamzodning <b>yarmiga yaqini</b> shu reaksiya hisobiga to'yadi. Tanangizdagi azot atomlarining katta qismi zavoddan o'tgan. Navoiydagi zavod ham shu ishni qiladi.</p>
  <p>Ekinga uch asosiy element kerak: <b>azot</b> (barg), <b>fosfor</b> (ildiz va don), <b>kaliy</b> (chidam). Qoida qiziq: hosilni eng ko'pi emas, <b>eng kami</b> belgilaydi. Bochka tajribasida ko'rasiz.</p>`},
 {lbl:KI, h:"Ortig'i ham zarar", html:`
  <p>Bitta taxta past bo'lsa, qolganini oshirish foydasiz: suv o'sha joydan oqib ketadi. Ko'p dehqon hosil kam bo'lsa, yana karbamid sepadi. Balki fosfor, balki shunchaki suv yetishmayotgandir. Tuproq tahlili bir qop o'g'itdan arzon.</p>
  <p>Ortiqcha azot yo'qolmaydi. U yer osti suviga <b>nitrat</b> bo'lib tushadi va sun'iy ovqatdagi chaqaloq uchun xavfli bo'ladi: quduq suvida tayyorlangan aralashma bolani ko'kartirib qo'yishi mumkin, qaynatish nitratni yo'qotmaydi. Ko'lga tushsa, suv o'tlari qaynab, baliq bo'g'iladi. Juda erta pishgan qovun va bodringda nitrat ko'proq bo'ladi, mavsumini kuting.</p>
  <p>Tabiatning o'z zavodi ham bor: mosh, loviya, beda, no'xat ildizidagi <b>tugunaklarda</b> bakteriyalar azotni xona haroratida, jimgina bog'laydi. Bug'doydan keyin mosh ekkan bobolarimiz bepul o'g'it olgan. Chirindi va go'ng esa tuproqni suv ushlaydigan qiladi.</p>`},
 {lbl:CH, h:"Kim undiradi?", html:`
  <p>Dehqon yerni haydaydi, o'g'it beradi, suv quyadi. Keyin urug'ni tuproqqa ko'mib, uyiga ketadi. Undan keyingisi uning qo'lida emas. Qur'on shu lahzani tutib, savol beradi:</p>
  ${AR("أَفَرَأَيْتُم مَّا تَحْرُثُونَ ۝ أَأَنتُمْ تَزْرَعُونَهُ أَمْ نَحْنُ الزَّارِعُونَ")}
  <p><b>Ma'nosi:</b> Ekayotgan narsangizni o'ylab ko'rdingizmi? Uni siz undirasizmi yoki undiruvchi Bizmi? <span class="src">— Voqea, 63–64</span></p>
  <p>Kimyogar bargga azot kerakligini aytadi. Lekin urug' ichidagi «endi uyg'on» buyrug'ini o'g'it bermaydi. Toshga eng yaxshi o'g'itni sepsangiz ham unmaydi.</p>
  <p>Gaber tarixi yana bir saboq beradi. Millionlarni boqqan shu olim Birinchi jahon urushida zaharli gazlarni qo'llashga boshchilik qildi. Bilim bitta, uni boshqargan niyat boshqa edi.</p>`},
 {lbl:D, h:"Chaqmoq, bakteriya va fosfor", deep:true, html:`
  <p>Gaber usuli 400–500 daraja va 150–250 atmosfera bosim talab qiladi. Butun dunyo energiyasining 1–2 foizi shunga ketadi. Loviya ildizidagi bakteriya esa buni 20 darajada, oddiy bosimda qiladi. Uning nitrogenaza fermenti markazida temir va molibden atomlaridan tuzilgan nozik klaster bor. Uni to'liq takrorlashga hali erisha olmadik.</p>
  <p>Gaber muvozanatida (12-dars) bosim oshsa, ammiak ko'payadi, chunki to'rtta molekuladan ikkita chiqadi. Harorat oshsa, tezlik oshadi, lekin ulush kamayadi. Shuning uchun murosa tanlangan.</p>
  <p>Fosforni havodan olib bo'lmaydi, u faqat toshdan keladi va zaxirasi cheklangan. Qizilqumda uning konlari bor. Dalaga sepilgan fosfor oxir-oqibat daryo bilan dengizga ketadi, shuning uchun uni tejash — kelajak nonini tejash.</p>`},
 {lbl:X, h:"O'lik yerning tirilishi", html:`
  <p>Azot bizni har tomondan o'rab turibdi, lekin uni olish uchun yo minglab tonnalik zavod, yo ko'zga ko'rinmas bakteriya kerak. Eng past taxta hosilni belgilaydi. Undirish esa bizning ishimiz emas.</p>
  ${NM(35)}
  ${AR("فَانظُرْ إِلَىٰ آثَارِ رَحْمَتِ اللَّهِ كَيْفَ يُحْيِي الْأَرْضَ بَعْدَ مَوْتِهَا ۚ إِنَّ ذَٰلِكَ لَمُحْيِي الْمَوْتَىٰ")}
  <p><b>Ma'nosi:</b> Allohning rahmati asarlariga qara: yerni o'limidan keyin qanday tiriltiradi! Shubhasiz, o'sha Zot o'liklarni ham tiriltiruvchidir. <span class="src">— Rum, 50</span></p>
  <p>Payg'ambarimiz (sollallohu alayhi vasallam): musulmon ko'chat ekib yoki don sepib, undan qush, inson yoki hayvon yesa, bu unga sadaqa bo'lishini aytganlar (Buxoriy, 2320). Balkoningizdagi bir tup rayhon ham hisobga kiradi.</p>`}
 ],
 quiz:[
  {q:"Havoning taxminan necha foizi azot?", o:["21","50","78","95"], a:2},
  {q:"Ekin havodagi azotni nega to'g'ridan-to'g'ri ololmaydi?", o:["Juda og'ir","Atomlari uch karra bog' bilan mahkam ushlashgan","Zaharli","Sovuq"], a:1},
  {q:"Hosilni qaysi element belgilaydi?", o:["Eng ko'pi","Eng qimmati","Eng yetishmayotgani","Eng og'iri"], a:2},
  {q:"Qaysi ekin tuproqni azotga boyitadi?", o:["Bug'doy","Mosh va loviya","Kartoshka","Piyoz"], a:1},
  {q:"«Uni siz undirasizmi yoki undiruvchi Bizmi?» — qaysi sura?", o:["Voqea","Rum","Abasa","Yosin"], a:0}],
 think:"Hayotingiz bochkasida hozir eng past taxta qaysi: sog'liq, oila, ibodat, bilim yoki dam? Shu haftada nimani oshirasiz?"
};
E[35]={ sim:{after:1,id:'kBarrel'}, share:{quote:"Hosilni eng ko'pi emas, eng yetishmayotgani belgilaydi.", ar:"أَأَنتُمْ تَزْرَعُونَهُ أَمْ نَحْنُ الزَّارِعُونَ", mean:"«Uni siz undirasizmi yoki undiruvchi Bizmi?» — Voqea, 64"} };

// ================= 36-dars =================
L[36]={ title:"Dori", parts:[
 {lbl:B1, h:"Qadimgi kitobdagi bir jumla", html:`
  <p>1970-yillar boshi, Xitoy. Bezgak yuz minglab odamni o'ldiryapti, eski dorilar ishlamay qo'ygan. Olima Tu Yuyu ikki mingdan ortiq qadimiy retseptni titkilaydi. Shuvoq o'ti bir ko'p foyda beradi, bir umuman yo'q. Nega?</p>
  <p>U 1600 yil avval yozilgan kitobdan bir jumla topadi: shuvoqni suvga solib, <b>ezib, siqib</b> iching. «Qaynating» deyilmagan! Balki issiqlik foydali moddani buzayotgandir? U past haroratda ajratib ko'rdi. Artemizinin topildi. U millionlab hayotni saqladi va 2015-yilda olimaga Nobel keltirdi. Bir jumla, diqqat bilan o'qilgan bir jumla.</p>`},
 {lbl:KI, h:"Dori manzilini qanday topadi?", html:`
  <p>Topmaydi! Yutilgan tabletka eriydi, qonga o'tadi va <b>butun tanaga</b> tarqaladi. Kerakli joyda u o'ziga mos qulfni — oqsilni uchratadi va uni yopadi yoki ochadi. Boshqa joylarda ham shunga o'xshash qulflar bor. <b>Nojo'ya ta'sir</b> shundan: qavati boshqa, kaliti o'xshash eshik.</p>
  <p>Jigar dorini parchalaydi, buyrak chiqarib tashlaydi, shuning uchun qondagi miqdor vaqt o'tishi bilan kamayadi. Yarmi yo'qolguncha ketgan vaqt — <b>yarim chiqarilish davri</b>. Miqdor kam bo'lsa, foyda yo'q. Ko'p bo'lsa, zahar. Oradagi yo'lak — davo. «Har 8 soatda» degan yozuv shu yo'lakdan chiqib ketmaslik uchun. Tajribada o'zingiz qabul qilish oralig'ini tanlang.</p>`},
 {lbl:KI, h:"To'rtta oltin qoida", html:`
  <ul><li><b>Antibiotik virusga ta'sir qilmaydi.</b> Gripp va shamollashda foydasiz. O'zboshimcha ichilsa, chidamli mikroblar qoladi va ertaga haqiqiy kasallikda dori ishlamaydi. Shifokor aytganicha va aytgan muddatda iching.</li>
  <li><b>Paratsetamol</b> ko'p shamollash kukunlarida ham bor. Ikki-uch xilini birga ichsangiz, bilmasdan oshirib yuborasiz va jigar zararlanadi. Belgisi bir-ikki kundan keyin chiqadi, shuning uchun ortiq ichilgan bo'lsa, kutmang: 103.</li>
  <li><b>Bolaga</b> isitmada aspirin bermang, dori miqdorini esa vazniga qarab shifokor yoki yo'riqnomadan aniqlang.</li>
  <li><b>Greypfrut</b> ayrim dorilarning (bosim, xolesterin) parchalanishini to'xtatib, miqdorini oshirib yuboradi. O'simlik damlamalari ham dori: ichayotganingizni shifokorga ayting.</li></ul>
  <p>Aspirin tol po'stlog'idan, penitsillin mog'ordan, yurak dorisi digoksin angishvonaguldan boshlangan. Tabiiy bo'lgani — xavfsiz degani emas: angishvonagulning o'zi zaharli.</p>`},
 {lbl:CH, h:"Topiladigan shifo", html:`
  <p>Asalarining qornidan chiqadigan rang-barang sharbat haqida Qur'on shunday deydi:</p>
  ${AR("يَخْرُجُ مِن بُطُونِهَا شَرَابٌ مُّخْتَلِفٌ أَلْوَانُهُ فِيهِ شِفَاءٌ لِّلنَّاسِ")}
  <p><b>Ma'nosi:</b> Ularning qorinlaridan turli rangdagi sharbat chiqadi, unda odamlar uchun shifo bor. <span class="src">— Nahl, 69</span></p>
  <p>Asal haqiqatan yarani mikrobdan asraydi, yo'talni yengillashtiradi (bir yoshdan katta bolalarga). Lekin bu har kasallikka faqat asal ichish kerak degani emas. Payg'ambarimizning (sollallohu alayhi vasallam) o'zlari davolanishga buyurganlar: Alloh dard tushirgan bo'lsa, albatta uning <b>shifosini ham</b> tushirgan (Buxoriy, 5678). Yana bir hadisda dori dardga <b>to'g'ri kelsa</b>, Allohning izni bilan tuzalishi aytilgan (Muslim, 2204).</p>
  <p>«To'g'ri kelsa» — butun farmatsevtika shu ikki so'z ustida ishlaydi. Izlash bizdan, qulf va kalitni oldindan bir-biriga moslab qo'yish Undan.</p>`},
 {lbl:D, h:"Dori qanday sinaladi?", deep:true, html:`
  <p>Ibn Sino «Tib qonunlari»da dorini sinash shartlarini sanagan: dori sof bo'lsin, oddiy kasallikda sinalsin, ta'siri takror-takror kuzatilsin, hayvonda ko'rilgani odamda boshqacha bo'lishi mumkin. Ming yil oldin!</p>
  <p>Bugun yangi dori 10–15 yil sinaladi. Bemorlar ikki guruhga <b>qur'a bilan</b> ajratiladi: biri doriga, ikkinchisi ko'rinishi bir xil bo'sh tabletkaga (platsebo). Kim nimani olganini shifokor ham, bemor ham bilmaydi. Shunda ishonch va umidning ta'siri dorinikidan ajraladi. Minglab moddadan bittasi dorixonagacha yetadi.</p>
  <p>«Bir tomchi ming dardga davo» deb sotiladigan narsaga savol bering: qaysi sinovda, necha kishida, kim tekshirgan? Qalbaki dorining xavfi ham katta: faqat dorixonadan oling, saqlash haroratiga qarang, muddati o'tganini ichmang.</p>`},
 {lbl:X, h:"Kasal bo'lsam, U shifo beradi", html:`
  <p>Bir jumlani diqqat bilan o'qigan olima millionlarni qutqardi. Dori manzilni bilmaydi, unga mos qulf kutib turgan bo'ladi. Ibrohim alayhissalom Robbini tanishtirib, shunday degan edilar:</p>
  ${AR("وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ")}
  <p><b>Ma'nosi:</b> Kasal bo'lganimda menga U shifo beradi. <span class="src">— Shuaro, 80</span></p>
  <p>E'tibor bering: «U meni kasal qilsa» demadilar, kasallikni o'zlariga, shifoni Unga nisbat berdilar. Odob!</p>
  ${NM(36)}
  ${AR("لاَ شِفَاءَ إِلاَّ شِفَاؤُكَ، شِفَاءً لاَ يُغَادِرُ سَقَمًا")}
  <p><b>Ma'nosi:</b> (Ey Allohim) Sening shifongdan o'zga shifo yo'q. Dard qoldirmaydigan shifo ber. <span class="src">— Buxoriy, 5675</span></p>
  <p>Shifokorga boring, dorini vaqtida iching va shu duoni o'qing. Uchalasi bir-biriga zid emas.</p>`}
 ],
 quiz:[
  {q:"Tu Yuyu qadimgi kitobdan nimani payqadi?", o:["O'tni qaynatish kerakligini","O'tni qaynatmasdan ezib siqish kerakligini","O'tni yoqish kerakligini","Tuz qo'shishni"], a:1},
  {q:"Nojo'ya ta'sir nega bo'ladi?", o:["Dori eskirgani uchun","Dori butun tanaga tarqalib, boshqa o'xshash qulflarga ham tegadi","Suv kam ichilgani uchun","Rangi uchun"], a:1},
  {q:"Antibiotik nimaga ta'sir qilmaydi?", o:["Bakteriyaga","Virusga","Yiringga","Yaraga"], a:1},
  {q:"Nega dorini «har 8 soatda» ichish aytiladi?", o:["Odat uchun","Qondagi miqdorni davo yo'lagida ushlash uchun","Qutisi tugashi uchun","Uyqu uchun"], a:1},
  {q:"«Kasal bo'lganimda menga U shifo beradi» — kimning so'zi?", o:["Muso (a.s.)","Ibrohim (a.s.)","Yunus (a.s.)","Ayyub (a.s.)"], a:1}],
 think:"Uyingizdagi dori qutisini bugun oching: muddati o'tgani, keraksizi bormi? Bolaning qo'li yetadimi?"
};
E[36]={ sim:{after:1,id:'kDrug'}, share:{quote:"Izlash bizdan. Qulf va kalitni oldindan moslab qo'yish — Undan.", ar:"وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ", mean:"«Kasal bo'lganimda menga U shifo beradi» — Shuaro, 80"} };

// ================= 37-dars =================
L[37]={ title:"Zahar va me'yor", parts:[
 {lbl:B1, h:"Yashil xonadagi bemor", html:`
  <p>XIX asr, Yevropa. Boylar uyida yangi moda: zumraddek yashil devor qog'ozi. Rangi hech o'chmaydi, juda chiroyli. Lekin yashil xonada yotgan bolalar lohas, qusadi, kunma-kun so'ladi. Dengiz bo'yiga olib borishsa, tuzalib ketishadi. «Havo yoqdi», deyishadi. Uyga qaytsa — yana kasal.</p>
  <p>Sababi devorda edi. O'sha ajoyib yashil bo'yoq <b>margimush</b> birikmasi ekan. Chang bo'lib to'kilar, nam devordagi mog'or esa undan zaharli gaz chiqarardi. Uy bezagi uy egasini sekin o'ldirar edi.</p>`},
 {lbl:KI, h:"Paratselsning gapi", html:`
  <p>XVI asr shifokori Paratsels shunday degan: hamma narsa zahar, hech narsa zaharsiz emas, faqat <b>miqdor</b> farqlaydi. Tuz, suv, temir, A vitamini — kamida kasal bo'lamiz, ko'pida ham. Ular uchun egri chiziq <b>vodiyga</b> o'xshaydi: o'rtasida sog'liq, ikki chetida xavf.</p>
  <p>Lekin gap bu yerda tugamaydi. Qo'rg'oshin, simob, margimush uchun vodiy yo'q. Tanaga ularning keraklisi umuman yo'q, xavf noldan boshlab oshib boradi. Yana uchinchi toifa bor: ozi ham <b>yig'ilib</b> boradiganlar. Bugun bir zarra, ertaga bir zarra, o'n yildan keyin — kasallik.</p>
  <p>Tajribada moddani tanlab, miqdorni suring va egri chiziqning uch xil shaklini solishtiring.</p>`},
 {lbl:KI, h:"Uydagi ko'rinmas xavflar", html:`
  <ul><li><b>Qo'rg'oshin:</b> eski uylar bo'yog'i, eski quvur, sifatsiz sopol sir, arzon metall o'yinchoq, ayrim qo'lbola surma. Bolaning aqliy rivojlanishiga zarar qiladi, xavfsiz miqdori topilmagan. Ko'chib tushgan bo'yoqni quruq qirmang.</li>
  <li><b>Simob:</b> termometr sinsa, bolani chiqaring, derazani ochib, eshikni yoping. Tomchilarni qo'lqop bilan ikki qog'oz yordamida suvli bankaga yig'ing. <b>Changyutgich va supurgi ishlatmang</b>: tarqatib yuboradi. Bankani favqulodda xizmatga topshiring. Elektron termometrga o'ting.</li>
  <li><b>Dorilar va tozalagichlar:</b> bolalar zaharlanishining asosiy sababi. Balandda, qulfda, o'z idishida tursin. Limonad shishasiga hech qachon kimyoviy suyuqlik quymang.</li>
  <li><b>Notanish qo'ziqorin:</b> qaynatish ham, kumush qoshiq ham yordam bermaydi. Bilmasangiz, termang.</li></ul>
  <p class="note"><b>Zaharlanishda:</b> 103 ga qo'ng'iroq qiling, idish yoki dori qutisini ko'rsatish uchun saqlang. Shifokor aytmasa, <b>qustirmang</b>: kislota va benzin qaytishda yana kuydiradi. Hushsiz odamning og'ziga hech narsa solmang.</p>`},
 {lbl:CH, h:"Qo'lingiz bilan halokatga", html:`
  <p>Kimyo qayerda xavf borligini ko'rsatadi, lekin «saqlan» deb buyurmaydi. Buyruq boshqa joydan keladi:</p>
  ${AR("وَلَا تُلْقُوا بِأَيْدِيكُمْ إِلَى التَّهْلُكَةِ ۛ وَأَحْسِنُوا ۛ إِنَّ اللَّهَ يُحِبُّ الْمُحْسِنِينَ")}
  <p><b>Ma'nosi:</b> O'z qo'llaringiz bilan o'zingizni halokatga tashlamang. Yaxshilik qiling. Albatta, Alloh yaxshilik qiluvchilarni sevadi. <span class="src">— Baqara, 195</span></p>
  <p>Oyat aslida Alloh yo'lida infoq qilish haqida kelgan: sahobalar halokatni xasislikda ko'rgan. Ulamolar undan umumiy qoidani ham olgan: bilib turib o'zingga zarar qilma. Payg'ambarimiz (sollallohu alayhi vasallam) hukm qilganlar: «Zarar ko'rish ham, zarar yetkazish ham yo'q» (Ibn Moja, 2340).</p>
  <p>Chekish shu ikki o'lchovdan ham o'tmaydi: tutunda 7000 dan ortiq modda bor, kamida 69 tasi saraton chaqiradi va u yoningizdagi bolaga ham boradi. Tashlash birinchi kundan foyda beradi.</p>`},
 {lbl:D, h:"Qo'rg'oshinli benzin saboqi", deep:true, html:`
  <p>1920-yillarda benzinga qo'rg'oshin birikmasi qo'shila boshladi: motor ravon ishlardi. Zavod ishchilari zaharlandi, lekin kompaniya olimlarni «xavfsiz» deyishga ko'ndirdi. Geokimyogar Kler Patterson esa Yerning yoshini o'lchayotib, namunalari hamma joydan tushgan qo'rg'oshin bilan ifloslanganini payqadi. U yigirma yil kurashdi. 2021-yilda oxirgi davlat ham qo'rg'oshinli avtomobil benzinini to'xtatdi.</p>
  <p>Patterson yo'l-yo'lakay Yerning yoshini ham topdi: 4,5 milliard yildan ortiq. Birinchi kitobimizdagi sonni aynan shu odam o'lchagan.</p>
  <p>Ba'zi zaharlar dori ham bo'la oladi. Botulin zahri juda oz miqdorda mushak tortishishini davolaydi. Margimush birikmasi qon saratonining bir turida ishlatiladi. Bularning hammasi — shifoxonada, tomchining mingdan bir ulushida.</p>`},
 {lbl:X, h:"Zarar va foydaning egasi", html:`
  <p>Yashil devor chiroyli edi, chiroyi o'ldirdi. Suv hayot, ortig'i xavf. Modda o'z holicha yaxshi ham, yomon ham emas: o'rni va me'yori bor. Uni kim belgilagan bo'lsa, foyda ham, zarar ham Uning iznida:</p>
  ${NM(37)}
  ${AR("وَإِن يَمْسَسْكَ اللَّهُ بِضُرٍّ فَلَا كَاشِفَ لَهُ إِلَّا هُوَ ۖ وَإِن يَمْسَسْكَ بِخَيْرٍ فَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ")}
  <p><b>Ma'nosi:</b> Agar Alloh senga bir zarar yetkazsa, uni Undan boshqa ketkazuvchi yo'q. Agar senga yaxshilik yetkazsa, U har narsaga qodirdir. <span class="src">— An'om, 17</span></p>
  <p>Bu ikki ism doim birga aytiladi, chunki zararda ham hikmat bor. Ehtiyot chorasi — bandaning ishi, natija — Robbingniki. Bugun kechqurun 10 daqiqa ajrating: oshxona va hammomdagi xavfli idishlarni bolaning qo'li yetmaydigan joyga oling.</p>`}
 ],
 quiz:[
  {q:"Yashil devor qog'ozidagi zahar nima edi?", o:["Simob","Margimush","Xlor","Mis"], a:1},
  {q:"Qo'rg'oshinning xavfsiz miqdori qancha?", o:["Bir choy qoshiq","Topilmagan","1 gramm","Kuniga ozgina"], a:1},
  {q:"Simobli termometr sinsa nima ishlatilmaydi?", o:["Qo'lqop","Qog'oz","Changyutgich","Suvli banka"], a:2},
  {q:"Kislota ichib qo'ygan odamga nima qilinmaydi?", o:["103 chaqiriladi","Qustiriladi","Idishi saqlab qo'yiladi","Tinchlantiriladi"], a:1},
  {q:"«O'z qo'llaringiz bilan o'zingizni halokatga tashlamang» — qaysi oyat?", o:["Baqara, 195","An'om, 17","Voqea, 64","Abasa, 24"], a:0}],
 think:"Qaysi «ozgina» odatingiz yig'ilib boryapti? O'n yildan keyin u nimaga aylanadi?"
};
E[37]={ sim:{after:1,id:'kTox'}, share:{quote:"Chiroyi o'ldirgan devor: hamma yaltiroq narsa beziyon emas.", ar:"وَلَا تُلْقُوا بِأَيْدِيكُمْ إِلَى التَّهْلُكَةِ", mean:"«O'z qo'llaringiz bilan o'zingizni halokatga tashlamang» — Baqara, 195"} };

// ================= 38-dars =================
L[38]={ title:"Havo va iqlim", parts:[
 {lbl:B1, h:"Ikki shisha va bir ayol", html:`
  <p>1856-yil, Amerika. Yunis Fut degan havaskor olima ikki shisha idishni oftobga qo'ydi. Biriga oddiy havo, ikkinchisiga <b>karbonat angidrid</b> to'ldirdi, ichiga termometr soldi. Ikkinchisi ancha ko'p qizidi va soyaga olinganda ham uzoq sovimadi.</p>
  <p>U bir jumla yozib qo'ydi: atmosferada bu gaz ko'paysa, Yer isib ketadi. Anjumanda ishini o'zi emas, bir erkak olim o'qib berdi. Keyin uni bir yarim asr unutishdi. Shishadagi o'sha tajriba bugun butun sayyora miqyosida davom etyapti.</p>`},
 {lbl:KI, h:"Yerning ko'rpasi", html:`
  <p>Quyosh nuri havodan bemalol o'tib, yerni isitadi. Yer esa issiqlikni <b>ko'rinmas infraqizil</b> nur qilib qaytaradi. Azot va kislorod uni o'tkazib yuboradi. Karbonat angidrid, suv bug'i va metan esa ushlab, bir qismini orqaga qaytaradi. Xuddi ko'rpa: o'zi issiq emas, issiqni chiqarmaydi.</p>
  <p>Bu — <b>ne'mat</b>. Ko'rpa bo'lmasa, Yerning o'rtacha harorati +15 emas, <b>−18 daraja</b> bo'lar edi. Muammo ko'rpaning borligida emas, <b>qalinlashayotganida</b>. Sanoatgacha million zarradan 280 tasi CO₂ edi, bugun 420 dan oshdi. Oxirgi 800 ming yilda bunchalik ko'p bo'lmagan.</p>
  <p>Uning yoqilg'idan kelganini qayerdan bilamiz? Uglerodning «imzosi»dan (26-dars): qadimgi yoqilg'ida C-14 qolmagan. Havoda aynan shunday «qari» uglerod ko'paymoqda. Ko'rpa qalinligini o'zingiz o'zgartirib ko'ring.</p>`},
 {lbl:KI, h:"Bizga nima bo'ladi?", html:`
  <p>O'zbekistonda isish dunyo o'rtachasidan <b>tezroq</b> kechyapti. Tog'dagi muzliklar kichraymoqda, ular esa yozgi suvimizning zaxirasi. Jazirama kunlar va chang bo'ronlari ko'paymoqda.</p>
  <p>Qishda Toshkent havosining boshqa dardi bor: <b>PM2.5</b>, soch tolasidan 30 baravar mayda zarralar. Ular o'pkadan qonga o'tadi. Manbasi — ko'mir, mazut, mashina, chang. Sovuq havo pastda qamalib, tutunni ko'tarilishga qo'ymaydi.</p>
  <ul><li>Havo sifati ko'rsatkichini telefondan ko'ring. Qizil bo'lsa, bola va keksalar kam chiqsin, oddiy tibbiy emas, <b>N95/FFP2</b> niqob kerak.</li>
  <li>Xazon va axlat yoqmang: bitta uyum o'nlab mashinadek tutaydi.</li>
  <li>Uyning <b>issiqni ushlashi</b> (deraza, tom) ham pulni, ham havoni tejaydi.</li>
  <li>Bir tup soyali daraxt ko'chani bir necha daraja salqinlatadi.</li></ul>`},
 {lbl:CH, h:"Osmon va tarozi", html:`
  <p>Rahmon surasida osmon va tarozi bitta oyatda uchrashadi:</p>
  ${AR("وَالسَّمَاءَ رَفَعَهَا وَوَضَعَ الْمِيزَانَ ۝ أَلَّا تَطْغَوْا فِي الْمِيزَانِ")}
  <p><b>Ma'nosi:</b> Osmonni baland ko'tardi va mezonni (tarozi, muvozanatni) o'rnatdi. Toki mezonda haddan oshmanglar. <span class="src">— Rahmon, 7–8</span></p>
  <p>Mufassirlar mezonni adolat va savdodagi tarozi deb tushuntirgan. Osmon bilan yonma-yon kelishi esa ma'noni kengaytiradi: borliq o'lchov ustida turibdi, sen ham o'lchovni buzma. Millionda 280 yoki 420 — zarradek farq. Butun sayyora esa uni sezdi.</p>
  <p>Kimyo isishning sababini ko'rsatadi. Lekin kelajak avlodning haqqini formulada topib bo'lmaydi. U — adolat masalasi, ya'ni yana o'sha mezon.</p>`},
 {lbl:D, h:"Ozon: tuzatsa bo'ladi", deep:true, html:`
  <p>Osmonning 15–35 kilometr balandligida <b>ozon</b> (O₃) qatlami bor, u Quyoshning xavfli ultrabinafsha nurini yutadi. 1970-yillarda olimlar sovutgich va aerozoldagi freonlar uni yemirishini hisoblab chiqdi: bitta xlor atomi katalizator bo'lib (11-dars), o'n minglab ozon molekulasini buzadi. 1985-yilda Antarktida ustida «tuynuk» topildi.</p>
  <p>1987-yilda davlatlar Monreal bitimini imzolab, freonlardan voz kechdi. Bugun ozon qatlami tiklanyapti va asr o'rtalarida oldingi holiga yaqinlashishi kutiladi. Demak, odamzod kelishib, o'zi buzganini <b>tuzata oladi</b>. Umidsizlikka o'rin yo'q.</p>
  <p>Ozon yuqorida qalqon, pastda esa zahar: mashina tutuni ustiga yozgi quyosh tushsa, yer yuzida hosil bo'lib, o'pkani kuydiradi. Bir modda, ikki o'rin (16- va 37-darslar). CO₂ esa uzoq turadi: bugun chiqqan gazning bir qismi ming yildan keyin ham havoda bo'ladi.</p>`},
 {lbl:X, h:"Tushib ketishdan ushlab turgan", html:`
  <p>Ikki shisha bizga ko'rpaning qalinlashayotganini ko'rsatdi. Lekin avvalo ko'rpaning <b>o'zi</b> uchun shukr: u bo'lmasa, dengizlar muz edi. Tepamizdagi havo besh ming trillion tonna keladi va u bizni ezmaydi, isitadi, himoya qiladi, nafas bo'ladi.</p>
  ${NM(38)}
  ${AR("وَيُمْسِكُ السَّمَاءَ أَن تَقَعَ عَلَى الْأَرْضِ إِلَّا بِإِذْنِهِ ۗ إِنَّ اللَّهَ بِالنَّاسِ لَرَءُوفٌ رَّحِيمٌ")}
  <p><b>Ma'nosi:</b> Osmonni Uning iznisiz yerga tushib ketishidan ushlab turadi. Albatta, Alloh odamlarga juda shafqatli va rahmlidir. <span class="src">— Hajj, 65</span></p>
  <p>Shu bahorda bitta ko'chat eking. Soyasidan siz emas, nevarangiz foydalansa ham.</p>`}
 ],
 quiz:[
  {q:"Issiqxona gazlari nima qiladi?", o:["Quyosh nurini yaratadi","Yerdan qaytgan infraqizil nurni ushlaydi","Havoni sovitadi","Yomg'ir yog'diradi"], a:1},
  {q:"Tabiiy «ko'rpa» bo'lmasa, Yer o'rtacha necha daraja bo'lardi?", o:["+15","0","−18","−100"], a:2},
  {q:"PM2.5 dan qaysi niqob himoya qiladi?", o:["Doka","N95/FFP2","Sharf","Hech biri"], a:1},
  {q:"Ozon qatlami bilan nima bo'lyapti?", o:["Butunlay yo'qoldi","Bitim tufayli tiklanyapti","O'zgarmagan","Muzlab qoldi"], a:1},
  {q:"«Toki mezonda haddan oshmanglar» — qaysi sura?", o:["Rahmon","Hajj","Rum","Mulk"], a:0}],
 think:"Nevarangiz «siz nima qilgandingiz?» deb so'rasa, bitta aniq javobingiz nima bo'lishini istaysiz?"
};
E[38]={ sim:{after:1,id:'kClimate'}, share:{quote:"Havo — Yerning ko'rpasi. Shukr uning borligiga, ehtiyot uning qalinligiga.", ar:"أَلَّا تَطْغَوْا فِي الْمِيزَانِ", mean:"«Toki mezonda haddan oshmanglar» — Rahmon, 8"} };

// ================= 39-dars =================
L[39]={ title:"Alkimyodan kimyoga: Jobir va Roziy", parts:[
 {lbl:B1, h:"Oltin izlab, kimyoni topganlar", html:`
  <p>Ming yildan ortiq vaqt mobaynida dunyoning eng aqlli odamlari bitta orzu ortidan quvdi: qo'rg'oshinni oltinga aylantirish. Tun bo'yi pech yonida o'tirishdi, simob bug'idan zaharlanishdi, boyliklarini kuydirishdi. Oltin chiqmadi. Birortasidan ham.</p>
  <p>Lekin har muvaffaqiyatsiz kechadan nimadir qoldi: yangi idish, yangi usul, yangi modda. Bir hikoya bor: ota o'layotib, dangasa o'g'illariga «bog'da oltin ko'milgan» deydi. Ular bog'ni ag'darib chiqadi, oltin yo'q. Bahorda esa uzum misli ko'rilmagan hosil beradi. <b>Kimyo — o'sha uzum.</b></p>`},
 {lbl:KI, h:"Jobir: qo'l bilan bilish", html:`
  <p>VIII asrda Kufada <b>Jobir ibn Hayyon</b> nomi bilan mashhur kimyogar yashagan. Unga nisbat berilgan yuzlab risolada bitta fikr qayta-qayta uchraydi: kimyoda birinchi narsa — <b>amaliy ish va tajriba</b>. Tajriba qilmagan odam bilimga yetmaydi. O'sha davr uchun bu inqilob edi: qadimgi yunon donishmandlari ko'proq o'ylagan, qo'lini kir qilishni kamsitgan.</p>
  <p>Bu asarlarda haydash, kristallash, eritish, filtrlash, sublimatsiya tartib bilan yozilgan. Qaysi risola Jobirning o'zinikiligi haqida tarixchilar bahslashadi: ko'pini keyingi avlod shogirdlari yozgan ko'rinadi. Lekin maktab bo'lgani va bilim to'plangani aniq.</p>
  <p>Eng mashhur asbob — <b>al-anbiq</b> (alambik). Uni quyida o'zingiz ishlatib, atirguldan gulob oling.</p>`},
 {lbl:KI, h:"Roziy: tartib va halollik", html:`
  <p><b>Abu Bakr ar-Roziy</b> (865–925) — shifokor va kimyogar. «Sirlar siri» kitobida u sirni yashirmadi, aksincha, laboratoriyani ochib tashladi: idishlar ro'yxati, moddalar tasnifi, bosqichma-bosqich amallar. Moddalarni <b>mineral, o'simlik, hayvon</b>dan olinganga ajratdi, minerallarni yana guruhladi. Kim qaytarsa ham, o'sha natija chiqsin — bu hozirgi ilmning birinchi sharti.</p>
  <p>U kimyoni <b>dori tayyorlashga</b> burdi, qizamiq va chechakni birinchi bo'lib aniq farqladi. Rivoyat qilinishicha, shifoxona joyini tanlash uchun shaharning turli yeriga go'sht osib, eng kech aynigan joyni ko'rsatgan.</p>
  <p>Ibn Sino esa dadil gap aytdi: metallning rangini o'zgartirish mumkin, lekin <b>bir metallni boshqasiga aylantirib bo'lmaydi</b>. Beruniy metall va toshlarning solishtirma og'irligini hayratlanarli aniqlikda o'lchadi. O'lchov, takror, shubha: alkimyo shu uchovi bilan kimyoga aylandi.</p>
  <p>Izlari tilda qoldi: al-kimyo, alkali, alkogol, alambik, eliksir (al-iksir) — hammasi arabchadan.</p>`},
 {lbl:CH, h:"Ilm so'rash duosi", html:`
  <p>Shu odamlar nega bunchalik izlagan? Ularning Kitobi Payg'ambarga ham bitta narsaning ko'proq bo'lishini so'rashni buyurgan. Mol emas, umr emas:</p>
  ${AR("وَقُل رَّبِّ زِدْنِي عِلْمًا")}
  <p><b>Ma'nosi:</b> «Robbim, ilmimni ziyoda qil», deb ayt. <span class="src">— Toha, 114</span></p>
  <p>Ammo tarixni bezamaylik ham. Yunonlar, hindlar, xitoylar, misrliklar ham kimyoga g'isht qo'ygan. Musulmonlar uni olib, tarjima qilib, tajriba bilan boyitib, keyingilarga berdi. Lavuazye tarozini, Dalton atomni, Mendeleyev jadvalni qo'shdi. Ilm — estafeta, birovning mulki emas.</p>
  <p>Eng og'ir savol bizga qolgan: estafeta tayoqchasi bugun kimning qo'lida va biz yana qachon qo'l uzatamiz?</p>`},
 {lbl:D, h:"Qo'rg'oshindan oltin chiqdimi?", deep:true, html:`
  <p>Ha, XX asrda! Oddiy kimyo elektronlar bilan ishlaydi, elementni esa <b>protonlar soni</b> belgilaydi. Qo'rg'oshinda 82, oltinda 79 ta. Yadro tezlatkichida protonlarni urib chiqarish mumkin. 1980-yilda Glen Siborg vismutdan bir necha ming oltin atomi oldi, CERN olimlari esa 2025-yilda qo'rg'oshin yadrolari to'qnashuvida oltin yadrosi hosil bo'lishini o'lchadi. Narxi oltinnikidan trillion marta qimmat, o'zi esa bir lahzada yo'qoladi.</p>
  <p>Demak, alkimyogarlar orzusi mumkin ekan, faqat ular noto'g'ri eshikni taqillatgan: gap elektronlar qavatida emas, yadroda edi (4-dars).</p>
  <p>Atirgulni to'g'ridan-to'g'ri qaynatmasdan, bug' bilan haydashning foydasi bor: moyi 100 darajadan past haroratda suv bilan birga uchadi va kuymaydi. IX asrda al-Kindiy atirlar haqida alohida kitob yozib, yuzdan ortiq retsept keltirgan.</p>`},
 {lbl:X, h:"Har bilimdon ustida", html:`
  <p>Oltin izlaganlar oltindan qimmatini topdi. Jobir qo'l bilan bilishni, Roziy ochiq yozishni, Ibn Sino shubha qilishni, Beruniy o'lchashni qoldirdi. Payg'ambarimiz (sollallohu alayhi vasallam) ilm izlab yo'lga chiqqan kishiga Alloh jannat yo'lini oson qilishini aytganlar (Muslim, 2699).</p>
  <p>Bilgan sari odam nimani bilmasligini ko'radi. Eng yuqorida esa:</p>
  ${NM(39)}
  ${AR("وَفَوْقَ كُلِّ ذِي عِلْمٍ عَلِيمٌ")}
  <p><b>Ma'nosi:</b> Har bir ilm egasining ustida yana bir biluvchi bordir. <span class="src">— Yusuf, 76</span></p>
  <p>Bugun shu to'rt so'zni yodlang: «Robbi zidniy ilma». Va uni bitta savol bilan birga ayting: bugun nimani bilmoqchisiz?</p>`}
 ],
 quiz:[
  {q:"Jobir maktabining asosiy tamoyili nima edi?", o:["Faqat o'ylash","Amaliy ish va tajriba","Sirni yashirish","Yulduzga qarash"], a:1},
  {q:"Roziy moddalarni qanday ajratgan?", o:["Issiq va sovuq","Mineral, o'simlik va hayvondan olingan","Og'ir va yengil","Shirin va achchiq"], a:1},
  {q:"Bir metallni boshqasiga aylantirib bo'lmaydi, degan olim kim?", o:["Ibn Sino","Paratsels","Volta","Gaber"], a:0},
  {q:"Elementni nima belgilaydi?", o:["Rangi","Protonlar soni","Og'irligi","Narxi"], a:1},
  {q:"«Robbim, ilmimni ziyoda qil» — qaysi sura?", o:["Toha","Yusuf","Hajj","Alaq"], a:0}],
 think:"Hayotingizda «oltin» izlab, «uzum» topgan paytingiz bo'lganmi?"
};
E[39]={ sim:{after:1,id:'kAlembic'}, share:{quote:"Oltin izlaganlar oltindan qimmatini topdi: tajribani.", ar:"وَقُل رَّبِّ زِدْنِي عِلْمًا", mean:"«Robbim, ilmimni ziyoda qil», deb ayt — Toha, 114"} };

// ================= 40-dars =================
L[40]={ title:"Zarradan Yaratuvchiga", parts:[
 {lbl:B1, h:"Mening ismim — uglerod", html:`
  <p>Yulduz ichida tug'ildim. U portlaganda, bo'shliqqa uchdim va million yillar qorong'ida suzdim. Bir changga ilashdim, chang toshga, tosh Yerga aylandi. Vulqon meni havoga pufladi. Bir barg ushlab oldi. Men shirin bo'ldim, keyin don bo'ldim, un bo'ldim, non bo'ldim.</p>
  <p>Kecha kimdir «Bismilloh» deb meni yedi. Hozir men uning ko'zi ortidagi bir hujayradaman va <b>shu satrlarni o'qiyapman</b>. Ertaga nafas bo'lib chiqib ketaman.</p>
  <p>Kitobning birinchi darsida shamga qarab, «u qayerga ketdi?» deb so'ragan edik. Mana javobi: hech qayerga. U safarda.</p>`},
 {lbl:KI, h:"Qirq darsning yo'li", html:`
  <p>Orqaga qaraylik. ${K(1,"Sham alangasi")}dan boshladik. Atomni ochdik, ${K(3,"jadval")}da tartibni ko'rdik, ${K(5,"bog'")}da mehrni. Reaksiyalarda birorta zarra yo'qolmasligini ${K(7,"tarozi")} bilan tekshirdik. ${K(12,"Muvozanat")}ni tanidik.</p>
  <p>Suvga tushib, ${K(14,"erish")} — yo'qolish emasligini bildik. ${K(20,"Temir")}ni osmondan, ${K(21,"oltin")}ni yulduzdan oldik. ${K(26,"Uglerod")}ning to'rt qo'li bilan non, paxta, atirgul yasaldi. Oshxonadan osmongacha chiqdik.</p>
  <p>Hammasi uch narsadan edi: <b>proton, neytron, elektron</b>. Va to'rt-besh qonundan. Endi bitta atom bilan birga oxirgi safarga chiqing: har bir bekat — kitobdan bir dars.</p>`},
 {lbl:KI, h:"Kim almashadi, kim qoladi?", html:`
  <p>Tanangizdagi atomlar oqib turadi. Terining ustki qavati bir oyda, qon tanachalari to'rt oyda, suyak taxminan o'n yilda yangilanadi. Tishlarning emali va miyadagi ko'p nerv hujayralari esa umr bo'yi qoladi, lekin ularning ichidagi moddalar ham almashadi. Bir yil oldingi siz bilan bugungi sizning atomlaringizning katta qismi <b>boshqa-boshqa</b>.</p>
  <p>Ammo siz o'sha odamsiz. Bolaligingizni eslaysiz, va'dangiz bo'yningizda, onangizni o'sha mehr bilan yaxshi ko'rasiz. Daryoning suvi almashadi, daryo qoladi. Qiziq savol: agar siz atomlaringiz bo'lsangiz, <b>qaysi atomlaringiz</b>?</p>
  <p>Yulduzlar tarixidan, 10²⁷ dan ortiq atomdan terilgan bu ko'chma uyda kim yashayapti?</p>`},
 {lbl:CH, h:"Ufqlarda va o'zlarida", html:`
  <p>Kimyo qirq dars davomida bizga <b>«qanday»</b>ni halol aytib berdi. Qanday bog'lanadi, qanday yonadi, qanday oqadi. «Nega umuman qonun bor?», «Men kimman?», «Buni kim uchun?» degan savollarda esa u jim turdi. Bu uning nuqsoni emas, chegarasi.</p>
  ${AR("سَنُرِيهِمْ آيَاتِنَا فِي الْآفَاقِ وَفِي أَنفُسِهِمْ حَتَّىٰ يَتَبَيَّنَ لَهُمْ أَنَّهُ الْحَقُّ")}
  <p><b>Ma'nosi:</b> Tez orada ularga ufqlarda ham, o'zlarida ham oyat-belgilarimizni ko'rsatamiz. Toki uning haq ekani ularga oydin bo'lsin. <span class="src">— Fussilat, 53</span></p>
  <p>Harfni o'rganish — xatni o'qish uchun. Atomlar — harflar, moddalar — so'zlar, tirik jon — jumla. Kimyogar harflarni taniydi. Xatni kim yozganini va <b>kimga</b> yozganini esa qalb so'raydi. Siz bu qirq darsda ikkalasini birga mashq qildingiz.</p>`},
 {lbl:D, h:"Hali ochilmagan eshiklar", deep:true, html:`
  <p>Kimyo tugamagan. Birinchi tirik hujayra qanday yo'l bilan paydo bo'lgani tajribada qayta yaratilgan emas. Aminokislotalarning deyarli hammasi nega «chap qo'l» ekani (33-dars) noma'lum. Suvning o'zida yetmishga yaqin g'alati xossa bor va hammasi ham to'liq tushuntirilmagan.</p>
  <p>118-elementdan keyin nima? Olimlar og'irroq, lekin barqarorroq «orol»ni izlayapti. Xona haroratida qarshiliksiz tok o'tkazadigan modda ham hali topilmagan. Balki shu kitobni o'qigan bir bola topar.</p>
  <p>Ehtiyot bo'laylik: «ilm tushuntira olmadi, demak Alloh» desak, ertaga ilm tushuntirsa, dalilimiz yiqiladi. Mo'min uchun <b>tushuntirilgan</b> narsa ham oyat. Qonunning o'zi uning egasini ko'rsatadi, faqat bo'shliq emas.</p>`},
 {lbl:X, h:"Kitobning oxirgi so'zi", html:`
  <p>Bir zarradan boshladik. Qur'on ham zarrani eslaydi: kim zarra og'irligida yaxshilik qilsa, uni ko'radi (Zalzala, 7). Demak, hech narsa mayda emas: na atom, na tabassum.</p>
  <p>Qirq dars, qirqta eshik, bitta uy. Uy egasi:</p>
  ${NM(40)}
  ${AR("الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ")}
  <p><b>Ma'nosi:</b> Barcha hamd olamlarning Robbi Allohgadir. <span class="src">— Fotiha, 2</span></p>
  <p>Kitobni Payg'ambarimiz (sollallohu alayhi vasallam) «tilga yengil, tarozida og'ir, Rahmonga suyukli» degan ikki jumla bilan yopamiz:</p>
  ${AR("سُبْحَانَ اللَّهِ الْعَظِيمِ، سُبْحَانَ اللَّهِ وَبِحَمْدِهِ")}
  <p><b>Ma'nosi:</b> Ulug' Alloh har qanday nuqsondan pokdir, Allohni hamd bilan poklayman. <span class="src">— Buxoriy, 6406</span></p>
  <p>Endi kitobni yopib, derazani oching va chuqur nafas oling. Laboratoriya eshigi hech qachon yopilmaydi.</p>`}
 ],
 quiz:[
  {q:"Tanadagi uglerod atomlari ilk bor qayerda hosil bo'lgan?", o:["Yer qa'rida","Yulduzlar ichida","Dengizda","Bargda"], a:1},
  {q:"Butun modda asosan qaysi uch zarradan?", o:["Suv, tosh, havo","Proton, neytron, elektron","Oltin, temir, uglerod","Yorug'lik, tovush, issiq"], a:1},
  {q:"Tana atomlari vaqt o'tishi bilan nima bo'ladi?", o:["Hech o'zgarmaydi","Katta qismi almashib turadi","Yo'qoladi","Og'irlashadi"], a:1},
  {q:"Kimyo qaysi savolga eng yaxshi javob beradi?", o:["Qanday?","Nega yashaymiz?","Men kimman?","Kim uchun?"], a:0},
  {q:"«Ufqlarda ham, o'zlarida ham oyatlarimizni ko'rsatamiz» — qaysi oyat?", o:["Fussilat, 53","Toha, 114","Zalzala, 7","Fotiha, 2"], a:0}],
 think:"Shu qirq darsdan qaysi biri sizni o'zgartirdi? Bir odamga aytib bering — bilim shunda ildiz oladi."
};
E[40]={ sim:{after:1,id:'kJourney'}, share:{quote:"Atomlar — harflar, tirik jon — jumla. Xatni kim yozganini qalb so'raydi.", ar:"سَنُرِيهِمْ آيَاتِنَا فِي الْآفَاقِ وَفِي أَنفُسِهِمْ", mean:"«Ularga ufqlarda ham, o'zlarida ham oyat-belgilarimizni ko'rsatamiz» — Fussilat, 53"} };

Object.assign(KIM.KEY,{
 34:"Qizarish 140 daraja atrofida oqsil va qand uchrashganda bo'ladi; ho'l narsa qizarmaydi, qoraygani esa zararli.",
 35:"Havodagi azotni ekinga yetkazish uchun uch karra bog'ni ochish kerak; hosilni eng yetishmagan element belgilaydi.",
 36:"Dori butun tanaga tarqaladi va mos qulfga tushadi; foyda va zarar orasidagi yo'lakni miqdor va vaqt ushlaydi.",
 37:"Kerakli moddaning ham kami va ortig'i zarar; qo'rg'oshin va simobning esa xavfsiz miqdori yo'q.",
 38:"Issiqxona gazlari Yerning ko'rpasi: borligi ne'mat, qalinlashishi xavf.",
 39:"Alkimyo tajriba, o'lchov va ochiq yozish orqali kimyoga aylandi; elementni protonlar soni belgilaydi.",
 40:"Atomlar aylanib yuradi va yo'qolmaydi; kimyo «qanday»ni aytadi, «kim» va «nega»ni qalb so'raydi."
});
KIM.SECSUM[5]="Oxirgi bo'limda kimyo laboratoriyadan chiqib, uyimizga kirdi. Qozonda hid tug'dirdi, dalada azotni nonga aylantirdi, dorixonada qulfga kalit topdi. Zaharda me'yorni, havoda mezonni ko'rsatdi. Oltin izlaganlar tajribani topganini eshitdik va bitta uglerod atomi bilan yulduzdan o'zimizgacha yurdik. Rizq, hayot, shifo, zarar va foyda, shafqat, ilm va olamlar Robbi. Qirq dars tugadi. Sham hali yonib turibdi: endi unga qaraganingizda, boshqacha ko'rasiz.";

Object.assign(KIM.PLUS,{
 34:{qiyos:`<p>Oqsil va qand — bir-birini tanimaydigan ikki mehmon. Sovuq xonada indamay o'tiradi. Issiq choy kelsa, gap ochiladi va yuzlab yangi mavzu tug'iladi: bu hid. Ortiqcha qizdirsangiz esa suhbat janjalga aylanadi: qorayish.</p><p><b>Qiyos qayerda tugaydi:</b> mehmonlar ertasiga yana begona bo'lishi mumkin. Qizargan non esa xom xamirga qaytmaydi.</p>`,
  masala:[
   {q:"Bakteriya har 20 daqiqada ikkilanadi. 10 tasi 3 soatda nechta bo'ladi?", a:"9 marta ikkilanadi: 10 × 512 = 5120."},
   {q:"1 kg guruchga 1,2 kg suv kerak. 750 g guruchga-chi?", a:"900 g."},
   {q:"Reaksiya har 10 darajada 2 marta tezlashsa, 100 dan 120 darajaga o'tganda necha marta?", a:"4 marta: 40 daqiqalik ish 10 daqiqada bitadi."}]},
 35:{qiyos:`<p>Bochkaning taxtalari har xil balandlikda: suv eng past taxtadan oshmaydi. Jamoada ham ishni eng sekin bosqich belgilaydi. Azotning uch karra bog'i — uchta qulfli sandiq: ichida non bor, kaliti esa kamdan-kam qo'lda.</p><p><b>Qiyos qayerda tugaydi:</b> bochkada taxtalar bir-biriga ta'sir qilmaydi. Tuproqda esa bittasining ortig'i boshqasining so'rilishini ham buzishi mumkin.</p>`,
  masala:[
   {q:"Karbamidda 46 foiz azot bor. 50 kg qopda necha kg azot?", a:"23 kg."},
   {q:"Gektariga 120 kg azot kerak. Karbamid qancha ketadi?", a:"120 ÷ 0,46 ≈ 261 kg."},
   {q:"N₂ + 3H₂ → 2NH₃. 28 g azotdan ko'pi bilan qancha ammiak chiqadi?", a:"2 × 17 = 34 g."}]},
 36:{qiyos:`<p>Teshik chelakka suv quyib, sathini ikki chiziq orasida ushlash: juda kam quysangiz, bo'shaydi, ko'p quysangiz, toshadi. Teshik — jigar va buyrak. Shuning uchun ular kasal bo'lsa, miqdor ham o'zgaradi.</p><p><b>Qiyos qayerda tugaydi:</b> chelakdagi suv faqat to'planadi. Dori esa yo'l-yo'lakay boshqa moddaga ham aylanadi va u ham ta'sir qilishi mumkin.</p>`,
  masala:[
   {q:"Yarim chiqarilish davri 4 soat. 12 soatdan keyin necha foizi qoladi?", a:"3 marta yarmi: 12,5 foiz."},
   {q:"Sirop 5 ml da 120 mg. Shifokor 180 mg buyurdi. Necha ml?", a:"180 ÷ 120 × 5 = 7,5 ml."},
   {q:"1000 kishidan yangi dori bilan 30 tasi, eskisi bilan 50 tasi kasallandi. Xavf necha foiz kamaydi?", a:"20 ÷ 50 = 40 foiz (nisbiy). Mutlaq farq esa 1000 kishidan 20 tasi. Reklamada qaysi biri aytilganiga qarang."}]},
 37:{qiyos:`<p>Tuzli ovqat: tuzsizi bemaza, me'yorida mazali, ortig'ini yeb bo'lmaydi. Bu — vodiy. Ko'zga tushgan qum esa «ozgina bo'lsa foydali» emas: birinchi donasidanoq zarar. Bu — qo'rg'oshin.</p><p><b>Qiyos qayerda tugaydi:</b> qumni darrov sezasiz. Qo'rg'oshin esa yillar davomida indamay yig'iladi.</p>`,
  masala:[
   {q:"Tanaga kuniga 10 birlik zahar kiradi, 8 birligi chiqadi. Bir yilda qancha yig'iladi?", a:"2 × 365 = 730 birlik."},
   {q:"Eritma bir qadamda 10 marta suyultiriladi. Millionda bir ulush uchun necha qadam?", a:"6 qadam: 10⁶."},
   {q:"Bola 10 kg, katta odam 70 kg. Bir xil miqdor bolaga necha marta kuchliroq tushadi?", a:"Vazniga nisbatan 7 marta. Shuning uchun bolalarga kattalar dorisini «ozroq» deb bermang."}]},
 38:{qiyos:`<p>Ko'rpa pechka emas: o'zi issiqlik bermaydi, sizniki chiqib ketmasin deydi. Yupqa ko'rpa — tinch uyqu. Ustiga yana uchtasini tashlasangiz — terlab uyg'onasiz.</p><p><b>Qiyos qayerda tugaydi:</b> ko'rpani tashlab yuborsangiz, bir daqiqada salqinlaysiz. Atmosferadagi «ko'rpa» esa asrlab yupqalashadi.</p>`,
  masala:[
   {q:"CO₂ 280 dan 420 ga yetdi. Necha foiz oshgan?", a:"140 ÷ 280 = 50 foiz."},
   {q:"Bitta daraxt yiliga taxminan 20 kg CO₂ yutsa, 2 tonnani necha daraxt bir yilda yutadi?", a:"100 ta."},
   {q:"100 W lik lampa kuniga 5 soat yonadi. O'rniga 12 W LED qo'yilsa, bir yilda necha kVt-soat tejaladi?", a:"88 × 5 × 365 ÷ 1000 ≈ 161 kVt-soat."}]},
 39:{qiyos:`<p>Yaxshi oshpaz retseptni yozib qoldirsa, uni butun shahar pishira oladi. Yashirsa, o'zi bilan ketadi. Roziy — retseptni yozib qoldirgan oshpaz. Ilm tarixi — estafeta: har kim bir bo'lak yuguradi.</p><p><b>Qiyos qayerda tugaydi:</b> estafetada marra bor. Ilmda marra yo'q, faqat keyingi yuguruvchi bor.</p>`,
  masala:[
   {q:"Qo'rg'oshinda 82, oltinda 79 proton. Nechta protonni olib tashlash kerak?", a:"3 ta. Kimyoviy usulda buning iloji yo'q."},
   {q:"3500 kg gulbargdan 1 kg moy chiqadi. 70 kg dan qancha?", a:"20 g."},
   {q:"Roziy 865-yilda tug'ilib, 925-yilda vafot etgan. Necha yil yashagan?", a:"60 yil."}]},
 40:{qiyos:`<p>Kitob harflardan iborat, lekin ma'no harflarda emas. Xatni eritib siyohini tahlil qilsangiz, tarkibini bilasiz, lekin «sog'indim» degan gapni topmaysiz. Atom ham harf.</p><p><b>Qiyos qayerda tugaydi:</b> oddiy xat qog'ozda qotib turadi. Bu kitob esa har lahza qayta yoziladi va siz uning ham o'quvchisi, ham satrisiz.</p>`,
  masala:[
   {q:"Tanada 7 × 10²⁷ atom bor. Har soniyada milliardtasini sansangiz, necha yil ketadi (1 yil ≈ 3,15 × 10⁷ s)?", a:"7 × 10¹⁸ soniya ÷ 3,15 × 10⁷ ≈ 2,2 × 10¹¹ yil: koinot yoshidan 16 marta ko'p."},
   {q:"Qon tanachasi 120 kunda almashadi. Bir yilda qoningiz necha marta yangilanadi?", a:"365 ÷ 120 ≈ 3 marta."},
   {q:"Kuniga bitta dars o'qigan odam 40 darsni necha haftada tugatadi? Har birini bir kishiga aytib bersa-chi?", a:"6 haftaga yaqin. Va qirqta sadaqa."}]}
});
Object.assign(BIB,{
  mcgee:"H. McGee, «On Food and Cooking» (Taom va oshxona haqida), 2004.",
  maillard:"L.-C. Maillard, aminokislota va qandlar reaksiyasi, 1912.",
  whoFood:"JSST, «Xavfsiz oziq-ovqatning beshta qoidasi»; botulizm haqida ma'lumotnoma.",
  crookes:"W. Crookes, bug'doy va azot muammosi haqidagi nutq, 1898.",
  smil:"V. Smil, «Enriching the Earth: Fritz Haber, Carl Bosch», 2001.",
  tu:"Tu Youyou, artemizinin haqida Nobel ma'ruzasi, 2015.",
  goodman:"«Goodman & Gilman's: The Pharmacological Basis of Therapeutics» (Farmakologiya).",
  sinoTib:"Abu Ali ibn Sino, «Tib qonunlari», II kitob: dorilarni sinash shartlari.",
  casarett:"«Casarett & Doull's Toxicology» (Toksikologiya).",
  whoLead:"JSST, qo'rg'oshin va simob bo'yicha ma'lumotnomalar; tamaki bo'yicha hisobot.",
  patterson:"C. Patterson, Yerning yoshi, 1956; qo'rg'oshin ifloslanishi, 1965.",
  foote:"E. Foote, «Circumstances affecting the Heat of the Sun's Rays», 1856.",
  ipcc6:"IPCC, Oltinchi baholash hisoboti, 2021–2023; NOAA, CO₂ kuzatuvlari.",
  ozoneR:"BMT/JMT, ozon qatlami holatini baholash hisoboti, 2022.",
  roziySir:"Abu Bakr ar-Roziy, «Kitob sirr al-asror» («Sirlar siri»), X asr.",
  cernAu:"CERN ALICE, qo'rg'oshin to'qnashuvlarida oltin yadrolari, 2025; G. Seaborg guruhi, 1980–1981.",
  sender:"R. Sender, R. Milo, tana hujayralarining yangilanishi, Nature Medicine, 2021."
});
KIM.BIBKEYS.push('mcgee','maillard','whoFood','crookes','smil','tu','goodman','sinoTib','casarett','whoLead','patterson','foote','ipcc6','ozoneR','roziySir','cernAu','sender');
Object.assign(KIM.SOURCES,{
 34:[["quran","Abasa, 24; Baqara, 172"],["muslim","2734-hadis"],["mcgee"],["maillard"],["whoFood"]],
 35:[["quran","Voqea, 63–64; Rum, 50"],["bukhari","2320-hadis"],["crookes"],["smil"]],
 36:[["quran","Nahl, 69; Shuaro, 80"],["bukhari","5675- va 5678-hadislar"],["muslim","2204-hadis"],["tu"],["sinoTib"],["goodman"]],
 37:[["quran","Baqara, 195; An'om, 17"],["hadisuz","Ibn Moja 2340"],["casarett"],["whoLead"],["patterson"]],
 38:[["quran","Rahmon, 7–8; Hajj, 65"],["foote"],["ipcc6"],["ozoneR"]],
 39:[["quran","Toha, 114; Yusuf, 76"],["muslim","2699-hadis"],["jobirK"],["roziySir"],["cernAu"]],
 40:[["quran","Fussilat, 53; Zalzala, 7; Fotiha, 2"],["bukhari","6406-hadis"],["sender"],["atkins"]]
});
KIM.GLOSS.push(
 ["Alambik","Haydash asbobi; arabcha «al-anbiq»dan. (Kimyo, 39)"],
 ["Ammiak","Azot va vodorod birikmasi (NH₃), o'g'it xomashyosi. (Kimyo, 35)"],
 ["Issiqxona gazi","Yerdan qaytgan issiqlik nurini ushlaydigan gaz: CO₂, suv bug'i, metan. (Kimyo, 38)"],
 ["Mayyar reaksiyasi","Oqsil va qand qizdirilganda jigarrang va xushbo'y bo'lishi. (Kimyo, 34)"],
 ["Nitrat","Azotning suvda oson eriydigan tuzi; ortig'i zararli. (Kimyo, 35)"],
 ["Ozon","Uch atomli kislorod (O₃); yuqorida qalqon, pastda zahar. (Kimyo, 38)"],
 ["Platsebo","Ta'sir moddasi yo'q, ko'rinishi doriga o'xshash tabletka. (Kimyo, 36)"],
 ["PM2.5","Havodagi 2,5 mikrometrdan mayda chang va tutun zarralari. (Kimyo, 38)"],
 ["Yarim chiqarilish davri","Qondagi dorining yarmi yo'qolguncha ketadigan vaqt. (Kimyo, 36)"]
);
})();
