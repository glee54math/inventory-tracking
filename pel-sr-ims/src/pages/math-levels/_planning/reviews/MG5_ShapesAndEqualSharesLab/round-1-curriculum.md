# MG5 Shapes & Equal Shares — round 1 curriculum review (2026-12-04)

- **Lab:** `MG5/MG5_ShapesAndEqualSharesLab.tsx` + `MG5/ShapesAndEqualSharesLab/` (3 units, 3 unit Tests, Module Test), shared `shared/anim/GeoNodes.tsx`, the new `"quick"` pace in `shared/anim/StepFramePlayer.tsx`.
- **Round:** 1 (full review). Reviewer: curriculum-design checker. Read-only on the lab.
- **Band assessed:** 2nd grade (first-timers plus older students who are behind; iPad; read-aloud). Grade-2 rules: short sentences plus pictures, taught words can be asked, ≥40% typed Check steps, one question at a time.
- **Standards:** 2.G.1 (Unit 1), 2.G.2 (Unit 2), 2.G.3 (Unit 3), checked against `CCSS_K8_STANDARDS_REFERENCE.md`.
- **Inputs used:** `round-0-build.md`, `decisions-2026-12-04.md`, `look-2026-12-04.md`, the MG5 Measurement `summary.md` rule proposals, and all lab code.
- **Evidence:**
  - A brute-force script, 10,000 draws per Practice bucket and 3,000 sittings per Test, plus checks of the shape, cut and dot-grid generators. Output: `scratchpad/sesc1/out.txt`.
  - Headless Edge at 1280 × 900 and 820 × 1180 with touch on, using a temporary harness at port 9880. The harness, the browser profile and the dev server were removed afterwards.
  - Screenshots: `C:\Users\GABRIE~1\AppData\Local\Temp\claude\9e6f54297e792395\675385a7-62b0-45a6-a6b3-93ac186f5331\scratchpad\sesc1\*.png`.
  - Spoken text was logged by wrapping `speechSynthesis.speak`.
- **Assumed:** a "guest" student, so progress lives in the localStorage cache only.

---

## 1. Verdict

**Ready after fixes.** The lab is sound:
- The models are good, the help ladder works, stars are honest, and all 10 of Mr. Lee's decisions are honored.
- The biggest problem is that **answers can be read off the screen**:
  - The Key Idea box above every tab, including the Test, lists "A cube has 6 faces", the angle-to-name table and "More shares make smaller shares".
  - In two Practice kinds, the story prints the typed answer.
  - In Unit 3, two pictures give the answer away by their shape. When the cut has triangles or a 2 × 2 grid, the answer is always "Yes".

## 2. Top 5 changes

1. **Take the answers out of the Key Idea** (SHC1-01). Units 1 and 3 print the Check and Test answers above every tab.
2. **Stop the story from printing the typed answer**:
   - "Two rules": "Find the shape with 3 angles…" comes before "How many angles does shape B have?" (SHC1-02).
   - "Same size?": "A rectangle is cut into 6 parts." comes before "How many squares in all?" (SHC1-03).
3. **Make "Same size, new shape" honest** (SHC1-04). Today the No squares are always two stripe cuts and the uneven square is always on the right. The Yes squares always have triangles or a grid. Mix the cut families in both answers.
4. **Make the dot grid reject shapes that touch themselves** (SHC1-07). Today a pinched "two triangles" figure is praised: "Yes! 5 sides and 5 angles. It is a pentagon."
5. **Stop Look here lines and wrong-pick reasons from saying the answer**:
   - Unit 3 Check Q4: "Look here. 3 thirds make the whole circle." (SHC1-05).
   - Unit 1 Check Q3: "Count the angles of shape A. It has 5." comes right before "How many angles does shape A have?" (SHC1-06).

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Name a Shape (2.G.1) | Strong | OK | Weak: Key Idea gives the Check and Test answers; dented-side count not practiced | Strong | OK | Weak: dot grid praises a non-pentagon | Weak: Two rules story = answer; cube answer is always 6 | OK: 36 px angle buttons |
| 2 Rows and Columns (2.G.2) | Strong | Strong | OK: count rows in a picture is not practiced | Strong | Strong | Strong | Weak: Same size? story = answer | Strong |
| 3 Equal Shares (2.G.3) | OK: "4 fourths make a whole" not shown in the Watch | OK | Weak: Key Idea gives the answers; Q4 Look here gives the answer | OK: twin Look here teaches the opposite case | Weak: cut type tells Yes/No | Strong | Weak: Yes/No by picture cue; "a half" wins 2 of 3 | Watch first ~68 s |

---

## 4. All findings

### Whole lab

**SHC1-01: Major. The Key Idea prints Check and Test answers above every tab, including the Test.**

*Who it hurts:* the guesser and the student with a gap, on the Check and the unit Test.

*Where:*
- Shell: `MG5_ShapesAndEqualSharesLab.tsx:280-282` renders `unit.keyIdea` above the tabs, so it is on screen in Explore, Practice and Test.
- Unit 1, `ClassifyingShapesByAttributes.tsx:766`: "3 angles: a triangle. 4: a quadrilateral. 5: a pentagon. 6: a hexagon. A cube has 6 faces."
- Unit 3, `EqualSharesOfCirclesAndRectangles.tsx:591`: "2 equal shares: halves. 3: thirds. 4: fourths. More shares make smaller shares."

*Evidence:*
- Click path: Unit 3 → Test, question 6, "Two same pizzas. Which is bigger: a fourth or a third?". The answer rule sits in the box above it (`scratchpad/sesc1/test-u3-q6.png`).
- Same view in Unit 1 Practice: `p1-showme.png`.
- Questions answered straight from the box:
  - Unit 1 Check Q4 (6 faces).
  - Unit 1 Test Q5–Q7 (angles of a name, name of a count, cube faces). Module Q4–Q5.
  - Unit 3 Check Q3/Q4 first steps (halves → 2, thirds → 3) and Q4 "Which is bigger?".
  - Unit 3 Test Q6–Q8. Module Q13–Q14.
- So 3 of 10 Unit 1 Test questions, 3 of 10 Unit 3 Test questions and 4 of 15 Module Test questions are answered by the box while the student takes the test.

*Fix:* reword both Key Ideas to the method, not the facts.
- Unit 1: "Count the **sides** and the **angles**. The count tells the name, not the look. Count a cube's **faces** in pairs."
- Unit 3: "Equal shares are the same size. Lay one share on the next one: it fits. Count the equal shares to name them."

*Needs the user's decision (all labs):* also hide the Key Idea on the Test tab in the shell. That is a one-line change, but every lab has the same layout.

*Layer:* 3, 7.

---

### Unit 1: Name a Shape by Counting (2.G.1)

**SHC1-02: Major. "Two rules" prints the typed answer in the story in 2 of 3 draws.**

*Where:* `ClassifyingShapesByAttributes.tsx:703-724`. Click path: Unit 1 → Practice → Two rules.

*Evidence:*
- The story "Find the shape with 3 angles and all sides the same length." comes before "How many angles does shape B have?" (answer 3).
- Two of the three shapes always have the story's number of angles.
- Brute force: the answer equals the story number in 66.6% of 10,000 draws. It happened again in the live "Try one like it": story "5 angles", answer 5.
- A student who types the story's number gets the count right 2/3 of the time. The pick after it is 1 of 3, so a pure guesser makes a clean solve on about 22% of tries.

*Fix:* ask the count about the shape that does NOT have n angles (the `m`-angle one), or ask it before the rule appears: show the three shapes, ask "How many angles does shape {X} have?", and reveal the "Find the shape with…" story only at step 2. Keep the answer ≠ n in every draw and check it in the brute force.

*Layer:* 7.

**SHC1-06: Major. Check Q3's reason for a wrong "A" says the next step's answer.**

*Where:* `ClassifyingShapesByAttributes.tsx:248` (`why.A: "Count the angles of shape A. It has 5."`). The follow-up at :258-263 asks "How many angles does shape A have?" (answer 5). Click path: Unit 1 → Explore → Check Q3, tap A, then B.

*Evidence:* the voice said "Count the angles of shape ay. It has 5." Two taps later the student types the 5 they were just told.

*Fix:* `A: "Count the angles of shape A. Go around once."` (no number).

*Layer:* 4, 7.

**SHC1-07: Major (math). The dot grid accepts a shape that touches itself and calls it a pentagon or hexagon.**

*Where:* `DotGridDraw.tsx:28-37` (`drawProblem`). It is used in Unit 1 "Now you try" and in Practice "Draw a shape" (`ClassifyingShapesByAttributes.tsx:609`).

*Evidence:*
- Now you try, 5 angles, at 820 px with touch: tapping dots 19, 3, 31, 28, 17 draws two triangles that meet at dot 5. The lab said "Yes! 5 sides and 5 angles. It is a pentagon." (`try1-touching.png`)
- Why it happens: `segsCross` only counts strict crossings, and the line check only looks at three dots in a row. A corner that lands on another side passes.
- Random taps: 0% for 4 dots, 21% of accepted 5-dot shapes and 32% of accepted 6-dot shapes are not real pentagons or hexagons. Real students tap less randomly, but a zig-zag is a common first try.

*Fix:* in `drawProblem`, return a new reason `"touch"` when any corner lies on a side it doesn't belong to, or when two sides overlap. Use an on-segment test with cross = 0 and a bounding-box check. Message: "The sides touch. Tap Undo and try other dots." Add a brute-force check over the 7 × 5 grid.

*Layer:* 6.

**SHC1-09: Minor. The cube bucket's typed answer is always 6, and its pick is "a square" half the time.**

*Where:* `ClassifyingShapesByAttributes.tsx:639-664`; Test `ClassifyingShapesByAttributesTest.tsx:68-83`.

*Evidence:*
- Brute force: step 1 answer 6 in 100% of draws; step 2 "a square" in 50% of draws.
- Unit 1 Test Q7 is always 6 and Q8 is always "a square". Module Q5 is always 6.
- After one problem, the bucket's stars come from memory, not from counting on from the lit faces, which is what the picture teaches.
- Small bug: with `lit = 0`, typing 0 gives "0 are counted. Count on." (`:652`).

*Fix:* when `lit > 0`, ask "How many more faces? Count on." (answer 6 − lit, which is 4, 3 or 2) and keep "How many faces in all?" for `lit = 0`. Guard the diagnose with `lit > 0`.

*Layer:* 7.

**SHC1-13a: Minor. "Count the sides of a shape with a dent" is tested but not practiced.**

*Where:* Test Q2 and Module Q2 `countSidesQuestion` (`ClassifyingShapesByAttributesTest.tsx:26-30`) use dented shapes. In Practice, `name2d` draws only regular or lopsided shapes (`:455`), and the dented `lopsided` draws ask only for angles (`:526-538`).

*Fix:* let `nameProblem` draw "dented" in about 1 of 4 draws, with "Count the sides at the dent too." as the n−1 diagnose.

*Layer:* 3.

**SHC1-16: Minor. "Three dots in a line … Tap Undo." doesn't help when the three are not the last dots.**

*Where:* `DotGridDraw.tsx:39-42`. Click path: Unit 1 → Now you try. Tap 3 dots across the top row, then a 4th.

*Evidence:* "Undo" removes only the 4th dot. Re-tapping gives the same message, so a first-timer can loop.

*Fix:* draw a violet ring on the middle dot of the three in a line, and change the line to "These 3 dots are in a line. Tap Start over." Or make Undo remove back to that middle dot.

*Layer:* 4.

**SHC1-20: Polish. The Check Q1 hexagon barely looks lopsided (builder open item 4).**

*Where:* `ClassifyingShapesByAttributes.tsx:87-94`. Its sides are 64–89 px and it reads as a plain hexagon (`u1-q1-ask.png`).

*Fix:* this is the Check's only "count, then name" item for a shape that doesn't look neat. Push one corner out, e.g. `[40,102]` → `[22,128]` and `[178,52]` → `[196,40]`, so it matches the lopsided shapes Practice and the Test use. Not urgent: Q2 (the dent) carries the "count, not look" trap.

*Layer:* 5.

**SHC1-23: Polish. Small tap targets on the iPad.**

*Evidence:*
- The Now you try "Angles" 3 / 4 / 5 / 6 buttons are 36 × 36 px at 820 px (`ClassifyingShapesByAttributes.tsx:352-357`).
- The grid's "5 of 5" counter overlaps the bottom-right dot (`DotGridDraw.tsx:114-116`; `try1-touching.png`).
- Dot hit circles are about 39 px, which is OK.

*Fix:* give the Segmented here the big-button size, or use `choice` buttons. Move the counter under the grid.

*Layer:* 8.

---

### Unit 2: Rows and Columns of Squares (2.G.2)

**SHC1-03: Major. In "Same size?" the story prints step 2's answer in 100% of draws.**

*Where:* `PartitioningRectangles.tsx:553` (story "A rectangle is cut into {R·C} parts."). Step 2 (`:570-586`) asks "How many squares in all?" or "How many same-size squares?" with answer R·C. Click path: Unit 2 → Practice → Same size?

*Evidence:*
- Brute force: 100%.
- Live: "A rectangle is cut into 6 parts." … "How many squares in all?" → 6.
- The bucket's only typed step is a copy, so a clean solve is a 50/50 Yes/No guess.

*Fix:* story "A rectangle is cut into parts." (no number). The picture still shows them.

*Layer:* 7.

**SHC1-08: Minor. In "Add the rows" (word draws), step 1 copies the story.**

*Where:* `PartitioningRectangles.tsx:497-521`. "A rectangle has 3 rows. Each row has 4 squares." is followed by "How many squares are in one row?" (4) in 49.9% of draws.

*Fix:* in the word draws, make step 1 "How many rows do you add?" (answered from "3 rows" with the add idea). Or drop step 1 and ask only the total, which is what the Test's word question asks. Keep the one-row step for picture draws.

*Layer:* 7.

**SHC1-12: Minor. In "How many rows?" the trap number equals the answer in about 1 of 4 draws.**

*Where:* `PartitioningRectangles.tsx:602-613`. When `per === R` ("9 squares. 3 in each row."), the number on screen is the answer. Brute force: 25.6%. The diagnose guard hides the reason, but copying the 3 earns the solve.

*Fix:* redraw while `per === R`, and do the same in the Test's `reverseQuestion` (`PartitioningRectanglesTest.tsx:74-84`).

*Layer:* 7.

**SHC1-13b: Minor. "How many rows does this rectangle have?" (Test Q3) is never asked in Practice or the Check.**

*Where:* `PartitioningRectanglesTest.tsx:38-44`. Practice asks squares in one row, rows from a total, and "set the rows" with a stepper, but never "count the rows in this picture". That is where rows/columns confusion shows.

*Fix:* in `addRowsProblem` picture draws, make step 1 "How many rows?" half the time, with diagnose "That is the columns. A row goes across." when the student types C.

*Layer:* 3.

**SHC1-17: Minor. "Try one like it" in "Same size?" often brings back the same numbers.**

*Where:* `PartitioningRectangles.tsx:545-549` (R 2–3, C 3–4, so only four sizes). Live: after help on "cut into 6 parts", Try one like it gave "cut into 6 parts" again with the same answer 6. Only Yes/No changed.

*Fix:* widen to R 2–4 and C 3–5, and have `makeUnlike` also avoid the same R·C.

*Layer:* 4.

---

### Unit 3: Equal Shares (2.G.3)

**SHC1-04: Major. In "Same size, new shape" the cut type gives the answer, and the uneven square is always on the right.**

*Where:* `scenes3.tsx:593-603` (`makeTwoWays`). Used by Practice `sameWhole` (`EqualSharesOfCirclesAndRectangles.tsx:472-511`), Test Q9–Q10 and Module Q15.

*Evidence (brute force, 20,000 draws):*
- Every **Yes** pair has one square cut corner to corner (triangles) or into a 2 × 2 grid.
- Every **No** pair is stripes in one square and stripes the other way in the other, and the uneven one is always the right square.
- So "triangles or a grid → Yes, two stripe squares → No" is right 100% of the time without comparing any share. The standard's point ("equal shares need not have the same shape") is never actually tested.

*Fix:*
- Yes draws: sometimes both squares are stripes (V and H halves), or grid vs. stripes.
- No draws: sometimes the uneven square is cut corner-to-not-corner (two unequal triangles: `diag` with an off-corner point) or a lopsided grid.
- Put the uneven square on the left about half the time.
- Have the brute force report Yes% by cut family; each family should be 40–60% Yes.

*Layer:* 5, 7.

**SHC1-05: Major. The Check Q4 Look here line is the answer.**

*Where:* `EqualSharesOfCirclesAndRectangles.tsx:43` (`LOOK.whole.say`) and `:247`. Click path: Unit 3 → Check Q4, "How many thirds make the whole pizza?", type 2 then 1, tap Look here.

*Evidence:* spoken: "Look here. 3 thirds make the whole circle." then the step "3 thirds make the whole circle." A one-miss student types 3 without counting (builder open item 3).

*Fix:* point to `LOOK.apart` (Thirds of a circle, step 3, "Pull the shares apart… count them"), with the line "Look here. Count the shares. They make the whole circle." Keep the "whole" step only as the show-it on the 3rd miss.

*Layer:* 3, 4.

**SHC1-15: Minor. Two other Look here pointers don't fit the step.**

*Where and why:*
- **Q1 follow-up**, `EqualSharesOfCirclesAndRectangles.tsx:144`, `LOOK.fourths`. The line "Look here. 4 equal shares are fourths." states the answer of "Each share is …" (a fourth).
- **Q3 and Q2 twins.** The follow-up twins share their parent step's Look here (`StepTwin` has no `look`, `KCheck.tsx:382-391`).
  - Q3's twin ("Are both squares cut into halves?" → **No**) points to "Same size, new shape". That example teaches "it fits", the opposite case. Live: "Look here. Cut the triangle. Turn the small part. Lay it on the other half."
  - Q2's twin (answer **Yes**) points to "Not thirds", which shows "it does not fit". This one is milder, because the "lay one on the next" method still applies.

*Fix:*
- Q1: point to the Thirds "3 equal shares are called thirds" step, so the student moves the naming pattern to 4. Or use the line "Look here. Count the shares. Then name them."
- Q3 twin: in the shared engine, let `StepTwin` take its own `look` (additive). Point the Q3 twin to `LOOK.notThirds` ("Lay one part on the next one. Does it fit?").

*Layer:* 3.

**SHC1-10: Minor. "Which is bigger?" lets "pick the half" win 2 of 3 times.**

*Where:* `EqualSharesOfCirclesAndRectangles.tsx:514-559`; Test `:61-90`.

*Evidence:*
- Brute force: "a half" is right in 66% of Practice draws and 65–67% of Test Q7–Q8.
- "A fourth" is never a right answer.
- The misconception "bigger number → bigger share" is caught, but the opposite shortcut "always the half" passes most of the time.

*Fix:* ask "Which is smaller?" in about half the draws, with the same lay-on picture. Keep the share pairs (2,3), (2,4), (3,4) even. Then a half, a third and a fourth are each right about a third of the time.

*Layer:* 6, 7.

**SHC1-11: Minor. In "Equal or not?", triangle and grid cuts appear only in Yes draws.**

*Where:* `scenes3.tsx:586` (`makeWhole`). Unequal rectangles are only stripes, while equal ones are also `grid`, `diag` and `diag2` (28% of equal rectangle draws). The same applies to Test Q4/Q5 and Module Q12.

*Fix:* add unequal grid cuts (one line off-center) and unequal diagonal cuts (corner to a non-corner point) to the No draws.

*Layer:* 5.

**SHC1-19: Minor. The Watch shows "3 thirds make the whole", but never "2 halves" or "4 fourths make the whole".**

*Where:* 2.G.3 asks students to "describe the whole as two halves, three thirds, four fourths". The Test asks "How many fourths make a whole?" with no picture (`EqualSharesOfCirclesAndRectanglesTest.tsx:54-58`). The Watch says "make the whole" only for thirds (`scenes3.tsx:280`). Practice says it only in a wrap-up.

*Fix:* add the line "4 fourths make the whole." to the "Which is bigger?" fourths step, after "We also say quarters." Add "2 halves make the whole square." to "Same size, new shape" step 2.

*Layer:* 1, 3.

**SHC1-18: Minor. Ask user. Watch first holds the Unit 3 Check for about 68 seconds.**

*Evidence:* first visit, sound off, Slow pace (default): the Check unlocked at 68 s. Thirds of a circle has 8 steps. The MG5 Measurement summary already asked about ~30 s.

*Options:*
- (a) Keep it.
- (b) Let Watch first open after the pair's first example reaches its "thirds" step (6 of 8).
- (c) Shorten the Thirds example by merging "Lay it on the green share" into the step before.

*Layer:* 8.

**SHC1-25: Polish. "Cut this one corner to corner." uses "corner" after Unit 1 taught "A corner is called an angle."**

*Where:* `scenes3.tsx:312`. A cut "from angle to angle" is odd for grade 2, so this is probably fine. Noted for the English checker: the word keeps its everyday meaning here.

*Layer:* 2.

---

### Shared / design-level

**SHC1-14: Minor. Ask user. Every Yes / No twin flips the answer, so tapping the same button twice passes.**

*Where:*
- Unit 1 Q2 follow-up: Yes → twin No.
- Unit 2 Q2: No → twin Yes.
- Unit 3 Q2 follow-up: No → twin Yes.
- Unit 3 Q3 follow-up: Yes → twin No.

*Evidence:* a student who always taps "Yes" is wrong on the first question, gets the twin, and is right. This is the shared twin design (KCheck, MG5 round 1), not a builder slip.

*Options:*
- (a) Keep it.
- (b) The twin keeps the original's answer (a new picture with the same right answer), so repeating the wrong tap is wrong again.
- (c) Random 50/50.

Option (b) is the only one that stops "same button twice".

*Layer:* 7.

**SHC1-21: Polish. The right-answer show-it is detected by reading the page (builder open item 1).**

*Where:* `ses.tsx:175-193` (`GeoShow`). It looks for `.align-stack-wrap`, the `:scope > .kc-right` column and a last `.feedback.good`.

*Evidence:*
- Works today. Right answers replay a 2-step show-it in about 2.2 s, and the next step opens after it.
- Code math: holds 150 vs 300 ms, minimum 700 vs 1000 ms, reading time × 0.7. That is about 0.65–0.7 of the wrong-answer show-it, so "a little faster" (decision 9) is met.
- It would silently fall back to normal speed if KCheck's class names or column order change.

*Recommend:* do it in KCheck now, as an additive change: a `RightReplay` context set to `true` around the picture KCheck renders for a right-answer replay (TypeCheck `replay`, PickCheck `replay`, FollowStep `replay`). `GeoShow` reads the context instead of the page. No other lab changes, because only `GeoShow` reads it.

*Other MG5 step-player labs:* `pace="quick"` is used only by this lab (`grep`), and `"explore"` / `"show"` paths are unchanged. `GeoPace` defaults to 1. Not affected.

*Layer:* 8.

**SHC1-22: Polish. Each Test question slot always has the same Yes / No answer.**

*Where:*
- Unit 1 Q4 is always No, Q9 always Yes.
- Unit 2 Q5 No, Q7 Yes.
- Unit 3 Q4 No, Q5 Yes, Q9 Yes, Q10 No.
- Module Q3 No, Q7 Yes, Q12 No, Q15 Yes.

*Evidence:* balanced across each test, as in MG5 Measurement, but a re-taker can learn the positions.

*Fix (optional):* pick a random pair order per sitting, e.g. `const [y1, y2] = shuffle([true, false])`.

*Layer:* 7.

**SHC1-24: Polish. Ask user. LAB_NEEDS.**

`levelSubsections.ts:477` lists only MG4. I agree MG4 is the real need. Two notes:
- Unit 2 adds equal rows up to 25 (5 + 5 + 5 + 5 + 5; Test `middleTotalQuestion` 4–5 rows × 3–5).
- That is MG5 Even/Odd & Arrays' 2.OA.4 skill, and the Watch re-teaches it.

*Options:* (a) keep MG4 only (the builder's choice), or (b) add `MG5_EvenOddAndArraysLab` as a second need, which is only a nudge. Either is fine. I lean to (a), because the "Rows and columns" example adds rows step by step.

*Layer:* 1.

---

## 5. Persona walkthrough highlights

- **The guesser, Unit 2 → Practice → Same size?:**
  - Taps "Yes" at random, then types the number from the story ("cut into 6 parts" → 6).
  - Half the time that is a clean solve and a ⭐. Live run: the clean No case earned a clean "Solved it!" on a Single-type draw.
  - The idea was never used: no lay-on and no adding of rows (SHC1-03).
- **The student with a gap, Unit 1 → Test:**
  - Doesn't know that a hexagon has 6 angles. Q5 asks "How many angles does a hexagon have?".
  - The box above the test reads "6: a hexagon." Q7 "How many faces does a cube have?": the box reads "A cube has 6 faces." (SHC1-01).
- **The first-timer, Unit 1 → Now you try:**
  - Taps a zig-zag of 5 dots and gets a pinched figure; told "Yes! It is a pentagon." (SHC1-07).
  - Earlier, three dots in a row brought "Tap Undo". One Undo removed the wrong dot, and the message came back (SHC1-16).
- **Positive:**
  - The procedure-follower who thinks "more shares = bigger" is caught well in Unit 3 Check Q4: "3 is more than 2, but more shares make smaller shares. Lay a third on a half."
  - The show-it lays a third on a half, and the Practice hint points the same way.

## 6. What's working well

- **All 10 decisions honored, each said once where asked:**
  - "A corner is called an angle." (`scenes1.tsx:53`).
  - "Equal parts are called equal shares." (`scenes3.tsx:241`).
  - "We also say quarters." (`scenes3.tsx:404`).
  - The stacked 1 over 3 appears only in the Thirds Watch, and is not read aloud.
  - Unit 2 has 4 examples. The cube faces are counted 1–6 in pairs order, rows of 5 then 1. "Draw it" is kept.
  - A right Check answer replays its show-it, a little faster.
- **Help ladder (walked in all 3 Checks):**
  - 1st miss: a specific reason. Examples: "That is only the edge. The middle squares count too." "You can see 3 faces. Count the faces you can't see too."
  - 2nd miss: the reason plus "Look here!". It jumps to the right Watch step and reads it, e.g. "Look here. Count each angle once. Count the angles: 1, 2, 3, 4, 5."
  - 3rd miss: the show-it plays.
- **Practice:**
  - Wrong → "Not yet" plus a hint plus a "Look here" picture. 2nd wrong → "Show me", which plays the step's own frames: "Here's how: Shape B: 1, 2, 3."
  - After help: "Solved, with help.", "Try one like it" is required, and the type menu locks. The retry draws a new problem of the same kind.
- **Honest stars:** live Mixed solves gave "You got a ⭐!" only when a star lit, then "Good! Keep going for a star." Single-type solves say "Only Mixed problems earn stars."
- **Models:**
  - Cut and turn the triangle half: the geometry was checked and the pieces exactly form the half-rectangle.
  - Lay one share on the next, with a red gap on unequal shares.
  - Rows are added, never counted by ones.
  - The dented-angle ring and the face pairs are clear, efficient and the same across Watch, Check and Practice.
- **Shapes:** lopsided shapes always look lopsided (0 of 12,000 fell back to regular). Uneven cuts are at least 17% off the fair share.
- **Guess-proof Tests:** a pure guesser who types each slot's most common number passes 0.27% (Units 1 and 3) and 0% (Unit 2 and Module).
- **Every Practice kind has a typed step**, and no-picture Test kinds have no-picture Practice draws (Unit 1 "Draw a shape", Unit 2 word draws, Unit 3 compare word draws).

## 7. Rule gaps (proposals for `math-lab-builder.md`; not added)

1. **The Key Idea holds no answer.** "The Key Idea states the method, never a fact that a Check, Practice or Test question asks (a name table, 'A cube has 6 faces'); it stays on screen during the Test." Source: MG5 Shapes & Equal Shares r1 (SHC1-01). Scope: all grades. Possible companion, needs the user: the shell hides the Key Idea on the Test tab.
2. **The giveaway check includes the story, the title and wrong-pick reasons.** "The brute force compares every typed answer against the story, the title, earlier prompts AND the `why` reasons a wrong pick can show before it; a match is a finding unless the step only reads a given number on purpose." Source: r1 (SHC1-02, -03, -06, -08). Scope: all grades. This extends the PV "No earlier giveaway" rule, which the builder's script didn't apply to stories.
3. **No surface cue predicts a Yes/No answer.** "For a Yes/No or pick item, every layout family (cut type, side, shape kind) appears with each answer 40–60% of the time; the brute force reports the split by family." Source: r1 (SHC1-04, -11), with MG5 Measurement proposal 1 ("Traps break both ways"). Scope: all grades.
4. **Student-drawn shapes must be simple.** "A tap-to-draw or stick builder rejects shapes whose corners touch another side or whose sides overlap, with its own reason; a script checks every dot set on the grid." Source: r1 (SHC1-07). Scope: K–5 geometry labs; MG4's stick builder (open C2-40) too.
5. **A Look here line never says its step's answer, including the word to pick.** For naming steps, point to a step that names a different count. A twin step gets its own Look here when it is the opposite case. Source: r1 (SHC1-05, -15). Scope: all labs with pointers.
6. **(Ask user) A twin keeps the original's answer.** Repeating the first wrong tap is wrong again. Source: r1 (SHC1-14). Scope: all labs using KCheck twins.

## 8. What I could not check

- A real iPad and the Safari voice. Letter names are spoken "ay" ("shape ay"; English checker / MG5 Measurement note).
- Firestore progress for a logged-in student.
- Dark mode.
- Real students.
- Every frame of every Watch example at every width. I used the builder's 5-width screenshots plus my own at 1280 and 820.
- A React development warning ("…a style property during rerender… shorthand and non-shorthand…") appeared 4 times in the Unit 2 Check walk. I didn't trace its source; it is not seen by students.
