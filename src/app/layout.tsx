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
    default: "NOVA — Science & Olympiad Society",
    template: "%s | NOVA Science & Olympiad Society",
  },
  description:
    "NOVA Science & Olympiad Society — an ambitious student-first platform for Mathematics, Physics, English, Programming, scientific research, and academic olympiads.",
  keywords: [
    "NOVA",
    "Science & Olympiad Society",
    "Academic Olympiads",
    "Mathematics",
    "Physics",
    "English",
    "Programming",
    "Student Research",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "NOVA Science & Olympiad Society",
    title: "NOVA — Science & Olympiad Society",
    description:
      "LEARN. INVESTIGATE. COMPETE. CREATE. Student-first platform for academic olympiads, scientific research, and innovation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "NOVA — Science & Olympiad Society",
    description:
      "Explore Beyond Limits. Mathematics, Physics, English, Programming & Academic Olympiads.",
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
      lang="en"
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
