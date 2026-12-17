"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, HelpCircle, ChevronDown, User, LogOut } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import ImageWithSkeleton from "@/components/ui/ImageWithSkeleton";
import { Skeleton } from "@/components/ui/skeleton";
import { getSession, clearSession, getUserProfile } from "@/lib/mockStore";
import { isForcedSkeletonMode } from "@/lib/loading";

interface HeaderProps {
  isSidebarOpen?: boolean;
  onToggleSidebar?: () => void;
}

export default function ProfessionalHeader({ isSidebarOpen = true, onToggleSidebar }: HeaderProps) {
  const router = useRouter();
  const [showDropdown, setShowDropdown] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [userProfile, setUserProfile] = useState<{
    fullName: string;
    professionalTitle: string;
    email: string;
    photoUrl: string;
  }>({
    fullName: "",
    professionalTitle: "",
    email: "",
    photoUrl: "",
  });

  const loadProfile = () => {
    let fullName = "";
    let professionalTitle = "";
    let email = "";
    let photoUrl = "";

    // 1. Check session
    const session = getSession();
    if (session?.user) {
      fullName = session.user.fullName || "";
      email = session.user.email || "";
      professionalTitle = session.user.role || "";
    }

    // 2. Check saved profile (user-scoped via getUserProfile)
    try {
      const parsed = getUserProfile();
      if (parsed) {
        if (typeof parsed.fullName === "string" && parsed.fullName) fullName = parsed.fullName;
        if (typeof parsed.professionalTitle === "string" && parsed.professionalTitle) {
          professionalTitle = parsed.professionalTitle;
        } else if (typeof parsed.role === "string" && parsed.role) {
          professionalTitle = parsed.role;
        }
        if (typeof parsed.email === "string" && parsed.email) email = parsed.email;
        if (typeof parsed.photoUrl === "string" && parsed.photoUrl) photoUrl = parsed.photoUrl;
      }
    } catch (e) {
      // ignore
    }

    setUserProfile({
      fullName: fullName || "Professional User",
      professionalTitle: professionalTitle || "Verified Counsel",
      email: email || "counsel@counselcore.com",
      photoUrl,
    });
    if (!isForcedSkeletonMode()) {
      setIsHydrated(true);
    }
  };

  useEffect(() => {
    loadProfile();
    window.addEventListener("counselcore_profile_updated", loadProfile);
    window.addEventListener("counselcore_store_updated", loadProfile);
    window.addEventListener("storage", loadProfile);

    return () => {
      window.removeEventListener("counselcore_profile_updated", loadProfile);
      window.removeEventListener("counselcore_store_updated", loadProfile);
      window.removeEventListener("storage", loadProfile);
    };
  }, []);

  const handleLogout = () => {
    setShowDropdown(false);
    clearSession();
    router.push("/");
  };

  return (
    <header className="w-full flex items-center justify-between py-2.5 sm:py-3.5 px-3 sm:px-6 lg:px-8 border-b border-slate-100 bg-white/90 backdrop-blur-md sticky top-0 z-20 shrink-0">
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
        <div className="flex items-center">
          <Logo size="sm" />
        </div>
      </div>

      {/* Right side: Notifications, Support, and User Avatar Profile */}
      <div className="flex items-center gap-1.5 sm:gap-4 shrink-0">
        {/* Notification Bell */}
        <button 
          title="Notifications"
          className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-50 border border-slate-200/80 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors shrink-0"
        >
          <Bell className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
        </button>

        {/* Help Circle */}
        <Link
          href="/professional/support"
          title="Support & Help"
          className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-50 border border-slate-200/80 hidden xs:flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors shrink-0"
        >
          <HelpCircle className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
        </Link>

        <div className="h-5 sm:h-6 w-[1px] bg-slate-200 hidden sm:block"></div>

        {/* User Profile dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-1.5 sm:gap-3 p-1 sm:pr-3 rounded-full hover:bg-slate-50 transition-colors"
          >
            {!isHydrated ? (
              <>
                <Skeleton variant="circle" className="w-8 h-8 sm:w-10 sm:h-10 shrink-0" />
                <div className="hidden md:flex flex-col gap-1.5">
                  <Skeleton variant="text" className="h-3.5 w-28" />
                  <Skeleton variant="text" className="h-3 w-20" />
                </div>
              </>
            ) : (
              <>
                <ImageWithSkeleton
                  src={userProfile.photoUrl}
                  alt={userProfile.fullName || "User"}
                  fallbackNode={<User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />}
                  containerClassName="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0055F6] flex items-center justify-center text-white font-bold text-xs sm:text-sm shadow-xs overflow-hidden border border-slate-200 shrink-0"
                  className="w-full h-full object-cover"
                  width={40}
                  height={40}
                />
                <div className="text-left hidden md:block">
                  <div
                    title={userProfile.fullName || "My Profile"}
                    className="text-sm font-bold text-slate-900 leading-tight"
                  >
                    {(userProfile.fullName || "My Profile").length > 10
                      ? `${(userProfile.fullName || "My Profile").slice(0, 10)}...`
                      : userProfile.fullName || "My Profile"}
                  </div>
                  <div
                    title={userProfile.professionalTitle || "Professional Account"}
                    className="text-xs text-slate-500 font-medium"
                  >
                    {(userProfile.professionalTitle || "Professional Account").length > 10
                      ? `${(userProfile.professionalTitle || "Professional Account").slice(0, 10)}...`
                      : userProfile.professionalTitle || "Professional Account"}
                  </div>
                </div>
              </>
            )}
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 ml-0.5 hidden sm:block" />
          </button>

          {showDropdown && (
            <>
              {/* Tap-outside dismiss overlay */}
              <div 
                onClick={() => setShowDropdown(false)} 
                className="fixed inset-0 z-40" 
              />
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="px-4 py-2 border-b border-slate-100">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Signed in as</p>
                  <p className="text-xs sm:text-sm font-bold text-slate-800 truncate mt-0.5">{userProfile.email}</p>
                </div>
                {/* As required: ONLY "Edit Profile" and "Logout" */}
                <Link
                  href="/professional/profile"
                  onClick={() => setShowDropdown(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-[#0055F6] transition-colors"
                >
                  <User className="w-4 h-4" /> Edit Profile
                </Link>
                <div className="border-t border-slate-100 my-1"></div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full text-left flex items-center gap-2.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
