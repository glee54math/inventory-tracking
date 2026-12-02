# MK1 Explore moving pictures, round 3 (final) fixes (2026-12-02)

## Summary
16 Fix items (from `anim-round-3-merged.md`): 16 Fixed, 0 Partly fixed, 0 Needs decision, 0 Not fixed.
3 Skip items left as decided (C3-05, C3-06, E3-33). Final round: no further review round.

Checks: `npx tsc --noEmit -p tsconfig.app.json` passes; `eslint src/pages/math-levels/MK1` 0 errors
(21 warnings, all older); `vite build` passes; `english-check --grade K` on the changed files flags
no new line (its flags are older Key Idea / Practice text left for MK1's full review, plus the
"N dots … N in all" aria label, whose N is always 3–4). Not run: browser walk, real speech, the
10,000-trial generator run (no generator changed; only two hint strings).

## Items
| ID | Status | Change | Where |
|---|---|---|---|
| E3-25 + C3-03 (U4 FEWER) | Fixed | Swap reason "Not yet. Find the group with fewer." (no counts or group names) | `units/ComparingGroupsAndNumerals.tsx` Q2 `why` |
| E3-25 + C3-03 (U4 9 vs 10) | Fixed | "Not yet. Count both groups." | same file, Q4 `why` |
| E3-25 (U4 bigger) | Fixed | "Not yet. Count up. Later is bigger." | same file, Q3 `why` |
| E3-25 (U2 Q2) | Fixed | "Not yet. Look at the shapes." | `units/WritingAndMatchingNumerals.tsx` Q2 `why` |
| E3-25 (U2 Q3) | Fixed | "Not yet. A 5 has a flat line on top." (no "That is 2." over a 2 question) | same file, Q3 `why` |
| C3-01 | Fixed | Twins swapped: Q2's twin = 2 dots, buttons 2 / 5 (answer on the left, where the wrong tap was), look 2 & 5; Q3's twin = 7 dots, buttons 1 / 7 (answer on the right), look 1 & 7 | same file, Q2 / Q3 `twin` |
| C3-02 + E3-26 | Fixed | FEWER twin (A 3, B 8, answer A) keeps its numbers; its own pointer opens "7 and 5" (short row = Group B) with "Look here. The short row has fewer." | `ComparingGroupsAndNumerals.tsx` Q2 `twin.look` |
| C3-04 | Fixed | "One more" counts on: "3 dots." → "One more joins." → "Start at 3. Count on." (start dots numbered 1–3) → "4." on the new dot → "4 in all. One more is the next number." | `diagrams/MovingPictures.tsx` `OneChangePlayer`; Read All line `units/HowManyCardinality.tsx:190` |
| E3-27 | Fixed | "One fewer" first recount step speaks "Count again. 1." | `diagrams/MovingPictures.tsx` `OneChangePlayer` `speak` |
| E3-28 | Fixed | Try-it line: "Start at {start}. Tap Say the next number." before the first tap in every mode; then the count line, plus "A new ten!" only when the count crossed a ten. The fixed 59/60 sentence is gone (Watch "Start at 57" teaches it; the pointer opens it) | `units/CountingOnAndForward.tsx` try-it line |
| E3-29 | Fixed | "Like 5 dots and 1 dot." | `ComparingGroupsAndNumerals.tsx` Just the numbers |
| E3-30 | Fixed | "Upside down, 6 looks like 9." / "Upside down, 2 is not 5." / "Upside down, 1 is not 7." | `WritingAndMatchingNumerals.tsx` `LOOKALIKE_PAIRS` |
| C3-07 + E3-32 | Fixed | Hint "Start at the first dotted circle." (Practice and Test) | `ComparingGroupsAndNumerals.tsx` Practice; `ComparingGroupsAndNumeralsTest.tsx` |
| E3-31 | Fixed | "One more joins." in the caption, Read All line and aria label (matches the Check) | `MovingPictures.tsx`, `HowManyCardinality.tsx` |
| E3-34 | Fixed | vocabulary.md rows: dotted circles, − / = (Unit 4 gone), "how many more" resolved, Just the numbers, try-it line, one more / one fewer, look-alike lines | `_planning/Grade-K/CountingAndCardinalityLab/vocabulary.md` |

## Changed files
- `MK1/CountingAndCardinalityLab/units/WritingAndMatchingNumerals.tsx`
- `MK1/CountingAndCardinalityLab/units/ComparingGroupsAndNumerals.tsx`
- `MK1/CountingAndCardinalityLab/units/ComparingGroupsAndNumeralsTest.tsx`
- `MK1/CountingAndCardinalityLab/units/CountingOnAndForward.tsx`
- `MK1/CountingAndCardinalityLab/units/HowManyCardinality.tsx`
- `MK1/CountingAndCardinalityLab/diagrams/MovingPictures.tsx` (MK1 only)
- `_planning/Grade-K/CountingAndCardinalityLab/vocabulary.md`
- `_planning/reviews/LAB_STATUS.md` (MK1 row)
No shared code changed this round.

## Noticed, not fixed
- Unit 1 try-it: the older "You just started a brand new ten!" feedback still shows on a crossing, next to the new "A new ten!" (same meaning, said twice). For MK1's full review.
- Unit 4 "7 and 5" Read All line says "Group A has more." but not "Group B has FEWER.", which the picture says.
- Older Key Idea / Practice text over K limits (english-check flags `CountingOnAndForward.tsx:460, :532`, `WritingAndMatchingNumerals.tsx:530`): MK1's full review.
