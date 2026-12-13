import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "2026跨領域媒材整合程式設計-成績查詢",
  description: "2026 跨領域媒材整合程式設計課程個人成績查詢與匿名課程意見回饋",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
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
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=LXGW+WenKai+TC:wght@400;700&family=Noto+Sans+TC:wght@400;500;600&family=Noto+Serif+TC:wght@500;600;700&family=Patrick+Hand&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#f6ddd6] selection:text-[#8c2010]">
        {children}
      </body>
    </html>
  );
}
