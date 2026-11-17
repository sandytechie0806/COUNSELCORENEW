"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { validateProfile } from "@/lib/validation";
import { safeLoadProfileLocally } from "@/lib/storage";
import {
  MOCK_PROJECTS,
  MOCK_APPLICATIONS,
  MOCK_BILLING,
  MOCK_RECENT_ACTIVITY,
} from "@/lib/mockData";
import {
  FileText,
  Mail,
  IndianRupee,
  ShieldCheck,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  User,
  Briefcase,
  MapPin,
  Clock,
  ArrowUpRight,
  Activity,
  Layers,
  FileCheck2,
} from "lucide-react";

export default function ProfessionalDashboard() {
  const [profileData, setProfileData] = useState<any>(null);
  const [isLoadingProfile, setIsLoadingProfile] = useState<boolean>(true);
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
        fullName: parsed.fullName || "Adv. Surya V",
        professionalTitle: parsed.professionalTitle || parsed.role || "High Court Advocate",
        role: parsed.role || "Advocate",
        location: parsed.location || "Chennai, Tamil Nadu",
        photoUrl: parsed.photoUrl || "",
      });
    } else {
      setProfileData(null);
      setUserProfile({
        fullName: "Adv. Surya V",
        professionalTitle: "High Court Advocate",
        role: "Advocate",
        location: "Chennai, Tamil Nadu",
        photoUrl: "",
      });
    }
    setIsLoadingProfile(false);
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
  const { completedCount, percentage, isComplete } = useMemo(() => {
    if (!profileData) {
      return { completedCount: 8, percentage: 67, isComplete: false };
    }
    const result = validateProfile(profileData);
    return {
      completedCount: result.completedCount,
      percentage: result.percentage,
      isComplete: result.isValid,
    };
  }, [profileData]);

  // Derived stats from centralized mock data
  const activeApplicationsCount = MOCK_APPLICATIONS.filter((a) => a.status !== "Rejected").length;
  const activeProjectsCount = MOCK_PROJECTS.filter((p) => p.status === "Ongoing").length;

  const stats = [
    {
      title: "Active Applications",
      value: activeApplicationsCount.toString(),
      subtext: "Proposals under corporate review",
      icon: FileText,
      href: "/professional/applications",
    },
    {
      title: "Active Projects",
      value: activeProjectsCount.toString(),
      subtext: "Milestone execution ongoing",
      icon: Briefcase,
      href: "/professional/projects",
    },
    {
      title: "Total Earnings",
      value: MOCK_BILLING.totalEarningsShort,
      subtext: `${MOCK_BILLING.received} credited to bank`,
      icon: IndianRupee,
      href: "/professional/billing",
    },
    {
      title: "New Invitations",
      value: "2",
      subtext: "Direct enterprise inquiries",
      icon: Mail,
      href: "/professional/applications",
    },
  ];

  // Up to 3 active projects
  const activeProjects = MOCK_PROJECTS.filter((p) => p.status === "Ongoing").slice(0, 3);

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Page Title & Date Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/70">
        <div>
          {isLoadingProfile ? (
            <div className="h-8 w-64 bg-slate-200 rounded-lg animate-pulse" />
          ) : (
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Welcome back, {userProfile.fullName || "Adv. Surya V"}
            </h1>
          )}
          <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1">
            Track your ongoing corporate advisory engagements, proposals, and payouts.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto px-3.5 py-1.5 rounded-full bg-white border border-slate-200/80 shadow-2xs text-xs font-semibold text-slate-600">
          <Calendar className="w-3.5 h-3.5 text-[#0055F6]" />
          <span>Tuesday, 17 Nov 2026</span>
        </div>
      </div>

      {/* Main Stats Grid & Profile Verification Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
        {/* Left 4 KPI Cards (7 cols) - 2x2 Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Link
                key={stat.title}
                href={stat.href}
                className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:border-[#0055F6]/40 hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0055F6] group-hover:bg-[#0055F6] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#0055F6] transition-colors" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 tracking-wider uppercase">
                    {stat.title}
                  </p>
                  <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-0.5">
                    {stat.value}
                  </p>
                  <p className="text-xs font-medium text-slate-500 mt-1 truncate">
                    {stat.subtext}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Right Verified Status Card (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            {/* Top Row: Role Badge + Verification Badge */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 flex items-center gap-1.5 truncate">
                <Briefcase className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span className="truncate">{userProfile.role || "Advocate"}</span>
              </span>

              <Link
                href="/professional/verification"
                className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-[#0055F6] border border-blue-100 hover:bg-blue-100 transition-colors flex items-center gap-1.5 shrink-0"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#0055F6]" />
                <span>50% Verified (2 of 4)</span>
              </Link>
            </div>

            {/* Profile Identity Row */}
            {isLoadingProfile ? (
              <div className="flex items-center gap-4 animate-pulse">
                <div className="w-14 h-14 rounded-2xl bg-slate-200 shrink-0" />
                <div className="space-y-2 flex-1">
                  <div className="h-4 bg-slate-200 rounded w-3/4" />
                  <div className="h-3 bg-slate-200 rounded w-1/2" />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <div className="relative shrink-0">
                  {userProfile.photoUrl ? (
                    <img
                      src={userProfile.photoUrl}
                      alt={userProfile.fullName}
                      width={56}
                      height={56}
                      className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shadow-2xs"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 text-[#0055F6] flex items-center justify-center font-bold text-lg">
                      {userProfile.fullName ? userProfile.fullName.charAt(0) : "S"}
                    </div>
                  )}
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 ring-2 ring-white flex items-center justify-center">
                    <CheckCircle2 className="w-3 h-3 text-white" />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight truncate">
                    {userProfile.fullName || "Adv. Surya V"}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-[#0055F6] truncate">
                    {userProfile.professionalTitle || "High Court Advocate"}
                  </p>
                  {userProfile.location && (
                    <p className="text-xs text-slate-500 font-medium flex items-center gap-1 mt-0.5 truncate">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{userProfile.location}</span>
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Profile Credential Info Box */}
            <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#0055F6] shrink-0 mt-0.5" />
              <div className="text-xs text-slate-600 font-medium leading-relaxed">
                State Bar Council enrollment active. Upload remaining chamber address proof to unlock top-tier institutional badges.
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Available for Retainers
            </span>

            <Link
              href="/professional/profile"
              className="px-4 py-2 rounded-full bg-[#0055F6] hover:bg-[#0047D4] text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm shadow-blue-500/20 active:scale-95"
            >
              <span>View Profile</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Recommended Engagements (Renamed from Publish Projects) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
              Recommended Engagements
            </h2>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Institutional projects actively running or ready for milestone updates
            </p>
          </div>
          <Link
            href="/professional/projects"
            className="text-xs font-bold text-[#0055F6] hover:text-[#0047D4] flex items-center gap-1 group"
          >
            <span>All Projects ({MOCK_PROJECTS.length})</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {activeProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:border-slate-300 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md">
                    {project.id}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 leading-snug line-clamp-1">
                  {project.title}
                </h3>
                <p className="text-xs font-medium text-slate-500 mt-1">{project.company}</p>

                {/* Visual Progress Bar */}
                <div className="mt-3.5 space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                    <span>Progress</span>
                    <span className="text-slate-900 font-bold">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-[#0055F6] h-full rounded-full transition-all duration-500"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>

                <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-600">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    Due {project.deadline}
                  </span>
                  <span className="font-extrabold text-slate-900">{project.budget}</span>
                </div>
              </div>

              <Link
                href="/professional/projects"
                className="mt-4 w-full py-2.5 rounded-full border border-slate-200 hover:border-[#0055F6] hover:bg-blue-50/30 text-slate-700 hover:text-[#0055F6] text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
              >
                <span>Manage Engagement</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom 2 Columns: Upcoming Deadlines + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
        {/* Upcoming Deadlines (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#0055F6]" />
              <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                Upcoming Deadlines
              </h3>
            </div>
            <span className="text-xs font-bold text-slate-500">Next 30 Days</span>
          </div>

          <div className="divide-y divide-slate-100">
            {activeProjects.map((p) => (
              <div key={p.id} className="py-3 flex items-center justify-between gap-3 first:pt-1 last:pb-1">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">{p.title}</p>
                  <p className="text-xs text-slate-500 font-medium">{p.company}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200 block">
                    {p.deadline}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#0055F6]" />
              <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                Recent Activity
              </h3>
            </div>
            <span className="text-xs font-bold text-slate-500">Live Feed</span>
          </div>

          <div className="divide-y divide-slate-100">
            {MOCK_RECENT_ACTIVITY.map((act) => (
              <div key={act.id} className="py-3 flex items-start gap-3 first:pt-1 last:pb-1">
                <div className="w-2 h-2 rounded-full bg-[#0055F6] mt-1.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
                    {act.title}
                  </p>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">{act.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
