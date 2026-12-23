// Astronomiya kitobi — III bo'lim: Quyosh oilasi (14–21-darslar)
(function(){
const B1="Boshlanishi", KI="Astronomiya", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=AST.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const FZ=(n,t)=>`<a href="#fizika/dars-${n}">${t}</a>`;
const L=AST.LESSONS, E=AST.EXTRAS;
Object.assign(AST.NAMES,{
  14:["الْوَهَّابُ","Al-Vahhob","Evazsiz, qayta-qayta in'om etuvchi"],
  15:["الْمُؤْمِنُ","Al-Mu'min","Xavfdan omonlik beruvchi"],
  16:["الْحَفِيظُ","Al-Hafiz","Saqlovchi; asrash Uni charchatmaydi"],
  17:["الْمُقْتَدِرُ","Al-Muqtadir","Qudrati hamma narsaga yetuvchi"],
  18:["الرَّحْمَٰنُ","Ar-Rahmon","Rahmati barcha maxluqotni qamragan"],
  19:["الْعَظِيمُ","Al-Azim","Ulug'; buyukligi idrokka sig'maydi"],
  20:["عَلَّامُ الْغُيُوبِ","Allomul-g'uyub","Barcha g'ayb-yashirin narsalarni biluvchi"],
  21:["الْحَلِيمُ","Al-Halim","Jazoga shoshilmaydigan, yumshoqlik bilan muhlat beruvchi"]
});
for(let n=14;n<=21;n++) AST.SECTIONS[2].l.find(x=>x[0]===n)[2]=AST.NAMES[n][1];

// ================= 14-dars =================
L[14]={ title:"Quyosh", parts:[
 {lbl:B1, h:"Yuz ming yillik nur", html:`
  <p>Derazadan tushgan quyosh nuri qo'lingizni isityapti. U Quyosh yuzasidan sizga <b>sakkiz daqiqada</b> yetib keldi. Lekin yuzasiga chiqquncha qancha yo'l yurganini bilasizmi? O'n minglab, balki yuz ming yil! Uning energiyasi Quyosh markazida tug'ilganda, yer yuzida hali birorta shahar yo'q edi, odamlar g'orlarda yashardi.</p>
  <p>Nega shuncha uzoq? Yo'l bor-yo'g'i 700 ming kilometr, nur esa buni ikki soniyada bosib o'tishi kerak edi. Ichkarida unga nima xalaqit berdi?</p>`},
 {lbl:KI, h:"Gavjum bozordan chiqish", html:`
  <p>Quyosh markazi shunchalik zichki, nur bir santimetr ham yurmay biror zarraga uriladi va <b>tasodifiy tomonga</b> buriladi. Yana uriladi, yana buriladi. Hayit kuni gavjum bozorda ko'zi yumuq odam eshikni qidirgandek. Bu — «mast odam yurishi» deb ataladigan harakat. Tajribada bitta nur zarrasini chiqarib yuborishga urinib ko'ring.</p>
  <p>Markazda harorat <b>15 million daraja</b>. Har soniyada 600 million tonna vodorod geliyga aylanadi va shundan <b>to'rt million tonnasi</b> sof energiya bo'lib ketadi (${FZ(12,"Quyosh — energiya manbai")} darsi). U shu tezlikda ham yana besh milliard yilga yetadi.</p>
  <p>Kattaligi: yoniga 109 ta Yer tiziladi, ichiga esa <b>1,3 million</b> Yer sig'adi. Butun Quyosh oilasidagi moddaning 99,8 foizi — Quyoshning o'zi. Qolgan hammamiz — qozon atrofidagi ushoq.</p>`},
 {lbl:KI, h:"Tinch ko'ringan bo'ron", html:`
  <p>Yuzasi 5500 daraja. Unda qoramtir <b>dog'lar</b> bor: magnit maydon issiqni to'sib qo'ygan, «salqin» (3500–4000 daraja) joylar. Har biri Yerdek yoki undan katta. Dog'lar soni <b>11 yilda</b> ko'payib-kamayadi.</p>
  <p>Goh-goh u milliardlab tonna qizigan gazni fazoga otadi. 1859-yilda shunday bo'ron Yerga urildi: telegraf simlaridan uchqun chiqdi, shimol yog'dusi Kuba orolida ham ko'rindi. Bugun shunday bo'lsa, elektr tarmoqlari va sun'iy yo'ldoshlar jiddiy zarar ko'radi. Shuning uchun «Quyosh ob-havosi» har kuni kuzatiladi. 2024-yil may oyidagi bo'ronda qutb yog'dusi ancha janubda ham ko'rindi.</p>
  <p class="note"><b>Teri uchun:</b> yozda soat 11 dan 16 gacha soyada bo'ling, bosh kiyim va ko'zoynak taqing. Lekin butunlay qochmang ham: ertalabki nur D vitamini va yaxshi uyqu uchun kerak.</p>`},
 {lbl:CH, h:"Yonib turgan chiroq", html:`
  <p>Qur'on Oyni nur, Quyoshni esa <b>chiroq</b> deydi, uning ustiga yana bir sifat qo'shadi: «vahhoj» — lovullab yonuvchi, ham yorug', ham issiq.</p>
  ${AR("وَجَعَلْنَا سِرَاجًا وَهَّاجًا")}
  <p><b>Ma'nosi:</b> Va lovullab turgan bir chiroqni (Quyoshni) paydo qildik. <span class="src">— Naba, 13</span></p>
  <p>Chiroq — uy uchun yoqiladigan narsa. Bo'sh uyga chiroq yoqilmaydi. Suraning shu joyida yer to'shak, tog'lar qoziq, uyqu orom, kecha libos deb sanaladi: xuddi mehmonga xona tayyorlagandek. Chiroq ham o'z o'rnida.</p>
  <p>Fizik chiroqning qancha yonilg'isi qolganini aytadi. Uni aynan biz uchun kerakli uzoqlikka <b>osib qo'ygan</b> niyatni esa o'lchab bo'lmaydi. U o'zining million tonnalab vaznini har soniya yo'qotib, bizdan hech narsa so'ramaydi.</p>`},
 {lbl:D, h:"Quyoshga tekkan apparat", deep:true, html:`
  <p>G'alati jumboq: yuzasi 5500 daraja, tashqi qavati — <b>toj</b> esa million darajadan ortiq. Olovdan uzoqlashgan sari issiqroq! Magnit maydonidagi to'lqin va portlashlar aybdor deyiladi, lekin to'liq javob hali yo'q.</p>
  <p>Shuni bilish uchun NASA «Parker» zondini yubordi. 2024-yil 24-dekabrda u Quyosh yuzasidan 6,1 million kilometrgacha yaqinlashdi va soatiga <b>690 ming kilometr</b> tezlikda uchdi: odam yasagan eng tez narsa. Toshkentdan Makkagacha 20 soniya. Oldidagi qalqoni 11 santimetr qalinlikdagi uglerod ko'pik.</p>
  <p>Quyosh yana bir narsa sochadi: <b>neytrino</b>. Hozir, shu soniyada, tirnog'ingizdan 60 milliardga yaqin neytrino o'tib ketdi, birortasi ham sizga tegmadi. Ular Quyosh markazidan to'g'ri chiqadi, sakkiz daqiqada yetadi. Nur bizga Quyoshning uzoq o'tmishini aytsa, neytrino — hozirini.</p>
  <p>Quyosh aslida sariq emas, <b>oq</b>. Uni havomiz sarg'aytiradi.</p>`},
 {lbl:X, h:"Evazsiz bergan", html:`
  <p>Noningizdagi quvvat ham, daryodagi suvni ko'targan ham, shamolni haydagan ham — o'sha chiroq. U bir marta ham hisob yubormagan. Undan ham saxiyroq Zot esa uni bizga <b>so'ramasimizdan oldin</b> yoqib qo'ygan:</p>
  ${AR("وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ۚ إِنَّكَ أَنتَ الْوَهَّابُ")}
  <p><b>Ma'nosi:</b> Bizga O'z huzuringdan rahmat ato et. Albatta, Sen Vahhobsan. <span class="src">— Oli Imron, 8</span></p>
  ${NM(14)}
  <p>Ertaga birinchi nur yuzingizga tushganda, eslang: u yuz ming yil yo'l yurib, aynan sizga keldi.</p>`}
 ],
 quiz:[
  {q:"Nur Quyosh yuzasidan bizga qancha vaqtda keladi?", o:["Bir zumda","8 daqiqada","Bir kunda","Bir yilda"], a:1},
  {q:"Markazda tug'ilgan energiya yuzaga nega juda sekin chiqadi?", o:["Yo'l uzoq","Zarralarga urilib, tasodifiy buriladi","Sovuq","Magnit tortadi"], a:1},
  {q:"Quyosh ichiga taxminan nechta Yer sig'adi?", o:["109","1000","1,3 million","1 milliard"], a:2},
  {q:"Quyosh dog'lari nega qoramtir?", o:["Teshik","Atrofidan salqinroq","Kuygan","Soya"], a:1},
  {q:"Naba surasida Quyosh nimaga o'xshatilgan?", o:["Lovullagan chiroqqa","Ko'zguga","Toshga","Gulga"], a:0}],
 think:"Siz kimga Quyoshdek — hisob yubormay — bera olasiz? Bugun kimga?"
};
E[14]={ sim:{after:1,id:'aSunWalk'}, share:{quote:"Quyosh bir marta ham hisob yubormagan.", ar:"وَجَعَلْنَا سِرَاجًا وَهَّاجًا", mean:"«Va lovullab turgan bir chiroqni paydo qildik» — Naba, 13"} };

// ================= 15-dars =================
L[15]={ title:"Merkuriy va Venera", parts:[
 {lbl:B1, h:"127 daqiqa", html:`
  <p>1982-yil 1-mart. Sovet apparati «Venera-13» bulutlarni yorib o'tib, Yerning eng yaqin «opasi» yuzasiga qo'ndi. Muhandislar uni bank seyfidek qilib yasagan edi. Hisob bo'yicha 32 daqiqa chidashi kerak edi. U <b>127 daqiqa</b> yashadi, sarg'ish toshlarning suratini yubordi va jim qoldi.</p>
  <p>Kechqurun g'arbda ko'z qamashtiradigan o'sha go'zal yulduz, shoirlar Zuhro deb atagan Venera, yaqindan qaraganda qo'rg'oshin eriydigan <b>pech</b> ekan. Kattaligi, og'irligi Yernikidek. Unda nega biri jannat, biri do'zaxga o'xshaydi?</p>`},
 {lbl:KI, h:"Yaqin turgan issiqroq bo'lishi kerakmi?", html:`
  <p>Quyoshga eng yaqini — <b>Merkuriy</b>. Mantiqan eng issig'i ham u bo'lishi kerak. Yo'q! Merkuriyda kunduzi 430 daraja, kechasi esa <b>−180</b>. Havosi deyarli yo'q: ko'rpasiz uxlagan odamdek, Quyosh ketishi bilan muzlaydi. Hatto qutblaridagi doim soya chuqurlarda <b>muz</b> bor.</p>
  <p><b>Venera</b> ikki baravarga yaqin uzoqroq, lekin kecha-yu kunduz, qutbda ham, ekvatorda ham <b>464 daraja</b>. Sababi — qalin karbonat angidrid ko'rpasi: bosimi Yernikidan 90 marta ko'p, okeanning 900 metr tubidagidek. Issiq kiradi, chiqa olmaydi. Bulutlaridan suv emas, <b>sulfat kislota</b> yog'adi, u ham yerga yetmay bug'lanadi.</p>
  <p>Tajribada sayyoralardan atmosferani olib, qaytarib ko'ring.</p>`},
 {lbl:KI, h:"G'alati kunlar", html:`
  <p>Venera teskari aylanadi: u yerda Quyosh <b>g'arbdan chiqadi</b>. Va shunday sekinki, o'z o'qi atrofida bir aylanishi (243 kun) Quyosh atrofida aylanishidan (225 kun) uzoqroq. Ya'ni kuni yilidan uzun!</p>
  <p>Merkuriyda yil 88 kun, bir tongdan keyingi tonggacha esa 176 kun. Tug'ilgan kuningizni kuniga ikki marta nishonlardingiz.</p>
  <p>Ikkalasi ham Yer yo'lining ichida bo'lgani uchun Quyoshdan uzoqlashmaydi. Venera faqat <b>kechqurun g'arbda</b> yoki <b>tongda sharqda</b> ko'rinadi, yarim tunda hech qachon. Shuning uchun qadimda uni ikki yulduz deb o'ylashgan: xalqimizda ham Tong yulduzi, ham Oqshom yulduzi bor. Musulmon olimlari Quyosh gardishi oldidan o'tgan qora dog'larni ham yozib qoldirgan. Ularning qaysi biri sayyora, qaysi biri Quyosh dog'i bo'lgani hozir ham bahsli.</p>`},
 {lbl:CH, h:"Yurib-yurib yashirinuvchilar", html:`
  <p>Bu ikki sayyora osmonda g'alati yuradi: oldinga ketadi, to'xtaydi, orqaga qaytadi va Quyosh nurida <b>g'oyib bo'ladi</b>. Takvir surasida shunday qasam bor:</p>
  ${AR("فَلَا أُقْسِمُ بِالْخُنَّسِ ۝ الْجَوَارِ الْكُنَّسِ")}
  <p><b>Ma'nosi:</b> Qasam ichaman (ortga) chekinuvchilar, yurib, (inlariga) yashirinuvchilar bilan. <span class="src">— Takvir, 15–16</span></p>
  <p>Hazrati Alidan (roziyallohu anhu) va ko'p mufassirlardan bular <b>yulduzlar</b> ekani rivoyat qilingan: kunduzi yashirinadi, kechasi ko'rinadi. Ba'zilari aynan besh ko'rinadigan sayyorani tushungan, chunki ular to'xtab, orqaga qaytadi. Boshqa mufassirlar kiyik yoki yovvoyi sigir ham degan. Bugun internetda buni «qora tuynuk» deb tarqatishadi, lekin salafdan bunday izoh yo'q. Chiroyli gap dalil emas.</p>
  <p>Fan sayyora nega ortga qaytib ko'rinishini tushuntiradi (11-dars). Osmonni qasamga arziydigan qilgan narsa nima ekanini esa o'zimiz o'ylashimiz kerak.</p>`},
 {lbl:D, h:"Ikki opa-singilning taqdiri", deep:true, html:`
  <p>Olimlar Venerada bir paytlar suv bo'lgan bo'lishi mumkin deb taxmin qiladi. Quyoshga yaqinroq bo'lgani uchun suvi bug'langan, bug' esa kuchli issiqxona gazi: yana isigan, yana bug'langan. Oxirida qaytish yo'li yopilgan. Bu — <b>zanjirli issiqxona</b>. Boshqa taxminga ko'ra suv hech qachon suyuq bo'lib ulgurmagan. Bahs hal bo'lishi uchun yangi missiyalar tayyorlanyapti.</p>
  <p>Yerda ham karbonat angidrid Veneradagidek ko'p. Faqat u havoda emas, <b>toshda</b>: ohaktoshda qamalgan. Uni suv va tirik jon toshga aylantirgan (kimyo kitobidagi ${`<a href="#kimyo/dars-38">havo va iqlim</a>`} darsini eslang). Suv — bizni Venera bo'lishdan saqlagan qo'riqchi.</p>
  <p>Merkuriyning temir yadrosi haddan tashqari katta: diametrining 85 foizicha. Sovib, siqilgani uchun butun sayyora radiusi bir necha kilometr <b>kichraygan</b>, yuzasi quruq olmadek burishgan.</p>
  <p>Veneraning 50 kilometr balandligida esa bosim va harorat Yernikiga o'xshaydi. Ba'zi olimlar o'sha yerda suzuvchi stansiyani orzu qiladi.</p>`},
 {lbl:X, h:"Omonlikdagi uy", html:`
  <p>Uzoqdan eng go'zali — eng dahshatlisi ekan. Yaltiragan hamma narsaga ham yaqinlashish shart emas. O'rtadagi, oddiy moviy sayyora esa <b>omonlik</b> maskani bo'lib chiqdi.</p>
  ${AR("الَّذِي أَطْعَمَهُم مِّن جُوعٍ وَآمَنَهُم مِّنْ خَوْفٍ")}
  <p><b>Ma'nosi:</b> U ularni ochlikdan to'ydirgan va xavfdan omon qilgan Zotdir. <span class="src">— Quraysh, 4</span></p>
  ${NM(15)}
  <p>Kechqurun g'arbda yoki tongda sharqda miltillamaydigan eng yorqin nuqtani ko'rsangiz, bilingki — Venera. Unga qarab, oyog'ingiz ostidagi salqin tuproqqa shukr qiling.</p>`}
 ],
 quiz:[
  {q:"Eng issiq sayyora qaysi?", o:["Merkuriy","Venera","Yer","Mars"], a:1},
  {q:"Veneraning issiqligi sababi nima?", o:["Quyoshga eng yaqin","Qalin karbonat angidrid atmosferasi","Vulqon","Tez aylanishi"], a:1},
  {q:"Venerada Quyosh qayerdan chiqadi?", o:["Sharqdan","G'arbdan","Shimoldan","Chiqmaydi"], a:1},
  {q:"Venerani qachon ko'rib bo'lmaydi?", o:["Kechqurun g'arbda","Tongda sharqda","Yarim tunda tepada","Shafaqda"], a:2},
  {q:"Yerdagi karbonat angidridning ko'pi qayerda?", o:["Havoda","Ohaktoshda","Oyda","Muzda"], a:1}],
 think:"Uzoqdan Venera kabi yaltiragan qaysi narsa yaqindan boshqacha chiqqan?"
};
E[15]={ sim:{after:1,id:'aBlanket'}, share:{quote:"Uzoqdan eng go'zali yaqindan pech ekan. Oddiy moviy uyga shukr.", ar:"الَّذِي أَطْعَمَهُم مِّن جُوعٍ وَآمَنَهُم مِّنْ خَوْفٍ", mean:"«U ularni ochlikdan to'ydirgan va xavfdan omon qilgan» — Quraysh, 4"} };

// ================= 16-dars =================
L[16]={ title:"Yer — kosmosdagi beshik", parts:[
 {lbl:B1, h:"Xira moviy nuqta", html:`
  <p>1990-yil 14-fevral. «Voyajer-1» Quyosh oilasidan chiqib ketyapti. Olimlar undan oxirgi iltimos qildi: orqangga burilib, uyimizni bir suratga ol. U olti milliard kilometrdan surat yubordi. Quyosh nurining xira yo'lagida <b>bitta nuqta</b>, surat pikselidan ham kichik.</p>
  <p>O'sha nuqtada siz bilgan hamma narsa bor edi: hamma urushlar, hamma to'ylar, barcha podshohlar va barcha onalar. Ka'ba ham, sizning ko'changiz ham. Chang zarrasidek.</p>`},
 {lbl:KI, h:"Bitta nuqtada nechta baxtli tasodif?", html:`
  <p>Yaqinroq kelaylik. Bu nuqtaning boshqalardan farqi ro'yxati uzun:</p>
  <ul><li><b>Suyuq suv</b> yuzasida barqaror turgan yagona ma'lum sayyora.</li>
  <li><b>Atmosfera</b>: olma po'stidek yupqa. Yarmidan ko'pi pastki 6 kilometrda. U nafas, ko'rpa va qalqon.</li>
  <li><b>Magnit maydon</b>: Quyosh zarralarini buradi (${FZ(23,"magnit va Yerning qalqoni")}).</li>
  <li><b>Harakatlanuvchi po'stloq</b>: tog'larni ko'taradi, uglerodni aylantiradi. Uning narxi — zilzila.</li>
  <li><b>Katta Oy</b>: o'qni ushlab turadi (3-dars).</li></ul>
  <p>Bularning birortasi yetishmasa, hayot kitobi boshqacha yozilardi yoki yozilmasdi. Tajribada Yerdan uzoqlashib boring va qachon ko'zdan yo'qolishini ko'ring.</p>`},
 {lbl:KI, h:"Tepadan ko'ringan manzara", html:`
  <p>Kosmosga chiqqan odamlarda takrorlanadigan holat bor: ular Yerga qarab yig'laydi. Olimlar buni «<b>tepadan ko'rish ta'siri</b>» deb atagan. Chegaralar ko'rinmaydi. Havo qavati esa qo'rqinchli darajada yupqa: birlashgan stansiyadan tong 90 daqiqada bir marta otadi va har safar gorizontda ingichka moviy chiziq yonadi.</p>
  <p>O'sha chiziq — bizning hammamiz. Metrli globusda butun nafas oladigan havo <b>yarim millimetrga</b> yaqin.</p>
  <p>Sun'iy yo'ldoshlar endi shu uyning «shifokori»: muzliklarni, o'rmonlarni, Orol dengizining qurishini har kuni o'lchab turadi. Orol bir umr davomida ko'z o'ngimizda xaritadan o'chdi. Kosmosdan bu juda aniq ko'rinadi: <b>odam ham</b> sayyorani o'zgartira olar ekan.</p>`},
 {lbl:CH, h:"Saqlangan tom", html:`
  <p>Har kuni Yerga o'nlab tonna kosmik chang va tosh tushadi. Deyarli hammasi havoda yonib, chiroyli chiziq bo'lib qoladi. Zararli nurlarni ozon yutadi. Uyning tomi bor:</p>
  ${AR("وَجَعَلْنَا السَّمَاءَ سَقْفًا مَّحْفُوظًا ۖ وَهُمْ عَنْ آيَاتِهَا مُعْرِضُونَ")}
  <p><b>Ma'nosi:</b> Osmonni saqlangan tom qilib qo'ydik. Ular esa undagi belgilardan yuz o'giradilar. <span class="src">— Anbiyo, 32</span></p>
  <p>Mufassirlar «saqlangan»ni tushib ketishdan, buzilishdan yoki shaytonlardan saqlangan deb izohlagan. Ozon va magnit maydonni bilgan odam shu so'z ostida yana bir ne'matni his qilsa, bu tafakkur. Faqat uni oyatning <b>yagona ma'nosi</b> deb e'lon qilmaymiz.</p>
  <p>Oyatning ikkinchi yarmi esa bizga: tom bor, qaraydigan kam. Biz kattaroq uy qidirib, tomimizga qaramay qo'ydik.</p>`},
 {lbl:D, h:"To'rt yarim milliard yillik uy", deep:true, html:`
  <p>Yer yoshi 4,54 milliard yil. Shu vaqtni <b>bir sutka</b> desak: hayot izlari ertalab soat to'rtlarda, dinozavrlar kechqurun o'n birga yaqin, butun yozilgan tarix esa yarim tunga <b>0,1 soniya</b> qolganda.</p>
  <p>Havodagi kislorod boshidan bo'lmagan. Uni taxminan 2,4 milliard yil avval mitti bakteriyalar chiqara boshladi. Nafas olayotgan har bir jon o'sha ko'rinmas bog'bonlarga qarzdor.</p>
  <p>Suv qayerdan keldi? Bir qismi Yerni hosil qilgan toshlarning o'zida, bir qismini asteroidlar olib kelgan deyiladi. Aniq ulushi hali o'rganilyapti. Butun okean ham aslida nam parda: Yer og'irligining <b>0,02 foizi</b>.</p>
  <p>Yer ostimizda ham sayyora: 2900 kilometr chuqurlikdan suyuq temir boshlanadi. Eng chuqur quduq esa 12 kilometr, xolos. Biz Plutonni oyog'imiz ostidan yaxshiroq bilamiz.</p>`},
 {lbl:X, h:"Uni saqlash charchatmaydi", html:`
  <p>Ota-ona bolaning ustini bir kechada necha marta yopadi va charchaydi. Butun osmon va yerni saqlab turish-chi? Oyatal kursiyda shunday deyiladi:</p>
  ${AR("وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ")}
  <p><b>Ma'nosi:</b> Uning kursiysi osmonlar va yerni qamragan. Ularni saqlash Unga og'irlik qilmaydi. U oliy va ulug'dir. <span class="src">— Baqara, 255</span></p>
  ${NM(16)}
  <p>Bugun kechqurun Oyatal kursiyni shu so'zga — «hifzuhuma»ga yetganda to'xtab o'qing. O'sha xira moviy nuqtani va uning ichidagi o'zingizni eslang.</p>`}
 ],
 quiz:[
  {q:"«Xira moviy nuqta» suratini qaysi apparat olgan?", o:["Habbl","Voyajer-1","Uebb","Apollon"], a:1},
  {q:"Metrli globusda nafas olinadigan havo qalinligi qancha bo'lardi?", o:["10 sm","1 sm","Yarim millimetrga yaqin","1 metr"], a:2},
  {q:"Yerning yoshi taxminan qancha?", o:["4,5 ming yil","4,5 million yil","4,5 milliard yil","45 milliard yil"], a:2},
  {q:"Havodagi kislorodni dastlab kim chiqargan?", o:["Daraxtlar","Mitti bakteriyalar","Vulqonlar","Baliqlar"], a:1},
  {q:"Anbiyo surasida osmon nimaga o'xshatilgan?", o:["Gilamga","Saqlangan tomga","Dengizga","Devorga"], a:1}],
 think:"Olti milliard kilometrdan qarasangiz, bugungi tashvishingiz qanday ko'rinadi? Nimasi baribir muhim bo'lib qoladi?"
};
E[16]={ sim:{after:1,id:'aBlueDot'}, share:{quote:"O'sha nuqtada barcha podshohlar va barcha onalar bor edi.", ar:"وَجَعَلْنَا السَّمَاءَ سَقْفًا مَّحْفُوظًا", mean:"«Osmonni saqlangan tom qilib qo'ydik» — Anbiyo, 32"} };

// ================= 17-dars =================
L[17]={ title:"Oy — hamroh", parts:[
 {lbl:B1, h:"To'qnashuvdan tug'ilgan", html:`
  <p>«Apollon» uchuvchilari Oydan 382 kilogramm tosh olib keldi. Olimlar uni Yer toshi bilan solishtirib, hayron bo'ldi: kislorod imzosi <b>bir xil</b>. Go'yo bir uyning ikki g'ishti. Lekin Oyda temir yadro juda kichik, suvi deyarli yo'q.</p>
  <p>Eng kuchli taxmin shunday: Yer endi qotayotgan paytda unga <b>Marsdek keladigan</b> sayyora urildi. Erigan tosh fazoga sachradi, halqa bo'ldi va undan Oy yig'ildi. Eng dahshatli falokatdan eng muloyim chiroq chiqdi.</p>`},
 {lbl:KI, h:"Dengizni ko'taruvchi", html:`
  <p>Oy bizdan o'rtacha 384 400 kilometr uzoqda: orasiga 30 ta Yer sig'adi. Shu uzoqlikdan u butun okeanni <b>tortadi</b>. Oyga qaragan tomonda suv bo'rtadi, teskari tomonda ham bo'rtadi (u yerda tortish kuchsizroq, suv «orqada qoladi»). Yer esa shu ikki bo'rtiq ostida aylanadi: ko'p sohillarda suv kuniga <b>ikki marta</b> ko'tariladi.</p>
  <p>Quyosh ham tortadi, kuchi Oynikining yarmicha. Yangi oy va to'lin oyda ikkalasi bir chiziqda turib, eng katta ko'tarilish bo'ladi. Yarim oyda esa bir-birini susaytiradi. Kanadaning Fandi ko'rfazida suv <b>16 metrgacha</b> ko'tariladi, besh qavatli uydek.</p>
  <p>Tajribada Oyni aylantirib, sohildagi suvni kuzating.</p>`},
 {lbl:KI, h:"Shamolsiz olam", html:`
  <p>Oyda havo yo'q. Demak, ovoz yo'q, shamol yo'q, osmon kunduzi ham qora. 1969-yilda qoldirilgan oyoq izi <b>millionlab yil</b> turadi. Tortish kuchi Yernikining oltidan biri: 60 kiloli odam 10 kilodek yengil.</p>
  <p>Ko'zimiz ko'radigan qora dog'lar — «dengizlar», aslida milliardlab yil avval qotgan lava. Kraterlar — meteorit izlari, ularning birortasi yuvilmagan, chunki yuvadigan suv yo'q. Bizning Yer ham shunday urilgan, faqat yomg'ir va daryolar izlarni o'chirgan.</p>
  <p>Janubiy qutbidagi abadiy soyali chuqurlarda <b>muz</b> topildi. Shuning uchun davlatlar endi aynan o'sha yoqqa intilyapti: suv — ichimlik ham, nafas ham, raketa yonilg'isi ham.</p>`},
 {lbl:CH, h:"Oy yorilgan kecha", html:`
  <p>Makka mushriklari Payg'ambarimizdan (sollallohu alayhi vasallam) mo'jiza so'radi. Abdulloh ibn Mas'ud (roziyallohu anhu) ko'rgan guvoh sifatida aytadi: Oy <b>ikkiga bo'lindi</b> va U zot: «Guvoh bo'linglar!» dedilar (Buxoriy, 3636). Qur'on ham shu bilan boshlanadigan surada:</p>
  ${AR("اقْتَرَبَتِ السَّاعَةُ وَانشَقَّ الْقَمَرُ")}
  <p><b>Ma'nosi:</b> (Qiyomat) soati yaqinlashdi va Oy yorildi. <span class="src">— Qamar, 1</span></p>
  <p>Bu yerda halol bo'laylik. Internetda «NASA Oydagi yoriqni topdi, olim musulmon bo'ldi» degan surat aylanadi. U — Oydagi oddiy <b>jo'yak</b> (rille), bunday jo'yaklar yuzlab, ular lava yoki cho'kishdan hosil bo'lgan. NASA bunday xulosa bermagan.</p>
  <p>Mo'jizaning dalili surat emas, <b>ishonchli rivoyat</b>. Mo'jiza ta'rifiga ko'ra odatdagi qonundan tashqari ishdir, uni qoldiq iz bilan isbotlashga urinish shart emas. Yolg'on dalil haqiqatga xizmat qilmaydi, uni zaiflashtiradi.</p>`},
 {lbl:D, h:"Sekin xayrlashuv", deep:true, html:`
  <p>Uchuvchilar Oyda ko'zgu qoldirgan. Unga lazer yuborib, qaytishini sanasak, masofa santimetrgacha chiqadi: Oy yiliga <b>3,8 santimetr</b> uzoqlashyapti. Suv ko'tarilishi Yer aylanishini tormozlaydi, yo'qolgan harakat Oyga o'tib, uni yuqoriga itaradi.</p>
  <p>Demak, qadimda u yaqinroq va kattaroq ko'ringan, kun esa qisqaroq edi (2-dars).</p>
  <p>Oy bilan bog'liq afsonalar ko'p. Statistikada to'lin oyda jinoyat, tug'ruq yoki tutqanoq ko'payishi <b>tasdiqlanmagan</b>. Ekin ekishga bevosita ta'siri ham isbotlanmagan. Uning haqiqiy ta'siri — suv ko'tarilishi va yorug'lik: ko'p dengiz jonivorlari aynan to'lin oydan keyin ko'payadi.</p>
  <p>Ufqdagi ulkan Oy — ko'zning aldanishi. Qo'lingizni cho'zib, tirnog'ingiz bilan o'lchang: tepada ham, ufqda ham bir xil.</p>`},
 {lbl:X, h:"Qudratli Podshoh huzurida", html:`
  <p>To'qnashuvdan chiroq, tortishishdan nafas olayotgan dengiz, jimlikda qotgan iz. Oy — Yerning eng yaqin saboqdoshi: ikkisi bir materialdan, lekin birida hayot bor, birida yo'q.</p>
  <p>Qamar surasi Oyning yorilishi bilan boshlanib, taqvodorlarning manzili bilan tugaydi:</p>
  ${AR("فِي مَقْعَدِ صِدْقٍ عِندَ مَلِيكٍ مُّقْتَدِرٍ")}
  <p><b>Ma'nosi:</b> Rostlik o'rindig'ida, qudratli Podshoh huzurida. <span class="src">— Qamar, 55</span></p>
  ${NM(17)}
  <p>E'tibor bering: <b>rostlik</b> o'rindig'i. Mo'jizani yolg'on surat bilan himoya qilmaslik ham shu o'rindiqqa olib boradigan qadam.</p>`}
 ],
 quiz:[
  {q:"Oyning paydo bo'lishi haqidagi eng kuchli taxmin?", o:["Yerdan uzilgan bulut","Marsdek jismning Yerga urilishi","Quyosh bo'lagi","Kometa"], a:1},
  {q:"Suv ko'tarilishi qachon eng katta bo'ladi?", o:["Yarim oyda","Yangi va to'lin oyda","Har doim bir xil","Faqat qishda"], a:1},
  {q:"Oydagi oyoq izi nega o'chmaydi?", o:["Muzlagan","Shamol va suv yo'q","Bo'yalgan","Chuqur"], a:1},
  {q:"«NASA topgan yoriq» surati aslida nima?", o:["Isbot","Oddiy jo'yak (rille)","Daryo","Yo'l"], a:1},
  {q:"Oy yiliga qancha uzoqlashadi?", o:["3,8 sm","3,8 m","3,8 km","Uzoqlashmaydi"], a:0}],
 think:"Hayotingizdagi qaysi «to'qnashuv»dan keyin sizga nur beradigan narsa paydo bo'ldi?"
};
E[17]={ sim:{after:1,id:'aTide'}, share:{quote:"Yolg'on dalil haqiqatga xizmat qilmaydi, uni zaiflashtiradi.", ar:"فِي مَقْعَدِ صِدْقٍ عِندَ مَلِيكٍ مُّقْتَدِرٍ", mean:"«Rostlik o'rindig'ida, qudratli Podshoh huzurida» — Qamar, 55"} };

// ================= 18-dars =================
L[18]={ title:"Mars", parts:[
 {lbl:B1, h:"Quruq daryolar sayyorasi", html:`
  <p>Tasavvur qiling, notanish shaharga keldingiz. Ko'prik bor, o'zan bor, silliqlangan toshlar bor, sohil chizig'i bor. Faqat bitta narsa yo'q: <b>suv</b>. Bir tomchi ham. Bu shaharda qachondir nimadir yuz bergan.</p>
  <p>Mars — aynan shu. Yo'ldoshlar unda minglab kilometrli quruq daryolarni, deltalarni, ko'l tublarini suratga oldi. «Kyuriositi» aravachasi dumaloq shag'al topdi: uni faqat oqar suv yumaloqlaydi. Suv qayerga ketdi?</p>`},
 {lbl:KI, h:"Qalqonini yo'qotgan", html:`
  <p>Mars Yerdan ikki baravar kichik, og'irligi esa o'ndan bir. Kichik narsa tez soviydi: bir piyola choy choynakdan avval soviganidek. Uning temir yuragi tindi va <b>magnit qalqon</b> o'chdi. Quyosh shamoli havosini milliardlab yil davomida uchirib ketdi. Havo kamaygach, suv ham turolmadi: bir qismi uchdi, bir qismi yer ostida va qutblarda <b>muz</b> bo'lib qoldi.</p>
  <p>Bugun bosim Yernikining yuzdan biridan ham kam, o'rtacha harorat <b>−63</b>. Bir stakan suv qo'ysangiz, bir vaqtda ham qaynaydi, ham muzlaydi.</p>
  <p>Tortish kuchi Yernikining 38 foizi. Tajribada turli olamlarda sakrab ko'ring.</p>`},
 {lbl:KI, h:"Robotlar yashaydigan sayyora", html:`
  <ul><li>Quyosh tizimining eng baland tog'i — <b>Olimp</b>, 22 kilometr: Everestdan ikki yarim baravar. Etagining eni 600 kilometr, shuning uchun chiqayotganingizni sezmaysiz.</li>
  <li><b>Mariner vodiysi</b>: 4000 kilometr, Toshkentdan Istanbulgacha bo'lgan yo'ldan ham uzun.</li>
  <li>Osmoni sarg'ish-pushti, Quyosh botishi esa <b>moviy</b>: Yernikining aksi. Sababi — havodagi mayda chang.</li>
  <li>Kuni 24 soatu 37 daqiqa: bizga juda o'xshaydi. Yili 687 kun.</li></ul>
  <p>U yerda hozir faqat robotlar yashaydi. 2021–2024-yillarda «<b>Injenuiti</b>» vertolyoti 72 marta uchdi: boshqa olamda uchgan birinchi apparat. Yerdan buyruq 3 dan 22 daqiqagacha boradi, shuning uchun ular ko'p narsani o'zi hal qiladi. Odam u yoqqa olti-to'qqiz oyda yetadi, radiatsiya va qaytish masalasi esa hali yechilmagan.</p>`},
 {lbl:CH, h:"Suvingiz yerga singib ketsa", html:`
  <p>Mars suvini yo'qotgan qo'shnimiz. Mulk surasi bitta savol bilan tugaydi:</p>
  ${AR("قُلْ أَرَأَيْتُمْ إِنْ أَصْبَحَ مَاؤُكُمْ غَوْرًا فَمَن يَأْتِيكُم بِمَاءٍ مَّعِينٍ")}
  <p><b>Ma'nosi:</b> Ayting: «Xabar bering-chi, agar suvingiz (yerga) singib ketsa, sizga kim oqar suv keltiradi?» <span class="src">— Mulk, 30</span></p>
  <p>Oyat Makka ahliga, ularning quduqlariga qarab aytilgan. Bugun esa boshimiz ustida shu savolning <b>rangli surati</b> qizarib turibdi. Suv — sayyoraga abadiy biriktirilgan narsa emas ekan.</p>
  <p>Orolni ko'rgan xalq bu savolni hammadan yaxshi tushunadi. Mars suvini ushlab qololmadi, uning ixtiyorida emas edi. Bizning ixtiyorimizda esa bir narsa bor: jo'mrak.</p>`},
 {lbl:D, h:"Hayot bormidi?", deep:true, html:`
  <p>2025-yilda «Perseverans» aravachasi qadimgi daryo o'zanidagi toshda «qoplon dog'lari» topgani e'lon qilindi. Yerda bunday dog'larni ko'pincha mikroblar hosil qiladi, lekin jonsiz kimyo ham qila oladi. Olimlar buni «<b>ehtimoliy</b> belgi» deb atadi, isbot demadi. Aniq javob uchun toshni Yerga olib kelish kerak.</p>
  <p>1976-yilda «yuz» rasmi mashhur bo'ldi: Marsda odam yuziga o'xshagan tepalik. Yaxshiroq kamera bilan qaraganda oddiy qoya chiqdi. Miyamiz hamma joydan <b>yuz</b> qidiradi: bulutdan ham, tarvuzdan ham.</p>
  <p>«Marsni yashil qilamiz» degan orzu bor. Hisob-kitoblarga ko'ra, undagi karbonat angidrid yetarli ko'rpa bo'lishga kamlik qiladi. Yerni tuzatish Marsni tiriltirishdan <b>ming marta arzon</b>.</p>
  <p>Marsning ikki oyi — Fobos va Deymos, kartoshkaga o'xshash mitti toshlar. Fobos asta yaqinlashyapti va 50 million yilcha keyin parchalanib, halqaga aylanishi mumkin.</p>`},
 {lbl:X, h:"Rahmonga suyanish", html:`
  <p>Bir xil Quyosh, bir xil tosh, bir xil suv. Bittasida bog', bittasida qizil jimlik. Suv haqidagi savoldan bir oyat oldin esa javob turibdi:</p>
  ${AR("قُلْ هُوَ الرَّحْمَٰنُ آمَنَّا بِهِ وَعَلَيْهِ تَوَكَّلْنَا")}
  <p><b>Ma'nosi:</b> Ayting: «U Rahmondir. Biz Unga iymon keltirdik va Ungagina suyandik». <span class="src">— Mulk, 29</span></p>
  ${NM(18)}
  <p>Bugun bir piyola suvni ichishdan oldin unga qarang. Butun Marsda shu piyolani shunday ushlab, shunday ichadigan joy yo'q.</p>`}
 ],
 quiz:[
  {q:"Mars nega havosini yo'qotgan?", o:["Portlagan","Magnit qalqoni o'chib, Quyosh shamoli uchirgan","Muzlagan","Oylari tortgan"], a:1},
  {q:"Marsda suv bo'lganini nima ko'rsatadi?", o:["Quruq daryolar va dumaloq shag'al","Yashil rang","Baliqlar","Yomg'ir"], a:0},
  {q:"Marsda Quyosh botishi qanday rangda?", o:["Qizil","Moviy","Yashil","Qora"], a:1},
  {q:"«Marsdagi yuz» aslida nima?", o:["Haykal","Oddiy qoya","Bino","Muz"], a:1},
  {q:"«Suvingiz singib ketsa, kim oqar suv keltiradi?» — qaysi suraning oxiri?", o:["Mulk","Yosin","Voqea","Nuh"], a:0}],
 think:"Hayotingizda sekin «qurib» borayotgan nima bor: bir munosabat, odat, bilim? U hali daryo ekan, nima qilasiz?"
};
E[18]={ sim:{after:1,id:'aJump'}, share:{quote:"Mars suvini ushlab qololmadi. Bizning ixtiyorimizda esa jo'mrak bor.", ar:"قُلْ أَرَأَيْتُمْ إِنْ أَصْبَحَ مَاؤُكُمْ غَوْرًا فَمَن يَأْتِيكُم بِمَاءٍ مَّعِينٍ", mean:"«Agar suvingiz singib ketsa, sizga kim oqar suv keltiradi?» — Mulk, 30"} };

// ================= 19-dars =================
L[19]={ title:"Yupiter va Saturn", parts:[
 {lbl:B1, h:"Quloqli sayyora", html:`
  <p>1610-yilda Galiley Saturnga qaradi va sarosimaga tushdi: sayyoraning ikki yonida <b>quloq</b> bor! Ikki yil o'tib qarasa, quloqlar yo'q. Yana to'rt yildan keyin qaytib paydo bo'ldi. U umrining oxirigacha bu jumboqni yecholmadi.</p>
  <p>Yarim asr o'tib, Xristian Gyuygens yaxshiroq naycha bilan ko'rdi: bu quloq emas, sayyorani hech tegmay o'rab turgan yupqa <b>halqa</b>. U yonboshi bilan turganda shunchalik yupqaki, ko'rinmay qoladi. Tabiat ba'zan o'z taqinchog'ini yashirib qo'yadi.</p>`},
 {lbl:KI, h:"Yeri yo'q sayyoralar", html:`
  <p><b>Yupiter</b> — sayyoralar podshohi: ichiga 1300 ta Yer sig'adi, og'irligi qolgan hamma sayyoralarnikini qo'shganda ham <b>ikki yarim baravar</b> ko'p. Lekin unda oyoq bosadigan yer yo'q: gaz quyuqlashib borib, suyuq vodorod okeaniga aylanadi. Bir aylanishi atigi 10 soat, shuning uchun bulutlari yo'l-yo'l cho'zilgan.</p>
  <p>Undagi <b>Katta qizil dog'</b> — Yerdan katta bo'ron. U kamida 190 yildan beri tinmaydi, faqat asta kichrayyapti.</p>
  <p><b>Saturn</b> halqasi 280 ming kilometr keng, qalinligi esa ko'p joyda <b>o'n metrlar</b> atrofida. Futbol maydonidek qog'oz varag'i ham unga nisbatan qalin! U yaxlit emas: milliardlab muz bo'lagi, qum donasidan uydekkacha. Har biri mitti oydek alohida aylanadi. Halqaga kirib ko'ring.</p>`},
 {lbl:KI, h:"Oylar olami", html:`
  <p>Bu ikkisi — alohida kichik quyosh oilasi. Saturnning tasdiqlangan oylari <b>293</b> taga yetdi (2026), Yupiterniki yuzdan oshdi, har yili yangisi qo'shiladi. Ba'zilari haqiqiy olam:</p>
  <ul><li><b>Io</b> — eng vulqonli jism, 400 dan ortiq faol vulqon.</li>
  <li><b>Yevropa</b> — muz po'stloq ostida Yernikidan ko'p suvli okean. «Yevropa Klipper» zondi 2030-yilda yetib boradi.</li>
  <li><b>Ganimed</b> — Merkuriydan ham katta oy.</li>
  <li><b>Titan</b> — qalin havosi, yomg'iri, daryo va ko'llari bor. Faqat suv emas, <b>suyuq metan</b> oqadi.</li>
  <li><b>Enselad</b> — muzli yuzasidan fazoga suv bug'i otadi. Ichida tuz va organik moddalar topilgan.</li></ul>
  <p>Quyoshdan uzoq bu oylarni nima isitadi? Sayyoraning tortishi ularni doim <b>g'ijimlab</b> turadi, xuddi qo'lda ezilgan plastilin isigandek.</p>`},
 {lbl:CH, h:"Ziynat", html:`
  <p>Halqa nimaga kerak? Tortishish qonuni uni tushuntiradi, lekin unda foyda yo'q. U <b>shunchaki go'zal</b>. Saturnni teleskopda birinchi marta ko'rgan odam «rasm yopishtirib qo'yilgan» deb o'ylaydi.</p>
  ${AR("إِنَّا زَيَّنَّا السَّمَاءَ الدُّنْيَا بِزِينَةٍ الْكَوَاكِبِ")}
  <p><b>Ma'nosi:</b> Biz dunyo (yaqin) osmonini ziynat — yulduzlar bilan bezadik. <span class="src">— Soffot, 6</span></p>
  <p>«Bezadik» — bu foyda tilidagi so'z emas, <b>mehmondo'stlik</b> tilidagi so'z. «Kavokib» yulduz va sayyoralarga birga aytiladi. Halqani odam ko'zi yaqindagina ko'rdi, u esa odamdan ancha avval aylanib yurgan.</p>
  <p>Ilm «qanday ushlab turadi»ni aniq aytadi. Ammo «nega olamda faqat zarurat emas, go'zallik ham bor?» degan savolda tarozi jim qoladi. Yana bir haqiqat: halqa abadiy emas, zarralari Saturnga yog'ib turibdi va yuz million yillarda yo'qolishi mumkin. Biz ziynat taqilgan paytda yashayapmiz.</p>`},
 {lbl:D, h:"Himoyachimi yoki otuvchi?", deep:true, html:`
  <p>1994-yilda Shumeyker–Levi kometasi parchalanib, Yupiterga urildi. Har bir zarba izi <b>Yerdek</b> edi. Shuning uchun «Yupiter bizni himoya qiladi» deyishadi. Hisoblar murakkabroq: u ba'zi kometalarni yutadi, ba'zilarini esa bizga tomon burib ham yuboradi. Chiroyli gapning yarmi rost.</p>
  <p>Saturn zichligi suvnikidan kam: 0,69. Ulkan okean topilsa, suzar edi, deyishadi. Amalda bunday okean ham, idish ham yo'q, albatta.</p>
  <p>Saturn shimoliy qutbida bulutlar aniq <b>oltiburchak</b> hosil qilgan, har tomoni Yerdan katta. Laboratoriyada aylanayotgan suvda ham shunday shakl olinadi: turli tezlikdagi oqimlar chegarasi.</p>
  <p>«Kassini» zondi 13 yil Saturnni o'rgandi. 2017-yilda yonilg'isi tugayotganda, olimlar uni <b>ataylab</b> Saturnga tushirib yondirdi: tasodifan Enseladga urilib, u yerda ehtimoliy hayotga Yer mikroblarini yuqtirmasin deb. Topilmagan hayotning haqqini saqlash ham adabdir.</p>`},
 {lbl:X, h:"Ulug' Robbingning ismi bilan", html:`
  <p>Yupiterning yonida Yer — moshning yonidagi tariqdek. Quyosh yonida esa Yupiter ham mosh. Va bularning hammasi hali <b>uyimizning ichi</b>. Kattalik so'zi har qadamda eskiradi. Eskirmaydigan ulug'lik:</p>
  ${AR("فَسَبِّحْ بِاسْمِ رَبِّكَ الْعَظِيمِ")}
  <p><b>Ma'nosi:</b> Ulug' Robbingning ismini poklab yod et. <span class="src">— Voqea, 74</span></p>
  ${NM(19)}
  <p>Rukuda «Subhana Robbiyal-Azim» deymiz. Bugungi rukuda ichiga 1300 ta Yer sig'adigan o'sha gaz sharini eslang va so'zni sekinroq ayting.</p>`}
 ],
 quiz:[
  {q:"Saturn halqasi nimadan iborat?", o:["Yaxlit metall","Milliardlab muz va tosh bo'laklaridan","Gazdan","Nurdan"], a:1},
  {q:"Yupiterga qo'nib bo'ladimi?", o:["Ha, toshloq yeri bor","Yo'q, qattiq yuzasi yo'q","Faqat qutbida","Ha, dengizi bor"], a:1},
  {q:"Qaysi oy muzi ostida ulkan okean bor deb hisoblanadi?", o:["Fobos","Yevropa","Bizning Oy","Io"], a:1},
  {q:"Titandagi ko'llarda nima bor?", o:["Suv","Suyuq metan","Lava","Simob"], a:1},
  {q:"Soffot surasida osmon nima bilan bezalgani aytilgan?", o:["Bulutlar","Yulduzlar (kavokib)","Qushlar","Kamalak"], a:1}],
 think:"Hayotingizda «foydasi yo'q, lekin go'zal» nima bor? Unga oxirgi marta qachon qaradingiz?"
};
E[19]={ sim:{after:1,id:'aRing'}, share:{quote:"Kattalik so'zi har qadamda eskiradi. Eskirmaydigan ulug'lik bitta.", ar:"فَسَبِّحْ بِاسْمِ رَبِّكَ الْعَظِيمِ", mean:"«Ulug' Robbingning ismini poklab yod et» — Voqea, 74"} };

// ================= 20-dars =================
L[20]={ title:"Uran, Neptun va chekka olam", parts:[
 {lbl:B1, h:"Qalam uchida topilgan sayyora", html:`
  <p>1846-yil 23-sentabr, Berlin. Astronom Iogann Galle Parijdan xat oldi. Uni matematik Urben Leverye yozgan: «Teleskopingizni falon nuqtaga qarating, u yerda hech kim ko'rmagan sayyora bor». Leverye osmonga qaramagan edi. U faqat <b>qog'oz va qalam</b> bilan o'tirgan.</p>
  <p>Galle o'sha kechasi qaradi. Yarim soat ichida topdi: aytilgan joydan bir darajadan ham kam farqda. <b>Neptun</b>. Ko'rilmagan narsani hisob topib berdi. Lekin Leverye uning borligini nimadan sezgan edi?</p>`},
 {lbl:KI, h:"Izidan bilish", html:`
  <p>1781-yilda musiqachi va havaskor astronom Uilyam Gershel bog'idan <b>Uranni</b> topgan edi: minglab yil davomida birinchi yangi sayyora. Keyin g'alati narsa chiqdi. Uran hisoblangan yo'lidan sal-sal <b>og'ib</b> yurardi. Yo Nyuton qonuni xato, yo uni ko'rinmas kimdir tortyapti.</p>
  <p>Leverye (va undan mustaqil ravishda Jon Adams) ikkinchisiga ishondi va tortuvchining o'rnini hisoblab chiqdi. Qonunga ishonch yangi olam ochdi.</p>
  <p><b>Uran</b> yonboshlab yotadi: o'qi 98 daraja. Har qutbida 42 yil kunduz, 42 yil tun. <b>Neptunda</b> esa Quyosh tizimining eng tez shamoli: soatiga 2000 kilometrgacha. Uning bir yili 165 yilimizga teng: topilganidan beri atigi bir marta aylanib chiqdi, 2011-yilda.</p>
  <p>Orasi qancha uzoq? Tajribada Quyoshni koptokdek qilib, sayyoralarni Toshkent ko'chalariga joylang.</p>`},
 {lbl:KI, h:"Plutonning yuragi", html:`
  <p><b>Pluton</b> 1930-yilda topildi, 2006-yilda esa «mitti sayyora»ga o'tkazildi. Uni kamsitishgani yo'q: atrofida o'ziga o'xshagan yana ko'p jism topildi. Eris deganining og'irligi hatto undan ham katta. Ular birga <b>Koyper belbog'ini</b> tashkil qiladi. Yangi ma'lumot kelsa, ro'yxatni o'zgartirish — ilmning kuchi, zaifligi emas.</p>
  <p>2015-yilda «Yangi ufqlar» zondi to'qqiz yarim yil uchib, Pluton yonidan o'tdi. Hamma o'lik muz to'pi kutgan edi. Suratda esa <b>yurak shaklidagi</b> azot muzligi, suv muzidan tog'lar va moviy tuman bor edi.</p>
  <p>Eng uzoqqa ketgan elchimiz — <b>«Voyajer-1»</b>. 1977-yilda uchgan. 2026-yil 18-noyabrda u Yerdan <b>bir yorug'lik kuni</b> masofaga yetdi: 25,9 milliard kilometr. Unga «salom» desangiz, 24 soatda boradi, javobi yana 24 soatda qaytadi. Eng yaqin yulduzgacha esa shu tezlikda 70 ming yildan ortiq.</p>`},
 {lbl:CH, h:"G'ayb kalitlari", html:`
  <p>Leverye ko'rmagan narsasini izidan bildi. Biz ham shamolni bargdan, tortishishni olmadan bilamiz. Ko'rinmagan narsa haqida bilish mumkin ekan. Lekin <b>hammasini</b> biluvchi bitta:</p>
  ${AR("وَعِندَهُ مَفَاتِحُ الْغَيْبِ لَا يَعْلَمُهَا إِلَّا هُوَ ۚ وَيَعْلَمُ مَا فِي الْبَرِّ وَالْبَحْرِ ۚ وَمَا تَسْقُطُ مِن وَرَقَةٍ إِلَّا يَعْلَمُهَا")}
  <p><b>Ma'nosi:</b> G'ayb kalitlari Uning huzuridadir, ularni Undan boshqa hech kim bilmaydi. U quruqlik va dengizdagi narsalarni biladi. Biror barg tushsa ham, uni biladi. <span class="src">— An'om, 59</span></p>
  <p>Neptunda hech bir odam ko'rmagan bo'ronlar milliardlab yil aylanadi. Kim uchun? Tomoshabini yo'q teatr emas ekan: tushgan barg ham, Neptundagi shamol ham <b>bilinadi</b>.</p>
  <p>Leveryening usuli mo'minga ham tanish: iz bor joyda iz qoldirgan bor. Farqi shuki, sayyorani teleskop tasdiqlaydi. Yaratuvchini esa teleskopga joylab bo'lmaydi, U borliqning ichidagi narsa emas.</p>`},
 {lbl:D, h:"To'qqizinchi sayyora va ko'rinmas bulut", deep:true, html:`
  <p>Leverye keyin Merkuriydagi og'ishni ham yangi sayyora bilan tushuntirmoqchi bo'ldi va unga <b>Vulkan</b> deb nom ham berdi. Uni yillab izlashdi. Bu safar u yo'q edi! Aybdor — Nyuton qonunining o'zi ekan, uni 1915-yilda Eynshteyn to'ldirdi. Bir usul bir marta topdi, bir marta adashdi. Shuning uchun olimning eng yaxshi do'sti — <b>tekshiruv</b>.</p>
  <p>Bugun Neptundan narida bir necha muz jismning yo'li g'alati to'plangani uchun «<b>To'qqizinchi sayyora</b>» izlanyapti. Hali topilmagan. Yangi yirik teleskoplar yaqin yillarda javob berishi kutiladi.</p>
  <p>Undan ham uzoqda, yorug'lik yiligacha cho'zilgan <b>Oort buluti</b> bor deb hisoblanadi: trillionlab uxlab yotgan kometa. Uni hech kim bevosita ko'rmagan, lekin undan kelgan mehmonlarni ko'ramiz.</p>
  <p>2017, 2019 va 2025-yillarda <b>boshqa yulduzlardan</b> kelgan uchta jism topildi: Oumuamua, Borisov va 3I/ATLAS. Ular bir marta o'tib, qaytmaydi.</p>`},
 {lbl:X, h:"Bizda bilim yo'q", html:`
  <p>Uranning bir titrashidan butun olam topildi. Kichik og'ish ortida katta sabab bo'lishi mumkin: sayyorada ham, farzandingizning kayfiyatida ham.</p>
  <p>Qiyomatda payg'ambarlar ham o'z ilmini Uning ilmi oldida yo'q deb biladi:</p>
  ${AR("قَالُوا لَا عِلْمَ لَنَا ۖ إِنَّكَ أَنتَ عَلَّامُ الْغُيُوبِ")}
  <p><b>Ma'nosi:</b> Ular: «Bizda bilim yo'q. Albatta, Sen g'ayblarni eng yaxshi biluvchisan», deydilar. <span class="src">— Moida, 109</span></p>
  ${NM(20)}
  <p>Bugun «bilmayman» deyishdan uyalmang. Neptunni ham «bilmayman, lekin bir narsa bor» degan odam topgan.</p>`}
 ],
 quiz:[
  {q:"Neptun qanday topilgan?", o:["Tasodifan ko'rib","Uran yo'lidagi og'ishdan hisoblab","Zond uchirib","Radio orqali"], a:1},
  {q:"Uran nimasi bilan ajralib turadi?", o:["Eng issiq","Yonboshlab aylanadi","Halqasi yo'q","Eng yaqin"], a:1},
  {q:"Pluton nega mitti sayyora bo'ldi?", o:["Kichraydi","Atrofida o'xshash jismlar ko'p topildi","Yo'qoldi","Quyoshga tushdi"], a:1},
  {q:"«Voyajer-1» 2026-yil noyabrda qancha masofaga yetdi?", o:["Bir yorug'lik daqiqasi","Bir yorug'lik kuni","Bir yorug'lik yili","Eng yaqin yulduzga"], a:1},
  {q:"An'om surasida nimaning tushishi ham Allohga ma'lum deyilgan?", o:["Tomchining","Bargning","Toshning","Patning"], a:1}],
 think:"Yaqiningizning qaysi kichik «og'ishi»ni sezyapsiz? Ortida qanday ko'rinmas og'irlik bo'lishi mumkin?"
};
E[20]={ sim:{after:1,id:'aCity'}, share:{quote:"Kichik og'ish ortida katta sabab bo'lishi mumkin: sayyorada ham, insonda ham.", ar:"وَمَا تَسْقُطُ مِن وَرَقَةٍ إِلَّا يَعْلَمُهَا", mean:"«Biror barg tushsa ham, uni biladi» — An'om, 59"} };

// ================= 21-dars =================
L[21]={ title:"Kometa, asteroid va uchar yulduz", parts:[
 {lbl:B1, h:"Yulduz uchgan kecha", html:`
  <p>Sahobalar kechasi Payg'ambarimiz (sollallohu alayhi vasallam) bilan o'tirgan edi. Birdan osmonda yulduz uchib, hammayoq yorishdi. U zot so'radilar: «Johiliyatda bunday bo'lsa, nima derdingiz?» Ular: «Bu kecha <b>buyuk odam tug'ildi</b> yoki buyuk odam o'ldi, der edik», deyishdi. U zot javob berdilar:</p>
  ${AR("فَإِنَّهَا لاَ يُرْمَى بِهَا لِمَوْتِ أَحَدٍ وَلاَ لِحَيَاتِهِ")}
  <p><b>Ma'nosi:</b> U hech kimning o'limi uchun ham, hayoti uchun ham otilmaydi. <span class="src">— Muslim, 2229</span></p>
  <p>Eslaysizmi? Tutilish haqida ham aynan shu gapni aytgan edilar (5-dars). Osmon odamlarning folbini emas.</p>`},
 {lbl:KI, h:"Uch xil mehmon", html:`
  <ul><li><b>Asteroid</b> — tosh yoki temir. Ko'pi Mars bilan Yupiter orasida aylanadi. Filmlardagidek tiqilinch emas: orasidan zondlar bemalol o'tadi.</li>
  <li><b>Kometa</b> — «iflos qor to'pi»: muz, chang, tosh. Quyoshga yaqinlashsa, muz bug'lanadi va million kilometrli <b>dum</b> chiqadi. Dumi orqasida emas, doim Quyoshdan <b>teskari</b> tomonda: uni Quyosh shamoli haydaydi. Ketayotganda kometa dumini oldiga olib yuradi!</li>
  <li><b>Meteor</b> («uchar yulduz») — havoga soatiga o'n minglab kilometr tezlikda kirib yongan chang, ko'pincha qum donasidek. Yerga yetib tushsa — <b>meteorit</b>.</li></ul>
  <p>Yer kometa qoldirgan chang yo'lidan o'tganda, <b>meteor yomg'iri</b> bo'ladi. Eng yaxshilari: 12–13-avgust (Perseidlar) va 13–14-dekabr (Geminidlar). Shahardan chiqib, yotib qarang: soatiga o'nlab.</p>`},
 {lbl:KI, h:"Osmondan xavf bormi?", html:`
  <p>66 million yil avval diametri 10 kilometrcha asteroid Meksikaga urildi. Osmon changga to'ldi, dinozavrlar yo'qoldi. 2013-yilda esa Chelyabinsk ustida 20 metrli tosh portladi: 1500 kishi asosan <b>singan oynadan</b> jarohatlandi. Osmonda kuchli chaqnash ko'rsangiz, derazaga yugurmang, uzoqlashing: zarba to'lqini bir-ikki daqiqadan keyin keladi.</p>
  <p>2022-yilda insoniyat birinchi marta osmon jismini <b>surdi</b>: «DART» zondi mitti asteroidga ataylab urildi va uning aylanishini 33 daqiqaga qisqartirdi. Tajribada o'zingiz Yerni qutqaring. Siri — kuch emas, <b>vaqt</b>.</p>
  <p>2029-yil 13-aprelda 375 metrli <b>Apofis</b> Yer yuzasidan 32 ming kilometr narida o'tadi, bu ba'zi sun'iy yo'ldoshlardan ham yaqin. Kamida yuz yil <b>xavfi yo'q</b>. Yevropa, Afrika va Osiyoning bir qismida uni oddiy ko'z bilan ko'rish mumkin. Kunni belgilab qo'ying va vahimali videolarga ishonmang.</p>`},
 {lbl:CH, h:"Ushlab turgan kim?", html:`
  <p>Million-million tosh, sakkiz sayyora, yuzlab oy, hammasi bir-birini tortadi. Shunday tiqilinch olamda biz ertangi ishimizni rejalashtiramiz. Qanday xotirjamlik!</p>
  ${AR("إِنَّ اللَّهَ يُمْسِكُ السَّمَاوَاتِ وَالْأَرْضَ أَن تَزُولَا ۚ وَلَئِن زَالَتَا إِنْ أَمْسَكَهُمَا مِنْ أَحَدٍ مِّن بَعْدِهِ")}
  <p><b>Ma'nosi:</b> Albatta, Alloh osmonlar va yerni (o'rnidan) yo'qolib ketishidan ushlab turadi. Agar ular yo'qolsa, Undan boshqa hech kim ularni ushlab qololmaydi. <span class="src">— Fotir, 41</span></p>
  <p>Fizik aytadi: ularni tortishish qonuni ushlab turibdi. To'g'ri. Qonun esa <b>ta'rif</b>: nima bo'layotganini yozadi. Yo'l harakati qoidasi mashinalarni ushlamaydi, uni qo'ygan va qo'riqlagan kishi ushlaydi. Hamma narsa har lahza qonunga itoat qilib turishi — odat bo'lib qolgan mo'jiza.</p>`},
 {lbl:D, h:"Kometalar olib kelgan xat", deep:true, html:`
  <p><b>Galley kometasi</b> har 76 yilda qaytadi. 837-yilda uni Bag'dodda ham, Xitoyda ham yozib qo'yishgan. Oxirgi marta 1986-yilda keldi, keyingisi — <b>2061-yil</b> yozida. Edmund Galley uning qaytishini hisoblab chiqqan, lekin ko'rolmay vafot etgan: kometa aytilgan paytda keldi va hisob muallifini oqladi.</p>
  <p>2023-yilda OSIRIS-REx zondi <b>Bennu</b> asteroididan 120 gramm tuproq olib keldi. Unda oqsil g'ishtlari bo'lgan aminokislotalarning ko'pi va sho'r suv izlari topildi. Hayot emas, <b>masalliq</b>. Bir uyum g'isht uy bo'lmaganidek.</p>
  <p>Meteoritni qanday tanish mumkin? Og'ir, qoramtir kuyik po'stli, ko'pincha magnitga tortiladi, ichida pufakcha bo'lmaydi. Lekin yuztadan to'qson to'qqiztasi oddiy tosh yoki shlak bo'lib chiqadi.</p>
  <p>Quyosh tizimining eng eski donachalari 4,567 milliard yoshda. Biz butun oilamizning yoshini aynan shu osmon toshlaridan bilamiz.</p>`},
 {lbl:X, h:"Shoshilmaydigan", html:`
  <p>Uchinchi bo'lim tugadi. Chiroqdan boshlab, chekka muzgacha bordik. Oila katta, lekin farzandi bor uy bittaga o'xshaydi. O'sha uyda esa zulm ham, nankorlik ham bor. Shunda ham osmon ushlab turilibdi. Yuqoridagi oyat shunday tugaydi:</p>
  ${AR("إِنَّهُ كَانَ حَلِيمًا غَفُورًا")}
  <p><b>Ma'nosi:</b> Albatta, U Halim va G'afurdir. <span class="src">— Fotir, 41</span></p>
  ${NM(21)}
  <p>Osmon-yerni ushlab turish oyati qudrat bilan emas, <b>hilm</b> bilan tugashi — bizga muhlat berilgani belgisi. Yulduz uchganini ko'rsangiz, tilak tilash o'rniga istig'for ayting: muhlat hali bor.</p>`}
 ],
 quiz:[
  {q:"Kometaning dumi doim qaysi tomonga qaraydi?", o:["Orqasiga","Quyoshdan teskari tomonga","Yerga","Yuqoriga"], a:1},
  {q:"«Uchar yulduz» aslida nima?", o:["Tushayotgan yulduz","Havoda yonayotgan mitti chang yoki tosh","Raketa","Chaqmoq"], a:1},
  {q:"Asteroidni burish uchun eng muhim narsa nima?", o:["Katta bomba","Uni ancha oldin topib, vaqtida surish","Baland ovoz","Hech narsa yordam bermaydi"], a:1},
  {q:"Apofis 2029-yilda Yerga uriladimi?", o:["Ha","Yo'q, xavfsiz o'tadi","Ellik foiz ehtimol","Noma'lum"], a:1},
  {q:"Payg'ambarimiz (s.a.v.) uchar yulduz haqida nima dedilar?", o:["Buyuk odam tug'ildi","Hech kimning o'limi yoki hayoti uchun otilmaydi","Tilak tilang","Yomon belgi"], a:1}],
 think:"Sizga berilgan qaysi muhlatni «har doim bo'ladi» deb o'ylab yuribsiz?"
};
E[21]={ sim:{after:2,id:'aDart'}, share:{quote:"Osmon odamlarning folbini emas.", ar:"إِنَّ اللَّهَ يُمْسِكُ السَّمَاوَاتِ وَالْأَرْضَ أَن تَزُولَا", mean:"«Alloh osmonlar va yerni yo'qolib ketishidan ushlab turadi» — Fotir, 41"} };

Object.assign(AST.KEY,{
 14:"Quyosh nuri yuzadan 8 daqiqada keladi, lekin markazdan yuzaga energiya o'n minglab yil chiqadi.",
 15:"Venera Merkuriydan uzoq bo'lsa ham issiqroq: uni qalin karbonat angidrid ko'rpasi qizdiradi.",
 16:"Suyuq suv, yupqa atmosfera, magnit qalqon va Oy birga Yerni yashaladigan uyga aylantiradi.",
 17:"Oy va Quyosh tortishi dengizni ko'taradi; «NASA topgan yoriq» surati esa oddiy jo'yak.",
 18:"Marsda bir paytlar suv oqqan; magnit qalqoni o'chgach, havosi va suvi yo'qolgan.",
 19:"Yupiter va Saturnning qattiq yuzasi yo'q; halqa — alohida aylanayotgan milliardlab muz bo'lagi.",
 20:"Neptun ko'zda emas, qog'ozda topilgan: Uran yo'lidagi og'ish ko'rinmas tortuvchini ko'rsatgan.",
 21:"Uchar yulduz — yonayotgan chang; asteroidni burishda kuchdan ko'ra erta boshlash muhim."
});
AST.SECSUM[2]="Uchinchi bo'limda o'z oilamizni ziyorat qildik. Markazda hisob yubormaydigan chiroq. Yonida go'zal, lekin yondiruvchi Venera, qalqonini yo'qotgan Mars, taqinchoqli Saturn, yonboshlagan Uran, qog'ozda topilgan Neptun. Har biri Yerga ko'zgu tutdi: havo bo'lmasa — Merkuriy, ko'p bo'lsa — Venera, suv ketsa — Mars. O'rtadagi moviy nuqta esa omonlik ichida. Yo'l-yo'lakay ikki xurofot va bitta soxta suratdan ham voz kechdik. Vahhob, Mu'min, Hafiz, Muqtadir, Rahmon, Azim, g'ayblarni biluvchi va Halim Robbimizga hamd. Endi uydan chiqamiz: keyingi bekat — yulduzlar.";

Object.assign(AST.PLUS,{
 14:{qiyos:`<p>Hayit kuni gavjum bozorda ko'zi bog'langan odam: har qadamda kimgadir urilib, buriladi. Eshik 100 qadam narida bo'lsa ham, 10 ming qadam yuradi. Nur ham shunday chiqadi.</p><p><b>Qiyos qayerda tugaydi:</b> odam charchab to'xtaydi. Nur esa yo'lda bir necha marta yutilib, qayta sochiladi: chiqqani aynan o'sha zarra emas, uning energiyasi.</p>`,
  masala:[
   {q:"Tasodifiy yurishda N qadam masofaga chiqish uchun N² qadam kerak. 1000 qadam uchun-chi?", a:"1 000 000 qadam."},
   {q:"Quyosh soniyasiga 4 mln tonna yo'qotadi. Bir sutkada?", a:"4 × 86 400 ≈ 346 mlrd tonna. Shunda ham o'z vazni oldida sezilmaydi."},
   {q:"149,6 mln km ÷ 300 000 km/s = ?", a:"≈ 499 soniya = 8 daqiqa 19 soniya."}]},
 15:{qiyos:`<p>Qishda pechkaga yaqin, lekin yalang'och o'tirgan odam (Merkuriy) old tomoni kuyib, orqasi muzlaydi. Uzoqroqda uch qavat ko'rpaga o'ralgan odam (Venera) esa terlab ketadi.</p><p><b>Qiyos qayerda tugaydi:</b> odam ko'rpani tashlay oladi. Sayyora esa yo'q.</p>`,
  masala:[
   {q:"Venera bosimi 92 atmosfera. Suvda har 10 metr 1 atmosfera. Qaysi chuqurlikka teng?", a:"≈ 910 metr."},
   {q:"Merkuriy yili 88 kun. Yerda 22 yoshdagi odam Merkuriy hisobida necha yoshda?", a:"22 × 365 ÷ 88 ≈ 91 yosh."},
   {q:"Venera Yerdan 40 mln km gacha yaqinlashadi. Signal qancha boradi?", a:"40 000 000 ÷ 300 000 ≈ 133 soniya."}]},
 16:{qiyos:`<p>Yer — sovuq okean o'rtasidagi kichik kema: suvi, noni, havosi cheklangan, yo'lovchilari urishadi. Boshqa kema ko'rinmaydi.</p><p><b>Qiyos qayerda tugaydi:</b> kemani odamlar qurgan va ta'mirlaydi. Bu kemaga esa tayyor holda chiqarilganmiz.</p>`,
  masala:[
   {q:"Yer diametri 12 742 km. 1 metrli globusda 6 km havo qalinligi necha mm?", a:"6 ÷ 12 742 × 1000 ≈ 0,47 mm."},
   {q:"4,54 mlrd yil = 24 soat. 5000 yil necha soniya?", a:"5000 ÷ 4,54 mlrd × 86 400 ≈ 0,1 soniya."},
   {q:"6 mlrd km dan surat signali qancha kelgan?", a:"20 000 soniya ≈ 5,5 soat."}]},
 17:{qiyos:`<p>Arg'imchoqni mayda turtki bilan ham baland uchirsa bo'ladi, vaqtida turtsangiz. Oy ham okeanni ozgina, lekin tinmay turtadi. Fandi ko'rfazi shu turtkiga «moslashgan» arg'imchoq.</p><p><b>Qiyos qayerda tugaydi:</b> turtayotgan qo'lni ko'rasiz. Oy esa 384 ming kilometrdan, tegmasdan tortadi.</p>`,
  masala:[
   {q:"Lazer nuri Oyga borib-kelishi uchun qancha vaqt ketadi?", a:"768 800 ÷ 300 000 ≈ 2,56 soniya."},
   {q:"60 kg odam Oyda tarozida necha kg ko'rsatadi?", a:"≈ 10 kg. Massasi esa o'sha 60 kg."},
   {q:"Mashina 100 km/soat bilan Oyga necha kunda yetadi?", a:"3844 soat ≈ 160 kun."}]},
 18:{qiyos:`<p>Kichik piyoladagi choy katta choynakdagidan tez soviydi. Marsning yuragi ham kichik edi: soviganda, uyning qo'riqchisi — magnit maydon ham ketdi.</p><p><b>Qiyos qayerda tugaydi:</b> choyni qayta isitamiz. Sayyoraning yuragini isitadigan o'choq yo'q.</p>`,
  masala:[
   {q:"70 kg odam Marsda (0,38) tarozida qancha ko'rsatadi?", a:"≈ 26,6 kg."},
   {q:"Signal 200 mln km ni necha daqiqada bosadi?", a:"667 soniya ≈ 11 daqiqa."},
   {q:"Mars yili 687 kun. Marsda 10 yil necha Yer yili?", a:"6870 ÷ 365 ≈ 18,8 yil."}]},
 19:{qiyos:`<p>Uzoqdan qaralgan qo'y suruvi — bitta oq gilam. Yaqinlashsangiz, har bir qo'y alohida yuradi. Saturn halqasi ham shunday suruv.</p><p><b>Qiyos qayerda tugaydi:</b> suruvni cho'pon va it haydaydi. Halqani esa tortishish va «cho'pon oylar» deb ataladigan mitti yo'ldoshlar tartibda tutadi.</p>`,
  masala:[
   {q:"Halqa kengligi 280 000 km, qalinligi 20 m. 1 km kenglikdagi modelda qalinligi qancha?", a:"20 m ÷ 280 000 = 0,07 mm: qog'ozdan yupqa."},
   {q:"Yupiter bir aylanishda 10 soat, ekvatori 440 000 km. Ekvatoridagi tezlik?", a:"44 000 km/soat."},
   {q:"Yupiter diametri 11 Yer. Hajmi taxminan necha Yer (11³)?", a:"1331 (siqiqligi uchun ~1300)."}]},
 20:{qiyos:`<p>Zinapoyada og'ir qadam tovushini eshitib, kim kelayotganini ko'rmay bilasiz. Leverye ham Neptunning «qadamini» Uranda eshitdi.</p><p><b>Qiyos qayerda tugaydi:</b> qadamni yuzlab marta eshitgansiz. Neptunni esa hech kim hech qachon eshitmagan edi.</p>`,
  masala:[
   {q:"Quyosh 14 sm koptok bo'lsa (1 sm = 100 000 km), Yer qancha narida va qanday?", a:"≈ 15 metrda, 1,3 mm donacha."},
   {q:"Shu o'lchovda Neptun (4500 mln km)?", a:"450 metr."},
   {q:"Eng yaqin yulduz (40 trln km)-chi?", a:"4000 km: Toshkentdan Qohiragacha bo'lgan masofaga yaqin."}]},
 21:{qiyos:`<p>Uzoqdan kelayotgan poyezd yo'lini burish uchun strelkani <b>oldinroqda</b> bir tortish yetadi. Oldingizga kelganda esa yuz kishi ham itarolmaydi.</p><p><b>Qiyos qayerda tugaydi:</b> poyezd relsda. Asteroidning relsini esa har safar o'zimiz hisoblashimiz kerak.</p>`,
  masala:[
   {q:"Asteroid tezligi 1 sm/s ga o'zgardi. Oddiy hisobda 10 yilda (3,15 × 10⁸ s) qancha siljiydi?", a:"3150 km. Orbitada bu ta'sir 3 martagacha ortadi."},
   {q:"Galley 1986 + 76 yil. Ikkinchi qaytishi?", a:"2061–2062, keyingisi 2137–2138."},
   {q:"Chelyabinsk portlashi 35 km narida edi. Zarba (340 m/s) qancha keyin yetdi?", a:"≈ 100 soniya."}]}
});
Object.assign(BIB,{
  sunphys:"NASA, Parker Solar Probe va Quyosh ma'lumotlari; R. Mitalas, K. Sills, foton chiqish vaqti haqida, 1992.",
  carr:"R. Carrington, 1859-yilgi Quyosh chaqnashi haqidagi xabar.",
  venera:"«Venera-13» missiyasi (1982) ma'lumotlari; NASA, Merkuriy va Venera sahifalari.",
  ibnkasir:"Ibn Kasir va at-Tabariy tafsirlari: Takvir 15–16, Qamar 1, Anbiyo 32-oyatlar.",
  saganPB:"C. Sagan, «Pale Blue Dot», 1994; Voyager «oila surati», 1990.",
  moonimp:"R. Canup, Oyning paydo bo'lishi haqidagi modellar, 2012; Apollon namunalari tahlili.",
  marsn:"NASA, Curiosity, Perseverance, Ingenuity va MAVEN missiyalari natijalari.",
  marsbio:"J. Hurowitz va boshqalar, Perseverance topgan ehtimoliy biologik belgi, Nature, 2025.",
  satmoon:"NASA, «Saturn Moons» sahifasi: 293 tasdiqlangan oy (2026-yil avgust holati).",
  cassini:"Cassini–Huygens missiyasi yakuniy natijalari, 2017–2019.",
  lever:"U. Le Verrier, Neptun hisobi, 1846; T. Standage, «The Neptune File», 2000.",
  newhor:"NASA, New Horizons, Pluton yonidan o'tish, 2015.",
  voylight:"NASA, «Voyager 1 Makes History Reaching One Light-Day From Earth», 2026-yil 18-noyabr.",
  dart:"NASA, DART missiyasi natijalari, 2022–2023 (Nature).",
  apophis:"ESA va NASA, Apofis asteroidi: 2029-yil 13-aprel yaqin o'tishi haqida.",
  bennu:"D. Glavin va boshqalar, Bennu namunalari tahlili, Nature Astronomy, 2025."
});
AST.BIBKEYS.push('sunphys','carr','venera','ibnkasir','saganPB','moonimp','marsn','marsbio','satmoon','cassini','lever','newhor','voylight','dart','apophis','bennu');
Object.assign(AST.SOURCES,{
 14:[["quran","Naba, 13; Oli Imron, 8"],["sunphys"],["carr"],["carroll"]],
 15:[["quran","Takvir, 15–16; Quraysh, 4"],["ibnkasir"],["venera"],["openastro"]],
 16:[["quran","Anbiyo, 32; Baqara, 255"],["ibnkasir"],["saganPB"],["openastro"]],
 17:[["quran","Qamar, 1 va 55"],["bukhari","3636-hadis"],["ibnkasir"],["moonimp"],["openastro"]],
 18:[["quran","Mulk, 29–30"],["marsn"],["marsbio"]],
 19:[["quran","Soffot, 6; Voqea, 74"],["satmoon"],["cassini"],["openastro"]],
 20:[["quran","An'om, 59; Moida, 109"],["lever"],["newhor"],["voylight"]],
 21:[["quran","Fotir, 41"],["muslim","2229-hadis"],["dart"],["apophis"],["bennu"]]
});
AST.GLOSS.push(
 ["Asteroid","Quyosh atrofida aylanadigan tosh yoki metall jism. (Astronomiya, 21)"],
 ["Koyper belbog'i","Neptundan naridagi muzli jismlar halqasi. (Astronomiya, 20)"],
 ["Kometa","Quyoshga yaqinlashganda dum chiqaradigan muz va chang jismi. (Astronomiya, 21)"],
 ["Meteor","Havoda yonib o'tgan mitti jism; yerga tushgani — meteorit. (Astronomiya, 21)"],
 ["Mitti sayyora","Dumaloq, lekin yo'lini boshqa jismlardan tozalamagan jism, masalan, Pluton. (Astronomiya, 20)"],
 ["Neytrino","Modda orasidan deyarli to'siqsiz o'tadigan mitti zarra. (Astronomiya, 14)"],
 ["Quyosh dog'i","Quyosh yuzasidagi magnit maydon tufayli salqinroq joy. (Astronomiya, 14)"],
 ["Suv ko'tarilishi","Oy va Quyosh tortishidan dengiz sathining ko'tarilib-tushishi. (Astronomiya, 17)"]
);
})();
