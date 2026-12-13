"use client";

/**
 * Front-end-only behaviour for the Luxeora prototype.
 *
 * Every screen is static markup from the design canvas. This component listens for
 * clicks and form submits on the whole document and makes the screens behave like the
 * real system: links navigate, "Log in" / "Create account" / "Submit" just move on to
 * the next screen, menus open, choices get selected, and actions with no screen of
 * their own show a toast. There is no backend: nothing is stored or checked.
 *
 * Most controls carry the `data-act` name the designer gave them on the canvas;
 * ACTIONS handles those. Controls without one are matched by their label in LABELS.
 *
 * The demo student's progress state (fresh, halfway, completed, certificate issued) is
 * kept in src/lib/progress.ts. Links with ?state= set it (StateScreen does that), and so
 * do the screens in PATH_PROGRESS that belong to one point in the course.
 */

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { DEFAULT_PROGRESS, isProgress, readProgress, writeProgress, type Progress } from "@/lib/progress";

/** What a handler returns: a route to open, `true` when it handled the click itself, or nothing to fall through. */
type Result = string | true | void;
type Ctx = { path: string; inApp: boolean };
type Handler = (el: HTMLElement, ctx: Ctx) => Result;

const CHECK_ICON =
  '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>';
const INFO_ICON =
  '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>';

function toast(message: string, kind: "ok" | "info" = "ok") {
  const root = document.getElementById("toast-root");
  if (!root) return;
  const el = document.createElement("div");
  el.className = `toast ${kind === "ok" ? "ok" : ""}`;
  el.setAttribute("role", "status");
  el.innerHTML = kind === "ok" ? CHECK_ICON : INFO_ICON;
  const span = document.createElement("span");
  span.textContent = message;
  el.appendChild(span);
  root.appendChild(el);
  window.setTimeout(() => el.remove(), 3200);
}

function labelOf(el: Element) {
  return (el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim();
}

/** Select one option among its siblings that share the same data-act (radio-like choices). */
/** One-question check on the night audit screens: toast feedback, and go on when the answer is right. */
function quizCheck(pickAct: string, right: string, next: string | undefined, feedback: Record<string, string>): Handler {
  return (el) => {
    const picked = el.closest(".card, section, main")?.querySelector<HTMLElement>(`[data-act="${pickAct}"].sel`);
    const k = picked?.dataset.k;
    if (!k || !feedback[k]) {
      toast("Choose an answer first.", "info");
      return true;
    }
    toast(feedback[k], k === right ? "ok" : "info");
    return k === right && next ? next : true;
  };
}

function selectInGroup(el: HTMLElement) {
  const act = el.dataset.act;
  const group = el.parentElement?.closest("div, fieldset, ul, section") ?? el.parentElement;
  group?.querySelectorAll<HTMLElement>(`[data-act="${act}"]`).forEach((b) => {
    b.classList.remove("sel", "on");
    b.setAttribute("aria-checked", "false");
  });
  el.classList.add("sel");
  el.setAttribute("aria-checked", "true");
  return true as const;
}

/** Mark the pressed segment as on within its segmented control. */
function segOn(el: HTMLElement) {
  el.parentElement?.querySelectorAll(":scope > *").forEach((b) => b.classList.remove("on"));
  el.classList.add("on");
}

const roomFilter = { type: "All", status: "All" };
function applyRoomFilter() {
  document.querySelectorAll<HTMLElement>(".room-card").forEach((card) => {
    const text = (card.textContent || "").toLowerCase();
    const typeOk = roomFilter.type === "All" || text.includes(roomFilter.type.toLowerCase());
    const statusOk =
      roomFilter.status === "All" ||
      !!card.querySelector(`.st-${roomFilter.status}, .tag[class*="${roomFilter.status}"]`) ||
      text.includes(roomFilter.status.toLowerCase());
    card.style.display = typeOk && statusOk ? "" : "none";
  });
}

function showSlide(i: number) {
  const slides = Array.from(document.querySelectorAll<HTMLElement>(".slide"));
  if (!slides.length) return;
  const n = ((i % slides.length) + slides.length) % slides.length;
  slides.forEach((s, k) => {
    s.classList.toggle("on", k === n);
    s.hidden = k !== n;
  });
  document.querySelectorAll<HTMLElement>(".bc-dot").forEach((d, k) => {
    d.classList.toggle("on", k === n);
    d.setAttribute("aria-current", String(k === n));
  });
}
function currentSlide() {
  return Array.from(document.querySelectorAll(".slide")).findIndex((s) => s.classList.contains("on"));
}

/**
 * Edit profile: what the student saves is remembered in this browser and shown wherever the
 * demo student's name, email, initials or photo appear (header, profile, certificate…).
 */
type Profile = { name?: string; email?: string; level?: string; school?: string; bio?: string; photo?: string };
const PROFILE_KEY = "luxeora-profile";
const DEMO = { name: "Ma. Regine Javier", email: "maregine.javier@student.luxeora.test", initials: "MJ" };
let pendingPhoto: string | undefined; // set by Upload photo / Remove until Save changes
function loadProfile(): Profile {
  try {
    return JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}");
  } catch {
    return {};
  }
}
function initialsOf(name: string) {
  const w = name.replace(/[^\p{L}\s]/gu, " ").trim().split(/\s+/).filter(Boolean);
  return ((w[0]?.[0] || "") + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase() || DEMO.initials;
}
function paintAvatar(av: HTMLElement, p: Profile) {
  if (p.photo) {
    av.style.backgroundImage = `url("${p.photo}")`;
    av.style.backgroundSize = "cover";
    av.style.backgroundPosition = "center";
    av.textContent = "";
  } else if (p.name) av.textContent = initialsOf(p.name);
}
function applyProfile() {
  const p = loadProfile();
  const root = document.querySelector(".lx-screen");
  if (!root || !Object.keys(p).length) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    let t = n.nodeValue || "";
    if (p.name && t.includes(DEMO.name)) t = t.split(DEMO.name).join(p.name);
    if (p.email && t.includes(DEMO.email)) t = t.split(DEMO.email).join(p.email);
    if (t !== n.nodeValue) n.nodeValue = t;
  }
  root.querySelectorAll<HTMLElement>(".avatar").forEach((av) => {
    if ((av.textContent || "").trim() === DEMO.initials) paintAvatar(av, p);
  });
  root.querySelectorAll("dl.kv dt").forEach((dt) => {
    const dd = dt.nextElementSibling as HTMLElement | null;
    if (!dd) return;
    if (dt.textContent === "Educational level" && p.level) dd.textContent = p.level;
    if (dt.textContent === "School" && p.school !== undefined) dd.textContent = p.school || "—";
  });
  if (window.location.pathname === "/profile/edit") {
    const set = (id: string, v?: string) => {
      const el = document.getElementById(id) as HTMLInputElement | null;
      if (el && v !== undefined) el.value = v;
    };
    set("ep-name", p.name);
    set("ep-email", p.email);
    set("ep-level", p.level);
    set("ep-school", p.school);
    set("ep-bio", p.bio);
  }
}

/** Notifications page: show every notification, or only the unread ones. */
function applyNtfFilter() {
  const unreadOnly = !!document.querySelector('[data-act="ntfFilter"][data-v="unread"].on');
  const items = Array.from(document.querySelectorAll<HTMLElement>(".ntf"));
  items.forEach((n) => (n.style.display = unreadOnly && !n.classList.contains("unread") ? "none" : ""));
  const list = document.querySelector(".ntf-list");
  let empty = list?.querySelector<HTMLElement>(".ntf-empty");
  if (list && !empty) {
    empty = document.createElement("p");
    empty.className = "ntf-empty muted";
    empty.style.cssText = "padding:28px 20px;text-align:center";
    empty.textContent = "You're all caught up. No unread notifications.";
    list.appendChild(empty);
  }
  if (empty) empty.style.display = unreadOnly && items.every((n) => n.style.display === "none") ? "" : "none";
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Accessibility switches in Settings (and the public "Larger text" button) map to classes on <html>. */
const PREF_CLASS: Record<string, string> = {
  large: "a11y-large",
  contrast: "a11y-contrast",
  motion: "a11y-motion",
  underline: "a11y-underline",
};
const PREF_KEY = "luxeora-a11y";
function loadPrefs(): Record<string, boolean> {
  try {
    return JSON.parse(localStorage.getItem(PREF_KEY) || "{}");
  } catch {
    return {};
  }
}
function setPref(key: string, on: boolean) {
  const prefs = { ...loadPrefs(), [key]: on };
  localStorage.setItem(PREF_KEY, JSON.stringify(prefs));
  document.documentElement.classList.toggle(PREF_CLASS[key], on);
}
function applyPrefs() {
  const prefs = loadPrefs();
  for (const [key, cls] of Object.entries(PREF_CLASS)) {
    document.documentElement.classList.toggle(cls, !!prefs[key]);
  }
  document.querySelectorAll<HTMLInputElement>('input[data-ch="prefSet"]').forEach((input) => {
    const key = input.dataset.k || "";
    if (key in PREF_CLASS) input.checked = !!prefs[key];
  });
  document.querySelectorAll<HTMLElement>('[data-act="siteTextSize"]').forEach((b) =>
    b.setAttribute("aria-pressed", String(!!prefs.large)),
  );
}

/** Screens that belong to one progress state set it when they open. */
const PATH_PROGRESS: Array<[RegExp, Progress]> = [
  [/^\/onboarding(\/\d)?$/, "fresh"], // a new account
  [/^\/assessment\/passed$/, "completed"],
  [/^\/certificates\/claim$/, "completed"],
  [/^\/certificates\/view$/, "issued"],
];

/** The progress state the current screen shows: ?state=, else the stored one, else Halfway. */
function currentProgress(): Progress {
  const asked = new URLSearchParams(window.location.search).get("state");
  return isProgress(asked) ? asked : (readProgress() ?? DEFAULT_PROGRESS);
}

const hrefOf = (el: HTMLElement) => el.getAttribute("href") ?? "";
const isDeadLink = (el: HTMLElement) => el.tagName === "A" && ["", "#"].includes(hrefOf(el));

const ACTIONS: Record<string, Handler> = {
  // Public website
  siteTo: (el, { path }) => {
    const [kind, key] = (el.dataset.t || "").split(":");
    if (kind === "cat") return "/courses";
    if (path === "/") {
      scrollToId(`lp-${key}`);
      return true;
    }
    return `/#lp-${key}`;
  },
  siteMenu: (el) => {
    el.closest(".site-head")?.classList.toggle("open");
    return true;
  },
  ddToggle: (el) => {
    const dd = el.closest(".dd");
    document.querySelectorAll(".dd.open").forEach((d) => d !== dd && d.classList.remove("open"));
    dd?.classList.toggle("open");
    return true;
  },
  siteTextSize: (el) => {
    const on = !document.documentElement.classList.contains("a11y-large");
    setPref("large", on);
    el.setAttribute("aria-pressed", String(on));
    return true;
  },
  slidePrev: () => (showSlide(currentSlide() - 1), true),
  slideNext: () => (showSlide(currentSlide() + 1), true),
  slideTo: (el) => (showSlide(Number(el.dataset.i)), true),
  slidePause: () => true,
  dataNotice: () => {
    toast("Your training data is used only for your learning in Luxeora. It is never sold or shared.", "info");
    return true;
  },
  catAll: (el) => {
    if (!isDeadLink(el)) return;
    document.querySelectorAll<HTMLDetailsElement>("details").forEach((d) => (d.open = el.dataset.v === "1"));
    return true;
  },

  // Sign-in (no real auth: every path goes straight through)
  togglePw: (el) => {
    const input = document.getElementById(el.dataset.k || "") as HTMLInputElement | null;
    if (input) input.type = input.type === "password" ? "text" : "password";
    return true;
  },
  forgot: () => {
    toast("Password reset link sent. Check your email.");
    return true;
  },
  fillDemo: () => {
    const email = document.getElementById("li-email") as HTMLInputElement | null;
    const pw = document.getElementById("li-pw") as HTMLInputElement | null;
    if (email) email.value = "maregine.javier@student.luxeora.test";
    if (pw) pw.value = "Luxeora2026";
    toast("Details filled in. Select Log in.", "info");
    return true;
  },
  logout: () => "/logout",

  // Student app chrome
  openSide: (el) => {
    const side = el.closest(".shell")?.querySelector(".side");
    if (!side) return true;
    const open = side.classList.toggle("open");
    const next = side.nextElementSibling;
    if (open && !next?.classList.contains("scrim")) {
      // Same dimmed backdrop as the canvas "Menu open" screen; tapping it closes the menu.
      const scrim = document.createElement("div");
      scrim.className = "scrim";
      scrim.dataset.act = "closeSide";
      side.after(scrim);
    } else if (!open && next?.classList.contains("scrim")) next.remove();
    return true;
  },
  closeSide: (el) => {
    const shell = el.closest(".shell");
    shell?.querySelector(".side")?.classList.remove("open");
    shell?.querySelectorAll(".scrim").forEach((s) => s.remove());
    return true;
  },

  // Learning
  toSec: (el) => {
    document.querySelectorAll(".lsec")[Number(el.dataset.i)]?.scrollIntoView({ behavior: "smooth" });
    return true;
  },
  nextStep: (el) => (isDeadLink(el) ? "/course/section-2-2" : undefined),
  completeLesson: () => {
    toast("Section marked complete.");
  },
  startAct: (el) => (isDeadLink(el) || el.tagName === "BUTTON" ? "/simulator/discrepancy-check" : undefined),

  // Hotel simulator
  roomInfo: (el) => {
    const tile = el.closest(".rtile, .room-card") ?? el;
    const status = tile.querySelector(".rs, .tag")?.textContent?.trim();
    const type = tile.querySelector(".rt")?.textContent?.trim();
    toast([`Room ${el.dataset.no}`, type, status].filter(Boolean).join(" · "), "info");
    return true;
  },
  hk: (el) => {
    toast(`Room ${el.dataset.no} marked as being cleaned.`);
    el.setAttribute("disabled", "");
    return true;
  },
  rmType: (el) => {
    segOn(el);
    roomFilter.type = el.dataset.v || "All";
    applyRoomFilter();
    return true;
  },
  rmStatus: (el) => {
    segOn(el);
    roomFilter.status = el.dataset.v || "All";
    applyRoomFilter();
    return true;
  },
  pickRoom: (el) => {
    toast(`Room ${el.dataset.no} selected.`);
    return "/simulator/new-reservation";
  },
  noRoom: () => {
    toast("Noted: no suitable room for this request.", "info");
    return true;
  },
  rfCheck: () => {
    toast("Room is free for every night of the stay.");
    return true;
  },
  viewRes: (el) => (isDeadLink(el) ? "/simulator/reservations" : undefined),
  modRes: () => "/simulator/modify",
  cancelRes: () => "/simulator/reservations/cancel",
  modReset: () => {
    toast("Changes undone.", "info");
    return true;
  },
  modSave: () => {
    toast("Reservation updated.");
    return "/simulator/confirmation";
  },
  modAlt: (el) => {
    selectInGroup(el);
    toast(`Room ${el.dataset.no} selected.`, "info");
    return true;
  },
  gsPick: selectInGroup,
  gsResolve: () => {
    toast("Request resolved.");
    return "/simulator/results";
  },
  coSelect: () => "/simulator/check-out/room-status",
  coRS: selectInGroup,
  coBack: () => "/simulator/check-out",
  coComplete: () => {
    toast("Guest checked out. Room 303 set to Dirty.");
    return "/simulator/results";
  },
  naPick: selectInGroup,
  // Night audit 3.1, case 1 (Room 202): A is right — both reports agree and the guest leaves tomorrow.
  naCheck: quizCheck("naPick", "0", "/simulator/night-audit-results", {
    "0": "Correct. Both reports agree and the guest leaves tomorrow, so Room 202 needs no action. Here are your results.",
    "1": "Not quite. The guest is still staying, so the room is not Dirty yet. Both reports agree: no action.",
    "2": "Not quite. The guest leaves tomorrow, so checking out now would end the stay early. No action is needed.",
    "3": "Not quite. Both reports already agree, so there is no need to disturb the guest at 11 PM.",
  }),
  // Night audit 3.2, LX-1012 (Bea Ramos): B is right — guaranteed booking, guest has called and is on the way.
  arPick: selectInGroup,
  arCheck: quizCheck("arPick", "1", undefined, {
    "0": "Not quite. The booking is guaranteed and the guest called to say she is on the way. Keep the room held.",
    "1": "Correct. A guaranteed booking stays held all night, and the guest has told you she will arrive about 1:00 AM.",
    "2": "Not quite. A no-show is only recorded after the cut-off, and this guest has called to say she is coming.",
    "3": "Not quite. The guest has not asked to cancel. Cancelling would leave her without a room when she arrives.",
  }),
  // Night audit 3.3, occupancy: C is right — 4 occupied rooms ÷ 11 rooms for sale = 36%.
  srPick: selectInGroup,
  srCheck: quizCheck("srPick", "2", undefined, {
    "0": "Not quite. Room 402 is out of order and cannot be sold, so divide by the 11 rooms for sale, not 12.",
    "1": "Not quite. Occupancy counts rooms, not guests. Use occupied rooms ÷ rooms for sale.",
    "2": "Correct. 4 occupied rooms ÷ 11 rooms for sale = 36% occupancy.",
    "3": "Not quite. Occupancy counts rooms, not guests: 4 occupied rooms ÷ 11 rooms for sale.",
  }),
  naNext: () => "/simulator/discrepancy-check",
  ciVerDone: (el) => (isDeadLink(el) ? "/simulator/check-in/verified" : undefined),
  ciRegDone: (el) => (isDeadLink(el) ? "/simulator/check-in/registration-done" : undefined),

  // Assessment and certificates
  ktAns: selectInGroup,
  pxSubmit: () => {
    toast("Practical assessment submitted.");
    return "/assessment/passed";
  },
  certPdf: () => {
    toast("Downloading your certificate as a PDF…");
    return true;
  },
  certPrint: () => {
    const cert = document.querySelector(".cert");
    let root = document.getElementById("print-root");
    if (!root) {
      root = document.createElement("div");
      root.id = "print-root";
      document.body.appendChild(root);
    }
    root.innerHTML = cert ? cert.outerHTML : "";
    window.print();
    return true;
  },

  // Account
  // Edit profile: check the two required fields, then show the saved profile (or the error state).
  epSave: (_el, { path }) => {
    const val = (id: string) => (document.getElementById(id) as HTMLInputElement | null)?.value.trim() ?? "";
    const nameOk = val("ep-name").length > 0;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val("ep-email"));
    if (nameOk && emailOk) {
      const prev = loadProfile();
      const profile: Profile = {
        name: val("ep-name"),
        email: val("ep-email"),
        level: val("ep-level"),
        school: val("ep-school"),
        bio: val("ep-bio"),
        photo: pendingPhoto !== undefined ? pendingPhoto : prev.photo,
      };
      try {
        localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      } catch {
        localStorage.setItem(PROFILE_KEY, JSON.stringify({ ...profile, photo: prev.photo }));
        toast("The photo is too large to keep. Your other changes were saved.", "info");
      }
      pendingPhoto = undefined;
      return "/profile/updated";
    }
    if (path !== "/profile/edit/errors") return "/profile/edit/errors";
    toast(!nameOk ? "Enter your full name." : "Enter an email address like name@example.com.", "info");
    document.getElementById(nameOk ? "ep-email" : "ep-name")?.focus();
    return true;
  },
  epPhotoRemove: () => {
    const av = document.getElementById("ep-avatar");
    if (av) {
      av.style.backgroundImage = "";
      av.textContent = initialsOf((document.getElementById("ep-name") as HTMLInputElement | null)?.value || DEMO.name);
    }
    pendingPhoto = "";
    const input = document.getElementById("ep-photo") as HTMLInputElement | null;
    if (input) input.value = "";
    toast("Photo removed.", "info");
    return true;
  },

  // Notifications page
  ntfFilter: (el) => {
    segOn(el);
    el.parentElement?.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === el)));
    applyNtfFilter();
    return true;
  },
  ntfReadAll: () => {
    document.querySelectorAll(".ntf.unread").forEach((n) => n.classList.remove("unread"));
    document.querySelectorAll("[data-ntf-count]").forEach((c) => (c.textContent = "0 unread"));
    document.querySelectorAll('[data-act="ntfFilter"][data-v="unread"]').forEach((b) => (b.textContent = "Unread (0)"));
    document.querySelectorAll<HTMLElement>('.top [data-go="notifications"]').forEach((b) => {
      b.querySelector(".dot-badge")?.remove();
      b.setAttribute("aria-label", "Notifications, none unread");
    });
    applyNtfFilter();
    toast("All notifications marked as read.");
    return true;
  },
  prefSave: () => {
    toast("Settings saved.");
    return true;
  },
  resetMine: () => {
    writeProgress("fresh");
    toast("Your progress has been reset.", "info");
    return "/dashboard?state=fresh";
  },

  // Foundations pages
  dsJump: (el) => {
    scrollToId(el.dataset.id || "");
    return true;
  },
};

/** Controls with no data-act, matched by their visible label. */
const LABELS: Array<[RegExp, Handler]> = [
  [/^Home$/, (_el, { inApp }) => (inApp ? "/dashboard" : "/")],
  [/^Dashboard$/, () => "/dashboard"],
  [/^My Learning$/, () => "/course"],
  [/^Assessment$/, () => "/assessment"],
  [/^Practical activity$/, () => "/simulator"],
  [/^My Certificates$/, () => "/certificates"],
  [/^Lesson ([123]):/, (el) => `/course/lesson-${labelOf(el).match(/^Lesson (\d)/)?.[1]}`],
  [/^Keep (reservation|booking)$/, () => "/simulator/reservations"],
  [
    /^Cancel reservation$/,
    () => {
      toast("Reservation cancelled. The room is released for those dates.");
      return "/simulator/reservations";
    },
  ],
  [/^Not now$/, () => "/certificates"],
  [
    /^Issue my certificate$/,
    () => {
      writeProgress("issued");
      toast("Certificate issued.");
      return "/certificates/view";
    },
  ],
  [
    /^View certificate$/,
    (_el, { path }) => {
      if (path === "/certificates" && ["fresh", "halfway"].includes(currentProgress())) {
        toast("Your certificate unlocks after you pass the final assessment.", "info");
        return true;
      }
      return "/certificates/view";
    },
  ],
  [
    /^Log out$/,
    () => {
      toast("You have been logged out.", "info");
      return "/";
    },
  ],
  [/^Cancel$/, (_el, { path }) => (path === "/logout" ? "/dashboard" : undefined)],
  [
    /^Update password$/,
    () => {
      toast("Password updated.");
      return true;
    },
  ],
  [
    /^Submit request$/,
    () => {
      toast("Request sent to the support team.");
      return true;
    },
  ],
  [
    /^Verify certificate$/,
    () => {
      toast("This certificate is valid.");
      return true;
    },
  ],
  [/^Search$/, () => true],
];

export default function Prototype() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const go = (href: string) => {
      if (href.startsWith("/")) router.push(href);
      else window.location.href = href;
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const el = (e.target as Element).closest<HTMLElement>("a, button, [data-act], [data-href]");
      if (!el || !el.closest(".lx-screen")) return;
      if (el.matches("[disabled], [aria-disabled='true']")) return;

      const path = window.location.pathname;
      const ctx: Ctx = { path, inApp: !!el.closest(".shell, .pms") };
      if (path === "/design-system" && !el.dataset.act && el.tagName === "BUTTON") return; // component samples

      let result: Result = undefined;
      if (el.dataset.href && el.tagName !== "A") {
        e.preventDefault();
        go(el.dataset.href);
        return;
      }
      const act = el.dataset.act;
      if (act && ACTIONS[act]) result = ACTIONS[act](el, ctx);
      if (result === undefined && (el.tagName === "BUTTON" || isDeadLink(el))) {
        const label = labelOf(el);
        const hit = LABELS.find(([re]) => re.test(label));
        if (hit) result = hit[1](el, ctx);
      }

      if (typeof result === "string") {
        e.preventDefault();
        go(result);
        return;
      }
      if (result === true) {
        e.preventDefault();
        return;
      }
      if (el.tagName === "A") {
        const href = hrefOf(el);
        if (href === "" || href === "#") {
          e.preventDefault();
        } else if (href.startsWith("/") && el.getAttribute("target") !== "_blank") {
          e.preventDefault();
          go(href);
        }
      }
    };

    // Forms never submit anywhere: Enter follows the form's main button instead.
    const onSubmit = (e: SubmitEvent) => {
      e.preventDefault();
      const form = e.target as HTMLFormElement;
      const primary = form.querySelector<HTMLElement>(
        "a.btn-primary[href^='/'], a.btn-navy[href^='/'], button.btn-primary, button[type='submit']",
      );
      primary?.click();
    };

    // Settings → Accessibility switches take effect immediately and are remembered.
    const onChange = (e: Event) => {
      const input = e.target as HTMLInputElement;
      // Edit profile → Upload photo: preview the chosen picture in the avatar (stays in this tab only).
      if (input.dataset?.ch === "epPhoto") {
        const file = input.files?.[0];
        const av = document.getElementById("ep-avatar");
        if (!file || !av) return;
        if (!/^image\/(png|jpeg)$/.test(file.type) || file.size > 2 * 1024 * 1024) {
          toast("Choose a JPG or PNG image up to 2 MB.", "info");
          input.value = "";
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          pendingPhoto = String(reader.result);
          paintAvatar(av, { photo: pendingPhoto });
          toast("Photo ready. Select Save changes to keep it.", "info");
        };
        reader.readAsDataURL(file);
        return;
      }
      if (input.dataset?.ch !== "prefSet" || !((input.dataset.k || "") in PREF_CLASS)) return;
      setPref(input.dataset.k!, input.checked);
    };

    // role="link" boxes with data-href also open on Enter.
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.key === "Enter" && el.dataset?.href && el.tagName !== "A" && el.closest(".lx-screen")) go(el.dataset.href);
    };

    // StateScreen swapped in another progress state's markup: re-apply profile and settings.
    const onScreen = () => {
      applyPrefs();
      applyProfile();
    };

    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    window.addEventListener("luxeora:screen", onScreen);
    document.addEventListener("submit", onSubmit, true);
    document.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("submit", onSubmit, true);
      document.removeEventListener("change", onChange);
      window.removeEventListener("luxeora:screen", onScreen);
    };
  }, [router]);

  // New screen: reset room filters, close menus, and honour #section links.
  useEffect(() => {
    roomFilter.type = "All";
    roomFilter.status = "All";
    applyPrefs();
    applyProfile();
    pendingPhoto = undefined;
    const owned = PATH_PROGRESS.find(([re]) => re.test(pathname));
    if (owned) writeProgress(owned[1]);
    const id = window.location.hash.slice(1);
    if (id) window.setTimeout(() => scrollToId(id), 50);
  }, [pathname]);

  return <div id="toast-root" aria-live="polite" />;
}
