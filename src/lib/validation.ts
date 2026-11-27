/**
 * CounselCore - Professional Profile Dynamic Role-Based Validation
 * Full validation protocol tailored to each of the 7 professional roles.
 */

import {
  ProfessionalRole,
  DynamicProfileFormData,
  SupportingDocument,
  PROFESSIONAL_ROLES,
} from "./types/profile";

export * from "./types/profile";
export * from "./locationData";
import {
  COUNTRIES,
  getStatesForCountry,
  getCitiesForState,
  isCityInState,
  formatLocationString,
  parseLocationString,
} from "./locationData";

export type ValidationErrors = Record<string, string>;
export type FieldStatus = Record<string, boolean>;

// Backward compatibility types
export interface ProfileFormData extends DynamicProfileFormData {
  experience?: string | number;
  education?: string;
  registrationNumber?: string;
  skills?: string[];
}

/**
 * 1. Full Name: Required, 2–60 characters, letters and spaces only.
 */
export function validateFullName(name: string): string | null {
  const trimmed = (name || "").trim();
  if (!trimmed) return "Full Name is required.";
  if (trimmed.length < 2 || trimmed.length > 60) {
    return "Full Name must be between 2 and 60 characters.";
  }
  if (!/^[A-Za-z\s.'-]+$/.test(trimmed)) {
    return "Full Name can only contain letters, spaces, and standard name characters.";
  }
  return null;
}

/**
 * 2. Profile Photo: JPG, JPEG, PNG, or WEBP, maximum 5 MB.
 */
export function validateProfilePhoto(
  photoUrl: string,
  fileMeta?: { type?: string; size?: number }
): string | null {
  const trimmed = (photoUrl || "").trim();
  if (!trimmed) return "Profile photo is required.";

  if (fileMeta) {
    const validMimes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (fileMeta.type && !validMimes.includes(fileMeta.type.toLowerCase())) {
      return "Only JPG, JPEG, PNG, or WEBP files are allowed.";
    }
    const maxSizeBytes = 5 * 1024 * 1024;
    if (fileMeta.size && fileMeta.size > maxSizeBytes) {
      return "Photo size cannot exceed 5 MB.";
    }
  }

  return null;
}

/**
 * 3. Email Address: Valid email format, lowercase normalization, no spaces.
 */
export function validateEmail(email: string): string | null {
  const trimmed = (email || "").trim().toLowerCase();
  if (!trimmed) return "Email Address is required.";
  if (/\s/.test(trimmed)) return "Email cannot contain spaces.";
  const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
  if (!emailRegex.test(trimmed)) {
    return "Please enter a valid email address (e.g. name@example.com).";
  }
  return null;
}

/**
 * 4. Phone Number: 10 digits for Indian mobile numbers starting with 6-9; 6-15 digits for international.
 */
export function validatePhone(phone: string, dialCode: string = "+91"): string | null {
  const trimmed = (phone || "").trim().replace(/\D/g, "");
  if (!trimmed) return "Phone Number is required.";
  const cleanDial = dialCode.replace(/\D/g, "");
  if (cleanDial === "91") {
    if (!/^[6-9]\d{9}$/.test(trimmed)) {
      return "Indian mobile numbers must be 10 digits starting with 6, 7, 8, or 9.";
    }
  } else {
    if (trimmed.length < 6 || trimmed.length > 15) {
      return "Phone number must be between 6 and 15 digits.";
    }
  }
  return null;
}

/**
 * 5a. Country Validation
 */
export function validateCountry(country: string): string | null {
  const trimmed = (country || "").trim();
  if (!trimmed) return "Country is required.";
  if (trimmed.length < 2) return "Please select a valid Country.";
  return null;
}

/**
 * 5b. State / Union Territory Validation
 */
export function validateState(state: string, country: string = "India"): string | null {
  const trimmed = (state || "").trim();
  if (!trimmed) return "State / Union Territory is required.";
  const validStates = getStatesForCountry(country);
  if (validStates.length > 0) {
    const isPresent = validStates.some((s) => s.toLowerCase() === trimmed.toLowerCase());
    if (!isPresent) {
      return `Please select a valid State / Territory for ${country}.`;
    }
  }
  return null;
}

/**
 * 5c. City / District Validation
 * Verifies that the city is provided and is present within the selected state.
 */
export function validateCity(city: string, state: string, country: string = "India"): string | null {
  const trimmedCity = (city || "").trim();
  const trimmedState = (state || "").trim();

  if (!trimmedState) {
    return "Please select State first.";
  }
  if (!trimmedCity) {
    return `City is required for ${trimmedState}.`;
  }

  const validCities = getCitiesForState(trimmedState, country);
  if (validCities.length > 0) {
    const isPresent = validCities.some((c) => c.toLowerCase() === trimmedCity.toLowerCase());
    if (!isPresent) {
      return `"${trimmedCity}" is not present in ${trimmedState}. Please select a valid city from the list.`;
    }
  } else if (trimmedCity.length < 2) {
    return "Please enter a valid city name (minimum 2 characters).";
  }

  return null;
}

/**
 * 5d. Location / Office Location: Unified validator across City, State, Country
 */
export function validateLocation(
  location: string,
  state?: string,
  city?: string,
  country?: string
): string | null {
  if (city !== undefined || state !== undefined || country !== undefined) {
    const errC = validateCountry(country || "India");
    if (errC) return errC;
    const errS = validateState(state || "", country || "India");
    if (errS) return errS;
    const errCi = validateCity(city || "", state || "", country || "India");
    if (errCi) return errCi;
    return null;
  }

  const trimmed = (location || "").trim();
  if (!trimmed) return "Office Location is required.";

  const parsed = parseLocationString(trimmed);
  if (!parsed.state || !parsed.city) {
    return "Location must specify City, State, and Country.";
  }
  return validateCity(parsed.city, parsed.state, parsed.country);
}

/**
 * 6. Professional Bio: 100–1,000 characters.
 */
export function validateBio(bio: string): string | null {
  const trimmed = (bio || "").trim();
  if (!trimmed) return "Professional Bio is required.";
  if (trimmed.length < 100) {
    return `Professional Bio must be at least 100 characters (currently ${trimmed.length}).`;
  }
  if (trimmed.length > 1000) {
    return `Professional Bio cannot exceed 1,000 characters (currently ${trimmed.length}).`;
  }
  return null;
}

/**
 * 7. Years of Experience / Practice: Non-negative integer (0–60).
 */
export function validateExperience(exp: string | number, label = "Years of Experience"): string | null {
  const str = String(exp ?? "").trim();
  if (!str) return `${label} is required.`;
  if (!/^\d+$/.test(str)) {
    return `${label} must be a non-negative whole number (no decimals or symbols).`;
  }
  const num = parseInt(str, 10);
  if (num < 0 || num > 60) {
    return `${label} must be between 0 and 60 years.`;
  }
  return null;
}

/**
 * 8. Supporting Documents Validation
 */
export function validateSupportingDocuments(docs: SupportingDocument[] | undefined): string | null {
  if (!docs || docs.length === 0) {
    return "Please upload at least 1 supporting credential/document (Certificate, License, or Degree).";
  }
  for (const doc of docs) {
    if (doc.size > 10 * 1024 * 1024) {
      return `File ${doc.name} exceeds 10 MB limit.`;
    }
    const allowed = [
      "application/pdf",
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
    ];
    if (doc.type && !allowed.includes(doc.type.toLowerCase())) {
      return `File ${doc.name} has unsupported format. Only PDF, JPG, PNG, and WEBP are allowed.`;
    }
  }
  return null;
}

// ----------------------------------------------------
// Role-Specific Field Validators
// ----------------------------------------------------

// Advocate Validators
export function validateStateBarCouncil(val: string): string | null {
  const trimmed = (val || "").trim();
  if (!trimmed) return "State Bar Council selection is required.";
  if (trimmed.length < 4) return "Please select a valid State Bar Council.";
  return null;
}

export function validateBarCouncilEnrollmentNumber(val: string): string | null {
  const trimmed = (val || "").trim();
  if (!trimmed) return "Bar Council Enrollment Number is required.";
  if (trimmed.length < 4 || trimmed.length > 30) {
    return "Enrollment number must be between 4 and 30 characters.";
  }
  if (!/^[A-Za-z0-9\/\-\s]+$/.test(trimmed)) {
    return "Enrollment number contains invalid characters (use letters, numbers, and slashes).";
  }
  return null;
}

export function validateEnrollmentDate(val: string): string | null {
  const trimmed = (val || "").trim();
  if (!trimmed) return "Enrollment date is required.";
  const date = new Date(trimmed);
  if (isNaN(date.getTime())) return "Please enter a valid enrollment date.";
  if (date > new Date()) return "Enrollment date cannot be in the future.";
  return null;
}

export function validateCourtJurisdiction(val: string): string | null {
  const trimmed = (val || "").trim();
  if (!trimmed) return "Court / Jurisdiction is required.";
  if (trimmed.length < 3) return "Please enter valid Court/Jurisdiction details.";
  return null;
}

export function validateLawDegree(val: string): string | null {
  const trimmed = (val || "").trim();
  if (!trimmed) return "Law Degree is required.";
  if (trimmed.length < 2) return "Enter a valid law degree (e.g. LL.B, BA LL.B, LL.M).";
  return null;
}

export function validateUniversity(val: string): string | null {
  const trimmed = (val || "").trim();
  if (!trimmed) return "University / Institution name is required.";
  if (trimmed.length < 3) return "Institution name must be at least 3 characters.";
  return null;
}

export function validateCurrentOrg(val: string): string | null {
  const trimmed = (val || "").trim();
  if (!trimmed) return "Current Organization / Law Firm is required.";
  if (trimmed.length < 2) return "Organization name must be at least 2 characters.";
  return null;
}

// CA Validators (ICAI)
export function validateICAIMembershipNumber(val: string): string | null {
  const trimmed = (val || "").trim();
  if (!trimmed) return "ICAI Membership Number is required.";
  const clean = trimmed.replace(/\D/g, "");
  if (clean.length < 5 || clean.length > 7) {
    return "ICAI Membership Number must be a 5 to 7 digit registration number.";
  }
  return null;
}

export function validateMembershipType(val: string, prefix: "CA" | "CS" | "CMA"): string | null {
  const trimmed = (val || "").trim();
  if (!trimmed) return "Membership Type is required.";
  return null;
}

export function validateYearOfQualification(val: string | number): string | null {
  const str = String(val ?? "").trim();
  if (!str) return "Year of Qualification is required.";
  if (!/^\d{4}$/.test(str)) return "Year must be a 4-digit year (e.g. 2018).";
  const year = parseInt(str, 10);
  const currentYear = new Date().getFullYear();
  if (year < 1960 || year > currentYear) {
    return `Year must be between 1960 and ${currentYear}.`;
  }
  return null;
}

// CS Validators (ICSI)
export function validateICSIMembershipNumber(val: string): string | null {
  const trimmed = (val || "").trim().toUpperCase();
  if (!trimmed) return "ICSI Membership Number is required.";
  if (trimmed.length < 4 || trimmed.length > 15) {
    return "ICSI Membership Number must be between 4 and 15 characters (e.g. ACS 12345 or FCS 6789).";
  }
  return null;
}

// CMA Validators (ICMAI)
export function validateICMAIMembershipNumber(val: string): string | null {
  const trimmed = (val || "").trim().toUpperCase();
  if (!trimmed) return "ICMAI Membership Number is required.";
  if (trimmed.length < 4 || trimmed.length > 15) {
    return "ICMAI Membership Number must be between 4 and 15 characters (e.g. ACMA 12345 or FCMA 6789).";
  }
  return null;
}

// Other Professional Validators
export function validateCertification(val: string): string | null {
  const trimmed = (val || "").trim();
  if (!trimmed) return "Professional Certification is required.";
  if (trimmed.length < 3) return "Certification title must be at least 3 characters.";
  return null;
}

export function validateIssuingAuthority(val: string): string | null {
  const trimmed = (val || "").trim();
  if (!trimmed) return "Issuing Authority is required.";
  if (trimmed.length < 3) return "Issuing Authority must be at least 3 characters.";
  return null;
}

export function validateListSelection(
  list: string[] | undefined,
  label: string,
  min = 1,
  max = 15
): string | null {
  if (!list || !Array.isArray(list) || list.length < min) {
    return `Please select or add at least ${min} ${label}.`;
  }
  if (list.length > max) {
    return `You can specify a maximum of ${max} ${label}.`;
  }
  return null;
}

// Backward compatibility standalone validators
export function validateProfessionalTitle(title: string): string | null {
  const trimmed = (title || "").trim();
  if (!trimmed) return "Professional Title is required.";
  if (trimmed.length < 3 || trimmed.length > 80) {
    return "Professional Title must be between 3 and 80 characters.";
  }
  return null;
}

export function validateEducation(edu: string): string | null {
  const trimmed = (edu || "").trim();
  if (!trimmed) return "Education details are required.";
  if (trimmed.length < 4) return "Please specify your degree and institution.";
  return null;
}

export function validateRegistrationNumber(reg: string): string | null {
  const trimmed = (reg || "").trim();
  if (!trimmed) return "Registration Number is required.";
  if (trimmed.length < 3 || trimmed.length > 30) {
    return "Registration Number must be between 3 and 30 characters.";
  }
  return null;
}

export function validatePracticeAreas(areas: string[]): string | null {
  return validateListSelection(areas, "Practice Areas", 1, 10);
}

export function validateSkills(skills: string[]): string | null {
  return validateListSelection(skills, "Skills / Expertise", 2, 20);
}

/**
 * Returns list of field keys required for a given role
 */
export function getRequiredFieldKeysForRole(role: ProfessionalRole | ""): string[] {
  // Photo and Resume are optional; exclude from required completion
  const common = [
    "role",
    "fullName",
    "email",
    "phone",
    "location",
    "bio",
    "supportingDocuments",
  ];

  switch (role) {
    case "Advocate":
      return [
        ...common,
        "professionalTitle",
        "stateBarCouncil",
        "barCouncilEnrollmentNumber",
        "enrollmentDate",
        "yearsOfPractice",
        "courtJurisdiction",
        "practiceAreas",
        "legalSpecializations",
        "educationLawDegree",
      ];

    case "Lawyer / Legal Practitioner":
      return [
        ...common,
        "lawDegree",
        "universityInstitution",
        "barCouncilEnrollmentStatus",
        "yearsOfExperience",
        "legalPracticeAreas",
        "specializations",
        "currentOrganization",
      ];

    case "Chartered Accountant (CA)":
      return [
        ...common,
        "icaiMembershipNumber",
        "membershipType",
        "qualification",
        "yearOfQualification",
        "yearsOfExperience",
        "practiceAreas",
        "specializations",
        "firmOrganizationName",
      ];

    case "Company Secretary (CS)":
      return [
        ...common,
        "icsiMembershipNumber",
        "membershipType",
        "qualification",
        "yearOfQualification",
        "yearsOfExperience",
        "corporateComplianceExpertise",
        "practiceAreas",
        "currentOrganization",
      ];

    case "Cost and Management Accountant (CMA)":
      return [
        ...common,
        "icmaiMembershipNumber",
        "membershipType",
        "qualification",
        "yearOfQualification",
        "yearsOfExperience",
        "costAccountingExpertise",
        "financialManagementExpertise",
        "practiceAreas",
        "currentOrganization",
      ];

    case "Legal Consultant":
      return [
        ...common,
        "highestLegalQualification",
        "universityInstitution",
        "yearsOfExperience",
        "legalConsultingSpecializations",
        "practiceAreas",
        "currentOrganization",
      ];

    case "Other Eligible Professional":
      return [
        ...common,
        "professionalTitle",
        "qualification",
        "professionalCertification",
        "issuingAuthority",
        "yearsOfExperience",
        "expertise",
        "specializations",
      ];

    default:
      return common;
  }
}

/**
 * Comprehensive Dynamic Profile Validator
 * Validates ONLY the fields relevant to the selected professional role.
 */
export function validateDynamicProfile(
  data: Partial<DynamicProfileFormData>,
  fileMeta?: { type?: string; size?: number }
) {
  const errors: ValidationErrors = {};
  const status: FieldStatus = {};

  const role = data.role as ProfessionalRole;
  if (!role) {
    errors.role = "Please select your Professional Role.";
    status.role = false;
  } else {
    const validRole = PROFESSIONAL_ROLES.some((r) => r.id === role);
    if (!validRole) {
      errors.role = "Invalid professional role selected.";
      status.role = false;
    } else {
      status.role = true;
    }
  }

  // Common Fields Validation
  const errName = validateFullName(data.fullName || "");
  if (errName) errors.fullName = errName;
  status.fullName = !errName;

  // Photo is optional: only validate format/size if user provided one
  if (data.photoUrl && data.photoUrl.trim()) {
    const errPhoto = validateProfilePhoto(data.photoUrl, fileMeta);
    if (errPhoto) errors.photoUrl = errPhoto;
  }
  status.photoUrl = true;

  const errEmail = validateEmail(data.email || "");
  if (errEmail) errors.email = errEmail;
  status.email = !errEmail;

  const errPhone = validatePhone(data.phone || "", data.dialCode || "+91");
  if (errPhone) errors.phone = errPhone;
  status.phone = !errPhone;

  // Office Location Validation (Country, State, City Cascading)
  let countryVal = (data.country || "").trim();
  let stateVal = (data.state || "").trim();
  let cityVal = (data.city || "").trim();

  if (!stateVal && !cityVal && data.location) {
    const parsed = parseLocationString(data.location);
    if (!countryVal) countryVal = parsed.country;
    if (!stateVal) stateVal = parsed.state;
    if (!cityVal) cityVal = parsed.city;
  }

  if (!countryVal) countryVal = "India";

  const errCountry = validateCountry(countryVal);
  if (errCountry) errors.country = errCountry;
  status.country = !errCountry;

  const errState = validateState(stateVal, countryVal);
  if (errState) errors.state = errState;
  status.state = !errState;

  const errCity = validateCity(cityVal, stateVal, countryVal);
  if (errCity) errors.city = errCity;
  status.city = !errCity;

  const errLoc = errCity || errState || errCountry || (!data.location?.trim() && !cityVal ? "Office Location is required." : null);
  if (errLoc) errors.location = errLoc;
  status.location = !errCountry && !errState && !errCity;

  const errBio = validateBio(data.bio || "");
  if (errBio) errors.bio = errBio;
  status.bio = !errBio;

  const errDocs = validateSupportingDocuments(data.supportingDocuments);
  if (errDocs) errors.supportingDocuments = errDocs;
  status.supportingDocuments = !errDocs;

  // Role-Specific Validation Branches
  if (role === "Advocate") {
    const errTitle = validateProfessionalTitle(data.professionalTitle || "");
    if (errTitle) errors.professionalTitle = errTitle;
    status.professionalTitle = !errTitle;

    const errBar = validateStateBarCouncil(data.stateBarCouncil || "");
    if (errBar) errors.stateBarCouncil = errBar;
    status.stateBarCouncil = !errBar;

    const errEnrollNum = validateBarCouncilEnrollmentNumber(data.barCouncilEnrollmentNumber || "");
    if (errEnrollNum) errors.barCouncilEnrollmentNumber = errEnrollNum;
    status.barCouncilEnrollmentNumber = !errEnrollNum;

    const errEnrollDate = validateEnrollmentDate(data.enrollmentDate || "");
    if (errEnrollDate) errors.enrollmentDate = errEnrollDate;
    status.enrollmentDate = !errEnrollDate;

    const errYearsPractice = validateExperience(data.yearsOfPractice ?? "", "Years of Practice");
    if (errYearsPractice) errors.yearsOfPractice = errYearsPractice;
    status.yearsOfPractice = !errYearsPractice;

    const errCourt = validateCourtJurisdiction(data.courtJurisdiction || "");
    if (errCourt) errors.courtJurisdiction = errCourt;
    status.courtJurisdiction = !errCourt;

    const errPractice = validateListSelection(data.practiceAreas, "Practice Areas", 1, 10);
    if (errPractice) errors.practiceAreas = errPractice;
    status.practiceAreas = !errPractice;

    const errSpecs = validateListSelection(data.legalSpecializations, "Legal Specializations", 1, 10);
    if (errSpecs) errors.legalSpecializations = errSpecs;
    status.legalSpecializations = !errSpecs;

    const errEdu = validateEducation(data.educationLawDegree || "");
    if (errEdu) errors.educationLawDegree = errEdu;
    status.educationLawDegree = !errEdu;
  } else if (role === "Lawyer / Legal Practitioner") {
    const errDegree = validateLawDegree(data.lawDegree || "");
    if (errDegree) errors.lawDegree = errDegree;
    status.lawDegree = !errDegree;

    const errUni = validateUniversity(data.universityInstitution || "");
    if (errUni) errors.universityInstitution = errUni;
    status.universityInstitution = !errUni;

    if (!data.barCouncilEnrollmentStatus) {
      errors.barCouncilEnrollmentStatus = "Bar Council Enrollment Status is required.";
      status.barCouncilEnrollmentStatus = false;
    } else {
      status.barCouncilEnrollmentStatus = true;
      if (data.barCouncilEnrollmentStatus === "Enrolled") {
        const errEnrollNum = validateBarCouncilEnrollmentNumber(data.enrollmentNumber || "");
        if (errEnrollNum) errors.enrollmentNumber = errEnrollNum;
        status.enrollmentNumber = !errEnrollNum;
      }
    }

    const errExp = validateExperience(data.yearsOfExperience ?? "", "Years of Experience");
    if (errExp) errors.yearsOfExperience = errExp;
    status.yearsOfExperience = !errExp;

    const errPractice = validateListSelection(data.legalPracticeAreas, "Legal Practice Areas", 1, 10);
    if (errPractice) errors.legalPracticeAreas = errPractice;
    status.legalPracticeAreas = !errPractice;

    const errSpecs = validateListSelection(data.specializations, "Specializations", 1, 10);
    if (errSpecs) errors.specializations = errSpecs;
    status.specializations = !errSpecs;

    const errOrg = validateCurrentOrg(data.currentOrganization || "");
    if (errOrg) errors.currentOrganization = errOrg;
    status.currentOrganization = !errOrg;
  } else if (role === "Chartered Accountant (CA)") {
    const errNum = validateICAIMembershipNumber(data.icaiMembershipNumber || "");
    if (errNum) errors.icaiMembershipNumber = errNum;
    status.icaiMembershipNumber = !errNum;

    const errType = validateMembershipType(data.membershipType || "", "CA");
    if (errType) errors.membershipType = errType;
    status.membershipType = !errType;

    const errQual = (data.qualification || "").trim() ? null : "Qualification is required (e.g. FCA, ACA, B.Com+CA).";
    if (errQual) errors.qualification = errQual;
    status.qualification = !errQual;

    const errYearQual = validateYearOfQualification(data.yearOfQualification ?? "");
    if (errYearQual) errors.yearOfQualification = errYearQual;
    status.yearOfQualification = !errYearQual;

    const errExp = validateExperience(data.yearsOfExperience ?? "", "Years of Experience");
    if (errExp) errors.yearsOfExperience = errExp;
    status.yearsOfExperience = !errExp;

    const errPractice = validateListSelection(data.practiceAreas, "Practice Areas", 1, 10);
    if (errPractice) errors.practiceAreas = errPractice;
    status.practiceAreas = !errPractice;

    const errSpecs = validateListSelection(data.specializations, "Specializations", 1, 10);
    if (errSpecs) errors.specializations = errSpecs;
    status.specializations = !errSpecs;

    const errFirm = validateCurrentOrg(data.firmOrganizationName || "");
    if (errFirm) errors.firmOrganizationName = errFirm;
    status.firmOrganizationName = !errFirm;
  } else if (role === "Company Secretary (CS)") {
    const errNum = validateICSIMembershipNumber(data.icsiMembershipNumber || "");
    if (errNum) errors.icsiMembershipNumber = errNum;
    status.icsiMembershipNumber = !errNum;

    const errType = validateMembershipType(data.membershipType || "", "CS");
    if (errType) errors.membershipType = errType;
    status.membershipType = !errType;

    const errQual = (data.qualification || "").trim() ? null : "Qualification is required (e.g. CS, CS + LLB).";
    if (errQual) errors.qualification = errQual;
    status.qualification = !errQual;

    const errYearQual = validateYearOfQualification(data.yearOfQualification ?? "");
    if (errYearQual) errors.yearOfQualification = errYearQual;
    status.yearOfQualification = !errYearQual;

    const errExp = validateExperience(data.yearsOfExperience ?? "", "Years of Experience");
    if (errExp) errors.yearsOfExperience = errExp;
    status.yearsOfExperience = !errExp;

    const errCorpComp = validateListSelection(data.corporateComplianceExpertise, "Corporate Compliance Expertise", 1, 10);
    if (errCorpComp) errors.corporateComplianceExpertise = errCorpComp;
    status.corporateComplianceExpertise = !errCorpComp;

    const errPractice = validateListSelection(data.practiceAreas, "Practice Areas", 1, 10);
    if (errPractice) errors.practiceAreas = errPractice;
    status.practiceAreas = !errPractice;

    const errOrg = validateCurrentOrg(data.currentOrganization || "");
    if (errOrg) errors.currentOrganization = errOrg;
    status.currentOrganization = !errOrg;
  } else if (role === "Cost and Management Accountant (CMA)") {
    const errNum = validateICMAIMembershipNumber(data.icmaiMembershipNumber || "");
    if (errNum) errors.icmaiMembershipNumber = errNum;
    status.icmaiMembershipNumber = !errNum;

    const errType = validateMembershipType(data.membershipType || "", "CMA");
    if (errType) errors.membershipType = errType;
    status.membershipType = !errType;

    const errQual = (data.qualification || "").trim() ? null : "Qualification is required (e.g. CMA / ICWA).";
    if (errQual) errors.qualification = errQual;
    status.qualification = !errQual;

    const errYearQual = validateYearOfQualification(data.yearOfQualification ?? "");
    if (errYearQual) errors.yearOfQualification = errYearQual;
    status.yearOfQualification = !errYearQual;

    const errExp = validateExperience(data.yearsOfExperience ?? "", "Years of Experience");
    if (errExp) errors.yearsOfExperience = errExp;
    status.yearsOfExperience = !errExp;

    const errCost = validateListSelection(data.costAccountingExpertise, "Cost Accounting Expertise", 1, 10);
    if (errCost) errors.costAccountingExpertise = errCost;
    status.costAccountingExpertise = !errCost;

    const errFin = validateListSelection(data.financialManagementExpertise, "Financial Management Expertise", 1, 10);
    if (errFin) errors.financialManagementExpertise = errFin;
    status.financialManagementExpertise = !errFin;

    const errPractice = validateListSelection(data.practiceAreas, "Practice Areas", 1, 10);
    if (errPractice) errors.practiceAreas = errPractice;
    status.practiceAreas = !errPractice;

    const errOrg = validateCurrentOrg(data.currentOrganization || "");
    if (errOrg) errors.currentOrganization = errOrg;
    status.currentOrganization = !errOrg;
  } else if (role === "Legal Consultant") {
    const errQual = (data.highestLegalQualification || "").trim() ? null : "Highest Legal Qualification is required (e.g. LL.M, Ph.D).";
    if (errQual) errors.highestLegalQualification = errQual;
    status.highestLegalQualification = !errQual;

    const errUni = validateUniversity(data.universityInstitution || "");
    if (errUni) errors.universityInstitution = errUni;
    status.universityInstitution = !errUni;

    const errExp = validateExperience(data.yearsOfExperience ?? "", "Years of Experience");
    if (errExp) errors.yearsOfExperience = errExp;
    status.yearsOfExperience = !errExp;

    const errConsult = validateListSelection(data.legalConsultingSpecializations, "Legal Consulting Specializations", 1, 10);
    if (errConsult) errors.legalConsultingSpecializations = errConsult;
    status.legalConsultingSpecializations = !errConsult;

    const errPractice = validateListSelection(data.practiceAreas, "Practice Areas", 1, 10);
    if (errPractice) errors.practiceAreas = errPractice;
    status.practiceAreas = !errPractice;

    const errOrg = validateCurrentOrg(data.currentOrganization || "");
    if (errOrg) errors.currentOrganization = errOrg;
    status.currentOrganization = !errOrg;
  } else if (role === "Other Eligible Professional") {
    const errTitle = validateProfessionalTitle(data.professionalTitle || "");
    if (errTitle) errors.professionalTitle = errTitle;
    status.professionalTitle = !errTitle;

    const errQual = (data.qualification || "").trim() ? null : "Qualification is required.";
    if (errQual) errors.qualification = errQual;
    status.qualification = !errQual;

    const errCert = validateCertification(data.professionalCertification || "");
    if (errCert) errors.professionalCertification = errCert;
    status.professionalCertification = !errCert;

    const errAuth = validateIssuingAuthority(data.issuingAuthority || "");
    if (errAuth) errors.issuingAuthority = errAuth;
    status.issuingAuthority = !errAuth;

    const errExp = validateExperience(data.yearsOfExperience ?? "", "Years of Experience");
    if (errExp) errors.yearsOfExperience = errExp;
    status.yearsOfExperience = !errExp;

    const errExpertise = validateListSelection(data.expertise, "Expertise Areas", 1, 10);
    if (errExpertise) errors.expertise = errExpertise;
    status.expertise = !errExpertise;

    const errSpecs = validateListSelection(data.specializations, "Specializations", 1, 10);
    if (errSpecs) errors.specializations = errSpecs;
    status.specializations = !errSpecs;
  }

  // Calculate dynamic counts based strictly on required keys for this role
  const requiredKeys = getRequiredFieldKeysForRole(role);
  if (role === "Lawyer / Legal Practitioner" && data.barCouncilEnrollmentStatus === "Enrolled") {
    requiredKeys.push("enrollmentNumber");
  }

  const completedCount = requiredKeys.filter((k) => status[k] === true).length;
  const totalFieldCount = requiredKeys.length;
  const percentage = totalFieldCount > 0 ? Math.round((completedCount / totalFieldCount) * 100) : 0;
  const isValid = completedCount === totalFieldCount;

  return {
    isValid,
    completedCount,
    totalFieldCount,
    percentage,
    errors,
    status,
    requiredKeys,
  };
}

/**
 * Purges irrelevant fields when switching roles while preserving common profile information.
 * Ensures hidden fields are NOT submitted.
 */
export function cleanRoleSpecificData(
  formData: DynamicProfileFormData,
  targetRole: ProfessionalRole | ""
): DynamicProfileFormData {
  // Preserve common fields
  const parsedFromLoc = parseLocationString(formData.location || "");
  const countryClean = (formData.country || parsedFromLoc.country || "India").trim();
  const stateClean = (formData.state || parsedFromLoc.state || "").trim();
  const cityClean = (formData.city || parsedFromLoc.city || "").trim();
  const locationClean = formatLocationString(cityClean, stateClean, countryClean) || (formData.location || "").trim();

  const cleaned: DynamicProfileFormData = {
    role: targetRole,
    fullName: (formData.fullName || "").trim(),
    photoUrl: (formData.photoUrl || "").trim(),
    email: (formData.email || "").trim().toLowerCase(),
    phone: (formData.phone || "").trim().replace(/\D/g, ""),
    dialCode: formData.dialCode || "+91",
    location: locationClean,
    country: countryClean,
    state: stateClean,
    city: cityClean,
    bio: (formData.bio || "").trim(),
    resumeName: formData.resumeName || "",
    resumeSize: formData.resumeSize,
    resumeUrl: formData.resumeUrl || "",
    workExperiences: Array.isArray(formData.workExperiences) ? formData.workExperiences : [],
    educationEntries: Array.isArray(formData.educationEntries) ? formData.educationEntries : [],
    supportingDocuments: Array.isArray(formData.supportingDocuments) ? formData.supportingDocuments : [],
    isEmailVerified: Boolean(formData.isEmailVerified),
    isPhoneVerified: Boolean(formData.isPhoneVerified),
  };

  // Only copy fields belonging to targetRole
  if (targetRole === "Advocate") {
    cleaned.professionalTitle = formData.professionalTitle || "High Court Advocate";
    cleaned.stateBarCouncil = formData.stateBarCouncil || "";
    cleaned.barCouncilEnrollmentNumber = (formData.barCouncilEnrollmentNumber || "").toUpperCase();
    cleaned.enrollmentDate = formData.enrollmentDate || "";
    cleaned.yearsOfPractice = formData.yearsOfPractice || formData.experience || "";
    cleaned.courtJurisdiction = formData.courtJurisdiction || "";
    cleaned.practiceAreas = formData.practiceAreas || [];
    cleaned.legalSpecializations = formData.legalSpecializations || formData.skills || [];
    cleaned.educationLawDegree = formData.educationLawDegree || formData.education || "";
  } else if (targetRole === "Lawyer / Legal Practitioner") {
    cleaned.lawDegree = formData.lawDegree || formData.education || "";
    cleaned.universityInstitution = formData.universityInstitution || "";
    cleaned.barCouncilEnrollmentStatus = formData.barCouncilEnrollmentStatus || "Enrolled";
    cleaned.enrollmentNumber = formData.enrollmentNumber || "";
    cleaned.yearsOfExperience = formData.yearsOfExperience || formData.experience || "";
    cleaned.legalPracticeAreas = formData.legalPracticeAreas || formData.practiceAreas || [];
    cleaned.specializations = formData.specializations || formData.skills || [];
    cleaned.currentOrganization = formData.currentOrganization || "";
  } else if (targetRole === "Chartered Accountant (CA)") {
    cleaned.icaiMembershipNumber = (formData.icaiMembershipNumber || "").replace(/\D/g, "");
    cleaned.membershipType = formData.membershipType || "ACA - Associate";
    cleaned.qualification = formData.qualification || "FCA / B.Com";
    cleaned.yearOfQualification = formData.yearOfQualification || "";
    cleaned.yearsOfExperience = formData.yearsOfExperience || formData.experience || "";
    cleaned.practiceAreas = formData.practiceAreas || [];
    cleaned.specializations = formData.specializations || formData.skills || [];
    cleaned.firmOrganizationName = formData.firmOrganizationName || formData.currentOrganization || "";
  } else if (targetRole === "Company Secretary (CS)") {
    cleaned.icsiMembershipNumber = (formData.icsiMembershipNumber || "").toUpperCase();
    cleaned.membershipType = formData.membershipType || "ACS - Associate";
    cleaned.qualification = formData.qualification || "CS / B.Com";
    cleaned.yearOfQualification = formData.yearOfQualification || "";
    cleaned.yearsOfExperience = formData.yearsOfExperience || formData.experience || "";
    cleaned.corporateComplianceExpertise = formData.corporateComplianceExpertise || formData.skills || [];
    cleaned.practiceAreas = formData.practiceAreas || [];
    cleaned.currentOrganization = formData.currentOrganization || "";
  } else if (targetRole === "Cost and Management Accountant (CMA)") {
    cleaned.icmaiMembershipNumber = (formData.icmaiMembershipNumber || "").toUpperCase();
    cleaned.membershipType = formData.membershipType || "ACMA - Associate";
    cleaned.qualification = formData.qualification || "CMA / ICWA";
    cleaned.yearOfQualification = formData.yearOfQualification || "";
    cleaned.yearsOfExperience = formData.yearsOfExperience || formData.experience || "";
    cleaned.costAccountingExpertise = formData.costAccountingExpertise || formData.skills || [];
    cleaned.financialManagementExpertise = formData.financialManagementExpertise || [];
    cleaned.practiceAreas = formData.practiceAreas || [];
    cleaned.currentOrganization = formData.currentOrganization || "";
  } else if (targetRole === "Legal Consultant") {
    cleaned.highestLegalQualification = formData.highestLegalQualification || formData.education || "";
    cleaned.universityInstitution = formData.universityInstitution || "";
    cleaned.yearsOfExperience = formData.yearsOfExperience || formData.experience || "";
    cleaned.legalConsultingSpecializations = formData.legalConsultingSpecializations || formData.skills || [];
    cleaned.practiceAreas = formData.practiceAreas || [];
    cleaned.currentOrganization = formData.currentOrganization || "";
  } else if (targetRole === "Other Eligible Professional") {
    cleaned.professionalTitle = formData.professionalTitle || "";
    cleaned.qualification = formData.qualification || formData.education || "";
    cleaned.professionalCertification = formData.professionalCertification || "";
    cleaned.issuingAuthority = formData.issuingAuthority || "";
    cleaned.registrationNumber = formData.registrationNumber || "";
    cleaned.yearsOfExperience = formData.yearsOfExperience || formData.experience || "";
    cleaned.expertise = formData.expertise || formData.practiceAreas || [];
    cleaned.specializations = formData.specializations || formData.skills || [];
  }

  return cleaned;
}

// Backward compatibility for validateProfile
export function validateProfile(
  data: Partial<ProfileFormData>,
  fileMeta?: { type?: string; size?: number }
) {
  // If role is present, use dynamic validator
  if (data.role) {
    return validateDynamicProfile(data, fileMeta);
  }

  // Fallback for legacy 12 fields
  const errors: ValidationErrors = {};
  const status: FieldStatus = {};

  const errFullName = validateFullName(data.fullName || "");
  if (errFullName) errors.fullName = errFullName;
  status.fullName = !errFullName;

  const errPhoto = validateProfilePhoto(data.photoUrl || "", fileMeta);
  if (errPhoto) errors.photoUrl = errPhoto;
  status.photoUrl = !errPhoto;

  const errTitle = validateProfessionalTitle(data.professionalTitle || "");
  if (errTitle) errors.professionalTitle = errTitle;
  status.professionalTitle = !errTitle;

  const errEmail = validateEmail(data.email || "");
  if (errEmail) errors.email = errEmail;
  status.email = !errEmail;

  const errPhone = validatePhone(data.phone || "");
  if (errPhone) errors.phone = errPhone;
  status.phone = !errPhone;

  const parsedLoc = parseLocationString(data.location || "");
  const ctry = (data.country || parsedLoc.country || "India").trim();
  const st = (data.state || parsedLoc.state || "").trim();
  const ct = (data.city || parsedLoc.city || "").trim();

  const errCountry = validateCountry(ctry);
  if (errCountry) errors.country = errCountry;
  status.country = !errCountry;

  const errState = validateState(st, ctry);
  if (errState) errors.state = errState;
  status.state = !errState;

  const errCity = validateCity(ct, st, ctry);
  if (errCity) errors.city = errCity;
  status.city = !errCity;

  const errLocation = errCity || errState || errCountry || validateLocation(data.location || "");
  if (errLocation) errors.location = errLocation;
  status.location = !errCountry && !errState && !errCity;

  const errBio = validateBio(data.bio || "");
  if (errBio) errors.bio = errBio;
  status.bio = !errBio;

  const errExp = validateExperience(data.experience ?? "", "Years of Experience");
  if (errExp) errors.experience = errExp;
  status.experience = !errExp;

  const errEdu = validateEducation(data.education || "");
  if (errEdu) errors.education = errEdu;
  status.education = !errEdu;

  const errReg = validateRegistrationNumber(data.registrationNumber || "");
  if (errReg) errors.registrationNumber = errReg;
  status.registrationNumber = !errReg;

  const errPractice = validatePracticeAreas(data.practiceAreas || []);
  if (errPractice) errors.practiceAreas = errPractice;
  status.practiceAreas = !errPractice;

  const errSkills = validateSkills(data.skills || []);
  if (errSkills) errors.skills = errSkills;
  status.skills = !errSkills;

  const completedCount = Object.values(status).filter(Boolean).length;
  const percentage = Math.round((completedCount / 12) * 100);
  const isValid = completedCount === 12;

  return {
    isValid,
    completedCount,
    totalFieldCount: 12,
    percentage,
    errors,
    status,
    requiredKeys: Object.keys(status),
  };
}

// Backward compatibility normalizeProfileData
export function normalizeProfileData(data: ProfileFormData): DynamicProfileFormData {
  return cleanRoleSpecificData(data, (data.role || "Chartered Accountant (CA)") as ProfessionalRole);
}
