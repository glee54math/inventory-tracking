# MG4 Shapes and Fractions: Explore animations + Check rebuild, curriculum review round 1

- **Lab:** MG4 Shapes and Fractions Intro (`MG4/MG4_ShapesAndFractionsIntroLab.tsx` + `ShapesAndFractionsIntroLab/`)
- **Round:** 1 (full review of the Step 8 build, `anim-round-0-build.md`)
- **Date:** 2026-12-02 (Mr. Lee away; no mockup approved)
- **Grade band assessed:** K–1 (1st-grade first-timers + behind 2nd graders, iPad, audio-first, early-learner shell)
- **Standards:** 1.G.1, 1.G.2, 1.G.3. Where a finding depends on exact wording I used the official CA CCSS text (the repo reference condenses 1.G.3).
- **Assumed / not done:** no browser run (no harness, no screenshots, no speech). Picture findings come from the drawing code plus a 20,000-draw geometry script (`mg4sim.cjs` in the scratchpad, numbers quoted below). `npx tsc --noEmit -p tsconfig.app.json`: exit 0.

## 1. Verdict

**Ready after fixes.** The new moving pictures, the one-at-a-time Check and the twins are good, but three picture/math bugs that were already in the old lab survived the rewrite. Most Unit 1 shape tiles are drawn too big for their boxes, so corners get cut off in a unit about counting sides and corners. Squares are marked "not a rectangle." And half of the circle "not fourths" pictures are broken. On top of that, 9 of the 13 Practice kinds have no typed step and many have a second step whose answer never changes or is given by the first, so stars can be guessed.

## 2. Top 5 changes

1. **Unit 1 pictures fit their boxes** (C1-05). In 93% of sort problems a shape is clipped by more than 4 px. Size every tile from its turned size.
2. **Fix the two wrong-math generators** (C1-06 square vs rectangle, C1-26 broken circle fourths).
3. **Give every Practice kind a typed step and a second step that changes** (C1-07, C1-16, C1-17, C1-27). Concrete steps are given for each.
4. **Teach and carry the missing ideas:** "same shape, two ways" in Unit 2 Explore (C1-18), "closed" in Unit 1 Practice and Test (C1-09), and "quarter" plus "2 halves / 4 fourths make the whole" in Unit 3 (C1-28).
5. **Help must not print the answer after one miss** (C1-02). Number the parts on Show me, not on the first wrong try.

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 What Makes a Shape | Weak (no build/draw; "closed" not carried) | OK (Test Q10 text-only) | OK | Weak (square/rectangle help says "4 sides" under both) | **Weak** (clipped tiles; pink called red) | **Weak** (square ≠ rectangle; Test Q4 circle) | Weak (3 of 4 kinds no typed step; fixed answers) | OK |
| 2 Build Shapes | OK (no trapezoid composites) | Weak (Test Q6, Q7 text-only) | Weak ("two ways" never shown; Test Q10 never practiced) | OK (numbered pieces); towers picture doesn't react | Weak ("square" in the house is a rectangle) | OK | **Weak** (no typed step in any kind; step 2 fixed or given) | Unverified (drag on iPad) |
| 3 Halves and Fourths | Weak (no "quarter", no "whole as 2 of / 4 of") | OK (Test Q9 text-only) | Strong (Explore → CFU → Practice line up) | Weak (numbers print the count after 1 miss) | Weak (cut already visible; broken circle fourths) | **Weak** (42% bad circle wedges) | Weak (same-size step asked twice; compare always "A half") | OK |

## 4. All findings

### Lab-wide

**C1-01 · Major · Layer 2 · Text-only Yes/No questions on the Tests (K–1 rule: no true/false, picture carries the question).**
- *Who:* the non-reader first-timer on the Test, with no picture to work from.
- *Evidence:*
  - Unit 1 Test Q10, "Two shapes are not the same color. Can they be the same shape?" (`DefiningAttributesTest.tsx:323`, `visual: null`, always Yes).
  - Unit 2 Test Q6, "Can you make the same shape in two ways?" (`ComposingShapesTest.tsx:137`, always Yes; also in the Module Test).
  - Unit 2 Test Q7, "You turn a shape. Is it a new shape?" (`:154`, always No).
  - Unit 3 Test Q9, "Why is a fourth smaller than a half?" (`PartitioningShapesTest.tsx:193`, a 3-sentence pick with no picture).
- *Fix:* give each one a picture and a concrete ask.
  - U1 Q10: two same-kind shapes in different colors, sometimes two different kinds (50/50 by construction). Ask "Are these the same shape?"
  - U2 Q6: the rectangle from 2 squares beside the rectangle from 2 triangles. Ask "Same rectangle?" (Yes), or sometimes a different-size rectangle (No).
  - U2 Q7: a composite and the same composite turned. Ask "What shape is it now?" with 3 buttons.
  - U3 Q9: replace it with a typed question, "How many fourths cover a half?" (2), using the Explore "More parts" picture.

**C1-02 · Major · Layers 4/5 · The help numbers the parts after ONE miss, so the last number is the answer.**
- *Who:* the guesser. Miss once, read the biggest number, type it.
- *Evidence:*
  - Unit 3 Practice "How many equal parts?": `numbered={pointing(help, 0) || …}` (`PartitioningShapes.tsx:306`) puts 1…n on the parts after the first wrong try.
  - Unit 3 CFU Q1 (`:51`), Unit 3 CFU Q3 (`:113`) and Unit 2 CFU Q3 (`ComposingShapes.tsx:175`): `numbered={m !== "ask"}` also numbers on "wrong", the first miss, before the Look here.
  - Builder rule: "no total label or numeral equal to the answer until Show me."
- *Fix:*
  - Practice: `numbered={!!help?.showMe && help.step === 0}`. On the first miss, ring the parts without numbers (`ringAll`) or use `highlight` on each part.
  - CFU: `numbered={m === "show" || m === "done"}`.
- *Choice #3* stays fine once this is fixed.

**C1-03 · Polish · Layer 7.** The Module Test is 15 picks with no typed question. The Unit Tests have 1, 1 and 2 typed questions, and Unit 3's are trivial counts.
- *Fix:* once C1-13 and C1-27 add typed Practice steps, swap one pick per unit in the Module Test for a typed question:
  - Unit 1 sort count;
  - Unit 2 outside sides;
  - Unit 3 "fourths on a half".

**C1-04 · Polish · Layer 8.** Some screen-reader labels give the answer: `ShapePartition` says "cut into 4 unequal parts" (`ShapePartition.tsx:207`) and `SolidTower` names both solids (`SolidIcon.tsx:110`). The voice doesn't read them, but a screen reader does. Unit 1 already fixed this.
- *Fix:* neutral labels ("a circle cut into parts", "a tower of 2 solids").

### Unit 1: What Makes a Shape (1.G.1)

**C1-05 · Blocker · Layer 5 · Shapes are cut off by their own picture box.**
- `ShapeTile`'s `size` is the HALF-size, and many callers draw it bigger than the canvas. A clipped square or rectangle shows the wrong sides and corners, which is the very thing this unit counts.
- *Who:* every persona. "Count the sides" on a shape whose corners are sliced off.
- *Evidence* (script, 20,000 draws; "clipped" = past the edge, "> 4 px" = clearly visible):
  - Practice sort (80 px boxes, size 24–48, `DefiningAttributes.tsx:456,473`): 98% clipped, 93% by more than 4 px. Rectangles 91%, squares 69%.
  - Practice build (90 px, size 28–52): 96% > 4 px.
  - Practice defining / "Is that right?": 18% / 17%.
  - Test Q6 sort (74 px): 97%. Test Q8 build: 99%.
  - Test Q2 big shape: 50%. Q3: 35%. Q4: 25%. Q1: 20%. Q9: 11%.
  - Test Q5's turned square (size 44, 45°, 120 px box) loses 3.5 px off each corner.
- *Fix:*
  - Size every tile from its turned extent: square √2·s, rectangle 1.57·s, trapezoid 1.13·s, triangle 1.03·s, circle s.
  - Keep that extent plus 3 px ≤ the box's half-width/height. For example, sort 80 px boxes: s 12–22 (rectangle ≤ 22). Or enlarge the boxes to 110 px with s 16–30.
  - Do the same for build, the Practice defining / trap boxes and every Test question, and use size 38 in Q5.
  - Add the overflow check to the generator simulation (target 0).

**C1-06 · Blocker · Layer 6 · Squares are marked "NOT a rectangle".**
- The sort picks any other kind as the odd one, so with target rectangle and odd square (8.2% of sorts) "How many are rectangles?" excludes the squares, and "Which one is NOT a rectangle?" wants the square.
- The lab's own rectangle line is "4 straight sides. 4 square corners." (`DefiningAttributes.tsx:23`), which a square meets. This teaches a misconception that 3.G.1 has to undo.
- *Evidence:* `sortProblem` (`DefiningAttributes.tsx:448–449`), Test `sortCountQuestion` / `sortOddOneOutQuestion` (`DefiningAttributesTest.tsx:170–171, 209–210`), and the Module Test.
- *Fix:* when the target is rectangle, never pick square as the odd kind. Target square with an odd rectangle is fine.
- **Needs the user's decision** (one line): should the lab ever say "a square is a special rectangle"? I recommend not at grade 1, but never mark it wrong either.

**C1-07 · Major · Layer 7 · Three of four Practice kinds have no typed step, and their answers follow a pattern.**
- *Who:* the guesser.
- *Evidence:*
  - **"What makes it?"** (`definingProblem`, `:327`): step 1's answer is always the side sentence (the distractors are a color and "this size"). Step 2 is always "Yes. It is still a ___."
  - **"Is that right?"** (`:391`): Sam's words decide it. If he gives a side reason, Sam is right; if he says color or turn, Sam is wrong. The student never has to look. Step 2 "What changes the shape?" is always "Changing the sides or corners." The Test's Q3 has the same keyword shortcut (`DefiningAttributesTest.tsx:104–106`).
  - **"Find the shape"** (`:517`): one 3-button pick, so a guesser gets a clean solve 1 time in 3.
- *Fix:*
  - **"What makes it?":** step 1 typed, "How many straight sides?" (use triangle, square, rectangle and trapezoid). Step 2: "Here is a new shape. Is it a ___ too?" with Yes/No decided first, 50/50. The No cases are near-misses: a stretched rectangle when the kind is square, a bent or open triangle when it is a triangle.
  - **"Is that right?":** cross the reasons with the truth so the words don't decide. Examples:
    - "Not a triangle, it is turned" over a turned triangle (No);
    - "It is a triangle, it is red" over a red open triangle (No);
    - "Not a triangle, it has 4 sides" over a square (Yes);
    - "It is a triangle" over a bent triangle (No).
    Step 2 typed: "How many straight sides?"
  - **"Find the shape":** add a typed step 2, "How many straight sides does it have?"

**C1-08 · Major · Layer 1 · 1.G.1 "build and draw" is not done; the plan's "build or draw" group is a pick.**
- *Evidence:* the plan's Unit 1 group 4 says "draw a shape with 4 sides, all the same length — accept any valid square". `buildProblem` only picks from 4 finished shapes. Builder rule: "Standards' verbs are done, not just recognized."
- **Needs the user's decision.** Options:
  - (a) Move MK4's `StickBuilder` (`MK4/ShapesLab/diagrams/StickBuilder.tsx`) to `shared/anim` and add "Build a shape with 3 straight sides" / "4 straight sides, all the same". It accepts any valid answer.
  - (b) Keep the pick and add C1-07's typed step, and say in the plan that "build" is recognize-only.
- I recommend (a).

**C1-09 · Major · Layer 3 · "Closed" is taught and checked but never practiced or tested.**
- *Evidence:* Explore tab "Not closed" and CFU Q3 (open triangle). No Practice or Test picture is ever open: the sort and Test use only `ShapeTile` kinds, and the trap uses only the bent triangle.
- *Fix:*
  - Use the CFU's `OddShape` (open / bent) in the sort when the target is triangle: 1 of the 5 pieces is an open or bent triangle.
  - Add one Test question: "How many are triangles?" with an open one among them.

**C1-10 · Major · Layer 2 · The question says the answer.**
- *Evidence:*
  - CFU Q1 prompt: "**This rectangle** is turned. How many straight sides…". Its follow-up asks "Is it still a rectangle?" (always Yes) (`DefiningAttributes.tsx:100,117`).
  - Test Q5: "**This square** got bigger and turned. Is it still a square?" (`DefiningAttributesTest.tsx:158`; also in the Module Test).
- *Fix:*
  - CFU Q1: "This shape is turned. How many straight sides?" (4). Follow-up pick: "What shape is it?" Rectangle / Square / Triangle. This is the builder rule's own example: "show the turned square and ask what shape it is."
  - Test Q5: "Shape 2 is turned. What shape is it?" with 3 buttons.

**C1-11 · Major · Layer 4 · Square vs rectangle help doesn't teach.**
- The help labels say "4 sides" under squares, rectangles and trapezoids alike (`SideLabel`, `:321`).
- The sort's Show me says "Squares have 4 straight sides", which is also true of the rectangles next to them.
- The build's Show me says "Find 4 straight sides, 2 long and 2 short" over labels that all read "4 sides".
- *Who:* the behind 2nd grader on a square/rectangle sort (1 in 6 sorts) or a square/rectangle build (2 in 3 builds). Show me leaves them where they started.
- *Fix:*
  - Labels: square "4 same sides", rectangle "2 long, 2 short", trapezoid "4 sides".
  - Show me: name that difference ("Squares have 4 sides, all the same. These have 2 long and 2 short.").

**C1-12 · Major · Layer 6 · Test Q4 has two right answers for a circle.**
- "All 3 are true. Which one does NOT make it a circle?" offers "Its sides are straight." That is false for a circle, so it also does not make it a circle. A student who reasons correctly is marked wrong (1 in 4 draws).
- *Evidence:* `DefiningAttributesTest.tsx:118–136`.
- *Fix:* the 3rd option comes from the kind: circle gets "It is round."; the others keep "Its sides are straight."

**C1-13 · Minor · Layer 5.** The "Make it big" triangle's bottom corner is cut off. After `rotate(50deg) scale(1.12)` around (100, 110), a corner sits at y ≈ 195 in a 190-high picture (`MovingPictures.tsx:294, 298`).
- *Fix:* viewBox `0 0 200 210`, or scale 1.04.

**C1-14 · Minor · Layer 2 (user rule: color words match the picture).** "Make it red" and the CFU's "it is red" triangle are pale pink `#f6c8c8` (`MovingPictures.tsx:272`; CFU `DefiningAttributes.tsx:86,150,191`). That is almost the orange-part color `#fbe3d4`. Practice's "red" is a real red, `SHAPE_COLORS[0]` `#d64545`.
- *Fix:* use `#d64545` everywhere the lab says red (choice #7).

**C1-15 · Minor · Layer 4.** CFU Q3's first miss lights both non-triangles, so "2" is readable right away. Q1's first miss turns the rectangle amber for no reason (`:107, 174`).
- *Fix:* light them on "show" only. Keep the color in Q1.

### Unit 2: Build Shapes (1.G.2)

**C1-16 · Major · Layer 7/3 · No Practice kind has a typed step, and the CFU's typed ideas are never practiced.**
- *Evidence:*
  - All 4 kinds are pick + pick (`ComposingShapes.tsx:422–573`).
  - CFU Q1 (outside sides) and CFU Q3 (count the triangles) have no Practice group.
  - Test Q10 "How many outside sides?" (`ComposingShapesTest.tsx:226`) asks what Practice never practiced (rule: "the Test never asks what Practice didn't").
- *Fix:*
  - Add a typed step "How many outside sides?" to the straight-sided composites (house 5, rectangle 4, square 4).
  - Add a composite "rectangle from 4 triangles" (CFU Q3's picture) to the same-shapes group, with typed "How many triangles?"

**C1-17 · Major · Layer 7 · Step 2 is always the same, or answered by step 1.**
- *Evidence:*
  - "2 different shapes" step 2 "Are the 2 shapes the same?" is always **No** (`:478–486`), and the kind's own label says "2 different shapes" (`:596`).
  - "2 same shapes" step 2 "Each one is…?" (`:445`) is given by step 1's answer chip ("2 squares").
  - "Take it apart" step 2 "Are the 2 parts the same shape?" (`:513`) is also decided by step 1's chip ("2 squares" → Yes). The builder's choice #10 fix moved the problem rather than removing it.
- *Fix:*
  - Replace each step 2 with C1-16's typed outside-sides or count step.
  - Or ask the reverse direction, "Can these 2 shapes make it?", over a pair of pieces with Yes/No decided 50/50 first.
  - Rename the kinds "Same pieces" / "Mixed pieces", or drop the hint in the label.

**C1-18 · Major · Layer 3 · "The same shape, made two ways" is never shown, but the Key Idea, CFU Q3's follow-up and Test Q6 rely on it.**
- *Evidence:*
  - Explore shows triangles → square and squares → rectangle, which are different shapes (`:240–275`).
  - The sandbox builds each target from one recipe only.
  - Key Idea: "You can make the same shape in more than one way." (`:588`).
- *Fix:* make the right-side example one player that plays `squares2ToRectangle`, then `trianglesToRectangle` into the SAME outline (both recipes exist, `shared/anim/ComposeShapes.tsx:63–64`).
  - Captions: "2 squares make a rectangle." … "2 triangles make the same rectangle." "2 ways. Same rectangle."
  - Point CFU Q3's Look here at its second half. It shows 2 triangles, not Q3's 4.

**C1-19 · Major · Layer 5/6 · The "square" in the house is a rectangle.**
- Practice/Test `CompositeShape` draws the body 82.5 × 60 (`CompositeShape.tsx`, house: `bodyW = w*0.55`, `bodyH = h*0.5`). The CFU `HousePicture` is 80 × 70 (`ComposingShapes.tsx:84`).
- Both are named "a square", right after Unit 1 taught that a square's sides are all the same.
- *Fix:* `bodyH = bodyW` in `CompositeShape`, and a 70 × 70 body (50,80 → 120,150) in `HousePicture`. Re-check the 5 numbered sides.

**C1-20 · Major · Layer 7 (rule: no repeated questions) · The Unit 2 Test asks the same question twice.**
- *Evidence* (script):
  - Q5 (take it apart, any shape) has the same picture and answer as Q1 or Q3 in 34% of sittings.
  - Q2 has Q1's picture in 25%, and then Q1's answer "Two squares" gives Q2's "a square".
  - In the Module Test, the decompose question repeats the same-shapes question 16% of the time.
- *Fix:*
  - Shuffle the same-shapes kinds once per sitting and give Q1 and Q2 different ones.
  - Draw Q5 from kinds not used by Q1 or Q3, or use the 4-triangle rectangle.
  - Check with a 100,000-sitting simulation; the target is 0.

**C1-21 · Minor · Layer 4.** The towers Practice picture doesn't change on a miss. `label` only changes the hidden screen-reader text (`ComposingShapes.tsx:548`).
- *Fix:* on a miss, ring the top solid; on Show me, write "top" / "bottom" beside the solids.

**C1-22 · Minor · Layer 6.** Towers stack anything on anything: a cube on a cone's point, anything on a sphere (half of all pairs, in Practice, Test and the sandbox).
- *Fix:* the bottom is a cube or cylinder; the top is any other solid.

**C1-23 · Minor · Layer 3.** CFU Q4's tower (cylinder, cone on top) is the Explore tab's tower, whose caption says "The cone sits on top." The twin is fine.
- *Fix:* make Q4 a cube on the bottom with a cone on top.

**C1-24 · Minor · Layer 8.** Test answer buttons say "Two quarter-circles" / "half-circle" (`COMPOSITE_PIECES_LABEL`, Test Q1, Q3, Q5) while Practice says "2 quarter circles". Builder's "not done" item.
- *Fix:* use the Practice `piecesWord` text in the Test.

**C1-25 · Minor · Layer 8 · Unverified.** The "Now you try" builder uses HTML drag events (`:341, 311`). These may not fire on iPad touch.
- *Fix:* tap a shape, then tap a box (keep drag as well).

### Unit 3: Halves and Fourths (1.G.3)

**C1-26 · Blocker · Layer 5/6 · Circle "4 parts, not the same" pictures are broken.**
- Fractions `[a, b, a, 1 − 2a − b]` with a from 0.12–0.32 and b from 0.42–0.62 make the last wedge zero or negative 42% of the time. The wedges then overlap past a full turn, so the picture shows 3 parts or a stray lens.
- Another 13% make the last wedge a sliver under 6%, which reads as 3 parts.
- *Evidence:* `PartitioningShapes.tsx:336–338`, `PartitioningShapesTest.tsx:124–132, 212–216` (Q6, Q10; Q10 is in the Module Test). Script: 41.8% ≤ 0, 13.0% < 0.06.
- *Fix:* `a = randInt(10, 18)/100`, `b = randInt(30, 40)/100`, parts `[a, b, a, 1 − 2a − b]`, so the last part is 0.24–0.50. Assert every part ≥ 0.1 in the simulation.

**C1-27 · Major · Layer 7 · The "Same size?" kinds ask one thing twice, and the compare kind never changes.**
- *Evidence:*
  - "Same size?" (both kinds): step 2 "Are they halves?" is decided by step 1 "Are the 2 parts the same size?" (`:353–371`). There is no typed step, so a guesser gets a clean solve 1 time in 2.
  - "Halves and fourths": the answer is always "A half", and the "Why?" is always the same sentence (`:410–428`; Test Q8 too).
- *Fix:*
  - "Same size?": step 1 typed "How many parts?" (2 or 4; the count is the trap, as the plan asks), then "Are they halves / fourths?" Yes/No.
  - Compare: ask "Which part is **smaller**?" half the time. Replace "Why?" with a typed step, "How many fourths cover a half?" (2). The "More parts" tab already shows a fourth covering half of a half, and this sets up MG5/MG6.

**C1-28 · Major · Layer 1 · Two parts of 1.G.3 are missing.**
- The official CA CCSS 1.G.3 asks for the words "halves, fourths, **and quarters**", the phrases "half of, fourth of, quarter of", and to "**describe the whole as two of, or four of the shares**."
- "Quarter" was dropped (choice #2). "Whole" appears only as a wrong answer (`:324`).
- *Fix:*
  - Add one caption to `SmallerPlayer`: "A fourth is also called a quarter."
  - Add "2 halves make the whole square." / "4 fourths make the whole." to the cut pictures' last steps.
  - Add a typed Practice step in the equal kinds: "How many halves make the whole?"
  - Add one Test question for each.
- **Needs the user's decision** on whether "quarter" appears as a second name only (recommended) or as an answer.

**C1-29 · Major · Layer 2/7 · Test Q7 says its own answer.** "Two squares. Each one has **4 equal parts**. Are both fourths?" is always Yes (`PartitioningShapesTest.tsx:160`; also in the Module Test). It is the plan's key "fourths can look different" item.
- *Fix:* "Are both cut into fourths?" over a plus cut and an X cut. Make one of them an off-center plus cut 1 time in 2 (answer "Only one").

**C1-30 · Minor · Layer 5 (before → action → after).** The cut is already visible before "Cut it". `CutMatchPlayer` and `SmallerPlayer` draw each part as its own outlined rectangle, so the middle line shows at "A square." / "Two squares." The self-drawing cut line traces over a line that is already there (`MovingPictures.tsx:113–115, 174–186`).
- *Fix:* draw one uncut square outline until the cut step, and the parts only after it.

**C1-31 · Minor · Layer 3.** The "Now you try" default (circle, 2 parts, same size, "2 equal parts. They are halves.", `:219–221, 274`) sits right above CFU Q1 (a circle in 2 equal parts → 2, then "a half").
- *Fix:* default to "4 parts, Not the same". It answers no CFU question and every control still works.

**C1-32 · Minor · Layer 3.** "How uneven" works backwards: 40 is closer to even than 10 (`:267`).
- *Fix:* label it "Where to cut", or show 50 − value.

**C1-33 · Minor · Layer 7 (MG3 round-3 lesson).** The "not halves / not fourths" stars can be earned on a problem whose answer is "Yes, they are halves" (the 1-in-3 same-size case keeps the unequal group). The same is true of Unit 1's "Sam is right" case.
- *Fix:* tag the same-size case with the equal group (`halves-equal` / `fourths-equal`), and the "Sam is right" case with "defining".

**C1-34 · Polish · Layer 1.** 1.G.3 says "circles and rectangles". Only circles and squares are cut.
- *Fix:* add a 2:1 rectangle to `ShapePartition` for halves and fourths.

## 5. Persona walkthrough highlights

- **The guesser, Unit 2 Practice, Mixed:**
  1. "2 different shapes": 1-in-3 pick, then "Are they the same?" is always No.
  2. "Take it apart": the step 1 chip says "2 triangles", so step 2 is Yes.
  3. With no typed step anywhere, two lucky picks per group fill the stars. The Test's typed "outside sides" is the first time they are asked to produce anything.
- **The behind 2nd grader, Unit 1 sort, "How many are rectangles?":**
  - Squares are among the shapes, and several rectangles have their ends cut off by the box.
  - Asks for Show me: "4 sides" under every shape and "Rectangles have 4 straight sides". Still stuck.
  - Types 5 (counting the squares, which is true by the lab's own definition) and is told no.
- **The first-timer, Unit 3 "Are they fourths?" circle:**
  - A broken wedge picture shows 3 visible parts, and the voice says "This circle is cut into 4 parts."
  - The picture and the voice disagree on the very first thing a non-reader checks.

## 6. What's working well

- **Explore pairs teach a real contrast:** halves that match vs a cut that doesn't; still a triangle vs a bent side; the "More parts" tab with the uncovered half ringed. The "lay one part on the other" test is the right 1.G.3 model.
- **CFU:** one question at a time, 2 of 4 typed in every unit, follow-ups on the right, Look here on every part. The twins keep the trap and put the answer on the button tapped wrong (U3 Q2, U1 Q2, U2 Q4).
- **CFU U3 Q2 (22/78 cut) and U1 Q2 (bent side):** they check the plan's misconceptions through a picture, not words.
- **Practice:** pictures switch sides in the compare questions, and Unit 3 / Unit 2 help rings or numbers the parts.
- **Shell:** copied from MG3's reviewed shell (Try one like it, Watch first per student, `recordSolve`, CFU stays open, `lab-early`).
- **Shared moves:** MK4's old `Shape2D`, `ComposeShapes` and `countAlong` files are now one-line re-exports, and MK4's unit imports are unchanged. The moved files differ only in import paths and the newly exported `slotPts`. The other differences in `Shape2D` (orange sides, violet corners) are MK4's own uncommitted Step 6 review changes. tsc passes.

## 7. Rule gaps (proposed lines for `math-lab-builder.md`; source MG4 anim round 1; scope K–5 unless noted)

1. **Fit check (all grades):** "Every picture is drawn inside its box at every size and turn the generator can make: size a turned shape from its turned extent, and add the overflow check to the simulation (target 0). (MG4 Unit 1: 93% of sort problems clipped a corner.)"
2. **Wedge pictures (K–5):** "Generated part sizes always add up to the whole, with every part at least 1/10. Check this in the simulation. (MG4 Unit 3: 42% of circle 'fourths' had a negative part.)"
3. **Help numbers (K–5):** "Numbering parts or items is Show me help (or a CFU's 'show'), never first-miss help, when the question asks 'how many'."
4. **Shape names (K–2):** "A picture named a square has equal sides. A 'not a rectangle' answer is never a square."
5. **Second steps (all grades):** "A follow-up Yes/No whose answer follows from the step before's answer chip counts as the same question. Replace it with a typed step." (MG3 lesson 'no answer always the same' plus this.)

## 8. The builder's 10 "Choices for Mr. Lee", with recommendations

| # | Choice | Recommendation |
|---|---|---|
| 1 | No mockup; all moving pictures are the builder's | **Accept, with fixes** C1-18 (two ways), C1-30 (cut not pre-drawn), C1-13, C1-14 |
| 2 | "part" everywhere; "quarter" dropped | **Accept "part"; bring "quarter" back** as a second name: it is in the standard (C1-28) |
| 3 | Look here on counting questions shows halves (2) | **Accept.** Counting 2 parts is easy; the real problem is that the first miss prints the count (C1-02) |
| 4 | Unit 2 Q1 asks the house's outside sides (5) | **Accept**, but draw a real square (C1-19) and practice outside sides (C1-16) |
| 5 | Unit 1 Q4's Look here goes to "a side bends" | **Accept.** It avoids reading the answer text |
| 6 | Unit 1 CFU uses new outline drawings (bent, open) | **Accept**, and reuse them in Practice and Test for "closed" (C1-09) |
| 7 | "Make it red." | **Accept the words; make the fill a real red** `#d64545` (C1-14) |
| 8 | Plainer unit titles | **Accept** (ids unchanged; as MG3) |
| 9 | Unit 2 Test Q10 typed outside sides | **Accept**, but only with the matching Practice step (C1-16) |
| 10 | Practice step changes so no answer is always the same | **Partly done.** Different-combo step 2 is still always No, the take-apart and same-shapes step 2 are given by step 1, compare is always "A half", and Unit 1 defining step 2 is always Yes (C1-07, C1-17, C1-27) |

## 9. What I could not check

- **The app itself:** nothing seen on screen or heard; no harness or Playwright run. That covers:
  - layout at 820×1180 and 1180×820;
  - where the number pad sits;
  - the pair columns at about 300 px;
  - speech and the voices taking turns;
  - whether the "Look here" timing reaches its caption within 5 s.
- **Clipping:** worked out geometrically, not from screenshots.
- **Drag and drop on a real iPad** (C1-25).
- **Real students.**

Counts: **Blocker 3 · Major 16 · Minor 12 · Polish 3.**
