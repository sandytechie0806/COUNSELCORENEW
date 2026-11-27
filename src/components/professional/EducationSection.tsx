"use client";

import React, { useState } from "react";
import { Plus, GraduationCap, Pencil, Trash2, Building2 } from "@/components/ui/Icons";
import { EducationEntry } from "@/lib/types/profile";
import Modal from "@/components/ui/Modal";

interface EducationSectionProps {
  educationList: EducationEntry[];
  onChange: (list: EducationEntry[]) => void;
}

export default function EducationSection({
  educationList = [],
  onChange,
}: EducationSectionProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form fields
  const [degree, setDegree] = useState("");
  const [institution, setInstitution] = useState("");
  const [completionYear, setCompletionYear] = useState("");
  const [formError, setFormError] = useState("");

  const handleOpenAdd = () => {
    setEditingId(null);
    setDegree("");
    setInstitution("");
    setCompletionYear(new Date().getFullYear().toString());
    setFormError("");
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: EducationEntry) => {
    setEditingId(item.id);
    setDegree(item.degree);
    setInstitution(item.institution);
    setCompletionYear(item.completionYear);
    setFormError("");
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    onChange(educationList.filter((item) => item.id !== id));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!degree.trim()) {
      setFormError("Degree or qualification name is required.");
      return;
    }
    if (!institution.trim()) {
      setFormError("University or college institution is required.");
      return;
    }
    if (!completionYear.trim()) {
      setFormError("Year of completion is required.");
      return;
    }

    if (editingId) {
      onChange(
        educationList.map((item) =>
          item.id === editingId
            ? {
                ...item,
                degree: degree.trim(),
                institution: institution.trim(),
                completionYear: completionYear.trim(),
              }
            : item
        )
      );
    } else {
      const newEntry: EducationEntry = {
        id: `edu_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        degree: degree.trim(),
        institution: institution.trim(),
        completionYear: completionYear.trim(),
      };
      onChange([...educationList, newEntry]);
    }

    setIsModalOpen(false);
  };

  // Sort reverse-chronological by completion year
  const sortedEducation = [...educationList].sort((a, b) => {
    const yearA = parseInt(a.completionYear, 10) || 0;
    const yearB = parseInt(b.completionYear, 10) || 0;
    return yearB - yearA;
  });

  return (
    <div className="w-full space-y-3 pt-4 border-t border-slate-100">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-[#0055F6]" />
            <span>Academic Qualifications & Degrees</span>
          </h3>
          <p className="text-xs text-slate-500">
            Law degrees (LL.B / LL.M), commerce, or professional certifications
          </p>
        </div>
        <button
          type="button"
          onClick={handleOpenAdd}
          className="px-3.5 py-1.5 rounded-full border border-blue-200 text-[#0055F6] bg-blue-50/50 hover:bg-blue-100/50 text-xs font-bold flex items-center gap-1.5 transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Education</span>
        </button>
      </div>

      {sortedEducation.length === 0 ? (
        <div className="p-5 rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 text-center">
          <p className="text-xs text-slate-500 font-medium">
            No education entries added yet. Add your university degrees to strengthen your institutional credentials.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {sortedEducation.map((edu) => (
            <div
              key={edu.id}
              className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-all flex items-start justify-between gap-3"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">{edu.degree}</h4>
                  <span className="text-[11px] font-semibold text-[#0055F6] bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
                    Class of {edu.completionYear}
                  </span>
                </div>
                <p className="text-xs font-semibold text-slate-600 flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{edu.institution}</span>
                </p>
              </div>

              <div className="flex items-center gap-1 shrink-0 pt-0.5">
                <button
                  type="button"
                  onClick={() => handleOpenEdit(edu)}
                  className="p-1.5 text-slate-400 hover:text-[#0055F6] hover:bg-blue-50 rounded-lg transition-colors"
                  title="Edit entry"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(edu.id)}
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

      {/* Add / Edit Education Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingId ? "Edit Academic Qualification" : "Add Academic Qualification"}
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
              Degree / Qualification <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={degree}
              onChange={(e) => setDegree(e.target.value)}
              placeholder="e.g. B.A. LL.B. (Hons) / LL.M. Corporate Law / B.Com"
              className="w-full px-3.5 py-2.5 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5">
              University / Law School / College <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              placeholder="e.g. National Law School of India University (NLSIU), Bangalore"
              className="w-full px-3.5 py-2.5 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1.5">
              Year of Completion <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              min="1960"
              max={new Date().getFullYear()}
              value={completionYear}
              onChange={(e) => setCompletionYear(e.target.value)}
              placeholder="e.g. 2020"
              className="w-full px-3.5 py-2.5 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0055F6]"
              required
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
              {editingId ? "Save Changes" : "Add Education"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
