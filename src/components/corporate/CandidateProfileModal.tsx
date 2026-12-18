"use client";

import React, { useState, useEffect } from "react";
import Modal from "@/components/common/Modal";
import {
  CorporateProfessional,
  ResumeDownloadRequest,
  consumeResumeDownloadLink,
  formatCredits,
  getContactUnlockStatus,
  getCreditSummary,
  getProfessionalContactAssets,
  loadActiveResumeRequest,
  requestResumeDownload,
  unlockCandidateContact,
} from "@/lib/corporateData";
import {
  BadgeCheck,
  MapPin,
  Briefcase,
  Bookmark,
  GraduationCap,
  ShieldCheck,
  IndianRupee,
  Phone,
  Mail,
  Download,
  Lock,
} from "@/components/ui/Icons";
import { useSimulatedLoading } from "@/hooks/useLoading";
import { MODAL_LOAD_MS } from "@/lib/loading";
import { ModalBodySkeleton } from "@/components/ui/skeleton";
import Button from "@/components/ui/Button";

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
  showMatchScore = false,
}: CandidateProfileModalProps) {
  const [creditWarning, setCreditWarning] = useState("");
  const [mobileUnlocked, setMobileUnlocked] = useState<{ value: string; visibleUntil: string } | null>(null);
  const [mobilePrevUnlocked, setMobilePrevUnlocked] = useState(false);
  const [emailUnlocked, setEmailUnlocked] = useState<{ value: string; visibleUntil: string } | null>(null);
  const [emailPrevUnlocked, setEmailPrevUnlocked] = useState(false);
  const [resumeRequest, setResumeRequest] = useState<ResumeDownloadRequest | null>(null);
  const [resumeMessage, setResumeMessage] = useState("");
  const [availableCreditsLabel, setAvailableCreditsLabel] = useState("0.0");
  const [currentPlanId, setCurrentPlanId] = useState("basic");
  const [isBusy, setIsBusy] = useState(false);

  const isModalLoading = useSimulatedLoading(
    isOpen && professional ? professional.id : "closed",
    { ms: MODAL_LOAD_MS, ready: isOpen && Boolean(professional) }
  );

  const syncContactAndCreditState = () => {
    if (!professional) return;
    const summary = getCreditSummary();
    setAvailableCreditsLabel(formatCredits(summary.totalAvailableTenths));
    setCurrentPlanId(summary.planId);

    const assets = getProfessionalContactAssets(professional);
    const mStatus = getContactUnlockStatus(professional.id, "mobile");
    setMobilePrevUnlocked(mStatus.previouslyUnlocked);
    if (mStatus.isVisible && mStatus.visibleUntil && assets.mobile && !assets.contactVisibilityDisabled) {
      setMobileUnlocked({ value: assets.mobile, visibleUntil: mStatus.visibleUntil });
    } else {
      setMobileUnlocked(null);
    }

    const eStatus = getContactUnlockStatus(professional.id, "email");
    setEmailPrevUnlocked(eStatus.previouslyUnlocked);
    if (eStatus.isVisible && eStatus.visibleUntil && assets.email && !assets.contactVisibilityDisabled) {
      setEmailUnlocked({ value: assets.email, visibleUntil: eStatus.visibleUntil });
    } else {
      setEmailUnlocked(null);
    }

    setResumeRequest(loadActiveResumeRequest(professional.id));
  };

  useEffect(() => {
    if (!isOpen || !professional) return;
    setCreditWarning("");
    setResumeMessage("");
    syncContactAndCreditState();
    window.addEventListener("counselcore_corporate_updated", syncContactAndCreditState);
    return () => window.removeEventListener("counselcore_corporate_updated", syncContactAndCreditState);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, professional?.id]);

  if (!professional) return null;

  const initials = professional.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  const handleUnlockContact = (contactType: "mobile" | "email") => {
    if (isBusy) return;
    setIsBusy(true);
    setCreditWarning("");
    const res = unlockCandidateContact(professional, contactType);
    if (!res.allowed || !res.value || !res.visibleUntil) {
      setCreditWarning(res.error || `Unable to unlock ${contactType}.`);
      setIsBusy(false);
      return;
    }
    if (contactType === "mobile") {
      setMobileUnlocked({ value: res.value, visibleUntil: res.visibleUntil });
    } else {
      setEmailUnlocked({ value: res.value, visibleUntil: res.visibleUntil });
    }
    syncContactAndCreditState();
    setIsBusy(false);
  };

  const handleRequestResume = () => {
    if (isBusy) return;
    setIsBusy(true);
    setCreditWarning("");
    setResumeMessage("");
    const res = requestResumeDownload(professional);
    if (!res.allowed || !res.request) {
      setCreditWarning(res.error || "Unable to request resume download.");
      setIsBusy(false);
      return;
    }
    setResumeRequest(res.request);
    setResumeMessage("One-time demo download link generated (valid for 1 hour, single use).");
    syncContactAndCreditState();
    setIsBusy(false);
  };

  const handleUseResumeLink = (requestId: string) => {
    const res = consumeResumeDownloadLink(requestId);
    if (!res.success) {
      setCreditWarning(res.error || "Download link is no longer valid.");
      syncContactAndCreditState();
      return;
    }
    setResumeRequest(res.request || null);
    setResumeMessage(
      `Demo download completed for ${res.request?.resumeName}. This one-time link is now invalid.`
    );
    syncContactAndCreditState();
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
                  Senior Associate - {professional.practiceArea}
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

        {/* Protected Contact Details & Resume Download */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#0055F6]" />
              <span>Protected Contact &amp; Resume Access</span>
            </h4>
            <span className="text-[11px] font-bold text-[#0055F6] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
              Available Balance: {availableCreditsLabel} Credits
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Mobile Number Protection */}
            <div className="p-3 rounded-xl bg-white border border-slate-200/80 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600">
                  <Phone className="w-3.5 h-3.5 text-[#0055F6]" />
                  Mobile Number
                </span>
                <span className="text-[10px] font-bold text-slate-400">
                  {mobilePrevUnlocked ? "Unlocked (0.0 cr)" : "0.8 Credits"}
                </span>
              </div>
              {mobileUnlocked ? (
                <div className="space-y-1">
                  <p className="text-sm font-black text-slate-900">{mobileUnlocked.value}</p>
                  <p className="text-[11px] text-emerald-700 font-semibold">
                    Visible until {new Date(mobileUnlocked.visibleUntil).toLocaleString("en-IN")} (24h)
                  </p>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-slate-400">+91 ••••• ••••</span>
                  <Button
                    variant="outline"
                    size="sm"
                    shape="pill"
                    onClick={() => handleUnlockContact("mobile")}
                    disabled={isBusy}
                  >
                    {mobilePrevUnlocked ? "Restore Mobile (0.0 cr)" : "View Mobile"}
                  </Button>
                </div>
              )}
            </div>

            {/* Email Protection */}
            <div className="p-3 rounded-xl bg-white border border-slate-200/80 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600">
                  <Mail className="w-3.5 h-3.5 text-[#0055F6]" />
                  Email Address
                </span>
                <span className="text-[10px] font-bold text-slate-400">
                  {emailPrevUnlocked ? "Unlocked (0.0 cr)" : "0.9 Credits"}
                </span>
              </div>
              {emailUnlocked ? (
                <div className="space-y-1">
                  <p className="text-sm font-black text-slate-900 break-all">{emailUnlocked.value}</p>
                  <p className="text-[11px] text-emerald-700 font-semibold">
                    Visible until {new Date(emailUnlocked.visibleUntil).toLocaleString("en-IN")} (24h)
                  </p>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-slate-400">•••••@••••.com</span>
                  <Button
                    variant="outline"
                    size="sm"
                    shape="pill"
                    onClick={() => handleUnlockContact("email")}
                    disabled={isBusy}
                  >
                    {emailPrevUnlocked ? "Restore Email (0.0 cr)" : "View Email"}
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Resume Download (Standard+ only, 3.5 credits, 1h one-time demo link) */}
          <div className="p-3 rounded-xl bg-white border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Download className="w-3.5 h-3.5 text-[#0055F6]" />
                <span>Verified Practitioner Resume (3.5 Credits)</span>
              </p>
              <p className="text-[11px] text-slate-500">
                {currentPlanId === "basic"
                  ? "Requires Standard, Business, or Enterprise plan."
                  : "Generates a 1-hour, single-use demo download link."}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {resumeRequest && resumeRequest.status === "Active" ? (
                <Button
                  variant="primary"
                  size="sm"
                  shape="pill"
                  onClick={() => handleUseResumeLink(resumeRequest.id)}
                >
                  Use One-Time Link
                </Button>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  shape="pill"
                  onClick={handleRequestResume}
                  disabled={isBusy}
                >
                  Download Resume
                </Button>
              )}
            </div>
          </div>

          {resumeRequest && (
            <div className="text-[11px] text-slate-600 bg-white px-3 py-2 rounded-xl border border-slate-200/70">
              Link ID <span className="font-mono font-bold">{resumeRequest.id}</span> • Status:{" "}
              <span className="font-bold">{resumeRequest.status}</span> • Expires:{" "}
              {new Date(resumeRequest.expiresAt).toLocaleTimeString("en-IN")}
            </div>
          )}
          {resumeMessage && (
            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
              {resumeMessage}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {creditWarning && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
            {creditWarning}
          </div>
        )}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
          <Button
            variant={professional.shortlisted ? "secondary" : "outline"}
            size="md"
            shape="rounded"
            leftIcon={
              <Bookmark className={professional.shortlisted ? "fill-[#0055F6] text-[#0055F6]" : ""} />
            }
            onClick={() => onToggleShortlist(professional.id)}
            className={professional.shortlisted ? "bg-blue-50! text-[#0055F6]! border border-blue-200! hover:bg-blue-100!" : ""}
          >
            {professional.shortlisted ? "Shortlisted" : "Add to Shortlist"}
          </Button>
        </div>
      </div>
      )}
    </Modal>
  );
}
