import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import { AiButton } from "@/components/ai/ai-button";
import { AiChat } from "@/components/ai/ai-chat";
import { CookieBar } from "@/components/common/CookieBar";

export const metadata: Metadata = {
  title: "Pizza - Доставка піци",
  description: "Найсмачніші піци з доставкою додому",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-gray-900 text-white">
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1">
            {children}
          </main>
        </div>
        
        {/* AI Assistant */}
        <AiButton />
        <AiChat />
        
        {/* Cookie Consent */}
        <CookieBar />
      </body>
    </html>
  );
}
