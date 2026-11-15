import fs from "fs/promises";
import path from "path";
import { DynamicProfileFormData } from "./types/profile";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "profiles.json");

interface DatabaseSchema {
  version: string;
  updatedAt: string;
  profiles: Record<string, DynamicProfileFormData>; // keyed by email or 'current_user'
}

async function ensureDb(): Promise<DatabaseSchema> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const content = await fs.readFile(DB_FILE, "utf-8");
    return JSON.parse(content);
  } catch {
    const initial: DatabaseSchema = {
      version: "1.0",
      updatedAt: new Date().toISOString(),
      profiles: {},
    };
    await fs.writeFile(DB_FILE, JSON.stringify(initial, null, 2), "utf-8");
    return initial;
  }
}

/**
 * Saves or updates a profile in the persistent database
 */
export async function saveProfileToDb(
  profile: DynamicProfileFormData,
  userId: string = "current_user"
): Promise<DynamicProfileFormData> {
  const db = await ensureDb();
  const now = new Date().toISOString();

  const record: DynamicProfileFormData = {
    ...profile,
    termsAccepted: false,
    privacyAccepted: false,
    termsAcceptedAt: undefined,
    termsVersion: undefined,
    updatedAt: now,
    createdAt: db.profiles[userId]?.createdAt || now,
  };

  db.profiles[userId] = record;
  // Also index by normalized email if present
  if (record.email) {
    db.profiles[record.email.toLowerCase()] = record;
  }
  db.updatedAt = now;

  await fs.writeFile(DB_FILE, JSON.stringify(db, null, 2), "utf-8");
  return record;
}

/**
 * Retrieves a profile by ID or email
 */
export async function getProfileFromDb(
  identifier: string = "current_user"
): Promise<DynamicProfileFormData | null> {
  const db = await ensureDb();
  return db.profiles[identifier] || db.profiles[identifier.toLowerCase()] || null;
}

export const CURRENT_TERMS_VERSION = "2026.1";

/**
 * Saves terms and conditions acceptance details and timestamp to the database
 */
export async function saveTermsAcceptanceToDb(
  userId: string = "current_user",
  version: string = CURRENT_TERMS_VERSION
): Promise<{ accepted: boolean; acceptedAt: string; version: string }> {
  const db = await ensureDb();
  const now = new Date().toISOString();

  if (!db.profiles[userId]) {
    db.profiles[userId] = {
      role: "Advocate",
      fullName: "",
      photoUrl: "",
      email: "",
      phone: "",
      location: "",
      bio: "",
      supportingDocuments: [],
    };
  }

  db.profiles[userId].termsAccepted = true;
  db.profiles[userId].termsAcceptedAt = now;
  db.profiles[userId].termsVersion = version;
  db.profiles[userId].privacyAccepted = true;
  db.profiles[userId].updatedAt = now;

  // Also sync to email index if present
  if (db.profiles[userId].email) {
    const emailKey = db.profiles[userId].email.toLowerCase();
    if (db.profiles[emailKey]) {
      db.profiles[emailKey].termsAccepted = true;
      db.profiles[emailKey].termsAcceptedAt = now;
      db.profiles[emailKey].termsVersion = version;
      db.profiles[emailKey].privacyAccepted = true;
    }
  }

  db.updatedAt = now;
  await fs.writeFile(DB_FILE, JSON.stringify(db, null, 2), "utf-8");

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
  const db = await ensureDb();
  const profile = db.profiles[userId];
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
  const db = await ensureDb();
  if (db.profiles["current_user"]) {
    return db.profiles["current_user"];
  }
  const allProfiles = Object.values(db.profiles);
  if (allProfiles.length === 0) return null;
  return allProfiles[allProfiles.length - 1];
}
