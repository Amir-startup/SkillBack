import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Skillback — Біреуін үйрет, басқасын үйрен",
  description:
    "Ақшасыз дағды алмасу платформасы. Бір сағат сабақ — бір кредит. Figma, Python, гитара, ағылшын тілі және тағы басқа.",
  keywords: ["skillback", "білім", "дағды", "алмасу", "ментор"],
  openGraph: {
    title: "Skillback",
    description: "Ақшасыз дағды алмасу",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="kk" className="scroll-smooth bg-[#0d0d1a]">
      <body className={`${inter.variable} font-sans antialiased bg-[#0d0d1a] text-[#f0f0ff] min-h-screen m-0`}>
        {children}
      </body>
    </html>
  );
}
