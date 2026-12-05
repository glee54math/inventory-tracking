# MG5 Measurement, Money & Data — round 2 fixes (2026-12-04)

Fixer pass on `round-2-merged.md` (sources `round-2-curriculum.md` MMC2-nn, `round-2-english.md` MME2-nn). `decisions-2026-12-04.md` and the top of `round-1-merged.md` still bind.
Paths are relative to `src/pages/math-levels/` unless they start with `src/`. Lab = `MG5/MeasurementMoneyAndDataLab/`. Nothing committed.

## Summary

- **Fixed: the 1 Major, all 8 curriculum Minors and all 18 English Minors.** Every curriculum Polish item is fixed too (MMC2-05, -11, -12, -13, -14, -15). Of the 5 English Polish items, 4 are fixed (MME2-06, -15, -21, -22). MME2-03 needed no change: the report said "no change needed" unless the "$☐" frame becomes spoken.
- **The Major (MMC2-01):** Red, Blue, Green and Yellow rows are now drawn in their own colors everywhere: the frames, the words in the questions, the tap-board bars and the "Now you try" steppers. Yellow uses a dark yellow, `#ca8a04`.
- **Shared changes**, all additive. Steps and text that don't use the new parts behave as before:
  - `shared/engine/types.ts` and `StepProblem.tsx`: `CustomStep.render` gets an optional 4th argument, `prev`. It holds the inputs the step last submitted. Widgets that ignore it don't change.
  - `shared/components/KCheck.tsx` (the tap-to-place section only, which only MG5 Measurement uses):
    - `TapBuildInput start` restores the board.
    - Cells are 44 px.
    - The cell labels now say the count.
    - The cell border is written in longhand.
    - New "too short" reasons.
  - `shared/tts/mathSpeech.ts`: "a.m." and "p.m." are said "ay em" and "pee em". When one ends a sentence, the period stays as a pause.
  - `UnitTest.tsx` did not need a change: `StepInput` already gets the saved `state`.
- **Also done, not on the list:** the caller asked for no repeats in a sitting. A small `noRepeat` wrapper in `logic.ts` now stops the two same-maker questions in the Unit 2, 3, 4 and 5 Tests from being identical. Before this, 0.1–1.7% of sittings had an identical pair.

## Item table

| ID | Sev | Status | What changed | Where |
|---|---|---|---|---|
| MMC2-01 | Major | Fixed | `catColor` / `catColors`: a color-word row wears its own color; other rows keep the position colors. Used in every frame (names, bars, numbers, captions), `name()`, the tap-board `colors`, and the Now you try steppers (the steppers' labels are now the colored names). | `diagrams/scenesData.tsx:100-107` and every former `CAT_COLORS[r]`; `units/LinePlotsAndGraphs.tsx:66-67,90,321,648`; `units/LinePlotsAndGraphsTest.tsx:65` |
| MMC2-04 | Minor | Fixed (shared, additive) | "Previous question" brings the built board back, and Done is enabled again. | `shared/engine/types.ts:419-424` (`prev`); `shared/engine/StepProblem.tsx:848-857`; `shared/components/KCheck.tsx` `TapBuildInput start`; `units/LinePlotsAndGraphsTest.tsx:47-50,71`, Practice `:428,670` |
| MMC2-02 | Minor | Fixed | Practice "Make a line plot": while the student builds, the picture is only the cards, so the tap board is the one number line on screen. Show me still plays the plot filling in, and steps 2–3 show the finished plot. | `units/LinePlotsAndGraphs.tsx:400-410` |
| MMC2-03 | Minor | Fixed | "Count every X. 1 X for each {thing}." (Practice step 3, and Check Q2 step 3's nudge). | `units/LinePlotsAndGraphs.tsx:192,443` |
| MMC2-06 | Minor | Fixed (shared, MG5-only section) | Cells are 44×44 px at 820 (measured: line plot, Draw a graph, Test). The aria labels say the count, e.g. "4: 2 X's. Tap to put one more."; bars say "Make the Red bar 3 long" / "Take a box away from the Red bar". The border uses `borderStyle` / `borderColor` / `borderWidth`, and the browser console had no warnings. The board's max width went from 520 to 560. | `shared/components/KCheck.tsx:851-857`, cell props in `TapBoard`, `BuildCheck` / `TapBuildInput` wrappers |
| MMC2-07 + MME2-05 | Minor | Fixed | The bed is a side-view bed, 280 px long. The tape runs from the head to the foot. The meter sticks are drawn to scale (153 px each), so the 2nd stick runs past the foot. New caption: "Each stick is 1 meter long. The bed is almost 2 sticks long. That is about 2 meters." Label: "almost 2 sticks: about 2 meters". No text says "2 meter sticks". | `diagrams/scenesLength.tsx:183-197` (`BedNode`) |
| MMC2-08 | Minor | Fixed | Minutes later: one of 9 (add, start) pairs, adding 10, 15 or 20 minutes to a start between :40 and :55. Minutes answers: 0 → 34%, 5 → 32%, 10 → 23%, 15 → 11%. On the hour (:00) is asked. When it lands on :00, step 2's picture is the start clock, so the finished 8:00 isn't on screen. Its hint is "Count on 15 minutes by 5s from 7:45. Where does the minute hand stop?" and Show me says "It is 8:00. 0 minutes past 8." | `units/TellingTime5Min.tsx:483-530` |
| MMC2-09 | Minor | Fixed | The half-hour step starts at :05 to :30. "It is 4:15. Half an hour later, it is 4:☐." (45), or "It is 4:30. Half an hour later, it is ☐:00." (5). Step 2 never equals step 1 (0 of 1,500 draws). | `units/TellingTime5Min.tsx:416-470` |
| MMC2-10 | Minor | Fixed | "Look at the units" now starts with a typed step: "How many inches are in 3 feet?" (12–48), or centimeters in meters (100–400). Then comes the pick. When the smaller unit wins, a 3rd step asks "How many inches longer is Sam's stick?" (1–12, or 10–90 cm). Practice feet now go up to 4, so the sum is at most four 2-digit numbers. The Test still allows up to 6 feet: it only compares, with no typed conversion. Most common step-1 answer: 18%. | `units/ComparingUnitsLengthDifferences.tsx:505-610` |
| MMC2-11 | Polish | Fixed | Redraws: a tallest stack's count never equals its own length (Practice and Test), and "how much longer" never has the longer one twice the shorter (Practice and Test). Brute force: 0 hits. | `units/LinePlotsAndGraphs.tsx:464-472`; `LinePlotsAndGraphsTest.tsx:85-91`; `ComparingUnitsLengthDifferences.tsx:400-405`; `ComparingUnitsLengthDifferencesTest.tsx:80-85` |
| MMC2-12 | Polish | Fixed | "Check it: 100¢ − 35¢ = ☐¢" (the price, 55–95¢; most common 14%). Explain: "That is what it costs." | `units/MoneyWordProblems.tsx:517-528` |
| MMC2-13 | Polish | Fixed | Unit 2 Test Q4/Q5 and Q6/Q7: the 2nd of each pair uses the other unit. The Unit 2 Test now has 0 repeats in 1,500 sittings. | `units/ComparingUnitsLengthDifferencesTest.tsx:62-70,176-179` |
| MMC2-14 | Polish | Fixed | "Read the end of a bar. Fill that many boxes in its row." | `units/LinePlotsAndGraphs.tsx:666` |
| MMC2-05 | Polish | Fixed | The Test's "Correct answer" is the counts: "4: 0, 5: 2, 6: 1, …" and "Green 4, Red 6, Yellow 9". | `units/LinePlotsAndGraphsTest.tsx:49-50,74` |
| MMC2-15 | Polish | Fixed | The menu labels are "Length story 1" / "Length story 2", so they don't answer "Add or take away?". The title and the add-on hint are covered by MME2-08 / -10. | `units/LengthWordProblemsNumberLine.tsx:797-799` |
| MME2-01 | Minor | Fixed (shared) | The `ampm` token takes the last dot only when lowercase text, "?", ",", "!", ";", ":" or ")" follows. Otherwise the dot stays the sentence's period. Checked: "Before noon is a.m. After noon is p.m." → "Before noon is ay em. After noon is pee em." "a.m. or p.m.?" → "ay em or pee em?" "Use a pa.m. word" → unchanged. | `shared/tts/mathSpeech.ts:133-137` |
| MME2-02 | Minor | Fixed (shared) | Spoken "ay em" / "pee em"; the screen still shows a.m. / p.m. No other lab has "a.m." / "p.m." (round-2 English grep). | `shared/tts/mathSpeech.ts:209-211` |
| MME2-03 | Polish | Not changed | The report said no change is needed ("4: blank" is understandable; "$☐" is not spoken). | — |
| MME2-04 | Minor | Fixed | Unit 1 Look here: "Look here. A bed is a big thing. How did we measure the bed?" | `units/MeasuringEstimatingLength.tsx:37` |
| MME2-06 | Polish | Fixed | `verb: "tall"` on the doors: "About how tall is a door?" (Practice and Test). The Test explain is capitalized ("A door is about 7 feet."). | `logic.ts:36,41,48`; `units/MeasuringEstimatingLength.tsx:439`; `units/MeasuringEstimatingLengthTest.tsx:9,92` |
| MME2-07 | Minor | Fixed | No unit fact above a step that asks it. Step 1's hint and the pick's hint are "Look at the units, not just the numbers. Which unit is bigger?". The smallWins explain is "So 20 inches is longer than 1 foot." | `units/ComparingUnitsLengthDifferences.tsx:542-583` |
| MME2-08 | Minor | Fixed | The title is "How much did she get?" when the story asks it. Brute force: 0 mismatches. | `units/LengthWordProblemsNumberLine.tsx:688-689` |
| MME2-09 | Minor | Fixed | "tape" was dropped from both THINGS lists. "ties on 24 more inches". | `units/LengthWordProblemsNumberLine.tsx:396-397,514`; Test `:12-13` |
| MME2-10 | Minor | Fixed | For an add-on sentence, the hint is "Start at 35. Count on to 62: the tens, then the ones." and Show me is "35 + 27 = 62." | `units/LengthWordProblemsNumberLine.tsx:578,595-596` |
| MME2-11 | Minor | Fixed | Test: "How long is it now?" | `units/LengthWordProblemsNumberLineTest.tsx:27` |
| MME2-12 | Minor | Fixed | Compound sentences for the start-unknown stories (3 sentences). The "used / left" Test story also had 4 sentences and is now compound too. | `units/LengthWordProblemsNumberLineTest.tsx:86,99-100` |
| MME2-13 | Minor | Fixed | "Start at 15. Count on 30 minutes by 5s." / "Count on 30 minutes by 5s. Does the minute hand pass 12?" | `units/TellingTime5Min.tsx:447-449` |
| MME2-14 | Minor | Fixed | "Read the hour hand. Where is the minute hand? It is the start of the hour." | `units/TellingTime5Min.tsx:390-391` |
| MME2-15 | Polish | Fixed | "The clock says 7:15. Is it before noon or after noon?" | `diagrams/scenesTime.tsx:247-248` |
| MME2-16 | Minor | Fixed | "How many dollars and cents is 125¢?" | `units/MoneyWordProblems.tsx:658-659` |
| MME2-17 | Minor | Fixed (shared, MG5-only section) | Bars: "The Pears bar is too short. Count again." Picture rows: "The Red row is too short. Read its bar again." Seen in the browser: "The Green bar is too short. Count again." | `shared/components/KCheck.tsx:841-852` |
| MME2-18 | Minor | Fixed | "Tap on the light X's: 1 X for each card." / "Tap to match the light bars: Grapes 5, Pears 2." | `units/LinePlotsAndGraphs.tsx:171,213` |
| MME2-19 | Minor | Fixed | "Yes! The cats row has more."; explains "Apples: 7. That is the most." and "Fish: 3. Birds: 5." (Practice and Test) | `units/LinePlotsAndGraphs.tsx:281,549,727`; `LinePlotsAndGraphsTest.tsx:118` |
| MME2-20 | Minor | Fixed | Caption: `We measured 7 pencils. The cards say "in." That is short for inches.` Voice: "… The cards say I N. That is short for inches." The place step's caption now holds the data list it speaks: "Each pencil gets 1 X above its length: 5, 6, 6, 7." | `diagrams/scenesData.tsx:46-54` |
| MME2-21 | Polish | Fixed | "How many votes for apples?" / "Yes! 7 votes." | `units/LinePlotsAndGraphs.tsx:218,224` |
| MME2-22 | Polish | Fixed | Board aria labels (see MMC2-06); picture rows: "Put 3 pictures in the Red row". | `shared/components/KCheck.tsx` `TapBoard` |
| MME2-23 | Minor | Fixed | `vocabulary.md` rows updated and marked *(r2)*: *unit* moved back to Unit 2; the bed lines; "Inches or feet?"; "How much did she get?"; "Check it: 100¢ − N¢"; light X's / bars; draw the bar / picture graph; the color rule; "ay em" / "pee em". | `_planning/Grade-2/MeasurementMoneyAndDataLab/vocabulary.md` |

## Changed files

- **Lab:**
  - `logic.ts`
  - `diagrams/`: `scenesData.tsx`, `scenesLength.tsx`, `scenesTime.tsx`
  - `units/`: `MeasuringEstimatingLength.tsx` and its Test, `ComparingUnitsLengthDifferences.tsx` and its Test, `LengthWordProblemsNumberLine.tsx` and its Test, `TellingTime5Min.tsx` and its Test, `MoneyWordProblems.tsx` and its Test, `LinePlotsAndGraphs.tsx` and its Test
  - `ModuleTest.tsx` and the shell were not edited.
- **Shared (additive):**
  - `shared/engine/types.ts` (`CustomStep.render` `prev`) and `shared/engine/StepProblem.tsx` (passes `state.inputs`). These affect every lab with a custom step, but no other lab reads the new argument. Practice states start as `["", ""]`, which `TapBuildInput` ignores. Other labs' custom widgets are called exactly as before, plus one argument they don't read.
  - `shared/components/KCheck.tsx`: only the TAP TO PLACE section, which only MG5 Measurement uses. Other KCheck parts are untouched.
  - `shared/tts/mathSpeech.ts`: only the a.m./p.m. token. Other labs have no "a.m." / "p.m." text.
- **Docs:**
  - `src/pages/admin-glossary/glossaryData.ts`:
    - The "Tap to place" entry is updated: Previous question restores the board, 44 px boxes, new reasons, color words.
    - New entry "Time and cents words (read-aloud)".
  - `_planning/Grade-2/MeasurementMoneyAndDataLab/vocabulary.md`.
  - This file.
  - 9 screenshots `screenshots/r2-*`.

## New or rewritten student text

- **Unit 1:**
  - Watch: "Each stick is 1 meter long. The bed is almost 2 sticks long. That is about 2 meters." Picture label: "almost 2 sticks: about 2 meters".
  - Look here: "Look here. A bed is a big thing. How did we measure the bed?"
  - Practice and Test: "About how tall is a door?"
- **Unit 2, "Look at the units":**
  - "How many inches are in 3 feet?" / "How many centimeters are in 2 meters?"
  - Hints: "1 foot is 12 inches. Add 12 for each foot." / "1 meter is 100 centimeters. Count by 100s, once for each meter." For 1 foot or 1 meter, the round-1 hints are kept.
  - Show me "12 + 12 + 12 = 36. 3 feet is 36 inches."; explain "3 feet = 36 inches."; reason "3 is the feet. How many inches?"
  - Pick hint: "Look at the units, not just the numbers. Which unit is bigger?"; explain "36 inches and 9 inches. 3 feet is longer than 9 inches."
  - When the smaller unit wins: "How many inches longer is Sam's stick?"; hint "Start at 12. Count on to 20." (meters: "… by 10s."); reasons "20 is the whole stick. How much longer?" / "Do not add. How much longer?"
- **Unit 3:**
  - Practice: "Max ties on 24 more inches. How long is it now?"
  - Practice add-on hint: "Start at 35. Count on to 62: the tens, then the ones."; Show me "35 + 27 = 62."
  - Practice title: "How much did she get?"
  - Menu: "Length story 1" / "Length story 2".
  - Test: "Max gets 24 more. How long is it now?"
  - Test stories: "Zoe had some ribbon and used 23 inches. …", "Zoe had some ribbon and got 22 more inches. …", "Zoe had 30 inches of ribbon and got some more. …"
- **Unit 4:**
  - "It is 4:15. Half an hour later, it is 4:☐." / "It is 4:30. Half an hour later, it is ☐:00."
  - Hints: "Start at 15. Count on 30 minutes by 5s." / "Count on 30 minutes by 5s. Does the minute hand pass 12?"
  - Show me "15 + 30 = 45. It is 4:45." / "4:30, then 30 minutes later: 5:00. A new hour."
  - Reasons: "30 minutes is how long. Start at 15 and count on." / "15 is the start. Count on 30 minutes." / "30 more minutes passes 12. A new hour starts." / "Type the hour."
  - Minutes later on the hour: "Count on 15 minutes by 5s from 7:45. Where does the minute hand stop?"; "It is 8:00. 0 minutes past 8."
  - a.m./p.m. hint: "Read the hour hand. Where is the minute hand? It is the start of the hour."
  - Watch: "The clock says 7:15. Is it before noon or after noon?"
- **Unit 5:**
  - "Check it: 100¢ − 35¢ = ☐¢"
  - Hint "Take the change away from what she paid. Do you get what it costs?"
  - Show me "100 − 35 = 65. That is what it costs. The change is right."
  - Reasons "Take away. Do not add." / "35¢ is the change. Take it away from 100."
  - "How many dollars and cents is 125¢?"
- **Unit 6:**
  - "Count every X. 1 X for each card." (Check Q2 step 3) and "Count every X. 1 X for each pencil." (Practice)
  - "Tap on the light X's: 1 X for each card." / "Tap to match the light bars: Grapes 5, Pears 2."
  - "How many votes for apples?" / "Yes! 7 votes." / "Yes! The cats row has more."
  - "Apples: 7. That is the most." / "Fish: 3. Birds: 5."
  - "Read the end of a bar. Fill that many boxes in its row."
  - Watch: `We measured 7 pencils. The cards say "in." That is short for inches.` / "Each pencil gets 1 X above its length: 5, 6, 6, 7."
  - Test review: "4: 0, 5: 2, 6: 1" / "Green 4, Red 6, Yellow 9".
- **Shared tap board:**
  - "The Pears bar is too short. Count again." / "The Red row is too short. Read its bar again."
  - aria: "4: 2 X's. Tap to put one more." / "4: 2 X's. Tap to take one away." / "Make the Red bar 3 long" / "Take a box away from the Red bar" / "Put 3 pictures in the Red row" / "Take a picture away from the Red row".

## Verification

- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` is clean.
- **Lint:** eslint on the lab folder, the shell, `KCheck.tsx`, `types.ts`, `StepProblem.tsx`, `UnitTest.tsx` and `mathSpeech.ts`: 0 errors. The warnings are the existing react-refresh ones, plus one existing unused-disable warning in the shell (`:209`, not touched).
- **Build:** `npx vite build` passes. The only warning is the existing chunk-size one.
- **English:** `node scripts/english-check.cjs --grade 2` (shell, lab, KCheck): 0 task sentences over the limit; median longest sentence 5–6 words. The flags left are the taught homophones (*cents*, *whole*), "in all" (build decision), and existing "N is how many coins" reasons. "How many inches are in 1 foot?" is flagged as a possible "1 are", which is correct English.
- **Brute force** (throwaway esbuild bundle in the scratchpad): 1,500 draws of every Practice type (25 types, including the optional count-by-2s), 1,500 sittings of each Unit Test, and 500 Module Tests. All checks pass:
  - **Answers:** number answers are whole and not negative; no reason fires on the right answer; choices are unique and include the answer.
  - **Tap boards:** right boards are graded right; empty and one-off boards are graded wrong; `prev` reaches the widget as `start`.
  - **Typed step:** every draw has a typed or tap step.
  - **Text:** no "undefined" or "NaN".
  - **Colors:**
    - 180,413 color-word texts were checked in frames, captions, prompts and board labels; every one is in its own color.
    - Every bar whose row name is a color word has that color.
    - 2,187 tap boards had color words, all colored right.
  - **Minutes later (minutes answer):** 0 → 34%, 5 → 32%, 10 → 23%, 15 → 11%. On the hour is included.
  - **Time facts:** step 2 never equals step 1. Answers are spread; the most common is 10%.
  - **Look at the units:** step 1's answers are spread; the most common is 18%. The "how much longer" step's most common answer is 11%.
  - **Check it:** answers 60–95; the most common is 14%.
  - **Trap numbers:** 0 line-plot draws where the count is the length; 0 "how much longer" draws where one is twice the other (Practice and Test).
  - **Unit 3:** title always matches the story; no "a tape" story.
  - **Repeats in a sitting** (same words and same answer): Units 1–5 and the Module Test 0%. Unit 6 0.2%: Q4 picture graph and Q6 bar graph both ask "How many votes for Green?" with the same count. They are two different graphs, so I left it.
- **Browser** (temporary harness at the repo root; Vite on 127.0.0.1:9840; headless Edge over CDP on 9841 with its own profile; touch on at 820×1180; taps sent as touch events). The harness, server, browser and profile are closed and deleted.
  - **Unit 6 Now you try:** every "Red" label is rgb(220,38,38), every "Blue" label rgb(37,99,235), every "Green" label rgb(22,163,74). Bars match, in the bar graph and the picture graph. Screenshots: `r2-u6-nowtry-colors-820`, `r2-u6-nowtry-picture-820`, `r2-u6-nowtry-colors-1280`.
  - **Practice "Make a line plot":**
    - 1 tap board.
    - The picture is the cards row with no number line.
    - Cells are 44×44 px.
    - aria "4: 2 X's. Tap to put one more." after 2 taps.
    - A wrong Check says "Look at 4 again. Count the cards that say 4."
    - Screenshots: `r2-u6-practice-lineplot-start-820`, `r2-u6-practice-lineplot-wrong-820`.
  - **Practice "Draw a graph"** (colors set):
    - Labels and filled boxes are Green green, Red red, Blue blue, matching the picture graph.
    - Cells are 44×44.
    - A wrong Check says "The Green bar is too short. Count again."
    - Screenshot: `r2-u6-practice-drawgraph-colors-820`.
  - **Test tap board:**
    - Built 3 X's, then Done, which went to Q2.
    - Previous question showed the same 3 X's, and Done was enabled.
    - Done again went to Q2.
    - Screenshot: `r2-u6-test-board-after-previous-820`.
  - **Bed steps at 1280:** the bed, tape and sticks are to scale, and the 2nd stick runs past the foot. Screenshot: `r2-u1-watch-bed-to-scale-1280`.
  - **Console:** no errors and no React warnings (the border warning is gone).
  - **Not walked:** the full help ladder (wrong, wrong, Show me, finish, Try one like it) with spoken text logged. The steps changed here use the engine's existing ladder unchanged.
- **Speech:** checked with esbuild + `speakableText`; outputs are quoted under MME2-01. Not heard on an iPad.

## Noticed, not fixed

- **Unit 3 Test "How much longer?" (words) is 4 sentences**, in every sitting: "The rope is 40 centimeters. The string is 30 centimeters. How much longer is the rope? Which number sentence finds it?" (`units/LengthWordProblemsNumberLineTest.tsx`, `compareQuestion`). Neither report lists it. A compound first sentence would fix it.
- **Plain Practice "Look at the units" can draw "1 centimeter vs 3 meters"** (smallN 1). It is grammatical but an odd stick. This was already the case before this round.
- **The line-plot board is tall when empty:** 6 rows × 44 px, the last two always empty for small data. It could size to `max(4, most + 1)`. Left as is so the board never runs out of room.
- **Unit 6 Test:** the picture-graph and bar-graph read questions can ask the same words with the same count (0.2%). They are different graphs.
- **Rule proposals from both reports:** for wrap-up, with picture pages, as the merged list says.
