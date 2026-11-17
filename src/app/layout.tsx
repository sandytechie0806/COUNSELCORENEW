import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "CounselCore | Connecting Corporates with Legal & Business Experts",
  description: "CounselCore connects companies with top-tier legal, compliance, and business professionals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable}`}>
      <body className={`${inter.className} min-h-screen bg-[#F8FAFD] antialiased selection:bg-blue-500 selection:text-white`}>
        {children}
      </body>
    </html>
  );
}

