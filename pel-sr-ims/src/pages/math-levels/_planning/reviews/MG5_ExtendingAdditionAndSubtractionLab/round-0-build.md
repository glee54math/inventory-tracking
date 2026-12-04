# MG5 Extending Addition & Subtraction — round 0 (build)

- **Date:** 2026-12-03 · **Builder:** math-lab-builder (Stage 1)
- **Source:** approved mockup `mockup/index.html` + "Mr. Lee's decisions" in `look-2026-12-03.md` (decisions win where they differ).
- **Lab:** `src/pages/math-levels/MG5/MG5_ExtendingAdditionAndSubtractionLab.tsx`, `MG5/ExtendingAdditionAndSubtractionLab/`
- **Vocabulary:** `_planning/Grade-2/ExtendingAdditionAndSubtractionLab/vocabulary.md`
- **Not committed.** No shared, MG1–MG4, Place Value, Even/Odd, LAB_STATUS, glossary or rule files edited. Unit 1 files untouched.

## What was built

| # | Unit (id) | Status |
|---|---|---|
| 1 | Fast Facts to 20 (`withinTwentyFluency`) | Untouched (decision 6). Still renders in the new shell. |
| 2 | Add or Subtract 10 or 100 (`mentalMathTenHundred`) | Rebuilt: Explore, Check, Practice (8 buckets), Test (10) |
| 3 | Adding Two-Digit Numbers (`addingFourTwoDigitNumbers`) | Rebuilt: Explore, Check, Practice (6 buckets), Test (10) |
| 4 | Adding and Subtracting Within 1000 (`addSubtractWithin1000`) | Rebuilt: Explore, Check, Practice (7 buckets), Test (10) |
| 5 | Why It Works (`explainingStrategies`) | Rebuilt: Explore, Check, Practice (3 buckets), Test (10) |
| — | Module Test | 25 questions (5 per unit, unit order), pass 23 |

Unit order changed in `units/index.ts`; ids unchanged, so saved progress stays.

Shell: copied from Place Value's shell (Watch first key `MG5EAS:<student>:<unit>`, "Try one like it" debts, CFU stays-open latch, number pad provider, no `lab-early`). Title "Adding and Subtracting to 1000". Stylesheet is Place Value's with `.eas-lab`, plus the old `select.answer` rules kept for Unit 1.

New lab pieces (all in the lab folder):
- `logic.ts` — place sums, take-away plan (break a ten / break a hundred / no tens), "close to", all draw functions.
- `diagrams/Moves.tsx` — every moving picture as frame lists for the shared `BlockFramePlayer`: `addFrames` (2–4 numbers in rows; each place slides into one pile; 10 ones → violet new ten; 10 tens → violet new hundred; "Find a ten first" pairs; Mia's 714 frame), `takeFrames` (break a ten / a hundred / no tens), `shiftFrames` (±10 / ±100 incl. crossing and 1000), `aboutFrames` (two number lines, "close to"), `tradeFrames`, `swapFrames`; `StillFrame`, `ShowPlay`, `checkPic`, `planVisual`. Check, Practice and Test pictures all come from the same frames, so the still picture, the show-it and the Explore animation always match.
- `diagrams/easColors.tsx` — place colors (hundreds green, tens blue, ones orange, violet = moving / new / broken), `pv()` word coloring, `Digits`, `DigitsSum`.
- Deleted: `diagrams/PlaceValueBoxes.tsx`, `PlaceValueColumns.tsx`, `BaseTenBlocks.tsx` (column / carry pictures).

## Check for Understanding (exact questions)

One question at a time; picture tracks the step; a right answer plays the show-it; 2nd miss → Look here (Explore spot); 3rd → show it. Twins keep the same answer as the question they replace.

### Unit 2
| Q | Steps (answer) | Kind |
|---|---|---|
| 1 | 527 + 10. Which place changes? (tens) → 527 + 10 = ☐ (537) → 527 + 100 = ☐ (627) | pick, typed, typed |
| 2 | 290 + 10 = ☐ (300) → 300 − 10 = ☐ (290) | typed, typed |
| 3 | 604 − 10 = ☐ (594) → 604 − 100 = ☐ (504) | typed, typed |
| 4 | Sam says 486 + 100 = 496. 486 + 100 = ☐ (586) → Sam said 496. Is Sam right? (No; twin "Ben says 486 + 10 = 586. Is Ben right?" No) | typed, pick |
Typed 7 / 9 = 78%.

### Unit 3
| Q | Steps (answer) | Kind |
|---|---|---|
| 1 | 47 + 36. Add the tens: 40 + 30 = ☐ (70) → ones 7 + 6 = ☐ (13) → 70 + 13 = ☐ (83) | typed ×3 |
| 2 | 28 + 14 + 35: tens (60) → ones (17) → total (77) | typed ×3 |
| 3 | 18 + 26 + 29: tens (50) → ones (23) → "23 ones make ☐ new tens and 3 ones" (2) → total (73) | typed ×4 |
| 4 | 34 + 12 + 16 + 25. Which ones make 10? (4 and 6) → ones 4 + 6 + 2 + 5 (17) → total (87) | pick, typed, typed |
Typed 12 / 13 = 92%. First example and Check Q1 are 2-digit + 2-digit (2.NBT.5).

### Unit 4
| Q | Steps (answer) | Kind |
|---|---|---|
| 1 | 248 + 135: hundreds 200 + 100 (300) → tens 40 + 30 (70) → ones 8 + 5 (13) → 248 + 135 = ☐ (383) | typed ×4 |
| 2 | 62 − 27. Are there enough ones to take away 7? (No; twin "54 − 18. Are there enough ones to take away 8?" No, with its own steps 14, 6, 36) → Break a ten. How many ones now? (12) → 12 − 7 (5) → 62 − 27 (35) | pick, typed ×3 |
| 3 | 403 − 158. 403 = 4 hundreds, ☐ tens and 3 ones (0) → What do you break first? (a hundred / a ten / nothing → a hundred) → How many tens now? (10) → 403 − 158 (245) | typed, pick, typed, typed |
| 4 | Mia adds 312 + 489. She gets 801. 312 is close to 300. 489 is close to ☐ (500) → About how much? 300 + 500 (800) → Mia got 801. Does it make sense? (Yes / No. It is too big. / No. It is too small. → Yes) | typed, typed, pick |
Typed 11 / 14 = 79%.

### Unit 5
| Q | Steps (answer) | Kind |
|---|---|---|
| 1 | 2 sticks, 14 cubes. What number is it? (34) → 10 ones make a new ten. Now: ☐ tens and 4 ones (3) → Did the number change? (No; twin 1 ten 12 ones → 2 tens 2 ones, No) | typed, typed, pick |
| 2 | Mia says 57 + 26 = 713. Ones: 7 + 6 (13) → 13 ones = 1 ten and ☐ ones (3) → 57 + 26 (83) → Is Mia right? (No; twin "Ben says 57 + 26 = 73", No) | typed ×3, pick |
| 3 | 35 + 49 (84) → 49 + 35 (84, the rows swap) → Is it the same total? (Yes; twin 18 + 27 and 27 + 18, Yes) | typed, typed, pick |
| 4 | Sam adds the tens, then the ones. 52 + 37 (89) → Sam's way for 58 + 37: 80 + 15 (95) → Does Sam's way work when the ones make 10 or more? (Yes; twin "with 3 numbers?" Yes) | typed, typed, pick |
Typed 10 / 14 = 71%. Yes/No answers: No, No, Yes, Yes.

Whole-lab Check (Units 2–5): 40 typed of 50 steps = 80% (rule ≥ 40%).

## Practice buckets

| Unit | Buckets | Steps |
|---|---|---|
| 2 | plus10, plus10Cross, minus10, minus10Cross, plus100, minus100, edge (900 + 100, 1000 − 100, 1xy − 100), claim | no crossing: which place changes + typed answer; crossing / edge: "How many hundreds are there now?" + answer; claim: type n ± d first, then "X got Y. Is he/she right?" (Yes 51%) |
| 3 | two (no new ten), twoNewTen, three, four, manyOnes (20+ ones), findTen | tens → ones → (new tens) → total; findTen: pick the pair first |
| 4 | add3 (none / one new place), add3Both, sub2 (2-digit, break / no break), sub3 (break a ten / no break), sub3BreakHundred, sub3ZeroTens, estimate | add: hundreds, tens, ones, total; take: "enough ones?" (Yes/No ~50/50) → ones now → ones → total; zero tens: place frame → break first → ones now → total; estimate: close to ×2 → about → makes sense (3 answers ~⅓ each) |
| 5 | trade (make a new ten / a new hundred / break a ten), order, critique | trade: what number → after the move → "Did the number change?" / "Is it still n?" (half each); order: type both sums → same total? (half are a swap with one number changed → No); critique: ones → total → "X got Y. Is he/she right?" (right half; wrong = side by side or no new ten) |

Every Practice picture stays on the frame where the current step starts, rings what to look at after a miss / hint, and "Show me" plays only that step's frames (never the next step's answer).

## Tests

All plain (grey blocks, no color words), self-contained (no unit-file imports), 10 questions, pass 9.
- Unit 2: plus10, plus100, minus10, minus100, which place changes (tap), plus10Cross, minus10Cross, hundreds now (typed), edge, claim (tap, 50/50).
- Unit 3: two, twoNewTen, three, four, ones sum, new tens from 21–39 ones, manyOnes (3 numbers), which ones make 10 (tap), manyOnes (4 numbers), total (tap; distractors: 1 new ten only, new tens left out).
- Unit 4: add none, sub2, enough ones (tap 50/50), add one, sub3, estimate (typed), add both, break a hundred, zero tens, makes sense (tap, ⅓ each).
- Unit 5: what number (grey blocks), new tens count, same total (tap), break a ten, same amount (tap), swapped sum, is X right (tap), fix a side-by-side answer, hundreds + 10+ tens, what did she forget (tap).
- Module Test: U1 sumsTo10, makeTenSum, subDecompose*, factFamily, notOnlyCountDown · U2 plus10Cross, minus10Cross, minus100, edge, claim · U3 twoNewTen, three, fourManyOnes, newTens, totalChoice · U4 addOne, sub2, sub3ZeroTens, estimate, makesSense · U5 newTenCount, sameAmount, swapped sum, critique, critiqueFix. 25, pass 23.

## Decisions beyond the mockup

1. Unit 2 Q4 types 486 + 100 before judging; the twin is "Ben says 486 + 10 = 586" (still No) instead of a flipped answer (twin rule: same answer).
2. Unit 2 "Now you try": number stepper 0–999 (presets 528, 195, 703, 900) with ±10 / ±100 buttons disabled out of range; the −100 Look here plays 752 − 100.
3. 990 + 10 left out of the edge bucket (it prints the answer 1000's parts); edges are 900 + 100, 1000 − 100, 1xy − 100.
4. Unit 3 sums stay ≤ 99 (2.NBT.6 "up to four two-digit numbers"; 3-digit sums are Unit 4).
5. Unit 4 Q2 twin 54 − 18 has its own follow-up steps (14, 6, 36). Q3 "What do you break first?" has 3 answers instead of a twin. Q4 judge has 3 answers (Yes / too big / too small) instead of a flipping twin.
6. Unit 4 added an Explore tab "275 + 148: a new hundred" (mockup had only the pair + no tens + about).
7. Unit 4 estimate numbers avoid tens of 4 or 5 (no "half way" cases) and never have estimate = exact sum.
8. Unit 4 "Now you try": + / − switch, two linked steppers (sum ≤ 999; take-away answer ≥ 10).
9. Unit 5 "Now you try": tens 0–8, ones 10–19, "Make a new ten" (default 3 tens 12 ones).
10. Unit 5 Practice "order" asks both sums first, then "Is it the same total?"; half the pairs change one number so the answer is No half the time.
11. Unit 5 critique stories never print the claimed answer before the student types the real total ("Sam adds 46 + 38." → … → "Sam got 714. Is he right?").
12. Unit 5 Test "swapped sum" says the totals are the same and asks for b + a (the first total is not printed).
13. Test pictures: only some questions show grey blocks; harder ones are numbers only.

## What could not be done / open items

1. **Unit 1 freeze bug (not fixed, file off-limits):** `units/WithinTwentyFluencyTest.tsx:74–79` `subDecomposeNumberQuestion` — when `start` is 19, `do { sub = randInt(2, 9) } while (sub <= 9)` never ends; the page hangs about 1 draw in 9 (Unit 1 Test question 3). Found by the brute-force check. The Module Test now uses an identical copy with start 11–18 (`units/ModuleTest.tsx`, commented). Fix: `randInt(11, 18)` in the Unit 1 file, then switch the Module Test back to the import.
2. Unit 1 still uses `<select>` answers and MG2-era wording (decision 6).
3. Unit 4 sub3BreakHundred's "Are there enough tens?" is always No (Yes/No balance is across the take-away buckets, not inside this one).
4. Screenshots were taken with a temporary harness (deleted), not the full shell; the u5 screenshot predates a fix that drops "0 tens," from "13 ones." captions.

## To move to shared later

1. `diagrams/Moves.tsx` `StillFrame` / `ShowPlay` / `checkPic` / `planVisual` — the frame-list still-picture + per-step show-me pattern fits any lab that uses `BlockFramePlayer`.
2. `diagrams/easColors.tsx` `pv()` / `Digits` / `DigitsSum` duplicate Place Value's `pvColors.tsx`; one shared place-color module would serve both MG5 labs.
3. A `TypeStep`-level "Look here" for a twin's own follow-ups (Unit 4 Q2 twin reuses the main question's look).

## Verification

- `npx tsc --noEmit -p tsconfig.app.json` — clean.
- `npx eslint` on the lab folder + shell — 0 errors (fast-refresh warnings only, as in other labs; 1 unused-disable warning in the shell inherited from Place Value).
- `npx vite build` — builds.
- `node scripts/english-check.cjs --grade 2` on the 8 unit files + `Moves.tsx` — 350 strings, 9 flags; fixed the place-frame "?" prompt, both "What are N tens worth?" echoes, "left over", the 13-word goal, "close to which hundred"; the rest are CSS / intended.
- Brute force (vite SSR, 400 draws per bucket and per Test question, pictures rendered for the first 15 draws of each step, Module Test 300 draws per question): no throws, no invalid answers, no duplicate or missing options, no forbidden words (carry, borrow, regroup, column, round, digit) in any prompt, hint, show-me, explain, option or wrap-up. "Answer seen before asked" hits were reviewed: all are digits inside another number (463 → "4 6 3"), number-line end labels (the choices), or "10" in "Break a ten into 10 ones"; the one real hit (Unit 5 Test "a + b = b + ?") was rewritten. Yes/No splits 46–55% everywhere they are random; the 3-answer estimate judge ~⅓ each.
- Screenshots (`screenshots/`): `u2-explore-1280.png`, `u3-explore-1280.png`, `u4-explore-1280.png`, `u4-explore-768.png`, `u5-explore-1280.png` (Explore pairs side by side, Now you try, Check Q1 with number pad below the picture), `u4-practice-zerotens-1024.png` (pad to the right of its box, not over the picture). No overlaps seen.
