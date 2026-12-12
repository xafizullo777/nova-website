export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const SUBJECT_LINKS: NavItem[] = [
  {
    label: "Matematika",
    href: "/subjects/mathematics",
    description: "Algebra, geometriya, kombinatorika va sonlar nazariyasi",
  },
  {
    label: "Fizika",
    href: "/subjects/physics",
    description: "Mexanika, elektr, optika va eksperimental tahlil",
  },
  {
    label: "Ingliz tili",
    href: "/subjects/english",
    description: "Akademik yozuv, tahliliy o‘qish va xalqaro muloqot",
  },
  {
    label: "Dasturlash",
    href: "/subjects/programming",
    description: "Algoritmlar, ma'lumotlar tuzilmasi va dasturiy muhandislik",
  },
];

export const PRIMARY_NAV: NavItem[] = [
  { label: "Bosh sahifa", href: "/" },
  { label: "Olimpiadalar", href: "/olympiads" },
  { label: "Tadqiqotlar", href: "/research" },
  { label: "Texnologiya", href: "/technology" },
  { label: "Akademik ta'lim", href: "/academics" },
  { label: "Tadbirlar", href: "/events" },
  { label: "NOVA jamoasi", href: "/team" },
  { label: "Biz haqimizda", href: "/about" },
];
