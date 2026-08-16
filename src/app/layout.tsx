import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "إطار - ورشة الألمنيوم والمونتال",
  description: "نصنع الجودة ونركبها صح. ورشة متخصصة في شبابيك وأبواب الألمنيوم والمونتال والزجاج والإكسسوارات.",
  keywords: ["شبابيك المونتال", "أبواب المونتال", "الألوميتال", "صيانة الشبابيك", "زجاج سيكوريت", "سلك بليسي"],
  openGraph: {
    title: "إطار - ورشة الألمنيوم والمونتال",
    description: "نصنع الجودة ونركبها صح",
    type: "website",
    locale: "ar_EG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased">{children}</body>
    </html>
  );
}
