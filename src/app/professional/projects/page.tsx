"use client";

import React, { useState, useMemo } from "react";
import {
  Calendar,
  Building2,
  Clock,
  Search,
  ArrowUpDown,
  CheckCircle2,
  Briefcase,
  Layers,
  FileCheck2,
} from "lucide-react";
import { MOCK_PROJECTS, MockProject } from "@/lib/mockData";
import Modal from "@/components/common/Modal";
import EmptyState from "@/components/common/EmptyState";

export default function ProfessionalProjectsPage() {
  const [filter, setFilter] = useState<"all" | "ongoing" | "completed" | "cancelled">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"deadline" | "highest_budget" | "lowest_budget">("deadline");
  const [selectedProject, setSelectedProject] = useState<MockProject | null>(null);

  const projects = MOCK_PROJECTS;

  const filteredProjects = useMemo(() => {
    return projects
      .filter((p) => {
        if (filter !== "all" && p.status.toLowerCase() !== filter) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return (
            p.title.toLowerCase().includes(q) ||
            p.company.toLowerCase().includes(q) ||
            p.id.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "highest_budget") return b.numericBudget - a.numericBudget;
        if (sortBy === "lowest_budget") return a.numericBudget - b.numericBudget;
        return a.deadline.localeCompare(b.deadline);
      });
  }, [projects, filter, searchQuery, sortBy]);

  const allCount = projects.length;
  const ongoingCount = projects.filter((p) => p.status === "Ongoing").length;
  const completedCount = projects.filter((p) => p.status === "Completed").length;
  const cancelledCount = projects.filter((p) => p.status === "Cancelled").length;

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
      {/* Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Active Projects & Engagements
        </h1>
        <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1">
          Monitor milestone execution, deliverables, and timelines across your corporate clients.
        </p>
      </div>

      {/* Search Bar & Sort Dropdown */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects by title, client, or category..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full border border-slate-200 bg-white text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0055F6] shadow-2xs"
          />
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          <ArrowUpDown className="w-4 h-4 text-slate-500 shrink-0" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-4 py-2.5 rounded-full border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0055F6] shadow-2xs"
          >
            <option value="deadline">Sort: By Deadline</option>
            <option value="highest_budget">Sort: Highest Budget</option>
            <option value="lowest_budget">Sort: Lowest Budget</option>
          </select>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 sm:gap-2.5">
        {[
          { key: "all", label: `All Projects (${allCount})` },
          { key: "ongoing", label: `Ongoing (${ongoingCount})` },
          { key: "completed", label: `Completed (${completedCount})` },
          { key: "cancelled", label: `Cancelled (${cancelledCount})` },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key as any)}
            className={`px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
              filter === tab.key
                ? "bg-[#0055F6] text-white shadow-md shadow-blue-500/25"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Projects List */}
      {filteredProjects.length === 0 ? (
        <EmptyState
          title="No Projects Found"
          description={
            searchQuery
              ? `No engagements match "${searchQuery}". Try a different keyword.`
              : "No projects in this category tab."
          }
          actionText="Reset Filters"
          onAction={() => {
            setSearchQuery("");
            setFilter("all");
          }}
        />
      ) : (
        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/80 shadow-sm">
          <div className="divide-y divide-slate-100">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 first:pt-1 last:pb-1 hover:bg-slate-50/70 p-3.5 rounded-2xl transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-500">
                      {project.id}
                    </span>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      • {project.category}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-slate-900 mt-0.5 truncate">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-slate-500">{project.company}</p>

                  {/* Render Visual Progress Bar as requested in point 3 */}
                  <div className="mt-3 max-w-md space-y-1">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                      <span>Milestone Progress</span>
                      <span className="text-slate-900 font-bold">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-[#0055F6] h-full rounded-full transition-all duration-500"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-4 mt-2.5 text-xs font-semibold text-slate-500 flex-wrap">
                    <span className="text-slate-800 font-bold">Budget: {project.budget}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      Timeline: {project.startDate} — {project.endDate}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 sm:gap-4 justify-between sm:justify-end shrink-0 pt-2 sm:pt-0">
                  <span
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold border ${project.statusColor}`}
                  >
                    {project.status}
                  </span>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="px-5 py-2 rounded-full border border-slate-200 hover:border-[#0055F6] hover:bg-blue-50/40 text-slate-700 hover:text-[#0055F6] text-xs font-bold transition-all"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Project Details Modal */}
      {selectedProject && (
        <Modal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          title={selectedProject.title}
          subtitle={`Project ID: ${selectedProject.id} • ${selectedProject.company}`}
        >
          <div className="space-y-5">
            {/* Progress Section */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                <span>Engagement Completion</span>
                <span className="text-[#0055F6] text-sm">{selectedProject.progress}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-[#0055F6] h-full rounded-full transition-all duration-500"
                  style={{ width: `${selectedProject.progress}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Milestones completed and approved by enterprise client.
              </p>
            </div>

            {/* Scope / Description */}
            <div>
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Engagement Scope & Deliverables
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed bg-white p-3.5 rounded-xl border border-slate-200">
                {selectedProject.description}
              </p>
            </div>

            {/* Key Specs Table */}
            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Client Organization</span>
                <span className="font-bold text-slate-900">{selectedProject.company}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Practice Category</span>
                <span className="font-bold text-slate-900">{selectedProject.category}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Total Escrow Budget</span>
                <span className="font-bold text-[#0055F6]">{selectedProject.budget}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Execution Window</span>
                <span className="font-bold text-slate-900">
                  {selectedProject.startDate} — {selectedProject.endDate}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Engagement Status</span>
                <span className="font-bold text-slate-900">{selectedProject.status}</span>
              </div>
            </div>

            {/* Close */}
            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-6 py-2.5 rounded-full bg-[#0055F6] text-white text-xs font-bold hover:bg-[#0047D4] transition-all shadow-sm shadow-blue-500/20"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
