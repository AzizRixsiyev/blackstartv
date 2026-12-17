// Biologiya va tibbiyot kitobi — 1-bo'lim (1–5-darslar)
const BIO = {
  id:'bio', title:'Biologiya va tibbiyot', short:'Biologiya', sub:'Hayot, tana va shifo', icon:'🌿', total:50,
  c1:'#1d5a3a', c2:'#0b2a1a', done:'done-bio', pre:'bio-',
  ayah:["وَفِي أَنفُسِكُمْ ۚ أَفَلَا تُبْصِرُونَ","«O'zlaringizda ham (oyatlar bor). Ko'rmaysizlarmi?» — Zoriyot, 21 (ma'nosi)"],
  SECTIONS:[
    {t:"I. Hayot sirri", l:[[1,"Hayot nima?","Al-Hayy"],[2,"Hujayra — hayot g'ishti","Al-Mubdi'"],[3,"DNK — hayot kitobi","Al-Muhsiy"],[4,"Oqsillar — hujayra ishchilari","Al-Vakil"],[5,"Bo'linish va o'sish","Al-Bosit"]]},
    {t:"II. O'simliklar olami", l:[[6,"Fotosintez — nurdan non","Al-Vahhob"],[7,"Urug' va unish","Al-Fattoh"],[8,"Ildiz, poya va barg","Al-Mug'niy"],[9,"Gul, meva va changlatish","Al-Vadud"]]},
    {t:"III. Hayvonlar olami", l:[[10,"Ari va chumoli","Al-Hodiy"],[11,"Yo'l topuvchilar","Ar-Rashid"],[12,"Tuya va moslashish","Al-Muhaymin"],[13,"Muvozanat — ekotizim","Al-Muqsit"]]},
    {t:"IV. Inson tanasi", l:[[14,"Tana — hujayralar shahri","Al-Karim"],[15,"Teri — tirik libos","As-Sattor"],[16,"Suyak — tirik tayanch","Al-Matin"],[17,"Mushak va harakat","Al-Qaviy"],[18,"Yurak","Al-Qayyum"],[19,"Qon va tomirlar","Al-Hamid"],[20,"Nafas","Al-Muhyi"],[21,"Hazm","Al-Muqit"],[22,"Tozalovchilar: jigar va buyrak","Al-Quddus"],[23,"Gormonlar — kimyoviy xabarchilar","Al-Hakim"],[24,"Miya va asab","Al-Muhit"],[25,"Sezgilar","Ash-Shahid"],[26,"Ona qornidagi mo''jiza","Al-Musavvir"],[27,"Uyqu","Al-Mumit"]]},
    {t:"V. Kasallik qanday paydo bo'ladi", l:[[28,"Immunitet — ichki qo'riqchi","Al-Hafiz"],[29,"Mikroblar: do'st va dushman","Al-Adl"],[30,"Yuqumli kasalliklar va vaksina","Al-Mu'min"],[31,"Yallig'lanish va isitma","Al-Latif"],[32,"Og'riq — xabarchi","Ar-Rahim"],[33,"Yurak-qon tomir kasalliklari","Al-Hasib"],[34,"Qandli diabet","Ar-Raqib"],[35,"Saraton","Al-Qohir"],[36,"Allergiya va autoimmun kasalliklar","Al-Hakam"],[37,"Irsiy kasalliklar","As-Sabur"],[38,"Ruhiy salomatlik","As-Salom"],[39,"Qarish","Al-Boqiy"]]},
    {t:"VI. Shifo va tibbiyot", l:[[40,"Ibn Sino va tibbiyot tarixi","Al-Alim"],[41,"Tashxis: tahlillarni o'qish","Al-Xabir"],[42,"Tanaga ichidan qarash: rentgen, UZI, MRT","Al-Basir"],[43,"Dorilar qanday ishlaydi","Ash-Shofiy"],[44,"Antibiotiklar va qarshilik","Al-Muqtadir"],[45,"Jarrohlik va jarohatning bitishi","Al-Jabbor"],[46,"Birinchi yordam","Al-Mujib"],[47,"Ovqatlanish","Ar-Razzoq"],[48,"Harakat va ro'za","Ar-Rauf"],[49,"Haqiqiy davo va xurofot","Al-Haqq"],[50,"Hayot va o'lim","Al-Bois"]]}
  ],
  NAMES:{
    1:["الْحَيُّ","Al-Hayy","Abadiy Tirik: hayoti hech kimdan olinmagan, hech qachon tugamaydi va har bir tirikka hayot beruvchi"],
    2:["الْمُبْدِئُ","Al-Mubdi'","Yo'q narsani ilk bor boshlab yaratuvchi"],
    3:["الْمُحْصِي","Al-Muhsiy","Har bir narsaning sonini va hisobini to'liq biluvchi"],
    4:["الْوَكِيلُ","Al-Vakil","Hamma ishni O'z qo'lida tutib boshqaruvchi, Unga tayanganning ishini bitiruvchi"],
    5:["الْبَاسِطُ","Al-Bosit","Rizqni, hayotni va o'sishni xohlagancha kengaytiruvchi"]
  },
  LESSONS:{}, EXTRAS:{}, PLUS:{}, KEY:{}, SECSUM:[], AUDIO:{}, SOURCES:{}, GLOSS:[], BIBKEYS:[]
};

(function(){
const B1="Boshlanishi", BI="Biologiya", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=BIO.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const FZ=(n,t)=>`<a href="#fizika/dars-${n}">${t}</a>`;
const L=BIO.LESSONS, E=BIO.EXTRAS;

// ================= 1-dars: Hayot nima? =================
L[1]={ title:"Hayot nima?", parts:[
 {lbl:B1, h:"Tosh va urug'", html:`
  <p>Kaftingizga bitta tosh va bitta bug'doy donini oling. Ikkalasi ham qattiq, quruq, qimirlamaydi. Ikkalasini ham bir yil tokchada saqlasangiz, hech biri o'zgarmaydi.</p>
  <p>Endi ikkalasini nam tuproqqa ko'ming. Bir haftadan keyin tosh avvalgidek yotadi. Bug'doy esa yorilib, oppoq ildiz chiqaradi, yuqoriga yashil nish otadi va bir necha oydan keyin o'zi kabi o'nlab don beradi. Ikkisining orasidagi farqni hamma biladi: biri tirik, ikkinchisi emas.</p>
  <p>Lekin «tirik» degani aniq nima? Bu savolga javob berish o'ylagandan ancha qiyin va bizning yangi kitobimiz shu savoldan boshlanadi.</p>`},
 {lbl:BI, h:"Tiriklikning belgilari", html:`
  <p>Biologlar hayotni bitta so'z bilan ta'riflay olmaydi, shuning uchun uni belgilar orqali taniydi. Tirik mavjudot <b>hujayradan</b> tuzilgan. U tashqaridan modda va energiya olib, o'zini qurishga sarflaydi — bu <b>moddalar almashinuvi</b>. U <b>o'sadi</b>, atrofdagi o'zgarishga <b>javob beradi</b>, o'z ichki holatini bir me'yorda ushlab turadi va <b>ko'payadi</b>. Eng muhimi, u o'z tuzilishining «yozuvini» — <b>irsiy ma'lumotni</b> — avlodiga o'tkazadi.</p>
  <p>Bitta belgi yetmaydi. Masalan, olov ham «oziqlanadi», o'sadi va hatto uchqun bilan «ko'payadi». Tuz kristali eritmada o'sadi. Robot-changyutgich to'siqni sezib, burilib ketadi. Lekin ularning birortasi ham hayot emas.</p>
  <p>Quyidagi tajribada turli narsalarni belgilar bo'yicha tekshirib ko'ring.</p>`},
 {lbl:BI, h:"Jonsiz g'ishtlardan tirik bino", html:`
  <p>Tajribada faqat bakteriya va urug' barcha belgilardan o'tdi. Virus esa chegarada qoldi: unda irsiy yozuv bor, lekin u o'zi oziqlanmaydi va faqat begona hujayra ichida ko'paya oladi. Olimlar uni tirik deyish-demaslik haqida hanuz bahslashadi.</p>
  <p>Endi g'alati bir haqiqatga e'tibor bering. Fizika kitobida ${FZ(25,"hamma narsa atomlardan iborat")} ekanini, ${FZ(26,"tanamizning 96 foizi to'rtta elementdan")} — kislorod, uglerod, vodorod va azotdan — tuzilganini ko'rgan edik. Bu atomlarning birortasi ham tirik emas. Uglerod atomi bug'doy donining ichida ham, ko'mirning ichida ham aynan bir xil.</p>
  <p>Demak, tiriklik atomlarning o'zida emas. U ularning qanday tartibda terilgani va qanday ishga solinganida. Bir xil g'ishtlardan omborxona ham, masjid ham qurish mumkin: farq g'ishtda emas, loyihada.</p>`},
 {lbl:CH, h:"Hayotni hech kim yo'qdan yasay olmadi", html:`
  <p>XIX asrgacha ko'p odamlar chirigan go'shtdan qurt, loydan qurbaqa o'z-o'zidan paydo bo'ladi, deb o'ylagan. 1860-yillarda Lui Paster oddiy tajriba bilan buning aksini ko'rsatdi: qaynatilgan sho'rva havodagi changdan to'silsa, unda hech qachon hayot paydo bo'lmaydi. Uning xulosasi bugungacha o'zgarmagan: <b>tirik narsa faqat tirikdan</b> paydo bo'ladi.</p>
  <p>Bugun olimlar hujayraning ichini molekulasigacha biladi. Ular tayyor hujayradagi irsiy yozuvni almashtira oladi, hatto sun'iy yozilgan yozuvni tirik hujayraga joylay oladi. Lekin jonsiz moddalardan hech kim haligacha birorta tirik hujayra yasay olgani yo'q. Yer yuzida hayot ilk bor qanday paydo bo'lgani esa biologiyaning eng katta ochiq savollaridan biri bo'lib qolmoqda.</p>
  <p>Qur'on bu ikki yo'nalishni — tirikdan jonsizning, jonsizdan tirikning chiqishini — bir oyatda Allohning ishi sifatida eslatadi:</p>
  ${AR("يُخْرِجُ الْحَيَّ مِنَ الْمَيِّتِ وَيُخْرِجُ الْمَيِّتَ مِنَ الْحَيِّ وَيُحْيِي الْأَرْضَ بَعْدَ مَوْتِهَا ۚ وَكَذَٰلِكَ تُخْرَجُونَ")}
  <p><b>Ma'nosi (qisqacha):</b> U o'likdan tirikni chiqaradi va tirikdan o'likni chiqaradi, yerni o'likligidan keyin tiriltiradi. Sizlar ham shunday (qabrlardan) chiqarilasizlar. <span class="src">— Rum, 19</span></p>
  <p>Har kuni qilayotgan ishimiz shu oyatning ichida: biz jonsiz non, suv va havoni yeymiz, ichamiz, nafas olamiz va ular tanamizda tirik to'qimaga aylanadi. Bu aylanishni biz boshqarmaymiz, hatto sezmaymiz ham.</p>`},
 {lbl:D, h:"Hayot raqamlarda", deep:true, html:`
  <p>Eng kichik mustaqil tirik mavjudotlar — ba'zi bakteriyalar — millimetrning mingdan bir qismicha keladi. Eng kattasi — Kaliforniyadagi sekvoyya daraxtlari — yuz metrdan baland. Yer yuzida taxminan ikki million tur tasvirlangan, olimlarning hisobicha esa haqiqiy soni bundan bir necha barobar ko'p.</p>
  <p>2016-yilda amerikalik olimlar bakteriyaning irsiy yozuvini ataylab qisqartirib, hayot uchun eng kami qancha «yozuv» kerakligini aniqlashga urindi. Eng sodda yashay oladigan hujayrada ham 473 ta gen qoldi va ularning uchdan biri nima ish qilishi o'sha paytda noma'lum edi. «Eng sodda hayot» ham sodda emas ekan.</p>`},
 {lbl:X, h:"Hayotning Egasi", html:`
  <p>Tosh va urug'dan boshladik. Ikkalasi ham bir xil jonsiz atomlardan tuzilgan, farq esa ularni tartibga solgan va ishga tushirgan «loyiha»da. Bu loyiha bilan keyingi to'rt darsda tanishamiz: hujayra, uning kitobi, ishchilari va o'sishi.</p>
  <p>Hayoti hech kimdan olinmagan va hech qachon tugamaydigan, har bir tirikka hayot beruvchi Zotning ismi:</p>
  ${NM(1)}
  ${AR("وَتَوَكَّلْ عَلَى الْحَيِّ الَّذِي لَا يَمُوتُ")}
  <p><b>Ma'nosi:</b> O'lmaydigan Tirik Zotga tavakkul qil. <span class="src">— Furqon, 58</span></p>
  <p>Bizning hayotimiz — berilgan, vaqtinchalik va har lahzada ta'minlanib turilgan hayot. Uni sinov uchun berilgan omonat sifatida ko'rish Qur'onning yana bir oyatida aytiladi: «U qaysi biringiz amalda go'zalroq ekanini sinash uchun o'lim va hayotni yaratdi» (Mulk, 2 — ma'nosi).</p>
  <p>Bugun bir urug'ni (no'xat yoki loviya) nam paxtaga qo'ying va har kuni unga qarang. Uyg'ongan hayotni o'z ko'zingiz bilan ko'rasiz.</p>`}
 ],
 quiz:[
  {q:"Quyidagilardan qaysi biri tiriklikning belgisi emas?", o:["Hujayradan tuzilganlik","Irsiy ma'lumotni avlodga o'tkazish","Qattiq bo'lish","Moddalar almashinuvi"], a:2},
  {q:"Nega olov tirik hisoblanmaydi, garchi u «oziqlansa» va «o'ssa» ham?", o:["U juda issiq","Unda hujayra ham, irsiy yozuv ham yo'q","U qizil rangda","U tez o'chadi"], a:1},
  {q:"Virus nima uchun tirik va jonsiz orasidagi chegarada turadi?", o:["Juda katta bo'lgani uchun","Irsiy yozuvi bor, lekin faqat begona hujayra ichida ko'payadi","U suvda yashagani uchun","U ko'zga ko'rinmagani uchun"], a:1},
  {q:"«Tirik narsa faqat tirikdan paydo bo'ladi» degan xulosani tajriba bilan isbotlagan olim kim?", o:["Nyuton","Lui Paster","Eynshteyn","Mendeleyev"], a:1},
  {q:"«O'likdan tirikni chiqaradi, tirikdan o'likni chiqaradi» — qaysi oyat?", o:["Rum, 19","Baqara, 255","Mulk, 15","Nahl, 5"], a:0}],
 think:"Tanangizdagi atomlarning birortasi ham tirik emas. Unda «siz» degan tirik mavjudot aslida nimadan iborat? Atomlarmi, ularning tartibimi yoki undan ham boshqa narsami?"
};
E[1]={ sim:{after:1,id:'life'}, share:{quote:"Bir xil jonsiz atomlardan tosh ham, urug' ham tuziladi. Farq g'ishtda emas, loyihada.", ar:"يُخْرِجُ الْحَيَّ مِنَ الْمَيِّتِ", mean:"«U o'likdan tirikni chiqaradi» — Rum, 19"} };

// ================= 2-dars: Hujayra =================
L[2]={ title:"Hujayra — hayot g'ishti", parts:[
 {lbl:B1, h:"Po'kakdagi «xonachalar»", html:`
  <p>1665-yilda ingliz olimi Robert Guk o'zi yasagan mikroskop ostiga yupqa po'kak bo'lagini qo'ydi va hayron qoldi: po'kak asalari uyasi kabi mayda xonachalardan iborat edi. U ularni monaxlar yashaydigan kichik xonalarga o'xshatib, «hujayra» (lotincha <i>cella</i>) deb atadi.</p>
  <p>Guk ko'rgani aslida bo'm-bo'sh, o'lik devorlar edi. Bu devorlar ichida bir paytlar nima borligini bilish uchun insoniyatga yana uch yuz yil kerak bo'ldi. O'tgan darsda hayotning birinchi belgisi «hujayradan tuzilganlik» ekanini ko'rdik. Bugun shu xonachalarning ichiga kiramiz.</p>`},
 {lbl:BI, h:"Har bir tirik narsa hujayradan", html:`
  <p>XIX asrda nemis olimlari Shleyden va Shvann o'simlik va hayvon to'qimalarini o'rganib, bitta umumiy qonunni ta'rifladi: <b>barcha tirik mavjudotlar hujayralardan tuzilgan</b>. Bir necha yildan keyin Virxov unga ikkinchi qismini qo'shdi: <b>har bir hujayra faqat boshqa hujayradan paydo bo'ladi</b>. Bu — o'tgan darsdagi Paster xulosasining hujayra darajasidagi ko'rinishi.</p>
  <p>Bakteriya — bitta hujayradan iborat to'liq tirik mavjudot. Inson tanasida esa o'ttiz yetti trillionga yaqin hujayra bor. Ular har xil: nerv hujayrasi bir metrgacha cho'zilgan ingichka sim, qizil qon hujayrasi o'rtasi botiq kichik disk, mushak hujayrasi qisqara oladigan uzun tola. Ularning ko'pchiligi millimetrning yuzdan bir qismicha keladi: bitta nuqta ustiga o'nlab hujayra sig'adi.</p>
  <p>Lekin qaysi turdagi bo'lmasin, hujayraning ichki tuzilishi bir-biriga juda o'xshash. Quyidagi rasmda hayvon hujayrasining asosiy qismlarini bosib, har biri nima ish qilishini o'qing.</p>`},
 {lbl:BI, h:"Bir tomchidagi shahar", html:`
  <p>Ko'rganingizdek, hujayra — oddiy «xona» emas, butun bir shahar. Uning chegarasi — <b>membrana</b> — kimni kiritib, kimni chiqarishni hal qiladigan darvozabon. Markazda <b>yadro</b> turadi: unda shaharning butun «qonunlar kitobi» saqlanadi. <b>Mitoxondriyalar</b> — elektr stansiyalari: ular ovqatdagi energiyani hujayra ishlatadigan «tanga»ga aylantiradi. <b>Ribosomalar</b> — zavodlar: ular kitobdagi ko'rsatma bo'yicha mahsulot yasaydi. <b>Goldji apparati</b> — pochta: tayyor mahsulotni qadoqlab, manziliga jo'natadi. <b>Lizosomalar</b> esa chiqindini parchalab, qayta ishlaydi.</p>
  <p>Bu shaharda bir soniyada millionlab kimyoviy reaksiya bo'ladi va ularning hammasi o'z vaqtida, o'z joyida. Shu bilan birga, hujayra yolg'iz emas: tanadagi har bir hujayra qo'shnilari bilan doimiy «xat» almashib turadi. Jigardagi hujayra jigar ishini, yurakdagisi yurak ishini qiladi, garchi ikkalasining yadrosida bir xil kitob saqlansa ham.</p>`},
 {lbl:CH, h:"Kim o'qiyapti va kim boshqaryapti?", html:`
  <p>Biologiya har bir qismning vazifasini aniq tasvirlaydi. Ammo savollar qoladi. Hujayrada «boshliq» yo'q: yadro ham, mitoxondriya ham faqat molekulalar to'plami. Ularning birortasi ham butun shaharning maqsadini bilmaydi. Shunga qaramay, shahar maqsadli ishlaydi: o'zini tuzatadi, ehtiyojini topadi, kerak bo'lsa ikkiga bo'linadi.</p>
  <p>Fizika kitobidagi ${FZ(19,"ko'z darsida")} ko'rgan edik: qismlar bir-birisiz ma'nosiz. Hujayrada bu yanada keskin: membranasiz yadro sochilib ketadi, mitoxondriyasiz zavod to'xtaydi, kitobsiz zavod nima yasashni bilmaydi, zavodsiz kitob o'qilmaydi. Hujayra butunligicha mavjud bo'lishi kerak — qismlari bir-birini kutib yashay olmaydi.</p>
  <p>Inson har bir hujayrasida shunday shaharni ko'tarib yuradi va bundan bexabar. Qur'on aynan shu yaqin, lekin ko'rilmaydigan oyatlarga qarashga chaqiradi:</p>
  ${AR("وَفِي الْأَرْضِ آيَاتٌ لِّلْمُوقِنِينَ ﴿٢٠﴾ وَفِي أَنفُسِكُمْ ۚ أَفَلَا تُبْصِرُونَ ﴿٢١﴾")}
  <p><b>Ma'nosi:</b> Yerda ishonch bilan iymon keltiruvchilar uchun oyatlar bor. O'zlaringizda ham. Ko'rmaysizlarmi? <span class="src">— Zoriyot, 20–21</span></p>
  <p>Oyatdagi «tubsirun» — ko'z bilan qarash emas, ko'rib anglash, ibrat olish. Mikroskop ko'zni kuchaytirdi. Anglash esa hamon har birimizning o'zimizga qolgan ish.</p>`},
 {lbl:D, h:"Hujayra o'lchamlari", deep:true, html:`
  <table class="tbl"><tr><th>Narsa</th><th>Taxminiy o'lcham</th></tr>
   <tr><td>Tuxum (tovuq) sarig'i — bitta hujayra</td><td>≈ 3 sm</td></tr>
   <tr><td>Odam tuxum hujayrasi</td><td>≈ 0,1 mm</td></tr>
   <tr><td>Odatdagi tana hujayrasi</td><td>≈ 0,01–0,03 mm</td></tr>
   <tr><td>Qizil qon hujayrasi</td><td>≈ 0,007 mm</td></tr>
   <tr><td>Bakteriya</td><td>≈ 0,001–0,005 mm</td></tr>
   <tr><td>Ribosoma</td><td>≈ 0,00002 mm</td></tr></table>
  <p>Inson tanasidagi hujayralar soni 2013-yilda o'tkazilgan hisob-kitobga ko'ra taxminan 37 trillion. Ularning yarmidan ko'pi qizil qon hujayralari. Agar tanadagi barcha hujayralarni bir qatorga tizsak, Yerni bir necha marta aylanib chiqadi.</p>`},
 {lbl:X, h:"Birinchi boshlovchi", html:`
  <p>Guk ko'rgan bo'sh xonachalardan boshlab, har bir tirik narsaning asosidagi shaharni ko'rdik. Har bir hujayra boshqa hujayradan keladi. Zanjirni orqaga qarab kuzatsangiz, siz ota-onangizning hujayrasidan, ular o'z ota-onasinikidan kelgan. Zanjirning boshi esa birinchi hujayra.</p>
  <p>Ilk bor, namunasiz boshlab yaratuvchi va yaratganini qayta tiklashga ham qodir Zotning ismi:</p>
  ${NM(2)}
  ${AR("إِنَّهُ هُوَ يُبْدِئُ وَيُعِيدُ")}
  <p><b>Ma'nosi:</b> Albatta, U boshlab yaratadi va qaytaradi. <span class="src">— Buruj, 13</span></p>
  <p>Bugun qo'lingizga qarang. Teringiz ostida hozir milliardlab shahar ishlayapti va ularning hech biri sizdan ruxsat so'ramagan. «Ko'rmaysizlarmi?» degan savolni o'zingizga bering.</p>`}
 ],
 quiz:[
  {q:"«Hujayra» so'zini birinchi bo'lib ishlatgan olim kim?", o:["Paster","Robert Guk","Darvin","Ibn Sino"], a:1},
  {q:"Hujayraning «elektr stansiyasi» qaysi qism?", o:["Yadro","Membrana","Mitoxondriya","Lizosoma"], a:2},
  {q:"Hujayraning irsiy kitobi asosan qayerda saqlanadi?", o:["Yadroda","Membranada","Goldji apparatida","Lizosomada"], a:0},
  {q:"Inson tanasida taxminan nechta hujayra bor?", o:["37 million","37 milliard","37 trillion","37 ming"], a:2},
  {q:"«O'zlaringizda ham (oyatlar bor). Ko'rmaysizlarmi?» — qaysi oyat?", o:["Zoriyot, 21","Rum, 19","Buruj, 13","Yosin, 82"], a:0}],
 think:"Jigar hujayrasi va yurak hujayrasining yadrosida aynan bir xil kitob saqlanadi. Unda nega biri jigar, ikkinchisi yurak ishini qiladi? Taxminingizni yozing — keyingi darsda bunga qaytamiz."
};
E[2]={ sim:{after:1,id:'cell'}, share:{quote:"Har bir hujayra — bir tomchiga sig'gan butun bir shahar.", ar:"وَفِي أَنفُسِكُمْ ۚ أَفَلَا تُبْصِرُونَ", mean:"«O'zlaringizda ham. Ko'rmaysizlarmi?» — Zoriyot, 21"} };

// ================= 3-dars: DNK =================
L[3]={ title:"DNK — hayot kitobi", parts:[
 {lbl:B1, h:"Bitta hujayradagi kutubxona", html:`
  <p>O'tgan darsning savoliga qaytaylik: hujayra shahrining «qonunlar kitobi» yadroda saqlanadi. Bu kitob nimadan yozilgan va unda nima yozilgan?</p>
  <p>Tasavvur qiling: har biri ming sahifali ming jildlik kitob. Hammasi faqat to'rtta harf bilan yozilgan va bu harflar oralig'ida bo'sh joy ham, tinish belgisi ham yo'q. Mana shu — sizning har bir hujayrangizda saqlanayotgan matnning hajmi. Uni <b>DNK</b> deyiladi.</p>`},
 {lbl:BI, h:"To'rt harfli alifbo", html:`
  <p>DNK — juda uzun, ikki iplik, buralgan narvonga o'xshagan molekula. Narvonning har bir pog'onasi ikki «harf»dan iborat. Harflar to'rtta: <b>A</b> (adenin), <b>T</b> (timin), <b>G</b> (guanin) va <b>C</b> (sitozin). Ular doim juft bo'lib turadi: A faqat T bilan, G faqat C bilan. Shuning uchun bitta ipni bilsangiz, ikkinchisini to'liq tiklay olasiz — bu hujayra bo'linganda kitobni nusxalash uchun juda qulay.</p>
  <p>Inson DNKsida taxminan uch milliard harf juftligi bor. Bitta hujayradagi DNKni cho'zib chiqsak, uzunligi ikki metrga yaqin bo'ladi. U esa millimetrning yuzdan bir qismicha keladigan yadroga ehtiyotkorlik bilan o'ralib joylangan.</p>
  <p>Matnning ma'nosi qanday o'qiladi? Hujayra harflarni uchtadan o'qiydi. Har bir uch harfli «so'z» — <b>kodon</b> — bitta aminokislotani bildiradi. Aminokislotalar esa zanjir bo'lib ulanib, hujayraning ishchilarini — oqsillarni hosil qiladi. Quyidagi tajribada haqiqiy bir genning boshlanishini o'qing va bitta harf o'zgarsa nima bo'lishini ko'ring.</p>`},
 {lbl:BI, h:"Bitta harfning bahosi", html:`
  <p>Ko'rganingizdek, kitobdagi bitta harf o'zgarishi — <b>mutatsiya</b> — ba'zan hech narsani o'zgartirmaydi, chunki bir aminokislotani bir necha xil kodon bildirishi mumkin. Ba'zan esa butun oqsilni buzadi. O'roqsimon hujayrali kamqonlik kasalligi aynan shunday: gemoglobin genidagi uch milliard harfdan bittasi o'zgargan va qizil qon hujayralari o'roq shakliga kirib, tomirlarni to'sib qo'yadi.</p>
  <p>Shuning uchun hujayra o'z kitobini juda ehtiyotkorlik bilan nusxalaydi. Nusxa ko'chiruvchi molekulalar har bir yangi harfni tekshiradi va xatoni topsa, tuzatadi. Natijada milliard harfga o'rtacha bitta xato to'g'ri keladi. Eng tajribali kotib ham bunga yaqinlasha olmaydi.</p>
  <p>Endi o'tgan darsdagi savolga javob beraylik. Jigar va yurak hujayrasida bir xil kitob bor, lekin har biri undan faqat o'ziga kerakli boblarni o'qiydi, qolganlari «yopiq» turadi. Hujayraning turi — u qaysi sahifalarni ochganiga bog'liq.</p>`},
 {lbl:CH, h:"Ma'lumot qayerdan keladi?", html:`
  <p>DNKdagi harflarni kimyo yaxshi tushuntiradi: ular qanday bog'lanishini, qanday nusxalanishini. Lekin kimyo bir narsani tushuntirmaydi. Kimyo qonunlari harflarning qaysi tartibda turishini belgilamaydi: A dan keyin T ham, G ham, C ham bemalol kela oladi. Qog'oz va siyohning kimyosi qog'ozdagi she'rni tushuntirmaganidek, DNKning kimyosi undagi ma'noni tushuntirmaydi.</p>
  <p>Kundalik tajribamizda ma'noli ma'lumot — ko'rsatma, retsept, dastur — doim aql egasidan keladi. Hayotning dastlabki ma'lumoti qanday paydo bo'lgani esa biologiyada hamon javobsiz qolgan savol. Ma'lumot kodi mavjud, uni o'qiydigan va bajaradigan mashinalar mavjud, va ularning hammasi bir-biriga bog'liq: kitobni o'qish uchun oqsil kerak, oqsilni yasash uchun kitob kerak.</p>
  <p>Qur'onning birinchi nozil bo'lgan so'zi «O'qi!» ekani va u yaratish bilan birga eslatilgani bu darsdan keyin o'zgacha eshitiladi:</p>
  ${AR("اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ ﴿١﴾ خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ ﴿٢﴾")}
  <p><b>Ma'nosi:</b> Yaratgan Robbingning ismi bilan o'qi! U insonni alaqdan yaratdi. <span class="src">— Alaq, 1–2</span></p>
  <p class="note">Oyat Payg'ambarimizga vahiyni o'qishga buyruq sifatida kelgan; bu yerda u DNK haqida «bashorat» sifatida emas, tafakkur uchun keltirildi. Lekin manzara e'tiborga loyiq: har bir hujayramiz har soniyada bir matnni «o'qib», shu matn bo'yicha o'zini qurmoqda.</p>`},
 {lbl:D, h:"Kitob raqamlarda va kashfiyot tarixi", deep:true, html:`
  <p>Inson genomida taxminan 3,1 milliard harf juftligi bor. Har bir sahifaga 3000 harf yozsak, bir million sahifa chiqadi: ming sahifali ming jild. Bu matnning faqat 1–2 foizi oqsil yasash ko'rsatmalari — genlar. Ularning soni yigirma mingga yaqin. Qolgan qismi genlarni qachon va qayerda o'qishni boshqaradigan ko'rsatmalar va hali to'liq tushunilmagan qismlar.</p>
  <p>1953-yilda Jeyms Uotson va Frensis Krik DNKning qo'sh spiral tuzilishini taklif qildi. Bunda Rozalind Franklinning rentgen nurlari bilan olgan suratlari hal qiluvchi bo'lgan. 2003-yilda «Inson genomi» loyihasi inson DNKsining deyarli to'liq matnini o'qib chiqdi. Bu ish o'n uch yil davom etgan va dunyoning yuzlab olimlari qatnashgan.</p>`},
 {lbl:X, h:"Hamma narsaning hisobi", html:`
  <p>Ming jildlik kutubxona har bir hujayrada, uch milliard harf joy-joyida, har bir nusxada milliarddan bitta xato. Shu aniqlik bilan siz ota-onangizga o'xshab tug'ildingiz va shu aniqlik bilan har kuni tanangiz yangilanmoqda.</p>
  <p>Har bir narsaning sonini, har bir harfning o'rnini to'liq biluvchi Zotning ismi:</p>
  ${NM(3)}
  ${AR("وَأَحَاطَ بِمَا لَدَيْهِمْ وَأَحْصَىٰ كُلَّ شَيْءٍ عَدَدًا")}
  <p><b>Ma'nosi:</b> U ularning huzuridagi narsalarni ihota qilgan va har bir narsani son jihatidan hisoblab qo'ygan. <span class="src">— Jinn, 28</span></p>
  <p>Bugun bir kitobni qo'lingizga olib, uning sahifalarini varaqlang. Keyin o'ylang: shundan ming barobar katta matn hozir har bir hujayrangizda, va uni yozgan Muallif har bir harfini biladi.</p>`}
 ],
 quiz:[
  {q:"DNK alifbosida nechta «harf» bor?", o:["2","4","20","26"], a:1},
  {q:"DNKda A harfi doim qaysi harf bilan juft bo'ladi?", o:["G","C","T","A"], a:2},
  {q:"Hujayra DNKni nechta harfdan o'qiydi?", o:["Bittadan","Ikkitadan","Uchtadan","O'ntadan"], a:2},
  {q:"Inson DNKsida taxminan qancha harf juftligi bor?", o:["3 ming","3 million","3 milliard","3 trillion"], a:2},
  {q:"«Yaratgan Robbingning ismi bilan o'qi!» — qaysi sura?", o:["Alaq","Fotiha","Ixlos","Mulk"], a:0}],
 think:"Bitta harfning o'zgarishi ba'zan hech narsani o'zgartirmaydi, ba'zan esa og'ir kasallikka olib keladi. Bu nima uchun shunday bo'lishini o'z so'zlaringiz bilan tushuntirib ko'ring."
};
E[3]={ sim:{after:1,id:'codon'}, share:{quote:"Har bir hujayrangizda ming jildlik kitob bor va u to'rtta harf bilan yozilgan.", ar:"وَأَحْصَىٰ كُلَّ شَيْءٍ عَدَدًا", mean:"«U har bir narsani son jihatidan hisoblab qo'ygan» — Jinn, 28"} };

// ================= 4-dars: Oqsillar =================
L[4]={ title:"Oqsillar — hujayra ishchilari", parts:[
 {lbl:B1, h:"Tuxumni qaynatganda nima bo'ladi?", html:`
  <p>Xom tuxumning oqi tiniq va suyuq. Uni qozonga solsangiz, bir necha daqiqada oppoq va qattiq bo'lib qoladi. Endi uni qancha sovitsangiz ham, avvalgi holatiga qaytmaydi.</p>
  <p>Tuxum oqida nima o'zgardi? Undagi suv ham, atomlar ham joyida. O'zgargani — oqsil molekulalarining <b>shakli</b>. Bugun hujayra shahrining eng ko'p va eng mehnatkash aholisi bilan tanishamiz va shakl nima uchun bunchalik muhimligini bilib olamiz.</p>`},
 {lbl:BI, h:"Zanjirdan haykalga", html:`
  <p>O'tgan darsda ko'rdik: DNK kitobidagi ko'rsatma bo'yicha ribosoma aminokislotalarni birin-ketin ulab, uzun zanjir yasaydi. Aminokislotalar yigirma xil va ularning tartibi gendagi kodonlar tartibiga mos. Lekin zanjirning o'zi hali ishchi emas.</p>
  <p>Yasalishi bilanoq zanjir o'z-o'zidan aniq bir uch o'lchamli shaklga buklanadi — xuddi ipdan to'qilgan haykal kabi. Har bir aminokislotaning o'z xossasi bor: biri suvni yoqtiradi, biri qochadi, biri musbat, biri manfiy zaryadli. Shu xossalar zanjirni har safar aynan bir xil shaklga keltiradi. Ana shu shakl bilan oqsil o'z ishini qiladi: kalit qulfga mos kelgani kabi, u faqat o'ziga mos molekulani ushlaydi.</p>
  <p>Oqsillarning ko'pchiligi <b>ferment</b>, ya'ni kimyoviy reaksiyalarni tezlashtiruvchi. Ular haroratga juda sezgir. Quyidagi tajribada haroratni o'zgartirib, fermentning ish tezligini kuzating.</p>`},
 {lbl:BI, h:"Tanadagi millionlab ixtisoslar", html:`
  <p>Tajriba shuni ko'rsatdi: tana haroratida ferment eng yaxshi ishlaydi, sovuqda sekinlashadi, qirq daraja atrofidan oshganda esa tez ishdan chiqadi. Sababi — tuxum oqida ko'rganimiz: issiqda oqsilning shakli buziladi va u qaytib tiklanmaydi. Isitma qirq ikki darajadan oshishi shuning uchun xavfli. Fizika kitobining ${FZ(13,"harorat darsida")} ko'rgan tana termostati ana shu ishchilarni asraydi.</p>
  <p>Oqsillarning ishi beqiyos xilma-xil. Gemoglobin o'pkadan kislorodni olib, butun tanaga tashiydi. Kollagen — teri va paylarning mustahkam iplari, tanadagi oqsillarning to'rtdan biriga yaqini shu. Keratin — soch va tirnoq. Insulin — qondagi qandni boshqaruvchi xabarchi. Antitelalar — mikroblarni taniydigan qo'riqchilar. Mushaklarimizni qisqartiradigan ham oqsillar.</p>
  <p>Fermentlarning tezligi esa hayratli. Masalan, katalaza fermentining bitta molekulasi soniyasiga millionlab zararli vodorod peroksid molekulasini suv va kislorodga aylantiradi. Ferment bo'lmasa, tanadagi ko'p reaksiyalar yillar, hatto asrlar davom etardi.</p>`},
 {lbl:CH, h:"Ishchilarni kim ishga soladi?", html:`
  <p>Zanjirning qanday buklanishi — biologiyaning eng qiyin masalalaridan biri edi. Hisob-kitobga ko'ra, o'rtacha oqsil zanjiri ehtimoliy shakllarning hammasini birma-bir sinab chiqsa, bu koinotning yoshidan ham uzoq vaqt olardi. Hujayrada esa u soniyaning bir ulushida to'g'ri shaklni topadi. 2020-yilda sun'iy intellekt dasturi minglab oqsillarning shaklini oldindan ayta boshladi va bu ish uchun 2024-yilda Nobel mukofoti berildi. Lekin dastur ham tabiatda tayyor turgan oqsillardan o'rganib aytadi.</p>
  <p>Yana bir savol bor. Hujayrada o'n minglab turdagi oqsil bir vaqtda ishlaydi. Ularning hech biri butun manzarani bilmaydi: har biri faqat o'z molekulasini ushlaydi va qo'yib yuboradi. Shunga qaramay, natija — maqsadli, uyg'un, o'zini o'zi tuzatadigan hayot. Bu uyg'unlik qismlarning ichida emas.</p>
  <p>Qur'on butun olamdagi ishlarning boshqaruvini bitta Zotga nisbat beradi:</p>
  ${AR("يُدَبِّرُ الْأَمْرَ مِنَ السَّمَاءِ إِلَى الْأَرْضِ")}
  <p><b>Ma'nosi:</b> U ishni osmondan yergacha tadbir qilib (boshqarib) turadi. <span class="src">— Sajda, 5</span></p>
  <p>«Tadbir» — ishning oxirini ko'rib, har bir qadamni o'z o'rniga qo'yish. Ishchilar ko'p, lekin ishni ko'radigan va yuritadigan — bitta.</p>`},
 {lbl:D, h:"Oqsillar raqamlarda", deep:true, html:`
  <p>Inson DNKsida yigirma mingga yaqin oqsil geni bor, lekin bir gendan bir necha xil oqsil yasalishi mumkin, shuning uchun tanadagi oqsil turlari undan ancha ko'p. Bitta hujayrada bir vaqtda milliardlab oqsil molekulasi bo'ladi.</p>
  <p>Oqsil zanjiri o'rtacha bir necha yuz aminokislotadan iborat. Eng uzuni — mushakdagi titin — o'ttiz mingdan ortiq aminokislotali. Yigirma xil aminokislotadan yuz aminokislotali zanjir tuzish usullari soni 20¹⁰⁰ ga teng: bu koinotdagi atomlar sonidan beqiyos ko'p. Shu son-sanoqsiz imkoniyat ichidan faqat juda oz qismi ishlaydigan shaklga buklanadi.</p>`},
 {lbl:X, h:"Ishni kim bitiradi?", html:`
  <p>Qaynagan tuxumdan boshlab, shaklning hayotdagi o'rnini ko'rdik: aminokislota zanjiri aniq haykalga buklanadi va shu haykal o'z ishini qiladi. Tanamizda millionlab shunday ishchi bir lahza ham to'xtamaydi.</p>
  <p>Hamma ishni O'z qo'lida tutib boshqaruvchi va Unga tayangan bandaning ishini bitiruvchi Zotning ismi:</p>
  ${NM(4)}
  ${AR("اللَّهُ خَالِقُ كُلِّ شَيْءٍ ۖ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ وَكِيلٌ")}
  <p><b>Ma'nosi:</b> Alloh har bir narsaning yaratuvchisidir va U har bir narsaga vakildir (uni boshqarib turuvchidir). <span class="src">— Zumar, 62</span></p>
  <p>Payg'ambarimiz sollallohu alayhi vasallam: «Albatta, Alloh har bir narsada ehsonni (go'zal va puxta qilishni) yozdi», deganlar (Muslim, 1955). Hujayradagi ishchilar ishni puxta qiladi; bizga esa o'z ishimizni puxta qilish buyurilgan. Bugun bitta ishingizni odatdagidan puxtaroq bajaring.</p>`}
 ],
 quiz:[
  {q:"Oqsil zanjiri qanday «g'ishtlar»dan tuziladi?", o:["Atomlar yadrolaridan","Aminokislotalardan","Hujayralardan","Shakar molekulalaridan"], a:1},
  {q:"Oqsilning ishini asosan nima belgilaydi?", o:["Rangi","Uch o'lchamli shakli","Og'irligi","Harorati"], a:1},
  {q:"Kimyoviy reaksiyalarni tezlashtiruvchi oqsillar nima deyiladi?", o:["Fermentlar","Gormonlar","Vitaminlar","Yog'lar"], a:0},
  {q:"Nega juda yuqori isitma xavfli?", o:["Qon suyulib ketadi","Oqsillarning shakli buzila boshlaydi","Suyaklar eriydi","DNK harflari yo'qoladi"], a:1},
  {q:"«U ishni osmondan yergacha tadbir qilib turadi» — qaysi oyat?", o:["Sajda, 5","Zumar, 62","Alaq, 1","Rum, 19"], a:0}],
 think:"Tuxumni qaynatgandan keyin uni sovitsangiz ham avvalgi holatiga qaytmaydi. Hayotda ham «qaytarib bo'lmaydigan» o'zgarishlar bormi? Misol keltiring."
};
E[4]={ sim:{after:1,id:'enzyme'}, share:{quote:"Hujayrada o'n minglab ishchi bor, birortasi ham butun ishni bilmaydi — natija esa uyg'un hayot.", ar:"يُدَبِّرُ الْأَمْرَ مِنَ السَّمَاءِ إِلَى الْأَرْضِ", mean:"«U ishni osmondan yergacha tadbir qilib turadi» — Sajda, 5"} };

// ================= 5-dars: Bo'linish va o'sish =================
L[5]={ title:"Bo'linish va o'sish", parts:[
 {lbl:B1, h:"Bitta hujayradan boshlangan", html:`
  <p>Har birimiz hayotni bitta hujayradan boshlaganmiz. U ko'zga zo'rg'a ko'rinadigan, nuqtadan ham kichik hujayra edi. Bugun tanangizda o'ttiz yetti trillionga yaqin hujayra bor. Bu son qanday paydo bo'ldi?</p>
  <p>Javob oddiy va hayratli: hujayra ikkiga bo'linadi, ikkalasi yana ikkiga, va hokazo. Lekin oddiylik shu yerda tugaydi, chunki bo'linish qachon boshlanishi, qachon to'xtashi va har bir hujayra nimaga aylanishi — eng nozik boshqaruv talab qiladigan ish.</p>`},
 {lbl:BI, h:"Kitobni nusxalab, ikkiga ajratish", html:`
  <p>Hujayra bo'linishdan oldin eng muhim ishni qiladi: o'z DNK kitobining to'liq nusxasini ko'chiradi. O'tgan darsdan bilamizki, bu uch milliard harf va milliardga bitta xato. Keyin nusxalar zich tayoqchalarga — <b>xromosomalarga</b> — o'raladi. Inson hujayrasida ular 46 ta: 23 tasi onadan, 23 tasi otadan.</p>
  <p>So'ng hujayra ichida ingichka iplardan «duk» quriladi. Iplar har bir xromosomani o'rtasidan ushlab, nusxalarni qarama-qarshi tomonlarga tortadi. Har bir tomonga aynan bitta to'liq to'plam boradi. Oxirida hujayra o'rtasidan siqilib, ikkita bir xil hujayraga ajraladi. Bu jarayon <b>mitoz</b> deyiladi va odatda bir soatcha davom etadi.</p>
  <p>Ikkiga bo'linish juda tez son yig'adi. Quyidagi tajribada bitta hujayradan boshlab, necha marta bo'linganda tanadagi hujayralar soniga yetishini toping.</p>`},
 {lbl:BI, h:"To'xtashni bilish", html:`
  <p>Hisob qiziq natija berdi: qirq besh-qirq oltita ketma-ket ikkilanish butun tanani «to'ldiradi». Haqiqatda bu oddiy hisobdan murakkabroq: ko'p hujayralar yo'lda o'ladi, ba'zilari bo'linishdan to'xtaydi. Lekin shu bitta faktdan bir narsa aniq: bo'linishni <b>to'xtatish</b> uni boshlashdan kam muhim emas.</p>
  <p>Sog'lom hujayra qo'shnilarini sezadi: atrofi to'lgach, bo'linishni to'xtatadi. Unda xatolarni tekshiradigan «nazorat nuqtalari» bor: DNKda buzilish topilsa, bo'linish kechiktiriladi yoki hujayra o'zini o'zi yo'q qiladi. Ko'p hujayralar ma'lum sondagi bo'linishdan keyin umuman bo'linmay qo'yadi. Saraton kasalligi — aynan shu to'xtash signallarini eshitmay qo'ygan hujayralarning chegarasiz ko'payishi.</p>
  <p>Tana har kuni taxminan uch yuz milliard hujayrasini yangilaydi: ichak devori bir necha kunda, teri bir necha haftada, qizil qon hujayralari to'rt oyda almashadi. Siz o'zingizni o'sha odam deb bilasiz, garchi tanangizdagi hujayralarning katta qismi yangi bo'lsa ham.</p>`},
 {lbl:CH, h:"Bo'linish — o'lchov bilan", html:`
  <p>Biologiya signallarning ko'pini biladi: qaysi molekula «bo'lin», qaysi biri «to'xta» deydi. Lekin katta savol qoladi. Bitta hujayradan boshlangan millionlab bo'linish qanday qilib aynan yurakni, aynan ko'zni, aynan beshta barmoqli qo'lni beradi? Har bir hujayra faqat qo'shnisi bilan «gaplashadi». Butun tananing rejasi hech bir hujayrada «chizilmagan», shunga qaramay u har safar amalga oshadi. Bu — rivojlanish biologiyasining hali to'liq yechilmagan sirlaridan biri.</p>
  <p>Qur'on insonning bosqichma-bosqich yaratilishini eslatib, unga e'tibor bermaslikdan hayratlanadi:</p>
  ${AR("مَّا لَكُمْ لَا تَرْجُونَ لِلَّهِ وَقَارًا ﴿١٣﴾ وَقَدْ خَلَقَكُمْ أَطْوَارًا ﴿١٤﴾")}
  <p><b>Ma'nosi:</b> Sizlarga nima bo'ldiki, Allohning ulug'ligidan qo'rqmaysizlar? Holbuki, U sizlarni turli bosqichlarda (holatdan holatga o'tkazib) yaratdi. <span class="src">— Nuh, 13–14</span></p>
  <p>Boshqa bir oyatda Alloh rizqni chegarasiz kengaytirmasligining hikmatini aytadi: «Agar Alloh bandalari uchun rizqni keng qilib yuborsa, ular yerda haddan oshgan bo'lardilar. Lekin U xohlaganini o'lchov bilan tushiradi» (Sho'ro, 27 — ma'nosi).</p>
  <p class="note">Bu oyat insonlarning rizqi haqida. Bu yerda u saraton haqida «tafsir» sifatida emas, bir ibrat sifatida keltirildi: hujayra darajasida ham o'lchovsiz o'sish hayotga emas, halokatga olib boradi.</p>`},
 {lbl:D, h:"Ikkilanish hisobi", deep:true, html:`
  <div class="formula">N = 2ⁿ</div>
  <p>Bu yerda n — ketma-ket bo'linishlar soni. 2¹⁰ = 1024, ya'ni o'nta bo'linish taxminan ming hujayra beradi. 2²⁰ — million, 2³⁰ — milliard, 2⁴⁰ — trillion. 2⁴⁵ ≈ 35 trillion: tanadagi hujayralar soniga yaqin.</p>
  <p>1961-yilda Leonard Xeyflik laboratoriyada inson hujayralari cheksiz bo'linmasligini ko'rsatdi: teri hujayralari ellikka yaqin bo'linishdan keyin to'xtaydi. Bu chegara xromosomalar uchidagi himoya qismlarining har bo'linishda biroz qisqarishi bilan bog'liq.</p>`},
 {lbl:X, h:"Kengaytiruvchi", html:`
  <p>Bitta hujayradan boshladik va o'sish ikki narsaga tayanishini ko'rdik: aniq nusxa olish va o'z vaqtida to'xtash. O'lchovsiz o'sish — kasallik, o'lchovli o'sish — hayot.</p>
  <p>Rizqni, hayotni va o'sishni xohlagancha kengaytiruvchi, lekin hikmat bilan o'lchab beruvchi Zotning ismi:</p>
  ${NM(5)}
  ${AR("وَلَوْ بَسَطَ اللَّهُ الرِّزْقَ لِعِبَادِهِ لَبَغَوْا فِي الْأَرْضِ وَلَٰكِن يُنَزِّلُ بِقَدَرٍ مَّا يَشَاءُ")}
  <p><b>Ma'nosi:</b> Agar Alloh bandalari uchun rizqni keng qilib yuborsa, ular yerda haddan oshardilar. Lekin U xohlaganini o'lchov bilan tushiradi. <span class="src">— Sho'ro, 27</span></p>
  <p>Shu bilan birinchi bo'lim tugadi. Hayotning belgilari, hujayra shahri, uning kitobi, ishchilari va o'sishi — beshta dars, bitta manzara. Bugun bolalikdagi suratingizga qarang: o'sha kichkina tana bilan bugungi tanangiz orasida trillionlab o'lchovli bo'linish turibdi.</p>`}
 ],
 quiz:[
  {q:"Hujayra bo'linishdan oldin eng avval nima qiladi?", o:["Kattalashib portlaydi","DNK kitobining nusxasini ko'chiradi","Membranasini tashlaydi","Mitoxondriyalarini yo'qotadi"], a:1},
  {q:"Inson tana hujayrasida nechta xromosoma bor?", o:["23","46","64","100"], a:1},
  {q:"Oddiy ikkiga bo'linish bilan taxminan nechta bo'linish tanadagi hujayralar soniga yetadi?", o:["10 ga yaqin","45 ga yaqin","1000 ga yaqin","Million"], a:1},
  {q:"Saraton kasalligining asosiy belgisi qaysi?", o:["Hujayralar bo'linmay qo'yadi","Hujayralar to'xtash signalini eshitmay, chegarasiz ko'payadi","Hujayralar rangini o'zgartiradi","DNK yo'qoladi"], a:1},
  {q:"«U sizlarni turli bosqichlarda yaratdi» — qaysi oyat?", o:["Nuh, 14","Sho'ro, 27","Buruj, 13","Mulk, 2"], a:0}],
 think:"Tanangizdagi hujayralarning katta qismi bir necha yil ichida yangilanadi. Unda «men» degan narsa nima uchun o'zgarmay qolaveradi?"
};
E[5]={ sim:{after:1,id:'divide'}, share:{quote:"O'lchovsiz o'sish — kasallik, o'lchovli o'sish — hayot.", ar:"وَلَٰكِن يُنَزِّلُ بِقَدَرٍ مَّا يَشَاءُ", mean:"«Lekin U xohlaganini o'lchov bilan tushiradi» — Sho'ro, 27"} };

// ================= Qiyos, masalalar, tayanch fikrlar =================
BIO.KEY = {
 1:"Tiriklik atomlarda emas, ularning tartibi va «loyiha»sida: tirik narsa faqat tirikdan paydo bo'ladi.",
 2:"Har bir tirik narsa hujayradan tuzilgan va har bir hujayra — o'zini boshqaradigan butun bir shahar.",
 3:"DNK — to'rt harfli kitob: hujayra uni uchtadan o'qib, oqsillarni yasaydi.",
 4:"Oqsilning ishini uning shakli belgilaydi: millionlab ishchilar birgalikda uyg'un hayotni hosil qiladi.",
 5:"Hujayra kitobini nusxalab ikkiga bo'linadi; o'sish faqat o'z vaqtida to'xtash bilan sog'lom bo'ladi."
};
BIO.SECSUM[0] = "Birinchi bo'limda hayotning o'zi bilan tanishdik. Tiriklik jonsiz atomlarning o'zida emas, ularning tartibida ekanini ko'rdik. Har bir tirik narsa hujayradan iborat; hujayra esa DNK kitobi, uni o'qiydigan zavodlar va millionlab oqsil ishchilaridan tuzilgan shahar. U o'lchov bilan bo'linib, bitta hujayradan butun tanani quradi. Bu tizimning qismlari bir-birisiz yashay olmaydi va hayotning ilk bor qanday boshlangani ilmda hamon ochiq savol.";
BIO.PLUS = {
 1:{qiyos:`<p>«Bir xil g'ishtdan har xil bino» degan fikr ko'p joyda uchraydi. O'ttizta harfdan ham e'lon, ham doston yoziladi. Yettita notadan ham shovqin, ham kuy chiqadi. Bir xil un, suv va tuzdan ham xamir, ham non bo'ladi — farqi ustaning qo'lida.</p><p><b>Qiyos qayerda tugaydi:</b> doston yozilgandan keyin harflar «tirilmaydi», kuy ham o'z-o'zidan o'smaydi. Tirik mavjudot esa o'z «matni»ni o'zi o'qib, o'zini qurib, o'zi kabini yaratadi. Bunday kitob insonlar yozgan hech bir kitobga o'xshamaydi.</p>`,
  masala:[
   {q:"Inson tanasining taxminan 65 foizi kislorod (massa bo'yicha). Massasi 70 kg bo'lgan odamda qancha kislorod bor?", a:"70 × 0,65 = 45,5 kg. Bu kislorod atomlari asosan suv molekulalari tarkibida."},
   {q:"Bakteriya qulay sharoitda har 20 daqiqada ikkiga bo'linadi. Bitta bakteriyadan 2 soatda nechta bakteriya hosil bo'ladi?", a:"2 soat = 120 daqiqa = 6 ta bo'linish. 2⁶ = 64 ta bakteriya. Shuning uchun ovqatni issiqda uzoq qoldirib bo'lmaydi."},
   {q:"Olov ham «oziqlanadi», «o'sadi» va «nafas oladi». Uni tirik deb hisoblamaslik uchun kamida ikkita sabab keltiring.", a:"Masalan: olov hujayradan tuzilmagan; unda irsiy yozuv yo'q va u o'z «avlod»iga hech qanday ma'lumot o'tkazmaydi; u ichki holatini bir me'yorda ushlab turmaydi."}]},
 2:{qiyos:`<p>Hujayrani shahar bilan solishtirish juda qulay: darvoza, kutubxona, zavod, elektr stansiyasi, pochta, chiqindi xizmati. Katta korxona ham shunday tuzilgan: boshqaruv, ombor, ishlab chiqarish, sotuv. Kompyuterda ham xotira, protsessor, quvvat bloki va kirish-chiqish qurilmalari bor.</p><p><b>Qiyos qayerda tugaydi:</b> shaharda va korxonada butun rejani biladigan rahbar bor. Hujayrada esa birorta ham qism umumiy maqsadni bilmaydi. Shunga qaramay, hujayra korxonadan ham uyg'unroq ishlaydi va o'zini o'zi ikkiga bo'lib, nusxa yarata oladi — buni hech bir shahar qila olmaydi.</p>`,
  masala:[
   {q:"Hujayraning diametri 0,02 mm. Bir qatorga nechta shunday hujayra terilsa, uzunligi 1 sm bo'ladi?", a:"1 sm = 10 mm. 10 ÷ 0,02 = 500 ta hujayra."},
   {q:"Tanada 37 trillion hujayra bor va ularning taxminan 84 foizi qizil qon hujayralari (soni bo'yicha). Qizil qon hujayralari taxminan nechta?", a:"37 × 0,84 ≈ 31 trillion. Soni bo'yicha tananing ko'p qismi aynan shu kichik hujayralar."},
   {q:"Guk mikroskopi narsani 50 marta kattalashtirgan. 0,02 mm li hujayra unda qanday kattalikda ko'ringan?", a:"0,02 × 50 = 1 mm. Shuning uchun Guk hujayraning ichki qismlarini emas, faqat devorlarini ko'ra olgan."}]},
 3:{qiyos:`<p>DNK — «oz harfdan cheksiz ma'no» qonunining eng yorqin misoli. Kompyuter dasturlari ikki raqam — 0 va 1 bilan yoziladi. Morze alifbosi nuqta va chiziqdan iborat. Shtrix-kod ham ingichka va yo'g'on chiziqlardan.</p><p><b>Qiyos qayerda tugaydi:</b> kompyuter dasturini dasturchi yozadi va uni o'qiydigan kompyuterni muhandis quradi. Hujayrada esa kitob ham, uni o'qiydigan mashina ham, mashinani yasaydigan ko'rsatma ham bitta yopiq zanjirda: biri ikkinchisisiz mavjud bo'la olmaydi.</p>`,
  masala:[
   {q:"DNK ipining bir tomoni: A T G C C A. Ikkinchi ipdagi juftlarini yozing.", a:"A–T, T–A, G–C, C–G juftlik qoidasi bo'yicha: T A C G G T."},
   {q:"Oqsil 300 aminokislotadan iborat. Uning geni oqsil yasaydigan qismida kamida nechta harf bo'ladi?", a:"Har bir aminokislotani 3 harf bildiradi: 300 × 3 = 900 harf, oxiridagi «to'xta» kodoni bilan 903 harf."},
   {q:"To'rt harfdan uch harfli «so'z»lar (kodonlar) jami nechta tuzish mumkin? Aminokislotalar esa 20 ta. Bu nimani anglatadi?", a:"4 × 4 × 4 = 64 ta kodon. Aminokislotalar 20 ta, demak ko'pchiligini bir necha kodon bildiradi. Shuning uchun ba'zi mutatsiyalar hech narsani o'zgartirmaydi."}]},
 4:{qiyos:`<p>«Shakl — vazifa» qoidasi hamma joyda bor. Kalit tishlari qulfga mos bo'lsagina eshikni ochadi. Murvat (gayka) faqat o'z o'lchamidagi boltga buraladi. Qaychi, pichoq, qoshiq — bir xil temirdan, faqat shakli boshqa, ishi ham boshqa.</p><p><b>Qiyos qayerda tugaydi:</b> kalitni usta egovlab, shaklga keltiradi. Oqsil zanjiri esa hech kim egovlamasdan, o'z-o'zidan, soniyaning bir ulushida aynan kerakli shaklga buklanadi. Uning «ustasi» zanjirning o'z tartibiga joylab qo'yilgan.</p>`,
  masala:[
   {q:"Katalazaning bitta molekulasi soniyasiga 1 million molekulani parchalasa, bir daqiqada nechta molekulani parchalaydi?", a:"1 000 000 × 60 = 60 million molekula — bitta ferment molekulasi bir daqiqada."},
   {q:"Tana harorati 37 °C. Isitma 40 °C ga chiqdi. Bu me'yordan necha daraja va necha foiz ko'p (Selsiy bo'yicha)?", a:"40 − 37 = 3 daraja. 3 ÷ 37 ≈ 0,08, ya'ni taxminan 8 foiz. Kichik ko'ringan farq oqsillar uchun sezilarli."},
   {q:"Yigirma xil aminokislotadan uzunligi 3 bo'lgan zanjirlarni necha xil tuzish mumkin?", a:"20 × 20 × 20 = 8000 xil. Uzunlik 100 bo'lsa, son 20¹⁰⁰ ga yetadi — tasavvur qilib bo'lmas darajada ko'p."}]},
 5:{qiyos:`<p>Ikkilanib o'sish qudratini bir rivoyat yaxshi ko'rsatadi: shaxmat taxtasining birinchi katagiga bitta bug'doy, ikkinchisiga ikkita, uchinchisiga to'rtta... 64-katakka butun dunyoning ko'p yillik hosilidan ham ko'p bug'doy kerak bo'ladi. Mish-mish ham, qarz foizi ham shunday tez o'sadi.</p><p><b>Qiyos qayerda tugaydi:</b> bug'doy donlari o'z-o'zidan to'xtamaydi, mish-mish ham. Sog'lom hujayra esa kerakli joyda o'zi to'xtaydi va har birining qaysi a'zoga aylanishi aniq belgilangan. Ikkilanish — kuch, to'xtash — hikmat.</p>`,
  masala:[
   {q:"Bitta hujayra 10 marta ketma-ket ikkiga bo'lindi (hech biri o'lmadi). Nechta hujayra hosil bo'ldi?", a:"2¹⁰ = 1024 ta hujayra."},
   {q:"Tana har kuni taxminan 330 milliard hujayrani yangilaydi. Bu soniyasiga nechta?", a:"Bir kunda 86 400 soniya bor: 330 000 000 000 ÷ 86 400 ≈ 3,8 million hujayra har soniyada."},
   {q:"Qizil qon hujayrasi taxminan 120 kun yashaydi. Bir yilda qizil qon hujayralari taxminan necha marta to'liq almashadi?", a:"365 ÷ 120 ≈ 3 marta."}]}
};

// ================= Manbalar va lug'at =================
Object.assign(BIB, {
  hooke:"Robert Guk, «Micrographia», London, 1665.",
  cellth:"M. Shleyden (1838), T. Shvann (1839) — hujayra nazariyasi; R. Virxov (1855): «Har bir hujayra hujayradan».",
  pasteur:"Lui Paster, o'z-o'zidan paydo bo'lishni rad etgan tajribalar, 1859–1862.",
  jcvi:"C. Hutchison va boshq., «Design and synthesis of a minimal bacterial genome», Science, 2016 (473 genli hujayra).",
  bianconi:"E. Bianconi va boshq., «An estimation of the number of cells in the human body», Annals of Human Biology, 2013.",
  watson:"J. Watson, F. Crick, «Molecular structure of nucleic acids», Nature, 1953; R. Franklin, R. Gosling, Nature, 1953.",
  hgp:"«Inson genomi» loyihasi (Human Genome Project), 1990–2003; NIH NHGRI ma'lumotlari.",
  alberts:"B. Alberts va boshq., «Molecular Biology of the Cell» (Hujayraning molekulyar biologiyasi), darslik.",
  alphafold:"J. Jumper va boshq., «Highly accurate protein structure prediction with AlphaFold», Nature, 2021; Kimyo bo'yicha Nobel mukofoti, 2024.",
  sender:"R. Sender, R. Milo, «The distribution of cellular turnover in the human body», Nature Medicine, 2021.",
  hayflick:"L. Hayflick, P. Moorhead, «The serial cultivation of human diploid cell strains», 1961."
});
BIO.BIBKEYS = ['hooke','cellth','pasteur','watson','hgp','alberts','alphafold','bianconi','sender','hayflick','jcvi'];
BIO.SOURCES = {
 1:[["quran","Rum, 19; Furqon, 58; Mulk, 2"],["pasteur"],["jcvi"],["alberts"]],
 2:[["quran","Zoriyot, 20–21; Buruj, 13"],["hooke"],["cellth"],["bianconi"],["alberts"]],
 3:[["quran","Alaq, 1–2; Jinn, 28"],["watson"],["hgp"],["alberts"]],
 4:[["quran","Sajda, 5; Zumar, 62"],["muslim","1955-hadis"],["alphafold"],["alberts"]],
 5:[["quran","Nuh, 13–14; Sho'ro, 27"],["sender"],["hayflick"],["alberts"]]
};
BIO.GLOSS = [
 ["Aminokislota","Oqsil zanjirining «g'ishti». 20 xil turi bor. (Biologiya, 3–4)"],
 ["DNK","Hujayraning irsiy kitobi: A, T, G, C harflaridan tuzilgan qo'sh spiral molekula. (Biologiya, 3)"],
 ["Ferment","Kimyoviy reaksiyani tezlashtiruvchi oqsil. (Biologiya, 4)"],
 ["Gen","DNKning bitta oqsil (yoki boshqa mahsulot) yasash ko'rsatmasi bo'lgan qismi. (Biologiya, 3)"],
 ["Genom","Organizmning butun DNK matni. Insonda ≈ 3,1 milliard harf juftligi. (Biologiya, 3)"],
 ["Hujayra","Tirik mavjudotning eng kichik mustaqil birligi. (Biologiya, 2)"],
 ["Kodon","DNK yoki RNKdagi bitta aminokislotani bildiruvchi uch harfli «so'z». (Biologiya, 3)"],
 ["Membrana","Hujayrani o'rab turuvchi va nima kirib-chiqishini boshqaruvchi parda. (Biologiya, 2)"],
 ["Mitoxondriya","Ovqat energiyasini hujayra ishlatadigan shaklga aylantiruvchi qism. (Biologiya, 2)"],
 ["Mitoz","Hujayraning ikkita bir xil hujayraga bo'linishi. (Biologiya, 5)"],
 ["Moddalar almashinuvi","Tirik mavjudotdagi modda va energiya aylanishining barcha jarayonlari. (Biologiya, 1)"],
 ["Mutatsiya","DNK matnidagi o'zgarish. (Biologiya, 3)"],
 ["Oqsil","Aminokislotalar zanjiridan tuzilgan, aniq shaklga buklanib ish bajaruvchi molekula. (Biologiya, 4)"],
 ["Ribosoma","DNK ko'rsatmasi bo'yicha oqsil yasaydigan hujayra «zavodi». (Biologiya, 2)"],
 ["Virus","Irsiy yozuvga ega, lekin faqat begona hujayra ichida ko'payadigan zarra. (Biologiya, 1)"],
 ["Xromosoma","Bo'linish oldidan zich o'ralgan DNK tayoqchasi. Inson hujayrasida 46 ta. (Biologiya, 5)"],
 ["Yadro (hujayra)","Hujayraning DNK saqlanadigan markaziy qismi. Atom yadrosi bilan adashtirmang. (Biologiya, 2)"]
];
})();
