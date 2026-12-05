# MG6 Fractions Foundations: round 1, curriculum and design review (2026-12-05)

- **Lab:** MG6 Fractions Foundations (`MG6/MG6_FractionsFoundationsLab.tsx`, `MG6/FractionsFoundationsLab/`)
- **Round:** 1 (full review)
- **Grade band I checked against:** 2nd–3rd (grade 3, 3.NF.1–3). Students are at 3rd-grade level, any age, seeing fractions as numbers for the first time, on an iPad, with read-aloud.
- **What I took as approved:** `look-2026-12-05.md`, `decisions-2026-12-05.md` (the 14 calls) and `mockup/index.html`. Decision 1 (read-aloud on, no number pad) overrides the builder file's "no read-aloud for MG6+". I don't flag the decisions themselves. I do flag places where the build doesn't follow them.
- **Standards text:** I used the official CA CCSS wording for 3.NF.2a/b, 3.NF.3b, 3.NF.3c ("3 = 3/1; 6/1 = 6; locate 4/4 and 1 at the same point") and 3.NF.3d.
- **Evidence:** code (file:line), a 100,000-sitting simulation of the Test generators (scratch script, now deleted), and headless Edge screenshots at 820×1180 saved as `screenshots/r1c-*.png`. I also used the builder's `b0-*` screenshots where they showed what I needed.

## 1. Verdict

**Ready after fixes.** The lab's bones are strong: moving Watch pictures, Checks one question at a time, honest stars and "Try one like it". The biggest problem is that several kinds of questions can be passed without the idea:

- the "Same point?" picture prints the number it asks for
- "Same bottom number" only asks for numbers already printed on screen
- in "Sam says…", the answer is always the opposite of what the picture looks like
- the Unit 4 and Unit 5 Tests repeat a question in 40–66% of sittings

Also, no step in the lab ever asks the student to *place* a fraction on a number line.

## 2. Top 5 changes

1. **C1-01:** Hide the bottom point's fraction label while a step asks how many hops lead to it (Unit 4 Practice, Check Q3, Test Q7).
2. **C1-05 + C1-06:** Make Unit 5 need the idea:
   - In "Sam says…", add draws with same-size wholes and pictures that don't always mislead.
   - In "Same bottom number", replace the copy steps with a real typed step.
3. **C1-03:** Add a "place the fraction" step in Unit 2, after the student makes the marks.
4. **C1-07:** Draw repeated Test questions from separate number pools (Unit 4 repeats in 66% of sittings, Unit 5 "same top number" in 40%).
5. **C1-04:** On a wrong Yes/No tap in Practice, play that step's show-it, as the Check already does. This affects all 5 units.

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 What a Fraction Is | Strong | Strong | OK | Weak: a wrong Yes/No tap shows nothing new | OK | Strong | OK | OK |
| 2 Number Line | Weak: students never place a fraction | Strong | OK | OK | Strong | Strong | Weak: a Test question repeats in 12% of sittings | OK |
| 3 Whole Numbers | OK: the number-line idea is never practiced | Strong | Weak: a no-picture Test kind is not practiced | OK | OK | Strong | Weak: some steps only copy numbers; Test repeats | OK |
| 4 Equivalent | OK | Strong | OK | OK | Weak: a label prints the answer | Weak: Now you try uses twelfths and sixteenths and crashes | Weak: Test repeats in 66% of sittings | Weak: Now you try is broken |
| 5 Comparing | OK | Strong | OK | OK | Weak: "Sam" picture cue is always wrong | Strong | Weak: copy steps, a guessable cue, Test repeats | OK |

## 4. All findings

### Unit 4 · Equivalent Fractions

**C1-01 · Major · The "Same point?" picture prints the answer it asks for** (Layers 5 and 7)
- **Who it hurts:** the procedure-follower, in Practice "Same point?", Check Q3 and Unit Test Q7.
- **Evidence:**
  - `diagrams/scenes4.tsx:117-118`: with `dots: true`, the labels `Fa` and `Fb` are drawn at the start (`hide: !o.dots`). So the bottom point carries its stacked fraction m over D.
  - The step then asks "How many eighths from 0 to the bottom point?" (`EquivalentFractions.tsx:427`), and the answer is m.
  - Screenshot `screenshots/b0-u4-practice-point.png`: the label 3 over 8 sits under the dot, and the question asks for 3.
  - The same picture is used in Check Q3 (`EquivalentFractions.tsx:59`, `:145`, answer 3; the label shows 3 over 6) and in the Test (`EquivalentFractionsTest.tsx:73-74`, `hopsToPointQuestion`).
- **Result:** copying the label gives a clean typed step. The other step is a Yes/No, so the whole "Same point?" kind can be passed with no work.
- **Fix:** add an option to `twoLinesFrames` that keeps `Fb` hidden until the "hopsB" frame. Use it in `explainProblem`, Check Q3 and `hopsToPointQuestion`. Keep `Fa` (the given fraction).

**C1-02 · Major · "Now you try" makes twelfths and sixteenths, and a right answer throws an error** (Layers 1, 6 and 8)
- **Who it hurts:** every student who taps "Cut each part in 3" or "Cut each part in 4".
- **Evidence:**
  - `diagrams/tools.tsx:148`: the buttons cut 3 fourths in 2, 3 or 4, which makes 12 and 16 parts. Both are outside the 3.NF set (2, 3, 4, 6, 8).
  - `tools.tsx:136`: `many(parts)` reads `NAME[12]`, which doesn't exist (`ff.tsx:43-55`), so a right answer throws.
  - I typed 9 for 3 fourths = ☐ over 12 and pressed Check. The page error was "Cannot read properties of undefined (reading '1')", and no feedback appeared (`screenshots/r1c-u4-nowtry-cut3-right.png`, `r1c-u4-nowtry-cut4.png`).
  - Only "Cut each part in 2" works.
- **Fix:** keep the result inside 2–8:
  - Use the CUT_PAIRS idea: for 3 fourths offer only "in 2" (eighths).
  - Or make Now you try a starting fraction with more than one legal cut: 1 half → fourths, sixths or eighths (buttons in 2, 3 and 4).
  - Also guard `many()` against bottom numbers that have no name.

**C1-12 · Minor · Check Q1's follow-up repeats step 1** (Layer 7)
- **Evidence:** `EquivalentFractions.tsx:70-98`. Step 1 asks "How many eighths are blue?" (4). Step 2 asks 1 half = ☐ over 8 (4 again). It asks the same thing twice.
- **Fix:** make step 2 the meaning check: "Is 1 half the same amount as 4 eighths?" Or ask for a different cut: "Cut each half into 3. 1 half = ☐ over 6."

**C1-13 · Minor · Near-miss pairs only differ by 1 top number on the same cut** (Layer 6)
- **Evidence:** `otherTop`, `EquivalentFractions.tsx:273-277`, and the copy in `EquivalentFractionsTest.tsx:22-25`.
  - The "not equivalent" pairs are always (n·k ± 1) over D.
  - The plan's near-miss "1 third vs 2 fourths" (shown in the Watch "Not the same" tab) never appears in Practice or the Test.
  - The most common error at this grade, "add 1 to the top and the bottom" (1 half = 2 thirds), is never drawn.
- **Fix:** in about a third of the "not" draws, pick from a short list of cross pairs drawn on two bars: 1/3–2/4, 2/3–3/4, 1/2–2/3, 3/4–5/6. Keep the typed step and use a "lay the ends" picture.

### Unit 5 · Comparing Fractions

**C1-05 · Major · In "Sam says…" the answer is always the opposite of what the picture shows, and the wholes are never the same size** (Layers 3, 6 and 7)
- **Who it hurts:** the procedure-follower and the guesser, in Practice "Sam says…" and Unit Test Q8–Q9.
- **Evidence:**
  - `ComparingFractions.tsx:476-492` and `ComparingFractionsTest.tsx:80-87`: the small bar is always drawn so that the smaller fraction looks bigger.
  - Sam's claim agrees with the picture exactly when he is wrong. My simulation found that the rule "answer the opposite of what the picture shows" is right in **100%** of draws.
  - The approved look said "Sam right about half the time (**same-size wholes too**)". The build never draws same-size wholes, so a student never sees the case where the picture can be trusted.
  - Step 1's typed answer ("how many b-ths cover 1 a-th") is **2 in 75%** of draws (pairs 2/4, 3/6, 4/8 → 2; 2/6 → 3).
- **Why it matters:** 3.NF.3d's "valid only for the same whole" is exactly what this kind should check.
- **Fix:**
  - Draw same-size wholes in about 40% of Sam problems, where the picture is honest and Sam reads it right or wrong.
  - In the different-size draws, sometimes make the bigger fraction also look bigger. Then the picture cue is right in 40–60% of draws.
  - Add pairs whose cover count is 3 or 4 (2/8 → 4, 2/6 → 3), so no answer is above 40%.
  - Mirror all of this in `samQuestion`.

**C1-06 · Major · "Same bottom number" asks only for numbers already printed** (Layer 7)
- **Who it hurts:** the guesser, in Practice and in Check Q1.
- **Evidence:**
  - `ComparingFractions.tsx:353` prints "Compare a over d and b over d" in the story.
  - `scenes5.tsx:39-41` prints both fractions next to the bars and again in the "a/d ? b/d" line.
  - Steps 1–2 ask "How many d-ths are blue on top / on the bottom?", which are just those printed top numbers.
  - The only real work is the 3-way sign pick, so a clean solve can be guessed about 1 time in 3.
  - Check Q1 is the same (`ComparingFractions.tsx:60-117`; the labels show 4 over 6 and 2 over 6). In practice, Unit 5's Check has only 2 real typed answers out of 9 (22%), not the 40% the rule asks for.
- **Fix:**
  - Hide the bar labels and the story fractions until the student has counted. Use "Compare the two blue amounts" and show the fractions in the sign step.
  - Or replace step 2 with "How many more d-ths does the bigger one have?" (|a − b|, with "=" draws giving 0).
  - In the Check, hide the labels on Q1's picture until step 3.

**C1-14 · Minor · Same-top-number comparisons with a top number above 1 are never shown before they are asked** (Layer 3)
- **Evidence:**
  - `sameNumProblem` (`ComparingFractions.tsx:419`) and `sameNumQuestion` (Test `:53`) draw top numbers up to 3 (for example 3 fourths vs 3 eighths).
  - The Watch "Same top number" and Now you try only compare unit fractions (1 third vs 1 sixth, `:30`, `:236-241`).
- **Fix:** add one Watch step or a 4th Now-you-try pair with 2 thirds vs 2 sixths: "Each third is bigger, so 2 thirds > 2 sixths."

**C1-15 · Minor · In flipped draws the picture shows the comparison in the other order from the question** (Layer 5)
- **Evidence:** `ComparingFractions.tsx:421-425` and `:493-496` flip the question's order. The picture's sign frame always shows the top bar first (`scenes5.tsx:93`, `:125`).
  - Example: the question is "1 sixth ? 1 third" (answer <), but Show me and the finished picture show "1 third > 1 sixth".
  - A student copying the sign from Show me picks the wrong one.
- **Fix:** pass the question's order into `sameTopFrames` / `sameWholeFrames`, or swap the bars when the order is flipped.

**C1-16 · Minor · The first Now-you-try pair is the Watch pair** (Layer 3)
- **Evidence:** `ComparingFractions.tsx:236-237`: the first pair is 1/3 vs 1/6, the same as the Watch right example (`:30`). See `screenshots/r1c-u5-check-q1-labels.png`.
- **Fix:** start at [2, 8] or [4, 8].

**C1-17 · Polish · Check Q4's show line doesn't match what it accepts** (Layer 6)
- **Evidence:** `ComparingFractions.tsx:216` accepts any top number from 4 to 99, but `:221` says "4, 5, 6, 7 or 8".
- **Fix:** accept only 4–8 (the bar has 8 parts).

### Unit 2 · Fractions on a Number Line

**C1-03 · Major · No step ever asks the student to place a given fraction on a line** (Layers 1 and 3)
- **Who it hurts:** every student. 3.NF.2a/b say *represent* 1/b and a/b on a number line by marking off lengths from 0.
- **Evidence:**
  - The plan's bucket is "partition … first, **then place** a given fraction". The goal says "find and **place**".
  - `partitionProblem` (`FractionsOnANumberLine.tsx:400-452`) makes the marks, then asks "How many marks are between 0 and 1?" It never places anything.
  - Every other Practice kind, Check question and Test question shows the point and asks for its name (`:322-397`, `:457-514`, `FractionsOnANumberLineTest.tsx`).
  - The builder rule "Standards' verbs are done" is not met for *place*.
- **Fix:** after `MakeMarks`, add "Put a point at n over d. Tap the mark." (a tap on the made line, checked; wrong taps say "Count the spaces from 0"). Make it the bucket's graded step. Mirror it in the Test (a "place" question in place of one of the two `namePointQuestion` slots) and in the Module Test.

**C1-18 · Minor · "Make sixths" needs a cut in 3, which the Watch never shows** (Layers 3 and 4)
- **Evidence:**
  - The "Make the marks" tab only halves to fourths (`FractionsOnANumberLine.tsx:37`, `:58`).
  - Now you try asks for sixths (`:250`). Cutting in half twice gives 4, and the feedback "Cut more. You need 6 equal spaces. You have 4." leads to a dead end: the only cut left gives 8 (`screenshots/r1c-u2-nowtry-fourths-for-sixths.png`).
  - Practice "Make the marks" also draws thirds and sixths.
- **Fix:**
  - Change the tab to sixths (half, then each half in 3), or add a second Make tab.
  - When the student has 2 or 4 spaces and needs 6, say "Start over. Cut in 3, then cut each in half."

**C1-19 · Minor · Check Q3's Look here plays the same problem** (Layer 3)
- **Evidence:** Q3 asks "Make fourths from 0 to 1. How many equal spaces?" (4). Its Look here (`LOOK.make`) plays the Watch "Make the marks", which is fourths and ends "4 equal spaces" (`:58`, `:167-175`). The question's own word "fourths" also gives the answer away.
- **Fix:** make Q3 use eighths (spaces 8; the middle mark is 4 eighths), or point the Look here to the "Count the spaces" example.

### Unit 3 · Fractions Equal to Whole Numbers

**C1-08 · Major · Test Q3 asks a no-picture kind that Practice never asks** (Layers 3 and 7)
- **Evidence:**
  - `FractionsEqualToWholeNumbersTest.tsx:28-32` asks a bare "12 over 3 = ?" with k up to 4.
  - Practice's no-picture draw (`FractionsEqualToWholeNumbers.tsx:398-404`) tells the student "k bars are cut into…, all blue", so the answer k is printed in the story. Practice also caps k at 3.
  - A student has never worked out how many wholes from the fraction alone. This breaks the "no-picture Test → no-picture Practice" rule.
- **Fix:** add a Practice draw "kd over d = ?" with no story and no picture (the picture comes in as help after a miss), with k from 1 to 4 and the hint "Count a whole at a time: d, 2d, …".

**C1-09 · Major · "8 fourths and 2 are the same point" is checked once, then dropped** (Layers 1 and 3)
- **Evidence:**
  - Check Q2's last step (`:169`) is 3.NF.3c's "locate 4/4 and 1 at the same point of a number line".
  - Practice shows the line in half of the "Count the wholes" pictures (`:396`), but no step asks about it, and no Test question does.
  - This breaks the "carry every CFU concept forward" rule.
- **Fix:** in "Count the wholes" draws that show the line, add a step "Hop kd d-ths. Which whole number do you land on?" (typed k), with the picture showing only the line. Add one number-line question to the Unit 3 Test, for example in place of the duplicate `equalsWholeQuestion` (C1-07).

**C1-11 · Major · "Write a whole number as a fraction" asks for numbers the story prints** (Layer 7)
- **Evidence:** `FractionsEqualToWholeNumbers.tsx:463-493`.
  - Every draw's story says "Here are w wholes", then step 1 asks "How many wholes?" (w).
  - In the "over 1" draws (34%), step 2 "w = ☐ over 1" is w again.
  - So about a third of the bucket's draws can be solved clean by copying one number twice.
- **Fix:**
  - Drop "Here are w wholes" from the story and let the picture give the count.
  - For "over 1" draws, use the reverse form 3.NF.3c also names ("6 over 1 = ?" with no picture, and "5 = ☐ over 1"). Or pair it with a cut step, so one typed answer needs work.

**C1-20 · Minor · The trap never draws a fraction just under 1** (Layer 6)
- **Evidence:** `trapProblem` (`:508-513`) and `wholeOrNotQuestion` always draw n = k·d + r with k ≥ 1, so a "not whole" fraction is always more than 1. The plan names 7 eighths ("is not 1").
- **Fix:** allow k = 0 (one bar, d − 1 or d − 2 parts blue) in about a third of the "not whole" draws.

**C1-21 · Minor · "How many d-ths make 2 wholes?" has no picture of 2 wholes** (Layers 4 and 5)
- **Evidence:** `selfEqualProblem` step 3 (`:340`, `:376`).
  - The plan is `{from: eq, to: eq}` on a 1-bar picture, so the help picture and Show me show 1 bar.
  - The hint says "Count on into a 2nd bar", but no 2nd bar exists.
- **Fix:** give step 3 its own `wholesFrames(d, 2, 2d)` frames (ask = first bar full, show = count on into bar 2).

### Unit 1 · What a Fraction Is

**C1-22 · Minor · One wrong shade shows the finished answer to copy** (Layer 5)
- **Evidence:** `WhatAFractionIs.tsx:504-505`. The step's hint frame is `f.at.ask`, which draws the bar already in d parts with n blue. See `screenshots/r1c-u1-build-after-1-wrong.png`: after one wrong Check, a bar of 8 parts with 4 blue appears above "Show 4 eighths."
- **Fix:** add a frame that shows only the d equal parts (no blue) and use it as the hint. Keep the blue for Show me.

**C1-23 · Minor · The "blue parts apart" idea is checked but never shown in the Watch** (Layer 3)
- **Evidence:**
  - Check Q4 asks "The blue parts are apart. Is it still 2 fourths?" (`:239`).
  - Practice draws apart parts 30% of the time, and the Test asks one.
  - The Watch only fills neighboring parts (`:36`).
- **Fix:** add one Watch step to "Count the fourths": move one blue part to the end ("Still 3 fourths").

**C1-24 · Minor · Check Q3's follow-up answer is in its own Look-here example** (Layer 3)
- **Evidence:** Q3's Look here plays the "Show 5 eighths" tab (`:30`, `:60`), which ends with 5 eighths blue and "The top number is 5". The follow-up "How many eighths are white?" (`:193-194`) is answered 5.
- **Fix:** make Q3 2 eighths blue (white = 6) or 1 eighth blue (white = 7).

**C1-10 · Minor · Test Q5's kind is not practiced** (Layer 3)
- **Evidence:** `WhatAFractionIsTest.tsx:62-66` asks "How many parts of size 1 over d make n over d?" with no picture. Practice only asks the other direction (`:405`, `:432-438`).
- **Fix:** in the no-picture "Parts of the same size" draws, sometimes ask the reverse: "Ana takes n over d of the bar. How many parts did she take?"

### Whole lab

**C1-04 · Major · A wrong Yes/No tap in Practice shows nothing new** (Layer 4)
- **Who it hurts:** the guesser, in all 5 units.
- **Evidence:**
  - Every Practice Yes/No step has no `hint` frame, so its picture after a wrong tap is the same as before:
    - `WhatAFractionIs.tsx:566`
    - `FractionsOnANumberLine.tsx:469`
    - `FractionsEqualToWholeNumbers.tsx:525-526`
    - `EquivalentFractions.tsx:299`, `:420`
    - `ComparingFractions.tsx:507`
  - Screenshot `screenshots/r1c-u1-trap-wrong-tap.png`: after tapping Yes, the bar is unchanged. The student sees "Not that one. Reread each choice and test it against the picture." and the hint "Lay one part on the next one." The picture can't be touched.
  - Only one button is left, so the student taps it and moves on without seeing the lay-on. The builder rule "A missed two-button question must teach" is not met. The Check does this right (shared KCheck plays the show-it).
- **Fix:** give each Yes/No step's plan a `hint` that plays the show-it. Simplest: in `geoSteps`, when `pointing(help, i)` and the step is a choice, render `GeoPlay(from, to)` once instead of the still frame. Or set `hint: plan.to` (the solved still) with a ring.

**C1-07 · Major · Tests repeat the same question within one sitting** (Layer 7)
- **Evidence:** a 100,000-sitting simulation of the Test generators found these repeats per sitting:

| Test | Questions that repeat | Sittings with a repeat |
|---|---|---|
| Unit 4 | Q2, Q3, Q4, Q10 (generate; the prompt is the same with or without a picture) | **66%** |
| Unit 5 | Q5–Q7 (same top number) | **40%** |
| Unit 5 | Q1, Q2, Q3, Q10 (same bottom number) | 14% |
| Unit 2 | Q3 = Q5 | 12% |
| Unit 3 | Q2 = Q10 | 11% |
| Unit 1 | Q2 = Q10 (n = 1 makes "apart" the same as Q2) | 3.6% |
| Module Test | generate pair, or same-bottom-number pair | 17% |

- **Rule:** the target is 0 ("No repeated questions"; "separate number pools"). The builder's brute force didn't count repeats.
- **Fix:**
  - Give each call a disjoint pool. For example, Unit 4: Q2 takes (2,2) or (2,4), Q3 takes (3,2), Q4 takes (2,3), Q10 takes (4,2).
  - Or pass a shared "used" set into the generators for one sitting, and redraw on a clash (an order swap counts as a clash).
  - Re-run a 100,000-sitting check for each Unit Test and the Module Test.

**C1-25 · Minor · About 17 Check follow-up steps have no Look here** (Layer 3, review checklist)
- **Where:**
  - U1 Q2 step 1, Q3 follow-up, Q4 step 3
  - U2 Q1 step 3, Q3 step 2, Q4 steps 2–3
  - U3 Q1 step 2, Q2 steps 2–3, Q3 step 2
  - U4 Q1 step 2, Q3 step 1, Q4 step 2
  - U5 Q1 steps 2, Q2 steps 1 and 3, Q3 step 2
- **Effect:** on a 2nd miss these show the answer, not the Explore spot that teaches it.
- **Fix:** add `look` with the nearest Watch spot. Most already exist (for example U2 Q1 step 3 → `LOOK.hops`, U4 Q3 step 1 → `LOOK.point`, U5 Q2 step 1 → `LOOK.top`).

**C1-26 · Minor · Key Ideas give away Check answers word for word** (Layer 3)
- **Evidence:**
  - Unit 1 Key Idea (`WhatAFractionIs.tsx:622`): "The bottom number tells how many equal parts make the whole." This is exactly Check Q3's right option (`:176`).
  - Unit 4 Key Idea (`EquivalentFractions.tsx:483`) states the answer to Check Q4 step 2, "the same point, the same size".
  - Unit 3 Key Idea (`:623`) prints "3 = 3 over 1", which answers the "3 = ☐ over 1" Practice draws.
  - The Key Idea stays on screen above the Check and Practice.
- **Fix:**
  - Unit 1: "The bottom number counts the equal parts in 1 whole. The top number counts the parts we take."
  - Unit 4: "Cut each part again. Lay the ends side by side."
  - Unit 3: "Each whole can be 1 part: put 1 on the bottom."

**C1-27 · Polish · Test pictures color the stacked fractions** (Layer 8)
- **Evidence:** Test pictures in Units 4–5 (`twoLinesFrames`, `sameBottomFrames`, `sameTopFrames`, `sameWholeFrames`) draw fractions with a blue top and an orange bottom. Tests should be plain.
- **Fix:** pass `plain` through to `frLabel` / `Cmp` from the Test generators.

**C1-28 · Polish · The coarser way of writing an equivalent is never asked** (Layer 1)
- **Evidence:** 3.NF.3b's own example is "4 sixths = 2 thirds" (join parts). Only the "cut again" direction is practiced.
- **Note:** fine for now. The plan defers this to MG9.

## 5. Persona walkthrough highlights

- **The procedure-follower in Unit 4 "Same point?"** reads the 3 over 8 label under the bottom dot, types 3, then taps "No" by looking at the two dots. It is a clean solve with no counting (C1-01). In the Test the same picture answers Q7.
- **The guesser in Unit 1 "Equal parts?"** types the part count, taps Yes, and gets "Not that one. Reread each choice…". The picture doesn't change. They tap No and get "Solved, with help" and "Try one like it". They never saw the lay-on that would have shown why (C1-04).
- **The first-timer in Unit 4 "Now you try"** taps "Cut each part in 3", counts 9 small blue parts, types 9 and presses Check. Nothing happens (a page error, C1-02). The bar is also in twelfths, a size this grade doesn't use.
- **The student with a gap (whole-number thinking) in Unit 5 "Sam says…"** learns quickly that Sam is wrong whenever he agrees with the picture. They pass every Sam question without the same-whole idea (C1-05).

## 6. What's working well

- **Shell.** It follows the rules: "Try one like it" with `makeUnlike`, the retry debt kept across units, honest stars through `recordSolve`, the CFU gate for everyone, the `cfuJustPassed` latch, Watch first per student, and `PlayShowOnRight` (decision 8).
- **Watch pictures.** They follow before → action → after. They use the efficient strategies at this grade: halve, then halve again; "count the spaces, not the marks"; cut each part again; lay one part on the other; stretch to the same whole. The colors keep one meaning (blue top, orange bottom and cuts, violet whole).
- **Checks.**
  - One question at a time, with follow-ups to the right.
  - Typed answers: U1 7 of 10, U2 9 of 10, U3 8 of 10, U4 5 of 8, U5 4 of 9.
  - Stacked fraction boxes, and named wrong answers ("You switched the numbers", "That counts the marks").
  - Yes/No answers are mixed within each unit.
- **Practice.** Every typed fraction is stacked. Yes/No answers are decided first (about half and half), and "=" is about 1 in 3. "Show the fraction" and "Make the marks" really make the student act (look-file fixes done). "3 = 3 over 1" (decision 6) and "n parts of size 1 over d" (3.NF.1) are both covered. Unit 3 avoids grade-4 words.

## 7. Rule gaps (proposed lines for `math-lab-builder.md`)

1. **Labels on asked points** (source: MG6 Fractions Foundations U4; grades 2–5, number lines and fraction models).
   > "A picture that labels a point or part with its fraction hides that label while any step asks for its top or bottom number (or the hops to it); show it only once that step is done."
2. **Practice two-button help** (source: MG6 FF all units; all grades).
   > "A Practice Yes/No (two-button) step's picture after a wrong tap plays that step's show-it (or shows its solved picture with a ring); a `geoSteps` plan for a choice step without a `hint` frame is a bug."

   This applies the existing MK2 rule, but `geoSteps` makes it easy to miss.
3. **Test repeats in the verification script** (source: MG6 FF; all grades).
   > "The brute force prints, for every Unit Test and the Module Test, the share of 100,000 sittings with a repeated prompt (an order swap counts); any value above 0 is a finding."

   The rule exists, but the builder's report didn't run it.
4. **Hands-on tools stay inside the standard's numbers** (source: MG6 FF U4 Now you try; all grades).
   > "Every button of a hands-on tool must produce a value inside the unit's number set (3.NF: bottom numbers 2, 3, 4, 6, 8); gray out any button that would leave it."
5. **Picture cues in "someone says" traps** (already in the review checklist, under "misleading cue right 40–60%"). Suggest adding this example to the builder file:
   > "In a 'Sam says' different-wholes trap, the picture cue must sometimes be honest (same-size wholes, or the bigger part also looks bigger)."

## 8. What I could not check

- Real iPad behavior:
  - iOS speech and the read-aloud voice for fractions ("3 fourths")
  - the iPad number keyboard covering the stacked fraction boxes (no number pad, by decision 1)
  - how touch feels on the `Shade` / `MakeMarks` tools
- **Unit 4 Check Q3 in the browser.** My script could not reach it, because the earlier show-its replay slowly. The finding stands on the code (`scenes4.tsx:117-118` + `EquivalentFractions.tsx:59`) and on the same picture in Practice (`b0-u4-practice-point.png`).
- **The builder's Unit 5 Check screenshot** (`b0-u5-check-q1.png`) is blank (only the nav bar), so the builder's claim that every screenshot was checked is not fully true.
- Real students.

**Housekeeping:** my temporary harness files (`harness-ffc.html`, `src/harness-ffc.tsx`) are deleted. My Vite server on 9954 is stopped. Playwright closed its own Edge. The other agents' harness files and ports were not touched. No lab or shared file was edited.
