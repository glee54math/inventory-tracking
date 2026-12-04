# MG4 Shapes and Fractions Intro: curriculum review, round 1 (full lab)

- **Lab:** MG4 Shapes and Fractions Intro (`MG4/MG4_ShapesAndFractionsIntroLab.tsx`, `MG4/ShapesAndFractionsIntroLab/`)
- **Round:** 1, full review (Explore with side-by-side pairs and the new extra-tab tour, Check for Understanding, Practice, unit Tests, Module Test)
- **Date:** 2026-12-03
- **Grade band assessed:** K–1. The students are K and 1st graders seeing this for the first time, plus 2nd graders who are behind. They work alone on an iPad, most can't read yet, and they depend on the voice.
- **Standards used:** 1.G.1, 1.G.2 and 1.G.3 from `_planning/CCSS_K8_STANDARDS_REFERENCE.md`. For the exact lists (1.G.2's shapes, 1.G.3's "describe the whole as two of / four of the shares") I used the official CA CCSS wording.
- **Assumed / context:** Mr. Lee's decisions in the earlier animation review (`anim-round-1..3-merged.md`, `anim-summary.md`) stand:
  - Unit 2 uses only taught shapes, so no trapezoids, and the quarter circle is never named.
  - Rectangles are described as "2 long sides and 2 short sides".
  - A square is never called "not a rectangle".
  - The build step uses MK4's sticks.

  The **known open item** stays as listed, not as a new finding: in the build step the clay balls already sit on the corners (C2-40).
- **How I checked:**
  - I read every file of the lab, plus the shared `ExploreCarousel`, `KCheck` follow-ups and `retryDebt`.
  - I ran scratch generator simulations (20,000 runs each, built with esbuild).
  - I drew a few diagrams in a static page and looked at an Edge headless screenshot (`scratchpad/mg4r1/render.png`).
  - There was no live-app browser pass (no Playwright in this environment; see §8).
- **While I reviewed:** the shell gained "never the same problem twice" (`makeUnlike` / `problemKey`). I reviewed the shell as it is now.

---

## 1. Verdict

**Ready after fixes.** The arc is sound and Unit 3 is strong. The biggest single problem is a broken Unit 1 Test question: in about 1 in 8 sittings, "Which one is a circle?" (or square, or rectangle) is asked over five shapes that include no circle. This also reaches the Module Test, which allows only one miss.

## 2. Top 5 changes

1. **Fix Unit 1 Test Q7.** It sometimes names a shape that isn't in the picture (C1-01, Blocker).
2. **Let Unit 2 students actually build shapes in Practice.** Right now every Practice kind only names the parts of a finished shape. The sandbox already has the tap-a-shape, tap-a-box builder (C1-06).
3. **Show the sides being counted in Unit 1's help.** Today the help shows a text label ("3 sides") or nothing, while the voice says "1, 2, 3, 4" (C1-03).
4. **Unit 2: never mark a true answer wrong because a square is also a rectangle.** Examples: "2 rectangles" for two squares, or "A rectangle and a triangle" for the house (C1-08).
5. **"Is that right?" (Unit 1): stop printing the typed answer before it is asked.** In half of these problems, Sam's words or the first step's explanation already say the side count (C1-02).

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 What Makes a Shape | OK (build balls preset: known open item) | OK | OK | **Weak** (no side count-along in any help; trap step's wrong tap changes nothing) | **Weak** (same) | **Weak** (Test Q7 names a missing shape) | **Weak** ("Is that right?" typed answer already on screen) | Unverified |
| 2 Build Shapes | **Weak** (compose is never practiced, 2D or 3D) | OK | **Weak** (CFU "same rectangle, 2 ways" has no Practice step) | OK | OK | **Weak** (square/rectangle true answers marked wrong) | OK | Unverified |
| 3 Halves and Fourths | Strong | Strong | OK | OK | OK | Strong | OK | Unverified |

---

## 4. All findings

### Unit 1: What Makes a Shape

**C1-01 · Blocker · Layer 6 · Unit 1 Test Q7 asks for a shape that is not in the picture (12.3% of sittings; also in the Module Test).**
- *Who it hurts:* every student who gets it, even one who knows the unit perfectly, at Unit 1 Test Q7 or Module Test Q4. The Module Test passes at 14 of 15, so this one question can cost a pass.
- *Evidence:*
  - `sortPieces` (`DefiningAttributesTest.tsx:238–258`): in a triangle sort with only one odd shape, the odd slot is drawn as an open or bent triangle (`firstKind = tri && !twoOdd ? nearMiss : otherKind`, `:251`).
  - It still returns `otherKind`, the shape that was NOT drawn.
  - `sortOddOneOutQuestion` then builds its prompt from that shape (`:292`): "Which one is a circle?" over five triangles. The "right" answer is the bent or open triangle, and the explain says "Shape B is a circle."
  - Simulation, 20,000 runs: 12.3%.
  - Screenshot: `scratchpad/mg4r1/render.png`, top row. The question is "Which one is a circle?", the shapes are A–E, all triangles, and B is bent.
- *Where:* Unit 1 → Test → Q7, or Module Test Q4. You see it when the five shapes are all triangles.
- *Fix:* give `sortPieces` a flag so Q7 always draws `otherKind` at `otherAt`. Q7 should never use the "one open or bent triangle" case; Q6 keeps it, since it only counts. Re-run the check: in every sitting, the shape the prompt names appears exactly once.

**C1-02 · Major · Layers 7/3 · "Is that right?": the typed count (step 2) is already on screen in 50% of problems.**
- *Who it hurts:* the guesser.
  - Step 1 is Yes/No, so it can be guessed.
  - Step 2, "How many straight sides does it have?", is the kind's only typed step. In half the problems its answer is already printed: in Sam's claim, or in step 1's explanation, which stays on screen under the finished step (`StepProblem.tsx:579–591`).
- *Evidence:*
  - Claims and reasons are in `DefiningAttributes.tsx:461–473`.
  - "This is a square. It has 4 sides, all the same." → asks 4.
  - "This is a triangle. It has 3 sides." → asks 3.
  - The step-1 explain "Yes. It has 3 straight sides. Turned, it is still a triangle." → asks 3.
  - "It is round. It has no straight sides." → asks 0.
  - Simulation: the number is readable in the story or the step-1 explain in 50.2% of problems, and in the story alone in 20.0%. Five of the ten claims always leak it.
  - Builder rule: "A finished step's … `explain` … must not state a later step's answer", and "a typed step that only copies a number already on screen does not count".
- *Where:* Unit 1 → Practice → "Is that right?". Answer step 1, then read the line under it.
- *Fix:*
  - Take side counts out of every `why` used as step 1's `explain`. Example: "Turning does not change it. It is still a triangle."
  - Keep the counts for the wrap-up.
  - For the two claims that state a count in Sam's words, drop the number from the claim ("This is a square. All its sides are the same.").
  - Or, for those two claims only, ask a different typed question.

**C1-03 · Major · Layers 4/5 · Unit 1's main skill, counting straight sides, is never shown in the picture when a student is stuck.**
- *Who it hurts:* the first-timer who can't count around a turned shape.
  - They hear "1, 2, 3, 4. 4 straight sides." but nothing on the shape lights or gets a number.
  - On the trap step, a wrong tap leaves the picture exactly as it was.
- *Evidence:*
  - **CFU Q1** (turned rectangle): `picture={() => …}` ignores the mode (`DefiningAttributes.tsx:120–124`). The show-it after the 2nd miss is the same still picture under "1, 2, 3, 4."
  - **Practice "What makes it?" step 1:** Show me only adds a text label under the shape ("3 sides", "4 same sides"; `:409`). Nothing counts along the sides.
  - **"Is that right?" step 1** is a Yes/No, so it can never reach Show me. Its label appears only on Show me (`:487`), so the first wrong tap changes nothing in the picture. Builder rule: "A missed two-button question must teach … Its first wrong tap must change the picture."
  - **Sort:** a miss labels each shape ("3 sides", "not closed"), which is good. But the count is never acted out.
  - **Contrast:** Explore's `StillTrianglePlayer` lights and numbers each side, one per second. The Build step's Show me does a stick count-along (`BuiltShape countAlong`). The model exists; the help just doesn't use it.
- *Fix:*
  - Give `ShapeTile` / `OddShape` a `countSides` mode: each straight side lights orange with its number, one per second, using `useCountAlong` from `shared/anim/shapeCountAlong`. A bent side gets a dashed "not straight" mark; a gap gets a ring.
  - Use it in three places:
    - (a) the CFU Q1 picture when `m === "show"`;
    - (b) Practice "What makes it?" step 1 and "Is that right?" step 2, on Show me, with `showMeHoldMs: countAlongMs(n)`;
    - (c) "Is that right?" step 1, on `pointing(help, 0)`, so the wrong tap changes the picture.

**C1-04 · Minor · Layer 7 · The build kind's typed step repeats a number from its own prompt.**
- *Evidence:*
  - The step 1 prompt stays on screen: "Build a shape. It has 3 straight sides." / "… 4 sides, all the same." (`DefiningAttributes.tsx:589–594`).
  - Step 2 then asks "How many sticks did you use?" (`:669–676`).
  - So the number is printed in 67% of problems, and implied by "2 long sides and 2 short sides" in the rest.
  - Combined with the balls already on the corners (open item C2-40), a clean solve shows little.
- *Fix:* make step 2 a name pick: "What shape did you build? A triangle / A square / A rectangle", with buttons in random order. It links the sides to the name, which is the 1.G.1 idea, and the prompt doesn't give it away. The build itself stays the "produce it" step.

**C1-05 · Minor · Layer 7 (honest stars) · The "Your path" line promises a star for each solve with no help.**
- *Evidence:*
  - `MG4_ShapesAndFractionsIntroLab.tsx:115` says "Solve each kind of problem with no help. You get a star."
  - In fact stars need 2 clean solves per kind, and only in Mixed. A first clean solve often lights no star.
- *Fix:* use the K–1 line MK1 uses: "Solve each kind of problem 2 times by yourself to fill in your stars. Only Mixed problems count."

### Unit 2: Build Shapes

**C1-06 · Major · Layers 1/3 · 1.G.2 "compose" is never done in Practice, for flat shapes or solids.**
- *Who it hurts:* every student. They can earn all 5 stars without ever putting two shapes together.
- *Evidence:*
  - The plan's first two buckets are "Compose a named target composite from 2D pieces …" (`plan.md:26–27`), and the 3D bucket is "Compose a simple 3D composite".
  - The four Practice kinds (`ComposingShapes.tsx:655–660`) all start from a finished shape:
    - "What shape are the parts?"
    - "Which two shapes make this house?"
    - "Can these 2 shapes make it?"
    - "Which solid is on top?"
  - Composing happens only in the Explore sandbox, which nothing checks for stars.
  - Builder rule: "Standards' verbs are done, not just recognized … at least one Practice step makes the student build it."
- *Fix:*
  - Turn `ComposeSandbox`'s tap-a-shape, tap-a-box builder into a `customStep`. Use it as step 1 of "Mixed pieces" and "Same pieces": "Make a house. Tap a shape, then a box."
    - The target outline is drawn with no inside lines.
    - A wrong pair gets "Not yet."
    - On a miss, the outline shows its inside line.
  - Keep the typed step (outside sides / how many parts).
  - For Towers, add a build step: tap the bottom solid, then the top one, to match a pictured tower. Keep the typed count.
  - The "which shapes make it" questions stay in "Can they make it?" and the Test.

**C1-07 · Major · Layer 3 · The CFU's planned trap, "the same shape can be made 2 ways", has no Practice step, but the Test asks it.**
- *Evidence:*
  - The plan requires this CFU trap (`plan.md:30`).
  - The CFU asks it (Q3 follow-up, "Is it the same rectangle?", `ComposingShapes.tsx:124–143`).
  - Unit 2 Test Q6 (`ComposingShapesTest.tsx:170–196`) and Module Test Q9 ask it too.
  - No Practice kind ever shows two made shapes side by side.
  - Builder rule: "Each idea or trap the CFU checks must ALSO appear as a Practice bucket."
- *Fix:* add a Practice kind "2 ways" (bucket `two-ways`, added to `requiredBuckets`):
  - two made shapes side by side, the same outline with different inside lines, or a different outline in about 1 of 3;
  - step 1: "Is it the same rectangle?" Yes/No;
  - step 2, typed: "How many triangles make the second one?"
  - On a miss, lay one outline over the other (as `TwoWaysPlayer` does).

**C1-08 · Major · Layer 6 · Unit 2 marks true answers wrong when a square is also a rectangle (the lab's own C1-06 rule).**
- *Who it hurts:* the student who learned Unit 1's lesson that a square counts as a rectangle. They pick a true answer and are told it's wrong, on the Test too.
- *Evidence (simulation, 20,000 runs):*
  - **Practice "Mixed pieces", step 1 (28%):** "A rectangle and a triangle" is marked wrong for the house, which is made of a square and a triangle. "2 rectangles" is marked wrong for the square-plus-rectangle shape (`ComposingShapes.tsx:487–490`).
  - **Unit 2 Test Q3 (28%):** the same cases (`ComposingShapesTest.tsx:86–105`).
  - **Unit 2 Test Q1 and Module Test Q6 (14%):** "2 rectangles" or "A square and a rectangle" is marked wrong for a rectangle made of 2 squares (`:40–60`).
  - Practice "Same pieces" already avoids this ("A square is a rectangle too, so 'Rectangles' is never a wrong choice for squares", `ComposingShapes.tsx:433`). The other choice lists didn't get the same filter.
  - **Unit 2 Test Q4** ("Are the 2 parts the same shape?") answers "No" for a square and a rectangle. That is arguable under the same rule.
- *Fix:*
  - In `differentComboProblem`, `distinctLabels` and `sameRepeatedPiecesQuestion`, drop any wrong label you get from the right one by changing "square" to "rectangle" (and "2 squares" to "2 rectangles", "A square and a rectangle").
  - Leave `rect-from-square-rectangle` out of Test Q4's pool.
  - Add to the generator check: no wrong choice may be true when a square counts as a rectangle (target 0).

**C1-09 · Minor · Layers 3/4 · "How many of these parts make a half circle?" isn't taught in Unit 2, and its Show me counts "1, 2" over parts numbered 4 and 1.**
- *Evidence:*
  - `quarterPartsProblem` step 2 (`ComposingShapes.tsx:472–479`).
  - The Explore "Half circles" tab shows 2 half circles make a circle, and 4 parts make a circle, but never 2 parts making a half (`MovingPictures.tsx:588–650`).
  - On Show me, the parts are numbered clockwise from the top right (1 top right, 2 bottom right, 3 bottom left, 4 top left), so the top half reads "4" and "1".
  - Nothing rings the top half (`render.png`, middle).
  - The hint says "Look at the top half."
- *Fix:*
  - In `HalfCirclesPlayer`, after "4 of these parts make a circle", add one step: the top two parts are ringed, with the line "2 of these parts make a half circle."
  - On `pointing(help, 1)`, ring the top half. On Show me, number only its 2 parts, 1 and 2.

**C1-10 · Minor · Layer 3 (CFU points to Explore) · CFU Q1's "Look here", and now the extra-tab tour, play the same house ending on "5 outside sides."**
- *Evidence:*
  - CFU Q1 asks the outside sides of the square-and-triangle house (answer 5; `ComposingShapes.tsx:74–90`).
  - Its Look here goes to the house tab, which counts the same house 1…5 and ends "5 outside sides." (`MovingPictures.tsx:503–571`, `ComposingShapes.tsx:214–223`).
  - The new tour also plays that tab, with its voice, before most students open the Check.
  - Builder rule: no spot a CFU points to may show that CFU's answer.
- *Fix (one of):*
  - (a) Point Q1's Look here at the "2 ways" picture's outside count of the rectangle (`outsideCount`, 4 sides), which teaches "only the outside" without the house's number.
  - (b) Make the CFU question a different made shape, for example the square-and-rectangle shape, where the inside line is the trap and the answer is 4.

**C1-11 · Minor · Layer 7 · "Mixed pieces": in 43% of problems the answer is the only button naming two different shapes.**
- *Evidence:*
  - The kind's title is "Mixed pieces", and its story says "2 shapes make it".
  - Distractors are drawn from all two-piece labels (`ComposingShapes.tsx:487–490`). In 43.4% both are "2 X" labels, so the student can answer without looking at which shapes they are.
  - The Unit 2 Test Q3 rate is the same (43.4%), even without the title.
- *Fix:* always include one other two-different-shapes label among the distractors. There are three: square + triangle, rectangle + triangle, square + rectangle. After C1-08's filter, pick the one that is false.

**C1-12 · Minor · Layer 7 · Unit 2 Test Q8 and Q9 show the same tower in about 1 sitting in 6.**
- *Evidence:*
  - Both pick from 2 bottoms × 3 tops (`ComposingShapesTest.tsx:232–280`).
  - When the towers match, Q8's answer ("A cone is on top") is half of Q9's ("A cube and a cone").
- *Fix:* Q9 avoids the tower Q8 drew in the sitting, using the same `usedThisSitting` pattern as Q4/Q5.

**C1-13 · Polish · Layer 1 · Two small parts of 1.G.2 are not covered (for awareness).**
- The official 1.G.2 also lists right rectangular prisms, and "compose new shapes from the composite shape" (build on a made shape).
- Neither appears. Trapezoids are left out on purpose (round 1 decision 3), so I'm not flagging that.
- *Needs the user's decision:*
  - (a) Leave as is.
  - (b) Add a box (prism) to the solids.
  - (c) In the new build step (C1-06), add a third shape to a made shape once, for example a triangle on the 2-square rectangle.

### Unit 3: Halves and Fourths

**C1-14 · Minor · Layer 3 · CFU Q3 ("This square has equal parts. How many parts?", 4 triangles) points to the halves example.**
- *Evidence:*
  - `look={LOOK.match}` (`PartitioningShapes.tsx:137`). It plays the 2-part square "put one part on the other".
  - The 4-part cut is taught in the "More parts" tab ("Cut this one into 4. 4 equal parts.", step 3).
  - The X-shaped cut into 4 triangles never appears in the Watch pictures; it only shows in the sandbox if the student picks Square, Same size, "4 triangles".
- *Fix:*
  - Add `LOOK.four = { target: "u3-smaller-four", say: "Look here. Count the parts." }` as a `moreSpots` entry on the "More parts" example with `lookFrom: 3`, and use it for Q3.
  - Optionally, start the sandbox on Square + "4 triangles" only when a Look here asks for it.

**C1-15 · Minor · Layer 4 · "Try one like it" on "Equal parts" always has the same answers as the problem just shown.**
- *Evidence:*
  - A helped "Equal parts" problem owes a retry in the same bucket (`retryDebt.debtItem` → `make(bucket)`).
  - `equalProblem(false)` always answers 2 and "A half"; `equalProblem(true)` always answers 4 and "A fourth" (`PartitioningShapes.tsx:317–353, 489`).
  - `makeUnlike` only switches circle and square.
  - So a student who just heard Show me say "2 … A half" passes the retry by repeating it.
- *Fix:* add a step whose answer changes inside a bucket. For example, step 1: "Tap the one with halves." Show two shapes, one cut equally and one not, at random positions. Then the typed count and the name. The same step works for fourths.

**C1-16 · Minor · Layer 3 · Unit 3 Test Q7 ("Two squares. Each one has 4 parts. Are both cut into fourths?") has no Practice twin.**
- *Evidence:*
  - `fourthsPatternVarietyQuestion` (`PartitioningShapesTest.tsx:183–206`) is also in the Module Test.
  - Practice shows the plus and X cuts only one at a time ("Equal parts"), and never asks the student to compare two cuts.
- *Fix:* in "Same size?" (fourths), sometimes show two squares, the plus cut and the X cut, or one off-center. Ask "Are both fourths?", using the same two buttons as the Test.

### Units 2 and 3 (shared help pictures)

**C1-17 · Minor · Layer 4 · Count-along Show me lines are spoken one number at a time, but the picture puts all the numbers up at once.**
- *Evidence:*
  - `CompositeShape` `numbered` and `outside` (`CompositeShape.tsx:300–325`) and `ShapePartition` `numbered` (`ShapePartition.tsx`, end) draw every number instantly.
  - Show me says "Count the outside sides: 1, 2, 3, 4, 5." Builder rule: about 1 second per item, with "Got it" held until it has played.
  - Unit 3 "How many fourths make the whole?" says "Count the fourths: 1, 2, 3, 4." while the picture only rings one fourth and one half (`PartitioningShapes.tsx:440, 457`).
- *Fix:*
  - Drive the numbers with `useCountAlong(active, n)` and add `showMeHoldMs: countAlongMs(n)` to these steps.
  - For "make the whole", number the 4 fourths (or 2 halves) one by one.

**C1-18 · Minor · Layer 4 · Two more two-button steps whose first wrong tap leaves the picture unchanged.**
- *Evidence:*
  - **Unit 2 "Can they make it?" step 1:** the outline stays solid with no inside line until the step is done (`ComposingShapes.tsx:557`; `noInside={done < 1 && !showingMe(help, 0)}`, and Show me can't happen on a 2-button step).
  - **Unit 3 "Equal parts" step 2** ("Is each part a half or a fourth?"): nothing changes.
- *Fix:*
  - On `pointing(help, 0)`, draw the made shape's inside line dashed, with its two parts lightly numbered. That teaches; the answer was already decided by the wrong tap.
  - In Unit 3, ring one part and show "1 of 2" or "1 of 4".

---

## 5. Persona walkthrough highlights

- **The guesser, Unit 1 Practice "Is that right?":**
  - Taps "No" without looking. It's right, and the line under it reads "No. It still has 3 straight sides. Turning does not change it."
  - Step 2 asks "How many straight sides?" They type the 3 from the line above.
  - Result: a clean solve, and stars, without ever counting a side (C1-02).
- **The first-timer, Unit 1 Check Q1 (turned rectangle):**
  - Types 3, then 5, and gets "Look here", which plays the triangle turning in Explore.
  - Types 2 and hears "1, 2, 3, 4. 4 straight sides." The rectangle on screen doesn't change.
  - Types 4 because the voice said it, not because they saw four sides (C1-03).
- **A careful 2nd grader, Unit 2 Test Q1:**
  - Sees a long rectangle made of 2 squares. The buttons are "2 squares", "2 rectangles", "2 triangles".
  - Remembers Unit 1 never calling a square "not a rectangle". Hesitates and picks "2 rectangles", which is marked wrong (C1-08).
- **Any student, Unit 1 Test Q7:** "Which one is a circle?" over five triangles, one of them with a bent side. There is no right answer to find (C1-01).

## 6. What's working well

- **The new extra-tab tour fixes an old gap.**
  - "Not closed" (Unit 1), "More parts / 2 fourths cover a half / quarters" (Unit 3), and the house / half circles / tower (Unit 2) now play once with their voice after the pair.
  - So first-timers see these ideas without finding a tab (round 3's C3-55 worry).
  - It stops the moment the student taps into the Check, and the height hold keeps the Check from jumping.
- **Unit 3 is the strongest unit.**
  - Halves are shown by laying one part on the other.
  - Not-halves have the extra part ringed.
  - "2 fourths cover a half" is acted out.
  - Same/not-same answers are balanced at 1/3 Yes, and the same two buttons appear in every case.
  - Test repeats are designed out.
- **"Try one like it" is complete:**
  - `onRetrySame`;
  - an owed retry locks the type switch and turns "New problem" into "Try one like it";
  - the debt survives leaving the unit or reloading (`useRetryDebts`);
  - returning to Practice never re-shows a helped problem fresh;
  - and now the retry is never the same problem (`makeUnlike`).
- **The CFU follows the K–1 design in every unit:**
  - one question at a time;
  - 2 of 4 questions typed in each unit;
  - every part has a Look here;
  - each two-button question has a twin;
  - follow-up steps sit on the right and now start at their "ask" picture.
- **The stick builder accepts any closed 3-stick triangle** and gives a true reason for a closed wrong shape.
- **Answer splits are balanced** in almost every step (simulation): no Practice step's most common answer is above 75%, and the Module Test had 0 repeated questions in 20,000 sittings.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. **The prompt names what is drawn** (from MG4 Unit 1 Test Q7; all grades): "When a generator swaps one drawn item for another (a near-miss, a fallback), it rebuilds the prompt and answer from what is actually drawn. The brute-force check asserts that the item a 'Which one is a ___?' prompt names appears exactly once in the picture (target 0 failures)."
2. **One category rule, every choice list** (from MG4 Unit 2; all grades): "When a lab decides how two categories relate (a square counts as a rectangle; a whole number is a fraction), apply it to every wrong choice in every unit and Test. The brute-force check flags any wrong choice that becomes true under that rule (target 0)."
3. **The show-it acts out its own line** (from MG4 Unit 1 CFU Q1; K–5): "A `TypeCheck` / `PickCheck` picture whose `showText` counts or points ('1, 2, 3, 4') must branch on mode 'show' and act it out in the picture, one item per second. A picture function that ignores its mode is a finding."
4. **The check for leaked answers covers typed steps after a choice** (from MG4 Unit 1 "Is that right?"; all grades): "The generator simulation also checks that no later typed step's answer appears as a numeral or number word in the story, in a story character's claim, or in any earlier step's `explain` (target 0)."

## 8. What I could not check

- **No live-app browser pass** (there's no Playwright here, and the lab needs a login). Not seen at 820 × 1180, 1180 × 820 or 1366 × 768:
  - number pad placement;
  - Test screens;
  - pair columns at about 300 px;
  - the Unit 2 tour's height hold;
  - the tap-to-place sandbox on touch.

  I only checked static renders of three diagrams (`scratchpad/mg4r1/render.png`).
- **Real iPad speech:** the voice timing of the tour and of the KCheck show-its.
- **Real students:** whether a K student can follow the 5-example Unit 2 Watch (about 90 s spoken; already listed as open).
- **The open item C2-40** (balls preset on the corners) is unchanged and still needs Mr. Lee's decision.
