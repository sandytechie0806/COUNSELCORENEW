"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import {
  IndianRupee,
  ShieldCheck,
  ArrowRight,
  User,
  Send,
  FileText,
  Briefcase,
  Users,
  CreditCard,
  Bookmark,
  BookmarkCheck,
  MapPin,
  ChevronRight,
  ChevronLeft,
} from "@/components/ui/Icons";
import {
  getApplications,
  getActiveEngagements,
  getBillingSummary,
  getJobs,
  getProjects,
  getUserProfile,
  getSession,
  getTransactions,
  getSavedJobIds,
  toggleSaveJob,
} from "@/lib/mockStore";
import { validateDynamicProfile } from "@/lib/validation";
import { useSimulatedLoading } from "@/hooks/useLoading";
import { ProfessionalDashboardSkeleton } from "@/components/ui/skeleton";
import ImageWithSkeleton from "@/components/ui/ImageWithSkeleton";
import { getButtonClasses } from "@/components/ui/Button";

export default function ProfessionalDashboard() {
  const [profile, setProfile] = useState<Record<string, unknown> | null>(null);
  const [session, setSession] = useState(getSession());
  const [applications, setApplications] = useState(getApplications());
  const [activeEngagements, setActiveEngagements] = useState(getActiveEngagements());
  const [billingSummary, setBillingSummary] = useState(getBillingSummary());
  const [jobs, setJobs] = useState(getJobs());
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);
  const [projects, setProjects] = useState(getProjects());
  const [transactions, setTransactions] = useState(getTransactions());
  const [storeReady, setStoreReady] = useState(false);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [activeDot, setActiveDot] = useState(0);

  useEffect(() => {
    function refresh() {
      setProfile(getUserProfile());
      setSession(getSession());
      setApplications(getApplications());
      setActiveEngagements(getActiveEngagements());
      setBillingSummary(getBillingSummary());
      setJobs(getJobs());
      setSavedJobIds(getSavedJobIds());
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
      return { percentage: 0, completed: 0, total: 10 };
    }
    const val = validateDynamicProfile(profile as any);
    return {
      percentage: val.percentage,
      completed: val.completedCount,
      total: val.totalFieldCount,
    };
  }, [profile]);

  const isVerified = profile?.verified === true;
  const verificationLabel = isVerified
    ? "Verified"
    : profileStats.percentage >= 100
    ? "Ready for Verification"
    : "Verification Pending";

  // Dynamic Stats from mockStore (icons & Profile Inquiries matching mobile app)
  const activeApplicationsCount = applications.filter((a) => a.status !== "Rejected").length;
  const ongoingProjectsCount = activeEngagements.filter((e) => e.status === "Ongoing").length;
  const profileInquiriesCount = 12;

  const stats = [
    {
      title: "Active Applications",
      value: activeApplicationsCount.toString(),
      href: "/professional/applications",
      icon: FileText,
      iconBg: "bg-blue-50 text-[#0055F6]",
    },
    {
      title: "Active Projects",
      value: ongoingProjectsCount.toString(),
      href: "/professional/projects",
      icon: Briefcase,
      iconBg: "bg-purple-50 text-purple-600",
    },
    {
      title: "Total Earned (Net)",
      value: billingSummary.formattedTotalEarnedNet,
      href: "/professional/billing",
      icon: CreditCard,
      iconBg: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Profile Inquiries",
      value: profileInquiriesCount.toString(),
      href: "/professional/profile",
      icon: Users,
      iconBg: "bg-amber-50 text-amber-600",
    },
  ];

  // Recommended Jobs (horizontal card carousel matching mobile app)
  const recommendedJobs = jobs.slice(0, 8);

  const handleToggleSaveJob = (jobId: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaveJob(jobId);
    setSavedJobIds(getSavedJobIds());
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setActiveDot(0);
      return;
    }
    const progress = Math.min(1, Math.max(0, el.scrollLeft / maxScroll));
    setActiveDot(Math.round(progress * 2));
  };

  const scrollCarousel = (direction: "prev" | "next") => {
    const el = carouselRef.current;
    if (!el) return;
    const amount = Math.max(260, el.clientWidth * 0.75);
    el.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: "smooth",
    });
  };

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

  if (isLoading) {
    return <ProfessionalDashboardSkeleton />;
  }

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-200/70">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Welcome back, {professionalName}
          </h1>
        </div>
      </div>

      {/* Mobile Compact Profile Card (matching Flutter app) */}
      <Link
        href="/professional/profile"
        className="lg:hidden bg-white rounded-2xl p-4 border border-slate-200/90 shadow-xs flex items-center gap-3.5 hover:border-[#0055F6]/40 transition-colors"
      >
        {photoUrl ? (
          <ImageWithSkeleton
            src={photoUrl}
            alt={professionalName}
            fallbackNode={
              <span className="text-lg font-extrabold text-[#0055F6]">
                {professionalName.trim().charAt(0).toUpperCase() || "P"}
              </span>
            }
            containerClassName="relative w-12 h-12 rounded-full overflow-hidden bg-blue-50 shrink-0 flex items-center justify-center"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-blue-50 text-[#0055F6] flex items-center justify-center font-extrabold text-lg shrink-0">
            {professionalName.trim().charAt(0).toUpperCase() || "P"}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-extrabold text-slate-900 truncate leading-snug">
            {professionalName}
          </h3>
          <p className="text-xs font-bold text-[#0055F6] truncate mt-0.5">
            {professionalTitle}
          </p>
          <p className="text-xs font-medium text-slate-500 flex items-center gap-1 mt-0.5 min-w-0">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{professionalLocation}</span>
          </p>
        </div>
        <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
      </Link>

      {/* Main Stats Grid & Profile Verification Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left 4 KPI Cards (7 cols) - 2x2 grid on mobile matching Flutter app */}
        <div className="lg:col-span-7 grid grid-cols-2 gap-2.5 sm:gap-3.5">
          {stats.map((stat) => {
            const StatIcon = stat.icon;
            return (
              <Link
                key={stat.title}
                href={stat.href}
                className="group bg-white rounded-2xl p-3 sm:p-5 border border-slate-200/90 shadow-xs hover:border-[#0055F6]/40 transition-colors flex items-center gap-2.5 sm:gap-3.5 min-w-0"
              >
                <div className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 ${stat.iconBg}`}>
                  <StatIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-1.5">
                    <p className="text-base sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-tight truncate">
                      {stat.value}
                    </p>
                    <svg
                      className="hidden sm:block w-3.5 h-3.5 text-slate-400 group-hover:text-[#0055F6] transition-colors shrink-0 mt-1"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </div>
                  <p className="text-[11px] sm:text-xs font-semibold text-slate-500 mt-0.5 truncate">
                    {stat.title}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Right Verified Status Card (5 cols - desktop) */}
        <div className="hidden lg:flex lg:col-span-5 bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs flex-col justify-between space-y-4">
          <div className="space-y-4">
            {/* Top Row: Role + Actual Verification Status Badge */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs font-bold text-slate-600 truncate">
                {professionalRole}
              </span>

              <Link
                href="/professional/verification"
                className={`text-xs font-bold px-3 py-1 rounded-full border transition-colors flex items-center gap-1.5 shrink-0 ${
                  isVerified
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                    : "bg-blue-50 text-[#0055F6] border-blue-100 hover:bg-blue-100"
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{verificationLabel}</span>
              </Link>
            </div>

            {/* Profile Identity Row */}
            <div className="flex items-center gap-3.5">
              <ImageWithSkeleton
                src={photoUrl}
                alt="Avatar"
                fallbackNode={<User className="w-6 h-6 text-slate-400" />}
                containerClassName="relative w-12 h-12 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0 flex items-center justify-center"
                className="w-full h-full object-cover"
              />
              <div className="min-w-0">
                <h3 className="text-base font-bold text-slate-900 truncate">
                  {professionalName}
                </h3>
                <p className="text-xs font-medium text-slate-500 truncate">
                  {professionalTitle} • {professionalLocation}
                </p>
              </div>
            </div>

            {/* Profile Completion Progress */}
            <div className="space-y-1.5 pt-2 border-t border-slate-100">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-600">Profile Completion</span>
                <span className="text-[#0055F6]">{profileStats.percentage}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#0055F6] h-full rounded-full transition-all duration-300"
                  style={{ width: `${profileStats.percentage}%` }}
                />
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <Link
              href="/professional/profile"
              className="font-bold text-[#0055F6] hover:underline flex items-center gap-1"
            >
              <span>Edit Profile</span>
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

      {/* Recommended Jobs Horizontal Carousel (matching mobile app card model) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
            Recommended for you
          </h2>
          <div className="flex items-center gap-2">
            {recommendedJobs.length > 4 && (
              <div className="hidden sm:flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => scrollCarousel("prev")}
                  aria-label="Scroll left"
                  className="w-7 h-7 rounded-full border border-slate-200 bg-white text-slate-600 hover:border-[#0055F6] hover:text-[#0055F6] flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel("next")}
                  aria-label="Scroll right"
                  className="w-7 h-7 rounded-full border border-slate-200 bg-white text-slate-600 hover:border-[#0055F6] hover:text-[#0055F6] flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
            <Link
              href="/professional/jobs"
              className="text-xs font-bold text-[#0055F6] hover:underline flex items-center gap-0.5 shrink-0"
            >
              <span>View all</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {recommendedJobs.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200/90 p-6 text-center text-xs text-slate-400">
            No recommended jobs available right now.
          </div>
        ) : (
          <div className="space-y-2.5">
            <div
              ref={carouselRef}
              onScroll={handleCarouselScroll}
              className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {recommendedJobs.map((job) => {
                const isSaved = savedJobIds.includes(job.id);
                return (
                  <Link
                    key={job.id}
                    href={`/professional/jobs/${job.id}`}
                    className="group w-[260px] sm:w-[272px] lg:w-[calc((100%-42px)/4)] shrink-0 snap-start bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs hover:border-[#0055F6]/40 transition-colors flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#0055F6] flex items-center justify-center shrink-0">
                            <Briefcase className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-[#0055F6] transition-colors">
                              {job.title}
                            </h3>
                            <p className="text-xs text-slate-500 font-medium truncate mt-0.5">
                              {job.company}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => handleToggleSaveJob(job.id, e)}
                          title={isSaved ? "Remove bookmark" : "Save job"}
                          aria-label={isSaved ? "Remove bookmark" : "Save job"}
                          className={`p-1 rounded-lg transition-colors shrink-0 ${
                            isSaved
                              ? "text-[#0055F6] bg-blue-50"
                              : "text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                          }`}
                        >
                          {isSaved ? (
                            <BookmarkCheck className="w-4 h-4" />
                          ) : (
                            <Bookmark className="w-4 h-4" />
                          )}
                        </button>
                      </div>

                      <div className="space-y-1.5 text-xs text-slate-600 font-medium">
                        <div className="flex items-center gap-2 truncate">
                          <Briefcase className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">{job.experience}</span>
                        </div>
                        <div className="flex items-center gap-2 truncate">
                          <IndianRupee className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">{job.salaryRange.replace(/ \/ yr$/, "")}</span>
                        </div>
                        <div className="flex items-center gap-2 truncate">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">{job.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="w-full py-2 px-3 rounded-xl bg-blue-50 group-hover:bg-[#0055F6] text-[#0055F6] group-hover:text-white text-xs font-bold flex items-center justify-center gap-1 transition-colors">
                      <span>View More</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                );
              })}
            </div>

            {recommendedJobs.length > 4 && (
              <div className="flex items-center justify-center gap-1.5">
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    className={`h-1.5 rounded-full transition-all ${
                      activeDot === dot
                        ? "w-4 bg-[#0055F6]"
                        : "w-1.5 bg-slate-300"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Middle Grid: Recommended Projects + Upcoming Deadlines */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
        {/* Recommended Projects (8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-900">Recommended Projects &amp; Retainers</h2>
            <Link
              href="/professional/projects"
              className="text-xs font-bold text-[#0055F6] hover:underline flex items-center gap-1 shrink-0"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {recommendedProjects.length === 0 ? (
            <p className="text-xs text-slate-400 text-center py-6">
              No recommended projects available right now.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 flex-1 flex flex-col justify-between">
              {recommendedProjects.map((p) => (
                <div key={p.id} className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1.5 min-w-0">
                    <span className="block text-[11px] font-bold text-[#0055F6] uppercase tracking-wider leading-none">
                      {p.category}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-1">{p.title}</h3>
                    <p className="text-xs text-slate-500">
                      {p.corporateName || p.company} • Duration: {p.duration}
                    </p>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0">
                    <p className="text-sm font-black text-slate-900">{p.budget}</p>
                    <Link
                      href="/professional/projects"
                      className={getButtonClasses({ variant: "primary", size: "sm", shape: "rounded" })}
                    >
                      Submit Proposal
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming Deadlines Widget (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 flex flex-col gap-3.5">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900">Upcoming Deadlines</h3>
            <Link href="/professional/projects" className="text-xs font-semibold text-[#0055F6] hover:underline">
              Projects
            </Link>
          </div>

          {upcomingDeadlines.length === 0 ? (
            <p className="text-xs text-slate-400 text-center py-4">No upcoming milestones due</p>
          ) : (
            <div className="space-y-2.5 flex-1">
              {upcomingDeadlines.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-800 line-clamp-1 pr-2">{item.company}</span>
                    <span className="font-mono font-bold text-emerald-700 shrink-0">{item.amount}</span>
                  </div>
                  <p className="text-slate-600 font-medium leading-snug line-clamp-1">{item.milestone}</p>
                  <p className="text-[11px] font-semibold text-amber-700">
                    Due: {item.deadline}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Row: Recent Activity Feed */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 space-y-3.5">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <h3 className="text-sm font-bold text-slate-900">Recent Activity</h3>
        </div>

        {recentActivities.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-4">No recent activity yet</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {recentActivities.map((act) => (
              <div key={act.id} className="flex items-start gap-3 text-xs p-3 rounded-xl bg-slate-50/70 border border-slate-100">
                <div className="w-7 h-7 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0055F6] shrink-0 mt-0.5">
                  {act.type === "app" ? <Send className="w-3.5 h-3.5" /> : <IndianRupee className="w-3.5 h-3.5" />}
                </div>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <p className="font-bold text-slate-800 leading-snug line-clamp-1">{act.title}</p>
                  <p className="text-[11px] text-slate-500 truncate">{act.meta}</p>
                </div>
                <span className="text-[11px] text-slate-400 font-mono shrink-0">{act.date}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
