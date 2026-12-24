// Geografiya kitobi — III bo'lim: Suv (15–21-darslar)
(function(){
const B1="Boshlanishi", KI="Geografiya", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=GEO.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const AS=(n,t)=>`<a href="#astro/dars-${n}">${t}</a>`, KM=(n,t)=>`<a href="#kimyo/dars-${n}">${t}</a>`, GG=(n,t)=>`<a href="#geo/dars-${n}">${t}</a>`;
const L=GEO.LESSONS, E=GEO.EXTRAS;
Object.assign(GEO.NAMES,{
  15:["الْوَاسِعُ","Al-Vosi'","Ilmi va rahmati cheksiz keng"],
  16:["الشَّكُورُ","Ash-Shakur","Oz amalga ko'p ajr beruvchi"],
  17:["الْقَدِيرُ","Al-Qodir","Har narsaga qudrati yetuvchi"],
  18:["الْعَفُوُّ","Al-Afuvv","Gunohni izi bilan o'chirib yuboruvchi"],
  19:["الْحَفِيظُ","Al-Hafiz","Asrovchi, hech narsani yo'qotmaydigan"],
  20:["الْكَافِي","Al-Kofi","Bandasiga yetarli bo'luvchi"],
  21:["التَّوَّابُ","At-Tavvob","Tavbani qayta-qayta qabul qiluvchi"]
});
for(let n=15;n<=21;n++) GEO.SECTIONS[2].l.find(x=>x[0]===n)[2]=GEO.NAMES[n][1];

// ================= 15-dars =================
L[15]={ title:"Okean", parts:[
 {lbl:B1, h:"Arqon tugab qoldi", html:`
  <p>1875-yil mart. Tinch okeanda <b>«Chellenjer»</b> kemasi to'xtadi. Matroslar og'ir yuk bog'langan arqonni suvga tashladi. Bir soat o'tdi, arqon hamon ketyapti. Sakkiz kilometrdan oshganda tegdi. Ishonishmadi, qayta o'lchashdi: yana shu.</p>
  <p>Ular bilmagan holda Yerning eng chuqur joyi, <b>Mariana cho'kmasi</b> yaqiniga tushgan edi. Bugun aniqrog'ini bilamiz: qariyb <b>11 kilometr</b>. Chomolungmani o'sha yerga qo'ysangiz, cho'qqisi ustida yana ikki kilometr suv qoladi.</p>
  <p>«Chellenjer» uch yarim yil suzib, to'rt mingdan ortiq yangi jonzot topdi. Okean haqidagi fan shu kemada tug'ilgan.</p>`},
 {lbl:KI, h:"Bitta suv, besh ism", html:`
  <p>Yerning <b>71 foizi</b> suv. Tinch, Atlantika, Hind, Janubiy, Shimoliy Muz okeani deymiz, aslida hammasi tutash: <b>bitta</b> suv. Tinch okeanning o'zi barcha quruqlikdan katta.</p>
  <p>O'rtacha chuqurligi 3,7 kilometr. Ko'p tuyuladimi? Yerni basketbol to'piga kichraytirsangiz, okean — to'p yuzidagi yupqa <b>nam</b>. Bor suv shu.</p>
  <p>Har litrida 35 gramm tuz bor. Daryo toshdan oz-oz tuz olib keladi, suv bug'lanib ketadi, tuz esa qoladi (${KM(17,"tuzlar darsi")}). Dengiz suvini ichgan odam battar chanqaydi: buyrak tuzni haydash uchun ichilganidan ham ko'p suv sarflaydi.</p>`},
 {lbl:KI, h:"Uch qavatli zulmat", html:`
  <p>Pastga tushamiz. Avval <b>qizil</b> rang yo'qoladi, keyin sariq, eng oxirida ko'k qoladi. 200 metrdan keyin o'simlik yashay olmaydi. 1000 metrdan pastda — mutlaq zulmat va +2–4 daraja sovuq.</p>
  <p>Har 10 metrda ustingizga yana bitta <b>atmosfera</b> yuklanadi. Cho'kma tubida bosim mingdan ortiq: tirnog'ingizdek joyda <b>bir tonna</b>. 1960-yil Jak Pikar va Don Uolsh «Triyest» qurilmasida o'sha tubga tushdi. Oynadan qarab, tirik jonzot ko'rishdi.</p>
  <p>U yerdagilar o'z chirog'ini o'zi yoqadi: tanasi nur sochadi. Tajribada siz ham tushib ko'ring.</p>`},
 {lbl:CH, h:"Qo'lini chiqarsa, ko'rolmaydi", html:`
  ${AR("أَوْ كَظُلُمَاتٍ فِي بَحْرٍ لُّجِّيٍّ يَغْشَاهُ مَوْجٌ مِّن فَوْقِهِ مَوْجٌ مِّن فَوْقِهِ سَحَابٌ ۚ ظُلُمَاتٌ بَعْضُهَا فَوْقَ بَعْضٍ إِذَا أَخْرَجَ يَدَهُ لَمْ يَكَدْ يَرَاهَا")}
  <p><b>Ma'nosi:</b> Yoki chuqur dengizdagi zulmatlar kabidir: uni to'lqin qoplagan, ustidan yana to'lqin, uning ustidan bulut. Ustma-ust zulmatlar. Qo'lini chiqarsa, uni deyarli ko'ra olmaydi. <span class="src">— Nur, 40</span></p>
  <p>Sahroda yashagan birinchi tinglovchilar uchun bu qanday tasvir! Ba'zilar «to'lqin ustida to'lqin»ni okean ichidagi yashirin to'lqinlar deb tushuntiradi. Bunday to'lqinlar rostdan bor. Lekin mufassirlar buni oddiy ketma-ket to'lqin deb tushungan, oyat esa okeanshunoslik darsi emas, <b>masal</b>: iymonsiz amalning holati haqida.</p>
  <p>Masal shuning uchun kuchli: zulmat bitta emas, <b>qavat-qavat</b>. Oyatning davomi esa chirog'i qayerdan kelishini aytadi.</p>`},
 {lbl:D, h:"Oydan ham kam o'rganilgan", deep:true, html:`
  <p>Oy va Mars yuzasi boshdan oyoq suratga olingan. Okean tubining esa 2026-yil bahoriga kelib atigi <b>28,7 foizi</b> aniq xaritalangan. Sababi oddiy: radio va nur suvdan o'tmaydi, faqat <b>tovush</b> o'tadi. Kema signal yuboradi va aks-sadosini kutadi.</p>
  <p>Okean — Yerning ulkan isitish qozoni. Biz qo'shgan ortiqcha issiqlikning <b>to'qson foizini</b> u yutgan. Karbonat angidridning ham qariyb choragini. Buning narxi bor: suv nordonlashadi, chig'anoqlarga qiyin bo'ladi (${KM(16,"pH darsi")}).</p>
  <p>Nafasingizning taxminan yarmini ko'zga ko'rinmas dengiz o'simliklari — <b>fitoplankton</b> ishlab chiqqan. Umringizda okeanni ko'rmagan bo'lsangiz ham, har kuni undan nafas olasiz.</p>
  <p>Okean tubida chiroqsiz tirikchilik ham bor: 1977-yilda qaynoq buloqlar atrofida quyoshga emas, <b>oltingugurtga</b> tayangan butun bir jamoa topildi.</p>`},
 {lbl:X, h:"Siyoh yetmaydi", html:`
  <p>Yer yuzidagi hamma okean 1,3 milliard kub kilometr suv. Shuncha siyohni tasavvur qiling. Yana yettitasini qo'shing.</p>
  ${AR("وَلَوْ أَنَّمَا فِي الْأَرْضِ مِن شَجَرَةٍ أَقْلَامٌ وَالْبَحْرُ يَمُدُّهُ مِن بَعْدِهِ سَبْعَةُ أَبْحُرٍ مَّا نَفِدَتْ كَلِمَاتُ اللَّهِ")}
  <p><b>Ma'nosi:</b> Agar yerdagi barcha daraxtlar qalam bo'lsa, dengizga (siyoh qilib) yana yetti dengiz qo'shilsa ham, Allohning kalimalari tugamas edi. <span class="src">— Luqmon, 27</span></p>
  ${NM(15)}
  <p>«Chellenjer» arqoni tubga tegdi. Bu dengizning esa <b>tubi yo'q</b>. Bugun bir qadah suv ichsangiz, uning bir vaqtlar okean bo'lganini eslang.</p>`}
 ],
 quiz:[
  {q:"Okeanning eng chuqur joyi taxminan necha kilometr?", o:["1","4","11","100"], a:2},
  {q:"Suvda birinchi qaysi rang yo'qoladi?", o:["Ko'k","Qizil","Yashil","Binafsha"], a:1},
  {q:"Suvda har 10 metrda bosim qancha oshadi?", o:["Oshmaydi","Bir atmosferaga","Yuz atmosferaga","Kamayadi"], a:1},
  {q:"Okean tubini nima bilan xaritalaydilar?", o:["Radio","Tovush aks-sadosi","Lazer ko'rsatkich","Magnit"], a:1},
  {q:"Nur 40 dagi dengiz zulmati nima uchun keltirilgan?", o:["Baliq ovlash uchun","Iymonsiz amal holatiga masal","Ob-havo haqida","Kema yasash uchun"], a:1}],
 think:"Hayotingizdagi qaysi savolning tubiga hali «arqoningiz» yetmagan?"
};
E[15]={ sim:{after:2,id:'gOcean'}, share:{quote:"Okeanni ko'rmagan bo'lsangiz ham, har kuni undan nafas olasiz.", ar:"مَّا نَفِدَتْ كَلِمَاتُ اللَّهِ", mean:"«Allohning kalimalari tugamas edi» — Luqmon, 27"} };

// ================= 16-dars =================
L[16]={ title:"Okean ichidagi daryolar", parts:[
 {lbl:B1, h:"O'rdakchalar safari", html:`
  <p>1992-yil yanvar. Tinch okeanda bo'ron kemadan bir konteynerni ag'dardi va suvga <b>28 mingdan ortiq</b> rezina o'yinchoq sochildi: sariq o'rdakcha, yashil qurbaqa, ko'k toshbaqa.</p>
  <p>O'n oydan keyin ular Alyaska sohiliga chiqa boshladi. Keyin boshqa qirg'oqlarga. Okeanshunos <b>Kertis Ebbesmeyer</b> sohil aholisidan har topilgan o'rdakchani yozib yuborishni so'radi. Bolalar o'yinchog'i olimlarning eng yaxshi asbobiga aylandi: ular ko'rinmas <b>daryolarni</b> chizib berdi.</p>`},
 {lbl:KI, h:"Uch turtki", html:`
  <p>Okean suvini uch narsa yurgizadi: <b>shamol</b> yuzasini suradi, <b>Yer aylanishi</b> yo'lini buradi, <b>qirg'oq</b> qaytaradi. Natijada har okeanda ulkan girdob paydo bo'ladi: shimolda soat miliga mos, janubda teskari.</p>
  <p><b>Golfstrim</b> — eng mashhuri. U dunyodagi barcha daryolardan bir necha o'n marta ko'p iliq suv oqizadi. Shu tufayli Norvegiya portlari qishda muzlamaydi, ayni kenglikdagi Labrador esa muz ostida. Farg'ona vodiysi okeandan uzoq, bizga bu isitkich yetib kelmaydi.</p>
  <p>1769-yilda <b>Benjamin Franklin</b> savol berdi: nega Amerikaga ketayotgan pochta kemasi kechikadi? Javobni olim emas, kit ovlovchi qarindoshi aytdi: «Ular oqimga qarshi suzyapti. Aytsak, quloq solishmaydi». Franklin xaritasini chizdirdi. Tajribada siz ham o'rdakcha tashlang.</p>`},
 {lbl:KI, h:"Ming yillik aylanish", html:`
  <p>Yuzadagi daryodan tashqari <b>chuqurdagisi</b> ham bor. Shimolda suv soviydi, muzlaganda tuzi qoladi, og'irlashib tubga cho'kadi. Keyin tub bo'ylab sudralib, boshqa okeanda yuzaga chiqadi. Bir aylanishi taxminan <b>ming yil</b>.</p>
  <p>Peru sohilida sovuq suv tubdan ozuqa olib chiqadi va dengiz baliqqa to'ladi. Ba'zi yillari shamol susayadi, iliq suv yopib qo'yadi: <b>El-Ninyo</b>. Baliq ketadi, bir qit'ada sel, boshqasida qurg'oqchilik. Bitta oqim adashsa, butun dunyo dasturxoni seziladi.</p>
  <p class="note"><b>Sohilda dam olsangiz:</b> qirg'oqdan ochiq dengizga otilib ketadigan tor oqim (<b>qaytarma oqim</b>) eng ko'p odam cho'ktiradi. Tortib ketsa, qirg'oqqa qarab kuch sarflamang. Qirg'oq <b>bo'ylab</b> yon tomonga suzing, oqimdan chiqqach qayting. Charchasangiz, chalqancha yotib qo'l ko'taring.</p>`},
 {lbl:CH, h:"Shamolni to'xtatsa", html:`
  ${AR("وَمِنْ آيَاتِهِ الْجَوَارِ فِي الْبَحْرِ كَالْأَعْلَامِ ۝ إِن يَشَأْ يُسْكِنِ الرِّيحَ فَيَظْلَلْنَ رَوَاكِدَ عَلَىٰ ظَهْرِهِ")}
  <p><b>Ma'nosi:</b> Dengizda tog'lardek suzuvchi kemalar ham Uning belgilaridandir. Agar xohlasa, shamolni to'xtatadi, shunda ular dengiz ustida qimirlamay qoladi. <span class="src">— Sho'ro, 32–33</span></p>
  <p>Yelkanli kema davrida shamolsiz kenglikda haftalab qolib ketishgan. Ichimlik suv tugagan. Shunda odam bilgan: men yelkanni ochaman, <b>yurgizish</b> esa mening qo'limda emas.</p>
  <p>Bugun dizel bor. Lekin shamol to'xtasa, oqim ham sustlashadi, yomg'ir ham siljiydi. Biz hali ham o'sha shamolga bog'liqmiz, faqat <b>sezmaymiz</b>.</p>`},
 {lbl:D, h:"Shishadagi xat", deep:true, html:`
  <p>Girdoblar o'rtasida suv deyarli to'xtab turadi va suzgan narsa yig'iladi. Tinch okeanda <b>plastik chiqindi</b> maydoni shunday paydo bo'lgan. U orol emas, ustida yurib bo'lmaydi: ko'pi mayda bo'lakchalar, uzoqdan ko'rinmaydi. Shuning uchun yig'ish ham qiyin. Eng oson joyi — <b>daryoga tushmasidan oldin</b>.</p>
  <p>Bugun okeanda to'rt mingga yaqin <b>Argo</b> robot-suzgichi yuribdi. Har o'n kunda ikki kilometr chuqurga sho'ng'iydi, chiqib, harorat va tuzni yo'ldoshga yuboradi (${AS(35,"yo'ldosh va GPS")}). Olimlar xavotirda: eriyotgan muzning chuchuk suvi Atlantikadagi cho'kishni <b>sekinlashtirishi</b> mumkin. Qachon va qancha, bu haqda bahs davom etyapti.</p>
  <p>Hind okeanida esa bu ilm ancha qadimgi: arab, hind va malay darg'alari shamol va oqimni yoddan bilgan. <b>Ahmad ibn Mojid</b> XV asrda Hind okeani mavsumiy shamollari haqida kitob yozgan: musson qaysi kuni burilishini bilgan savdogar bir yilda borib-kelardi.</p>`},
 {lbl:X, h:"Sabr va shukr", html:`
  <p>O'sha oyatning davomi g'alati tugaydi. Kema, shamol, dengiz haqida gapirib turib, birdan odam haqida aytadi:</p>
  ${AR("إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّكُلِّ صَبَّارٍ شَكُورٍ")}
  <p><b>Ma'nosi:</b> Albatta, bunda har bir juda sabrli va juda shukr qiluvchi uchun belgilar bor. <span class="src">— Sho'ro, 33</span></p>
  ${NM(16)}
  <p>Shamol yo'q kunda <b>sabr</b>, shamol esgan kunda <b>shukr</b>. Dengizchi ikkisini ham bilishi kerak. Odamning ham boshqa ob-havosi yo'q. Biz shukr qilsak, U ham oz amalimizni ko'paytirib qaytaradi.</p>`}
 ],
 quiz:[
  {q:"1992-yilgi rezina o'rdakchalar nimaga yordam berdi?", o:["Baliq tutishga","Okean oqimlarini bilishga","Kema yasashga","Hech nimaga"], a:1},
  {q:"Norvegiya portlari nega qishda muzlamaydi?", o:["Vulqon isitadi","Iliq oqim yetib keladi","Tuz sepishadi","U yer janubda"], a:1},
  {q:"Qaytarma oqim sizni ochiq dengizga tortsa?", o:["Qirg'oqqa qarab kuch bilan suzaman","Qirg'oq bo'ylab yonga suzaman","Sho'ng'iyman","Qichqirmayman"], a:1},
  {q:"Chuqur okean suvining bir aylanishi qancha?", o:["Bir hafta","Bir yil","Taxminan ming yil","Million yil"], a:2},
  {q:"Sho'ro 33 da belgilar kim uchun deyiladi?", o:["Boylar uchun","Sabrli va shukr qiluvchi uchun","Dengizchilar uchun","Shohlar uchun"], a:1}],
 think:"Hozir hayotingizda shamol esyaptimi yoki to'xtaganmi? Ikkisidan qaysi biri kerak: shukrmi, sabrmi?"
};
E[16]={ sim:{after:1,id:'gDuck'}, share:{quote:"Shamol yo'q kunda sabr, shamol esgan kunda shukr.", ar:"إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّكُلِّ صَبَّارٍ شَكُورٍ", mean:"«Bunda har bir juda sabrli va shukr qiluvchi uchun belgilar bor» — Sho'ro, 33"} };

// ================= 17-dars =================
L[17]={ title:"Ikki dengiz chegarasi", parts:[
 {lbl:B1, h:"Chuchuk dengiz", html:`
  <p>1500-yil. Ispan dengizchisi <b>Pinson</b> ochiq okeanda ketyapti. Quruqlik ko'rinmaydi. Kimdir chelakda suv olib, tatib ko'rdi va hayron qoldi: <b>chuchuk!</b> Dengizchilar bochkalarini to'ldirib oldi va bu joyni «Chuchuk dengiz» deb atadi.</p>
  <p>Ular Amazonkaning og'ziga kelib qolishgan edi. Bu daryo shuncha suv quyadiki, uning yengil chuchuk suvi sho'r okean ustida <b>yuz kilometrdan uzoqqa</b> yoyilib boradi.</p>`},
 {lbl:KI, h:"Qiyshiq chegara", html:`
  <p>Chuchuk suv yengil, sho'r suv og'ir. Uchrashganda devor bo'lib turmaydi: sho'ri <b>ostiga</b> kiradi, chuchugi ustiga chiqadi. O'rtada sho'rlik keskin o'zgaradigan yupqa qatlam bor: <b>galoklin</b>.</p>
  <p>Gibraltarda yanada qizig'i: bitta bo'g'ozda ikki daryo <b>qarama-qarshi</b> oqadi. Ustidan Atlantika suvi kiradi (sho'rligi 36), ostidan O'rta yer dengizining sho'rroq suvi chiqadi (38). Chiqqan suv Atlantika ichida bir kilometrcha chuqurda qatlam bo'lib, uzoqqacha tanilib boradi.</p>
  <p>Tajribada to'siqni oling va ikki suvning uchrashuvini tomosha qiling.</p>`},
 {lbl:KI, h:"Aralashadimi yoki yo'qmi?", html:`
  <p>Internetda mashhur video bor: ikki rang suv yonma-yon, tagida «bu ikki dengiz <b>hech qachon aralashmaydi</b>» deb yozilgan. Halol javob: <b>aralashadi</b>, faqat sekin. To'lqin, shamol va qalqish har kuni aralashtiradi. Gibraltarda ham olimlar aynan shu aralashishni o'lchaydi.</p>
  <p>Alyaskadagi o'sha videoda esa bir tomon muzlik loyi bilan <b>xira</b>, ikkinchisi tiniq. Bir necha soatda chegara siljib, yo'qoladi.</p>
  <p>Yana bir gap: «Kusto shu chegarani ko'rib, musulmon bo'lgan». Buni uning <b>jamg'armasi rad etgan</b>, o'zi ham katolik marosimi bilan dafn qilingan. Iymonga yolg'on dalil kerak emas. Bola buni internetdan bilib qolsa, yolg'onga emas, <b>oyatga</b> shubha qiladi.</p>`},
 {lbl:CH, h:"To'siq", html:`
  ${AR("وَهُوَ الَّذِي مَرَجَ الْبَحْرَيْنِ هَٰذَا عَذْبٌ فُرَاتٌ وَهَٰذَا مِلْحٌ أُجَاجٌ وَجَعَلَ بَيْنَهُمَا بَرْزَخًا وَحِجْرًا مَّحْجُورًا")}
  <p><b>Ma'nosi:</b> U ikki dengizni qo'yib yuborgan Zotdir: bunisi chuchuk, totli, unisi sho'r, achchiq. Ikkisining orasida to'siq va man etilgan chegara qildi. <span class="src">— Furqon, 53</span></p>
  <p>Oyat nimani nazarda tutgan? <b>Ibn Kasir</b> bunday tushuntiradi: chuchuk suv — daryo, buloq va quduqlar; sho'ri — dengizlar; to'siq — oradagi <b>quruqlik</b>. Boshqalar to'siqni Allohning qudrati degan. Zamonaviy o'quvchi esa daryo og'zidagi qatlamni eslaydi.</p>
  <p>Hammasida bitta hayrat bor: dunyo suvining 97 foizi sho'r, lekin u bizning buloqni <b>bosib ketmaydi</b>. Bug'langanda tuzini tashlab chiqadi, tog'ga chuchuk bo'lib yog'adi. Har kuni.</p>`},
 {lbl:D, h:"Chegarada hayot qaynaydi", deep:true, html:`
  <p>Daryo og'zi — <b>estuariy</b> — Yerning eng serhosil joylaridan. Daryo ozuqa olib keladi, dengiz jonzot. Baliqlarning ko'pi bolaligini shu yerda o'tkazadi. Losos chuchuk suvda tug'iladi, dengizda ulg'ayadi, qaytib kelib tuxum qo'yadi. Tanasining tuz nasosi shu chegarada <b>teskarisiga</b> aylanadi.</p>
  <p>Qora dengizda chegara <b>yotiq</b>: ustida daryolar suvi, 150 metrdan pastda og'ir sho'r suv. Aralashish juda sust, shuning uchun pastga kislorod yetmaydi. U yerda baliq yo'q, lekin ikki ming yillik yog'och kemalar <b>chirimay</b> turibdi.</p>
  <p>Daryo suvi kamaysa, sho'r suv <b>ichkariga</b> kiradi: Misr va Bangladesh dehqonlari buni ekinida ko'radi. To'siqni ushlab turgan narsalardan biri — oqib turgan daryo. Bizning Amudaryo esa dengizga yetmay qolgan (${GG(21,"Orol darsi")}).</p>`},
 {lbl:X, h:"Bosib o'tmaydilar", html:`
  ${AR("مَرَجَ الْبَحْرَيْنِ يَلْتَقِيَانِ ۝ بَيْنَهُمَا بَرْزَخٌ لَّا يَبْغِيَانِ")}
  <p><b>Ma'nosi:</b> Ikki dengizni uchrashadigan qilib qo'yib yubordi. Oralarida to'siq bor, haddidan oshmaydilar. <span class="src">— Rahmon, 19–20</span></p>
  <p>«Yabg'iyan» so'zi <b>zulm qilib, birovning haddiga o'tish</b> ma'nosidan. Uchrashadi, lekin bosib ketmaydi. Ota-bola, er-xotin, ikki qo'shni uchun bundan yaxshi ta'rif bormi?</p>
  ${NM(17)}
  <p>Bugun kim bilan uchrashsangiz, ikkita narsani birga olib boring: ochiqlik va <b>chegara</b>.</p>`}
 ],
 quiz:[
  {q:"Chuchuk va sho'r suv uchrashganda nima bo'ladi?", o:["Devor bo'lib turadi","Sho'ri ostiga kiradi, chuchugi ustiga chiqadi","Qaynaydi","Muzlaydi"], a:1},
  {q:"«Ikki dengiz hech qachon aralashmaydi» degan gap?", o:["To'g'ri","Noto'g'ri: aralashadi, lekin sekin","Faqat qishda to'g'ri","Faqat Alyaskada"], a:1},
  {q:"Ibn Kasir to'siqni qanday tushuntirgan?", o:["Oradagi quruqlik","Muz devor","Ip","Baliqlar"], a:0},
  {q:"Qora dengiz tubida kemalar nega chirimaydi?", o:["Sovuqdan muzlagan","Kislorod yetib bormaydi","Oltin bilan qoplangan","Baliq qo'riqlaydi"], a:1},
  {q:"«Yabg'iyan» so'zi qaysi ma'noni beradi?", o:["Uxlash","Haddidan oshib, birovning haqqiga o'tish","Kuylash","Qurish"], a:1}],
 think:"Qaysi munosabatingizda chegara yo'qolib ketgan yoki aksincha, devor bo'lib qolgan?"
};
E[17]={ sim:{after:1,id:'gSalt'}, share:{quote:"Iymonga yolg'on dalil kerak emas.", ar:"بَيْنَهُمَا بَرْزَخٌ لَّا يَبْغِيَانِ", mean:"«Oralarida to'siq bor, haddidan oshmaydilar» — Rahmon, 20"} };

// ================= 18-dars =================
L[18]={ title:"Daryoning umri", parts:[
 {lbl:B1, h:"Shaharni yutgan daryo", html:`
  <p>Amudaryoni arablar <b>Jayhun</b> degan, xalq esa «telba daryo». U ikki qirg'og'i orasida tentirab, bir kechada bog'ni, bir haftada mahallani olib ketardi. Xorazmda buning alohida nomi bor: <b>degish</b>.</p>
  <p>1930-yillarda daryo Qoraqalpog'istonning o'sha paytdagi poytaxti <b>To'rtko'lga</b> yaqinlashdi. Ko'chalar birin-ketin suvga quladi. Poytaxt 1939-yil Nukusga ko'chirildi. Uch yildan keyin daryo eski shaharning o'zini ham olib ketdi.</p>`},
 {lbl:KI, h:"Yoshlik, kamolot, keksalik", html:`
  <p><b>Tepada</b> daryo yosh: tor, tik, sho'x. Tosh dumalatib, tubini o'yadi. Chotqol va Pskom shunday.</p>
  <p><b>O'rtada</b> kengayadi, irmoqlarni qo'shib oladi va <b>buralib</b> oqa boshlaydi.</p>
  <p><b>Quyida</b> keksa: tekis, sokin, loyqa. Olib kelgan yukini tashlaydi va qirq bo'lakka bo'linib, <b>delta</b> yasaydi. Misr, Bangladesh, Xorazm — shu yukning ustida.</p>
  <p>Daryo umri davomida bittagina ish qiladi: tog'ni <b>vodiyga</b> aylantirib tarqatadi. Bizning non — tog'ning kukuni.</p>`},
 {lbl:KI, h:"Nega daryo to'g'ri oqmaydi?", html:`
  <p>Ozgina burilish bo'lsa bas. <b>Tashqi</b> qirg'oqda suv tez, uni yemiradi. <b>Ichkisida</b> sekin, qum tashlaydi. Burilish tobora kattalashadi va halqaga aylanadi. Bir kuni toshqin halqaning bo'ynini kesib o'tadi, eskisi esa <b>taqa shaklidagi ko'l</b> bo'lib qoladi. Tajribada buni bir daqiqada ko'rasiz.</p>
  <p>Shuning uchun uyni burilishning tashqi labiga qurmang.</p>
  <p class="note"><b>Har yoz takrorlanadi:</b> kanalda cho'milish eng xavflisi: beton qirg'oq silliq, chiqib bo'lmaydi, oqim esa ko'rinishidan tez. Tog' daryosi 8–12 daraja: sovuqdan nafas qisiladi. Suv <b>tizzadan</b> oshsa, tez daryoni kechmang.</p>
  <p class="note"><b>Birov cho'kayotgan bo'lsa,</b> suvga sakramang, u sizni ham tortadi. Arqon, tayoq, shox uzating yoki bo'sh yopiq idish (baklashka) tashlang, <b>112</b> ga qo'ng'iroq qiling. Bolani suv bo'yida bir daqiqa ham yolg'iz qoldirmang: cho'kish <b>jim</b> bo'ladi.</p>`},
 {lbl:CH, h:"Eshik oldidagi daryo", html:`
  <p>Payg'ambarimiz ﷺ sahobalardan so'radilar:</p>
  ${AR("أَرَأَيْتُمْ لَوْ أَنَّ نَهَرًا بِبَابِ أَحَدِكُمْ، يَغْتَسِلُ فِيهِ كُلَّ يَوْمٍ خَمْسًا، مَا تَقُولُ ذَلِكَ يُبْقِي مِنْ دَرَنِهِ")}
  <p><b>Ma'nosi:</b> Ayting-chi, birortangizning eshigi oldida daryo bo'lsa va u har kuni unda besh marta cho'milsa, kiridan biror narsa qoladimi? <span class="src">— Buxoriy, 528</span></p>
  <p>«Hech narsa qolmaydi», deyishdi. «Besh vaqt namoz ham shunday, Alloh u bilan xatolarni <b>o'chiradi</b>», dedilar.</p>
  <p>Endi daryo ilmi bilan o'qing. U <b>bir marta</b> kuchli yuvgani uchun tozalamaydi, <b>oqib turgani</b> uchun tozalaydi. Hovuz ham suv, lekin turib qolsa, o'zi iflos bo'ladi.</p>`},
 {lbl:D, h:"Daryo kimniki?", deep:true, html:`
  <p>Bitta daryo — bitta tana. Barcha suvi yig'iladigan yer <b>havza</b> deyiladi. Amudaryo Tojikiston va Afg'onistondan, Sirdaryo Qirg'izistondan boshlanadi. Yuqoridagi qishda <b>chiroq</b> uchun suv qo'yib yubormoqchi, quyidagi uni yozda <b>dala</b> uchun so'raydi. Yechim — kelishuv, chunki daryo pasport bilan yurmaydi.</p>
  <p>To'g'on tok va suv zaxirasi beradi. Lekin loy to'g'onda qolib ketadi: Nil deltasi Asvondan keyin <b>yemirilyapti</b>. Baliqning yo'li ham to'siladi.</p>
  <p>Toshqin har doim dushman emasdi. Nil har yozda toshib, dalaga yangi tuproq separdi, misrliklar yilni shunga qarab hisoblagan (${AS(7,"taqvim darsi")}). Yevropada endi ba'zi daryolarni <b>qaytadan</b> burama qilishyapti: to'g'rilangan daryo tezroq toshadi.</p>
  <p><b>Al-Farg'oniy</b> Qohirada Nil suvini o'lchaydigan <b>miqyos</b>ni 861-yilda ta'mirlab, qayta qurgan. U hamon turibdi. Soliq shu ustundagi belgiga qarab olinardi: suv oz bo'lsa, soliq ham oz.</p>`},
 {lbl:X, h:"Bo'ysundirilgan", html:`
  ${AR("وَسَخَّرَ لَكُمُ الْأَنْهَارَ")}
  <p><b>Ma'nosi:</b> Va sizlarga daryolarni bo'ysundirib berdi. <span class="src">— Ibrohim, 32</span></p>
  <p>Shaharni yutadigan kuch ariqqa kirib, pomidoringizni sug'oradi. Bu bizning kuchimiz emas, bizga <b>berilgan izn</b>.</p>
  ${NM(18)}
  <p>«Afv» so'zining asli — shamol qumdagi <b>izni o'chirishi</b>. Daryo ham qirg'oqdagi izni o'chiradi. Bugungi besh vaqtning birida suvga qarab turib, shuni eslang: eshigingiz oldidan <b>daryo</b> oqyapti.</p>`}
 ],
 quiz:[
  {q:"«Degish» nima?", o:["Baliq turi","Daryoning qirg'oqni yemirib, o'zanini siljitishi","Qayiq","Shamol"], a:1},
  {q:"Daryo burilishida qaysi qirg'oq yemiriladi?", o:["Ichkisi","Tashqisi","Ikkisi teng","Hech qaysi"], a:1},
  {q:"Birov cho'kayotgan bo'lsa, birinchi nima qilasiz?", o:["Darrov sakrayman","Arqon yoki tayoq uzataman, 112 ga qo'ng'iroq qilaman","Videoga olaman","Ketaman"], a:1},
  {q:"Hadisda besh vaqt namoz nimaga o'xshatilgan?", o:["Tog'ga","Eshik oldidagi daryoda besh marta cho'milishga","Bozorga","Yulduzga"], a:1},
  {q:"Nildagi «miqyos»ni kim qayta qurgan?", o:["Ibn Sino","Ahmad al-Farg'oniy","Ulug'bek","Franklin"], a:1}],
 think:"Hayotingizda nima «oqib» turibdi, nima esa hovuzdek turib qolgan?"
};
E[18]={ sim:{after:2,id:'gRiver'}, share:{quote:"Daryo kuchli yuvgani uchun emas, oqib turgani uchun tozalaydi.", ar:"وَسَخَّرَ لَكُمُ الْأَنْهَارَ", mean:"«Sizlarga daryolarni bo'ysundirib berdi» — Ibrohim, 32"} };

// ================= 19-dars =================
L[19]={ title:"Muzliklar", parts:[
 {lbl:B1, h:"Muzdan chiqqan odam", html:`
  <p>1991-yil sentabr. Alp tog'ida ikki sayyoh eriyotgan muzdan chiqib turgan odam jasadini ko'rdi. Adashgan alpinist bo'lsa kerak, deb politsiya chaqirishdi.</p>
  <p>Yonida <b>mis bolta</b> bor edi. Olimlar yoshini o'lchadi: <b>5300 yil</b>. Ehromlardan ham qadimgi odam. Terisi, kiyimi, poyabzaliga tiqilgan o't, hatto oxirgi ovqati saqlangan: tog' echkisi go'shti va bug'doy. Unga <b>Etsi</b> deb nom berishdi.</p>
  <p>Muz uni ming yillab ushlab turgan edi. Uni bizga bergan narsa esa — muzning erishi.</p>`},
 {lbl:KI, h:"Oqadigan tosh", html:`
  <p>Tepada qor yozda ham erib tugamaydi. Yil ustiga yil to'planadi, pastkisi ezilib, havosi chiqadi va <b>ko'kish muzga</b> aylanadi. Qalinligi 30–50 metrdan oshsa, ajoyib narsa bo'ladi: qattiq muz o'z og'irligidan <b>oqa</b> boshlaydi. Kuniga bir necha santimetr.</p>
  <p>Muzlik — hisob daftari. Tepada kirim: qor. Pastda chiqim: erish. Kirim ko'p bo'lsa, tili pastga cho'ziladi. Chiqim ko'p bo'lsa, qisqaradi. Tajribada shu hisobni boshqarasiz.</p>
  <p>Yo'lida u toshni qirib, orqasidan uyum qoldiradi: <b>morena</b>. Tog'da U shaklidagi keng vodiyni ko'rsangiz, bir vaqtlar u yerda muz oqqan. V shaklidagisini daryo o'ygan.</p>`},
 {lbl:KI, h:"Bizning muz sandig'imiz", html:`
  <p>Dunyodagi chuchuk suvning <b>uchdan ikki qismidan ko'prog'i</b> muzda: asosan Antarktida va Grenlandiyada. Bizning sandiq esa Pomir va Tyanshanda. Tojikistondagi <b>Fedchenko</b> muzligi 77 kilometr: qutblardan tashqaridagi eng uzunlaridan.</p>
  <p>Tog' muzi qor yoqqanda yig'ib, <b>eng issiq oyda</b> beradi. G'o'za chanqagan iyul-avgustda daryo qurimaydi. Suv yo'q yilda muzlik ayniqsa asqotadi.</p>
  <p>Sandiq esa kamayyapti. O'ttiz yilda Markaziy Osiyo muzliklari maydoni taxminan <b>chorakka</b> qisqargan. Pskom boshidagi bizning <b>Paxtakor</b> muzligi ham.</p>
  <p class="note"><b>Tog'da ehtiyot bo'ling:</b> muz orqasida yig'ilgan ko'l birdan yorilishi mumkin. 1998-yil iyulda <b>Shohimardonda</b> kechasi shunday sel kelib, yuzdan ortiq odam halok bo'lgan. Soy bo'yida, past joyda tunamang. Yuqoridan gumburlash eshitilsa yoki soy birdan <b>loyqalansa yo kamaysa</b>, darhol yon bag'irga chiqing.</p>`},
 {lbl:CH, h:"Siz saqlovchi emassiz", html:`
  ${AR("فَأَنزَلْنَا مِنَ السَّمَاءِ مَاءً فَأَسْقَيْنَاكُمُوهُ وَمَا أَنتُمْ لَهُ بِخَازِنِينَ")}
  <p><b>Ma'nosi:</b> Osmondan suv tushirib, u bilan sizlarni sug'ordik. Siz uni saqlab turuvchi emassiz. <span class="src">— Hijr, 22</span></p>
  <p>Suvni osmondan tushirish bir ne'mat, uni kerakli paytgacha <b>saqlash</b> esa ikkinchisi. Qishda yoqqan qor o'sha kuni oqib ketsa, yozda ichadigan suvimiz bo'lmasdi. Oyat aynan ikkinchisini eslatadi: ombor ham sizniki emas.</p>
  <p>Biz suv ombori quramiz. Lekin eng katta to'g'onlarimiz ham tog'dagi muz va qor oldida kichkina. Bu yerda ilm qiladigan ish: sandiqni <b>o'lchash</b> va erishini oldindan aytish.</p>`},
 {lbl:D, h:"Muzdagi arxiv", deep:true, html:`
  <p>Antarktidadan uch kilometrli muz ustuni olingan. Har qatlami bir yil. Ichida <b>havo pufakchasi</b>: qadimgi nafasning o'zi. Bu daftar 800 ming yilni qoplaydi va bir gapni aytadi: karbonat angidrid hozirgidek ko'p bo'lmagan.</p>
  <p>O'tgan muzlik davri cho'qqisida, 20 ming yil avval, Kanada va Skandinaviya ustida <b>uch kilometr</b> muz yotgan, dengiz esa 120 metr past bo'lgan. Bering bo'g'ozi quruqlik edi. Muz davrlarining maromini Yer orbitasining sekin tebranishi boshqaradi (${AS(3,"fasllar darsi")}).</p>
  <p>Hamma muz erisa, dengiz 65–70 metr ko'tariladi. Bu asrda emas, ming yillarda. Lekin <b>bir metri</b> ham yuz millionlab odamning uyi.</p>
  <p>Suzib yurgan muz erisa, dengiz ko'tarilmaydi: qadahdagi muzdek. Ko'taradigani <b>quruqlikdagi</b> muz. Tojikistonda dehqonlar qishda buloqdan sun'iy muz minorasi yasashadi va bahorda shundan sug'orishadi. Kichik sandiq.</p>`},
 {lbl:X, h:"Ketkazishga ham qodirmiz", html:`
  ${AR("وَأَنزَلْنَا مِنَ السَّمَاءِ مَاءً بِقَدَرٍ فَأَسْكَنَّاهُ فِي الْأَرْضِ ۖ وَإِنَّا عَلَىٰ ذَهَابٍ بِهِ لَقَادِرُونَ")}
  <p><b>Ma'nosi:</b> Osmondan o'lchov bilan suv tushirib, uni yerda joylashtirdik. Albatta, Biz uni ketkazishga ham qodirmiz. <span class="src">— Mu'minun, 18</span></p>
  <p>Chekinayotgan muzlikni ko'rgan odam oyatning oxirini ichida his qiladi.</p>
  ${NM(19)}
  <p>Sabab esa bizga yuklangan: isrof qilmaslik, yoqilg'ini kamaytirish, daraxt ekish. Bugun jo'mrakni yopayotganda, undagi suv <b>bobongiz yoshligida yoqqan qor</b> bo'lishi mumkinligini o'ylang.</p>`}
 ],
 quiz:[
  {q:"Muzlik nega harakatlanadi?", o:["Shamol suradi","O'z og'irligidan sekin oqadi","Odamlar itaradi","Harakatlanmaydi"], a:1},
  {q:"Muzlik yozda nega juda muhim?", o:["Chana uchish uchun","Suv eng kerak paytda erib, daryoni to'ldiradi","Chiroyli","Havoni isitadi"], a:1},
  {q:"Soy birdan loyqalansa yoki kamaysa nima qilasiz?", o:["Suv olib kelaman","Darhol yon bag'irga chiqaman","Chodir tikaman","Kutaman"], a:1},
  {q:"Suzib yurgan muz erisa, dengiz ko'tariladimi?", o:["Ha, ko'p","Deyarli yo'q; quruqlikdagi muz ko'taradi","Ikki barobar","Pasayadi"], a:1},
  {q:"Hijr 22 da suv haqida odamga nima deyilgan?", o:["Siz uni saqlovchi emassiz","Uni soting","U tugamaydi","U sho'r"], a:0}],
 think:"Issiq kuningiz uchun «muzlik» yig'yapsizmi: ilm, odat, yaxshilik?"
};
E[19]={ sim:{after:1,id:'gIce'}, share:{quote:"Suvni tushirish bir ne'mat, kerakli paytgacha saqlash ikkinchisi.", ar:"وَمَا أَنتُمْ لَهُ بِخَازِنِينَ", mean:"«Siz uni saqlab turuvchi emassiz» — Hijr, 22"} };

// ================= 20-dars =================
L[20]={ title:"Yer osti suvi va buloq", parts:[
 {lbl:B1, h:"Yetti marta yugurgan ona", html:`
  <p>Quruq vodiy. Meshdagi suv tugadi, go'dak chanqab yig'layapti. <b>Hojar</b> onamiz Safo tepasiga chiqib qaradi: hech kim. Marvaga yugurdi: hech kim. Yetti marta. Va bolasining yonida suv chiqdi.</p>
  <p>U qo'li bilan atrofini to'sib, meshini to'ldira boshladi. Payg'ambarimiz ﷺ shu joyni eslab dedilar:</p>
  ${AR("يَرْحَمُ اللَّهُ أُمَّ إِسْمَاعِيلَ، لَوْ تَرَكَتْ زَمْزَمَ ... لَكَانَتْ عَيْنًا مَعِينًا")}
  <p><b>Ma'nosi:</b> Alloh Ismoilning onasiga rahm qilsin. Agar Zamzamni o'z holiga qo'yganida, oqar buloq bo'lardi. <span class="src">— Buxoriy, 2368</span></p>
  <p>Shu suv atrofida shahar tug'ildi. Millionlab odam bugun ham o'sha onaning yo'lidan <b>yuradi</b>.</p>`},
 {lbl:KI, h:"Yer ostida ko'l yo'q", html:`
  <p>Ko'pchilik yer ostida ko'l yoki daryo bor deb o'ylaydi. G'orlardan tashqarida deyarli unday emas. Suv qum va shag'al donalari <b>orasida</b> turadi, namlangan gubkadagidek. Bunday qatlam — <b>suvli qatlam</b>.</p>
  <p>Tagida <b>loy</b> bor, u o'tkazmaydi. Suv sathi yer yuzasi bilan kesishgan joyda suv o'zi chiqadi: <b>buloq</b>. Ikki loy orasida bosimda tursa, teshilganda otilib chiqadi: <b>artezian</b>.</p>
  <p>U juda sekin yuradi: yiliga bir necha metr. Buloqdan ichgan suvingiz o'n yil, ba'zan <b>ming yil</b> oldingi yomg'ir. Qum uni yo'lda tozalaydi.</p>`},
 {lbl:KI, h:"Umumiy qozon", html:`
  <p>Qudug'ingizdan suv tortsangiz, atrofida suv sathi <b>voronkadek</b> pasayadi. Kuchli nasos qo'shnining sayoz qudug'ini quritadi, pastdagi buloqni o'chiradi. Ko'rinmagani uchun hech kim aybini bilmaydi. Tajribada buni ko'ring.</p>
  <p>Ota-bobolarimiz ajoyib yechim topgan: <b>koriz</b>. Tog' etagidan sathga yetguncha gorizontal yo'l qazilgan, suv <b>o'zi</b> oqib chiqadi. U yer berganidan ortig'ini ololmaydi. Nurota va Navoiyda izlari bor. Cho'l yo'llarida esa <b>sardoba</b>: gumbazli hovuz, qor-yomg'ir suvini salqin saqlagan.</p>
  <p class="note"><b>Quduq xavfsizligi:</b> eski quduqqa <b>hech qachon</b> tekshirmasdan tushmang: tubida og'ir, hidsiz gaz (CO₂) yig'iladi va bir nafasda hushdan ketkazadi. Qutqarishga tushgan ikkinchi odam ham halok bo'ladi. <b>112</b> ga qo'ng'iroq qiling. Quduq hojatxonadan kamida <b>30 metr</b> uzoqda va undan yuqorida bo'lsin. Suvini laboratoriyada tekshirting: nitrat va mishyak qaynatishdan <b>ketmaydi</b>. Quduq og'zini yoping.</p>`},
 {lbl:CH, h:"Suvingiz yerga singib ketsa", html:`
  ${AR("قُلْ أَرَأَيْتُمْ إِنْ أَصْبَحَ مَاؤُكُمْ غَوْرًا فَمَن يَأْتِيكُم بِمَاءٍ مَّعِينٍ")}
  <p><b>Ma'nosi:</b> Ayting: «Xabar bering-chi, agar suvingiz yerga singib ketsa, sizga oqar suvni kim keltira oladi?» <span class="src">— Mulk, 30</span></p>
  <p>E'tibor bering: hadisdagi «<b>ma'in</b>» so'zi shu oyatda ham bor. Yuzada oqib turgan, qo'l yetadigan suv.</p>
  <p>Zamzam haqida halol gap. Uning suvi vodiydagi yomg'ir bilan to'yinadi, qudug'i 30 metrcha, geologlar sathini kuzatadi. «Zamzamning molekulasi chiroyli kristall yasaydi» kabi internet da'volari esa <b>ilmiy tasdiqlanmagan</b>. Zamzamning qadri kristallda emas. Uning qadri — bir onaning <b>tavakkul bilan yugurganida</b>.</p>`},
 {lbl:D, h:"Cho'kayotgan shaharlar", deep:true, html:`
  <p>Yer ostidagi suv — bankdagi pul. Yomg'ir solgan foizini ishlatsangiz, abadiy yetadi. Omonatning o'zini yesangiz, tugaydi. Hindistonning ko'p joyida sath har yili pasaymoqda.</p>
  <p>Suv so'rib olinsa, loy <b>eziladi</b> va yer cho'kadi. Mexiko shahrining ba'zi joylari yiliga qirq-ellik santimetr botyapti. Jakarta ham. Ezilgan qatlam keyin suv bersangiz ham to'liq <b>ko'tarilmaydi</b>.</p>
  <p>Sahroyi Kabir ostida ulkan <b>qazilma suv</b> bor: u yer yam-yashil bo'lgan zamonda yig'ilgan. Yangilanmaydi. Neftdek: bir marta.</p>
  <p>Yaxshi xabar ham bor. Toshqin suvini maxsus hovuzga yo'naltirib, yerga <b>singdirish</b> mumkin. Tomdagi yomg'irni yig'ish, tomchilatib sug'orish sathni qaytaradi.</p>
  <p>Payg'ambarimiz ﷺ <b>Ruma</b> qudug'i uchun jannat va'da qilganlar va Usmon roziyallohu anhu uni hammaga ochib berganlar (Buxoriy, 2778). Suv chiqarish — bandasi uxlasa ham <b>oqib turadigan</b> savob.</p>`},
 {lbl:X, h:"Toshdan chiqqan suv", html:`
  ${AR("وَإِنَّ مِنَ الْحِجَارَةِ لَمَا يَتَفَجَّرُ مِنْهُ الْأَنْهَارُ ۚ وَإِنَّ مِنْهَا لَمَا يَشَّقَّقُ فَيَخْرُجُ مِنْهُ الْمَاءُ")}
  <p><b>Ma'nosi:</b> Toshlar borki, ulardan daryolar otilib chiqadi. Ular ichida yorilib, suv chiqadigani ham bor. <span class="src">— Baqara, 74</span></p>
  <p>Oyat bu gapni qotgan <b>qalb</b> haqida aytadi: tosh ham yorilib suv beradi-ku!</p>
  ${NM(20)}
  <p>Hojar ona suvni o'zi topmadi. Lekin <b>yugurdi</b>. Suv u yugurgan joydan emas, bolasining yonidan chiqdi. Harakat bizdan, yetarli bo'lish — Undan.</p>`}
 ],
 quiz:[
  {q:"Yer osti suvi asosan qayerda turadi?", o:["Ulkan ko'llarda","Qum va shag'al donalari orasida","Daraxt ildizida","Lavada"], a:1},
  {q:"Kuchli nasos qo'shnining qudug'iga nima qiladi?", o:["To'ldiradi","Sathni pasaytirib, quritishi mumkin","Ta'sir qilmaydi","Isitadi"], a:1},
  {q:"Eski quduqda odam hushidan ketdi. Nima qilasiz?", o:["Orqasidan tushaman","Tushmayman, 112 ga qo'ng'iroq qilaman","Suv quyaman","Gugurt yoqaman"], a:1},
  {q:"Korizning afzalligi?", o:["Nasosi kuchli","Suv o'zi oqadi va yer berganidan ortiq olinmaydi","Arzon benzin","Tez quriydi"], a:1},
  {q:"Baqara 74 da tosh nimaga solishtirilgan?", o:["Qotgan qalbga","Uyga","Nonga","Yulduzga"], a:0}],
 think:"Siz qaysi «tepalik»lar orasida yuguryapsiz? Suv boshqa joydan chiqishi mumkinligiga tayyormisiz?"
};
E[20]={ sim:{after:2,id:'gWell'}, share:{quote:"Hojar ona suvni o'zi topmadi. Lekin yugurdi.", ar:"فَمَن يَأْتِيكُم بِمَاءٍ مَّعِينٍ", mean:"«Sizga oqar suvni kim keltira oladi?» — Mulk, 30"} };

// ================= 21-dars =================
L[21]={ title:"Orol", parts:[
 {lbl:B1, h:"Qumdagi kemalar", html:`
  <p><b>Mo'ynoq</b>, Qoraqalpog'iston. Jarlik labida mayoq turibdi, undan pastda zanglagan kemalar. Suv yo'q. Ufqqacha qum va oq tuz. Bolalar kemada o'ynaydi, ularning bobosi esa shu kemada <b>baliq tutgan</b>.</p>
  <p>1960-yilda Mo'ynoq port edi. Konserva zavodi millionlab banka chiqarardi. Orol — dunyoda to'rtinchi ko'l, 68 ming kvadrat kilometr. Suv bir yil bir necha metr chekindi. Baliqchilar orqasidan <b>kanal</b> qazib bordi. Keyingi yili yana qazidi. Bir kuni quvib yetolmadi.</p>`},
 {lbl:KI, h:"Hammomning tiqini", html:`
  <p>Oroldan hech bir daryo chiqmaydi. Unga Amudaryo va Sirdaryo quyiladi, quyosh esa har yili qariyb <b>bir metr</b> suvini bug'latadi. Kirim va chiqim teng edi, sath turardi.</p>
  <p>1960-yillarda paxta uchun daryolar cho'lga burildi. Kanallar qumda, qoplamasiz qazilgan: ko'p joyda suvning <b>yarmiga yaqini</b> dalaga yetmay yo'qoldi. Kirim to'xtadi, quyosh to'xtamadi.</p>
  <p>Bu <b>kutilmagan falokat emas</b> edi. Rejachilar dengiz qurishini bilgan va paxtani foydaliroq deb hisoblagan. Tajribada hisob daftari sizning qo'lingizda: o'zingiz boshqarib ko'ring.</p>`},
 {lbl:KI, h:"Tuzli shamol", html:`
  <p>Suv kamaydi, tuz qoldi: dengiz avval baliqni, keyin hammasini yo'qotdi. Tubi <b>Orolqum</b> cho'liga aylandi. Shamol undan yiliga o'n millionlab tonna tuzli chang ko'taradi, ichida dalalardan yuvilgan <b>kimyoviy dorilar</b> ham bor. Nafas kasalliklari, kamqonlik, sho'r suv.</p>
  <p>Iqlim ham o'zgardi: dengiz yozda salqinlatib, qishda isitib turardi. Endi yozi issiqroq, qishi qattiqroq.</p>
  <p class="note"><b>Chang bo'ronida:</b> eshik-derazani yoping, ho'l latta qo'ying, tashqarida zich niqob (FFP2) taqing, mashinada chiroqni yoqib to'xtang. Astma dorisi yoningizda tursin, bola va keksalarni ichkarida saqlang.</p>`},
 {lbl:CH, h:"Qo'llari qilgani", html:`
  ${AR("ظَهَرَ الْفَسَادُ فِي الْبَرِّ وَالْبَحْرِ بِمَا كَسَبَتْ أَيْدِي النَّاسِ لِيُذِيقَهُم بَعْضَ الَّذِي عَمِلُوا لَعَلَّهُمْ يَرْجِعُونَ")}
  <p><b>Ma'nosi:</b> Odamlarning qo'llari qilgan ishlar sababli quruqlik va dengizda buzuqlik paydo bo'ldi. (Alloh) qilganlarining ba'zisini ularga tottirib qo'yish uchun, shoyad qaytsalar. <span class="src">— Rum, 41</span></p>
  <p>Oyat Orol haqida nozil bo'lmagan. Mufassirlar uni qurg'oqchilik, baraka ketishi va gunohlar oqibati deb izohlagan. Lekin Mo'ynoqda turib o'qigan odam har so'zini <b>ko'radi</b>.</p>
  <p>Ikki so'zga e'tibor bering. <b>«Ba'zisini»</b>: hammasini emas. <b>«Shoyad qaytsalar»</b>: maqsad jazo emas, qaytish. Oyat umidsizlik bilan tugamaydi.</p>`},
 {lbl:D, h:"Qaytgan dengiz", deep:true, html:`
  <p>Shimolda mo'jizaga o'xshash ish bo'ldi, lekin u mo'jiza emas, <b>mehnat</b>. 2005-yilda Qozog'iston 13 kilometrli <b>Ko'karol</b> to'g'onini qurib, Sirdaryo suvini kichik Orolda ushlab qoldi. Sath ko'tarildi, sho'rligi tushdi, baliq qaytdi. 2026-yil avgustda suvi <b>23,4 milliard kub metrga</b> yetdi. To'rt yil oldin 18,9 edi.</p>
  <p>Janubiy, ya'ni bizning qism ancha og'ir. Uni to'liq to'ldirish uchun ikki daryoning suvini o'nlab yil butunlay berish kerak, millionlab odam esa shu suv bilan yashaydi. Halol javob: <b>yaqin orada qaytmaydi</b>. Shuning uchun tubiga <b>saksovul</b> ekilyapti: bitta katta tup ildizi bilan tonnalab qumni ushlaydi.</p>
  <p>Asosiy dori dalada: tomchilatib sug'orish, kanalni betonlash, kam suv ichadigan ekin. Bitta paxta ko'ylakka taxminan <b>2700 litr</b> suv ketadi. Javondagi kiyilmagan ko'ylak ham Orolning bir tomchisi.</p>
  <p>Orol ilgari ham qurigan: XIII–XIV asrlarda tubida maqbara va qishloqlar bo'lgan, qoldig'i topildi. Daryo o'zanini o'zgartirgan va qaytgan. Bugungisi esa <b>tezligi va sababi</b> bilan boshqa.</p>`},
 {lbl:X, h:"Buzmang, tuzatilganidan keyin", html:`
  ${AR("وَلَا تُفْسِدُوا فِي الْأَرْضِ بَعْدَ إِصْلَاحِهَا")}
  <p><b>Ma'nosi:</b> Yer isloh qilinganidan keyin unda buzg'unchilik qilmang. <span class="src">— A'rof, 56</span></p>
  <p>Payg'ambarimiz ﷺ bir <b>mudd</b> suv bilan tahorat olardilar (Buxoriy, 201): kaftda ikki hovuch atrofida, yarim litrdan sal ortiq. «Oqar daryo bo'yida bo'lsang ham isrof qilma» degan mashhur rivoyatning sanadi esa <b>zaif</b>. Sunnatning o'zi yetarli.</p>
  ${NM(21)}
  <p>«Tavba» — <b>qaytish</b> degani. Dengiz ham qaytishi mumkin ekan, shimolda ko'rdik. Kimdir birinchi to'g'on toshini qo'yishi kerak. Bo'lim tugadi. Bugun jo'mrakdan bittasini tuzating: tomchilab turgan jo'mrak kuniga <b>bir chelak</b> suv olib ketadi.</p>`}
 ],
 quiz:[
  {q:"Orol nega quridi?", o:["Vulqon","Ikki daryo suvi sug'orishga olingani uchun","Zilzila","Muz erigani uchun"], a:1},
  {q:"Shimoliy Orolni nima qaytardi?", o:["Kuchli yomg'ir","Ko'karol to'g'oni va Sirdaryo suvi","Nasos","O'zi qaytdi"], a:1},
  {q:"Tubiga nega saksovul ekiladi?", o:["Meva uchun","Ildizi tuzli qumni ushlab turadi","Soya uchun","Bezak uchun"], a:1},
  {q:"Rum 41 qanday umid bilan tugaydi?", o:["Shoyad qaytsalar","Hammasi tugadi","Boy bo'ladilar","Uxlaydilar"], a:0},
  {q:"Chang bo'ronida nima qilasiz?", o:["Sayrga chiqaman","Derazani yopib, zich niqob taqaman","Derazani ochaman","Yuguraman"], a:1}],
 think:"Siz qaysi «dengiz»ingizni oz-ozdan quritdingiz va unga qaytadigan birinchi tomchi nima?"
};
E[21]={ sim:{after:1,id:'gAral'}, share:{quote:"Shimolda dengizni mo'jiza emas, mehnat qaytardi.", ar:"لَعَلَّهُمْ يَرْجِعُونَ", mean:"«Shoyad qaytsalar» — Rum, 41"} };

Object.assign(GEO.KEY,{
 15:"Okean — Yerning 71 foizini qoplagan bitta suv; issiqlikni ham, nafasimizning yarmini ham u boshqaradi, tubi esa hali kam o'rganilgan.",
 16:"Shamol, Yer aylanishi va qirg'oq okeanda ulkan daryolar yasaydi; ular dunyo iqlimini taqsimlaydi.",
 17:"Chuchuk va sho'r suv qatlam bo'lib uchrashadi va sekin aralashadi; «hech aralashmaydi» degan gap esa noto'g'ri.",
 18:"Daryo tog'ni vodiyga tashiydi: tashqi qirg'oqni yemiradi, ichkisiga qum tashlaydi va umr bo'yi buraladi.",
 19:"Muzlik — sekin oqadigan muz va yozgi suv sandig'i; Markaziy Osiyoda u tez kamayyapti.",
 20:"Yer osti suvi qum donalari orasida turadi va umumiy: birov ko'p tortsa, boshqaning qudug'i va buloq quriydi.",
 21:"Orolni odam qo'li quritdi; shimolda to'g'on va tejash uning bir qismini qaytardi."
});
GEO.SECSUM[2]="Uchinchi bo'limda suv ortidan yurdik. Okean tubiga tushib, o'rdakchalar bilan oqimda suzdik. Ikki dengiz uchrashgan joyda yolg'on dalilni chetga qo'yib, oyatning o'zini o'qidik. Daryo burilishini, muzning sekin yurishini, qum orasidagi yashirin suvni va Hojar onaning yetti yugurishini ko'rdik. Mo'ynoq qumida to'xtab, qo'limiz qilgan ishga qaradik va shimolda qaytgan suvdan umid oldik. Vosi', Shakur, Qodir, Afuvv, Hafiz, Kofi va Tavvob ismlari bilan tafakkur qildik. Keyingi bo'lim — havo.";

Object.assign(GEO.PLUS,{
 15:{qiyos:`<p>Bir uyum gilam ostida yotsangiz, har qo'shilgan gilam sizni ko'proq bosadi. Suvning har 10 metri — bitta gilam.</p><p><b>Qiyos qayerda tugaydi:</b> gilam faqat ustingizdan bosadi. Suv esa hamma tomondan teng bosadi, shuning uchun chuqurdagi baliq ezilmaydi: ichi ham suv.</p>`,
  masala:[
   {q:"4000 metr chuqurda suv bosimi necha atmosfera?", a:"4000 ÷ 10 = 400."},
   {q:"Tovush suvda 1500 m/s. Signal 8 soniyada qaytdi. Chuqurlik?", a:"8 × 1500 ÷ 2 = 6000 metr."},
   {q:"1 litr dengiz suvida 35 g tuz. 1 m³ da?", a:"35 kilogramm."}]},
 16:{qiyos:`<p>Choyni qoshiq bilan aylantiring: choy barglari o'rtaga yig'iladi. Okean girdobi o'rtasida ham suzgan narsa shunday to'planadi.</p><p><b>Qiyos qayerda tugaydi:</b> choyni qoshiq aylantiradi va tez to'xtaydi. Okeanni shamol yil bo'yi suradi, Yer aylanishi esa buradi.</p>`,
  masala:[
   {q:"O'rdakcha 10 oyda 3200 km suzdi. Kuniga qancha?", a:"3200 ÷ 300 ≈ 11 km."},
   {q:"Oqim 2 m/s. Bir kunda necha kilometr?", a:"2 × 86 400 = 172,8 km."},
   {q:"Kema tezligi 20 km/soat, qarshi oqim 7. 1300 km ni necha soatda bosadi?", a:"1300 ÷ 13 = 100 soat. Oqim bo'ylab esa 48 soat."}]},
 17:{qiyos:`<p>Qatiqli ayron ustida suv turib qoladi, chayqatmasangiz aralashmaydi. Daryo og'zi ham shunday: yengili ustida.</p><p><b>Qiyos qayerda tugaydi:</b> piyolani tinch qo'ysangiz bo'ladi. Dengizni esa to'lqin va qalqish har kuni chayqatadi.</p>`,
  masala:[
   {q:"1 litr 36 lik va 1 litr 38 lik suv aralashsa, sho'rligi?", a:"37 g/l atrofida."},
   {q:"3 litr chuchuk suvga 1 litr 36 lik dengiz suvi qo'shilsa?", a:"36 ÷ 4 = 9 g/l. Hali ham ichib bo'lmaydi."},
   {q:"Dunyo suvining 97% i sho'r. 100 litrdan nechtasi chuchuk?", a:"3 litr, shundan 2 litri muzda."}]},
 18:{qiyos:`<p>Yo'lda chopib ketayotgan odam burilishda <b>tashqariga</b> tortiladi. Suv ham burilishda tashqi qirg'oqqa uriladi.</p><p><b>Qiyos qayerda tugaydi:</b> odam yo'lni o'zgartirmaydi. Daryo esa har burilganda yo'lning o'zini suradi.</p>`,
  masala:[
   {q:"Daryo 100 km to'g'ri masofani 180 km burilib o'tdi. Necha marta uzun?", a:"1,8 marta."},
   {q:"Qirg'oq yiliga 15 m yemirilsa, 90 m naridagi uyga necha yilda yetadi?", a:"6 yilda."},
   {q:"Kengligi 50 m, chuqurligi 2 m, tezligi 1,5 m/s daryo sekundiga qancha suv oqizadi?", a:"50 × 2 × 1,5 = 150 m³."}]},
 19:{qiyos:`<p>Hamyon: maosh tushsa qalinlashadi, xarajat ko'paysa yupqalashadi. Muzlik hamyoniga qor tushadi, quyosh esa oladi.</p><p><b>Qiyos qayerda tugaydi:</b> hamyonni bir kunda to'ldirsa bo'ladi. Muzlikka esa o'nlab va yuzlab yil kerak.</p>`,
  masala:[
   {q:"Muzlik kuniga 20 sm oqadi. Bir yilda?", a:"73 metr."},
   {q:"Tili yiliga 20 m chekinyapti. 1,5 km tili necha yilga yetadi?", a:"75 yilga."},
   {q:"10 m qor ezilib, 1 m muzga aylandi. 30 m muz uchun qancha qor?", a:"300 metr qor."}]},
 20:{qiyos:`<p>Bitta qovundan bir nechta naycha bilan sharbat ichish. Kim qattiqroq tortsa, boshqasining naychasi quruq qoladi.</p><p><b>Qiyos qayerda tugaydi:</b> qovunda sharbat bir zumda tenglashadi. Yer ostida esa suv oylab va yillab yuradi, zararni kech bilasiz.</p>`,
  masala:[
   {q:"Qumning 25% i bo'shliq. 1000 m³ to'yingan qumda qancha suv?", a:"250 m³."},
   {q:"Suv yiliga 50 m yuradi. 2 km naridagi buloqqa necha yilda yetadi?", a:"40 yilda."},
   {q:"Sath yiliga 0,5 m pasaymoqda. Nasos hozirgi sathdan 12 m pastda. Necha yilga yetadi?", a:"24 yilga."}]},
 21:{qiyos:`<p>Tiqini ochiq vanna: jo'mrak qancha quysa, shuncha ketadi, sath turadi. Jo'mrakni burab qo'ysangiz, sath tushadi.</p><p><b>Qiyos qayerda tugaydi:</b> vannada tiqinni yopsa bo'ladi. Bug'lanishni yopib bo'lmaydi, faqat jo'mrakni ochish mumkin.</p>`,
  masala:[
   {q:"68 000 km² dan yiliga 0,9 m bug'lansa, necha km³?", a:"≈ 61 km³. Shuncha suv kirib turishi kerak."},
   {q:"Shimoliy Orol 18,9 dan 23,4 mlrd m³ ga yetdi. Necha foiz o'sdi?", a:"4,5 ÷ 18,9 ≈ 24%."},
   {q:"Jo'mrak soniyasiga 1 tomchi (0,1 ml). Bir kunda?", a:"86 400 × 0,1 = 8640 ml: 8,6 litr."}]}
});
Object.assign(BIB,{
  challenger:"«Challenger» ekspeditsiyasi hisobotlari, 1872–1876.",
  trieste:"J. Piccard, R. Dietz, «Seven Miles Down», 1961.",
  seabed:"Nippon Foundation — GEBCO, Seabed 2030 loyihasi, 2026-yil aprel: okean tubining 28,7 foizi xaritalangan.",
  ipccO:"IPCC, okean va kriosfera haqidagi maxsus hisobot, 2019.",
  ebbes:"C. Ebbesmeyer, E. Scigliano, «Flotsametrics and the Floating World», 2009.",
  franklinG:"B. Franklin, T. Folger, Golfstrim xaritasi, 1769–1770.",
  ibnmojid:"Ahmad ibn Mojid, «Kitob al-Favoid», XV asr.",
  gibraltar:"C. Millot, O'rta yer dengizidan Gibraltar orqali chiquvchi suv haqida, 2009.",
  kustoF:"Kusto jamg'armasi javobi, 1991: Kusto islomni qabul qilgani haqidagi xabarni rad etish.",
  leopoldR:"L. Leopold, «A View of the River», 1994.",
  tortkol:"Amudaryo degishi va To'rtko'lning yuvilishi haqidagi tarixiy ma'lumotlar.",
  miqyos:"Rauza orolidagi Nil miqyosi (861) va Ahmad al-Farg'oniy haqidagi manbalar.",
  etsi:"A. Fleckinger, «Ötzi, the Iceman», 2011.",
  muzCA:"A. Gafurov va boshqalar, Paxtakor muzligi va Markaziy Osiyo muzliklari kuzatuvlari, 1993–2023.",
  shohimardon:"1998-yil iyul Shohimardon toshqini haqidagi ma'lumotlar (UNEP, FVV).",
  epica:"EPICA, 800 ming yillik muz ustuni, 2004–2008.",
  freezeW:"R. Freeze, J. Cherry, «Groundwater», 1979.",
  whoW:"JSST, ichimlik suvi sifati bo'yicha qo'llanma.",
  aralM:"P. Micklin va boshqalar, «The Aral Sea», 2014.",
  aral26:"Qozog'iston Suv resurslari vazirligi, 2026-yil avgust: Shimoliy Orol 23,4 mlrd m³."
});
GEO.BIBKEYS.push('challenger','trieste','seabed','ipccO','ebbes','franklinG','ibnmojid','gibraltar','kustoF','leopoldR','tortkol','miqyos','etsi','muzCA','shohimardon','epica','freezeW','whoW','aralM','aral26');
Object.assign(GEO.SOURCES,{
 15:[["quran","Nur, 40; Luqmon, 27"],["ibnkasir"],["challenger"],["trieste"],["seabed"],["ipccO"]],
 16:[["quran","Sho'ro, 32–33"],["ebbes"],["franklinG"],["ibnmojid"]],
 17:[["quran","Furqon, 53; Rahmon, 19–20"],["ibnkasir"],["gibraltar"],["kustoF"]],
 18:[["quran","Ibrohim, 32"],["bukhari","528-hadis"],["leopoldR"],["tortkol"],["miqyos"]],
 19:[["quran","Hijr, 22; Mu'minun, 18"],["etsi"],["muzCA"],["shohimardon"],["epica"]],
 20:[["quran","Mulk, 30; Baqara, 74"],["bukhari","2368 va 2778-hadislar"],["freezeW"],["whoW"]],
 21:[["quran","Rum, 41; A'rof, 56"],["bukhari","201-hadis"],["ibnkasir"],["aralM"],["aral26"]]
});
GEO.GLOSS.push(
 ["Artezian suvi","Ikki o'tkazmas qatlam orasida bosim ostidagi, teshilganda o'zi ko'tariladigan suv. (Geografiya, 20)"],
 ["Degish","Amudaryoning qirg'oqni tez yemirib, o'zanini siljitishi. (Geografiya, 18)"],
 ["Delta","Daryo quyilishida loydan hosil bo'lgan, tarmoqlangan yer. (Geografiya, 18)"],
 ["El-Ninyo","Tinch okean yuzasi g'ayrioddiy isib, dunyo ob-havosi o'zgaradigan yillar. (Geografiya, 16)"],
 ["Estuariy","Daryo va dengiz suvi aralashadigan daryo og'zi. (Geografiya, 17)"],
 ["Galoklin","Sho'rlik keskin o'zgaradigan yupqa suv qatlami. (Geografiya, 17)"],
 ["Havza (daryo)","Suvi bitta daryoga yig'iladigan butun yer. (Geografiya, 18)"],
 ["Koriz","Yer osti suvini nasossiz, o'zi oqizib chiqaradigan yotiq yer osti yo'li. (Geografiya, 20)"],
 ["Morena","Muzlik surib kelgan tosh va loy uyumi. (Geografiya, 19)"],
 ["Orolqum","Orol dengizining qurigan tubida paydo bo'lgan cho'l. (Geografiya, 21)"],
 ["Sardoba","Yomg'ir va qor suvi saqlanadigan gumbazli hovuz. (Geografiya, 20)"],
 ["Suvli qatlam","Bo'shliqlari suvga to'lgan qum, shag'al yoki yoriq tosh qatlami. (Geografiya, 20)"]
);
})();
