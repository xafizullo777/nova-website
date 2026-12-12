import type { TeamDepartment } from "@/types";

/**
 * DIQQAT: Haqiqiy jamoa a'zolari ro‘yxati rasmiy tasdiqlangach kiritiladi.
 * Hozirgi bosqichda soxta shaxslar o‘rniga NOVA jamoasining tashkiliy
 * tuzilmasi va asosiy yo‘nalish rollari ko‘rsatilgan.
 */
export const TEAM_DEPARTMENTS: TeamDepartment[] = [
  {
    id: "dept-council",
    name: "Akademik Kengash",
    roleTitle: "Strategiya va ta'lim sifati boshqaruvi",
    focus:
      "Olimpiada standartlari, o‘quv dasturlari sifati va akademik halollik tamoyillarini belgilaydi.",
    responsibilities: [
      "Yillik akademik taqvim va sinf dasturlarini muvofiqlashtirish",
      "Olimpiada masalalari va baholash mezonlarini ekspertizadan o‘tkazish",
      "Maktablararo akademik hamkorlikni rivojlantirish",
    ],
    statusLabel: "Tarkib shakllantirilmoqda (Namuna)",
    isSample: true,
  },
  {
    id: "dept-subjects",
    name: "Fan Yo‘nalishlari Koordinatorlari",
    roleTitle: "Matematika, Fizika, Ingliz tili va Dasturlash",
    focus:
      "To‘rtta asosiy fan bo‘yicha darslar, mashqlar to‘plami va sinf toifalari (5–6, 7–8, 9–11) tayyorgarligini boshqaradi.",
    responsibilities: [
      "Har bir fan uchun bosqichma-bosqich o‘quv rejalarini tuzish",
      "Olimpiada oldi seminar va tahlil darslarini o‘tkazish",
      "Ochiq metodik resurslar bazasini boyitish",
    ],
    statusLabel: "Koordinatorlar tayinlanmoqda (Namuna)",
    isSample: true,
  },
  {
    id: "dept-research",
    name: "Tadqiqot va Mentorlik Markazi",
    roleTitle: "Ilmiy loyihalar va maqolalar rahbarligi",
    focus:
      "O‘quvchilarning ilk ilmiy tadqiqotlari, tajriba ishlari va konferensiya taqdimotlariga ustozlik qiladi.",
    responsibilities: [
      "Ilmiy mavzu tanlash va metodologiya bo‘yicha yo‘naltirish",
      "Maqola va taqdimotlarni akademik mezonlarda ko‘rib chiqish",
      "Yosh tadqiqotchilar kollokviumlarini tashkil etish",
    ],
    statusLabel: "Mentorlar jalb qilinmoqda (Namuna)",
    isSample: true,
  },
  {
    id: "dept-tech",
    name: "Texnologiya va Platforma Guruhi",
    roleTitle: "Raqamli infratuzilma, AI va Hackathonlar",
    focus:
      "NOVA veb-platformasini rivojlantiradi, dasturlash va AI loyihalari hamda hackathonlarni texnik qo‘llab-quvvatlaydi.",
    responsibilities: [
      "Frontend va kelgusidagi backend arxitekturasini rivojlantirish",
      "O‘quv simulyatorlari va ochiq vositalarni yaratish",
      "Hackathon va texnik ustaxonalarni boshqarish",
    ],
    statusLabel: "Faol ishlanmoqda (Namuna)",
    isSample: true,
  },
];
