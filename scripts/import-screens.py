#!/usr/bin/env python3
"""
Import the Luxeora design-canvas screens into the Next.js app.

Reads every design-source/*.dc.html artboard, keeps its markup as-is, rewrites the
links between artboards into app routes, and writes:

  src/screens/html/<id>.ts      the screen's markup as a string
  src/screens/registry.ts       id -> route, title and group (used by /screens)
  src/app/<route>/page.tsx      one page per screen

Screens that change with the student's progress (dashboard, course, lessons, assessment,
certificates, profile, notifications) have one artboard per progress state on the canvas
(Fresh, Halfway, Completed, Certificate issued). They share one route here: the page gets all
the variants and <StateScreen /> shows the one for the stored progress state, or ?state=.

Run it again after re-exporting screens from the canvas:
  python3 scripts/import-screens.py
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "design-source"
OUT_HTML = ROOT / "src" / "screens" / "html"
APP = ROOT / "src" / "app"

# Canvas artboard -> (route, title, group). Order here is the order in /screens.
SCREENS = [
    # Public website, sign-in and onboarding
    ("Main", "/", "Landing page", "Public & onboarding"),
    ("c01-01b-course-catalog", "/courses", "Course catalog", "Public & onboarding"),
    ("02-login", "/login", "Log in", "Public & onboarding"),
    ("03-register", "/register", "Create an account", "Public & onboarding"),
    ("04-onboarding", "/onboarding", "Onboarding · Step 1", "Public & onboarding"),
    ("onb-2", "/onboarding/2", "Onboarding · Step 2", "Public & onboarding"),
    ("onb-3", "/onboarding/3", "Onboarding · Step 3", "Public & onboarding"),
    ("onb-4", "/onboarding/4", "Onboarding · Step 4", "Public & onboarding"),
    ("onb-5", "/onboarding/5", "Onboarding · Step 5", "Public & onboarding"),
    ("34-verify-certificate", "/verify", "Verify a certificate", "Public & onboarding"),
    # Learning
    ("09-lesson-1-1-hotel-room-types", "/course/section-1-1", "Section 1.1 Hotel Room Types and Availability", "Learning"),
    ("10-lesson-1-2-processing-guest-reservations", "/course/section-1-2", "Section 1.2 Processing Guest Reservations", "Learning"),
    ("11-lesson-1-3-managing-modifying-and", "/course/section-1-3", "Section 1.3 Managing, Modifying and Cancelling Bookings", "Learning"),
    ("12-lesson-2-1-guest-registration-and", "/course/section-2-1", "Section 2.1 Guest Registration and Check-In", "Learning"),
    ("13-lesson-2-2-managing-guest-requests", "/course/section-2-2", "Section 2.2 Managing Guest Requests and Concerns", "Learning"),
    ("14-lesson-2-3-guest-check-out-procedures", "/course/section-2-3", "Section 2.3 Guest Check-Out Procedures", "Learning"),
    ("14a-lesson-3-1-room-status-reconciliation", "/course/section-3-1", "Section 3.1 Room Status Reconciliation", "Learning"),
    ("14b-lesson-3-2-no-shows-and-end-of-day", "/course/section-3-2", "Section 3.2 No-Shows and End-of-Day Reservations", "Learning"),
    ("14c-lesson-3-3-daily-occupancy-report", "/course/section-3-3", "Section 3.3 Daily Occupancy Report and Shift Handover", "Learning"),
    # Hotel simulator
    ("15-simulator-dashboard", "/simulator", "Simulator dashboard", "Hotel simulator"),
    ("16-room-selection", "/simulator/rooms", "Room selection", "Hotel simulator"),
    ("17-new-reservation", "/simulator/new-reservation", "New reservation", "Hotel simulator"),
    ("18-reservation-confirmation", "/simulator/confirmation", "Reservation confirmation", "Hotel simulator"),
    ("19-manage-reservations", "/simulator/reservations", "Manage reservations", "Hotel simulator"),
    ("20-modify-cancel-reservation", "/simulator/modify", "Modify or cancel reservation", "Hotel simulator"),
    ("21-guest-check-in", "/simulator/check-in-desk", "Guest check-in", "Hotel simulator"),
    ("22-guest-requests-complaints", "/simulator/guest-services", "Guest requests and complaints", "Hotel simulator"),
    ("23-guest-check-out", "/simulator/check-out", "Guest check-out", "Hotel simulator"),
    ("23a-night-audit-desk", "/simulator/night-audit", "Night audit desk", "Hotel simulator"),
    ("23b-room-status-discrepancy-check", "/simulator/discrepancy-check", "Room status discrepancy check", "Hotel simulator"),
    ("23c-end-of-day-arrivals-review", "/simulator/arrivals-review", "End-of-day arrivals review", "Hotel simulator"),
    ("23d-night-shift-report", "/simulator/night-shift-report", "Night shift report", "Hotel simulator"),
    ("23e-night-audit-results", "/simulator/night-audit-results", "Night audit results", "Hotel simulator"),
    ("24-activity-results", "/simulator/results", "Activity results", "Hotel simulator"),
    # Check-in walkthrough
    ("ci-w0", "/simulator/check-in", "Check-in 1 · Welcome", "Check-in steps"),
    ("ci-wa", "/simulator/check-in/welcome-a", "Check-in 1 · Answer A", "Check-in steps"),
    ("ci-wb", "/simulator/check-in/welcome-b", "Check-in 1 · Answer B", "Check-in steps"),
    ("ci-wc", "/simulator/check-in/welcome-c", "Check-in 1 · Answer C", "Check-in steps"),
    ("ci-f0", "/simulator/check-in/find", "Check-in 2 · Find booking", "Check-in steps"),
    ("ci-f1", "/simulator/check-in/found", "Check-in 2 · Booking found", "Check-in steps"),
    ("ci-v0", "/simulator/check-in/verify", "Check-in 3 · Verify details", "Check-in steps"),
    ("ci-ve", "/simulator/check-in/verify-incomplete", "Check-in 3 · Incomplete", "Check-in steps"),
    ("ci-v1", "/simulator/check-in/verified", "Check-in 3 · All ticked", "Check-in steps"),
    ("ci-r0", "/simulator/check-in/room", "Check-in 4 · Choose a room", "Check-in steps"),
    ("ci-r201", "/simulator/check-in/room-201", "Check-in 4 · Room 201 not suitable", "Check-in steps"),
    ("ci-r202", "/simulator/check-in/room-202", "Check-in 4 · Room 202 not suitable", "Check-in steps"),
    ("ci-r204", "/simulator/check-in/room-204", "Check-in 4 · Room 204 not suitable", "Check-in steps"),
    ("ci-r205", "/simulator/check-in/room-205", "Check-in 4 · Room 205 not suitable", "Check-in steps"),
    ("ci-r203", "/simulator/check-in/room-203", "Check-in 4 · Room 203 assigned", "Check-in steps"),
    ("ci-g0", "/simulator/check-in/registration", "Check-in 5 · Registration", "Check-in steps"),
    ("ci-ge", "/simulator/check-in/registration-incomplete", "Check-in 5 · Incomplete", "Check-in steps"),
    ("ci-g1", "/simulator/check-in/registration-done", "Check-in 5 · Filled in", "Check-in steps"),
    ("ci-k0", "/simulator/check-in/key", "Check-in 6 · Room key", "Check-in steps"),
    ("ci-k1", "/simulator/check-in/key-encoded", "Check-in 6 · Key encoded", "Check-in steps"),
    ("ci-z0", "/simulator/check-in/review", "Check-in 7 · Review and complete", "Check-in steps"),
    ("ci-z1", "/simulator/check-in/complete", "Check-in complete", "Check-in steps"),
    # Assessment and certificates
    ("25-assessment-overview", "/assessment/ready", "Assessment overview · Ready to start", "Assessment & certificates"),
    ("26-knowledge-assessment", "/assessment/knowledge", "Knowledge assessment", "Assessment & certificates"),
    ("27-practical-assessment", "/assessment/practical", "Practical assessment", "Assessment & certificates"),
    ("28-assessment-passed", "/assessment/passed", "Assessment passed", "Assessment & certificates"),
    ("29-assessment-not-passed", "/assessment/not-passed", "Assessment not passed", "Assessment & certificates"),
    ("33-certificate-view", "/certificates/view", "Certificate view", "Assessment & certificates"),
] + [
    (f"q{n:02d}", f"/assessment/knowledge/{n}", f"Question {n}", "Quiz") for n in range(1, 19)
] + [
    # Account and support
    ("35b-edit-profile", "/profile/edit", "Edit profile", "Account & support"),
    ("36-settings", "/settings", "Settings", "Account & support"),
    ("37-help-and-support", "/help", "Help and support", "Account & support"),
    ("38-academic-references", "/references", "Academic references", "Account & support"),
    # States
    ("t01-login-validation-errors", "/states/login-validation-errors", "Login – validation errors", "States"),
    ("t02-login-invalid-credentials", "/states/login-invalid-credentials", "Login – invalid credentials", "States"),
    ("t03-register-validation-errors", "/states/register-validation-errors", "Register – validation errors", "States"),
    ("t08-new-reservation-date-conflict", "/states/reservation-date-conflict", "New reservation – date conflict", "States"),
    ("t09-check-in-room-not-ready", "/states/check-in-room-not-ready", "Check-in – room not ready", "States"),
    ("t10-check-in-reservation-not-found", "/states/check-in-not-found", "Check-in – reservation not found", "States"),
    ("t11-check-out-wrong-room-status", "/simulator/check-out/room-status", "Check-out – set room status", "Hotel simulator"),
    ("t12-activity-results-not-passed", "/states/activity-not-passed", "Activity results – not passed", "States"),
    ("t13-verify-valid-certificate", "/verify/valid", "Verify – valid certificate", "States"),
    ("t14-verify-certificate-not-found", "/verify/not-found", "Verify – certificate not found", "States"),
    ("t15-empty-state-no-reservation", "/states/no-reservation", "Empty state – no reservation", "States"),
    ("t16-dialog-cancel-reservation", "/simulator/reservations/cancel", "Dialog – cancel reservation", "States"),
    ("t17-dialog-claim-certificate", "/certificates/claim", "Dialog – claim certificate", "States"),
    ("t18-dialog-log-out", "/logout", "Dialog – log out", "States"),
    ("t19-success-toast-lesson-complete", "/states/section-complete", "Success toast – section complete", "States"),
    ("t20-loading-screen", "/states/loading", "Loading screen", "States"),
    ("t21-course-catalog-no-results", "/courses/no-results", "Course catalog – no results", "States"),
    ("t22-night-audit-answer-not-correct", "/states/night-audit-not-correct", "Night audit – answer not correct", "States"),
    ("t23-profile-updated", "/profile/updated", "Profile – changes saved", "States"),
    ("t24-edit-profile-errors", "/profile/edit/errors", "Edit profile – validation errors", "States"),
    # Foundations
    ("f01-design-system", "/design-system", "Design system", "Foundations"),
    ("f02-information-architecture", "/architecture", "Information architecture", "Foundations"),
    ("f03-user-flows", "/user-flows", "User flows", "Foundations"),
]

PROGRESS = ["fresh", "halfway", "completed", "issued"]
PROGRESS_LABEL = {"fresh": "Fresh account", "halfway": "Halfway", "completed": "Completed (ready to claim)",
                  "issued": "Certificate issued"}

# Screens that show the student's progress: route, title, group, one artboard per progress state.
STATEFUL = [
    ("/dashboard", "Student dashboard", "Learning",
     ["t04-dashboard-new-student", "05-student-dashboard", "05-student-dashboard-completed", "05-student-dashboard-issued"]),
    ("/course", "Course overview", "Learning",
     ["06-course-overview-fresh", "06-course-overview", "06-course-overview-completed", "06-course-overview-issued"]),
    ("/course/lesson-1", "Lesson 1 · Hotel Reservation Management", "Learning",
     ["07-topic-1-reservations-fresh", "07-topic-1-reservations", "07-topic-1-reservations-completed", "07-topic-1-reservations-issued"]),
    ("/course/lesson-2", "Lesson 2 · Guest Reception Services", "Learning",
     ["08-topic-2-reception-fresh", "08-topic-2-reception", "08-topic-2-reception-completed", "08-topic-2-reception-issued"]),
    ("/course/lesson-3", "Lesson 3 · Night Audit and Reports", "Learning",
     ["08b-topic-3-night-audit-fresh", "08b-topic-3-night-audit", "08b-topic-3-night-audit-completed", "08b-topic-3-night-audit-issued"]),
    ("/assessment", "Assessment overview", "Assessment & certificates",
     ["25-assessment-overview-fresh", "t05-assessment-locked", "25-assessment-overview-completed", "25-assessment-overview-issued"]),
    ("/certificates", "My certificates", "Assessment & certificates",
     ["32-my-certificates-fresh", "t06-certificate-locked", "t07-certificate-ready-to-claim", "32-my-certificates"]),
    ("/profile", "Profile · Overview", "Account & support",
     ["35-profile-fresh", "35-profile-halfway", "35-profile-completed", "35-profile"]),
    ("/profile/progress", "Profile · Progress", "Account & support",
     ["30-my-progress-fresh", "30-my-progress-halfway", "30-my-progress-completed", "30-my-progress"]),
    ("/profile/achievements", "Profile · Achievements", "Account & support",
     ["31-achievements-fresh", "31-achievements-halfway", "31-achievements-completed", "31-achievements"]),
    ("/notifications", "Notifications", "Account & support",
     ["39-notifications-fresh", "39-notifications-halfway", "39-notifications-completed", "39-notifications"]),
]
# Artboard -> (route, progress state) for every state variant.
VARIANT = {sid: (route, st) for route, _, _, sids in STATEFUL for sid, st in zip(sids, PROGRESS)}

# Screens whose links set the progress state (?state=) instead of keeping the stored one:
# every state variant, the screens that belong to one state, and the points in the journey
# where the state changes (logging in, onboarding a new account, passing the assessment).
SETS_STATE = set(VARIANT) | {
    "t17-dialog-claim-certificate", "t18-dialog-log-out", "33-certificate-view", "t23-profile-updated",
    "28-assessment-passed", "02-login", "04-onboarding", "onb-2", "onb-3", "onb-4", "onb-5",
}

# Old state URLs now open the shared screen in that state (see next.config.ts).
OLD_STATE_URLS = {
    "/states/dashboard-new-student": "/dashboard?state=fresh",
    "/states/assessment-locked": "/assessment?state=halfway",
    "/states/certificate-locked": "/certificates?state=halfway",
    "/states/certificate-ready": "/certificates?state=completed",
}

ROUTE = {sid: route for sid, route, _, _ in SCREENS}
ROUTE.update({sid: route for sid, (route, _) in VARIANT.items()})
ROUTE["quiz"] = "/assessment/knowledge/1"

# data-go keys used by the canvas prototype -> artboard
GO = {
    "landing": "Main", "catalog": "c01-01b-course-catalog", "login": "02-login",
    "register": "03-register", "onboarding": "04-onboarding", "verify": "34-verify-certificate",
    "dashboard": "05-student-dashboard", "course": "06-course-overview",
    "topic-1": "07-topic-1-reservations", "topic-2": "08-topic-2-reception", "topic-3": "08b-topic-3-night-audit",
    "lesson-1": "09-lesson-1-1-hotel-room-types", "lesson-2": "10-lesson-1-2-processing-guest-reservations",
    "lesson-3": "11-lesson-1-3-managing-modifying-and", "lesson-4": "12-lesson-2-1-guest-registration-and",
    "lesson-5": "13-lesson-2-2-managing-guest-requests", "lesson-6": "14-lesson-2-3-guest-check-out-procedures",
    "lesson-7": "14a-lesson-3-1-room-status-reconciliation", "lesson-8": "14b-lesson-3-2-no-shows-and-end-of-day",
    "lesson-9": "14c-lesson-3-3-daily-occupancy-report",
    "simulator": "15-simulator-dashboard", "sim-rooms": "16-room-selection", "sim-new-res": "17-new-reservation",
    "sim-confirm": "18-reservation-confirmation", "sim-reservations": "19-manage-reservations",
    "sim-modify": "20-modify-cancel-reservation", "sim-checkin": "ci-w0",
    "sim-guest-services": "22-guest-requests-complaints", "sim-checkout": "23-guest-check-out",
    "sim-night-audit": "23a-night-audit-desk", "sim-arrivals-review": "23c-end-of-day-arrivals-review",
    "sim-night-report": "23d-night-shift-report", "night-audit-results": "23e-night-audit-results", "activity-results": "24-activity-results",
    "assessment": "25-assessment-overview", "knowledge-test": "q01", "practical-test": "27-practical-assessment",
    "assessment-passed": "28-assessment-passed", "assessment-failed": "29-assessment-not-passed",
    "progress": "30-my-progress", "achievements": "31-achievements", "certificates": "32-my-certificates",
    "certificate": "33-certificate-view", "profile": "35-profile", "profile-edit": "35b-edit-profile",
    "notifications": "39-notifications", "account-settings": "36-settings",
    "help": "37-help-and-support", "references": "38-academic-references",
    "design-system": "f01-design-system", "architecture": "f02-information-architecture",
    "user-flow": "f03-user-flows",
}
GO["assessment"] = "t05-assessment-locked"  # /assessment, in the stored progress state
GO_ROUTE = {k: ROUTE[v] for k, v in GO.items()}
GO_ROUTE["gallery"] = "/screens"

unknown_links = set()

# data-act buttons that the prototype makes clickable even though the canvas shows them disabled
ENABLE_ACTS = ["modRes", "cancelRes", "modSave", "modReset", "gsResolve", "naCheck", "arCheck", "srCheck", "prefSave"]


current_sid = ""  # the artboard being converted (rewrite_tag reads it)


def link_target(sid: str) -> str:
    """App route for a link to an artboard. A state variant gets ?state= when the linking screen sets the state."""
    if sid in VARIANT and current_sid in SETS_STATE:
        route, st = VARIANT[sid]
        return f"{route}?state={st}"
    return ROUTE[sid]


def switcher(m: re.Match) -> str:
    """The canvas's demo-progress component as plain links (Prototype keeps the chosen state)."""
    a = dict(re.findall(r'([\w-]+)="([^"]*)"', m.group(0)))
    cur = a["current"]
    items = []
    for st, label in (("fresh", "Fresh"), ("halfway", "Halfway"), ("completed", "Completed")):
        route = VARIANT[a[f"{st}-href"][: -len(".dc.html")]][0]
        href = f"{route}?state={st}"
        if st == cur:
            items.append(f'<li><span class="dp-pill on" aria-current="true">{label}</span></li>')
        elif st == "completed" and cur == "issued":
            items.append(f'<li><a class="dp-pill on" href="{href}" title="Back to before the certificate was claimed">{label}</a></li>')
        else:
            items.append(f'<li><a class="dp-pill" href="{href}">{label}</a></li>')
    note = '<span class="dp-note">Showing: certificate issued</span>' if cur == "issued" else ""
    return ('<nav class="demo-progress" aria-label="Demo progress (prototype control)">'
            '<span class="dp-label">Demo progress (prototype control)</span>'
            f'<ul class="dp-pills">{"".join(items)}</ul>{note}</nav>')


def rewrite_tag(m: re.Match) -> str:
    tag = m.group(0)
    href = re.search(r'\shref="([^"]*)"', tag)
    go = re.search(r'\sdata-go="([^"]*)"', tag)
    if href:
        val = href.group(1)
        page, _, frag = val.partition("#")
        if page.endswith(".dc.html"):
            sid = page[: -len(".dc.html")]
            if sid in ROUTE:
                new = link_target(sid) + (f"#{frag}" if frag else "")
                return tag.replace(href.group(0), f' href="{new}"')
            unknown_links.add(val)
        elif val in ("#", "") and go and go.group(1) in GO_ROUTE:
            return tag.replace(href.group(0), f' href="{GO_ROUTE[go.group(1)]}"')
    elif go and go.group(1) in GO_ROUTE and tag.startswith("<a"):
        return tag[:-1] + f' href="{GO_ROUTE[go.group(1)]}">'
    elif go and go.group(1) in GO_ROUTE and "data-href=" not in tag and not tag.startswith("<button"):
        # role="link" boxes (e.g. the information architecture diagram): Prototype follows data-href
        return tag[:-1] + f' data-href="{GO_ROUTE[go.group(1)]}">'
    return tag


def convert(sid: str) -> str:
    global current_sid
    current_sid = sid
    s = (SRC / f"{sid}.dc.html").read_text(encoding="utf-8")
    body = s[s.index("</helmet>") + len("</helmet>"): s.index("</x-dc>")].strip()
    # Artboard frame -> plain screen root; drop the canvas-only zoom wrappers.
    body = re.sub(r'^<div class="lx-(?:frame|fixed)" style="[^"]*">', '<div class="lx-frame">', body)
    body = re.sub(r'\sstyle="zoom:\s*[0-9.]+;?"', "", body)
    body = re.sub(r'<dc-import name="demo-progress"[^>]*></dc-import>', switcher, body)
    # Links between artboards -> app routes.
    body = re.sub(r"<a\b[^>]*>", rewrite_tag, body)
    body = re.sub(r"<(?:div|span|button|li)\b[^>]*\sdata-go=\"[^\"]*\"[^>]*>", rewrite_tag, body)
    # Controls the canvas drew as disabled-until-ready stay clickable in the prototype.
    for attr in (r'\sdisabled=""', r'\saria-disabled="true"'):
        body = re.sub(
            r'(<button\b[^>]*data-act="(?:%s)"[^>]*?)%s' % ("|".join(ENABLE_ACTS), attr), r"\1", body
        )
    return body


def write_html(sid: str) -> None:
    (OUT_HTML / f"{sid}.ts").write_text(
        f"// Generated by scripts/import-screens.py from design-source/{sid}.dc.html — do not edit by hand.\n"
        f"const html = {json.dumps(convert(sid), ensure_ascii=False)};\nexport default html;\n",
        encoding="utf-8",
    )


def route_dir(route: str) -> Path:
    return APP if route == "/" else APP / route.strip("/")


def main() -> None:
    OUT_HTML.mkdir(parents=True, exist_ok=True)
    seen = set()
    registry = []
    for sid, route, title, group in SCREENS:
        assert route not in seen, route
        seen.add(route)
        write_html(sid)
        d = route_dir(route)
        d.mkdir(parents=True, exist_ok=True)
        (d / "page.tsx").write_text(
            f'import type {{ Metadata }} from "next";\n'
            f'import Screen from "@/components/Screen";\n'
            f'import html from "@/screens/html/{sid}";\n\n'
            f"export const metadata: Metadata = {{ title: {json.dumps(title)} }};\n\n"
            f"export default function Page() {{\n  return <Screen html={{html}} />;\n}}\n",
            encoding="utf-8",
        )
        registry.append({"id": sid, "route": route, "title": title, "group": group, "state": None})
    for route, title, group, sids in STATEFUL:
        assert route not in seen, route
        seen.add(route)
        names = []
        for sid, st in zip(sids, PROGRESS):
            write_html(sid)
            names.append(f"{st} from \"@/screens/html/{sid}\"")
            registry.append({"id": sid, "route": f"{route}?state={st}", "title": title, "group": group, "state": st})
        imports = "".join(f"import {n};\n" for n in names)
        d = route_dir(route)
        d.mkdir(parents=True, exist_ok=True)
        (d / "page.tsx").write_text(
            f'import type {{ Metadata }} from "next";\n'
            f'import StateScreen from "@/components/StateScreen";\n'
            f"{imports}\n"
            f"export const metadata: Metadata = {{ title: {json.dumps(title)} }};\n\n"
            f"/** One screen, four progress states: StateScreen shows the stored state, or ?state=. */\n"
            f"export default function Page() {{\n"
            f"  return <StateScreen variants={{{{ fresh, halfway, completed, issued }}}} />;\n}}\n",
            encoding="utf-8",
        )
    (ROOT / "src" / "screens" / "registry.ts").write_text(
        "// Generated by scripts/import-screens.py — do not edit by hand.\n"
        "export type Progress = \"fresh\" | \"halfway\" | \"completed\" | \"issued\";\n"
        "export type ScreenEntry = { id: string; route: string; title: string; group: string; state: Progress | null };\n\n"
        f"export const progressLabels: Record<Progress, string> = {json.dumps(PROGRESS_LABEL, ensure_ascii=False)};\n\n"
        f"export const screens: ScreenEntry[] = {json.dumps(registry, indent=2, ensure_ascii=False)};\n\n"
        f"/** Old URLs of the progress states, now one route each with ?state= (used by next.config.ts). */\n"
        f"export const oldStateUrls: Record<string, string> = {json.dumps(OLD_STATE_URLS, indent=2)};\n",
        encoding="utf-8",
    )
    # Generated pages of the old state URLs: they redirect now (next.config.ts), so remove them.
    for old in OLD_STATE_URLS:
        page = route_dir(old) / "page.tsx"
        if page.exists() and 'import Screen from "@/components/Screen"' in page.read_text(encoding="utf-8"):
            page.unlink()
            if not any(page.parent.iterdir()):
                page.parent.rmdir()
    print(f"Wrote {len(SCREENS)} screens and {len(STATEFUL)} screens with progress states ({len(VARIANT)} variants).")
    if unknown_links:
        print("Links to artboards that are not imported:", sorted(unknown_links))


if __name__ == "__main__":
    main()
