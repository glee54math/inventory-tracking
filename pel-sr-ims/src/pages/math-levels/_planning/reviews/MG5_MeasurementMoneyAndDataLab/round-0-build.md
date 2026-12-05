# MG5 Measurement, Money & Data — Round 0 build (2026-12-04)

Built from the approved mockup (`mockup/index.html`), `decisions-2026-12-04.md` (wins over the mockup) and `look-2026-12-04.md`. One lab, 6 units (decision 1). Not committed.

Paths below are relative to `src/pages/math-levels/MG5/` unless they start with `shared/`.

## What changed, in one list

- **Shell** `MG5_MeasurementMoneyAndDataLab.tsx`: rebuilt from the MG5 Extending shell. Early-learner number pad (`EarlyLearnerProvider`), Watch first (`MG5MMD:{student}:{unit}`), "Try one like it" with `useRetryDebts` + `makeUnlike` / `problemKey` (never the same problem), Check stays open after it is passed (`cfuJustPassed`), an optional Practice type does not lock "Try one like it" (as MG2). Hero: "How long? How much? What time?" / "Measure with a ruler. Read a clock. Count money. Make and read graphs."
- **All 6 units rewritten**: Watch = StepCarousel pair + extra tabs (one plays at a time), Now you try kept (decision 11), a one-at-a-time Check (KCheck, number pad, no `<select>`), Practice and Test rewritten to grade-2 English. Every Check step has a Look here that jumps to the Watch step that teaches it.
- **Module Test** `units/ModuleTest.tsx`: 30 questions, 5 per unit, pass 28 (5 stars), `moduleTestStars` via `shared/engine/moduleStars`.
- **New lab diagrams** (`MeasurementMoneyAndDataLab/diagrams/`): `mmd.tsx` (ruler, number line, clock with turning hands, coins / bills with real colors and sizes, cards, X's), `scenesLength.tsx`, `scenesLine.tsx`, `scenesTime.tsx`, `scenesMoney.tsx`, `scenesData.tsx`, `CoinTray.tsx` (press-and-hold drag). `logic.ts` holds the number pools.
- **Deleted** (no longer used anywhere): `diagrams/Ruler.tsx`, `Coins.tsx`, `LinePlot.tsx`, `NumberLineMD.tsx`, `PictureBarGraph.tsx`, `index.ts`. Kept `diagrams/ClockG2.tsx` (the drag clock in Unit 4's Now you try).
- **Lab CSS** `MG5_MeasurementMoneyAndDataLab_styles.css`: `--qh` green, `--mmd-teal / brown / pink` (light + dark), `.mmd-teal-text` etc., `.mmd-fade-in` (CoinTray running totals, off with reduced motion).

### Shared files

- **Added** `shared/anim/StepFrameKit.tsx` (new, additive): `Scene` (builds a frame list step by step: `put`, `txt`, `set`, `drop`, `snap`), `StillFrame`, `ShowPlay`, `showMs`, `ofIds`, `idStarts`, `checkPic`, `planVisual`, `wordFirst`. Same shape as MG5 Extending's own helpers; nothing else imports it yet. A `txt` piece with a width gets a box that wide (a ruler near the stage's right edge was being squeezed by `svg { max-width: 100% }`).
- **Not changed**: `shared/anim/StepFramePlayer.tsx`, `shared/anim/BlockFramePlayer.tsx`, `shared/components/CfuPointers.tsx`, `shared/components/KCheck.tsx`, the engine. Show-it timing (300 ms hold / 1000 ms min per step) is untouched; this lab's show-its use `StepPlay pace="show"`.
- `admin-glossary/glossaryData.ts`: added "Coin tray (press and hold to move coins)" and MG5 Measurement in the Step-by-step player's levels.

## Unit by unit

Every Watch step below is "caption [what the voice says, if different] | written-work line". Each example's voice reads its captions.

### Unit 1: Measure and Estimate Length (2.MD.1, 2.MD.3) — `units/MeasuringEstimatingLength.tsx`

**Watch** (pair "Line up at 0" + "Not at 0", tab "Guess, then measure")
- Line up at 0 (pencil 6): 1 A pencil. How long is it? · 2 Line it up. Put the end at 0. | Start: 0 · 3 Count the inches: 1, 2, 3, 4, 5, 6. · 4 It ends at 6. It starts at 0, so read the end. | End: 6 · 5 The pencil is 6 inches long. | 6 inches
- Not at 0 (crayon 2→7): 1 This crayon starts at 2. It does not start at 0. | Start: 2 · 2 It ends at 7. Is it 7 inches long? | End: 7 · 3 Count the inches: 1, 2, 3, 4, 5. · 4 It is 5 inches long, not 7. | 7 − 2 = 5 (also on the picture, decision 7) · 5 Check: slide it to 0. It ends at 5. | 5 inches
- Guess, then measure (marker 5): 1 A marker. A paper clip is about 1 inch long. · 2 About 5 paper clips. Guess: about 5 inches. | Guess: about 5 inches · 3 Now measure. Line it up at 0. · 4 It ends at 5. 5 inches. Good guess! | Measure: 5 inches · 5 A door is too big for inches. It is about 7 feet tall. | Big things: feet or meters

**Now you try**: Inches / Centimeters, Start at, Length steppers; "Start: 3. End: 7. 7 − 3 = 4. The ribbon is 4 inches long." (equation on the picture too).

**Check** (one at a time; 6 typed of 7 steps)
1. How many inches long is the marker? (8, typed) — Look here: Line up at 0, step 4. Show-it: steps 2→5 of its own picture.
2. Where does the crayon start? (5) → Where does it end? (9) → How many inches long is it? (4) — typed ×3. Look here: Not at 0 steps 1, 2, 3.
3. A paper clip is about 1 inch. About how many inches long is the spoon? (7) → Now measure. How many inches long is it? (7) — typed ×2. Look here: Guess steps 2, 3.
4. About how tall is a door? (about 7 inches / about 7 feet / about 7 centimeters → feet; pick). Look here: Guess step 5.

**Practice** buckets: zeroAligned, brokenRuler, estimateCustomary, estimateMetric, chooseUnit (types "Read the ruler", "Guess the length"). **Test** (10, pass 9): zero-aligned inches + cm, not-at-0 inches + cm, not-at-0 pick (the end and the start are the traps), paper clips / cubes, about how long (customary, metric; no picture), which unit fits (big, small; no picture).

### Unit 2: Two Units, and How Much Longer (2.MD.2, 2.MD.4) — `units/ComparingUnitsLengthDifferences.tsx`

**Watch** (pair "Same pencil, two units" + "How much longer?", tab "Look at the units")
- Same pencil, two units: 1 A pencil on an inch ruler. It starts at 0. · 2 It ends at 6. 6 inches. · 3 Now use a centimeter ruler. Same pencil. · 4 It ends near 15. About 15 centimeters. · 5 1 inch. 1 centimeter. A centimeter is smaller. · 6 Smaller units? You need more of them. | 6 inches is about 15 centimeters
- How much longer? (9, 5): 1 A pencil and a crayon. Both start at 0. · 2 The crayon ends at 5. The pencil ends at 9. · 3 Look at the extra part of the pencil. · 4 Start at 5. Count on: 6, 7, 8, 9. · 5 That is 4 more. The pencil is 4 inches longer. | 9 − 5 = 4
- Look at the units: 1 Ana's stick is 12. Leo's stick is 7. Whose is longer? · 2 Look at the units: 12 centimeters. 7 inches. · 3 Line them up. Leo's stick is longer! · 4 A bigger number is not always longer. Check the units first. · 5 1 foot is 12 inches. 1 meter is 100 centimeters.

**Now you try**: Inches / Centimeters switch over one ribbon (6 inches / about 15 centimeters).

**Check** (6 typed of 8 steps)
1. How many inches long is the ribbon? (4) → About how many centimeters long is it? (10) → Which unit is smaller? (centimeter; twin "Which unit is bigger?" → inch). Look here: two units steps 2, 4, 5.
2. Where does the crayon end? (2) → Where does the pencil end? (10) → How many inches longer is the pencil? (8). Look here: How much longer? steps 2, 4.
3. How much shorter is the orange strip than the blue strip? (14 cm vs 11 cm → 3) → Which number sentence shows it? (14 − 11 = 3 / 14 + 11 = 25 / 11 − 3 = 8). Look here: step 4.
4. Ana's stick is 9 inches. Leo's stick is 4 feet. Whose is longer? (Leo's; twin 9 feet / 4 inches → Ana's). Look here: Look at the units step 2.

Numbers differ a little from the mockup table (pencil 8 / crayon 3 → 10 / 2; 14 / 9 → 14 / 11) so no Check answer repeats a Watch answer (Watch: 4). See open question 2.

**Practice** buckets: twoUnits, difference (half with a picture, half words-first with "Which number sentence finds it?"), unitsTrap (words first; then "How many inches are in 1 foot?" / centimeters in 1 meter). **Test** (10, pass 9): two units ×2, which number is bigger / which unit is smaller, how much longer ×2 with a picture, ×2 words only, units trap ×2, unit fact.

### Unit 3: Length Stories and the Number Line (2.MD.5, 2.MD.6) — `units/LengthWordProblemsNumberLine.tsx`

**Watch** (pair "Put together" + "Cut off", tab "What was there first?"). Decision 6: from the known number, the tens one jump at a time, then the ones.
- Put together 35 + 24: 1 Tia has 35 centimeters of ribbon. She gets 24 more. · 2 Put them end to end. | 35 + 24 = ☐ · 3 Start at 35 on the number line. · 4 24 is 2 tens and 4 ones. | 24 = 20 + 4 · 5 Jump 10: 45. · 6 Jump 10: 55. · 7 Jump 4 ones: 56, 57, 58, 59. · 8 35 + 24 = 59. Now it is 59 centimeters long. | 35 + 24 = 59
- Cut off 62 − 25 (decision 1: the cut part is inside the whole bar, red slash, both numbers): 1 A rope is 62 inches long. Max cuts off 25 inches. · 2 The 25 is part of the 62. · 3 Max cuts off this part. | 62 − 25 = ☐ · 4 Start at 62. Jump back. · 5 25 is 2 tens and 5 ones. | 25 = 20 + 5 · 6 Back 10: 52. · 7 Back 10: 42. · 8 Back 5 ones: 41, 40, 39, 38, 37. · 9 62 − 25 = 37. 37 inches are left. | 62 − 25 = 37
- What was there first? (22 left, 15 used): 1 Jen had some ribbon. She used 15 inches. 22 inches are left. How much did she have at first? · 2 The part left and the part used make the whole. · 3 Put them back together. Add. | 22 + 15 = ☐ · 4 Start at 22. · 5 Jump 10: 32. · 6 Jump 5 ones: 33, 34, 35, 36, 37. · 7 She had 37 inches at first. | 22 + 15 = 37

**Now you try**: Start at (0–100), Jump (0–40), Forward / Back; the jump is capped so the end stays in 0–100; "30 + 15 = 45" under the picture. No negative jumps and no "20 + (−15)" (look owed).

**Check** (8 typed of 10 steps)
1. Max has 43 inches of string. He gets 25 more. Start on the number line at ☐. (43) → Jump 2 tens. You land on ☐. (63) → Jump 5 ones. 43 + 25 = ☐ (68). Look here: Put together steps 3, 4, 7.
2. A rope is 53 inches long. Ana cuts off 26 inches. Start at ☐. (53) → Jump back 2 tens. (33) → Jump back 6 ones. 53 − 26 = ☐ (27). Look here: Cut off steps 4, 5, 8.
3. Zoe used 18 inches of ribbon. 24 inches are left. Add or take away to find the start? (Add; pick; twin "A rope is 45 inches long. Leo cuts off 12 inches. … what is left?" → Take away, then 45 − 12 = ☐ 33) → 24 + 18 = ☐ (42). Look here: What was there first? step 2.
4. What number is at the dot? (70; 0–100 line, only 0, 50, 100 written) → Jump back 30. Where do you land? (40). Look here: Cut off step 5.

**Practice** buckets: join, cut, compare (half words-first: "Which number sentence finds it?" then a − b), startUnknown (words first: add or take away, then left + used), numberLine. Every jump problem is 3 steps (start, tens, ones), each Show me plays only its own frames. **Test** (10, pass 9): join ×2 and cut ×2 (story bars, no jumps), compare (pick the sentence; find it), start unknown ×2 (words), number line read / jump back.

### Unit 4: Telling Time to 5 Minutes (2.MD.7) — `units/TellingTime5Min.tsx`

**Watch** (pair "Count by 5s" + "Almost the next hour", tabs "a.m. or p.m." and "10 minutes later", decision 9). The hands turn between steps.
- Count by 5s (2:35): 1 It is 2 o'clock. The long hand is on 12. | 2:00 · 2 The short hand is the hour hand. The long hand is the minute hand. (decision 2) · 3 Count by 5s: 5, 10, … 35. [Count by fives: …] · 4 The minute hand is on 7. That is 35 minutes. · 5 The hour hand is just past 2. The hour is 2. · 6 It is 2:35. | 2:35
- Almost the next hour (3:50): 1 What time is it? · 2 The minute hand is on 10. · 3 The 6 is 30 minutes. · 4 Count on by 5s: 35, 40, 45, 50. [fives] | 50 minutes · 5 The hour hand is near 4. It has not got to 4. · 6 The hour is still 3. It is 3:50. | 3:50 · 7 10 minutes later, the hour hand gets to 4. It is 4:00. | 4:00
- a.m. or p.m.: 1 The clock says 7:15. Is it morning or night? · 2 Breakfast is at 7:15. Before noon is a.m. | 7:15 a.m. · 3 Dinner is at 7:15. After noon is p.m. | 7:15 p.m. · 4 Same clock. What you are doing tells a.m. or p.m.
- 10 minutes later (2:55): 1 It is 2:55. What time is it 10 minutes later? · 2 5 minutes later: 3:00. A new hour! · 3 5 more minutes: 3:05. | 2:55 + 10 minutes = 3:05 · 4 All the way around is 60 minutes. That is 1 hour. · 5 Half way around is 30 minutes. That is half an hour.

**Now you try**: the drag clock kept (decision 11) with a short sentence: "It is 3:25. The hour hand is between 3 and 4. The minute hand shows 25 minutes." (no "42% of the way").

**Check** (8 typed of 9 steps)
1. 4:25 — Count by 5s. How many minutes? (25) → What is the hour? (4) → 5 minutes later, it is 4:☐. (30). Look here: Count by 5s steps 3, 5.
2. 7:50 — How many minutes? (50) → What is the hour? (7; 8 → "Not 8 yet.") → In 10 minutes, it is ☐:00. (8). Look here: Count by 5s step 3; Almost steps 5, 7.
3. Sam goes to bed at 8:15. a.m. or p.m.? (p.m.; twin wakes up at 6:45 → a.m.). Look here: a.m. or p.m. step 2.
4. It is 9:55. What hour is it 10 minutes later? (10) → How many minutes past 10? (5) → How many minutes are in 1 hour? (60). Look here: 10 minutes later steps 1, 4.

The mockup's "It is ☐:25 (4)" step repeated the hour; it became "5 minutes later, it is 4:☐" (open question 3).

**Practice** buckets: exactFiveMinMark, hourHandBetween (40–55 minutes), amPmContext (words first), timeRelationships (words first), elapsedTimeCrossHour (always reaches or crosses the hour; hour, then minutes). `reintroEverySolved: 20` kept. **Test** (10, pass 9): minutes ×2, what time (pick; next-hour and swapped-hands traps) ×3, a.m./p.m. ×2, minutes in 1 hour / half an hour, minutes later across the hour (pick).

### Unit 5: Money (2.MD.8) — `units/MoneyWordProblems.tsx`

Coins: real colors and sizes, colored edge, value printed except in Tests; coin words share the edge color (decision 4).

**Watch** (pair "Biggest coins first" + "Bills and coins", tabs "Dollars to cents", "More coins, more money?", "Count up for change"; decisions 3, 8, 9)
- Biggest coins first (d q p q n d p): 1 How much money is here? · 2 Put the biggest coins first. (they slide) · 3 Quarters: 25, 50. · 4 Dimes: 60, 70. · 5 Nickel: 75. · 6 Pennies: 76, 77. · 7 7 coins. 77¢. Count what each coin is worth. | 25 + 25 + 10 + 10 + 5 + 1 + 1 = 77¢
- Bills and coins ($5 $1 $1, q d d): 1 How much money is here? · 2 Bills first, then coins. Biggest first. · 3 Bills: $5, $6, $7. · 4 Coins: 25¢, 35¢, 45¢. · 5 $7 and 45¢. · 6 We can also write $7.45. The dot comes between the dollars and the cents. | $7 and 45¢ = $7.45
- Dollars to cents: 1 This is $1.25. How many cents is that? · 2 $1 is 100¢. Like 1 hundred. · 3 2 dimes are 20¢. Like 2 tens. · 4 5 pennies are 5¢. Like 5 ones. · 5 100 + 20 + 5 = 125. $1.25 is 125¢.
- More coins, more money?: 1 Sam has 6 coins. Mia has 2 coins. Who has more money? · 2 Sam: 1, 2, 3, 4, 5, 6. That is 6¢. · 3 Mia: 25, 35. That is 35¢. · 4 Mia has more money, with fewer coins! | 35¢ > 6¢
- Count up for change: 1 A toy costs 65¢. Ana pays with $1. What is her change? · 2 $1 is 100¢. Start at 65. Count up. · 3 Add a dime: 75. · 4 Add a quarter: 100. · 5 Her change is 10¢ + 25¢ = 35¢. | 100 − 65 = 35¢

**Now you try**: tap + quarter / dime / nickel / penny into a purse (up to 10), "Empty the purse"; "2 coins. 35¢." and past 100¢ "That is $1 and 5¢, or $1.05."

**Check** (8 typed of 11 steps)
1. How much money is here? Press and hold a coin to move it. (p d q p n d p = 53¢; the coins move; after a miss they slide into order, the show-it writes the running totals) → How many coins are there? (7). Look here: Biggest coins first steps 2, 3.
2. Ana has 5 pennies. Ben has 2 dimes. Who has more coins? (Ana; pick) → How many cents does Ben have? (20) → Who has more money? (Ben; pick). Look here: More coins step 2.
3. ($1, $5, $1, $1 + 2 dimes, 4 pennies) How many dollars? (8) → How many cents? (24) → Which one shows $8 and 24¢? ($8.24 / $8.42 / $824). Look here: Bills and coins steps 3, 6.
4. A pencil box costs 70¢. Mia pays with $1. Start at 70. Add a nickel. (75) → Add a quarter. (100) → How much change does Mia get? (30). Look here: Count up for change step 2.

Q3 uses $8 (mockup: $7) so it does not repeat the Watch's $7.

**Practice** buckets: countCoins (CoinTray; 1 in 3 draws has blank coins as on the Test; after a miss / the hint the coins slide into order, Show me counts on), billsCoins (CoinTray: dollars, cents, then pick the dot form), change (words first), compare (words first: who has more money, how many cents more), dollarsCents (both ways, words first). `reintroEverySolved: 20` kept. **Test** (10, pass 9; coins blank and movable): count coins ×2, bills dollars, bills pick the dot form, change ×2, compare ×2, $ to ¢, ¢ to $.

### Unit 6: Line Plots and Graphs (2.MD.9, 2.MD.10) — `units/LinePlotsAndGraphs.tsx`

**Watch** (pair "Make a line plot" + "Picture graph to bar graph", tab "How many more? In all?")
- Make a line plot (5, 6, 6, 7, 6, 8, 5): 1 We measured 7 pencils. Here are the lengths. · 2 Each pencil gets 1 X above its length. [… 5, 6, 6, 7, 6, 8, 5.] · 3 3 X's above 6. 3 pencils are 6 inches long. [Xs] · 4 7 pencils. 7 X's. Each X is 1 pencil. | 7 X's = 7 pencils
- Picture graph to bar graph (cats 6, dogs 4, fish 3, birds 5): 1 A picture graph. Each picture is 1 pet. · 2 Make a bar for each row. · 3 Now it is a bar graph. The numbers are at the bottom. · 4 Cats 6. Dogs 4. Fish 3. Birds 5. [Read the end of each bar. …]
- How many more? In all?: 1 A bar graph. Read the end of each bar. · 2 Cats 6. Dogs 4. Fish 3. Birds 5. · 3 How many more cats than fish? · 4 Look past the end of the fish bar. · 5 Start at 3. Count on: 4, 5, 6. · 6 3 more. | 6 − 3 = 3 · 7 Cats and dogs in all? · 8 Put the bars end to end. · 9 Start at 6. Count on: 7, 8, 9, 10. · 10 10 in all. | 6 + 4 = 10

**Now you try**: Bar graph / Picture graph switch, Red / Blue / Green vote steppers (0–9); "Red 5. Blue 3. Green 6. 14 votes in all."

**Check** (7 typed of 8 steps)
1. Line plot 4, 5, 5, 6, 5, 7: How many X's are above 5? (3) → How many pencils in all? (6) → How many more 5s than 6s? (2). Look here: Make a line plot steps 3, 2; How many more step 4.
2. Cards 3, 4, 4, 5: Make a line plot of the cards. How many X's go above 4? (2) → How many X's in all? (4). Look here: Make a line plot step 2.
3. Bar graph apples 7, bananas 4, grapes 5, pears 2: How many apples? (7) → How many more apples than bananas? (3). Look here: Picture graph to bar graph step 4; How many more step 4.
4. Picture graph cats 6, dogs 3: Cats and dogs: how many in all? (9) → Which has the most? (Cats; pick). Look here: In all step 8; read step.

The mockup's Q2 was "Tap above each number to put the X's". KCheck has no tap-to-place step, so it became "How many X's go above 4?" with the X's flying up in the show-it (open question 4).

**Practice** buckets: buildLinePlot, readLinePlot, pictureGraph, barGraph, combine, compare; plus **"Count by 2s (challenge)"**, an optional type (not in Mixed, no stars, does not lock "Try one like it"; decision 10). **Test** (10, pass 9): cards → X's, read a line plot, how many more on a line plot, picture graph count / most, bar graph read, in all ×2, how many more ×2.

## Checks run

- `npx tsc --noEmit -p tsconfig.app.json`: clean.
- `npx eslint` on the lab folder, the shell and `StepFrameKit.tsx`: 0 errors (react-refresh "only export components" warnings, as in the other labs).
- `npx vite build`: builds.
- `node scripts/english-check.cjs --grade 2` on every lab file: 37 flags, none over the length limit in task text. Fixed: 4 long screen sentences (Key Ideas, Unit 1 goal) and 3 passives. Left: homophone notes (cents / whole are taught words), "in all" (taught with a "Do not take away" reason), "Whose … ?" (needed), the shell's home-page joined text (shared with the other MG5 shells).
- Brute force (scratch script, deleted): every Practice type × bucket 400 draws, every Test question 300 draws, the Module Test once. 0 errors after fixes: bucket always the one asked for, every number answer a whole number ≥ 0, no NaN / undefined text, no negative jumps, every choice set has 2+ different options with the right one in it, and no wrong-answer reason fires on a right answer (4 such reasons were fixed: a start number equal to the length, a difference equal to the shorter length, a jump equal to the start, a minute count equal to the hour).
- Headless Edge (temporary harness at the pel-sr-ims root, own port 9777 and profile, both deleted / closed): `screenshots/` has, for every unit at 375, 820, 1024, 1280 and 1440 wide, the Watch pair (`uN-pair-W.png`) and the first Check with the number pad open (`uN-check-W.png`), plus the Unit 5 coin drag while held and after the drop (`u5-coin-drag-holding-W.png`, `u5-coin-drag-dropped-W.png`). Found and fixed with them: the ruler was cut off at the right of the stage (StepFrameKit box width), and "60" and "62" printed on top of each other on the number line (a tens label now gives way to a marked number next to it).

## Open questions / not checked

1. **Not checked on screen**: the shell inside the student portal (login), every Check step's wrong / Look here / show-it flow, the Practice and Test screens, dark mode, read-aloud voice, real iPad touch on the coin drag (desktop mouse drag was checked).
2. **Check numbers that differ from the approved table** (so a Check answer is not a Watch answer): U2 Q2 pencil 10 / crayon 2 (table 8 / 3), U2 Q3 14 / 11 (table 14 / 9), U5 Q3 $8 and 24¢ (table $7). U5 Q1 keeps the table's coins (1 quarter, 2 dimes, 1 nickel, 3 pennies = 53¢) but asks the total in one typed step plus "How many coins?" instead of the table's three running-total steps, because the student can move the coins. OK?
3. U4 Q1's 3rd step: "5 minutes later, it is 4:☐" (30) instead of the table's "It is ☐:25" (4, the hour again). OK?
4. U6 Q2: no tap-to-place in KCheck, so the student types how many X's go above 4; the show-it flies the X's up. A tap-to-place Check step would be a shared KCheck change. Want it?
5. U1 Q4 (door, about 7 feet) has the same answer as the last Watch step of "Guess, then measure" (as the approved table has it). Keep, or ask about a school bus (about 40 feet)?
6. Pictures sit at their natural size (about 340 px) inside the wider pair boxes at 1280+; they do not grow. Same as MG5 Extending.
7. `StepFrameKit.tsx` repeats MG5 Extending's `Moves.tsx` helpers (checkPic, planVisual, wordFirst); Extending could move to it later.
