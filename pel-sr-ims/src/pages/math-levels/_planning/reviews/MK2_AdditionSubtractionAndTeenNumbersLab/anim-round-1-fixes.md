# MK2 Explore animations, round 1 fixes (2026-12-01)

Applied from `anim-round-1-merged.md` (Mr. Lee's 3 decisions + fix list). Verified:
`npx tsc --noEmit -p tsconfig.app.json` exit 0; eslint on MK2, shared/anim and
colorWords 0 errors (warnings only); `npx vite build` passes. Nothing seen in a browser or heard.

## Decisions

| Decision | Status | Where |
|---|---|---|
| 1. Unit 6 on ten-frames | Fixed | `MK2/.../diagrams/MovingPictures.tsx` (rewritten `TeenBuildPlayer`): dots fill frame 1 (1 … 10, numbered, newest pops), "10!" badge, "10 ones fill the frame. That is one ten.", ones fill frame 2 counted on, "One ten and 7 ones.", colored "10 + 7 = 17". No sticks. Resolves C1-01, C1-02 (the bundle slide is gone). |
| 2. Count on, Units 1 and 4 (whole unit) | Fixed | See C1-03 / C1-05 / E1-02 / E1-04 rows. Take away still counts the dots left from 1. Tests: only the hint wording changed (`PuttingTogetherAndTakingApartTest.tsx:23,37` "Start at a. Count on."; `MakingTenTest.tsx` "Count on to 10."); answers unchanged. |
| 3. Violet rule → place value only | Fixed | `.claude/agents/math-lab-builder.md` "Moved or taken parts are violet": new "Scope: place value only" paragraph (R1). |

## Fix list

| ID(s) | Status | Where / what |
|---|---|---|
| C1-01, C1-02 | Fixed | Decision 1. |
| C1-03, E1-02 (Unit 4) | Fixed | `shared/anim/PartsPlayers.tsx` `fillSteps`: "5 dots. 5 and how many make 10?" → "Start at 5. Count on: 6, 7 …" (spoken "Start at 5. Count on. 6." then each number) → last count spoken "10! Every box is full." (no separate "10!" step, so "10." is never said twice) → "That is 5 more. 5 and 5 make 10." `MakingTen.tsx`: Look here "Look here. Count on to 10."; CFU nudge "Start at 6. Count on to 10.", new why for 10 ("Stop at 10. How many numbers did you say?") and for the start; show-it "Watch: start at 6. Count on: 7, 8, 9, 10. That is 4 more." (`countOnLine`); `FillAlong` marks the start dot and numbers on from it (`TenFrame` `markStart`, `numberBase`); Practice hints/Show me count on; try-it line "Start at N. Count on to 10. How many more?"; Key Idea "Start at the number. Count on to 10. That is how many more make 10." |
| C1-05, E1-04 (Unit 1) | Fixed | `PuttingTogetherAndTakingApart.tsx`: Look here "Look here. Start at the first group. Count on."; CFU 1 nudge "Start at 3. Count on.", why for 2 and 3, show-it "start at 3. 4, 5." with the 3 marked (`SplitGroup` `markStart`); CFU 4 fingers count on (`Fingers` `countOnFrom`); Practice add-to, fingers and equation buckets count on (hints, Show me, pictures via `joinPicture(..., countOn)`); "1 more finger" counts on from the fingers up; Key Idea adds "Start at the first group and count on." Join carousel already counted on; its intro / "Start at 4." / outro now colored. |
| E1-01 | Fixed | `PartsPlayers.tsx` take-away count steps: `speak` override removed, so the kit says "Count the dots left. 1." then just the number. |
| E1-03 + C1-10 | Fixed (captions) | Unit 6 count-on steps captioned "Start at 10. Count on: 11, 12 …" (spoken "Start at 10. Count on. 11."), matching the Look here line and Practice Show me. The Look here still opens the 17 example from its start (C1-10's alternative target not taken; the words now match). |
| C1-04 | Fixed | New shared `Pile` (`shared/anim/Frames.tsx`): loose counters in rows of 5, faint dashed ring where one flew from; the Unit 4 "More" box uses it, so only the frame being filled has empty boxes. |
| C1-06 | Fixed | Unit 1 "Now you try" take away: taken dots drawn in tone b (`SplitGroup partA={total-b} toneB="b" goneB`); Explore and Practice fingers take away: `Fingers goneTone="b"` (new prop). Same fix in Unit 5 and Unit 2 Explore take-away pictures. |
| C1-07 | Fixed | `shared/components/colorWords.tsx` `seqTones` looks ahead when a line skips the start ("2 went away." colors the 2); the two Unit 1 Practice Show me lines wrapped with `T`. |
| C1-08 | Fixed | Units 2, 3, 5 colored everywhere outside the Test: Unit 5 (`FastFactsWithin5.tsx`, J/T/A helpers: Check, Explore lines, Practice prompts, hints, explain, wrap-ups); Unit 3 (`DecomposingNumbers.tsx`, `P` helper: first part a, other part b, whole plain); Unit 2 (`WordProblemsWithin10.tsx`: story numbers J/T/A; "who has more" names and their numbers via new shared `wordTones`; Check 1 nudge "Blue … Orange" colored). Counted lists stay plain. |
| C1-09 | Fixed | `TakeOutPlayer`: Start tag becomes "Left" on the last step; the Take away box is loose crossed counters (`Pile cross`). |
| C1-11 | Fixed | Unit 6 last caption "10 + 7 = 17." colored. |
| C1-12 | Fixed | `Cells` `dots` option (round dot in a plain box, MK2's look); used by `TakeOutPlayer`, `FillFramePlayer` and Unit 1's `JoinLoop` (`dots` prop). MG2 default unchanged. Unit 6 uses MK2's own `TenFrame`. |
| E1-06 | Fixed | Unit 6 opens "Let's make 17. Count the ones." |
| E1-07 | Fixed | `JoinLoop` `totalTag` prop; Unit 1 passes "In all". |
| E1-08 | Fixed | "5 dots. …" (part of C1-03). |
| E1-09 | Fixed | Unit 6 digits caption "One ten and 7 ones." (no second "17"). |
| E1-10 | Fixed | 0-left end line is just "3 − 3 = 0." |
| E1-11 | Skipped | Polish; no change unless the pilot shows taps on the wrong row (English report's own advice). |
| E1-05 | Skipped | No change recommended (English report). |
| E1-12 | Fixed | `_planning/Grade-K/AdditionSubtractionAndTeenNumbersLab/vocabulary.md`: rows for put together, take away, one ten, the Shell controls and the Explore animations table rewritten; new "Start at 3. Count on." row. |

## Shared changes and MG1 / MG2
- `Cells` `dots` (opt-in), `Pile` (new), `JoinLoop` / `JoinView` `totalTag` + `dots` (opt-in, undefined → old defaults): MG2 calls none of these, so it is unchanged.
- `seqTones` look-ahead: only MK2 calls `seqTones`.
- `wordTones`: new.
- `TakeOutPlayer` / `FillFramePlayer`: only MK2 uses them.
- `BaseTenBlocks` `enter.ones` (added in the build) is now unused by MK2; left in place (opt-in, MG1 never sets it).

## Docs
Builder rule (decision 3), glossary "Color-matched words" levels (MK2 all 6 units; `wordTones`), LAB_STATUS MK2 animation cell, MK2 vocabulary.

## Noticed, not fixed
- Unit 2 still counts all for "more come" (count on was decided for Units 1 and 4 only).
- Unit 6's Look here opens the 17 example from its first step (about 20 s before "Start at 10").
