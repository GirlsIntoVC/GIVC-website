"use client";

/**
 * MOCK session for the member-portal prototype.
 *
 * There is no real authentication here: "logging in" just stores a demo
 * profile in localStorage. The real auth (owned by another team member)
 * should replace this module. Keep the same shape (`MemberSession`) so the
 * portal UI keeps working: e.g. back it with Auth.js / Clerk / Supabase and
 * map the provider's user + role claim into `MemberSession`.
 */
import { useSyncExternalStore } from "react";
import { demoMembers, type MemberSession } from "./mock-data";

const KEY = "givc-mock-session";
const listeners = new Set<() => void>();

function read(): MemberSession | null {
  if (typeof window === "undefined") return null;
  const id = window.localStorage.getItem(KEY);
  return demoMembers.find((m) => m.id === id) ?? null;
}

let cached: MemberSession | null | undefined;

function getSnapshot() {
  if (cached === undefined) cached = read();
  return cached;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cached = read();
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function emit() {
  cached = read();
  listeners.forEach((l) => l());
}

export function useMockSession() {
  return useSyncExternalStore(subscribe, getSnapshot, () => null);
}

export function signInAs(memberId: string) {
  window.localStorage.setItem(KEY, memberId);
  emit();
}

export function signOut() {
  window.localStorage.removeItem(KEY);
  emit();
}
