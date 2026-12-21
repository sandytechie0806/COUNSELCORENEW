"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Search,
  Briefcase,
  FileText,
  CreditCard,
  HelpCircle,
  LogOut,
} from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import { clearSession } from "@/lib/mockStore";

// Sidebar order as specified in Phase 5: Dashboard, Jobs, Projects, Applications, Billing, Support Center
export const menuItems = [
  { name: "Dashboard", href: "/professional/dashboard", icon: LayoutDashboard },
  { name: "Jobs", href: "/professional/jobs", icon: Search },
  { name: "Projects", href: "/professional/projects", icon: Briefcase },
  { name: "Applications", href: "/professional/applications", icon: FileText },
  { name: "Billing", href: "/professional/billing", icon: CreditCard },
  { name: "Support Center", href: "/professional/support", icon: HelpCircle },
];

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function ProfessionalSidebar({ isOpen, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    clearSession();
    router.push("/");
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

      {/* The Collapsible White Sidebar Menu Card */}
      <aside
        className={`h-[100dvh] max-h-[100dvh] bg-white text-slate-900 border-r border-slate-200 flex flex-col justify-between py-6 shadow-2xl rounded-r-[2.5rem] select-none overflow-hidden overscroll-none 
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
            className={`flex items-start px-2 pt-1 pb-4 mb-3 shrink-0 border-b border-slate-200 ${
              isOpen ? "justify-between" : "justify-between lg:justify-center lg:px-0"
            }`}
          >
            <Link
              href="/professional/dashboard"
              title="CounselCore Dashboard"
              className={`flex flex-col min-w-0 pr-2 ${isOpen ? "block" : "block lg:hidden"}`}
            >
              <Logo variant="full" size="sm" />
              <span className="text-[11px] text-slate-600 tracking-wider font-semibold block mt-1 pl-9 leading-none">
                Professional Portal
              </span>
            </Link>

            {!isOpen && (
              <button
                type="button"
                onClick={onToggle}
                title="Open Menu"
                aria-label="Open Menu"
                className="hidden lg:flex w-9 h-9 text-slate-700 hover:text-slate-900 items-center justify-center pointer-events-auto shrink-0 cursor-pointer"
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
              className={`w-8 h-8 text-slate-700 hover:text-slate-900 items-center justify-center pointer-events-auto shrink-0 cursor-pointer ${
                isOpen ? "flex" : "hidden"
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

          {/* Clean Navigation Items with Independent Scrolling */}
          <nav className="space-y-2 overflow-y-auto overscroll-none pr-1 pt-2">
            {menuItems.map((item) => {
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
                  className={`flex items-center gap-3.5 px-4 py-3 rounded-2xl text-[14px] font-medium transition-all duration-200 ${
                    !isOpen ? "lg:justify-center lg:px-0" : ""
                  } ${
                    isActive
                      ? `bg-[#0055F6]/10 text-[#0055F6] font-bold shadow-xs ${
                          isOpen ? "translate-x-1" : "translate-x-1 lg:translate-x-0"
                        }`
                      : "text-slate-900 hover:bg-slate-100 hover:text-black"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 shrink-0 ${
                      isActive ? "text-[#0055F6]" : "text-slate-700"
                    }`}
                  />
                  <span className={`truncate ${!isOpen ? "lg:hidden" : ""}`}>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Logout button fixed at bottom */}
        <div className="pt-4 border-t border-slate-200 shrink-0 mt-2">
          <button
            onClick={handleLogout}
            title="Logout"
            className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-[14px] font-medium text-slate-700 hover:bg-red-50 hover:text-red-600 transition-all ${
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
