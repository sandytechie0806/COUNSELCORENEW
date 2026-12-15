import { DynamicProfileFormData } from "./types/profile";

/**
 * Strips heavy base64 data (like raw PDF bytes in supportingDocuments)
 * so it fits safely within browser localStorage quota limits (usually ~5MB).
 */
export function sanitizeProfileForStorage(data: DynamicProfileFormData): DynamicProfileFormData {
  const sanitized: DynamicProfileFormData = {
    ...data,
    // Only keep metadata for documents in local storage, omit heavy base64 dataUrl
    supportingDocuments: (data.supportingDocuments || []).map((doc) => ({
      name: doc.name,
      size: doc.size,
      type: doc.type,
      uploadedAt: doc.uploadedAt,
    })),
  };

  return sanitized;
}

function getActiveSessionEmail(): string | null {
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

function getScopedStorageKey(baseKey: string, email: string | null): string {
  return email ? `${baseKey}:${email}` : baseKey;
}

/**
 * Safely saves profile to localStorage without throwing QuotaExceededError.
 */
export function safeSaveProfileLocally(data: DynamicProfileFormData): boolean {
  if (typeof window === "undefined") return false;

  const email =
    typeof data.email === "string" && data.email.trim()
      ? data.email.trim().toLowerCase()
      : getActiveSessionEmail();
  const scopedKey = getScopedStorageKey("counselcore_user_profile", email);

  try {
    const sanitized = sanitizeProfileForStorage(data);
    const serialized = JSON.stringify(sanitized);
    if (email) {
      localStorage.setItem(scopedKey, serialized);
    }
    localStorage.setItem("counselcore_user_profile", serialized);
    return true;
  } catch (error: any) {
    console.warn("Storage quota warning, attempting aggressive minimization...", error);

    try {
      // Aggressive minimization: also strip photoUrl if it's a huge base64 string
      const sanitized = sanitizeProfileForStorage(data);
      if (sanitized.photoUrl && sanitized.photoUrl.startsWith("data:") && sanitized.photoUrl.length > 50000) {
        delete (sanitized as any).photoUrl;
      }

      const serialized = JSON.stringify(sanitized);
      if (email) {
        localStorage.setItem(scopedKey, serialized);
      }
      localStorage.setItem("counselcore_user_profile", serialized);
      return true;
    } catch (fallbackError) {
      console.error("Unable to save to localStorage due to quota limit:", fallbackError);
      return false;
    }
  }
}

/**
 * Checks if terms are accepted in localStorage
 */
export function isTermsAcceptedLocally(requiredVersion = "2026.1"): boolean {
  if (typeof window === "undefined") return false;
  try {
    const email = getActiveSessionEmail();
    if (!email) return false;
    const accepted = localStorage.getItem(getScopedStorageKey("counselcore_terms_accepted", email));
    const version = localStorage.getItem(getScopedStorageKey("counselcore_terms_version", email));
    return accepted === "true" && version === requiredVersion;
  } catch {
    return false;
  }
}

/**
 * Marks terms as accepted in localStorage
 */
export function markTermsAcceptedLocally(version = "2026.1"): void {
  if (typeof window === "undefined") return;
  try {
    const email = getActiveSessionEmail();
    const now = new Date().toISOString();
    if (email) {
      localStorage.setItem(getScopedStorageKey("counselcore_terms_accepted", email), "true");
      localStorage.setItem(getScopedStorageKey("counselcore_terms_version", email), version);
      localStorage.setItem(getScopedStorageKey("counselcore_terms_accepted_at", email), now);
    }
    localStorage.setItem("counselcore_terms_accepted", "true");
    localStorage.setItem("counselcore_terms_version", version);
    localStorage.setItem("counselcore_terms_accepted_at", now);
  } catch (e) {
    // ignore
  }
}

/**
 * Safely loads profile from localStorage
 */
export function safeLoadProfileLocally(): DynamicProfileFormData | null {
  if (typeof window === "undefined") return null;

  try {
    const email = getActiveSessionEmail();
    if (!email) return null;

    const scopedRaw = localStorage.getItem(getScopedStorageKey("counselcore_user_profile", email));
    if (scopedRaw) {
      return JSON.parse(scopedRaw);
    }

    // Only fall back to legacy unscoped key if it belongs to the active session user
    const raw = localStorage.getItem("counselcore_user_profile");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed?.email === "string" && parsed.email.trim().toLowerCase() === email) {
      localStorage.setItem(getScopedStorageKey("counselcore_user_profile", email), raw);
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}
