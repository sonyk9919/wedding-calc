import type { Guest } from "./types";

const STORAGE_KEY = "wedding-calc:guests";

export function loadGuests(): Guest[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export function saveGuests(guests: Guest[]): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(guests));
}
