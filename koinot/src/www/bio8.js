// Biologiya va tibbiyot — VI bo'lim: Shifo va tibbiyot (40–45-darslar)
(function(){
const B1="Boshlanishi", BI="Tibbiyot", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=BIO.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const FZ=(n,t)=>`<a href="#fizika/dars-${n}">${t}</a>`;
const L=BIO.LESSONS, E=BIO.EXTRAS;
const MED=`<p class="note">Bu dars tibbiyot qanday ishlashini tushuntiradi, davolanish bo'yicha maslahat emas. Dori ichish, tahlil natijasini baholash va davolanish faqat shifokor bilan.</p>`;
Object.assign(BIO.NAMES,{
  40:["الْعَلِيمُ","Al-Alim","Hamma narsani — yashirinini ham, oshkorini ham — to'liq biluvchi"],
  41:["الْخَبِيرُ","Al-Xabir","Har narsaning ichki holatidan xabardor"],
  42:["الْبَصِيرُ","Al-Basir","Hamma narsani, eng yashirinini ham ko'ruvchi"],
  43:["الشَّافِي","Ash-Shofiy","Shifo beruvchi: haqiqiy shifo faqat Undan"],
  44:["الْمُقْتَدِرُ","Al-Muqtadir","Hamma narsaga to'liq qudrati yetuvchi"],
  45:["الْجَبَّارُ","Al-Jabbor","Singanni tuzatuvchi, holni tiklovchi va hamma narsa irodasiga bo'ysunuvchi"]
});

// ================= 40: Ibn Sino =================
L[40]={ title:"Ibn Sino va tibbiyot tarixi", parts:[
 {lbl:B1, h:"Afshonalik tabib", html:`
  <p>980-yilda Buxoro yaqinidagi Afshona qishlog'ida bir bola tug'ildi. U o'n yoshida Qur'onni yod oldi, o'n olti yoshida shifokorlik qila boshladi, o'n sakkiz yoshida esa Buxoro amirini davolab, saroy kutubxonasiga kirish huquqini oldi. Bu bola — Abu Ali ibn Sino, G'arbda Avitsenna nomi bilan mashhur.</p>
  <p>Uning «Tib qonunlari» kitobi olti yuz yil davomida Yevropa universitetlarida asosiy tibbiyot darsligi bo'lib keldi. Oxirgi bo'limni — shifo va tibbiyotni — o'z yurtimizdan chiqqan shu buyuk olim bilan boshlaymiz.</p>`},
 {lbl:BI, h:"«Tib qonunlari»", html:`
  <p>«Al-Qonun fit-tibb» besh kitobdan iborat: umumiy tibbiyot, oddiy dorilar, a'zolar bo'yicha kasalliklar, butun tanaga oid kasalliklar (isitmalar, jarohatlar, zaharlanishlar) va murakkab dorilar. Ibn Sino unda yunon, hind va islom olamidagi bilimlarni jamladi va o'z tajribasi bilan boyitdi.</p>
  <p>Uning ba'zi fikrlari o'z davridan ancha oldinda edi. U sil kabi ba'zi kasalliklar yuqumli ekanini, ular suv va tuproq orqali tarqalishi mumkinligini yozgan. U qirq kunlik ajratish (karantin) haqida yozgan. Eng muhimi, u yangi dorini sinash uchun qoidalar ishlab chiqdi: dori sof bo'lishi, oddiy kasallikda sinalishi, ta'siri ko'p marta takrorlanishi, odamda sinalishi kerak va hokazo. Bugungi klinik sinovlarning g'oyaviy ildizlari shu qoidalarga borib taqaladi.</p>
  <p>Quyidagi xronologiyada tibbiyot tarixining asosiy bosqichlarini ko'ring.</p>`},
 {lbl:BI, h:"Islom olamidagi tibbiyot", html:`
  <p>Ibn Sino yolg'iz emas edi. Abu Bakr ar-Roziy IX–X asrlarda chechak va qizamiqni bir-biridan farqlab, ularning birinchi aniq tavsifini yozdi. Andalusiyalik az-Zahraviy jarrohlik asboblarining birinchi tasvirlangan to'plamlaridan birini yaratdi (45-dars). Ibn an-Nafis XIII asrda qonning o'pka orqali kichik aylanishini tasvirladi — Yevropada bu uch asrdan keyin qayta kashf etildi.</p>
  <p>Islom olamida <b>bimoristonlar</b> — kasalxonalar — qurilgan: ularda bemorlar kasalligiga qarab alohida bo'limlarga joylashtirilgan, dori-darmon bepul berilgan, shifokorlar imtihon topshirib ruxsat olgan, ruhiy kasallar uchun ham bo'limlar bo'lgan.</p>
  <p>Bu olimlar uchun ilm va iymon qarama-qarshi emas edi. Ular tabiatni Allohning kitobi deb bilgan va uni o'rganishni ibodat deb hisoblagan. Fizika kitobining birinchi darsidagi g'oya — koinot o'qiladigan kitob — ularning ham asosiy g'oyasi edi.</p>`},
 {lbl:CH, h:"Bilimning cheksizligi", html:`
  <p>Ibn Sino o'z davrining eng bilimdon odamlaridan biri edi. Shunga qaramay, uning kitobidagi ko'p narsalar bugun eskirgan: u qon aylanishini, mikroblarni, hujayrani bilmagan. Tibbiyot har bir avlodda yangilanadi va bugungi bilimlarimiz ham ertaga to'ldiriladi. Ilmning bu tabiati — kamtarlikka chaqiriq.</p>
  <p>Qur'on ilm bergan Zotni eslatadi:</p>
  ${AR("الَّذِي عَلَّمَ بِالْقَلَمِ ﴿٤﴾ عَلَّمَ الْإِنسَانَ مَا لَمْ يَعْلَمْ ﴿٥﴾")}
  <p><b>Ma'nosi:</b> U qalam bilan o'rgatgan Zotdir. Insonga bilmagan narsasini o'rgatdi. <span class="src">— Alaq, 4–5</span></p>
  <p>Va har bir bilimdondan ustun bilimdon borligini:</p>
  ${AR("وَفَوْقَ كُلِّ ذِي عِلْمٍ عَلِيمٌ")}
  <p><b>Ma'nosi:</b> Har bir bilim egasidan ustun bir biluvchi bor. <span class="src">— Yusuf, 76</span></p>`},
 {lbl:D, h:"Ibn Sino raqamlarda", deep:true, html:`
  <p>Ibn Sino 980–1037-yillarda yashagan. Unga nisbat beriladigan asarlar soni 200 dan ortiq: tibbiyot, falsafa, astronomiya, kimyo, musiqa, mantiq bo'yicha. «Tib qonunlari» XII asrda lotin tiliga tarjima qilingan va XVII asrgacha Yevropa universitetlarida o'qitilgan; u o'nlab marta qayta nashr etilgan.</p>
  <p>Uning yana bir mashhur asari — «Kitob ash-shifo» — tibbiyot emas, falsafa va tabiiy fanlar ensiklopediyasi. Nomi «Shifo kitobi» bo'lsa-da, u «jaholatdan shifo» ma'nosida yozilgan.</p>`},
 {lbl:X, h:"Biluvchi Zot", html:`
  <p>Afshonalik boladan boshlab, «Tib qonunlari»ni, islom olamidagi tibbiyotni va bilimning cheksizligini ko'rdik. Bu bo'limda tibbiyotning bugungi usullarini o'rganamiz: tahlil, tasvir, dori, jarrohlik va boshqalar.</p>
  <p>Hamma narsani to'liq biluvchi Zotning ismi:</p>
  ${NM(40)}
  <p>Payg'ambarimiz: «Kim ilm talab qilib yo'lga chiqsa, Alloh unga jannat yo'lini oson qiladi», deganlar (Muslim, 2699). Bugun Ibn Sino haqida bir maqola o'qing yoki Buxorodagi Ibn Sino muzeyini ziyorat qilishni rejalashtiring.</p>`}
 ],
 quiz:[
  {q:"Ibn Sino qayerda tug'ilgan?", o:["Bag'dodda","Buxoro yaqinidagi Afshonada","Qohirada","Damashqda"], a:1},
  {q:"Ibn Sinoning mashhur tibbiyot asari qaysi?", o:["«Tib qonunlari»","«Boburnoma»","«Qutadg'u bilig»","«Devonu lug'otit turk»"], a:0},
  {q:"Chechak va qizamiqni birinchi bo'lib aniq farqlagan olim kim?", o:["Ar-Roziy","Ibn Sino","Beruniy","Xorazmiy"], a:0},
  {q:"Islom olamidagi kasalxonalar qanday atalgan?", o:["Madrasa","Bimoriston","Karvonsaroy","Rasadxona"], a:1},
  {q:"«Har bir bilim egasidan ustun bir biluvchi bor» — qaysi oyat?", o:["Yusuf, 76","Alaq, 4","Baqara, 32","Isro, 85"], a:0}],
 think:"Ibn Sinoning kitobidagi ko'p narsalar bugun eskirgan, lekin u hamon buyuk olim hisoblanadi. Nima uchun?"
};
E[40]={ sim:{after:1,id:'medhist'}, share:{quote:"Afshonalik bolaning kitobi olti yuz yil Yevropada asosiy tibbiyot darsligi bo'ldi.", ar:"وَفَوْقَ كُلِّ ذِي عِلْمٍ عَلِيمٌ", mean:"«Har bir bilim egasidan ustun bir biluvchi bor» — Yusuf, 76"} };

// ================= 41: Tahlillar =================
L[41]={ title:"Tashxis: tahlillarni o'qish", parts:[
 {lbl:B1, h:"Qog'ozdagi raqamlar", html:`
  <p>Laboratoriyadan qog'oz oldingiz: unda o'nlab qisqartma, raqam va qavs ichida yana raqamlar. Ba'zilari yulduzcha yoki qizil rang bilan belgilangan. Ko'pchilik bu qog'ozga qarab xavotirga tushadi yoki aksincha, hech narsa tushunmay chetga qo'yadi.</p>
  <p>Bugun tahlil natijasi nimani anglatishini va nimani anglatmasligini o'rganamiz. Maqsad — o'zingizga tashxis qo'yish emas, shifokor bilan to'g'ri gaplasha olish.</p>`},
 {lbl:BI, h:"«Me'yor» nima?", html:`
  <p>Har bir ko'rsatkich yonida <b>me'yoriy oraliq</b> (referens interval) yoziladi. U qanday aniqlanadi? Ko'p sog'lom odamlarda o'lchab, ularning o'rtadagi 95 foizi tushgan oraliq olinadi. Demak, ta'rif bo'yicha sog'lom odamlarning har 20 tadan biri har bir ko'rsatkich bo'yicha oraliqdan biroz tashqariga chiqadi. Yigirma ko'rsatkichli tahlilda sog'lom odamda ham bitta-ikkita «yulduzcha» bo'lishi odatiy hol.</p>
  <p>Shuning uchun shifokor bitta raqamga emas, butun manzaraga qaraydi: belgilar, ko'rik, boshqa ko'rsatkichlar, avvalgi tahlillar, yosh va jins. Me'yoriy oraliq laboratoriya, uskuna, yosh va jinsga qarab farq qiladi — shu sabab har doim o'sha qog'ozdagi oraliqqa qaraladi.</p>
  <p>Quyidagi namunaviy tahlil qog'ozida har bir qatorni bosib, ko'rsatkich nimani bildirishini o'qing.</p>`},
 {lbl:BI, h:"Eng ko'p uchraydigan tahlillar", html:`
  <p><b>Umumiy qon tahlili</b> qon hujayralarini sanaydi (19-dars): gemoglobin va eritrotsitlar kam bo'lsa — kamqonlik bo'lishi mumkin; leykotsitlar ko'p bo'lsa — ko'pincha infeksiya yoki yallig'lanish; trombotsitlar qon ivishi haqida xabar beradi. <b>ECHT/SOE</b> (eritrotsitlar cho'kish tezligi) — yallig'lanishning umumiy, aniq bo'lmagan belgisi.</p>
  <p><b>Biokimyoviy tahlil</b> a'zolar ishini ko'rsatadi: glyukoza — qon qandi (34-dars); ALT va AST — jigar hujayralari shikastlanganda qonga chiqadigan fermentlar (22-dars); kreatinin — buyrak qanchalik yaxshi filtrlashini ko'rsatadi; xolesterin va uning fraksiyalari — yurak-qon tomir xavfi (33-dars).</p>
  <p>Tahlilning ham xatosi bo'ladi: noto'g'ri tayyorgarlik (masalan, och qoringa topshirilmagan qand), namunaning uzoq saqlanishi, dori ta'siri. Kutilmagan natija ko'pincha qayta tekshiriladi.</p>`},
 {lbl:CH, h:"Raqamlar inson emas", html:`
  <p>Zamonaviy tibbiyot tanani yuzlab raqam bilan o'lchay oladi. Lekin raqamlar faqat bir lahzalik suratni beradi va ular inson emas: ikki odamda bir xil raqam turli ma'noga ega bo'lishi mumkin. Tahlilni o'qish — ilm, uni insonga bog'lash esa shifokorlik san'ati.</p>
  <p>Eng aniq tahlil ham tananing barcha sirlarini ochmaydi. Ko'p kasalliklarning sababi hamon noma'lum.</p>
  ${AR("وَمَا أُوتِيتُم مِّنَ الْعِلْمِ إِلَّا قَلِيلًا")}
  <p><b>Ma'nosi:</b> Sizlarga ilmdan faqat ozgina berilgan. <span class="src">— Isro, 85</span></p>
  <p>Tahlil natijasini internetda qidirib, o'zingizga og'ir tashxis qo'yish — ko'p keraksiz xavotirning sababi. Natijani doim uni buyurgan shifokor bilan muhokama qiling.</p>`},
 {lbl:D, h:"Tahlilga tayyorgarlik", deep:true, html:`
  <p>Ko'p qon tahlillari ertalab, och qoringa (8–12 soat ovqat yemasdan, suv ichish mumkin) topshiriladi. Oldingi kuni og'ir jismoniy mashq, spirtli ichimlik va juda yog'li ovqatdan saqlanish tavsiya etiladi. Doimiy ichadigan dorilar haqida shifokor yoki laborantga aytish kerak — ba'zilari natijaga ta'sir qiladi.</p>
  <p>Agar 20 ta ko'rsatkich tekshirilsa va har biri uchun sog'lom odamning 5 foizi oraliqdan chiqsa, sog'lom odamda kamida bitta ko'rsatkich «me'yordan tashqari» bo'lish ehtimoli taxminan 64 foiz (1 − 0,95²⁰).</p>`},
 {lbl:X, h:"Xabardor Zot", html:`
  <p>Qog'ozdagi raqamlardan boshlab, me'yoriy oraliq nima ekanini, asosiy tahlillarni va raqamlarning chegarasini ko'rdik.</p>
  <p>Har narsaning ichki holatidan xabardor Zotning ismi:</p>
  ${NM(41)}
  ${AR("إِنَّ اللَّهَ عَلِيمٌ خَبِيرٌ")}
  <p><b>Ma'nosi:</b> Albatta, Alloh biluvchi va xabardordir. <span class="src">— Hujurot, 13</span></p>
  <p>Avvalgi tahlil natijalaringizni bitta papkaga yoki telefoningizga yig'ib qo'ying — shifokor uchun o'zgarishlarni ko'rish juda muhim.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Tahlildagi «me'yoriy oraliq» qanday aniqlanadi?", o:["Barcha odamlarning hammasi","Ko'p sog'lom odamlarning o'rtadagi 95 foizi","Kasallarning o'rtachasi","Tasodifan"], a:1},
  {q:"Sog'lom odamning bitta ko'rsatkichi me'yordan biroz chiqsa, bu nimani anglatadi?", o:["Albatta og'ir kasallik","Ko'pincha odatiy hol — shifokor butun manzaraga qaraydi","Tahlil hech qachon xato qilmaydi","Darhol operatsiya kerak"], a:1},
  {q:"Kreatinin qaysi a'zo ishini ko'rsatadi?", o:["Buyrak","Ko'z","Teri","Quloq"], a:0},
  {q:"ALT va AST asosan qaysi a'zo haqida xabar beradi?", o:["Jigar","Suyak","O'pka","Miya"], a:0},
  {q:"«Sizlarga ilmdan faqat ozgina berilgan» — qaysi oyat?", o:["Isro, 85","Hujurot, 13","Yusuf, 76","Alaq, 5"], a:0}],
 think:"Bitta raqam bilan odam haqida xulosa chiqarish qanday xatolarga olib kelishi mumkin? Hayotda bunga o'xshash holatlarga misol keltiring."
};
E[41]={ sim:{after:1,id:'labsheet'}, share:{quote:"Sog'lom odamlarning har 20 tadan biri har bir ko'rsatkichda «me'yordan» biroz chiqadi.", ar:"وَمَا أُوتِيتُم مِّنَ الْعِلْمِ إِلَّا قَلِيلًا", mean:"«Sizlarga ilmdan faqat ozgina berilgan» — Isro, 85"} };

// ================= 42: Tibbiy tasvir =================
L[42]={ title:"Tanaga ichidan qarash: rentgen, UZI, MRT", parts:[
 {lbl:B1, h:"Xotinning qo'li", html:`
  <p>1895-yil dekabrida nemis fizigi Vilgelm Rentgen laboratoriyasida noma'lum nurlar bilan tajriba qilayotgan edi. U rafiqasining qo'lini nur yo'liga qo'yib, fotoplastinkaga tushirdi: suratda suyaklar va barmoqdagi uzuk aniq ko'rindi. Rafiqasi suratni ko'rib, «Men o'z o'limimni ko'rdim» degan ekan.</p>
  <p>Shu kundan boshlab shifokorlar birinchi marta tanani kesmasdan ichiga qaray oldi. Bugun buning bir necha usuli bor va ularning hammasi fizika qonunlariga tayanadi.</p>`},
 {lbl:BI, h:"To'rt xil «ko'z»", html:`
  <p><b>Rentgen</b> — fizika kitobining ${FZ(18,"yorug'lik darsida")} ko'rgan elektromagnit to'lqinlarning eng qisqa va kuchlilaridan biri. Ular yumshoq to'qimadan oson o'tadi, suyakdagi kalsiydan esa qiyin. Shuning uchun suratda suyaklar oq, o'pka qora ko'rinadi. <b>Kompyuter tomografiya (KT)</b> — rentgen trubkasi tanani aylanib, yuzlab surat oladi va kompyuter ulardan tananing «kesimlarini» quradi.</p>
  <p><b>Ultratovush (UZI)</b> — fizika kitobining ${FZ(17,"tovush darsidagi")} ko'rshapalakning usuli. Datchik inson eshita olmaydigan yuqori chastotali tovush yuboradi va to'qimalardan qaytgan aks-sadoni qabul qiladi. Nurlanishsiz bo'lgani uchun homiladorlikda xavfsiz deb hisoblanadi.</p>
  <p><b>Magnit-rezonans tomografiya (MRT)</b> — kuchli magnit maydon (fizika kitobining ${FZ(23,"magnit darsi")}) tanadagi suv molekulalari tarkibidagi vodorod yadrolarini bir tomonga «tizadi», radio to'lqinlar ularni og'diradi, qaytishda chiqargan signallardan esa yumshoq to'qimalarning juda aniq tasviri quriladi. Quyidagi tajribada usullarni solishtiring.</p>`},
 {lbl:BI, h:"Har bir usulning o'z o'rni", html:`
  <p>Ko'rganingizdek, har bir usul o'z ishiga yaxshi: rentgen — suyak va o'pka, UZI — yurak, qorin a'zolari va homila, KT — tez tashxis (masalan, insult yoki jarohatda), MRT — miya, orqa miya, bo'g'im va mushaklar.</p>
  <p>Rentgen va KT ionlashtiruvchi nurlanish beradi. Uning miqdori millizivert (mZv) bilan o'lchanadi. Inson tabiiy fondan (tuproq, havo, kosmik nurlar) yiliga o'rtacha 2–3 mZv oladi. Bitta ko'krak qafasi rentgeni taxminan 0,1 mZv — bir necha kunlik tabiiy fon. KT esa bir necha mZv. Shuning uchun tekshiruv faqat foydasi xavfidan ko'p bo'lganda buyuriladi; homiladorlikda alohida ehtiyotkorlik bilan.</p>
  <p>MRT nurlanish bermaydi, lekin kuchli magnit tufayli tanadagi ba'zi metall qurilmalar (masalan, ayrim yurak stimulyatorlari) bilan xavfli bo'lishi mumkin — shuning uchun tekshiruvdan oldin bu haqda so'raladi.</p>`},
 {lbl:CH, h:"Ko'rinadigan va ko'rinmaydigan", html:`
  <p>Tibbiy tasvir tanani tobora aniqroq ko'rsatmoqda: bugun hujayra darajasiga yaqin tasvirlar, miyaning ishlayotgan qismlarini ko'rsatadigan usullar bor. Ammo eng aniq surat ham faqat shaklni ko'rsatadi: fikrni, tuyg'uni, niyatni ko'rsata olmaydi.</p>
  <p>Qur'on qorindagi narsani faqat Alloh to'liq bilishini aytadi:</p>
  ${AR("إِنَّ اللَّهَ عِندَهُ عِلْمُ السَّاعَةِ وَيُنَزِّلُ الْغَيْثَ وَيَعْلَمُ مَا فِي الْأَرْحَامِ")}
  <p><b>Ma'nosi:</b> Albatta, qiyomat ilmi Allohning huzuridadir. U yomg'ir yog'diradi va bachadonlardagi narsani biladi. <span class="src">— Luqmon, 34</span></p>
  <p class="note">UZI bugun homilaning jinsini va ko'p xususiyatlarini ko'rsatadi. Ulamolar oyatdagi «bilish»ni faqat jins emas, homilaning butun taqdiri — umri, rizqi, baxti yoki baxtsizligi — haqidagi to'liq va oldindan bilish deb izohlaganlar. UZI tasvir beradi; taqdirni ko'rsatmaydi.</p>`},
 {lbl:D, h:"Nurlanish dozalari", deep:true, html:`
  <table class="tbl"><tr><th>Manba</th><th>Taxminiy doza</th></tr>
   <tr><td>Tish rentgeni</td><td>≈ 0,005 mZv</td></tr>
   <tr><td>Ko'krak qafasi rentgeni</td><td>≈ 0,1 mZv</td></tr>
   <tr><td>Uzoq masofaga samolyot parvozi</td><td>≈ 0,03–0,1 mZv</td></tr>
   <tr><td>Tabiiy fon (yiliga)</td><td>≈ 2,4 mZv (dunyo o'rtachasi)</td></tr>
   <tr><td>Qorin KT</td><td>≈ 8–10 mZv</td></tr></table>
  <p>Raqamlar xalqaro radiatsiya tashkilotlari ma'lumotlariga asoslangan va uskunaga qarab farq qiladi. UZI va MRT ionlashtiruvchi nurlanish bermaydi.</p>`},
 {lbl:X, h:"Ko'ruvchi Zot", html:`
  <p>Rentgenning birinchi suratidan boshlab, to'rt xil «ko'z»ni, ularning fizikasini va nurlanish dozalarini ko'rdik. Inson asboblar bilan tananing ichiga qaraydi, lekin ko'rishning ham chegarasi bor.</p>
  <p>Hamma narsani, eng yashirinini ham ko'ruvchi Zotning ismi:</p>
  ${NM(42)}
  ${AR("إِنَّ اللَّهَ بِمَا تَعْمَلُونَ بَصِيرٌ")}
  <p><b>Ma'nosi:</b> Albatta, Alloh qilayotgan ishlaringizni ko'ruvchidir. <span class="src">— Baqara, 110</span></p>
  <p>Tekshiruvga borganda avvalgi rentgen va UZI natijalaringizni o'zingiz bilan olib boring: bu takroriy nurlanishni kamaytiradi va shifokorga taqqoslash imkonini beradi.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Rentgen nurlarini kim kashf etgan?", o:["Vilgelm Rentgen","Ibn Sino","Nyuton","Paster"], a:0},
  {q:"UZI qanday to'lqinlardan foydalanadi?", o:["Rentgen nurlari","Yuqori chastotali tovush","Radioaktiv moddalar","Ko'rinadigan yorug'lik"], a:1},
  {q:"Qaysi usul ionlashtiruvchi nurlanish bermaydi?", o:["Rentgen","KT","MRT","Ikkala rentgen ham"], a:2},
  {q:"MRT qaysi fizika hodisasiga asoslangan?", o:["Kuchli magnit maydon va radio to'lqinlar","Tovush aks-sadosi","Issiqlik","Ishqalanish"], a:0},
  {q:"«U bachadonlardagi narsani biladi» — qaysi oyat?", o:["Luqmon, 34","Baqara, 110","Isro, 85","Hujurot, 13"], a:0}],
 think:"Tibbiy asboblar tananing ichini ko'rsatadi, lekin insonning ichki dunyosini ko'rsata olmaydi. Insonning qaysi «ichki holatlari»ni hech qanday asbob ko'rsata olmaydi?"
};
E[42]={ sim:{after:1,id:'imaging'}, share:{quote:"Rentgen, UZI va MRT — fizikaning uch qonuni bilan tananing ichiga qaraymiz.", ar:"إِنَّ اللَّهَ بِمَا تَعْمَلُونَ بَصِيرٌ", mean:"«Albatta, Alloh qilayotgan ishlaringizni ko'ruvchidir» — Baqara, 110"} };

// ================= 43: Dorilar =================
L[43]={ title:"Dorilar qanday ishlaydi", parts:[
 {lbl:B1, h:"Tol po'stlog'idan tabletkagacha", html:`
  <p>Ming yillar davomida turli xalqlar og'riq va isitmada tol po'stlog'i qaynatmasidan foydalangan. XIX asrda kimyogarlar undagi faol moddani — salitsinni — ajratib olishdi. 1897-yilda nemis kimyogari Feliks Xoffman undan oshqozonga kamroq zarar beradigan shaklni sintez qildi. Bu modda bugun aspirin nomi bilan mashhur.</p>
  <p>Dori qanday qilib og'riqni bosadi, isitmani tushiradi yoki infeksiyani yengadi? Bugun shuni o'rganamiz.</p>`},
 {lbl:BI, h:"Qulf va kalit", html:`
  <p>Ko'p dorilar 4-darsda ko'rgan qoidaga asoslanadi: oqsilning ishi uning shakliga bog'liq. Dori molekulasi ma'lum bir oqsilga — ferment yoki retseptorga — kalit kabi mos keladi va uning ishini kuchaytiradi yoki to'sib qo'yadi. Masalan, aspirin yallig'lanish va og'riq moddalarini ishlab chiqaruvchi fermentni to'sadi (31-dars). Insulin dori sifatida o'zining tabiiy vazifasini bajaradi (23-dars).</p>
  <p>Tanaga kirgan dori qonga so'riladi, kerakli joyga yetadi, so'ng jigarda parchalanib (22-dars), buyrak yoki ichak orqali chiqib ketadi. Qondagi miqdori ko'tariladi, keyin asta pasayadi. Miqdor yarmiga tushishi uchun ketadigan vaqt <b>yarim yemirilish davri</b> deyiladi. Dori qanchalik tez-tez ichilishi shunga bog'liq.</p>
  <p>Quyidagi tajribada dorini muntazam va noto'g'ri ichganda qondagi miqdori qanday o'zgarishini ko'ring.</p>`},
 {lbl:BI, h:"Doza zaharni belgilaydi", html:`
  <p>Tajriba ko'rsatdi: dori faqat ma'lum oraliqda — <b>davolovchi oraliqda</b> — foyda beradi. Kam bo'lsa — ta'sir qilmaydi, ko'p bo'lsa — zararli. XVI asrda shveytsariyalik tabib Paratsels aytganidek: «Hamma narsa zahar, zahar bo'lmagan narsa yo'q; faqat doza zaharni zahar bo'lmagandan ajratadi».</p>
  <p>Masalan, paratsetamol to'g'ri dozada xavfsiz og'riq qoldiruvchi, lekin me'yordan ko'p ichilsa, jigarni og'ir shikastlaydi. Ko'p sovuqqa qarshi aralash dorilar ham paratsetamol saqlaydi va ularni bir vaqtda ichish tasodifiy ortiqcha dozaga olib kelishi mumkin. Shuning uchun dori yo'riqnomasini o'qish va faol moddaga qarash juda muhim.</p>
  <p>Har bir yangi dori bozorga chiqishdan oldin bir necha bosqichli <b>klinik sinovdan</b> o'tadi: avval oz sonli sog'lom ko'ngillilarda xavfsizlik, keyin bemorlarda samaradorlik, so'ng minglab bemorlarda «platsebo» (ta'sirsiz modda) yoki eski dori bilan solishtirish. Ibn Sinoning dori sinash qoidalari (40-dars) shu yo'lning boshida turadi.</p>`},
 {lbl:CH, h:"Shifo kimdan?", html:`
  <p><b>Platsebo</b> hodisasi tibbiyotning eng qiziq sirlaridan biri: ta'sirsiz tabletka ichgan bemorlarning bir qismi o'zini sezilarli yaxshi his qiladi, ayniqsa og'riq va kayfiyat bilan bog'liq holatlarda. Ishonch va umid tanaga ta'sir qiladi. Shuning uchun haqiqiy dori platsebodan ishonchli darajada yaxshiroq ekani isbotlanishi kerak.</p>
  <p>Dori — vosita, shifo esa Allohdan. Payg'ambarimiz bemorni ziyorat qilganda shunday duo qilganlar:</p>
  <p><b>«Allohumma Robban-nas, azhibil ba's, ishfi antash-Shofiy, la shifa'a illa shifa'uk, shifa'an la yug'odiru saqoma»</b> — «Allohim, ey odamlarning Robbi, dardni ketkaz, shifo ber, Sen Shifo beruvchisan, Sening shifongdan boshqa shifo yo'q, kasallikdan asar qoldirmaydigan shifo ber» (Buxoriy 5743, Muslim 2191).</p>
  ${AR("وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ")}
  <p><b>Ma'nosi:</b> Biz Qur'ondan mo'minlar uchun shifo va rahmat bo'lgan narsalarni nozil qilamiz. <span class="src">— Isro, 82</span></p>`},
 {lbl:D, h:"Dori yorlig'ini o'qish", deep:true, html:`
  <p>Dorining tijorat nomi (masalan, turli firmalarning nomlari) va <b>faol moddasi</b> (xalqaro nomi) bo'ladi. Bir xil faol moddali dorilar — generiklar — turli nomlar va narxlarda sotiladi, lekin ta'siri asosan bir xil. Ikki dorini birga ichishdan oldin ularning faol moddalari bir xil emasligini tekshirish kerak.</p>
  <p>Yo'riqnomada doza, ichish vaqti (ovqatdan oldin/keyin), qarshi ko'rsatmalar (kimlar ichmasligi kerak), nojo'ya ta'sirlar va boshqa dorilar bilan o'zaro ta'sir yoziladi. Dorini bolalarga kattalar dozasida bermaslik, muddati o'tgan dorini ichmaslik va boshqaga buyurilgan dorini ichmaslik — asosiy qoidalar.</p>`},
 {lbl:X, h:"Shifo beruvchi", html:`
  <p>Tol po'stlog'idan boshlab, qulf-kalit tamoyilini, yarim yemirilish davrini, davolovchi oraliqni, klinik sinovlarni va platsebo sirini ko'rdik.</p>
  <p>Haqiqiy shifo faqat Undan bo'lgan Zotning ismi:</p>
  ${NM(43)}
  <p>Uydagi dori qutingizni tekshiring: muddati o'tganlarini chiqarib tashlang, qolganlarini bolalar qo'li yetmaydigan joyga qo'ying.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Ko'p dorilar qanday tamoyil asosida ishlaydi?", o:["Qulf va kalit: ma'lum oqsilga mos kelib","Tasodifan","Faqat issiqlik bilan","Faqat ruhiy ta'sir bilan"], a:0},
  {q:"Dorining qondagi miqdori yarmiga tushish vaqti nima deyiladi?", o:["Yarim yemirilish davri","Inkubatsiya davri","Davolovchi oraliq","Doza"], a:0},
  {q:"«Faqat doza zaharni zahar bo'lmagandan ajratadi» degan olim kim?", o:["Paratsels","Ibn Sino","Rentgen","Fleming"], a:0},
  {q:"Platsebo nima?", o:["Kuchli antibiotik","Ta'sirsiz modda, solishtirish uchun ishlatiladi","Vitamin","Vaksina"], a:1},
  {q:"«Qur'ondan mo'minlar uchun shifo va rahmat nozil qilamiz» — qaysi oyat?", o:["Isro, 82","Shuaro, 80","Luqmon, 34","Baqara, 110"], a:0}],
 think:"Platsebo ta'siri ishonch va umidning tanaga kuchli ta'sirini ko'rsatadi. Bu dua va tavakkul haqida nima deydi?"
};
E[43]={ sim:{after:1,id:'dose'}, share:{quote:"Dori — vosita, shifo esa Allohdan.", ar:"وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ", mean:"«Qur'ondan mo'minlar uchun shifo va rahmat nozil qilamiz» — Isro, 82"} };

// ================= 44: Antibiotiklar =================
L[44]={ title:"Antibiotiklar va qarshilik", parts:[
 {lbl:B1, h:"Unutilgan likopcha", html:`
  <p>1928-yil sentyabrida shotlandiyalik olim Aleksandr Fleming ta'tildan qaytib, laboratoriyasidagi bakteriyalar o'stirilgan likopchalarga qaradi. Ulardan biriga tasodifan mog'or tushgan edi va mog'or atrofida bakteriyalar o'lgan, bo'sh halqa hosil bo'lgan. Fleming bu mog'or bakteriyalarni o'ldiruvchi modda chiqarayotganini tushundi va uni penitsillin deb atadi.</p>
  <p>O'n yildan keyin Flori va Cheyn penitsillinni dori sifatida ishlab chiqarishni yo'lga qo'yishdi va u Ikkinchi jahon urushida millionlab yaradorni qutqardi. Bu tasodifiy kashfiyot tibbiyotni o'zgartirdi. Bugun esa u xavf ostida.</p>`},
 {lbl:BI, h:"Antibiotik qanday ishlaydi?", html:`
  <p>Antibiotiklar bakteriyaning hayotiy jarayonlarini buzadi: ba'zilari hujayra devorini qurishga to'sqinlik qiladi (penitsillin), ba'zilari bakteriya ribosomalarini (2-dars) to'sadi, ba'zilari DNK nusxalanishini buzadi. Inson hujayralari bu jihatlardan bakteriyalardan farq qilgani uchun antibiotik ularga kamroq zarar beradi.</p>
  <p>Muhim qoida: <b>antibiotiklar viruslarga ta'sir qilmaydi</b>. Shamollash, gripp va ko'p tomoq og'riqlari viruslardan bo'ladi va antibiotik ularda foyda bermaydi — faqat foydali ichak bakteriyalarini o'ldiradi (21-dars) va qarshilikni kuchaytiradi.</p>
  <p>Qarshilik qanday paydo bo'ladi? Millionlab bakteriya ichida tasodifiy mutatsiya tufayli bir nechtasi antibiotikka chidamliroq bo'lishi mumkin. Antibiotik qolganlarni o'ldirsa, chidamlilar tirik qoladi va ko'payadi. Quyidagi tajribada davolash kursini oxirigacha olib borish va erta to'xtatishni solishtiring.</p>`},
 {lbl:BI, h:"Global xavf", html:`
  <p>Tajriba ko'rsatdi: noto'g'ri ishlatilgan antibiotik sezgir bakteriyalarni o'ldirib, chidamlilarga joy bo'shatadi. Antibiotikka chidamli bakteriyalar (ba'zilari deyarli barcha dorilarga chidamli) bugun dunyo bo'ylab tarqalmoqda. 2024-yilda «The Lancet» jurnalida chop etilgan katta tadqiqotga ko'ra, 2021-yilda bevosita antibiotikka chidamlilik sababli taxminan 1,1 million kishi vafot etgan va agar choralar ko'rilmasa, 2025–2050-yillarda bu raqam jami 39 milliondan oshishi mumkin.</p>
  <p>Har birimiz qila oladigan ishlar: antibiotikni faqat shifokor buyurganda ichish; buyurilgan dozani va muddatni aniq bajarish; qolgan antibiotikni keyinroq o'zboshimchalik bilan yoki boshqaga bermaslik; virusli kasallikda antibiotik so'ramaslik; qo'l yuvish va vaksinalar orqali infeksiyalarning oldini olish (29–30-darslar). Chorvachilikda ham antibiotiklarni o'stirish uchun ishlatish qarshilikni kuchaytiradi.</p>
  <p>Yangi antibiotiklar kashf etish juda qiyin va qimmat, shuning uchun bor dorilarni asrash — butun insoniyatning vazifasi.</p>`},
 {lbl:CH, h:"Ne'matni buzmaslik", html:`
  <p>Antibiotik — ulkan ne'mat: u bilan zotiljam, sepsis, sil, jarohat infeksiyalari davolanadi, jarrohlik va tug'ruq xavfsizlashdi. Ammo uni noto'g'ri ishlatish ne'matni yo'qqa chiqarmoqda. Bu — faqat tibbiy emas, axloqiy masala ham: bugungi isrof ertangi avlodni dorisiz qoldiradi.</p>
  ${AR("وَاللَّهُ لَا يُحِبُّ الْفَسَادَ")}
  <p><b>Ma'nosi:</b> Alloh buzg'unchilikni sevmaydi. <span class="src">— Baqara, 205</span></p>
  <p>Fleming ham Nobel nutqida ogohlantirgan edi: penitsillinni noto'g'ri, kam dozada ishlatish bakteriyalarni chidamli qilishi mumkin. Uning ogohlantirishi bugun haqiqatga aylandi.</p>`},
 {lbl:D, h:"Antibiotiklar tarixi", deep:true, html:`
  <table class="tbl"><tr><th>Yil</th><th>Voqea</th></tr>
   <tr><td>1928</td><td>Fleming penitsillinni kashf etadi</td></tr>
   <tr><td>1940-yillar</td><td>Penitsillin keng ishlab chiqariladi</td></tr>
   <tr><td>1945</td><td>Fleming, Flori va Cheyn — Nobel mukofoti</td></tr>
   <tr><td>1940–1960</td><td>Antibiotiklarning «oltin davri»: ko'plab yangi sinflar topildi</td></tr>
   <tr><td>1980-yillardan</td><td>Yangi sinflar deyarli topilmadi, qarshilik o'smoqda</td></tr></table>
  <p>Ko'pchilik antibiotiklar tabiatda — tuproqdagi bakteriya va zamburug'lardan topilgan: ular million yillar davomida bir-biriga qarshi «kimyoviy qurol» ishlatib kelgan.</p>`},
 {lbl:X, h:"Qudratli Zot", html:`
  <p>Unutilgan likopchadan boshlab, antibiotiklarning ishlash yo'lini, qarshilik qanday paydo bo'lishini va global xavfni ko'rdik. Inson kashf etgan eng kuchli qurol ham noto'g'ri ishlatilsa, kuchini yo'qotadi.</p>
  <p>Hamma narsaga to'liq qudrati yetuvchi Zotning ismi:</p>
  ${NM(44)}
  ${AR("فِي مَقْعَدِ صِدْقٍ عِندَ مَلِيكٍ مُّقْتَدِرٍ")}
  <p><b>Ma'nosi:</b> (Taqvodorlar) qudratli Podshoh huzuridagi rostlik o'rindig'idadirlar. <span class="src">— Qamar, 55</span></p>
  <p>Agar uyingizda qolgan antibiotik bo'lsa, uni keyingi kasallikda o'zboshimchalik bilan ichmang — shifokor bilan maslahatlashing.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Penitsillinni kim kashf etgan?", o:["Aleksandr Fleming","Lui Paster","Edvard Jenner","Ibn Sino"], a:0},
  {q:"Antibiotiklar qaysi kasalliklarda foyda bermaydi?", o:["Bakterial zotiljamda","Virusli shamollash va grippda","Bakterial jarohat infeksiyasida","Silda"], a:1},
  {q:"Antibiotikka qarshilik qanday paydo bo'ladi?", o:["Odam tanasi antibiotikka o'rganadi","Chidamli bakteriyalar tirik qolib ko'payadi","Antibiotik eskiradi","Tasodifan yo'qoladi"], a:1},
  {q:"Antibiotikni qanday ichish kerak?", o:["O'zboshimchalik bilan","Faqat shifokor buyurganda, doza va muddatni aniq bajarib","Qo'shnidan olib","Yarim kursda to'xtatib"], a:1},
  {q:"«Alloh buzg'unchilikni sevmaydi» — qaysi oyat?", o:["Baqara, 205","Qamar, 55","Isro, 82","Rum, 41"], a:0}],
 think:"Bugungi noto'g'ri ishlatish ertangi avlodni dorisiz qoldirishi mumkin. Yana qanday ne'matlar bor, ularni keyingi avlodlar uchun asrash kerak?"
};
E[44]={ sim:{after:1,id:'resist'}, share:{quote:"Antibiotikni noto'g'ri ishlatish — ertangi avlodni dorisiz qoldirish.", ar:"وَاللَّهُ لَا يُحِبُّ الْفَسَادَ", mean:"«Alloh buzg'unchilikni sevmaydi» — Baqara, 205"} };

// ================= 45: Jarrohlik va jarohat =================
L[45]={ title:"Jarrohlik va jarohatning bitishi", parts:[
 {lbl:B1, h:"Og'riqsiz birinchi operatsiya", html:`
  <p>XIX asr o'rtasigacha jarrohlik dahshatli edi: bemorni bir necha kishi ushlab turardi, jarroh esa iloji boricha tez ishlardi — eng mohirlari oyoqni bir necha daqiqada kesib tashlagan. Operatsiyadan omon qolganlarning ko'pi keyin infeksiyadan vafot etardi.</p>
  <p>1846-yilda Bostonda tish shifokori Uilyam Morton bemorga efir hidlatdi va jarroh uning bo'ynidagi o'smani olib tashladi — bemor hech narsa sezmadi. 1867-yilda ingliz jarrohi Jozef Lister karbol kislota bilan yarani va asboblarni zararsizlantirishni boshladi va infeksiyalar keskin kamaydi. Bu ikki kashfiyot zamonaviy jarrohlikning asosi bo'ldi.</p>`},
 {lbl:BI, h:"Jarrohlikning uch ustuni", html:`
  <p>Bugungi jarrohlik uch narsaga tayanadi. <b>Og'riqsizlantirish (anesteziya)</b>: umumiy narkozda bemor chuqur uyqu kabi holatda bo'ladi, mahalliy og'riqsizlantirishda faqat bir joy sezgisiz qilinadi. <b>Aseptika</b>: steril asboblar, qo'lqoplar, xona — mikroblarni yaraga yo'l qo'ymaslik (29-dars). <b>Qon yo'qotishni nazorat qilish</b>: tomirlarni bog'lash, kuydirish va kerak bo'lsa qon quyish (19-dars).</p>
  <p>Islom olamining buyuk jarrohi — X asrda Andalusiyada yashagan Abulqosim az-Zahraviy. Uning «At-Tasrif» asarining jarrohlik bo'limida yuzlab asbob tasvirlangan va ularning ko'pi bugungi asboblarga o'xshaydi. U jarohatlarni tikishda ichakdan tayyorlangan iplardan foydalangan — ular tanada o'zi so'rilib ketadi.</p>
  <p>Ammo jarroh faqat bo'laklarni joyiga qo'yadi va tikadi. Bitkazadigan esa tananing o'zi. Quyidagi tajribada jarohat qanday bitishini kunma-kun kuzating.</p>`},
 {lbl:BI, h:"To'rt bosqichda bitish", html:`
  <p>Ko'rdingizki, jarohat to'rt bosqichda bitadi. Birinchi daqiqalarda <b>qon to'xtaydi</b>: trombotsitlar tiqin hosil qiladi (19-dars). Keyingi kunlarda <b>yallig'lanish</b>: oq qon hujayralari mikrob va o'lik to'qimani tozalaydi (31-dars). Bir haftadan boshlab <b>qurilish</b>: yangi tomirlar o'sadi, hujayralar kollagen tolalarini to'qiydi, chetlar bir-biriga tortiladi, teri qavati yopiladi. Oxirgi bosqich — <b>qayta shakllanish</b> — oylar, hatto bir-ikki yil davom etadi: kollagen tartibga keltiriladi, chandiq mustahkamlanib, oqaradi.</p>
  <p>Chandiq hech qachon asl teridek bo'lmaydi: u eng yaxshi holatda asl mustahkamlikning taxminan 80 foiziga yetadi, unda soch va ter bezlari bo'lmaydi.</p>
  <p>Bitishga ko'p narsa ta'sir qiladi: yoshi, qandli diabet (34-dars), chekish (tomirlarni toraytiradi), ovqatlanish (oqsil va C vitamini kollagen uchun kerak), yaraning tozaligi. Shuning uchun operatsiyadan oldin shifokor chekishni tashlashni maslahat beradi.</p>`},
 {lbl:CH, h:"Singanni tuzatuvchi", html:`
  <p>Jarrohlik bugun mo''jizaviy ishlarni qila oladi: yurakni almashtirish, ko'z gavharini almashtirish, robot yordamida millimetrli aniqlikdagi operatsiyalar. Ammo eng mohir jarroh ham bitta hujayrani yo'qdan yarata olmaydi. U faqat tananing o'zini tiklash qobiliyatiga sharoit yaratadi.</p>
  <p>«Jabr» so'zining asl ma'nolaridan biri — singan suyakni joyiga solib, bog'lash. O'zbek tilidagi «jarroh» so'zi ham arabcha «jaraha» — yaralash, jarohat so'zidan. Payg'ambarimiz ikki sajda orasida shunday duo qilganlar: «Allohummag'firli, varhamni, vajburni, vahdini, varzuqni» — «Allohim, meni kechir, menga rahm qil, mening holimni tikla (singanimni tuzat), meni hidoyat qil va rizq ber» (Abu Dovud 850, Termiziy 284).</p>
  ${AR("هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ")}
  <p><b>Ma'nosi (qisqacha):</b> U shunday Allohki, Undan o'zga iloh yo'q: Podshoh, Pok, Salomat qiluvchi, Omonlik beruvchi, Kuzatuvchi, G'olib, Jabbor, Ulug'. <span class="src">— Hashr, 23</span></p>`},
 {lbl:D, h:"Jarrohlik raqamlarda", deep:true, html:`
  <p>Dunyoda har yili 300 milliondan ortiq jarrohlik operatsiyasi o'tkaziladi. Shunga qaramay, xalqaro tadqiqotlarga ko'ra, dunyo aholisining katta qismi hamon xavfsiz va arzon jarrohlikdan foydalana olmaydi.</p>
  <p>2008-yilda JSST jarrohlik xavfsizligi bo'yicha oddiy nazorat ro'yxatini taklif qildi: operatsiyadan oldin bemorning ismi, operatsiya joyi, allergiyalari va boshqalar ovoz chiqarib tekshiriladi. Bir necha mamlakatdagi sinovda bu ro'yxat asoratlar va o'limni sezilarli kamaytirgan — oddiy tartib ham hayot saqlaydi.</p>`},
 {lbl:X, h:"Tiklovchi Zot", html:`
  <p>Og'riqsiz birinchi operatsiyadan boshlab, jarrohlikning uch ustunini, az-Zahraviyni va jarohatning to'rt bosqichda bitishini ko'rdik.</p>
  <p>Singanni tuzatuvchi, holni tiklovchi Zotning ismi:</p>
  ${NM(45)}
  <p>Sajda orasidagi «vajburni» duosini bugungi namozlaringizda ma'nosini his qilib o'qing. Agar operatsiya kutayotgan bo'lsangiz, shifokorning tayyorgarlik bo'yicha ko'rsatmalariga aniq amal qiling.</p>
  ${MED}`}
 ],
 quiz:[
  {q:"Efir bilan og'riqsizlantirib, birinchi ommaviy operatsiya qaysi yili o'tkazilgan?", o:["1546","1846","1946","1996"], a:1},
  {q:"Yarani va asboblarni zararsizlantirishni joriy qilgan jarroh kim?", o:["Jozef Lister","Fleming","Rentgen","Paratsels"], a:0},
  {q:"«At-Tasrif» asari muallifi — buyuk musulmon jarrohi kim?", o:["Az-Zahraviy","Ibn Sino","Ar-Roziy","Beruniy"], a:0},
  {q:"Jarohat bitishining birinchi bosqichi qaysi?", o:["Qayta shakllanish","Qon to'xtashi","Kollagen to'qilishi","Chandiqning oqarishi"], a:1},
  {q:"Sajda orasidagi duodagi «vajburni» so'zi nimani anglatadi?", o:["Meni boy qil","Holimni tikla, singanimni tuzat","Meni kuchli qil","Meni uxlat"], a:1}],
 think:"Jarroh tikadi, tana bitkazadi. Hayotda yana qayerda inson faqat sharoit yaratadi, natijani esa boshqa kuch beradi?"
};
E[45]={ sim:{after:1,id:'wound'}, share:{quote:"Jarroh faqat tikadi — bitkazadigan tananing o'zi.", ar:"الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ", mean:"«G'olib, Jabbor, Ulug'» — Hashr, 23"} };

// ================= Qo'shimchalar =================
Object.assign(BIO.KEY,{
 40:"Ibn Sino «Tib qonunlari» bilan olti asr tibbiyotga yo'l ko'rsatdi; islom olimlari ilmni ibodat deb bilgan.",
 41:"Me'yoriy oraliq sog'lomlarning 95 foizi; bitta raqam emas, butun manzara muhim — natijani shifokor baholaydi.",
 42:"Rentgen, UZI, KT va MRT — fizika qonunlari bilan tanaga ichidan qarash; har birining o'z o'rni va xavfi bor.",
 43:"Dori qulf-kalit tamoyilida ishlaydi; faqat davolovchi oraliqda foydali — doza zaharni belgilaydi.",
 44:"Antibiotiklar viruslarga ta'sir qilmaydi; noto'g'ri ishlatish chidamli bakteriyalarni ko'paytiradi.",
 45:"Jarrohlik og'riqsizlantirish, aseptika va qonni nazorat qilishga tayanadi; jarohatni tananing o'zi to'rt bosqichda bitkazadi."
});
Object.assign(BIO.PLUS,{
 40:{qiyos:`<p>Ibn Sinoning «Qonun»i — o'z davrining «ensiklopediyasi»ga o'xshaydi: oldingi avlodlar bilimini jamlab, tartibga solib, keyingilarga yetkazdi. Bugungi tibbiyot darsliklari ham har bir nashrda yangilanadi.</p><p><b>Qiyos qayerda tugaydi:</b> darslik yangilanadi va eskisi chetga qo'yiladi. Ammo Ibn Sinoning ilmiy uslubi — kuzatish, tajriba, tekshirish — eskirmaydi va bugungi ilmning ham asosi.</p>`,
  masala:[
   {q:"Ibn Sino 980-yilda tug'ilib, 1037-yilda vafot etgan. Necha yil yashagan?", a:"1037 − 980 = 57 yil (qamariy hisobda biroz ko'proq)."},
   {q:"«Qonun» XII asrda lotinchaga tarjima qilinib, XVII asrgacha o'qitilgan. Taxminan necha asr?", a:"XII dan XVII gacha — taxminan 5–6 asr."},
   {q:"Ibn Sinoga 200 ta asar nisbat berilsa va u 40 yil ijod qilgan bo'lsa, yiliga o'rtacha nechta?", a:"200 ÷ 40 = 5 ta asar yiliga."}]},
 41:{qiyos:`<p>Tahlil natijasi — ob-havo ma'lumotiga o'xshaydi: harorat, namlik, bosim — har biri alohida kam narsa aytadi, birgalikda esa manzara beradi. Mashina asboblar paneli ham shunday: bitta chiroq yonsa, usta boshqa ko'rsatkichlarga ham qaraydi.</p><p><b>Qiyos qayerda tugaydi:</b> mashinaning «me'yori» zavodda belgilangan va hamma mashinada bir xil. Inson tanasining me'yori esa yosh, jins, hatto kun vaqti bilan o'zgaradi va har bir odam o'ziga xos.</p>`,
  masala:[
   {q:"Sog'lom odam uchun bitta ko'rsatkich me'yordan chiqish ehtimoli 5%. 10 ta ko'rsatkich tekshirilsa, hammasi me'yorda bo'lish ehtimoli qancha?", a:"0,95¹⁰ ≈ 0,60. Demak, taxminan 40 foiz ehtimol bilan kamida bittasi «me'yordan tashqari» chiqadi."},
   {q:"Gemoglobin me'yori 130–170 g/l. Natija 125 g/l. Me'yorning quyi chegarasidan necha foiz past?", a:"(130 − 125) ÷ 130 ≈ 0,038 — taxminan 4 foiz. Bu yengil og'ish; shifokor boshqa ko'rsatkichlar bilan birga baholaydi."},
   {q:"Tahlil 12 soat och qoringa topshirilishi kerak. Ertalab 8:00 da topshirish uchun eng kechi qachon ovqatlanish mumkin?", a:"8:00 − 12 soat = kechqurun 20:00."}]},
 42:{qiyos:`<p>Tibbiy tasvir usullari — turli «ko'zoynaklar»: rentgen — soyalarni, UZI — aks-sadoni, MRT — suv molekulalaridagi vodorodni ko'radi. Baliqchilar ham dengiz tubini exolot (tovush aks-sadosi) bilan ko'radi, aeroportda esa yuklar rentgen bilan tekshiriladi.</p><p><b>Qiyos qayerda tugaydi:</b> yuk qutisi rentgendan zarar ko'rmaydi. Tirik tana esa ionlashtiruvchi nurni «hisobga yozadi» — shuning uchun har bir tekshiruv foyda va xavf o'lchanib buyuriladi.</p>`,
  masala:[
   {q:"Tabiiy fon yiliga 2,4 mZv. Bitta ko'krak rentgeni (0,1 mZv) necha kunlik fonga teng?", a:"Kunlik fon: 2,4 ÷ 365 ≈ 0,0066 mZv. 0,1 ÷ 0,0066 ≈ 15 kun."},
   {q:"Ultratovush to'qimada 1540 m/s tezlikda yuradi. Signal 10 sm chuqurlikdagi a'zodan qaytib kelishi uchun qancha vaqt kerak?", a:"Yo'l: 0,2 m (borib-kelish). 0,2 ÷ 1540 ≈ 0,00013 s — 130 mikrosekund."},
   {q:"Qorin KT 9 mZv. Bu necha ko'krak rentgeniga teng (0,1 mZv)?", a:"9 ÷ 0,1 = 90 ta."}]},
 43:{qiyos:`<p>Dori va retseptor — kalit va qulf. To'g'ri kalit eshikni ochadi, deyarli to'g'ri kalit qulfga kirib, uni to'sib qo'yishi mumkin. Dori dozasi esa o'g'itga o'xshaydi: oz bo'lsa — foydasiz, ko'p bo'lsa — o'simlikni kuydiradi.</p><p><b>Qiyos qayerda tugaydi:</b> o'g'itning ta'siri hamma o'simlikda o'xshash. Dorining ta'siri esa odamning yoshi, vazni, jigari, buyragi, genlari va boshqa dorilarga qarab sezilarli farq qiladi — shuning uchun dozani shifokor belgilaydi.</p>`,
  masala:[
   {q:"Dorining yarim yemirilish davri 6 soat. Qondagi miqdor 100 birlik. 18 soatdan keyin qancha qoladi?", a:"18 soat = 3 ta yarim davr: 100 → 50 → 25 → 12,5 birlik."},
   {q:"Dori 8 soatda yarmiga kamaysa, deyarli butunlay (≈ 97%) chiqib ketishi uchun taxminan qancha vaqt kerak (5 ta yarim davr)?", a:"5 × 8 = 40 soat. 5 yarim davrdan keyin 1/32 ≈ 3 foiz qoladi."},
   {q:"Tabletkada 500 mg faol modda bor. Shifokor bir martada 1000 mg buyurdi. Nechta tabletka ichiladi?", a:"1000 ÷ 500 = 2 ta. (Bu misol hisoblash uchun; dozani faqat shifokor belgilaydi.)"}]},
 44:{qiyos:`<p>Antibiotikka qarshilik — begona o't va zaharli dori munosabatiga o'xshaydi: har yili bir xil zahar sepilsa, unga chidamli o'tlar qolib, ko'payadi va bir kuni zahar ish bermay qo'yadi. Qulfni buzishni o'rgangan o'g'rilar ham qulf yasovchilarni doim yangilikka majburlaydi.</p><p><b>Qiyos qayerda tugaydi:</b> qulfni tezda o'zgartirish mumkin. Yangi antibiotik esa o'n-o'n besh yil va milliardlab dollar talab qiladi — shuning uchun bor dorilarni asrash muhimroq.</p>`,
  masala:[
   {q:"Bir milliard bakteriyadan millionga bittasi chidamli. Nechta chidamli bakteriya bor?", a:"1 000 000 000 ÷ 1 000 000 = 1000 ta."},
   {q:"Antibiotik sezgirlarning hammasini o'ldirdi, 1000 ta chidamli qoldi. Ular har 30 daqiqada ikkilansa, 5 soatda nechta bo'ladi?", a:"5 soat = 10 ikkilanish: 1000 × 2¹⁰ ≈ 1 million — endi hammasi chidamli."},
   {q:"2025–2050-yillarda 39 million o'lim kutilsa, bu yiliga o'rtacha qancha?", a:"25 yil: 39 ÷ 25 ≈ 1,6 million yiliga."}]},
 45:{qiyos:`<p>Jarohatning bitishi — buzilgan yo'lni ta'mirlashga o'xshaydi: avval xavfli joy to'siladi (qon to'xtashi), keyin tozalanadi (yallig'lanish), keyin yangi qatlam yotqiziladi (qurilish) va oxirida silliqlanadi (qayta shakllanish).</p><p><b>Qiyos qayerda tugaydi:</b> yo'lni ishchilar ta'mirlaydi. Jarohatni esa tananing o'z hujayralari, hech kim boshqarmasdan, to'g'ri tartibda ta'mirlaydi — jarroh faqat sharoit yaratadi.</p>`,
  masala:[
   {q:"Chandiq asl teri mustahkamligining 80 foiziga yetadi. Asl teri 100 birlik kuchga chidasa, chandiq qanchaga chidaydi?", a:"100 × 0,8 = 80 birlik."},
   {q:"Uch haftada chandiq mustahkamligi asl terining 20 foizi, uch oyda 70 foizi bo'lsa, shu davrda necha barobar oshgan?", a:"70 ÷ 20 = 3,5 barobar."},
   {q:"Dunyoda yiliga 310 million operatsiya o'tkazilsa, kuniga o'rtacha qancha?", a:"310 000 000 ÷ 365 ≈ 850 ming operatsiya kuniga."}]}
});
Object.assign(BIB,{
  ibnsinoQ:"Ibn Sino, «Al-Qonun fit-tibb» (Tib qonunlari), XI asr; o'zbekcha tarjimasi: «Tib qonunlari», Toshkent.",
  razi:"Abu Bakr ar-Roziy, «Chechak va qizamiq haqida risola», X asr.",
  rontgen:"W. Röntgen, «Über eine neue Art von Strahlen», 1895; Fizika bo'yicha birinchi Nobel mukofoti, 1901.",
  unscear:"BMTning atom radiatsiyasi ta'siri bo'yicha ilmiy qo'mitasi (UNSCEAR) — tabiiy fon va tibbiy dozalar.",
  paracelsus:"Paratsels (Paracelsus), «Sieben Defensiones», 1538 — «doza zaharni belgilaydi».",
  fleming:"A. Fleming, «On the antibacterial action of cultures of a penicillium», 1929; Nobel mukofoti, 1945.",
  gram:"GBD 2021 Antimicrobial Resistance Collaborators, «Global burden of bacterial antimicrobial resistance 1990–2021 and forecasts to 2050», The Lancet, 2024.",
  zahrawi:"Abulqosim az-Zahraviy, «At-Tasrif», X asr (jarrohlik bo'limi).",
  lister:"J. Lister, «On the Antiseptic Principle in the Practice of Surgery», The Lancet, 1867.",
  whosurg:"JSST, «Surgical Safety Checklist», 2008; A. Haynes va boshq., NEJM, 2009."
});
BIO.BIBKEYS.push('ibnsinoQ','razi','rontgen','unscear','paracelsus','fleming','gram','zahrawi','lister','whosurg');
Object.assign(BIO.SOURCES,{
 40:[["quran","Alaq, 4–5; Yusuf, 76"],["muslim","2699-hadis"],["ibnsinoQ"],["razi"]],
 41:[["quran","Isro, 85; Hujurot, 13"],["guyton"],["who"]],
 42:[["quran","Luqmon, 34; Baqara, 110"],["rontgen"],["unscear"]],
 43:[["quran","Isro, 82"],["bukhari","5743-hadis"],["muslim","2191-hadis"],["paracelsus"],["ibnsinoQ"]],
 44:[["quran","Baqara, 205; Qamar, 55"],["fleming"],["gram"]],
 45:[["quran","Hashr, 23"],["hadisuz","Abu Dovud 850; Termiziy 284"],["zahrawi"],["lister"],["whosurg"]]
});
BIO.GLOSS.push(
 ["Anesteziya","Operatsiyada og'riqni sezmaslik uchun og'riqsizlantirish. (Biologiya, 45)"],
 ["Antibiotik","Bakteriyalarni o'ldiruvchi yoki ko'payishini to'xtatuvchi dori. (Biologiya, 44)"],
 ["Aseptika","Mikroblarni yaraga yo'l qo'ymaslik choralari. (Biologiya, 45)"],
 ["Bimoriston","O'rta asrlar islom olamidagi kasalxona. (Biologiya, 40)"],
 ["Klinik sinov","Yangi dorining odamlarda bosqichma-bosqich tekshirilishi. (Biologiya, 43)"],
 ["Me'yoriy oraliq","Sog'lom odamlarning 95 foizi tushadigan tahlil qiymatlari. (Biologiya, 41)"],
 ["MRT","Magnit maydon va radio to'lqinlar bilan tasvir olish usuli. (Biologiya, 42)"],
 ["Platsebo","Ta'sirsiz modda; dorini solishtirish uchun ishlatiladi. (Biologiya, 43)"],
 ["UZI","Ultratovush aks-sadosi bilan tasvir olish usuli. (Biologiya, 42)"],
 ["Yarim yemirilish davri","Dori miqdori yarmiga kamayish vaqti. (Biologiya, 43)"]
);
})();
