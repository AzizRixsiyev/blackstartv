// Kimyo kitobi — IV bo'lim: Metallar va tosh (20–25-darslar)
(function(){
const B1="Boshlanishi", KI="Kimyo", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=KIM.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const L=KIM.LESSONS, E=KIM.EXTRAS;
Object.assign(KIM.NAMES,{
  20:["الْقَوِيُّ الْعَزِيزُ","Al-Qaviy, Al-Aziz","Kuchi tugamaydigan, hech kim yenga olmaydigan"],
  21:["الْغَنِيُّ","Al-G'aniy","Behojat; hamma Unga muhtoj, U hech kimga muhtoj emas"],
  22:["الْمَتِينُ","Al-Matin","Quvvati mustahkam, zaiflik yetmaydigan"],
  23:["الْأَكْرَمُ","Al-Akram","Eng karamli; bilmaganini o'rgatuvchi"],
  24:["الْحَفِيظُ","Al-Hafiz","Saqlovchi va asrovchi, hech narsa Undan yo'qolmaydi"],
  25:["الْكَبِيرُ","Al-Kabir","Haqiqiy ulug'; hamma narsa Uning oldida kichik"]
});
[20,21,22,23,24,25].forEach(n=>{ KIM.SECTIONS[3].l.find(x=>x[0]===n)[2]=KIM.NAMES[n][1]; });

// ================= 20-dars =================
L[20]={ title:"Temir", parts:[
 {lbl:B1, h:"Osmondan tushgan xanjar", html:`
  <p>Misr fir'avni Tutanxamon qabridan ikki xanjar topilgan. Biri oltindan, ikkinchisi temirdan. Kishilarni hayratga solgani ikkinchisi bo'ldi: u uch ming yildan ortiq vaqt o'tsa ham deyarli zanglamagan. Eng qizig'i, u davrda misrliklar rudadan temir eritishni hali yo'lga qo'ymagan edi.</p>
  <p>2016-yilda olimlar xanjarni rentgen nuri bilan tekshirib, unda ko'p nikel va kobalt topishdi. Bunday tarkib meteoritlarga xos. Usta uni <b>osmondan tushgan toshdan</b> yasagan ekan. Qadimgi misrliklar temirni «osmon metalli» deb atagani bejiz emas.</p>`},
 {lbl:KI, h:"Toshdan kislorodni tortib olish", html:`
  <p>Yerdagi temir deyarli hech qachon toza uchramaydi. U kislorod bilan bog'lanib, qizg'ish tosh — <b>ruda</b> bo'lib yotadi. 13-darsdagi zang esingizdami? Ruda — tabiatning zangi. Demak, temir olish uchun zanglashni <b>orqaga qaytarish</b> kerak.</p>
  <p>Kislorodni temirdan kuchliroq tortadigan narsa kerak: <b>uglerod</b>. Domna pechida koks (tozalangan ko'mir) yonib, is gazi hosil qiladi, u esa toshdagi kislorodni olib ketadi:</p>
  <div class="formula">Fe₂O₃ + 3CO → 2Fe + 3CO₂</div>
  <p>Ohaktosh keraksiz qumni bog'lab, shlakka aylantiradi. Pech tubidan 1500 daraja atrofidagi suyuq cho'yan oqib chiqadi. Tajribada domnani o'zingiz boshqaring: ko'mir, havo va ohaktosh muvozanatini toping.</p>`},
 {lbl:KI, h:"Bir chimdim uglerod", html:`
  <p>Pechdan chiqqan cho'yanda uglerod ko'p, 4 foiz atrofida: qattiq, lekin zarba bersangiz sinadi. Uglerod ortiqchasi kuydirilsa, <b>po'lat</b> bo'ladi: ko'pincha 1 foizdan ham kam. U ham egiladi, ham chidaydi. Yumshoq mixdan ustaragacha, prujinadan ko'prikkacha farq — uglerodning shu mitti ulushi va sovitish usulida.</p>
  <p>Temirchi qizigan pichoqni suvga botirganda atomlar tartibli joylashishga ulgurmay, taranglashib qotadi: pichoq juda qattiq bo'ladi. Buni <b>toblash</b> deyiladi. Dunyoda har yili ikki milliard tonnaga yaqin po'lat eritiladi va u eng ko'p qayta ishlanadigan materiallardan: magnit uni chiqindidan o'zi ajratib beradi.</p>
  <p>Tanangizda ham 4 gramm atrofida temir bor, bitta mixcha. Shu mix bo'lmasa, qon kislorod tashiy olmaydi. Choyni ovqatdan darhol keyin ichmang: undagi moddalar temir so'rilishini kamaytiradi. Go'sht va limonli ko'kat esa yordam beradi.</p>`},
 {lbl:CH, h:"«Hadid» surasi", html:`
  <p>Qur'onda bir sura metall nomi bilan ataladi: Hadid, ya'ni Temir. Unda shunday oyat bor:</p>
  ${AR("وَأَنزَلْنَا الْحَدِيدَ فِيهِ بَأْسٌ شَدِيدٌ وَمَنَافِعُ لِلنَّاسِ")}
  <p><b>Ma'nosi:</b> Temirni ham tushirdik, unda qattiq quvvat va odamlar uchun manfaatlar bor. <span class="src">— Hadid, 25</span></p>
  <p>Mufassirlarning ko'pi «tushirdik» so'zini «yaratdik, ne'mat qilib berdik» deb tushuntirgan. Bugungi astronomiya esa temir atomlari Yerda paydo bo'lmaganini aytadi: ular ulkan yulduzlar ichida va portlashlarida hosil bo'lib, keyin Yer tarkibiga kirgan. Ikkovini yonma-yon qo'yib hayratlanish mumkin. Ammo oyatni ilmiy nazariyaning «isboti»ga aylantirmaymiz: nazariya o'zgaradi, oyat o'zgarmaydi.</p>
  <p>Oyatning o'zi ko'proq boshqa narsaga chaqiradi. Undan oldin kitob va <b>adolat tarozisi</b> eslatilgan. Ya'ni kuch qo'lga tushganda, uni nima boshqaradi? Bitta temirdan pichoq ham, jarroh tig'i ham, omoch ham chiqadi.</p>`},
 {lbl:D, h:"Yerning temir yuragi", deep:true, html:`
  <p>Yer massasining uchdan bir qismiga yaqini temir. Uning ko'pi markazda: tashqi yadro suyuq, ichkisi bosim tufayli qattiq. Suyuq temirning aylanib oqishi <b>magnit maydon</b> hosil qiladi. U Quyoshdan keladigan zarralar oqimini burib, atmosferani himoya qiladi. Kompasning ishlashi ham shundan.</p>
  <p>Temir — yulduzning so'nggi bekati. Yengil atomlar qo'shilganda energiya chiqadi, lekin temirga kelganda bu foyda tugaydi. Ulkan yulduz markazida temir to'plangach, u o'z og'irligini ko'tarolmay qulaydi va portlaydi.</p>
  <p>Damashq qilichlari naqshi bilan mashhur edi. 2006-yilda nemis olimlari XVII asrga oid shunday qilichdan uglerod nanonaychalarini topganini e'lon qildi. Ustalar bu so'zni bilmagan, lekin ruda tanlash va bolg'alash tartibini avloddan avlodga saqlab kelgan.</p>`},
 {lbl:X, h:"Kuch kimniki", html:`
  <p>Osmon toshidan yasalgan xanjardan domnagacha, domnadan qonimizdagi mixchagacha yetib keldik. Temirda kuch bor, lekin u olov oldida suvdek oqadi, nam oldida changga aylanadi.</p>
  <p>Temir haqidagi oyat ham shu bilan tugaydi: kuch o'zi kimga tegishli ekanini eslatib:</p>
  ${NM(20)}
  ${AR("إِنَّ اللَّهَ قَوِيٌّ عَزِيزٌ")}
  <p><b>Ma'nosi:</b> Albatta, Alloh Qaviy va Azizdir. <span class="src">— Hadid, 25</span></p>
  <p>Bugun qo'lingizdagi temir buyumga bir nazar soling: kalit, qoshiq, kran. U bir paytlar qizil tosh edi, undan oldin esa — yulduz.</p>`}
 ],
 quiz:[
  {q:"Tutanxamon xanjarining temiri qayerdan bo'lgan?", o:["Domnadan","Meteoritdan","Dengizdan","Vulqondan"], a:1},
  {q:"Domnada temir rudasidan kislorodni nima olib ketadi?", o:["Suv","Is gazi (CO)","Azot","Qum"], a:1},
  {q:"Po'lat cho'yandan nimasi bilan farq qiladi?", o:["Rangi","Uglerodi kamroq","Og'irligi","Unda oltin bor"], a:1},
  {q:"Yerning magnit maydoni qayerda hosil bo'ladi?", o:["Qutbdagi muzda","Suyuq temirli tashqi yadroda","Atmosferada","Okeanda"], a:1},
  {q:"«Unda qattiq quvvat va odamlar uchun manfaatlar bor» — nima haqida?", o:["Temir","Olov","Suv","Oltin"], a:0}],
 think:"Sizga berilgan «temir» — kuch, pul, mansab yoki bilim nima? Uni qaysi tarozi boshqaryapti?"
};
E[20]={ sim:{after:1,id:'kFurnace'}, share:{quote:"Bitta temirdan pichoq ham, jarroh tig'i ham chiqadi. Kuchni tarozi boshqarsin.", ar:"وَأَنزَلْنَا الْحَدِيدَ فِيهِ بَأْسٌ شَدِيدٌ وَمَنَافِعُ لِلنَّاسِ", mean:"«Temirni ham tushirdik, unda qattiq quvvat va odamlar uchun manfaatlar bor» — Hadid, 25"} };

// ================= 21-dars =================
L[21]={ title:"Oltin va kumush", parts:[
 {lbl:B1, h:"Shishadagi ikki medal", html:`
  <p>1940-yil aprel, Kopengagen. Nemis askarlari shaharga kiryapti. Fizika institutida esa ikki nemis olimining oltin Nobel medali yashirib qo'yilgan. Ismlari o'yib yozilgan: topilsa, egalariga o'lim xavfi bor. Kimyogar Dyord de Xeveshi ularni ko'mmoqchi bo'ldi, lekin yerni qazib topishlari mumkin edi.</p>
  <p>U boshqa yo'l tanladi: medallarni kislotaga solib, <b>eritib yubordi</b>. Askarlar binoni tintuv qildi, javondagi sarg'ish suyuqlikli idishga esa qaramadi ham. Urushdan keyin Xeveshi qaytib keldi. Idish joyida edi. U oltinni suyuqlikdan ajratib oldi va 1952-yilda medallar qayta quyilib, egalariga topshirildi. Birorta atom yo'qolmagan edi (7-darsni eslang).</p>`},
 {lbl:KI, h:"Hech kim bilan bog'lanmaydigan", html:`
  <p>Temir kislorod bilan, mis nam havo bilan, kumush oltingugurt bilan birikadi. Oltin esa deyarli hech narsa bilan birikmaydi. U elektronlarini mahkam ushlaydi. Shuning uchun fir'avn niqobi uch ming yildan keyin ham kechagidek yaltiraydi. Oltinni bitta kislota ham yemirmaydi. Faqat ikkisi birga: xlorid va nitrat kislota aralashmasi eritadi. Alkimyogarlar uni «<b>podsho arog'i</b>» deb atagan.</p>
  <p>Kumush qorayishi — zang emas, u havodagi oltingugurt bilan birikib, yupqa qora parda hosil qiladi. Uni ishqalamasdan tozalash mumkin: idish tubiga alyuminiy folga soling, ustiga kumushni, ikki qoshiq choy sodasi va qaynoq suv quying. Oltingugurt kumushdan alyuminiyga ko'chadi, kumush esa o'z joyida qoladi. (Tosh qadalgan yoki ataylab qoraytirilgan buyumga qilmang.)</p>
  <p>Oltin juda og'ir: bir kub santimetri 19,3 gramm, temirdan ikki yarim baravar ortiq. Qalbakisini aynan shu fosh qiladi. Tajribada zargar bo'ling.</p>`},
 {lbl:KI, h:"Proba nima degani?", html:`
  <p>Toza oltin yumshoq, tishlasangiz iz qoladi. Shuning uchun taqinchoqqa mis va kumush qo'shiladi. <b>Proba</b> mingdan necha qismi oltin ekanini bildiradi: 585 — 58,5 foiz, 750 — 75 foiz, 999 — deyarli sof. Karat esa 24 qismga bo'ladi: 14 karat ≈ 585, 18 karat = 750.</p>
  <p>Kumush barcha metallar ichida elektr va issiqlikni eng yaxshi o'tkazadi, undan keyin mis, keyin oltin. Lekin telefoningizdagi kontaktlar oltindan, chunki u qoraymaydi va yillar o'tsa ham ulanishni buzmaydi. Bir tonna eski telefonda bir tonna oltin rudasidagidan o'nlab marta ko'p oltin bor.</p>
  <p>Qizilqumdagi Muruntov koni dunyodagi eng yirik ochiq oltin konlaridan. U yerda bir tonna toshdan atigi bir necha gramm oltin chiqadi.</p>
  <p class="note">Xavfsizlik: oltinni uyda kislota yoki simob bilan ajratish juda xavfli. Simob bug'i hidsiz, miya va buyrakni zaharlaydi. Eski plata va uzuk eritishni internetdagi video bilan sinamang.</p>`},
 {lbl:CH, h:"Yig'ish uchunmi, yurishi uchunmi", html:`
  <p>Oltinni yeb bo'lmaydi, u kasalni ham deyarli davolamaydi, omoch ham bo'lmaydi. Uning qadri — kamyobligi, o'zgarmasligi va odamlarning kelishuvi. Shu fazilati uni ming yillar davomida <b>o'lchov</b> qildi: mehnatni, bug'doyni, uyni o'lchaydigan tarozi. O'lchov esa qulflab qo'yish uchun emas, aylanish uchun.</p>
  ${AR("وَالَّذِينَ يَكْنِزُونَ الذَّهَبَ وَالْفِضَّةَ وَلَا يُنفِقُونَهَا فِي سَبِيلِ اللَّهِ فَبَشِّرْهُم بِعَذَابٍ أَلِيمٍ")}
  <p><b>Ma'nosi:</b> Oltin va kumushni to'plab, uni Alloh yo'lida sarflamaydiganlarga alamli azob «xushxabari»ni ber. <span class="src">— Tavba, 34</span></p>
  <p>Ulamolarning ko'pi zakoti berilgan mol bu tahdidga kirmasligini aytgan. Demak, gap oltinga ega bo'lishda emas, haqdorning haqqini ushlab qolishda. Nisob odatda 85 gramm oltin deb hisoblanadi. O'z hisobingizni ishonchli olimdan so'rab aniqlang.</p>
  <p>Kimyogar oltin nega yaltirashini va zanglamasligini aytadi. Qalb nega unga bog'lanib qolishini esa kimyo tushuntirmaydi.</p>`},
 {lbl:D, h:"Oltin qayerdan kelgan?", deep:true, html:`
  <p>2017-yilda olimlar ikki neytron yulduzning to'qnashuvini kuzatib, og'ir elementlar hosil bo'lganining izini topdi. Hisoblarga ko'ra, bitta shunday to'qnashuvda Yerning og'irligidan bir necha marta ko'p oltin paydo bo'lishi mumkin. Barmoqdagi uzukning yoshi Quyoshdan ham katta.</p>
  <p>Insoniyat shu paytgacha 210 ming tonnadan ortiq oltin qazib olgan. Hammasini bitta kubga quysak, tomoni 22 metr chiqadi, xolos. U qayta-qayta eritilgani uchun uzugingizda Rim tangasining atomi ham bo'lishi mumkin.</p>
  <p>Bir gramm oltinni bir kvadrat metrga yoyib yuborsa bo'ladi: qalinligi 0,00005 millimetr. Samarqanddagi Tillakori madrasasi ana shunday zarvaraq bilan bezatilgan. Oltinning sariq rangi esa fizikada nisbiylik nazariyasi bilan tushuntiriladi: og'ir yadro atrofida elektronlar juda tez yurgani uchun u ko'k nurni yutadi.</p>`},
 {lbl:X, h:"Haqiqiy boylik", html:`
  <p>Medal suyuqlikka aylanib ham oltinligicha qoldi. Oltin o'zgarmaydi, ega esa almashadi: uzuk qoladi, barmoq ketadi. Payg'ambarimiz (sollallohu alayhi vasallam) boylikka boshqa ta'rif berganlar:</p>
  ${AR("لَيْسَ الْغِنَى عَنْ كَثْرَةِ الْعَرَضِ، وَلَكِنَّ الْغِنَى غِنَى النَّفْسِ")}
  <p><b>Ma'nosi:</b> Boylik mol-dunyoning ko'pligi bilan emas. Haqiqiy boylik — nafsning to'qligidir. <span class="src">— Buxoriy, 6446</span></p>
  <p>Mutlaq behojatlik esa faqat bitta Zotga xos:</p>
  ${NM(21)}
  ${AR("يَا أَيُّهَا النَّاسُ أَنتُمُ الْفُقَرَاءُ إِلَى اللَّهِ ۖ وَاللَّهُ هُوَ الْغَنِيُّ الْحَمِيدُ")}
  <p><b>Ma'nosi:</b> Ey odamlar, sizlar Allohga muhtojsiz. Alloh esa behojat va maqtovga loyiqdir. <span class="src">— Fotir, 15</span></p>`}
 ],
 quiz:[
  {q:"De Xeveshi medallarni qanday yashirdi?", o:["Yerga ko'mib","Kislotada eritib","Dengizga tashlab","Bo'yab"], a:1},
  {q:"Oltinni nima eritadi?", o:["Suv","Sirka","Xlorid va nitrat kislota aralashmasi","Yog'"], a:2},
  {q:"585 proba nimani bildiradi?", o:["585 gramm","58,5 foiz oltin","585 daraja","585 yil"], a:1},
  {q:"Kumush nega qorayadi?", o:["Zanglaydi","Oltingugurt bilan birikadi","Suv shimadi","Eriydi"], a:1},
  {q:"Hadisga ko'ra haqiqiy boylik nima?", o:["Oltin ko'pligi","Nafsning to'qligi","Yer","Mansab"], a:1}],
 think:"Hozir sizda bor, lekin ishlamay yotgan qaysi ne'matni «aylanmaga» qo'ysangiz bo'ladi?"
};
E[21]={ sim:{after:1,id:'kGold'}, share:{quote:"Uzuk qoladi, barmoq ketadi. Boylik — nafsning to'qligi.", ar:"وَاللَّهُ هُوَ الْغَنِيُّ الْحَمِيدُ", mean:"«Alloh esa behojat va maqtovga loyiqdir» — Fotir, 15"} };

// ================= 22-dars =================
L[22]={ title:"Qotishmalar", parts:[
 {lbl:B1, h:"Ikki yumshoqdan bitta qattiq", html:`
  <p>Mis yumshoq: sim qilib bukasiz. Qalay undan ham yumshoq: uni tirnoq ham chizadi. Endi ikkovini birga eritib quying: to'qqiz qism mis, bir qism qalay. Sovigach, chiqqan metall ikkisidan ham <b>qattiqroq</b> bo'ladi. Bu — bronza. Undan bolta, qo'ng'iroq, haykal yasalgan va odamzod tarixining butun bir davri uning nomi bilan ataladi.</p>
  <p>Mantiqan o'rtacha narsa chiqishi kerak edi. Ikki yumshoqdan qattiqlik qayerdan paydo bo'ldi?</p>`},
 {lbl:KI, h:"Sirg'anmaydigan qavatlar", html:`
  <p>Toza metallda atomlar bozor rastasidagi olmalardek bir xil o'lchamda, tekis qavat-qavat terilgan. Itarsangiz, bir qavat ikkinchisi ustidan <b>sirg'anadi</b>, metall sinmay egiladi. Endi o'rtaga kattaroq olmalar qo'shib qo'ying. Qavatlar notekis bo'lib qoladi, sirg'anish qiyinlashadi. Metall qattiqlashadi.</p>
  <p>Bir necha metall (yoki metall va uglerod) birga eritilib hosil qilingan material <b>qotishma</b> deyiladi. Uni o'zingiz sinab ko'ring: begona atomlar sonini oshirib, itaring. Lekin haddan oshirsangiz, boshqa muammo chiqadi.</p>`},
 {lbl:KI, h:"Atrofingizdagi qotishmalar", html:`
  <ul><li><b>Zanglamas po'lat:</b> temirga kamida 10,5 foiz xrom. Xrom ko'rinmas yupqa parda hosil qiladi, chizilsa, o'zini o'zi tiklaydi.</li>
  <li><b>Jez (latun):</b> mis va rux. Samovar, kran, karnay.</li>
  <li><b>Dyuralyumin:</b> alyuminiyga ozgina mis va magniy. Yengil, lekin po'latga yaqin: samolyot shundan uchgan.</li>
  <li><b>Kavshar (pripoy):</b> qalay aralashmasi past haroratda eriydi, shuning uchun elektron platani kuydirmay ulaydi. Bugungi kavsharlar qo'rg'oshinsiz.</li>
  <li><b>Nitinol:</b> nikel va titan. Bukib qo'ysangiz, isiganda eski shaklini «eslab» qaytadi. Yurak tomiriga qo'yiladigan ba'zi stentlar shundan.</li></ul>
  <p>Qo'rg'oshinli eski idish, sirlangan arzon sopol va noma'lum qotishmadan yasalgan qozonda nordon taom saqlamang: kislota metallni ovqatga chiqaradi. Qo'rg'oshin bolalar miyasi uchun ayniqsa zararli.</p>`},
 {lbl:CH, h:"Zulqarnayn devori", html:`
  <p>Qur'onda bir hukmdor zaif qavmni bosqinchilardan himoya qilish uchun devor quradi. U odamlardan haq olmaydi, faqat birga ishlashni so'raydi va shunday deydi:</p>
  ${AR("آتُونِي زُبَرَ الْحَدِيدِ ۖ حَتَّىٰ إِذَا سَاوَىٰ بَيْنَ الصَّدَفَيْنِ قَالَ انفُخُوا ۖ حَتَّىٰ إِذَا جَعَلَهُ نَارًا قَالَ آتُونِي أُفْرِغْ عَلَيْهِ قِطْرًا")}
  <p><b>Ma'nosi:</b> «Menga temir parchalarini keltiring». Ikki tog' orasini to'ldirib tekislagach: «Dam bering», dedi. Uni olovdek qizdirgach: «Menga keltiring, ustidan eritilgan mis quyaman», dedi. <span class="src">— Kahf, 96</span></p>
  <p>Mufassirlarning ko'pi «qitr»ni eritilgan mis deb izohlagan. Temir skelet, mis esa oraliqni to'ldirib bog'lovchi. Bugungi muhandis ham ikki materialni shunday birlashtiradi.</p>
  <p>Lekin qissaning eng qattiq joyi — oxiri. Ish bitgach, Zulqarnayn «bu mening kuchim» demadi, «bu Robbimdan bir rahmatdir» dedi (Kahf, 98). Temir bilan mis qo'shilsa, devor bo'ladi. Kuch bilan kamtarlik qo'shilsa, adolat bo'ladi.</p>`},
 {lbl:D, h:"Qotishma sirlari", deep:true, html:`
  <p>Dyuralyumin tasodifan topilgan. 1906-yilda Alfred Vilm namunani dushanba emas, bir necha kundan keyin o'lchadi va u o'z-o'zidan qattiqlashganini ko'rdi. Xona haroratida mis atomlari sekin yig'ilib, qavatlarni «qulflab» qo'ygan ekan.</p>
  <p>Qotishmaning erish harorati tarkibidagi ikkala metalldan ham past bo'lishi mumkin. Qalay 232, qo'rg'oshin 327 darajada eriydi, ularning ma'lum nisbatdagi aralashmasi esa 183 da. Bunday nisbat <b>evtektika</b> deyiladi. Qishda yo'lga tuz sepganda muz erishi ham shu oilaga yaqin hodisa.</p>
  <p>Metallar temperatura o'zgarganda har xil kengayadi. Ikki xil metall tasmasi yopishtirilsa, isiganda bukiladi. Dazmol va choynakni vaqtida o'chiradigan kichkina «aqlli» plastinka shu.</p>`},
 {lbl:X, h:"Birlikdagi quvvat", html:`
  <p>Ikki yumshoqdan qattiqlik chiqdi, chunki ular bir-birining bo'sh joyini to'ldirdi. Har xil bo'lish zaiflik emas, balki shu kuchning sababi ekan. Payg'ambarimiz (sollallohu alayhi vasallam) barmoqlarini bir-biriga kirgizib ko'rsatib, shunday deganlar:</p>
  ${AR("الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ يَشُدُّ بَعْضُهُ بَعْضًا")}
  <p><b>Ma'nosi:</b> Mo'min mo'min uchun bir-birini mustahkamlab turadigan bino kabidir. <span class="src">— Buxoriy, 2446</span></p>
  <p>Har bir qotishma bir kun charchaydi va yoriladi. Quvvatiga charchoq yetmaydigan Zotning ismi:</p>
  ${NM(22)}
  ${AR("إِنَّ اللَّهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ")}
  <p><b>Ma'nosi:</b> Albatta, Alloh rizq beruvchi, quvvat egasi, mustahkam Zotdir. <span class="src">— Zoriyot, 58</span></p>`}
 ],
 quiz:[
  {q:"Bronza qaysi metallardan?", o:["Temir va uglerod","Mis va qalay","Oltin va kumush","Rux va temir"], a:1},
  {q:"Qotishma nega toza metalldan qattiqroq?", o:["Og'irroq bo'lgani uchun","Har xil atomlar qavatlar sirg'anishini qiyinlashtiradi","Sovuq bo'lgani uchun","Rangi boshqa"], a:1},
  {q:"Zanglamas po'latni nima himoya qiladi?", o:["Bo'yoq","Xromning ko'rinmas pardasi","Yog'","Magnit"], a:1},
  {q:"Zulqarnayn devoriga qizigan temir ustidan nima quyildi?", o:["Suv","Eritilgan mis","Qum","Oltin"], a:1},
  {q:"Zulqarnayn ish bitgach nima dedi?", o:["«Bu mening kuchim»","«Bu Robbimdan bir rahmatdir»","«Haqimni bering»","Hech narsa"], a:1}],
 think:"Ish yoki oilangizda sizdan farq qiladigan kim bor? Uning farqi sizning qaysi bo'sh joyingizni to'ldiradi?"
};
E[22]={ sim:{after:1,id:'kAlloy'}, share:{quote:"Ikki yumshoq metall birlashsa, qattiq bronza bo'ladi. Farq — kuch.", ar:"إِنَّ اللَّهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ", mean:"«Alloh rizq beruvchi, quvvat egasi, mustahkam Zotdir» — Zoriyot, 58"} };

// ================= 23-dars =================
L[23]={ title:"Qumdan chipgacha: kremniy", parts:[
 {lbl:B1, h:"Siyohdon o'rniga", html:`
  <p>1916-yil, Berlin. Kimyogar Yan Choxralskiy tajriba natijalarini yozib o'tiribdi, yonida eritilgan qalay solingan idish. O'yga berilib, ruchkani siyohdonga emas, <b>erigan metallga</b> botirib yuboradi. Shoshib tortib olsa, pero uchida ingichka metall ip osilib qolibdi. U bitta butun kristall ekan.</p>
  <p>Boshqa odam «eh, parishonxotirman» deb tashlab yuborardi. U esa nega shunday bo'lganini tekshirdi. Bugun dunyodagi chiplarning deyarli hammasi shu usul bilan tortib olingan kristalldan yasaladi. Qo'lingizdagi telefon — bir parishonxotirlikning mevasi.</p>`},
 {lbl:KI, h:"Qumni tozalash", html:`
  <p>Oyoq ostidagi qum asosan <b>kremniy dioksidi</b>, SiO₂. Kremniy yer po'stlog'ida kisloroddan keyin ikkinchi o'rinda turadi. Xuddi temir kabi, uning kislorodini ham uglerod tortib oladi. Keyin u gazga aylantirilib, haydaladi va yana kristall holiga qaytariladi. Natija: milliard atomdan ko'pi bilan bittasi begona. Bu — odamzod yasagan eng toza narsalardan.</p>
  <p>Shuncha tozalab, keyin nima qilishadi? <b>Ataylab ifloslantirishadi</b>, lekin hisoblab. Kremniy to'rtta elektron bilan bog'lanadi. Bitta fosfor (5 elektron) qo'shilsa, bitta elektron ortib, erkin yuradi: <b>n-tur</b>. Bor (3 elektron) qo'shilsa, bitta bo'sh joy — «teshik» qoladi: <b>p-tur</b>. Ikkalasini yonma-yon qo'yilsa, tok faqat <b>bir tomonga</b> o'tadi. Bu — diod. Batareyani aylantirib sinab ko'ring.</p>`},
 {lbl:KI, h:"Mitti kalitlar shahri", html:`
  <p>Ikkita emas, uch qatlam qo'yilsa, <b>tranzistor</b> chiqadi: kichik signal katta tokni ochib-yopadigan kalit. Ochiq — 1, yopiq — 0. Birinchisi 1947-yilda yasalgan va kaftdek edi. Bugun tirnoqdek chipda o'n milliardlab kalit bor va har biri soniyada milliardlab marta ochilib-yopilishi mumkin.</p>
  <p>Ularni qo'l bilan yasab bo'lmaydi. Plastinkaga nurga sezgir qatlam surtiladi va naqsh <b>yorug'lik bilan</b> bosiladi, keyin kislota va gaz ortiqchasini yemiradi. Bu qatlam-qatlam o'nlab marta takrorlanadi. Bitta chang zarrasi butun bir chipni ishdan chiqarishi mumkin, shuning uchun zavod jarrohlik xonasidan ham toza.</p>
  <p>Quyosh paneli ham shu p va n qatlamlardan: nur elektronni qo'zg'atadi, chegara esa uni bir tomonga haydaydi. Shisha ham, sopol ham, soatdagi kvars ham — kremniy oilasidan.</p>`},
 {lbl:CH, h:"Kim kimga o'rgatdi?", html:`
  <p>Qum bilimni o'zi bilmaydi. Chip ham bilmaydi: u faqat 0 va 1 ni almashtiradi. Unga tartibni odam bergan. Bu tartibning nomi — <b>algoritm</b> — vatandoshimiz Muhammad ibn Muso al-Xorazmiyning ismidan olingan. Odamga esa o'ylashni kim o'rgatdi?</p>
  <p>Farishtalar bu savolning javobini bir jumlada aytgan:</p>
  ${AR("قَالُوا سُبْحَانَكَ لَا عِلْمَ لَنَا إِلَّا مَا عَلَّمْتَنَا ۖ إِنَّكَ أَنتَ الْعَلِيمُ الْحَكِيمُ")}
  <p><b>Ma'nosi:</b> Ular: «Seni poklaymiz! Bizda Sen o'rgatgandan boshqa ilm yo'q. Albatta, Sen Alim va Hakimsan», dedilar. <span class="src">— Baqara, 32</span></p>
  <p>Kremniyning to'rt elektronli bo'lishi, unga bitta begona atom qo'shilganda aynan foydali xossa berishi — buni odam ixtiro qilgan emas, <b>topgan</b>. Ixtirochi qo'lga kiritgan har bir narsa oldindan imkon sifatida joylab qo'yilgan edi.</p>`},
 {lbl:D, h:"Raqamlarda", deep:true, html:`
  <p>Choxralskiy usulida 1414 daraja issiq suyuq kremniyga «urug'» kristall tekkiziladi va aylantirib, soatiga bir necha santimetr tezlikda yuqoriga tortiladi. Ikki metrli, yuz kilogrammdan og'ir silindr chiqadi va u boshidan oxirigacha bitta kristall. Novvotga o'xshamayaptimi? (14-dars)</p>
  <p>«3 nanometrli chip» degani aslida savdo nomi: undagi hech bir qism aynan 3 nm emas, lekin eng mayda qismlari haqiqatan ham o'nlab atom qalinligida. Kremniy atomlari orasidagi masofa 0,235 nm.</p>
  <p>Bitta chip zavodi kuniga o'n minglab tonna o'ta toza suv ishlatadi. Kremniy chang holida esa zararli: tosh kesuvchi va qum purkovchilarda <b>silikoz</b> degan davosiz o'pka kasalligini keltirib chiqaradi. Tosh, kafel yoki beton kesganda respirator taqing va suv sepib ishlang.</p>`},
 {lbl:X, h:"Qalam bilan o'rgatgan", html:`
  <p>Siyohdon o'rniga metallga botirilgan ruchkadan boshladik. Bejiz emas: ilk nozil bo'lgan oyatlarda ham <b>qalam</b> bor. Bugun qalamimiz kremniydan, siyohimiz elektrondan. Lekin o'rgatuvchi o'sha:</p>
  ${NM(23)}
  ${AR("اقْرَأْ وَرَبُّكَ الْأَكْرَمُ ۝ الَّذِي عَلَّمَ بِالْقَلَمِ ۝ عَلَّمَ الْإِنسَانَ مَا لَمْ يَعْلَمْ")}
  <p><b>Ma'nosi:</b> O'qi! Robbing eng karamlidir. U qalam bilan o'rgatdi. Insonga bilmaganini o'rgatdi. <span class="src">— Alaq, 3–5</span></p>
  <p>Shu satrlarni siz qumdan yasalgan qurilmada o'qiyapsiz. Bugun undan foydalangan vaqtingizning qancha qismi «o'qi» amriga xizmat qildi?</p>`}
 ],
 quiz:[
  {q:"Qum asosan nimadan iborat?", o:["Kremniy dioksididan","Temirdan","Tuzdan","Ugleroddan"], a:0},
  {q:"Kremniyga fosfor qo'shilsa nima bo'ladi?", o:["Teshik qoladi","Ortiqcha erkin elektron paydo bo'ladi","Eriydi","Hech narsa"], a:1},
  {q:"Diodning vazifasi nima?", o:["Tokni bir tomonga o'tkazish","Suvni tozalash","Yorug'likni to'sish","Issiqlik saqlash"], a:0},
  {q:"«Algoritm» so'zi kimning ismidan?", o:["Beruniy","Al-Xorazmiy","Ibn Sino","Farg'oniy"], a:1},
  {q:"Beton yoki kafel kesganda nega respirator kerak?", o:["Hidi yomon","Kremniyli chang silikozga olib keladi","Sovuq uchun","Kerak emas"], a:1}],
 think:"Oxirgi xato yoki parishonlikingizdan nimani o'rgansa bo'lar edi? Choxralskiy kabi unga yana bir qarang."
};
E[23]={ sim:{after:1,id:'kDiode'}, share:{quote:"Qum ham, chip ham bilmaydi. O'rgatuvchi boshqa.", ar:"عَلَّمَ الْإِنسَانَ مَا لَمْ يَعْلَمْ", mean:"«Insonga bilmaganini o'rgatdi» — Alaq, 5"} };

// ================= 24-dars =================
L[24]={ title:"Batareya va elektroliz", parts:[
 {lbl:B1, h:"Qurbaqa oyog'i ustidagi bahs", html:`
  <p>XVIII asr oxiri, Italiya. Shifokor Luiji Galvani so'yilgan qurbaqaning oyog'iga ikki xil metall tekkizsa, oyoq <b>siltanib ketdi</b>. «Hayvonning ichida elektr bor!» dedi u. Fizik Alessandro Volta ishonmadi: «Gap qurbaqada emas, <b>ikki xil metallda</b>».</p>
  <p>Isbotlash uchun u rux va kumush doirachalarni sho'r suvga ho'llangan mato bilan navbatma-navbat taxlab chiqdi. 1800-yilda odamzod birinchi marta to'xtovsiz oqadigan tok oldi. Volta ustunchasi — bugungi batareyalarning bobosi. Aytgancha, Galvani ham butunlay adashmagan edi: asablarimizda haqiqatan elektr signal yuradi.</p>`},
 {lbl:KI, h:"Kim elektronini osonroq beradi?", html:`
  <p>Metallar elektronini har xil osonlikda beradi. Magniy va rux saxiy, mis va kumush esa ziqna. Ikkalasini sho'r yoki nordon suyuqlikka botirib, sim bilan ulasak, elektronlar <b>saxiysidan ziqnasiga</b> sim orqali yuradi. Yo'l-yo'lakay chiroqni yoqadi. Suyuqlikda esa ionlar yurib, zanjirni yopadi:</p>
  <div class="formula">Zn → Zn²⁺ + 2e⁻</div>
  <p>Rux asta-sekin eriydi. U tugasa, batareya ham tugaydi. Demak, batareyada elektr «saqlanmaydi», unda <b>sabrli reaksiya</b> saqlanadi: ulasangiz boshlanadi, uzsangiz to'xtaydi. Ikki metallni tanlab, limondan batareya yasang.</p>`},
 {lbl:KI, h:"Orqaga aylantirish", html:`
  <p>Tokni teskari yuborsak-chi? Ba'zi batareyalarda reaksiya orqaga qaytadi: bu <b>akkumulyator</b>. Telefoningizdagi litiy ionlari zaryadda bir tomonga, ishlaganda ikkinchi tomonga ko'chadi. Buni yaratgan uch olim 2019-yilda Nobel mukofotini oldi, ulardan biri Jon Gudenaf 97 yoshda edi.</p>
  <p>Tok bilan moddani parchalash <b>elektroliz</b> deyiladi. Suvdan tok o'tkazsangiz, u vodorod va kislorodga ajraladi, hajmi aniq ikkiga bir: H₂O formulasi ko'z oldingizda. Shu usul bilan alyuminiy olinadi, qoshiqlar kumushlanadi, osh tuzidan xlor va ishqor chiqariladi. Alyuminiy bir vaqtlar oltindan qimmat edi, elektroliz uni konserva qutisiga aylantirdi.</p>
  <p class="note"><b>Xavfsizlik.</b> Tangasimon batareyani bola yutib yuborsa, u ikki soat ichida qizilo'ngachni kuydirishi mumkin: kutmang, qustirmang, darhol 103 yoki shifoxona. Shishib qolgan telefon akkumulyatorini teshmang va zaryadlamang. Sho'r suvda uy sharoitida elektroliz qilmang: zaharli xlor chiqadi.</p>`},
 {lbl:CH, h:"Qo'rquv va umid", html:`
  <p>Batareya — jilovlangan zaryad farqi. Osmonda esa shu farq jilovsiz to'planadi. Bulutdagi muz zarralari to'qnashib, zaryad ajraladi va bir lahzada 30 ming darajalik yo'l ochiladi: chaqmoq.</p>
  ${AR("هُوَ الَّذِي يُرِيكُمُ الْبَرْقَ خَوْفًا وَطَمَعًا وَيُنشِئُ السَّحَابَ الثِّقَالَ")}
  <p><b>Ma'nosi:</b> U sizlarga qo'rquv va umid qilib chaqmoqni ko'rsatadi va og'ir bulutlarni paydo qiladi. <span class="src">— Ra'd, 12</span></p>
  <p>Ikki so'z, bir hodisa. Qo'rquv — kuydirishi mumkin. Umid — ortidan yomg'ir keladi. Kimyo yana birini qo'shadi: chaqmoq havodagi azotni bog'lab, yomg'ir bilan tuproqqa o'g'it qilib tushiradi. Mo'minning yuragi ham shu ikki qutb orasida yuradi: qo'rquv va umid. Bittasi uzilsa, zanjir uziladi.</p>
  <p>Batareyada ham xuddi shunday: bitta qutb bilan hech qachon tok oqmaydi.</p>`},
 {lbl:D, h:"Volt, sig'im va umr", deep:true, html:`
  <p>Kuchlanish juftlikka bog'liq: rux va mis 1,1 V, magniy va kumush 3 V ga yaqin (ideal sharoitda). Litiy eng yengil va eng saxiy metall, shuning uchun bitta elementi 3,7 V beradi. Yozuvdagi mAh esa sig'im: 5000 mAh — 5 amperni bir soat yoki 0,5 amperni o'n soat berish.</p>
  <p>Litiyli akkumulyator umrini uzaytirish uchun: issiqda qoldirmang, imkon bo'lsa 20–80 foiz oralig'ida ushlang. To'la zaryadda va jaziramada u tezroq qariydi. Qoida oddiy: issiqlik har reaksiyani tezlashtiradi, eskirishni ham (10-dars).</p>
  <p>Zanglash ham mitti batareya: temirning bir joyi elektron beradi, ikkinchi joyi oladi. Shuning uchun kema korpusiga rux bo'laklari mahkamlanadi: rux o'zini <b>qurbon qilib</b> eriydi, temir esa butun qoladi. Elektr ilonbalig'i tanasida minglab mitti elementlar ketma-ket ulangan va u bir necha yuz voltgacha beradi. Volta o'z ustunchasini unga o'xshatgan edi.</p>`},
 {lbl:X, h:"Saqlovchi", html:`
  <p>Batareya kuchni saqlab, kerak paytda beradi. Lekin har kuni ozgina o'zi tugab boradi, u saqlagan narsa ham omonat. Hech narsa yo'qolmaydigan saqlov kimda?</p>
  ${NM(24)}
  <p>Payg'ambarimiz (sollallohu alayhi vasallam) yosh Ibn Abbosni (roziyallohu anhumo) ulovlari ortiga mindirib, unga umrlik nasihat berganlar. U shunday boshlanadi:</p>
  ${AR("احْفَظِ اللَّهَ يَحْفَظْكَ")}
  <p><b>Ma'nosi:</b> Allohni (Uning amrlarini) saqla, U seni saqlaydi. <span class="src">— Termiziy, 2516</span></p>
  <p>Telefonimiz 10 foizga tushsa, bezovta bo'lamiz. Bugun yana bir ko'rsatkichni ham tekshiring: qalbingiz oxirgi marta qachon zaryad olgan edi?</p>`}
 ],
 quiz:[
  {q:"Volta batareya uchun nimalarni ishlatdi?", o:["Ikki xil metall va sho'r mato","Magnit","Qurbaqa","Yog'och"], a:0},
  {q:"Oddiy batareya nega tugaydi?", o:["Elektr uchib ketadi","Reaksiyaga kirishuvchi metall sarflanadi","Soviydi","Og'irlashadi"], a:1},
  {q:"Suv elektrolizida vodorod va kislorod hajmi qanday nisbatda?", o:["1:1","2:1","1:2","3:1"], a:1},
  {q:"Bola tangasimon batareya yutsa nima qilinadi?", o:["Kutiladi","Qustiriladi","Darhol 103 yoki shifoxona","Suv ichiriladi va uxlatiladi"], a:2},
  {q:"Ra'd surasida chaqmoq qaysi ikki so'z bilan tasvirlangan?", o:["Qo'rquv va umid","Olov va suv","Kun va tun","Kuch va zaiflik"], a:0}],
 think:"Sizda hozir qo'rquv ko'pmi yoki umid? Zanjir yopilishi uchun qaysi qutb yetishmayapti?"
};
E[24]={ sim:{after:1,id:'kCell'}, share:{quote:"Bitta qutb bilan tok oqmaydi. Qo'rquv va umid birga bo'lsa, qalb yonadi.", ar:"هُوَ الَّذِي يُرِيكُمُ الْبَرْقَ خَوْفًا وَطَمَعًا", mean:"«U sizlarga qo'rquv va umid qilib chaqmoqni ko'rsatadi» — Ra'd, 12"} };

// ================= 25-dars =================
L[25]={ title:"Loy, gips va sement", parts:[
 {lbl:B1, h:"Yomg'irdan qo'rqmaydigan loy", html:`
  <p>Bola loydan piyola yasab, oftobga qo'ydi. Ertasiga u qattiq bo'lib qoldi. Suv quygan edi, bir ozdan keyin piyola yana loyga aylandi. Kulol esa xuddi shu loyni xumdonga qo'ydi. Endi unga yuz yil suv quysangiz ham, loy bo'lib qaytmaydi. Samarqanddagi koshinlar olti yuz yildan beri yomg'ir ostida.</p>
  <p>Oftob ham quritdi, olov ham quritdi. Nega biri qaytdi, ikkinchisi yo'q?</p>`},
 {lbl:KI, h:"Uch xil qotish", html:`
  <p><b>Loy.</b> Uning zarralari qog'oz varaqlaridek yupqa, orasida suv bo'lsa, sirg'anadi, shuning uchun shakl oladi. Oftob faqat shu oradagi suvni haydaydi: suv qaytsa, loy ham qaytadi. Xumdonda esa 500–600 darajadan oshgach, kristall <b>ichidagi</b> suv ham ajraladi va zarralar bir-biriga payvandlanadi. Bu endi quritish emas, yangi modda.</p>
  <p><b>Gips.</b> Tosh qizdirilsa, suvining bir qismini yo'qotib kukun bo'ladi. Suv qo'shsangiz, uni qaytarib oladi va ignasimon kristallar chirmashib, o'n daqiqada toshga aylanadi. Shuning uchun gips qotayotganda iliydi.</p>
  <p><b>Sement.</b> Ohaktosh va loy 1450 darajada kuydirilib, un qilinadi. Suv qo'shilganda u <b>qurimaydi</b>, balki suv bilan reaksiyaga kirishadi va suv ostida ham qotaveradi. Eng ko'p uchraydigan xato ham shu yerda. Tajribada o'zingiz beton quyib, uni sinab ko'ring.</p>`},
 {lbl:KI, h:"Uy qurayotganlar uchun", html:`
  <p>Ikki oddiy qoida uyni o'n yillarga uzaytiradi. <b>Birinchi: suvni ko'paytirmang.</b> Suyuq beton quyishga oson, lekin ortiqcha suv bug'lanib, o'rnida mayda g'ovaklar qoladi va mustahkamlik ikki baravargacha tushishi mumkin. <b>Ikkinchi: betonni namlab turing.</b> Quyilganidan keyin kamida bir hafta ustini yopib, suv sepib turing. Jaziramada darrov qurib qolgan beton yetilmay qoladi va yoriladi. To'liq kuchining asosiy qismini u 28 kunda oladi.</p>
  <p>Beton siqilishga juda chidamli, cho'zilishga esa zaif. Shuning uchun ichiga po'lat armatura qo'yiladi. Baxtimizga po'lat va beton issiqdan deyarli bir xil kengayadi, bo'lmasa ular bir-birini yorib yuborardi. Betonning ishqoriy muhiti po'latni zangdan ham asraydi.</p>
  <p class="note">Xavfsizlik: ho'l sement kuchli ishqor. Etik yoki qo'lqop ichiga tushib, sezdirmay teri kuydiradi: darhol ko'p suvda yuving. Sement va so'ndirilmagan ohak changidan ko'z va nafasni himoya qiling. Qo'lni yoki oyoqni qalin gipsga solib qotirmang: u kuydirishi mumkin.</p>`},
 {lbl:CH, h:"Sopoldek chaladigan loy", html:`
  <p>Kulol loyni oladi, namlaydi, qo'ng'ir tus olguncha qoldiradi, shakl beradi, quritadi. Quruq loyni chertsangiz, jaranglaydi. Qur'on birinchi insonning yaratilishini shu manzaralar bilan ta'riflaydi:</p>
  ${AR("خَلَقَ الْإِنسَانَ مِن صَلْصَالٍ كَالْفَخَّارِ")}
  <p><b>Ma'nosi:</b> U insonni sopolga o'xshash, jaranglaydigan quruq loydan yaratdi. <span class="src">— Rahmon, 14</span></p>
  <p>Tanamizdagi kalsiy, temir, kaliy, magniy, fosfor — hammasi tuproqda ham bor, biz ularni non va ko'kat orqali olamiz. Bu oyatning kimyoviy «formulasi» emas, uning kayfiyatini his qilish yo'li. Yaratilish qanday bo'lganini kimyo ko'rmagan. U faqat ayta oladiki, tuproq va tana bir xil elementlardan.</p>
  <p>Lekin loydan yasalgan eng go'zal ko'za ham «meni kim yasadi?» deb so'ramaydi. Siz esa so'rayapsiz. Farq tuproqda emas.</p>`},
 {lbl:D, h:"Moviy koshin va Rim betoni", deep:true, html:`
  <p>Registon koshinlarining moviy rangi — kobalt, feruzasi — mis. Sir (glazur) aslida shisha: qum, o'simlik kulidan olingan ishqor va metall oksidi. Rishton kulollari bugun ham maxsus cho'l o'simligini kuydirib, «ishqor» siri tayyorlaydi. Olov hammasini bitta silliq shishaga aylantiradi.</p>
  <p>Rimliklar betoni ikki ming yildan beri dengiz ichida turibdi. 2023-yilda olimlar sababini taklif qildi: unda mayda ohak bo'lakchalari qolgan. Yoriqqa suv kirsa, ohak erib, yana kalsiy karbonat bo'lib cho'kadi va yoriqni <b>o'zi yamaydi</b>.</p>
  <p>Sement ishlab chiqarish dunyodagi karbonat angidrid chiqarilishining 7–8 foizini beradi. Buning ko'pi yoqilg'idan emas, ohaktoshning o'zidan ajraladi: CaCO₃ → CaO + CO₂. Paxsa va g'isht uylar yozda salqin, chunki qalin devor kunduzgi issiqni tungacha «ushlab» turadi.</p>`},
 {lbl:X, h:"Loydan bo'lganini unutmagan", html:`
  <p>Oftob suvni quvadi, olov esa moddani o'zgartiradi. Sement qurimaydi, u suv bilan yashab qotadi. To'rtinchi bo'lim metalldan boshlanib, tuproqda tugadi. Biz ham shu yo'ldan boramiz.</p>
  <p>Payg'ambarimiz (sollallohu alayhi vasallam) shunday deganlar:</p>
  ${AR("إِنَّ اللَّهَ خَلَقَ آدَمَ مِنْ قَبْضَةٍ قَبَضَهَا مِنْ جَمِيعِ الأَرْضِ فَجَاءَ بَنُو آدَمَ عَلَى قَدْرِ الأَرْضِ")}
  <p><b>Ma'nosi:</b> Alloh Odamni butun yer yuzidan olingan bir hovuchdan yaratdi. Shuning uchun Odam bolalari yerga monand (har xil) bo'lib keldi. <span class="src">— Abu Dovud, 4693</span></p>
  <p>Hadis davomida kimdir qizil, oq, qora, kimdir yumshoq, kimdir qattiq fe'lli bo'lgani aytiladi. Hammamiz bir hovuch tuproqdanmiz. Kattalik esa faqat Uniki:</p>
  ${NM(25)}
  ${AR("وَأَنَّ اللَّهَ هُوَ الْعَلِيُّ الْكَبِيرُ")}
  <p><b>Ma'nosi:</b> Albatta, Alloh — oliy va ulug' Zotdir. <span class="src">— Luqmon, 30</span></p>`}
 ],
 quiz:[
  {q:"Xumdonda pishgan loy nega suvda erimaydi?", o:["Juda qurigani uchun","Kristall tuzilishi o'zgarib, yangi modda hosil bo'lgani uchun","Bo'yalgani uchun","Og'ir bo'lgani uchun"], a:1},
  {q:"Sement qanday qotadi?", o:["Qurib","Suv bilan reaksiyaga kirishib","Muzlab","Yonib"], a:1},
  {q:"Betonga ortiqcha suv qo'shilsa nima bo'ladi?", o:["Mustahkamroq bo'ladi","G'ovak qolib, zaiflashadi","Rangi o'zgaradi","Hech narsa"], a:1},
  {q:"Betonga nega armatura qo'yiladi?", o:["Chiroyi uchun","Beton cho'zilishga zaif bo'lgani uchun","Yengil qilish uchun","Isitish uchun"], a:1},
  {q:"«Sopolga o'xshash quruq loydan yaratdi» — qaysi oyat?", o:["Rahmon, 14","Hadid, 25","Kahf, 96","Ra'd, 12"], a:0}],
 think:"Qaysi sinov sizni «oftobda quritdi», qaysi biri esa «olovda pishirib», butunlay o'zgartirdi?"
};
E[25]={ sim:{after:1,id:'kCement'}, share:{quote:"Oftob loyni quritadi, olov esa o'zgartiradi. Sinovlar ham shunday.", ar:"خَلَقَ الْإِنسَانَ مِن صَلْصَالٍ كَالْفَخَّارِ", mean:"«U insonni sopolga o'xshash quruq loydan yaratdi» — Rahmon, 14"} };

Object.assign(KIM.KEY,{
 20:"Temir olish — zanglashni orqaga qaytarish: uglerod rudadagi kislorodni tortib oladi; ozgina uglerod temirni po'latga aylantiradi.",
 21:"Oltin deyarli hech narsa bilan birikmaydi, shuning uchun o'zgarmaydi; proba uning mingdagi ulushi.",
 22:"Har xil o'lchamli atomlar qavatlar sirg'anishiga to'sqinlik qiladi, shuning uchun qotishma toza metalldan qattiqroq.",
 23:"Qumdan olingan toza kremniyga hisoblab begona atom qo'shilsa, tokni boshqaradigan diod va tranzistor chiqadi.",
 24:"Batareyada elektron saxiy metalldan ziqna metallga sim orqali yuradi; tok teskari yuborilsa, reaksiya ham orqaga qaytadi.",
 25:"Pishgan loy yangi modda, sement esa qurib emas, suv bilan reaksiyaga kirishib qotadi."
});
KIM.SECSUM[3]="To'rtinchi bo'limda qo'limizga og'ir narsalar oldik. Temir osmondan boshlangan yo'lini qonimizda davom ettirdi. Oltin o'zgarmasligi bilan bizni sinadi. Ikki yumshoq metall birlashib, qattiq bo'ldi va Zulqarnayn devorini eslatdi. Qum tozalanib, bilim tashuvchiga aylandi. Batareya qo'rquv va umidning ikki qutbini ko'rsatdi. Oxirida loyga qaytdik, o'zimiz kelgan joyga. Quvvat, behojatlik, mustahkamlik, karam, saqlash va ulug'lik: metall va tosh shu ismlarni o'qidi. Keyingi bo'limda hayotning o'z materialiga, uglerodga o'tamiz.";

Object.assign(KIM.PLUS,{
 20:{qiyos:`<p>Domna — ajrashtiruvchi sudya: kislorod temirni mahkam ushlab olgan, uglerod kelib, uni o'ziga ko'proq qiziqtiradi va olib ketadi. Yelimlangan qog'ozni iliq suv bilan ajratish ham shunga o'xshaydi.</p><p><b>Qiyos qayerda tugaydi:</b> sudya tomonlarni eshitadi. Kimyoda esa kim kimni kuchliroq tortishi oldindan qat'iy belgilangan.</p>`,
  masala:[
   {q:"160 g toza Fe₂O₃ da 112 g temir bor. 1 tonna shunday rudadan ko'pi bilan qancha temir olinadi?", a:"112 ÷ 160 = 0,7. 700 kg."},
   {q:"10 kg po'latda 0,8 foiz uglerod bor. Necha gramm?", a:"10 000 × 0,008 = 80 g."},
   {q:"Odam qonida 2,5 g temir bor. Bitta temir atomi 1 ta O₂ tashisa va 56 g temir 1 mol bo'lsa, necha mol O₂ bir vaqtda tashiladi?", a:"2,5 ÷ 56 ≈ 0,045 mol, ya'ni bir litrga yaqin kislorod."}]},
 21:{qiyos:`<p>Oltin — hech qaysi to'daga qo'shilmaydigan odam: atrofida nima bo'lsa ham rangi o'zgarmaydi. Kumush esa yaxshi, lekin ta'sirchan: qo'shnisi oltingugurt bo'lsa, qorayadi.</p><p><b>Qiyos qayerda tugaydi:</b> odam qo'shilmaslikni tanlaydi, oltinda tanlov yo'q. Yakka turish ham har doim fazilat emas: temir bog'langani uchun qonda xizmat qiladi.</p>`,
  masala:[
   {q:"8 g lik uzuk 585 probali. Necha gramm sof oltin bor?", a:"8 × 0,585 = 4,68 g."},
   {q:"Uzukning og'irligi 38,6 g, suvda 2 ml siqib chiqardi. Zichligi qancha va u sof oltinmi?", a:"38,6 ÷ 2 = 19,3 g/ml — sof oltinga mos."},
   {q:"100 g sof oltin bir yil turdi. Zakoti 1/40 qism bo'lsa, necha gramm?", a:"100 ÷ 40 = 2,5 g."}]},
 22:{qiyos:`<p>Futbol jamoasi: o'n bitta hujumchi yutolmaydi. Darvozabon, himoyachi, hujumchi har xil bo'lgani uchun jamoa mustahkam. Palovda ham har masalliq boshqasining kamini to'ldiradi.</p><p><b>Qiyos qayerda tugaydi:</b> jamoa bir-birini tushunib moslashadi. Qotishmada esa nisbat bir foizga adashsa, xossa butunlay o'zgarishi mumkin.</p>`,
  masala:[
   {q:"20 kg bronza uchun 90 foiz mis va 10 foiz qalay kerak. Har biridan qancha?", a:"18 kg mis, 2 kg qalay."},
   {q:"50 kg zanglamas po'latda 18 foiz xrom bor. Necha kg?", a:"50 × 0,18 = 9 kg."},
   {q:"10 g 999 oltindan 750 probali qotishma tayyorlash uchun qancha mis qo'shiladi (999 ≈ sof)?", a:"10 ÷ 0,75 = 13,33 g jami, demak 3,33 g mis."}]},
 23:{qiyos:`<p>To'la avtobus joyidan qimirlamaydi: bu toza kremniy. Bitta ortiqcha yo'lovchi (n-tur) yo'lakda yuradi. Bitta bo'sh o'rindiq (p-tur) bo'lsa, odamlar surilib, bo'sh joy orqaga «yuradi». Diod esa faqat bir tomonga aylanadigan metro turniketi.</p><p><b>Qiyos qayerda tugaydi:</b> avtobusda joylar o'nlab. Kremniyda esa bir necha million atomga bitta begona atom qo'shilsa, yetarli.</p>`,
  masala:[
   {q:"Chipda 20 milliard tranzistor bor. Soniyasiga bittadan sansangiz, necha yil ketadi (1 yil ≈ 31,5 mln soniya)?", a:"20 000 ÷ 31,5 ≈ 635 yil."},
   {q:"28 g kremniyda 6 × 10²³ atom bor. Har 10 mln atomga 1 fosfor qo'shilsa, nechta fosfor atomi kerak?", a:"6 × 10²³ ÷ 10⁷ = 6 × 10¹⁶."},
   {q:"3 ta kalit (ochiq/yopiq) nechta har xil holat beradi? 8 tasi-chi?", a:"2³ = 8; 2⁸ = 256."}]},
 24:{qiyos:`<p>Tepadagi hovuz va pastdagi hovuz: quvurni ochsangiz, suv oqib tegirmonni aylantiradi. Nasos bilan suvni qaytarib chiqarsangiz — zaryadladingiz. Balandlik farqi — kuchlanish, suv miqdori — sig'im.</p><p><b>Qiyos qayerda tugaydi:</b> suv o'sha suvligicha qoladi. Batareyada esa har safar metall ionga, ion metallga aylanadi va asta eskiradi.</p>`,
  masala:[
   {q:"5000 mAh li telefon soatiga 400 mA sarflaydi. Necha soatga yetadi?", a:"5000 ÷ 400 = 12,5 soat."},
   {q:"Limon elementi 0,9 V beradi. 3 V li chiroqqa nechta ketma-ket limon kerak?", a:"3 ÷ 0,9 = 3,3 — demak 4 ta."},
   {q:"Suv elektrolizida 30 ml kislorod yig'ildi. Vodorod qancha?", a:"60 ml."}]},
 25:{qiyos:`<p>Quritilgan loy — bir joyga yig'ilgan odamlar: yomg'ir yog'sa, tarqaladi. Pishgan loy — qarindosh bo'lib ketgan oila: endi ajralmaydi. Xamirni oftobda quritish bilan nonni tandirda yopish farqi ham shu.</p><p><b>Qiyos qayerda tugaydi:</b> oilada bog'ni saqlash uchun har kuni mehnat kerak. Pishgan loydagi bog' o'z-o'zidan turadi, lekin mo'rt.</p>`,
  masala:[
   {q:"50 kg sementga suv-sement nisbati 0,5 bo'lsa, necha litr suv kerak?", a:"50 × 0,5 = 25 litr."},
   {q:"1:2:4 nisbatda (sement, qum, shag'al) 700 kg quruq qorishma uchun har biridan qancha?", a:"7 qism: 100 kg sement, 200 kg qum, 400 kg shag'al."},
   {q:"100 g CaCO₃ kuydirilsa, 56 g ohak qoladi. 1 tonnadan qancha CO₂ chiqadi?", a:"44 foiz, ya'ni 440 kg."}]}
});
Object.assign(BIB,{
  tut:"D. Comelli va boshqalar, «The meteoritic origin of Tutankhamun's iron dagger blade», Meteoritics & Planetary Science, 2016.",
  damask:"M. Reibold va boshqalar, «Carbon nanotubes in an ancient Damascus sabre», Nature, 2006.",
  hevesy:"G. de Hevesy, «Adventures in Radioisotope Research», 1962; Nobel jamg'armasi arxivi.",
  kilonova:"LIGO/Virgo hamkorligi, GW170817 kuzatuvi, 2017.",
  wgc:"World Gold Council, yer ustidagi oltin zaxirasi hisobi.",
  callister:"W. Callister, D. Rethwisch, «Materials Science and Engineering» (Materialshunoslik).",
  czoch:"J. Czochralski, kristall tortish usuli, 1916–1918; P. Tomaszewski, «Jan Czochralski», 2002.",
  sze:"S. M. Sze, «Physics of Semiconductor Devices» (Yarimo'tkazgichlar fizikasi).",
  volta:"A. Volta, elektr ustunchasi haqida maktub, Philosophical Transactions, 1800.",
  libat:"Nobel mukofoti (kimyo), litiy-ion akkumulyator, 2019.",
  buttonb:"National Capital Poison Center, tangasimon batareya yutilganda yordam ko'rsatish tartibi.",
  neville:"A. Neville, «Properties of Concrete» (Beton xossalari).",
  rimbeton:"L. Seymour, A. Masic va boshqalar, «Hot mixing: self-healing in ancient Roman concrete», Science Advances, 2023."
});
KIM.BIBKEYS.push('tut','damask','hevesy','kilonova','wgc','callister','czoch','sze','volta','libat','buttonb','neville','rimbeton');
Object.assign(KIM.SOURCES,{
 20:[["quran","Hadid, 25"],["tut"],["damask"],["callister"]],
 21:[["quran","Tavba, 34; Fotir, 15"],["bukhari","6446-hadis"],["hevesy"],["kilonova"],["wgc"]],
 22:[["quran","Kahf, 96 va 98; Zoriyot, 58"],["bukhari","2446-hadis"],["callister"]],
 23:[["quran","Baqara, 32; Alaq, 3–5"],["czoch"],["sze"]],
 24:[["quran","Ra'd, 12"],["hadisuz","Termiziy 2516"],["volta"],["libat"],["buttonb"]],
 25:[["quran","Rahmon, 14; Luqmon, 30"],["hadisuz","Abu Dovud 4693"],["neville"],["rimbeton"]]
});
KIM.GLOSS.push(
 ["Akkumulyator","Qayta zaryadlanadigan batareya: reaksiyasi orqaga qaytadi. (Kimyo, 24)"],
 ["Diod","Tokni faqat bir tomonga o'tkazadigan qurilma. (Kimyo, 23)"],
 ["Domna","Rudadan cho'yan eritiladigan baland pech. (Kimyo, 20)"],
 ["Elektroliz","Moddani elektr toki yordamida parchalash. (Kimyo, 24)"],
 ["Po'lat","Temir va ozgina uglerod qotishmasi. (Kimyo, 20)"],
 ["Proba","Qotishmaning mingdan necha qismi qimmatbaho metall ekani. (Kimyo, 21)"],
 ["Qotishma","Metallarni (yoki metall va boshqa elementni) birga eritib olingan material. (Kimyo, 22)"],
 ["Ruda","Metall olinadigan tosh. (Kimyo, 20)"],
 ["Toblash","Qizigan po'latni tez sovitib qattiqlashtirish. (Kimyo, 20)"],
 ["Tranzistor","Kichik signal bilan tokni ochib-yopadigan mitti kalit. (Kimyo, 23)"],
 ["Yarimo'tkazgich","Tok o'tkazishini boshqarsa bo'ladigan modda, masalan, kremniy. (Kimyo, 23)"]
);
})();
