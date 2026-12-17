// Biologiya va tibbiyot — II bo'lim: O'simliklar olami (6–9-darslar)
(function(){
const B1="Boshlanishi", BI="Biologiya", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=BIO.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const FZ=(n,t)=>`<a href="#fizika/dars-${n}">${t}</a>`;
const BL=(n,t)=>`<a href="#bio/dars-${n}">${t}</a>`;
const L=BIO.LESSONS, E=BIO.EXTRAS;
Object.assign(BIO.NAMES,{
  6:["الْوَهَّابُ","Al-Vahhob","Evaz kutmasdan, to'xtovsiz in'om qiluvchi"],
  7:["الْفَتَّاحُ","Al-Fattoh","Yopiqni ochuvchi, yo'lni va rizqni ochib beruvchi"],
  8:["الْمُغْنِي","Al-Mug'niy","Behojat qiluvchi: har bir maxluqning ehtiyojini yetkazib beruvchi"],
  9:["الْوَدُودُ","Al-Vadud","Bandalarini sevuvchi va sevimli; yaxshilikni muhabbat bilan beruvchi"]
});

// ================= 6-dars: Fotosintez =================
L[6]={ title:"Fotosintez — nurdan non", parts:[
 {lbl:B1, h:"Daraxt og'irligini qayerdan oldi?", html:`
  <p>XVII asrda gollandiyalik olim Yan van Gelmont qiziq tajriba qildi. U katta tuvakka quritib, tortib olingan tuproq soldi va unga ikki kilogrammcha keladigan tol novdasini ekdi. Besh yil davomida faqat yomg'ir suvi quydi. Besh yildan keyin tol yetmish kilogrammdan oshgan edi. Tuproqni qayta quritib tortdi: u atigi ellik-oltmish gramm kamaygan edi.</p>
  <p>Daraxt etmish kilogramm «tanani» qayerdan oldi? Van Gelmont «suvdan» degan xulosaga keldi. U qisman haq edi. Lekin javobning asosiy qismi ko'zga ko'rinmas joyda — havoda edi. Bugun Yerdagi deyarli barcha hayotni boqayotgan jarayon bilan tanishamiz.</p>`},
 {lbl:BI, h:"Havo, suv va nur", html:`
  <p>O'simlik bargida milliardlab kichik yashil donachalar — <b>xloroplastlar</b> bor. Ularning ichidagi <b>xlorofill</b> moddasi quyosh nurini tutadi. Shu energiya bilan barg ikki oddiy narsadan — havodagi <b>karbonat angidriddan</b> va ildiz olib kelgan <b>suvdan</b> — <b>qand</b> yasaydi. Chiqindi sifatida esa <b>kislorod</b> ajraladi.</p>
  <div class="formula">6 CO₂ + 6 H₂O + nur → C₆H₁₂O₆ + 6 O₂</div>
  <p>Demak, van Gelmontning tolidagi yog'ochning asosiy qismi havodan olingan uglerod. Daraxt havoni «qotirib», tanaga aylantiradi. Biz nafas bilan chiqargan karbonat angidrid ertaga birorta olmaning bir bo'lagi bo'lishi mumkin.</p>
  <p>Fizika kitobining ${FZ(20,"ranglar darsida")} barg nega yashil ekanini ko'rgan edik: u yashil nurni qaytaradi. Demak, xlorofill aynan yashil nurdan kam foydalanadi. Quyidagi tajribada nur rangi va kuchini o'zgartirib, bargning ishini kuzating.</p>`},
 {lbl:BI, h:"Butun sayyoraning oshxonasi", html:`
  <p>Tajriba ko'rsatdi: qizil va ko'k nurda barg tez ishlaydi, yashil nurda sekin. Nur kuchaygani sari ish tezlashadi, lekin ma'lum chegaradan keyin karbonat angidrid yetishmay, o'smay qoladi.</p>
  <p>Fizika kitobining ${FZ(10,"energiya darsida")} «Yerdagi deyarli har bir ish Quyoshdan kelgan energiya bilan bajariladi» degan edik. Uning eshigi — fotosintez. Non, guruch, go'sht (chunki mol o't yeydi), sut, paxta, yog'och, ko'mir va neft — hammasi qachondir bir bargda tutib olingan quyosh nuri.</p>
  <p>Nafas olayotgan kislorod ham shu yerdan. Uning katta qismini — taxminan yarmini — okeanlardagi mikroskopik suvo'tlar beradi, qolganini quruqlikdagi o'simliklar. Har bir nafasingiz qaysidir yashil hujayraning bugungi mehnati.</p>`},
 {lbl:CH, h:"Suvni bo'lish sirri", html:`
  <p>Fotosintezning eng qiyin qadami — suv molekulasini bo'lish. Kimyogarlar suvni vodorod va kislorodga ajratish uchun kuchli tok yoki yuqori harorat ishlatadi. Barg esa buni xona haroratida, oddiy quyosh nuri bilan, har soniyada son-sanoqsiz marta bajaradi. Buni qiladigan qism — to'rtta marganets atomi va bitta kalsiy atomidan iborat mitti «yadro» — oqsil ichiga joylashtirilgan. Olimlar uni o'nlab yillardan beri o'rganadi va sun'iy nusxasini yasashga urinadi, lekin bargning soddaligi va ishonchliligiga hali yetisha olmagan.</p>
  <p>Yana bir manzara: quyosh energiyasini tutadigan, havoni tozalaydigan, oziq yasaydigan va o'zini o'zi ta'mirlaydigan «zavod» Yerni yashil gilam kabi qoplab olgan. U yerdan o'sib chiqadi, ko'payadi va bizdan hech narsa so'ramaydi. Qur'on yashil rangni alohida tilga oladi:</p>
  ${AR("وَهُوَ الَّذِي أَنزَلَ مِنَ السَّمَاءِ مَاءً فَأَخْرَجْنَا بِهِ نَبَاتَ كُلِّ شَيْءٍ فَأَخْرَجْنَا مِنْهُ خَضِرًا نُّخْرِجُ مِنْهُ حَبًّا مُّتَرَاكِبًا")}
  <p><b>Ma'nosi (qisqacha):</b> U osmondan suv tushirgan Zotdir. Biz u bilan har bir narsaning o'simtasini chiqardik, undan yashil (ko'kat) chiqardik, undan esa bir-biriga mingashgan donlarni chiqaramiz. <span class="src">— An'om, 99</span></p>
  <p>Oyatdagi ketma-ketlik — suv, o'simta, yashil, don — bugun o'rganganimizga juda yaqin: donni yashil qism yasaydi.</p>`},
 {lbl:D, h:"Barg raqamlarda", deep:true, html:`
  <p>Bitta barg hujayrasida o'nlab xloroplast, bitta kvadrat millimetr bargda yarim millionga yaqin xloroplast bor. Dalada o'simlik tushgan quyosh energiyasining odatda 1–2 foizinigina qandga aylantiradi: qolgani issiqlik va bug'lanishga ketadi. Bu kam tuyuladi, lekin butun sayyora miqyosida fotosintez yiliga insoniyat ishlatadigan energiyadan bir necha barobar ko'p energiya to'playdi.</p>
  <p>Bir gektar o'rmon yiliga bir necha tonna uglerodni havodan olib, yog'och va tuproqqa joylaydi. Shuning uchun o'rmonlarni «sayyoraning o'pkasi» deyishadi, garchi aslida ular nafas olishdan ko'ra ko'proq «nafas beradi».</p>`},
 {lbl:X, h:"To'xtovsiz in'om", html:`
  <p>Van Gelmontning tolidan boshladik va daraxtning tanasi havodan yig'ilganini bildik. Har bir barg — nur, havo va suvdan non yasaydigan oshxona, va uning chiqindisi — bizning nafasimiz.</p>
  <p>Evaz kutmasdan, to'xtovsiz in'om qiluvchi Zotning ismi:</p>
  ${NM(6)}
  ${AR("رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ۚ إِنَّكَ أَنتَ الْوَهَّابُ")}
  <p><b>Ma'nosi:</b> Robbimiz, bizni hidoyat qilganingdan keyin qalblarimizni og'dirma va bizga O'z huzuringdan rahmat hadya et. Albatta, Sen O'zing Vahhobsan. <span class="src">— Oli Imron, 8</span></p>
  <p>Bugun bir daraxt yonidan o'tayotganda chuqur nafas oling. O'sha havoning bir qismini hozirgina shu daraxt chiqargan bo'lishi mumkin.</p>`}
 ],
 quiz:[
  {q:"Fotosintezda o'simlik qaysi ikki moddadan qand yasaydi?", o:["Kislorod va azot","Karbonat angidrid va suv","Tuproq va tuz","Vodorod va temir"], a:1},
  {q:"Daraxt tanasining asosiy qismi (uglerodi) qayerdan olinadi?", o:["Tuproqdan","Havodan","Yomg'irdan","Quyoshdan"], a:1},
  {q:"Xlorofill qaysi rangdagi nurdan eng kam foydalanadi?", o:["Qizil","Ko'k","Yashil","Binafsha"], a:2},
  {q:"Yer atmosferasidagi kislorodning taxminan yarmini kim ishlab chiqaradi?", o:["Cho'l o'simliklari","Okeandagi mikroskopik suvo'tlar","Hayvonlar","Vulqonlar"], a:1},
  {q:"«Undan yashil chiqardik, undan mingashgan donlarni chiqaramiz» — qaysi oyat?", o:["An'om, 99","Oli Imron, 8","Rum, 19","Nahl, 5"], a:0}],
 think:"Bugun yegan ovqatingizdan birini oling va uning energiyasi Quyoshdan sizgacha qanday yo'l bilan kelganini zanjir qilib yozing."
};
E[6]={ sim:{after:1,id:'photo'}, share:{quote:"Daraxt havoni qotirib, tanaga aylantiradi. Har bir non — bargda tutilgan quyosh nuri.", ar:"فَأَخْرَجْنَا مِنْهُ خَضِرًا", mean:"«Undan yashil (ko'kat) chiqardik» — An'om, 99"} };

// ================= 7-dars: Urug' va unish =================
L[7]={ title:"Urug' va unish", parts:[
 {lbl:B1, h:"Ikki ming yil uxlagan urug'", html:`
  <p>1960-yillarda O'lik dengiz yaqinidagi qadimiy Masada qal'asini qazishganda, arxeologlar sopol idishda bir necha xurmo danagini topdi. Danaklar qirq yil muzeyda yotdi. 2005-yilda olimlar ulardan birini ekib ko'rdi. Radiouglerod tahlili danak taxminan ikki ming yil oldinga tegishli ekanini ko'rsatgan edi. Shunga qaramay, bir necha haftadan keyin tuproqdan yashil nish chiqdi.</p>
  <p>Ikki ming yil davomida bu danak ichidagi hayot qayerda edi? U o'likmidi yoki tirik? 1-darsda urug'ni tirik deb atagan edik. Bugun urug'ning ichiga qaraymiz va uning «uyg'onish» sirini o'rganamiz.</p>`},
 {lbl:BI, h:"Qutichadagi chaqaloq", html:`
  <p>Har bir urug' uch qismdan iborat. Ichida — <b>murtak</b>: kelajak o'simlikning kichik ildizi, poyachasi va ilk barglari tayyor holda bukilib yotadi. Uning atrofida — <b>oziq zaxirasi</b>: kraxmal, yog' va oqsil. Bug'doy unining deyarli hammasi aynan shu zaxira. Tashqarida — qattiq <b>po'st</b>, u murtakni qurib qolishdan, sovuqdan va zararkunandalardan himoya qiladi.</p>
  <p>Urug' ichida moddalar almashinuvi deyarli to'xtagan. U juda quruq va juda sekin «nafas oladi». Shuning uchun yillab, ba'zan asrlab kuta oladi. Uyg'onish uchun unga uchta narsa kerak: <b>suv</b>, <b>iliqlik</b> va <b>havo</b> (kislorod). Ba'zi urug'larga yorug'lik yoki qishki sovuqni «boshdan kechirish» ham kerak: shunda ular erta bahorda adashib unib, ayozda nobud bo'lmaydi.</p>
  <p>Quyidagi tajribada sharoitlarni o'zgartiring va urug'ni undiring.</p>`},
 {lbl:BI, h:"Ildiz pastga, poya yuqoriga", html:`
  <p>Urug' suv ichib bo'rtganda, po'sti yoriladi va birinchi bo'lib ildizcha chiqadi. U har doim pastga qarab o'sadi, urug' tuproqqa qanday tushgan bo'lishidan qat'i nazar. Ildiz uchidagi maxsus hujayralarda og'ir kraxmal donachalari bor va ular doim hujayraning pastki tomoniga cho'kadi. Hujayra shu orqali «past» qayerdaligini biladi. Bu — fizika kitobidagi ${FZ(7,"tortishish")}ning o'simlik ichidagi o'lchagichi.</p>
  <p>Poya esa teskari yo'nalishda, yorug'likka qarab o'sadi. Tuproq ostida u hali nurni ko'rmaydi, lekin zaxiradagi oziq bilan yuqoriga intiladi. Yuzaga chiqib, yashil barg yozgach, urug'dan qolgan zaxira tugaydi va o'simlik o'zini o'zi boqishga — fotosintezga o'tadi.</p>
  <p>Shu tariqa bitta urug' o'z hayotini bir vaqtda ikki tomonga boshlaydi: biri qorong'i tuproqqa, ikkinchisi yorug' osmonga. Ikkalasi ham kerak: biri suv va tayanch beradi, ikkinchisi nur va oziq.</p>`},
 {lbl:CH, h:"Kim uyg'otadi?", html:`
  <p>Biologiya unishning ko'p qadamlarini biladi: qaysi gormon qachon ishga tushishi, qaysi fermentlar zaxirani qandga aylantirishi. Lekin urug'ning «kutish» qobiliyatining o'zi hayratli. Quruq urug' ichida hayot deyarli to'xtaydi, lekin yo'qolmaydi. Uni qaytadan to'liq ishga tushiradigan «tugma» qanday saqlanib qolishi — hayotning eng chuqur sirlaridan biri. Masada xurmosi esa shu tugma ikki ming yil ham ishlab tura olishini ko'rsatdi.</p>
  <p>Qur'on urug' va danakning yorilishini Allohning alohida ishi sifatida tilga oladi va uni hayot va o'limning bir-biriga o'tishi bilan bog'laydi:</p>
  ${AR("إِنَّ اللَّهَ فَالِقُ الْحَبِّ وَالنَّوَىٰ ۖ يُخْرِجُ الْحَيَّ مِنَ الْمَيِّتِ وَمُخْرِجُ الْمَيِّتِ مِنَ الْحَيِّ")}
  <p><b>Ma'nosi:</b> Albatta, Alloh donni va danakni yoruvchidir. U o'likdan tirikni chiqaradi va tirikdan o'likni chiqaruvchidir. <span class="src">— An'om, 95</span></p>
  <p>«Foliq» — qattiq narsani ichidan yorib ochuvchi. Oyat «danak» (navo) so'zini alohida aytadi: xurmo danagi Arab yarim orolida eng tanish urug' edi. Masada danagi bu oyatning ikki ming yillik tasdig'idek.</p>`},
 {lbl:D, h:"Urug' raqamlarda", deep:true, html:`
  <p>Eng mayda urug'lar — ba'zi orxideyalarniki — changdek: bir grammda milliontagacha bor, ularda oziq zaxirasi deyarli yo'q. Eng kattasi — Seyshel orollaridagi dengiz kokosining urug'i — yigirma kilogrammdan oshadi.</p>
  <p>Shpitsbergen orolida muzlagan tog' ichida «Jahon urug' ombori» qurilgan. Unda bir milliondan ortiq ekin navining urug'lari minus o'n sakkiz darajada saqlanadi: urushlar yoki ofatlar yo'q qilgan navlarni qayta tiklash uchun. 2015-yilda Suriyadagi urush tufayli foydalanib bo'lmay qolgan urug' fondi aynan shu ombordagi nusxalar yordamida qayta tiklana boshlagan.</p>`},
 {lbl:X, h:"Ochib beruvchi", html:`
  <p>Ikki ming yil uxlagan danakdan boshladik. Urug' — ichida tayyor chaqaloq va uning yo'l ozig'i joylangan quticha. Suv, iliqlik va havo kelganda u ochiladi: ildiz pastga, poya yuqoriga.</p>
  <p>Yopiqni ochuvchi, yo'lni va rizqni ochib beruvchi Zotning ismi:</p>
  ${NM(7)}
  ${AR("قُلْ يَجْمَعُ بَيْنَنَا رَبُّنَا ثُمَّ يَفْتَحُ بَيْنَنَا بِالْحَقِّ وَهُوَ الْفَتَّاحُ الْعَلِيمُ")}
  <p><b>Ma'nosi:</b> Ayting: «Robbimiz bizni jamlaydi, so'ng oramizda haq bilan hukm qiladi (ochib beradi). U Fattoh va Biluvchidir». <span class="src">— Saba, 26</span></p>
  <p>Qur'onda yaxshilik qilganning ajri ham urug'ga o'xshatiladi: «yetti boshoq chiqargan, har boshog'ida yuz don bo'lgan bir dona» (Baqara, 261 — ma'nosi). Bugun bitta kichik yaxshilik «eking»: u qachon va qanday unishini bilmaysiz.</p>`}
 ],
 quiz:[
  {q:"Urug'ning ichidagi kelajak o'simlik nima deyiladi?", o:["Po'st","Murtak","Ildiz tuki","Gul"], a:1},
  {q:"Urug' unishi uchun qaysi uchta narsa albatta kerak?", o:["Suv, iliqlik, havo","Tuz, nur, shamol","Qand, sovuq, qorong'ilik","O'g'it, tok, magnit"], a:0},
  {q:"Ildiz nega doim pastga o'sadi?", o:["Nurdan qochgani uchun","Hujayralardagi og'ir donachalar «pastni» ko'rsatadi (tortishish)","Shamol uni pastga itaradi","Tasodifan"], a:1},
  {q:"Masada qal'asidan topilgan xurmo danagi taxminan necha yoshda bo'lgan?", o:["20 yil","200 yil","2000 yil","20 000 yil"], a:2},
  {q:"«Albatta, Alloh donni va danakni yoruvchidir» — qaysi oyat?", o:["An'om, 95","Saba, 26","Baqara, 261","An'om, 99"], a:0}],
 think:"Urug' ichida hayot yillab «uxlab» yotadi va bir kun uyg'onadi. Qur'on bu manzarani qayta tirilishga misol qiladi. Bu ikki holat o'rtasida qanday o'xshashlik ko'rasiz?"
};
E[7]={ sim:{after:1,id:'sprout'}, share:{quote:"Ikki ming yil uxlagan xurmo danagi uyg'ondi. Hayotning tugmasini kim saqlab turdi?", ar:"إِنَّ اللَّهَ فَالِقُ الْحَبِّ وَالنَّوَىٰ", mean:"«Albatta, Alloh donni va danakni yoruvchidir» — An'om, 95"} };

// ================= 8-dars: Ildiz, poya va barg =================
L[8]={ title:"Ildiz, poya va barg", parts:[
 {lbl:B1, h:"Nasossiz yuz metr", html:`
  <p>Ko'p qavatli uyning yuqori qavatlariga suv chiqarish uchun kuchli nasoslar kerak. Kaliforniyadagi eng baland sekvoyya daraxti esa yuz o'n olti metr — taxminan o'ttiz besh qavatli bino bo'yi. Uning tepasidagi barglar ham har kuni suv ichadi. Daraxtda na nasos, na yurak, na motor bor.</p>
  <p>O'tgan darslarda barg havo va suvdan non yasashini, urug'dan ildiz va poya chiqishini ko'rdik. Bugun shu qismlarning birgalikda qanday ishlashini va suvning yuz metr yuqoriga qanday chiqishini o'rganamiz.</p>`},
 {lbl:BI, h:"Uch qavatli tuzilish", html:`
  <p><b>Ildiz</b> — o'simlikning yer ostidagi yarmi. U tuproqqa mahkam tayanadi va millionlab ingichka <b>ildiz tukchalari</b> orqali suv va mineral tuzlarni so'radi. Ko'p o'simliklarning ildizi tuproqdagi zamburug' iplari bilan ittifoq tuzgan: zamburug' tuproqdan suv va fosfor yig'ib beradi, o'simlik esa unga qand beradi.</p>
  <p><b>Poya</b> — o'simlikning «yo'llari». Ichida ikki xil naycha bor. Biri — <b>ksilema</b> — suvni ildizdan yuqoriga olib chiqadi. Ikkinchisi — <b>floema</b> — bargda yasalgan qandni pastga, ildizga va mevalarga tarqatadi. Yog'och asosan eskirgan ksilema naychalaridan iborat, har yili yangi qavati qo'shilib, yillik halqani hosil qiladi.</p>
  <p><b>Barg</b> — oshxona. Uning ostki yuzida minglab mitti teshikchalar — <b>barg og'izchalari</b> bor. Ular orqali karbonat angidrid kiradi, kislorod va suv bug'i chiqadi. Fizika kitobining ${FZ(9,"bosim darsida")} o'rganganimizdek, havo bosimi suvni so'rib chiqarish bilan faqat o'n metrga ko'tara oladi. Quyidagi tajribada nasos va daraxtni solishtiring.</p>`},
 {lbl:BI, h:"Suvni tepadan tortish", html:`
  <p>Tajribada so'ruvchi nasos o'n metrdan keyin to'xtadi, daraxt esa davom etdi. Sir shundaki, daraxt suvni pastdan itarmaydi, <b>tepadan tortadi</b>. Bargdagi og'izchalardan suv bug'lanadi — bu <b>transpiratsiya</b>. Bug'langan har bir molekula o'z o'rniga pastdagi qo'shnisini tortib oladi. Suv molekulalari bir-biriga mahkam yopishgani uchun ksilemadagi ingichka naychalarda ildizdan bargacha uzilmas ip hosil bo'ladi va bu ip yuqoriga tortiladi.</p>
  <p>Bu tizimni Quyosh harakatga keltiradi: suvni bug'latadigan issiqlik uning energiyasi. Katta daraxt issiq kunda yuzlab litr suvni shu yo'l bilan ko'tarib, havoga chiqaradi. Yonidagi havo salqin bo'lishi shundan: daraxt tabiiy konditsioner. Fizika kitobining ${FZ(15,"suv aylanishi darsida")} ko'rgan bug'lanishning bir qismi aynan o'simliklarning barglaridan.</p>
  <p>Naychalar ichida havo pufakchasi paydo bo'lsa, ip uziladi. O'simlik buning oldini olish uchun naychalarini mayda bo'limlarga ajratgan va pufak bir bo'limda qolib ketadi, xuddi kemaning germetik bo'linmalari kabi.</p>`},
 {lbl:CH, h:"Itoat etuvchi daraxt", html:`
  <p>Fizika va biologiya bu jarayonni yaxshi tushuntiradi: bug'lanish, molekulalarning yopishqoqligi, naychalarning ingichkaligi. Ammo tizimning o'zi hayratli: yuz metrli suv ipi, unga mos naychalar, uzilishdan saqlovchi bo'limlar, tuproq ostida zamburug'lar bilan ittifoq, barg og'izchalarining issiqda yopilib, salqinda ochilishi. Daraxt bularning birortasini «o'ylab» qilmaydi. U shunchaki o'zi uchun qo'yilgan qonunlarga to'liq bo'ysunadi.</p>
  <p>Qur'on o'simliklarning bu itoatini sajda deb ataydi:</p>
  ${AR("وَالنَّجْمُ وَالشَّجَرُ يَسْجُدَانِ")}
  <p><b>Ma'nosi:</b> Yulduz (yoki yer bag'irlab o'suvchi o'simlik) va daraxt sajda qiladilar. <span class="src">— Rahmon, 6</span></p>
  <p class="note">Oyatdagi «najm» so'zini mufassirlarning bir qismi osmondagi yulduz, boshqalari esa poyasiz, yer bag'irlab o'suvchi o'simlik deb izohlagan. Ikki holatda ham ma'no bitta: borliq o'z Robbining qo'ygan tartibiga to'liq bo'ysunib turadi. Fizika kitobida yulduzlarning qonunga itoatini, bugun esa daraxtning itoatini ko'rdik.</p>`},
 {lbl:D, h:"Daraxt raqamlarda", deep:true, html:`
  <p>Olimlarning hisob-kitobicha, daraxtning bo'yi suvni yuqoriga tortish imkoniyati bilan cheklangan: bu chegara taxminan 120–130 metr. Eng baland daraxtlar unga juda yaqin. Yuqori barglar suvni qiyinchilik bilan olgani uchun pastdagilardan kichikroq bo'ladi.</p>
  <p>Bitta katta daraxt ildizlarining umumiy uzunligi kilometrlab bo'lishi mumkin. Bitta javdar o'simligining ildiz tukchalari bilan birga umumiy uzunligi o'n ming kilometrdan oshgani hisoblangan — bu Toshkentdan Nyu-Yorkkacha bo'lgan masofadan ko'p.</p>`},
 {lbl:X, h:"Ehtiyojni yetkazuvchi", html:`
  <p>Nasossiz yuz metrdan boshladik va daraxtning uch qavatli tizimini ko'rdik: ildiz suv yig'adi, poya tashiydi, barg ham bug'latadi, ham non yasaydi. Ularning har biri boshqasining ehtiyojini to'ldiradi.</p>
  <p>Har bir maxluqning ehtiyojini yetkazib, behojat qiluvchi Zotning ismi:</p>
  ${NM(8)}
  <p>Qur'on yaxshi so'zni ham daraxtga o'xshatadi:</p>
  ${AR("أَلَمْ تَرَ كَيْفَ ضَرَبَ اللَّهُ مَثَلًا كَلِمَةً طَيِّبَةً كَشَجَرَةٍ طَيِّبَةٍ أَصْلُهَا ثَابِتٌ وَفَرْعُهَا فِي السَّمَاءِ ﴿٢٤﴾ تُؤْتِي أُكُلَهَا كُلَّ حِينٍ بِإِذْنِ رَبِّهَا")}
  <p><b>Ma'nosi:</b> Alloh yaxshi so'zni qanday misol qilganini ko'rmadingmi? U ildizi mustahkam, shoxlari osmonda bo'lgan yaxshi daraxtga o'xshaydi. U Robbining izni bilan har vaqt mevasini beradi. <span class="src">— Ibrohim, 24–25</span></p>
  <p>Bugungi darsdan keyin bu misol to'liqroq tushuniladi: ko'rinmas ildiz bo'lmasa, osmonga cho'zilgan shox ham, meva ham bo'lmaydi. Iymon ham ildizga o'xshaydi.</p>`}
 ],
 quiz:[
  {q:"Suvni ildizdan bargga olib chiqadigan naychalar nima deyiladi?", o:["Floema","Ksilema","Xloroplast","Ildiz tukchasi"], a:1},
  {q:"Havo bosimi bilan so'rib, suvni ko'pi bilan qancha balandlikka ko'tarish mumkin?", o:["1 metr","Taxminan 10 metr","100 metr","Cheksiz"], a:1},
  {q:"Daraxt suvni yuqoriga qanday ko'taradi?", o:["Ildiz nasos kabi itaradi","Bargdan bug'lanish suvni tepadan tortadi","Shamol yordamida","Yurak bilan"], a:1},
  {q:"Daraxt qandni barglardan ildizga qaysi naychalar orqali tarqatadi?", o:["Floema","Ksilema","Og'izchalar","Tukchalar"], a:0},
  {q:"«Ildizi mustahkam, shoxlari osmonda bo'lgan yaxshi daraxt» — qaysi oyat?", o:["Ibrohim, 24","Rahmon, 6","An'om, 95","Qof, 10"], a:0}],
 think:"Daraxtning ko'rinmas ildizi uning ko'rinadigan shoxlari kabi katta. Insonning hayotida «ko'rinmas ildiz» nima bo'lishi mumkin?"
};
E[8]={ sim:{after:1,id:'xylem'}, share:{quote:"Daraxt suvni pastdan itarmaydi, tepadan tortadi — nasossiz, yuz metrga.", ar:"وَالنَّجْمُ وَالشَّجَرُ يَسْجُدَانِ", mean:"«Yulduz va daraxt sajda qiladilar» — Rahmon, 6"} };

// ================= 9-dars: Gul, meva va changlatish =================
L[9]={ title:"Gul, meva va changlatish", parts:[
 {lbl:B1, h:"Gul kim uchun chiroyli?", html:`
  <p>Bahorda bog'ga kiring: o'rik oq, olcha pushti, lola qizil. Gullar bizni quvontiradi, lekin ular biz uchun ochilmaydi. O'simlik o'zi ko'chib yura olmaydi. Uning changini boshqa gulga kimdir olib borishi kerak. Gulning rangi, hidi va shirasi — shu «kimdir» uchun taklifnoma.</p>
  <p>O'tgan darsda o'simlik qanday oziqlanishini ko'rdik. Bugun u qanday ko'payishini va bu ishda hasharotlar bilan qanday hamkorlik qilishini o'rganamiz.</p>`},
 {lbl:BI, h:"Changdan mevagacha", html:`
  <p>Gul — o'simlikning ko'payish a'zosi. Uning o'rtasidagi <b>urug'chi</b> ichida tuxum hujayralar bor. Atrofidagi <b>changchilar</b> esa mayda sariq kukun — <b>chang</b> chiqaradi. Har bir chang donachasi ichida erkak jinsiy hujayra bor. Yangi urug' paydo bo'lishi uchun chang boshqa gulning urug'chisiga tushishi kerak — bu <b>changlanish</b>.</p>
  <p>Chang tushgach, urug'chi ichida urug' rivojlana boshlaydi va gulning pastki qismi kattalashib, <b>meva</b>ga aylanadi. Meva — urug'ning qutisi va «yo'l haqi». Shirin olcha va o'rikni qushlar yeydi va danagini uzoqqa olib borib tashlaydi. Qoqio't urug'lari parashyut bilan shamolda uchadi. Tikanli urug'lar hayvon juniga yopishib ketadi.</p>
  <p>Changni ko'pincha hasharotlar tashiydi. Ular gullarni biz ko'rmaydigan tarzda ko'radi: arining ko'zi ultrabinafsha nurni ham sezadi. Quyidagi tajribada gulni inson ko'zi va ari ko'zi bilan solishtiring.</p>`},
 {lbl:BI, h:"Ikki tomonlama shartnoma", html:`
  <p>Ko'rganingizdek, bizga bir xil sariq ko'ringan gulbarglarda ari uchun «nishon» chizilgan: markazga qarab qorayib boruvchi naqsh shira qayerdaligini ko'rsatadi. Fizika kitobidagi ${FZ(18,"ko'rinmaydigan yorug'lik")} bu yerda yo'l ko'rsatkichi bo'lib ishlaydi.</p>
  <p>Gul va ari orasida ajoyib kelishuv bor. Ari shira va chang (oqsilga boy oziq) oladi, gul esa changini boshqa gulga yetkazadi. Ikkalasi bir-birini bilmaydi, lekin ikkalasi bir-biriga moslab qilingan: gul shakli ari tanasiga, ari xartumi gul chuqurligiga mos. Ba'zi orxideyalar faqat bitta turdagi hasharot bilan changlanadi.</p>
  <p>Insoniyat uchun bu shartnoma juda muhim. Dunyodagi eng muhim oziq-ovqat ekinlarining to'rtdan uchga yaqini hayvonlar — asosan hasharotlar — changlatishidan foyda ko'radi: olma, o'rik, qovun, bodring, bodom, qahva. G'alla ekinlari esa ko'pincha shamol bilan changlanadi.</p>`},
 {lbl:CH, h:"Bir suv, ming ta'm", html:`
  <p>Biologiya changlanishni va meva hosil bo'lishini batafsil biladi. Lekin bir manzarani o'ylab ko'ring. Bir bog'da yonma-yon turgan o'rik, uzum va xurmo bir xil tuproqdan, bir xil suvdan oziqlanadi. Natijada esa biri nordon-shirin, biri qand kabi, biri yog'li-shirin meva beradi. Har birining ta'mi, hidi, rangi va shakli o'z genlariga yozilgan. Ammo ularning hammasi insonning tili, burni va ko'ziga yoqadigan qilib yaratilgani — hayot uchun shart bo'lmagan ziynat.</p>
  ${AR("وَفِي الْأَرْضِ قِطَعٌ مُّتَجَاوِرَاتٌ وَجَنَّاتٌ مِّنْ أَعْنَابٍ وَزَرْعٌ وَنَخِيلٌ صِنْوَانٌ وَغَيْرُ صِنْوَانٍ يُسْقَىٰ بِمَاءٍ وَاحِدٍ وَنُفَضِّلُ بَعْضَهَا عَلَىٰ بَعْضٍ فِي الْأُكُلِ ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَعْقِلُونَ")}
  <p><b>Ma'nosi:</b> Yerda bir-biriga qo'shni bo'laklar, uzumzorlar, ekinlar, bir tupdan va alohida o'sgan xurmolar bor. Ular bir suv bilan sug'oriladi, Biz esa ularning ba'zisini ta'mda ba'zisidan ustun qilamiz. Albatta, bunda aql yurituvchi qavm uchun oyatlar bor. <span class="src">— Ra'd, 4</span></p>
  <p>Boshqa oyatda shamollar «lavoqih» — urug'lantiruvchilar deb ataladi (Hijr, 22). Mufassirlar buni bulutni yomg'ir bilan «homilador» qilish deb izohlagan; ba'zi zamonaviy mualliflar g'alla ekinlarining shamol bilan changlanishini ham shu ma'noga kiritadi.</p>`},
 {lbl:D, h:"Changlatish raqamlarda", deep:true, html:`
  <p>2007-yilda o'tkazilgan katta tadqiqotga ko'ra, dunyodagi eng muhim 115 ta oziq-ovqat ekinidan 87 tasi hayvonlar changlatishidan foyda ko'radi. Bitta asalari bir kunda yuzlab gulga qo'nadi, bir oila esa bir mavsumda millionlab gulni changlatadi.</p>
  <p>Asalarilar va boshqa changlatuvchilarning soni ko'p mamlakatlarda kamaymoqda: sabablari — zaharli kimyoviy moddalar, gul o'sadigan joylarning yo'qolishi va kasalliklar. Shuning uchun bog'larda kimyoviy dorini kam ishlatish va gul ekish changlatuvchilarni asraydi.</p>`},
 {lbl:X, h:"Muhabbat bilan beruvchi", html:`
  <p>Gul kim uchun chiroyli degan savoldan boshladik. Ari uchun — taklifnoma, o'simlik uchun — ko'payish, inson uchun esa ham rizq, ham ziynat. Bitta gulda uch tomonning manfaati bir-biriga ulangan.</p>
  <p>Yaxshilikni muhabbat bilan beruvchi, bandalarini sevuvchi Zotning ismi:</p>
  ${NM(9)}
  ${AR("وَهُوَ الْغَفُورُ الْوَدُودُ")}
  <p><b>Ma'nosi:</b> U mag'firat qiluvchi, sevuvchidir. <span class="src">— Buruj, 14</span></p>
  <p>Shu bilan ikkinchi bo'lim tugadi. Barg nurdan non yasaydi, urug' hayotni saqlab yuradi, ildiz va poya suvni tashiydi, gul esa hasharot bilan hamkorlik qiladi. Bugun bir meva yeganingizda uning gulini, o'sha gulga qo'ngan arini va ikkalasini bir-biriga moslab yaratgan Zotni eslang.</p>`}
 ],
 quiz:[
  {q:"Gulda chang hosil qiluvchi qism qaysi?", o:["Urug'chi","Changchi","Barg","Ildiz"], a:1},
  {q:"Meva nima uchun kerak?", o:["Urug'ni himoya qilish va tarqatish uchun","Fotosintez uchun","Suvni tortish uchun","Hasharotlarni haydash uchun"], a:0},
  {q:"Arining ko'zi inson ko'zidan farqli o'laroq qaysi nurni ko'ra oladi?", o:["Infraqizil","Ultrabinafsha","Rentgen","Radio"], a:1},
  {q:"Eng muhim 115 ta oziq-ovqat ekinidan nechtasi hayvonlar changlatishidan foyda ko'radi?", o:["5 ta","30 ta","87 ta","115 ta"], a:2},
  {q:"«Ular bir suv bilan sug'oriladi, Biz esa ularning ba'zisini ta'mda ustun qilamiz» — qaysi oyat?", o:["Ra'd, 4","Buruj, 14","Hijr, 22","Rahmon, 6"], a:0}],
 think:"Gul va ari bir-birini bilmaydi, lekin bir-biriga mos qilib yaratilgan. Atrofingizda bir-birini to'ldiradigan yana qanday «juftliklar»ni ko'rasiz?"
};
E[9]={ sim:{after:1,id:'beeview'}, share:{quote:"Gul ari uchun ochiladi, ari gul uchun uchadi, inson esa ikkalasidan rizq va ziynat oladi.", ar:"يُسْقَىٰ بِمَاءٍ وَاحِدٍ وَنُفَضِّلُ بَعْضَهَا عَلَىٰ بَعْضٍ فِي الْأُكُلِ", mean:"«Bir suv bilan sug'oriladi, Biz ba'zisini ta'mda ustun qilamiz» — Ra'd, 4"} };

// ================= Qo'shimchalar =================
Object.assign(BIO.KEY,{
 6:"Barg nur energiyasi bilan havo va suvdan qand yasaydi: deyarli barcha oziq va kislorod shu yerdan.",
 7:"Urug' — ichida tayyor murtak va oziq zaxirasi bor quti: suv, iliqlik va havo kelganda uyg'onadi.",
 8:"Ildiz suv yig'adi, poya tashiydi, barg bug'latib suvni tepadan tortadi — nasossiz yuz metrga.",
 9:"Gul hasharot bilan hamkorlik qilib changlanadi va meva urug'ni tarqatadi."
});
BIO.SECSUM[1]="Ikkinchi bo'limda o'simliklar olamiga kirdik. Barg quyosh nuri bilan havo va suvdan non va kislorod yasaydi — Yerdagi deyarli barcha hayot shunga tayanadi. Urug' hayotni yillab, hatto ming yillab saqlab, kerakli paytda uyg'onadi. Ildiz, poya va barg birgalikda suvni nasossiz yuz metrga ko'taradi. Gul esa hasharot bilan bir-birini bilmagan holda hamkorlik qiladi. Har bir qism boshqasining ehtiyojini to'ldiradi va hammasi o'ziga qo'yilgan qonunga itoat qiladi.";
Object.assign(BIO.PLUS,{
 6:{qiyos:`<p>Fotosintez — «oddiy xomashyodan qimmatli mahsulot» qiluvchi zavodga o'xshaydi. Novvoy un, suv va tuzdan non yopadi. Quyosh paneli nurni elektrga aylantiradi. Ip yigiruvchi paxtadan mato to'qiydi.</p><p><b>Qiyos qayerda tugaydi:</b> zavodni odam quradi, ta'mirlaydi va unga yoqilg'i quyadi. Barg esa o'zini o'zi quradi, o'zini ta'mirlaydi, yoqilg'isi bepul nur va chiqindisi — boshqalarning nafasi. Bunday zavodni insoniyat hali yasay olmagan.</p>`,
  masala:[
   {q:"Van Gelmontning toli 5 yilda 2,3 kg dan 76,7 kg ga yetdi, tuproq esa 57 g kamaydi. Tolning og'irligi qancha oshgan va uning necha foizi tuproqdan kelgan?", a:"76,7 − 2,3 = 74,4 kg oshgan. Tuproqdan: 0,057 ÷ 74,4 ≈ 0,0008, ya'ni 0,08 foizdan ham kam. Qolgani havo va suvdan."},
   {q:"Fotosintez formulasiga ko'ra 6 ta CO₂ molekulasidan 1 ta qand molekulasi hosil bo'ladi. 60 ta CO₂ molekulasidan nechta qand va nechta O₂ chiqadi?", a:"60 ÷ 6 = 10 ta qand molekulasi. Har bir qand bilan 6 ta O₂ chiqadi: 10 × 6 = 60 ta kislorod molekulasi."},
   {q:"Bargga 1 m² ga 1000 vatt quyosh nuri tushmoqda va u shuning 1,5 foizini qandga aylantiradi. Bir soatda (3600 s) qancha energiya to'planadi?", a:"1000 × 0,015 = 15 vatt. 15 × 3600 = 54 000 joul. Bu taxminan 13 kkal — bir bo'lak qandning energiyasidan sal ko'p."}]},
 7:{qiyos:`<p>Urug' — «tayyor rejali, yo'l ozig'i bilan jo'natilgan quti». Kosmik kema ham shunday: ichida ekipaj, oziq zaxirasi va himoya qobig'i. Qishga tayyorlangan ayiq ham yog' to'plab uyquga ketadi. Muzlatgichdagi ovqat ham sovuqda o'z holatini saqlab, kerak bo'lganda qayta ishlatiladi.</p><p><b>Qiyos qayerda tugaydi:</b> kosmik kemani odamlar quradi va boshqaradi, muzlatilgan ovqat esa qayta «tirilib» o'smaydi. Urug' esa o'z-o'zidan uyg'onadi, o'zi o'sib, o'zi kabi minglab urug' beradi.</p>`,
  masala:[
   {q:"Bir dona bug'doydan yetti boshoq chiqdi, har birida 100 don bor (Baqara, 261 misolidagidek). Hammasi qayta ekilsa va har biri yana shunday hosil bersa, ikkinchi yili qancha don bo'ladi?", a:"Birinchi yil: 7 × 100 = 700 don. Ikkinchi yil: 700 × 700 = 490 000 don. Bitta dondan ikki yilda yarim millionga yaqin."},
   {q:"Urug' 1000 dona ekildi va ulardan 850 tasi unib chiqdi. Unuvchanlik necha foiz?", a:"850 ÷ 1000 × 100 = 85 foiz."},
   {q:"Masada danagi ekilgan 2005-yilda taxminan 2000 yoshda edi. U qaysi asrda daraxtdan tushgan?", a:"2005 − 2000 = 5-yil atrofi, ya'ni milodiy I asr boshlarida (radiouglerod usulining xatosi bir necha o'n yil)."}]},
 8:{qiyos:`<p>Daraxtdagi suv tizimi — «tortib oluvchi zanjir». Ip bilan bog'langan chelakni tepadan tortsangiz, pastdagi suv ko'tariladi. Choyni naycha bilan ichganda ham suyuqlikni yuqoridan tortasiz. Poyezd lokomotivi vagonlarni oldindan tortadi.</p><p><b>Qiyos qayerda tugaydi:</b> naycha bilan suvni faqat o'n metrgacha so'rish mumkin, chunki u havo bosimiga tayanadi. Daraxtdagi suv ipi esa molekulalarning bir-biriga yopishishi tufayli yuz metrdan ham uzilmaydi.</p>`,
  masala:[
   {q:"Atmosfera bosimi 101 000 Pa, suv zichligi 1000 kg/m³. So'rish bilan suvni ko'pi bilan qancha balandlikka ko'tarish mumkin? (h = p ÷ (ρ·g))", a:"h = 101 000 ÷ (1000 × 9,8) ≈ 10,3 metr."},
   {q:"Daraxt kuniga 300 litr suv bug'latadi. Bir oyda (30 kun) qancha bo'ladi?", a:"300 × 30 = 9000 litr, ya'ni 9 tonna suv."},
   {q:"Daraxt kesimida 48 ta yillik halqa sanaldi. Daraxt necha yoshda bo'lgan?", a:"Har bir halqa bir yillik o'sish: 48 yosh."}]},
 9:{qiyos:`<p>Gul va ari orasidagi munosabat — «ikki tomon ham foyda ko'radigan savdo». Dehqon bozorga meva olib keladi, xaridor pul to'laydi — ikkalasi ham manfaatdor. Pochtachi xatni yetkazadi va maosh oladi. Kitobxon kitobdan bilim, muallif o'quvchi oladi.</p><p><b>Qiyos qayerda tugaydi:</b> savdoda tomonlar bir-birini taniydi va kelishib oladi. Gul va ari esa hech qachon «kelishmagan»: ularning bir-biriga mosligi tayyor holda berilgan.</p>`,
  masala:[
   {q:"Bitta ari bir kunda 500 ta gulga qo'nadi. Oilada 20 000 ta yig'uvchi ari bo'lsa, oila bir kunda nechta gulni ziyorat qiladi?", a:"500 × 20 000 = 10 000 000 — o'n million gul bir kunda."},
   {q:"115 ta muhim ekindan 87 tasi changlatuvchilardan foyda ko'radi. Bu necha foiz?", a:"87 ÷ 115 ≈ 0,757, ya'ni taxminan 76 foiz — to'rtdan uchga yaqin."},
   {q:"Olma daraxtida 400 ta gul ochildi, ulardan 30 foizi meva tugdi. Nechta olma pishadi?", a:"400 × 0,3 = 120 ta olma."}]}
});
Object.assign(BIB,{
  helmont:"J. B. van Helmont, tol daraxti tajribasi, «Ortus Medicinae», 1648.",
  taiz:"L. Taiz, E. Zeiger va boshq., «Plant Physiology and Development» (O'simliklar fiziologiyasi), darslik.",
  sallon:"S. Sallon va boshq., «Germination, genetics, and growth of an ancient date seed», Science, 2008.",
  koch:"G. Koch va boshq., «The limits to tree height», Nature, 2004.",
  klein:"A.-M. Klein va boshq., «Importance of pollinators in changing landscapes for world crops», Proc. R. Soc. B, 2007.",
  svalbard:"Svalbard Global Seed Vault (Jahon urug' ombori), Norvegiya; ICARDA urug' fondi qayta tiklanishi, 2015."
});
BIO.BIBKEYS.push('helmont','taiz','sallon','koch','klein','svalbard');
Object.assign(BIO.SOURCES,{
 6:[["quran","An'om, 99; Oli Imron, 8"],["helmont"],["taiz"],["alberts"]],
 7:[["quran","An'om, 95; Saba, 26; Baqara, 261"],["sallon"],["svalbard"],["taiz"]],
 8:[["quran","Rahmon, 6; Ibrohim, 24–25"],["koch"],["taiz"]],
 9:[["quran","Ra'd, 4; Hijr, 22; Buruj, 14"],["klein"],["taiz"]]
});
BIO.GLOSS.push(
 ["Barg og'izchasi","Barg yuzasidagi, gaz almashinuvi va bug'lanish uchun ochilib-yopiladigan mitti teshik. (Biologiya, 8)"],
 ["Changlanish","Changning gul urug'chisiga tushishi; urug' hosil bo'lishining boshlanishi. (Biologiya, 9)"],
 ["Floema","Bargda yasalgan qandni o'simlik bo'ylab tarqatuvchi naychalar. (Biologiya, 8)"],
 ["Fotosintez","O'simlikning nur energiyasi bilan CO₂ va suvdan qand va kislorod hosil qilishi. (Biologiya, 6)"],
 ["Ksilema","Suvni ildizdan bargga olib chiquvchi naychalar. (Biologiya, 8)"],
 ["Murtak","Urug' ichidagi kelajak o'simlik. (Biologiya, 7)"],
 ["Transpiratsiya","O'simlikning barglari orqali suv bug'latishi. (Biologiya, 8)"],
 ["Xlorofill","Barglardagi nur tutuvchi yashil modda. (Biologiya, 6)"]
);
})();
