// Ilm va iymon: savol-javob
const QA_INTRO = `<p class="ar">ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ ۖ وَجَادِلْهُم بِالَّتِي هِيَ أَحْسَنُ</p>
 <p><b>Ma'nosi:</b> Robbingning yo'liga hikmat va chiroyli mav'iza bilan da'vat qil va ular bilan eng go'zal usulda munozara qil. <span class="src">— Nahl, 125</span></p>
 <p><b>Suhbat odobi:</b> bahsda maqsad g'alaba emas, haqiqat. Muloyim gapiring, suhbatdoshingizning fikrini to'g'ri tushunganingizni aniqlang, bilmagan narsangizni «bilmayman» deb ayting. Ilmiy faktlarni bo'rttirmang: noto'g'ri dalil eng to'g'ri fikrga ham zarar qiladi.</p>`;

const QA = [
 {q:"Koinot o'z-o'zidan paydo bo'lishi mumkinmi?", a:`
  <p>Kalom olimlarining, jumladan Imom G'azzoliyning mashhur dalili uch qadamdan iborat:</p>
  <ol><li>Boshlanishi bor har bir narsaning sababi bor.</li><li>Koinotning boshlanishi bor.</li><li>Demak, koinotning sababi bor.</li></ol>
  <p>Ikkinchi qadamni zamonaviy kosmologiya kuchli qo'llab-quvvatlaydi: Katta portlash nazariyasiga ko'ra, koinot taxminan 13,8 milliard yil oldin boshlangan (29-dars).</p>
  <p>Ba'zilar «kvant vakuumida zarralar o'z-o'zidan paydo bo'ladi» deydi. Lekin fizikadagi vakuum «hech narsa» emas: u energiyaga, qonunlarga va fazoga ega bo'lgan holat. Demak, savol shunchaki bir qadam orqaga suriladi: o'sha vakuum va uning qonunlari qayerdan kelgan?</p>
  <p class="note">Xolislik uchun: bu dalil — falsafiy dalil, laboratoriya tajribasi emas. Unga qarshi turli e'tirozlar ham bor. Ammo «hech narsa»dan sababsiz «nimadir» paydo bo'lishi aql uchun eng qiyin qabul qilinadigan fikr.</p>`},
 {q:"Katta portlash nazariyasi Yaratuvchini inkor qiladimi?", a:`
  <p>Yo'q. Aksincha, bu nazariyani birinchi bo'lib taklif qilgan olim — Jorj Lemetr ham fizik, ham ruhoniy bo'lgan. Uzoq vaqt davomida ba'zi materialist olimlar bu nazariyani «koinotning boshlanishi bor» degan diniy fikrga juda o'xshagani uchun qabul qilishni istamagan.</p>
  <p>Katta portlash koinot qanday rivojlanganini tasvirlaydi. Lekin u «nega umuman nimadir bor?» degan savolga javob bermaydi.</p>
  <p class="note">Ehtiyot bo'ling: Qur'on oyatlarini har bir yangi nazariyaga «aynan shu» deb bog'lash xato. Ilm o'zgarishi mumkin, Qur'on esa o'zgarmaydi. Oyatlarni tafakkur uchun keltirish to'g'ri, «isbot» qilib ko'rsatish esa xavfli.</p>`},
 {q:"Fizika qonunlari hamma narsani tushuntirsa, Xudoga ehtiyoj qoladimi?", a:`
  <p>Qonun hodisani <b>tasvirlaydi</b>, lekin uni <b>keltirib chiqarmaydi</b>. Nyutonning tortishish qonuni olmaning qanday tushishini tasvirlaydi, ammo olmani o'zi tushirmaydi (1-dars).</p>
  <p>Misol: dvigatelning qanday ishlashini to'liq tushunsangiz, «demak, mashinani hech kim yasamagan» degan xulosa chiqmaydi. Aksincha, mexanizm qanchalik puxta bo'lsa, ustaning mahorati shunchalik ravshan ko'rinadi.</p>
  <p>Bundan tashqari, «qonunlar nega aynan shunday va nega ular umuman bor?» degan savol fizikaning o'zi javob bera oladigan savol emas.</p>`},
 {q:"«Hammasi tasodif» degan fikrga nima deyish mumkin?", a:`
  <p>Koinotdagi asosiy doimiylarning hayot uchun nozik sozlangani (30-dars) ko'plab fiziklar tomonidan tan olingan. Tasodif bir-ikki moslikni tushuntirishi mumkin. Lekin bir-biridan mustaqil o'nlab sonlarning hammasi bir vaqtda «aynan kerakli» oraliqqa tushishi ehtimoli juda-juda kichik.</p>
  <p>Misol: qulfning 10 xonali kodini birinchi urinishda topish mumkin, lekin buni hech kim «tasodif» deb ishonmaydi, kodni bilgan deb o'ylaydi.</p>
  <p class="note">Xolislik uchun: ba'zi olimlar bu sonlar kelajakda chuqurroq nazariya bilan tushuntiriladi, deb umid qiladi. Lekin unda ham «o'sha chuqur nazariya nega aynan hayotga imkon beradigan shaklda?» degan savol qoladi.</p>`},
 {q:"Ko'p koinotlar (multiversum) gipotezasi Yaratuvchiga ehtiyojni yo'qotadimi?", a:`
  <p>Bu gipotezaga ko'ra, son-sanoqsiz koinotlar bor va biz shunchaki «omadli» koinotdamiz.</p>
  <ul><li>Hozircha boshqa koinotlarni kuzatish yoki sinab ko'rishning yo'li yo'q. Shuning uchun ko'pchilik olimlar uni isbotlangan ilm emas, gipoteza deb biladi.</li>
  <li>Koinotlarni «ishlab chiqaruvchi» mexanizm bo'lsa, uning o'zi ham juda aniq qonunlarga muhtoj bo'ladi. Shunday qilib, savol yo'qolmaydi, shunchaki bir pog'ona yuqoriga ko'tariladi.</li></ul>`},
 {q:"Xudoni kim yaratgan?", a:`
  <p>Bu savol «boshlanishi bor har bir narsaning sababi bor» degan qoidaga asoslanadi. Lekin Alloh — boshlanishi yo'q Zot (Al-Avval, 28-dars). Unga «kim yaratgan?» degan savol mos kelmaydi. Bu «doiraning burchagi nechta?» degan savolga o'xshaydi.</p>
  <p>Agar har bir yaratuvchining yana yaratuvchisi bo'lsa, sabablar zanjiri cheksiz orqaga ketardi va hech qachon boshlanmasdi. Demak, zanjirning boshida o'zi yaratilmagan, boshqa hech narsaga muhtoj bo'lmagan Zot bo'lishi kerak.</p>
  <p>Payg'ambarimiz bu vasvasa haqida oldindan ogohlantirgan va bunday fikr kelganda Allohdan panoh so'rab, to'xtashni o'rgatganlar (Buxoriy 3276, Muslim 134).</p>`},
 {q:"Ilm va din bir-biriga qarshimi?", a:`
  <p>Islom tarixida bunday emas. Qur'onning birinchi nozil bo'lgan so'zi — «O'qi!». Qur'on yuzlab marta osmon, yer, suv, hayvonlar va inson haqida tafakkur qilishga chaqiradi.</p>
  <p>Al-Xorazmiy, Al-Farg'oniy, Beruniy, Ibn Sino, Ibn al-Haysam, Al-Xoziniy kabi olimlar ilmni Allohni tanish yo'li deb bilgan (butun kurs davomida ularni uchratdik).</p>
  <p>Ilm «qanday?» degan savolga javob beradi, din esa «nima uchun?» va «Kim?» degan savollarga. Ular bir-birini to'ldiradi.</p>`},
 {q:"Qur'onda ilmiy «mo''jizalar» bormi va ulardan qanday foydalanish kerak?", a:`
  <p>Qur'on — avvalo hidoyat kitobi, fizika darsligi emas. Unda tabiat hodisalari tafakkurga chaqirish uchun keltiriladi.</p>
  <p>Ba'zi oyatlarning zamonaviy kashfiyotlarga mos keladigan talqinlari bor. Bu kursda ular doim «tafakkur uchun» belgisi bilan berildi, «isbot» sifatida emas. Sababi:</p>
  <ul><li>Ilmiy nazariyalar o'zgaradi. Oyatni o'zgaruvchan nazariyaga bog'lasangiz, nazariya o'zgarganda odamlar oyatga shubha qilishi mumkin.</li>
  <li>Ko'pgina «mo''jiza» da'volari oyatni zo'rma-zo'raki talqin qilishga asoslangan. Bunday da'volar suhbatdoshda ishonchni emas, shubhani kuchaytiradi.</li></ul>
  <p>Eng kuchli dalil — koinotning o'zi: uning tartibi, o'lchovi va go'zalligi.</p>`}
];
