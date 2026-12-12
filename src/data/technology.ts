import type { TechProject } from "@/types";

/**
 * DIQQAT: Texnologiya bo‘limida dasturlash, sun'iy intellekt, hackathonlar
 * hamda fizika-dasturlash kesimidagi innovatsiyalar yoritiladi.
 * Robototexnika asosiy xizmat sifatida ko‘rsatilmaydi.
 */
export const SAMPLE_TECH_PROJECTS: TechProject[] = [
  {
    id: "tech-1",
    title: "Algoritmik Vizualizator — Graflar va Qidiruv",
    category: "Dasturlash",
    stack: ["TypeScript", "Next.js", "Canvas API"],
    summary:
      "BFS, DFS va Dijkstra algoritmlarining ishlash qadamlarini jonli ravishda ko‘rsatib beruvchi o‘quv veb-loyihasi namunasi.",
    objective:
      "O‘quvchilarga murakkab ma'lumotlar tuzilmasi va graflar algoritmlarini vizual tushunishda ko‘maklashish.",
    stage: "Prototip bosqichida (Namuna)",
    isSample: true,
  },
  {
    id: "tech-2",
    title: "Akademik Matnlar Uchun AI Savol-Tahlil Yordamchisi",
    category: "Sun'iy intellekt",
    stack: ["Python", "NLP", "Embeddings"],
    summary:
      "Ilmiy maqola va konspektlardan asosiy tushunchalarni ajratib olish hamda o‘zini tekshirish savollarini shakllantirish bo‘yicha AI tajriba loyihasi.",
    objective:
      "Mustaqil o‘qish samaradorligini oshirish va sun'iy intellektdan akademik halollik doirasida foydalanishni o‘rganish.",
    stage: "Tadqiqot prototipi (Namuna)",
    isSample: true,
  },
  {
    id: "tech-3",
    title: "NOVA Academic Hackathon — 24 Soatlik Innovatsiya",
    category: "Hackathon",
    stack: ["Web", "AI/ML", "Data Analysis", "UI/UX"],
    summary:
      "Maktab o‘quvchilari jamoalari ta'lim, ekologiya yoki ilmiy vositalar yo‘nalishida ishlaydigan prototip yaratadigan jamoaviy texnologik musobaqa modeli.",
    objective:
      "Jamoaviy muhandislik, tezkor prototiplash va texnik g‘oyani hakamlar oldida himoya qilish ko‘nikmasini rivojlantirish.",
    stage: "Mavsumiy format (Namuna)",
    isSample: true,
  },
  {
    id: "tech-4",
    title: "Kinematika va To‘lqin Interferensiyasi Simulyatori",
    category: "Fizika va dasturlash",
    stack: ["TypeScript", "Numerical Methods", "SVG / WebGL"],
    summary:
      "Fizik parametrlarni real vaqtda o‘zgartirib, harakat trayektoriyasi va to‘lqinlar qo‘shilishini kuzatish imkonini beruvchi ilmiy simulyator konsepsiyasi.",
    objective:
      "Fizika qonuniyatlarini hisoblash usullari va dasturlash orqali chuqurroq tahlil qilish.",
    stage: "Konsepsiya va sinov (Namuna)",
    isSample: true,
  },
];
