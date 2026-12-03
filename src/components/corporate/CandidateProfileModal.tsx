"use client";

import React, { useState } from "react";
import Modal from "@/components/common/Modal";
import { CorporateProfessional, consumeContactCredit } from "@/lib/corporateData";
import {
  BadgeCheck,
  MapPin,
  Briefcase,
  Bookmark,
  GraduationCap,
  ShieldCheck,
  Calendar,
  IndianRupee,
  CheckCircle2,
} from "@/components/ui/Icons";
import { useSimulatedLoading } from "@/hooks/useLoading";
import { MODAL_LOAD_MS } from "@/lib/loading";
import { ModalBodySkeleton } from "@/components/ui/skeleton";

interface CandidateProfileModalProps {
  professional: CorporateProfessional | null;
  isOpen: boolean;
  onClose: () => void;
  onToggleShortlist: (id: string) => void;
  onScheduleInterview?: (professional: CorporateProfessional) => void;
  showMatchScore?: boolean;
}

export default function CandidateProfileModal({
  professional,
  isOpen,
  onClose,
  onToggleShortlist,
  onScheduleInterview,
  showMatchScore = false,
}: CandidateProfileModalProps) {
  const [interviewScheduled, setInterviewScheduled] = useState(false);
  const [creditWarning, setCreditWarning] = useState("");
  const isModalLoading = useSimulatedLoading(
    isOpen && professional ? professional.id : "closed",
    { ms: MODAL_LOAD_MS, ready: isOpen && Boolean(professional) }
  );

  if (!professional) return null;

  const initials = professional.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  const handleSchedule = () => {
    const credit = consumeContactCredit();
    if (!credit.allowed) {
      setCreditWarning(
        `Your ${credit.planName} plan Contact Credits (0/${credit.total}) are exhausted! Please upgrade or add credits on Subscriptions & Billing.`
      );
      return;
    }
    setCreditWarning("");
    setInterviewScheduled(true);
    if (onScheduleInterview) {
      onScheduleInterview(professional);
    }
    setTimeout(() => {
      setInterviewScheduled(false);
      onClose();
    }, 1200);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Verified Practitioner Profile"
      maxWidth="max-w-2xl"
    >
      {isModalLoading ? (
        <ModalBodySkeleton rows={3} />
      ) : (
        <div className="space-y-5">
        {/* Top Profile Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0055F6] to-[#003EA8] text-white font-black text-xl flex items-center justify-center shadow-md shadow-blue-500/20 shrink-0">
              {initials}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-xl font-black text-slate-900">{professional.name}</h3>
                {professional.verified && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0055F6] text-[11px] font-bold border border-blue-100">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    Verified
                  </span>
                )}
              </div>
              <p className="text-sm font-semibold text-slate-600 mt-0.5">
                {professional.title}
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 font-medium mt-1.5">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {professional.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                  {professional.experienceYears}+ Years Exp.
                </span>
              </div>
            </div>
          </div>

          {showMatchScore && (
            <div className="px-3.5 py-2 rounded-2xl bg-blue-50 border border-blue-100 text-center shrink-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                Profile Match
              </p>
              <p className="text-xl font-black text-[#0055F6]">{professional.aiMatch}%</p>
            </div>
          )}
        </div>

        {/* Bio */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            Executive Summary
          </h4>
          <p className="text-sm text-slate-700 leading-relaxed font-medium">
            {professional.bio}
          </p>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
              <ShieldCheck className="w-4 h-4 text-[#0055F6]" />
              <span>Registration / Bar ID</span>
            </div>
            <p className="text-sm font-bold text-slate-900">{professional.credentialId}</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
              <IndianRupee className="w-4 h-4 text-[#0055F6]" />
              <span>Expected Engagement Fee</span>
            </div>
            <p className="text-sm font-bold text-slate-900">
              {professional.compensation} ({professional.availability})
            </p>
          </div>

          <div className="sm:col-span-2 p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
              <GraduationCap className="w-4 h-4 text-[#0055F6]" />
              <span>Education & Qualifications</span>
            </div>
            <p className="text-sm font-bold text-slate-900">{professional.education}</p>
          </div>
        </div>

        {/* Practice Skills */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Core Expertise & Specializations
          </h4>
          <div className="flex flex-wrap gap-2">
            {professional.skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 rounded-xl bg-blue-50/70 text-[#0055F6] border border-blue-100 text-xs font-bold"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Experience ({professional.experienceYears}+ Years)
          </h4>
          <div className="space-y-2.5">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-slate-900">{professional.title}</p>
                <p className="text-xs font-medium text-slate-500 mt-0.5">
                  Independent &amp; Enterprise Advisory • {professional.location}
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-slate-600 shrink-0">
                Present ({Math.max(2, Math.floor(professional.experienceYears / 2))} yrs)
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-slate-900">
                  Senior Associate — {professional.practiceArea}
                </p>
                <p className="text-xs font-medium text-slate-500 mt-0.5">
                  {professional.profession} Practice • Corporate &amp; Regulatory Matters
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-slate-600 shrink-0">
                {Math.max(2, professional.experienceYears - Math.floor(professional.experienceYears / 2))} yrs
              </span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        {creditWarning && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
            {creditWarning}
          </div>
        )}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => onToggleShortlist(professional.id)}
            className={`px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all border ${
              professional.shortlisted
                ? "bg-blue-50 text-[#0055F6] border-blue-200 hover:bg-blue-100"
                : "bg-white text-slate-700 border-slate-200 hover:border-[#0055F6] hover:text-[#0055F6]"
            }`}
          >
            <Bookmark className={`w-4 h-4 ${professional.shortlisted ? "fill-[#0055F6]" : ""}`} />
            <span>{professional.shortlisted ? "Shortlisted" : "Add to Shortlist"}</span>
          </button>

          <button
            type="button"
            onClick={handleSchedule}
            disabled={interviewScheduled}
            className="px-6 py-2.5 rounded-full bg-[#0055F6] hover:bg-[#0047D4] active:scale-95 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-blue-500/20 transition-all"
          >
            {interviewScheduled ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Interview Invite Sent!</span>
              </>
            ) : (
              <>
                <Calendar className="w-4 h-4" />
                <span>Schedule Expert Interview</span>
              </>
            )}
          </button>
        </div>
      </div>
      )}
    </Modal>
  );
}
