/**
 * CounselCore Single Source of Truth for Mock Data
 * All dates generated dynamically relative to today via daysFromNow()
 */

export function daysFromNow(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const day = String(d.getDate()).padStart(2, "0");
  const month = months[d.getMonth()];
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  corporateName?: string;
  companyVerified: boolean;
  experience: string;
  salaryRange: string;
  numericMinSalary: number;
  numericMaxSalary: number;
  location: string;
  workMode: "Onsite" | "Hybrid" | "Remote";
  employmentType: "Full-time" | "Part-time" | "Contract" | "Retainer";
  practiceArea: string;
  practiceAreaTags: string[];
  tags?: string[];
  description: string;
  responsibilities: string[];
  requirements: string[];
  aboutCompany: string;
  postedDaysAgo: number;
  postedDate: string;
  applyByDate: string;
}

export interface ProjectMilestone {
  id: string;
  title: string;
  amount: string;
  numericAmount: number;
  status: "Completed" | "In Progress" | "Pending";
  dueDate: string;
  deadline?: string;
}

export interface Project {
  id: string;
  title: string;
  company: string;
  corporateName?: string;
  location?: string;
  companyVerified: boolean;
  budget: string;
  numericBudget: number;
  duration: string;
  deliverables: string[];
  milestoneCount: number;
  milestonesCount?: number;
  proposalsReceived: number;
  proposalsCount?: number;
  applyByDate: string;
  applyBy?: string;
  category: string;
  practiceAreaTags: string[];
  tags?: string[];
  description: string;
  scopeOfWork: string;
  postedDaysAgo: number;
  postedDate: string;
}

export interface Application {
  id: string;
  type: "job" | "project";
  listingId: string;
  title: string;
  company: string;
  corporateName?: string;
  location?: string;
  practiceArea?: string;
  status: "Applied" | "Under Review" | "Shortlisted" | "Accepted" | "Rejected";
  appliedDate: string;
  proposedAmount?: string;
  numericProposedAmount?: number;
  expectedPay?: string;
  coverNote?: string;
  notes?: string;
  resumeName?: string;
}

export interface ActiveEngagement {
  id: string;
  projectId: string;
  title: string;
  company: string;
  corporateName?: string;
  category: string;
  startDate: string;
  endDate: string;
  deadline: string;
  budget: string;
  numericBudget: number;
  status: "Ongoing" | "Completed";
  statusColor: string;
  progress: number;
  milestones: ProjectMilestone[];
  description: string;
}

export interface Transaction {
  id: string;
  projectId: string;
  projectTitle: string;
  clientCompany: string;
  grossAmount: number;
  platformFee: number; // 3%
  netPayout: number; // gross - platformFee
  formattedGross: string;
  formattedPlatformFee: string;
  formattedNet: string;
  status: "Paid" | "In Escrow";
  date: string;
  method: string;
  escrowStatus: string;
  milestoneName: string;
  description?: string;
}

// 1. JOBS LISTINGS (15 comprehensive jobs across legal and financial practice areas)
export const MOCK_JOBS: Job[] = [
  {
    id: "JOB-101",
    title: "Senior Corporate Legal Counsel",
    company: "TechCorp Global India",
    companyVerified: true,
    experience: "5-8 Yrs",
    salaryRange: "₹18,00,000 - ₹26,00,000 / yr",
    numericMinSalary: 1800000,
    numericMaxSalary: 2600000,
    location: "Bengaluru, Karnataka",
    workMode: "Hybrid",
    employmentType: "Full-time",
    practiceArea: "Corporate Law",
    practiceAreaTags: ["Corporate Law", "M&A", "Cross-Border Deals", "Shareholders' Agreements"],
    description: "Lead enterprise contract negotiations, manage cross-border transactions, and advise the executive leadership team on regulatory and governance matters.",
    responsibilities: [
      "Draft, review, and negotiate high-value Master Service Agreements (MSAs) and vendor contracts",
      "Oversee domestic and cross-border M&A transactions and joint venture agreements",
      "Ensure compliance with Indian Companies Act, SEBI regulations, and RBI guidelines",
      "Manage external dispute resolution counsel and coordinate litigation strategies"
    ],
    requirements: [
      "LL.B / LL.M from a recognized Bar Council accredited university",
      "5+ years of relevant experience in a tier-1 law firm or multinational corporation",
      "Strong proficiency in tech contracts, IP licensing, and SaaS agreements",
      "Bar Council of India active enrollment"
    ],
    aboutCompany: "TechCorp Global is a NASDAQ-listed enterprise cloud software organization employing over 4,000 professionals across India.",
    postedDaysAgo: 1,
    postedDate: daysFromNow(-1),
    applyByDate: daysFromNow(20),
  },
  {
    id: "JOB-102",
    title: "Commercial Contracts & IP Attorney",
    company: "Nexora Innovations",
    companyVerified: true,
    experience: "3-5 Yrs",
    salaryRange: "₹12,00,000 - ₹17,00,000 / yr",
    numericMinSalary: 1200000,
    numericMaxSalary: 1700000,
    location: "Mumbai, Maharashtra",
    workMode: "Hybrid",
    employmentType: "Full-time",
    practiceArea: "Contracts",
    practiceAreaTags: ["Commercial Contracts", "IP Licensing", "Tech Law", "NDAs"],
    description: "Draft, redline, and manage commercial procurement, licensing, and partner contracts for rapidly growing digital product lines.",
    responsibilities: [
      "End-to-end redlining of commercial vendor agreements, SLAs, and software licenses",
      "Trademark filings, copyright portfolio defense, and IP licensing terms",
      "Collaborate with product and engineering teams on open-source software compliance",
      "Maintain centralized digital contract repository and clause playbook"
    ],
    requirements: [
      "Degree in Law with minimum 3 years hands-on commercial contracting experience",
      "In-depth grasp of Indian Contract Act, Information Technology Act, and Copyright Act",
      "Sharp analytical acumen and fast turnaround capability for business proposals"
    ],
    aboutCompany: "Nexora Innovations is a leading fintech infrastructure provider empowering payment rails for over 150 banks across Asia.",
    postedDaysAgo: 2,
    postedDate: daysFromNow(-2),
    applyByDate: daysFromNow(18),
  },
  {
    id: "JOB-103",
    title: "Chartered Accountant - Direct & Indirect Tax",
    company: "FinEdge Capital Advisory",
    companyVerified: true,
    experience: "4-7 Yrs",
    salaryRange: "₹14,00,000 - ₹20,00,000 / yr",
    numericMinSalary: 1400000,
    numericMaxSalary: 2000000,
    location: "Chennai, Tamil Nadu",
    workMode: "Onsite",
    employmentType: "Full-time",
    practiceArea: "GST & Tax",
    practiceAreaTags: ["GST", "Corporate Tax", "Transfer Pricing", "Tax Audits"],
    description: "Manage statutory tax compliance, advance tax computations, GST reconciliations, and representation before tax authorities.",
    responsibilities: [
      "Oversee monthly GST filings (GSTR-1, GSTR-3B, GSTR-9/9C) and ITC verification",
      "Formulate corporate income tax planning strategies and prepare tax audit reports",
      "Handle Transfer Pricing documentation and international withholding tax computations",
      "Draft responses to statutory show-cause notices and represent clients in appeals"
    ],
    requirements: [
      "Qualified Chartered Accountant (ICAI Member) with minimum 4 years post-qualification experience",
      "Expert command over GST law, Income Tax Act, and ERP accounting systems (SAP/Tally)",
      "Proven track record of resolving tax dispute assessments favorably"
    ],
    aboutCompany: "FinEdge Capital provides institutional tax consulting and wealth advisory to mid-market manufacturing and export houses.",
    postedDaysAgo: 3,
    postedDate: daysFromNow(-3),
    applyByDate: daysFromNow(15),
  },
  {
    id: "JOB-104",
    title: "Statutory Audit Manager",
    company: "Apex Assurance & Partners",
    companyVerified: true,
    experience: "6-9 Yrs",
    salaryRange: "₹16,00,000 - ₹24,00,000 / yr",
    numericMinSalary: 1600000,
    numericMaxSalary: 2400000,
    location: "Gurugram, Haryana",
    workMode: "Hybrid",
    employmentType: "Full-time",
    practiceArea: "Audit & Assurance",
    practiceAreaTags: ["Statutory Audit", "Ind AS", "Internal Financial Controls", "IFRS"],
    description: "Lead audit teams on statutory audits of listed and private corporate entities in accordance with Ind AS and ICAI auditing standards.",
    responsibilities: [
      "Plan and execute statutory audit engagements for diverse sector clients",
      "Review internal financial control (IFC) frameworks and operational risk matrices",
      "Draft independent auditor reports and present findings to audit committees",
      "Mentor audit seniors and trainees while ensuring compliance with NFRA guidelines"
    ],
    requirements: [
      "Chartered Accountant (FCA/ACA) with 6+ years in audit firms",
      "Thorough mastery of Ind AS, Revised Schedule III, and CARO 2020 reporting",
      "Prior experience managing audit teams on high-complexity engagements"
    ],
    aboutCompany: "Apex Assurance is a premier multi-city accounting firm with specialized audit, valuation, and M&A diligence wings.",
    postedDaysAgo: 2,
    postedDate: daysFromNow(-2),
    applyByDate: daysFromNow(22),
  },
  {
    id: "JOB-105",
    title: "Company Secretary & Governance Head",
    company: "Tata Green Energy Ventures",
    companyVerified: true,
    experience: "5-8 Yrs",
    salaryRange: "₹15,00,000 - ₹22,00,000 / yr",
    numericMinSalary: 1500000,
    numericMaxSalary: 2200000,
    location: "Pune, Maharashtra",
    workMode: "Onsite",
    employmentType: "Full-time",
    practiceArea: "ROC & Secretarial",
    practiceAreaTags: ["ROC Compliance", "Board Secretarial", "MCA21", "SEBI Regulations"],
    description: "Oversee complete statutory secretarial compliance, organize Board and committee meetings, and execute MCA filings.",
    responsibilities: [
      "Conduct Board, Audit Committee, and Annual General Meetings in compliance with SS-1/SS-2",
      "File annual ROC returns (MGT-7, AOC-4) and statutory event-based e-forms",
      "Ensure regulatory alignment with Companies Act 2013 and SEBI LODR norms",
      "Maintain statutory registers, minutes books, and corporate governance disclosures"
    ],
    requirements: [
      "Associate/Fellow Member of the Institute of Company Secretaries of India (ICSI)",
      "Degree in Law (LL.B) preferred in addition to CS qualification",
      "5+ years corporate secretarial experience in infrastructure or public corporations"
    ],
    aboutCompany: "Tata Green Energy Ventures develops utility-scale solar and wind projects across 8 Indian states.",
    postedDaysAgo: 4,
    postedDate: daysFromNow(-4),
    applyByDate: daysFromNow(12),
  },
  {
    id: "JOB-106",
    title: "Healthcare Regulatory & Compliance Advisor",
    company: "Kaveri Healthcare Labs",
    companyVerified: true,
    experience: "4-7 Yrs",
    salaryRange: "₹13,00,000 - ₹19,00,000 / yr",
    numericMinSalary: 1300000,
    numericMaxSalary: 1900000,
    location: "Hyderabad, Telangana",
    workMode: "Hybrid",
    employmentType: "Full-time",
    practiceArea: "Compliance",
    practiceAreaTags: ["CDSCO", "Clinical Compliance", "Healthcare Law", "Pharma Licensing"],
    description: "Ensure institutional compliance with CDSCO rules, clinical trial regulations, NABH accreditations, and medical licensing.",
    responsibilities: [
      "Track evolving clinical healthcare statutes, privacy mandates, and bio-medical waste rules",
      "Liaise with state drug control departments and municipal regulatory authorities",
      "Draft clinical service contracts, doctor retainers, and patient consent frameworks",
      "Conduct internal ethics and medical audit oversight"
    ],
    requirements: [
      "LL.B with specialized focus on medical, pharmaceutical, or public health law",
      "4+ years advising hospitals, diagnostics networks, or pharmaceutical manufacturers"
    ],
    aboutCompany: "Kaveri Healthcare Labs operates 45 diagnostic centres and specialized pathology research laboratories.",
    postedDaysAgo: 5,
    postedDate: daysFromNow(-5),
    applyByDate: daysFromNow(10),
  },
  {
    id: "JOB-107",
    title: "Intellectual Property & Trademark Counsel",
    company: "Biome Innovations Labs",
    companyVerified: true,
    experience: "3-6 Yrs",
    salaryRange: "₹11,00,000 - ₹16,00,000 / yr",
    numericMinSalary: 1100000,
    numericMaxSalary: 1600000,
    location: "Bengaluru, Karnataka",
    workMode: "Remote",
    employmentType: "Retainer",
    practiceArea: "Intellectual Property",
    practiceAreaTags: ["Trademarks", "Patents", "IP Enforcement", "Oppositions"],
    description: "Manage domestic and international trademark portfolios, draft patent responses, and handle trademark opposition proceedings.",
    responsibilities: [
      "Conduct comprehensive trademark availability searches and file new applications",
      "Draft rejoinders and represent brand interests before the Trademark Registry",
      "Issue cease-and-desist notices and lead anti-counterfeiting enforcement actions",
      "Draft IP assignment and co-existence agreements"
    ],
    requirements: [
      "Registered Trademark Agent or Advocate with IP litigation experience",
      "3+ years managing active brand portfolios for consumer or tech brands",
      "Familiarity with WIPO Madrid system filings"
    ],
    aboutCompany: "Biome Innovations develops sustainable agricultural inputs and biotechnology plant nutrition formulations.",
    postedDaysAgo: 1,
    postedDate: daysFromNow(-1),
    applyByDate: daysFromNow(25),
  },
  {
    id: "JOB-108",
    title: "Labour & Employment Law Legal Counsel",
    company: "Apex Industrial Corp",
    companyVerified: true,
    experience: "5-8 Yrs",
    salaryRange: "₹14,00,000 - ₹21,00,000 / yr",
    numericMinSalary: 1400000,
    numericMaxSalary: 2100000,
    location: "Chennai, Tamil Nadu",
    workMode: "Onsite",
    employmentType: "Full-time",
    practiceArea: "Labour Law",
    practiceAreaTags: ["Labour Codes", "POSH Compliance", "Industrial Disputes", "Factory Act"],
    description: "Advise leadership on manufacturing workforce relations, statutory factory compliance, POSH inquiries, and new Labour Codes.",
    responsibilities: [
      "Oversee compliance across 6 manufacturing units under Factories Act, PF, and ESI acts",
      "Lead Internal Committee (IC) proceedings under the POSH Act",
      "Draft standardized employment contracts, non-competes, and disciplinary show-cause notices",
      "Represent the organization before Labour Commissioners and Industrial Tribunals"
    ],
    requirements: [
      "LL.B degree with specialization in Labour and Industrial Relations Law",
      "5+ years hands-on experience in manufacturing or engineering sector",
      "Fluent communication in English and Tamil/Hindi"
    ],
    aboutCompany: "Apex Industrial is an automotive Tier-1 supplier employing 3,200 manufacturing team members.",
    postedDaysAgo: 6,
    postedDate: daysFromNow(-6),
    applyByDate: daysFromNow(8),
  },
  {
    id: "JOB-109",
    title: "Data Privacy & Digital Compliance Counsel",
    company: "CloudByte Solutions",
    companyVerified: true,
    experience: "3-6 Yrs",
    salaryRange: "₹13,00,000 - ₹18,00,000 / yr",
    numericMinSalary: 1300000,
    numericMaxSalary: 1800000,
    location: "Bengaluru, Karnataka",
    workMode: "Remote",
    employmentType: "Contract",
    practiceArea: "Compliance",
    practiceAreaTags: ["DPDP Act", "GDPR", "Data Protection", "Cybersecurity Law"],
    description: "Lead implementation of India's Digital Personal Data Protection (DPDP) Act compliance roadmap and international data privacy transfers.",
    responsibilities: [
      "Draft data privacy notices, consent managers, and data retention policies",
      "Review Data Protection Agreements (DPAs) with international SaaS sub-processors",
      "Conduct Data Protection Impact Assessments (DPIAs) on high-risk product features",
      "Formulate incident response procedures for personal data breach notifications"
    ],
    requirements: [
      "LL.B with specialized certification in Data Protection (CIPP/E or DSCI certified)",
      "3+ years advising technology or consumer SaaS companies on privacy laws"
    ],
    aboutCompany: "CloudByte builds cloud security and identity management software used by Fortune 500 enterprises.",
    postedDaysAgo: 3,
    postedDate: daysFromNow(-3),
    applyByDate: daysFromNow(16),
  },
  {
    id: "JOB-110",
    title: "Banking & Insolvency Legal Counsel",
    company: "Vertex Financial Services",
    companyVerified: true,
    experience: "4-7 Yrs",
    salaryRange: "₹15,00,000 - ₹22,00,000 / yr",
    numericMinSalary: 1500000,
    numericMaxSalary: 2200000,
    location: "Mumbai, Maharashtra",
    workMode: "Hybrid",
    employmentType: "Full-time",
    practiceArea: "Corporate Law",
    practiceAreaTags: ["Insolvency (IBC)", "Banking Law", "NCLT", "Debt Restructuring"],
    description: "Manage stressed asset recovery, insolvency proceedings under IBC before NCLT, and consortium loan documentation.",
    responsibilities: [
      "Draft petitions and applications under Sections 7, 9, and 10 of the IBC before NCLT",
      "Negotiate Resolution Plans and participate in Committee of Creditors (CoC) sessions",
      "Structure corporate debt restructuring agreements and pledge of shares documentation",
      "Liaise with resolution professionals and forensic audit teams"
    ],
    requirements: [
      "Law degree with 4+ years dedicated NCLT and IBC practice",
      "Deep understanding of RBI circulars on Prudential Framework for Stressed Assets"
    ],
    aboutCompany: "Vertex Financial Services is a registered NBFC managing an active credit book of over ₹2,400 Crores.",
    postedDaysAgo: 2,
    postedDate: daysFromNow(-2),
    applyByDate: daysFromNow(20),
  },
  {
    id: "JOB-111",
    title: "GST & Indirect Tax Retainer Consultant",
    company: "Velan Consumer Goods",
    companyVerified: true,
    experience: "5-10 Yrs",
    salaryRange: "₹75,000 - ₹1,20,000 / month",
    numericMinSalary: 900000,
    numericMaxSalary: 1440000,
    location: "Coimbatore, Tamil Nadu",
    workMode: "Hybrid",
    employmentType: "Retainer",
    practiceArea: "GST & Tax",
    practiceAreaTags: ["GST", "Indirect Tax", "Departmental Appeals", "FMCG Tax"],
    description: "Dedicated monthly retainer consultant providing GST advisory, supply-chain classification, and appeal representations.",
    responsibilities: [
      "Review monthly HSN classification and inverted duty structure reconciliations",
      "Draft replies to GST ASMT-10 notices and audit queries under Section 65",
      "Advise the supply-chain division on inter-state warehouse transfers and e-way bill compliance"
    ],
    requirements: [
      "Practicing CA or Advocate with extensive indirect tax advisory background",
      "Expert knowledge of retail/FMCG distribution tax models"
    ],
    aboutCompany: "Velan Consumer Goods is a leading household brand with distribution across South India.",
    postedDaysAgo: 4,
    postedDate: daysFromNow(-4),
    applyByDate: daysFromNow(14),
  },
  {
    id: "JOB-112",
    title: "Corporate M&A Due Diligence Counsel",
    company: "Zenith Capital Partners",
    companyVerified: true,
    experience: "4-7 Yrs",
    salaryRange: "₹16,00,000 - ₹25,00,000 / yr",
    numericMinSalary: 1600000,
    numericMaxSalary: 2500000,
    location: "New Delhi, Delhi",
    workMode: "Hybrid",
    employmentType: "Full-time",
    practiceArea: "Corporate Law",
    practiceAreaTags: ["M&A", "Due Diligence", "Private Equity", "Share Purchase Agreements"],
    description: "Conduct legal due diligence on target companies, structure investment agreements, and draft definitive transaction documents.",
    responsibilities: [
      "Draft comprehensive Legal Due Diligence (LDD) reports on target portfolio assets",
      "Negotiate Share Purchase Agreements (SPAs), SHAs, and Disclosure Schedules",
      "Evaluate regulatory conditions precedent (CPs) and closing deliverable checklists"
    ],
    requirements: [
      "LL.B/LL.M with minimum 4 years M&A practice in tier-1 legal firms or PE funds",
      "Meticulous contract redlining and commercial transaction execution capability"
    ],
    aboutCompany: "Zenith Capital Partners is a growth-stage private equity firm with $350M AUM in India.",
    postedDaysAgo: 1,
    postedDate: daysFromNow(-1),
    applyByDate: daysFromNow(24),
  },
  {
    id: "JOB-113",
    title: "Arbitration & Commercial Litigation Counsel",
    company: "Global Trade Bridge Ltd.",
    companyVerified: true,
    experience: "5-9 Yrs",
    salaryRange: "₹17,00,000 - ₹24,00,000 / yr",
    numericMinSalary: 1700000,
    numericMaxSalary: 2400000,
    location: "Mumbai, Maharashtra",
    workMode: "Onsite",
    employmentType: "Full-time",
    practiceArea: "Contracts",
    practiceAreaTags: ["Arbitration", "Commercial Disputes", "High Court Litigation", "Section 9/11"],
    description: "Manage domestic and international commercial arbitrations under SIAC and MCIA rules, and High Court commercial suits.",
    responsibilities: [
      "Draft statements of claim, rejoinders, and evidence affidavits in arbitration hearings",
      "Handle Section 9 interim relief and Section 11 arbitrator appointment petitions",
      "Coordinate with senior advocates and brief outside legal counsel"
    ],
    requirements: [
      "Advocate enrolled with Bar Council with 5+ years active dispute resolution practice",
      "Excellent courtroom drafting and oral advocacy skills"
    ],
    aboutCompany: "Global Trade Bridge manages logistics and supply-chain freight across 14 international trade corridors.",
    postedDaysAgo: 5,
    postedDate: daysFromNow(-5),
    applyByDate: daysFromNow(11),
  },
  {
    id: "JOB-114",
    title: "Company Secretarial Executive",
    company: "Sri Lakshmi Enterprises",
    companyVerified: true,
    experience: "2-4 Yrs",
    salaryRange: "₹7,00,000 - ₹11,00,000 / yr",
    numericMinSalary: 700000,
    numericMaxSalary: 1100000,
    location: "Chennai, Tamil Nadu",
    workMode: "Onsite",
    employmentType: "Full-time",
    practiceArea: "ROC & Secretarial",
    practiceAreaTags: ["Secretarial Audits", "MCA Filings", "Director Disclosures", "XBRL"],
    description: "Support the Company Secretary with routine MCA filings, statutory register updates, and board meeting minutes documentation.",
    responsibilities: [
      "Prepare notices, agendas, and minutes for Board and Committee meetings",
      "File e-forms on MCA21 portal including DIR-12, MGT-14, and AOC-4 (XBRL)",
      "Assist in secretarial audit documentation and CSR compliance tracking"
    ],
    requirements: [
      "Qualified Company Secretary (ICSI member) with 2-4 years corporate experience",
      "Thorough familiarity with MCA V3 portal navigation and e-filing protocols"
    ],
    aboutCompany: "Sri Lakshmi Enterprises is a diversified retail and distribution corporate conglomerate.",
    postedDaysAgo: 3,
    postedDate: daysFromNow(-3),
    applyByDate: daysFromNow(17),
  },
  {
    id: "JOB-115",
    title: "Fintech Regulatory Compliance Specialist",
    company: "PayNova Digital Solutions",
    companyVerified: true,
    experience: "3-6 Yrs",
    salaryRange: "₹14,00,000 - ₹20,00,000 / yr",
    numericMinSalary: 1400000,
    numericMaxSalary: 2000000,
    location: "Bengaluru, Karnataka",
    workMode: "Remote",
    employmentType: "Full-time",
    practiceArea: "Compliance",
    practiceAreaTags: ["RBI Guidelines", "Payment Aggregator", "AML/KYC", "Fintech Regulations"],
    description: "Ensure fintech payment aggregator license compliance, manage periodic RBI returns, and monitor AML/KYC risk frameworks.",
    responsibilities: [
      "Monitor compliance with RBI Master Directions on Payment Aggregators and PPIs",
      "Review AML transaction monitoring alerts and prepare SAR/STR reports",
      "Coordinate annual statutory cybersecurity audits and SOC2 compliance audits"
    ],
    requirements: [
      "Law degree or Chartered Accountant with fintech compliance background",
      "3+ years experience with a licensed payment gateway, NBFC, or digital lending app"
    ],
    aboutCompany: "PayNova processes ₹12,000 Crore in monthly GMV for leading online merchants across India.",
    postedDaysAgo: 2,
    postedDate: daysFromNow(-2),
    applyByDate: daysFromNow(21),
  },
];

// 2. PROJECT LISTINGS (10 fixed-scope engagements posted by corporates)
export const MOCK_PROJECTS: Project[] = [
  {
    id: "PRJ-101",
    title: "Annual Statutory Audit & Tax Filing FY 25-26",
    company: "ABC Industries Pvt. Ltd.",
    companyVerified: true,
    budget: "₹1,50,000",
    numericBudget: 150000,
    duration: "4 Weeks",
    deliverables: [
      "Statutory Audit Report under Section 134",
      "Tax Audit Report in Form 3CA/3CD",
      "Internal Financial Controls (IFC) Certification",
      "CARO 2020 Compliance Checklist"
    ],
    milestoneCount: 3,
    proposalsReceived: 8,
    applyByDate: daysFromNow(7),
    category: "Audit & Tax",
    practiceAreaTags: ["Statutory Audit", "Tax Audit", "CARO 2020", "Ind AS"],
    description: "Comprehensive statutory and tax audit for mid-market manufacturing enterprise with 3 factory locations in Tamil Nadu.",
    scopeOfWork: "Audit of balance sheet and P&L statements, evaluation of inventory valuation under Ind AS 2, verification of fixed asset registers, and submission of Form 3CD within statutory deadlines.",
    postedDaysAgo: 3,
    postedDate: daysFromNow(-3),
  },
  {
    id: "PRJ-102",
    title: "Commercial MSA & Vendor Agreement Redlining",
    company: "Growth Infra Ltd.",
    companyVerified: true,
    budget: "₹60,000",
    numericBudget: 60000,
    duration: "2 Weeks",
    deliverables: [
      "Master Services Agreement (MSA) Template",
      "Subcontractor Agreement Standard Playbook",
      "Redlined vendor contracts (5 High-Risk Vendors)",
      "Risk Mitigation & Indemnity Matrix"
    ],
    milestoneCount: 2,
    proposalsReceived: 12,
    applyByDate: daysFromNow(5),
    category: "Contracts",
    practiceAreaTags: ["Commercial Contracts", "Vendor MSAs", "Risk Management", "Construction Law"],
    description: "Review and modernize commercial vendor agreements and procurement templates for an expanding infrastructure and logistics player.",
    scopeOfWork: "Review current MSA terms, redline 5 active vendor disputes, draft standardized limitation of liability clauses, and establish liquidated damages guidelines.",
    postedDaysAgo: 2,
    postedDate: daysFromNow(-2),
  },
  {
    id: "PRJ-103",
    title: "ROC Annual Governance & Secretarial Filings",
    company: "Sri Lakshmi Enterprises",
    companyVerified: true,
    budget: "₹35,000",
    numericBudget: 35000,
    duration: "3 Weeks",
    deliverables: [
      "Form AOC-4 Financial Filings",
      "Form MGT-7 Annual Return",
      "Director KYC Filings (DIR-3 KYC)",
      "Board & AGM Minutes Certification"
    ],
    milestoneCount: 2,
    proposalsReceived: 6,
    applyByDate: daysFromNow(10),
    category: "ROC & Secretarial",
    practiceAreaTags: ["ROC Compliance", "MCA21", "MGT-7", "AOC-4"],
    description: "Complete financial year secretarial compliance, director disclosures under Section 164, and filing statutory returns on MCA V3.",
    scopeOfWork: "Prepare Board report disclosures, draft AGM documentation, and complete electronic filings for private limited holding company.",
    postedDaysAgo: 4,
    postedDate: daysFromNow(-4),
  },
  {
    id: "PRJ-104",
    title: "GST Reconciliation & ITC Appeal Filing",
    company: "Velan Traders",
    companyVerified: true,
    budget: "₹25,000",
    numericBudget: 25000,
    duration: "2 Weeks",
    deliverables: [
      "GSTR-2B vs GSTR-3B ITC Reconciliation",
      "Reply to DRC-01A Notice",
      "Appellate Representation Brief",
      "Reconciled Input Tax Credit Statement"
    ],
    milestoneCount: 2,
    proposalsReceived: 5,
    applyByDate: daysFromNow(4),
    category: "GST & Tax",
    practiceAreaTags: ["GST Appeals", "Input Tax Credit", "DRC-01", "Indirect Tax"],
    description: "Resolve mismatched input tax credit notice of ₹14.2 Lakhs and draft appeal reply before the Joint Commissioner of Commercial Taxes.",
    scopeOfWork: "Reconcile supplier GSTR-1 filings against purchase ledger for FY 23-24, identify eligible ITC, and file legal grounds of appeal.",
    postedDaysAgo: 5,
    postedDate: daysFromNow(-5),
  },
  {
    id: "PRJ-105",
    title: "Series A Term Sheet & SHA Negotiation",
    company: "NovaStack AI Pvt. Ltd.",
    companyVerified: true,
    budget: "₹1,20,000",
    numericBudget: 120000,
    duration: "3 Weeks",
    deliverables: [
      "Shareholders' Agreement (SHA) Markup",
      "Share Subscription Agreement (SSA)",
      "Cap Table & ESOP Pool Restructuring Model",
      "Founder Protection & Reserved Matters Advice"
    ],
    milestoneCount: 3,
    proposalsReceived: 14,
    applyByDate: daysFromNow(8),
    category: "Corporate Law",
    practiceAreaTags: ["Venture Capital", "Shareholders' Agreement", "Startup Law", "Term Sheets"],
    description: "Represent founders in negotiating $3.5M Series A institutional investment round from top tier VC fund.",
    scopeOfWork: "Review investor term sheet, negotiate liquidation preferences, anti-dilution, board rights, and ensure founder drag-along / tag-along protections.",
    postedDaysAgo: 1,
    postedDate: daysFromNow(-1),
  },
  {
    id: "PRJ-106",
    title: "POSH Policy Drafting & Internal Committee Audit",
    company: "Kaveri Logistics",
    companyVerified: true,
    budget: "₹45,000",
    numericBudget: 45000,
    duration: "2 Weeks",
    deliverables: [
      "Institutional POSH Policy Document",
      "Internal Committee (IC) Constitution Order",
      "Employee Orientation Deck & Compliance Notice",
      "Annual Local Complaints Committee Filing"
    ],
    milestoneCount: 2,
    proposalsReceived: 9,
    applyByDate: daysFromNow(6),
    category: "Labour Law",
    practiceAreaTags: ["POSH Act", "Employment Law", "HR Compliance", "Workplace Safety"],
    description: "Establish compliant POSH framework across corporate office and regional hub warehouses for 650 employees.",
    scopeOfWork: "Draft gender-neutral anti-harassment policy, appoint external member to IC, and conduct mandatory orientation training documentation.",
    postedDaysAgo: 3,
    postedDate: daysFromNow(-3),
  },
  {
    id: "PRJ-107",
    title: "Trademark Portfolio Clearance & Filing",
    company: "Zest Organics India",
    companyVerified: true,
    budget: "₹50,000",
    numericBudget: 50000,
    duration: "3 Weeks",
    deliverables: [
      "Search Clearance Reports (Classes 3, 5, 29, 31)",
      "4 Trademark Applications Filed on IP India",
      "User Affidavits & Evidence Documentation",
      "Portfolio Tracking Dashboard"
    ],
    milestoneCount: 2,
    proposalsReceived: 7,
    applyByDate: daysFromNow(12),
    category: "Intellectual Property",
    practiceAreaTags: ["Trademarks", "Brand Protection", "IP Search", "IP India"],
    description: "Clearance search and filing for flagship D2C organic food brand across 4 relevant Nice classes.",
    scopeOfWork: "Execute phonetic and conceptual trademark searches, draft user claims, and submit digital filings with complete evidence of prior use.",
    postedDaysAgo: 2,
    postedDate: daysFromNow(-2),
  },
  {
    id: "PRJ-108",
    title: "Digital Personal Data Protection (DPDP) Audit",
    company: "FinEdge Tech Systems",
    companyVerified: true,
    budget: "₹1,80,000",
    numericBudget: 180000,
    duration: "6 Weeks",
    deliverables: [
      "Data Mapping & Flow Analysis Report",
      "Customer & Employee Privacy Notices",
      "Data Fiduciary Gap Assessment Matrix",
      "Consent Architecture & Retention Protocol"
    ],
    milestoneCount: 3,
    proposalsReceived: 11,
    applyByDate: daysFromNow(14),
    category: "Compliance",
    practiceAreaTags: ["DPDP Act", "Data Privacy", "Cybersecurity", "Fintech Compliance"],
    description: "Comprehensive readiness audit for high-volume digital lending app under India's Digital Personal Data Protection Act.",
    scopeOfWork: "Map end-to-end user data touchpoints, evaluate third-party SDK data sharing, formulate bilingual consent forms, and establish grievance redressal timelines.",
    postedDaysAgo: 4,
    postedDate: daysFromNow(-4),
  },
  {
    id: "PRJ-109",
    title: "Cross-Border Commercial Dispute Advisory",
    company: "Zenith Global Corp",
    companyVerified: true,
    budget: "₹95,000",
    numericBudget: 95000,
    duration: "4 Weeks",
    deliverables: [
      "Legal Opinion on Choice of Law & Jurisdiction",
      "Notice of Dispute under UNCITRAL Rules",
      "Damage Quantification Assessment",
      "Pre-Arbitration Settlement Strategy"
    ],
    milestoneCount: 2,
    proposalsReceived: 6,
    applyByDate: daysFromNow(9),
    category: "Corporate Law",
    practiceAreaTags: ["Arbitration", "Cross-Border Contracts", "Commercial Dispute", "UNCITRAL"],
    description: "Advise Indian export manufacturer on a $280,000 supply dispute with a European distributor under a Singapore-seated arbitration clause.",
    scopeOfWork: "Analyze contractual breach conditions, evaluate force majeure defenses, and draft formal notice of dispute.",
    postedDaysAgo: 6,
    postedDate: daysFromNow(-6),
  },
  {
    id: "PRJ-110",
    title: "Section 8 Non-Profit Company Incorporation & 12A/80G",
    company: "Aadhar Foundation India",
    companyVerified: true,
    budget: "₹40,000",
    numericBudget: 40000,
    duration: "3 Weeks",
    deliverables: [
      "Section 8 License from Central ROC",
      "Certificate of Incorporation (SPICe+)",
      "MOA & AOA with Charitable Objects",
      "Provisional 12A & 80G Tax Exemption Filings"
    ],
    milestoneCount: 2,
    proposalsReceived: 8,
    applyByDate: daysFromNow(11),
    category: "ROC & Secretarial",
    practiceAreaTags: ["Section 8", "NGO Incorporation", "12A & 80G", "Charitable Trusts"],
    description: "End-to-end incorporation of non-profit education foundation under Section 8 of Companies Act and subsequent tax registrations.",
    scopeOfWork: "Prepare objects clause, obtain digital signatures, file SPICe+ Part A/B, and submit Income Tax Form 10A for 12A/80G approvals.",
    postedDaysAgo: 5,
    postedDate: daysFromNow(-5),
  },
];

// 3. ACTIVE ENGAGEMENTS (My Projects - with milestone progress)
export const MOCK_ACTIVE_ENGAGEMENTS: ActiveEngagement[] = [
  {
    id: "PRJ-101",
    projectId: "PRJ-101",
    title: "Annual Statutory Audit & Tax Filing FY 25-26",
    company: "ABC Industries Pvt. Ltd.",
    category: "Audit & Tax",
    startDate: daysFromNow(-14),
    endDate: daysFromNow(14),
    deadline: daysFromNow(14),
    budget: "₹1,50,000",
    numericBudget: 150000,
    status: "Ongoing",
    statusColor: "bg-blue-50 text-[#0055F6] border-blue-100",
    progress: 65,
    description: "Comprehensive statutory audit, internal control evaluation, and drafting tax audit reports under Section 44AB.",
    milestones: [
      {
        id: "M1",
        title: "Interim Balance Sheet Verification & Asset Register Review",
        amount: "₹50,000",
        numericAmount: 50000,
        status: "Completed",
        dueDate: daysFromNow(-7),
      },
      {
        id: "M2",
        title: "Draft Tax Audit Report (Form 3CD) & IFC Framework Review",
        amount: "₹50,000",
        numericAmount: 50000,
        status: "In Progress",
        dueDate: daysFromNow(7),
      },
      {
        id: "M3",
        title: "Final Audit Signoff, Board Presentation & ROC Filing Package",
        amount: "₹50,000",
        numericAmount: 50000,
        status: "Pending",
        dueDate: daysFromNow(14),
      },
    ],
  },
  {
    id: "PRJ-102",
    projectId: "PRJ-102",
    title: "Commercial MSA & Vendor Agreement Redlining",
    company: "Growth Infra Ltd.",
    category: "Contracts",
    startDate: daysFromNow(-10),
    endDate: daysFromNow(4),
    deadline: daysFromNow(4),
    budget: "₹60,000",
    numericBudget: 60000,
    status: "Ongoing",
    statusColor: "bg-blue-50 text-[#0055F6] border-blue-100",
    progress: 50,
    description: "Master Service Agreement (MSA) and vendor contract redlining with dispute resolution and indemnity clause updates.",
    milestones: [
      {
        id: "M1",
        title: "Standardized Vendor MSA Template & Playbook",
        amount: "₹30,000",
        numericAmount: 30000,
        status: "Completed",
        dueDate: daysFromNow(-2),
      },
      {
        id: "M2",
        title: "5 High-Risk Vendor Contracts Redlining & Executive Risk Summary",
        amount: "₹30,000",
        numericAmount: 30000,
        status: "In Progress",
        dueDate: daysFromNow(4),
      },
    ],
  },
  {
    id: "PRJ-103",
    projectId: "PRJ-103",
    title: "ROC Annual Governance & Secretarial Filings",
    company: "Sri Lakshmi Enterprises",
    category: "ROC & Secretarial",
    startDate: daysFromNow(-5),
    endDate: daysFromNow(16),
    deadline: daysFromNow(16),
    budget: "₹35,000",
    numericBudget: 35000,
    status: "Ongoing",
    statusColor: "bg-blue-50 text-[#0055F6] border-blue-100",
    progress: 25,
    description: "Preparation of AOC-4, MGT-7, Board resolutions, and statutory director disclosures for the financial year.",
    milestones: [
      {
        id: "M1",
        title: "Drafting Board Report Disclosures & Minutes Compilation",
        amount: "₹15,000",
        numericAmount: 15000,
        status: "In Progress",
        dueDate: daysFromNow(6),
      },
      {
        id: "M2",
        title: "E-Filing of AOC-4 and MGT-7 on MCA V3 Portal",
        amount: "₹20,000",
        numericAmount: 20000,
        status: "Pending",
        dueDate: daysFromNow(16),
      },
    ],
  },
  {
    id: "PRJ-104",
    projectId: "PRJ-104",
    title: "GST Reconciliation & ITC Appeal Filing",
    company: "Velan Traders",
    category: "GST & Tax",
    startDate: daysFromNow(-25),
    endDate: daysFromNow(-4),
    deadline: daysFromNow(-4),
    budget: "₹25,000",
    numericBudget: 25000,
    status: "Completed",
    statusColor: "bg-emerald-50 text-emerald-600 border-emerald-100",
    progress: 100,
    description: "Quarterly GST returns reconciliation, input tax credit dispute resolution, and departmental appeal filing.",
    milestones: [
      {
        id: "M1",
        title: "Purchase Ledger vs GSTR-2B Mismatch Reconciliation",
        amount: "₹12,500",
        numericAmount: 12500,
        status: "Completed",
        dueDate: daysFromNow(-15),
      },
      {
        id: "M2",
        title: "Legal Appeal Grounds & Representation before Tax Commissioner",
        amount: "₹12,500",
        numericAmount: 12500,
        status: "Completed",
        dueDate: daysFromNow(-4),
      },
    ],
  },
];

// 4. INITIAL APPLICATIONS (Jobs & Projects applied)
export const MOCK_APPLICATIONS: Application[] = [
  // Job Applications
  {
    id: "APP-J1",
    type: "job",
    listingId: "JOB-101",
    title: "Senior Corporate Legal Counsel",
    company: "TechCorp Global India",
    status: "Shortlisted",
    appliedDate: daysFromNow(-3),
    expectedPay: "₹22,00,000 / yr",
    coverNote: "Experienced high-court advocate specializing in cross-border software licensing and commercial M&A.",
    notes: "Invited for virtual technical interview with General Counsel on Thursday.",
  },
  {
    id: "APP-J2",
    type: "job",
    listingId: "JOB-102",
    title: "Commercial Contracts & IP Attorney",
    company: "Nexora Innovations",
    status: "Under Review",
    appliedDate: daysFromNow(-2),
    expectedPay: "₹15,00,000 / yr",
    coverNote: "Extensive background redlining enterprise SaaS agreements, NDAs, and managing digital trademarks.",
    notes: "Application viewed by Legal Operations hiring manager.",
  },
  {
    id: "APP-J3",
    type: "job",
    listingId: "JOB-103",
    title: "Chartered Accountant - Direct & Indirect Tax",
    company: "FinEdge Capital Advisory",
    status: "Applied",
    appliedDate: daysFromNow(-1),
    expectedPay: "₹17,00,000 / yr",
    coverNote: "FCA with 6 years experience in statutory tax planning, international transfer pricing, and GST appeals.",
    notes: "Application submitted and waiting for candidate shortlisting.",
  },
  {
    id: "APP-J4",
    type: "job",
    listingId: "JOB-108",
    title: "Labour & Employment Law Legal Counsel",
    company: "Apex Industrial Corp",
    status: "Rejected",
    appliedDate: daysFromNow(-12),
    expectedPay: "₹18,00,000 / yr",
    coverNote: "Advised manufacturing plants on Factory Act compliance, POSH inquiries, and union relations.",
    notes: "Position filled by internal promotion within the organization.",
  },

  // Project Applications
  {
    id: "APP-P1",
    type: "project",
    listingId: "PRJ-101",
    title: "Annual Statutory Audit & Tax Filing FY 25-26",
    company: "ABC Industries Pvt. Ltd.",
    status: "Accepted",
    appliedDate: daysFromNow(-16),
    proposedAmount: "₹1,50,000",
    numericProposedAmount: 150000,
    coverNote: "Full audit team ready with partner sign-off and 3-week execution guarantee.",
    notes: "Proposal accepted, escrow funded, engagement currently active under PRJ-101.",
  },
  {
    id: "APP-P2",
    type: "project",
    listingId: "PRJ-102",
    title: "Commercial MSA & Vendor Agreement Redlining",
    company: "Growth Infra Ltd.",
    status: "Accepted",
    appliedDate: daysFromNow(-12),
    proposedAmount: "₹60,000",
    numericProposedAmount: 60000,
    coverNote: "Comprehensive vendor agreement playbook with battle-tested indemnity clauses.",
    notes: "Proposal accepted. Milestone 1 completed.",
  },
  {
    id: "APP-P3",
    type: "project",
    listingId: "PRJ-105",
    title: "Series A Term Sheet & SHA Negotiation",
    company: "NovaStack AI Pvt. Ltd.",
    status: "Shortlisted",
    appliedDate: daysFromNow(-2),
    proposedAmount: "₹1,15,000",
    numericProposedAmount: 115000,
    coverNote: "Advised 14 startups through seed and Series A funding rounds. Specialized in founder rights protection.",
    notes: "Founders scheduled an introductory strategy session.",
  },
  {
    id: "APP-P4",
    type: "project",
    listingId: "PRJ-108",
    title: "Digital Personal Data Protection (DPDP) Audit",
    company: "FinEdge Tech Systems",
    status: "Under Review",
    appliedDate: daysFromNow(-4),
    proposedAmount: "₹1,75,000",
    numericProposedAmount: 175000,
    coverNote: "Certified data protection counsel with full DPDP gap evaluation methodology.",
    notes: "Proposal under evaluation by Chief Risk Officer.",
  },
];

// 5. TRANSACTIONS (Reconciled with 3% Platform Fee)
export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: "TXN-901",
    projectId: "PRJ-101",
    projectTitle: "Annual Statutory Audit & Tax Filing FY 25-26",
    clientCompany: "ABC Industries Pvt. Ltd.",
    grossAmount: 50000,
    platformFee: 1500, // 3%
    netPayout: 48500,
    formattedGross: "₹50,000",
    formattedPlatformFee: "₹1,500",
    formattedNet: "₹48,500",
    status: "Paid",
    date: daysFromNow(-7),
    method: "Razorpay Escrow Transfer",
    escrowStatus: "Milestone 1 Approved & Released",
    milestoneName: "Interim Balance Sheet Verification & Asset Register Review",
  },
  {
    id: "TXN-902",
    projectId: "PRJ-102",
    projectTitle: "Commercial MSA & Vendor Agreement Redlining",
    clientCompany: "Growth Infra Ltd.",
    grossAmount: 30000,
    platformFee: 900,
    netPayout: 29100,
    formattedGross: "₹30,000",
    formattedPlatformFee: "₹900",
    formattedNet: "₹29,100",
    status: "Paid",
    date: daysFromNow(-2),
    method: "NEFT Bank Transfer",
    escrowStatus: "Milestone 1 Approved & Released",
    milestoneName: "Standardized Vendor MSA Template & Playbook",
  },
  {
    id: "TXN-903",
    projectId: "PRJ-104",
    projectTitle: "GST Reconciliation & ITC Appeal Filing",
    clientCompany: "Velan Traders",
    grossAmount: 25000,
    platformFee: 750,
    netPayout: 24250,
    formattedGross: "₹25,000",
    formattedPlatformFee: "₹750",
    formattedNet: "₹24,250",
    status: "Paid",
    date: daysFromNow(-4),
    method: "Direct Escrow Release",
    escrowStatus: "Final Engagement Settlement",
    milestoneName: "Complete Project Deliverables (M1 + M2)",
  },
  {
    id: "TXN-904",
    projectId: "PRJ-101",
    projectTitle: "Annual Statutory Audit & Tax Filing FY 25-26",
    clientCompany: "ABC Industries Pvt. Ltd.",
    grossAmount: 50000,
    platformFee: 1500,
    netPayout: 48500,
    formattedGross: "₹50,000",
    formattedPlatformFee: "₹1,500",
    formattedNet: "₹48,500",
    status: "In Escrow",
    date: daysFromNow(7),
    method: "Milestone Escrow Hold",
    escrowStatus: "Client Funded, Pending Deliverable Signoff",
    milestoneName: "Draft Tax Audit Report (Form 3CD) & IFC Review",
  },
];

// 6. BANK DETAILS INITIAL VALUE
export interface BankDetails {
  bankName: string;
  accountNumber: string;
  rawAccountNumber: string;
  ifsc: string;
  accountHolder: string;
  accountType?: string;
}

export const DEFAULT_BANK_DETAILS: BankDetails = {
  bankName: "HDFC Bank",
  accountNumber: "•••• 4321",
  rawAccountNumber: "50100234564321",
  ifsc: "HDFC0001234",
  accountHolder: "", // Dynamically populated from logged-in profile
  accountType: "Current Account",
};
