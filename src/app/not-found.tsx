"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Home, LayoutDashboard } from "@/components/ui/Icons";
import Logo from "@/components/ui/Logo";
import { getSession } from "@/lib/mockStore";

export default function NotFound() {
  const [dashboardHref, setDashboardHref] = useState("/select-role");
  const [dashboardLabel, setDashboardLabel] = useState("Select Role");

  useEffect(() => {
    const session = getSession();
    if (!session) {
      setDashboardHref("/select-role");
      setDashboardLabel("Select Role");
      return;
    }

    const isCorporate =
      (session.user?.role || "").trim().toLowerCase() === "corporate";
    setDashboardHref(
      isCorporate ? "/corporate/dashboard" : "/professional/dashboard"
    );
    setDashboardLabel("Go to Dashboard");
  }, []);
  return (
    <div className="min-h-dvh w-full max-w-full overflow-x-clip bg-[#F8FAFD] flex flex-col justify-between selection:bg-blue-500 selection:text-white">
      {/* Top Header */}
      <header className="w-full px-6 py-4 bg-white border-b border-slate-200/80 flex items-center justify-between">
        <Link href="/" className="inline-flex items-center">
          <Logo size="md" />
        </Link>
        <Link
          href="/"
          className="text-xs sm:text-sm font-bold text-slate-500 hover:text-[#0055F6] flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </header>

      {/* Main 404 Card */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-lg bg-white rounded-2xl sm:rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-sm text-center flex flex-col items-center">
          <div className="w-20 h-20 rounded-3xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0055F6] font-black text-2xl sm:text-3xl mb-6 shadow-2xs">
            404
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-slate-500 font-medium max-w-md mt-2 mb-8 leading-relaxed">
            The page you are looking for doesn&apos;t exist, has been relocated, or is currently unavailable.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
            <Link
              href="/"
              className="w-full sm:w-auto px-6 py-3 rounded-full border border-slate-200 hover:border-slate-300 text-slate-700 font-bold text-sm transition-all flex items-center justify-center gap-2 hover:bg-slate-50"
            >
              <Home className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <Link
              href={dashboardHref}
              className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#0055F6] hover:bg-[#0047D4] text-white font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-md shadow-blue-500/25 active:scale-95"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>{dashboardLabel}</span>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-4 px-6 text-center text-xs font-semibold text-slate-500 border-t border-slate-100 bg-white">
        © 2026 CounselCore Inc. All rights reserved.
      </footer>
    </div>
  );
}
