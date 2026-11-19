"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Building2, Briefcase, ArrowRight, BellRing, CheckCircle2 } from "lucide-react";
import { useToast } from "@/components/ui/Toast";
import { Logo } from "@/components/ui/Logo";
import { addToCorporateWaitlist } from "@/lib/mockStore";

export default function SelectRolePage() {
  const { showToast } = useToast();
  const [isCorporateOverlayOpen, setIsCorporateOverlayOpen] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notified, setNotified] = useState(false);
  const corporateCardRef = useRef<HTMLDivElement>(null);

  // Close touch/tap overlay when tapping outside on mobile
  useEffect(() => {
    function handlePointerDownOutside(e: MouseEvent | TouchEvent) {
      if (
        corporateCardRef.current &&
        !corporateCardRef.current.contains(e.target as Node)
      ) {
        setIsCorporateOverlayOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDownOutside);
    document.addEventListener("touchstart", handlePointerDownOutside);
    return () => {
      document.removeEventListener("mousedown", handlePointerDownOutside);
      document.removeEventListener("touchstart", handlePointerDownOutside);
    };
  }, []);

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifyEmail || !notifyEmail.includes("@")) {
      showToast("Please enter a valid business email address", "error");
      return;
    }
    addToCorporateWaitlist(notifyEmail);
    setNotified(true);
    showToast("You're on the list! We will notify you on launch.");
    setTimeout(() => {
      setNotifyEmail("");
      setNotified(false);
      setIsCorporateOverlayOpen(false);
    }, 2500);
  };

  return (
    <div className="min-h-dvh bg-[#F8FAFD] text-slate-900 flex flex-col justify-between selection:bg-[#0055F6] selection:text-white">
      {/* Top Header */}
      <header className="w-full px-4 sm:px-12 lg:px-16 py-3.5 sm:py-5 bg-white border-b border-slate-100 flex items-center justify-between">
        <Link href="/" className="flex items-center select-none">
          <Logo size="sm" />
        </Link>
        <Link
          href="/"
          className="text-xs sm:text-sm font-bold text-slate-500 hover:text-[#0055F6] flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </header>

      {/* Main Selection Body */}
      <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex-1 flex flex-col justify-center items-center">
        {/* Title & Subtitle */}
        <div className="text-center max-w-xl mb-8 sm:mb-10 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0055F6]">
            Account Setup
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Select Your Role
          </h1>
          <p className="text-xs sm:text-base text-slate-600 font-medium leading-relaxed">
            Choose whether you are hiring verified legal and financial experts as an enterprise, or joining as an accredited professional.
          </p>
        </div>

        {/* 2 Role Cards */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-stretch">
          {/* Card 1: Corporate (Coming Soon with interactive Notify Me form restricted to image area) */}
          <div
            ref={corporateCardRef}
            onClick={() => setIsCorporateOverlayOpen(true)}
            className="group relative rounded-2xl p-6 sm:p-8 transition-all duration-200 flex flex-col justify-between cursor-pointer select-none bg-white border border-slate-200/90 shadow-sm hover:border-slate-300 hover:shadow-md"
          >
            {/* Card Content */}
            <div className="space-y-4">
              {/* Building Image Container with localized overlay */}
              <div className="relative w-full h-44 sm:h-48 rounded-xl overflow-hidden bg-slate-100 border border-slate-100">
                <Image
                  src="/images/corporate-building.jpg"
                  alt="Corporate Enterprise Office Building"
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-xs p-2 rounded-xl border border-white/60 shadow-xs z-10">
                  <Building2 className="w-5 h-5 text-[#0055F6]" strokeWidth={1.8} />
                </div>
                <div className="absolute top-2.5 right-2.5 bg-slate-900/80 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-bold text-white tracking-wider uppercase z-10">
                  Enterprise
                </div>

                {/* Overlay ONLY over the image area */}
                <div
                  className={`absolute inset-0 z-20 flex flex-col items-center justify-center p-4 text-center bg-slate-950/90 backdrop-blur-xs rounded-xl transition-all duration-200 ${
                    isCorporateOverlayOpen
                      ? "opacity-100 pointer-events-auto"
                      : "opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                  }`}
                >
                  <p className="text-sm font-extrabold text-white tracking-tight">Coming Soon</p>
                  <p className="text-[11px] text-blue-200 font-semibold mt-0.5">Portal Under Development</p>
                  <p className="text-[11px] text-slate-300 font-normal mt-0.5 mb-2.5">Launch scheduled for Q1 2027</p>

                  {notified ? (
                    <div className="flex items-center gap-1.5 bg-emerald-500/20 border border-emerald-400 text-emerald-300 px-3 py-1.5 rounded-full text-xs font-bold animate-in fade-in">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>You&apos;re on the list!</span>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleNotifySubmit}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full max-w-[240px] flex flex-col gap-1.5"
                    >
                      <input
                        type="email"
                        value={notifyEmail}
                        onChange={(e) => setNotifyEmail(e.target.value)}
                        placeholder="name@company.com"
                        required
                        className="w-full px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white placeholder-slate-400 text-xs focus:outline-none focus:ring-2 focus:ring-[#0055F6] text-center"
                      />
                      <button
                        type="submit"
                        className="w-full py-1.5 px-3 rounded-full bg-[#0055F6] hover:bg-[#0047D4] active:scale-95 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
                      >
                        <BellRing className="w-3 h-3" />
                        <span>Notify Me on Launch</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                    Corporate
                  </h2>
                  <span className="text-xs font-bold text-[#0055F6] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full uppercase tracking-wider">
                    Coming Soon
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  For enterprises looking to engage vetted corporate lawyers, CAs, and compliance advisors on demand.
                </p>
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-slate-100">
              <div
                className="w-full py-3 px-6 rounded-full font-bold text-sm transition-all flex items-center justify-center gap-2 border-2 border-slate-200 text-slate-500 cursor-not-allowed bg-slate-50"
              >
                <span>Corporate Portal (Q1 2027)</span>
              </div>
            </div>
          </div>

          {/* Card 2: Professional (Always Filled Blue Button) */}
          <Link
            href="/auth?mode=signup"
            className="group relative rounded-2xl p-6 sm:p-8 transition-all duration-200 flex flex-col justify-between cursor-pointer select-none bg-white border border-slate-200/90 shadow-sm hover:border-[#0055F6] hover:shadow-lg hover:shadow-blue-500/10"
          >
            {/* Card Content */}
            <div className="space-y-4">
              {/* Professional Team Image Container */}
              <div className="relative w-full h-44 sm:h-48 rounded-xl overflow-hidden bg-slate-100 border border-slate-100">
                <Image
                  src="/images/professional-team.png"
                  alt="Legal and Financial Professionals Team"
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-xs p-2 rounded-xl border border-white/60 shadow-xs">
                  <Briefcase className="w-5 h-5 text-[#0055F6]" strokeWidth={1.8} />
                </div>
                <div className="absolute top-2.5 right-2.5 bg-[#0055F6] px-3 py-1 rounded-full text-xs font-bold text-white tracking-wider uppercase shadow-xs">
                  Practitioner
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                    Professional
                  </h2>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full uppercase tracking-wider">
                    Available Now
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  For verified legal and business professionals looking to build institutional credibility and find client engagements.
                </p>
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-slate-100">
              <div
                className="w-full py-3 px-6 rounded-full font-bold text-sm transition-all flex items-center justify-center gap-2 bg-[#0055F6] group-hover:bg-[#0047D4] active:scale-95 text-white shadow-md shadow-blue-500/25"
              >
                <span>Select Professional</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-4 px-6 text-center text-xs font-semibold text-slate-500 border-t border-slate-100 bg-white">
        © 2026 CounselCore Inc. All rights reserved.
      </footer>
    </div>
  );
}
