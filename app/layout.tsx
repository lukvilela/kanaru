import type { Metadata } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { ProgressProvider } from "@/lib/store";
import { Header } from "@/components/Header";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const notoJp = Noto_Sans_JP({
  variable: "--font-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Kanaru — Aprenda japonês do zero",
  description: "Plataforma completa pra aprender japonês sozinho. Hiragana, katakana, vocabulário e kanji com SRS inteligente.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${notoJp.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ProgressProvider>
          <Header />
          <main className="flex flex-1 flex-col">{children}</main>
        </ProgressProvider>
      </body>
    </html>
  );
}
