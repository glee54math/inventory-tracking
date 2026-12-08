# MG7 Multiplication Foundations: round 3 fixes (final round)

- **Lab:** MG7 Multiplication Foundations · **Round:** 3 (final) · **Date:** 2026-12-06 · **Fixer:** math-lab-fixer (run by the lead, Mr. Lee away)
- **Input:** `round-3-merged.md` (17 items + 1 lead's add L3-01; all Fix).

## Summary

**18 of 18 Fixed** (C3-02 and C3-09 with a small, noted difference from the wording of the change). 0 Partly fixed, 0 Needs decision, 0 Not fixed.

- No Check replay, show-it or next-box picture in Units 1–5 now shows a later box's answer (script `mg7r3/chk3.tsx`: 14 of 14 boxes clean; browser walk of every changed Check).
- Two-part Tests (shared engine, all labs): an empty part 1 can't be sent on, and a part-1 choice is final only on Next. Checked in the browser on MG7 Multiplication U5, MG6 Area U1 and MG7 Division U1.
- U5 Test even/odd: "even" 75% → **50%** in every slot; turned-order repeats 1.5% → **0%**.
- Every picture plan in the lab now starts on the frame before its action (L3-01), so Show me / show-its open before the move, with motion on.

## Items

| ID(s) | Status | What changed | Where |
|---|---|---|---|
| C3-01 U1 Q2 | Fixed | Show-it (and right-answer replay) plays one → fill ("2 bags. 5 in each bag."), stops before the skip count and "2 × 5". Show line "Watch: 5 in each bag. The bags come first." | `WhatMultiplicationMeans.tsx` MeansCheck Q2 |
| C3-01 U1 Q3 | Fixed (closest change) | The checker's version (skip count, then "4 × ☐ = 12") still ended the skip-count replay on "3 in each row / Skip count by 3s", so the order is turned: "We write 4 × ☐. How many dots in each row?" (3; asked on the row-count frame; replay count → group), then "Skip count by 3s: 3, 6, 9, ☐" (12; replay skip → total). No box after the skip count. | same, Q3 |
| C3-01 U2 Q1 | Fixed | Skip count first ("Skip count by 6s: 6, 12, ☐", replay ends at the skip frame), then "Which one fits the story?" (asked on the skip frame; show write → total). | `MultiplicationWordProblems.tsx` StoriesCheck Q1 |
| C3-01 U2 Q2 | Fixed | Show-it plays to "Each row is a group of 5" only; "4 × 5 = ☐" asked on `at.group` (no running count); its show skip → total. | same, Q2 |
| C3-01 U3 Q4 | Fixed | "Now do 4 × 2 first. 4 × 2 = ☐ rows" (own picture: `threeScene(4, { otherFirst })`) → "8 rows of 5 = ☐" → Yes/No last "Is that the same total as 4 × 10?" (why "Every dot is still there. 4 × 10 = 40 too."; praise "Yes! The same total either way."). | `PropertiesOfMultiplication.tsx` PropsCheck Q4 |
| C3-01 U4 Q4 | Fixed | Practice near-fact order: TypeCheck "6 × 7. Start with 5 rows. 5 × 7 = ☐" → "1 more row. 6 × 7 = 35 + 7 = ☐" → "Mia says 6 × 7 = 48. Is she right?" (No) → "Mia mixed it up. 48 is 6 × ☐". | `OneDigitFactsFluency.tsx` FactsCheck Q4 |
| C3-01 U5 Q2 | Fixed | Claim show-it plays ask → join, show line "Watch: 2 groups of 3. The left-overs pair up. Nothing is alone."; "2 × 3 = ☐" asked on join; "Is 6 even or odd?" shows join → result. | `PatternsInTheTable.tsx` PatternsCheck Q2 |
| C3-02 | Fixed (no ring) | "How many in all?" asked and hinted on the frame before the count: groups / size-first / add-or-multiply (multiply) on `at.fill`, rows on `at.group`; Show me plays skip → total. The step-1 pick's show-its no longer play to the `write` frame (it prints the running count): groups one → fill, rows group only. "Ring the first bag" was not possible: the dot pictures are whole-layer pieces a ring can't outline (the reason `PicPlan.hint` exists); the hint text already says "one bag at a time". `hintpic.tsx` re-run: the four U2 buckets are gone from the list (were 100 / 100 / 47 / 100%). | `MultiplicationWordProblems.tsx` `groupsStoryProblem`, `arrayStoryProblem`, `addOrMultiplyProblem` |
| C3-03 | Fixed | Shared engine. Part 1 of a two-part question: Next grayed out until every box has something (`partFilled`); Return on empty does nothing and shows "Type an answer first." ("Pick an answer first." for a choice). A part-1 choice tap only selects (new optional `pickOnly` on `StepInput`; `.choice.picked`, purple, `aria-pressed`); Next makes it final; the follow-up then locks part 1 as before. One-part questions unchanged. Logged in `MG7_COORDINATION.md` (Done) and `SHARED_FIXES_LOG.md`. | `shared/engine/UnitTest.tsx`, `shared/engine/StepProblem.tsx` (`StepInput`), `shared/styles/lab-base.css` |
| C3-04 | Fixed | U5 Test: the two even/odd slots are one odd (odd × odd from 3, 5, 7, 9) and one even (random which; `yesNoSlots`), so they never share a fact. Module slot: odd or even half each. `rep.tsx` (100,000 sittings): slots 50% / 50%, Module 50%; turned repeats 0%. | `PatternsInTheTableTest.tsx` (`drawKind`, `evenOddSlot`) |
| C3-05 | Fixed | `playOnMiss` on Add or multiply? (multiply: bags → fill "G bags. N in each bag."; add: b → notEq, stops before the sum) and on the picture draws' "Is T even or odd?" (pairs → result). "Which picture is G × N?": a wrong tap (or the hint) rings the G-bags picture with "G bags. G × N."; the product step shows that picture alone, and Show me skip counts its bags. | `MultiplicationWordProblems.tsx`; `PatternsInTheTable.tsx` `evenOddProblem`; `WhatMultiplicationMeans.tsx` `twoPicturesProblem`; `WhatMultiplicationMeansTest.tsx` `twoBagsPics(…, mark)` (additive) |
| C3-06 | Fixed | Both `ruleCheck` forms: the claim's show-it plays pairs → join; the product step asks on join, Show me join → result. | `PatternsInTheTable.tsx` `ruleCheckProblem` |
| C3-07 | Fixed | When the "1 more in each row" fact was already typed (9 × 9 → 10 × 9 = 90), the follow-up is "9 × 8 has 1 fewer in each row than 9 × 9. 9 × 8 = ☐" (hint "Take 9 away from 81."). `nm.tsx`: 3.0% → **0.0%**. | `OneDigitFactsFluency.tsx` `nearMissProblem` |
| C3-08 | Fixed | Rows path past 10 rows (a = 6, 7): hint "10 rows of 5 is 50. Then 2 more rows of 5."; Show me "10 rows of 5 is 50. 2 more rows of 5 is 10. 50 + 10 = 60."; picture "12 rows of 5. 10 rows of 5 is 50. 2 more rows: 50 + 10 = 60." The named path leaves out a = 2 (5/12 of the other draws keeps it near a third). | `PropertiesOfMultiplication.tsx` `threeNumsProblem`; `mfScenes.tsx` `threeScene` |
| C3-09 | Fixed (closest change) | New optional `digits` on `ninesScene`: a last frame rings each shown answer's two digits, caption "The digits add to 9." The digit step's help (`hint`) shows it and Show me plays to it. Rings sit around each answer cell (the digits are drawn as one cell). | `mfScenes.tsx` `ninesScene`; `PatternsInTheTable.tsx` `ninesProblem` |
| E3-43 | Fixed | "… 9 × 9 = 8☐. Type the missing digit." (Check Q4) and "… m × 9 = t☐. Type the missing digit." (Practice). 81 diagnose kept. | `PatternsInTheTable.tsx` |
| E3-44 | Fixed | Story "Think about every answer in one column of the times table." | `PatternsInTheTable.tsx` `ruleCheckProblem` |
| E3-45 | Fixed | Why for 0: "8 + 0 = 8, not 9. 8 + ☐ = 9." | `PatternsInTheTable.tsx` Check Q4 |
| E2-30 | Fixed | "How many cookies are on the new plates?" (`${t.prep}`). | `MultiplicationWordProblemsTest.tsx:123` |
| E3-46 | Fixed | Side-by-side (`full`) add scenes say "Put them together. That is adding: 4 + 7 = 11." (Watch "Two boxes" and Practice); a "more" story keeps "The 7 join the 4." Practice first caption "Two groups." | `mfScenes.tsx` `addScene`; `MultiplicationWordProblems.tsx` |
| E3-47 | Fixed | "Green: only 2 rows. The last row is missing." (Pink the same). | `mfScenes.tsx` `breakScene` |
| E3-48 | Fixed | Twins line updated; new "missing digit" row (Unit 5). | `_planning/Grade-3/MultiplicationFoundationsLab/vocabulary.md` |
| E3-49 | Fixed | Shared wrong-choice line → "Not that one. Look again." (early learners keep theirs). Logged. | `shared/engine/StepProblem.tsx` `check()` |
| L3-01 (lead's add, Division C3-37) | Fixed | Lab-local wrappers in `mfKit.tsx`: `checkPic`, `planVisual` and `hold` pass every plan through `leadIn`, which starts a plan whose `from` is after its ask frame one frame earlier (`max(ask, from − 1)`: the frame before the action). Every unit (1–6) imports them from `mfKit` instead of `StepCheck`; Unit 6's own `hold` uses `leadIn`. The shared player is unchanged. Of 150 plan literals, 52 already started at their ask frame; the other 98 now start one frame before their action (or were already before the ask frame). Stills stay stills only where nothing moves (a pick step's picture; the near-fact Yes/No on its total frame). Browser, motion on: U5 "The 9s" Show me opens on "The 9s column." then plays "Add 10: 54 + 10 = 64" (`r3_820x1180_leadin_u5nines_t0/_t2.png`); Check replays now show 2+ steps (e.g. U2 Q2 "An array of dots." → "Each row is a group of 5."). | `mfKit.tsx`; imports in all six unit files |

## Changed files

- **Shared (all labs):** `shared/engine/UnitTest.tsx` (every Test with `followUp`: MG6 Area, Fractions, Place Value Round/Add/Subtract; MG7 Multiplication, Division, Quadrilaterals, Time), `shared/engine/StepProblem.tsx` (wrong-choice line: every lab grade 2+; `StepInput.pickOnly` optional, only UnitTest passes it), `shared/styles/lab-base.css` (new `.choice.picked` rule only).
- **Lab:** `MG7/MG7_MultiplicationFoundationsLab.tsx` (comment only); `MultiplicationFoundationsLab/mfKit.tsx`, `diagrams/mfScenes.tsx`, `units/WhatMultiplicationMeans.tsx`, `units/WhatMultiplicationMeansTest.tsx`, `units/MultiplicationWordProblems.tsx`, `units/MultiplicationWordProblemsTest.tsx`, `units/PropertiesOfMultiplication.tsx`, `units/OneDigitFactsFluency.tsx`, `units/PatternsInTheTable.tsx`, `units/PatternsInTheTableTest.tsx`, `units/MultiplyingByMultiplesOfTen.tsx` (L3-01 imports only).
- **Planning:** `_planning/Grade-3/MultiplicationFoundationsLab/vocabulary.md`; `_planning/reviews/MG7_COORDINATION.md` (Done line); `_planning/reviews/SHARED_FIXES_LOG.md`; this folder's `round-3-merged.md`, `round-3-fixes.md`, `screenshots/r3_*`.
- Line endings kept as found.

## New or rewritten student text

- Shared: "Not that one. Look again."; Test "Type an answer first." / "Pick an answer first."
- U1 Check Q2 show: "Watch: 5 in each bag. The bags come first." Q3: "We write 4 × ☐. How many dots in each row?"; nudge "4 rows. Count the dots in one row."; why "4 is the rows. Count the dots in one row." / "That is all the dots. Count one row."; show "Watch: each row is a group of 3."; praise "Yes! 4 rows of 3. We write 4 × 3."; skip step show "Watch: 3, 6, 9, 12. 4 × 3 = 12.", praise "Yes! 4 × 3 = 12."
- U1 Practice "Which picture?" help label: "G bags. G × N."
- U2 Check Q1: "Which one fits the story?" show "Watch: 3 groups of 6. 3 × 6 = 18.", praise "Yes! 3 × 6 = 18."
- U2 Practice Add picture: "Two groups."; "Put them together. That is adding: a + b = T." (also Watch "Two boxes"). Test/Practice: "How many cookies are on the new plates?"
- U3 Check Q4: "Now do 4 × 2 first. 4 × 2 = ☐ rows"; "8 rows of 5 = ☐" praise "Yes! 40."; "Is that the same total as 4 × 10?" why "Every dot is still there. 4 × 10 = 40 too.", show "Watch: 4 × 10 = 40. 8 rows of 5 is 40 too.", praise "Yes! The same total either way."
- U3 Practice: "10 rows of 5 is 50. Then 2 more rows of 5." / "10 rows of 5 is 50. 2 more rows of 5 is 10. 50 + 10 = 60."; picture "12 rows of 5. 10 rows of 5 is 50. 2 more rows: 50 + 10 = 60."; "Green: only 2 rows. The last row is missing."
- U4 Check Q4: "6 × 7. Start with 5 rows. 5 × 7 = ☐"; Yes/No nudge/why "Look at your answer. 6 × 7 = 42."
- U4 Practice: "9 × 8 has 1 fewer in each row than 9 × 9. 9 × 8 = ☐", hint "Take 9 away from 81.", show "81 − 9 = 72."
- U5 Check Q2 show: "Watch: 2 groups of 3. The left-overs pair up. Nothing is alone." Q4: "… 9 × 9 = 8☐. Type the missing digit."; why "8 + 0 = 8, not 9. 8 + ☐ = 9."
- U5 Practice: "… m × 9 = t☐. Type the missing digit."; picture "The digits add to 9."; story "Think about every answer in one column of the times table."

## Verification

- **Type-check** (`npx tsc --noEmit -p tsconfig.app.json`): clean (no errors in the whole app at the time of the run).
- **ESLint** (shared engine files, shell, lab folder): 0 errors, 47 warnings (`react-refresh/only-export-components` and one unused-disable in the shell, all pre-existing).
- **`npx vite build`:** passes (43 s; usual chunk-size warning).
- **Test / unit import check:** no Test file imports a unit file (`WhatMultiplicationMeansTest.tsx` imports only scenes/kit, as before).
- **English check** (`english-check.cjs --grade 3`, shell + lab + UnitTest.tsx): 549 strings, **0 over the limit**, 39 flags (same known set as round 2/3: taught "in all"/"mean", echo diagnoses, "Look at the {boxes}"). StepProblem.tsx: only its old fraction/ratio lines are flagged; the new line is not.
- **Scripts re-run** (`scratchpad/mg7r3/`, outputs `*_r3fix.txt`; `brute.tsx` is the round-2 brute rebuilt):
  - `chk3.tsx` (new): every changed Check box vs. the replay/show/praise text and ask frame before it: **0 hits** (2 notes: row labels "1 2 3 4" vs. the answer 3, a counting coincidence).
  - `hintpic.tsx`: U2 groupsStory / arrayStory / addOrMultiply / sizeFirst gone (were 100 / 100 / 47 / 100%). Remaining rows are the ones the checker already judged by design or coincidental single digits (row labels).
  - `rep.tsx` (100,000 sittings): 0 exact repeats everywhere; U5 near repeats 1.5% → **0%**; U5 even/odd slots 75/76% → **50/50%**, Module 75% → **50%**.
  - `nm.tsx`: near-fact repeat 3.0% → **0.0%**.
  - `back.tsx`, `cross.tsx`: unchanged (U4 1.00 and Module 0.44 by design, closed by the lock; cross 0%).
  - `brute.tsx`: no new leak; only random variation against `brute_out.txt`.
- **Browser** (harness `wfh-mult/` on 9973, real lab shell, motion on; deleted after; Vite stopped):
  - Every changed Check walked with right answers, replay waited out, next box shot: `screenshots/r3_820x1180_u1_q2_*`, `u1_q3_*`, `u2_q1_*`, `u2_q2_*`, `u3_q4_*`, `u4_q4_*`, `u5_q2_*`; landscape `r3_1180x820_u2_*`, `r3_1180x820_u5_*`. All passed; no page errors.
  - Test lock: MG7 Multiplication U5 (typed twin and even/odd choice), MG6 Area U1 (Yes/No coverage, twice), MG7 Division U1 (Yes/No, twice): Next grayed while empty; Return on empty stays with "Type an answer first."; first tap selects without moving on, second tap moves the selection; Next locks the chosen answer ("Your answer: odd"). One-part choice questions still submit on tap. Shots `r3_*_testlock_mg7u5_*`, `r3_820x1180_testlock_mg6area_*`, `r3_820x1180_testlock_mg7div_*`.
  - L3-01 with motion on: `r3_820x1180_leadin_u5nines_t0.png` / `_t2.png`.

## Noticed, not fixed

- U4 Practice near-fact Yes/No (`playOnMiss`, `OneDigitFactsFluency.tsx` plan `{ ask: total, from: total, to: total }`) replays a still on a wrong tap; it could play known → total.
- U3 Check Q4 now ends on the Yes/No (the typed steps before it are the fact that decides it), so that Yes/No has no follow-up after it (the MG6+ "every Yes/No has a follow-up" rule). A follow-up there would only repeat 40.
- The other MG7 labs' own picture plans (Division found the same start-frame problem) are not covered by L3-01; it is lab-local here.
- The `r3_*` Check screenshots are taken when the replay has settled; in a few the next box is still opening (the logged feedback shows it was answered next).
