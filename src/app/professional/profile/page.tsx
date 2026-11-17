"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  Phone,
  CheckCircle2,
  AlertCircle,
  Camera,
  ArrowRight,
  ArrowLeft,
  Save,
  Loader2,
  KeyRound,
  ShieldCheck,
} from "lucide-react";
import {
  validateDynamicProfile,
  cleanRoleSpecificData,
  DynamicProfileFormData,
  ValidationErrors,
  ProfessionalRole,
  validateProfilePhoto,
  parseLocationString,
} from "@/lib/validation";
import { safeSaveProfileLocally, safeLoadProfileLocally } from "@/lib/storage";
import RoleFieldsForm from "@/components/professional/RoleFieldsForm";

export default function EditProfilePage() {
  const router = useRouter();
  const [currentTab, setCurrentTab] = useState<number>(1);
  const [showSavedToast, setShowSavedToast] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [attemptedSave, setAttemptedSave] = useState<boolean>(false);

  // Verification modal state
  const [verifyType, setVerifyType] = useState<"email" | "phone" | null>(null);
  const [otpInput, setOtpInput] = useState<string>("");
  const [otpError, setOtpError] = useState<string>("");

  // Form Fields
  const [formData, setFormData] = useState<DynamicProfileFormData>({
    role: "Advocate",
    fullName: "",
    photoUrl: "",
    email: "",
    phone: "",
    location: "",
    country: "India",
    state: "",
    city: "",
    bio: "",
    supportingDocuments: [],
    isEmailVerified: false,
    isPhoneVerified: false,
    // Advocate defaults
    professionalTitle: "High Court Advocate",
    stateBarCouncil: "",
    barCouncilEnrollmentNumber: "",
    enrollmentDate: "",
    yearsOfPractice: "",
    courtJurisdiction: "",
    practiceAreas: [],
    legalSpecializations: [],
    educationLawDegree: "",
  });

  const [fieldErrors, setFieldErrors] = useState<ValidationErrors>({});

  // Load existing profile data on mount from database API and fallback to localStorage
  useEffect(() => {
    async function fetchProfile() {
      let profileToSet: DynamicProfileFormData | null = null;

      // 1. Try server API first
      try {
        const res = await fetch("/api/profile");
        const json = await res.json();
        if (json.success && json.profile && (json.profile.fullName || json.profile.role)) {
          profileToSet = json.profile;
        }
      } catch (err) {
        // Fallback
      }

      // 2. If server didn't have full data, check localStorage
      if (!profileToSet || !profileToSet.fullName) {
        const local = safeLoadProfileLocally();
        if (local && (local.fullName || local.role)) {
          profileToSet = local;
        }
      }

      if (profileToSet) {
        const parsed = parseLocationString(profileToSet.location || "");
        setFormData({
          ...profileToSet,
          country: profileToSet.country || parsed.country || "India",
          state: profileToSet.state || parsed.state || "",
          city: profileToSet.city || parsed.city || "",
        });
      }
    }
    fetchProfile();
  }, []);

  // Real-time comprehensive validation
  const validationResult = useMemo(() => {
    return validateDynamicProfile(formData);
  }, [formData]);

  const { completedCount, totalFieldCount, percentage, status, isValid } = validationResult;

  // SVG Circular Ring Calculations
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  // Role change handler
  const handleRoleChange = (newRole: ProfessionalRole) => {
    const cleaned = cleanRoleSpecificData(formData, newRole);
    setFormData(cleaned);
    setFieldErrors({});
  };

  const handleFieldChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleMultipleFieldsChange = (updates: Partial<DynamicProfileFormData>) => {
    setFormData((prev) => ({
      ...prev,
      ...updates,
    }));
    setFieldErrors((prev) => {
      const next = { ...prev };
      Object.keys(updates).forEach((k) => delete next[k]);
      delete next.location;
      return next;
    });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const err = validateProfilePhoto("selected", {
      type: file.type,
      size: file.size,
    });

    if (err) {
      setFieldErrors((prev) => ({ ...prev, photoUrl: err }));
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const resultStr = event.target?.result as string;
      setFormData((prev) => ({
        ...prev,
        photoUrl: resultStr,
      }));
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next.photoUrl;
        return next;
      });
    };
    reader.readAsDataURL(file);
  };

  const handleUsePresetPhoto = () => {
    setFormData((prev) => ({
      ...prev,
      photoUrl:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
    }));
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.photoUrl;
      return next;
    });
  };

  // Save changes handler (saves progress across any tab without blocking)
  const handleSave = async () => {
    setAttemptedSave(true);

    if (!formData.role) {
      setFieldErrors({ role: "Please select your Professional Role." });
      return;
    }

    // Validate basic formats on fields entered
    const immediateErrors: ValidationErrors = {};
    if (!formData.fullName?.trim()) {
      immediateErrors.fullName = "Full Name is required.";
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      immediateErrors.email = "Please enter a valid email address.";
    }
    if (formData.phone && formData.phone.replace(/\D/g, "").length !== 10) {
      immediateErrors.phone = "Mobile Number must be exactly 10 digits.";
    }

    if (Object.keys(immediateErrors).length > 0) {
      setFieldErrors((prev) => ({ ...prev, ...immediateErrors }));
      return;
    }

    setIsSaving(true);
    try {
      const cleaned = cleanRoleSpecificData(formData, formData.role);

      const res = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cleaned),
      });

      const result = await res.json();
      if (!res.ok || !result.success) {
        console.warn("Backend storage notice, using resilient local persistence:", result);
      }

      safeSaveProfileLocally(cleaned);
      window.dispatchEvent(new Event("counselcore_profile_updated"));

      setIsSaving(false);
      setShowSavedToast(true);
      setTimeout(() => setShowSavedToast(false), 500);
    } catch (e) {
      setIsSaving(false);
      const cleaned = cleanRoleSpecificData(formData, formData.role);
      safeSaveProfileLocally(cleaned);
      window.dispatchEvent(new Event("counselcore_profile_updated"));
      setShowSavedToast(true);
      setTimeout(() => setShowSavedToast(false), 500);
    }
  };

  // OTP Verification modal
  const openVerificationModal = (type: "email" | "phone") => {
    setVerifyType(type);
    setOtpInput("");
    setOtpError("");
  };

  const handleVerifyOtp = () => {
    if (otpInput.trim() !== "1234" && otpInput.trim().length !== 4) {
      setOtpError("Invalid code. Enter 1234 for instant verification.");
      return;
    }
    if (verifyType === "email") {
      setFormData((prev) => ({ ...prev, isEmailVerified: true }));
    } else if (verifyType === "phone") {
      setFormData((prev) => ({ ...prev, isPhoneVerified: true }));
    }
    setVerifyType(null);
    setOtpInput("");
  };

  return (
    <div className="space-y-8 animate-in fade-in max-w-5xl mx-auto pb-16">
      {/* Top Header Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 w-full md:w-auto">
          {/* Circular Progress Gauge */}
          <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r={radius}
                className="text-slate-100"
                strokeWidth="6"
                stroke="currentColor"
                fill="transparent"
              />
              <circle
                cx="50"
                cy="50"
                r={radius}
                className={`transition-all duration-700 ease-out ${
                  percentage === 100 ? "text-emerald-500" : "text-[#0055F6]"
                }`}
                strokeWidth="6"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
              />
            </svg>

            <div className="absolute inset-0 m-auto w-16 h-16 rounded-full overflow-hidden shadow-inner bg-slate-50 ring-4 ring-white flex items-center justify-center">
              {formData.photoUrl ? (
                <img src={formData.photoUrl} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <User className="w-6 h-6 text-slate-300" />
              )}
            </div>

            <label
              htmlFor="edit-avatar-upload"
              title="Change Photo"
              className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#0055F6] text-white flex items-center justify-center shadow-md hover:bg-[#0047D4] cursor-pointer"
            >
              <Camera className="w-3 h-3" />
              <input
                id="edit-avatar-upload"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={handlePhotoUpload}
              />
            </label>
          </div>

          <div className="text-center sm:text-left space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2.5 flex-wrap">
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                {formData.fullName || "Edit Professional Profile"}
              </h1>
              <span
                className={`text-xs font-semibold px-2.5 py-0.5 rounded-md border flex items-center gap-1.5 ${
                  percentage === 100
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : "bg-blue-50 text-[#0055F6] border-blue-200"
                }`}
              >
                {percentage === 100 ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0055F6]" />
                )}
                {percentage}% Verified
              </span>
            </div>
            <p className="text-sm font-semibold text-slate-500">
              {formData.role} • {completedCount} of {totalFieldCount} fields completed
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto justify-stretch sm:justify-end">
          <Link
            href="/professional/dashboard"
            className="flex-1 sm:flex-initial text-center px-4 sm:px-5 py-2.5 rounded-2xl border border-slate-200 hover:border-slate-300 text-slate-700 font-bold text-xs transition-all"
          >
            Cancel
          </Link>
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="flex-1 sm:flex-initial px-5 sm:px-6 py-2.5 rounded-2xl bg-[#0055F6] hover:bg-[#0047D4] active:scale-95 text-white font-bold text-xs transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isSaving ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="w-3.5 h-3.5" />
                <span>Save Changes</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Clean Centered 0.5s "SAVED" Popup */}
      {showSavedToast && (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none animate-in fade-in zoom-in-95 duration-150">
          <div className="bg-slate-900/95 text-white px-7 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/10 backdrop-blur-md">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 stroke-[2.5]" />
            <span className="text-sm font-black tracking-widest uppercase text-white">SAVED</span>
          </div>
        </div>
      )}

      {/* Tabs (Responsive Horizontal Scrollable on Mobile) */}
      <div className="bg-white rounded-3xl p-5 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex items-center gap-3 sm:gap-6 border-b border-slate-200 overflow-x-auto no-scrollbar whitespace-nowrap pb-px">
          <button
            type="button"
            onClick={() => setCurrentTab(1)}
            className={`pb-3 font-bold text-xs sm:text-sm transition-all border-b-2 shrink-0 ${
              currentTab === 1
                ? "border-[#0055F6] text-[#0055F6]"
                : "border-transparent text-slate-400 hover:text-slate-700"
            }`}
          >
            1. Role & Basic Info
          </button>
          <button
            type="button"
            onClick={() => setCurrentTab(2)}
            className={`pb-3 font-bold text-xs sm:text-sm transition-all border-b-2 shrink-0 ${
              currentTab === 2
                ? "border-[#0055F6] text-[#0055F6]"
                : "border-transparent text-slate-400 hover:text-slate-700"
            }`}
          >
            2. Professional Credentials
          </button>
          <button
            type="button"
            onClick={() => setCurrentTab(3)}
            className={`pb-3 font-bold text-xs sm:text-sm transition-all border-b-2 shrink-0 ${
              currentTab === 3
                ? "border-[#0055F6] text-[#0055F6]"
                : "border-transparent text-slate-400 hover:text-slate-700"
            }`}
          >
            3. Practice, Bio & Documents
          </button>
        </div>

        {/* Dynamic Form Content */}
        <RoleFieldsForm
          currentTab={currentTab}
          formData={formData}
          fieldErrors={fieldErrors}
          onChangeRole={handleRoleChange}
          onFieldChange={handleFieldChange}
          onMultipleFieldsChange={handleMultipleFieldsChange}
          onPhotoUpload={handlePhotoUpload}
          onUsePresetPhoto={handleUsePresetPhoto}
          onOpenVerify={openVerificationModal}
        />

        {/* Bottom Tab Navigation */}
        <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
          {currentTab > 1 ? (
            <button
              type="button"
              onClick={() => setCurrentTab(currentTab - 1)}
              className="px-5 py-2.5 rounded-2xl border border-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous Tab</span>
            </button>
          ) : (
            <div />
          )}

          {currentTab < 3 ? (
            <button
              type="button"
              onClick={() => setCurrentTab(currentTab + 1)}
              className="px-6 py-2.5 rounded-2xl bg-[#0055F6] text-white font-bold text-xs flex items-center gap-1.5"
            >
              <span>Next Tab</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className="px-6 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-emerald-500/20"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Changes</span>
            </button>
          )}
        </div>
      </div>

      {/* OTP Verification Modal */}
      {verifyType && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95">
            <KeyRound className="w-8 h-8 text-[#0055F6] mx-auto mb-3" strokeWidth={1.8} />
            <h3 className="text-lg font-black text-slate-900 text-center mb-1">
              Verify {verifyType === "email" ? "Email Address" : "Mobile Number"}
            </h3>
            <p className="text-xs text-slate-500 text-center mb-4">
              Enter verification code (Demo code: <span className="font-bold text-[#0055F6]">1234</span>)
            </p>

            <input
              type="text"
              maxLength={4}
              value={otpInput}
              onChange={(e) => setOtpInput(e.target.value)}
              placeholder="1234"
              className="w-full text-center text-2xl font-black tracking-widest py-3 border border-slate-200 rounded-2xl focus:outline-none focus:border-[#0055F6] mb-2"
            />

            {otpError && <p className="text-xs text-red-500 text-center mb-3">{otpError}</p>}

            <div className="flex gap-2 mt-2">
              <button
                type="button"
                onClick={() => setVerifyType(null)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleVerifyOtp}
                className="flex-1 py-2.5 rounded-xl bg-[#0055F6] text-white text-xs font-bold hover:bg-[#0047D4]"
              >
                Confirm Code
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
