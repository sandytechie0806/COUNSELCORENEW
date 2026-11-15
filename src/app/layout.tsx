import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-[#F8FAFD] antialiased selection:bg-blue-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}

