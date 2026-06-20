import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "BZconnect — Send SMS Messages Worldwide",
  description: "BZconnect is the most powerful free SMS messaging platform. Send SMS messages to any number worldwide with custom sender names and IDs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <div className="bg-grid"></div>
        <div className="bg-glow bg-glow--blue"></div>
        <div className="bg-glow bg-glow--purple"></div>
        
        {/* We won't put Navbar/Footer here globally because the Dashboard will have its own layout, but for simplicity of the prototype migration, let's render Navbar/Footer conditionally or just let the pages render them. Wait, it's better to let individual pages render Navbar/Footer, so I'll just render children here. */}
        {children}
      </body>
    </html>
  );
}
