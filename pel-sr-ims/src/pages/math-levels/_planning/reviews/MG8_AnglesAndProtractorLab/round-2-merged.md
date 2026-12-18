# MG8 Angles & Protractor: round 2 merged fix list (2026-12-17)

Sources: `round-2-curriculum.md` (0 Blocker, 2 Major, 9 Minor, 4 Polish) and `round-2-english.md`
(0 Blocker, 1 Major, 10 Minor, 2 Polish). Mr. Lee away: **[lead call]** items are easy to undo.
E1-01 ("Right!" for a right No) stays open for Mr. Lee.

| ID(s) | Sev | Problem | Decision | Agreed change |
|---|---|---|---|---|
| C2-01 + E2 note | Major | U1 Check Q1 "A quarter turn is ☐°." — its Look here plays "…A quarter turn is 90°." (`AnglesAreTurns.tsx:190`) | Fix | Point Q1 at a Watch step with no number (e.g. the turn shown, not named); check every Check part's Look here target never states that part's answer |
| C2-02 + E2-35 | Major | U1 "In between": "Yes! 335° is between 270° and 360°." prints the next box's answer (≈1 in 3) (`AnglesAreTurns.tsx:467–471`) | Fix | Praise names the range without the angle's size |
| C2-07 | Minor | C1-06 fix hides every earlier Watch step card (lab CSS), against the shared player's design (nothing disappears); Look here shows one step alone | Fix [lead call] | Undo the hide. Instead reserve the Watch's full final height from the start (steps appear in place inside a box already as tall as the finished list), so nothing below moves AND every step stays visible. Lab-local only; re-measure 0 px movement at both sizes |
| C2-03 (C1-05 rest) | Minor | Check protractors still 492 px (404 px in landscape with the follow-up column; U2 Q3 tool ~500 px) | Fix | Check protractors the same size as Practice/Test (≥ 4 px per degree at 820 and 1180 wide); follow-up column goes below the picture if needed |
| C2-04 + E2-36 + E2-42 | Minor | generic miss lines ("Not yet. Look at the diagram", shared em-dash fill-in line, "Not that one. Look again.", center-mark nudge for tens/small-mark slips); a reason that states this box's and the next box's answers | Fix | Lab-local diagnose lines for each named slip (report list); reasons never print an answer (this box or a later one). Log the shared em-dash line for Stage 6 |
| C2-05 | Minor | Look here for 3 U3 Check follow-ups opens a step that doesn't teach them | Fix | Point each at the step that teaches it (add a step if none) |
| C2-06 | Minor | U1 clock-story hint picture isn't a clock (counter-clockwise, random start) | Fix | Hint uses the clock (from 12, clockwise) |
| C2-08 | Minor | "Right and straight" follow-up answers 2 (47%) / 4 (38%); one version prints 180 as its own answer | Fix | Spread answers; never print the answer |
| C2-09 | Minor | Sam right in "Find n": "Yes!" prints the equation box numbers incl. the hidden 90/180 | Fix | Praise without the numbers asked next |
| C2-10 | Minor | landscape Practice: one column + iPad keyboard could push the protractor off screen | Fix | Keep the picture beside the boxes in landscape (or scroll the box into view without moving the protractor); can't verify the real keyboard — note it |
| C2-11 | Minor | U3 Check Q3 at 1180×820: protractor start covers part of "+1°" | Fix | Start position clear of the buttons |
| C2-12..15 | Polish | landscape off-center; Jo lines settle "Which numbers did Jo read?"; U3 Q2 replay dot without letter + repeated question numbers; unknown part color = part 1, whole label on a ray | Fix | As the report says |
| E2-37 | Minor | "dot A make" read "dot uh make" | Fix | Lab-local rewording ("What angle does the ray to dot A make…" or put the verb before the letter); don't edit the shared speech list |
| E2-38 … E2-46 (all other E2 Minor/Polish: "did it open" needs "in all"/door to 160°, Watch speaks each equation twice, first-miss-before-Watch example without "In this example" (shared: log), straight-angle question with no picture, U4 Check story/step on one line + 6 sentences, U1 Test Q4 wording never practiced, vocabulary "equation"/"slanted", leftovers) | Minor/Polish | | Fix | As the report says; shared-only causes logged for Stage 6 |
| E2 note: tab bar scrolls sideways at 820 (Unit 4 tab hidden) | Minor | | Fix | Lab-local: wrap or shorten unit tab labels so all 4 show at 820 |
| E2-47 / reasons spoken twice | — | | Skip | Dev-only (React StrictMode), per the curriculum checker |
