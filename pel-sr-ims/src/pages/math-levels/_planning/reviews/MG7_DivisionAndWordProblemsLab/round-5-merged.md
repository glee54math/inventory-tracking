# MG7 Division & Word Problems: round 5 merged fix list

- **Lab:** MG7 Division & Word Problems · **Round:** 5 (re-review) · **Date:** 2026-12-09
- **Inputs:** `round-5-curriculum.md` (0 Blocker, 1 Major, 8 Minor, 1 Polish; round 4: 26 Fixed, 5 Fixed with a new problem), `round-5-english.md` (0 Blocker, 1 Major, 2 Minor, 3 Polish groups; round 4: 16 Fixed, 1 with a new problem)
- **Ask-user items:** Mr. Lee is away; decided from the saved rules and the checkers' recommendations, marked **Decided (review)** for the summary.
- **Counts after merging:** 17 items: Fix 17, Skip 0.

## Fix list

| ID(s) | Sev. | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| C5-01 | Major | `dwLogic.ts:181–184` `groupsFrame`; `FactFluency.tsx:148` (Check Q1) | The word after a blank follows its answer ("☐ group of" = 1): gives away the take-away in 100% of "Think in tens" draws and a count-on of 1 in about a third of "5 groups and more" draws, Tests included. | **Decided (review): A** (reverses part of E4-43) | After a blank, always write "groups" ("☐ groups of 4"). Keep "1 group" only after a printed 1 (Watch, show-its, printed lines). Re-run: no word next to a blank depends on its answer. (Rule question for Stage 6: "grammar wins over hiding a hint" has this exception.) |
| E5-58 | Major | `FactFluencyTest.tsx:32`, `dwLogic.ts:179` | Test prompt "Start from a fact you know" + the start number (5 or 10) as a blank → several true fillings (6 + 2 = 8, 4 + 4 = 8), only 5, 3, 8 accepted. 37% of Unit 3 Test, 39% of Module sittings. Caused by E4-44. | **Decided (review): A** | On Tests, the start number (5 or 10) is never a blank (printed); the count-on/take-away and the total stay blanks; the third blank (if any) can only be C. Practice keeps its step-1 "5 × C = ☐" so the start is known there. Check the same for Check Q1/Q4. |
| C5-02 | Minor | `WhatDivisionMeans.tsx:108, 117–127` (Check Q2 part 3) | "How many cookies are on 2 plates?" right after the picture printed 12 over plate 2. | Fix | "How many cookies are on 4 plates?" (24); nudge "Each plate has 6. 6, 12, 18, then one more 6." Keep the "18" reason ("That is all 3 plates. Add one more plate."). |
| C5-03 + E5-63 a | Minor | `WhatDivisionMeans.tsx:480–486` ("Two stories" Story B) | Story B prints "the same equation: 30 ÷ 6 = ☐" under Story A's answer → copy. | Fix | Story B: "Story B: put 6 in each jar. How many jars?"; hint "Fill a jar with 6. Then the next. Count the jars."; the show-it adds "Story B has the same equation: 30 ÷ 6." Wrap-up unchanged. |
| C5-04 | Minor | `FactFluency.tsx:356` | Tab title "Square facts (7 groups of 7)" prints the 49 ÷ 7 answer. | Fix | "Square facts (5 groups of 5)" (5 is never drawn) or just "Square facts"; also the Watch tab if it repeats it. |
| C5-05 | Minor | `FactFluencyTest.tsx:90–105`, `dwKit.tsx:232–261` | Module "one more row" Yes/No is Yes 38% (redraws reshuffle). | Fix | Draw each Yes/No once per sitting (not per redraw). Re-run: every Yes/No slot 40–60% in every Test. |
| C5-06 | Minor | `WhatDivisionMeansTest.tsx:41–48, 128` | Unit 1 Test hard share answers 10 in 57% (drawn last, pool used up). | Fix | Draw the narrow-pool slot first (keep display order), or widen "in each" to 2–9 (no picture there). Re-run: under 40%. |
| C5-07 | Minor | `UnknownFactor.tsx:322, 636` | Title "The total is missing" tells the student the decision the new sharing story tests. | Fix | Practice tab title "Find the missing number" (neutral); keep "The total is missing. Multiply." in Watch, Look here and hint. |
| C5-08 + E5-63 c | Minor | `FactFluency.tsx:282` (Check Q4) and its Look here | Q4 prints the take-away; Look here says "take away 1 group" when re-checks take 2. | Fix | Match Q1: box 2 "36 = 10 groups of 4 − ☐ groups of 4" (nudge "Count back by 4s from 40 to 36. Count the jumps."), box 3 the total groups, then "the other way". Look here line uses the drawn number ("take away groups"). |
| C5-09 | Minor | `FactFluency.tsx:430–433`, `FactFluencyTest.tsx:41–45` | ÷ 1 and 0 ÷ end on a "Check it" copy. | Fix | End after the first step (as squares do). Test slots become one-part. Keep answer spreads under the 40% line where the values allow. |
| E5-59 | Minor | `UnknownFactor.tsx:606–622` | Story draws of the missing total jump to "Now this one: ☐ ÷ 7 = 7" though the story's equation was never shown. | Fix | Step-1 explain: "The story is 42 ÷ 7 = 6." |
| E5-60 | Minor | `FactFluency.tsx:447–450`, `dwScenes.tsx:787–790` | Header "56 = ? groups of 7" is read "56 equals what number groups of 7". | Fix | Spoken version "56 equals how many groups of 7?" |
| C5-10 | Polish | `lab-base.css:1616–1621`, `StepProblem.tsx` | In landscape the layout snaps from one column back to two after the equation step. | Fix | One-column layout for the whole problem when any step has `layout: "equation"` (class on `.problem`). Re-measure 6 sizes with the rail. |
| E5-61 a–c | Polish | missing-total story, Watch caption | Tense / missing "equally"; "You know the jars"; two questions on one screen. | Fix | As written in `round-5-english.md` E5-61. |
| E5-62 | Polish | Check Q1 Two-Step | "Altogether means in all." comes after the question. | Fix | Put it first: "Altogether means in all. How many marbles are in the bags altogether?" |
| E5-63 b | Polish | (see English report) | "That is 63 ÷ 9." unclear "that". | Fix | As written in E5-63 b. |
| E-out-of-lane | Minor | `ModuleTest.tsx` | Module Test has no "Which equation tells the story?" item. | Fix | Swap one Unit 1 Module question for the Unit 1 Test's equation pick (keep 5 + 8 + 6 + 6 = 25). |

## Proposed rule and guideline changes (Stage 6)

- Curriculum §7 of `round-5-curriculum.md` (4 proposals).
- English proposals in `round-5-english.md`.
- New question for Mr. Lee: words right after a blank never depend on its answer ("☐ groups", even when the answer is 1), an exception to "grammar wins over hiding a hint". Grades 2+.
