import type { AcademicProgram } from "@/types";

export const SAMPLE_ACADEMIC_PROGRAMS: AcademicProgram[] = [
  {
    id: "acad-1",
    title: "Olimpiada fanlari bo‘yicha chuqurlashtirilgan qo‘shimcha darslar",
    category: "Qo‘shimcha darslar",
    audience: "Barcha sinflar",
    scheduleFormat: "Haftalik modulli darslar (Namuna jadval)",
    summary:
      "Matematika, fizika, ingliz tili va dasturlash fanlaridan maktab dasturidan tashqari tizimli chuqurlashtirilgan mashg‘ulotlar.",
    outcomes: [
      "Asosiy nazariy bo‘shliqlarni yopish",
      "Murakkab masalalarga tizimli yondashuv",
      "Sinf toifasiga mos akademik reja",
    ],
    isSample: true,
  },
  {
    id: "acad-2",
    title: "Ilmiy tadqiqot metodologiyasi seminarlari",
    category: "Seminarlar",
    audience: "9–11",
    scheduleFormat: "Oyiga ikki marta akademik seminar (Namuna)",
    summary:
      "Tadqiqot mavzusi tanlash, ilmiy manbalar bilan ishlash, gipoteza tuzish va natijalarni xolis taqdim etish bo‘yicha ochiq seminarlar.",
    outcomes: [
      "Ilmiy maqola strukturasini tushunish",
      "Manbalarga to‘g‘ri havola berish madaniyati",
      "Tadqiqot loyihasini rejalashtirish",
    ],
    isSample: true,
  },
  {
    id: "acad-3",
    title: "Olimpiada strategiyasi va vaqt boshqaruvi master-klassi",
    category: "Master-klasslar",
    audience: "7–8",
    scheduleFormat: "Mavsumiy amaliy sessiya (Namuna)",
    summary:
      "Katta olimpiadalar oldidan masalalarni saralash, yechimni aniq rasmiylashtirish va bosim ostida diqqatni saqlash bo‘yicha amaliy master-klass.",
    outcomes: [
      "Imtihon vaqtini oqilona taqsimlash",
      "Yozma isbotlarda ball yo‘qotmaslik usullari",
      "Tahliliy qayta tekshirish odati",
    ],
    isSample: true,
  },
  {
    id: "acad-4",
    title: "NOVA Ochiq Akademik Kutubxona va Resurslar Ro‘yxati",
    category: "Kitoblar va resurslar",
    audience: "Barcha sinflar",
    scheduleFormat: "Doimiy yangilanadigan katalog (Namuna)",
    summary:
      "Har bir fan va sinf toifasi uchun saralangan darsliklar, klassik olimpiada to‘plamlari, konspektlar va ishonchli ochiq onlayn manbalar ro‘yxati.",
    outcomes: [
      "Sifatli manbalarni adashmasdan tanlash",
      "Mustaqil o‘qish uchun aniq yo‘l xaritasi",
      "Fanlar bo‘yicha darajalangan adabiyotlar",
    ],
    isSample: true,
  },
  {
    id: "acad-5",
    title: "Mantiqiy fikrlash va analitik muammolar klubi",
    category: "Mantiqiy fikrlash",
    audience: "5–6",
    scheduleFormat: "Haftalik interaktiv mashg‘ulot (Namuna)",
    summary:
      "Boshlang‘ich va o‘rta sinf o‘quvchilari uchun deduksiya, strategik o‘yinlar, paradokslar va tezkor tahlil ko‘nikmasini rivojlantiruvchi mashg‘ulotlar.",
    outcomes: [
      "Shablonsiz va mustaqil fikrlash",
      "G‘oyani og‘zaki va yozma asoslash",
      "Jamoaviy muhokama madaniyati",
    ],
    isSample: true,
  },
];
