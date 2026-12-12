import type { EventItem } from "@/types";

export const SAMPLE_EVENTS: EventItem[] = [
  {
    id: "evt-1",
    title: "NOVA Akademik Mavsum Ochilish Seminari",
    category: "NOVA tadbiri",
    dateLabel: "Namuna — Kuzgi mavsum boshlanishi",
    monthTag: "Kuz",
    location: "Asosiy akademik zal / Gibrid format (Namuna)",
    summary:
      "Yangi o‘quv mavsumi rejalari, olimpiada yo‘nalishlari va ilmiy tadqiqot guruhlari faoliyati bilan tanishtiruv uchrashuvi.",
    eligibility: "5–11-sinf o‘quvchilari va ustozlar",
    isSample: true,
  },
  {
    id: "evt-2",
    title: "Maktablararo Fanlar Kubogi va Qo‘shma Kollokvium",
    category: "Maktablararo hamkorlik",
    dateLabel: "Namuna — Qishki mavsum",
    monthTag: "Qish",
    location: "Hamkor maktablar maydoni (Namuna)",
    summary:
      "Turli maktablarning iqtidorli jamoalari o‘rtasida matematika, fizika va dasturlash bo‘yicha do‘stona akademik bellashuv hamda tajriba almashinuvi.",
    eligibility: "Hamkor maktablar terma jamoalari",
    isSample: true,
  },
  {
    id: "evt-3",
    title: "Xalqaro Fan Olimpiadalariga Yo‘l: IMO, IPhO va IOI Sharhi",
    category: "Xalqaro tanlov",
    dateLabel: "Namuna — Bahorgi mavsum",
    monthTag: "Bahor",
    location: "Onlayn va oflayn akademik sessiya (Namuna)",
    summary:
      "Xalqaro matematika (IMO), fizika (IPhO) va informatika (IOI) olimpiadalarining tuzilishi, saralash bosqichlari va uzoq muddatli tayyorgarlik tamoyillari haqida ochiq ma'lumot sessiyasi.",
    eligibility: "7–11-sinf o‘quvchilari",
    isSample: true,
  },
  {
    id: "evt-4",
    title: "NOVA Yosh Tadqiqotchilar Taqdimot Kuni",
    category: "NOVA tadbiri",
    dateLabel: "Namuna — Bahor yakuni",
    monthTag: "Bahor",
    location: "Akademik konferensiya zali (Namuna)",
    summary:
      "Yil davomida tayyorlangan ilmiy loyihalar, tadqiqot maqolalari va dasturiy prototiplarning ochiq poster va og‘zaki taqdimoti.",
    eligibility: "Tadqiqot guruhlari va mehmonlar",
    isSample: true,
  },
  {
    id: "evt-5",
    title: "Xalqaro Ilmiy Loyihalar va Akademik Insho Tanlovlari Yo‘riqnomasi",
    category: "Xalqaro tanlov",
    dateLabel: "Namuna — Yozgi tayyorgarlik",
    monthTag: "Yoz",
    location: "Onlayn seminar (Namuna)",
    summary:
      "O‘quvchilar uchun nufuzli xalqaro ilmiy loyiha va akademik yozuv tanlovlariga ariza topshirish, abstrakt tayyorlash va axloqiy me'yorlar haqida tushuntirish.",
    eligibility: "8–11-sinf o‘quvchilari",
    isSample: true,
  },
];
