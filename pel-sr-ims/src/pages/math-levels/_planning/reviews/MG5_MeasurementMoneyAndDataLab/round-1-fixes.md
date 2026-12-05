# MG5 Measurement, Money & Data — round 1 fixes (2026-12-04)

Fixer pass on `round-1-merged.md` (sources `round-1-curriculum.md` MMC1-nn, `round-1-english.md` MME1-nn; `decisions-2026-12-04.md` still binding).
Paths are relative to `src/pages/math-levels/` unless they start with `src/`. Lab = `MG5/MeasurementMoneyAndDataLab/`. Nothing committed.

## Summary

- **All 21 Majors and all Minors fixed.** One Polish (MMC1-23) was skipped on purpose, with the reason given. Rule proposals were not touched; they go to wrap-up.
- **Mr. Lee's two decisions are built:**
  - **Tap to place** is a new shared step in `shared/components/KCheck.tsx`. It works in Check (BuildCheck), Practice and Test (TapBuildInput in a custom step). Unit 6 now has:
    - Check Q2: make a line plot.
    - Check Q3: draw two bars from a picture graph.
    - Practice "Make a line plot" (tap step, then 2 typed steps) and a new required bucket, "Draw a graph" (picture graph to bars, or bars to picture rows, then a typed "how many more").
    - Test: Q1 makes a line plot, and a new "draw the bars" question replaces the 2nd "in all".
    - Module Test: its line-plot question is now the tap version.
  - **The bed is in the Unit 1 Watch:** "A bed is too big for a ruler. Use a measuring tape. A bed is about 6 feet long." Then 2 meter sticks: "That is about 2 meters." Check Q4 keeps the door (about 7 feet).
- **Shared changes**, all additive:
  - `KCheck.tsx`: tap to place.
  - `mathSpeech.ts`: "a.m."/"p.m." are read "A M"/"P M", "1¢" is read "1 cent", and "☐:00" is read "blank o'clock".
  - **Extra, not on the allowed list — please look:** `shared/engine/types.ts`, `StepProblem.tsx` and `UnitTest.tsx`.
    - CustomStep gets optional `grade` / `inputText`, so a Test can grade a board the student built.
    - Before this, a custom step was always graded right once it was done.
    - Steps without `grade` behave exactly as before. Other labs' custom steps pass a click event or nothing, and those still submit "done".
  - `StepFramePlayer.tsx` and `CfuPointers.tsx` were not touched by this pass.
- **Checks run:**
  - tsc: clean.
  - eslint: 0 errors.
  - vite build: passes.
  - english-check (grade 2): 0 sentences over the length limit.
  - Brute force: 1,500 draws of every Practice kind and bucket and every Unit Test, plus 300 Module Tests. The issues it found are fixed; what is left is listed under Verification.
  - Screenshots: 18, named `screenshots/r1-*`.

## Item table

| ID | Sev | Status | Where (file:line) | What changed |
|---|---|---|---|---|
| MMC1-01 | Major | Done | `logic.ts:147-168` (PURSES_MORE_WINS / FEWER_WINS, pursesDraw(dir)); `units/MoneyWordProblems.tsx:555`; `units/MoneyWordProblemsTest.tsx:62-75,105-106` | Practice: more coins wins about half the time. The winner's name varies (brute force: all 6 names about 16% each). Test: one more-wins and one fewer-wins question, with the 1st or the 2nd name winning (about 50/50). The wrap-up line fits each case. |
| MMC1-02 | Major | Done | `units/ComparingUnitsLengthDifferences.tsx:494` (trapDraw); `units/ComparingUnitsLengthDifferencesTest.tsx:100`; `diagrams/scenesLength.tsx:373` | About a third each: trap (bigger unit wins), plain, and smaller unit wins ("20 inches vs 1 foot"). The Watch adds the step "So 20 inches is longer than 1 foot." Winners vary across 6 names. |
| MMC1-03 | Major | Done | `units/LengthWordProblemsNumberLine.tsx:471-550` (opStep, the "Length story" titles at :521/:542), `:584`, `:621-700`; `units/ComparingUnitsLengthDifferences.tsx:430`; `units/LengthWordProblemsNumberLineTest.tsx:56,70` | Join and cut stories now start with "Add or take away?" and use varied verbs. Both titles are now the neutral "Length story". "Which number sentence?" is right as `a − b = ☐` or `b + ☐ = a` (about 50/50). "What was there first?" is Add 50% and Take away 50%. |
| MMC1-04 | Major | Done | `diagrams/scenesTime.tsx:321-359` (`turn` step); `units/TellingTime5Min.tsx:206-233,481-495` | The hour step stops at 10:00. The minutes step has its own picture, 10:00 → 10:05. The step-1 show text was rewritten. In Practice, step 1 goes from ask to turn and step 2 from turn to last. Draws never land on :00. Screenshot: `r1-u4-check-q4-step2-own-picture-1280`. |
| MMC1-05 | Major | Done | `diagrams/CoinTray.tsx:54-58` (`counts: "bills"`); `units/MoneyWordProblems.tsx:342-352` | The dollars step labels only the bills. Coin totals appear only on the cents step's own Show me, or once it is right. |
| MMC1-06 | Major | Done | `logic.ts:59` (guessDraw); `diagrams/scenesLength.tsx:140`; `units/MeasuringEstimatingLength.tsx:24,83,384`; Test `:61` | Clips are about 1 unit, so the guess is 1 off the real length ("The guess was close!"). Check Q3: guess 6, then measure 7. |
| MMC1-07 | Major (decided) | Done | `shared/components/KCheck.tsx:792-1215` (TAP TO PLACE); `units/LinePlotsAndGraphs.tsx:70-200` (Check Q2/Q3), `:388-445` (Practice line plot), `:619-690` (Draw a graph); `units/LinePlotsAndGraphsTest.tsx:29-80,162` | See Summary. Brute force: every board grades its answer right, a wrong board as wrong, and an empty Test board as wrong. |
| MMC1-08 | Major | Done | `units/LengthWordProblemsNumberLine.tsx:33,45-46,80` | New Watch tab "Find the number": count the big marks by 10s; a small mark is 5 more. Check Q4 Look here points there. |
| MMC1-09 | Major | Done | `units/TellingTime5Min.tsx:371-405`; `diagrams/scenesTime.tsx:265`; `units/MoneyWordProblems.tsx:654-670`; `units/LinePlotsAndGraphs.tsx:532-570` | a.m./p.m.: type the time on the clock first, then pick. Cents to dollars: type "125¢ = $☐ and ☐¢" first, then pick. Picture graph "most" is followed by "How many votes for it?". Brute force: every Practice draw has a typed step. |
| MMC1-10 | Major | Done | `logic.ts:176-182`; `diagrams/scenesMoney.tsx:185-210`; `units/MoneyWordProblems.tsx:607-650`; Test `:81-92` | About 1 in 3 draws has a zero ($1.05, $2.50). The wrong choices include one that drops the zero ($1.5 / $2.05). Typing 15 for $1.05 gets: "There are no dimes. Keep the 0 in the tens place." The Watch says "No dimes. That is 0 tens." |
| MMC1-11 / MME1-11 | Major (decided) | Done | `diagrams/scenesLength.tsx` guessFrames big/meter steps; `units/MeasuringEstimatingLength.tsx:36` | Bed + measuring tape + 2 meter sticks. Screenshot: `r1-u1-watch-bed-steps-1280`. |
| MMC1-12 | Minor | Done | `units/ComparingUnitsLengthDifferences.tsx:22` | The Watch trap uses Mia/Sam; Check Q4 keeps Ana/Leo. |
| MMC1-13 | Minor | Done | `units/TellingTime5Min.tsx` Q1 why, Q1 step 2, Q2 step 2, Practice diagnose | The reasons still explain the mistake but no longer say the answer ("Which number did the hour hand pass?"). |
| MMC1-14 | Minor | Done | `units/ComparingUnitsLengthDifferencesTest.tsx:33` | Four question forms (smaller/bigger unit; more centimeters / fewer inches). Right answers are spread (brute force). |
| MMC1-15 | Minor | Done | `units/TellingTime5Min.tsx:306-358` | A 3rd step, "Write the time": "It is ☐ : ☐", with the hour and minute colors. If the student swaps the hands, they get a reason. Step 2 now stops at "☐:mm", so step 3's answer is not on screen. |
| MMC1-16 | Minor | Done | `diagrams/scenesLine.tsx:340`; `units/LengthWordProblemsNumberLine.tsx:724`; Test numberLineQuestion | The dot can sit on a five. The jump back can include a 5. |
| MMC1-17 | Minor | Done | `diagrams/scenesLine.tsx:406` (missingPartFrames); Unit 3 Practice and Test | Unknown-change stories added: "She got some more. Now she has … How much did she get?" |
| MMC1-18 | Minor | Done | `logic.ts:76`; `units/MeasuringEstimatingLength.tsx:405` | About 1 in 3 "Which unit" draws ask "A ruler or a measuring tape?". The Watch bed step shows the tape. |
| MMC1-19 | Minor | Done | `units/TellingTime5Min.tsx` LOOK.six; `units/MoneyWordProblems.tsx` LOOK.howMany; `units/LinePlotsAndGraphs.tsx:29` + LOOK.plotMore | Unit 4 Q2 points at "The 6 is 30, count on". Unit 5 Q1 step 2 points at "Count the coins: 1, 2, 3". Unit 6 Watch line plot gets a "how many more" step, and Q1 step 3 points there. |
| MMC1-20 | Minor | Done | `units/TellingTime5MinTest.tsx:13` (40–45 / 50–55); `units/MoneyWordProblemsTest.tsx:45,105`; `units/ComparingUnitsLengthDifferencesTest.tsx:12` | Repeated questions now come from separate pools. Brute force, 1,500 sittings: Units 3 and 4 have 0 repeats. The other counts are mostly the same prompt with a different picture; see Verification. |
| MMC1-21 | Minor | Done | U1 `:292`; U4 `:413`; U5 `:374,517`; U6 `:532,576,710` | 2nd steps added. Read the ruler: "Slide it to start at N". Time facts: "1 hour later it is ☐:00" / "half an hour later". Count coins: "How many more cents make 100¢?". Change: "Check it: 70¢ + 30¢ = ☐¢". Picture graph: "in all", or a count after "most". Bar graph: "how many more than the shortest". In all: "Which of the two has more?". |
| MMC1-22 | Minor | Done | `diagrams/scenesData.tsx:101`; KCheck bars | Bar scales are evenly spaced. Only picture rows keep the gap after 5. |
| MMC1-23 | Polish | Skipped | — | Both ways are right ("count on from the shorter" and "jump back from the longer"). Unit 3 now also accepts and shows `b + ☐ = a`, so the two are linked. Making it one way would change Watch frames that Mr. Lee approved. |
| MMC1-24 | Polish | Done | `diagrams/scenesLine.tsx:67` | No landing label on a ten. The start square was moved up. |
| MMC1-25 | Polish | Done | `units/ComparingUnitsLengthDifferences.tsx:22` | The Watch now shows 9 − 6 = 3, so Q1's answer 4 is not on screen. |
| MMC1-26 | Polish | Done | `units/MoneyWordProblems.tsx` Watch | Tab labels shortened: "More coins?", "Change". |
| MMC1-27 | Minor | Done (emulated touch) | `diagrams/CoinTray.tsx:63-130` | Added `WebkitTouchCallout: "none"`. The last finger point is kept from pointerdown, and moves during the hold are followed. On emulated touch the coin ended exactly under the finger: finger (166,120), coin (166,120). Before, a 120 px drag moved the coin 48 px. Screenshot: `r1-u5-coins-touch-after-drag-820`. **Still to check on a real iPad.** |
| MME1-01 | Major | Done | `shared/tts/mathSpeech.ts:123` | "a.m." → "A M", "p.m." → "P M", "1¢" → "1 cent", "☐:00" → "blank o'clock". Checked with a script; no other lab uses "a.m.". **Please listen once on an iPad.** |
| MME1-02 | Major | Done | `logic.ts:49` unitWord, `:217` plural; `diagrams/scenesMoney.tsx` "1 coin"; Unit 6 votes | Brute force: no "1 inches/coins/votes/tens…" and no "leafs" in 1,500 draws of every kind. |
| MME1-03 | Major | Done | `diagrams/scenesLine.tsx:20` tensWord/onesWord | "1 ten", "1 one". |
| MME1-04 a–m | Major | Done | a: U3 Q1; b–f: U4; g, h, k: U5 Q3, Q2, Q2; i, j: U6 Q2 follow-up / Q4; l: U3 twin; m: U1 Look here | All rewritten as the report gives them. |
| MME1-05 | Major | Done | `units/LengthWordProblemsNumberLine.tsx:430` | Jump hints no longer print the landing number. |
| MME1-06 | Major | Done | U5 LOOK.howMany / LOOK.rows; U3 LOOK.read; U6 LOOK.rows | Look here now points at the idea each step needs. |
| MME1-07 | Major | Done | Unit 3 | "How much did she have at first?". "Start" now means only the number-line start. |
| MME1-08 | Major | Done | `units/ComparingUnitsLengthDifferences.tsx:430` | The question ends the story. Then "Which number sentence finds it?". |
| MME1-09 | Major | Done | U6 Check Q1, Practice `:491`, Test | "How many more X's are above 5 than above 6?" |
| MME1-10 | Major | Done | `diagrams/scenesData.tsx:31`; `diagrams/scenesLength.tsx:362` | Cards say "5 in." and the Watch caption teaches it; the voice says "inches". Unit 2 bars write the full unit word. |
| MME1-12 | Minor | Done | U1 `:423`, Test `:104`; vocabulary | No "unit" or "fits best" in Unit 1 prompts. "unit" is listed under Unit 1 in vocabulary.md. |
| MME1-13 / -14 | Minor | Done | Unit 4 file, `scenesTime.tsx` | "hour hand" and "minute hand" after the Watch. "It is not at 4 yet." / "Is it there yet?" |
| MME1-15 | Minor | Done | Units 2 and 3 | "Start with the longer one. Take away the shorter one." |
| MME1-16 | Minor | Done | U3 cut lines; U6 Q4 why, combine diagnose | These now describe the situation ("Put the two rows together. Count them all."). "in all" stays in prompts (build decision). |
| MME1-17 | Minor | Done | mathSpeech; U5 goal; Practice prompt | "Write money with a cent sign. Or use a dollar sign and a dot." "Which one is the same as 135¢?" |
| MME1-18 | Minor | Done | U5 Practice, Check Q4, Test | "How many more cents does Mia have?" / "Add a nickel: ☐¢." / "How many cents is $1.35?" / "How many dollars do the bills make?" / "not 10¢". |
| MME1-19 | Minor | Done | U5 Check Q2/Q4, Practice compare story (listWords); U4 Q4 prompt | Coin words are colored with CoinWord. "hour" is colored in U4 Q4. |
| MME1-20 | Minor | Done | U4 LOOK.next, Q2 step-3 nudge; mathSpeech "☐:00" | Done as the report gives it. |
| MME1-21 | Minor | Done | `units/TellingTime5MinTest.tsx` | "How many minutes?" |
| MME1-22 | Minor | Done | Unit 4, `scenesTime.tsx` | "There are 12 numbers…", "An hour is not 100 minutes…", Key Idea, "Bedtime", "Halfway". |
| MME1-23 | Minor | Done | `logic.ts` PM_THINGS | "reads a bedtime story" (7–8). |
| MME1-24 | Minor | Done | U6 Practice `:373` and Test `:118` | Color rows ask "votes for Red". "The cats row has 6." "Which has more?" (2 rows). |
| MME1-25 | Minor | Done | U6 Check Q2 (now a tap build), Key Idea | "A line plot gets 1 X for each thing you measure." |
| MME1-26 | Minor | Done | `logic.ts` | "Plums" → "Berries". |
| MME1-27 | Minor | Done | U2 Test, U3 Test `:56` | Done as the report gives it. |
| MME1-28 / -29 | Minor | Done | Unit 3 | "Leo cuts off a part." / "the whole ribbon". |
| MME1-30 | Minor | Done | U5 LOOK.change, diagnose | "Start at what it costs." |
| MME1-31 | Minor | Done | U4 Q4 | "9:55, then 10:00. A new hour. The hour is 10." |
| MME1-32 | Minor | Done | `_planning/Grade-2/MeasurementMoneyAndDataLab/vocabulary.md` | Rows marked *(r1)*. |
| MME1-33 | Minor | Done | Units 1–2 | "Find where the crayon starts / ends". |
| MME1-34 | Minor | Done | U6 challenge | "The numbers count by 2s…" |
| MME1-35 – 39 | Polish | Done | `scenesLine.tsx`, `scenesMoney.tsx` ("That is like…", `changeFrames` gets the item's name), U2 Look here / wrap-up, U4 Key Idea | |

## Changed files (this pass)

- **Lab:**
  - `units/` — all 6 unit files and their Tests, plus `ModuleTest.tsx`, which needed no edit: it follows the unit Tests.
  - `diagrams/` — scenesLength, scenesLine, scenesTime, scenesMoney, scenesData, CoinTray.
  - `logic.ts`.
- **Shared (additive):**
  - `shared/components/KCheck.tsx` (tap to place).
  - `shared/tts/mathSpeech.ts`.
  - `shared/engine/types.ts`, `shared/engine/StepProblem.tsx`, `shared/engine/UnitTest.tsx` (custom-step grading; extra, see Summary).
  - `shared/anim/StepFrameKit.tsx`: unchanged in this pass.
- **Docs:**
  - `src/pages/admin-glossary/glossaryData.ts`: new entry "Tap to place (make a line plot / draw a graph)".
  - `_planning/Grade-2/MeasurementMoneyAndDataLab/vocabulary.md`.
  - This file.
  - 18 screenshots in `screenshots/` (`r1-*`).

## New / rewritten student text (main lines)

- **Unit 1 Watch:**
  - "A bed is too big for a ruler. Use a measuring tape. A bed is about 6 feet long."
  - "A meter stick is 1 meter long. 2 meter sticks fit. That is about 2 meters."
  - "The guess was close!"
- **Unit 1 Practice:** "Slide it to start at 7. Where does it end now?" · "A ruler or a measuring tape?"
- **Unit 2:**
  - "So 20 inches is longer than 1 foot. 20 is more than 12."
  - "Start with the longer one. Take away the shorter one."
- **Unit 3:**
  - Practice: "Add or take away?"
  - Watch tab "Find the number": "Count the big marks by 10s." / "The small mark is halfway: 5 more."
  - Practice: "She got some more. Now she has 52 inches. How much did she get?"
- **Unit 4:**
  - Check: "Move 5 minutes. Does the minute hand pass 12?" · "Not 8 yet. Which number did the hour hand pass?"
  - Practice: "Write the time. It is ☐ : ☐" · "Sam eats breakfast. Look at the clock. What time is it?" · "It is 4:00. 1 hour later, it is ☐:00."
- **Unit 5:**
  - Check Q4: "Add a nickel: ☐¢." / "Add a quarter: ☐¢."
  - Practice: "How many more cents make 100¢?" · "Check it: 70¢ + 30¢ = ☐¢" · "125¢ = $☐ and ☐¢" · "There are no dimes. Keep the 0 in the tens place."
  - Watch: "No dimes. That is 0 tens."
- **Unit 6:**
  - Check Q2: "Make a line plot. Each card gets 1 X above its number. Tap above a number to put an X."
  - Check Q3: "Make the bar graph. Count the pictures. Draw the Grapes bar and the Pears bar."
  - Board reasons: "Look at 4 again. Count the cards that say 4." · "Too many X's above 6. Tap an X to take it away." · "The Pears bar is too long. Tap its last box to take one away."
  - Test: "Make a bar graph of the picture graph. Then tap Done."
  - Watch: "\"in.\" is short for inches."

## Verification

- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` is clean.
- **Lint:** eslint on the lab folder, the shell and the changed shared files: 0 errors. The 60 warnings are the existing react-refresh warnings.
- **Build:** `npx vite build` (output to a scratch folder, since deleted) passes.
- **English:** `node scripts/english-check.cjs --grade 2` on the lab:
  - 0/610 sentences over the limit; median longest sentence is 5–6 words.
  - Two long lines (the Draw-a-graph prompts and the Unit 5 goal) were split.
  - The remaining flags are the homophones "cents"/"whole", taught on purpose, and "in all", kept by the build decision.
- **Brute force** (temporary script at the repo root, since deleted): 1,500 draws of every Practice kind and bucket and every Unit Test question, plus 300 Module Tests. It checked:
  - Answers are whole numbers and not negative.
  - Plurals are right.
  - No undefined or NaN in any text.
  - Choices are unique.
  - No `diagnose` fires on the right answer.
  - Hints and reasons don't print the answer.
  - Every Practice draw has a typed or tap step.
  - Tap boards grade right / wrong / empty correctly.
  - The balance of right answers.
- **Results:**
  - Balanced as intended:
    - Sentence forms about 50/50 (Units 2, 3 and the Unit 3 Test).
    - Add/Take away 742/758.
    - a.m./p.m. about 50/50.
    - Trap and money winners spread over all names.
    - Draw a graph: bars 153 / picture rows 147.
  - Fixed after the run:
    - Answers printed in Unit 3 "Count the big marks by 10s: 10, 20, 30, …", the Unit 4 elapsed hint "Does it pass 3:00?", and the Unit 4 m=30/35 hints.
    - "Type the cents. $1 is 100¢" (answer 100).
    - A diagnose firing on a right answer when hour = minute hand number (5:25) or the coin total is 50.
    - The Unit 5 Test's change and compare repeats.
  - Left as is:
    - **Coincidences:** a number in a hint happens to equal the answer, for example "Count from 5 to 10" when the length is 5, or "Mia has 10¢" when the difference is 10. These numbers are already in the picture or the story.
    - **Test "repeats":** these are mostly the same prompt with a different picture (two rulers, two coin trays). About 2–3% in Units 1, 2 and 5.
- **Browser** (temporary harness at the repo root, Vite on 127.0.0.1:9820, headless Edge over CDP on 9821 with its own profile; reduced motion; harness, server, browser and profile all closed and deleted):
  - Unit 6 Check, answered for real through Q1. Line plot: tapping, a wrong Check (rings 4, says why), right. Bars: tapping, a wrong Check (Pears too long), right. Shots at 1280 and 375.
  - Unit 4 Check Q1–Q3 answered, then Q4: asked, first miss, and step 2 with its own 10:00 picture.
  - Unit 1 bed steps.
  - Coin drag on emulated touch (820 px, iPad-like).
- **Not run:** a real iPad (coin drag, the voice for "A M" and "blank o'clock"). The Practice and Test tap steps were checked by the brute force only, not in the browser.

## Noticed, not fixed

- **Practice "Make a line plot" shows two number lines:** the picture (cards plus an empty line) and the tap board. The picture's line fills in on Show me. Hiding the picture's line would need a cards-only frame set; it could be done in round 2 if Mr. Lee wants.
- **Test tap step forgets the board on "Previous question":** the board starts empty again when the student comes back to it. The engine doesn't hand old inputs back to a custom widget.
- **The rest of the "Look here" coincidence (MMC1-19):** the Unit 5 Watch "Biggest coins first" also has 7 coins, the same count as Check Q1. Look here now points at the sort step, not the "7 coins" step.
- **Rule proposals from both reports:** for wrap-up, with picture pages.
