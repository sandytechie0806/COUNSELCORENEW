"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { validateProfile } from "@/lib/validation";
import { safeLoadProfileLocally } from "@/lib/storage";
import {
  FileText,
  Mail,
  IndianRupee,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
  Building2,
  Layers,
  FileCheck2,
  Calendar,
  CheckCircle2,
  User,
  AlertCircle,
  Briefcase,
  MapPin,
} from "lucide-react";

export default function ProfessionalDashboard() {
  const [profileData, setProfileData] = useState<any>(null);
  const [userProfile, setUserProfile] = useState({
    fullName: "",
    professionalTitle: "",
    role: "",
    location: "",
    photoUrl: "",
  });

  const loadProfile = async () => {
    let parsed: any = safeLoadProfileLocally();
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
      setProfileData(parsed);
      setUserProfile({
        fullName: parsed.fullName || "Professional User",
        professionalTitle: parsed.professionalTitle || parsed.role || "Professional",
        role: parsed.role || "Professional",
        location: parsed.location || "Location not set",
        photoUrl: parsed.photoUrl || "",
      });
    } else {
      setProfileData(null);
      setUserProfile({
        fullName: "",
        professionalTitle: "",
        role: "",
        location: "",
        photoUrl: "",
      });
    }
  };

  useEffect(() => {
    loadProfile();
    window.addEventListener("counselcore_profile_updated", loadProfile);
    window.addEventListener("storage", loadProfile);
    return () => {
      window.removeEventListener("counselcore_profile_updated", loadProfile);
      window.removeEventListener("storage", loadProfile);
    };
  }, []);

  // Calculate real profile completion percentage based on dynamic role validation
  const { completedCount, totalFieldCount, percentage, isComplete } = useMemo(() => {
    if (!profileData) {
      return { completedCount: 0, totalFieldCount: 12, percentage: 0, isComplete: false };
    }
    const result = validateProfile(profileData);
    return {
      completedCount: result.completedCount,
      totalFieldCount: result.totalFieldCount || 12,
      percentage: result.percentage,
      isComplete: result.isValid,
    };
  }, [profileData]);

  const stats = [
    {
      title: "Active Applications",
      value: "5",
      icon: FileText,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "New Invitations",
      value: "2",
      icon: Mail,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Total Earnings",
      value: "4.5 L",
      icon: IndianRupee,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Active Projects",
      value: "3",
      icon: Briefcase,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
  ];

  const projects = [
    {
      id: "PRJ-1024",
      icon: Building2,
      category: "Corporate Compliance",
      title: "Building Compliance Audit",
      company: "TechBuild Pvt. Ltd.",
      deadline: "12 Nov 2026",
      status: "Active",
      budget: "₹75,000",
    },
    {
      id: "PRJ-1018",
      icon: Layers,
      category: "Legal Advisory",
      title: "Contract Review & Advisory",
      company: "Growth Infra Ltd.",
      deadline: "18 Nov 2026",
      status: "In Progress",
      budget: "₹60,000",
    },
    {
      id: "PRJ-1009",
      icon: FileCheck2,
      category: "Operations",
      title: "Vendor Onboarding Support",
      company: "Nexora Solutions",
      deadline: "24 Nov 2026",
      status: "Pending Review",
      budget: "₹40,000",
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Main Stats Grid & Verified Status Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 4 KPI Cards (7 cols) - 2x2 Grid on Mobile */}
        <div className="lg:col-span-7 grid grid-cols-2 gap-2.5 sm:gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.title}
                className="bg-white rounded-xl p-3.5 sm:p-5 border border-slate-200/90 shadow-2xs flex items-center justify-between hover:border-slate-300 transition-all"
              >
                <div className="space-y-1 w-full min-w-0">
                  <Icon className="w-4 h-4 text-slate-500 mb-1.5 sm:mb-2.5 shrink-0" strokeWidth={1.8} />
                  <p className="text-[10px] sm:text-xs font-semibold text-slate-500 tracking-wider uppercase truncate">
                    {stat.title}
                  </p>
                  <p className="text-lg sm:text-2xl font-bold text-slate-900 tracking-tight truncate">{stat.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Verified Status Card (5 cols) - Clean Executive SaaS Profile Card */}
        <div className="lg:col-span-5 bg-white rounded-xl p-4 sm:p-6 border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between relative">
          <div className="space-y-3.5 sm:space-y-4">
            {/* Top Row: Role Tag + Verified Badge */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 flex items-center gap-1.5 truncate max-w-[200px]">
                <Briefcase className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span className="truncate">{userProfile.role || "Professional"}</span>
              </span>

              {isComplete ? (
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/80 flex items-center gap-1.5 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>100% Verified</span>
                </span>
              ) : (
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-blue-50 text-[#0055F6] border border-blue-100 flex items-center gap-1.5 shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0055F6]" />
                  <span>{percentage}% Complete</span>
                </span>
              )}
            </div>

            {/* Profile Identity Row: Photo + Name + Professional Title + Location */}
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="relative shrink-0">
                {userProfile.photoUrl ? (
                  <img
                    src={userProfile.photoUrl}
                    alt={userProfile.fullName}
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-cover border border-slate-200 shadow-2xs"
                  />
                ) : (
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center border border-slate-200">
                    <User className="w-6 h-6 sm:w-7 sm:h-7 text-slate-400" />
                  </div>
                )}
                {/* Status indicator badge on corner of avatar */}
                <div
                  className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-white ring-2 ring-white ${
                    isComplete ? "bg-emerald-500" : "bg-[#0055F6]"
                  }`}
                >
                  {isComplete ? (
                    <CheckCircle2 className="w-3 h-3" />
                  ) : (
                    <ShieldCheck className="w-3 h-3" />
                  )}
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-sm sm:text-lg font-bold text-slate-900 tracking-tight truncate">
                  {userProfile.fullName || "Welcome!"}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-[#0055F6] truncate">
                  {userProfile.professionalTitle || userProfile.role || "Professional Legal Consultant"}
                </p>
                {userProfile.location && (
                  <p className="text-xs text-slate-500 font-medium flex items-center gap-1 mt-0.5 truncate">
                    <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                    <span className="truncate">{userProfile.location}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Middle Benefit Box / Progress Status */}
            {isComplete ? (
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#0055F6] shrink-0" strokeWidth={1.8} />
                <div className="text-xs text-slate-600 font-medium leading-relaxed">
                  Credentials active & verified. Eligible for <span className="font-semibold text-slate-900">3x more corporate engagement invitations</span>.
                </div>
              </div>
            ) : (
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>Profile Completion</span>
                  <span>{completedCount} / 12 Fields ({percentage}%)</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-[#0055F6] h-full rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${Math.max(percentage, 8)}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Bottom Action Row */}
          <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>{isComplete ? "Account Active & Ready" : "Setup Incomplete"}</span>
            </div>

            <Link
              href="/professional/profile"
              className="px-4 py-2 rounded-lg bg-[#0055F6] hover:bg-[#0047D4] active:scale-95 text-white text-xs font-semibold transition-all flex items-center gap-1.5 shadow-xs shrink-0"
            >
              <span>{isComplete ? "Update Profile" : "Complete Profile"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Projects Showcase Cards */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">Publish Projects</h2>
            <p className="text-xs text-slate-500 font-medium">Projects open for corporate proposals and milestone execution</p>
          </div>
          <Link
            href="/professional/projects"
            className="text-xs font-semibold text-[#0055F6] hover:underline flex items-center gap-1"
          >
            View All Projects <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <div
                key={project.id}
                className="bg-white rounded-xl p-5 border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <Icon className="w-5 h-5 text-[#0055F6]" strokeWidth={1.8} />
                    <span className="font-mono text-[11px] font-semibold px-2 py-0.5 bg-slate-100 text-slate-600 rounded">
                      {project.id}
                    </span>
                  </div>

                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    {project.category}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 mt-1">{project.company}</p>

                  <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" /> {project.deadline}
                    </span>
                    <span className="font-bold text-slate-900">{project.budget}</span>
                  </div>
                </div>

                <Link
                  href="/professional/projects"
                  className="mt-5 w-full py-2 rounded-lg border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                >
                  View Details <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
