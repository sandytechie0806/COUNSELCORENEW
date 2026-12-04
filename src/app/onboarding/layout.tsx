"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getSession } from "@/lib/mockStore";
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
    if (!session) {
      router.replace("/select-role");
    } else {
      setIsChecking(false);
    }
  }, [router]);

  if (isChecking) {
    if (pathname?.startsWith("/onboarding/terms")) return <OnboardingTermsSkeleton />;
    return <OnboardingProfileSkeleton />;
  }

  return <>{children}</>;
}
