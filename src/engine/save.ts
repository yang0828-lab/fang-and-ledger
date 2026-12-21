import type { GameState } from "./state";

export const SAVE_KEY = "fang-ledger-save-v1";
export const LEADS_KEY = "fang-ledger-leads-v1";

export interface LeadRecord {
  email: string | null;
  submittedAt: number | null;
  unlockClicks: number;
}

const EMPTY_LEADS: LeadRecord = {
  email: null,
  submittedAt: null,
  unlockClicks: 0,
};

/** `undefined` = use localStorage. `null` = storage unavailable (tests). */
let storageOverride: Storage | null | undefined;

export function setSaveStorageForTests(store: Storage | null) {
  storageOverride = store;
}

function getStore(): Storage | null {
  if (storageOverride !== undefined) return storageOverride;
  if (typeof localStorage === "undefined") return null;
  try {
    return localStorage;
  } catch {
    return null;
  }
}

export function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length < 5 || trimmed.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function loadSave(): GameState | null {
  const store = getStore();
  if (!store) return null;
  try {
    const raw = store.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { v?: number; state?: GameState };
    if (parsed.v !== 1 || !parsed.state) return null;
    return parsed.state;
  } catch {
    return null;
  }
}

export function writeSave(state: GameState) {
  const store = getStore();
  if (!store) return;
  try {
    store.setItem(SAVE_KEY, JSON.stringify({ v: 1, state }));
  } catch (err) {
    console.warn("[fang-ledger] could not save", err);
  }
}

export function clearSave() {
  try {
    getStore()?.removeItem(SAVE_KEY);
  } catch (err) {
    console.warn("[fang-ledger] could not clear save", err);
  }
}

export function loadLeads(): LeadRecord {
  const store = getStore();
  if (!store) return { ...EMPTY_LEADS };
  try {
    const raw = store.getItem(LEADS_KEY);
    if (!raw) return { ...EMPTY_LEADS };
    const parsed = JSON.parse(raw) as Partial<LeadRecord>;
    return {
      email: typeof parsed.email === "string" ? parsed.email : null,
      submittedAt: typeof parsed.submittedAt === "number" ? parsed.submittedAt : null,
      unlockClicks: typeof parsed.unlockClicks === "number" ? parsed.unlockClicks : 0,
    };
  } catch {
    return { ...EMPTY_LEADS };
  }
}

export function writeLeads(leads: LeadRecord) {
  const store = getStore();
  if (!store) return;
  try {
    store.setItem(LEADS_KEY, JSON.stringify(leads));
  } catch (err) {
    console.warn("[fang-ledger] could not store email", err);
  }
}
