"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loadCorporateProfileLocally } from "@/lib/corporateValidation";
import { clearSession } from "@/lib/mockStore";
import {
  Bell,
  Search,
  ChevronDown,
  Building2,
  LogOut,
  CreditCard,
  BarChart3,
} from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import ImageWithSkeleton from "@/components/ui/ImageWithSkeleton";
import { DropdownRowsSkeleton, Skeleton } from "@/components/ui/skeleton";
import { MODAL_LOAD_MS, getLatencyMs, isForcedSkeletonMode } from "@/lib/loading";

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
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifLoading, setNotifLoading] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: "notif-1",
      title: "New proposal on FEMA & M&A Advisory",
      time: "2 hours ago",
      href: "/corporate/projects",
      unread: true,
    },
    {
      id: "notif-2",
      title: "Interview scheduled with Priya Sharma",
      time: "5 hours ago",
      href: "/corporate/shortlisted",
      unread: true,
    },
    {
      id: "notif-3",
      title: "14 applicants for Senior Legal Counsel",
      time: "1 day ago",
      href: "/corporate/jobs",
      unread: true,
    },
    {
      id: "notif-4",
      title: "Q3 Compliance Audit Report ready",
      time: "2 days ago",
      href: "/corporate/reports",
      unread: false,
    },
  ]);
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
      if (!isForcedSkeletonMode()) {
        setIsHydrated(true);
      }
    };
    sync();
    window.addEventListener("counselcore_corporate_profile_updated", sync);
    return () =>
      window.removeEventListener("counselcore_corporate_profile_updated", sync);
  }, []);

  useEffect(() => {
    if (!showNotifications) {
      setNotifLoading(false);
      return;
    }
    const wait = getLatencyMs(MODAL_LOAD_MS);
    if (wait <= 0 && !isForcedSkeletonMode()) {
      setNotifLoading(false);
      return;
    }
    setNotifLoading(true);
    if (isForcedSkeletonMode()) return;
    const t = setTimeout(() => setNotifLoading(false), wait);
    return () => clearTimeout(t);
  }, [showNotifications]);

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
      <div className="flex items-center gap-4 sm:gap-5 shrink-0">
        {onToggleSidebar && (
          <>
          <button
            type="button"
            onClick={onToggleSidebar}
            title={isSidebarOpen ? "Close Menu" : "Open Menu"}
            aria-label={isSidebarOpen ? "Close Menu" : "Open Menu"}
            className="lg:hidden flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200/60 text-slate-900 cursor-pointer shrink-0"
          >
            <span className="text-xs font-extrabold tracking-wider uppercase">MENU</span>
            <svg
              className="w-5 h-5 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="18" x2="20" y2="18" />
            </svg>
          </button>
          <span
            aria-hidden="true"
            className="lg:hidden block h-5 w-px bg-slate-300/60 shrink-0"
          />
        </>
        )}
        <Link href="/corporate/dashboard" className="flex items-center min-w-0">
          <Logo size="sm" />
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

        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowNotifications((prev) => !prev);
              setShowDropdown(false);
            }}
            title="Notifications"
            className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-50 border border-slate-200/80 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors shrink-0"
          >
            <Bell className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
            {notifications.some((n) => n.unread) && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#0055F6] ring-2 ring-white" />
            )}
          </button>

          {showNotifications && (
            <div
              onMouseLeave={() => setShowNotifications(false)}
              className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2"
            >
              <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold text-slate-900">Notifications</span>
                  {notifications.filter((n) => n.unread).length > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-blue-50 text-[#0055F6] text-[10px] font-bold">
                      {notifications.filter((n) => n.unread).length} new
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
                  }
                  className="text-[11px] font-bold text-[#0055F6] hover:underline"
                >
                  Mark all read
                </button>
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-slate-50">
                {notifLoading ? (
                  <DropdownRowsSkeleton rows={4} />
                ) : (
                  notifications.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setNotifications((prev) =>
                          prev.map((n) => (n.id === item.id ? { ...n, unread: false } : n))
                        );
                        setShowNotifications(false);
                        router.push(item.href);
                      }}
                      className={`w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors flex items-start gap-2.5 ${
                        item.unread ? "bg-blue-50/30" : ""
                      }`}
                    >
                      <span
                        className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                          item.unread ? "bg-[#0055F6]" : "bg-slate-200"
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-slate-800 leading-snug">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">{item.time}</p>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <div className="h-5 sm:h-6 w-[1px] bg-slate-200 hidden sm:block" />

        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-1.5 sm:gap-2.5 p-1 sm:pr-3 rounded-full hover:bg-slate-50 transition-colors"
          >
            {!isHydrated ? (
              <>
                <Skeleton variant="circle" className="w-8 h-8 sm:w-10 sm:h-10 shrink-0" />
                <div className="hidden md:flex flex-col gap-1.5">
                  <Skeleton variant="text" className="h-3.5 w-24" />
                  <Skeleton variant="text" className="h-2.5 w-20" />
                </div>
              </>
            ) : (
              <>
                <ImageWithSkeleton
                  src={corpInfo.photoUrl}
                  alt={corpInfo.name}
                  fallbackText={initials || "AC"}
                  containerClassName="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0055F6] flex items-center justify-center text-white font-bold text-xs sm:text-sm shadow-xs border border-slate-200 overflow-hidden shrink-0"
                  className="w-full h-full object-cover"
                />
                <div className="text-left hidden md:block">
                  <p title={corpInfo.name} className="text-sm font-bold text-slate-800 leading-tight">
                    {corpInfo.name.length > 10 ? `${corpInfo.name.slice(0, 10)}...` : corpInfo.name}
                  </p>
                  <p title={corpInfo.company} className="text-[11px] font-medium text-slate-500">
                    {corpInfo.company.length > 10 ? `${corpInfo.company.slice(0, 10)}...` : corpInfo.company}
                  </p>
                </div>
              </>
            )}
            <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 hidden sm:block" />
          </button>

          {showDropdown && (
            <div
              onMouseLeave={() => setShowDropdown(false)}
              className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2"
            >
              <div className="px-4 py-2 border-b border-slate-100">
                <p title={corpInfo.name} className="text-xs font-bold text-slate-900">
                  {corpInfo.name.length > 7 ? `${corpInfo.name.slice(0, 7)}...` : corpInfo.name}
                </p>
                <p title={`${corpInfo.designation} • ${corpInfo.company}`} className="text-[11px] text-slate-500">
                  {corpInfo.designation.length > 7
                    ? `${corpInfo.designation.slice(0, 7)}...`
                    : corpInfo.designation}{" "}
                  •{" "}
                  {corpInfo.company.length > 7
                    ? `${corpInfo.company.slice(0, 7)}...`
                    : corpInfo.company}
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
              <div className="h-[1px] bg-slate-100 my-1" />
              <Link
                href="/"
                onClick={() => {
                  clearSession();
                  setShowDropdown(false);
                }}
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
