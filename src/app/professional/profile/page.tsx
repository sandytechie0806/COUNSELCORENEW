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
  KeyRound,
  ShieldCheck,
} from "@/components/ui/Icons";
import { useSimulatedLoading, useLoadingOnChange } from "@/hooks/useLoading";
import { ACTION_MS, SECTION_LOAD_MS, delayMock } from "@/lib/loading";
import { ProfessionalProfileSkeleton, FormSkeleton } from "@/components/ui/skeleton";
import ImageWithSkeleton from "@/components/ui/ImageWithSkeleton";
import ActionButton from "@/components/ui/ActionButton";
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
import { useToast } from "@/components/common/Toast";
import Modal from "@/components/common/Modal";
import ProfileSuccessModal from "@/components/common/ProfileSuccessModal";

export default function EditProfilePage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [currentTab, setCurrentTab] = useState<number>(1);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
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

  const [savedData, setSavedData] = useState<DynamicProfileFormData | null>(null);
  const [fieldErrors, setFieldErrors] = useState<ValidationErrors>({});
  const [storeReady, setStoreReady] = useState(false);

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
        const merged = {
          ...profileToSet,
          country: profileToSet.country || parsed.country || "India",
          state: profileToSet.state || parsed.state || "",
          city: profileToSet.city || parsed.city || "",
        };
        setFormData(merged);
        setSavedData(merged);
      } else {
        setSavedData(formData);
      }
      setStoreReady(true);
    }
    fetchProfile();
  }, []);

  const hasChanges = useMemo(() => {
    if (!savedData) return false;
    return JSON.stringify(formData) !== JSON.stringify(savedData);
  }, [formData, savedData]);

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

  // Save changes handler with strict validation, loading state, and animated success modal
  const handleSave = async () => {
    // 1. Prevent multiple popup triggers or saving when nothing changed
    if (isSaving || !hasChanges) return;

    setAttemptedSave(true);

    if (!formData.role) {
      setFieldErrors({ role: "Please select your Professional Role." });
      showToast("Please select your Professional Role before saving.", "error");
      return;
    }

    // 2. Validate all basic & format profile fields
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
      showToast("Please correct the highlighted fields before saving.", "error");
      return;
    }

    // 3. Show loading indicator while profile is being updated
    setIsSaving(true);

    try {
      await delayMock(ACTION_MS);
      const cleaned = cleanRoleSpecificData(formData, formData.role);

      // 4. Submit updated profile data to backend/database
      const res = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cleaned),
      });

      const result = await res.json();

      // 5. Check if backend confirms profile update was successful
      if (res.ok && result.success) {
        // Persist locally for instant offline UI synchronization
        safeSaveProfileLocally(cleaned);
        window.dispatchEvent(new Event("counselcore_profile_updated"));
        setSavedData(formData);

        setIsSaving(false);
        // 6. Display animated success popup only upon verified backend success
        setShowSuccessModal(true);
      } else {
        // 7. If update fails, show error message instead and DO NOT show success animation
        setIsSaving(false);
        showToast(result.message || "Failed to update profile. Please try again.", "error");
      }
    } catch (e: any) {
      // Network or unexpected failure
      setIsSaving(false);
      showToast("Network error occurred while saving profile. Please check your connection.", "error");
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

  const isPageLoading = useSimulatedLoading("professional-profile", {
    ready: storeReady,
  });
  const isTabLoading = useLoadingOnChange([currentTab], SECTION_LOAD_MS, 0);

  if (isPageLoading) {
    return <ProfessionalProfileSkeleton />;
  }

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in max-w-5xl mx-auto pb-16">
      {/* Top Header Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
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

            <ImageWithSkeleton
              src={formData.photoUrl}
              alt="Avatar"
              fallbackNode={<User className="w-6 h-6 text-slate-300" />}
              containerClassName="relative inset-0 m-auto w-16 h-16 rounded-full overflow-hidden shadow-inner bg-slate-50 ring-4 ring-white flex items-center justify-center"
              className="w-full h-full object-cover"
            />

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
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {formData.fullName || "Edit Professional Profile"}
              </h1>
              <span
                className={`text-xs font-semibold px-3 py-1 rounded-full border flex items-center gap-1.5 ${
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
            <p className="text-xs sm:text-sm font-semibold text-slate-500">
              {formData.role} • {completedCount} of {totalFieldCount} fields completed
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto justify-stretch sm:justify-end">
          <Link
            href="/professional/dashboard"
            className="flex-1 sm:flex-initial text-center px-5 py-2.5 rounded-full border border-slate-200 hover:border-slate-300 text-slate-700 font-bold text-xs transition-all"
          >
            Cancel
          </Link>
          <ActionButton
            type="button"
            onClick={handleSave}
            pending={isSaving}
            pendingLabel="Saving..."
            disabled={!hasChanges}
            className={`flex-1 sm:flex-initial px-6 py-2.5 rounded-full font-bold text-xs transition-all flex items-center justify-center gap-2 ${
              hasChanges
                ? "bg-[#0055F6] hover:bg-[#0047D4] active:scale-95 text-white shadow-md shadow-blue-500/20 cursor-pointer"
                : "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed"
            }`}
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Changes</span>
          </ActionButton>
        </div>
      </div>

      {/* Live Preview Card: How Corporates See You */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-[#0055F6]" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              How Corporates See Your Profile
            </span>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            Enterprise Client View
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <ImageWithSkeleton
            src={formData.photoUrl}
            alt="Preview"
            fallbackText={formData.fullName?.charAt(0) || "P"}
            containerClassName="relative w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 overflow-hidden shrink-0 flex items-center justify-center text-[#0055F6] font-bold text-xl"
            className="w-full h-full object-cover"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                {formData.fullName || "Your Full Name"}
              </h3>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0055F6] border border-blue-100">
                {formData.role}
              </span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[#0055F6]">
              {formData.professionalTitle || "Corporate Legal Consultant"}
            </p>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              {formData.city ? `${formData.city}, ${formData.state || "India"}` : formData.location || "Location not set"}
              {formData.barCouncilEnrollmentNumber && ` • Reg: ${formData.barCouncilEnrollmentNumber}`}
              {formData.icaiMembershipNumber && ` • ICAI: ${formData.icaiMembershipNumber}`}
            </p>
          </div>
        </div>

        {formData.practiceAreas && formData.practiceAreas.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
            {formData.practiceAreas.slice(0, 5).map((area) => (
              <span key={area} className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                {area}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Tabs (Responsive Horizontal Scrollable on Mobile) */}
      <div className="bg-white rounded-2xl p-5 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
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
        {isTabLoading ? (
          <div role="status" aria-busy="true" className="py-4">
            <span className="sr-only">Loading</span>
            <FormSkeleton fields={6} columns={2} />
          </div>
        ) : (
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
        )}

        {/* Bottom Tab Navigation */}
        <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
          {currentTab > 1 ? (
            <button
              type="button"
              onClick={() => setCurrentTab(currentTab - 1)}
              className="px-5 py-2.5 rounded-full border border-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 hover:bg-slate-50 transition-all"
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
              className="px-6 py-2.5 rounded-full bg-[#0055F6] hover:bg-[#0047D4] text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm shadow-blue-500/25 active:scale-95"
            >
              <span>Next Tab</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <ActionButton
              type="button"
              onClick={handleSave}
              pending={isSaving}
              pendingLabel="Saving..."
              disabled={!hasChanges}
              className={`px-6 py-2.5 rounded-full font-bold text-xs flex items-center gap-1.5 transition-all ${
                hasChanges
                  ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-500/20 active:scale-95 cursor-pointer"
                  : "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed"
              }`}
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Changes</span>
            </ActionButton>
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

      {/* Animated Success Modal upon backend save */}
      <ProfileSuccessModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
      />
    </div>
  );
}
