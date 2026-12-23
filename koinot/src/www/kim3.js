// Kimyo kitobi — III bo'lim: Suv va eritmalar (14–19-darslar)
(function(){
const B1="Boshlanishi", KI="Kimyo", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=KIM.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const FZ=(n,t)=>`<a href="#fizika/dars-${n}">${t}</a>`;
const BL=(n,t)=>`<a href="#bio/dars-${n}">${t}</a>`;
const L=KIM.LESSONS, E=KIM.EXTRAS;
Object.assign(KIM.NAMES,{
  14:["الرَّحْمَٰنُ","Ar-Rahmon","Rahmati hamma narsaga yetgan, cheksiz mehribon"],
  15:["الْعَفُوُّ","Al-Afuvv","Afv etuvchi, gunohning izini ham o'chiruvchi"],
  16:["الْخَافِضُ الرَّافِعُ","Al-Xofid, Ar-Rofi'","Tushiruvchi va ko'taruvchi: har narsani adolat o'lchovi bilan"],
  17:["الْمَنَّانُ","Al-Mannon","So'ralmasdan oldin ham ulkan ne'matlar beruvchi"],
  18:["الطَّيِّبُ","At-Toyyib","Pok, faqat pokni qabul qiluvchi"],
  19:["الْمَانِعُ","Al-Moni'","To'suvchi, zararni qaytarib himoya qiluvchi"]
});
[[14,"Ar-Rahmon"],[15,"Al-Afuvv"],[16,"Al-Xofid, Ar-Rofi'"],[17,"Al-Mannon"],[18,"At-Toyyib"],[19,"Al-Moni'"]].forEach(([n,u])=>{ KIM.SECTIONS[2].l.find(x=>x[0]===n)[2]=u; });

// ================= 14-dars =================
L[14]={ title:"Erish siri", parts:[
 {lbl:B1, h:"Ipda o'sgan novvot", html:`
  <p>Eski novvotpazlar kimyo o'qimagan, lekin bu ishni kimyogardan yaxshi bilgan. Qozonda suv qaynatiladi va unga shakar solinadi. Bir piyola, ikki, uch... Aql bovar qilmaydi: bir piyola suvga undan ancha ko'p shakar «sig'ib» ketadi. So'ng quyuq qiyom iplar tortilgan idishga quyilib, issiq joyda jim qo'yib qo'yiladi.</p>
  <p>Bir necha kundan keyin iplar yaltiroq, qirrali kristallarga burkanadi: <b>novvot</b>. Shakar suvda g'oyib bo'lgan edi. Qayerda edi u? Va nega endi aynan ipda, shunday chiroyli shaklda qaytib chiqdi?</p>`},
 {lbl:KI, h:"Mitti mezbonlar", html:`
  <p>6-darsda suv molekulasi bukilgan ekanini va uning bir uchi ozgina musbat, ikkinchisi ozgina manfiy ekanini ko'rgan edik. Tuz donasi suvga tushganda, suv molekulalari uni o'rab oladi: manfiy uchi bilan natriyga, musbat uchi bilan xlorga yopishadi va ionlarni <b>birma-bir</b> kristalldan sug'urib oladi. Har bir ion atrofida suvdan «kuzatuvchilar» to'planib, uni qaytib yopishishga qo'ymaydi. Tuz yo'qolmadi, u zarra-zarra bo'lib suv orasiga joylashdi. Bu — <b>erish</b>, hosil bo'lgan bir xil aralashma — <b>eritma</b>.</p>
  <p>Yog' esa suvda erimaydi, chunki uning molekulasida qutblar yo'q, suvga ushlaydigan joyi qolmaydi. Lekin yog' benzinda eriydi. Kimyogarlarning oddiy qoidasi bor: <b>o'xshash o'xshashni eritadi</b>. Qutbli qutblini, qutbsiz qutbsizni.</p>
  <p>Mezbonlar soni ham cheksiz emas. Hammasi band bo'lsa, ortig'i idish tubida qoladi: eritma <b>to'yindi</b>. Issiq suvda molekulalar chaqqonroq, shuning uchun qattiq moddalarning ko'pi unda ko'proq eriydi. Tajribada harorat va miqdorni o'zgartirib ko'ring.</p>`},
 {lbl:KI, h:"Sovutilgan qiyom", html:`
  <p>Endi novvot siri ochiladi. Issiq suvga juda ko'p shakar eritilib, sekin sovitilsa, ortiqchasi eritmada «joysiz» qoladi. Unga faqat tayanch kerak: ip, chang zarrasi, tayyor kristall. Birinchi molekulalar o'rnashadi, keyingilari ularga <b>aynan mos</b> bo'lib qo'shiladi va tartib qirra bo'lib ko'rinadi. Shoshilsangiz, mayda kukun chiqadi. Sabr qilsangiz — yirik novvot.</p>
  <p>Gazlar esa teskari: sovuq suvda <b>ko'proq</b> eriydi. Shu bois issiq gazli suv ko'pirib toshadi. Yozda ko'l suvi isiganda undagi kislorod kamayadi va baliqlar yuzaga chiqib, og'iz ochadi. Akvariumdagi pufakcha ham suvga kislorod eritish uchun.</p>
  <p>Vitaminlar ham ikki xil. C va B guruhi suvda eriydi: sabzavotni ko'p suvda uzoq qaynatsangiz, suvga o'tib ketadi. A, D, E, K esa yog'da eriydi, shuning uchun sabzini ozgina yog' bilan yegan foydaliroq.</p>`},
 {lbl:CH, h:"Yerning xizmatkori", html:`
  <p>Suv nega bunchalik yaxshi erituvchi ekanini kimyo tushuntiradi: burchak, qutb, zaryad. Lekin bir qadam orqaga chekinib, manzaraga qarang. Yomg'ir tog'ga tushadi, toshdan bir oz kalsiy, bir oz kaliy, bir oz temir eritib oladi, tuproq orasidan o'tib, ildizga olib boradi. Ildiz tosh yeya olmaydi. Unga taomni erigan holda keltirib berish kerak edi va shunday qilib qo'yilgan.</p>
  ${AR("أَلَمْ تَرَ أَنَّ اللَّهَ أَنزَلَ مِنَ السَّمَاءِ مَاءً فَسَلَكَهُ يَنَابِيعَ فِي الْأَرْضِ ثُمَّ يُخْرِجُ بِهِ زَرْعًا مُّخْتَلِفًا أَلْوَانُهُ")}
  <p><b>Ma'nosi:</b> Ko'rmadingmi, Alloh osmondan suv tushirdi, uni yerdagi buloqlarga yo'llab qo'ydi, so'ng u bilan turli rangdagi ekinlarni chiqaradi. <span class="src">— Zumar, 21</span></p>
  <p>Toza yomg'ir bilan buloq suvining ta'mi nega boshqacha? Chunki buloq yo'lda topgan minerallarini olib keladi. Suv — ham taom, ham dasturxonchi, ham idish.</p>`},
 {lbl:D, h:"Raqamlar va sirlar", deep:true, html:`
  <p>Yuz gramm suvda 20 darajada 36 gramm osh tuzi eriydi, qaynoq suvda ham atigi 39 gramm. Shakar esa 20 darajada 200 gramm, 100 darajada deyarli 490 gramm! Shuning uchun novvotni shakardan sovitib olish mumkin, tuzni esa bug'latib olish kerak.</p>
  <p>«Suvda hech narsa erimaydi» deb o'ylangan narsalar ham ozgina eriydi, hatto shisha ham. Mutlaq toza suv tabiatda uchramaydi. U tuzsiz, ta'msiz va elektr tokini deyarli o'tkazmaydi. Tokni aslida unda erigan ionlar o'tkazadi, shuning uchun oddiy ho'l qo'l bilan rozetkaga tegish xavfli.</p>
  <p>Dengizda har kilogramm suvda o'rtacha 35 gramm tuz bor. Butun okeandagi tuzni quritib, quruqlikka teng yoysak, qalinligi yuz metrdan oshadi. Uning hammasini daryolar million-million yillar davomida toshlardan eritib keltirgan.</p>`},
 {lbl:X, h:"Hammaga yetgan rahmat", html:`
  <p>Shakar yo'qolmagan, u suv zarralari orasiga tarqalgan edi. Suv har bir ionni alohida o'rab oladi va kerakli joyga eltadi. Ortig'i esa vaqti kelsa, go'zal kristall bo'lib qaytadi.</p>
  <p>Bir chimdim tuz solingan qozonning har bir tomchisida tuz bor. Rahmati ham shunday, hech bir tomchini quruq qoldirmagan Zotning ismi:</p>
  ${NM(14)}
  ${AR("وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ")}
  <p><b>Ma'nosi:</b> Rahmatim hamma narsani qamrab olgan. <span class="src">— A'rof, 156</span></p>
  <p>Bugun choyga shakar solsangiz, qoshiqni bir lahza to'xtatib, oxirgi donaning g'oyib bo'lishini kuzating. Ko'rinmay qolish yo'q bo'lish degani emas.</p>`}
 ],
 quiz:[
  {q:"Tuz suvda eriganda nima bo'ladi?", o:["Yo'q bo'lib ketadi","Suv molekulalari uning ionlarini o'rab, tarqatadi","Gazga aylanadi","Suvga aylanadi"], a:1},
  {q:"Yog' nega suvda erimaydi?", o:["Juda og'ir","Molekulasi qutbsiz, suvga o'xshamaydi","Issiq emas","Rangi boshqa"], a:1},
  {q:"Kislorod qaysi suvda ko'proq eriydi?", o:["Sovuq","Iliq","Qaynoq","Farqi yo'q"], a:0},
  {q:"Yirik novvot kristali olish uchun nima kerak?", o:["Tez muzlatish","Sekin sovitish va tayanch (ip)","Ko'p aralashtirish","Tuz qo'shish"], a:1},
  {q:"«Rahmatim hamma narsani qamrab olgan» — qaysi sura?", o:["A'rof","Zumar","Rahmon","Hijr"], a:0}],
 think:"Hayotingizda ko'rinmaydigan, lekin hamma joyga «erib ketgan» yaxshilik bormi? Masalan, onangizning duosi. Yozing."
};
E[14]={ sim:{after:1,id:'kSolve'}, share:{quote:"Ko'rinmay qolish yo'q bo'lish degani emas. Choydagi shakar kabi.", ar:"وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ", mean:"«Rahmatim hamma narsani qamrab olgan» — A'rof, 156"} };

// ================= 15-dars =================
L[15]={ title:"Kislota va ishqor", parts:[
 {lbl:B1, h:"Rang o'zgartiradigan karam", html:`
  <p>Qizil karamni to'g'rab, ustiga qaynoq suv quying. Bir ozdan keyin binafsharang suv tayyor. Uni uchta stakanga bo'ling. Birinchisiga limon tomizing: suv <b>qip-qizil</b> bo'ladi. Ikkinchisiga ozgina choy sodasi soling: <b>ko'k-yashil</b>. Uchinchisi binafshaligicha qoladi.</p>
  <p>Endi qizil stakan bilan yashil stakanni bir-biriga quying. Ko'pirib, gaz chiqadi va rang yana binafshaga qaytadi. Go'yo ikki janjalkash uchrashib, ikkalasi ham tinchlandi. Limonda nima bor edi, sodada nima?</p>`},
 {lbl:KI, h:"Beruvchi va oluvchi", html:`
  <p>Vodorod atomi bitta proton va bitta elektrondan iborat. Elektronini yo'qotsa, yalang'och <b>proton</b> qoladi: H⁺. <b>Kislota</b> — suvga shu protonni beradigan modda. Nordon ta'm aynan shundan: limon, sirka, qatiq, olma. <b>Ishqor</b> (asos) esa protonni biriktirib oladigan yoki suvda OH⁻ hosil qiladigan modda. U taxir, qo'lda sovundek silliq seziladi: soda, sovun, ohak, o'choq kuli. «Ishqor» so'zining ilmiy nomi — «alkali» ham arabcha «al-qaliy»dan, ya'ni kuldan.</p>
  <p>Ular uchrashsa, eng sodda va eng chiroyli reaksiyalardan biri bo'ladi:</p>
  <div class="formula">H⁺ + OH⁻ → H₂O</div>
  <p>Kuydiruvchi ikki narsadan <b>suv</b> chiqdi! Bu <b>neytrallanish</b> deyiladi, qolgan qismlari esa tuz hosil qiladi. Quyidagi tajribada karam suviga tomchilab kislota va ishqor qo'shib, ularni tenglashtiring.</p>`},
 {lbl:KI, h:"Oshqozondan dalagacha", html:`
  <p>Oshqozoningiz har kuni bir-ikki litr shira ajratadi, unda metallni ham yemira oladigan xlorid kislota bor (${BL(21,"hazm darsi")}). U oziqni parchalaydi va mikroblarni o'ldiradi. Devorini esa shilliq parda va ishqoriy modda saqlab turadi. Jig'ildon qaynaganda ichiladigan ko'p dorilar oddiy neytrallovchi ishqorlardir.</p>
  <p>Dehqon nordon tuproqqa ohak sochadi. Choynakdagi cho'kindini (nakip) limon kislotasi eritadi. Xamirga qatiq va soda birga solinsa, gaz chiqib, uni ko'taradi. Oshxonangizda kislota va ishqor har kuni uchrashadi.</p>
  <p class="note">Xavfsizlik: kuchli kislotani suyultirganda doim <b>kislotani suvga</b> sekin quyiladi, hech qachon teskari emas: aks holda qizib sachraydi. Teri yoki ko'zga kislota yo ishqor tegsa, neytrallashga urinmang, darhol kamida 20 daqiqa oqar suvda yuvib, shifokorga boring. Quvur tozalagichlar (ishqor) ko'z uchun ayniqsa xavfli, bolalardan yashiring.</p>`},
 {lbl:CH, h:"Adovatni suvga aylantirish", html:`
  <p>Kimyoda kislotaga yana kislota qo'shsangiz, u yanada kuchayadi. Uni tinchitadigan narsa — <b>qarama-qarshi</b> xossali modda. Odamlar orasida ham shunday tajriba bor: baqirgan odamga baqirsangiz, ovoz ikki baravar bo'ladi.</p>
  <p>Qur'on yomonlikka yaxshilik bilan javob berishni aytadi va natijasini ham bildiradi:</p>
  ${AR("وَلَا تَسْتَوِي الْحَسَنَةُ وَلَا السَّيِّئَةُ ۚ ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ فَإِذَا الَّذِي بَيْنَكَ وَبَيْنَهُ عَدَاوَةٌ كَأَنَّهُ وَلِيٌّ حَمِيمٌ")}
  <p><b>Ma'nosi:</b> Yaxshilik bilan yomonlik teng bo'lmaydi. Sen (yomonlikni) eng go'zal narsa bilan qaytar. Shunda sen bilan orangda adovat bo'lgan kishi go'yo yaqin do'stdek bo'lib qoladi. <span class="src">— Fussilat, 34</span></p>
  <p>Keyingi oyat bunga faqat sabrlilar erishishini aytadi. Neytrallash ham tomchilab qilinadi: shoshib, hammasini birdan quysangiz, idish toshib ketadi.</p>`},
 {lbl:D, h:"Kuchli va kuchsiz", deep:true, html:`
  <p>Kislotaning <b>kuchi</b> va <b>quyuqligi</b> boshqa-boshqa narsa. Xlorid kislota suvda deyarli butunlay ionlarga ajraladi — kuchli. Sirka kislotasining esa yuz molekulasidan bittasi, xolos — kuchsiz. Shuning uchun suyultirilgan sirkani salatga solamiz, xlorid kislotani esa yo'q.</p>
  <p>Kislotalarni ilk bor tizimli olib, ishlatganlar orasida musulmon kimyogarlar bor: Jobir ibn Hayyonga nisbat berilgan asarlarda sirkani haydash yo'li bilan quyuqlashtirish tasvirlangan. Tog' jinslaridan olinadigan kuchli kislotalar keyingi asrlarda, ularning ishini davom ettirgan alkimyogarlar tomonidan mukammallashgan.</p>
  <p>Karamning rangi <b>antotsian</b> degan moddadan. U gulko'zada ham, qora uzumda ham, gilosda ham bor. Proton qo'shilsa, molekulaning shakli ozgina o'zgaradi va u boshqa rang nurni yutadi. Bunday moddalar <b>indikator</b> deyiladi.</p>`},
 {lbl:X, h:"Izini ham qoldirmay", html:`
  <p>Karam suvi bizga ko'rinmas protonlarni ko'rsatdi. Kislota beradi, ishqor oladi, ikkovi uchrashib suv bo'ladi. Achchiq va o'tkirdan tinch va tiniq narsa chiqadi.</p>
  <p>Neytrallanishdan keyin kislotadan iz ham qolmaydi. Gunohni ham shunday, izini qoldirmay o'chiradigan Zotning ismi:</p>
  ${NM(15)}
  <p>Oisha onamiz (roziyallohu anho) Qadr kechasini topsa, nima deb duo qilishni so'raganda, Payg'ambarimiz (sollallohu alayhi vasallam) shunday o'rgatganlar:</p>
  ${AR("اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي")}
  <p><b>Ma'nosi:</b> Allohim, Sen afv etuvchisan, afvni yaxshi ko'rasan, meni ham afv et. <span class="src">— Ibn Moja, 3850</span></p>
  <p>Bugun kimningdir o'tkir so'ziga bir tomchi yumshoq javob qo'shib ko'ring va «rang» qanday o'zgarishini kuzating.</p>`}
 ],
 quiz:[
  {q:"Kislota suvda nima beradi?", o:["Proton (H⁺)","Kislorod","Tuz","Elektron"], a:0},
  {q:"H⁺ + OH⁻ → ?", o:["Tuz","Suv","Gaz","Kislota"], a:1},
  {q:"Kuchli kislotani suyultirganda qanday qilinadi?", o:["Suvni kislotaga quyiladi","Kislotani suvga sekin quyiladi","Farqi yo'q","Avval qizdiriladi"], a:1},
  {q:"Ko'zga ishqor tegsa birinchi nima qilinadi?", o:["Limon tomiziladi","Kamida 20 daqiqa oqar suvda yuviladi","Ko'z ishqalanadi","Bog'lab qo'yiladi"], a:1},
  {q:"«Yomonlikni eng go'zal narsa bilan qaytar» — qaysi oyat?", o:["Fussilat, 34","Zumar, 21","A'rof, 156","Tavba, 104"], a:0}],
 think:"Kim bilandir orangizdagi «nordonlik»ni qaysi bir yaxshi ish neytrallashi mumkin? Bitta aniq qadam yozing."
};
E[15]={ sim:{after:1,id:'kNeutral'}, share:{quote:"Kislotani kislota emas, unga qarama-qarshi narsa tinchitadi. Adovatni ham.", ar:"ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ", mean:"«Yomonlikni eng go'zal narsa bilan qaytar» — Fussilat, 34"} };

// ================= 16-dars =================
L[16]={ title:"pH — nordonlik o'lchovi", parts:[
 {lbl:B1, h:"Zavoddagi muammo", html:`
  <p>1909-yil, Kopengagen. Kimyogar Soren Sorensen fermentlar bilan ishlaydi va qiynaladi: eritmaning nordonligi ozgina o'zgarsa, ferment ishdan chiqadi. Nordonlikni yozish esa azob. Toza suvda bir litrda 0,0000001 mol proton, limonda 0,01 mol. Nollarni sanab charchagan olim oddiy yo'l topdi: <b>nollar sonini</b> yozib qo'ysa-chi?</p>
  <p>Shunday qilib, limon — 2, toza suv — 7. Shampun idishida, hovuz bo'yida, tahlil varag'ida ko'rgan <b>pH</b> belgisi shu kuni tug'ildi.</p>`},
 {lbl:KI, h:"Bir qadam — o'n baravar", html:`
  <p>Shkala odatda 0 dan 14 gacha. <b>7 — neytral</b>, undan past — nordon (kislotali), yuqori — ishqoriy. Diqqat: pH qancha <b>kichik</b> bo'lsa, proton shuncha <b>ko'p</b>. Va eng muhimi, har bir qadam <b>o'n baravar</b> farqni bildiradi. pH 5 li suyuqlik pH 7 dan ikki marta emas, <b>yuz marta</b> nordonroq. pH 2 esa yuz ming marta.</p>
  <p>Zilzila va tovush shkalasi ham shunday tuzilgan (${FZ(17,"tovush va eshitish")} darsini eslang). Bunday shkalani logarifmik deyiladi: u juda katta farqlarni qo'lga sig'adigan songa aylantiradi. Quyida shkala bo'ylab yurib, tanish narsalar qayerda turishini ko'ring.</p>`},
 {lbl:KI, h:"Tanadagi pH xaritasi", html:`
  <p>Tanangiz bitta pH da emas, har bir joyda o'z me'yorida ishlaydi. Oshqozonda 1,5–3,5: ferment pepsin aynan shunda chaqqon. Bir necha santimetr narida, ichakda esa 8 atrofida, va u yerda boshqa fermentlar ishlaydi. Terida 5 ga yaqin yengil nordon parda bor, u mikroblarga yoqmaydi. Qonda 7,35–7,45, va bu haqda 19-darsda alohida gaplashamiz.</p>
  <p>Og'izda esa kurash boradi. Shirinlikdan keyin bakteriyalar kislota ishlab chiqaradi. pH taxminan 5,5 dan tushsa, tish emali eriy boshlaydi. So'lak uni yarim soatcha ichida qaytaradi va emalni tiklaydi. Demak, tishga zarar shirinlikning miqdoridan ham ko'ra <b>necha marta</b> yeyilganiga bog'liq. Nordon narsa ichgach, darhol emas, yarim soatdan keyin tish yuving: yumshagan emalni qirib tashlamang.</p>
  <p>Gortenziya guli nordon tuproqda ko'k, ishqoriyda pushti ochiladi. Bir tup, bir urug' — faqat pH boshqa.</p>`},
 {lbl:CH, h:"Har narsaning qadri bor", html:`
  <p>Bitta umumiy «eng yaxshi pH» yo'q. Oshqozonga ma'qul nordonlik qonda bo'lsa, odam bir necha daqiqada halok bo'ladi. Qonga ma'quli oshqozonda bo'lsa, ovqat hazm bo'lmaydi. Me'yor — hamma joyda bir xil son emas, har joyning <b>o'ziga yarashig'i</b>.</p>
  ${AR("قَدْ جَعَلَ اللَّهُ لِكُلِّ شَيْءٍ قَدْرًا")}
  <p><b>Ma'nosi:</b> Alloh har bir narsaga o'lchov (miqdor) belgilab qo'ygan. <span class="src">— Taloq, 3</span></p>
  <p>Bu oyat taloq kabi og'ir oilaviy sinov haqida, taqvo va tavakkul ta'rifidan keyin keladi: qiyinchilikning ham o'lchovi va muddati bor. Kimyogar moddalarda ko'rgan narsani mo'min o'z kunlarida ham ko'radi.</p>
  <p class="note">Ehtiyot bo'ling: «ishqoriy suv yoki parhez qonni ishqoriy qilib, kasallikni davolaydi» degan reklamalarga dalil yo'q. Qon pH ini ovqat emas, o'pka va buyrak boshqaradi.</p>`},
 {lbl:D, h:"Hisob va asboblar", deep:true, html:`
  <p>Aniq ta'rif: pH = −lg[H⁺]. [H⁺] = 0,001 mol/l bo'lsa, pH = 3. Toza suvda 25 darajada har 550 millionga yaqin molekuladan bittasi H⁺ va OH⁻ ga ajralgan bo'ladi. Shu mitti ulush pH 7 ni beradi.</p>
  <p>pH ni uch yo'l bilan o'lchaydi: rang beruvchi qog'oz (lakmus lishaynikdan olinadi), eritma-indikator va shisha elektrodli asbob. Oxirgisi 0,01 aniqlikda ko'rsatadi.</p>
  <p>Shkala 0 va 14 da tugamaydi: juda quyuq kislotalarda manfiy pH ham bo'lishi mumkin. Toza yomg'ir ham 7 emas, 5,6 atrofida, chunki havodagi karbonat angidrid unda erib, kuchsiz kislota hosil qiladi. Ko'mir va mazut tutunidagi oltingugurt oksidi esa uni 4 gacha tushirishi mumkin: bu «kislotali yomg'ir», u o'rmon va marmarni yemiradi.</p>`},
 {lbl:X, h:"Tarozi Kimning qo'lida", html:`
  <p>Nollarni sanashdan charchagan olim bizga oddiy raqam qoldirdi. Har qadam o'n baravar, har a'zoning o'z o'rni, har o'rinning o'z me'yori.</p>
  <p>Birini tushirib, birini ko'tarib, olamni o'lchovda ushlab turgan Zotning ismlari:</p>
  ${NM(16)}
  <p>Abu Muso (roziyallohu anhu) rivoyat qilgan hadisda bunday deyiladi:</p>
  ${AR("إِنَّ اللَّهَ لَا يَنَامُ وَلَا يَنْبَغِي لَهُ أَنْ يَنَامَ يَخْفِضُ الْقِسْطَ وَيَرْفَعُهُ")}
  <p><b>Ma'nosi:</b> Albatta, Alloh uxlamaydi va uxlash Unga loyiq emas. U o'lchovni tushiradi va ko'taradi. <span class="src">— Muslim, 179</span></p>
  <p>Siz uxlayotganda ham qoningizdagi pH yuzdan bir aniqlikda ushlab turiladi. Bugun yotishdan oldin shuni bir eslang.</p>`}
 ],
 quiz:[
  {q:"pH 7 qanday muhit?", o:["Kuchli nordon","Neytral","Kuchli ishqoriy","Sho'r"], a:1},
  {q:"pH 4 li suyuqlik pH 6 dan necha marta nordonroq?", o:["2","10","100","1000"], a:2},
  {q:"Tish emali taxminan qaysi pH dan pastda eriy boshlaydi?", o:["9","7,4","5,5","2"], a:2},
  {q:"Toza yomg'irning pH i nega 7 emas?", o:["Chang tufayli","Havodagi karbonat angidrid erigani uchun","Sovuq bo'lgani uchun","Tuz bo'lgani uchun"], a:1},
  {q:"«Alloh har bir narsaga o'lchov belgilab qo'ygan» — qaysi sura?", o:["Taloq","Fussilat","Hijr","Zumar"], a:0}],
 think:"Sizning hayotingizda qaysi narsaning me'yori buzilgan: ko'pmi yoki kammi? Qayta me'yorga keltirish uchun bir qadam yozing."
};
E[16]={ sim:{after:1,id:'kPh'}, share:{quote:"Oshqozonga foydali nordonlik qonga zahar. Me'yor — har narsaning o'z o'rni.", ar:"قَدْ جَعَلَ اللَّهُ لِكُلِّ شَيْءٍ قَدْرًا", mean:"«Alloh har bir narsaga o'lchov belgilab qo'ygan» — Taloq, 3"} };

// ================= 17-dars =================
L[17]={ title:"Tuzlar olami", parts:[
 {lbl:B1, h:"Mushak ranglari qayerdan?", html:`
  <p>Bayram oqshomi. Osmonda qizil gul ochildi, keyin yashil, keyin binafsha. Bolalar qichqiradi. Bu ranglar bo'yoq emas: bo'yoq u haroratda bir zumda kuyib ketardi. Bular — <b>tuzlar</b>. Qizil — stronsiy tuzi, yashil — bariy, sariq — oddiy osh tuzidagi natriy.</p>
  <p>«Tuz» deganda ko'z oldimizga bitta oq kukun keladi. Kimyogar uchun esa tuz — minglab a'zosi bor ulkan oila. Siz bugun ularning kamida o'ntasini ishlatdingiz.</p>`},
 {lbl:KI, h:"Tuz nima?", html:`
  <p>Oldingi darsda kislota va ishqor uchrashib, suv hosil qilganini ko'rdik. Ulardan qolgan qismlar — ishqorning metalli va kislotaning qoldig'i — birlashsa, <b>tuz</b> bo'ladi. Demak, tuz musbat va manfiy ionlardan tuzilgan modda. Ionlarni almashtirib, xohlagancha yangi tuz olasiz:</p>
  <ul><li><b>Kalsiy karbonat</b> CaCO₃ — ohaktosh, marmar, tuxum po'chog'i, bo'r, dur.</li><li><b>Natriy gidrokarbonat</b> NaHCO₃ — choy sodasi.</li><li><b>Kalsiy sulfat</b> CaSO₄ — gips: singan qo'lda ham, Buxoro ganchida ham.</li><li><b>Kaliy nitrat</b> KNO₃ — selitra, o'g'it.</li><li><b>Alyuminiy-kaliy sulfat</b> — achchiqtosh: bo'yoqchi matoga rang «ushlatadi», suvni tindiradi.</li><li><b>Mis sulfat</b> CuSO₄ — ko'k kuporos: bog'bon tok kasalligiga sepadi.</li></ul>
  <p>Har bir metall alangada o'z rangini beradi. Kimyogar noma'lum kukunning ichida nima borligini shu yo'l bilan biladi. O'zingiz ham sinab, «jinoyat»ni oching.</p>`},
 {lbl:KI, h:"Quyoshni yerdan turib o'qish", html:`
  <p>1859-yilda Robert Bunzen va Gustav Kirxgof alanga ranglarini shisha prizmadan o'tkazib, har bir elementning rang chiziqlari <b>barmoq izi</b>dek betakror ekanini ko'rishdi. So'ng Quyosh nuriga qarashdi va unda natriy izini topishdi. Shu usul bilan odam 150 million kilometr naridagi yulduzning tarkibini laboratoriyadan chiqmay bilib oldi (${FZ(20,"ranglar darsi")}).</p>
  <p>Tuzlar bizga juda yaqin ham. Asabingiz natriy va kaliy, suyagingiz kalsiy fosfat, qoningiz bikarbonat tuzlari bilan ishlaydi. Lekin joyini o'zgartirsa, tuz dushmanga aylanadi. Orol dengizi qurigan joydan har yili millionlab tonna tuzli chang ko'tariladi. Yer noto'g'ri sug'orilsa, suv bug'lanib, tuz yuzada qoladi va dala oqarib o'ladi. Dehqonlarimiz qishda sho'r yuvishi — kimyoviy davolash.</p>`},
 {lbl:CH, h:"Yerga sochilgan ranglar", html:`
  <p>Oz sonli ionlardan minglab tuz: biri suyakni qotiradi, biri xamirni ko'taradi, biri ko'k toshga rang beradi. Feruza, zumrad, yoqut — ularning rangi ham birikma ichidagi ozgina metalldan. Kimyogar nega ko'k ekanini tushuntiradi: elektron qaysi nurni yutishi hisoblanadi. Lekin foydali narsaning yana <b>chiroyli</b> ham bo'lishi — buni hisob talab qilmagan edi.</p>
  ${AR("وَمَا ذَرَأَ لَكُمْ فِي الْأَرْضِ مُخْتَلِفًا أَلْوَانُهُ ۗ إِنَّ فِي ذَٰلِكَ لَآيَةً لِّقَوْمٍ يَذَّكَّرُونَ")}
  <p><b>Ma'nosi:</b> Yerda siz uchun yaratgan turli rangdagi narsalarni ham (sizga bo'ysundirdi). Albatta, bunda eslatma oladigan qavm uchun belgi bor. <span class="src">— Nahl, 13</span></p>
  <p>Oyatda «rang» alohida aytilgan. U bezak emas, belgi: rangga qaragan odam rang beruvchini eslashi uchun.</p>`},
 {lbl:D, h:"Kristall suv va tuz yo'li", deep:true, html:`
  <p>Ko'k mis kuporosini qizdirsangiz, oqarib qoladi. Suv tomizsangiz, yana ko'karadi. Chunki uning kristallida har bir mis sulfatga beshta suv molekulasi bog'langan (CuSO₄ · 5H₂O), rang aynan shu tuzilishdan. Gipsning qotishi ham shunday: kukun suvni o'z kristalliga oladi va toshga aylanadi (25-dars).</p>
  <p>Tuz tarixda oltindek qadrlangan. Undan soliq olingan, uning uchun yo'llar ochilgan, u go'sht va baliqni saqlashning asosiy vositasi bo'lgan. Tuz bakteriyadan suvni tortib olib, uni ishdan chiqaradi: shu jarayon osmos deyiladi.</p>
  <p>Surxondaryodagi Xo'jaikon tog'ida tosh tuz g'orlari bor. U yerdagi havoda nafas kasalliklari bor odamlar dam oladi. Bu tog'lar qadimgi dengiz qurib qolganidan yodgor.</p>
  <p class="note">Xavfsizlik: mis kuporosi, bariy tuzlari va boshqa texnik tuzlar zaharli. «Tuz» so'zi yeyish mumkin degani emas. Mushakbozlik esa har yili ko'plab qo'l va ko'zni shikastlaydi.</p>`},
 {lbl:X, h:"So'ralmasdan berilgan", html:`
  <p>Mushak rangidan boshlab, Quyoshning tarkibigacha bordik. Kislota va ishqordan qolgan ikki ion — tuz: suyak, marmar, soda, gips, ko'k tosh.</p>
  <p>Suyagimizga kalsiy kerakligini biz so'ramagan edik. Toshga rang berishni ham hech kim iltimos qilmagan. So'ralmasdan oldin beruvchi Zotning ismi:</p>
  ${NM(17)}
  <p>Payg'ambarimiz (sollallohu alayhi vasallam) bir kishining shu ism bilan duo qilayotganini eshitib, u Allohning eng ulug' ismi bilan so'raganini aytganlar. Duosida shunday so'zlar bor edi:</p>
  ${AR("لَا إِلَهَ إِلَّا أَنْتَ الْمَنَّانُ بَدِيعُ السَّمَاوَاتِ وَالْأَرْضِ")}
  <p><b>Ma'nosi:</b> Sendan o'zga iloh yo'q, Sen Mannonsan, osmonlar va yerning tengsiz yaratuvchisisan. <span class="src">— Abu Dovud, 1495</span></p>
  <p>Bugun qo'lingizga bir tosh yoki uzuk ko'zini oling. Uning rangi haqida bir daqiqa o'ylang.</p>`}
 ],
 quiz:[
  {q:"Kimyoda tuz nima?", o:["Faqat osh tuzi","Musbat va manfiy ionlardan tuzilgan modda","Har qanday oq kukun","Sho'r suyuqlik"], a:1},
  {q:"Natriy tuzlari alangani qaysi rangga bo'yaydi?", o:["Qizil","Yashil","Sariq","Binafsha"], a:2},
  {q:"Tuxum po'chog'i, marmar va bo'r qaysi moddadan?", o:["Kalsiy karbonat","Osh tuzi","Mis sulfat","Gips"], a:0},
  {q:"Olimlar Quyoshda natriy borligini qanday bilgan?", o:["Namuna olib kelib","Nurining rang chiziqlaridan","Taxmin qilib","Haroratidan"], a:1},
  {q:"«Yerda siz uchun yaratgan turli rangdagi narsalar…» — qaysi oyat?", o:["Nahl, 13","Zumar, 21","Rum, 22","Taloq, 3"], a:0}],
 think:"So'ramasdan olgan beshta ne'matingizni yozing. Ulardan qaysi biriga hech shukr qilmagan ekansiz?"
};
E[17]={ sim:{after:1,id:'kFlame'}, share:{quote:"Suyagimizga kalsiy kerakligini biz so'ramagan edik. So'ralmasdan berilgan.", ar:"وَمَا ذَرَأَ لَكُمْ فِي الْأَرْضِ مُخْتَلِفًا أَلْوَانُهُ", mean:"«Yerda siz uchun yaratgan turli rangdagi narsalar…» — Nahl, 13"} };

// ================= 18-dars =================
L[18]={ title:"Suvni tozalash", parts:[
 {lbl:B1, h:"Sinmagan nasos dastasi", html:`
  <p>1854-yil avgusti, London. Bir ko'chada o'n kun ichida besh yuzdan ortiq odam vabodan o'ldi. Shifokorlar «yomon havodan» der edi. Jon Snou ismli tabib esa xaritani olib, har bir o'lim bo'lgan uyga chiziqcha qo'ydi. Chiziqchalar bitta nuqta atrofida to'plandi: Brod-stritdagi <b>suv nasosi</b>.</p>
  <p>U amaldorlarni ko'ndirib, nasos dastasini yechtirib oldi. Keyin ma'lum bo'ldiki, quduq yonidagi chuqurdan oqova sizib o'tgan. Suv tiniq edi, hidsiz edi, hatto mazali edi. Va o'ldirar edi. <b>Tiniq — toza degani emas.</b></p>`},
 {lbl:KI, h:"Loyqadan jo'mrakkacha", html:`
  <p>Bugungi suv inshooti to'rt qadamda ishlaydi va har biri siz bilgan kimyo:</p>
  <ul><li><b>Tindirish.</b> Loy zarralari bir xil zaryadli, bir-birini itaradi va cho'kmaydi. Suvga achchiqtoshga o'xshash alyuminiy tuzi qo'shiladi. U zaryadni so'ndiradi, zarralar yopishib, «paxta»dek parchaga aylanadi va cho'kadi.</li><li><b>Filtrlash.</b> Suv qum va ko'mir qatlamidan o'tadi. Ko'mirning g'ovak yuzasi hid va zaharli moddalarni ushlab qoladi.</li><li><b>Zararsizlantirish.</b> Ozgina xlor, ozon yoki ultrabinafsha nur ko'rinmas mikroblarni o'ldiradi.</li><li><b>Yo'lni qo'riqlash.</b> Oz miqdorda qolgan xlor suvni quvurda ham himoya qiladi. Jo'mrakdagi yengil hid shundan.</li></ul>
  <p>Endi loyqa ariq suvini o'zingiz tozalang. Tartibga e'tibor bering: adashsangiz, natija chiqmaydi.</p>`},
 {lbl:KI, h:"Uydagi suv", html:`
  <p>Ko'rdingizmi, tiniq bo'lib qolgan suvda ham mikrob bor edi. Shuning uchun shubhali suvni <b>qaynating</b>: to'liq qaynaganidan keyin kamida bir daqiqa, baland tog'da uch daqiqa. Bu mikroblarni o'ldiradi. Lekin tuz, nitrat yoki og'ir metallni qaynatish yo'qotmaydi, aksincha, suv bug'lanib, ular quyuqlashadi. Ularga teskari osmos filtri kerak.</p>
  <p>Choynakdagi oq qatlam — kalsiy va magniy tuzlari. Bunday suv <b>qattiq</b> deyiladi. U sog'liqqa xavfli emas, lekin sovun kam ko'piradi va isitgich tez ishdan chiqadi. Limon kislotasi solib qaynatsangiz, qatlam erib ketadi: 15-darsdagi neytrallanish.</p>
  <p>Dunyoda ikki milliarddan ortiq odamning uyida xavfsiz ichimlik suvi yo'q. Suvni xlorlash insoniyat umrini eng ko'p uzaytirgan kashfiyotlardan biri hisoblanadi, garchi u hech kimga ko'rinmasa ham.</p>`},
 {lbl:CH, h:"Ko'pik ketadi, foydalisi qoladi", html:`
  <p>Tindirgich ustida ko'pik va xas suzadi, tubida loy yotadi, o'rtadan toza suv olinadi. Buni ko'rgan odamning yodiga Qur'ondagi eng ta'sirli misollardan biri keladi. Unda ikki tozalash yonma-yon keltirilgan: selning ko'pigi va olovda eritilgan ma'dan ko'pigi. So'ng xulosa:</p>
  ${AR("فَأَمَّا الزَّبَدُ فَيَذْهَبُ جُفَاءً ۖ وَأَمَّا مَا يَنفَعُ النَّاسَ فَيَمْكُثُ فِي الْأَرْضِ ۚ كَذَٰلِكَ يَضْرِبُ اللَّهُ الْأَمْثَالَ")}
  <p><b>Ma'nosi:</b> Ko'pik behuda ketadi. Odamlarga foyda beradigan narsa esa yerda qoladi. Alloh misollarni shunday keltiradi. <span class="src">— Ra'd, 17</span></p>
  <p>Bu misol haq va botil haqida. Botil ko'pikdek yuzada, ko'zga ko'rinib, shovqin solib turadi, lekin og'irligi yo'q. Haq esa jim, chuqurda va qoladi. Internetdagi shov-shuvni o'qiyotganda shu oyatni eslang.</p>`},
 {lbl:D, h:"Dengizdan ichimlik suvi", deep:true, html:`
  <p>Tuzli suvni mitti teshikli parda orqali qattiq bosim bilan itarsangiz, suv o'tadi, tuz ionlari qoladi. Bu — <b>teskari osmos</b>. Shu yo'l bilan bir kubometr dengiz suvini tozalash uchun taxminan 3 kilovatt-soat energiya ketadi. Ko'rfaz mamlakatlarida ichimlik suvining katta qismi shunday olinadi.</p>
  <p>Hujayralaringiz esa bundan ustun usulni biladi: membranasida <b>akvaporin</b> degan oqsil naychalar bor. Bitta naychadan soniyasiga uch milliardga yaqin suv molekulasi o'tadi, lekin birorta proton ham o'tkazilmaydi. Buni topgan Piter Agre 2003-yilda Nobel mukofotini oldi.</p>
  <p>Payg'ambarimiz (sollallohu alayhi vasallam) bir mudd — kaftga ikki hovuch, 0,7 litr atrofidagi suv bilan tahorat qilganlar (Buxoriy, 201). Ochiq jo'mrak esa bir daqiqada 6–10 litr oqizadi.</p>`},
 {lbl:X, h:"Pok va poklovchi", html:`
  <p>Bitta xarita vaboning yo'lini ko'rsatdi. Tiniqlik aldashi mumkin. Tozalash esa bosqichma-bosqich: og'iri cho'kadi, maydasi filtrda qoladi, ko'rinmasi zararsizlanadi.</p>
  <p>Suvga poklash vazifasini bergan Zot O'zi ham pok va pokni sevadi:</p>
  ${NM(18)}
  ${AR("إِنَّ اللَّهَ طَيِّبٌ لَا يَقْبَلُ إِلَّا طَيِّبًا")}
  <p><b>Ma'nosi:</b> Albatta, Alloh pokdir va faqat pokni qabul qiladi. <span class="src">— Muslim, 1015</span></p>
  <p>Hadis davomida harom yeb-ichgan odamning duosi haqida ogohlantiriladi. Topgan daromadimizni ham vaqti-vaqti bilan «filtr»dan o'tkazib turish kerak. Bugungi tahoratda jo'mrakni yarmigacha oching.</p>`}
 ],
 quiz:[
  {q:"Jon Snou vabo manbasini qanday topdi?", o:["Mikroskop bilan","O'limlarni xaritaga tushirib","Taxmin qilib","Suvni tatib"], a:1},
  {q:"Loyqa suvga alyuminiy tuzi nega qo'shiladi?", o:["Ta'm berish uchun","Loy zarralarini yopishtirib, cho'ktirish uchun","Mikrobni o'ldirish uchun","Rang uchun"], a:1},
  {q:"Qaynatish nimani yo'qotmaydi?", o:["Mikroblarni","Tuz va og'ir metallarni","Viruslarni","Parazitlarni"], a:1},
  {q:"Choynakdagi oq qatlamni nima eritadi?", o:["Shakar","Limon kislotasi","Yog'","Osh tuzi"], a:1},
  {q:"«Ko'pik behuda ketadi, odamlarga foydali narsa yerda qoladi» — qaysi oyat?", o:["Ra'd, 17","Nahl, 13","Furqon, 48","Zumar, 21"], a:0}],
 think:"Bugun eshitgan yoki o'qigan gaplaringizdan qaysi biri «ko'pik», qaysi biri «yerda qoladigan» edi?"
};
E[18]={ sim:{after:1,id:'kFilter'}, share:{quote:"Tiniq — toza degani emas. Shovqinli — haq degani emas.", ar:"فَأَمَّا الزَّبَدُ فَيَذْهَبُ جُفَاءً", mean:"«Ko'pik behuda ketadi» — Ra'd, 17"} };

// ================= 19-dars =================
L[19]={ title:"Dengiz va qon: buferlar", parts:[
 {lbl:B1, h:"Bir stakan kola va qoningiz", html:`
  <p>Koladagi pH 2,5 atrofida — sirkadek nordon. Bir stakanini ichdingiz. Oddiy suvga shuncha kislota quyilganida, u darrov nordonlashib ketardi. Endi yarim soatdan keyin qoningizni tekshirsak-chi? pH: <b>7,40</b>. Kechagidek, o'tgan yilgidek.</p>
  <p>Yugurganda mushaklaringiz sut kislotasi chiqaradi, har nafasda karbonat angidrid — u ham kislota — qonga quyiladi. Kun davomida tanangiz o'n besh mingdan ortiq millimol kislota hosil qiladi. Shunda ham qon qimirlamaydi. Uni kim ushlab turibdi?</p>`},
 {lbl:KI, h:"Kimyoviy yostiq", html:`
  <p>Qonda doim yonma-yon ikki modda turadi: <b>bikarbonat</b> (HCO₃⁻) va <b>karbonat kislota</b> (H₂CO₃). Kislota kelsa, bikarbonat protonni ushlab oladi. Ishqor kelsa, karbonat kislota proton beradi. Bir qo'li oladi, bir qo'li beradi:</p>
  <div class="formula">CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻</div>
  <p>Zarbani shunday yumshatadigan juftlik <b>bufer</b> deyiladi, xuddi mashina bamperi kabi. 12-darsdagi muvozanatni eslang: bu o'sha, faqat hayot xizmatida. Eng ajoyibi: o'ng tomoni qonda, chap tomoni esa <b>nafasda</b>. Ortiqcha kislota karbonat angidridga aylanadi va siz uni shunchaki <b>puflab chiqarasiz</b>.</p>
  <p>Tajribada oddiy suvga va qonga bir xil tomchilab kislota qo'shing. Farq o'zi gapiradi.</p>`},
 {lbl:KI, h:"Uch qavatli qo'riqchi", html:`
  <p>Suv birinchi tomchidayoq qulab tushdi, qon esa deyarli qimirlamadi. Lekin buferning ham zaxirasi cheksiz emas, shuning uchun uch qavat himoya bor. <b>Bufer</b> soniyada ishlaydi. <b>O'pka</b> daqiqalarda: qon ozgina nordonlashsa, miya nafasni tezlashtiradi. Yugurgandan keyin hansirashingizning asosiy sababi kislorod yetishmasligi emas, karbonat angidridni chiqarish. <b>Buyrak</b> esa soatlar va kunlarda ortiqcha kislotani siydikka chiqarib, bikarbonat zaxirasini tiklaydi (${BL(22,"jigar va buyrak")} darsi).</p>
  <p>Me'yor 7,35–7,45. pH 6,8 dan tushsa yoki 7,8 dan oshsa, odatda hayot to'xtaydi. Butun umringiz shu tor yo'lakda o'tadi, siz esa buni bilmaysiz ham.</p>
  <p>Dengizning ham xuddi shunday buferi bor va u ham karbonatlar bilan ishlaydi: pH 8,1 atrofida. Lekin havodagi karbonat angidrid ko'payib, sanoat davridan beri dengizdagi protonlar soni 30 foizga yaqin oshdi. Marjon va chig'anoqlarga po'choq qurish qiyinlashmoqda.</p>`},
 {lbl:CH, h:"Oradagi to'siq", html:`
  <p>Qon ham sho'r, dengiz ham sho'r. Lekin dengiz suvida tuz qondagidan to'rt baravarcha ko'p. Shuning uchun dengiz suvini ichgan odam chanqog'ini bosmaydi, aksincha, suvsizlanadi: buyrak tuzni chiqarish uchun ichilganidan ham ko'p suv sarflaydi. Hujayra pardasi ichkari va tashqari suyuqlikni ajratib turadi: ikki «dengiz» yonma-yon, bir-biriga o'tib ketmaydi.</p>
  <p>Qur'on ikki dengiz va ular orasidagi to'siq haqida shunday deydi:</p>
  ${AR("مَرَجَ الْبَحْرَيْنِ يَلْتَقِيَانِ ۝ بَيْنَهُمَا بَرْزَخٌ لَّا يَبْغِيَانِ ۝ فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ")}
  <p><b>Ma'nosi:</b> U ikki dengizni qo'yib yubordi, ular uchrashadilar. Oralarida to'siq bor, haddan oshib ketmaydilar. Bas, Robbingizning qaysi ne'matlarini yolg'on deysiz? <span class="src">— Rahmon, 19–21</span></p>
  <p>Mufassirlar buni asosan daryo va dengiz suvi haqida deb izohlagan. Tuzliligi har xil suvlar uchrashgan joyda sekin aralashishi haqiqat, lekin oyatni hujayra pardasi yoki okeanshunoslikning «isboti» deb taqdim qilmaymiz. Bizga kerakli dars shu: <b>har narsaning haddi bor</b> va hayot shu had saqlangani uchun mumkin.</p>`},
 {lbl:D, h:"Fiziologik eritma", deep:true, html:`
  <p>Tomchilatib quyiladigan «fizrastvor» — 0,9 foizli osh tuzi eritmasi: bir litr suvda 9 gramm. Nega oddiy suv quyilmaydi? Toza suv tushsa, qon tanachalari suvni so'rib shishadi va yoriladi. Tuz ko'p bo'lsa, suvini yo'qotib burishadi. Faqat 0,9 foizda ular tinch turadi.</p>
  <p>Ich ketganda organizm suv bilan birga tuzni ham yo'qotadi. JSST tavsiya qilgan eritmada tuz, qand va suv aniq nisbatda: qand ichakda tuz va suvni o'zi bilan olib kiradi. Bu oddiy kukun (regidron turidagi) o'n millionlab bolaning hayotini saqlab qolgan. Uni uyda saqlang va qadoqdagi miqdorga qat'iy amal qiling.</p>
  <p>Buferning hisobi (Genderson–Xasselbax): pH = 6,1 + lg([HCO₃⁻] / [erigan CO₂]). Qonda bu nisbat 24 : 1,2 = 20 : 1, lg 20 = 1,3 va 6,1 + 1,3 = 7,4.</p>
  <p class="note">Nafas tez va chuqurlashib, og'izdan aseton hidi kelsa, odam lohas bo'lsa — bu diabetdagi xavfli kislotalanish belgisi bo'lishi mumkin. Darhol 103 ga qo'ng'iroq qiling.</p>`},
 {lbl:X, h:"To'suvchi va himoya qiluvchi", html:`
  <p>Kola pH ni siljita olmadi, chunki qoningizda ham oluvchi, ham beruvchi qo'riqchi bor. Dengiz ham shu qonunga tayanadi. Uchinchi bo'lim shu bilan tugadi.</p>
  <p>Ba'zan bizdan bir narsa to'sib qo'yiladi va biz xafa bo'lamiz. Holbuki, eng katta ne'matlarning yarmi — to'silgan zararlar. Beruvchi ham, to'suvchi ham bitta Zot:</p>
  ${NM(19)}
  <p>Payg'ambarimiz (sollallohu alayhi vasallam) har farz namozidan keyin shunday der edilar:</p>
  ${AR("اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ وَلَا مُعْطِيَ لِمَا مَنَعْتَ")}
  <p><b>Ma'nosi:</b> Allohim, Sen bergan narsani to'suvchi yo'q, Sen to'sgan narsani beruvchi yo'q. <span class="src">— Buxoriy, 844</span></p>
  <p>4-darsda Al-Mu'tiy — beruvchi ismini o'rgangan edik. Bugun juftini topdik. Chuqur nafas olib, chiqaring: hozirgina qoningizdagi ortiqcha kislotani chiqarib yubordingiz.</p>`}
 ],
 quiz:[
  {q:"Bufer nima qiladi?", o:["pH ni keskin oshiradi","pH o'zgarishini yumshatadi","Suvni bug'latadi","Rang beradi"], a:1},
  {q:"Qonning me'yordagi pH i qancha?", o:["6,8","7,0","7,35–7,45","8,1"], a:2},
  {q:"Yugurgandan keyin hansirashning asosiy sababi nima?", o:["Karbonat angidridni chiqarish","Issiqlik","Chanqoq","Tuz yetishmasligi"], a:0},
  {q:"Dengiz suvini ichsa nima bo'ladi?", o:["Chanqoq bosiladi","Odam yanada suvsizlanadi","Hech narsa","Qon tozalanadi"], a:1},
  {q:"«Oralarida to'siq bor, haddan oshib ketmaydilar» — qaysi oyat?", o:["Rahmon, 20","Ra'd, 17","Hijr, 19","Yunus, 61"], a:0}],
 think:"Bir paytlar sizdan «to'silgan», xafa qilgan, keyin esa yaxshi bo'lgan ekan deganingiz bormi?"
};
E[19]={ sim:{after:1,id:'kBuffer'}, share:{quote:"Eng katta ne'matlarning yarmi — bizdan to'silgan zararlar.", ar:"بَيْنَهُمَا بَرْزَخٌ لَّا يَبْغِيَانِ", mean:"«Oralarida to'siq bor, haddan oshib ketmaydilar» — Rahmon, 20"} };

Object.assign(KIM.KEY,{
 14:"Erish — yo'qolish emas: suv molekulalari moddani zarra-zarra o'rab, tarqatadi; o'xshash o'xshashni eritadi.",
 15:"Kislota proton beradi, ishqor oladi; ikkisi uchrashsa, suv va tuz hosil bo'ladi.",
 16:"pH protonlar miqdorini ko'rsatadi: 7 — neytral, har bir qadam o'n baravar farq.",
 17:"Tuz — musbat va manfiy ionlardan tuzilgan modda; suyak, marmar, soda va gips ham tuz.",
 18:"Tiniq suv toza degani emas: tindirish, filtrlash va zararsizlantirish birga kerak.",
 19:"Bufer kislota va ishqor zarbasini yumshatadi; qonning pH ini bufer, o'pka va buyrak birga ushlaydi."
});
KIM.SECSUM[2]="Uchinchi bo'limda suvga tushdik. Suv molekulasining mitti qutblari uni olamning eng buyuk tashuvchisiga aylantirgan: u toshdan taom olib, ildizga eltadi. Unda erigan kislota va ishqor uchrashib, yana suv bo'ladi. pH har joyning o'z me'yori borligini ko'rsatdi. Tuzlar yerni ham, suyakni ham, osmondagi mushakni ham bezadi. Tiniq ko'ringan suv o'ldirishi mumkinligini va uni qanday poklashni bildik. Oxirida esa qonimizdagi ko'rinmas qo'riqchini uchratdik. Rahmat, afv, o'lchov, in'om, poklik va himoya — bir tomchi suvning darslari. Keyingi bo'limda qo'limizga temir, oltin va loy olamiz.";

Object.assign(KIM.PLUS,{
 14:{qiyos:`<p>Erish — gavjum to'yda mehmonlarni birma-bir kutib olib, dasturxonlarga tarqatishga o'xshaydi. Hech kim yo'qolmadi, faqat bir joyda to'p bo'lib turmaydi. Kutubxonada kitoblar qutidan olinib, javonlarga terilganda ham shunday.</p><p><b>Qiyos qayerda tugaydi:</b> mezbon mehmonni tanlaydi va charchaydi. Suv molekulasi esa soniyada milliardlab marta joy almashtirib, bir xil qonun bilan xizmat qiladi.</p>`,
  masala:[
   {q:"100 g suvda 20 darajada 36 g tuz eriydi. 250 g suvga 100 g tuz solindi. Qancha tuz erimay qoladi?", a:"250 g suvda 36 × 2,5 = 90 g eriydi. 100 − 90 = 10 g qoladi."},
   {q:"200 g shakarli suvda 30 g shakar bor. Eritma necha foizli?", a:"30 ÷ 200 = 0,15, ya'ni 15 foiz."},
   {q:"Dengiz suvi 3,5 foizli. 2 kg suvda necha gramm tuz bor?", a:"2000 × 0,035 = 70 g."}]},
 15:{qiyos:`<p>Kislota — cho'ntagidan pul tarqatib yurgan odam, ishqor — qarzini yig'ayotgan odam. Ular uchrashsa, hisob nolga teng bo'ladi. Issiq va sovuq suvni aralashtirsangiz ham iliq chiqadi.</p><p><b>Qiyos qayerda tugaydi:</b> issiq va sovuq suv aralashganda yangi modda chiqmaydi. Kislota va ishqordan esa butunlay yangi narsa — suv va tuz tug'iladi.</p>`,
  masala:[
   {q:"Bir idishda 5 mol H⁺, ikkinchisida 3 mol OH⁻ bor. Aralashtirilsa, qaysi biri va qancha ortib qoladi?", a:"3 mol H⁺ neytrallanadi. 5 − 3 = 2 mol H⁺ ortadi: eritma kislotali."},
   {q:"HCl + NaOH → NaCl + H₂O. 40 g NaOH (1 mol) uchun necha gramm HCl (moli 36,5 g) kerak?", a:"1 molga 1 mol: 36,5 g."},
   {q:"9 foizli sirkadan 3 foizli tayyorlash uchun 100 ml sirkaga qancha suv qo'shiladi?", a:"3 marta suyultirish kerak: jami 300 ml, ya'ni 200 ml suv."}]},
 16:{qiyos:`<p>Uy raqami kabi: raqam kichik bo'lsa, markazga yaqin. pH da esa har bir «ko'cha» oldingisidan o'n baravar gavjum. Zilzila ballari ham, tovush detsibellari ham shunday: ozgina son — katta farq.</p><p><b>Qiyos qayerda tugaydi:</b> uy raqamlari kelishuv bilan qo'yiladi. pH ortida esa sanab bo'ladigan haqiqiy zarralar turadi.</p>`,
  masala:[
   {q:"pH 3 li sharbat pH 7 li suvdan necha marta nordonroq?", a:"4 qadam: 10 × 10 × 10 × 10 = 10 000 marta."},
   {q:"Eritmada [H⁺] = 0,00001 mol/l. pH qancha?", a:"10⁻⁵, demak pH = 5."},
   {q:"pH 2 li 1 litr eritmani toza suv bilan 10 litrga yetkazdik. Yangi pH qancha?", a:"10 marta suyuldi — bir qadam: pH 3."}]},
 17:{qiyos:`<p>Ionlar — ikki qator raqqos: bir qatordan istalgani ikkinchi qatordan istalgani bilan juft bo'la oladi. O'nta musbat va o'nta manfiydan yuzta juftlik chiqadi. Oshpaz ham bir necha masalliqdan o'nlab taom pishiradi.</p><p><b>Qiyos qayerda tugaydi:</b> raqqoslar juftini didiga qarab tanlaydi. Ionlarda esa zaryadlar hisobi teng chiqishi shart.</p>`,
  masala:[
   {q:"8 xil musbat va 6 xil manfiy ion bor. Nechta oddiy tuz hosil qilish mumkin?", a:"8 × 6 = 48 ta."},
   {q:"Kalsiy Ca²⁺, fosfat PO₄³⁻. Kalsiy fosfat formulasi qanday?", a:"Zaryadlar teng bo'lishi kerak: 3 × 2 = 2 × 3. Ca₃(PO₄)₂ — suyak minerali asosi."},
   {q:"100 g ohaktoshda 40 g kalsiy bor. Kunlik 1000 mg kalsiy uchun necha gramm toza CaCO₃ kerak?", a:"1 g kalsiy: 1 ÷ 0,4 = 2,5 g."}]},
 18:{qiyos:`<p>Suv tozalash — bug'doyni tozalashga o'xshaydi: avval xas shamolda uchiriladi, keyin katta tosh g'alvirda, mayda qum elakda ajraladi. Xabarni ham shunday tekshiramiz: kim aytdi, dalili bormi, boshqa manba tasdiqlaydimi?</p><p><b>Qiyos qayerda tugaydi:</b> bug'doydagi toshni ko'z ko'radi. Suvdagi eng xavfli narsa esa ko'rinmaydi, shuning uchun oxirgi qadamni tashlab bo'lmaydi.</p>`,
  masala:[
   {q:"Jo'mrakdan daqiqasiga 8 litr oqadi. 3 daqiqalik tahoratda jo'mrak ochiq tursa, qancha suv ketadi? 0,7 litr bilan solishtiring.", a:"8 × 3 = 24 litr. 24 ÷ 0,7 ≈ 34 marta ko'p."},
   {q:"Filtr har o'tishda loyning 90 foizini ushlaydi. Ikki marta o'tkazilsa, necha foizi qoladi?", a:"0,1 × 0,1 = 0,01, ya'ni 1 foiz."},
   {q:"1000 litr suvni 0,5 mg/l gacha xlorlash uchun necha mg xlor kerak?", a:"1000 × 0,5 = 500 mg, ya'ni yarim gramm."}]},
 19:{qiyos:`<p>Bufer — oiladagi vazmin odam: biri baqirsa yumshatadi, biri tushkun bo'lsa ko'taradi. Mashinadagi amortizator chuqurni ham, do'nglikni ham yutadi. Ombordagi zaxira ham talab oshsa beradi, kamaysa yig'adi.</p><p><b>Qiyos qayerda tugaydi:</b> vazmin odam ham bir kun charchaydi. Qon buferini esa o'pka va buyrak har daqiqada yangilab turadi.</p>`,
  masala:[
   {q:"1 litr fiziologik eritma uchun necha gramm tuz kerak (0,9%)?", a:"1000 × 0,009 = 9 g."},
   {q:"Qonda bikarbonat 24, erigan CO₂ 1,2 mmol/l. Nisbati nechta va pH qancha (lg 20 = 1,3)?", a:"24 ÷ 1,2 = 20. pH = 6,1 + 1,3 = 7,4."},
   {q:"Qon pH i 7,4 dan 7,1 ga tushdi. H⁺ taxminan necha marta ko'paydi (10^0,3 ≈ 2)?", a:"0,3 qadam ≈ 2 marta. Kichik songa o'xshaydi, lekin juda xavfli holat."}]}
});
Object.assign(BIB,{
  crcSol:"CRC Handbook of Chemistry and Physics — eruvchanlik, zichlik va issiqlik jadvallari.",
  sorensen:"S. P. L. Sørensen, pH tushunchasi, Carlsberg laboratoriyasi, 1909.",
  jobirK:"Jobir ibn Hayyonga nisbat berilgan asarlar to'plami (Corpus Jabirianum), IX–X asrlar.",
  bunsen:"R. Bunsen va G. Kirchhoff, spektral tahlil, 1859–1861.",
  orol:"Orol dengizi tubidan ko'tariladigan tuzli chang haqida: P. Micklin, «The Aral Sea Disaster», 2007.",
  snow:"J. Snow, «On the Mode of Communication of Cholera», 2-nashr, 1855.",
  whoWater:"JSST va YUNISEF, ichimlik suvi bo'yicha qo'shma hisobot (JMP); CDC, suvni qaynatish bo'yicha tavsiyalar.",
  agre:"P. Agre, akvaporin suv kanallari, Nobel ma'ruzasi, 2003.",
  guyton:"A. Guyton, J. Hall, «Textbook of Medical Physiology» (Tibbiy fiziologiya) — kislota-ishqor muvozanati.",
  ocean:"Okean kislotalanishi: IPCC, «Special Report on the Ocean and Cryosphere», 2019; NOAA.",
  ors:"JSST/YUNISEF, og'iz orqali suvsizlanishni davolash eritmasi (ORS), 2002–2006."
});
KIM.BIBKEYS.push('crcSol','sorensen','jobirK','bunsen','orol','snow','whoWater','agre','guyton','ocean','ors');
Object.assign(KIM.SOURCES,{
 14:[["quran","Zumar, 21; A'rof, 156"],["crcSol"],["brown"]],
 15:[["quran","Fussilat, 34"],["hadisuz","Ibn Moja 3850; Termiziy 3513"],["jobirK"],["atkins"]],
 16:[["quran","Taloq, 3"],["muslim","179-hadis"],["sorensen"],["guyton"]],
 17:[["quran","Nahl, 13"],["hadisuz","Abu Dovud 1495"],["bunsen"],["orol"],["brown"]],
 18:[["quran","Ra'd, 17"],["bukhari","201-hadis"],["muslim","1015-hadis"],["snow"],["whoWater"],["agre"]],
 19:[["quran","Rahmon, 19–21"],["bukhari","844-hadis"],["guyton"],["ocean"],["ors"]]
});
KIM.GLOSS.push(
 ["Bufer","Kislota yoki ishqor qo'shilganda pH ni deyarli o'zgartirmaydigan eritma. (Kimyo, 19)"],
 ["Eritma","Bir modda ikkinchisida zarralargacha tarqalgan bir xil aralashma. (Kimyo, 14)"],
 ["Indikator","Muhitning nordonligiga qarab rangini o'zgartiradigan modda. (Kimyo, 15)"],
 ["Ishqor (asos)","Protonni biriktiradigan yoki suvda OH⁻ beradigan modda. (Kimyo, 15)"],
 ["Kislota","Suvga proton (H⁺) beradigan modda. (Kimyo, 15)"],
 ["Neytrallanish","Kislota va ishqorning qo'shilib, suv va tuz hosil qilishi. (Kimyo, 15)"],
 ["pH","Eritmadagi protonlar miqdorini bildiruvchi son; 7 — neytral. (Kimyo, 16)"],
 ["Qattiq suv","Kalsiy va magniy tuzlari ko'p suv. (Kimyo, 18)"],
 ["Teskari osmos","Suvni bosim bilan mitti teshikli pardadan o'tkazib, tuzdan tozalash. (Kimyo, 18)"],
 ["To'yingan eritma","Shu haroratda moddani ortiq erita olmaydigan eritma. (Kimyo, 14)"],
 ["Tuz (kimyoda)","Musbat va manfiy ionlardan tuzilgan modda. (Kimyo, 17)"]
);
})();
