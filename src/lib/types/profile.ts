/**
 * CounselCore - Professional Profile Types & Role Definitions
 * Strictly defines the 7 professional roles and their corresponding fields.
 */

export type ProfessionalRole =
  | "Advocate"
  | "Lawyer / Legal Practitioner"
  | "Chartered Accountant (CA)"
  | "Company Secretary (CS)"
  | "Cost and Management Accountant (CMA)"
  | "Legal Consultant"
  | "Other Eligible Professional";

export interface ProfessionalRoleOption {
  id: ProfessionalRole;
  label: string;
  category: "Legal" | "Accounting & Finance" | "Secretarial & Compliance" | "Advisory & Specialized";
  badgeColor: string;
  description: string;
}

export const PROFESSIONAL_ROLES: ProfessionalRoleOption[] = [
  {
    id: "Advocate",
    label: "Advocate",
    category: "Legal",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    description: "Practicing advocate enrolled with a State Bar Council under the Advocates Act, 1961.",
  },
  {
    id: "Lawyer / Legal Practitioner",
    label: "Lawyer / Legal Practitioner",
    category: "Legal",
    badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
    description: "Law graduate, in-house counsel, or legal practitioner handling corporate & commercial matters.",
  },
  {
    id: "Chartered Accountant (CA)",
    label: "Chartered Accountant (CA)",
    category: "Accounting & Finance",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    description: "Chartered Accountant certified by the Institute of Chartered Accountants of India (ICAI).",
  },
  {
    id: "Company Secretary (CS)",
    label: "Company Secretary (CS)",
    category: "Secretarial & Compliance",
    badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
    description: "Governance and secretarial professional certified by the Institute of Company Secretaries of India (ICSI).",
  },
  {
    id: "Cost and Management Accountant (CMA)",
    label: "Cost and Management Accountant (CMA)",
    category: "Accounting & Finance",
    badgeColor: "bg-cyan-50 text-cyan-700 border-cyan-200",
    description: "Cost & management accounting expert certified by the Institute of Cost Accountants of India (ICMAI).",
  },
  {
    id: "Legal Consultant",
    label: "Legal Consultant",
    category: "Advisory & Specialized",
    badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
    description: "Specialized corporate legal advisor, cross-border transactional expert, or policy consultant.",
  },
  {
    id: "Other Eligible Professional",
    label: "Other Eligible Professional",
    category: "Advisory & Specialized",
    badgeColor: "bg-slate-100 text-slate-800 border-slate-300",
    description: "Insolvency professional (IBBI), patent attorney, registered valuer, or accredited corporate specialist.",
  },
];

// Document Upload Meta
export interface SupportingDocument {
  name: string;
  size: number;
  type: string;
  dataUrl?: string; // base64 representation
  uploadedAt: string;
}

export interface WorkExperience {
  id: string;
  title: string;
  organization: string;
  startYear: string;
  endYear: string; // "Present" or year string
  description?: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  completionYear: string;
}

// Common Profile Fields across ALL roles
export interface CommonProfileFields {
  fullName: string;
  photoUrl: string;
  email: string;
  phone: string;
  dialCode?: string;
  location: string;
  country?: string;
  state?: string;
  city?: string;
  bio: string;
  resumeName?: string;
  resumeSize?: number;
  resumeUrl?: string;
  workExperiences?: WorkExperience[];
  educationEntries?: EducationEntry[];
  supportingDocuments: SupportingDocument[];
  isEmailVerified?: boolean;
  isPhoneVerified?: boolean;
}

// 1. Advocate Fields
export interface AdvocateFields {
  role: "Advocate";
  professionalTitle: string; // e.g. Senior Advocate / High Court Advocate
  stateBarCouncil: string;
  barCouncilEnrollmentNumber: string;
  enrollmentDate: string;
  yearsOfPractice: string | number;
  courtJurisdiction: string;
  practiceAreas: string[];
  legalSpecializations: string[];
  educationLawDegree: string;
}

// 2. Lawyer / Legal Practitioner Fields
export interface LawyerFields {
  role: "Lawyer / Legal Practitioner";
  lawDegree: string;
  universityInstitution: string;
  barCouncilEnrollmentStatus: "Enrolled" | "In Process" | "Non-Enrolled / In-House" | "Academic";
  enrollmentNumber?: string;
  yearsOfExperience: string | number;
  legalPracticeAreas: string[];
  specializations: string[];
  currentOrganization: string;
}

// 3. Chartered Accountant (CA) Fields
export interface CharteredAccountantFields {
  role: "Chartered Accountant (CA)";
  icaiMembershipNumber: string;
  membershipType: "ACA - Associate" | "FCA - Fellow";
  qualification: string;
  yearOfQualification: string | number;
  yearsOfExperience: string | number;
  practiceAreas: string[];
  specializations: string[];
  firmOrganizationName: string;
}

// 4. Company Secretary (CS) Fields
export interface CompanySecretaryFields {
  role: "Company Secretary (CS)";
  icsiMembershipNumber: string;
  membershipType: "ACS - Associate" | "FCS - Fellow";
  qualification: string;
  yearOfQualification: string | number;
  yearsOfExperience: string | number;
  corporateComplianceExpertise: string[];
  practiceAreas: string[];
  currentOrganization: string;
}

// 5. Cost and Management Accountant (CMA) Fields
export interface CostManagementAccountantFields {
  role: "Cost and Management Accountant (CMA)";
  icmaiMembershipNumber: string;
  membershipType: "ACMA - Associate" | "FCMA - Fellow";
  qualification: string;
  yearOfQualification: string | number;
  yearsOfExperience: string | number;
  costAccountingExpertise: string[];
  financialManagementExpertise: string[];
  practiceAreas: string[];
  currentOrganization: string;
}

// 6. Legal Consultant Fields
export interface LegalConsultantFields {
  role: "Legal Consultant";
  highestLegalQualification: string;
  universityInstitution: string;
  yearsOfExperience: string | number;
  legalConsultingSpecializations: string[];
  practiceAreas: string[];
  currentOrganization: string;
}

// 7. Other Eligible Professional Fields
export interface OtherProfessionalFields {
  role: "Other Eligible Professional";
  professionalTitle: string;
  qualification: string;
  professionalCertification: string;
  issuingAuthority: string;
  registrationNumber?: string;
  yearsOfExperience: string | number;
  expertise: string[];
  specializations: string[];
}

// Unified Dynamic Profile Data Type
export type RoleSpecificData =
  | AdvocateFields
  | LawyerFields
  | CharteredAccountantFields
  | CompanySecretaryFields
  | CostManagementAccountantFields
  | LegalConsultantFields
  | OtherProfessionalFields;

export type DynamicProfileFormData = CommonProfileFields & {
  role: ProfessionalRole | "";
  // Role specific fields optionally present in form state
  professionalTitle?: string;
  stateBarCouncil?: string;
  barCouncilEnrollmentNumber?: string;
  enrollmentDate?: string;
  yearsOfPractice?: string | number;
  courtJurisdiction?: string;
  practiceAreas?: string[];
  legalSpecializations?: string[];
  educationLawDegree?: string;

  lawDegree?: string;
  universityInstitution?: string;
  barCouncilEnrollmentStatus?: "Enrolled" | "In Process" | "Non-Enrolled / In-House" | "Academic";
  enrollmentNumber?: string;
  yearsOfExperience?: string | number;
  legalPracticeAreas?: string[];
  specializations?: string[];
  currentOrganization?: string;

  icaiMembershipNumber?: string;
  membershipType?: string;
  qualification?: string;
  yearOfQualification?: string | number;
  firmOrganizationName?: string;

  icsiMembershipNumber?: string;
  corporateComplianceExpertise?: string[];

  icmaiMembershipNumber?: string;
  costAccountingExpertise?: string[];
  financialManagementExpertise?: string[];

  highestLegalQualification?: string;
  legalConsultingSpecializations?: string[];

  professionalCertification?: string;
  issuingAuthority?: string;
  registrationNumber?: string;
  expertise?: string[];

  // Legacy / cross-role bridge fields
  experience?: string | number;
  education?: string;
  skills?: string[];

  // Terms & Compliance Acceptance
  termsAccepted?: boolean;
  termsAcceptedAt?: string;
  termsVersion?: string;
  privacyAccepted?: boolean;

  // Metadata
  updatedAt?: string;
  createdAt?: string;
};

// State Bar Councils in India for searchable select
export const STATE_BAR_COUNCILS = [
  "Bar Council of Delhi",
  "Bar Council of Maharashtra & Goa",
  "Bar Council of Tamil Nadu & Puducherry",
  "Bar Council of Karnataka",
  "Bar Council of Uttar Pradesh",
  "Bar Council of West Bengal",
  "Bar Council of Punjab & Haryana",
  "Bar Council of Gujarat",
  "Bar Council of Kerala",
  "Bar Council of Rajasthan",
  "Bar Council of Andhra Pradesh",
  "Bar Council of Telangana",
  "Bar Council of Bihar",
  "Bar Council of Madhya Pradesh",
  "Bar Council of Odisha",
  "Bar Council of Assam, Nagaland, Mizoram, Arunachal Pradesh & Sikkim",
  "Bar Council of Himachal Pradesh",
  "Bar Council of Uttarakhand",
  "Bar Council of Jharkhand",
  "Bar Council of Chhattisgarh",
];

// Major Indian Courts / Jurisdictions for searchable select
export const COURT_JURISDICTIONS = [
  "Supreme Court of India",
  "Delhi High Court",
  "Madras High Court",
  "Bombay High Court",
  "Karnataka High Court",
  "Calcutta High Court",
  "Punjab and Haryana High Court",
  "Gujarat High Court",
  "Telangana High Court",
  "National Company Law Tribunal (NCLT) & NCLAT",
  "Insolvency and Bankruptcy Board of India (IBBI)",
  "Securities Appellate Tribunal (SAT)",
  "Income Tax Appellate Tribunal (ITAT)",
  "Customs, Excise and Service Tax Appellate Tribunal (CESTAT)",
  "Competition Commission of India (CCI)",
  "District & Sessions Courts",
];
