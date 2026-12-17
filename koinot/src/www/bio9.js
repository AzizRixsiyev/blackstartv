// Biologiya va tibbiyot — VI bo'lim: Shifo va tibbiyot (46–50-darslar)
(function(){
const B1="Boshlanishi", BI="Tibbiyot", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=BIO.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const L=BIO.LESSONS, E=BIO.EXTRAS;
const MED=`<p class="note">Bu dars tibbiyot qanday ishlashini tushuntiradi, davolanish bo'yicha maslahat emas. Kasallik, parhez, ro'za va davolanish masalalarida shifokor bilan maslahatlashing.</p>`;
Object.assign(BIO.NAMES,{
  46:["الْمُجِيبُ","Al-Mujib","Duolarga javob beruvchi, chorasiz qolganning chaqirig'ini eshituvchi"],
  47:["الرَّزَّاقُ","Ar-Razzoq","Barcha jonzotlarga rizq beruvchi"],
  48:["الرَّءُوفُ","Ar-Rauf","Bandalariga o'ta mehribon, ularga yengillikni xohlovchi"],
  49:["الْحَقُّ","Al-Haqq","Haq, borligi va so'zi rost bo'lgan Zot"],
  50:["الْبَاعِثُ","Al-Bois","O'liklarni qayta tiriltiruvchi"]
});

// ================= 46: Birinchi yordam =================
L[46]={ title:"Birinchi yordam: hayotni saqlash", parts:[
 {lbl:B1, h:"To'rt daqiqa", html:`
  <p>Ko'chada bir kishi yiqildi. Atrofga odamlar to'plandi, kimdir telefonda suratga olyapti, kimdir «tez yordamni chaqiringlar» deb baqiryapti. Hech kim nima qilishni bilmaydi. Bu vaqtda uning yuragi to'xtagan bo'lsa, miyasi kislorodsiz qolmoqda va har daqiqa qimmat.</p>
  <p>Tez yordam mashinasi bir necha daqiqadan keyin keladi. Shu daqiqalarda nima bo'lishi esa atrofdagi oddiy odamlarga bog'liq. Bugun hech qanday asbobsiz, ikki qo'l bilan hayotni qanday saqlab qolish mumkinligini o'rganamiz.</p>`},
 {lbl:BI, h:"Yurak to'xtaganda", html:`
  <p>Miya kislorodga eng sezgir a'zo (24-dars): qon kelmay qolsa, bir necha soniyada odam hushidan ketadi, bir necha daqiqadan keyin esa miya hujayralari halok bo'la boshlaydi. Shuning uchun yurak to'xtaganda asosiy vazifa — yurak o'rniga qonni haydash. Bu <b>yurak-o'pka reanimatsiyasi</b> (YO'R) deyiladi.</p>
  <p>Tartib oddiy. Avval xavfsizlikni tekshiring (yo'l, tok, olov). Odamni yelkasidan silkitib, baland ovozda chaqiring. Javob bermasa va normal nafas olmasa — darhol tez yordamni chaqiring (O'zbekistonda <b>103</b>, yagona xizmat <b>112</b>) yoki birovga chaqirtiring, telefonni karnay rejimiga qo'ying. So'ng ko'krak qafasining o'rtasiga ikki kaftni ustma-ust qo'yib, qo'llarni tik tutib, kuchli va tez bosing: <b>daqiqasiga 100–120 marta</b>, taxminan <b>5–6 sm</b> chuqurlikda, har bosishdan keyin ko'krakni to'liq qaytishiga imkon bering. Tez yordam kelguncha yoki odam o'ziga kelguncha to'xtamang.</p>
  <p>O'rgatilmagan odam faqat ko'krakni bosishi mumkin — bu ham hayot saqlaydi. Quyidagi tajribada to'g'ri sur'atni his qilib ko'ring.</p>`},
 {lbl:BI, h:"Boshqa favqulodda holatlar", html:`
  <p>Ko'rganingizdek, to'g'ri sur'atni ushlab turish oson emas — mashhur qo'shiqlarning ritmi yordam beradi, mashq esa undan ham ko'proq. Boshqa holatlar uchun asosiy qoidalar:</p>
  <p><b>Bo'g'ilish</b> (ovqat tiqilib, odam gapira olmaydi, yo'tala olmaydi): orqasiga turib, kurak orasiga kaft bilan 5 marta uring; yordam bermasa — orqadan quchoqlab, kindikdan yuqoriga mushtni qo'yib, ichkariga va yuqoriga keskin 5 marta torting. <b>Kuchli qon ketish</b>: toza mato bilan yaraga qattiq bosing va bosishni to'xtatmang. <b>Kuyish</b>: kuygan joyni 20 daqiqa salqin oqar suv ostida tuting; yog', tish pastasi yoki muz surmang. <b>Insult belgilari</b>: yuzning bir tomoni osilib qolsa, bir qo'l kuchsizlansa, nutq buzilsa — vaqtni yozib oling va darhol tez yordam chaqiring: insultda har daqiqa muhim.</p>
  <p>Hushsiz, lekin normal nafas olayotgan odamni yonboshiga yotqizing, boshini biroz orqaga egib — shunda til va qusuq nafas yo'lini to'smaydi.</p>`},
 {lbl:CH, h:"Bir jonni qutqarish", html:`
  <p>Eng yaxshi tayyorlangan reanimatsiya ham har doim muvaffaqiyatli bo'lmaydi: kasalxonadan tashqarida yurak to'xtaganlarning ko'pchiligi tirik qolmaydi. Lekin atrofdagilar darhol yordam bergan holatlarda omon qolish ehtimoli bir necha barobar oshadi. Natija bizning qo'limizda emas, harakat esa — qo'limizda.</p>
  ${AR("وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا")}
  <p><b>Ma'nosi:</b> Kim bir jonni tiriltirsa (o'limdan qutqarsa), go'yo barcha odamlarni tiriltirgan bo'ladi. <span class="src">— Moida, 32</span></p>
  <p>Ulamolar «tiriltirish»ni o'limdan qutqarish, halokatdan saqlash deb izohlaganlar. Yiqilgan odamga yugurib borgan har bir kishi shu oyatning amaliy ma'nosini bajaradi.</p>`},
 {lbl:D, h:"Defibrillyator", deep:true, html:`
  <p>Yurak to'xtashining ko'p holatlarida yurak butunlay jim emas, balki tartibsiz titraydi (fibrillyatsiya) va qonni hayday olmaydi. <b>Avtomatik tashqi defibrillyator</b> (ATD) yurak ritmini o'zi tahlil qiladi va kerak bo'lsa, elektr toki bilan uni «qayta ishga tushirishga» harakat qiladi. U ovozli ko'rsatmalar beradi, shuning uchun o'rgatilmagan odam ham ishlata oladi.</p>
  <p>Ko'p mamlakatlarda ATDlar aeroport, vokzal, savdo markazlari va stadionlarda o'rnatilgan. Ko'krak bosish qonni harakatda ushlab turadi, defibrillyator esa ritmni tiklashga yordam beradi — ikkalasi birga eng yaxshi natija beradi. Birinchi yordam kurslari ko'pincha bir kunda o'tiladi va qizil yarim oy jamiyatlari ham o'tkazadi.</p>`},
 {lbl:X, h:"Javob beruvchi Zot", html:`
  <p>To'rt daqiqadan boshlab, yurak to'xtaganda nima qilishni, bo'g'ilish, qon ketish, kuyish va insultdagi qoidalarni ko'rdik.</p>
  <p>Favqulodda holatda odam ikki ishni qiladi: qo'lidan kelganini qiladi va duo qiladi. Chorasiz qolganning chaqirig'iga javob beruvchi Zotning ismi:</p>
  ${NM(46)}
  ${AR("أَمَّن يُجِيبُ الْمُضْطَرَّ إِذَا دَعَاهُ وَيَكْشِفُ السُّوءَ")}
  <p><b>Ma'nosi:</b> Yoki chorasiz qolgan kishi duo qilganda unga javob beradigan va yomonlikni ketkazadigan Zotmi? <span class="src">— Naml, 62</span></p>
  <p>Telefoningizga 103 va 112 raqamlarini saqlang va oila a'zolaringiz bilan birga birinchi yordam kursiga yoziling.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Kattalarda ko'krakni bosish sur'ati qancha bo'lishi kerak?", o:["Daqiqasiga 30–40","Daqiqasiga 60","Daqiqasiga 100–120","Daqiqasiga 200"], a:2},
  {q:"O'zbekistonda tez tibbiy yordam raqami qaysi?", o:["101","102","103","104"], a:2},
  {q:"Kuyganda birinchi nima qilinadi?", o:["Yog' surtiladi","20 daqiqa salqin oqar suv ostida tutiladi","Muz qo'yiladi","Tish pastasi surtiladi"], a:1},
  {q:"Hushsiz, lekin normal nafas olayotgan odamni qanday yotqizish kerak?", o:["Chalqancha, boshi ostiga yostiq","Yonboshiga","Qorni bilan","O'tirg'izib"], a:1},
  {q:"«Kim bir jonni tiriltirsa, go'yo barcha odamlarni tiriltirgandek» — qaysi oyat?", o:["Moida, 32","Naml, 62","Baqara, 195","Isro, 82"], a:0}],
 think:"Ko'pchilik favqulodda holatda xato qilishdan qo'rqib, hech narsa qilmaydi. Nima uchun yurak to'xtaganda «hech narsa qilmaslik» eng katta xato?"
};
E[46]={ sim:{after:1,id:'cpr'}, share:{quote:"Yurak to'xtaganda atrofdagilarning ikki qo'li — tez yordam kelguncha yagona umid.", ar:"وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا", mean:"«Kim bir jonni tiriltirsa, go'yo barcha odamlarni tiriltirgandek» — Moida, 32"} };

// ================= 47: Ovqatlanish =================
L[47]={ title:"Ovqatlanish: rizq va o'lchov", parts:[
 {lbl:B1, h:"Ko'p, lekin to'yimsiz", html:`
  <p>Insoniyat tarixining ko'p qismida asosiy muammo — ovqat yetishmasligi edi. Bugun dunyoning ko'p joyida teskari muammo: ovqat ko'p, lekin uning sifati past. Bir paytning o'zida milliardlab odam ortiqcha vaznga ega va yana yuz millionlab odam to'yib ovqat yemaydi.</p>
  <p>Tana nima yeyishimizdan quriladi: har bir hujayra, har bir oqsil, har bir suyak. Bugun to'g'ri ovqatlanishning ilmiy asoslarini va Qur'ondagi o'lchov qoidasini ko'ramiz.</p>`},
 {lbl:BI, h:"Ovqat nimadan iborat", html:`
  <p>Ovqatning asosiy qismlari: <b>uglevodlar</b> — energiya manbai (non, guruch, meva); <b>oqsillar</b> — qurilish materiali (go'sht, tuxum, dukkaklilar, sut); <b>yog'lar</b> — energiya zaxirasi va hujayra devorlari uchun kerak; <b>vitamin va minerallar</b> — fermentlar ishi uchun oz miqdorda, lekin juda zarur (4-dars); <b>tola</b> (kletchatka) — ichak bakteriyalari uchun ozuqa (21-dars); va <b>suv</b>.</p>
  <p>Oddiy va eslab qolish oson qoida — <b>«sog'lom likopcha»</b>: likopchaning yarmi sabzavot va mevalar, chorak qismi to'liq donli mahsulotlar (qora non, guruch, grechka), chorak qismi oqsil (baliq, parranda, dukkaklilar, tuxum). Ichimlik — suv.</p>
  <p>Jahon sog'liqni saqlash tashkiloti (JSST) erkin qandni kunlik energiyaning 10 foizidan kam, imkon bo'lsa 5 foizidan kam (taxminan 25 g, 6 choy qoshiq) bo'lishini, tuzni kuniga 5 g dan (bir choy qoshiqdan) kam iste'mol qilishni tavsiya etadi. Quyidagi tajribada mashhur ichimliklarda qancha qand borligini ko'ring.</p>`},
 {lbl:BI, h:"Yashirin qand va tuz", html:`
  <p>Ko'rdingizki, bitta shirin ichimlik kunlik qand me'yorini oshirib yuborishi mumkin. Suyuq qand ayniqsa xavfli: u to'yish hissini bermaydi, qonga tez so'riladi va insulinni keskin ko'taradi (34-dars). Qadoqlangan sharbat, shirin choy va «energetik» ichimliklar ham bundan mustasno emas.</p>
  <p>Tuzning ko'p qismi tuzdondan emas, tayyor mahsulotlardan keladi: kolbasa, chipslar, tuzlangan bodring, tayyor sous va bulonlar. Ortiqcha tuz qon bosimini oshiradi (33-dars). Yorliqdagi «natriy» miqdorini 2,5 ga ko'paytirsangiz, taxminan tuz miqdori chiqadi.</p>
  <p>Ko'p parhezlar keladi va ketadi, lekin ilm uzoq yillar davomida bir xil asosni tasdiqlaydi: ko'proq sabzavot, meva, dukkaklilar va to'liq donlar; kamroq qand, tuz va qayta ishlangan go'sht; va — eng muhimi — <b>me'yor</b>.</p>`},
 {lbl:CH, h:"Yenglar, ichinglar, isrof qilmanglar", html:`
  <p>Ovqatlanish ilmi hali ham ko'p savollarga aniq javob bera olmaydi: har bir odamning tanasi, ichak bakteriyalari va genlari boshqacha va bir xil ovqatga turlicha javob beradi. Lekin bir qoida deyarli hamma uchun to'g'ri: ortiqcha yeyish zarar.</p>
  ${AR("وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا ۚ إِنَّهُ لَا يُحِبُّ الْمُسْرِفِينَ")}
  <p><b>Ma'nosi:</b> Yenglar, ichinglar, isrof qilmanglar. Albatta, U isrof qiluvchilarni sevmaydi. <span class="src">— A'rof, 31</span></p>
  <p>Payg'ambarimiz: «Odam bolasi qornidan yomonroq idishni to'ldirmagan. Odam bolasiga belini tutib turadigan bir necha luqma kifoya. Agar albatta (ko'proq yeyish) kerak bo'lsa, uchdan biri taomi, uchdan biri ichimligi, uchdan biri nafasi uchun», deganlar (Termiziy 2380, Ibn Moja 3349).</p>`},
 {lbl:D, h:"Yorliqni o'qish", deep:true, html:`
  <p>Qadoqdagi yorliqda odatda 100 g mahsulotdagi energiya (kkal), oqsil, yog', uglevod (shu jumladan qand) va tuz yoki natriy yoziladi. Taxminiy mo'ljal: 100 g da 22,5 g dan ortiq qand — ko'p, 5 g dan kam — oz; 1,5 g dan ortiq tuz — ko'p, 0,3 g dan kam — oz.</p>
  <p>Tarkib ro'yxati miqdor kamayishi tartibida yoziladi: birinchi o'rinda qand yoki un tursa, mahsulotning asosiy qismi shu. Qand ko'pincha turli nomlar ostida yashirinadi: glyukoza-fruktoza siropi, dekstroza, maltoza, sharbat konsentrati.</p>`},
 {lbl:X, h:"Rizq beruvchi", html:`
  <p>Ko'p, lekin to'yimsiz ovqatdan boshlab, ovqat qismlarini, sog'lom likopchani, yashirin qand va tuzni hamda me'yor qoidasini ko'rdik.</p>
  <p>Har bir luqma — rizq. Barcha jonzotlarga rizq beruvchi Zotning ismi:</p>
  ${NM(47)}
  ${AR("إِنَّ اللَّهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ")}
  <p><b>Ma'nosi:</b> Albatta, Allohning O'zi rizq beruvchi, quvvat egasi, mustahkamdir. <span class="src">— Zoriyot, 58</span></p>
  <p>Bir hafta shirin ichimliklar o'rniga suv iching va har ovqatda likopchaning yarmini sabzavotga bering.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"«Sog'lom likopcha»ning yarmi nima bo'lishi kerak?", o:["Non","Go'sht","Sabzavot va mevalar","Shirinlik"], a:2},
  {q:"JSST kuniga qancha tuzdan kam iste'mol qilishni tavsiya etadi?", o:["5 g","15 g","25 g","50 g"], a:0},
  {q:"Suyuq qand nima uchun ayniqsa zararli?", o:["To'yish hissini bermaydi va qonga tez so'riladi","Unda vitamin ko'p","U suyakni mustahkamlaydi","Zarari yo'q"], a:0},
  {q:"Tola (kletchatka) asosan kimga ozuqa bo'ladi?", o:["Ichak bakteriyalariga","Miyaga","Suyakka","Teriga"], a:0},
  {q:"«Yenglar, ichinglar, isrof qilmanglar» — qaysi oyat?", o:["A'rof, 31","Zoriyot, 58","Baqara, 172","Toha, 81"], a:0}],
 think:"Isrof faqat ortiqcha yeyishmi? Ovqatni tashlab yuborish, keraksiz xarid qilish ham isrofmi? O'z uyingizda isrofning qaysi turlari bor?"
};
E[47]={ sim:{after:1,id:'sugar'}, share:{quote:"Bitta shirin ichimlik kunlik qand me'yorini oshirib yuborishi mumkin.", ar:"وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا", mean:"«Yenglar, ichinglar, isrof qilmanglar» — A'rof, 31"} };

// ================= 48: Harakat va ro'za =================
L[48]={ title:"Harakat va ro'za", parts:[
 {lbl:B1, h:"O'tirgan odam", html:`
  <p>Ota-bobolarimiz kun bo'yi yurgan, dala ishlagan, suv tashigan. Bugun ko'pchiligimiz kunning katta qismini o'tirib o'tkazamiz: mashinada, ish stolida, telefon oldida. Tana esa harakat uchun yaratilgan: mushak, suyak, yurak, hatto miya ham harakat bilan kuchayadi.</p>
  <p>Shu darsda tananing ikki «mashqi»ni ko'ramiz: jismoniy harakat va ro'za. Biri tanaga yuk beradi, ikkinchisi dam beradi — va ikkalasi ham uni kuchaytiradi.</p>`},
 {lbl:BI, h:"Ro'za paytida tanada nima bo'ladi", html:`
  <p>Ovqatdan keyingi bir necha soatda tana asosan ovqatdan kelgan glyukozani ishlatadi va ortig'ini jigar va mushaklarda <b>glikogen</b> sifatida saqlaydi (22-dars). Ovqat to'xtagach, jigar glikogenni parchalab, qandni bir me'yorda ushlab turadi (34-dars). Bir necha soatdan keyin tana yog' zaxiralarini ko'proq ishlata boshlaydi, uzoqroq ochlikda jigar yog'dan <b>keton</b> moddalarini hosil qiladi — ular miya uchun ham yoqilg'i bo'la oladi.</p>
  <p>Hujayralarda esa «ichki tozalash» kuchayadi: eskirgan qismlar parchalanib, qayta ishlanadi. Bu jarayon <b>autofagiya</b> deyiladi va uning mexanizmlarini ochgan yapon olimi Yoshinori Osumi 2016-yilda Nobel mukofotini oldi. Odamda ro'za autofagiyani qanchalik va qachon kuchaytirishi hali o'rganilmoqda.</p>
  <p>Quyidagi tajribada ro'za soatlari davomida tana qaysi yoqilg'iga o'tishini kuzating.</p>`},
 {lbl:BI, h:"Harakat — dori", html:`
  <p>Ramazon ro'zasi — saharlikdan iftorgacha, odatda 12–17 soat — tanani har kuni shu almashinuvdan o'tkazadi. Tadqiqotlar sog'lom odamlarda u ko'pincha xavfsiz ekanini ko'rsatadi; ba'zilarida vazn, qon qandi va xolesterin biroz yaxshilanadi, lekin iftorda ortiqcha yeyilsa, foyda yo'qoladi. Qandli diabet, buyrak kasalligi, homiladorlik kabi holatlarda ro'za tutishdan oldin shifokor bilan maslahatlashish shart.</p>
  <p>Harakatning foydasi esa juda yaxshi isbotlangan. JSST kattalarga haftasiga kamida 150–300 daqiqa o'rtacha jadallikdagi harakat (tez yurish, velosiped) yoki 75–150 daqiqa jadal harakat (yugurish), shuningdek haftada kamida 2 kun mushaklarni kuchaytiruvchi mashqlarni tavsiya etadi. Muntazam harakat yurak kasalliklari, 2-turdagi diabet, ba'zi saratonlar, depressiya va demensiya xavfini kamaytiradi, uyquni yaxshilaydi.</p>
  <p>Eng muhimi — boshlash: kuniga 30 daqiqa tez yurish ham katta farq qiladi. Uzoq o'tirganda har soatda turib, bir oz yurish ham foydali.</p>`},
 {lbl:CH, h:"Yengillik", html:`
  <p>Ro'za haqidagi ilmiy tadqiqotlar ko'paymoqda, lekin ko'p savollar hali ochiq va ba'zi da'volar (masalan, ro'za «barcha kasalliklarni davolaydi») ilm tomonidan tasdiqlanmagan. Musulmon uchun ro'zaning asl maqsadi esa tibbiy emas, taqvo.</p>
  ${AR("يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ")}
  <p><b>Ma'nosi:</b> Alloh sizlarga yengillikni xohlaydi va sizlarga qiyinchilikni xohlamaydi. <span class="src">— Baqara, 185</span></p>
  <p>Shu oyat ro'za haqidagi oyatlar ichida kelgan: bemor va musofirga ro'zani keyinroq tutishga ruxsat berilgan. Islom tanaga zarar beradigan ibodatni talab qilmaydi. Payg'ambarimiz: «Kuchli mo'min zaif mo'mindan yaxshiroq va Allohga suyukliroqdir, har ikkisida ham yaxshilik bor», deganlar (Muslim 2664).</p>`},
 {lbl:D, h:"Harakat raqamlarda", deep:true, html:`
  <p>JSST ma'lumotlariga ko'ra, dunyodagi kattalarning taxminan uchdan biri tavsiya etilgan harakat me'yoriga yetmaydi va bu ulush oshib bormoqda. O'smirlar orasida bu ko'rsatkich ancha yuqori.</p>
  <p>Kuniga 7000 qadamga yaqin yurish ham, ko'p tadqiqotlarga ko'ra, kam harakatga nisbatan o'lim xavfini sezilarli kamaytiradi; foyda taxminan 7–10 ming qadamgacha oshib boradi. Mashqning eng yaxshi turi — muntazam qilinadigani.</p>`},
 {lbl:X, h:"Mehribon Zot", html:`
  <p>O'tirgan odamdan boshlab, ro'za paytidagi yoqilg'i almashinuvini, autofagiyani, ro'zaning xavfsiz chegaralarini va harakatning foydasini ko'rdik.</p>
  <p>Ibodatda ham yengillikni xohlovchi, bandalariga o'ta mehribon Zotning ismi:</p>
  ${NM(48)}
  ${AR("إِنَّ اللَّهَ بِالنَّاسِ لَرَءُوفٌ رَّحِيمٌ")}
  <p><b>Ma'nosi:</b> Albatta, Alloh odamlarga o'ta mehribon va rahmlidir. <span class="src">— Baqara, 143</span></p>
  <p>Bugundan boshlab kuniga 30 daqiqa tez yuring — masalan, masjidga piyoda boring.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Ovqat to'xtagach, jigar qaysi zaxirani birinchi bo'lib ishlatadi?", o:["Glikogen","Suyak","Mushak oqsili","Teri"], a:0},
  {q:"Hujayralardagi «ichki tozalash» jarayoni qanday ataladi?", o:["Fotosintez","Autofagiya","Mitoz","Fermentatsiya"], a:1},
  {q:"JSST kattalarga haftasiga kamida qancha o'rtacha jadallikdagi harakatni tavsiya etadi?", o:["30 daqiqa","60 daqiqa","150 daqiqa","1000 daqiqa"], a:2},
  {q:"Qandli diabeti bor odam ro'za tutishdan oldin nima qilishi kerak?", o:["Hech narsa","Shifokor bilan maslahatlashishi","Dorini tashlashi","Ko'proq shirinlik yeyishi"], a:1},
  {q:"«Alloh sizlarga yengillikni xohlaydi» — qaysi oyat?", o:["Baqara, 185","Baqara, 143","Moida, 6","Hajj, 78"], a:0}],
 think:"Ro'za tanaga dam beradi, harakat esa yuk. Nima uchun ikkalasi ham tanani kuchaytiradi? Hayotda yana qayerda «dam» va «yuk» birga kerak?"
};
E[48]={ sim:{after:1,id:'fasting'}, share:{quote:"Ro'za tanaga dam beradi, harakat yuk beradi — ikkalasi ham uni kuchaytiradi.", ar:"يُرِيدُ اللَّهُ بِكُمُ الْيُسْرَ وَلَا يُرِيدُ بِكُمُ الْعُسْرَ", mean:"«Alloh sizlarga yengillikni xohlaydi» — Baqara, 185"} };

// ================= 49: Haqiqiy davo va xurofot =================
L[49]={ title:"Haqiqiy davo va xurofot", parts:[
 {lbl:B1, h:"Mo''jizaviy tabletka", html:`
  <p>Telegram guruhida xabar: «Bu o't barcha kasalliklarni davolaydi! Shifokorlar sizdan yashiryapti! Mening qo'shnim uch kunda saratondan tuzaldi!» Ostida yuzlab odam «rahmat» yozgan va ulashgan. Narxi esa juda baland.</p>
  <p>Har kuni bunday xabarlarni ko'ramiz. Qaysi biri haqiqat, qaysi biri xurofot yoki aldov? Bugun tibbiyotdagi da'volarni qanday tekshirishni o'rganamiz.</p>`},
 {lbl:BI, h:"Dalil qanday yig'iladi", html:`
  <p>Bir odamning hikoyasi — eng zaif dalil. Nima uchun? Ko'p kasalliklar o'z-o'zidan yaxshilanadi yoki to'lqinsimon kechadi; odam bir vaqtda bir necha davo oladi; platsebo ta'siri bor (43-dars); va tuzalmaganlar odatda hikoya yozmaydi.</p>
  <p>Shuning uchun ilm <b>nazorat guruhli</b> tadqiqotlarga tayanadi: bemorlar tasodifan ikki guruhga bo'linadi, biri davoni, ikkinchisi platsebo yoki eski davoni oladi va ko'pincha na bemor, na shifokor kim nima olganini bilmaydi. Ko'plab shunday tadqiqotlarni jamlagan sharhlar esa eng ishonchli dalil hisoblanadi. Bu yo'lning boshida Ibn Sinoning dori sinash qoidalari turibdi (40-dars).</p>
  <p>Quyidagi tajribada turli da'volarni baholab ko'ring.</p>`},
 {lbl:BI, h:"Xurofotni qanday tanish mumkin", html:`
  <p>Ko'rganingizdek, aldov da'volarining belgilari o'xshash: <b>«hamma kasallikka davo»</b> (haqiqiy dorilar aniq bir holatga ta'sir qiladi); <b>«shifokorlar yashiryapti»</b> (dunyodagi millionlab shifokorning hammasi til biriktirishi mumkin emas); <b>dalil o'rniga hikoyalar</b>; <b>shoshiltirish va baland narx</b>; <b>«tabiiy — demak zararsiz»</b> (ko'p zaharlar ham tabiiy).</p>
  <p>Eng katta xavf — xurofotning o'zi emas, uning tufayli haqiqiy davodan voz kechish. Saraton, diabet, sil kabi kasalliklarda samarali davoni kechiktirish hayotga zomin bo'lishi mumkin. Ba'zi «xalq davolari» esa to'g'ridan-to'g'ri zararli: kuyishga yog' surtish, isitmali bolani issiq o'rash, simob, noma'lum o'tlarni ko'p ichish.</p>
  <p>Shu bilan birga, ko'p zamonaviy dorilar o'simliklardan topilgan (aspirin — tol po'stlog'idan, 43-dars). Gap «tabiiy» yoki «kimyoviy»da emas — gap dalilda.</p>`},
 {lbl:CH, h:"Bilmagan narsangga ergashma", html:`
  <p>Islom sabab-natija qonunlarini inkor etmaydi va davolanishga buyuradi. Payg'ambarimiz: «Har bir dardning davosi bor. Agar dardga davo topilsa, Allohning izni bilan tuzaladi», deganlar (Muslim 2204). Boshqa hadisda: «Ey Allohning bandalari, davolaninglar, chunki Alloh qaysi bir dardni qo'ysa, albatta unga davo ham qo'ygan», deganlar (Abu Dovud 3855, Termiziy 2038).</p>
  <p>Dalilsiz gapga ergashish esa Qur'onda qoralanadi:</p>
  ${AR("وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهِ عِلْمٌ ۚ إِنَّ السَّمْعَ وَالْبَصَرَ وَالْفُؤَادَ كُلُّ أُولَٰئِكَ كَانَ عَنْهُ مَسْئُولًا")}
  <p><b>Ma'nosi:</b> O'zing bilmagan narsaga ergashma. Albatta, quloq, ko'z va qalb — bularning hammasi undan so'raladi. <span class="src">— Isro, 36</span></p>
  <p class="note">Shirk aralashmagan duo va ruqyaga Payg'ambarimiz ruxsat berganlar (Muslim 2200). Duo va davolanish bir-biriga zid emas: duo — tavakkul, davo — sababni qo'llash. Tumor, ko'zmunchoq va folbinlikka ishonish esa ulamolar tomonidan qoralangan.</p>`},
 {lbl:D, h:"Dalil piramidasi", deep:true, html:`
  <table class="tbl"><tr><th>Daraja</th><th>Dalil turi</th></tr>
   <tr><td>Eng kuchli</td><td>Ko'plab nazoratli tadqiqotlarning tizimli sharhi</td></tr>
   <tr><td></td><td>Tasodifiy nazoratli tadqiqot</td></tr>
   <tr><td></td><td>Kuzatuv tadqiqotlari (katta guruhlarni yillab kuzatish)</td></tr>
   <tr><td></td><td>Alohida holatlar tavsifi</td></tr>
   <tr><td>Eng zaif</td><td>Shaxsiy fikr, hikoya, reklama</td></tr></table>
  <p>Kuzatuv tadqiqotlari bog'liqlikni ko'rsatadi, lekin sababni har doim isbotlamaydi: masalan, kofe ichadiganlar orasida chekuvchilar ko'proq bo'lsa, kofe zararli ko'rinishi mumkin. Shuning uchun «bog'liqlik — sabab emas» qoidasi ilmda juda muhim.</p>`},
 {lbl:X, h:"Haq Zot", html:`
  <p>Mo''jizaviy tabletkadan boshlab, dalil qanday yig'ilishini, xurofot belgilarini va Islomning davolanish va dalil haqidagi ko'rsatmalarini ko'rdik.</p>
  <p>Borligi va so'zi rost bo'lgan Zotning ismi:</p>
  ${NM(49)}
  ${AR("ذَٰلِكَ بِأَنَّ اللَّهَ هُوَ الْحَقُّ وَأَنَّ مَا يَدْعُونَ مِن دُونِهِ هُوَ الْبَاطِلُ")}
  <p><b>Ma'nosi:</b> Bu shuning uchunki, Alloh — Haqdir va Undan o'zga ular iltijo qilayotgan narsalar botildir. <span class="src">— Hajj, 62</span></p>
  <p>Keyingi safar «mo''jizaviy davo» haqidagi xabarni ulashishdan oldin to'xtang va so'rang: dalil qayerda?</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Qaysi dalil eng zaif?", o:["Tizimli sharh","Tasodifiy nazoratli tadqiqot","Bir odamning hikoyasi","Katta kuzatuv tadqiqoti"], a:2},
  {q:"«Bu mahsulot barcha kasalliklarni davolaydi» degan da'vo nimani bildiradi?", o:["Juda kuchli dori","Aldov belgisi","Nobel mukofoti olgan","Faqat tabiiy"], a:1},
  {q:"«Tabiiy — demak zararsiz» degan fikr to'g'rimi?", o:["Ha, har doim","Yo'q — ko'p zaharlar ham tabiiy","Faqat qishda","Faqat bolalar uchun"], a:1},
  {q:"«Har bir dardning davosi bor» degan hadis qaysi to'plamda?", o:["Muslim 2204","Buxoriy 1","Termiziy 2380","Abu Dovud 850"], a:0},
  {q:"«O'zing bilmagan narsaga ergashma» — qaysi oyat?", o:["Isro, 36","Hajj, 62","Hujurot, 6","Yunus, 36"], a:0}],
 think:"Hujurot surasining 6-oyatida fosiq xabar keltirsa, uni tekshirish buyurilgan. Bugungi ijtimoiy tarmoqlardagi tibbiy xabarlarga bu qoidani qanday qo'llash mumkin?"
};
E[49]={ sim:{after:1,id:'claimcheck'}, share:{quote:"Xabarni ulashishdan oldin so'rang: dalil qayerda?", ar:"وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهِ عِلْمٌ", mean:"«O'zing bilmagan narsaga ergashma» — Isro, 36"} };

// ================= 50: Hayot va o'lim =================
L[50]={ title:"Hayot va o'lim", parts:[
 {lbl:B1, h:"Ikki chegara", html:`
  <p>Bu kitobni hayotning o'zidan — jonsiz atomlar qanday qilib tirik bo'lishi sirdan boshlagan edik (1-dars). Endi uni hayotning ikkinchi chegarasi — o'lim bilan yakunlaymiz.</p>
  <p>Tibbiyotning butun tarixi o'limga qarshi kurash tarixi. Lekin har bir inson, eng yaxshi davolansa ham, bir kun o'ladi. Ilm o'lim haqida nima deydi va qayerda to'xtaydi?</p>`},
 {lbl:BI, h:"Umr uzayishi", html:`
  <p>Ikki yuz yil oldin dunyoda o'rtacha umr ko'rish davomiyligi taxminan 30 yil edi. Bu odamlar 30 yoshda o'lgan degani emas: bolalarning juda ko'pi go'daklikda vafot etgani o'rtachani pastga tortgan. Bugun bu ko'rsatkich dunyo bo'yicha 70 yildan oshgan.</p>
  <p>Bu o'zgarishning asosiy sabablari — shu kitobda o'rgangan narsalar: toza suv va gigiyena (29-dars), vaksinalar (30-dars), antibiotiklar (44-dars), yaxshiroq ovqatlanish (47-dars), xavfsiz tug'ruq va jarrohlik (45-dars). Quyidagi tajribada umr ko'rish davomiyligi qanday o'zgarganini ko'ring.</p>`},
 {lbl:BI, h:"O'lim nima?", html:`
  <p>Ko'rganingizdek, umr ancha uzaydi, lekin uning chegarasi deyarli o'zgarmadi: hujjatlashtirilgan eng uzoq umr — 122 yil. Hujayralarning bo'linish chegarasi (39-dars), DNKdagi xatolar va to'qimalarning eskirishi har bir tanani asta-sekin charchatadi.</p>
  <p>Tibbiyotda o'lim — tananing butun tizim sifatida ishlashining qaytmas to'xtashi. Ilgari u yurak va nafas to'xtashi bilan aniqlangan. Zamonaviy reanimatsiya yurak va nafasni apparatlar bilan ushlab tura oladigan bo'lgach, <b>miya o'limi</b> tushunchasi paydo bo'ldi: butun miya, shu jumladan miya ustuni ishi qaytmas to'xtashi. Ko'p mamlakatlarda va ko'p ulamolar fikricha, bu o'lim hisoblanadi, lekin bu masalada fiqhiy ixtiloflar bor.</p>
  <p>O'limdan keyin ham hujayralar birdaniga o'lmaydi: ba'zi to'qimalar soatlab tirik qoladi. Shuning uchun a'zolarni ko'chirib o'tkazish mumkin. Hayot va o'lim orasidagi aniq lahza — hamon ilmning eng chuqur savollaridan biri.</p>`},
 {lbl:CH, h:"Kim tiriltiradi?", html:`
  <p>Ilm o'limni ta'riflay oladi, uni kechiktira oladi, lekin uning ma'nosini ayta olmaydi. O'limdan keyin nima bo'lishi — ilmning chegarasidan tashqarida. Qur'on hayot va o'limning maqsadini aytadi:</p>
  ${AR("الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا")}
  <p><b>Ma'nosi:</b> U qaysi biringiz amalda go'zalroq ekaningizni sinash uchun o'lim va hayotni yaratgan Zotdir. <span class="src">— Mulk, 2</span></p>
  <p>Qayta tirilishni inkor etgan kishiga Qur'on shu kitob bo'yi ko'rgan dalilni keltiradi — birinchi yaratilishni:</p>
  ${AR("قَالَ مَن يُحْيِي الْعِظَامَ وَهِيَ رَمِيمٌ ﴿٧٨﴾ قُلْ يُحْيِيهَا الَّذِي أَنشَأَهَا أَوَّلَ مَرَّةٍ ۖ وَهُوَ بِكُلِّ خَلْقٍ عَلِيمٌ ﴿٧٩﴾")}
  <p><b>Ma'nosi:</b> U: «Chirib ketgan suyaklarni kim tiriltiradi?» dedi. Ayting: «Ularni birinchi marta yaratgan Zot tiriltiradi. U har bir yaratishni biluvchidir». <span class="src">— Yosin, 78–79</span></p>
  <p>Bitta hujayradan butun tanani quradigan (26-dars), jonsiz atomlardan tiriklik yaratgan Zot uchun ikkinchi yaratilish birinchisidan qiyin emas.</p>`},
 {lbl:D, h:"Kitob yakuni", deep:true, html:`
  <p>Bu kitobda hujayradan boshlab, o'simlik va hayvonlarni, inson tanasining tizimlarini, kasalliklarni va shifoni o'rgandik. Har bir darsda bir narsa takrorlandi: tana — o'lchov, tartib va muvozanat bilan ishlaydigan, har bir qismi boshqasiga bog'liq tizim; va ilm qanchalik chuqurlashsa, savollar shunchalik ko'payadi.</p>
  <p>Bu kitobdagi tibbiy ma'lumotlar o'rganish uchun; davolanish uchun esa shifokor kerak. Diniy ma'lumotlar o'rganish uchun; fatvo uchun esa olimlarga murojaat qiling. Tibbiyot har yili yangilanadi — bu kitob ham yangilanib boradi.</p>`},
 {lbl:X, h:"Tiriltiruvchi Zot", html:`
  <p>Hayotning ikki chegarasidan boshlab, umrning uzayishini, o'limning tibbiy ta'rifini va ilm to'xtaydigan joyni ko'rdik. Shu bilan «Biologiya va tibbiyot» kitobi yakunlandi.</p>
  <p>O'liklarni qayta tiriltiruvchi Zotning ismi:</p>
  ${NM(50)}
  ${AR("وَأَنَّ السَّاعَةَ آتِيَةٌ لَّا رَيْبَ فِيهَا وَأَنَّ اللَّهَ يَبْعَثُ مَن فِي الْقُبُورِ")}
  <p><b>Ma'nosi:</b> Va albatta, qiyomat shubhasiz keluvchidir va albatta, Alloh qabrlardagi kishilarni tiriltiradi. <span class="src">— Hajj, 7</span></p>
  <p>Payg'ambarimiz: «Inson vafot etsa, uning amali uzilur, faqat uch narsadan tashqari: sadaqai joriya, foydalaniladigan ilm yoki uning haqiga duo qiladigan solih farzand», deganlar (Muslim 1631). Bu kitobdan o'rgangan bir narsangizni bugun boshqa birovga o'rgating — foydali ilm shunday davom etadi.</p>`}
 ],
 quiz:[
  {q:"200 yil oldin o'rtacha umr qisqa bo'lishining asosiy sababi nima?", o:["Odamlar 30 yoshda qarigan","Go'daklar o'limi juda yuqori bo'lgan","Hamma urushda o'lgan","Odamlar kam ovqatlangan, boshqa sabab yo'q"], a:1},
  {q:"Hujjatlashtirilgan eng uzoq inson umri qancha?", o:["Taxminan 100 yil","122 yil","150 yil","200 yil"], a:1},
  {q:"Miya o'limi nima?", o:["Uyqu","Butun miya, shu jumladan miya ustuni ishining qaytmas to'xtashi","Hushdan ketish","Bosh og'rig'i"], a:1},
  {q:"«U o'lim va hayotni yaratdi, qaysi biringiz amalda go'zalroq ekanini sinash uchun» — qaysi oyat?", o:["Mulk, 2","Yosin, 78","Hajj, 7","Baqara, 28"], a:0},
  {q:"Hadisga ko'ra, insonning amali o'limidan keyin ham davom etadigan uch narsadan biri qaysi?", o:["Boylik","Foydalaniladigan ilm","Mashhurlik","Uy"], a:1}],
 think:"Agar umringizdan keyin ham foyda beradigan bitta ish qoldirishingiz mumkin bo'lsa, u nima bo'lardi?"
};
E[50]={ sim:{after:1,id:'lifespan'}, share:{quote:"Birinchi marta yaratgan Zot uchun ikkinchi yaratilish qiyin emas.", ar:"قُلْ يُحْيِيهَا الَّذِي أَنشَأَهَا أَوَّلَ مَرَّةٍ", mean:"«Ularni birinchi marta yaratgan Zot tiriltiradi» — Yosin, 79"} };

// ================= Qo'shimchalar =================
BIO.SECSUM[5]="Oltinchi bo'limda shifo va tibbiyotni o'rgandik. Ibn Sinodan bugungacha tibbiyot kuzatish, tajriba va tekshirishga tayanadi. Tahlil va tasvirlar tananing ichini ko'rsatadi, lekin raqamlar inson emas. Dori qulf-kalit tamoyilida ishlaydi va doza zaharni belgilaydi; antibiotiklar asralishi kerak bo'lgan ne'mat. Jarroh tikadi, tana bitkazadi. Birinchi yordamni har kim o'rganishi mumkin. Ovqatda me'yor, harakat va ro'za tanani kuchaytiradi. Xurofotdan dalil bilan saqlanamiz. Va o'lim — ilmning chegarasi. Dori — vosita, shifo esa Allohdan.";
Object.assign(BIO.KEY,{
 46:"Yurak to'xtasa — 103/112 ga qo'ng'iroq va daqiqasiga 100–120 marta, 5–6 sm chuqurlikda ko'krakni bosish.",
 47:"Sog'lom likopcha: yarmi sabzavot-meva; qand va tuzni kamaytirish; eng muhimi — me'yor, isrof qilmaslik.",
 48:"Ro'zada tana glikogendan yog'ga o'tadi; harakat haftasiga 150–300 daqiqa — eng yaxshi isbotlangan «dori».",
 49:"Bitta hikoya — eng zaif dalil; «hamma kasallikka davo» — aldov belgisi; Islom davolanishga va dalilga buyuradi.",
 50:"Umr ancha uzaydi, chegarasi esa o'zgarmadi; o'limning ma'nosi ilmdan tashqarida — birinchi yaratgan Zot qayta tiriltiradi."
});
Object.assign(BIO.PLUS,{
 46:{qiyos:`<p>Ko'krakni bosish — buzilgan nasos o'rniga qo'lda suv haydashga o'xshaydi: usta (tez yordam) kelguncha suv to'xtamasligi kerak. Yong'inga o't o'chirgich bilan birinchi daqiqada yetib borish ham shunday: kichik harakat katta falokatning oldini oladi.</p><p><b>Qiyos qayerda tugaydi:</b> to'xtagan nasosni keyin ham ishga tushirish mumkin. Miya esa bir necha daqiqadan ortiq kislorodsiz qolsa, uning hujayralarini qaytarib bo'lmaydi — shuning uchun vaqt hamma narsani hal qiladi.</p>`,
  masala:[
   {q:"Daqiqasiga 110 marta bosilsa, tez yordam 8 daqiqada kelguncha necha marta bosiladi?", a:"110 × 8 = 880 marta. Shuning uchun imkon bo'lsa, har 2 daqiqada bosuvchini almashtirish tavsiya etiladi."},
   {q:"Kuyishni 20 daqiqa salqin suvda tutish kerak. Kran daqiqasiga 6 litr suv bersa, qancha suv ketadi?", a:"6 × 20 = 120 litr. Bu isrof emas — to'qimani chuqur shikastlanishdan saqlaydi."},
   {q:"Bitta bosish 0,55 soniya davom etsa, daqiqasiga necha marta bosiladi va bu to'g'ri sur'atmi?", a:"60 ÷ 0,55 ≈ 109 marta — to'g'ri sur'at (100–120)."}]},
 47:{qiyos:`<p>Tana — qurilish maydoni: oqsil — g'isht, uglevod va yog' — yoqilg'i, vitaminlar — ustalarning asboblari. Yaxshi qurilish uchun hammasi to'g'ri nisbatda kerak; faqat yoqilg'i (qand) olib kelinsa, bino qurilmaydi.</p><p><b>Qiyos qayerda tugaydi:</b> qurilish maydonida ortiqcha yoqilg'ini tashlab yuborish mumkin. Tana esa ortiqchani tashlamaydi — uni yog' qilib saqlaydi.</p>`,
  masala:[
   {q:"0,5 litr gazli ichimlikda 53 g qand bor. Bu necha choy qoshiq (1 qoshiq ≈ 4 g)?", a:"53 ÷ 4 ≈ 13 choy qoshiq — JSSTning 25 g lik tavsiyasidan ikki baravar ko'p."},
   {q:"Yorliqda 100 g da 0,8 g natriy yozilgan. 100 g da qancha tuz bor?", a:"0,8 × 2,5 = 2 g tuz — bu «ko'p» (1,5 g dan ortiq)."},
   {q:"Kuniga 2000 kkal yeydigan odam uchun qandning 10 foizi qancha gramm (1 g qand = 4 kkal)?", a:"2000 × 0,1 = 200 kkal; 200 ÷ 4 = 50 g. 5 foiz bo'lsa — 25 g."}]},
 48:{qiyos:`<p>Ro'za paytidagi tana — ehtiyotkor oila xo'jaligiga o'xshaydi: avval hamyondagi naqd pul (qondagi glyukoza), keyin uydagi zaxira (glikogen), keyin bankdagi jamg'arma (yog') ishlatiladi. Harakat esa mushaklarni «mashq qildirib», ularni kuchaytiradi — xuddi ishlatilgan bilim yodda qolgani kabi.</p><p><b>Qiyos qayerda tugaydi:</b> pul ishlatilsa kamayadi. Mushak va yurak esa to'g'ri yuk berilsa, aksincha, kuchayadi.</p>`,
  masala:[
   {q:"Haftada 5 kun 30 daqiqadan tez yurilsa, haftasiga qancha daqiqa bo'ladi va bu JSST tavsiyasiga yetadimi?", a:"5 × 30 = 150 daqiqa — eng kam tavsiyaga yetadi."},
   {q:"Saharlik 4:30 da, iftor 18:10 da. Ro'za necha soat davom etadi?", a:"18:10 − 4:30 = 13 soat 40 daqiqa."},
   {q:"Jigarda taxminan 100 g glikogen bor. Miya soatiga 5 g glyukoza ishlatsa, faqat shu zaxira miyaga necha soat yetadi?", a:"100 ÷ 5 = 20 soat. Amalda tana yog' va boshqa manbalarni ham ishlatgani uchun zaxira bundan uzoqroq yetadi."}]},
 49:{qiyos:`<p>Tibbiy da'voni tekshirish — sudga o'xshaydi: bitta guvohning so'zi yetarli emas, dalillar kerak va ikkala tomon ham eshitiladi. Bozorda ham tajribali xaridor «eng arzon va eng zo'r» degan maqtovga darhol ishonmaydi.</p><p><b>Qiyos qayerda tugaydi:</b> sudda xato qaror qayta ko'rib chiqilishi mumkin. Noto'g'ri davo tufayli o'tkazib yuborilgan vaqtni esa qaytarib bo'lmaydi.</p>`,
  masala:[
   {q:"100 nafar shamollagan odam hech narsa qilmasa ham 7 kunda 90 tasi tuzaladi. «Mo''jizaviy choy» ichgan 100 tadan 91 tasi tuzaldi. Choy ishlaganmi?", a:"Yo'q — farq atigi 1 nafar, bu tasodif. Ko'p kasalliklar o'z-o'zidan o'tadi."},
   {q:"Dori guruhida 1000 kishidan 20 tasida, platsebo guruhida 1000 dan 40 tasida infarkt bo'ldi. Dori xavfni necha foizga kamaytirdi?", a:"20 ÷ 40 = 0,5 — xavf 50 foizga kamaydi (mutlaq farq: 1000 kishiga 20 ta)."},
   {q:"Reklama: «Mijozlarimizning 95 foizi mamnun». 20 ta mijozdan so'ralgan. Necha kishi?", a:"20 × 0,95 = 19 kishi. Kichik va tanlab olingan guruh — kuchli dalil emas."}]},
 50:{qiyos:`<p>Umr — kitobga o'xshaydi: uning uzunligi emas, nima yozilgani muhim. Ekilgan daraxt ham ekkan odamdan keyin ham meva beradi — foydali ilm va sadaqai joriya shunday.</p><p><b>Qiyos qayerda tugaydi:</b> kitob yopilgach, uning muallifi hisob bermaydi. Inson esa, Qur'onga ko'ra, o'z umrining har bir sahifasi uchun so'raladi.</p>`,
  masala:[
   {q:"Dunyo bo'yicha o'rtacha umr 1800-yilda taxminan 29 yil, 2019-yilda taxminan 73 yil bo'lgan. Necha marta oshgan?", a:"73 ÷ 29 ≈ 2,5 marta."},
   {q:"60 yoshli odam yana 20 yil yashasa, kuniga 30 daqiqadan Qur'on o'qisa, jami necha soat bo'ladi?", a:"20 × 365 × 0,5 ≈ 3650 soat."},
   {q:"Siz o'rgangan bir narsani 2 kishiga o'rgatsangiz, ular ham 2 tadan o'rgatsa, 5-qadamda nechta yangi odam o'rganadi?", a:"2⁵ = 32 kishi (jami 2+4+8+16+32 = 62). Foydali ilm shunday ko'payadi."}]}
});
Object.assign(BIB,{
  ercCpr:"European Resuscitation Council / American Heart Association, yurak-o'pka reanimatsiyasi bo'yicha qo'llanmalar, 2021–2025.",
  whoDiet:"JSST, «Healthy diet» ma'lumotnomasi; «Guideline: Sugars intake for adults and children», 2015; tuz bo'yicha tavsiyalar.",
  whoPA:"JSST, «Guidelines on physical activity and sedentary behaviour», 2020.",
  ohsumi:"Y. Ohsumi — autofagiya mexanizmlari, Fiziologiya va tibbiyot bo'yicha Nobel mukofoti, 2016.",
  owidLE:"Our World in Data, «Life Expectancy» (Riley 2005, BMT ma'lumotlari asosida); JSST, Global Health Observatory.",
  cochrane:"Cochrane — tibbiy dalillarning tizimli sharhlari va dalillar darajalari haqida."
});
BIO.BIBKEYS.push('ercCpr','whoDiet','whoPA','ohsumi','owidLE','cochrane');
Object.assign(BIO.SOURCES,{
 46:[["quran","Moida, 32; Naml, 62"],["ercCpr"]],
 47:[["quran","A'rof, 31; Zoriyot, 58"],["hadisuz","Termiziy 2380"],["ibnmaja","3349-hadis"],["whoDiet"]],
 48:[["quran","Baqara, 143; Baqara, 185"],["muslim","2664-hadis"],["whoPA"],["ohsumi"]],
 49:[["quran","Isro, 36; Hajj, 62"],["muslim","2200, 2204-hadislar"],["hadisuz","Abu Dovud 3855; Termiziy 2038"],["cochrane"]],
 50:[["quran","Mulk, 2; Yosin, 78–79; Hajj, 7"],["muslim","1631-hadis"],["owidLE"]]
});
BIO.GLOSS.push(
 ["Autofagiya","Hujayraning eskirgan qismlarini parchalab, qayta ishlashi. (Biologiya, 48)"],
 ["Defibrillyator","Elektr toki bilan yurak ritmini tiklashga yordam beruvchi asbob. (Biologiya, 46)"],
 ["Glikogen","Jigar va mushaklarda saqlanadigan glyukoza zaxirasi. (Biologiya, 48)"],
 ["Keton","Uzoq ochlikda jigar yog'dan hosil qiladigan yoqilg'i. (Biologiya, 48)"],
 ["Miya o'limi","Butun miya ishining qaytmas to'xtashi. (Biologiya, 50)"],
 ["Nazoratli tadqiqot","Davo olgan va olmagan guruhlarni solishtiruvchi tadqiqot. (Biologiya, 49)"],
 ["Reanimatsiya","To'xtagan yurak va nafasni tiklash choralari. (Biologiya, 46)"]
);
})();
