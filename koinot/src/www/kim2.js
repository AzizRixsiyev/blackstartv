// Kimyo kitobi — II bo'lim: Reaksiyalar (7–13-darslar)
(function(){
const B1="Boshlanishi", KI="Kimyo", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=KIM.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const FZ=(n,t)=>`<a href="#fizika/dars-${n}">${t}</a>`;
const BL=(n,t)=>`<a href="#bio/dars-${n}">${t}</a>`;
const L=KIM.LESSONS, E=KIM.EXTRAS;
Object.assign(KIM.NAMES,{
  7:["الْوَارِثُ","Al-Voris","Hamma narsa Unga qaytadigan, hamma ketgach ham Boqiy qoluvchi"],
  8:["الْوَاسِعُ","Al-Vosi'","Ilmi, rahmati va mulki cheksiz keng"],
  9:["الْوَلِيُّ","Al-Valiy","Do'st va himoyachi: mo'minlarning ishini O'z zimmasiga oluvchi"],
  10:["الْحَلِيمُ","Al-Halim","Shoshilmaydigan, qodir bo'la turib muhlat beruvchi"],
  11:["الشَّكُورُ","Ash-Shakur","Ozgina amalga ham ko'p ajr beruvchi"],
  12:["الْقَابِضُ","Al-Qobid","Hikmat bilan tortib oluvchi, toraytiruvchi (va yana kengaytiruvchi)"],
  13:["التَّوَّابُ","At-Tavvob","Tavbalarni qayta-qayta qabul qiluvchi"]
});
[["7","Al-Voris"],["8","Al-Vosi'"],["9","Al-Valiy"],["10","Al-Halim"],["11","Ash-Shakur"],["12","Al-Qobid"],["13","At-Tavvob"]].forEach(([n,u])=>{ KIM.SECTIONS[1].l.find(x=>x[0]==n)[2]=u; });

// ================= 7-dars =================
L[7]={ title:"Hech narsa yo'qolmaydi", parts:[
 {lbl:B1, h:"Tarozi qo'ygan olim", html:`
  <p>XVIII asrda kimyogarlar g'alati bir narsani bilardi: metallni ochiq havoda uzoq qizdirsangiz, u kukunga aylanadi va <b>og'irlashadi</b>. Yog'och esa yonsa, yengillashadi. Demak, modda ba'zan ko'payib, ba'zan yo'qolib turadimi? Ko'pchilik shunday deb o'ylardi.</p>
  <p>Parijlik Antuan Lavuazye bahslashmadi, u tarozi oldi. Qalayni shisha idishga solib, og'zini kavsharlab berkitdi, idishni tortdi, so'ng qizdirdi. Qalay kukunga aylandi. Idishni yana tortdi: og'irlik <b>bir zarra ham o'zgarmagan</b> edi. Idishni ochganida esa ichkariga «pish» etib havo kirdi va endi og'irlik oshdi. Demak, metall havoning bir qismini o'ziga olgan ekan.</p>`},
 {lbl:KI, h:"Saqlanish qonuni", html:`
  <p>Shu tajribalardan kimyoning eng muhim qonuni chiqdi: <b>reaksiyaga kirgan moddalarning umumiy massasi hosil bo'lgan moddalarning umumiy massasiga teng</b>. Sababi endi bizga tushunarli: reaksiyada atomlar paydo ham bo'lmaydi, yo'qolmaydi ham, ular faqat sherik almashtiradi. Yog'och «yo'qolgandek» ko'rinadi, chunki uning ko'p qismi ko'rinmas gazga aylanib uchib ketadi.</p>
  <p>Kimyoviy <b>tenglama</b> — shu qonunning yozuvi. Vodorodning yonishini olaylik. H₂ + O₂ → H₂O deb yozsak, chapda ikkita kislorod, o'ngda bitta: bittasi «yo'qolib» qoldi, bunday bo'lishi mumkin emas. Formulani o'zgartirib bo'lmaydi (H₂O₂ boshqa modda), faqat nechta molekula qatnashishini o'zgartiramiz:</p>
  <div class="formula">2 H₂ + O₂ → 2 H₂O</div>
  <p>Endi chapda ham, o'ngda ham 4 ta vodorod va 2 ta kislorod. Tenglama <b>tenglashtirildi</b>. Quyida buni o'z qo'lingiz bilan qilib ko'ring: sonlarni o'zgartirib, tarozini tekislang.</p>`},
 {lbl:KI, h:"Atomlarning uzun safari", html:`
  <p>Tarozi tekislangan har bir holatda bitta ham atom ortib qolmadi. Oshpaz ham, dorishunos ham, zavod muhandisi ham shu hisobga suyanadi: qancha xomashyo solsa, qancha mahsulot va qancha chiqindi chiqishini oldindan biladi. Demak, axlatni «tashlab yuborish» ham aslida mumkin emas. Uni faqat boshqa joyga ko'chirish mumkin.</p>
  <p>Atomlar esa charchamaydi. Bugun nafas bilan chiqargan uglerodingiz ertaga bargga, undan olmaga, undan bir bolaning suyagiga o'tadi. Mana sizga bir hisob: bir stakan suvda molekulalar shunchalik ko'pki, uni butun dunyo okeaniga aralashtirib yuborib, keyin istalgan joydan bir stakan olsangiz, unda o'sha birinchi stakandan <b>mingdan ortiq</b> molekula bo'ladi. Bugun ichgan suvingizda payg'ambarlar davrida yoqqan yomg'irdan ham zarralar bo'lishi tabiiy.</p>`},
 {lbl:CH, h:"Zarra vazni", html:`
  <p>Lavuazye tarozisi grammning mingdan birini sezardi. Bugungi tarozilar undan minglab marta nozik, lekin baribir har bir atomni kuzatib bo'lmaydi. Biz «yig'indi teng» deb bilamiz, xolos: aynan qaysi atom qayerga ketganini hech kim yozib bormaydi. Shundaymi?</p>
  ${AR("وَمَا يَعْزُبُ عَن رَّبِّكَ مِن مِّثْقَالِ ذَرَّةٍ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَلَا أَصْغَرَ مِن ذَٰلِكَ وَلَا أَكْبَرَ إِلَّا فِي كِتَابٍ مُّبِينٍ")}
  <p><b>Ma'nosi:</b> Yerda ham, osmonda ham zarra vaznicha narsa Robbingdan g'oyib bo'lmaydi. Undan kichigi ham, kattasi ham ochiq kitobda bordir. <span class="src">— Yunus, 61</span></p>
  <p>Oyatning boshida bandaning ishlari haqida gap ketadi: qanday holda bo'lmang, Qur'ondan nima o'qimang va qanday ish qilmang, Biz guvohmiz, deyiladi. Kimyogar moddaning yo'qolmasligini isbotladi. Oyat esa qilgan ishimiz ham yo'qolmasligini aytadi.</p>`},
 {lbl:D, h:"Massa va energiya", deep:true, html:`
  <p>Eynshteyn massa va energiya bir narsaning ikki ko'rinishi ekanini ko'rsatdi (E = mc²). Demak, reaksiyada issiqlik chiqib ketsa, massa ham juda oz kamayishi kerak. Qancha? Bir kilogramm ko'mir yonganda taxminan 30 million joul ajraladi. Bunga to'g'ri keladigan massa grammning uch milliondan biriga yaqin. Hech qanday oddiy tarozi buni sezmaydi, shuning uchun kimyoda saqlanish qonuni amalda bexato.</p>
  <p>Lavuazyening taqdiri fojiali tugadi: Fransuz inqilobi paytida, 1794-yilda u qatl etildi. Matematik Lagranj shunday degani naql qilinadi: bu boshni kesish uchun bir lahza kifoya qildi, lekin unga o'xshashini yetishtirishga yuz yil ham yetmasligi mumkin.</p>`},
 {lbl:X, h:"Hammasi Unga qoladi", html:`
  <p>Yopiq idishdagi qalay bizga atomlar yo'qolmasligini ko'rsatdi. Tenglama — atomlar hisobining halol daftari: kirim va chiqim teng.</p>
  <p>Biz esa atomlarning egasi emasmiz, ular bizga omonat. Tanamizdagi har bir zarra bizdan oldin ham bor edi, bizdan keyin ham qoladi. Hamma narsa oxirida Unga qoladigan Zotning ismi:</p>
  ${NM(7)}
  ${AR("وَإِنَّا لَنَحْنُ نُحْيِي وَنُمِيتُ وَنَحْنُ الْوَارِثُونَ")}
  <p><b>Ma'nosi:</b> Albatta, Biz tiriltiramiz va o'ldiramiz. Biz (hamma narsaga) vorismiz. <span class="src">— Hijr, 23</span></p>
  <p>Bugun qilgan kichik bir yaxshiligingiz hech kimga ko'rinmagan bo'lsa, xafa bo'lmang. Atom yo'qolmagan joyda yaxshilik yo'qoladimi?</p>`}
 ],
 quiz:[
  {q:"Reaksiyada moddalarning umumiy massasi nima bo'ladi?", o:["Kamayadi","Ortadi","O'zgarmaydi","Ikki baravar bo'ladi"], a:2},
  {q:"Yopiq idishda qizdirilgan qalay kukunga aylandi. Idishning og'irligi…", o:["oshdi","kamaydi","o'zgarmadi","nolga tushdi"], a:2},
  {q:"Tenglamani tenglashtirishda nimani o'zgartirish mumkin?", o:["Formuladagi kichik sonlarni","Molekulalar soni (oldidagi sonni)","Elementlarni","Hech narsani"], a:1},
  {q:"2 H₂ + O₂ → 2 H₂O. O'ng tomonda nechta vodorod atomi bor?", o:["2","3","4","6"], a:2},
  {q:"«Zarra vaznicha narsa Robbingdan g'oyib bo'lmaydi» — qaysi oyat?", o:["Hijr, 23","Yunus, 61","Zalzala, 7","Hijr, 21"], a:1}],
 think:"«Tashlab yubordim» degan oxirgi narsangizni eslang. Uning atomlari hozir qayerda bo'lishi mumkin?"
};
E[7]={ sim:{after:1,id:'kBalance'}, share:{quote:"Reaksiyada bitta atom ham yo'qolmaydi. Qilgan yaxshiligingiz ham.", ar:"وَمَا يَعْزُبُ عَن رَّبِّكَ مِن مِّثْقَالِ ذَرَّةٍ", mean:"«Zarra vaznicha narsa Robbingdan g'oyib bo'lmaydi» — Yunus, 61"} };

// ================= 8-dars =================
L[8]={ title:"Mol — zarralarni sanash", parts:[
 {lbl:B1, h:"Bitta tomchini sanang", html:`
  <p>Barmog'ingizga bitta suv tomchisi oling. Aytaylik, Yerdagi sakkiz milliard odamning hammasi yig'ilib, shu tomchidagi molekulalarni sanay boshladi: har kishi soniyasiga bittadan, uyqusiz, tinimsiz. Qachon tugatishadi?</p>
  <p>Taxminan <b>olti yarim ming yildan</b> keyin. Bitta tomchini. Unda bir yarim sekstilliondan ortiq, ya'ni o'n yetti raqamining yonida yigirmata nol turadigan miqdorda molekula bor.</p>
  <p>Kimyogarga esa aynan son kerak: oldingi darsda ko'rdikki, ikki molekula vodorodga bitta kislorod to'g'ri keladi. Ko'rinmaydigan va sanab bo'lmaydigan narsani qanday sanaymiz?</p>`},
 {lbl:KI, h:"Bankirning hiylasi", html:`
  <p>Bankda bir qop tangani birma-bir sanashmaydi, <b>tortishadi</b>: bitta tanganing og'irligi ma'lum bo'lsa, qopning og'irligidan soni chiqadi. Do'kondor ham mixni donalab emas, kilolab sotadi. Kimyogarlar ham xuddi shunday qildi.</p>
  <p>Tuxumni o'ntalab, qalamni dastalab sanaganimizdek, zarralar uchun ham maxsus «dasta» kerak bo'ldi. Uni <b>mol</b> deb atashdi. Bir molda shuncha zarra bor:</p>
  <div class="formula">1 mol = 6,022 · 10²³ dona (Avogadro soni)</div>
  <p>Nega aynan shunday g'alati son? Chunki u qulay tanlangan: moddaning molekula massasi jadvalda nechta bo'lsa, bir moli <b>shuncha gramm</b> keladi. Suvniki 18 (kislorod 16 va ikkita vodorod 1 dan), demak, 18 gramm suv — bir qultum — aynan bir mol. Uglerod 12 gramm, kislorod gazi 32 gramm, osh tuzi 58,5 gramm. Tarozi shu tariqa <b>sanagichga</b> aylandi. Sinab ko'ring.</p>`},
 {lbl:KI, h:"Oshxonadan zavodgacha", html:`
  <p>Endi tenglama jonlanadi. 2 H₂ + O₂ → 2 H₂O degani «2 mol vodorod (4 gramm) va 1 mol kislorod (32 gramm) 2 mol suv (36 gramm) beradi» degani ham. 4 + 32 = 36: hisob to'g'ri. Kimyogar moddani endi ko'z bilan chamalab emas, bitta ham ortiqcha qoldirmay o'lchay oladi.</p>
  <p>Bu o'lchov hayotingizda ham bor. Qon tahlili varag'ida glyukoza yonidagi «mmol/l» — bir litr qondagi <b>millimol</b>, ya'ni molning mingdan biri. Och qoringa me'yori taxminan 3,9–5,5. Dorining dozasi, tuproqqa o'g'it, hovuzga xlor — hammasi ortida zarralar soni turadi.</p>
  <p>Gazlarda yana bir ajoyib qoida bor: bir xil harorat va bosimda har qanday gazning bir moli <b>bir xil joy</b> egallaydi — nol darajada taxminan 22,4 litr. Vodorodmi, karbonat angidridmi — farqi yo'q. Buni 1811-yilda italiyalik Amedeo Avogadro taxmin qilgan, lekin ellik yil davomida unga deyarli hech kim quloq solmagan.</p>`},
 {lbl:CH, h:"Sanab tugatib bo'lmaydi", html:`
  <p>Shu tomchiga yana qarang. Uning har bir molekulasi o'z joyida, har biri 104,5 daraja burchagi bilan, har biri ikki vodorod va bir kislorod bilan. Bitta ham «chala ishlangani» yo'q. Bir tomchi — olti yarim ming yillik sanoq. Bir stakanda-chi? Bir ko'lda-chi?</p>
  <p>Biz odatda ne'matlarni barmoq bilan sanaymiz: uy, ovqat, sog'liq, oila. Qur'on esa bunday deydi:</p>
  ${AR("وَإِن تَعُدُّوا نِعْمَتَ اللَّهِ لَا تُحْصُوهَا")}
  <p><b>Ma'nosi:</b> Agar Allohning ne'matini sanasangiz, sanog'iga yeta olmaysiz. <span class="src">— Ibrohim, 34</span></p>
  <p>Diqqat qiling: oyatda «ne'matlarini» emas, birlikda — «ne'matini» deyilgan. Ba'zi mufassirlar bundan nozik ma'no olgan: bitta ne'matning o'zi ham sanab tugatib bo'lmaydigan ne'matlarga to'la. Bir tomchi suv bunga yaxshi misol.</p>`},
 {lbl:D, h:"Avogadro soni qanchalik katta?", deep:true, html:`
  <p>Bir molni soniyasiga bittadan sanasangiz, koinotning hozirgi yoshi (13,8 milliard yil) bir million to'rt yuz ming marta takrorlanishi kerak bo'lardi. Bir mol bir so'mlik qog'oz pulni taxlasangiz, taxlam Neptundan ham millionlab marta uzoqqa chiqadi.</p>
  <p>Shuncha katta sonni birinchi bo'lib 1865-yilda avstriyalik Yozef Loshmidt taxminan hisoblagan. XX asr boshida fransuz olimi Jan Perren uni o'ndan ortiq mustaqil usulda o'lchadi va hammasi bir-biriga yaqin chiqdi. Shundan keyin atomlarning borligiga shubha qiladigan olim deyarli qolmadi.</p>
  <p>2019-yildan boshlab mol to'g'ridan-to'g'ri aniq son bilan belgilanadi: 6,02214076 · 10²³ ta zarra. Oldin u 12 gramm uglerod-12 orqali ta'riflanar edi.</p>`},
 {lbl:X, h:"Cheksiz keng", html:`
  <p>Bir tomchini sanashga butun insoniyatning umri yetmaydi, lekin oddiy tarozi va bitta son bilan uning ichini bilib olamiz. Mol — ko'rinmas olam bilan qo'limizdagi grammlar orasidagi ko'prik.</p>
  <p>Biz uchun sanab bo'lmaydigan narsa Unga og'ir emas. Ilmi, rahmati va mulki cheksiz keng Zotning ismi:</p>
  ${NM(8)}
  ${AR("وَاللَّهُ يُضَاعِفُ لِمَن يَشَاءُ ۗ وَاللَّهُ وَاسِعٌ عَلِيمٌ")}
  <p><b>Ma'nosi:</b> Alloh xohlagan kishisiga (ajrni) bir necha barobar qilib beradi. Alloh Keng va Biluvchidir. <span class="src">— Baqara, 261</span></p>
  <p>Bugun bir qultum suv ichganda to'xtang: siz hozirgina bir mol ne'matni yutdingiz.</p>`}
 ],
 quiz:[
  {q:"Bir mol nima?", o:["Bir gramm modda","6,022 · 10²³ ta zarra","Bir litr suyuqlik","Bitta molekula"], a:1},
  {q:"Suvning molekula massasi 18. Bir mol suv necha gramm?", o:["1","6","18","180"], a:2},
  {q:"Kimyogarlar zarralarni amalda qanday sanaydi?", o:["Mikroskop bilan birma-bir","Tortib, og'irligidan hisoblab","Taxmin qilib","Rangiga qarab"], a:1},
  {q:"Qon tahlilidagi «mmol/l» nimani bildiradi?", o:["Millimetr","Bir litrdagi molning mingdan biri","Milliard molekula","Milligramm"], a:1},
  {q:"«Allohning ne'matini sanasangiz, sanog'iga yeta olmaysiz» — qaysi oyat?", o:["Ibrohim, 34","Baqara, 261","Yunus, 61","Luqmon, 27"], a:0}],
 think:"Bitta ne'matni tanlang (masalan, ko'z, non yoki uyqu) va uning ichidagi kamida o'nta ne'matni yozing."
};
E[8]={ sim:{after:1,id:'kMole'}, share:{quote:"Bitta tomchidagi molekulalarni butun insoniyat 6500 yil sanaydi.", ar:"وَإِن تَعُدُّوا نِعْمَتَ اللَّهِ لَا تُحْصُوهَا", mean:"«Allohning ne'matini sanasangiz, sanog'iga yeta olmaysiz» — Ibrohim, 34"} };

// ================= 9-dars =================
L[9]={ title:"Issiq va sovuq reaksiyalar", parts:[
 {lbl:B1, h:"Olovsiz qaynagan suv", html:`
  <p>Eski Toshkent hovlilarida bahorda ohak «so'ndirilar» edi. Chuqurga oq kesaklar solinadi, ustidan sovuq suv quyiladi. Bir daqiqadan keyin chuqur vishillab, bug' chiqarib, xuddi qozondek qaynay boshlaydi. Tagida esa olov yo'q. Bolalarga «yaqin bormang» deb baqirishardi va to'g'ri qilishardi: qaynayotgan ohak ko'zni ko'r qilishi mumkin.</p>
  <p>Endi buning teskarisi. Bir stakan suvga bir hovuch karbamid (mochevina — bog'dagi oddiy o'g'it) solib aralashtiring. Stakan muzdek bo'lib qoladi, devoriga shudring qo'nadi. Issiqlik qayerdan keldi va qayerga ketdi?</p>`},
 {lbl:KI, h:"Uzish va bog'lash hisobi", html:`
  <p>Atomlar orasidagi bog'ni tortilgan magnitlar deb tasavvur qiling. Ikki magnitni ajratish uchun <b>kuch sarflaysiz</b>. Ular bir-biriga «shiq» etib yopishganda esa energiya <b>ajraladi</b>. Kimyoda ham shunday: eski bog'larni uzish uchun energiya kerak, yangi bog'lar hosil bo'lganda energiya chiqadi. Har bir reaksiyada ikkalasi ham bor. Gap faqat qaysi biri ko'pligida.</p>
  <ul><li>Yangi bog'lar mustahkamroq bo'lsa, ortiqcha energiya tashqariga chiqadi: <b>ekzotermik</b> reaksiya. Yonish, ohakning so'nishi, ovqat hazmi.</li><li>Uzishga ketgani ko'proq bo'lsa, yetishmaganini atrofdan oladi: <b>endotermik</b> reaksiya. Fotosintez, nonning pishishidagi ko'p jarayonlar, sovituvchi paketlar.</li></ul>
  <p>Ko'pchilik «energiya bog'ning ichida yashiringan, uzilsa chiqadi» deb o'ylaydi. Aslida teskarisi: energiya bog' <b>hosil bo'lganda</b> chiqadi. Tajribada turli reaksiyalarda termometr qayerga borishini kuzating.</p>`},
 {lbl:KI, h:"Quyoshning puli", html:`
  <p>Oshxonadagi gaz yonganda har bir molekula metan ikkita kislorod bilan qo'shilib, karbonat angidrid va suvga aylanadi. Yangi bog'lar juda mustahkam, shuning uchun choynak qaynaydi. Bu energiya esa gazning «o'ziniki» emas: ${BL(6,"barg")} qachondir uni quyosh nuridan olib, bog'larni «ajratib qo'ygan». Olov — o'sha eski quyosh nurining qaytib chiqishi.</p>
  <p>Vodorod yonganda faqat suv hosil bo'ladi va bir kilogrammidan benzinnikidan uch baravarga yaqin ko'p issiqlik chiqadi. Shu bois raketalar va kelajak mashinalari uni yoqilg'i sifatida ishlatadi. Tanangizda ham xuddi shu reaksiya bor, faqat u bir yo'la portlamaydi: hujayra vodorodni kislorodga zinapoyadan tushirgandek, qadam-baqadam olib boradi va har qadamda ozgina energiya oladi. Natija bir xil, lekin olovsiz.</p>`},
 {lbl:CH, h:"Olovga aytilgan so'z", html:`
  <p>Olov kuydiradi, chunki reaksiyada issiqlik chiqadi. Bu shunchalik ishonchli qonunki, unga qarab uy isitamiz va raketa uchiramiz. Lekin «doim shunday bo'ladi» degan gap «boshqacha bo'lishi mumkin emas» degani emas. Kimyo olovning nima qilishini tasvirlaydi. Olovni shunday qilgan qonunni esa kimyo emas, qonun Egasi qo'ygan.</p>
  <p>Ibrohim alayhissalomni olovga tashlashganda, Qur'on xabar berishicha, olovga shunday buyruq kelgan:</p>
  ${AR("قُلْنَا يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَىٰ إِبْرَاهِيمَ")}
  <p><b>Ma'nosi:</b> Biz: «Ey olov! Ibrohimga salqin va omonlik bo'l», dedik. <span class="src">— Anbiyo, 69</span></p>
  <p>Bu — mo'jiza, uni kimyo bilan isbotlashga ham, inkor qilishga ham urinmaymiz. Mo'jiza qonunning buzilishi emas, balki qonun kimning qo'lida ekanining eslatmasi. Har kuni olov kuydirishi ham aslida xuddi shunday buyruqqa itoat, faqat biz unga o'rganib qolganmiz. Ba'zi olimlar «salomatlik bo'l» so'ziga ham to'xtalgan: faqat «salqin» deyilganida, sovuqning o'zi zarar yetkazishi mumkin edi.</p>`},
 {lbl:D, h:"Raqamlarda", deep:true, html:`
  <p>Issiqlik odatda bir mol uchun kilojoulda o'lchanadi. Manfiy ishora issiqlik chiqishini bildiradi:</p>
  <ul><li>Metan yonishi: −890 kJ/mol</li><li>Vodorod yonishi: −286 kJ/mol</li><li>Ohakning suv bilan so'nishi: taxminan −65 kJ/mol</li><li>Karbamidning suvda erishi: taxminan +15 kJ/mol</li></ul>
  <p>Umumiy issiqlik faqat boshlang'ich va oxirgi moddalarga bog'liq, yo'lga emas. Nonni olovda yoqsangiz ham, tanangizda sekin hazm qilsangiz ham bir xil energiya chiqadi. Buni 1840-yilda German Gess aniqlagan. Oziq-ovqat kaloriyasi ham shu qonun yordamida, maxsus idishda (kalorimetrda) yoqib o'lchanadi.</p>
  <p>Unda nega ba'zi «sovuq» reaksiyalar o'z-o'zidan ketaveradi? Chunki tabiatda ikkinchi omil ham bor: tarqalishga, tartibsizlikka moyillik (entropiya). Karbamid eriganda issiqlik yutilsa ham, zarralar suvga tarqalib, shu ikkinchi omil yutib chiqadi.</p>`},
 {lbl:X, h:"Do'st va himoyachi", html:`
  <p>Ohak olovsiz qaynadi, karbamid muzdek qildi. Bog' uzilsa energiya kerak, bog' hosil bo'lsa energiya chiqadi. Issiq va sovuq — shu ikki sonning farqi.</p>
  <p>Olov ham, sovuq ham O'zining askari bo'lgan, do'stlarini himoya qiluvchi Zotning ismi:</p>
  ${NM(9)}
  ${AR("اللَّهُ وَلِيُّ الَّذِينَ آمَنُوا يُخْرِجُهُم مِّنَ الظُّلُمَاتِ إِلَى النُّورِ")}
  <p><b>Ma'nosi:</b> Alloh iymon keltirganlarning do'sti va himoyachisidir. Ularni zulmatlardan nurga chiqaradi. <span class="src">— Baqara, 257</span></p>
  <p>Bugun gazni yoqayotganda eslang: qo'lingizda millionlab yil saqlangan quyosh nuri bor va u sizga itoat qilyapti.</p>`}
 ],
 quiz:[
  {q:"Ekzotermik reaksiya qanday reaksiya?", o:["Issiqlik chiqaradigan","Issiqlik yutadigan","Faqat suvda boradigan","Rang o'zgartiradigan"], a:0},
  {q:"Energiya qachon ajraladi?", o:["Bog' uzilganda","Bog' hosil bo'lganda","Atom bo'linganda","Modda sovutilganda"], a:1},
  {q:"Karbamid suvda eriganda stakan nega soviydi?", o:["Karbamid muzdan qilingan","Eritish uchun atrofdan issiqlik olinadi","Suv bug'lanadi","Havo sovuq bo'lgani uchun"], a:1},
  {q:"Nonni yoqish va tanada hazm qilishda ajralgan umumiy energiya qanday?", o:["Yoqishda ancha ko'p","Hazmda ancha ko'p","Bir xil","Solishtirib bo'lmaydi"], a:2},
  {q:"«Ey olov! Ibrohimga salqin va omonlik bo'l» — qaysi oyat?", o:["Baqara, 257","Anbiyo, 69","Yosin, 80","Hijr, 23"], a:1}],
 think:"Bir kunda uchratgan issiqlik beruvchi va issiqlik oluvchi jarayonlardan uchtadan yozing."
};
E[9]={ sim:{after:1,id:'kHeat'}, share:{quote:"Olov kuydirishi ham itoat, kuydirmasligi ham itoat.", ar:"قُلْنَا يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَىٰ إِبْرَاهِيمَ", mean:"«Ey olov! Ibrohimga salqin va omonlik bo'l» — Anbiyo, 69"} };

// ================= 10-dars =================
L[10]={ title:"Reaksiya tezligi", parts:[
 {lbl:B1, h:"Bir xil modda, ikki xil taqdir", html:`
  <p>Bir qop unni gulxanga qo'ysangiz, u arang tutab, qorayadi. Lekin o'sha un havoda mayda chang bo'lib yoyilgan bo'lsa-chi? 1878-yil may oyida AQShning Minneapolis shahrida o'sha paytdagi dunyoning eng yirik un tegirmonlaridan biri bir lahzada havoga uchdi. O'n sakkiz kishi halok bo'ldi. Portlagan narsa porox emas, <b>un changi</b> edi.</p>
  <p>Modda ham, reaksiya ham bir xil: un kislorod bilan qo'shiladi. Farq faqat <b>tezlikda</b>. Biri soatlab, ikkinchisi soniyaning yuzdan birida. Tezlikni nima boshqaradi?</p>`},
 {lbl:KI, h:"To'qnashuv shart", html:`
  <p>Ikki zarra reaksiyaga kirishishi uchun avvalo <b>to'qnashishi</b> kerak. Lekin bu ham yetarli emas. Havodagi kislorod va yog'och molekulalari hozir ham har soniyada milliardlab marta to'qnashyapti, stolingiz esa yonmayapti. Chunki to'qnashuv <b>yetarlicha kuchli</b> bo'lishi va zarralar to'g'ri tomoni bilan urilishi shart. O'sha eng kam zarur energiya <b>faollanish energiyasi</b> deyiladi. Gugurt aynan shu «birinchi turtki»ni beradi.</p>
  <p>Demak, tezlikni to'rt yo'l bilan oshirish mumkin:</p>
  <ul><li><b>Qizdirish</b> — zarralar tezroq uradi. Ko'p reaksiyalar har 10 darajada taxminan 2–3 marta tezlashadi.</li><li><b>Quyuqlashtirish</b> — zarralar ko'p bo'lsa, to'qnashuv ham ko'p.</li><li><b>Maydalash</b> — faqat yuzadagi zarralar uchrasha oladi. Un changida deyarli hammasi yuzada.</li><li><b>Katalizator</b> — yo'lni osonlashtirish. Keyingi darsda.</li></ul>
  <p>Tajribada harorat va zarralar sonini o'zgartirib, reaksiyalarni sanang.</p>`},
 {lbl:KI, h:"Muzlatgich, qozon va tish", html:`
  <p>Harorat oshganda to'qnashuvlar ozgina ko'paydi, <b>natijalisi</b> esa keskin ko'paydi. Muzlatgichning siri ham shu: 4 darajada sutni buzadigan reaksiyalar va mikroblar xona haroratidagidan bir necha barobar sekin ishlaydi. Muzlatgich vaqtni to'xtatmaydi, sekinlashtiradi. Bosim qozonida esa suv 100 emas, taxminan 120 darajada qaynaydi va go'sht uch-to'rt marta tez pishadi.</p>
  <p>O'tinni maydalab yoqamiz, qandning kukunini tezroq eritamiz, ovqatni yaxshi chaynaymiz — hammasi bitta qoida: yuza qancha katta bo'lsa, ish shuncha tez. ${BL(21,"Hazm darsida")} ichak yuzasi mayda tukchalar bilan qanday kattalashtirilganini ko'rgan edik.</p>
  <p>Isitma ham reaksiyalarni tezlashtiradi. Tanada harorat 37 darajadan atigi to'rt-besh darajaga oshsa, hayot xavf ostida qoladi. Hamma narsa o'z tezligida bo'lishi shart.</p>
  <p class="note">Xavfsizlik: un, shakar kukuni yoki yog'och changini olov yaqinida sochmang. Bu tajriba emas, xavf.</p>`},
 {lbl:CH, h:"Shoshmaydigan olam", html:`
  <p>Kislorod va yog'och bir-biriga tegib turibdi, umumiy hisobda yonish «foydali». Shunda ham o'rmonlar yuz yillab turadi, kitoblar kutubxonada saqlanadi, siz ham o'z-o'zingizdan yonib ketmaysiz. Buni faollanish energiyasi degan bitta «to'siq» ushlab turibdi. To'siq bo'lmaganida, kislorodli sayyorada hech qanday hayot bo'lmasdi. Balandroq bo'lganida esa na olov yoqa olar, na ovqat hazm qila olar edik.</p>
  <p>Biz esa shoshamiz: natija darrov chiqsa, duo darrov ijobat bo'lsa, bola darrov ulg'aysa deymiz. Qur'on inson tabiatini bir og'iz so'z bilan aytadi:</p>
  ${AR("وَيَدْعُ الْإِنسَانُ بِالشَّرِّ دُعَاءَهُ بِالْخَيْرِ ۖ وَكَانَ الْإِنسَانُ عَجُولًا")}
  <p><b>Ma'nosi:</b> Inson yaxshilikni so'ragandek, (shoshib) yomonlikni ham so'rab qo'yadi. Inson juda shoshqaloqdir. <span class="src">— Isro, 11</span></p>
  <p>Tabiatda esa har bir reaksiyaning o'z sur'ati bor. Olma bir kechada pishmaydi va shuning uchun shirin.</p>`},
 {lbl:D, h:"Tezliklar olami", deep:true, html:`
  <p>Reaksiyalar tezligi aql bovar qilmas darajada xilma-xil. Avtomobil xavfsizlik yostig'i soniyaning o'ttizdan birida gazga to'ladi. Kislota va ishqor deyarli bir zumda qo'shiladi. Temirning zanglashi yillar, ohaktoshdan g'or hosil bo'lishi o'n minglab yillar oladi. Olmos esa oddiy sharoitda grafitga aylanishi kerak, lekin buni hech kim hech qachon ko'rmagan: shunchalik sekin.</p>
  <p>Haroratning ta'sirini 1889-yilda shved olimi Svante Arrenius formulaga soldi. Uning ma'nosi sodda: harorat ozgina oshsa ham, «to'siqdan oshib o'ta oladigan» tez zarralar soni keskin ko'payadi. Shuning uchun gulxan bir yonib olsa, o'zini o'zi qizdirib, davom etaveradi.</p>
  <p>Eng tez jarayonlarni kuzatish uchun olimlar soniyaning kvadrilliondan bir qismi davom etadigan lazer chaqnashidan foydalanadi. Bu usul uchun Ahmad Zuvayl (Zewail) 1999-yilda kimyo bo'yicha Nobel mukofotini oldi. U kimyo bo'yicha bu mukofotni olgan birinchi arab va musulmon olim edi.</p>`},
 {lbl:X, h:"Muhlat beruvchi", html:`
  <p>Un sekin tutashi ham, bir lahzada portlashi ham mumkin. Tezlikni to'qnashuvlar soni va kuchi hal qiladi, faollanish energiyasi esa olamni bir zumda yonib ketishdan saqlaydi.</p>
  <p>Har narsa darhol javobini olganida, bizning ahvolimiz nima bo'lardi? Qodir bo'la turib shoshilmaydigan, tuzalishga vaqt beradigan Zotning ismi:</p>
  ${NM(10)}
  ${AR("وَلَوْ يُؤَاخِذُ اللَّهُ النَّاسَ بِمَا كَسَبُوا مَا تَرَكَ عَلَىٰ ظَهْرِهَا مِن دَابَّةٍ وَلَٰكِن يُؤَخِّرُهُمْ إِلَىٰ أَجَلٍ مُّسَمًّى")}
  <p><b>Ma'nosi:</b> Agar Alloh odamlarni qilganlari uchun (darhol) jazolaganida, yer yuzida biror jonzotni qoldirmas edi. Lekin U ularni belgilangan muddatgacha kechiktiradi. <span class="src">— Fotir, 45</span></p>
  <p>Bugun kimgadir jahlingiz chiqsa, reaksiyani sekinlashtiring: haroratni tushiring, ya'ni jim turing, bir qultum suv iching.</p>`}
 ],
 quiz:[
  {q:"Un changi nega undan tez yonadi?", o:["Tarkibi boshqa","Yuzasi juda katta, kislorod bilan ko'p uchrashadi","U issiqroq","U yengilroq"], a:1},
  {q:"Faollanish energiyasi nima?", o:["Reaksiyada chiqqan issiqlik","Reaksiya boshlanishi uchun kerakli eng kam energiya","Zarra og'irligi","Elektr toki"], a:1},
  {q:"Harorat 10 darajaga oshsa, ko'p reaksiyalar taxminan…", o:["to'xtaydi","2–3 marta tezlashadi","100 marta tezlashadi","sekinlashadi"], a:1},
  {q:"Muzlatgich ovqatni nega saqlaydi?", o:["Reaksiyalarni sekinlashtiradi","Mikroblarni butunlay yo'q qiladi","Vaqtni to'xtatadi","Kislorodni so'rib oladi"], a:0},
  {q:"«Inson juda shoshqaloqdir» — qaysi oyat?", o:["Isro, 11","Fotir, 45","Asr, 2","Anbiyo, 69"], a:0}],
 think:"Hayotingizda sekin borayotgan, lekin sekinligi foydali bo'lgan bir jarayonni yozing."
};
E[10]={ sim:{after:1,id:'kRate'}, share:{quote:"Olma bir kechada pishmaydi va shuning uchun shirin.", ar:"وَكَانَ الْإِنسَانُ عَجُولًا", mean:"«Inson juda shoshqaloqdir» — Isro, 11"} };

// ================= 11-dars =================
L[11]={ title:"Katalizator", parts:[
 {lbl:B1, h:"Gugurtsiz alanga", html:`
  <p>1823-yilda nemis kimyogari Yohann Dyobereyner g'ovak platina bo'lagiga sovuq vodorod gazini yo'naltirdi. Hech kim olov yoqmagan edi. Metall birdan cho'g'lanib ketdi va vodorod havoda alanga oldi. Dyobereyner platinani tekshirdi: u na kamaygan, na o'zgargan edi. Bugun ham, ertaga ham, ming marta takrorlasa ham — platina o'sha-o'sha.</p>
  <p>Nahotki modda ishga qatnashsa-yu, o'zi sarflanmasa? Xuddi to'yda hammani tanishtirib, o'zi chetda qoladigan sovchidek.</p>`},
 {lbl:KI, h:"Tog' ustidan emas, tunnel orqali", html:`
  <p>O'tgan darsda reaksiya boshlanishi uchun <b>faollanish energiyasi</b> degan to'siqdan oshish kerakligini ko'rdik. Tasavvur qiling, ikki qishloq orasida baland dovon bor. Dovondan faqat eng baquvvatlar o'tadi. Kimdir tog'ni teshib, <b>tunnel</b> ochsa-chi? Qishloqlar o'sha joyda, masofa ham o'sha, lekin endi hamma o'ta oladi.</p>
  <p><b>Katalizator</b> — shu tunnel. U reaksiyaga boshqa, pastroq yo'l ochadi: molekulalarni o'z yuzasida ushlab, bir-biriga to'g'ri tomoni bilan yaqinlashtiradi, eski bog'ni bo'shashtiradi. Mahsulot chiqib ketgach, o'zi avvalgi holiga qaytib, keyingisini kutadi. U reaksiyaning na natijasini, na umumiy issiqligini o'zgartiradi, faqat <b>yo'lini va tezligini</b>.</p>
  <p>Tajribada zarralar tepalikdan oshishga urinyapti. Katalizatorni qo'shib, farqni ko'ring.</p>`},
 {lbl:KI, h:"Katalizatorsiz bir kun ham yo'q", html:`
  <p>Avtomobil quvuridagi maxsus qutichada juda oz platina, palladiy va rodiy bor. Undan o'tgan zaharli is gazi karbonat angidridga, azot oksidlari zararsiz azotga aylanadi. Bir necha gramm metall yuz ming kilometrlab xizmat qiladi. O'g'it, benzin, margarin, dori — kimyo sanoati mahsulotlarining katta qismi biror katalizator yordamida olinadi.</p>
  <p>Lekin eng mohir katalizatorlar sizning ichingizda: ular <b>fermentlar</b> deyiladi (${BL(4,"oqsillar darsi")}). Jarohatga vodorod peroksid tomizsangiz, ko'piradi. Buni qondagi <b>katalaza</b> qiladi: uning bitta molekulasi soniyasiga millionlab peroksid molekulasini suv va kislorodga parchalaydi. Siydikchil (mochevina) suvda o'zicha parchalanishi uchun o'nlab yil kerak, ureaza fermenti bilan esa soniyaning mayda ulushi yetadi.</p>
  <p>Fermentlar bo'lmasa, bitta non burdasini hazm qilish uchun umringiz yetmasdi.</p>`},
 {lbl:CH, h:"Osonlashtirilgan yo'l", html:`
  <p>Kimyogarlar katalizatorni ko'pincha uzoq sinovlar bilan topadi: o'g'it uchun temirli katalizatorni qidirishda minglab aralashma tekshirilgan. Bitta hujayrada esa minglab ferment bor, har biri o'z reaksiyasiga kalit qulfdek mos. Ularning paydo bo'lish yo'lini biologiya o'rganadi. Bizni esa boshqa narsa o'ylantiradi: olamda qiyin ish uchun <b>oson yo'l</b> ham qo'yib qo'yilgan.</p>
  ${AR("فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا")}
  <p><b>Ma'nosi:</b> Albatta, qiyinchilik bilan birga yengillik bor. Albatta, qiyinchilik bilan birga yengillik bor. <span class="src">— Sharh, 5–6</span></p>
  <p>E'tibor bering: «qiyinchilikdan keyin» emas, «<b>bilan birga</b>» deyilgan. Tunnel ham dovondan keyin emas, aynan dovonning ichida ochiladi. Oyat kimyo haqida emas, lekin olamda ham, hayotda ham bir xil odat ko'rinadi.</p>`},
 {lbl:D, h:"Teshik, zahar va oltin", deep:true, html:`
  <p>Katalizator yuzasida ishlaydi, shuning uchun uni g'ovak qilib yasashadi: bir gramm yaxshi katalizatorning ichki yuzasi yuzlab kvadrat metr, ya'ni tennis maydonicha bo'lishi mumkin.</p>
  <p>Katalizatorni «zaharlash» ham mumkin: qo'rg'oshin yoki oltingugurt uning faol joylariga yopishib, ishdan chiqaradi. Benzinga qo'rg'oshin qo'shish to'xtatilishining bir sababi shu, asosiysi esa uning bolalar miyasiga zarari edi. Ko'p zaharlar odamga ham xuddi shunday ta'sir qiladi: fermentning faol joyini band qilib qo'yadi.</p>
  <p>Oltin yuz yillab «eng befarq metall» deb hisoblangan. 1980-yillarda esa bir necha nanometrlik oltin zarralari ajoyib katalizator ekani ma'lum bo'ldi: ular is gazini sovuqda ham zararsizlantiradi. «Katalizator» atamasini 1835-yilda shved olimi Berselius kiritgan.</p>`},
 {lbl:X, h:"Ozga ko'p beruvchi", html:`
  <p>Bir chimdim platina olov yoqdi va o'zi o'zgarmadi. Katalizator tog'ni pasaytirmaydi, tunnel ochadi. Tanangizdagi minglab ferment har lahza shu ishni qilyapti.</p>
  <p>Ozgina narsa ulkan natijaga sabab bo'ladi. Oz amalga ko'p ajr beruvchi Zotning ismi:</p>
  ${NM(11)}
  ${AR("لِيُوَفِّيَهُمْ أُجُورَهُمْ وَيَزِيدَهُم مِّن فَضْلِهِ ۚ إِنَّهُ غَفُورٌ شَكُورٌ")}
  <p><b>Ma'nosi:</b> (Alloh) ularning ajrlarini to'liq beradi va O'z fazlidan yana ziyoda qiladi. Albatta, U kechiruvchi va oz amalga ko'p ajr beruvchidir. <span class="src">— Fotir, 30</span></p>
  <p>Payg'ambarimiz (sollallohu alayhi vasallam): «Yaxshilikka yo'l ko'rsatgan kishi uni qilgan kabidir», deganlar (Muslim, 1893-hadis mazmuni). Bugun birovning yaxshi ishiga «katalizator» bo'ling: siz sarflanmaysiz, ajringiz esa to'liq.</p>`}
 ],
 quiz:[
  {q:"Katalizator nima qiladi?", o:["Reaksiyada tugab ketadi","Reaksiyaga osonroq yo'l ochib, tezlashtiradi","Issiqlikni ko'paytiradi","Mahsulotni o'zgartiradi"], a:1},
  {q:"Reaksiya tugagach katalizator bilan nima bo'ladi?", o:["Yo'qoladi","Avvalgi holiga qaytadi","Gazga aylanadi","Mahsulotga aylanadi"], a:1},
  {q:"Tanadagi katalizatorlar nima deyiladi?", o:["Vitaminlar","Fermentlar","Gormonlar","Minerallar"], a:1},
  {q:"Jarohatga vodorod peroksid tomizilganda nega ko'piradi?", o:["Mikroblar yorilgani uchun","Katalaza uni suv va kislorodga parchalaydi","Suv qaynaydi","Sovun hosil bo'ladi"], a:1},
  {q:"«Albatta, qiyinchilik bilan birga yengillik bor» — qaysi sura?", o:["Sharh","Fotir","Asr","A'lo"], a:0}],
 think:"Hayotingizda sizga «katalizator» bo'lgan, ya'ni ozgina so'zi yoki yordami bilan katta yo'l ochgan odam kim? Unga minnatdorchilik bildirdingizmi?"
};
E[11]={ sim:{after:1,id:'kCatal'}, share:{quote:"Tunnel dovondan keyin emas, dovonning ichida ochiladi.", ar:"إِنَّ مَعَ الْعُسْرِ يُسْرًا", mean:"«Albatta, qiyinchilik bilan birga yengillik bor» — Sharh, 6"} };

// ================= 12-dars =================
L[12]={ title:"Kimyoviy muvozanat", parts:[
 {lbl:B1, h:"Tosh gullaydigan g'or", html:`
  <p>Ohaktosh g'orlariga kirsangiz, shiftdan osilib turgan tosh sumalaklarni ko'rasiz: <b>stalaktitlar</b>. Ularni hech kim yo'nmagan. Yomg'ir suvi tuproqdan karbonat angidrid yig'ib, ohaktoshni ozgina eritadi va yoriqdan sizib tushadi. G'or havosida gaz chiqib ketadi va erigan tosh yana <b>toshga qaytadi</b>. Bir tomchi — bir zarra. Bir santimetr uchun yuz yilcha vaqt.</p>
  <p>Demak, ayni bir reaksiya tepada toshni eritdi, pastda esa uni qayta yasadi. Reaksiya orqaga ham yura olar ekan!</p>`},
 {lbl:KI, h:"To'xtagan emas, tenglashgan", html:`
  <p>Yonish kabi reaksiyalar amalda bir tomonga boradi. Lekin ko'p reaksiyalar <b>qaytar</b>: ikki tomonga ham yura oladi. Buni qo'sh strelka bilan yozamiz:</p>
  <div class="formula">CaCO₃ + CO₂ + H₂O ⇌ Ca(HCO₃)₂</div>
  <p>Eshigi ochiq do'konni tasavvur qiling. Ertalab hamma kiradi, chiqadigan yo'q. Odam ko'paygan sari chiquvchilar ham ko'payadi. Bir payt kelib, daqiqasiga o'n kishi kirib, o'n kishi chiqadi. Ichkaridagi odam soni o'zgarmaydi, lekin hech kim qotib turgan ham emas. Kimyoviy <b>muvozanat</b> aynan shunday: ikki qarama-qarshi reaksiya <b>bir xil tezlikda</b> ketadi. Tashqaridan tinch, ichkarida esa to'xtovsiz harakat.</p>
  <p>Muvozanatni buzsangiz-chi? 1884-yilda fransuz olimi Le Shatelye qoidani topdi: <b>tizimga ta'sir qilsangiz, u o'sha ta'sirni kamaytiradigan tomonga siljiydi</b>. Modda qo'shsangiz — uni sarflaydi, olib tashlasangiz — o'rnini to'ldiradi. Sinab ko'ring.</p>`},
 {lbl:KI, h:"Gazli suvdan qoningizgacha", html:`
  <p>Tajribadagi tizim har safar yangi muvozanat topdi. Gazli suv ham shunday: yopiq shishada gaz bosim ostida suvda erib turadi. Qopqoqni ochsangiz, bosim tushadi va muvozanat gaz chiqish tomonga suriladi — pufakchalar.</p>
  <p>Eng muhim misol esa qoningizda. Qizil qon tanachasidagi <b>gemoglobin</b> kislorod bilan qaytar bog'lanadi. O'pkada kislorod ko'p — muvozanat «ushlab ol» tomonga suriladi. Mushakda kislorod oz, karbonat angidrid ko'p — muvozanat «qo'yib yubor» tomonga suriladi. Bitta molekula, bitta reaksiya, faqat joyi boshqa, va u aynan kerakli yerda oladi, kerakli yerda beradi (${BL(19,"qon va tomirlar")} darsi).</p>
  <p>Is gazi (CO) nega o'ldiradi? Chunki u gemoglobin bilan kisloroddan ikki yuz martadan ortiq mustahkam bog'lanadi va muvozanat bir tomonda qotib qoladi. Qishda pechkali xonada mo'ri va shamollatishni tekshirish shuning uchun hayot-mamot masalasi.</p>`},
 {lbl:CH, h:"Tortib o'lchangan", html:`
  <p>Bog'lanish biroz kuchliroq bo'lganida, gemoglobin kislorodni mushakka bermay olib yurar edi. Biroz kuchsizroq bo'lganida, o'pkadan ola olmasdi. Kimyo bu kuchni o'lchaydi va nega shunday ekanini oqsil shaklidan tushuntiradi. Lekin olish va berish orasidagi shu nozik nuqtani ko'rgan odam beixtiyor «o'lchangan» deb qo'yadi.</p>
  <p>Qur'on yer va undagi narsalar haqida aynan tarozi so'zini ishlatadi:</p>
  ${AR("وَالْأَرْضَ مَدَدْنَاهَا وَأَلْقَيْنَا فِيهَا رَوَاسِيَ وَأَنبَتْنَا فِيهَا مِن كُلِّ شَيْءٍ مَّوْزُونٍ")}
  <p><b>Ma'nosi:</b> Yerni yoyib qo'ydik, unga mustahkam tog'larni o'rnatdik va unda tortib o'lchangan har bir narsadan o'stirdik. <span class="src">— Hijr, 19</span></p>
  <p>«Mavzun» — tarozida tortilgan, o'z me'yorida bo'lgan. Mufassirlar buni «hikmat va o'lchov bilan belgilangan» deb izohlagan.</p>`},
 {lbl:D, h:"Muvozanat va non", deep:true, html:`
  <p>Azot va vodoroddan ammiak olish reaksiyasi ham qaytar:</p>
  <div class="formula">N₂ + 3 H₂ ⇌ 2 NH₃ + issiqlik</div>
  <p>Chapda to'rt molekula gaz, o'ngda ikkita. Le Shatelye qoidasiga ko'ra yuqori bosim o'ngga suradi, issiqlik esa chapga. Demak, sovuqda qilish foydali, lekin sovuqda reaksiya juda sekin (10-dars). Fris Gaber va Karl Bosh yechimni topdi: 200 atmosfera atrofida bosim, 400–500 daraja harorat, temirli katalizator va ammiakni to'xtovsiz <b>olib turish</b>, shunda tizim yangisini yasayveradi. Bugun dunyo aholisining yarmiga yaqini shu yo'l bilan olingan o'g'itda yetishtirilgan ovqatni yeydi (35-dars).</p>
  <p>Katalizator muvozanatning o'zini siljitmaydi: u oldinga ham, orqaga ham bir xil tezlashtiradi, faqat muvozanatga tezroq yetkazadi.</p>`},
 {lbl:X, h:"Tortib oladi va kengaytiradi", html:`
  <p>G'ordagi tosh eriydi va qaytadan toshga aylanadi. Muvozanat — to'xtash emas, ikki harakatning tengligi. Tizim buzilsa, o'zini qayta tiklashga siljiydi.</p>
  <p>Hayotda ham shunday paytlar bor: bir eshik torayadi, boshqasi kengayadi. Hikmat bilan tortib oluvchi va kengaytiruvchi Zotning ismi:</p>
  ${NM(12)}
  ${AR("وَاللَّهُ يَقْبِضُ وَيَبْسُطُ وَإِلَيْهِ تُرْجَعُونَ")}
  <p><b>Ma'nosi:</b> Alloh toraytiradi va kengaytiradi. Unga qaytarilasiz. <span class="src">— Baqara, 245</span></p>
  <p>Ulamolar Al-Qobid va Al-Bosit ismlarini birga zikr qilishni afzal ko'rgan: biri ikkinchisisiz to'liq tushunilmaydi. Nafasingiz ham shunday: torayadi va kengayadi, va shu tufayli tiriksiz.</p>`}
 ],
 quiz:[
  {q:"Kimyoviy muvozanatda nima bo'ladi?", o:["Reaksiya butunlay to'xtaydi","Ikki tomonga reaksiya bir xil tezlikda ketadi","Hamma modda tugaydi","Harorat nolga tushadi"], a:1},
  {q:"Le Shatelye qoidasiga ko'ra tizimga modda qo'shsangiz, u…", o:["portlaydi","qo'shilganini sarflaydigan tomonga siljiydi","o'zgarmaydi","muzlaydi"], a:1},
  {q:"Gemoglobin kislorodni qayerda bo'shatadi?", o:["Kislorod ko'p joyda — o'pkada","Kislorod oz joyda — mushak va to'qimalarda","Faqat yurakda","Hech qayerda"], a:1},
  {q:"Is gazi nega xavfli?", o:["Juda issiq","Gemoglobinga kisloroddan ancha mustahkam bog'lanadi","Og'ir gaz","Hidi yomon"], a:1},
  {q:"«Unda tortib o'lchangan har bir narsadan o'stirdik» — qaysi oyat?", o:["Hijr, 19","Baqara, 245","Hijr, 21","Rahmon, 7"], a:0}],
 think:"Hayotingizda hozir nima «torayib», nima «kengayib» turibdi? Ikkalasini yonma-yon yozib ko'ring."
};
E[12]={ sim:{after:1,id:'kEquil'}, share:{quote:"Muvozanat — to'xtash emas. Ikki harakatning tengligi.", ar:"وَاللَّهُ يَقْبِضُ وَيَبْسُطُ", mean:"«Alloh toraytiradi va kengaytiradi» — Baqara, 245"} };

// ================= 13-dars =================
L[13]={ title:"Olov va zang", parts:[
 {lbl:B1, h:"Minorani yeyayotgan olov", html:`
  <p>Parijdagi Eyfel minorasi yetti ming tonnadan ortiq temirdan qurilgan. Taxminan har yetti yilda uni tepadan pastgacha qayta bo'yashadi va har safar olmish tonna bo'yoq ketadi. Bo'yashni to'xtatishsa nima bo'ladi? Minora yonib ketadi. Faqat juda sekin, alangasiz va tutunsiz.</p>
  <p>Gulxandagi alanga bilan eski mixdagi <b>zang</b> — aslida bitta reaksiyaning ikki tezligi. Ikkisida ham modda kislorod bilan qo'shiladi. Biri daqiqalarda, ikkinchisi yillarda.</p>`},
 {lbl:KI, h:"Elektronni kim oldi?", html:`
  <p>Kislorod bilan qo'shilish <b>oksidlanish</b> deb ataladi. 4-darsda kislorodga ikkita elektron yetishmasligini ko'rgan edik, u ularni boshqalardan tortib oladi. Keyinchalik kimyogarlar tushunchani kengaytirdi: elektron <b>bergan</b> modda oksidlanadi, <b>olgani</b> esa qaytariladi. Bu ikkisi doim birga: kimdir bermasa, hech kim ololmaydi. Shuning uchun bunday reaksiyalar <b>oksidlanish-qaytarilish</b> deyiladi. Batareya, zang, olov, nafas — hammasi shu oilaga kiradi.</p>
  <p>Temirning zanglashi uchun ikki narsa <b>birga</b> kerak: kislorod va suv.</p>
  <div class="formula">4 Fe + 3 O₂ + suv → zang (Fe₂O₃ · suv)</div>
  <p>Suvda tuz bo'lsa, elektronlar yo'li ochiladi va zang tezlashadi: dengiz bo'yidagi, qishda tuz sepilgan yo'ldagi mashinalar shuning uchun tez chiriydi. Zang temirdan hajmi kattaroq va g'ovak, u ko'chib tushadi va ostidagi yangi temirni ochib beradi. Tajribada mixga turli sharoit yarating.</p>`},
 {lbl:KI, h:"Himoya qiladigan zang", html:`
  <p>Bo'yoq va moy kislorod bilan suvni to'sadi. Rux qoplama (tunuka chelak) esa yanada aqlliroq himoya: rux elektronni temirdan osonroq beradi, shuning uchun tirnalgan joyda ham temir o'rniga o'zi oksidlanadi. U o'zini qurbon qiladi.</p>
  <p>Alyuminiy ham havoda bir zumda oksidlanadi. Lekin uning «zangi» yupqa, zich va shaffof parda bo'lib yopishadi va ichkarini qo'riqlaydi. Zanglamaydigan po'latdagi xrom ham shunday qiladi. Mis esa yillar o'tib yashil libos kiyadi. Bir xil jarayon, bir metallni yeydi, boshqasini himoya qiladi.</p>
  <p>Kesilgan olmaning qorayishi ham oksidlanish. Limon tomizsangiz, sekinlashadi: undagi C vitamini kislorodga elektronini o'zi beradi. «Antioksidant» degani shu.</p>
  <p class="note">Xavfsizlik: olovga uch narsa kerak — yoqilg'i, kislorod va issiqlik. Birini olsangiz, o'chadi. Yonayotgan yog'ga hech qachon suv sepmang: suv bir zumda bug'lanib, yonayotgan yog'ni sochib yuboradi. Gazni o'chirib, qozonni qopqoq bilan yoping. Yong'inda 101 yoki 112 ga qo'ng'iroq qiling.</p>`},
 {lbl:CH, h:"Qalb zangi", html:`
  <p>Zangning eng xavfli tomoni — uning sekinligi. Bir kunda hech narsa ko'rinmaydi. Bir oyda sarg'ish dog'. O'n yilda esa ko'prik qulaydi. Dunyo iqtisodi har yili korroziyadan daromadining uch foizdan ortig'ini yo'qotadi.</p>
  <p>Qur'on odamning ichida ham shunga o'xshash jarayon bo'lishini aytadi va arabchada aynan qoplab oluvchi zang, kir ma'nosini beradigan so'zni ishlatadi:</p>
  ${AR("كَلَّا ۖ بَلْ ۜ رَانَ عَلَىٰ قُلُوبِهِم مَّا كَانُوا يَكْسِبُونَ")}
  <p><b>Ma'nosi:</b> Yo'q! Balki qilib yurgan ishlari qalblarini (zangdek) qoplab olgan. <span class="src">— Mutaffifun, 14</span></p>
  <p>Payg'ambarimiz (sollallohu alayhi vasallam) buni shunday tushuntirganlar: banda bir gunoh qilsa, qalbiga qora nuqta tushadi. Uni tashlab, istig'for va tavba qilsa, qalbi sayqallanadi. Qaytarsa, nuqta kattalashib, qalbini qoplab oladi. «Mana shu — Alloh aytgan <i>ron</i>dir» (Termiziy, 3334-hadis mazmuni).</p>
  <p>Kimyogar zangni ikki yo'l bilan yengadi: oldini oladi va o'z vaqtida tozalaydi. Qalbga ham boshqa yo'l yo'q.</p>`},
 {lbl:D, h:"O'n olti asr zanglamagan ustun", deep:true, html:`
  <p>Hindistonning Dehli shahrida, qadimiy Qutb masjidi hovlisida yetti metrlik temir ustun bor. U taxminan 1600 yil oldin quyilgan va ochiq havoda turibdi, lekin deyarli zanglamagan. Olimlar sababini topdi: qadimgi ustalarning temirida fosfor ko'p qolgan va u yuzada zich himoya pardasini hosil qilgan. Quruqroq iqlim ham yordam bergan.</p>
  <p>Oksidlanishning teskarisi — <b>qaytarilish</b> insoniyat tarixini o'zgartirgan: rudadagi temir ham aslida zang. Domna pechida ko'mir kisloroddan «kuchliroq» bo'lib, uni tortib oladi va toza temir qoladi. Biz temirni katta mehnat bilan zangdan ajratib olamiz, tabiat esa uni sekin-asta zangga qaytaradi (20-dars).</p>
  <p>Nafas olish ham boshqariladigan oksidlanish: qandning elektronlari qadam-baqadam kislorodga o'tadi. Kislorod bizni tirik tutadi va ayni paytda sekin «zanglatadi» ham; ${BL(39,"qarish")}ning bir sababi shu.</p>`},
 {lbl:X, h:"Qayta sayqallovchi", html:`
  <p>Olov — tez, zang — sekin oksidlanish. Birovga elektron yetishmaydi, birov beradi. Himoya qilinmagan temir jimgina yemiriladi, vaqtida tozalangani esa asrlab turadi.</p>
  <p>Shu bilan ikkinchi bo'lim tugadi. Temirni bir marta tozalab qo'yish yetmaydi, qalbni ham. Lekin eshik har safar ochiq, chunki bandasi necha marta qaytsa, shuncha marta qabul qiladigan Zotning ismi:</p>
  ${NM(13)}
  ${AR("أَلَمْ يَعْلَمُوا أَنَّ اللَّهَ هُوَ يَقْبَلُ التَّوْبَةَ عَنْ عِبَادِهِ وَيَأْخُذُ الصَّدَقَاتِ وَأَنَّ اللَّهَ هُوَ التَّوَّابُ الرَّحِيمُ")}
  <p><b>Ma'nosi:</b> Alloh bandalaridan tavbani qabul qilishini, sadaqalarni olishini va Alloh tavbalarni ko'p qabul qiluvchi, rahmli Zot ekanini bilmaydilarmi? <span class="src">— Tavba, 104</span></p>
  <p>Bugun uyda bitta zanglagan narsani tozalang va shu asnoda «astag'firulloh» deng. Ikki sayqal birga bo'lsin.</p>`}
 ],
 quiz:[
  {q:"Zang va olovning umumiyligi nima?", o:["Ikkalasi ham sovuq","Ikkalasi ham oksidlanish","Ikkalasi ham temirda bo'ladi","Umumiyligi yo'q"], a:1},
  {q:"Temir zanglashi uchun nima kerak?", o:["Faqat suv","Faqat kislorod","Kislorod va suv birga","Quyosh nuri"], a:2},
  {q:"Rux qoplama temirni qanday himoya qiladi?", o:["Temirdan osonroq elektron berib, o'zi oksidlanadi","Temirni sovitadi","Suvni bug'latadi","Rangini o'zgartiradi"], a:0},
  {q:"Yonayotgan yog'ni qanday o'chirish kerak?", o:["Suv sepib","Qopqoq bilan yopib, gazni o'chirib","Puflab","Tashqariga olib chiqib"], a:1},
  {q:"«Qilib yurgan ishlari qalblarini qoplab olgan» — qaysi sura?", o:["Mutaffifun","Tavba","Hijr","Sharh"], a:0}],
 think:"Sizda sekin «zanglayotgan» nima bor: odat, munosabat, bilim? Uni bu hafta qanday tozalaysiz?"
};
E[13]={ sim:{after:1,id:'kRust'}, share:{quote:"Zang bir kunda ko'rinmaydi. Qalb zangi ham.", ar:"بَلْ ۜ رَانَ عَلَىٰ قُلُوبِهِم مَّا كَانُوا يَكْسِبُونَ", mean:"«Qilib yurgan ishlari qalblarini qoplab olgan» — Mutaffifun, 14"} };

Object.assign(KIM.KEY,{
 7:"Reaksiyada atomlar yo'qolmaydi ham, paydo ham bo'lmaydi; tenglama — ularning halol hisobi.",
 8:"Mol — zarralarning «dastasi»: modda massasini tortib, uning zarralarini sanab olamiz.",
 9:"Bog'ni uzish energiya oladi, bog' hosil bo'lishi energiya beradi; issiq yoki sovuq — shu ikkisining farqi.",
 10:"Reaksiya tezligini to'qnashuvlar soni va kuchi belgilaydi; faollanish energiyasi olamni bir zumda yonib ketishdan saqlaydi.",
 11:"Katalizator sarflanmasdan reaksiyaga osonroq yo'l ochadi; tanamizdagi fermentlar ham katalizator.",
 12:"Muvozanatda reaksiya to'xtamaydi, ikki tomonga teng tezlikda ketadi; buzilsa, tizim ta'sirni kamaytiradigan tomonga siljiydi.",
 13:"Olov ham, zang ham oksidlanish: elektron berish va olish, faqat tezligi boshqa."
});
KIM.SECSUM[1]="Ikkinchi bo'limda alifbodan gap tuzdik. Reaksiyada bitta ham atom yo'qolmasligini, sanab bo'lmaydigan zarralarni tarozi bilan sanash mumkinligini bildik. Bog' uzilsa energiya kerak, bog'lansa energiya chiqadi. Faollanish energiyasi olamni bir zumda yonib ketishdan saqlaydi, katalizator esa kerakli joyda yengil yo'l ochadi. Muvozanat — to'xtash emas, ikki harakatning tengligi, va qonimiz shu bilan ishlaydi. Olov va zang esa bitta reaksiyaning ikki tezligi ekan. Hisob, muhlat, yengillik, o'lchov va qayta sayqallash — moddada ham, hayotda ham. Keyingi bo'limda suvga tushamiz: u ko'p reaksiyalar bo'ladigan ulkan maydon.";

Object.assign(KIM.PLUS,{
 7:{qiyos:`<p>Halol buxgalteriya: kirim va chiqim teng chiqishi shart, bitta so'm ham osmondan tushmaydi. Lego uyni buzib, mashina yasasangiz, detallar soni o'zgarmaydi. Mehmonxonada stullarni qayta tersangiz ham, stullar o'sha-o'sha.</p><p><b>Qiyos qayerda tugaydi:</b> buxgalter xato qilishi, Lego detali divan tagida qolib ketishi mumkin. Atomlar hisobida esa bunday «yo'qolish» hech qachon kuzatilmagan.</p>`,
  masala:[
   {q:"Yopiq idishda 12 g uglerod 32 g kislorod bilan to'liq yondi. Necha gramm karbonat angidrid hosil bo'ldi?", a:"12 + 32 = 44 g."},
   {q:"N₂ + H₂ → NH₃ ni tenglashtiring.", a:"Azot 2 ta, demak 2 NH₃. Unda vodorod 6 ta, ya'ni 3 H₂. N₂ + 3 H₂ → 2 NH₃."},
   {q:"100 g ohaktosh qizdirilib, 56 g ohak qoldi. Qancha karbonat angidrid uchib ketgan?", a:"100 − 56 = 44 g."}]},
 8:{qiyos:`<p>Un do'konida donalab emas, qoplab sotiladi. «Bir pochka qog'oz» 500 varaq, «bir dasta qalam» 12 ta, «bir mol» esa 6,022 · 10²³ ta. Oshpaz ham guruchni donalab emas, piyolalab o'lchaydi.</p><p><b>Qiyos qayerda tugaydi:</b> guruch donalari bir-biridan farq qiladi, shuning uchun piyola hisobi taxminiy. Bir moddaning molekulalari esa bir xil, shuning uchun tarozi hisobi juda aniq.</p>`,
  masala:[
   {q:"90 gramm suvda necha mol bor?", a:"90 ÷ 18 = 5 mol."},
   {q:"Bir stakanda 180 ml (180 g) suv bor. Unda taxminan nechta molekula bor?", a:"180 ÷ 18 = 10 mol. 10 × 6,022 · 10²³ ≈ 6 · 10²⁴ ta."},
   {q:"22 g karbonat angidrid (moli 44 g) nol darajada qancha hajm egallaydi?", a:"22 ÷ 44 = 0,5 mol. 0,5 × 22,4 = 11,2 litr."}]},
 9:{qiyos:`<p>Magnitlarni ajratish uchun kuch kerak, yopishganda «shiq» etadi. Savdoda ham avval xarajat qilasiz, keyin daromad: farqi foyda yoki zarar bo'ladi. Tepalikka chiqib, narigi tomonga chuqurroq tushsangiz, oxirida yutasiz.</p><p><b>Qiyos qayerda tugaydi:</b> savdoda foyda bozorga bog'liq va o'zgaradi. Reaksiyaning issiqligi esa bir xil sharoitda hamma joyda bir xil.</p>`,
  masala:[
   {q:"1 mol (16 g) metan yonganda 890 kJ chiqadi. 80 g metandan qancha?", a:"80 ÷ 16 = 5 mol. 5 × 890 = 4450 kJ."},
   {q:"1 kg suvni 20 dan 100 darajagacha isitish uchun taxminan 335 kJ kerak. Buning uchun eng kami necha gramm metan kerak?", a:"335 ÷ 890 ≈ 0,38 mol. 0,38 × 16 ≈ 6 g. Amalda issiqlikning bir qismi havoga ketadi, shuning uchun ko'proq."},
   {q:"Bog'larni uzishga 2650 kJ ketdi, yangi bog'lardan 3450 kJ chiqdi. Reaksiya issiqmi yoki sovuqmi?", a:"3450 − 2650 = 800 kJ ortiqcha chiqdi: ekzotermik, issiq."}]},
 10:{qiyos:`<p>Bozorda tanish uchratish uchun odam ko'p bo'lishi va siz ko'p yurishingiz kerak: zarralar ham shunday. Eshikni ochish uchun unga tegish kifoya emas, yetarli kuch bilan itarish kerak. Bitta katta muz sekin eriydi, maydalangani tez.</p><p><b>Qiyos qayerda tugaydi:</b> bozordagi odam niyat bilan yuradi. Zarralar esa tasodifiy harakat qiladi, lekin ular shunchalik ko'pki, umumiy natija aniq hisoblanadi.</p>`,
  masala:[
   {q:"Reaksiya har 10 darajada 2 marta tezlashadi. Harorat 20 dan 50 darajaga oshsa, necha marta tezlashadi?", a:"Uch qadam: 2 × 2 × 2 = 8 marta."},
   {q:"Sut 24 darajada 1 kunda, 4 darajada esa har 10 darajaga 3 marta sekin buziladi. 4 darajada necha kun saqlanadi?", a:"Farq 20 daraja — ikki qadam: 3 × 3 = 9 kun atrofida."},
   {q:"Qirrasi 2 sm li kubni qirrasi 1 sm li kubchalarga bo'lsak, yuzasi necha marta oshadi?", a:"Oldin: 6 × 4 = 24 sm². Endi 8 ta kubcha: 8 × 6 × 1 = 48 sm². 2 marta."}]},
 11:{qiyos:`<p>Katalizator — sovchi: ikki yoshni tanishtiradi, o'zi esa keyingi to'yga ketadi. Tarjimon ham ikki odamga til topishtirib beradi. Tunnel tog'ni yo'qotmaydi, lekin yo'lni qisqartiradi.</p><p><b>Qiyos qayerda tugaydi:</b> sovchi yoki tarjimon ishini xohlab, charchab qiladi. Ferment esa soniyasiga millionlab marta, dam olmasdan va adashmasdan ishlaydi.</p>`,
  masala:[
   {q:"Katalaza soniyasiga 10 million peroksid molekulasini parchalaydi. Bir daqiqada-chi?", a:"10 000 000 × 60 = 600 million."},
   {q:"Katalizatorsiz reaksiya 10 soat, katalizator bilan 36 soniya oladi. Necha marta tezlashdi?", a:"10 soat = 36 000 soniya. 36 000 ÷ 36 = 1000 marta."},
   {q:"Reaksiyaga 5 g katalizator solindi, 200 g mahsulot olindi. Oxirida katalizatordan qancha qoladi?", a:"5 g: katalizator sarflanmaydi."}]},
 12:{qiyos:`<p>Eskalatorda teskari yurayotgan odam: qadam tashlayapti, lekin bir joyda turibdi. Hovuzga bir quvurdan suv kirib, ikkinchisidan shuncha chiqsa, sathi o'zgarmaydi. Tarozining bir pallasiga yuk qo'shsangiz, ikkinchisini ham to'ldirish kerak bo'ladi.</p><p><b>Qiyos qayerda tugaydi:</b> hovuzni odam kuzatib, jo'mrakni buraydi. Kimyoviy tizim esa o'zini hech qanday kuzatuvchisiz, qonun bilan tenglashtiradi.</p>`,
  masala:[
   {q:"Stalaktit yiliga 0,1 mm o'sadi. 50 sm bo'lishi uchun necha yil kerak?", a:"500 mm ÷ 0,1 = 5000 yil."},
   {q:"N₂ + 3 H₂ ⇌ 2 NH₃. Ammiakni to'xtovsiz olib tursak, muvozanat qaysi tomonga suriladi?", a:"O'ngga: tizim yo'qolganini to'ldirish uchun yangi ammiak hosil qiladi."},
   {q:"Do'konga daqiqasiga 12 kishi kirib, 12 kishi chiqmoqda, ichida 60 kishi bor. 10 daqiqadan keyin nechta?", a:"60 ta. Lekin odamlarning ko'pi boshqa: bu — harakatdagi muvozanat."}]},
 13:{qiyos:`<p>Zang — e'tiborsiz qolgan narsaning taqdiri: moylanmagan eshik, takrorlanmagan til, xabar olinmagan qarindosh. Ruxning o'zini qurbon qilishi — oilani himoya qilgan ota kabi: zarba avval unga tegadi.</p><p><b>Qiyos qayerda tugaydi:</b> temir zanglashni o'zi to'xtata olmaydi, uni kimdir tozalashi kerak. Insonga esa o'zi to'xtash va qaytish imkoni berilgan.</p>`,
  masala:[
   {q:"112 g temir to'liq zangga (Fe₂O₃) aylanganda 48 g kislorod oldi. Zang necha gramm?", a:"112 + 48 = 160 g. Zang temirdan og'ir."},
   {q:"Eyfel minorasiga har 7 yilda 60 tonna bo'yoq ketadi. 70 yilda-chi?", a:"70 ÷ 7 = 10 marta. 10 × 60 = 600 tonna."},
   {q:"Temir panjara yiliga 0,1 mm qalinlik yo'qotadi. 4 mm qalin panjara yarmini yo'qotishi uchun necha yil kerak?", a:"2 mm ÷ 0,1 = 20 yil."}]}
});
Object.assign(BIB,{
  lavoisierK:"A. Lavoisier, «Traité élémentaire de chimie» (Kimyoning boshlang'ich kursi), 1789; qalayni yopiq idishda qizdirish tajribalari, 1774.",
  avogadro:"A. Avogadro, 1811; J. Loschmidt, 1865; J. Perrin, «Les Atomes» (Atomlar), 1913.",
  hess:"G. Hess, reaksiya issiqligining yo'lga bog'liq emasligi qonuni, 1840; reaksiya issiqliklari — CRC Handbook of Chemistry and Physics.",
  arrhenius:"S. Arrhenius, haroratning reaksiya tezligiga ta'siri, 1889; A. Zewail, femtokimyo, Nobel ma'ruzasi, 1999.",
  washburn:"Washburn A tegirmoni portlashi, Minneapolis, 1878 — Minnesota tarix jamiyati (MNHS).",
  dober:"J. W. Döbereiner, platina va vodorod tajribasi, 1823; J. J. Berzelius, «kataliz» atamasi, 1835.",
  haruta:"M. Haruta va boshq., nanooltin katalizatorlari, 1987.",
  chatelier:"H. Le Chatelier, muvozanatning siljish qoidasi, 1884.",
  haber:"F. Haber va K. Bosch, ammiak sintezi, 1909–1913; V. Smil, «Enriching the Earth», 2001.",
  nace:"NACE International, «IMPACT» hisoboti: korroziyaning jahon iqtisodiga zarari, 2016.",
  delhi:"R. Balasubramaniam, Dehli temir ustuni korroziyaga chidamliligi haqidagi tadqiqotlar, Corrosion Science, 2000.",
  eiffel:"Eyfel minorasining rasmiy sayti (toureiffel.paris): bo'yash tarixi."
});
KIM.BIBKEYS.push('lavoisierK','avogadro','hess','arrhenius','washburn','dober','haruta','chatelier','haber','nace','delhi','eiffel');
Object.assign(KIM.SOURCES,{
 7:[["quran","Yunus, 61; Hijr, 23"],["lavoisierK"],["brown"]],
 8:[["quran","Ibrohim, 34; Baqara, 261"],["avogadro"],["bipm","molning 2019-yilgi ta'rifi"]],
 9:[["quran","Anbiyo, 69; Baqara, 257"],["hess"],["atkins"]],
 10:[["quran","Isro, 11; Fotir, 45"],["arrhenius"],["washburn"],["brown"]],
 11:[["quran","Sharh, 5–6; Fotir, 30"],["muslim","1893-hadis"],["dober"],["haruta"],["alberts"]],
 12:[["quran","Hijr, 19; Baqara, 245"],["chatelier"],["haber"],["alberts"]],
 13:[["quran","Mutaffifun, 14; Tavba, 104"],["hadisuz","Termiziy 3334"],["nace"],["delhi"],["eiffel"]]
});
KIM.GLOSS.push(
 ["Avogadro soni","Bir moldagi zarralar soni: 6,022 · 10²³. (Kimyo, 8)"],
 ["Ekzotermik","Issiqlik chiqaradigan (reaksiya). (Kimyo, 9)"],
 ["Endotermik","Issiqlik yutadigan (reaksiya). (Kimyo, 9)"],
 ["Faollanish energiyasi","Reaksiya boshlanishi uchun zarralar yengib o'tishi kerak bo'lgan energiya to'sig'i. (Kimyo, 10)"],
 ["Katalizator","O'zi sarflanmasdan reaksiyani tezlashtiruvchi modda. (Kimyo, 11)"],
 ["Kimyoviy muvozanat","Oldinga va orqaga reaksiyalar tezligi tenglashgan holat. (Kimyo, 12)"],
 ["Le Shatelye qoidasi","Muvozanatdagi tizim unga qilingan ta'sirni kamaytiradigan tomonga siljiydi. (Kimyo, 12)"],
 ["Mol","6,022 · 10²³ ta zarradan iborat miqdor birligi. (Kimyo, 8)"],
 ["Oksidlanish","Moddaning elektron berishi; ko'pincha kislorod bilan qo'shilish. (Kimyo, 13)"],
 ["Qaytarilish","Moddaning elektron olishi. (Kimyo, 13)"],
 ["Tenglama (kimyoviy)","Reaksiyaning atomlar soni ikki tomonda teng qilib yozilgan ifodasi. (Kimyo, 7)"]
);
})();
