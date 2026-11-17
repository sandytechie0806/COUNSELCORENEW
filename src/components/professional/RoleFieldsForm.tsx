"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  DynamicProfileFormData,
  ValidationErrors,
  STATE_BAR_COUNCILS,
  COURT_JURISDICTIONS,
  ProfessionalRole,
  COUNTRIES,
  getStatesForCountry,
  getCitiesForState,
  isCityInState,
  formatLocationString,
  parseLocationString,
} from "@/lib/validation";
import SearchableRoleSelect from "./SearchableRoleSelect";
import SearchableSelect from "./SearchableSelect";
import MultiSelectChips from "./MultiSelectChips";
import DocumentUploader from "./DocumentUploader";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  FileCheck2,
  Calendar,
  Building2,
  Award,
  Camera,
  CheckCircle2,
  AlertCircle,
  Shield,
  FileBadge,
} from "lucide-react";

interface RoleFieldsFormProps {
  currentTab: number;
  formData: DynamicProfileFormData;
  fieldErrors: ValidationErrors;
  onChangeRole: (newRole: ProfessionalRole) => void;
  onFieldChange: (field: string, value: any) => void;
  onMultipleFieldsChange?: (updates: Partial<DynamicProfileFormData>) => void;
  onPhotoUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onUsePresetPhoto: () => void;
  onOpenVerify: (type: "email" | "phone") => void;
}

export default function RoleFieldsForm({
  currentTab,
  formData,
  fieldErrors,
  onChangeRole,
  onFieldChange,
  onMultipleFieldsChange,
  onPhotoUpload,
  onUsePresetPhoto,
  onOpenVerify,
}: RoleFieldsFormProps) {
  const role = formData.role;

  // Location Cascading State (Country -> State -> City)
  const parsedLoc = useMemo(() => parseLocationString(formData.location || ""), [formData.location]);

  // Use explicit formData field values when present; don't fall back to parsedLoc if explicitly empty
  const currentCountry = (typeof formData.country === "string" && formData.country.trim())
    ? formData.country
    : (parsedLoc.country || "India");

  const currentState = (typeof formData.state === "string" && formData.state.trim())
    ? formData.state
    : (parsedLoc.state || "");

  // If formData.city is explicitly set (even as ""), respect it. Also ensure city != state.
  const rawCity = typeof formData.city === "string"
    ? formData.city
    : (parsedLoc.city || "");
  const currentCity = (rawCity && currentState && rawCity.trim().toLowerCase() === currentState.trim().toLowerCase())
    ? ""
    : rawCity;

  // Available states for selected country
  const availableStates = useMemo(() => getStatesForCountry(currentCountry), [currentCountry]);

  // Available cities for selected state
  const availableCities = useMemo(
    () => getCitiesForState(currentState, currentCountry),
    [currentState, currentCountry]
  );

  // Manual city entry mode (for custom towns or when not in predefined list)
  const [isCustomCityMode, setIsCustomCityMode] = useState<boolean>(false);

  useEffect(() => {
    // Only enable custom mode if city is non-empty, NOT identical to state, and not in the list
    if (
      currentCity &&
      currentState &&
      currentCity.trim().toLowerCase() !== currentState.trim().toLowerCase() &&
      availableCities.length > 0 &&
      !availableCities.includes(currentCity)
    ) {
      setIsCustomCityMode(true);
    } else if (!currentCity) {
      setIsCustomCityMode(false);
    }
  }, [currentCity, currentState, availableCities]);

  const handleCountrySelect = (newCountry: string) => {
    setIsCustomCityMode(false);
    const updates: Partial<DynamicProfileFormData> = {
      country: newCountry,
      state: "",
      city: "",
      location: formatLocationString("", "", newCountry),
    };
    if (onMultipleFieldsChange) {
      onMultipleFieldsChange(updates);
    } else {
      onFieldChange("country", newCountry);
      onFieldChange("state", "");
      onFieldChange("city", "");
      onFieldChange("location", updates.location);
    }
  };

  const handleStateSelect = (newState: string) => {
    // When state changes, always reset city to empty so the user can choose City/District themselves!
    setIsCustomCityMode(false);

    const updates: Partial<DynamicProfileFormData> = {
      country: currentCountry,
      state: newState,
      city: "",
      location: formatLocationString("", newState, currentCountry),
    };

    if (onMultipleFieldsChange) {
      onMultipleFieldsChange(updates);
    } else {
      onFieldChange("state", newState);
      onFieldChange("city", "");
      onFieldChange("location", updates.location);
    }
  };

  const handleCitySelect = (newCity: string) => {
    if (newCity === "Other (Enter city manually)") {
      setIsCustomCityMode(true);
      return;
    }
    const updates: Partial<DynamicProfileFormData> = {
      country: currentCountry,
      state: currentState,
      city: newCity,
      location: formatLocationString(newCity, currentState, currentCountry),
    };
    setIsCustomCityMode(false);
    if (onMultipleFieldsChange) {
      onMultipleFieldsChange(updates);
    } else {
      onFieldChange("city", newCity);
      onFieldChange("location", updates.location);
    }
  };

  const handleCustomCityChange = (customCity: string) => {
    const updates: Partial<DynamicProfileFormData> = {
      country: currentCountry,
      state: currentState,
      city: customCity,
      location: formatLocationString(customCity, currentState, currentCountry),
    };
    if (onMultipleFieldsChange) {
      onMultipleFieldsChange(updates);
    } else {
      onFieldChange("city", customCity);
      onFieldChange("location", updates.location);
    }
  };

  // Dynamic Role-Specific Placeholders for Full Name
  const getNamePlaceholder = (r: ProfessionalRole | "") => {
    switch (r) {
      case "Advocate":
        return "e.g. Adv. Surya V";
      case "Chartered Accountant (CA)":
        return "e.g. CA Surya V";
      case "Company Secretary (CS)":
        return "e.g. CS Surya V";
      case "Cost and Management Accountant (CMA)":
        return "e.g. CMA Surya V";
      case "Lawyer / Legal Practitioner":
        return "e.g. Surya V (Legal Counsel)";
      case "Legal Consultant":
        return "e.g. Surya V (Legal Consultant)";
      case "Other Eligible Professional":
        return "e.g. Surya V (Insolvency Professional / Valuer)";
      default:
        return "e.g. Surya V";
    }
  };

  // Dynamic Role-Specific Placeholders for Email
  const getEmailPlaceholder = (r: ProfessionalRole | "") => {
    switch (r) {
      case "Advocate":
        return "e.g. adv.surya@gmail.com";
      case "Chartered Accountant (CA)":
        return "e.g. ca.surya@gmail.com";
      case "Company Secretary (CS)":
        return "e.g. cs.surya@gmail.com";
      case "Cost and Management Accountant (CMA)":
        return "e.g. cma.surya@gmail.com";
      case "Lawyer / Legal Practitioner":
        return "e.g. surya.lawyer@gmail.com";
      case "Legal Consultant":
        return "e.g. surya.consulting@gmail.com";
      case "Other Eligible Professional":
        return "e.g. surya.expert@gmail.com";
      default:
        return "e.g. surya@gmail.com";
    }
  };

  // Dynamic Role-Specific Placeholders for Bio
  const getBioPlaceholder = (r: ProfessionalRole | "") => {
    switch (r) {
      case "Advocate":
        return "Describe your courtroom litigation experience, Bar Council credentials, trial track record, and appellate practice before High Courts or Tribunals (min 100 characters)...";
      case "Chartered Accountant (CA)":
        return "Describe your experience in statutory audits, corporate taxation, MCA filings, transfer pricing, and financial advisory for corporate clients (min 100 characters)...";
      case "Company Secretary (CS)":
        return "Describe your secretarial audit track record, board governance experience, SEBI LODR compliance advisory, and annual ROC filings (min 100 characters)...";
      case "Cost and Management Accountant (CMA)":
        return "Describe your cost accounting audit practice, activity-based costing, working capital advisory, and financial management for industrial clients (min 100 characters)...";
      case "Lawyer / Legal Practitioner":
        return "Describe your commercial contract vetting, regulatory compliance, corporate deal negotiations, and law firm or in-house legal practice (min 100 characters)...";
      case "Legal Consultant":
        return "Describe your high-level legal advisory, cross-border transactional analysis, policy formulation, and commercial risk advisory expertise (min 100 characters)...";
      case "Other Eligible Professional":
        return "Describe your certified professional expertise, licensing authority background, corporate valuation/investigation engagements, and track record (min 100 characters)...";
      default:
        return "Describe your professional background, past high-profile engagements, and client track record (min 100 characters)...";
    }
  };

  // ----------------------------------------------------
  // TAB 1: Role Selection & Common Basic Information
  // ----------------------------------------------------
  if (currentTab === 1) {
    return (
      <div className="space-y-6">
        {/* Basic Contact & Identity Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* 1. Full Name */}
          <div className="w-full">
            <label className="block text-sm font-bold text-slate-800 mb-1.5">
              Full Name <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => onFieldChange("fullName", e.target.value)}
                placeholder={getNamePlaceholder(role)}
                className={`w-full pl-10 pr-4 py-3 bg-white rounded-2xl border text-sm focus:outline-none transition-all ${
                  fieldErrors.fullName
                    ? "border-red-400 ring-2 ring-red-100 bg-red-50/10"
                    : "border-slate-200 focus:border-[#0055F6] focus:ring-4 focus:ring-[#0055F6]/10"
                }`}
              />
            </div>
            {fieldErrors.fullName && (
              <p className="text-xs text-red-500 mt-1 font-medium">{fieldErrors.fullName}</p>
            )}
          </div>

          {/* 2. Select Your Professional Role (Searchable Dropdown in standard card format) */}
          <SearchableRoleSelect
            value={formData.role}
            onChange={onChangeRole}
            error={fieldErrors.role}
          />

          {/* 3. Email Address */}
          <div className="w-full">
            <label className="block text-sm font-bold text-slate-800 mb-1.5">
              Email Address <span className="text-red-500">*</span>
            </label>
            <div className="relative flex items-center">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => onFieldChange("email", e.target.value)}
                placeholder={getEmailPlaceholder(role)}
                className={`w-full pl-10 pr-24 py-3 bg-white rounded-2xl border text-sm focus:outline-none transition-all ${
                  fieldErrors.email
                    ? "border-red-400 ring-2 ring-red-100 bg-red-50/10"
                    : "border-slate-200 focus:border-[#0055F6] focus:ring-4 focus:ring-[#0055F6]/10"
                }`}
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2">
                {formData.isEmailVerified ? (
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Verified
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenVerify("email")}
                    className="text-xs font-bold text-[#0055F6] hover:bg-blue-50 px-2.5 py-1 rounded-lg transition-colors"
                  >
                    Verify
                  </button>
                )}
              </div>
            </div>
            {fieldErrors.email && (
              <p className="text-xs text-red-500 mt-1 font-medium">{fieldErrors.email}</p>
            )}
          </div>

          {/* 4. Phone Number */}
          <div className="w-full">
            <label className="block text-sm font-bold text-slate-800 mb-1.5">
              Mobile Number <span className="text-red-500">*</span>
            </label>
            <div className="relative flex items-center">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 flex items-center gap-1 text-slate-500 text-xs font-semibold">
                <span>+91</span>
              </div>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => onFieldChange("phone", e.target.value)}
                placeholder="9876543210"
                maxLength={10}
                className={`w-full pl-14 pr-24 py-3 bg-white rounded-2xl border text-sm focus:outline-none transition-all ${
                  fieldErrors.phone
                    ? "border-red-400 ring-2 ring-red-100 bg-red-50/10"
                    : "border-slate-200 focus:border-[#0055F6] focus:ring-4 focus:ring-[#0055F6]/10"
                }`}
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2">
                {formData.isPhoneVerified ? (
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Verified
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenVerify("phone")}
                    className="text-xs font-bold text-[#0055F6] hover:bg-blue-50 px-2.5 py-1 rounded-lg transition-colors"
                  >
                    Verify OTP
                  </button>
                )}
              </div>
            </div>
            {fieldErrors.phone && (
              <p className="text-xs text-red-500 mt-1 font-medium">{fieldErrors.phone}</p>
            )}
          </div>

          {/* 5. Cascading Office Location: Country, State, City */}
          <div className="w-full md:col-span-2 space-y-2 pt-1">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <label className="block text-sm font-bold text-slate-800">
                Office Location <span className="text-red-500">*</span>
              </label>
              {currentCity && currentState && (
                <span className="text-xs font-semibold text-[#0055F6] bg-blue-50 px-3 py-1 rounded-full border border-blue-100 flex items-center gap-1.5 w-fit">
                  <MapPin className="w-3.5 h-3.5 text-[#0055F6]" />
                  <span>
                    {currentCity}, {currentState}, {currentCountry}
                  </span>
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 items-start">
              {/* Box 1: Country */}
              <div>
                <SearchableSelect
                  label="Country"
                  required
                  options={COUNTRIES}
                  value={currentCountry}
                  onChange={handleCountrySelect}
                  placeholder="Select Country..."
                  error={fieldErrors.country}
                />
              </div>

              {/* Box 2: State / Union Territory */}
              <div>
                <SearchableSelect
                  label="State / Union Territory"
                  required
                  options={availableStates}
                  value={currentState}
                  onChange={handleStateSelect}
                  placeholder={currentCountry ? "Select State / UT..." : "Select Country first"}
                  error={fieldErrors.state}
                />
              </div>

              {/* Box 3: City / District */}
              <div>
                {!isCustomCityMode ? (
                  <div className="space-y-1">
                    <SearchableSelect
                      label="City / District"
                      required
                      options={
                        availableCities.length > 0
                          ? [...availableCities, "Other (Enter city manually)"]
                          : []
                      }
                      value={currentCity}
                      onChange={(selected) => {
                        if (selected === "Other (Enter city manually)") {
                          setIsCustomCityMode(true);
                        } else {
                          handleCitySelect(selected);
                        }
                      }}
                      placeholder={
                        currentState
                          ? `Select City in ${currentState}...`
                          : "Select State first"
                      }
                      error={
                        fieldErrors.city ||
                        (fieldErrors.location && !fieldErrors.country && !fieldErrors.state
                          ? fieldErrors.location
                          : undefined)
                      }
                    />
                    {currentState && availableCities.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setIsCustomCityMode(true)}
                        className="text-[11px] font-semibold text-[#0055F6] hover:underline pl-1"
                      >
                        Can't find your city? Enter manually
                      </button>
                    )}
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-sm font-bold text-slate-800">
                        City / District <span className="text-red-500">*</span>
                      </label>
                      {availableCities.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setIsCustomCityMode(false)}
                          className="text-xs font-semibold text-[#0055F6] hover:underline"
                        >
                          Choose from list
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={currentCity}
                        onChange={(e) => handleCustomCityChange(e.target.value)}
                        placeholder={
                          currentState
                            ? `Enter city in ${currentState}`
                            : "Select state first"
                        }
                        disabled={!currentState}
                        className={`w-full pl-10 pr-4 py-3 bg-white rounded-2xl border text-sm focus:outline-none transition-all ${
                          fieldErrors.city || fieldErrors.location
                            ? "border-red-400 ring-2 ring-red-100 bg-red-50/10"
                            : "border-slate-200 focus:border-[#0055F6] focus:ring-4 focus:ring-[#0055F6]/10"
                        } ${!currentState ? "opacity-60 cursor-not-allowed bg-slate-50" : ""}`}
                      />
                    </div>
                    {(fieldErrors.city || fieldErrors.location) && (
                      <p className="text-xs text-red-500 mt-1 font-medium">
                        {fieldErrors.city || fieldErrors.location}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Profile Photo Uploader */}
        <div className="p-4 bg-slate-50/60 rounded-2xl border border-slate-200/80">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 overflow-hidden flex items-center justify-center shrink-0 shadow-sm">
                {formData.photoUrl ? (
                  <img
                    src={formData.photoUrl}
                    alt="Profile Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Camera className="w-5 h-5 text-slate-400" />
                )}
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-900">
                  Profile Photo <span className="text-red-500">*</span>
                </label>
                <p className="text-xs text-slate-500">
                  Professional headshot. JPG, JPEG, PNG or WEBP (Max 5 MB).
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <label className="cursor-pointer px-4 py-2 bg-[#0055F6] hover:bg-[#0047D4] text-white rounded-xl text-xs font-bold transition-all shadow-sm">
                Browse Photo
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={onPhotoUpload}
                  className="hidden"
                />
              </label>
              <button
                type="button"
                onClick={onUsePresetPhoto}
                className="px-3.5 py-2 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 rounded-xl text-xs font-semibold hover:bg-slate-50 transition-all"
              >
                Use Sample Photo
              </button>
            </div>
          </div>
          {fieldErrors.photoUrl && (
            <p className="text-xs text-red-500 mt-2 font-medium">{fieldErrors.photoUrl}</p>
          )}
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // TAB 2: Dynamic Role-Specific Credentials & Experience
  // ----------------------------------------------------
  if (currentTab === 2) {
    if (!role) {
      return (
        <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-300">
          <AlertCircle className="w-8 h-8 text-amber-500 mx-auto mb-2" />
          <p className="text-sm font-bold text-slate-800">
            Please go back to Tab 1 and select your Professional Role first.
          </p>
        </div>
      );
    }

    return (
      <div className="space-y-6 animate-in fade-in">
        {/* 1. Advocate Credentials */}
        {role === "Advocate" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Professional Title */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Professional Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.professionalTitle || ""}
                onChange={(e) => onFieldChange("professionalTitle", e.target.value)}
                placeholder="e.g. Senior Advocate / High Court Counsel"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.professionalTitle && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.professionalTitle}</p>
              )}
            </div>

            {/* State Bar Council */}
            <SearchableSelect
              label="State Bar Council"
              required
              options={STATE_BAR_COUNCILS}
              value={formData.stateBarCouncil || ""}
              onChange={(val) => onFieldChange("stateBarCouncil", val)}
              placeholder="Select State Bar Council..."
              error={fieldErrors.stateBarCouncil}
            />

            {/* Bar Council Enrollment Number */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Bar Council Enrollment Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.barCouncilEnrollmentNumber || ""}
                onChange={(e) => onFieldChange("barCouncilEnrollmentNumber", e.target.value.toUpperCase())}
                placeholder="e.g. MS/1234/2018 or D/567/2015"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.barCouncilEnrollmentNumber && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.barCouncilEnrollmentNumber}</p>
              )}
            </div>

            {/* Enrollment Date */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Enrollment Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={formData.enrollmentDate || ""}
                onChange={(e) => onFieldChange("enrollmentDate", e.target.value)}
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.enrollmentDate && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.enrollmentDate}</p>
              )}
            </div>

            {/* Years of Practice */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Years of Practice <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="0"
                max="60"
                value={formData.yearsOfPractice ?? ""}
                onChange={(e) => onFieldChange("yearsOfPractice", e.target.value.replace(/\D/g, ""))}
                placeholder="e.g. 8"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.yearsOfPractice && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.yearsOfPractice}</p>
              )}
            </div>

            {/* Court / Jurisdiction */}
            <SearchableSelect
              label="Primary Court / Jurisdiction"
              required
              options={COURT_JURISDICTIONS}
              value={formData.courtJurisdiction || ""}
              onChange={(val) => onFieldChange("courtJurisdiction", val)}
              placeholder="Select Court / Tribunal..."
              error={fieldErrors.courtJurisdiction}
            />

            {/* Education / Law Degree */}
            <div className="w-full md:col-span-2">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Education / Law Degree & University <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.educationLawDegree || ""}
                onChange={(e) => onFieldChange("educationLawDegree", e.target.value)}
                placeholder="e.g. B.A. LL.B (Hons) - National Law School of India University, Bangalore"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.educationLawDegree && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.educationLawDegree}</p>
              )}
            </div>
          </div>
        )}

        {/* 2. Lawyer / Legal Practitioner Credentials */}
        {role === "Lawyer / Legal Practitioner" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Law Degree */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Law Degree <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.lawDegree || ""}
                onChange={(e) => onFieldChange("lawDegree", e.target.value)}
                placeholder="e.g. LL.B / LL.M / Juris Doctor"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.lawDegree && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.lawDegree}</p>
              )}
            </div>

            {/* University / Institution */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                University / Institution <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.universityInstitution || ""}
                onChange={(e) => onFieldChange("universityInstitution", e.target.value)}
                placeholder="e.g. Faculty of Law, University of Delhi"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.universityInstitution && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.universityInstitution}</p>
              )}
            </div>

            {/* Bar Council Enrollment Status */}
            <SearchableSelect
              label="Bar Council Enrollment Status"
              required
              options={[
                "Enrolled",
                "In Process",
                "Non-Enrolled / In-House",
                "Academic",
              ]}
              value={formData.barCouncilEnrollmentStatus || "Enrolled"}
              onChange={(val) => onFieldChange("barCouncilEnrollmentStatus", val)}
              placeholder="Select enrollment status..."
              error={fieldErrors.barCouncilEnrollmentStatus}
            />

            {/* Enrollment Number (Conditional) */}
            {formData.barCouncilEnrollmentStatus === "Enrolled" && (
              <div className="w-full">
                <label className="block text-sm font-bold text-slate-800 mb-1.5">
                  Enrollment Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.enrollmentNumber || ""}
                  onChange={(e) => onFieldChange("enrollmentNumber", e.target.value.toUpperCase())}
                  placeholder="e.g. D/1234/2020"
                  className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
                />
                {fieldErrors.enrollmentNumber && (
                  <p className="text-xs text-red-500 mt-1">{fieldErrors.enrollmentNumber}</p>
                )}
              </div>
            )}

            {/* Years of Experience */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Years of Experience <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="0"
                max="60"
                value={formData.yearsOfExperience ?? ""}
                onChange={(e) => onFieldChange("yearsOfExperience", e.target.value.replace(/\D/g, ""))}
                placeholder="e.g. 6"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.yearsOfExperience && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.yearsOfExperience}</p>
              )}
            </div>

            {/* Current Organization / Law Firm */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Current Organization / Law Firm <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.currentOrganization || ""}
                onChange={(e) => onFieldChange("currentOrganization", e.target.value)}
                placeholder="e.g. AZB & Partners / In-House Counsel"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.currentOrganization && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.currentOrganization}</p>
              )}
            </div>
          </div>
        )}

        {/* 3. Chartered Accountant (CA) Credentials */}
        {role === "Chartered Accountant (CA)" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* ICAI Membership Number */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                ICAI Membership Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.icaiMembershipNumber || ""}
                onChange={(e) => onFieldChange("icaiMembershipNumber", e.target.value.replace(/\D/g, ""))}
                placeholder="e.g. 523456 (5 to 7 digits)"
                maxLength={7}
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.icaiMembershipNumber && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.icaiMembershipNumber}</p>
              )}
            </div>

            {/* Membership Type */}
            <SearchableSelect
              label="ICAI Membership Type"
              required
              options={["ACA - Associate", "FCA - Fellow"]}
              value={formData.membershipType || "ACA - Associate"}
              onChange={(val) => onFieldChange("membershipType", val)}
              placeholder="Select membership type..."
              error={fieldErrors.membershipType}
            />

            {/* Qualification */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Qualification <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.qualification || ""}
                onChange={(e) => onFieldChange("qualification", e.target.value)}
                placeholder="e.g. FCA, B.Com, DISA (ICAI)"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.qualification && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.qualification}</p>
              )}
            </div>

            {/* Year of Qualification */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Year of Qualification <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="1960"
                max={new Date().getFullYear()}
                value={formData.yearOfQualification ?? ""}
                onChange={(e) => onFieldChange("yearOfQualification", e.target.value.replace(/\D/g, "").slice(0, 4))}
                placeholder="e.g. 2017"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.yearOfQualification && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.yearOfQualification}</p>
              )}
            </div>

            {/* Years of Experience */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Years of Experience <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="0"
                max="60"
                value={formData.yearsOfExperience ?? ""}
                onChange={(e) => onFieldChange("yearsOfExperience", e.target.value.replace(/\D/g, ""))}
                placeholder="e.g. 7"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.yearsOfExperience && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.yearsOfExperience}</p>
              )}
            </div>

            {/* Firm / Organization Name */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Firm / Organization Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.firmOrganizationName || ""}
                onChange={(e) => onFieldChange("firmOrganizationName", e.target.value)}
                placeholder="e.g. Surya & Associates / KPMG"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.firmOrganizationName && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.firmOrganizationName}</p>
              )}
            </div>
          </div>
        )}

        {/* 4. Company Secretary (CS) Credentials */}
        {role === "Company Secretary (CS)" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* ICSI Membership Number */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                ICSI Membership Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.icsiMembershipNumber || ""}
                onChange={(e) => onFieldChange("icsiMembershipNumber", e.target.value.toUpperCase())}
                placeholder="e.g. ACS 12345 or FCS 6789"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.icsiMembershipNumber && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.icsiMembershipNumber}</p>
              )}
            </div>

            {/* Membership Type */}
            <SearchableSelect
              label="ICSI Membership Type"
              required
              options={["ACS - Associate", "FCS - Fellow"]}
              value={formData.membershipType || "ACS - Associate"}
              onChange={(val) => onFieldChange("membershipType", val)}
              placeholder="Select membership type..."
              error={fieldErrors.membershipType}
            />

            {/* Qualification */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Qualification <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.qualification || ""}
                onChange={(e) => onFieldChange("qualification", e.target.value)}
                placeholder="e.g. CS, LL.B, B.Com"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.qualification && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.qualification}</p>
              )}
            </div>

            {/* Year of Qualification */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Year of Qualification <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="1960"
                max={new Date().getFullYear()}
                value={formData.yearOfQualification ?? ""}
                onChange={(e) => onFieldChange("yearOfQualification", e.target.value.replace(/\D/g, "").slice(0, 4))}
                placeholder="e.g. 2019"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.yearOfQualification && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.yearOfQualification}</p>
              )}
            </div>

            {/* Years of Experience */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Years of Experience <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="0"
                max="60"
                value={formData.yearsOfExperience ?? ""}
                onChange={(e) => onFieldChange("yearsOfExperience", e.target.value.replace(/\D/g, ""))}
                placeholder="e.g. 5"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.yearsOfExperience && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.yearsOfExperience}</p>
              )}
            </div>

            {/* Current Organization */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Current Organization / Firm <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.currentOrganization || ""}
                onChange={(e) => onFieldChange("currentOrganization", e.target.value)}
                placeholder="e.g. Tata Consultancy Services / Secretarial Practice"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.currentOrganization && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.currentOrganization}</p>
              )}
            </div>
          </div>
        )}

        {/* 5. Cost and Management Accountant (CMA) Credentials */}
        {role === "Cost and Management Accountant (CMA)" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* ICMAI Membership Number */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                ICMAI Membership Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.icmaiMembershipNumber || ""}
                onChange={(e) => onFieldChange("icmaiMembershipNumber", e.target.value.toUpperCase())}
                placeholder="e.g. ACMA 12345 or FCMA 6789"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.icmaiMembershipNumber && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.icmaiMembershipNumber}</p>
              )}
            </div>

            {/* Membership Type */}
            <SearchableSelect
              label="ICMAI Membership Type"
              required
              options={["ACMA - Associate", "FCMA - Fellow"]}
              value={formData.membershipType || "ACMA - Associate"}
              onChange={(val) => onFieldChange("membershipType", val)}
              placeholder="Select membership type..."
              error={fieldErrors.membershipType}
            />

            {/* Qualification */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Qualification <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.qualification || ""}
                onChange={(e) => onFieldChange("qualification", e.target.value)}
                placeholder="e.g. CMA / ICWA, M.Com"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.qualification && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.qualification}</p>
              )}
            </div>

            {/* Year of Qualification */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Year of Qualification <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="1960"
                max={new Date().getFullYear()}
                value={formData.yearOfQualification ?? ""}
                onChange={(e) => onFieldChange("yearOfQualification", e.target.value.replace(/\D/g, "").slice(0, 4))}
                placeholder="e.g. 2016"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.yearOfQualification && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.yearOfQualification}</p>
              )}
            </div>

            {/* Years of Experience */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Years of Experience <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="0"
                max="60"
                value={formData.yearsOfExperience ?? ""}
                onChange={(e) => onFieldChange("yearsOfExperience", e.target.value.replace(/\D/g, ""))}
                placeholder="e.g. 9"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.yearsOfExperience && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.yearsOfExperience}</p>
              )}
            </div>

            {/* Current Organization */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Current Organization / Firm <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.currentOrganization || ""}
                onChange={(e) => onFieldChange("currentOrganization", e.target.value)}
                placeholder="e.g. Larsen & Toubro / CMA Advisory"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.currentOrganization && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.currentOrganization}</p>
              )}
            </div>
          </div>
        )}

        {/* 6. Legal Consultant Credentials */}
        {role === "Legal Consultant" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Highest Legal Qualification */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Highest Legal Qualification <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.highestLegalQualification || ""}
                onChange={(e) => onFieldChange("highestLegalQualification", e.target.value)}
                placeholder="e.g. LL.M in Corporate Law / Ph.D in International Law"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.highestLegalQualification && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.highestLegalQualification}</p>
              )}
            </div>

            {/* University / Institution */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                University / Institution <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.universityInstitution || ""}
                onChange={(e) => onFieldChange("universityInstitution", e.target.value)}
                placeholder="e.g. Harvard Law School / NLSIU Bangalore"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.universityInstitution && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.universityInstitution}</p>
              )}
            </div>

            {/* Years of Experience */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Years of Experience <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="0"
                max="60"
                value={formData.yearsOfExperience ?? ""}
                onChange={(e) => onFieldChange("yearsOfExperience", e.target.value.replace(/\D/g, ""))}
                placeholder="e.g. 11"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.yearsOfExperience && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.yearsOfExperience}</p>
              )}
            </div>

            {/* Current Organization */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Current Organization / Practice <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.currentOrganization || ""}
                onChange={(e) => onFieldChange("currentOrganization", e.target.value)}
                placeholder="e.g. CounselCore Independent Advisory / McKinsey"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.currentOrganization && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.currentOrganization}</p>
              )}
            </div>
          </div>
        )}

        {/* 7. Other Eligible Professional Credentials */}
        {role === "Other Eligible Professional" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Professional Title */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Professional Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.professionalTitle || ""}
                onChange={(e) => onFieldChange("professionalTitle", e.target.value)}
                placeholder="e.g. Insolvency Professional / Registered Valuer / Patent Agent"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.professionalTitle && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.professionalTitle}</p>
              )}
            </div>

            {/* Qualification */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Educational Qualification <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.qualification || ""}
                onChange={(e) => onFieldChange("qualification", e.target.value)}
                placeholder="e.g. B.Tech (IP), MBA (Finance), CA / CS"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.qualification && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.qualification}</p>
              )}
            </div>

            {/* Professional Certification */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Professional Certification / License <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.professionalCertification || ""}
                onChange={(e) => onFieldChange("professionalCertification", e.target.value)}
                placeholder="e.g. IBBI Insolvency License / Indian Patent Agent"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.professionalCertification && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.professionalCertification}</p>
              )}
            </div>

            {/* Issuing Authority */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Issuing Authority <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.issuingAuthority || ""}
                onChange={(e) => onFieldChange("issuingAuthority", e.target.value)}
                placeholder="e.g. Insolvency and Bankruptcy Board of India (IBBI)"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.issuingAuthority && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.issuingAuthority}</p>
              )}
            </div>

            {/* Registration Number (if applicable) */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Registration / License Number (if applicable)
              </label>
              <input
                type="text"
                value={formData.registrationNumber || ""}
                onChange={(e) => onFieldChange("registrationNumber", e.target.value.toUpperCase())}
                placeholder="e.g. IBBI/IPA-001/IP-P00123/2021-2022"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
            </div>

            {/* Years of Experience */}
            <div className="w-full">
              <label className="block text-sm font-bold text-slate-800 mb-1.5">
                Years of Experience <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="0"
                max="60"
                value={formData.yearsOfExperience ?? ""}
                onChange={(e) => onFieldChange("yearsOfExperience", e.target.value.replace(/\D/g, ""))}
                placeholder="e.g. 8"
                className="w-full px-4 py-3 bg-white rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-[#0055F6]"
              />
              {fieldErrors.yearsOfExperience && (
                <p className="text-xs text-red-500 mt-1">{fieldErrors.yearsOfExperience}</p>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ----------------------------------------------------
  // TAB 3: Role-Specific Practice, Bio & Supporting Documents
  // ----------------------------------------------------
  if (currentTab === 3) {
    return (
      <div className="space-y-6 animate-in fade-in">
        {/* Dynamic Practice Areas / Specializations based on Role */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Practice Areas */}
          <MultiSelectChips
            label="Practice Areas"
            required
            selected={
              role === "Advocate" ||
              role === "Chartered Accountant (CA)" ||
              role === "Company Secretary (CS)" ||
              role === "Cost and Management Accountant (CMA)" ||
              role === "Legal Consultant"
                ? formData.practiceAreas || []
                : role === "Lawyer / Legal Practitioner"
                ? formData.legalPracticeAreas || []
                : formData.expertise || []
            }
            onChange={(items) => {
              if (role === "Lawyer / Legal Practitioner") {
                onFieldChange("legalPracticeAreas", items);
              } else if (role === "Other Eligible Professional") {
                onFieldChange("expertise", items);
              } else {
                onFieldChange("practiceAreas", items);
              }
            }}
            presetSuggestions={
              role === "Advocate"
                ? [
                    "Corporate Law",
                    "Civil Litigation",
                    "Commercial Arbitration",
                    "White Collar Defense",
                    "IP & Patent Disputes",
                    "NCLT & Insolvency",
                    "Tax Litigation",
                  ]
                : role === "Chartered Accountant (CA)"
                ? [
                    "Statutory Audit",
                    "Direct Taxation",
                    "GST & Indirect Taxes",
                    "Forensic Audit",
                    "Transfer Pricing",
                    "Corporate Advisory",
                  ]
                : role === "Company Secretary (CS)"
                ? [
                    "Board Governance",
                    "Secretarial Audit",
                    "SEBI LODR Compliance",
                    "FEMA Filings",
                    "NCLT Representations",
                  ]
                : role === "Cost and Management Accountant (CMA)"
                ? [
                    "Cost Auditing",
                    "Marginal Costing",
                    "Activity Based Costing",
                    "Internal Audit",
                    "Supply Chain Financials",
                  ]
                : role === "Legal Consultant"
                ? [
                    "Cross-Border Transactions",
                    "Commercial Contracts",
                    "Tech & AI Policy",
                    "M&A Due Diligence",
                    "Regulatory Risk",
                  ]
                : [
                    "Insolvency & Restructuring",
                    "Asset Valuation under IBC",
                    "Patent Drafting",
                    "Forensic Investigations",
                  ]
            }
            error={
              fieldErrors.practiceAreas ||
              fieldErrors.legalPracticeAreas ||
              fieldErrors.expertise
            }
          />

          {/* Specializations / Expertise */}
          <MultiSelectChips
            label={
              role === "Advocate"
                ? "Legal Specializations"
                : role === "Company Secretary (CS)"
                ? "Corporate Compliance Expertise"
                : role === "Cost and Management Accountant (CMA)"
                ? "Cost & Financial Expertise"
                : role === "Legal Consultant"
                ? "Legal Consulting Specializations"
                : "Specializations & Skills"
            }
            required
            selected={
              role === "Advocate"
                ? formData.legalSpecializations || []
                : role === "Company Secretary (CS)"
                ? formData.corporateComplianceExpertise || []
                : role === "Cost and Management Accountant (CMA)"
                ? formData.costAccountingExpertise || []
                : role === "Legal Consultant"
                ? formData.legalConsultingSpecializations || []
                : formData.specializations || []
            }
            onChange={(items) => {
              if (role === "Advocate") {
                onFieldChange("legalSpecializations", items);
              } else if (role === "Company Secretary (CS)") {
                onFieldChange("corporateComplianceExpertise", items);
              } else if (role === "Cost and Management Accountant (CMA)") {
                onFieldChange("costAccountingExpertise", items);
              } else if (role === "Legal Consultant") {
                onFieldChange("legalConsultingSpecializations", items);
              } else {
                onFieldChange("specializations", items);
              }
            }}
            presetSuggestions={
              role === "Advocate"
                ? [
                    "Drafting & Pleading",
                    "Appellate Advocacy",
                    "Cross-Border M&A",
                    "Data Protection",
                    "Contract Negotiation",
                  ]
                : role === "Chartered Accountant (CA)"
                ? [
                    "MCA Filings",
                    "Ind AS / IFRS",
                    "Business Valuation",
                    "Startup Advisory",
                    "Due Diligence",
                  ]
                : role === "Company Secretary (CS)"
                ? [
                    "Board Meetings",
                    "Annual Secretarial Returns",
                    "ESOP Management",
                    "Insider Trading Regulations",
                  ]
                : role === "Cost and Management Accountant (CMA)"
                ? [
                    "Cost Reduction",
                    "Budgetary Planning",
                    "Working Capital Strategy",
                    "Capital Budgeting",
                  ]
                : [
                    "Contract Review",
                    "Regulatory Assessment",
                    "Policy Strategy",
                    "Risk Auditing",
                  ]
            }
            error={
              fieldErrors.legalSpecializations ||
              fieldErrors.corporateComplianceExpertise ||
              fieldErrors.costAccountingExpertise ||
              fieldErrors.legalConsultingSpecializations ||
              fieldErrors.specializations
            }
          />
        </div>

        {/* Professional Bio */}
        <div className="w-full">
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-sm font-bold text-slate-800">
              Professional Bio <span className="text-red-500">*</span>
            </label>
            <span
              className={`text-xs font-semibold ${
                (formData.bio || "").length >= 100 && (formData.bio || "").length <= 1000
                  ? "text-emerald-600"
                  : "text-slate-400"
              }`}
            >
              {(formData.bio || "").length} / 1,000 characters (min 100)
            </span>
          </div>
          <textarea
            rows={4}
            value={formData.bio}
            onChange={(e) => onFieldChange("bio", e.target.value)}
            placeholder={getBioPlaceholder(role)}
            className={`w-full p-4 bg-white rounded-2xl border text-sm focus:outline-none transition-all ${
              fieldErrors.bio
                ? "border-red-400 ring-2 ring-red-100 bg-red-50/10"
                : "border-slate-200 focus:border-[#0055F6] focus:ring-4 focus:ring-[#0055F6]/10"
            }`}
          />
          {fieldErrors.bio && (
            <p className="text-xs text-red-500 mt-1 font-medium">{fieldErrors.bio}</p>
          )}
        </div>

        {/* Supporting Documents Uploader */}
        <DocumentUploader
          documents={formData.supportingDocuments || []}
          onChange={(docs) => onFieldChange("supportingDocuments", docs)}
          error={fieldErrors.supportingDocuments}
          roleLabel={role || "Professional"}
        />
      </div>
    );
  }

  return null;
}
