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
  const effectiveLimit =
    state.planId === "enterprise" && state.customConfig
      ? state.customConfig.activePostLimit
      : spec.activePostLimit;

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

export function consumeContactCredit(): {
  allowed: boolean;
  remaining: number;
  total: number;
  planName: string;
} {
  const state = loadSubscriptionState();
  const spec = getPlanSpec(state.planId);
  const baseCredits =
    state.planId === "enterprise" && state.customConfig
      ? state.customConfig.contactCreditsPerMonth
      : spec.contactCreditsPerMonth;
  const total = baseCredits + state.extraContactCredits;
  const remaining = Math.max(0, total - state.usedContactCredits);

  if (remaining <= 0) {
    return { allowed: false, remaining: 0, total, planName: spec.name };
  }

  const nextState: CorporateSubscriptionState = {
    ...state,
    usedContactCredits: state.usedContactCredits + 1,
  };
  saveSubscriptionState(nextState);
  return { allowed: true, remaining: remaining - 1, total, planName: spec.name };
}
