import type { Metadata } from "next";
import { Noto_Sans_TC } from "next/font/google";
import "./globals.css";

const notoSansTC = Noto_Sans_TC({
  variable: "--font-noto",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: "AI Agent 實戰：從零打造你的第一個產品｜wowscly",
  description:
    "從零打造你的第一個 AI Agent 產品。實戰演練，學完直接能用。by wowscly",
  openGraph: {
    title: "AI Agent 實戰：從零打造你的第一個產品｜wowscly",
    description: "從零打造你的第一個 AI Agent 產品。實戰演練，學完直接能用。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW" className={`${notoSansTC.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
