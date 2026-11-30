# MG2 Addition and Subtraction Within 20, Unit 7 "Adding Ones to a Number": curriculum review, round 1

- **Lab:** MG2 `AdditionAndSubtractionWithin20Lab`, **Unit 7 only** (`units/AddingTwoDigitOneDigit.tsx`, `units/AddingTwoDigitOneDigitTest.tsx`, its 5 Module Test items, `diagrams/BaseTenBlocks.tsx`, `diagrams/blockTiming.ts`, `units/placeValueWords.ts`). Units 1–6 and MG1 Place Value to 120 were read as context.
- **Round:** 1 (fresh review). **Date:** 2026-11-29.
- **Grade band assessed:** K–1 (Kindergarten/1st graders seeing it for the first time, plus 2nd graders who are behind; alone on an iPad; mostly non-readers; audio-first).
- **Standard:** 1.NBT.4. The reference file condenses it. I used the official CA CCSS wording (from memory): "Add within 100, including adding a two-digit number and a one-digit number, and adding a two-digit number and a multiple of 10, using concrete models or drawings and strategies based on place value, properties of operations, and/or the relationship between addition and subtraction; relate the strategy to a written method and explain the reasoning used. Understand that in adding two-digit numbers, one adds tens and tens, ones and ones; and sometimes it is necessary to compose a ten."
- **Assumed:** The unit's code is the same as when it moved from Place Value to 120 on 2026-11-28 (the plan and the code comments both say so). Evidence comes from the code and a 100,000-trial scratch script. I took **no browser screenshots** this round (see section 8).

---

## 1. Verdict

**Ready after fixes, with one design decision first.** The unit works and is safe: no dead ends, honest stars, typed steps everywhere. But it teaches 38 + 5 as if Units 1–6 had not happened. It counts the added cubes one at a time and then makes a new ten as a separate step. It never uses the lab's own make-ten strategy ("Keep the bigger number whole. Fill the ten first. Then add the rest."), the ten-frame picture, the role colors or the "smaller number written first" idea. The biggest gain would be one moving picture where the ones sit in a ten-frame next to the sticks. Filling that frame (38 + 2 = 40) would *be* making the new ten.

## 2. Top 5 changes

1. **C1-01 / C1-02:** Teach 38 + 5 with Unit 2's strategy on Unit 2's picture: the 8 ones in a ten-frame beside 3 sticks, 2 of the 5 hop into the empty boxes, the full frame becomes a new stick (40), and the rest (3) go in a new frame (43). *Needs the user's decision* on which strategy leads (section 9).
2. **C1-03:** Stop the Practice title from telling the answer to "is there a new ten?" ("Make a new ten" vs "Add ones", read aloud before step 1).
3. **C1-04:** Add "smaller number written first" (5 + 38) to Explore, CFU, Practice and Test. *Needs the user's decision* (adds a bucket).
4. **C1-06:** Bring Explore up to the lab's model rules: autoplay Play/Stop carousel, an equation with a "?" above the picture, and 🔒 Keep / ✂️ Break apart tags.
5. **C1-05:** Use the lab's role colors and keep them through the whole animation (the added cubes are violet, then turn orange).

## 3. Scorecard

| Unit | 1 Standards & sequence | 2 Audience | 3 Learning arc | 4 Getting unstuck | 5 Pictures & models | 6 Math accuracy | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 7 Adding Ones to a Number | **Weak**: ignores Units 1, 2 and 5 strategies; no smaller-first case | OK | **Weak**: the Practice title answers the new-ten question; "land on a ten" is only on the Test | OK: every step has a hint, a picture change and Show me | **Weak**: counts cubes one at a time, no ten-frame, colors change, no autoplay or "?" | Strong | OK: 3.7% repeated Test items | Not checked in a browser |

## 4. All findings (Unit 7)

### C1-01 · Major · Layers 1, 5: The unit adds the ones by counting cubes one at a time, not with the lab's make-ten strategy
- **Who it hurts:** The behind 2nd grader, who already counts on and needs to move past it. It also hurts everyone who just finished Unit 2 and Unit 5 and is now shown a slower way.
- **Evidence:**
  - Practice ones step: Show me says "Count the cubes: 8. Then 9, 10, 11, 12, 13." (`AddingTwoDigitOneDigit.tsx:351–355`). The picture counts each added cube with `countAlong countFrom` (`:319`).
  - CFU Q2 show-it: "8. Then 9, 10, 11, 12, 13 ones." (`:115`).
  - Explore counts every added cube, one per second (`:209–223`).
  - Hints say "Count all the cubes." (`:113`, `:348`).
  - The script found that 66.5% of Practice new-ten problems add 6–9, so the student counts 6–9 cubes one at a time.
  - Meanwhile, Unit 2's Key Idea is "Keep the bigger number whole. Break apart the smaller number. Fill the ten first. Then add the rest." (`MakingTenAndDecomposing.tsx:695`). Unit 5's CFU solves facts past 10 with "Make 10 first" (`FluencyFactsWithin20.tsx` CFU Q5).
  - Builder rule 5: "Model and emphasize the efficient strategy … never re-count from 1 … make a ten."
  - The ones step "8 ones and 5 ones. How many ones?" *is* the Unit 5 fact 8 + 5. The unit relies on that fact, but its help teaches the fact the slow way.
- **Fix:** Replace the count-on help with the make-ten move (see section 9 for the full proposal). Hint: "38 needs 2 more to make 40. Count the empty boxes." Show me plays 2 hopping in, "40!", then 3 more, "43". The ones fact, if kept, gets Unit 5's help: "8 needs 2 more to make 10. 3 more is 13." **Needs the user's decision:** which strategy leads (section 9, options A/B/C).

### C1-02 · Major · Layers 1, 5: The ones are a loose row, not a ten-frame, so "how many more to fill the ten" can't be seen
- **Who it hurts:** The first-timer who can't read. In Unit 2 they learned to look at the empty boxes. Here there are no empty boxes to look at.
- **Evidence:**
  - `BaseTenBlocks` draws the cubes as a row of 10 with no frame and no gap after 5 (`BaseTenBlocks.tsx:15`, `:229`).
  - "10 cubes make a new ten!" only appears after the cubes spill past 9 (`flagOverflow`, `:296–300`). It is a separate "bundle" step, not the result of filling.
  - Builder: "Ten-frame … Empty boxes stay visible (they show how many more make ten)". Also: "a + b past 10 on ten-frames: the bigger number fills the first frame … This holds in every unit."
  - MG1 kept sticks for tens. That is right for tens, but the ones never got a frame.
- **Fix:** Add an optional `onesFrame` mode to this lab's copy of `BaseTenBlocks`:
  - The starting ones sit in one ten-frame, with the top row filled first, to the right of the sticks.
  - Added cubes hop into the empty boxes first.
  - When the frame is full, it shows "10!", and the full frame slides over and becomes a stick at the end of the sticks row.
  - Leftover cubes start a new frame.
  - Reuse `KeepBreakFrames`' hop timing (~1 s per counter) and its small "Break apart" frame for the 1-digit number.

### C1-03 · Major · Layers 3, 7: The Practice title tells the student whether a new ten forms; the Test does not
- **Who it hurts:** The guesser. They hear "Make a new ten" read aloud before step 1. They never have to decide whether the ones pass 9, which is the "sometimes it is necessary to compose a ten" part of 1.NBT.4.
- **Evidence:**
  - Titles are "Make a new ten" (`:381`) vs "Add ones" (`:405`). `StepProblem` shows and reads `problem.title` above the story (`shared/engine/StepProblem.tsx:557`).
  - The new-ten problem also has a step that says "10 of the ones make a new ten. How many tens now?" (`:388`).
  - The Test gives no such cue: `noRegroup*` and `regroup*` all ask "What is n + a?" (`AddingTwoDigitOneDigitTest.tsx`).
  - Rule broken: "The Test never helps; Practice helps only when asked."
- **Fix:** Give one title to both buckets ("Add ones"). Make step 1 the same in every bucket and have it do the deciding. Proposal: "38 + 5. How many more does 38 need to make 40?" (typed) with the ones frame. For 34 + 5 the same question has the answer 6, and the next step shows that 5 doesn't fill it. Or ask "Will there be a new ten?" as a two-button pick that teaches on a miss (the picture fills the frame). Move "No new ten this time" / "10 ones made a new ten" to the wrap-up only (it already is at `:399`, `:409`).

### C1-04 · Major · Layers 1, 3: "Smaller number written first" (5 + 38) never appears
- **Who it hurts:** The procedure-follower who starts with the first number. Every earlier unit trapped this: Unit 1 has the `countOnSmallFirst` bucket and the "🔄 Swap" button, Unit 2 Practice writes the smaller number first half the time (`MakingTenAndDecomposing.tsx:455`), and Unit 5 has "Turn it around". In Unit 7 the 2-digit number is always first, so the student never has to choose.
- **Evidence:** Every generator writes `${n} + ${add}` (`AddingTwoDigitOneDigit.tsx:382`, `:406`; all 10 Test generators). 1.NBT.4 names "properties of operations".
- **Fix:** Add a Practice bucket `smallFirst` (e.g. "6 + 47 = ?"). Step 1: "Which number do you keep whole?" (typed 47, same as Unit 2's step 1). The picture swaps the boxes like Unit 1's "🔄 Swap" ("Start with the bigger number: 47"). Add one CFU item, one unit Test item (typed) and one Module Test item. **Needs the user's decision** (adds a bucket).

### C1-05 · Major · Layer 5: Colors conflict with Units 1–6 and change during the animation
- **Who it hurts:** The first-timer, who reads color before words.
- **Evidence:**
  - The starting number's cubes are orange (`oneTone="b"`) and the added cubes are violet (`palette.c`) (`BaseTenBlocks.tsx:330`).
  - In Unit 2, orange is the number you break apart, violet is "the rest" and green is the number you keep (`MakingTenAndDecomposing.tsx:63–66`, `:94–95`).
  - After the bundle, `isExtra` turns false (`:150`), so the leftover violet cubes become orange. Explore's "done" picture redraws everything in the place colors (`AddingTwoDigitOneDigit.tsx:240`).
  - Rule 2: "Colors belong to quantities and stay with them … Never recolor."
- **Fix:** Use Unit 2's roles. The kept number (38, its sticks and its 8 ones) is green. The added number is orange for the part that fills the ten and violet for the rest. Leftover cubes keep their color in the result. The new stick is the one thing allowed to change, because it *becomes* a ten: draw it green with an orange band, or give it a "new ten" tag, so the student sees where it came from. **Needs the user's decision** only if the user prefers MG1's place colors (all tens green, all ones orange). In that case, keep the added cubes one color through the end.

### C1-06 · Major · Layer 5: Explore doesn't follow the lab's model rules (no autoplay, no "?" equation, no role tags)
- **Who it hurts:** The non-reader who doesn't tap "Add 5 cubes". Nothing moves until they tap, and the screen has no equation that tells them what is unknown.
- **Evidence:**
  - Explore only moves on taps ("Add N cubes" → "Make a new ten" → "Start again", `:243–269`).
  - The equation appears only at the end, as plain text "27 + 5 = 32" (`:276–279`). There is no "?" box and no colored equation above the picture.
  - There are no 🔒 Keep / ✂️ Break apart / Start / + Add tags.
  - The rules require these, and Units 1–3 already have them (`CountOnBackPlayer`, `KeepBreakFrames`, `MissingPartPlayer`): rule 1 (role tags, Minor alone), rule 7 (equation in part colors with the same dashed "?", Major), rule 9 (K–5 loops on its own; several cases in a ▶️ Play / ⏹️ Stop carousel).
- **Fix:** Build a `FillTheTenPlayer` (sketch in section 9). It loops with no tap. A carousel has the tabs 34 + 5 · 36 + 4 · 38 + 5 · 5 + 38. "38 + 5 = ?" sits above the picture with 38 green, 5 orange and "?" dashed, and "43" pops in when the picture finds it. Two step strips "38 + 2 = 40" and "40 + 3 = 43" appear in turn, as in Unit 2's `MakeTenPlay`. Keep the steppers ("Start with", "Add") for the student's own numbers.

### C1-07 · Minor · Layers 4, 5: The total step re-counts the sticks from 10 instead of using tens and ones
- **Evidence:**
  - Show me says "Count by tens: 10, 20, 30, 40. Then count on 3." (`:364`). CFU Q4 says "10, 20, 30, 40. Then 41, 42, 43." (`:144`). The no-new-ten hint says "Count on the cubes." (`:363`).
  - MG1 Unit 2 taught "4 tens and 3 ones is 43" ("Build the number", `TensAndOnes.tsx`). Counting from 10 again is the re-count the model rules warn against.
- **Fix:** Show me: "4 tens is 40. 40 and 3 is 43." The picture blinks the sticks group ("40") and then the 3 cubes. Keep counting by tens only as the 1st-miss hint for a student who doesn't know 4 tens = 40.

### C1-08 · Minor · Layer 2: "Make 10" and "make a new ten" sound alike but mean two different actions
- **Evidence:**
  - Units 2 and 5 say "make 10" / "Make 10 first" for *reaching* ten by adding.
  - Unit 7 says "Make a new ten" (button `:250`, step `:388`) for *bundling* ten cubes into a stick.
  - The lab's avoid list bans "make a ten" ("One phrase per idea", `vocabulary.md`, all6 E1-01).
  - A K–1 ear hears one phrase for two actions.
- **Fix:** With the ones frame (C1-02) the two become one action: "Fill the ten. 38 + 2 = 40. The full ten is a new ten." Keep "new ten" for the stick. Wording goes to the English checker.

### C1-09 · Minor · Layer 3: "Landing exactly on a ten" (36 + 4 = 40) is tested but never required in Practice or the CFU
- **Evidence:**
  - `regroupRoundTenQuestion` (Test `:102–115`) always asks it.
  - In Practice it comes up only by chance: 20.0% of new-ten problems (script). The CFU never asks it.
  - "0 ones left over" is a known doubt point for 1st graders.
- **Fix:** Add a `landOnTen` bucket, with the answer shown as "4 tens, 0 ones" and the emptied frame drawn dashed with a big "0" (that 0-ones help already exists, `BaseTenBlocks.tsx:201–203`). Add it to the CFU too. **Needs the user's decision** (adds a bucket). It could also be a required hard case inside the new-ten bucket.

### C1-10 · Minor · Layer 7: The same question can appear twice in one Test
- **Evidence:** The script (100,000 sittings) found that 3.66% of Unit Test sittings show the same "What is n + a?" twice. Eight of the ten generators draw from two shared pools (`noRegroupPair`, `regroupPair`). For Unit 7's part of the Module Test the figure is 0.80%. The builder's target is 0 ("draw them from separate number pools").
- **Fix:** Give each same-skill generator its own pool, e.g. split by tens (1–4 vs 5–8) or by the number added (2–5 vs 6–9), or re-draw within one sitting.

### C1-11 · Minor · Layer 2: "Why do you make a new ten?" is a reading question with three sentence choices
- **Evidence:** `regroupWhyQuestion` (Test `:157–183`): "There are 13 ones" / "There are 5 ones" / "There are 3 ones". K–1 rule: no paragraphs to read and no vocabulary or why questions in text. The voice reads it, but a non-reader has to hold three sentences in mind.
- **Fix:** Replace it with a typed item that asks for the same reason through the picture: "38 + 5. How many more does 38 need to make 40?" (answer 2), or "8 ones and 5 ones. How many ones?" (answer 13) with the sticks-and-frame picture.

### C1-12 · Minor · Layer 5: The cubes aren't grouped in 5s
- **Evidence:** One row of 10 with no gap after 5 (`PER_ROW_ONES = 10`, `cubePos`, `BaseTenBlocks.tsx:229`). Builder: "Counters grouped in 5s and 10s."
- **Fix:** This goes away with the ones frame (C1-02). If the row stays, add a gap after the 5th cube.

### C1-13 · Polish · Layer 5: Explore's last picture is still while CFU Q4's show-it counts along
- **Evidence:** In Explore's "done" stage, labels appear all at once (`:240`). CFU Q4 plays `countAlong` (`:82`). Rule 11: Explore moves the same way as the CFU's show-it.
- **Fix:** Covered by C1-06. Otherwise, play `countAlong` once at "done".

### C1-14 · Minor · Layer 1: Adding two 2-digit numbers within 100 isn't taught anywhere in K–1, and later labs assume it
- **Evidence:**
  - 1.NBT.4 says "Add within 100, including …" and "in adding two-digit numbers, one adds tens and tens, ones and ones".
  - MG1 Unit 4 covers 2-digit + multiple of 10 (`TenMoreTenLess.tsx:292–305`). Unit 7 covers 2-digit + 1-digit.
  - Nothing joins them (34 + 25 = 34 + 20 + 5).
  - MG5 Extending's units say "just like with two-digit numbers" (`AddSubtractWithin1000.tsx:499`). The only 2-digit + 2-digit practice is MG6's older `TwoDigitVisualAddition` / `VerticalAddition` pages, which come after MG5 (section 11).
- **Fix:** **Needs the user's decision.** Option 1: an optional Challenge type in Unit 7, "Add tens, then add ones" (34 + 25 → 54 → 59), using the sticks and the frame. It stays out of stars and the Test, like MG2 Unit 4's challenge. Option 2: leave 2-digit + 2-digit to a 2nd-grade lab and build a 2.NBT.5 unit (section 11).

**Counts:** Blocker 0 · Major 6 · Minor 7 · Polish 1.

### Layer 1 table: standard part → unit → bucket → Test

| 1.NBT.4 part | Where | Practice bucket | Test |
|---|---|---|---|
| 2-digit + 1-digit, no new ten | Unit 7 | `noRegroup` | Q1, Q2, Q9 |
| 2-digit + 1-digit, compose a ten | Unit 7 | `regroup` | Q3, Q5, Q6, Q7, Q8, Q10 |
| Land exactly on a ten | Unit 7 (by chance) | **none** (C1-09) | Q4 |
| Properties of operations (smaller number first) | **none** | **none** (C1-04) | **none** |
| 2-digit + multiple of 10 | MG1 Unit 4 | `addMultipleOfTen` | MG1 Test |
| Adding two 2-digit numbers (tens with tens, ones with ones) | **none** | **none** (C1-14) | **none** |
| Strategies based on place value / properties; concrete model | Unit 7 uses sticks and cubes, but counting on (C1-01) | n/a | n/a |

### Layer 3 table: concept → Explore → CFU → Look here → bucket → Test

| Concept | Explore | CFU | Look here | Bucket | Test |
|---|---|---|---|---|---|
| Add ones to the ones (34 + 5) | Add cubes | Q1 (typed 39) | u7-newten | noRegroup | Q1, Q2, Q9 |
| How many ones (13) | count-on animation | Q2 (typed 13) | u7-newten | regroup step 1 | Q8 |
| 10 ones → a new ten (4 tens) | Make a new ten | Q3 (typed 4) | u7-newten | regroup step 2 | Q5, Q7 |
| Don't forget the new ten (33) | – | Q4 (typed 43, `why` 33) | u7-newten | regroup step 3 diagnose | Q5 distractor |
| Exactly 10 ones | possible (27 + 3) | – | – | – (C1-09) | Q4 |
| Smaller first | – | – | – | – (C1-04) | – |

The CFU is 4 of 4 typed (100%), one at a time, and all items have `look` pointers. Explore's default 27 + 5 (12 ones, 3 tens, 32) doesn't equal any CFU answer.

## 5. Persona walkthrough highlights

- **The guesser, Practice:** The voice reads "Make a new ten. What is 47 + 6?". Step 2 then says "10 of the ones make a new ten." The guesser never decides whether a new ten forms. They type 13, then 5, then 53 and earn a clean solve. On the Test, 47 + 6 comes with no title, and they type 43 (forgot the new ten). C1-03.
- **The behind 2nd grader, Show me on 46 + 9:** They hear "Count the cubes: 6. Then 7, 8, 9, 10, 11, 12, 13, 14, 15." That is 9 seconds of counting, which reinforces the count-on habit Unit 2 was built to replace. Unit 2 would have said "6 needs 4 more. 4 from the 9 fill the ten. 5 more." C1-01.
- **The first-timer, Explore:** Opens the tab and sees 2 sticks and 7 orange cubes, with nothing moving. A big button says "Add 5 cubes". If they tap it, cubes appear and are counted, then "Make a new ten" slides 10 into a stick. The cubes they just added turn from violet to orange. Every Unit 1–3 Explore played on its own and kept its colors. C1-05, C1-06.

## 6. What's working well

- The help ladder is complete on every step. The hint changes the picture (ring on the cubes or the sticks), Show me plays this step's own demo (`addVisual` branches on `help.showMe && help.step === i`), the hold times are sized to the demo, and 0 ones gets a dashed spot with "0".
- The `diagnose` lines name the three classic mistakes: 33 (forgot the new ten), 313 (wrote 13 ones as digits) and 83 (added to the tens).
- Test distractors are real misconceptions, and the script found no collisions. Test pictures show only the starting blocks.
- The make-a-new-ten slide animation is good and should be kept: the 10 cubes physically become a stick. The proposal below reuses it, but makes it come from a full ten-frame.
- One shared `regroupBreakdown` drives both the picture and the grading.

---

## 9. Main question: should Unit 7 use the strategies from Units 1–6 and MG1? (strategy analysis and proposal)

### The two ways, on the same numbers

| | "Add the ones first, then make a new ten" (today) | "Fill the next ten" (Unit 2's make-ten, one ten higher) |
|---|---|---|
| 38 + 5 | 8 + 5 = 13 ones → 13 ones = 1 ten 3 ones → 3 + 1 = 4 tens → 43 | Keep 38 whole. 38 needs 2 to make 40. Break 5 into 2 and 3. 38 + 2 = 40, 40 + 3 = 43 |
| What it reuses | Unit 5 fact 8 + 5. MG1 "10 ones make 1 ten". | Unit 2's exact moves: keep the bigger number, count the empty boxes, break apart, fill the ten, add the rest. MG1: 40 + 3 = 43. |
| Steps a K–1 child holds | 4 (fact, regroup, add a ten, recombine) | 3 (gap, rest, total), the same 3 as Unit 2 Practice |
| Picture | Cubes spill past 9, then a separate bundle | The ones-frame's empty boxes fill; a full frame *is* the new ten |
| Later grades | Leads into the column method and "carry" (MG5 Extending, MG6) | Leads into mental math, the open number line, and make-a-ten with tens (2.NBT.5, 2.NBT.9) |

**What 1.NBT.4 asks for:** "strategies based on place value, properties of operations" plus "sometimes it is necessary to compose a ten". Both ways compose a ten, and both are standard-aligned. The CCSS NBT progression shows both for Grade 1: adding ones to ones, and making a ten such as 46 + 8 → 46 + 4 + 4. The standard doesn't pick one.

**Which is efficient at this level, for this lab:** "Fill the next ten." It is literally Unit 2's Key Idea, with Unit 2's three steps and picture. It avoids the hardest K–1 moment in the current unit: holding "13 ones" and turning it into "1 more ten". In the frame picture the two ways are the same event: filling the ones-frame (38 + 2 = 40) is making the new ten. So the student sees one picture, and the "new ten" words from MG1 are kept.

**How it connects to Unit 5:** 8 + 5 = 13 and 38 + 5 = 43 are the same make-ten (8 + 2 + 3). The wrap-up can say so once ("8 + 5 = 13. 38 + 5 = 43. The ones work the same."). That is the "relate the strategy" part of the standard, shown as a line and not as a second method.

### The user's point: 5 + 9 can be done as 5 + 5 + 4 or as 9 + 1 + 4

In 2-digit + 1-digit the same two choices appear, at the level of the ones:
- **45 + 9, "fill 45's ten":** 45 + 5 = 50, 50 + 4 = 54. This is the 5 + 5 + 4 way. Here it is the clear one, because the two-digit number is always the bigger number. Unit 2's rule ("keep the bigger number whole, break apart the smaller") gives this answer with no exceptions: keep 45, break apart 9.
- **45 + 9, "make the 9 a ten":** take 1 from 45: 44 + 10 = 54. Or add 10, take 1 back. This is the 9 + 1 + 4 way. It is a real strategy, but it needs "10 more" (MG1 Unit 4) plus taking one back, which is 2nd-grade compensation (2.NBT.5 / 2.NBT.9).
- **The trap:** a K–1 child may apply Unit 2's rule to the ones ("9 is closer to 10, keep 9 whole"). Unit 7 should state the rule at the number level: "Keep the big number whole. Fill its ten." The CFU and the bucket should include a case where the added number has more ones than the 2-digit number (45 + 9, 34 + 8), to check that the rule holds there.

**Where "switch the order" belongs:** only when the 1-digit number is written first (5 + 38, 9 + 45). 1.NBT.4 allows this through "properties of operations". It is Unit 1's `countOnSmallFirst` and Unit 2's smaller-first trap, one level up. Unit 1's "🔄 Swap" picture already teaches it. Its home is the `smallFirst` bucket (C1-04).

### One way or both?

The builder's model rules ("one concept, the efficient procedure; one equation, one picture, one unknown") and the K–1 band point to **one modeled way: "fill the next ten"**. Don't add a second method tab for K–1. The help ladder carries the link:
- **1st miss:** hint "38 needs 2 more to make 40. Count the empty boxes." The empty boxes get the "Look here" ring.
- **2nd miss:** Show me plays the fill: 2 hop in, "40!", the frame becomes a stick, then 3 more, "43".
- Any right typed answer counts, whatever way the child used. The unit grades answers, not methods.
- Optional *Challenge* type, out of Mixed and stars: "Adding 9? Add 10. Take 1 back." For students who are ready.

**Needs the user's decision:**
- **A (recommended):** "Fill the next ten" leads, on the frame picture. "Add the ones first" is dropped from the Key Idea. The 8 + 5 = 13 link appears in the wrap-up only.
- **B:** Keep "add the ones first, then make a new ten" as the lead, but solve the ones fact the Unit 2 way (8 needs 2, then 3 more = 13) on a ones-frame, and keep the bundle. Smaller change; still four steps.
- **C:** Show both as two Explore tabs and let the student choose. Not recommended for K–1, because it breaks "one concept, one picture" and gives non-readers two scripts to tell apart.

### Concrete proposal (option A)

**Key Idea:** "Keep the big number whole. Fill its ten first. Then add the rest." / "A full ten is a new ten."

**Explore (`FillTheTenPlayer`, autoplay loop plus a ▶️ Play / ⏹️ Stop carousel):**
- Top: "38 + 5 = ?" with 38 green, 5 orange and a dashed "?" that pops to 43 at the end.
- **Before:** a 🔒 Keep box (solid, big) holds 3 green sticks and a green ten-frame with 8, with 2 dashed empty boxes. A ✂️ Break apart box (dashed, small) holds a small frame with 5 orange, and a cut line after 2.
- **Action:** 2 orange counters hop into the empty boxes, about 1 s each. "40!" pops, and the strip "38 + 2 = 40" appears. The full frame slides over and becomes the 4th stick (this reuses the bundle slide). The 3 violet "rest" counters hop into a new frame, and "40 + 3 = 43" appears.
- **After:** 4 sticks and 3 violet cubes in a frame, still in their colors. The Keep tag changes to End.
- **Carousel tabs:**
  - 34 + 5: the frame doesn't fill, so there is no new ten.
  - 36 + 4: lands on 40, 0 left.
  - 38 + 5: new ten.
  - 5 + 38: 🔄 the boxes swap first, and a line says "Start with the bigger number: 38".
- **Steppers:** "Start with" (10–89) and "Add" (1–9), limited so the total stays at or below 99.

**CFU (one at a time; 5 items, 5 typed = 100%):**
1. "34 + 5 = ?" → 39. Picture: 3 sticks plus a frame with 4. On a miss, the frame lights 5 more spots. `why`: 84 "Add the ones, not the tens."
2. "38 + 5. How many more does 38 need to make 40?" → 2. On a miss: "Count the empty boxes."
3. "So 38 + 5 = ?" → 43. `why`: 33 "Don't forget the new ten." 45 "You added all 5 after 40. Add just the rest." 40 "That is the ten. Add the rest too."
4. "36 + 4 = ?" → 40. The show-it ends with an empty frame and a big "0".
5. "6 + 47 = ?" → 53. On a miss: "Keep the bigger number whole." The show-it plays the swap, then the fill.

Each item has a `look` pointing at the carousel tab that teaches it (switched with `useLookHereRequest`). None of the defaults equals these answers: Explore opens on 27 + 5, which is fine.

**Practice buckets (all required, all with the same neutral title "Add ones"):**
- `noNewTen` (34 + 5)
- `landOnTen` (36 + 4)
- `newTen` (38 + 5; make sure added-ones-bigger cases like 45 + 9 can come up)
- `smallFirst` (6 + 47)

Steps for `newTen` / `landOnTen` / `smallFirst`:
1. *(smallFirst only)* "Which number do you keep whole?" typed.
2. "How many more does 38 need to make 40?" typed.
3. "5 is 2 and how many more?" typed. For landOnTen the answer is 0, drawn as a dashed spot.
4. "So 38 + 5 = ?" typed.

Steps for `noNewTen`: "How many more does 34 need to make 40?" (6), then "So 34 + 5 = ?". The first step is the same as in the new-ten buckets, so the student decides for themselves whether 5 fills the ten.

Show me lines follow Unit 2: "38 fills 8 boxes. 2 are empty. 2 from the 5 fill them. 40! 3 more is 43."

**Unit Test (10):** keep Q1, Q3, Q4, Q5, Q9. Swap Q7 (the "why" choice) for "How many more does 47 need to make 50?" (typed). Swap Q2 or Q10 for a typed smaller-first item ("7 + 46 = ?"). Add a distractor "total + gap" (45 for 38 + 5, from adding the whole 5 after the ten) to Q5. Draw same-skill items from separate pools (C1-10). Module Test: noNewTen, newTen, landOnTen, smallFirst typed, forgot-the-new-ten choice.

---

## 10. Lab name (recommendation only; change the displayed `label` in `utils/levelSubsections.ts` and the glossary text, not the `AdditionAndSubtractionWithin20Lab` id or folder)

"Within 20" stops being true at Unit 7 (answers up to 98), and *within* isn't a K–1 word. The label is read aloud, so short everyday words work best, next to "Place Value to 120":

1. **"Add and Take Away"**. Uses the lab's own words (*take away* from MK2). Short and true for all 7 units. My first pick.
2. **"Adding and Taking Away"**. The same, matching the "-ing" titles of the units.
3. **"Add, Take Away, and Make 10"**. Names the lab's big idea. Fits even better if Unit 7 becomes "fill the ten".
4. **"Number Facts and Stories"**. Describes the unit mix, but loses "add" for a non-reader.

Keep the `skillId` (`additionSubtractionWithin20`), `componentFile` and `componentExport`, since those drive saved progress (see `utils/labRenames.ts`). Update `admin-glossary/glossaryData.ts` lines 48 and 60 with the new name.

## 11. How Unit 7 leads into later labs

`LAB_NEEDS`: MG5 Place Value to 1000 needs MG1 and MG2. MG5 Extending needs MG5 Place Value to 1000 and MG2. MG6 Place Value & Fluency needs both MG5 labs. No lab in between teaches 2.NBT.5 (add/subtract within 100), and the older MG6 `TwoDigitVisualAddition` / `VerticalAdditionSubtraction` pages have no `LAB_NEEDS` entry.

| Later lab / unit | What it needs from Unit 7 | Fits / gap | Suggestion |
|---|---|---|---|
| MG5 Extending U1 Within-20 Fluency (2.OA.2) | The make-ten strategy for facts | **Gap: the strategy conflicts.** `makeTen11to20Problem` fills the ten of the *first* number, whatever its size (`WithinTwentyFluency.tsx:313–327`; 3 + 9 asks "3 needs how many more to make 10?"). MG2 Unit 2 says keep the bigger number. It says "make a ten" (MG2 avoids that phrase) and "rod". | Make the first-number choice use the bigger number, matching MG2 Unit 2. If Unit 7 adopts "fill the next ten", add one bucket for 2-digit + 1-digit here as the 2nd-grade refresher. |
| MG5 Extending U2 Adding Four 2-Digit Numbers (2.NBT.6) | Composing a ten, and adding tens with tens and ones with ones | **Gap.** It jumps to the column method with "write the digit, carry" (`AddingFourTwoDigitNumbers.tsx:272–289`). Plain 2-digit + 2-digit (2.NBT.5) was never taught in an engine lab, and "carry", "column" and "digit" are new words. Unit 7 says "make a new ten". | Add the bridge line "Carry the 1 means: 10 ones made a new ten. Put it with the tens." with the sticks picture. Build a 2.NBT.5 unit (2-digit ± 2-digit within 100) before it, either in MG5 Extending or as a new lab (Needs the user's decision). |
| MG5 Extending U3 Add/Subtract Within 1000 (2.NBT.7) | Composing (and decomposing) a ten | **Gap.** "just like with two-digit numbers" (`:499`). Subtracting with a ten broken into ones (2-digit) is taught nowhere before. MG2 Unit 2's "get to 10 first" is the only decomposing so far. | Same 2.NBT.5 unit, plus a "break a stick into 10 cubes" animation (the reverse of Unit 7's slide). |
| MG5 Extending U4 Mental ±10/±100 (2.NBT.8) | MG1's 10 more/less; "10 ones make a new ten" → "10 tens make a new hundred" | **Fits** the idea and the word ("ten tens make a new hundred", `MentalMathTenHundred.tsx:310`). Mostly dropdown text questions. | Keep "new hundred". A one-line link: "Like 10 ones make a new ten." |
| MG5 Extending U5 Explaining Strategies (2.NBT.9) | Why making a ten works; the strategies from Unit 7 | **Partial.** Three words for one idea: "trade 10 ones for 1 ten", "regroup", "carry" (`ExplainingStrategies.tsx:23–24`, `:250`). It explains only the column method, not make-a-ten / fill-the-next-ten. | Introduce "regroup" as "making a new ten (regrouping)". Add "38 + 5 = 38 + 2 + 3" as a strategy to explain. |
| MG5 Place Value to 1000 U1 Hundreds, Tens, Ones (2.NBT.1) | The sticks-and-cubes picture; "10 make a new one of the next place" | **Word mismatch.** It uses rod (14×), flat, bundle (10×), regroup (11×) and "tens-sticks" (`HundredsTensOnes.tsx`), while MG1/MG2 use only *stick*, *cube* and *new ten*. The idea fits ("10 tens bundle into 1 hundred"). | Use "stick" (or say "a stick, also called a rod" once). Phrase it as "10 tens make a new hundred", the same shape as Unit 7. |
| MG6 Place Value & Fluency U Adding and Subtracting Within 1000 (3.NBT.2) | Column regrouping, built on 2nd grade | Fits 3rd grade. It uses regroup, carry, trade and bundle (`AddingAndSubtractingWithin1000.tsx:536–540`). Relies on the MG5 chain above. | No change needed if MG5 bridges "new ten → regroup/carry". |
| 1.NBT.4 part: 2-digit + multiple of 10 | – | Taught in MG1 Unit 4 ("Add tens", hundred chart + sticks), before Unit 7. **Fits.** | None. Unit 7's Challenge could combine it (34 + 25) (C1-14). |
| 1.NBT.4 part: adding two 2-digit numbers | – | **Gap**: nowhere in K–1 or 2nd-grade engine labs (C1-14). | The Unit 7 Challenge type, or the 2.NBT.5 unit above. |
| 1.NBT.6: subtract multiples of 10 | – | Taught in MG1 Unit 4 ("Take away tens"). **Fits.** | None. |
| 2.NBT.5 / 2.OA.1 within 100 | Everything in Unit 7 | **Gap**: only the older MG6 pages (above MG5, outside the engine, no help ladder). The MG5 Extending plan assumes MG6 covers them. | Plan a 2nd-grade "Add and Take Away to 100" lab or unit (Needs the user's decision). |

---

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`; not edited)

1. **A unit carried into a lab uses that lab's strategies (source: MG2 Unit 7, moved in from Place Value; scope: all grades).** "When a unit moves into a lab, or a unit uses facts an earlier unit in the lab taught, its help, Show me and Explore use that lab's strategy for those facts (MG2: make ten, keep the bigger number), not a slower one (counting cubes one at a time). Re-check its pictures against the lab's models and role colors." *Is this grade-specific? I'd say all grades.*
2. **The title doesn't decide a step (source: MG2 Unit 7; scope: all grades).** "A problem's title and the presence of a step must not answer a question the Test asks without them. If buckets differ by whether something happens (a new ten, a borrow, a remainder), give them one title and the same first step, and let the student decide." This extends the existing "a finished step's prompt …" rule.
3. **Place-value pictures past 10 keep the ten-frame (source: MG2 Unit 7; scope: K–2).** "When ones are added to sticks, draw the ones in a ten-frame beside the sticks. A full frame becomes the new stick. Never a loose row of more than 9 cubes."

## 8. What I could not check

- No browser run this round: no iPad screenshots of Unit 7 at 5 sizes, no number pad placement check, no spoken-audio log, and no check of the Explore and bundle animations at reduced motion. My judgments about pictures come from reading the code.
- Real students: whether K–1 children prefer "fill the next ten" over "add the ones" is a teaching judgment from the progressions and the lab's own Unit 2, not tested with this audience.
- I quoted the official 1.NBT.4 wording from memory (the reference file condenses it).
- Scratch script: `u7sim.cjs` in the session scratchpad. It checked 100,000 trials of every Unit 7 generator: totals 11–98, no distractor collisions, 3.66% Unit Test repeats, 20% exactly-ten among new-ten problems, and 66.5% of new-ten problems add 6–9.
