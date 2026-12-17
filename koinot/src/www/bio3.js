// Biologiya va tibbiyot — III bo'lim: Hayvonlar olami (10–13-darslar)
(function(){
const B1="Boshlanishi", BI="Biologiya", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=BIO.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const FZ=(n,t)=>`<a href="#fizika/dars-${n}">${t}</a>`;
const BL=(n,t)=>`<a href="#bio/dars-${n}">${t}</a>`;
const L=BIO.LESSONS, E=BIO.EXTRAS;
Object.assign(BIO.NAMES,{
  10:["الْهَادِي","Al-Hodiy","Har bir maxluqni o'z yo'liga yo'llovchi, hidoyat qiluvchi"],
  11:["الرَّشِيدُ","Ar-Rashid","Ishlarni to'g'ri yo'nalishda, eng to'g'ri natijaga olib boruvchi"],
  12:["الْمُهَيْمِنُ","Al-Muhaymin","Hamma narsani kuzatib, qo'riqlab, nazorat qilib turuvchi"],
  13:["الْمُقْسِطُ","Al-Muqsit","Har narsani adolat va mezon bilan o'rniga qo'yuvchi"]
});

// ================= 10-dars: Ari va chumoli =================
L[10]={ title:"Ari va chumoli", parts:[
 {lbl:B1, h:"Kichik tanada katta jamiyat", html:`
  <p>Asalari uyasida o'n minglab ari yashaydi. Ularning hech birida «boshliq» yo'q: ona ari faqat tuxum qo'yadi, buyruq bermaydi. Shunga qaramay, uya xuddi bitta tirik mavjudot kabi ishlaydi: kimdir qurilish qiladi, kimdir bolalarni boqadi, kimdir eshikni qo'riqlaydi, kimdir kilometrlab uchib shira yig'adi.</p>
  <p>O'tgan darsda gul va arining hamkorligini ko'rdik. Bugun arining o'z uyiga kiramiz va chumolilar bilan birga, bir-birini «so'zsiz» tushunadigan jamiyatlarni o'rganamiz.</p>`},
 {lbl:BI, h:"Raqs bilan xarita", html:`
  <p>Yig'uvchi ari yaxshi gulzor topsa, uyaga qaytib, boshqalarga uning joyini aytadi. Lekin qanday? Bu sirni avstriyalik olim Karl fon Frish ochdi va 1973-yilda Nobel mukofotini oldi. Ari uyaning tik devorida «sakkiz» shaklida raqs tushadi. Raqsning o'rtadagi to'g'ri yo'lida u qornini tez-tez silkitadi.</p>
  <p>Bu raqs — xarita. To'g'ri yo'lning yuqoriga nisbatan burchagi gulzorning <b>Quyoshga nisbatan</b> burchagini bildiradi. Masalan, ari tik yuqoriga qarab yursa, gulzor aynan Quyosh tomonda; o'ngga 60 daraja og'sa, Quyoshdan o'ngga 60 daraja. Silkinish davom etgan vaqt esa <b>masofani</b> bildiradi: qancha uzoq bo'lsa, shuncha uzoq silkinadi.</p>
  <p>Eng hayratlisi: Quyosh osmonda siljib borgani sari ari raqs burchagini ham o'zgartirib boradi. Quyidagi tajribada gulzorni xaritaga qo'ying va ari qanday raqs tushishini ko'ring.</p>`},
 {lbl:BI, h:"Mum shaharlari va hid yo'llari", html:`
  <p>Ari mumdan olti burchakli kataklar quradi. Matematiklar uzoq vaqt shu shaklning sababini o'rgandi: tekislikni bir xil kataklarga bo'lishning barcha usullari ichida olti burchakli kataklar eng kam devor bilan eng ko'p joy beradi. Bu taxminni 1999-yilda amerikalik matematik Tomas Xeyls nihoyat qat'iy isbotladi. Ari esa buni matematikasiz, ming yillardan beri qiladi va mumni tejaydi: bir kilogramm mum uchun u bir necha kilogramm asal sarflaydi.</p>
  <p>Chumolilar boshqa «til»da gaplashadi — hid tilida. Oziq topgan chumoli qaytishda yerga maxsus hid tomchilarini qoldiradi. Boshqalar shu hidga ergashadi va o'zlari ham hid qo'shadi. Qisqa yo'l tezroq bosib o'tilgani uchun unda hid tezroq to'planadi. Natijada butun to'da hech kim hisoblamasdan eng qisqa yo'lni tanlaydi. Bugun muhandislar yuk tashish va internet tarmoqlarida yo'l topish uchun «chumoli algoritmlari»dan foydalanadi.</p>
  <p>Fizika kitobidagi ${FZ(18,"ko'rinmaydigan yorug'lik")} bu yerda ham bor: ari bulutli kunda ham Quyosh qayerdaligini osmondagi qutblangan nurni sezib biladi.</p>`},
 {lbl:CH, h:"Bu bilim qayerdan?", html:`
  <p>Biologlar arining miyasini o'rgangan: unda bir milliondan kam neyron bor, insonnikidan taxminan to'qson ming marta kam. Shu kichik miya bilan ari Quyoshga nisbatan burchakni hisoblaydi, vaqtni hisobga olib uni tuzatadi, masofani o'lchaydi va boshqalarga «gapirib» beradi. Hech bir ari bu raqsni o'rganmaydi: g'umbakdan chiqqan yosh ari uni hech kim ko'rsatmasdan biladi. Ilm bu xulq qaysi genlar va neyronlar bilan bog'liqligini o'rganmoqda, lekin «ilmning o'zi qayerdan» degan savol ochiq qolmoqda.</p>
  <p>Qur'on bu ilmni bir so'z bilan nomlaydi — vahiy:</p>
  ${AR("وَأَوْحَىٰ رَبُّكَ إِلَى النَّحْلِ أَنِ اتَّخِذِي مِنَ الْجِبَالِ بُيُوتًا وَمِنَ الشَّجَرِ وَمِمَّا يَعْرِشُونَ ﴿٦٨﴾ ثُمَّ كُلِي مِن كُلِّ الثَّمَرَاتِ فَاسْلُكِي سُبُلَ رَبِّكِ ذُلُلًا ۚ يَخْرُجُ مِن بُطُونِهَا شَرَابٌ مُّخْتَلِفٌ أَلْوَانُهُ فِيهِ شِفَاءٌ لِّلنَّاسِ")}
  <p><b>Ma'nosi (qisqacha):</b> Robbing asalariga vahiy qildi: «Tog'larda, daraxtlarda va (odamlar) quradigan narsalarda uy qil. So'ng har xil mevalardan ye va Robbingning (senga) oson qilingan yo'llariga yur». Ularning qornidan rangi turlicha ichimlik chiqadi, unda odamlar uchun shifo bor. <span class="src">— Nahl, 68–69</span></p>
  <p>Bu yerdagi «vahiy» — payg'ambarlarga keladigan vahiy emas, mufassirlar aytganidek, ilhom va tabiatga solingan yo'l-yo'riq. Oyatdagi «subula rabbiki» — «Robbingning yo'llari» iborasi raqs bilan chizilgan xaritalarni eslatadi. Surasining nomi ham «Nahl» — Asalari.</p>`},
 {lbl:D, h:"Asal va chumoli raqamlarda", deep:true, html:`
  <p>Bir kilogramm asal yig'ish uchun arilar millionlab gulga qo'nadi va jami yuz minglab kilometr uchadi — bu Yer aylanasidan bir necha barobar ko'p. Bitta yig'uvchi ari butun umri davomida bir choy qoshig'ining o'n ikkidan biricha asal yig'adi.</p>
  <p>Asalning shifobaxsh xossalari ilmda o'rganilgan: unda suv juda kam va u sekin vodorod peroksid ajratadi, shuning uchun ko'p mikroblar unda yashay olmaydi. Hozir tibbiyotda maxsus tozalangan asal ba'zi yaralarni bog'lashda ishlatiladi. Shuni ham bilish kerak: bir yoshgacha bo'lgan chaqaloqlarga asal berilmaydi, chunki unda ular uchun xavfli bakteriya sporalari bo'lishi mumkin.</p>
  <p>Qur'onda Naml (Chumoli) surasi ham bor. Unda bir chumoli Sulaymon alayhissalomning qo'shini yaqinlashganda boshqalarni «uyalaringizga kiringlar» deb ogohlantirgani hikoya qilinadi (Naml, 18).</p>`},
 {lbl:X, h:"Yo'l ko'rsatuvchi", html:`
  <p>Boshliqsiz jamiyatdan boshlab, arining raqs bilan chizilgan xaritasini, olti burchakli kataklarni va chumolilarning hid yo'llarini ko'rdik. Har birida kichik miyaga sig'maydigan bilim bor va bu bilim o'rganilmagan, berilgan.</p>
  <p>Har bir maxluqni o'z yo'liga yo'llovchi Zotning ismi:</p>
  ${NM(10)}
  ${AR("قَالَ رَبُّنَا الَّذِي أَعْطَىٰ كُلَّ شَيْءٍ خَلْقَهُ ثُمَّ هَدَىٰ")}
  <p><b>Ma'nosi:</b> (Muso) dedi: «Robbimiz har bir narsaga o'z xilqatini bergan, so'ng uni hidoyat qilgan (yo'l ko'rsatgan) Zotdir». <span class="src">— Toha, 50</span></p>
  <p>Bir kishi ukasining qorni og'rayotganini aytganda, Payg'ambarimiz unga asal ichirishni buyurganlar va shifo topgan (Buxoriy 5684, Muslim 2217). Bugun asal yeganingizda uning orqasidagi millionlab gulni va arini o'z yo'liga yo'llagan Zotni eslang.</p>`}
 ],
 quiz:[
  {q:"Arining raqsidagi to'g'ri yo'lning burchagi nimani bildiradi?", o:["Gulning rangini","Gulzorning Quyoshga nisbatan yo'nalishini","Uyadagi arilar sonini","Ob-havoni"], a:1},
  {q:"Ari raqsining tilini kashf etib, Nobel mukofotini olgan olim kim?", o:["Karl fon Frish","Lui Paster","Robert Guk","Mendeleyev"], a:0},
  {q:"Nega ari kataklari olti burchakli?", o:["Chiroyli bo'lgani uchun","Eng kam mum bilan eng ko'p joy beradi","Tasodifan shunday","Ari faqat oltigacha sanaydi"], a:1},
  {q:"Chumolilar eng qisqa yo'lni qanday topadi?", o:["Ko'z bilan o'lchab","Qisqa yo'lda hid tezroq to'planadi","Boshliq ko'rsatadi","Quyoshga qarab"], a:1},
  {q:"«Robbing asalariga vahiy qildi» — qaysi suradan?", o:["Nahl","Naml","Toha","Mulk"], a:0}],
 think:"Arilar va chumolilarda boshliq yo'q, lekin jamiyat uyg'un ishlaydi. Inson jamiyati ulardan nimani o'rganishi mumkin va qayerda bu o'xshatish ishlamaydi?"
};
E[10]={ sim:{after:1,id:'waggle'}, share:{quote:"Ari raqs bilan xarita chizadi va uni hech kim o'rgatmagan.", ar:"الَّذِي أَعْطَىٰ كُلَّ شَيْءٍ خَلْقَهُ ثُمَّ هَدَىٰ", mean:"«Har bir narsaga xilqatini bergan, so'ng yo'l ko'rsatgan Zot» — Toha, 50"} };

// ================= 11-dars: Yo'l topuvchilar =================
L[11]={ title:"Yo'l topuvchilar", parts:[
 {lbl:B1, h:"O'n bir kun to'xtamasdan", html:`
  <p>2022-yilda olimlar orqasiga mitti sun'iy yo'ldosh qurilmasi taqilgan bir yosh qushni kuzatdi. Bu besh oylik loyxo'rak edi: u Alyaskadan uchib, Tinch okeani ustidan bir marta ham qo'nmasdan Avstraliyaning Tasmaniya oroliga yetib bordi. Yo'l o'n uch ming kilometrdan oshdi va o'n bir kun davom etdi. Okean ustida qo'nadigan joy yo'q, ovqat ham, suv ham yo'q.</p>
  <p>U bu yo'lni birinchi marta, ota-onasiz uchgan edi. Yo'lni kim ko'rsatdi? Bugun hayvonlarning yo'l topish sirlarini o'rganamiz va ularning «kompas»lari fizika qonunlariga qanday tayanishini ko'ramiz.</p>`},
 {lbl:BI, h:"To'rt xil kompas", html:`
  <p>Ko'chmanchi hayvonlar bir nechta usuldan birgalikda foydalanadi. Birinchisi — <b>Quyosh kompasi</b>: o'tgan darsdagi ari kabi, qushlar ham Quyoshning holati va kunning vaqtini hisobga olib yo'nalish topadi. Ikkinchisi — <b>yulduz kompasi</b>: tunda uchadigan qushlar osmonning aylanish markazini — Qutb yulduzi atrofini topadi. 1960-yillarda olimlar buni planetariyda tekshirgan: sun'iy osmon aylantirilsa, qushlar ham yo'nalishini o'zgartiradi.</p>
  <p>Uchinchisi — <b>magnit kompas</b>. Fizika kitobining ${FZ(23,"magnit darsida")} Yer — ulkan magnit ekanini ko'rgan edik. Ko'p qushlar, dengiz toshbaqalari va baliqlar shu maydonni sezadi. Ular faqat yo'nalishni emas, kenglikni ham biladi: magnit maydon chiziqlari ekvatorda yerga deyarli parallel, qutblarga yaqinlashgan sari esa tobora tikroq tushadi. Quyidagi tajribada qushni turli kengliklarga olib borib, buni ko'ring.</p>
  <p>To'rtinchisi — <b>hid xaritasi</b>: losos balig'i okeanda yillar yashab, tug'ilgan daryosining hidini eslab, o'sha irmoqqa qaytadi.</p>`},
 {lbl:BI, h:"Tirik navigatsiya tizimi", html:`
  <p>Tajribada ko'rdingiz: maydon chizig'ining burchagi har bir kenglikda boshqacha. Qush shu burchakni «o'qib», qayerdaligini biladi. Dengiz toshbaqalari bundan ham nozikroq ish qiladi: ular maydonning kuchi va burchagi birikmasidan «manzil»ni taniydi va tug'ilgan sohiliga o'n yillardan keyin qaytib keladi.</p>
  <p>Qushlar magnit maydonni qanday sezishi hali to'liq ochilmagan. Eng kuchli farazga ko'ra, ko'z to'r pardasidagi maxsus oqsil yorug'lik tushganda magnit maydonga sezgir kimyoviy reaksiya hosil qiladi. Ya'ni qush maydonni, ehtimol, «ko'radi».</p>
  <p>Eng uzoq sayohatchi — qutb chag'alasi: u har yili Arktikadan Antarktidaga borib keladi va yiliga o'rtacha yetmish ming kilometr uchadi. O'ttiz yil yashaydigan bu kichik qush umri davomida Oygacha uch marta borib kelishga yetadigan masofani bosadi.</p>`},
 {lbl:CH, h:"Xarita qayerda chizilgan?", html:`
  <p>Ilm kompaslarning har birini alohida o'rgana oladi. Lekin savol qoladi: birinchi marta uchayotgan yosh qushning miyasida manzilning o'zi qayerda yozilgan? Qayerga borishni, qachon jo'nashni, qancha yog' to'plashni, qaysi kompasga qachon ishonishni u kimdan o'rgangan? Bu bilimning bir qismi genlarda ekanini olimlar ko'rsatgan: turli populyatsiyalardagi qushlarni chatishtirganda, jo'jalari ikkala ota-onasining yo'nalishlari o'rtasidagi yo'nalishni tanlagan. Lekin genlardagi harflar qanday qilib qit'alararo xaritaga aylanishini hech kim bilmaydi.</p>
  <p>Qur'on qushlarning havodagi holatiga qarashga chaqiradi:</p>
  ${AR("أَلَمْ يَرَوْا إِلَى الطَّيْرِ مُسَخَّرَاتٍ فِي جَوِّ السَّمَاءِ مَا يُمْسِكُهُنَّ إِلَّا اللَّهُ ۗ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يُؤْمِنُونَ")}
  <p><b>Ma'nosi:</b> Ular osmon bo'shlig'ida bo'ysundirilgan qushlarga qaramaydilarmi? Ularni Allohdan boshqa hech kim tutib turmaydi. Albatta, bunda iymon keltiradigan qavm uchun oyatlar bor. <span class="src">— Nahl, 79</span></p>
  <p>«Musaxxar» — bo'ysundirilgan, xizmatga qo'yilgan. Qush o'z qanoti bilan uchadi, o'z kompasi bilan yo'l topadi, lekin na qanotni, na kompasni o'zi yasagan.</p>`},
 {lbl:D, h:"Ko'chish raqamlarda", deep:true, html:`
  <table class="tbl"><tr><th>Sayohatchi</th><th>Masofa</th></tr>
   <tr><td>Qutb chag'alasi (yiliga)</td><td>≈ 70 000 km</td></tr>
   <tr><td>Loyxo'rak (to'xtovsiz, bir martada)</td><td>≈ 11 000–13 500 km</td></tr>
   <tr><td>Monarx kapalagi (Kanadadan Meksikagacha)</td><td>≈ 4 000 km</td></tr>
   <tr><td>Kulrang kit (yiliga borib-kelish)</td><td>≈ 16 000–20 000 km</td></tr></table>
  <p>Loyxo'rak uchishdan oldin og'irligining yarmidan ko'pini yog'ga aylantiradi va hatto ichki a'zolarining bir qismini kichraytiradi. Monarx kapalaklarining Meksikadagi qishlash joyiga boradigan avlodi u yerni hech qachon ko'rmagan: ularning ota-bobolari bu yo'lni bir necha avlod oldin bosgan.</p>`},
 {lbl:X, h:"To'g'ri yo'lga yetaklovchi", html:`
  <p>To'xtovsiz uchgan yosh qushdan boshlab, Quyosh, yulduz, magnit va hid kompaslarini ko'rdik. Har bir sayohatchi fizika qonunlarini «o'qiy» oladigan qilib yaratilgan va o'z manziliga yetadi.</p>
  <p>Ishlarni to'g'ri yo'nalishda, eng to'g'ri natijaga olib boruvchi Zotning ismi:</p>
  ${NM(11)}
  ${AR("رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا")}
  <p><b>Ma'nosi:</b> Robbimiz, bizga O'z huzuringdan rahmat ber va ishimizni to'g'ri yo'lga sola qil. <span class="src">— Kahf, 10</span></p>
  <p>Qush adashmasdan manzilga yetadi. Inson esa ko'pincha adashadi: unga tanlash erkinligi berilgan. Shuning uchun g'or ahlining bu duosi bizga kerak. Bugun bir qarorni qabul qilishdan oldin shu duoni o'qing.</p>`}
 ],
 quiz:[
  {q:"Tunda uchadigan qushlar qaysi kompasdan foydalanadi?", o:["Faqat hid","Yulduz kompasi","Faqat Quyosh","Hech qaysi"], a:1},
  {q:"Magnit maydon chiziqlari qutblarga yaqinlashganda qanday bo'ladi?", o:["Yerga parallel","Tobora tikroq","Yo'qoladi","Aylana bo'ladi"], a:1},
  {q:"Losos balig'i tug'ilgan daryosini nima bilan topadi?", o:["Hid bilan","Rang bilan","Tovush bilan","Tasodifan"], a:0},
  {q:"Qaysi qush yiliga o'rtacha 70 ming km uchadi?", o:["Chumchuq","Qutb chag'alasi","Tovus","Kaptar"], a:1},
  {q:"«Osmon bo'shlig'ida bo'ysundirilgan qushlarga qaramaydilarmi?» — qaysi oyat?", o:["Nahl, 79","Kahf, 10","Mulk, 15","Toha, 50"], a:0}],
 think:"Qush adashmasdan manzilga yetadi, inson esa ko'pincha adashadi. Insonga berilgan «kompaslar» qaysilar va nima uchun ular qushnikidan farq qiladi?"
};
E[11]={ sim:{after:1,id:'magcompass'}, share:{quote:"Birinchi marta uchayotgan qush okean ustidan to'xtovsiz o'n bir kun uchib, manziliga yetadi.", ar:"مَا يُمْسِكُهُنَّ إِلَّا اللَّهُ", mean:"«Ularni Allohdan boshqa hech kim tutib turmaydi» — Nahl, 79"} };

// ================= 12-dars: Tuya va moslashish =================
L[12]={ title:"Tuya va moslashish", parts:[
 {lbl:B1, h:"Qur'on qarashga chaqirgan hayvon", html:`
  <p>Qur'onda bir oyat bor, u yerda Alloh osmon, tog' va yer bilan bir qatorda bitta hayvonni alohida tilga olib, unga qarashga chaqiradi:</p>
  ${AR("أَفَلَا يَنظُرُونَ إِلَى الْإِبِلِ كَيْفَ خُلِقَتْ")}
  <p><b>Ma'nosi:</b> Tuyaga qaramaydilarmi — u qanday yaratilgan? <span class="src">— G'oshiya, 17</span></p>
  <p>Arab cho'lida yashagan odamlar uchun tuya eng tanish hayvon edi. Ammo bugungi biologiya tuyani o'rganganda uning tanasida cho'lga moslashishning hayratli tizimlarini topdi. Bu darsda hayvonlarning yashash muhitiga qanday moslashganini tuya misolida o'rganamiz.</p>`},
 {lbl:BI, h:"Suvsiz yashash san'ati", html:`
  <p>Odam issiq cho'lda bir-ikki kun suvsiz qolsa, hayoti xavf ostida qoladi: tana suvining o'n-o'n ikki foizini yo'qotish og'ir holat, undan ko'prog'i halokatli. Tuya esa yozgi jaziramada ham bir hafta, qishda bundan ham ko'p vaqt suvsiz yura oladi va tana suvining to'rtdan biridan ko'prog'ini yo'qotsa ham yashaydi.</p>
  <p>Buning sirlari bir nechta. Tuyaning tana harorati kunduzi qirq bir darajagacha ko'tarilishi va tunda o'ttiz to'rt darajagacha tushishi mumkin: u kunduzgi issiqni tanasida «saqlab», tunda chiqaradi va terlab suv sarflamaydi. Uning buyragi siydikni juda quyuq qiladi, ichagi esa axlatdagi suvni deyarli to'liq qayta so'radi. Burni nafas chiqarishda havodagi namni qayta tutib oladi.</p>
  <p>Quyidagi soddalashtirilgan tajribada odam va tuyani cho'lda solishtiring.</p>`},
 {lbl:BI, h:"Har bir a'zo — javob", html:`
  <p>Tajriba ko'rsatdi: odam bir-ikki kunda xavfli chegaraga yetadi, tuya esa bir haftadan ko'proq chidaydi. Suv topganda tuya o'n daqiqa ichida yuz litrgacha suv ichishi mumkin. Odamda bunday tez ko'p suv ichish qonni suyultirib, hujayralarni yorib yuborishi mumkin edi. Tuyaning qizil qon hujayralari esa boshqa sutemizuvchilarnikidek yumaloq emas, oval shaklda va ular o'z hajmidan ikki barobar shishsa ham yorilmaydi.</p>
  <p>O'rkach — suv omboridir degan gap noto'g'ri. U yog' ombori: yog' tananing hamma yeriga emas, bir joyga yig'ilgani uchun qolgan teri ostidan issiqlik oson chiqib ketadi. Qum bo'ronida tuya burun teshiklarini yopadi, ikki qator uzun kipriklari ko'zni qumdan to'sadi. Keng, yumshoq oyoq kafti qumga botmaydi — fizika kitobining ${FZ(9,"bosim darsidagi")} chang'i kabi. Tizzalaridagi qalin teri issiq qumga cho'kkanida kuymaydi.</p>
  <p>Boshqa hayvonlar ham o'z muhitiga shunday javob beradi. Qutb ayig'ining terisi qora, juni esa shaffof naychalardan iborat. Kalmar va sakkizoyoq soniyaning bir qismida rangini o'zgartirib, atrofiga qo'shilib ketadi. Zararsiz ba'zi pashshalar ari kabi sariq-qora chiziqli bo'lib, dushmanni chalg'itadi.</p>`},
 {lbl:CH, h:"Bitta javob emas, javoblar tizimi", html:`
  <p>Tuyaning moslamalari bir-biriga bog'liq. Haroratning ko'tarilishiga ruxsat berish faqat terlamaslik uchun foyda beradi, agar miya bu haroratda zarar ko'rmasa — tuyada esa miyaga boradigan qonni sovitadigan maxsus tomir to'ri bor. Tez ko'p suv ichish faqat qon hujayralari bunga chidasa foydali. Quyuq siydik faqat buyrak shunga moslashgan bo'lsa mumkin. Har bir moslama boshqalari bilan birgalikdagina ishlaydi.</p>
  <p>Biologiya bu tizimlarning har birini tasvirlaydi va ularning kelib chiqishi haqida turli nazariyalarni o'rganadi. Ammo oyatdagi savol — «qanday yaratilgan?» — bugun yanada chuqurroq eshitiladi. Bu savol shunchaki tashqi ko'rinishga emas, «qanday» degan ichki tuzilishga qaratilgan. Ming yil oldin cho'l odami tuyaning sabrini ko'rgan edi. Bugun biz uning qon hujayrasining shaklini ham ko'ramiz.</p>
  <p>Oyat davomida osmonga, tog'larga va yerga qarash buyuriladi (G'oshiya, 18–20). Tuya ular bilan bir qatorda keladi: kichik maxluq ham koinot kabi oyat.</p>`},
 {lbl:D, h:"Tuya raqamlarda", deep:true, html:`
  <table class="tbl"><tr><th>Ko'rsatkich</th><th>Tuya</th><th>Odam</th></tr>
   <tr><td>Chidaydigan suv yo'qotish</td><td>25–30% gacha</td><td>≈ 12% dan xavfli</td></tr>
   <tr><td>Tana harorati o'zgarishi</td><td>34–41 °C</td><td>≈ 36,5–37,5 °C</td></tr>
   <tr><td>Bir martada ichishi</td><td>≈ 100 litrgacha</td><td>1–2 litr</td></tr>
   <tr><td>Qizil qon hujayrasi shakli</td><td>Oval</td><td>Yumaloq disk</td></tr></table>
  <p>Bu ma'lumotlarning ko'pchiligini XX asr o'rtalarida daniyalik-amerikalik fiziolog Knut Shmidt-Nilsen Sahroi Kabirda o'tkazgan tadqiqotlarida aniqlagan. Raqamlar sharoitga qarab o'zgaradi.</p>`},
 {lbl:X, h:"Qo'riqlovchi", html:`
  <p>Qur'on qarashga chaqirgan hayvondan boshladik va tuyaning har bir a'zosi cho'lning bir muammosiga javob ekanini ko'rdik: harorat, suv, qum, issiq yer.</p>
  <p>Hamma narsani kuzatib, qo'riqlab, nazorat qilib turuvchi Zotning ismi:</p>
  ${NM(12)}
  ${AR("هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ")}
  <p><b>Ma'nosi:</b> U shunday Allohki, Undan o'zga iloh yo'q: Podshoh, Pok, Salomat qiluvchi, Omonlik beruvchi, Kuzatib-qo'riqlab turuvchi. <span class="src">— Hashr, 23</span></p>
  <p>Bugun biror hayvonga — mushukka, chumchuqqa, hatto chivinga — bir daqiqa diqqat bilan qarang va o'zingizdan so'rang: «U qanday yaratilgan?»</p>`}
 ],
 quiz:[
  {q:"Tuyaning o'rkachida asosan nima saqlanadi?", o:["Suv","Yog'","Havo","Qon"], a:1},
  {q:"Tuya kunduzi terlamaslik uchun nima qiladi?", o:["Tana haroratini ko'tarilishiga qo'yib beradi","Faqat tunda yuradi","Suv ichmaydi","Junini to'kadi"], a:0},
  {q:"Tuyaning qizil qon hujayralari qanday shaklda?", o:["Yumaloq","Oval","Uchburchak","Kvadrat"], a:1},
  {q:"Tuya oyog'ining keng bo'lishi qaysi fizika qonuniga mos?", o:["Bosim kuchni yuzaga bo'lishi","Inersiya","Energiyaning saqlanishi","Yorug'likning sinishi"], a:0},
  {q:"«Tuyaga qaramaydilarmi — u qanday yaratilgan?» — qaysi oyat?", o:["G'oshiya, 17","Hashr, 23","Nahl, 79","Toha, 50"], a:0}],
 think:"Tuyaning har bir moslamasi boshqalari bilan birga ishlaydi. Kundalik hayotingizda «faqat hammasi birga bo'lganda ishlaydigan» tizimga misol keltiring."
};
E[12]={ sim:{after:1,id:'camel'}, share:{quote:"Tuyaning har bir a'zosi cho'lning bir savoliga javob.", ar:"أَفَلَا يَنظُرُونَ إِلَى الْإِبِلِ كَيْفَ خُلِقَتْ", mean:"«Tuyaga qaramaydilarmi — u qanday yaratilgan?» — G'oshiya, 17"} };

// ================= 13-dars: Ekotizim =================
L[13]={ title:"Muvozanat — ekotizim", parts:[
 {lbl:B1, h:"Bo'rilar qaytgan vodiy", html:`
  <p>Amerikaning Yelloustoun milliy bog'ida XX asr boshida bo'rilar butunlay qirib tashlandi. Natijada bug'ular ko'payib ketdi va daryo bo'yidagi tol va terak nihollarini yeb bitirdi. 1995-yilda bog'ga yana bo'rilar keltirildi. Keyingi yillarda olimlar daryo bo'yida ba'zi joylarda daraxtlar qayta o'sa boshlaganini, qunduzlar qaytganini qayd etdi. Bu o'zgarishning qanchasi faqat bo'rilarga bog'liqligi haqida olimlar hanuz bahslashadi, lekin bitta xulosa aniq: bitta turni olib tashlash butun tizimni o'zgartirdi.</p>
  <p>Shu paytgacha alohida tirik mavjudotlarni o'rgandik. Bugun ularning hammasi bir-biriga qanday bog'langanini ko'ramiz.</p>`},
 {lbl:BI, h:"Oziq zanjiri va energiya oqimi", html:`
  <p>Bir hududdagi barcha tirik mavjudotlar va ularning muhiti birgalikda <b>ekotizim</b> deyiladi. Uning asosi — 6-darsda o'rgangan o'simliklar: ular Quyosh energiyasini ushlab, oziq yasaydi. Ularni o'txo'rlar yeydi, o'txo'rlarni yirtqichlar. O'lgan o'simlik va hayvonlarni esa <b>parchalovchilar</b> — zamburug'lar, bakteriyalar, chuvalchanglar — oddiy moddalarga aylantirib, tuproqqa qaytaradi.</p>
  <p>Har bir bosqichda energiyaning katta qismi yo'qoladi: hayvon yegan oziqning faqat o'ndan biricha qismi uning tanasiga aylanadi, qolgani harakat va issiqlikka sarflanadi. Fizika kitobidagi ${FZ(11,"energiyaning saqlanishi")} bu yerda ham buzilmaydi: energiya yo'qolmaydi, issiqlik bo'lib tarqaladi. Shuning uchun yirtqichlar o'txo'rlardan kam, o'txo'rlar o'simliklardan kam bo'ladi.</p>
  <p>Quyidagi tajribada o't, bug'u va bo'ri sonlarining bir-biriga qanday ta'sir qilishini kuzating. Keyin bo'rilarni olib tashlab ko'ring.</p>`},
 {lbl:BI, h:"Orol — bizning saboq", html:`
  <p>Tajribada bo'rilar bor paytda sonlar tebranib, lekin muvozanatda turdi. Bo'rilar yo'qolgach, bug'ular ko'payib ketdi, o't keskin kamaydi va tizim avvalgidan ancha kambag'al holatga o'tdi: haqiqiy tabiatda bu daraxt nihollarining yeb bitirilishi va boshqa turlarning yo'qolishi demak. Yirtqich «yovuz», o'txo'r «yaxshi» degan gap bu yerda ishlamaydi: har biri tizimning bir og'irlik toshi.</p>
  <p>Muvozanatning buzilishini uzoqdan qidirish shart emas. Orol dengizi bir paytlar dunyodagi eng katta ko'llardan biri edi. 1960-yillardan boshlab Amudaryo va Sirdaryo suvi paxta dalalarini sug'orish uchun keng miqyosda olindi. Natijada dengiz hajmining to'qson foizga yaqini yo'qoldi, baliqchilik yo'q bo'ldi, qolgan suv juda sho'rlanib ketdi. Ochilib qolgan tubidagi tuz va changni shamol uchirib, atrofdagi odamlar sog'lig'iga zarar yetkazmoqda.</p>
  <p>Hozir sobiq dengiz tubiga saksovul va boshqa cho'l o'simliklari ekilmoqda, Shimoliy Orolda esa to'g'on qurilib, suv sathi qisman tiklandi. Bu ham bir saboq: buzilgan muvozanatni tiklash buzishdan ko'p marta qiyin.</p>`},
 {lbl:CH, h:"Hisob-kitobsiz mezon", html:`
  <p>Ekologlar oziq zanjirlarini hisoblaydi, sonlar tebranishini matematik formulalar bilan tasvirlaydi. Ammo tabiiy ekotizim ming yillar davomida hech kim boshqarmasdan muvozanatda turadi: har bir tur o'z o'rnini, o'z miqdorini topadi. Buzilish ko'pincha bitta sababdan keladi — tizimga mezonni hisobga olmagan aralashuvdan. Fizika kitobining ${FZ(2,"o'lchov darsida")} ko'rgan «hamma narsa o'lchov bilan» qoidasi tirik olamda ham amal qiladi.</p>
  <p>Qur'on mezonni eslatib, darhol insonga buyruq beradi:</p>
  ${AR("وَالسَّمَاءَ رَفَعَهَا وَوَضَعَ الْمِيزَانَ ﴿٧﴾ أَلَّا تَطْغَوْا فِي الْمِيزَانِ ﴿٨﴾")}
  <p><b>Ma'nosi:</b> Osmonni ko'tardi va mezonni qo'ydi. Toki sizlar mezonda haddan oshmanglar. <span class="src">— Rahmon, 7–8</span></p>
  <p>Va oqibat haqida ogohlantiradi:</p>
  ${AR("ظَهَرَ الْفَسَادُ فِي الْبَرِّ وَالْبَحْرِ بِمَا كَسَبَتْ أَيْدِي النَّاسِ لِيُذِيقَهُم بَعْضَ الَّذِي عَمِلُوا لَعَلَّهُمْ يَرْجِعُونَ")}
  <p><b>Ma'nosi:</b> Odamlarning qo'llari qilgan ishlari sababli quruqlikda va dengizda buzilish zohir bo'ldi. (Alloh) ularga qilgan ishlarining bir qismini tottirsin, shoyad qaytsalar. <span class="src">— Rum, 41</span></p>`},
 {lbl:D, h:"Ekotizim raqamlarda", deep:true, html:`
  <p>Ekologiyada «o'n foiz qoidasi» bor: har bir oziq bosqichiga oldingisining energiyasining taxminan o'ndan biri o'tadi. Masalan, o'simliklar 10 000 birlik energiya to'plasa, o'txo'rlarga 1000, yirtqichlarga 100, yirik yirtqichlarga 10 birlik yetadi. Shuning uchun oziq zanjirlari odatda to'rt-besh bosqichdan uzun bo'lmaydi.</p>
  <p>Bir hovuch sog'lom tuproqda Yerdagi odamlar sonidan ko'p mikroorganizm yashaydi. Ular bo'lmasa, o'lgan barglar va hayvonlar chirimas, tuproqdagi oziq tugab, o'simliklar o'sishdan to'xtardi.</p>`},
 {lbl:X, h:"Adolat bilan o'lchovchi", html:`
  <p>Bo'rilar qaytgan vodiydan boshlab, oziq zanjirini, energiya oqimini va Orol fojiasini ko'rdik. Tirik olamda har bir tur o'z o'lchovi bilan qo'yilgan va bu o'lchovni buzish hammaga zarar.</p>
  <p>Har narsani adolat va mezon bilan o'rniga qo'yuvchi Zotning ismi:</p>
  ${NM(13)}
  ${AR("إِنَّ اللَّهَ يُحِبُّ الْمُقْسِطِينَ")}
  <p><b>Ma'nosi:</b> Albatta, Alloh adolatlilarni sevadi. <span class="src">— Hujurot, 9</span></p>
  <p>Payg'ambarimiz sollallohu alayhi vasallam, hatto oqar daryo bo'yida bo'lsangiz ham, tahoratda suvni isrof qilmang, deb ta'lim berganlar (Ibn Moja, 425 — hadis sanadi haqida ulamolar fikri turlicha). Shu bilan uchinchi bo'lim tugadi. Bugun suvni bir litr bo'lsa ham tejang: Orol saboqi uzoqda emas.</p>`}
 ],
 quiz:[
  {q:"Ekotizimning energiya asosini kimlar yaratadi?", o:["Yirtqichlar","O'simliklar (fotosintez)","Parchalovchilar","Odamlar"], a:1},
  {q:"Oziq zanjirining har bir bosqichiga energiyaning taxminan qancha qismi o'tadi?", o:["Hammasi","Yarmi","O'ndan biri","Hech qancha"], a:2},
  {q:"O'lgan o'simlik va hayvonlarni tuproqqa qaytaradiganlar kim?", o:["Parchalovchilar (zamburug', bakteriya)","Yirtqichlar","Qushlar","Quyosh"], a:0},
  {q:"Orol dengizining qurishiga asosiy sabab nima bo'lgan?", o:["Zilzila","Daryolar suvining sug'orish uchun ko'p olinishi","Muzlik erishi","Vulqon"], a:1},
  {q:"«Mezonda haddan oshmanglar» — qaysi oyat?", o:["Rahmon, 8","Rum, 41","Hujurot, 9","Mulk, 3"], a:0}],
 think:"Siz yashayotgan mahalla ham kichik ekotizim. Undagi «muvozanat» nimalarga bog'liq va uni qanday buzish yoki asrash mumkin?"
};
E[13]={ sim:{after:1,id:'eco'}, share:{quote:"Tirik olamda har bir tur — mezonning bir toshi. Bittasini olib tashlasangiz, tarozi og'adi.", ar:"أَلَّا تَطْغَوْا فِي الْمِيزَانِ", mean:"«Toki sizlar mezonda haddan oshmanglar» — Rahmon, 8"} };

// ================= Qo'shimchalar =================
Object.assign(BIO.KEY,{
 10:"Ari raqs bilan, chumoli hid bilan «gaplashadi»: boshliqsiz jamiyat o'rganilmagan, berilgan bilim bilan ishlaydi.",
 11:"Ko'chmanchi hayvonlar Quyosh, yulduz, magnit maydon va hid orqali minglab kilometr yo'lni adashmay topadi.",
 12:"Tuyaning har bir a'zosi cho'lga moslangan va bu moslamalar faqat birgalikda ishlaydi.",
 13:"Ekotizimda har bir tur o'z o'lchovida: energiya zanjir bo'ylab oqadi va bitta turning yo'qolishi butun tizimni buzadi."
});
BIO.SECSUM[2]="Uchinchi bo'limda hayvonlar olamiga qaradik. Ari va chumoli boshliqsiz jamiyatda raqs va hid tili bilan ishlaydi. Ko'chmanchi qushlar Quyosh, yulduz va Yer magnit maydonini o'qib, okeanlar osha yo'l topadi. Tuyaning har bir a'zosi cho'lning bir muammosiga javob. Ekotizimda esa barcha turlar bir-biriga bog'langan va o'lchov buzilsa — Orol misolidagidek — butun tizim zarar ko'radi. Har bir maxluqqa o'z xilqati va o'z yo'li berilgan.";
Object.assign(BIO.PLUS,{
 10:{qiyos:`<p>Ari va chumoli — «markaziy boshqaruvsiz tartib» namunasi. Bozorda hech kim narxni buyurmaydi, lekin u talab va taklifdan o'zi shakllanadi. Shahar yo'llarida yo'lovchilar ko'p yuradigan joyda o'tlar ustidan so'qmoq o'zi paydo bo'ladi. Internet tarmog'i ham bitta markazsiz ishlaydi.</p><p><b>Qiyos qayerda tugaydi:</b> bozor va internetni insonlar qoidalar bilan quradi va ular tez-tez ishdan chiqadi. Ari va chumolining «qoidasi» esa har bir yangi tug'ilgan hasharotda tayyor holda bor va million yillar davomida buzilmagan.</p>`,
  masala:[
   {q:"Ari raqsida silkinish taxminan 1 soniya davom etsa, gulzor ≈ 1 km uzoqda deb faraz qilaylik. Silkinish 2,5 soniya davom etdi. Gulzor qancha uzoqda?", a:"2,5 × 1 = taxminan 2,5 km. (Haqiqiy nisbat ari zotiga qarab biroz farq qiladi.)"},
   {q:"Gulzor Quyoshdan chapga 45° tomonda. Ari uya devorida qaysi yo'nalishda raqs tushadi?", a:"Tik yuqoridan chapga 45° og'gan yo'nalishda. Devordagi «yuqori» — Quyosh yo'nalishini bildiradi."},
   {q:"Uyada 40 000 ari bor, ularning 30 foizi yig'uvchi. Har bir yig'uvchi kuniga 10 marta uchib chiqadi. Uyadan kuniga necha marta parvoz bo'ladi?", a:"40 000 × 0,3 = 12 000 yig'uvchi. 12 000 × 10 = 120 000 parvoz kuniga."}]},
 11:{qiyos:`<p>Hayvonlarning yo'l topishi bizning navigatsiya asboblarimizga o'xshaydi: telefondagi xarita sun'iy yo'ldosh signallaridan, dengizchilarning sekstanti yulduzlardan, kompas esa Yer magnitidan foydalanadi. Uchuvchilar ham bir nechta asbobni birga ishlatadi — biri ishlamasa, boshqasi yordam beradi.</p><p><b>Qiyos qayerda tugaydi:</b> bizning asboblarimizni muhandislar yasaydi va ularni qanday ishlatishni o'rganishimiz kerak. Qushning «asboblari» uning tanasida o'sib chiqadi va u ulardan birinchi parvozidayoq foydalanishni biladi.</p>`,
  masala:[
   {q:"Loyxo'rak 11 kunda 13 500 km uchdi. Uning o'rtacha tezligi soatiga qancha?", a:"11 kun = 264 soat. 13 500 ÷ 264 ≈ 51 km/soat — to'xtovsiz, kechayu kunduz."},
   {q:"Qutb chag'alasi yiliga 70 000 km uchadi va 30 yil yashaydi. Umri davomida qancha uchadi? Oygacha (384 000 km) necha marta borib kelishga yetadi?", a:"70 000 × 30 = 2 100 000 km. Borib-kelish 768 000 km: 2 100 000 ÷ 768 000 ≈ 2,7 marta."},
   {q:"Magnit maydon chizig'ining og'ish burchagi taxminan tan I = 2·tan(kenglik) formulasi bilan topiladi. Ekvatorda (kenglik 0°) burchak qancha?", a:"tan 0° = 0, demak I = 0°: ekvatorda maydon chizig'i yerga parallel."}]},
 12:{qiyos:`<p>Tuyaning tanasi — «cho'l uchun maxsus loyihalangan mashina». Cho'l avtomobilining keng g'ildiraklari qumga botmaydi, havo filtri changni tutadi, radiatori issiqqa chidaydi. Cho'lda ishlaydigan odam ham kunduzi dam olib, tunda yuradi, keng kiyim kiyadi, suvni tejaydi.</p><p><b>Qiyos qayerda tugaydi:</b> avtomobilni muhandislar sinov va xatolar bilan takomillashtiradi, uni ta'mirlash kerak. Tuya esa o'zini o'zi tuzatadi, o'zi kabi bo'tani dunyoga keltiradi va uning «loyihasi» har bir bo'tada tayyor holda keladi.</p>`,
  masala:[
   {q:"Massasi 500 kg bo'lgan tuyaning taxminan 60 foizi suv. U tana suvining 25 foizini yo'qotdi. Necha litr suv yo'qotgan?", a:"500 × 0,6 = 300 litr suv. 300 × 0,25 = 75 litr yo'qotgan."},
   {q:"Tuya 10 daqiqada 100 litr suv ichdi. Bu daqiqasiga qancha?", a:"100 ÷ 10 = 10 litr daqiqasiga."},
   {q:"Tuyaning bir oyog'i kaftining yuzasi 0,04 m², massasi 600 kg. To'rt oyog'i bilan turganda qumga qanday bosim beradi? (g = 9,8)", a:"Og'irlik: 600 × 9,8 = 5880 N. Yuza: 4 × 0,04 = 0,16 m². p = 5880 ÷ 0,16 ≈ 36 750 Pa. Odamnikidan (≈ 20 000 Pa) unchalik katta emas, garchi tuya 8–9 barobar og'ir bo'lsa ham."}]},
 13:{qiyos:`<p>Ekotizim — «hamma narsa bir-biriga bog'liq» tizimi. Oila byudjetida bir xarajat ko'payib ketsa, boshqasi qisqaradi. Do'konda bitta tovar tugasa, unga bog'liq boshqa tovarlar ham sotilmay qoladi. Tanada bitta a'zo kasal bo'lsa, boshqalari ham qiynaladi.</p><p><b>Qiyos qayerda tugaydi:</b> byudjet va do'konni inson boshqaradi va xatoni tez tuzatishi mumkin. Tabiiy ekotizim esa hech kim boshqarmasdan ming yillar muvozanatda turadi, lekin buzilganda uni tiklash o'nlab, ba'zan yuzlab yil oladi.</p>`,
  masala:[
   {q:"O'simliklar 50 000 birlik energiya to'pladi. O'n foiz qoidasi bo'yicha bug'ularga va bo'rilarga qancha yetadi?", a:"Bug'ularga: 50 000 × 0,1 = 5000. Bo'rilarga: 5000 × 0,1 = 500 birlik."},
   {q:"Orol dengizining hajmi 1960-yilda ≈ 1100 km³ edi, keyin taxminan 90 foizi yo'qoldi. Qancha suv qoldi?", a:"1100 × 0,1 = 110 km³ ga yaqin."},
   {q:"Bitta bo'ri yiliga taxminan 20 ta bug'u yeydi. Vodiyda 100 ta bo'ri bo'lsa, ular yiliga nechta bug'u ovlaydi?", a:"100 × 20 = 2000 bug'u."}]}
});
Object.assign(BIB,{
  frisch:"K. von Frisch, «The Dance Language and Orientation of Bees», 1967; Nobel mukofoti, 1973.",
  hales:"T. Hales, «The Honeycomb Conjecture», Discrete & Computational Geometry, 2001.",
  goss:"S. Goss, J.-L. Deneubourg va boshq., chumolilarning qisqa yo'l tanlashi, Naturwissenschaften, 1989.",
  egevang:"C. Egevang va boshq., «Tracking of Arctic terns illuminates longest animal migration», PNAS, 2010.",
  godwit:"Loyxo'rak (Limosa lapponica) to'xtovsiz parvoz rekordi: Alyaska — Tasmaniya, 13 560 km, 2022 (sun'iy yo'ldosh kuzatuvi, Ginnes rekordi).",
  lohmann:"K. Lohmann va boshq., hayvonlarning magnit navigatsiyasi bo'yicha tadqiqotlar (dengiz toshbaqalari).",
  emlen:"S. Emlen, qushlarning yulduz kompasi, planetariy tajribalari, 1967–1970.",
  schmidtn:"K. Schmidt-Nielsen, «Desert Animals: Physiological Problems of Heat and Water», 1964.",
  ripple:"W. Ripple, R. Beschta, «Trophic cascades in Yellowstone», Biological Conservation, 2012.",
  micklin:"P. Micklin, «The Aral Sea Disaster», Annual Review of Earth and Planetary Sciences, 2007."
});
BIO.BIBKEYS.push('frisch','hales','goss','egevang','godwit','lohmann','emlen','schmidtn','ripple','micklin');
Object.assign(BIO.SOURCES,{
 10:[["quran","Nahl, 68–69; Naml, 18; Toha, 50"],["bukhari","5684-hadis"],["muslim","2217-hadis"],["frisch"],["hales"],["goss"]],
 11:[["quran","Nahl, 79; Kahf, 10"],["egevang"],["godwit"],["lohmann"],["emlen"]],
 12:[["quran","G'oshiya, 17–20; Hashr, 23"],["schmidtn"]],
 13:[["quran","Rahmon, 7–8; Rum, 41; Hujurot, 9"],["ibnmaja","425-hadis"],["ripple"],["micklin"]]
});
BIO.GLOSS.push(
 ["Ekotizim","Bir hududdagi barcha tirik mavjudotlar va ularning muhiti birgalikda. (Biologiya, 13)"],
 ["Moslashish","Tirik mavjudot tuzilishi va xulqining yashash muhitiga mosligi. (Biologiya, 12)"],
 ["Oziq zanjiri","Kim kimni yeyishi bo'yicha energiyaning o'tish ketma-ketligi. (Biologiya, 13)"],
 ["Parchalovchilar","O'lik organik moddani oddiy moddalarga aylantiruvchi zamburug' va bakteriyalar. (Biologiya, 13)"],
 ["Feromon","Hayvonlar bir-biriga xabar berish uchun chiqaradigan hid moddasi. (Biologiya, 10)"],
 ["Migratsiya","Hayvonlarning muntazam ravishda uzoq masofaga ko'chishi. (Biologiya, 11)"]
);
})();
