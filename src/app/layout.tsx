import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Classic Cinema",
  description: "A retro cinema experience for classic films",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=Noto+Sans+SC:wght@300;400;500;700&family=Noto+Serif+SC:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full film-grain vignette scanline-overlay">
        {children}
      </body>
    </html>
  );
}
