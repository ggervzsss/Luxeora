/**
 * The demo student's progress state, kept in this browser (there is no backend).
 *
 * The prototype shows the same course at four points: a fresh account, halfway through,
 * completed with the certificate ready to claim, and with the certificate issued. Screens
 * that show progress have one design per state; StateScreen picks the one stored here.
 * A link with ?state= (the "Demo progress" switcher, logging in, onboarding, passing the
 * assessment, claiming the certificate) changes the stored state.
 */
import type { Progress } from "@/screens/registry";

export type { Progress };

export const PROGRESS_KEY = "luxeora.progress";
const CHANGE_EVENT = "luxeora:progress";
const STATES: readonly string[] = ["fresh", "halfway", "completed", "issued"];

/** The state a screen shows before any is chosen: the returning student, halfway through. */
export const DEFAULT_PROGRESS: Progress = "halfway";

export function isProgress(value: unknown): value is Progress {
  return typeof value === "string" && STATES.includes(value);
}

export function readProgress(): Progress | null {
  try {
    const value = localStorage.getItem(PROGRESS_KEY);
    return isProgress(value) ? value : null;
  } catch {
    return null;
  }
}

export function writeProgress(state: Progress) {
  try {
    if (localStorage.getItem(PROGRESS_KEY) === state) return;
    localStorage.setItem(PROGRESS_KEY, state);
  } catch {
    // Storage blocked: the state still applies to links that carry ?state=.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** For useSyncExternalStore: changes from this tab and from other tabs. */
export function subscribeProgress(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}
