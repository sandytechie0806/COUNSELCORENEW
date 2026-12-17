"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import CorporateSidebar from "@/components/corporate/Sidebar";
import CorporateHeader from "@/components/corporate/Header";
import {
  isCorporateTermsAcceptedLocally,
  loadCorporateProfileLocally,
  validateCorporateProfile,
} from "@/lib/corporateValidation";
import { getSession, isProfileComplete, isTermsAccepted } from "@/lib/mockStore";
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

  // Sync responsive sidebar with (min-width: 1024px) breakpoint
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleViewportChange = (e: MediaQueryListEvent | MediaQueryList) => {
      setIsSidebarOpen(e.matches);
    };
    handleViewportChange(mediaQuery);
    mediaQuery.addEventListener("change", handleViewportChange);
    return () => mediaQuery.removeEventListener("change", handleViewportChange);
  }, []);

  // Close mobile drawer after route navigation
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  }, [pathname]);

  // Close mobile drawer on Escape key
  useEffect(() => {
    if (typeof window === "undefined" || !isSidebarOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && window.innerWidth < 1024) {
        setIsSidebarOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSidebarOpen]);

  useEffect(() => {
    const session = getSession();
    if (!session || !session.user?.email) {
      setIsCompliant(false);
      setIsCheckingTerms(false);
      router.replace("/select-role");
      return;
    }

    // Authoritative role guard: block non-Corporate users from Corporate routes
    if (session.user.role !== "Corporate") {
      setIsCompliant(false);
      setIsCheckingTerms(false);
      if (!isProfileComplete()) {
        router.replace("/onboarding/profile");
      } else if (!isTermsAccepted()) {
        router.replace("/onboarding/terms");
      } else {
        router.replace("/professional/dashboard");
      }
      return;
    }

    const corpProfile = loadCorporateProfileLocally();
    const corpValid = corpProfile
      ? validateCorporateProfile(corpProfile).isValid
      : false;

    if (pathname?.startsWith("/corporate/onboarding")) {
      setIsCheckingTerms(false);
      setIsCompliant(true);
      return;
    }

    if (!corpValid) {
      setIsCompliant(false);
      setIsCheckingTerms(false);
      router.replace("/corporate/onboarding");
      return;
    }

    if (pathname?.startsWith("/corporate/terms")) {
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
        onToggle={() => setIsSidebarOpen((prev) => !prev)}
      />

      {/* Main Content Area */}
      <div className="flex-1 h-full overflow-y-auto flex flex-col min-w-0">
        <CorporateHeader
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
        />
        <main className="flex-1 p-3.5 sm:p-5 lg:p-6 w-full pb-6 sm:pb-8">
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
