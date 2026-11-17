"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Building2, Briefcase, ArrowRight } from "lucide-react";

export default function SelectRolePage() {
  const [selectedRole, setSelectedRole] = useState<"corporate" | "professional" | null>(null);
  const [isCorporateOverlayOpen, setIsCorporateOverlayOpen] = useState(false);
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

  const handleCorporateCardClick = () => {
    // Tap toggles the overlay on mobile/touch screens
    setIsCorporateOverlayOpen((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFD] text-slate-900 flex flex-col justify-between selection:bg-[#0055F6] selection:text-white">
      {/* Top Header */}
      <header className="w-full px-4 sm:px-12 lg:px-16 py-3.5 sm:py-5 bg-white border-b border-slate-100 flex items-center justify-between">
        <Link href="/" className="flex items-center select-none">
          <span className="text-xl sm:text-2xl font-black tracking-tight text-black">
            Counsel<span className="text-[#0055F6]">Core</span>
          </span>
        </Link>
        <Link
          href="/"
          className="text-xs font-bold text-slate-500 hover:text-[#0055F6] flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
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
          <h1 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
            Select Your Role
          </h1>
          <p className="text-xs sm:text-base text-slate-600 font-medium leading-relaxed">
            Choose whether you are hiring verified legal/financial experts as an enterprise, or joining as an accredited professional.
          </p>
        </div>

        {/* 2 Role Cards */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-stretch">
          {/* Card 1: Corporate (Coming Soon with Hover / Keyboard Focus / Touch Overlay) */}
          <div
            ref={corporateCardRef}
            tabIndex={0}
            role="button"
            aria-label="Corporate portal coming soon"
            onClick={handleCorporateCardClick}
            className="group relative rounded-2xl p-6 sm:p-8 transition-all duration-250 flex flex-col justify-between cursor-pointer select-none overflow-hidden bg-white border border-slate-200/90 shadow-2xs hover:border-slate-300 hover:shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0055F6]/30"
          >
            {/* Card Content */}
            <div className="space-y-4">
              {/* Building Image Container */}
              <div className="relative w-full h-36 sm:h-40 rounded-xl overflow-hidden bg-slate-100 border border-slate-100">
                <Image
                  src="/images/corporate-building.jpg"
                  alt="Corporate Enterprise Office Building"
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-300 motion-reduce:transform-none"
                />
                <div className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-xs p-2 rounded-xl border border-white/60 shadow-xs">
                  <Building2 className="w-5 h-5 text-[#0055F6]" strokeWidth={1.8} />
                </div>
                <div className="absolute top-2.5 right-2.5 bg-slate-900/80 backdrop-blur-xs px-2.5 py-1 rounded-full text-[10px] font-bold text-white tracking-wider uppercase">
                  Enterprise
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                    Corporate
                  </h2>
                  <span className="text-[11px] font-bold text-[#0055F6] bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    Coming Soon
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  For companies looking for legal and business professionals.
                </p>
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-slate-100">
              <button
                type="button"
                className="w-full py-3.5 px-6 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2 border-2 border-slate-200 text-slate-800 hover:border-[#0055F6] hover:text-[#0055F6] hover:bg-blue-50/30"
              >
                <span>Select Corporate</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Smooth Overlay on Hover, Focus-Visible, or Tap */}
            <div
              className={`absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center bg-slate-950/60 backdrop-blur-sm rounded-2xl transition-all duration-250 ease-out motion-reduce:transition-none ${
                isCorporateOverlayOpen
                  ? "opacity-100 pointer-events-auto scale-100"
                  : "opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-focus-visible:opacity-100 group-focus-visible:pointer-events-auto scale-95 group-hover:scale-100 group-focus-visible:scale-100 motion-reduce:transform-none"
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center mb-3 text-white shadow-inner">
                <Building2 className="w-6 h-6 text-white" strokeWidth={2} />
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight drop-shadow-sm">
                Coming Soon
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 font-medium mt-1">
                Portal Under Development
              </p>
            </div>
          </div>

          {/* Card 2: Professional (Clean image banner with NO blur/overlay effect) */}
          <div
            onClick={() => setSelectedRole("professional")}
            className={`group relative rounded-2xl p-6 sm:p-8 transition-all duration-250 flex flex-col justify-between cursor-pointer select-none overflow-hidden ${
              selectedRole === "professional"
                ? "bg-white border-2 border-[#0055F6] shadow-md"
                : "bg-white border border-slate-200/90 shadow-2xs hover:border-slate-300 hover:shadow-md"
            }`}
          >
            {/* Card Content */}
            <div className="space-y-4">
              {/* Professional Team Image Container - Perfectly matches Corporate layout */}
              <div className="relative w-full h-36 sm:h-40 rounded-xl overflow-hidden bg-slate-100 border border-slate-100">
                <Image
                  src="/images/professional-team.png"
                  alt="Legal and Financial Professionals Team"
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-300 motion-reduce:transform-none"
                />
                <div className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-xs p-2 rounded-xl border border-white/60 shadow-xs">
                  <Briefcase className="w-5 h-5 text-[#0055F6]" strokeWidth={1.8} />
                </div>
                <div className="absolute top-2.5 right-2.5 bg-[#0055F6]/90 backdrop-blur-xs px-2.5 py-1 rounded-full text-[10px] font-bold text-white tracking-wider uppercase">
                  Practitioner
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                    Professional
                  </h2>
                  <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    Available
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  For legal and business professionals who want to build their profile and find opportunities.
                </p>
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-slate-100">
              <Link
                href="/onboarding/profile"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedRole("professional");
                }}
                className={`w-full py-3.5 px-6 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                  selectedRole === "professional"
                    ? "bg-[#0055F6] hover:bg-[#0047D4] active:scale-95 text-white shadow-md shadow-blue-500/25"
                    : "border-2 border-slate-200 text-slate-800 hover:border-[#0055F6] hover:text-[#0055F6] hover:bg-blue-50/30"
                }`}
              >
                <span>Select Professional</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-4 text-center text-xs text-slate-400 border-t border-slate-100 bg-white">
        © 2026 CounselCore Inc. All rights reserved.
      </footer>
    </div>
  );
}
