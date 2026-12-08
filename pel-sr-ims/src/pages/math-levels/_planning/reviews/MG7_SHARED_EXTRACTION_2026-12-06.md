# MG7 shared pieces: what moved to `shared/` before the builds (2026-12-06)

Asked by Mr. Lee 2026-12-06: before any MG7 lab is built, find the pictures and parts the four
MG7 labs will reuse, so the builds (one at a time: Multiplication Foundations → Division & Word
Problems → Quadrilaterals & Partitioning → Time, Measurement & Data) import them instead of copying.

Read: the four `MG7_*/look-2026-12-05.md` files and mockups, `MG7_MultiplicationFoundationsLab/mockup/answers.json`
(answered 2026-12-06: 12 of 12), `.claude/agents/math-lab-builder.md` ("promote on the second real
consumer"), `shared/`, `MG6_COORDINATION.md`, `SHARED_FIXES_LOG.md`. Division, Quadrilaterals and Time
have **no answers yet**, so nothing that depends on their open decisions moved.

Rule used: **now** = the piece already has two real users, or Multiplication's answered decisions
need it and another MG7 lab will too. **Later** = it waits on an open decision. **Leave** = no move
needed (already shared, one user only, or a move would change how an old lab looks or acts).

## Moved now (2)

| Piece | Was | Now | Who uses it | Why now |
|---|---|---|---|---|
| Dot and array pictures: `FramePlayer`, pairs (`pairUpFrames`, `pairedFrame`, `rowsPairedFrame`, `mixUpFrames`, `madePairsFrame`), count by 2s, split into equal addends, arrays (`arrayFrame`, `arrayAddFrames` "skip count by 4s", `turnFrames` "turn it", `buildFrames`, `twoArraysFrame`, `MiniArray`), rows of 5 (`rowsOf5Pos`), `Ns` / `countWord` | `MG5/EvenOddAndArraysLab/diagrams/Frames.tsx` (+ `index.ts`) | `shared/anim/DotFrames.tsx` | MG5 Even/Odd (all 4 units, 8 files); MG7 Multiplication Unit 1 (rows = "each row is a group"), Unit 3 Turn It and Break It Apart (turn the array), Unit 4 Facts (strategy on the array; decision 10 B: strategy every time), Unit 5 Patterns (pairs picture, decision 12 A); later MG7 Division | Multiplication decision 6 A ("arrays of dots like Even/Odd") and 12 A (the Even/Odd pairs picture) are answered; the look file names this promotion. |
| Step-player Check and Practice pictures: `Still`, `Show` (right-answer quick replay), `ShowMe`, `checkPic` (`words`, `caption`), `planVisual` (`words`, `extra`, two-button `playOnMiss`), `PicPlan`, `showMs`, `ofIds`, `idStarts` | `MG6/PlaceValueAndFluencyTo1000Lab/diagrams/pics.tsx` **and an exact copy** `MG7/MultiplicationFoundationsLab/diagrams/TensPics.tsx` (only the top comment differed) | `shared/anim/StepCheck.tsx` | MG6 Round, Add, and Subtract (6 files); MG7 Multiplication Unit 6 (2 files). All four MG7 builds need it: every Check shows a step-player picture with Look here, the faster replay after a right answer (Division dec. 12, Quad dec. 13, Time dec. 15 recommend it; Multiplication already has it) and the two-button wrong-tap play | Already two users (a copy). `shared/anim/StepFrameKit.tsx` has older `checkPic` / `planVisual` without the quick replay, `playOnMiss` or words-first. |

How they moved: the file was moved as it is (only its import paths and the top comment changed);
every old import now points at the shared file; the old lab files were deleted (no re-export shim).
Neither file is added to `shared/anim/index.ts`: their names (`Frame`, `FramePlayer`, `checkPic`,
`planVisual`, `showMs`, `ofIds`, `idStarts`) are the same as names in `BlockFramePlayer.tsx` /
`StepFrameKit.tsx`. Import them from their own file. CSS class names (`eoa-mv`, `eoa-fade`) are kept
so MG5 looks the same.

For the Multiplication builder: the new "bags of dots, rows of 5 inside" picture (`groupsFrames` in
the look file) should be written in `shared/anim/DotFrames.tsx` next to the arrays, not in the lab, so
Division can import it. Add new builders only; never change what an existing one draws.

## Later: waits on an open decision

| Piece | Lives now | Needed by | Waits on | Note |
|---|---|---|---|---|
| Rows of squares built row by row with a skip-count line, a missing side ("skip count by 6s until you reach 24"), the thicker line after every 5th, the cut after 5 (`sidesFrames`, `missingSideFrames`, `scenes3.tsx` `splitFrames`, `apKit.tsx` `AreaScene`, `skipOk`, `rowsOf`) | `MG6/AreaAndPerimeterLab/diagrams/scenes2.tsx`, `scenes3.tsx`, `apKit.tsx` | Division Unit 2 (missing factor), maybe Quadrilaterals Unit 3 ("area") | Division decision 2 (which picture for "missing factor") and 13 (sizes); Quadrilaterals decision 8 (add Area to its needs) | Multiplication chose dots (decision 6 A), so it is **not** a 2nd user. If Division picks squares, move these then (40 call sites in MG6 Area; `AreaScene` extends `GeoScene`). If Division picks dots, it uses `DotFrames.tsx` instead. |
| Share into groups (tens dealt into groups) `missFrames` | `MG7/MultiplicationFoundationsLab/diagrams/TensGroups.tsx` | Division Unit 1 (share / make groups) | Division decisions 1, 10, 11 | The Division look wants a general "deal one to each plate" scene, not tens. Build that in `shared/anim/DotFrames.tsx` (or a new shared file) when Division is built. |
| Dot-grid drawing that refuses crossing or touching sides (`DotGridDraw`, `drawCheck`, `drawWhyText`) | `MG5/ShapesAndEqualSharesLab/diagrams/DotGridDraw.tsx` | Quadrilaterals Unit 2 | Quadrilaterals decision 6 (drawing tool) | Plain move like `DotFrames` once decision 6 picks MG5's dot grid. The new GeoNodes pieces (square-corner mark, tick marks, corner checker, side strip) wait on decisions 1 and 2. |
| Clock with sweeping hands, 5s labels, ring, hour band (`ClockNode`, `clockT`, `fivePos`, `Digital`) and time scenes (`count5Frames`, `almostFrames`, `readTimeFrames`, `laterFrames`) | `MG5/MeasurementMoneyAndDataLab/diagrams/mmd.tsx`, `scenesTime.tsx` | Time Units 1–2 | Time decisions 4, 5, 17 (clock colors and which clock; elapsed-time picture) | `mmd.tsx` also holds money, ruler, colors and say helpers that only MG5 uses: split the clock out at that time, don't move the whole file. Note `shared/anim/ClockPlayer.tsx` (MG3) and MG5 `ClockG2.tsx` are other clocks already. |
| Number line with jump arcs (`NumberLineNode`, `ArcNode`; `scenesLine.tsx`) | `MG5/MeasurementMoneyAndDataLab/diagrams/mmd.tsx`, `scenesLine.tsx` | Time Unit 2 (time line), Multiplication Unit 2 ribbons only if a line is used | Time decision 4; Multiplication decision 9 note ("you might not even need a ruler") | `shared/anim/LengthBars.tsx` already covers ribbons end to end. |
| Picture graph, bar graph, line plot scenes (`picGraphFrames`, `barGraphFrames`, `linePlotFrames`, `catColor`) | `MG5/MeasurementMoneyAndDataLab/diagrams/scenesData.tsx` | Time Units 5–6 | Time decisions 7, 8, 9, 10, 11 | Tap boards are already shared (`KCheck` `TapBoard` / `BuildCheck`). |
| Fraction bars, cuts, number-line fourths (`bar`, `cutBar`, `nline`, `hops`, `frLabel`; tools `Shade`, `CutAgain`, `TapMark`) | `MG6/FractionsFoundationsLab/diagrams/ff.tsx`, `tools.tsx` | Quadrilaterals Unit 3, Time Unit 6 (fourths on a line plot) | Quadrilaterals decision 9; Time decisions 2, 10, 12 | Shared fraction drawings already exist (`shared/diagrams/FractionBar.tsx`, `NumberLine.tsx`, `MathText` stacked fractions, `KCheck` `frac`). |
| KCheck time box (h : mm) | — | Time | Time decision 14 | New shared code if picked; check MG5 Unit 4's "4:☐" first. |

## Leave

| Piece | Why |
|---|---|
| Step player, tabs, pairs, Look here (`StepFramePlayer.tsx`), Scene kit (`StepFrameKit.tsx`), `GeoNodes.tsx`, `GeoCheck.tsx`, `KCheck.tsx`, `LengthBars.tsx`, colored words, `placeWords.tsx`, red slash (`Piece.slash`) | Already shared. |
| `MG7/MultiplicationFoundationsLab/tensLogic.ts` `hundredsW` / `tensW` / `onesW` | Same as `shared/components/placeWords.tsx`. Switching is a change inside MG7 lab code (the builder's job), not a move. Told to the Multiplication builder here. |
| `MG7/MultiplicationFoundationsLab/diagrams/EqualGroups.tsx` and `MG7/DivisionAndWordProblemsLab/diagrams/EqualGroups.tsx` | Two different old pictures (rows of 3 / rows up to 9), both to be replaced by the rebuilds; the new groups picture goes in `DotFrames.tsx`. |
| `MultTable.tsx`, `FactFamily.tsx`, `QuadTile.tsx`, `QuadBuilder.tsx`, `AreaPartition.tsx`, Time's `Clock.tsx`, `LinePlot.tsx`, `ScaledBarChart.tsx`, `ScaledPictureGraph.tsx`, `GraduatedContainer.tsx`, `ScaleGauge.tsx`, `InchRuler.tsx` | One lab each; the rebuilds decide whether they live on. |
| MG5 Extending `diagrams/Moves.tsx` `checkPic` / `planVisual` / `StillFrame` | Same idea as `StepCheck.tsx` but different props; merging it would change MG5 Extending code. Its own comment already says it can move later. |
| A shared lab shell | The MG6 shells and the MG7 Multiplication shell are ~520 lines each and differ in ~40 lines, but not only in names: Area & Perimeter has an "optional type doesn't lock Try one like it" guard the others don't, the `watchFirst` keys, titles, CSS roots and Module Test counts differ. One helper would change some lab's behavior. The other three MG7 builds should copy the current MG7 Multiplication shell (read-aloud, Watch first, Try one like it with `makeUnlike`, `cfuJustPassed`, `PlayShowOnRight`, no number pad) and change only names. Revisit if a 4th copy shows the same diff. |

## Checks (2026-12-06)

- `npx tsc --noEmit -p tsconfig.app.json`: 0 errors.
- `npx eslint` on the 2 new shared files and the 17 changed lab files: 0 errors (only the existing
  `react-refresh/only-export-components` warnings).
- `npx vite build`: built.
- Screenshots, headless Edge, reduced motion, seeded `Math.random`, 1180 × 820, full page:
  `MG7_SHARED_EXTRACTION_2026-12-06/before/` and `after/` (28 each): every unit's Explore and Test of
  MG5 Even/Odd (4 units), MG6 Round, Add, and Subtract (3), MG7 Multiplication (6), plus two picture
  sheets: `gallery-dots.png` (every `DotFrames` builder at its first and last step, `MiniArray`,
  `madePairsFrame`) and `gallery-checks.png` (`Still`, `checkPic` ask / wrong / done, `planVisual`
  for 7 MG6 and MG7 frame sets). `pixel-compare.txt`: lab pages 0–15 px, `gallery-dots` 0 px,
  `gallery-checks` 506 px, all faint anti-aliasing at the same spots where two "before" runs of the
  same code also differ (554 px). No picture changed.
