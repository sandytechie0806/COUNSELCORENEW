"use client";

import React, { useState } from "react";
import { Plus, Briefcase, Pencil, Trash2, Calendar, Building2 } from "@/components/ui/Icons";
import { WorkExperience } from "@/lib/types/profile";
import Modal from "@/components/ui/Modal";

interface ExperienceSectionProps {
  experiences: WorkExperience[];
  onChange: (list: WorkExperience[]) => void;
}

export default function ExperienceSection({
  experiences = [],
  onChange,
}: ExperienceSectionProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form modal fields
  const [title, setTitle] = useState("");
  const [organization, setOrganization] = useState("");
  const [startYear, setStartYear] = useState("");
  const [endYear, setEndYear] = useState("");
  const [isCurrentlyWorking, setIsCurrentlyWorking] = useState(false);
  const [description, setDescription] = useState("");
  const [formError, setFormError] = useState("");

  const handleOpenAdd = () => {
    setEditingId(null);
    setTitle("");
    setOrganization("");
    setStartYear(new Date().getFullYear().toString());
    setEndYear("");
    setIsCurrentlyWorking(true);
    setDescription("");
    setFormError("");
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: WorkExperience) => {
    setEditingId(item.id);
    setTitle(item.title);
    setOrganization(item.organization);
    setStartYear(item.startYear);
    const isPresent = item.endYear.toLowerCase() === "present";
    setIsCurrentlyWorking(isPresent);
    setEndYear(isPresent ? "" : item.endYear);
    setDescription(item.description || "");
    setFormError("");
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    onChange(experiences.filter((exp) => exp.id !== id));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setFormError("Job title is required.");
      return;
    }
    if (!organization.trim()) {
      setFormError("Organization or firm name is required.");
      return;
    }
    if (!startYear.trim()) {
      setFormError("Start year is required.");
      return;
    }

    const resolvedEndYear = isCurrentlyWorking ? "Present" : endYear.trim() || "Present";

    if (editingId) {
      onChange(
        experiences.map((exp) =>
          exp.id === editingId
            ? {
                ...exp,
                title: title.trim(),
                organization: organization.trim(),
                startYear: startYear.trim(),
                endYear: resolvedEndYear,
                description: description.trim(),
              }
            : exp
        )
      );
    } else {
      const newEntry: WorkExperience = {
        id: `exp_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        title: title.trim(),
        organization: organization.trim(),
        startYear: startYear.trim(),
        endYear: resolvedEndYear,
        description: description.trim(),
      };
      onChange([...experiences, newEntry]);
    }

    setIsModalOpen(false);
  };

  // Sort reverse-chronological by start year
  const sortedExperiences = [...experiences].sort((a, b) => {
    const yearA = parseInt(a.startYear, 10) || 0;
    const yearB = parseInt(b.startYear, 10) || 0;
    return yearB - yearA;
  });

  return (
    <div className="w-full space-y-3 pt-4 border-t border-slate-100">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-[#0055F6]" />
            <span>Work Experience & Engagements</span>
          </h3>
          <p className="text-xs text-slate-500">
            Past law firm tenures, corporate counsel roles, and independent practice
          </p>
        </div>
        <button
          type="button"
          onClick={handleOpenAdd}
          className="px-3.5 py-1.5 rounded-full border border-blue-200 text-[#0055F6] bg-blue-50/50 hover:bg-blue-100/50 text-xs font-bold flex items-center gap-1.5 transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Experience</span>
        </button>
      </div>

      {sortedExperiences.length === 0 ? (
        <div className="p-5 rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 text-center">
          <p className="text-xs text-slate-500 font-medium">
            No work experience entries added yet. Add past firms or counsel roles to highlight your expertise.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {sortedExperiences.map((exp) => (
            <div
              key={exp.id}
              className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-all flex items-start justify-between gap-3"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">{exp.title}</h4>
                  <span className="text-[11px] font-semibold text-[#0055F6] bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
                    {exp.startYear} – {exp.endYear}
                  </span>
                </div>
                <p className="text-xs font-semibold text-slate-600 flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{exp.organization}</span>
                </p>
                {exp.description && (
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1 font-medium">{exp.description}</p>
                )}
              </div>

              <div className="flex items-center gap-1 shrink-0 pt-0.5">
                <button
                  type="button"
                  onClick={() => handleOpenEdit(exp)}
                  className="p-1.5 text-slate-400 hover:text-[#0055F6] hover:bg-blue-50 rounded-lg transition-colors"
                  title="Edit entry"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(exp.id)}
                  className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Delete entry"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Experience Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingId ? "Edit Work Experience" : "Add Work Experience"}
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleSave} className="space-y-4">
          {formError && (
            <p className="text-xs text-red-500 font-medium bg-red-50 p-2.5 rounded-xl border border-red-200">
              {formError}
            </p>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5">
              Designation / Job Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Senior Legal Associate / Partner / In-House Counsel"
              className="w-full px-3.5 py-2.5 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5">
              Organization / Law Firm / Company <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder="e.g. Shardul Amarchand Mangaldas / Tata Sons"
              className="w-full px-3.5 py-2.5 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6]"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">
                Start Year <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="1960"
                max={new Date().getFullYear()}
                value={startYear}
                onChange={(e) => setStartYear(e.target.value)}
                placeholder="e.g. 2019"
                className="w-full px-3.5 py-2.5 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">End Year</label>
              <input
                type="number"
                min="1960"
                max={new Date().getFullYear() + 5}
                value={endYear}
                onChange={(e) => {
                  setEndYear(e.target.value);
                  setIsCurrentlyWorking(false);
                }}
                disabled={isCurrentlyWorking}
                placeholder="e.g. 2023"
                className={`w-full px-3.5 py-2.5 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6] ${
                  isCurrentlyWorking ? "opacity-40 cursor-not-allowed bg-slate-50" : ""
                }`}
              />
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={isCurrentlyWorking}
              onChange={(e) => {
                setIsCurrentlyWorking(e.target.checked);
                if (e.target.checked) setEndYear("");
              }}
              className="rounded text-[#0055F6] focus:ring-[#0055F6] w-4 h-4"
            />
            <span>I currently practice / work in this role</span>
          </label>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5">
              Key Responsibilities / Highlights <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Highlight notable corporate deals handled, appellate matters, or advisory scope..."
              className="w-full px-3.5 py-2.5 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6] resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 rounded-full border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-[#0055F6] hover:bg-[#0044C8] text-white text-xs font-bold shadow-sm shadow-blue-500/20"
            >
              {editingId ? "Save Changes" : "Add Experience"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
