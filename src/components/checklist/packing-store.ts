"use client";

import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "niyyah-packing-v1";

type Packed = Record<string, true>;

const EMPTY: Packed = {};

let stored: Packed = EMPTY;
let hydrated = false;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function readStored(): Packed {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const result: Packed = {};
    for (const key of Object.keys(parsed)) {
      if ((parsed as Record<string, unknown>)[key] === true) result[key] = true;
    }
    return result;
  } catch {
    return {};
  }
}

function snapshot(): Packed {
  if (!hydrated && typeof window !== "undefined") {
    hydrated = true;
    stored = readStored();
  }
  return stored;
}

function serverSnapshot(): Packed {
  return EMPTY;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function commit(next: Packed) {
  stored = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable — the list still works in-memory */
  }
  emit();
}

export function usePackedList() {
  const packed = useSyncExternalStore(subscribe, snapshot, serverSnapshot);

  const toggle = useCallback((id: string) => {
    const current = snapshot();
    if (current[id]) {
      const next: Packed = { ...current };
      delete next[id];
      commit(next);
    } else {
      commit({ ...current, [id]: true });
    }
  }, []);

  const clear = useCallback(() => commit(EMPTY), []);

  return {
    packed,
    isPacked: (id: string) => Boolean(packed[id]),
    toggle,
    clear,
  };
}