// Geografiya kitobi — IV bo'lim: Havo (22–27-darslar)
(function(){
const B1="Boshlanishi", KI="Geografiya", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=GEO.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const AS=(n,t)=>`<a href="#astro/dars-${n}">${t}</a>`, KM=(n,t)=>`<a href="#kimyo/dars-${n}">${t}</a>`, GG=(n,t)=>`<a href="#geo/dars-${n}">${t}</a>`, BI=(n,t)=>`<a href="#bio/dars-${n}">${t}</a>`;
const L=GEO.LESSONS, E=GEO.EXTRAS;
Object.assign(GEO.NAMES,{
  22:["الرَّحْمَٰنُ","Ar-Rahmon","Rahmati hammani qamragan"],
  23:["الْمُحْيِي","Al-Muhyi","Tiriltiruvchi, jon beruvchi"],
  24:["الْقَوِيُّ","Al-Qaviy","Kuchi cheksiz"],
  25:["اللَّطِيفُ","Al-Latif","Eng nozik ehtiyojni ham biluvchi, mehribon"],
  26:["عَلَّامُ الْغُيُوبِ","Allomul-g'uyub","Barcha g'aybni to'liq biluvchi"],
  27:["الْوَلِيُّ الْحَمِيدُ","Al-Valiy, Al-Hamid","Homiy va maqtovga loyiq"]
});
for(let n=22;n<=27;n++) GEO.SECTIONS[3].l.find(x=>x[0]===n)[2]=GEO.NAMES[n][1];

// ================= 22-dars =================
L[22]={ title:"Shamol nega esadi?", parts:[
 {lbl:B1, h:"Shamol va qum yurti", html:`
  <p>Eron va Afg'oniston chegarasidagi <b>Seyiston</b>da yozda to'rt oy tinmay shamol esadi. Qum ekinni ko'madi, eshikni ochirmaydi. Odamlar undan qochib ketishi kerak edi.</p>
  <p>Ular esa <b>tegirmon</b> qurishdi. X asrda sayohatchi olim Mas'udiy yozadi: bu yer shamol va qum yurti, shamol tegirmonni aylantiradi va quduqdan suv chiqaradi. Dunyodagi eng qadimgi shamol tegirmonlari shu o'lkada. Ba'zilari <b>bugun ham</b> turibdi.</p>
  <p>Dushman deb bilgan narsa non tortib bera boshladi.</p>`},
 {lbl:KI, h:"Havo ham og'ir", html:`
  <p>Ustingizda bir kvadrat santimetrga bir kilogramm <b>havo</b> bosib turibdi. Quyosh yerni notekis isitadi. Isigan havo kengayib, yengillashadi va ko'tariladi: u yerda <b>past bosim</b>. Sovuq havo cho'kadi: <b>baland bosim</b>. Havo balanddan pastga yuguradi. Shu yugurish — shamol.</p>
  <p>Dengiz bo'yida buni bir kunda ko'rasiz. Kunduzi quruqlik tez isiydi, shamol <b>dengizdan</b> esadi. Kechasi teskarisi. Tog'da ham shunday: kunduzi vodiydan tepaga, kechasi tepadan pastga. Oqshom soy bo'yi salqin tortishi shundan.</p>`},
 {lbl:KI, h:"Yer burib yuboradi", html:`
  <p>Shamol to'g'ri yugurmaydi. Ostidan Yer <b>aylanib</b> ketadi va yo'li egiladi: shimolda o'ngga, janubda chapga. Shuning uchun past bosim atrofida havo <b>girdob</b> bo'lib aylanadi. Tajribada buni o'zingiz qilasiz.</p>
  <p>Ekvatorda ko'tarilgan havo 30-kenglik atrofida cho'kadi. Cho'kkan havo quruq bo'ladi: Sahroyi Kabir ham, Arabiston ham <b>shu belbog'da</b>. Biz sal shimolroqdamiz, yozda bu belbog' bizgacha yetib keladi.</p>
  <p>Yurtimizning ham nomli shamollari bor: <b>Bekobod</b> va <b>Qo'qon</b> shamoli tor tog' darvozasidan siqilib chiqadi, Termizda esa <b>afg'on shamoli</b> qum ko'taradi.</p>
  <p class="note"><b>Kuchli shamolda:</b> eski daraxt, reklama taxtasi va qurilish ostidan yurmang. Uzilib tushgan simga <b>10 metrdan</b> yaqin bormang, 112 ga xabar bering. Tomdagi va balkondagi yengil narsalarni olib qo'ying, ochiq joyda olov yoqmang.</p>`},
 {lbl:CH, h:"Shamolni so'kmang", html:`
  <p>Payg'ambarimiz ﷺ aytganlar:</p>
  ${AR("لَا تَسُبُّوا الرِّيحَ")}
  <p><b>Ma'nosi:</b> Shamolni so'kmanglar. <span class="src">— Termiziy, 2252</span></p>
  <p>Davomida o'rgatadilar: yoqmaydigan narsani ko'rsangiz, uning <b>yaxshiligini</b> so'rang, yomonligidan panoh tilang. Sababi hadisning o'zida: shamol <b>buyurilgan</b>.</p>
  <p>Meteorolog shamolning tezligi, yo'nalishi va sababini aytadi. Bularning hammasi «qanday» degan savolga javob. «Kim buyurgan?» degani esa asbob bilan o'lchanmaydi. Ob-havodan nolish bizda odat bo'lib qolgan. Hadis esa bitta kichik <b>odob</b>ni so'raydi.</p>`},
 {lbl:D, h:"Ko'rinmas yuk tashuvchi", deep:true, html:`
  <p>Shamol bo'lmasa, ekvator qaynab, qutb to'ng'ib yotardi. U issiqlikni <b>tashiydi</b>. Yomg'irni okeandan ichkariga, urug'ni daladan dalaga. Sahroyi Kabir changi Atlantikadan o'tib, <b>Amazonka</b> o'rmoniga fosfor o'g'itini olib boradi.</p>
  <p>Hind okeanida shamol yiliga ikki marta <b>teskari</b> esadi: musson. Yozda quruqlik isib, nam havoni tortadi va Hindistonga yomg'ir keladi. Bir milliarddan ortiq odamning noni shu burilishga bog'liq.</p>
  <p>10 kilometr balandda <b>oqim shamoli</b> bor: soatiga 200–400 kilometr. Toshkentdan Yevropaga uchish qaytishdan uzoqroq davom etishi shundan.</p>
  <p>Shamol quvvati tezlikning <b>kubi</b> bilan oshadi: ikki baravar tez shamol sakkiz baravar tok beradi. Shuning uchun turbinani tepaga va shamolli joyga quradilar. Bizda ham Navoiy, Buxoro va Qoraqalpog'istonda aylanyapti: Seyiston tegirmonining nabiralari.</p>`},
 {lbl:X, h:"Xushxabar", html:`
  ${AR("وَهُوَ الَّذِي يُرْسِلُ الرِّيَاحَ بُشْرًا بَيْنَ يَدَيْ رَحْمَتِهِ")}
  <p><b>Ma'nosi:</b> U rahmati oldidan shamollarni xushxabarchi qilib yuboradigan Zotdir. <span class="src">— A'rof, 57</span></p>
  <p>Yomg'irdan oldin nam tuproq hidi keladi. Yomg'ir hali yo'q, lekin <b>xabari</b> keldi.</p>
  ${NM(22)}
  <p>Hayotingizda ham ba'zi shamollar shunday: hozir faqat chang ko'taryapti. Orqasida nima kelayotganini hali bilmaysiz.</p>`}
 ],
 quiz:[
  {q:"Shamol qayerdan qayerga esadi?", o:["Past bosimdan balandga","Baland bosimdan pastga","Faqat shimoldan","Tasodifan"], a:1},
  {q:"Kunduzi dengiz bo'yida shamol qayerdan esadi?", o:["Quruqlikdan","Dengizdan","Tepadan","Esmaydi"], a:1},
  {q:"Shamol yo'lini nima buradi?", o:["Oy","Yer aylanishi","Bulut","Daraxtlar"], a:1},
  {q:"Uzilgan simga necha metrdan yaqin bormaslik kerak?", o:["1","3","10","Farqi yo'q"], a:2},
  {q:"Hadisda shamol haqida nima deyilgan?", o:["Uni so'kmang","Undan qoching","Uni sotib oling","U yomon"], a:0}],
 think:"Hayotingizdagi qaysi qattiq shamoldan «tegirmon» qursa bo'ladi?"
};
E[22]={ sim:{after:2,id:'gWind'}, share:{quote:"Dushman deb bilgan shamol non tortib bera boshladi.", ar:"يُرْسِلُ الرِّيَاحَ بُشْرًا بَيْنَ يَدَيْ رَحْمَتِهِ", mean:"«Rahmati oldidan shamollarni xushxabarchi qilib yuboradi» — A'rof, 57"} };

// ================= 23-dars =================
L[23]={ title:"Bulut va yomg'ir", parts:[
 {lbl:B1, h:"Bulutga ism bergan dorishunos", html:`
  <p>London, 1802-yil. Dorixonachi <b>Lyuk Xovard</b> kichik to'garakda ma'ruza o'qidi. Mavzu g'alati: bulutlar. Odamlar ming yillab ularga qaragan, lekin hech kim <b>ism</b> bermagan edi: har lahza o'zgaradigan narsaga qanday ism berasan?</p>
  <p>Xovard atigi uch xilini ajratdi: <b>to'p-to'p</b>, <b>qatlam</b> va <b>patsimon</b>. Qolgani shularning qo'shilishi. Bugun butun dunyo meteorologlari shu ismlarda gapiradi. U olim emas edi. U har kuni tepaga <b>qarar</b> edi.</p>`},
 {lbl:KI, h:"Bulut — bug' emas", html:`
  <p>Choynak jo'mragiga qarang. Og'zining oldida hech narsa ko'rinmaydi: bug' <b>ko'rinmas</b>. Sal nariroqda oq «tutun» bor: u endi mayda <b>tomchilar</b>. Bulut ham shunday.</p>
  <p>Nam havo ko'tariladi, kengayadi va soviydi: har yuz metrda taxminan bir daraja. Ma'lum balandlikda suvni ushlab turolmaydi va <b>tomchi</b> paydo bo'ladi. Bulutning tagi tep-tekis bo'lishi shundan: hammasi bir balandlikda boshlanadi.</p>
  <p>Tomchi yo'q joydan chiqolmaydi, unga <b>urug'</b> kerak: chang, tuz, gulchang zarrasi. Har tomchining ichida bir dona chang bor. Tajribada yerni isitib, o'z bulutingizni yasang.</p>`},
 {lbl:KI, h:"Besh yuz tonna osmonda", html:`
  <p>O'rtacha oppoq bulutda <b>500 tonnacha</b> suv bor: yuzta fil. Nega tushib ketmaydi? Tomchilari juda mayda, ostidan ko'tarilayotgan havo ularni ushlab turadi.</p>
  <p>Bitta yomg'ir tomchisi uchun <b>millionta</b> bulut tomchisi birlashishi kerak. Ko'p yomg'ir tepada <b>qor</b> bo'lib boshlanadi va yo'lda eriydi. Kuchli bulutda muz donasi yuqoriga qayta-qayta otilib, po'stloq bog'laydi: <b>do'l</b>. Kesib ko'rsangiz, piyozdek qavat-qavat.</p>
  <ul><li><b>Pat bulut</b> — baland va yupqa: bir-ikki kunda ob-havo o'zgarishi mumkin;</li><li><b>To'p bulut</b> — tushda paydo bo'lib, oqshom yo'qoladi: havo ochiq;</li><li><b>Minoradek o'sayotgan bulut</b> — bir-ikki soatda jala, do'l, chaqmoq.</li></ul>
  <p class="note"><b>Tumanda (yerdagi bulutda) haydasangiz:</b> tezlikni kamaytiring, <b>yaqin</b> chiroqni yoqing (uzog'i ko'zingizni qamashtiradi), oraliqni uch baravar oshiring. To'xtasangiz, yo'ldan butunlay chiqing.</p>`},
 {lbl:CH, h:"Yig'adi, qo'shadi, uyadi", html:`
  ${AR("أَلَمْ تَرَ أَنَّ اللَّهَ يُزْجِي سَحَابًا ثُمَّ يُؤَلِّفُ بَيْنَهُ ثُمَّ يَجْعَلُهُ رُكَامًا فَتَرَى الْوَدْقَ يَخْرُجُ مِنْ خِلَالِهِ")}
  <p><b>Ma'nosi:</b> Ko'rmadingmi, Alloh bulutlarni haydaydi, keyin ularni bir-biriga qo'shadi, keyin ustma-ust uyum qiladi. So'ng uning orasidan yomg'ir chiqayotganini ko'rasan. <span class="src">— Nur, 43</span></p>
  <p>Mayda bulutlarning qo'shilib, minoraga aylanishini yozda o'z ko'zingiz bilan ko'rasiz. Oyat ham aynan <b>«ko'rmadingmi»</b> deb boshlanadi. Bu yashirin kod emas, hammaga ochiq manzara: tepaga qarang.</p>
  <p>Payg'ambarimiz ﷺ yomg'ir yoqqanda kiyimlarini ochib, badanlariga tegizganlar. Sababini so'rashdi. «Chunki u Robbi huzuridan <b>yangi</b> kelgan», dedilar (Muslim, 898). Biz esa birinchi tomchidan qochamiz.</p>`},
 {lbl:D, h:"Yomg'irni chaqirsa bo'ladimi?", deep:true, html:`
  <p>1946-yilda olimlar bulutga <b>quruq muz</b> va kumush yodid sepib ko'rdi: urug' ko'payadi, muz tez o'sadi. Bugun o'nlab mamlakat shunday qiladi. Lekin ikki shart bor: <b>bulut allaqachon bo'lishi</b> kerak va foydasi oz, odatda o'n-o'n besh foizdan oshmaydi. Ochiq osmondan yomg'ir yasay olmaymiz. Farg'ona va Samarqandda esa bulutga zarra otib, <b>do'lni</b> maydalashga urinadilar.</p>
  <p>Yomg'ir tomchisi rasmdagidek «ko'z yoshi» shaklida emas. Mayda bo'lsa — shar, kattasi tagi yassi, <b>bulochkadek</b>.</p>
  <p>Qor uchquni olti qirrali, chunki suv molekulasi shunday ulanadi (${KM(6,"molekula shakli")}). Har biri yo'lda boshqa harorat va namlikdan o'tadi, shuning uchun ikkita bir xil murakkab uchqunni topish deyarli imkonsiz.</p>
  <p>Yomg'ir hidi — <b>petrikor</b>. Quruq tuproqdagi bakteriyalar yasagan modda havoga ko'tariladi. Burnimiz unga juda sezgir: hovuzga tomgan bir necha tomchini ham sezadi.</p>`},
 {lbl:X, h:"O'lik yerga qarang", html:`
  ${AR("فَانظُرْ إِلَىٰ آثَارِ رَحْمَتِ اللَّهِ كَيْفَ يُحْيِي الْأَرْضَ بَعْدَ مَوْتِهَا")}
  <p><b>Ma'nosi:</b> Allohning rahmati izlariga qara: yerni o'lganidan keyin qanday tiriltiradi. <span class="src">— Rum, 50</span></p>
  ${NM(23)}
  <p>Mart oyida Qizilqum bir-ikki hafta lolaqizg'aldoq bo'ladi. Urug'lari o'sha yerda, qumda edi, kutayotgan edi. Payg'ambarimiz ﷺ yomg'irni ko'rib bir og'iz duo qilardilar: <b>«Sayyiban nofi'an»</b>, ya'ni «Foydali yomg'ir bo'lsin» (Buxoriy, 1032). Navbatdagi yomg'irda deraza yopishdan oldin shuni ayting.</p>`}
 ],
 quiz:[
  {q:"Bulut nimadan iborat?", o:["Ko'rinmas bug'dan","Mayda suv tomchilari va muzdan","Tutundan","Paxtadan"], a:1},
  {q:"Tomchi paydo bo'lishi uchun nima kerak?", o:["Musiqa","Chang yoki tuz zarrasi","Oy nuri","Temir"], a:1},
  {q:"Tumanda qaysi chiroq yoqiladi?", o:["Uzoq","Yaqin","Hech qaysi","Faqat salon"], a:1},
  {q:"Sun'iy yomg'ir uchun nima bo'lishi shart?", o:["Ochiq osmon","Tayyor bulut","Kuchli shamol","Kechasi"], a:1},
  {q:"Payg'ambarimiz ﷺ yomg'irni badanlariga nega tekkizganlar?", o:["Salqinlash uchun","Robbi huzuridan yangi kelgani uchun","Kiyim yuvish uchun","Tasodif"], a:1}],
 think:"Oxirgi marta qachon yomg'irga shoshmasdan qaragansiz?"
};
E[23]={ sim:{after:1,id:'gCloud'}, share:{quote:"Biz birinchi tomchidan qochamiz. U zot ﷺ esa kiyimlarini ochgan edilar.", ar:"فَانظُرْ إِلَىٰ آثَارِ رَحْمَتِ اللَّهِ", mean:"«Allohning rahmati izlariga qara» — Rum, 50"} };

// ================= 24-dars =================
L[24]={ title:"Dovul va momaqaldiroq", parts:[
 {lbl:B1, h:"Tom ustidagi temir", html:`
  <p>1753-yil yozi, Peterburg. Fizik <b>Georg Rixman</b> osmonda momaqaldiroqni eshitib, majlisdan uyiga yugurdi. Tomiga temir tayoq o'rnatib, simni xonadagi asbobga ulagan edi: chaqmoq elektrini <b>o'lchamoqchi</b> edi. Asbobga egilganida, simdan ko'kish olov shari otildi. Olim o'sha yerda halok bo'ldi.</p>
  <p>Bir yil oldin Franklin chaqmoq elektr ekanini aytgan edi. Rixmanning xatosi bitta: tayoq <b>yerga ulanmagan</b> edi. Bugun binolar tomidagi yashin qaytargich o'sha temirning o'zi, faqat simi yerga tushadi. Bitta sim va bir olimning joni.</p>`},
 {lbl:KI, h:"Osmondagi uchqun", html:`
  <p>Minoradek bulut ichida muz va do'l donalari bir-biriga ishqalanadi. Xuddi jun kiyimni yechganda chirsillagandek: tepasi musbat, tagi manfiy <b>zaryadlanadi</b>. Havo uzoq ushlaydi, keyin yorilib ketadi.</p>
  <p>Barmoqdek ingichka yo'l soniyaning mingdan birida <b>30 ming daraja</b> qiziydi: Quyosh yuzidan besh marta issiq. Havo portlab kengayadi, buni biz <b>gumburlash</b> deb eshitamiz.</p>
  <p>Nur birdan keladi, tovush uch soniyada bir kilometr yuradi. Chaqmoqdan keyin sanang va <b>uchga bo'ling</b>: necha kilometr narida. Tajribada qayer xavfli ekanini sinang.</p>
  <p class="note"><b>Gumburlashni eshitdingizmi, demak, sizga ham yetadi.</b> Butun bino yoki tomi temir, oynasi yopiq mashinaga kiring. Oxirgi gumburlashdan keyin <b>30 daqiqa</b> kuting. Yolg'iz daraxt, chodir, ayvoncha, tepalik, suv havzasi va metall panjara <b>himoya qilmaydi</b>. Ochiq joyda qolsangiz, pastroqqa tushing, guruh bo'lsangiz tarqaling, yerga <b>yotmang</b>. Uyda simli asbobni ushlamang, dush qabul qilmang.</p>
  <p class="note"><b>Yashin urgan odamda tok qolmaydi,</b> tegsa bo'ladi. Nafasi yo'q bo'lsa, darhol <b>ko'krak massaji</b> boshlang va 103 yoki 112 ga qo'ng'iroq qiling (${BI(46,"birinchi yordam darsi")}). Ko'pini shu qutqaradi.</p>`},
 {lbl:KI, h:"Ko'zi tinch devqomat", html:`
  <p>Okean suvi <b>26–27 darajadan</b> oshsa, ustidagi havo tinmay ko'tariladi, bug' tomchiga aylanib, yashirin issig'ini chiqaradi. Bu esa yana ko'proq havoni tortadi. Yer aylanishi buradi va eni besh yuz kilometrli g'ildirak paydo bo'ladi: <b>dovul</b>. Osiyoda tayfun, Hindda siklon deyiladi, hammasi bitta.</p>
  <p>O'rtasida <b>ko'zi</b> bor: shamol yo'q, osmon ochiq. Ko'pchilik «tugadi» deb chiqadi. Yarim soatda ikkinchi devori keladi.</p>
  <p>Quruqlikka chiqsa, yoqilg'isi tugab so'nadi. Eng ko'p jonni shamol emas, <b>suv</b> oladi. 1970-yilda Bangladeshda bir siklon uch yuz mingcha odamni olib ketdi. Mamlakat boshpana, ogohlantirish va minglab ko'ngilli tayyorladi. Keyingi shunday kuchli siklonlarda qurbonlar <b>yuz baravargacha</b> kamaydi. Shamol o'sha, tayyorgarlik boshqa.</p>`},
 {lbl:CH, h:"Qo'rquv va umid", html:`
  ${AR("هُوَ الَّذِي يُرِيكُمُ الْبَرْقَ خَوْفًا وَطَمَعًا وَيُنشِئُ السَّحَابَ الثِّقَالَ")}
  <p><b>Ma'nosi:</b> U sizlarga chaqmoqni qo'rquv va umid qilib ko'rsatadigan, og'ir bulutlarni paydo qiladigan Zotdir. <span class="src">— Ra'd, 12</span></p>
  <p>Bitta chaqmoq, ikki tuyg'u: musofir qo'rqadi, dehqon <b>umid</b> qiladi. Ikkisi ham haq.</p>
  <p>Oysha onamiz aytadilar: osmonda bulut quyuqlashsa, Payg'ambarimiz ﷺ ning ranglari o'zgarardi, kirib-chiqardilar. Yomg'ir yoqqach, tinchirdilar. Chunki Od qavmi ham bulutni ko'rib <b>«yomg'ir keldi»</b> deb quvongan edi (Muslim, 899). Bu vahima emas, <b>hushyorlik</b>. Har falokatni kimningdir gunohiga yo'yish esa bizning ishimiz emas: biz sababini o'rganamiz, yordam beramiz va o'zimizga qaraymiz.</p>`},
 {lbl:D, h:"Chaqmoqning foydasi", deep:true, html:`
  <p>Yerda har soniyada <b>qirqdan ortiq</b> chaqmoq chaqadi. Venesuelaning Katatumbo daryosi og'zida yiliga yuz qirq kecha tinmay chaqadi, dengizchilar undan mayoq o'rnida foydalangan.</p>
  <p>Chaqmoq havodagi azotni o'simlik yeydigan shaklga aylantiradi va yomg'ir uni <b>o'g'it</b> qilib tushiradi (${KM(35,"o'g'it darsi")}).</p>
  <p>«Yashin bir joyga ikki marta urmaydi» degan gap noto'g'ri. Nyu-Yorkdagi Empayr-steyt binosiga <b>yiliga yigirma martacha</b> uradi. Mashinani g'ildirak rezinasi emas, <b>temir qobig'i</b> asraydi.</p>
  <p>2021-yil noyabrida Toshkentni kutilmagan <b>chang bo'roni</b> bosdi. Bir necha soatda havo o'nlab marta ifloslandi. Quruq yoz, yalang'och dala va kuchli shamol birga keldi. Chang bo'ronida nima qilishni ${GG(21,"Orol darsi")}da aytganmiz.</p>`},
 {lbl:X, h:"Gumburlash nima deyapti?", html:`
  ${AR("وَيُسَبِّحُ الرَّعْدُ بِحَمْدِهِ وَالْمَلَائِكَةُ مِنْ خِيفَتِهِ")}
  <p><b>Ma'nosi:</b> Momaqaldiroq Uni hamd bilan poklab yod etadi, farishtalar ham Undan qo'rqib. <span class="src">— Ra'd, 13</span></p>
  ${NM(24)}
  <p>Fizik aytadi: qizigan havo kengaydi. To'g'ri. Oyat aytadi: <b>tasbeh</b> aytdi. Bir ovozning ikki eshitilishi. Bolangiz gumburlashdan qo'rqsa, avval soniyani birga sanang, keyin shu oyatni aytib bering. Qo'rquv <b>hayratga</b> aylanadi.</p>`}
 ],
 quiz:[
  {q:"Chaqmoqdan 9 soniya keyin gumburladi. Necha kilometr?", o:["9","3","1","27"], a:1},
  {q:"Momaqaldiroqda qayer xavfsiz?", o:["Yolg'iz daraxt osti","Tomi temir, oynasi yopiq mashina","Chodir","Ko'l bo'yi"], a:1},
  {q:"Oxirgi gumburlashdan keyin qancha kutiladi?", o:["1 daqiqa","30 daqiqa","3 soat","Kutilmaydi"], a:1},
  {q:"Dovulning «yoqilg'isi» nima?", o:["Neft","Iliq okean suvi","Qum","Oy"], a:1},
  {q:"Ra'd 12 da chaqmoq qaysi ikki tuyg'u bilan aytilgan?", o:["Qo'rquv va umid","G'azab va kulgi","Uyqu va ochlik","Shubha va g'urur"], a:0}],
 think:"Hayotingizda dovulning «ko'zi»ni tinchlik deb o'ylagan paytingiz bo'lganmi?"
};
E[24]={ sim:{after:1,id:'gBolt'}, share:{quote:"Bitta chaqmoq: musofir qo'rqadi, dehqon umid qiladi.", ar:"يُرِيكُمُ الْبَرْقَ خَوْفًا وَطَمَعًا", mean:"«Sizlarga chaqmoqni qo'rquv va umid qilib ko'rsatadi» — Ra'd, 12"} };

// ================= 25-dars =================
L[25]={ title:"Iqlim mintaqalari", parts:[
 {lbl:B1, h:"Bir tog'da butun dunyo", html:`
  <p>1802-yil iyun, Ekvador. <b>Aleksandr Gumboldt</b> Chimboraso vulqoniga chiqyapti. Etagida palma va banan. Yuqoriroqda archazor. Keyin o't-o'lan, mox, eng tepada muz. Oyog'i yara, lablari qonagan, nafas yetmaydi, lekin u <b>yozadi</b>: qaysi balandlikda qaysi o'simlik.</p>
  <p>Birdan tushundi: tepaga bir necha kilometr ko'tarilish — ekvatordan qutbgacha <b>o'n ming kilometr</b> yurish bilan barobar. Iqlim tasodif emas ekan, uning <b>qonuni</b> bor.</p>
  <p>Chimyonga chiqsangiz, buni o'zingiz ko'rasiz: pastda o'rik gullab bo'lgan, tepada endi qor eriyapti.</p>`},
 {lbl:KI, h:"To'rt savol", html:`
  <p><b>Ob-havo</b> — bugungi kayfiyat. <b>Iqlim</b> — fe'l-atvor: o'ttiz yillik o'rtacha. Istalgan joyning iqlimini to'rt savol bilan topasiz:</p>
  <ol><li><b>Kengligi?</b> Quyosh tikka tushsa issiq, qiyshiq tushsa sovuq.</li><li><b>Okeandan qancha uzoq?</b> Suv sekin isib, sekin soviydi.</li><li><b>Balandligi?</b> Har kilometrda olti-olti yarim daraja sovuqroq.</li><li><b>Shamol va tog' qayerda?</b> Tog' namni ushlab qoladi, orqasi quruq bo'ladi.</li></ol>
  <p>3-darsda savol qoldirgan edik: Toshkent bilan Rim deyarli <b>bir kenglikda</b>, nega bizda qish qattiqroq? Endi javob bering: ikkinchi savol. Rim yonida dengiz, bizdan esa har tomonga ming kilometrlab quruqlik.</p>`},
 {lbl:KI, h:"Bizning fe'l-atvor", html:`
  <p>Biz — <b>keskin kontinental</b> iqlim. Yozda +40 dan oshadi, qishda −20 ga tushishi mumkin. Kun bilan tun orasi ham 15–20 daraja. Kamchilikmi? Aynan shu farq qovunni <b>shirin</b> qiladi: kunduzi qand yig'iladi, salqin kechada kam sarflanadi.</p>
  <p>Bobolarimiz iqlimga qarab qurgan: qalin <b>paxsa</b> devor kunduzgi issiqni tunga olib boradi, <b>ayvon</b> yozgi tik quyoshni to'sadi, qishki yotiq quyoshni kiritadi. Hovuz va tok havoni salqinlatadi. Bugungi shisha bino esa yozda pechka, qishda muzxona.</p>
  <p class="note"><b>Issiq urishi — o'limga olib borishi mumkin.</b> Belgisi: tana juda qizigan, gapi chalkash, hushi kirib-chiqadi, ba'zan ter ham yo'q. Darhol <b>103</b> yoki 112. Kutguncha soyaga oling, kiyimini yeching, ustiga suv quyib, yelping, bo'yin, qo'ltiq va chovga sovuq qo'ying. Hushi yo'q odamga <b>suv ichirmang</b>. Yozda bola yoki keksani yopiq mashinada <b>bir daqiqa</b> ham qoldirmang.</p>`},
 {lbl:CH, h:"Qish va yoz safari", html:`
  ${AR("لِإِيلَافِ قُرَيْشٍ ۝ إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ")}
  <p><b>Ma'nosi:</b> Qurayshga ulfat berilgani uchun, ularga qish va yoz safari ulfat qilingani uchun... <span class="src">— Quraysh, 1–2</span></p>
  <p>Mufassirlar aytadi: qishda iliq <b>Yamanga</b>, yozda salqin <b>Shomga</b>. Ekin o'smaydigan vodiydagi shahar ikki iqlim orasida yurib tirikchilik qilgan. Keyingi oyatlar esa savdoni emas, <b>shukrni</b> eslatadi: och qolganda to'ydirgan, xavfdan omon qilgan Robbiga ibodat qilsinlar.</p>
  <p>Bir ehtiyot gap. Qadimda ko'pchilik, hatto buyuk <b>Ibn Xaldun</b> ham iqlim odamning aqli va fe'lini belgilaydi, deb o'ylagan. Bu <b>noto'g'ri</b> chiqdi va irqchilikka bahona bo'ldi. Iqlim kiyim va uyni belgilaydi. Odamning qadrini esa emas.</p>`},
 {lbl:D, h:"Iqlim xaritasi", deep:true, html:`
  <p>1884-yilda <b>Vladimir Kyoppen</b> iqlimni o'simlikka qarab ajratdi: chunki daraxt termometrdan halolroq, u <b>o'ttiz yil</b> bir joyda turadi. Besh oila: tropik, quruq, mo''tadil, sovuq, qutbiy. Bugun ham maktab xaritalari shu asosda.</p>
  <p>Tog'ning ikki yuzi: Hindistonning Cherrapunji shahriga yiliga <b>11 metr</b> yomg'ir yog'adi, Himolayning narigi tomonidagi Tibet esa deyarli cho'l. Farg'ona vodiysini ham tog'lar o'rab olgan: qor tepada qoladi, pastda sug'orish kerak.</p>
  <p>Shaharning <b>o'z iqlimi</b> bor. Asfalt va tom kunduzi issiq yutib, tunda chiqaradi. Toshkent markazi kechqurun qishloqdan 3–5 daraja issiq bo'lishi mumkin. Daraxtli ko'cha bilan daraxtsizi orasidagi farqni oyog'ingiz biladi.</p>
  <p>Oymyakon −67 darajani ko'rgan, bolalar −52 gacha maktabga boradi. Quvaytda +53 dan oshgan. Odam ikkisida ham yashaydi: biologiyasi emas, <b>aqli</b> moslashgan (${BI(12,"moslashish darsi")}).</p>`},
 {lbl:X, h:"Soya va kiyim", html:`
  ${AR("وَاللَّهُ جَعَلَ لَكُم مِّمَّا خَلَقَ ظِلَالًا وَجَعَلَ لَكُم مِّنَ الْجِبَالِ أَكْنَانًا وَجَعَلَ لَكُمْ سَرَابِيلَ تَقِيكُمُ الْحَرَّ")}
  <p><b>Ma'nosi:</b> Alloh yaratgan narsalaridan sizlarga soyalar qildi, tog'lardan boshpanalar qildi va issiqdan saqlaydigan kiyimlar berdi. <span class="src">— Nahl, 81</span></p>
  <p><b>Soya</b> ham ne'mat qatorida! Uni hech kim sotib olmaydi, hech kim rahmat aytmaydi.</p>
  ${NM(25)}
  <p>Hovlingiz yoki ko'changiz qaysi soatda qiziydi? O'sha tomonga bitta ko'chat eking. Besh yildan keyin u sizga <b>uch daraja</b> qaytaradi.</p>`}
 ],
 quiz:[
  {q:"Iqlim nima?", o:["Bugungi harorat","Ko'p yillik o'rtacha ob-havo","Shamol tezligi","Fasl nomi"], a:1},
  {q:"Rim bilan Toshkent bir kenglikda. Nega bizda qish sovuqroq?", o:["Biz balandmiz","Okeandan uzoqmiz","Quyosh kam","Tog' yo'q"], a:1},
  {q:"Issiq urgan, hushi chalkash odamga nima qilinadi?", o:["Issiq choy beriladi","103 ga qo'ng'iroq va darhol sovutiladi","Uxlatiladi","Yuguriladi"], a:1},
  {q:"Kyoppen iqlimni nimaga qarab ajratgan?", o:["O'simlikka","Kiyimga","Tilga","Yo'llarga"], a:0},
  {q:"Quraysh qishda qayerga safar qilgan?", o:["Yamanga","Rimga","Buxoroga","Shomga"], a:0}],
 think:"Tug'ilgan joyingizning iqlimi sizning odatingizga nimani yozib qo'ygan?"
};
E[25]={ sim:{after:1,id:'gClim'}, share:{quote:"Iqlim kiyim va uyni belgilaydi. Odamning qadrini esa emas.", ar:"وَاللَّهُ جَعَلَ لَكُم مِّمَّا خَلَقَ ظِلَالًا", mean:"«Alloh yaratganlaridan sizlarga soyalar qildi» — Nahl, 81"} };

// ================= 26-dars =================
L[26]={ title:"Ob-havoni bashorat qilish", parts:[
 {lbl:B1, h:"Olti haftalik hisob", html:`
  <p>Birinchi jahon urushi. Ingliz matematigi <b>Lyuis Richardson</b> tibbiy mashinada yaradorlarni tashiydi. Tanaffusda esa pichan ustida o'tirib, bitta savolni hisoblaydi: ob-havoni <b>formula</b> bilan oldindan topsa bo'ladimi?</p>
  <p>Olti soatlik ob-havoni hisoblashga <b>olti hafta</b> ketdi. Natija butunlay xato chiqdi. U yashirmadi: 1922-yilda kitob qilib chop etdi, xatosi bilan. Va xayol surdi: ulkan zalda <b>64 ming odam</b> birga hisoblasa, ob-havodan o'zib ketardik.</p>
  <p>Bugun o'sha zal — kompyuter. Usuli esa Richardsonniki. Halol yozilgan xato <b>poydevor</b> bo'ldi.</p>`},
 {lbl:KI, h:"Osmonni kataklarga bo'lish", html:`
  <p>Avval <b>hozir</b> nima borligini bilish kerak. O'n minglab stansiya, kema, samolyot va yo'ldosh. Kuniga ikki marta dunyo bo'ylab bir vaqtda yuzlab <b>shar</b> uchiriladi, bittasi Toshkentdan ham.</p>
  <p>Keyin atmosfera kataklarga bo'linadi va har katakda fizika qonuni yechiladi: besh daqiqadan keyin nima bo'ladi, yana besh daqiqadan keyin. So'nggi yillarda bunga <b>sun'iy intellekt</b> qo'shildi: qirq yillik ob-havoni o'qib, o'n kunlikni bir daqiqada aytadi. Lekin misli ko'rilmagan jaziramada u hali ko'proq adashadi.</p>
  <p>Bugungi besh kunlik bashorat ellik yil avvalgi <b>bir kunlikdek</b> aniq.</p>
  <p><b>«Yomg'ir ehtimoli 70 foiz»</b> degani: shunday sharoit o'n marta bo'lsa, yetti martasida yomg'ir yog'adi. Yog'masa, bashorat «yolg'on» emas, o'sha uchtasi edi.</p>`},
 {lbl:KI, h:"Kapalak qanoti", html:`
  <p>1961-yil. <b>Edvard Lorens</b> kompyuterda ob-havoni hisoblayotgan edi. Qayta boshlashda 0,506127 o'rniga <b>0,506</b> yozdi. Qahva ichib keldi. Natija avval bir xil, keyin butunlay <b>boshqa</b> ob-havo!</p>
  <p>Mingdan bir farq ikki hafta ichida butun manzarani o'zgartiradi. Shuning uchun ikki haftadan nariga aniq kunning ob-havosini <b>hech kim</b> ayta olmaydi: na kompyuter, na SI. Tajribada ikki deyarli bir xil dunyoni qo'yib yuboring.</p>
  <p class="note"><b>Amalda:</b> 1–3 kunlikka ishoning, 4–7 kunlikni taxmin deb oling, 10 kundan narisiga reja qurmang. Tog'ga chiqishdan oldin <b>Uzgidromet</b> ogohlantirishini o'qing: «sel xavfi» deyilsa, soy bo'yiga bormang.</p>`},
 {lbl:CH, h:"Bu g'aybni bilish emasmi?", html:`
  ${AR("إِنَّ اللَّهَ عِندَهُ عِلْمُ السَّاعَةِ وَيُنَزِّلُ الْغَيْثَ")}
  <p><b>Ma'nosi:</b> Albatta, Qiyomat ilmi Allohning huzuridadir. U yomg'irni tushiradi... <span class="src">— Luqmon, 34</span></p>
  <p>Ko'pchilik so'raydi: sinoptik yomg'irni aytsa, oyatga zid emasmi? Yo'q. G'ayb — hech qanday belgisi bo'lmagan narsa. Sinoptik esa <b>kelib bo'lgan belgini</b> o'qiydi: bulut allaqachon Kaspiy ustida. Bu shamol esib, osmon qoraysa «yomg'ir yog'adi» degan dehqonning ishi, faqat ko'zi uzoqroq. Aniq bilim ham emas: <b>ehtimol</b>.</p>
  <p>Hadisda esa boshqa narsa qaytarilgan: «falon yulduz tufayli yomg'ir yog'di» deyish. «Allohning <b>fazli va rahmati</b> bilan yog'di» deng, deyilgan (Buxoriy, 1038). Munajjim sababsiz joyga sabab qo'yadi, olim esa sababni o'lchaydi va xatosini aytadi (${AS(38,"munajjimlik darsi")}).</p>`},
 {lbl:D, h:"Xalq belgilari: qaysi biri ishlaydi?", deep:true, html:`
  <p><b>«Kechki shafaq qizarsa, ertaga ochiq».</b> O'rta kengliklarda ko'pincha to'g'ri: bizda ob-havo g'arbdan keladi, qizil nur esa g'arbda quruq havo borligini ko'rsatadi.</p>
  <p><b>«Oy atrofida halqa bo'lsa, yomg'ir».</b> Asosi bor: halqa pat bulutdagi muzdan, bunday bulut ko'pincha bir-ikki kunda keladigan yog'inning oldi.</p>
  <p><b>«Qaldirg'och past uchsa, yomg'ir».</b> Qisman: hasharotlar pastlaydi, qush ortidan.</p>
  <p><b>«Bo'g'im og'risa, havo buziladi».</b> Tadqiqotlar bir-biriga zid, ta'siri bo'lsa ham kichik.</p>
  <p><b>«Falon oyning falon kuni yog'sa, qirq kun yog'adi».</b> Tekshirilgan, <b>tasdiqlanmagan</b>.</p>
  <p>Uzoq muddatli iqlim bashorati boshqa ish. Ertaga qayerda yomg'ir bo'lishini bilmasak ham, iyul yanvardan issiq bo'lishini bilamiz. Bitta tangani aytolmaysiz, mingtasining yarmi gerb bo'lishini aytasiz.</p>`},
 {lbl:X, h:"Bitta yaproq", html:`
  ${AR("وَمَا تَسْقُطُ مِن وَرَقَةٍ إِلَّا يَعْلَمُهَا")}
  <p><b>Ma'nosi:</b> Biror yaproq tushmaydiki, U uni bilmasa. <span class="src">— An'om, 59</span></p>
  <p>Eng kuchli kompyuter bitta yaproqning qayerga tushishini <b>ayta olmaydi</b>. Shamolning har burilishi, har tomiri hisobda.</p>
  ${NM(26)}
  <p>Ertani bilmaslik — ojizlik, lekin rahmat ham. Bilsangiz, bugun uxlay olarmidingiz? Bizga ikki ish qoldi: soyabonni <b>olish</b> va natijani <b>topshirish</b>.</p>`}
 ],
 quiz:[
  {q:"«Yomg'ir ehtimoli 70%» nimani bildiradi?", o:["Kunning 70% ida yog'adi","Shunday sharoitda 10 tadan 7 martasida yog'adi","Shaharning 70% iga","Albatta yog'adi"], a:1},
  {q:"Aniq kun ob-havosini nega ikki haftadan nariga aytib bo'lmaydi?", o:["Olimlar kam","Juda kichik farq tez kattalashadi","Yo'ldosh yo'q","Taqiqlangan"], a:1},
  {q:"Richardson xato natijasi bilan nima qildi?", o:["Yashirdi","Kitob qilib chop etdi","Yoqib yubordi","Sotdi"], a:1},
  {q:"Ob-havo bashorati g'aybni bilishmi?", o:["Ha","Yo'q, u mavjud belgilardan ehtimol chiqaradi","Faqat qishda","Faqat yozda"], a:1},
  {q:"Qaysi belgining asosi bor?", o:["Oy atrofida halqa","Qirq kunlik yomg'ir","Uch raqami","Qora mushuk"], a:0}],
 think:"Qaysi xatongizni yashirmay aytsangiz, u boshqaga poydevor bo'lardi?"
};
E[26]={ sim:{after:2,id:'gChaos'}, share:{quote:"Halol yozilgan xato poydevor bo'ldi.", ar:"وَمَا تَسْقُطُ مِن وَرَقَةٍ إِلَّا يَعْلَمُهَا", mean:"«Biror yaproq tushmaydiki, U uni bilmasa» — An'om, 59"} };

// ================= 27-dars =================
L[27]={ title:"O'zgarayotgan iqlim", parts:[
 {lbl:B1, h:"Nafas olayotgan egri chiziq", html:`
  <p>1958-yil, Gavayi, Mauna-Loa vulqoni yonbag'ri. Yosh kimyogar <b>Charlz Kiling</b> havodagi karbonat angidridni o'lchay boshladi. Nega aynan u yer? Atrofda zavod ham, o'rmon ham yo'q: <b>toza</b> nafas.</p>
  <p>Birinchi yili hayratga tushdi: chiziq to'lqin edi. Bahor-yozda pasayadi, kuz-qishda ko'tariladi. Shimoldagi o'rmonlar barg yozib yutyapti, to'kib qaytaryapti. <b>Yer nafas olyapti!</b></p>
  <p>Keyingi yillari to'lqin takrorlandi. Faqat har yili <b>sal balandroqdan</b> boshlanardi. Pul bir necha marta to'xtatildi. U esa 47 yil, umrining oxirigacha o'lchadi.</p>`},
 {lbl:KI, h:"Raqamlar nima deydi?", html:`
  <p>Ko'rpa qanday ishlashini ${KM(38,"kimyoda")} ko'rganmiz. Endi hisobni ko'ramiz:</p>
  <ul><li>Havodagi CO₂: sanoatgacha <b>278</b>, 2025-yilda <b>426,8</b> (millionda);</li><li>2025-yil XIX asr o'rtasidan taxminan <b>1,4 daraja</b> issiq; so'nggi o'n bir yil — kuzatuvlardagi eng issiq o'n bir yil;</li><li>O'zbekiston oltmish yilda <b>1,6 daraja</b> isigan: dunyodan ancha tez.</li></ul>
  <p>«1,4 daraja nima bo'pti?» Tanangizni o'ylang: 36,6 dan 38 ga. O'rtacha ozgina surilsa, <b>chekkasi</b> ko'p o'zgaradi: jazirama kunlar bir necha barobar ko'payadi.</p>
  <p>Tajribada kelajak dastagi sizning qo'lingizda.</p>`},
 {lbl:KI, h:"Bizga nima, bizdan nima?", html:`
  <p>Bizga: yozi uzoqroq, muzligi kamroq, suvi tig'izroq, changi ko'proq. Bizdan esa ikki ish:</p>
  <p><b>Moslashish:</b> tomchilatib sug'orish, erta pishar va chidamli nav, soyali ko'cha, tomni oq qilish, ishni tong va oqshomga surish.</p>
  <p><b>Kamaytirish.</b> Uydagi eng katta oluvchi — <b>isitish</b>. Deraza tirqishi, tom va eshikni berkitish yoqilg'ini uchdan birgacha kamaytirishi mumkin. Keyin mashina, keyin tashlab yuborilgan <b>ovqat</b>: dunyodagi oziqning uchdan biriga yaqini yeyilmay chirib, metan bo'ladi.</p>
  <p class="note"><b>Isitishda ehtiyot:</b> tirqishni yoping, lekin <b>mo'ri va shamollatgichni hech qachon yopmang</b>. Is gazi (CO) hidsiz va o'ldiradi. Bosh og'rib, ko'ngil aynisa, darhol tashqariga chiqing va 103, 104 ga qo'ng'iroq qiling. Is gazi datchigi qo'ying.</p>`},
 {lbl:CH, h:"Yog'adi, lekin o'smaydi", html:`
  <p>Payg'ambarimiz ﷺ aytganlar:</p>
  ${AR("لَيْسَتِ السَّنَةُ بِأَنْ لَا تُمْطَرُوا وَلَكِنِ السَّنَةُ أَنْ تُمْطَرُوا وَتُمْطَرُوا وَلَا تُنْبِتُ الْأَرْضُ شَيْئًا")}
  <p><b>Ma'nosi:</b> Qahatchilik yomg'ir yog'masligi emas. Qahatchilik — yomg'ir yog'ib, yana yog'ib ham yerning hech narsa undirmasligidir. <span class="src">— Muslim, 2904</span></p>
  <p>Mufassir va shorihlar buni barakaning ketishi deb tushuntirgan. Bu iqlim haqidagi bashorat emas, unga aylantirmaylik. Lekin bir narsani o'rgatadi: ne'mat <b>miqdorda</b> emas.</p>
  <p>Ilm qancha isishini hisoblaydi. «Kim kamaytirishi kerak: boy mamlakatmi yoki yangi rivojlanayotganimi, bugungi avlodmi yoki ertangimi?» degani esa termometrning emas, <b>adolatning</b> savoli.</p>`},
 {lbl:D, h:"Shubhalarni halol tekshiramiz", deep:true, html:`
  <p><b>«Iqlim ilgari ham o'zgargan».</b> To'g'ri. Lekin avval bunga minglab yil ketgan, hozir <b>bir asr</b>.</p>
  <p><b>«Bu Quyoshdan».</b> Yo'ldoshlar 1978-yildan o'lchaydi: Quyosh kuchaymagan. Qizig'i, atmosferaning <b>yuqori qavati soviyapti</b>. Quyoshdan bo'lsa, u ham isirdi. Ko'rpadan bo'lsa, aynan shunday bo'ladi.</p>
  <p><b>«Vulqonlar ko'proq chiqaradi».</b> Yo'q: odam ulardan <b>o'nlab marta</b> ko'p.</p>
  <p><b>«Yigirma yildan keyin dunyo tugaydi».</b> Bu ham <b>noto'g'ri</b>. Olimlar bunday demaydi. Har o'ndan bir daraja ahamiyatli: «kech qoldik» degan chiziq yo'q, «qancha erta, shuncha yaxshi» bor.</p>
  <p>Noaniq narsalar ham bor: bulutlar qanday o'zgaradi, muz qancha tez eriydi, bizda yomg'ir ko'payadimi. Halol olim ishonch darajasini ham aytadi.</p>
  <p>Umidli raqam: quyosh panelining narxi o'n besh yilda taxminan <b>o'n baravar</b> tushdi. Ozonni odamzod kelishib tuzata boshlagan. Demak, bo'ladi.</p>`},
 {lbl:X, h:"Umid uzilgandan keyin", html:`
  ${AR("وَهُوَ الَّذِي يُنَزِّلُ الْغَيْثَ مِن بَعْدِ مَا قَنَطُوا وَيَنشُرُ رَحْمَتَهُ ۚ وَهُوَ الْوَلِيُّ الْحَمِيدُ")}
  <p><b>Ma'nosi:</b> U (odamlar) umidini uzganidan keyin yomg'ir tushiradigan va rahmatini yoyadigan Zotdir. U homiy va maqtovga loyiqdir. <span class="src">— Sho'ro, 28</span></p>
  ${NM(27)}
  <p>Umid — qo'l qovushtirib o'tirish emas. Kiling bir kishi edi, bitta asbob bilan 47 yil o'lchadi va dunyo <b>ko'zini ochdi</b>.</p>
  <p>Bo'lim tugadi. Bugun uyingizda bitta tirqishni yoping, bitta non bo'lagini isrofdan saqlang. Kichik, lekin <b>sizniki</b>.</p>`}
 ],
 quiz:[
  {q:"Kiling chizig'i nega har yili to'lqinlanadi?", o:["Asbob buzuq","O'simliklar yozda CO₂ yutib, qishda qaytaradi","Oy tortadi","Kemalar"], a:1},
  {q:"Isish Quyoshdan emasligini nima ko'rsatadi?", o:["Atmosferaning yuqori qavati soviyapti","Kechasi qorong'i","Oy bor","Yomg'ir yog'adi"], a:0},
  {q:"Uy tirqishini berkitganda nimani yopmaslik kerak?", o:["Mo'ri va shamollatgichni","Derazani","Eshikni","Tomni"], a:0},
  {q:"Muslim 2904 da qahatchilik nima deyilgan?", o:["Yomg'ir yog'masligi","Yomg'ir yog'ib ham yer hech narsa undirmasligi","Qor ko'pligi","Shamol"], a:1},
  {q:"«Kech qoldik, foydasi yo'q» degan gap?", o:["To'g'ri","Noto'g'ri: har o'ndan bir daraja ahamiyatli","Isbotlangan","Faqat bizga tegishli"], a:1}],
 think:"Nevarangiz «o'shanda siz nima qilgandingiz?» desa, nima deysiz?"
};
E[27]={ sim:{after:1,id:'gFuture'}, share:{quote:"Umid — qo'l qovushtirib o'tirish emas.", ar:"يُنَزِّلُ الْغَيْثَ مِن بَعْدِ مَا قَنَطُوا", mean:"«Umidlarini uzganlaridan keyin yomg'ir tushiradi» — Sho'ro, 28"} };

Object.assign(GEO.KEY,{
 22:"Shamol — baland bosimdan past bosimga yugurgan havo; Yer aylanishi uni buradi, u esa issiqlik va namni tashiydi.",
 23:"Nam havo ko'tarilib soviydi va chang atrofida tomchiga aylanadi: shu bulut; millionta tomchi birlashsa, yomg'ir.",
 24:"Gumburlashni eshitsangiz, chaqmoq sizga ham yetadi: butun bino yoki yopiq mashinaga kirib, 30 daqiqa kuting.",
 25:"Iqlimni kenglik, okeandan uzoqlik, balandlik va tog'-shamol belgilaydi; odamning qadrini esa emas.",
 26:"Bashorat — mavjud belgidan chiqarilgan ehtimol; ikki haftadan narisini hech kim aniq aytolmaydi.",
 27:"Yer odam yoqqan yoqilg'i tufayli tez isiyapti; har o'ndan bir daraja ahamiyatli va ish hali kech emas."
});
GEO.SECSUM[3]="To'rtinchi bo'limda boshimiz ustidagi okeanni o'qidik. Seyiston tegirmonidan shamolning foydasini, dorixonachi Xovarddan tepaga qarashni o'rgandik. Chaqmoqdan qanday saqlanishni va gumburlashning tasbehini bildik. Bir tog'da butun dunyo iqlimini ko'rib, uyimizga soya izladik. Bashorat g'aybni bilish emasligini, bitta yaproq esa hisobda ekanini angladik. Isiyotgan yer oldida vahima emas, ish tanladik. Rahmon, Muhyi, Qaviy, Latif, Allomul-g'uyub va Valiy, Hamid ismlari bilan tafakkur qildik. Endi yerning liboslariga qaraymiz.";

Object.assign(GEO.PLUS,{
 22:{qiyos:`<p>Puflangan sharning og'zini qo'yib yuboring: havo ichkaridan, bosim baland joydan tashqariga otiladi. Shamol ham shu.</p><p><b>Qiyos qayerda tugaydi:</b> shar bir soniyada bo'shaydi. Quyosh esa har kuni yangidan isitadi va farq hech qachon tugamaydi.</p>`,
  masala:[
   {q:"Shamol 10 m/s. Soatiga necha kilometr?", a:"10 × 3,6 = 36 km."},
   {q:"Shamol 2 marta kuchaysa, turbina quvvati necha marta oshadi?", a:"2³ = 8 marta."},
   {q:"Stol yuzi 1 m². Ustidagi havo og'irligi (1 kg har cm² ga)?", a:"10 000 kg = 10 tonna. Ostidan ham shuncha bosgani uchun sinmaydi."}]},
 23:{qiyos:`<p>Muzdek suvli stakanning tashqarisi terlaydi: suv stakandan emas, <b>havodan</b> chiqdi. Bulut ham osmondagi terlagan stakan.</p><p><b>Qiyos qayerda tugaydi:</b> stakanda tomchi oynaga yopishadi. Osmonda oyna yo'q, o'rnini chang zarrasi bosadi.</p>`,
  masala:[
   {q:"Havo 30°, bulut boshlanadigan harorat 18°. Har 100 m da 1° sovisa, bulut tagi?", a:"≈ 1200 metr (aniqrog'i ≈ 1500, chunki shudring nuqtasi ham tushadi)."},
   {q:"1 gektarga 10 mm yomg'ir. Necha tonna suv?", a:"10 000 m² × 0,01 m = 100 m³ = 100 tonna."},
   {q:"100 m² tomdan 10 mm yomg'irda qancha suv yig'iladi?", a:"1000 litr!"}]},
 24:{qiyos:`<p>Qorong'ida jun kiyimni yeching: mayda uchqun va chirs-chirs. Chaqmoq shuning million baravar kattasi.</p><p><b>Qiyos qayerda tugaydi:</b> kiyim uchquni zararsiz. Chaqmoqda esa yuz millionlab volt bor.</p>`,
  masala:[
   {q:"Chaqmoqdan 12 soniya keyin gumburladi. Masofa?", a:"12 ÷ 3 = 4 km. Allaqachon xavfli masofa."},
   {q:"Birinchi oraliq 15 s, keyingisi 9 s. Bo'ron qayoqqa ketyapti?", a:"5 km dan 3 km ga: sizga yaqinlashyapti."},
   {q:"Dovul soatiga 20 km yuradi, 480 km narida. Necha soat bor?", a:"24 soat. Shuning uchun ogohlantirish jon saqlaydi."}]},
 25:{qiyos:`<p>Qozondagi suv bilan bo'sh qozon: olovga qo'ysangiz, bo'shi tez qiziydi, tez soviydi. Okean — suvli qozon, qit'aning o'rtasi — bo'shi.</p><p><b>Qiyos qayerda tugaydi:</b> qozon joyidan jilmaydi. Okean esa isigan suvini oqim qilib uzoqqa yuboradi.</p>`,
  masala:[
   {q:"Toshkentda (450 m) 35°. Chimyonda (1600 m) taxminan?", a:"1,15 km × 6,5 ≈ 7,5°. Demak, ≈ 27°."},
   {q:"Yanvar o'rtachasi 2°, iyul 28°. Farqi?", a:"26°: kontinental iqlim. Singapurda bu farq 2° cha."},
   {q:"Asfalt 60°, soyadagi yer 32°. Farqi?", a:"28°: bitta daraxt ostida."}]},
 26:{qiyos:`<p>Ikki to'pni tog' cho'qqisidan bir joydan qo'yib yuboring. Bir santimetr farq bittasini Toshkentga, ikkinchisini Farg'onaga dumalatishi mumkin.</p><p><b>Qiyos qayerda tugaydi:</b> to'p pastda to'xtaydi. Ob-havo hech qachon to'xtamaydi, farq o'saveradi.</p>`,
  masala:[
   {q:"Xato har 2 kunda ikki baravar o'ssa, 14 kunda necha baravar?", a:"2⁷ = 128 baravar."},
   {q:"100 kun «30% yomg'ir» deyildi, 31 kuni yog'di. Bashorat yaxshimi?", a:"Ha, a'lo: 30 ga juda yaqin."},
   {q:"Richardson 6 soatlik ob-havoni 6 haftada hisobladi. Ob-havodan necha marta sekin?", a:"42 kun × 4 = 168 marta."}]},
 27:{qiyos:`<p>Jo'mragi ochiq vanna. Jo'mrakni sal burash suv <b>pasayadi</b> degani emas, faqat sekinroq ko'tariladi. CO₂ ham shunday: kamaytirish yetmaydi, oxirida <b>yopish</b> kerak.</p><p><b>Qiyos qayerda tugaydi:</b> vannaning tiqini bor. Okean va o'rmon CO₂ ni so'radi, lekin juda sekin va hammasini emas.</p>`,
  masala:[
   {q:"CO₂ 278 dan 426,8 ga chiqdi. Necha foiz?", a:"148,8 ÷ 278 ≈ 53–54%."},
   {q:"Oila kuniga 200 g non tashlaydi. Bir yilda?", a:"73 kg: uch yuzga yaqin non."},
   {q:"Yiliga 100 birlik chiqim har yili 7% kamaysa, 10 yildan keyin?", a:"100 × 0,93¹⁰ ≈ 48: yarmi."}]}
});
Object.assign(BIB,{
  masudiy:"Mas'udiy, «Muruj az-zahab», X asr: Seyiston shamol tegirmonlari.",
  wmoAtm:"JMT (WMO), umumiy meteorologiya qo'llanmalari va Xalqaro bulutlar atlasi, 2017.",
  howardL:"L. Howard, bulutlarning nomlanishi haqida, 1803.",
  seeding:"WMO, ob-havoga sun'iy ta'sir haqidagi baholash, 2018.",
  rixman:"G. V. Rixmanning halokati haqida, Peterburg Fanlar akademiyasi, 1753.",
  nwsL:"NWS va CDC, chaqmoqdan saqlanish qoidalari.",
  bhola:"Bangladesh siklonga tayyorgarlik dasturi va 1970-yil Bxola sikloni haqida, WMO.",
  gumboldt:"A. Humboldt, «Kosmos» va Chimboraso qaydlari, 1802–1807; A. Wulf, «The Invention of Nature», 2015.",
  koppen:"W. Köppen, iqlim mintaqalari, 1884; Beck va boshqalar, yangilangan xarita, 2018.",
  xaldunIq:"Ibn Xaldun, «Muqaddima», iqlimlar haqidagi boblar, 1377 (bugungi fan bilan taqqoslab).",
  cdcHeat:"CDC, issiq urishi: belgilar va birinchi yordam.",
  richardson:"L. F. Richardson, «Weather Prediction by Numerical Process», 1922.",
  lorenz:"E. Lorenz, «Deterministic Nonperiodic Flow», 1963.",
  ecmwf:"ECMWF, bashorat aniqligi va AIFS sun'iy intellekt tizimi, 2025.",
  keeling:"C. D. Keeling, Mauna-Loa o'lchovlari, 1958–2005; Scripps instituti.",
  wmo26:"WMO, «State of the Climate Update», 2026-yil noyabr: harorat va CO₂ ma'lumotlari.",
  unepUz:"UNEP, O'zbekiston atrof-muhit o'zgarishlari atlasi, 2025.",
  ipccAR:"IPCC, oltinchi baholash hisoboti, 2021–2023."
});
GEO.BIBKEYS.push('masudiy','wmoAtm','howardL','seeding','rixman','nwsL','bhola','gumboldt','koppen','xaldunIq','cdcHeat','richardson','lorenz','ecmwf','keeling','wmo26','unepUz','ipccAR');
Object.assign(GEO.SOURCES,{
 22:[["quran","A'rof, 57"],["hadisuz","Termiziy, 2252-hadis"],["masudiy"],["wmoAtm"]],
 23:[["quran","Nur, 43; Rum, 50"],["muslim","898-hadis"],["bukhari","1032-hadis"],["howardL"],["wmoAtm"],["seeding"]],
 24:[["quran","Ra'd, 12–13"],["muslim","899-hadis"],["rixman"],["nwsL"],["bhola"]],
 25:[["quran","Quraysh, 1–4; Nahl, 81"],["ibnkasir"],["gumboldt"],["koppen"],["xaldunIq"],["cdcHeat"]],
 26:[["quran","Luqmon, 34; An'om, 59"],["bukhari","1038-hadis"],["richardson"],["lorenz"],["ecmwf"]],
 27:[["quran","Sho'ro, 28"],["muslim","2904-hadis"],["keeling"],["wmo26"],["unepUz"],["ipccAR"]]
});
GEO.GLOSS.push(
 ["Bosim (atmosfera)","Ustimizdagi havoning og'irligi; farqi shamolni yurgizadi. (Geografiya, 22)"],
 ["Dovul (tayfun, siklon)","Iliq okean ustida kuch oladigan, markazi tinch ulkan girdob. (Geografiya, 24)"],
 ["Iqlim","Joyning ko'p yillik (odatda 30 yil) o'rtacha ob-havosi. (Geografiya, 25)"],
 ["Kontinental iqlim","Okeandan uzoqda, yozi issiq, qishi sovuq iqlim. (Geografiya, 25)"],
 ["Musson","Yoz va qishda yo'nalishini almashtiradigan mavsumiy shamol. (Geografiya, 22)"],
 ["Petrikor","Quruq yerga yomg'ir tekkanda chiqadigan hid. (Geografiya, 23)"],
 ["Shudring nuqtasi","Havodagi bug' tomchiga aylana boshlaydigan harorat. (Geografiya, 23)"],
 ["Yashin qaytargich","Chaqmoqni bino yonidan yerga o'tkazadigan, yerga ulangan temir tayoq. (Geografiya, 24)"]
);
})();
