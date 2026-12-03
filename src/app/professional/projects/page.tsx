"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Calendar,
  Building2,
  Clock,
  Search,
  Filter,
  CheckCircle2,
  Briefcase,
  Layers,
  ArrowRight,
  Upload,
  FileCheck2,
  AlertCircle,
  Plus,
  Trash2,
  Check,
  DollarSign,
  ChevronRight,
  Send,
} from "@/components/ui/Icons";
import { Project, ActiveEngagement } from "@/data/mock";
import {
  getProjects,
  getActiveEngagements,
  getApplications,
  addApplication,
  getUserProfile,
  getSession,
} from "@/lib/mockStore";
import { useToast } from "@/components/ui/Toast";
import Modal from "@/components/ui/Modal";
import EmptyState from "@/components/ui/EmptyState";
import PageHeader from "@/components/ui/PageHeader";
import StatusBadge from "@/components/ui/StatusBadge";
import {
  useSimulatedLoading,
  useLoadingOnChange,
  useAsyncAction,
} from "@/hooks/useLoading";
import { FILTER_LOAD_MS, SECTION_LOAD_MS } from "@/lib/loading";
import {
  ProfessionalProjectsSkeleton,
  ProfessionalProjectsBodySkeleton,
  ProjectCardSkeleton,
} from "@/components/ui/skeleton";
import ActionButton from "@/components/ui/ActionButton";

export default function ProfessionalProjectsPage() {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<"browse" | "my-projects">("browse");

  // Browse Projects state
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeEngagements, setActiveEngagements] = useState<ActiveEngagement[]>([]);
  const [appliedProjectIds, setAppliedProjectIds] = useState<string[]>([]);

  // Search & Filters for Browse
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPracticeArea, setSelectedPracticeArea] = useState("");
  const [selectedDuration, setSelectedDuration] = useState("");
  const [selectedBudgetRange, setSelectedBudgetRange] = useState("");

  // Submit Proposal Modal state
  const [selectedProjectForProposal, setSelectedProjectForProposal] = useState<Project | null>(null);
  const [proposedAmount, setProposedAmount] = useState("");
  const [proposedDuration, setProposedDuration] = useState("");
  const [proposalNote, setProposalNote] = useState("");
  const [milestones, setMilestones] = useState<{ title: string; amount: string }[]>([
    { title: "Inception & Discovery Review", amount: "" },
    { title: "Final Deliverable & Board Presentation", amount: "" },
  ]);

  // Deliverable Upload Modal state (for My Projects)
  const [uploadDeliverableModalEng, setUploadDeliverableModalEng] = useState<ActiveEngagement | null>(null);
  const [deliverableFile, setDeliverableFile] = useState<File | null>(null);
  const [deliverableNote, setDeliverableNote] = useState("");
  const [storeReady, setStoreReady] = useState(false);

  useEffect(() => {
    function loadData() {
      setProjects(getProjects());
      setActiveEngagements(getActiveEngagements());
      const apps = getApplications().filter((a) => a.type === "project");
      setAppliedProjectIds(apps.map((a) => a.listingId));
      setStoreReady(true);
    }
    loadData();
    window.addEventListener("counselcore_store_updated", loadData);
    return () => window.removeEventListener("counselcore_store_updated", loadData);
  }, []);

  const isPageLoading = useSimulatedLoading("professional-projects", {
    ready: storeReady,
  });
  const isTabLoading = useLoadingOnChange([activeTab], SECTION_LOAD_MS, 0);
  const isFilterLoading = useLoadingOnChange(
    [searchQuery, selectedPracticeArea, selectedDuration, selectedBudgetRange],
    FILTER_LOAD_MS,
    250
  );
  const { run: runProposalSubmit, pending: isSubmittingProposal } =
    useAsyncAction(async () => {
      if (!selectedProjectForProposal) return;
      addApplication({
        type: "project",
        listingId: selectedProjectForProposal.id,
        title: selectedProjectForProposal.title,
        company:
          selectedProjectForProposal.company ||
          selectedProjectForProposal.corporateName ||
          "",
        corporateName:
          selectedProjectForProposal.corporateName ||
          selectedProjectForProposal.company,
        practiceArea: selectedProjectForProposal.category,
        location: selectedProjectForProposal.location || "Hybrid / Remote",
        status: "Applied",
        appliedDate: new Date().toISOString(),
        proposedAmount: proposedAmount || selectedProjectForProposal.budget,
        notes: proposalNote ? `Proposal: ${proposalNote}` : undefined,
      });

      setAppliedProjectIds((prev) => [...prev, selectedProjectForProposal.id]);
      setSelectedProjectForProposal(null);
      showToast(
        "Proposal submitted to corporate client! Track status in Applications.",
        "success"
      );
    });

  // Filtered browse projects
  const filteredBrowseProjects = useMemo(() => {
    return projects.filter((p) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = p.title.toLowerCase().includes(q);
        const matchCorp = (p.corporateName || p.company).toLowerCase().includes(q);
        const matchCategory = p.category.toLowerCase().includes(q);
        if (!matchTitle && !matchCorp && !matchCategory) return false;
      }
      if (selectedPracticeArea && p.category !== selectedPracticeArea) return false;
      if (selectedDuration) {
        if (selectedDuration === "<1m" && !p.duration.includes("week") && !p.duration.includes("1 month")) return false;
        if (selectedDuration === "1-3m" && !p.duration.includes("2") && !p.duration.includes("3") && !p.duration.includes("Month")) return false;
      }
      return true;
    });
  }, [projects, searchQuery, selectedPracticeArea, selectedDuration]);

  const handleOpenProposal = (project: Project) => {
    if (appliedProjectIds.includes(project.id)) {
      showToast("You have already submitted a proposal for this project.", "info");
      return;
    }
    setSelectedProjectForProposal(project);
    setProposedAmount(project.budget);
    setProposedDuration(project.duration);
    setProposalNote("");
    setMilestones([
      { title: "Initial Scope & Framework Review", amount: `₹${Math.round(project.numericBudget * 0.4).toLocaleString("en-IN")}` },
      { title: "Final Deliverable & Statutory Sign-off", amount: `₹${Math.round(project.numericBudget * 0.6).toLocaleString("en-IN")}` },
    ]);
  };

  const handleAddMilestone = () => {
    setMilestones([...milestones, { title: "", amount: "" }]);
  };

  const handleRemoveMilestone = (idx: number) => {
    setMilestones(milestones.filter((_, i) => i !== idx));
  };

  const handleMilestoneChange = (idx: number, field: "title" | "amount", val: string) => {
    setMilestones(
      milestones.map((m, i) => (i === idx ? { ...m, [field]: val } : m))
    );
  };

  const handleSubmitProposal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProjectForProposal) return;
    void runProposalSubmit();
  };

  const handleRequestMilestoneApproval = (eng: ActiveEngagement) => {
    showToast(`Approval requested from ${eng.company} for the active milestone!`, "success");
  };

  const handleDeliverableSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadDeliverableModalEng) return;
    showToast(`Deliverable attached and shared with ${uploadDeliverableModalEng.company}.`, "success");
    setUploadDeliverableModalEng(null);
    setDeliverableFile(null);
    setDeliverableNote("");
  };

  if (isPageLoading) {
    return <ProfessionalProjectsSkeleton />;
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Page Header */}
      <PageHeader
        title="Corporate Projects & Engagements"
        description="Fixed-scope retainers and statutory compliance mandates posted by enterprise legal & finance teams"
      />

      {/* Segmented Tab Bar */}
      <div className="flex border-b border-slate-200">
        <button
          type="button"
          onClick={() => setActiveTab("browse")}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === "browse"
              ? "border-[#0055F6] text-[#0055F6]"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <Search className="w-4 h-4" />
          <span>Browse Available Projects ({projects.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("my-projects")}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === "my-projects"
              ? "border-[#0055F6] text-[#0055F6]"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>My Active Projects ({activeEngagements.length})</span>
        </button>
      </div>

      {/* TAB 1: BROWSE PROJECTS */}
      {isTabLoading ? (
        <div role="status" aria-busy="true">
          <span className="sr-only">Loading</span>
          <ProfessionalProjectsBodySkeleton tab={activeTab} />
        </div>
      ) : (
        <>
      {activeTab === "browse" && (
        <div className="space-y-6">
          {/* Search & Filters */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4 space-y-3">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search projects by title, corporate name, or practice area..."
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200/80 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-[#0055F6] focus:bg-white"
                />
              </div>

              <select
                value={selectedPracticeArea}
                onChange={(e) => setSelectedPracticeArea(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700 focus:outline-none focus:border-[#0055F6]"
              >
                <option value="">All Practice Areas</option>
                <option value="Corporate Law">Corporate Law</option>
                <option value="Direct Tax">Direct Tax</option>
                <option value="GST & Indirect Taxes">GST & Indirect Taxes</option>
                <option value="Statutory Audit">Statutory Audit</option>
                <option value="Secretarial & ROC">Secretarial & ROC</option>
                <option value="SEBI & Capital Markets">SEBI & Capital Markets</option>
                <option value="Intellectual Property">Intellectual Property</option>
              </select>

              {(searchQuery || selectedPracticeArea) && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedPracticeArea("");
                  }}
                  className="text-xs font-semibold text-red-600 hover:underline px-2"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          {/* Project Listings */}
          {isFilterLoading ? (
            <div role="status" aria-busy="true" className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <span className="sr-only">Loading</span>
              <ProjectCardSkeleton variant="professional" />
              <ProjectCardSkeleton variant="professional" />
              <ProjectCardSkeleton variant="professional" />
              <ProjectCardSkeleton variant="professional" />
            </div>
          ) : filteredBrowseProjects.length === 0 ? (
            <EmptyState
              title="No matching corporate projects"
              description="Adjust your search keywords or clear practice area filters to view available mandates."
              actionLabel="View all projects"
              onAction={() => {
                setSearchQuery("");
                setSelectedPracticeArea("");
              }}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {filteredBrowseProjects.map((project) => {
                const isApplied = appliedProjectIds.includes(project.id);

                if (isPageLoading) {
    return <ProfessionalProjectsSkeleton />;
  }

  return (
                  <div
                    key={project.id}
                    className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm hover:border-[#0055F6]/40 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1 min-w-0">
                          <span className="text-[11px] font-bold text-[#0055F6] bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full inline-block">
                            {project.category}
                          </span>
                          <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug line-clamp-1">
                            {project.title}
                          </h3>
                          <p className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
                            <Building2 className="w-3.5 h-3.5 text-slate-400" />
                            <span>{project.corporateName || project.company}</span>
                            <span className="text-slate-300">•</span>
                            <span className="text-slate-500 font-normal">{project.location || "Hybrid / Remote"}</span>
                          </p>
                        </div>

                        <div className="text-right shrink-0">
                          <p className="text-base sm:text-lg font-black text-slate-900">{project.budget}</p>
                          <p className="text-[11px] font-semibold text-slate-500">Fixed Budget</p>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 font-medium line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="grid grid-cols-3 gap-2 py-2.5 px-3 bg-slate-50 rounded-xl text-xs font-medium text-slate-600">
                        <div>
                          <p className="text-[11px] text-slate-400">Duration</p>
                          <p className="font-bold text-slate-800 truncate">{project.duration}</p>
                        </div>
                        <div>
                          <p className="text-[11px] text-slate-400">Milestones</p>
                          <p className="font-bold text-slate-800">{project.milestonesCount || project.milestoneCount || 0} stages</p>
                        </div>
                        <div>
                          <p className="text-[11px] text-slate-400">Proposals</p>
                          <p className="font-bold text-slate-800">{project.proposalsCount || project.proposalsReceived || 0} received</p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>Apply by: {project.applyBy || project.applyByDate}</span>
                      </span>

                      {isApplied ? (
                        <span className="px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold flex items-center gap-1 cursor-default">
                          <Check className="w-3.5 h-3.5" /> Proposal Submitted
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleOpenProposal(project)}
                          className="px-5 py-2 rounded-full bg-[#0055F6] hover:bg-[#0044C8] text-white text-xs font-bold shadow-xs active:scale-95 transition-all flex items-center gap-1.5"
                        >
                          <span>Submit Proposal</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: MY ACTIVE PROJECTS */}
      {activeTab === "my-projects" && (
        <div className="space-y-4">
          {activeEngagements.length === 0 ? (
            <EmptyState
              title="No active project engagements"
              description="When a corporate client accepts your proposal, the active project and milestones will appear here."
              actionLabel="Browse Available Projects"
              onAction={() => setActiveTab("browse")}
            />
          ) : (
            <div className="space-y-4">
              {activeEngagements.map((eng) => (
                <div
                  key={eng.id}
                  className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-5"
                >
                  {/* Top Bar: Title, Client, Budget */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-slate-100">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-bold text-[#0055F6] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100 font-mono">
                          {eng.projectId}
                        </span>
                        <StatusBadge status={eng.status} />
                        <span className="text-xs font-semibold text-slate-500">• {eng.category}</span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900">{eng.title}</h3>
                      <p className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-slate-400" />
                        <span>Corporate Client: {eng.company}</span>
                      </p>
                    </div>

                    <div className="sm:text-right space-y-0.5">
                      <p className="text-xl font-black text-slate-900">{eng.budget}</p>
                      <p className="text-xs font-semibold text-slate-500">
                        Next Deadline: <strong className="text-slate-800">{eng.deadline}</strong>
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-600">Engagement Milestone Progress</span>
                      <span className="text-[#0055F6]">{eng.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-[#0055F6] h-full rounded-full transition-all duration-500"
                        style={{ width: `${eng.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Milestones Stepper Timeline */}
                  <div className="space-y-2.5 pt-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                      Milestone Schedule & Deliverables
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {eng.milestones.map((m) => {
                        const isDone = m.status === "Completed";
                        const isInProgress = m.status === "In Progress";

                        if (isPageLoading) {
    return <ProfessionalProjectsSkeleton />;
  }

  return (
                          <div
                            key={m.id}
                            className={`p-3.5 rounded-xl border transition-all space-y-2 ${
                              isInProgress
                                ? "bg-blue-50/50 border-blue-200 ring-1 ring-blue-200"
                                : isDone
                                ? "bg-slate-50/70 border-slate-200/80"
                                : "bg-white border-slate-200/70 opacity-60"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-slate-900">{m.amount}</span>
                              <span
                                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                                  isDone
                                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                    : isInProgress
                                    ? "bg-blue-100 text-[#0055F6]"
                                    : "bg-slate-100 text-slate-500"
                                }`}
                              >
                                {m.status}
                              </span>
                            </div>
                            <p className="text-xs font-semibold text-slate-800 line-clamp-1">{m.title}</p>
                            <p className="text-[11px] text-slate-500">Target: {m.deadline || m.dueDate}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Quick Action Buttons */}
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={() => setUploadDeliverableModalEng(eng)}
                      className="px-4 py-2 rounded-full border border-slate-200 hover:border-slate-300 text-slate-700 text-xs font-bold flex items-center gap-1.5 hover:bg-slate-50 transition-colors"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Deliverable</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleRequestMilestoneApproval(eng)}
                      className="px-5 py-2 rounded-full bg-[#0055F6] hover:bg-[#0044C8] text-white text-xs font-bold shadow-xs active:scale-95 transition-all flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Request Milestone Approval</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
        </>
      )}

      {/* Submit Proposal Modal */}
      <Modal
        isOpen={Boolean(selectedProjectForProposal)}
        onClose={() => setSelectedProjectForProposal(null)}
        title={selectedProjectForProposal ? `Submit Proposal: ${selectedProjectForProposal.title}` : "Submit Proposal"}
        maxWidth="max-w-xl"
      >
        {selectedProjectForProposal && (
          <form onSubmit={handleSubmitProposal} className="space-y-4">
            <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-100 flex items-center justify-between text-xs">
              <div>
                <p className="font-bold text-slate-900">{selectedProjectForProposal.corporateName || selectedProjectForProposal.company}</p>
                <p className="text-slate-500">Corporate Budget: {selectedProjectForProposal.budget}</p>
              </div>
              <span className="font-bold text-[#0055F6] bg-white px-2.5 py-1 rounded-lg border border-blue-200">
                {selectedProjectForProposal.category}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Proposed Amount <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={proposedAmount}
                  onChange={(e) => setProposedAmount(e.target.value)}
                  placeholder="e.g. ₹1,50,000"
                  required
                  className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Proposed Duration <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={proposedDuration}
                  onChange={(e) => setProposedDuration(e.target.value)}
                  placeholder="e.g. 4 Weeks"
                  required
                  className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6]"
                />
              </div>
            </div>

            {/* Milestone Breakdown */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-slate-800">
                  Milestone Breakdown ({milestones.length})
                </label>
                <button
                  type="button"
                  onClick={handleAddMilestone}
                  className="text-xs font-bold text-[#0055F6] hover:underline flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> Add Stage
                </button>
              </div>

              <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                {milestones.map((m, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={m.title}
                      onChange={(e) => handleMilestoneChange(idx, "title", e.target.value)}
                      placeholder={`Stage ${idx + 1} Deliverable`}
                      required
                      className="flex-1 px-3 py-1.5 bg-slate-50 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#0055F6]"
                    />
                    <input
                      type="text"
                      value={m.amount}
                      onChange={(e) => handleMilestoneChange(idx, "amount", e.target.value)}
                      placeholder="₹ Amount"
                      required
                      className="w-28 px-3 py-1.5 bg-slate-50 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#0055F6]"
                    />
                    {milestones.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveMilestone(idx)}
                        className="text-slate-400 hover:text-red-600 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Proposal Pitch Note */}
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Proposal Note & Approach <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <textarea
                rows={3}
                value={proposalNote}
                onChange={(e) => setProposalNote(e.target.value)}
                placeholder="Briefly describe your statutory approach, relevant cases handled, and execution timeline..."
                className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6] resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedProjectForProposal(null)}
                className="px-4 py-2 rounded-full border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50"
              >
                Cancel
              </button>
              <ActionButton
                type="submit"
                pending={isSubmittingProposal}
                pendingLabel="Submitting..."
                className="px-6 py-2 rounded-full bg-[#0055F6] hover:bg-[#0044C8] text-white text-xs font-bold shadow-sm shadow-blue-500/20 disabled:opacity-80"
              >
                Submit Proposal
              </ActionButton>
            </div>
          </form>
        )}
      </Modal>

      {/* Upload Deliverable Modal */}
      <Modal
        isOpen={Boolean(uploadDeliverableModalEng)}
        onClose={() => setUploadDeliverableModalEng(null)}
        title="Upload Milestone Deliverable"
        maxWidth="max-w-md"
      >
        {uploadDeliverableModalEng && (
          <form onSubmit={handleDeliverableSubmit} className="space-y-4">
            <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-100 text-xs">
              <p className="font-bold text-slate-900">{uploadDeliverableModalEng.title}</p>
              <p className="text-slate-500">Client: {uploadDeliverableModalEng.company}</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Select Deliverable Document <span className="text-red-500">*</span>
              </label>
              <input
                type="file"
                onChange={(e) => setDeliverableFile(e.target.files?.[0] || null)}
                required
                className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-[#0055F6] hover:file:bg-blue-100 cursor-pointer"
              />
              <p className="text-[11px] text-slate-500 mt-1">Accepts PDF, DOCX, ZIP (Max 25 MB)</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Deliverable Notes / Version Remarks
              </label>
              <textarea
                rows={2}
                value={deliverableNote}
                onChange={(e) => setDeliverableNote(e.target.value)}
                placeholder="e.g. Final compliance audit report signed with UDIN..."
                className="w-full px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6] resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setUploadDeliverableModalEng(null)}
                className="px-4 py-2 rounded-full border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-[#0055F6] hover:bg-[#0044C8] text-white text-xs font-bold shadow-sm shadow-blue-500/20"
              >
                Upload & Share with Client
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
