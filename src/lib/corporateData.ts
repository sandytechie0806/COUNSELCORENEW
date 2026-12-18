/**
 * CounselCore Corporate Portal Centralized Data & Persistence
 * Single source of truth for Dashboard, Search Professionals, Shortlisted,
 * Projects, Subscriptions, and Reports.
 */

export type ProfessionType =
  | "Advocate"
  | "Chartered Accountant (CA)"
  | "Company Secretary (CS)"
  | "Cost and Management Accountant (CMA)"
  | "Lawyer / Legal Practitioner"
  | "Legal Consultant";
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
  mobile?: string;
  email?: string;
  resumeName?: string;
  resumeUrl?: string;
  contactVisibilityDisabled?: boolean;
}

export interface ProjectMilestone {
  id: string;
  title: string;
  deliverables: string;
  targetDate: string;
  budgetAllocation?: number;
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
  isSeededDemo?: boolean;
  milestones?: ProjectMilestone[];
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
  openings?: number;
  isSeededDemo?: boolean;
}

export interface CorporateInvoice {
  id: string;
  number?: string;
  date: string;
  issueDate?: string;
  billingPeriod?: string;
  planName: string;
  plan?: string;
  cycle?: "Monthly" | "Annual";
  billToName?: string;
  billToAddress?: string;
  billToGstin?: string;
  amount: string;
  baseAmount?: number;
  gstAmount?: number;
  totalAmount?: number;
  status: "Paid" | "Pending";
  emailedTo?: string;
  emailedAt?: string;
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
  {
    id: "PRO-113",
    name: "Divya Nair",
    title: "Cost & Management Advisory Lead",
    profession: "Cost and Management Accountant (CMA)",
    practiceArea: "Indirect Tax",
    experienceYears: 7,
    rating: 4.7,
    reviewCount: 31,
    aiMatch: 88,
    score: 8.6,
    verified: true,
    location: "Chennai, TN",
    availability: "Onsite",
    compensation: "₹14L - ₹18L /yr",
    skills: ["Cost Auditing", "GST Reconciliations", "Product Costing", "Statutory Reports"],
    bio: "ACMA credentialed consultant helping discrete manufacturing and logistics enterprises with cost audit compliance and input tax credit maximization.",
    credentialId: "ICMAI-41829",
    education: "ACMA | B.Com, Madras Christian College",
    shortlisted: false,
    shortlistStatus: "Shortlisted",
  },
  {
    id: "PRO-114",
    name: "Karthik Subramanian",
    title: "Commercial Contracts & Tech M&A Counsel",
    profession: "Advocate",
    practiceArea: "Corporate Law",
    experienceYears: 10,
    rating: 4.9,
    reviewCount: 52,
    aiMatch: 95,
    score: 9.3,
    verified: true,
    location: "Bengaluru, KA",
    availability: "Hybrid",
    compensation: "₹22L - ₹28L /yr",
    skills: ["M&A Due Diligence", "SaaS MSA Contracts", "Venture Equity", "Shareholder Pacts"],
    bio: "Transactional lawyer with a decade of in-house and law firm expertise in enterprise master service agreements, venture funding documentation, and technology acquisitions.",
    credentialId: "BAR/KAR/2016/3104",
    education: "B.B.A. LL.B., Symbiosis Law School, Pune",
    shortlisted: false,
    shortlistStatus: "Shortlisted",
  },
  {
    id: "PRO-115",
    name: "Meera Sen",
    title: "Direct Tax & Transfer Pricing Manager",
    profession: "Chartered Accountant (CA)",
    practiceArea: "Indirect Tax",
    experienceYears: 6,
    rating: 4.8,
    reviewCount: 27,
    aiMatch: 86,
    score: 8.5,
    verified: true,
    location: "Kolkata, WB",
    availability: "Remote",
    compensation: "₹14L - ₹17L /yr",
    skills: ["Transfer Pricing", "Corporate Tax Audit", "CIT Appeals", "BEPS Documentation"],
    bio: "Chartered Accountant specializing in international tax benchmarking, Form 3CEB reporting, and handling corporate income tax scrutiny assessments.",
    credentialId: "ICAI-MEM-592318",
    education: "ACA | B.Com (Hons), St. Xavier's Kolkata",
    shortlisted: false,
    shortlistStatus: "Shortlisted",
  },
  {
    id: "PRO-116",
    name: "Aditya Verma",
    title: "Commercial Arbitration & Dispute Counsel",
    profession: "Advocate",
    practiceArea: "Litigation & Arbitration",
    experienceYears: 8,
    rating: 4.7,
    reviewCount: 44,
    aiMatch: 90,
    score: 8.8,
    verified: true,
    location: "New Delhi, DL",
    availability: "Onsite",
    compensation: "₹18L - ₹23L /yr",
    skills: ["Domestic Arbitration", "Section 9 Petitions", "Contract Disputes", "NCLT Insolvency"],
    bio: "Dispute resolution advocate practicing before the Delhi High Court and arbitral tribunals on high-stakes infrastructure, engineering, and supply-chain contract controversies.",
    credentialId: "BAR/D/2018/1429",
    education: "B.A. LL.B. (Hons.), NLU Delhi",
    shortlisted: false,
    shortlistStatus: "Shortlisted",
  },
  {
    id: "PRO-117",
    name: "Sunita Rao",
    title: "Company Secretary & Governance Consultant",
    profession: "Company Secretary (CS)",
    practiceArea: "Corporate Law",
    experienceYears: 9,
    rating: 4.8,
    reviewCount: 38,
    aiMatch: 91,
    score: 9.0,
    verified: true,
    location: "Hyderabad, TS",
    availability: "Hybrid",
    compensation: "₹16L - ₹20L /yr",
    skills: ["MCA & ROC Filings", "Secretarial Audit", "ESOP Structuring", "Board Charters"],
    bio: "FCS credentialed secretary managing corporate restructuring, secretarial audit certs under Section 204 of Companies Act, and board governance for public and private enterprises.",
    credentialId: "ICSI-FCS-9812",
    education: "FCS | LL.B., Osmania University",
    shortlisted: false,
    shortlistStatus: "Shortlisted",
  },
  {
    id: "PRO-118",
    name: "Rakesh Joshi",
    title: "Senior GST Controversy & Appeals Partner",
    profession: "Chartered Accountant (CA)",
    practiceArea: "Indirect Tax",
    experienceYears: 11,
    rating: 4.9,
    reviewCount: 65,
    aiMatch: 94,
    score: 9.2,
    verified: true,
    location: "Pune, MH",
    availability: "Hybrid",
    compensation: "₹22L - ₹27L /yr",
    skills: ["GST Show Cause Notices", "Appellate Tribunals", "Input Tax Credit Defense", "Indirect Tax Audit"],
    bio: "Chartered Accountant defending multinational FMCG and automotive suppliers in GST departmental summons, audit objections, and appellate authority submissions.",
    credentialId: "ICAI-MEM-418902",
    education: "FCA | B.Com, BMCC Pune",
    shortlisted: false,
    shortlistStatus: "Shortlisted",
  },
  {
    id: "PRO-119",
    name: "Pooja Chawla",
    title: "Banking, FinTech & RBI Licensing Advisor",
    profession: "Advocate",
    practiceArea: "FEMA & Regulatory",
    experienceYears: 7,
    rating: 4.8,
    reviewCount: 36,
    aiMatch: 92,
    score: 8.9,
    verified: true,
    location: "Mumbai, MH",
    availability: "Hybrid",
    compensation: "₹17L - ₹21L /yr",
    skills: ["RBI NBFC Registration", "PA-PG Guidelines", "Lending Regulations", "Fintech Compliance"],
    bio: "FinTech regulatory lawyer guiding digital lending apps, payment gateways, and NBFCs through RBI licensing applications, DPDP compliance, and co-lending frameworks.",
    credentialId: "BAR/MAH/2019/5219",
    education: "LL.M., Queen Mary University of London | LL.B., GLC Mumbai",
    shortlisted: false,
    shortlistStatus: "Shortlisted",
  },
  {
    id: "PRO-120",
    name: "Sandeep Kulkarni",
    title: "Cost Auditor & Supply Chain Tax Strategist",
    profession: "Cost and Management Accountant (CMA)",
    practiceArea: "Indirect Tax",
    experienceYears: 13,
    rating: 4.9,
    reviewCount: 49,
    aiMatch: 90,
    score: 9.1,
    verified: true,
    location: "Mumbai, MH",
    availability: "Hybrid",
    compensation: "₹24L - ₹30L /yr",
    skills: ["Cost Audit CRA-4", "Supply Chain Structuring", "Customs Valuations", "EPC Contract Costing"],
    bio: "Fellow CMA advising infrastructure and heavy engineering enterprises on cost record maintenance, inverted duty refund claims, and customs SVB proceedings.",
    credentialId: "ICMAI-32910",
    education: "FCMA | M.Com, Pune University",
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
    title: "Senior Compliance Officer - FEMA & RBI Filings",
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
    title: "General Counsel Outsourcing - Phase 2",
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
  { id: "INV-2026-1014", date: "14-Oct-2026", amount: "₹1,769", status: "Paid", planName: "Standard Plan (Monthly + 18% GST)" },
  { id: "INV-2026-0914", date: "14-Sep-2026", amount: "₹1,769", status: "Paid", planName: "Standard Plan (Monthly + 18% GST)" },
];

export type SubscriptionPlanId = "basic" | "standard" | "business" | "enterprise";
export type BillingCycle = "monthly" | "annual";

export interface SubscriptionPlanTier {
  id: SubscriptionPlanId;
  name: string;
  tagline: string;
  monthlyPrice: number | null;
  annualPrice: number | null;
  annualEffectiveMonthly: number | null;
  activePostLimit: number;
  projectPostingAllowed: boolean;
  applicationsPerMonth: number;
  contactCreditsPerMonth: number;
  companyUsers: string;
  candidateProfileViewing: "Limited" | "Full";
  candidateSearch: "Basic" | "Standard" | "Advanced";
  applicantFiltering: "Basic" | "Advanced";
  candidateShortlisting: boolean;
  hiringAnalytics: "Basic" | "Standard" | "Advanced" | "Custom";
  downloadableReports: "None" | "Basic" | "Full";
  featuredListings: "None" | "Paid Add-on" | "Custom";
  apiIntegration: "None" | "Optional";
  customerSupport: "Community" | "Standard" | "Priority" | "Dedicated";
  highlighted?: boolean;
  features: string[];
}

export const SUBSCRIPTION_PLANS: SubscriptionPlanTier[] = [
  {
    id: "basic",
    name: "Basic",
    tagline: "Free starter access for small teams",
    monthlyPrice: 0,
    annualPrice: 0,
    annualEffectiveMonthly: 0,
    activePostLimit: 1,
    projectPostingAllowed: false,
    applicationsPerMonth: 5,
    contactCreditsPerMonth: 5,
    companyUsers: "1",
    candidateProfileViewing: "Limited",
    candidateSearch: "Basic",
    applicantFiltering: "Basic",
    candidateShortlisting: true,
    hiringAnalytics: "Basic",
    downloadableReports: "None",
    featuredListings: "None",
    apiIntegration: "None",
    customerSupport: "Community",
    features: [
      "1 Active Job Limit (No Project Posting)",
      "5 Applications / Month",
      "5 Contact Credits / Month",
      "Limited Profile Viewing & Basic Search",
    ],
  },
  {
    id: "standard",
    name: "Standard",
    tagline: "Ideal for growing corporate legal teams",
    monthlyPrice: 1499,
    annualPrice: 14990,
    annualEffectiveMonthly: 1249,
    activePostLimit: 3,
    projectPostingAllowed: true,
    applicationsPerMonth: 80,
    contactCreditsPerMonth: 30,
    companyUsers: "1",
    candidateProfileViewing: "Full",
    candidateSearch: "Standard",
    applicantFiltering: "Advanced",
    candidateShortlisting: true,
    hiringAnalytics: "Standard",
    downloadableReports: "Basic",
    featuredListings: "Paid Add-on",
    apiIntegration: "None",
    customerSupport: "Standard",
    highlighted: true,
    features: [
      "3 Active Jobs & Projects (Combined)",
      "Project Posting Unlocked",
      "80 Applications & 30 Contact Credits / mo",
      "Full Profiles & Advanced Filtering",
    ],
  },
  {
    id: "business",
    name: "Business",
    tagline: "High-velocity hiring & priority support",
    monthlyPrice: 3999,
    annualPrice: 39990,
    annualEffectiveMonthly: 3333,
    activePostLimit: 10,
    projectPostingAllowed: true,
    applicationsPerMonth: 450,
    contactCreditsPerMonth: 100,
    companyUsers: "1",
    candidateProfileViewing: "Full",
    candidateSearch: "Advanced",
    applicantFiltering: "Advanced",
    candidateShortlisting: true,
    hiringAnalytics: "Advanced",
    downloadableReports: "Full",
    featuredListings: "Paid Add-on",
    apiIntegration: "None",
    customerSupport: "Priority",
    features: [
      "10 Active Jobs & Projects (Combined)",
      "450 Applications & 100 Contact Credits / mo",
      "Advanced Search & Hiring Analytics",
      "Full Downloadable Reports & Priority Support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "Custom scale, multi-user & API access",
    monthlyPrice: null,
    annualPrice: null,
    annualEffectiveMonthly: null,
    activePostLimit: 30,
    projectPostingAllowed: true,
    applicationsPerMonth: 2000,
    contactCreditsPerMonth: 300,
    companyUsers: "Custom",
    candidateProfileViewing: "Full",
    candidateSearch: "Advanced",
    applicantFiltering: "Advanced",
    candidateShortlisting: true,
    hiringAnalytics: "Custom",
    downloadableReports: "Full",
    featuredListings: "Custom",
    apiIntegration: "Optional",
    customerSupport: "Dedicated",
    features: [
      "30 Active Jobs & Projects (Combined)",
      "2,000 Applications & 300 Contact Credits / mo",
      "Custom Company Users & Optional API",
      "Dedicated Account Support",
    ],
  },
];

export interface EnterpriseCustomConfig {
  activePostLimit: number;
  applicationsPerMonth: number;
  contactCreditsPerMonth: number;
  companyUsers: number;
  apiIntegration: boolean;
  dedicatedSupport: boolean;
}

export interface CorporateSubscriptionState {
  planId: SubscriptionPlanId;
  billingCycle: BillingCycle;
  activatedAt: string;
  extraContactCredits: number;
  usedContactCredits: number;
  usedApplications: number;
  customConfig?: EnterpriseCustomConfig;
  monthlyRenewalAt?: string;
  extraListingSlots?: number;
}

export const DEFAULT_SUBSCRIPTION_STATE: CorporateSubscriptionState = {
  planId: "basic",
  billingCycle: "monthly",
  activatedAt: new Date().toISOString(),
  extraContactCredits: 0,
  usedContactCredits: 0,
  usedApplications: 0,
};

// Persistence Keys
const CORP_PROS_KEY = "counselcore_corp_professionals_v1";
const CORP_PROJECTS_KEY = "counselcore_corp_projects_v1";
const CORP_JOBS_KEY = "counselcore_corp_jobs_v1";
const CORP_PLAN_KEY = "counselcore_corp_plan_v1";
const CORP_SUB_STATE_KEY = "counselcore_corp_sub_state_v1";
const CORP_INVOICES_KEY = "counselcore_corp_invoices_v1";

function getActiveCorporateEmail(): string | null {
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

function getScopedCorporateKey(baseKey: string, email: string | null): string {
  return email ? `${baseKey}:${email}` : baseKey;
}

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
  const email = getActiveCorporateEmail();
  if (!email) return INITIAL_PROFESSIONALS;
  try {
    const raw = localStorage.getItem(getScopedCorporateKey(CORP_PROS_KEY, email));
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return INITIAL_PROFESSIONALS;
}

export function saveCorporateProfessionals(list: CorporateProfessional[]) {
  if (typeof window === "undefined") return;
  const email = getActiveCorporateEmail();
  if (!email) return;
  try {
    localStorage.setItem(getScopedCorporateKey(CORP_PROS_KEY, email), JSON.stringify(list));
    window.dispatchEvent(new Event("counselcore_corporate_updated"));
  } catch {
    // ignore
  }
}

export function loadCorporateProjects(): CorporateProject[] {
  if (typeof window === "undefined") return INITIAL_CORPORATE_PROJECTS;
  const email = getActiveCorporateEmail();
  if (!email) return INITIAL_CORPORATE_PROJECTS;
  try {
    const raw = localStorage.getItem(getScopedCorporateKey(CORP_PROJECTS_KEY, email));
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return INITIAL_CORPORATE_PROJECTS;
}

export function saveCorporateProjects(list: CorporateProject[]) {
  if (typeof window === "undefined") return;
  const email = getActiveCorporateEmail();
  if (!email) return;
  try {
    localStorage.setItem(getScopedCorporateKey(CORP_PROJECTS_KEY, email), JSON.stringify(list));
    window.dispatchEvent(new Event("counselcore_corporate_updated"));
  } catch {
    // ignore
  }
}

export function loadCorporateJobs(): CorporateJob[] {
  if (typeof window === "undefined") return INITIAL_CORPORATE_JOBS;
  const email = getActiveCorporateEmail();
  if (!email) return INITIAL_CORPORATE_JOBS;
  try {
    const raw = localStorage.getItem(getScopedCorporateKey(CORP_JOBS_KEY, email));
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return INITIAL_CORPORATE_JOBS;
}

export function saveCorporateJobs(list: CorporateJob[]) {
  if (typeof window === "undefined") return;
  const email = getActiveCorporateEmail();
  if (!email) return;
  try {
    localStorage.setItem(getScopedCorporateKey(CORP_JOBS_KEY, email), JSON.stringify(list));
    window.dispatchEvent(new Event("counselcore_corporate_updated"));
  } catch {
    // ignore
  }
}

export function loadCorporatePlan(): string {
  if (typeof window === "undefined") return "basic";
  const email = getActiveCorporateEmail();
  if (!email) return "basic";
  try {
    return localStorage.getItem(getScopedCorporateKey(CORP_PLAN_KEY, email)) || "basic";
  } catch {
    return "basic";
  }
}

export function saveCorporatePlan(planId: string) {
  if (typeof window === "undefined") return;
  const email = getActiveCorporateEmail();
  if (!email) return;
  try {
    localStorage.setItem(getScopedCorporateKey(CORP_PLAN_KEY, email), planId);
    window.dispatchEvent(new Event("counselcore_corporate_updated"));
  } catch {
    // ignore
  }
}

export const JOB_APPLICANTS_MAP: Record<string, string[]> = {
  "JOB-401": [
    "PRO-101",
    "PRO-102",
    "PRO-104",
    "PRO-105",
    "PRO-106",
    "PRO-107",
    "PRO-108",
    "PRO-109",
    "PRO-110",
    "PRO-111",
    "PRO-113",
    "PRO-114",
    "PRO-116",
    "PRO-119",
  ],
  "JOB-402": [
    "PRO-101",
    "PRO-103",
    "PRO-105",
    "PRO-107",
    "PRO-110",
    "PRO-112",
    "PRO-114",
    "PRO-117",
    "PRO-119",
  ],
  "JOB-403": [
    "PRO-103",
    "PRO-104",
    "PRO-108",
    "PRO-109",
    "PRO-111",
    "PRO-112",
    "PRO-113",
    "PRO-115",
    "PRO-116",
    "PRO-118",
    "PRO-120",
  ],
  "JOB-404": [],
};

export function getApplicantsForJob(
  jobId: string,
  prosList?: CorporateProfessional[]
): CorporateProfessional[] {
  const all = prosList || loadCorporateProfessionals();
  const ids = JOB_APPLICANTS_MAP[jobId] || [];
  return ids
    .map((id) => all.find((p) => p.id === id))
    .filter(Boolean) as CorporateProfessional[];
}

export function getPlanSpec(planId: string): SubscriptionPlanTier {
  return SUBSCRIPTION_PLANS.find((p) => p.id === planId) || SUBSCRIPTION_PLANS[0];
}

export function loadSubscriptionState(): CorporateSubscriptionState {
  if (typeof window === "undefined") return DEFAULT_SUBSCRIPTION_STATE;
  const email = getActiveCorporateEmail();
  if (!email) return DEFAULT_SUBSCRIPTION_STATE;
  try {
    const raw = localStorage.getItem(getScopedCorporateKey(CORP_SUB_STATE_KEY, email));
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<CorporateSubscriptionState>;
      return { ...DEFAULT_SUBSCRIPTION_STATE, ...parsed };
    }
  } catch {
    // ignore
  }
  return DEFAULT_SUBSCRIPTION_STATE;
}

export function saveSubscriptionState(state: CorporateSubscriptionState) {
  if (typeof window === "undefined") return;
  const email = getActiveCorporateEmail();
  if (!email) return;
  try {
    localStorage.setItem(getScopedCorporateKey(CORP_SUB_STATE_KEY, email), JSON.stringify(state));
    localStorage.setItem(getScopedCorporateKey(CORP_PLAN_KEY, email), state.planId);
    window.dispatchEvent(new Event("counselcore_corporate_updated"));
  } catch {
    // ignore
  }
}

export function loadCorporateInvoices(): CorporateInvoice[] {
  if (typeof window === "undefined") return INITIAL_INVOICES;
  const email = getActiveCorporateEmail();
  if (!email) return INITIAL_INVOICES;
  try {
    const raw = localStorage.getItem(getScopedCorporateKey(CORP_INVOICES_KEY, email));
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return INITIAL_INVOICES;
}

export function saveCorporateInvoices(invoices: CorporateInvoice[]) {
  if (typeof window === "undefined") return;
  const email = getActiveCorporateEmail();
  if (!email) return;
  try {
    localStorage.setItem(getScopedCorporateKey(CORP_INVOICES_KEY, email), JSON.stringify(invoices));
    window.dispatchEvent(new Event("counselcore_corporate_updated"));
  } catch {
    // ignore
  }
}

export function addCorporateInvoice(invoice: CorporateInvoice) {
  if (typeof window === "undefined") return;
  const email = getActiveCorporateEmail();
  if (!email) return;
  try {
    const current = loadCorporateInvoices();
    const updated = [invoice, ...current];
    localStorage.setItem(getScopedCorporateKey(CORP_INVOICES_KEY, email), JSON.stringify(updated));
    window.dispatchEvent(new Event("counselcore_corporate_updated"));
  } catch {
    // ignore
  }
}

export function initializeNewCorporateAccount(email: string): void {
  if (typeof window === "undefined") return;
  const normalized = email?.trim().toLowerCase();
  if (!normalized) return;

  try {
    const jobsKey = getScopedCorporateKey(CORP_JOBS_KEY, normalized);
    const projectsKey = getScopedCorporateKey(CORP_PROJECTS_KEY, normalized);
    const planKey = getScopedCorporateKey(CORP_PLAN_KEY, normalized);
    const subKey = getScopedCorporateKey(CORP_SUB_STATE_KEY, normalized);

    if (localStorage.getItem(jobsKey) === null) {
      localStorage.setItem(jobsKey, JSON.stringify([]));
    }
    if (localStorage.getItem(projectsKey) === null) {
      localStorage.setItem(projectsKey, JSON.stringify([]));
    }
    if (localStorage.getItem(planKey) === null) {
      localStorage.setItem(planKey, "basic");
    }
    if (localStorage.getItem(subKey) === null) {
      localStorage.setItem(subKey, JSON.stringify(DEFAULT_SUBSCRIPTION_STATE));
    }
    window.dispatchEvent(new Event("counselcore_corporate_updated"));
  } catch {
    // ignore
  }
}

export function getCombinedActivePostCount(): number {
  const projects = loadCorporateProjects().filter(
    (p) => !p.isSeededDemo && (p.status === "Active" || p.status === "Reviewing")
  ).length;
  const jobs = loadCorporateJobs().filter(
    (j) => !j.isSeededDemo && j.status === "Active"
  ).length;
  return projects + jobs;
}

export function canPostJobOrProject(type: "job" | "project"): {
  allowed: boolean;
  reason?: string;
  currentCount: number;
  limit: number;
  planName: string;
} {
  const state = loadSubscriptionState();
  const spec = getPlanSpec(state.planId);
  const currentCount = getCombinedActivePostCount();
  const baseLimit =
    state.planId === "enterprise" && state.customConfig
      ? state.customConfig.activePostLimit
      : spec.activePostLimit;
  const effectiveLimit = baseLimit + (state.extraListingSlots || 0);

  if (type === "project" && !spec.projectPostingAllowed) {
    return {
      allowed: false,
      reason: `Project Posting is not included in the ${spec.name} (Free) plan. Upgrade to Standard or higher to post Legal Projects.`,
      currentCount,
      limit: effectiveLimit,
      planName: spec.name,
    };
  }

  if (currentCount >= effectiveLimit) {
    return {
      allowed: false,
      reason: `You have reached your ${spec.name} plan limit of ${effectiveLimit} combined active Job & Project postings. Upgrade your plan to post more.`,
      currentCount,
      limit: effectiveLimit,
      planName: spec.name,
    };
  }

  return {
    allowed: true,
    currentCount,
    limit: effectiveLimit,
    planName: spec.name,
  };
}

// ============================================================================
// CENTRALIZED CORPORATE CREDIT ENGINE & ADD-ONS (Integer Tenths: 1 credit = 10)
// ============================================================================

export const CREDIT_UNIT_SCALE = 10;

export const CREDIT_COSTS_TENTHS = {
  mobile_unlock: 8, // 0.8 credits
  email_unlock: 9, // 0.9 credits
  resume_download: 35, // 3.5 credits
} as const;

export interface CreditPackOption {
  id: string;
  credits: number;
  priceInr: number;
  label: string;
}

export const CREDIT_PACK_OPTIONS: CreditPackOption[] = [
  { id: "pack_25", credits: 25, priceInr: 299, label: "25 Credits" },
  { id: "pack_50", credits: 50, priceInr: 499, label: "50 Credits" },
  { id: "pack_100", credits: 100, priceInr: 899, label: "100 Credits" },
  { id: "pack_250", credits: 250, priceInr: 1999, label: "250 Credits" },
  { id: "pack_500", credits: 500, priceInr: 3499, label: "500 Credits" },
];

export interface PaidAddonOption {
  id:
    | "extra_listing_slot"
    | "featured_job"
    | "featured_project"
    | "candidate_verification"
    | "employer_verification"
    | "premium_matching";
  name: string;
  priceInr: number;
  billingUnit: string;
  description: string;
  targetType: "none" | "job" | "project" | "candidate" | "requirement";
}

export const ADDITIONAL_PAID_ADDONS: PaidAddonOption[] = [
  {
    id: "extra_listing_slot",
    name: "Extra active listing slot",
    priceInr: 499,
    billingUnit: "Per listing",
    description: "Adds +1 active listing slot to your shared quota without changing your plan.",
    targetType: "none",
  },
  {
    id: "featured_job",
    name: "Featured job listing",
    priceInr: 399,
    billingUnit: "Per listing",
    description: "Highlights a selected job opening in discovery results.",
    targetType: "job",
  },
  {
    id: "featured_project",
    name: "Featured project listing",
    priceInr: 499,
    billingUnit: "Per project",
    description: "Highlights a selected legal project in discovery results.",
    targetType: "project",
  },
  {
    id: "candidate_verification",
    name: "Candidate verification",
    priceInr: 999,
    billingUnit: "Per candidate",
    description: "Requests credential verification review for a candidate (demo selection only).",
    targetType: "candidate",
  },
  {
    id: "employer_verification",
    name: "Employer verification",
    priceInr: 999,
    billingUnit: "Per employer",
    description: "Requests employer KYC/compliance review (demo selection only).",
    targetType: "none",
  },
  {
    id: "premium_matching",
    name: "Premium candidate matching",
    priceInr: 999,
    billingUnit: "Per requirement",
    description: "Requests curated matching for a selected job or project requirement.",
    targetType: "requirement",
  },
];

export interface PurchasedCreditPack {
  id: string;
  packId: string;
  credits: number;
  totalUnits: number;
  remainingUnits: number;
  priceInr: number;
  purchasedAt: string;
  expiresAt: string;
  status: "Active" | "Expired" | "Exhausted";
}

export type CreditActionType =
  | "mobile_unlock"
  | "email_unlock"
  | "resume_download"
  | "pack_purchase"
  | "addon_purchase";

export interface CreditLedgerEntry {
  id: string;
  employerEmail: string;
  candidateId?: string;
  actionType: CreditActionType;
  creditsDeltaTenths: number;
  creditsDisplay: string;
  timestamp: string;
  referenceId: string;
  status: "Completed" | "Failed" | "Expired";
  expiresAt?: string;
  note?: string;
}

export interface ContactUnlockRecord {
  candidateId: string;
  contactType: "mobile" | "email";
  unlockedAt: string;
  visibleUntil: string;
  initialCharged: boolean;
  lastLedgerId: string;
}

export interface ResumeDownloadRequest {
  id: string;
  candidateId: string;
  employerEmail: string;
  createdAt: string;
  expiresAt: string;
  usedAt?: string;
  status: "Active" | "Used" | "Expired";
  resumeName: string;
}

export interface AddonDemoPurchase {
  id: string;
  addonId: PaidAddonOption["id"];
  name: string;
  priceInr: number;
  billingUnit: string;
  targetType?: string;
  targetId?: string;
  targetLabel?: string;
  purchasedAt: string;
  status: "Completed (Demo)";
}

const CORP_CREDIT_PACKS_KEY = "counselcore_corp_credit_packs_v1";
const CORP_CREDIT_LEDGER_KEY = "counselcore_corp_credit_ledger_v1";
const CORP_CONTACT_UNLOCKS_KEY = "counselcore_corp_contact_unlocks_v1";
const CORP_RESUME_REQUESTS_KEY = "counselcore_corp_resume_requests_v1";
const CORP_ADDON_PURCHASES_KEY = "counselcore_corp_addon_purchases_v1";

export function formatCredits(tenths: number): string {
  return (Math.max(0, tenths) / CREDIT_UNIT_SCALE).toFixed(1);
}

function getNextMonthlyRenewalIso(fromDate = new Date()): string {
  const next = new Date(fromDate);
  next.setMonth(next.getMonth() + 1);
  return next.toISOString();
}

function syncMonthlyRenewalIfDue(state: CorporateSubscriptionState): CorporateSubscriptionState {
  if (typeof window === "undefined") return state;
  const now = Date.now();
  const baseStart = state.activatedAt ? new Date(state.activatedAt) : new Date();
  const renewalAt = state.monthlyRenewalAt
    ? new Date(state.monthlyRenewalAt)
    : new Date(getNextMonthlyRenewalIso(baseStart));

  if (Number.isFinite(renewalAt.getTime()) && now >= renewalAt.getTime()) {
    const updated: CorporateSubscriptionState = {
      ...state,
      usedContactCredits: 0,
      monthlyRenewalAt: getNextMonthlyRenewalIso(new Date(now)),
    };
    saveSubscriptionState(updated);
    return updated;
  }
  return state;
}

export function loadPurchasedCreditPacks(): PurchasedCreditPack[] {
  if (typeof window === "undefined") return [];
  const email = getActiveCorporateEmail();
  if (!email) return [];
  try {
    const raw = localStorage.getItem(getScopedCorporateKey(CORP_CREDIT_PACKS_KEY, email));
    if (!raw) return [];
    const parsed = JSON.parse(raw) as PurchasedCreditPack[];
    const now = Date.now();
    return parsed.map((p) => {
      const expired = new Date(p.expiresAt).getTime() <= now;
      return {
        ...p,
        status: expired ? "Expired" : p.remainingUnits <= 0 ? "Exhausted" : "Active",
      };
    });
  } catch {
    return [];
  }
}

function savePurchasedCreditPacks(packs: PurchasedCreditPack[]): void {
  if (typeof window === "undefined") return;
  const email = getActiveCorporateEmail();
  if (!email) return;
  try {
    localStorage.setItem(getScopedCorporateKey(CORP_CREDIT_PACKS_KEY, email), JSON.stringify(packs));
    window.dispatchEvent(new Event("counselcore_corporate_updated"));
  } catch {
    // ignore
  }
}

export function loadCreditLedger(): CreditLedgerEntry[] {
  if (typeof window === "undefined") return [];
  const email = getActiveCorporateEmail();
  if (!email) return [];
  try {
    const raw = localStorage.getItem(getScopedCorporateKey(CORP_CREDIT_LEDGER_KEY, email));
    return raw ? (JSON.parse(raw) as CreditLedgerEntry[]) : [];
  } catch {
    return [];
  }
}

function appendCreditLedger(entry: CreditLedgerEntry): void {
  if (typeof window === "undefined") return;
  const email = getActiveCorporateEmail();
  if (!email) return;
  try {
    const current = loadCreditLedger();
    localStorage.setItem(
      getScopedCorporateKey(CORP_CREDIT_LEDGER_KEY, email),
      JSON.stringify([entry, ...current])
    );
    window.dispatchEvent(new Event("counselcore_corporate_updated"));
  } catch {
    // ignore
  }
}

export function loadAddonPurchases(): AddonDemoPurchase[] {
  if (typeof window === "undefined") return [];
  const email = getActiveCorporateEmail();
  if (!email) return [];
  try {
    const raw = localStorage.getItem(getScopedCorporateKey(CORP_ADDON_PURCHASES_KEY, email));
    return raw ? (JSON.parse(raw) as AddonDemoPurchase[]) : [];
  } catch {
    return [];
  }
}

export interface CreditSummary {
  planId: SubscriptionPlanId;
  planName: string;
  monthlyTotalTenths: number;
  monthlyUsedTenths: number;
  monthlyRemainingTenths: number;
  purchasedTotalTenths: number;
  purchasedRemainingTenths: number;
  expiredPurchasedTenths: number;
  totalAvailableTenths: number;
  nextRenewalAt: string;
}

export function getCreditSummary(): CreditSummary {
  const rawState = loadSubscriptionState();
  const state = syncMonthlyRenewalIfDue(rawState);
  const spec = getPlanSpec(state.planId);
  const monthlyCredits =
    state.planId === "enterprise" && state.customConfig
      ? state.customConfig.contactCreditsPerMonth
      : spec.contactCreditsPerMonth;

  const monthlyTotalTenths = Math.round(monthlyCredits * CREDIT_UNIT_SCALE);
  const legacyExtraTenths = Math.round((state.extraContactCredits || 0) * CREDIT_UNIT_SCALE);
  const totalUsedTenths = Math.round((state.usedContactCredits || 0) * CREDIT_UNIT_SCALE);

  const monthlyUsedTenths = Math.min(monthlyTotalTenths, totalUsedTenths);
  const monthlyRemainingTenths = Math.max(0, monthlyTotalTenths - monthlyUsedTenths);
  const overflowUsedIntoLegacy = Math.max(0, totalUsedTenths - monthlyTotalTenths);
  const legacyExtraRemaining = Math.max(0, legacyExtraTenths - overflowUsedIntoLegacy);

  const packs = loadPurchasedCreditPacks();
  const now = Date.now();
  let purchasedTotalTenths = legacyExtraTenths;
  let purchasedRemainingTenths = legacyExtraRemaining;
  let expiredPurchasedTenths = 0;

  for (const pack of packs) {
    purchasedTotalTenths += pack.totalUnits;
    if (new Date(pack.expiresAt).getTime() <= now) {
      expiredPurchasedTenths += pack.remainingUnits;
    } else {
      purchasedRemainingTenths += pack.remainingUnits;
    }
  }

  return {
    planId: state.planId,
    planName: spec.name,
    monthlyTotalTenths,
    monthlyUsedTenths,
    monthlyRemainingTenths,
    purchasedTotalTenths,
    purchasedRemainingTenths,
    expiredPurchasedTenths,
    totalAvailableTenths: monthlyRemainingTenths + purchasedRemainingTenths,
    nextRenewalAt:
      state.monthlyRenewalAt ||
      getNextMonthlyRenewalIso(state.activatedAt ? new Date(state.activatedAt) : new Date()),
  };
}

/**
 * Deducts tenths using demo allocation order:
 * 1) Monthly subscription credits first (no rollover)
 * 2) Legacy extraContactCredits (if any from pre-pack state)
 * 3) Earliest-expiring valid purchased credit packs (12-month validity)
 */
function deductCreditUnits(
  costTenths: number,
  actionType: Exclude<CreditActionType, "pack_purchase" | "addon_purchase">,
  referenceId: string,
  candidateId?: string,
  note?: string
): { ok: boolean; ledgerId?: string; error?: string } {
  const email = getActiveCorporateEmail();
  if (!email) return { ok: false, error: "No active corporate session." };

  const summary = getCreditSummary();
  if (summary.totalAvailableTenths < costTenths) {
    return {
      ok: false,
      error: `Insufficient credits. This action requires ${formatCredits(
        costTenths
      )} credits, but you have ${formatCredits(summary.totalAvailableTenths)} available.`,
    };
  }

  const state = syncMonthlyRenewalIfDue(loadSubscriptionState());
  const legacyExtraTenths = Math.round((state.extraContactCredits || 0) * CREDIT_UNIT_SCALE);
  const currentUsedTenths = Math.round((state.usedContactCredits || 0) * CREDIT_UNIT_SCALE);
  const monthlyAndLegacyCap = summary.monthlyTotalTenths + legacyExtraTenths;
  const availableInMonthlyAndLegacy = Math.max(0, monthlyAndLegacyCap - currentUsedTenths);

  let remainingToDeduct = costTenths;
  const deductFromMonthlyOrLegacy = Math.min(availableInMonthlyAndLegacy, remainingToDeduct);
  remainingToDeduct -= deductFromMonthlyOrLegacy;

  if (deductFromMonthlyOrLegacy > 0) {
    const nextUsedTenths = currentUsedTenths + deductFromMonthlyOrLegacy;
    saveSubscriptionState({
      ...state,
      usedContactCredits: nextUsedTenths / CREDIT_UNIT_SCALE,
    });
  }

  if (remainingToDeduct > 0) {
    const packs = loadPurchasedCreditPacks();
    const now = Date.now();
    // Sort active non-expired packs by earliest expiry first
    const validIndices = packs
      .map((p, idx) => ({ p, idx }))
      .filter(({ p }) => new Date(p.expiresAt).getTime() > now && p.remainingUnits > 0)
      .sort((a, b) => new Date(a.p.expiresAt).getTime() - new Date(b.p.expiresAt).getTime());

    for (const { idx } of validIndices) {
      if (remainingToDeduct <= 0) break;
      const take = Math.min(packs[idx].remainingUnits, remainingToDeduct);
      packs[idx] = {
        ...packs[idx],
        remainingUnits: packs[idx].remainingUnits - take,
        status: packs[idx].remainingUnits - take <= 0 ? "Exhausted" : "Active",
      };
      remainingToDeduct -= take;
    }
    savePurchasedCreditPacks(packs);
  }

  const ledgerId = `CRD-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  appendCreditLedger({
    id: ledgerId,
    employerEmail: email,
    candidateId,
    actionType,
    creditsDeltaTenths: -costTenths,
    creditsDisplay: `-${formatCredits(costTenths)}`,
    timestamp: new Date().toISOString(),
    referenceId,
    status: "Completed",
    note,
  });

  return { ok: true, ledgerId };
}

export function purchaseCreditPackDemo(packId: string): {
  success: boolean;
  pack?: PurchasedCreditPack;
  message: string;
} {
  const email = getActiveCorporateEmail();
  if (!email) return { success: false, message: "No active corporate session." };

  const spec = CREDIT_PACK_OPTIONS.find((p) => p.id === packId);
  if (!spec) return { success: false, message: "Invalid credit pack selected." };

  const now = new Date();
  const expires = new Date(now);
  expires.setMonth(expires.getMonth() + 12);

  const newPack: PurchasedCreditPack = {
    id: `PCK-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    packId: spec.id,
    credits: spec.credits,
    totalUnits: spec.credits * CREDIT_UNIT_SCALE,
    remainingUnits: spec.credits * CREDIT_UNIT_SCALE,
    priceInr: spec.priceInr,
    purchasedAt: now.toISOString(),
    expiresAt: expires.toISOString(),
    status: "Active",
  };

  const existing = loadPurchasedCreditPacks();
  savePurchasedCreditPacks([newPack, ...existing]);

  appendCreditLedger({
    id: `CRD-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    employerEmail: email,
    actionType: "pack_purchase",
    creditsDeltaTenths: newPack.totalUnits,
    creditsDisplay: `+${spec.credits.toFixed(1)}`,
    timestamp: now.toISOString(),
    referenceId: newPack.id,
    status: "Completed",
    expiresAt: newPack.expiresAt,
    note: `DEMO Purchase: ${spec.label} (₹${spec.priceInr.toLocaleString("en-IN")})`,
  });

  return {
    success: true,
    pack: newPack,
    message: `Demo purchase recorded: +${spec.credits} credits valid for 12 months.`,
  };
}

export function purchaseAddonDemo(
  addonId: PaidAddonOption["id"],
  target?: { targetType?: string; targetId?: string; targetLabel?: string }
): { success: boolean; purchase?: AddonDemoPurchase; message: string } {
  const email = getActiveCorporateEmail();
  if (!email) return { success: false, message: "No active corporate session." };

  const spec = ADDITIONAL_PAID_ADDONS.find((a) => a.id === addonId);
  if (!spec) return { success: false, message: "Unknown add-on selected." };

  const purchase: AddonDemoPurchase = {
    id: `ADD-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    addonId: spec.id,
    name: spec.name,
    priceInr: spec.priceInr,
    billingUnit: spec.billingUnit,
    targetType: target?.targetType,
    targetId: target?.targetId,
    targetLabel: target?.targetLabel,
    purchasedAt: new Date().toISOString(),
    status: "Completed (Demo)",
  };

  const current = loadAddonPurchases();
  try {
    localStorage.setItem(
      getScopedCorporateKey(CORP_ADDON_PURCHASES_KEY, email),
      JSON.stringify([purchase, ...current])
    );
  } catch {
    // ignore
  }

  if (addonId === "extra_listing_slot") {
    const state = loadSubscriptionState();
    saveSubscriptionState({
      ...state,
      extraListingSlots: (state.extraListingSlots || 0) + 1,
    });
  }

  appendCreditLedger({
    id: `CRD-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    employerEmail: email,
    candidateId: target?.targetType === "candidate" ? target.targetId : undefined,
    actionType: "addon_purchase",
    creditsDeltaTenths: 0,
    creditsDisplay: "0.0",
    timestamp: purchase.purchasedAt,
    referenceId: purchase.id,
    status: "Completed",
    note: `DEMO Add-on: ${spec.name} (₹${spec.priceInr.toLocaleString("en-IN")} ${spec.billingUnit})${
      target?.targetLabel ? ` • ${target.targetLabel}` : ""
    }`,
  });

  window.dispatchEvent(new Event("counselcore_corporate_updated"));

  return {
    success: true,
    purchase,
    message:
      addonId === "extra_listing_slot"
        ? "Demo add-on activated: +1 Extra active listing slot added to your quota."
        : `Demo add-on recorded: ${spec.name}${target?.targetLabel ? ` (${target.targetLabel})` : ""}.`,
  };
}

export function getProfessionalContactAssets(pro: CorporateProfessional): {
  mobile: string | null;
  email: string | null;
  resumeName: string | null;
  resumeUrl: string | null;
  contactVisibilityDisabled: boolean;
} {
  const numericSuffix = pro.id.replace(/\D/g, "").padStart(3, "0").slice(-3);
  const slug = pro.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ".")
    .replace(/^\.+|\.+$/g, "");

  const mobile = pro.mobile !== undefined ? pro.mobile || null : `+91 98401 20${numericSuffix}`;
  const email = pro.email !== undefined ? pro.email || null : `${slug}@counselcore-demo.in`;
  // Intentionally leave PRO-108 without a demo resume asset so missing-asset handling can be verified
  const hasDefaultResume = pro.id !== "PRO-108";
  const resumeName =
    pro.resumeName !== undefined
      ? pro.resumeName || null
      : hasDefaultResume
      ? `${pro.name.replace(/\s+/g, "_")}_Resume.pdf`
      : null;
  const resumeUrl =
    pro.resumeUrl !== undefined
      ? pro.resumeUrl || null
      : hasDefaultResume
      ? `demo://resume/${pro.id}/${pro.name.replace(/\s+/g, "_")}_Resume.pdf`
      : null;

  return {
    mobile,
    email,
    resumeName,
    resumeUrl,
    contactVisibilityDisabled: Boolean(pro.contactVisibilityDisabled),
  };
}

function loadContactUnlocksMap(): Record<string, ContactUnlockRecord> {
  if (typeof window === "undefined") return {};
  const email = getActiveCorporateEmail();
  if (!email) return {};
  try {
    const raw = localStorage.getItem(getScopedCorporateKey(CORP_CONTACT_UNLOCKS_KEY, email));
    return raw ? (JSON.parse(raw) as Record<string, ContactUnlockRecord>) : {};
  } catch {
    return {};
  }
}

function saveContactUnlocksMap(map: Record<string, ContactUnlockRecord>): void {
  if (typeof window === "undefined") return;
  const email = getActiveCorporateEmail();
  if (!email) return;
  try {
    localStorage.setItem(getScopedCorporateKey(CORP_CONTACT_UNLOCKS_KEY, email), JSON.stringify(map));
    window.dispatchEvent(new Event("counselcore_corporate_updated"));
  } catch {
    // ignore
  }
}

export function getContactUnlockStatus(
  candidateId: string,
  contactType: "mobile" | "email"
): {
  isVisible: boolean;
  previouslyUnlocked: boolean;
  visibleUntil?: string;
} {
  const map = loadContactUnlocksMap();
  const record = map[`${candidateId}:${contactType}`];
  if (!record) return { isVisible: false, previouslyUnlocked: false };

  const isVisible = new Date(record.visibleUntil).getTime() > Date.now();
  return {
    isVisible,
    previouslyUnlocked: record.initialCharged,
    visibleUntil: record.visibleUntil,
  };
}

export function unlockCandidateContact(
  pro: CorporateProfessional,
  contactType: "mobile" | "email"
): {
  allowed: boolean;
  value?: string;
  visibleUntil?: string;
  chargedCredits?: string;
  restoredWithoutCharge?: boolean;
  error?: string;
} {
  const assets = getProfessionalContactAssets(pro);
  if (assets.contactVisibilityDisabled) {
    return {
      allowed: false,
      error: "This professional has disabled contact visibility. No credits were deducted.",
    };
  }

  const targetValue = contactType === "mobile" ? assets.mobile : assets.email;
  if (!targetValue) {
    return {
      allowed: false,
      error: `Candidate ${contactType} is unavailable. No credits were deducted.`,
    };
  }

  const map = loadContactUnlocksMap();
  const key = `${pro.id}:${contactType}`;
  const existing = map[key];
  const now = Date.now();

  // Already within active 24h visibility window -> no duplicate deduction
  if (existing && new Date(existing.visibleUntil).getTime() > now) {
    return {
      allowed: true,
      value: targetValue,
      visibleUntil: existing.visibleUntil,
      chargedCredits: "0.0",
      restoredWithoutCharge: true,
    };
  }

  const nextVisibleUntil = new Date(now + 24 * 60 * 60 * 1000).toISOString();

  // Previously unlocked by this employer after 24h expiry -> restore 24h window without re-charging
  if (existing && existing.initialCharged) {
    map[key] = {
      ...existing,
      unlockedAt: new Date(now).toISOString(),
      visibleUntil: nextVisibleUntil,
    };
    saveContactUnlocksMap(map);
    return {
      allowed: true,
      value: targetValue,
      visibleUntil: nextVisibleUntil,
      chargedCredits: "0.0",
      restoredWithoutCharge: true,
    };
  }

  const actionType = contactType === "mobile" ? "mobile_unlock" : "email_unlock";
  const costTenths = CREDIT_COSTS_TENTHS[actionType];
  const deduction = deductCreditUnits(
    costTenths,
    actionType,
    `${pro.id}:${contactType}`,
    pro.id,
    `Unlocked ${contactType} for ${pro.name}`
  );

  if (!deduction.ok) {
    return { allowed: false, error: deduction.error };
  }

  map[key] = {
    candidateId: pro.id,
    contactType,
    unlockedAt: new Date(now).toISOString(),
    visibleUntil: nextVisibleUntil,
    initialCharged: true,
    lastLedgerId: deduction.ledgerId || "",
  };
  saveContactUnlocksMap(map);

  return {
    allowed: true,
    value: targetValue,
    visibleUntil: nextVisibleUntil,
    chargedCredits: formatCredits(costTenths),
    restoredWithoutCharge: false,
  };
}

function loadResumeRequestsMap(): Record<string, ResumeDownloadRequest> {
  if (typeof window === "undefined") return {};
  const email = getActiveCorporateEmail();
  if (!email) return {};
  try {
    const raw = localStorage.getItem(getScopedCorporateKey(CORP_RESUME_REQUESTS_KEY, email));
    return raw ? (JSON.parse(raw) as Record<string, ResumeDownloadRequest>) : {};
  } catch {
    return {};
  }
}

function saveResumeRequestsMap(map: Record<string, ResumeDownloadRequest>): void {
  if (typeof window === "undefined") return;
  const email = getActiveCorporateEmail();
  if (!email) return;
  try {
    localStorage.setItem(getScopedCorporateKey(CORP_RESUME_REQUESTS_KEY, email), JSON.stringify(map));
    window.dispatchEvent(new Event("counselcore_corporate_updated"));
  } catch {
    // ignore
  }
}

export function loadActiveResumeRequest(candidateId: string): ResumeDownloadRequest | null {
  const map = loadResumeRequestsMap();
  const now = Date.now();
  const matches = Object.values(map)
    .filter((r) => r.candidateId === candidateId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  if (matches.length === 0) return null;
  const latest = matches[0];
  if (latest.status === "Active" && new Date(latest.expiresAt).getTime() <= now) {
    return { ...latest, status: "Expired" };
  }
  return latest;
}

export function requestResumeDownload(pro: CorporateProfessional): {
  allowed: boolean;
  request?: ResumeDownloadRequest;
  error?: string;
} {
  const email = getActiveCorporateEmail();
  if (!email) return { allowed: false, error: "No active corporate session." };

  const state = loadSubscriptionState();
  if (state.planId === "basic") {
    return {
      allowed: false,
      error:
        "Resume downloads require Standard, Business, or Enterprise plans. Please upgrade on Subscriptions & Billing.",
    };
  }

  const assets = getProfessionalContactAssets(pro);
  if (!assets.resumeUrl || !assets.resumeName) {
    return {
      allowed: false,
      error: "No resume asset is available for this professional. No credits were deducted.",
    };
  }

  const reqId = `RSM-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  const deduction = deductCreditUnits(
    CREDIT_COSTS_TENTHS.resume_download,
    "resume_download",
    reqId,
    pro.id,
    `Resume download request for ${pro.name}`
  );

  if (!deduction.ok) {
    return { allowed: false, error: deduction.error };
  }

  const now = Date.now();
  const req: ResumeDownloadRequest = {
    id: reqId,
    candidateId: pro.id,
    employerEmail: email,
    createdAt: new Date(now).toISOString(),
    expiresAt: new Date(now + 60 * 60 * 1000).toISOString(), // 1 hour
    status: "Active",
    resumeName: assets.resumeName,
  };

  const map = loadResumeRequestsMap();
  map[reqId] = req;
  saveResumeRequestsMap(map);

  return { allowed: true, request: req };
}

export function consumeResumeDownloadLink(requestId: string): {
  success: boolean;
  request?: ResumeDownloadRequest;
  error?: string;
} {
  const map = loadResumeRequestsMap();
  const req = map[requestId];
  if (!req) return { success: false, error: "Invalid one-time download link." };

  const now = Date.now();
  if (req.status === "Used" || req.usedAt) {
    return { success: false, request: req, error: "This one-time download link has already been used." };
  }
  if (new Date(req.expiresAt).getTime() <= now || req.status === "Expired") {
    map[requestId] = { ...req, status: "Expired" };
    saveResumeRequestsMap(map);
    return {
      success: false,
      request: map[requestId],
      error: "This one-time download link has expired (1-hour limit).",
    };
  }

  const updated: ResumeDownloadRequest = {
    ...req,
    status: "Used",
    usedAt: new Date(now).toISOString(),
  };
  map[requestId] = updated;
  saveResumeRequestsMap(map);

  return { success: true, request: updated };
}

export function consumeContactCredit(): {
  allowed: boolean;
  remaining: number;
  total: number;
  planName: string;
} {
  const summary = getCreditSummary();
  if (summary.totalAvailableTenths < CREDIT_UNIT_SCALE) {
    return {
      allowed: false,
      remaining: summary.totalAvailableTenths / CREDIT_UNIT_SCALE,
      total: (summary.monthlyTotalTenths + summary.purchasedTotalTenths) / CREDIT_UNIT_SCALE,
      planName: summary.planName,
    };
  }

  const res = deductCreditUnits(
    CREDIT_UNIT_SCALE,
    "mobile_unlock",
    `LEGACY-${Date.now()}`,
    undefined,
    "Legacy contact credit deduction"
  );
  const after = getCreditSummary();
  return {
    allowed: res.ok,
    remaining: after.totalAvailableTenths / CREDIT_UNIT_SCALE,
    total: (after.monthlyTotalTenths + after.purchasedTotalTenths) / CREDIT_UNIT_SCALE,
    planName: after.planName,
  };
}
