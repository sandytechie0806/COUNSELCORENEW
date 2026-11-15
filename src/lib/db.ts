import fs from "fs/promises";
import path from "path";
import os from "os";
import { DynamicProfileFormData } from "./types/profile";

export interface DatabaseSchema {
  version: string;
  updatedAt: string;
  profiles: Record<string, DynamicProfileFormData>; // keyed by email or 'current_user'
}

// Global in-memory database cache to guarantee persistence across requests within the node process / warm lambdas
const globalStore = globalThis as unknown as {
  __counselcore_db_cache?: DatabaseSchema;
};

if (!globalStore.__counselcore_db_cache) {
  globalStore.__counselcore_db_cache = {
    version: "1.0",
    updatedAt: new Date().toISOString(),
    profiles: {},
  };
}

const memoryDb: DatabaseSchema = globalStore.__counselcore_db_cache;

// Serverless detection (Vercel, AWS Lambda, Netlify, etc.)
// In serverless environments, process.cwd() is read-only (/var/task). /tmp is writable.
const isServerless = Boolean(
  process.env.VERCEL ||
  process.env.AWS_LAMBDA_FUNCTION_NAME ||
  process.env.LAMBDA_TASK_ROOT ||
  process.env.NETLIFY
);

const DATA_DIR = isServerless
  ? path.join(os.tmpdir(), "counselcore-data")
  : path.join(process.cwd(), "data");

const DB_FILE = path.join(DATA_DIR, "profiles.json");

async function ensureDb(): Promise<DatabaseSchema> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const content = await fs.readFile(DB_FILE, "utf-8");
    const parsed = JSON.parse(content);
    if (parsed && typeof parsed.profiles === "object") {
      memoryDb.profiles = { ...parsed.profiles, ...memoryDb.profiles };
      memoryDb.updatedAt = parsed.updatedAt || memoryDb.updatedAt;
    }
    return memoryDb;
  } catch {
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(DB_FILE, JSON.stringify(memoryDb, null, 2), "utf-8");
    } catch (fsWriteErr) {
      // Gracefully fall back to memoryDb if disk is completely unwritable
      console.warn("Notice: Storage running in in-memory mode:", fsWriteErr);
    }
    return memoryDb;
  }
}

async function persistDbSafely(): Promise<void> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DB_FILE, JSON.stringify(memoryDb, null, 2), "utf-8");
  } catch (fsErr) {
    console.warn("Notice: Profile saved to in-memory store (disk write deferred):", fsErr);
  }
}

/**
 * Saves or updates a profile in the persistent database
 */
export async function saveProfileToDb(
  profile: DynamicProfileFormData,
  userId: string = "current_user"
): Promise<DynamicProfileFormData> {
  await ensureDb();
  const now = new Date().toISOString();

  const record: DynamicProfileFormData = {
    ...profile,
    termsAccepted: false,
    privacyAccepted: false,
    termsAcceptedAt: undefined,
    termsVersion: undefined,
    updatedAt: now,
    createdAt: memoryDb.profiles[userId]?.createdAt || now,
  };

  memoryDb.profiles[userId] = record;
  // Also index by normalized email if present
  if (record.email) {
    memoryDb.profiles[record.email.toLowerCase()] = record;
  }
  memoryDb.updatedAt = now;

  await persistDbSafely();
  return record;
}

/**
 * Retrieves a profile by ID or email
 */
export async function getProfileFromDb(
  identifier: string = "current_user"
): Promise<DynamicProfileFormData | null> {
  await ensureDb();
  return memoryDb.profiles[identifier] || memoryDb.profiles[identifier.toLowerCase()] || null;
}

export const CURRENT_TERMS_VERSION = "2026.1";

/**
 * Saves terms and conditions acceptance details and timestamp to the database
 */
export async function saveTermsAcceptanceToDb(
  userId: string = "current_user",
  version: string = CURRENT_TERMS_VERSION
): Promise<{ accepted: boolean; acceptedAt: string; version: string }> {
  await ensureDb();
  const now = new Date().toISOString();

  if (!memoryDb.profiles[userId]) {
    memoryDb.profiles[userId] = {
      role: "",
      fullName: "",
      photoUrl: "",
      email: "",
      phone: "",
      location: "",
      bio: "",
      supportingDocuments: [],
    };
  }

  memoryDb.profiles[userId].termsAccepted = true;
  memoryDb.profiles[userId].termsAcceptedAt = now;
  memoryDb.profiles[userId].termsVersion = version;
  memoryDb.profiles[userId].privacyAccepted = true;
  memoryDb.profiles[userId].updatedAt = now;

  // Also sync to email index if present
  if (memoryDb.profiles[userId].email) {
    const emailKey = memoryDb.profiles[userId].email.toLowerCase();
    if (memoryDb.profiles[emailKey]) {
      memoryDb.profiles[emailKey].termsAccepted = true;
      memoryDb.profiles[emailKey].termsAcceptedAt = now;
      memoryDb.profiles[emailKey].termsVersion = version;
      memoryDb.profiles[emailKey].privacyAccepted = true;
    }
  }

  memoryDb.updatedAt = now;
  await persistDbSafely();

  return {
    accepted: true,
    acceptedAt: now,
    version,
  };
}

/**
 * Checks if user has accepted the specified terms version in database
 */
export async function getTermsStatusFromDb(
  userId: string = "current_user",
  requiredVersion: string = CURRENT_TERMS_VERSION
): Promise<{ accepted: boolean; acceptedAt?: string; version?: string }> {
  await ensureDb();
  const profile = memoryDb.profiles[userId];
  if (!profile) return { accepted: false };

  const isAccepted =
    Boolean(profile.termsAccepted) &&
    Boolean(profile.privacyAccepted) &&
    profile.termsVersion === requiredVersion;

  return {
    accepted: isAccepted,
    acceptedAt: profile.termsAcceptedAt,
    version: profile.termsVersion,
  };
}

/**
 * Retrieves the most recently saved profile
 */
export async function getLatestProfile(): Promise<DynamicProfileFormData | null> {
  await ensureDb();
  if (memoryDb.profiles["current_user"]) {
    return memoryDb.profiles["current_user"];
  }
  const allProfiles = Object.values(memoryDb.profiles);
  if (allProfiles.length === 0) return null;
  return allProfiles[allProfiles.length - 1];
}
