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
