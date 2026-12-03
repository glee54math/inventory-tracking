# MG5 Even/Odd & Arrays: round 3 fixes (final) (2026-12-03)

- **Input:** `round-3-merged.md` (Fix 11 · Skip 1), with `round-3-curriculum.md` and `round-3-english.md`.
- **No round 4:** these checks are the last ones before Mr. Lee looks.
- Paths: `MG5/EvenOddAndArraysLab/` (`Frames` = `diagrams/Frames.tsx`, units in `units/`).

## 1. Summary

**11 Fixed · 0 Partly fixed · 0 Needs decision · 0 Not fixed.** The Skip item (E1-01 remainder) was not touched. No shared files changed.

## 2. Items

| ID | Status | What changed | Where |
|---|---|---|---|
| C3-01 | Fixed | Small Practice groups (smallEven / smallOdd) of 6+ counters now draw rows of 5 about half the time, like larger groups (3–5 stay in lined-up rows, as one row of 5 would look the same). Brute force: smallEven 1,519 of 3,021 draws with n ≥ 6, smallOdd 964 of 1,969. Test unchanged. | `DeterminingOddAndEven.tsx:373–374` |
| C3-03 + E3-55 | Fixed | Rows-of-5 hint is now "Make pairs of 2. The last one in a row can pair with the next row." (only on rows-of-5 draws; others keep "Make pairs of 2. Count the pairs."). After a wrong try or hint on step 1, a rows-of-5 problem keeps its rows: new `rowsPairedFrame(n)` outlines each pair in place; a pair across a row break gets a soft circle on each counter and a line from the end of the row, between the rows, to the start of the next row. Show me (rows of 5 sliding into pairs) and the step 2–3 pictures are unchanged. Brute force: hint and picture always match; screenshot checked for n = 6, 7, 11, 13, 16, 20. | `Frames.tsx:323–361`; `DeterminingOddAndEven.tsx:404–405`, `:413` |
| C3-02 | Fixed | `pictureB(r, c, cuts)` takes the turned/different cut points. The Test passes `[1/3, 2/3]`: turned 10,041 · different 9,904 · same 10,055 of 30,000. "Same total?" is Yes 67.0%, "same picture?" Yes 33.5%; the fixed "Yes, then No" pattern now wins both only 33.5% of the time (was 50%). Practice keeps ½ turned. Module Test uses the same generator. | `Frames.tsx:861–886`; `RectangularArraysFindingTotalTest.tsx:103–105` |
| C3-04 | Fixed | Half of the "different" pictures B keep A's number of rows (r rows of x, x ≠ c; total always different, checked). In that case the help and explain look at one row: Practice hint "Count one row in each picture.", Show me and explain "Picture A has 4 in each row. Picture B has 5." (explain starts "No."); Test explain "No. Picture A has 4 in each row. Picture B has 5.", Test hint "Count one row of each." The other cases keep their row-count wording. | `Frames.tsx:874–886`; `RectangularArraysFindingTotal.tsx:588–589`, `:634–660`; `RectangularArraysFindingTotalTest.tsx:121–126` |
| E3-52 | Fixed | Practice step 2 explain is always "Picture B has {totalB}." | `RectangularArraysFindingTotal.tsx:618–619` |
| E3-53 | Fixed | Words-only "Can it split?" step 1 explain: "Yes. 16 is even." / "No. 15 is odd." The picture form's last-step explain (`ask(2)`) is unchanged. | `EvenNumbersAsEqualAddends.tsx:560–561` |
| E3-54 | Fixed | "Is Lee right?" step 1 explain: "Yes. Each row gives one addend." / "No. One addend for each row." | `ArraysAsEqualAddendEquations.tsx:652–653` |
| E3-56 | Fixed | Practice title "Picture A and picture B"; the Practice list label stays "Turn it". | `RectangularArraysFindingTotal.tsx:596–597` |
| E3-57 | Fixed | Unit 2 Now you try: "Now you try. Pick how many counters. Tap Play." (matches Unit 1). | `EvenNumbersAsEqualAddends.tsx:340` |
| E3-58 | Fixed | "Do picture A and picture B look the same?" → "Are picture A and picture B the same picture?" in Check 3 and Practice; Test and Module Test: "… Are they the same picture?" | `RectangularArraysFindingTotal.tsx:246`, `:634`; `RectangularArraysFindingTotalTest.tsx:123` |
| E3-59 | Fixed | `vocabulary.md` line refs refreshed for all four units; new rows/notes for the rows-of-5 hint and `rowsPairedFrame`, "Pick how many counters.", the "Picture A and picture B" title, "Are … the same picture?" and the one-row help, the "Can it split?" reason-only explain, and the Unit 4 "Is Lee right?" explain. | `_planning/Grade-2/EvenOddAndArraysLab/vocabulary.md` |
| E1-01 remainder | Skip | Not touched (shared voice map). | — |

## 3. Changed files

All in the MG5 Even/Odd lab; **no shared files**, so no other lab is affected.
- `MG5/EvenOddAndArraysLab/diagrams/Frames.tsx` (new `rowsPairedFrame`; `pictureB` gets `cuts` and `sameRows`)
- `MG5/EvenOddAndArraysLab/units/DeterminingOddAndEven.tsx`
- `MG5/EvenOddAndArraysLab/units/EvenNumbersAsEqualAddends.tsx`
- `MG5/EvenOddAndArraysLab/units/RectangularArraysFindingTotal.tsx`
- `MG5/EvenOddAndArraysLab/units/RectangularArraysFindingTotalTest.tsx`
- `MG5/EvenOddAndArraysLab/units/ArraysAsEqualAddendEquations.tsx`
- `_planning/Grade-2/EvenOddAndArraysLab/vocabulary.md`

## 4. New or changed student text

| Where | Text |
|---|---|
| U1 Practice step 1 hint (rows of 5) `DeterminingOddAndEven.tsx:413` | Make pairs of 2. The last one in a row can pair with the next row. |
| U1 Practice help picture label (screen reader) `:405` | {n} counters in rows of 5, in pairs |
| U2 Explore `EvenNumbersAsEqualAddends.tsx:340` | Now you try. Pick how many counters. Tap Play. |
| U2 "Can it split?" words-only step 1 explain `:561` | Yes. 16 is even. / No. 15 is odd. |
| U3 Check 3 `RectangularArraysFindingTotal.tsx:246` | Are picture A and picture B the same picture? |
| U3 Practice title `:597` | Picture A and picture B |
| U3 Practice step 2 explain `:619` | Picture B has 15. |
| U3 Practice step 4 prompt `:634` | Are picture A and picture B the same picture? |
| U3 Practice step 4, same rows (new case) `:635–657` | Hint: Count one row in each picture. · Show me: Picture A has 4 in each row. Picture B has 5. · Explain: No. Picture A has 4 in each row. Picture B has 5. |
| U3 Test / Module Test `RectangularArraysFindingTotalTest.tsx:123–125` | Picture A is 3 rows of 4. Picture B is 3 rows of 5. Are they the same picture? · Explain (same rows): No. Picture A has 4 in each row. Picture B has 5. · Hint (not shown on Tests): Count one row of each. |
| U4 "Is Lee right?" step 1 explain `ArraysAsEqualAddendEquations.tsx:653` | Yes. Each row gives one addend. / No. One addend for each row. |

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass (no output) |
| `npx eslint` on the lab folder + shell | Pass: 0 errors (63 warnings, all the existing `react-refresh/only-export-components` and one old unused disable in the shell) |
| `npx vite build` | Pass (built in 22.7 s; only the usual chunk-size warning) |
| Test/unit import check | Unchanged: no new imports between Practice and Test files |
| Brute force (esbuild bundle of the real units, rendered with `renderToStaticMarkup`) | **0 errors.** U1: 20,000 problems: answers right, hint ↔ help picture always match, never rows of 5 below 6 counters or in the mixed-up bucket, no "1 pairs"/"3 pair". `rowsPairedFrame` n = 2–20: no NaN. U2: 10,000 "Can it split?" (3,365 words-only): step 1 explain is only "Yes. n is even." / "No. n is odd." U3 Practice: 20,000: kinds turned 9,955 · same 5,027 · different same rows 2,469 · different other rows 2,549; totals and Yes/No right; "different" never has the same total; step 2 explain always "Picture B has N."; title right. U3 Test: 30,000, about a third each (above); no duplicate choices. Module Test: 2,000 builds, always 20 questions. U4: "Is Lee right?" explains have no number. |
| `node scripts/english-check.cjs --grade 2` on the 6 changed code files | 265 strings, 0 task/after-answer/screen strings over the limit; no later-grade words. The new hint (12 words) is flagged only for the taught word *pair*. |
| Browser check | **Not done in the app** (login needed). Instead, the new help picture and the 3-rows-of-4 vs 3-rows-of-5 pair were rendered from the real `Frames.tsx` and screenshot with headless Chromium: `C:\Users\GABRIE~1\AppData\Local\Temp\claude\9e6f54297e792395\675385a7-62b0-45a6-a6b3-93ac186f5331\scratchpad\bf\rows-paired.png` (scratch; it may be cleared). Looked at: pairs read clearly, the row-break line runs between the rows without covering a counter, everything stays inside the picture. The help-ladder walk with voice was not run. |

## 6. Noticed, not fixed

1. The doc comments on `sameTotalQuestion` (`RectangularArraysFindingTotalTest.tsx:91–100`) and the Module Test (`ModuleTest.tsx:38`) still say "look the same?" (code comments only, not student text).
2. On rows-of-5 problems, the step-1 Show me still slides the counters into lined-up pairs (as agreed in round 2); only the hint picture keeps the rows. If Mr. Lee wants the Show me to keep the rows too, it would reuse `rowsPairedFrame` one pair at a time.
3. For an odd rows-of-5 group, the step-1 help picture leaves the last counter alone with no ring (as before, since step 2 asks how many are left over).
