// Astronomiya kitobi — IV bo'lim: Yulduzlar (22–27-darslar)
(function(){
const B1="Boshlanishi", KI="Astronomiya", CH="Ilmning chegarasi", D="Chuqurroq", X="Xulosa";
const AR=t=>`<p class="ar">${t}</p>`;
const NM=n=>{ const [a,u,m]=AST.NAMES[n]; return `<div class="name"><div class="arn">${a}</div><div class="uzn">${u}</div><div class="mn">${m}</div></div>`; };
const FZ=(n,t)=>`<a href="#fizika/dars-${n}">${t}</a>`;
const L=AST.LESSONS, E=AST.EXTRAS;
Object.assign(AST.NAMES,{
  22:["الْوَاسِعُ","Al-Vosi'","Qamrovi cheksiz, fazli va ilmi keng"],
  23:["الْمُصَوِّرُ","Al-Musavvir","Har narsaga surat va shakl beruvchi"],
  24:["الْبَدِيعُ","Al-Badi'","O'xshashi bo'lmagan holda, yo'qdan yaratuvchi"],
  25:["الْحَيُّ","Al-Hayy","Hech qachon o'lmaydigan, Tirik"],
  26:["السَّمِيعُ","As-Sami'","Har bir tovush va so'zni eshituvchi"],
  27:["الْبَاطِنُ","Al-Botin","Ko'zdan yashirin; hech narsa Undan yaqinroq emas"]
});
for(let n=22;n<=27;n++) AST.SECTIONS[3].l.find(x=>x[0]===n)[2]=AST.NAMES[n][1];

// ================= 22-dars =================
L[22]={ title:"Yulduzgacha qancha yo'l?", parts:[
 {lbl:B1, h:"Bosh barmoq siri", html:`
  <p>Qo'lingizni cho'zib, bosh barmog'ingizni ko'taring. Chap ko'zingizni yuming, keyin o'ngini. Barmoq devorga nisbatan <b>sakraydi</b>. Yaqinroq keltirsangiz, ko'proq sakraydi. Miyangiz har kuni shu sakrashdan masofani hisoblaydi.</p>
  <p>Endi ikki ko'zingiz orasi olti santimetr emas, <b>300 million kilometr</b> bo'lsin. Buning iloji bor: bugun osmonga qarang, olti oydan keyin yana qarang. Yer Quyoshning narigi tomoniga o'tib olgan bo'ladi. Yaqin yulduz ham sakrashi kerak! Astronomlar buni ikki ming yil izladi va topolmadi.</p>`},
 {lbl:KI, h:"Bessel ushlagan sakrash", html:`
  <p>1838-yilda nemis astronomi <b>Fridrix Bessel</b> Oqqush yulduz turkumidagi xira bir yulduzni bir yildan ortiq kuzatdi. Va sakrashni ushladi. U naqadar mayda edi: olti kilometr naridagi tangani ko'rgandek. Shuncha asr topolmaganlari ayb emas, yulduzlar aqlga sig'mas uzoq ekan.</p>
  <p>Bu sakrash <b>parallaks</b> deyiladi. Uzoqroq yulduz kamroq sakraydi. Tajribada Yerni aylantirib, yulduzni siljitib ko'ring.</p>
  <p>Kilometr bu yerda yaramaydi. Yangi o'lchov kerak: <b>yorug'lik yili</b>, ya'ni nur bir yilda bosadigan yo'l, 9,5 trillion kilometr. E'tibor bering: bu vaqt emas, <b>masofa</b>. Eng yaqin yulduz, Proksima, 4,2 yorug'lik yili narida. Samolyotda uchsangiz, besh million yil ketadi.</p>`},
 {lbl:KI, h:"Osmon — eski xatlar qutisi", html:`
  <p>Bugun kechasi Siriusga qarasangiz, sakkiz yarim yil avvalgi nurini ko'rasiz. Vega — 25 yil avvalgi. Qutb yulduzi — taxminan 430 yil avvalgi, Shayboniylar davridan. Har yulduzning xati har xil yili yuborilgan, hammasi <b>bugun</b> ko'zingizga yetdi.</p>
  <p>Yoshingiz 25 dami? Unda Vegadan bugun kelgan nur siz tug'ilgan yili yo'lga chiqqan.</p>
  <p>Yana bir xato tushuncha: «ko'rayotgan yulduzlarimizning ko'pi allaqachon o'lgan». <b>Yo'q.</b> Ko'zga ko'rinadigan yulduzlar asosan bir necha ming yorug'lik yili ichida, ularning umri esa millionlab, milliardlab yil. Deyarli hammasi joyida.</p>
  <p>Yulduz turkumlari ham aslida bir joyda turgan do'stlar emas: biri 60, biri 600 yorug'lik yili narida. Faqat biz tomondan yonma-yon ko'rinadi.</p>`},
 {lbl:CH, h:"Yulduzlarning o'rinlari", html:`
  <p>Qur'onda Alloh yulduzlarning o'ziga emas, <b>o'rinlariga</b> qasam ichadi va qo'shib qo'yadi: bu qasamning qanchalik ulug'ligini bilsangiz edi!</p>
  ${AR("فَلَا أُقْسِمُ بِمَوَاقِعِ النُّجُومِ ۝ وَإِنَّهُ لَقَسَمٌ لَّوْ تَعْلَمُونَ عَظِيمٌ")}
  <p><b>Ma'nosi:</b> Yulduzlarning o'rinlari bilan qasam ichaman. Agar bilsangiz, bu, albatta, ulug' qasamdir. <span class="src">— Voqea, 75–76</span></p>
  <p>Mufassirlar buni yulduzlarning chiqish-botish joylari deb ham, Qur'onning bo'lak-bo'lak tushishi deb ham izohlagan. Demak, oyat yorug'lik yilini «oldindan aytgan» deb e'lon qilmaymiz. Lekin «agar bilsangiz» degan so'zni endi boshqacha his qilamiz: Besselgacha hech kim bu o'rinlarning uzoqligini bilmas edi.</p>
  <p>Ilm masofani o'lchadi. Shuncha bo'shliq oldida qalbda paydo bo'ladigan <b>jimlikni</b> esa o'lchaydigan asbob yo'q.</p>`},
 {lbl:D, h:"Zina ustiga zina", deep:true, html:`
  <p>Yevropaning <b>Gaia</b> teleskopi 2013–2025-yillarda ikki milliardga yaqin yulduzning o'rnini o'lchadi. Aniqligi: Oydagi tangani Yerdan ko'rgandek. Biz Galaktikaning haqiqiy xaritasini birinchi marta oldik.</p>
  <p>Parallaks ham bir joyda tugaydi. Undan narida <b>ikkinchi zina</b> kerak. Uni 1912-yilda <b>Genriyetta Livitt</b> topdi: sefeid deb ataladigan yulduzlar bir maromda yorishib-xiralashadi va maromi qancha sekin bo'lsa, o'zi shuncha yorqin. Demak, maromini sanab, haqiqiy yorqinligini, undan esa masofasini bilamiz. Kechasi uzoqdagi mashina chirog'iga qarab, qancha narida ekanini chamalagandek.</p>
  <p>Livittning eshitishi zaif edi, kam maoshli hisobchi bo'lib ishlardi. Koinotning kattaligini aynan uning zinasi ochdi. Undan keyin uchinchi, to'rtinchi zina bor (29-dars). Har biri oldingisiga suyanadi, shuning uchun birinchi zina, barmoq sakrashi, hamon eng muhimi.</p>
  <p>«Voyajer» shu tezlikda Proksimagacha bo'lgan masofani 70 ming yildan ortiq vaqtda bosadi. Yulduzlararo sayohat hozircha faqat filmlarda.</p>`},
 {lbl:X, h:"Qayoqqa yuzlansangiz", html:`
  <p>Masofa odamni yolg'iz his qildirishi mumkin. Eng yaqin qo'shni chiroq 40 trillion kilometr narida! Lekin uzoqlik faqat bizga tegishli:</p>
  ${AR("فَأَيْنَمَا تُوَلُّوا فَثَمَّ وَجْهُ اللَّهِ ۚ إِنَّ اللَّهَ وَاسِعٌ عَلِيمٌ")}
  <p><b>Ma'nosi:</b> Qayoqqa yuzlansangiz ham, Allohning yuzi o'sha yerdadir. Albatta, Alloh (qamrovi) keng va biluvchi Zotdir. <span class="src">— Baqara, 115</span></p>
  ${NM(22)}
  <p>Vegadan kelgan nur 25 yil yo'l bosadi. Pichirlab aytilgan duo esa yo'l bosmaydi ham.</p>`}
 ],
 quiz:[
  {q:"Parallaks nima?", o:["Yulduz rangi","Kuzatuvchi siljiganda yaqin jismning siljib ko'rinishi","Yulduz portlashi","Teleskop turi"], a:1},
  {q:"Yorug'lik yili nimani o'lchaydi?", o:["Vaqtni","Masofani","Yorqinlikni","Issiqlikni"], a:1},
  {q:"Birinchi yulduz masofasini kim o'lchagan?", o:["Galiley","Bessel, 1838","Eynshteyn","Nyuton"], a:1},
  {q:"«Ko'rinadigan yulduzlarning ko'pi o'lgan» degan gap to'g'rimi?", o:["Ha","Yo'q, deyarli hammasi hali tirik","Yarmi o'lgan","Hammasi o'lgan"], a:1},
  {q:"Voqea surasida nima bilan qasam ichilgan?", o:["Yulduzlarning o'rinlari","Dengiz","Oy","Tog'"], a:0}],
 think:"Siz tug'ilgan yili yo'lga chiqqan nur bugun yetib keldi. Siz esa shu yillarda qayerga yetdingiz?"
};
E[22]={ sim:{after:1,id:'aParallax'}, share:{quote:"Osmon — eski xatlar qutisi: har yulduz har xil yili yozgan, hammasi bugun yetgan.", ar:"فَلَا أُقْسِمُ بِمَوَاقِعِ النُّجُومِ", mean:"«Yulduzlarning o'rinlari bilan qasam ichaman» — Voqea, 75"} };

// ================= 23-dars =================
L[23]={ title:"Yulduz rangi nima deydi?", parts:[
 {lbl:B1, h:"«Bunday bo'lishi mumkin emas»", html:`
  <p>1925-yil. Yigirma besh yoshli <b>Sesiliya Peyn</b> doktorlik ishini yozdi. U yulduz nurini tahlil qilib, hayratli natijaga keldi: yulduzlar Yer kabi temir va toshdan emas, deyarli butunlay <b>vodorod va geliydan</b> iborat ekan.</p>
  <p>O'sha paytning eng katta mutaxassisi Genri Rassel unga: «Bu mumkin emas», dedi. Peyn ishiga «natija, ehtimol, haqiqiy emas» degan jumlani qo'shishga majbur bo'ldi. To'rt yildan keyin Rasselning o'zi boshqa yo'l bilan xuddi shu natijaga keldi va uning haq ekanini tan oldi. Qiz hech bir yulduzga bormagan edi. Uning qo'lida faqat <b>rang</b> bor edi.</p>`},
 {lbl:KI, h:"Temirchi biladigan sir", html:`
  <p>Temirchi termometrsiz ishlaydi: temir avval to'q qizil, keyin olovrang, sariq, oxirida oppoq yonadi. Qancha issiq bo'lsa, rangi shuncha <b>ko'kka</b> suriladi. Yulduz ham shunday:</p>
  <ul><li><b>Qizil</b> — 3000–3500 daraja, eng salqini;</li>
  <li><b>Olovrang va sariq</b> — 4000–6000 (Quyosh 5500, fazodan qaraganda oq);</li>
  <li><b>Oq</b> — 7500–10 000 (Sirius, Vega);</li>
  <li><b>Ko'kimtir</b> — 10 000 dan 40 000 gacha.</li></ul>
  <p>Jo'mrakda qizil — issiq, ko'k — sovuq. Osmonda esa <b>aksincha</b>! Tajribada yulduzni qizdiring.</p>
  <p>Hozir, dekabr–mart kechalari, janubda <b>Javzo</b> (Orion) turkumi turadi. Chap yelkasi qizg'ish — Betelgeyze, o'ng oyog'i oq-ko'k — Rigel. Farqini ko'zning o'zi ajratadi.</p>`},
 {lbl:KI, h:"Umri qisqa yorqinlar", html:`
  <p>Yulduz qancha og'ir bo'lsa, shuncha issiq, yorqin va <b>isrofgar</b>. Yonilg'isi ko'p, lekin uni bosh aylanarli tezlikda sovuradi:</p>
  <ul><li>Quyoshdan 20 marta og'ir ko'k yulduz — <b>10 million yil</b> yashaydi;</li>
  <li>Quyosh — <b>10 milliard</b> yil;</li>
  <li>mitti qizil yulduz — <b>trillionlab</b> yil, birortasi hali qarib o'lmagan.</li></ul>
  <p>Osmondagi yulduzlarning to'rtdan uchi aynan o'sha qizil mittilar. Lekin ularning <b>birortasi</b> ham oddiy ko'zga ko'rinmaydi. Ko'zga tashlanadiganlar ko'pchilik emas, shovqinli ozchilik ekan. Faqat osmonda shundaymi?</p>`},
 {lbl:CH, h:"Chiroqlar bilan bezalgan", html:`
  ${AR("وَلَقَدْ زَيَّنَّا السَّمَاءَ الدُّنْيَا بِمَصَابِيحَ")}
  <p><b>Ma'nosi:</b> Batahqiq, Biz yaqin osmonni chiroqlar bilan bezadik. <span class="src">— Mulk, 5</span></p>
  <p>Tobiin Qatoda (rahimahulloh) yulduzlar haqida uch vazifani aytgan: osmonga <b>ziynat</b>, shaytonlarga otiladigan narsa va <b>yo'l ko'rsatuvchi</b> belgi. Kim ulardan bundan boshqasini, ya'ni taqdirni izlasa, bilmagan narsasiga uringan bo'ladi. Bu so'zni Imom Buxoriy ham «Sahih»ida keltirgan.</p>
  <p>Spektr yulduzning haroratini, tarkibini, tezligini, yoshini aytadi. Bitta xira nurdan shuncha gap! Lekin «sen kimsan, nega chiroyliman» degan savolga spektrda chiziq yo'q. Olim rangni <b>o'qiydi</b>. Rangni yozgan esa boshqa.</p>`},
 {lbl:D, h:"Arabcha gapiradigan osmon", deep:true, html:`
  <p>Bugun butun dunyo astronomlari yulduzlarni <b>arabcha</b> ataydi, ko'pi buni bilmaydi:</p>
  <ul><li>Rigel — <i>rijl</i>, oyoq (Javzoning oyog'i);</li>
  <li>Aldebaran — <i>ad-dabaron</i>, ergashuvchi (Hulkarning ortidan yuradi);</li>
  <li>Vega — <i>an-nasr al-voqi'</i>, qo'nayotgan burgut;</li>
  <li>Altair — <i>an-nasr at-toir</i>, uchayotgan burgut;</li>
  <li>Deneb — <i>zanab</i>, dum; Fomalhaut — <i>fam al-hut</i>, baliq og'zi.</li></ul>
  <p>Bu nomlar 964-yilda As-So'fiy yozgan «Qo'zg'almas yulduzlar suratlari» kitobi va usturloblar orqali Yevropaga o'tgan. U yulduzlarning rangini ham yozib qoldirgan.</p>
  <p>Nega <b>yashil</b> yulduz yo'q? Harorati mos keladigan yulduz yashil bilan birga qizil va ko'kni ham sochadi, hammasi qo'shilib oq ko'rinadi. Quyoshning eng kuchli nuri aynan ko'k-yashil atrofida, lekin uni yashil demaymiz.</p>
  <p>Garvardda <b>Enni Kennon</b> 350 mingga yaqin yulduzni ko'zi bilan saralab chiqqan. Bugungi O, B, A, F, G, K, M tartibi — uniki.</p>`},
 {lbl:X, h:"Surat beruvchi", html:`
  <p>Osmon qora parda va oq nuqtalar emas ekan: firuza, zar, yoqut. Har biri o'z og'irligi, harorati va umriga mos <b>suratda</b>.</p>
  ${AR("هُوَ اللَّهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ ۖ لَهُ الْأَسْمَاءُ الْحُسْنَىٰ")}
  <p><b>Ma'nosi:</b> U Alloh — Yaratuvchi, Paydo qiluvchi, Surat beruvchidir. Eng go'zal ismlar Unikidir. <span class="src">— Hashr, 24</span></p>
  ${NM(23)}
  <p>Bu kecha Betelgeyze bilan Rigelni toping. Ikki rangni farqlagan ko'zga ham surat berilganini eslang.</p>`}
 ],
 quiz:[
  {q:"Qaysi yulduz eng issiq?", o:["Qizil","Sariq","Olovrang","Ko'kimtir"], a:3},
  {q:"Sesiliya Peyn nimani aniqlagan?", o:["Yulduzlar temirdan","Yulduzlar asosan vodorod va geliydan","Yulduzlar sovuq","Yulduzlar aylanmaydi"], a:1},
  {q:"Og'ir yulduz nega qisqa yashaydi?", o:["Yonilg'isi kam","Yonilg'isini juda tez sarflaydi","Uzoqda","Muzlaydi"], a:1},
  {q:"Rigel nomi qaysi so'zdan?", o:["Arabcha rijl — oyoq","Lotincha shoh","Yunoncha yulduz","Ruscha"], a:0},
  {q:"Osmondagi yulduzlarning ko'pi qanday?", o:["Ko'k ulkan","Qizil mitti","Oq","Quyoshdek"], a:1}],
 think:"Atrofingizda ko'zga tashlanmay, uzoq va sokin yonadigan «qizil mitti» kim? Unga oxirgi marta qachon rahmat aytdingiz?"
};
E[23]={ sim:{after:1,id:'aStarColor'}, share:{quote:"Ko'zga tashlanadiganlar ko'pchilik emas, shovqinli ozchilik ekan.", ar:"وَلَقَدْ زَيَّنَّا السَّمَاءَ الدُّنْيَا بِمَصَابِيحَ", mean:"«Biz yaqin osmonni chiroqlar bilan bezadik» — Mulk, 5"} };

// ================= 24-dars =================
L[24]={ title:"Yulduz tug'ilishi", parts:[
 {lbl:B1, h:"Beshikni ko'rish mumkin", html:`
  <p>Qish kechasi. Javzo belida uch yulduz bir qatorda. Ulardan pastga, osilgan «qilich»ka qarang. O'rtadagi nuqta biroz <b>xiraroq, bulutsimon</b>. Ko'zingizni ayblamang: u yulduz emas.</p>
  <p>Durbin bilan qarasangiz, mayin tuman ko'rinadi. Bu — <b>Orion tumanligi</b>, 1350 yorug'lik yili naridagi tug'ruqxona. Ichida minglab chaqaloq yulduz bor, ba'zilari insoniyatdan ham yosh. Yulduz nimadan va qanday tug'iladi?</p>`},
 {lbl:KI, h:"Sovuqdan tug'ilgan olov", html:`
  <p>Yulduzlar orasi bo'm-bo'sh emas: juda siyrak gaz va chang bulutlari bor. Harorati <b>−260</b> daraja. G'alati, lekin olov aynan shu eng sovuq joyda tug'iladi: issiq gaz qochadi, sovuq gazni esa tortishish yig'a oladi.</p>
  <p>Biror turtki, masalan yaqindagi portlash to'lqini, bulutni siqadi. Zichroq joy atrofini tortadi, yanada zichlashadi, yanada kuchliroq tortadi. Gaz siqilsa, <b>qiziydi</b> (velosiped nasosi qizigandek). Markaz 10 million darajaga yetganda, vodorod geliyga aylana boshlaydi. <b>Yulduz yondi.</b></p>
  <p>Shu lahzadan boshlab ikki kuch teng kurashadi: tortishish ichkariga ezadi, issiqlik tashqariga itaradi. Quyosh shu <b>muvozanatda</b> 4,6 milliard yildan beri turibdi. Tajribada bulutni o'zingiz siqing.</p>`},
 {lbl:KI, h:"Hech kim yolg'iz tug'ilmaydi", html:`
  <p>Bitta bulutdan yuzlab yulduz birga tug'iladi. Bunga eng go'zal misol — <b>Hulkar</b> (Surayyo). Uni hamma biladi: osmondagi mitti cho'michcha, oddiy ko'zga olti-yetti yulduz. Aslida ular mingdan ortiq «aka-uka», 100 million yoshda. Dinozavrlar davridagi chaqaloqlar!</p>
  <p>Quyoshning ham aka-ukalari bo'lgan. Ular Galaktika bo'ylab tarqalib ketgan, olimlar endi tarkibi bir xil bo'lgan yulduzlarni qidiryapti.</p>
  <p>Ba'zi bulut bo'laklariga og'irlik yetmaydi: Quyoshning 8 foizidan kam bo'lsa, yurak yonmaydi. Bular <b>qo'ng'ir mittilar</b>, yulduz bo'lolmagan yulduzlar. Yulduz atrofida ortib qolgan chang esa halqa bo'lib, undan sayyoralar yasaladi. Biz ham bir yulduzning <b>ortig'idanmiz</b>.</p>`},
 {lbl:CH, h:"U tutun holida edi", html:`
  ${AR("ثُمَّ اسْتَوَىٰ إِلَى السَّمَاءِ وَهِيَ دُخَانٌ فَقَالَ لَهَا وَلِلْأَرْضِ ائْتِيَا طَوْعًا أَوْ كَرْهًا قَالَتَا أَتَيْنَا طَائِعِينَ")}
  <p><b>Ma'nosi:</b> So'ngra tutun holidagi osmonga yuzlandi va unga ham, yerga ham: «Ixtiyoriy yoki majburiy ravishda keling», dedi. Ikkisi: «Itoat etib keldik», dedilar. <span class="src">— Fussilat, 11</span></p>
  <p>Osmon tutun holida bo'lgani haqidagi so'z yulduzlar gaz va changdan yig'ilishini bilgan odamni to'xtatib qo'yadi. Baribir ehtiyot bo'laylik: oyat osmonning yaratilishi haqida, alohida yulduz tug'ilishi haqida emas. Qadimgi mufassirlar uni suvdan ko'tarilgan bug' deb izohlagan. Bugungi rasmni unga <b>yopishtirmaymiz</b>.</p>
  <p>Oyatning yuragi esa boshqa joyda: <b>«Itoat etib keldik»</b>. Gaz bulutini siqqan qonun ham shu javobning bir ko'rinishi. Ixtiyor berilgan yagona yo'lovchi — biz, javobimiz hali kutilyapti.</p>`},
 {lbl:D, h:"Yaratilish ustunlari", deep:true, html:`
  <p>1995-yilda «Habbl» Burgut tumanligida uchta ulkan chang ustunini suratga oldi, har biri bir necha yorug'lik yili. 2022-yilda «Uebb» infraqizil nurda chang ichini ko'rdi: ustunlar uchida qizil cho'g'lardek <b>tug'ilayotgan</b> yulduzlar bor ekan.</p>
  <p>Bizning Galaktikada yiliga bor-yo'g'i <b>bir necha</b> yangi yulduz tug'iladi. Koinotdagi eng gavjum davr 10 milliard yil avval bo'lgan, o'shandan beri tug'ilish kamaymoqda.</p>
  <p>Quyoshdek yulduzning bulutdan to'liq yonguncha yo'li 50 million yilcha. Yosh yulduz injiq: qutblaridan gaz otadi, atrofini «supuradi» va o'zini to'ydirayotgan bulutni haydab yuboradi. Shu sababli bulutning atigi bir necha foizi yulduzga aylanadi.</p>
  <p>Eng birinchi yulduzlar faqat vodorod va geliydan bo'lgan: temir ham, kislorod ham hali yo'q edi. Ularni bevosita ko'rgan odam yo'q, «Uebb» izlayapti.</p>`},
 {lbl:X, h:"Surayyodagi iymon", html:`
  <p>Hulkar Payg'ambarimizning (sollallohu alayhi vasallam) hadislarida ham bor. U zot Salmon Forsiyning (roziyallohu anhu) yelkasiga qo'l qo'yib, dedilar:</p>
  ${AR("لَوْ كَانَ الإِيمَانُ عِنْدَ الثُّرَيَّا لَنَالَهُ رِجَالٌ")}
  <p><b>Ma'nosi:</b> Agar iymon Surayyoda bo'lsa ham, (bularning ichidan) kishilar unga albatta yetadi. <span class="src">— Buxoriy, 4897</span></p>
  <p>440 yorug'lik yili! Va o'sha sovuq, qorong'i bulutdan nur chiqargan Zot haqida:</p>
  ${AR("بَدِيعُ السَّمَاوَاتِ وَالْأَرْضِ ۖ وَإِذَا قَضَىٰ أَمْرًا فَإِنَّمَا يَقُولُ لَهُ كُن فَيَكُونُ")}
  <p><b>Ma'nosi:</b> U osmonlar va yerni o'xshashsiz yaratgandir. Biror ishni iroda qilsa, unga «Bo'l» deydi, u bo'ladi. <span class="src">— Baqara, 117</span></p>
  ${NM(24)}`}
 ],
 quiz:[
  {q:"Yulduz qanday joyda tug'iladi?", o:["Eng issiq joyda","Sovuq gaz-chang bulutida","Sayyora ichida","Kometada"], a:1},
  {q:"Yulduz qachon «yondi» deymiz?", o:["Bulut paydo bo'lganda","Markazda vodorod geliyga aylana boshlaganda","Qizarganda","Portlaganda"], a:1},
  {q:"Yulduzni nima muvozanatda tutadi?", o:["Magnit va shamol","Tortishish va issiqlik bosimi","Oy","Hech narsa"], a:1},
  {q:"Hulkar (Surayyo) nima?", o:["Bitta yulduz","Birga tug'ilgan yosh yulduzlar to'dasi","Sayyora","Kometa"], a:1},
  {q:"Qo'ng'ir mitti nima?", o:["O'lgan yulduz","Yonishga og'irligi yetmagan jism","Sayyora","Qora tuynuk"], a:1}],
 think:"Olov eng sovuq joyda tug'ilar ekan. Hayotingizdagi qaysi sovuq davr nimanidir yig'ayotgan bo'lishi mumkin?"
};
E[24]={ sim:{after:1,id:'aBirth'}, share:{quote:"Olov aynan eng sovuq joyda tug'iladi.", ar:"لَوْ كَانَ الإِيمَانُ عِنْدَ الثُّرَيَّا لَنَالَهُ رِجَالٌ", mean:"«Agar iymon Surayyoda bo'lsa ham, kishilar unga yetadi» — Buxoriy, 4897"} };

// ================= 25-dars =================
L[25]={ title:"Yulduz o'limi", parts:[
 {lbl:B1, h:"Qohira ustidagi mehmon", html:`
  <p>1006-yil bahori. Qohirada bo'lajak tabib, o'smir <b>Ali ibn Ridvon</b> osmonda hech qachon bo'lmagan yulduzni ko'rdi. U Zuhradan bir necha barobar yorqin edi, nurida ufq yorishardi. Ali uning o'rnini, sayyoralar qayerda turganini aniq yozib qo'ydi. O'sha voqeani Xitoyda, Yaponiyada, Shveysariyada ham yozishdi. Ba'zi tadqiqotchilar Ibn Sino ham «Shifo» kitobida aynan shuni eslagan, deb hisoblaydi.</p>
  <p>Bir necha oydan keyin yulduz so'ndi. Ming yil o'tib, astronomlar Alining yozuvi bo'yicha o'sha joyga teleskop qaratdi. U yerda kengayayotgan <b>olov pufagi</b> bor edi. O'smir yulduzning o'limini ko'rgan ekan.</p>`},
 {lbl:KI, h:"Sokin o'lim", html:`
  <p>Yulduz qanday o'lishini bitta narsa hal qiladi: <b>og'irligi</b>. Tajribada og'irlikni tanlab, umrini oxirigacha ko'ring.</p>
  <p>Quyosh yana 5 milliard yilcha yonadi. Keyin yuragidagi vodorod tugaydi, o'zi esa shishib, <b>qizil gigantga</b> aylanadi. Merkuriy va Venerani yutadi. Yerni yutadimi, aniq emas, lekin okeanlar undan ancha oldin, bir milliard yilcha ichida bug'lanib ketadi.</p>
  <p>So'ng tashqi qavatlarini gul yaprog'idek fazoga sochadi. Markazda Yerdek keladigan cho'g' qoladi — <b>oq mitti</b>. Uning bir choy qoshig'i besh tonna. U endi yonmaydi, faqat milliardlab yil soviydi.</p>`},
 {lbl:KI, h:"Portlab o'lim", html:`
  <p>Quyoshdan sakkiz martadan og'ir yulduzning yuragida tobora og'irroq elementlar yasaladi: uglerod, kislorod, kremniy va oxirida <b>temir</b>. Temir esa yonib energiya bermaydi. Olov o'chadi. Milliardlab yil itarib turgan kuch yo'q, yurak <b>bir soniyadan ham tez</b> qulaydi. Tashqi qavatlar portlab otiladi: <b>o'ta yangi yulduz</b>. Bir necha hafta u milliardlab yulduz qatorida porlaydi.</p>
  <p>O'sha portlashda sochilgan narsa bekor ketmaydi. Tishingizdagi kalsiy, nafasingizdagi kislorod yulduz yuragida pishgan. Temiringizning ko'pi ham yulduz portlashlaridan. Oltin esa asosan <b>neytron yulduzlar to'qnashuvidan</b> kelgan deb hisoblanadi. Nikoh uzugingiz — ikki o'lik yulduzning xotirasi.</p>`},
 {lbl:CH, h:"Botuvchilarni sevmayman", html:`
  <p>Ibrohim alayhissalom yulduzga sig'inadigan xalq ichida edi. Kechasi yorqin yulduzni ko'rsatib, ularning tilida gapirdi, keyin kutdi:</p>
  ${AR("فَلَمَّا جَنَّ عَلَيْهِ اللَّيْلُ رَأَىٰ كَوْكَبًا ۖ قَالَ هَٰذَا رَبِّي ۖ فَلَمَّا أَفَلَ قَالَ لَا أُحِبُّ الْآفِلِينَ")}
  <p><b>Ma'nosi:</b> Uni tun qoplagach, bir yulduzni ko'rib: «Shu Robbim», dedi. U botgach: «Men botuvchilarni sevmayman», dedi. <span class="src">— An'om, 76</span></p>
  <p>Ko'p mufassirlar bu gapni qavmiga hujjat qilish uchun aytilgan, deydi: o'zi hech qachon shirk qilmagan. Uning dalili oddiy: <b>botadigan narsa Rob bo'lolmaydi</b>. Biz endi bilamizki, yulduz faqat ufqqa emas, yo'qlikka ham botadi.</p>
  <p>Fan yulduz <b>qanday</b> o'lishini tushuntiradi. Ibrohim (alayhissalom) esa undan nima <b>kelib chiqishini</b> ko'rsatdi: qalbni botadigan narsaga bog'lamang.</p>`},
 {lbl:D, h:"Keyingisi qaysi?", deep:true, html:`
  <p><b>Betelgeyze</b> — Javzoning qizil yelkasi. 2019–2020-yil qishda u keskin xiralashdi va hamma «portlaydi!» dedi. Sabab chang buluti ekan. 2025-yilda uning yonida kichik yo'ldosh yulduz ham suratga olindi, uni <b>Sivarha</b> («uning bilaguzugi») deb atashdi. Betelgeyze yaqin 100 ming yil ichida portlashi kutiladi: ertaga ham, ellik ming yildan keyin ham bo'lishi mumkin. Bizga xavfi yo'q, lekin kunduzi ham ko'rinadi.</p>
  <p>Undan boshqacha mehmon ham bor: Shimoliy toj turkumidagi <b>T CrB</b> har 80 yilcha bir chaqnaydi. Oxirgisi 1946-yilda bo'lgan. Olimlar yangi chaqnashni kutyapti, 2026-yil dekabrigacha hali bo'lmadi. Bo'lsa, bir necha kecha oddiy ko'zga ko'rinadi.</p>
  <p>1054-yilgi portlashni Xitoy astronomlari va Bag'dodlik tabib <b>Ibn Butlon</b> yozib qoldirgan. Uning qoldig'i — Qisqichbaqa tumanligi (26-dars).</p>
  <p>Hadid surasining 25-oyatida «temirni <b>tushirdik</b>» deyiladi. Yerdagi temir haqiqatan yulduzlardan kelgan. Lekin mufassirlar «tushirdik»ni «yaratdik, in'om etdik» deb ham izohlagan, Qur'onda chorva haqida ham shu fe'l kelgan. Shuning uchun buni isbot emas, chiroyli moslik deymiz.</p>`},
 {lbl:X, h:"O'lmaydigan Tirik", html:`
  <p>Yulduz o'lib, bizga suyak va qon qoldirdi. Uning o'limi bo'lmasa, biz bo'lmas edik. Osmonning eng ulug' chiroqlari ham omonat ekan. Kimga suyanamiz?</p>
  ${AR("وَتَوَكَّلْ عَلَى الْحَيِّ الَّذِي لَا يَمُوتُ")}
  <p><b>Ma'nosi:</b> O'lmaydigan Tirik Zotga suyan. <span class="src">— Furqon, 58</span></p>
  ${NM(25)}
  <p>Suygan insoningiz, ishingiz, sog'lig'ingiz botishi mumkin. Ularni seving, lekin suyanchni botmaydigan Zotga qo'ying.</p>`}
 ],
 quiz:[
  {q:"Yulduzning qanday o'lishini nima hal qiladi?", o:["Rangi","Og'irligi","Yoshi","Joyi"], a:1},
  {q:"Quyosh oxirida nimaga aylanadi?", o:["Qora tuynukka","Oq mittiga","Sayyoraga","Portlab yo'qoladi"], a:1},
  {q:"Og'ir yulduz yuragi nega qulaydi?", o:["Temir yonib energiya bermaydi","Suv kiradi","Sovuq uradi","Magnit o'chadi"], a:0},
  {q:"1006-yilgi yulduz portlashini Qohirada kim yozgan?", o:["Ali ibn Ridvon","Galiley","Ulug'bek","Kepler"], a:0},
  {q:"Ibrohim alayhissalom yulduz botganda nima dedi?", o:["«Qaytib kel»","«Men botuvchilarni sevmayman»","«Ertaga ko'raman»","Hech narsa"], a:1}],
 think:"Qalbingiz hozir qaysi «botadigan» narsaga eng qattiq bog'langan?"
};
E[25]={ sim:{after:1,id:'aDeath'}, share:{quote:"Seving, lekin suyanchni botmaydigan Zotga qo'ying.", ar:"لَا أُحِبُّ الْآفِلِينَ", mean:"«Men botuvchilarni sevmayman» — An'om, 76"} };

// ================= 26-dars =================
L[26]={ title:"Neytron yulduz va pulsar", parts:[
 {lbl:B1, h:"Mitti yashil odamlar", html:`
  <p>1967-yil, Kembrij. Aspirant <b>Joselin Bell</b> har kuni radioteleskopdan chiqqan 30 metr qog'oz lentani ko'zi bilan tekshirardi. Bir kuni yarim santimetrcha g'alati chiziqqa ko'zi tushdi. Boshqa odam o'tib ketardi. U to'xtadi.</p>
  <p>Kattalashtirib yozib olishsa: tiq, tiq, tiq... Har <b>1,337 soniyada</b> bitta zarba, soatdan ham aniq. Tabiatda bunday narsa hech qachon ko'rilmagan edi. Olimlar yarim hazil, yarim jiddiy unga «LGM-1» deb nom qo'yishdi: <b>mitti yashil odamlar</b>. Kimdir bizga signal yuboryaptimi?</p>`},
 {lbl:KI, h:"Koinot mayog'i", html:`
  <p>Tez orada Bell osmonning boshqa joyidan ham shunday signal topdi. Ikki xil sayyoradagi mavjudot bir vaqtda, bir xil usulda chaqirmaydi-ku! Demak, bu tabiat ishi.</p>
  <p>Og'ir yulduz portlaganda, yuragi qulab, <b>shahardek</b> sharga aylanadi: eni 20–25 kilometr, og'irligi esa Quyoshdan ko'p. Bu — <b>neytron yulduz</b>. Figurist qo'lini yig'sa, tez aylanib ketadi. Yulduz ham kichrayib, soniyasiga o'nlab marta aylana boshlaydi. Magnit qutblaridan radionur dastasi chiqadi va aylanib, osmonni supuradi.</p>
  <p>U <b>miltillamaydi</b>. Dengiz mayog'idek doim yonib turadi, biz esa dasta ustimizdan o'tgan lahzanigina ko'ramiz. Tajribada mayoqni aylantiring.</p>`},
 {lbl:KI, h:"Bir choy qoshiq tog'", html:`
  <p>Neytron yulduzda atomlar ezilib, elektronlar protonlarga kirib ketgan. Orada bo'shliq qolmagan. Bir <b>choy qoshig'i</b> ikki-uch milliard tonna: Yerdagi hamma odamlardan bir necha marta og'ir.</p>
  <p>Yuzasida tog'lar bor, lekin balandligi <b>bir millimetrdan</b> ham kam: tortishish hammasini tekislaydi. Bir metr balanddan tushgan narsa yerga soatiga millionlab kilometr tezlikda uriladi.</p>
  <p>Eng tez ma'lum pulsar soniyasiga <b>716 marta</b> aylanadi, oshxona mikseridan ham tez, vaholanki u shahardek. Qisqichbaqa tumanligi yuragida ham pulsar bor: soniyasiga 30 marta. 1054-yilda odamlar ko'rgan o'sha portlashning yuragi hali <b>urib turibdi</b>.</p>`},
 {lbl:CH, h:"Tunda keluvchi", html:`
  ${AR("وَالسَّمَاءِ وَالطَّارِقِ ۝ وَمَا أَدْرَاكَ مَا الطَّارِقُ ۝ النَّجْمُ الثَّاقِبُ")}
  <p><b>Ma'nosi:</b> Osmon va toriq bilan qasam. Toriq nima ekanini senga nima bildirdi? U (zulmatni) teshib o'tuvchi yulduzdir. <span class="src">— Toriq, 1–3</span></p>
  <p>«Toriq» so'zi «taqillatmoq» o'zagidan, tunda kelib eshik qoqqan mehmon ham toriq deyiladi. Shundan internetda «Qur'on pulsarni aytgan, u taqillaydi» degan gap tarqalgan. Halol javob: mufassirlar uni <b>kechasi ko'rinadigan yorug' yulduz</b> deb tushungan, ba'zilari Zuhal (Saturn) yoki Surayyo degan. Pulsar radiotovushi ham aslida tovush emas, biz uni karnayga ulab eshitamiz. Demak, bu <b>ehtimol ham, isbot ham emas</b>, faqat o'xshatish.</p>
  <p>Suraning davomini ko'pchilik o'qimay qoladi: <b>«Har bir jon ustida qo'riqchi bor»</b>. Yulduz qasamga keltirilgan, xabar esa biz haqimizda.</p>`},
 {lbl:D, h:"Berilmagan mukofot", deep:true, html:`
  <p>1974-yilda bu kashfiyot uchun Nobel mukofoti berildi. Bellga emas, <b>rahbariga</b>. Ko'pchilik norozi bo'ldi, u esa xafa bo'lmadi. 2018-yilda unga uch million dollarlik boshqa mukofot berilganda, hammasini kambag'al va kamsitilgan talabalarga <b>stipendiya</b> qilib tarqatdi.</p>
  <p>Pulsar — tabiatning eng aniq soatlaridan. 1972-yilda «Pioner» zondiga Yerning manzili chizib yuborilgan: 14 pulsarga nisbatan qayerda turganimiz. Kosmik xat jildi.</p>
  <p>Quyosh tizimidan tashqaridagi birinchi sayyoralar ham 1992-yilda aynan <b>pulsar atrofida</b> topilgan, uning maromi salgina adashgani uchun.</p>
  <p>2023-yilda olimlar o'nlab pulsarni 15 yil kuzatib, ular signalining birga <b>chayqalishini</b> ko'rdi. Bu — ulkan qora tuynuklar juftligi chiqargan gravitatsion to'lqinlar g'o'ng'illashi bo'lsa kerak. Butun Galaktika bitta asbobga aylandi.</p>
  <p>2017-yilda esa ikki neytron yulduz to'qnashuvi ham to'lqindan, ham nurdan kuzatildi va u yerda og'ir elementlar hosil bo'lgani ko'rindi.</p>`},
 {lbl:X, h:"Eng xira signalni ham", html:`
  <p>Bell yarim santimetrlik chiziqni payqadi, chunki e'tibor qildi. Hamma pulsarlardan yig'ilgan radio energiyasi tushayotgan qor parchasinikidan ham kam. Shuncha xira narsani eshitadigan asbob yasay oldik. Endi o'ylang:</p>
  ${AR("قَالَ رَبِّي يَعْلَمُ الْقَوْلَ فِي السَّمَاءِ وَالْأَرْضِ ۖ وَهُوَ السَّمِيعُ الْعَلِيمُ")}
  <p><b>Ma'nosi:</b> U: «Robbim osmon va yerdagi (har bir) so'zni biladi. U eshituvchi va biluvchidir», dedi. <span class="src">— Anbiyo, 4</span></p>
  ${NM(26)}
  <p>Hech kim eshitmadi deb o'ylagan gapingiz, ichingizda qolgan nolangiz ham <b>eshitilgan</b>. Va kimningdir xira signalini siz payqang: ba'zan bir odamni yarim santimetrlik e'tibor qutqaradi.</p>`}
 ],
 quiz:[
  {q:"Pulsar aslida nima?", o:["Miltillovchi yulduz","Tez aylanayotgan neytron yulduz","O'zga sayyoraliklar","Kometa"], a:1},
  {q:"Birinchi pulsarni kim payqagan?", o:["Joselin Bell","Albert Eynshteyn","Edvin Habbl","Karl Sagan"], a:0},
  {q:"Neytron yulduzning eni qancha?", o:["Quyoshdek","Yerdek","20–25 km, shahardek","1 metr"], a:2},
  {q:"U nega tez aylanadi?", o:["Itarishadi","Siqilganda figuristdek tezlashgan","Yonilg'isi ko'p","Oyi bor"], a:1},
  {q:"«Toriq — pulsar» degan gapga qanday qaraymiz?", o:["Isbotlangan","Mufassirlar bunday demagan, faqat o'xshatish","Hadisda bor","Fan tasdiqlagan"], a:1}],
 think:"Atrofingizda kim hozir xira signal yuboryapti-yu, hamma o'tib ketyapti?"
};
E[26]={ sim:{after:1,id:'aPulsar'}, share:{quote:"Ba'zan bir odamni yarim santimetrlik e'tibor qutqaradi.", ar:"وَهُوَ السَّمِيعُ الْعَلِيمُ", mean:"«U eshituvchi va biluvchidir» — Anbiyo, 4"} };

// ================= 27-dars =================
L[27]={ title:"Qora tuynuk", parts:[
 {lbl:B1, h:"Okopdan kelgan xat", html:`
  <p>1915-yil dekabri. Birinchi jahon urushi, sharqiy front. Qirq ikki yoshli nemis astronomi <b>Karl Shvarsshild</b> to'plar ovozi ostida, og'ir kasal holda qog'oz to'ldiryapti. Bir oy avval Eynshteyn yangi tortishish nazariyasini e'lon qilgan, lekin tenglamalarini o'zi ham aniq yecholmagan edi. Shvarsshild yechdi va Eynshteynga yubordi. Bir necha oydan keyin kasallikdan vafot etdi.</p>
  <p>Yechimda g'alati joy bor edi: jism yetarlicha kichik hajmga siqilsa, ma'lum chegaradan <b>nur ham chiqolmaydi</b>. Eynshteynning o'zi bunday narsa tabiatda bo'lmaydi deb o'yladi. Bir asrdan keyin biz uning suratini oldik.</p>`},
 {lbl:KI, h:"Qaytib bo'lmaydigan chegara", html:`
  <p>Toshni otsangiz, qaytib tushadi. Soatiga 40 ming kilometr tezlikda otsangiz, Yerdan butunlay ketadi. Yer kichrayib, zichlashsa, ketish uchun kattaroq tezlik kerak. Yerni <b>uzukdek</b>, eni ikki santimetrdan kam qilib siqsak, nurning tezligi ham yetmay qoladi. Quyosh uchun bu sharning eni olti kilometr.</p>
  <p>Bu chegara <b>voqealar ufqi</b> deyiladi. U devor emas: o'tgan odam hech narsa sezmasligi mumkin, faqat orqaga yo'l qolmaydi. Sharsharaga oqayotgan daryodagi baliqdek: bir nuqtadan keyin suv baliqdan tez.</p>
  <p>Tajribada qora tuynuk yonidan nur o'tkazing: uzoqdan o'tgani egiladi, yaqini aylanib qaytadi, undan yaqini <b>qaytmaydi</b>.</p>`},
 {lbl:KI, h:"Chang yutgich emas", html:`
  <p>Filmlarda qora tuynuk hammani so'rib oladi. <b>Noto'g'ri.</b> Quyosh hozir shu og'irlikdagi qora tuynukka aylanib qolsa, Yer o'z yo'lida aylanaveradi (faqat muzlab qoladi). Xavf — juda yaqin kelganda.</p>
  <p>Ko'rinmaydigan narsani qanday topamiz? Yana Leverye usuli bilan (20-dars): <b>izidan</b>. Galaktikamiz markazida yulduzlar bo'm-bo'sh nuqta atrofida soniyasiga minglab kilometr tezlikda aylanadi. Hisob: u yerda <b>4 million Quyosh</b> og'irligi bor. Eng yaqin ma'lum qora tuynuk esa 1500 yorug'lik yilidan sal ortiq narida, bizga xavfi yo'q.</p>
  <p>2019-yilda birinchi surat chiqdi: M87 galaktikasi yuragi, <b>6,5 milliard</b> Quyosh og'irligi. Yonayotgan halqa ichida qora soya. 2026-yil noyabrida Avstraliya olimlari o'sha ma'lumotni butunlay boshqa usulda qayta ishlab, <b>o'sha halqani</b> oldi. Ilm shunday ishlaydi: ishonadi, keyin yana tekshiradi.</p>`},
 {lbl:CH, h:"Tenglama jim qolgan joy", html:`
  <p>Ufqdan ichkarida nima bor? Tenglama markazda «cheksiz zichlik» deydi. Fiziklar buni javob emas, <b>bilimimiz tugagan joy</b> deb tushunadi. U yerdan esa hech bir xabar chiqmaydi.</p>
  ${AR("وَمَا أُوتِيتُم مِّنَ الْعِلْمِ إِلَّا قَلِيلًا")}
  <p><b>Ma'nosi:</b> Sizlarga juda oz ilm berilgandir. <span class="src">— Isro, 85</span></p>
  <p>Oyat ruh haqidagi savolga javoban tushgan, lekin qoidasi umumiy. Qora tuynuk uni ko'z oldimizga chizib berdi: koinot ichida aniq chegarali, <b>ilm uchun yopiq</b> xona.</p>
  <p>Internetda Voqea 75 yoki Takvir 16 «qora tuynuk haqida» deyishadi. Salafdan bunday izoh yo'q (15-darsni eslang). Oyatga ma'no topib berish uchun shoshilish ham «oz ilm»ni unutishdir.</p>`},
 {lbl:D, h:"Vaqt sekinlashadigan joy", deep:true, html:`
  <p>Kuchli tortishish yonida <b>vaqt sekin</b> oqadi. Bu ertak emas: GPS yo'ldoshlaridagi soatlar har kuni shunga tuzatiladi (${FZ(28,"yorug'lik tezligi va vaqt")}, 35-dars). Qora tuynuk ufqi yonida bir soat turgan odamning uyida yillar o'tishi mumkin.</p>
  <p>Kichik qora tuynukka yaqinlashgan kosmonavtning oyog'i boshidan kuchliroq tortiladi va u cho'ziladi. Olimlar buni rasman <b>«spagettifikatsiya»</b> deydi. Ulkan tuynukda esa ufqdan bexos o'tib ketish mumkin.</p>
  <p>2015-yil 14-sentabrda LIGO asboblari 1,3 milliard yorug'lik yili naridagi ikki qora tuynuk qo'shilganini «eshitdi». Bir soniyadan ham qisqa vaqtda <b>uch Quyosh</b> og'irligi to'lqinga aylandi. Bizga yetganda u to'rt kilometrli asbobni proton enining mingdan biricha tebratdi, xolos.</p>
  <p>Stiven Hokingning hisobiga ko'ra, qora tuynuk juda sekin bug'lanadi. Lekin buni hali <b>hech kim kuzatmagan</b>. Unga tushgan ma'lumot yo'qoladimi, saqlanadimi — hal bo'lmagan savol.</p>`},
 {lbl:X, h:"Undan yaqinroq narsa yo'q", html:`
  <p>Eng kuchli narsa ko'rinmas ekan. Uni faqat atrofidagi izidan bildik. Payg'ambarimiz (sollallohu alayhi vasallam) uyqu oldi duosida shunday derdilar:</p>
  ${AR("وَأَنْتَ الْبَاطِنُ فَلَيْسَ دُونَكَ شَىْءٌ")}
  <p><b>Ma'nosi:</b> Sen Botinsan, Sendan yaqinroq (Sendan yashirin) narsa yo'q. <span class="src">— Muslim, 2713</span></p>
  <p>Alloh yaratganlariga o'xshamaydi, qora tuynuk Unga o'xshatish emas. U faqat bir narsani o'rgatdi: <b>ko'rinmaslik yo'qlik degani emas</b>.</p>
  ${AR("هُوَ الْأَوَّلُ وَالْآخِرُ وَالظَّاهِرُ وَالْبَاطِنُ ۖ وَهُوَ بِكُلِّ شَيْءٍ عَلِيمٌ")}
  <p><b>Ma'nosi:</b> U Avval va Oxir, Zohir va Botindir. U har bir narsani biluvchidir. <span class="src">— Hadid, 3</span></p>
  ${NM(27)}`}
 ],
 quiz:[
  {q:"Voqealar ufqi nima?", o:["Yulduz yuzasi","Nur ham qaytib chiqolmaydigan chegara","Quyosh botishi","Teleskop"], a:1},
  {q:"Quyosh o'rnida shu og'irlikdagi qora tuynuk bo'lsa, Yer nima bo'ladi?", o:["Darrov yutiladi","O'z yo'lida aylanaveradi","Uchib ketadi","Portlaydi"], a:1},
  {q:"Birinchi qora tuynuk surati qachon e'lon qilingan?", o:["1915","1967","2019","2026"], a:2},
  {q:"Qora tuynuk tenglamasini front okopida kim yechgan?", o:["Shvarsshild","Hoking","Bell","Leverye"], a:0},
  {q:"Qora tuynuk yaqinida vaqt qanday oqadi?", o:["Tezroq","Sekinroq","To'xtab, orqaga","Farqi yo'q"], a:1}],
 think:"Ko'rinmaydigan, lekin hayotingiz atrofida aylanadigan narsa nima? Uni izidan taniy olasizmi?"
};
E[27]={ sim:{after:1,id:'aHole'}, share:{quote:"Ko'rinmaslik yo'qlik degani emas.", ar:"وَمَا أُوتِيتُم مِّنَ الْعِلْمِ إِلَّا قَلِيلًا", mean:"«Sizlarga juda oz ilm berilgandir» — Isro, 85"} };

Object.assign(AST.KEY,{
 22:"Yulduz masofasi Yer yo'lining ikki chetidan qaralganda siljishidan o'lchanadi; yorug'lik yili — masofa.",
 23:"Yulduz rangi haroratini aytadi: qizil — salqin, ko'k — eng issiq; og'ir yulduz yorqin, lekin umri qisqa.",
 24:"Yulduz sovuq gaz buluti siqilib, markazi 10 million darajaga yetganda tug'iladi.",
 25:"Yulduzning taqdirini og'irligi hal qiladi: yengili oq mitti bo'ladi, og'iri portlab, bizga elementlar sochadi.",
 26:"Pulsar — miltillamaydi: u mayoqdek aylanayotgan, shahar kattaligidagi neytron yulduz.",
 27:"Qora tuynuk chang yutgich emas; voqealar ufqidan ichkaridan nur ham, xabar ham chiqmaydi."
});
AST.SECSUM[3]="To'rtinchi bo'limda bitta nurdan butun umrni o'qidik. Barmoq sakrashi masofani, rang haroratni aytdi. Olov eng sovuq bulutda tug'ildi, muvozanatda yashadi, og'irligiga qarab yo sokin so'ndi, yo portlab, bizga suyak va qon qoldirdi. Portlash yuragida mayoqdek aylanayotgan shahar, undan ham og'irida esa nur chiqmaydigan chegara qoldi. Ibrohim alayhissalom bilan birga «botuvchilarni sevmayman» dedik. Vosi', Musavvir, Badi', Hayy, Sami' va Botin ismlari bilan tafakkur qildik. Endi yulduzlardan ham yuqoriga: galaktikalar va butun koinot.";

Object.assign(AST.PLUS,{
 22:{qiyos:`<p>Poyezd oynasidan qarang: yaqin daraxtlar lip-lip o'tadi, uzoq tog' qimirlamaydi. Yerimiz — poyezd, yaqin yulduzlar — daraxt, uzoqlari — tog'.</p><p><b>Qiyos qayerda tugaydi:</b> poyezddagi siljishni ko'z ko'radi. Yulduznikini esa faqat juda aniq asbob sezadi.</p>`,
  masala:[
   {q:"Proksima 4,2 yorug'lik yili. Necha kilometr (1 y.y. = 9,5 trln km)?", a:"≈ 40 trillion km."},
   {q:"Samolyot 900 km/soat. 40 trln km ga necha yil?", a:"40 × 10¹² ÷ 900 ÷ 8766 ≈ 5 million yil."},
   {q:"Parallaks (soniya) 0,1 bo'lsa, masofa 1 ÷ 0,1 = 10 parsek. Yorug'lik yilida (×3,26)?", a:"≈ 32,6 yorug'lik yili."}]},
 23:{qiyos:`<p>Ikki odamga maosh berildi: biri 20 baravar ko'p oladi, lekin 40 ming baravar tez sovuradi. Birinchi bo'lib boyi sinadi. Ko'k yulduz ham shunday.</p><p><b>Qiyos qayerda tugaydi:</b> odam isrofini to'xtata oladi. Yulduzning sarfini og'irligi belgilaydi.</p>`,
  masala:[
   {q:"Eng kuchli nur to'lqini = 2900 ÷ T (mikrometr, T kelvinda). Quyosh 5800 K?", a:"0,5 mikrometr: ko'k-yashil."},
   {q:"3500 K li Betelgeyze-chi?", a:"≈ 0,83 mikrometr: infraqizil. Ko'zimiz faqat qizil chetini ko'radi."},
   {q:"Harorati 2 baravar issiq yulduzning har bir metri necha baravar ko'p nur sochadi (T⁴)?", a:"2⁴ = 16 baravar."}]},
 24:{qiyos:`<p>Qor to'pini yumalatsangiz, kattalashgan sari ko'proq qor yopishadi. Bulutdagi zichroq joy ham shunday: katta bo'lgan sari ko'proq tortadi.</p><p><b>Qiyos qayerda tugaydi:</b> qor to'pi isimaydi. Gaz esa siqilganda qiziydi va oxirida yonadi.</p>`,
  masala:[
   {q:"Orion tumanligi 1350 yorug'lik yili. Undan bugun kelgan nur qachon chiqqan?", a:"Taxminan milodiy 676-yil, tobiinlar davrida."},
   {q:"Quyosh 50 million yil tug'ilgan, 10 milliard yil yashaydi. Umrining necha foizi?", a:"0,5 foiz."},
   {q:"Yupiter Quyoshning 0,1 foizi. Yonish uchun 8 foiz kerak. Necha Yupiter kerak?", a:"≈ 80 ta."}]},
 25:{qiyos:`<p>Shishirilgan chodirni ichidagi ventilyator ushlab turadi. O'chsa, sekin o'tiradi (Quyosh). Tomi juda og'ir bo'lsa, bir zumda qulaydi (og'ir yulduz).</p><p><b>Qiyos qayerda tugaydi:</b> chodir qulab, tinchiydi. Yulduz yuragi esa zarbasi bilan butun ustini portlatib yuboradi.</p>`,
  masala:[
   {q:"Quyosh umri 10 mlrd yil, 4,6 mlrd yashadi. Yana?", a:"≈ 5,4 mlrd yil."},
   {q:"1006-yilgi yulduz 7200 yorug'lik yili narida. Aslida qachon portlagan?", a:"Taxminan mil. avv. 6200-yillarda."},
   {q:"Oq mitti: 1 ml = 1 tonna. 5 ml choy qoshig'i?", a:"5 tonna: ikki-uch yengil mashina."}]},
 26:{qiyos:`<p>Qorong'i dalada mayoq doim yonib turadi, lekin siz faqat nuri ko'zingizga tushgan lahzani ko'rasiz: yondi, o'chdi, yondi.</p><p><b>Qiyos qayerda tugaydi:</b> mayoqni odam aylantiradi va yonilg'i quyadi. Pulsar o'z aylanishini sarflab nur sochadi va asta sekinlashadi.</p>`,
  masala:[
   {q:"1,337 soniyada bir zarba. Bir sutkada?", a:"86 400 ÷ 1,337 ≈ 64 600 zarba."},
   {q:"Eni 24 km, soniyada 716 marta aylanadi. Ekvatoridagi tezlik (π × 24 × 716)?", a:"≈ 54 000 km/s: yorug'likning 18 foizi."},
   {q:"5 ml × 0,5 mlrd tonna/ml = ?", a:"2,5 milliard tonna."}]},
 27:{qiyos:`<p>Daryo sharsharaga yaqinlashgan sari tezlashadi. Baliq soniyasiga 5 metr suzadi. Suv 5 metrdan tez oqadigan joydan keyin, qancha urinmasin, orqaga qaytolmaydi. O'sha chiziqda suvda hech qanday belgi yo'q.</p><p><b>Qiyos qayerda tugaydi:</b> kuchliroq baliq o'tib ketishi mumkin. Nurdan tez hech narsa esa yo'q.</p>`,
  masala:[
   {q:"Quyosh uchun ufq radiusi 3 km. 10 Quyosh og'irligidagi tuynuk uchun?", a:"30 km: radius og'irlikka to'g'ri proporsional."},
   {q:"M87: 6,5 mlrd Quyosh. Radiusi?", a:"≈ 19,5 mlrd km: Neptun yo'lidan 4 marta katta."},
   {q:"LIGO: qo'shilish 1,3 mlrd yorug'lik yili narida. Qachon bo'lgan?", a:"1,3 mlrd yil avval, Yerda hali faqat mayda jonzotlar bo'lgan paytda."}]}
});
Object.assign(BIB,{
  bessel:"F. W. Bessel, 61 Oqqush yulduzining parallaksi, 1838.",
  gaiaDR:"ESA, Gaia missiyasi va ma'lumotlar katalogi (DR3, 2022).",
  leavitt:"H. Leavitt, E. Pickering, sefeidlar davri va yorqinligi, 1912.",
  payne:"C. Payne, «Stellar Atmospheres», doktorlik ishi, 1925.",
  sufiN:"P. Kunitzsch, T. Smart, «A Dictionary of Modern Star Names», 2006.",
  orionN:"NASA/ESA, Orion va Burgut tumanliklari: Habbl va Uebb kuzatuvlari.",
  goldstein:"B. Goldstein, 1006-yil yulduzi va Ali ibn Ridvon yozuvi, 1965.",
  sinoSN:"R. Neuhäuser va boshqalar, Ibn Sino va 1006-yil yulduzi haqida, 2016.",
  brecher:"K. Brecher va boshqalar, Ibn Butlon va 1054-yil portlashi, Nature, 1978.",
  siwarha:"S. Howell va boshqalar, Betelgeyze yo'ldoshi (Gemini North), 2025; NASA/Habbl, 2026.",
  tcrb:"T CrB qachon chaqnaydi? MNRAS, 2026 (arXiv 2607.15245).",
  bellP:"A. Hewish, J. Bell va boshqalar, birinchi pulsar, Nature, 1968.",
  nanograv:"NANOGrav, gravitatsion to'lqinlar foni, 2023.",
  schwarz:"K. Schwarzschild, Eynshteyn tenglamasining aniq yechimi, 1916.",
  ehtM:"Event Horizon Telescope, M87 qora tuynugi surati, 2019; Sgr A*, 2022.",
  csiroM:"CSIRO, M87 suratini mustaqil usulda tasdiqlash, Nature, 2026-yil 12-noyabr.",
  ligoA:"LIGO, gravitatsion to'lqinlarning birinchi kuzatuvi, Phys. Rev. Lett., 2016.",
  gaiabh:"K. El-Badry va boshqalar, Gaia BH1, MNRAS, 2023."
});
AST.BIBKEYS.push('bessel','gaiaDR','leavitt','payne','sufiN','orionN','goldstein','sinoSN','brecher','siwarha','tcrb','bellP','nanograv','schwarz','ehtM','csiroM','ligoA','gaiabh');
Object.assign(AST.SOURCES,{
 22:[["quran","Voqea, 75–76; Baqara, 115"],["ibnkasir"],["bessel"],["gaiaDR"],["leavitt"]],
 23:[["quran","Mulk, 5; Hashr, 24"],["bukhari","«Yaratilishning boshlanishi» kitobi, Qatodaning so'zi"],["payne"],["sufi"],["sufiN"]],
 24:[["quran","Fussilat, 11; Baqara, 117"],["bukhari","4897-hadis"],["ibnkasir"],["orionN"],["openastro"]],
 25:[["quran","An'om, 76; Furqon, 58; Hadid, 25"],["ibnkasir"],["goldstein"],["sinoSN"],["brecher"],["siwarha"],["tcrb"]],
 26:[["quran","Toriq, 1–4; Anbiyo, 4"],["ibnkasir"],["bellP"],["nanograv"],["openastro"]],
 27:[["quran","Isro, 85; Hadid, 3"],["muslim","2713-hadis"],["schwarz"],["ehtM"],["csiroM"],["ligoA"],["gaiabh"]]
});
AST.GLOSS.push(
 ["Neytron yulduz","Og'ir yulduz portlagandan keyin qolgan, shahardek keladigan juda zich yurak. (Astronomiya, 26)"],
 ["Oq mitti","Quyoshdek yulduzdan qolgan, Yer kattaligidagi soviyotgan yadro. (Astronomiya, 25)"],
 ["O'ta yangi yulduz","Yulduzning portlab o'lishi. (Astronomiya, 25)"],
 ["Parallaks","Kuzatuvchi siljiganda yaqin jismning uzoqlariga nisbatan siljib ko'rinishi. (Astronomiya, 22)"],
 ["Pulsar","Nur dastasi mayoqdek aylanayotgan neytron yulduz. (Astronomiya, 26)"],
 ["Qizil gigant","Umri oxirida shishgan yulduz. (Astronomiya, 25)"],
 ["Sefeid","Maromi yorqinligini aytadigan o'zgaruvchan yulduz. (Astronomiya, 22)"],
 ["Tumanlik","Yulduzlar tug'iladigan yoki o'lgan yulduzdan qolgan gaz-chang buluti. (Astronomiya, 24)"],
 ["Voqealar ufqi","Qora tuynukning nur ham qaytmaydigan chegarasi. (Astronomiya, 27)"]
);
})();
