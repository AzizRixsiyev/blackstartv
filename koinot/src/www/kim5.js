// Kimyo kitobi — V bo'lim: Hayot materiali, uglerod (26–33-darslar)
(function(){
const B1="Boshlanishi", KI="Kimyo", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=KIM.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const L=KIM.LESSONS, E=KIM.EXTRAS;
Object.assign(KIM.NAMES,{
  26:["الْوَاحِدُ","Al-Vohid","Yagona; sherigi va o'xshashi yo'q"],
  27:["الظَّاهِرُ الْبَاطِنُ","Az-Zohir, Al-Botin","Dalillari bilan oshkor, zoti bilan yashirin"],
  28:["الْهَادِي","Al-Hodiy","Hidoyat qiluvchi, to'g'ri yo'lni ko'rsatuvchi"],
  29:["الْغَفَّارُ","Al-G'affor","Qayta-qayta kechiruvchi, gunohni yuvib yopuvchi"],
  30:["الْمُقِيتُ","Al-Muqit","Har bir jonga ozuqasini yetkazib turuvchi"],
  31:["اللَّطِيفُ","Al-Latif","Eng nozik narsani ham biluvchi, lutf bilan ish qiluvchi"],
  32:["مَالِكُ الْمُلْكِ","Molikul-mulk","Butun mulkning haqiqiy egasi"],
  33:["ذُو الْجَلَالِ وَالْإِكْرَامِ","Zul-jaloli val-ikrom","Ulug'lik va ikrom egasi"]
});
for(let n=26;n<=33;n++) KIM.SECTIONS[4].l.find(x=>x[0]===n)[2]=KIM.NAMES[n][1];

// ================= 26-dars =================
L[26]={ title:"Uglerod", parts:[
 {lbl:B1, h:"Olmosni yoqib yuborgan odam", html:`
  <p>1797-yil, London. Kimyogar Smitson Tennant olmos oldi, uni tortdi, tilla idishga solib qizdirdi va... <b>yoqib yubordi</b>. Hamkasblari hayron. Idishda kul ham, tosh ham qolmadi, faqat gaz: karbonat angidrid. Xuddi shuncha og'irlikdagi ko'mir yonganda ham aynan shuncha gaz chiqar edi.</p>
  <p>Demak, podsholar tojidagi eng qimmat tosh va o'choqdagi qora ko'mir — <b>bitta moddadan</b>. Bolaning qalami ichidagi qora o'zak ham o'sha. Birining bahosi ming-ming dollar, birini yerga tashlaymiz. Farqi nimada?</p>`},
 {lbl:KI, h:"Kim emas, qanday turgani", html:`
  <p>Farq atomda emas, <b>joylashuvda</b>. Olmosda har bir uglerod to'rtta qo'shnisi bilan to'rt tomonga mahkam bog'langan. Hech bir yo'nalishda bo'sh joy yo'q, shuning uchun u tabiatdagi eng qattiq mineral.</p>
  <p>Grafitda esa atomlar asalari uyasidek tekis varaqlar hosil qiladi. Varaq ichida bog' juda kuchli, varaqlar orasida esa zaif: ular sirg'anadi. Qalam bilan yozganda siz qog'ozga uglerod varaqlarini <b>sirg'antirib qoldirasiz</b>.</p>
  <p>2004-yilda ikki olim oddiy yopishqoq lenta bilan grafitdan bitta atom qalinligidagi varaqni ajratib oldi: <b>grafen</b>. U po'latdan ancha pishiq va tokni ajoyib o'tkazadi. Skotch va qalam bilan boshlangan ish 2010-yilda Nobel mukofotini olib keldi. Tajribada shu shakllarni aylantirib, bosib ko'ring.</p>`},
 {lbl:KI, h:"To'rt qo'lli atom", html:`
  <p>Uglerodning to'rtta «qo'li» bor. U o'ziga o'xshagan atom bilan ham, vodorod, kislorod, azot bilan ham bemalol ushlashadi: zanjir, halqa, shox, qafas. Bugun ma'lum bo'lgan yuz milliondan ortiq moddaning ko'pi uglerodli. Shu sababli uning birikmalari kimyoning butun bir sohasi — <b>organik kimyo</b>.</p>
  <p>Non, paxta, benzin, aspirin, plastik, atirgul hidi, sizning DNKingiz — hammasi shu atomning o'yinlari. Tanangiz og'irligining 18 foizga yaqini uglerod.</p>
  <p>U aylanib yuradi: havodagi karbonat angidridni barg oladi, bargni qo'y yeydi, qo'yni siz, siz esa nafas bilan havoga qaytarasiz. Hozir chiqargan nafasingizdagi atom yuz yil oldin kimdir ekkan o'rikda bo'lgan bo'lishi mumkin.</p>`},
 {lbl:CH, h:"Yashil daraxtdagi olov", html:`
  <p>Barg havodagi uglerodni ushlab, Quyosh nuri bilan yog'ochga aylantiradi. O'tin yonganda esa o'sha nur va o'sha gaz qaytib chiqadi. Ya'ni gulxan — bir necha yil saqlangan Quyosh. Qayta tirilishni inkor qilganlarga Qur'on aynan shuni ko'rsatadi:</p>
  ${AR("الَّذِي جَعَلَ لَكُم مِّنَ الشَّجَرِ الْأَخْضَرِ نَارًا فَإِذَا أَنتُم مِّنْهُ تُوقِدُونَ")}
  <p><b>Ma'nosi:</b> U sizlar uchun yashil daraxtdan olov paydo qildi va siz undan o't yoqasiz. <span class="src">— Yosin, 80</span></p>
  <p>Ho'l, yashil, salqin narsadan — olov. Ziddan zidni chiqaruvchi Zot chirigan suyakni tiriltira olmaydimi? Oyat fotosintez darsi emas, lekin fotosintezni bilgan odam undagi misolni yaqinroqdan ko'radi.</p>
  <p>Kimyo «to'rt qo'l»ning imkoniyatini tushuntiradi. Shu bitta atomdan ham nonni, ham uni yeydigan va shukr qiladigan insonni chiqarish esa atomning hunari emas.</p>`},
 {lbl:D, h:"Uglerodli soat", deep:true, html:`
  <p>Uglerodning og'irroq, radioaktiv turi bor: C-14. Tirik jon uni havo va ovqat bilan doim yangilab turadi. O'lgandan keyin yangilanmaydi va har 5730 yilda yarmi kamayadi. Qolganini o'lchab, yog'och, suyak, qog'oz necha yillik ekanini bilish mumkin, taxminan 50 ming yilgacha.</p>
  <p>Birmingem universitetidagi Qur'on varaqlarining terisi shu usul bilan tekshirilgan va 95 foiz ehtimol bilan milodiy 568–645-yillarga oid chiqqan. Bu Payg'ambarimiz (sollallohu alayhi vasallam) davrlari bilan ustma-ust tushadi. Usul terining yoshini ko'rsatadi, yozilgan sanasini emas.</p>
  <p>Olmos aslida abadiy ham emas: odatdagi bosimda grafit undan barqarorroq. Olmos grafitga aylanadi, lekin shu qadar sekinki, xavotir olmasa ham bo'ladi. 1985-yilda esa futbol to'piga o'xshash 60 atomli qafas — fulleren topildi.</p>`},
 {lbl:X, h:"Bitta va son-sanoqsiz", html:`
  <p>Ko'mir ham, olmos ham bitta atomdan. Uni nima ekanligi emas, qanday bog'langani qimmatli qildi. Odamlar ham bir tuproqdan, farq — qanday bog'langanida.</p>
  <p>Son-sanoqsiz rang-baranglik ortida bitta atomni ko'rdik. Butun borliq ortida esa bitta Yaratuvchi:</p>
  ${NM(26)}
  ${AR("سُبْحَانَهُ ۖ هُوَ اللَّهُ الْوَاحِدُ الْقَهَّارُ")}
  <p><b>Ma'nosi:</b> U pokdir. U yagona va hamma narsadan g'olib Allohdir. <span class="src">— Zumar, 4</span></p>
  <p>Bugun qalam bilan bir chiziq torting. Qog'ozda qolgan izda milliard-milliard atom yotibdi: olmos bilan bir oiladan.</p>`}
 ],
 quiz:[
  {q:"Tennant olmosni yoqib nimani isbotladi?", o:["U shishadan","U sof ugleroddan","U yonmaydi","U metalldan"], a:1},
  {q:"Olmos va grafit nega bunchalik farq qiladi?", o:["Atomlari har xil","Atomlarining joylashuvi har xil","Rangi har xil","Yoshi har xil"], a:1},
  {q:"Uglerod atomi odatda nechta bog' hosil qiladi?", o:["1","2","4","8"], a:2},
  {q:"C-14 usuli nimani aniqlaydi?", o:["Og'irlikni","Tirik jonning o'lganidan beri o'tgan vaqtni","Rangni","Narxni"], a:1},
  {q:"«Yashil daraxtdan olov paydo qildi» — qaysi oyat?", o:["Yosin, 80","Zumar, 4","Hadid, 25","Nahl, 66"], a:0}],
 think:"Siz hozir qaysi bog'lar bilan «ushlab turilibsiz»: oila, do'st, namoz, odat? Qaysi biri zaiflashgan?"
};
E[26]={ sim:{after:1,id:'kCarbon'}, share:{quote:"Ko'mir ham, olmos ham bitta atomdan. Farq — qanday bog'langanida.", ar:"هُوَ اللَّهُ الْوَاحِدُ الْقَهَّارُ", mean:"«U yagona va hamma narsadan g'olib Allohdir» — Zumar, 4"} };

// ================= 27-dars =================
L[27]={ title:"Neft va gaz", parts:[
 {lbl:B1, h:"Qadimgi dengizning izi", html:`
  <p>Mashinangiz bakiga benzin quyyapsiz. U quyuq, o'tkir hidli va... juda qari. Yuz million yillar oldin iliq dengizda ko'zga ko'rinmas suv o'tlari va mayda jonivorlar yashagan. Ular Quyosh nurini yeb o'sgan, o'lgan va tubga cho'kkan. Ustini loy bosgan, loy ustini yana loy. Bosim va issiqlik ularni sekin «pishirgan».</p>
  <p>Demak, siz bakka suyuq holga kelgan <b>qadimgi Quyosh nurini</b> quyyapsiz. Dinozavrlarni emas, ko'rinmas suv o'tlarini. O'zbekistonning Gazli va Ko'kdumaloq konlari ham o'sha dengizlardan yodgor.</p>`},
 {lbl:KI, h:"Zanjirning uzunligi", html:`
  <p>Neft bitta modda emas, minglab <b>uglevodorodlar</b> aralashmasi: uglerod zanjiri va atrofida vodorodlar. Hamma sir zanjir uzunligida. Qisqa zanjirlar bir-birini zaif ushlaydi va osongina uchib ketadi. Uzunlari chigal ipdek o'ralib, quyuq va qiyin qaynaydigan bo'ladi.</p>
  <ul><li>1 ta uglerod — <b>metan</b>, oshxonangizdagi gaz.</li><li>3–4 ta — propan va butan, ballon gazi.</li><li>5–12 ta — <b>benzin</b>.</li><li>10–16 ta — kerosin, samolyot yoqilg'isi.</li><li>14–20 ta — <b>dizel</b>.</li><li>Undan uzuni — moy, parafin, mazut, bitum (asfalt).</li></ul>
  <p>Zavodda neft qizdirilib, baland minoraga yuboriladi. Tepa salqin, past issiq. Har bir modda o'ziga mos balandlikda suyuqlikka aylanib, alohida quvurdan oqadi. Bu 2-darsdagi haydash usuli. Minorani o'zingiz boshqarib ko'ring.</p>`},
 {lbl:KI, h:"Ko'k alanga va ko'rinmas xavf", html:`
  <p>Metan to'liq yonsa, faqat karbonat angidrid va suv chiqadi va alanga <b>ko'k</b> bo'ladi:</p>
  <div class="formula">CH₄ + 2O₂ → CO₂ + 2H₂O</div>
  <p>Kislorod yetmasa, alanga sarg'ayadi, qozon qorayadi va <b>is gazi (CO)</b> paydo bo'ladi. U hidsiz va qondagi gemoglobinga kisloroddan 200 marta mahkamroq yopishadi. Tabiiy gazning o'zi ham hidsiz: biz sezadigan badbo'y hid ataylab qo'shilgan modda. O'sha yoqimsiz hid har kuni odamlarning jonini saqlaydi.</p>
  <p class="note"><b>Eslab qoling.</b> Gaz hidi kelsa: chiroqni yoqmang ham, o'chirmang ham, gugurt chaqmang, jo'mrakni yoping, derazani oching, tashqariga chiqib <b>104</b> ga qo'ng'iroq qiling. Qishda mo'ri tortishini tekshiring, garajda motorni yoqib o'tirmang. Bosh og'rig'i va ko'ngil aynishi bir vaqtda bir necha kishida bo'lsa — is gazi: darhol toza havoga chiqing va 103 ga qo'ng'iroq qiling. Is gazi signalizatori arzon va hayotni saqlaydi.</p>`},
 {lbl:CH, h:"Oshkor va yashirin ne'matlar", html:`
  <p>Bir ne'mat bor — ko'rinib turadi: suv, meva, yorug'lik. Yana biri bor — ko'zdan yashirin, yer ostida asrlar davomida tayyorlanib, muhtoj bo'linganda topiladi.</p>
  ${AR("وَأَسْبَغَ عَلَيْكُمْ نِعَمَهُ ظَاهِرَةً وَبَاطِنَةً")}
  <p><b>Ma'nosi:</b> (Alloh) sizlarga O'zining oshkora va yashirin ne'matlarini to'kis qilib berdi. <span class="src">— Luqmon, 20</span></p>
  <p>Mufassirlar yashirin ne'matni iymon, aql, ayblarning yopilishi deb ham sharhlagan. Yer ostidagi boylik esa bu ma'noning kichik bir ko'zgusi. Kimyogar neft qanday hosil bo'lganini aytadi. U aytmaydigan narsa: million yilda yig'ilganni ikki-uch asrda yoqib tugatishga haqqimiz bormi va undan keyingi avlodga nima qoldiramiz?</p>`},
 {lbl:D, h:"Oktan soni va krekinq", deep:true, html:`
  <p>AI-92, AI-95 dagi son — <b>oktan soni</b>. U benzin «kuchini» emas, siqilganda o'z-o'zidan portlab ketmasligini bildiradi. Motor qaysi songa mo'ljallangan bo'lsa, shunisini quying: ortig'i foyda bermaydi, kami motorga zarar qilishi mumkin.</p>
  <p>Neftda uzun zanjirlar ko'p, talab esa qisqasiga. Shuning uchun uzun zanjir qizdirilib, katalizator bilan <b>bo'lib tashlanadi</b>: bu kreking. 11-darsdagi tog' ostidan tunnel esingizdami?</p>
  <p>Musulmon olimlari neftni ham haydagan: Abu Bakr ar-Roziy asarida naftni haydab, tiniq yonuvchi suyuqlik olish tasvirlangan. Bugun esa neftning 10–15 foizga yaqini yoqilmaydi, undan dori, tola, plastmassa va bo'yoq qilinadi. Mendeleyevga nisbat berilgan gap bor: neftni yoqish — pechkaga pul tashlash bilan teng.</p>`},
 {lbl:X, h:"Yashirin bo'lgani uchun yo'q emas", html:`
  <p>Benzin — suyuq Quyosh nuri, gaz — qadimgi dengiz nafasi. Zanjir qisqa bo'lsa uchadi, uzun bo'lsa oqadi. Eng xavfli gaz hidsiz, eng kerakli ogohlantirish esa badbo'y ekan.</p>
  <p>Neft million yillar oyog'imiz ostida yotdi, biz uni ko'rmadik. Ko'rinmaslik yo'qlik emas:</p>
  ${NM(27)}
  ${AR("هُوَ الْأَوَّلُ وَالْآخِرُ وَالظَّاهِرُ وَالْبَاطِنُ ۖ وَهُوَ بِكُلِّ شَيْءٍ عَلِيمٌ")}
  <p><b>Ma'nosi:</b> U Avval va Oxir, Zohir va Botindir. U har bir narsani biluvchidir. <span class="src">— Hadid, 3</span></p>
  <p>Bugun oshxonadagi alanga rangiga qarang. Ko'kmi? Agar sariq bo'lsa, shu hafta usta chaqiring.</p>`}
 ],
 quiz:[
  {q:"Neft asosan nimadan hosil bo'lgan?", o:["Dinozavrlardan","Qadimgi dengizdagi mayda jonzot va suv o'tlaridan","Ko'mirdan","Vulqondan"], a:1},
  {q:"Benzin va mazut nega har xil qaynaydi?", o:["Rangi har xil","Zanjir uzunligi har xil","Yoshi har xil","Tuzi har xil"], a:1},
  {q:"Gazning badbo'y hidi qayerdan?", o:["Metan o'zi shunday","Xavfni sezish uchun ataylab qo'shilgan","Quvurdan","Chirishdan"], a:1},
  {q:"Gaz hidi kelsa nima qilinmaydi?", o:["Deraza ochiladi","Jo'mrak yopiladi","Chiroq yoqiladi","Tashqariga chiqiladi"], a:2},
  {q:"«Oshkora va yashirin ne'matlarini to'kis qilib berdi» — qaysi sura?", o:["Luqmon","Yosin","Rahmon","Kahf"], a:0}],
 think:"Hayotingizdagi uchta «yashirin» ne'matni yozing: yo'qolmaguncha sezilmaydigan narsalar."
};
E[27]={ sim:{after:1,id:'kOil'}, share:{quote:"Neft million yil oyog'imiz ostida yotdi. Ko'rinmaslik yo'qlik emas.", ar:"وَأَسْبَغَ عَلَيْكُمْ نِعَمَهُ ظَاهِرَةً وَبَاطِنَةً", mean:"«Oshkora va yashirin ne'matlarini to'kis qilib berdi» — Luqmon, 20"} };

// ================= 28-dars =================
L[28]={ title:"Spirt: dori va zahar", parts:[
 {lbl:B1, h:"Bitta shisha, ikki xona", html:`
  <p>Kasalxonada hamshira paxtaga spirt tomizib, ukol joyini artadi: minglab mikrob o'ladi, bir bola infeksiyadan saqlanadi. O'sha kecha, shu kasalxonaning boshqa xonasiga spirt ichib hushidan ketgan odamni olib kelishadi. Uning oilasi tashqarida yig'lab o'tiribdi.</p>
  <p>Ikkala xonada ham <b>bitta molekula</b>: C₂H₅OH. Birida u jon saqladi, ikkinchisida jon oldi. Molekula yaxshimi yoki yomonmi? Bu savolga kimyoning o'zi javob bera olmaydi.</p>`},
 {lbl:KI, h:"Achitqining ishi", html:`
  <p>Achitqi — bir hujayrali zamburug'. Kislorod bo'lmasa, u shakarni to'liq yoqolmaydi va spirt hamda gazga aylantiradi:</p>
  <div class="formula">C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂</div>
  <p>Xamirni shu gaz ko'taradi, spirt esa tandirda uchib ketadi. Kimyoda «spirt» — butun bir oila: uglerod zanjiriga <b>OH</b> guruhi ulangan moddalar. Zanjirdagi uglerod bir taga kamaysa, <b>metil spirti</b> chiqadi. Hidi va ko'rinishi deyarli bir xil, lekin bir necha qultumi ko'r qiladi yoki o'ldiradi. Jigar uni formaldegid va chumoli kislotasiga aylantiradi, u esa ko'z nervini yemiradi.</p>
  <p>Dezinfeksiyada qiziq hol bor: 95 foizli spirt 70 foizlidan <b>yomonroq</b> ishlaydi. Nega? Tajribada o'zingiz toping.</p>`},
 {lbl:KI, h:"Tanada nima bo'ladi?", html:`
  <p>Suv kerak ekan! Quyuq spirt mikrobning sirtini bir zumda «pishirib» qo'yadi va ichiga o'tolmaydi. 70 foizlisi sekinroq uchadi, ichkariga kiradi va oqsillarini buzadi.</p>
  <p>Endi o'zimizga qaytaylik. Ichilgan spirtni jigar <b>atsetaldegidga</b> aylantiradi, bu esa DNKni shikastlaydigan zaharli modda. Jahon sog'liqni saqlash tashkiloti alkogolni birinchi guruh kanserogenlar qatoriga qo'ygan va 2023-yilda ochiq aytdi: sog'liq uchun <b>xavfsiz miqdori yo'q</b>. U miyaning avval «tormoz» qismini o'chiradi, shuning uchun odam o'zini kuchli his qiladi, aslida esa nazoratni yo'qotadi.</p>
  <p class="note"><b>Xavfsizlik.</b> Texnik spirt, antifriz va oyna yuvgich suyuqlikda metanol yoki boshqa zaharlar bo'lishi mumkin: ularni ichimlik idishiga quymang, bolalardan yashiring. Kimdir ichib qo'ygan bo'lsa, o'zini yaxshi his qilsa ham darhol 103: ko'z xiralashishi soatlar o'tib boshlanadi. Hushsiz odamni yonboshlatib yotqizing. Agar yaqiningiz ichkilikka bog'lanib qolgan bo'lsa, birdan tashlash xavfli bo'lishi mumkin, narkolog bilan birga tashlasin.</p>`},
 {lbl:CH, h:"Foydasi ham bor, lekin...", html:`
  <p>Qur'on ichkilik haqida hayratlanarli darajada adolatli gapiradi. «Hech qanday foydasi yo'q» demaydi:</p>
  ${AR("قُلْ فِيهِمَا إِثْمٌ كَبِيرٌ وَمَنَافِعُ لِلنَّاسِ وَإِثْمُهُمَا أَكْبَرُ مِن نَّفْعِهِمَا")}
  <p><b>Ma'nosi:</b> Ayting: «Ikkisida (ichkilik va qimorda) katta gunoh va odamlar uchun foydalar bor. Ammo gunohi foydasidan kattaroqdir». <span class="src">— Baqara, 219</span></p>
  <p>Bu — ikki palla: foyda va zarar, qaysi biri og'ir? Keyinroq Moida surasida (90–91) qat'iy taqiq keldi. Musulmon bugun ilmiy dalil topilgani uchun emas, Alloh buyurgani uchun tiyiladi. Ilm esa bu buyruqdagi mehribonlikni ko'rsatadi.</p>
  <p>Payg'ambarimiz (sollallohu alayhi vasallam) «ozginasi zarar qilmaydi-ku» degan eshikni ham yopganlar: ko'pi mast qiladigan narsaning ozi ham harom (Abu Dovud, 3681). Dori, atir va antiseptikdagi spirt masalasida esa mazhab va fatvolar tafsiloti bor, uni olimdan so'rang.</p>`},
 {lbl:D, h:"«Al-kuhl» so'zi", deep:true, html:`
  <p>«Alkogol» so'zi arabcha <b>«al-kuhl»</b>dan: avval ko'zga suriladigan surma, keyin umuman nozik, mayin qilib ajratilgan modda. Yevropada bu nom asrlar o'tib haydalgan spirtga ko'chgan. Haydash asbobi — alambik ham arabcha «al-anbiq». Musulmon kimyogarlar uni gulob, efir moylari va dori tayyorlash uchun mukammallashtirgan.</p>
  <p>Suv va spirtdan 50 millilitrdan qo'shsangiz, 100 emas, taxminan 96–97 millilitr chiqadi. Molekulalar bir-birining orasiga joylashib oladi, xuddi loviya orasiga tariq to'kilgandek.</p>
  <p>Oddiy haydash bilan 95–96 foizdan quyuq spirt olib bo'lmaydi: shu nisbatda suv va spirt birga bug'lanadi. Glitserin ham spirtlar oilasidan, uchta OH guruhi bor. U krem va yo'tal siropida namlikni ushlab turadi.</p>`},
 {lbl:X, h:"Yo'lni molekula ko'rsatmaydi", html:`
  <p>Bitta molekula, ikki xona. Kimyo uning tuzilishini aytdi, jigar nima qilishini ham aytdi. Lekin «qaysi xonaga kirishim kerak?» degan savolga javob boshqa manbadan keladi.</p>
  <p>Yo'l ko'rsatuvchi Zotning ismi:</p>
  ${NM(28)}
  ${AR("وَكَفَىٰ بِرَبِّكَ هَادِيًا وَنَصِيرًا")}
  <p><b>Ma'nosi:</b> Hidoyat qiluvchi va yordamchi bo'lishga Robbing kifoyadir. <span class="src">— Furqon, 31</span></p>
  <p>Hidoyat bilan birga yordam ham aytilgan. Tashlash qiyin odat bo'lsa, faqat yo'lni bilish emas, yordam so'rash ham kerak. Bugun shu ikkisini duoda birga so'rang.</p>`}
 ],
 quiz:[
  {q:"Achitqi kislorodsiz sharoitda shakarni nimaga aylantiradi?", o:["Spirt va karbonat angidridga","Suv va tuzga","Sirka va yog'ga","Kislorodga"], a:0},
  {q:"Nega 70 foizli spirt mikrobga 95 foizlidan yaxshiroq ta'sir qiladi?", o:["Arzonroq","Suv unga ichkariga kirishga yordam beradi","Hidi kuchli","Sovuqroq"], a:1},
  {q:"Metil spirti ichgan odam o'zini yaxshi his qilsa nima qilinadi?", o:["Kutiladi","Darhol 103 chaqiriladi","Uxlatiladi","Choy beriladi"], a:1},
  {q:"JSST 2023-yilda alkogol haqida nima dedi?", o:["Ozgina foydali","Xavfsiz miqdori yo'q","Faqat pivo mumkin","Dori hisoblanadi"], a:1},
  {q:"«Gunohi foydasidan kattaroqdir» — qaysi oyat?", o:["Baqara, 219","Yosin, 80","Hujurot, 10","Rum, 41"], a:0}],
 think:"«Ozgina foydasi bor-ku» deb ushlab turgan qaysi odatingizda zarar pallasi og'irroq?"
};
E[28]={ sim:{after:1,id:'kSpirt'}, share:{quote:"Molekula bitta. U jon saqlaydimi yoki oladimi — yo'lga bog'liq.", ar:"وَكَفَىٰ بِرَبِّكَ هَادِيًا وَنَصِيرًا", mean:"«Hidoyat qiluvchi va yordamchi bo'lishga Robbing kifoyadir» — Furqon, 31"} };

// ================= 29-dars =================
L[29]={ title:"Yog' va sovun", parts:[
 {lbl:B1, h:"Qo'lini yuvishni so'ragan shifokor", html:`
  <p>1847-yil, Vena. Tug'ruqxonaning bir bo'limida o'ndan bir ona vafot etardi, qo'shni bo'limda esa ancha kam. Yosh shifokor Ignats Zemmelveys tinchini yo'qotdi. U payqadi: birinchi bo'limda shifokorlar jasad yorish xonasidan <b>to'g'ri tug'ruqqa</b> kirib kelardi.</p>
  <p>U hammani qo'lini xlorli ohak eritmasida yuvishga majbur qildi. O'lim bir necha baravar kamaydi. Hamkasblari esa xafa bo'ldi: «Janobning qo'li iflos bo'ladimi?» Uni tinglashmadi. Haqligi vafotidan keyin tan olindi. Qo'l yuvish — tibbiyotdagi eng arzon va eng kuchli kashfiyotlardan.</p>`},
 {lbl:KI, h:"Ikki yuzli vositachi", html:`
  <p>14-darsda ko'rdik: yog' va suv kelisha olmaydi. Qo'lingiz moy bo'lsa, suv uni sidirib o'tib ketadi. Endi o'rtaga <b>sovun</b> kiradi. Uning molekulasi uzun: bir uchi suvni sevadi, ikkinchi uchi — yog'ni.</p>
  <p>Yog'li uchlar moy tomchisiga sanchiladi, suvli uchlar tashqarida qoladi. Tomchi sovun «tikanli» shar ichida qoladi: bu <b>mitsella</b>. Suv endi uni o'ziniki deb qabul qiladi va oqizib ketadi. Tajribada moyli suvni sovunsiz va sovunli chayqab ko'ring.</p>
  <p>Ko'p virus va bakteriyaning po'sti ham yog'li. Sovun uni xuddi shunday <b>yirtib tashlaydi</b>. Lekin buning uchun vaqt kerak: 20 soniya, barmoq oralari bilan.</p>`},
 {lbl:KI, h:"Yog'dan sovunga", html:`
  <p>Yog' molekulasi — uch dumli taroq: glitserin va unga ulangan uch yog' kislotasi. Ishqor qo'shib qizdirsangiz, dumlar uziladi va <b>sovun</b> bo'ladi, glitserin ajraladi. Buvilarimiz ishqorni o'simlik kulidan olib, dumba yog'idan sovun pishirgan. Halab sovuni esa zaytun va dafna yog'idan ming yildan beri tayyorlanadi.</p>
  <p>Dumlar to'g'ri bo'lsa, zich taxlanadi: mol yog'i, xona haroratida qattiq. Dumda egilgan joy bo'lsa, taxlanolmaydi: paxta va zaytun yog'i, suyuq. Suyuq yog'ni sun'iy qotirganda <b>trans-yog'</b> hosil bo'lishi mumkin, u yurak uchun eng zararlisi. Qadoqda «qisman gidrogenlangan yog'» yozuvini ko'rsangiz, joyiga qo'ying. Qovurilgan yog'ni qayta-qayta ishlatmang.</p>
  <p class="note"><b>Hech qachon aralashtirmang!</b> Oqartirgich (xlorli) + sirka yoki unitaz tozalagich (kislota) = zaharli <b>xlor</b> gazi. Oqartirgich + nashatir = zaharli xloramin. Ko'p uy bekalari aynan hojatxonada zaharlanadi. Aralashib qolsa, darhol toza havoga chiqing. Quvur ochgich ishqorni ham boshqa vosita bilan qo'shmang.</p>`},
 {lbl:CH, h:"O'rtaga tushgan odam", html:`
  <p>Yog' bilan suvni majburlab aralashtirsangiz, bir ozdan keyin yana ajraladi. Kuch emas, <b>ikkala tomon tilini biladigan vositachi</b> kerak edi. Ikki janjallashgan qarindosh orasida ham shunday: biri biriga eshitmaydi, lekin ikkalasi ham hurmat qiladigan odam bor.</p>
  ${AR("إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ فَأَصْلِحُوا بَيْنَ أَخَوَيْكُمْ")}
  <p><b>Ma'nosi:</b> Mo'minlar faqat birodardirlar. Shunday ekan, ikki birodaringiz orasini isloh qiling. <span class="src">— Hujurot, 10</span></p>
  <p>Sovunga qarang: u kirni o'ziga oladi va u bilan birga oqib ketadi. Orani isloh qiladigan odam ham ba'zan ikki tomonning achchiq gapini o'ziga oladi. Evaziga ikki qalb toza bo'ladi.</p>`},
 {lbl:D, h:"Ko'pik va qattiq suv", deep:true, html:`
  <p>Ko'pik tozalikning o'lchovi emas. U faqat sovun ortiqcha qolganini bildiradi. Qattiq suvda kalsiy sovun bilan birikib, erimaydigan quyqa hosil qiladi: vannadagi kulrang chiziq shu. Kir kukunlariga suv yumshatuvchi modda va <b>fermentlar</b> qo'shiladi. Ferment oqsil dog'ini (qon, sut) parchalaydi, shuning uchun qonli kiyimni qaynoq suvga solmang: oqsil pishib, matoga yopishib qoladi.</p>
  <p>Sovun pufagining devori soch tolasidan yuz martacha yupqa. Undagi kamalak ranglari nur ikki sirtdan qaytib, bir-birini kuchaytirishidan hosil bo'ladi.</p>
  <p>Hujayralaringiz devori ham xuddi shu tamoyilda: bir uchi suvni, bir uchi yog'ni sevadigan molekulalar ikki qavat bo'lib saflanadi. Yog'siz hayot bo'lmaydi: miyaning quruq qismining yarmidan ko'pi yog'simon moddalar.</p>`},
 {lbl:X, h:"Eshik oldidagi daryo", html:`
  <p>Sovun kirni urushib emas, o'rab olib ketdi. Zemmelveysning arzon odati million-million hayot saqladi. Payg'ambarimiz (sollallohu alayhi vasallam) tozalikdan ruhga ko'prik qurganlar: birovning eshigi oldida daryo bo'lsa-yu, har kuni unda besh marta cho'milsa, kir qoladimi? «Yo'q», deyishdi. Shunda dedilar:</p>
  ${AR("فَذَلِكَ مِثْلُ الصَّلَوَاتِ الْخَمْسِ، يَمْحُو اللَّهُ بِهَا الْخَطَايَا")}
  <p><b>Ma'nosi:</b> Besh vaqt namoz ham shunga o'xshaydi: Alloh ular bilan xatolarni o'chiradi. <span class="src">— Buxoriy, 528</span></p>
  ${NM(29)}
  <p>«G'affor» — bir marta emas, qayta-qayta kechiradi. Qo'l ham bir yuvilib, umrbod toza qolmaydi. Bugun qo'lingizni 20 soniya yuvayotib, bir marta istig'for ayting.</p>`}
 ],
 quiz:[
  {q:"Zemmelveys nimani talab qilgan?", o:["Yangi dori","Qo'l yuvishni","Ko'proq uxlashni","Derazani yopishni"], a:1},
  {q:"Sovun molekulasining ikki uchi qanday?", o:["Ikkalasi suvni sevadi","Biri suvni, biri yog'ni sevadi","Ikkalasi yog'ni sevadi","Farqi yo'q"], a:1},
  {q:"Xlorli oqartirgich va sirka aralashsa nima chiqadi?", o:["Kislorod","Zaharli xlor","Sovun","Hech narsa"], a:1},
  {q:"Qon dog'ini nega qaynoq suvda yuvib bo'lmaydi?", o:["Rangi ochadi","Oqsil pishib, yopishib qoladi","Mato kichrayadi","Hidi chiqadi"], a:1},
  {q:"Hadisda besh vaqt namoz nimaga o'xshatilgan?", o:["Eshik oldidagi daryoga","Tog'ga","Daraxtga","Chiroqqa"], a:0}],
 think:"Tanishlaringiz orasida kimning o'rtasida «sovun» bo'la olasiz? Birinchi gapingiz nima bo'ladi?"
};
E[29]={ sim:{after:1,id:'kSoap'}, share:{quote:"Yog' bilan suvni kuch emas, vositachi yarashtiradi.", ar:"فَأَصْلِحُوا بَيْنَ أَخَوَيْكُمْ", mean:"«Ikki birodaringiz orasini isloh qiling» — Hujurot, 10"} };

// ================= 30-dars =================
L[30]={ title:"Qand, kraxmal, paxta", parts:[
 {lbl:B1, h:"Non yeysiz, ko'ylak kiyasiz", html:`
  <p>Bir burda nonni og'zingizga oling va yutmasdan bir daqiqa chaynang. Asta-sekin <b>shirin</b> bo'lib qoladi. Shakar qayerdan keldi? Endi ko'ylagingiz yengini chaynab ko'ring. Yo'q, chaynamang: bir soat chaynasangiz ham shirin bo'lmaydi.</p>
  <p>Qizig'i shundaki, non kraxmali va ko'ylakdagi paxta <b>aynan bitta g'ishtdan</b> qurilgan. G'ishtning nomi — glyukoza. Birini yeymiz, birini kiyamiz. Bitta g'ishtdan ham non, ham ko'ylak qanday chiqdi?</p>`},
 {lbl:KI, h:"G'ishtni ag'darib qo'yish", html:`
  <p>Glyukoza — olti burchakli halqa. Barg uni havo, suv va nurdan yasaydi. Ikkitasi ulansa — qo'shaloq qand (oddiy shakar glyukoza va fruktozadan). Minglab glyukoza ulansa — ulkan zanjir. Hamma sir <b>qanday ulanishda</b>:</p>
  <ul><li>Hamma g'isht bir xil tomonga qarab ulansa, zanjir buralib, prujina bo'ladi: <b>kraxmal</b>. Yumshoq, ichiga suv kiradi, oson uziladi.</li>
  <li>Har ikkinchi g'isht ag'darib ulansa, zanjir o'qdek to'g'ri chiqadi va qo'shnilari bilan tig'iz bog'lanadi: <b>sellyuloza</b>. Paxta, yog'och, qog'oz.</li></ul>
  <p>So'lagimizdagi amilaza fermenti faqat birinchi bog'ga tushadigan kalit. Ikkinchisiga kalitimiz yo'q. Zanjirni o'zingiz yig'ib, fermentni sinab ko'ring.</p>`},
 {lbl:KI, h:"Dasturxondagi hisob", html:`
  <p>Sigir o'tni yeydi, lekin uning ham kaliti yo'q! Oshqozonida yashaydigan mikroblar sellyulozani uning uchun parchalaydi. Biz uchun esa sellyuloza — <b>kletchatka</b>: hazm bo'lmaydi, lekin ichak ishini yurgizadi, foydali bakteriyalarni boqadi va qand qonga sekin o'tishini ta'minlaydi. Butun donli non, sabzi, loviya, olma po'sti shuning uchun qimmatli.</p>
  <p>Toza shakar esa bir zumda qonga o'tadi. JSST qo'shilgan qandni kunlik quvvatning 10 foizidan, yaxshisi 5 foizidan oshirmaslikni tavsiya qiladi: kattalar uchun taxminan 50 va 25 gramm. Bir shisha (0,5 l) shirin gazli ichimlikda 50 grammgacha shakar bor. Bolaning ichimligini suvga almashtirish — eng arzon tibbiyot.</p>
  <p>Qandli diabeti bor odam qo'li qaltirab, ter bosib, chalg'iy boshlasa va hushida bo'lsa — shirin sharbat bering. Hushsiz bo'lsa, og'ziga hech narsa solmang, 103.</p>`},
 {lbl:CH, h:"Libos ham nozil qilingan", html:`
  <p>Paxta chigiti nega tukli? Botanik aytadi: urug'ni uchirish va himoya qilish uchun. Lekin tola aynan yigirsa bo'ladigan uzunlikda, teriga yumshoq, terni shimadigan va bo'yoqni ushlaydigan qilib chiqqan. Inson libosga muhtoj yagona jonzot. Unga libos daladan ko'tarilib turibdi.</p>
  ${AR("يَا بَنِي آدَمَ قَدْ أَنزَلْنَا عَلَيْكُمْ لِبَاسًا يُوَارِي سَوْآتِكُمْ وَرِيشًا ۖ وَلِبَاسُ التَّقْوَىٰ ذَٰلِكَ خَيْرٌ")}
  <p><b>Ma'nosi:</b> Ey Odam bolalari! Batahqiq, sizlarga avratingizni yopadigan libos va ziynat libosini tushirdik. Taqvo libosi esa yaxshiroqdir. <span class="src">— A'rof, 26</span></p>
  <p>Yana o'sha «tushirdik» so'zi (20-dars). Va yana bir burilish: tana libosidan <b>taqvo libosiga</b>. Biri avratni yopadi, biri qalbdagi aybni. Birini yuvib almashtirasiz, ikkinchisini har kuni kiyish kerak.</p>`},
 {lbl:D, h:"Yod sinovi va qog'oz yo'li", deep:true, html:`
  <p>Kartoshka kesigiga dorixonadagi yod tomizing: <b>to'q ko'k-binafsha</b> bo'ladi. Yod molekulalari kraxmal prujinasining ichiga qator bo'lib tizilib oladi va nurni boshqacha yutadi. Shu yo'l bilan qatiq yoki kolbasaga kraxmal qo'shilganini uyda bilsa bo'ladi. (Sinovdan keyin yemang.)</p>
  <p>Qog'oz ham sellyuloza. VIII asrda Samarqandda yo'lga qo'yilgan qog'ozchilik butun islom olamida, keyin Yevropada kitobni arzonlashtirdi. Bugun Konigilda tut po'stlog'idan qog'oz yana qo'lda tayyorlanadi.</p>
  <p>Sellyuloza — Yerda eng ko'p tarqalgan organik modda. Paxta tolasining 90 foizdan ortig'i shu. Jigaringiz ham kraxmalga o'xshash zaxira saqlaydi: <b>glikogen</b>. Ro'za kunining birinchi yarmida sizni asosan u boqadi, keyin tana yog'ga o'tadi.</p>`},
 {lbl:X, h:"Ozuqani yetkazuvchi", html:`
  <p>Bitta g'isht, ikki xil terish: biri dasturxonda, biri yelkada. Ulardan birini yeya olmasligimiz ham rahmat ekan: hazm bo'lganida, ko'ylagimizni kuya emas, o'zimizning terimizdagi mikroblar yeb qo'yardi.</p>
  <p>Har jonga o'ziga mos ozuqa va unga mos kalitni berib qo'ygan Zotning ismi:</p>
  ${NM(30)}
  ${AR("وَكَانَ اللَّهُ عَلَىٰ كُلِّ شَيْءٍ مُّقِيتًا")}
  <p><b>Ma'nosi:</b> Alloh har bir narsaga qodir va uni ta'minlab turuvchidir. <span class="src">— Niso, 85</span></p>
  <p>Bugun bir burda nonni shoshmasdan, shirin bo'lguncha chaynang. «Bismilloh»dan «Alhamdulilloh»gacha bo'lgan masofada qancha ish bo'layotganini his qilasiz.</p>`}
 ],
 quiz:[
  {q:"Kraxmal va sellyuloza qaysi g'ishtdan?", o:["Yog' kislotasi","Glyukoza","Aminokislota","Tuz"], a:1},
  {q:"Nega paxtani hazm qila olmaymiz?", o:["Juda qattiq","Bog'iga mos fermentimiz yo'q","Zaharli","Shirin emas"], a:1},
  {q:"Kraxmalni qanday aniqlash mumkin?", o:["Yod tomizib: ko'karadi","Suv quyib","Hidlab","Tuz sepib"], a:0},
  {q:"JSST kattalarga qo'shilgan qandni kuniga taxminan nechadan oshirmaslikni aytadi?", o:["200 g","150 g","50 g, yaxshisi 25 g","Cheklov yo'q"], a:2},
  {q:"A'rof surasida qaysi libos «yaxshiroq» deyilgan?", o:["Ipak","Taqvo libosi","Jun","Oq libos"], a:1}],
 think:"Kuningizdagi eng ko'p shakar qayerdan kelyapti? Shu hafta bittasini nimaga almashtirasiz?"
};
E[30]={ sim:{after:1,id:'kChain'}, share:{quote:"Bitta g'ishtdan ham non, ham ko'ylak. Farq — qanday terilganida.", ar:"وَلِبَاسُ التَّقْوَىٰ ذَٰلِكَ خَيْرٌ", mean:"«Taqvo libosi esa yaxshiroqdir» — A'rof, 26"} };

// ================= 31-dars =================
L[31]={ title:"Oqsil kimyosi", parts:[
 {lbl:B1, h:"Teskari tuxum", html:`
  <p>Muzni qizdirsangiz — suyuladi. Yog'ni qizdirsangiz — suyuladi. Temirni ham. Tuxumni qizdirsangiz esa... <b>qotadi</b>! Tiniq suyuqlik oppoq va qattiq bo'lib qoladi. Muzni qayta muzlatsa bo'ladi, qaynagan tuxumni esa muzlatgichga qo'ysangiz ham xom holiga qaytmaydi.</p>
  <p>Tuxumga hech narsa qo'shmadik, hech narsa olmadik. Tarkibi o'sha. Faqat bir narsa o'zgardi: <b>shakli</b>. Bugungi dars shakl haqida.</p>`},
 {lbl:KI, h:"Yigirma harfdan yozilgan ip", html:`
  <p>Oqsil — uzun ip, unga yigirma xil munchoq — <b>aminokislota</b> tizilgan. Ba'zi munchoqlar suvni sevadi, ba'zilari qochadi, ba'zilari musbat, ba'zilari manfiy. Ip suvga tushishi bilan o'z-o'zidan buraladi: suvdan qochganlar ichkariga yashirinadi, zaryadlilar bir-birini topadi. Natijada har bir oqsil <b>o'ziga xos shaklga</b> kiradi. Shakli — uning kasbi: biri kislorod tashiydi, biri kesadi, biri tortadi.</p>
  <p>Issiqlik ipni silkitadi. Zaif bog'lar uziladi va tugun yechilib ketadi. Endi ochilib qolgan iplar bir-biriga chirmashib, to'r hosil qiladi va suvni ichiga qamaydi: tuxum qotdi. Bu — <b>denaturatsiya</b>. Kislota ham shunday qiladi: sutga limon tomizsangiz, ivib tvorog bo'ladi. Tajribada ipni qizdirib, qaysi nuqtadan keyin qaytmasligini toping.</p>`},
 {lbl:KI, h:"Soch, go'sht va isitma", html:`
  <p>Sochingiz — keratin oqsili. Undagi oltingugurtli «ko'prik»lar jingalaklikni belgilaydi. Sartarosh kimyoviy jingalak qilganda avval ko'priklarni uzadi, sochni o'raydi, keyin boshqa joydan qayta ulaydi. Tovuq go'shtini limon yoki qatiqqa qo'yish ham oqsilni yumshatadi.</p>
  <p>Shuning uchun <b>42 darajali isitma</b> xavfli: tana oqsillari o'z shaklini yo'qota boshlaydi. Jaziramada odam qizib ketib, chalg'isa yoki hushidan ketsa — bu issiq urishi. Soyaga oling, suv sepib shamol qiling, 103 chaqiring.</p>
  <p>Ovqatdagi oqsil ichakda munchoqlarga ajratiladi va tana ulardan <b>o'zinikini</b> yig'adi. Yigirmadan to'qqiztasini o'zimiz yasay olmaymiz. Go'sht, tuxum va sutda ular to'liq. Non bilan loviya yoki mosh birga yeyilsa, bir-birini to'ldiradi: moshxo'rda bejiz emas.</p>`},
 {lbl:CH, h:"Ikki narsa orasidan chiqqan sof sut", html:`
  <p>Tuxum bilan birga oqsilning yana bir mo'jizaviy idishi bor: sut. Unda kazein degan oqsil kalsiyni o'rab, erigan holda bolaga yetkazadi. Kalsiyning o'zi suvga solinsa, cho'kib qolardi. Qur'on sutning kelib chiqishiga e'tiborimizni tortadi:</p>
  ${AR("نُّسْقِيكُم مِّمَّا فِي بُطُونِهِ مِن بَيْنِ فَرْثٍ وَدَمٍ لَّبَنًا خَالِصًا سَائِغًا لِّلشَّارِبِينَ")}
  <p><b>Ma'nosi:</b> Sizlarni ularning qornidagi narsadan — hazm bo'layotgan ozuqa va qon orasidan (chiqqan), ichuvchilar uchun yoqimli, sof sut bilan sug'oramiz. <span class="src">— Nahl, 66</span></p>
  <p>Ozuqa ichakdan qonga o'tadi, qon yelinga keladi, bezlar esa undan kerakligini tanlab, qonning rangi ham, ichakning hidi ham yuqmagan oq sut tayyorlaydi. Tahlilchi sutdagi yuzlab moddani sanab beradi. U hali aynan shunday mukammal aralashmani noldan yasay olgani yo'q.</p>`},
 {lbl:D, h:"Ellik yillik jumboq", deep:true, html:`
  <p>Yuz munchoqli ip uchun 20¹⁰⁰ xil ketma-ketlik bo'lishi mumkin. Bu koinotdagi atomlar sonidan ham beqiyos katta. Ip o'zining bitta to'g'ri shaklini esa ko'pincha soniyaning ulushida topadi. Barcha holatni birma-bir sinasa, koinot yoshi ham yetmas edi. Buni <b>Levintal paradoksi</b> deyiladi.</p>
  <p>Ketma-ketlikka qarab shaklni oldindan aytish ellik yil davomida yechilmadi. 2020-yilda AlphaFold sun'iy aqli bu masalada katta sakrash qildi va 2024-yil kimyo Nobeli shunga berildi. U endi yangi dorilarni qidirishni tezlashtiryapti. Lekin AlphaFold oqsilni <b>o'ylab topmadi</b>, u million-million yildan beri ishlab turgan yozuvni o'qishni o'rgandi.</p>
  <p>Shakl xatosi kasallik ham keltiradi. Gemoglobindagi bitta munchoq almashsa, qon tanachasi o'roqqa o'xshab qoladi. Yuzlab munchoqdan atigi bittasi.</p>`},
 {lbl:X, h:"Nozik ishning egasi", html:`
  <p>Tuxum qotdi, chunki shakl buzildi. Hech narsa qo'shilmagan, hech narsa olinmagan edi. Inson ham ba'zan shunday: tarkibi joyida, faqat shakli buzilgan. Farqi shundaki, qalbning denaturatsiyasidan qaytsa bo'ladi.</p>
  <p>Ko'rinmas ipni soniyada to'g'ri buraydigan qonunni kim qo'ygan?</p>
  ${NM(31)}
  ${AR("أَلَا يَعْلَمُ مَنْ خَلَقَ وَهُوَ اللَّطِيفُ الْخَبِيرُ")}
  <p><b>Ma'nosi:</b> Yaratgan Zot bilmaydimi? U Latif va Xabirdir. <span class="src">— Mulk, 14</span></p>
  <p>Hozir, shu gapni o'qiyotganingizda, tanangizda milliardlab ip buralyapti. Birortasini ham siz burmayapsiz.</p>`}
 ],
 quiz:[
  {q:"Tuxum qaynaganda nima o'zgaradi?", o:["Tarkibi","Oqsillarning shakli","Og'irligi ikki baravar bo'ladi","Suvga aylanadi"], a:1},
  {q:"Oqsil ipidagi munchoqlar nima?", o:["Glyukoza","Aminokislotalar","Yog'lar","Vitaminlar"], a:1},
  {q:"Sutga limon tomizilsa nega iviydi?", o:["Soviydi","Kislota oqsil shaklini buzadi","Shakar chiqadi","Yog' eriydi"], a:1},
  {q:"Non va loviya birga yeyilishining foydasi nima?", o:["Rangi chiroyli","Aminokislotalari bir-birini to'ldiradi","Tezroq pishadi","Shirinroq"], a:1},
  {q:"«Hazm bo'layotgan ozuqa va qon orasidan sof sut» — qaysi oyat?", o:["Nahl, 66","Mulk, 14","A'rof, 26","Rum, 41"], a:0}],
 think:"Qaysi «issiqlik» — g'azab, charchoq, shoshqaloqlik — sizning shaklingizni buzadi? Qizishdan oldin qanday belgi beradi?"
};
E[31]={ sim:{after:1,id:'kFold'}, share:{quote:"Tuxumdan hech narsa olinmadi, faqat shakli buzildi. Shakl — hamma narsa.", ar:"أَلَا يَعْلَمُ مَنْ خَلَقَ وَهُوَ اللَّطِيفُ الْخَبِيرُ", mean:"«Yaratgan Zot bilmaydimi? U Latif va Xabirdir» — Mulk, 14"} };

// ================= 32-dars =================
L[32]={ title:"Plastmassa", parts:[
 {lbl:B1, h:"Fillarni qutqargan ixtiro", html:`
  <p>XIX asrda bilyard shari, taroq, tugma, pianino klavishi fil suyagidan yasalardi. Bilyard fabrikasi 1860-yillarda e'lon berdi: suyak o'rnini bosadigan narsa topgan odamga <b>o'n ming dollar</b>. Jon Xayt ismli bosmaxonachi paxta sellyulozasi va kofurdan selluloid yasadi. 1907-yilda esa Leo Bakeland butunlay sun'iy birinchi plastmassani — bakelitni oldi.</p>
  <p>Gazetalar yozdi: endi fil va toshbaqalar qirilmaydi! Rost edi. Plastmassa tabiatni <b>qutqarish uchun</b> kelgan edi. Yuz yil o'tib, uni okean tubidan ham, odam qonidan ham topmoqdamiz. Qayerda adashdik?</p>`},
 {lbl:KI, h:"Qisqichlar zanjiri", html:`
  <p>Kichik molekula — <b>monomer</b>, bitta qisqich. Minglab qisqich bir-biriga ulansa — <b>polimer</b>, uzun zanjir. Kraxmal, paxta, oqsil ham polimer. Plastmassa esa odam neftdan yig'gan polimer. Etilen gazi ulansa — polietilen: do'kondagi xaltacha.</p>
  <p>Zanjirlar bir-biriga bog'lanmagan bo'lsa, qizdirganda sirg'anib eriydi: qayta quysa bo'ladi. O'zaro ko'prik bilan bog'langan bo'lsa (rozetka, tova dastasi), erimaydi, faqat kuyadi. Tubidagi uchburchak ichidagi son turini bildiradi:</p>
  <ul><li><b>1 PET</b> — suv shishasi. <b>2 HDPE</b> — kanistr, shampun idishi. <b>5 PP</b> — ovqat idishi, issiqqa chidamli. Bular eng ko'p qayta ishlanadi.</li><li><b>3 PVX</b> — quvur, linoleum. <b>4 LDPE</b> — xaltacha. <b>6 PS</b> — penoplast, bir martalik stakan. <b>7</b> — boshqalar.</li></ul>
  <p>Zavodda ularni qanday ajratishadi? Suvga tashlab! Tajribada suyuqlik zichligini o'zgartirib, plastiklarni saralang.</p>`},
 {lbl:KI, h:"Uyda nimaga e'tibor berish kerak", html:`
  <ul><li><b>Yoqmang.</b> Ayniqsa PVX va izolyatsiyali sim: tutunida xlorid kislota va dioksinlar bor. O'choqqa plastik tashlash — qo'shningizning o'pkasiga tashlash.</li>
  <li><b>Qaynoq ovqatni</b> bir martalik penoplast va xaltachaga solmang. Mikroto'lqinda faqat belgisi bor idishni (ko'pincha 5 PP), yaxshisi shisha yoki sopolni ishlating.</li>
  <li>Suv shishasini oftobda, mashinada qoldirmang va oylab qayta ishlatmang.</li>
  <li>Xaltachani bolaning qo'liga o'yinchoq qilib bermang: bo'g'ilish xavfi.</li></ul>
  <p>Plastmassa yomon emas: shprits, qon idishi, yurak klapani, chaqaloq inkubatori shundan. Muammo — <b>besh daqiqa ishlatib, yuz yillab qoladigan</b> narsada. 1950-yildan 2015-yilgacha 8 milliard tonnadan ortiq plastik ishlab chiqarilgan, chiqindisining atigi 9 foizga yaqini qayta ishlangan. Mikroplastik odam organizmida ham topilgan, uning sog'liqqa ta'siri hali o'rganilmoqda.</p>`},
 {lbl:CH, h:"O'z qo'limiz bilan", html:`
  <p>Tabiatda chiqindi yo'q edi. Xazon — chuvalchangga ozuqa, suyak — tuproqqa o'g'it. Har polimerga uni yechadigan kalit berilgan. Biz esa kaliti yo'q zanjir yasadik va uni to'xtovsiz tashlayapmiz.</p>
  ${AR("ظَهَرَ الْفَسَادُ فِي الْبَرِّ وَالْبَحْرِ بِمَا كَسَبَتْ أَيْدِي النَّاسِ لِيُذِيقَهُم بَعْضَ الَّذِي عَمِلُوا لَعَلَّهُمْ يَرْجِعُونَ")}
  <p><b>Ma'nosi:</b> Odamlarning qo'llari qilgan ishlar tufayli quruqlik va dengizda buzilish yuzaga chiqdi. Bu — qilganlarining ba'zisini ularga tottirish uchun. Shoyad, qaytsalar. <span class="src">— Rum, 41</span></p>
  <p>Mufassirlar buzilishni qurg'oqchilik, barakaning ketishi, zulm deb sharhlagan. Oxirgi so'z umid beradi: maqsad — jazo emas, <b>qaytish</b>. Payg'ambarimiz (sollallohu alayhi vasallam) yo'ldan ozor beruvchi narsani olib tashlashni iymonning shoxobchalaridan deganlar (Muslim, 35). Ko'chadagi bitta xaltacha ham shu hadis ichida.</p>`},
 {lbl:D, h:"Teflon, neylon va yangi kalit", deep:true, html:`
  <p>1938-yilda Roy Plankett ballondagi gaz chiqmay qolganini ko'rdi va ballonni arralab ochdi. Ichida oq, sirpanchiq kukun bor edi: gaz o'z-o'zidan polimerga aylangan. Bu — teflon, tovangizdagi qoplama. Uni 260 darajadan oshirmang, bo'sh holda qizdirmang.</p>
  <p>2016-yilda yapon olimlari axlatxonada PET shishani «yeydigan» bakteriya topdi. Uning fermentini kuchaytirib, sanoatda sinab ko'rishyapti. Yechim topilyapti, lekin u bizning beparvoligimizdan sekinroq.</p>
  <p>«Biologik parchalanadigan» yozuviga ehtiyot bo'ling. Ba'zilari faqat 60 darajali maxsus zavodda parchalanadi, dalada esa oddiy plastikdek yotaveradi. Eng yaxshi chiqindi — chiqarilmagani: avval kamaytirish, keyin qayta ishlatish, oxirida qayta ishlash.</p>`},
 {lbl:X, h:"Mulk egasi boshqa", html:`
  <p>Fillarni qutqargan ixtiro dengizni bo'g'di. Aybdor molekula emas, me'yorni unutgan qo'l. Yer bizniki emas, bizga <b>topshirilgan</b>. Payg'ambarimiz (sollallohu alayhi vasallam) aytganlar:</p>
  ${AR("إِنَّ الدُّنْيَا حُلْوَةٌ خَضِرَةٌ وَإِنَّ اللَّهَ مُسْتَخْلِفُكُمْ فِيهَا فَيَنْظُرُ كَيْفَ تَعْمَلُونَ")}
  <p><b>Ma'nosi:</b> Dunyo shirin va yam-yashildir. Alloh sizlarni unda o'rinbosar qilib, qanday amal qilishingizga qaraydi. <span class="src">— Muslim, 2742</span></p>
  <p>Ijarachi uyni topshirgan kunidagidek qaytaradi. Uyning egasi esa:</p>
  ${NM(32)}
  ${AR("قُلِ اللَّهُمَّ مَالِكَ الْمُلْكِ")}
  <p><b>Ma'nosi:</b> Ayting: «Ey mulkning egasi Alloh!..» <span class="src">— Oli Imron, 26</span></p>
  <p>Bugun do'konga chiqsangiz, bitta mato xalta olib chiqing.</p>`}
 ],
 quiz:[
  {q:"Birinchi plastmassalar nima o'rniga izlangan edi?", o:["Temir","Fil suyagi","Shisha","Oltin"], a:1},
  {q:"Polimer nima?", o:["Bitta atom","Minglab kichik molekuladan ulangan zanjir","Tuz","Gaz"], a:1},
  {q:"Nega plastikni o'choqda yoqish mumkin emas?", o:["Yonmaydi","Zaharli gazlar chiqadi","Qimmat","Shovqin chiqadi"], a:1},
  {q:"Shu paytgacha plastik chiqindining taxminan necha foizi qayta ishlangan?", o:["9","40","60","90"], a:0},
  {q:"Rum surasidagi oyat buzilish sababini nima deydi?", o:["Odamlarning qo'llari qilgan ishlar","Yulduzlar","Hayvonlar","Shamol"], a:0}],
 think:"Bir kunda qo'lingizdan nechta bir martalik plastik o'tadi? Ertaga sanab, bittasidan voz keching."
};
E[32]={ sim:{after:1,id:'kPlast'}, share:{quote:"Besh daqiqa ishlatamiz, yuz yillab qoladi. Yer bizniki emas, topshirilgan.", ar:"ظَهَرَ الْفَسَادُ فِي الْبَرِّ وَالْبَحْرِ بِمَا كَسَبَتْ أَيْدِي النَّاسِ", mean:"«Odamlarning qo'llari qilgan ishlar tufayli quruqlik va dengizda buzilish yuzaga chiqdi» — Rum, 41"} };

// ================= 33-dars =================
L[33]={ title:"Hid va ta'm", parts:[
 {lbl:B1, h:"Ko'zgudagi hid", html:`
  <p>Yalpizni hidlang: salqin, tiniq. Endi karvi (ziraga o'xshash, qora nonga sepiladigan urug') hidini eslang: iliq, achchiqroq. Kimyogar ikkalasidan asosiy hid moddasini ajratib oldi va hayron qoldi: <b>bir xil modda</b>! Atomlari ham, bog'lari ham bir xil, nomi ham bitta — karvon.</p>
  <p>Faqat bitta farq: ular chap va o'ng qo'ldek bir-birining <b>ko'zgudagi aksi</b>. Burun esa chap bilan o'ngni ajratdi! Laboratoriyadagi oddiy asboblar farqlay olmaydigan narsani siz bir nafasda bildingiz.</p>`},
 {lbl:KI, h:"To'rt yuz qulf, cheksiz kalit", html:`
  <p>Hid — uchuvchan molekula. U burun tepasidagi tangadek joyga yetib boradi. U yerda 400 ga yaqin turli <b>retseptor</b> bor: har biri qulf, molekula — kalit. Lekin bitta kalit bir nechta qulfni har xil darajada ochadi. Miya qaysi qulflar ochilganini <b>birga</b> o'qiydi, xuddi pianinodagi akkorddek. Shuning uchun 400 qulf bilan juda ko'p, balki milliondan ham ortiq hidni ajratamiz. Buni ochgan Linda Bak va Richard Aksel 2004-yilda Nobel oldi.</p>
  <p>Atirgul hidida 300 dan ortiq modda bor, eng muhimi esa foizning mingdan biridan ham kam. Tajribada molekulani tanlab, qaysi «akkord» chalinishini ko'ring, keyin noma'lum hidni toping.</p>`},
 {lbl:KI, h:"Til nimani, burun nimani sezadi?", html:`
  <p>Tilda besh asosiy ta'm bor: <b>shirin, sho'r, nordon, achchiq</b> va <b>umami</b> (go'sht va pomidorning to'yimli ta'mi). Eski darsliklardagi «til xaritasi» xato: hamma ta'mni tilning hamma joyi sezadi. Qolgan hammasi — olmani nokdan, rayhonni kashnichdan farqlash — <b>burun ishi</b>. Tumov bo'lganda ovqat bemaza bo'lib qolishi shundan. Burningizni qisib, olma va piyozni yeb ko'ring.</p>
  <p>Qalampirning achchig'i esa ta'm ham, hid ham emas, <b>og'riq</b>! Undagi kapsaitsin issiqlik sezuvchi qulfni ochadi va miya «kuyyapman» deb o'ylaydi. Mentol sovuq qulfini ochadi: og'iz sovimagan, lekin salqin. Kapsaitsin yog'da eriydi, shuning uchun suv emas, <b>sut yoki qatiq</b> iching.</p>
  <p>Achchiq ta'm himoya: ko'p zahar achchiq. Achchiq bodom va o'rik danagini ko'p yemang, ayniqsa bolalarga bermang: unda sianid ajratadigan modda bor. Hid birdan yo'qolsa va qaytmasa, shifokorga ko'rining.</p>`},
 {lbl:CH, h:"Bitta suv, turli ta'm", html:`
  <p>Bir bog'. Bir tuproq, bir ariq, bir Quyosh. Yonma-yon o'rik, olcha, uzum va qalampir. Biri shirin, biri nordon, biri kuydiradi. Kimyogar aytadi: har urug'da boshqa fermentlar yozilgan. To'g'ri. Lekin meva urug'ini tarqatish uchun qandning o'zi yetardi. Shunday ko'p ta'm va ularni his qiladigan til kimga kerak edi?</p>
  ${AR("يُسْقَىٰ بِمَاءٍ وَاحِدٍ وَنُفَضِّلُ بَعْضَهَا عَلَىٰ بَعْضٍ فِي الْأُكُلِ ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَعْقِلُونَ")}
  <p><b>Ma'nosi:</b> (Ular) bitta suv bilan sug'oriladi. Ta'mda esa ba'zisini ba'zisidan afzal qilamiz. Albatta, bunda aql yuritadigan qavm uchun belgilar bor. <span class="src">— Ra'd, 4</span></p>
  <p>Ozuqa bemaza kukun bo'lsa ham yashardik. Mehmonga suv bilan non ham yetadi, lekin mezbon ustiga gulob sepsa, bu endi ehtiyoj emas — <b>ikrom</b>.</p>`},
 {lbl:D, h:"Hid va xotira", deep:true, html:`
  <p>Hid signali miyaga boshqa sezgilardan farqli, to'g'ri yo'l bilan boradi: xotira va his markazlari yonidan o'tadi. Shuning uchun bir lahzalik hid sizni bolalikdagi buvingiz hovlisiga olib qaytadi.</p>
  <p>Burun juda sezgir: gazga qo'shiladigan merkaptanni milliarddan bir ulushda ham bilamiz. Yomg'irdan keyingi yoqimli hid — <b>geosmin</b>, uni tuproq bakteriyalari chiqaradi va odam uni trilliondan bir necha ulushda sezadi.</p>
  <p>Ibn Sino gulobni haydash va uni tibbiyotda ishlatishda nom qozongan. Haydashda bug' atirgul moyini o'zi bilan olib chiqadi. Bir kilogramm atirgul moyi uchun uch-to'rt tonna gulbarg ketadi. Ko'zgudagi molekulalar dorida ham muhim: talidomidning bir shakli tinchlantirgan, ikkinchisi homilaga og'ir zarar qilgan. Shundan keyin dorilar qat'iyroq tekshiriladigan bo'ldi.</p>`},
 {lbl:X, h:"Ikrom egasi", html:`
  <p>Ko'zgudagi ikki molekula, to'rt yuz qulf, bitta suvdan ming ta'm. Beshinchi bo'lim ko'mirdan boshlanib, atirgulda tugadi: hammasi o'sha bitta atom, uglerod.</p>
  <p>Payg'ambarimiz (sollallohu alayhi vasallam) yaxshi suhbatdoshni <b>mushk egasiga</b> o'xshatganlar: undan yo atir sotib olasiz yo xushbo'y hidini tuyasiz. Yomon suhbatdosh esa temirchi damiga o'xshaydi (Buxoriy, 2101). Hid ham, xulq ham indamay yuqadi.</p>
  <p>Bizni faqat boqmay, ikrom ham qilgan Zotning ismi:</p>
  ${NM(33)}
  ${AR("تَبَارَكَ اسْمُ رَبِّكَ ذِي الْجَلَالِ وَالْإِكْرَامِ")}
  <p><b>Ma'nosi:</b> Ulug'lik va ikrom egasi bo'lgan Robbingning ismi barakotlidir. <span class="src">— Rahmon, 78</span></p>
  <p>Bugun bir mevani yeyishdan oldin hidlang. Shoshmang. Sizga ikrom qilinyapti.</p>`}
 ],
 quiz:[
  {q:"Yalpiz va karvi hididagi karvon molekulalari qanday farq qiladi?", o:["Atomlari boshqa","Bir-birining ko'zgudagi aksi","Rangi boshqa","Og'irligi boshqa"], a:1},
  {q:"Miya hidni qanday taniydi?", o:["Bitta qulf — bitta hid","Ochilgan retseptorlar birikmasidan","Rangidan","Haroratidan"], a:1},
  {q:"Qalampir achchig'i aslida nima?", o:["Ta'm","Issiqlik-og'riq signali","Hid","Allergiya"], a:1},
  {q:"Qalampir kuydirsa nima yordam beradi?", o:["Suv","Sut yoki qatiq","Qaynoq choy","Gazli suv"], a:1},
  {q:"«Bitta suv bilan sug'oriladi, ta'mda esa ba'zisini afzal qilamiz» — qaysi oyat?", o:["Ra'd, 4","Rum, 41","Rahmon, 78","Luqmon, 20"], a:0}],
 think:"Atrofingizdagi kim «mushk egasi»? Siz-chi, oilangizga qaysi hidni olib kirasiz?"
};
E[33]={ sim:{after:1,id:'kSmell'}, share:{quote:"Ozuqa bemaza bo'lsa ham yashardik. Ta'm — ehtiyoj emas, ikrom.", ar:"تَبَارَكَ اسْمُ رَبِّكَ ذِي الْجَلَالِ وَالْإِكْرَامِ", mean:"«Ulug'lik va ikrom egasi bo'lgan Robbingning ismi barakotlidir» — Rahmon, 78"} };

Object.assign(KIM.KEY,{
 26:"Olmos ham, grafit ham sof uglerod: moddaning xossasini atomlarning qanday bog'langani belgilaydi.",
 27:"Neft — turli uzunlikdagi uglerod zanjirlari; qisqasi oson uchadi, uzuni qiyin qaynaydi. Gaz hidi — ogohlantirish.",
 28:"Bitta spirt molekulasi antiseptik ham, zahar ham; ichish uchun xavfsiz miqdori yo'q, metanol esa ko'r qiladi.",
 29:"Sovunning bir uchi yog'ni, bir uchi suvni tutadi va kirni o'rab olib ketadi. Oqartirgichni kislota bilan aralashtirmang.",
 30:"Kraxmal ham, paxta ham glyukozadan; ulanish tartibi birini ozuqa, birini libos qiladi.",
 31:"Oqsilning vazifasi shaklida; issiqlik va kislota shaklni buzsa, u ishlamay qoladi.",
 32:"Plastmassa — tabiatda deyarli kaliti yo'q uzun zanjir; yoqmang, kamaytiring, qayta ishlating.",
 33:"Hidni bitta retseptor emas, ularning birikmasi — «akkordi» bildiradi; ta'mning ko'pi aslida hid."
});
KIM.SECSUM[4]="Beshinchi bo'lim bitta atomning sarguzashti bo'ldi. Uglerod olmosda ham, ko'mirda ham yashadi. Qadimgi dengiz nurini neft qilib saqladi. Spirtda bizdan yo'l tanlashni so'radi. Sovunda yarashtirdi, kraxmalda boqdi, paxtada kiyintirdi. Oqsilda shaklning qadrini, plastmassada mas'uliyatni, atirgulda ikromni o'rgatdi. Yagona, Zohir va Botin, Hodiy, G'affor, Muqit, Latif, mulk va ikrom egasi: sakkiz dars, sakkiz ism, bitta atom. Oxirgi bo'limda kimyoni uyga, dalaga va dorixonaga olib boramiz va kitobni Yaratuvchiga olib boradigan yo'l bilan yopamiz.";

Object.assign(KIM.PLUS,{
 26:{qiyos:`<p>Bir xil yigirmata odam: qator bo'lib qo'l ushlashsa — zanjir, har tomondan quchoqlashsa — devor. Odamlar o'sha, kuchi boshqa. Harflar ham shunday: «ona» va «ano» bir xil harflardan.</p><p><b>Qiyos qayerda tugaydi:</b> odamlar joyini o'zi almashtira oladi. Grafitni olmosga aylantirish uchun esa 50 ming atmosferadan ortiq bosim va 1300 darajadan yuqori issiqlik kerak.</p>`,
  masala:[
   {q:"12 g uglerod yonsa, 44 g CO₂ chiqadi. 0,6 g olmos yonsa-chi?", a:"0,6 × 44 ÷ 12 = 2,2 g."},
   {q:"Yog'ochdagi C-14 dastlabkining chorak qismiga tushgan. Yoshi qancha (yarim yemirilish 5730 yil)?", a:"Ikki marta yarmi: 2 × 5730 = 11 460 yil."},
   {q:"70 kg odamda 18 foiz uglerod bor. Necha kg?", a:"70 × 0,18 = 12,6 kg."}]},
 27:{qiyos:`<p>Kalta iplar to'dasidan bittasini tortsangiz, osongina chiqadi. Uzun iplar chigalidan esa chiqarib bo'lmaydi. Benzin — kalta iplar, bitum — uzunlari. Minora esa ko'p qavatli bino: yengil mehmonlar tepaga chiqib ketadi.</p><p><b>Qiyos qayerda tugaydi:</b> binoda mehmon qavatini tanlaydi. Minorada qavatni faqat qaynash harorati belgilaydi.</p>`,
  masala:[
   {q:"CH₄ + 2O₂ → CO₂ + 2H₂O. 16 g metan uchun necha gramm kislorod kerak?", a:"2 mol O₂ = 64 g."},
   {q:"Mashina 100 km ga 8 litr sarflaydi. 350 km ga-chi?", a:"8 × 3,5 = 28 litr."},
   {q:"1 litr benzin yonsa, taxminan 2,3 kg CO₂ chiqadi. 28 litrdan qancha?", a:"28 × 2,3 ≈ 64 kg."}]},
 28:{qiyos:`<p>Pichoq oshpazda ovqat, jarrohda shifo, yo'lto'sarda qotillik. Pichoqning o'zi o'zgarmaydi. 70 foizli spirt esa eshikni taqillatib kirgan mehmonga o'xshaydi, 95 foizlisi — eshikni sindirib, o'zi ostonada qolib ketgan odamga.</p><p><b>Qiyos qayerda tugaydi:</b> pichoqdan foydalanib, uni qo'yib qo'yasiz. Ichilgan spirt esa qo'lning egasini ham boshqara boshlaydi.</p>`,
  masala:[
   {q:"96 foizli spirtdan 100 ml bor. 72 foizli qilish uchun hajmini nechaga yetkazish kerak?", a:"96 × 100 ÷ 72 ≈ 133 ml gacha suv qo'shiladi."},
   {q:"180 g glyukozadan 92 g spirt chiqadi. Qolgan 88 g nima?", a:"Karbonat angidrid: 2 × 44 = 88 g. Massa saqlanadi."},
   {q:"Tana soatiga taxminan 0,15 promilleni parchalaydi. 1,2 promille qachon tugaydi?", a:"1,2 ÷ 0,15 = 8 soat. Qahva buni tezlashtirmaydi."}]},
 29:{qiyos:`<p>Sovun — ikki tilni biladigan tarjimon: bir tomoni bilan suvga, bir tomoni bilan yog'ga gapiradi. Tarjimon chiqib ketsa, suhbat ham tugaydi.</p><p><b>Qiyos qayerda tugaydi:</b> tarjimon suhbatdan keyin qoladi. Sovun esa kir bilan birga oqib ketadi: xizmatining evazini kutmaydi.</p>`,
  masala:[
   {q:"Bir mitsellada 60 ta sovun molekulasi bor. 6 × 10²⁰ molekula nechta mitsella hosil qiladi?", a:"6 × 10²⁰ ÷ 60 = 10¹⁹."},
   {q:"Bakteriya har 20 daqiqada ikkilanadi. 100 tasi 2 soatda nechta bo'ladi?", a:"6 marta ikkilanadi: 100 × 64 = 6400."},
   {q:"Qo'l yuvish 99 foiz mikrobni ketkazdi. 200 000 tadan nechta qoladi?", a:"200 000 × 0,01 = 2000."}]},
 30:{qiyos:`<p>Stullarni bir xil tomonga qaratib ustma-ust qo'ysangiz, minora qiyshayib buraladi. Bittasini to'g'ri, bittasini teskari qo'ysangiz, tekis turadi. Kraxmal va sellyuloza farqi shu. Kalit ham xuddi shunday: tishi teskari bo'lsa, qulf ochilmaydi.</p><p><b>Qiyos qayerda tugaydi:</b> stulni istagancha ag'darish mumkin. Glyukozaning qaysi tomoni bilan ulanishini esa o'simlikdagi maxsus ferment belgilaydi.</p>`,
  masala:[
   {q:"0,5 l ichimlikda 100 ml ga 10,6 g shakar bor. Jami qancha? Bir choy qoshiq 4 g bo'lsa, necha qoshiq?", a:"53 g, ya'ni 13 qoshiqdan ko'proq."},
   {q:"1 g uglevod 4 kkal beradi. 25 g shakar necha kkal?", a:"100 kkal."},
   {q:"5 kg paxtaning 90 foizi sellyuloza. Necha kg?", a:"4,5 kg."}]},
 31:{qiyos:`<p>Qog'ozdan turna yasang. Turna — shakl, qog'oz — ip. Ho'llab g'ijimlasangiz, qog'oz qoladi, turna yo'qoladi. Kalitni qizdirib bukib qo'ysangiz ham, temir o'sha, lekin qulfni ochmaydi.</p><p><b>Qiyos qayerda tugaydi:</b> turnani odam qo'li buklaydi. Oqsil esa o'zidagi yozuvga ko'ra, soniyada o'zi buklanadi.</p>`,
  masala:[
   {q:"3 ta aminokislotadan, 20 xilidan foydalanib, nechta zanjir tuzish mumkin?", a:"20 × 20 × 20 = 8000."},
   {q:"Katta odamga 1 kg vazniga 0,8 g oqsil tavsiya qilinadi. 75 kg odamga-chi?", a:"60 g."},
   {q:"Bitta tuxumda 6,5 g oqsil bor. 60 g uchun faqat tuxum yeyilsa, nechta kerak?", a:"60 ÷ 6,5 ≈ 9 ta. Shuning uchun oqsilni turli taomdan olish oson."}]},
 32:{qiyos:`<p>Skrepkalarni ulab zanjir qiling: bittasi — monomer, zanjir — polimer. Aralash makaronni qizdirsangiz, sirg'anadi (xaltacha), pishloq bilan yopishtirib qo'ysangiz, ajralmaydi (rozetka).</p><p><b>Qiyos qayerda tugaydi:</b> skrepkani bir daqiqada yechasiz. Tabiatda esa bu zanjirni yechadigan qo'l deyarli yo'q.</p>`,
  masala:[
   {q:"Etilenning moli 28 g. 10 000 ta etilendan ulangan zanjirning moli qancha?", a:"280 000 g."},
   {q:"Bir oila kuniga 4 ta xaltacha ishlatadi. Bir yilda nechta?", a:"4 × 365 = 1460 ta."},
   {q:"PP zichligi 0,90, PET 1,38 g/ml. Suvga tashlasa qaysi biri cho'kadi?", a:"PET: zichligi suvnikidan (1,00) katta."}]},
 33:{qiyos:`<p>Pianinoda 88 klavish, lekin kuylar cheksiz. Hid ham bitta nota emas, akkord. Chap qo'lqopni o'ng qo'lga kiyib bo'lmagani kabi, ko'zgudagi molekula ham boshqa qulfga tushadi.</p><p><b>Qiyos qayerda tugaydi:</b> kuyni eshitmasak ham u yangrayveradi. Hid esa faqat sezuvchi bo'lganda hid: havoda molekula bor, «xushbo'ylik» esa qalbda.</p>`,
  masala:[
   {q:"10 ta retseptor faqat ochiq yoki yopiq bo'lsa, nechta turli birikma bo'ladi?", a:"2¹⁰ = 1024."},
   {q:"1 kg moy uchun 3,5 tonna gulbarg kerak. 20 g moyga-chi?", a:"3500 × 0,02 = 70 kg."},
   {q:"Hid milliarddan bir ulushda seziladi. 50 000 litr havoda necha litr gaz yetadi?", a:"50 000 ÷ 10⁹ = 0,00005 litr, ya'ni 0,05 millilitr."}]}
});
Object.assign(BIB,{
  tennant:"S. Tennant, «On the Nature of the Diamond», Philosophical Transactions, 1797.",
  grafen:"Nobel mukofoti (fizika), grafen: A. Geim va K. Novoselov, 2010.",
  birm:"Birmingem universiteti, Qur'on qo'lyozmasining radiouglerod tahlili, 2015.",
  clayden:"J. Clayden, N. Greeves, S. Warren, «Organic Chemistry» (Organik kimyo).",
  speight:"J. G. Speight, «The Chemistry and Technology of Petroleum» (Neft kimyosi).",
  whoAlc:"JSST, alkogol bo'yicha bayonot, 2023-yil yanvar; IARC, 1-guruh kanserogenlar ro'yxati.",
  cdcHand:"CDC, qo'l yuvish va antiseptiklar bo'yicha tavsiyalar.",
  semmel:"I. Semmelweis, tug'ruq isitmasi haqidagi asar, 1861.",
  whoSugar:"JSST, «Guideline: Sugars intake for adults and children», 2015.",
  lehn:"D. Nelson, M. Cox, «Lehninger Principles of Biochemistry» (Biokimyo asoslari).",
  alphafold:"J. Jumper va boshqalar, AlphaFold, Nature, 2021; kimyo Nobeli, 2024.",
  geyer:"R. Geyer va boshqalar, «Production, use, and fate of all plastics ever made», Science Advances, 2017.",
  ideonella:"S. Yoshida va boshqalar, PET ni parchalovchi bakteriya, Science, 2016.",
  buck:"L. Buck va R. Axel, hid retseptorlari, Cell, 1991; Nobel mukofoti, 2004."
});
KIM.BIBKEYS.push('tennant','grafen','birm','clayden','speight','whoAlc','cdcHand','semmel','whoSugar','lehn','alphafold','geyer','ideonella','buck');
Object.assign(KIM.SOURCES,{
 26:[["quran","Yosin, 80; Zumar, 4"],["tennant"],["grafen"],["birm"],["clayden"]],
 27:[["quran","Luqmon, 20; Hadid, 3"],["speight"],["clayden"]],
 28:[["quran","Baqara, 219; Moida, 90–91; Furqon, 31"],["hadisuz","Abu Dovud 3681"],["whoAlc"],["cdcHand"]],
 29:[["quran","Hujurot, 10"],["bukhari","528-hadis"],["semmel"],["cdcHand"],["lehn"]],
 30:[["quran","A'rof, 26; Niso, 85"],["whoSugar"],["lehn"]],
 31:[["quran","Nahl, 66; Mulk, 14"],["lehn"],["alphafold"]],
 32:[["quran","Rum, 41; Oli Imron, 26"],["muslim","35- va 2742-hadislar"],["geyer"],["ideonella"]],
 33:[["quran","Ra'd, 4; Rahmon, 78"],["bukhari","2101-hadis"],["buck"],["clayden"]]
});
KIM.GLOSS.push(
 ["Aminokislota","Oqsil ipining munchog'i; asosiylari yigirma xil. (Kimyo, 31)"],
 ["Denaturatsiya","Oqsil shaklining issiqlik yoki kislotadan buzilishi. (Kimyo, 31)"],
 ["Glyukoza","Kraxmal va sellyuloza quriladigan oddiy qand. (Kimyo, 30)"],
 ["Grafen","Bir atom qalinligidagi uglerod varag'i. (Kimyo, 26)"],
 ["Is gazi (CO)","Yoqilg'i chala yonganda chiqadigan hidsiz zaharli gaz. (Kimyo, 27)"],
 ["Metanol","Metil spirti; ko'r qiladigan va o'ldiradigan zahar. (Kimyo, 28)"],
 ["Mitsella","Yog' tomchisini o'ragan sovun molekulalari shari. (Kimyo, 29)"],
 ["Organik kimyo","Uglerod birikmalari haqidagi kimyo. (Kimyo, 26)"],
 ["Polimer","Minglab kichik bo'lakdan ulangan uzun zanjirli molekula. (Kimyo, 32)"],
 ["Retseptor","Molekulani tanib, signal beradigan oqsil «qulf». (Kimyo, 33)"],
 ["Sellyuloza","O'simlik devori moddasi; paxta va qog'oz asosi. (Kimyo, 30)"],
 ["Uglevodorod","Faqat uglerod va vodoroddan iborat modda. (Kimyo, 27)"]
);
})();
