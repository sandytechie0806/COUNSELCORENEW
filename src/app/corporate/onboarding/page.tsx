"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Building2,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  User,
  Camera,
  ArrowLeft,
  ArrowRight,
  Check,
  AlertCircle,
} from "@/components/ui/Icons";
import { useSimulatedLoading, useLoadingOnChange, useAsyncAction } from "@/hooks/useLoading";
import { SECTION_LOAD_MS } from "@/lib/loading";
import { CorporateProfileSkeleton, FormSkeleton } from "@/components/ui/skeleton";
import ImageWithSkeleton from "@/components/ui/ImageWithSkeleton";
import ActionButton from "@/components/ui/ActionButton";
import {
  CorporateProfileData,
  CorporateValidationErrors,
  INITIAL_CORPORATE_PROFILE,
  INDUSTRY_TYPES,
  validateCorporateProfile,
  validateCorporateImage,
  saveCorporateProfileLocally,
  loadCorporateProfileLocally,
} from "@/lib/corporateValidation";
import {
  COUNTRIES,
  getStatesForCountry,
  getCitiesForState,
} from "@/lib/locationData";
import { Logo } from "@/components/ui/Logo";
import { useToast } from "@/components/common/Toast";
import { getSession } from "@/lib/mockStore";

const TABS = [
  { id: 1, label: "Basic Info", icon: Building2 },
  { id: 2, label: "Contact", icon: MapPin },
  { id: 3, label: "Legal & Tax", icon: ShieldCheck },
  { id: 4, label: "Authorized Person", icon: User },
];

export default function CorporateOnboardingPage() {
  const router = useRouter();
  const { showToast } = useToast();

  const [currentTab, setCurrentTab] = useState(1);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [formData, setFormData] = useState<CorporateProfileData>(INITIAL_CORPORATE_PROFILE);
  const [fieldErrors, setFieldErrors] = useState<CorporateValidationErrors>({});
  const [storeReady, setStoreReady] = useState(false);

  useEffect(() => {
    const saved = loadCorporateProfileLocally();
    const session = getSession();
    const user = session?.user;

    setFormData((prev) => {
      const base = saved ? { ...prev, ...saved } : { ...prev };
      if (user) {
        if (!base.companyName && user.companyName) base.companyName = user.companyName;
        if (!base.officialEmail && user.email) base.officialEmail = user.email;
        if (!base.phone && user.mobileNumber) base.phone = `+91 ${user.mobileNumber}`;
        if (!base.authFullName && user.fullName) base.authFullName = user.fullName;
        if (!base.authEmail && user.email) base.authEmail = user.email;
        if (!base.authPhone && user.mobileNumber) base.authPhone = `+91 ${user.mobileNumber}`;
      }
      return base;
    });
    setStoreReady(true);
  }, []);

  const isPageLoading = useSimulatedLoading("corporate-onboarding", { ready: storeReady });
  const isTabLoading = useLoadingOnChange([currentTab], SECTION_LOAD_MS, 0);

  const validation = useMemo(() => validateCorporateProfile(formData), [formData]);
  const { completedCount, totalRequiredCount, percentage } = validation;

  const statesList = useMemo(
    () => (formData.country ? getStatesForCountry(formData.country) : []),
    [formData.country]
  );
  const citiesList = useMemo(
    () =>
      formData.country && formData.state
        ? getCitiesForState(formData.state, formData.country)
        : [],
    [formData.country, formData.state]
  );

  const handleFieldChange = (field: keyof CorporateProfileData, value: string) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "country") {
        next.state = "";
        next.city = "";
      } else if (field === "state") {
        next.city = "";
      }
      return next;
    });
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    targetField: "companyLogoUrl" | "authPhotoUrl"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const check = validateCorporateImage(file);
    if (!check.valid) {
      showToast(check.error || "Invalid image file", "error");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        handleFieldChange(targetField, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const { run: executeSubmit, pending: isSubmitting } = useAsyncAction(async () => {
    saveCorporateProfileLocally(formData);
    showToast("Corporate profile saved! Please accept Terms & Conditions to continue.");
    router.push("/corporate/terms");
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAttemptedSubmit(true);

    const check = validateCorporateProfile(formData);
    if (!check.isValid) {
      setFieldErrors(check.errors);
      // Jump to the first tab that contains an error
      const tab1Fields = ["companyName", "industryType", "companyType", "establishedYear", "websiteUrl"];
      const tab2Fields = ["officialEmail", "phone", "address", "country", "state", "city", "pinCode"];
      const tab3Fields = ["gstNumber", "cinNumber", "companyPan"];
      const firstErrKey = Object.keys(check.errors)[0];

      if (tab1Fields.includes(firstErrKey)) setCurrentTab(1);
      else if (tab2Fields.includes(firstErrKey)) setCurrentTab(2);
      else if (tab3Fields.includes(firstErrKey)) setCurrentTab(3);
      else setCurrentTab(4);

      showToast("Please complete all required highlighted fields.", "error");
      return;
    }

    void executeSubmit();
  };

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const renderError = (field: string) => {
    const err = attemptedSubmit ? validation.errors[field] || fieldErrors[field] : fieldErrors[field];
    if (!err) return null;
    return (
      <p className="text-[11px] font-bold text-rose-600 mt-1 flex items-center gap-1">
        <AlertCircle className="w-3 h-3 shrink-0" />
        <span>{err}</span>
      </p>
    );
  };

  const inputClass = (field: string) => {
    const hasErr = Boolean(
      (attemptedSubmit && validation.errors[field]) || fieldErrors[field]
    );
    return `w-full px-4 py-2.5 rounded-2xl bg-slate-50 border text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white transition-all ${
      hasErr ? "border-rose-400 focus:border-rose-500" : "border-slate-200 focus:border-[#0055F6]"
    }`;
  };

  if (isPageLoading) {
    return <CorporateProfileSkeleton isOnboarding />;
  }

  return (
    <div className="min-h-dvh bg-[#F8FAFD] text-slate-900 flex flex-col justify-between selection:bg-[#0055F6] selection:text-white">
      {/* Top Header */}
      <header className="w-full px-4 sm:px-8 lg:px-12 py-3.5 sm:py-4 bg-white border-b border-slate-100 flex items-center justify-between sticky top-0 z-20">
        <Link href="/" className="flex items-center select-none">
          <Logo size="sm" />
        </Link>
        <Link
          href="/select-role"
          className="text-xs sm:text-sm font-bold text-slate-500 hover:text-[#0055F6] flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Change Role</span>
        </Link>
      </header>

      <main className="w-full px-4 sm:px-8 lg:px-12 py-6 sm:py-8 flex-1 space-y-6">
        {/* Top Progress Card */}
        <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0055F6]">
              Corporate Verification &amp; Setup
            </p>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Company Profile Setup
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Complete your organization details to unlock enterprise hiring &amp; legal projects.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="relative w-20 h-20 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r={radius} stroke="#E2E8F0" strokeWidth="8" fill="none" />
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  stroke="#0055F6"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeOpacity={percentage > 0 ? 1 : 0}
                  className="transition-all duration-300"
                />
              </svg>
              <span className="absolute text-sm font-black text-slate-900">{percentage}%</span>
            </div>
            <div className="text-xs">
              <p className="font-extrabold text-slate-900">
                {completedCount} / {totalRequiredCount}
              </p>
              <p className="text-slate-500 font-medium">Required Fields</p>
            </div>
          </div>
        </div>

        {/* 4 Step Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCurrentTab(tab.id)}
                className={`p-3 rounded-2xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                  active
                    ? "bg-[#0055F6] text-white border-[#0055F6] shadow-md shadow-blue-500/20"
                    : "bg-white text-slate-600 border-slate-200/80 hover:border-[#0055F6]/50"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-5 sm:p-8 border border-slate-100 shadow-xs space-y-6"
        >
          {isTabLoading ? (
            <div role="status" aria-busy="true" className="py-2">
              <span className="sr-only">Loading</span>
              <FormSkeleton fields={6} columns={2} />
            </div>
          ) : (
            <>
          {/* TAB 1: Basic Company Information */}
          {currentTab === 1 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-lg font-extrabold text-slate-900">
                  1. Basic Company Information
                </h2>
                <p className="text-xs text-slate-500">
                  Core enterprise identity details. Fields marked with * are required.
                </p>
              </div>

              {/* Company Logo Upload (Optional) */}
              <div className="flex items-center gap-4">
                <label className="relative w-16 h-16 rounded-2xl bg-slate-100 border border-dashed border-slate-300 hover:border-[#0055F6] flex items-center justify-center cursor-pointer overflow-hidden shrink-0">
                  <ImageWithSkeleton
                    src={formData.companyLogoUrl}
                    alt="Company Logo"
                    fallbackNode={<Camera className="w-5 h-5 text-slate-400" />}
                    containerClassName="relative w-full h-full"
                    className="w-full h-full object-cover"
                  />
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => handleImageUpload(e, "companyLogoUrl")}
                    className="hidden"
                  />
                </label>
                <div>
                  <p className="text-sm font-bold text-slate-900">Company Logo</p>
                  <p className="text-xs text-slate-500">PNG or JPG up to 2 MB</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                <div className="md:col-span-2 lg:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Company Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => handleFieldChange("companyName", e.target.value)}
                    placeholder="e.g., ABC Technologies Pvt Ltd"
                    className={inputClass("companyName")}
                  />
                  {renderError("companyName")}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Industry Type <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={formData.industryType}
                    onChange={(e) => handleFieldChange("industryType", e.target.value)}
                    className={inputClass("industryType")}
                  >
                    <option value="">Select Industry Type</option>
                    {INDUSTRY_TYPES.map((industry) => (
                      <option key={industry} value={industry}>
                        {industry}
                      </option>
                    ))}
                  </select>
                  {renderError("industryType")}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Company Type <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={formData.companyType}
                    onChange={(e) => handleFieldChange("companyType", e.target.value)}
                    className={inputClass("companyType")}
                  >
                    <option value="">Select Company Type</option>
                    <option value="Private Limited">Private Limited</option>
                    <option value="Public Limited">Public Limited</option>
                    <option value="LLP">Limited Liability Partnership (LLP)</option>
                    <option value="Partnership">Partnership</option>
                    <option value="One Person Company (OPC)">One Person Company (OPC)</option>
                    <option value="Sole Proprietorship">Sole Proprietorship</option>
                  </select>
                  {renderError("companyType")}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Established Year (Optional)
                  </label>
                  <input
                    type="number"
                    value={formData.establishedYear}
                    onChange={(e) => handleFieldChange("establishedYear", e.target.value)}
                    placeholder="e.g., 2020"
                    className={inputClass("establishedYear")}
                  />
                  {renderError("establishedYear")}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Company Size (Optional)
                  </label>
                  <select
                    value={formData.companySize}
                    onChange={(e) => handleFieldChange("companySize", e.target.value)}
                    className={inputClass("companySize")}
                  >
                    <option value="">Select Company Size</option>
                    <option value="1–10 Employees">1–10 Employees</option>
                    <option value="11–50 Employees">11–50 Employees</option>
                    <option value="51–100 Employees">51–100 Employees</option>
                    <option value="100–500 Employees">100–500 Employees</option>
                    <option value="500+ Employees">500+ Employees</option>
                  </select>
                </div>

                <div className="md:col-span-2 lg:col-span-3">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Website URL
                  </label>
                  <input
                    type="text"
                    value={formData.websiteUrl}
                    onChange={(e) => handleFieldChange("websiteUrl", e.target.value)}
                    placeholder="e.g., www.example.com"
                    className={inputClass("websiteUrl")}
                  />
                  {renderError("websiteUrl")}
                </div>

                <div className="md:col-span-2 lg:col-span-3">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Company Description
                  </label>
                  <textarea
                    rows={3}
                    value={formData.companyDescription}
                    onChange={(e) => handleFieldChange("companyDescription", e.target.value)}
                    placeholder="Brief overview about your company and legal requirements..."
                    className={`${inputClass("companyDescription")} resize-none`}
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Contact Information */}
          {currentTab === 2 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-lg font-extrabold text-slate-900">
                  2. Contact Information
                </h2>
                <p className="text-xs text-slate-500">
                  Official enterprise communication &amp; office location details.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Official Email <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="email"
                      value={formData.officialEmail}
                      onChange={(e) => handleFieldChange("officialEmail", e.target.value)}
                      placeholder="info@example.com"
                      className={`${inputClass("officialEmail")} pl-10`}
                    />
                  </div>
                  {renderError("officialEmail")}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleFieldChange("phone", e.target.value)}
                      placeholder="+91 98765 43210"
                      className={`${inputClass("phone")} pl-10`}
                    />
                  </div>
                  {renderError("phone")}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    PIN Code <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.pinCode}
                    onChange={(e) => handleFieldChange("pinCode", e.target.value)}
                    placeholder="e.g., 641001"
                    className={inputClass("pinCode")}
                  />
                  {renderError("pinCode")}
                </div>

                <div className="md:col-span-2 lg:col-span-3">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Office Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => handleFieldChange("address", e.target.value)}
                    placeholder="Building, Street, Area"
                    className={inputClass("address")}
                  />
                  {renderError("address")}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Country <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={formData.country}
                    onChange={(e) => handleFieldChange("country", e.target.value)}
                    className={inputClass("country")}
                  >
                    <option value="">Select Country</option>
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  {renderError("country")}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    State <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={formData.state}
                    onChange={(e) => handleFieldChange("state", e.target.value)}
                    disabled={!formData.country}
                    className={inputClass("state")}
                  >
                    <option value="">
                      {formData.country ? "Select State" : "Select Country first"}
                    </option>
                    {statesList.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {renderError("state")}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    City <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={formData.city}
                    onChange={(e) => handleFieldChange("city", e.target.value)}
                    disabled={!formData.state}
                    className={inputClass("city")}
                  >
                    <option value="">
                      {formData.state ? "Select City" : "Select State first"}
                    </option>
                    {citiesList.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                  {renderError("city")}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Legal & Business Information */}
          {currentTab === 3 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-lg font-extrabold text-slate-900">
                  3. Legal &amp; Business Information
                </h2>
                <p className="text-xs text-slate-500">
                  Used for tax invoicing &amp; business verification depending on engagement type. Not mandatory for initial setup.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    GST Number
                  </label>
                  <input
                    type="text"
                    value={formData.gstNumber}
                    onChange={(e) => handleFieldChange("gstNumber", e.target.value.toUpperCase())}
                    placeholder="e.g., 33AABCU9603R1ZM"
                    className={inputClass("gstNumber")}
                  />
                  {renderError("gstNumber")}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    CIN Number
                  </label>
                  <input
                    type="text"
                    value={formData.cinNumber}
                    onChange={(e) => handleFieldChange("cinNumber", e.target.value.toUpperCase())}
                    placeholder="e.g., U72900TN2020PTC135790"
                    className={inputClass("cinNumber")}
                  />
                  {renderError("cinNumber")}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Company PAN
                  </label>
                  <input
                    type="text"
                    value={formData.companyPan}
                    onChange={(e) => handleFieldChange("companyPan", e.target.value.toUpperCase())}
                    placeholder="e.g., AABCU9603R"
                    className={inputClass("companyPan")}
                  />
                  {renderError("companyPan")}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Company TAN Number
                  </label>
                  <input
                    type="text"
                    value={formData.registrationNumber}
                    onChange={(e) =>
                      handleFieldChange("registrationNumber", e.target.value.toUpperCase())
                    }
                    placeholder="e.g., CHEM12345A"
                    className={inputClass("registrationNumber")}
                  />
                  {renderError("registrationNumber")}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Office Address
                    </label>
                    {formData.address && (
                      <button
                        type="button"
                        onClick={() =>
                          handleFieldChange(
                            "registeredOfficeAddress",
                            `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pinCode}`
                          )
                        }
                        className="text-[11px] font-bold text-[#0055F6] hover:underline"
                      >
                        Same as Contact Address
                      </button>
                    )}
                  </div>
                  <textarea
                    rows={3}
                    value={formData.registeredOfficeAddress}
                    onChange={(e) =>
                      handleFieldChange("registeredOfficeAddress", e.target.value)
                    }
                    placeholder="Official registered office address..."
                    className={`${inputClass("registeredOfficeAddress")} resize-none`}
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Billing Address
                    </label>
                    {(formData.registeredOfficeAddress || formData.address) && (
                      <button
                        type="button"
                        onClick={() =>
                          handleFieldChange(
                            "billingAddress",
                            formData.registeredOfficeAddress ||
                              `${formData.address}, ${formData.city}, ${formData.state} - ${formData.pinCode}`
                          )
                        }
                        className="text-[11px] font-bold text-[#0055F6] hover:underline"
                      >
                        Same as Office Address
                      </button>
                    )}
                  </div>
                  <textarea
                    rows={3}
                    value={formData.billingAddress || ""}
                    onChange={(e) =>
                      handleFieldChange("billingAddress", e.target.value)
                    }
                    placeholder="Company billing address..."
                    className={`${inputClass("billingAddress")} resize-none`}
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Authorized Person Details */}
          {currentTab === 4 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-lg font-extrabold text-slate-900">
                  4. Authorized Person Details
                </h2>
                <p className="text-xs text-slate-500">
                  Primary corporate administrator managing legal hiring on CounselCore.
                </p>
              </div>

              {/* Profile Photo Upload (Optional) */}
              <div className="flex items-center gap-4">
                <label className="relative w-16 h-16 rounded-full bg-slate-100 border border-dashed border-slate-300 hover:border-[#0055F6] flex items-center justify-center cursor-pointer overflow-hidden shrink-0">
                  <ImageWithSkeleton
                    src={formData.authPhotoUrl}
                    alt="Admin Photo"
                    fallbackNode={<Camera className="w-5 h-5 text-slate-400" />}
                    containerClassName="relative w-full h-full"
                    className="w-full h-full object-cover"
                  />
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => handleImageUpload(e, "authPhotoUrl")}
                    className="hidden"
                  />
                </label>
                <div>
                  <p className="text-sm font-bold text-slate-900">Profile Photo</p>
                  <p className="text-xs text-slate-500">PNG or JPG up to 2 MB</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.authFullName}
                    onChange={(e) => handleFieldChange("authFullName", e.target.value)}
                    placeholder="e.g., Sarah Chen"
                    className={inputClass("authFullName")}
                  />
                  {renderError("authFullName")}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Designation <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.authDesignation}
                    onChange={(e) => handleFieldChange("authDesignation", e.target.value)}
                    placeholder="e.g., CEO / Legal Manager"
                    className={inputClass("authDesignation")}
                  />
                  {renderError("authDesignation")}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Department <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.authDepartment}
                    onChange={(e) => handleFieldChange("authDepartment", e.target.value)}
                    placeholder="e.g., Management / Legal"
                    className={inputClass("authDepartment")}
                  />
                  {renderError("authDepartment")}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Official Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.authEmail}
                    onChange={(e) => handleFieldChange("authEmail", e.target.value)}
                    placeholder="admin@example.com"
                    className={inputClass("authEmail")}
                  />
                  {renderError("authEmail")}
                </div>

                <div className="md:col-span-2 lg:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Contact Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.authPhone}
                    onChange={(e) => handleFieldChange("authPhone", e.target.value)}
                    placeholder="+91 98765 43210"
                    className={inputClass("authPhone")}
                  />
                  {renderError("authPhone")}
                </div>
              </div>
            </div>
          )}

          {/* Footer Navigation */}
          <div className="pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
            {currentTab > 1 ? (
              <button
                type="button"
                onClick={() => setCurrentTab((t) => t - 1)}
                className="px-5 py-2.5 rounded-full border border-slate-200 hover:border-slate-300 text-slate-700 text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
            ) : (
              <div />
            )}

            {currentTab < 4 ? (
              <button
                type="button"
                onClick={() => setCurrentTab((t) => t + 1)}
                className="px-6 py-2.5 rounded-full bg-[#0055F6] hover:bg-[#0047D4] text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-md shadow-blue-500/20 transition-all"
              >
                <span>Next Step</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <ActionButton
                type="submit"
                pending={isSubmitting}
                pendingLabel="Saving..."
                className="px-7 py-2.5 rounded-full bg-[#0055F6] hover:bg-[#0047D4] disabled:opacity-70 text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-md shadow-blue-500/25 transition-all"
              >
                <Check className="w-4 h-4" />
                <span>Save &amp; Continue to Terms</span>
              </ActionButton>
            )}
          </div>
            </>
          )}
        </form>
      </main>
    </div>
  );
}
