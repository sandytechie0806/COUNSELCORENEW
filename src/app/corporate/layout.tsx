"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import CorporateSidebar from "@/components/corporate/Sidebar";
import CorporateHeader from "@/components/corporate/Header";
import { isCorporateTermsAcceptedLocally } from "@/lib/corporateValidation";
import { getSession } from "@/lib/mockStore";
import {
  CorporateDashboardSkeleton,
  CorporateSearchSkeleton,
  CorporateJobsSkeleton,
  CorporateShortlistedSkeleton,
  CorporateProjectsSkeleton,
  CorporateSubscriptionsSkeleton,
  CorporateReportsSkeleton,
  CorporateProfileSkeleton,
} from "@/components/ui/skeleton";

function renderCorporateRouteSkeleton(pathname: string | null) {
  if (!pathname) return <CorporateDashboardSkeleton />;
  if (pathname.startsWith("/corporate/search")) return <CorporateSearchSkeleton />;
  if (pathname.startsWith("/corporate/jobs")) return <CorporateJobsSkeleton />;
  if (pathname.startsWith("/corporate/shortlisted")) return <CorporateShortlistedSkeleton />;
  if (pathname.startsWith("/corporate/projects")) return <CorporateProjectsSkeleton />;
  if (pathname.startsWith("/corporate/subscriptions")) return <CorporateSubscriptionsSkeleton />;
  if (pathname.startsWith("/corporate/reports")) return <CorporateReportsSkeleton />;
  if (pathname.startsWith("/corporate/profile")) return <CorporateProfileSkeleton />;
  return <CorporateDashboardSkeleton />;
}

export default function CorporateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCheckingTerms, setIsCheckingTerms] = useState(true);
  const [isCompliant, setIsCompliant] = useState(false);

  const isOnboardingOrTerms =
    pathname?.startsWith("/corporate/onboarding") ||
    pathname?.startsWith("/corporate/terms");

  // Open on desktop (>=1024), closed on mobile (<1024) — matches ProfessionalLayout
  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsSidebarOpen(window.innerWidth >= 1024);
    }
  }, []);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      setIsCompliant(false);
      setIsCheckingTerms(false);
      router.replace("/select-role");
      return;
    }

    if ((session.user?.role || "").trim().toLowerCase() !== "corporate") {
      setIsCompliant(false);
      setIsCheckingTerms(false);
      router.replace("/professional/dashboard");
      return;
    }

    if (isOnboardingOrTerms) {
      setIsCheckingTerms(false);
      setIsCompliant(true);
      return;
    }

    if (isCorporateTermsAcceptedLocally("2026.1")) {
      setIsCompliant(true);
      setIsCheckingTerms(false);
    } else {
      setIsCompliant(false);
      setIsCheckingTerms(false);
      router.replace("/corporate/terms");
    }
  }, [isOnboardingOrTerms, pathname, router]);

  // Full-screen onboarding or terms route without dashboard sidebar/header
  if (isOnboardingOrTerms) {
    return <>{children}</>;
  }

  if (!isCheckingTerms && !isCompliant) {
    return null;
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
        <main className="flex-1 p-3.5 sm:p-5 lg:p-6 max-w-[1440px] w-full mx-auto pb-6 sm:pb-8">
          {isCheckingTerms ? renderCorporateRouteSkeleton(pathname) : children}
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
