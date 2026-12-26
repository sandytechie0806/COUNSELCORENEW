"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  Search,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Plus,
  UserSearch,
  BarChart3,
  FilePlus2,
  FileText,
} from "@/components/ui/Icons";
import {
  CorporateProfessional,
  CorporateProject,
  CorporateJob,
  loadCorporateProfessionals,
  saveCorporateProfessionals,
  loadCorporateProjects,
  saveCorporateProjects,
  loadCorporateJobs,
  saveCorporateJobs,
  canPostJobOrProject,
} from "@/lib/corporateData";
import { useToast } from "@/components/common/Toast";
import Button from "@/components/ui/Button";
import CandidateProfileModal from "@/components/corporate/CandidateProfileModal";
import PostProjectModal from "@/components/corporate/PostProjectModal";

function ProjectsKpiIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M13 8V6.5A2.5 2.5 0 0 1 15.5 4h5A2.5 2.5 0 0 1 23 6.5V8"
        stroke="#2563EB"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <rect x="4" y="8" width="28" height="22" rx="4.5" fill="#3B82F6" />
      <path d="M18 8h9.5A4.5 4.5 0 0 1 32 12.5v13a4.5 4.5 0 0 1-4.5 4.5H18V8Z" fill="#2563EB" />
      <path
        d="M4 16.2c4.5 2 9.2 3 14 3s9.5-1 14-3v2.3c-4.5 2-9.2 3-14 3s-9.5-1-14-3v-2.3Z"
        fill="#DBEAFE"
      />
      <path
        d="M15.4 16.2h5.2v4a2.6 2.6 0 0 1-5.2 0v-4Z"
        fill="#EFF6FF"
      />
      <rect x="16.8" y="17.5" width="2.4" height="3.2" rx="1.1" fill="#2563EB" />
    </svg>
  );
}

function ShortlistedKpiIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M9 6.5A3.5 3.5 0 0 1 12.5 3h11A3.5 3.5 0 0 1 27 6.5v25.2a1.2 1.2 0 0 1-1.9.95L18 27.3l-7.1 5.35A1.2 1.2 0 0 1 9 31.7V6.5Z"
        fill="#3B82F6"
      />
      <path
        d="M18 3h5.5A3.5 3.5 0 0 1 27 6.5v25.2a1.2 1.2 0 0 1-1.9.95L18 27.3V3Z"
        fill="#2563EB"
      />
      <rect x="11.5" y="6.2" width="1.9" height="2.4" rx="0.95" fill="#EFF6FF" />
      <rect x="11.5" y="10.4" width="1.9" height="16.8" rx="0.95" fill="#EFF6FF" />
      <rect x="22.6" y="6.2" width="1.9" height="16.8" rx="0.95" fill="#EFF6FF" />
      <rect x="22.6" y="24.8" width="1.9" height="2.4" rx="0.95" fill="#EFF6FF" />
    </svg>
  );
}

function InterviewsKpiIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="6" width="28" height="26" rx="4.5" fill="#3B82F6" />
      <path d="M18 6h9.5A4.5 4.5 0 0 1 32 10.5v17a4.5 4.5 0 0 1-4.5 4.5H18V6Z" fill="#2563EB" />
      <rect x="7" y="9.2" width="22" height="5.2" rx="1.5" fill="#EFF6FF" />
      <rect x="11" y="3.5" width="2.8" height="5.5" rx="1.4" fill="#2563EB" />
      <rect x="22.2" y="3.5" width="2.8" height="5.5" rx="1.4" fill="#2563EB" />
      <rect x="15.8" y="18.2" width="4.4" height="2.3" rx="1.15" fill="#EFF6FF" />
      <rect x="22.6" y="18.2" width="4.4" height="2.3" rx="1.15" fill="#EFF6FF" />
      <rect x="9" y="22.3" width="4.4" height="2.3" rx="1.15" fill="#EFF6FF" />
      <rect x="15.8" y="22.3" width="4.4" height="2.3" rx="1.15" fill="#EFF6FF" />
      <rect x="22.6" y="22.3" width="4.4" height="2.3" rx="1.15" fill="#EFF6FF" />
      <rect x="9" y="26.4" width="4.4" height="2.3" rx="1.15" fill="#EFF6FF" />
      <rect x="15.8" y="26.4" width="4.4" height="2.3" rx="1.15" fill="#EFF6FF" />
    </svg>
  );
}
import PostJobModal from "@/components/corporate/PostJobModal";
import { useSimulatedLoading, useLoadingOnChange } from "@/hooks/useLoading";
import { FILTER_LOAD_MS } from "@/lib/loading";
import { CorporateDashboardSkeleton, TableSkeleton } from "@/components/ui/skeleton";

export default function CorporateDashboardPage() {
  const router = useRouter();
  const { showToast } = useToast();

  const [professionals, setProfessionals] = useState<CorporateProfessional[]>([]);
  const [projects, setProjects] = useState<CorporateProject[]>([]);
  const [jobs, setJobs] = useState<CorporateJob[]>([]);
  const [semanticQuery, setSemanticQuery] = useState("");
  const [selectedCandidate, setSelectedCandidate] = useState<CorporateProfessional | null>(null);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [isPostJobModalOpen, setIsPostJobModalOpen] = useState(false);
  const [showPostDropdown, setShowPostDropdown] = useState(false);
  const [statusFilter, setStatusFilter] = useState<"All" | "Active" | "Reviewing">("All");
  const [storeReady, setStoreReady] = useState(false);

  const syncData = () => {
    setProfessionals(loadCorporateProfessionals());
    setProjects(loadCorporateProjects());
    setJobs(loadCorporateJobs());
    setStoreReady(true);
  };

  useEffect(() => {
    syncData();
    window.addEventListener("counselcore_corporate_updated", syncData);
    return () => window.removeEventListener("counselcore_corporate_updated", syncData);
  }, []);

  const isPageLoading = useSimulatedLoading("corporate-dashboard", { ready: storeReady });
  const isTableFiltering = useLoadingOnChange([statusFilter], FILTER_LOAD_MS, 0);

  const handleSemanticSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = semanticQuery.trim();
    router.push(q ? `/corporate/search?q=${encodeURIComponent(q)}` : "/corporate/search");
  };

  const handleToggleShortlist = (id: string) => {
    const updated = professionals.map((p) =>
      p.id === id ? { ...p, shortlisted: !p.shortlisted } : p
    );
    setProfessionals(updated);
    saveCorporateProfessionals(updated);
    if (selectedCandidate?.id === id) {
      setSelectedCandidate({ ...selectedCandidate, shortlisted: !selectedCandidate.shortlisted });
    }
    const target = updated.find((p) => p.id === id);
    showToast(
      target?.shortlisted
        ? `${target.name} added to Shortlisted Candidates`
        : `${target?.name} removed from Shortlist`
    );
  };

  const handleCreateProject = (newProj: CorporateProject) => {
    const updated = [newProj, ...projects];
    setProjects(updated);
    saveCorporateProjects(updated);
    showToast(`Project "${newProj.title}" ${newProj.status === "Draft" ? "saved as draft" : "published"}!`);
  };

  const handleCreateJob = (newJob: CorporateJob) => {
    const updated = [newJob, ...jobs];
    setJobs(updated);
    saveCorporateJobs(updated);
    showToast(`Job "${newJob.title}" ${newJob.status === "Draft" ? "saved as draft" : "published"}!`);
  };

  const openPostJobWithCheck = () => {
    const check = canPostJobOrProject("job");
    if (!check.allowed) {
      showToast(check.reason || "Upgrade your subscription plan to post more jobs.", "error");
      router.push("/corporate/subscriptions");
      return;
    }
    setIsPostJobModalOpen(true);
  };

  const openPostProjectWithCheck = () => {
    const check = canPostJobOrProject("project");
    if (!check.allowed) {
      showToast(check.reason || "Upgrade to Standard plan to unlock Project Posting.", "error");
      router.push("/corporate/subscriptions");
      return;
    }
    setIsPostModalOpen(true);
  };

  const activeProjectsList = projects.filter(
    (p) => p.status === "Active" || p.status === "Reviewing"
  );
  const filteredProjects =
    statusFilter === "All"
      ? activeProjectsList
      : activeProjectsList.filter((p) => p.status === statusFilter);

  const shortlistedList = professionals.filter((p) => p.shortlisted);
  const interviewsCount = shortlistedList.filter(
    (p) => p.shortlistStatus === "Interview Scheduled"
  ).length;

  const stats = [
    {
      title: "Active Projects",
      value: String(activeProjectsList.length).padStart(2, "0"),
      icon: ProjectsKpiIcon,
      href: "/corporate/projects",
    },
    {
      title: "Shortlisted Candidates",
      value: String(shortlistedList.length).padStart(2, "0"),
      icon: ShortlistedKpiIcon,
      href: "/corporate/shortlisted",
    },
    {
      title: "Upcoming Interviews",
      value: String(interviewsCount).padStart(2, "0"),
      icon: InterviewsKpiIcon,
      href: "/corporate/shortlisted",
    },
  ];

  if (isPageLoading) {
    return <CorporateDashboardSkeleton />;
  }

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-200/70">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Enterprise Talent Hub
          </h1>
          <p className="text-slate-500 text-sm mt-1 font-medium">
            Recruitment and legal project overview.
          </p>
        </div>

        <div className="relative shrink-0">
          <Button
            variant="primary"
            size="md"
            shape="pill"
            leftIcon={<Plus />}
            rightIcon={<ChevronDown />}
            onClick={() => setShowPostDropdown((prev) => !prev)}
          >
            Post
          </Button>

          {showPostDropdown && (
            <div
              onMouseLeave={() => setShowPostDropdown(false)}
              className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 py-1.5 z-30 animate-in fade-in slide-in-from-top-2"
            >
              <button
                type="button"
                onClick={() => {
                  setShowPostDropdown(false);
                  openPostJobWithCheck();
                }}
                className="w-full px-4 py-2.5 text-left text-xs sm:text-sm font-bold text-slate-700 hover:bg-blue-50 hover:text-[#0055F6] flex items-center gap-2.5 transition-colors"
              >
                <FileText className="w-4 h-4 text-[#0055F6]" />
                <span>Post a Job</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowPostDropdown(false);
                  openPostProjectWithCheck();
                }}
                className="w-full px-4 py-2.5 text-left text-xs sm:text-sm font-bold text-slate-700 hover:bg-blue-50 hover:text-[#0055F6] flex items-center gap-2.5 transition-colors"
              >
                <Briefcase className="w-4 h-4 text-[#0055F6]" />
                <span>Post a Project</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 3 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.title}
              href={stat.href}
              className="group bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs hover:border-[#0055F6]/40 transition-colors flex flex-col justify-between"
            >
              <div className="flex items-start justify-between gap-2 mb-4">
                <div className="w-9 h-9 flex items-center justify-start shrink-0">
                  <Icon className="w-8 h-8" />
                </div>
                <svg
                  className="w-4 h-4 text-slate-400 group-hover:text-[#0055F6] transition-colors shrink-0"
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
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {stat.title}
                </p>
                <p className="text-3xl font-black text-slate-900 tracking-tight mt-1">
                  {stat.value}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Semantic Search Banner */}
      <div className="rounded-3xl bg-[#0F5DF5] p-6 sm:p-7 text-white">
        <div className="w-full space-y-3.5">
          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              Find the Professionals
            </h2>
            <p className="text-xs sm:text-sm text-blue-100 leading-relaxed max-w-2xl">
              Discover legal professionals based on expertise, experience, and your business requirements. Connect with the right talent for your legal needs.
            </p>
          </div>

          <form
            onSubmit={handleSemanticSearch}
            className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 pt-1"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-blue-100 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={semanticQuery}
                onChange={(e) => setSemanticQuery(e.target.value)}
                placeholder="Describe the expertise, jurisdiction, or years of experience you need..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white/15 border border-white/25 text-white placeholder-blue-100/80 text-sm focus:outline-none focus:bg-white/20 focus:border-white transition-colors"
              />
            </div>
            <Button
              type="submit"
              variant="outline"
              size="lg"
              shape="rounded"
              rightIcon={<ArrowRight />}
              className="bg-white! text-[#0055F6]! hover:bg-blue-50! border-transparent! shrink-0"
            >
              Search Experts
            </Button>
          </form>
        </div>
      </div>

      {/* Middle 2-Column Section: Recent Shortlisted Candidates + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-start">
        {/* Recent Shortlisted Candidates */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-slate-900">
              Recent Shortlisted Candidates
            </h2>
            <Link
              href="/corporate/shortlisted"
              className="text-xs sm:text-sm font-bold text-[#0055F6] hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {shortlistedList.length === 0 ? (
            <div className="p-6 rounded-2xl border border-dashed border-slate-200 text-center text-xs font-medium text-slate-500">
              No candidates shortlisted yet. Search professionals to shortlist experts.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {shortlistedList.slice(0, 4).map((cand) => {
                const initials = cand.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2);
                return (
                  <div
                    key={cand.id}
                    className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/50 hover:bg-white hover:border-[#0055F6]/30 transition-colors flex flex-col justify-between gap-3.5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-[#0055F6] text-white font-black text-sm flex items-center justify-center shrink-0">
                        {initials}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-bold text-slate-900 text-sm truncate">
                          {cand.name}
                        </h3>
                        <p className="text-xs font-medium text-slate-500 truncate mt-0.5">
                          {cand.title} • {cand.experienceYears}+ yrs
                        </p>
                      </div>
                    </div>

                    <Button
                      variant="primary"
                      size="sm"
                      shape="rounded"
                      fullWidth
                      onClick={() => setSelectedCandidate(cand)}
                    >
                      View Profile
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-4">
          <h2 className="text-lg font-extrabold text-slate-900">Quick Actions</h2>

          <div className="space-y-2">
            <button
              onClick={openPostJobWithCheck}
              className="w-full flex items-center gap-3 p-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 hover:bg-blue-50/60 hover:border-blue-200 transition-colors group text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-white text-[#0055F6] border border-slate-200/70 flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <span className="text-sm font-bold text-slate-800 group-hover:text-[#0055F6]">
                Post a Job
              </span>
            </button>

            <button
              onClick={openPostProjectWithCheck}
              className="w-full flex items-center gap-3 p-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 hover:bg-blue-50/60 hover:border-blue-200 transition-colors group text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-white text-[#0055F6] border border-slate-200/70 flex items-center justify-center shrink-0">
                <FilePlus2 className="w-4 h-4" />
              </div>
              <span className="text-sm font-bold text-slate-800 group-hover:text-[#0055F6]">
                Post a Project
              </span>
            </button>

            <Link
              href="/corporate/search"
              className="w-full flex items-center gap-3 p-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 hover:bg-blue-50/60 hover:border-blue-200 transition-colors group"
            >
              <div className="w-8 h-8 rounded-xl bg-white text-[#0055F6] border border-slate-200/70 flex items-center justify-center shrink-0">
                <UserSearch className="w-4 h-4" />
              </div>
              <span className="text-sm font-bold text-slate-800 group-hover:text-[#0055F6]">
                Search Professionals
              </span>
            </Link>

            <Link
              href="/corporate/reports"
              className="w-full flex items-center gap-3 p-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 hover:bg-blue-50/60 hover:border-blue-200 transition-colors group"
            >
              <div className="w-8 h-8 rounded-xl bg-white text-[#0055F6] border border-slate-200/70 flex items-center justify-center shrink-0">
                <BarChart3 className="w-4 h-4" />
              </div>
              <span className="text-sm font-bold text-slate-800 group-hover:text-[#0055F6]">
                View Reports
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Table: Active Project Postings */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-slate-900">Active Project Postings</h2>

          <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-full border border-slate-200/80 self-start sm:self-auto">
            {(["All", "Active", "Reviewing"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setStatusFilter(tab)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                  statusFilter === tab
                    ? "bg-[#0055F6] text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          {isTableFiltering ? (
            <TableSkeleton rows={3} cols={5} />
          ) : filteredProjects.length === 0 ? (
            <div className="p-6 rounded-2xl border border-dashed border-slate-200 text-center text-xs font-medium text-slate-500">
              No project postings match the selected status filter.
            </div>
          ) : (
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <th className="py-3 pr-4">Project Title</th>
                  <th className="py-3 px-4">Proposals</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Budget Range</th>
                  <th className="py-3 pl-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredProjects.map((proj) => (
                  <tr key={proj.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 pr-4">
                      <p className="font-bold text-slate-900">{proj.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {proj.category} • {proj.postedAt}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-xs font-bold text-slate-700">
                      {proj.proposalsCount} proposals
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold border ${
                          proj.status === "Active"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-amber-50 text-amber-700 border-amber-200"
                        }`}
                      >
                        {proj.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-800">{proj.budgetRange}</td>
                    <td className="py-3.5 pl-4 text-right">
                      <Link
                        href="/corporate/projects"
                        className="inline-flex items-center px-3 py-1.5 rounded-xl border border-slate-200 hover:border-[#0055F6] hover:text-[#0055F6] text-xs font-bold text-slate-700 transition-colors"
                      >
                        Manage
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Modals */}
      <CandidateProfileModal
        professional={selectedCandidate}
        isOpen={!!selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
        onToggleShortlist={handleToggleShortlist}
        onScheduleInterview={(cand) =>
          showToast(`Interview invite sent to ${cand.name}!`)
        }
      />

      <PostProjectModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        onCreateProject={handleCreateProject}
      />

      <PostJobModal
        isOpen={isPostJobModalOpen}
        onClose={() => setIsPostJobModalOpen(false)}
        onCreateJob={handleCreateJob}
      />
    </div>
  );
}
