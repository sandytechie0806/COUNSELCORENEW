"use client";

import React, { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import ProfessionalSidebar from "@/components/professional/Sidebar";
import ProfessionalHeader from "@/components/professional/Header";
import { isTermsAcceptedLocally, markTermsAcceptedLocally } from "@/lib/storage";
import { getSession } from "@/lib/mockStore";
import {
  ProfessionalDashboardSkeleton,
  ProfessionalJobsSkeleton,
  ProfessionalJobDetailSkeleton,
  ProfessionalProjectsSkeleton,
  ProfessionalApplicationsSkeleton,
  ProfessionalBillingSkeleton,
  ProfessionalSupportSkeleton,
  ProfessionalVerificationSkeleton,
  ProfessionalProfileSkeleton,
} from "@/components/ui/skeleton";

function renderProfessionalRouteSkeleton(pathname: string | null) {
  if (!pathname) return <ProfessionalDashboardSkeleton />;
  if (pathname.startsWith("/professional/jobs/")) return <ProfessionalJobDetailSkeleton />;
  if (pathname.startsWith("/professional/jobs")) return <ProfessionalJobsSkeleton />;
  if (pathname.startsWith("/professional/projects")) return <ProfessionalProjectsSkeleton />;
  if (pathname.startsWith("/professional/applications")) return <ProfessionalApplicationsSkeleton />;
  if (pathname.startsWith("/professional/billing")) return <ProfessionalBillingSkeleton />;
  if (pathname.startsWith("/professional/support")) return <ProfessionalSupportSkeleton />;
  if (pathname.startsWith("/professional/verification")) return <ProfessionalVerificationSkeleton />;
  if (pathname.startsWith("/professional/profile")) return <ProfessionalProfileSkeleton />;
  return <ProfessionalDashboardSkeleton />;
}

export default function ProfessionalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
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
      // 0. Verify authenticated session & role isolation
      const session = getSession();
      if (!session) {
        router.replace("/select-role");
        return;
      }

      if ((session.user?.role || "").trim().toLowerCase() === "corporate") {
        router.replace("/corporate/dashboard");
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

  if (!isCheckingCompliance && !isCompliant) {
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
        <main className="p-3.5 sm:p-5 lg:p-6 max-w-[1440px] w-full mx-auto pb-6 sm:pb-8">
          {isCheckingCompliance ? renderProfessionalRouteSkeleton(pathname) : children}
        </main>
      </div>
    </div>
  );
}
