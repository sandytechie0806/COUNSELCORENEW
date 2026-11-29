/**
 * CounselCore Mock Store
 * Resilient, SSR-safe localStorage-backed helper functions for frontend state.
 */

import {
  Job,
  Project,
  Application,
  ActiveEngagement,
  Transaction,
  BankDetails,
  MOCK_JOBS,
  MOCK_PROJECTS,
  MOCK_ACTIVE_ENGAGEMENTS,
  MOCK_APPLICATIONS,
  MOCK_TRANSACTIONS,
  DEFAULT_BANK_DETAILS,
} from "@/data/mock";

const STORAGE_KEYS = {
  SESSION: "counselcore_session",
  USERS: "counselcore_users",
  APPLICATIONS: "counselcore_applications",
  SAVED_JOBS: "counselcore_saved_jobs",
  SAVED_PROJECTS: "counselcore_saved_projects",
  ACTIVE_ENGAGEMENTS: "counselcore_active_engagements",
  TRANSACTIONS: "counselcore_transactions",
  BANK_DETAILS: "counselcore_bank_details",
  CORPORATE_WAITLIST: "counselcore_corporate_waitlist",
  PROFILE: "counselcore_user_profile",
  TERMS: "counselcore_terms_accepted_version",
};

export interface MockUser {
  id: string;
  fullName: string;
  email: string;
  password?: string;
  role: string;
  mobileNumber?: string;
  companyName?: string;
  createdAt: string;
}

export interface MockSession {
  user: MockUser;
  token: string;
  loginTime: string;
}

function safeGetItem<T>(key: string, defaultValue: T): T {
  if (typeof window === "undefined") return defaultValue;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return defaultValue;
    return JSON.parse(raw) as T;
  } catch (e) {
    return defaultValue;
  }
}

function safeSetItem<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event("counselcore_store_updated"));
    window.dispatchEvent(new Event("storage"));
  } catch (e) {
    console.warn("Storage quota or access error:", e);
  }
}

// ======================== SESSION & AUTH ========================

export function getSession(): MockSession | null {
  return safeGetItem<MockSession | null>(STORAGE_KEYS.SESSION, null);
}

export function setSession(session: MockSession): void {
  safeSetItem(STORAGE_KEYS.SESSION, session);
}

export function clearSession(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    window.dispatchEvent(new Event("counselcore_store_updated"));
    window.dispatchEvent(new Event("storage"));
  }
}

export function isAuthenticated(): boolean {
  return !!getSession();
}

export function getUsers(): MockUser[] {
  return safeGetItem<MockUser[]>(STORAGE_KEYS.USERS, []);
}

export function registerUser(user: Omit<MockUser, "id" | "createdAt">): MockUser {
  const users = getUsers();
  const existing = users.find((u) => u.email.toLowerCase() === user.email.toLowerCase());
  if (existing) {
    return existing;
  }
  const newUser: MockUser = {
    ...user,
    id: `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  safeSetItem(STORAGE_KEYS.USERS, users);
  return newUser;
}

export function findUserByEmail(email: string): MockUser | null {
  const users = getUsers();
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
}

// ======================== JOBS & SAVED JOBS ========================

export function getJobs(): Job[] {
  return MOCK_JOBS;
}

export function getJobById(id: string): Job | undefined {
  return MOCK_JOBS.find((j) => j.id === id);
}

export function getSavedJobIds(): string[] {
  return safeGetItem<string[]>(STORAGE_KEYS.SAVED_JOBS, []);
}

export function isJobSaved(id: string): boolean {
  return getSavedJobIds().includes(id);
}

export function toggleSaveJob(id: string): boolean {
  const saved = getSavedJobIds();
  let updated: string[];
  let isNowSaved = false;
  if (saved.includes(id)) {
    updated = saved.filter((item) => item !== id);
  } else {
    updated = [...saved, id];
    isNowSaved = true;
  }
  safeSetItem(STORAGE_KEYS.SAVED_JOBS, updated);
  return isNowSaved;
}

// ======================== PROJECTS & SAVED PROJECTS ========================

export function getProjects(): Project[] {
  return MOCK_PROJECTS;
}

export function getProjectById(id: string): Project | undefined {
  return MOCK_PROJECTS.find((p) => p.id === id);
}

export function getSavedProjectIds(): string[] {
  return safeGetItem<string[]>(STORAGE_KEYS.SAVED_PROJECTS, []);
}

export function isProjectSaved(id: string): boolean {
  return getSavedProjectIds().includes(id);
}

export function toggleSaveProject(id: string): boolean {
  const saved = getSavedProjectIds();
  let updated: string[];
  let isNowSaved = false;
  if (saved.includes(id)) {
    updated = saved.filter((item) => item !== id);
  } else {
    updated = [...saved, id];
    isNowSaved = true;
  }
  safeSetItem(STORAGE_KEYS.SAVED_PROJECTS, updated);
  return isNowSaved;
}

// ======================== APPLICATIONS ========================

export function getApplications(): Application[] {
  return safeGetItem<Application[]>(STORAGE_KEYS.APPLICATIONS, MOCK_APPLICATIONS);
}

export function addApplication(app: Omit<Application, "id">): Application {
  const apps = getApplications();
  const newApp: Application = {
    ...app,
    id: `APP-${Date.now().toString().slice(-4)}`,
  };
  const updated = [newApp, ...apps];
  safeSetItem(STORAGE_KEYS.APPLICATIONS, updated);
  return newApp;
}

export function getApplicationById(id: string): Application | undefined {
  return getApplications().find((a) => a.id === id);
}

export function hasAppliedTo(listingId: string): boolean {
  return getApplications().some((a) => a.listingId === listingId);
}

export function removeApplication(id: string): void {
  const apps = getApplications().filter((a) => a.id !== id);
  safeSetItem(STORAGE_KEYS.APPLICATIONS, apps);
}

// ======================== ACTIVE ENGAGEMENTS ========================

export function getActiveEngagements(): ActiveEngagement[] {
  return safeGetItem<ActiveEngagement[]>(STORAGE_KEYS.ACTIVE_ENGAGEMENTS, MOCK_ACTIVE_ENGAGEMENTS);
}

// ======================== TRANSACTIONS & SETTLEMENT ========================

export function getTransactions(): Transaction[] {
  return safeGetItem<Transaction[]>(STORAGE_KEYS.TRANSACTIONS, MOCK_TRANSACTIONS);
}

export function addTransaction(txn: Transaction): void {
  const current = getTransactions();
  safeSetItem(STORAGE_KEYS.TRANSACTIONS, [txn, ...current]);
}

export function getBillingSummary() {
  const txns = getTransactions();
  const regularClientPaidTxns = txns.filter((t) => t.status === "Paid" && t.projectId !== "PAYOUT");
  const withdrawals = txns.filter((t) => t.projectId === "PAYOUT");

  const totalEarnedNet = regularClientPaidTxns.reduce((acc, t) => acc + t.netPayout, 0);
  const totalWithdrawn = withdrawals.reduce((acc, t) => acc + t.netPayout, 0);
  const inEscrowNet = txns.filter((t) => t.status === "In Escrow").reduce((acc, t) => acc + t.netPayout, 0);
  const pendingClearanceNet = Math.round(inEscrowNet * 0.25);
  const availableForPayoutNet = Math.max(0, totalEarnedNet - totalWithdrawn);

  const totalGross = regularClientPaidTxns.reduce((acc, t) => acc + t.grossAmount, 0);
  const totalFees = regularClientPaidTxns.reduce((acc, t) => acc + t.platformFee, 0);

  return {
    totalEarnedNet,
    inEscrowNet,
    pendingClearanceNet,
    availableForPayoutNet,
    totalGross,
    totalFees,
    formattedTotalEarnedNet: `₹${totalEarnedNet.toLocaleString("en-IN")}`,
    formattedInEscrowNet: `₹${inEscrowNet.toLocaleString("en-IN")}`,
    formattedPendingClearanceNet: `₹${pendingClearanceNet.toLocaleString("en-IN")}`,
    formattedAvailableForPayoutNet: `₹${availableForPayoutNet.toLocaleString("en-IN")}`,
  };
}

export function requestPayout(amount: number): boolean {
  const summary = getBillingSummary();
  if (amount <= 0 || amount > summary.availableForPayoutNet) return false;
  const bank = getBankDetails();
  const newTxn: Transaction = {
    id: `TXN-WD-${Date.now().toString().slice(-4)}`,
    projectId: "PAYOUT",
    projectTitle: "Withdrawal to Bank Account",
    clientCompany: `${bank.bankName} (${bank.accountNumber})`,
    grossAmount: amount,
    platformFee: 0,
    netPayout: amount,
    formattedGross: `₹${amount.toLocaleString("en-IN")}`,
    formattedPlatformFee: "₹0",
    formattedNet: `₹${amount.toLocaleString("en-IN")}`,
    status: "Paid",
    date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
    method: "Bank Wire Transfer (NEFT/RTGS)",
    escrowStatus: "Settled",
    milestoneName: "Direct Professional Payout Withdrawal",
  };
  addTransaction(newTxn);
  return true;
}

// ======================== BANK DETAILS ========================

export function getBankDetails(): BankDetails {
  const profile = safeGetItem<Record<string, unknown> | null>(STORAGE_KEYS.PROFILE, null);
  const storedBank = safeGetItem<BankDetails>(STORAGE_KEYS.BANK_DETAILS, DEFAULT_BANK_DETAILS);
  const profileName = typeof profile?.fullName === "string" ? profile.fullName : "";
  return {
    ...storedBank,
    accountHolder: profileName || storedBank.accountHolder || "Account Holder",
  };
}

export function saveBankDetails(details: BankDetails): void {
  safeSetItem(STORAGE_KEYS.BANK_DETAILS, details);
}

// ======================== USER PROFILE & TERMS ========================

export function getUserProfile(): Record<string, unknown> | null {
  return safeGetItem<Record<string, unknown> | null>(STORAGE_KEYS.PROFILE, null);
}

export function saveUserProfile(profile: Record<string, unknown>): void {
  safeSetItem(STORAGE_KEYS.PROFILE, profile);
}

export function isProfileComplete(): boolean {
  const profile = getUserProfile();
  if (!profile) return false;
  return Boolean(profile.fullName && profile.email && profile.role);
}

export function isTermsAccepted(): boolean {
  if (typeof window === "undefined") return false;
  const version = localStorage.getItem(STORAGE_KEYS.TERMS) || localStorage.getItem("counselcore_terms_accepted");
  return Boolean(version);
}

export function markTermsAccepted(version = "2026.1"): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.TERMS, version);
  localStorage.setItem("counselcore_terms_accepted", "true");
  window.dispatchEvent(new Event("counselcore_store_updated"));
}

// ======================== CORPORATE WAITLIST ========================

export function getCorporateWaitlist(): string[] {
  return safeGetItem<string[]>(STORAGE_KEYS.CORPORATE_WAITLIST, []);
}

export function addToCorporateWaitlist(email: string): boolean {
  const list = getCorporateWaitlist();
  if (list.includes(email.toLowerCase())) {
    return false;
  }
  safeSetItem(STORAGE_KEYS.CORPORATE_WAITLIST, [...list, email.toLowerCase()]);
  return true;
}
