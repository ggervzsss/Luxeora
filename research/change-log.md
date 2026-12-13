# Luxeora change log

Changes made after reviewing the prototype against the HCI 2 lessons
(WCAG POUR, Nielsen's heuristics, Norman's principles). Each change is on
the Claude Design canvas (master) and the Next.js prototype.

## Round 1 — Accessibility audit (Dec 12, 2026)

Source: an automated contrast/heading/label check of every screen, plus a
manual review. Not user research.

| # | Problem found | Principle | Change |
|---|---|---|---|
| 1 | Grey secondary text (#64748B) fell below 4.5:1 on tinted panels (4.2–4.48) | WCAG Perceivable (1.4.3) | Secondary text darkened to #5B6B80 (4.8–5.4:1); design-system swatch updated |
| 2 | White text on green "done" badges was 3.3:1 | WCAG Perceivable | Badges use the darker green #15803D (5.0:1) |
| 3 | White initials on grey chat avatars were 3.5:1 | WCAG Perceivable | Avatar grey darkened to #64748B (4.8:1) |
| 4 | Gold "Training simulation" label on the dark simulator bar was 4.48:1 | WCAG Perceivable | Lighter gold #D2B072 (5.3:1) |
| 5 | Pale text on the teal landing-page call to action was 4.3:1 | WCAG Perceivable | Text is now white (4.9:1) |
| 6 | 51 screens had two main headings (h1); 30 skipped heading levels | WCAG Perceivable (1.3.1), Robust | One h1 per screen (the top-bar title); content headings re-levelled; looks unchanged |
| 7 | Sample reservation form in Section 1.2 had labels not tied to fields | WCAG Perceivable/Robust | Labels linked to their fields |
| 8 | Check-in checklists didn't announce ticked/unticked to screen readers | WCAG Robust; Norman: feedback | Checklist items now report their checked state |
| 9 | Settings had Larger text / Higher contrast / Reduce motion / Underline links switches that did nothing | Norman: visibility & feedback; Nielsen #1 | Switches now work instantly and are remembered across pages |
| 10 | Mid-course (44%) screens linked "Assessment" and "My certificates" to the finished-course versions (100%), so progress jumped | Nielsen #4 consistency; #1 visibility of status | Before the course is finished, these links open the "Assessment locked" and "Certificate locked" screens |
| 11 | "No reservation to show" screen had no heading | WCAG Perceivable | Message is now the screen heading |

## Round 2 — Found while testing (Dec 12, 2026)

| # | Problem found | Principle | Change |
|---|---|---|---|
| 12 | Night audit "Check answer" did nothing when pressed | Norman: feedback; Nielsen #1 visibility of status | Button now works and tells you right away whether your answer is correct and why (prototype behaviour only; screen design unchanged) |
| 13 | Night audit activities 3.2 and 3.3 had "Start" buttons that went nowhere, and 3.1 had no results screen, so the flow stopped halfway | Nielsen #1 visibility of status, #3 user control; Norman: feedback, mapping | Added three screens on desktop, tablet and phone: **End-of-Day Arrivals Review** (3.2, one booking decision), **Night Shift Report** (3.3, one occupancy question) and **Night Audit Results** (3.1 results, same layout as the Virtual Reception Desk results). "Start" now opens 3.2 and 3.3. A correct answer in 3.1 opens the results; 3.2 and 3.3 explain each answer. All hotel data is fictional. |

## Round 3 — Profile, notifications and simulator (Dec 12–13, 2026)

Requested changes to the information architecture. Not user research.

| # | Change requested | Principle | Change |
|---|---|---|---|
| 14 | Achievements and My Progress were separate sidebar items, away from the student's own profile | Nielsen #8 aesthetic and minimalist design; IA grouping | Both moved into **My Profile** as tabs (Overview · Progress · Achievements). The sidebar now lists 9 items instead of 11; the sidebar progress card links to the Progress tab |
| 15 | Hotel Simulator looked like any other menu item | Norman: signifiers; visual hierarchy | Simulator gets its own highlighted sidebar card with a gold "Exclusive feature" tag |
| 16 | The bell and "Edit profile" did nothing | Norman: feedback; Nielsen #1, #3 user control | Added **Notifications** (filter all/unread, mark all as read) and **Edit profile** (with "changes saved" and "fix the errors" states) on desktop, tablet and phone. The bell opens Notifications from every screen |
| 17 | On tablet and phone the open menu had no backdrop and the header name was cut off | Nielsen #4 consistency; Norman: feedback | App now matches the canvas: the page behind the open menu is dimmed and tapping it closes the menu; the header shows only the avatar below 960 px |

## Round 4 — Progress states (Dec 13, 2026)

Requested change. Found by reviewing the screens against the lessons, not by
user research. The progress figures on screen are sample content reused from
existing screens (Halfway 44% · 4 of 9, Completed 100% · 9 of 9 · 93%, Fresh 0).

| # | Problem found | Principle | Change |
|---|---|---|---|
| 18 | Every screen showed one moment in the course (44%), so a reviewer couldn't see what a new student or a finished student sees, and some links jumped between mid-course and finished screens | Nielsen #1 visibility of system status, #4 consistency and standards | Three progress states, **Fresh**, **Halfway** and **Completed**, plus **Certificate issued** after claiming. The 11 screens that show progress (dashboard, course overview, the three lessons, assessment, certificates, profile overview, progress, achievements, notifications), and the tablet/phone menu, each exist in every state. Links on these screens stay in the same state |
| 19 | Shared screens (sections, activities, settings, help) showed a fixed 44% in the sidebar card and a fixed bell count, which contradicted the Fresh and Completed screens | Nielsen #4 consistency; Norman: conceptual model | Shared screens show a neutral "Course progress · View my progress" card and a bell without a count. Section outlines are numbered 1–3 instead of ticked, and "activity passed", "Best score" and the hero status tag were removed. "Practise again" now reads "Start Interactive Activity" |
| 20 | There was no way to move between states while demonstrating the prototype | Nielsen #3 user control and freedom, #1 visibility of system status; WCAG 2.5.8 target size, 2.4.7 focus visible | A "Demo progress (prototype control)" switcher at the bottom of every state screen, in the page flow (not floating). It jumps to the same screen in another state; the current state is highlighted and marked for screen readers. Options are at least 44 px tall and keyboard-operable with a visible focus ring |
| 21 | Finishing Section 3.1 gave no route to the final assessment | Nielsen #1 visibility of status; Norman: mapping | Night Audit Results now has a "Finished every section?" note with a link to the final assessment |

In Penpot each state has its own row of boards ("Progress · Fresh account",
"Progress · Halfway", "Progress · Completed (ready to claim)", "Progress ·
Certificate issued") and three new flows: Fresh account, Halfway, Completed.
In the Next.js app the state is kept in the browser and can be set with
`?state=fresh|halfway|completed|issued`.
