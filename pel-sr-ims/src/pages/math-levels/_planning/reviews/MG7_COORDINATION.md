# MG7 builds — shared-file coordination (2026-12-06)

Several MG7 labs are built and reviewed at the same time by different agents in the same working
tree (Multiplication Foundations, Quadrilaterals & Partitioning, Time, Measurement & Data now;
Division & Word Problems after Multiplication's build). Mr. Lee is away; the lead (main session)
coordinates. Same rules as `MG6_COORDINATION.md`:

Before you edit ANY file outside your own lab folder and your own review folder (`shared/`,
`utils/`, `pages/AllLevelsPage.tsx`, `admin-*`, scripts, other labs):

1. Read this file. If another agent has an open line for the same file, keep your change
   **additive** (new exports or optional props; never rename, remove or reorder existing ones),
   re-read the file right before each edit, and touch only your own lines.
2. Add a line under "Open" before you start: date/time, lab, file, what you add.
3. When you're done and type-check is clean for your files, move your line to "Done".
4. Type-check errors in another lab's folder or in another agent's open shared change are not
   yours. Note them in your report; don't fix them.
5. Never revert, reformat or "clean up" code you didn't write. Keep the file's line endings.
6. Moving a picture out of an MG5/MG6 lab into `shared/`: take before/after headless screenshots
   of every user of it; the old lab must look the same. Log it in `SHARED_FIXES_LOG.md`.
7. Vite harness ports: Multiplication 9973, Quadrilaterals 9974, Time 9975, Division 9976. Harness
   folders: `wfh-<lab>/` (not the shared `wfh/`), deleted when done.

The LAB_STATUS board, glossaryData.ts, builder/strand files and `utils/levelSubsections.ts` are
edited only by the lead.

## Who owns which new shared piece (to avoid two copies)
- `shared/anim/DotFrames.tsx` (dots, bags, arrays, pairs): Multiplication; Division adds after.
- `shared/components/FactWarmup.tsx`, `shared/engine/factWarmup.ts`, `pages/admin-fact-warmups/`,
  `ModuleAttempt` `"warmup"` mode: Multiplication; Division adds ÷ after.
- `DotGridDraw` (MG5 Shapes) → shared, corner/tick marks in `shared/anim/GeoNodes.tsx`:
  Quadrilaterals.
- MG5 clock (only the clock part of `mmd.tsx`), graphs/line-plot scenes, a typed time box in
  KCheck (additive optional prop): Time.
- MG6 Fractions bars / fourths (`MG6/FractionsFoundationsLab/diagrams/ff.tsx`, Shade, CutAgain):
  **Quadrilaterals moves them first**; Time imports the shared version (wait for Quadrilaterals'
  "Done" line, or use your own lab-local copy and note it).
- MG6 Area rows of squares: Quadrilaterals if it needs them (Unit 3); Division imports later.

## Lead edits
- 2026-12-06 (lead): `utils/levelSubsections.ts` LAB_NEEDS — Quadrilaterals now also needs
  `MG6_AreaAndPerimeterLab` (its decision 8); Time also needs `MG6_FractionsFoundationsLab` (its
  decision 2). Done.

## Open



## Done
- 2026-12-11 (Multiplying Bigger Numbers builder) Additive shared pieces, logged in SHARED_FIXES_LOG.md: thousands pink tone "k" (`placeColors.ts` PINK / PINK_SOFT / TONE_K, `colorWords.tsx` QK, `.qk-text`); `placeWords.tsx` thousands (`thousandsW`, `pv` `thousands` option, `Digits` 4-digit coloring opt-in via `thousands`); engine `CellsStep` + `Problem.board` (`types.ts`, `StepProblem.tsx` board mode + exported `CellBox`, `UnitTest.tsx` cells); new `shared/components/StepLines.tsx` (`LinesBoard`, `BoardCheck`); `lab-base.css` board and written-lines classes. Nothing existing renamed or removed. tsc clean; MG5 Extending and MG7 Multiplication Foundations smoke-checked in the browser (no errors, 1000 still plain). `utils/levelSubsections.ts`: Nx1DigitMultiplication entry removed (files kept), new lab last in MG7, LAB_NEEDS added, MG9 Multi-Digit Multiplication now needs it.
- 2026-12-06 (shared Test engine check) `shared/engine/UnitTest.tsx`: Division round 3's "typed value cleared ~0.5 s after Next to a two-part question" is not a bug: real-browser check of all MG7 Division / Multiplication and MG6 Area Unit + Module Tests kept every value typed or picked at 0 ms (part 1 and follow-up). Cause was the harness (a one-part choice submits on tap, so its Next check hit the next, empty two-part question). No code change; SHARED_FIXES_LOG row added.
- 2026-12-06 (Multiplication, round 3 fixes) `shared/engine/UnitTest.tsx`: part 1 of a two-part question can't be sent on empty (Next grayed out; Return shows "Type an answer first." / "Pick an answer first."), and a part-1 choice tap only selects (final on Next; locked once the follow-up shows, as before). `shared/engine/StepProblem.tsx`: new optional `StepInput.pickOnly` (only UnitTest passes it); wrong-choice line -> "Not that one. Look again." (all labs, grade 2+). `shared/styles/lab-base.css`: new `.choice.picked` rule only. Props/exports otherwise unchanged. tsc clean; browser: MG7 Multiplication U5, MG6 Area U1, MG7 Division U1 Tests (`MG7_MultiplicationFoundationsLab/screenshots/r3_*_testlock_*`). Logged in SHARED_FIXES_LOG.md.
- 2026-12-06 (Time, round 1 fixes) `shared/components/MathText.tsx`: `StackedNumber` `data-tts-say` says "W and N/D" for a mixed number (was "W N/D", spoken "2 3 fourths"). One expression; props unchanged. Rendered checks: MG9 "3 3/4" → "3 and 3 fourths", MG10 "2 3/8" → "2 and 3 eighths", MG6 "1 1/2" → "1 and one half"; plain fractions unchanged. tsc clean. Logged in SHARED_FIXES_LOG.md.
- 2026-12-06 (Multiplication, round 2 fixes) `shared/engine/UnitTest.tsx`: once a question's follow-up has been shown, part 1 is locked (read-only "Your answer" block). The in-question "← Back" is gone; "← Previous question" reopens an earlier question on its follow-up (part 1 read-only), and part 2 stays editable until the Test is submitted. Questions without `followUp` behave as before. Props/exports unchanged. Affects every Test using `followUp` (MG6 Area, Fractions, Round/Add/Subtract; MG7 labs). tsc clean for this file; MG6 Area Unit 1 Test walked (follow-up, Previous, finish, results): `MG7_MultiplicationFoundationsLab/screenshots/r2_*_engine_mg6area_*`.
- 2026-12-06 (Multiplication, round 1 fixes) `shared/components/FactWarmup.tsx`, `shared/engine/factWarmup.ts`: start line "A clock will time you…", start/end card lines read aloud, times in words on the student cards (new export `clockWords`; `clock` unchanged), `warmupSummary` lists misses + facts at or over FACT_KNOWN_MS (no fixed "slowest 2"); props and other exports unchanged. tsc clean for these files.
- 2026-12-06 (Time builder): `shared/anim/ClockNode.tsx` (new) — the clock part of MG5 `diagrams/mmd.tsx` (`ClockNode`, `clockT`, `fivePos`, `Digital`) moved as is, plus new additive `minutePos`; `mmd.tsx` re-exports them so MG5 code is unchanged. Before/after MG5 screenshots. tsc clean; MG5 Measurement before/after: 0 px (`MG7_TimeMeasurementAndDataLab/screenshots/clock-move/`).
- 2026-12-06 (Time builder): `shared/components/KCheck.tsx` — additive optional `time` on `TypeCheck` / `TypeStep` (a time typed in two boxes, hour : minutes; answer "h:mm") and optional `scale` on `TapBoardSpec` (bar axis labels count by it). Nothing else changes. tsc clean.
- 2026-12-06 (Division builder) `shared/anim/DotFrames.tsx`: appended `pilePos` (a loose pile of dots in rows of 10 with a gap after 5, for "share them out" pictures), `pileSize` and `dealSpot` (round-robin: which bag and which spot the k-th dealt dot goes to). Nothing above changed. tsc clean. Division uses the ÷ Fact Warm-up as is (`op="÷"`); no other shared file touched.
- 2026-12-06 (Multiplication) `shared/components/FactWarmup.tsx`, `shared/engine/factWarmup.ts` (new): Fact Warm-up; `op?: "×" | "÷"` prop (default ×), ÷ items shown as total ÷ divisor and filed under their × fact (`factOf`, `opAnswer`, `opText`, `WARMUP_OPS`); cache key per op. Division: pass `op="÷"` and a pool; nothing else to build in the engine.
- 2026-12-06 (Multiplication) `pages/admin-fact-warmups/` (new): Fact Warm-up Report, one section per operation; ÷ reads `MG7_DivisionAndWordProblemsLab` attempts (mode "warmup").
- 2026-12-06 (Quadrilaterals) **MOVED** MG6 Fractions' `diagrams/ff.tsx` → `shared/anim/FractionKit.tsx` (colors, `Fr`, `StageFr`, `bar`, `cutBar`, `pie`, `nline`, `arcs`, `hops`, `hopDot`, `frLabel`, `setFr`, `fw`, `NAME`, `Say`…) and `diagrams/tools.tsx` → `shared/anim/FractionTools.tsx` (`Shade`, `MakeMarks`, `CutAgain`, `TapMark`, `ToolSlot` / `InSlot` / `makeSlot`), unchanged (only import paths and the top comment). MG6 Fractions' 15 files import them from there; the old files are deleted (no shim). Import from the files, not `shared/anim/index.ts`. CSS names `ff-fr`, `--ff-part`, `ff-tool-slot` kept (a new user styles `.ff-fr` itself or reads MG6's rule). tsc clean; before/after headless screenshots of all 5 MG6 Fractions units (Explore + Test): 0 px different (`MG7_QuadrilateralsAndPartitioningLab/screenshots/move-before|move-after`). **Time can import now.**
- 2026-12-06 (Quadrilaterals) **MOVED** MG5 Shapes' `diagrams/DotGridDraw.tsx` → `shared/anim/DotGridDraw.tsx` (`DotGridDraw`, `drawCheck`, `drawWhyText`, `dotsText`, `GRID`) + new optional props only (`grid`, `shapeFill`, `className`, `quiet`, `overlay`, `onIds`) and helpers `gridAt`, `gridCell`. MG5 Shapes imports it; old file deleted. tsc clean; MG5 Unit 1 Explore, Practice "Draw a shape" and Test before/after: 0 px.
- 2026-12-06 (Quadrilaterals) `shared/anim/GeoNodes.tsx`: **ADDED** (additive, a new section above GeoScene; nothing above it changed) `GeoCornerMarks` (square-corner marks), `GeoTicks` (same-length tick marks), `GeoChecker` (the corner checker card laid in each corner, ✓ / ✗ by `fits`), `GeoStrip` (a side strip laid along each side, ✓ / ✗ by `fits`), all with `lit` / `from` / `step` / `lead` like GeoSides; GeoScene methods `corners`, `ticks`, `checker`, `strip`. tsc clean; MG5 Shapes Unit 1 Explore, Practice and Test re-shot: 0 px.
- 2026-12-06 (Multiplication) `shared/anim/DotFrames.tsx`: appended DotMark / DotLayer / DotScene (step-player dot pictures), bagDotPos, bagSize, bagsLayout, arrayLayout, skipList. Nothing above the new section changed.
- 2026-12-06 (Multiplication) `shared/anim/StepCheck.tsx`: optional `hint?: number` on PicPlan (frame shown after a miss). Additive.
- 2026-12-06 (Multiplication) `utils/moduleProgressTypes.ts`: `mode` gains `"warmup"`, optional `warmup` field. Additive.
- 2026-12-06 (Multiplication) `utils/moduleProgressService.ts`: new `loadWarmupAttempts()` (read only). Additive.
- 2026-12-06 (Multiplication) `pages/AllLevelsPage.tsx`: lazy `FactWarmupReport` mounted after the glossary board.
- 2026-12-06 (lead): `utils/levelSubsections.ts` LAB_NEEDS — Multiplication now also needs `MG5_MeasurementMoneyAndDataLab` (Unit 2 stories use feet and inches; round 1 note). Done.
