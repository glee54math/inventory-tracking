# MG1 Units 4–6 Explore redesign — build report (round 0)

Saved by the workflow from the builder's report (2026-11-26). Brief: `u456-round-0-brief.md`.

All three units' Explore pictures are rebuilt per the brief; Units 2–3 look the same. Type check clean, eslint 0 errors (31 existing react-refresh warnings), `npm run build` passes, every new picture screenshotted and looked at. Nothing committed. Units, buckets, CFUs and Tests were not restructured.

## Shared refactor (MG1 only, not shared/)

- New `diagrams/AnimKit.tsx`: `Cells`, `RoleBox`, `StoryEquation`, keyframes, reduced-motion check (moved from `StoryAnimations.tsx`); new `Equation` (colored numbers/signs, dashed "?" unknown, highlight, the sign itself can be the unknown), `useSteps` (loop or play-once playback, keep-end and reduced-motion options), `useHops` (counters fly between frames, can change color on landing), `useFlip` (boxes slide to new places), `MissingBoxesPlayer` (generic one-box-missing Play picture), plus `Cell.dashTone`, `Cell.ring`, `Cells slot`, `RoleBox dashed/badge`, `TenBadge` ("10!").
- Unit 3 now runs on the kit (`FrogStory` uses `useSteps`; `MissingPartPlayer` renders through `MissingBoxesPlayer`), same timing and DOM.
- New `diagrams/JoinAnimations.tsx` (`JoinLoop`, `PutTogetherPicture` incl. "Move one over", `putTogetherSteps`, `CompareLoop`, `CountUpTo`, `ThreeNumbersPicture`) and `diagrams/EqualSides.tsx` (`TwoSides`).
- Optional props only on existing diagrams (unset = unchanged): `CompareRows` (`match`, `counted`, `scale`), `KeepBreakFrames` (`sum`, `strips`), `EquationStrip` tokens (`id`).
- Units 2–3: reduced-motion screenshots of U2, U3 and the U3 CFU are byte-identical before/after (same md5).

## Unit 4 — Put Together and Compare

- **Put together (`ptc-whole`)**, loops: Part (green) + Part (orange) = Total, `6 + 7 = ?` above. The bigger part drops in whole (last counter labeled 7), the smaller hops in one per second numbered 8, 9, 10, "10!" pops, then 11, 12, 13. Total box turns solid purple, ? → 13. Colors stay; the parts' spots go dashed as counters leave.
- **Move one over (`ptc-ways`)**: one counter hops between Part boxes (flies in old color, lands in new), Total frame keeps its count (only the border counter changes color and pops), equation `6 + 7 = 13` → `5 + 8 = 13` with "The total stays the same." Then the loop resumes.
- **"What is missing?" carousel (`ptc-part`)**: tabs Total / Part with ▶️ Play / ⏹️ Stop, like Unit 3. Total tab = count on from the bigger part. Part tab: `6 + ? = 13` — 13 purple counters, 6 crossed out one per second (turned green with ✕), the rest pop orange, ? → 7. Look-here for `ptc-part` switches to Part and stops playback.
- **Compare (`ptc-diff`)**: same `CompareRows` model at 1.6×. Loops: before → pairs joined by lines drawn quickly → each extra ringed and numbered 1, 2, 3 … while the line says "3 … 4, 5, 6" → ? → 5. Equation follows "Say it": The gap `8 − 3 = ?`, More than `3 + ? = 8`, Fewer than `8 − ? = 3`. Segmented kept (not a carousel).
- Picture fixes outside Explore (they contradicted bigger-first): Practice `ptaTotalUnknown` help picture now fills the bigger part first, in its own color; CFU Q1 show-it picture now orange 5 first, then green 4.

## Unit 5 — Fast Facts to 20

- **Within 10 (`flu-within`)**: `JoinLoop` with tags Start (bigger, solid) and Count on (dashed); `3 + 5 = ?`. With 0: "Adding 0 keeps 5." With a tie: "Start at 5."
- **Past 10 (`flu-make-ten`)**: `KeepBreakFrames` with `8 + 5 = ?` above; the strip `8 + 2 = 10` appears when "10!" pops, a beat later `10 + 3 = 13` and ? → 13, on the same loop.
- **12 − 8 (new spot `flu-take-add`)**: `CountUpTo` loops — Start box (green 8) with 4 dashed spots; orange counters numbered 1–4 fill them one per second; the line counts "8 … 9, 10, 11, 12"; a "How many more?" box counts up; ends "4 more. 12 − 8 = 4." and ? → 4.
- **Three numbers (`flu-pair`, `flu-order`)**: the pair that makes 10 is tagged "Make 10" and highlighted in the equation; bigger of the pair drops in, the other counts on to "10!", then the third ("Then add") counts on. No pair: "Add first" / "Then add", no "10!". Each number keeps its own color when moved. "Move the numbers around": boxes slide to new places while the Total stays full, then the loop resumes.
- Practice fix: within-10 "done" picture now puts the bigger number first in green, matching `TwoFrames`.

## Unit 6 — Equal Sign

- **Two sides (`eq-scale`)**, loops: "This side" (green) / "That side" (orange) boxes, each with its two numbers as small frames on top and its own frame below. This side joins (bigger drops whole, the other counts on), then that side. Compare: matching sides pop a green "=" with "Same!"; otherwise the extras on the bigger side are ringed and a red "≠" shows "Not the same". Equation `6 + 3 [?] 5 + 4` with the sign as the dashed unknown until the compare.
- **Box mode (`eq-missing`)**: `6 + 3 = 5 + ?`. "▶️ Find it" (⏹️ Stop while running) plays once and can replay: this side joins, the 5 drops in whole, then purple counters numbered 1–4 fly out of the dashed "?" box until the sides match; ? → 4 and the read-aloud line updates. Look-here switches to box mode and stops playback.
- **Flip (`eq-either-side`)**: numbers slide across the "=" instead of jumping.

## Decisions beyond the brief

1. Unit 4 has both a loop and a carousel (like Unit 3), so Total-missing count-on appears in both.
2. Bigger part = solid box, smaller part = dashed box (broken into ones, as in Making Ten).
3. Total box grey and dashed while unknown, then solid purple; tag "Total" ("Total — missing!" in the carousel).
4. Counter labels: the whole part's last counter shows its number; hopped counters show the running count. Exception: compare extras and Unit 6 box counters are numbered 1, 2, 3 … with the running count in the caption (matches Unit 3's change-missing).
5. Compare pairs joined in one beat (~60 ms apart), not 0.4 s per pair (20 pairs would take 8 s).
6. Unit 6 compares in the ten frames (sides line up spot for spot), no extra CompareRows strip — one object.
7. Unit 6 unknown sign is a dashed "?" box; "≠" is red and spoken "is not the same as".
8. Unit 6: both numbers on a side share the side's color; the box's counters are purple.
9. The 12 − 8 picture stays fixed at those numbers; own spot `flu-take-add`.
10. Unit 6 range fixes: in box mode lowering First/Second pulls Third down to fit (the hidden number could go below 0); leaving box mode pulls Fourth back to ≤ 20 − Third.
11. Unit 6 box-mode question line has no green/red class while the box is "?".
12. New read-aloud line for the Total tab: "Total missing? Start at the bigger number. Count on."; Part tab keeps the old `ptc-part` line.
13. Three numbers: the third number is purple, and so is the Total box (only three palette colors).

## New / changed student sentences

Animated caption lines are visual only (aria-hidden), as in Unit 3. Read-aloud lines noted.

- **Unit 4** — Put together: "Put the two parts together." / "Start at the bigger number: 7." (tie: "Start at 6.") / "7 … 8, 9, 10" / "6 + 7 = 13. The total is 13." Move one: "Move one to orange." (or green) / "5 + 8 = 13. The total stays the same." Carousel Total: "The total is 13." Carousel Part: "Start with the total: 13. Take away 6." / "Take away 1, 2, …" / "7 are left. The part is 7." ("is" for 1). Compare: "Line them up." / "Match them up." / "3 … 4, 5" / "The gap is 5." / "Lily has 5 more." / "Ben has 5 fewer." / "Same! The gap is 0." Read-aloud under the carousel (Total tab): "Total missing? Start at the bigger number. Count on." Tags: Part, Total, "Total — missing!", "Part — missing!".
- **Unit 5** — Within 10: "Add 3 and 5." / "Adding 0 keeps 5." / "3 + 5 = 8." 12 − 8: "Start at 8. Count on to 12." / "8 … 9, 10" / "4 more. 12 − 8 = 4." Three numbers: "3 + 7 make 10. Add them first." / "No two make 10. Add the first two." / "Start at 7." / "3 + 5 + 7 = 15." Tags: Start, Count on, "Start at 8", "How many more?", "Make 10", "Add first", "Then add".
- **Unit 6** — "Is this side the same as that side?" / "What number makes both sides the same?" / "This side: start at 6." / "That side: start at 5." / "Same! Both sides are 9." / "Not the same. 9 is not 7." / "Same! The box is 4." Under the sign: "Same!" / "Not the same". Buttons: "▶️ Find it" / "⏹️ Stop". Tags: This side, That side.

## Files changed (under `src/pages/math-levels/MG1/AdditionAndSubtractionWithin20Lab/`; none in `shared/`)

| File | Change |
|---|---|
| `diagrams/AnimKit.tsx` | New; used by Units 2–6 |
| `diagrams/JoinAnimations.tsx` | New |
| `diagrams/EqualSides.tsx` | New |
| `diagrams/StoryAnimations.tsx` | Refactored onto the kit (Unit 3) |
| `diagrams/KeepBreakFrames.tsx` | Optional props (Unit 2) |
| `diagrams/CompareRows.tsx` | Optional props (U4 CFU/Practice/Test use it) |
| `diagrams/PartPartWhole.tsx` | Optional token `id` on `EquationStrip` |
| `diagrams/index.ts` | New exports |
| `units/PutTogetherCompareWordProblems.tsx` | Explore; CFU Q1 show-it; Practice `ptaTotalUnknown` help picture |
| `units/FluencyFactsWithin20.tsx` | Explore; Practice within-10 done picture |
| `units/EqualSignAndEquations.tsx` | Explore only |

Docs: `VISUAL_COMPONENT_TODO.txt` (MG1 kit note), `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md` (new tag words; ≠ moved to taught).

## Verification

- tsc clean; eslint 0 errors; `npm run build` passes; `scripts/english-check.cjs --grade 1` flags none of the new text (after "1 are left" → "1 is left"); 3 older flags remain (old Practice strings, CSS text).
- Look-here: all 12 targets exist and land on the teaching spot; requests switch tab/mode and stop playback. Explore defaults reveal 13, 7, 5 (U4); 8, 13, 4 (U5); 9, 4 (U6) — none is the answer of a CFU question pointing there.
- No console errors. Screenshots: `C:\Users\GABRIE~1\AppData\Local\Temp\claude\9e6f54297e792395\1cdd81ad-e70f-4cd9-93ad-f04a77285df2\scratchpad\u456-shots\` (U2–3 before/after; U4–6 before; each new picture before/mid/after; edges; all 12 look-here targets; narrow 560; landscape 1180×820).
- Not done: full shell (CFU gate, Practice help ladder, Tests) not driven in the browser; dark mode not checked.

## Noticed, not fixed

- Unit 3 Play under reduced motion still steps through the animation (kept identical; `useSteps` flag available).
- "the bigger number" on ties outside the new pictures: U5 read-aloud "Start at 5, the bigger number." for 5 + 5; U3 `MissingPartPlayer` same.
- U5 colors: Explore by position (First green), Practice `TwoFrames` by size (bigger green).
- U4 CFU Q2/Q3 show-it pictures split the total green/orange; Explore's Part tab shows the total purple with crossed-out green counters — close, not the same model.
- U5 Past 10 default shows "8 + 2 = 10" = CFU Q1's answer ("8 + 2"); pre-existing; Q1's Look-here points to Three numbers.
- At 560 px the Total box (U4–5) and "That side" (U6) wrap, same as Unit 3.
- Compare at 20 vs 0: rings touch but stay readable.
