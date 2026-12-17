"use client";

import React, { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import ProfessionalSidebar from "@/components/professional/Sidebar";
import ProfessionalHeader from "@/components/professional/Header";
import { isTermsAcceptedLocally, markTermsAcceptedLocally } from "@/lib/storage";
import { getSession, isProfileComplete } from "@/lib/mockStore";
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

  // Verify session and terms compliance before allowing access to Dashboard
  useEffect(() => {
    async function verifyCompliance() {
      // 0. Verify authenticated session and authoritative role
      const session = getSession();
      if (!session || !session.user?.email) {
        router.replace("/select-role");
        return;
      }

      if (session.user.role === "Corporate") {
        router.replace("/corporate/dashboard");
        return;
      }

      // 0b. Verify profile onboarding is completed before dashboard access
      if (!isProfileComplete()) {
        router.replace("/onboarding/profile");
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
        const emailParam = session.user?.email
          ? `?email=${encodeURIComponent(session.user.email)}`
          : "";
        const res = await fetch(`/api/terms/status${emailParam}`);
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
        onToggle={() => setIsSidebarOpen((prev) => !prev)}
      />

      {/* Main Content Area: dynamically expands when sidebar is closed */}
      <div className="flex-1 h-full overflow-y-auto overflow-x-hidden overscroll-none flex flex-col min-w-0">
        <ProfessionalHeader
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />
        <main className="p-3.5 sm:p-5 lg:p-6 w-full pb-6 sm:pb-8">
          {isCheckingCompliance ? renderProfessionalRouteSkeleton(pathname) : children}
        </main>
      </div>
    </div>
  );
}
