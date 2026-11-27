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
  AlertCircle,
  Loader2,
} from "@/components/ui/Icons";
import {
  isCorporateTermsAcceptedLocally,
  markCorporateTermsAcceptedLocally,
} from "@/lib/corporateValidation";
import WelcomeSuccessModal from "@/components/common/WelcomeSuccessModal";

export default function CorporateTermsPage() {
  const router = useRouter();
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreePrivacy, setAgreePrivacy] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isCheckingStatus, setIsCheckingStatus] = useState(true);

  useEffect(() => {
    if (isCorporateTermsAcceptedLocally("2026.1") && !showWelcome) {
      router.replace("/corporate/dashboard");
      return;
    }
    setIsCheckingStatus(false);
  }, [router, showWelcome]);

  const isFormValid = agreeTerms && agreePrivacy;

  const handleAcceptAndContinue = () => {
    if (!isFormValid || isSubmitting) return;
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      markCorporateTermsAcceptedLocally("2026.1");
      setShowWelcome(true);
    } catch {
      setIsSubmitting(false);
      setErrorMessage("Could not save acceptance. Please try again.");
    }
  };

  if (isCheckingStatus) {
    return (
      <div className="min-h-screen bg-[#F8FAFD] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-slate-500">
          <Loader2 className="w-8 h-8 animate-spin text-[#0055F6]" />
          <span className="text-sm font-semibold">Verifying corporate compliance status...</span>
        </div>
      </div>
    );
  }

  const sections = [
    {
      num: "1",
      title: "Corporate Identity & Statutory Compliance",
      icon: Building2,
      body: "All registered corporate entities confirm that their company information, registration details, tax identification numbers, and submitted business documents are genuine, accurate, and valid. The authorized representative confirms their authority to act on behalf of the organization.",
    },
    {
      num: "2",
      title: "Milestone Payments & Non-Circumvention",
      icon: CreditCard,
      body: "Corporate clients agree to comply with CounselCore’s applicable Milestone Escrow Protocol, fulfil agreed payment obligations, and review completed milestones within the agreed timelines. Clients agree not to bypass the platform for engagements initiated through CounselCore, subject to applicable laws and professional regulations.",
    },
    {
      num: "3",
      title: "Confidentiality & Data Protection",
      icon: Lock,
      body: "Corporate clients agree to maintain strict confidentiality regarding professional consultations, legal opinions, financial records, contracts, and documents shared within workrooms. All confidential information must be handled responsibly and in accordance with applicable privacy laws and non-disclosure obligations.",
    },
    {
      num: "4",
      title: "Corporate Responsibilities & Ethical Engagement",
      icon: ShieldCheck,
      body: "Corporate clients must provide accurate project requirements, relevant documentation, timely feedback, and necessary approvals. Clients must maintain professional conduct and must not request unlawful, fraudulent, misleading, or unethical services from registered professionals.",
    },
    {
      num: "5",
      title: "Platform Facilitation & Professional Independence",
      icon: FileText,
      body: "CounselCore operates as a technology infrastructure platform connecting corporate enterprises with independent professionals. CounselCore does not operate as a law firm or accounting partnership and does not guarantee specific legal, financial, or regulatory outcomes. Professionals retain their independent professional judgment.",
    },
    {
      num: "6",
      title: "Governing Law & Dispute Resolution",
      icon: Scale,
      body: "This Agreement and engagements initiated through CounselCore shall be governed by the laws of India. Parties shall first attempt to resolve disputes amicably. Unresolved disputes covered by a valid arbitration agreement shall be referred to arbitration in accordance with the Arbitration and Conciliation Act, 1996, and applicable laws.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFD] text-slate-900 flex flex-col justify-between selection:bg-[#0055F6] selection:text-white">
      {/* Top Header */}
      <header className="w-full px-4 sm:px-8 lg:px-12 py-4 bg-white border-b border-slate-100 flex items-center justify-between sticky top-0 z-20">
        <Link href="/" className="flex items-center select-none">
          <Logo size="sm" />
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="text-xs font-semibold text-slate-500 hidden sm:inline">
            Step 2 of 2: Corporate Compliance
          </span>
          <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5 sm:border-l sm:border-slate-200 sm:pl-3">
            <Lock className="w-3.5 h-3.5 text-slate-400" />
            Terms Agreement
          </span>
        </div>
      </header>

      {/* Main Container */}
      <main className="w-full px-4 sm:px-8 lg:px-12 py-6 sm:py-8 flex-1 flex flex-col justify-start animate-in fade-in">
        {/* Title Row */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
          <div className="flex items-center gap-3.5">
            <Scale className="w-8 h-8 text-[#0055F6] shrink-0" strokeWidth={1.8} />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                  Terms &amp; Conditions
                </h1>
                <span className="text-xs font-semibold text-slate-400 hidden sm:inline">
                  • Version 2026.1
                </span>
              </div>
              <p className="text-sm text-slate-600 font-medium mt-1">
                CounselCore Corporate Platform Agreement • Complete corporate compliance verification to unlock the Corporate Dashboard.
              </p>
            </div>
          </div>
          <Link
            href="/corporate/onboarding"
            className="text-xs font-bold text-slate-500 hover:text-[#0055F6] flex items-center gap-1.5 transition-colors self-start sm:self-center"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Company Profile</span>
          </Link>
        </div>

        {/* 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Agreement Sections */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xs space-y-6">
            {sections.map((sec) => {
              const Icon = sec.icon;
              return (
                <div
                  key={sec.num}
                  className="pb-5 border-b border-slate-100 last:border-b-0 last:pb-0 space-y-2"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#0055F6] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                      {sec.num}. {sec.title}
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-10">
                    {sec.body}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right: Mandatory Consent Panel */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-100 shadow-xs space-y-5 lg:sticky lg:top-24">
            <div className="border-b border-slate-100 pb-3">
              <p className="text-[11px] font-black uppercase tracking-wider text-[#0055F6]">
                Mandatory Consent Required
              </p>
              <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">
                Corporate Authorization
              </h3>
            </div>

            {errorMessage && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-600 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="space-y-4">
              {/* Checkbox 1 */}
              <label className="flex items-start gap-3 p-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 hover:bg-white hover:border-[#0055F6]/50 cursor-pointer transition-all select-none">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#0055F6] shrink-0"
                />
                <div className="space-y-1">
                  <p className="text-xs sm:text-sm font-bold text-slate-900">
                    I have read and agree to the Terms &amp; Conditions{" "}
                    <span className="text-rose-500">*</span>
                  </p>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    I confirm that the submitted corporate information is accurate, that I am authorized to represent the organization, and that I accept CounselCore’s applicable corporate platform obligations.
                  </p>
                </div>
              </label>

              {/* Checkbox 2 */}
              <label className="flex items-start gap-3 p-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 hover:bg-white hover:border-[#0055F6]/50 cursor-pointer transition-all select-none">
                <input
                  type="checkbox"
                  checked={agreePrivacy}
                  onChange={(e) => setAgreePrivacy(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#0055F6] shrink-0"
                />
                <div className="space-y-1">
                  <p className="text-xs sm:text-sm font-bold text-slate-900">
                    I have read and acknowledge the Privacy Policy{" "}
                    <span className="text-rose-500">*</span>
                  </p>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    I acknowledge CounselCore’s Privacy Policy, including its provisions regarding corporate data processing, business verification, and confidentiality.
                  </p>
                </div>
              </label>
            </div>

            <button
              type="button"
              onClick={handleAcceptAndContinue}
              disabled={!isFormValid || isSubmitting}
              className={`w-full py-3.5 px-6 rounded-full font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
                isFormValid
                  ? "bg-[#0055F6] hover:bg-[#0047D4] text-white shadow-md shadow-blue-500/25 cursor-pointer active:scale-95"
                  : "bg-slate-100 text-slate-400 cursor-not-allowed"
              }`}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Unlocking Dashboard...</span>
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  <span>Accept &amp; Enter Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </main>

      <WelcomeSuccessModal
        isOpen={showWelcome}
        portalType="corporate"
        onComplete={() => router.push("/corporate/dashboard")}
      />
    </div>
  );
}
