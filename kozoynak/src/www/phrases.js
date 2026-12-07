// Oflayn tayyor iboralar: internetsiz ham ishlaydi (telefon ovozi bilan o'qiladi)
window.PHRASES = [
  { cat: "Asosiy", items: [
    { uz: "Assalomu alaykum", ru: "Здравствуйте", en: "Hello", zh: "您好", tr: "Merhaba", ar: "السلام عليكم", ko: "안녕하세요" },
    { uz: "Rahmat", ru: "Спасибо", en: "Thank you", zh: "谢谢", tr: "Teşekkür ederim", ar: "شكراً", ko: "감사합니다" },
    { uz: "Kechirasiz", ru: "Извините", en: "Excuse me", zh: "对不起", tr: "Affedersiniz", ar: "عفواً", ko: "실례합니다" },
    { uz: "Men tushunmadim", ru: "Я не понял", en: "I don't understand", zh: "我不明白", tr: "Anlamadım", ar: "لم أفهم", ko: "이해하지 못했어요" },
    { uz: "Sekinroq gapiring, iltimos", ru: "Говорите помедленнее, пожалуйста", en: "Please speak slowly", zh: "请说慢一点", tr: "Lütfen yavaş konuşun", ar: "تكلم ببطء من فضلك", ko: "천천히 말씀해 주세요" },
    { uz: "Ha", ru: "Да", en: "Yes", zh: "是", tr: "Evet", ar: "نعم", ko: "네" },
    { uz: "Yo'q", ru: "Нет", en: "No", zh: "不", tr: "Hayır", ar: "لا", ko: "아니요" },
    { uz: "Men O'zbekistondanman", ru: "Я из Узбекистана", en: "I am from Uzbekistan", zh: "我来自乌兹别克斯坦", tr: "Özbekistan'lıyım", ar: "أنا من أوزبكستان", ko: "저는 우즈베키스탄에서 왔어요" },
  ]},
  { cat: "Yo'l va taksi", items: [
    { uz: "Bu manzilga olib boring", ru: "Отвезите меня по этому адресу", en: "Please take me to this address", zh: "请带我去这个地址", tr: "Beni bu adrese götürün", ar: "خذني إلى هذا العنوان من فضلك", ko: "이 주소로 가 주세요" },
    { uz: "Qancha turadi?", ru: "Сколько это стоит?", en: "How much is it?", zh: "多少钱？", tr: "Ne kadar?", ar: "كم السعر؟", ko: "얼마예요?" },
    { uz: "Aeroport qayerda?", ru: "Где аэропорт?", en: "Where is the airport?", zh: "机场在哪里？", tr: "Havalimanı nerede?", ar: "أين المطار؟", ko: "공항이 어디예요?" },
    { uz: "Metro qayerda?", ru: "Где метро?", en: "Where is the metro?", zh: "地铁站在哪里？", tr: "Metro nerede?", ar: "أين المترو؟", ko: "지하철역이 어디예요?" },
    { uz: "Shu yerda to'xtang", ru: "Остановитесь здесь", en: "Stop here, please", zh: "请在这里停车", tr: "Burada durun", ar: "توقف هنا من فضلك", ko: "여기서 세워 주세요" },
  ]},
  { cat: "Mehmonxona", items: [
    { uz: "Mening bronim bor", ru: "У меня есть бронь", en: "I have a reservation", zh: "我有预订", tr: "Rezervasyonum var", ar: "لدي حجز", ko: "예약했어요" },
    { uz: "Bo'sh xona bormi?", ru: "Есть свободный номер?", en: "Do you have a free room?", zh: "有空房间吗？", tr: "Boş odanız var mı?", ar: "هل توجد غرفة متاحة؟", ko: "빈 방 있어요?" },
    { uz: "Wi-Fi paroli qanday?", ru: "Какой пароль от Wi-Fi?", en: "What is the Wi-Fi password?", zh: "Wi-Fi密码是多少？", tr: "Wi-Fi şifresi nedir?", ar: "ما هي كلمة سر الواي فاي؟", ko: "와이파이 비밀번호가 뭐예요?" },
  ]},
  { cat: "Ovqat", items: [
    { uz: "Menyuni bering, iltimos", ru: "Дайте меню, пожалуйста", en: "The menu, please", zh: "请给我菜单", tr: "Menüyü alabilir miyim?", ar: "القائمة من فضلك", ko: "메뉴 주세요" },
    { uz: "Cho'chqa go'shti yo'qmi?", ru: "Здесь нет свинины?", en: "Is there no pork in it?", zh: "这里面没有猪肉吧？", tr: "İçinde domuz eti yok mu?", ar: "هل يحتوي على لحم خنزير؟", ko: "돼지고기 안 들어갔어요?" },
    { uz: "Halol ovqat bormi?", ru: "У вас есть халяльная еда?", en: "Do you have halal food?", zh: "有清真食品吗？", tr: "Helal yemek var mı?", ar: "هل يوجد طعام حلال؟", ko: "할랄 음식 있어요?" },
    { uz: "Achchiq bo'lmasin", ru: "Не острое, пожалуйста", en: "Not spicy, please", zh: "请不要辣", tr: "Acı olmasın lütfen", ar: "بدون حار من فضلك", ko: "안 맵게 해 주세요" },
    { uz: "Hisobni bering", ru: "Счёт, пожалуйста", en: "The bill, please", zh: "请结账", tr: "Hesap lütfen", ar: "الحساب من فضلك", ko: "계산서 주세요" },
    { uz: "Suv bering", ru: "Дайте воды, пожалуйста", en: "Water, please", zh: "请给我水", tr: "Su lütfen", ar: "ماء من فضلك", ko: "물 주세요" },
  ]},
  { cat: "Do'kon va bozor", items: [
    { uz: "Arzonroq qilib bering", ru: "Можно дешевле?", en: "Can you make it cheaper?", zh: "可以便宜一点吗？", tr: "Biraz indirim yapar mısınız?", ar: "هل يمكن أن تخفض السعر؟", ko: "좀 깎아 주세요" },
    { uz: "Kartadan to'lasa bo'ladimi?", ru: "Можно оплатить картой?", en: "Can I pay by card?", zh: "可以刷卡吗？", tr: "Kartla ödeyebilir miyim?", ar: "هل يمكنني الدفع بالبطاقة؟", ko: "카드로 계산해도 돼요?" },
    { uz: "Optom narxi qancha?", ru: "Какая оптовая цена?", en: "What is the wholesale price?", zh: "批发价是多少？", tr: "Toptan fiyatı ne kadar?", ar: "كم سعر الجملة؟", ko: "도매 가격이 얼마예요?" },
    { uz: "Namunani ko'rsating", ru: "Покажите образец", en: "Show me a sample", zh: "请给我看样品", tr: "Numuneyi gösterin", ar: "أرني عينة", ko: "샘플 보여 주세요" },
  ]},
  { cat: "Favqulodda", items: [
    { uz: "Yordam bering!", ru: "Помогите!", en: "Help!", zh: "救命！", tr: "Yardım edin!", ar: "النجدة!", ko: "도와주세요!" },
    { uz: "Shifokor chaqiring", ru: "Вызовите врача", en: "Call a doctor", zh: "请叫医生", tr: "Doktor çağırın", ar: "اتصل بالطبيب", ko: "의사를 불러 주세요" },
    { uz: "Politsiya chaqiring", ru: "Вызовите полицию", en: "Call the police", zh: "请报警", tr: "Polis çağırın", ar: "اتصل بالشرطة", ko: "경찰을 불러 주세요" },
    { uz: "Dorixona qayerda?", ru: "Где аптека?", en: "Where is the pharmacy?", zh: "药店在哪里？", tr: "Eczane nerede?", ar: "أين الصيدلية؟", ko: "약국이 어디예요?" },
    { uz: "Men adashib qoldim", ru: "Я заблудился", en: "I am lost", zh: "我迷路了", tr: "Kayboldum", ar: "لقد تهت", ko: "길을 잃었어요" },
    { uz: "Hojatxona qayerda?", ru: "Где туалет?", en: "Where is the toilet?", zh: "洗手间在哪里？", tr: "Tuvalet nerede?", ar: "أين الحمام؟", ko: "화장실이 어디예요?" },
  ]},
];
