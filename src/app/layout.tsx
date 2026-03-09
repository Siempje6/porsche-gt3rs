import type { Metadata } from "next";
import { Bebas_Neue, Outfit } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Porsche 911 GT3 RS",
  description: "Born on the track. Built for the road.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className={`${bebasNeue.variable} ${outfit.variable}`}>
      <body
        style={{ fontFamily: "var(--font-outfit), sans-serif" }}
        className="bg-black text-white antialiased"
      >
        {children}
      </body>
    </html>
  );
}