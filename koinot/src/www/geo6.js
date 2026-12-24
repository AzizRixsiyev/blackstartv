// Geografiya kitobi — VI bo'lim: Odam va yer (34–40-darslar)
(function(){
const B1="Boshlanishi", KI="Geografiya", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=GEO.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const AS=(n,t)=>`<a href="#astro/dars-${n}">${t}</a>`, KM=(n,t)=>`<a href="#kimyo/dars-${n}">${t}</a>`, GG=(n,t)=>`<a href="#geo/dars-${n}">${t}</a>`, BI=(n,t)=>`<a href="#bio/dars-${n}">${t}</a>`;
const L=GEO.LESSONS, E=GEO.EXTRAS;
Object.assign(GEO.NAMES,{
  34:["الْعَلِيمُ","Al-Alim","Har tilni, har dildagini biluvchi"],
  35:["الْمُؤْمِنُ","Al-Mu'min","Omonlik beruvchi"],
  36:["الْفَتَّاحُ","Al-Fattoh","Yopiq yo'llarni ochuvchi"],
  37:["الْمُقِيتُ","Al-Muqit","Har jonga ozuqa va quvvat yetkazuvchi"],
  38:["الْهَادِي","Al-Hodiy","To'g'ri yo'lga yo'llovchi"],
  39:["مَالِكُ الْمُلْكِ","Molikul-mulk","Butun mulkning yagona egasi"],
  40:["الْوَارِثُ","Al-Voris","Hamma ketgach, qoluvchi"]
});
for(let n=34;n<=40;n++) GEO.SECTIONS[5].l.find(x=>x[0]===n)[2]=GEO.NAMES[n][1];

// ================= 34-dars =================
L[34]={ title:"Xalqlar va tillar", parts:[
 {lbl:B1, h:"Ikki daftarli olim", html:`
  <p>XI asr. <b>Mahmud Koshg'ariy</b> otda yuribdi: Chindan Rumgacha turkiy qabilalar orasida. Har ovulda bir savol: «Buni sizlarda nima deyishadi?» Yozadi. Maqol aytishsa, yozadi. Yig'i-yo'qlovni ham yozadi.</p>
  <p>1070-yillarda Bag'dodda kitobini tugatdi: <b>«Devonu lug'otit turk»</b>. Ichida bir <b>xarita</b> ham bor: dumaloq dunyo, o'rtasida turkiy yurtlar, chetida Yaponiyagacha. Bu til xaritasi edi, ehtimol, dunyodagi ilklaridan.</p>
  <p>Kitob asrlar davomida ko'zdan yo'qoldi. 1910-yillarda Istanbulda eski kitob bozorida bir ayol uni sotishga olib chiqdi. Xaridor topilmasa, <b>bir millatning yoshligi</b> yo'qolib ketishi mumkin edi.</p>`},
 {lbl:KI, h:"Yetti ming til", html:`
  <p>Bugun Yerda 8,3 milliard odam <b>yetti mingdan ortiq</b> tilda gapiradi. Taqsimoti g'alati: yigirmatacha til insoniyatning yarminiki. Papua — Yangi Gvineyaning o'zida esa sakkiz yuzdan ortiq til bor.</p>
  <p>Sababi — <b>geografiya</b>. Baland tog', qalin o'rmon va orol odamlarni ajratadi, ajralgan til o'z yo'liga ketadi. Dasht esa yo'l: turkiy tillar Yoqutistondan Istanbulgacha yoyilgan bo'lsa ham, «suv», «tosh», «ko'z» deyarli bir xil. Tajribada shuni sinang: tog' va aloqa tilni qanday o'zgartiradi.</p>
  <p>Til — odam qo'shnisidan nima olganini eslab yuradigan daftar. O'zbekchada <b>kitob</b> arabdan, <b>daraxt</b> forsdan, <b>stol</b> rusdan kelgan. «Shakar» sanskritcha, u bilan butun dunyo choy ichadi.</p>`},
 {lbl:KI, h:"Teri rangi nima?", html:`
  <p>Quyosh kuchli joyda terida <b>melanin</b> ko'p: u ultrabinafsha nurdan asraydi. Quyosh kam joyda teri och: D vitamini uchun nur o'tishi kerak. Teri rangi — bobolar yashagan <b>kenglikning</b> soyasi, xolos.</p>
  <p>Ikki begona odamning DNKsi <b>99,9 foiz</b> bir xil. Qolgan farqning ham ko'pi bir xalqning o'z ichida. «Oq irq», «qora irq» degan chiziqni genetika topolmaydi.</p>
  <p>Shunday bo'lsa ham, odamlar shu teri uchun qul qilingan va o'ldirilgan. Olimlar ham bunga «ilmiy» bahona to'qigan. Ilm keyin o'zini <b>tuzatdi</b>. Vahiy esa oldinroq aytgan edi.</p>`},
 {lbl:CH, h:"Tanishish uchun", html:`
  ${AR("يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا ۚ إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ")}
  <p><b>Ma'nosi:</b> Ey odamlar! Biz sizlarni bir erkak va bir ayoldan yaratdik va <b>o'zaro tanishishingiz</b> uchun xalqlar va qabilalar qildik. Alloh huzurida eng hurmatlingiz eng taqvoli bo'lganingizdir. <span class="src">— Hujurot, 13</span></p>
  <p>Diqqat qiling: «tortishishingiz» yoki «o'lchashishingiz» uchun emas. Farq — <b>tanishish uchun bahona</b>.</p>
  <p>Genetika «bir xilsiz» deydi. Lekin «teng hurmat qil» demaydi: bu DNKda yozilmagan. Va oxirgi jumla o'lchov asbobini ham olib qo'yadi: taqvoni na pasport, na til, na mikroskop ko'rsatadi.</p>`},
 {lbl:D, h:"Jim qolayotgan tillar", deep:true, html:`
  <p>Tillarning <b>qirq foizdan ortig'i</b> xavf ostida: bolalar endi unda gapirmayapti. Til o'lganda faqat so'z emas, qaysi o't nima davo, qaysi shamol nima xabar, degan bilim ham ketadi.</p>
  <p>Orqaga qaytarsa bo'ladimi? <b>Ibroniycha</b> asrlar davomida asosan ibodat va kitob tili edi, bugun uyda gapirishadi. Yangi Zelandiyada <b>maori</b> buvilar bog'chaga borib, nabiralarga o'z tilida gapirib berishdi va til jonlandi. Siri oddiy: <b>uyda gapirish</b>.</p>
  <p>Ikki tilli bola «adashib ketadi» degan gap — <b>afsona</b>. Boshida so'zlarni aralashtirishi oddiy hol, keyin ikkisi joyiga tushadi. Bolangizga ona tilini berib, ustiga boshqasini qo'shavering.</p>
  <p>Til oilasi — shajara. O'zbek, uyg'ur, turk, qozoq bir oila; tojik, hind, rus, ingliz boshqa bitta oila: «mother», «modar», «mat'» bekorga o'xshash emas.</p>
  <p>«Dunyoning birinchi tili falon til edi» degan gaplar esa isbotsiz: yozuvdan oldingi tillarni ilm bir necha ming yildan nariga tiklay olmaydi.</p>`},
 {lbl:X, h:"Belgi", html:`
  ${AR("وَمِنْ آيَاتِهِ خَلْقُ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافُ أَلْسِنَتِكُمْ وَأَلْوَانِكُمْ")}
  <p><b>Ma'nosi:</b> Osmonlar va yerning yaratilishi, tillaringiz va ranglaringizning <b>turlichaligi</b> ham Uning belgilaridandir. <span class="src">— Rum, 22</span></p>
  <p>Osmonlar, yer va... qo'shningizning tili. Bitta jumlada, yonma-yon! Birovning tilini mazax qilish — <b>oyatni</b> mazax qilish.</p>
  ${NM(34)}
  <p>Koshg'ariydek qiling: bugun buvingiz yoki bobongizdan endi hech kim ishlatmaydigan <b>bitta so'zni</b> so'rang va yozib qo'ying. Qachondir kimgadir u javohir bo'ladi.</p>`}
 ],
 quiz:[
  {q:"Koshg'ariy kitobida lug'atdan tashqari nima bor edi?", o:["Taomlar","Dunyo xaritasi","Yulduz jadvali","Shaxmat"], a:1},
  {q:"Nega tog'li Yangi Gvineyada til juda ko'p?", o:["Odam ko'p","Tog' va o'rmon odamlarni ajratgan","Maktab ko'p","Tasodif"], a:1},
  {q:"Teri rangi asosan nimaga bog'liq?", o:["Aqlga","Bobolar yashagan joyning quyoshiga","Ovqatga","Bo'yga"], a:1},
  {q:"Hujurot 13 ga ko'ra xalqlar nima uchun turlicha?", o:["Urishish uchun","Tanishish uchun","Savdo uchun","Musobaqa uchun"], a:1},
  {q:"Tilni eng yaxshi nima saqlaydi?", o:["Muzey","Uyda bolalar bilan gapirish","Qonun","Kompyuter"], a:1}],
 think:"Boshqa xalqdan bitta do'stingiz bormi? U sizga qaysi dunyoni ochdi?"
};
E[34]={ sim:{after:1,id:'gTongue'}, share:{quote:"Farq — tanishish uchun bahona.", ar:"وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا", mean:"«Tanishishingiz uchun xalqlar va qabilalar qildik» — Hujurot, 13"} };

// ================= 35-dars =================
L[35]={ title:"Shaharlar", parts:[
 {lbl:B1, h:"Nasosni o'chirgan xarita", html:`
  <p>London, 1854-yil. Soho mahallasida o'n kunda besh yuzdan ortiq odam vabodan o'ldi. Hamma aybni <b>badbo'y havoga</b> qo'ydi. Doktor <b>Jon Snou</b> esa eshikma-eshik yurib, har o'lgan odamni xaritaga bitta chiziqcha qilib qo'ydi.</p>
  <p>Chiziqchalar bitta nuqta atrofida to'plandi: Brod-strit ko'chasidagi <b>suv nasosi</b>. Yonidagi pivoxona ishchilari omon edi: ular suv ichmasdi. Snou nasos dastagini oldirib tashlatdi. Keyin aniqlandi: quduqdan bir metrcha narida oqova chuquri bor ekan.</p>
  <p>Bitta xarita shaharlarning <b>yer ostini</b> qayta qurdirdi: toza suv va kanalizatsiya. U dorilarning ko'pidan ortiq jon saqlagan.</p>`},
 {lbl:KI, h:"Odam nega to'planadi?", html:`
  <p>1950-yilda shaharda har besh kishidan biri yashardi, bugun <b>qariyb yarmi</b>. Eng kattasi — Jakarta, 42 million atrofida: butun O'zbekistondan ko'p.</p>
  <p>Shahar joyini suv, yo'l va himoya tanlaydi. Toshkent — Chirchiq suvi bilan dasht yo'li uchrashgan joy. Samarqand — Zarafshon. Xiva — cho'l oldidagi <b>oxirgi quduq</b>.</p>
  <p>Shahar odamni ko'paytirmaydi, <b>uchrashuvni</b> ko'paytiradi. Usta shogird topadi, savdogar xaridor, bemor shifokor. Aholi ikki baravar oshsa, g'oya va daromad ikki baravardan <b>ko'proq</b> o'sadi. Afsuski, tirbandlik va jinoyat ham.</p>`},
 {lbl:KI, h:"Ko'cha kimniki?", html:`
  <p>Bitta yo'lakdan soatiga mashinada mingtacha odam o'tadi, tez avtobusda <b>o'n mingtacha</b>. Yangi yo'l qursangiz, bir necha yilda yana to'ladi: qulay yo'l yangi mashinani chaqiradi. Tirbandlikni yo'l emas, <b>tanlov</b> yechadi: metro, avtobus yo'lagi, xavfsiz piyoda yo'li. Tajribada ming kishini o'zingiz tashib ko'ring.</p>
  <p>Eski mahallamiz aqlli edi: tor ko'cha soya beradi, ariq salqinlatadi, choyxona va masjid piyoda yo'lida, qariya yolg'iz qolmaydi. Zamonaviy shaharsozlar buni bugun «<b>15 daqiqalik shahar</b>» deb qayta kashf etyapti.</p>
  <p class="note"><b>Shaharda eng oson saqlanadigan jon — ko'chada:</b> tezlik 30 dan 50 ga chiqsa, urilgan piyodaning o'lim xavfi bir necha baravar oshadi. Hovli va maktab oldida <b>30 dan oshmang</b>, orqada ham kamar taqing, bolani maxsus o'rindiqqa o'tqazing. Gaz hidini sezsangiz: chiroq va gugurt <b>yoqmang</b>, jo'mrakni <b>yoping</b>, derazani <b>oching</b>, tashqariga chiqib 104 ga qo'ng'iroq qiling.</p>`},
 {lbl:CH, h:"Yo'lning haqqi", html:`
  <p>Payg'ambarimiz ﷺ yo'l bo'yida o'tirishdan qaytardilar. Sahobalar: «Boshqa joyimiz yo'q, shu yerda gaplashamiz», deyishdi. «Unday bo'lsa, <b>yo'lga haqqini</b> beringlar», dedilar. «Yo'lning haqqi nima?»</p>
  ${AR("غَضُّ الْبَصَرِ، وَكَفُّ الْأَذَى، وَرَدُّ السَّلَامِ، وَأَمْرٌ بِالْمَعْرُوفِ، وَنَهْيٌ عَنِ الْمُنْكَرِ")}
  <p><b>Ma'nosi:</b> Ko'zni tiyish, <b>ozor bermaslik</b>, salomga alik olish, yaxshilikka chaqirish va yomonlikdan qaytarish. <span class="src">— Buxoriy, 2465</span></p>
  <p>Shaharsoz ko'chaning enini, svetoforini hisoblaydi. Lekin mashinasini yo'lakka qo'ygan, tunda musiqani baland qo'ygan odamni chizma to'xtatmaydi. Ko'chaning <b>haqqi</b> borligini bilish — boshqa bilim.</p>
  <p>Va yana: yo'ldan ozor beradigan narsani olib tashlash <b>iymonning</b> bir bo'lagi deyilgan (Muslim, 35).</p>`},
 {lbl:D, h:"Ibn Xaldun va Jakarta", deep:true, html:`
  <p><b>Ibn Xaldun</b> 1377-yilda shaharning umrini tasvirlagan: birdam odamlar quradi, uch-to'rt avlodda hashamatga o'rganadi, birdamlik ketadi, shahar zaiflashadi. Bugungi sotsiologlar ham undan boshlaydi. Qonuni har doim ishlamaydi, lekin savoli tirik: <b>devor</b> qoldimi yoki birdamlik?</p>
  <p>Jakarta yer osti suvini ko'p tortgani uchun <b>cho'kyapti</b> (${GG(20,"buloq darsi")}), Indoneziya yangi poytaxt qurishni boshlagan. Shahar ham yer qonuniga bo'ysunadi.</p>
  <p>Toshkentda 3,28 million doimiy aholi bor (2026-yil oktabr). Eng ko'p tashvishi — qishki <b>havo</b>: isitish, mashina va vodiyda qamalgan sovuq havo. Yechimi ham geografik: shamol yo'lagini to'smaslik, daraxt, jamoat transporti.</p>
  <p>Umidli tarix ham bor. Seul markazidagi avtomagistralni <b>buzib</b>, ostidagi soyni ochishdi. Tirbandlik kutilganidek oshmadi, atrof bir necha daraja salqinladi, baliq qaytdi. Kopengagen ellik yilda velosiped shahriga aylandi. Bir kunda emas, <b>bir ko'chadan</b> boshlab.</p>`},
 {lbl:X, h:"Omon shahar", html:`
  <p>Ibrohim alayhissalom quruq vodiyda shahar uchun duo qildilar. Avval boylik emas, <b>omonlik</b> so'radilar:</p>
  ${AR("رَبِّ اجْعَلْ هَٰذَا الْبَلَدَ آمِنًا")}
  <p><b>Ma'nosi:</b> Robbim! Bu shaharni omon (tinch) qilgin. <span class="src">— Ibrohim, 35</span></p>
  ${NM(35)}
  <p>«Mo'min» so'zining ildizi ham <b>omonlik</b>: odamlar undan omonda bo'lgan kishi. Shahar shunday odamlardan quriladi. Bugun ko'changizdan <b>bitta</b> ozor beradigan narsani olib tashlang. Tosh bo'lsa ham.</p>`}
 ],
 quiz:[
  {q:"Jon Snou vabo manbasini nima bilan topdi?", o:["Mikroskop","Xarita","Tush","Hid"], a:1},
  {q:"Bir yo'lakdan eng ko'p odamni nima tashiydi?", o:["Yengil mashina","Tez avtobus","Taksi","Mototsikl"], a:1},
  {q:"Gaz hidi kelsa nima qilinadi?", o:["Chiroq yoqib qaraladi","Jo'mrak yopiladi, deraza ochiladi, tashqaridan 104","Gugurt chaqiladi","Uxlanadi"], a:1},
  {q:"Hadisda yo'lning haqqiga nima kiradi?", o:["Tez haydash","Ozor bermaslik","Savdo qilish","Jim yurish"], a:1},
  {q:"Ibrohim a.s. shahar uchun avval nimani so'radilar?", o:["Oltin","Omonlik","Devor","Dengiz"], a:1}],
 think:"Ko'changizdagi odamlar sizdan omondami: ovozingizdan, mashinangizdan, tilingizdan?"
};
E[35]={ sim:{after:2,id:'gStreet'}, share:{quote:"Ko'chaning ham haqqi bor.", ar:"رَبِّ اجْعَلْ هَٰذَا الْبَلَدَ آمِنًا", mean:"«Robbim! Bu shaharni omon qilgin» — Ibrohim, 35"} };

// ================= 36-dars =================
L[36]={ title:"Ipak yo'li", parts:[
 {lbl:B1, h:"Ochilgan pochta", html:`
  <p>1907-yil. Dunxuan yaqinidagi qorovul minorasi xarobasida arxeolog Stein <b>pochta xaltasi</b> topdi. Ichida sug'd tilidagi xatlar, yoshi 1600 yil. Biri Samarqandga ketayotgan edi. Hech biri yetib bormagan.</p>
  <p>Birini <b>Mivnay</b> degan ayol yozgan. Eri uni qizi bilan begona shaharda tashlab ketgan. Pul yo'q, karvonga qo'shiladigan odam yo'q. Yozadi: «Senga xotin bo'lgandan ko'ra, it yo cho'chqaga xotin bo'lsam yaxshi edi».</p>
  <p>Ipak yo'li deganda tuya va ipakni o'ylaymiz. Aslida u — <b>odamlar</b>: qarz, sog'inch, xiyonat va umid.</p>`},
 {lbl:KI, h:"Yo'l emas, to'r", html:`
  <p>Bitta yo'l bo'lmagan. Bu — cho'l va tog'ni aylanib o'tgan <b>yo'llar to'ri</b>. Nomini ham savdogarlar bilmagan: uni 1877-yilda nemis geografi <b>Rixtgofen</b> ommalashtirdi.</p>
  <p>Deyarli hech kim boshidan oxirigacha bormagan. Mol <b>qo'ldan qo'lga</b> o'tgan: xitoylikdan sug'dga, sug'ddan forsga, forsdan suriyalikka. O'rtadagi eng mohir vositachi — bizning <b>sug'dlar</b> edi: Samarqand va Buxoro tili karvonlar tili bo'lgan. Bolasi besh yoshda savodga, keyin savdoga o'rgatilgan, deb yozadi xitoy solnomasi.</p>
  <p>Har 30–40 kilometrda, ya'ni bir kunlik yo'lda <b>karvonsaroy</b>: suv, qo'rg'on, yem. Yurtimizdagi ko'p shahar shunday tug'ilgan. Tajribada karvonga o'zingiz bosh bo'ling.</p>`},
 {lbl:KI, h:"Eng qimmat yuk", html:`
  <p>Ipak, ziravor va oltindan qimmatrog'i vazni yo'q yuk edi. Sharqdan: <b>qog'oz</b>, porox, kompas. G'arbdan: uzum, shisha, musiqa. Hinddan: <b>nol</b> va o'nlik raqamlar. Ular Xorazmda <b>al-Xorazmiy</b> qo'liga tushib, dunyoga «algoritm» bo'lib ketdi.</p>
  <p>Samarqand <b>qog'ozi</b> VIII asrdan mashhur bo'ldi va Bag'dod kutubxonalarini to'ldirdi. Qog'oz bo'lmasa, Buxoriyning kitobi ham, Ibn Sinoniki ham bunchalik tarqalmasdi.</p>
  <p>Islom Indoneziya va Afrikaning ko'p joyiga qo'shin bilan emas, <b>savdogar</b> bilan borgan. Lekin yo'l hammaga ochiq: 1340-yillarda <b>vabo-o'lat</b> ham shu yo'ldan yurib, Yevropaning uchdan birini olib ketdi.</p>`},
 {lbl:CH, h:"Baraka hisobi", html:`
  <p>Payg'ambarimiz ﷺ o'zlari ham karvon bilan Shomga borgan savdogar edilar. U zot aytganlar:</p>
  ${AR("فَإِنْ صَدَقَا وَبَيَّنَا بُورِكَ لَهُمَا فِي بَيْعِهِمَا، وَإِنْ كَتَمَا وَكَذَبَا مُحِقَتْ بَرَكَةُ بَيْعِهِمَا")}
  <p><b>Ma'nosi:</b> Agar (sotuvchi va xaridor) rost gapirib, <b>aybini ochiq aytsa</b>, savdolariga baraka beriladi. Yashirib, yolg'on gapirsa, savdolarining barakasi o'chiriladi. <span class="src">— Buxoriy, 2079</span></p>
  <p>Iqtisodchi ishonchning foydasini o'lchaydi: rostgo'y savdogarga qarz berishadi, qayta kelishadi. Sug'dlar aynan shu bilan yutgan. To'g'ri, lekin <b>baraka</b> foydaning boshqa nomi emas. Ba'zan rostgo'y odam bugun <b>yutqazadi</b>. Hisob esa bugun yopilmaydi.</p>`},
 {lbl:D, h:"Yo'l nega so'ndi?", deep:true, html:`
  <p>Ko'pchilik «Vasko da Gama Hindistonga dengiz yo'lini topdi va Ipak yo'li o'ldi» deydi. Unchalik oddiy emas. Dengiz yo'li ming yil oldin ham bor edi: arab va hind kemalari musson bilan yurgan (${GG(16,"oqimlar darsi")}). Kema bitta safarda <b>ming tuyaning</b> yukini olardi. Quruqlikdagi savdo urush va parchalanish bilan asta <b>o'zgardi</b>, butunlay to'xtamadi.</p>
  <p>Ipak siri ming yillar saqlangan. VI asrda ikki rohib ipak qurti tuxumini <b>hassasi ichida</b> Konstantinopolga olib kelgan, deb rivoyat qilinadi. Bugun O'zbekiston pilla yetishtirishda dunyoda <b>uchinchi</b> o'rin atrofida.</p>
  <p>Bir pilla — bir kilometrgacha uzluksiz ip. Bitta qurt uni uch kunda to'qiydi (${KM(32,"plastmassa darsi")}).</p>
  <p>O'zbekiston dunyodagi ikkita <b>ikki karra yopiq</b> davlatdan biri: dengizga chiqish uchun kamida ikki chegara kerak. Shuning uchun biz uchun yo'l — hashamat emas, <b>nafas</b>. Temiryo'l, qo'shni bilan yaxshi munosabat — zamonaviy karvonsaroy.</p>`},
 {lbl:X, h:"Yelkalarida yuring", html:`
  ${AR("هُوَ الَّذِي جَعَلَ لَكُمُ الْأَرْضَ ذَلُولًا فَامْشُوا فِي مَنَاكِبِهَا وَكُلُوا مِن رِّزْقِهِ ۖ وَإِلَيْهِ النُّشُورُ")}
  <p><b>Ma'nosi:</b> U yerni sizlarga bo'ysunuvchan qilib qo'ygan Zotdir. Uning <b>yelkalarida</b> yuring va rizqidan yenglar. Qayta tirilish ham Ungadir. <span class="src">— Mulk, 15</span></p>
  <p>Oyat «yuring», «yenglar» deb turib, birdan yo'lning <b>oxirini</b> eslatadi. Har karvonning oxirgi bekati bor.</p>
  ${NM(36)}
  <p>Mivnayning xati egasiga yetmadi. Lekin 1600 yildan keyin <b>bizga</b> yetdi. Bugun uzoqdagi bir yaqiningizga xabar yozing. Yetib borsin.</p>`}
 ],
 quiz:[
  {q:"Ipak yo'li aslida nima edi?", o:["Bitta tosh yo'l","Yo'llar to'ri, mol qo'ldan qo'lga o'tgan","Temiryo'l","Daryo"], a:1},
  {q:"Karvonlar tilida kimlar gapirgan?", o:["Rimliklar","Sug'dlar","Vikinglar","Inklar"], a:1},
  {q:"Samarqand VIII asrdan nimasi bilan mashhur bo'ldi?", o:["Qog'ozi","Kemasi","Kofesi","Kompasi"], a:0},
  {q:"Hadisda savdoga baraka nima bilan keladi?", o:["Baland narx","Rostgo'ylik va aybini aytish","Reklama","Yashirish"], a:1},
  {q:"O'zbekiston geografik jihatdan qanday davlat?", o:["Orol","Ikki karra yopiq","Dengiz bo'yida","Qutbda"], a:1}],
 think:"Savdo yoki ishda aybini ochiq aytib, yutqazgan paytingiz bo'lganmi? Keyin nima bo'ldi?"
};
E[36]={ sim:{after:1,id:'gCaravan'}, share:{quote:"Hisob bugun yopilmaydi.", ar:"فَامْشُوا فِي مَنَاكِبِهَا وَكُلُوا مِن رِّزْقِهِ", mean:"«Yerning yelkalarida yuring va Uning rizqidan yenglar» — Mulk, 15"} };

// ================= 37-dars =================
L[37]={ title:"Suv, non va yer", parts:[
 {lbl:B1, h:"Och qolib, urug'ni yemagan odamlar", html:`
  <p>Leningrad, 1941–42-yil qishi. Shahar qamalda, eng og'ir haftalarda ko'pchilikka kuniga 125 gramm non. Institut yerto'lasida <b>tonnalab</b> guruch, bug'doy, yong'oq turibdi: dunyodagi eng katta urug'lar to'plami. Uni <b>Nikolay Vavilov</b> ellikdan ortiq mamlakatdan, jumladan, bizning tog'lardan yig'gan edi.</p>
  <p>Olimlar navbat bilan qo'riqladi. Guruch saqlovchisi ochlikdan o'ldi. Yeryong'oq saqlovchisi stol ustida o'ldi. Bir hovuchini ham <b>yemadilar</b>: bu ertangi kunning noni edi.</p>
  <p>Vavilovning o'zi esa o'sha paytda tuhmat bilan qamalgan edi va 1943-yilda <b>qamoqda ochlikdan</b> vafot etdi. Butun dunyoni to'ydirmoqchi bo'lgan odam. Bugungi ko'p nav o'sha urug'lardan kelib chiqqan.</p>`},
 {lbl:KI, h:"Likopchadagi xarita", html:`
  <p>Yashashga yaroqli yerning deyarli <b>yarmi</b> dehqonchilikda. Uning ham uchdan ikki qismidan ko'pi — mol uchun yaylov va yem. Odam oladigan chuchuk suvning <b>yetmish foizi</b> dalaga ketadi.</p>
  <p>Bir kilogramm bug'doyga taxminan 1800 litr, guruchga 2500, mol go'shtiga <b>15 000 litr</b> suv ketadi (ko'pi yomg'ir suvi). Biz suvni ichmaymiz, <b>yeymiz</b>.</p>
  <p>Bu go'sht yemang, degani emas: dashtda haydab bo'lmaydigan yerda poda — eng oqilona dehqonchilik. Bu <b>hisobini bilish</b>. Tajribada o'z dasturxoningizni tuzing.</p>`},
 {lbl:KI, h:"Och odam va axlatdagi non", html:`
  <p>2025-yilda <b>645 million</b> odam och qoldi. Uch yildan beri kamayyapti, bu yaxshi xabar. Lekin dunyo hammaga yetadigan ovqat ishlab chiqaryapti. Yetishmaydigani — non emas, <b>tinchlik, pul va yo'l</b>.</p>
  <p>Shu bilan birga yiliga <b>bir milliard tonna</b> oziq-ovqat (po'chog'i va suyagi bilan) tashlanadi, yarmidan ko'pi — <b>uylarda</b>. Uni o'stirgan yer Xitoydan katta.</p>
  <ul><li>Ozroq suzing, yana olasiz.</li><li>Qolgan nonni muzlating: isitsangiz, yangidek.</li><li>«Gacha iste'mol qilgan ma'qul» — sifat, «gacha yaroqli» — <b>xavfsizlik</b> muddati.</li></ul>
  <p class="note"><b>Uy konservasidan ehtiyot bo'ling:</b> qopqog'i <b>shishgan</b> bankani ochmang, tatib ko'rmang. Shishmagani ham xavfsiz degani emas. <b>Botulizm</b> zahari ta'mini o'zgartirmaydi: ko'z ikkita ko'rsa, qovoq osilsa, yutish qiyinlashsa, darhol <b>103</b>, davosi vaqtida yordam beradi. Uyda go'sht, qo'ziqorin va ko'katni kislotasiz konserva qilmang. Tayyor ovqatni ikki soatdan ortiq issiqda qoldirmang.</p>`},
 {lbl:CH, h:"Ovqatiga qarasin", html:`
  ${AR("فَلْيَنظُرِ الْإِنسَانُ إِلَىٰ طَعَامِهِ ۝ أَنَّا صَبَبْنَا الْمَاءَ صَبًّا ۝ ثُمَّ شَقَقْنَا الْأَرْضَ شَقًّا")}
  <p><b>Ma'nosi:</b> Inson o'z <b>ovqatiga</b> bir qarasin: Biz suvni mo'l quydik, keyin yerni yorib-yordik... <span class="src">— Abasa, 24–26</span></p>
  <p>Bitta burda non oldida to'xtab, ortiga qarash: yomg'ir (${GG(23,"bulut darsi")}), tuproq (${GG(12,"tuproq darsi")}), maysa yer yorib chiqishi, dehqon, tegirmonchi, novvoy. Bu kitobning yarmi — <b>bir burda non</b>.</p>
  <p>Agronom hosilni sentnerda o'lchaydi. «Bu menga <b>berildi</b>» degan his esa tarozida ko'rinmaydi. U bo'lmasa, non axlatga oson tushadi.</p>`},
 {lbl:D, h:"O'n milliardni kim boqadi?", deep:true, html:`
  <p>1960-yillarda «milliardlar och qoladi» deyishgan edi. <b>Norman Borlog</b> past bo'yli, serhosil bug'doy yaratdi va Hindistonda bug'doy hosili bir necha yilda qariyb ikki baravar oshdi: <b>«yashil inqilob»</b>. Narxi ham bo'ldi: suv, o'g'it, bir xil ekin.</p>
  <p>Endi 10 milliardga yaqin odamni <b>yangi o'rmon kesmasdan</b> boqish kerak. Yo'llari: isrofni kamaytirish, hosili past yerlarda hosilni ko'tarish, tomchilatish, yemga kamroq don.</p>
  <p>Biz yeydigan kaloriyaning deyarli yarmi atigi <b>uch ekindan</b>: bug'doy, guruch, makkajo'xori. Bittasiga yangi kasallik kelsa-chi? Shuning uchun <b>yovvoyi nav</b> kerak. Shpitsbergenda, abadiy muz ichida bir milliondan ortiq urug' namunasi saqlanadigan ombor bor. Suriya urushida Halab urug'xonasi yo'qolganda, zaxirasini aynan o'sha yerdan olishdi.</p>
  <p>O'zbekistonda har odamga sug'oriladigan yer atigi <b>10–11 sotix</b>. Shuning uchun har litr va har quloch — hisobda.</p>
  <p>GMO haqida ham halol javob: hozirgacha ruxsat etilganlari sog'liqqa odatdagidan xavfliroq ekani <b>topilmagan</b>. Savollar esa boshqa: urug' kimniki, dala xilma-xilligi nima bo'ladi.</p>`},
 {lbl:X, h:"Ikki kishilik ovqat", html:`
  <p>Payg'ambarimiz ﷺ aytganlar:</p>
  ${AR("طَعَامُ الِاثْنَيْنِ كَافِي الثَّلَاثَةِ، وَطَعَامُ الثَّلَاثَةِ كَافِي الْأَرْبَعَةِ")}
  <p><b>Ma'nosi:</b> Ikki kishining ovqati uch kishiga yetadi, uch kishiniki to'rt kishiga yetadi. <span class="src">— Buxoriy, 5392</span></p>
  <p>Ochlik masalasining formulasi shu: <b>ko'proq</b> emas, <b>birga</b>.</p>
  ${NM(37)}
  <p>Bugun dasturxonda bitta ortiqcha likopcha qo'ying. Kim uchunligini <b>keyin</b> topasiz.</p>`}
 ],
 quiz:[
  {q:"Leningrad olimlari nega urug'ni yemadi?", o:["Zaharli edi","Kelajak hosili uchun saqladi","Bilmasdi","Taqiqlangan edi"], a:1},
  {q:"Odam oladigan chuchuk suvning ko'pi qayerga ketadi?", o:["Ichishga","Dehqonchilikka","Zavodga","Cho'milishga"], a:1},
  {q:"Shishgan konserva bankasini nima qilasiz?", o:["Qaynatib yeyman","Ochmay, tatimay tashlayman","Tatib ko'raman","Mushukka beraman"], a:1},
  {q:"Bugungi ochlikning asosiy sababi?", o:["Dunyoda ovqat yetmaydi","Urush, kambag'allik va yetkazib berish","Urug' yo'q","Quyosh kam"], a:1},
  {q:"Hadisga ko'ra ikki kishining ovqati...", o:["Bittaga yetadi","Uch kishiga yetadi","Hech kimga yetmaydi","O'n kishiga yetadi"], a:1}],
 think:"Kecha axlatga nima tashladingiz? U sizgacha qancha yo'l bosgan edi?"
};
E[37]={ sim:{after:1,id:'gPlate'}, share:{quote:"Biz suvni ichmaymiz, yeymiz.", ar:"فَلْيَنظُرِ الْإِنسَانُ إِلَىٰ طَعَامِهِ", mean:"«Inson o'z ovqatiga bir qarasin» — Abasa, 24"} };

// ================= 38-dars =================
L[38]={ title:"Makka va qibla", parts:[
 {lbl:B1, h:"Beruniyning bitta savoli", html:`
  <p>1018-yil, Kobul yaqinidagi qishloq. Kayfiyati og'ir, asbobi ham yo'q <b>Beruniy</b> yozuv taxtasiga yoy chizib, o'lchov olyapti. Keyin butun bir kitob yozdi: shaharlar orasidagi masofani qanday topish haqida. Maqsadini ochiq aytadi: G'azna shahrining <b>qiblasini</b> aniq topish.</p>
  <p>Ilgari odamlar «hojilar yo'li qaysi tomonga ketsa» yoki yulduzga qarab turardi. Beruniy boshqacha savol berdi: Yer dumaloq bo'lsa, <b>«tomon» degani o'zi nima?</b></p>
  <p>Ibodatdagi bitta savol geometriyaning butun bir bo'limini — sferik trigonometriyani o'stirdi.</p>`},
 {lbl:KI, h:"Eng qisqa yo'l egri ko'rinadi", html:`
  <p>Globusga ip torting: Nyu-Yorkdan Makkaga. Ip janubi-sharqqa emas, <b>shimoli-sharqqa</b> ketadi! Xaritada esa Makka «pastda, o'ngda» turibdi. Aldagan — xarita (${GG(2,"xarita darsi")}). Dumaloq yerda eng qisqa yo'l <b>katta aylana</b> bo'ylab yotadi, samolyotlar ham shunday uchadi.</p>
  <p>Toshkentda qibla shimoldan soat mili bo'yicha <b>240°</b>: janubi-g'arb, aniq g'arbdan 30° janubroq. Andijonda 245°, Xivada 227°. Tajribada istalgan shaharni tanlab, ip torting.</p>
  <p class="note"><b>Asbobsiz, bepul va eng aniq usul:</b> yiliga ikki marta Quyosh Ka'baning <b>tik tepasida</b> turadi. Toshkent vaqti bilan <b>27–28-may 14:18</b> va <b>15–16-iyul 14:27</b>. Shu daqiqada tik tayoqning soyasi qibladan <b>teskari</b> tomonga yotadi. Uyingiz qiblasini bir marta shunday belgilab oling. Telefon kompasi esa temir, magnitli g'ilof va mashina yonida adashadi.</p>`},
 {lbl:KI, h:"Ekin o'smaydigan vodiy", html:`
  <p>Makka — dengizdan 70 kilometr ichkarida, yalang'och qora tog'lar orasidagi tor vodiy. Yozda +45, yiliga 100 millimetrcha yomg'ir, u ham ba'zan <b>sel</b> bo'lib keladi. Daryo yo'q, ekin yo'q. Geografiya kitobi bu yerda shahar bo'lmasligi kerak, deydi.</p>
  <p>Ibrohim alayhissalom ham buni bilgan: <b>«ekin o'smaydigan vodiyga»</b> joylashtirdim, dedilar duolarida. Va iqtisodni emas, <b>dillarni</b> so'radilar: «odamlarning dillarini ularga moyil qilgin» (Ibrohim, 37).</p>
  <p>Bugun u yerga har yili o'n millionlab odam boradi. Dunyoning istalgan nuqtasida, har daqiqada kimdir shu vodiyga <b>yuzlanib</b> turibdi.</p>`},
 {lbl:CH, h:"Yaxshilik yuz burishda emas", html:`
  ${AR("فَوَلِّ وَجْهَكَ شَطْرَ الْمَسْجِدِ الْحَرَامِ ۚ وَحَيْثُ مَا كُنتُمْ فَوَلُّوا وُجُوهَكُمْ شَطْرَهُ")}
  <p><b>Ma'nosi:</b> Yuzingni Masjidul Harom <b>tomoniga</b> bur. Qayerda bo'lsangiz ham, yuzlaringizni o'sha tomonga buring. <span class="src">— Baqara, 144</span></p>
  <p>Gradusni surishtirib, vasvasaga tushish shart emas. Payg'ambarimiz ﷺ Madina ahliga: «Mashriq bilan mag'rib orasi — <b>qibla</b>», deganlar (Termiziy, 342). Uzoqdagidan aniq nuqta emas, <b>tomon</b> talab qilinadi, deydi ko'p ulamo. Eski masjid bir-ikki daraja farq qilsa, janjal chiqarmang.</p>
  <p>Internetda «Makka — quruqlikning aniq markazi», «oltin nisbat nuqtasi» degan da'volar yuradi. <b>Ilmiy asosi yo'q</b>: shar yuzida markaz bo'lmaydi, hisob xaritaga qarab o'zgaradi. Makkaning qadri koordinatada emas.</p>
  <p>O'sha suraning o'zi ogohlantiradi: yaxshilik yuzni mashriq yoki mag'ribga burish <b>emas</b>, balki iymon, yetimga berilgan mol, va'daga vafo, sabrdir (Baqara, 177). Kompas yuzni buradi. <b>Dilni</b> esa — yo'q.</p>`},
 {lbl:D, h:"Qibla ilmga nima berdi?", deep:true, html:`
  <p>Bir necha asr davomida <b>Xorazmiy</b>, <b>Habash al-Hosib</b> (Marvdan), <b>Beruniy</b>, <b>Ibn al-Haysam</b> qibla masalasini yechdi. XIV asrda Damashq masjidining vaqt hisoblovchisi <b>al-Xaliliy</b> qo'lda uch mingga yaqin qiymatli jadval tuzdi: istalgan kenglik va uzunlik uchun qibla, xatosi odatda bir-ikki daqiqa yoyi. Kompyutersiz.</p>
  <p>Formula bugun ham o'sha: tan q = sin Δλ ÷ (cos φ · tan φ<sub>M</sub> − sin φ · cos Δλ). Telefoningizdagi ilova shuni hisoblaydi.</p>
  <p>Kosmosda-chi? 2007-yilda <b>Shayx Muszafar Shukor</b> stansiyaga uchganda, Malayziya ulamolari yo'riqnoma tuzdi: imkon bo'lsa Ka'baga, bo'lmasa Yerga, bo'lmasa <b>qayerga imkon bo'lsa</b> (${AS(37,"stansiyadagi hayot")}). Tartib «imkon qadar» so'ziga qurilgan.</p>
  <p>Haj ham geografiya darsi: ikki million odamni tor vodiyda xavfsiz yurgizish uchun olimlar oqim matematikasini o'rganadi. Jamarot ko'prigi shu hisob bilan <b>qayta qurilgan</b>.</p>`},
 {lbl:X, h:"Bitta nuqta", html:`
  ${AR("إِنَّ أَوَّلَ بَيْتٍ وُضِعَ لِلنَّاسِ لَلَّذِي بِبَكَّةَ مُبَارَكًا وَهُدًى لِّلْعَالَمِينَ")}
  <p><b>Ma'nosi:</b> Odamlar uchun qo'yilgan birinchi uy — Bakka (Makka)dagi muborak va olamlarga <b>hidoyat</b> bo'lgan uydir. <span class="src">— Oli Imron, 96</span></p>
  <p>Oyat «musulmonlar uchun» emas, <b>«odamlar uchun»</b> deydi.</p>
  ${NM(38)}
  <p>Tepadan qarasangiz, butun Yer yuzidagi saflar bitta nuqta atrofida ulkan <b>aylanalar</b> chizadi: indoneziyalik g'arbga, marokashlik sharqqa qaragan. Bir-birining <b>yuziga</b>. Keyingi namozda shuni tasavvur qiling: ro'parangizda, dunyoning narigi tomonida kimdir sizga qarab turibdi.</p>`}
 ],
 quiz:[
  {q:"Nyu-Yorkdan qibla taxminan qaysi tomonda?", o:["Janubi-sharq","Shimoli-sharq","G'arb","Janub"], a:1},
  {q:"Toshkentda qibla necha gradus (shimoldan)?", o:["90","180","≈ 240","≈ 330"], a:2},
  {q:"27–28-may kuni Toshkent vaqti bilan 14:18 da nima bo'ladi?", o:["Quyosh tutiladi","Quyosh Ka'ba tepasida turadi, soya qiblaning teskarisini ko'rsatadi","Oy to'ladi","Kun eng qisqa"], a:1},
  {q:"«Makka quruqlikning aniq matematik markazi» degan gap?", o:["Isbotlangan","Ilmiy asosi yo'q","Hadisda bor","Beruniy topgan"], a:1},
  {q:"Baqara 177 ga ko'ra yaxshilik nimada?", o:["Faqat yuz burishda","Iymon, infoq, vafo va sabrda","Safarda","Boylikda"], a:1}],
 think:"Yuzingiz qiblada bo'lganda, dilingiz ko'proq qaysi tomonda bo'ladi?"
};
E[38]={ sim:{after:1,id:'gQibla'}, share:{quote:"Kompas yuzni buradi. Dilni esa — yo'q.", ar:"وَحَيْثُ مَا كُنتُمْ فَوَلُّوا وُجُوهَكُمْ شَطْرَهُ", mean:"«Qayerda bo'lsangiz ham, yuzlaringizni o'sha tomonga buring» — Baqara, 144"} };

// ================= 39-dars =================
L[39]={ title:"Omonatdagi yer", parts:[
 {lbl:B1, h:"Choyxonadagi qur'a", html:`
  <p>1970-yillar, Turkiyaning Alaniya shahri. Baliqchilar bir-biri bilan urushyapti: hamma eng baliq joyga to'r tashlamoqchi, baliq esa kamayyapti. Yechimni davlat ham, olim ham bermadi. Ular choyxonada o'tirib, <b>o'zlari</b> kelishdi, bir necha yil sinab, tuzatib borishdi.</p>
  <p>Har sentabrda qur'a tashlanadi: kim qaysi joydan boshlaydi. Keyin har kuni bittadan sharqqa siljiydi. Hammaga hamma joy tegadi. Qoidani kim buzsa, ertasi kuni o'sha joyga <b>egasi</b> keladi va janjal choyxonada hal bo'ladi.</p>
  <p>Amerikalik olima <b>Elinor Ostrom</b> shunday yuzlab kelishuvni o'rgandi va 2009-yilda Nobel mukofotini oldi. Kitoblarda «umumiy narsa albatta talanadi» deb yozilgan edi. U ko'rsatdi: <b>shart emas</b>.</p>`},
 {lbl:KI, h:"Hammaniki — hech kimniki emasmi?", html:`
  <p>Ko'l bitta, baliqchi to'rtta. Har biri o'ylaydi: «Men olmasam, boshqasi oladi». Hammasi haq, natijada ko'l <b>bo'sh</b>. Bunga «umumiy yaylov fojiasi» deyiladi. Orol, yer osti suvi, havo, okean — hammasi shu masala.</p>
  <p>Ostrom ishlaydigan kelishuvlarda umumiy belgilarni topdi: chegarasi aniq; qoidani <b>foydalanuvchilarning o'zi</b> tuzadi; kimdir kuzatadi; jazo kichigidan boshlanadi; janjalni tez hal qiladigan joy bor.</p>
  <p>Tanish-a? Bu — <b>mirob, hashar va oqsoqollar</b>. Bizning ariqlar ming yil shunday ishlagan. Tajribada ko'lni avval kelishuvsiz, keyin kelishuv bilan sinang.</p>`},
 {lbl:KI, h:"Nima qildik, nima qila olamiz?", html:`
  <p>Olimlar Yerning to'qqizta <b>chegarasini</b> hisoblashga urindi: iqlim, chuchuk suv, o'rmon, jonzotlar, o'g'it va boshqalar. Ko'pidan <b>chiqib ketganmiz</b>. Raqamlar bahsli, yo'nalish emas.</p>
  <p>Bir odam nima qila oladi? Ko'p gapiriladigani bilan ko'p <b>ta'sir qiladigani</b> boshqa-boshqa:</p>
  <ul><li><b>Katta:</b> uyni issiq saqlash, kam mashina, ovqat isrofini to'xtatish, narsani uzoq ishlatish va tuzatish;</li><li><b>O'rta:</b> daraxt, tomchilatish, saralash;</li><li><b>Eng katta:</b> birga. Mahalla, korxona, maktab bitta qoidaga kelishsa.</li></ul>
  <p class="note"><b>Uyda omonat:</b> batareya, simobli termometr va lampani axlatga <b>tashlamang</b>, maxsus idishga topshiring. Termometr sinsa: bolalarni chiqaring, derazani oching, <b>changyutgich ishlatmang</b>, simobni qog'oz bilan yig'ib, suvli idishga soling va 112 ga maslahat so'rang. Dori va moyni kanalizatsiyaga to'kmang.</p>`},
 {lbl:CH, h:"Tog'lar ko'tarmagan yuk", html:`
  ${AR("إِنَّا عَرَضْنَا الْأَمَانَةَ عَلَى السَّمَاوَاتِ وَالْأَرْضِ وَالْجِبَالِ فَأَبَيْنَ أَن يَحْمِلْنَهَا وَأَشْفَقْنَ مِنْهَا وَحَمَلَهَا الْإِنسَانُ")}
  <p><b>Ma'nosi:</b> Biz <b>omonatni</b> osmonlar, yer va tog'larga taklif qildik. Ular uni ko'tarishdan bosh tortdi va undan qo'rqdi. Uni esa inson ko'tardi. <span class="src">— Ahzob, 72</span></p>
  <p>Omonat — faqat tabiat emas. Mufassirlar uni avvalo farz va <b>mas'uliyat</b> deb tushuntirgan: ixtiyor berilgan, demak, javob bor. Yerga munosabat shuning ichida.</p>
  <p>Ekologiya «ushlab turmasang, o'zingga zarar» deydi. Bu to'g'ri, lekin bitta savol qoladi: <b>menga zarari yetmaydigan</b> bo'lsa-chi? O'lganimdan keyingi yuz yil, narigi qit'a? Hisob-kitob shu yerda tugaydi. Omonat shu yerda <b>boshlanadi</b>.</p>`},
 {lbl:D, h:"Kemadagi teshik", deep:true, html:`
  <p>Payg'ambarimiz ﷺ bir masal aytganlar. Odamlar kemaga chiqdi, ba'zisi tepada, ba'zisi <b>pastda</b>. Pastdagilar suv uchun tepadan o'tib, ularni bezovta qilardi. «O'z joyimizdan <b>teshik ochsak</b>, tepadagilarga ozor bermasdik», deyishdi. Agar tepadagilar qo'yib bersa, <b>hammasi halok</b> bo'ladi. Qo'lidan tutsa, hammasi najot topadi (Buxoriy, 2493).</p>
  <p>E'tibor bering: pastdagilarning <b>niyati yomon emas</b> edi. Va ularning ham suvga haqqi bor edi. Yechim faqat «teshma» deyish emas, tepadagi suv yo'lini <b>ochish</b> hamdir. Bugungi boy va kambag'al mamlakatlar bahsining o'zi.</p>
  <p>Tuzatilgan narsalar ro'yxati uzun: ozon qatlami, qo'rg'oshinli benzin (2021-yilda dunyoda butunlay to'xtadi), kitlar, sayg'oq, Shimoliy Orol. Hammasida uch narsa bor edi: <b>o'lchov, kelishuv, sabr</b>.</p>
  <p>Vaqf tushunchasini ham eslang: quduq, bog', yer asli saqlanib, foydasi abadiy odamlarga qoldiriladi. <b>Barqaror taraqqiyot</b> degan atama 1987-yilda paydo bo'lgan, uning ishi esa ming yildan oshgan.</p>`},
 {lbl:X, h:"Yam-yashil va shirin", html:`
  ${AR("إِنَّ الدُّنْيَا حُلْوَةٌ خَضِرَةٌ، وَإِنَّ اللَّهَ مُسْتَخْلِفُكُمْ فِيهَا فَيَنْظُرُ كَيْفَ تَعْمَلُونَ")}
  <p><b>Ma'nosi:</b> Dunyo shirin va <b>yam-yashil</b>. Alloh sizlarni unda (oldingilar o'rniga) qoldiradi va qanday amal qilishingizga qaraydi. <span class="src">— Muslim, 2742</span></p>
  <p>Uy bizga shunday topshirildi. Kaliti qo'limizda, <b>hujjati</b> esa bizda emas.</p>
  ${NM(39)}
  <p>Birovning uyida mehmon bo'lsangiz, ketishdan oldin yig'ishtirasiz. Bugun shunday bitta joyni <b>topganingizdan yaxshiroq</b> qilib qoldiring.</p>`}
 ],
 quiz:[
  {q:"Alaniya baliqchilari masalani qanday yechdi?", o:["Urushib","Qur'a va navbat kelishuvi bilan","Baliqni sotib olib","Dengizni yopib"], a:1},
  {q:"Ostrom nimani ko'rsatdi?", o:["Umumiy narsa doim talanadi","Odamlar kelishib, umumiy boylikni saqlay oladi","Faqat davlat saqlaydi","Baliq tugamaydi"], a:1},
  {q:"Simobli termometr sinsa, nima qilinmaydi?", o:["Deraza ochiladi","Changyutgich ishlatiladi","Bolalar chiqariladi","Suvli idishga yig'iladi"], a:1},
  {q:"Kema masalida teshik ochilsa nima bo'ladi?", o:["Faqat pastdagilar cho'kadi","Hamma halok bo'ladi","Tezroq suzadi","Hech narsa"], a:1},
  {q:"Muslim 2742 da dunyo qanday ta'riflangan?", o:["Qora va achchiq","Shirin va yam-yashil","Bo'sh","Kichkina"], a:1}],
 think:"Siz qaysi «kema»da o'tiribsiz va kim teshik ochyapti? Unga suv yo'lini ko'rsata olasizmi?"
};
E[39]={ sim:{after:1,id:'gShare'}, share:{quote:"Kaliti qo'limizda, hujjati esa bizda emas.", ar:"إِنَّ الدُّنْيَا حُلْوَةٌ خَضِرَةٌ", mean:"«Dunyo shirin va yam-yashil, Alloh sizlarni unda qoldiradi va qanday amal qilishingizga qaraydi» — Muslim, 2742"} };

// ================= 40-dars =================
L[40]={ title:"Yer boshqa yerga almashtirilgan kun", parts:[
 {lbl:B1, h:"Sayohatchi uyga qaytdi", html:`
  <p>1354-yil. Tanjadan yigirma bir yoshda yolg'iz chiqqan <b>Ibn Battuta</b> oxirgi safaridan qaytdi. Endi ellikka yaqinlashgan. Bir necha yil oldin yurtiga birinchi bor qaytayotganda onasining vafot etganini eshitgan, qabrini ziyorat qilgan edi.</p>
  <p>Sulton unga: «Ko'rganlaringni aytib ber», dedi. U <b>yoddan</b> aytdi, kotib yozdi: Makka, Dehli, Samarqand, Maldiv, Mali. O'ttiz yilcha yo'l bitta kitobga sig'di.</p>
  <p>Biz ham uyga qaytdik. Qirq dars oldin xaritasiz chiqqan edik. Endi derazadan qarasangiz, ko'cha o'sha. Lekin <b>siz uning ostini ham, ustini ham bilasiz</b>.</p>`},
 {lbl:KI, h:"Qirq darsning yo'li", html:`
  <p>${GG(1,"Safardan")} boshladik. ${GG(5,"Oyog'imiz ostiga")} tushdik, ${GG(6,"qit'alar")} bilan suzdik. ${GG(8,"Tog'ning ildizini")}, ${GG(9,"zilziladan saqlanishni")}, ${GG(12,"bir kaft tuproqdagi")} olamni ko'rdik.</p>
  <p>${GG(15,"Okean tubiga")} tushdik, ${GG(18,"daryo")} bilan qaridik, ${GG(21,"Orol")} qirg'og'ida jim turdik. ${GG(22,"Shamol")} va ${GG(23,"bulut")}ga boshimizni ko'tardik. ${GG(28,"Cho'l")}, ${GG(29,"o'rmon")}, ${GG(31,"qutb")} va ${GG(33,"o'z hovlimizdagi")} jonzotlar bilan tanishdik. Oxirida ${GG(34,"odam")} kirib keldi: ${GG(36,"karvoni")}, ${GG(37,"noni")} va ${GG(39,"omonati")} bilan.</p>
  <p>Tajribada oxirgi marta globusni aylantiring. Har nuqta — bitta dars. Bosing, va yer sizga <b>xabarini</b> aytsin.</p>`},
 {lbl:KI, h:"Yerning o'z umri", html:`
  <p>Yer 4,5 milliard yoshda. Uning ham kelajagi bor va olimlar uni taxminan hisoblaydi:</p>
  <ul><li><b>ellik ming</b> yildan keyin — navbatdagi muzlik davri kelishi mumkin edi (biz isitganimiz uchun kechikishi mumkin);</li><li><b>250 million</b> yildan keyin — qit'alar yana bitta bo'lib yig'iladi;</li><li><b>bir milliard</b> yildan keyin — Quyosh kuchayib, okeanlar bug'lana boshlaydi;</li><li><b>besh milliard</b> yildan keyin — Quyosh qizil gigantga aylanadi (${AS(25,"yulduz o'limi")}).</li></ul>
  <p>Demak, fan ham aytadi: <b>bu yer abadiy emas</b>. Tog'lar mix, lekin mix ham sug'uriladi. Faqat fanning oxiri sekin va uzoq. Vahiy aytgani esa boshqa kun haqida.</p>`},
 {lbl:CH, h:"Boshqa yer", html:`
  ${AR("يَوْمَ تُبَدَّلُ الْأَرْضُ غَيْرَ الْأَرْضِ وَالسَّمَاوَاتُ ۖ وَبَرَزُوا لِلَّهِ الْوَاحِدِ الْقَهَّارِ")}
  <p><b>Ma'nosi:</b> U kunda <b>yer boshqa yerga</b> almashtiriladi, osmonlar ham. Va ular yagona va qudratli Alloh huzuriga chiqadilar. <span class="src">— Ibrohim, 48</span></p>
  <p>Bu — plitalar siljishi ham, Quyosh kengayishi ham emas. Uni fizika bilan «isbotlash» noto'g'ri yo'l. Mufassirlar ham ikki xil tushungan: yerning <b>sifati</b> o'zgaradi yoki o'zi almashtiriladi. Qachonligini Alloh biladi.</p>
  <p>Payg'ambarimiz ﷺ u yerni tasvirlab berganlar: odamlar elangan un nonidek <b>oppoq</b> yerga yig'iladi. Hadisda shu so'z bor:</p>
  ${AR("لَيْسَ فِيهَا عَلَمٌ لِأَحَدٍ")}
  <p><b>Ma'nosi:</b> Unda hech kimning <b>belgisi</b> (mo'ljali) yo'q. <span class="src">— Muslim, 2790</span></p>
  <p>Geograf uchun bundan qo'rqinchli jumla yo'q. Tog' yo'q, daryo yo'q, chegara yo'q, mulk ustuni yo'q. <b>Xarita tugadi.</b> Har kim o'zi bilan nima olib kelgan bo'lsa, shu qoladi.</p>`},
 {lbl:D, h:"Sizga qolgan yer", deep:true, html:`
  <p>Bu kitobdagi raqamlar eskiradi: aholi, harorat, sayg'oqlar soni. Eskirsin, yangisini <b>siz</b> toping. Ochiq qolgan savollar ham sizniki:</p>
  <ul><li>zilzilani bir kun oldin aytsa bo'ladimi?</li><li>okean tubining xaritalanmagan yetmish foizida nima bor?</li><li>Orolga qancha suv qaytarish mumkin?</li><li>o'n milliard odamni o'rmon kesmasdan qanday boqamiz?</li></ul>
  <p>Geograf bo'lish uchun diplom shart emas. <b>Bir yil</b> bitta joyni kuzating: bitta daraxt, bitta soy. Har oy bitta surat va uch qator. Yil oxirida o'sha joy haqida dunyoda eng ko'p biladigan odam <b>siz</b> bo'lasiz.</p>
  <p>Va eng katta safar — <b>qo'shniga</b>. Jabroil alayhissalom qo'shni haqida shunchalik ko'p vasiyat qilganlarki, Payg'ambarimiz ﷺ uni merosxo'r qilib qo'yadi, deb o'ylaganlar (Buxoriy, 6014). Yigirma ming kilometr naridagi orolni bilib, devor ortidagi odamni bilmasak, xaritamiz <b>chala</b>.</p>`},
 {lbl:X, h:"Kitobning oxirgi so'zi", html:`
  <p>To'qqizinchi darsda zilzila surasini boshlagan edik. O'shanda yer qattiq silkinib, inson: «Unga nima bo'ldi?» degan edi. Keyingi oyat:</p>
  ${AR("يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا ۝ بِأَنَّ رَبَّكَ أَوْحَىٰ لَهَا")}
  <p><b>Ma'nosi:</b> O'sha kuni yer <b>o'z xabarlarini</b> aytib beradi. Chunki Robbing unga vahiy qilgan bo'ladi. <span class="src">— Zalzala, 4–5</span></p>
  <p>Qirq dars biz yer haqida gapirdik. Bir kun kelib, u <b>biz haqimizda</b> gapiradi. Kim ustida sajda qilgan, kim qon to'kkan, kim ko'chat ekkan.</p>
  ${NM(40)}
  ${AR("إِنَّا نَحْنُ نَرِثُ الْأَرْضَ وَمَنْ عَلَيْهَا وَإِلَيْنَا يُرْجَعُونَ")}
  <p><b>Ma'nosi:</b> Albatta, yer va undagilarga Biz <b>voris</b> bo'lamiz va ular Bizga qaytariladilar. <span class="src">— Maryam, 40</span></p>
  <p>Unda nega ko'chat ekamiz? Chunki shunday buyurilgan. Payg'ambarimiz ﷺ: «Qiyomat qoyim bo'lay deb tursa-yu, birortangizning qo'lida <b>ko'chat</b> bo'lsa, ulgursa, uni eksin», deganlar (al-Adab al-Mufrad, 479).</p>
  <p>Kitobni yoping. Eshikni oching. Qo'lingizga ko'chat oling. Yer <b>eshityapti</b>.</p>`}
 ],
 quiz:[
  {q:"Ibn Battuta kitobi qanday yozilgan?", o:["Yo'lda o'zi yozgan","U yoddan aytib bergan, kotib yozgan","Do'sti to'qigan","Xaritadan ko'chirilgan"], a:1},
  {q:"Ibrohim 48 dagi almashtirishni plitalar siljishi deb tushuntirsa bo'ladimi?", o:["Ha","Yo'q, bu Qiyomat haqidagi xabar, fizika bilan isbotlanmaydi","Faqat qisman","Olimlar isbotlagan"], a:1},
  {q:"Hadisda u kungi yerda nima yo'q deyilgan?", o:["Odam","Hech kimning belgisi","Yorug'lik","Ovoz"], a:1},
  {q:"Zalzala surasida yer nima qiladi?", o:["Uxlaydi","O'z xabarlarini aytadi","Muzlaydi","Yo'qoladi"], a:1},
  {q:"Qiyomat arafasida qo'lida ko'chat bo'lgan odam nima qilsin?", o:["Tashlab yuborsin","Ulgursa, eksin","Yashirsin","Sotsin"], a:1}],
 think:"Yer bugungi kuningiz haqida gapirsa, nima degan bo'lardi? Va ertangi kun haqida nima deyishini xohlaysiz?"
};
E[40]={ sim:{after:1,id:'gNews'}, share:{quote:"Qirq dars biz yer haqida gapirdik. Bir kun kelib, u biz haqimizda gapiradi.", ar:"يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا", mean:"«O'sha kuni yer o'z xabarlarini aytib beradi» — Zalzala, 4"} };

Object.assign(GEO.KEY,{
 34:"Tog' va o'rmon tillarni ajratadi, dasht va savdo qo'shadi; teri rangi — bobolar yashagan kenglikning soyasi.",
 35:"Shahar uchrashuvni ko'paytiradi; uni yo'l emas, toza suv, umumiy transport va qo'shniga ozor bermaslik ushlab turadi.",
 36:"Ipak yo'li — yo'llar to'ri; eng qimmat yuki ipak emas, qog'oz, raqam, so'z va ishonch edi.",
 37:"Suvni ichmaymiz, yeymiz; dunyoda ovqat yetarli, yetishmaydigani — tinchlik, adolat va isrofdan saqlanish.",
 38:"Dumaloq yerda qibla katta aylana bo'ylab topiladi: Toshkentda shimoldan 240°; kompas yuzni buradi, dilni emas.",
 39:"Umumiy boylik kelishuvsiz tugaydi, kelishuv bilan yashaydi; yer bizga mulk emas, omonat.",
 40:"Bu yer abadiy emas: bir kun almashtiriladi va o'z xabarlarini aytadi; shungacha ko'chat ekamiz."
});
GEO.SECSUM[5]="Oxirgi bo'limda yerga odam kirib keldi. Koshg'ariy bilan so'z yig'dik, vabo xaritasi bilan shaharni davoladik, 1600 yil yetib bormagan xatni o'qidik. Och qolib ham urug'ni yemagan olimlar oldida bosh egdik. Dumaloq yerda qiblani topdik va dil kompasda ko'rinmasligini bildik. Kemadagi teshik masalini eshitib, yer mulk emas, omonat ekanini angladik. Oxirida xarita tugaydigan kunni esladik va qo'limizga ko'chat oldik. Alim, Mu'min, Fattoh, Muqit, Hodiy, Molikul-mulk va Voris ismlari bilan tafakkur qildik. Geografiya kitobi tugadi. Yer esa ochiq turibdi.";

Object.assign(GEO.PLUS,{
 34:{qiyos:`<p>Bir ko'zadan ikki ariqqa suv oqizing: boshida bir xil, uzoqlashgan sari biri loyqa, biri tiniq. Tillar ham bir ona tildan shunday ajraladi.</p><p><b>Qiyos qayerda tugaydi:</b> ariqlar qaytib qo'shilmaydi. Tillar esa yonma-yon yashasa, so'z almashib, yana yaqinlashadi.</p>`,
  masala:[
   {q:"7100 tildan 40 foizi xavf ostida. Nechta?", a:"≈ 2840 ta."},
   {q:"Ikki yilda 50 ta til yo'qolsa, necha kunda bittasi?", a:"730 ÷ 50 ≈ 15 kunda."},
   {q:"DNKning 0,1% i farq qiladi, jami 3 milliard harf. Necha harf?", a:"3 million. Qolgan 2 milliard 997 millioni bir xil."}]},
 35:{qiyos:`<p>Shahar tanaga o'xshaydi: yo'llar — tomir, suv quvuri — qon, axlat mashinasi — buyrak, bozor — oshqozon.</p><p><b>Qiyos qayerda tugaydi:</b> tananing hujayrasi ko'chib ketmaydi. Odam esa yoqmasa, ketadi. Shahar o'z odamini <b>rozi qilishi</b> kerak.</p>`,
  masala:[
   {q:"1000 kishi mashinada (1,3 kishidan). Nechta mashina?", a:"≈ 770 ta. Orasi bilan 5 kilometr navbat."},
   {q:"Shu odamlar 80 o'rinli avtobusda?", a:"13 ta avtobus."},
   {q:"Toshkent 3,28 mln, maydoni ≈ 435 km². Zichligi?", a:"≈ 7500 kishi har km² ga."}]},
 36:{qiyos:`<p>Estafeta: tayoqchani hech kim oxirigacha olib bormaydi, lekin u marraga yetadi. Ipak ham Rimga shunday borgan.</p><p><b>Qiyos qayerda tugaydi:</b> estafetada tayoqcha o'zgarmaydi. Yo'lda esa molning narxi har qo'lda oshadi, g'oya esa har qo'lda <b>boyiydi</b>.</p>`,
  masala:[
   {q:"Karvon kuniga 35 km yuradi. Samarqanddan Qashqargacha ≈ 1050 km. Necha kun?", a:"30 kun."},
   {q:"Tuya 180 kg ko'taradi. 200 tuya qancha yuk oladi?", a:"36 tonna: bitta yuk mashinasidan sal ko'p."},
   {q:"Mol 6 qo'ldan o'tdi, har biri 30% qo'shdi. Narx necha baravar?", a:"1,3⁶ ≈ 4,8 baravar."}]},
 37:{qiyos:`<p>Dasturxon — aysbergdek: ko'ringan qismi oz, orqasida yer, suv, yo'l va mehnat turadi. Tashlangan non bilan birga ularning hammasi tashlanadi.</p><p><b>Qiyos qayerda tugaydi:</b> aysberg o'z-o'zidan suzadi. Nonni esa odamlar olib keladi va ularning haqqi bor.</p>`,
  masala:[
   {q:"1 kg mol go'shti 15 000 litr, bug'doy 1800. Necha marta farq?", a:"≈ 8 marta."},
   {q:"Oila haftasiga 1 kg non tashlaydi. Yiliga qancha suv (1 kg non ≈ 1600 l)?", a:"52 × 1600 = 83 200 litr: bir hovuz."},
   {q:"645 mln och odam, dunyo 8,3 mlrd. Necha kishidan bittasi?", a:"≈ 13 kishidan bittasi."}]},
 38:{qiyos:`<p>Tarvuz ustida ikki nuqta orasiga ip torting: ip o'zi eng qisqa yo'lni topadi. Tarvuz po'stini stolga yoysangiz, o'sha yo'l <b>egri</b> ko'rinadi.</p><p><b>Qiyos qayerda tugaydi:</b> tarvuzda ip sirpanib ketishi mumkin. Formula esa har nuqtada bitta javob beradi, Makkaning o'zi va uning aks nuqtasidan tashqari.</p>`,
  masala:[
   {q:"Toshkentda qibla 240°. Aniq g'arb 270°. G'arbdan qancha buriladi?", a:"30° janubga."},
   {q:"5 metrli xonada 3° xato devorda necha sm?", a:"500 × tan 3° ≈ 26 sm."},
   {q:"Toshkentdan Makka ≈ 3500 km. 1° xato u yerda necha km?", a:"≈ 60 km. Shuning uchun uzoqdan «tomon» deyiladi."}]},
 39:{qiyos:`<p>Kutubxona kitobi: o'qing, foyda oling, lekin varag'ini yirtmang. Sizdan keyin navbat bor.</p><p><b>Qiyos qayerda tugaydi:</b> kitobni yo'qotsangiz, yangisini sotib olib berasiz. Yo'qolgan jonzot yoki buloqning <b>do'koni yo'q</b>.</p>`,
  masala:[
   {q:"Ko'lda 1000 baliq, yiliga 25% ko'payadi. Kamaymasligi uchun ko'pi bilan nechta tutiladi?", a:"250 ta."},
   {q:"4 oila teng bo'lishsa?", a:"62 tadan."},
   {q:"Telefonni 2 yil o'rniga 4 yil ishlatsangiz, 20 yilda nechta tejaladi?", a:"10 emas, 5 ta kerak bo'ladi: 5 ta tejaldi."}]},
 40:{qiyos:`<p>Ijara uyi: yaxshi ijarachi ham devorni bo'yaydi, gul ekadi, garchi uyning o'ziniki emasligini bilsa. Chunki egasini <b>hurmat qiladi</b>.</p><p><b>Qiyos qayerda tugaydi:</b> ijara uyi egasi ko'rmay qolishi mumkin. Bu uyning esa <b>devorlari ham</b> gapiradi.</p>`,
  masala:[
   {q:"Yer 4,5 mlrd yoshda. Uni bir kunga sig'dirsak, odamning 300 ming yili necha soniya?", a:"300 000 ÷ 4,5 mlrd × 86 400 ≈ 5,8 soniya."},
   {q:"Ibn Battuta 29 yilda 117 000 km yurdi. Kuniga?", a:"≈ 11 km, har kuni."},
   {q:"Haftasiga bitta dars o'qisangiz, 40 dars necha oy?", a:"Taxminan 9 oy. Ko'chat esa shu vaqtda tutib ketadi."}]}
});
Object.assign(BIB,{
  koshgariy:"Mahmud Koshg'ariy, «Devonu lug'otit turk», 1072–1077.",
  ethno26:"Ethnologue, 29-nashr, 2026: tirik tillar soni va ahvoli.",
  jablonski:"N. Jablonski, «Skin: A Natural History», 2006; G. Barbujani, inson genetik xilma-xilligi haqida.",
  snowVabo:"J. Snow, «On the Mode of Communication of Cholera», 1855.",
  wup25:"BMT, «World Urbanization Prospects 2025».",
  statuzA:"Milliy statistika qo'mitasi, doimiy aholi soni, 2026-yil 1-oktabr.",
  xaldunSh:"Ibn Xaldun, «Muqaddima», shaharlar va umron haqidagi boblar, 1377.",
  sugdxat:"Sug'd «eski xatlari», IV asr, Dunxuan; N. Sims-Williams tarjimalari.",
  hansen:"V. Hansen, «The Silk Road: A New History», 2012.",
  vavilov:"G. Nabhan, «Where Our Food Comes From», 2009: Vavilov va Leningrad urug' to'plami.",
  sofi26:"FAO va boshqalar, «The State of Food Security and Nutrition in the World 2026».",
  unepFood:"UNEP, «Food Waste Index Report 2024».",
  mekonnen:"M. Mekonnen, A. Hoekstra, oziq-ovqatning suv izi, 2011–2012.",
  beruniyTahdid:"Beruniy, «Tahdid nihoyot al-amokin», 1018–1025: qibla va masofalar.",
  kingQ:"D. King, «World-Maps for Finding the Direction and Distance to Mecca», 1999.",
  rasd:"Jidda astronomiya jamiyati: Quyoshning Ka'ba tepasidan o'tishi, 28-may va 15–16-iyul.",
  ostrom:"E. Ostrom, «Governing the Commons», 1990.",
  rockstrom:"K. Richardson va boshqalar, sayyoraviy chegaralar, 2023.",
  adabmufrad:"Imom Buxoriy, «al-Adab al-Mufrad»."
});
GEO.BIBKEYS.push('koshgariy','ethno26','jablonski','snow','wup25','statuzA','xaldunSh','sugdxat','hansen','vavilov','sofi26','unepFood','mekonnen','beruniyTahdid','kingQ','rasd','ostrom','rockstrom','adabmufrad');
Object.assign(GEO.SOURCES,{
 34:[["quran","Hujurot, 13; Rum, 22"],["koshgariy"],["ethno26"],["jablonski"]],
 35:[["quran","Ibrohim, 35"],["bukhari","2465-hadis"],["muslim","35-hadis"],["snowVabo"],["wup25"],["statuzA"],["xaldunSh"]],
 36:[["quran","Mulk, 15"],["bukhari","2079-hadis"],["sugdxat"],["hansen"]],
 37:[["quran","Abasa, 24–26"],["bukhari","5392-hadis"],["vavilov"],["sofi26"],["unepFood"],["mekonnen"]],
 38:[["quran","Baqara, 144, 177; Oli Imron, 96; Ibrohim, 37"],["hadisuz","Termiziy, 342-hadis"],["beruniyTahdid"],["kingQ"],["rasd"]],
 39:[["quran","Ahzob, 72"],["muslim","2742-hadis"],["bukhari","2493-hadis"],["ostrom"],["rockstrom"]],
 40:[["quran","Ibrohim, 48; Zalzala, 4–5; Maryam, 40"],["muslim","2790-hadis"],["bukhari","6014 va 6521-hadislar"],["adabmufrad","479-hadis"],["ibnkasir"]]
});
GEO.GLOSS.push(
 ["Botulizm","Noto'g'ri konservadagi bakteriya zaharidan og'ir zaharlanish. (Geografiya, 37)"],
 ["Karvonsaroy","Karvonlar tunaydigan, suvi va qo'rg'oni bor bekat. (Geografiya, 36)"],
 ["Katta aylana","Shar yuzidagi eng qisqa yo'l yotadigan, markazidan o'tgan aylana. (Geografiya, 38)"],
 ["Melanin","Terini ultrabinafsha nurdan asraydigan va rang beradigan modda. (Geografiya, 34)"],
 ["Mirob","Ariq suvini adolat bilan bo'lib beradigan saylangan odam. (Geografiya, 39)"],
 ["Suv izi","Mahsulotni yetishtirishga ketgan jami suv. (Geografiya, 37)"],
 ["Vaqf","Asli saqlanib, foydasi doimiy xayrga ajratilgan mulk. (Geografiya, 39)"]
);
})();
