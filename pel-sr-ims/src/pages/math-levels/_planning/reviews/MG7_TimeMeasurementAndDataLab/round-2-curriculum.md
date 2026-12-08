# MG7 Time, Measurement & Data: curriculum review, round 2 (re-review)

- **Lab:** MG7 Time, Measurement & Data (`MG7/MG7_TimeMeasurementAndDataLab.tsx` + `MG7/TimeMeasurementAndDataLab/`)
- **Round:** 2, re-review of round 1's fixes (`round-1-merged.md`, `round-1-fixes.md`)
- **Date:** 2026-12-06
- **Grade band assessed:** 2nd–3rd. The work is grade-3 level, for any age meeting it for the first time, on an iPad with read-aloud on and the iPad keyboard. Short sentences plus pictures; taught words can be asked.
- **Standards:** 3.MD.1–3.MD.4 (CA CCSS, from `_planning/CCSS_K8_STANDARDS_REFERENCE.md`).
- **Mr. Lee is away.** Every "Needs the user's decision" below is marked for the lead.
- **Evidence:**
  - The code, as of 09:19 today (after the fixer's last edits to `common.tsx` and the Unit 4 files).
  - A new brute-force script of my own: an esbuild bundle of the real generators, 2,500 draws of every Practice type, and 20,000 sittings of every Unit Test and of the Module Test. It checks repeats by the engine's own `questionKey`, and separately "same words + same answer". It also flags:
    - a typed answer that is already printed earlier in the story, prompts or explain lines;
    - a step that repeats an earlier step's answer;
    - a follow-up answer that is printed in part 1.
    The script and its output are in the scratchpad (`cur-r2/`).
  - The fixer's round-1 screenshots in `screenshots/round-1/`.
  - A re-run of the mixed-number speech check for MG6, MG9 and MG10.
  - I did not run the lab in a browser this round.
- **Shared code checked:**
  - `shared/components/MathText.tsx`: mixed numbers are now spoken "2 and 3 fourths".
  - `shared/engine/UnitTest.tsx`: the new part-1 lock, checked against this lab's 6 kinds of two-part Test questions.
  - `shared/anim/ClockNode.tsx` and the KCheck `time` box and `scale`: unchanged since round 1, and nothing in round 1's fixes touches them.

## 0. Status of round 1's fixes

46 merged rows were marked **Fix**. Results:
- **39 Fixed.**
- **1 Not fixed:** the Unit 6 part of C1-14.
- **6 Fixed, but caused a new problem:** C1-02 (Unit 2), C1-02 (Unit 6), C1-04, C1-08, C1-13 and C1-19.

The 2 Skips (C1-23, and the half tap in C1-21) are not re-reported.

| ID(s) | Status | Evidence / note |
|---|---|---|
| C1-01 + E1-14 (U1) | **Fixed** | Set the hands draws `offFive(6, 29)` or `offFive(31, 57)` (`TellingTimeToTheMinute.tsx:475`), and the Test does the same (`TellingTimeToTheMinuteTest.tsx:49`). The smallest answer to "which number is the minute hand just past?" is 1. |
| C1-02 (U2) + E1-26/18/16 | **Fixed, but caused a new problem → C2-29** | Ben's number is never the follow-up answer, and the No claims now sit on both sides of 100. But the "10 off" No explanation prints the follow-up's answer ("Add the jumps: **40** + 40 = 80") in 16.8% of Practice draws. |
| C1-02 (U5) | **Fixed** | Yes asks for the squares and No asks for the votes. Neither answer is printed in the claim or in the explanation (brute force: 0 copies). |
| C1-02 (U6) | **Fixed in the Tests; in Practice it caused a new problem → C2-28** | The ruler has no length printed now. But the Yes/No explanation shown just before the follow-up prints the follow-up's answer in 100% of Practice draws. |
| C1-03 | **Fixed** | Two-step and "fewer" problems appear in the Watch (tab "Two steps"), Check Q4, Practice (1/3 two-step, 1/3 fewer) and both Tests. |
| C1-04 + E1-22 + P-11 | **Fixed, but caused a new problem → C2-27** (see also C2-25, C2-35) | Compare is a 4th kind, with a Watch tab, Practice, a Test slot and a Module slot. The new Test "What kind of story?" item gives a question sentence only to Compare stories, and "Sam buys apples and pears." has no question, so it could be Compare. |
| C1-05 + E1-08 + C1-17 + E1-21 | **Fixed** | Share uses only 2, 3, 4, 5 or 10 jugs (`shareFact`), and the Key Idea has the sharing line. |
| C1-06 + C1-07 + open item 2 | **Fixed** | `plotPlan` sets the counts. No Unit 6 typed answer is above 36% (Practice), 34% (Test slot 6) or 34% (Module slot 29). Half of the Practice plots show whole-number labels only, and the Test's make-a-plot board does too. |
| C1-08 + E1-20 + E1-07 + P-9 | **Fixed, but caused a new problem → C2-26** | Check Q4 asks the plan's trap now. But the dial in its picture prints the word "kilograms" under the needle, and its Look here says "about 1 kilogram". |
| E1-01 | **Fixed** | `TimeSay` (`diagrams/kit.tsx:82`). |
| E1-02, E1-03 | **Fixed** | grep finds none of the old phrases. |
| E1-04 + E1-05 + E1-23 + P-14 | **Fixed** | No ⭐ appears as a picture; each topic has one named icon (`graphData.tsx:16-21`). |
| E1-06 | **Fixed** | Re-run: MG9 "3 and 3 fourths", MG10 "2 and 3 eighths \| 1 and one fourth", MG6 "1 and one half". |
| E1-09, E1-10 | **Fixed** | |
| C1-09 (U3, U5, U6) | **Fixed** | In each unit, the words draws ask only the reading, the total or the length. |
| C1-10 | **Fixed** | When the hand is just past the 12, the hint and Show me count the small marks (`TellingTimeToTheMinute.tsx:299-300`). |
| C1-11 + E1-17 + E1-16 | **Fixed** | Start hours run 1–12 and the times wrap past 12. About 1 in 5 draws stay in one hour. The Key Idea and tab names are updated. |
| C1-12 | **Fixed** | `hourQuestion` is 65–85 minutes. |
| C1-13 + C1-24 | **Fixed, but caused a new problem → C2-33** | The twin slots now use different ranges. But the Unit 3 bucket slots (by 2s and by 5s) still ask the same words with the same answer in 4.9% of sittings. |
| C1-14 | **Not fixed (Unit 6 Q2 part)**; the Unit 1 and Unit 6 Q3 parts are fixed | Unit 6 Q2 now asks about 2 2/4, but its answer is still **3**. Its Look here (`LOOK.more`) opens the Watch frame "**3** crayons are 2 3/4 inches long" (`Q2_DATA`, `LinePlotsWithFractionalData.tsx:64`; `WATCH_DATA` has three 11s). **Fix:** give `Q2_DATA` two or four 10s (and update the why line). |
| C1-15, C1-16, C1-18 | **Fixed** | |
| C1-19 + bathtub | **Fixed, but caused a new problem → C2-32** | The sensible ranges push the gram scale's "last label" answer to 100 in 44% of draws. |
| C1-20 | **Fixed** | `DR = 140`; the labels are drawn in a layer above the needle (`measureScenes.tsx:72-141`). |
| C1-21 + E1-12 + P-13 | **Fixed** (picture, words) | Once the board step is done, or during Show me, the finished graph is drawn (`ScaledGraphs.tsx:726`). |
| C1-22 | **Fixed** | `LOOK.until`. |
| E1-11 … E1-30, P-1 … P-20 | **Fixed** | Spot-checked by grep. P-18: the Check and the Test say "…than … inches long?", but the Practice step 3 prompt (`LinePlotsWithFractionalData.tsx:475`) still has no "than …". I'm leaving that to the English checker. |

## 1. Verdict

**Ready after fixes.** Round 1's big problems are solved, and the lab now covers all of 3.MD.1–4:
- the clock 0 answer is gone;
- two-step and "fewer" graph problems, and Compare stories, are in;
- sharing counts by groups students know;
- the line-plot answers are spread out.

The biggest remaining problem is the same kind as round 1: **the answer is on screen before the student works it out**, now in new places:
- In Unit 4 Mixed Practice, the title above every story is the answer to "What kind of story is it?".
- In Unit 3 Check Q4, the scale prints "kilograms".
- In Unit 6 "The same mark?", the follow-up's answer is printed in the Yes/No explanation just above it.

## 2. Top 5 changes

1. **C2-25 (Major).** Unit 4 Practice: give every story the same title ("A story"). Today the title reads "Compare", "Take away", "Put together" or "Equal groups" right above "What kind of story is it?", in Mixed too, where the stars are earned.
2. **C2-28 (Major).** Unit 6 "The same mark?": the Yes/No explanations must not say "It ends 3 fourths past 2" before the follow-up asks for that length.
3. **C2-26 (Major).** Unit 3 Check Q4: hide the word "kilograms" on that dial, and reword its Look here so it doesn't say the answer.
4. **C2-27 (Major).** Unit 4 Test "What kind of story?": give every story its question, so a two-amount story is clearly Put together or Compare.
5. **C2-30 + C2-29 (Minor).** Unit 1 Near the hour (Yes side): step 3 asks step 1's number again. Unit 2 "Is Ben right?": one No explanation prints the follow-up answer.

## 3. Scorecard (after the round 1 fixes)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Telling Time | Strong | Strong | Strong | Strong | Strong | Strong | OK (Near the hour Yes repeats step 1, C2-30) | OK |
| 2 Elapsed Time | Strong | Strong | Strong | Strong | OK (end clock drawn on the ask, C2-31) | Strong | OK (C2-29) | OK |
| 3 Volume & Mass | Strong | OK | **Weak** (Check Q4 prints its answer, C2-26) | Strong | OK | Strong | OK (Test unit slot always liters, C2-33) | OK |
| 4 Word Problems | Strong | OK | OK (Compare vs. two-amount Put together not separated, C2-35) | OK | Strong | **Weak** (Test kind item ambiguous, C2-27) | **Weak** (title gives the kind, C2-25) | OK |
| 5 Scaled Graphs | Strong | Strong | Strong | Strong | Strong | Strong | Strong | OK |
| 6 Line Plots | Strong | Strong | OK (Check Q2 Look here = answer, C1-14) | OK | Strong | Strong | **Weak** (same-mark follow-up printed, C2-28) | OK |

## 4. All findings (new this round, numbered after round 1's last ID)

### Unit 1 · Telling Time to the Minute

**C2-30 · Minor · Layer 7 (a follow-up repeats an earlier step)**
- **What:** In Near the hour Yes draws (the minute hand 1–9 minutes past the 12):
  - Step 1 asks "How many minutes past the hour?" → m.
  - Step 3 asks "How many minutes after 8:00?" → the same m.
  - By then step 1's answer line ("5 minutes.") and the digital readout ("☐:05") are both on screen. A guesser copies them.
- **How often:** 51% of Near the hour draws (brute force: 1,281 of 2,500).
  - Click path: Unit 1 → Practice → Near the hour → New problem until "Is it past N o'clock?" is Yes.
- **Evidence:** `TellingTimeToTheMinute.tsx:404, 426, 439-455`; brute-force example "How many minutes past the hour?=5 ; Is it past 8 o'clock?=Yes ; How many minutes after 8:00?=5".
- **Fix:** on the Yes side, drop step 3 (minutes → Yes/No → time). Or ask what the No side asks: "How many more minutes until {N+1}:00?" (60 − m, count on from m). Keep step 3 on the No side.

### Unit 2 · How Much Time Passed

**C2-29 · Minor · Layer 7 (no answer before its step). New problem from C1-02 (U2).**
- **What:** When Ben's wrong claim is "10 off", a right "No" shows "Right! Ben is wrong. Add the jumps: **40** + 40 = 80." The very next step asks "How many minutes from 8:20 to 9:00?" → 40.
- **How often:** 16.8% of "Is Ben right?" draws (420 of 2,500; 1/3 of No draws). Practice only: the Test shows no explanations.
- **Evidence:** `units/common.tsx:109`; brute-force example above.
- **Fix:** keep that explanation to "Right! Ben is wrong. Jump to the hour, then jump the rest." The sum is shown on the wrap-up line after the follow-up anyway.

**C2-31 · Minor · Layer 5 (the stuck picture shows the answer)**
- **What:** "When is … done?" and "When did … start?" ask for the time on the time line's `rest` frame. In that frame the small clock at the unknown end is already drawn with the answer time (`sc.set("c1", { hide: false … })` and `c0` for start). The time tag still says "?", but the clock answers it. Check Unit 2 Q3 (the game ends at 11:25) and Q4 (the show started at 7:40) use the same frame.
- **Evidence:** `diagrams/timeScenes.tsx:279, 297` (unhidden before the `rest` snap); the ask frames are `endStep(…, f.at.rest)` at `ElapsedTimeAndIntervals.tsx:428, 476`, the start step at `:612`, and Check `:220, :316`.
- **Fix:** unhide the end (or start) clock in the `total` frame, next to the violet time tag. The Show me and the done picture still show it.

### Unit 3 · How Heavy? How Much Does It Hold?

**C2-26 · Major · Layers 3/7 (the Check prints its answer). New problem from C1-08.**
- **What:** Check Q4 asks "This bottle holds 1 liter of water. We put it on a scale. Which unit does the scale show?". It shows `dialFrames(KG20, 1, …)`, and every dial prints its unit word under the face (`measureScenes.tsx:119-121`) and in its screen-reader label ("A scale from 0 to 20 kilograms"). So the answer, **kilograms**, is written in the picture before any try. Also, `LOOK.bottle` (used on Q4 and on its follow-up) says "On a scale it is about **1 kilogram**", which is both answers.
- **Who it hurts:** the procedure-follower who thinks "water means liters" reads "kilograms" off the picture and never meets the trap, the only Check item for the plan's main misconception.
- **Evidence:** `MeasuringVolumeAndMass.tsx:26, 60, 223-251`; `diagrams/measureScenes.tsx:114, 119-121`.
- **Fix:**
  - Add a `hideUnit` option to `DialNode`/`dialFrames` (no unit text; aria "A scale"), and use it for Q4's picture. Show the unit word in the show-it.
  - Change `LOOK.bottle.say` to "Look here. Watch the bottle go on the scale. What does a scale tell?"

**C2-32 · Minor · Layer 7 (answers spread out). New problem from C1-19.**
- **What:** In "Read the scale: grams" step 1 ("What label do you stop at?"), the answer is **100** in 44% of draws and 200 in 36%. That is because 4 of the 5 light things are 110–250 g.
- **Evidence:** brute force `{"100":1102,"200":901,"300":344,"400":153}`; `units/common.tsx:131-137`.
- **Fix:** add two heavier light things on the 0–500 g dial, such as "a shoe" 250–450 and "a jar of jam" 300–480. Or raise the toy bear and book floors to 250. Re-check that no answer is above 40%.

**C2-33 · Minor · Layer 7 (Tests never repeat; no slot has one answer). New problem from C1-13.**
- **What:**
  - The Test's two bucket slots (by 2s to 10 or 20, and by 5s to 20) ask the same words "How many liters of water are in the bucket?" with the same answer in **4.9%** of sittings. Only the picture differs, which the checklist counts as the same question. The engine's key misses it because the prompt has no number.
  - The "how much it holds" unit slot is **liters in 100%** of sittings.
  - The "how heavy" slot is kilograms in 67%.
- **Evidence:** brute force "TEST measuringVol sameWords+Answer 4.880%", "q7 top liters 100%"; `MeasuringVolumeAndMassTest.tsx:15-23, 50-68, 94-104`.
- **Fix:**
  - Give the by-5s slot readings of 11–19 only, and the by-2s slot readings of 3–9 only, so the answers can't meet.
  - For the unit slots, draw both from one pool of 9 items without repeats, so each slot's answer varies. Or add a "how heavy is a jug of milk" item to the holds slot.

**C2-34 · Minor · Layer 3 (a no-picture Test kind needs no-picture Practice)**
- **What:** In every "Which unit?" Practice draw, the unit pick is asked over the rule card: "How heavy? grams or kilograms. How much it holds? liters.", plus "holds 1 liter / about 1 kilogram". The Test and Module unit items have no picture. So the student never practices the pick, including the water trap, without the card in view (Mr. Lee's self-learning rule: no-picture Test kinds need no-picture Practice draws).
- **Evidence:** `MeasuringVolumeAndMass.tsx:502-504` (ask `u.at.l`); `screenshots/round-1/u3-which-unit-820x1180.png`; `MeasuringVolumeAndMassTest.tsx:67` (`visual: null`).
- **Fix:** in about half the draws, ask the pick with only the thing's icon (or no picture). Make the rule card the hint picture (it appears after a miss or on Show hint).

### Unit 4 · Stories About Mass and Liquid Volume

**C2-25 · Major · Layer 7 (no answer before its step: the title)**
- **What:** Every Practice story is titled with its kind: "Put together", "Take away", "Equal groups", "Compare" (and "Share", whose kind is Equal groups). The title is printed right above the story, and step 1 asks "What kind of story is it?". In **Mixed** Practice, the only place that gives stars, the title answers step 1 in 4 of 6 types. The round-1 fix (no keyword decides the kind) is undone by the title.
- **Who it hurts:** the procedure-follower and the guesser. Each gets the kind step for free and never pictures the story.
- **Evidence:** `WordProblemsWithMassAndVolume.tsx:333, 401, 475, 517, 582`; `screenshots/round-1/u4-compare-820x1180.png` shows "Compare" above "The water tank holds 73 liters… What is the difference?" with the four kind buttons below.
- **Fix:** give all Unit 4 story types one title, "A story" (or "Mass and liquid volume story"); leave "Same units?" as it is. The type picker keeps its labels.

**C2-27 · Major · Layer 6 (an ill-posed Test item). New problem from C1-04.**
- **What:** The Test's "What kind of story is it?" (Unit 4 slot 2) gives a question sentence only to Compare stories ("…How many more kilograms is the dog?"). The other three kinds are statements with no question. So:
  1. "Has a question → Compare" decides the answer.
  2. "Sam buys 30 kilograms of apples and 20 kilograms of pears." has no question. It is as much a Compare situation as a Put together one, and a student who answers Compare is marked wrong.
- **Evidence:** `WordProblemsWithMassAndVolumeTest.tsx:80-91`.
- **Fix:** end every story with its question, as in Practice:
  - Put together: "How many liters now?" or "How many kilograms in all?"
  - Take away: "How many liters are left?"
  - Equal groups: "How many kilograms in all?"
  - Compare: as now.
  Also, "A jug has 40–90 liters of juice" should be "A tank" (the fixer's note).

**C2-35 · Minor · Layer 3 (the Key Idea and hints don't tell Compare from Put together)**
- **What:** Half of the Put together draws have two separate amounts: Ben's two jugs (form 1), and Sam's apples and pears (form 3). The Compare hint asks "Are there two different things to line up side by side?", and the Key Idea says "Or do you compare two things?". Both also fit those Put together stories. What really separates them is what the story asks for: both amounts together, or how far apart they are. Nothing says that.
- **Evidence:** `WordProblemsWithMassAndVolume.tsx:291, 304-331, 750`.
- **Fix:**
  - Compare hint: "Picture it. Does it ask how much bigger one is than the other?"
  - Put together hint: "Picture it. Does it ask for both amounts together?"
  - Key Idea: "Do you want them together, or how far apart they are?"

**C2-37 · Polish · Layer 7**
- **What:** In "Same units?" Yes draws, the follow-up total (rice + more rice) equals the flour amount in the story in about 7.5% of Test and Module sittings. Example: 500 g flour, 300 g rice, 200 more → 500. Copying the flour number is right.
- **Evidence:** brute force "q4f/q8f IN_PART1 7.4–7.5%", Module q19 7.3%; `WordProblemsWithMassAndVolumeTest.tsx:94-107` (Practice `:633-662` draws the same way).
- **Fix:** redraw when b + more equals a.

### Unit 5 · Picture Graphs and Bar Graphs

**C2-36 · Polish · Layer 7 (Tests never repeat)**
- **What:** "How many votes for Pears?" with the same answer (on different graphs) appears twice in 0.29% of Unit 5 Test sittings and 0.36% of Module sittings.
- **Fix:** the picture-graph and bar-graph read slots use different topics, or the second slot skips a row name already asked.

### Unit 6 · Measure to a Fourth Inch, Then Make a Line Plot

**C2-28 · Major · Layer 7 (no answer before its step). New problem from C1-02 (U6).**
- **What:** "The same mark?" in Practice asks "Is the crayon 2 and 1/2 inches long?" and then "How long is the crayon?". The Yes/No explanation, shown just before the follow-up, gives the follow-up away:
  - On **No** it says "Right! It ends **3 fourths past 2**." That is the whole answer (2 and 3, with the 4 already printed).
  - On **Yes** it says "It ends on the middle mark. **2 fourths** is the same as 1 half." With the 2 from the claim, that is the whole answer (2 and 2).
  - So 100% of Practice draws are a copy, and the guesser earns clean Mixed solves. The Test is fine, because it shows no explanations.
- **Evidence:** `LinePlotsWithFractionalData.tsx:522-529` (explain), `:533-549` (follow-up).
- **Fix:**
  - No explanation: "Right! It does not end on the middle mark."
  - Yes explanation: "Yes. It ends on the middle mark."
  - Move "1 half is 2 fourths" into the follow-up's hint ("Count the fourths past 2.") and its Show me.

(C1-14, Unit 6 Q2: not fixed. See the status table.)

### Shared and device

**C2-38 · Polish · Layer 8 · Unverified.** Unit 3 Check Q4 passes `options={shuffle(UNITS3)}` inside render (`MeasuringVolumeAndMass.tsx:226`). `CheckSequence` re-renders every item when a question is answered, so the three buttons can change order on screen after Q4 is done. **Fix:** shuffle once (`useMemo`).

**C2-39 · Polish · Layer 8 · Unverified.** 🪣 (bucket) draws as an empty box in the headless-Edge screenshot (`u3-which-unit-820x1180.png`). 🫙 (jar, Unit 4 jugs) is newer still. Both are fine on iPadOS 15.4+, but they would be blank boxes on older iPads. **Fix:** check the school iPads' iPadOS version, or swap in 🧺/🥤.

**Part-1 lock (shared `UnitTest.tsx`), checked with this lab:**
- All 6 kinds of two-part Test questions behave:
  - Unit 1 near the hour → time
  - Unit 2 Ben → first jump
  - Unit 3 more than → reading
  - Unit 4 same units → sum
  - Unit 5 Lena → squares or votes
  - Unit 6 same mark → length
- The lock is **needed** here. Two follow-ups reveal part 1's answer:
  - Lena's follow-up asks squares only when the answer is Yes.
  - The same-units follow-up names "grams of rice" only when the answer is Yes.
  Before the lock, "← Back" let a student read the follow-up and change part 1.
- One effect to know about: a Yes/No tap submits at once, so a slip of the finger on part 1 can't be undone once the follow-up shows. I'm not reporting it; it is the intended trade-off.
- No finding.

**`MathText` "and" (shared):** correct in MG6, MG9 and MG10 (re-run above). No finding.

**Counts (new this round):** Blocker 0 · Major 4 (C2-25, C2-26, C2-27, C2-28) · Minor 7 (C2-29 to C2-35) · Polish 4 (C2-36 to C2-39). Also 1 old Minor not fixed (C1-14, Unit 6 part).

## 5. Persona walkthrough highlights

1. **The guesser, Unit 4 Mixed.**
   - He reads "Compare" in the title and taps Compare. That's right, with no picturing.
   - Next draw: he reads "Take away" and taps Take away.
   - He never decides a kind himself, and earns a star each time (C2-25).
2. **The procedure-follower, Unit 3 Check Q4.**
   - He believes "water means liters".
   - The scale picture says "kilograms", so he taps kilograms.
   - The Check passes, and the trap was never tested (C2-26). The Practice draws that test the trap all show the rule card (C2-34). He finally meets the bare question in the Test.
3. **The guesser, Unit 6 "The same mark?".**
   - He taps No: "Right! It ends 3 fourths past 2."
   - He types 2 and 3 and gets a clean solve without counting a mark (C2-28).
4. **The student with a gap, Unit 4 Test.**
   - She reads "Sam buys 30 kilograms of apples and 20 kilograms of pears. What kind of story is it?"
   - She pictures the two bags side by side, taps Compare, and is marked wrong (C2-27).

## 6. What's working well (keep)

- **Round 1's main fixes landed cleanly:**
  - Unit 6 line-plot counts are spread out (no answer above 36%).
  - Half of the Practice plots read whole-number labels only, as the Test does.
  - Two-step and "fewer" graph problems run from the Watch through the Module Test.
  - Compare has its own bar picture: start at the smaller amount and jump up (start at the known number).
- **No exact Test repeats by the engine's key** (0.000% in 20,000 sittings of every Test). Yes/No is balanced per sitting (1 of 2 in each Unit Test, 3 of 6 in the Module).
- **Lena and Ben no longer give their follow-ups away** in the claim. The No claims sit on both sides of 100 and include halfway bars.
- **Sensible amounts:** the cat is 3–8 kg, apples 150–250 g, and the bathtub is a "how much it holds" estimate.
- **Elapsed time stays inside one hour in about 1 in 5 draws and wraps past 12** (12:50 + 20 → 1:10).
- **The bigger dial and the labels above the needle** read well in the round-1 screenshots.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`; the lead decides; don't edit)

1. **Titles never answer a step** (source: MG7 TMD Unit 4; scope: all grades). Add to "No answer before its step":
   > "A Practice title is printed above the story: it never names the kind, unit or answer a step asks for ('Compare' over 'What kind of story is it?'). Give all types of a kind-picking unit one neutral title."
2. **Pictures never print the asked word** (source: MG7 TMD Unit 3 Check Q4; scope: all grades).
   > "When a step asks for a unit or a label, the ask picture hides that word (a scale's unit name, an axis title); it appears in the show-it."
3. **Yes/No explanations are part of the brute force** (source: MG7 TMD Units 2 and 6; scope: MG6 and up).
   > "The line shown after a right Yes/No is read before the follow-up: it never states the follow-up's number ('It ends 3 fourths past 2'); it says only whether the claim holds."
4. **Kind items carry their question** (source: MG7 TMD Unit 4 Test; scope: all grades with a kind step).
   > "Every 'What kind of story is it?' item ends with the story's question; a statement with two amounts and no question can be Put together or Compare and is never asked."
5. **No repeat of any earlier step** (source: MG7 TMD Unit 1 Near the hour; scope: all grades). Widen "A follow-up never repeats the step before it" to "…never repeats any earlier step's answer for a whole side of a bucket (all Yes draws, all No draws)".

## 8. What I could not check

- **The lab in a browser:** I did not walk wrong → wrong → Show me → Try one like it with sound on this round. Two things in particular are unverified:
  - the Show me of set the hands and draw the graph inside the tool slot;
  - whether the Unit 3 Check Q4 buttons reorder (C2-38).
- **Real iPad emoji, speech and touch** (C2-39), and real students.
- **Wording:** the English checker owns it. Wording above is given only as part of a learning fix. P-18's Practice prompt is left to that checker.
