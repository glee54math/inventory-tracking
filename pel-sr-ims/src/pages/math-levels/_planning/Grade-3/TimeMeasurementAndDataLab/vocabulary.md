# Vocabulary — MG7 Time, Measurement & Data

- **Level:** MG7 · **Lab:** Time, Measurement & Data (`TimeMeasurementAndDataLab`) · **Grade:** 3 · **Standards:** 3.MD.1 (Units 1–2), 3.MD.2 (Units 3–4), 3.MD.3 (Unit 5), 3.MD.4 (Unit 6)
- **Written:** 2026-12-06 (round-0 build). Decisions: `_planning/reviews/MG7_TimeMeasurementAndDataLab/decisions-2026-12-06.md` (all Claude's calls, Mr. Lee away).
- **Assumes known from earlier labs:** `LAB_NEEDS` = MG5 Measurement, Money & Data + MG7 Multiplication Foundations + MG6 Fractions Foundations: clock, hour hand, minute hand, o'clock, half past, a.m. / p.m., count by 2s / 5s / 10s, count on, inch, ruler, line up with 0, picture graph, bar graph, line plot, X, key (MG5 keys of 1), equal groups, ×, ☐ (spoken "blank"), equal parts, fourths, 1 half, stacked fractions typed top number first.
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.

Paths below are relative to `src/pages/math-levels/MG7/TimeMeasurementAndDataLab/` (scene files in `diagrams/`, unit files in `units/`).

## Unit 1: Telling Time to the Minute

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| count by 5s / count on by 1s | Watch 4:23: count by 5s to the last number the minute hand passed, then count on the small marks (`timeScenes.tsx` `readFrames`) | Units 1, 2 | Decision 5 A: no "multiply by 5" |
| the 6 is 30 | Watch 2:58 / Practice off-five hint (start at 30 and count on) | Unit 1 | Shortcut, optional |
| small marks / minutes | Watch "1 mark = 1 minute" (`readFrames` `ones`) | Units 1, 3 | |
| near the next number / still this hour | Watch 2:58; Check Q3 "Is it 8 o'clock yet?" (No) | Unit 1 | The hour-hand trap |
| set the hands | Watch tab "Set the hands" 9:14 (`setFrames`); Check Q4 (`SetClockCheck`, `SetClock.tsx`) | Unit 1 | Buttons ±5 / ±1 minute, ±1 hour |
| h:mm (two boxes) | Every typed time: hour box : minutes box (KCheck `time`) | Units 1, 2 | Decision 14 A |
| short hand: hour / long hand: minutes | Watch hand tags (`timeScenes.tsx`) | Units 1, 2 | Round 1 (E1-03) |
| Tap + 5 / + 1 / + 1 hour (forward), − (back) | Set-the-hands prompt "Tap the buttons to move the hands. Then tap Check." (`SetClock.tsx`) | Unit 1 | Round 1 (E1-24) |
| not at the 12 yet / past the 12 | Watch 2:58 ends "Now the minute hand is past the 12. It is 3:02." | Unit 1 | Round 1 (C1-16) |

## Unit 2: Elapsed Time

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| time line | Watch: small clocks at the ends, jumps above (`timeScenes.tsx` `lineFrames`) | Unit 2 | Decision 4 A |
| start at the time you know / jump to the next hour / jump the rest | Watch end-time and how-long tabs; Key Idea | Unit 2 | Starts at the known (rule) |
| how long | Check Q2–Q3, Practice "How long?" | Unit 2 | Answer in minutes |
| 1 hour = 60 minutes, not 100 | Watch tab (`hourFrames`: the minute hand goes around once, 60 marks); Check Q3 last step | Units 2, Module Test | `reintroEverySolved` 20 |
| started / ended (before, after) | Check Q4 before/after pick; Practice start-time | Unit 2 | Jump back from the end |
| starts / ends / is done | Practice stories "{who} starts to … at 3:40. … When is {who} done?" | Unit 2 | Round 1 (E1-16, varied words) |
| elapsed time | One Watch caption: "That is how much time passed. We call it elapsed time." (`lineFrames` `elapsed`) | Unit 2 title "How Much Time Passed" | Round 1 (E1-11) |
| more than an hour (How many minutes is the trip?) | Watch tab "More than an hour" (6:28 → 7:42: + 32, + 42, "32 + 42 = 74 minutes. 1 hour = 60 minutes, not 100."; round 6, C6-16); Practice "More than an hour" (bucket `hour-60`), Unit Test and Module Test `longTripQuestion`: jump to the hour, jump the rest, add the jumps. Slip 6:15→7:50 typed as 135 gets "1 hour is 60 minutes, not 100." | Unit 2 (Get to the Hour) | 2026-12-07: replaces "Is Ben right?" (Mr. Lee) |

## New unit after Unit 2: More Than One Way (added 2026-12-07, 3.MD.1)

Unit 2 is now titled "Get to the Hour". The units below this one keep their old numbers in this file; in the app they are now one higher.

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| Look at the minutes first (Same hour? Use only the minutes. / … more than … Jump 1 hour first. / A little less? Jump 1 hour, then come back. / A lot less? Get to the hour.) | Watch captions, Key Idea, hints, replies (`waysLogic.ts` `cueHint`, `cueLine`) | More Than One Way | Taught, never graded (decision 3 A). Round 6 (C6-04, E6-07): the same words on every screen; "a little less" / "a lot less" |
| an easy number (like 30; it ends in 0) | Watch "Same hour, jump past" ("Jump 30: 9:23 to 9:53. 30 ends in 0, so it is easy."), Check q3 ("30 ends in 0. It is an easy number."), Look here, Why button | More Than One Way | Round 6 (E6-06, lead's call): replaces "nice", which was never taught. Round 8 (C8-03 / E8-05): "ends in 0" now taught in the Watch and Check |
| Get to the hour / Jump 1 hour first / Jump past, come back / Tens, then ones | Way names on buttons and panel titles (`WAY_NAME`) | More Than One Way | |
| jump back / come back / take away | Watch "Jump past, come back"; Mia's way | More Than One Way | A jump back takes away |
| Which way did you like for this one? / Why did you like it here? | Watch compare box (opens after both ways have played), last Check item, Practice "Two ways" | More Than One Way | Ungraded; only reasons true for the picked way (`reasonsFor`) |
| It only adds. / It takes away just 9. / It jumps a whole hour. / Its first jump is 30, an easy number. / It makes no new ten. / Its first jump is only 8. / Both times are in the same hour. / I just like this way. | Why buttons (at most 4 on screen) | More Than One Way | Each shown only when true. Round 6 (E6-02) |
| Same answer both ways! | Check and Practice after the 2nd way | More Than One Way | |
| Is Mia right? (To find how long, Mia jumped … to …, then to …. She added her two jumps. / She took the second jump away from the first.) | Practice "Mia's way", Check q4, Unit Test, Module Test | More Than One Way | Claim is about her moves, never a total. Round 6 (C6-03): the words never say "came back"; each claim is right about half the time |

## Unit 3: Volume and Mass

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| liter(s) | Watch bucket (`measureScenes.tsx` `bucketFrames`); Key Idea "How much a container holds: liters" | Units 3, 4 | "Liquid volume" taught once in Unit 4 (round 1) |
| needle (the red needle) | Watch dial: "The red needle points to how heavy it is." | Unit 3 | Round 1 (E1-19) |
| mass | One Watch caption: "How heavy something is: its mass." (`dialFrames` `mass`) | Unit 3 title "How Heavy? How Much Does It Hold?", Unit 4 | Round 1 (E1-11) |
| holds 1 liter / about 1 kilogram (the bottle) | Watch units sign; Check Q4 bottle | Units 3, 4 | Round 1: water bottle anchor |
| kilogram(s) / gram(s) | Watch dial scales (`dialFrames`, KG20 / KG50 / G500); Key Idea "Light things: grams. Heavy things: kilograms." | Units 3, 4 | Whole units only (decision 3 A) |
| labels / small marks | Count by the labels to the last one passed, then count on (Check Q1 "stop at 10", Q3 "stop at 200") | Unit 3 | Same move as the clock |
| more than | Check Q2 "more than 5?" Yes, then how many more | Unit 3 | |
| Which unit? | Check Q3 dog → kilograms; Q4 bottle → kilograms ("Which unit tells how heavy it is?"; the dial's unit word is hidden on the ask); Practice unit-choice (half the draws with only the thing's picture) | Units 3, 4 | Round 2 (C2-26, C2-34) |
| container / holds | Key Idea "How much a container holds: liters"; Watch bucket "holds 10 liters" | Unit 3 | "How much it holds" only for containers (round 2, E2-34) |
| about (an estimate) | Practice "About how much does a bathtub hold?" (about 150 liters / about 1 liter); Check Q4 "About how many kilograms is the bottle?" | Unit 3 | 3.MD.2 "estimate" |

## Unit 4: Word Problems with Mass and Volume

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| put together / take away / equal groups / share | Watch tabs (`storyScenes.tsx` `joinFrames`, `takeFrames`, `groupsFrames`, `shareFrames`); Check kind picks | Unit 4 | Take away: red slash on the part taken |
| in each | Equal groups "3 bags, 4 kilograms in each" | Units 4, 5 | From Multiplication |
| 3 × ☐ = 18 | Share as a missing number; pour 1 in each and count by it (Check Q3) | Unit 4 | Decision 1 A: no ÷, no "divide" |
| same units / Can we add them? | Watch tab (`unitsTrapFrames`, now with a same-unit "add: 500 grams" frame); Check Q4 (No, then which one tells how heavy) | Unit 4, Test | Decision 13 A |
| Compare (how much heavier / lighter, how many more) | 4th kind button; Watch tab "Compare" (`compareFrames`: start at the smaller, jump up to the bigger, subtract) | Unit 4, Test, Module | Round 1 (C1-04); no keyword decides a kind |
| liquid volume | One Watch caption: "How much water there is: its liquid volume." (`takeFrames` `volume`) | Unit 4 title "Stories About Mass and Liquid Volume"; "Same units?" pick "Which one tells the liquid volume?" ("Liters tell liquid volume: how much milk, water or juice.") | Round 1 (E1-11); round 2 (E2-34) |
| heavier / lighter | Compare stories "How much heavier is the dog?" / "How much lighter is the cat?"; Watch Compare tab (dog 43, cat 6) | Unit 4, Test, Module | Round 1 (C1-04) |
| difference | Compare Show me "43 − 6 = 37"; Key Idea "How far apart two things are: find the difference."; Practice "What is the difference in liters between …?" | Units 4, 5 | Known from grade 2; round 2 (P-29, E2-35) |

## Unit 5: Scaled Graphs

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| key / stands for | Watch "Read the key first. Each apple stands for 5." (`graphScenes.tsx` `pictureGraphFrames`) | Unit 5 | Keys of 2, 5, 10 (decision 8 A); icons apple / paw / medal / cookie, never ⭐ (round 1, E1-05); Snack votes has a "Cookies" row (round 2, P-26) |
| two steps (how many more than A and B together; how many fewer) | Watch tab "Two steps"; Check Q4; Practice / Test compare | Unit 5 | Round 1 (C1-03) |
| half a picture | Watch / Practice reading: "Half a picture is 5 more" | Unit 5 (read only) | Drawn rows use whole pictures (open item) |
| each square is 5, not 1 / the side counts by 5s | Watch bar graph (`barGraphFrames`); Check Q2 "Lena counted 5 squares" (No) | Unit 5 | Decision 7 A |
| halfway | Bar ends between labels: "halfway to 30: 25" | Unit 5 | |
| how many more | Line up the 2 bars / stacks of X's, the extra part is how many more (Check Q4, Practice compare) | Units 4, 5, 6 | Round 1 (E1-22): no keyword rule |
| votes | Graph data; every count says "votes" | Unit 5 | Round 1 |
| fewer | Practice / Test "How many fewer votes for X than Y?" | Unit 5 | Round 1 (C1-03) |
| whole squares / half a square | Bar picture caption "3 whole squares and half a square. Each square is 10."; Lena follow-up "How many whole squares does the Dogs bar have?" | Unit 5 | Round 2 (E2-31, P-22) |

## Unit 6: Measure to a Fourth Inch, Then Make a Line Plot

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| fourth inch / fourths | Watch "Each inch has 4 equal parts: fourths." (`rulerScenes.tsx` `measureFrames`) | Unit 6 | Decision 12 A; round 1 (E1-13) |
| quarter inch | One Watch line on the fourths step: "1 fourth inch: we also say a quarter inch." | Unit 6 Watch only | Round 1 (P-17) |
| goes past / count the fourths past it | Watch; Check Q1 "past 3, then 1 fourth" | Unit 6 | Decision 10 A |
| 2 fourths, the same as 1 half / the middle mark | Watch tab ("1 fourth and 3 fourths are not the middle."); Check Q3 3 2/4 (Yes); Practice "On the middle mark?" / Test "Is the crayon 2 1/2 inches long?" | Unit 6, Test | Round 1 (C1-02, C1-16); round 2 title (E2-38) |
| line plot / X / Each X is 1 crayon | Watch (`plotFrames`); Check Q2 build | Unit 6 | Decision 11 A: X's |
| in all | Check Q4 "10 in all" | Unit 6 | English check flags "in all" as a trap word; kept (taught since K) |
