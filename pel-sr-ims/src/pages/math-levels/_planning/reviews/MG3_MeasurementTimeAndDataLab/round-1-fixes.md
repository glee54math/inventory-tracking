# MG3 Measurement, Time and Data: round 1 fixes (2026-12-03)

Fix list: `round-1-merged.md` (Mr. Lee's decisions at its top were followed as final).
Paths below are under `src/pages/math-levels/MG3/MeasurementTimeAndDataLab/` unless they start with `MG3/` or `shared/`.

## Summary counts
| Status | Items |
|---|---|
| Fixed | 30 rows of the Fix table (every ID in it) |
| Partly / closest change | 0 (3 small deviations noted below, all on purpose) |
| Not fixed | 0 |
| Needs decision | 0 |
| Skipped (per Mr. Lee) | E1-04, C1-18, C1-21 |

## Items
| ID | Status | Change | File:line |
|---|---|---|---|
| C1-01 + E1-11 | Fixed | Practice "Set the clock": wrong checks go through `onWrong(reason)` (4 reasons), a drag calls `onEdit`, the step's own "Not yet" line is gone. Hints, Show me, explain per E1-11. The set clock is drawn during Show me and once done. Tests: a pick of 3 clocks "Which clock shows 4:30?" (right, next-hour trap, the hour's o'clock; o'clock asks give h:30 and the previous hour's :30). The labels are "Clock 1/2/3" so the voice does not read the answer | units/TellingTime.tsx:27, :37, :423; units/TellingTimeTest.tsx:71, :110-113; units/ModuleTest.tsx:51-52 |
| C1-02 | Fixed | Additive `answerLabel` on the ratio step. Read-clock answer chip, Show me and wrap-up say "7:00" / "11:30". Typing 0 or 00 still works | shared/engine/types.ts:258; shared/engine/StepProblem.tsx:67; units/TellingTime.tsx:374 |
| C1-03 + E1-01 + E1-03 | Fixed | `lateStarts()` picks which rod sticks out furthest: the shortest 30%, the middle 20%, the longest 50% of the time. One other rod is always at the line. Measured over 20k: latest start = shortest 43%, shortest at the line 46.5%, no rule over 60%. Hints "Look. Now the starts line up. Which one stops first?" / "…Which one goes the furthest?". Test explain "…Line up the starts. Then look at the ends." | units/ComparingOrderingLength.tsx:420, :434; units/ComparingOrderingLengthTest.tsx:59, :105 |
| C1-04 + E1-06 | Fixed | Practice: new `ThirdThingPicture`. The A + C row shows; after 3 s it fades away (A stays as a name card) and the C + B row shows. A and B are never on screen together. Help (hint) shows both rows with C ringed. Show me plays the string/thing sliding. Hint "Use the {C}. Find it in both pictures." Test: words only, two name buttons, 3 theme pools | units/ComparingOrderingLength.tsx:500, :552; units/ComparingOrderingLengthTest.tsx:125, :162-164 |
| C1-05 | Fixed | Explore: the scatter is shuffled once (`useMemo` on theme + counts). The steppers and "New things" make a new list | units/OrganizingData.tsx:199 |
| C1-06 | Fixed | The sort problem's graph index is `showMe ? help.step : min(done,3)` (done in C1-08's rebuild) | units/OrganizingData.tsx:309 |
| C1-07 | Fixed | Each Test call has its own range or theme. Unit 2 clean 3–4 / 5–6 / 7–9 / 10–12, mistake picks in separate bands. Unit 3 reads at 1–4 / 5–8 / 9–12, clock picks 1–6 / 7–12. Unit 4 themes fixed per call. Unit 1 easy/medium lengths are kept apart. Repeat check: 0 of 100,000 sittings for every Test and the Module Test | units/*Test.tsx, units/ModuleTest.tsx |
| C1-08 + C1-13 | Fixed | Sort problem: under the scatter is an empty picture graph that fills row by row as the counts are typed. A last step asks "Which row has the most/fewest? …" (a unique answer). Hints: longest/shortest row. Sort example last caption adds "Dogs have the fewest." Test: new "Which row has the most/fewest?" item | units/OrganizingData.tsx:309, :369; diagrams/MovingPictures.tsx:540; units/OrganizingDataTest.tsx:128, :166 |
| C1-09 | Fixed | Same-start help picture: each end is ringed and a dashed line goes down from the furthest end (`markEnds`). Third-thing help rings C in both rows, and Show me slides it | diagrams/LengthBars.tsx:130-138; units/ComparingOrderingLength.tsx:403, :500 |
| C1-10 | Fixed | Show me counts one per second (`useCountAlong`): Unit 2 clean, Sam-right and flawed step 2; Unit 4 row reads. It says "Count: 1, 2, … 9." and holds for count × 1 s + 300 ms | units/MeasuringWithUnits.tsx:289; units/OrganizingData.tsx:419-420 |
| C1-11 | Fixed | The clean-wide bucket always uses the Sam-is-right problem | units/MeasuringWithUnits.tsx:341 |
| C1-12 + E1-09 | Fixed | Test asks "Sam put down these tiles. Sam counted N. Did Sam make a mistake?" with "Yes, gaps" / "Yes, tiles on top" / "No, Sam is right." Plain colors (tone a) | units/MeasuringWithUnitsTest.tsx:42-63 |
| C1-14 | Fixed | Total step 2: on a miss, 2 dashed apples show at the row's end. Show me reads "{total}. Count on 2: …". See deviation 2 | units/OrganizingData.tsx:517, :533-534; diagrams/MovingPictures.tsx (PictureGraph `ghost`) |
| C1-15 | Fixed | "Solve each kind of problem 2 times by yourself to fill in your stars. Only Mixed problems count." | MG3/MG3_MeasurementTimeAndDataLab.tsx:115 |
| C1-16 | Fixed | A drag or tap anywhere on the clock face moves the short hand. The small grab circle is now only a soft visual mark. Checked: a drag from 6 to 9 gives 9:00; a drag starting far from the hand to 4–5 gives 4:30 | diagrams/Clock.tsx:70-83, :124 |
| C1-17 | Fixed | Tap a row (it gets an outline), then tap the row whose place it takes. Drag still works | diagrams/LengthBars.tsx:92-102; MG3/MG3_MeasurementTimeAndDataLab_styles.css (`.length-row.picked`) |
| C1-19 | Fixed | "Now you try" draws with `TileRow` like the rest of the unit | units/MeasuringWithUnits.tsx (Now you try) |
| E1-02 | Fixed | "Tap a row. Then tap where it goes. Shortest at the top. Longest at the bottom." / "Not yet. Put the shortest at the top." | units/ComparingOrderingLength.tsx:346 |
| E1-07 | Fixed | "Right! The gaps make the count wrong." / "Right! The tiles on top make the count wrong." | units/MeasuringWithUnits.tsx:70, :135 |
| E1-08 | Fixed | "Look at the first ribbon again. Now none are on top. End to end, how many tiles long is it?" | units/MeasuringWithUnits.tsx:164 |
| E1-10 | Fixed | "The long hand is on 12. That is o'clock." | units/TellingTime.tsx (readClockProblem diagnose) |
| E1-12 | Fixed | "1 cat is extra." / "N cats are extra." (`extrasLine`) in Practice and Test explains | units/OrganizingData.tsx:430, :479, :491; units/OrganizingDataTest.tsx |
| E1-15 | Fixed | "Tap again to clear all stars." | MG3/MG3_MeasurementTimeAndDataLab.tsx:458 |
| C1-20 | Fixed | Explore "Mix up the starts" button (rods start 0–3 in). Tap a late bar and it slides to the line. "Check" while mixed says "Line up the starts first. Tap each bar that starts late." | units/ComparingOrderingLength.tsx:289-346 |
| E1-05 | Fixed | "stops first" / "goes the furthest" (also used for E1-01) | units/ComparingOrderingLength.tsx:434 |
| E1-13 | Fixed | Row-read hints "Find the {x} row. Count its pictures." (Practice + Test) | units/OrganizingData.tsx:419-420 |
| E1-14 | Fixed | Explore button "New things" | units/OrganizingData.tsx:214 |
| E1-16 | Fixed | vocabulary.md: "fewest" marked known from MK3 (plus "Dogs have the fewest."); "at the top" added | _planning/Grade-1/MeasurementTimeAndDataLab/vocabulary.md |

Deviations, all on purpose:
1. **E1-01:** the hint says "stops first", not "ends first", so it matches E1-05's wording.
2. **C1-14:** the dashed apples are **not numbered on a miss**, because numbering on from the total would print the answer. They are numbered during Show me and after a solve.
3. **C1-09:** the dashed line marks the furthest end for both the "shortest" and the "longest" asks. The ring on every end does the pointing.

## Changed files
- **Shared (additive, small):**
  - `shared/engine/types.ts`: optional `answerLabel?: string` on `RatioStep`.
  - `shared/engine/StepProblem.tsx`: `answerText` returns `answerLabel` when it is set.
  - No other lab sets `answerLabel`, so no other lab changes.
- MG3 shell: `MG3/MG3_MeasurementTimeAndDataLab.tsx`, `MG3/MG3_MeasurementTimeAndDataLab_styles.css`
- MG3 local diagrams: `diagrams/Clock.tsx`, `diagrams/LengthBars.tsx`, `diagrams/MovingPictures.tsx` (FixedTiles `fixedNumbered`, PictureGraph `ghost`, StringPlayer `stringWord`, sort caption)
- Units: `ComparingOrderingLength.tsx`, `ComparingOrderingLengthTest.tsx`, `MeasuringWithUnits.tsx`, `MeasuringWithUnitsTest.tsx`, `TellingTime.tsx`, `TellingTimeTest.tsx`, `OrganizingData.tsx`, `OrganizingDataTest.tsx`, `ModuleTest.tsx`
- Plan: `_planning/Grade-1/MeasurementTimeAndDataLab/vocabulary.md` (new words and a "Round 1 full-lab review fixes" section)

## New or rewritten student text
- **Set the clock, wrong:**
  - "Not yet. Half past: put the short hand between two numbers."
  - "Not yet. Put the short hand between {h} and {next}."
  - "Not yet. O'clock: put the short hand on a number."
  - "Not yet. Put the short hand on {h}."
- **Set the clock, hints:**
  - "Half past: put the short hand between two numbers. Then the long hand is on 6."
  - "O'clock: put the short hand on the number. Then the long hand is on 12."
- **Set the clock, Show me:**
  - "Half past {h}. Put the short hand between {h} and {next}. Then the long hand is on 6."
  - "{h} o'clock. Put the short hand on {h}. Then the long hand is on 12."
- **Test clock pick:** "Which clock shows 4:30?"
- **Read the clock:** "The long hand is on 12. That is o'clock."
- **Order three things:**
  - "They start in different places."
  - "Look. Now the starts line up. Which one stops first?" / "…Which one goes the furthest?"
  - "The shortest one stops first."
  - "Line up the starts. Then look at the ends."
- **Third thing:**
  - "Use the {C}. Find it in both pictures."
  - Show me: "The {A} is longer than the {C}. The {C} is longer than the {B}. So the {P} is {longer/shorter}."
  - Test: "The {a} is longer than the {c}. The {c} is longer than the {b}. Which is {longer/shorter}, the {x} or the {y}?"
- **Explore, compare lengths:**
  - "Mix up the starts"
  - "Tap a row. Then tap where it goes. Shortest at the top. Longest at the bottom."
  - "Tap a bar to slide it to the line."
  - "Line up the starts first. Tap each bar that starts late."
  - "Not yet. Put the shortest at the top."
- **Tiles:**
  - "Right! The gaps make the count wrong."
  - "Right! The tiles on top make the count wrong."
  - "Look at the first ribbon again. Now none are on top. End to end, how many tiles long is it?"
  - Show me: "Count: 1, 2, … N."
  - Test: "Sam put down these tiles. Sam counted N. Did Sam make a mistake?" / "Yes, gaps" / "Yes, tiles on top" / "No, Sam is right."
- **Picture graphs:**
  - "Which row has the most/fewest?"
  - "Look at the picture graph. Find the longest row." / "…Find the shortest row."
  - "Find the {x} row. Count its pictures."
  - "N {big} are extra."
  - "{total}. Count on 2: …"
  - "Dogs have the fewest."
  - "New things"
- **Shell:**
  - "Solve each kind of problem 2 times by yourself to fill in your stars. Only Mixed problems count."
  - "Tap again to clear all stars."

## Verification
- `npx tsc --noEmit -p tsconfig.app.json`: 0 errors outside MG5/.
- eslint on MG3 plus the two shared engine files: 0 errors. The warnings were already there (only-export-components and one unused disable).
- vite build: passed.
- **Script over the real generators (100,000 sittings each):**
  - Repeat check after the fixes: 0 sittings with a repeat for every Unit Test and the Module Test. Before the fixes: Unit 2 had 1,847, Unit 4 had 253, Unit 1 had 3.
  - 0 fails.
  - The right clock in the Test pick is spread about evenly over the 3 spots.
  - The Unit 4 most/fewest ask × row is even.
  - Practice indirect longer/shorter is 50/50.
  - The misaligned trap split is listed under C1-03.
- **Browser (iPad 820×1180, touch on, fake speech):**
  - All 11 Practice problem types went through wrong → wrong → Show me → Got it.
  - "Solved, with help." showed, and "Try one like it" gave the same type.
  - The Show me count-alongs held "Got it" until done.
  - Explore: mixing the starts, tapping a bar to the line and tap-to-reorder work. The Unit 4 scatter stays put across taps.
  - The clock tap and the clock drag both work (checked above).
  - Test screenshots looked right: Unit 3 "Which clock shows 5:00?" (3 clocks), the Unit 1 words-only third-thing question with 2 name buttons, the Unit 2 Sam question with 3 buttons, and Unit 4 "Which row has the most?".
  - The only console error was the harness's own 404.

## Noticed, not fixed
- The read-clock Show me and explain both say "It is 11:30." It repeats, but it is harmless.
- Practice third-thing asks "Is the {P} longer or shorter…" (3 buttons), while the Test asks "Which is longer, the x or the y?" (2 name buttons). This is as Mr. Lee decided (words-only Test).
- `diagrams/UnitRuler.tsx` is now unused. Left in place.
- The shell stars sentence is 14 words. It is the builder's required K–1 copy.
- Check for Understanding clock-option voice labels still say the times (Check, not the Test). This could be a follow-up.
- Proposed rule changes in `round-1-merged.md` are waiting for wrap-up.
