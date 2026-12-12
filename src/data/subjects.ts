import type { SubjectDetail, SubjectSlug } from "@/types";

export const SUBJECTS: Record<SubjectSlug, SubjectDetail> = {
  mathematics: {
    slug: "mathematics",
    name: "Matematika",
    englishName: "Mathematics",
    tagline: "Mantiqiy qat'iylik, isbot san'ati va analitik tafakkur",
    shortDescription:
      "Olimpiada algebrasi, sintetik geometriya, kombinatorika va sonlar nazariyasi bo‘yicha bosqichma-bosqich akademik yo‘nalish.",
    overview:
      "NOVA Matematika yo‘nalishi o‘quvchilarni shunchaki formulalarni yodlashdan chiqarib, chuqur isbotlash madaniyati va nostandart masalalarni yechish qobiliyatiga olib chiqishni maqsad qiladi. Har bir sinf toifasi uchun tizimli nazariya, muammoli seminarlar va yozma isbot tahlili ko‘zda tutilgan.",
    accentGradient: "from-nova-blue to-nova-navy",
    badgeText: "Aniq fanlar • Isbot va tahlil",
    tracks: [
      {
        grade: "5–6",
        title: "Mantiqiy asoslar va boshlang‘ich olimpiada",
        focus: "Nostandart fikrlash, dirixle prinsipi va dastlabki geometrik tasavvur",
        topics: [
          "Bo‘linish belgilari va qoldiqli arifmetika",
          "Dirixle prinsipi va mantiqiy o‘yinlar",
          "Kombinatorik sanash asoslari",
          "Matnli va harakatga oid murakkab masalalar",
        ],
      },
      {
        grade: "7–8",
        title: "Strukturaviy algebra va tekislik geometriyasi",
        focus: "Isbot yozish texnikasi, tengsizliklar va uchburchaklar geometriyasi",
        topics: [
          "Ko‘phadlar va ayniy shakl almashtirishlar",
          "Uchburchaklar, aylanalar va burchak xossalari",
          "Sonlar nazariyasi: EKUB, EKUK va modulli arifmetika",
          "Graflar nazariyasiga kirish va invariantlar",
        ],
      },
      {
        grade: "9–11",
        title: "Yuqori bosqich olimpiada tayyorgarligi",
        focus: "Xalqaro darajadagi isbot masalalari va chuqurlashtirilgan tahlil",
        topics: [
          "Funksional tenglamalar va klassik tengsizliklar (AM-GM, Cauchy-Schwarz)",
          "Proyektiv va inversiyaga oid geometriya usullari",
          "Chuqurlashtirilgan kombinatorika va ekstremal prinsip",
          "Olimpiada isbotlarini akademik mezonlarda rasmiylashtirish",
        ],
      },
    ],
    methodology: [
      {
        title: "Isbotga asoslangan o‘qitish",
        description:
          "Har bir yechim qadami mantiqiy asoslanishi va qat'iy akademik tilda ifodalanishi o‘rgatiladi.",
      },
      {
        title: "Haftalik muammolar to‘plami",
        description:
          "Sinf toifasiga mos tanlangan masalalar ketma-ketligi mustaqil izlanish ko‘nikmasini rivojlantiradi.",
      },
      {
        title: "Yozma ishlar tahlili",
        description:
          "Olimpiada mezonlariga yaqin baholash usuli orqali xatolar va alternativ yechimlar muhokama qilinadi.",
      },
    ],
    resources: [
      {
        title: "Olimpiada masalalarida isbot yozish qo‘llanmasi (Namuna)",
        type: "Metodik qo‘llanma",
        level: "Barcha sinflar",
        note: "Kelgusi bosqichda PDF kutubxonaga ulanadi.",
      },
      {
        title: "Kombinatorika va invariantlar to‘plami (Namuna)",
        type: "Masalalar banki",
        level: "7–8",
        note: "Mavzular bo‘yicha ajratilgan mashqlar namunasi.",
      },
      {
        title: "Klassik tengsizliklar va funksional tenglamalar (Namuna)",
        type: "Seminar konspekti",
        level: "9–11",
        note: "Yuqori sinflar uchun tahliliy dars materiali.",
      },
    ],
  },
  physics: {
    slug: "physics",
    name: "Fizika",
    englishName: "Physics",
    tagline: "Tabiat qonuniyatlarini modellashtirish va ilmiy tajriba",
    shortDescription:
      "Nazariy mexanika, elektr va magnetizm, termodinamika hamda eksperimental o‘lchovlar tahlilini birlashtiruvchi yo‘nalish.",
    overview:
      "NOVA Fizika bo‘limi o‘quvchilarda fizik hodisalarni matematik modellashtirish, grafik tahlil qilish va tajriba ma'lumotlaridan asosli xulosa chiqarish madaniyatini shakllantiradi. Nazariy masalalar bilan birga amaliy eksperimental fikrlashga alohida e'tibor beriladi.",
    accentGradient: "from-nova-navy to-nova-blue",
    badgeText: "Tabiiy fanlar • Nazariya va tajriba",
    tracks: [
      {
        grade: "5–6",
        title: "Fizik dunyo va kuzatuv madaniyati",
        focus: "Kuzatuv, o‘lchov birliklari va kundalik hodisalarni ilmiy izohlash",
        topics: [
          "O‘lchov asboblari, aniqlik va grafiklar bilan ishlash",
          "Harakat, tezlik va nisbiylikning sodda ko‘rinishlari",
          "Zichlik, bosim va suzish shartlari",
          "Issiqlik va yorug‘lik hodisalarining boshlang‘ich tahlili",
        ],
      },
      {
        grade: "7–8",
        title: "Klassik mexanika va elektr asoslari",
        focus: "Kuchlar muvozanati, energiya saqlanishi va elektr zanjirlari",
        topics: [
          "Kinematika grafiklari va Nyuton qonunlari",
          "Ish, quvvat, energiya va impuls saqlanish qonunlari",
          "Issiqlik balansi va fazaviy o‘tishlar",
          "O‘zgarmas tok zanjirlari, Om va Joul-Lens qonunlari",
        ],
      },
      {
        grade: "9–11",
        title: "Olimpiada fizikasi va eksperimental tahlil",
        focus: "Murakkab tizimlar, elektromagnitizm, optika va xatoliklar hisobi",
        topics: [
          "Aylanma harakat, statika va noinertial sanoq sistemalari",
          "Termodinamika qonunlari va molekulyar-kinetik nazariya",
          "Elektromagnetizm, induksiya va tebranish konturlari",
          "Geometrik va to‘lqin optikasi hamda tajriba xatoliklarini baholash",
        ],
      },
    ],
    methodology: [
      {
        title: "Fizik modellashtirish",
        description:
          "Masalani formuladan oldin chizma, sanoq tizimi va fizik taxminlar darajasida tahlil qilish.",
      },
      {
        title: "Grafik va o‘lchov tahlili",
        description:
          "Tajriba jadvalidan bog‘liqlik topish, chiziqlashtirish va o‘lchov xatoligini hisoblash.",
      },
      {
        title: "Fanlararo bog‘liqlik",
        description:
          "Matematik apparat va dasturiy simulyatsiyalar yordamida fizik jarayonlarni chuqurroq ko‘rish.",
      },
    ],
    resources: [
      {
        title: "O‘lchov xatoliklari va grafik tahlil qo‘llanmasi (Namuna)",
        type: "Eksperimental qo‘llanma",
        level: "Barcha sinflar",
        note: "Eksperimental bosqichlar uchun asosiy metodika.",
      },
      {
        title: "Mexanika va saqlanish qonunlari bo‘yicha masalalar (Namuna)",
        type: "Masalalar to‘plami",
        level: "7–8",
        note: "Bosqichma-bosqich yechim yo‘riqnomalari bilan.",
      },
      {
        title: "Elektromagnetizm va optika seminarlari (Namuna)",
        type: "Akademik konspekt",
        level: "9–11",
        note: "Yuqori bosqich olimpiadalariga tayyorlov materiali.",
      },
    ],
  },
  english: {
    slug: "english",
    name: "Ingliz tili",
    englishName: "Academic English",
    tagline: "Akademik nutq, tanqidiy o‘qish va xalqaro ilmiy muloqot",
    shortDescription:
      "Ilmiy matnlarni tahlil qilish, akademik insho, argumentatsiya va xalqaro olimpiada hamda tadqiqotlar uchun ingliz tili.",
    overview:
      "NOVA Ingliz tili yo‘nalishi tilni faqat kundalik suhbat vositasi sifatida emas, balki xalqaro ilm-fan, akademik yozuv va tanqidiy fikrlash kaliti sifatida rivojlantiradi. O‘quvchilar ilmiy maqolalar o‘qish, dalillangan insho yozish va taqdimot qilish ko‘nikmalarini egallaydi.",
    accentGradient: "from-nova-gold-deep via-nova-blue to-nova-navy",
    badgeText: "Akademik til • Yozuv va tahlil",
    tracks: [
      {
        grade: "5–6",
        title: "Mustahkam til poydevori va matn tushunish",
        focus: "Grammatik aniqlik, lug‘at boyligi va strukturali paragraf yozish",
        topics: [
          "Matndan asosiy g‘oya va detallarni ajratish",
          "Aniq va izchil paragraf tuzish qoidalari",
          "Tinglab tushunish va savollarga dalilli javob berish",
          "Mavzuga oid akademik lug‘atni tizimli kengaytirish",
        ],
      },
      {
        grade: "7–8",
        title: "Analitik o‘qish va argumentativ yozuv",
        focus: "Matn tahlili, esse strukturasi va akademik nutq madaniyati",
        topics: [
          "Muallif pozitsiyasi va dalillarni tanqidiy tahlil qilish",
          "Kirish, dalillash va xulosa qismlaridan iborat esse yozish",
          "Akademik grammatika va uslubiy aniqlik",
          "Qisqa ilmiy taqdimot va savol-javob ko‘nikmalari",
        ],
      },
      {
        grade: "9–11",
        title: "Ilmiy ingliz tili va xalqaro tanlov tayyorgarligi",
        focus: "Ilmiy maqola o‘qish, tadqiqot annotatsiyasi va debat nutqi",
        topics: [
          "Ilmiy jurnallar va tadqiqot maqolalarini tez va chuqur tahlil qilish",
          "Tadqiqot annotatsiyasi (abstract) va akademik hisobot yozish",
          "Murakkab matnlarda uslub, mantiqiy bog‘lanish va tahrir",
          "Xalqaro tanlovlar va konferensiyalar uchun nutq tayyorlash",
        ],
      },
    ],
    methodology: [
      {
        title: "Tanqidiy o‘qish seminarlari",
        description:
          "Ilmiy-ommabop va akademik matnlarni savollar va mantiqiy sxemalar asosida muhokama qilish.",
      },
      {
        title: "Tahrir va qayta aloqa sikli",
        description:
          "Har bir yozma ish aniqlik, dalil kuchi va akademik uslub mezonlari bo‘yicha ko‘rib chiqiladi.",
      },
      {
        title: "Taqdimot va ilmiy nutq",
        description:
          "O‘z tadqiqot yoki loyiha g‘oyasini ingliz tilida ravon va mantiqli himoya qilish mashqlari.",
      },
    ],
    resources: [
      {
        title: "Akademik esse tuzish mezonlari (Namuna)",
        type: "Yozuv qo‘llanmasi",
        level: "Barcha sinflar",
        note: "Struktura, bog‘lovchilar va dalillash namunalari.",
      },
      {
        title: "Ilmiy matnlar uchun lug‘at va tahlil daftari (Namuna)",
        type: "O‘quv resursi",
        level: "7–8",
        note: "STEM va ijtimoiy fanlar kesimidagi matnlar to‘plami.",
      },
      {
        title: "Tadqiqot maqolasi annotatsiyasi va taqdimot tili (Namuna)",
        type: "Master-klass materiali",
        level: "9–11",
        note: "Ilmiy loyihalarni xalqaro formatda taqdim etish uchun.",
      },
    ],
  },
  programming: {
    slug: "programming",
    name: "Dasturlash",
    englishName: "Computer Science & Algorithms",
    tagline: "Algoritmik fikrlash, samarali kod va muhandislik madaniyati",
    shortDescription:
      "Sport dasturlash algoritmlari, ma'lumotlar tuzilmasi, dasturiy arxitektura va zamonaviy AI asoslarini o‘rgatuvchi yo‘nalish.",
    overview:
      "NOVA Dasturlash yo‘nalishi o‘quvchilarni algoritmik masalalarni optimal yechish hamda real muammolar uchun toza, kengaytiriladigan dasturiy yechimlar yaratishga tayyorlaydi. Nazariy informatika va amaliy muhandislik uyg‘un olib boriladi.",
    accentGradient: "from-nova-navy-deep via-nova-blue to-nova-blue-light",
    badgeText: "Informatika • Algoritmlar va tizimlar",
    tracks: [
      {
        grade: "5–6",
        title: "Algoritmik tafakkur va dasturlash asoslari",
        focus: "Mantiqiy ketma-ketlik, shartlar, sikllar va sodda masalalar",
        topics: [
          "Python asoslari: o‘zgaruvchilar, shart operatorlari va sikllar",
          "Funksiyalar va masalani kichik qismlarga bo‘lish",
          "Massivlar va satrlar bilan ishlash",
          "Dasturni tekshirish va xatolarni tizimli topish (debugging)",
        ],
      },
      {
        grade: "7–8",
        title: "Ma'lumotlar tuzilmasi va olimpiada algoritmlari",
        focus: "Vaqt murakkabligi, saralash, qidiruv va dastlabki dinamik dasturlash",
        topics: [
          "Asimptotik murakkablik (Big-O) va samarali saralash usullari",
          "Binar qidiruv, ikki ko‘rsatkich va prefiks yig‘indilar",
          "Stek, navbat, xesh-jadvallar va rekursiya",
          "Graflar bo‘yicha yurish (BFS, DFS) va ochko‘z algoritmlar",
        ],
      },
      {
        grade: "9–11",
        title: "Yuqori bosqich algoritmlar va loyiha muhandisligi",
        focus: "Murakkab dinamik dasturlash, graflar, veb va AI loyihalari",
        topics: [
          "Dinamik dasturlash, daraxtlar va eng qisqa yo‘l algoritmlari",
          "Segment daraxti va murakkab ma'lumotlar tuzilmalari",
          "Git, modulli arxitektura va toza kod standartlari",
          "Sun'iy intellekt va ma'lumotlar tahlili asosida amaliy loyihalar",
        ],
      },
    ],
    methodology: [
      {
        title: "Algoritm — koddan oldin",
        description:
          "Har bir masala avval murakkablik bahosi va isbotlangan g‘oya darajasida tahlil qilinadi.",
      },
      {
        title: "Kod sharhi (Code Review)",
        description:
          "Kodning o‘qilishi, chegara holatlar (edge cases) va samaradorligi ustozlar bilan muhokama qilinadi.",
      },
      {
        title: "Amaliy loyiha va hackathon tajribasi",
        description:
          "Olimpiada bilimlari real veb, tahliliy va AI prototiplarida qo‘llaniladi.",
      },
    ],
    resources: [
      {
        title: "Algoritmik murakkablik va asosiy tuzilmalar konspekti (Namuna)",
        type: "Texnik qo‘llanma",
        level: "Barcha sinflar",
        note: "Python va C++ misollarida tayyorlanadigan baza.",
      },
      {
        title: "Graflar va dinamik dasturlash mashqlari (Namuna)",
        type: "Masalalar to‘plami",
        level: "7–8",
        note: "Bosqichma-bosqich qiyinlashuvchi topshiriqlar.",
      },
      {
        title: "Amaliy dasturlash va AI prototiplash yo‘riqnomasi (Namuna)",
        type: "Loyiha qo‘llanmasi",
        level: "9–11",
        note: "Hackathon va tadqiqot loyihalari uchun standartlar.",
      },
    ],
  },
};

export const SUBJECT_LIST: SubjectDetail[] = [
  SUBJECTS.mathematics,
  SUBJECTS.physics,
  SUBJECTS.english,
  SUBJECTS.programming,
];
