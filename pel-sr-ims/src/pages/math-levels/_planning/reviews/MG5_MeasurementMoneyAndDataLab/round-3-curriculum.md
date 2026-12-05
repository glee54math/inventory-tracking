# MG5 Measurement, Money & Data — Round 3 curriculum and design review (last round)

- **Lab:** MG5 Measurement, Money & Data (`MG5/MG5_MeasurementMoneyAndDataLab.tsx`, `MG5/MeasurementMoneyAndDataLab/`), after the round-2 fixes. Also the round-2 shared changes: `shared/engine/types.ts` and `StepProblem.tsx` (optional 4th argument `prev` to a custom step's `render`), `shared/components/KCheck.tsx` (tap to place only), and `shared/tts/mathSpeech.ts` ("ay em" / "pee em", the sentence pause).
- **Round:** 3 (re-review; the last round allowed). **Date:** 2026-12-04. **Reviewer:** curriculum-design checker (read-only on code).
- **Band assessed:** 2nd grade: short sentences plus pictures, taught words may be asked, one item at a time, 40% or more typed. The shell reads aloud. Students include first-timers and older students who are behind, working on an iPad.
- **Inputs:**
  - `round-2-curriculum.md`, `round-2-english.md`, `round-2-merged.md`, `round-2-fixes.md` (including its "Noticed, not fixed" list)
  - `decisions-2026-12-04.md`
  - `screenshots/r2-*`
  - `git diff` of the shared files
- **IDs:** `MMC3-nn` for new findings; round-2 IDs are kept in the status table.
- **How I checked:**
  - **Brute force:** a throwaway esbuild bundle in the scratchpad (`scratchpad/r3c/bf.tsx`, `rep.tsx`):
    - 1,500 draws of every Practice type;
    - 1,500 sittings of every Unit Test and the Module Test (3,000 for repeat checks);
    - answer spread for every typed step;
    - "step 2 = step 1" checks;
    - grading of tap boards (right, empty, one off);
    - an answer number showing in the prompt or hint;
    - repeated questions within one sitting;
    - how often guessing alone passes.
  - **Browser:** headless Edge (CDP on 9851, its own profile) against a throwaway harness page at the repo root that loads the **full lab shell**, with Vite on 9850. The voice was replaced with a logger, so every spoken line is recorded. Touch was on at 820×1180, with a spot check at 375. I walked:
    - **Unit 2 Check, question 1, the full ladder.** Wrong once, then wrong a second time, then tapped "Look here!", then wrong a third time ("show it"), then right. Then its two follow-ups: a typed one (2 misses) and a pick with its twin.
    - **Unit 4 Check, the full ladder.** Question 1 and its two follow-ups (3 misses each), question 2 (the reason line on a wrong try), and question 3's pick and twin.
    - **Unit 2 Practice "Look at the units", the full ladder.** Wrong, then wrong again (the "New problem" button turns into "Try one like it"). Then Show me, Got it, finish, and "Try one like it", which drew a different problem, solved clean.
    - **Unit 2 Practice Mixed, 9 solves** to check the stars.
    - **Unit 4 Practice:** "Time facts" (half hour) and "Minutes later" landing on :00, each with 2 misses and Show me.
    - **Unit 6:** the "Now you try" colors, Practice "Make a line plot" and "Draw a graph" (colors, cell size, width at 375), and the Test's tap board through Done, "Previous question", and a change made after going back.
  - **Cleanup:** the harness, the server, the browser and the profile are closed and deleted.
  - **Screenshots** are in the scratchpad: `C:\Users\GABRIE~1\AppData\Local\Temp\claude\9e6f54297e792395\675385a7-62b0-45a6-a6b3-93ac186f5331\scratchpad\r3c\shots\`.
  - **Type check:** `tsc --noEmit -p tsconfig.app.json` is clean.

## 0. Status of last round's fixes

| ID | Status | Evidence |
|---|---|---|
| MMC2-01 Color words in other colors (Major) | **Fixed** | Browser: in the "Now you try", every "Red" is rgb(220,38,38), every "Blue" rgb(37,99,235) and every "Green" rgb(22,163,74). In Practice "Draw a graph", the labels have the same colors and match the bars (`u6-prac-drawgraph-820`). |
| MMC2-02 Two number lines in Practice "Make a line plot" | **Fixed** | Step 1's picture is only the cards row. The tap board is the one line on screen (`u6-prac-lineplot-start-820`). |
| MMC2-03 "Count the cards" after the cards are gone | **Fixed** | The hint is now "Count every X. 1 X for each …" (3 places). |
| MMC2-04 The Test board is lost on "Previous question" | **Fixed** | I built a board, tapped Done, then "Previous question": the same board came back with Done turned on. I changed it after going back, tapped Done and went back again: the change was kept (`u6-test-q1-after-previous`). |
| MMC2-05 Test review says "Line plot" | **Fixed** | `LinePlotsAndGraphsTest.tsx:49-50`: the review now shows the counts ("4: 0, 5: 2, …"). |
| MMC2-06 Tap cells too small, labels don't say the count | **Fixed at 820; new problem at 375** | At 820, the cells are 44×44 and a label reads "6: 2 X's. Tap to take one away.". No console warnings. At 375, "Draw a graph" makes the page wider than the screen (MMC3-05). |
| MMC2-07 Bed picture not to scale | **Fixed** | The bed, the tape and the meter sticks are drawn to scale, and the 2nd stick runs past the foot. The caption is "almost 2 sticks: about 2 meters" (`screenshots/r2-u1-watch-bed-to-scale-1280.png`, `scenesLength.tsx:183-197`). |
| MMC2-08 "Minutes later" answer is 5 most of the time; never on the hour | **Fixed** | Minutes answers: 5 → 33%, 0 → 31%, 10 → 25%, 15 → 11%. Landing on :00 is asked. In the browser, step 2's picture is the start clock (4:50), and Show me plays 4:50, +5, +5, 5:00 and says "It is 5:00. 0 minutes past 5." |
| MMC2-09 Half-hour step repeats step 1's answer | **Fixed, but the picture is wrong** | Step 2 never equals step 1 (0 of 1,500 draws). Answers: 40/50 at 19% each, 35 17%, 45 16%, 55 14%, a new hour 15%. **But** step 2's picture and Show me play a 12:00 clock, not the step's 4:15 (MMC3-02). |
| MMC2-10 "Look at the units": the typed step is always 12 or 100 | **Fixed, with a new problem** | Step 1 answers: 100 16%, 36 15%, 400 14%, 48 13%, 300 12%, 12 12%. Step 3 (when the smaller unit wins): the most common answer is 10%. **But** the new step "How many inches are in 4 feet?" has no picture that teaches it, and Explore never shows it (MMC3-03). |
| MMC2-11 The trap number can be the answer | **Partly** | The line-plot "count = length" case and the Unit 2 "a = 2b" case are both 0 now. Similar leftovers in Unit 2 "Look at the units", Unit 3 and the line-plot "how many more" question are listed under MMC3-08 (Polish). |
| MMC2-12 "Check it" is always 100 | **Fixed** | Answers 60–95; the most common is 13%. |
| MMC2-13 Unit 2 Test repeats | **Fixed** | 0 repeats in 3,000 sittings. |
| MMC2-14 "Tap the box with that number" on rows with no numbers | **Fixed** | "Read the end of a bar. Fill that many boxes in its row." |
| MMC2-15 Unit 3 leftovers | **Fixed** | The menu labels are "Length story 1" / "Length story 2"; the title matches the story; the add-on hint is "Start at 18. Count on to 36: the tens, then the ones." |
| MME2-01 / -02 (shared speech) a.m./p.m. | **Fixed** | Spoken log: "Sam wakes up at 6 45.", "ay em or pee em?", "Before noon is ay em.", "6 45 ay em." The sentence period is kept. |
| MME2-04, -06, -07, -08, -09, -10, -11, -13, -14, -16 … -21 | **Fixed** | Checked by grep, the brute force and the browser. Example: the Unit 4 hour step says "The hour hand is not at 5 yet. Which number did it pass?". |
| MME2-12 Stories with 4 sentences | **Partly** | The start-unknown stories now have 3 sentences. The Unit 3 Test's "How much longer? Which number sentence finds it?" still has 4, in every sitting (MMC3-06). |
| MME2-23 vocabulary.md | Not checked | It is a planning document; there is nothing for students in it. |
| **Shared: `types.ts` / `StepProblem.tsx` (`prev`)** | **No regression** | Only one other custom step in any lab (MG2 Unit 7 "Pick a way", `AddingTwoDigitOneDigit.tsx:619`) uses 1 argument and calls `onDone()` with nothing, which still submits "done". Widgets that pass a click event still submit "done". `tsc` is clean. |
| **Shared: `KCheck.tsx`** | **No regression** | The diff adds 446 lines and removes none. Only MG5 Measurement uses the tap-to-place parts (grep). |
| **Shared: `mathSpeech.ts`** | **No regression from this round** | The a.m./p.m. token matches only a standalone "a.m."/"p.m." (the word rule cannot start inside a word). **But** an older shared speech rule mispronounces "A" all over this lab (MMC3-01). |
| **New `noRepeat` wrapper** | **Works** | Repeats in one sitting: Units 2–5 0%. Every wrapped question maker builds its prompt as a string, so the comparison works. (If a future question maker's prompt and explanation are both pictures or other non-text content, the wrapper can't compare them. It would then redraw 30 times every time and still allow repeats. See rule gap 4.) |

**Totals:**
- 21 Fixed.
- 3 Fixed, but with a new problem: MMC2-06, -09, -10.
- 2 Partly: MMC2-11 and MME2-12.
- 0 Not fixed.
- No regressions in other labs from the round-2 shared changes.

## 1. Verdict

**Ready for students after small fixes.** No Blocker or Major is left. The full help ladder works in both Checks and in Practice I walked:
- The 1st miss gives a reason line and rings the picture.
- The 2nd miss adds a "Look here!" button that points to the right Watch step.
- In a Check, the 3rd miss "shows it" with a moving picture. In Practice, the 2nd miss opens Show me.
- "Try one like it" draws a different problem of the same kind, and the problem-type switch is locked until it is solved.
- Stars are honest: "You got a ⭐!" showed only when a star really lit up. The other wrap-ups were "Solved, with help.", "Only Mixed problems earn stars.", "Good! Keep going for a star." and "You have all the stars here!".

The biggest thing left is the voice. Every story that starts "A …" is read "ay pencil", "ay rope", "ay blue strip" (MMC3-01). This comes from an older shared speech rule and affects about 20 lab files. After that come two pictures that don't show the step being asked (MMC3-02, MMC3-03).

## 2. Top 5 changes

1. **MMC3-01 (shared speech):** "A" followed by a colored word or a number is read as the letter "ay". Make it the article again.
2. **MMC3-03:** "How many inches are in 4 feet?": draw the feet as 12-inch pieces that count 12, 24, 36, 48 (meter sticks for 100, 200, …). Also decide whether this conversion stays (Ask user).
3. **MMC3-02:** "Time facts": step 2's clock should show the step's own time (4:15 moving to 4:45), not a 12:00 clock.
4. **MMC3-04:** "a orange strip" → "an orange strip" (in every Unit 2 Check, and in some Practice draws).
5. **MMC3-05:** On a phone, let the "Draw a graph" board shrink, so the page isn't wider than the screen.

## 3. Scorecard

Layers: 1 Standards, 2 Audience, 3 Learning arc, 4 Getting unstuck, 5 Pictures, 6 Math/misconceptions, 7 Mastery, 8 Device.

| Unit | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| 1 Measure and Estimate | Strong | OK ("ay paper clip", MMC3-01) | Strong | Strong | Strong | Strong | Strong | Strong |
| 2 Two Units | OK (multi-foot conversion goes past 2.MD.2: Ask user, MMC3-03) | OK ("ay pencil", "a orange strip") | OK (the new typed skill is first seen in Practice) | Strong (ladder walked) | **Weak** (step-1 picture is only labels, MMC3-03) | Strong | Strong (honest stars walked) | Strong |
| 3 Length Stories | Strong | OK ("ay rope", 4-sentence Test item) | Strong | Strong | Strong | OK (a = 2b leftovers, Polish) | Strong | Strong |
| 4 Time | Strong | Strong (ay em / pee em) | Strong | Strong (ladder walked) | **Weak** (Time facts step 2 shows a 12:00 clock, MMC3-02) | Strong | Strong | Strong |
| 5 Money | Strong | Strong | Strong | Strong | Strong | Strong | Strong | OK (coin drag: iPad hand check) |
| 6 Graphs | Strong | Strong (colors right) | Strong | Strong | Strong | OK (Polish leftovers) | Strong | OK (375 px overflow, tall empty board) |

## 4. All findings

Severity counts: **Blocker 0 · Major 0 · Minor 6 · Polish 5.**

### Across the lab (shared)

**MMC3-01 · Minor · Layer 2/8 · The voice reads "A pencil" as "ay pencil" (shared speech, all labs)**
- **Who:** everyone who listens, most of all the first-timer who relies on the voice. "Ay rope is 62 inches long" sounds like a letter label, and a non-reader may hear "A rope" as a name.
- **Evidence (spoken log):**
  - "ay pencil on an inch ruler." (Unit 2 Watch step 1, which plays before every Unit 2 Check)
  - "ay blue strip and a orange strip start at 0." (Unit 2 Practice "How much longer?")
- **Where it happens in this lab:**
  - `diagrams/scenesLength.tsx:164,264,316`
  - `diagrams/scenesLine.tsx:158`
  - `units/LengthWordProblemsNumberLine.tsx:518,547`
  - `units/MeasuringEstimatingLength.tsx:393`
  - These lines are Unit 1 estimate stories, the Unit 2 Watch / Check / Practice, and the Unit 3 cut / add-on stories and Watch.
- **Cause:**
  - `shared/tts/mathSpeech.ts:186-193` `isLetterA`, added in MG4 round 1 (E1-09, already committed in `28fb575`, not part of this round).
  - JSX like `A {name} on an …` or `A <A>{na}</A>` splits into text nodes, and `reading.ts:110-121` reads each one by itself. The node "A " has nothing after it, so `isLetterA` treats it as the letter A and says "ay".
- **Scope:** about 20 files in other labs have the same pattern, for example:
  - MG5 Even/Odd `RectangularArraysFindingTotal.tsx` (8 places);
  - MG4 `MovingPictures.tsx` (5);
  - MG8, MG10, MM1, MK3, MK4.
  - Command: `grep -rnE "(^|>|\s)A (\{|<[A-Za-z])" --include=*.tsx`.
- **Fix (shared, 1 line):** in `isLetterA`, return false when the text node ends in whitespace after the "A":

  ```ts
  if (next === "" && rest !== "") return false;
  ```

  A real label is written "A." or "A," or ends the node with no space. Then re-check MG4 round 1's cases ("Shape A.", "A or B?", a button "A"), which still say "ay".
- **Click path:** Unit 2 → Explore. The first Watch step reads "ay pencil on an inch ruler."

### Unit 4 · Telling Time

**MMC3-02 · Minor · Layer 5 · "Time facts": step 2's picture is a 12:00 clock, not the time in the question**
- **Who:** a student who looks at the clock to get unstuck, as the 1st-miss line tells them to ("Not yet. Look at the picture and try again.").
- **Evidence (browser, `u4-facts-half-15-step2-showme.png`):**
  - The question is "It is 4:15. Half an hour later, it is 4:☐."
  - After 2 misses, the picture is a clock reading **12:05 with "+5"**, and Show me plays "Halfway around is 30 minutes. That is half an hour."
  - Only the text says "15 + 30 = 45. It is 4:45."
  - A student who reads the clock gets 12:30 or 30, which the step's own reason calls wrong ("30 minutes is how long. Start at 15 and count on.").
- **Code:**
  - `units/TellingTime5Min.tsx:411-428`. `const f = laterFrames(12, 0, 5)` is used for both steps; step 2 is `{ from: f.at.half, to: f.at.half }`.
  - The 1-hour version ("It is 7:00. 1 hour later") has the same mismatch. That part was there before round 2.
- **How often:** every "Time facts" draw. Step 2's picture is only seen after a miss or in Show me, because the picture comes after the words.
- **Fix:** build step 2's picture from the step's own time:
  - Half an hour: `laterFrames(h, m0, 30)`.
  - 1 hour: `laterFrames(h, 0, 60)`, or a clock whose hour hand moves to the next number.
  - Show me sweeps by 5s from the start (15, 20, … 45). Keep step 1's 12:00 picture for "How many minutes are in half an hour?".
- **Click path:** Unit 4 → Practice → "Time facts" → New problem until "Think about half an hour." → type 30 → type a wrong answer twice → Show me.

**MMC3-07 · Polish · Layer 4 · "Does the minute hand pass 12?" when it lands on 12**
- **Evidence:**
  - Practice "Minutes later" lands on :00 in 31% of draws (4:50 + 10 → 5:00). Step 1's hint is "Does the minute hand pass 12?" (`TellingTime5Min.tsx:515`).
  - Check question 2's last step (7:50 + 10 → 8:00) says "The minute hand goes past 12. A new hour starts."
  - The hand reaches 12; it doesn't pass it.
- **Fix:** "Does the minute hand get to 12?" and "The minute hand gets to 12. A new hour starts." (English checker to word.)

### Unit 2 · Two Units

**MMC3-03 · Minor · Layer 3/5 · "How many inches are in 4 feet?" (new in round 2) is never shown, and its picture doesn't help**
- **Who:** the student with a gap who has seen only "1 foot is 12 inches". This step asks something Explore and the Check never show: 2, 3 or 4 feet in inches, or meters in centimeters.
- **Evidence (browser, `prac-u2-wrong1.png`, `prac-u2-showme.png`):**
  - After a miss, the picture is only two labels ("Zoe: 4 feet", "Ben: 3 inches") in a mostly empty box.
  - Show me's picture is the same labels ("Look at the units: 4 feet. 3 inches."). Only the words teach: "12 + 12 + 12 + 12 = 48. 4 feet is 48 inches."
  - The Watch tab "Look at the units" (`ComparingUnitsLengthDifferences.tsx:24`) compares 12 cm with 7 inches. No Watch step or Check question turns feet into inches.
  - Code: `ComparingUnitsLengthDifferences.tsx:539-560` (step 1), with the picture `wordFirst(planVisual(f.frames, [{ from: f.at.units, to: f.at.units }, …]))`.
- **How often:** every "Look at the units" draw (1 in 3 of Unit 2's Mixed draws). 1 foot or 1 meter is asked in about 1 in 4 of them; 2–4 feet or meters in the rest.
- **Fix:**
  - Add a "feet into inches" frame. Lay N one-foot rulers end to end, each labeled 12, under the big stick. Show me counts along them: 12, 24, 36, 48. For meters, use meter sticks: 100, 200, 300.
  - Optionally add one step to the "Look at the units" Watch tab (2 feet = 12 + 12 = 24 inches). Its Look here then has a spot to point to.
- **Ask user (scope):** CA CCSS 2.MD.2 asks students to measure with two units and tell how the numbers relate to the unit size. Changing several feet to inches is a grade-4 standard (4.MD.1), even though 12 + 12 + 12 is grade-2 adding (2.NBT.6). Options:
  - **A.** Keep it, and add the picture above.
  - **B.** Keep only 1 foot and 1 meter (12 / 100). Make the typed step vary another way, e.g. "How many inches longer?" whenever the smaller unit wins.
  - **C.** Keep 2 feet at most.

**MMC3-04 · Minor · Layer 2 · "a orange strip" in the Check and Practice**
- **Evidence:**
  - `diagrams/scenesLength.tsx:316`: `A <A>{na}</A> and a <B>{nb}</B>. Both start at 0.`, with Check question 3's `longerFrames(14, 9, "blue strip", "orange strip", …)` (`ComparingUnitsLengthDifferences.tsx:69`). Every student sees "A blue strip and a orange strip." in the Check's picture caption.
  - `units/ComparingUnitsLengthDifferences.tsx:469`: the Practice "How much longer?" picture story (1 in 3 pairs × half the draws). Spoken log: "… and a orange strip start at 0."
- **Fix:** use "an" before a vowel sound (an `aOrAn(nb)` helper), or rename the pair "blue strip" / "green strip". (English checker owns the wording.)

### Unit 3 · Length Stories

**MMC3-06 · Minor · Layer 2 · The Unit 3 Test's "Which number sentence finds it?" is 4 sentences (the fixer's noticed item)**
- **Evidence:** `units/LengthWordProblemsNumberLineTest.tsx:56-65`. Every sitting's Q5 reads "The rope is 40 centimeters. The string is 30 centimeters. How much longer is the rope? Which number sentence finds it?". Module Test Q13 uses the number form, which is 3 sentences.
- **Fix:** "The rope is 40 centimeters and the string is 30 centimeters. How much longer is the rope? Which number sentence finds it?" (English checker to word.)

### Unit 6 · Graphs

**MMC3-05 · Minor · Layer 8 · "Draw a graph" makes the page wider than a phone screen**
- **Who:** a student on a phone-size screen. The iPad (820) is fine.
- **Evidence:**
  - Browser at 375×812: the page is 649–659 px wide on "Draw a graph". The step's `control-row` is 550 px wide, and the whole lab zooms out (`u6-prac-drawgraph-375.png`).
  - The other Unit 6 types stay at 375–397 px.
  - The board is inside `FitWidth` (`shared/components/KCheck.tsx:973`). But the wrapper around it in the step's control row doesn't shrink, so `FitWidth` never scales it down.
- **Fix:** let the tap board's wrapper shrink: `minWidth: 0` and `width: 100%` on the `TapBuildInput` / `BuildCheck` wrapper (or on the `control-row` child). Then `FitWidth` scales the board on phones and keeps 44 px cells on the iPad. Check it at 375, 820 and 1280.

**MMC3-10 · Polish · Layer 8 · The empty line-plot board is always 6 rows tall (the fixer's noticed item)**
- **Evidence:** the board is 264 px tall (6 rows × 44 px) even when the tallest stack is 3, so the Check button sits far below.
- **Fix:** rows = `max(4, most + 1)`, where `most` is the tallest stack plus one row of room.

**MMC3-11 · Polish · Layer 8 · The selected-type highlight spans two rows when the type menu wraps (shared `Segmented`)**
- **Evidence:** `u6-prac-lineplot-start-820.png`. With 9 types, the menu wraps to 2 rows, and the white "selected" pill behind "Make a line plot" also covers "In all" below it. It is unclear which type is on.
- **Fix:** place the pill on the selected button itself (its own background), not as a sliding pill sized from the first row. Spot-check other labs with more than 6 types.

### Across units (Polish)

**MMC3-08 · Polish · Layer 6/7 · Trap numbers that can still be the answer (MMC2-11 leftovers)**
- **Readings:**
  - **Unit 2 "Look at the units":** "24 inches vs 1 foot" makes step 3's answer (12) the same as step 1's (12), in 1.1% of draws. Cause: `smallN = randInt(12*bigN + 1, 12*bigN + 12)` in `ComparingUnitsLengthDifferences.tsx:461`; use `+ 11`.
  - **Unit 3 cut and compare, where one length is double the other:** "A ribbon is 30 inches. Max cuts off 15 inches." and "18 + ☐ = 36" make the given number the answer. Copying it is graded right:
    - Test Q3 / Q4: about 1–1.5% of sittings;
    - Test Q6: 1.5%;
    - Module Test Q12 / Q13: 2%;
    - Practice: 0.2%.
    - Code: `logic.ts` `cutDraw`.
  - **Line plot "How many more X's are above 6 than above 4?":** the answer is one of the two lengths named in the question, so typing a label (the length trap) is graded right:
    - Practice: 1.7%;
    - Test Q3: 1.7%;
    - Module Test Q27: 2.5%.
- **Fix:** redraw when `a === 2 * b` in `cutDraw`, and when the difference equals either label in the line-plot "how many more" question.

**MMC3-09 · Polish · Layer 6 · "3 meters vs 1 centimeter" (the fixer's noticed item)**
- **Evidence:** the "plain" kind (bigger unit with a bigger number) uses `smallN = randInt(1, bigN - 1)` (`ComparingUnitsLengthDifferences.tsx:470`). In metric, that is a 1–3 centimeter stick. A grade-2 student can't picture a 1 cm stick.
- **Fix:** use feet only for the plain kind ("4 feet vs 3 inches" is a real stick). Or draw metric plain as "3 meters vs 2 meters" and skip the unit lesson for that draw.

### Not findings (checked)

- **Unit 1 Test Q1 and Q3:** same words and answer in 2.6% of sittings ("How many inches long is the marker?", 6). One ruler starts at 0 and the other doesn't, so these are different skills with different pictures. Q2 = Q4 for centimeters in 1.9%. That's fine, and it is even a useful contrast.
- **Unit 6 Test Q4/Q6 and Q9/Q10:** same words and count in 0.2–0.3% of sittings, but they are two different graphs. As the fixer said, leave them.
- **Guessing alone passes no Test:** 0.00% for every Unit Test and the Module Test.

## 5. Persona walkthrough highlights

- **The guesser in the Unit 2 Check** types 7, then 6, for "How many inches long is the ribbon?":
  - 1st miss: "It starts at 0. Read the end on the inch ruler." and the picture is ringed.
  - 2nd miss: the same line, plus a big "Look here!" button. Tapping it scrolls to the Watch and says "Look here. Read the end on the inch ruler. It ends at 6. 6 inches."
  - 3rd miss: the picture shows it, with "It ends at 4. 4 inches.".
  - They type 4. They can't get past the Check without reading the ruler.
- **The student with a gap in Unit 4 Practice "Time facts"** answers 30 for half an hour, then gets stuck on "It is 4:15. Half an hour later, it is 4:☐." The line says "Look at the picture". The picture is a clock at 12:05 with "+5", and Show me sweeps it to 12:30 while the words say 4:45. A student who trusts the clock types 30 (MMC3-02).
- **The procedure-follower in Unit 2 "Look at the units"** knows "1 foot is 12 inches". Then they meet "How many inches are in 4 feet?" for the first time:
  - The hint ("Add 12 for each foot") and Show me ("12 + 12 + 12 + 12 = 48") get them through.
  - The picture is only "4 feet / 3 inches".
  - "Try one like it" then asks "How many inches are in 2 feet?", and they solve it clean. Words are teaching where a picture should (MMC3-03).

## 6. What's working well

- **The help ladder is complete and consistent.** Checks: a reason line → Look here (to the right Watch step) → show it. Practice: a hint and the picture after a miss → Show me (a moving picture + "Here's how") → Got it → "Try one like it". The retry is never the same problem; in 3 retries it was a different problem of the same kind every time. "New problem" turns into "Try one like it", and the type switch stays locked until the retry is solved.
- **Honest stars.** Over 9 Mixed solves, "You got a ⭐!" appeared exactly when the star count went up (1 → 5). A tapped "Show hint" gave "Solved, with help." and owed a retry. A clean single-type solve said "Only Mixed problems earn stars."
- **The round-2 Major is gone.** Red is red, Blue is blue and Green is green everywhere.
- **The Test tap board survives "Previous question"**, and its review shows the counts.
- **The spread of answers is healthy.** Most typed steps have no answer above about 35%, and "Minutes later" now lands on the hour, as the Test does.
- **The speech changes work.** "ay em" / "pee em" are said right, sentence periods are kept, "blank o'clock" and "1 cent" are said right, and nothing else changed.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. **A text node that ends in "A " is the article.**
   - *Source:* MG5 Measurement round 3 (MMC3-01).
   - *Scope:* all labs, all grades (shared speech).
   - *Proposed sentence:* "Speech rules that look at the next word must not treat the end of a JSX text node as the end of the sentence; test every speech rule on `A {name} …` and `A <span>…</span>` as well as plain strings."
2. **A follow-up step's picture shows that step's own numbers.**
   - *Source:* MG5 Measurement Unit 4 Time facts (MMC3-02).
   - *Scope:* all grades.
   - *Proposed sentence:* "When a step brings in new numbers (a start time, a new length), its stuck picture and its Show me are built from those numbers, not reused from the step before; open Show me on every step and compare the picture's numbers with the prompt's."
3. **A new typed skill added by a fix gets a picture and an Explore spot.**
   - *Source:* MG5 Measurement Unit 2 (MMC3-03).
   - *Scope:* all grades.
   - *Proposed sentence:* "A fix that adds a new kind of question (a conversion, a new operation) also adds the picture that teaches it to Show me and one Watch step that shows it, or the reviewer asks the user whether the skill is in scope."
4. **Comparing questions for "no repeats" must compare what the student sees.**
   - *Source:* MG5 Measurement round-2 `noRepeat` (`logic.ts:10-19`).
   - *Scope:* all labs.
   - *Proposed sentence:* "A no-repeat check compares the question's text and its picture data (numbers, counts), not just string prompts; a JSX prompt must not compare as empty."
5. **The article fits the noun.**
   - *Source:* MG5 Measurement "a orange strip" (MMC3-04).
   - *Scope:* all grades.
   - *Proposed sentence:* "Generated text that puts 'a' before a name drawn from a list uses an a/an helper; the brute force flags 'a [aeiou]'."

## 8. What Mr. Lee must check by hand on an iPad

- **The voice in Safari:**
  - "ay em" / "pee em" (it should sound like A.M. / P.M., not "aim" or "pem");
  - "6 45" and "4 oh 5" times;
  - "blank o'clock";
  - Watch captions with times split by color ("It is 2: 35.");
  - whether "ay pencil" is as jarring as it looks in the log (MMC3-01).
- **Touch:**
  - Unit 5 coin press-and-hold drag (Practice and Test; the coins should follow the finger, and a wrong total should slide them into order);
  - Unit 6 tap boards (44 px cells, tapping an X to take it away, no double taps);
  - the Check number pad next to its boxes.
- **"Watch first":** on a fresh student, the Unit 2 and Unit 4 Checks open only after the first Watch example finishes. In the harness this took about 30 s with a fake voice; with a real voice it should feel fine.
- **Phone size (if students use phones):** "Draw a graph" at 375 (MMC3-05).

## 9. What I could not check

- Real iPad touch and Safari speech: all speech was checked as the text sent to the voice, not heard.
- Login through the student portal and saved progress in Firestore. The harness used the guest local cache.
- Real students.
