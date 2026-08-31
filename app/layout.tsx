import type { Metadata } from "next";
import { WardrobeProvider } from "@/context/WardrobeContext";
import { Noto_Sans_TC } from "next/font/google";
import "./globals.css";

const notoSansTC = Noto_Sans_TC({
  variable: "--font-noto-tc",
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Ethereal Wardrobe",
  description: "A pale, minimalist wardrobe and outfit planner.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant">
      <body className={notoSansTC.variable}>
        <WardrobeProvider>
          {children}
        </WardrobeProvider>
      </body>
    </html>
  );
}
