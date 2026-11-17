"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Bell, HelpCircle, ChevronDown, User, ShieldCheck, LogOut, Menu } from "lucide-react";

interface HeaderProps {
  isSidebarOpen?: boolean;
  onToggleSidebar?: () => void;
}

export default function ProfessionalHeader({ isSidebarOpen = true, onToggleSidebar }: HeaderProps) {
  const [showDropdown, setShowDropdown] = useState(false);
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

  // Sync profile function from localStorage and fallback to API
  const loadProfile = async () => {
    let parsed: any = null;
    try {
      const saved = localStorage.getItem("counselcore_user_profile");
      if (saved) {
        parsed = JSON.parse(saved);
      }
    } catch (e) {
      // ignore
    }

    if (!parsed || !parsed.fullName) {
      try {
        const res = await fetch("/api/profile");
        const json = await res.json();
        if (json.success && json.profile && (json.profile.fullName || json.profile.role)) {
          parsed = json.profile;
        }
      } catch (e) {
        // ignore
      }
    }

    if (parsed && (parsed.fullName || parsed.role)) {
      setUserProfile({
        fullName: parsed.fullName || "Professional User",
        professionalTitle: parsed.professionalTitle || parsed.role || "Professional",
        email: parsed.email || "",
        photoUrl: parsed.photoUrl || "",
      });
    } else {
      setUserProfile({
        fullName: "",
        professionalTitle: "",
        email: "",
        photoUrl: "",
      });
    }
  };

  useEffect(() => {
    loadProfile();

    // Listen to custom live update event triggered on Save Changes
    const handleProfileUpdate = () => {
      loadProfile();
    };

    window.addEventListener("counselcore_profile_updated", handleProfileUpdate);
    window.addEventListener("storage", handleProfileUpdate);

    return () => {
      window.removeEventListener("counselcore_profile_updated", handleProfileUpdate);
      window.removeEventListener("storage", handleProfileUpdate);
    };
  }, []);

  return (
    <header className="w-full flex items-center justify-between py-2.5 sm:py-4 px-3 sm:px-6 lg:px-8 border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-20 shrink-0">
      {/* Left side: Toggle button + Portal Label */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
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
        <div className="leading-tight">
          <span className="text-xs sm:text-base font-bold text-slate-800 tracking-tight">
            CounselCore
          </span>
          <span className="text-xs text-slate-400 font-semibold ml-2 hidden sm:inline">
            • Professional Portal
          </span>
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

        {/* Help Circle (Hidden on ultra-small 320px screens to preserve layout) */}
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
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0055F6] flex items-center justify-center text-white font-bold text-xs sm:text-sm shadow-xs overflow-hidden border border-slate-200 shrink-0">
              {userProfile.photoUrl ? (
                <img 
                  src={userProfile.photoUrl} 
                  alt={userProfile.fullName || "User"} 
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = "none";
                  }}
                />
              ) : (
                <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
              )}
            </div>
            <div className="text-left hidden md:block">
              <div className="text-sm font-bold text-slate-900 leading-tight">
                {userProfile.fullName || "My Profile"}
              </div>
              <div className="text-xs text-slate-500 font-medium truncate max-w-[140px]">
                {userProfile.professionalTitle || "Professional Account"}
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 ml-0.5 hidden sm:block" />
          </button>

          {showDropdown && (
            <>
              {/* Tap-outside dismiss overlay */}
              <div 
                onClick={() => setShowDropdown(false)} 
                className="fixed inset-0 z-40" 
              />
              <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="px-4 py-2 border-b border-slate-100">
                  <p className="text-xs font-semibold text-slate-400 uppercase">Signed in as</p>
                  <p className="text-sm font-bold text-slate-800 truncate">{userProfile.email || "Professional"}</p>
                </div>
                <Link
                  href="/professional/profile"
                  onClick={() => setShowDropdown(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-[#0055F6]"
                >
                  <User className="w-4 h-4" /> Edit Profile Credentials
                </Link>
                <div className="border-t border-slate-100 my-1"></div>
                <Link
                  href="/"
                  onClick={() => setShowDropdown(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
                >
                  <LogOut className="w-4 h-4" /> Switch Role / Logout
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
