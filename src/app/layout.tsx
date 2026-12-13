import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "課程成績查詢與互動留言板",
  description: "個人學期成績查詢、清華大學等級制換算與課程互動留言板系統",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=LXGW+WenKai+TC:wght@400;700&family=Noto+Sans+TC:wght@400;500;600;700&family=Patrick+Hand&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#fde2dc] selection:text-[#8c2010]">
        {children}
      </body>
    </html>
  );
}
