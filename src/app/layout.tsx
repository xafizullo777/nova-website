import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Onest,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { AuthProvider } from "@/lib/auth/AuthProvider";
import { Navbar } from "@/components/layout/Navbar";
import { BottomDock } from "@/components/layout/BottomDock";
import { Footer } from "@/components/layout/Footer";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const onest = Onest({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nova-website-roan.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "NOVA — Science & Olympiad Society | Maktab Fan Olimpiadalari",
    template: "%s | NOVA Science & Olympiad Society",
  },
  description:
    "NOVA Science & Olympiad Society — Matematika, Fizika, Ingliz tili va Dasturlash bo'yicha maktab fan olimpiadalari, onlayn testlar, video darslar va ilmiy loyihalar platformasi.",
  keywords: [
    "NOVA",
    "NOVA olimpiada",
    "NOVA Science & Olympiad Society",
    "maktab fan olimpiadalari",
    "onlayn testlar",
    "matematika olimpiada",
    "fizika olimpiada",
    "ingliz tili",
    "dasturlash",
    "Andijon",
    "Academic Olympiads",
    "Student Research",
  ],
  openGraph: {
    type: "website",
    locale: "uz_UZ",
    url: SITE_URL,
    siteName: "NOVA Science & Olympiad Society",
    title: "NOVA — Science & Olympiad Society | Maktab Fan Olimpiadalari",
    description:
      "O'RGAN. IZLAN. BELLASH. YARAT. Matematika, Fizika, Ingliz tili va Dasturlash bo'yicha maktab fan olimpiadalari, onlayn testlar va video darslar.",
  },
  twitter: {
    card: "summary_large_image",
    title: "NOVA — Science & Olympiad Society",
    description:
      "Matematika, Fizika, Ingliz tili, Dasturlash va maktab fan olimpiadalari platformasi.",
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('nova-theme');
    if (stored === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="uz"
      suppressHydrationWarning
      className={`${bricolage.variable} ${onest.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col font-sans">
        <ThemeProvider>
          <AuthProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-nova-blue focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
            >
              Skip to content
            </a>
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <BottomDock />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
