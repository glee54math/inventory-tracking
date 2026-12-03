# MG5 Even/Odd & Arrays: round 2 fixes (2026-12-03)

Fixer: math-lab-fixer, from `round-2-merged.md` (18 Fix, 2 Skip). Mr. Lee away; [away] item C2-02 done as decided (option a).
Not committed. No shared files, `MG2/`, Place Value to 1000, LAB_STATUS, glossary or rule files touched.

## 1. Summary

**18 Fix items: 18 Fixed, 0 Partly, 0 Needs decision, 0 Not fixed.** 2 Skip items left alone (E1-01 remainder, C1-06 remainder).

## 2. Item table

Paths: `MG5/EvenOddAndArraysLab/` (`Frames` = `diagrams/Frames.tsx`, units in `units/`).

| ID | Status | What changed | Where |
|---|---|---|---|
| C2-01 | Fixed | Make a pair has its own layout: made pairs stand in a strip at the top (pair rows y 30 / 62, outlined); loose counters stay mixed up in a lower area (7 × 3 grid, y 108–200, new `looseScatterPos`); the picture is 220 tall (`MADE_H`). An odd group's last counter slides up beside the pairs with the ring. Script check: 119 states (n 2–20 × every tap 0..P), closest two counters 26 px (counter width 22), ringed counter ≥ 30.5 px from any other, no loose counter touches a pair outline, none off the picture. Optional part (Explore 9 / Check 1 `pairUpFrames` scatter) not done; only the Make a pair picture was in the agreed change. | `Frames.tsx:241–282` (`MADE_H`, `looseScatterPos`, `madePairsFrame`), `pairOutlines` top/bot params `:200`; `DeterminingOddAndEven.tsx:318` |
| C2-02 [away] | Fixed | Larger Practice groups (largerEven / largerOdd) draw rows of 5 about half the time (3,050 vs 2,970 of 6,020 draws), lined-up rows otherwise; small buckets and mixed-up unchanged; Test and Checks 2/4 unchanged. Rows-of-5 draws' step 1 hint: "Make pairs of 2. Pair across the rows too." Show me already animates rows of 5 into pairs. | `DeterminingOddAndEven.tsx:370–373`, `:410` |
| C2-03 + E2-40 | Fixed | New `pictureB(r, c)`: B is A turned (½), a different array c rows of x, x ≠ r (¼: different total, different rows), or the same array (¼). Test `sameTotalQuestion`: both Yes/No questions now show the two grey arrays (no colors, no totals), prompt "Picture A is r rows of c. Picture B is … Do they have the same total?" / "…Do they look the same?"; explains per case. Practice "Turn it": story uses the Test words; steps total A, total B, "Do picture A and picture B have the same total?", "Do picture A and picture B look the same?" (replaces "Which picture has more rows?"); Show me / hints / explains / wrap-up per case; turned case's explain "No. Turn picture A. You get picture B. Different picture." Module Test picks this up (same generator). | `Frames.tsx:821–835`; `RectangularArraysFindingTotalTest.tsx:91–126`; `RectangularArraysFindingTotal.tsx:569–668` |
| C2-04 | Fixed | Unit 3 Now you try starts at 2 rows of 3. | `RectangularArraysFindingTotal.tsx:360–362` |
| C2-05 | Fixed | "Can it split?" Show me on step 1 uses `splitShow` (stops at "Split each pair.", no ring, empty equation): words-only form plays `splitShow(n, seed)`; picture form plays its first 2 frames with no ring. Step 2 Show me unchanged. | `EvenNumbersAsEqualAddends.tsx:589–591`, `:619–620` |
| C2-06 | Fixed | Check 3 "How many squares are in picture A / B?" each has its own picture: ask/wrong = the two banded arrays; show-it plays that array's row-adding (`arrayAddFrames(2, 5)` / `(5, 2)`, captions on). The two Yes/No steps go back to the two banded arrays. | `RectangularArraysFindingTotal.tsx:87–88`, `:219`, `:229`, `:242` |
| C2-07 | Fixed | Left-over diagnose guarded: `v === P && P !== left`. Brute force: no diagnose fires on a right answer. | `DeterminingOddAndEven.tsx:427` |
| E2-39 | Fixed | "Sam put 13 counters in pairs. 1 was left over. He mixed them up. Is 13 odd or even now?" / "…None were left over. …" (Unit Test + Module Test). | `DeterminingOddAndEvenTest.tsx:116` |
| E2-41 | Fixed | "Look at both totals." / "Look again at both totals." | `RectangularArraysFindingTotal.tsx:240–241` |
| E2-42 | Fixed | Check 2 "Add all 4 rows. How many in all?"; Practice "Add all {rows} rows. How many in all?" | `RectangularArraysFindingTotal.tsx:165`, `:461` |
| E2-43 | Fixed | Frame and key line: "This is an equation. 3 + 3 + 3 + 3 = 12. It is a number sentence." | `Frames.tsx:711`; `ArraysAsEqualAddendEquations.tsx:332` |
| E2-44 | Fixed | "Each row gives one addend. How many rows?" (columns likewise). | `ArraysAsEqualAddendEquations.tsx:470` |
| E2-45 | Fixed | Every "That is the pairs/rows/columns." → "That is how many pairs/rows/columns." (U1 ×3, U3 ×7, U4 ×2). | `DeterminingOddAndEven.tsx:121`, `:214`, `:427`; `RectangularArraysFindingTotal.tsx:106`, `:144`, `:210`, `:221`, `:231`, `:292`, `:422`; `ArraysAsEqualAddendEquations.tsx:199`, `:220` |
| E2-46 | Fixed | "Is 16 even?" | `EvenNumbersAsEqualAddends.tsx:105` |
| E2-47 | Fixed | "Lee is right. Now you try. Here are 10 counters. …" | `EvenNumbersAsEqualAddends.tsx:510` |
| E2-48 | Fixed | Words-only odd step 2: "Look at the pairs. How many are left over?" (picture shows the pairs). | `EvenNumbersAsEqualAddends.tsx:602` |
| E2-49 | Fixed | "Now you try. Pick how many counters. Tap Make a pair." | `DeterminingOddAndEven.tsx:343` |
| E2-50 | Fixed | "Mixing them up does not change the number." | `DeterminingOddAndEven.tsx:454` |
| E2-51 | Fixed | Unit 3 rows key line: "This is an array. 3 rows. 4 in each row. Add 4 for each row. Skip count by 4s: 4, 8, 12. 12 in all." (4s spoken "fours"). | `RectangularArraysFindingTotal.tsx:333` |
| E1-01 rem., C1-06 rem. | Skip | Not touched. | — |

## 3. Changed files

All in the MG5 Even/Odd lab; no shared file changed, no other lab affected.
- `MG5/EvenOddAndArraysLab/diagrams/Frames.tsx` (`pairOutlines` params, `MADE_H`, `looseScatterPos`, `madePairsFrame`, eqWord caption, new `pictureB`)
- `units/DeterminingOddAndEven.tsx`, `units/DeterminingOddAndEvenTest.tsx`
- `units/EvenNumbersAsEqualAddends.tsx`
- `units/RectangularArraysFindingTotal.tsx`, `units/RectangularArraysFindingTotalTest.tsx` (Module Test uses its `sameTotalQuestion`; `ModuleTest.tsx` itself unchanged)
- `units/ArraysAsEqualAddendEquations.tsx`
- `_planning/Grade-2/EvenOddAndArraysLab/vocabulary.md` (picture A/B, equation, addend rows updated)

## 4. New or rewritten student text

- **U1:** "Now you try. Pick how many counters. Tap Make a pair."; hint "Make pairs of 2. Pair across the rows too."; "That is how many pairs. How many have no partner?" (Check 2, Check 4, Practice); wrap-up "… Mixing them up does not change the number."; Test "Sam put N counters in pairs. 1 was left over. He mixed them up. Is N odd or even now?" / "Sam put N counters in pairs. None were left over. …".
- **U2:** "Is 16 even?"; "Lee is right. Now you try. Here are N counters. N = ☐ + ☐."; "Look at the pairs. How many are left over?".
- **U3:** key line "This is an array. 3 rows. 4 in each row. Add 4 for each row. Skip count by 4s: 4, 8, 12. 12 in all."; "Add all 4 rows. How many in all?" (Check 2) / "Add all N rows. How many in all?" (Practice); "Look at both totals." / "Look again at both totals."; "That is how many rows. …" / "That is how many columns. How many squares?" (7 lines). Practice Turn it: story "Picture A is r rows of c. Picture B is x rows of y."; "Do picture A and picture B have the same total?" (hint "Look at both totals.", Show me "Both have 12." / "Picture A has 12. Picture B has 15.", explain "Yes. Both have 12." / "No. 12 and 15 are not the same."); "Do picture A and picture B look the same?" (hint "Count the rows in each picture.", Show me "Both are 3 rows of 4." / "Picture A has 3 rows. Picture B has 4 rows.", explain "Yes. Both are 3 rows of 4. The same picture." / "No. Turn picture A. You get picture B. Different picture." / "No. Picture A has 3 rows. Picture B has 4 rows."); explain "Picture B has 15." (different total); wrap-ups "Both are 3 rows of 4. Same total: 12. Same picture." / "Picture A has 12. Picture B has 15. Different totals." Test explains "No. Picture A has 12. Picture B has 15." / "Yes. Both are 3 rows of 4.".
- **U4:** "This is an equation. 3 + 3 + 3 + 3 = 12. It is a number sentence." (frame + key line); "Each row gives one addend. How many rows?" / "Each column gives one addend. How many columns?"; "That is how many rows. Count one row." (×2).

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass (exit 0) |
| `npx eslint` lab folder + shell | 0 errors (react-refresh warnings and the shell's unused-disable warning as before) |
| `npx vite build` | Pass (only the usual chunk-size warning) |
| Test/unit import check | Unchanged: Test files import only `diagrams/Frames` + shared code (`pictureB` lives in Frames) |
| C2-01 overlap script (`scratchpad/r2/overlap.mjs`, real `madePairsFrame` via vite SSR) | 119 states (n 2–20 × taps 0..P): **no overlaps**; closest two counters 26.0 px (≥ 22 px counter width); ringed counter ≥ 30.5 px; no loose counter on a pair outline; all inside the 320 × 220 picture |
| Brute force (`scratchpad/r2/brute.mjs`; round-1 script + new tallies) | 72,500 Practice problems, every picture state × none/wrong/Show me, 4,000 sittings per Unit Test, 5,000 Module Tests: **0 problems** (no NaN/undefined, no "1 pairs/rows…", no duplicate choices, no diagnose firing on a right answer: C2-07's old finding is gone). Tests 10 / pass 9; Module 20 / pass 19; 0 repeated questions. **C2-03 Yes/No:** Unit 3 Test same total? Yes 2,984 / No 1,016; look the same? No 2,997 / Yes 1,003; Module Test 3,752/1,248 and 3,753/1,247; Practice Turn it (Yes/No 2,588, Yes/Yes 1,231, No/No 1,181). No Yes/No question without a picture. **C2-02:** larger Practice rows of 5 3,050 vs lined-up 2,970. |
| `node scripts/english-check.cjs --grade 2` (shell + lab, `--all`) | Task 0/146 over, after-answer 0/20, screen 0/25, other 1/166 (the CSS string, as before). No later-grade words. |
| Screenshots (Edge headless, static render + lab CSS) | `C:\Users\Gabriel Lee\AppData\Local\Temp\claude\9e6f54297e792395\675385a7-62b0-45a6-a6b3-93ac186f5331\scratchpad\r2\mg5eo-r2-pics.png`: Make a pair 14 at 0 / 3 / 7 taps, 16 at 5, 18 at 4, 8 at 2, 9 done (ring), 19 done (ring), 20 at 6; Practice rows of 5 (15); two grey arrays same (3×4, 3×4), different (3×4, 4×5), 5×5 + 5×5; U4 equation frame. All looked at: pairs strip and loose area never touch; two arrays fit side by side. |
| NOT checked | The running app (login-gated): Make a pair tap timing/voice on iPad, the 7-step Check 3 column at 820 × 1180, number-pad placement, Look-here jumps, help-ladder walk with spoken log. |

## 6. Noticed, not fixed

1. **U1 small Test questions** (smallPairs / smallLeftover / smallClassify, n up to 10) also draw rows of 5 (5 + up to 5), while small Practice buckets stay two lined-up rows. The agreed change covered larger groups only; round 3 may want small buckets to mix in rows of 5 as well.
2. **Explore 9 example and U1 Check 1 show-it** (`pairUpFrames(…, "scatter")`) still pass counters close (about 14–19 px) mid-slide; the curriculum report called this optional.
3. **Unit 3 Test `turnedTotalQuestion`** still says "Turn picture A. You get picture B." Practice now says it only in the turned case's explain; Explore "Turn it" teaches the move.
4. **Make a pair outline:** the ringed leftover's ring overlaps the edge of the last pair's soft outline by a few px (same as `pairedFrame` everywhere); counters themselves are clear.
