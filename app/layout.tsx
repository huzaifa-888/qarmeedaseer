import type { Metadata } from "next";
import { Almarai, Tajawal } from "next/font/google";
import "./globals.css";

const almarai = Almarai({
  subsets: ["arabic"],
  weight: ["400", "700", "800"],
  variable: "--font-almarai",
  display: "swap",
});

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-tajawal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "قرميد و مظلات | Qarmeedasir.com",
  description:
    "تركيب القرميد الإسباني والإيطالي والوطني، مظلات، سواتر، ديكورات، ساندويش بانل وهناجر في خميس مشيط. جودة عالية وأسعار تنافسية.",
  keywords: [
    "قرميد",
    "مظلات",
    "سواتر",
    "ساندويش بانل",
    "خميس مشيط",
    "ديكورات",
  ],
  openGraph: {
    title: "قرميد و مظلات | Qarmeedasir.com",
    description:
      "حلول متكاملة للقرميد، المظلات، السواتر والديكورات بجودة عالية وتنفيذ احترافي.",
    locale: "ar_SA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={`${almarai.variable} ${tajawal.variable}`}>
      <body className="bg-night font-body text-sand-pale antialiased">
        {children}
      </body>
    </html>
  );
}
