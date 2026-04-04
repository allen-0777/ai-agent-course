import type { Metadata } from "next";
import { Noto_Sans_TC } from "next/font/google";
import "./globals.css";

const notoSansTC = Noto_Sans_TC({
  variable: "--font-noto",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ai-agent-course-1gootf1j6-chans-projects-c892a25a.vercel.app"),
  title: "AI Agent 實戰：從零打造你的第一個產品｜wowscly",
  description:
    "從零打造你的第一個 AI Agent 產品。不需要程式底子，用 n8n + Claude API 打造自動化工作流，學完直接交付。by wowscly",
  openGraph: {
    title: "AI Agent 實戰：從零打造你的第一個產品｜wowscly",
    description: "從零打造你的第一個 AI Agent 產品。不需要程式底子，學完直接交付。",
    type: "website",
    locale: "zh_TW",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Agent 實戰：從零打造你的第一個產品｜wowscly",
    description: "從零打造你的第一個 AI Agent 產品。不需要程式底子，學完直接交付。",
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
