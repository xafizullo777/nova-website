import type { OlympiadItem } from "@/types";

/**
 * DIQQAT: Quyidagi barcha olimpiada yozuvlari interfeys arxitekturasini
 * ko‘rsatish uchun "Namuna" sifatida kiritilgan. Haqiqiy sanalar va natijalar
 * backend integratsiyasidan so‘ng rasmiy e'lon qilinadi.
 */
export const SAMPLE_OLYMPIADS: OlympiadItem[] = [
  {
    id: "math-sample-56",
    title: "NOVA Mantiq va Matematika Olimpiadasi",
    subjectSlug: "mathematics",
    subjectName: "Matematika",
    gradeCategory: "5–6",
    startDate: "Namuna — Bahorgi mavsum",
    registrationDeadline: "Namuna — Boshlanishidan 7 kun oldin",
    status: "Tayyorgarlik bosqichida",
    format: "Yozma va tahliliy bosqich",
    duration: "120 daqiqa",
    description:
      "5–6-sinf o‘quvchilarida mantiqiy fikrlash, sanash usullari va nostandart masalalarni yechish ko‘nikmasini baholovchi namunaviy olimpiada modeli.",
    topics: [
      "Mantiqiy masalalar va Dirixle prinsipi",
      "Bo‘linish va qoldiqli arifmetika",
      "Boshlang‘ich geometrik tasavvur",
    ],
    stages: [
      "1-bosqich: Saralash testi (Namuna)",
      "2-bosqich: Yozma isbot va yechimlar himoyasi (Namuna)",
    ],
    isSample: true,
  },
  {
    id: "math-sample-911",
    title: "NOVA Akademik Matematika Kubogi",
    subjectSlug: "mathematics",
    subjectName: "Matematika",
    gradeCategory: "9–11",
    startDate: "Namuna — Kuzgi mavsum",
    registrationDeadline: "Namuna — Boshlanishidan 10 kun oldin",
    status: "Rejalashtirilgan",
    format: "To‘liq yozma isbot (Olimpiada standarti)",
    duration: "240 daqiqa",
    description:
      "Yuqori sinf o‘quvchilari uchun algebra, geometriya, kombinatorika va sonlar nazariyasidan chuqurlashtirilgan isbot masalalarini o‘z ichiga olgan namuna format.",
    topics: [
      "Funksional tenglamalar va tengsizliklar",
      "Tekislik geometriyasi",
      "Sonlar nazariyasi va kombinatorika",
    ],
    stages: [
      "1-bosqich: Akademik saralash (Namuna)",
      "2-bosqich: Final — 4 soatlik yozma tur (Namuna)",
    ],
    isSample: true,
  },
  {
    id: "phys-sample-78",
    title: "NOVA Yosh Fiziklar Olimpiadasi",
    subjectSlug: "physics",
    subjectName: "Fizika",
    gradeCategory: "7–8",
    startDate: "Namuna — Qishki mavsum",
    registrationDeadline: "Namuna — Boshlanishidan 7 kun oldin",
    status: "Ro‘yxat ochiq",
    format: "Nazariy va grafik tahlil",
    duration: "150 daqiqa",
    description:
      "7–8-sinf o‘quvchilari uchun klassik mexanika, issiqlik hodisalari va elektr zanjirlari bo‘yicha tahliliy masalalar formatining namunasi.",
    topics: [
      "Kinematika va Nyuton qonunlari",
      "Energiya saqlanishi va issiqlik balansi",
      "O‘zgarmas tok zanjirlari",
    ],
    stages: [
      "1-bosqich: Nazariy tahlil turi (Namuna)",
      "2-bosqich: Grafik va o‘lchov tahlili (Namuna)",
    ],
    isSample: true,
  },
  {
    id: "phys-sample-911",
    title: "NOVA Eksperimental va Nazariy Fizika Turniri",
    subjectSlug: "physics",
    subjectName: "Fizika",
    gradeCategory: "9–11",
    startDate: "Namuna — Bahorgi mavsum",
    registrationDeadline: "Namuna — Boshlanishidan 14 kun oldin",
    status: "Rejalashtirilgan",
    format: "Nazariy tur + Eksperimental tahlil",
    duration: "210 daqiqa",
    description:
      "Yuqori sinflar uchun fizik modellashtirish, elektromagnitizm, optika va tajriba xatoliklarini baholashga qaratilgan namuna musobaqa tuzilmasi.",
    topics: [
      "Qattiq jism mexanikasi va statika",
      "Elektromagnetizm va tebranishlar",
      "Tajriba ma'lumotlarini qayta ishlash",
    ],
    stages: [
      "1-bosqich: Nazariy masalalar (Namuna)",
      "2-bosqich: Eksperimental tahlil bosqichi (Namuna)",
    ],
    isSample: true,
  },
  {
    id: "eng-sample-78",
    title: "NOVA Academic English Challenge",
    subjectSlug: "english",
    subjectName: "Ingliz tili",
    gradeCategory: "7–8",
    startDate: "Namuna — Bahorgi mavsum",
    registrationDeadline: "Namuna — Boshlanishidan 7 kun oldin",
    status: "Ro‘yxat ochiq",
    format: "Tahliliy o‘qish + Akademik insho",
    duration: "120 daqiqa",
    description:
      "Ingliz tilida ilmiy-ommabop matnlarni chuqur tushunish, tanqidiy fikrlash va izchil argumentativ insho yozish bo‘yicha namunaviy olimpiada.",
    topics: [
      "Tanqidiy o‘qish va matn tahlili",
      "Akademik lug‘at va grammatik aniqlik",
      "Dalillangan insho yozish",
    ],
    stages: [
      "1-bosqich: Reading & Use of Academic English (Namuna)",
      "2-bosqich: Essay & Short Presentation (Namuna)",
    ],
    isSample: true,
  },
  {
    id: "prog-sample-911",
    title: "NOVA Algoritmik Dasturlash Olimpiadasi",
    subjectSlug: "programming",
    subjectName: "Dasturlash",
    gradeCategory: "9–11",
    startDate: "Namuna — Kuzgi mavsum",
    registrationDeadline: "Namuna — Boshlanishidan 5 kun oldin",
    status: "Tayyorgarlik bosqichida",
    format: "Avtomatlashtirilgan algoritmik baholash (Namuna)",
    duration: "180 daqiqa",
    description:
      "C++, Python yoki Java tillarida murakkab algoritmik masalalarni vaqt va xotira cheklovlari doirasida yechishga mo‘ljallangan namuna olimpiada.",
    topics: [
      "Dinamik dasturlash va graflar",
      "Binar qidiruv va ma'lumotlar tuzilmalari",
      "Samarali algoritm loyihalash",
    ],
    stages: [
      "1-bosqich: Sinov raundi (Namuna)",
      "2-bosqich: Asosiy algoritmik tur — 5 masala (Namuna)",
    ],
    isSample: true,
  },
  {
    id: "prog-sample-56",
    title: "NOVA Yosh Algoritmchilar Bosqichi",
    subjectSlug: "programming",
    subjectName: "Dasturlash",
    gradeCategory: "5–6",
    startDate: "Namuna — Qishki mavsum",
    registrationDeadline: "Namuna — Boshlanishidan 7 kun oldin",
    status: "Rejalashtirilgan",
    format: "Mantiqiy algoritmlar va boshlang‘ich kodlash",
    duration: "90 daqiqa",
    description:
      "5–6-sinflar uchun mantiqiy blok-sxemalar, sodda sikllar va boshlang‘ich dasturlash ko‘nikmalarini tekshiruvchi namunaviy bellashuv.",
    topics: [
      "Algoritmik ketma-ketlik",
      "Shart va takrorlanish tuzilmalari",
      "Sodda satr va son masalalari",
    ],
    stages: ["1-bosqich: Amaliy mantiqiy topshiriqlar (Namuna)"],
    isSample: true,
  },
];
