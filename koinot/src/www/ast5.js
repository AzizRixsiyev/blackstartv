// Astronomiya kitobi — V bo'lim: Galaktikalar va koinot (28–33-darslar)
(function(){
const B1="Boshlanishi", KI="Astronomiya", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=AST.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const FZ=(n,t)=>`<a href="#fizika/dars-${n}">${t}</a>`;
const L=AST.LESSONS, E=AST.EXTRAS;
Object.assign(AST.NAMES,{
  28:["مَالِكُ الْمُلْكِ","Molikul-mulk","Butun mulkning haqiqiy Egasi"],
  29:["الْكَبِيرُ","Al-Kabir","Buyuk; har qanday kattalik Uning oldida kichik"],
  30:["الْأَوَّلُ","Al-Avval","Undan oldin hech narsa bo'lmagan"],
  31:["الْقَيُّومُ","Al-Qoyyum","O'zi hech kimga muhtoj emas, hamma narsani tutib turuvchi"],
  32:["الْخَلَّاقُ","Al-Xalloq","Tinimsiz, xilma-xil yaratuvchi"],
  33:["الْقَرِيبُ","Al-Qarib","Yaqin; chaqirganga javob beruvchi"]
});
for(let n=28;n<=33;n++) AST.SECTIONS[4].l.find(x=>x[0]===n)[2]=AST.NAMES[n][1];

// ================= 28-dars =================
L[28]={ title:"Somon yo'li", parts:[
 {lbl:B1, h:"Kim somon to'kib ketgan?", html:`
  <p>Yozda tog' qishlog'ida, chiroqsiz kechada tepaga qarang. Osmonni ikkiga bo'lib, oqish tutunsimon yo'l o'tadi. Bobolarimiz: «Kimdir somon ortib o'tgan-u, yo'l-yo'lakay to'kib ketgan», degan. Arablar ham uni <b>darb at-tabbona</b>, somonchilar yo'li, deb atagan.</p>
  <p>Aslida bu nima? <b>Beruniy</b> ming yil avval teleskopsiz shunday yozgan: u son-sanoqsiz tumansimon yulduz parchalaridan yig'ilgan. Olti yuz yil o'tib, Galiley naychasini qaratdi va o'sha «tutun» yulduzlarga sochilib ketdi. Lekin nega aynan <b>yo'l</b> shaklida?</p>`},
 {lbl:KI, h:"Ichidan ko'rilgan gardish", html:`
  <p>Tasavvur qiling, ulkan yassi non ichida, bir uvoqsiz. Yon tomonga qarasangiz, qalin non; tepaga yoki pastga qarasangiz, darrov tashqari. Biz ham yulduzlardan iborat <b>yassi gardish</b> ichidamiz. Gardish bo'ylab qarasak, yulduzlar uyulib, oq yo'l bo'lib ko'rinadi. Boshqa tomonda esa siyrak.</p>
  <p>Bu gardish — bizning <b>galaktikamiz</b>. Eni 100 ming yorug'lik yili, ichida 100–400 milliard yulduz. Qalinligi esa eniga nisbatan kompakt diskdek yupqa. Tajribada Quyoshni gardish ichida suring va osmon qanday o'zgarishini ko'ring.</p>`},
 {lbl:KI, h:"Qayerda yashaymiz?", html:`
  <p>Manzilimiz: markazdan <b>26 ming yorug'lik yili</b>, chekka-markaz o'rtasi, Orion qo'li deb ataladigan yo'lakcha. Shovqinli markaz ham, bo'm-bo'sh chekka ham emas.</p>
  <p>Hamma narsa aylanadi. Quyosh bizni soniyasiga <b>230 kilometr</b> tezlikda olib yuribdi, shu gapni o'qiguningizcha ming kilometr yurdingiz. Bir to'liq aylanish — <b>230 million yil</b>. Oldingi gal shu joydan o'tganimizda, yerda birinchi dinozavrlar yurardi.</p>
  <p>Markaz Qavs yulduz turkumida, yoz kechalari janubda. U yerdagi nurni qalin chang to'sadi, faqat infraqizil va radio ko'radi. Yurakda esa <b>4 million Quyosh</b> og'irligidagi qora tuynuk (27-dars).</p>
  <p class="note"><b>Ko'rish uchun:</b> iyun–sentabr, Oysiz kecha, shahardan 50–60 kilometr uzoqda. Ko'zga 20 daqiqa bering, telefonga qaramang.</p>`},
 {lbl:CH, h:"Yo'llar bilan to'qilgan osmon", html:`
  ${AR("وَالسَّمَاءِ ذَاتِ الْحُبُكِ")}
  <p><b>Ma'nosi:</b> Yo'lli (go'zal to'qilgan) osmon bilan qasam. <span class="src">— Zoriyot, 7</span></p>
  <p>«Hubuk» so'zini arablar shamol qumda qoldirgan jimjima yo'llarga, mohir to'quvchi to'qigan matoga aytgan. Ibn Abbos (roziyallohu anhumo) uni «go'zal va tekis yaratilgan» deb izohlagan. Oyat galaktikalarning spiral qo'llari haqida deb <b>da'vo qilmaymiz</b>. Lekin tiniq kechada Somon yo'liga qaragan odam bu so'zni boshqa tarjimasiz tushunadi.</p>
  <p>Bir savol: bugun insoniyatning <b>uchdan biri</b>, shahar chiroqlari tufayli, Somon yo'lini umrida ko'rmaydi. Alloh qasam ichgan manzarani biz o'z chirog'imiz bilan o'chirib qo'ydik. Ilm uni xaritaga tushirdi, lekin xarita boshni yuqoriga <b>ko'tartirmaydi</b>.</p>`},
 {lbl:D, h:"O'zimizni suratga ololmaymiz", deep:true, html:`
  <p>Internetdagi «Somon yo'li surati» — <b>rasm yoki boshqa galaktika</b>. Chunki bizdan tashqariga hech qanday apparat chiqmagan. Uyidan chiqmagan odam uyining tomini derazadan qarab chizgandek, biz ham xaritani ichkaridan tuzganmiz.</p>
  <p>Ibn al-Haysam Somon yo'lining parallaksi yo'qligini ko'rsatib, u havoda emas, juda uzoqda ekanini isbotlagan. Unga qadar Arastuga ergashib, uni havoning yuqori qavatidagi yonish deyishardi.</p>
  <p>Gaia ma'lumotlari yulduzlarning harakatidan Galaktikaning <b>tarixini</b> o'qidi: 10 milliard yilcha avval biz bilan boshqa kichik galaktika qo'shilgan. O'sha «kelinlar» yulduzlari hozir ham teskari yo'nalishda yuradi. Galaktika ham ko'p millatli shahar ekan.</p>
  <p>Gardish butunlay yassi emas: chetlari biri yuqoriga, biri pastga qayrilgan, eskirgan plastinkadek. Atrofida esa ko'rinmas ulkan qobiq bor (31-dars).</p>`},
 {lbl:X, h:"Mulk kimniki?", html:`
  <p>Odam bir parcha yer uchun qo'shnisi bilan yillab gaplashmaydi. O'sha yer esa 400 milliard yulduzdan birining atrofidagi chang zarrasida.</p>
  ${AR("قُلِ اللَّهُمَّ مَالِكَ الْمُلْكِ تُؤْتِي الْمُلْكَ مَن تَشَاءُ وَتَنزِعُ الْمُلْكَ مِمَّن تَشَاءُ")}
  <p><b>Ma'nosi:</b> Ayting: «Ey mulkning Egasi Alloh! Istaganingga mulk berasan va istaganingdan mulkni tortib olasan». <span class="src">— Oli Imron, 26</span></p>
  ${NM(28)}
  <p>Bu yoz oilangizni bir kecha shahardan olib chiqing. Bolangiz Somon yo'lini <b>ekranda emas</b>, tepasida ko'rsin.</p>`}
 ],
 quiz:[
  {q:"Somon yo'li nega yo'l shaklida ko'rinadi?", o:["Tutun","Yassi gardishga ichidan qaraymiz","Bulut","Oy nuri"], a:1},
  {q:"Galaktikamiz eni qancha?", o:["100 yorug'lik yili","1000","100 000 yorug'lik yili","1 million"], a:2},
  {q:"Quyosh Galaktika atrofini qancha vaqtda aylanadi?", o:["1 yil","1000 yil","230 million yil","Aylanmaydi"], a:2},
  {q:"Somon yo'lini yulduz parchalaridan iborat deb kim yozgan?", o:["Beruniy","Nyuton","Habbl","Bessel"], a:0},
  {q:"Galaktikamizning tashqaridan surati bormi?", o:["Ha, Habbl olgan","Yo'q, hech narsa tashqariga chiqmagan","Ha, Voyajer olgan","Ha, Uebb olgan"], a:1}],
 think:"Ichida bo'lganingiz uchun to'liq ko'ra olmayotgan narsa nima? Uni qanday chizsa bo'ladi?"
};
E[28]={ sim:{after:1,id:'aMilky'}, share:{quote:"Alloh qasam ichgan osmonni biz o'z chirog'imiz bilan o'chirib qo'ydik.", ar:"وَالسَّمَاءِ ذَاتِ الْحُبُكِ", mean:"«Yo'lli (go'zal to'qilgan) osmon bilan qasam» — Zoriyot, 7"} };

// ================= 29-dars =================
L[29]={ title:"Galaktikalar shahri", parts:[
 {lbl:B1, h:"«VAR!»", html:`
  <p>964-yilda <b>As-So'fiy</b> Andromeda yulduz turkumida «kichik bulut»ni belgilab qo'ydi. Ming yil davomida hech kim u nima ekanini bilmadi. 1920-yilda Vashingtonda ikki olim jamoat oldida bahslashdi. Biri: «Bulutlar bizning Galaktikamiz ichida, koinot shu», dedi. Ikkinchisi: «Yo'q, ular alohida <b>orol olamlar</b>». Hech kim g'olib bo'lmadi.</p>
  <p>1923-yil oktabrida <b>Edvin Habbl</b> o'sha «bulut»ning suratida bir yulduzni topdi, avval oddiy deb belgiladi, keyin belgini o'chirib, qizil siyoh bilan yozdi: <b>«VAR!»</b> — o'zgaruvchan. Shu uch harf koinotni kattalashtirdi.</p>`},
 {lbl:KI, h:"Livitt zinasi ishga tushdi", html:`
  <p>Eslaysizmi, Genriyetta Livitt topgan yulduzlar bor edi (22-dars): <b>maromi yorqinligini aytadi</b>. Habbl topgan yulduz aynan shunday, 31 kunda bir yorishib-xiralashardi. Demak, u aslida Quyoshdan minglab marta yorqin. Lekin suratda zo'rg'a ko'rinadi. Unda qancha uzoq?</p>
  <p>Hisob Galaktikamiz chegarasidan <b>ancha narini</b> ko'rsatdi. Bugungi aniq javob: <b>2,5 million yorug'lik yili</b>. As-So'fiyning «kichik buluti» — trillion yulduzli butun bir galaktika! Bu odam oddiy ko'z bilan ko'ra oladigan eng uzoq narsa. Tajribada Habblning hisobini o'zingiz bajaring.</p>`},
 {lbl:KI, h:"Bo'sh joydagi uch ming galaktika", html:`
  <p>1995-yil dekabrida «Habbl» teleskopi g'alati ishga buyurildi: osmonning eng <b>bo'sh</b> joyiga o'n kun tikilib qarasin. Hamkasblar vaqt isrofi deb o'yladi. Maydoni — cho'zilgan qo'ldagi qum donasidek. Suratda <b>uch mingga yaqin galaktika</b> chiqdi.</p>
  <p>Shu asosda koinotning ko'rinadigan qismida galaktikalar yuzlab milliard, ba'zi hisoblarda ikki trillion. Ular ham tarqoq emas: to'dalar, iplar, orasida ulkan bo'shliqlar. Hammasi birga <b>ko'pik</b>ka yoki to'rga o'xshaydi.</p>
  <p>Hozircha eng uzoq tasdiqlangan galaktika — MoM-z14. Uebb uni koinot atigi <b>280 million yosh</b>da bo'lgan holida ko'ryapti. U kutilganidan yorqin, olimlar hali sababini tushuntirmoqda.</p>`},
 {lbl:CH, h:"Odamlardan kattaroq", html:`
  ${AR("لَخَلْقُ السَّمَاوَاتِ وَالْأَرْضِ أَكْبَرُ مِنْ خَلْقِ النَّاسِ وَلَٰكِنَّ أَكْثَرَ النَّاسِ لَا يَعْلَمُونَ")}
  <p><b>Ma'nosi:</b> Osmonlar va yerni yaratish odamlarni yaratishdan kattaroqdir, lekin odamlarning ko'pi bilmaydi. <span class="src">— G'ofir, 57</span></p>
  <p>Mufassirlar buni qayta tirilishga dalil degan: shuncha ulkan narsani yaratgan Zot sizni qayta yaratishdan ojiz qoladimi?</p>
  <p>Ba'zi odam ikki trillion galaktikani eshitib: «Demak, biz arzimasmiz», deydi. E'tibor bering, bu <b>ilmiy xulosa emas</b>. Teleskop kattalikni o'lchaydi, qadrni emas. Onaga butun shahardan ko'ra beshikdagi uch kilolik jon aziz. O'sha ikki trillionni sanagan ham, undan hayratga tushgan ham — aynan shu «arzimas» odam.</p>`},
 {lbl:D, h:"Andromeda bilan uchrashuv", deep:true, html:`
  <p>Andromeda bizga soniyasiga 110 kilometr tezlikda <b>yaqinlashyapti</b>. Yaqin-yaqingacha «4–5 milliard yildan keyin albatta to'qnashamiz» deyishardi. 2025-yildagi yangi hisob ehtiyotkorroq: keyingi 10 milliard yilda to'qnashish ehtimoli <b>yarmiga yarim</b>. Bo'lgan taqdirda ham yulduzlar deyarli urilmaydi: oralari shunchalik uzoq, ikki to'da chivin bir-biridan o'tgandek.</p>
  <p>Eng katta galaktikalar trillionlab yulduzli, eng kichiklari bir necha ming. Shakli ham har xil: spiral, elliptik, tartibsiz. Elliptiklar ko'pincha <b>qo'shilishdan</b> chiqqan va yangi yulduz deyarli tug'ilmaydi.</p>
  <p>Bitta galaktikani o'rgangan talaba nega 1920-yildagi bahsda ikkala tomon ham qisman haq bo'lganini tushunadi: biri Quyosh markazda emasligini to'g'ri aytgan, ikkinchisi galaktikalar alohida ekanini. Bahsda yutqazgan ham <b>haqiqatning bir bo'lagini</b> ushlab turgan bo'lishi mumkin.</p>
  <p>Kuzda Kassiopeya (W shakli) yonidan durbin bilan xira dog'ni toping. Ko'zingizga tushgan nur yo'lga chiqqanda, yerda hali <b>zamonaviy odam yo'q edi</b>.</p>`},
 {lbl:X, h:"Allohu akbar", html:`
  <p>Yer — uy, Quyosh — ko'cha, Somon yo'li — shahar, shaharlar esa yuzlab milliard. Kattalashtiraverib, til charchaydi. Kuniga o'nlab marta aytadigan so'zimiz esa shu yerda og'irlashadi: Alloh <b>kattaroq</b>. Nimadan? Oxiri aytilmaydi, chunki oxiri yo'q.</p>
  ${AR("عَالِمُ الْغَيْبِ وَالشَّهَادَةِ الْكَبِيرُ الْمُتَعَالِ")}
  <p><b>Ma'nosi:</b> U yashirin va oshkorani biluvchi, Buyuk va Oliydir. <span class="src">— Ra'd, 9</span></p>
  ${NM(29)}
  <p>Keyingi namozda takbir aytishdan oldin bir soniya to'xtang: qum donasi ortidagi uch ming galaktika.</p>`}
 ],
 quiz:[
  {q:"Andromedani birinchi bo'lib «kichik bulut» deb kim yozgan?", o:["Habbl","As-So'fiy","Galiley","Livitt"], a:1},
  {q:"Habbl Andromeda uzoqligini nima yordamida topdi?", o:["Raketa","Maromi yorqinligini aytadigan yulduz (sefeid)","Radar","Lazer"], a:1},
  {q:"Andromedagacha qancha?", o:["2500 yorug'lik yili","2,5 million yorug'lik yili","2,5 milliard km","25 yorug'lik yili"], a:1},
  {q:"Habbl teleskopi «bo'sh» joyda nima ko'rdi?", o:["Hech narsa","Uch mingga yaqin galaktika","Bitta yulduz","Sayyora"], a:1},
  {q:"Galaktikalar to'qnashsa, yulduzlar nima bo'ladi?", o:["Hammasi portlaydi","Deyarli urilishmaydi","Yo'qoladi","Qora tuynuk bo'ladi"], a:1}],
 think:"Koinot kattaligini eshitganda nimani his qilasiz: arzimaslikni yoki aziz ekaningizni? Nega?"
};
E[29]={ sim:{after:1,id:'aCepheid'}, share:{quote:"Teleskop kattalikni o'lchaydi, qadrni emas.", ar:"لَخَلْقُ السَّمَاوَاتِ وَالْأَرْضِ أَكْبَرُ مِنْ خَلْقِ النَّاسِ", mean:"«Osmonlar va yerni yaratish odamlarni yaratishdan kattaroqdir» — G'ofir, 57"} };

// ================= 30-dars =================
L[30]={ title:"Eng qadimgi nur", parts:[
 {lbl:B1, h:"Kaptarlar aybdormi?", html:`
  <p>1964-yil, Nyu-Jersi. Ikki muhandis, <b>Arno Penzias</b> va <b>Robert Uilson</b>, ulkan karnaysimon antennani sozlayapti. Unda <b>shivirlash</b> bor: kecha-kunduz, yozda ham, qishda ham, qaysi tomonga burmang, bir xil. Ular simlarni almashtirdi, choklarini yopishtirdi. Ichida kaptarlar in qurgan ekan: haydashdi, axlatini tozalashdi.</p>
  <p>Shivirlash ketmadi. Bir yil ovora bo'lib, sababini boshqa olimlardan eshitishdi: siz antenna shovqinini emas, <b>koinotning eng birinchi nurini</b> eshityapsiz.</p>`},
 {lbl:KI, h:"Tuman tarqagan kun", html:`
  <p>Koinot kengayayotganini, demak, o'tmishda zich va issiq bo'lganini fizika kitobida ko'rgansiz (${FZ(29,"kengayib borayotgan koinot")}). Boshida u shunchalik issiq ediki, atomlar tutib turolmasdi: erkin elektronlar <b>nurni har qadamda to'sardi</b>. Quyosh ichidagidek (14-dars). Butun olam porlayotgan tuman edi.</p>
  <p>380 ming yil o'tib, harorat 3000 darajagacha tushdi. Elektronlar yadrolarga o'tirdi, atomlar tug'ildi, tuman <b>bir zumda tarqadi</b>. Nur birinchi marta ozod bo'ldi va shundan beri yo'lda.</p>
  <p>13,8 milliard yilda fazo ming martacha cho'zildi, nur ham u bilan birga cho'zilib, ko'zga ko'rinmas <b>mikroto'lqinga</b> aylandi. Bugungi harorati: mutlaq noldan atigi <b>2,7 daraja</b> yuqori. Tajribada koinotni sovutib, tumanni tarqating.</p>`},
 {lbl:KI, h:"Chaqaloq koinotning surati", html:`
  <p>Bu nur hozir ham atrofingizda: fazoning har bir santimetr kubida <b>400 ga yaqin</b> uning zarrasi bor. Eski televizorda kanal yo'q paytdagi «qor»ning bir foizchasi ham shundan edi.</p>
  <p>Sun'iy yo'ldoshlar uning butun osmon xaritasini tuzdi. U hayratlanarli darajada <b>bir tekis</b>, farqi yuz mingdan bir. Xuddi shu mayda dog'lar keyin tortishish bilan zichlashib, galaktikalarga, yulduzlarga va bizga aylangan. Agar o'sha mayda notekislik bo'lmaganda, koinot abadiy siyrak tutun bo'lib qolardi.</p>
  <p>Bu surat — ko'zga ko'rinadigan <b>eng eski narsa</b>. Undan oldingisini nur bilan ko'rib bo'lmaydi: tuman ortida.</p>`},
 {lbl:CH, h:"Bitishgan edi, ajratdik", html:`
  ${AR("أَوَلَمْ يَرَ الَّذِينَ كَفَرُوا أَنَّ السَّمَاوَاتِ وَالْأَرْضَ كَانَتَا رَتْقًا فَفَتَقْنَاهُمَا")}
  <p><b>Ma'nosi:</b> Kofirlar osmonlar va yer bitishgan bo'lganini, keyin Biz ularni ajratganimizni ko'rmadilarmi? <span class="src">— Anbiyo, 30</span></p>
  <p>Ibn Abbosdan (roziyallohu anhumo) va boshqa salafdan ikki izoh kelgan: osmon va yer yopishgan edi, ajratildi; yoki osmon yomg'irsiz, yer giyohsiz <b>berk</b> edi, yomg'ir va o'simlik bilan ochildi. Bugun ko'pchilik uni «Katta portlash» bilan tenglashtiradi.</p>
  <p>Ehtiyot bo'laylik. Nazariya kuchli, lekin nazariya <b>to'ldirilib boradi</b>. Oyatni unga mixlab qo'ysak, u o'zgarganda nima deymiz? To'g'risi: oyat olamning boshlanishi va Yaratuvchisi borligini aytadi. Ilm esa hozirgacha topgan eng eski suratni ko'rsatadi. Tuman ortida nima bo'lganini, <b>nega</b> bo'lganini surat aytmaydi.</p>`},
 {lbl:D, h:"Ikki xil javob beradigan koinot", deep:true, html:`
  <p>Bu nurni 1948-yilda Alfer va Herman qog'ozda <b>oldindan aytgan</b>, hatto haroratini ham deyarli to'g'ri topgan edi. Hech kim izlamadi. Nobel esa tasodifan topganlarga berildi. Ilm tarixida bunday unutilish ko'p.</p>
  <p>Hozirgi katta bosh qotirma: koinot qancha tez kengayapti? Eng qadimgi nurdan hisoblasak, <b>67</b>; sefeid va portlashlardan o'lchasak, <b>73</b> chiqadi. Xato qidirilgan sari farq yo'qolmayapti. Yo o'lchovda nimadir yashiringan, yo olam haqida muhim narsani bilmaymiz.</p>
  <p>Birinchi soniyaning eng kichik ulushida koinot birdan shishgan, degan <b>inflyatsiya</b> g'oyasi bor. U ko'p narsani tushuntiradi, lekin bevosita isboti hali topilmagan.</p>
  <p>«Portlash markazi qayerda?» degan savolning javobi: <b>hamma joyda</b>. U fazo ichidagi portlash emas, fazoning o'zi kengayishi. Shar yuzasida markaz bo'lmaganidek.</p>`},
 {lbl:X, h:"Undan oldin hech narsa", html:`
  <p>Yamandan kelgan odamlar Payg'ambarimizdan (sollallohu alayhi vasallam) aynan shu savolni so'ragan edi: bu ishning boshi nima bo'lgan? U zot dedilar:</p>
  ${AR("كَانَ اللَّهُ وَلَمْ يَكُنْ شَىْءٌ غَيْرُهُ")}
  <p><b>Ma'nosi:</b> Alloh bor edi, Undan boshqa hech narsa yo'q edi. <span class="src">— Buxoriy, 3191</span></p>
  ${NM(30)}
  <p>Rivoyat qiluvchi Imron ibn Husoyn shu payt tuyasi qochganini eshitib, orqasidan ketadi va keyin umr bo'yi afsuslanadi: qaniydi tuyam ketsa-yu, men o'sha majlisdan turmasam! Muhim suhbat paytida bizning <b>tuyamiz</b> — telefonimiz.</p>`}
 ],
 quiz:[
  {q:"Penzias va Uilson shovqin sababini avval nimadan deb o'ylagan?", o:["Kaptar axlatidan","Quyoshdan","Yomg'irdan","Poyezddan"], a:0},
  {q:"Koinotning birinchi nuri qachon ozod bo'lgan?", o:["Boshidayoq","380 ming yil o'tgach","1 milliard yil o'tgach","1964-yilda"], a:1},
  {q:"Nega undan oldin nur o'tolmagan?", o:["Sovuq edi","Erkin elektronlar har qadamda to'sgan","Yulduzlar to'sgan","Nur yo'q edi"], a:1},
  {q:"Bugun bu nur qanday?", o:["Ko'k","Mikroto'lqin, 2,7 daraja","Rentgen","Yo'qolgan"], a:1},
  {q:"«Alloh bor edi, Undan boshqa hech narsa yo'q edi» — bu nima?", o:["Oyat","Buxoriydagi hadis","Maqol","She'r"], a:1}],
 think:"Sizni eng muhim suhbatdan turg'izib ketadigan «tuya» nima?"
};
E[30]={ sim:{after:1,id:'aFog'}, share:{quote:"Muhim suhbat paytida bizning qochgan tuyamiz — telefonimiz.", ar:"كَانَ اللَّهُ وَلَمْ يَكُنْ شَىْءٌ غَيْرُهُ", mean:"«Alloh bor edi, Undan boshqa hech narsa yo'q edi» — Buxoriy, 3191"} };

// ================= 31-dars =================
L[31]={ title:"Qorong'u modda va energiya", parts:[
 {lbl:B1, h:"Eshikdagi qog'oz", html:`
  <p>1965-yil. Kaliforniyadagi mashhur Palomar rasadxonasi. <b>Vera Rubin</b> u yerda rasman kuzatishga ruxsat olgan birinchi ayol. Unga: «Afsus, bizda ayollar hojatxonasi yo'q», deyishgan edi. U qog'ozdan yubka qirqib, eshikdagi odamcha rasmiga yopishtirdi: «Mana, endi bor».</p>
  <p>Besh yildan keyin shu ayol Andromedaning chetidagi yulduzlar tezligini o'lchadi va g'alati narsa ko'rdi. Ular <b>juda tez</b> aylanardi. Hisob bo'yicha ular allaqachon uchib ketishi kerak edi. Nima ushlab turibdi?</p>`},
 {lbl:KI, h:"Ko'rinmas og'irlik", html:`
  <p>Merkuriy Quyosh atrofida tez, Neptun sekin aylanadi: uzoqda tortish kuchsiz (11-dars). Galaktikada ham chetdagi yulduz <b>sekin</b> bo'lishi kerak. Rubin o'nlab galaktikani o'lchadi: hammasida chetdagilar ichkaridagidek tez.</p>
  <p>Demak, ko'rinayotganidan bir necha marta ko'p og'irlik bor. U nur sochmaydi, yutmaydi, soya tashlamaydi, faqat <b>tortadi</b>. Nomi: <b>qorong'u modda</b>. Aslida u «qora» emas, shaffof. Sizdan hozir ham o'tib turgan bo'lishi mumkin.</p>
  <p>Tajribada galaktikaga qorong'u modda qo'shing va chetdagi yulduzlarni qutqaring.</p>`},
 {lbl:KI, h:"Yana ham g'alatisi", html:`
  <p>1998-yilda ikki guruh uzoq portlashlarni o'lchab, koinot kengayishi tortishish tufayli qancha <b>sekinlashganini</b> bilmoqchi bo'ldi. Natija teskari chiqdi: kengayish <b>tezlashyapti</b>! Osmonga otgan toshingiz qaytish o'rniga tezlashib ketgandek. Sababchisiga <b>qorong'u energiya</b> deb nom qo'yildi. Bu ismga ega bilmaslik.</p>
  <p>Hisob-kitob shunday:</p>
  <ul><li>qorong'u energiya — <b>68%</b>;</li><li>qorong'u modda — <b>27%</b>;</li><li>hamma yulduz, sayyora, gaz, siz va men — <b>5%</b>.</li></ul>
  <p>Butun fizika, kimyo, biologiya kitoblarimiz shu besh foiz haqida ekan.</p>`},
 {lbl:CH, h:"Ko'rinmas ustunlar", html:`
  ${AR("اللَّهُ الَّذِي رَفَعَ السَّمَاوَاتِ بِغَيْرِ عَمَدٍ تَرَوْنَهَا")}
  <p><b>Ma'nosi:</b> Alloh osmonlarni siz ko'radigan ustunlarsiz ko'targan Zotdir. <span class="src">— Ra'd, 2</span></p>
  <p>Bu jumlani qadimdan <b>ikki xil</b> o'qishgan. Ko'pchilik: «Ustunsiz ko'targan, buni ko'rib turibsiz». Ibn Abbosdan (roziyallohu anhumo) va ba'zilardan: «Ustuni bor, lekin siz uni <b>ko'rmaysiz</b>». Ikkinchi o'qish bugun kishini hayajonga soladi. Baribir «qorong'u modda — o'sha ustun» demaymiz: olimlar ertaga uning o'rniga boshqa tushuntirish topishi ham mumkin.</p>
  <p>Shunisi aniq: ikki asrlik zo'r ilm bizni kamtarlikka olib keldi. Olamning <b>95 foizi</b> haqida biladiganimiz — nomi, xolos.</p>`},
 {lbl:D, h:"Balki u yo'qdir?", deep:true, html:`
  <p>Qorong'u modda zarrasini yer ostidagi eng sezgir asboblar o'nlab yil izlaydi. <b>Hali topilmagan.</b> Ozchilik olimlar: «Modda yo'q, tortishish qonuni uzoqda boshqacha ishlaydi», deydi. Leveryening Vulkani esdami (20-dars)? Bir marta ko'rinmas jism bor chiqqan, bir marta qonunning o'zi to'ldirilgan. Bu gal qaysi biri?</p>
  <p>Ko'pchilik modda tarafida, chunki dalil bitta emas: og'ir galaktika to'dalari orqasidagi nurni linzadek egadi, ikki to'da to'qnashganda esa gaz bir joyda, og'irlik <b>boshqa joyda</b> qoladi.</p>
  <p>Qorong'u energiyada ham yangilik bor. DESI asbobi o'n millionlab galaktikani o'lchab, u vaqt o'tishi bilan <b>zaiflashayotgan bo'lishi mumkin</b>, degan ishorani ko'rdi. 2026-yildagi qo'shimcha tahlilda ishora biroz pasaydi. Bu hali kashfiyot emas. To'liq natija keyingi yil kutilmoqda, yangi Roman teleskopi ham shu savolga qaraydi.</p>
  <p>Agar u o'zgarsa, koinotning kelajagi ham o'zgaradi (39-dars).</p>`},
 {lbl:X, h:"Tutib turuvchi", html:`
  <p>Eng kuchli bog'lar ko'rinmas ekan. Galaktikani ushlagan ham, oilani ushlagan ham: ko'pincha uyni eng jim odam tutib turadi. Va hammasidan yuqorida:</p>
  ${AR("اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ")}
  <p><b>Ma'nosi:</b> Alloh — Undan o'zga iloh yo'q. U Tirik va (hamma narsani) tutib turuvchidir. <span class="src">— Oli Imron, 2</span></p>
  ${NM(31)}
  <p>Bugun uyingizni ko'rinmay ushlab turgan odamni toping. Unga: «Ko'ryapman», deng.</p>`}
 ],
 quiz:[
  {q:"Vera Rubin nimani payqagan?", o:["Galaktika chetidagi yulduzlar juda tez aylanadi","Yangi sayyora","Quyosh dog'i","Qora tuynuk"], a:0},
  {q:"Qorong'u modda o'zini nima bilan bildiradi?", o:["Nuri","Tortishi","Ovozi","Hidi"], a:1},
  {q:"Bizga tanish oddiy modda koinotning necha foizi?", o:["95","50","27","5"], a:3},
  {q:"1998-yilda nima aniqlandi?", o:["Koinot to'xtagan","Kengayish tezlashyapti","Koinot qisqaryapti","Yulduzlar yo'q"], a:1},
  {q:"Qorong'u modda zarrasi topilganmi?", o:["Ha, 1970-yilda","Yo'q, hali topilmagan","Ha, Oyda","Ha, 2019-yilda"], a:1}],
 think:"Hayotingizni ko'rinmay ushlab turgan kim yoki nima? U bir kun bo'lmasa, nima uchib ketadi?"
};
E[31]={ sim:{after:1,id:'aDark'}, share:{quote:"Olamning 95 foizi haqida biladiganimiz — nomi, xolos.", ar:"اللَّهُ الَّذِي رَفَعَ السَّمَاوَاتِ بِغَيْرِ عَمَدٍ تَرَوْنَهَا", mean:"«Alloh osmonlarni siz ko'radigan ustunlarsiz ko'targan Zotdir» — Ra'd, 2"} };

// ================= 32-dars =================
L[32]={ title:"Boshqa quyoshlar sayyoralari", parts:[
 {lbl:B1, h:"To'rt kunlik yil", html:`
  <p>1995-yil, Shveysariya. Yosh aspirant <b>Didye Kelo</b> yolg'iz o'zi yulduzni kuzatyapti, ustozi Mishel Mayor xorijda. Yulduz <b>tebranyapti</b>: nimadir uni tortqilayapti. Hisob bo'yicha bu Yupiterdek ulkan sayyora, lekin yili bor-yo'g'i <b>to'rt kun</b>! Bunday bo'lishi mumkin emas. Kelo dasturida xato bor deb, vahimaga tushdi va oylab hech kimga aytmadi.</p>
  <p>Xato yo'q edi. Quyoshdek yulduz atrofidagi birinchi sayyora shunday topildi. Bugun, 2026-yil dekabrida, NASA ro'yxatida bunday olamlar <b>6488 ta</b>, har hafta yangisi qo'shiladi.</p>`},
 {lbl:KI, h:"Chiroq oldidagi chivin", html:`
  <p>Sayyoraning o'zini ko'rish deyarli imkonsiz: kilometrlab uzoqdagi projektor yonidagi chivinni qidirgandek. Shuning uchun ayyorlik ishlatiladi:</p>
  <ul><li><b>Soya.</b> Sayyora yulduz oldidan o'tsa, yorug'lik sal kamayadi. Yupiterdek sayyora 1 foiz, Yerdek sayyora atigi 0,008 foiz to'sadi.</li>
  <li><b>Tebranish.</b> Sayyora yulduzni o'ziga tortadi. Yer Quyoshni soniyasiga 9 santimetr tebratadi, toshbaqa qadamidan ham sekin.</li></ul>
  <p>Kepler teleskopi birinchi usulda 150 ming yulduzga to'rt yil tikildi va minglab sayyora topdi. Xulosa: osmondagi deyarli <b>har bir yulduzning</b> sayyorasi bor. Tajribada soyadan sayyorani o'zingiz toping.</p>`},
 {lbl:KI, h:"Fantastikadan g'alati", html:`
  <ul><li><b>Shisha bo'ronli olam:</b> HD 189733 b. Chiroyli ko'k, lekin shamoli tovushdan tez va bulutida shisha zarralari bor deb taxmin qilinadi.</li>
  <li><b>Ikki quyoshli:</b> Kepler-16 b da har kuni ikkita quyosh botadi.</li>
  <li><b>Yetti aka-uka:</b> TRAPPIST-1 atrofida Yerdek yettita toshli sayyora. Biridan qarasangiz, qo'shnisi osmonda Oydan katta ko'rinadi.</li>
  <li><b>Daydi sayyoralar:</b> yulduzi yo'q, abadiy tunda suzadi.</li></ul>
  <p>Eng yaqini — Proksima b, bor-yo'g'i 4,2 yorug'lik yili. Yulduzidan suyuq suv turishi mumkin bo'lgan masofada, bu joyni «<b>hayot mintaqasi</b>» deyishadi. Ehtiyot bo'ling: bu nom «hayot bor» degani emas. Oyimiz ham shu mintaqada.</p>`},
 {lbl:CH, h:"Yerdan ham ularning mislicha", html:`
  ${AR("اللَّهُ الَّذِي خَلَقَ سَبْعَ سَمَاوَاتٍ وَمِنَ الْأَرْضِ مِثْلَهُنَّ")}
  <p><b>Ma'nosi:</b> Alloh yetti osmonni va yerdan ham ularning mislicha yaratgan Zotdir. <span class="src">— Taloq, 12</span></p>
  <p>«Yetti yer» nima? Mufassirlar yetti qavat, yetti iqlim yoki alohida yerlar deb turlicha izohlagan. Hadislarda ham «yetti yer» zikr qilingan, tafsiloti esa bizga ochiq aytilmagan. Uni TRAPPIST-1 dagi yetti sayyoraga bog'lash — <b>son o'yini</b>, ilm emas.</p>
  <p>Lekin oyat o'zi aytgan maqsad ravshan, davomida: «...Alloh har narsaga qodir ekanini <b>bilishingiz uchun</b>». Olamlar ko'payishi mo'minni cho'chitmaydi. Biz Fotihada har kuni «<b>olamlar</b> Robbi» deymiz-ku. Bitta olamning emas.</p>`},
 {lbl:D, h:"Yerning egizagi topildimi?", deep:true, html:`
  <p>Yangiliklarda har yili «ikkinchi Yer topildi» deyishadi. Odatda bu faqat kattaligi va masofasi o'xshaydi degani. Venera ham kattaligi bo'yicha Yerning egizagi, borib ko'ring (15-dars)! Haqiqiy javob uchun <b>havosini</b> bilish kerak.</p>
  <p>Uebb buni qila boshladi: sayyora yulduz oldidan o'tganda nurning bir qismi havosidan sizib o'tadi va iz qoldiradi. Katta sayyoralarda suv bug'i, metan, karbonat angidrid topilgan. TRAPPIST-1 ning toshli sayyoralarida esa hozircha <b>qalin havo topilmadi</b>. Yettitadan ba'zilari yalang'och tosh bo'lsa kerak.</p>
  <p>Qizil mittilar injiq: tez-tez chaqnab, sayyorasi havosini uchirishi mumkin. Ustiga, yaqin sayyoraning bir tomoni doim kunduz, bir tomoni doim tun.</p>
  <p>Quyosh tizimimiz ham kutilganidek «oddiy» emas ekan. Boshqa joylarda eng ko'p uchraydigan sayyora — Yerdan katta, Neptundan kichik. Bizda esa <b>bunaqasi yo'q</b>.</p>`},
 {lbl:X, h:"Tinimsiz yaratuvchi", html:`
  <p>Olti yarim mingta olam, bittasi ham ikkinchisining nusxasi emas. Odam yangi narsa o'ylab topolmay qolganda ko'chiradi. Bu yerda esa ko'chirma yo'q.</p>
  ${AR("أَوَلَيْسَ الَّذِي خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ بِقَادِرٍ عَلَىٰ أَن يَخْلُقَ مِثْلَهُم ۚ بَلَىٰ وَهُوَ الْخَلَّاقُ الْعَلِيمُ")}
  <p><b>Ma'nosi:</b> Osmonlar va yerni yaratgan Zot ularning mislini yaratishga qodir emasmi? Albatta (qodir)! U tinimsiz yaratuvchi va biluvchidir. <span class="src">— Yosin, 81</span></p>
  ${NM(32)}
  <p>6488 tasini ko'rib, bir narsani tushunamiz: hozircha yalangoyoq yursa bo'ladigani <b>bitta</b>.</p>`}
 ],
 quiz:[
  {q:"Soya usulida sayyora qanday topiladi?", o:["Rangidan","Yulduz nuri sal kamayishidan","Ovozidan","Raketa bilan"], a:1},
  {q:"2026-yil dekabrida nechta sayyora tasdiqlangan edi?", o:["8","650 atrofida","6400 dan ortiq","6 million"], a:2},
  {q:"«Hayot mintaqasi» nimani bildiradi?", o:["Hayot topilgan","Suyuq suv turishi mumkin bo'lgan masofa","Kislorod bor","Odam yashaydi"], a:1},
  {q:"TRAPPIST-1 nimasi bilan mashhur?", o:["Yetti toshli sayyorasi","Halqasi","Qora tuynugi","Kometasi"], a:0},
  {q:"Taloq 12 dagi maqsad nima deb aytilgan?", o:["Sayyora sanash","Allohning qudratini bilishimiz uchun","Sayohat","Vaqt o'lchash"], a:1}],
 think:"Kelo to'g'ri natijasidan qo'rqib, oylab jim yurgan. Siz ham «xato qilgandirman» deb aytmay yurgan narsa bormi?"
};
E[32]={ sim:{after:1,id:'aTransit'}, share:{quote:"6488 olamdan hozircha yalangoyoq yursa bo'ladigani bitta.", ar:"بَلَىٰ وَهُوَ الْخَلَّاقُ الْعَلِيمُ", mean:"«Albatta! U tinimsiz yaratuvchi va biluvchidir» — Yosin, 81"} };

// ================= 33-dars =================
L[33]={ title:"Koinotda yolg'izmizmi?", parts:[
 {lbl:B1, h:"«Xo'sh, qayerda hamma?»", html:`
  <p>1950-yil yozi, Los-Alamos. Bir necha fizik tushlikka ketyapti, gap uchar likopchalar haqidagi hazillarda. Ovqat ustida mavzu boshqa yoqqa ketadi. Birdan <b>Enriko Fermi</b> qoshiqni qo'yib so'raydi: «Xo'sh, <b>qayerda hamma?</b>»</p>
  <p>Hamma kuldi, keyin jim qoldi. Savol jiddiy edi. Galaktikada yuzlab milliard yulduz, ularning yoshi milliardlab yil. Kimdir bizdan sal oldinroq boshlagan bo'lsa ham, allaqachon ko'rinishi kerak edi. Osmon esa <b>jim</b>.</p>`},
 {lbl:KI, h:"Bilmasligimizni o'lchaydigan formula", html:`
  <p>1961-yilda <b>Frenk Dreyk</b> savolni bo'laklarga ajratdi: yiliga nechta yulduz tug'iladi × nechtasida sayyora bor × nechtasi yashashga yaroqli × nechtasida hayot boshlanadi × nechtasida aql × nechtasi signal yuboradi × necha yil yashaydi.</p>
  <p>Birinchi ikkitasini <b>bilib oldik</b>. Qolgani — taxmin. Hayot bitta joyda, Yerda ma'lum, bitta misoldan esa ehtimol chiqarib bo'lmaydi. Tajribada raqamlarni o'zingiz surib ko'ring: javob «faqat biz»dan «millionlab»gacha <b>istalgancha</b> chiqadi.</p>
  <p>Bu formula javob beradigan mashina emas. U qayerda bilmasligimizni ko'rsatadigan <b>ko'zgu</b>.</p>`},
 {lbl:KI, h:"Shoshilinch xabarlar", html:`
  <p>1977-yilda radioteleskop 72 soniyalik kuchli signal ushladi. Navbatchi qog'oz chetiga <b>«Wow!»</b> deb yozib qo'ydi. U hech qachon takrorlanmadi.</p>
  <p>2025-yilda K2-18 b sayyorasi havosida Yerda asosan tirik jonzotlar chiqaradigan gaz izi borligi aytildi. Dunyo bo'ylab «hayot topildi!» deb yozildi. Boshqa olimlar ma'lumotni qayta tekshirib, <b>ishonchli dalil yo'q</b> degan xulosaga keldi. 2026-yil dekabrida chiqqan boshqa ish ham ogohlantirdi: jonsiz sayyora ham hayotnikiga o'xshash gaz aralashmasini <b>yasay oladi</b>.</p>
  <p>Hozirgi halol javob: Yerdan tashqarida hayot <b>topilmagan</b>, yo'qligi ham isbotlanmagan. O'zga sayyoraliklar Yerga kelgani haqida ham ishonchli dalil yo'q.</p>`},
 {lbl:CH, h:"Ikkisida tarqatgan jonzotlar", html:`
  ${AR("وَمِنْ آيَاتِهِ خَلْقُ السَّمَاوَاتِ وَالْأَرْضِ وَمَا بَثَّ فِيهِمَا مِن دَابَّةٍ ۚ وَهُوَ عَلَىٰ جَمْعِهِمْ إِذَا يَشَاءُ قَدِيرٌ")}
  <p><b>Ma'nosi:</b> Osmonlar va yerni yaratishi hamda ikkisida jonzotlarni tarqatishi Uning belgilaridandir. U istagan paytida ularni jamlashga qodirdir. <span class="src">— Sho'ro, 29</span></p>
  <p>«Ikkisida» — osmonlarda ham, yerda ham. Mufassirlarning ko'pi osmondagi jonzotlarni <b>farishtalar</b> deb tushungan, ba'zilari so'zni kengroq qoldirgan. Demak, bu oyat o'zga sayyoralik hayotga <b>qat'iy dalil emas</b>, unga eshikni yopmaydi ham.</p>
  <p>Musulmon uchun ikkala javob ham qo'rqinchli emas. Topilsa — olamlar Robbining yana bir ijodi. Topilmasa — bizga berilgan omonat yanada noyob. Aslida biz bir narsani aniq bilamiz: farishtalar va jinlar bor. <b>Yolg'iz emasligimiz</b> bizga teleskopdan oldin aytilgan.</p>`},
 {lbl:D, h:"Jimlikning sabablari", deep:true, html:`
  <p>Fermi savoliga o'nlab javob taklif qilingan:</p>
  <ul><li><b>Hayot juda noyob.</b> Mikrob bo'lsa ham, aqlgacha yo'l uzoq: Yerda 4 milliard yil ketdi.</li>
  <li><b>Masofa va vaqt.</b> Ikki sivilizatsiya bir davrga to'g'ri kelmagan. Bizning radiomiz atigi yuz yildan oshdi, nurimiz Galaktikaning mingdan birini ham kezmadi.</li>
  <li><b>O'zini o'zi yo'q qilish.</b> Kuch aqldan tez o'sadi. Eng qo'rqinchli javob, chunki biz haqimizda.</li>
  <li><b>Yomon izlayapmiz.</b> Bugungacha tekshirilgan qism — okeandan olingan bir necha chelak suv.</li></ul>
  <p>1974-yilda Aresibodan 25 ming yorug'lik yili naridagi yulduzlar to'dasiga xabar yuborildi. Javob kelsa, <b>50 ming yildan</b> keyin keladi. Bu ko'proq o'zimizga yozilgan xat edi.</p>
  <p>Yaqin umid kattaroq: Marsdagi «ehtimoliy belgi» (18-dars), Yevropa va Enselad okeanlari (19-dars). Mikrob topilsa ham, tarixdagi eng katta kashfiyotlardan bo'ladi.</p>`},
 {lbl:X, h:"Men yaqinman", html:`
  <p>Bu bo'limda uzoqqa ketdik: ikki trillion galaktika, 13,8 milliard yil, 95 foiz qorong'ulik. Va oxirida osmonga qarab so'radik: «Kimdir bormi?» Bir a'robiy ham Payg'ambarimizdan (sollallohu alayhi vasallam) shunga o'xshash narsani so'ragan, deyiladi: «Robbimiz yaqinmi, pichirlaymizmi? Yoki uzoqmi, <b>baqiramizmi</b>?» Javob:</p>
  ${AR("وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ")}
  <p><b>Ma'nosi:</b> Bandalarim sendan Men haqimda so'rasa, Men, albatta, yaqinman. Duo qiluvchi Menga duo qilganda, ijobat qilaman. <span class="src">— Baqara, 186</span></p>
  ${NM(33)}
  <p>E'tibor bering: boshqa savollarda «ayting» deyiladi. Bu yerda o'rtada vositachi so'z ham yo'q: <b>«Men yaqinman»</b>. Radioteleskop shart emas. Pichirlang.</p>`}
 ],
 quiz:[
  {q:"«Xo'sh, qayerda hamma?» deb kim so'ragan?", o:["Eynshteyn","Enriko Fermi","Dreyk","Sagan"], a:1},
  {q:"Dreyk formulasi nimani ko'rsatadi?", o:["Aniq javobni","Qayerda bilmasligimizni","Yo'lni","Sayyora nomini"], a:1},
  {q:"K2-18 b dagi «hayot belgisi» tasdiqlandimi?", o:["Ha","Yo'q, qayta tekshiruv ishonchli dalil topmadi","U yerga borildi","Rasmi bor"], a:1},
  {q:"Sho'ro 29 dagi osmon jonzotlarini ko'p mufassirlar kim deb tushungan?", o:["Farishtalar","Robotlar","Yulduzlar","Qushlar"], a:0},
  {q:"Baqara 186 da Alloh nima deydi?", o:["«Men uzoqdaman»","«Men, albatta, yaqinman»","«Kuting»","«Baqiring»"], a:1}],
 think:"Oxirgi marta qachon hech narsa so'ramay, shunchaki U bilan gaplashgansiz?"
};
E[33]={ sim:{after:1,id:'aDrake'}, share:{quote:"Radioteleskop shart emas. Pichirlang.", ar:"وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ", mean:"«Bandalarim sendan Men haqimda so'rasa, Men, albatta, yaqinman» — Baqara, 186"} };

Object.assign(AST.KEY,{
 28:"Somon yo'li — yassi galaktikamizning ichidan ko'rinishi; biz markazdan 26 ming yorug'lik yili naridamiz.",
 29:"Andromeda — alohida galaktika, 2,5 million yorug'lik yili; koinotda galaktikalar yuzlab milliard.",
 30:"Koinot 380 ming yoshida shaffof bo'lgan; o'sha birinchi nur bugun ham mikroto'lqin bo'lib yetib keladi.",
 31:"Bizga tanish modda koinotning 5 foizi; qolgan 95 foizini faqat ta'siridan bilamiz.",
 32:"Deyarli har yulduzning sayyorasi bor; ularni soyasi va yulduz tebranishidan topamiz.",
 33:"Yerdan tashqarida hayot topilmagan, yo'qligi ham isbotlanmagan; shoshma xabarga ishonmang."
});
AST.SECSUM[4]="Beshinchi bo'limda uydan eng uzoqqa chiqdik. Somon yo'li ichida o'z manzilimizni topdik, As-So'fiyning «kichik buluti» butun galaktika ekanini bildik, kaptarli antennada koinotning birinchi nurini eshitdik. Keyin kamtarlik darsi keldi: 95 foizini bilmaymiz. Minglab olam ichida yalangoyoq yuradigani hozircha bitta. Va jim osmon oldida eng yaqin javobni topdik: «Men, albatta, yaqinman». Molikul-mulk, Kabir, Avval, Qoyyum, Xalloq va Qarib ismlari bilan tafakkur qildik. Oxirgi bo'limda savol o'zimizga qaytadi: inson va koinot.";

Object.assign(AST.PLUS,{
 28:{qiyos:`<p>O'rmon ichida turibsiz. Atrofga qarasangiz, daraxtlar devor bo'lib ko'rinadi. Tepaga qarasangiz — ochiq osmon. O'rmon yassi, siz ichidasiz.</p><p><b>Qiyos qayerda tugaydi:</b> o'rmondan chiqib, orqaga qarash mumkin. Galaktikadan esa hech kim chiqmagan.</p>`,
  masala:[
   {q:"Quyosh 230 km/s. Bir sutkada qancha yuramiz?", a:"230 × 86 400 ≈ 20 million km."},
   {q:"Quyosh 4,6 mlrd yosh, bir aylanish 230 mln yil. Necha marta aylangan?", a:"≈ 20 marta: Quyosh «20 yosh»da."},
   {q:"Eni 100 000, qalinligi 1000 yorug'lik yili. 12 sm li disk modelida qalinligi?", a:"1,2 mm: kompakt diskdek."}]},
 29:{qiyos:`<p>Kechasi tog'da uzoqda chiroq ko'rdingiz. U sham bo'lsa — yaqin, projektor bo'lsa — uzoq. Qay biri ekanini bilsangiz, masofani topasiz. Sefeid maromi — chiroq ustidagi yorliq.</p><p><b>Qiyos qayerda tugaydi:</b> tog' chirog'i yonidan o'tib tekshirasiz. Yulduzning yorlig'iga esa ishonish uchun yaqindagilarini parallaks bilan o'lchash kerak bo'lgan.</p>`,
  masala:[
   {q:"Bir xil chiroq 3 marta uzoqroq bo'lsa, necha marta xira?", a:"3² = 9 marta."},
   {q:"Yulduz kutilganidan 1 000 000 marta xira. Necha marta uzoq?", a:"√1 000 000 = 1000 marta."},
   {q:"Andromeda 110 km/s da yaqinlashyapti. Bir yilda?", a:"≈ 3,5 mlrd km: Uran bilan Neptun orasida."}]},
 30:{qiyos:`<p>Tong tumanida mashina chirog'i ko'rinmaydi. Tuman tarqalishi bilan hamma nur birdan yo'lga chiqadi. Biz hozir o'sha tuman tarqagan lahzaning nurini ko'ryapmiz.</p><p><b>Qiyos qayerda tugaydi:</b> tuman bir joyda bo'ladi. O'sha paytda esa butun koinotning o'zi tuman edi.</p>`,
  masala:[
   {q:"3000 daraja 2,7 ga tushdi. Fazo necha marta cho'zilgan?", a:"3000 ÷ 2,7 ≈ 1100 marta."},
   {q:"Koinot 13,8 mlrd yil = 80 yoshli odam. 380 ming yil uning qancha umri?", a:"≈ 19 soat: tug'ilgan kunidagi surati."},
   {q:"67 va 73 orasidagi farq necha foiz?", a:"≈ 9 foiz."}]},
 31:{qiyos:`<p>Kechasi karuselni faqat chiroqlaridan ko'ryapsiz. Chetdagi chiroqlar juda tez aylanyapti, lekin uchib ketmayapti. Demak, qorong'ida temir <b>ustun va zanjirlar</b> bor.</p><p><b>Qiyos qayerda tugaydi:</b> tong otsa, zanjirni ko'rasiz. Qorong'u modda esa har qanday nurda ham ko'rinmaydi.</p>`,
  masala:[
   {q:"100 so'mlik koinotda oddiy modda qancha?", a:"5 so'm. 27 so'mi qorong'u modda, 68 so'mi qorong'u energiya."},
   {q:"Tezlik 2 marta katta bo'lsa, ushlab turish uchun necha marta ko'p og'irlik kerak (v²)?", a:"4 marta."},
   {q:"4 marta uzoqdagi sayyora necha marta sekin (1/√r)?", a:"2 marta."}]},
 32:{qiyos:`<p>Ko'cha chirog'iga uzoqdan qarayapsiz. U har 10 soniyada bilinar-bilinmas xiralashadi. Chivinni ko'rmadingiz, lekin uning <b>kattaligini ham, tezligini ham</b> hisoblay olasiz.</p><p><b>Qiyos qayerda tugaydi:</b> chivin istagancha uchadi. Sayyora esa soatdek aniq qaytadi, aynan shu takror uni tasdiqlaydi.</p>`,
  masala:[
   {q:"Yupiter radiusi Quyoshning 0,1 qismi. Necha foiz nurni to'sadi (r²)?", a:"0,01 = 1 foiz."},
   {q:"Yer radiusi Quyoshning 1/109. Necha foiz?", a:"1/11 881 ≈ 0,008 foiz."},
   {q:"Nur 0,25 foiz kamaydi. Sayyora radiusi yulduznikining qanchasi?", a:"√0,0025 = 0,05: yigirmadan biri."}]},
 33:{qiyos:`<p>Okeandan bir stakan suv oldingiz, ichida baliq yo'q. «Okeanda baliq yo'q ekan» deysizmi? Biz ham hozir shunday bir stakanga qaradik.</p><p><b>Qiyos qayerda tugaydi:</b> okeanda baliq borligini oldindan bilamiz. Koinotda esa bilmaymiz. Stakan bo'sh chiqishi ham mumkin.</p>`,
  masala:[
   {q:"Yiliga 2 yulduz × 1 × 0,2 × 0,1 × 0,1 × 0,1 × 10 000 yil = ?", a:"4 ta sivilizatsiya."},
   {q:"Oxirgi son 100 yil bo'lsa?", a:"0,04: ya'ni deyarli hech kim."},
   {q:"Radiosignalimiz 100 yildan beri tarqaladi. Galaktika eni 100 000. Necha foizi?", a:"Diametri 200 yorug'lik yili: 0,2 foiz."}]}
});
Object.assign(BIB,{
  beruniyS:"Abu Rayhon Beruniy, Somon yo'li haqidagi mulohazalari («Tafhim» va boshqa asarlari).",
  haysamS:"M. Mohamed, «Great Muslim Mathematicians», 2000: Ibn al-Haysam va Somon yo'li parallaksi.",
  mwmap:"ESA, Gaia: Somon yo'li tuzilishi va tarixi; J. Bland-Hawthorn, O. Gerhard, 2016.",
  falchiMW:"F. Falchi va boshqalar, yorug'lik ifloslanishi atlasi, Science Advances, 2016.",
  hubble23:"E. Hubble, spiral tumanliklardagi sefeidlar, 1925.",
  hdf:"NASA/STScI, Hubble Deep Field, 1995.",
  momz14:"R. Naidu va boshqalar, MoM-z14, Open Journal of Astrophysics, 2026-yil yanvar.",
  sawala:"T. Sawala va boshqalar, Somon yo'li va Andromeda to'qnashuvi ehtimoli, Nature Astronomy, 2025.",
  penz:"A. Penzias, R. Wilson, ortiqcha antenna harorati haqida, 1965.",
  planckC:"Planck Collaboration, kosmologik natijalar, 2018–2020.",
  rubinV:"V. Rubin, K. Ford, Andromeda aylanishi, 1970; V. Rubin, «Bright Galaxies, Dark Matters», 1997.",
  accel:"A. Riess va boshqalar; S. Perlmutter va boshqalar, tezlashayotgan kengayish, 1998–1999.",
  desi:"DESI Collaboration, qorong'u energiya natijalari, 2025–2026.",
  mayor:"M. Mayor, D. Queloz, 51 Pegasi b, Nature, 1995.",
  nea:"NASA Exoplanet Archive: 6488 tasdiqlangan sayyora (2026-yil 17-dekabr holati).",
  trap:"M. Gillon va boshqalar, TRAPPIST-1, Nature, 2017; Uebb kuzatuvlari, 2023–2026.",
  fermiQ:"E. Jones, «Where is everybody?»: Fermi savoli haqida, 1985.",
  k218:"K2-18 b hayot dalili mezonlariga javob bermaydi, The Astronomical Journal, 2025."
});
AST.BIBKEYS.push('beruniyS','haysamS','mwmap','falchiMW','hubble23','hdf','momz14','sawala','penz','planckC','rubinV','accel','desi','mayor','nea','trap','fermiQ','k218');
Object.assign(AST.SOURCES,{
 28:[["quran","Zoriyot, 7; Oli Imron, 26"],["ibnkasir"],["beruniyS"],["haysamS"],["mwmap"],["falchiMW"]],
 29:[["quran","G'ofir, 57; Ra'd, 9"],["ibnkasir"],["sufi"],["hubble23"],["hdf"],["momz14"],["sawala"]],
 30:[["quran","Anbiyo, 30"],["bukhari","3191-hadis"],["ibnkasir"],["penz"],["planckC"]],
 31:[["quran","Ra'd, 2; Oli Imron, 2"],["ibnkasir"],["rubinV"],["accel"],["desi"]],
 32:[["quran","Taloq, 12; Yosin, 81"],["ibnkasir"],["mayor"],["nea"],["trap"]],
 33:[["quran","Sho'ro, 29; Baqara, 186"],["ibnkasir"],["fermiQ"],["k218"],["openastro"]]
});
AST.GLOSS.push(
 ["Ekzosayyora","Boshqa yulduz atrofida aylanadigan sayyora. (Astronomiya, 32)"],
 ["Hayot mintaqasi","Yulduzdan suyuq suv turishi mumkin bo'lgan masofa. Hayot bor degani emas. (Astronomiya, 32)"],
 ["Qoldiq nur","Koinot shaffof bo'lgan paytda tarqalgan birinchi nur, hozir mikroto'lqin. (Astronomiya, 30)"],
 ["Qorong'u energiya","Koinot kengayishini tezlashtirayotgan noma'lum sabab. (Astronomiya, 31)"],
 ["Qorong'u modda","Nur sochmaydigan, faqat tortishidan bilinadigan modda. (Astronomiya, 31)"]
);
})();
