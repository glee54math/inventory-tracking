# MG5 Measurement, Money & Data — Round 2 curriculum and design review

- **Lab:** MG5 Measurement, Money & Data (`MG5/MG5_MeasurementMoneyAndDataLab.tsx`, `MG5/MeasurementMoneyAndDataLab/`), after the round-1 fixes, plus the round-1 shared changes (`shared/components/KCheck.tsx` tap to place, `shared/tts/mathSpeech.ts`, `shared/engine/types.ts`, `StepProblem.tsx`, `UnitTest.tsx`; `shared/anim/StepFrameKit.tsx` was not changed in round 1).
- **Round:** 2 (re-review). **Date:** 2026-12-04. **Reviewer:** curriculum-design checker (read-only on code).
- **Band assessed:** 2nd grade (short sentences + pictures, taught words may be asked, one item at a time, ≥40% typed), read-aloud shell, first-timers and behind older students on iPad.
- **Inputs:** `round-0-build.md`, `round-1-curriculum.md`, `round-1-english.md`, `round-1-merged.md` (with Mr. Lee's decisions), `round-1-fixes.md`, `decisions-2026-12-04.md`, `screenshots/r1-*`, `git diff` of the shared files.
- **IDs:** `MMC2-nn` (as the caller asked).
- **How I checked:**
  - **Brute force** (throwaway esbuild bundle in the scratchpad): 1,500 draws of every Practice bucket, 1,500 sittings of every Unit Test and the Module Test. It checked:
    - who wins and which way the answer goes;
    - that every draw has a typed step;
    - grading of every tap board (right, empty, one off);
    - printed answers in prompts, hints and pictures;
    - the cents total in the Bills and coins picture and the final time in the Minutes later picture;
    - plurals, undefined or NaN in the text;
    - repeated Test questions.
  - **Browser:** headless Edge (CDP on port 9831, its own profile) against a throwaway harness page at the repo root (Vite on 9830). I walked:
    - Practice "Make a line plot" and "Draw a graph" with touch at 820×1180: wrong, wrong, Show me, then right;
    - the Unit 6 Test's tap questions, including Done, Previous question, the keyboard and the review list;
    - coin dragging in Unit 5 with emulated touch;
    - the Unit 6 "Now you try".
  - **Cleanup:** the harness, the server, the browser and the profile are closed and deleted.
  - **Screenshots:** in the scratchpad (throwaway) at `C:\Users\GABRIE~1\AppData\Local\Temp\claude\9e6f54297e792395\675385a7-62b0-45a6-a6b3-93ac186f5331\scratchpad\r2c\shots\`.
  - **Type check:** `tsc --noEmit -p tsconfig.app.json` is clean.

## 0. Status of last round's fixes

| ID | Status | Evidence |
|---|---|---|
| MMC1-01 Money "who has more" | **Fixed** | **Practice:** more coins wins 52%, fewer coins 48%. The first-named person wins 51%. All 6 names win 16–18% each.<br>**Test:** Q7 is always a more-wins pair and Q8 a fewer-wins pair. In each, the first name wins 50%.<br>**Module Test:** random. |
| MMC1-02 "Bigger unit always wins" | **Fixed** | The bigger unit wins 64% and the smaller unit 36% ("20 inches vs 1 foot", "150 centimeters vs 1 meter").<br>Winner position: first 47%, second 53% (Practice and Test). |
| MMC1-03 Operation never chosen | **Fixed** | Join and cut stories now start with "Add or take away?".<br>"What was there first?" is Add 51%, Take away 49%.<br>"Which number sentence?" is the minus form 50% and the add-on form 50% (Unit 2, Unit 3, Unit 3 Test Q5). |
| MMC1-04 Later clock prints the next answer | **Fixed** | The Check Q4 hour step stops at 10:00, and the minutes step has its own picture (`r1-u4-check-q4-step2-own-picture-1280`).<br>Brute force: the Practice "Minutes later" picture never shows the final time before step 2 is done (0 of 1,500).<br>**But see MMC2-08:** the fix narrowed the draws. |
| MMC1-05 Bills picture prints the cents | **Fixed** | Brute force: the cents total never shows on step 2's picture or on step 1's Show me (0 of 1,500). |
| MMC1-06 Guess = measure | **Fixed** | Watch: guess 4, measure 5. Check Q3: guess 6, measure 7. Practice and Test clips are 1 off the real length. |
| MMC1-07 Make a line plot / draw a graph (Mr. Lee: tap to place) | **Fixed, with new problems** | The step is built in Check, Practice and Test, and it grades correctly: 0 wrong grades across every Practice and Test board (right, empty and one-off boards).<br>New problems: MMC2-02, -03, -04, -06, -14. |
| MMC1-08 Dot reading never taught | **Fixed** | New Watch tab "Find the number" (dot at 35). Check Q4's Look here points to it (`LengthWordProblemsNumberLine.tsx:33,45-46,80`). |
| MMC1-09 Pick-only Practice draws | **Fixed** | Every draw of every bucket has a typed or tap step (0 of 1,500 × 26 bucket draws without one). |
| MMC1-10 No zero placeholders | **Fixed** | About 1 in 3 draws has a 0 ($1.05, $2.50). The dropped-zero choice ($1.5 / $2.05) and the "Keep the 0" reason are in. |
| MMC1-11 Door = Watch | **Fixed, with a new problem** | The Watch uses a bed now. The picture doesn't match the words (MMC2-07). |
| MMC1-12 Check Q4 copies the Watch names | Fixed | The Watch uses Mia and Sam. |
| MMC1-13 First-miss reasons tell the answer | Fixed | "Not 8 yet. Which number did the hour hand pass?" |
| MMC1-14 Fixed-answer Unit 2 Test picks | Fixed | Unit 2 Test Q3: the right answer sits in every position about evenly. |
| MMC1-15 Full time never written | Fixed | Step 3 "It is ☐ : ☐", with the swapped-hands reason. |
| MMC1-16 Dots only on tens | Fixed | Dots land on tens and fives about half each. A jump back can end in 5. |
| MMC1-17 No change-unknown stories | Fixed | "How much did she get?" appears in about 25% of draws. |
| MMC1-18 Tools not taught | Fixed | About 1 in 3 "Which unit" draws asks "A ruler or a measuring tape?". The Watch bed step shows the tape. Tools are not in the Test (fine). |
| MMC1-19 Look-here spots | Fixed | Spot-checked: Unit 4 LOOK.six, Unit 5 LOOK.howMany, Unit 6 LOOK.plotMore. |
| MMC1-20 Test repeats | **Mostly fixed** | Unit 3: 0% repeats. Unit 4: 0.1%.<br>Unit 2 Q4 and Q5 (picture "how much longer") are the same question in 3.2% of sittings. Q6 and Q7 are the same in 0.6% (MMC2-13). |
| MMC1-21 One-step Practice types | **Fixed, with new problems** | 2nd steps were added. Two of them repeat or fix the answer (MMC2-09, MMC2-12). |
| MMC1-22 Bar-scale gap | Fixed | Bar-graph scales are evenly spaced (`scenesData.tsx:102`). |
| MMC1-23 | Skipped by the fixer (Polish, reason given) | Agree. |
| MMC1-24 / -25 / -26 | Fixed | — |
| MMC1-27 Coin drag on touch | **Fixed (emulated touch)** | Hold, then drag: the coin ended exactly under the finger (229, 686) both with and without finger moves during the hold. It stops at the tray edge.<br>A real iPad is still not checked. |
| Shared: mathSpeech (MME1-01) | **No regression** | Heard as: "a.m. or p.m.?" → "A M or P M"; "☐:00" → "blank o'clock"; "1¢" → "1 cent". "21¢" and "11¢" still say "cents". "Map." and "Is 7 a multiple?" don't change.<br>No other lab uses "¢", "a.m." or "☐:00". |
| Shared: KCheck / types / StepProblem / UnitTest | **No regression** | All additive.<br>A custom step without `grade` is graded "done" exactly as before. In a Test it still shows "(blank)" in the review.<br>No other lab passes an array to a custom `onDone`: MK4 NewWayFiller calls `onDone(fill)` on its own prop, then calls the engine's `onDone()` with nothing. Other widgets pass a click event, which still submits "done". |

**Totals:** 25 Fixed, 1 Mostly fixed, 4 Fixed with new problems, 0 Not fixed. The shared changes have no regressions.

## 1. Verdict

**Ready after fixes.** The round-1 shortcuts are broken: the brute force shows every winner and both + and − as answers, and every draw has a typed step. Tap to place works and grades correctly in Check, Practice and Test.

One **Major** is left, and it is not new from round 1: color words are drawn in other colors in Unit 6. "Red" has a blue bar and "Blue" has an orange bar. This happens in the "Now you try" every time and in about 1 in 4 graph draws.

The rest are Minors: the fixer's two known tap-to-place leftovers, and narrowed or repeated answers that came with round-1 fixes.

## 2. Top 5 changes

1. **MMC2-01:** Color-named rows get their own color: Red red, Blue blue, Green green, Yellow a dark yellow. The alternative is to drop the color set.
2. **MMC2-04 + MMC2-02:**
   - The Test tap board keeps what the student built when they come back with "Previous question".
   - Practice "Make a line plot" shows only the cards until the plot is made, so there is one number line, not two.
3. **MMC2-08:** "Minutes later" Practice draws more start times, so the minutes answer isn't "5" three times out of four. Include landings on the new hour (:00), which the Test asks 42% of the time.
4. **MMC2-07:** Draw the bed as long as the tape and the 2 meter sticks. Say "almost 2 meter sticks" (6 feet is about 1.8 meters).
5. **MMC2-09 / MMC2-10:** Give the 2nd steps real work: the half-hour step's answer shouldn't always be 30, and "Look at the units" needs a typed step whose answer isn't always 12 or 100.

## 3. Scorecard

Layers: 1 Standards, 2 Audience, 3 Learning arc, 4 Getting unstuck, 5 Pictures, 6 Math/misconceptions, 7 Mastery, 8 Device.

| Unit | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| 1 Measure and Estimate | Strong | Strong | Strong | Strong | OK (bed picture scale) | Strong | Strong | Strong |
| 2 Two Units | Strong | Strong | Strong | Strong | Strong | Strong | OK (trap's typed step is always 12 or 100) | Strong |
| 3 Length Stories | Strong | Strong | Strong | Strong | Strong | Strong | Strong | Strong |
| 4 Time | Strong | Strong | OK (Practice never lands on :00; the Test does) | Strong | Strong | OK | **Weak** (minutes-later answer is 5 in 75% of draws; half-hour step repeats 30) | Strong |
| 5 Money | Strong | Strong | Strong | Strong | Strong | Strong | OK ("Check it" is always 100) | OK (drag checked on emulated touch only) |
| 6 Graphs | Strong (make and draw are done now) | **Weak** (color words in other colors) | OK | OK ("Count the cards" when the cards are gone) | OK (two number lines in Practice) | Strong | Strong | OK (small tap cells; Test board resets) |

## 4. All findings

Severity counts: **Blocker 0 · Major 1 · Minor 8 · Polish 6.**

### Unit 6 · Line Plots and Graphs

**MMC2-01 · Major · Layer 2/5 · Color words are drawn in other colors ("Red" has a blue bar)**
- **Who:** everyone, most of all the first-timer who trusts color and the student who reads slowly. They hear "Red", look for red, and find the blue bar.
- **How often:**
  - The Unit 6 "Now you try" shows it every time: Red, Blue, Green, drawn blue, orange, green.
  - It happens in about 1 in 4 draws of every graph Practice type (picture graph, bar graph, draw a graph, in all, how many more, count by 2s).
  - Unit 6 Test Q4–Q10 and Module Test Q28–Q30 have the same chance.
- **Evidence:**
  - `diagrams/scenesData.tsx:96`: `CAT_COLORS = [BLUE, ORANGE, GREEN, PINK]`. Every row is colored by its position (`:120-121`, `:161-162`, `:132`).
  - `logic.ts:203-208`: the color set (Red, Blue, Green, Yellow). Picture-graph icons are 🟥🟦🟩🟨, so the pictures are the true colors while the names and bars are not.
  - `units/LinePlotsAndGraphs.tsx:66`: `name()` colors each word by its position. Also `:298-302` (Now you try) and `:633` (Draw a graph bars).
  - In the browser: the "Red" label is rgb(47,127,184), which is blue, and the "Blue" label is orange. Screenshots `...\r2c\shots\u6-nowtry-clip-820.png` and `prac-drawGraph-built-820.png` (Draw the picture graph: Green row blue, Blue row orange, Red row green, with 🟥 pictures).
- **Click path:** Unit 6 → Explore → "Now you try" (Bar graph). Or Unit 6 → Practice → "Read the bar graph" until the colors set comes up.
- **Fix:** give the color set its own colors: Red `#dc2626`, Blue `#2563eb`, Green `#16a34a`, Yellow a dark yellow such as `#ca8a04` so it can be read on paper. Do this everywhere a row's color is chosen: frames, `name()`, `KCheck` bar `colors`, the "Now you try" steppers. One way is a helper `catColor(c, r)` that returns the color for a color name and `CAT_COLORS[r]` otherwise. The other way is to replace the color set with a non-color set (e.g., Kites, Balls, Dolls, Drums). The builder rule ("every color word … matches the color the picture draws") already covers this.

**MMC2-02 · Minor · Layer 5/8 · Practice "Make a line plot" shows two number lines (fixer's leftover)**
- **Who:** the first-timer. They tap the picture's line (which doesn't respond), then find the board below.
- **Evidence:**
  - `units/LinePlotsAndGraphs.tsx:399-403`: step 1 is drawn from frame `ask`, which already has the empty line plot (axis, numbers, title) under the cards. The tap board (`:414`) draws a second line with the same numbers.
  - Screenshot `...\r2c\shots\prac-lineplot-start-820.png`.
- **Fix:** during step 1 (not Show me), show only the cards. Either use `cardsRow(data)` as the step-0 picture, or hide the line's pieces with `StillFrame hide` until Show me or done. Keep Show me playing the plot filling in: it's a good model to copy.

**MMC2-03 · Minor · Layer 4 · "Count the cards" after the cards are gone**
- **Who:** the student with a gap who asks for the hint on step 3.
- **Evidence:**
  - `units/LinePlotsAndGraphs.tsx:437`: the hint for "How many X's in all?" is "1 X for each {thing}. Count the cards."
  - Once step 1 is done, the picture is the finished plot and the cards have turned into X's (`prac-buildLinePlot-step2-820.png`).
- **Fix:** "Count every X. 1 X for each {thing}." Or keep the cards row on screen in steps 2–3.

**MMC2-04 · Minor · Layer 8 · Test tap board forgets the board on "Previous question" (fixer's leftover)**
- **Who:** the careful student who goes back to check. Their board comes back empty, "Done" is grayed out, and there is no "Next question" for a tap step. To move on, they must build the whole plot again.
- **How often:** every time a student goes back to a tap question (Unit 6 Test Q1 and Q8; Module Test Q26).
- **Evidence (browser):**
  - Built 2 X's, Done, then Previous question. The board was empty ("filled" showed only the empty-cell highlights) and Done was disabled.
  - `shared/components/KCheck.tsx:1172`: the board always starts from `tapBoardStart(spec)`.
  - `shared/engine/StepProblem.tsx:846-853`: `render` gets no saved inputs.
  - `shared/engine/UnitTest.tsx:245`: `StepInput` has the saved `state`.
- **Fix (shared, additive):** pass the saved inputs to `CustomStep.render` as a 4th argument (`prev?: string[]`). `TapBuildInput` then starts from `tapBoardParse(prev[0], n)` when it is given. Widgets that ignore the argument don't change.

**MMC2-06 · Minor · Layer 8 · Small tap cells, and the board's labels don't say the count**
- **Evidence:**
  - `shared/components/KCheck.tsx:850-855`. At 820 px a line-plot cell is 40×30 px and a bar cell 30×34 px. At 375 px, bars shrink to about 22×25 px. Apple's minimum is 44 px.
  - Every cell in a column has the same `aria-label` ("Put an X above 4", `:886`), so a screen reader never hears how many X's are there.
  - React logs "Updating border borderWidth" warnings (`:1008` mixes `border` and `borderWidth`). The dashed outline can keep the wrong width after the faint "show it" bars go away.
- **Fix:**
  - Raise `PLOT_CH` to about 40 and `BAR_CW` to about 38. The board still fits: 10 boxes is about 480 px.
  - Make the aria-label say the count: "4: 2 X's. Tap to put one more."
  - Write the cell border as `borderStyle`, `borderColor` and `borderWidth`.

**MMC2-14 · Polish · Layer 4 · "Tap the box with that number" for picture rows that have no numbers**
- **Evidence:** `units/LinePlotsAndGraphs.tsx:651`. In "Draw the picture graph", the board has no number scale, only boxes with a gap after 5.
- **Fix:** "Read the end of the bar. Fill that many boxes in its row."

**MMC2-05 · Polish · Layer 7 · Test review says "Correct answer: Line plot" / "Bar graph"**
- **Evidence:**
  - `shared/engine/StepProblem.tsx:86`: `answerText` returns `resultText`.
  - `units/LinePlotsAndGraphsTest.tsx:48,71`.
  - The counts appear only in the explain line below it (browser review list).
- **Fix (lab only):** make the Test's `resultText` the counts, for example "4: 0, 5: 2, 6: 1, 7: 3, 8: 0" and "Green 4, Red 6, Yellow 9".

### Unit 4 · Telling Time to 5 Minutes

**MMC2-08 · Minor · Layer 6/7 · "Minutes later" Practice: the minutes answer is almost always 5, and it never lands on the hour**
- **Who:** the guesser types 5 and is right 3 times out of 4.
- **Evidence:**
  - `units/TellingTime5Min.tsx:468`: `m = 5 * randInt((60 - add) / 5 + 1, 11)`. With add 10 the start is always :55; with add 15 it is :50 or :55.
  - Brute force: step 2's answer is 5 in 75% of draws and 10 in 25%. The start time is only ever :50 or :55.
  - The Unit 4 Test (`TellingTime5MinTest.tsx:64`) lands on :00 in 42% of its "later" questions ("7:50, 10 minutes later → 8:00"). Practice never asks that case. Check Q2 step 3 does.
  - This came with the round-1 fix "draws never land on :00".
- **Fix:** add 10, 15 or 20 minutes to a start between :40 and :55, so the landing is :00 to :15. When it lands on :00, ask step 2 as "It is ☐:00" (the hour) and skip the minutes step, or accept 0 with "0 minutes past 8. It is 8:00." Each minutes answer should come up in no more than about 40% of draws.

**MMC2-09 · Minor · Layer 7 · "Time facts", half hour: step 2's answer repeats step 1's**
- **Evidence:**
  - `units/TellingTime5Min.tsx:438-448`. Step 1 asks "How many minutes are in half an hour?" (30). Step 2 asks "It is h:00. Half an hour later, it is h:☐" (30 again, in 100% of half draws).
  - The 1-hour version varies (h+1).
- **Fix:** start the half-hour step at :15 or :30 ("It is 4:15. Half an hour later, it is 4:☐" → 45, or "4:30 → ☐:00" → 5).

### Unit 2 · Two Units

**MMC2-10 · Minor · Layer 7 · "Look at the units": the only typed step is always 12 or 100**
- **Who:** the guesser. "Whose stick is longer?" is a 2-button pick. The typed step "How many inches are in 1 foot?" is 12 every time (or 100 for meters), and the step-1 hint prints it ("1 foot is 12 inches"). So a guesser earns a clean solve about half the time.
- **Evidence:** `units/ComparingUnitsLengthDifferences.tsx:543-557`. Brute force: step 2's answer is 12 in 50% of draws and 100 in 50%.
- **Fix:**
  - When the smaller unit wins (a third of draws), ask "How many inches longer is Mia's stick than 1 foot?" (20 − 12 = 8; varies).
  - When the bigger unit is 1 foot or 1 meter, ask "1 foot is ☐ inches. Is 9 inches more or less?". Or ask the typed fact before the pick, so the pick follows from it.
  - Keep "Check the units first".

**MMC2-13 · Polish · Layer 7 · The Unit 2 Test can still ask the same question twice (MMC1-20 leftover)**
- **Evidence:** `units/ComparingUnitsLengthDifferencesTest.tsx:168-171`. Q4 = Q5 (same picture, same answer) in 3.2% of sittings; Q6 = Q7 in 0.6%.
- **Fix:** draw Q5 with the other unit than Q4 (inches, then centimeters). Do the same for Q6 and Q7.

### Unit 1 · Measure and Estimate

**MMC2-07 · Minor · Layer 5/6 · The bed picture doesn't match "2 meter sticks fit"**
- **Who:** the student who looks at the picture: the bed is about a quarter as long as the tape and the meter sticks.
- **Evidence:**
  - `diagrams/scenesLength.tsx:183-191`: the bed is a 70 px emoji, the tape is 300 px and the two meter sticks are 300 px.
  - The caption says "A bed is about 6 feet long … 2 meter sticks fit. That is about 2 meters." But 6 feet is about 1.8 meters, so 2 meter sticks don't quite fit.
  - Screenshot `screenshots/r1-u1-watch-bed-steps-1280.png`.
- **Fix:** draw the bed as long as the tape (a side-view bed rectangle about 280 px, or the emoji stretched with `scaleX`). Start the tape at the head and end it at the foot. Say "Almost 2 meter sticks fit. That is about 2 meters." Make the second meter stick run a little past the foot of the bed.

### Unit 5 · Money

**MMC2-12 · Polish · Layer 7 · "Check it: price + change = ☐¢" is always 100**
- **Evidence:** `units/MoneyWordProblems.tsx:518-527`. Brute force: the answer is 100 in 100% of draws. A student types 100 without adding.
- **Fix:** check it the other way, "Check it: 100¢ − 35¢ = ☐¢" (the price), or "Which coins did you count up with?" (from round 1).

### Across units

**MMC2-11 · Polish · Layer 6 · Some draws let the misconception number be the right answer**
- **Readings:**
  - "How many pencils are 4 inches long?" when the count is also 4: 7% of Practice "Read the line plot" draws and 8% of Unit 6 Test Q2. Typing the length (the trap the Check teaches) is graded right.
  - "How much longer" when the longer one is double the shorter (12 vs 6): about 10% of Unit 2 Test Q6–Q7 and Practice draws. Typing the shorter length is graded right.
- **Evidence:**
  - `units/LinePlotsAndGraphs.tsx:461`, `units/LinePlotsAndGraphsTest.tsx:86`.
  - `units/ComparingUnitsLengthDifferences.tsx:398-399`, `units/ComparingUnitsLengthDifferencesTest.tsx:73-74`.
- **Fix:** redraw when `c[big] === big`, and when `a === 2 * b`.

**MMC2-15 · Polish · Layer 3 · Unit 3 small leftovers**
- **Labels give the operation:** the Practice menu labels "Put together" / "Cut off" (`LengthWordProblemsNumberLine.tsx:793-794`) give the answer to "Add or take away?" when the student practices one type. Stars count only in Mixed, so it doesn't break mastery. Neutral labels ("Length story 1 / 2", or one "Length stories" type with both buckets) would make single-type practice honest too.
- **Title doesn't fit the question:** "How much did she get?" draws sit under the title "What was there first?" (`:686`). English checker to word.
- **Hint doesn't fit the sentence:** the add-on number sentence `b + ☐ = a` gets the hint "Jump back the tens …" (`:593`). For that form, use "Start at b. Count on to a."

## 5. Persona walkthrough highlights

- **The first-timer in Unit 6 "Now you try"** taps the red + to give Red more votes. The bar that grows is blue, and the word "Red" is blue. The orange bar is labeled "Blue". They hear "Red 5. Blue 3." and match the color they see, not the word (MMC2-01).
- **The careful student in the Unit 6 Test** builds the line plot, taps Done, then presses "Previous question" to check it. The board is empty, Done is grayed out, and there is no Next button. They must rebuild the plot from the cards to go on (MMC2-04).
- **The guesser in Unit 4 Practice "Minutes later"** types the hour + 1, then "5", and is right 75% of the time. They never meet a time that lands exactly on the hour until the Test asks it (MMC2-08).
- **The procedure-follower in Unit 5 and Unit 2 (fixed)** tries "fewer coins wins" and "the feet side wins". It now fails about half the time, and the wrap-up says why ("Here more coins is more money. Always count what the coins are worth").

## 6. What's working well

- **The round-1 shortcuts are broken, confirmed by the brute force:** money winners and directions about 50/50; the bigger unit wins 64% and the smaller unit 36%; Add/Take away 51/49 for "What was there first?"; minus/add-on sentences 50/50; every draw has a typed step; no answer printed in the pictures that leaked it.
- **Tap to place does the standard's verbs:** students now *make* a line plot and *draw* bars and picture rows in Check, Practice and Test.
  - Each wrong Check gives a short reason that doesn't give away the count ("Too many X's above 5. Tap an X to take it away."; "Look at 5 again. Count the cards that say 5."), rings the wrong column, and offers a hint.
  - Show me plays the plot filling in.
  - Undo by tapping works, and the keyboard (Enter) works.
  - The Test grades empty and one-off boards as wrong.
- **The new Watch tab "Find the number"** teaches the 0–50–100 line, and Check Q4 points to it.
- **The bed Watch step** teaches the tool (measuring tape) and the meter in one place. Only the picture's scale is off.
- **The shared changes are safe:** speech rules only touch "a.m."/"p.m.", "1¢" and "☐:00"; custom-step grading is opt-in; tsc is clean.
- **Coins follow the finger** on emulated touch, during and after the hold.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. **Color-named categories wear their own color.** *Source: MG5 Measurement Unit 6. Scope: all grades.* "When a category is a color word (Red, Blue, …), its label, bar, row and stepper use that color, never a position color; check the 'Now you try' too."
2. **A Test widget keeps its work on 'Previous question'.** *Source: MG5 Measurement Unit 6 Test. Scope: all labs with custom Test steps.* "A custom Test step starts from the inputs it last submitted, so going back never erases a built answer."
3. **A narrowing fix is re-checked for spread.** *Source: MG5 Measurement Unit 4 "Minutes later". Scope: all grades.* "After any fix that removes cases from a generator, the brute force reports each typed step's answer spread; no single answer above about 40%, and every case the Test asks is still in Practice."
4. **A follow-up step never repeats the step before it.** *Source: MG5 Measurement Unit 4 Time facts, Unit 2 Look at the units, Unit 5 Check it. Scope: all grades.* "A 2nd step's answer must not equal the 1st step's answer in most draws, and must not be the same constant every time."
5. **The trap number is never the answer.** *Source: MG5 Measurement Units 2 and 6. Scope: all grades.* "Redraw any problem where the misconception's number (the label, the other length, the count of rows) equals the right answer."

## 8. What I could not check

- Real iPad touch and Safari speech. Coin drag and tap boards were checked with emulated touch only; "A M", "blank o'clock" and "1 cent" were checked as text, not heard.
- The full lab shell through the student portal (login, CFU gate with saved progress). I used a harness with Practice, Test and Explore views.
- Units 1–5 Practice screens in the browser this round (code and brute force only); their round-1 browser checks still stand.
- English wording (the English checker owns it); the wording notes in MMC2-14 and MMC2-15 are for them.
