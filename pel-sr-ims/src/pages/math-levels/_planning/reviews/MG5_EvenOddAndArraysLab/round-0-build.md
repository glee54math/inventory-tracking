# MG5 Even/Odd & Arrays — round 0 build (2026-12-03)

Builder: math-lab-builder (Stage 1 of build-math-lab), from the approved plan and mockup
(`mockup/`, `look-2026-12-03.md`). Rebuild of the existing lab. Not committed.

Grade 2. Units 1–2 = 2.OA.3, Units 3–4 = 2.OA.4. Unit ids and bucket names kept, so saved stars still count.

## Files

| File | What |
|---|---|
| `MG5/MG5_EvenOddAndArraysLab.tsx` | Shell rebuilt from the MG3 shell: `EarlyLearnerProvider`, root `eoa-lab lab-base` (no `lab-early`), Watch first per student (`MG5:<student>:<unit>`), "Try one like it" (retry debts kept across units and in sessionStorage, `lastMakeRef`/`drawRef`/`owesRetry`/`retrySame`/`openPractice`), CFU gate + `cfuJustPassed` latch, grade-2 Home text, "Tap again to clear all stars". |
| `MG5/MG5_EvenOddAndArraysLab_styles.css` | Removed the `select.answer` rules (no `<select>` left). |
| `EvenOddAndArraysLab/diagrams/Frames.tsx` | NEW. All moving pictures: `FramePlayer` (dots/squares slide between frames, eq line, spoken caption) and the frame makers listed below. |
| `EvenOddAndArraysLab/diagrams/index.ts` | Now `export * from "./Frames"`. |
| `diagrams/PairCounters.tsx`, `EqualGroups.tsx`, `ArrayGrid.tsx` | DELETED (only MG5 used them). |
| `units/*.tsx` (4 units + 4 Tests + ModuleTest) | Rewritten. |
| `_planning/Grade-2/EvenOddAndArraysLab/vocabulary.md` | NEW. Student words list. |

Colors everywhere except Tests: rows / first part = blue (a), columns / second part = orange (b), answer / left over / total = violet (c). 6+ counters in rows of 5. Tests import no color words (checked).

## Unit 1 — Odd or Even (2.OA.3)

**Explore** (carousel `pair` + tabs; Look here targets `u1-even`, `u1-odd`, `u1-mix`):
- 8 counters pair up → "Pairs: 1, 2, 3, 4" (each count says only the new number) → "4 pairs. None left over." → "8 is even."
- 9 counters → "4 pairs. 1 is left over." (violet ring) → "9 is odd."
- Tab "Mix them up": 12 paired, mixed, paired again — "Still 12. Still even."
- Tab "Count by 2s": pairs counted 2, 4, … 20; last digits lit violet; "Even numbers end in 0, 2, 4, 6 or 8." then "Not sure? Pair them up." (pattern is noticed, never the reason).
- Now you try: Counters stepper 1–20 (default 6) → pair-up animation. Check toggle under it.

**CFU** (4 questions, one at a time):
1. (14 mixed counters) "Pair them up. How many pairs?" **7** typed → "How many are left over?" **0** typed → "Is 14 odd or even?" Odd / **Even**.
2. (11 counters in rows) "Pair them up. How many are left over?" **1** typed → "Is 11 odd or even?" **Odd** / Even.
3. "Sam had 10 counters in pairs. He mixed them up. Did the number change?" Yes / **No** (twin: "Ana had 7 counters. She mixed them up. Did the number change?" **No** → "Is 7 odd or even now?" **Odd**) → "Is 10 odd or even now?" **Even**.
4. "Mia says, "16 is even. It ends in 6." Pair them up. How many are left over?" **0** typed → "Is Mia right?" **Yes** / No.

Typed 4, pick 5 (44% typed).

**Practice** (one type per bucket: smallEven, smallOdd, largerEven, largerOdd, scattered): pairs typed → left over typed (violet box) → "Is n odd or even?" (small, scattered) or "Mia says n is X. Is she right?" (larger; right half the time).

**Test** (10, pass 9): smallPairs, smallLeftover, smallClassify, largerPairs, largerClassify, largerLeftover, scatteredClassify, mixedUp, miaClaim, scatteredPairs. Grey counters, never paired in the picture.

## Unit 2 — Equal Addends (2.OA.3)

**Explore** (Look here `u2-split`, `u2-odd`, `u2-fix`):
- 12: grey → pairs → each pair splits, top blue, bottom orange → "12 = 6 + 6". "They are equal addends."
- 9: same, 1 left over ringed → "Not the same." "9 is odd. No equal addends."
- Tab "Make them the same": 6 + 8 → "The bottom row has 2 more." 1 moves up → 7 + 7 = 14.
- Now you try: stepper 2–20 (default 8).

**CFU**:
1. (16 in pairs) "Split the pairs. 16 = ☐ + ☐. Type the first part." **8** typed (blue) → "Type the second part." **8** typed (orange) → "So is 16 even?" **Yes** / No.
2. "Lee wrote 10 = 4 + 6. Are 4 and 6 equal addends?" Yes / **No** (twin: "Ana wrote 12 = 5 + 7…" **No** → "Make them the same. 12 = ☐ + ☐" **6**, **6** typed) → "Make them the same. 10 = ☐ + ☐. Type the first part." **5** → second part **5**.
3. "Here are 7 counters. Can 7 be two equal addends?" Yes / **No** (twin 11) → "Pair them up. How many are left over?" **1** typed.
4. (18 in pairs) 18 = ☐ + ☐: **9** → **9** typed.

Typed 7, pick 3 (70%).

**Practice**: "Equal addends" (smallEvenSplit / largerEvenSplit: pairs typed, then `n = ☐ + ☐` sentence; named mistake "That makes n. But the parts are not the same."), "Is Lee right?" (invalidEqualAddendsTrap: right 1 in 3, else fix it with `n = ☐ + ☐`), "Equal addends?" (oddNumberTrap: pairs, left over, Yes/No; odd 2 in 3).

**Test** (10, pass 9): smallEqualAddends, largerEqualAddends, pictureEqualAddends, leeChoiceSmall, leeChoiceLarger, fixIt, canSplitSmall, canSplitLarger, whichNumber, oddPairs. Equal addends are typed sentences (number pad).

## Unit 3 — Arrays: How Many in All? (2.OA.4, totals)

**Explore** (Look here `u3-rows`, `u3-cols`, `u3-turn`):
- 3 rows of 4, add the rows (blue): "Skip count by 4s: 4, 8, 12" beside the rows → "3 rows of 4. 12 in all."
- Same array, add the columns (orange): 3, 6, 9, 12 → "4 columns of 3. 12 in all."
- Tab "Turn it": "3 rows of 4. 12." → turns → "4 rows of 3. 12." → "Same total: 12. Different picture."
- Now you try: Rows and Columns steppers (default 2 × 4), Add the rows / Add the columns.

**CFU**:
1. (2 rows of 3) "How many squares in each row?" **3** → "How many rows?" **2** → "How many in all?" **6** (all typed).
2. (4 rows of 5) "Each row has 5. How many in 2 rows?" **10** → "How many in 3 rows?" **15** → "How many in all 4 rows?" **20**.
3. (A = 2 rows of 5, B = 5 rows of 2) "How many rows in A?" **2** → "How many rows in B?" **5** → "How many in all in B?" **10** → "A has 10 too. What is true?" **Same total. Different picture.** / Different total. Same picture. / Different total. Different picture.
4. "Which one shows a column? A, B or C?" (3 small arrays, one row / one column / one square lit, all violet) → "How many squares in each column?" **3** → "Add the columns. How many in all?" **15**.

Typed 11, pick 2 (85%).

**Practice**: smallArray, largerArray (each row, rows, running total, in all), rowsVsCols, orientationSwap (A r × c, B c × r: totals typed, "Which one has more rows?").

**Test** (10, pass 9): smallArrayTotal, largerArrayTotal, rowsCount, eachColumn, twoRows, turnedTotal, moreRows, wordsTotal, columnsTotal, sameTotal. All grey, every answer a number (totals).

## Unit 4 — Arrays and Equations (2.OA.4, equations)

**Explore** (Look here `u4-rows`, `u4-cols`, `u4-build`):
- 4 rows of 3, the rows: "Row 1: 3." "Row 2: 3 more." … sentence grows 3 + 3 + 3 + 3 = 12 (blue addends, violet total).
- Same array, the columns: 4 + 4 + 4 = 12 (orange).
- Tab "Build it": 4 + 4 + 4 + 4 + 4 — each 4 drops in as a row → 5 rows of 4, 20 in all.
- Now you try: Rows, Columns steppers (default 3 × 4), Add the rows / Add the columns.

**CFU**:
1. (3 rows of 5, `☐ + ☐ + ☐ = ☐`) "Add the rows. Each box is one row. What number goes in each box?" **5** typed → "5 + 5 + 5 = ☐. How many in all?" **15** typed.
2. (same array) "Now add the columns. Each box is one column. What number goes in each box?" **3** → "How many 3s did you add?" **5** → "5 + 5 + 5 and 3 + 3 + 3 + 3 + 3. Are both for this array?" **Yes** / No.
3. (3 rows of 2) "Lee adds the rows. He writes 3 + 3 + 3. Is he right?" Yes / **No** (twin: 2 rows of 3, "Ana adds the rows. She writes 2 + 2. Is she right?" **No** → each row **3** → "So the rows make 3 + 3 = ☐." **6**) → "How many in each row?" **2** → "So the rows make 2 + 2 + 2 = ☐." **6**.
4. "Each row has 2. 2 + 2 + 2 + 2. Which array is it? A, B or C?" A 2 rows of 4 / **B 4 rows of 2** / C 2 rows of 2 (grey) → "How many in all?" **8**.

Typed 7, pick 3 (70%).

**Practice**: "Add the rows" (addByRows) and "Add the columns" (addByCols): how many in each row/column typed, then the whole equation `☐ + ☐ + … = ☐` typed (number pad; named mistake when the number of rows is typed as each addend). "Build the array" (reverseFromEquation): how many rows typed → pick the array (right / turned / one row off) → in all typed. "Is Lee right?" (trueFalseFlip): Yes/No (right half the time; wrong = the flip) → each row typed → total typed.

**Test** (10, pass 9): rowsEquation, columnsEquation, rowAddend, reverseRows, reverseArray, leeRight, wordsEquation, totalFromEquation, columnsCount, whichRowsEquation. Grey arrays; no sentence drawn on the picture.

## Module Test
20 questions, 5 per unit, pass 19 (5 stars), stars from `moduleStars`.
U1 smallPairs, smallClassify, largerClassify, scatteredClassify, mixedUp · U2 smallEqualAddends, largerEqualAddends, leeChoiceSmall, fixIt, canSplitLarger · U3 smallArrayTotal, largerArrayTotal, rowsCount, turnedTotal, sameTotal · U4 rowsEquation, columnsEquation, reverseArray, leeRight, totalFromEquation.

## Decisions beyond the plan / mockup (need Mr. Lee's OK)
1. **U1 CFU Q3** uses 10 (Explore's tab uses 12) and asks "Did the number change?" (No) instead of "Is it still 12?", so Yes/No answers vary (Q4 is Yes). Twin uses 7. Its "show it" stops before the counters re-pair, so it does not give away the follow-up.
2. **U1 Count by 2s** necessarily shows every even number to 20 (including the CFU's 14 and 16). No Look here points there.
3. **U2 CFU Q1** adds "So is 16 even?" (Yes) to balance Yes/No answers.
4. **U3 CFU Q3** uses 2 rows of 5 vs 5 rows of 2 (Explore keeps 3 × 4 / 4 × 3), so the Check is not a copy of Explore.
5. **U3 CFU Q4** "tap a column" became a 3-picture pick (one row / one column / one square lit, all violet so color does not give it away).
6. **U4 "Build it"** uses 4 + 4 + 4 + 4 + 4 (5 rows of 4 = 20) instead of the mockup's 5 + 5 + 5, which was the same as CFU Q1 (3 rows of 5).
7. **U4 CFU Q3** flip trap is 3 rows of 2 with "3 + 3 + 3"; Q4 goes equation → array (4 rows of 2).
8. **Equal-addend and array equations are typed sentences**, not the engine's ratio step (the ratio step does not open the number pad).
9. Practice "trap" types sometimes give a non-trap case (Lee right, an even number) tagged to the trap bucket, as in MG4.
10. Home subtitle: "Pair up to find odd and even. Split even numbers into equal addends. Add the rows of an array." Title "Can everyone find a partner?" kept.
11. Unit titles shortened: "Odd or Even", "Equal Addends", "Arrays: How Many in All?", "Arrays and Equations" (ids unchanged).

## To move to shared later
- `diagrams/Frames.tsx` (`FramePlayer` and dot/square frame movers) → `shared/anim/` if another lab wants it.
- Shared `StepProblem` ratio step: give it the floating number pad like sentence steps (avoided here).
- `MiniArray` picture choices: a shared "lettered picture option" wrapper (A/B/C under a picture) is built by hand in U3, U4 and the U4 Test.

## Verification
- `npx tsc --noEmit -p tsconfig.app.json`: pass.
- `npx eslint` on the MG5 lab folder: 0 errors (only the usual react-refresh warnings; one "unused eslint-disable" warning in the shell also exists in MG3).
- `npx vite build`: pass.
- `node scripts/english-check.cjs --grade 2` (lab folder + shell): 0 task/after-answer sentences over 12 words; 2 long strings fixed (keyIdea "If none are left over…" → "None left over: even. 1 left over: odd."; diagnose "An addend is how many in one row. Not how many rows."). Remaining flags are taught words ("pair", "left over", "in all") and "That is how many…" diagnoses.
- Generator brute force (vite SSR, not committed): every Practice type × bucket 400 times, every Test generator 300 times, Module Test once: 0 errors; every bucket reachable; no duplicate choices; all answers whole numbers; every picture state renders for every step.
- Screenshot: Edge headless of the final frame of all 12 Explore pictures (rendered with `renderToStaticMarkup`, lab CSS): all draw correctly (pairs, ring on the left-over, rows of 5, blue/orange/violet, running totals, turn, build). Scratch file: `C:\Users\Gabriel Lee\AppData\Local\Temp\claude\9e6f54297e792395\675385a7-62b0-45a6-a6b3-93ac186f5331\scratchpad\mg5-pics2.png`.
- NOT checked: the running app (login-gated route), animation timing and voice, number pad placement at 5 sizes, Watch first and Try one like it flows, CFU pointer behavior. These need a live check in the review rounds.
