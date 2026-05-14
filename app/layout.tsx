import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Bebas_Neue } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LanguageProvider } from "@/contexts/LanguageContext";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arunthy Video & Photo Studio | Paris 75010",
  description:
    "Professional photography, videography, digital printing and personalised gifts in Paris. Located at 18 Rue Demarquay, near Gare du Nord.",
  keywords: [
    "photo studio paris",
    "videography paris",
    "impression photo paris",
    "mariage photo paris",
    "studio photo paris 10",
    "arunthy studio",
    "wedding photography paris",
    "digital printing paris",
  ],
  authors: [{ name: "Arunthy Video & Photo Studio" }],
  openGraph: {
    title: "Arunthy Video & Photo Studio | Paris 75010",
    description:
      "Professional photography, videography, digital printing and personalised gifts in Paris.",
    type: "website",
    url: "https://www.arunthy.com",
    siteName: "Arunthy Studio",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" className="scroll-smooth">
      <body
        className={`${cormorant.variable} ${dmSans.variable} ${bebasNeue.variable} antialiased`}
        style={{ fontFamily: "var(--font-dm-sans)", background: "var(--bg)", color: "var(--text)" }}
      >
        <ThemeProvider>
          <LanguageProvider>
            <CustomCursor />
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
