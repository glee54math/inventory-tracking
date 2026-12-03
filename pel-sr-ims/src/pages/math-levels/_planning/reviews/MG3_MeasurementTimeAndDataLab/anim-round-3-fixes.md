# MG3 Measurement, Time and Data: round 3 (final) fixes (2026-12-02)

Applied from `anim-round-3-merged.md` (decisions made by Claude while Mr. Lee was away, pending
his OK). Final round: no further review round.

**Summary:** 16 items Fixed, 2 Skipped (optional Polish: C3-11, C3-12), 0 Needs decision.
Type check (`npx tsc --noEmit -p tsconfig.app.json`) passes; eslint 0 errors (18 existing
warnings); `vite build` passes; grade-1 English check: only the known false flags ("in all" is
the taught phrase; "1 are" is guarded by `n === 1`). Generators re-checked in a scratch
simulation (100,000 draws). Nothing seen in a browser or heard; nothing committed.

| ID | Status | What changed | Where |
|---|---|---|---|
| C3-01 + E3-44 | Fixed | Practice title "Did Sam count right?" for every case; step 1 "Did Sam make a mistake?" → "Yes, gaps" / "Yes, tiles on top" / "No, Sam is right." | `MeasuringWithUnits.tsx` `flawedProblem`, `samRightProblem` |
| C3-02 | Fixed | "Sam is right" comes from the clean (wide) bucket 1 time in 3 (`samRightProblem`), so the gaps and on-top stars always need a mistake fixed; Sam's tiles there are numbered only after step 1 | `MeasuringWithUnits.tsx` |
| C3-03 + E3-46 | Fixed | `TileRow` overlap mode: every other tile sits 9 px higher and is drawn on top (visible at every length); `ringGaps` also rings each place a tile sits on top (Practice miss, Explore "Look at the tiles on top" step); 2 tiles off when the ribbon is 7 or more (Practice + Test), so gaps are at least 11 px; hint "Look at the tiles. Are there gaps? Are some on top?" | `diagrams/MovingPictures.tsx` `TileRow`; `MeasuringWithUnits.tsx`; `MeasuringWithUnitsTest.tsx` |
| C3-04 | Fixed | Check Q2 and Q3 twins keep a typed recount of the FIRST ribbon, fixed ("Look at the first ribbon again. …" → 9 / 11), with its own picture | `MeasuringWithUnits.tsx` CFU |
| C3-05 | Fixed | Unit 4 Test "how many more / fewer" and "in all" are typed (like Practice), so no size rule answers them | `OrganizingDataTest.tsx` (also in the Module Test, which reuses these generators) |
| C3-06 | Fixed | "Compare with a third thing" asks about the short one half the time ("Is the B longer or shorter than the A?" → shorter), Practice and Test | `ComparingOrderingLength.tsx` `indirectProblem`; `ComparingOrderingLengthTest.tsx` |
| E3-45 | Fixed | Titles "Read the clock" / "Set the clock" | `TellingTime.tsx` |
| C3-07 | Fixed | New opt-in `diagnose` on two-box (ratio) steps in the shared engine (checked before the ratio messages; other labs unchanged — 74 ratio steps elsewhere don't set it). MG3's time step: "The hour goes first." / "The short hand tells the hour." / "Type the hour you found. Then finish the time." / "The long hand is on 6. That is 30." / "The long hand is on 12. That is 00." | `shared/engine/types.ts`, `shared/engine/StepProblem.tsx`; `TellingTime.tsx` |
| C3-08 | Fixed | Practice sort: after a miss the other kinds go grey; Show me numbers the kind being counted (new `numberIndices` on `MixedScatter`) and says "Find each one. Count: 1, 2, …". 2-row read: drawn with the picture graph; a miss numbers the asked row's first one, Show me numbers the row ("Count that row: …") | `OrganizingData.tsx`; `diagrams/DataChart.tsx` |
| C3-09 | Fixed | Unit 2 Test "Is the ribbon N tiles long?" drawn with Practice's `TileRow`, Sam right 1 time in 3 ("Yes. It is right." about a third of the time); clean counts drawn with `TileRow`, not numbered (the old `UnitRuler` numbered the answer). Unit 4 Test drawn with the picture graph | `MeasuringWithUnitsTest.tsx`, `OrganizingDataTest.tsx` |
| C3-10 | Fixed | The "fewer" answer is never the "more" answer just typed (re-draw) | `OrganizingData.tsx` |
| C3-13 | Fixed | An o'clock miss rings the short hand | `TellingTime.tsx` |
| E3-47 | Fixed | "Count the tiles in the bottom row." | `MeasuringWithUnits.tsx` |
| C3-11 | Skipped | 1 dog in the Explore sort: optional, numbers were a decision while Mr. Lee was away; left for him | — |
| C3-12 | Skipped | Rods staying lined up for later steps needs the shell to remember help on an earlier step; optional Polish | — |

## Changed files
- **Shared (all labs; opt-in, no behavior change unless set):** `shared/engine/types.ts`,
  `shared/engine/StepProblem.tsx` (ratio `diagnose`).
- **MG3 only:** `units/MeasuringWithUnits.tsx`, `units/MeasuringWithUnitsTest.tsx`,
  `units/OrganizingData.tsx`, `units/OrganizingDataTest.tsx`, `units/ComparingOrderingLength.tsx`,
  `units/ComparingOrderingLengthTest.tsx`, `units/TellingTime.tsx`, `diagrams/MovingPictures.tsx`,
  `diagrams/DataChart.tsx`; `_planning/Grade-1/MeasurementTimeAndDataLab/vocabulary.md`.

## Generator check (scratch `sim3.py`, 100,000 draws)
- Unit 4 Practice more/fewer: 0 invalid; fewer = more answer 0 times (re-draw ≤ 13 tries).
- Unit 2 flawed (Practice + Test): 0 invalid; smallest gap 11 px; overlap shown by raised tiles.
- Unit 2 Test "Is it N?": Yes 33% / gaps 33% / on top 33%.
- Unit 1 third-thing: longer 50% / shorter 50%.
- Unit 4 Test typed: 0 invalid.

## Noticed, not fixed
- Explore's "Now you try" `UnitRuler` still shows thin overlaps at long lengths (student-set,
  miscount 2) and numbers its tiles.
- Other labs' shells still say "Complete the activity above to unlock practice problems."
- The two stacked tile rows (Sam's + end to end) need a phone-width screenshot.
