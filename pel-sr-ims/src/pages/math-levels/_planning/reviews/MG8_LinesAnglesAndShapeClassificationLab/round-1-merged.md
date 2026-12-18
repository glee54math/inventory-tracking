# MG8 Lines, Angles & Shape Classification: round 1 merged fix list (2026-12-17)

Sources: `round-1-curriculum.md` (0 Blocker, 11 Major, 13 Minor, 2 Polish) and `round-1-english.md`
(0 Blocker, 7 Major, 13 Minor, 4 Polish). Lab rebuilt today (`round-0-build.md`) from the look mockup's
Recommended options (Mr. Lee did not answer it). Mr. Lee is away: **[lead call]** items are decided
from the saved rules, are easy to undo, and are listed for him in the summary.

## Decisions on the "needs Mr. Lee" items

| Item | Lead call | Why (saved rule) |
|---|---|---|
| C1-01 right angles judged by eye | **Fix [lead call]:** the corner checker can be laid on any corner in Practice AND on Tests (tap a corner to lay it; no auto-answer), and near-right angles (76–80°, 100–104°) are only asked where the checker is available. On Tests the checker is a tool, not a hint. | `strands/geometry.md`: "check attributes with a tool, not by eye"; the lab's own Watch says "use the checker" |
| C1-09 missing-label tell (touches 8A) | **Fix [lead call]:** when side lengths are shown, label all 3 sides on every triangle (right triangles use whole-number sets like 3-4-5, 6-8-10, 5-12-13), and drop the Test prompt "The long side is not labeled". | A picture must not give away the answer (no-early-answer check) |
| C1-21 "draw angles" (4.G.1) not practiced | **Skip [lead call]:** Angles & Protractor's Draw an Angle unit practices drawing angles (3 draw-its on its Test); this lab comes first and names angle kinds. Note it in plan.md. | Avoid two labs drilling the same skill; noted for Mr. Lee |
| E1-01 "Right!" praise in a right-angle lab | **Keep Mr. Lee's rule ("Right!" for a right No) for now; reword the questions** so "right" never means two things in one line: "Is she right?" → "Do you agree with Mia?"; never "Right! She is not right." **Asked of Mr. Lee in the report** (also raised by the Angles & Protractor review). | His rule (feedback "Right!" for a right No, all grades) can only be changed by him |

## Fix list (both reports; the fixer reads each item's details in the source report)

| ID(s) | Sev | Problem | Decision | Agreed change |
|---|---|---|---|---|
| C1-01 | Major | right angles by eye | Fix [lead call] | Above |
| C1-02 | Major | follow-ups only repeat the Yes/No (perpendicular → 4 → "perpendicular", triangles by angles, U1 angle kinds, U2 Draw it, Tests) | Fix | Follow-ups ask something new (a count, a reason, a name, which corner), per Yes/No follow-up rule |
| C1-03 | Major | Test slots with the same answer every sitting (U4 Q8, U5 Q2, Q7, U5 follow-ups, Module Q21 follow-up, Q25) | Fix | Vary the answers across sittings; brute-force the answer spread |
| C1-04 | Major | typed answers that are nearly always the same (pairs always 2, right angles 4 in 78%, "0 right angles" 79%) | Fix | Vary the shapes so typed answers spread; keep ≥40% typed |
| C1-05 | Major | Yes/No outside 40–60% (trapezoid 67% Yes, "isosceles too?" always Yes, symmetry "many" 78% Yes) | Fix | Balance to 40–60% |
| C1-06 | Major | perpendicular sides in a shape are Test-only | Fix | Add to the Watch (one step), Practice kind, and a Check part if the Check covers it |
| C1-07 + E1-10 | Major | drawing a perpendicular through P never shown; same message for every miss (false for a parallel draw); "Copy the blue line's steps" / "up" wrong | Fix | Watch step that draws a perpendicular through P; diagnose parallel / slanted / not through P; hint wording without "steps"/"up" (English report wording) |
| C1-08 + E1-19 | Major | quadrilaterals have no grid; "Count the squares along each side" hint; equal sides judged by eye (also E1 note) | Fix | Equal sides shown with tick marks or the side strip (MG7 GeoStrip); hints name the tool, not grid squares |
| C1-09 | Major | label tell | Fix [lead call] | Above |
| C1-10 | Major | "acute triangle" draws 70.5% equilateral | Fix | Spread scalene / isosceles / equilateral acute triangles |
| C1-11 | Major | wrong Yes/No taps in Practice teach nothing (U5 hint picture = ask picture; generic "Not that one."; 2nd tap always wins) | Fix | Two-button wrong-tap rule: ✗ + the show-it plays (fold / checker), a reason line, answer again |
| E1-01 | Major | "Right!" vs right angle | Partly (reword questions) | Above |
| E1-02 | Major | "AB", "DA", "EF" sent to the voice unchanged | Fix | Make segment names speak as letters ("A B"). Prefer lab-local speech text; if `shared/tts/mathSpeech.ts` needs a rule, add a narrow one for 2–3 capital-letter names only, check that no other lab's spoken text changes except to improve, and list it |
| E1-04 | Major | "Close" = shut and near | Fix | Use "near" / "almost" for nearness; keep "close" only for the button |
| E1-09 | Major | "neither" never taught; "Neither parallel nor perpendicular" | Fix | Teach in a Watch step; grade-4 wording ("not parallel and not perpendicular") |
| E1-18 | Major | "At least how many pairs of parallel sides…" | Fix | Fill-in sentence per English report |
| builder note | Minor | Practice "Draw it" and U4 "Every?" show an empty dashed picture box; drawing grid squeezed (25 px targets) at 1180×820 | Fix | Add the lab-local "hide empty picture" rule Factors/Division use; give drawing kinds full width, ≥44 px targets |
| builder note | Minor | corner letter under the checker's ✓/✗ on hint/Show me pictures | Fix | Move the lab's corner letters further out (`kit.tsx:176`) |
| All other C1 Minor/Polish (C1-12..C1-26) | Minor/Polish | see report | Fix | As the report says, except C1-21 (Skip above) |
| All other E1 Minor/Polish ("a obtuse", "1 squares apart", BC "would meet AB", "the card" vs corner checker, "full name", "Picture folding it" vs "Fold it in your mind", …) | Minor/Polish | see report | Fix | As the report says |
| E1 note: plan says U3 Check Q4 is "scalene", code asks "equilateral" | Minor | | Fix | Make the plan match the code (or vice versa if the Check needs scalene coverage) |
| E1 note: shell comment says a right Check answer replays | Minor | | Fix | Current rule: only a right TAP replays; typed answers go on (check and fix the code if it differs) |

## Proposed rule / guideline changes (Stage 6)
- English report: 3 guideline lines (`grade-4.md`, `math-language-traps.md` §1, §8).
- Curriculum report: any proposed builder rules in `round-1-curriculum.md`.
