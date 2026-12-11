// 8–18-darslar — uzluksiz hikoya uslubida
const OLDHTML = {}; for(let n=8;n<=30;n++) OLDHTML[n] = LESSONS[n].parts.map(p=>p.html).join('');
function ar(n,k){ const m = OLDHTML[n].match(/<p class="ar">[\s\S]*?<\/p>/g) || []; return m[k] || ''; }
function nm(n){ const [a,u,m] = NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; }
function story(n, parts){ reparts(n, parts, {sim: Object.assign({}, EXTRAS[n].sim, {after:1})}); }
const B="Boshlanishi", F="Fizika", CH="Fizikaning chegarasi", D="Chuqurroq", X="Xulosa";

// ---------------- 8-dars: Ishqalanish ----------------
story(8, [
 {lbl:B, h:"Muz ustidagi qadam", html:`
   <p>Qishda muzlagan yo'lakdan o'tib ko'rganmisiz? Har bir qadam xavfli: oyoq sirpanadi, qo'llar havoda muvozanat qidiradi. Yozda esa o'sha yo'lakdan hech narsani o'ylamay yugurib o'tasiz.</p>
   <p>Farq bitta narsada: ishqalanishda. 4-darsda u dumalayotgan sharchani to'xtatuvchi «to'siq» sifatida uchragan edi. Bugun uni yaqindan o'rganamiz va u to'siqdan ko'ra ko'proq tayanch ekanini ko'ramiz.</p>`},
 {lbl:F, h:"Ishqalanish qayerdan paydo bo'ladi?", html:`
   <p>Eng silliq ko'ringan sirt ham mikroskop ostida tog'-u toshdek g'adir-budir. Ikki sirt bir-biriga tekkanda bu mayda do'ngliklar ilashadi, sirtlardagi molekulalar esa bir-birini tortadi. Sirtlarni bir-biriga nisbatan siljitmoqchi bo'lsangiz, shu ilashish qarshilik ko'rsatadi. Bu qarshilik <b>ishqalanish kuchi</b> deyiladi.</p>
   <p>Uning uch turi bor. Jism joyidan qo'zg'almay turganda uni ushlab turuvchi kuch — tinchlikdagi ishqalanish. Jism sirpanayotganda — sirpanish ishqalanishi. Jism dumalaganda esa ishqalanish o'nlab marta kamayadi, shuning uchun inson g'ildirakni o'ylab topgan.</p>
   <p>Ishqalanish qanchalik muhimligini mashina tormozida ko'rish oson. Quyidagi tajribada bir xil mashinani quruq yo'lda, ho'l yo'lda, qorda va muzda to'xtatib ko'ring.</p>`},
 {lbl:F, h:"Do'stmi yoki dushman?", html:`
   <p>Tajribada ikki narsa ko'rindi. Birinchidan, muzda tormoz yo'li quruq asfaltdagidan taxminan yetti barobar uzun. Ikkinchidan, tezlik ikki barobar oshsa, tormoz yo'li to'rt barobar uzayadi. Qishda sekin yurish kerakligining fizik sababi shu.</p>
   <p>Ishqalanishning zarari ham bor: dvigatel detallari yeyiladi, energiyaning bir qismi issiqlikka aylanib isrof bo'ladi. Shuning uchun mexanizmlar moylanadi. Lekin uning foydasi beqiyos ko'p. Yurganimizda oyoq yerga tayanadi. Qo'limizda piyola turadi. Mix devorda, tugma ipda, tugun arqonda ushlanib qoladi. Qalam qog'ozda iz qoldiradi. Bularning hammasi ishqalanish tufayli.</p>`},
 {lbl:CH, h:"Aynan kerakli miqdorda", html:`
   <p>Endi xayolan ishqalanishni o'zgartirib ko'raylik. U o'n barobar kuchli bo'lsa, eshikni ochish, oyoqni yerdan uzish, kiyim kiyish azobga aylanardi. O'n barobar kuchsiz bo'lsa, butun dunyo muz maydoniga aylanardi: birorta narsa joyida turmas, kiyimdagi iplar so'tilib ketardi.</p>
   <p>Fizika har bir juft sirt uchun ishqalanish miqdorini o'lchaydi va jadvalga yozadi. Lekin oyoq kafti bilan tuproq, barmoq uchi bilan piyola orasidagi ishqalanish nega aynan yurish va ushlashga qulay miqdorda ekanini jadval aytmaydi. Biz esa bu ne'matni umuman sezmaymiz: hech kim ertalab turib «bugun ham oyog'im sirpanmadi» deb o'ylamaydi.</p>
   <p>Qur'on aynan shu sezilmaydigan qulaylikka e'tiborimizni qaratadi:</p>
   ${ar(8,0)}
   <p><b>Ma'nosi (qisqacha):</b> U sizlar uchun yerni bo'ysunuvchi qilib qo'ygan Zotdir. Bas, uning yelkalarida yuringlar va Uning rizqidan yenglar. <span class="src">— Mulk, 15</span></p>
   <p>Oyatdagi «zalul» so'zi mingan odamga itoat qiladigan yuvosh ulovga nisbatan ishlatiladi. Yer bizga shunday yuvosh: ustida yura olamiz, chunki u bizni na yopishtirib oladi, na sirpantirib yuboradi.</p>`},
 {lbl:D, h:"Ishqalanishni hisoblash", deep:true, html:`
   <div class="formula">F = μ · N</div>
   <p>Bu yerda N — jismning sirtga bosish kuchi, μ (myu) esa sirtlarning xossasiga bog'liq son — ishqalanish koeffitsienti. Shina va quruq asfalt uchun u taxminan 0,7, ho'l asfaltda 0,4, qorda 0,2, muzda 0,1.</p>
   <p>Tormoz yo'li d = v² / (2·μ·g) formulasi bilan topiladi. Tezlik kvadratda turgani uchun u ikki barobar oshganda yo'l to'rt barobar uzayadi. Masalan, 72 km/soat (20 m/s) tezlikda quruq yo'lda tormoz yo'li taxminan 29 metr, muzda esa 200 metrdan oshadi.</p>`},
 {lbl:X, h:"Sezilmaydigan lutf", html:`
   <p>Muz ustidagi qadamdan boshlab, har qadamimiz ostidagi tayanchni tanidik. Ishqalanish ko'zga ko'rinmaydi, lekin u bo'lmasa, biror ish qilib bo'lmasdi.</p>
   <p>Bandalariga ular sezmaydigan nozik yo'llar bilan yaxshilik yetkazuvchi Zotning ismi:</p>
   ${nm(8)}
   ${ar(8,1)}
   <p><b>Ma'nosi:</b> Alloh bandalariga lutf qiluvchidir. <span class="src">— Sho'ro, 19</span></p>
   <p>Bugun uydan chiqayotganingizda birinchi qadamingizga e'tibor bering: oyog'ingiz yerga qanday tayanganini his qiling va shu sezilmaydigan ne'mat uchun «Alhamdulillah» deng.</p>`}
]);

// ---------------- 9-dars: Bosim, suzish va uchish ----------------
story(9, [
 {lbl:B, h:"Mix cho'kadi, kema suzadi", html:`
   <p>Kichkina temir mixni suvga tashlasangiz, darhol cho'kadi. Xuddi shu temirdan yasalgan, minglab tonna keladigan kema esa okeanda suzib yuradi. Yuzlab tonnalik samolyot havoda uchadi.</p>
   <p>O'tgan darslarda jismlarni pastga tortuvchi kuchni o'rgandik. Bugun teskari savolni beramiz: og'ir narsalarni suvda va havoda nima ko'tarib turadi?</p>`},
 {lbl:F, h:"Suvning itarishi", html:`
   <p>Hovuzda do'stingizni ko'tarib ko'rganmisiz? Suvda u ancha yengil tuyuladi. Chunki suv unga botirilgan har qanday jismni yuqoriga itaradi. Bu itarish kuchining kattaligini yunon olimi Arximed topgan: u <b>jism siqib chiqargan suvning og'irligiga</b> teng.</p>
   <p>Shundan mix bilan kemaning farqi tushunarli bo'ladi. Mix zich, kichik: u ozgina suvni siqib chiqaradi va bu suvning og'irligi mixnikidan ancha kam. Kemaning ichi esa bo'sh, u ulkan hajmdagi suvni siqib chiqaradi. Kema o'z og'irligiga teng suvni siqib chiqarguncha cho'kadi, keyin to'xtaydi va suzadi.</p>
   <p>Qisqa qoida shunday: jismning o'rtacha zichligi suyuqliknikidan kam bo'lsa — suzadi, ko'p bo'lsa — cho'kadi. Quyidagi tajribada turli jismlarni chuchuk va sho'r suvga solib ko'ring.</p>`},
 {lbl:F, h:"Bosim va qanot", html:`
   <p>Tajribada tuxum chuchuk suvda cho'kdi, sho'r suvda esa suzdi: tuz suvning zichligini oshirdi. O'lik dengizda odam kitob o'qib yotishi ham shundan.</p>
   <p>Suvning itarishi aslida <b>bosim</b> farqidan kelib chiqadi. Bosim — yuzaga tushayotgan kuch. Bir xil kuch kichik yuzaga tushsa, bosim katta bo'ladi: o'tkir pichoq shuning uchun oson kesadi, keng chang'i esa qorga botmaydi. Suvda chuqurlik oshgan sari bosim ortadi, shuning uchun jismning ostiga tepasidagidan kuchliroq bosim ta'sir qiladi va uni yuqoriga itaradi.</p>
   <p>Havo ham og'irlikka ega va bizni har tomondan bosib turadi: har kvadrat santimetrga taxminan bir kilogramm kuch bilan. Samolyot qanoti shunday shaklda yasalganki, havo oqimida qanot ostidagi bosim ustidagidan katta bo'lib qoladi. Shu farq yuzlab tonnani ko'taradi.</p>`},
 {lbl:CH, h:"Qushni havoda nima tutib turadi?", html:`
   <p>Inson uchishni o'rganish uchun asrlar sarfladi va buni qushlarga qarab o'rgandi. Qushning suyaklari ichi g'ovak va yengil. Patlari havoni o'tkazmaydigan qilib terilgan. Qanotining kesimi aynan o'sha bosim farqini hosil qiladigan shaklda. Ko'krak mushaklari tanasining uchdan bir qismigacha keladi.</p>
   <p>Fizika qanot qanday ishlashini to'liq tushuntiradi. Lekin bu tushuntirish bir savolni ochiq qoldiradi: bosim qonuni hamma uchun bir xil, toshga ham, qushga ham. Tosh tushadi, qush esa uchadi, chunki qushning butun tanasi shu qonunga <b>moslab</b> tuzilgan. Qonunni bilmaydigan jo'ja tuxumdan qonunga tayyor tana bilan chiqadi. Qur'on bu manzaraga qarashga chaqiradi:</p>
   ${ar(9,0)}
   <p><b>Ma'nosi (qisqacha):</b> Ular ustlaridagi qanot yozib va yig'ib uchayotgan qushlarga qaramaydilarmi? Ularni Rahmondan boshqa hech kim tutib turmaydi. Albatta, U har bir narsani Ko'ruvchidir. <span class="src">— Mulk, 19</span></p>
   <p>Oyat havoning ko'tarish kuchini inkor etmaydi. U bu kuchni qo'ygan va qushni unga moslab yaratgan Zotni ko'rsatadi. Havo — vosita, tutib turuvchi — Rahmon.</p>`},
 {lbl:D, h:"Formulalar va «Hikmat tarozisi»", deep:true, html:`
   <div class="formula">p = F / S &nbsp;&nbsp;·&nbsp;&nbsp; F<sub>A</sub> = ρ · g · V</div>
   <p>Birinchi formula bosimni beradi: kuch bo'lingan yuza. U paskal (Pa) bilan o'lchanadi. Ikkinchisi Arximed kuchi: ρ (ro) — suyuqlik zichligi, V — jismning botgan hajmi. Masalan, hajmi 1 m³ bo'lgan jism suvga to'liq botsa, uni 1000 × 9,8 × 1 = 9800 N kuch itaradi. Bu bir tonnalik yukning og'irligi.</p>
   <p>Al-Xoziniy «Hikmat tarozisi» kitobida moddalarni avval havoda, keyin suvda tortib, ularning zichligini juda aniq topgan. Shu usul bilan u oltinning sofligini ham tekshira olgan. Bu Arximed qonunining amaldagi eng chiroyli qo'llanishlaridan biri.</p>`},
 {lbl:X, h:"Suvda ham, havoda ham", html:`
   <p>Mix va kema jumbog'i yechildi: gap og'irlikda emas, zichlikda va siqib chiqarilgan suvda. Xuddi shu bosim qonuni kemani suvda, qushni va samolyotni havoda ko'taradi.</p>
   <p>Suvni ham, havoni ham maxluqotlariga ko'taruvchi qilib qo'ygan Zotning ismi:</p>
   ${nm(9)}
   ${ar(9,1)}
   <p><b>Ma'nosi:</b> Dengizda tog'lardek suzib yurgan kemalar ham Uning oyatlaridandir. <span class="src">— Sho'ro, 32</span></p>
   <p>Bugun uyda bir stakan suvga tuxum soling, keyin uch-to'rt qoshiq tuz qo'shib aralashtiring. Tuxum ko'tarilganini ko'rganingizda, bu qonunni kim qo'yganini eslang.</p>`}
]);

// ---------------- 10-dars: Ish va energiya ----------------
story(10, [
 {lbl:B, h:"Hammasini yurgizadigan narsa", html:`
   <p>Gaz plitasida qozon qaynayapti. Ko'chada mashina yuryapti. Shiftda chiroq yonyapti. Siz esa ertalab non yeb, ishga ketdingiz. Bu to'rt hodisaning umumiy tomoni bormi?</p>
   <p>Bor: ularning hammasiga <b>energiya</b> kerak. Bu so'zni har kuni eshitamiz, lekin u aslida nimani anglatadi? Bugun shuni o'rganamiz va energiyaning izidan borib, uning manbaigacha yetamiz.</p>`},
 {lbl:F, h:"Ish va uni bajarish qobiliyati", html:`
   <p>Fizikada <b>ish</b> so'zining aniq ma'nosi bor: kuch jismni siljitsa, ish bajariladi. Qopni yerdan ko'tarsangiz — ish bajardingiz. Devorni bir soat itarsangiz-u, u qimirlamasa — charchaysiz, lekin fizik ma'noda ish bajarilmagan.</p>
   <p><b>Energiya</b> esa ish bajarish qobiliyati. Ikkalasi ham joul (J) bilan o'lchanadi. Energiyaning eng oddiy ikki turi bor. Harakatdagi jismda <b>kinetik</b> energiya bo'ladi: oqayotgan suv tegirmon toshini aylantira oladi. Balandga ko'tarilgan jismda <b>potensial</b> energiya bo'ladi: u hali hech narsa qilmayapti, lekin tushsa, ish bajaradi.</p>
   <p>Bu ikki tur bir-biriga oson aylanadi. Quyidagi tajribada sharni tepalikdan qo'yib yuboring va energiyaning qanday o'zgarishini kuzating.</p>`},
 {lbl:F, h:"Energiya zanjiri", html:`
   <p>Tajribada shar pastga tushganda potensial energiya kinetikka, yuqoriga chiqqanda yana potensialga aylandi. Tabiatda energiyaning boshqa turlari ham bor: issiqlik, elektr, yorug'lik, ovqat va yoqilg'idagi kimyoviy energiya, atom yadrosidagi energiya. Ular ham bir-biriga aylanaveradi.</p>
   <p>Chorvoq GESini olaylik. Tog'dagi suvning potensial energiyasi pastga oqqanda kinetikka aylanadi, suv turbinani aylantiradi, turbina elektr beradi, elektr esa uyingizda yorug'lik va issiqlikka aylanadi. Endi shu zanjirni orqaga qarab kuzataylik. Suvni toqqa kim chiqardi? Uni Quyosh bug'latib, bulut qilib olib chiqdi.</p>
   <p>Boshqa zanjirlar ham shu yerga keladi. Nondagi energiyani bug'doy quyosh nuridan olgan. O'tin — daraxt yillar davomida yig'gan quyosh nuri. Benzin va ko'mir — million yillar oldingi o'simliklarning zaxirasi. Yerdagi deyarli har bir ish Quyoshdan kelgan energiya bilan bajariladi.</p>`},
 {lbl:CH, h:"Energiyaning o'zi nima?", html:`
   <p>Biz energiyani hisoblashni o'rgandik. Ammo u o'zi nima? Mashhur fizik Richard Feynman talabalariga ochiq aytgan: hozirgi fizika energiyaning aslida nima ekanini bilmaydi. Biz faqat uni hisoblaydigan formulalarni va u hech qachon yo'qolmasligini bilamiz.</p>
   <p>Ya'ni energiya — qo'l bilan ushlab bo'lmaydigan, ko'rinmaydigan, faqat ta'siri bilan bilinadigan narsa. U bir ko'rinishdan boshqasiga o'tadi: nur bo'lib keladi, daraxtda yog'ochga «yoziladi», pechkada yana nur va issiqlik bo'lib chiqadi. Qur'on bu aylanishni bitta misolda ko'rsatgan:</p>
   ${ar(10,0)}
   <p><b>Ma'nosi (qisqacha):</b> U sizlar uchun yashil daraxtdan olov chiqargan Zotdir. Mana, sizlar undan olov yoqasizlar. <span class="src">— Yosin, 80</span></p>
   <p>Yashil, ho'l, suvga to'la daraxt va quruq, qaynoq olov — ikki zid narsa. Biri ikkinchisidan chiqadi. Bu oyat Yosin surasida qayta tirilishga dalil sifatida kelgan: yashil daraxtdan olov chiqargan Zot chirigan suyaklarga hayot berishga ham qodir. Energiyaning bir holatdan boshqasiga o'tishini har kuni ko'rib turgan odam uchun bu dalil juda yaqin.</p>`},
 {lbl:D, h:"Energiyani hisoblash", deep:true, html:`
   <div class="formula">A = F · s &nbsp;·&nbsp; E<sub>k</sub> = m·v²/2 &nbsp;·&nbsp; E<sub>p</sub> = m·g·h</div>
   <p>Masalan, 1 kg kitobni 2 metr balandlikdagi tokchaga qo'ysangiz, unga 1 × 9,8 × 2 = 19,6 J potensial energiya berasiz. Kinetik energiya formulasida tezlik kvadratda: tezlik ikki barobar oshsa, energiya to'rt barobar oshadi. Tez yurgan mashinaning to'qnashuvi shuning uchun bir necha barobar og'ir bo'ladi.</p>
   <p>Ovqatdagi energiya kilokaloriyada o'lchanadi: 1 kkal = 4184 J. Katta odam kuniga 2000–2500 kkal oladi. Bu o'sha kitobni tokchaga yuz minglab marta qo'yishga yetadigan energiya.</p>`},
 {lbl:X, h:"Zanjirning boshi", html:`
   <p>Plita, mashina, chiroq va nondan boshlab, bitta zanjirni topdik: hammasi energiya bilan ishlaydi va bu energiya bir turdan boshqasiga o'tib, Quyoshdan bizgacha yetib keladi. Quyoshning o'zini keyingi ikki darsda o'rganamiz.</p>
   <p>Bir narsadan uning ziddini chiqarishga, energiyani istagan ko'rinishga o'tkazishga qodir Zotning ismi:</p>
   ${nm(10)}
   ${ar(10,1)}
   <p><b>Ma'nosi (qisqacha):</b> Siz yoqayotgan olovni ko'rdingizmi? Uning daraxtini sizlar paydo qildingizmi yoki Biz paydo qiluvchimizmi? <span class="src">— Voqea, 71–72</span></p>
   <p>Bugun ovqat yeyishdan oldin «Bismillah» deganingizda, shu luqmadagi energiya sizga qancha uzoq yo'l bosib kelganini bir eslang.</p>`}
]);

// ---------------- 11-dars: Energiyaning saqlanishi ----------------
story(11, [
 {lbl:B, h:"Sham qayerga ketdi?", html:`
   <p>Sham yonib tugadi. Bir soat oldin u qo'lingizda turgan edi, endi esa ozgina erigan mum qoldi. Qolgani qayerga ketdi? Tormoz bergan mashinaning tezligi-chi, u qayerga g'oyib bo'ldi?</p>
   <p>O'tgan darsda energiya bir turdan boshqasiga o'tishini ko'rdik. Bugun fizikaning eng mustahkam qonunlaridan birini o'rganamiz: bu o'tishlarda hech narsa yo'qolmaydi.</p>`},
 {lbl:F, h:"Hisob doim to'g'ri chiqadi", html:`
   <p><b>Energiyaning saqlanish qonuni</b> shunday deydi: energiya yo'qdan paydo bo'lmaydi va yo'q bo'lib ketmaydi. U faqat bir turdan boshqasiga o'tadi, umumiy miqdori esa o'zgarmaydi.</p>
   <p>Buni eng oddiy asbobda — ipga osilgan yukda ko'rish mumkin. Mayatnik eng chekka nuqtada bir lahza to'xtaydi: tezlik nol, balandlik eng katta, ya'ni butun energiya potensial. Pastga tushgani sari balandlik kamayadi, tezlik oshadi. Eng pastda butun energiya kinetik. Keyin hammasi teskari tartibda takrorlanadi.</p>
   <p>Quyidagi tajribada ustunlarga qarang: ikki tur energiya bir-biriga o'tadi, lekin yig'indisi doim yuz foiz. Keyin havo qarshiligini yoqib ko'ring.</p>`},
 {lbl:F, h:"«Yo'qolgan» energiya", html:`
   <p>Havo qarshiligi yoqilganda mayatnik asta to'xtadi. Energiya yo'qoldimi? Yo'q: uchinchi ustun — issiqlik — o'sdi. Mayatnik havoni va ip bog'langan joyni ozgina isitdi. Yig'indi yana yuz foiz.</p>
   <p>Darsning boshidagi savollarga ham endi javob bor. Mashina tormoz berganda harakat energiyasi tormoz kolodkalarini qizdiradi: uzoq tushishdan keyin g'ildirakka qo'l tekkizib bo'lmaydi. Sham yonganda mum yo'qolmaydi, u karbonat angidrid gazi va suv bug'iga aylanib, havoga tarqaladi. Mumdagi kimyoviy energiya esa yorug'lik va issiqlik bo'lib chiqadi.</p>
   <p>Bu qonunni birinchi bo'lib aniq o'lchagan olim — Jeyms Joul. U tushayotgan yuk bilan suv ichidagi parrakni aylantirib, suv aynan hisobdagi miqdorda isishini ko'rsatgan. Shu qonun tufayli «abadiy dvigatel» — energiyani yo'qdan chiqaradigan mashina — yasab bo'lmaydi. Asrlar davomida minglab odam urinib ko'rgan, birortasi uddalay olmagan.</p>`},
 {lbl:CH, h:"Unda birinchi energiya qayerdan?", html:`
   <p>Qonunning ikki yarmi bor va ikkinchi yarmi chuqur savol tug'diradi. Energiya yo'q bo'lmaydi — tushunarli. Lekin u <b>yo'qdan paydo ham bo'lmaydi</b>. Unda koinotdagi shuncha energiya qayerdan kelgan?</p>
   <p>Saqlanish qonuni bunga javob bermaydi. U mavjud energiya qanday aylanishini aytadi, energiyaning o'zi qanday bor bo'lganini emas. Qonunga ko'ra, olam ichidagi hech bir narsa energiyani yarata olmaydi. Demak, uni olamning ichidan bo'lmagan Zot bor qilgan.</p>
   <p>Qonunning birinchi yarmi ham ibratli. Koinotda bir joul ham hisobdan tushib qolmaydi. Olimlar bu hisobga shunchalik ishonadiki, bir tajribada energiya «yetmay qolganda», ular qonun buzildi demagan, ko'rinmas yangi zarra bor degan va o'ttiz yildan keyin uni topgan (neytrino). Shunday aniq hisob yuritilayotgan olamda yashaymiz:</p>
   ${ar(11,0)}
   <p><b>Ma'nosi:</b> Biz har bir narsani ochiq-ravshan kitobda hisoblab qo'yganmiz. <span class="src">— Yosin, 12</span></p>`},
 {lbl:D, h:"Massa ham energiya", deep:true, html:`
   <p>1905-yilda Eynshteyn saqlanish qonunini kengaytirdi: massaning o'zi ham energiyaning bir ko'rinishi.</p>
   <div class="formula">E = m · c²</div>
   <p>Yorug'lik tezligi (c) juda katta son, uning kvadrati esa undan ham katta. Shuning uchun ozgina massada ulkan energiya yashiringan: bir gramm moddaning to'liq energiyasi 90 trillion joul. Quyosh aynan shu yo'l bilan yonadi — buni keyingi darsda ko'ramiz.</p>
   <p>Kimyoda bu qonunning ukasi bor: Lavuazye reaksiyalarda moddalarning umumiy massasi o'zgarmasligini ko'rsatgan. Shamning mumi yo'qolmagani ham shundan.</p>`},
 {lbl:X, h:"Hech narsa izsiz ketmaydi", html:`
   <p>Sham, tormoz va mayatnik bitta narsani ko'rsatdi: energiya shaklini o'zgartiradi, lekin hisobdan chiqmaydi.</p>
   <p>Har bir narsaning hisobini to'liq yurituvchi Zotning ismi:</p>
   ${nm(11)}
   <p>Moddiy olamda bir joulni ham yo'qotmagan Zot bandalarining amallarini ham yo'qotmaydi. Qiyomat kuni amal daftarini ko'rganlar shunday deydi:</p>
   ${ar(11,1)}
   <p><b>Ma'nosi:</b> Bu qanday kitobki, kichik yoki katta biror narsani qoldirmay hisoblab qo'yibdi? <span class="src">— Kahf, 49</span></p>
   <p>Bugun qilgan kichik bir yaxshiligingizni eslang: uni hech kim ko'rmagan bo'lsa ham, u yo'qolmagan.</p>`}
]);

// ---------------- 12-dars: Quyosh ----------------
story(12, [
 {lbl:B, h:"O'chmaydigan chiroq", html:`
   <p>Uydagi chiroqni kimdir yoqadi, hisobini kimdir to'laydi, lampa kuysa, kimdir almashtiradi. Osmondagi chiroq esa to'rt yarim milliard yildan beri yonib turibdi. Unga hech kim yoqilg'i quymaydi, u bir kun ham «ta'mirga» to'xtamagan.</p>
   <p>O'tgan ikki darsda Yerdagi deyarli barcha energiya Quyoshdan kelishini va energiya yo'qdan paydo bo'lmasligini o'rgandik. Demak, Quyoshning o'zi uni qayerdandir olishi kerak. Qayerdan?</p>`},
 {lbl:F, h:"Quyosh nimani yoqadi?", html:`
   <p>Quyosh ko'mir yoki gaz kabi yonmaydi. Agar u butunlay ko'mirdan iborat bo'lganida, bir necha ming yilda yonib tugardi. Uning siri XX asrda ochildi: Quyosh — ulkan <b>termoyadro reaktori</b>.</p>
   <p>Uning markazida harorat 15 million darajaga yetadi, bosim esa aql bovar qilmas darajada katta. Shunday sharoitda vodorod yadrolari bir-biriga urilib birlashadi va geliyga aylanadi. Hosil bo'lgan geliy boshlang'ich vodoroddan ozgina yengil chiqadi. Yo'qolgan massa o'tgan darsdagi formula bo'yicha energiyaga aylanadi: E = mc². Quyosh har soniyada taxminan to'rt million tonna massasini nurga aylantiradi va shunda ham uning zaxirasi yana milliardlab yilga yetadi.</p>
   <p>Markazda tug'ilgan nur sirtga chiqib, koinotga tarqaladi. Uning Yerga va boshqa sayyoralarga qancha vaqtda yetib borishini quyida ko'ring.</p>`},
 {lbl:F, h:"Yerga yetib keladigan ulush", html:`
   <p>Nur bizgacha sakkiz daqiqa yigirma soniyada yetadi. Demak, biz Quyoshni doim sakkiz daqiqa oldingi holatida ko'ramiz.</p>
   <p>Quyosh nurni hamma tomonga sochadi va Yerga uning atigi ikki milliarddan bir qismi tushadi. Shu kichik ulush ham ulkan: atmosfera chegarasida har kvadrat metrga 1361 vatt. Mana shu ulush okeanlarni bug'latadi, shamollarni estiradi, o'simliklarni o'stiradi. Biz yeydigan har bir luqma, yoqadigan har bir litr benzin — o'sha ulushning saqlab qo'yilgan qismi.</p>
   <p>2-darsda ko'rganimizdek, bu ulush aynan kerakli miqdorda: Yer biroz yaqinroq bo'lsa, suv qaynab ketardi, uzoqroq bo'lsa, muzlardi.</p>`},
 {lbl:CH, h:"Chiroq o'zi uchun yonmaydi", html:`
   <p>Fizika Quyoshning qanday yonishini yaxshi biladi. Lekin unga boshqa tomondan qaraylik. Quyosh — vodorod va geliydan iborat shar. U bug'doyni pishirayotganini, bulutni ko'tarayotganini, bizni isitayotganini bilmaydi. U hech kimni tanimaydi. Shunga qaramay, uning ishidan butun Yer rizqlanadi.</p>
   <p>Qadimgi xalqlarning ko'pi Quyoshga sig'ingan: Misrda, Mesopotamiyada, Amerikada. Bu tushunarli xato edi: ular ne'matning qayerdan kelayotganini ko'rib, uni ne'mat beruvchining o'zi deb o'ylashgan. Qur'on Quyoshga boshqacha nom beradi:</p>
   ${ar(12,0)}
   <p><b>Ma'nosi:</b> Va (Quyoshni) yonib turuvchi chiroq qildik. <span class="src">— Naba, 13</span></p>
   <p>Chiroq — bitta so'z, lekin u hamma narsani o'z joyiga qo'yadi. Chiroq o'zi uchun yonmaydi: uni kimdir, kimlar uchundir yoqib qo'yadi. Risola-i Nur ham dunyoni mehmonxonaga, Quyoshni esa undagi chiroq va o'choqqa o'xshatadi. Mehmon chiroqqa emas, mezbonga tashakkur aytadi.</p>`},
 {lbl:D, h:"Quyosh raqamlarda", deep:true, html:`
   <table class="tbl"><tr><th>Ko'rsatkich</th><th>Qiymat</th></tr>
    <tr><td>Diametri</td><td>Yernikidan 109 barobar katta</td></tr>
    <tr><td>Markazidagi harorat</td><td>≈ 15 million °C</td></tr>
    <tr><td>Sirtidagi harorat</td><td>≈ 5500 °C</td></tr>
    <tr><td>Quvvati</td><td>3,8 × 10²⁶ vatt</td></tr>
    <tr><td>Yoshi</td><td>≈ 4,6 milliard yil</td></tr></table>
   <p>Qiziq tafsilot: markazda tug'ilgan energiya sirtga chiqquncha Quyosh ichida o'n minglab yil «adashib» yuradi, chunki u yer juda zich. Sirtdan Yergacha esa bor-yo'g'i sakkiz daqiqa. Bugun yuzingizga tushgan nur energiyasi Quyosh markazida insoniyat tarixidan ham oldin tug'ilgan.</p>`},
 {lbl:X, h:"Rizqning uzoq yo'li", html:`
   <p>Osmondagi chiroqning sirini bildik: u vodorodni geliyga aylantirib, massasini nurga o'tkazadi va shu nurning kichik bir ulushi butun Yerni boqadi.</p>
   <p>Har bir jonzotga rizqini shunday uzoqdan, shunday aniq yetkazib beruvchi Zotning ismi:</p>
   ${nm(12)}
   ${ar(12,1)}
   <p><b>Ma'nosi:</b> Sizlar uchun Quyosh va Oyni doimiy harakatda bo'ysundirib qo'ydi. <span class="src">— Ibrohim, 33</span></p>
   <p>Payg'ambarimizning o'g'illari Ibrohim vafot etgan kuni quyosh tutilgan va odamlar ikki voqeani bog'lay boshlagan. Shunda u zot: «Quyosh va Oy Allohning oyatlaridan ikki oyatdir. Ular hech kimning o'limi yoki hayoti uchun tutilmaydi», deganlar (Buxoriy 1041, Muslim 911). Bu — xurofotdan ilmga qarab tashlangan qadam. Bugun quyosh nurida turganingizda, uni xizmatingizga qo'ygan Zotga shukr qiling.</p>`}
]);

// ---------------- 13-dars: Harorat va issiqlik ----------------
story(13, [
 {lbl:B, h:"Sandal va 36,6", html:`
   <p>Qish kechasi sandalga oyog'ingizni tiqsangiz, tanangizga iliqlik yoyiladi. Tashqarida esa yigirma daraja sovuq. Yozda tashqarida qirq daraja issiq bo'ladi. Tanangizning harorati esa ikkala holatda ham o'ttiz olti-yu olti.</p>
   <p>Quyoshdan kelgan energiya Yerda eng ko'p issiqlik ko'rinishida seziladi. Bugun issiqlikning o'zi nima ekanini va tanamiz uni qanday boshqarishini o'rganamiz.</p>`},
 {lbl:F, h:"Issiq narsa — tez harakat", html:`
   <p>Bir piyola choy tinch turgandek ko'rinadi. Aslida undagi son-sanoqsiz suv molekulalari tinimsiz harakatda: uriladi, sakraydi, aylanadi. Choy qancha issiq bo'lsa, ular shuncha tez harakatlanadi.</p>
   <p>Fizikaning javobi shu: <b>harorat</b> — molekulalarning o'rtacha harakat tezligining o'lchovi. Issiq jism bilan sovuq jism orasidagi farq ularning nimadan yasalganida emas, zarralari qanchalik tez qimirlayotganida. 10-darsdagi so'z bilan aytsak, issiqlik — molekulalarning kinetik energiyasi.</p>
   <p>Quyidagi tajribada haroratni o'zgartirib, molekulalarga qarang. Eng pastga, minus 273 darajagacha tushirib ko'ring.</p>`},
 {lbl:F, h:"Issiqlik qanday yo'l bilan o'tadi?", html:`
   <p>Tajribaning eng pastki nuqtasida molekulalar deyarli to'xtadi. Bu harorat <b>mutlaq nol</b> deyiladi: undan sovuq bo'lishi mumkin emas, chunki to'xtagandan ham sekinroq harakat yo'q.</p>
   <p>Tez harakatlanayotgan molekulalar sekinlariga urilib, ularni ham tezlatadi. Shuning uchun issiqlik doim issiq jismdan sovuqqa o'tadi. Uning uch yo'li bor. Qaynoq choyga solingan qoshiq dastasigacha qiziydi — bu <b>o'tkazuvchanlik</b>. Pechka isitgan havo yuqoriga ko'tariladi, sovuq havo pastga tushadi va xona aylanib isiydi — bu <b>konveksiya</b>. Sandaldagi cho'g' va Quyosh esa issiqlikni nur bilan yuboradi — bu <b>nurlanish</b>.</p>
   <p>Yerning o'zi ham ulkan sandalga o'xshaydi. Atmosfera ko'rpa kabi issiqlikni ushlab turadi: usiz Yerning o'rtacha harorati minus 18 daraja bo'lardi, u bilan esa plyus 15.</p>`},
 {lbl:CH, h:"Tanadagi termostat", html:`
   <p>Endi 36,6 ga qaytaylik. Tana harorati ikki-uch daraja ko'tarilsa, odam to'shakka yotib qoladi. Olti-yetti daraja o'zgarsa, hayot xavf ostida qoladi. Demak, tana bu sonni juda tor oraliqda ushlab turishi shart va u buni uddalaydi.</p>
   <p>Issiqda teri ter chiqaradi: ter bug'lanib, tanadan issiqlikni olib ketadi. Sovuqda teri tomirlari torayadi, mushaklar titrab issiqlik ishlab chiqaradi. Miyadagi kichik bir markaz haroratni to'xtovsiz o'lchab, bu ishlarni boshqaradi. Biz uxlaganda ham, darsga berilib ketganda ham.</p>
   <p>Fizika va biologiya bu tizim qanday ishlashini tushuntiradi. Lekin unga hech birimiz buyruq bermaymiz, hatto borligini ham bilmay yashaymiz. Hayvonlarga esa issiqlikni saqlaydigan jun va pat berilgan, biz ulardan ham foydalanamiz:</p>
   ${ar(13,0)}
   <p><b>Ma'nosi:</b> Chorva hayvonlarini ham yaratdi. Ularda sizlar uchun issiqlik va manfaatlar bor, ulardan yeysizlar ham. <span class="src">— Nahl, 5</span></p>
   <p>Oyatdagi «dif'» so'zi sovuqdan saqlaydigan iliqlik degani. Qish kechasi jun ko'rpa ostida isinib yotgan odam shu oyatning ichida yotibdi.</p>`},
 {lbl:D, h:"Selsiy va Kelvin", deep:true, html:`
   <div class="formula">T (K) = t (°C) + 273,15</div>
   <p>Kundalik hayotda Selsiy shkalasini ishlatamiz: suv 0 darajada muzlaydi, 100 darajada qaynaydi. Fizikada esa Kelvin shkalasi qulay, chunki u mutlaq noldan boshlanadi va unda manfiy son yo'q. Xona harorati 20 °C taxminan 293 K, tana harorati 310 K.</p>
   <p>Olimlar laboratoriyada mutlaq nolga milliarddan bir darajagacha yaqinlashgan, lekin unga to'liq yetish mumkin emas. Koinotning eng sovuq joylarida ham harorat 2,7 K — bu 29-darsda uchraydigan fon nurlanishining harorati.</p>`},
 {lbl:X, h:"Iliqlik — rahmat", html:`
   <p>Issiqlikning siri ochildi: u molekulalarning harakati. Bu harakat issiqdan sovuqqa uch yo'l bilan o'tadi va tanamiz uni bir daraja ichida ushlab turadi.</p>
   <p>Sovuqda iliqlik, issiqda salqinlik beradigan, bandalariga alohida mehr ko'rsatuvchi Zotning ismi:</p>
   ${nm(13)}
   <p>Dunyodagi barcha mehr-shafqatning manbai haqida Payg'ambarimiz sollallohu alayhi vasallam shunday deganlar: «Alloh rahmatni yuz qism qildi. To'qson to'qqiz qismini O'z huzurida qoldirdi va yerga bir qismini tushirdi. Ana shu bir qism sababli maxluqotlar bir-biriga rahm qiladi» (Muslim, 2752). Ona bolasini bag'riga bosib isitishi ham shu bir qismdan.</p>
   <p>Bugun issiq choy ichganingizda yoki ko'rpaga o'ranganingizda, iliqlik qayerdan kelayotganini eslang.</p>`}
]);

// ---------------- 14-dars: Suvning g'aroyib xossasi ----------------
story(14, [
 {lbl:B, h:"Qoidani buzgan modda", html:`
   <p>O'tgan darsda sovigan narsaning molekulalari sekinlashishini ko'rdik. Sekinlashgan molekulalar bir-biriga yaqinroq joylashadi, shuning uchun deyarli hamma moddalar soviganda siqiladi va qotganda og'irlashadi. Qattiq temir erigan temirda cho'kadi, qotgan yog' suyuq yog'ning tubiga tushadi.</p>
   <p>Bitta modda bu qoidaga bo'ysunmaydi. U shunchalik tanishki, uning g'alatiligini sezmaymiz ham: stakandagi muz suvning ustida suzadi. Bugun shu istisnoni va uning oqibatlarini o'rganamiz.</p>`},
 {lbl:F, h:"To'rt daraja siri", html:`
   <p>Suvni sovita boshlasak, u avval boshqa moddalar kabi siqiladi va og'irlashadi. Lekin plyus to'rt darajaga yetganda kutilmagan ish bo'ladi: undan sovigan sari suv <b>kengaya</b> boshlaydi. Muzga aylanganda esa hajmi birdan to'qqiz foizga oshadi. Qishda suv to'la shisha yorilishi, quvurlarning yorilishi shundan.</p>
   <p>Demak, suv to'rt darajada eng og'ir bo'ladi, muz esa suvdan yengil. Bu oddiy fakt qishda ko'llarda nima bo'lishini butunlay o'zgartiradi. Sovigan suv og'irlashib tubga cho'kadi, toki butun ko'l to'rt darajaga yetguncha. Undan sovigan suv esa yengillashib, tepada qoladi va o'sha yerda muzlaydi.</p>
   <p>Quyidagi tajribada ko'lni qishda kuzating. Keyin «Agar muz cho'kkanida» tugmasini bosib, boshqa moddalar kabi bo'lganda nima bo'lishini ko'ring.</p>`},
 {lbl:F, h:"Bitta istisnoning oqibatlari", html:`
   <p>Haqiqiy ko'lda muz qopqoq bo'lib, ostidagi suvni sovuqdan to'sdi va baliqlar tubda to'rt darajali suvda qishladi. Ikkinchi holatda esa muz cho'kib, ko'l tubidan boshlab to'lib muzladi. Yozda quyosh bunday ko'lning faqat ustini eritardi. Yildan-yilga muz ko'payib, dengizlarning katta qismi muz bo'lakka aylanardi.</p>
   <p>Suvning yana bir g'alati xossasi bor: uni isitish juda «qimmat». Bir kilogramm suvni bir darajaga isitish uchun temirnikidan to'qqiz barobar ko'p energiya kerak. Shuning uchun dengiz yozda issiqni yutib, qishda asta qaytaradi va sohildagi shaharlarning iqlimi yumshoq bo'ladi. Tanamizning oltmish foizi suv bo'lgani ham bejiz emas: o'tgan darsdagi termostat aynan shu xossaga tayanadi.</p>`},
 {lbl:CH, h:"Nega aynan suv?", html:`
   <p>Fizika bu istisnoning sababini biladi. Suv molekulasi burchak shaklida va molekulalar bir-biriga maxsus bog'lar bilan ulanadi. Muzda ular olti burchakli, ichi bo'sh panjara hosil qiladi. Bu panjara suyuq suvdagidan ko'proq joy egallaydi, shuning uchun muz yengil. Qor parchalarining olti qirrali bo'lishi ham shundan.</p>
   <p>Lekin sababni bilish savolni yopmaydi, uni chuqurlashtiradi. Koinotdagi millionlab moddalar ichida aynan hayot uchun eng zarur bo'lgan, Yerning uchdan ikki qismini qoplagan, tanamizning asosini tashkil qilgan modda shu noyob xossalarga ega. Molekulaning burchagi biroz boshqacha bo'lganida, muz cho'kardi.</p>
   ${ar(14,0)}
   <p><b>Ma'nosi:</b> Va har bir tirik narsani suvdan qildik. Hali ham iymon keltirmaydilarmi? <span class="src">— Anbiyo, 30</span></p>
   <p>Oyat hayotni suvga bog'laydi va darhol savol beradi. Suvni o'rgangan odam bu savolning og'irligini yaxshiroq his qiladi: hayot suvga tayanadi, suv esa nozik tanlangan xossalarga.</p>`},
 {lbl:D, h:"Issiqlik sig'imi", deep:true, html:`
   <div class="formula">Q = c · m · Δt</div>
   <p>Jismni isitish uchun kerak bo'ladigan issiqlik uning massasiga, harorat farqiga va moddaning <b>solishtirma issiqlik sig'imi</b>ga (c) bog'liq. Suv uchun c = 4186 J/(kg·°C). Masalan, bir litr suvni 20 darajadan qaynaguncha isitish uchun 4186 × 1 × 80 ≈ 335 000 joul kerak.</p>
   <p>Suvni bug'ga aylantirish undan ham qimmat: har kilogrammiga 2,26 million joul. Ter bug'langanda tanani shunchalik yaxshi sovitishining sababi shu.</p>`},
 {lbl:X, h:"Muz qopqog'i", html:`
   <p>Stakandagi muz bo'lagidan boshlab, butun suv olamini saqlab turgan tartibni ko'rdik: suv to'rt darajada eng og'ir, muz esa yengil.</p>
   <p>Maxluqotlarini zarardan oldindan asrab qo'yuvchi, o'ta shafqatli Zotning ismi:</p>
   ${nm(14)}
   <p>Qishda ko'l ustidagi muzga qarasangiz, u sovuqning belgisidek tuyuladi. Aslida esa u ostidagi jonzotlar ustiga yopilgan ko'rpa.</p>
   <p>Uyda sinab ko'ring: plastik idishga suv to'ldirib, sathini belgilang va muzlatgichga qo'ying. Ertasi kuni muz belgidan qancha ko'tarilganini ko'ring. Suv ichganingizda esa Payg'ambarimiz o'rgatganidek «Alhamdulillah» deng: bu oddiy ichimlik koinotdagi eng g'aroyib moddalardan biri.</p>`}
]);

// ---------------- 15-dars: Bug'lanish va yomg'ir ----------------
story(15, [
 {lbl:B, h:"Osmondagi besh yuz tonna", html:`
   <p>Yoz kuni osmonda oppoq, paxtadek bulut suzib yuribdi. U yengil ko'rinadi. Olimlar o'lchab ko'rishgan: o'rtacha shunday bulutda besh yuz tonnaga yaqin suv bor. Bu ellikta yuk mashinasining yuki.</p>
   <p>O'tgan darsda suvning xossalarini o'rgandik. Bugun uning safarini kuzatamiz: shuncha suv osmonga qanday chiqadi, u yerda qanday turadi va nega aynan kerakli joyga tushadi?</p>`},
 {lbl:F, h:"Suvning doiraviy safari", html:`
   <p>Safar dengizdan boshlanadi. Quyosh suv yuzasini isitadi, eng tez molekulalar suvdan uzilib, havoga ko'tariladi. Bu <b>bug'lanish</b>. Har yili Yer yuzidan yarim million kub kilometrga yaqin suv shu yo'l bilan ko'tariladi. Bug' ko'zga ko'rinmaydi va havo bilan birga yuqoriga chiqadi.</p>
   <p>Yuqorida havo sovuq. Bug' sovib, juda mayda tomchilarga aylanadi — bu <b>kondensatsiya</b>. Milliardlab shunday tomchilar yig'ilib bulut bo'ladi. Shamol bulutni quruqlik tomon haydaydi. Tomchilar bir-biriga qo'shilib kattalashadi va og'irlashgach, yomg'ir yoki qor bo'lib tushadi. Suv daryolarga yig'ilib, yana dengizga qaytadi.</p>
   <p>Bu aylanishni Quyosh yurgizadi. Quyidagi tajribada Quyosh issiqligini o'zgartirib, nima bo'lishini kuzating.</p>`},
 {lbl:F, h:"Bulut nega tushib ketmaydi?", html:`
   <p>Tajribada issiqlik oshganda bug' ko'paydi, bulut to'ldi va yomg'ir yog'di, yer esa ko'kardi. Endi boshidagi savolga qaytaylik: besh yuz tonna suv havoda qanday turadi?</p>
   <p>Gap tomchilarning o'lchamida. Bulutdagi tomchilar shunchalik maydaki, ular changdek juda sekin tushadi, pastdan ko'tarilayotgan iliq havo esa ularni yana yuqoriga ko'taradi. Faqat tomchilar million barobar kattalashganda, havo ularni ushlab tura olmaydi.</p>
   <p>Bu safarda yana bir muhim ish bajariladi. Dengiz suvi sho'r, uni ichib bo'lmaydi. Lekin bug'langanda faqat suv ko'tariladi, tuz dengizda qoladi. Bulutdan toza, chuchuk suv yog'adi. Bu — sayyoradagi eng katta suv tozalash inshooti va u bepul ishlaydi.</p>`},
 {lbl:CH, h:"Kim buyurdi?", html:`
   <p>Suvning aylanishida ko'p narsa ishtirok etadi: Quyosh, dengiz, shamol, sovuq havo qatlami, tog'lar. Ularning hech biri boshqasidan xabardor emas. Quyosh shamolni bilmaydi, shamol tog'ni bilmaydi. Shunga qaramay, ular birgalikda bitta ishni bajaradi: sho'r suvni tozalab, minglab kilometrga tashib, quruq yerga sepadi.</p>
   <p>Fizika har bir bosqichni alohida tushuntiradi. Lekin bosqichlarning bir maqsadga xizmat qiladigan qilib bog'langanini bosqichlarning o'zi tushuntirmaydi. Qur'on shu bosqichlarni tartibi bilan sanab, ularning Egasini bildiradi:</p>
   ${ar(15,0)}
   <p><b>Ma'nosi:</b> Alloh shamollarni yuboradi, ular bulutni qo'zg'atadi. So'ng U uni osmonda xohlaganicha yoyadi va parcha-parcha qiladi. Bas, uning orasidan yomg'ir chiqayotganini ko'rasan. <span class="src">— Rum, 48</span></p>
   <p>Shamol, bulutning ko'tarilishi, yoyilishi, to'planishi va yomg'ir — hozir o'rgangan bosqichlarimiz. Boshqa oyatda yomg'irning miqdori ham aytiladi:</p>
   ${ar(15,2)}
   <p><b>Ma'nosi:</b> Osmondan o'lchov bilan suv tushirdik va uni yerga joylashtirdik. <span class="src">— Mu'minun, 18</span></p>`},
 {lbl:D, h:"Aylanish raqamlarda", deep:true, html:`
   <p>Bir kilogramm suvni bug'ga aylantirish uchun 2,26 million joul kerak. Yiliga yarim million kub kilometr suv bug'lanishini hisobga olsak, Quyosh bu ishga insoniyat ishlatadigan barcha energiyadan minglab barobar ko'p energiya sarflaydi.</p>
   <p>Suv molekulasi atmosferada o'rtacha to'qqiz kun qoladi, keyin yog'in bo'lib tushadi. Yerdagi suvning umumiy miqdori esa deyarli o'zgarmaydi. Bugun ichgan suvingiz ming yillar davomida shu aylanishdan qayta-qayta o'tgan: u bir paytlar bulut, qor, daryo va dengiz bo'lgan.</p>`},
 {lbl:X, h:"O'lik yerning tirilishi", html:`
   <p>Osmondagi besh yuz tonna jumbog'i yechildi: suv bug' bo'lib ko'tariladi, mayda tomchilar bo'lib turadi va kattalashgach, chuchuk yomg'ir bo'lib qaytadi.</p>
   <p>Har bahorda bu yomg'ir bilan qurib yotgan yerga hayot beruvchi Zotning ismi:</p>
   ${nm(15)}
   ${ar(15,1)}
   <p><b>Ma'nosi:</b> Bas, Allohning rahmati izlariga qara: U yerni o'likligidan keyin qanday tiriltiradi! <span class="src">— Rum, 50</span></p>
   <p>Qur'on bu manzarani qayta tirilishning har yili ko'z oldimizda takrorlanadigan namunasi sifatida ko'rsatadi. Payg'ambarimiz esa yomg'irni yulduzlarga bog'lashdan qaytarib, «Allohning fazli va rahmati bilan yomg'ir yog'di» deyishni o'rgatganlar (Buxoriy 846, Muslim 71). Keyingi yomg'irda shu so'zni ayting va tomchining dengizdan sizgacha bosgan yo'lini eslang.</p>`}
]);

// ---------------- 16-dars: Tebranish va to'lqin ----------------
story(16, [
 {lbl:B, h:"Stadiondagi to'lqin", html:`
   <p>Futbol stadionida muxlislar navbat bilan o'rnidan turib o'tiradi va tribunalar bo'ylab «to'lqin» yuguradi. U butun stadionni aylanib chiqadi. Lekin birorta muxlis o'z o'rnidan siljimagan: har kim faqat turib, o'tirgan.</p>
   <p>Unda stadionni aylanib chiqqan narsa nima edi? Bu savolning javobi tovush, yorug'lik, radio va telefonni tushunishning kaliti. Keyingi besh darsimiz shu kalit bilan ochiladi.</p>`},
 {lbl:F, h:"Tebranish va uning tarqalishi", html:`
   <p>Avval oddiyroq hodisadan boshlaymiz. Arg'imchoq borib-keladi, soat mayatnigi u yoqdan-bu yoqqa boradi, gitara tori titraydi, yurak uradi. Bir joyda takrorlanadigan bunday harakat <b>tebranish</b> deyiladi. Uning ikki asosiy o'lchovi bor. <b>Amplituda</b> — tebranishning kengligi: arg'imchoq qanchalik baland chiqadi. <b>Chastota</b> — bir soniyada nechta tebranish bo'ladi. U gers (Gs) bilan o'lchanadi.</p>
   <p>Endi tebranayotgan narsa qo'shnisiga bog'langan bo'lsa-chi? U qo'shnisini ham tebratadi, u esa keyingisini. Tebranish zanjir bo'ylab yuguradi. Mana shu — <b>to'lqin</b>: tebranishning bir joydan boshqa joyga tarqalishi. Stadionda ham shunday bo'ldi: har bir muxlis qo'shnisidan keyin turdi.</p>
   <p>Quyidagi tajribada to'lqin hosil qiling va ko'k nuqtalarga qarang: ular o'ngga ketyaptimi yoki faqat yuqori-pastga?</p>`},
 {lbl:F, h:"To'lqin nimani tashiydi?", html:`
   <p>Nuqtalar faqat yuqori-pastga tebrandi, to'lqin esa o'ngga yugurdi. Demak, to'lqin <b>moddani tashimaydi</b>. Dengizdagi to'lqin qirg'oqqa yuguradi, lekin suv ustidagi qayiq joyida chayqalib turaveradi.</p>
   <p>To'lqin tashiydigan narsa — <b>energiya va ma'lumot</b>. Toshni ko'lga tashlasangiz, doiralar qirg'oqdagi qamishni qimirlatadi: energiya yetib bordi. Do'stingiz gapirsa, havo to'lqini qulog'ingizga uning so'zini olib keladi: ma'lumot yetib bordi, havo esa joyida qoldi.</p>
   <p>Tajribada chastotani oshirganingizda to'lqinlar zichlashdi. Ikki qo'shni cho'qqi orasidagi masofa <b>to'lqin uzunligi</b> deyiladi. Chastota qancha katta bo'lsa, to'lqin shuncha qisqa. Suvdagi to'lqin, tovush, radio, yorug'lik — hammasi shu qoidaga bo'ysunadi, faqat tebranayotgan narsa har xil.</p>`},
 {lbl:CH, h:"Sodda qoidadan cheksiz naqsh", html:`
   <p>Hozir o'tirgan xonangizdan bir vaqtning o'zida minglab to'lqinlar o'tmoqda: yuzlab radiostansiya, telefon signallari, simsiz internet, deraza ortidagi tovushlar, chiroq nuri. Ular bir-birining ichidan o'tadi, lekin aralashib ketmaydi. Telefoningiz shu shovqin ichidan faqat o'ziga tegishli signalni topadi.</p>
   <p>To'lqinlarning matematikasi juda sodda: bir necha qator formula. Lekin shu sodda qoidadan chiqadigan shakllar cheksiz: qum barxanlaridagi chiziqlar, ko'ldagi doiralar, sozning ohangi, kamalak. Fizika formulani beradi. Nega olam bunchalik sodda qoidalar ustiga qurilgani va bu qoidalardan bunchalik go'zallik chiqishi esa formulaning ichida yo'q. Eynshteyn ham bunga hayron qolgan: uning aytishicha, olamning eng tushunarsiz tomoni — uni tushunish mumkinligi.</p>
   ${ar(16,0)}
   <p><b>Ma'nosi:</b> U osmonlar va yerni misli yo'q qilib yaratuvchidir. Biror ishni iroda qilsa, unga faqat «Bo'l!» deydi, u bo'ladi. <span class="src">— Baqara, 117</span></p>
   <p>«Badi'» — namunasiz, birinchi bo'lib va go'zal qilib yaratuvchi degani. Bitta qisqa amr va undan chiqadigan cheksiz xilma-xillik — to'lqinlar buning yaqqol misoli.</p>`},
 {lbl:D, h:"To'lqin formulasi", deep:true, html:`
   <div class="formula">v = λ · f</div>
   <p>To'lqin tezligi (v) to'lqin uzunligi (λ, lyambda) bilan chastotaning (f) ko'paytmasiga teng. Masalan, havoda tovush tezligi 343 m/s. Chastotasi 343 Gs bo'lgan tovushning to'lqin uzunligi 343 ÷ 343 = 1 metr. Chastota ikki barobar oshsa, to'lqin ikki barobar qisqaradi.</p>
   <p>Galiley yoshligida cherkovdagi qandilning tebranishini o'z tomir urishi bilan o'lchab, qiziq narsani sezgan: qandil keng tebranadimi, tor tebranadimi, bir marta borib-kelishiga deyarli bir xil vaqt ketadi. Mayatnikli soatlar shu kashfiyot asosida yasalgan.</p>`},
 {lbl:X, h:"Olam — to'lqinlar dengizi", html:`
   <p>Stadiondagi jumboq yechildi: joyidan qo'zg'almagan muxlislar orqali tebranishning o'zi yugurgan. To'lqin moddani emas, energiya va xabarni tashiydi.</p>
   <p>Sodda qoidalardan misli ko'rilmagan xilma-xillik chiqaruvchi Zotning ismi:</p>
   ${nm(16)}
   ${ar(16,1)}
   <p><b>Ma'nosi:</b> Osmonni ko'tardi va mezonni (o'lchovni) qo'ydi. <span class="src">— Rahmon, 7</span></p>
   <p>Bugun bir daqiqa ko'lmak yoki piyoladagi suvga barmog'ingizni tekkizib, tarqalgan doiralarga qarang. Keyingi darslarda tovush va yorug'likni o'rganganimizda, aynan shu doiralarni eslaymiz.</p>`}
]);

// ---------------- 17-dars: Tovush va eshitish ----------------
story(17, [
 {lbl:B, h:"Tanish ovoz", html:`
   <p>Qo'shni xonadan onangiz ismingizni aytib chaqirdi. Siz uni ko'rmadingiz, lekin darhol tanidingiz: bu ovozni milliardlab ovoz ichidan ajrata olasiz. Hatto kayfiyatini ham sezdingiz.</p>
   <p>O'tgan darsda to'lqin energiya va xabar tashishini o'rgandik. Bugun shu to'lqinlarning eng tanishi — tovushni o'rganamiz: u qanday tug'iladi, qanday yetib keladi va quloq uni qanday tutadi.</p>`},
 {lbl:F, h:"Havodagi to'lqin", html:`
   <p>Kaftingizni tomog'ingizga qo'yib, «a-a-a» deng. Barmoqlaringiz titroqni sezadi. Har qanday tovush shunday boshlanadi: nimadir tebranadi. Ovoz boylamlari, gitara tori, karnay pardasi, qo'ng'iroq.</p>
   <p>Tebranayotgan narsa yonidagi havoni siqadi va siyraklashtiradi. Bu siqilish qo'shni havo qatlamiga, u esa keyingisiga o'tadi. Shunday qilib, havoda to'lqin yuguradi — <b>tovush</b> shu. U havoda sekundiga 343 metr, suvda to'rt barobar, po'latda o'n yetti barobar tez tarqaladi. Tashiydigan hech narsa bo'lmagan joyda, masalan koinot bo'shlig'ida, tovush yo'q.</p>
   <p>Tovushning ingichka yoki yo'g'onligi chastotaga bog'liq. Inson qulog'i taxminan 20 dan 20 000 gersgacha eshitadi. Quyidagi tajribada o'z chegarangizni sinab ko'ring, so'ng chaqmoqqacha bo'lgan masofani hisoblashni o'rganing.</p>`},
 {lbl:F, h:"Quloq ichidagi safar", html:`
   <p>Tajribada yuqori chastotalarda tovush «yo'qoldi»: u hamon bor edi, lekin qulog'ingiz uni tutmadi. Ko'rshapalak ana shunday, biz eshitmaydigan ultratovush chiqaradi va uning aks-sadosi bilan qorong'ida yo'l topadi. Fillar esa juda past tovushlar bilan kilometrlab masofada xabarlashadi.</p>
   <p>Endi to'lqin quloqqa yetdi. U quloq pardasini tebratadi. Parda bu titroqni uchta mitti suyakchaga uzatadi. Ulardan biri, uzangicha, tanamizdagi eng kichik suyak: bor-yo'g'i uch millimetr. Suyakchalar titroqni kuchaytirib, ichki quloqdagi chig'anoqqa o'tkazadi. Chig'anoq — suyuqlik to'la, spiral shaklidagi naycha. Uning ichida o'n besh mingga yaqin tukli hujayra saf tortgan va har biri o'z chastotasiga javob beradi, xuddi pianino klavishlaridek.</p>
   <p>Hujayralar titroqni elektr signaliga aylantiradi va signal asab orqali miyaga boradi.</p>`},
 {lbl:CH, h:"Titroq qanday qilib «ona»ga aylanadi?", html:`
   <p>Fizika va biologiya shu yergacha har bir qadamni kuzatib kela oladi: tebranish, to'lqin, parda, suyakcha, hujayra, signal. Lekin oxirgi qadam hali sir. Miyaga yetib kelgan narsa — elektr impulslari. Ularda ovoz yo'q, ohang yo'q, mehr yo'q. Siz esa onangizning ovozini eshitasiz va uni taniysiz. Impulslar qanday qilib eshitish tajribasiga aylanishi — bugungi ilmning eng qiyin ochiq savollaridan biri.</p>
   <p>Quloqning o'lchovi ham hayratli. U havo bosimining milliarddan bir ulushicha o'zgarishini sezadi. Agar biroz sezgirroq bo'lganida, havo molekulalarining tartibsiz urilishini doimiy shovqin bo'lib eshitardik.</p>
   ${ar(17,0)}
   <p><b>Ma'nosi:</b> Alloh sizlarni onalaringiz qornidan hech narsani bilmagan holingizda chiqardi va sizlarga quloq, ko'zlar va qalblar berdi, shoyad shukr qilsangiz. <span class="src">— Nahl, 78</span></p>
   <p>Oyatda bilim yo'llari sanalgan va eshitish birinchi turibdi. Go'dak ham dunyoni avval quloq bilan taniydi: ona qornidayoq onasining ovozini eshita boshlaydi.</p>`},
 {lbl:D, h:"Tovush tezligi va Forobiy", deep:true, html:`
   <table class="tbl"><tr><th>Muhit</th><th>Tovush tezligi</th></tr>
    <tr><td>Havo (20 °C)</td><td>343 m/s</td></tr><tr><td>Suv</td><td>≈ 1480 m/s</td></tr><tr><td>Po'lat</td><td>≈ 5900 m/s</td></tr></table>
   <p>Yorug'lik tovushdan deyarli million barobar tez. Shuning uchun chaqmoqni darhol ko'ramiz, momaqaldiroqni esa keyin eshitamiz. Oradagi soniyalarni 343 ga ko'paytirsangiz, chaqmoqqacha masofa metrlarda chiqadi: uch soniya — taxminan bir kilometr.</p>
   <p>Tovush ilmiga vatandoshimiz Abu Nasr Forobiy katta hissa qo'shgan. U «Musiqa haqida katta kitob»ida tovushning tebranishdan hosil bo'lishini va ohanglar orasidagi nisbatlarni ilmiy tahlil qilgan.</p>`},
 {lbl:X, h:"Eshitadigan va Eshittiradigan", html:`
   <p>Tanish ovozning yo'lini kuzatdik: tomoqdagi titroq, havodagi to'lqin, quloqdagi uch suyakcha, o'n besh ming hujayra va miyadagi sir.</p>
   <p>Bizga eshitishni bergan Zot, albatta, O'zi ham eshituvchidir. Uning ismi:</p>
   ${nm(17)}
   <p>Bizning eshitishimiz cheklangan: yigirma gersdan yigirma ming gersgacha, yaqin masofadan, bir vaqtda bir-ikki ovozni. As-Sami' esa bir vaqtda barcha maxluqotlarning ovozini, ichdagi pichirlashni ham aralashtirmay eshitadi. Qur'onda U shunday deydi: «Bandalarim Men haqimda so'rasalar, Men yaqinman. Duo qiluvchi Menga duo qilganda, duosini ijobat qilaman» (Baqara, 186 — ma'nosi).</p>
   <p>Bugun bir daqiqa ko'zingizni yumib, atrofdagi tovushlarni sanang. Keyin ovoz chiqarmay bir duo qiling: uni ham Eshituvchi bor.</p>`}
]);
SOURCES[17] = [["quran","Nahl, 78; Baqara, 186"],["farobiy"],["anatomy"]];

// ---------------- 18-dars: Yorug'lik nima? ----------------
story(18, [
 {lbl:B, h:"Gugurt chaqilgan xona", html:`
   <p>Tunda chiroq o'chdi. Xona qop-qorong'i: stol ham, eshik ham, o'z qo'lingiz ham yo'qdek. Gugurt chaqdingiz va bir lahzada butun xona paydo bo'ldi.</p>
   <p>Narsalar joyida turgan edi, yo'q bo'lgan narsa — yorug'lik. U bo'lmasa, ko'z bor-u, ko'rish yo'q. O'tgan ikki darsda to'lqin va tovushni o'rgandik. Bugun to'lqinlarning eng tezi va eng sirlisi bilan tanishamiz.</p>`},
 {lbl:F, h:"Eng tez to'lqin", html:`
   <p>Yorug'lik ham to'lqin, lekin tovushdan muhim farqi bor. Tovushga havo kerak, yorug'likka esa hech narsa kerak emas: u bo'm-bo'sh koinotdan bemalol o'tadi. Aks holda Quyosh nuri bizga yetib kelmasdi. Bu to'lqinda havo emas, elektr va magnit maydonlari tebranadi, shuning uchun u <b>elektromagnit to'lqin</b> deyiladi.</p>
   <p>Uning tezligi — sekundiga 300 000 kilometr. Bir soniyada u Yerni yetti yarim marta aylanib chiqa oladi. Koinotda bundan tez hech narsa yo'q.</p>
   <p>16-darsda har bir to'lqinning uzunligi borligini ko'rdik. Yorug'lik to'lqinlari juda qisqa: metrning milliarddan bir necha yuz qismi (nanometr). Ko'zimiz 380 dan 750 nanometrgacha bo'lganlarini ko'radi va har bir uzunlikni alohida rang sifatida qabul qiladi. Quyida to'lqin uzunligini o'zgartirib ko'ring va ko'rinadigan oraliqdan tashqariga ham chiqing.</p>`},
 {lbl:F, h:"Ko'rinmaydigan yorug'lik", html:`
   <p>Tajribada ko'rinadigan ranglar tor bir tasma ekanini ko'rdingiz. Undan tashqarida ham «yorug'lik» bor, faqat ko'zimiz uni tutmaydi. Qizildan uzunroq to'lqinlar — infraqizil nurlar: ularni issiqlik sifatida sezamiz. Undan ham uzunlari — radio to'lqinlar. Binafshadan qisqaroqlari — ultrabinafsha nurlar: terini qoraytiradi. Undan ham qisqalari — rentgen nurlari. Bularning hammasi bitta oila, farqi faqat to'lqin uzunligida.</p>
   <p>Yorug'lik to'g'ri chiziq bo'ylab tarqaladi, silliq sirtdan qaytadi va bir muhitdan boshqasiga o'tganda sinadi: stakandagi qoshiq siniqdek ko'rinishi shundan. Ko'pchilik narsalar o'zi nur chiqarmaydi, faqat tushgan nurni qaytaradi. Oy ham shunday: u Quyosh nurini bizga qaytaruvchi ulkan ko'zgu.</p>
   <p>Qadimgi olimlar ko'zdan nur chiqib, narsalarni «paypaslaydi» deb o'ylagan. Ibn al-Haysam ming yil oldin tajribalar bilan buning aksini isbotladi: nur narsalardan ko'zga keladi.</p>`},
 {lbl:CH, h:"Hamma narsani ko'rsatadigan narsaning o'zi nima?", html:`
   <p>Yorug'lik to'lqin dedik. Lekin XX asr boshida fiziklar uning zarra kabi ham harakat qilishini aniqladi: u mayda energiya ulushlari — <b>fotonlar</b> bo'lib keladi. Xo'sh, u to'lqinmi yoki zarrami? Javob: tajribaga qarab, ikkalasi ham. Bunday narsani kundalik tasavvurimizga sig'dirib bo'lmaydi. Fizika yorug'likning har bir xossasini nihoyatda aniq hisoblaydi, lekin uning mohiyati hamon hayratga soladi.</p>
   <p>Bunda nozik bir ma'no bor: hamma narsani ko'rsatadigan narsaning o'zi sirli. Qur'on moddiy yorug'likni ne'mat sifatida eslatadi:</p>
   ${ar(18,1)}
   <p><b>Ma'nosi:</b> U Quyoshni ziyo, Oyni esa nur qilgan Zotdir. <span class="src">— Yunus, 5</span></p>
   <p>Boshqa bir oyatda esa «nur» so'zi ancha yuksak ma'noda keladi:</p>
   ${ar(18,0)}
   <p><b>Ma'nosi:</b> Alloh osmonlar va yerning Nuridir. <span class="src">— Nur, 35</span></p>
   <p class="note">Muhim eslatma: bu oyatdagi «nur» fizik yorug'lik emas. Alloh yaratgan narsalariga o'xshamaydi. Mufassirlar oyatni «osmonlar va yerni munavvar qiluvchi, ularning ahlini hidoyat qiluvchi» deb izohlagan. Fizik yorug'lik bu ma'noni tushunish uchun bir misol, xolos: u narsalarni ko'rsatgani kabi, hidoyat haqiqatni ko'rsatadi. Yunus 5-oyatidagi «ziyo» va «nur» farqini ba'zi mufassirlar Quyoshning o'zi yonishi va Oyning nurni qaytarishi bilan izohlagan.</p>`},
 {lbl:D, h:"Ibn al-Haysam va qorong'i xona", deep:true, html:`
   <p>Ibn al-Haysam (965–1040) qorong'i xonaning devoridagi kichik teshikdan kirgan nur qarshi devorda tashqaridagi manzaraning teskari tasvirini hosil qilishini o'rgangan. Bu qurilma «kamera obskura» deb ataladi va fotoapparatning bobosi hisoblanadi. Tasvirning teskari tushishi yorug'lik to'g'ri chiziq bo'ylab tarqalishining isboti edi.</p>
   <p>Uning yetti jildli «Kitob al-manozir» asari lotin tiliga tarjima qilinib, Yevropada olti yuz yil davomida optika bo'yicha asosiy kitob bo'lgan. Eng muhimi, u har bir fikrni tajriba bilan tekshirishni talab qilgan.</p>`},
 {lbl:X, h:"Bitta Quyosh, son-sanoqsiz oynalar", html:`
   <p>Gugurt chaqilgan xonadan boshlab, yorug'likni tanidik: u bo'shliqdan o'tadigan, eng tez, ko'zimiz faqat kichik bir qismini ko'radigan to'lqin.</p>
   ${nm(18)}
   <p>Risola-i Nurda shunday misol bor. Quyosh chiqqanda dengizdagi har bir to'lqin, har bir shudring tomchisi, har bir shisha siniq uning kichik aksini ko'rsatadi. Quyosh esa bitta va u bularning hammasiga bir vaqtda, hech qiynalmay yetadi. Bu misol bitta Zotning son-sanoqsiz maxluqotga bir vaqtda qanday yaqin bo'lishini tushunishga yordam beradi.</p>
   <p>Bugun quyoshli kunda bir piyola suvga qarang: unda Quyoshning aksi bor. Keyin qo'shni piyolaga qarang: unda ham bor.</p>`}
]);
