# MG4 Shapes and Fractions: Explore animations + Check rebuild, curriculum review round 3 (final)

- **Lab:** MG4 Shapes and Fractions Intro (`MG4/MG4_ShapesAndFractionsIntroLab.tsx` + `ShapesAndFractionsIntroLab/`)
- **Round:** 3, re-review of `anim-round-2-fixes.md` against `anim-round-2-merged.md`.
- **Date:** 2026-12-02. Mr. Lee is away. The two decisions in the merged list (half circles back; build step named by its sides) are still waiting for his OK. I judged the fixes against those decisions as written.
- **Grade band assessed:** K–1 (1st-grade first-timers and behind 2nd graders, iPad, audio-first, early-learner shell).
- **Standards:** 1.G.1, 1.G.2, 1.G.3 (official CA CCSS wording; plan at `_planning/Grade-1/ShapesAndFractionsIntroLab/plan.md`).
- **How I checked:**
  - Read every file the fixer changed: `units/ComposingShapes.tsx`, `ComposingShapesTest.tsx`, `DefiningAttributes.tsx`, `DefiningAttributesTest.tsx`, `PartitioningShapes.tsx`, `PartitioningShapesTest.tsx`, `diagrams/CompositeShape.tsx`, `diagrams/MovingPictures.tsx`, plus MK4's `StickBuilder.tsx` (imported, not changed).
  - No shared file changed after the round-2 report (checked file times), so no other lab is affected.
  - Rebuilt and re-ran the fixer's generator script `mg4sim2.tsx` (the real generators, every help rung rendered, 1,000 draws each): **0.0% clipped** in every Practice kind and every Test question. Unit 3 Test: Q1 = Q4 and Q2 = Q5 in **0.0%** of sittings.
  - Wrote one more scratch script, `mg4r3.tsx` (5,000 sittings), for per-sitting repeats and answer cues (results quoted below).
  - `npx tsc --noEmit -p tsconfig.app.json`: exit 0.
  - Not done: browser, screenshots, speech (section 8).

## 0. Status of last round's fixes

| ID | What | Status |
|---|---|---|
| C2-35 | Circle near-miss help was false (oval) | **Fixed.** The circle's "No" case is now a square or triangle: "It has straight sides. A circle has no straight sides." Every near-miss reason is true (bent, open, rectangle for a square, triangle for a rectangle). `DefiningAttributes.tsx:365–382`. |
| C2-36 | "Same size?" story said the typed count | **Fixed.** Title "Same size?", story "Look at this ___." (`PartitioningShapes.tsx:367, 370`). |
| C2-37 | Unit 3 Test repeated a question | **Fixed.** Q4 / Q5 take the other count / name from Q1 / Q2. Simulation: 0.0% repeats. Q5 no longer says "4 equal parts." |
| C2-38 | Unit 2 Test Q7 called a tall house "a new shape" | **Fixed.** The "No" case is now a turned rectangle or square (4 outside sides) beside the house (5). |
| C2-39 | Half circles / quarter circles missing (1.G.2) | **Fixed, but caused a new problem (Minor).** New "Half circles" Watch tab, two new made shapes in "Same pieces", both reach Test Q1 / Q2. Follow-ups: C3-54 (Test Q2 is now "4" in 75% of sittings), C3-55 (a hint that says "count its sides" for a curved part), C3-56 (Polish). |
| C2-40 | Build step was MK4's task | **Partly fixed.** The shape is named by its sides, and "Got it" waits for the count-along. The balls still sit on the corners (needs Mr. Lee's decision). New problem: C3-53. |
| C2-41 | Towers had no typed step | **Fixed.** Towers of 2 or 3, typed "How many solids make this tower?". Small follow-up: C3-57. |
| C2-42 | (a) wrong loose triangle; (b) 2 rectangles in the sandbox | **Fixed.** (a) A new 2:1 `wideTriangle`. (b) `rect-from-rectangles` makes the sandbox build count. |
| C2-43 | Unit 2 Test Q4 / Q5 reused Q1 / Q3's shape | **Fixed.** 0 of 5,000 sittings repeat a picture. Q5 also never reuses Q4's shape. Q6's "No" is now 2 pieces too. |
| C2-44 | "Closed" rarely on the Unit 1 Test | **Fixed, but caused a new problem (Minor).** An open or bent triangle now appears in 73% of sittings. But Q6's typed answer is "3" in 75% of sittings (C3-52). |
| C2-45 | Unit 3 Test Q6 = Q10 | **Fixed.** Q6 squares, Q10 circles. |
| C2-46 | 2 fourths covering a half never drawn | **Partly fixed.** Explore now slides on a second fourth and rings the half. The Practice Show me still rings only one part in each shape (left as Polish). |
| C2-47 | No Watch example of two different shapes joining | **Fixed.** New "A house" tab. CFU Q1's Look here starts at the outside count (step 4), and CFU Q2's Look here points at the house. |
| E2-40 (English) | Sam's claims | **Fixed, but caused a new problem (Minor).** Now "not" appears only in wrong claims, so "not" always means No (C3-51). |
| Other E2 items | English checker's | The ones I saw in passing look done (E2-39, E2-41, E2-42, E2-43, E2-45, E2-46, E2-47). The English checker owns them. |

**Totals (curriculum Fix items, 13):** Fixed 9 · Partly fixed 2 (C2-40, C2-46) · Fixed but caused a new problem 2 (C2-39, C2-44) · Not fixed 0. Plus 1 English item that caused a new curriculum problem (E2-40).

## 1. Verdict

**Ready after one quick fix.** Every round-2 Major is fixed. The half-circle Watch tab and "A house" tab teach what the CFU and Practice ask, and no Test repeats a question in a sitting.

One Major remains, and it predates this round (I missed it before). In Unit 3, the button wording tells a reading student the answer to every "Are they fourths?" / "Are they halves?" question. This affects Practice "Same size?", Test Q3, Q6 and Q10, and two Module Test questions. Everything else is Minor or Polish.

## 2. Top 5 changes

1. **Unit 3: make the Yes / No buttons the same in every case** (C3-50). Right now, "Yes. There are 4 parts." shows up only when Yes is wrong.
2. **Unit 1 Test Q6: let the triangle sort's answer be 3 or 4** (C3-52). Unit 2 Test Q2 has the same problem: let its answer be 3 or 4 (C3-54).
3. **Build step: accept any closed 3-stick shape for "3 straight sides"** (C3-53). Also decide on the free ball grid (C2-40, Mr. Lee).
4. **Sam's claims: add positive wrong claims and a right claim that names a turn or color** (C3-51), so no single word in the claim decides the answer.
5. **Towers: number the solids on Show me for the count step** (C3-57).

## 3. Scorecard (changed parts)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 What Makes a Shape | OK (build is still corner-given: C2-40) | Strong | Strong ("closed" now in 73% of Tests) | OK (a right triangle build can be told "gap": C3-53) | Strong (0% clipped) | Strong (every reason true) | OK ("not" cue C3-51; Q6 mostly "3" C3-52) | Unverified |
| 2 Build Shapes | Strong (half circles and 4-part circles back) | Strong | Strong (house and half-circle tabs) | OK (curved-part hint, tower Show me) | Strong | Strong | OK (Q2 mostly "4": C3-54) | Unverified (5 tabs now) |
| 3 Halves and Fourths | Strong | Strong | Strong (cover is drawn) | OK | Strong | Strong | **Weak** (button text gives the answer: C3-50) | Unverified |

## 4. All findings

### Unit 3: Halves and Fourths (1.G.3)

**C3-50 · Major · Layer 7 · The button wording gives away "Are they fourths / halves?"** (Older than this round. I missed it in rounds 1 and 2.)
- *Who:* the guesser who reads the buttons, or the behind 2nd grader who notices patterns. They never look at the picture.
- *Evidence:*
  - When the parts ARE equal, the buttons are "Yes. They are the same size." (or, in Practice, "Yes. 4 equal parts.") and "No. They are not all the same size."
  - When they are NOT equal, the buttons are "No. They are not all the same size." and "Yes. There are 4 parts."
  - So "Yes. There are N parts." appears only when it is wrong. The rule "if a Yes button says *There are*, tap No; otherwise tap Yes" is right every time:
    - **100%** on Test Q3, Q6 and Q10 (15,000 questions in `mg4r3.tsx`);
    - **100%** on Practice "Same size?" step 2.
  - Where in the code:
    - Practice: `PartitioningShapes.tsx:393–394`;
    - Unit Test: `PartitioningShapesTest.tsx:103–104, 175–176, 275–276`;
    - Module Test: `halvesUnequalQuestion` and `countVsEqualTrapQuestion` (2 of its 15 questions).
  - In the app: Halves and Fourths → Practice → "Same size?" → type the count → look at the two buttons. Or: Unit Test, Q3 / Q6 / Q10.
- *Why it matters:* 3 of the 10 Unit Test questions (the count-vs-same-size trap the unit is built around) can be passed without looking at the parts.
- *Fix:* give every case the same two buttons, worded by the name and not by a reason:
  - halves: "Yes. They are halves." / "No. They are not halves.";
  - fourths: "Yes. They are fourths." / "No. They are not fourths.";
  - Q10 keeps its third button, "They are halves.", in both cases.

  The count trap still lives in the prompt ("This shape has 4 parts. Are they fourths?"), which is where the plan puts it. Keep the reasons in `explain` and Show me.

**C2-46 remainder · Polish · Layer 4.** The compare kind's Show me for "How many fourths cover a half?" says "2 fourths cover all of it" but rings one part in each shape (`PartitioningShapes.tsx:411, 419, 452`).
- *Fix:* on Show me for the cover question, ring the two fourths that sit on one half and number them 1, 2.

### Unit 1: What Makes a Shape (1.G.1)

**C3-51 · Minor · Layer 7 · In Sam's claims, "not" always means "No".** (New problem from E2-40.)
- *Evidence:*
  - Practice `makeClaim` (`DefiningAttributes.tsx:461–470`) and Test Q3 (`DefiningAttributesTest.tsx:119–127`): every claim with "not" is wrong. In 2,179 Practice claims with "not", 0 were right.
  - Every claim about a turn or a color is also wrong.
  - So a student can answer step 1 from one word, without looking: 3 of 7 Practice claims and 3 of 8 Test claims. (Step 2, the typed side count, still protects the Practice star. Test Q3 has no second step.)
- *Fix (options):*
  - (a) Recommended: add right claims that name a turn or a color in positive form, such as "This is a triangle. It is turned." (Yes) or "This is a circle. It is blue." (Yes). Then "turned" and the color word no longer mean No. Add one positive wrong claim on a color, such as "This is a square. It is red." on a red rectangle (No). "Not" would still mean No; accept that, since E2-40 wants no right claim that says "not".
  - (b) Add one right claim with "not" (for example, "This is not a circle. It has straight sides."). This goes against E2-40, so it **needs Mr. Lee's decision**.

**C3-52 · Minor · Layer 7 · Unit 1 Test Q6: the typed answer is "3" in 75% of sittings.** (New problem from C2-44.)
- *Evidence:*
  - `sortPieces` makes every triangle sort have 2 odd ones (`DefiningAttributesTest.tsx:239`), so a triangle sort's answer is always 3.
  - Q6's target is a triangle half the time (`:255`).
  - Simulation: answer 3 in 75.2% of sittings.
- *Fix:* in a triangle sort, always include the open or bent triangle, but add the second odd shape (a square, rectangle or circle) only half the time. The answer is then 3 or 4, and "closed" is still tested in every triangle sort.

**C3-53 · Minor · Layers 4/6 · Build "a shape with 3 straight sides": a real triangle using the middle ball is called "a gap".** (New problem from the C2-40 wording.)
- *Evidence:*
  - MK4's board has the 3 corner balls plus one ball inside the triangle (`MK4/.../StickBuilder.tsx:16`).
  - `checkBuild` accepts only the exact corner sticks. Any other closed loop returns "gap", and the student is told "Not yet. There is a gap." (`:30, 35`).
  - The prompt now says "Build a shape with 3 straight sides." (`DefiningAttributes.tsx:587, 614`). So corner, corner, middle ball, closed, is a right answer that the lab marks wrong with a false reason.
  - Rare: most students join the corners. The 4-side targets are not affected (a loop through the middle ball is not a square or a 2-long-2-short shape), though "gap" is the wrong reason there too.
- *Fix:*
  - For the triangle target, accept any closed loop of 3 sticks. This would be an opt-in `accept` prop on `JoinBuilder`, default off so MK4 is unchanged. The count step's answer stays 3.
  - For a wrong closed loop on the 4-side targets, say "It is closed. Look at the sides." instead of "There is a gap."
- *Still open from C2-40 (**needs Mr. Lee's decision**):* a free grid of balls, so the student chooses the corners.

### Unit 2: Build Shapes (1.G.2)

**C3-54 · Minor · Layer 7 · Unit 2 Test Q2: the typed answer is "4" in 75% of sittings.** (New problem from C2-39.)
- *Evidence:* `MANY_SAME` is now 3-squares, 4-squares, 4-triangles and the 4-part circle (`ComposingShapesTest.tsx:18, 64`), so 3 of 4 shapes answer 4. Simulation: 74.8%.
- *Fix:* pick the count first (3 or 4, 50/50), then a shape with that count.

**C3-55 · Minor · Layers 3/4 · The half-circle "Same pieces" problem uses a hint made for straight-sided parts.**
- *Evidence:*
  - Step 1's hint is "Look at one part. Count its sides." for every kind (`ComposingShapes.tsx:425`). A half circle has one straight side and a curve, so counting sides doesn't tell a first-timer what the part is.
  - "Half circles" is taught only in the 4th Watch tab, which plays only if the student taps it. The pair (triangles / 2 ways) is what autoplays.
  - In Test Q1 with a circle (17% of sittings), "2 half circles" is the only choice with "circle" in it. That is easy, but harmless.
- *Fix:* when the piece is a half circle, use the hint "Look at one part. It is half of a circle." On a miss, thicken the straight cut line (it already thickens the parts).

**C3-57 · Minor · Layers 4/5 · Towers: the count step has no picture help.**
- *Evidence:*
  - `solidTowerProblem` rings the top only for step 2 (`ComposingShapes.tsx:602`).
  - A miss on "How many solids make this tower?" changes nothing in the picture.
  - Show me says "Count them: 1, 2, 3." with no numbers on the solids.
  - The picture's screen-reader label is still SolidTower's default, "a tower of 2 solids", also for a 3-solid tower (`SolidIcon.tsx:108`).
- *Fix:*
  - On Show me for step 1, write 1, 2, 3 beside the solids, bottom up (like `names`).
  - On a miss, give the solids thicker outlines.
  - Pass the label "a tower of solids".

**C3-56 · Polish · Layer 7.** The 4-part circle's step 2, "Is each part a half circle?", is always "No" (about 10% of "Same pieces" problems).
- *Optional fix, closer to the plan ("two quarter-circles making a half-circle"):* ask, typed, "How many of these parts make a half circle?" (2), and ring the left half on a miss.

**C3-58 · Polish · Layer 5.** In `HousePlayer`, step 1, the waiting triangle (moved +60, +75) overlaps the square's lower-right corner for a beat (`MovingPictures.tsx:546`).
- *Fix:* start the triangle at (+75, 0), above and to the right, clear of the square.

**C3-59 · Polish · Layer 5.** The "Half circles" tab numbers the 4 parts at the end but never counts them aloud. The house tab counts 1–5.
- *Fix:* add four quick "1." … "4." steps before "4 of these make a circle too."

**C3-60 · Polish · Layer 8.** The Practice kind is labeled "Towers", but its problem title is "Stack solids".
- *Fix:* use one name. "Towers" matches the Watch tab.

## 5. Persona walkthrough highlights

- **The guesser, Unit 3 Test Q6:** "This shape has 4 parts. Are they fourths?" The buttons read "No. They are not all the same size." and "Yes. There are 4 parts." By the third such question they have learned that "There are" is never right, and they pass the trap questions without looking (C3-50).
- **The careful 1st grader, Unit 1 "Build a shape":** "Build a shape with 3 straight sides." They join two corners and the middle ball, closing a small triangle. They hear "Not yet. There is a gap." But there is no gap, so now they doubt what "closed" means (C3-53).
- **The first-timer, Unit 2 "Same pieces" with half circles:** they never tapped the "Half circles" tab. They miss step 1 and hear "Count its sides." They count 1 for the straight cut and are still stuck. Show me rescues them ("They are half circles."), and the retry gives the same kind again (C3-55).

## 6. What's working well

- **Every round-2 Major is fixed cleanly:**
  - near-miss reasons are all true;
  - no story says a typed answer;
  - Unit 3 tests halves and fourths once each per sitting, with 0% repeats;
  - Unit 2 Q7 no longer contradicts "size does not change the shape".
- **Half circles:** taught by a moving picture before use, practiced with a typed count, tested through the existing pools, and kept out of the sandbox and every outside-sides question (the `CURVED` list).
- **"A house" tab:** two different shapes join and the 5 outside sides are counted. Both CFU Look-heres now land on a picture that teaches their question.
- **"2 fourths cover a half"** is now drawn in Explore, with the half ringed.
- **Unit 2 Test:** 0 of 5,000 sittings reuse a picture across Q1, Q3, Q4 and Q5.
- **Fit:** 0.0% clipped across every generator and help rung.

## 7. Rule gaps (proposed lines for `math-lab-builder.md`; source MG4 anim round 3)

1. **Answer buttons carry no cue (all grades):** "A Yes/No (or any choice) question uses the same button labels whether the answer is Yes or No. A reason inside a label ('Yes. There are 4 parts.') may appear only if it shows up in both cases. Check: a rule that reads only the button text must score no better than chance." (MG4 Unit 3, all grades.)
2. **No single word decides a claim (K–5):** "In 'Is Sam right?' problems, every cue word (not, turned, a color) appears in both right and wrong claims, or the claim set is checked for a one-word rule." (MG4 Unit 1, K–5.)
3. **Typed Test answers vary (all grades):** "A typed Test question's most common answer comes up in no more than about 60% of sittings. Pick the answer first, then the picture." (MG4 Unit 1 Q6, Unit 2 Q2, all grades.)
4. **Attribute prompts accept every shape with that attribute (K–2):** "When a build task names the shape by its attributes ('3 straight sides'), every build with those attributes counts." (MG4 Unit 1, K–2.)

## 8. What I could not check

- **The app itself:** no browser, harness, screenshots or speech. That covers:
  - the 5-tab Unit 2 Watch at 820 × 1180;
  - whether the "A house" Look here lands on step 4 in time;
  - the half-circle animation's motion;
  - number pad placement;
  - the stick builder on touch.
- **Clipping and repeats:** checked from rendered markup and generator runs (`mg4sim2.tsx` 1,000 draws; `mg4r3.tsx` 5,000 sittings).
- **Real students.**

Counts (new this round): **Blocker 0 · Major 1 · Minor 6 · Polish 4** (plus the C2-46 Polish remainder). Old fixes: Fixed 9 · Partly fixed 2 · Fixed but caused a new problem 2 (+ E2-40) · Not fixed 0.
