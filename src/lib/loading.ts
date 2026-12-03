/**
 * Mock latency timing constants for the frontend-only demo.
 *
 * Master Switch: Set NEXT_PUBLIC_MOCK_LATENCY="off" (in .env.local or build env)
 * when connecting CounselCore to the real backend API. When switched to "off",
 * all simulated artificial delays become 0 ms so real API latency drives the skeletons.
 */
export const MOCK_LATENCY_ENABLED =
  process.env.NEXT_PUBLIC_MOCK_LATENCY !== "off";

export const PAGE_LOAD_MS = 700;
export const SECTION_LOAD_MS = 400;
export const FILTER_LOAD_MS = 300;
export const ACTION_MS = 800;
export const MODAL_LOAD_MS = 350;
export const MIN_SKELETON_VISIBLE_MS = 300;

/**
 * Returns the configured delay in milliseconds, or 0 when NEXT_PUBLIC_MOCK_LATENCY="off".
 */
export function getLatencyMs(ms: number): number {
  return MOCK_LATENCY_ENABLED ? ms : 0;
}

/**
 * Design-review parameter check (?skeleton=1).
 * Never active in production builds unless explicitly requested via ?skeleton=1.
 */
export function isForcedSkeletonMode(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return new URLSearchParams(window.location.search).get("skeleton") === "1";
  } catch {
    return false;
  }
}

/**
 * Promise sleep helper respecting NEXT_PUBLIC_MOCK_LATENCY.
 */
export function delayMock(ms: number = ACTION_MS): Promise<void> {
  const wait = getLatencyMs(ms);
  if (wait <= 0) return Promise.resolve();
  return new Promise((resolve) => setTimeout(resolve, wait));
}
