# MG5 Measurement, Money & Data — round 3 fixes (2026-12-04, last round)

Fixer pass on `round-3-merged.md` (sources `round-3-curriculum.md` MMC3-nn, `round-3-english.md` MME3-nn).
`decisions-2026-12-04.md` and the decisions at the top of each `round-*-merged.md` still bind.
Paths are relative to `src/pages/math-levels/` unless they start with `src/`. Lab = `MG5/MeasurementMoneyAndDataLab/`. Nothing committed.

## Summary

- **Fixed: all 11 Minors and 7 of the 8 Polish items**, plus the "ring covers Green" note. **Not fixed: 1 Polish (MMC3-11)**: it lives in the shared `Segmented` control (every lab's type menu), outside the shared files this pass was allowed to touch. **Partly: MME3-03**: the hint is fixed. The "Check it" answer is still the price in the story, because any check of change gives either the price or 100 (see the item).
- **Mr. Lee's decision MMC3-03 ("1 foot / 1 meter only")** is in: "Look at the units" step 1 only asks "How many inches are in 1 foot?" / "How many centimeters are in 1 meter?". The question varies in other ways instead: inches or centimeters, which name, which side wins, and "longer" or "shorter". There is no multi-foot conversion anywhere in the lab (Practice, Test, Module Test).
- **Shared changes (narrow):**
  - `shared/tts/mathSpeech.ts`, 1 line (`isLetterA`): a text node that ends in "A " is the article. **This affects all labs.** The list is below.
  - `shared/components/KCheck.tsx`, tap-to-place section only (only MG5 Measurement uses it):
    - the Check's tap-step reason colors the row name;
    - the board no longer widens the page on a phone;
    - the bar labels sit clear of the ring.
- **Extra, same intent as MMC3-08:** the brute force found 2 more "given number = answer" cases in Unit 3, and both are now redrawn:
  - the number line "Start at the dot. Jump back 30." with the dot at 60 (5.9% of Unit 3 Test sittings);
  - the start-unknown stories "had 24, now 48" (Practice 1%, Test 1.2%).

## Item table

| ID | Sev | Status | What changed | Where |
|---|---|---|---|---|
| MMC3-01 | Minor (shared) | Fixed | `isLetterA`: `if (next === "" && rest !== "") return false;`. A text node ending in "A " (JSX `A {name}` / `A <b>…</b>`) is the article. "A" alone, "Shape A.", "A or B?", "Picture A has", "point A" still say "ay". | `shared/tts/mathSpeech.ts:186-198` |
| MMC3-02 | Minor | Fixed | "Time facts" step 2 has its own picture: the step's start clock (e.g. 8:20). Show me counts on by 5s to the answer (8:50). For "1 hour later" it starts at 7:00 and counts 12 fives to 8:00. Step 1 keeps the 12:00 facts clock. | `units/TellingTime5Min.tsx:419-431, :453, :476` |
| MMC3-03 | Minor (decided) | Fixed | Step 1 is always 1 foot (12) or 1 meter (100). The trap kind uses 1–4 feet or meters against a smaller-unit stick under 1 foot (1 meter), so 1 foot alone already decides it. The smaller unit wins only against exactly 1 foot or 1 meter. Step 2 asks "Whose stick is longer?" or "Whose stick is shorter?" (about half each); step 3 follows the same word. The Unit 2 Test's smallWins is 1 foot or 1 meter only (it was up to 2 feet). | `units/ComparingUnitsLengthDifferences.tsx:510-626`; `units/ComparingUnitsLengthDifferencesTest.tsx:117-126` |
| MMC3-04 | Minor | Fixed | New `aOrAn` in `logic.ts`. "A blue strip and an orange strip" in the Check caption, the Practice story and the Test picture label. | `logic.ts:71-72`; `diagrams/scenesLength.tsx:316`; `units/ComparingUnitsLengthDifferences.tsx:484`; `units/ComparingUnitsLengthDifferencesTest.tsx:89` |
| MMC3-05 | Minor (shared, MG5-only section) | Fixed | The tap board has `width: 0; min-width: 100%`, so it no longer sets its column's width. At 375 the page is 375 px wide (it was 659). The board shrinks to at most 60% (26 px cells), then scrolls sideways inside its own box. At 820 it is full size with 44 px cells. | `shared/components/KCheck.tsx:875-890` (`TAP_BOARD_FIT`, `BoardFit`) |
| MMC3-06 + MME3-01 | Minor | Fixed | The Unit 3 Test pick question is 3 sentences: "The rope is 40 centimeters, and the string is 30 centimeters. How much longer is the rope? Which number sentence finds it?". The typed version keeps its story. | `units/LengthWordProblemsNumberLineTest.tsx:64-65` |
| MME3-02 | Minor | Fixed | "Start at 20 minutes. Count on 30 more minutes by 5s." / reason "30 minutes is how long. Start at 20 minutes and count on." | `units/TellingTime5Min.tsx:451-454, :467` |
| MME3-03 | Minor | Partly | The hint points at the take-away: "Start at 100. Take away 35. Jump back the tens, then the ones." When the change is 10, 20, … it says "Jump back by 10s."; when it is 5, "Start at 100. Count back 5.". **Not changed:** the answer is still the price in the story. A check of change by take-away gives the price, and a check by adding gives 100 (round 2 removed that because it was always 100). The step is a check after step 1, which is where the change is found. | `units/MoneyWordProblems.tsx:522-523` |
| MME3-04 | Minor | Fixed | The caption shows "Read the end of each bar." before the colored names, the same as the voice and the Look here line. | `diagrams/scenesData.tsx:144-148` |
| MME3-05 | Minor (shared, MG5-only section) | Fixed (Check) / accepted (Practice) | Check (`BuildCheck`): the reason line prints the row name in the row's color ("The **Green** bar is too short. Count again."), through a new internal `tapBoardWhyNode`. Practice: the engine's feedback is plain text (`onWrong(reason: string)`), so the name stays red there, as the lead call allowed. | `shared/components/KCheck.tsx:853-873, :1148` |
| Ring over "Green" (820) | Polish (shared, MG5-only section) | Fixed | The bar label box ends 10 px before the ring, so the 6 px ring no longer covers the end of "Green" or "Yellow". Screenshot checked. | `shared/components/KCheck.tsx` (bar label `width: BAR_LW - 14`) |
| MMC3-07 | Polish | Fixed | When the time lands on :00: "Does the minute hand get to 12?" / "The minute hand gets to 12. A new hour starts." (Practice "Minutes later" when it lands on :00, "Time facts" at :30, Check Q2 7:50 → 8:00). It still says "pass 12" when it really passes (9:55 + 10). | `units/TellingTime5Min.tsx:156-157, :451-453, :459, :521-526` |
| MMC3-08 | Polish | Fixed (+ 2 extra cases) | Unit 2: smallWins draws 13–23 inches (step 3 is never 12). Unit 3: `cutDraw` redraws a = 2b (cut, compare, "18 + ☐ = 36"). Line plot "how many more": redraws when the answer is one of the two lengths (Practice and Test). **Extra:** start-unknown parts never equal (Practice and Test); the number line never lands on the jump's own number. | `units/ComparingUnitsLengthDifferences.tsx:531-533`; `logic.ts:126-136`; `units/LinePlotsAndGraphs.tsx:471-486`; `units/LinePlotsAndGraphsTest.tsx:91-103`; `units/LengthWordProblemsNumberLine.tsx:645-648, :687-690`; `units/LengthWordProblemsNumberLineTest.tsx:81-97`; `diagrams/scenesLine.tsx:395-402` |
| MMC3-09 | Polish | Fixed | The plain kind (the bigger unit and the bigger number) is feet only: "4 feet vs 3 inches", never "3 meters vs 1 centimeter" (Practice and Test). | `units/ComparingUnitsLengthDifferences.tsx:510, :538-541`; `units/ComparingUnitsLengthDifferencesTest.tsx:117-118` |
| MMC3-10 | Polish | Fixed | Line-plot board rows = max(4, tallest + 1) (Practice and Test), so a 3-high plot is a 4-row board. | `units/LinePlotsAndGraphs.tsx:390`; `units/LinePlotsAndGraphsTest.tsx:38` |
| MMC3-11 | Polish | **Not fixed** | The selected-type pill is a shared `Segmented` indicator (`shared/engine/controls.tsx:124-140`). It sets only `left` / `width`, so when the menu wraps it covers 2–4 rows (seen at 375 and 820 in this lab's 9-type menu). It is outside this pass's allowed shared files. Suggested fix for whoever owns shared controls: also set `top` / `height` from the selected button's `offsetTop` / `offsetHeight`, or color the `.on` button itself. | — |
| MME3-06 | Polish | Fixed | The explain names each stick in story order: "Mia: 180 centimeters. Sam: 100 centimeters. 180 centimeters is longer than 1 meter.". Draws with 2–4 feet say "1 foot is 12 inches. 3 feet is longer than 9 inches.". Wrap-up with no "So": "180 centimeters is longer than 1 meter. It is 80 centimeters longer. Check the units first." | `units/ComparingUnitsLengthDifferences.tsx:562-571, :620-623` |
| MME3-07 | Polish | Fixed | After an add-on sentence, the explain and wrap-up keep it: "26 + 46 = 72. The ribbon is 46 centimeters longer." (Unit 3 and Unit 2 Practice "How much longer?", words first.) | `units/LengthWordProblemsNumberLine.tsx:597-617`; `units/ComparingUnitsLengthDifferences.tsx:455-476` |
| MME3-08 | Polish | Gone | The "Count by 100s, once for each meter." hint went away with MMC3-03 (no multi-meter step). | — |
| MME3-09 | Polish | Fixed | The Test review says "4: 0 X's, 5: 2 X's, 6: 1 X" for the correct answer and for "Your answer". Bars are unchanged ("Green 4"). | `units/LinePlotsAndGraphsTest.tsx:23-27, :50` |

## Changed files

Shared (re-check in other labs):
- `shared/tts/mathSpeech.ts`, **all labs**. Spoken text changes only for a text node that ends in "A " with nothing else in the node. Before this change it said "ay"; now it says the article. From `grep -rnE "(^|>|\s)A (\{|<[A-Za-z])"`, the files are:
  - MG3 `MeasurementTimeAndDataLab/diagrams/MovingPictures.tsx:104` ("A {bar}, a … and a …").
  - MG4 `ShapesAndFractionsIntroLab/`:
    - `diagrams/MovingPictures.tsx:273, 277, 285, 529, 615` ("A rectangular prism.", "A cone comes down.", "A square and a triangle.", "A half circle.");
    - `units/ComposingShapes.tsx:381`;
    - `units/DefiningAttributes.tsx:378`.
  - MG5 Even/Odd:
    - `units/ArraysAsEqualAddendEquations.tsx:125, 174, 191, 459` ("A row goes across.");
    - `units/RectangularArraysFindingTotal.tsx:105, 189, 294-296, 444, 560-561`.
  - MG5 Shapes `units/ClassifyingShapesByAttributes.tsx:266`, `diagrams/scenes2.tsx:35, 42` ("A row goes across.").
  - MG7 `AttributesOfQuadrilaterals.tsx:332`.
  - MG8:
    - `FactorPairs.tsx:310`, `Multiples.tsx:218`, `NumberShapePatterns.tsx:391`, `PrimeComposite.tsx:307`;
    - `LinesOfSymmetry.tsx:121, 127, 237`;
    - `PointsLinesRaysAngles.tsx:123, 193, 397` ("A <b>point</b> is …").
  - MG10:
    - `CommonDenominators.tsx:147`, `WordProblems.tsx:54, 188`;
    - `Patterns.tsx:181`, `PrimeFactors.tsx:163, 166`.
  - MK3 `MovingPictures.tsx:48` ("A {thing} and some blocks.").
  - MK4 `MovingPictures.tsx:343` ("A circle!").
  - MM1 `RatioLanguage.tsx:400`, `UnitRate.tsx:306`.
  - This lab: `scenesLength.tsx:164, 264, 316`, `scenesLine.tsx:158`, `LengthWordProblemsNumberLine.tsx:518, 547`, `MeasuringEstimatingLength.tsx:393`.
  - Every one of these is the article. No text node in any lab ends in a lowercase word + " A " ("Shape A {x}" pattern: 0 hits), so no letter label lost its "ay". Checked with `speakableText`: "A" → "ay", "Shape A." → "Shape ay.", "A or B?" → "ay or B?", "Picture A has 3 rows." → "Picture ay has 3 rows.", "point A" → "point ay", "Is it A, or B?" → "Is it ay, or B?", "Tap A." → "Tap ay.", "A " → "A" (article), "A pencil on an inch ruler." unchanged.
- `shared/components/KCheck.tsx`, tap-to-place section only (`TapBoard`, `BuildCheck`, new internal `tapBoardWhyNode`, `TAP_BOARD_FIT`, `BoardFit`). Only MG5 Measurement uses it (grep `TapBoard|BuildCheck|TapBuildInput`).

Lab:
- `logic.ts`
- `diagrams/scenesData.tsx`, `diagrams/scenesLength.tsx`, `diagrams/scenesLine.tsx`
- `units/ComparingUnitsLengthDifferences.tsx`, `units/ComparingUnitsLengthDifferencesTest.tsx`
- `units/LengthWordProblemsNumberLine.tsx`, `units/LengthWordProblemsNumberLineTest.tsx`
- `units/TellingTime5Min.tsx`
- `units/MoneyWordProblems.tsx`
- `units/LinePlotsAndGraphs.tsx`, `units/LinePlotsAndGraphsTest.tsx`

## New or rewritten student text

- Unit 2 "Look at the units":
  - step 1: "How many inches are in 1 foot?" / "How many centimeters are in 1 meter?"; hints unchanged ("Think of a 1-foot ruler. Count its inches." / "Think of a meter stick. Count its centimeters by 10s."); Show me "1 foot is 12 inches."; reasons "1 is the foot. How many inches?", "9 is Ana's stick. How many inches are in 1 foot?";
  - step 2: "Whose stick is longer?" / "Whose stick is shorter?"; explain "Mia: 180 centimeters. Sam: 100 centimeters. 180 centimeters is longer than 1 meter." or "1 foot is 12 inches. 9 inches is shorter than 3 feet.";
  - step 3: "How many inches longer is Mia's stick?" / "How many inches shorter is Sam's stick?"; reasons "20 is the whole stick. How much shorter?", "Do not add. How much shorter?";
  - wrap-up: "1 foot is shorter than 20 inches. It is 8 inches shorter. Check the units first." / "3 feet is longer than 9 inches. Check the units first."
- Unit 2 Practice story: "A blue strip and an orange strip start at 0."; Check caption "A blue strip and an orange strip. Both start at 0."; Test label "A blue strip and an orange strip on a ruler".
- Unit 2 and Unit 3 Practice "How much longer?" (add-on sentence): explain "26 + 46 = 72."; wrap-up "26 + 46 = 72. The ribbon is 46 centimeters longer."
- Unit 3 Test Q5: "The rope is 40 centimeters, and the string is 30 centimeters. How much longer is the rope? Which number sentence finds it?"
- Unit 4:
  - "Start at 20 minutes. Count on 30 more minutes by 5s.";
  - "30 minutes is how long. Start at 20 minutes and count on.";
  - "Count on 30 minutes by 5s. Does the minute hand get to 12?";
  - "30 more minutes gets to 12. A new hour starts.";
  - "Move 5 minutes at a time. Does the minute hand get to 12?";
  - "The minute hand gets to 12. A new hour starts.";
  - the step-2 picture captions are the existing `laterFrames` lines ("It is 8:20. What time is it 30 minutes later?", "5 more minutes: 8:25.").
- Unit 5 "Check it" hint:
  - "Start at 100. Take away 35. Jump back the tens, then the ones.";
  - "Start at 100. Take away 30. Jump back by 10s.";
  - "Start at 100. Count back 5."
- Unit 6:
  - Watch caption "Read the end of each bar. Cats 6. Dogs 3. Birds 5.";
  - Test review "4: 0 X's, 5: 2 X's, 6: 1 X".

## Verification

- `npx tsc --noEmit -p tsconfig.app.json`: **pass** (no output).
- `npx eslint` on the 14 changed files: **0 errors**. 35 warnings, all the existing `react-refresh/only-export-components` kind. None is new: `tapBoardWhyNode` is not exported.
- `npx vite build`: **pass** (built in 34 s). Warnings are the usual chunk-size / mixed-import notices only.
- Test/unit import check: unchanged. Tests import only `logic.ts` and `diagrams/`, never a unit file.
- `node scripts/english-check.cjs --grade 2` (shell + lab + KCheck): **0 task sentences over the limit**. 46 flags, the same kinds as round 3's 44: taught words *cents* / *whole* / *in all*, the existing "N is how many coins" reasons, and "How many inches are in 1 foot?" ("1 are", correct English). The 2 new flags are "Whose stick is shorter?" (relative-clause false positive) and the new step-1 reason "9 is Ana's stick. How many inches are in 1 foot?" ("1 are", correct).
- **Brute force** (esbuild bundle in the scratchpad; 10,000 draws per Practice kind, 3,000 sittings of the Unit 2, 3 and 6 Tests, 1,000 Module Tests):
  - Unit 2 "Look at the units":
    - step 1 is only "How many inches are in 1 foot?" (50.4%) or "How many centimeters are in 1 meter?" (49.6%), with answers 12 / 100;
    - step 2: "longer" 50%, "shorter" 50%, and the right name matched the real lengths in 10,000 of 10,000;
    - a 3rd step in 42%, never equal to step 1, never ≤ 0, and the most common answer 10 (10%);
    - no "N feet is …" / "N meters is …" conversion text, and no wrap-up with "So".
  - a/an: 0 "a [vowel]" in 10,000 Unit 2 "How much longer?" stories (1,669 had "an orange strip"), and 0 in Unit 2 Test prompts and labels.
  - Unit 2 Test: no metric "plain" draw; no smallWins against 2+ feet or meters.
  - Unit 3 Test: the longest prompt is 3 sentences. "Given number = answer": 0 (cut, compare, start-unknown, number line).
  - Unit 4: no bare "Start at N." hint; "pass 12" never on a :00 landing, and "get to 12" only on :00.
  - Unit 5 "Check it" hints never mention the price ("costs").
  - Unit 6 "how many more" equals one of its lengths: 0 (Practice and Test).
- **Headless Edge** (temporary harness `harness-r3f.*` at the pel-sr-ims root, Vite on 127.0.0.1:9860, Edge CDP on 9861 with its own profile, touch on; all closed and deleted):
  - **Draw a graph at 375:** page width 375 (was 659). The board is 233 px wide with 26 px cells and scrolls inside its box. "The Ducks bar is too short. Count again." shows under it.
  - **Draw a graph at 820:** board 560 px, cells 44×44. A wrong Check rings the Green row, and the label "Green" is fully visible next to the ring.
  - **Unit 4 Time facts step 2 (half):** "It is 8:20. Half an hour later, it is 8:☐."
    - After a miss, the picture is the 8:20 clock (digital 8:20), not 12:00.
    - The hint is "Start at 20 minutes. Count on 30 more minutes by 5s.".
    - After the 2nd miss, Show me plays "It is 8:20. What time is it 30 minutes later?" → 8:25 → 8:30 … (7 steps), and "Here's how: 20 + 30 = 50. It is 8:50.".
  - **Unit 4 Time facts step 2 (1 hour):** "It is 5:00. 1 hour later, it is ☐:00." The picture is the 5:00 clock. Show me counts 12 fives from 5:00 (13 steps).
  - Console: no errors.
  - Screenshots, looked at, in the scratchpad only (the review folder's screenshots were deleted at wrap-up): `…/scratchpad/r3f/shots/drawgraph-375.png`, `drawgraph-wrong-375.png`, `drawgraph-820.png`, `drawgraph-wrong-820.png`, `u4-facts-half-step2-miss1-820.png`, `u4-facts-half-step2-showme-end-820.png`, `u4-facts-hour-*`.
- Speech: checked with `speakableText` (see "Changed files"). Not heard on an iPad.

## Noticed, not fixed

- **MMC3-11 (shared `Segmented`):** see the table. Very visible in this lab's 9-type Practice menu at 375 and 820: the white pill covers 2–4 rows.
- **"1 hour later" Show me is 13 steps** (12 fives). At "Slow" it takes about 20 s. A shorter version would move the hour hand straight to the next number. It is still correct.
- **Unit 3 Practice jump steps:** the "Jump back 2 tens. You land on ☐." step can equal the given shorter length when a = b + its tens (47 − 20 = 27 with b = 27). This happens in about 1.5% of "Length story 2" and "How much longer?" draws. It is a middle step, and the final answer differs.
- **The tap board's ring is clipped at the top** by the board's own box (6 px), on the first row only. It still reads as a ring.
- **Practice tap-board reasons** still print color names in the red feedback ink (MME3-05 option b, accepted). The engine would need node feedback to change it.
