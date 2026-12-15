/**
 * CounselCore Corporate Profile Types, Validation & Persistence
 */

export const INDUSTRY_TYPES = [
  "Aerospace & Defence",
  "Agriculture & Agri-business",
  "Automotive",
  "Aviation",
  "Banking",
  "Biotechnology",
  "BPO / KPO / Shared Services",
  "Chemicals",
  "Construction & Infrastructure",
  "Consulting & Advisory",
  "Consumer Goods (FMCG)",
  "Education & EdTech",
  "Energy - Oil & Gas",
  "Energy - Power & Utilities",
  "Renewable Energy",
  "Engineering & Manufacturing",
  "Entertainment & Media",
  "Environmental Services",
  "Fashion & Apparel",
  "Financial Services (NBFC)",
  "Fintech",
  "Food & Beverages",
  "Government & Public Sector",
  "Healthcare & Hospitals",
  "Hospitality & Tourism",
  "Human Resources & Staffing",
  "Information Technology",
  "Insurance",
  "Legal Services",
  "Logistics & Supply Chain",
  "Manufacturing (General)",
  "Marine & Shipping",
  "Metals & Mining",
  "Non-Profit / NGO",
  "Packaging",
  "Pharmaceuticals",
  "Real Estate",
  "Research & Development",
  "Retail & E-commerce",
  "Software & SaaS",
  "Telecommunications",
  "Textiles",
  "Trading & Distribution",
  "Transportation",
  "Travel",
  "Other",
] as const;

export interface CorporateProfileData {
  // 1. Basic Company Information
  companyName: string;
  companyLogoUrl: string;
  industryType: string;
  companyType: string;
  establishedYear: string;
  companySize: string;
  companyDescription: string;
  websiteUrl: string;

  // 2. Contact Information
  officialEmail: string;
  phone: string;
  address: string;
  country: string;
  state: string;
  city: string;
  pinCode: string;

  // 3. Legal & Business Information
  gstNumber: string;
  cinNumber: string;
  companyPan: string;
  registrationNumber: string;
  registeredOfficeAddress: string;
  billingAddress: string;

  // 4. Authorized Person Details
  authFullName: string;
  authDesignation: string;
  authDepartment: string;
  authEmail: string;
  authPhone: string;
  authPhotoUrl: string;
}

export type CorporateValidationErrors = Record<string, string>;

export const INITIAL_CORPORATE_PROFILE: CorporateProfileData = {
  companyName: "",
  companyLogoUrl: "",
  industryType: "",
  companyType: "",
  establishedYear: "",
  companySize: "",
  companyDescription: "",
  websiteUrl: "",
  officialEmail: "",
  phone: "",
  address: "",
  country: "",
  state: "",
  city: "",
  pinCode: "",
  gstNumber: "",
  cinNumber: "",
  companyPan: "",
  registrationNumber: "",
  registeredOfficeAddress: "",
  billingAddress: "",
  authFullName: "",
  authDesignation: "",
  authDepartment: "",
  authEmail: "",
  authPhone: "",
  authPhotoUrl: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const GST_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
const CIN_REGEX = /^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/;
const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
const TAN_REGEX = /^[A-Z]{4}[0-9]{5}[A-Z]$/;
const URL_REGEX = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/i;

export function validateCorporateImage(file: File): { valid: boolean; error?: string } {
  const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
  if (!validTypes.includes(file.type)) {
    return { valid: false, error: "Please upload a PNG, JPG, or WEBP image." };
  }
  if (file.size > 2 * 1024 * 1024) {
    return { valid: false, error: "Image size must be under 2 MB." };
  }
  return { valid: true };
}

export function validateCorporateProfile(data: CorporateProfileData): {
  isValid: boolean;
  errors: CorporateValidationErrors;
  completedCount: number;
  totalRequiredCount: number;
  percentage: number;
} {
  const errors: CorporateValidationErrors = {};

  // 1. Basic Company Info (Required: companyName, industryType, companyType)
  if (!data.companyName.trim()) {
    errors.companyName = "Company Name is required.";
  }
  if (!data.industryType.trim()) {
    errors.industryType = "Industry Type is required.";
  }
  if (!data.companyType.trim()) {
    errors.companyType = "Company Type is required.";
  }
  if (data.establishedYear.trim()) {
    const yr = Number(data.establishedYear.trim());
    const currentYear = new Date().getFullYear();
    if (isNaN(yr) || yr < 1850 || yr > currentYear) {
      errors.establishedYear = `Enter a valid year between 1850 and ${currentYear}.`;
    }
  }
  if (data.websiteUrl.trim() && !URL_REGEX.test(data.websiteUrl.trim())) {
    errors.websiteUrl = "Enter a valid website URL (e.g., www.example.com).";
  }

  // 2. Contact Information (Required: officialEmail, phone, address, country, state, city, pinCode)
  if (!data.officialEmail.trim()) {
    errors.officialEmail = "Official Email is required.";
  } else if (!EMAIL_REGEX.test(data.officialEmail.trim())) {
    errors.officialEmail = "Please enter a valid official email address.";
  }

  const phoneDigits = data.phone.replace(/\D/g, "");
  if (!phoneDigits) {
    errors.phone = "Phone Number is required.";
  } else if (phoneDigits.length < 10) {
    errors.phone = "Enter a valid 10-digit phone number.";
  }

  if (!data.address.trim()) {
    errors.address = "Office Address is required.";
  }
  if (!data.country.trim()) {
    errors.country = "Country is required.";
  }
  if (!data.state.trim()) {
    errors.state = "State is required.";
  }
  if (!data.city.trim()) {
    errors.city = "City is required.";
  }
  if (!data.pinCode.trim()) {
    errors.pinCode = "PIN Code is required.";
  } else if (data.country === "India" && !/^\d{6}$/.test(data.pinCode.trim())) {
    errors.pinCode = "Indian PIN Code must be 6 digits.";
  }

  // 3. Legal & Business Info (All Optional — validate format only if entered)
  if (data.gstNumber.trim() && !GST_REGEX.test(data.gstNumber.trim().toUpperCase())) {
    errors.gstNumber = "Invalid GST format (e.g., 33AABCU9603R1ZM).";
  }
  if (data.cinNumber.trim() && !CIN_REGEX.test(data.cinNumber.trim().toUpperCase())) {
    errors.cinNumber = "Invalid 21-character CIN format.";
  }
  if (data.companyPan.trim() && !PAN_REGEX.test(data.companyPan.trim().toUpperCase())) {
    errors.companyPan = "Invalid 10-character PAN format (e.g., AABCU9603R).";
  }
  if (data.registrationNumber.trim() && !TAN_REGEX.test(data.registrationNumber.trim().toUpperCase())) {
    errors.registrationNumber = "Invalid 10-character TAN format (e.g., CHEM12345A).";
  }

  // 4. Authorized Person Details (Required: authFullName, authDesignation, authDepartment, authEmail, authPhone)
  if (!data.authFullName.trim()) {
    errors.authFullName = "Authorized person Full Name is required.";
  }
  if (!data.authDesignation.trim()) {
    errors.authDesignation = "Designation is required.";
  }
  if (!data.authDepartment.trim()) {
    errors.authDepartment = "Department is required.";
  }
  if (!data.authEmail.trim()) {
    errors.authEmail = "Authorized person Official Email is required.";
  } else if (!EMAIL_REGEX.test(data.authEmail.trim())) {
    errors.authEmail = "Please enter a valid email address.";
  }
  const authPhoneDigits = data.authPhone.replace(/\D/g, "");
  if (!authPhoneDigits) {
    errors.authPhone = "Contact Number is required.";
  } else if (authPhoneDigits.length < 10) {
    errors.authPhone = "Enter a valid 10-digit mobile number.";
  }

  // Required fields completion progress (15 required fields total)
  const requiredChecks = [
    Boolean(data.companyName.trim()),
    Boolean(data.industryType.trim()),
    Boolean(data.companyType.trim()),
    Boolean(data.officialEmail.trim() && EMAIL_REGEX.test(data.officialEmail.trim())),
    Boolean(phoneDigits.length >= 10),
    Boolean(data.address.trim()),
    Boolean(data.country.trim()),
    Boolean(data.state.trim()),
    Boolean(data.city.trim()),
    Boolean(
      data.pinCode.trim() &&
        (data.country !== "India" || /^\d{6}$/.test(data.pinCode.trim()))
    ),
    Boolean(data.authFullName.trim()),
    Boolean(data.authDesignation.trim()),
    Boolean(data.authDepartment.trim()),
    Boolean(data.authEmail.trim() && EMAIL_REGEX.test(data.authEmail.trim())),
    Boolean(authPhoneDigits.length >= 10),
  ];

  const totalRequiredCount = requiredChecks.length;
  const completedCount = requiredChecks.filter(Boolean).length;
  const percentage = Math.round((completedCount / totalRequiredCount) * 100);

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    completedCount,
    totalRequiredCount,
    percentage,
  };
}

const CORP_PROFILE_KEY = "counselcore_corporate_profile_v1";

function getCorpSessionEmail(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem("counselcore_session");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const email = parsed?.user?.email;
    return typeof email === "string" && email.trim() ? email.trim().toLowerCase() : null;
  } catch {
    return null;
  }
}

function getScopedCorpKey(baseKey: string, email: string | null): string {
  return email ? `${baseKey}:${email}` : baseKey;
}

export function saveCorporateProfileLocally(profile: CorporateProfileData) {
  if (typeof window === "undefined") return;
  try {
    const email =
      getCorpSessionEmail() ||
      (typeof profile.officialEmail === "string" && profile.officialEmail.trim()
        ? profile.officialEmail.trim().toLowerCase()
        : null);
    const serialized = JSON.stringify(profile);
    if (email) {
      localStorage.setItem(getScopedCorpKey(CORP_PROFILE_KEY, email), serialized);
    }
    localStorage.setItem(CORP_PROFILE_KEY, serialized);
    window.dispatchEvent(new Event("counselcore_corporate_profile_updated"));
  } catch {
    // ignore
  }
}

export function loadCorporateProfileLocally(): CorporateProfileData | null {
  if (typeof window === "undefined") return null;
  try {
    const email = getCorpSessionEmail();
    if (!email) return null;

    const scopedRaw = localStorage.getItem(getScopedCorpKey(CORP_PROFILE_KEY, email));
    if (scopedRaw) return JSON.parse(scopedRaw);

    const raw = localStorage.getItem(CORP_PROFILE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (
        (typeof parsed?.officialEmail === "string" && parsed.officialEmail.trim().toLowerCase() === email) ||
        (typeof parsed?.authEmail === "string" && parsed.authEmail.trim().toLowerCase() === email)
      ) {
        localStorage.setItem(getScopedCorpKey(CORP_PROFILE_KEY, email), raw);
        return parsed;
      }
    }
  } catch {
    // ignore
  }
  return null;
}

const CORP_TERMS_KEY = "counselcore_corporate_terms_v1";

export function markCorporateTermsAcceptedLocally(version = "2026.1") {
  if (typeof window === "undefined") return;
  try {
    const email = getCorpSessionEmail();
    const payload = JSON.stringify({ accepted: true, version, acceptedAt: new Date().toISOString() });
    if (email) {
      localStorage.setItem(getScopedCorpKey(CORP_TERMS_KEY, email), payload);
    }
    localStorage.setItem(CORP_TERMS_KEY, payload);
  } catch {
    // ignore
  }
}

export function isCorporateTermsAcceptedLocally(version = "2026.1"): boolean {
  if (typeof window === "undefined") return false;
  try {
    const email = getCorpSessionEmail();
    if (!email) return false;
    const raw = localStorage.getItem(getScopedCorpKey(CORP_TERMS_KEY, email));
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return Boolean(parsed?.accepted && parsed?.version === version);
  } catch {
    return false;
  }
}
