import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_SC, Prompt } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0f172a",
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const prompt = Prompt({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-prompt",
});

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sc",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Akachai Habantan | Operations, Sales, Data & Management Portfolio",
  description:
    "แฟ้มสะสมผลงานของ Akachai Habantan (Max) — ผู้เชี่ยวชาญสาย Hybrid ด้านการวิเคราะห์ข้อมูลยอดขาย การขาย B2B Modern Trade การบริหารปฏิบัติการ และการพัฒนาระบบ IT",
  openGraph: {
    title: "Akachai Habantan | Hybrid Professional Portfolio",
    description:
      "Operations, B2B Sales, Data Analysis & IT Systems — พร้อมร่วมงานและสร้างคุณค่าให้องค์กร",
    type: "website",
    locale: "th_TH",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${inter.variable} ${prompt.variable} ${notoSansSC.variable}`}
    >
      <body className="bg-executive-mesh overflow-x-clip text-slate-900 font-sans antialiased selection:bg-blue-100 selection:text-blue-950">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
