"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
  Pencil,
  Trash2,
  RotateCcw,
} from "@/components/ui/Icons";
import {
  CorporateJob,
  CorporateProfessional,
  loadCorporateJobs,
  saveCorporateJobs,
  loadCorporateProfessionals,
  saveCorporateProfessionals,
  getApplicantsForJob,
  canPostJobOrProject,
} from "@/lib/corporateData";
import { useToast } from "@/components/common/Toast";
import PostJobModal from "@/components/corporate/PostJobModal";
import JobApplicantsModal from "@/components/corporate/JobApplicantsModal";
import CandidateProfileModal from "@/components/corporate/CandidateProfileModal";
import { formatDateDDMMMYYYY, formatRelativeOrDate } from "@/lib/dateUtils";
import {
  useSimulatedLoading,
  useLoadingOnChange,
  useAsyncAction,
} from "@/hooks/useLoading";
import { FILTER_LOAD_MS, SECTION_LOAD_MS } from "@/lib/loading";
import {
  CorporateJobsSkeleton,
  JobCardSkeleton,
} from "@/components/ui/skeleton";
import ActionButton from "@/components/ui/ActionButton";

export default function CorporateJobsPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [jobs, setJobs] = useState<CorporateJob[]>([]);
  const [professionals, setProfessionals] = useState<CorporateProfessional[]>([]);
  const [activeTab, setActiveTab] = useState<"All" | "Active" | "Draft" | "Closed">("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<CorporateJob | null>(null);

  // Applicants modal state
  const [selectedJobForApplicants, setSelectedJobForApplicants] = useState<CorporateJob | null>(null);
  const [inspectCandidate, setInspectCandidate] = useState<CorporateProfessional | null>(null);

  // Undo delete tracking
  const [recentlyDeletedJob, setRecentlyDeletedJob] = useState<CorporateJob | null>(null);
  const [storeReady, setStoreReady] = useState(false);
  const [publishingJobId, setPublishingJobId] = useState<string | null>(null);

  const syncData = () => {
    setJobs(loadCorporateJobs());
    setProfessionals(loadCorporateProfessionals());
    setStoreReady(true);
  };

  useEffect(() => {
    syncData();
    window.addEventListener("counselcore_corporate_updated", syncData);
    return () => window.removeEventListener("counselcore_corporate_updated", syncData);
  }, []);

  const isPageLoading = useSimulatedLoading("corporate-jobs", { ready: storeReady });
  const isTabLoading = useLoadingOnChange([activeTab], SECTION_LOAD_MS, 0);
  const isSearchLoading = useLoadingOnChange([searchQuery], FILTER_LOAD_MS, 250);
  const { run: runPublishDraft, pending: isPublishingDraft } = useAsyncAction(
    async (id: string) => {
      const updated = jobs.map((j) =>
        j.id === id
          ? {
              ...j,
              status: "Active" as const,
              postedAt: `Posted ${formatDateDDMMMYYYY()}`,
            }
          : j
      );
      setJobs(updated);
      saveCorporateJobs(updated);
      setPublishingJobId(null);
      showToast("Job opening published to verified professionals!");
    }
  );

  const handleCreateJob = (newJob: CorporateJob) => {
    const updated = [newJob, ...jobs];
    setJobs(updated);
    saveCorporateJobs(updated);
    showToast(`Job "${newJob.title}" ${newJob.status === "Draft" ? "saved as draft" : "published"}!`);
  };

  const handleUpdateJob = (updatedJob: CorporateJob) => {
    const updated = jobs.map((j) => (j.id === updatedJob.id ? updatedJob : j));
    setJobs(updated);
    saveCorporateJobs(updated);
    showToast(`Job "${updatedJob.title}" updated successfully!`);
    setEditingJob(null);
  };

  const handleDeleteJob = (jobToDelete: CorporateJob) => {
    if (!confirm(`Are you sure you want to delete "${jobToDelete.title}"?`)) return;

    const updated = jobs.filter((j) => j.id !== jobToDelete.id);
    setJobs(updated);
    saveCorporateJobs(updated);
    setRecentlyDeletedJob(jobToDelete);

    showToast(`Job "${jobToDelete.title}" deleted.`);

    // Auto-clear undo state after 5 seconds
    setTimeout(() => {
      setRecentlyDeletedJob((current) => (current?.id === jobToDelete.id ? null : current));
    }, 5000);
  };

  const handleUndoDelete = () => {
    if (!recentlyDeletedJob) return;
    const restored = [recentlyDeletedJob, ...jobs];
    setJobs(restored);
    saveCorporateJobs(restored);
    showToast(`Restored "${recentlyDeletedJob.title}"!`);
    setRecentlyDeletedJob(null);
  };

  const handlePublishDraft = (id: string) => {
    setPublishingJobId(id);
    void runPublishDraft(id);
  };

  const handleCloseJob = (id: string) => {
    const updated = jobs.map((j) =>
      j.id === id ? { ...j, status: "Closed" as const } : j
    );
    setJobs(updated);
    saveCorporateJobs(updated);
    showToast("Job posting marked as closed.");
  };

  const handleToggleShortlist = (id: string) => {
    const updated = professionals.map((p) =>
      p.id === id ? { ...p, shortlisted: !p.shortlisted } : p
    );
    setProfessionals(updated);
    saveCorporateProfessionals(updated);
    const target = updated.find((p) => p.id === id);
    showToast(
      target?.shortlisted
        ? `${target.name} added to Shortlist`
        : `${target?.name} removed from Shortlist`
    );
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

  if (isPageLoading) {
    return <CorporateJobsSkeleton />;
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Undo Notification Banner */}
      {recentlyDeletedJob && (
        <div className="p-3.5 rounded-2xl bg-slate-900 text-white flex items-center justify-between shadow-lg animate-in slide-in-from-top-2">
          <span className="text-xs sm:text-sm font-semibold">
            Job &ldquo;{recentlyDeletedJob.title}&rdquo; deleted.
          </span>
          <button
            type="button"
            onClick={handleUndoDelete}
            className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Undo (5s)</span>
          </button>
        </div>
      )}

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
          onClick={() => {
            const check = canPostJobOrProject("job");
            if (!check.allowed) {
              showToast(
                check.reason || "Upgrade your plan to post more jobs.",
                "error"
              );
              router.push("/corporate/subscriptions");
              return;
            }
            setEditingJob(null);
            setIsPostModalOpen(true);
          }}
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
        {isTabLoading || isSearchLoading ? (
          <>
            <JobCardSkeleton />
            <JobCardSkeleton />
            <JobCardSkeleton />
            <JobCardSkeleton />
          </>
        ) : displayedJobs.length === 0 ? (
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

                  {/* Top-Right: Status Chip + Edit & Delete Action Buttons */}
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                        job.status === "Active"
                          ? "bg-emerald-50 text-emerald-700"
                          : job.status === "Draft"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {job.status}
                    </span>

                    <button
                      type="button"
                      aria-label="Edit Job"
                      title="Edit Job"
                      onClick={() => {
                        setEditingJob(job);
                        setIsPostModalOpen(true);
                      }}
                      className="w-7 h-7 rounded-xl border border-slate-200 hover:border-[#0055F6] hover:bg-blue-50 text-slate-500 hover:text-[#0055F6] flex items-center justify-center transition-all"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      aria-label="Delete Job"
                      title="Delete Job"
                      onClick={() => handleDeleteJob(job)}
                      className="w-7 h-7 rounded-xl border border-slate-200 hover:border-red-300 hover:bg-red-50 text-slate-400 hover:text-red-600 flex items-center justify-center transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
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

              {/* Card Footer */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-extrabold text-slate-900">{job.compensation}</p>
                  <p className="text-[11px] font-medium text-slate-400 mt-0.5 flex items-center gap-1">
                    <span>{formatRelativeOrDate(job.postedAt)}</span>
                    <span>•</span>
                    <button
                      type="button"
                      onClick={() => setSelectedJobForApplicants(job)}
                      className="font-bold text-[#0055F6] hover:underline cursor-pointer"
                    >
                      {job.applicantsCount} applicants
                    </button>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {job.status === "Draft" && (
                    <ActionButton
                      type="button"
                      pending={isPublishingDraft && publishingJobId === job.id}
                      pendingLabel="Publishing..."
                      onClick={() => handlePublishDraft(job.id)}
                      className="px-3.5 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 transition-all disabled:opacity-80"
                    >
                      <FileEdit className="w-3.5 h-3.5" />
                      <span>Publish</span>
                    </ActionButton>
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

      {/* Post / Edit Job Modal */}
      <PostJobModal
        isOpen={isPostModalOpen}
        onClose={() => {
          setIsPostModalOpen(false);
          setEditingJob(null);
        }}
        onCreateJob={handleCreateJob}
        onUpdateJob={handleUpdateJob}
        jobToEdit={editingJob}
      />

      {/* Job Applicants Modal */}
      {selectedJobForApplicants && (
        <JobApplicantsModal
          isOpen={Boolean(selectedJobForApplicants)}
          onClose={() => setSelectedJobForApplicants(null)}
          job={selectedJobForApplicants}
          applicants={getApplicantsForJob(selectedJobForApplicants.id, professionals)}
          onViewProfile={(cand) => setInspectCandidate(cand)}
          onToggleShortlist={handleToggleShortlist}
        />
      )}

      {/* Candidate Profile Popup */}
      <CandidateProfileModal
        professional={inspectCandidate}
        isOpen={Boolean(inspectCandidate)}
        onClose={() => setInspectCandidate(null)}
        onToggleShortlist={handleToggleShortlist}
        showMatchScore={true}
      />
    </div>
  );
}
