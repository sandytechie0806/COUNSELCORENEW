/**
 * CounselCore Centralized Mock Data
 * Single source of truth across Dashboard, Applications, Projects, Billing, and Verification.
 * Eliminates data contradictions, ID mismatches, and past date discrepancies.
 */

export interface MockProject {
  id: string;
  title: string;
  company: string;
  category: string;
  deadline: string;
  startDate: string;
  endDate: string;
  budget: string;
  numericBudget: number;
  status: "Ongoing" | "Completed" | "Cancelled";
  statusColor: string;
  progress: number;
  description: string;
}

export interface MockApplication {
  id: string;
  title: string;
  company: string;
  appliedDate: string;
  proposedRate: string;
  numericRate: number;
  status: "Pending" | "Accepted" | "Rejected";
  displayStatus: "Applied" | "Shortlisted" | "Under Review" | "Accepted" | "Rejected";
  statusColor: string;
  step: 1 | 2 | 3 | 4; // 1: Applied, 2: Shortlisted, 3: Under Review, 4: Accepted
  notes: string;
}

export interface MockTransaction {
  id: string;
  project: string;
  amount: string;
  numericAmount: number;
  status: "Paid" | "Pending";
  date: string;
  method: string;
}

export interface MockPayout {
  id: string;
  amount: string;
  numericAmount: number;
  payoutDate: string;
  destination: string;
  status: "Credited" | "Processing";
}

export interface MockActivity {
  id: string;
  title: string;
  timestamp: string;
  category: "proposal" | "payment" | "verification" | "project";
}

export interface VerificationDocument {
  id: string;
  title: string;
  subtitle: string;
  status: "Verified" | "Under Review" | "Not Uploaded";
  file: string | null;
}

// 1. Projects Data (All dates are future/current; active projects count is 3)
export const MOCK_PROJECTS: MockProject[] = [
  {
    id: "PRJ-1024",
    title: "Annual Audit & Corporate Compliance",
    company: "ABC Industries Pvt. Ltd.",
    category: "Corporate Compliance",
    deadline: "24 Nov 2026",
    startDate: "06 Nov 2026",
    endDate: "24 Nov 2026",
    budget: "₹1,50,000",
    numericBudget: 150000,
    status: "Ongoing",
    statusColor: "bg-blue-50 text-[#0055F6] border-blue-100",
    progress: 65,
    description: "Comprehensive statutory audit, internal control evaluation, and drafting tax audit reports under Section 44AB.",
  },
  {
    id: "PRJ-1018",
    title: "Commercial Contract Review & Advisory",
    company: "Growth Infra Ltd.",
    category: "Legal Advisory",
    deadline: "30 Nov 2026",
    startDate: "15 Oct 2026",
    endDate: "30 Nov 2026",
    budget: "₹60,000",
    numericBudget: 60000,
    status: "Ongoing",
    statusColor: "bg-blue-50 text-[#0055F6] border-blue-100",
    progress: 40,
    description: "Master Service Agreement (MSA) and vendor contract redlining with dispute resolution and indemnity clause updates.",
  },
  {
    id: "PRJ-1030",
    title: "ROC Annual Filings & Governance Support",
    company: "Sri Lakshmi Enterprises",
    category: "Operations",
    deadline: "15 Dec 2026",
    startDate: "10 Nov 2026",
    endDate: "15 Dec 2026",
    budget: "₹35,000",
    numericBudget: 35000,
    status: "Ongoing",
    statusColor: "bg-blue-50 text-[#0055F6] border-blue-100",
    progress: 25,
    description: "Preparation of AOC-4, MGT-7, Board resolutions, and statutory director disclosures for the financial year.",
  },
  {
    id: "PRJ-1009",
    title: "GST Reconciliation & Appeal Filing",
    company: "Velan Traders",
    category: "Tax & Advisory",
    deadline: "10 Oct 2026",
    startDate: "01 Sep 2026",
    endDate: "10 Oct 2026",
    budget: "₹25,000",
    numericBudget: 25000,
    status: "Completed",
    statusColor: "bg-emerald-50 text-emerald-600 border-emerald-100",
    progress: 100,
    description: "Quarterly GST returns reconciliation, input tax credit dispute resolution, and departmental appeal filing.",
  },
];

// 2. Applications Data (Total: 6, Active: 5 [3 Pending + 2 Accepted], 1 Rejected)
export const MOCK_APPLICATIONS: MockApplication[] = [
  {
    id: "APP-101",
    title: "Annual Audit & Corporate Compliance",
    company: "ABC Industries Pvt. Ltd.",
    appliedDate: "02 Nov 2026",
    proposedRate: "₹1,50,000",
    numericRate: 150000,
    status: "Accepted",
    displayStatus: "Accepted",
    statusColor: "bg-emerald-50 text-emerald-600 border-emerald-100",
    step: 4,
    notes: "Agreement executed and escrow funded. Work ongoing.",
  },
  {
    id: "APP-102",
    title: "Commercial Contract Review & Advisory",
    company: "Growth Infra Ltd.",
    appliedDate: "04 Nov 2026",
    proposedRate: "₹60,000",
    numericRate: 60000,
    status: "Accepted",
    displayStatus: "Accepted",
    statusColor: "bg-emerald-50 text-emerald-600 border-emerald-100",
    step: 4,
    notes: "Client accepted proposal. Engagement active.",
  },
  {
    id: "APP-103",
    title: "Financial Statement Preparation",
    company: "GreenLeaf Exports",
    appliedDate: "06 Nov 2026",
    proposedRate: "₹60,000",
    numericRate: 60000,
    status: "Pending",
    displayStatus: "Shortlisted",
    statusColor: "bg-blue-50 text-[#0055F6] border-blue-100",
    step: 2,
    notes: "Client shortlisted your profile; interview scheduled for Thursday.",
  },
  {
    id: "APP-104",
    title: "ROC Annual Filings & Governance Support",
    company: "Sri Lakshmi Enterprises",
    appliedDate: "08 Nov 2026",
    proposedRate: "₹35,000",
    numericRate: 35000,
    status: "Pending",
    displayStatus: "Under Review",
    statusColor: "bg-amber-50 text-amber-600 border-amber-100",
    step: 3,
    notes: "Proposal under corporate legal committee evaluation.",
  },
  {
    id: "APP-105",
    title: "Internal Audit & Risk Assessment",
    company: "Kaveri Logistics",
    appliedDate: "09 Nov 2026",
    proposedRate: "₹1,20,000",
    numericRate: 120000,
    status: "Pending",
    displayStatus: "Applied",
    statusColor: "bg-amber-50 text-amber-600 border-amber-100",
    step: 1,
    notes: "Proposal submitted successfully and waiting for initial client screening.",
  },
  {
    id: "APP-106",
    title: "Cross-Border Commercial Dispute Advisory",
    company: "Zenith Global Corp",
    appliedDate: "12 Nov 2026",
    proposedRate: "₹95,000",
    numericRate: 95000,
    status: "Rejected",
    displayStatus: "Rejected",
    statusColor: "bg-red-50 text-red-600 border-red-100",
    step: 1,
    notes: "Client decided to handle the requirement through internal in-house counsel.",
  },
];

// 3. Billing Data (Reconciled: Total ₹1,25,000 = Received ₹1,00,000 + In Escrow ₹25,000)
export const MOCK_BILLING = {
  totalEarnings: "₹1,25,000",
  totalEarningsShort: "₹1.25 L",
  numericTotalEarnings: 125000,
  received: "₹1,00,000",
  numericReceived: 100000,
  pending: "₹25,000",
  numericPending: 25000,
  bankDetails: {
    bankName: "HDFC Bank",
    accountNumber: "•••• 4321",
    ifsc: "HDFC0001234",
    accountHolder: "Adv. Surya V",
  },
  transactions: [
    {
      id: "TXN-9021",
      project: "Annual Audit & Corporate Compliance",
      amount: "₹50,000",
      numericAmount: 50000,
      status: "Paid" as const,
      date: "02 Nov 2026",
      method: "Razorpay Escrow Transfer",
    },
    {
      id: "TXN-8842",
      project: "Commercial Contract Review & Advisory",
      amount: "₹50,000",
      numericAmount: 50000,
      status: "Paid" as const,
      date: "28 Oct 2026",
      method: "NEFT Bank Transfer",
    },
    {
      id: "TXN-9114",
      project: "ROC Annual Filings & Governance Support",
      amount: "₹25,000",
      numericAmount: 25000,
      status: "Pending" as const,
      date: "14 Nov 2026",
      method: "Milestone Release Awaiting Client Signoff",
    },
  ],
  payouts: [
    {
      id: "PAY-301",
      amount: "₹75,000",
      numericAmount: 75000,
      payoutDate: "03 Nov 2026",
      destination: "HDFC Bank •••• 4321",
      status: "Credited" as const,
    },
    {
      id: "PAY-289",
      amount: "₹25,000",
      numericAmount: 25000,
      payoutDate: "15 Oct 2026",
      destination: "HDFC Bank •••• 4321",
      status: "Credited" as const,
    },
  ],
};

// 4. Recent Activity for Dashboard
export const MOCK_RECENT_ACTIVITY: MockActivity[] = [
  {
    id: "act-1",
    title: "Submitted proposal for Kaveri Logistics (₹1,20,000)",
    timestamp: "2 hours ago",
    category: "proposal",
  },
  {
    id: "act-2",
    title: "Milestone 1 release of ₹50,000 credited to HDFC Bank",
    timestamp: "1 day ago",
    category: "payment",
  },
  {
    id: "act-3",
    title: "Statutory enrollment credentials verified by CounselCore team",
    timestamp: "2 days ago",
    category: "verification",
  },
  {
    id: "act-4",
    title: "Proposal accepted by Growth Infra Ltd. for Contract Advisory",
    timestamp: "3 days ago",
    category: "project",
  },
];

// 5. Dynamic Role Verification Documents (Adapts to Advocate vs CA vs CS)
export function getRoleVerificationDocs(role?: string): VerificationDocument[] {
  const normalized = (role || "").toLowerCase();

  if (normalized.includes("advocate") || normalized.includes("law") || normalized.includes("counsel")) {
    return [
      {
        id: "id_proof",
        title: "Identity Proof",
        subtitle: "Aadhaar Card / PAN Card / Passport",
        status: "Verified",
        file: "pan_card_surya.pdf",
      },
      {
        id: "prof_qual",
        title: "State Bar Council Enrollment",
        subtitle: "Bar Council Certificate of Enrollment",
        status: "Verified",
        file: "bar_council_enrollment_surya.pdf",
      },
      {
        id: "prof_reg",
        title: "Bar Council ID / Certificate of Practice",
        subtitle: "Bar Council of India / High Court Bar ID",
        status: "Under Review",
        file: "bar_council_id_card.pdf",
      },
      {
        id: "address_proof",
        title: "Chambers / Residential Address Proof",
        subtitle: "Utility Bill / Chamber Lease / Passport",
        status: "Not Uploaded",
        file: null,
      },
    ];
  }

  if (normalized.includes("chartered") || normalized.includes("ca") || normalized.includes("accountant")) {
    return [
      {
        id: "id_proof",
        title: "Identity Proof",
        subtitle: "Aadhaar Card / PAN Card / Passport",
        status: "Verified",
        file: "pan_card_surya.pdf",
      },
      {
        id: "prof_qual",
        title: "ICAI Membership Certificate",
        subtitle: "Associate / Fellow Membership Certificate",
        status: "Verified",
        file: "icai_membership_surya.pdf",
      },
      {
        id: "prof_reg",
        title: "ICAI Certificate of Practice (COP)",
        subtitle: "Full-Time Practice Certificate with UDIN",
        status: "Under Review",
        file: "icai_cop_document.pdf",
      },
      {
        id: "address_proof",
        title: "Office / Residential Address Proof",
        subtitle: "Firm Registration / Utility Bill / Aadhaar",
        status: "Not Uploaded",
        file: null,
      },
    ];
  }

  if (normalized.includes("secretary") || normalized.includes("cs")) {
    return [
      {
        id: "id_proof",
        title: "Identity Proof",
        subtitle: "Aadhaar Card / PAN Card / Passport",
        status: "Verified",
        file: "pan_card_surya.pdf",
      },
      {
        id: "prof_qual",
        title: "ICSI Membership Certificate",
        subtitle: "Institute of Company Secretaries Certificate",
        status: "Verified",
        file: "icsi_membership_surya.pdf",
      },
      {
        id: "prof_reg",
        title: "ICSI Certificate of Practice (COP)",
        subtitle: "Valid Practicing Company Secretary License",
        status: "Under Review",
        file: "icsi_cop_document.pdf",
      },
      {
        id: "address_proof",
        title: "Office / Residential Address Proof",
        subtitle: "Utility Bill / Rent Agreement / Aadhaar",
        status: "Not Uploaded",
        file: null,
      },
    ];
  }

  // Generic fallback
  return [
    {
      id: "id_proof",
      title: "Government Identity Proof",
      subtitle: "Aadhaar Card / PAN Card / Passport",
      status: "Verified",
      file: "pan_card_surya.pdf",
    },
    {
      id: "prof_qual",
      title: "Professional Qualification Degree",
      subtitle: "Degree Certificate from Accredited Institution",
      status: "Verified",
      file: "degree_certificate.pdf",
    },
    {
      id: "prof_reg",
      title: "Statutory License / Registration",
      subtitle: "Professional Board License / Membership",
      status: "Under Review",
      file: "statutory_license.pdf",
    },
    {
      id: "address_proof",
      title: "Address Proof",
      subtitle: "Utility Bill / Bank Statement / Passport",
      status: "Not Uploaded",
      file: null,
    },
  ];
}
