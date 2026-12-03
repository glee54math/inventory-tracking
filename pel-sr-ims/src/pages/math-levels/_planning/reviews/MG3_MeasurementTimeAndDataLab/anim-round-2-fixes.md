# MG3 Measurement, Time and Data: round 2 fixes (2026-12-02)

**Summary:** every item in `anim-round-2-merged.md` is Fixed; 0 Needs decision. The 4
decisions there were made by Claude while Mr. Lee was away and are **pending his OK**:
C2-06 (Test keeps a pick, drawn with block rods, no "how many blocks longer?" Test item),
C2-07 (the third-thing Practice problem stays a single pick; left as is), E2-28 (the
"Add 1 more tile" Practice step is dropped), E1-24 (the Unit 4 sort pair is shorter: 9 pets,
cats 6 / dogs 1 / birds 2).

Checks: `npx tsc --noEmit -p tsconfig.app.json` exit 0 · eslint on MG3 + ClockPlayer 0 errors
(25 old warnings) · `npx vite build` passes · `english-check --grade 1`: 0 task / after-answer
/ screen sentences over the limit; the 2 "1 are" flags are false (guarded by `n === 1`).
Not done: browser screenshots, a 10,000-trial generator script (generators checked by hand:
fewer pair always differs, Sam-is-right path gives "Nothing" + the true count).

| ID | Status | What changed | Where |
|---|---|---|---|
| C2-01 | Fixed | New `FixedTiles`: Sam's tiles (numbered with his count) and, once the mistake is named, the same ribbon with the tiles end to end ("Now they are end to end."), not numbered until done or Show me. Practice and the Test's two "end to end, how many tiles long?" generators use it. | `diagrams/MovingPictures.tsx` (FixedTiles), `units/MeasuringWithUnits.tsx` flawedProblem, `units/MeasuringWithUnitsTest.tsx` |
| C2-02 | Fixed | Check Q3 is a Yes / No pick on the pile ("Is the ribbon 13 tiles long?" → No, twin 5 → Yes on the tapped-wrong button), then a typed follow-up "End to end, how many tiles long is the ribbon?" (11) on the pulled-apart row, shown from the start. | `MeasuringWithUnits.tsx` CFU |
| C2-03 | Fixed | Practice pictures answer help: U1 rods line up after a miss / hint and the long rod's extras ring on Show me; U2 gaps ring, fixed row appears, Show me numbers it; U3 clock rings the hand (half past: band between the two numbers); U4 picture graphs ring the extras (more, then fewer) and count on for "in all". Show me lines added. | all four unit files |
| C2-04 | Fixed | "What went wrong?" (Gaps / Tiles on top / Nothing) replaces the always-No pick; 1 time in 3 Sam is right ("Nothing"). | `MeasuringWithUnits.tsx` |
| C2-05 + E2-31 + E2-39 | Fixed | Half past asks the hour first, then the time; o'clock's "Where is the long hand?" (always "On 12") and set-the-clock's "Which hand tells the hour?" are gone. | `TellingTime.tsx` |
| C2-06 | Fixed (decision) | Test "different starts" questions draw the block rods, plain names. | `ComparingOrderingLengthTest.tsx` |
| C2-07 | Left (decision) | Third-thing problem unchanged (one pick). | — |
| C2-08 | Fixed | Check fewer step: "How many fewer grapes than bananas?" → 1 (ring after a miss). Practice fewer: the third row against the one it differs from. | `OrganizingData.tsx` |
| C2-09 / E2-35 | Fixed | Clock title "Drag the short hand to set the time."; bar aria "N long"; Practice type "Sort and Read Picture Graphs". | `diagrams/Clock.tsx`, `diagrams/LengthBars.tsx`, `OrganizingData.tsx` |
| C2-10 / E2-34 | Fixed | Rods tab say line "Line up the starts. Count the extras. Rod A is 2 blocks longer." | `ComparingOrderingLength.tsx` |
| E2-27 | Fixed | "What time is it? Type the hour. Then finish the time." No box labels. | `TellingTime.tsx` |
| E2-28 | Fixed (decision) | "Add 1 more tile" step dropped. | `MeasuringWithUnits.tsx` |
| E2-29 | Fixed | "1 is extra." / "1 more apple" singulars (Practice, Test). | `OrganizingData.tsx`, `OrganizingDataTest.tsx` |
| E2-30 | Fixed | "Now the tiles touch." / "End to end, how many…?" / U1 nudges "Look. Now the starts line up." / "Count each kind." | U1, U2, U4 |
| E2-31 | Fixed | CFU 2 praise "Yes! The short hand is on 7."; CFU 3 praise "Yes! The hour is still 4." | `TellingTime.tsx` |
| E2-33 | Fixed | Unit 1 says "Line up the starts" (Look here, show-its, tab); MK3's shared rods caption untouched. | `ComparingOrderingLength.tsx` |
| E2-36, E2-37 | Fixed | Hint names the crayon twice; Test/Practice names after "the" ("The pencil is longer"). | U1 + Test |
| E2-38 | Fixed | "Match up these two rows. Count the extras." (no "Fewer is the same extras"). | `OrganizingData.tsx` |
| E2-40, E2-42 | Fixed | "The number it just passed."; sweep caption "The short hand is on 5. It tells the hour." | `TellingTime.tsx`, `TellingTimeTest.tsx`, `shared/anim/ClockPlayer.tsx` (MG3 only) |
| E2-41 | Fixed | "Add 2 more apples. How many in all now?" | `OrganizingData.tsx` |
| E2-32, E2-43 | Fixed (MG3 only) | Shell: "You did the practice! …" / "You finished this unit. You passed the test." / "Finish the Check above. Then you can practice." The same old line is in other labs' shells (not changed). "Sam put down these tiles." | `MG3_MeasurementTimeAndDataLab.tsx`, `MeasuringWithUnits.tsx` |
| E1-24 | Fixed (decision) | Sort pair: cats 6, dogs 1, birds 2 (9 pets); its answers 5 more / 5 fewer / 9 in all are not Check answers. | `OrganizingData.tsx` |

**Changed files:** MG3 units (all 4 + 3 Tests), `diagrams/MovingPictures.tsx` (FixedTiles),
`diagrams/index.ts`, `diagrams/Clock.tsx`, `diagrams/LengthBars.tsx`, the MG3 shell,
`shared/anim/ClockPlayer.tsx` (used only by MG3), MG3 vocabulary, LAB_STATUS MG3 row.

**Noticed, not fixed:** the "Complete the activity above…" shell line is in other labs too
(E2-43 asked to fix all at once; out of this fixer's scope). Unit 2's FixedTiles stacks two
rows — check it fits a phone width on screen.
