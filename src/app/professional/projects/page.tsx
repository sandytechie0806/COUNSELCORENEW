"use client";

import React, { useState } from "react";
import { CheckCircle2, Clock, XCircle, Building2, Calendar, FileText, ArrowRight, X } from "lucide-react";

export default function ProfessionalProjectsPage() {
  const [filter, setFilter] = useState<"all" | "ongoing" | "completed" | "cancelled">("all");
  const [selectedProject, setSelectedProject] = useState<any | null>(null);

  const [projects] = useState([
    {
      id: "PRJ-1024",
      title: "Annual Audit & Compliance",
      company: "ABC Industries Pvt. Ltd.",
      status: "Ongoing",
      statusColor: "bg-blue-50 text-[#0055F6] border-blue-100",
      progress: "65%",
      startDate: "06 Nov 2026",
      endDate: "20 Dec 2026",
      budget: "₹1,50,000",
      description: "Comprehensive statutory audit, internal control evaluation, and drafting tax audit reports under Section 44AB.",
    },
    {
      id: "PRJ-1018",
      title: "GST Filing & Advisory",
      company: "Velan Traders",
      status: "Completed",
      statusColor: "bg-emerald-50 text-emerald-600 border-emerald-100",
      progress: "100%",
      startDate: "15 Oct 2026",
      endDate: "30 Oct 2026",
      budget: "₹25,000",
      description: "Monthly GST returns (GSTR-1 & GSTR-3B) reconciliation and resolution of input tax credit mismatch notices.",
    },
    {
      id: "PRJ-1009",
      title: "ROC Compliance",
      company: "Sri Lakshmi Enterprises",
      status: "Cancelled",
      statusColor: "bg-red-50 text-red-600 border-red-100",
      progress: "20%",
      startDate: "01 Oct 2026",
      endDate: "10 Oct 2026",
      budget: "₹35,000",
      description: "Filing AOC-4 and MGT-7 with MCA. Project discontinued due to corporate restructuring.",
    },
  ]);

  const filteredProjects = projects.filter((p) => {
    if (filter === "all") return true;
    return p.status.toLowerCase() === filter;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Projects</h1>
          <p className="text-slate-500 font-medium text-base mt-1">
            Manage and track all your ongoing and completed projects.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 sm:gap-2.5">
        {[
          { key: "all", label: `All Projects (${projects.length})` },
          { key: "ongoing", label: `Ongoing (${projects.filter((p) => p.status === "Ongoing").length})` },
          { key: "completed", label: `Completed (${projects.filter((p) => p.status === "Completed").length})` },
          { key: "cancelled", label: `Cancelled (${projects.filter((p) => p.status === "Cancelled").length})` },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key as any)}
            className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
              filter === tab.key
                ? "bg-[#0055F6] text-white shadow-md shadow-blue-500/25"
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Projects List Card */}
      <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
        <div className="divide-y divide-slate-100">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 first:pt-2 last:pb-2 hover:bg-slate-50/70 p-3 rounded-2xl transition-colors"
            >
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900">{project.title}</h3>
                <p className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">{project.company}</p>
                <div className="flex items-center gap-2 sm:gap-4 mt-2 text-xs font-semibold text-slate-400 flex-wrap">
                  <span className="text-slate-700">Budget: {project.budget}</span>
                  <span>•</span>
                  <span>Timeline: {project.startDate} — {project.endDate}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 justify-between sm:justify-end shrink-0 pt-2 sm:pt-0">
                <span
                  className={`px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs font-bold border ${project.statusColor}`}
                >
                  {project.status}
                </span>

                <button
                  onClick={() => setSelectedProject(project)}
                  className="px-5 sm:px-6 py-1.5 sm:py-2 rounded-full border border-slate-200 hover:border-blue-500 text-slate-700 hover:text-[#0055F6] text-xs font-bold transition-all"
                >
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* View Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-5 sm:p-7 shadow-2xl border border-slate-100 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-bold text-slate-400">{selectedProject.id}</span>
                <h3 className="text-lg font-bold text-slate-900">{selectedProject.title}</h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between py-2 border-b border-slate-50">
                <span className="text-slate-500">Corporate Client</span>
                <span className="font-bold text-slate-800">{selectedProject.company}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-50">
                <span className="text-slate-500">Engagement Value</span>
                <span className="font-bold text-slate-800">{selectedProject.budget}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-50">
                <span className="text-slate-500">Project Status</span>
                <span className="font-bold text-[#0055F6]">{selectedProject.status}</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl">
                <p className="text-xs font-bold text-slate-700 mb-1">Scope & Deliverables:</p>
                <p className="text-xs text-slate-600 leading-relaxed">{selectedProject.description}</p>
              </div>
            </div>

            <div className="pt-2 text-right">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-6 py-2.5 rounded-full bg-[#0055F6] text-white text-xs font-bold shadow-md shadow-blue-500/20"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

