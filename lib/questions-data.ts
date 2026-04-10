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
    bookName: "Navoiy romani",
    questions: [
      "Asar boshida To'g'onbek Hirotga ilk kelgan kunlari yo'qchilikdan ancha qiynaladi, hatto qarzga narsalar oladi. Sotishga arziydigan narsalarini sotib ishlatadi. Ammo bitta qimmatbaho narsasini ochdan o'lsa ham sotmasdi. U nima edi?",
      "Husayn Bayqaro nima uchun Navoiyni Astrobodga hokim qilib jo'natadi?",
      "Husayn Bayqaroning nabirasi Mo'minmirzo nima sababdan zindonga tashlangan edi?"
    ]
  },
  {
    bosqich: 1,
    number: 2,
    bookName: "Otamdan qolgan dalalar",
    questions: [
      "Jaloliddin Ketmonni oq podshoning askarlari qo'lga olib ketayotganda, u qanday qilib qochib qutiladi, unga kim yordam beradi?",
      "Asarda \"Tulki qiziga to'y berdi\" degan ibora ishlatilgan, uning ma'nosini izohlab bera olasizmi?",
      "Dehqonqul qamoqxonadan turib kimga xat yozadi?"
    ]
  },
  {
    bosqich: 1,
    number: 3,
    bookName: "Humoyun va Akbar",
    questions: [
      "Hamida asar boshida shohona Navro'z sayliga qatnashadi, lekin nima sababdan kema sayliga chiqishni xohlamaydi?",
      "Akbarshoh Sekri tepaligida ulkan gumbazli E'tiqod uyi deb nomlangan bino qurdirgan. Bu bino nima sababdan juda ko'p majorolarga sabab bo'ladi?",
      "Asar so'nggida Shoh Akbar va shahzoda Salim o'rtasidagi boshlanayotgan urush to'xtatilishiga nima sabab bo'ladi?"
    ]
  },
  {
    bosqich: 1,
    number: 4,
    bookName: "Yulduzli tunlar",
    questions: [
      "Otasining o'limidan so'ng Andijon qal'asiga kelayotgan Boburni kim ortga qaytaradi va nima uchun?",
      "Bobur mirzo mag'lubiyatga uchrab Dahkat tog'larida yurganda bir cho'pon yigitni uchratadi, u kimni izlab yurgan edi va nima uchun?",
      "Bobur mirzo Hindistonni bosib olgandan so'ng guvohi bo'lgan qaysi fojiali hodisa unga qattiq ta'sir qiladi, shuning uchun g'alaba ham unga tatimaydi?"
    ]
  },
  {
    bosqich: 1,
    number: 5,
    bookName: "Adabiyot muallimi",
    questions: [
      "\"Dumli odamlar\" hikoyasida adib mehmonga dumli odamning surati deb berib yuborgan fotolentalarda kimning tasviri bor edi?",
      "\"Ayb kimda?\" hikoyasida Hamdamdan Hamroyev qaysi so'zlarning ruschasini so'raydi?",
      "\"Ming bir jon\" hikoyasida Mastura Aliyeva necha yildan beri betob bo'lib yotgan edi?"
    ]
  },
  {
    bosqich: 1,
    number: 6,
    bookName: "Alvido Gulsari",
    questions: [
      "Asar boshida Tanaboy nega dam olmasdan kech bo'lsa ham qishloqqa qarab yo'lga chiqadi?",
      "Tanaboyni odamlar hatto o'z akasini ayamagan mehrsiz odam deyishardi. U akasiga qanday yomonlik qilgan edi?",
      "Tanaboyni partiya safidan o'chirishayotganda, kim uni himoya qilib gapiradi?"
    ]
  },
  {
    bosqich: 1,
    number: 7,
    bookName: "Yuz yil sarson sargardonlikda",
    questions: [
      "Asar boshida Nuriddinga London shahridagi tanishi qo'ng'iroq qiladi va qanday xushxabarni birinchi bo'lib yetkazadi?",
      "Nuriddin tutqinlikdan qanday qochib qutuladi?",
      "Nuriddinning otasi Mirobid olamdan o'tayotganda Abdurahmon amakisi yig'lab bir sirni ochadi va kechirim so'raydi. U qanday sir edi?"
    ]
  },
  // 2-BOSQICH (Red) - Stage 2
  {
    bosqich: 2,
    number: 1,
    bookName: "O'zbek bobo",
    questions: [
      "Asarning boshida qaysi hadis epigraf sifatida berilgan?",
      "Qismatboy hokimdan Polvon boboning bog'ini ta'mirlash uchun yordam so'raydi. Lekin nima uchun fikridan qaytadi?",
      "Polvonboboning Qismatboyning yuziga tushirgan shapalogi unga qanday ta'sir qiladi?"
    ]
  },
  {
    bosqich: 2,
    number: 2,
    bookName: "Og'abiy",
    questions: [
      "Qaraqalpoqlarda ayollar birinchi farzandini qanday atashardi?",
      "Tog'abergan sayis 3-4 kun To'lasinbiyni ularning ovulida aylanib kuzatadi, nima uchun uni tanib qolishmaydi?",
      "Tutqunlikdan qutulib kelgan Bektemir nega yana qadrdon ovulini tashlab chiqib ketishga majbur bo'ladi?"
    ]
  },
  {
    bosqich: 2,
    number: 3,
    bookName: "Momaqaymoq",
    questions: [
      "Leo Aufman yasagan \"Baxt mashinasi\"ning xatosi nimada edi, u mashina yonib ketganda haqiqiy baxt qayerda ekanligini anglaydi?",
      "Charli va Duglas Polkovnik Freliy bilan suhbatlashgach, uni nima deb atashadi?",
      "Asardagi mester Jonas qanday ish bilan shug'ullanar edi?"
    ]
  },
  {
    bosqich: 2,
    number: 4,
    bookName: "Sohilsiz dengiz",
    questions: [
      "Shayx Ismoil Buxorodan Boykandga boradilar va u yerda kimni uchratadilar?",
      "Imom Al Buxoriy Makkai Mukarramaga birinchi marta kelganlarida necha yosh edilar?",
      "Asarda qaysi shaharda eng ko'p, ammo sifati Madinai Munavvaragidan ko'ra pastroq xurmo yetishtiriladi deb aytiladi?"
    ]
  },
  {
    bosqich: 2,
    number: 5,
    bookName: "Imom Moturudiy",
    questions: [
      "Samarqand qozisi Idris Shomiy aslida kim edi?",
      "Imom Moturudiydan bir shogirdi har bir gapda In shaa Alloh kalimasini qo'shib aytmoq lozim ekan, demak iymon kalimasini aytganda ham In shaa Alloh deyish kerakmi? deb so'raganda, hazrat unga qanday javob beradilar?",
      "Hazrat imom Moturudiy dafn etilayotganda Vosiq La'liy nega hadeb osmonga qarardi, u qanday voqea yuz berishidan xavotir olayotgandi? Bu voqea yuz berdimi?"
    ]
  },
  {
    bosqich: 2,
    number: 6,
    bookName: "Ovul oralagan bo'ri",
    questions: [
      "Nima uchun arloni bo'ri Cho'ngkalla jufti Oqyolni aniq tirik deb o'ylaydi?",
      "Oqyol jarlikka tushib ketib chiqa olmay qolganda Cho'ngkalla qanday tadbir qilib uni olib chiqadi?",
      "Nima uchun Salom mergan bo'rining terisini shilishga qarshi turadi?"
    ]
  },
  {
    bosqich: 2,
    number: 7,
    bookName: "Sulton Jaloliddin Manguberdi",
    questions: [
      "Malika Turkon nima uchun kelini Oychechanni va nabirasi Jaloliddinni yoqtirmas edi?",
      "Sulton Alouddin Muhammad saroyidagi qator saflanib tillarang nag'oralarda navba chaladigan odamlar, aslida kimlar edi?",
      "Alp Bug'axon Jaloliddindan nima maqsadda Shamsuddin Eltutmishning elchisini kuzatib birga borish uchun izn so'ragan edi?"
    ]
  }
];
