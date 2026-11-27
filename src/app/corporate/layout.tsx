"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import CorporateSidebar from "@/components/corporate/Sidebar";
import CorporateHeader from "@/components/corporate/Header";

export default function CorporateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Open on desktop (>=1024), closed on mobile (<1024) — matches ProfessionalLayout
  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsSidebarOpen(window.innerWidth >= 1024);
    }
  }, []);

  // Full-screen onboarding route without dashboard sidebar/header
  if (pathname?.startsWith("/corporate/onboarding")) {
    return <>{children}</>;
  }

  return (
    <div className="h-[100dvh] min-h-[100dvh] w-full overflow-hidden bg-[#F8FAFD] flex antialiased relative">
      {/* Collapsible Sidebar */}
      <CorporateSidebar
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Main Content Area */}
      <div className="flex-1 h-full overflow-y-auto flex flex-col min-w-0 transition-all duration-300">
        <CorporateHeader
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />
        <main className="flex-1 p-3.5 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto pb-12">
          {children}
        </main>
        <footer className="w-full border-t border-slate-200/70 bg-white/70 px-4 sm:px-8 py-4 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2 shrink-0">
          <div className="font-semibold text-slate-600">
            © 2026 <span className="text-[#0055F6] font-bold">CounselCore</span> Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-4 font-medium">
            <Link href="/corporate/subscriptions" className="hover:text-[#0055F6]">
              Subscriptions
            </Link>
            <Link href="/corporate/reports" className="hover:text-[#0055F6]">
              Compliance &amp; Reports
            </Link>
            <Link href="/select-role" className="hover:text-[#0055F6]">
              Switch Role
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
