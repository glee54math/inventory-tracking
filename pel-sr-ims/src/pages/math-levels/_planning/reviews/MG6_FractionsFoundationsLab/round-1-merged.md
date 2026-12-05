# MG6 Fractions Foundations: round 1 merged fix list (2026-12-05)

Sources: `round-1-curriculum.md` (C1-xx: 0 Blocker, 10 Major, 16 Minor, 2 Polish) and `round-1-english.md`
(E1-xx: 1 Blocker, 6 Major, 18 Minor, 12 Polish). Mr. Lee is away, so every call below is **Claude's call
(you were away)**. Fix everything listed, using the checkers' suggested text unless a call below says otherwise.
Read both reports for the details, file:line and suggested text.

## Fix first (Blocker + Major)

| # | Findings | Fix (lead call where noted) |
|---|---|---|
| M1 | E1-01 + C1-05 "Sam says…" (Check Q3, Practice, Unit Test Q8–Q9, Module Q24) | Sam's claim names the **fractions** ("Sam says 1/3 is bigger than 1/2."), never a pictured piece. Draw same-size wholes in about 40% of Sam problems. In the other draws, sometimes the bigger fraction also looks bigger, so the picture cue is right 40–60% of the time. Sam is right 40–60% of the time. Add cover-count pairs 3 and 4 so no typed answer is above 40%. Mirror all of this in `samQuestion`. |
| M2 | C1-01 Unit 4 "Same point?" picture labels the point it asks about | Hide that point's fraction label while any step asks for its top/bottom number or its hops; show it once the step is done. Practice, Check Q3, Unit Test Q7. |
| M3 | C1-02 + E1-07 Unit 4 Now you try makes twelfths/sixteenths; right answer throws | **Lead call:** keep only cuts that stay inside 2, 3, 4, 6, 8 for the shown fraction (gray out the others, as the checker says). Fix the `many(12)` crash, so a right answer always gets feedback. |
| M4 | C1-03 Unit 2: never asks to place a given fraction | Add a Practice kind "Put 3/4 on the line" (tap the point after making the marks), a Check follow-up, and one Unit Test item plus a Module Test slot. Lines in 2, 3, 4, 6, 8. |
| M5 | C1-04 Practice wrong Yes/No tap shows nothing new | Every Practice Yes/No step plays its show-it after a wrong tap (same as the Check), per the two-button rule (same question stays, ✗ + show-it, answer again). Prefer the general fix in the lab's `geoSteps` use (choice step + pointing → play from→to). Do not edit `shared/anim/GeoCheck.tsx` unless the change is additive (new optional prop); log it in MG6_COORDINATION.md. |
| M6 | C1-06 Unit 5 "Same bottom number" only copies printed numbers (and Check Q1) | Make a typed step that needs thought, e.g. hide one count until the student counts the blue parts in the picture, or ask "How many more sixths?" after the sign. Check Q1 too. |
| M7 | C1-07 Tests repeat questions in one sitting | Zero repeats (an order swap counts). Use a per-sitting "used" set or disjoint pools in the lab's own code. The Place Value lab has a `distinct()` helper in `MG6/PlaceValueAndFluencyTo1000Lab/logic.ts` you may copy into this lab (don't import across labs). Re-run 100,000 sittings for each Unit Test and the Module Test and report the counts. |
| M8 | C1-08 Unit 3 Test bare "12 over 3 = ?" never practiced | Add a matching no-picture Practice draw (about half the draws of that kind), per "no-picture Test kinds need no-picture Practice draws". |
| M9 | C1-09 "8 fourths and 2 are the same point" is checked once, then dropped | Add a Practice kind and a Unit Test item (Yes/No or typed, on the line). |
| M10 | C1-11 + E1-14 Unit 3 "Write a whole number as a fraction": the story prints the answer | The story no longer prints the number of wholes in a way that can be copied twice. Ask from the picture. |
| M11 | E1-02 "top"/"bottom" for screen position (41 lines, Units 4–5) | Name bars and lines by what they show ("the bar in thirds", "the first bar", "the line in fourths"). |
| M12 | E1-03 Unit 1 Look here says bottom number first | It says "Top number first. Then the bottom number." |
| M13 | E1-04 Sign questions spoken "what number" | "4/6 ☐ 2/6. Which sign goes in the box?" Check that the voice reads ☐ as "box" (or `aria-label`), not "what number". |
| M14 | E1-05 Unit 5 words-only draws refer to a missing picture | Words-only draws never say "on top", "blue" or "the picture". Use the fraction names. |
| M15 | E1-06 "whole number" is never taught | One Unit 3 Watch caption: "Whole numbers are 0, 1, 2, 3 and so on." Spoken too. |

## Then (Minor)

Fix all of E1-08 to E1-25 and C1-12 to C1-26, using the checkers' text. Calls:
- **E1-18 story pool (lead call):** "garden" → "paper strip"; "board" → "cracker". Note both under "made these, tell me if wrong".
- **E1-25 vocabulary:** write `_planning/Grade-3/FractionsFoundationsLab/vocabulary.md` (words taught, words never used), following the Place Value lab's file.
- **C1-26 Key Ideas give away Check answers:** Key Ideas state the method, never an answer (memory rule).
- **C1-25 follow-up steps without Look here:** every Check step has a Look here.
- **C1-10:** add the Practice kind (cheap), even though it's Minor.
- The builder's blank screenshot `b0-u5-check-q1.png`: retake it as `r1f-u5-check-q1.png`. Keep the old one.

## Polish
Do E1 Polish items and C1-27/C1-28 only if each is a one-line change. C1-27: no colored stacked fractions on Tests (colors only in Explore/Check/Practice, memory rule) — **do this one**.

## Rule ideas (lead handles at wrap-up; the fixer doesn't edit rule files)
R1-01 to R1-04 (English), curriculum §7 items 1–5.

## Verification the fixer must report
- `npx tsc --noEmit -p tsconfig.app.json` (0 errors), eslint (0 errors), `npx vite build`, `node scripts/english-check.cjs --grade 3`.
- Brute force: every bucket, the Tests and the Module Test. Report 0 repeats per sitting (100,000 sittings), Yes/No split, no typed answer above 40%, no answer shown before it is asked, "Try one like it" never the same.
- Screenshots `screenshots/r1f-*.png` (keep them) of: Sam says (same-size and different-size), the Unit 4 Same point before/after, Now you try with grayed buttons, the Unit 2 place-a-fraction step, a Practice wrong Yes/No tap after the show-it, and Check Q1/Q4 of Unit 5. Sizes 820×1180, 1180×820, 1366×768.
