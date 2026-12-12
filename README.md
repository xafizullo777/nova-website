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
nova-platform/
├── .eslintrc.json       # Next.js Core Web Vitals ESLint qoidalari
├── .env.example         # Kelajakdagi backend uchun muhit o‘zgaruvchilari shabloni
├── .gitignore           # GitHub uchun toza ignore ro‘yxati
├── next.config.mjs      # Next.js 14 konfiguratsiyasi
├── package.json         # Paketlar va npm skriptlari
├── postcss.config.mjs   # PostCSS konfiguratsiyasi
├── tailwind.config.ts   # NOVA dizayn tokenlari va Tailwind sozlamalari
├── tsconfig.json        # Strict TypeScript sozlamalari (@/* alias)
└── src/
    ├── app/             # Next.js App Router sahifalari, icon.svg, layout, template, loading, not-found
    ├── components/
    │   ├── ui/          # Qayta ishlatiladigan dizayn tizimi komponentlari
    │   ├── layout/      # Navbar, Footer, ThemeProvider, PageTransition
    │   ├── home/        # HeroSection va Bosh sahifa bo‘limlari
    │   ├── olympiads/   # Olimpiada kartasi, modal va filtrlangan ro‘yxat
    │   ├── subjects/    # Har bir fan uchun vizual grafika va umumiy sahifa moduli
    │   ├── research/    # Tadqiqotlar sahifasi moduli
    │   ├── technology/  # Texnologiya sahifasi moduli
    │   ├── academics/   # Akademik ta'lim sahifasi moduli
    │   ├── events/      # Tadbirlar va taqvim moduli
    │   ├── team/        # Jamoa tuzilmasi moduli
    │   └── about/       # Biz haqimizda moduli
    ├── data/            # Backend ulangunga qadar "Namuna" sifatida belgilangan modulli ma'lumotlar
    └── types/           # Qat'iy TypeScript interfeyslari
```

## Lokal Ishga Tushirish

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

### Build va tekshiruv

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## GitHub'ga Yuklash Yo‘riqnomasi

```bash
cd nova-platform
git init
git add .
git commit -m "feat: initial NOVA Science & Olympiad Society frontend platform"
git branch -M main
git remote add origin https://github.com/<USERNAME>/<REPO_NAME>.git
git push -u origin main
```

GitHub'ga yuklangach, loyihani to‘g‘ridan-to‘g‘ri **Vercel** platformasiga ulab, hech qanday qo‘shimcha sozlamasiz deploy qilishingiz mumkin.
