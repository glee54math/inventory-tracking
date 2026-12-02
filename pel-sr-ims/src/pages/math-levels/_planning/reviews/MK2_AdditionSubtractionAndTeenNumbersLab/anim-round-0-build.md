# MK2 Addition, Subtraction and Teen Numbers: Explore animations, build (Step 3, 2026-12-01)

Mr. Lee approved Step 3 of the Explore animation plan ("Go ahead and implement Step 3").
Grade K (K–1 band: K first-timers and 1st graders who are behind, iPad, audio-first, non-readers).
Plan: `_planning/reviews/AllLabs_ExploreAnimations/investigation-2026-12-01.md`, MK2 section.

Verification: `npx tsc --noEmit -p tsconfig.app.json` passes. eslint on MK2, shared, MG1, MG2 and
the glossary has 0 errors (warnings only, same kinds as before). `npx vite build` passes.
Nothing has been seen in a browser or heard; nothing committed.

## 0. Shared pieces (moved, not copied)

| Piece | From → to | What changed for MG1 / MG2 |
|---|---|---|
| Sticks and cubes (`BaseTenBlocks`, `TensStick`) | MG1 `diagrams/BaseTenBlocks.tsx` → `shared/anim/BaseTenBlocks.tsx` (git mv) | Nothing: MG1's old path re-exports it. One new option: `enter: { tensFrom, ones: true }` lets new cubes slide in without the sticks sliding (default unchanged). |
| Count-along pace (`STEP_MS`, `LEAD_IN_MS`, `countStepMs`, `countAlongMs`, `BUNDLE_MS`) | MG1 `diagrams/timing.ts` → `shared/anim/countPace.ts` | MG1's `timing.ts` re-exports it; same values. |
| Ten frames as boxes, role boxes, "10!" (`Cells`, `rep`, `roomFor`, `cellSel`, `RoleBox`, `TenBadge`, `Cell`) and the frame look (`Tone`, `TF`, `TONE_EDGE`, `QD`, `QD_SOFT`) | MG2 `diagrams/AnimKit.tsx` + `diagrams/TenFrame.tsx` → `shared/anim/Frames.tsx` | MG2 re-exports them from the old files; code moved as is. |
| Join picture (`JoinLoop`, `JoinView`, `joinActions`, `partCells`, `joinMs`, `JoinPart`, `JoinStep`) | MG2 `diagrams/JoinAnimations.tsx` → `shared/anim/Join.tsx` | MG2 re-exports them. `JoinLoop` gains an optional carousel mode (`playing` / `keepEnd` / `onFinished`); without `onFinished` it runs exactly as before (`useRun`). The carousel hook stays stopped (no timers, no "Watch first" loop) in MG2. |
| Colored words (`Toned`, `numTones`, `eq`) | MG1 `diagrams/colorWords.tsx` → `shared/components/colorWords.tsx` | MG1 keeps `pv` / `pvTO` and re-exports `pvNums` (= `numTones`) and `eq`. New: `seqTones` (colors numbers in order, so "5 and 5" can be two colors). |

**Not moved (decision):** MG2's `TakeAwayPlayer` counts back or keeps the ten (1st-grade
strategies, tied to MG2's `takeAwayWay`). Kindergarten counts what is left, so a new shared
`TakeOutPlayer` was written instead. MG2's `FillTenPlayer` (Unit 7) is the sticks-and-frame
"fill the ten" for 2-digit + 1-digit, so MK2 got a new shared `FillFramePlayer` (renamed so the two
don't share a name).

**New shared players** (`shared/anim/PartsPlayers.tsx`, carousel API `playing` / `keepEnd` / `onFinished`):
- `TakeOutPlayer({ total, take })`: before "9 dots." → "Take away 2." (2 dots fly from the Start box
  into a dashed "Take away" box, crossed out) → "Count the dots left: 1, 2 …" (one a second, each
  counter numbered; spoken as just the new number) → "9 − 2 = 7. 7 are left." The number sentence
  grows term by term: "9" → "9 − 2" → "9 − 2 = 7". The Start box's big number turns to "?" once
  some are taken, and shows 7 only at the end.
- `FillFramePlayer({ start })`: "5. How many empty boxes?" with "5 + ? = 10" above → counters fly
  one a second from a dashed "More" box into the empty boxes, numbered as you count on
  ("5 … 6, 7") → "10! Every box is full." ("10!" badge) → "5 and 5 make 10." (the "?" becomes 5).

## 1. Unit 1 Put Together and Take Away (`units/PuttingTogetherAndTakingApart.tsx`)

Where: MK2 → Unit 1 → Explore → top carousel "Watch" (tabs "Put together" / "Take away").
- **Put together (4 + 2):** shared `JoinLoop`, no "10!": "4 dots and 2 dots. Put them together." →
  the 4 drop into the Total box ("Start at 4.") → the 2 hop in one a second ("4 … 5, 6") →
  "4 + 2 = 6. 6 in all." Equation "4 + 2 = ?" above, the "?" becomes 6. Tab line: "4 and 2 make 6.
  Together is plus: 4 + 2 = 6."
- **Take away (9 − 2):** `TakeOutPlayer` as above. Tab line: "9. Take away 2. 7 are left: 9 − 2 = 7."
- Numbers avoid the Check's numbers and answers (3 + 2 = 5, 5 − 2 = 3, 6 − 2, 8 − 3, 3 + 1 = 4, 2 + 3 = 5).
- The old "▶ Watch" demo (numbered the dots in place) is **replaced** by the carousel; the student's
  own controls (Put together / Take away, steppers, dots, fingers) stay under "Now you try." The
  local "Tap Watch first" gate is removed: the shared "Watch first" now holds the Check on a first visit.
- Look here: `u1-join` → the carousel's Put together example (shows 6, not the Check's 5);
  `u1-apart` → the Take away example (shows 7, not 3). `u1-apart-line`, `u1-fingers`,
  `u1-sentence` stay on the student's controls, unchanged.

## 2. Unit 6 Teen Numbers (`units/TeenNumbers.tsx`, `diagrams/MovingPictures.tsx`)

Where: MK2 → Unit 6 → Explore → top carousel "Make" (tabs 17 / 11 / 15).
`TeenBuildPlayer` on the shared sticks and cubes (same picture and colors as MG1 Unit 2; ten in
color a, ones in color b):
1. "Let's make 17." → 10 loose cubes slide in, numbered 1 … 10 (one a second; spoken one number at a time).
2. "10 ones make one ten." The 10 cubes are ringed and slide together into one stick (2.2 s).
3. The 7 ones slide in, counted on: 11, 12 … 17 (the stick labeled 10).
4. Big "1" (ten color) and "7" (ones color), "one ten, 7 ones"; caption "One ten and 7 ones. 17."
5. "10 + 7 = 17".
Tab lines: "One ten and 7 ones make 17. 10 + 7 = 17." (and 11, 15). About 21 s for 17.
- Numbers avoid the Check (14, 16 / 6, 19, 13 / 12).
- The "Build it" demo is **replaced**; the student's Ones stepper, two ten-frames and "Count on"
  button stay under "Now you try." Local "Tap Build it first" gate removed (shared "Watch first").
- Look here: `u6-count` (checks 1 and 3, "Start at 10. Count on.") → the 17 example (counts on
  11 … 17; doesn't show 14 or 19). `u6-ones`, `u6-write` stay on the student's ten-frames.
- **For review (decision beyond the plan):** the carousel uses sticks and cubes, as the plan asked
  (continuity into MG1 Unit 2), but the unit's Check, Practice and Test use two ten-frames. That is
  two models on one screen; a reviewer may ask for ten-frames in the carousel instead (the full
  frame "is one ten") or for a short bridge line.

## 3. Unit 4 Making Ten (`units/MakingTen.tsx`)

Where: MK2 → Unit 4 → Explore → top carousel "Start at" (tabs 5 / 9 / 1).
`FillFramePlayer` for 5 (5 hops), 9 (1 hop) and 1 (9 hops). Tab lines "5 and 5 make 10." etc.
- Starts and partners avoid the Check (starts 6, 7, 2 / 3, 8, 4; answers 4, 3, 8 / 7, 2, 6).
- The "▶ Watch" demo is **replaced**; the student's Number stepper, ten-frame and "Show me" stay.
  Local gate removed.
- Look here: `u4-fill` → the 5 example (not a Check answer). `u4-full` unchanged.

## 4. Shell

`MK2_AdditionSubtractionAndTeenNumbersLab.tsx`: `<ExploreArea … watchFirst={`MK2:${student}:${unit.id}`}>`.
Units 1, 4, 6 wait (first visit, per student) for the carousel's first example. Units 2, 3, 5 have
no moving picture, so they don't wait on the shared gate; their own "Tap Watch first" gates are unchanged.

## 5. Color-matched words and chunk by 5

- **Units 1, 4, 6, everywhere outside the Test** (Explore lines, carousel tab lines, every Check
  prompt / hint / why / show-it / praise with numbers, every Practice story / prompt / hint /
  explain / wrap-up; count lists "1, 2, 3" stay plain so a list number never takes a part color):
  - Unit 1: put together, first group a, second b; take away, start and the dots left a, the taken b.
  - Unit 4: the start number a, its partner b.
  - Unit 6: "one ten" / "the ten" and the 10 of "10 + 7" a; "7 ones" / "the ones" and the 7 b.
- **Units 2, 3, 5: not colored yet** (the rule allows a unit to be colored everywhere or nowhere).
- **Moved parts:** kept in each unit's own part colors (Unit 1's taken dots b, Unit 4's added
  counters b), matching every Check and Practice picture in the unit, instead of violet. For review.
- **Chunk by 5** (`diagrams/ObjectGroup.tsx`): a line of 6 or more keeps one row with a wider gap
  after every 5 (two stacked lines still pair up: the left-aligned compare lines always keep that
  gap); arrays of 6 or more sit in rows of 5. Ten-frames and hands already chunk by 5.

## 6. Docs

LAB_STATUS (MK2 row Explore animation cell + All-labs row), glossary (Explore carousel, Color-matched
words, Chunk by 5 levels), MK2 vocabulary.md (new Explore phrases), math-lab-builder.md (the shared
kit's new pieces).

## Not done / to check
- MK2 Units 2, 3, 5: no animation (plan: later, low priority) and no colored words.
- Not seen or heard: hop paths between boxes, the bundle slide inside the carousel, speech pace.
- Practice finger take-away: the fingers put down are drawn in the first color (faded) while the
  words color the number put down in b.
