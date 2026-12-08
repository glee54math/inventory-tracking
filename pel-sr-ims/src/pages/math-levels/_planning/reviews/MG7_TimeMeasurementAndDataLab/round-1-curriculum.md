# MG7 Time, Measurement & Data: curriculum review, round 1

- **Lab:** MG7 Time, Measurement & Data (`MG7/MG7_TimeMeasurementAndDataLab.tsx` + `MG7/TimeMeasurementAndDataLab/`)
- **Round:** 1 (full review)
- **Date:** 2026-12-06
- **Grade band assessed:** 2nd–3rd (grade-3 level work, any age, first time seeing it; iPad, read-aloud on, iPad keyboard, no number pad). Short sentences plus pictures; taught words can be asked.
- **Standards:** 3.MD.1–3.MD.4 (CA CCSS text from `_planning/CCSS_K8_STANDARDS_REFERENCE.md`; 3.MD.3 wording "solve one- and two-step 'how many more' and 'how many less' problems" checked against the official text).
- **Design used:** `mockup/index.html`, `decisions-2026-12-06.md` (all Claude's calls, Mr. Lee away), `look-2026-12-05.md`, `round-0-build.md`, `plan.md`, strand notes. Mr. Lee's standing rules from MEMORY.md (start at the known number, strategy first, skip count before ×, Yes/No follow-ups, honest stars, retry never the same problem).
- **Evidence:** code (file:line); a scratch brute-force script (esbuild bundle of the real generators: 3,000–20,000 draws per Practice type, 20,000 sittings per Unit Test and the Module Test; deleted after use); the builder's screenshots in `screenshots/build/`. I did not run the lab in a browser this round (see "What I could not check").
- **Assumed:** decisions 1–17 stand (they are the lead's calls while Mr. Lee is away). Items that change them are marked **Needs the user's decision** (the lead decides while Mr. Lee is away).

## 1. Verdict

**Ready after fixes.** The lab teaches well. The time line, skip-count-then-count-on, the red-slash take away and the fourths ruler are clear, and every unit has a gated, one-at-a-time Check with Look here, Show me and Try one like it. The biggest problem is mastery. In three Yes/No groups the follow-up answer is already printed in the claim, and Unit 6's line-plot answers are almost always "2, 1, 1", so a guesser can earn clean solves. Two parts of the standards are also missing: two-step and "how many less" graph problems (3.MD.3), and "find the difference" mass/volume stories (3.MD.2). One Unit 1 answer is wrong math: a clock answer of "0" where the right answer is 12.

## 2. Top 5 changes

1. **C1-01 (Blocker).** Set the hands: never ask "just past which number?" when the minute hand is just past the 12. Today the answer is 0, so a student who types 12 is marked wrong.
2. **C1-02 (Major).** Yes/No follow-ups must not be copyable. "Is Ben right?", "Is Lena right?" and "The same mark?" all print their follow-up answer on screen, in Practice and in the Tests.
3. **C1-03 (Major).** Add two-step and "how many fewer" graph problems (3.MD.3) to Watch, Check, Practice and the Tests.
4. **C1-07 + C1-06 (Major).** Unit 6 line plots: spread the counts, which are "2, 1, 1" in 60% of draws. Also practice reading a line plot whose fourth marks have no labels, as the Test does.
5. **C1-04 + C1-05 (Major).** Unit 4: add "how much heavier / how much more" difference stories, and keep sharing to counts students know (count by 2, 3, 4, 5 or 10 only).

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Telling Time | OK | Strong | Strong | OK | Strong | **Weak** (clock answer 0, C1-01) | OK | OK |
| 2 Elapsed Time | OK (no same-hour, no 12:00 crossing) | Strong | Strong | Strong | Strong | Strong | **Weak** (Ben Yes copy; Test always 60) | OK |
| 3 Volume & Mass | OK (estimation thin) | OK | **Weak** (mass vs volume trap never checked) | Strong | OK (unlikely weights) | Strong | OK | OK (small dial marks) |
| 4 Word Problems | **Weak** (no difference stories) | OK | OK | OK (count by 7s) | Strong | Strong | OK | OK |
| 5 Scaled Graphs | **Weak** (no two-step, no "less") | Strong | OK (halfway bar not in Watch) | OK (draw Show me has no picture) | OK | Strong | **Weak** (Lena Yes copy; every halfway bar is Yes) | OK |
| 6 Line Plots | Strong | Strong | **Weak** (Test plots unlabeled, never practiced) | OK | Strong | Strong | **Weak** ("2, 1, 1" answers; same-mark copy) | OK |

## 4. All findings

### Unit 1 · Telling Time to the Minute

**C1-01 · Blocker · Layer 6 (math accuracy)**
- **What:** In Set the hands Practice, step 2 asks "The minute hand is just past which number?" The answer is `Math.floor(m / 5)`. When m is 3 or 4 that answer is **0**. A student who types the true answer, **12**, is marked wrong. The hint says "Count by 5s: which number is 0?", Show me says ". 0 is the 0." and the wrap-up says "the minute hand is just past the 0". This teaches that a clock has a 0.
- **Who it hurts:** every persona who meets 11:04 and similar times. They are marked wrong for the right answer and get no way to be right except typing 0.
- **How often:** 4.7% of Set the hands draws (script: 934 of 20,000). Click path: Unit 1 → Practice → "Set the hands" → New problem until the time ends in :03 or :04.
- **Evidence:** `units/TellingTimeToTheMinute.tsx:473` (`offFive(3, 29)` allows 3 and 4), `:523-535` (step 2). Script sample: `{"story":"Show 11:04 on the clock.","ans":0,"hint":"Count by 5s: which number is 0?","showMe":". 0 is the 0."}`.
- **Fix:** draw `offFive(6, 29)` for the early half, so the hand is always past 1 or later. Or, when k = 0, make the answer 12 and the text "just past the 12". Do the same check for `setQuestion(false)` in the Test (`TellingTimeToTheMinuteTest.tsx`, `offFive(3, 29)`). It has no follow-up today, but keep the ranges the same.

**C1-10 · Minor · Layer 4 (getting unstuck)**
- **What:** In Near the hour, the "Yes" draws use minutes 1–9. When the minutes are 1–4, the minutes step's Show me reads **". Then 1, 2."** (an empty count by 5s). The hint says "Count by 5s to the last number the minute hand passed", but the hand has passed no number. The picture is right ("just past 12. Start at 0.").
- **How often:** 22% of Near the hour draws (script: 657 of 3,000).
- **Evidence:** `TellingTimeToTheMinute.tsx:298-299` (`minutesStep`), `:403`.
- **Fix:** in `minutesStep`, when k = 0, set the hint to "The minute hand is just past the 12. Count the small marks." and Show me to `Count the small marks: 1, 2 … m.`

**C1-22 · Minor · Layer 3 (Look here)**
- **What:** Check Q3, step "How many more minutes until 8:00?", uses `LOOK.hour`. Its spoken line is "The hour hand is near 3, but not there yet." That is about the hour, not counting on to 60. The Watch example 2:58 already has a count-on-to-the-12 frame (`until`), but no Look here opens it.
- **Evidence:** `TellingTimeToTheMinute.tsx:214`; `diagrams/timeScenes.tsx:126-135`.
- **Fix:** add `LOOK.until = { target: "u1-until", say: "Look here. Count on to the 12." }`. Add it to example b's `moreSpots` with `lookFrom: ex.b.at.until`, and use it on this step.

### Unit 2 · Elapsed Time

**C1-02 · Major · Layer 7 (mastery). Also covers Unit 5 and Unit 6 (see there).**
- **What:** "1 hour = 60 minutes" Practice says "Ben says it took N minutes. Is Ben right?". The follow-up then asks "How long did the trip take?" On a **Yes** draw, N is the answer, so the follow-up is a copy of the story. On a **No** draw, Ben's number is always 100 or more. So "100 or more means No" decides every draw without any time reasoning (script: No ⇔ said ≥ 100 in 20,000 of 20,000 draws). A guesser who taps Yes and copies the number gets a clean solve half the time. The Unit 2 Test `benQuestion` and Module Test slot 9 have the same problem.
- **Evidence:** `ElapsedTimeAndIntervals.tsx:590, 611-627`; `ElapsedTimeAndIntervalsTest.tsx:58-75`; script: step 2 answer printed in the story in 49.0% of draws.
- **Fix:** keep Ben's claim, but make the follow-up ask for something Ben did not say: "How many minutes is the jump from {start} to {hour}?" (the first jump) or "How many minutes after the full hour?" (the extra). For the No side, add a wrong claim under 100 half the time, such as the extra only ("Ben says 15 minutes": he forgot the hour). That way the size of the number does not decide the answer.

**C1-11 · Minor · Layer 1 (standards and sequence)**
- **What:** Every elapsed-time problem in Practice and the Tests crosses an hour (`crossPair`). None stays inside one hour, and none crosses 12:00 (start hours are 1–10). The plan lists "no rollover" buckets and "crosses noon/midnight". The 12 → 1 rollover (12:50 + 20 → 1:10, not 13:10) is a classic grade-3 slip and is never met. The Check's Q1 (3:20 to 3:45) is the only same-hour case. The Key Idea says "Jump to the next hour", which is backwards for "When did it start?" (you jump back).
- **Evidence:** `units/common.tsx:57-65` (h = 1–10); script: 0 of 15,000 stories have a 12:xx time. Key Idea: `ElapsedTimeAndIntervals.tsx:658`.
- **Fix:** let `crossPair` start at h = 1–12 (use `tText`/`hr12`, which already wrap). Add a same-hour draw in about 1 of 5 "How long?" and "When does it end?" problems (the time line already handles one jump: "Both times are in the same hour. Jump once."). Change the Key Idea to "Jump to the hour (back to the hour when you know the end), then jump the rest."

**C1-12 · Minor · Layer 7 (mastery)**
- **What:** Unit 2 Test slot 3 (`hourQuestion`) and Module Test slot 10 always have the answer **60** (from a time to the same time 1 hour later). No Practice draw asks exactly this; Practice "1 hour = 60" trips are 65–85 minutes.
- **Evidence:** `ElapsedTimeAndIntervalsTest.tsx:78-82`; script: slot 3 has 1 distinct answer in 20,000 sittings.
- **Fix:** ask "from 3:25 to 4:40" style (60 + 5 to 25 minutes), which is the Practice kind. Or keep 1 hour but add a second part ("and 15 more minutes: how many in all?").

**C1-13 · Minor · Layer 7 (Tests never repeat)**
- **What:** Several Tests use one generator in two or three slots with the same ranges. Exact repeats are 0% (`distinctTest` works). Overlapping ranges remain:
  - Unit 2: end time ×3 (slots 1, 4, 10, the last two both "words"; the header comment says "a longer end time in words", but it is the same generator), how long ×2, start time ×2.
  - Unit 3: bucket ×2, kilograms ×2, which unit ×2.
  - Unit 4: equal groups ×2, share ×2, take away ×2.
  - Unit 5: bar ×2, draw ×2.
  - Unit 6: measure ×2, count ×2.
  In Unit 4, 2.35% of sittings have the same numbers and answer twice (for example "3 bags of 4 kg" and "3 jugs of 4 L").
- **Evidence:** test files; script "sameNumbersSameAnswer": Unit 4 2.35%, Module 1.8%.
- **Fix:** give each pair different ranges (slot A: groups of 2/5/10, slot B: groups of 3/4; end time A: jumps 15–35, B: 40–55). Make Unit 2 slot 10 the longer end time its comment promises (`crossPair(40, 55)`).

### Unit 3 · Measuring and Estimating Liquid Volume and Mass

**C1-08 · Major · Layers 2/3 (the plan's trap is never checked)**
- **What:** The plan's misconception for this unit is mixing up how heavy and how much it holds ("a liter of water" and "a kilogram of water"). The plan's Check item names both a mass and a volume for the same object and asks which is which. The build never does this.
  - In Which unit? Practice the question already says which kind of unit it wants: "How much water does a bathtub **hold**?" means liters, and "How **heavy** is a dog?" means grams or kilograms. No item weighs a container of liquid. The Test `unitQuestion` is the same.
  - Check Q4 asks "Which unit tells how much water a bucket holds?" Its picture is the paper clip.
  - The Watch has the right fact ("A big bottle of water is about 1 kilogram"), but nothing asks about it.
- **Who it hurts:** the procedure-follower, who learns "water means liters" and "heavy means kilograms", and fails a 4th-grade problem that asks for the mass of a water bottle.
- **Evidence:** `MeasuringVolumeAndMass.tsx:400-449` (`unitProblem`), `:219-254` (Check Q4); `MeasuringVolumeAndMassTest.tsx:45-58`; `diagrams/measureScenes.tsx:194-199`.
- **Fix:**
  - Check Q4: use the 1-liter bottle from the Watch. "This bottle holds 1 liter of water. We put it on a scale. What unit does the scale show?" → kilograms. Follow-up: "How many kilograms?" → 1.
  - In Which unit?, about a third of draws should weigh a liquid in a container: "How heavy is a full bucket of water?" → kilograms (dial picture). Ask "How much does it hold?" for a heavy object, such as a pool.
  - Put one of these in the Test's `unitQuestion` pool.

**C1-09 · Minor · Layer 7 (no answer before its step). Also covers Unit 5 and Unit 6.**
- **What:** In the words-first draws, the story prints the answer to step 1, or to steps 1 and 2:
  - Unit 3, Read the bucket: "The water is 3 small marks above the **8** label." Step 1 asks "What label do you stop at?" → 8. That is 29% of draws.
  - Unit 5, Read a picture graph: "each ⭐ stands for **5** votes". Step 1 asks "Each ⭐ stands for how many votes?" That is 30% of draws.
  - Unit 6, Measure: "It goes past **2** and ends **3** fourths after it". Steps 1 and 2 ask exactly those. Only writing 2 3/4 is left. That is 29% of draws.
- **Evidence:** `MeasuringVolumeAndMass.tsx:333-336`; `ScaledGraphs.tsx:357-361`; `LinePlotsWithFractionalData.tsx:298-301`; script leak rates 28.8% / 30.1% / 29.4%.
- **Fix:** in a words draw, drop the steps whose answers the words state. Go straight to the reading, the total or the length. That matches the Test's words questions, which are one step.

**C1-19 · Minor · Layer 5 (pictures and models), estimation**
- **What:** Which unit? draws any reading 110–490 g for light things and any kilogram reading for heavy things. The script found "A carrot: 450 grams", "A banana: 430 grams", "An egg: 260 grams", and apples up to 490 g. 3.MD.2 says "measure **and estimate**", and these numbers teach the wrong benchmarks. No step asks for an estimate (for example "About how heavy is an apple: 200 grams or 200 kilograms?").
- **Evidence:** `MeasuringVolumeAndMass.tsx:385-407`, `units/common.tsx:68-73`; script output.
- **Fix:** give each item a sensible range (egg 40–70 g on a 0–100 g dial, or drop the egg; apple 150–250; banana 100–200; carrot 50–150; dog, goat, pumpkin 5–45 kg). Optional: add a two-button "about 200 grams or about 200 kilograms?" step before the unit pick in a third of draws.

**C1-20 · Minor · Layer 8 (device)**
- **What:** The kilogram dial (0–50) and the gram dial (0–500) each put 50 small marks on a half circle about 220 px wide on an 820-px iPad screen. That is about 6 px between marks. In the build screenshot, the needle covers the "400" label. The Test asks the student to count these marks without the help dots.
- **Evidence:** `diagrams/measureScenes.tsx:72-136` (`DR = 108`); `screenshots/build/u3-820x1180-practice.png`.
- **Fix:** raise `DR` to about 150, or give the dial its own wider stage. Draw the needle under the labels (z-order) or shorten it to stop inside the label ring.

### Unit 4 · Word Problems with Mass and Volume

**C1-04 · Major · Layer 1 (standards), Layer 6 (misconceptions)**
- **What:**
  - The plan's first bucket is "combine, **or find a difference**". The build has no difference (compare) story anywhere ("The dog is 23 kg. The cat is 6 kg. How much heavier is the dog?").
  - Every story of a kind uses the same words. Put together always says "pours in / puts in … **more**". Take away always says "leak out / are taken out". Equal groups always says "Each bag is / Each jug holds".
  - So the "What kind of story is it?" step is decided by keywords. In single-type Practice its answer is the same every time (script: 100% per type).
  - No story uses "more" where you take away ("how many more liters does the big tank hold?"). That is the most common keyword trap at this grade.
- **Who it hurts:** the procedure-follower, who learns "more means add" and fails compare problems in later labs.
- **Evidence:** `WordProblemsWithMassAndVolume.tsx:278-282, 296-509`; `WordProblemsWithMassAndVolumeTest.tsx:61-70`.
- **Fix:**
  - Add a Compare bucket: "A has 45 kg. B has 18 kg. How much heavier is A?" Its kind is Take away (or a 4th kind, "Compare"). Show it on a two-bar picture: start at the smaller bar and jump up to the bigger one (start at the known number). Add a Watch tab and one Test slot (replace one of the two take-away slots).
  - Vary the verbs inside each kind ("Ben adds", "fills up with", "uses", "drinks", "spills").
  - Use the word "more" in half the compare stories.
  - **Needs the user's decision only if a 4th kind button is added** (option A: "Compare" as a 4th kind; option B: compare counts as Take away, as MG2 did). Recommend B (fewer buttons; the bar picture shows the take away).

**C1-05 · Major · Layer 4 (getting unstuck), Mr. Lee's skip-count rule**
- **What:** Share uses `groupFact()` the other way round. The number of jugs n (2–10) becomes the number you count by: "Pour 1 liter in each jug. Count by **7**s to **70**." In 33% of Share draws the student must count by 6s, 7s, 8s or 9s, up to 10 times. The Multiplication decision (6–9 only up to 3 groups) is meant to prevent this. Counting by 10s to 100 also appears. The hint and Show me assume a skip count students don't have, so the stuck student can only wait for Show me. Unit 4 Test slots 6 and 10 and Module Test slot 19 have the same problem.
- **Evidence:** `units/common.tsx:76-79`; `WordProblemsWithMassAndVolume.tsx:465-499`; `WordProblemsWithMassAndVolumeTest.tsx:52-55`; script: count by 6–9 in 33.4% of draws.
- **Fix:** for Share, draw the number of jugs from {2, 3, 4, 5, 10} and the amount in each from 2–10 (in other words, swap `groupFact`'s pair), with 6–9 jugs only when each is 2 or 3. Re-check the answer spread after the change.

**C1-17 · Minor · Layer 3 (Key Idea)**
- **What:** The Key Idea says "Or is each one the same? Then … count by the amount in each." In a Share story you don't know the amount in each. You count by the number of jugs. So the Key Idea is false for one of the five buckets.
- **Evidence:** `WordProblemsWithMassAndVolume.tsx:631-636`.
- **Fix:** add "Sharing: count by the number of jugs until you get the total."

**C1-18 · Minor · Layer 7 (answers spread out)**
- **What:** Same units? Practice (No side): "Which one tells how heavy?" always has the right answer on the **first** button (`pictureChoice` keeps order), and it is always the grams item. Check Q4 is the same (flour first).
- **Evidence:** `WordProblemsWithMassAndVolume.tsx:584-588`; `shared/engine/types.ts:618-628` ("Options keep the given order").
- **Fix:** shuffle the two buttons. Half the time ask "Which one tells how much it holds?" (answer: the liters item).

**C1-16 · Minor · Layer 3 (Watch shows both outcomes). Also covers Units 1 and 6.**
- **What:** Some two-outcome decisions show only one outcome in the Watch:
  - Unit 4 "Same units?" shows only "cannot add". It never shows grams + grams added.
  - Unit 1 shows "near the hour, not yet" (2:58), never "just past the hour". That is the Yes side of Near the hour, half its draws and one Test slot.
  - Unit 6 "the middle mark" shows only the Yes case. It never shows that 1 fourth or 3 fourths is not the half mark.
- **Evidence:** `WordProblemsWithMassAndVolume.tsx:36`; `TellingTimeToTheMinute.tsx:32`; `LinePlotsWithFractionalData.tsx:36`.
- **Fix:**
  - Unit 4: add one frame to `unitsTrapFrames`' Watch, "300 grams of flour and 200 grams of rice: the same unit, add: 500 grams", or a second Watch row.
  - Unit 1: end the 2:58 example with its sweep to 3:02: "Now the minute hand is past the 12. It is 3:02."
  - Unit 6: in `measureFrames(…, { half: true })`, ring the 1-fourth and 3-fourths marks once: "1 fourth and 3 fourths are not the middle."

### Unit 5 · Scaled Picture Graphs and Bar Graphs

**C1-03 · Major · Layer 1 (standards)**
- **What:** 3.MD.3 says "Solve **one- and two-step** 'how many more' and '**how many less**' problems." The lab asks only one-step "How many more?" in the Watch, Check, Practice and Tests. No two-step problem appears anywhere (the plan bucket "combine two categories first, then compare the total to a third" was dropped; the look's mockup Check Q4 had one). No "how many fewer/less" question appears either (grep: 0 hits).
- **Evidence:** `ScaledGraphs.tsx:467-543` (compare), `:270-312` (Check Q4); `ScaledGraphsTest.tsx:41-50`.
- **Fix:**
  - In the How many more? bucket, half the draws ask "How many **fewer** votes for B than A?" (same steps).
  - A third of draws are two-step: "How many more votes for Dogs and Cats together than for Fish?" Steps: Dogs + Cats → Fish → difference.
  - Restore the mockup's Check Q4 ("Dogs 15 + Cats 25 = 40 → Fish 35: how many more?") and add a Watch tab "Two steps".
  - Make one Test slot two-step and one "fewer" (replace the second bar-reading slot).

**C1-02 (Unit 5 part) · Major · Layer 7**
- **What:** Read a bar graph: "Lena says N votes. Is Lena right?". On a Yes draw the follow-up "How many votes for X?" is N, printed in the story (script: 50.4% of draws). Also, **every bar that ends halfway is a Yes** (script: 1,762 of 1,762), because No draws always use a whole bar. The Unit 5 Test `lenaQuestion` and Module slot 25 have the Yes copy.
- **Evidence:** `ScaledGraphs.tsx:409-464`; `ScaledGraphsTest.tsx:78-92`.
- **Fix:** follow-up "How many squares long is the bar?" (Yes or No, it is a different number from Lena's claim), or "How many more to the next number?". Let No draws use halfway bars too (Lena says the squares count, for example 3½ → "3").

**C1-15 · Minor · Layer 3 (nothing tested that wasn't shown)**
- **What:** Check Q4 ("The Fish bar stops halfway between two numbers", 45), Practice and the Tests ask for bars that end halfway. No Watch bar ends halfway (Watch bars: 10, 15, 25 by 5s; 10, 20, 30 by 10s). The Look here goes to the picture-graph half soccer ball instead.
- **Evidence:** `ScaledGraphs.tsx:37-46, 289`.
- **Fix:** make one Watch bar end halfway (Pet votes: Fish 35 on the by-10s graph), and point Check Q4's Look here at it (new `LOOK.halfBar`).

**C1-21 · Minor · Layer 4/5 (draw: help through the picture). Includes open item 1.**
- **What:**
  - In Draw the graph, the picture is only the data table plus the tap board. On a wrong Check the hint picture does not change. On Show me (the step is drawn as done) the tap board disappears and no finished graph is shown, so Show me is text only ("Grapes: 30 is 6 squares").
  - Half pictures are read but never drawn (plan bucket; the shared tap board has no half tap).
- **Evidence:** `ScaledGraphs.tsx:563-612`; round-0-build open item 1.
- **Fix:**
  - Give `drawProblem` a picture: the finished graph from `barGraphFrames` / `pictureGraphFrames` for the Show me and after the step. On a miss, ring the first wrong row.
  - Half pictures: **Needs the user's decision** (lead). Option A: add a half tap to the shared tap board (`TapBoardSpec.half`). That is a shared KCheck change; check MG5's boards after. Option B: keep drawing to whole pictures and say so in the plan (reading halves still covers the idea). Recommend B for this round, with A logged in VISUAL_COMPONENT_TODO.

### Unit 6 · Line Plots with Fourths of an Inch

**C1-07 · Major · Layer 7 (answers spread out)**
- **What:** More and in all Practice draws 8–11 crayons over 9 marks, so most lengths have 1 or 2 X's:
  - The answers are **2, 1, 1** in 60% of draws.
  - Step 2's answer is **1** in 87% of draws.
  - Step 3 ("how many more") is **1** in 70% of draws.
  - The Test's count and more slots answer **1** in 55–71% of sittings (Unit 6 slots 2, 6, 10; Module slots 28, 29).
  - Make a line plot step 2 is 1 or 2 in 80% of draws.
  A guesser who types 1 passes most of these steps.
- **Evidence:** `LinePlotsWithFractionalData.tsx:439-455`; `diagrams/rulerScenes.tsx:186-194` (`plotData`); `LinePlotsWithFractionalDataTest.tsx:61-85`; script counts above.
- **Fix:** build the data from chosen counts. Pick the asked length's count from 2–5 and the compared length's from 1–(count − 1), so the difference is 1–4, spread. Fill the other marks with 0–2 X's. Keep every answer under 40%, and re-check after the fix.

**C1-06 · Major · Layer 3 (Test kind never practiced)**
- **What:** The Unit 6 Test's count, more and all questions (4 of 10 slots, and 3 Module slots) show line plots with **whole numbers only** (decision 10). The student must find 2 3/4 by counting fourth marks after the 2. Every Practice line plot (Make a line plot, More and in all) and every Check plot labels **every** fourth mark with its stacked fraction. So the Test asks a reading skill that Practice never asks. The Test's make-a-plot question still has all the labels (open item 2), so the Test is not even consistent with itself.
- **Who it hurts:** the student with a gap in fractions, who reads the label in Practice and cannot place 2 3/4 on an unlabeled mark in the Test.
- **Evidence:** `LinePlotsWithFractionalDataTest.tsx:72, 81, 88` (`wholeOnly: true`), `:39` (`plotSpec` without `wholeOnly`); `LinePlotsWithFractionalData.tsx:375, 457`.
- **Fix:** in Practice, show whole-number labels only in about half of More and in all draws and Make a line plot draws (Look here and Show me still light the stacked label). Count the fourths from the whole number in the hint: "Start at 2. Count the marks: 1, 2, 3 fourths." Then pass `wholeOnly = true` to the Test's `plotSpec` (open item 2).

**C1-02 (Unit 6 part) · Major · Layer 7**
- **What:** The same mark? puts the length in the story ("A crayon is 2 3/4 inches long"). The follow-up "How many fourths past 2 does the crayon end?" is the numerator of that printed fraction, so it is a copy in 100% of draws. The Test `halfQuestion` and Module slot 30 are the same ("How many fourths past 2 is 2 3/4?").
- **Evidence:** `LinePlotsWithFractionalData.tsx:499-541`; `LinePlotsWithFractionalDataTest.tsx:93-105`.
- **Fix:** ask a follow-up the student must work out. "How many more fourths to the middle mark?" (Yes → 0; No → 1) works, or "Which fourths mark is the same as 1 half?" (typed 2/4 with the stacked box). Or put the crayon on the ruler with no length printed and ask the length first.

**C1-14 · Minor · Layer 3 (Look here shows the Check's answer). Also covers Unit 1.**
- **What:** Some Check questions use the same numbers as the Watch example their Look here opens:
  - Unit 6 Check Q2 follow-up "How many crayons are 2 3/4 inches long?" → 3. Its Look here (`LOOK.more`) opens the Watch example whose frame says "3 crayons are 2 3/4 inches long."
  - Unit 6 Check Q3 "Is 2 2/4 the same mark as 2 and 1/2?" → Look here (`LOOK.half`) opens the frame "2 2/4 is the same mark as 2 and 1 half".
  - Unit 1 Check Q2 is 9:23. Its Look-here example is 4:23, so the frames say "Count by 5s: 5, 10, 15, 20" and "21, 22, 23", the answers to both of its typed steps (20, 23).
- **Evidence:** `LinePlotsWithFractionalData.tsx:31, 63, 152-169, 175-189`; `TellingTimeToTheMinute.tsx:32, 55, 102-140`.
- **Fix:** change the Check numbers, not the Watch. Unit 6 Q2: ask about 3 (3 X's at 2 3/4 in the Watch; ask about the length with 2). Unit 6 Q3: use 3 2/4 vs 3 1/2 (w = 3). Unit 1 Q2: use 9:37 (stop at 35, then 36, 37).

## 5. Persona walkthrough highlights

1. **The procedure-follower, Unit 4 (Mixed).** Learns "pours in … more means Put together" and "each means Equal groups" from fixed wording. Gets every kind step right without picturing the story. In Share with 7 jugs and 70 liters, the hint says "Count by 7s to 70". He can't, presses Check with 10 guessed from "70", and is right by luck. Nothing teaches him a story where "more" means take away (C1-04, C1-05).
2. **The guesser, Unit 6 More and in all.** Types 2, 1, 1 without looking, and is right on all three in 60% of draws. For "in all" he gets a hint, counts the X's, and finishes with only one wrong try. In The same mark? he taps Yes and copies the top number from the story (C1-07, C1-02).
3. **The student with a gap (fractions), Unit 6 Test.** Practice always showed "2 3/4" printed under the mark, so he matched labels. In the Test the marks under 2 have no labels. He counts the long marks instead and puts 2 3/4 at 2 1/2 (C1-06).
4. **The first-timer, Unit 1 Set the hands (11:04).** Sets the clock right, types "12" for "just past which number?" and gets "Not yet" twice. Show me says ". 0 is the 0." He types 0 and learns that a clock has a 0 (C1-01).

## 6. What's working well (keep)

- The **time line** (Unit 2): start at the known time, jump to the hour, jump the rest, small clocks at the ends. Every Practice step is one jump, and "an hour is 60, not 100" is named exactly when the trap answer is typed (`asNumbers` diagnose).
- **Count by 5s to the last number passed, then on by 1s** in Units 1 and 3, the same move on the clock, the bucket and the dial. "The 6 is 30" shortcut for late times. No "multiply by 5".
- **Red slash take away** with jumps from the known number (Unit 4). Share as "n × ☐ = total", with no ÷ before the Division lab.
- **Scaled bar graphs** with value labels and the "Lena counted squares" trap. Students draw the graphs and the line plots on the tap board.
- The **fourths ruler**: line up with 0, past which inch, count the fourths, "2 fourths, the same as 1 half"; stacked fractions typed top first.
- Shell: Watch first per student, Check stays open, Try one like it with `makeUnlike` and the per-unit retry debt, honest stars through `recordSolve`, Key Idea hidden on Tests, Yes/No balanced per sitting, no exact Test repeats (0.000% in 20,000 sittings for every Test).
- Every Check is ≥ 55% typed answers, one question at a time, with a follow-up after every Yes/No.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`; don't edit, the lead decides)

1. **Copyable Yes/No follow-ups** (source: MG7 Time, Measurement & Data, Units 2/5/6; scope: MG6 and up, where Yes/No follow-ups apply). Add after "Every Yes/No has a follow-up":
   > "When the Yes/No question states a claim with a number ('Ben says 75 minutes'), the follow-up asks for a different number (a jump, the squares, the fourths still to go), never the claimed number, and the wrong claims are not all on one side of a size (all 100 or more) or one picture kind (all whole bars)."
2. **Words-first draws** (source: MG7 TMD Units 3/5/6; scope: all grades with words-first draws).
   > "In a words-first draw, drop every step whose answer the words already state; the Test's words question is the model."
3. **Sharing as a missing factor** (source: MG7 TMD Unit 4; scope: grades 2–3, before the Division lab).
   > "When sharing is taught by pouring 1 in each group and skip counting, the number of groups is one students skip count fluently (2, 3, 4, 5, 10); swap the fact's pair rather than reuse an equal-groups draw."
4. **Test-only picture conventions** (source: MG7 TMD Unit 6; scope: all grades). Extends "no-picture Test kinds need no-picture Practice draws":
   > "Any way a Test picture is plainer than Practice (no labels on fourth marks, no colors, no key ring) also appears in about half of that Practice group's draws."
5. **Clock words** (source: MG7 TMD Unit 1; scope: K–3 clock units).
   > "A 'which number is the hand at / past' answer uses 12 for the top of the clock, never 0; generators that floor minutes by 5 keep minutes ≥ 5 or map 0 to 12."
6. **Line-plot data** (source: MG7 TMD Unit 6; scope: grades 2–5 line plots).
   > "Line-plot data are built from chosen counts (asked count 2–5, compare count smaller by 1–4), not drawn at random, so no count or difference is above 40% of draws."

## 8. What I could not check

- **The lab in a browser this round.** I did not walk wrong → wrong → Show me → Try one like it with sound on, so the spoken lines and pacing are unverified. Two things in particular are untested: the set-the-hands Show me inside the picture box (the engine draws Show me as "step done", which removes the tool slot), and the make-a-plot Show me.
- **Real iPad speech and touch:** whether the ±1 / ±5 clock buttons feel right, and whether the floating Read-to-me bar covers the step prompt at some scroll positions. In `u2-820x1180-practice.png` it sits over the end of the step 1 prompt. This is the shared toolbar; I report it as unverified.
- **Real students.**
- The English checker owns the wording. Wording points above are given only as part of a learning fix.
- Round-0 open item 5 (re-shoot Unit 6 compare): not re-shot; my Unit 6 findings come from the code and the script.

---

**Counts:** Blocker 1 · Major 7 (C1-02, -03, -04, -05, -06, -07, -08) · Minor 14 (C1-09 to C1-22) · Polish 2 (below)

### Polish
**C1-23 · Polish · Layer 2.** The plan asks for "an actual draggable analog clock" for hands-on play. The Explore is Watch-only, and the set-the-hands buttons appear only in the Check and Practice. Option: add a "Try it" row under the Set the hands Watch tab with `SetClock` and a live digital readout. Keep the buttons (open item 3); dragging the hands is not needed.

**C1-24 · Polish · Layer 8.** `ElapsedTimeAndIntervalsTest.tsx` header says "a longer end time in words", but slot 10 is the same generator as slot 4 (fold into the C1-13 fix).
