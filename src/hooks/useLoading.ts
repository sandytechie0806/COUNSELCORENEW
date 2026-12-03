"use client";

import { useState, useEffect, useRef, useCallback, DependencyList } from "react";
import {
  PAGE_LOAD_MS,
  FILTER_LOAD_MS,
  ACTION_MS,
  MIN_SKELETON_VISIBLE_MS,
  MOCK_LATENCY_ENABLED,
  getLatencyMs,
  isForcedSkeletonMode,
} from "@/lib/loading";

interface UseSimulatedLoadingOptions {
  /** Override duration in ms (defaults to PAGE_LOAD_MS = 700) */
  ms?: number;
  /** Optional readiness boolean from store/async fetch */
  ready?: boolean;
}

/**
 * Returns true on initial server and client render (preventing hydration mismatch),
 * then stays true until store hydration + minimum shimmer time has elapsed.
 * Stays permanently true if URL contains ?skeleton=1 (design-review mode).
 * Re-triggers cleanly whenever `key` changes.
 */
export function useSimulatedLoading(
  key: string | number | boolean = "page",
  options: UseSimulatedLoadingOptions = {}
): boolean {
  const { ms = PAGE_LOAD_MS, ready = true } = options;
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const shownAtRef = useRef<number>(Date.now());
  const prevKeyRef = useRef<string | number | boolean>(key);

  useEffect(() => {
    if (prevKeyRef.current !== key) {
      prevKeyRef.current = key;
      shownAtRef.current = Date.now();
      setIsLoading(true);
    }

    if (isForcedSkeletonMode()) {
      setIsLoading(true);
      return;
    }

    if (!ready) {
      setIsLoading(true);
      return;
    }

    if (!MOCK_LATENCY_ENABLED) {
      setIsLoading(false);
      return;
    }

    const targetMs = Math.max(ms, MIN_SKELETON_VISIBLE_MS);
    const elapsed = Date.now() - shownAtRef.current;
    const remaining = Math.max(0, targetMs - elapsed);

    const timer = setTimeout(() => {
      if (!isForcedSkeletonMode()) {
        setIsLoading(false);
      }
    }, remaining);

    return () => clearTimeout(timer);
  }, [key, ms, ready]);

  return isLoading;
}

/**
 * Triggers shimmer loading state on search/filter/sort/tab changes while keeping
 * user inputs immediately responsive via debounce.
 */
export function useLoadingOnChange(
  deps: DependencyList,
  ms: number = FILTER_LOAD_MS,
  debounceMs: number = 250
): boolean {
  const [isChanging, setIsChanging] = useState(false);
  const mountedRef = useRef(false);

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }

    if (isForcedSkeletonMode()) {
      setIsChanging(true);
      return;
    }

    if (!MOCK_LATENCY_ENABLED || ms <= 0) {
      setIsChanging(false);
      return;
    }

    let loadTimer: ReturnType<typeof setTimeout> | undefined;
    const debounceTimer = setTimeout(() => {
      setIsChanging(true);
      loadTimer = setTimeout(() => {
        setIsChanging(false);
      }, ms);
    }, debounceMs);

    return () => {
      clearTimeout(debounceTimer);
      if (loadTimer) clearTimeout(loadTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return isChanging;
}

/**
 * Wraps an async or instant action handler with pending state and ACTION_MS delay
 * so submit/save/publish buttons show disabled state + shimmer sweep without layout shift.
 */
export function useAsyncAction<TArgs extends unknown[], TResult>(
  fn: (...args: TArgs) => Promise<TResult> | TResult,
  ms: number = ACTION_MS
) {
  const [pending, setPending] = useState(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const run = useCallback(
    async (...args: TArgs): Promise<TResult | undefined> => {
      if (pending) return undefined;
      setPending(true);
      try {
        const waitMs = getLatencyMs(ms);
        if (waitMs > 0) {
          await new Promise((r) => setTimeout(r, waitMs));
        }
        return await fn(...args);
      } finally {
        if (mountedRef.current) {
          setPending(false);
        }
      }
    },
    [fn, ms, pending]
  );

  return { run, pending };
}
