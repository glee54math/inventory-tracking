# MG8 Factors, Multiples & Patterns: round 3 fixes (final round, 2026-12-13)

Fixer: math-lab-fixer. Source: `round-3-merged.md` (with `round-3-curriculum.md`, `round-3-english.md`). Grade 4, read-aloud on, iPad.

## 1. Summary

**Fixed: 19 · Partly fixed: 0 · Needs decision: 0 · Not fixed: 0 · Skipped as agreed: 1 (C2-14).**

All the merged rows are done, plus the Polish items from both reports. No shared code changed; every change is in this lab, so `SHARED_FIXES_LOG.md` gets no entry. The review is now in the lab through `CellsStep.inputText`. MG8 Multiplicative Comparison already sets its own `inputText` on its sign Tests, so a shared change would have fixed nothing there.

## 2. Item table

| ID | Status | What changed | Where |
|---|---|---|---|
| C3-01 (Major) | Fixed | The Practice whole list's board is now on the Problem (`board: st.board`), so it gets `has-board` and the full-width work column. The directions moved into the story above the board, because the step card now sits under the 13–14 line board. The card says "When the board is done, tap Check." As a safety net, written lines in this lab wrap instead of scrolling sideways. Measured at 6 sizes with the rail: 0 px past the edge, 0 lines scroll, every box and sign is hit-testable. | `units/FactorPairs.tsx` `wholeListProblem`; `MG8_..._styles.css` (`.fmp-lab .wl-line`) |
| C3-02 (Major) | Fixed | `claimQ` is keyed by the claim (`n: 2000 + k`, `m`: the word), not by k × j. 0 repeats in 20,000 sittings; claim slots 50.0% Yes. | `units/MultiplesTest.tsx` `claimQ` |
| C3-06 | Fixed (option B, lead) | On a stop line where the number is already the other factor (42 → Try 7, 56 → Try 8, 90 → Try 10), ✓ with the other factor now counts too, when the next line is a TAPPED 🛑. 🛑 on the stop line stays right. Empty past the stop now counts as its own value (`EMPTY_PAST`), so "tapped 🛑" can be told apart; empty or 🛑 past the stop are still right, through `accept`. Practice feedback for the B way: "8 × 7 is 7 × 8. You've reached the other half. Tap stop 🛑 on the Try 9 line." and "8 × 7 is a pair you already have. Count it once." The count and all-factors answers don't change. Hint and Show me still teach 🛑. Written into plan.md. | `fmKit.tsx` `listTestStep` (`stoppedOn`, `accept`, `diagnose`) |
| C3-03 + E3-01 | Fixed (in the lab) | Whole list `inputText`: "Try 3. Cross ✗. Try 7. Check ✓. 7 × 8 = 56. Try 9. Stop 🛑. Try 10. Empty. 56 has 5 factor pairs. All factors: …" (☐ for an empty number box). Sort `inputText` and `answerLabel`: "31: P, prime. 49: C, composite. 47: empty." The voice says the words and skips the signs. | `fmKit.tsx` `listTestStep`, `sortText`; `units/PrimeCompositeTest.tsx` `sortOf`; `units/PrimeComposite.tsx` (Practice sort chip, `withSortLabel`) |
| C2-09 / C2-12 (C3-07) | Fixed | Each "1 and 2" claim has an `upTo`. A wrong tap replays only up to that claim's reason: claims about 1 → line 1; "every prime is odd" and "2 is prime" → line 2, which never reaches "2 is the only even prime"; "every even past 2" → line 3. | `units/PrimeCompositeTest.tsx` `ONE_TWO`; `units/PrimeComposite.tsx` `oneTwoProblem` |
| C3-04 | Fixed | The two Unit 3 Sorts are `sortOf("a")` and `sortOf("b")`. "b" leaves out "a"'s numbers, and only "a" may hold 1. Sorted numbers are 11–59 (plus one prime past 60) and go in `answers`, so no other question prints them. Unit 3: 0 shared numbers between the Sorts, and 0 sorted numbers in another question (20,000 sittings). Module Test: 6 of 20,000 (0.03%, `distinctQ`'s 80-redraw fallback). | `units/PrimeCompositeTest.tsx` |
| C2-11 (C3-05) | Fixed | The Unit 4 tiles slots add 2–3 and 4–5 (`shapeSmallQ`, `shapeBigQ`). The Module Test keeps 2–5. 0 repeats in 20,000 sittings. | `units/NumberShapePatternsTest.tsx` |
| E3-02 | Fixed | Whole-list Show me and Correct answer: one sentence per line, sign word then sign ("Try 3. Cross ✗."); no "·". | `fmKit.tsx` `listTestStep` (`text`) |
| E3-03 | Fixed | "Look again at the Try 9 line. …", "On the Try 9 line, leave the blank empty. …", "Tap a sign on the Try 9 line. …". | `fmKit.tsx` `diagnose` |
| E3-04 | Fixed | Sieve hint with nothing to cross out: "Skip count by 7. Is every multiple of 7 here crossed out already?" | `fmKit.tsx` `sieveStep` |
| E3-05 | Fixed | Sieve explain: "You crossed out 9 and 15." (with `listAnd`). | `fmKit.tsx` `sieveStep` |
| E3-06 | Fixed | Bare between line prompt: "Find the multiples of 7 just before and just after 60." | `units/Multiples.tsx` `followUps` |
| Out-of-lane (English) | Fixed | "Factor or multiple?" step 2 asks the other relation from step 1's right sentence ("9 is a factor of 63" → "63 is a ☐ of 7"; "63 is a multiple of 7" → "9 is a ☐ of 63"). `whichTrue` returns `bigFirst`. Step 2 is still about 50/50. | `units/FactorPairs.tsx` `whichTrue`, `wordsProblem` |
| E3-07 | Fixed | "After stop 🛑, leave the next lines empty." in the prompt, the hint and the diagnose (one `AFTER_STOP` constant). | `fmKit.tsx` |
| E3-08 | Fixed | "Which is the smallest composite? ☐" (Practice, Unit 3 Test, Module Test). | `units/PrimeCompositeTest.tsx` |
| E3-09 | Fixed | "There are no ones." in the caption; the picture label is "no ones" too. | `diagrams/fmScenes.tsx` `termSay`, `pairsFrames` label |
| E3-10 | Fixed | vocabulary.md brought up to date with rounds 1–3 (see section 3). | `_planning/Grade-4/.../vocabulary.md` |
| E3-11 | Fixed, differently | The story is now the whole-list directions (the Test's prompt), above the board, so nothing is read before what it refers to. This was needed for C3-01 anyway. | `units/FactorPairs.tsx` |
| C3-08 (Polish) | Fixed | The loose pile is a heap (a sunflower spiral, each square turned a little), not rows of 5, so 18 squares never look like 4 rows. | `diagrams/fmScenes.tsx` `Pile`, `pileSide` |
| C3-09 (Polish) | Fixed | `textFrames` takes an optional `lead`. The "1 and 2" Watch / Check start frame shows "1 = 1 × ?    2 = 1 × ?" (spoken "1 equals 1 times what? …"). | `diagrams/fmScenes.tsx`; `units/PrimeComposite.tsx` `ex12` |
| C2-14 | Skipped (agreed) | Shared step meter; noted for Mr. Lee. | |

## 3. Changed files (round 4 would re-check these; all lab-only, no other lab affected)

- `src/pages/math-levels/MG8/FactorsMultiplesAndPatternsLab/fmKit.tsx`
- `.../units/FactorPairs.tsx`
- `.../units/Multiples.tsx`
- `.../units/MultiplesTest.tsx`
- `.../units/PrimeComposite.tsx`
- `.../units/PrimeCompositeTest.tsx`
- `.../units/NumberShapePatternsTest.tsx`
- `.../diagrams/fmScenes.tsx`
- `src/pages/math-levels/MG8/MG8_FactorsMultiplesAndPatternsLab_styles.css`
- `_planning/Grade-4/FactorsMultiplesAndPatternsLab/vocabulary.md`, `plan.md`

Not touched: `*Old.tsx`, `cfu.tsx`, `FactorRainbow.tsx`, the shell, `ModuleTest.tsx` (it still imports `sortQ` and `shapeQ`, whose behavior there is the same) and all shared code.

## 4. New or rewritten student text

- Whole-list story (Practice): "Find every factor pair of 96. Go in order. Tap check ✓, cross ✗ or stop 🛑. Type the other factor only on a check ✓ line. After stop 🛑, leave the next lines empty." Step card: "When the board is done, tap Check."
- Whole-list hint: "Go in order: 1, 2, 3 and so on. Stop when the number you try, times itself, is past 96. After stop 🛑, leave the next lines empty."
- Whole-list Show me / Correct answer: "Watch: Try 1. Check ✓. 1 × 70 = 70. Try 2. Check ✓. 2 × 35 = 70. Try 3. Cross ✗. … Try 9. Stop 🛑. 70 has 4 factor pairs. All factors: 1, 2, 5, 7, 10, 14, 35, 70."
- Test review (Your answer): same form plus "Try 10. Empty." and "7 × ☐ = 42." for a ✓ with an empty box.
- Diagnose:
  - "Tap a sign on the Try 9 line. Is 9 a factor of 70? Is 9 × 9 past 70?"
  - "Look again at the Try 9 line. Is 9 a factor of 70? Is 9 × 9 past 70?"
  - "Look again at the Try 6 line. 6 × what = 72?"
  - "On the Try 3 line, leave the blank empty. Type the other factor only on a check ✓ line."
  - "After stop 🛑, leave the next lines empty."
  - "8 × 7 is 7 × 8. You've reached the other half. Tap stop 🛑 on the Try 9 line."
  - "8 × 7 is a pair you already have. Count it once."
- Sort chip / review: "17: P, prime. 21: C, composite. 1: N, neither." ("empty" for an empty box).
- Sieve: "Skip count by 7. Is every multiple of 7 here crossed out already?" / "You crossed out 9 and 15."
- Unit 1: "Find the multiples of 7 just before and just after 60."
- "Factor or multiple?" step 2: "63 is a ☐ of 7." / "9 is a ☐ of 63." (the existing templates, chosen opposite to step 1).
- "1 and 2": "Which is the smallest composite? ☐". The Watch lead is "1 = 1 × ?    2 = 1 × ?".
- Pairs caption: "10 is even. The tens are all pairs. There are no ones." The picture label is "no ones".

`node scripts/english-check.cjs --grade 4` on the changed files: 0 sentences over 18 words; the only flags are the ones already there (if-first, "not a factor").

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass |
| `npx eslint` on the 8 touched TS/TSX files | 0 errors (only the usual `react-refresh/only-export-components` warnings) |
| `npx vite build` | Pass, no import warnings |
| Test/unit import check | No new imports between a unit and its Test (`sortText` comes from `fmKit`) |
| Brute force, 3,000 draws per Practice kind (20 kinds, esbuild bundle of the real files) | 0 crashes; 0 "R 0", "0 groups", "1 groups", "1 ones", "0 ones". Yes splits: 47.9–51.3% |
| Brute force, 20,000 sittings each (4 Unit Tests + Module) | 0 repeats in every Test (Sorts compared by their numbers); Yes 49.8–50.1% everywhere. Unit 3: Sorts share 0 numbers; a sorted number appears in another question 0 times (Module: 6 of 20,000) |
| Whole-list grading, all 46 pool numbers × 6 builds, engine `check()` | 3,741 boards, 0 mismatches. Right: empty past the stop; 🛑 past the stop; option B on 42, 56, 90. Wrong: ✓ or ✗ past the stop; stop line empty or ✗; spare box typed; past-the-stop box typed; count off; B with the next line empty; B with count + 1; B with a wrong factor; B then ✓ after |
| Headless Edge (CDP, Node 22), Practice whole board for 96 with the rail | 1366×1024, 1180×820, 1133×744, 1024×768, 820×1180, 768×1024: `has-board` at each; board 947 / 763 / 719 / 634 / 703 / 659 px; 0 px past the edge; 0 lines scrolling; 59–64 boxes and signs per board, all hit-test to themselves after scrolling into view |
| Test review screenshot | Signs show as "Check ✓ / Cross ✗ / Stop 🛑 / Empty" and "P, prime" at 820×1180 and 1180×820 |

Screenshots (`screenshots/round-3-fixes/`):
- `u2-practice-wholelist-{1366x1024,1180x820,1133x744,1024x768,820x1180,768x1024}.png`
- `u2-practice-wholelist-check-line-1133x744.png` (a ✓ line with its box, typed 96)
- `u2-practice-wholelist-wrong1-1133x744.png` (named feedback)
- `test-review-signs-820x1180.png`, `test-review-signs-1180x820.png`
- `u2-check-q1-pile-820x1180.png` (the heap of 18)
- `u3-practice-1and2-start-820x1180.png`

The temporary harness (`fm3fix-harness.html`, `src/fm3fixHarness.tsx`) and the scratch scripts are deleted.

Not run this round: a help-ladder walk with sound on, and dark mode. The changes are text and grading; the ladder code is unchanged.

## Decided while Mr. Lee was away

1. **C3-06, option B:** the lead's call, built as above. The "other half" ✓ needs a tapped 🛑 on the next line; an empty next line is wrong, with a named hint.
2. **Practice whole list: the directions are the story** (above the board), and the step card under the board says "When the board is done, tap Check." With the board full width, the card sits under 13–14 lines, so directions there would have been read after the board. The words match the Test's prompt.
3. **Lines in this lab wrap** when they don't fit (a safety net; at iPad sizes nothing wraps now).
4. **Test Sorts use numbers 11–59** (plus a prime past 60, and 1 in the first Sort only). This keeps the no-repeat check working (it skips numbers under 10), and 10 is left out because "Stage 10" is printed in Unit 4. Practice Sort still draws small numbers.
5. **Unit 4 tiles slots:** 2–3 and 4–5 added per stage.
6. **The review fix stays in the lab** (`inputText`), not in shared `studentAnswerText`: MG8 Multiplicative Comparison already has its own `inputText`, so a shared change would have changed nothing there.
7. **C3-08:** a sunflower heap instead of rows of 5. The pile is not counted (the words give the number), so the chunk-by-5 rule does not apply.

## Noticed, not fixed

- In Practice, if a student uses the B way (✓ on the "other half" line) and misses something else, the per-box marks paint that ✓ and its box red, because they compare to the stored answer 🛑. The named feedback points at the real error. Fixing it needs a shared "marks follow `accept`" option.
- In the Module Test, a sorted number shows in another question in 0.03% of sittings (`distinctQ` gives up after 80 redraws).
- "You crossed out …" also shows after Show me, where the student only watched. It is the agreed rewrite; "These are crossed out: …" would fit both cases.
- `LAB_STATUS.md` was not updated: this is the lead's wrap-up step.
- Rule proposals from both reports (curriculum §7, English §6) are for Stage 6.
