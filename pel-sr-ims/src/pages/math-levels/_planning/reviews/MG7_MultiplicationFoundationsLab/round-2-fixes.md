# MG7 Multiplication Foundations: round 2 fixes

- **Lab:** MG7 Multiplication Foundations · **Round:** 2 · **Date:** 2026-12-06 · **Fixer:** math-lab-fixer (run by the lead, Mr. Lee away)
- **Input:** `round-2-merged.md` (22 items, all Fix; C2-01 and C2-09 are lead's calls).

## Summary

**22 of 22 Fixed** (C2-09 verified: not cut off, no change needed). 0 Partly fixed, 0 Needs decision, 0 Not fixed.

The Test "← Back" copy route (C2-01) is closed for every lab in the shared engine, and this lab's even/odd Test question now asks even/odd first. Two follow-up changes came from re-running the round-2 scripts (see C2-02 and C2-03 rows).

## Items

| ID(s) | Status | What changed | Where |
|---|---|---|---|
| C2-01 (A) | Fixed | Shared engine: a per-question `seenF` flag. Once a follow-up has been shown, part 1 renders as the read-only "Your answer" block for good. The in-question "← Back" is removed; "← Previous question" opens an earlier two-part question on its follow-up (part 1 locked, part 2 editable). Retake clears the flags. Questions without `followUp` are unchanged. Logged in `MG7_COORDINATION.md` (Done) and `SHARED_FIXES_LOG.md`. | `shared/engine/UnitTest.tsx` (state block ~93–100, `next`, `back`, `retake`, tools row) |
| C2-01 (B) | Fixed | U5 Test `evenOddQuestion`: "a × b. Is the answer even or odd?" first, then "a × b = ☐". Followed through to Practice: the words-only "Even or odd?" draws (about half) ask even/odd from the two numbers first (hint "Is one of the numbers even?", show-me the rule), then the product; the help picture stops at the pairs (`at.join`), since `at.result` prints the product. The picture draws keep product → even/odd. U4 near facts keep their order (rely on A). | `PatternsInTheTableTest.tsx` `evenOddQuestion`; `PatternsInTheTable.tsx` `evenOddProblem` |
| E2-29 a–f | Fixed | (a) "Each row has 1. Count the rows." (b) "35 + 7. Count on 7 from 35." (c) nudge "How many dots are in one row?", why "Not 10. Count the dots in one row." (d) "12 + 4. Count on 4 from 12." (e) "Right! Not every answer is odd." (f) "Right! The bags come first." | `PropertiesOfMultiplication.tsx` Check Q3; `OneDigitFactsFluency.tsx` Check Q2; `PatternsInTheTable.tsx` Check Q1/Q2; `WhatMultiplicationMeans.tsx` Check Q2 |
| C2-02 | Fixed | The 2–3-row break slot asks the pink part first ("R rows of C. Cut after 5. R rows of C − 5 = ☐"), then "Add R rows of 5. So R × C = ☐". The first re-run showed C = 6 made "R rows of 1" (answer = the row count, printed), so this slot now draws C ≥ 7. Answers 4, 6, 8, 9, 12; top answer "6" ~33%. | `PropertiesOfMultiplicationTest.tsx` `breakParts(…, pinkFirst)` |
| C2-03 | Fixed | Practice "The 9s" digit step: "The digits of a 9s answer add to 9. m × 9 = (m − 1)☐", answer 10 − m, hint "(m − 1) + ☐ = 9", diagnose for 9 and for 9 × m. The first re-run showed the column picture printed m × 9 when m < k (23% of draws), so m is drawn from k + 2 to 9 (below the picture's last row) and the step is added only when k ≤ 7. Check Q4 step 3: "The digits of a 9s answer add to 9. 9 × 9 = 8☐" (answer 1; the Check's picture stops at 8 × 9). | `PatternsInTheTable.tsx` `ninesProblem`, Check Q4 |
| C2-04 | Fixed | Column sequence s from 4 to 8 (starts at 2 × k or later; next answer ≤ 9 × k), Practice and Test. | `PatternsInTheTable.tsx` `columnProblem`; `PatternsInTheTableTest.tsx` `columnStepQuestion` |
| C2-05 | Fixed | `breakScene` named + short: the ask frame is the plain cut (both parts colored). A new help frame `at.short` greys the left-out row ("Green: only 2 rows. One row is left out."); "keep" colors it back. `checkCut` plays `at.short → at.keep` on a miss. Other users of `breakScene` get `at.short = at.cut` (no new frame). | `diagrams/mfScenes.tsx` `breakScene`; `PropertiesOfMultiplication.tsx` `checkCutProblem` |
| C2-06 | Fixed | Key Idea line 2: "Groups that are not the same size: we add." New Watch tab "Two boxes" (after "5 more"): "Leo has 4 crayons in one box and 7 in another box." → not equal groups → join → "4 in one box and 7 in another. Not equal groups. We add." Practice Add draws that aren't "more" stories now show both groups from the start (`full`, caption "A group of a and a group of b.") instead of "Then b more come." | `MultiplicationWordProblems.tsx` (`exTwoBoxes`, Watch, `LOOK.two`, Key Idea, `addOrMultiplyProblem`) |
| C2-07 | Fixed | About a third of "Three numbers" draws skip the pick: story "a × 2 × 5. Do a × 2 first.", then the rows steps and picture (as on the Test). | `PropertiesOfMultiplication.tsx` `threeNumsProblem` |
| C2-08 | Fixed | Rows step 2: "Skip count the rows. How many dots in all?" (row size stays in the hint and Show me). | `WhatMultiplicationMeans.tsx` `arrayTotalProblem` |
| C2-09 | Fixed (verified, no change) | Real screenshots at 820×1180 and 1180×820 of the Practice and Test two-picture draws with G = 8: nothing cut off (Picture A wraps to 2 rows). The checker's "8 bags of 5 \| 5 bags of 8" can't be drawn: `drawBothWays` needs `skipOk(N, G)`, so G = 8 pairs only with N = 2 or 3; 8 × 3 (shot) is the widest. | `r2_*_u1_two_pictures_G8.png`, `r2_*_u1_test_two_pictures_G8.png` |
| E2-30 | Fixed | `GROUP_THINGS` stores `prep` ("on" for plates, else "in"); used in every template ("…on each plate", "…on every plate", "…on one plate and 5 on another plate"), the role hint ("The cookies go on the plates."), the Practice story and the `groupsScene` captions (new optional `prep`). | `MultiplicationWordProblemsTest.tsx`; `MultiplicationWordProblems.tsx`; `diagrams/mfScenes.tsx` `groupsScene` |
| E2-31 | Fixed | Nudge "You can multiply any two numbers first. The total is the same."; why "Every dot is still there. Try 4 × 2 first." | `PropertiesOfMultiplication.tsx` Check Q4 |
| E2-32 | Fixed | "a × (b+1) has 1 more in each row than a × b. a × (b+1) = ☐" | `OneDigitFactsFluency.tsx` `nearMissProblem` |
| E2-33 | Fixed | Watch 7 × 4 tail: "The 3s work the same way: 3 rows is 2 rows and 1 more row." | `OneDigitFactsFluency.tsx` `exPlus` |
| E2-34 | Fixed | "That works. Next time, try 2 × 5 first. It makes 10." / "That works too. Next time, start from {fact}. It is quicker." | `PropertiesOfMultiplication.tsx` `pickPair`; `OneDigitFactsFluency.tsx` `pickStart` |
| E2-37 | Fixed | Column-claim story: "Look at the whole column of the times table." | `PatternsInTheTable.tsx` `ruleCheckProblem` |
| C2-10 | Fixed | New Add "plain" form (half of them): "Ana has 2 boxes. One has 4 crayons. The other has 7." | `MultiplicationWordProblemsTest.tsx` `addMultStory` |
| E2-35 | Fixed | "This is a times table. Each spot shows a times fact." | `diagrams/mfScenes.tsx` `twinsScene` |
| E2-36 | Fixed | Wrap-ups: "j × k = T. T is even. {why}" for an even column; `why` alone when it names the product (odd column); "Gn × N = T. T is even. {rule}" for the fact claims. No "6, even" fragment. | `PatternsInTheTable.tsx` `ruleCheckProblem` |
| E2-38 | Fixed | New `allRows(R)` ("both rows" for 2, else "all R rows") in every "keep all R rows" line (hints, explain, diagnose, Test explain); the `keep` caption says "Both parts keep both rows." for 2. | `mfLogic.ts`; `PropertiesOfMultiplication.tsx`; `PropertiesOfMultiplicationTest.tsx`; `mfScenes.tsx` |
| E2-39 | Fixed | Key Idea "A cut after 5 is easy." | `PropertiesOfMultiplication.tsx` |
| E2-40 | Fixed | "2a rows of 5. Skip count by 5s, 2a times: 10a." | `mfScenes.tsx` `threeScene` |
| E2-41 + E2-42 | Fixed | Home: "Find the patterns in the times table." / "Which two numbers first?" | shell line 135; `PropertiesOfMultiplication.tsx` `pickPair` |

## Changed files

- **Shared:** `shared/engine/UnitTest.tsx` (all labs whose Tests use `followUp`: MG6 Area, Fractions, Place Value Round/Add/Subtract; MG7 Multiplication, Division, Quadrilaterals, Time). No prop or export change.
- **Lab:** `MG7/MG7_MultiplicationFoundationsLab.tsx`; `MultiplicationFoundationsLab/mfLogic.ts`, `diagrams/mfScenes.tsx`, `units/WhatMultiplicationMeans.tsx`, `units/MultiplicationWordProblems.tsx`, `units/MultiplicationWordProblemsTest.tsx`, `units/PropertiesOfMultiplication.tsx`, `units/PropertiesOfMultiplicationTest.tsx`, `units/OneDigitFactsFluency.tsx`, `units/PatternsInTheTable.tsx`, `units/PatternsInTheTableTest.tsx`. Line endings kept (CRLF/LF as found).
- **Logs:** `_planning/reviews/MG7_COORDINATION.md` (Done line), `_planning/reviews/SHARED_FIXES_LOG.md`.
- No vocabulary change ("spot" in one Watch caption is not a taught word).

## New or rewritten student text

- U1 Check Q2 praise: "Right! The bags come first."
- U1 Rows step 2: "Skip count the rows. How many dots in all?"
- U2 Key Idea: "Groups that are not the same size: we add."
- U2 Watch "Two boxes": "Leo has 4 crayons in one box and 7 in another box." / (scene) "A group of 4 and a group of 7. Not the same size. Not equal groups." / "The 7 join the 4. That is adding: 4 + 7 = 11." / "4 in one box and 7 in another. Not equal groups. We add." Look here: "Explore: Two boxes", "Look here. Not equal groups. We add."
- U2 Practice Add picture (non-"more" stories): "A group of a and a group of b."
- U2 stories: "…There are 9 cookies on each plate.", "…with 9 cookies on each. Which one fits?", "…with 9 cookies on every plate.", "Ana has 3 cookies on one plate and 5 on another plate.", "Ana has 2 boxes. One has 4 crayons. The other has 7."; hint "The cookies go on the plates. What holds them?"; picture captions "5 plates. How many on each plate?" / "3 on each plate."
- U3 Check Q3: "Each row has 1. Count the rows." / "35 + 7. Count on 7 from 35."; Check Q4: "You can multiply any two numbers first. The total is the same." / "Every dot is still there. Try 4 × 2 first."
- U3 Practice: "Which two numbers first?"; "That works. Next time, try 2 × 5 first. It makes 10."; story "a × 2 × 5. Do a × 2 first."; "Both parts must keep both rows." / "Right! The pink part needs both rows." / "The green part keeps both rows. …"; picture "Green: only 2 rows. One row is left out." / "Both parts keep both rows." / "8 rows of 5. Skip count by 5s, 8 times: 40."; Key Idea "A cut after 5 is easy."
- U3 Test: "3 rows of 8. Cut after 5. 3 rows of 3 = ☐" → "Add 3 rows of 5. So 3 × 8 = ☐"; "No. Both parts need both rows."
- U4 Check Q2: "How many dots are in one row?" / "Not 10. Count the dots in one row."
- U4 Practice: "6 × 10 has 1 more in each row than 6 × 9. 6 × 10 = ☐"; "That works too. Next time, start from 5 × 8. It is quicker."; Watch "The 3s work the same way: 3 rows is 2 rows and 1 more row."
- U5 Check Q1 why: "12 + 4. Count on 4 from 12."; Q2 praise "Right! Not every answer is odd."; Q4 step 3 "The digits of a 9s answer add to 9. 9 × 9 = 8☐", nudge "8 + ☐ = 9.", why "The digits add to 9. 8 + ☐ = 9." / "Type only the missing digit." / "8 + 0 = 8. One more.", show "Watch: 8 + 1 = 9. So 9 × 9 = 81.", praise "Yes! 9 × 9 = 81."
- U5 Practice: "The digits of a 9s answer add to 9. 7 × 9 = 6☐" (hint "6 + ☐ = 9.", show "6 + 3 = 9. So 7 × 9 = 63.", diagnose "The digits add to 9. 6 + ☐ = 9." / "Type only the missing digit."); "7 × 5. Is the answer even or odd?" (hint "Is one of the numbers even?"); story "Look at the whole column of the times table."; wrap-ups "4 × 6 = 24. 24 is even. Each step adds 6, an even number. Every answer is even."
- U5 Test: "7 × 4. Is the answer even or odd?" then "7 × 4 = ☐".
- U5 Watch twins: "This is a times table. Each spot shows a times fact."
- Shell: "Find the patterns in the times table."

## Verification

- **Type-check** (`npx tsc --noEmit -p tsconfig.app.json`): clean for every file I touched. The only errors are in the Time lab's open `TimeMeasurementAndDataLab/units/WordProblemsWithMassAndVolume.tsx` (another fixer's work in progress; not touched).
- **ESLint** (UnitTest.tsx, lab folder, shell): 0 errors, 44 warnings (all `react-refresh/only-export-components`, as before).
- **`npx vite build`:** passes (1 m 9 s; only the usual chunk-size warning).
- **Test / unit import check:** no Test file imports a unit file (unchanged imports).
- **English check** (`english-check.cjs --grade 3`, shell + lab + UnitTest.tsx): 542 strings, **0 over the limit**, 39 flags (was 42): taught "in all" / "mean" traps, echo diagnoses, "pair up", "Look at the {boxes}" (fine for every pool noun). None new.
- **Round-2 scripts re-run** (`scratchpad/mg7r2/`, rebuilt from the current files):
  - `back.tsx` (5,000 sittings each): follow-up prints part 1's answer — U5 Patterns **2.00 → 0** per sitting; U1, U2, U3, U6 0; U4 Facts 1.00 and Module 0.44 remain by design (a right claim "Sam says 6 × 8 = 48" after "6 × 8 = ☐"), now closed by the engine lock (part 1 can't be reopened; checked in the browser).
  - `cross.tsx`: a later question's product printed earlier: 0.0% in all Tests and the Module Test.
  - `brute.tsx` (3,000 draws per bucket, 20,000 sittings per Test, 10,000 Module; output `mg7r2/brute_out_r2fix.txt`, before: `brute_out_before.txt`):
    - U1 Rows (C2-08): `prevSteps` s2 **100% → 0%**. (The `askPic` 55% hit is the row-count labels 1…R on the picture matching the small in-each answer by chance; unchanged from round 1.)
    - U5 column (C2-04): `samePrompt` s0 **12% → 0%**. The remaining `story` hit is the other form that names "the 6s column" on purpose.
    - U5 9s digit step (C2-03): answer was "9" in 100% of draws (1 value) → 7 values, top "1" 17%. After the first re-run (m < k showed in the column picture, 23%) m is drawn below the picture's last row; the remaining small `pic`/`prevSteps` hits are single-digit coincidences (e.g. a row label "3"), not the fact m × 9.
    - U5 even/odd Practice: "odd" 26% / "even" 26% on each step order (50/50 overall).
    - U3 Test (C2-02): pink-first slot answers spread over 4, 6, 8, 9, 12; answer printed earlier in its own question back to 1.10/sitting (the first re-run showed 1.36 from "R rows of 1", now excluded); what is left is the turned row count (settled in round 1).
    - U3 `threeNums`: the named a × 2 path appears in 1/3 of draws (s0 "custom" 67%); `checkCut` Yes 50%, no picture leak.
    - Add / Multiply slots 50/50; Yes/No slots 50–51%; no repeated key; no `undefined`/`NaN`.
- **Browser** (headless Edge, `wfh-mult/` harness on port 9973, 820×1180 and 1180×820, touch on), screenshots `screenshots/r2_*`:
  - Engine lock, MG7 U5 Test: on the follow-up the only buttons are "← Previous question" / "Next question"; after "← Previous question" the twins question shows part 1 as "Your answer: 7" (read-only, 1 input = the follow-up). `r2_*_engine_mg7u5_*`.
  - Engine lock, MG6 Area Unit 1 Test: the same on its Yes/No + count question; the Test finishes and grades (results page). `r2_*_engine_mg6area_*`.
  - C2-09 two pictures (Practice and Test, G = 8): `r2_*_u1_two_pictures_G8`, `r2_*_u1_test_two_pictures_G8`.
  - Changed screens: `u1_rows_step2`, `u2_watch_two_boxes`, `u2_add_two_boxes_miss`, `u2_plate_story`, `u3_checkcut_ask_no_grey`, `u3_checkcut_miss_grey_row` (grey row and "Green: only 2 rows…" only after the wrong tap), `u3_three_named_pair`, `u5_nines_digit_step` ("9 × 9 = 8☐"), `u5_evenodd_words_first`.
  - Harness deleted after; server stopped.

## Noticed, not fixed

- U5 Practice `ruleCheckProblem` (fact claims, words draws): after a miss the help plays to `at.result`, whose caption prints the product; the next step then asks that product. Same shape I avoided in the new even/odd order. Small; for round 3.
- U5 Test even/odd slots: "even" is right ~75% (natural for products of 2–9). Practice is 50/50 (C1-23). Not raised by the checkers.
- U3 "Three numbers", rows path with a = 9: 18 skip counts by 5s (English checker's out-of-lane note), now drawn more often because of C2-07.
- The harness needed `.app { display: block }` for landscape (harness only; the real shell's round-1 shots are fine). The landscape two-picture shot drew 8 × 2 (fits); the portrait shots drew 8 × 3, the widest possible pair.
- "Three numbers" can draw 5 × 2 × 2, so "Do 2 × 2 first." (a = 2). Correct, but reads oddly; the Test can draw it too.
