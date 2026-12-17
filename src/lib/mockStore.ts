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

function getActiveSessionEmail(): string | null {
  const session = getSession();
  const email = session?.user?.email;
  return typeof email === "string" && email.trim() ? email.trim().toLowerCase() : null;
}

function getScopedKey(baseKey: string, email: string | null): string {
  return email ? `${baseKey}:${email}` : baseKey;
}

export function getSession(): MockSession | null {
  return safeGetItem<MockSession | null>(STORAGE_KEYS.SESSION, null);
}

export function setSession(session: MockSession): void {
  if (typeof window !== "undefined") {
    const nextEmail = session?.user?.email?.trim().toLowerCase();
    // Clear legacy unscoped active cache if it belongs to a different user
    try {
      const rawProfile = localStorage.getItem(STORAGE_KEYS.PROFILE);
      if (rawProfile) {
        const parsed = JSON.parse(rawProfile);
        if (!parsed?.email || parsed.email.toLowerCase() !== nextEmail) {
          localStorage.removeItem(STORAGE_KEYS.PROFILE);
        }
      }
    } catch {
      localStorage.removeItem(STORAGE_KEYS.PROFILE);
    }
  }
  safeSetItem(STORAGE_KEYS.SESSION, session);
}

export function clearSession(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    localStorage.removeItem(STORAGE_KEYS.PROFILE);
    localStorage.removeItem(STORAGE_KEYS.TERMS);
    localStorage.removeItem("counselcore_terms_accepted");
    localStorage.removeItem("counselcore_terms_version");
    localStorage.removeItem("counselcore_terms_accepted_at");
    localStorage.removeItem("counselcore_corporate_profile_v1");
    localStorage.removeItem("counselcore_corporate_terms_v1");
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
  const email = getActiveSessionEmail();
  if (!email) return [];
  return safeGetItem<string[]>(getScopedKey(STORAGE_KEYS.SAVED_JOBS, email), []);
}

export function isJobSaved(id: string): boolean {
  return getSavedJobIds().includes(id);
}

export function toggleSaveJob(id: string): boolean {
  const email = getActiveSessionEmail();
  if (!email) return false;
  const saved = getSavedJobIds();
  let updated: string[];
  let isNowSaved = false;
  if (saved.includes(id)) {
    updated = saved.filter((item) => item !== id);
  } else {
    updated = [...saved, id];
    isNowSaved = true;
  }
  safeSetItem(getScopedKey(STORAGE_KEYS.SAVED_JOBS, email), updated);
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
  const email = getActiveSessionEmail();
  if (!email) return [];
  return safeGetItem<string[]>(getScopedKey(STORAGE_KEYS.SAVED_PROJECTS, email), []);
}

export function isProjectSaved(id: string): boolean {
  return getSavedProjectIds().includes(id);
}

export function toggleSaveProject(id: string): boolean {
  const email = getActiveSessionEmail();
  if (!email) return false;
  const saved = getSavedProjectIds();
  let updated: string[];
  let isNowSaved = false;
  if (saved.includes(id)) {
    updated = saved.filter((item) => item !== id);
  } else {
    updated = [...saved, id];
    isNowSaved = true;
  }
  safeSetItem(getScopedKey(STORAGE_KEYS.SAVED_PROJECTS, email), updated);
  return isNowSaved;
}

// ======================== APPLICATIONS ========================

export function getApplications(): Application[] {
  const email = getActiveSessionEmail();
  if (!email) return MOCK_APPLICATIONS;
  return safeGetItem<Application[]>(getScopedKey(STORAGE_KEYS.APPLICATIONS, email), MOCK_APPLICATIONS);
}

export function addApplication(app: Omit<Application, "id">): Application {
  const email = getActiveSessionEmail();
  const apps = getApplications();
  const newApp: Application = {
    ...app,
    id: `APP-${Date.now().toString().slice(-4)}`,
  };
  const updated = [newApp, ...apps];
  if (email) {
    safeSetItem(getScopedKey(STORAGE_KEYS.APPLICATIONS, email), updated);
  }
  return newApp;
}

export function getApplicationById(id: string): Application | undefined {
  return getApplications().find((a) => a.id === id);
}

export function hasAppliedTo(listingId: string): boolean {
  return getApplications().some((a) => a.listingId === listingId);
}

export function removeApplication(id: string): void {
  const email = getActiveSessionEmail();
  if (!email) return;
  const apps = getApplications().filter((a) => a.id !== id);
  safeSetItem(getScopedKey(STORAGE_KEYS.APPLICATIONS, email), apps);
}

// ======================== ACTIVE ENGAGEMENTS ========================

export function getActiveEngagements(): ActiveEngagement[] {
  const email = getActiveSessionEmail();
  if (!email) return MOCK_ACTIVE_ENGAGEMENTS;
  return safeGetItem<ActiveEngagement[]>(
    getScopedKey(STORAGE_KEYS.ACTIVE_ENGAGEMENTS, email),
    MOCK_ACTIVE_ENGAGEMENTS
  );
}

// ======================== TRANSACTIONS & SETTLEMENT ========================

export function getTransactions(): Transaction[] {
  const email = getActiveSessionEmail();
  if (!email) return MOCK_TRANSACTIONS;
  return safeGetItem<Transaction[]>(getScopedKey(STORAGE_KEYS.TRANSACTIONS, email), MOCK_TRANSACTIONS);
}

export function addTransaction(txn: Transaction): void {
  const email = getActiveSessionEmail();
  if (!email) return;
  const current = getTransactions();
  safeSetItem(getScopedKey(STORAGE_KEYS.TRANSACTIONS, email), [txn, ...current]);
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
  const email = getActiveSessionEmail();
  const profile = getUserProfile();
  const storedBank = email
    ? safeGetItem<BankDetails>(getScopedKey(STORAGE_KEYS.BANK_DETAILS, email), DEFAULT_BANK_DETAILS)
    : DEFAULT_BANK_DETAILS;
  const profileName = typeof profile?.fullName === "string" ? profile.fullName : "";
  return {
    ...storedBank,
    accountHolder: profileName || storedBank.accountHolder || "Account Holder",
  };
}

export function saveBankDetails(details: BankDetails): void {
  const email = getActiveSessionEmail();
  if (!email) return;
  safeSetItem(getScopedKey(STORAGE_KEYS.BANK_DETAILS, email), details);
}

// ======================== USER PROFILE & TERMS ========================

export function getUserProfile(): Record<string, unknown> | null {
  const email = getActiveSessionEmail();
  if (!email) return null;

  const scoped = safeGetItem<Record<string, unknown> | null>(
    getScopedKey(STORAGE_KEYS.PROFILE, email),
    null
  );
  if (scoped) return scoped;

  // Backwards-compatible fallback: only use unscoped profile if it belongs to this exact user
  const legacy = safeGetItem<Record<string, unknown> | null>(STORAGE_KEYS.PROFILE, null);
  if (
    legacy &&
    typeof legacy.email === "string" &&
    legacy.email.trim().toLowerCase() === email
  ) {
    safeSetItem(getScopedKey(STORAGE_KEYS.PROFILE, email), legacy);
    return legacy;
  }

  return null;
}

export function saveUserProfile(profile: Record<string, unknown>): void {
  const profileEmail =
    typeof profile.email === "string" && profile.email.trim()
      ? profile.email.trim().toLowerCase()
      : getActiveSessionEmail();

  if (profileEmail) {
    safeSetItem(getScopedKey(STORAGE_KEYS.PROFILE, profileEmail), profile);
  }
  safeSetItem(STORAGE_KEYS.PROFILE, profile);
}

export function isProfileComplete(): boolean {
  const profile = getUserProfile();
  if (!profile) return false;
  return Boolean(profile.fullName && profile.email && profile.role);
}

export function isTermsAccepted(): boolean {
  if (typeof window === "undefined") return false;
  const email = getActiveSessionEmail();
  if (!email) return false;
  const version =
    localStorage.getItem(getScopedKey(STORAGE_KEYS.TERMS, email)) ||
    localStorage.getItem(getScopedKey("counselcore_terms_accepted", email));
  return Boolean(version);
}

export function markTermsAccepted(version = "2026.1"): void {
  if (typeof window === "undefined") return;
  const email = getActiveSessionEmail();
  if (email) {
    localStorage.setItem(getScopedKey(STORAGE_KEYS.TERMS, email), version);
    localStorage.setItem(getScopedKey("counselcore_terms_accepted", email), "true");
  }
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
