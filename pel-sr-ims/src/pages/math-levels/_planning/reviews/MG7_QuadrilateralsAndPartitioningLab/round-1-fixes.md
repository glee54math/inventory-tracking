# MG7 Quadrilaterals & Partitioning: round 1 fixes (2026-12-06)

- **Input:** `round-1-merged.md` (49 items: 47 Fix, of which 6 are Lead's calls (Mr. Lee away), and 2 Skip).
- **Result:** **47 Fixed, 2 Skipped, 0 Not fixed.** Plus 1 thing found in the screenshots and fixed (ring labels, see "Found while checking").
- **Shared files:** none changed (DotGridDraw, GeoNodes, FractionKit, FractionTools, KCheck, the test engine are untouched), so no MG7_COORDINATION line and no MG5/MG6 before/after shots were needed.
- **Display title** is now "Quadrilaterals & Equal Parts" in this lab. The lead must make one line change in a lead-only file (below).

## For the lead: one line in `utils/levelSubsections.ts`

`src/utils/levelSubsections.ts:162`

```diff
-    label: "Quadrilaterals & Partitioning",
+    label: "Quadrilaterals & Equal Parts",
```

Every place the title shows: the lab's `<h1>` (shell line 95), the unit rail (shell line 435), the back link (shell line 489), the `ModuleTest.tsx` header comment, and the level list (`levelSubsections.ts:162`, lead). Component names, `MODULE_ID`, file names and unit ids are unchanged, so saved progress keeps working.

## Items

Paths: `L/` = `src/pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/`.

| ID | Status | Change | File |
|---|---|---|---|
| C1-01 (Blocker) | Fixed | `squareCorners` checks that the shape turns the same way at the corner as its winding; a corner that points in is never square. The dart (NONE[1]) now has 0. The 3 lopsided shapes were redrawn so every corner is at least 12° from square (one had a 90.9° corner). | `L/diagrams/qp.tsx` |
| E1-03 (Blocker) | Fixed | "This rectangle has 2 long sides. How many short sides does it have?" (2). | `L/units/AttributesOfQuadrilaterals.tsx` |
| C1-02 + E1-01 | Fixed | Every Yes/No explain and Check praise says the decision only ("Yes! It is a rectangle." / "Right! It is not a quadrilateral."). | all 3 unit files |
| C1-03 (Lead's call: A) | Fixed | New decide frames in `quadFrames` (`sidesDo`, `cornersDo`, `stripDo`): sides lit with no numbers; the checker or strip laid up to the first one that does not fit. Check show-its that replay after a right answer end there, with no count in their words. | `L/diagrams/scenes1.tsx`, unit files |
| C1-04 + E1-02 | Fixed | "Rectangle or not" story is "Look at the corners." for both answers. | `AttributesOfQuadrilaterals.tsx` |
| C1-05 | Fixed | Every Practice picture step has a `hint` frame (the decide frame; Unit 3: parts tinted). | unit files |
| C1-06 | Fixed | "Equal parts?" No draws: 40% one-off stair, 40% uneven strips, 20% odd shape uneven; Test No stairs use the Yes sizes. Watch "Not thirds" adds the 9-and-7 stair (look, 9, 7, not the same). | `PartitioningEqualAreas*.tsx`, `L/diagrams/scenes3.tsx` |
| C1-07 | Fixed | `offByOneStair` in `qp.tsx`: both parts always stay in one piece (flood fill), sizes differ by 2; used by Practice and the Test. | `L/diagrams/qp.tsx` |
| C1-08 + E1-06 (Lead's call: A) | Fixed | No "best name". "What is it?" with `NAMES`: "a square", "a rectangle only", "a rhombus only", "none of the 3 kinds", in Practice and the Tests. | `qp.tsx`, Units 1–2, Tests |
| C1-09 + E1-08 (Lead's call) | Fixed | The Unit 1 Test rings question shows the rings and asks "Where does this shape go in the rings?". Ring choices everywhere: "Quadrilaterals ring only", "Rectangles ring", "Rhombuses ring", "Both rings: the middle". | `AttributesOfQuadrilateralsTest.tsx`, Unit 1 |
| C1-10 | Fixed | Rings draw squares, rectangles and the new 2-corner trapezoid (`rightTrap`) more often; spreads re-checked (below). | `qp.tsx`, Unit 1 |
| C1-10b | Fixed | NONE gains shapes with 1, 2 and 1 square corners. | `L/diagrams/scenes2.tsx` |
| C1-10c | Fixed | Blue part of an uneven whole is any part that is not a fair share; an L in 3 parts added to the odd wholes (Practice and Test). | Unit 3 + Test |
| C1-11 | Fixed | U1 Test Q1 draws 3, 5 or 6 sides; Q10 draws a dart (4) or a 5-sided shape with a dent (5), prompt "This shape has a corner that points in. How many sides does it have?" | `AttributesOfQuadrilateralsTest.tsx` |
| C1-11b | Fixed | U2 Test: one Leo slot turned rectangles/squares, the other rhombuses; one name slot upright, the other turned. Module Test picks either. | `DrawingNonExamplesTest.tsx`, `ModuleTest.tsx` |
| C1-11c | Fixed | U3 Test: Q3/Q4 small (1–2 rows), Q9/Q10 tall (3–4 rows); no size overlap. | `PartitioningEqualAreasTest.tsx` |
| C1-12 | Fixed | Work back: parts of 2–5 squares, no picture half the time; Practice side counts add the hexagon. | Unit 3, Unit 1 |
| C1-13 + E1-07 | Fixed | Practice "Every one?": each question drawn on its own (8 items). Test follow-ups use "must have", never name a counterexample, answers 4 / 2 / 0 in both pools; no "lopsided". | Unit 1 + Test |
| C1-14 | Fixed | U2 Check Q4: after 2 kinds drawn, the Look-here pointer goes to "Change a square"; after 3, "Watch: start with a square. Move one corner dot." plays on the card. | `L/diagrams/tools.tsx` (`DrawCountCheck`) |
| C1-15 | Fixed | Ring reason "Check its corners. Not all 4 are square."; lopsided shape fixed with C1-01. | `tools.tsx`, `qp.tsx` |
| E1-04 | Fixed | "Look here. This shape points in. It still has 4 sides." | Unit 1 |
| E1-05 (Lead's call) | Fixed | Watch "Check the corners": "This card has a square corner. It looks like the corner of a page." before "We call it the corner checker." `vocabulary.md` updated. | `scenes1.tsx`, `vocabulary.md` |
| E1-09 | Fixed | "not the look" → "not how it looks". | Units 1–2 |
| E1-10 | Fixed | Title / label "Every one?" with a full question in the story. | Unit 1 |
| E1-11 | Fixed | "This corner points in", "Move one corner dot", "Take one corner dot away"; bridge line "Each corner is also called an angle." | `scenes1.tsx`, `scenes2.tsx`, Unit 2 |
| E1-12 | Fixed | "This side strip is as long as this side." / "Lay the side strip on the next side. It does not fit. It is not a rhombus." | `scenes1.tsx`, `scenes2.tsx` |
| E1-13 | Fixed | "Count its sides. It still has 4." / "Its 4 sides are the same length. Find the Rhombuses ring." | `tools.tsx`, Unit 1 |
| E1-14 | Fixed | Watch "Change a square" opens with the 3 kinds and their marks: "The 3 kinds: a square, a rectangle, a rhombus." | `scenes2.tsx` |
| E1-15 + C1-16 | Fixed | Rhombus No: "Right! It is a rhombus."; wrapUp "4 same-length sides. It is a rhombus."; "just turned" only for turned rectangles and squares. | `DrawingNonExamples.tsx` |
| E1-16 | Fixed | "Two sides go straight across. Check the slanted sides too." | Unit 2 |
| E1-17 | Fixed | Gallery hint in short sentences; Test gallery prompt puts the question last. | Unit 2 + Test |
| E1-18 | Fixed | `role="alert"` on QuadDraw and CutTry feedback lines. | `tools.tsx` |
| E1-19 (title: Lead's call) | Fixed | Unit 2 title "Draw One That Is None of the 3 Kinds"; "Tap Undo. Then tap a different dot." | Unit 2, `tools.tsx` |
| E1-20 | Fixed | No bare "This whole": "This {rectangle/square/shape} has n parts."; Test "How many equal parts does this shape have?"; "The whole shape has more parts." | Unit 3 + Test |
| E1-21 | Fixed | Say what is the same: "Make each part the same number of squares.", "not all the same length". | Unit 3, `tools.tsx`, `scenes1.tsx` |
| E1-22 | Fixed | Diagnose lines rewritten as given. | Unit 3 |
| E1-23 | Fixed | "What fraction of the area is each part?" | Unit 3 |
| E1-24 | Fixed | "Here is {a shape / a square / a rectangle} in parts." | Unit 3 |
| E1-25 | Fixed | "This square has 2 parts. Do the parts have the same area?" | Unit 3 Check |
| E1-26 (Lead's call) | Fixed | Title kept. Watch "Cut into 4 equal parts" last step: "1/4 is a unit fraction: 1 part of the whole rectangle. The top number is 1." (stacked 1/4 on screen). | `scenes3.tsx` |
| E1-27 | Fixed | Title "Equal parts?"; Key Idea "Same number of squares, same area. The shapes can be different." | Unit 3 |
| E1-28 | Fixed | "Make {n} parts like the blue one. Count on by {p}." | Unit 3 (Check + Practice) |
| E1-29 | Fixed | Home: "Draw one that is not a square, a rectangle or a rhombus."; "Solve each type of problem 2 times with no help." | shell |
| E1-30 (Lead's call) | Fixed (lead makes 1 line) | Display title "Quadrilaterals & Equal Parts" (see top). | shell, `ModuleTest.tsx` |
| E1-31 | Fixed | `vocabulary.md`: square corner taught in Unit 1, corner dot, the rings, the 4 names, "must have", unit fraction, 9-and-7, work-back hint, kind vs type; "lopsided" and "best name" removed. | `_planning/Grade-3/QuadrilateralsAndPartitioningLab/vocabulary.md` |
| C1-17 | Fixed | Cuts but only 1 part: "A cut goes all the way across. Finish your line." | `tools.tsx` |
| R0-1 | Fixed | Watch "Change a square": the square moved down a row, so the strip ✓ on the last step sits inside the picture (checked in `stills-*.png`). | `scenes2.tsx` |
| R0-2 | Skipped | Comments in MG8 files; out of this lab, nothing breaks. | — |
| R0-3 | Skipped | Read-aloud bar is shared shell behavior. | — |

### Found while checking (fixed)

- **Ring labels crossed by the ring lines.** "Quadrilaterals: 4 sides", "Rectangles" and "Rhombuses" sat on the lines (seen in the new Test rings picture; same picture in the Watch, Check and Practice). Labels moved up (y 26 → 14, 70 → 58). `L/diagrams/scenes1.tsx:314-318`. Shot: `screenshots/round-1/test-u1-rings-*.png`.

## Verification

- `npx tsc --noEmit -p tsconfig.app.json`: clean.
- eslint (lab folder + shell): 0 errors (fast-refresh warnings only, as before).
- `npx vite build`: passed (chunk-size warnings only).
- `node scripts/english-check.cjs --grade 3`: 397 strings, 0 over the length limit, 35 flags (was 39), all of the kinds accepted in round 0.
- **Brute force** (scratch `qp/`, esbuild bundle):
  - C1-01: dart 0 square corners; every grid list matches its kind ("bad: 0"); lopsided shapes 0 square corners in 100% of draws; `rightTrap` always 2.
  - `offByOneStair`: 0 split parts, sizes always differ by 2, never fails.
  - Practice, 10,000 draws per problem: no answer above 60% where the answer is a choice (rings 44%, gallery 0 at 44%, every 0 38% / 4 37%, stillKind 0 at 40%, judge 2 at 33%, U3 name 2 at 45%); story words no longer predict Yes/No ("Equal parts?" was "This shape" = always Yes; now each word about 50%).
  - Tests, 20,000 sittings each (U1, U2, U3, Module): 0 throws, 0 repeated keys, 0% repeated prompt + answer in a sitting (was up to 33%); every Yes/No slot 40–60% Yes.
- **Screenshots** (headless Edge, 820x1180 and 1180x820): `screenshots/round-1/`
  - `stills-*`: new Watch steps (bridge line, points in, square corner, corner checker, the 3 kinds, Change a square last step, unit fraction, 9-and-7), decide frames, tint/others, rings.
  - `prac-*`: Unit 1 "Is it a quadrilateral?", "Rectangle or not", "Every one?"; Unit 2 "Turned or look-alike" and its naming step; Unit 3 "Equal parts?": ask, after a wrong tap (hint frame + Look here), next step.
  - `test-*`: U1 rings and name, U2 turned name, U3 judge and tall same-area.
  - `check-u2-q4-third-kind-*`: Unit 2 Check Q4 after drawing 3 times.
  - `explore-u1..u3-*`.

## Noticed, not fixed

- Unit 1 quadrilateral and rectangle follow-ups: answer 4 about 45–51% of the time. It is inherent (a Yes always has 4 sides / 4 corners); the No answers are spread.
- The small shape waiting above the rings: its tick marks are large for its size (they look like a cross on a small rhombus). Readable; builder could scale ticks with shape size.
- Grade-2 check (not this lab's grade): a few lines are 14–15 words (home line, Unit 2 goal, Unit 1 Key Idea).
- `tools.tsx` has one unused `eslint-disable` warning (pre-existing).
- Harness-only look in the shots (not the lab): at 1180 wide the Test picture sits left-aligned, and "1/2" shows as slash text because the harness has no `<StackedFractions>` wrapper. The real shell wraps the lab in `<StackedFractions>` (shell line 430), so students see stacked fractions.
- Harness `wfh-quads/` and its server (port 9974) are removed. Scratch outputs: `%TEMP%/claude/.../scratchpad/qp/` (`tests-r1.out`, `prac-r1.out`, `r1.out`, `same-r1.out`, `vite-r1b.log`).

## Proposed rule changes

Listed at the end of `round-1-merged.md` (9 items), for Stage 6.
