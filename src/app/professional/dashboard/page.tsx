"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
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
  AlertCircle,
  ExternalLink,
  Send,
} from "@/components/ui/Icons";
import {
  getApplications,
  getActiveEngagements,
  getBillingSummary,
  getProjects,
  getUserProfile,
  getSession,
  getTransactions,
} from "@/lib/mockStore";
import { validateDynamicProfile } from "@/lib/validation";
import StatusBadge from "@/components/ui/StatusBadge";
import { useSimulatedLoading } from "@/hooks/useLoading";
import { ProfessionalDashboardSkeleton } from "@/components/ui/skeleton";
import ImageWithSkeleton from "@/components/ui/ImageWithSkeleton";

export default function ProfessionalDashboard() {
  const [profile, setProfile] = useState<Record<string, unknown> | null>(null);
  const [session, setSession] = useState(getSession());
  const [applications, setApplications] = useState(getApplications());
  const [activeEngagements, setActiveEngagements] = useState(getActiveEngagements());
  const [billingSummary, setBillingSummary] = useState(getBillingSummary());
  const [projects, setProjects] = useState(getProjects());
  const [transactions, setTransactions] = useState(getTransactions());
  const [storeReady, setStoreReady] = useState(false);

  useEffect(() => {
    function refresh() {
      setProfile(getUserProfile());
      setSession(getSession());
      setApplications(getApplications());
      setActiveEngagements(getActiveEngagements());
      setBillingSummary(getBillingSummary());
      setProjects(getProjects());
      setTransactions(getTransactions());
      setStoreReady(true);
    }

    refresh();
    window.addEventListener("counselcore_store_updated", refresh);
    return () => window.removeEventListener("counselcore_store_updated", refresh);
  }, []);

  const isLoading = useSimulatedLoading("professional-dashboard", {
    ready: storeReady,
  });

  const professionalName = String(
    profile?.fullName || session?.user?.fullName || "Adv. Surya V"
  );
  const professionalRole = String(profile?.role || "Advocate");
  const professionalTitle = String(
    profile?.professionalTitle || (professionalRole === "Advocate" ? "High Court Advocate" : professionalRole)
  );
  const professionalLocation = String(profile?.location || "Chennai, Tamil Nadu");
  const photoUrl = typeof profile?.photoUrl === "string" ? profile.photoUrl : "";

  // Dynamic Profile Completion Calculation
  const profileStats = useMemo(() => {
    if (!profile) {
      return { percentage: 80, completed: 8, total: 10 };
    }
    const val = validateDynamicProfile(profile as any);
    return {
      percentage: val.percentage,
      completed: val.completedCount,
      total: val.totalFieldCount,
    };
  }, [profile]);

  // Dynamic Stats from mockStore
  const activeApplicationsCount = applications.filter((a) => a.status !== "Rejected").length;
  const ongoingProjectsCount = activeEngagements.filter((e) => e.status === "Ongoing").length;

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
      value: ongoingProjectsCount.toString(),
      subtext: "Milestone execution ongoing",
      icon: Briefcase,
      href: "/professional/projects",
    },
    {
      title: "Total Earned (Net)",
      value: billingSummary.formattedTotalEarnedNet,
      subtext: "After 3% transparent settlement",
      icon: IndianRupee,
      href: "/professional/billing",
    },
    {
      title: "Profile Inquiries",
      value: "4",
      subtext: "Enterprise corporate profile views",
      icon: Mail,
      href: "/professional/applications",
    },
  ];

  // Recommended Projects (Matching project IDs from mock.ts)
  const recommendedProjects = projects.slice(0, 3);

  // Upcoming Deadlines gathered dynamically from Active Engagements
  const upcomingDeadlines = useMemo(() => {
    const list: {
      projectId: string;
      projectTitle: string;
      company: string;
      milestone: string;
      deadline: string;
      amount: string;
    }[] = [];

    activeEngagements.forEach((eng) => {
      eng.milestones
        .filter((m) => m.status === "In Progress")
        .forEach((m) => {
          list.push({
            projectId: eng.projectId,
            projectTitle: eng.title,
            company: eng.company,
            milestone: m.title,
            deadline: m.deadline || m.dueDate,
            amount: m.amount,
          });
        });
    });

    return list.slice(0, 3);
  }, [activeEngagements]);

  // Recent Activity Feed
  const recentActivities = useMemo(() => {
    const feed: { id: string; title: string; meta: string; date: string; type: "app" | "txn" }[] = [];

    applications.slice(0, 2).forEach((app) => {
      feed.push({
        id: `act-app-${app.id}`,
        title: `Proposal Submitted: ${app.title}`,
        meta: `${app.corporateName || app.company} • ${app.proposedAmount}`,
        date: new Date(app.appliedDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
        type: "app",
      });
    });

    transactions.slice(0, 2).forEach((txn) => {
      feed.push({
        id: `act-txn-${txn.id}`,
        title: txn.projectTitle,
        meta: `${txn.clientCompany} • ${txn.formattedNet} (${txn.status})`,
        date: txn.date,
        type: "txn",
      });
    });

    return feed;
  }, [applications, transactions]);

  // Current relative date
  const todayFormatted = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  if (isLoading) {
    return <ProfessionalDashboardSkeleton />;
  }

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/70">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Welcome back, {professionalName}
          </h1>
          <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1">
            Track your corporate advisory retainers, milestone approvals, and cleared payouts.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-full bg-white border border-slate-200/90 shadow-2xs text-xs font-semibold text-slate-700">
          <Calendar className="w-3.5 h-3.5 text-[#0055F6]" />
          <span>{todayFormatted}</span>
        </div>
      </div>

      {/* Main Stats Grid & Profile Verification Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
        {/* Left 4 KPI Cards (7 cols) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Link
                key={stat.title}
                href={stat.href}
                className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm hover:border-[#0055F6]/40 hover:shadow-md transition-all flex flex-col justify-between group"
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
        <div className="lg:col-span-5 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            {/* Top Row: Role Badge + Separate Distinct Verification Status */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 flex items-center gap-1.5 truncate">
                <Briefcase className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span className="truncate">{professionalRole}</span>
              </span>

              {/* SEPARATE METRIC 1: Documents Verified */}
              <Link
                href="/professional/verification"
                className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-[#0055F6] border border-blue-100 hover:bg-blue-100 transition-colors flex items-center gap-1.5 shrink-0"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#0055F6]" />
                <span>Documents: 2 of 4 Verified</span>
              </Link>
            </div>

            {/* Profile Identity Row */}
            <div className="flex items-center gap-4">
              <ImageWithSkeleton
                src={photoUrl}
                alt="Avatar"
                fallbackNode={<User className="w-7 h-7 text-slate-400" />}
                containerClassName="relative w-14 h-14 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0 flex items-center justify-center"
                className="w-full h-full object-cover"
              />
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 truncate">
                  {professionalName}
                </h3>
                <p className="text-xs font-medium text-slate-600 truncate">{professionalTitle}</p>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5 truncate">
                  <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                  <span>{professionalLocation}</span>
                </p>
              </div>
            </div>

            {/* SEPARATE METRIC 2: Profile Completion Progress */}
            <div className="space-y-1.5 pt-2 border-t border-slate-100">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-600">Profile Information</span>
                <span className="text-[#0055F6]">{profileStats.percentage}% Complete</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#0055F6] h-full rounded-full transition-all duration-500"
                  style={{ width: `${profileStats.percentage}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500 font-medium">
                {profileStats.completed} of {profileStats.total} profile sections filled
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <Link
              href="/professional/profile"
              className="font-bold text-[#0055F6] hover:underline flex items-center gap-1"
            >
              <span>Edit Full Profile</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/professional/verification"
              className="font-bold text-slate-600 hover:text-slate-900"
            >
              Manage Credentials
            </Link>
          </div>
        </div>
      </div>

      {/* Middle Grid: Recommended Projects (Formerly Publish Projects) + Upcoming Deadlines */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Recommended Projects (8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900">Recommended Projects & Retainers</h2>
              <p className="text-xs text-slate-500 font-medium">
                Accredited mandates matched with your practice specialization
              </p>
            </div>
            <Link
              href="/professional/projects"
              className="text-xs font-bold text-[#0055F6] hover:underline flex items-center gap-1 shrink-0"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {recommendedProjects.map((p) => (
              <div key={p.id} className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-[#0055F6] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100 font-mono">
                      {p.id}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{p.category}</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 line-clamp-1">{p.title}</h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    <span>{p.corporateName || p.company}</span>
                    <span className="text-slate-300">•</span>
                    <span>Duration: {p.duration}</span>
                  </p>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0">
                  <p className="text-sm font-black text-slate-900">{p.budget}</p>
                  <Link
                    href="/professional/projects"
                    className="px-3.5 py-1.5 rounded-full bg-[#0055F6] hover:bg-[#0044C8] text-white text-xs font-bold shadow-xs transition-all active:scale-95"
                  >
                    Submit Proposal
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Deadlines & Activity Column (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Upcoming Deadlines Widget */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-600" />
                <span>Upcoming Deadlines</span>
              </h3>
              <Link href="/professional/projects" className="text-xs font-semibold text-[#0055F6] hover:underline">
                Projects
              </Link>
            </div>

            {upcomingDeadlines.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-4">No upcoming milestones due</p>
            ) : (
              <div className="space-y-3">
                {upcomingDeadlines.map((item, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800 line-clamp-1 pr-2">{item.company}</span>
                      <span className="font-mono font-bold text-emerald-700 shrink-0">{item.amount}</span>
                    </div>
                    <p className="text-slate-600 font-medium line-clamp-1">{item.milestone}</p>
                    <p className="text-[11px] font-semibold text-amber-700 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-amber-600" /> Due: {item.deadline}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Activity Feed */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-[#0055F6]" />
                <span>Recent Activity</span>
              </h3>
            </div>

            <div className="space-y-3">
              {recentActivities.map((act) => (
                <div key={act.id} className="flex items-start gap-3 text-xs">
                  <div className="w-7 h-7 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0055F6] shrink-0 mt-0.5">
                    {act.type === "app" ? <Send className="w-3.5 h-3.5" /> : <IndianRupee className="w-3.5 h-3.5" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-slate-800 line-clamp-1">{act.title}</p>
                    <p className="text-[11px] text-slate-500 truncate">{act.meta}</p>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono shrink-0">{act.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
