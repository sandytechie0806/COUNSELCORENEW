"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loadCorporateProfileLocally } from "@/lib/corporateValidation";
import {
  Bell,
  Search,
  ChevronDown,
  Building2,
  LogOut,
  Menu,
  CreditCard,
  BarChart3,
  ArrowLeftRight,
} from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";

interface CorporateHeaderProps {
  isSidebarOpen?: boolean;
  onToggleSidebar?: () => void;
}

export default function CorporateHeader({
  isSidebarOpen = true,
  onToggleSidebar,
}: CorporateHeaderProps) {
  const router = useRouter();
  const [showDropdown, setShowDropdown] = useState(false);
  const [quickQuery, setQuickQuery] = useState("");
  const [corpInfo, setCorpInfo] = useState({
    name: "Sarah Chen",
    company: "Acme Corp Legal",
    designation: "VP Legal Ops",
    photoUrl: "",
  });

  useEffect(() => {
    const sync = () => {
      const saved = loadCorporateProfileLocally();
      if (saved && (saved.authFullName || saved.companyName)) {
        setCorpInfo({
          name: saved.authFullName || "Sarah Chen",
          company: saved.companyName || "Acme Corp Legal",
          designation: saved.authDesignation || "Corporate Admin",
          photoUrl: saved.authPhotoUrl || "",
        });
      }
    };
    sync();
    window.addEventListener("counselcore_corporate_profile_updated", sync);
    return () =>
      window.removeEventListener("counselcore_corporate_profile_updated", sync);
  }, []);

  const initials = corpInfo.company
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickQuery.trim()) {
      router.push("/corporate/search");
      return;
    }
    router.push(`/corporate/search?q=${encodeURIComponent(quickQuery.trim())}`);
  };

  return (
    <header className="w-full flex items-center justify-between gap-3 py-2.5 sm:py-4 px-3 sm:px-6 lg:px-8 border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-20 shrink-0">
      {/* Left side: Toggle button + Logo */}
      <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            title={isSidebarOpen ? "Close Menu" : "Open Menu"}
            className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-[#0055F6] hover:bg-[#0047D4] active:scale-95 text-white flex items-center justify-center shadow-md shadow-blue-500/25 transition-all shrink-0 ${
              isSidebarOpen ? "lg:hidden flex" : "flex"
            }`}
          >
            <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        )}
        <Link href="/corporate/dashboard" className="flex items-center gap-2">
          <Logo size="sm" />
          <span className="text-xs text-slate-500 font-semibold hidden md:inline border-l border-slate-200 pl-2">
            Corporate Portal
          </span>
        </Link>
      </div>

      {/* Center: Quick Search Input (Desktop/Tablet) */}
      <form
        onSubmit={handleQuickSearch}
        className="hidden sm:flex flex-1 max-w-md mx-2 relative"
      >
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={quickQuery}
          onChange={(e) => setQuickQuery(e.target.value)}
          placeholder="Search experts, projects, or invoices..."
          className="w-full pl-10 pr-4 py-2 rounded-full bg-slate-50 border border-slate-200/80 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#0055F6] transition-all"
        />
      </form>

      {/* Right: Notifications & Corporate Profile Dropdown */}
      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
        <Link
          href="/corporate/search"
          title="Search Professionals"
          className="sm:hidden w-8 h-8 rounded-full bg-slate-50 border border-slate-200/80 flex items-center justify-center text-slate-600 hover:bg-slate-100"
        >
          <Search className="w-3.5 h-3.5" />
        </Link>

        <Link
          href="/corporate/projects"
          title="Project Alerts & Proposals"
          className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-50 border border-slate-200/80 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors shrink-0"
        >
          <Bell className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#0055F6] ring-2 ring-white" />
        </Link>

        <div className="h-5 sm:h-6 w-[1px] bg-slate-200 hidden sm:block" />

        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-1.5 sm:gap-2.5 p-1 sm:pr-3 rounded-full hover:bg-slate-50 transition-colors"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0055F6] flex items-center justify-center text-white font-bold text-xs sm:text-sm shadow-xs border border-slate-200 overflow-hidden shrink-0">
              {corpInfo.photoUrl ? (
                <img
                  src={corpInfo.photoUrl}
                  alt={corpInfo.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                initials || "AC"
              )}
            </div>
            <div className="text-left hidden md:block">
              <p className="text-sm font-bold text-slate-800 leading-tight">{corpInfo.name}</p>
              <p className="text-[11px] font-medium text-slate-500">{corpInfo.company}</p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 hidden sm:block" />
          </button>

          {showDropdown && (
            <div
              onMouseLeave={() => setShowDropdown(false)}
              className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2"
            >
              <div className="px-4 py-2 border-b border-slate-100">
                <p className="text-xs font-bold text-slate-900">{corpInfo.name}</p>
                <p className="text-[11px] text-slate-500">
                  {corpInfo.designation} • {corpInfo.company}
                </p>
              </div>
              <Link
                href="/corporate/profile"
                onClick={() => setShowDropdown(false)}
                className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-[#0055F6]"
              >
                <Building2 className="w-4 h-4" />
                Company Profile
              </Link>
              <Link
                href="/corporate/subscriptions"
                onClick={() => setShowDropdown(false)}
                className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-[#0055F6]"
              >
                <CreditCard className="w-4 h-4" />
                Subscriptions & Billing
              </Link>
              <Link
                href="/corporate/reports"
                onClick={() => setShowDropdown(false)}
                className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-[#0055F6]"
              >
                <BarChart3 className="w-4 h-4" />
                Enterprise Insights
              </Link>
              <Link
                href="/select-role"
                onClick={() => setShowDropdown(false)}
                className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-[#0055F6]"
              >
                <ArrowLeftRight className="w-4 h-4" />
                Switch Portal Role
              </Link>
              <div className="h-[1px] bg-slate-100 my-1" />
              <Link
                href="/"
                onClick={() => setShowDropdown(false)}
                className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
