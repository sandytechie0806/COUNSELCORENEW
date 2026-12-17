"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  User,
  Mail,
  Phone,
  CheckCircle2,
  AlertCircle,
  Camera,
  ArrowRight,
  ArrowLeft,
  Check,
  ShieldCheck,
  KeyRound,
  FileCheck2,
} from "@/components/ui/Icons";
import { useSimulatedLoading, useLoadingOnChange } from "@/hooks/useLoading";
import { ACTION_MS, SECTION_LOAD_MS, delayMock } from "@/lib/loading";
import { OnboardingProfileSkeleton, FormSkeleton } from "@/components/ui/skeleton";
import ImageWithSkeleton from "@/components/ui/ImageWithSkeleton";
import ActionButton from "@/components/ui/ActionButton";
import Button, { getButtonClasses } from "@/components/ui/Button";
import {
  validateDynamicProfile,
  cleanRoleSpecificData,
  DynamicProfileFormData,
  ValidationErrors,
  ProfessionalRole,
  validateProfilePhoto,
} from "@/lib/validation";
import { safeSaveProfileLocally } from "@/lib/storage";
import RoleFieldsForm from "@/components/professional/RoleFieldsForm";
import { useToast } from "@/components/ui/Toast";
import { Logo } from "@/components/ui/Logo";
import { getSession } from "@/lib/mockStore";

export default function OnboardingProfilePage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [currentTab, setCurrentTab] = useState<number>(1);
  const [attemptedSubmit, setAttemptedSubmit] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Verification modal state (Email / Phone OTP)
  const [verifyType, setVerifyType] = useState<"email" | "phone" | null>(null);
  const [otpInput, setOtpInput] = useState<string>("");
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [otpError, setOtpError] = useState<string>("");

  // Dynamic Form Fields state initialized fresh with no pre-selected role
  const [formData, setFormData] = useState<DynamicProfileFormData>({
    role: "",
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
  });

  const [fieldErrors, setFieldErrors] = useState<ValidationErrors>({});
  const [storeReady, setStoreReady] = useState(false);

  // Prefill session credentials if available
  useEffect(() => {
    const session = getSession();
    if (session?.user) {
      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || session.user.fullName || "",
        email: prev.email || session.user.email || "",
        isEmailVerified: true,
      }));
    }
    setStoreReady(true);
  }, []);

  const isPageLoading = useSimulatedLoading("onboarding-profile", {
    ready: storeReady,
  });
  const isTabLoading = useLoadingOnChange([currentTab], SECTION_LOAD_MS, 0);

  // Dynamic validation for the selected role
  const validationResult = useMemo(() => {
    return validateDynamicProfile(formData);
  }, [formData]);

  const { completedCount, totalFieldCount, percentage, status } = validationResult;

  // SVG Circular Ring Calculations
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  // Role change handler: preserves common fields and purges irrelevant previous role fields
  const handleRoleChange = (newRole: ProfessionalRole) => {
    const cleaned = cleanRoleSpecificData(formData, newRole);
    setFormData(cleaned);
    setFieldErrors({});
  };

  // Generic field change handler
  const handleFieldChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    // Clear field error on change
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
      Object.keys(updates).forEach((k) => {
        delete next[k];
      });
      delete next.location;
      return next;
    });
  };

  // Photo Upload Handler with strict MIME and Size validation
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

  // Validate current tab before proceeding
  const validateCurrentTab = (): boolean => {
    const latestValidation = validateDynamicProfile(formData);
    const newErrors: ValidationErrors = {};

    if (currentTab === 1) {
      if (!status.role) newErrors.role = latestValidation.errors.role || "Please select your Professional Role.";
      if (!status.fullName) newErrors.fullName = latestValidation.errors.fullName || "Full Name is required.";
      if (!status.email) newErrors.email = latestValidation.errors.email || "Email Address is required.";
      if (!status.phone) newErrors.phone = latestValidation.errors.phone || "Phone Number is required.";
      if (!status.country) newErrors.country = latestValidation.errors.country || "Country is required.";
      if (!status.state) newErrors.state = latestValidation.errors.state || "State is required.";
      if (!status.city) newErrors.city = latestValidation.errors.city || "City is required.";
      if (!status.location) newErrors.location = latestValidation.errors.location || "Office Location is required.";

      setFieldErrors((prev) => ({ ...prev, ...newErrors }));
      return Object.keys(newErrors).length === 0;
    }

    if (currentTab === 2) {
      // Role-specific credential validation for Tab 2
      const role = formData.role;
      if (role === "Advocate") {
        if (!status.professionalTitle) newErrors.professionalTitle = latestValidation.errors.professionalTitle || "Title is required.";
        if (!status.stateBarCouncil) newErrors.stateBarCouncil = latestValidation.errors.stateBarCouncil || "State Bar Council is required.";
        if (!status.barCouncilEnrollmentNumber) newErrors.barCouncilEnrollmentNumber = latestValidation.errors.barCouncilEnrollmentNumber || "Enrollment number is required.";
        if (!status.enrollmentDate) newErrors.enrollmentDate = latestValidation.errors.enrollmentDate || "Enrollment date is required.";
        if (!status.yearsOfPractice) newErrors.yearsOfPractice = latestValidation.errors.yearsOfPractice || "Years of practice is required.";
        if (!status.courtJurisdiction) newErrors.courtJurisdiction = latestValidation.errors.courtJurisdiction || "Court jurisdiction is required.";
        if (!status.educationLawDegree) newErrors.educationLawDegree = latestValidation.errors.educationLawDegree || "Degree details are required.";
      } else if (role === "Lawyer / Legal Practitioner") {
        if (!status.lawDegree) newErrors.lawDegree = latestValidation.errors.lawDegree || "Law Degree is required.";
        if (!status.universityInstitution) newErrors.universityInstitution = latestValidation.errors.universityInstitution || "University is required.";
        if (!status.barCouncilEnrollmentStatus) newErrors.barCouncilEnrollmentStatus = latestValidation.errors.barCouncilEnrollmentStatus || "Status is required.";
        if (formData.barCouncilEnrollmentStatus === "Enrolled" && !status.enrollmentNumber) {
          newErrors.enrollmentNumber = latestValidation.errors.enrollmentNumber || "Enrollment number is required.";
        }
        if (!status.yearsOfExperience) newErrors.yearsOfExperience = latestValidation.errors.yearsOfExperience || "Years of experience is required.";
        if (!status.currentOrganization) newErrors.currentOrganization = latestValidation.errors.currentOrganization || "Organization is required.";
      } else if (role === "Chartered Accountant (CA)") {
        if (!status.icaiMembershipNumber) newErrors.icaiMembershipNumber = latestValidation.errors.icaiMembershipNumber || "ICAI Membership Number is required.";
        if (!status.membershipType) newErrors.membershipType = latestValidation.errors.membershipType || "Membership type is required.";
        if (!status.qualification) newErrors.qualification = latestValidation.errors.qualification || "Qualification is required.";
        if (!status.yearOfQualification) newErrors.yearOfQualification = latestValidation.errors.yearOfQualification || "Year is required.";
        if (!status.yearsOfExperience) newErrors.yearsOfExperience = latestValidation.errors.yearsOfExperience || "Years of experience is required.";
        if (!status.firmOrganizationName) newErrors.firmOrganizationName = latestValidation.errors.firmOrganizationName || "Firm name is required.";
      } else if (role === "Company Secretary (CS)") {
        if (!status.icsiMembershipNumber) newErrors.icsiMembershipNumber = latestValidation.errors.icsiMembershipNumber || "ICSI Membership Number is required.";
        if (!status.membershipType) newErrors.membershipType = latestValidation.errors.membershipType || "Membership type is required.";
        if (!status.qualification) newErrors.qualification = latestValidation.errors.qualification || "Qualification is required.";
        if (!status.yearOfQualification) newErrors.yearOfQualification = latestValidation.errors.yearOfQualification || "Year is required.";
        if (!status.yearsOfExperience) newErrors.yearsOfExperience = latestValidation.errors.yearsOfExperience || "Years of experience is required.";
        if (!status.currentOrganization) newErrors.currentOrganization = latestValidation.errors.currentOrganization || "Organization is required.";
      } else if (role === "Cost and Management Accountant (CMA)") {
        if (!status.icmaiMembershipNumber) newErrors.icmaiMembershipNumber = latestValidation.errors.icmaiMembershipNumber || "ICMAI Membership Number is required.";
        if (!status.membershipType) newErrors.membershipType = latestValidation.errors.membershipType || "Membership type is required.";
        if (!status.qualification) newErrors.qualification = latestValidation.errors.qualification || "Qualification is required.";
        if (!status.yearOfQualification) newErrors.yearOfQualification = latestValidation.errors.yearOfQualification || "Year is required.";
        if (!status.yearsOfExperience) newErrors.yearsOfExperience = latestValidation.errors.yearsOfExperience || "Years of experience is required.";
        if (!status.currentOrganization) newErrors.currentOrganization = latestValidation.errors.currentOrganization || "Organization is required.";
      } else if (role === "Legal Consultant") {
        if (!status.highestLegalQualification) newErrors.highestLegalQualification = latestValidation.errors.highestLegalQualification || "Qualification is required.";
        if (!status.universityInstitution) newErrors.universityInstitution = latestValidation.errors.universityInstitution || "University is required.";
        if (!status.yearsOfExperience) newErrors.yearsOfExperience = latestValidation.errors.yearsOfExperience || "Years of experience is required.";
        if (!status.currentOrganization) newErrors.currentOrganization = latestValidation.errors.currentOrganization || "Organization is required.";
      } else if (role === "Other Eligible Professional") {
        if (!status.professionalTitle) newErrors.professionalTitle = latestValidation.errors.professionalTitle || "Title is required.";
        if (!status.qualification) newErrors.qualification = latestValidation.errors.qualification || "Qualification is required.";
        if (!status.professionalCertification) newErrors.professionalCertification = latestValidation.errors.professionalCertification || "Certification is required.";
        if (!status.issuingAuthority) newErrors.issuingAuthority = latestValidation.errors.issuingAuthority || "Authority is required.";
        if (!status.yearsOfExperience) newErrors.yearsOfExperience = latestValidation.errors.yearsOfExperience || "Years of experience is required.";
      }

      setFieldErrors((prev) => ({ ...prev, ...newErrors }));
      return Object.keys(newErrors).length === 0;
    }

    if (currentTab === 3) {
      if (!status.bio) newErrors.bio = latestValidation.errors.bio || "Professional Bio (100–1000 characters) is required.";
      if (!status.supportingDocuments) newErrors.supportingDocuments = latestValidation.errors.supportingDocuments || "Please upload at least 1 verification document.";

      // Practice Areas check
      if (
        formData.role === "Advocate" ||
        formData.role === "Chartered Accountant (CA)" ||
        formData.role === "Company Secretary (CS)" ||
        formData.role === "Cost and Management Accountant (CMA)" ||
        formData.role === "Legal Consultant"
      ) {
        if (!status.practiceAreas) newErrors.practiceAreas = latestValidation.errors.practiceAreas || "Select at least 1 practice area.";
      } else if (formData.role === "Lawyer / Legal Practitioner") {
        if (!status.legalPracticeAreas) newErrors.legalPracticeAreas = latestValidation.errors.legalPracticeAreas || "Select at least 1 practice area.";
      } else {
        if (!status.expertise) newErrors.expertise = latestValidation.errors.expertise || "Add at least 1 expertise area.";
      }

      setFieldErrors((prev) => ({ ...prev, ...newErrors }));
      return Object.keys(newErrors).length === 0;
    }

    return true;
  };

  // Next / Submit Handler
  const handleNext = async () => {
    setAttemptedSubmit(true);

    const isCurrentValid = validateCurrentTab();
    if (!isCurrentValid) {
      return;
    }

    if (currentTab === 1) {
      setAttemptedSubmit(false);
      setCurrentTab(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (currentTab === 2) {
      setAttemptedSubmit(false);
      setCurrentTab(3);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (currentTab === 3) {
      // Final submission: Strict dynamic role validation & persistence
      setIsSubmitting(true);
      try {
        await delayMock(ACTION_MS);
        const cleanedData = cleanRoleSpecificData(formData, formData.role);

        // 1. Submit to server validation & save route
        const response = await fetch("/api/profile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(cleanedData),
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          // If server returned validation errors (422), display them on form and stop
          if (response.status === 422 || result.errors) {
            setFieldErrors(result.errors || {});
            setIsSubmitting(false);
            showToast(result.message || "Validation failed. Please correct the marked fields.", "error");
            return;
          }
          // If server had a storage warning but data is valid, proceed with resilient local persistence
          console.warn("Backend storage notice, using resilient local persistence:", result);
        }

        // 2. Sync to localStorage safely without exceeding quota
        safeSaveProfileLocally(cleanedData);
        window.dispatchEvent(new Event("counselcore_profile_updated"));

        // Clear previous terms acceptance so user must review and accept on the Terms page
        if (typeof window !== "undefined") {
          const emailKey = cleanedData.email?.trim().toLowerCase();
          if (emailKey) {
            localStorage.removeItem(`counselcore_terms_accepted:${emailKey}`);
            localStorage.removeItem(`counselcore_terms_version:${emailKey}`);
            localStorage.removeItem(`counselcore_terms_accepted_version:${emailKey}`);
          }
          localStorage.removeItem("counselcore_terms_accepted");
          localStorage.removeItem("counselcore_terms_version");
        }

        setIsSubmitting(false);
        // Direct navigation to Terms & Conditions page
        router.push("/onboarding/terms");
      } catch (err: any) {
        setIsSubmitting(false);
        // Resilient fallback: save locally safely
        const cleanedData = cleanRoleSpecificData(formData, formData.role);
        safeSaveProfileLocally(cleanedData);
        window.dispatchEvent(new Event("counselcore_profile_updated"));
        if (typeof window !== "undefined") {
          const emailKey = cleanedData.email?.trim().toLowerCase();
          if (emailKey) {
            localStorage.removeItem(`counselcore_terms_accepted:${emailKey}`);
            localStorage.removeItem(`counselcore_terms_version:${emailKey}`);
            localStorage.removeItem(`counselcore_terms_accepted_version:${emailKey}`);
          }
          localStorage.removeItem("counselcore_terms_accepted");
          localStorage.removeItem("counselcore_terms_version");
        }
        router.push("/onboarding/terms");
      }
    }
  };

  const handleBack = () => {
    setAttemptedSubmit(false);
    if (currentTab > 1) {
      setCurrentTab(currentTab - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // OTP Verification modal trigger
  const openVerificationModal = (type: "email" | "phone") => {
    setVerifyType(type);
    setOtpInput("");
    setOtpError("");
    setOtpSent(true);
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
    setOtpSent(false);
    setOtpInput("");
  };

  if (isPageLoading) {
    return <OnboardingProfileSkeleton />;
  }

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-white text-slate-900 flex flex-col justify-between selection:bg-[#0055F6] selection:text-white">
      {/* Full Width Clean Top Navbar */}
      <header className="w-full px-4 sm:px-6 lg:px-10 py-4 sm:py-5 flex items-center justify-between border-b border-slate-100">
        <Link href="/" className="flex items-center select-none">
          <Logo size="sm" />
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="text-xs font-bold text-slate-500 hidden sm:inline">
            {completedCount} of {totalFieldCount} Fields Validated
          </span>
          <span
            className={`text-[11px] sm:text-xs font-black px-3 py-1 rounded-full border ${
              percentage === 100
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-blue-50 text-[#0055F6] border-blue-100"
            }`}
          >
            {percentage}% Verified
          </span>
        </div>
      </header>

      {/* Main Full Width Form Body */}
      <main className="w-full px-4 sm:px-6 lg:px-10 py-5 sm:py-6 flex-1 flex flex-col space-y-5 sm:space-y-6 animate-in fade-in">
        {/* Profile Header Stage: Avatar + Live Circular Ring + Dynamic Role */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-4 border-b border-slate-100">
          {/* Dynamic SVG Circular Ring */}
          <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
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

            {/* Inner Avatar Picture */}
            <ImageWithSkeleton
              src={formData.photoUrl}
              alt="Avatar"
              fallbackNode={<User className="w-8 h-8 text-slate-300" />}
              containerClassName="absolute inset-0 m-auto w-20 h-20 rounded-full overflow-hidden shadow-inner bg-slate-50 ring-4 ring-white flex items-center justify-center"
              className="w-full h-full object-cover"
            />

            {/* Camera Upload Button */}
            <label
              htmlFor="onboarding-avatar-file"
              title="Upload Photo (Max 5MB)"
              className="absolute bottom-1 right-1 w-8 h-8 rounded-full bg-[#0055F6] text-white flex items-center justify-center shadow-md hover:bg-[#0047D4] cursor-pointer transition-all"
            >
              <Camera className="w-3.5 h-3.5" />
              <input
                id="onboarding-avatar-file"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={handlePhotoUpload}
              />
            </label>

            {percentage === 100 && (
              <div className="absolute top-0 right-1 bg-emerald-500 text-white rounded-full p-1.5 shadow-md">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </div>
            )}
          </div>

          {/* User Details Headline */}
          <div className="text-center sm:text-left space-y-1.5 pt-1">
            <div className="flex items-center justify-center sm:justify-start gap-2.5 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                {formData.fullName || "Build Your Professional Profile"}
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
              {formData.role ? (
                <span className="text-[#0055F6] font-bold">
                  {formData.role} Profile Setup
                </span>
              ) : (
                "Select your professional role below to tailor your verified credentials"
              )}
              {formData.location ? ` • ${formData.location}` : ""}
            </p>
          </div>
        </div>

        {/* Dynamic 3-Tab Navigator with smooth horizontal swipe on mobile */}
        <div className="flex items-center gap-3 sm:gap-6 border-b border-slate-200 overflow-x-auto no-scrollbar whitespace-nowrap pb-px">
          <button
            type="button"
            onClick={() => setCurrentTab(1)}
            className={`pb-3 font-bold text-xs sm:text-sm transition-all border-b-2 flex items-center gap-1.5 shrink-0 ${
              currentTab === 1
                ? "border-[#0055F6] text-[#0055F6]"
                : "border-transparent text-slate-400 hover:text-slate-700"
            }`}
          >
            <span>1. Role & Basic Info</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (validateCurrentTab() || currentTab > 2) {
                setCurrentTab(2);
              }
            }}
            className={`pb-3 font-bold text-xs sm:text-sm transition-all border-b-2 flex items-center gap-1.5 shrink-0 ${
              currentTab === 2
                ? "border-[#0055F6] text-[#0055F6]"
                : "border-transparent text-slate-400 hover:text-slate-700"
            }`}
          >
            <span>2. Professional Credentials</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (currentTab === 2 && validateCurrentTab()) {
                setCurrentTab(3);
              }
            }}
            className={`pb-3 font-bold text-xs sm:text-sm transition-all border-b-2 flex items-center gap-1.5 shrink-0 ${
              currentTab === 3
                ? "border-[#0055F6] text-[#0055F6]"
                : "border-transparent text-slate-400 hover:text-slate-700"
            }`}
          >
            <span>3. Practice, Bio & Documents</span>
          </button>
        </div>

        {/* Dynamic Role Form */}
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

        {/* Navigation Action Buttons Footer */}
        <div className="pt-6 border-t border-slate-100 flex items-center justify-between gap-3">
          {currentTab > 1 ? (
            <Button
              variant="outline"
              size="lg"
              shape="pill"
              leftIcon={<ArrowLeft />}
              onClick={handleBack}
              className="shrink-0"
            >
              Back
            </Button>
          ) : (
            <Link
              href="/select-role"
              onClick={() => {
                if (typeof window !== "undefined") {
                  try {
                    const raw = localStorage.getItem("counselcore_profile");
                    if (raw) {
                      const parsed = JSON.parse(raw);
                      parsed.role = "";
                      localStorage.setItem("counselcore_profile", JSON.stringify(parsed));
                    }
                    window.dispatchEvent(new Event("counselcore_profile_updated"));
                  } catch (e) {
                    // ignore
                  }
                }
              }}
              className={getButtonClasses({ variant: "outline", size: "lg", shape: "pill", className: "shrink-0" })}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Change Role</span>
            </Link>
          )}

          <ActionButton
            type="button"
            variant="primary"
            size="lg"
            shape="pill"
            rightIcon={<ArrowRight />}
            onClick={handleNext}
            pending={isSubmitting}
            pendingLabel="Validating & Saving..."
            className="shrink-0"
          >
            {currentTab === 3 ? "Save & Continue to Terms" : `Continue to Step ${currentTab + 1}`}
          </ActionButton>
        </div>
      </main>

      {/* OTP Verification Modal */}
      {verifyType && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95">
            <KeyRound className="w-8 h-8 text-[#0055F6] mx-auto mb-3" strokeWidth={1.8} />
            <h3 className="text-lg font-black text-slate-900 text-center mb-1">
              Verify {verifyType === "email" ? "Email Address" : "Mobile Number"}
            </h3>
            <p className="text-xs text-slate-500 text-center mb-4">
              Enter verification code sent to{" "}
              <span className="font-bold text-slate-700">
                {verifyType === "email" ? formData.email : `+91 ${formData.phone}`}
              </span>
              <br />
              (Use demo code <span className="font-mono font-bold text-[#0055F6]">1234</span>)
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
