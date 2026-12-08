# MG7 Time, Measurement & Data: curriculum review, round 3 (final, re-review)

- **Lab:** MG7 Time, Measurement & Data (`MG7/MG7_TimeMeasurementAndDataLab.tsx` + `MG7/TimeMeasurementAndDataLab/`)
- **Round:** 3 (final). Re-review of round 2's fixes (`round-2-merged.md`, `round-2-fixes.md`, including its "noticed, not fixed" notes).
- **Date:** 2026-12-06
- **Grade band assessed:** 2nd–3rd. Grade-3 work for any age meeting it for the first time, on an iPad with read-aloud on and the iPad keyboard. Short sentences plus pictures; taught words can be asked.
- **Standards:** 3.MD.1–3.MD.4 (CA CCSS, from `_planning/CCSS_K8_STANDARDS_REFERENCE.md`). Decisions: `decisions-2026-12-06.md`.
- **Mr. Lee is away.** Every call that would normally go to him is marked **Lead's call (Mr. Lee away)**.
- **Evidence:**
  - The code as of 10:20 today.
  - My round-2 brute-force script, re-run: 2,500 draws of every Practice type, 20,000 sittings of every Unit Test and the Module Test.
  - Two new scripts:
    - A census of every picture plan the Practice makers build. It reads the plans and frames the real generators pass to the shared picture helpers.
    - A check of every Practice step's ask picture (and hint picture) for the typed answer. It reads only the pieces shown in that frame.
  - A browser walk of the real shell with **motion ON** (headless Edge, 820×1180, touch, guest progress). Screenshots are in `screenshots/round-3/`. The harness page and its server are deleted.
  - Scripts and output: scratchpad `time-r3c/` (`brute.out`, `spy.out`, `spy3.out`, `flow2.out`).
- **Shared code checked:** `shared/engine/UnitTest.tsx` changed since round 2 (another lab's fix, C3-03): a part-1 choice tap now only selects, Next makes it final, and an empty part 1 can't be sent on. I tested it in this lab's Unit 2 Test, with Ben's two-part question:
  - The Yes tap selected only, and No could still be picked.
  - Next showed the follow-up, with part 1 locked ("Your answer: No").
  - Only "← Previous question" was offered.
  - Screenshots: `r3_u2_test_yes_selected.png`, `r3_u2_test_followup.png`.
  - No finding. The fixer's round 2 changed no shared files.

## 0. Status of round 2's fixes

27 merged rows were marked **Fix**. Results: **27 Fixed · 0 Not fixed · 0 Fixed, but caused a new problem.** (The new findings below were not caused by round 2's fixes. Rounds 1 and 2 missed them because their scripts read the text and not each frame's picture, and the screenshot runs used reduced motion.)

| ID(s) | Status | Evidence / note |
|---|---|---|
| C2-25 | **Fixed** | Every Unit 4 story is titled "A story" (`STORY_TITLE`, `WordProblemsWithMassAndVolume.tsx:305`). Screenshot `r3_u4_equal_step2_showme_60ms.png` shows the full page. |
| C2-26 + E2-32 + P-25 | **Fixed** | `q4` uses `hideUnit` (`MeasuringVolumeAndMass.tsx:62`). The ask frame has no unit word, and its label reads "A scale". The Look here line no longer names the unit. (A plural slip in the follow-up's picture is C3-46.) |
| C2-27 + E2-35 + E2-40 | **Fixed** | Every `kindQuestion` story ends with its question (`WordProblemsWithMassAndVolumeTest.tsx:83-91`). |
| C2-28 | **Fixed** | The Yes/No lines no longer state the length (`LinePlotsWithFractionalData.tsx:533`). |
| E2-31 | **Fixed** | `graphScenes.tsx` value caption: "N whole squares and half a square", using `plural()`. |
| C2-29 | **Fixed** | Brute force: "Is Ben right?" with the follow-up answer printed earlier: 0 of 2,500 (was 16.8%). |
| C2-30 | **Fixed** | Near the hour, Yes side: 3 steps. A step repeating an earlier answer: 0% (was 51%). (The No side has a different, older problem: C3-40.) |
| C2-31 | **Fixed** | `lineFrames` unhides the unknown clock only for the `total` frame (`timeScenes.tsx:296-303`). |
| C2-32 | **Fixed** | Grams step 1: 100 = 32%, 200 = 27%, 300 = 25%, 400 = 15% (was 44%). |
| C2-33 | **Fixed** | Unit 3 Test: same words and answer in 0.000% of 20,000 sittings. Unit slots: kilograms 44–45%, liters 34%, grams 22%. |
| C2-34 | **Fixed** | 95 of 200 draws ask over the thing alone. (Its Show me starts one card late; listed in C3-43.) |
| C2-35 + P-29 | **Fixed** | Hints and Key Idea as agreed (screenshot `r3_u4_equal_step2_showme_60ms.png`). |
| C1-14 (U6 Q2) | **Fixed** | `Q2_DATA` has four 10s, so the answer is 4. The Watch frame shows 3. |
| E2-33 + C2-37 | **Fixed** | Test follow-up printed in part 1: 0% (was 7.4%). |
| E2-34, E2-35, E2-41, E2-42, E2-36, E2-39, E2-37, E2-38 | **Fixed** | Spot-checked by grep. The English checker owns these. |
| C2-36 | **Fixed** | Unit 5 Test and Module Test: same words and answer 0.000%. |
| C2-38 | **Fixed** | `q4opts` is a `useMemo` (`MeasuringVolumeAndMass.tsx:65`). |
| C2-39 | **Fixed** | No 🪣 🫙 🧴 left (grep). `BUCKET` / `JUG` / `BOTTLE` are drawn (screenshot `r3_u4_equal_step2_showme_60ms.png`). |
| P-21 … P-28 | **Fixed** | Spot-checked. |

**Fixer's "noticed, not fixed" notes:**
- The thing-only frame sits left of center on the wide card. This is layout only; I'm not reporting it.
- The Unit 5 Check's Snack data still has a "Yogurt" row (`ScaledGraphs.tsx:55`). It is Polish; I'm not reporting it.
- 🛍️ (the bags) is Emoji 1.0 and shows on iPads. I'm not reporting it.
- `setWhy` tells a student who went past the time to tap **+**. This one is reported as **C3-45**: it sends a stuck student the wrong way.

## Motion-on check: do Show me's, Check show-its and wrong-tap replays open with the action already finished?

Mostly no. This lab does **not** have MG7 Division's problem across the board.

- **Census of picture plans:** 126 plan literals in the unit files (every Practice `planVisual` step, every Check `checkPic`, the Yes/No `playOnMiss` replays), plus 2 hand-written show-its (U3 Check Q4 `showPicture`, U1 Check Q4 `SetClockCheck`). That is **128 plans**.
- **112 of 128 (88%) start at the frame before their action**: the step's ask frame, or earlier. Division had 16 of 110.
- **Browser check, motion on:**
  - Control cases: U1 "Read the clock" Show me (`r3_u1_read_step1_showme_60ms.png`), U2 "When does it end?" (`r3_u2_end_step1_showme_60ms.png`), U4 "Take away" step 2 (`r3_u4_take_step2_showme_60ms.png`) and U5 "Read a picture graph" (`r3_u5_pg_step1_showme_60ms.png`). Each opens on the ask picture ("Step 1 of N" is the question frame), and the action then plays.
- **16 plans don't start at the frame before their action:**
  - **2 skip the whole action** (browser-confirmed; C3-43):
    - U4 Equal groups, "How many liters in all?": the count by 10s is already done when Show me opens (`r3_u4_equal_step2_showme_60ms.png`).
    - U6 "On the middle mark?", "How long is the crayon?": the fourths are already counted (`r3_u6_middle_step2_showme_60ms.png`).
  - **8 skip their first highlight**, and the rest plays (C3-43). Two of them were checked in the browser:
    - U3 "More than?" step 2: the skip-count labels are already lit (`r3_u3_more_step2_showme_60ms.png`).
    - U5 Lena wrong-tap replay: "Each square is 5" is already lit (`r3_u5_lena_tapYes_60ms.png`).
    - The other six are U5 Check Q3 part 2, U5 Check Q4, U5 "How many more?" step 1, U5 compare step 1, U6 middle-mark wrong-tap replay and U3 "Which unit?" (no-card draws).
  - **4 keep their action, but open on a frame that prints the NEXT part's answer.** The Check replays its show-it even after a right answer, so every student sees two of them:
    - U1 Check Q3 part 3 opens on "It is 7:56" (`r3_u1_check_q3_part3_showit_80ms.png`; C3-40).
    - U1 Near the hour, No side (C3-40).
    - U6 Check Q1 part 1 opens on "The crayon goes past 3" (`r3_u6_check_q1_part1_showit_80ms.png`; C3-42).
    - U1 Check Q2 part 3 is harmless.
  - **2 are stills** (from = to; C3-44).

## 1. Verdict

**Ready after two small fixes.** All of round 2's fixes landed, and nothing they touched broke.

The motion-on check came out mostly clean (112 of 128 plans start before their action). But reading each frame's picture, instead of only the text, found **two places where a Check (and one Practice type) asks a question over a picture that already prints its answer**:
- **Unit 1, "What time is it now?"** is asked under a digital box that reads "7:56" (C3-40).
- **Unit 5 Check Q3** asks "whole or half a medal?" over a row that ends in half a medal, then "How many votes is half a medal?" over a "+5" label (C3-41).

## 2. Top 5 changes

1. **C3-40 (Major).** U1 Check Q3 part 4 and Near the hour (No side): build the "count on to the 12" frame before the frame that fills in the digital time, so "What time is it now?" is asked over "☐:56", not "7:56".
2. **C3-41 (Major).** U5 Check Q3 parts 2–3: ask "whole or half?" without the finished row, and ask "half a medal?" without the "+5" / "35" labels.
3. **C3-42 (Minor).** U6 Check Q1: ask "Which whole inch does the crayon go past?" first, then "How many equal parts?", following the order of the measuring picture. The right-answer replay will then stop printing "past 3" before it's asked.
4. **C3-43 (Minor).** Start 10 plans at their ask frame so the action plays: Equal groups' count, the middle-mark fourths, the skip-count labels, the key and axis highlights.
5. **C3-45 (Minor).** Set the hands: when the clock is past the time, the wrong-answer line says to go back (− 1 / − 5), not "Tap + 5".

## 3. Scorecard (after round 2's fixes)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Telling Time | Strong | Strong | Strong | OK (set-clock line points the wrong way when past, C3-45) | **Weak** (time printed in the digital box while asked, C3-40) | Strong | **Weak** (C3-40) | OK |
| 2 Elapsed Time | Strong | Strong | Strong | Strong | Strong | Strong | OK (equal jumps 2%, C3-47) | Strong |
| 3 Volume & Mass | Strong | Strong | Strong | OK (C3-44 still show-it) | Strong | Strong | Strong | OK |
| 4 Word Problems | Strong | Strong | Strong | OK (Equal groups Show me opens counted, C3-43) | Strong | Strong | Strong | OK |
| 5 Scaled Graphs | Strong | Strong | Strong | OK | **Weak** (Check Q3 row shows its answers, C3-41) | Strong | OK (C3-41; key = votes 8%, C3-47) | OK |
| 6 Line Plots | Strong | Strong | OK (Check Q1 order, C3-42) | OK (C3-43) | Strong | Strong | OK | OK |

## 4. All findings (new this round, numbered after round 2's last ID, C2-39)

### Unit 1 · Telling Time to the Minute

**C3-40 · Major · Layers 5, 7: "What time is it now?" is asked under a digital box that already shows the time**
- **Who it hurts:** the procedure-follower and the guesser. The question checks the Unit's main trap: near the hour, the hour is still this hour (the wrong answers are 8:56 and 8:04). With "7:56" printed on screen, nobody meets the trap.
- **What happens:**
  - `readFrames` fills in the digital box with the full time on the `time` frame (`timeScenes.tsx:142-149`). The `until` frame ("count on to the 12") comes after it, so the box still reads the time.
  - The question "What time is it now?" is asked on that `until` frame:
    - **Check Q3 part 4:** `checkPic(q3.frames, { ask: q3.at.until, … })` (`TellingTimeToTheMinute.tsx:221`). Screenshot `r3_u1_check_q3_part4_ask.png`: the box shows **7:56** above "What time is it now?". This is every student, every sitting.
    - **Practice "Near the hour", No side:** step 4 is asked at `f.at.until` (`:423`). This is about half of the draws (No side: 104 of 200 in the census). Script: all 52 of 52 No-side draws show the answer in the ask picture (`spy3.out`: "ans=1:53 ASK[… 1:53 …]").
  - The step before ("How many more minutes until 8:00?") has a show-it that starts on the `time` frame (`:206`, `:422`). It opens with "It is 7:56." as step 1 of its list. In the Check that show-it also plays after a right answer, so every student reads "7:56" just before being asked for it (`r3_u1_check_q3_part3_showit_80ms.png`).
- **Click path:** Unit 1 → Explore → Check for Understanding → Q3: 56 → No → 4. Or Practice → Near the hour → New problem until "Is it past N o'clock?" is No.
- **Fix:**
  - In `readFrames`, when `until` is on, snap the `until` frame right after `hour`, while the box still shows "☐:mm", and snap `time` after it.
  - Then use these plans: "How many more minutes until …?" `{ ask: hour, from: hour, to: until }` and "What time is it (now)?" `{ ask: until, from: until, to: time }`. Do this in Check Q3 (`:206`, `:221`) and Near the hour (`:422-423`).
  - Re-check the Watch example b's `LOOK.until` stop after the reorder (it is looked up by name).
  - Alternative: keep the order and set the box back to "☐:mm" in `until`. Then the step before still needs `from: hour`, so its list doesn't start with "It is 7:56".

**C3-45 · Minor · Layer 4: Set the hands tells a student who went past the time to tap +**
- **Who it hurts:** the student with a gap who overshoots, say 9:20 for 9:11.
  - `setWhy` answers "Tap + 5 to count by 5s. Then tap + 1." Following it moves the hands further away, around the hour, and changes the hour.
  - When the student is 1–4 minutes past (9:13 for 9:11), it says "Close! Count on by 1s on the small marks." That also points forward.
- **Evidence:** `diagrams/SetClock.tsx:29-35`, used in Check Q4 (`:113`) and Practice Set the hands (`:154`). This is the fixer's note 4.
- **Fix:** compare the minutes the hand shows with the target:
  - Past it: "You went past {m}. Tap − 1 to go back." When 5 or more past: "… Tap − 5, then − 1."
  - Short of it, keep today's lines.
  - Wrong hour, minutes right: keep today's line.

### Unit 3 · How Heavy? How Much Does It Hold?

**C3-44 · Polish · Layer 5: Two show-its are still pictures**
- Check Q2 part 3, "How many liters more than 5?". Its show-it is `{ ask: read, from: read, to: read }` (`MeasuringVolumeAndMass.tsx:154`), so nothing moves. The show line says "6, 7, 8, 9. 4 more liters."
  - **Fix:** give this part its own frames. Ring the 5 label, then light the marks 6–9 one at a time (the bucket's `ones` dots, counted from 5), then "4 more liters".
- "Which unit?" (holds draws), the estimate step `{ l, l, l }` (`:489`). It is a two-choice pick, so its Show me is almost never reached. Leave it.

### Unit 4 · Stories About Mass and Liquid Volume / all units

**C3-43 · Minor · Layers 4, 5: Ten Show me's and replays start after the ask frame, so part or all of the action is never seen**
- **Who it hurts:** the student with a gap, at the 2nd miss.
- **The whole action is skipped:**
  - **U4 Equal groups, "How many liters in all?":** `{ ask: ask, from: count, to: total }` (`WordProblemsWithMassAndVolume.tsx:490`). The count by 10s under the jugs is already finished at "Step 1 of 2" (`r3_u4_equal_step2_showme_60ms.png`); only "5 × 10 = 50" plays. This is the unit's strategy for equal groups ("count by the amount in each").
  - **U6 "On the middle mark?", "How long is the crayon?":** `{ ask: line, from: count, to: half }` (`LinePlotsWithFractionalData.tsx:523`). The green dots on the fourths are already there (`r3_u6_middle_step2_showme_60ms.png`).
- **The first highlight is skipped** (the rest plays):
  - U3 More than? step 2: `from: labels` (`MeasuringVolumeAndMass.tsx:563`; `r3_u3_more_step2_showme_60ms.png`, the 5 label is already lit). Skip counting the labels is decision 3's first move.
  - U5 Lena wrong-tap replay: `from: axis` (`ScaledGraphs.tsx:463`; `r3_u5_lena_tapYes_60ms.png`). "Each square is 5, not 1" is the line that answers Lena, and it appears without the labels lighting.
  - U5 "How many more?" step 1 (`:541`), compare step 1 (`:625`), Check Q4 (`:292`) and Check Q3 part 2 (`:252`).
  - U6 middle-mark wrong-tap replay (`LinePlotsWithFractionalData.tsx:522`, `from: past`).
  - U3 "Which unit?" no-card draws (`MeasuringVolumeAndMass.tsx:458`, `from: g`; the paper-clip card is already there).
- **Fix:** set `from` to the step's ask frame in each of these ten plans. Use `f.at.ask` / `q.at.ask`; for the U6 ones, `f.at.line`; for "Which unit?", `u.at.thing`. The Show me hold (`showMeHoldMs: showMs(…)`) must use the same `from`.
  - **Verify with motion ON:** a shot about 60 ms after Show me opens shows the ask picture.

### Unit 5 · Picture Graphs and Bar Graphs

**C3-41 · Major · Layers 5, 7: Check Q3's follow-ups are asked over a picture that answers them**
- **Who it hurts:** the guesser and the procedure-follower. The half-picture idea (decision 8) is checked only here in the Check, and the picture does the thinking for them.
- **What happens:** `q3h` is the finished Hockey row: 3 medals and a half medal (`ScaledGraphs.tsx:116`).
  - **Part 2**, "Hockey got 35 votes. Does its row end with a whole medal or half a medal?", is asked at `q3h.at.ask` (`:252`). That frame already draws the row ending in **half a medal** (script: 4 medal pieces, one of them `half`).
  - **Part 3**, "How many votes is half a medal?" (answer 5), is asked at `q3h.at.total` (`:267`). That frame prints the count labels **"10 20 30 +5"** and the total **"35"** (script output: `total | … 10 20 30 +5 35`).
  - Also, part 2's show-it plays even after a right answer. It runs through the `count` frame, whose caption is "Half a picture is 5 more: 35".
  - The Look here for both (`LOOK.half`) opens the Watch's "Half a picture" example, also with key 10, on "Half a picture is 5 more". This one is help after a miss, so it is not counted as a finding by itself.
- **Click path:** Unit 5 → Explore → Check for Understanding → Q3 (tap 3 medals for Soccer) → the Hockey follow-ups.
- **Fix:**
  - Part 2: ask with only the key and 3 whole medals in the Hockey row, and a "?" spot after them. Build `q3h` from `{ name: "Hockey", n: 3 }` for the ask, or use `{ words: true }`. The show-it then adds the half medal.
  - Part 3: ask at the `key` frame of the 3.5 row (half medal drawn, no labels). Its show-it then plays `key → count`, ending on "+5".
  - Optionally use key 2 in the Watch's "Half a picture" example, so its Look here doesn't land on "5".

**C3-47 · Minor · Layer 7: A follow-up repeats the step before it**
- **U5 "Read a picture graph":** step 1 asks the key (each picture stands for 2, 5 or 10). In **8.3%** of draws (207 of 2,500), step 2 asks about a row with one picture, so its answer is the key again (brute force "REPEATS_EARLIER"; example: key 2, "The Golf row has 1 medal", Golf = 2).
  - **Fix:** never ask about a one-picture row in this type.
- **U2 time lines:** both jumps are equal in 1.7–2.3% of draws, so step 2 repeats step 1. Example: 10:46 + 28 gives 14 and 14 (`When does it end?`, `How long?`, `When did it start?`).
  - **Fix:** redraw when the two jumps are equal.

### Unit 6 · Measure to a Fourth Inch, Then Make a Line Plot

**C3-42 · Minor · Layers 3, 7: Check Q1's right-answer replay prints the next part's answer**
- **What happens:**
  - Part 1, "How many equal parts are in each inch?", has a show-it `{ ask: line, from: past, to: parts }` (`LinePlotsWithFractionalData.tsx:88`). It starts on the `past` frame, so its step list opens with "The crayon goes past **3**. past 3".
  - The Check replays it after a right answer (`r3_u6_check_q1_part1_showit_80ms.png`).
  - Seconds later, part 2 asks "Which whole inch does the crayon go past?" → 3 (`r3_u6_check_q1_part2_ask.png`).
- **Fix:** follow the measuring picture's own order, as Practice "Measure" does:
  - Part 1: "Which whole inch does the crayon go past?" `{ ask: line, from: line, to: past }`.
  - Part 2: "How many equal parts are in each inch?" `{ ask: past, from: past, to: parts }`.
  - Part 3: the fraction, as now.
  - Move the why / show / praise lines with their parts. Check that `LOOK.past` / `LOOK.fourths` still match their parts.

### Whole lab (words; the English checker owns these, listed so they aren't lost)

**C3-46 · Polish · Layer 6: "1 kilograms", "1 inches"**
- **U3 Check Q4 follow-up:** the dial's read frame prints and says "**1 kilograms**" (`measureScenes.tsx` `dialFrames`, `${value} ${d.unit}`, with value 1 for `q4b`).
- **U6:** "How many crayons are **1 inches** long?" whenever the asked length is exactly 1 inch. This happens in Practice "Make a line plot" and "How many more?" (seen in the census), and can happen in the Test (`lenText(4)`).
- **Fix:** `plural()` on both.

**Counts (new this round):** Blocker 0 · Major 2 (C3-40, C3-41) · Minor 4 (C3-42, C3-43, C3-45, C3-47) · Polish 2 (C3-44, C3-46).

## 5. Persona walkthrough highlights

1. **The procedure-follower, U1 Check Q3:**
   - He answers 56 and No ("not 8 yet"), then 4.
   - The show-it opens on "It is 7:56".
   - The next question, "What time is it now?", sits under a box that says 7:56. He copies it.
   - He never has to choose between 7:56 and 8:56, the trap the whole question was built for (C3-40).
2. **The guesser, U5 Check Q3:**
   - He taps 3 medals for Soccer.
   - For "whole or half a medal?" he looks at where the Hockey row ends: half a medal.
   - For "How many votes is half a medal?" he types the "+5" under it (C3-41).
3. **The student with a gap, U4 Equal groups:**
   - She misses twice on "How many liters in all?" and taps Show me.
   - The jugs already have 10, 20, 30, 40, 50 under them. The count she needed to see happen is over before the picture appears (C3-43).
   - The same student in Unit 2 gets a Show me that starts on the question and jumps to the hour in front of her, as intended.

## 6. What's working well (keep)

- **Round 2's fixes all landed**, with brute-force numbers to match:
  - 0 kind-naming titles.
  - 0 Yes/No explanations giving the length.
  - Ben's line no longer prints the follow-up.
  - Grams top answer 32%.
  - 0.000% repeated Test questions in all 7 Tests.
- **Show me's that start on the question:** 112 of 128 plans start at the ask frame. The step player then plays the jump, the count or the take-away in front of the student. This is the opposite of MG7 Division's round-3 problem.
- **The two-part Test questions** work with the shared engine's new "tap selects, Next makes it final".
- **Unit 3 Check Q4** now asks the water-bottle trap with no unit word on the scale.
- **Unit 4** stories all read "A story", and the Key Idea separates "both together" from "how far apart".

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`; the lead decides; don't edit)

1. **A show-it never opens on a later part's answer** (source: MG7 TMD U1 Check Q3 and U6 Check Q1, round 3; scope: all labs whose Check replays its show-it after a right answer).
   > "A Check part's show-it starts at that part's ask frame. Its first frame and its step list must not state the answer of a later part ('It is 7:56' before 'What time is it now?'). Order a picture's frames in the order the parts are asked."
2. **The ask-frame check reads only the shown pieces** (source: MG7 TMD round 3; scope: all labs on the step player; a tooling note for the brute force in "Labels on ask and stop frames").
   > "Read each step's ask picture from that frame's own pieces (not hidden), not from the rendered stage: the stage holds every frame's pieces at opacity 0, so text checks on it give false alarms and hide real ones. A readout set in one frame (a digital time, a total) stays in every later frame."
3. **A tool's wrong-answer line says which way to go** (source: MG7 TMD U1 Set the hands; scope: all labs with a hands-on tool).
   > "When a student overshoots on a tool (clock, number line, scale), the line names the direction: 'You went past 11. Tap − 1 to go back.'"

## 8. What I could not check

- **In a browser:** U5 Check Q3 (it needs the tap board). C3-41 is from the code and a render of that frame's pieces.
- **Practice Near the hour, No side, in a browser.** C3-40's Practice half is from the render script; its Check twin is browser-confirmed.
- **Every Show me in a browser.** I opened 8 Practice samples (4 starting at the ask frame, 4 starting late) and 2 Check show-its with motion on. The other 118 plans are classified from code.
- **Real iPad speech, touch and emoji,** and real students.
- **Wording:** the English checker owns it. Wording above is given only as part of a learning fix.
