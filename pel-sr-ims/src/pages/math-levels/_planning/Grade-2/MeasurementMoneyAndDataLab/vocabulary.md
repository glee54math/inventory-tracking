# Vocabulary — MG5 Measurement, Money & Data

- **Level:** MG5 · **Lab:** Measurement, Money & Data (`MeasurementMoneyAndDataLab`) · **Grade:** 2 · **Standards:** 2.MD.1, 2.MD.3 (Unit 1), 2.MD.2, 2.MD.4 (Unit 2), 2.MD.5, 2.MD.6 (Unit 3), 2.MD.7 (Unit 4), 2.MD.8 (Unit 5), 2.MD.9, 2.MD.10 (Unit 6)
- **Written:** 2026-12-04 at the round-0 build (approved mockup + `reviews/MG5_MeasurementMoneyAndDataLab/decisions-2026-12-04.md`). Unit order: 1 Measure and Estimate Length → 2 Two Units, and How Much Longer → 3 Length Stories and the Number Line → 4 Telling Time to 5 Minutes → 5 Money → 6 Line Plots and Graphs.
- **Assumes known from earlier labs** (MG1 Place Value to 120, MG2 Add/Subtract Within 20, MG3 Measurement, Time & Data, MG5 Place Value to 1000 and Extending Add & Subtract): count, count on, count by 5s / 10s, tens and ones, hundreds, add, take away, +, −, =, ☐ (spoken "blank"), longer / shorter, line up the ends, o'clock and half past (MG3), hour hand / minute hand as short / long hand (MG3), picture graph, bar graph, number line, jump, how many more, in all, rows of 5.
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.
- **Round 1 fixes (2026-12-04, `reviews/MG5_MeasurementMoneyAndDataLab/round-1-fixes.md`):** rows marked *(r1)* were added or changed. Short forms on pictures: only *in.* (line plot cards, taught in the Watch caption); Unit 2 bars now write the full unit word. *price* was removed (now "what it costs"). *unit* moved to Unit 1 (it is used there). *meter* now has a size (the bed: about 2 meters).
- **Round 2 fixes (2026-12-04, `reviews/MG5_MeasurementMoneyAndDataLab/round-2-fixes.md`):** rows marked *(r2)* were added or changed. *unit* is back in Unit 2 (no Unit 1 text uses it now). *faint* is gone ("light X's / light bars"). Color-word rows (Red, Blue, Green, Yellow) are drawn in their own color.
- **Round 3 fixes (2026-12-04, `reviews/MG5_MeasurementMoneyAndDataLab/round-3-fixes.md`, last round):** rows marked *(r3)* were added or changed. Mr. Lee: "Look at the units" asks only 1 foot / 1 meter (no "How many inches are in 3 feet?"); it also asks "Whose stick is shorter?". Unit 4 time hints say "Start at 20 minutes" (not a bare clock number) and "gets to 12" when the hand lands on 12. "an orange strip". The Unit 6 Watch caption shows "Read the end of each bar.".

Paths are relative to `src/pages/math-levels/MG5/MeasurementMoneyAndDataLab/`. Colors: blue `<A>` (first part, quarter), orange `<B>` (second part, dime), violet `<C>` (answer), green `<G>` (dollars, bills), teal (nickel), brown (penny), pink (4th graph row). No colors in Tests.

## Unit 1: Measure and Estimate Length (`units/MeasuringEstimatingLength.tsx`, `diagrams/scenesLength.tsx`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| ruler, inch / inches, centimeter / centimeters | Watch "Line up at 0": "Count the inches: 1, 2, 3 …" on a 10-inch ruler; Now you try Inches / Centimeters switch | all | The unit name is printed on the ruler |
| line it up, put the end at 0 | Watch "Line up at 0" step 2 "Line it up. Put the end at 0." | Explore, CFU Q1, Practice | |
| starts at / ends at, Start: N / End: N | Watch "Not at 0" steps 1–2 (work lines "Start: 2", "End: 7") | all | Decision 7 |
| e − s = length ("7 − 2 = 5") | Watch "Not at 0" step 4 (on the picture and in the step list); Now you try sentence "Start: 3. End: 7. 7 − 3 = 4." | Explore, CFU Q2, Practice "Read the ruler" | Decision 7 |
| about, guess (estimate) | Watch "Guess, then measure": "About 5 paper clips. Guess: about 5 inches." | U1, U2 | The word *estimate* is not used with students |
| paper clip is about 1 inch, cube is about 1 centimeter | Watch "Guess, then measure" step 1; Practice "Guess the length" | U1 | |
| foot / feet, meter / meters, big things / small things | Watch "Guess, then measure" big steps *(r1)*: "A bed is too big for a ruler. Use a measuring tape. A bed is about 6 feet long." then *(r2)* "Each stick is 1 meter long. The bed is almost 2 sticks long. That is about 2 meters." (bed, tape and sticks drawn to scale) | U1 CFU Q4 (door, about 7 feet; Look here *(r2)* "How did we measure the bed?"), Practice "Inches or feet?" / "Centimeters or meters?", "About how tall is a door?" *(r2)*, Test | MMC1-11 / MME1-11 decision; MMC2-07 / MME2-05 |
| measuring tape, meter stick, ruler (tools) *(r1)* | Watch "Guess, then measure" bed step (tape picture, meter-stick bars) | U1 Practice "A ruler or a measuring tape?" (about 1 in 3 "Which unit" draws) | 2.MD.1 tools |
| close (a guess can be close) *(r1)* | Watch "Guess, then measure": "The guess was close!" (4 clips, then 5 inches) | U1 CFU Q3 (guess 6, measure 7), Practice | MMC1-06 |

## Unit 2: Two Units, and How Much Longer (`units/ComparingUnitsLengthDifferences.tsx`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| unit (inches, feet, centimeters, meters are units) *(r2: back in Unit 2)* | Watch "Same pencil, two units" "Smaller units? You need more of them." | U2 all | Singular with 1: "1 inch / 1 foot / 1 centimeter / 1 meter" (`logic.ts` unitWord). No Unit 1 text says "unit" (MME2-04, MME2-23) |
| smaller unit / bigger unit | Watch "Same pencil, two units" steps 5–6 "1 inch. 1 centimeter. A centimeter is smaller." / "Smaller units? You need more of them." | U2 all | |
| about N centimeters (near a whole number) | Watch "Same pencil, two units" "It ends near 15. About 15 centimeters." | U2 | Decision 5: only 2→5, 4→10, 6→15 |
| How much longer? / How much shorter? | Watch "How much longer?" (both start at 0, the extra part, start at the shorter end and count on, "9 − 5 = 4") | U2, U3 compare, U6 | |
| the extra part | Watch "How much longer?" step 3 | U2 | |
| Look at the units / Check the units first | Watch tab "Look at the units" ("A bigger number is not always longer.") | U2 CFU Q4, Practice, Test | |
| 1 foot is 12 inches, 1 meter is 100 centimeters | Watch tab "Look at the units" step 5; *(r1)* last step "So 20 inches is longer than 1 foot. 20 is more than 12." | U2 Practice / Test (the smaller unit sometimes wins) | MMC1-02 |
| How many inches are in 1 foot? / How many centimeters are in 1 meter? *(r3)* | Watch tab "Look at the units" step 5 ("1 foot is 12 inches. 1 meter is 100 centimeters."); Practice "Look at the units" step 1 hint "Think of a 1-foot ruler. Count its inches." / "Think of a meter stick. Count its centimeters by 10s." | U2 Practice (then "Whose stick is longer?" or *(r3)* "Whose stick is shorter?"; when the smaller unit wins, "How many inches longer is Mia's stick?" / "How many inches shorter is Sam's stick?"), Test "How many inches are in 1 foot?" | MMC3-03 (Mr. Lee 2026-12-04: 1 foot / 1 meter only; the r2 "How many inches are in 3 feet?" is gone, no multi-foot conversion anywhere) |
| strip (the blue strip, the orange strip) *(r1)* | Check Q3 pictures (strips of 14 and 9): *(r3)* "A blue strip and an orange strip." | U2 CFU Q3, Practice, Test | MMC3-04: "an" before a vowel (`logic.ts` aOrAn) |

## Unit 3: Length Stories and the Number Line (`units/LengthWordProblemsNumberLine.tsx`, `diagrams/scenesLine.tsx`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| put them end to end | Watch "Put together" step 2 | U3, U6 in all | |
| start at N, jump 10, jump N ones, jump back | Watch "Put together" / "Cut off" steps 3–8 (tens one jump at a time, then the ones; "Back 10: 52.") | U3 all | Decision 6; jumps are never negative numbers |
| N is 2 tens and 5 ones (work "25 = 20 + 5") | Watch steps "24 is 2 tens and 4 ones." | U3 | |
| cut off, part of, left ("37 inches are left") | Watch "Cut off": the whole bar, the cut part inside it with a red slash ("The 25 is part of the 62.") | U3 | Decision 1 |
| the whole, the part left, the part used | Watch tab "What was there first?" "The part left and the part used make the whole ribbon." | U3 CFU Q3, Practice | |
| at first ("How much did she have at first?") | Watch tab "What was there first?" | U3 | *(r1)* "start" now means only the number-line start (MME1-07) |
| gets more / ties on / adds; cuts off / uses / gives away *(r1)* | Practice "Length story" (the student picks Add or Take away first) | U3 Practice (menu: "Length story 1" / "Length story 2" *(r2)*) | MMC1-03, MMC2-15. Things: ribbon, string, rope (no "a tape", r2) |
| How much did she get? (the change is unknown) *(r1, title r2)* | Practice "What was there first?" type, about 1 in 4 draws, now with its own title "How much did she get?" | U3 Practice, Test | MME2-08 |
| big marks, count by 10s, the small mark is halfway (5 more) (0–100 line) | *(r1)* Watch tab "Find the number" (count the big marks by 10s; a dot on a small mark is 5 more) | U3 CFU Q4, Practice "Read the number line", Test | Only 0, 50, 100 are written (MMC1-08) |

## Unit 4: Telling Time to 5 Minutes (`units/TellingTime5Min.tsx`, `diagrams/scenesTime.tsx`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| hour hand (short), minute hand (long) | Watch "Count by 5s" step 2 "The short hand is the hour hand. The long hand is the minute hand." + labels beside the clock | all | Decision 2: said once, then hour hand / minute hand |
| count by 5s (spoken "fives") | Watch "Count by 5s" step 3 | all | `speak` says "fives" |
| minutes, N minutes | "The minute hand is on 7. That is 35 minutes." | all | |
| just past / between / near, not there yet, still | "The hour hand is just past 2." / *(r1)* "near 4. It is not at 4 yet." / "The hour is still 3." | U4 all | After the Watch: "hour hand" / "minute hand" only (MME1-13) |
| o'clock, :00, a new hour | "It is 2 o'clock."; "5 minutes later: 3:00. A new hour!" | U4 (Practice "Minutes later" now lands on :00 too *(r2)*: "0 minutes past 8") | Voice: "☐:00" is read "blank o'clock"; "a.m." / "p.m." read "ay em" / "pee em" *(r2)*, with the sentence pause kept (shared mathSpeech) |
| Write the time ("It is ☐ : ☐") *(r1)* | Practice "Read the clock" 3rd step; "a.m. or p.m.?" 1st step | U4 Practice | 2.MD.7 "write" (MMC1-15, MMC1-09) |
| a.m. (before noon, morning), p.m. (after noon), noon | Watch tab "a.m. or p.m." (day strip, breakfast / dinner at 7:15) | U4 CFU Q3, Practice, Test | |
| start at N minutes, count on by 5s; the minute hand gets to 12 / passes 12 *(r3)* | Practice "Time facts" hint "Start at 20 minutes. Count on 30 more minutes by 5s." (step 2's picture is the step's own start clock *(r3)*); "Does the minute hand get to 12?" when it lands on :00, "pass 12" when it goes past | U4 Practice, CFU Q2 ("The minute hand gets to 12. A new hour starts.") | MME3-02 (a bare "Start at 5" could be read as the clock number 5), MMC3-07 |
| 60 minutes = 1 hour, 30 minutes = half an hour, halfway | Watch tab "10 minutes later" steps 4–5 ("Halfway around is 30 minutes.") | U4 CFU Q4, Practice "Time facts" (*r1*: then "It is 4:00. 1 hour later, it is ☐:00."; *(r2)* "It is 4:15. Half an hour later, it is 4:☐." / "It is 4:30. Half an hour later, it is ☐:00."), Test | MMC2-09 |
| before noon / after noon *(r2)* | Watch tab "a.m. or p.m." step 1 "Is it before noon or after noon?" | U4 | MME2-15 (was "morning or night") |
| bedtime *(r1)* | CFU Q3 "Bedtime is at night." | U4 CFU Q3, Practice "reads a bedtime story" | |
| N minutes later | Watch tab "10 minutes later" (5 minutes at a time) | U4 | |

## Unit 5: Money (`units/MoneyWordProblems.tsx`, `diagrams/scenesMoney.tsx`, `diagrams/CoinTray.tsx`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| quarter 25¢, dime 10¢, nickel 5¢, penny 1¢ | Real-size coins with the value printed and a colored edge; the coin word in the same color (Now you try buttons, captions) | all (Tests: no values on coins) | Decision 4 |
| cents, ¢ | Watch "Biggest coins first" "7 coins. 77¢." | all | |
| biggest coins first, count on | Watch "Biggest coins first" (coins slide into order, then "Quarters: 25, 50." …) | all | Decision 8 |
| Count what each coin is worth (not how many coins) | Watch "Biggest coins first" last step; tab "More coins, more money?" | U5 | |
| bill, $1, $5, dollars | Watch "Bills and coins" "Bills first, then coins." | U5 | |
| $7 and 45¢ / $7.45, the dot | Watch "Bills and coins" steps 5–6 "The dot comes between the dollars and the cents." | U5 CFU Q3, Practice, Test | Decision 3 |
| $1 is 100¢; $1.25 = 125¢ ("That is like 1 hundred / 2 tens / 5 ones") | Watch tab "Dollars to cents" | U5 Practice / Test "Dollars and cents" | Decision 3. *(r1)* Zeros: "No dimes. That is 0 tens." ($1.05) |
| N¢ = $☐ and ☐¢ *(r1)* | Practice "Cents to dollars" 1st step (typed; *(r2)* "How many dollars and cents is 125¢?"), then "Which one is the same as N¢?" | U5 Practice | MMC1-09, MME2-16 |
| pays with $1, change, count up, what it costs | Watch tab "Change" "Start at 65. Count up." | U5 CFU Q4, Practice, Test | *(r1)* "price" removed: "Start at what it costs." (MME1-30) |
| Check it: 100¢ − N¢ = ☐¢ *(r2)* | Practice "Count up for change" step 2 (take the change away from $1; you get what it costs); *(r3)* hint "Start at 100. Take away 35. Jump back the tens, then the ones." | U5 Practice | MMC2-12 (was "N¢ + N¢ = ☐¢", always 100); MME3-03 (the hint no longer says "Do you get what it costs?") |
| purse ("Tap a coin to put it in the purse") | Now you try | U5 Explore | |
| more coins / more money | Watch tab "More coins?" | U5 | *(r1)* both ways: sometimes more coins IS more money (MMC1-01) |
| press and hold a coin to move it | CFU Q1, Practice "Count the coins" / "Bills and coins", Test | U5 | Decision 8; wrong total → coins slide into order |

## Unit 6: Line Plots and Graphs (`units/LinePlotsAndGraphs.tsx`, `diagrams/scenesData.tsx`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| line plot, X, X's ("Xs" spoken) | Watch "Make a line plot" "Each pencil gets 1 X above its length." | U6 | |
| in. (short for inches, on the cards) *(r1)* | Watch "Make a line plot" step 1 caption *(r2)*: "The cards say \"in.\" That is short for inches." (voice: "The cards say I N. That is short for inches.") | U6 cards (Watch, CFU Q2, Practice, Test) | MME1-10, MME2-20 |
| tap above a number to put an X; tap an X to take it away; tap a box to make a bar *(r1)* | CFU Q2 (line plot) and Q3 (draw the Grapes and Pears bars); Practice "Make a line plot" / "Draw a graph" | U6 CFU, Practice, Test ("Then tap Done.") | Tap to place (glossary) |
| light X's / light bars (the show-it outlines) *(r2)* | CFU Q2 / Q3 after misses: "Tap on the light X's: 1 X for each card." / "Tap to match the light bars: Grapes 5, Pears 2." | U6 CFU | MME2-18 (was "faint") |
| draw the bar graph / draw the picture graph *(r2 listed)* | Practice "Draw a graph" titles; "Read the end of a bar. Fill that many boxes in its row." | U6 Practice, Test ("Make a bar graph of the picture graph.") | MMC2-14 |
| How many more X's are above 5 than above 6? *(r1)* | Watch "Make a line plot" last step (start at the shorter stack, count on) | U6 CFU Q1, Practice, Test | MME1-09 (no "5s" shorthand) |
| above (N X's above 6) | Watch "Make a line plot" step 3 | U6 | |
| picture graph, each picture is 1 pet / 1 vote | Watch "Picture graph to bar graph" step 1; key under every picture graph | U6 | |
| bar graph, read the end of each bar, the numbers are at the bottom | Watch "Picture graph to bar graph" steps 2–4; *(r3)* the last step's caption shows "Read the end of each bar." (it was only spoken) | U6 | MME3-04 |
| How many more? (look past the end of the shorter bar, count on) | Watch tab "How many more? In all?" steps 3–6 | U6 | |
| in all (put the bars end to end) | Watch tab steps 7–10 | U6 | |
| votes, votes for Red | Now you try (Red / Blue / Green votes) | U6 Practice, Test; CFU Q3 *(r2)* "How many votes for apples?" | *(r1)* color rows are asked as "votes for Red" (MME1-24). *(r2)* Red is drawn red, Blue blue, Green green, Yellow dark yellow (MMC2-01) |
| the most / more (which row has more) *(r1)* | CFU Q4 step 2 "Which has more?" (two rows; *(r2)* "Yes! The cats row has more."); Practice "Which has the most votes?" (three rows; explain *(r2)* "Apples: 7. That is the most.") | U6 | "most" only with 3 or more rows; no "Cats has" (MME2-19) |
| counts by 2s | Practice challenge only ("This bar graph counts by 2s.") | U6 optional type | Decision 10 |
