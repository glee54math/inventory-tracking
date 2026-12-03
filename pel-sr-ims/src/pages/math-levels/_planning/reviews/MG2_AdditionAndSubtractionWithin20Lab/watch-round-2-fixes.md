# MG2 Units 1–6 Watch, round 2 (final) fixes (2026-12-03)

Source: `watch-round-2-merged.md` (details from `watch-round-2-curriculum.md`, `watch-round-2-english.md`).

## 1. Summary

**Fixed 9 · Partly fixed 0 · Needs decision 0 · Skipped 1 (E2-05, by the merged list).** C1-08 (four Unit 5
pictures moving at once) left as is per the merged list, for Mr. Lee's hand check.

## 2. Items

| ID | Status | What changed | file:line |
|---|---|---|---|
| C2-01 (a) | Fixed | When the extra-tab tour starts, the carousel root's height is held as its `minHeight` until the tour ends (`endTour`), the student takes over (`endTourByHand`) or `paused` turns on, so nothing below moves up. | `shared/anim/ExploreCarousel.tsx:199-201` (state), `:247-256` (`startTour`), `:257-260` (`endTour`), `:234` (`endTourByHand`), `:279` (`paused`), `:500` (root style) |
| C2-01 (b) | Fixed | The tour starts only if the right side is still talking (`R.speak`); otherwise the pair stays and `passDone()` fires (Unit 5 row 2 still starts after row 1). If the student taps outside during a tab (it goes quiet), the remaining tabs are skipped and the carousel goes back to the pair after that tab. The quiet tour (`tourLoud`) is removed. Doc comment updated. | `ExploreCarousel.tsx:81-94` (doc), `:376-385`, `:418-421` |
| C2-02 | Fixed | Staged (talking) play: "10!" and strip 1 appear on beat 3 ("7 + 3 = 10."), strip 2 and the total (the "?" goes away) on beat 4 ("10 + 1 = 11."), with a short pop, instead of on the hop clock. Unstaged runs (Unit 5, CFU, Show me) unchanged. Also covers Now you try's Making ten ▶️ Play (same `captions` prop). | `MG2/.../diagrams/KeepBreakFrames.tsx:249-251` (`stagedOnce`), `:316-324` (timeline skips these when staged), `:394-421` (phase-driven effect), `:166-171` (doc) |
| E2-01 | Fixed | smallFirst caption beat 1: "7 is closer to 10. Keep 7 whole." | `KeepBreakFrames.tsx:466` |
| E2-02 + C2-04 | Fixed | New opt-in `sayMoreFewer` on `CompareLoop` (gap mode): last caption "5 extras. Lily has 5 more. Ben has 5 fewer." (names in row colors). Used only by the Unit 4 Watch Compare tab; CFU / Show me keep "The gap is 5." Mr. Lee's on-screen line unchanged. | `diagrams/JoinAnimations.tsx:608`, `:699-712`, `:729-745`; `units/PutTogetherCompareWordProblems.tsx:265` |
| E2-03 | Fixed | Unit 6 left key line: "Is 6 + 3 the same as 5 + 3? Add up each side." (colors unchanged). | `units/EqualSignAndEquations.tsx:335-336` |
| C2-03 | Fixed | `useHops` divides the measured offsets by the stage's CSS scale (`getBoundingClientRect().width / offsetWidth`), so counters start at their source inside `FitWidth` / `ShrinkToFit`; the lift is computed from the scaled offset. Same fix in `useFlip` (reviewer's "and useFlip"; nothing scaled uses it today). No change when unscaled (scale 1). | `shared/anim/motion.ts:27-32` (`stageScale`), `:46-57`, `:96-104` |
| C2-05 | Fixed | Unit 5 flu-order Look here: `setMode("three")`, `setLoud(true)`, `player.playOnceAfterScroll()`; plays after the "Look here" line, with its voice. | `units/FluencyFactsWithin20.tsx:614-620` |
| E2-04 | Fixed | Unit 2 key line ends "Break apart 4." (same as the spoken caption). | `units/MakingTenAndDecomposing.tsx:363-364` |
| E2-06 | Fixed | Tab row label "Watch" in Units 4, 5, 6 (Unit 2 was already "Watch"). Now you try pickers keep "Show". | `PutTogetherCompareWordProblems.tsx:221`, `FluencyFactsWithin20.tsx:362`, `EqualSignAndEquations.tsx:326` |
| E2-05 | Skipped | Merged list: skip (reviewer: leave). | — |

## 3. Changed files

Shared (affect every lab using them):
- `src/pages/math-levels/shared/anim/ExploreCarousel.tsx`: only pair layouts with 3+ examples change behavior (the tour). Labs: MG1 ComparingTwoDigitNumbers, TenMoreTenLess, TensAndOnes; MG2 U2, U4, U5 row 1, U6; MG3 ComparingOrderingLength, MeasuringWithUnits; MG4 ComposingShapes, DefiningAttributes, PartitioningShapes; MK1 ComparingGroupsAndNumerals, CountingOnAndForward, WritingAndMatchingNumerals; MK2 WordProblemsWithin10. Tabs layouts and 2-example pairs are untouched.
- `src/pages/math-levels/shared/anim/motion.ts`: `useHops` / `useFlip` in every lab; changes only where the stage is CSS-scaled (FitWidth / ShrinkToFit), e.g. MG2 TwoSides and Part missing in a pair column, MK2 FitWidth story players.

MG2 only:
- `MG2/AdditionAndSubtractionWithin20Lab/diagrams/KeepBreakFrames.tsx`
- `MG2/AdditionAndSubtractionWithin20Lab/diagrams/JoinAnimations.tsx`
- `MG2/AdditionAndSubtractionWithin20Lab/units/MakingTenAndDecomposing.tsx`
- `MG2/AdditionAndSubtractionWithin20Lab/units/PutTogetherCompareWordProblems.tsx`
- `MG2/AdditionAndSubtractionWithin20Lab/units/EqualSignAndEquations.tsx`
- `MG2/AdditionAndSubtractionWithin20Lab/units/FluencyFactsWithin20.tsx`

No Practice, CFU question, Test or Module Test text changed, so nothing to follow through there; no vocabulary added or removed.

## 4. New or rewritten student text

- `KeepBreakFrames.tsx:466` (spoken caption, Unit 2 Watch left, beat 1): "7 is closer to 10. Keep 7 whole." (was "Keep the bigger number whole: 7.")
- `JoinAnimations.tsx:705` (spoken caption, Unit 4 Watch Compare tab, last beat): "5 extras. Lily has 5 more. Ben has 5 fewer."
- `EqualSignAndEquations.tsx:336` (Unit 6 Watch left key line): "Is 6 + 3 the same as 5 + 3? Add up each side."
- `MakingTenAndDecomposing.tsx:364` (Unit 2 Watch left key line): "4 + 7. 7 is closer to 10. Keep 7 whole. Break apart 4."
- Tab row label "Watch": `PutTogetherCompareWordProblems.tsx:221`, `FluencyFactsWithin20.tsx:362`, `EqualSignAndEquations.tsx:326`.

None states a Check answer (Unit 2: 6, 1, 15, 2, 4, 14; Unit 4: 9, 4, 1, 4, 4).

## 5. Verification

- `npx tsc --noEmit -p tsconfig.app.json`: **0 errors in the changed files and in all of MG2 / shared.** The run reports 9 errors, all in `MG5/EvenOddAndArraysLab` (ModuleTest.tsx imports names not exported by `DeterminingOddAndEvenTest.tsx`): uncommitted MG5 work in progress in the same working tree, not touched by this round.
- `npx eslint` on the 8 changed files: 0 errors (only the existing react-refresh warnings).
- `npx vite build` (run twice): **fails, only on the same MG5 import error** (rollup: `smallEvenCountQuestion` not exported). Nothing in MG2 or shared is reported.
- Test/unit import check: no Test or unit import changed.
- Generator brute force: no generator changed (all edits are Explore pictures, captions and the carousel).
- `node scripts/english-check.cjs --grade 1` on the 6 MG2 files: 274 strings, 0% over the limit in every kind; 10 flags, all previously accepted ("whole" homophone, "them" in Match them up, "in all"); the new caption is flagged only for "whole", as before.
- Browser checks at 820×1180: **not done** (no browser run this round). Owed for the hand check: the Unit 2 left with real speech (strip 2 and 11 now wait for "10 + 1 = 11"), the tour not starting after a tap in the Check, the held height during a tour, and Part missing / TwoSides hops in a 300 px column.

## 6. Noticed, not fixed

- `KeepBreakFrames` doc comment at `:166-168` still describes the unstaged caption order "7 + 4. Keep 7 whole." for `captions` without `smallFirst`; accurate for that case, kept.
- After a tour, going back to the pair releases the held height; if the extra tab was taller than the pair, the content below moves back up once at that moment (it had moved down when the tab grew). Only when the student is still listening (C2-01 b), so rarely under the number pad.
- If the student taps outside during an extra tab, that tab finishes silently before the carousel goes back to the pair (one switch, needed to return to the pair).
- C1-08 remainder (Unit 5: four pictures move after row 2 starts): left per the merged list, for Mr. Lee.
