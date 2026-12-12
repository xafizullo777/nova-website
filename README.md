# NOVA — Science & Olympiad Society

**LEARN. INVESTIGATE. COMPETE. CREATE.**

Maktab o‘quvchilari uchun olimpiadalar, ilmiy tadqiqotlar, zamonaviy texnologiya va akademik rivojlanishni birlashtiruvchi premium akademik veb-platforma (Frontend v1.0).

## Texnologiyalar

- **Next.js 14** (App Router)
- **TypeScript** (`strict: true`)
- **Tailwind CSS** (Light va Dark rejim, NOVA brend ranglari)
- **Framer Motion** (sahifa o‘tishlari, scroll va hover animatsiyalari)
- **Lucide React** (akademik ikonografiya)

## Dizayn Tizimi

- **Navy**: `#101B32`
- **Blue**: `#3156A3`
- **Gold**: `#D6AD55`
- **White**: `#F5F6FA`
- **Tipografika**: `Cormorant Garamond` (sarlavhalar), `Inter` (asosiy matn), `JetBrains Mono` (texnik va shior belgilari)

## Sahifalar Ro‘yxati (12 + 404)

1. `/` — Bosh sahifa
2. `/olympiads` — Olimpiadalar (fan, sinf toifasi `5–6`, `7–8`, `9–11` va qidiruv filtrlari)
3. `/subjects/mathematics` — Matematika
4. `/subjects/physics` — Fizika
5. `/subjects/english` — Ingliz tili
6. `/subjects/programming` — Dasturlash
7. `/research` — Ilmiy tadqiqotlar
8. `/technology` — Texnologiya (Dasturlash, AI, Hackathon, Fizika va dasturlash)
9. `/academics` — Akademik ta'lim
10. `/events` — Tadbirlar va taqvim
11. `/team` — NOVA jamoasi
12. `/about` — Biz haqimizda
13. `not-found.tsx` — 404 sahifasi va `loading.tsx` — Skeleton yuklanish holati

## Loyiha Arxitekturasi

```text
src/
├── app/                 # Next.js App Router sahifalari, layout, template, loading, not-found
├── components/
│   ├── ui/              # Qayta ishlatiladigan dizayn tizimi komponentlari
│   ├── layout/          # Navbar, Footer, ThemeProvider, PageTransition
│   ├── home/            # HeroSection va Bosh sahifa bo‘limlari
│   ├── olympiads/       # Olimpiada kartasi, modal va filtrlangan ro‘yxat
│   ├── subjects/        # Har bir fan uchun vizual grafika va umumiy sahifa moduli
│   ├── research/        # Tadqiqotlar sahifasi moduli
│   ├── technology/      # Texnologiya sahifasi moduli
│   ├── academics/       # Akademik ta'lim sahifasi moduli
│   ├── events/          # Tadbirlar va taqvim moduli
│   ├── team/            # Jamoa tuzilmasi moduli
│   └── about/           # Biz haqimizda moduli
├── data/                # Backend ulangunga qadar "Namuna" sifatida belgilangan modulli ma'lumotlar
└── types/               # Qat'iy TypeScript interfeyslari
```

## Ishga Tushirish Yo‘riqnomasi

Talablar: **Node.js 18.17+** va **npm 9+** (yoki `pnpm` / `yarn`).

```bash
# 1. Arxivni ochib loyiha papkasiga kiring
cd nova-platform

# 2. Kerakli paketlarni o‘rnating
npm install

# 3. Ishlab chiqish serverini ishga tushiring
npm run dev
```

Brauzerda `http://localhost:3000` manzilini oching.

### Production build tekshiruvi

```bash
npm run typecheck
npm run build
npm run start
```

## Kelajakda Backend Integratsiyasi

Barcha domen modellari `src/types/index.ts` faylida ajratilgan, namunaviy ma'lumotlar esa `src/data/*.ts` fayllarida saqlangan. Keyingi bosqichda ushbu modullarni REST API, GraphQL yoki Prisma/PostgreSQL (Supabase / Next.js Route Handlers) bilan almashtirish orqali UI komponentlarini o‘zgartirmasdan haqiqiy ma'lumotlarga ulash mumkin.
