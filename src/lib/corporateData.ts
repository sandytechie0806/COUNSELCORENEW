/**
 * CounselCore Corporate Portal Centralized Data & Persistence
 * Single source of truth for Dashboard, Search Professionals, Shortlisted,
 * Projects, Subscriptions, and Reports.
 */

export type ProfessionType = "Advocate" | "Chartered Accountant (CA)" | "Company Secretary (CS)";
export type AvailabilityType = "Remote" | "Hybrid" | "Onsite";
export type ShortlistStatus = "Shortlisted" | "Interview Scheduled" | "Interview Completed" | "Offered" | "Rejected";

export interface CorporateProfessional {
  id: string;
  name: string;
  title: string;
  profession: ProfessionType;
  practiceArea: string;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  aiMatch: number;
  score: number;
  verified: boolean;
  location: string;
  availability: AvailabilityType;
  compensation: string;
  skills: string[];
  bio: string;
  credentialId: string;
  education: string;
  shortlisted: boolean;
  shortlistStatus: ShortlistStatus;
}

export interface ProjectProposal {
  id: string;
  professionalId: string;
  professionalName: string;
  professionalTitle: string;
  proposedFee: string;
  timeline: string;
  coverNote: string;
  submittedAt: string;
  status: "Pending" | "Shortlisted" | "Accepted" | "Declined";
}

export interface CorporateProject {
  id: string;
  title: string;
  category: string;
  description: string;
  status: "Active" | "Reviewing" | "Draft" | "Completed";
  budgetRange: string;
  postedAt: string;
  proposalsCount: number;
  unreadProposals: number;
  proposals: ProjectProposal[];
}

export interface CorporateJob {
  id: string;
  title: string;
  department: string;
  workMode: AvailabilityType;
  employmentType: "Full-time" | "Part-time" | "Contract" | "Retainer";
  experienceLevel: "< 3 years" | "3 - 5 years" | "5 - 8 years" | "8+ years";
  compensation: string;
  location: string;
  description: string;
  status: "Active" | "Draft" | "Closed";
  postedAt: string;
  applicantsCount: number;
}

export interface CorporateInvoice {
  id: string;
  date: string;
  amount: string;
  status: "Paid" | "Pending";
  planName: string;
}

export const INITIAL_PROFESSIONALS: CorporateProfessional[] = [
  {
    id: "PRO-101",
    name: "Arjun Mehta",
    title: "FEMA & Cross-Border M&A Specialist",
    profession: "Advocate",
    practiceArea: "FEMA & Regulatory",
    experienceYears: 12,
    rating: 4.9,
    reviewCount: 68,
    aiMatch: 98,
    score: 9.4,
    verified: true,
    location: "Mumbai, MH",
    availability: "Hybrid",
    compensation: "₹24L - ₹30L /yr",
    skills: ["FEMA", "M&A Advisory", "RBI Compliance", "Cross-Border Structuring"],
    bio: "Senior corporate counsel advising Fortune 500 enterprises and high-growth startups on FEMA structuring, ODI/FDI filings, and cross-border acquisitions.",
    credentialId: "BAR/MAH/2014/4821",
    education: "LL.M., Harvard Law School | B.A. LL.B., NLSIU",
    shortlisted: true,
    shortlistStatus: "Shortlisted",
  },
  {
    id: "PRO-102",
    name: "Priya Sharma",
    title: "IP Law & Tech Patents Consultant",
    profession: "Advocate",
    practiceArea: "Intellectual Property",
    experienceYears: 8,
    rating: 4.8,
    reviewCount: 54,
    aiMatch: 94,
    score: 9.2,
    verified: true,
    location: "Bengaluru, KA",
    availability: "Remote",
    compensation: "₹18L - ₹22L /yr",
    skills: ["Tech Patents", "Trademark Filing", "IP Litigation", "SaaS Licensing"],
    bio: "Registered Patent Agent & IP Counsel specializing in software patent prosecution, global IP portfolio audits, and enterprise technology licensing.",
    credentialId: "BAR/KAR/2018/1934",
    education: "B.Tech, IIT Madras | LL.B., IIT Kharagpur (RGSOIPL)",
    shortlisted: true,
    shortlistStatus: "Interview Completed",
  },
  {
    id: "PRO-103",
    name: "Vikram Singh",
    title: "Senior Indirect Tax & GST Strategist",
    profession: "Chartered Accountant (CA)",
    practiceArea: "Indirect Tax",
    experienceYears: 9,
    rating: 4.7,
    reviewCount: 42,
    aiMatch: 96,
    score: 8.9,
    verified: true,
    location: "Mumbai, MH",
    availability: "Hybrid",
    compensation: "₹15L - ₹19L /yr",
    skills: ["GST", "TDS", "Statutory Audit", "Customs & FTP"],
    bio: "Experienced Chartered Accountant leading enterprise GST reconciliations, appellate tribunal representations, and multi-state indirect tax optimization.",
    credentialId: "ICAI-MEM-518920",
    education: "Fellow Chartered Accountant (FCA) | B.Com (Hons.), SRCC",
    shortlisted: true,
    shortlistStatus: "Shortlisted",
  },
  {
    id: "PRO-104",
    name: "Neha Kapoor",
    title: "Indirect Tax Litigation & Customs Advisor",
    profession: "Chartered Accountant (CA)",
    practiceArea: "Indirect Tax",
    experienceYears: 11,
    rating: 4.8,
    reviewCount: 84,
    aiMatch: 91,
    score: 9.0,
    verified: true,
    location: "Navi Mumbai, MH",
    availability: "Hybrid",
    compensation: "₹18L - ₹22L /yr",
    skills: ["Tax Litigation", "Filing Support", "Customs", "GST Audit"],
    bio: "Specialist in Indirect Tax litigation and regulatory advisory. Previously led tax controversy teams at Big 4 consulting for manufacturing conglomerates.",
    credentialId: "ICAI-MEM-492018",
    education: "ACA | LL.B., Mumbai University",
    shortlisted: true,
    shortlistStatus: "Offered",
  },
  {
    id: "PRO-105",
    name: "Rohan Deshmukh",
    title: "SEBI Governance & Secretarial Compliance Lead",
    profession: "Company Secretary (CS)",
    practiceArea: "Corporate Law",
    experienceYears: 10,
    rating: 4.9,
    reviewCount: 39,
    aiMatch: 89,
    score: 8.8,
    verified: true,
    location: "Pune, MH",
    availability: "Remote",
    compensation: "₹16L - ₹21L /yr",
    skills: ["SEBI LODR", "Board Governance", "ROC Filings", "ESOP Structuring"],
    bio: "Practicing Company Secretary assisting listed and pre-IPO companies with SEBI compliance, board secretarial audits, and cap-table governance.",
    credentialId: "ICSI-FCS-10482",
    education: "FCS | M.Com, Pune University",
    shortlisted: false,
    shortlistStatus: "Shortlisted",
  },
  {
    id: "PRO-106",
    name: "Ananya Iyer",
    title: "Data Privacy, DPDP Act & GDPR Counsel",
    profession: "Advocate",
    practiceArea: "Corporate Law",
    experienceYears: 7,
    rating: 4.8,
    reviewCount: 31,
    aiMatch: 92,
    score: 8.7,
    verified: true,
    location: "Chennai, TN",
    availability: "Remote",
    compensation: "₹14L - ₹18L /yr",
    skills: ["DPDP Act", "GDPR", "Tech Contracts", "AI Governance"],
    bio: "Technology & privacy attorney advising fintech and SaaS enterprises on India DPDP compliance, cross-border data transfers, and enterprise DPAs.",
    credentialId: "BAR/TN/2019/3310",
    education: "B.A. LL.B. (Hons.), NALSAR Hyderabad",
    shortlisted: true,
    shortlistStatus: "Rejected",
  },
  {
    id: "PRO-107",
    name: "Siddharth Nair",
    title: "Maritime & International Trade Arbitrator",
    profession: "Advocate",
    practiceArea: "Litigation & Arbitration",
    experienceYears: 14,
    rating: 4.9,
    reviewCount: 73,
    aiMatch: 97,
    score: 9.5,
    verified: true,
    location: "Delhi NCR",
    availability: "Onsite",
    compensation: "₹28L - ₹36L /yr",
    skills: ["Maritime Law", "SIAC Arbitration", "Trade Disputes", "Admiralty"],
    bio: "International arbitration counsel representing shipping lines and export houses in South Asian trade disputes, SIAC proceedings, and High Court admiralty.",
    credentialId: "BAR/D/2012/0874",
    education: "LL.M. (Maritime Law), NUS Singapore | LL.B., Delhi University",
    shortlisted: false,
    shortlistStatus: "Shortlisted",
  },
  {
    id: "PRO-108",
    name: "Meera Krishnan",
    title: "Transfer Pricing & Statutory Audit Partner",
    profession: "Chartered Accountant (CA)",
    practiceArea: "Corporate Law",
    experienceYears: 13,
    rating: 4.6,
    reviewCount: 47,
    aiMatch: 86,
    score: 8.5,
    verified: true,
    location: "Hyderabad, TS",
    availability: "Onsite",
    compensation: "₹20L - ₹26L /yr",
    skills: ["Transfer Pricing", "Ind-AS", "Due Diligence", "Statutory Audit"],
    bio: "Senior Chartered Accountant specializing in financial due diligence for Series B/C funding rounds, Ind-AS transitions, and international transfer pricing.",
    credentialId: "ICAI-MEM-441092",
    education: "FCA | DISA (ICAI)",
    shortlisted: false,
    shortlistStatus: "Shortlisted",
  },
];

export const INITIAL_CORPORATE_PROJECTS: CorporateProject[] = [
  {
    id: "LP-9021",
    title: "Cross-Border Intellectual Property Audit",
    category: "Intellectual Property",
    description:
      "Comprehensive audit of patent portfolio spanning 12 jurisdictions ahead of Series C diligence and technology licensing expansion.",
    status: "Reviewing",
    budgetRange: "₹4,50,000 - ₹6,00,000",
    postedAt: "Posted 2 days ago",
    proposalsCount: 12,
    unreadProposals: 4,
    proposals: [
      {
        id: "PRP-301",
        professionalId: "PRO-102",
        professionalName: "Priya Sharma",
        professionalTitle: "IP Law & Tech Patents Consultant",
        proposedFee: "₹4,80,000",
        timeline: "4 Weeks",
        coverNote: "Have completed 15+ multi-jurisdiction SaaS patent portfolio audits with full freedom-to-operate memos.",
        submittedAt: "Yesterday",
        status: "Shortlisted",
      },
      {
        id: "PRP-302",
        professionalId: "PRO-106",
        professionalName: "Ananya Iyer",
        professionalTitle: "Data Privacy & Tech Counsel",
        proposedFee: "₹5,20,000",
        timeline: "5 Weeks",
        coverNote: "Can cover IP licensing contracts alongside DPDP/GDPR data-transfer audit.",
        submittedAt: "2 days ago",
        status: "Pending",
      },
    ],
  },
  {
    id: "LP-9018",
    title: "Senior Compliance Officer — FEMA & RBI Filings",
    category: "Finance & Regulatory",
    description:
      "Ongoing retainer for quarterly FEMA compliance, ODI reporting, and board regulatory review for subsidiary operations.",
    status: "Active",
    budgetRange: "₹1,80,000 - ₹2,50,000 / mo",
    postedAt: "Posted 4 days ago",
    proposalsCount: 18,
    unreadProposals: 3,
    proposals: [
      {
        id: "PRP-303",
        professionalId: "PRO-101",
        professionalName: "Arjun Mehta",
        professionalTitle: "FEMA & Cross-Border M&A Specialist",
        proposedFee: "₹2,10,000 / mo",
        timeline: "6-Month Retainer",
        coverNote: "12+ years handling RBI AD-Bank coordination and FEMA compounding matters.",
        submittedAt: "1 day ago",
        status: "Shortlisted",
      },
    ],
  },
  {
    id: "LP-9014",
    title: "GST Reconciliation & Appellate Advisory (3 Months)",
    category: "Indirect Tax",
    description:
      "Multi-state GSTR-2B reconciliation, ITC audit defense, and pre-show-cause notice advisory for FY 2025-26.",
    status: "Reviewing",
    budgetRange: "Fixed: ₹3,25,000",
    postedAt: "Posted 5 days ago",
    proposalsCount: 4,
    unreadProposals: 1,
    proposals: [
      {
        id: "PRP-304",
        professionalId: "PRO-103",
        professionalName: "Vikram Singh",
        professionalTitle: "Senior Indirect Tax & GST Strategist",
        proposedFee: "₹3,10,000",
        timeline: "12 Weeks",
        coverNote: "Ready to start immediately with automated reconciliation templates.",
        submittedAt: "3 days ago",
        status: "Pending",
      },
    ],
  },
  {
    id: "LP-9009",
    title: "General Counsel Outsourcing — Phase 2",
    category: "Corporate Law",
    description:
      "Definition of scope for long-term fractional general counsel support across commercial contracts and vendor MSAs.",
    status: "Draft",
    budgetRange: "₹2,00,000 / mo",
    postedAt: "Saved 1 day ago",
    proposalsCount: 0,
    unreadProposals: 0,
    proposals: [],
  },
  {
    id: "LP-8982",
    title: "GDPR & DPDP Compliance Audit",
    category: "Privacy & Tech Law",
    description: "Enterprise-wide data mapping and privacy policy overhaul.",
    status: "Completed",
    budgetRange: "Fixed: ₹2,75,000",
    postedAt: "Closed Aug 12, 2026",
    proposalsCount: 9,
    unreadProposals: 0,
    proposals: [],
  },
  {
    id: "LP-8960",
    title: "Series B Financing Term Sheet & SHA",
    category: "Corporate M&A",
    description: "Lead investor SHA negotiation and cap-table compliance sign-off.",
    status: "Completed",
    budgetRange: "Fixed: ₹4,50,000",
    postedAt: "Closed Jul 28, 2026",
    proposalsCount: 14,
    unreadProposals: 0,
    proposals: [],
  },
];

export const INITIAL_INVOICES: CorporateInvoice[] = [
  { id: "INV-2026-1014", date: "Oct 14, 2026", amount: "₹14,999", status: "Paid", planName: "Professional Plan" },
  { id: "INV-2026-0914", date: "Sep 14, 2026", amount: "₹14,999", status: "Paid", planName: "Professional Plan" },
  { id: "INV-2026-0814", date: "Aug 14, 2026", amount: "₹14,999", status: "Paid", planName: "Professional Plan" },
];

export interface SubscriptionPlanTier {
  id: "starter" | "professional" | "business" | "enterprise";
  name: string;
  price: string;
  period: string;
  features: string[];
  highlighted?: boolean;
}

export const SUBSCRIPTION_PLANS: SubscriptionPlanTier[] = [
  {
    id: "starter",
    name: "Free",
    price: "₹0",
    period: "/mo",
    features: ["5 Search Queries / day", "Browse Verified Profiles", "Basic Email Support"],
  },
  {
    id: "professional",
    name: "Professional",
    price: "₹14,999",
    period: "/mo",
    highlighted: true,
    features: [
      "Unlimited Search Queries",
      "20 Expert Interviews / mo",
      "Priority Concierge Support",
      "Full Analytics Export",
    ],
  },
  {
    id: "business",
    name: "Business",
    price: "₹39,999",
    period: "/mo",
    features: [
      "Everything in Professional",
      "50 Expert Interviews / mo",
      "Dedicated Account Manager",
      "Custom API Integration",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    period: "",
    features: ["Unlimited Everything", "White-glove Legal Concierge", "Multi-department SSO & SLA"],
  },
];

// Persistence Keys
const CORP_PROS_KEY = "counselcore_corp_professionals_v1";
const CORP_PROJECTS_KEY = "counselcore_corp_projects_v1";
const CORP_JOBS_KEY = "counselcore_corp_jobs_v1";
const CORP_PLAN_KEY = "counselcore_corp_plan_v1";

export const INITIAL_CORPORATE_JOBS: CorporateJob[] = [
  {
    id: "JOB-401",
    title: "Senior Corporate Legal Counsel",
    department: "Corporate Law & M&A",
    workMode: "Hybrid",
    employmentType: "Full-time",
    experienceLevel: "8+ years",
    compensation: "₹28L - ₹36L /yr",
    location: "Mumbai, MH",
    description:
      "Lead commercial contract negotiations, M&A due diligence, and board-level legal advisory for enterprise operations.",
    status: "Active",
    postedAt: "Posted 2 days ago",
    applicantsCount: 14,
  },
  {
    id: "JOB-402",
    title: "FEMA & RBI Compliance Manager",
    department: "Banking & Finance",
    workMode: "Remote",
    employmentType: "Full-time",
    experienceLevel: "5 - 8 years",
    compensation: "₹20L - ₹26L /yr",
    location: "Bengaluru, KA",
    description:
      "Manage cross-border remittance filings, ODI/FDI reporting, and regulatory liaison with RBI and authorized dealer banks.",
    status: "Active",
    postedAt: "Posted 4 days ago",
    applicantsCount: 9,
  },
  {
    id: "JOB-403",
    title: "Indirect Tax & GST Lead",
    department: "GST & Indirect Taxes",
    workMode: "Onsite",
    employmentType: "Contract",
    experienceLevel: "5 - 8 years",
    compensation: "₹1.8L - ₹2.4L /mo",
    location: "Chennai, TN",
    description:
      "Oversee multi-state GST audits, advance ruling representations, and quarterly indirect tax compliance reviews.",
    status: "Active",
    postedAt: "Posted 1 week ago",
    applicantsCount: 11,
  },
  {
    id: "JOB-404",
    title: "Company Secretary (CS) - Secretarial Lead",
    department: "Secretarial & Compliance",
    workMode: "Hybrid",
    employmentType: "Retainer",
    experienceLevel: "3 - 5 years",
    compensation: "₹1.2L - ₹1.6L /mo",
    location: "New Delhi, DL",
    description:
      "Handle ROC filings, board meeting minutes, FEMA FC-GPR submissions, and statutory register maintenance.",
    status: "Draft",
    postedAt: "Saved 3 days ago",
    applicantsCount: 0,
  },
];

export function loadCorporateProfessionals(): CorporateProfessional[] {
  if (typeof window === "undefined") return INITIAL_PROFESSIONALS;
  try {
    const raw = localStorage.getItem(CORP_PROS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return INITIAL_PROFESSIONALS;
}

export function saveCorporateProfessionals(list: CorporateProfessional[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CORP_PROS_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event("counselcore_corporate_updated"));
  } catch {
    // ignore
  }
}

export function loadCorporateProjects(): CorporateProject[] {
  if (typeof window === "undefined") return INITIAL_CORPORATE_PROJECTS;
  try {
    const raw = localStorage.getItem(CORP_PROJECTS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return INITIAL_CORPORATE_PROJECTS;
}

export function saveCorporateProjects(list: CorporateProject[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CORP_PROJECTS_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event("counselcore_corporate_updated"));
  } catch {
    // ignore
  }
}

export function loadCorporateJobs(): CorporateJob[] {
  if (typeof window === "undefined") return INITIAL_CORPORATE_JOBS;
  try {
    const raw = localStorage.getItem(CORP_JOBS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return INITIAL_CORPORATE_JOBS;
}

export function saveCorporateJobs(list: CorporateJob[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CORP_JOBS_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event("counselcore_corporate_updated"));
  } catch {
    // ignore
  }
}

export function loadCorporatePlan(): string {
  if (typeof window === "undefined") return "";
  try {
    return localStorage.getItem(CORP_PLAN_KEY) || "";
  } catch {
    return "";
  }
}

export function saveCorporatePlan(planId: string) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CORP_PLAN_KEY, planId);
    window.dispatchEvent(new Event("counselcore_corporate_updated"));
  } catch {
    // ignore
  }
}
