"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { loadCorporateProfileLocally } from "@/lib/corporateValidation";
import {
  LayoutDashboard,
  UserSearch,
  FileText,
  Bookmark,
  Briefcase,
  CreditCard,
  BarChart3,
  LogOut,
} from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import { SidebarCompanySkeleton } from "@/components/ui/skeleton";
import { isForcedSkeletonMode } from "@/lib/loading";

export const corporateMenuItems = [
  { name: "Dashboard", href: "/corporate/dashboard", icon: LayoutDashboard },
  { name: "Search Professionals", href: "/corporate/search", icon: UserSearch },
  { name: "Jobs", href: "/corporate/jobs", icon: FileText },
  { name: "Shortlisted", href: "/corporate/shortlisted", icon: Bookmark },
  { name: "Projects", href: "/corporate/projects", icon: Briefcase },
  { name: "Subscriptions", href: "/corporate/subscriptions", icon: CreditCard },
  { name: "Reports", href: "/corporate/reports", icon: BarChart3 },
];

interface CorporateSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function CorporateSidebar({ isOpen, onToggle }: CorporateSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [companyName, setCompanyName] = useState("Acme Corp Legal");
  const [companyType, setCompanyType] = useState("Enterprise Account");
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const sync = () => {
      const saved = loadCorporateProfileLocally();
      if (saved?.companyName) {
        setCompanyName(saved.companyName);
        setCompanyType(saved.companyType || "Enterprise Account");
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

  const initials = companyName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = () => {
    if (confirm("Are you sure you want to log out of the Corporate Portal?")) {
      router.push("/");
    }
  };

  return (
    <>
      {/* Mobile Drawer Backdrop */}
      {isOpen && (
        <div
          onClick={onToggle}
          className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs z-40 lg:hidden animate-in fade-in duration-200"
        />
      )}

      {/* Collapsible Blue Sidebar matching Professional Portal design system */}
      <aside
        className={`h-[100dvh] max-h-[100dvh] bg-gradient-to-b from-[#0055F6] via-[#004CDA] to-[#003EA8] text-white flex flex-col justify-between py-6 shadow-2xl rounded-r-[2.5rem] select-none overflow-hidden overscroll-contain 
          fixed inset-y-0 left-0 z-50 w-72 max-w-[80vw] px-4 transition-transform duration-200 ease-out
          lg:relative lg:z-40 lg:max-w-none lg:translate-x-0 lg:pointer-events-auto lg:transition-[width] lg:duration-150 lg:ease-out
          ${
            isOpen
              ? "translate-x-0 lg:w-64 lg:px-4"
              : "-translate-x-full pointer-events-none lg:w-20 lg:px-3"
          }`}
      >
        <div className="flex flex-col min-h-0">
          {/* Top Header Card Row with Logo (expanded) or Menu Icon (collapsed rail) */}
          <div
            className={`flex items-start px-2 pt-1 pb-4 mb-3 shrink-0 border-b border-white/10 ${
              isOpen ? "justify-between" : "justify-between lg:justify-center lg:px-0"
            }`}
          >
            <Link
              href="/corporate/dashboard"
              title="CounselCore Dashboard"
              className={`flex flex-col min-w-0 pr-2 ${isOpen ? "block" : "block lg:hidden"}`}
            >
              <Logo variant="white" size="sm" />
              <span className="text-[11px] text-blue-200 tracking-wider font-semibold block mt-1 pl-9 leading-none">
                Corporate Portal
              </span>
            </Link>

            {!isOpen && (
              <button
                type="button"
                onClick={onToggle}
                title="Open Menu"
                aria-label="Open Menu"
                className="hidden lg:flex w-9 h-9 text-white items-center justify-center pointer-events-auto shrink-0 cursor-pointer"
              >
                <svg
                  className="w-6 h-6"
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
            )}

            {/* Toggle Icon button to collapse menu */}
            <button
              type="button"
              onClick={onToggle}
              title="Close Menu"
              aria-label="Close Menu"
              className={`w-8 h-8 text-white items-center justify-center pointer-events-auto shrink-0 cursor-pointer ${
                isOpen ? "flex" : "flex lg:hidden"
              }`}
            >
              <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <path d="M16 12H8" />
                <path d="M12 8l-4 4 4 4" />
              </svg>
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-2 overflow-y-auto overscroll-y-contain pr-1 pt-2">
            {corporateMenuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname.startsWith(item.href);

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  title={item.name}
                  onClick={() => {
                    if (typeof window !== "undefined" && window.innerWidth < 1024) {
                      onToggle();
                    }
                  }}
                  className={`flex items-center gap-3.5 px-4 py-3 rounded-2xl text-[14.5px] font-medium transition-all duration-200 ${
                    !isOpen ? "lg:justify-center lg:px-0" : ""
                  } ${
                    isActive
                      ? `bg-white text-[#0055F6] font-bold shadow-md shadow-black/10 ${
                          isOpen ? "translate-x-1" : "translate-x-1 lg:translate-x-0"
                        }`
                      : "text-blue-100 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 shrink-0 ${
                      isActive ? "text-[#0055F6]" : "text-blue-200"
                    }`}
                  />
                  <span className={`truncate ${!isOpen ? "lg:hidden" : ""}`}>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Enterprise Card + Logout */}
        <div className="pt-4 border-t border-white/15 shrink-0 mt-2 space-y-2">
          {!isHydrated ? (
            <SidebarCompanySkeleton />
          ) : (
            <div
              title={companyName}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-2xl bg-white/10 border border-white/15 ${
                !isOpen ? "lg:justify-center lg:px-2" : ""
              }`}
            >
              <div className="w-8 h-8 rounded-full bg-white text-[#0055F6] font-black text-xs flex items-center justify-center shrink-0">
                {initials || "AC"}
              </div>
              <div className={`min-w-0 leading-tight ${!isOpen ? "lg:hidden" : ""}`}>
                <p className="text-xs font-bold text-white truncate">{companyName}</p>
                <p className="text-[10px] text-blue-200 truncate">{companyType}</p>
              </div>
            </div>
          )}

          <button
            onClick={handleLogout}
            title="Logout"
            className={`w-full flex items-center gap-3.5 px-4 py-2.5 rounded-2xl text-[14px] font-medium text-blue-200 hover:bg-red-500/20 hover:text-white transition-all ${
              !isOpen ? "lg:justify-center lg:px-0" : ""
            }`}
          >
            <LogOut className="w-5 h-5 shrink-0" />
            <span className={!isOpen ? "lg:hidden" : ""}>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
