// Astronomiya kitobi — VI bo'lim: Inson va osmon (34–40-darslar)
(function(){
const B1="Boshlanishi", KI="Astronomiya", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=AST.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const FZ=(n,t)=>`<a href="#fizika/dars-${n}">${t}</a>`, K=(n,t)=>`<a href="#astro/dars-${n}">${t}</a>`;
const L=AST.LESSONS, E=AST.EXTRAS;
Object.assign(AST.NAMES,{
  34:["الْقَوِيُّ","Al-Qaviy","Kuchi tugamaydigan, zaiflik yetmaydigan"],
  35:["الرَّقِيبُ","Ar-Raqib","Har lahza kuzatib turuvchi"],
  36:["الشَّكُورُ","Ash-Shakur","Kichik amalga ham katta ajr beruvchi"],
  37:["اللَّطِيفُ","Al-Latif","Sezdirmay, nozik mehr ko'rsatuvchi"],
  38:["الْوَكِيلُ","Al-Vakil","Ishini topshirgan kishiga kifoya qiluvchi"],
  39:["الْوَارِثُ","Al-Voris","Hamma yo'q bo'lganda ham qoluvchi, haqiqiy merosxo'r"],
  40:["رَبُّ الْعَرْشِ الْعَظِيمِ","Robbul-arshil-azim","Ulug' Arshning Robbi"]
});
for(let n=34;n<=40;n++) AST.SECTIONS[5].l.find(x=>x[0]===n)[2]=AST.NAMES[n][1];

// ================= 34-dars =================
L[34]={ title:"Raketa: osmonga yo'l", parts:[
 {lbl:B1, h:"Kechikkan uzr", html:`
  <p>1920-yil yanvari. Amerikalik fizik <b>Robert Goddard</b> raketa bir kun Oyga yetishi mumkinligini yozdi. Mashhur «Nyu-York Tayms» gazetasi uni masxara qildi: bo'shliqda raketa itaradigan havo yo'q-ku, bu olim maktabda o'tiladigan narsani ham bilmas ekan! Goddard umrining oxirigacha odamlardan o'zini chetga tortib, jim ishladi.</p>
  <p>1969-yil 17-iyul. Uch kishi raketada Oyga uchib ketyapti. O'sha gazeta 49 yil oldingi maqolasiga <b>tuzatish</b> berdi: raketa bo'shliqda ham ishlashi aniqlandi, gazeta xatosidan afsusda. Goddard vafot etganiga 24 yil bo'lgan edi. Xo'sh, bo'shliqda raketa <b>nimani itaradi?</b></p>`},
 {lbl:KI, h:"O'z yonilg'isini itaradi", html:`
  <p>Muz ustida turib, og'ir toshni oldinga otsangiz, o'zingiz orqaga sirpanasiz. Havo kerakmi? Yo'q. Siz <b>toshni</b> itardingiz, tosh sizni. Raketa ham soniyasiga tonnalab gazni orqaga otadi, gaz esa uni oldinga suradi (${FZ(6,"ta'sir va aks ta'sir")} esingizdami?). Bo'shliqda hatto yaxshiroq uchadi: xalaqit beradigan havo yo'q.</p>
  <p>Asosiy qiyinchilik boshqa: <b>ochko'z og'irlik</b>. Uzoqroq uchish uchun ko'proq yonilg'i kerak. U yonilg'ini ko'tarish uchun yana yonilg'i. Uni ko'tarish uchun yana... Oyga uchgan «Saturn-5» 2900 tonna edi, shundan Yerga qaytgani — bor-yo'g'i <b>5 tonnacha</b> kapsula.</p>
  <p>Yechim — <b>bosqichlar</b>. Bo'shagan idishni nega ko'tarib yurasiz? Tashlab yuborasiz. Tajribada o'z raketangizni quring.</p>`},
 {lbl:KI, h:"Balandlik emas, tezlik", html:`
  <p>Kosmos uzoq emas: 100 kilometr tepada boshlanadi. Toshkentdan Samarqandgacha bo'lgan yo'lning uchdan biri! Lekin u yerga chiqqan narsa darrov qaytib tushadi. Qolish uchun <b>yon tomonga</b> soniyasiga 7,8 kilometr tezlik kerak. Shuning uchun raketa tikka ko'tarilib, tez orada yonboshlaydi. Taxminan to'qqiz daqiqada u orbitada.</p>
  <p>Birinchi yo'ldosh (1957) ham, birinchi kosmonavt Yuriy Gagarin (1961) ham bizga qo'shni <b>Boyqo'ng'ir</b>dan uchgan. Gagarinning butun sayohati 108 daqiqa davom etdi.</p>
  <p>Yaqin yillarda katta o'zgarish bo'ldi: birinchi bosqich endi dengizga tashlanmaydi, o'zi qaytib, <b>tik qo'nadi</b> va qayta uchadi. Samolyotni har parvozdan keyin tashlab yuborsak, chipta qancha bo'lardi? Kosmos ham shunday arzonlashmoqda.</p>`},
 {lbl:CH, h:"Faqat quvvat bilan", html:`
  ${AR("يَا مَعْشَرَ الْجِنِّ وَالْإِنسِ إِنِ اسْتَطَعْتُمْ أَن تَنفُذُوا مِنْ أَقْطَارِ السَّمَاوَاتِ وَالْأَرْضِ فَانفُذُوا ۚ لَا تَنفُذُونَ إِلَّا بِسُلْطَانٍ")}
  <p><b>Ma'nosi:</b> Ey jin va ins jamoasi! Agar osmonlar va yer chegaralaridan o'tib keta olsangiz, o'tib keting-chi! Faqat quvvat (izn-hujjat) bilan o'ta olasiz. <span class="src">— Rahmon, 33</span></p>
  <p>Bu oyatni ko'pincha «kosmosga uchish xabari» deb aytishadi. Mufassirlarning ko'pi esa uni boshqacha tushungan: bu — <b>qochib qutulolmaslik</b> haqidagi ogohlantirish. Hisobdan, o'limdan, Allohning mulkidan chiqib ketadigan joy yo'q. Oldingi-keyingi oyatlar ham shunga dalolat qiladi.</p>
  <p>Raketa Yerdan chiqdi, lekin yarim ming kilometr naridagi stansiyada ham, Oyda ham odam o'sha Mulk ichida edi. Eng tez apparatimiz 49 yilda atigi bir yorug'lik <b>kuni</b> yurdi (20-dars). Kuchimiz bor. U qarzga berilgan.</p>`},
 {lbl:D, h:"Kar muallimning tenglamasi", deep:true, html:`
  <p>Goddarddan ham oldin, 1903-yilda Rossiyaning kichik shahrida bolaligida qulog'i og'irlashib qolgan muallim <b>Konstantin Tsiolkovskiy</b> raketa tenglamasini e'lon qilgan. U birorta raketa uchirmagan. Tenglamasi shafqatsiz: tezlikni ikki baravar oshirish uchun yonilg'i ikki baravar emas, <b>necha baravarlab</b> ko'payadi.</p>
  <p>Yer yarim baravar kattaroq bo'lsa, hozirgi yonilg'ilar bilan orbitaga chiqish deyarli imkonsiz bo'lardi. Biz <b>chiqib bo'ladigan</b> sayyorada yashayapmiz.</p>
  <p>Kosmik harakatning yana bir hiylasi — sayyora tortishidan foydalanib tezlashish. «Voyajer»lar Yupiter yonidan o'tib, tekinga tezlik olgan. Yupiter esa bilinmas darajada sekinlashgan: hech narsa yo'qdan paydo bo'lmaydi.</p>
  <p>Raketa urush quroli sifatida ulg'aygan: birinchi bo'lib kosmosga yetgani 1944-yilgi harbiy raketa bo'lib, uni yasashda majburiy mehnat qilgan minglab mahbus halok bo'lgan. Bir xil alanga shaharni ham yoqadi, odamni Oyga ham olib boradi. Farqi — <b>niyatda</b>.</p>`},
 {lbl:X, h:"Tugamaydigan kuch", html:`
  <p>Eng qudratli raketa ham bir necha daqiqada bo'shab qoladi. Kuchimiz shunaqa: balandroq chiqqan sari yukimizdan <b>tashlab yuborishga</b> to'g'ri keladi. Balki siz ham bir bosqichni tashlay olmay, joyingizda turgandirsiz: eski gina, eski odat.</p>
  ${AR("إِنَّ رَبَّكَ هُوَ الْقَوِيُّ الْعَزِيزُ")}
  <p><b>Ma'nosi:</b> Albatta, Robbing kuchli va qudratlidir. <span class="src">— Hud, 66</span></p>
  ${NM(34)}
  <p>Goddard uzrni eshitmay ketdi. To'g'ri ishingiz uchun ham olqish kechikishi mumkin. Hisob-kitobingiz to'g'ri bo'lsa, davom eting.</p>`}
 ],
 quiz:[
  {q:"Bo'shliqda raketa nimani itaradi?", o:["Havoni","O'zidan otilgan gazni","Yerni","Oyni"], a:1},
  {q:"Raketa nega bosqichli bo'ladi?", o:["Chiroyli","Bo'shagan idishni tashlab yengillash uchun","Ko'p odam sig'ishi uchun","Shovqin uchun"], a:1},
  {q:"Orbitada qolish uchun nima kerak?", o:["Faqat balandlik","Yon tomonga soniyasiga 7,8 km tezlik","Qanot","Parashyut"], a:1},
  {q:"Raketa tenglamasini 1903-yilda kim e'lon qilgan?", o:["Tsiolkovskiy","Galiley","Nyuton","Gagarin"], a:0},
  {q:"Rahmon 33 ni mufassirlarning ko'pi nima deb tushungan?", o:["Raketa chizmasi","Allohning hukmidan qochib bo'lmasligi","Oy taqvimi","Dengiz safari"], a:1}],
 think:"Balandroq chiqish uchun qaysi bo'sh «bosqich»ni tashlashingiz kerak?"
};
E[34]={ sim:{after:1,id:'aRocket'}, share:{quote:"Balandroq chiqqan sari yukimizdan tashlab yuborishga to'g'ri keladi.", ar:"إِنَّ رَبَّكَ هُوَ الْقَوِيُّ الْعَزِيزُ", mean:"«Albatta, Robbing kuchli va qudratlidir» — Hud, 66"} };

// ================= 35-dars =================
L[35]={ title:"Sun'iy yo'ldosh va GPS", parts:[
 {lbl:B1, h:"Bip-bip-bip", html:`
  <p>1957-yil oktabri. Sovet yo'ldoshi «bip-bip» deb uchib yuribdi. Amerikadagi laboratoriyada ikki yosh olim uni eshitib, ovoz balandligi sal o'zgarib turishini payqadi: yaqinlashganda ingichka, uzoqlashganda yo'g'on. Yonimizdan o'tgan tez yordam mashinasi signalidek. Shu o'zgarishdan ular yo'ldosh <b>qayerdaligini</b> hisoblab chiqdi.</p>
  <p>Bir necha oydan keyin boshlig'i ularni chaqirib, savolni <b>teskari</b> qo'ydi: «Yerda turib, yo'ldosh qayerda ekanini topdingiz. Agar yo'ldosh qayerdaligi ma'lum bo'lsa, <b>o'zimiz</b> qayerda turganimizni topa olamizmi?» Telefoningizdagi moviy nuqta shu savoldan tug'ilgan.</p>`},
 {lbl:KI, h:"To'rtta soat", html:`
  <p>Tepangizda, 20 ming kilometrda, o'ttizdan ortiq GPS yo'ldoshi aylanadi. Har biri bitta gapni takrorlaydi: «Men falon joydaman, soat falon». Telefon signal <b>qancha kechikkanini</b> o'lchaydi. Kechikish × yorug'lik tezligi = masofa.</p>
  <p>Bitta yo'ldosh: siz ulkan shar yuzasidagi biror joydasiz. Ikkita: ikki shar kesishgan halqa. Uchta: ikki nuqta. <b>To'rtinchisi</b> esa telefoningizning arzon soati xatosini tuzatadi. Tajribada yo'ldoshlarni birma-bir yoqing.</p>
  <p>Shoshilinch aniqlik kerak: soat soniyaning <b>milliondan biriga</b> adashsa, siz 300 metr narida bo'lib qolasiz. Shuning uchun har yo'ldoshda atom soati bor.</p>`},
 {lbl:KI, h:"Eynshteyn cho'ntagingizda", html:`
  <p>Yo'ldosh tez uchadi — soati kuniga 7 mikrosoniya <b>orqada</b> qoladi. Lekin u yerda tortishish kuchsiz — soati 45 mikrosoniya <b>oldinga</b> ketadi. Farqi 38. Kichkina-ku? Tuzatilmasa, xarita kuniga <b>11 kilometrga</b> adashib borardi. Nisbiylik nazariyasini har kuni taksi chaqirganda ishlatasiz.</p>
  <p>Keng tarqalgan xato: «GPS meni kuzatadi». Yo'q, yo'ldosh sizni <b>bilmaydi</b>, u faqat gapiradi, telefon tinglaydi. Joylashuvingizni boshqalarga yuboradigan — telefondagi <b>ilovalar</b>.</p>
  <p class="note"><b>Foydali:</b> sozlamalarda «Joylashuv» bo'limini ochib, kerak bo'lmagan ilovalarga ruxsatni o'chiring. Tog'ga chiqsangiz, xaritani oldindan yuklab oling: GPS internetsiz ham ishlaydi.</p>`},
 {lbl:CH, h:"Belgilar va yulduz bilan", html:`
  ${AR("وَعَلَامَاتٍ ۚ وَبِالنَّجْمِ هُمْ يَهْتَدُونَ")}
  <p><b>Ma'nosi:</b> Va (yo'l uchun) belgilar qildi. Yulduz bilan ham ular yo'l topadilar. <span class="src">— Nahl, 16</span></p>
  <p>Ming yil karvon yulduzga qarab yurdi. Biz endi <b>o'zimiz yasagan</b> yulduzlarga qarab yuramiz. Usul bir xil: osmondagi ma'lum nuqtadan yerdagi o'rningni topish. Beruniy ham shaharlarning kenglik va uzunligini, qiblasini aynan shunday izlagan.</p>
  <p>GPS sizga qayerda turganingizni besh metr aniqlikda aytadi. U aytolmaydigan narsa: <b>qayoqqa borish kerak</b>. Manzilni siz kiritasiz. Noto'g'ri manzilga eng aniq yo'l bilan ham borish mumkin.</p>`},
 {lbl:D, h:"Osmondagi tirbandlik", deep:true, html:`
  <p>GPS harbiylar uchun qurilgan. 1983-yilda yo'ldan adashgan yo'lovchi samolyoti urib tushirilib, 269 kishi halok bo'lgach, u oddiy odamlar uchun ham ochiladigan bo'ldi. Bugun Rossiyaning, Yevropaning va Xitoyning ham o'z tizimi bor, telefoningiz ko'pincha hammasini birga tinglaydi.</p>
  <p>Eng qizig'i, GPS <b>soat</b> sifatida ham ishlaydi: banklar, elektr tarmoqlari va uyali aloqa vaqtni undan oladi. U bir kun o'chib qolsa, faqat taksi emas, ko'p narsa to'xtaydi.</p>
  <p>Kechasi bir qatorda suzayotgan chiroqlar poyezdini ko'rgansiz: ular internet yo'ldoshlari. Yo'ldoshlar soni o'n mingdan oshdi va tez ko'paymoqda. Foydasi katta: cho'ldagi qishloqda ham internet. Narxi ham bor: astronomlar suratlarida chiziqlar, orbitada esa <b>chiqindi</b>. O'q tezligidan o'n barobar tez uchadigan boltdan ham yo'ldosh teshiladi.</p>
  <p>Ko'cha tozalangandek, orbitani tozalash ham endi alohida kasb bo'lyapti.</p>`},
 {lbl:X, h:"Kuzatib turuvchi", html:`
  <p>Yo'ldosh sizni bilmaydi. Ilova joyingizni biladi, lekin <b>holingizni</b> emas. Moviy nuqta kasalxona ustida turganini ko'radi-yu, yurak nega siqilganini ko'rmaydi.</p>
  ${AR("وَكَانَ اللَّهُ عَلَىٰ كُلِّ شَيْءٍ رَّقِيبًا")}
  <p><b>Ma'nosi:</b> Alloh har bir narsani kuzatib turuvchidir. <span class="src">— Ahzob, 52</span></p>
  ${NM(35)}
  <p>Bu ism qo'rqitish uchungina emas. Yo'qolib qoldim degan paytingizda ham <b>nuqtangiz yo'qolmagan</b>. Bugun xaritaga manzil kiritganda, bir soniya o'ylang: umrimga qaysi manzilni kiritganman?</p>`}
 ],
 quiz:[
  {q:"Telefon yo'ldoshgacha masofani qanday topadi?", o:["Kameradan","Signal kechikishidan","Haroratdan","Ovozdan"], a:1},
  {q:"To'rtinchi yo'ldosh nima uchun kerak?", o:["Chiroy uchun","Telefon soati xatosini tuzatish uchun","Internet uchun","Zaxira"], a:1},
  {q:"Nisbiylik tuzatilmasa, GPS kuniga qancha adashardi?", o:["1 mm","1 metr","11 km gacha","Adashmaydi"], a:2},
  {q:"GPS yo'ldoshi sizning joyingizni biladimi?", o:["Ha, doim","Yo'q, u faqat signal yuboradi","Faqat kechasi","Faqat shaharda"], a:1},
  {q:"Nahl 16 da odamlar nima bilan yo'l topishi aytilgan?", o:["Yulduz bilan","Shamol bilan","Qush bilan","Daryo bilan"], a:0}],
 think:"Umringiz xaritasiga hozir qaysi manzil kiritilgan? Uni kim kiritgan: sizmi yoki boshqalarmi?"
};
E[35]={ sim:{after:1,id:'aGps'}, share:{quote:"Noto'g'ri manzilga eng aniq yo'l bilan ham borish mumkin.", ar:"وَعَلَامَاتٍ ۚ وَبِالنَّجْمِ هُمْ يَهْتَدُونَ", mean:"«Yulduz bilan ham ular yo'l topadilar» — Nahl, 16"} };

// ================= 36-dars =================
L[36]={ title:"Oydagi qadam", parts:[
 {lbl:B1, h:"Yarim daqiqalik yonilg'i", html:`
  <p>1969-yil 20-iyul. «Burgut» moduli Oyga tushyapti. Kompyuter birdan signal berdi: xato 1202. Hech kim uni kutmagan edi. Yerda 26 yoshli muhandis bir necha soniyada hal qildi: davom eting. Qo'nish joyi esa mashinadek <b>xarsanglar</b> bilan to'la chiqdi. Nil Armstrong boshqaruvni qo'lga oldi va yonboshlab ucha boshladi.</p>
  <p>Yerdan ovoz: «Oltmish soniya». Keyin: «O'ttiz soniya». Yonilg'i tugashiga oz qolganda chang ko'tarildi va oyoqlar yerga tegdi. Yarim milliard odam nafasini ichiga yutib o'tirardi. Tajribada shu qo'nishni <b>o'zingiz</b> bajaring.</p>`},
 {lbl:KI, h:"To'rt yuz ming kishining qadami", html:`
  <p>Armstrong aytgan mashhur gap: odam uchun kichik qadam, insoniyat uchun ulkan sakrash. Shu qadam ortida <b>400 ming</b> kishi turardi: skafandrni qo'lda tikkan chevarlar, dasturchilar, payvandchilar. Kompyuteri bugungi telefoningizdan millionlab marta kuchsiz edi. Dasturini yozgan jamoani <b>Margaret Hamilton</b> boshqargan va aynan uning ehtiyotkorligi tufayli 1202 xatosi halokatga olib kelmadi.</p>
  <p>Oyda jami <b>o'n ikki kishi</b> yurgan, oxirgisi 1972-yilda. Ularga qayerga qo'nishni va nimaga qarashni o'rgatganlardan biri — misrlik geolog <b>Foruq al-Boz</b>. U uchuvchilarni shunday tayyorlagan ediki, biri Oy ustida turib: «Shohning (uning laqabi) darslaridan keyin, bu yerga ilgari kelgandekman», degan.</p>`},
 {lbl:KI, h:"Ellik to'rt yildan keyin", html:`
  <p>2026-yil 1-aprelda to'rt kishi yana Oy tomon uchdi: <b>«Artemida-2»</b>. Ular qo'nmadi, Oyni aylanib o'tdi va o'n kunda qaytdi. 1972-yildan beri Oygacha borgan birinchi odamlar. Navbatdagi parvoz 2027-yilda Yer atrofida sinov bo'ladi, odam qo'nishi esa <b>2028-yilga</b> rejalashtirilgan. Bunday sanalar ko'p suriladi.</p>
  <p>«Odam Oyga chiqmagan» degan gap ham aylanib yuradi. Tekshirsa bo'ladi: Oyda qoldirilgan <b>ko'zgular</b> hozir ham lazerni qaytaradi (17-dars). 382 kilogramm toshni o'nlab davlat olimlari tekshirgan. Eng muhimi, o'sha paytdagi raqib Sovet Ittifoqi parvozni o'z antennalari bilan kuzatgan va <b>inkor qilmagan</b>. Bayroq nega hilpirab turibdi? Ichida gorizontal simi bor.</p>`},
 {lbl:CH, h:"Holdan holga", html:`
  ${AR("وَالْقَمَرِ إِذَا اتَّسَقَ ۝ لَتَرْكَبُنَّ طَبَقًا عَن طَبَقٍ")}
  <p><b>Ma'nosi:</b> To'lishgan Oy bilan qasam. Siz, albatta, bir holdan boshqa holga o'tasiz. <span class="src">— Inshiqoq, 18–19</span></p>
  <p>«Oy» va «minasiz (o'tasiz)» yonma-yon kelgani uchun buni Oyga parvoz xabari deyuvchilar bor. Mufassirlar esa <b>insonning hollarini</b> tushungan: homila, go'dak, yigit, qari, o'lim, qayta tirilish. Oy ham holdan holga o'tadi, siz ham.</p>
  <p>Yana bir mashhur gap: «Armstrong Oyda <b>azon eshitib</b>, musulmon bo'lgan». Bu <b>yolg'on</b>. Armstrongning o'zi buni bir necha marta rad etgan. Birinchidan, Oyda havo yo'q, tovush tarqalmaydi. Ikkinchidan, azonning go'zalligi Armstrong guvohligiga muhtoj emas. Dinimizni to'qima bilan bezatmaymiz.</p>`},
 {lbl:D, h:"Bolg'a, pat va suratlar", deep:true, html:`
  <p>1971-yilda Devid Skott Oyda bolg'a bilan burgut patini birga tashladi. Ikkisi <b>baravar</b> tushdi. Galiley to'rt asr oldin aytgan gap havosiz joyda jonli ko'rsatildi (${FZ(7,"tortishish")}).</p>
  <p>1970-yilda «Apollon-13»da kislorod baki portladi. Uch kishi muzlab, chanqab, qo'nish moduliga joylashib, Oyni aylanib qaytdi. Yerdagi muhandislar ularga qopqoq, paypoq va lentadan havo tozalagich yasashni o'rgatdi. Qo'nmagan parvoz eng katta <b>muvaffaqiyatlardan</b> biri hisoblanadi: hamma tirik qaytdi.</p>
  <p>1968-yilda «Apollon-8» Oy ortidan chiqayotgan moviy Yerni suratga oldi. Uchuvchilardan biri keyin aytgan: Oyni o'rganish uchun bordik, eng muhimi esa <b>Yerni kashf qildik</b>.</p>
  <p>Endigi maqsad — janubiy qutb. U yerdagi muzdan suv, nafas va yonilg'i olinsa, Oy Marsga yo'lda <b>bekat</b> bo'ladi. Xitoy ham 2030-yilgacha odam qo'ndirishni rejalashtirgan.</p>`},
 {lbl:X, h:"Kichik qadam", html:`
  <p>Oydagi izni shamol o'chirmaydi. Bizning ba'zi kichik qadamlarimiz ham shunday: yo'ldan olingan tosh, bir og'iz yaxshi so'z. Ko'pchilik bilmaydi, iz esa turibdi.</p>
  ${AR("وَمَن يَقْتَرِفْ حَسَنَةً نَّزِدْ لَهُ فِيهَا حُسْنًا ۚ إِنَّ اللَّهَ غَفُورٌ شَكُورٌ")}
  <p><b>Ma'nosi:</b> Kim bir yaxshilik qilsa, unga undagi yaxshilikni ziyoda qilamiz. Albatta, Alloh mag'firatli va shukrni qabul etuvchidir. <span class="src">— Sho'ro, 23</span></p>
  ${NM(36)}
  <p>Bugun bitta kichik qadam tanlang. Kattasini kutmang: Oyga ham <b>qadam</b> bilan chiqilgan.</p>`}
 ],
 quiz:[
  {q:"Oyda jami necha kishi yurgan?", o:["2","12","24","100"], a:1},
  {q:"«Artemida-2» 2026-yilda nima qildi?", o:["Oyga qo'ndi","Odamlar bilan Oyni aylanib qaytdi","Marsga uchdi","Portladi"], a:1},
  {q:"«Armstrong Oyda azon eshitgan» degan gap haqida nima deymiz?", o:["Rost","Yolg'on, uning o'zi rad etgan","Hadisda bor","Isbotlangan"], a:1},
  {q:"Uchuvchilarga Oy geologiyasini o'rgatgan misrlik olim kim?", o:["Foruq al-Boz","Ibn Sino","As-So'fiy","Ibn Ridvon"], a:0},
  {q:"Bolg'a va pat Oyda qanday tushdi?", o:["Bolg'a oldin","Pat oldin","Baravar","Tushmadi"], a:2}],
 think:"Bugun qanday bitta kichik qadam bir yildan keyin ulkan sakrash bo'lishi mumkin?"
};
E[36]={ sim:{after:0,id:'aLander'}, share:{quote:"Kattasini kutmang: Oyga ham qadam bilan chiqilgan.", ar:"وَمَن يَقْتَرِفْ حَسَنَةً نَّزِدْ لَهُ فِيهَا حُسْنًا", mean:"«Kim bir yaxshilik qilsa, unga undagi yaxshilikni ziyoda qilamiz» — Sho'ro, 23"} };

// ================= 37-dars =================
L[37]={ title:"Vaznsizlikda hayot", parts:[
 {lbl:B1, h:"Muzlagan stansiya", html:`
  <p>1985-yil. Orbitadagi «Salyut-7» stansiyasi o'chib qoldi: javob yo'q, chiroq yo'q, ichi <b>muzlagan</b>. Uni qutqarishga ikki kishi uchdi. Komandiri — Toshkent viloyatida tug'ilgan <b>Vladimir Jonibekov</b>. U aylanib yotgan yigirma tonnalik o'lik temirga qo'lda, ko'z bilan chamalab ulandi. Bunday ishni hech kim qilmagan edi.</p>
  <p>Ichkarida devorlar qirov, suv muz. Ikkisi telpak kiyib, bir necha kun simlarni ulab, stansiyani tiriltirdi. Muz erigach, suv to'kilmadi: devorlarga ko'rpadek <b>yopishib qoldi</b>. Chunki u yerda «past» degan narsa yo'q edi.</p>`},
 {lbl:KI, h:"Doim tushib yurish", html:`
  <p>«Kosmosda tortishish yo'q» deyishadi. <b>Xato.</b> Stansiya bor-yo'g'i 400 kilometr balandda, u yerda tortishish Yernikining <b>90 foizi</b>. Unda nega suzib yurishadi?</p>
  <p>Nyuton shunday o'ylagan: baland tog'dan to'p oting. Tushadi. Qattiqroq oting, uzoqroqqa tushadi. Yana qattiqroq otsangiz, u tushadi-yu, lekin Yer <b>dumaloq</b>: tushgan sari yer ham undan qochadi. To'p abadiy tushadi va hech qachon yetib bormaydi. Mana shu — <b>orbita</b>. Stansiya ham, ichidagi odam ham birga tushyapti, shuning uchun bir-biriga bosmaydi. Lift arqoni uzilgandek, faqat oxiri yo'q.</p>
  <p>Tajribada Nyuton to'pini oting.</p>`},
 {lbl:KI, h:"Tana hayron", html:`
  <ul><li><b>Yuz shishadi, oyoq ingichkalashadi:</b> qon va suyuqlik tepaga chiqadi. Tana «suv ko'p» deb o'ylab, uni chiqarib yuboradi.</li>
  <li><b>Suyak</b> har oyda 1–1,5 foiz yo'qoladi: yuk yo'q, demak, kerak emas. Shuning uchun har kuni <b>ikki soat</b> mashq shart.</li>
  <li><b>Bo'y</b> 3–5 santimetrga uzayadi, umurtqa yoziladi.</li>
  <li><b>Ko'z yosh</b> oqmaydi, ko'zda shar bo'lib yig'iladi.</li>
  <li><b>Uyqu</b> — devorga bog'langan qopda. Bir sutkada <b>16 marta</b> tong otadi.</li></ul>
  <p>Suvning 98 foizi qayta ishlanadi, siydik va ter ham. Ular hazil qiladi: bugungi qahva — ertangi qahva. Biz Yerda ham aynan shu suvni aylantirib ichamiz, faqat bizning tozalagichimiz — bulut va tuproq.</p>
  <p class="note"><b>Yerda ham shunday:</b> ko'p yotgan bemorning suyagi va mushagi ham kosmonavtnikidek kamayadi. Harakat — dori. Kasallikdan keyin yuklamani shifokor bilan kelishib, asta oshiring.</p>`},
 {lbl:CH, h:"Yuvosh qilib berilgan yer", html:`
  ${AR("هُوَ الَّذِي جَعَلَ لَكُمُ الْأَرْضَ ذَلُولًا فَامْشُوا فِي مَنَاكِبِهَا")}
  <p><b>Ma'nosi:</b> U yerni sizga bo'ysundirib (yuvosh qilib) qo'ygan Zotdir. Bas, uning yelkalarida yuring. <span class="src">— Mulk, 15</span></p>
  <p>«Zalul» — egasiga bo'ysungan yuvosh tuya, «yelka» ham undan. Yer soatiga yuz ming kilometr tezlikda uchadi, biz esa ustida <b>choy ichamiz</b>, piyoladan bir tomchi to'kilmaydi. Bu yuvoshlikni kosmonavt qaytgan kuni his qiladi: bir necha kun boshi aylanadi, qoshiq ham og'ir.</p>
  <p>Odam havosiz, suvsiz yashay olmasligini bilardik. <b>Og'irliksiz</b> ham to'liq yashay olmas ekan. Umr bo'yi bizni pastga bosgan yuk — aslida suyagimizni ushlab turgan ne'mat. Hayotdagi yuklar haqida ham o'ylab ko'ring.</p>`},
 {lbl:D, h:"Qibla qayoqda?", deep:true, html:`
  <p>2007-yil Ramazonida malayziyalik shifokor <b>Shayx Muszafar</b> stansiyaga uchdi. Ulamolar oldindan maxsus qo'llanma tayyorladi: qibla — imkon qadar Ka'baga, bo'lmasa Yerga, bo'lmasa qayoqqa bo'lsa ham. Vaqt — uchirilgan joy vaqti bilan, 16 marta tong otsa ham <b>besh vaqt</b>. Sajda — imkoncha, hatto ishora bilan. Fiqh fazoga ham <b>yengillik</b> qoidasi bilan chiqdi.</p>
  <p>Jonibekov yana bir narsa bilan mashhur: burab chiqarilgan gayka suzib borarkan, birdan <b>o'zi ag'darilib</b>, yana ag'darilganini payqadi. Bu hodisa uning nomi bilan ataladi. Telefoningizni havoda aylantirib otsangiz ham ko'rasiz (yumshoq joy ustida!).</p>
  <p>Eng uzoq uzluksiz parvoz — <b>437 kun</b>, shifokor Valeriy Polyakov, 1994–1995. U qaytganda kapsuladan o'zi yurib chiqdi: Marsga borgan odam ham yura olishini ko'rsatmoqchi edi.</p>
  <p>2000-yil noyabridan beri kosmosda <b>doim kimdir bor</b>. Shu dars yozilgan 2026-yil dekabrida Xalqaro stansiyada yetti kishi, Xitoy stansiyasida ham bir ekipaj yashayotgan edi.</p>`},
 {lbl:X, h:"Sezdirmay mehr", html:`
  <p>Og'irlikni hech kim ne'mat deb sanamaydi. Havoni, uyquni, tupurikni ham. Eng nozik mehr shunday: <b>yo'q bo'lgandagina</b> bilinadi.</p>
  ${AR("اللَّهُ لَطِيفٌ بِعِبَادِهِ يَرْزُقُ مَن يَشَاءُ")}
  <p><b>Ma'nosi:</b> Alloh bandalariga nihoyatda mehribon (nozik lutfli)dir. Istaganiga rizq beradi. <span class="src">— Sho'ro, 19</span></p>
  ${NM(37)}
  <p>Bugun kechqurun yotganda, to'shak sizni qanday <b>ushlab turganini</b> his qiling. Yer sizni bag'riga bosib turibdi.</p>`}
 ],
 quiz:[
  {q:"Stansiyada tortishish kuchi qancha?", o:["Nol","Yernikining 90 foizicha","Ikki baravar ko'p","Oynikidek"], a:1},
  {q:"Kosmonavt nega suzib yuradi?", o:["Tortishish yo'q","Stansiya bilan birga doim tushyapti","Havo ko'taradi","Magnit"], a:1},
  {q:"Suyaklar nega kamayadi?", o:["Ovqat yo'q","Ularga yuk tushmaydi","Sovuq","Quyosh"], a:1},
  {q:"Muzlagan «Salyut-7» ga qo'lda ulangan komandir?", o:["Jonibekov","Gagarin","Armstrong","Muszafar"], a:0},
  {q:"Mulk surasida yer qanday sifatlangan?", o:["Yuvosh (zalul)","Issiq","Uzoq","Kichik"], a:0}],
 think:"Sizni bosib turgan qaysi yuk aslida suyagingizni mustahkamlayapti?"
};
E[37]={ sim:{after:1,id:'aCannon'}, share:{quote:"Eng nozik mehr yo'q bo'lgandagina bilinadi.", ar:"اللَّهُ لَطِيفٌ بِعِبَادِهِ", mean:"«Alloh bandalariga nihoyatda mehribondir» — Sho'ro, 19"} };

// ================= 38-dars =================
L[38]={ title:"Munajjimlik va astronomiya", parts:[
 {lbl:B1, h:"Hammaga bitta fol", html:`
  <p>1948-yil. Psixolog <b>Bertram Forer</b> 39 talabasiga test o'tkazdi, bir haftadan keyin har biriga shaxsiy «fe'l-atvor tahlili»ni berdi. «Sizga tegishliligini 5 balda baholang». O'rtacha baho: <b>4,3</b>. Talabalar hayratda: «Aynan men!»</p>
  <p>Keyin u qog'ozlarni almashtirib o'qitdi. Hammasida <b>bir xil matn</b> ekan. Forer uni gazeta do'konidan olingan munajjimlar kitobidan ko'chirgan edi: «Ba'zan ochiqko'ngilsiz, ba'zan tortinchoqsiz. O'zingizga talabchansiz». Siz ham o'zingizni tanidingizmi?</p>`},
 {lbl:KI, h:"Burjingiz almashib qolgan", html:`
  <p>Burj — tug'ilgan kuningizda Quyosh qaysi yulduz turkumi oldida turgani. Gazetadagi sanalar ikki ming yil oldin belgilangan. Lekin Yer o'qi pildiroqdek <b>chayqaladi</b> (6-dars), osmon asta suriladi. Natijada bugun Quyosh deyarli har bir sanada <b>bitta oldingi</b> turkumda bo'ladi.</p>
  <p>Ustiga, Quyosh yo'lida turkum o'n ikkita emas, <b>o'n uchta</b>: 30-noyabrdan 17-dekabrgacha u Iloneltuvchi oldidan o'tadi. Gazetada bunday burj yo'q. Tajribada tug'ilgan kuningizni kiriting va haqiqiy osmonga qarang.</p>`},
 {lbl:KI, h:"Tekshirib ko'rishgan", html:`
  <p>1985-yilda «Nature» jurnalida puxta tajriba chiqdi: tajribali munajjimlarga odamning tug'ilgan vaqti jadvali va uchta psixologik portret berildi, bittasi haqiqiy. Ular uchdan birini topdi. Ya'ni <b>tasodifdagidek</b>. Boshqa ko'p tekshiruvlarda ham burj bilan fe'l, nikoh yoki kasb orasida ishonchli bog'liqlik chiqmagan.</p>
  <p>Unda nega «to'g'ri chiqadi»? Miya <b>mos kelganini</b> eslab qoladi, kelmaganini unutadi. Umumiy gapni esa o'zi to'ldiradi.</p>
  <p>Tug'ilganingizda sizga Mars emas, uni qo'llagan <b>doyaning</b> tortishi kattaroq ta'sir qilgan. Hisoblab ko'rishingiz mumkin (pastda masalada bor).</p>`},
 {lbl:CH, h:"Ertaga nima bo'lishini", html:`
  ${AR("وَمَا تَدْرِي نَفْسٌ مَّاذَا تَكْسِبُ غَدًا ۖ وَمَا تَدْرِي نَفْسٌ بِأَيِّ أَرْضٍ تَمُوتُ")}
  <p><b>Ma'nosi:</b> Hech bir jon ertaga nima kasb qilishini bilmaydi. Hech bir jon qaysi yerda o'lishini bilmaydi. <span class="src">— Luqmon, 34</span></p>
  <p>Payg'ambarimiz (sollallohu alayhi vasallam) bu eshikni qattiq yopganlar:</p>
  ${AR("مَنْ أَتَى عَرَّافًا فَسَأَلَهُ عَنْ شَىْءٍ لَمْ تُقْبَلْ لَهُ صَلاَةٌ أَرْبَعِينَ لَيْلَةً")}
  <p><b>Ma'nosi:</b> Kim folbinga borib, undan biror narsa so'rasa, qirq kecha namozi qabul bo'lmaydi. <span class="src">— Muslim, 2230</span></p>
  <p>Ulamolar izohiga ko'ra, namoz baribir farzligicha qoladi, savobidan mahrum bo'ladi. Endi «hazilga ochaman» degan burj sahifasiga boshqacha qarasa bo'ladi: hazilning ham <b>odat</b>ga aylanadigan joyi bor.</p>
  <p>Fan bilan din bu yerda bir tomonda turibdi: biri «isbot yo'q» deydi, biri «eshigiga borma».</p>`},
 {lbl:D, h:"Egizak ajralgan kun", deep:true, html:`
  <p>Halol bo'laylik: o'rta asrda bu ikkisi <b>aralash</b> edi. Rasadxonalarga pul ko'pincha shoh fol istagani uchun berilgan. Beruniy munajjimlik darsligini ham yozgan, lekin boshqa joyda bu ishga ishonmasligini, folbinlarning xatolarini sanab o'tgan. <b>Ibn Sino</b> esa munajjimlik hukmlarini rad etib, alohida risola yozgan. Ulug'bek «Zij»ining oxirgi qismi ham tole'larga bag'ishlangan.</p>
  <p>Musulmon olimlari ilmni ikkiga ajratgan: <b>hisob</b> (vaqt, qibla, taqvim) — foydali; <b>hukm</b> (taqdir aytish) — asossiz va man qilingan. Buni ajratish oson bo'lmagan, chunki ikkisini bir odam qilardi.</p>
  <p>Keplerga ham maoshni fol uchun to'lashgan. U munajjimlikni «ahmoq qiz» deb atagan-u, lekin dono onasini, astronomiyani, aynan shu qiz boqyapti, deb qo'shgan.</p>
  <p>Bugun fol <b>telefonga</b> ko'chdi: «burjingizga mos», «sizni bugun kim eslayapti». Ko'pchiligi sizning kelajagingizni emas, <b>diqqatingiz va ma'lumotingizni</b> sotadi. Folbinga pul berib, qarzga botganlar ham kam emas.</p>`},
 {lbl:X, h:"Ertani kimga topshirasiz?", html:`
  <p>Folga ehtiyoj qayerdan chiqadi? Qo'rquvdan: ertaga nima bo'ladi? Bu tabiiy savol. Fol uni yopadi, <b>yolg'on bilan</b>. Tavakkul ham yopadi: natijani emas, <b>Egasini</b> bildirib.</p>
  ${AR("حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ")}
  <p><b>Ma'nosi:</b> Bizga Alloh kifoya, U naqadar yaxshi vakildir. <span class="src">— Oli Imron, 173</span></p>
  ${NM(38)}
  <p>Muhim qaror oldida turgan bo'lsangiz, ikki rakat <b>istixora</b> o'qing, bilganlardan maslahat oling, keyin qadam qo'ying. Yulduzlarga esa faqat go'zalligi uchun qarang.</p>`}
 ],
 quiz:[
  {q:"Forer talabalarga nima bergan edi?", o:["Har xil tahlil","Hammaga bir xil matn","Pul","Kitob"], a:1},
  {q:"Gazetadagi burj sanalari nega osmonga to'g'ri kelmaydi?", o:["Xato bosilgan","Yer o'qi chayqalib, osmon surilgan","Yulduzlar o'lgan","Oy to'sadi"], a:1},
  {q:"1985-yilgi tajribada munajjimlar qanday natija ko'rsatdi?", o:["100 foiz","Tasodif darajasida","90 foiz","Javob bermadi"], a:1},
  {q:"Munajjimlikni rad etib risola yozgan alloma?", o:["Ibn Sino","Ptolemey","Kepler","Forer"], a:0},
  {q:"Musulmon olimlari osmon ilmining qaysi qismini foydali degan?", o:["Taqdir aytishni","Vaqt, qibla va taqvim hisobini","Hech qaysini","Tush ta'birini"], a:1}],
 think:"Ertangi kun haqida sizni eng ko'p nima qo'rqitadi? Undan qaysi qismi sizning qo'lingizda, qaysisi emas?"
};
E[38]={ sim:{after:1,id:'aZodiac'}, share:{quote:"Yulduzlar yo'l ko'rsatadi, taqdir emas.", ar:"حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", mean:"«Bizga Alloh kifoya, U naqadar yaxshi vakildir» — Oli Imron, 173"} };

// ================= 39-dars =================
L[39]={ title:"Koinotning oxiri", parts:[
 {lbl:B1, h:"«Unga nima tayyorlading?»", html:`
  <p>Bir a'robiy Payg'ambarimiz (sollallohu alayhi vasallam) huzuriga kelib so'radi: «Qiyomat <b>qachon</b>?» Bugun ham eng ko'p so'raladigan savol: dunyo qachon tugaydi? Internetda sanalar to'la. U zot sana aytmadilar. Savolga savol bilan javob berdilar:</p>
  ${AR("مَا أَعْدَدْتَ لَهَا")}
  <p><b>Ma'nosi:</b> Unga nima tayyorlading? <span class="src">— Muslim, 2639</span></p>
  <p>A'robiy: «Alloh va Rasulining muhabbatini», dedi. «Sen <b>sevganlaring bilan</b> birgasan», dedilar. Shu savolni yonimizga olib, endi fan nima deyishini ko'raylik.</p>`},
 {lbl:KI, h:"Uch xil yakun", html:`
  <p>Koinot kengayyapti. Oxiri nima bo'lishi bitta noma'lumga bog'liq: <b>qorong'u energiya</b> qanday o'zini tutadi (31-dars)?</p>
  <ul><li><b>Katta sovuq.</b> U o'zgarmasa, kengayish davom etadi. Galaktikalar ko'zdan yo'qoladi, yulduzlar birin-ketin so'nadi. Hozircha eng ko'p kutilgani.</li>
  <li><b>Katta siqilish.</b> U kuchsizlanib, teskariga o'tsa, hammasi qaytib yig'iladi.</li>
  <li><b>Katta yirtilish.</b> U kuchayib ketsa, avval galaktikalar, keyin sayyoralar, oxirida atomlar uziladi.</li></ul>
  <p>Tajribada qorong'u energiyani o'zgartirib, koinotning taqdirini ko'ring. Hammasi milliardlab yildan keyingi gap: ertangi ishingizni bekor qilmang.</p>`},
 {lbl:KI, h:"Yaqinroq sanalar", html:`
  <ul><li><b>1 milliard yil</b> — Quyosh asta yorqinlashib, okeanlar bug'lanadi.</li>
  <li><b>5 milliard yil</b> — Quyosh qizil gigantga aylanadi (25-dars).</li>
  <li><b>100 trillion yil</b> — oxirgi qizil mittilar so'nadi. Osmon <b>qorong'i</b>.</li>
  <li>Aqlga sig'mas uzoq vaqtdan keyin qora tuynuklar ham bug'lanib tugashi mumkin.</li></ul>
  <p>Bu shuni bildiradiki, biz koinotning <b>yorug' davrida</b> yashayapmiz. Undan oldin yulduz yo'q edi, keyin ham bo'lmaydi. Hatto galaktikalarni ko'rib, tarixini o'qiy oladigan davr ham cheklangan: juda uzoq kelajakdagi kuzatuvchi boshqa galaktikalarni umuman ko'rmaydi va koinot kengayganini bilolmasligi mumkin.</p>`},
 {lbl:CH, h:"Kitob varag'idek", html:`
  ${AR("يَوْمَ نَطْوِي السَّمَاءَ كَطَيِّ السِّجِلِّ لِلْكُتُبِ ۚ كَمَا بَدَأْنَا أَوَّلَ خَلْقٍ نُّعِيدُهُ")}
  <p><b>Ma'nosi:</b> U kuni osmonni kitob sahifalarini o'ragandek o'raymiz. Dastlabki yaratishni qanday boshlagan bo'lsak, uni shunday qaytaramiz. <span class="src">— Anbiyo, 104</span></p>
  <p>Ba'zilar buni «Katta siqilish»ning isboti deydi. Ehtiyot bo'laylik: hozirgi o'lchovlar ko'proq cheksiz kengayishga moyil, ertaga o'zgarishi ham mumkin. Oyatni bir farazga bog'lasak, uni <b>farazning taqdiriga</b> sherik qilamiz.</p>
  <p>Muhimroq farq bor. Fizik oxirat haqida emas, hozirgi qonunlar <b>shu holicha davom etsa</b> nima bo'lishi haqida gapiradi. Qiyomat esa qonunlarni qo'ygan Zotning ularni to'xtatishi. Uning vaqtini fan ham, farishta ham bilmaydi: Jabroil (alayhissalom) so'raganda, javob «so'ralgan kishi so'ragandan bilimdonroq emas» bo'lgan (Buxoriy, 50).</p>`},
 {lbl:D, h:"Vaqt o'qi", deep:true, html:`
  <p>Nega choy soviydi-yu, o'zidan-o'zi isimaydi? Nega siniq piyola yig'ilib qolmaydi? Tartib tarqaladi, energiya yoyiladi. Fizikada buning nomi — <b>entropiya</b> ortishi. Koinot ham shunday: hamma joy bir xil haroratga yetsa, hech narsa sodir bo'lmaydi.</p>
  <p>Bu yerda katta savol yashiringan. Koinot asta tarqalayotgan bo'lsa, demak, u boshida <b>juda tartibli</b> bo'lgan. Fizik Rojer Penrouz hisoblab, bunday tartibning tasodifan chiqish ehtimoli tasavvurga sig'mas darajada kichik ekanini ko'rsatgan. Nega bunday bo'lgani ochiq savol.</p>
  <p>Cheksiz eski koinot allaqachon sovib bo'lgan bo'lardi. Hali issiq choy ichayotganimizning o'zi — uning <b>boshlanishi</b> borligiga ishora.</p>
  <p>DESI bergan ishora tasdiqlansa va qorong'u energiya zaiflashsa, jadvalimiz o'zgaradi. Har o'n yilda «koinotning oxiri» yangilanib turadi. Shuning uchun olim bu sahifani <b>qalamda</b> yozadi, siyohda emas.</p>`},
 {lbl:X, h:"Qo'lingizdagi ko'chat", html:`
  <p>Oxirzamon haqida o'ylagan odam ko'pincha qo'l siltaydi: «Baribir tugaydi-ku». Payg'ambarimiz (sollallohu alayhi vasallam) buning aksini o'rgatganlar: qiyomat qoim bo'layotganda birontangizning qo'lida <b>ko'chat</b> bo'lsa, ekib ulgurolsa, eksin (Buxoriy, «Al-adab al-mufrad», 479).</p>
  <p>Mevasini kim yeydi? Savol noto'g'ri. Ko'chat merosxo'rga emas, <b>Vorisga</b> topshiriladi:</p>
  ${AR("وَإِنَّا لَنَحْنُ نُحْيِي وَنُمِيتُ وَنَحْنُ الْوَارِثُونَ")}
  <p><b>Ma'nosi:</b> Albatta, Biz tiriltiramiz va o'ldiramiz. (Hammaga) voris ham Bizdirmiz. <span class="src">— Hijr, 23</span></p>
  ${NM(39)}
  <p>Yulduzlar so'nadi, siz bugun ekkan yaxshilik esa so'nmaydigan joyga ekiladi.</p>`}
 ],
 quiz:[
  {q:"Koinotning kelajagi asosan nimaga bog'liq?", o:["Oyga","Qorong'u energiyaga","Quyosh dog'lariga","Kometalarga"], a:1},
  {q:"Hozircha eng ko'p kutilayotgan yakun?", o:["Katta sovuq","Katta yirtilish","Portlash","Hech qachon o'zgarmaslik"], a:0},
  {q:"«Qiyomat qachon?» degan a'robiyga qanday javob berildi?", o:["Sana aytildi","«Unga nima tayyorlading?»","«Yaqinda emas»","Javob berilmadi"], a:1},
  {q:"Choy sovishi va koinot sovishini nima birlashtiradi?", o:["Entropiya ortishi","Magnit","Bosim","Rang"], a:0},
  {q:"Qiyomat bo'layotganda qo'lida ko'chat bo'lgan kishi nima qilsin?", o:["Tashlasin","Eksin","Sotsin","Yashirsin"], a:1}],
 think:"Mevasini ko'rmasligingizni bilsangiz ham, bugun qaysi ko'chatni ekardingiz?"
};
E[39]={ sim:{after:1,id:'aFate'}, share:{quote:"Yulduzlar so'nadi, bugun ekkan yaxshilik esa so'nmaydigan joyga ekiladi.", ar:"مَا أَعْدَدْتَ لَهَا", mean:"«(Qiyomatga) nima tayyorlading?» — Muslim, 2639"} };

// ================= 40-dars =================
L[40]={ title:"Arshi a'zim Robbi", parts:[
 {lbl:B1, h:"Yana o'sha osmon ostida", html:`
  <p>Tun tushdi. Qirq dars oldin osmonga besh daqiqa jim qarashga kelishgan edik. Yana chiqing. Osmon o'sha, bitta yulduz ham qo'shilmagan. Lekin <b>siz boshqasiz</b>.</p>
  <p>Endi anavi qizg'ish nuqta Betelgeyze ekanini, umri oxirlab qolganini bilasiz. Miltillamayotgani sayyora. Hulkar — chaqaloqlar to'dasi. Xira dog'ning nuri yo'lga chiqqanda odam yo'q edi. Qutb yulduziga qarab, qaysi kenglikda turganingizni aytasiz. Ilgari chiroyli edi. Endi <b>tanish</b>.</p>`},
 {lbl:KI, h:"Qirq darsning yo'li", html:`
  <p>${K(1,"Ochiq osmon")}dan boshladik. ${K(4,"Oy")} bilan vaqtni, ${K(6,"Qutb yulduzi")} bilan yo'lni o'rgandik. ${K(8,"Beruniy")} bilan Yerni o'lchadik, ${K(10,"Ulug'bek")} tepaligiga chiqdik, ${K(11,"Kepler")} bilan aylanani ellipsga almashtirdik.</p>
  <p>O'z oilamizni ziyorat qildik: ${K(14,"hisob yubormaydigan chiroq")}, ${K(16,"xira moviy nuqta")}, ${K(18,"quruq daryolar")}. Keyin yulduzning ${K(24,"tug'ilishi")} va ${K(25,"o'limi")}ni ko'rdik, ${K(27,"nur qaytmaydigan")} chegarada to'xtadik. ${K(28,"Somon yo'li")}dan chiqib, ${K(30,"eng qadimgi nur")}gacha bordik va o'zimizga qaytdik.</p>
  <p>Endi hammasini bitta harakatda bosib o'ting. Tajribada kaftingizdan boshlab, koinotning ko'rinadigan chegarasigacha uzoqlashing. Har qadam <b>o'n marta</b> kattaroq. Bor-yo'g'i yigirma yetti qadam ekan!</p>`},
 {lbl:KI, h:"O'rtadagi mavjudot", html:`
  <p>Atom sizdan qancha kichik bo'lsa, yulduz sizdan taxminan shuncha marta katta. Odam <b>eng kichik va eng katta</b> orasida, o'rtaga yaqin joyda turibdi: ikkala tomonga ham qaray oladi.</p>
  <p>Va yana bir narsa. Koinotdagi modda ichida o'z-o'ziga qarab «bu nima?» deb so'ray oladigani, biz bilgancha, juda kam. Yulduz o'zini bilmaydi. Galaktika o'zining go'zalligidan bexabar. Kalsiysi yulduz yuragida pishgan <b>siz</b> esa ko'z ochib, hayron bo'ldingiz.</p>
  <p>Hayrat — kitobning boshida ham, oxirida ham turgan so'z. Bilim uni o'ldirmadi, <b>chuqurlashtirdi</b>.</p>`},
 {lbl:CH, h:"Ko'rinadigan chegara", html:`
  <p>Eng katta teleskop ham bir joyda to'xtaydi: nuri bizgacha yetib ulgurmagan hudud. Uning narisi bor, lekin <b>ko'rinmaydi</b>. Fan halol: «Koinot cheklimi, cheksizmi, bilmaymiz», deydi.</p>
  <p>Vahiy bu yerda bizga yangi so'zlar beradi: yetti osmon, Kursiy, <b>Arsh</b>. Ularni xaritadagi galaktikalarga tenglashtirmaymiz. «Birinchi osmon falon yorug'lik yili» degan gaplar — taxmin. Rivoyatda yetti osmon Kursiy oldida cho'lga tashlangan <b>uzukdek</b>, Kursiy ham Arsh oldida shunday, deyilgan (muhaddislar uni turli yo'llar bilan quvvatlagan). Qanday ekanini Alloh biladi. Biz uzukni ham ko'rib tugata olmadik.</p>
  <p>Teleskop <b>yaratilganni</b> ko'rsatadi. Yaratgan haqida u guvohlik beradi, lekin Uni topib bermaydi. Uzoqqa qarab emas, <b>chuqurroq</b> qarab topiladi.</p>`},
 {lbl:D, h:"Sizga qolgan osmon", deep:true, html:`
  <p>Bu kitobdagi ba'zi raqamlar bir necha yilda eskiradi: oylar soni, sayyoralar soni, eng uzoq galaktika. Shunday bo'lishi kerak. Ochiq qolgan savollar ham sizniki:</p>
  <ul><li>qorong'u modda nima?</li><li>To'qqizinchi sayyora bormi?</li><li>muz ostidagi okeanlarda biror narsa tirikmi?</li><li>koinot nega ikki xil tezlik ko'rsatyapti?</li></ul>
  <p>Teleskop olish shart emas. <b>Durbin</b> bilan Yupiterning to'rt oyi, Oy kraterlari, Hulkar va Andromeda ko'rinadi. Taqvimingizga yozib qo'ying: <b>12–13-avgust</b> va <b>13–14-dekabr</b> — meteor yomg'irlari, <b>2029-yil 13-aprel</b> — Apofis, <b>2030-yil 1-iyun</b> — Toshkentda Quyoshning yarmidan ko'pi tutiladi (faqat maxsus ko'zoynak bilan!), <b>2061-yil</b> — Galley kometasi.</p>
  <p>Oxirgisini nevarangizga aytib qo'ying. Osmon — <b>meros</b> qilib qoldirsa bo'ladigan yagona narsaki, bo'lishganda kamaymaydi.</p>
  <p>Samarqandda bir hukmdor taxtdan ko'ra osmonni yaxshiroq ko'rgan edi. Taxti qolmadi, <b>jadvali qoldi</b>.</p>`},
 {lbl:X, h:"Kitobning oxirgi so'zi", html:`
  <p>Birinchi darsda Ibn Abbos (roziyallohu anhumo) ko'rgan kechani eslagan edik: Payg'ambarimiz (sollallohu alayhi vasallam) osmonga qarab, Oli Imron oyatlarini o'qidilar. O'sha oyatning <b>davomi</b> — osmonga qaragan har bir odamning xulosasi:</p>
  ${AR("وَيَتَفَكَّرُونَ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ رَبَّنَا مَا خَلَقْتَ هَٰذَا بَاطِلًا سُبْحَانَكَ فَقِنَا عَذَابَ النَّارِ")}
  <p><b>Ma'nosi:</b> Ular osmonlar va yerning yaratilishini tafakkur qiladilar: «Robbimiz! Buni behuda yaratmading. Sen poksan. Bizni do'zax azobidan saqla». <span class="src">— Oli Imron, 191</span></p>
  <p>Yuragingiz siqilganda ham osmonning Egasini chaqiring. U zot qayg'u paytida shunday derdilar:</p>
  ${AR("لاَ إِلَهَ إِلاَّ اللَّهُ الْعَظِيمُ الْحَلِيمُ، لاَ إِلَهَ إِلاَّ اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ")}
  <p><b>Ma'nosi:</b> Ulug' va Halim Allohdan o'zga iloh yo'q. Ulug' Arshning Robbi Allohdan o'zga iloh yo'q. <span class="src">— Buxoriy, 6346</span></p>
  ${NM(40)}
  ${AR("حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ")}
  <p><b>Ma'nosi:</b> Menga Alloh kifoya, Undan o'zga iloh yo'q. Ungagina suyandim. U ulug' Arshning Robbidir. <span class="src">— Tavba, 129</span></p>
  <p>Kitobni yoping. Chiroqni o'chiring. Va tashqariga chiqing: asl kitob <b>ochiq turibdi</b>.</p>`}
 ],
 quiz:[
  {q:"Odam kattaligi bo'yicha qayerda turadi?", o:["Eng kichik","Atom bilan yulduz orasida, o'rtaga yaqin","Eng katta","Yulduzdan katta"], a:1},
  {q:"Koinotning ko'rinadigan chegarasi nima?", o:["Devor","Nuri bizga yetib ulgurgan hudud chegarasi","Quyosh tizimi","Somon yo'li cheti"], a:1},
  {q:"Arsh va Kursiyni galaktikalar bilan tenglashtirsa bo'ladimi?", o:["Ha","Yo'q, ularning qandayligini Alloh biladi","Faqat Kursiyni","Teleskop ko'rsatgan"], a:1},
  {q:"Durbin bilan nimani ko'rish mumkin?", o:["Yupiterning to'rt oyini","Qora tuynukni","Pulsar aylanishini","Hech narsani"], a:0},
  {q:"«Robbimiz! Buni behuda yaratmading» — qaysi oyat?", o:["Oli Imron, 191","Mulk, 5","Rahmon, 33","Fotiha, 2"], a:0}],
 think:"Bu kitobdan keyin osmonga qaraganingizda birinchi bo'lib nima xayolingizga keladi? Uni bir yaqiningizga ko'rsatib bering."
};
E[40]={ sim:{after:1,id:'aZoom'}, share:{quote:"Kitobni yoping. Tashqariga chiqing: asl kitob ochiq turibdi.", ar:"رَبَّنَا مَا خَلَقْتَ هَٰذَا بَاطِلًا سُبْحَانَكَ", mean:"«Robbimiz! Buni behuda yaratmading, Sen poksan» — Oli Imron, 191"} };

Object.assign(AST.KEY,{
 34:"Raketa havoni emas, o'z gazini itaradi; orbitada qolish uchun balandlik emas, yon tezlik kerak.",
 35:"GPS signal kechikishidan masofa topadi; yo'ldosh sizni bilmaydi, u faqat vaqt va joyini aytadi.",
 36:"Oyda 12 kishi yurgan; «Armstrong azon eshitgan» degan gap esa yolg'on, uning o'zi rad etgan.",
 37:"Orbitada tortishish bor: kosmonavt stansiya bilan birga doim tushib yurgani uchun vaznsiz.",
 38:"Burjlar tekshiruvdan o'tmagan; osmon hisobi — ilm, taqdir aytish — asossiz va man qilingan.",
 39:"Koinotning kelajagi qorong'u energiyaga bog'liq; vaqtini so'rashdan ko'ra tayyorgarlik muhim.",
 40:"Teleskop yaratilganni ko'rsatadi; osmonga qarashning xulosasi: «Buni behuda yaratmading»."
});
AST.SECSUM[5]="Oxirgi bo'limda inson osmonga qo'l cho'zdi. Raketa yukini tashlab yuksaldi, yo'ldosh yerdagi o'rnimizni topdi, Oyda iz qoldi, vaznsizlikda og'irlikning ne'mat ekani bilindi. Folbinlikni hisobdan ajratdik, soxta azon hikoyasi va «oyat raketa haqida» degan gaplarni ham halol ko'rib chiqdik. Koinot oxirida esa sana emas, ko'chat topdik. Qaviy, Raqib, Shakur, Latif, Vakil, Voris va ulug' Arshning Robbi. Qirq dars tugadi. Osmon hali ham o'sha yerda, endi u sizga tanish.";

Object.assign(AST.PLUS,{
 34:{qiyos:`<p>Uzoq safarga suv ko'tarib chiqdingiz. Yo'l uzaysa, ko'proq suv kerak, og'ir suvni ko'tarish uchun esa yana ko'proq ichasiz. Bo'shagan idishlarni tashlab borsangiz, yetib borasiz.</p><p><b>Qiyos qayerda tugaydi:</b> yo'lda quduq topsangiz, suv olasiz. Raketaga esa yo'lda deyarli hech kim yonilg'i quymaydi.</p>`,
  masala:[
   {q:"Raketa 2900 tonna, qaytgan kapsula 5 tonna. Necha foiz?", a:"≈ 0,17 foiz."},
   {q:"7,8 km/s tezlikda Toshkent–Samarqand (300 km) necha soniya?", a:"≈ 38 soniya."},
   {q:"Orbita uzunligi 42 600 km. 7,8 km/s da bir aylanish?", a:"≈ 5460 soniya = 91 daqiqa."}]},
 35:{qiyos:`<p>Adashib qoldingiz. Bitta odam: «Masjiddan 2 kilometrdasiz», deydi. Ikkinchisi: «Bozordan 3 kilometr». Uchinchisi: «Ko'prikdan 1 kilometr». Uchala doira bitta joyda kesishadi.</p><p><b>Qiyos qayerda tugaydi:</b> odamlar yo'l chetida turadi. Yo'ldoshlar esa soniyasiga 4 kilometr uchib yurib, har lahza yangi joyini aytadi.</p>`,
  masala:[
   {q:"Signal 20 200 km dan qancha vaqtda keladi?", a:"≈ 0,067 soniya."},
   {q:"Soat 1 mikrosoniya xato. Masofa xatosi?", a:"300 metr."},
   {q:"38 mikrosoniya × 300 m = ?", a:"11 400 m: kuniga 11 km dan ortiq."}]},
 36:{qiyos:`<p>Musobaqada marrani bitta odam kesib o'tadi. Uni esa oshpaz, murabbiy, haydovchi, tikuvchi olib keladi. Oydagi iz ham bitta etikniki, qadam 400 ming kishiniki.</p><p><b>Qiyos qayerda tugaydi:</b> musobaqada yutqazsangiz, keyingi yil bor. Bu yerda esa ikkinchi imkon bo'lmasligi mumkin edi.</p>`,
  masala:[
   {q:"Oydagi tortishish 1,6 m/s². 1,2 m balanddan bolg'a necha soniyada tushadi (√(2h/g))?", a:"≈ 1,2 soniya."},
   {q:"1969 dan 2026 gacha necha yil?", a:"57 yil. Oxirgi qo'nishdan (1972) — 54 yil."},
   {q:"Skafandr 80 kg. Oyda qancha tortadi?", a:"≈ 13 kg."}]},
 37:{qiyos:`<p>Lift arqoni uzildi (filmda!). Ichidagi odam, uning telefoni va to'kilgan choyi birga tushadi. Bir-biriga nisbatan hammasi suzadi.</p><p><b>Qiyos qayerda tugaydi:</b> lift uch soniyada yerga uriladi. Stansiya yigirma sakkiz yildan beri tushyapti va yetib bormayapti.</p>`,
  masala:[
   {q:"Yer radiusi 6371 km. 400 km balandda tortishish: (6371/6771)² = ?", a:"0,885: Yernikining 89 foizi."},
   {q:"Bir aylanish 92 daqiqa. Sutkada nechta?", a:"1440 ÷ 92 ≈ 15,6: 16 ga yaqin tong."},
   {q:"Suyak oyiga 1,2 foiz kamaysa, 6 oyda?", a:"≈ 7 foiz: keksalikdagi bir necha yillik yo'qotishdek."}]},
 38:{qiyos:`<p>Dorixonada hamma shishaga bitta hap solib, ustiga o'n ikki xil yorliq yopishtirishgan. Har kim o'z yorlig'ini o'qib, «aynan menga» deydi.</p><p><b>Qiyos qayerda tugaydi:</b> hapni laboratoriyada bir kunda tekshirasiz. Folga ishongan esa ko'pincha tekshirishni xohlamaydi.</p>`,
  masala:[
   {q:"Tortish m/r² ga bog'liq. Doya 70 kg, 0,3 m da: 70/0,09 = ?", a:"≈ 780 birlik."},
   {q:"Mars 6,4 × 10²³ kg, 10¹¹ m da: 6,4 × 10²³ ÷ 10²² = ?", a:"64 birlik: doyanikidan 12 marta kam."},
   {q:"Uch javobdan birini tasodifan topish ehtimoli?", a:"33 foiz: tajribadagi munajjimlar shu atrofda topgan."}]},
 39:{qiyos:`<p>Osmonga otilgan to'p: yo qaytadi, yo zo'rg'a ketib qoladi, yo dvigateli bo'lsa, tezlashadi. Koinot ham shu uchtadan biri. Biz to'pning birinchi lahzasini ko'rib turibmiz.</p><p><b>Qiyos qayerda tugaydi:</b> to'pni siz otgansiz va maydon chetida turibsiz. Koinotning cheti ham, tashqarisi ham bizga ma'lum emas.</p>`,
  masala:[
   {q:"Quyosh har 1 mlrd yilda ≈ 10 foiz yorqinlashadi. 5 mlrd yilda necha marta (1,1⁵)?", a:"≈ 1,6 marta."},
   {q:"Yulduzlar davri 100 trln yil, biz 13,8 milliardinchi yildamiz. Necha foizi o'tgan?", a:"0,014 foiz: juda erta tong."},
   {q:"Odam umri 80 yil. Koinot yoshining qancha qismi?", a:"≈ 1/170 000 000."}]},
 40:{qiyos:`<p>Kutubxonaga kirgan chaqaloq ranglarga quvonadi. Harf tanigan bola so'z o'qiydi. Kattasi muallifni sog'inadi. Osmon ham shunday: chiroy, ilm, <b>sog'inch</b>.</p><p><b>Qiyos qayerda tugaydi:</b> kitobni o'qib tugatsa bo'ladi. Bu kitobni esa hech kim tugatmagan.</p>`,
  masala:[
   {q:"Odam 10⁰ m, ko'rinadigan koinot ≈ 10²⁷ m. Orasida necha marta «o'n barobar» bor?", a:"27 ta."},
   {q:"Atom 10⁻¹⁰ m, Quyosh 10⁹ m. Odam ikkisidan necha «qadam» narida?", a:"10 va 9: deyarli o'rtada."},
   {q:"Har kecha 5 daqiqa osmonga qarasangiz, bir yilda?", a:"≈ 30 soat: butun bir kundan ortiq tafakkur."}]}
});
Object.assign(BIB,{
  goddard:"R. Goddard, «A Method of Reaching Extreme Altitudes», 1919; The New York Times, 1920-yil 13-yanvar va 1969-yil 17-iyul.",
  tsiolk:"K. Tsiolkovskiy, reaktiv asboblar bilan fazoni tadqiq etish, 1903.",
  transitS:"W. Guier, G. Weiffenbach, «Genesis of Satellite Navigation», 1998.",
  ashby:"N. Ashby, GPS va nisbiylik, Living Reviews in Relativity, 2003.",
  apollo11:"NASA, «Apollo 11» parvoz jurnali; A. Chaikin, «A Man on the Moon», 1994.",
  elbaz:"NASA tarix bo'limi, Foruq al-Boz bilan suhbat, 2009.",
  armstr:"J. Hansen, «First Man» (Armstrong tarjimai holi), 2005: azon haqidagi rivoyatning rad etilishi.",
  artemis2:"NASA, Artemis II (2026-yil 1–10-aprel) va Artemis III–IV rejalari, 2026-yil dekabr holati.",
  nasabody:"NASA Human Research Program: vaznsizlikning tanaga ta'siri.",
  salyut7:"D. Portree, «Mir Hardware Heritage», NASA, 1995: Salyut-7 ni tiklash, 1985.",
  muszaf:"Malayziya, «Xalqaro kosmik stansiyada ibodat qilish bo'yicha qo'llanma», 2007.",
  forer:"B. Forer, shaxsiy tasdiqlash xatosi haqidagi tajriba, 1949.",
  carlson:"S. Carlson, munajjimlikning ikki tomonlama ko'r tekshiruvi, Nature, 1985.",
  salibaAs:"G. Saliba, «A History of Arabic Astronomy», 1994; Ibn Sinoning munajjimlik hukmlarini rad etishi.",
  adamsL:"F. Adams, G. Laughlin, o'layotgan koinot: uzoq kelajak, 1997.",
  penroseE:"R. Penrose, «The Emperor's New Mind», 1989.",
  adabmuf:"Imom Buxoriy, «Al-adab al-mufrad», 479-hadis."
});
AST.BIBKEYS.push('goddard','tsiolk','transitS','ashby','apollo11','elbaz','armstr','artemis2','nasabody','salyut7','muszaf','forer','carlson','salibaAs','adamsL','penroseE','adabmuf');
Object.assign(AST.SOURCES,{
 34:[["quran","Rahmon, 33; Hud, 66"],["ibnkasir"],["goddard"],["tsiolk"]],
 35:[["quran","Nahl, 16; Ahzob, 52"],["transitS"],["ashby"]],
 36:[["quran","Inshiqoq, 18–19; Sho'ro, 23"],["ibnkasir"],["apollo11"],["elbaz"],["armstr"],["artemis2"]],
 37:[["quran","Mulk, 15; Sho'ro, 19"],["ibnkasir"],["nasabody"],["salyut7"],["muszaf"]],
 38:[["quran","Luqmon, 34; Oli Imron, 173"],["muslim","2230-hadis"],["forer"],["carlson"],["salibaAs"]],
 39:[["quran","Anbiyo, 104; Hijr, 23"],["muslim","2639-hadis"],["bukhari","50-hadis"],["adabmuf"],["adamsL"],["penroseE"],["desi"]],
 40:[["quran","Oli Imron, 191; Tavba, 129"],["bukhari","6346-hadis"],["ibnkasir"],["openastro"]]
});
AST.GLOSS.push(
 ["Munajjimlik","Yulduzlarga qarab taqdir aytish da'vosi; astronomiyadan farqli, tasdiqlanmagan. (Astronomiya, 38)"],
 ["Raketa bosqichi","Yonilg'isi tugagach tashlab yuboriladigan qism. (Astronomiya, 34)"],
 ["Vaznsizlik","Erkin tushishda tayanchga bosim yo'qolishi; tortishish yo'qligi emas. (Astronomiya, 37)"]
);
})();
