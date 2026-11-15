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

/**
 * Safely saves profile to localStorage without throwing QuotaExceededError.
 */
export function safeSaveProfileLocally(data: DynamicProfileFormData): boolean {
  if (typeof window === "undefined") return false;

  try {
    const sanitized = sanitizeProfileForStorage(data);
    localStorage.setItem("counselcore_user_profile", JSON.stringify(sanitized));
    return true;
  } catch (error: any) {
    console.warn("Storage quota warning, attempting aggressive minimization...", error);

    try {
      // Aggressive minimization: also strip photoUrl if it's a huge base64 string
      const sanitized = sanitizeProfileForStorage(data);
      if (sanitized.photoUrl && sanitized.photoUrl.startsWith("data:") && sanitized.photoUrl.length > 50000) {
        delete (sanitized as any).photoUrl;
      }

      localStorage.setItem("counselcore_user_profile", JSON.stringify(sanitized));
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
    const accepted = localStorage.getItem("counselcore_terms_accepted");
    const version = localStorage.getItem("counselcore_terms_version");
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
    localStorage.setItem("counselcore_terms_accepted", "true");
    localStorage.setItem("counselcore_terms_version", version);
    localStorage.setItem("counselcore_terms_accepted_at", new Date().toISOString());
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
    const raw = localStorage.getItem("counselcore_user_profile");
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
