import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KlinKlin Laundry — Jasa Cuci Kiloan, Satuan & Antar-Jemput Gratis",
  description: "Layanan laundry profesional terpercaya: 1 Mesin 1 Pelanggan, wangi tahan 14 hari, setrika uap rapi, dan fasilitas jemput antar langsung ke rumah Anda.",
  keywords: ["laundry kiloan", "laundry express", "cuci sepatu", "cuci bed cover", "antar jemput laundry", "laundry terdekat"],
  authors: [{ name: "KlinKlin Laundry & Care" }],
  openGraph: {
    title: "KlinKlin Laundry & Care — Bersih Higienis, Rapi Sempurna",
    description: "Nikmati kemudahan laundry antar jemput dengan garansi wangi tahan lama dan 1 mesin 1 pelanggan.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}>
      <body className="min-h-screen bg-white text-slate-900 antialiased font-sans selection:bg-sky-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
