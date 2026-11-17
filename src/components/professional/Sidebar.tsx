"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  CreditCard,
  HelpCircle,
  LogOut,
  PanelLeftClose,
} from "lucide-react";

// Strict menu items: Profile & Verification removed as they are completed during onboarding
export const menuItems = [
  { name: "Dashboard", href: "/professional/dashboard", icon: LayoutDashboard },
  { name: "Applications", href: "/professional/applications", icon: FileText },
  { name: "Projects", href: "/professional/projects", icon: Briefcase },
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
    if (confirm("Are you sure you want to log out?")) {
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

      {/* The Collapsible Blue Sidebar Menu Card */}
      <aside
        className={`h-[100dvh] max-h-[100dvh] bg-gradient-to-b from-[#0055F6] via-[#004CDA] to-[#003EA8] text-white flex flex-col justify-between py-6 px-4 shadow-2xl rounded-r-[2.5rem] select-none transition-all duration-300 ease-in-out overscroll-contain 
          fixed inset-y-0 left-0 z-50 w-72 max-w-[80vw] 
          lg:relative lg:z-40 lg:max-w-none 
          ${
            isOpen
              ? "translate-x-0 lg:w-64"
              : "-translate-x-full lg:-ml-64 lg:w-64 pointer-events-none"
          }`}
      >
        <div className="flex flex-col min-h-0">
          {/* Top Header Card Row with the Toggle Icon button */}
          <div className="flex items-center justify-between px-2 pt-1 pb-6 mb-3 shrink-0 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-sm shrink-0">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <div className="leading-tight">
                <span className="text-[17px] font-bold tracking-tight block text-white">
                  Professional
                </span>
                <span className="text-xs text-blue-200 tracking-wider uppercase font-semibold">
                  Portal
                </span>
              </div>
            </div>

            {/* Toggle Icon button to collapse menu */}
            <button
              onClick={onToggle}
              title="Close Menu"
              className="w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 active:scale-95 text-white flex items-center justify-center transition-all border border-white/20 pointer-events-auto shadow-sm"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          </div>

          {/* Clean Navigation Items with Independent Scrolling & No Scroll Chaining */}
          <nav className="space-y-2 overflow-y-auto overscroll-y-contain pr-1 pt-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname.startsWith(item.href);

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => {
                    if (typeof window !== "undefined" && window.innerWidth < 1024) {
                      onToggle();
                    }
                  }}
                  className={`flex items-center gap-3.5 px-4 py-3 rounded-2xl text-[14.5px] font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-white text-[#0055F6] font-bold shadow-md shadow-black/10 translate-x-1"
                      : "text-blue-100 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 shrink-0 ${
                      isActive ? "text-[#0055F6]" : "text-blue-200"
                    }`}
                  />
                  <span className="truncate">{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Logout button fixed at the bottom */}
        <div className="pt-4 border-t border-white/15 shrink-0 mt-2">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-[14.5px] font-medium text-blue-200 hover:bg-red-500/20 hover:text-white transition-all"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
