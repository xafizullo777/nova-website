import type { Metadata } from "next";
import { Inter, Cormorant_Garamond, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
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
    "LEARN. INVESTIGATE. COMPETE. CREATE. An ambitious community of students exploring science, mastering knowledge, and creating tomorrow’s innovations.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "NOVA Science & Olympiad Society",
    title: "NOVA — Science & Olympiad Society",
    description:
      "Explore Beyond Limits. Mathematics, Physics, English, Programming, Scientific Research, and Academic Olympiads.",
  },
  twitter: {
    card: "summary_large_image",
    title: "NOVA — Science & Olympiad Society",
    description: "LEARN. INVESTIGATE. COMPETE. CREATE.",
  },
};

const themeInitScript = `
  (function() {
    try {
      var stored = localStorage.getItem('nova-theme');
      if (stored !== 'light') {
        document.documentElement.classList.add('dark');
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
      className={`${inter.variable} ${cormorant.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col font-sans antialiased">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-nova-gold focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-nova-navy"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
