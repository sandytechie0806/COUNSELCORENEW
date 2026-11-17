"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Building2, Briefcase, ArrowRight } from "lucide-react";

export default function SelectRolePage() {
  const [selectedRole, setSelectedRole] = useState<"corporate" | "professional" | null>(null);

  return (
    <div className="min-h-screen bg-[#F8FAFD] text-slate-900 flex flex-col justify-between selection:bg-[#0055F6] selection:text-white overflow-x-hidden">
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

        {/* 2 Simple Role Cards */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-stretch">
          {/* Card 1: Corporate */}
          <div
            onClick={() => setSelectedRole("corporate")}
            className={`rounded-2xl p-6 sm:p-8 transition-all flex flex-col justify-between cursor-pointer select-none ${
              selectedRole === "corporate"
                ? "bg-white border-2 border-[#0055F6] shadow-md"
                : "bg-white border border-slate-200/90 shadow-2xs hover:border-slate-300"
            }`}
          >
            <div className="space-y-4">
              <Building2 className="w-8 h-8 text-[#0055F6]" strokeWidth={1.8} />
              <div className="space-y-1.5">
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                  Corporate
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  For companies looking for legal and business professionals.
                </p>
              </div>
            </div>

            <div className="pt-8 mt-4 border-t border-slate-100">
              <Link
                href="/corporate"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedRole("corporate");
                }}
                className={`w-full py-3.5 px-6 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                  selectedRole === "corporate"
                    ? "bg-[#0055F6] hover:bg-[#0047D4] active:scale-95 text-white shadow-md shadow-blue-500/25"
                    : "border-2 border-slate-200 text-slate-800 hover:border-[#0055F6] hover:text-[#0055F6] hover:bg-blue-50/30"
                }`}
              >
                <span>Select Corporate</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Card 2: Professional */}
          <div
            onClick={() => setSelectedRole("professional")}
            className={`rounded-2xl p-7 sm:p-8 transition-all flex flex-col justify-between cursor-pointer select-none ${
              selectedRole === "professional"
                ? "bg-white border-2 border-[#0055F6] shadow-md"
                : "bg-white border border-slate-200/90 shadow-2xs hover:border-slate-300"
            }`}
          >
            <div className="space-y-4">
              <Briefcase className="w-8 h-8 text-[#0055F6]" strokeWidth={1.8} />
              <div className="space-y-1.5">
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                  Professional
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  For legal and business professionals who want to build their profile and find opportunities.
                </p>
              </div>
            </div>

            <div className="pt-8 mt-4 border-t border-slate-100">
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

        {/* Back Link */}
        <div className="mt-8">
          <Link
            href="/"
            className="text-xs font-bold text-slate-500 hover:text-[#0055F6] transition-colors flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Landing Page</span>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-4 text-center text-xs text-slate-400 border-t border-slate-100 bg-white">
        © 2026 CounselCore Inc. All rights reserved.
      </footer>
    </div>
  );
}
