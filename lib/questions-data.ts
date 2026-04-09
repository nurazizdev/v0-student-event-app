export interface Card {
  bosqich: 1 | 2;
  number: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  bookName: string;
  questions: [string, string, string];
}

export const questionsData: Card[] = [
  // 1-BOSQICH (Blue) - Stage 1
  {
    bosqich: 1,
    number: 1,
    bookName: "Besh bolali yigitcha",
    questions: [
      "Nega mahalladagi bolalar Orifni yomon ko'rishar edi?",
      "Bolalar uyidagi qaroqchilarni aslida kim boshqarar edi?",
      "Ombordagi mahsulotlarni Meyli baqqol o'g'irlaganini qanday bilib qolishdi?"
    ]
  },
  {
    bosqich: 1,
    number: 2,
    bookName: "Tom soyerning sarguzashtlari",
    questions: [
      "Tom va Geklberri Finn nima uchun yarim kechasi qabristonga borishadi?",
      "Tom Soyer, Gek va Jim havo sharida birinchi bo'lib qayerda yerga qo'nishadi?",
      "Tom Soyer Jimni nima sababdan o'z shaharlariga borib kelish uchun yuboradi?"
    ]
  },
  {
    bosqich: 1,
    number: 3,
    bookName: "Dunyoning ishlari",
    questions: [
      "Asardagi urush nogironiman deydigan \"Pistachi\"ni muallif taniyman deydi, u aslida kim edi?",
      "\"Xiyonat\" hikoyasidagi ikkinchi xiyonat haqida so'zlab bering",
      "Yozuvchining otasi tirikchilik vajidan bo'sh vaqtlarida qanday hunar bilan shug'ullanar edi?"
    ]
  },
  {
    bosqich: 1,
    number: 4,
    bookName: "O'n besh yoshli kapitan",
    questions: [
      "Dik Sendning ism familiyasini kimlar qo'ygan va \"Send\" so'zining ma'nosi qanday?",
      "Dik Send tropik o'rmonda Negoro ularni ta'qib qilib kelayotganini qanday sezib qoladi?",
      "Negoro nega Samuel Verronni o'ldirgan joyga yana qaytib kelgan edi?"
    ]
  },
  {
    bosqich: 1,
    number: 5,
    bookName: "Dunyoning ishlari",
    questions: [
      "Muallifning onasi vafot etganda ta'ziyaga kelgan tanishlari onasining necha yoshga kirgan ekanligini so'raganda, uning xayolidan qanday fikr o'tadi?",
      "\"Iymon\" hikoyasida qaysi kasb egalarining o'z ishiga sadoqati haqida so'zlanadi?",
      "\"Onamning jahli chiqqanini kamdan kam ko'rganman. Lekin bu gal juda qattiq achchiqlandi...\" Qaysi hikoya shunday boshlanadi va onaning nima uchun jahli chiqqan edi?"
    ]
  },
  {
    bosqich: 1,
    number: 6,
    bookName: "O'n besh yoshli kapitan",
    questions: [
      "Kapitan Guk nima uchun Negoroni surishtirmasdan ishga olishga majbur bo'lgandi?",
      "Dengizchilar nima uchun Amerika emas Afrikaga qarab suzib ketayotganlarini sezmay qolishadi?",
      "Missis Ueldon va kichkina Jek Alvest qurg'onidan qanday ozod bo'lishdi?"
    ]
  },
  {
    bosqich: 1,
    number: 7,
    bookName: "Bolaligim - Chingiz Aytmatov",
    questions: [
      "Yozuvchiga Chingiz ismni kim qo'yganligini eslaydi?",
      "Chingizni raisga kotib qilib olishganda u necha yoshda edi?",
      "Yozuvchining Aleksandr Tvardovskiy bilan do'stligi qaysi asarining nashr etilishi sabab bo'lgan edi?"
    ]
  },
  // 2-BOSQICH (Red) - Stage 2
  {
    bosqich: 2,
    number: 1,
    bookName: "Bolaligimni qo'msab yig'lab yig'ladim",
    questions: [
      "Nurgeldi tushida qururgan tuyadan qo'rqib uyg'onganda, nega onasi Annamurodni qarg'aydi?",
      "Avaz bilan Nurgelni bug'doy o'g'risi deb gumon qilishganda, ular asli bo'g'doyni qayerdan olishgan edi, ularni o'g'ri deb kim chaqib bergan edi?",
      "Sahrodagi Qoracha odam iti Olapardan qutulish uchun qanday tadbir ishlatadi?"
    ]
  },
  {
    bosqich: 2,
    number: 2,
    bookName: "Dunyo bo'ylab 80 kun",
    questions: [
      "Janob Foggning butun dunyoni 80 kun ichida aylanib chiqish haqidagi garoviga qaysi voqea sabab bo'ladi?",
      "Malika Aidani nima sababdan qurbon qilishmoqchi edi?",
      "Poyezdda o'tkazilayotgan duel nima sababdan o'tkazilmay qoldi?"
    ]
  },
  {
    bosqich: 2,
    number: 3,
    bookName: "Oliver Tvistning boshidan kechirganlari",
    questions: [
      "Mister Braunlou Oliverni birinchi marta qayerda uchratgan edi?",
      "Daydi bola Oliverni olib borgan xaroba uydagi keksa juhud kichkina sandiqchasida nimalarni saqlar edi?",
      "Asardagi Mister Bambl va missis Bamblarning taqdiri qanday yakunlandi?"
    ]
  },
  {
    bosqich: 2,
    number: 4,
    bookName: "Dunyo bo'ylab 80 kun",
    questions: [
      "Janob Foggning o'ziga xos xarakteri nima edi?",
      "Paspartu Himdistonda qanday qoidani buzganligi uchun braxmanlar tomonidan katlaklanadi?",
      "Paspartu asar oxirida Janob Fogga 80 kun emas necha kunda yer yuzini aylanib chiqishimiz mumkin edi deb aytadi?"
    ]
  },
  {
    bosqich: 2,
    number: 5,
    bookName: "Oliver Tvistning boshidan kechirganlari",
    questions: [
      "Oliverni birinchi qaysi kasbdagi odamga shogird qilib berishmoqchi bo'lishadi?",
      "Oliver mister Braunloularnikidan nima sabab bilan chiqqan edi?",
      "Keksa Fedjin qatl qilinishi oldidan Oliverga qog'ozlarni yashirgan joyini aytadi. Ular qanday qog'ozlar edi?"
    ]
  },
  {
    bosqich: 2,
    number: 6,
    bookName: "Kichik asarlar",
    questions: [
      "To'rtko'zning sarguzashtlari asarida qassob nima uchun \"To'rtko'zga suyaklarni bermang, menga uning tishlari kerak\" deb aytardi?",
      "\"Oqbo'yin\" asarida Salom doktor Oqbo'yinni davolab berishga nima uchun rozi bo'ladi?",
      "\"Zumrad ot\" asarida Qora ot poygada Zumrad otdam necha daqiqa kechikib keladi?"
    ]
  },
  {
    bosqich: 2,
    number: 7,
    bookName: "Oliver Tvistning boshidan kechirganlari",
    questions: [
      "Tobutsoz Saurberinikidan Oliver qaysi voqeadan keyin qochib ketadi?",
      "Oliverning onasi o'limi oldidan doyalik qilgan keksa kampir umrining oxirida nozira Missis Korni xonimga qanday sirni aytadi?",
      "Oliverga opasidek mehribonlik qilgan Miss Rozning aslida unga biror yaqinligi bor edimi?"
    ]
  }
];
