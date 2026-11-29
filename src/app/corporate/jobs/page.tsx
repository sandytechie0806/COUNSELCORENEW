"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Briefcase,
  FileText,
  CheckCircle2,
  Plus,
  Users,
  MapPin,
  Search,
  ChevronRight,
  FileEdit,
} from "@/components/ui/Icons";
import {
  CorporateJob,
  loadCorporateJobs,
  saveCorporateJobs,
} from "@/lib/corporateData";
import { useToast } from "@/components/common/Toast";
import PostJobModal from "@/components/corporate/PostJobModal";

export default function CorporateJobsPage() {
  const { showToast } = useToast();
  const [jobs, setJobs] = useState<CorporateJob[]>([]);
  const [activeTab, setActiveTab] = useState<"All" | "Active" | "Draft" | "Closed">("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  const syncJobs = () => {
    setJobs(loadCorporateJobs());
  };

  useEffect(() => {
    syncJobs();
    window.addEventListener("counselcore_corporate_updated", syncJobs);
    return () => window.removeEventListener("counselcore_corporate_updated", syncJobs);
  }, []);

  const handleCreateJob = (newJob: CorporateJob) => {
    const updated = [newJob, ...jobs];
    setJobs(updated);
    saveCorporateJobs(updated);
    showToast(`Job "${newJob.title}" ${newJob.status === "Draft" ? "saved as draft" : "published"}!`);
  };

  const handlePublishDraft = (id: string) => {
    const updated = jobs.map((j) =>
      j.id === id ? { ...j, status: "Active" as const, postedAt: "Posted just now" } : j
    );
    setJobs(updated);
    saveCorporateJobs(updated);
    showToast("Job opening published to verified professionals!");
  };

  const handleCloseJob = (id: string) => {
    const updated = jobs.map((j) =>
      j.id === id ? { ...j, status: "Closed" as const } : j
    );
    setJobs(updated);
    saveCorporateJobs(updated);
    showToast("Job posting marked as closed.");
  };

  const displayedJobs = jobs.filter((job) => {
    if (activeTab !== "All" && job.status !== activeTab) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      return (
        job.title.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const activeCount = jobs.filter((j) => j.status === "Active").length;
  const draftCount = jobs.filter((j) => j.status === "Draft").length;
  const closedCount = jobs.filter((j) => j.status === "Closed").length;
  const totalApplicants = jobs.reduce((sum, j) => sum + j.applicantsCount, 0);

  const kpis = [
    {
      label: "Total Job Postings",
      value: jobs.length.toString().padStart(2, "0"),
      tag: `${activeCount} live`,
      icon: Briefcase,
    },
    {
      label: "Active Openings",
      value: activeCount.toString().padStart(2, "0"),
      tag: "Accepting applicants",
      icon: FileText,
    },
    {
      label: "Total Applicants",
      value: totalApplicants.toString().padStart(2, "0"),
      tag: "Across all roles",
      icon: Users,
    },
    {
      label: "Drafts & Closed",
      value: (draftCount + closedCount).toString().padStart(2, "0"),
      tag: `${draftCount} drafts`,
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/70">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Job Postings
          </h1>
          <p className="text-slate-500 text-sm sm:text-base mt-1 font-medium">
            Publish permanent, contract, and retainer roles for accredited legal &amp; finance talent.
          </p>
        </div>

        <button
          onClick={() => setIsPostModalOpen(true)}
          className="px-5 py-2.5 rounded-full bg-[#0055F6] hover:bg-[#0047D4] active:scale-95 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md shadow-blue-500/25 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Post a Job</span>
        </button>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-50/80 text-[#0055F6] flex items-center justify-center">
                  <Icon className="w-5 h-5" strokeWidth={2.2} />
                </div>
                <span className="text-[11px] font-bold text-[#0055F6] bg-blue-50 px-2.5 py-0.5 rounded-full">
                  {kpi.tag}
                </span>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {kpi.label}
                </p>
                <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                  {kpi.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filter Tabs + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 bg-white p-1.5 rounded-full border border-slate-200/80 w-fit">
          {(["All", "Active", "Draft", "Closed"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeTab === tab
                  ? "bg-[#0055F6] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter jobs by title, location..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-slate-200/80 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0055F6]"
          />
        </div>
      </div>

      {/* Job Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {displayedJobs.length === 0 ? (
          <div className="lg:col-span-2 bg-white rounded-3xl p-12 border border-slate-100 text-center space-y-3">
            <Briefcase className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-800">No job postings found</h3>
            <p className="text-xs text-slate-500">
              Try switching tabs or post a new job opening to attract verified counsel.
            </p>
          </div>
        ) : (
          displayedJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs hover:shadow-md hover:border-[#0055F6]/30 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      {job.id} • {job.department}
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900 mt-0.5">
                      {job.title}
                    </h3>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                      job.status === "Active"
                        ? "bg-emerald-50 text-emerald-700"
                        : job.status === "Draft"
                        ? "bg-amber-50 text-amber-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {job.status}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                  {job.description}
                </p>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/70 font-semibold text-slate-700">
                    {job.employmentType}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-[#0055F6] font-bold">
                    {job.workMode}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/70 font-semibold text-slate-700">
                    {job.experienceLevel}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/70 font-semibold text-slate-700">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    {job.location}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-extrabold text-slate-900">{job.compensation}</p>
                  <p className="text-[11px] font-medium text-slate-400">
                    {job.postedAt} • {job.applicantsCount} applicants
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {job.status === "Draft" && (
                    <button
                      onClick={() => handlePublishDraft(job.id)}
                      className="px-3.5 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 transition-all"
                    >
                      <FileEdit className="w-3.5 h-3.5" />
                      <span>Publish</span>
                    </button>
                  )}
                  {job.status === "Active" && (
                    <button
                      onClick={() => handleCloseJob(job.id)}
                      className="px-3.5 py-1.5 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold transition-all"
                    >
                      Close Role
                    </button>
                  )}
                  <Link
                    href="/corporate/search"
                    className="px-4 py-1.5 rounded-full bg-[#0055F6] hover:bg-[#0047D4] text-white text-xs font-bold flex items-center gap-1 transition-all"
                  >
                    <span>Find Matches</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <PostJobModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        onCreateJob={handleCreateJob}
      />
    </div>
  );
}
