// Geografiya kitobi — V bo'lim: Yerning liboslari (28–33-darslar)
(function(){
const B1="Boshlanishi", KI="Geografiya", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=GEO.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const AS=(n,t)=>`<a href="#astro/dars-${n}">${t}</a>`, KM=(n,t)=>`<a href="#kimyo/dars-${n}">${t}</a>`, GG=(n,t)=>`<a href="#geo/dars-${n}">${t}</a>`, BI=(n,t)=>`<a href="#bio/dars-${n}">${t}</a>`;
const L=GEO.LESSONS, E=GEO.EXTRAS;
Object.assign(GEO.NAMES,{
  28:["الْبَارِئُ","Al-Bori'","Har jonzotni o'rniga mos, nuqsonsiz yaratuvchi"],
  29:["الْكَرِيمُ","Al-Karim","So'ramasdan ham beruvchi, saxiy"],
  30:["الرَّءُوفُ","Ar-Ra'uf","Nihoyatda shafqatli"],
  31:["الرَّزَّاقُ","Ar-Razzoq","Har jonzotga rizqini yetkazuvchi"],
  32:["الْمُصَوِّرُ","Al-Musavvir","Har narsaga surat va shakl beruvchi"],
  33:["رَبٌّ غَفُورٌ","Robbun G'afur","Kechirimli Parvardigor"]
});
for(let n=28;n<=33;n++) GEO.SECTIONS[4].l.find(x=>x[0]===n)[2]=GEO.NAMES[n][1];

// ================= 28-dars =================
L[28]={ title:"Cho'l", parts:[
 {lbl:B1, h:"Suvga yugurgan askarlar", html:`
  <p>1798-yil, Misr. Napoleon askarlari jaziramada yuribdi. Birdan oldinda <b>ko'l</b> ko'rindi, unda qishloq va palmalar aks etib turibdi. Askarlar yugurdi. Ko'l ham <b>chekindi</b>. Yana yugurishdi. Yana chekindi.</p>
  <p>Qo'shin bilan kelgan matematik <b>Gaspar Monj</b> o'tirib, sababini yozdi. Qizigan qum ustidagi havo siyrak bo'ladi va osmondan kelgan nurni <b>egib</b>, ko'zga pastdan yuboradi. Siz suvni emas, yerda yotgan <b>osmonni</b> ko'rasiz.</p>
  <p>Yozda asfalt yo'lda ham xuddi shu «ko'lmak» ko'rinadi. Bu — <b>sarob</b>.</p>`},
 {lbl:KI, h:"Cho'l qum degani emas", html:`
  <p>Cho'lni issiq emas, <b>quruqlik</b> belgilaydi: yiliga 250 millimetrdan kam yog'in. Shu hisobda eng katta cho'l — <b>Antarktida</b>. Cho'llarning atigi beshdan biri qum, qolgani tosh, shag'al va sho'rxok.</p>
  <p>Quruqlikning qariyb uchdan biri quruq yerlar. Sababini bilasiz: 30-kenglikda havo cho'kadi (${GG(22,"shamol darsi")}), tog' yomg'irni to'sadi, okean uzoq.</p>
  <p>Bizning <b>Qizilqum</b> — «jonli» cho'l. Bahorda oqquray va lola, yozda saksovul, yantoq, juzg'un. Qum uyumi — <b>barxan</b> — tirik narsadek yuradi: shamol orqasidan ko'tarib, oldiga to'kadi, yiliga bir necha metrdan o'nlab metrgacha. Tajribada uni saksovul bilan to'xtatib ko'ring.</p>`},
 {lbl:KI, h:"Suvsiz yashash san'ati", html:`
  <p><b>Saksovul</b> bargidan voz kechgan: yashil novdasining o'zi ishlaydi. Ildizi o'n metrdan chuqurga tushadi.</p>
  <p><b>Toshbaqa</b> yilning ko'p qismini uyquda o'tkazadi, butun umri bahorning uch oyiga sig'adi. <b>Qo'shoyoq</b> umrida suv ichmasligi mumkin: suvni urug'dan oladi.</p>
  <p>Hammasi bitta sirni biladi: <b>kunduzi yashirin, tunda yur</b>. Bir metr chuqurdagi qum tushda ham salqin.</p>
  <p class="note"><b>Cho'lda mashina to'xtab qolsa,</b> undan <b>uzoqlashmang</b>: mashinani piyodadan ko'ra oson topadilar. Soyada o'tiring, kunduzi yurmang, 112 ga qo'ng'iroq qiling. Kishi boshiga kuniga kamida <b>5 litr</b> suv oling va yo'lingizni kimgadir aytib keting. Suvni tejab, chanqab o'tirmang: suv qorinda foyda qiladi, idishda emas.</p>`},
 {lbl:CH, h:"Tuyaga qaramaydilarmi?", html:`
  ${AR("أَفَلَا يَنظُرُونَ إِلَى الْإِبِلِ كَيْفَ خُلِقَتْ")}
  <p><b>Ma'nosi:</b> Tuyaga qaramaydilarmi, u qanday yaratilgan? <span class="src">— G'oshiya, 17</span></p>
  <p>O'rkachida <b>suv emas, yog'</b> bor. Yog'ni bir joyga yig'gani uchun butun tanasi issiqni oson chiqaradi. Tana suvining to'rtdan birini yo'qotsa ham yuradi (biz o'ndan birida o'lim xavfida qolamiz), keyin o'n-o'n besh daqiqada <b>yuz litrcha</b> ichadi. Qon donachalari tuxumsimon, shuning uchun birdan kelgan suvdan yorilmaydi. Burnini qumda yopadi, kipriklari ikki qavat (batafsil: ${BI(12,"biologiyadagi tuya darsi")}).</p>
  <p>Birov yo'qolgan tuyani so'raganida, Payg'ambarimiz ﷺ dedilar: «Unga nima ishing bor? <b>Mesh va kovushi o'zi bilan</b>, suvga boradi, daraxt yeydi, egasi topguncha» (Buxoriy, 2372).</p>
  <p>Fiziolog qondagi donachani ko'rsatadi. Oyat esa boshqa ish so'raydi: <b>qarash</b>. Har kuni yonida turgan jonivorga birinchi marta ko'rgandek.</p>`},
 {lbl:D, h:"Yashil Sahroyi Kabir", deep:true, html:`
  <p>Olti ming yil oldin Sahroyi Kabirda <b>ko'llar</b> bor edi. Qoyalarda jirafa, begemot va suzayotgan odamlar rasmi qolgan. Yer o'qining sekin tebranishi (${AS(3,"fasllar darsi")}) yomg'irni janubga surdi va yashil o'lka bir-ikki ming yilda qumga aylandi.</p>
  <p>Bugun cho'l <b>odam qo'li bilan</b> ham kengayadi: ortiqcha mol, kesilgan buta, noto'g'ri sug'orish. Buni <b>cho'llanish</b> deyiladi. Davosi ham bor: saksovul, to'siq, mol sonini cheklash.</p>
  <p>Cho'l bo'sh joy emas. Mis, oltin, gaz va endi <b>quyosh</b>: Navoiy va Buxoroda ulkan panel maydonlari turibdi. Lekin qumning pishib qolgan yupqa po'sti bor, uni mashina g'ildiragi bir marta ezsa, tiklanishi <b>o'nlab yil</b>.</p>
  <p>Mashhur «cho'l atirguli» — gul emas, gips kristalli. Ba'zi barxanlar esa <b>kuylaydi</b>: qumi bir xil va quruq bo'lsa, siljiganda past ovoz chiqaradi.</p>`},
 {lbl:X, h:"Sarob", html:`
  ${AR("وَالَّذِينَ كَفَرُوا أَعْمَالُهُمْ كَسَرَابٍ بِقِيعَةٍ يَحْسَبُهُ الظَّمْآنُ مَاءً حَتَّىٰ إِذَا جَاءَهُ لَمْ يَجِدْهُ شَيْئًا")}
  <p><b>Ma'nosi:</b> Kofirlarning amallari sahrodagi sarob kabidir. Chanqagan uni suv deb o'ylaydi, yoniga kelsa, hech narsa topmaydi. <span class="src">— Nur, 39</span></p>
  <p>Oyatdagi eng og'ir so'z — <b>chanqagan</b>. U yolg'onchi emas, rostdan chanqagan va rostdan yugurgan. Faqat <b>noto'g'ri</b> tomonga.</p>
  ${NM(28)}
  <p>Sarobni suvdan qanday ajratasiz? Yaqinlashgan sari <b>chekinsa</b>, sarob. Mol, mashhurlik, «yana ozgina»... Nima siz yaqinlashgan sari chekinyapti?</p>`}
 ],
 quiz:[
  {q:"Cho'lni nima belgilaydi?", o:["Qum","Yog'in kamligi","Issiqlik","Tuya"], a:1},
  {q:"Tuya o'rkachida nima bor?", o:["Suv","Yog'","Havo","Suyak"], a:1},
  {q:"Cho'lda mashina to'xtasa nima qilasiz?", o:["Piyoda ketaman","Mashina yonida, soyada qolib, yordam chaqiraman","Kunduzi yuraman","Suvni to'kaman"], a:1},
  {q:"Sarob aslida nima?", o:["Haqiqiy ko'l","Issiq havo egib yuborgan osmon nuri","Tuman","Muz"], a:1},
  {q:"Eng katta cho'l qaysi?", o:["Qizilqum","Sahroyi Kabir","Antarktida","Gobi"], a:2}],
 think:"Siz yaqinlashgan sari chekinayotgan narsa nima?"
};
E[28]={ sim:{after:1,id:'gDune'}, share:{quote:"Yaqinlashgan sari chekinsa, u sarob.", ar:"أَفَلَا يَنظُرُونَ إِلَى الْإِبِلِ كَيْفَ خُلِقَتْ", mean:"«Tuyaga qaramaydilarmi, u qanday yaratilgan?» — G'oshiya, 17"} };

// ================= 29-dars =================
L[29]={ title:"O'rmon", parts:[
 {lbl:B1, h:"Aqldan ozgan dehqon", html:`
  <p>1980-yillar, Burkina-Faso. Qurg'oqchilik yerni toshdek qotirdi, odamlar ko'chib ketdi. <b>Yakuba Savadogo</b> degan dehqon qoldi. U eski usulni o'zgartirdi: yerga chuqurchalar kavlab, ichiga go'ng soldi. Termitlar kelib, yerni yumshatdi. Yomg'ir suvi chuqurchada qoldi.</p>
  <p>Qo'shnilar uni aqldan ozgan dedi. Bir marta ekinini yoqib ham yuborishdi. U yana ekdi. Go'ngdagi urug'lardan <b>daraxt</b> ham chiqdi, u kesmadi.</p>
  <p>Yigirma-o'ttiz yildan keyin cho'l chetida qirq gektarcha <b>o'rmon</b> turardi. Oltmishdan ortiq tur. Maktab ko'rmagan odam butun mintaqani o'qitdi.</p>`},
 {lbl:KI, h:"Uch xil o'rmon", html:`
  <p>O'rmon quruqlikning <b>uchdan biri</b>: 4,14 milliard gektar. Uch oila:</p>
  <ul><li><b>Tropik:</b> doim yashil, qavat-qavat. Tepasida bayram, yerida qorong'i. Bir gektarida butun Yevropadagidan ko'p daraxt turi bo'lishi mumkin;</li><li><b>Mo''tadil:</b> eman, buk, chinor. Kuzda bargini to'kadi, tuprog'i boy;</li><li><b>Tayga:</b> qarag'ay, qoraqarag'ay, tilog'och. Eng katta o'rmon, Rossiya va Kanada bo'ylab cho'zilgan.</li></ul>
  <p>Kesilgan joy o'zi tiklanadi, lekin tartib bilan: avval o't, keyin buta, keyin yorug'sevar tez o'sar daraxt, oxirida soyada sabr qilgan <b>qariya turlar</b>. Yuz-ikki yuz yil. Tajribada shu vaqtni boshqarasiz.</p>`},
 {lbl:KI, h:"Yomg'ir yasaydigan o'rmon", html:`
  <p>Bitta katta tropik daraxt kuniga <b>yuzlab litr</b> suv bug'latadi. Millionlab daraxt birga osmonda «uchar daryo» yasaydi: Amazonkaning ichkarisidagi yomg'irning katta qismi o'rmonning <b>o'ziniki</b>. Kessangiz, faqat daraxt emas, yomg'ir ham ketadi.</p>
  <p>O'rmon tuproqni ushlaydi, selni sekinlashtiradi, havoni salqinlatadi, dorilarning ko'piga ona bo'lgan.</p>
  <p class="note"><b>O'rmon yoki tog'da adashsangiz:</b> to'xtang, o'tiring, o'ylang. Ko'rinadigan joyda qoling, uch marta hushtak chaling (xalqaro yordam belgisi), 112. <b>Notanish qo'ziqorinni hech qachon yemang:</b> qaynatish zaharini ketkazmaydi, belgisi esa yarim kundan keyin, jigar shikastlangach chiqishi mumkin. Yeb qo'ygan bo'lsangiz, belgini kutmay <b>103</b>. Gulxanni suv bilan o'chirib, kulini qo'lingiz bilan tekshiring.</p>`},
 {lbl:CH, h:"Daraxt ham sajda qiladi", html:`
  ${AR("وَالنَّجْمُ وَالشَّجَرُ يَسْجُدَانِ")}
  <p><b>Ma'nosi:</b> O't-o'lan (yoki yulduz) va daraxt sajda qiladi. <span class="src">— Rahmon, 6</span></p>
  <p>«Najm» so'zini mufassirlar ikki xil tushungan: poyasiz <b>o't</b> yoki <b>yulduz</b>. Sajdaning qandayligini esa bilmaymiz: ba'zilar soyasining egilishi, boshqalar buyruqqa to'liq bo'ysunishi degan.</p>
  <p>Botanik daraxt nurga qarab o'sishini, ildizi suvni topishini tushuntiradi. «Demak, sajda shu ekan» deyish ham, «sajda yo'q ekan» deyish ham ilmdan <b>ortiqcha</b> gap.</p>
  <p>Yana bir ehtiyot. «Daraxtlar yer ostidagi zamburug' to'ri orqali gaplashadi, onasi bolasini boqadi» degan mashhur hikoya bor. To'r <b>rostdan</b> bor. Lekin 2023-yilgi katta tekshiruv ko'p da'volar isbotdan <b>o'zib ketganini</b> ko'rsatdi. Go'zal hikoya ham dalil so'raydi.</p>`},
 {lbl:D, h:"O'rmon hisobi", deep:true, html:`
  <p>Yerda taxminan <b>uch trillion</b> daraxt bor, har kishiga to'rt yuzga yaqin. Dehqonchilikdan oldin ikki baravar ko'p edi.</p>
  <p>Oxirgi o'n yilda yiliga <b>10,9 million gektar</b> kesildi. Bu ko'p, lekin 1990-yillarda 17,6 edi: <b>sekinlashyapti</b>. Beshdan biri endi qonun bilan himoyada. Asosiy sabab o'tin emas, <b>dala va yaylov</b>: soya, mol go'shti, palma yog'i.</p>
  <p>«Amazonka — sayyoramizning o'pkasi, kislorodning beshdan birini beradi» degan gap <b>noto'g'ri</b>. U chiqargan kislorodini deyarli o'zi sarflaydi. Nafasimizdagi kislorod million yillarda yig'ilgan. O'rmonning haqiqiy qadri boshqa: uglerod ombori, yomg'ir va <b>jonzotlar uyi</b>.</p>
  <p>Yong'in har doim dushman emas: ba'zi qarag'ayning qubbasi <b>faqat olovda</b> ochiladi. Lekin hozirgi yong'inlar tez-tez va issiqroq, o'rmon ulgurmaydi.</p>
  <p>Payg'ambarimiz ﷺ yo'lovchi va hayvonlarga <b>soya</b> beradigan sidr daraxtini nohaq kesgan odamni qattiq ogohlantirganlar (Abu Dovud, 5239, izohi bilan).</p>`},
 {lbl:X, h:"Yig'lagan to'nka", html:`
  <p>Payg'ambarimiz ﷺ masjidda bir xurmo <b>to'nkasiga</b> suyanib xutba o'qirdilar. Minbar yasalgach, unga o'tdilar. Shunda to'nka bo'zladi. U zot kelib, <b>qo'llari bilan siladilar</b> (Buxoriy, 3583).</p>
  ${AR("أَلَمْ تَرَ كَيْفَ ضَرَبَ اللَّهُ مَثَلًا كَلِمَةً طَيِّبَةً كَشَجَرَةٍ طَيِّبَةٍ أَصْلُهَا ثَابِتٌ وَفَرْعُهَا فِي السَّمَاءِ")}
  <p><b>Ma'nosi:</b> Alloh qanday masal keltirganini ko'rmadingmi? Yaxshi so'z — yaxshi daraxt kabi: ildizi mustahkam, shoxi osmonda. <span class="src">— Ibrohim, 24</span></p>
  ${NM(29)}
  <p>Daraxtning yarmi ko'rinmaydi. Shoxi qancha baland bo'lsa, ildizi shuncha <b>chuqur</b>. Bugun bitta yaxshi so'z eking. Qachon unishi sizning ishingiz emas.</p>`}
 ],
 quiz:[
  {q:"Savadogo cho'lni nima bilan yashnatdi?", o:["Qimmat texnika","Chuqurcha, go'ng va sabr","Kanal","Samolyot"], a:1},
  {q:"«Amazonka kislorodimizning beshdan birini beradi» degan gap?", o:["To'g'ri","Noto'g'ri: deyarli o'zi sarflaydi","Yarmi to'g'ri","Isbotlangan"], a:1},
  {q:"Notanish qo'ziqorinni qaynatsa bo'ladimi?", o:["Ha, zahari ketadi","Yo'q, zahari ketmaydi","Tuz bilan bo'ladi","Ikki marta qaynatsa"], a:1},
  {q:"O'rmon kesilishining asosiy sababi?", o:["Qog'oz","Dala va yaylov ochish","Uy qurish","Yong'in"], a:1},
  {q:"Ibrohim 24 da yaxshi so'z nimaga o'xshatilgan?", o:["Toshga","Yaxshi daraxtga","Daryoga","Quyoshga"], a:1}],
 think:"Sizga bir vaqtlar ekilgan qaysi so'z bugun daraxt bo'lib turibdi?"
};
E[29]={ sim:{after:1,id:'gForest'}, share:{quote:"Shoxi qancha baland bo'lsa, ildizi shuncha chuqur.", ar:"أَصْلُهَا ثَابِتٌ وَفَرْعُهَا فِي السَّمَاءِ", mean:"«Ildizi mustahkam, shoxi osmonda» — Ibrohim, 24"} };

// ================= 30-dars =================
L[30]={ title:"Dasht va yaylov", parts:[
 {lbl:B1, h:"Qaytgan podalar", html:`
  <p><b>Sayg'oq</b> mamontlar davridan qolgan. Burni karnaydek: yozda changni ushlaydi, qishda sovuq havoni isitadi. Bir vaqtlar bizning Ustyurtdan ham bulutdek o'tardi.</p>
  <p>Keyin shoxi uchun ovlashdi. 2005-yilda Qozog'istonda atigi <b>qirq mingtacha</b> qoldi. Olimlar ro'yxatga yozdi: yo'q bo'lish arafasida.</p>
  <p>Ov taqiqlandi, qo'riqchilar yollandi, ulkan qo'riqxonalar ochildi. 2015-yilda kasallik ikki yuz mingini bir oyda qirdi. To'xtashmadi. 2026-yil iyunda sanashdi: <b>4,6 million</b>. Yigirma yilda yuz baravar.</p>
  <p>O'zbekistonda esa hali <b>besh yuztacha</b>. Yo'l ochiq.</p>`},
 {lbl:KI, h:"Teskari o'rmon", html:`
  <p>Dashtda daraxt yo'q: yomg'ir o'rmonga kam, cho'lga ko'p. Ko'rinishi oddiy, lekin mo'jizasi <b>yer ostida</b>: o't tanasining uchdan ikki qismidan ko'pi ildizda. Dasht — teskari o'sgan o'rmon.</p>
  <p>Daraxt uchidan o'sadi, o't esa <b>tagidan</b>. Shuning uchun uni yeyish, o'rish, hatto yoqish mumkin, yana chiqadi. Molning tishi bilan o't bir-biriga moslangan.</p>
  <p>Chirigan ildizlar ming yilda <b>qora tuproq</b> yasagan: Ukraina, Qozog'iston, Amerika. Dunyo noni shu yerdan. Har bir burda non — dashtning <b>eski ildizi</b>.</p>`},
 {lbl:KI, h:"Qancha qo'y ko'p?", html:`
  <p>Mol o'tni yeydi, o't qaytadan o'sadi. Bir chegara bor: yarmidan ko'pi yeyilsa, ildiz och qoladi, keyingi yili o't siyrak, uning o'rnini <b>yeb bo'lmaydigan</b> isiriq va zaharli o't egallaydi, oxirida yalang'och yer.</p>
  <p>Ko'chmanchilar buni kitobsiz bilgan: <b>qishlov, ko'klov, yaylov, kuzlov</b>. Poda ketadi, yer dam oladi. Muammo molda emas, <b>bir joyda ortiqcha qolishida</b>. (Halol qo'shimcha: ko'chirishning foydasi hamma yerda bir xil emas, birinchi qoida — poda <b>soni</b> yerga mos bo'lsin.) Tajribada o'zingiz cho'pon bo'ling.</p>
  <p class="note"><b>Kana xavfi (aprel-sentabr):</b> yaylovda uzun, yorug' kiyim kiying, uyda tanani tekshiring. Kana yopishsa, <b>qo'l bilan ezmang, yog' surtmang</b>: pinset bilan terisiga yaqinidan ushlab, tik torting yoki shifokorga boring. Keyingi ikki haftada isitma, bosh og'rig'i, qontalash bo'lsa, darhol <b>shifokorga</b> va kana chaqqanini ayting: Qrim-Kongo isitmasi O'zbekistonda uchraydi, bemor qoniga qo'lqopsiz tegmang.</p>`},
 {lbl:CH, h:"Hamma payg'ambar cho'pon edi", html:`
  <p>Payg'ambarimiz ﷺ aytganlar:</p>
  ${AR("مَا بَعَثَ اللَّهُ نَبِيًّا إِلَّا رَعَى الْغَنَمَ")}
  <p><b>Ma'nosi:</b> Alloh qaysi payg'ambarni yuborgan bo'lsa, u qo'y boqqan. <span class="src">— Buxoriy, 2262</span></p>
  <p>Sahobalar: «Siz hammi?» deb so'rashdi. «Ha, makkaliklarga oz haq evaziga boqar edim», dedilar.</p>
  <p>Nega aynan qo'y? Hadisda aytilmagan. Olimlar hikmat izlagan: qo'y zaif, har yoqqa tarqaydi, baqirsang hurkadi. Cho'pon sabrni, <b>orqada qolganini kutishni</b>, bo'rini sezishni o'rganadi. Bu izoh, hukm emas.</p>
  <p>Rahbarlik kursida yo'q dars bor bu yerda: poda <b>eng sekinining</b> tezligida yuradi.</p>`},
 {lbl:D, h:"Dashtni haydaganda", deep:true, html:`
  <p>1930-yillarda Amerika dashtini boshdan oyoq haydashdi. Qurg'oqchilik keldi, ildiz yo'q edi, tuproq <b>osmonga ko'tarildi</b>. «Qora yakshanba» kuni tush paytida qorong'i tushdi. Ikki yarim million odam ko'chib ketdi. 1950-yillarda Qozog'iston qo'riq yerlarida ham shunday saboq takrorlandi.</p>
  <p>Yechimlar oddiy chiqdi: haydamasdan ekish, <b>daraxt to'siqlar</b>, yerni yalang'och qoldirmaslik.</p>
  <p>Islomda <b>himo</b> tushunchasi bor: hammaning foydasi uchun qo'riqlanadigan yaylov. Payg'ambarimiz ﷺ «Himo faqat Alloh va Rasuliniki» deb, kuchlilarning yerni o'ziga o'rab olishini bekor qilganlar, <b>Naqiy'</b>ni esa umum uchun qo'riqqanlar (Buxoriy, 2370). Dunyodagi eng qadimgi qo'riqxona g'oyalaridan biri.</p>
  <p>Afrikaning Serengetisida har yili bir yarim million gnu yomg'ir ortidan aylana bo'ylab yuradi. <b>Yo'li</b> to'silsa, poda o'ladi. Ustyurt sayg'og'ining yo'lini ham temiryo'l kesgan: endi olimlar o'tish joyi so'rayapti.</p>
  <p>Muvaffaqiyatning ham savoli bor: Qozog'istonda sayg'oq shuncha ko'paydiki, dehqonlar shikoyat qilyapti. Tabiatni saqlash — <b>bir martalik ish emas</b>, doimiy tarozi.</p>`},
 {lbl:X, h:"Oqshom qaytayotgan poda", html:`
  ${AR("وَلَكُمْ فِيهَا جَمَالٌ حِينَ تُرِيحُونَ وَحِينَ تَسْرَحُونَ")}
  <p><b>Ma'nosi:</b> Ularni oqshom qaytarayotganingizda va ertalab haydayotganingizda sizlar uchun ularda <b>go'zallik</b> bor. <span class="src">— Nahl, 6</span></p>
  <p>Oldingi oyat jun va go'shtni aytdi. Bu esa foydani emas, <b>jamolni</b>. Keyingisi yuk tashishni eslatib, shunday tugaydi: «Robbingiz juda shafqatli va rahmlidir».</p>
  ${NM(30)}
  <p>Oqshom, chang, qo'ng'iroq ovozi, uyga qaytayotgan poda. Quron uni ne'matlar ro'yxatiga yozgan. Bugun bitta narsaga <b>foydasini emas, go'zalligini</b> ko'rib qarang.</p>`}
 ],
 quiz:[
  {q:"O't nega yeyilsa ham qayta o'sadi?", o:["Uchidan o'sadi","Tagidan o'sadi","Sehrli","Urug'i ko'p"], a:1},
  {q:"Yaylovni asrashning eng yaxshi yo'li?", o:["Podani bir joyda ushlash","Podani ko'chirib, yerga dam berish","Molni ko'paytirish","Yerni haydash"], a:1},
  {q:"Kana yopishsa nima qilasiz?", o:["Ezaman","Yog' surtaman","Pinset bilan tik tortaman yoki shifokorga boraman","E'tibor bermayman"], a:2},
  {q:"Sayg'oq soni nega tiklandi?", o:["O'zidan-o'zi","Ov taqiqi, qo'riqchi va qo'riqxonalar tufayli","Ob-havo","Sotib olindi"], a:1},
  {q:"Nahl 6 molda foydadan tashqari nima borligini aytadi?", o:["Jamol (go'zallik)","Tuz","Oltin","Uyqu"], a:0}],
 think:"Sizning «podangiz»da kim orqada qolyapti va siz uni kutyapsizmi?"
};
E[30]={ sim:{after:2,id:'gGraze'}, share:{quote:"Poda eng sekinining tezligida yuradi.", ar:"وَلَكُمْ فِيهَا جَمَالٌ حِينَ تُرِيحُونَ وَحِينَ تَسْرَحُونَ", mean:"«Oqshom qaytarib, ertalab haydaganingizda ularda go'zallik bor» — Nahl, 6"} };

// ================= 31-dars =================
L[31]={ title:"Qutblar", parts:[
 {lbl:B1, h:"Kim qanday tayyorlandi", html:`
  <p>1911-yil. Janubiy qutbga ikki guruh yo'l oldi. Norvegiyalik <b>Amundsen</b> avval ikki qish shimol xalqi <b>netsiliklar</b> orasida yashagan, ulardan kiyim tikish, it haydash va terlamaslikni o'rgangan edi. Inglizlar kapitani <b>Skott</b> esa motorli chana va <b>otlarga</b> ishondi, shimolliklar kiyimini esa yaxshi o'rganmadi.</p>
  <p>14-dekabrda Amundsen qutbga yetdi va hammasi sog' qaytdi. Skott besh haftadan keyin keldi, u yerda norveg bayrog'ini ko'rdi. Qaytishda besh kishi ham halok bo'ldi, omborga <b>18 kilometr</b> qolgan edi.</p>
  <p>Ikkisi ham jasur edi. Farqi: biri u yerda <b>yashaydiganlardan so'ragan</b>.</p>`},
 {lbl:KI, h:"Ikki qutb — ikki dunyo", html:`
  <p><b>Arktika</b> — muz bilan yopilgan <b>okean</b>, atrofi quruqlik. <b>Antarktida</b> — muz bilan yopilgan <b>qit'a</b>, atrofi okean. Oq ayiq faqat shimolda, pingvin faqat janubda: ular umrida uchrashmagan.</p>
  <p>Antarktida muzi o'rtacha ikki kilometr qalin. 1983-yilda «Vostok» stansiyasida <b>−89,2 daraja</b> o'lchangan. Shu bilan birga u — cho'l: ichkarisiga yiliga bizning Qizilqumdan ham <b>kam</b> yog'adi.</p>
  <p>Qutbda yil — bir kun: olti oy yorug', olti oy qorong'i. Tajribada kenglik va sanani surib, quyoshning yo'lini ko'ring.</p>`},
 {lbl:KI, h:"Sovuqqa javob", html:`
  <p><b>Imperator pingvin</b> qishning o'rtasida, −50 darajada tuxum bosadi. Erkaklari minglab bo'lib zich to'planadi. O'rtasi iliq, cheti muzdek. Lekin hech kim o'rtada <b>doim</b> qolmaydi: to'da sekin aylanadi, navbat bilan. To'rt oy ovqatsiz.</p>
  <p><b>Qutb qiroqqushi</b> bir yilda ikki qutb orasida yetmish ming kilometrdan ortiq uchadi. Yiliga <b>ikki yoz</b> ko'radi. Vazni yuz gramm.</p>
  <p class="note"><b>Sovuq urganda:</b> iliq xonaga kiring, ho'l kiyimni yeching, urgan joyni <b>iliq</b> (37–39°) suvga soling. <b>Qor bilan ishqalamang</b>, issiq batareyaga tutmang, pufakni yormang. Teri oqarib, sezmay qolsa — shifokor. Odam qaltirashdan to'xtab, karaxt, gapi chalkash bo'lsa, bu <b>hipotermiya</b>: 103, quruq adyolga o'rang, hushi joyida bo'lsa iliq shirin choy. Spirtli ichimlik isitmaydi, aksincha <b>sovitadi</b>.</p>`},
 {lbl:CH, h:"Quyosh botmaydigan yurtda namoz", html:`
  <p>Olti oy quyosh botmasa, besh vaqt namoz qanday o'qiladi? Bu savol sayohatchilardan ming yil <b>oldin</b> berilgan. Payg'ambarimiz ﷺ Dajjol davrida bir kun bir yildek bo'lishini aytdilar. Sahobalar dunyoni emas, <b>namozni</b> so'radi: «O'sha kunda bir kunlik namoz yetadimi?»</p>
  ${AR("لَا، اقْدُرُوا لَهُ قَدْرَهُ")}
  <p><b>Ma'nosi:</b> Yo'q, uning miqdorini <b>hisoblab</b> o'qinglar. <span class="src">— Muslim, 2937</span></p>
  <p>Fuqaholar shu so'zga tayanib, qutb yaqinidagi musulmonga yaqin shahar yoki Makka vaqti bilan hisoblashni aytgan. Tafsilotda farqlar bor, u yerda yashovchi <b>olimdan</b> so'raydi.</p>
  <p>Astronomiya hisobni beradi. «Nega besh vaqt?» degan savolga esa hisob emas, <b>itoat</b> javob beradi. Ikkisi bitta hadisda uchrashdi.</p>`},
 {lbl:D, h:"Oq ko'zgu", deep:true, html:`
  <p>Yangi qor nurning <b>to'qson foizgachasini</b> qaytaradi, ochiq suv esa to'qson foizini yutadi. Muz erisa, suv ochiladi, suv isiydi, yana muz eriydi. Shuning uchun Arktika dunyodan <b>uch-to'rt baravar</b> tez isiyapti.</p>
  <p>2026-yil sentabrda Arktika muzi yillik eng kam nuqtasida <b>4,6 million</b> kvadrat kilometr bo'ldi: 1981–2010-yillar o'rtachasidan qariyb chorak kam. Halol qo'shimcha: rekord 2012-yilda o'rnatilgan va oxirgi yigirma yilda sentabr muzi keskin kamaymadi. Nega, olimlar bahslashyapti. Lekin qolgan muz ancha <b>yupqa va yosh</b>.</p>
  <p>Antarktida hech kimniki emas. 1959-yilgi <b>shartnoma</b> uni faqat tinchlik va ilmga bag'ishladi: askar, kon, chegara yo'q. Sovuq urush avjida raqiblar kelisha oldi.</p>
  <p>Muz ostida, to'rt kilometr chuqurda <b>Vostok ko'li</b> bor: millionlab yil quyosh ko'rmagan suyuq suv. Yupiter va Saturnning muzli yo'ldoshlarini tushunish uchun olimlar shu yerda mashq qiladi (${AS(19,"Yupiter va Saturn darsi")}).</p>`},
 {lbl:X, h:"Rizqini ko'tarib yurmaydi", html:`
  ${AR("وَكَأَيِّن مِّن دَابَّةٍ لَّا تَحْمِلُ رِزْقَهَا اللَّهُ يَرْزُقُهَا وَإِيَّاكُمْ")}
  <p><b>Ma'nosi:</b> Qanchadan-qancha jonivor borki, rizqini o'zi bilan ko'tarib yurmaydi. Ularni ham, sizlarni ham Alloh rizqlantiradi. <span class="src">— Ankabut, 60</span></p>
  ${NM(31)}
  <p>Qiroqqush yuz gramm, xaltasi yo'q, bir qutbdan ikkinchisiga ketyapti. Lekin u <b>uchyapti</b>, uyasida kutib o'tirmayapti.</p>
  <p>Pingvinlar to'dasini ham eslang. Bugun siz iliq o'rtadamisiz? Unda <b>chetdagiga</b> navbat bering.</p>`}
 ],
 quiz:[
  {q:"Arktika bilan Antarktidaning asosiy farqi?", o:["Farqi yo'q","Biri muzli okean, biri muzli qit'a","Biri issiq","Ikkisida ham pingvin"], a:1},
  {q:"Amundsenning ustunligi nimada edi?", o:["Puli ko'p","Shimol xalqidan o'rgangan","Omad","Motorli chana"], a:1},
  {q:"Sovuq urgan qo'lni nima qilasiz?", o:["Qor bilan ishqalayman","Iliq suvga solaman","Batareyaga tutaman","Spirt ichaman"], a:1},
  {q:"Uzun kunda namoz haqida hadisda nima deyilgan?", o:["Bir marta yetadi","Miqdorini hisoblab o'qing","O'qilmaydi","Kechasi o'qing"], a:1},
  {q:"Pingvinlar qanday omon qoladi?", o:["Uchib ketadi","Navbat bilan aylanib, birga isinadi","Muz ostida yashaydi","Uxlaydi"], a:1}],
 think:"Siz «u yerda yashaydigan»lardan so'ramasdan boshlagan ishingiz bormi?"
};
E[31]={ sim:{after:1,id:'gPolar'}, share:{quote:"Iliq o'rtadamisiz? Chetdagiga navbat bering.", ar:"اللَّهُ يَرْزُقُهَا وَإِيَّاكُمْ", mean:"«Ularni ham, sizlarni ham Alloh rizqlantiradi» — Ankabut, 60"} };

// ================= 32-dars =================
L[32]={ title:"Orollar va marjon", parts:[
 {lbl:B1, h:"Yuz o'n yil kutgan javob", html:`
  <p>Yosh <b>Charlz Darvin</b> kemada bir jumboqqa duch keldi. Okean o'rtasida halqa shaklida orollar bor: <b>atoll</b>. O'rtasi ko'l, atrofi marjon. Marjon esa faqat sayoz, yorug' suvda o'sadi. Atrofi to'rt kilometr chuqur bo'lsa, u <b>nimaning ustida</b> turibdi?</p>
  <p>Darvin taxmin qildi: ostida <b>vulqon</b> bor. U asta-sekin cho'kadi, marjon esa tepaga qurib boraveradi. Isboti yo'q edi.</p>
  <p>1952-yilda Enevetak atollida burg'uladilar. Marjon, marjon, marjon... <b>1400 metr</b>! Va undan keyin qora vulqon toshi chiqdi. Mayda jonivorlar o'ttiz million yildan ortiq vaqt cho'kayotgan tog' bilan <b>poyga</b> qilgan va yutgan.</p>`},
 {lbl:KI, h:"Orol qayerdan keladi?", html:`
  <ul><li><b>Qit'adan ajralgan:</b> Britaniya, Yaponiya, Madagaskar;</li><li><b>Vulqondan tug'ilgan:</b> Gavayi, Islandiya;</li><li><b>Marjondan qurilgan:</b> Maldiv.</li></ul>
  <p>1963-yilda Islandiya yonida dengizdan tutun ko'tarildi va <b>Surtsey</b> oroli tug'ildi. Olimlar odam kiritmay kuzatdi: birinchi bahorda urug' suzib keldi, keyin qush, o't, o'rgimchak shamolda uchib keldi. Yalang'och toshga hayot <b>o'zi yetib bordi</b>.</p>
  <p>Orol — tabiatning alohida ustaxonasi: Madagaskardagi jonzotlarning ko'pi dunyoda <b>boshqa yerda yo'q</b>. Shu sababli zaif ham: Mavrikiydagi <b>dodo</b> qushi odam ko'rmagan, qochmagan. Yuz yilga ham yetmadi.</p>`},
 {lbl:KI, h:"Hayvon quradigan shahar", html:`
  <p>Marjon gul ham, tosh ham emas, <b>hayvon</b>. Guruch donasidek jonivor suvdagi kalsiydan o'ziga uycha yasaydi (${KM(17,"tuzlar darsi")}). Millionlab uycha ustma-ust — rif.</p>
  <p>Terisida mayda <b>suvo'ti</b> yashaydi: u quyoshda qand yasab beradi, marjon esa uy. Rang ham shundan. Okean tubining mingdan bir-ikki qismida turgan riflarda dengiz jonzotlarining <b>choragi</b> yashaydi.</p>
  <p>Suv odatdagidan atigi bir daraja issiq bo'lsa, sherigi ketadi va marjon <b>oqaradi</b>. Hali o'lgani yo'q, och. Bir necha haftada suv sovisa, tiklanadi. Sovimasa — yo'q.</p>
  <p class="note"><b>Dengizda dam olsangiz:</b> marjonga <b>tegmang va ustida turmang</b>: bir bosgan joyingiz o'n yillik, sizning kesigingiz esa oson yiringlaydi. Suvda poyabzal kiying. <b>Meduza</b> chaqsa, chuchuk suv yoki siydik quymang: dengiz suvi bilan yuving, ipini karta yoki pinset bilan oling, issiqroq (40–45°) suvga soling. Nafas qisilsa, darhol tez yordam.</p>`},
 {lbl:CH, h:"Dur va marjon", html:`
  ${AR("يَخْرُجُ مِنْهُمَا اللُّؤْلُؤُ وَالْمَرْجَانُ")}
  <p><b>Ma'nosi:</b> Ikkisidan dur va marjon chiqadi. <span class="src">— Rahmon, 22</span></p>
  <p>17-darsdagi ikki dengiz haqidagi oyatlarning davomi. Mufassirlar bahslashgan: dur sho'r dengizdan chiqadi-ku, nega «ikkisidan»? Kimdir «birini aytib, ikkisi nazarda tutilgan» degan. «Marjon»ni ham ba'zilar <b>mayda dur</b> deb izohlagan. Bugun chuchuk suv duri borligini bilamiz, lekin tafsirni shunga yopishtirish shart emas.</p>
  <p>Dur qanday paydo bo'ladi? Chig'anoqqa yot narsa kiradi va og'ritadi. U esa atrofini qavat-qavat <b>sadaf</b> bilan o'raydi. Biolog buni himoya deydi. Shoir esa boshqa narsani ko'radi: og'riqdan <b>dur</b> yasash.</p>
  <p>Surada shu ne'matdan keyin yana o'sha savol: «Robbingizning qaysi ne'matini yolg'on deysizlar?»</p>`},
 {lbl:D, h:"Oqarayotgan shahar", deep:true, html:`
  <p>2023–2025-yillarda dunyo riflarining <b>84 foizi</b> xavfli issiqni boshdan kechirdi: kuzatuvlardagi eng katta oqarish. Bir yilda tirik marjon <b>8,9 foizga</b> kamaydi. 1998-yildagi birinchisida bu ulush 21 foiz edi.</p>
  <p>Umid bormi? Bor, lekin shartli. Suv sovigan joyda riflar o'n yilda tiklangan. Issiqqa chidamli turlar topilyapti, ko'chat qilib ekishyapti. Lekin olimlar ochiq aytadi: suv isishda davom etsa, ko'chat <b>yetmaydi</b>.</p>
  <p>Rif — to'lqin to'suvchi ham: bo'ron kuchining to'qson foizgachasini yutadi. Ketganidan keyin beton qurish <b>o'nlab baravar</b> qimmat.</p>
  <p>«Maldiv o'n yilda cho'kib ketadi» degan gapga ham ehtiyot bo'ling. Ko'p marjon orollar to'lqin olib kelgan qum bilan <b>siljib, shaklini o'zgartirib</b> turibdi. Asl xavf — ichimlik suviga sho'r suv kirishi va rifning o'lishi.</p>
  <p>Orollarda bitta tuzatish mo''jiza qiladi: kema bilan kelgan <b>kalamushni</b> olib tashlashsa, bir necha yilda dengiz qushlari qaytadi. Yuzlab orolda sinalgan.</p>`},
 {lbl:X, h:"Sizlar kabi ummat", html:`
  ${AR("وَمَا مِن دَابَّةٍ فِي الْأَرْضِ وَلَا طَائِرٍ يَطِيرُ بِجَنَاحَيْهِ إِلَّا أُمَمٌ أَمْثَالُكُم")}
  <p><b>Ma'nosi:</b> Yerda yurgan har bir jonivor va ikki qanotida uchadigan har bir qush ham sizlar kabi <b>ummatdir</b>. <span class="src">— An'om, 38</span></p>
  <p>Guruchdek marjon — ummat. U o'zi hech qachon ko'rmaydigan orolni quryapti. Yuz avloddan keyin u yerda palma o'sadi, qush uya quradi, odam yashaydi.</p>
  ${NM(32)}
  <p>Siz ham bitta uychani qo'ydingiz bugun. Ko'zga ko'rinmaydi. <b>Orol</b> esa shunday quriladi.</p>`}
 ],
 quiz:[
  {q:"Marjon nima?", o:["O'simlik","Tosh","Hayvon","Qo'ziqorin"], a:2},
  {q:"Atoll ostida nima topildi?", o:["Muz","Cho'kkan vulqon","Kema","Neft"], a:1},
  {q:"Marjon nega oqaradi?", o:["Qariydi","Issiq suvda sherik suvo'tidan ajraladi","Quyosh yo'q","Bo'yaladi"], a:1},
  {q:"Meduza chaqsa, nima bilan yuviladi?", o:["Chuchuk suv","Dengiz suvi","Siydik","Spirt"], a:1},
  {q:"An'om 38 da jonivor va qushlar nima deyilgan?", o:["Sizlar kabi ummatlar","Dushmanlar","Yulduzlar","Mehmonlar"], a:0}],
 think:"Siz qaysi «orol»ni quryapsiz, garchi tugaganini ko'rmasangiz ham?"
};
E[32]={ sim:{after:0,id:'gAtoll'}, share:{quote:"Marjon o'zi hech qachon ko'rmaydigan orolni quradi.", ar:"إِلَّا أُمَمٌ أَمْثَالُكُم", mean:"«Ular ham sizlar kabi ummatlardir» — An'om, 38"} };

// ================= 33-dars =================
L[33]={ title:"O'zbekiston tabiati", parts:[
 {lbl:B1, h:"Tungi mehmonlar", html:`
  <p>2024-yil fevral, <b>Hisor</b> qo'riqxonasi. Olimlar qor ustidagi kamerani olib, tasvirni ko'rdi va jim qoldi. Kadrda <b>qor qoploni</b>. Orqasida yana biri. Yana biri. Butun bir to'da!</p>
  <p>Bu jonivorni «tog' arvohi» deyishadi: umrini unga bag'ishlagan olim ham o'z ko'zi bilan kam ko'radi. U esa bizning tog'da, Toshkentdan bir kunlik yo'lda yashayapti.</p>
  <p>Uni Himolayda deb o'ylardingizmi? Ko'pimiz fil va jirafani bilamiz-u, <b>hovlimizda kim yashashini</b> bilmaymiz. Shu darsda tanishamiz.</p>`},
 {lbl:KI, h:"To'rt qavatli yurt", html:`
  <p>Botanik <b>Qodir Zokirov</b> yurtimizni balandligiga qarab to'rt qavatga ajratgan va xalqning o'z so'zlari bilan atagan. Bu nomlar bugun ham ilmda ishlatiladi:</p>
  <ul><li><b>Cho'l</b> — saksovul, jayron, toshbaqa, echkemar;</li><li><b>Adir</b> — lola, bug'doyiq, pista, tustovuq pastki to'qayda;</li><li><b>Tog'</b> — archa, yong'oq, do'lana, ayiq, jayra;</li><li><b>Yaylov</b> — past o't, qor, arxar, sug'ur, qor qoploni.</li></ul>
  <p>Bir kunda Qizilqumdan Hisorga borsangiz, ekvatordan Skandinaviyagacha yurgandek bo'lasiz (${GG(25,"Gumboldt darsi")}). Tajribada shu yo'lni bosib o'ting va jonzotlarni toping.</p>`},
 {lbl:KI, h:"Qaytganlar va ketganlar", html:`
  <p><b>Ketdi:</b> <b>Turon yo'lbarsi</b>. Amudaryo to'qaylarida yashardi, oxirgisi XX asrning ikkinchi yarmida yo'qoldi. Gepard ham.</p>
  <p><b>Qaytdi:</b> <b>Xongul</b>, Buxoro bug'usi: bir necha yuzta qolganda qutqarildi, bugun minglab. <b>Jayron</b>: 1977-yilda Buxoro yonida qirqtacha jonivor bilan boshlangan markazdan yuzlab poda chiqdi.</p>
  <p>2026-yil boshida muhofazadagi yerlar <b>5,36 million gektarga</b> yetdi: 2010-yildan olti yarim baravar ko'p, mamlakatning sakkizdan biriga yaqin.</p>
  <p class="note"><b>Ilon chaqsa:</b> uzoqlashing, o'tiring, chaqqan joyni <b>qimirlatmang</b>, uzuk va soatni yeching, 103. <b>Kesmang, so'rmang, bog'lamang, muz bosmang.</b> Ilonni tutmang, imkon bo'lsa uzoqdan suratga oling. <b>Qoraqurt</b> chaqsa ham darhol 103: og'riq bel va qoringa yoyiladi. Dalada uzun etik kiying, tosh ostiga qo'l suqmang, tunda chiroq bilan yuring.</p>`},
 {lbl:CH, h:"O'lchab o'stirilgan", html:`
  ${AR("وَأَنبَتْنَا فِيهَا مِن كُلِّ شَيْءٍ مَّوْزُونٍ")}
  <p><b>Ma'nosi:</b> Va unda <b>o'lchovli</b> har bir narsani undirdik. <span class="src">— Hijr, 19</span></p>
  <p>«Mavzun» — tarozida tortilgan. Mufassirlar: ma'lum miqdorda, hikmat bilan, deb izohlagan.</p>
  <p>Ekolog ham tarozi bilan ishlaydi. Bo'rini yo'qotsang, quyon ko'payadi, o't tugaydi. Lekin ekologiya «qancha bo'lsa, tizim <b>ishlaydi</b>» deydi, xolos. «Bu jonzotning yashashga <b>haqqi</b> bormi?» degan savolga formula yo'q.</p>
  <p>Keyingi oyat uni aytadi: yerda sizlar uchun ham, <b>sizlar rizq bermaydiganlar</b> uchun ham tirikchilik qildik. Qor qoploni bizga foyda bermasligi mumkin. Uning rizqi ham shu yurtda yozilgan.</p>`},
 {lbl:D, h:"Faqat bizda", deep:true, html:`
  <p>Dunyodagi yovvoyi <b>lolalar</b>ning vatani — aynan bizning tog'lar. Gollandiya gulzorlarining bobosi Chimyonda o'sadi. Bir dona lola urug'dan gullashigacha <b>besh-yetti yil</b> kutadi. Uzib olgan odam yetti yilni uzadi, u uyga yetmay so'liydi. Qizil kitobdagisini uzish <b>jarima</b>.</p>
  <p>Olma, yong'oq, bodom, pista, o'rikning yovvoyi qarindoshlari ham shu yerda. Ular — kelajak bog'ining <b>zaxira kaliti</b>: yangi kasallik chiqsa, chidamli gen shulardan izlanadi.</p>
  <p>Amudaryoda <b>kurakburun</b> baliq yashaydi: dinozavrlar zamonidan qolgan oila, burni kurakdek, dumi ipdek ingichka. Dunyoda faqat shu daryoda bor. Suv kamaysa, uning boshqa manzili <b>yo'q</b>.</p>
  <p>Yo'lbars-chi? Qozog'iston Ili deltasida yo'lbarsni qaytarish ishini boshladi: avval to'qay, keyin bug'u, oxirida yo'lbars. Yirtqichni qaytarish uchun avval uning <b>uyini</b> qaytarish kerak.</p>
  <p>Siz nima qila olasiz? Tog'da axlatingizni qaytarib olib keting, lola va toshbaqani uyga olmang (sotib olish — ovga buyurtma), ko'rgan jonivoringizni suratga olib, <b>iNaturalist</b> kabi ilovaga yuboring: olimlar undan foydalanadi.</p>`},
 {lbl:X, h:"Pok yurt", html:`
  ${AR("كُلُوا مِن رِّزْقِ رَبِّكُمْ وَاشْكُرُوا لَهُ ۚ بَلْدَةٌ طَيِّبَةٌ وَرَبٌّ غَفُورٌ")}
  <p><b>Ma'nosi:</b> Robbingizning rizqidan yenglar va Unga shukr qilinglar. <b>Pok yurt</b> va kechirimli Rob! <span class="src">— Saba', 15</span></p>
  <p>Bu so'z o'ngi ham, so'li ham bog' bo'lgan <b>Saba'</b> xalqiga aytilgan. Keyingi oyatda ular yuz o'girdi va bog'lari achchiq meva, yulg'unga aylandi. Pok yurt — <b>bir marta</b> beriladigan unvon emas.</p>
  ${NM(33)}
  <p>Bo'lim tugadi. Libos egasiga hurmat bilan kiyiladi. Shu dam olish kuni tashqariga chiqing va <b>uchta jonzotning nomini</b> bilib qayting: bitta daraxt, bitta qush, bitta o't. Qo'shnilaringiz bilan tanishing.</p>`}
 ],
 quiz:[
  {q:"Zokirov yurtimizni necha mintaqaga ajratgan?", o:["Ikki","To'rt: cho'l, adir, tog', yaylov","O'n","Yetti"], a:1},
  {q:"Ilon chaqsa nima qilinmaydi?", o:["103 ga qo'ng'iroq","Kesish, so'rish va bog'lash","Qimirlatmaslik","Uzukni yechish"], a:1},
  {q:"Lola urug'dan gullashigacha qancha kutadi?", o:["Bir oy","Bir yil","Besh-yetti yil","Ellik yil"], a:2},
  {q:"Buxoro markazida qaysi jonivor ko'paytirildi?", o:["Jayron","Fil","Pingvin","Yo'lbars"], a:0},
  {q:"«Baldatun toyyiba» kimlarga aytilgan?", o:["Saba' xalqiga","Od qavmiga","Rimliklarga","Quraysh"], a:0}],
 think:"Hovlingiz yoki ko'changizda yashaydigan qaysi jonzotning ismini bilmaysiz?"
};
E[33]={ sim:{after:1,id:'gUzb'}, share:{quote:"Lolani uzgan odam yetti yilni uzadi.", ar:"بَلْدَةٌ طَيِّبَةٌ وَرَبٌّ غَفُورٌ", mean:"«Pok yurt va kechirimli Rob» — Saba', 15"} };

Object.assign(GEO.KEY,{
 28:"Cho'lni issiq emas, quruqlik belgilaydi; undagi har jonzot suvni tejashning o'z yo'lini biladi.",
 29:"O'rmon tuproq, yomg'ir va jonzotlarni ushlab turadi; kesilgani tartib bilan, lekin asrlar davomida tiklanadi.",
 30:"O't tagidan o'sadi va moslashgan: poda ko'chib, yer dam olsa, yaylov abadiy boqadi.",
 31:"Arktika — muzli okean, Antarktida — muzli qit'a; oq muz Quyosh nurini qaytarib, Yerni salqin tutadi.",
 32:"Marjon — cho'kayotgan vulqon ustida orol quradigan hayvon; suv bir daraja isisa ham oqaradi.",
 33:"O'zbekiston to'rt qavatli yurt: cho'l, adir, tog', yaylov; yo'qolayotgan jonzotni qaytarsa bo'ladi, bizda bo'lgan."
});
GEO.SECSUM[4]="Beshinchi bo'limda Yerning liboslarini kiyib ko'rdik. Cho'lda sarobni suvdan ajratdik va tuyaga birinchi marta qaragandek qaradik. O'rmonda aqldan ozgan deyilgan dehqonning daraxtlari ostida o'tirdik. Dashtda qaytgan sayg'oqlarni, oqshomgi podaning go'zalligini ko'rdik. Qutbda pingvinlardan navbat berishni o'rgandik. Guruchdek marjonning orol qurganini, uyimizdagi qor qoplonini bildik. Bori', Karim, Ra'uf, Razzoq, Musavvir va Robbun G'afur ismlari bilan tafakkur qildik. Oxirgi bo'limda bu yerga odam kirib keladi.";

Object.assign(GEO.PLUS,{
 28:{qiyos:`<p>Sayohatga ketayotgan odam yukini bitta xaltaga yig'adi, cho'ntaklarini to'ldirmaydi. Tuya ham yog'ini bitta o'rkachga yig'adi, tanasi yengil va salqin qoladi.</p><p><b>Qiyos qayerda tugaydi:</b> xaltani bo'shatib qo'ysa bo'ladi. O'rkach esa tananing o'zi: och qolsa, egilib qoladi.</p>`,
  masala:[
   {q:"Barxan yiliga 15 m yuradi. 300 m naridagi yo'lga necha yilda yetadi?", a:"20 yilda."},
   {q:"400 kg tuya vaznining 25% suvini yo'qotdi. Necha litr ichishi kerak?", a:"≈ 100 litr."},
   {q:"3 kishi 2 kunga cho'lga ketyapti, kuniga 5 litrdan. Zaxira bilan qancha?", a:"30 litr, ikki baravar zaxira bilan 60 litr."}]},
 29:{qiyos:`<p>Eski mahalla: katta uy buzilsa, avval chodir, keyin vaqtinchalik uy, oxirida yana mustahkam uy quriladi. O'rmon ham ochiq joyni shu tartibda egallaydi.</p><p><b>Qiyos qayerda tugaydi:</b> uyni xohlasangiz bir yilda qurasiz. Qari o'rmonni pulga ham, shoshib ham qurib bo'lmaydi.</p>`,
  masala:[
   {q:"Yiliga 10,9 mln gektar kesiladi. Daqiqada necha gektar?", a:"10 900 000 ÷ 525 600 ≈ 21 gektar: o'ttiz futbol maydoni."},
   {q:"Daraxt aylanasi 157 sm. Diametri?", a:"157 ÷ 3,14 = 50 sm."},
   {q:"Daraxt soyasi 12 m, sizning (1,8 m) soyangiz 2,4 m. Daraxt bo'yi?", a:"12 × 1,8 ÷ 2,4 = 9 metr."}]},
 30:{qiyos:`<p>Bankdagi pul: foizini ishlatsangiz, asli turaveradi. Asliga qo'l ursangiz, foiz ham kamayadi. O't — foiz, ildiz — asl.</p><p><b>Qiyos qayerda tugaydi:</b> bank bir tekis foiz beradi. Yaylovniki esa yomg'irga bog'liq: quruq yilda podani kamaytirish kerak.</p>`,
  masala:[
   {q:"Sayg'oq 40 mingdan 4,6 millionga yetdi. Necha marta?", a:"115 marta."},
   {q:"Bir qo'yga yiliga 1,5 gektar yaylov kerak. 120 gektarga nechta?", a:"80 ta."},
   {q:"Yaylov 4 qismga bo'lindi, har birida 3 hafta. Har qism necha hafta dam oladi?", a:"9 hafta."}]},
 31:{qiyos:`<p>Yozda oq ko'ylak bilan qora ko'ylak farqini bilasiz. Muz — Yerning oq ko'ylagi.</p><p><b>Qiyos qayerda tugaydi:</b> ko'ylakni yechib, yana kiyasiz. Muz erisa, ostidagi suv isib, qaytib muzlashiga <b>xalaqit</b> beradi.</p>`,
  masala:[
   {q:"Qiroqqush yiliga 70 000 km uchadi, 30 yil yashaydi. Jami?", a:"2,1 mln km: Oyga borib-kelishning uch baravaridan ko'p (≈ 770 000 km)."},
   {q:"To'dada 5000 pingvin, chetida 500. Navbat teng bo'lsa, vaqtining qancha qismini chetda o'tkazadi?", a:"O'ndan birini."},
   {q:"1981–2010 o'rtachasi 6,2, hozir 4,6 mln km². Necha foiz kam?", a:"1,6 ÷ 6,2 ≈ 26%."}]},
 32:{qiyos:`<p>Cho'kayotgan kemada odamlar tinmay tepaga yangi qavat quryapti. To'xtasa, suv bosadi. Atoll — shunday kema.</p><p><b>Qiyos qayerda tugaydi:</b> kema bir soatda cho'kadi. Vulqon esa yiliga millimetrning ulushida, marjon bemalol yetib oladi.</p>`,
  masala:[
   {q:"1400 m marjon 40 mln yilda o'sgan. Yiliga necha mm?", a:"1 400 000 mm ÷ 40 000 000 = 0,035 mm."},
   {q:"Sog' rif yiliga 5 mm ko'tariladi, dengiz 4 mm. Yetib oladimi?", a:"Ha, zo'rg'a. Oqargan rif esa o'smaydi."},
   {q:"Marjon qoplami 8,9% kamaydi. 1000 gektardan qancha qoldi?", a:"911 gektar."}]},
 33:{qiyos:`<p>To'rt qavatli uy: podvalda biri, tomda boshqasi yashaydi. Zinasi buzilsa, qo'shnilar ajraladi. Yurtimiz qavatlari orasida ham jonzotlar yil bo'yi ko'chib yuradi.</p><p><b>Qiyos qayerda tugaydi:</b> uyda qavat chegarasi — beton. Tabiatda esa asta-sekin va iqlim isisa, <b>tepaga</b> siljiydi. Tomdagining boradigan joyi yo'q.</p>`,
  masala:[
   {q:"Muhofaza 5,36 mln ga, mamlakat 44,9 mln ga. Necha foiz?", a:"≈ 12%: sakkizdan bir."},
   {q:"40 ta jayron har 4 yilda ikki baravar ko'paysa, 20 yilda?", a:"40 × 2⁵ = 1280."},
   {q:"Cho'l 200 m, cho'qqi 4600 m. Har 1 km da 6,5° sovisa, farqi?", a:"4,4 × 6,5 ≈ 29°."}]}
});
Object.assign(BIB,{
  monge:"G. Monge, sarob haqidagi izoh, «Description de l'Égypte», 1799–1809.",
  schmidtN:"K. Schmidt-Nielsen, «Desert Animals», 1964: tuya fiziologiyasi.",
  sahra:"J. Kuper, S. Kröpelin, Sahroyi Kabirning yashil davri, 2006.",
  sawadogo:"Y. Savadogo tajribasi: Right Livelihood mukofoti hujjatlari, 2018.",
  fra25:"FAO, «Global Forest Resources Assessment 2025».",
  karst:"J. Karst va boshqalar, o'rmondagi zamburug' to'rlari da'volarini tekshirish, 2023.",
  crowther:"T. Crowther va boshqalar, dunyodagi daraxtlar soni, 2015.",
  saiga26:"Qozog'iston Ekologiya vazirligi va Biologik xilma-xillik assotsiatsiyasi, sayg'oq sanog'i, 2026-yil iyun.",
  kanaWho:"JSST, Qrim-Kongo gemorragik isitmasi haqida ma'lumotnoma.",
  amundsen:"R. Amundsen, «The South Pole», 1912; R. Huntford, 1979.",
  arktika26:"NASA va NSIDC, Arktika muzining 2026-yil sentabr minimumi.",
  tern:"C. Egevang va boshqalar, qutb qiroqqushi ko'chishi, 2010.",
  darwinC:"C. Darwin, «The Structure and Distribution of Coral Reefs», 1842; Enevetak burg'usi, 1952.",
  gcrmn:"GCRMN, «Status of Coral Reefs of the World: 2025», 2026; NOAA, to'rtinchi global oqarish yakuni.",
  zokirov:"Q. Zokirov, O'zbekiston o'simliklari mintaqalari: cho'l, adir, tog', yaylov, 1947–1955.",
  qizilkitob:"O'zbekiston Respublikasi Qizil kitobi.",
  statuz26:"Milliy statistika qo'mitasi, muhofaza etiladigan tabiiy hududlar, 2026-yil 1-yanvar.",
  ilonWho:"JSST, ilon chaqishida birinchi yordam bo'yicha qo'llanma."
});
GEO.BIBKEYS.push('monge','schmidtN','sahra','sawadogo','fra25','karst','crowther','saiga26','kanaWho','amundsen','arktika26','tern','darwinC','gcrmn','zokirov','qizilkitob','statuz26','ilonWho');
Object.assign(GEO.SOURCES,{
 28:[["quran","G'oshiya, 17; Nur, 39"],["bukhari","2372-hadis"],["monge"],["schmidtN"],["sahra"]],
 29:[["quran","Rahmon, 6; Ibrohim, 24"],["bukhari","3583-hadis"],["hadisuz","Abu Dovud, 5239-hadis"],["sawadogo"],["fra25"],["karst"],["crowther"]],
 30:[["quran","Nahl, 5–7"],["bukhari","2262 va 2370-hadislar"],["saiga26"],["dustbowl"],["kanaWho"]],
 31:[["quran","Ankabut, 60"],["muslim","2937-hadis"],["amundsen"],["arktika26"],["tern"]],
 32:[["quran","Rahmon, 22; An'om, 38"],["ibnkasir"],["darwinC"],["gcrmn"]],
 33:[["quran","Hijr, 19–20; Saba', 15"],["zokirov"],["qizilkitob"],["statuz26"],["ilonWho"]]
});
GEO.GLOSS.push(
 ["Atoll","Halqa shaklidagi marjon orol; ostida cho'kkan vulqon bor. (Geografiya, 32)"],
 ["Barxan","Shamol suradigan, yoysimon qum uyumi. (Geografiya, 28)"],
 ["Cho'llanish","Yerning odam va qurg'oqchilik ta'sirida cho'lga aylanishi. (Geografiya, 28)"],
 ["Himo","Umum foydasi uchun qo'riqlanadigan yaylov; islomdagi qo'riqxona tushunchasi. (Geografiya, 30)"],
 ["Adir","Tog' etagidagi to'lqinsimon past tepaliklar mintaqasi. (Geografiya, 33)"],
 ["Rif","Marjonlar qurgan suv ostidagi tizma. (Geografiya, 32)"],
 ["Sarob","Qizigan havo nurni egishidan ko'rinadigan yolg'on suv. (Geografiya, 28)"],
 ["Tayga","Shimolning igna bargli ulkan o'rmoni. (Geografiya, 29)"],
 ["To'qay","Daryo bo'yidagi qalin o'rmon va changalzor. (Geografiya, 33)"]
);
})();
