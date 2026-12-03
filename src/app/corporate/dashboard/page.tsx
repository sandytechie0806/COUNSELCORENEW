"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  Bookmark,
  Calendar,
  Search,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Plus,
  UserSearch,
  BarChart3,
  FilePlus2,
  FileText,
  Filter,
  MoreHorizontal,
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
import CandidateProfileModal from "@/components/corporate/CandidateProfileModal";
import PostProjectModal from "@/components/corporate/PostProjectModal";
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
  const verifiedShortlistedCount = shortlistedList.filter((p) => p.verified).length;
  const interviewsCount = shortlistedList.filter(
    (p) => p.shortlistStatus === "Interview Scheduled"
  ).length;

  const stats = [
    {
      title: "Active Projects",
      value: activeProjectsList.length.toString().padStart(2, "0"),
      icon: Briefcase,
      href: "/corporate/projects",
    },
    {
      title: "Shortlisted Candidates",
      value: shortlistedList.length.toString().padStart(2, "0"),
      icon: Bookmark,
      href: "/corporate/shortlisted",
    },
    {
      title: "Upcoming Interviews",
      value: interviewsCount.toString().padStart(2, "0"),
      icon: Calendar,
      href: "/corporate/shortlisted",
    },
  ];

  if (isPageLoading) {
    return <CorporateDashboardSkeleton />;
  }

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/70">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Enterprise Talent Hub
          </h1>
          <p className="text-slate-500 text-sm sm:text-base mt-1 font-medium">
            Operational overview for legal recruitment and project tracking.
          </p>
        </div>

        <div className="relative shrink-0">
          <button
            type="button"
            onClick={() => setShowPostDropdown((prev) => !prev)}
            className="px-5 py-2.5 rounded-full bg-[#0055F6] hover:bg-[#0047D4] active:scale-95 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md shadow-blue-500/25 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Post</span>
            <ChevronDown className="w-4 h-4" />
          </button>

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
              className="group bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-xs hover:shadow-lg hover:border-[#0055F6]/30 transition-all duration-200 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="w-11 h-11 rounded-2xl bg-blue-50/80 text-[#0055F6] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" strokeWidth={2.2} />
                </div>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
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
      <div className="relative overflow-hidden rounded-3xl bg-[#0F5DF5] p-6 sm:p-8 text-white shadow-xl shadow-blue-600/20">
        <div className="relative z-10 max-w-4xl space-y-3">
          <h2 className="text-xl sm:text-2xl font-black tracking-tight">
            Find Professionals
          </h2>
          <p className="text-xs sm:text-sm text-blue-100 font-medium leading-relaxed max-w-2xl">
            Find your next legal expert using natural language queries. Example:{" "}
            <span className="text-white font-semibold italic">
              &ldquo;Need a maritime lawyer with experience in South Asian trade disputes.&rdquo;
            </span>
          </p>

          <form
            onSubmit={handleSemanticSearch}
            className="pt-2 flex flex-col sm:flex-row gap-2.5 sm:gap-3"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-blue-100 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={semanticQuery}
                onChange={(e) => setSemanticQuery(e.target.value)}
                placeholder="Describe the expertise, jurisdiction, or years of experience you need..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white/15 border border-white/25 text-white placeholder-blue-100/80 text-sm focus:outline-none focus:bg-white/20 focus:border-white transition-all"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 rounded-2xl bg-white text-[#0055F6] hover:bg-blue-50 active:scale-95 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all shrink-0"
            >
              <span>Search Experts</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Middle 2-Column Section: Recent Shortlisted Candidates + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Shortlisted Candidates */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Recent Shortlisted Candidates
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Top-matched verified legal &amp; finance experts
              </p>
            </div>
            <Link
              href="/corporate/shortlisted"
              className="text-xs sm:text-sm font-bold text-[#0055F6] hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {shortlistedList.slice(0, 2).map((cand) => {
              const initials = cand.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2);
              return (
                <div
                  key={cand.id}
                  className="p-4 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-[#0055F6]/30 hover:shadow-md transition-all flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0055F6] to-[#003EA8] text-white font-black text-sm flex items-center justify-center shrink-0">
                      {initials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <h3 className="font-bold text-slate-900 text-sm truncate">
                          {cand.name}
                        </h3>
                      </div>
                      <p className="text-xs font-medium text-slate-500 truncate mt-0.5">
                        {cand.title}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        <span className="px-2 py-0.5 rounded-lg bg-white border border-slate-200 text-[11px] font-bold text-slate-700">
                          {cand.experienceYears}+ Years Exp.
                        </span>
                        <span className="px-2 py-0.5 rounded-lg bg-blue-50 text-[#0055F6] text-[11px] font-bold">
                          {cand.skills[0]}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedCandidate(cand)}
                    className="w-full py-2 rounded-xl bg-[#0055F6] hover:bg-[#0047D4] text-white text-xs font-bold transition-all"
                  >
                    View Profile
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">Quick Actions</h2>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Fast workflows for enterprise hiring
            </p>
          </div>

          <div className="space-y-2.5">
            <button
              onClick={openPostJobWithCheck}
              className="w-full flex items-center justify-between p-3.5 rounded-2xl border border-slate-100 bg-slate-50/70 hover:bg-blue-50/70 hover:border-blue-200 transition-all group text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white text-[#0055F6] border border-slate-200/70 flex items-center justify-center shadow-2xs">
                  <FileText className="w-4 h-4" />
                </div>
                <span className="text-sm font-bold text-slate-800 group-hover:text-[#0055F6]">
                  Post a Job
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#0055F6]" />
            </button>

            <button
              onClick={openPostProjectWithCheck}
              className="w-full flex items-center justify-between p-3.5 rounded-2xl border border-slate-100 bg-slate-50/70 hover:bg-blue-50/70 hover:border-blue-200 transition-all group text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white text-[#0055F6] border border-slate-200/70 flex items-center justify-center shadow-2xs">
                  <FilePlus2 className="w-4 h-4" />
                </div>
                <span className="text-sm font-bold text-slate-800 group-hover:text-[#0055F6]">
                  Post a Project
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#0055F6]" />
            </button>

            <Link
              href="/corporate/search"
              className="w-full flex items-center justify-between p-3.5 rounded-2xl border border-slate-100 bg-slate-50/70 hover:bg-blue-50/70 hover:border-blue-200 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white text-[#0055F6] border border-slate-200/70 flex items-center justify-center shadow-2xs">
                  <UserSearch className="w-4 h-4" />
                </div>
                <span className="text-sm font-bold text-slate-800 group-hover:text-[#0055F6]">
                  Search Professionals
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#0055F6]" />
            </Link>

            <Link
              href="/corporate/reports"
              className="w-full flex items-center justify-between p-3.5 rounded-2xl border border-slate-100 bg-slate-50/70 hover:bg-blue-50/70 hover:border-blue-200 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white text-[#0055F6] border border-slate-200/70 flex items-center justify-center shadow-2xs">
                  <BarChart3 className="w-4 h-4" />
                </div>
                <span className="text-sm font-bold text-slate-800 group-hover:text-[#0055F6]">
                  View Reports
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#0055F6]" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Table: Active Project Postings */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">Active Project Postings</h2>
            <p className="text-xs text-slate-500 font-medium">
              Live engagements currently accepting or reviewing proposals
            </p>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-50 p-1 rounded-full border border-slate-200/80 self-start sm:self-auto">
            <Filter className="w-3.5 h-3.5 text-slate-400 ml-2" />
            {(["All", "Active", "Reviewing"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setStatusFilter(tab)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  statusFilter === tab
                    ? "bg-[#0055F6] text-white shadow-xs"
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
                    <td className="py-4 pr-4">
                      <p className="font-bold text-slate-900">{proj.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {proj.category} • {proj.postedAt}
                      </p>
                    </td>
                    <td className="py-4 px-4">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-[#0055F6] text-xs font-bold">
                        <span>{proj.proposalsCount}</span>
                        <span className="text-[11px] font-medium text-blue-600">received</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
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
                    <td className="py-4 px-4 font-bold text-slate-800">{proj.budgetRange}</td>
                    <td className="py-4 pl-4 text-right">
                      <Link
                        href="/corporate/projects"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-[#0055F6] hover:text-[#0055F6] text-xs font-bold text-slate-700 transition-all"
                      >
                        <span>Manage</span>
                        <MoreHorizontal className="w-3.5 h-3.5" />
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
