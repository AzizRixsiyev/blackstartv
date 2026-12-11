// 2–6-darslar — uzluksiz hikoya uslubida (test va "O'ylab ko'r" avvalgidek qoladi)
function reparts(n, parts, ex){ LESSONS[n] = Object.assign({}, LESSONS[n], {parts}); Object.assign(EXTRAS[n], ex); }

// ---------------- 2-dars ----------------
reparts(2, [
 {lbl:"Boshlanishi", h:"Bir siqim tuz", html:`
   <p>Onangiz xamir qorayotganini ko'rganmisiz? Un, suv, tuz, xamirturush — hammasi ko'z bilan chamalab solinganga o'xshaydi. Lekin bir siqim tuz kam bo'lsa, non bemaza chiqadi, bir siqim ko'p bo'lsa, uni yeb bo'lmaydi. Yaxshi nonning siri bitta so'zda: <b>o'lchov</b>.</p>
   <p>Fizika ham shu so'zdan boshlanadi. O'tgan darsda koinotni o'qiladigan kitobga o'xshatgan edik. Bu kitobning tili — o'lchov va son. Shuning uchun avval o'lchashning o'zi nima ekanini bilib olamiz, keyin esa koinotdagi o'lchovlarga qaraymiz.</p>`},
 {lbl:"Fizika", h:"O'lchash nima?", html:`
   <p>O'lchash — bir narsani oldindan kelishib olingan boshqa narsa bilan solishtirish. «Stol ikki metr» deganimizda, stolning uzunligi «metr» deb atalgan namunadan ikki marta uzun ekanini aytamiz. Shuning uchun har bir o'lchovda ikki narsa bo'ladi: <b>son</b> va <b>birlik</b>. «Besh» deyishning o'zi hech narsani anglatmaydi: besh metrmi, besh kilogrammmi, besh soniyami?</p>
   <p>Ilgari har bir yurtning o'z o'lchovi bo'lgan: qarich, gaz, botmon. Savdo va ilm rivojlangani sari bu chalkashlik tug'dirgan. Hozir butun dunyo olimlari yettita asosiy birlik ustida kelishib olgan:</p>
   <table class="tbl"><tr><th>Kattalik</th><th>Birlik</th><th>Belgi</th></tr>
    <tr><td>Uzunlik</td><td>metr</td><td>m</td></tr><tr><td>Massa</td><td>kilogramm</td><td>kg</td></tr>
    <tr><td>Vaqt</td><td>sekund</td><td>s</td></tr><tr><td>Elektr toki</td><td>amper</td><td>A</td></tr>
    <tr><td>Harorat</td><td>kelvin</td><td>K</td></tr><tr><td>Modda miqdori</td><td>mol</td><td>mol</td></tr>
    <tr><td>Yorug'lik kuchi</td><td>kandela</td><td>cd</td></tr></table>
   <p>Qolgan hamma birliklar — tezlik, kuch, energiya — shu yettitasidan yasaladi. Shu oddiy asboblar bilan inson atomdan galaktikagacha bo'lgan masofalarni o'lchay oldi. Atom metrning o'n milliarddan biricha keladi, galaktikamiz esa yuz ming yorug'lik yiliga cho'zilgan. Orada yigirmadan ortiq nol farq bor, lekin o'lchov tili ikkalasiga ham yetadi.</p>`},
 {lbl:"Fizika", h:"O'lchov o'zgarsa nima bo'ladi?", html:`
   <p>Endi o'lchash asbobini qo'yib, o'lchangan narsalarning o'ziga qaraylik. Olimlar Yerni o'lchab, qiziq narsani ko'rishdi: undagi deyarli har bir son hayot uchun «xamirdagi tuz» kabi.</p>
   <p>Yer Quyoshdan o'rtacha 150 million kilometr uzoqda. Shu masofada suv suyuq holda turadi. Qo'shnimiz Venera Quyoshga yaqinroq va qalin atmosferasi issiqni ushlab qoladi: uning sirti 460 darajagacha qiziydi. Mars esa uzoqroq, u yerda o'rtacha 60 daraja sovuq. Havodagi kislorod 21 foiz atrofida: ancha kam bo'lsa nafas yetmaydi, ancha ko'p bo'lsa, yong'inlar juda oson tarqaladi.</p>
   <p>Bu sonlar o'zgarsa nima bo'lishini quyidagi tajribada ko'ring. Unda birgina o'lchovni — Quyoshning tortish kuchini o'zgartirasiz.</p>`},
 {lbl:"Fizikaning chegarasi", h:"Sonlarni kim tanlagan?", html:`
   <p>Tajribada kuchni bir oz o'zgartirganingizda Yer yo Quyoshga yaqinlashib kuydi, yo uzoqlashib muzladi. Haqiqiy koinotda esa bu son milliardlab yillardan beri joyidan qimirlamagan.</p>
   <p>Fizika bunday sonlarni juda aniq <b>o'lchaydi</b>. Lekin u bitta savolga javob bera olmaydi: nega aynan shu son? Tortishish nega shuncha, yorug'lik tezligi nega shuncha? Olimlar ularni «doimiylar» deb ataydi va formulaga tayyor holda qo'yadi. Ularni hech kim hisoblab chiqarmagan, inson ularni faqat topib olgan.</p>
   <p>Nonga qaytaylik. Tuzning o'lchovi to'g'ri chiqqan bo'lsa, demak uni natijani oldindan bilgan, miqdorni tanlagan va qo'li bilan solgan kimdir bor. O'lchov o'z-o'zidan bo'lmaydi: u ilm, tanlov va qudratni talab qiladi. Bir dona non uchun shunday bo'lsa, butun koinot uchun-chi? Qur'on buni bitta qisqa oyat bilan aytgan:</p>
   <p class="ar">إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ</p>
   <p><b>Ma'nosi (qisqacha):</b> Albatta, Biz har bir narsani o'lchov bilan yaratdik. <span class="src">— Qamar, 49</span></p>
   <p>Oyatdagi «qadar» so'zi aynan o'lchov, miqdor degani. Boshqa bir oyatda «Uning huzurida har bir narsa miqdor bilandir» deyiladi (Ra'd, 8). E'tibor bering: «miqdor» so'zini biz hozir ham fizikada ishlatamiz. Demak, fizik har safar biror narsani o'lchaganida, aslida unga qo'yilgan qadarni o'qiydi.</p>`},
 {lbl:"Chuqurroq", h:"Fizik doimiylar va «Hikmat tarozisi»", deep:true, html:`
   <p>Koinotning eng asosiy sonlaridan to'rttasi:</p>
   <table class="tbl"><tr><th>Doimiy</th><th>Qiymati</th></tr>
    <tr><td>Yorug'lik tezligi, c</td><td>299 792 458 m/s</td></tr>
    <tr><td>Tortishish doimiysi, G</td><td>6,674 × 10⁻¹¹ N·m²/kg²</td></tr>
    <tr><td>Elektron zaryadi, e</td><td>1,602 × 10⁻¹⁹ C</td></tr>
    <tr><td>Plank doimiysi, h</td><td>6,626 × 10⁻³⁴ J·s</td></tr></table>
   <p>Bu sonlar shunchalik barqarorki, 2019-yildan boshlab olimlar o'lchov birliklarining o'zini ular orqali belgilaydigan bo'ldi. Masalan, kilogramm ilgari Parijda saqlanadigan metall namuna bilan aniqlangan, endi esa Plank doimiysi orqali aniqlanadi. Boshqacha aytganda, inson o'z tarozisini koinotga qo'yilgan o'lchovga moslab oldi.</p>
   <p>O'lchov ilmida vatandoshlarimizning hissasi katta. Beruniy metall va qimmatbaho toshlarning zichligini o'lchagan, natijalari hozirgi qiymatlarga juda yaqin. Uning ishini davom ettirgan Al-Xoziniy 1121-yilda «Kitob mizon al-hikma», ya'ni «Hikmat tarozisi kitobi»ni yozgan va unda o'ta aniq tarozilarni tasvirlagan.</p>`},
 {lbl:"Xulosa", h:"O'lchov Egasi", html:`
   <p>Bu darsda ikki narsani o'rgandik. Birinchisi — o'lchash: son, birlik va yettita asosiy kattalik. Ikkinchisi — o'lchangan narsalarning o'zi: atomdan galaktikagacha hammasi aniq miqdor bilan turibdi va bu miqdorlarni inson qo'ymagan.</p>
   <p>Har narsani aniq o'lchov bilan yaratgan va shu o'lchovda tutib turgan Zotning ismi:</p>
   <div class="name"><div class="arn">المُقْتَدِرُ</div><div class="uzn">Al-Muqtadir</div><div class="mn">Har narsaga to'liq qodir, o'lchov Egasi</div></div>
   <p>Bu ism «qadr» o'zagidan, ya'ni oyatdagi «qadar» bilan bir ildizdan. U O'zi ishini puxta va o'lchov bilan qilgani kabi, bizdan ham shuni kutadi. Payg'ambarimiz sollallohu alayhi vasallam: «Albatta, Alloh har bir narsada ehsonni — ishni chiroyli va puxta qilishni yozdi», deganlar (Muslim, 1955).</p>
   <p>Bugun biror ish qilayotganingizda — ovqat pishirasizmi, mijozga tovar tortasizmi — o'lchovni to'g'ri qiling va shu oyatni eslang.</p>`}
], {figs:{1:{svg:'scale',cap:"Atomdan galaktikagacha — hammasi aniq o'lchov bilan"}, 2:{svg:'zone',cap:"Yer Quyoshdan aynan suv suyuq holda qoladigan masofada joylashgan"}}, sim:{after:2,id:'orbit'}});

// ---------------- 3-dars ----------------
reparts(3, [
 {lbl:"Boshlanishi", h:"Qimirlamay o'tiribsizmi?", html:`
   <p>Hozir bu darsni o'qiyotib, bir joyda tinch o'tiribsiz. Hech bo'lmaganda shunday tuyuladi.</p>
   <p>Aslida esa Yer o'z o'qi atrofida aylanmoqda va Toshkent bilan birga siz ham soatiga ming kilometrdan ortiq tezlikda sharqqa qarab ketyapsiz. Bundan tashqari, Yer sizni Quyosh atrofida sekundiga 30 kilometr tezlikda olib yuribdi. Bu miltiq o'qidan o'ttiz barobar tez.</p>
   <p>Unda siz tinch o'tiribsizmi yoki uchib ketyapsizmi? Fizikaning javobi qiziq: ikkalasi ham to'g'ri. Buni tushunish uchun harakatning o'zi nima ekanini aniqlab olamiz.</p>`},
 {lbl:"Fizika", h:"Harakat doim «nimagadir nisbatan»", html:`
   <p>Harakat — jismning vaqt o'tishi bilan joyini o'zgartirishi. Lekin «joyi o'zgardi» deyish uchun nimaga nisbatan o'zgarganini aytish kerak. Avtobusda o'tirgan yo'lovchi yonidagi odamga nisbatan qimirlamayapti. Bekatda turgan kishiga nisbatan esa u soatiga oltmish kilometr tezlikda ketyapti. Buni <b>harakatning nisbiyligi</b> deyiladi. Siz ham stulingizga nisbatan tinch turibsiz, Quyoshga nisbatan esa uchyapsiz.</p>
   <p>Harakatning tez yoki sekinligini <b>tezlik</b> ko'rsatadi: bu vaqt birligida bosib o'tilgan yo'l. U sekundiga metr (m/s) yoki soatiga kilometr (km/soat) bilan o'lchanadi.</p>
   <table class="tbl"><tr><th>Nima</th><th>Tezligi</th></tr>
    <tr><td>Piyoda odam</td><td>≈ 5 km/soat</td></tr><tr><td>Yo'lovchi samolyoti</td><td>≈ 900 km/soat</td></tr>
    <tr><td>Havodagi tovush</td><td>343 m/s</td></tr><tr><td>Toshkentning Yer o'qi atrofida aylanishi</td><td>≈ 350 m/s</td></tr>
    <tr><td>Yerning Quyosh atrofida harakati</td><td>30 km/s</td></tr><tr><td>Quyoshning Galaktika atrofida harakati</td><td>≈ 230 km/s</td></tr>
    <tr><td>Yorug'lik</td><td>300 000 km/s</td></tr></table>
   <p>Jadvalning pastki qatorlari bizga ham tegishli. Quyidagi hisoblagich shu darsni ochganingizdan beri koinotda qancha yo'l bosganingizni ko'rsatadi.</p>`},
 {lbl:"Fizika", h:"Nega buni sezmaymiz?", html:`
   <p>Hisoblagichdagi sonlar tez o'sadi, siz esa hech narsa sezmaysiz. Buning sababini to'rt yuz yil oldin Galiley tushuntirgan. U shunday misol keltirgan: sokin dengizda bir tekis suzayotgan kemaning ichki xonasidasiz. Derazalar yopiq. Xonada tomchi tomadi, kapalak uchadi, siz to'p otasiz — hammasi qirg'oqdagidek bo'ladi. Xona ichidagi hech qanday tajriba bilan kema yuryaptimi yoki turibdimi, ayta olmaysiz.</p>
   <p>Demak, tana <b>tezlikni</b> sezmaydi. U faqat tezlikning <b>o'zgarishini</b> sezadi: mashina keskin tormoz berganda yoki burilganda. Samolyot soatiga to'qqiz yuz kilometr tezlikda uchadi, lekin stakandagi choy to'kilmaydi, chunki u bir tekis uchadi.</p>
   <p>Yer ham shunday: u g'oyat tekis, silkinishsiz va tebranishsiz harakat qiladi. Shuning uchun sekundiga o'ttiz kilometr tezlikda uchayotgan bo'lsak ham, uyimiz beshikdek tinch.</p>`},
 {lbl:"Fizikaning chegarasi", h:"Shuncha harakat, birorta to'qnashuv yo'q", html:`
   <p>Endi manzaraga uzoqroqdan qaraylik. Oy Yer atrofida, Yer Quyosh atrofida, Quyosh Galaktika markazi atrofida aylanadi. Galaktikada yuz milliardlab yulduz bor va ularning har biri harakatda. Shunga qaramay, Quyosh har kuni o'z daqiqasida chiqadi, quyosh tutilishini esa yuzlab yil oldindan soniyasigacha hisoblab qo'yish mumkin.</p>
   <p>Katta chorrahada svetofor bir daqiqa o'chsa, tirbandlik boshlanadi. Harakat o'z-o'zidan tartib keltirmaydi, aksincha, uni buzishga moyil. Fizika osmon jismlarining yo'lini hisoblay oladi. Lekin bu hisob faqat ular hech qachon «qoidani buzmagani» uchungina ishlaydi. Qoidaga bunchalik sodiqlik qayerdan?</p>
   <p>Bunga javobni quyidagi oyatlarda o'qiymiz. Ularga diqqat qiling: har bir jumlasi bugun o'rganganimiz bilan bog'liq.</p>
   <p class="ar">وَالشَّمْسُ تَجْرِي لِمُسْتَقَرٍّ لَّهَا ۚ ذَٰلِكَ تَقْدِيرُ الْعَزِيزِ الْعَلِيمِ ﴿٣٨﴾ وَالْقَمَرَ قَدَّرْنَاهُ مَنَازِلَ حَتَّىٰ عَادَ كَالْعُرْجُونِ الْقَدِيمِ ﴿٣٩﴾ لَا الشَّمْسُ يَنبَغِي لَهَا أَن تُدْرِكَ الْقَمَرَ وَلَا اللَّيْلُ سَابِقُ النَّهَارِ ۚ وَكُلٌّ فِي فَلَكٍ يَسْبَحُونَ ﴿٤٠﴾</p>
   <p><b>Ma'nosi (qisqacha):</b> Quyosh o'z qarorgohi tomon oqib boradi. Bu — Aziz va Alim Zotning o'lchovidir. Oyga ham manzillar belgiladik, oxiri u eski xurmo shoxidek bo'lib qoladi. Quyosh Oyga yetib ololmaydi, kecha ham kunduzdan o'zib ketmaydi. Ularning har biri o'z falakida suzib yuradi. <span class="src">— Yosin, 38–40</span></p>
   <p>Oyatda harakat ham aytilgan («oqib boradi», «suzib yuradi»), tartib ham («yetib ololmaydi», «o'zib ketmaydi»), sababi ham: bu — Qudratli va Biluvchi Zotning o'lchovi. O'tgan darsdagi «qadar» so'zi shu yerda yana uchradi: «taqdir» ham o'sha ildizdan.</p>
   <p class="note">«O'z qarorgohi tomon» iborasini mufassirlar turlicha izohlagan. Oyat bu yerda biror kashfiyotning «bashorati» sifatida emas, harakatdagi tartibning ma'nosini tushunish uchun keltirildi.</p>`},
 {lbl:"Chuqurroq", h:"Tezlik formulasi va Yerning yillik yo'li", deep:true, html:`
   <p>Bir tekis harakatda tezlik bosib o'tilgan yo'lni vaqtga bo'lish bilan topiladi:</p>
   <div class="formula">v = s / t</div>
   <p>Masalan, Toshkentdan Samarqandgacha taxminan 300 kilometr. Mashina bu yo'lni 4 soatda bosib o'tsa, uning o'rtacha tezligi 300 ÷ 4 = 75 km/soat bo'ladi. Birliklarni almashtirish ham oson: 1 m/s 3,6 km/soatga teng.</p>
   <p>Shu formula bilan Yerning tezligini ham tekshirib ko'rish mumkin. Yer orbitasining radiusi 150 million kilometr, demak aylana uzunligi 2πr ≈ 940 million kilometr. Bir yilda taxminan 31,5 million soniya bor. Bo'lsak, sekundiga 30 kilometr chiqadi — jadvaldagi son.</p>
   <p>Osmon jismlarining harakatini hisoblashni bobolarimiz yaxshi bilgan. Ahmad al-Farg'oniyning IX asrda yozgan «Astronomiya asoslari» kitobi lotin tiliga tarjima qilinib, Yevropada asrlar davomida darslik bo'lgan. Beruniy esa Yerning o'z o'qi atrofida aylanishi masalasini ilmiy jihatdan muhokama qilgan.</p>`},
 {lbl:"Xulosa", h:"Bir lahza ham qarovsiz emas", html:`
   <p>Darsni savol bilan boshlagan edik: tinch o'tiribmizmi yoki uchyapmizmi? Endi bilamiz: stulga nisbatan tinchmiz, Quyoshga nisbatan uchyapmiz va buni sezmaymiz, chunki Yer bizni juda tekis olib yuribdi.</p>
   <p>Koinotda hech narsa bir lahza ham to'xtamaydi. Demak, uni boshqarish ham bir lahza to'xtamasligi kerak. Butun borliqni shunday har lahza tutib, boshqarib turuvchi Zotning ismi:</p>
   <div class="name"><div class="arn">القَيُّومُ</div><div class="uzn">Al-Qayyum</div><div class="mn">Hamma narsani tutib, boshqarib turuvchi</div></div>
   <p>Bu ism Qur'onning eng ulug' oyatida — Oyatul Kursida keladi:</p>
   <p class="ar">اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ</p>
   <p><b>Ma'nosi (qisqacha):</b> Alloh — Undan o'zga iloh yo'q. U Tirik va hamma narsani tutib turuvchi. Uni na mudroq, na uyqu tutadi. <span class="src">— Baqara, 255</span></p>
   <p>Bugungi dars bu oyatni yaqqolroq tushunishga yordam beradi: biz uxlaganimizda ham Yer yo'lidan adashmaydi, chunki uni yurgizayotgan Zotni uyqu tutmaydi. Payg'ambarimiz Ubay ibn Ka'bdan Qur'ondagi eng ulug' oyat qaysi ekanini so'raganlarida, u shu oyatni aytgan va tahsinga sazovor bo'lgan (Muslim, 810). Bugun uxlashdan oldin Oyatul Kursini o'qiganingizda, Yerning shu kecha bosib o'tadigan yo'lini bir eslang.</p>`}
], {figs:{1:{svg:'earth',cap:"Yer bir vaqtning o'zida o'z o'qi atrofida ham, Quyosh atrofida ham aylanadi"}}, sim:{after:1,id:'speed'}});

// ---------------- 4-dars ----------------
reparts(4, [
 {lbl:"Boshlanishi", h:"Avtobusdagi turtki", html:`
   <p>Avtobus keskin tormoz berdi. Tik turgan yo'lovchilar oldinga qarab silkinib ketdi. Avtobus joyidan birdan qo'zg'alganda esa hamma orqaga tashlanadi. Ularni hech kim itargani yo'q-ku.</p>
   <p>O'tgan darsda tana tezlikni emas, uning o'zgarishini sezishini aytgan edik. Bugun shu hodisaning ichiga kiramiz. Savol shunday: narsalarni harakatda nima ushlab turadi va ularni nima to'xtatadi?</p>`},
 {lbl:"Fizika", h:"Narsalar nega to'xtaydi?", html:`
   <p>Koptokni tepsangiz, u biroz dumalab to'xtaydi. Aravani itarishni bas qilsangiz, u ham to'xtaydi. Ming yillar davomida odamlar shundan xulosa chiqargan: harakat davom etishi uchun doim itarib turish kerak, itarmasang — to'xtaydi. Bu juda tabiiy ko'rinadi.</p>
   <p>Galiley bu fikrni tajribada tekshirdi. U sharchani qiya taxtadan dumalatib, taxta qancha silliq bo'lsa, sharcha shuncha uzoqqa borishini ko'rdi. Shundan u dadil xulosa qildi: sharchani to'xtatayotgan narsa uning «charchashi» emas, taxtaning ishqalanishi. Ishqalanish umuman bo'lmasa, sharcha to'xtamasdan ketaverardi.</p>
   <p>Nyuton buni birinchi qonun qilib yozdi: <b>jismga kuch ta'sir qilmasa, u tinch turgan bo'lsa tinch turaveradi, harakatda bo'lsa to'g'ri chiziq bo'ylab bir xil tezlikda ketaveradi.</b> Jismlarning bu xossasi <b>inersiya</b> deyiladi.</p>
   <p>Galileyning tajribasini quyida takrorlab ko'ring: shaybani asfaltda, muzda va ishqalanishsiz bo'shliqda turtib yuboring.</p>`},
 {lbl:"Fizika", h:"Inersiya kundalik hayotda", html:`
   <p>Oxirgi holatda shayba to'xtamadi. Bu xayoliy narsa emas. 1977-yilda uchirilgan «Voyajer-1» zondi dvigatelini allaqachon o'chirgan, lekin hozir ham sekundiga 17 kilometr tezlikda uchib bormoqda. Koinotda uni to'xtatadigan havo ham, yo'l ham yo'q.</p>
   <p>Avtobusdagi voqea ham endi tushunarli. Avtobus to'xtadi, lekin tanangiz to'xtamadi: u avvalgi tezligida oldinga ketaverdi. Xavfsizlik kamari aynan shu uchun kerak. Mashina to'siqqa urilib to'xtaganda, kamar taqmagan odam o'sha tezlikda oldinga uchadi.</p>
   <p>Inersiyaning o'lchovi — <b>massa</b>. Jism qancha og'ir bo'lsa, uni qo'zg'atish ham, to'xtatish ham shuncha qiyin. Bo'sh aravani bir qo'l bilan to'xtatasiz, yuk ortilgan mashinani esa tormozi ham darrov to'xtata olmaydi.</p>`},
 {lbl:"Fizikaning chegarasi", h:"Jism o'zini o'zi o'zgartira olmaydi", html:`
   <p>Birinchi qonunni boshqacha so'z bilan ham aytish mumkin: <b>hech bir jism o'z holatini o'zi o'zgartira olmaydi.</b> Tosh o'zi yurib ketmaydi. Uchib borayotgan koptok o'zi burilmaydi, o'zi tezlashmaydi. Har qanday o'zgarish uchun tashqaridan ta'sir kerak.</p>
   <p>Bu oddiy qoidadan chuqur savol tug'iladi. Atrofimiz esa to'xtovsiz o'zgarishdan iborat: urug' unadi, bulut yig'ilib yog'adi, bola ulg'ayadi. Bularning hammasi o'sha «o'zini o'zgartira olmaydigan» zarralardan tashkil topgan. Fizika har bir o'zgarishning yaqin sababini topadi: buni shamol itardi, shamolni issiqlik qo'zg'adi, issiqlikni Quyosh berdi. Lekin zanjirdagi har bir halqa ham o'zini o'zi qo'zg'ata olmaydi. Zanjirni qancha uzaytirmang, uni boshlagan va har lahza yurgizayotgan Zotga ehtiyoj yo'qolmaydi.</p>
   <p>Qur'on o'zgarishning haqiqiy manbaini shunday bildiradi:</p>
   <p class="ar">إِنَّمَا أَمْرُهُ إِذَا أَرَادَ شَيْئًا أَن يَقُولَ لَهُ كُن فَيَكُونُ</p>
   <p><b>Ma'nosi (qisqacha):</b> U biror narsani iroda qilsa, Uning ishi unga «Bo'l!» deyishdir, u darhol bo'ladi. <span class="src">— Yosin, 82</span></p>
   <p>Modda itoat qiladi, lekin buyurmaydi. Inersiya qonuni aslida moddaning shu ojizligini fizika tilida aytadi.</p>`},
 {lbl:"Chuqurroq", h:"Ibn Sinoning «mayl»i", deep:true, html:`
   <p>Inersiya g'oyasiga Galileydan olti asr oldin Ibn Sino juda yaqin kelgan. U «Kitob ash-Shifo»da otilgan jismga otuvchi «mayl» beradi, deb yozgan. Uning fikricha, bu maylni faqat tashqi to'siq, masalan havo qarshiligi so'ndiradi. To'siq bo'lmagan bo'shliqda esa jism to'xtamasdan harakat qilaverardi. Bu — birinchi qonunning deyarli o'zi.</p>
   <p>Keyinchalik fiziklar inersiyani aniq o'lchashni o'rgandi. Jismning «harakat miqdori» <b>impuls</b> deyiladi va massa bilan tezlikning ko'paytmasiga teng:</p>
   <div class="formula">p = m · v</div>
   <p>Kuch ta'sir qilmasa, impuls o'zgarmaydi. Tezligi bir xil bo'lgan yuk mashinasi yengil mashinadan xavfliroq ekani ham shundan: massasi katta, demak impulsi ham katta.</p>`},
 {lbl:"Xulosa", h:"Bitta qonunda ko'p hikmat", html:`
   <p>Avtobusdagi turtkidan boshlab, katta bir qoidaga yetib keldik: jism o'z holatini saqlaydi va uni o'zi o'zgartira olmaydi.</p>
   <p>Endi bu qoida bo'lmaganida nima bo'lishini o'ylab ko'ring. Yer Quyosh atrofida yoqilg'isiz aylanadi, chunki unga bir marta berilgan harakat saqlanib turadi. Inersiya bo'lmaganida, uni har lahza itarib turish kerak bo'lardi. Shu bitta qoida tufayli sayyoralar orbitada barqaror, otilgan tosh mo'ljalga boradi, velosiped g'ildiragi aylanib turadi. Bir ishdan shuncha foyda chiqarish — hikmat belgisi.</p>
   <div class="name"><div class="arn">الحَكِيمُ</div><div class="uzn">Al-Hakim</div><div class="mn">Hikmat egasi</div></div>
   <p>Al-Hakim — har bir ishni o'z o'rnida, ko'p maqsadni ko'zlab qiluvchi Zot. Uning qonunlarida isrof ham, bekorchilik ham yo'q.</p>
   <p>Bu darsdan amaliy saboq ham bor. Inersiya qonuni hech kimga istisno qilmaydi: mashinada kamar taqmagan odam uchun ham ishlaydi. Allohning koinotga qo'ygan tartibini bilish va unga rioya qilish — sababga yopishish, bu esa tavakkulning bir qismi. Bugun mashinaga o'tirganingizda kamarni taqing.</p>`}
], {sim:{after:1,id:'puck'}});
SOURCES[4] = [["quran","Yosin, 82"],["newton","birinchi qonun"],["galiley"],["ibnsino"],["voyager"]];
EXTRAS[4].share = {quote:"Hech bir jism o'z holatini o'zi o'zgartira olmaydi. Modda itoat qiladi, lekin buyurmaydi.",
  ar:"إِنَّمَا أَمْرُهُ إِذَا أَرَادَ شَيْئًا أَن يَقُولَ لَهُ كُن فَيَكُونُ", mean:"U biror narsani iroda qilsa, unga «Bo'l!» deydi, u darhol bo'ladi. — Yosin, 82"};
LESSONS[4].quiz[4] = {q:"Nyutonning birinchi qonunini qaysi gap to'g'ri ifodalaydi?", o:["Jism o'z holatini o'zi o'zgartira olmaydi, buning uchun tashqi ta'sir kerak","Har qanday jism oxiri o'zi to'xtaydi","Og'ir jism tezroq tushadi","Kuch bo'lmasa, harakat ham bo'lmaydi"], a:0};

// ---------------- 5-dars ----------------
reparts(5, [
 {lbl:"Boshlanishi", h:"Bo'sh arava va to'la arava", html:`
   <p>Bozorda bo'sh aravani bir qo'l bilan itarib yuborasiz. Unga besh qop kartoshka ortilsa, ikki qo'llab zo'rg'a qo'zg'atasiz, to'xtatish ham oson bo'lmaydi.</p>
   <p>O'tgan darsda jism o'z holatini o'zi o'zgartira olmasligini, buning uchun tashqi ta'sir kerakligini o'rgandik. Bugun o'sha ta'sirning o'zini — <b>kuchni</b> o'rganamiz: u qanday o'lchanadi va jismni qanchalik o'zgartiradi?</p>`},
 {lbl:"Fizika", h:"Kuch, massa va tezlanish", html:`
   <p>Fizikada <b>kuch</b> — jismning harakatini o'zgartiradigan ta'sir. U jismni joyidan qo'zg'atadi, tezlatadi, sekinlatadi yoki yo'lidan buradi. Kuch <b>nyuton</b> (N) bilan o'lchanadi. Bir nyuton qancha ekanini his qilish uchun kaftingizga yuz grammlik olma qo'ying: uning og'irligi taxminan bir nyuton.</p>
   <p>Kuch ta'sirida tezlik o'zgaradi. Tezlikning qanchalik tez o'zgarishi <b>tezlanish</b> deyiladi. Aravaga qaytsak, ikki narsani payqaymiz. Qattiqroq itarsangiz, arava tezroq tezlashadi. Arava og'irroq bo'lsa, o'sha kuch bilan sekinroq tezlashadi. Nyuton shu ikki kuzatuvni bitta qisqa formulaga jamlagan va bu uning ikkinchi qonuni:</p>
   <div class="formula">F = m · a</div>
   <p>Kuch massa bilan tezlanishning ko'paytmasiga teng. Boshqacha yozsak, a = F / m: tezlanish kuchga to'g'ri, massaga teskari bog'liq.</p>
   <p>Quyidagi tajribada buni o'zingiz tekshiring: bo'sh va to'la aravani har xil kuch bilan itarib, tezlanishni solishtiring.</p>`},
 {lbl:"Fizika", h:"Koinotdagi to'rtta kuch", html:`
   <p>Tajribada kuchni siz berdingiz. Tabiatda esa kuchlar juda xilma-xil ko'rinadi: shamol yelkanni itaradi, magnit mixni tortadi, prujina siqiladi, mushak yuk ko'taradi. Fiziklar bularning hammasini sinchiklab o'rganib, hayratlanarli xulosaga kelishdi: butun koinotdagi kuchlar atigi <b>to'rtta</b> asosiy kuchga borib taqaladi.</p>
   <p>Birinchisi — tortishish: u sayyora va yulduzlarni yo'lida tutadi. Ikkinchisi — elektromagnit kuch: atomlarni bir-biriga bog'laydi. Qo'lingiz stolga tegganda his qiladigan qattiqlik, mushakning qisqarishi, ishqalanish — bularning bari aslida shu kuch. Uchinchisi — kuchli yadro kuchi: u atom yadrosidagi zarralarni bir-biriga mahkam yopishtirib turadi. To'rtinchisi — kuchsiz yadro kuchi: u ba'zi yadro o'zgarishlarini boshqaradi va Quyoshning yonishida ishtirok etadi.</p>
   <p>Bu to'rttasining har biri o'z o'rnida. Kuchli yadro kuchi bo'lmasa, birorta atom yadrosi bir butun bo'lib turolmasdi. Elektromagnit kuch bo'lmasa, qo'limiz stoldan o'tib ketardi.</p>`},
 {lbl:"Fizikaning chegarasi", h:"Kuchning o'zi nima?", html:`
   <p>Shu yerda bir narsaga e'tibor bering. Biz kuchni qanday ta'rifladik? «Harakatni o'zgartiradigan ta'sir» deb. Ya'ni fizika kuchni uning <b>natijasiga</b> qarab taniydi va o'lchaydi. Kuchning o'zi nima ekanini, u qayerdan kelishini esa formula aytmaydi. Biz tortishishning ta'sirini hisoblaymiz, lekin jismlar orasidagi bo'shliqdan u qanday o'tishini ko'rmaymiz.</p>
   <p>Kundalik tajribamizda kuch doim birovning qudratidan keladi: aravani odam itaradi, yukni kran ko'taradi. Kran esa kuchni dvigateldan, dvigatel yoqilg'idan, yoqilg'i Quyoshdan olgan. Har bir bo'g'in kuchni o'zidan oldingisidan olib, keyingisiga uzatadi, xolos. Hech biri uning asl egasi emas.</p>
   <p>Quyosh 3,8 × 10²⁶ vatt quvvat bilan nur sochadi. Yadro kuchi har bir atomni ushlab turibdi va koinotda atomlar soni aql bovar qilmas darajada ko'p. Bu kuchlarning hammasi bir manbadan kelishi kerak. Qur'on o'sha manbani bildiradi:</p>
   <p class="ar">إِنَّ اللَّهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ</p>
   <p><b>Ma'nosi (qisqacha):</b> Albatta, Allohning O'zi rizq beruvchi, quvvat egasi va mustahkamdir. <span class="src">— Zoriyot, 58</span></p>
   <p>Oyatda «quvvat egasi» deyilgan: quvvat Unga tegishli, boshqalarda esa omonat. Musulmon bolaligidan o'rganadigan «Laa havla va laa quvvata illaa billah» jumlasi ham shuni anglatadi: Allohsiz na harakat bor, na quvvat. Bu darsdan keyin uni fizika darsining xulosasi sifatida ham o'qish mumkin.</p>`},
 {lbl:"Chuqurroq", h:"Hisoblab ko'ramiz", deep:true, html:`
   <p><b>Masala.</b> Massasi 1000 kg bo'lgan mashinaga dvigatel 2000 N kuch bermoqda. Tezlanishini topamiz: a = F / m = 2000 / 1000 = 2 m/s². Demak, mashinaning tezligi har soniyada sekundiga 2 metrga oshadi va 10 soniyadan keyin 20 m/s, ya'ni 72 km/soatga yetadi.</p>
   <p>Kuchning kattaligidan tashqari <b>yo'nalishi</b> ham bor. Ikki kishi arqonni qarama-qarshi tomonga bir xil kuch bilan tortsa, kuchlar bir-birini muvozanatlaydi va arqon joyidan siljimaydi. Stol ustidagi kitob ham shunday: uni Yer pastga tortadi, stol esa xuddi shuncha kuch bilan yuqoriga itaradi.</p>
   <p>Og'irlik ham kuch, shuning uchun u ham nyutonda o'lchanadi: P = m · g. Massasi 60 kg bo'lgan odamning Yerdagi og'irligi 60 × 9,8 ≈ 590 N. Oyda uning massasi o'zgarmaydi, og'irligi esa olti barobar kamayadi.</p>`},
 {lbl:"Xulosa", h:"Quvvat Egasi", html:`
   <p>Aravadan boshlab, koinotdagi to'rt kuchgacha yetib keldik. Ikkinchi qonun bizga kuchni o'lchashni o'rgatdi: F = m · a. Shu bilan birga, kuch har doim bir joydan olinib, boshqa joyga uzatilishini ham ko'rdik.</p>
   <div class="name"><div class="arn">القَوِيُّ</div><div class="uzn">Al-Qaviy</div><div class="mn">Kuchli</div></div>
   <p>Al-Qaviy — quvvati o'zidan bo'lgan, kamaymaydigan va charchamaydigan Zot. Insonning kuchi ovqat bilan keladi, charchoq va qarilik bilan ketadi. Bitta atomni tutish ham, galaktikani tutish ham Unga birdek oson.</p>
   <p>Kuch omonat bo'lgani uchun, uni to'g'ri sarflash kerak. Payg'ambarimiz sollallohu alayhi vasallam: «Kuchli mo'min Allohga zaif mo'mindan yaxshiroq va suyukliroqdir. Ikkalasida ham yaxshilik bor», deganlar (Muslim, 2664). Bugun biror og'ir narsani ko'targaningizda «Laa havla va laa quvvata illaa billah» deng va bu kuch sizga qayerdan kelganini eslang.</p>`}
], {sim:{after:1,id:'cart'}});

// ---------------- 6-dars ----------------
reparts(6, [
 {lbl:"Boshlanishi", h:"Qayiqdan sakrash", html:`
   <p>Kichkina qayiqdan qirg'oqqa sakrab ko'rganmisiz? Siz oldinga sakraysiz, qayiq esa orqaga suzib ketadi va ko'pincha oyog'ingiz suvga tushadi. Go'yo qayiq sizni emas, siz qayiqni itargandeksiz.</p>
   <p>Aslida shunday bo'lgan ham. O'tgan darsda kuchni bir tomonlama narsa kabi o'rgandik: odam aravani itaradi. Bugun kuchning ikkinchi yuzini ko'ramiz: arava ham odamni itaradi.</p>`},
 {lbl:"Fizika", h:"Kuch hech qachon yolg'iz kelmaydi", html:`
   <p>Devorni kaftingiz bilan qattiq itaring. Kaftingizda bosimni his qilasiz. Bu — devorning sizni itarishi. Qattiqroq itarsangiz, devor ham qattiqroq itaradi. Nyuton buni uchinchi qonun qilib yozgan: <b>bir jism ikkinchisiga kuch bilan ta'sir qilsa, ikkinchisi ham birinchisiga xuddi shunday kattalikdagi, lekin qarama-qarshi yo'nalgan kuch bilan ta'sir qiladi.</b></p>
   <p>Bu qonun bo'lmasa, biz bir qadam ham tashlay olmasdik. Yurganda oyog'imiz yerni orqaga itaradi, yer esa bizni oldinga itaradi. Suzuvchi qo'llari bilan suvni orqaga suradi, suv uni oldinga suradi. Qush qanoti bilan havoni pastga bosadi, havo qushni yuqoriga ko'taradi. Har safar biz harakat qilamiz deb o'ylaymiz, aslida esa bizni boshqa narsaning javob kuchi harakatlantiradi.</p>
   <p>Kuchlar teng bo'lsa, nega qayiq uzoqroqqa ketadi-yu, siz yaqinroqqa? Buni quyidagi tajribada ko'ring: massasi har xil ikki konkichi bir-birini itaradi.</p>`},
 {lbl:"Fizika", h:"Kuchlar teng, natija har xil", html:`
   <p>Tajribada ota bilan bola bir-birini bir xil kuch bilan itardi, lekin bola ikki barobar tezroq ketdi. Sababi o'tgan darsdagi formulada: a = F / m. Kuch bir xil, massa esa har xil, shuning uchun yengili ko'proq tezlashadi. Qayiq sizdan yengil bo'lsa, u sizdan tezroq qochadi.</p>
   <p>Raketa ham shu qonun bilan uchadi. Ko'pchilik raketa havoga tayanib uchadi deb o'ylaydi, lekin koinotda havo yo'q. Raketa yonayotgan gazni katta tezlikda orqaga otadi, gaz esa raketani oldinga itaradi. Unga tayanch kerak emas: u o'zi otgan gazdan «itarilib» ketadi.</p>
   <p>Yana bir savol tug'iladi: kuchlar teng va qarama-qarshi bo'lsa, nega ular bir-birini yo'qotib yubormaydi? Chunki ular <b>har xil jismlarga</b> qo'yilgan. Siz qayiqni itarasiz — bu kuch qayiqqa ta'sir qiladi. Qayiq sizni itaradi — bu kuch sizga ta'sir qiladi. Har biri o'z jismini harakatga keltiradi.</p>`},
 {lbl:"Fizikaning chegarasi", h:"Koinot juftlik ustiga qurilgan", html:`
   <p>Uchinchi qonunning eng hayratlanarli tomoni — unda istisno yo'qligi. Butun koinotda birorta «yolg'iz» kuch topilmagan. Har bir itarishning javobi bor va javob doim aniq teng: na ortiq, na kam.</p>
   <p>Buning oqibati juda katta. Kuchlar juft bo'lgani uchun koinotning umumiy impulsi o'zgarmaydi: bir narsa oldinga ketsa, boshqa narsa aynan shuncha orqaga ketadi. Shu tufayli olam muvozanatda turadi. Agar bitta kuch javobsiz qolganida, hisob buzilib, bu muvozanat yo'qolardi.</p>
   <p>Fizika bu juftlikni qayd etadi, lekin nega shunday ekanini tushuntirmaydi: qonun shunchaki «doim shunday» deydi. Juftlik esa faqat kuchlarda emas. Elektr zaryadi musbat va manfiy bo'ladi, magnitning ikki qutbi bor, tirik mavjudotlar erkak va urg'ochi. Qur'on bu umumiy qoidani shunday aytgan:</p>
   <p class="ar">وَمِن كُلِّ شَيْءٍ خَلَقْنَا زَوْجَيْنِ لَعَلَّكُمْ تَذَكَّرُونَ</p>
   <p><b>Ma'nosi (qisqacha):</b> Har bir narsadan juft yaratdik, shoyad eslab, ibrat olsangiz. <span class="src">— Zoriyot, 49</span></p>
   <p>Oyat juftlikni ibrat uchun aytadi. Ulamolar undan shunday ma'no olgan: yaratilgan har bir narsa juft, sherikka muhtoj. Juftsiz, hech kimga muhtoj bo'lmagan yagona Zot — faqat Yaratuvchining O'zi.</p>`},
 {lbl:"Chuqurroq", h:"Impulsning saqlanishi", deep:true, html:`
   <p>Uchinchi qonun formulada juda qisqa yoziladi:</p>
   <div class="formula">F₁₂ = − F₂₁</div>
   <p>Minus ishorasi yo'nalish teskari ekanini bildiradi. Bu formuladan fizikaning eng muhim qonunlaridan biri kelib chiqadi: tashqi kuch ta'sir qilmagan tizimda umumiy impuls saqlanadi.</p>
   <p><b>Masala.</b> Massasi 60 kg bo'lgan odam 30 kg lik qayiqdan 2 m/s tezlikda sakradi. Qayiq qanday tezlikda orqaga ketadi? Sakrashdan oldin umumiy impuls nol edi, demak keyin ham nol bo'lishi kerak: 60 × 2 = 30 × v. Bundan v = 4 m/s. Qayiq odamdan ikki barobar tez ketadi, chunki ikki barobar yengil.</p>
   <p>Miltiqning yelkaga «tepishi» ham shu: o'q oldinga, miltiq orqaga. O'q yengil, shuning uchun juda tez uchadi. Miltiq og'ir, shuning uchun sekin, lekin sezilarli qaytadi.</p>`},
 {lbl:"Xulosa", h:"Zarracha ham ortiq emas, kam emas", html:`
   <p>Qayiqdan sakrashdan boshlab, koinotning muvozanatigacha yetdik. Har bir ta'sirning aniq teng javobi bor va bu hisob hech qachon adashmaydi.</p>
   <p>Ta'sirga doim teng javob qaytarilishi adolatning fizikadagi ko'rinishiga o'xshaydi. Har narsani o'z o'lchovida, zarracha zulmsiz yurituvchi Zotning ismi:</p>
   <div class="name"><div class="arn">العَدْلُ</div><div class="uzn">Al-Adl</div><div class="mn">Odil</div></div>
   <p>Moddiy olamda hisobni zarrasigacha to'g'ri yuritgan Zot amallar hisobini ham shunday yuritadi: «Kim zarra miqdorida yaxshilik qilsa, uni ko'radi. Kim zarra miqdorida yomonlik qilsa, uni ham ko'radi» (Zalzala, 7–8 — ma'nosi). Bu fizika qonunidan chiqarilgan isbot emas, lekin bir Zotning ikki olamdagi bir xil odati.</p>
   <p>Uchinchi qonunda yana bir chiroyli ma'no bor: narsalar bir-biriga tayanib turadi. Payg'ambarimiz sollallohu alayhi vasallam: «Mo'min mo'min uchun binoga o'xshaydi, uning bir qismi boshqa qismini mustahkamlab turadi», deganlar (Buxoriy 481, Muslim 2585). Binoda har bir g'isht qo'shnisini ko'taradi va unga suyanadi. Bugun birovga suyanchiq bo'ling.</p>`}
], {sim:{after:1,id:'skaters'}});
