"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import ProfessionalSidebar from "@/components/professional/Sidebar";
import ProfessionalHeader from "@/components/professional/Header";
import { isTermsAcceptedLocally, markTermsAcceptedLocally } from "@/lib/storage";
import { getSession } from "@/lib/mockStore";
import { Loader2 } from "@/components/ui/Icons";

export default function ProfessionalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCompliant, setIsCompliant] = useState(false);
  const [isCheckingCompliance, setIsCheckingCompliance] = useState(true);

  // Initialize responsive sidebar: open on desktop (>=1024), closed on mobile (<1024)
  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsSidebarOpen(window.innerWidth >= 1024);
    }
  }, []);

  // Verify session and terms compliance before allowing access to Dashboard
  useEffect(() => {
    async function verifyCompliance() {
      // 0. Verify authenticated session
      const session = getSession();
      if (!session) {
        router.replace("/select-role");
        return;
      }

      // 1. Fast local verification
      if (isTermsAcceptedLocally("2026.1")) {
        setIsCompliant(true);
        setIsCheckingCompliance(false);
        return;
      }

      // 2. Authoritative backend database verification
      try {
        const res = await fetch("/api/terms/status");
        const data = await res.json();
        if (data.success && data.accepted) {
          markTermsAcceptedLocally("2026.1");
          setIsCompliant(true);
        } else {
          router.replace("/onboarding/terms");
          return;
        }
      } catch (e) {
        if (!isTermsAcceptedLocally("2026.1")) {
          router.replace("/onboarding/terms");
          return;
        }
      } finally {
        setIsCheckingCompliance(false);
      }
    }

    verifyCompliance();
  }, [router]);

  if (isCheckingCompliance) {
    return (
      <div className="h-[100dvh] min-h-[100dvh] w-full overflow-hidden overscroll-none bg-[#F8FAFD] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-slate-500">
          <Loader2 className="w-8 h-8 animate-spin text-[#0055F6]" />
          <span className="text-sm font-semibold">Verifying account compliance...</span>
        </div>
      </div>
    );
  }

  if (!isCompliant) {
    return null;
  }

  return (
    <div className="h-[100dvh] min-h-[100dvh] w-full overflow-hidden overscroll-none bg-[#F8FAFD] flex antialiased relative">
      {/* Collapsible Sidebar */}
      <ProfessionalSidebar
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Main Content Area: dynamically expands when sidebar is closed */}
      <div className="flex-1 h-full overflow-y-auto overflow-x-hidden overscroll-none flex flex-col min-w-0 transition-all duration-300">
        <ProfessionalHeader
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />
        <main className="p-3.5 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto pb-20">{children}</main>
      </div>
    </div>
  );
}
