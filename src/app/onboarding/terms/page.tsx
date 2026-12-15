"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import {
  ShieldCheck,
  Check,
  ArrowRight,
  ArrowLeft,
  FileText,
  Lock,
  Scale,
  CreditCard,
  Building2,
  CheckCircle2,
  AlertCircle,
} from "@/components/ui/Icons";
import { isTermsAcceptedLocally, markTermsAcceptedLocally } from "@/lib/storage";
import { getSession } from "@/lib/mockStore";
import WelcomeSuccessModal from "@/components/common/WelcomeSuccessModal";
import { useSimulatedLoading } from "@/hooks/useLoading";
import { ACTION_MS, delayMock } from "@/lib/loading";
import { OnboardingTermsSkeleton } from "@/components/ui/skeleton";
import ActionButton from "@/components/ui/ActionButton";

export default function TermsAndConditionsPage() {
  const router = useRouter();
  const [agreeTerms, setAgreeTerms] = useState<boolean>(false);
  const [agreePrivacy, setAgreePrivacy] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [showWelcome, setShowWelcome] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [isCheckingStatus, setIsCheckingStatus] = useState<boolean>(true);

  // Requirement 9: If user already accepted current terms, redirect straight to dashboard
  useEffect(() => {
    async function checkExistingAcceptance() {
      // 1. Fast local check
      if (isTermsAcceptedLocally("2026.1")) {
        router.replace("/professional/dashboard");
        return;
      }

      // 2. Server database check
      try {
        const session = getSession();
        const emailParam = session?.user?.email
          ? `?email=${encodeURIComponent(session.user.email)}`
          : "";
        const res = await fetch(`/api/terms/status${emailParam}`);
        const data = await res.json();
        if (data.success && data.accepted) {
          markTermsAcceptedLocally("2026.1");
          router.replace("/professional/dashboard");
          return;
        }
      } catch (err) {
        // Continue to show page if server check fails
      } finally {
        setIsCheckingStatus(false);
      }
    }

    checkExistingAcceptance();
  }, [router]);

  // Both checkboxes are mandatory
  const isFormValid = agreeTerms && agreePrivacy;

  const handleAcceptAndContinue = async () => {
    if (!isFormValid || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await delayMock(ACTION_MS);
      // Requirement 8: Save acceptance details and timestamp to backend database
      const session = getSession();
      const response = await fetch("/api/terms/accept", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          termsAccepted: true,
          privacyAccepted: true,
          version: "2026.1",
          email: session?.user?.email,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setErrorMessage(result.message || "Failed to record acceptance. Please try again.");
        setIsSubmitting(false);
        return;
      }

      // Record acceptance locally for fast subsequent visits
      markTermsAcceptedLocally("2026.1");

      // Show distinct Welcome animation before entering Professional Dashboard
      setShowWelcome(true);
    } catch (err: unknown) {
      setIsSubmitting(false);
      setErrorMessage("Network error occurred. Please try again.");
    }
  };

  const isPageLoading = useSimulatedLoading("onboarding-terms", {
    ready: !isCheckingStatus,
  });

  if (isCheckingStatus || isPageLoading) {
    return <OnboardingTermsSkeleton />;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFD] text-slate-900 flex flex-col justify-between selection:bg-[#0055F6] selection:text-white">
      {/* Top Header */}
      <header className="w-full px-4 sm:px-12 lg:px-16 py-4 sm:py-5 bg-white border-b border-slate-100 flex items-center justify-between">
        <Link href="/" className="flex items-center select-none">
          <Logo size="sm" />
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="text-xs font-semibold text-slate-500 hidden sm:inline">
            Step 2 of 2: Compliance Verification
          </span>
          <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5 sm:border-l sm:border-slate-200 sm:pl-3">
            <Lock className="w-3.5 h-3.5 text-slate-400" />
            Terms Agreement
          </span>
        </div>
      </header>

      {/* Main Full-Dimension Container */}
      <main className="w-full px-4 sm:px-6 lg:px-8 py-5 sm:py-6 flex-1 flex flex-col justify-start animate-in fade-in">
        {/* Header Title & Subtitle */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
          <div className="flex items-center gap-3.5">
            <Scale className="w-8 h-8 text-[#0055F6] shrink-0" strokeWidth={1.8} />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                  Terms & Conditions
                </h1>
                <span className="text-xs font-semibold text-slate-400 hidden sm:inline">
                  • Version 2026.1
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                CounselCore Platform Agreement • Complete compliance verification to unlock Professional Dashboard
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 bg-slate-50 px-3.5 py-2 rounded-lg border border-slate-200/80 shrink-0">
            <ShieldCheck className="w-4 h-4 text-[#0055F6]" />
            <span>Statutory Verification Protocol</span>
          </div>
        </div>

        {/* 6 Terms & Conditions Sections - 2 Column Full-Dimension Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Section 1 */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck className="w-4 h-4 text-[#0055F6] shrink-0" strokeWidth={2} />
                <h2 className="font-bold text-slate-900 text-sm">
                  1. Credentials & Statutory Compliance
                </h2>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                All registered professionals (Advocates, Lawyers, CAs, CSs, CMAs, and Legal Consultants) represent and warrant that their statutory qualifications, membership numbers, and State Bar Council / ICAI / ICSI / ICMAI enrollments are genuine, active, and verified.
              </p>
            </div>
          </div>

          {/* Section 2 */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <CreditCard className="w-4 h-4 text-[#0055F6] shrink-0" strokeWidth={2} />
                <h2 className="font-bold text-slate-900 text-sm">
                  2. Milestone Escrow & Non-Circumvention
                </h2>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Corporate retainers and advisory engagements are protected under CounselCore's Milestone Escrow Protocol. Professionals agree not to solicit corporate clients off-platform. Milestone payouts are settled directly upon corporate sign-off.
              </p>
            </div>
          </div>

          {/* Section 3 */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Lock className="w-4 h-4 text-[#0055F6] shrink-0" strokeWidth={2} />
                <h2 className="font-bold text-slate-900 text-sm">
                  3. Confidentiality & Attorney-Client Privilege
                </h2>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                You agree to maintain strict confidentiality regarding corporate contracts, financial statements, and merger discussions. Documents shared inside workrooms are subject to non-disclosure (NDA) and applicable legal/statutory privilege.
              </p>
            </div>
          </div>

          {/* Section 4 */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-4 h-4 text-[#0055F6] shrink-0" strokeWidth={2} />
                <h2 className="font-bold text-slate-900 text-sm">
                  4. Professional Standards & Timely Reviews
                </h2>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Professionals must exercise due care, professional competence, and adhere to agreed service delivery timelines (typically 24–48 hours for standard contract reviews). CounselCore safeguards platform quality to maintain corporate enterprise trust.
              </p>
            </div>
          </div>

          {/* Section 5 */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Building2 className="w-4 h-4 text-[#0055F6] shrink-0" strokeWidth={2} />
                <h2 className="font-bold text-slate-900 text-sm">
                  5. Platform Facilitation & Neutrality
                </h2>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                CounselCore operates as a technology infrastructure platform connecting verified independent practitioners with corporate enterprises. CounselCore does not solicit clients directly nor operate as a law firm or accounting partnership.
              </p>
            </div>
          </div>

          {/* Section 6 */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Scale className="w-4 h-4 text-[#0055F6] shrink-0" strokeWidth={2} />
                <h2 className="font-bold text-slate-900 text-sm">
                  6. Governing Law & Dispute Resolution
                </h2>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                This Agreement and any engagement originated through CounselCore are governed by the laws of India. Any unresolved dispute shall be referred to arbitration in accordance with the Arbitration and Conciliation Act, 1996.
              </p>
            </div>
          </div>
        </div>

        {/* Mandatory Agreement Checkboxes */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4 mb-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Mandatory Consent Required
            </span>
            <span className="text-xs font-semibold text-slate-500">
              Both checkboxes must be selected
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Checkbox 1: Terms & Conditions */}
            <label
              className={`flex items-start gap-3.5 p-4 rounded-2xl border transition-all select-none cursor-pointer group ${
                agreeTerms
                  ? "border-[#0055F6] bg-blue-50/40 ring-2 ring-[#0055F6]/10"
                  : "border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-white"
              }`}
            >
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="mt-1 w-4 h-4 rounded text-[#0055F6] focus:ring-[#0055F6] cursor-pointer"
              />
              <div className="text-xs leading-relaxed text-slate-700">
                <span className="font-bold text-slate-900 block group-hover:text-[#0055F6] transition-colors mb-0.5">
                  I have read and agree to the Terms & Conditions <span className="text-red-500">*</span>
                </span>
                I confirm that my submitted credentials are valid and agree to uphold CounselCore platform standards.
              </div>
            </label>

            {/* Checkbox 2: Privacy Policy */}
            <label
              className={`flex items-start gap-3.5 p-4 rounded-2xl border transition-all select-none cursor-pointer group ${
                agreePrivacy
                  ? "border-[#0055F6] bg-blue-50/40 ring-2 ring-[#0055F6]/10"
                  : "border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-white"
              }`}
            >
              <input
                type="checkbox"
                checked={agreePrivacy}
                onChange={(e) => setAgreePrivacy(e.target.checked)}
                className="mt-1 w-4 h-4 rounded text-[#0055F6] focus:ring-[#0055F6] cursor-pointer"
              />
              <div className="text-xs leading-relaxed text-slate-700">
                <span className="font-bold text-slate-900 block group-hover:text-[#0055F6] transition-colors mb-0.5">
                  I agree to the Privacy Policy <span className="text-red-500">*</span>
                </span>
                I consent to statutory verification of my credentials and accept platform confidentiality obligations.
              </div>
            </label>
          </div>

          {/* Error Message if any */}
          {errorMessage && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-2 text-xs text-red-600 font-semibold animate-in fade-in">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Bottom Action Footer */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => router.push("/onboarding/profile")}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl border border-slate-200 hover:border-slate-300 text-slate-700 font-bold text-xs transition-all flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Profile</span>
            </button>

            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center gap-3">
              {!isFormValid && (
                <span className="text-[11px] font-semibold text-slate-400">
                  Select both checkboxes to unlock dashboard
                </span>
              )}
              <ActionButton
                type="button"
                disabled={!isFormValid}
                pending={isSubmitting}
                pendingLabel="Verifying Acceptance..."
                onClick={handleAcceptAndContinue}
                className={`w-full sm:w-auto px-9 py-3.5 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg ${
                  isFormValid && !isSubmitting
                    ? "bg-[#0055F6] hover:bg-[#0047D4] active:scale-95 text-white shadow-blue-500/25 cursor-pointer"
                    : "bg-slate-200 text-slate-400 shadow-none cursor-not-allowed"
                }`}
              >
                <span>Accept & Enter Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </ActionButton>
            </div>
          </div>
        </div>
      </main>

      <WelcomeSuccessModal
        isOpen={showWelcome}
        portalType="professional"
        onComplete={() => router.push("/professional/dashboard")}
      />
    </div>
  );
}
