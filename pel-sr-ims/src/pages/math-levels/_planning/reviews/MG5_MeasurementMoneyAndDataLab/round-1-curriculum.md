# MG5 Measurement, Money & Data — Round 1 curriculum and design review

- **Lab:** MG5 Measurement, Money & Data (`MG5/MG5_MeasurementMoneyAndDataLab.tsx`, `MG5/MeasurementMoneyAndDataLab/`), 6 units + Module Test, new `shared/anim/StepFrameKit.tsx`, new `diagrams/CoinTray.tsx`.
- **Round:** 1 (full review). **Date:** 2026-12-04. **Reviewer:** curriculum-design checker (read-only on code).
- **Band assessed:** 2nd grade (2nd–3rd rules: short sentences + pictures, taught words may be asked, one item at a time, ≥40% typed), with the read-aloud / early-learner shell, for first-timers and behind older students on iPad.
- **Inputs used:** `round-0-build.md`, `decisions-2026-12-04.md` (Mr. Lee's 12 decisions), `look-2026-12-04.md`, `mockup/`, `screenshots/`, the plan `_planning/Grade-2/MeasurementMoneyAndDataLab/plan.md`, `CCSS_K8_STANDARDS_REFERENCE.md` (2.MD.1–10; exact verbs checked against the official CA CCSS wording I know: 2.MD.1 "selecting and using appropriate tools such as rulers, yardsticks, meter sticks, and measuring tapes", 2.MD.7 "tell and write time", 2.MD.9 "generate measurement data … show the measurements by making a line plot", 2.MD.10 "draw a picture graph and a bar graph").
- **IDs:** `MMC1-nn` (as the caller asked; the agent file's `C1-nn` form is replaced).
- **Browser:** headless Edge with a throwaway harness at the pel-sr-ims root (port 9810, own profile; harness files deleted, server and browser closed). Walked wrong → wrong → Look here → wrong → show-it → right on Check Q1 of every unit except Unit 4 (walked there too, plus all of Unit 4's Check), the Unit 4 Watch step player, and coin dragging with emulated touch. Screenshots of those runs were throwaway (scratchpad); the evidence quoted below is from the code and those runs.

## 1. Verdict

**Ready after fixes.** The lab is a big step up (every unit now has a moving Watch, one-at-a-time Checks with Look here, color-matched words, honest stars, a working retry), and Mr. Lee's 12 decisions are honored. But four units teach a **surface shortcut that the lab never breaks** — fewer coins always wins, the bigger unit always wins, "what was there first?" is always Add, and the number sentence is always the minus one — so a student can earn stars and pass Tests with a rule that is false. That is the single biggest reason it is not ready.

## 2. Top 5 changes (ranked)

1. **Break the shortcuts (MMC1-01, -02, -03).** Add draws where more coins IS more money, where the smaller unit wins (20 inches vs 1 foot), where the unknown-start story needs take-away or the change is unknown, and let join/cut stories make the student choose + or −.
2. **Stop pictures from printing the next answer (MMC1-04, -05).** Unit 4's "later" clock shows the digital 10:05 while asking "How many minutes past 10?"; Unit 5's bills-and-coins tray writes the cents total right after the dollars step.
3. **Let students make the line plot and the graphs (MMC1-07).** 2.MD.9 and 2.MD.10 say *make* and *draw*; today they only count and read. (Needs Mr. Lee: a shared tap-to-place / build-a-bar step.)
4. **Every Practice draw needs a typed step (MMC1-09)** — a.m./p.m. (all draws), cents→dollars (half), picture graph "most" (40%) can be starred by guessing.
5. **Teach what the Check asks (MMC1-08, -06, -10):** Unit 3's "number at the dot" has no Watch example; Unit 1's "guess then measure" makes the guess equal the measure; money conversions never have a 0 ($1.05).

## 3. Scorecard

Layers: 1 Standards, 2 Audience, 3 Learning arc, 4 Getting unstuck, 5 Pictures, 6 Math/misconceptions, 7 Mastery, 8 Device.

| Unit | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| 1 Measure and Estimate | OK (tools not taught) | Strong | Weak (Q3 copy; door = Watch) | Strong | OK (guess = measure) | Weak (estimate is exact count) | OK | Strong |
| 2 Two Units | Strong | Strong | OK | Strong | Strong | Weak (bigger unit always wins) | Weak (fixed-answer picks) | Strong |
| 3 Length Stories | OK (no change-unknown, tens-only dots) | Strong | Weak (dot reading never shown) | Strong | Strong | Weak (operation never chosen; start-unknown always Add) | Weak (always Add / always minus) | OK |
| 4 Time | OK (never writes h:mm) | Strong | OK | OK (first-miss "why" tells the answer) | Weak (10:05 printed) | Strong | Weak (a.m./p.m. pick-only) | Strong |
| 5 Money | OK (no zero placeholders) | Strong | Strong | Strong | Weak (cents total printed) | Weak (fewer coins always wins) | Weak (Test answer always 2nd name; pick-only draws) | OK (drag unverified on iPad) |
| 6 Graphs | Weak (never makes a plot / draws a graph) | Strong | OK | Strong | OK (axis gap after 5) | Strong | OK ("most" pick-only draws) | Strong |

## 4. All findings

Severity counts: **Blocker 0 · Major 10 · Minor 13 · Polish 4.**

### Across units / several units

**MMC1-01 · Major · Layer 6/7 · "Fewer coins is always more money" (Unit 5 Watch, Check, Practice, Test, Module Test)**
- **Who:** the procedure-follower. After the Watch (Sam 6 pennies vs Mia 2 coins → Mia) and Check Q2 (Ana 5 pennies vs Ben 2 dimes → Ben), every Practice and Test pair has the same shape.
- **Evidence:** `units/MoneyWordProblems.tsx:483-490` — all 6 `PURSES` pairs put fewer, bigger coins on the winning side (6p<1d, 3n<1q, 4p<1n, 2d<1q, 4n<3d, 7p<1d). `units/MoneyWordProblemsTest.tsx:57-77` — same 5 pairs, and `winner = coinTotal(many) > coinTotal(few) ? p1 : p2` always gives **p2**: the Test answer is the second-named person 100% of the time (also in the Module Test, `ModuleTest.tsx:47`). Click path: Unit 5 → Practice → "Who has more money?"; Unit 5 → Test, Q7–Q8.
- **Fix:** add pairs where more coins IS more money (3 dimes vs 1 quarter; 4 nickels vs 1 dime; 2 quarters vs 3 dimes) and equal-money pairs if wanted ("same"), about half each; in the Test, shuffle which person holds which purse so each name is right 40–60%. Keep the Watch's idea ("count what they are worth, not how many") — it is true both ways. Wrap-up line "More coins is not always more money" stays true.

**MMC1-02 · Major · Layer 6/7 · "The bigger unit always wins" (Unit 2 Watch, Check, Practice, Test)**
- **Who:** the procedure-follower learns "pick the one with feet / meters" instead of comparing.
- **Evidence:** `units/ComparingUnitsLengthDifferences.tsx:487-493` (comment: "The bigger unit always wins here"); `ComparingUnitsLengthDifferencesTest.tsx:81-100` ("the bigger unit wins even with the smaller number"). Watch (12 cm vs 7 in) and Check Q4 + twin (9 in vs 4 ft; 9 ft vs 4 in) also always go to the bigger unit. A student who taps the feet/meters side is right 100% of the time. Builder rule "Verify taught statements from more than one direction" (MK3) applies.
- **Fix:** about 1 in 3 Practice/Test draws where the smaller unit wins and the student must use the unit fact the unit already teaches: "Mia's stick is 20 inches. Sam's stick is 1 foot. Whose is longer?" (20 > 12), "150 centimeters vs 1 meter". Draw the to-scale bars as help. Keep the Watch rule "Check the units first" — it is true for both cases.

**MMC1-03 · Major · Layer 3/6/7 · The student never decides the operation in most length stories (Units 2 and 3)**
- **Who:** the student with a gap (keyword hunter). The builder rule "Word problems: the student decides the operation" is not met.
- **Evidence:**
  - Unit 3 join and cut Practice (`LengthWordProblemsNumberLine.tsx:464-511`): the type labels are "Put together" / "Cut off", the steps say "Jump" or "Jump back", and step 3 prints `a + b = ☐` / `a − b = ☐`. The student only executes.
  - Unit 3 start-unknown (`:579-583`): "Add or take away to find the start?" — the right answer is **Add in 100% of draws**.
  - "Which number sentence finds it?" in Unit 2 (`ComparingUnitsLengthDifferences.tsx:440-445`), Unit 3 (`:537`) and the Unit 3 Test (`LengthWordProblemsNumberLineTest.tsx:60-61`): the right answer is always the minus sentence, written longer-first; the only other button is `a + b`.
  - Only the Check Q3 twin ever makes "take away" right.
- **Fix:** (a) In Unit 3 Mixed, make join and cut start words-first with "Add or take away?" (story wording varied, amounts in either order, as the builder's word-problem rule says), then the jumps. (b) In "What was there first?" add take-away-right draws (start unknown where the student must find what is LEFT, and a change-unknown story — see MMC1-17), so each answer is right 40–60%. (c) For the number-sentence picks, add a third button with the numbers reversed (`b − a`) or an addition form that is also right (`b + ☐ = a`, accepting it), so "tap the minus" is not a strategy.

**MMC1-09 · Major · Layer 7 · Some Practice draws have no typed step (stars by guessing)**
- **Evidence:** Unit 4 "a.m. or p.m.?" is one 2-button pick in every draw (`TellingTime5Min.tsx:339-365`) → a guesser gets a clean solve 50% of the time. Unit 5 "Dollars and cents", cents→dollars half (`MoneyWordProblems.tsx:574-578`) is one 3-button pick. Unit 6 "Read the picture graph" asks only "Which has the most votes?" in 40% of draws (`LinePlotsAndGraphs.tsx:443-451`). Builder rule: every Practice problem type needs at least one typed step.
- **Fix:** a.m./p.m.: show the clock and ask the hour or minutes first (typed), then a.m./p.m. Cents→dollars: type the dollars and the cents ("125¢ = $☐ and ☐¢"), then pick the dot form. Picture graph "most": follow with "How many votes for it?" (typed).

### Unit 1 · Measure and Estimate Length

**MMC1-06 · Major · Layer 3/5/6 · "Guess" is an exact count, and Check Q3's 2nd step copies the 1st**
- **Who:** first-timer; anyone. Click path: Unit 1 → Explore → Check → Q3: type 7, then "Now measure. How many inches long is it?" → 7 again (the chip "7" and "Yes! About 7 inches." are on screen).
- **Evidence:** `MeasuringEstimatingLength.tsx:157-189` (answers 7 and 7); `diagrams/scenesLength.tsx:141-178` (`guessFrames`: clips are exactly 1 inch wide and laid end to end, so the "guess" always equals the ruler reading; the Watch ends "5 inches. Good guess!"). Practice "Guess the length" step 1 (`:357-375`) and Test `estimateUnitsQuestion` are the same exact count. This is measuring with non-standard units (a 1st-grade idea), not estimating (2.MD.3). Builder rule "No earlier giveaway" is broken in the Check.
- **Fix:** make the estimate an estimate: clips that are "about 1 inch" but drawn a bit long/short, or only a few clips shown ("3 clips cover part of it. About how many would fit?"), so the guess differs from the measure by 1 (e.g., guess about 6, measure 7). In the Check, ask "Is the guess close? How many inches off?" or measure a different object. Keep "Good guess!" only when they differ a little.

**MMC1-11 · Minor · Layer 3 · Check Q4 (door, about 7 feet) is the last Watch step (builder open question 5)**
- **Evidence:** `MeasuringEstimatingLength.tsx:191-208` vs `scenesLength.tsx:171-175` ("A door is too big for inches. It is about 7 feet tall."). The Look here on the 2nd miss plays exactly that line.
- **Fix (my recommendation):** keep the door in the Check (it is the approved table and a good benchmark) and change the Watch's big example to another object, e.g. "A bed is too big for inches. It is about 6 feet long." Otherwise "school bus, about 40 feet" works but 40 feet is a weak benchmark for 2nd graders. **Ask user** which one to change.

**MMC1-18 · Minor · Layer 1 · 2.MD.1 "selecting … appropriate tools" is not taught**
- **Evidence:** only rulers appear; no yardstick, meter stick or measuring tape anywhere. "Which unit fits best?" (`:378-392`) is units, not tools.
- **Fix:** add a tool pick to the chooseUnit bucket ("To measure a hallway, use a ruler or a measuring tape?"), with a picture of each tool in Explore's "Guess, then measure" door step. **Ask user** if it is worth the time (it is a small part of the standard).

### Unit 2 · Two Units, and How Much Longer

**MMC1-12 · Minor · Layer 3 · Check Q4 copies the Watch trap's names, sides and answer**
- **Evidence:** Watch "Look at the units" is Ana (left, orange) vs **Leo** (right, blue) → "Leo's stick is longer!" (`ComparingUnitsLengthDifferences.tsx:23`); Check Q4 is Ana (left, orange) vs **Leo** (right, blue) → Leo's (`:220-238`). The Look here plays to the caption that names a choice ("Leo's stick is longer!"), which breaks the MK3 rule "A Look here's last caption never names one of the question's choices" — and it is the wrong name once the twin (answer Ana's) is on screen.
- **Fix:** use other names in the Watch (Mia / Sam) and end the Look here at the "Look at the units" step, not at "Leo's stick is longer!".

**MMC1-14 · Minor · Layer 7 · Fixed-answer Test picks**
- **Evidence:** `ComparingUnitsLengthDifferencesTest.tsx:26-41`: "Which unit is smaller?" is always "centimeter"; "Which number is bigger?" is always "the centimeters". Rule "Yes/No and pick Test answers vary 40–60%".
- **Fix:** ask "smaller" or "bigger" half each (Practice already does, `:378`), and for "which number is bigger" sometimes ask "which number is smaller?" (the inches).

**MMC1-25 · Polish · Check Q1's answer 4 is on screen in the pair's right picture** ("That is 4 more", `longerFrames(9, 5)`). Low risk (different question); change the Watch pair to 9 and 4 (→ 5) or the Check ribbon to 2 inches (→ 5 cm) if it is cheap.

### Unit 3 · Length Stories and the Number Line

**MMC1-08 · Major · Layer 3/4 · "What number is at the dot?" is never taught in the Watch; its Look here lands on the wrong idea**
- **Who:** the student with a gap (counts every small tick by ones). Click path: Unit 3 → Check → Q4: type 7, then 60 → "Look here!" → plays "Cut off: 25 is 2 tens and 5 ones / Back 10: 52".
- **Evidence:** `LengthWordProblemsNumberLine.tsx:283-295` (`look={LOOK.cutTens}`); the Watch (`:22-33`) has no number line with only 0, 50, 100 written. `readLineFrames` (`scenesLine.tsx:335`) is used only in the Check, Practice and Test. Builder rules "Nothing is tested that wasn't shown" and "Look here lands on the spot that teaches it".
- **Fix:** add the reading idea to a Watch: e.g., in "What was there first?" or a short last step of "Cut off": "Find 62 on the line: count the big marks by 10s: 10, 20, … 60, then 2 more." Or make Now you try's line show only 0, 50, 100 with a "Count by 10s" button. Point Q4's Look here there.

**MMC1-16 · Minor · Layer 1 · Number-line dots are always on a ten**
- **Evidence:** `numberLineProblem` and `numberLineQuestion` use `at = 10 * randInt(4, 9)`, `back = 10 * …` (`:604-606`; Test `:80-82`). 2.MD.6 is any whole number to 100.
- **Fix:** half the draws put the dot on a five or a one (35, 47: "count the big marks, then the small marks") and jump back a two-digit amount with ones.

**MMC1-17 · Minor · Layer 1 · Change-unknown stories are missing**
- **Evidence:** plan Unit 3 bucket "start unknown **or change unknown**"; only start-unknown is built.
- **Fix:** add "Tia had 35 cm. Now she has 59 cm. How much did she get?" to the start-unknown bucket (answer by counting up or 59 − 35). This also gives the "Add or take away?" step take-away-right draws (MMC1-03).

**MMC1-23 · Polish · Two strategies for "how much longer"** — Units 2 and 6 count on from the shorter; Unit 3's compare jumps back from the longer (`compareFrames`, `:513-558`). Both are fine at grade 2; one line in Unit 3's compare Watch/hint ("or count on from the shorter one, like Unit 2") would tie them together.

**MMC1-24 · Polish · Now you try number line** — with start 30, jump 15 the "40" shows twice (tick label + landing label) and the blue start square sits on the "30" (`tryJumpFrames`, `scenesLine.tsx:373-391`, seen at 820 px). Skip the landing label when it equals a tick label.

### Unit 4 · Telling Time to 5 Minutes

**MMC1-04 · Major · Layer 5 · The "later" clock prints the answer of the next step**
- **Who:** the guesser copies; clean credit without the skill.
- **Evidence (browser-verified):** Unit 4 → Check → Q4 ("It is 9:55. What hour is it 10 minutes later?"), type 10 → step 2 "How many minutes past 10?" has no picture of its own, so KCheck keeps step 1's done picture, `laterFrames` frame `last`, whose digital readout says **10:05** (`TellingTime5Min.tsx:195-216`; `scenesTime.tsx:309-322`; `KCheck.tsx:573-584`). Step 1's show-it line also says "9:55, 10:00, 10:05" (`:204`). Practice "Minutes later" (`:392-438`): step 2 is asked on frame `last` (digital `h2:m2` printed), and step 1's Show me plays to `last`, which shows step 2's answer.
- **Fix:** give the hour step's done/show picture a stop at the new hour (frame `first` past :00 shows "10:00"), and give step 2 its own picture that starts at 10:00 with the readout `10:☐`, then plays the last +5 on show. In Practice, plan step 1 `from: ask → to: (frame where the hour turns)` and step 2 `from: that frame → to: last`. Change the step-1 show-it text to stop at "10:00. The hour is 10."

**MMC1-13 · Minor · Layer 4 · Some first-miss reasons hand over the answer**
- **Evidence (browser-verified):** Check Q1, type 5 → "The minute hand is on 5. Count by 5s: 5, 10, 15, 20, 25." (`:82`). Q2 step 2, type 8 → "… the hour is still 7." (`:144`). Practice `diagnose` "Not {h+1} yet. The hour is still {h}." (`:328`). In Practice one wrong typed try does not owe "Try one like it", so the student types the told answer and moves on without practicing the fix.
- **Fix:** keep the reason, drop the answer: "The minute hand is on 5. Count by 5s to it." / "Not 8 yet. Which number did the hour hand pass?"

**MMC1-15 · Minor · Layer 1/3 · The full time is never written, and the Test's "What time is it?" pick is not practiced**
- **Evidence:** Practice asks minutes, then hour (two typed numbers); the Test (`TellingTime5MinTest.tsx:12-27`) asks "What time is it?" with next-hour and swapped-hands choices — that form and the swapped-hands trap are never in Practice. 2.MD.7 says *tell and write*.
- **Fix:** add a 3rd step to "Read the clock": "It is ☐:☐" (two boxes, the student writes the whole time), or the same pick as the Test with the swapped-hands distractor.

**MMC1-21 (Unit 4 part) · see MMC1-21.**

### Unit 5 · Money

**MMC1-05 · Major · Layer 5 · Bills-and-coins Practice prints the cents total after the dollars step**
- **Evidence:** `MoneyWordProblems.tsx:323-325`: `counts={!!help?.showMe || done >= 1}`; `CoinTray.tsx:40-52` writes a running total under every piece, ending with the coins' total (e.g. "24¢"). So once "How many dollars?" is right, "How many cents?" is printed; and step 1's Show me also prints it. Click path: Unit 5 → Practice → "Bills and coins".
- **Fix:** split the running labels by step: step 1 (done or Show me) labels only the bills; step 2 labels the coins only on its own Show me or once done. (A `counts: "bills" | "all"` prop on CoinTray is enough.)

**MMC1-10 · Major · Layer 6 · No zero placeholders in $ and ¢**
- **Evidence:** `dollarsCentsProblem` and `dollarsCentsQuestion` draw `dimes = randInt(1, 9)`, `pennies = randInt(1, 9)` (`MoneyWordProblems.tsx:549-553`; `MoneyWordProblemsTest.tsx:84-89`). $1.05 = 105¢, $2.50 = 250¢, 108¢ = $1.08 never appear — the classic $1.5 / $1.50 / $15 mix-up is the misconception 2.MD.8 notation targets (plan: "$/¢ notation mix-ups"). Builder "Coverage audit: never produces the case requiring a … zero".
- **Fix:** about 1 in 3 draws with 0 dimes or 0 pennies, with a distractor that drops the 0 (`$1.5` for 105¢) and a `diagnose` for 15 when 105 is typed.

**MMC1-27 · Minor · Layer 8 · Coin drag on iPad (Unverified on a real iPad)**
- **Evidence (emulated touch):** press-and-hold then drag works (coin moved, page did not scroll); a quick drag with no hold ALSO moves the coin once 220 ms pass (fine); the first moves right after the hold are lost (a 120 px drag moved the coin 48 px), because the window `pointermove` listener is added in an effect after `lifted` is set (`CoinTray.tsx:81-102`). Swiping on the tray's empty area scrolls the page (good). Coins have `touchAction: none` but no `WebkitTouchCallout: "none"` (iOS may show a callout on a long press).
- **Fix:** add `WebkitTouchCallout: "none"` on each coin; keep the last pointer position in a ref from `pointerdown` and apply it when the hold fires, so the coin jumps to the finger. Check on a real iPad.

### Unit 6 · Line Plots and Graphs

**MMC1-07 · Major · Layer 1 · Students never make a line plot or draw a graph (builder open question 4) — Ask user**
- **Evidence:** Check Q2 says "Make a line plot of the cards" but asks only "How many X's go above 4?" (`LinePlotsAndGraphs.tsx:136-150`); Practice "Make a line plot" asks the same count (`:327-374`); no step builds a bar or picture graph (Now you try's steppers change a finished graph, `:249-293`). 2.MD.9 ("show the measurements by making a line plot") and 2.MD.10 ("draw a picture graph and a bar graph") verbs are not done. Builder rules "Standards' verbs are done, not just recognized" and "Do the action in Explore (K–3)".
- **Fix — needs Mr. Lee's decision (shared code):**
  - **A.** Add a shared tap-to-place step (KCheck + a Practice step kind): tap above a number to add an X / tap a row to grow a bar to a number, checked when "Done" is pressed. Use it in Check Q2, Practice "Make a line plot", and a new Practice "Make a bar graph" bucket; Explore gets a "Now you try: put the X's" sandbox that checks each placement.
  - **B.** Lab-only: a Practice-only custom builder in this unit (no KCheck change), Check stays as now.
  - **C.** Keep as built and note the standard part as owed in LAB_STATUS.
  I recommend A (MG3's graph labs and later grades need the same step).

**MMC1-22 · Minor · Layer 5/6 · The bar graph's number scale has a gap after 5**
- **Evidence:** `scenesData.tsx:98` `gpos = GX + i * CELL + (i > 5 ? 8 : 0)`: the distance from 5 to 6 on the axis is wider than the others. Chunk-by-5 is for counters; a scale must be equally spaced (2.MD.10 single-unit scale; 2.MD.6 "equally spaced points"). The bars still line up with the numbers, so reading is right.
- **Fix:** no gap in bar-graph axes; keep the gap only in picture-graph rows (pictures are counters).

### Other Minor findings

**MMC1-19 · Minor · Layer 3/4 · Some Look-here spots don't teach the step**
- Unit 4 Check Q2 step 1 (50 minutes, nudge "The 6 is 30. Count on") points to "Count by 5s" (2:35) instead of "Almost the next hour" step 3–4 ("The 6 is 30 … 35, 40, 45, 50") (`TellingTime5Min.tsx:132`).
- Unit 6 Check Q1 step 3 (line plot "How many more 5s than 6s?") points to the bar-graph "Look past the end of the fish bar" (`LinePlotsAndGraphs.tsx:130`); the line-plot Watch has no compare step.
- Unit 5 Check Q1 step 2 ("How many coins?") points to "Quarters: 25, 50" (`MoneyWordProblems.tsx:96`); better: the Watch's last step "7 coins. 77¢."
- **Fix:** repoint as above; for Unit 6 add one compare step to "Make a line plot" (Practice `readLinePlot` already uses `compare` frames) and point there.

**MMC1-20 · Minor · Layer 7 · Repeated Test questions are possible (estimate, not simulated)**
- Unit 4 Test asks `readClockQuestion(true, "hour")` twice (`TellingTime5MinTest.tsx:84-85`) from 48 hour/minute combos (≈2% identical per sitting); Unit 2 asks `twoUnitsQuestion()` twice from 3 lengths and 8 names (`ComparingUnitsLengthDifferencesTest.tsx:123-124`, ≈4% identical, and the same length ≈33%). Rule: no repeated questions, separate pools.
- **Fix:** draw the second one from a different pool (other minutes / other length pair) or pass "avoid" from the first.

**MMC1-21 · Minor · Layer 3/7 · Many Practice problems are one step**
- Unit 1 "Read the ruler" (lined up at 0), Unit 4 "Time facts", Unit 5 "Count the coins" and "Count up for change", Unit 6 picture graph, bar graph, "In all" are one step. "Time facts" has only two possible problems (60 or 30), so "Try one like it" is always the other fact.
- **Fix:** add a natural 2nd step: ruler at 0 → "Slide it to start at 2. Where does it end now?"; count coins → "How many coins?" or "How much more to make 100¢?"; change → "Which coins did you count up with?"; bar graph read → "How many more than the shortest?"; time facts → "How many minutes in 2 hours?" / "from 3:00 to 3:30?".

### Polish

**MMC1-26 · Polish · Unit 5 tab row wraps at 820 px** ("Count up for change" drops to a 2nd line and the Look-here arrow covers the first tab's label). Shorter tab labels ("Dollars to cents", "More coins?", "Change") would fit one line.

## 5. Persona walkthrough highlights

- **The procedure-follower in Unit 5.** Watches "More coins, more money?" (6 pennies lose to 2 coins), passes Check Q2 the same way, then in Practice "Who has more money?" taps the person with fewer coins every time — right 6 of 6 kinds; on the Test, taps the second name — right every time. They leave believing "fewer coins means more money" (MMC1-01).
- **The student with a gap in Unit 3.** "Zoe used 18 inches. 24 inches are left." They hear "used… left" and pick Take away; the twin and the Look here teach Add. In Practice "What was there first?" the answer is Add every time, so after one miss they just tap Add; on join/cut problems they never choose at all, because the steps say "Jump" or "Jump back" (MMC1-03). Then Q4 asks for the dot on an unlabeled line; the Look here shows a cut-off story, not how to read the line; only the 3rd-miss show-it saves them (MMC1-08).
- **The guesser in Unit 4.** a.m./p.m. Practice: one 2-button tap per problem — half of their guesses earn a clean solve (MMC1-09). In the Check's "10 minutes later", the clock shows 10:05 while asking "How many minutes past 10?" — they copy 5 (MMC1-04).

## 6. What's working well

- Every unit has a moving, captioned Watch on the shared step player, the pair plays one side at a time (verified), Watch first is wired per student, Look here jumps to the teaching step within a few seconds and the 3rd-miss show-it plays the step (verified on Check Q1 of all six units).
- Mr. Lee's decisions are in: the 62 − 25 cut is inside the whole bar with the red slash and both numbers (decision 1); "The short hand is the hour hand" once (2); "$7 and 45¢" and $1.25 = 125¢ both taught (3); real coin colors/sizes with values hidden on the Test (4); "7 − 2 = 5" is ON the picture (7); coins are movable in Check, Practice and Test and slide into order after a miss (8, verified); count-by-2 graph is a Practice-only optional type that does not lock the retry (10).
- The Checks meet the bar: one question at a time, 6–8 typed of every 7–11 steps, a picture per step, follow-up steps finish each problem, traps are real (end vs length, inches vs feet, near the next hour, coins vs money).
- Practice Show me stops at its own step (`planVisual`), words-first problems match no-picture Test kinds, colors match the picture (hour blue / minute orange, start blue / change orange), rows of 5 in coin rows, cards and picture graphs.
- Shell: CFU gates Practice for everyone, stays open after passing, honest stars via `recordSolve`, retry debt survives leaving the unit, Module Test 30 questions with pass 28 = 5 stars (correct band: 28/30 > 90%).

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. **Traps break both ways (source: MG5 Measurement Units 2, 3, 5; scope: all grades).** "When a unit teaches that a surface cue can mislead (more coins, a bigger number, a keyword like 'used'), the Watch, Check, Practice and Test must also include cases where the cue happens to be right, about 40–60% each, so the opposite shortcut ('fewer coins wins', 'the bigger unit wins', 'start-unknown means add') fails too. The brute force reports the split."
2. **A Check follow-up step without its own picture inherits the done picture (source: MG5 Measurement Unit 4 Q4; scope: all labs using KCheck `then`).** "If the previous step's done picture shows a readout, label or running total, every later `then` step whose answer it shows must have its own picture that hides it."
3. **Running totals and readouts are answers (source: MG5 Measurement Units 4–5; scope: all grades).** "A digital clock readout, a running total under coins or a landing label counts as a printed answer: draw it only for steps already done, never on the frame a later step is asked on."
4. **An estimate is not a count (source: MG5 Measurement Unit 1; scope: grades 2–5).** "An estimation step's picture must not let the student read the exact answer; the estimate and the measured value differ in most draws, and a later 'now measure' step never has the same answer as the guess on screen."
5. **Every draw has a typed step (source: MG5 Measurement Units 4–6; scope: all grades).** "'Every Practice problem type needs a typed step' means every draw of every bucket, not only some draws of the type."
6. **Money with zeros (source: MG5 Measurement Unit 5; scope: grades 2–4).** "$ and ¢ conversions and dot-form picks include amounts with 0 dimes or 0 pennies ($1.05, $2.50) in about a third of draws, with the dropped-zero distractor."
7. **Scales stay even (source: MG5 Measurement Unit 6; scope: all grades).** "Chunk-by-5 gaps are for counters and picture rows only; a graph axis, ruler or number line is always equally spaced."

## 8. What I could not check

- Real iPad touch and Safari speech (coin drag tested with emulated touch only; read-aloud with sound on not heard).
- Every Practice and Test screen in the browser: Practice and Test findings come from the code (`planVisual`, `CoinTray`, generators), not from clicking.
- A 10,000-trial brute force: not run this round. The splits quoted above (Add 100%, minus sentence 100%, second name 100%, bigger unit 100%, fewer coins 100%, no zero placeholders) follow directly from the generator code; the repeat rates in MMC1-20 are estimates.
- Dark mode, the shell inside the real student portal (login), and the English wording (the English checker owns it).

## Builder's open questions — my view

- **Q2 (Check numbers changed from the approved table):** fine. One leftover: U2 Q1's answer 4 is still on the pair's right picture (MMC1-25, Polish). U5 Q1 as one typed total + "How many coins?" is the right call now that coins move.
- **Q3 (U4 Q1 step 3 "5 minutes later, it is 4:☐"):** agree; better than repeating the hour.
- **Q4 (tap-to-place in KCheck):** yes, worth it — it is the only way 2.MD.9/2.MD.10 "make / draw" gets done (MMC1-07, Ask user).
- **Q5 (door = last Watch step; the caller's "Q4"):** keep the door in the Check, change the Watch's big example (MMC1-11, Ask user).
- **Q6–Q7:** no learning impact; leave.
