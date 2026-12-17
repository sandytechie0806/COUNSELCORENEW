"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getSession, isProfileComplete } from "@/lib/mockStore";
import {
  OnboardingProfileSkeleton,
  OnboardingTermsSkeleton,
} from "@/components/ui/skeleton";

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const session = getSession();
    if (!session || !session.user?.email) {
      router.replace("/select-role");
      return;
    }

    if (session.user.role === "Corporate") {
      router.replace("/corporate/dashboard");
      return;
    }

    if (pathname?.startsWith("/onboarding/terms") && !isProfileComplete()) {
      router.replace("/onboarding/profile");
      return;
    }

    setIsChecking(false);
  }, [pathname, router]);

  if (isChecking) {
    if (pathname?.startsWith("/onboarding/terms")) return <OnboardingTermsSkeleton />;
    return <OnboardingProfileSkeleton />;
  }

  return <>{children}</>;
}
