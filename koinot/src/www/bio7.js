// Biologiya va tibbiyot — V bo'lim davomi (34–39-darslar)
(function(){
const B1="Boshlanishi", BI="Tibbiyot", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=BIO.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const L=BIO.LESSONS, E=BIO.EXTRAS;
const MED=`<p class="note">Bu dars kasallik qanday paydo bo'lishini tushuntiradi, tashxis yoki davolanish bo'yicha maslahat emas. Belgilar sezsangiz, shifokorga murojaat qiling.</p>`;
Object.assign(BIO.NAMES,{
  34:["الرَّقِيبُ","Ar-Raqib","Hamma narsani doimo kuzatib turuvchi"],
  35:["الْقَاهِرُ","Al-Qohir","Hamma narsa ustidan g'olib, hech narsa Uning irodasidan chiqa olmaydi"],
  36:["الْحَكَمُ","Al-Hakam","Hakam: haq bilan ajrim qiluvchi, har narsani o'z o'rniga qo'yuvchi"],
  37:["الصَّبُورُ","As-Sabur","O'ta sabrli: jazoni shoshilmasdan, hikmat bilan kechiktiruvchi"],
  38:["السَّلَامُ","As-Salom","Har qanday nuqsondan salomat va bandalariga salomatlik beruvchi"],
  39:["الْبَاقِي","Al-Boqiy","Abadiy qoluvchi: hamma narsa fano bo'ladi, U esa boqiy"]
});

// ================= 34: Qandli diabet =================
L[34]={ title:"Qandli diabet", parts:[
 {lbl:B1, h:"To'rt barobar ko'paygan kasallik", html:`
  <p>1990-yilda dunyoda qandli diabet bilan yashovchi kattalar taxminan 200 million edi. Jahon sog'liqni saqlash tashkiloti ma'lumotiga ko'ra, 2022-yilda ular 830 millionga yetgan — to'rt barobardan ko'p. Ularning yarmidan ko'pi esa davolanmayapti.</p>
  <p>23-darsda insulin qon qandini qanday boshqarishini ko'rdik. Endi bu tizim buzilganda nima bo'lishini o'rganamiz.</p>`},
 {lbl:BI, h:"Ikki xil diabet", html:`
  <p><b>1-tur diabet</b> ko'pincha bolalik va yoshlikda boshlanadi. Unda immun tizimi xato qilib, oshqozon osti bezining insulin ishlab chiqaruvchi hujayralarini yo'q qiladi (36-darsdagi autoimmun kasalliklardan biri). Insulin deyarli qolmaydi va bemor umr bo'yi insulin olishi kerak. Uning sababi to'liq aniq emas va hozircha oldini olish usuli yo'q.</p>
  <p><b>2-tur diabet</b> — barcha holatlarning 95 foizidan ko'pi. Unda insulin ishlab chiqariladi, lekin hujayralar unga yaxshi javob bermaydi (insulinga qarshilik), keyinchalik bez ham charchab, kamroq ishlab chiqaradi. U asosan katta yoshda boshlanadi, lekin bugun yoshlarda ham ko'paymoqda. Xavf omillari: ortiqcha vazn (ayniqsa qorin atrofida), harakatsizlik, oilada diabet bo'lishi, yosh.</p>
  <p>Qondagi ortiqcha qand yillar davomida mayda va katta tomirlarni zararlaydi: ko'z, buyrak, oyoq nervlari va yurak ayniqsa jabr ko'radi. Ortiqcha qandning katta manbalaridan biri — shirin ichimliklar. Quyidagi tajribada turli ichimliklardagi qandni ko'ring.</p>`},
 {lbl:BI, h:"Oldini olish va nazorat", html:`
  <p>JSST «erkin qand»ni (qo'shilgan shakar, asal, sharbatlardagi qand) kunlik energiyaning 10 foizidan kam, imkon bo'lsa 5 foizidan kam iste'mol qilishni tavsiya etadi — bu taxminan 25 gramm, olti choy qoshiq atrofida. Bitta shisha shirin gazli ichimlik shu chegaradan oshib ketadi.</p>
  <p>2-tur diabetning ko'p holatlarini oldini olish yoki kechiktirish mumkin: tadqiqotlar ko'rsatganki, vazni ortiqcha va qandi biroz baland odamlarda vaznni 5–7 foizga kamaytirish va haftasiga 150 daqiqa yurish diabet rivojlanish xavfini yarmidan ko'proqqa kamaytirgan.</p>
  <p>Diabet aniqlangan odam uchun eng muhimi — muntazam nazorat: qon qandini o'lchash, shifokor buyurgan dorilarni ichish, ko'z va oyoqlarni tekshirtirish. Yaxshi nazorat qilingan diabet bilan uzoq va to'laqonli yashash mumkin.</p>`},
 {lbl:CH, h:"Ko'rinmas kuzatuvchi", html:`
  <p>Diabetning eng xavfli tomoni — u uzoq vaqt sezilmaydi. Odam yillar davomida yuqori qand bilan yurishi va buni faqat asoratlar paydo bo'lganda bilishi mumkin. Shuning uchun yoshi 40 dan oshganlar va xavf omillari borlar uchun qon qandini muntazam tekshirish tavsiya etiladi.</p>
  <p>Tanamiz esa bizning o'rnimizga har daqiqada qandni o'lchab turadi: oshqozon osti bezidagi hujayralar qondagi qandni sezib, insulin miqdorini soniyalar ichida to'g'rilaydi. Bu doimiy kuzatuv to'xtaganda kasallik boshlanadi.</p>
  ${AR("إِنَّ اللَّهَ كَانَ عَلَيْكُمْ رَقِيبًا")}
  <p><b>Ma'nosi:</b> Albatta, Alloh sizlarni kuzatib turuvchidir. <span class="src">— Niso, 1</span></p>
  <p>Ro'za tutadigan diabetik bemorlar bo'yicha alohida ehtiyot bor: 1-tur diabet va og'ir 2-tur diabetda ro'za xavfli bo'lishi mumkin. Islomda bemorga ro'zani qoldirishga ruxsat bor (Baqara, 184), qaror esa shifokor bilan maslahatlashib qabul qilinadi.</p>`},
 {lbl:D, h:"Diabet raqamlarda", deep:true, html:`
  <table class="tbl"><tr><th>Ko'rsatkich</th><th>Qiymat (JSST)</th></tr>
   <tr><td>Diabet bilan yashovchilar (2022)</td><td>≈ 830 million</td></tr>
   <tr><td>1990-yilda</td><td>≈ 200 million</td></tr>
   <tr><td>2-tur ulushi</td><td>95% dan ko'p</td></tr>
   <tr><td>Bevosita sabab bo'lgan o'limlar (2021)</td><td>≈ 1,6 million</td></tr></table>
  <p>Diagnostikada och qoringa qon qandidan tashqari HbA1c (glikirlangan gemoglobin) tahlili ishlatiladi: u so'nggi 2–3 oydagi o'rtacha qandni ko'rsatadi, chunki eritrotsitlar taxminan shuncha yashaydi (19-dars). HbA1c 6,5% va undan yuqori bo'lsa, diabet tashxisi qo'yilishi mumkin.</p>`},
 {lbl:X, h:"Kuzatuvchi", html:`
  <p>To'rt barobar ko'paygan kasallikdan boshlab, diabetning ikki turini, shirin ichimliklarning ulushini va oldini olish imkoniyatlarini ko'rdik. Kasallik — tanadagi doimiy kuzatuvning buzilishi.</p>
  <p>Hamma narsani doimo kuzatib turuvchi Zotning ismi:</p>
  ${NM(34)}
  <p>Bugun bir shisha shirin ichimlik o'rniga suv yoki shakarsiz choy iching. Agar 40 yoshdan oshgan bo'lsangiz, qon qandingizni tekshirtiring.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"2-tur diabetda asosiy muammo nima?", o:["Insulin umuman yo'q","Hujayralar insulinga yaxshi javob bermaydi","Qonda qand yo'q","Yurak ishlamaydi"], a:1},
  {q:"1-tur diabet qanday kasallik?", o:["Autoimmun — immunitet insulin hujayralarini yo'q qiladi","Faqat ortiqcha ovqatdan","Yuqumli","Faqat keksalarda"], a:0},
  {q:"JSST bo'yicha 2022-yilda dunyoda qancha odam diabet bilan yashagan?", o:["83 million","830 million","8,3 milliard","8,3 million"], a:1},
  {q:"JSST erkin qandni kunlik energiyaning qancha foizidan kam bo'lishini tavsiya etadi?", o:["50%","30%","10% (imkon bo'lsa 5%)","1%"], a:2},
  {q:"«Albatta, Alloh sizlarni kuzatib turuvchidir» — qaysi oyat?", o:["Niso, 1","Baqara, 184","A'rof, 31","Yusuf, 64"], a:0}],
 think:"Diabet yillar davomida sezilmasdan rivojlanadi. Odatlarimizdagi qaysi kichik o'zgarishlar uzoq muddatda katta farq beradi?"
};
E[34]={ sim:{after:1,id:'sugar'}, share:{quote:"Bitta shisha shirin ichimlik — kunlik tavsiya etilgan qanddan ko'p.", ar:"إِنَّ اللَّهَ كَانَ عَلَيْكُمْ رَقِيبًا", mean:"«Albatta, Alloh sizlarni kuzatib turuvchidir» — Niso, 1"} };

// ================= 35: Saraton =================
L[35]={ title:"Saraton", parts:[
 {lbl:B1, h:"O'z hujayramizning isyoni", html:`
  <p>Saraton — tashqaridan kelgan mikrob emas. U tananing o'z hujayrasi: bir paytlar oddiy jigar, o'pka yoki ko'krak hujayrasi bo'lgan, lekin bir kun to'xtash signallariga quloq solmay qo'ygan. 5-darsda ko'rganimizdek, sog'lom hujayra o'z vaqtida to'xtaydi; saraton hujayrasi esa to'xtamaydi.</p>
  <p>Xalqaro saraton tadqiqotlari agentligi ma'lumotiga ko'ra, 2022-yilda dunyoda 20 millionga yaqin yangi saraton holati aniqlangan va 9,7 million kishi undan vafot etgan. Bugun bu kasallik qanday paydo bo'lishini va unga qarshi nima qilish mumkinligini o'rganamiz.</p>`},
 {lbl:BI, h:"Ketma-ket xatolar", html:`
  <p>Saraton bitta mutatsiyadan emas, odatda bitta hujayra naslida yillar davomida to'plangan bir nechta mutatsiyadan paydo bo'ladi. Ba'zi genlar bo'linishni tezlashtiradi («gaz pedali»), boshqalari uni to'xtatadi va DNKdagi xatolarni tuzatadi («tormoz»). Gaz pedali «qotib» qolsa va tormozlar ishdan chiqsa, hujayra cheksiz bo'lina boshlaydi.</p>
  <p>Mutatsiyalar bir necha yo'l bilan to'planadi: har bir bo'linishdagi tasodifiy nusxa xatolari (3-dars), tamaki tutuni, ultrabinafsha nurlar, ba'zi kimyoviy moddalar va viruslar (masalan, bachadon bo'yni saratonini qo'zg'atuvchi HPV, jigar saratoniga olib keluvchi gepatit B). Shuning uchun saraton xavfi yosh bilan ortadi: xatolar to'planishiga vaqt kerak.</p>
  <p>Quyidagi tajribada yillar o'tishi bilan bitta hujayra naslida mutatsiyalar qanday to'planishini va chekish bunga qanday ta'sir qilishini ko'ring. (Model soddalashtirilgan.)</p>`},
 {lbl:BI, h:"Oldini olish va erta aniqlash", html:`
  <p>Tajriba ko'rsatdi: xavf omili xatolarning to'planishini tezlashtiradi. JSST ma'lumotiga ko'ra, saraton holatlarining taxminan uchdan biridan yarmigachasining oldini olish mumkin. Eng katta xavf omili — tamaki: 2022-yilda o'pka saratoni dunyoda eng ko'p uchragan (2,5 million holat) va eng ko'p o'limga sabab bo'lgan saraton turi bo'ldi. Boshqa omillar — spirtli ichimlik, ortiqcha vazn, harakatsizlik, kam sabzavot va meva, ba'zi infeksiyalar.</p>
  <p>Ba'zi saratonlarni vaksina bilan oldini olish mumkin: HPV vaksinasi bachadon bo'yni saratoni xavfini keskin kamaytiradi, gepatit B vaksinasi jigar saratonidan himoya qiladi.</p>
  <p>Erta aniqlash hayot saqlaydi: ko'krak, bachadon bo'yni va yo'g'on ichak saratonlari erta bosqichda topilsa, ko'pincha to'liq davolanadi. Shuning uchun skrining tekshiruvlari (mammografiya, maxsus surtma, ichak tekshiruvi) tavsiya etilgan yoshda o'tkaziladi.</p>`},
 {lbl:CH, h:"Tanadagi nazorat va uning chegarasi", html:`
  <p>Saraton har kuni boshlanishga urinadi, desak mubolag'a bo'lmaydi: har kuni tanada milliardlab bo'linish bo'ladi va xatolar muqarrar. Ammo hujayralarning ichki «tormozlari», o'z-o'zini yo'q qilish dasturi va immun tizimi (28-dars) ko'p buzilgan hujayralarni kasallik boshlanmasdan yo'q qiladi. Saraton bu himoyalarning barchasidan o'tib ketgan hujayradan boshlanadi. Bugungi immunoterapiya aynan immun tizimini saratonni qayta «ko'radigan» qilishga asoslangan.</p>
  <p>Saraton — tanadagi tartibning kuchliligini ham, uning nozikligini ham ko'rsatadi. Bir hujayra uning ustidan «g'olib» chiqishga urinadi va tananing o'zini halok qiladi.</p>
  ${AR("وَهُوَ الْقَاهِرُ فَوْقَ عِبَادِهِ ۚ وَهُوَ الْحَكِيمُ الْخَبِيرُ")}
  <p><b>Ma'nosi:</b> U bandalari ustidan g'olibdir. U hikmatli va xabardordir. <span class="src">— An'om, 18</span></p>
  <p>Saraton tashxisi qo'yilgan odamga eng kerak narsa — umid, sifatli davolanish va yaqinlarining qo'llab-quvvatlashi. Bugungi tibbiyotda ko'p saraton turlari bilan uzoq yillar yashash yoki to'liq tuzalish mumkin.</p>`},
 {lbl:D, h:"Saraton raqamlarda", deep:true, html:`
  <table class="tbl"><tr><th>Ko'rsatkich (2022, IARC)</th><th>Qiymat</th></tr>
   <tr><td>Yangi holatlar</td><td>≈ 20 million</td></tr>
   <tr><td>O'limlar</td><td>≈ 9,7 million</td></tr>
   <tr><td>Eng ko'p uchraydigan</td><td>o'pka (2,5 mln), ko'krak (2,3 mln), yo'g'on ichak (1,9 mln)</td></tr>
   <tr><td>2050-yilga prognoz</td><td>yiliga ≈ 35 million yangi holat</td></tr></table>
  <p>Prognozdagi o'sishning asosiy sababi — aholining ko'payishi va qarishi. Xavf omillarini kamaytirish bu o'sishni sezilarli darajada sekinlatishi mumkin.</p>`},
 {lbl:X, h:"G'olib Zot", html:`
  <p>O'z hujayramizning «isyoni»dan boshlab, mutatsiyalar to'planishini, tananing himoya qavatlarini, oldini olish va erta aniqlash yo'llarini ko'rdik.</p>
  <p>Hamma narsa ustidan g'olib, hech narsa irodasidan chiqa olmaydigan Zotning ismi:</p>
  ${NM(35)}
  <p>Agar chekayotgan bo'lsangiz, tashlash — sog'lig'ingiz uchun qila oladigan eng katta ish. Oilangizdagi ayollarga tavsiya etilgan saraton skriningi haqida eslating.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Saraton nima?", o:["Tashqaridan kelgan mikrob","To'xtash signallariga bo'ysunmay qo'ygan o'z hujayramiz","Faqat irsiy kasallik","Virus"], a:1},
  {q:"Saraton odatda nechta mutatsiyadan paydo bo'ladi?", o:["Bitta","Bir nechta, yillar davomida to'plangan","Hech qanday","Faqat ming va undan ko'p"], a:1},
  {q:"Dunyoda eng ko'p o'limga sabab bo'ladigan saraton turi (2022) qaysi?", o:["Teri","O'pka","Ko'z","Suyak"], a:1},
  {q:"Qaysi vaksina bachadon bo'yni saratonidan himoya qiladi?", o:["Qizamiq","HPV","Gripp","Chechak"], a:1},
  {q:"«U bandalari ustidan g'olibdir» — qaysi oyat?", o:["An'om, 18","Niso, 1","Yusuf, 64","Hashr, 23"], a:0}],
 think:"Saraton — bitta hujayra umumiy tartibga bo'ysunmay, faqat o'zi uchun o'sishi. Jamiyatda shunday «saraton»ga o'xshash holatlar bormi?"
};
E[35]={ sim:{after:1,id:'mutation'}, share:{quote:"Saraton holatlarining uchdan biridan yarmigachasining oldini olish mumkin.", ar:"وَهُوَ الْقَاهِرُ فَوْقَ عِبَادِهِ", mean:"«U bandalari ustidan g'olibdir» — An'om, 18"} };

// ================= 36: Allergiya va autoimmun =================
L[36]={ title:"Allergiya va autoimmun kasalliklar", parts:[
 {lbl:B1, h:"Haddan oshgan qo'riqchi", html:`
  <p>Bahorda bir odam bemalol bog'da yuradi, ikkinchisi esa gul changidan aksirib, ko'zlari qizaradi. Bir bola yeryong'oq yeydi, boshqasining esa bir donasidan tomog'i shishib ketishi mumkin. Ikkalasida ham «dushman» yo'q: chang va yeryong'oq zararsiz. Xato immun tizimida.</p>
  <p>28-darsda immunitetni qo'riqchi deb atadik. Bugun qo'riqchi xato qilganda nima bo'lishini ko'ramiz.</p>`},
 {lbl:BI, h:"Ikki xil xato", html:`
  <p><b>Allergiya</b> — immun tizimining zararsiz moddaga (gul changi, uy changi kanasi, hayvon juni, ba'zi ovqatlar, ari zahari) haddan ortiq javobi. Birinchi uchrashuvda tana bu modda uchun maxsus antitelalar (IgE) yasaydi va ular to'qimalardagi semiz hujayralarga yopishadi. Ikkinchi uchrashuvda modda ularga tegishi bilan semiz hujayralar gistamin va boshqa moddalarni otib chiqaradi: aksirish, qichishish, shish, nafas qisishi.</p>
  <p>Eng xavfli shakli — <b>anafilaksiya</b>: butun tanani qamrab oladigan reaksiya, unda tomoq shishadi, qon bosimi keskin tushadi. U daqiqalar ichida hayotga xavf soladi va zudlik bilan adrenalin yuborishni talab qiladi.</p>
  <p><b>Autoimmun kasalliklar</b> — immun tizimi o'z tanasining to'qimasini «begona» deb hujum qilishi. 1-tur diabet (oshqozon osti bezi), revmatoid artrit (bo'g'imlar), seliakiya (ichak), ba'zi qalqonsimon bez kasalliklari shular jumlasidan. Quyidagi tajribada turli allergik reaksiyalarni va ularning qachon xavfli ekanini ko'ring.</p>`},
 {lbl:BI, h:"Nega ko'paymoqda?", html:`
  <p>So'nggi o'nyilliklarda allergiya va ba'zi autoimmun kasalliklar ko'p mamlakatlarda ko'paydi. Sababi to'liq aniq emas. Bir mashhur farazga ko'ra, bolalikda tabiat, hayvonlar va turli mikroblar bilan kam uchrashadigan immun tizimi «mashq»siz qoladi va keyinroq zararsiz narsalarga ortiqcha javob beradi. Bu faraz qisman tasdiqlangan, lekin to'liq izoh emas.</p>
  <p>Muhim kashfiyotlardan biri — yeryong'oq allergiyasi bo'yicha. 2015-yilda e'lon qilingan katta tadqiqotda xavf guruhidagi chaqaloqlarga yeryong'oq mahsulotini erta (shifokor nazorati ostida) berish keyinchalik allergiya rivojlanishini keskin kamaytirgan. Avval esa aksincha, undan saqlash tavsiya etilardi. Bu — ilm o'z xatosini tuzatgani misoli.</p>
  <p>Autoimmun kasalliklar ayollarda erkaklarga qaraganda ancha ko'p uchraydi. 2023-yilda Buyuk Britaniyada o'tkazilgan katta tadqiqotga ko'ra, aholining taxminan o'ndan biri qandaydir autoimmun kasallik bilan yashaydi.</p>`},
 {lbl:CH, h:"Muvozanatdagi hakam", html:`
  <p>Immun tizimi har lahzada hukm chiqaradi: «bu begona — hujum», «bu o'zimniki — tegma», «bu begona, lekin zararsiz — sabr qil». Juda zaif bo'lsa, mikroblar yengadi. Juda kuchli yoki noto'g'ri bo'lsa, allergiya va autoimmun kasalliklar boshlanadi. Sog'liq — bu ikki chekka o'rtasidagi nozik muvozanat.</p>
  <p>Ilm bu qarorlarning ko'p molekulyar asoslarini biladi, lekin nega bir odamda tizim adashib, boshqasida adashmasligini to'liq tushuntira olmaydi: genlar, muhit va tasodif birgalikda ta'sir qiladi.</p>
  ${AR("أَفَغَيْرَ اللَّهِ أَبْتَغِي حَكَمًا وَهُوَ الَّذِي أَنزَلَ إِلَيْكُمُ الْكِتَابَ مُفَصَّلًا")}
  <p><b>Ma'nosi:</b> Allohdan o'zgani hakam qilib izlaymanmi? Holbuki, U sizlarga Kitobni batafsil qilib nozil qilgan Zotdir. <span class="src">— An'om, 114</span></p>`},
 {lbl:D, h:"Qachon tez yordam kerak?", deep:true, html:`
  <p>Allergik reaksiyadan keyin quyidagilardan biri bo'lsa, darhol tez yordam chaqirish kerak: nafas olish qiyinlashsa yoki xirillasa; lab, til yoki tomoq shishsa; yutish qiyinlashsa; bosh aylanib, hushdan ketish holati bo'lsa; butun tanada toshma bilan birga qusish yoki holsizlik bo'lsa.</p>
  <p>Og'ir allergiyasi aniqlangan odamlarga shifokor adrenalin avto-injektorini buyurishi mumkin. Uni har doim yonida olib yurish va oila a'zolariga qanday ishlatishni o'rgatish hayot saqlaydi.</p>`},
 {lbl:X, h:"Hakam", html:`
  <p>Haddan oshgan qo'riqchidan boshlab, allergiya va autoimmun kasalliklarni, anafilaksiyani va immunitetning nozik muvozanatini ko'rdik.</p>
  <p>Haq bilan ajrim qiluvchi, har narsani o'z o'rniga qo'yuvchi Zotning ismi:</p>
  ${NM(36)}
  <p>Agar oilangizda kimdadir og'ir allergiya bo'lsa, reaksiya belgilari va nima qilish kerakligini hammaga tushuntiring. Bu bilim bir kun hayot saqlashi mumkin.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Allergiya nima?", o:["Immun tizimining zararsiz moddaga haddan ortiq javobi","Vitamin yetishmasligi","Yuqumli kasallik","Suyak kasalligi"], a:0},
  {q:"Allergiyada aksirish va qichishishni asosan qaysi modda keltirib chiqaradi?", o:["Insulin","Gistamin","Gemoglobin","Melatonin"], a:1},
  {q:"Anafilaksiya nima uchun xavfli?", o:["Faqat qichishtiradi","Tomoq shishib, bosim keskin tushadi — daqiqalarda hayotga xavf","Uyquni buzadi","Faqat terini qizartiradi"], a:1},
  {q:"Autoimmun kasallikda immunitet nimaga hujum qiladi?", o:["Faqat bakteriyalarga","O'z tanasining to'qimalariga","Viruslarga","Hech narsaga"], a:1},
  {q:"«Allohdan o'zgani hakam qilib izlaymanmi?» — qaysi oyat?", o:["An'om, 114","An'om, 18","Niso, 1","Yusuf, 100"], a:0}],
 think:"Immunitet juda zaif bo'lsa ham, juda kuchli bo'lsa ham kasallik keladi. Hayotda yana qayerlarda «na kam, na ortiq» qoidasi muhim?"
};
E[36]={ sim:{after:1,id:'allergy'}, share:{quote:"Sog'liq — haddan zaif va haddan kuchli immunitet o'rtasidagi nozik muvozanat.", ar:"أَفَغَيْرَ اللَّهِ أَبْتَغِي حَكَمًا", mean:"«Allohdan o'zgani hakam qilib izlaymanmi?» — An'om, 114"} };

// ================= 37: Irsiy kasalliklar =================
L[37]={ title:"Irsiy kasalliklar", parts:[
 {lbl:B1, h:"Ota-onadan qolgan yozuv", html:`
  <p>Ba'zi kasalliklar mikrobdan ham, turmush tarzidan ham emas, DNK kitobidagi bitta yoki bir nechta xatodan keladi va avloddan avlodga o'tadi. 3-darsda o'roqsimon hujayrali kamqonlikni ko'rgan edik: uch milliard harfdan bittasining o'zgarishi.</p>
  <p>Bugun bunday kasalliklar qanday irsiylanishini, va eng muhimi, ularning xavfini qanday kamaytirish mumkinligini o'rganamiz.</p>`},
 {lbl:BI, h:"Ikki nusxali kitob", html:`
  <p>Har birimizda har bir genning ikki nusxasi bor: biri onadan, biri otadan (5-dars: 46 xromosoma). Ko'p irsiy kasalliklar <b>retsessiv</b>: kasallik faqat ikkala nusxa ham buzilgan bo'lsa namoyon bo'ladi. Bitta buzilgan nusxasi bor odam sog'lom bo'ladi va buni bilmasligi mumkin — u <b>tashuvchi</b>.</p>
  <p>Agar ota ham, ona ham bir xil kasallik genining tashuvchisi bo'lsa, har bir farzandi uchun: 25 foiz ehtimol bilan sog'lom va tashuvchi emas, 50 foiz ehtimol bilan tashuvchi, 25 foiz ehtimol bilan kasal bo'ladi. Quyidagi tajribada ota-onaning holatini tanlab, farzandlar ehtimolini ko'ring.</p>
  <p>Markaziy Osiyo va O'rta er dengizi atrofida keng tarqalgan retsessiv kasallik — <b>talassemiya</b>: gemoglobin ishlab chiqarish buziladi va og'ir kamqonlik kelib chiqadi. Gemofiliya (19-dars) esa X xromosomada joylashgan va shuning uchun asosan o'g'il bolalarda uchraydi.</p>`},
 {lbl:BI, h:"Xromosoma o'zgarishlari va yaqin qarindoshlik", html:`
  <p>Ba'zan kasallik bitta gendan emas, butun xromosoma sonining o'zgarishidan bo'ladi. Eng ko'p uchraydigani — <b>Daun sindromi</b>: 21-xromosoma ikkita o'rniga uchta bo'ladi. U taxminan har ming tug'ilishdan birida uchraydi va onaning yoshi oshgan sari ehtimoli ortadi. Daun sindromi bilan tug'ilgan insonlar to'g'ri yordam va mehr bilan ta'lim olib, ishlab, to'laqonli hayot kechira oladi.</p>
  <p><b>Yaqin qarindoshlar o'rtasidagi nikohda</b> ikkala turmush o'rtog'i bir xil kasallik genining tashuvchisi bo'lish ehtimoli ortadi, chunki ular genlarining bir qismini umumiy ajdoddan olgan. Ilmiy ma'lumotlarga ko'ra, amakivachchalar nikohida farzandda jiddiy tug'ma nuqson yoki irsiy kasallik bo'lish ehtimoli o'rtacha 2–3 foizdan 4–6 foizga yaqin ko'tariladi; oilada irsiy kasallik bo'lsa, xavf ancha yuqori bo'lishi mumkin.</p>
  <p>Shuning uchun ko'p mamlakatlarda, jumladan O'zbekistonda, nikohdan oldin tibbiy ko'rik o'tkaziladi. Oilada irsiy kasallik bo'lganlar uchun genetik maslahatchi bilan suhbat juda foydali.</p>`},
 {lbl:CH, h:"Sinov va sabr", html:`
  <p>Genetika har bir irsiy kasallikning sababini topish, tashuvchilarni aniqlash va ba'zan davolashda katta yutuqlarga erishdi: bugun ayrim irsiy kasalliklarga gen terapiyasi qo'llanila boshladi. Ammo ilm «nega aynan shu oilada» degan savolga javob bermaydi. Irsiy kasallik bilan tug'ilgan bola va uning ota-onasi uchun bu — og'ir sinov.</p>
  <p>Islom bunday sinovga sabr va rahmat bilan qarashni o'rgatadi va nogironlikni insonning qadriga ta'sir qiladigan narsa deb bilmaydi. Qur'on ko'zi ojiz sahobiy Abdulloh ibn Ummi Maktumga qovoq solinganini tanqid qilgan (Abasa surasi, 1–10).</p>
  ${AR("وَلَنَبْلُوَنَّكُم بِشَيْءٍ مِّنَ الْخَوْفِ وَالْجُوعِ وَنَقْصٍ مِّنَ الْأَمْوَالِ وَالْأَنفُسِ وَالثَّمَرَاتِ ۗ وَبَشِّرِ الصَّابِرِينَ")}
  <p><b>Ma'nosi:</b> Albatta, sizlarni biroz xavf, ochlik, mol-mulk, jonlar va mevalarning kamayishi bilan sinaymiz. Sabr qiluvchilarga xushxabar ber. <span class="src">— Baqara, 155</span></p>`},
 {lbl:D, h:"Irsiyat raqamlarda", deep:true, html:`
  <p>Olimlar bir genda o'zgarish tufayli kelib chiqadigan bir necha ming irsiy kasallikni tasvirlagan. Ularning har biri kam uchraydi, lekin birgalikda ular aholining sezilarli qismiga ta'sir qiladi. Har bir odam o'rtacha bir necha retsessiv kasallik genining tashuvchisi bo'lishi mumkin va buni bilmaydi.</p>
  <p>Ko'p keng tarqalgan kasalliklar — 2-tur diabet, yurak kasalliklari, ko'p saraton turlari — bitta gen bilan emas, ko'plab genlar va turmush tarzining birgalikdagi ta'siri bilan bog'liq. «Oilamizda bor, demak menda ham bo'ladi» degani to'g'ri emas: xavf yuqoriroq, lekin turmush tarzi ko'p narsani o'zgartiradi.</p>`},
 {lbl:X, h:"Sabrli Zot", html:`
  <p>Ota-onadan qolgan yozuvdan boshlab, retsessiv irsiylanishni, tashuvchilikni, xromosoma o'zgarishlarini va yaqin qarindoshlik xavfini ko'rdik.</p>
  <p>O'ta sabrli, shoshilmasdan, hikmat bilan ish ko'ruvchi Zotning ismi:</p>
  ${NM(37)}
  <p>Oilangizda irsiy kasallik bo'lsa, turmush qurishdan oldin genetik tekshiruv va maslahat haqida o'ylang. Nogironligi bor insonlarga mehr va hurmat — iymonning bir bo'lagi.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Retsessiv kasallik qachon namoyon bo'ladi?", o:["Bitta buzilgan nusxa bo'lsa","Ikkala nusxa ham buzilgan bo'lsa","Hech qachon","Faqat qariganda"], a:1},
  {q:"Ikkala ota-ona tashuvchi bo'lsa, farzandning kasal bo'lish ehtimoli qancha?", o:["0%","25%","50%","100%"], a:1},
  {q:"Daun sindromi nimaning natijasi?", o:["21-xromosomaning uchta bo'lishi","Vitamin yetishmasligi","Infeksiya","Jarohat"], a:0},
  {q:"Markaziy Osiyoda keng tarqalgan irsiy qon kasalligi qaysi?", o:["Talassemiya","Gripp","Bezgak","Sil"], a:0},
  {q:"«Sabr qiluvchilarga xushxabar ber» — qaysi oyat?", o:["Baqara, 155","An'om, 114","Abasa, 1","Niso, 1"], a:0}],
 think:"Irsiy kasallik bilan tug'ilgan inson o'z tanlovi bilan emas, sinov bilan yashaydi. Jamiyat bunday insonlarga qanday munosabatda bo'lishi kerak?"
};
E[37]={ sim:{after:1,id:'punnett'}, share:{quote:"Tashuvchi o'zi sog'lom bo'ladi va buni bilmasligi mumkin.", ar:"وَبَشِّرِ الصَّابِرِينَ", mean:"«Sabr qiluvchilarga xushxabar ber» — Baqara, 155"} };

// ================= 38: Ruhiy salomatlik =================
L[38]={ title:"Ruhiy salomatlik", parts:[
 {lbl:B1, h:"Ko'rinmas og'riq", html:`
  <p>Oyog'i singan odamga hamma yordam beradi: gips qo'yiladi, ishdan ozod qilinadi, hech kim «o'zingni qo'lga ol» demaydi. Uzoq vaqt chuqur qayg'u yoki xavotirdan azob chekayotgan odamga esa ko'pincha shunday deyiladi. Uning og'rig'i ko'rinmaydi, lekin u ham haqiqiy.</p>
  <p>JSST ma'lumotiga ko'ra, dunyoda 330 millionga yaqin odam depressiya bilan yashaydi. Bugun ruhiy salomatlik nima ekanini va unga qanday g'amxo'rlik qilishni o'rganamiz.</p>`},
 {lbl:BI, h:"Qayg'u va depressiya", html:`
  <p>Qayg'u — oddiy, sog'lom tuyg'u: yaqin odamni yo'qotganda, muvaffaqiyatsizlikda qayg'urish tabiiy. Payg'ambarimiz sollallohu alayhi vasallam ham o'g'illari Ibrohim vafot etganda yig'laganlar. <b>Depressiya</b> esa boshqacha: kayfiyatning tushkunligi yoki hech narsaga qiziqish yo'qolishi ikki haftadan ko'p, deyarli har kuni davom etadi va odamning ishi, oilasi, uyqusi, ishtahasiga jiddiy ta'sir qiladi.</p>
  <p>Depressiya va xavotir buzilishlari miya kimyosi, genlar, hayotdagi og'ir voqealar, surunkali kasallik va stress birgalikda ta'sir qilishidan kelib chiqadi. Ular iymonsizlik yoki zaiflik belgisi emas. Ular davolanadi: psixoterapiya (mutaxassis bilan suhbat orqali fikrlash va xulq odatlarini o'zgartirish), kerak bo'lsa shifokor buyurgan dori, harakat, uyqu va ijtimoiy qo'llab-quvvatlash.</p>
  <p>Kundalik stressni boshqarishning oddiy usullaridan biri — sekin nafas. Quyidagi mashqni bir necha daqiqa bajarib ko'ring.</p>`},
 {lbl:BI, h:"Yordam so'rash — kuch belgisi", html:`
  <p>Sekin nafas olganda yurak urishi sekinlashadi va tana «xavf» holatidan «tinchlik» holatiga o'tadi (23-darsdagi adrenalinni eslang). Bu kundalik xavotir uchun foydali, lekin jiddiy ruhiy kasallikni davolamaydi.</p>
  <p>Agar o'zingizda yoki yaqiningizda uzoq davom etayotgan tushkunlik, umidsizlik, uyqu va ishtahaning keskin o'zgarishi, kundalik ishlarni qila olmaslik sezilsa, bu haqda ishonchli odam bilan gaplashish va shifokorga (psixiatr yoki psixoterapevtga) murojaat qilish kerak. JSST ma'lumotiga ko'ra, hatto boy mamlakatlarda ham depressiyasi bor odamlarning faqat uchdan biri yordam oladi — asosan uyalish va xabarsizlik tufayli.</p>
  <p>Biror kishi o'ziga zarar yetkazish haqida gapirsa yoki xavf ostida bo'lsa, darhol tez yordamga (103) yoki shifokorga murojaat qilish va uni yolg'iz qoldirmaslik kerak.</p>`},
 {lbl:CH, h:"Qalbning shifosi", html:`
  <p>Ruhiy salomatlik bo'yicha ilm so'nggi asrda katta yo'l bosdi, lekin inson ruhining mohiyati hamon sir (24-dars). Tadqiqotlar ko'rsatadiki, mazmunli hayot, mustahkam oilaviy va do'stona aloqalar, boshqalarga yordam berish va ma'naviy hayot ruhiy salomatlikni qo'llab-quvvatlaydi.</p>
  <p>Islom qayg'uni inkor etmaydi. Yoqub alayhissalom farzandini yo'qotib, shunday degan:</p>
  ${AR("قَالَ إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ")}
  <p><b>Ma'nosi:</b> U dedi: «Men g'am-g'ussamni faqat Allohga shikoyat qilaman». <span class="src">— Yusuf, 86</span></p>
  <p>Payg'ambar ham qayg'urgan, lekin umidini uzmagan. Qur'on esa har qiyinchilik bilan birga yengillik borligini ikki marta takrorlaydi: «Albatta, qiyinchilik bilan birga yengillik bor. Albatta, qiyinchilik bilan birga yengillik bor» (Sharh, 5–6 — ma'nosi). Payg'ambarimiz: «Ey Allohning bandalari, davolaninglar. Alloh har bir dardga davo qo'ygan», deganlar (Abu Dovud 3855, Termiziy 2038) — bu ruhiy kasalliklarga ham tegishli.</p>`},
 {lbl:D, h:"Ruhiy salomatlik raqamlarda", deep:true, html:`
  <p>JSST ma'lumotiga ko'ra, depressiya kattalarning taxminan 5,7 foizida uchraydi va ayollarda erkaklarga qaraganda bir yarim barobar ko'p. Homiladorlik paytida va tug'ruqdan keyin ayollarning o'n foizdan ortig'i depressiyani boshdan kechiradi — bu ona va bola uchun alohida e'tibor talab qiladi.</p>
  <p>Depressiya va xavotir tufayli jahon iqtisodiyoti yiliga taxminan bir trillion dollarlik mehnat unumdorligini yo'qotadi. Ruhiy salomatlikka sarflangan har bir dollar sog'liq va mehnat qobiliyati orqali bir necha barobar qaytishi hisoblangan.</p>`},
 {lbl:X, h:"Salomatlik beruvchi", html:`
  <p>Ko'rinmas og'riqdan boshlab, qayg'u va depressiya farqini, davolash yo'llarini va yordam so'rashning muhimligini ko'rdik. Ruhiy salomatlik ham tananing salomatligi kabi g'amxo'rlik talab qiladi.</p>
  <p>Har qanday nuqsondan salomat va bandalariga salomatlik beruvchi Zotning ismi:</p>
  ${NM(38)}
  ${AR("هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ")}
  <p><b>Ma'nosi:</b> U shunday Allohki, Undan o'zga iloh yo'q: Podshoh, Pok, Salomat qiluvchi. <span class="src">— Hashr, 23</span></p>
  <p>Bugun bir yaqiningizdan «Qalaysiz, rostdan ham?» deb so'rang va javobini shoshilmay tinglang.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Depressiya oddiy qayg'udan nimasi bilan farq qiladi?", o:["Farqi yo'q","Ikki haftadan ko'p, deyarli har kuni davom etib, hayotga jiddiy ta'sir qiladi","Faqat bolalarda bo'ladi","Faqat bir kun davom etadi"], a:1},
  {q:"Depressiya haqida qaysi gap to'g'ri?", o:["Bu iymonsizlik belgisi","Bu davolanadigan kasallik","Uni hech narsa bilan davolab bo'lmaydi","Bu faqat dangasalik"], a:1},
  {q:"Sekin nafas olish tanaga qanday ta'sir qiladi?", o:["Yurakni tezlashtiradi","Yurak urishini sekinlashtirib, tinchlantiradi","Qandni oshiradi","Hech qanday"], a:1},
  {q:"«Ey Allohning bandalari, davolaninglar» hadisi qaysi to'plamlarda?", o:["Abu Dovud va Termiziy","Faqat Buxoriy","Faqat Muslim","Hech qaysida"], a:0},
  {q:"«Men g'am-g'ussamni faqat Allohga shikoyat qilaman» — kimning so'zi?", o:["Yoqub alayhissalom","Yusuf alayhissalom","Ibrohim alayhissalom","Ayyub alayhissalom"], a:0}],
 think:"Nima uchun ko'p odamlar ruhiy qiyinchilik haqida gapirishdan uyaladi? Bu holatni qanday o'zgartirish mumkin?"
};
E[38]={ sim:{after:1,id:'breathe'}, share:{quote:"Ruhiy og'riq ko'rinmaydi, lekin u ham haqiqiy va u ham davolanadi.", ar:"إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ", mean:"«G'am-g'ussamni faqat Allohga shikoyat qilaman» — Yusuf, 86"} };

// ================= 39: Qarish =================
L[39]={ title:"Qarish", parts:[
 {lbl:B1, h:"Zaiflikdan kuchga, kuchdan zaiflikka", html:`
  <p>Chaqaloq boshini ham ko'tara olmaydi. Yigirma yildan keyin u og'ir yuk ko'taradi, yuguradi, tog'ga chiqadi. Yana ellik yildan keyin esa zinaga chiqish qiyinlashadi, sochlar oqaradi, xotira susayadi. Bu yo'lni har bir inson bosib o'tadi.</p>
  <p>Kasalliklar bo'limini qarish bilan yakunlaymiz: u kasallik emas, lekin ko'p kasalliklarning eng katta xavf omili.</p>`},
 {lbl:BI, h:"Hujayralar qanday qariydi?", html:`
  <p>Qarish bitta sababdan emas, ko'p jarayonlar birgalikda keladi. 5-darsda ko'rgan xromosoma uchlari — <b>telomerlar</b> — har bo'linishda qisqaradi va ma'lum chegaradan keyin hujayra bo'linishni to'xtatadi. DNKda yillar davomida mayda shikastlar to'planadi (35-dars). Mitoxondriyalar samarasi kamayadi. To'xtagan, lekin o'lmagan «keksa» hujayralar atrofga yallig'lanish moddalarini chiqaradi (31-dars). Oqsillarni tozalash tizimi sekinlashadi.</p>
  <p>Tanada esa bu o'zgarishlar shunday ko'rinadi: mushak massasi o'ttiz yoshdan keyin har o'n yilda bir necha foizga kamayadi, suyak zichligi pasayadi (16-dars), teri kollageni kamayib, ajin paydo bo'ladi, ko'z gavhari qattiqlashib, yaqinni ko'rish qiyinlashadi, yurak va tomirlar elastikligini yo'qotadi.</p>
  <p>Lekin qarish sur'ati hammada bir xil emas va uni sezilarli darajada o'zgartirish mumkin. Quyidagi tajribada muntazam harakat qiladigan va qilmaydigan odamning mushak kuchini yillar davomida solishtiring.</p>`},
 {lbl:BI, h:"Sog'lom qarish", html:`
  <p>Tajriba ko'rsatdi: muntazam harakat qiluvchi odam etmish yoshida ham harakatsiz ellik yoshli odam kuchida bo'lishi mumkin. Mushaklarga yuk berish, yurish, muvozanat mashqlari yiqilish va suyak sinishi xavfini kamaytiradi.</p>
  <p><b>Demensiya</b> — xotira, fikrlash va kundalik ishlarni bajarish qobiliyatining qarish uchun odatiydan ko'proq susayishi. JSST ma'lumotiga ko'ra, 2021-yilda dunyoda 57 million odam demensiya bilan yashagan va har yili 10 millionga yaqin yangi holat qo'shiladi. Eng ko'p uchraydigan sababi — Altsgeymer kasalligi. Demensiya qarishning muqarrar qismi emas: jismoniy faollik, chekmaslik, qon bosimi va qandni nazorat qilish, eshitishni asrash, ijtimoiy faollik va yangi narsalarni o'rganish xavfni kamaytiradi.</p>
  <p>Dunyoda o'rtacha umr ko'rish davomiyligi XX asr boshidagi 30 yil atrofidan bugun 70 yildan oshdi. Bunga asosan bolalar o'limining kamayishi, vaksinalar, toza suv, antibiotiklar va yaxshi ovqatlanish sabab bo'ldi.</p>`},
 {lbl:CH, h:"Insonning yo'li", html:`
  <p>Olimlar qarishni sekinlatish ustida jadal ishlamoqda va hayvonlarda ba'zi usullar umrni uzaytirgan. Ammo hech bir tadqiqot o'limni bekor qilmagan va qila olmaydi: tana bir kun o'z omonatini topshiradi.</p>
  <p>Qur'on inson hayotining butun yo'lini bitta oyatda chizadi:</p>
  ${AR("اللَّهُ الَّذِي خَلَقَكُم مِّن ضَعْفٍ ثُمَّ جَعَلَ مِن بَعْدِ ضَعْفٍ قُوَّةً ثُمَّ جَعَلَ مِن بَعْدِ قُوَّةٍ ضَعْفًا وَشَيْبَةً ۚ يَخْلُقُ مَا يَشَاءُ ۖ وَهُوَ الْعَلِيمُ الْقَدِيرُ")}
  <p><b>Ma'nosi:</b> Alloh sizlarni zaiflikdan yaratgan, so'ng zaiflikdan keyin kuch bergan, so'ng kuchdan keyin zaiflik va oqarishni bergan Zotdir. U xohlaganini yaratadi. U biluvchi va qodirdir. <span class="src">— Rum, 54</span></p>
  <p>Bu oyat — hayotning egri chizig'i: tajribadagi grafik aynan shunday ko'tarilib, keyin tushadi. Islom keksalarni hurmat qilishni, ularga g'amxo'rlik qilishni buyuradi: «Ularga "uf" ham dema» (Isro, 23 — ma'nosi).</p>`},
 {lbl:D, h:"Qarish raqamlarda", deep:true, html:`
  <p>JSST ma'lumotiga ko'ra, 2060-yillar oxiriga borib dunyoda 60 yoshdan oshganlar soni 2,5 milliardga yetib, 18 yoshgacha bo'lganlar sonidan oshib ketadi. 80 yoshdan oshganlar soni 2023–2060-yillar orasida uch barobardan ko'proq oshib, 545 millionga yetishi kutilmoqda.</p>
  <p>Mushak kuchini saqlash uchun kattalarga haftasiga kamida 150 daqiqa o'rtacha jismoniy faollik va haftada kamida ikki kun mushaklarni kuchaytiruvchi mashqlar tavsiya etiladi; keksalarga qo'shimcha ravishda muvozanat mashqlari.</p>`},
 {lbl:X, h:"Boqiy Zot", html:`
  <p>Zaiflikdan kuchga, kuchdan zaiflikka bo'lgan yo'ldan boshlab, hujayralarning qarishini, sog'lom qarish yo'llarini va demensiyani ko'rdik. Shu bilan beshinchi bo'lim tugadi.</p>
  <p>Hamma narsa fano bo'ladigan, O'zi esa abadiy qoladigan Zotning ismi:</p>
  ${NM(39)}
  ${AR("كُلُّ مَنْ عَلَيْهَا فَانٍ ﴿٢٦﴾ وَيَبْقَىٰ وَجْهُ رَبِّكَ ذُو الْجَلَالِ وَالْإِكْرَامِ ﴿٢٧﴾")}
  <p><b>Ma'nosi:</b> Uning (yerning) ustidagi har bir narsa fanodir. Ulug'lik va ikrom egasi bo'lgan Robbingning Yuzi qoladi. <span class="src">— Rahmon, 26–27</span></p>
  <p>Payg'ambarimiz besh narsani beshtadan oldin g'animat bilishga chaqirganlar: «yoshligingni qariligingdan oldin, sog'lig'ingni kasalligingdan oldin...» (Hokim rivoyati). Bugun bir keksa qarindoshingizni ziyorat qiling yoki unga qo'ng'iroq qiling.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Xromosoma uchlaridagi, har bo'linishda qisqaradigan qism nima deyiladi?", o:["Telomer","Ribosoma","Alveola","Nefron"], a:0},
  {q:"Qarishda mushak kuchini saqlashning eng samarali yo'li qaysi?", o:["Ko'p uxlash","Muntazam jismoniy faollik","Faqat vitamin ichish","Kam harakat qilish"], a:1},
  {q:"JSST bo'yicha 2021-yilda dunyoda qancha odam demensiya bilan yashagan?", o:["5,7 million","57 million","570 million","5,7 milliard"], a:1},
  {q:"Demensiya haqida qaysi gap to'g'ri?", o:["Qarishning muqarrar qismi","Xavfini turmush tarzi bilan kamaytirish mumkin","Faqat yoshlarda bo'ladi","Yuqumli kasallik"], a:1},
  {q:"«Zaiflikdan yaratgan, so'ng kuch bergan, so'ng zaiflik va oqarishni bergan» — qaysi oyat?", o:["Rum, 54","Rahmon, 26","Isro, 23","Hashr, 23"], a:0}],
 think:"Yoshlik va sog'liq vaqtinchalik ne'matlar. Siz ularni hozir qanday «g'animat» bilmoqchisiz?"
};
E[39]={ sim:{after:1,id:'aging'}, share:{quote:"Muntazam harakat qiluvchi etmish yoshli odam harakatsiz ellik yoshlidan kuchliroq bo'lishi mumkin.", ar:"ثُمَّ جَعَلَ مِن بَعْدِ قُوَّةٍ ضَعْفًا وَشَيْبَةً", mean:"«So'ng kuchdan keyin zaiflik va oqarishni berdi» — Rum, 54"} };

// ================= Qo'shimchalar =================
Object.assign(BIO.KEY,{
 34:"Diabetda qon qandini boshqarish buziladi; 2-tur diabetning ko'p holatlarini turmush tarzi bilan oldini olish mumkin.",
 35:"Saraton — mutatsiyalar to'planib, to'xtash signallarini eshitmay qo'ygan o'z hujayramiz; uchdan bir-yarim holatining oldini olish mumkin.",
 36:"Allergiya — zararsiz narsaga, autoimmunlik — o'z tanasiga qarshi immun xato; sog'liq — muvozanat.",
 37:"Retsessiv kasallik ikkala nusxa buzilganda namoyon bo'ladi; ikki tashuvchidan farzandga 25% xavf.",
 38:"Depressiya — zaiflik emas, davolanadigan kasallik; yordam so'rash — kuch belgisi.",
 39:"Qarish ko'p hujayraviy jarayonlardan iborat; harakat va sog'lom turmush uning sur'atini sekinlatadi."
});
BIO.SECSUM[4]="Beshinchi bo'limda kasallik qanday paydo bo'lishini o'rgandik. Immunitet ikki qavatli qo'riqchi; mikroblarning ko'pchiligi esa do'st. Vaksina xavfsiz mashq bilan immun xotira beradi, yallig'lanish, isitma va og'riq ko'pincha himoyaning bir qismi. Yurak kasalliklari, diabet va saraton — dunyodagi asosiy o'lim sabablari — ko'p jihatdan turmush tarzi bilan bog'liq va ularning katta qismini oldini olish mumkin. Allergiya va autoimmun kasalliklar — qo'riqchining xatosi, irsiy kasalliklar — kitobdagi yozuv xatosi. Ruhiy kasalliklar ham haqiqiy va davolanadi. Qarish esa hayotning tabiiy yo'li. Kasallikning ko'p turi — tanadagi muvozanatning buzilishi.";
Object.assign(BIO.PLUS,{
 34:{qiyos:`<p>Insulinga qarshilik — «qulfi zanglagan eshik»ka o'xshaydi: kalit (insulin) bor, lekin eshik (hujayra) qiyin ochiladi, shuning uchun ko'proq kalit kerak bo'ladi. Vaqt o'tib kalit yasovchi (oshqozon osti bezi) charchaydi.</p><p><b>Qiyos qayerda tugaydi:</b> zanglagan qulfni moylash mumkin, lekin u o'zi tuzalmaydi. Tana esa harakat va vazn kamayishi bilan «qulflar»ning sezgirligini qisman qaytara oladi.</p>`,
  masala:[
   {q:"0,33 litrli gazli ichimlikda 35 g shakar bor. Bir choy qoshiq ≈ 4 g. Necha qoshiq?", a:"35 ÷ 4 ≈ 9 choy qoshiq."},
   {q:"JSST tavsiyasi — kuniga 25 g dan kam erkin qand. Ikki shisha ichimlik (70 g) bu chegaradan necha barobar ko'p?", a:"70 ÷ 25 = 2,8 barobar."},
   {q:"90 kg odam vaznini 7 foizga kamaytirmoqchi. Necha kg kamaytirishi kerak?", a:"90 × 0,07 = 6,3 kg."}]},
 35:{qiyos:`<p>Saraton — mashinada ketma-ket buzilishlarga o'xshaydi: gaz pedali qotib qoldi, tormoz ishlamay qoldi, rul buzildi. Har biri alohida xavfli emas, birgalikda esa halokat.</p><p><b>Qiyos qayerda tugaydi:</b> buzilgan mashina boshqa mashinalarga tarqalmaydi. Saraton hujayralari esa qon va limfa orqali tananing boshqa joylariga tarqalishi (metastaz) mumkin — shuning uchun erta aniqlash juda muhim.</p>`,
  masala:[
   {q:"2022-yilda 20 million yangi holat, 2050-yilga 35 million kutilmoqda. O'sish necha foiz?", a:"(35 − 20) ÷ 20 = 0,75, ya'ni 75 foiz."},
   {q:"2,5 million o'pka saratoni holati 20 million umumiy holatning necha foizi?", a:"2,5 ÷ 20 = 0,125, ya'ni 12,5 foiz — har sakkiz saratondan biri."},
   {q:"Agar holatlarning 40 foizi oldini olish mumkin bo'lsa, 20 million holatdan qanchasi?", a:"20 × 0,4 = 8 million holat yiliga."}]},
 36:{qiyos:`<p>Allergiya — juda sezgir signalizatsiyaga o'xshaydi: mushuk o'tganda ham butun uy sirena chaladi. Autoimmunlik esa qo'riqchining o'z uyining egasini o'g'ri deb ushlashiga o'xshaydi.</p><p><b>Qiyos qayerda tugaydi:</b> signalizatsiyani sozlash oson. Immun tizimini «qayta sozlash» esa juda murakkab — allergen immunoterapiyasi oylar va yillar davom etadi.</p>`,
  masala:[
   {q:"Aholining 10 foizida autoimmun kasallik bo'lsa, 36 million aholida qancha odam?", a:"36 000 000 × 0,1 = 3,6 million."},
   {q:"Autoimmun kasalliklar ayollarda erkaklarga qaraganda 2 barobar ko'p bo'lsa, 3,6 million bemordan taxminan nechtasi ayol?", a:"Ayollar 2 qism, erkaklar 1 qism: 3,6 ÷ 3 × 2 = 2,4 million ayol."},
   {q:"Anafilaksiyada yordam 5 daqiqada keldi, boshqa holatda 25 daqiqada. Necha barobar tez?", a:"25 ÷ 5 = 5 barobar — bunday holatda har daqiqa muhim."}]},
 37:{qiyos:`<p>Retsessiv irsiylanish — ikki nusxali kitobga o'xshaydi: bir nusxada xato bo'lsa, ikkinchisidan o'qiladi. Ikkala nusxada bir joyda xato bo'lsagina o'qib bo'lmaydi.</p><p><b>Qiyos qayerda tugaydi:</b> kitobni tuzatish mumkin. Genni tuzatish esa endigina boshlanmoqda va faqat ba'zi kasalliklar uchun; shuning uchun hozircha asosiy yo'l — xavfni oldindan bilish va maslahat.</p>`,
  masala:[
   {q:"Ikki tashuvchidan 4 farzand tug'ildi. O'rtacha nechtasi kasal, nechtasi tashuvchi, nechtasi sog'lom bo'lishi kutiladi?", a:"Kasal: 1 (25%), tashuvchi: 2 (50%), sog'lom va tashuvchi emas: 1 (25%). Lekin har bir farzand uchun ehtimol alohida: hammasi sog'lom yoki hammasi kasal bo'lishi ham mumkin."},
   {q:"Bir ota-ona tashuvchi, ikkinchisi sog'lom (tashuvchi emas). Farzandning kasal bo'lish ehtimoli qancha?", a:"0 foiz — kasallik uchun ikkala nusxa kerak. Lekin farzandlarning 50 foizi tashuvchi bo'ladi."},
   {q:"Tug'ma nuqson xavfi 2,5% dan 5% ga oshdi. 1000 tug'ilishda qancha qo'shimcha holat?", a:"1000 × (0,05 − 0,025) = 25 qo'shimcha holat."}]},
 38:{qiyos:`<p>Ruhiy salomatlik — jismoniy salomatlik kabi: kimdir sovuq qotadi, kimdir depressiyaga tushadi. Singan oyoqqa gips kerak bo'lgani kabi, depressiyaga ham davo kerak. Do'stning qo'llab-quvvatlashi esa tayoqqa o'xshaydi: davo emas, lekin yurishga yordam beradi.</p><p><b>Qiyos qayerda tugaydi:</b> singan oyoqni rentgen ko'rsatadi. Ruhiy og'riqni esa ko'pincha faqat suhbat va diqqatli tinglash ochadi.</p>`,
  masala:[
   {q:"Kattalarning 5,7 foizida depressiya bo'lsa, 25 million katta yoshli aholida qancha odam?", a:"25 000 000 × 0,057 ≈ 1,4 million."},
   {q:"Ularning faqat uchdan biri yordam olsa, qancha odam yordamsiz qoladi?", a:"1,4 mln × 2/3 ≈ 0,95 million."},
   {q:"Nafas mashqi: 4 soniya nafas olish, 6 soniya chiqarish. Bir daqiqada necha nafas?", a:"Bir nafas 10 soniya: 60 ÷ 10 = 6 nafas daqiqasiga (odatdagi 12–20 o'rniga)."}]},
 39:{qiyos:`<p>Qarish — uyning eskirishiga o'xshaydi: tom oqa boshlaydi, quvurlar zanglaydi, bo'yoq ko'chadi. Yaxshi qaralgan uy esa yuz yil ham turadi.</p><p><b>Qiyos qayerda tugaydi:</b> uyni butunlay ta'mirlab, yangidek qilish mumkin. Tanani esa faqat ehtiyot qilish mumkin: vaqt orqaga qaytmaydi, va har bir tananing muddati bor.</p>`,
  masala:[
   {q:"30 yoshdan keyin mushak massasi har 10 yilda 5 foizga kamaysa, 70 yoshda (30 dan 40 yil o'tib) taxminan qancha qoladi?", a:"Har 10 yilda 0,95 ga ko'paytiramiz: 0,95⁴ ≈ 0,81, ya'ni ≈ 81 foiz. Harakatsizlikda kamayish ancha tezroq bo'lishi mumkin."},
   {q:"Haftasiga 150 daqiqa yurish kerak. Haftada 5 kun yursangiz, kuniga necha daqiqa?", a:"150 ÷ 5 = 30 daqiqa."},
   {q:"O'rtacha umr 30 yildan 73 yilga oshdi. Necha barobar?", a:"73 ÷ 30 ≈ 2,4 barobar."}]}
});
Object.assign(BIB,{
  whodiab:"JSST, «Diabetes» ma'lumot varag'i, 2024; NCD-RisC, The Lancet, 2024.",
  dpp:"Diabetes Prevention Program Research Group, NEJM, 2002 (turmush tarzi o'zgarishi diabet xavfini 58% ga kamaytirgan).",
  globocan:"F. Bray va boshq., «Global cancer statistics 2022: GLOBOCAN», CA Cancer J Clin, 2024; IARC.",
  hallmarks:"D. Hanahan, R. Weinberg, «Hallmarks of Cancer», Cell, 2000, 2011.",
  leap:"G. Du Toit va boshq., «Randomized trial of peanut consumption in infants at risk for peanut allergy» (LEAP), NEJM, 2015.",
  conrad:"N. Conrad va boshq., autoimmun kasalliklar tarqalishi (22 million kishi), The Lancet, 2023.",
  bennett:"R. Bennett va boshq., «Genetic counseling and screening of consanguineous couples», J Genet Couns, 2002.",
  whodep:"JSST, «Depression» ma'lumot varag'i, 2025.",
  whodem:"JSST, «Dementia» ma'lumot varag'i, 2025.",
  whoage:"JSST, keksalar salomatligi va jismoniy faollik bo'yicha tavsiyalar."
});
BIO.BIBKEYS.push('whodiab','dpp','globocan','hallmarks','leap','conrad','bennett','whodep','whodem','whoage');
Object.assign(BIO.SOURCES,{
 34:[["quran","Niso, 1; Baqara, 184"],["whodiab"],["dpp"],["ada"]],
 35:[["quran","An'om, 18"],["globocan"],["hallmarks"],["who"]],
 36:[["quran","An'om, 114"],["leap"],["conrad"],["janeway"]],
 37:[["quran","Baqara, 155; Abasa, 1–10"],["bennett"],["alberts"]],
 38:[["quran","Yusuf, 86; Sharh, 5–6; Hashr, 23"],["hadisuz","Abu Dovud 3855; Termiziy 2038"],["whodep"]],
 39:[["quran","Rum, 54; Rahmon, 26–27; Isro, 23"],["hadisuz","Hokim, «Mustadrak»"],["whodem"],["whoage"],["hayflick"]]
});
BIO.GLOSS.push(
 ["Anafilaksiya","Butun tanani qamrab olgan, hayotga xavfli allergik reaksiya. (Biologiya, 36)"],
 ["Autoimmun kasallik","Immunitetning o'z tanasi to'qimalariga hujum qilishi. (Biologiya, 36)"],
 ["Demensiya","Xotira va fikrlashning qarishdagidan ko'proq susayishi. (Biologiya, 39)"],
 ["Depressiya","Uzoq davom etuvchi, hayotga jiddiy ta'sir qiluvchi tushkunlik kasalligi. (Biologiya, 38)"],
 ["Gistamin","Allergik reaksiyada ajraladigan, qichishish va shish chaqiruvchi modda. (Biologiya, 36)"],
 ["Insulinga qarshilik","Hujayralarning insulinga sust javob berishi. (Biologiya, 34)"],
 ["Metastaz","Saraton hujayralarining tananing boshqa joylariga tarqalishi. (Biologiya, 35)"],
 ["Retsessiv","Faqat ikkala gen nusxasi o'zgarganda namoyon bo'ladigan belgi. (Biologiya, 37)"],
 ["Telomer","Xromosoma uchidagi, har bo'linishda qisqaradigan himoya qismi. (Biologiya, 39)"],
 ["Tashuvchi","Kasallik genining bitta nusxasi bor, lekin o'zi sog'lom odam. (Biologiya, 37)"]
);
})();
