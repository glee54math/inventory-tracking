# MG4 Shapes and Fractions: Explore animations + Check rebuild, curriculum review round 2

- **Lab:** MG4 Shapes and Fractions Intro (`MG4/MG4_ShapesAndFractionsIntroLab.tsx` + `ShapesAndFractionsIntroLab/`)
- **Round:** 2 (re-review of the round-1 fixes in `anim-round-1-fixes.md`, against `anim-round-1-merged.md`)
- **Date:** 2026-12-02. Mr. Lee is away, so the 6 decisions in the merged list are still waiting for his OK. I judged the fixes against those decisions as written.
- **Grade band assessed:** K–1 (1st-grade first-timers and behind 2nd graders, iPad, audio-first, early-learner shell)
- **Standards:** 1.G.1, 1.G.2, 1.G.3, using the official CA CCSS wording and the approved plan (`_planning/Grade-1/ShapesAndFractionsIntroLab/plan.md`).
- **How I checked:**
  - I read every changed unit, Test, diagram and shared file.
  - I rebuilt and ran the fixer's generator script (`mg4sim2.tsx`: the real generators, rendered to markup, 1,000 draws per kind) and worked out the Test overlaps by hand.
  - `npx tsc --noEmit -p tsconfig.app.json` exits 0.
  - Not done: no browser, screenshots or speech (see section 8).

## 0. Status of last round's fixes

| ID | What | Status |
|---|---|---|
| C1-01 | Every Test question has a picture | **Fixed.** U1 Q10, U2 Q6, U2 Q7 and U3 Q9 all draw a picture. U2 Q7 has a new problem: see C2-38. |
| C1-02 | Numbers shown only on Show me / "show" | **Fixed.** A miss only thickens lines or rings parts. |
| C1-03 | One typed question per unit in the Module Test | **Fixed.** Sort count, outside sides, and fourths / whole. |
| C1-04 | Neutral screen-reader labels | **Fixed** |
| C1-05 | Shapes cut off by their boxes | **Fixed.** `fitSize` / `TILE_EXTENT`. The simulation finds 0.0% clipped in every Practice kind and every Test question. |
| C1-06 | A square marked "not a rectangle" | **Fixed.** No rectangle sort has a square as the odd one. "Which one has 2 long sides and 2 short sides?" replaces "Which one is a rectangle?". |
| C1-07 | Unit 1 Practice kinds have no typed step and fixed answers | **Fixed, but caused a new problem.** Both kinds now have a typed side count, and the answers vary. But the circle "near miss" is an oval, and the help says something false about it (C2-35). |
| C1-08 | 1.G.1 "build" | **Partly fixed.** There is now a real stick build. It is MK4's kindergarten task word for word, though: the clay balls already sit on the corners, so the student never chooses an attribute (C2-40). |
| C1-09 | "Closed" never practiced or tested | **Practice fixed. Test partly fixed:** an open triangle reaches the Test in only about 1 sitting in 4 (C2-44). |
| C1-10 | Prompts that name the answer | **Fixed** |
| C1-11 | Square and rectangle help labels | **Fixed.** The labels are "4 same sides" and "2 long, 2 short". |
| C1-12 | Unit 1 Test Q4 had two right answers | **Fixed.** It now asks "can change one thing". |
| C1-13 | Clipped "make it big" triangle | **Fixed.** The picture is now 210 high. |
| C1-14 | Pink called red | **Fixed.** `RED` is #d64545. |
| C1-15 | CFU Q3 first miss lit the answer | **Fixed** |
| C1-16 | Unit 2 has no typed step | **Fixed.** "How many ___ make it?" and "How many outside sides?". (Towers still have none: C2-41.) |
| C1-17 | Unit 2 step 2 always the same, or given by step 1 | **Fixed** |
| C1-18 | "Same shape, 2 ways" never shown | **Fixed.** `TwoWaysPlayer` draws one 140 × 70 outline (2 squares, then 2 triangles). Look here starts at the second half. A small Polish point: C2-48. |
| C1-19 | The house "square" was a rectangle | **Fixed.** The house's square has equal sides (`bodyW = bodyH`). |
| C1-20 | The Unit 2 Test repeated a question | **Fixed, but caused a new problem.** No question repeats exactly, but Q4 and Q5 reuse Q1's or Q3's picture in about 29% of sittings, and Q1's answer gives theirs away (C2-43). |
| C1-21 | Tower picture doesn't react to a miss | **Fixed.** A miss rings the top solid. Show me writes "top" and "bottom". |
| C1-22 | Towers stacked on a cone or a sphere | **Fixed.** The bottom is always a cube or a cylinder. |
| C1-23 | CFU Q4 tower was the Explore tower | **Fixed.** It is now a cube with a cone on top. |
| C1-24 | Mixed piece labels | **Fixed** |
| C1-25 | Drag may not work on iPad | **Fixed in code.** You can now tap a shape and then tap a box. Not checked on a real iPad. |
| C1-26 | Broken circle "not fourths" pictures | **Fixed.** The wedges are [a, b, a, rest]. The smallest part is 0.10, the last part is 0.24–0.50, and they always add to 1. |
| C1-27 | "Same size?" asked one thing twice; compare always "A half" | **Fixed, but caused a new problem.** The new typed count's answer is spoken in the story (C2-36). The compare kind is fixed. |
| C1-28 | "Quarter" and "the whole" missing | **Fixed.** Watch: "We also say 4 quarters." Key Idea. Typed "How many halves / fourths make the whole?" in Practice and Test Q9. |
| C1-29 | U3 Test Q7 said its own answer | **Fixed.** An off-center plus cut half the time. |
| C1-30 | The cut was visible before "Cut it" | **Fixed.** The squares stay whole until the cut line draws. |
| C1-31 | Now you try default matched the CFU | **Fixed.** It starts on "4 parts, Not the same". |
| C1-32 | "How uneven" worked backwards | **Fixed.** Now "Move the cut". |
| C1-33 | Stars from the wrong kind of problem | **Fixed** |
| C1-34 | Rectangles cut into halves / fourths | Skipped (Polish). Not re-reported. |

**Totals:** 33 Fix items. Fixed 28 · Partly fixed 2 (C1-08, C1-09) · Fixed but caused a new problem 3 (C1-07, C1-20, C1-27) · Not fixed 0.

**Shared code:** `ComposePlayer`'s new props (`plain`, `outsideCount`, `lastSay`) are off by default. `COMPOSE_RECIPES` is unchanged; the new recipe sits in a separate `EXTRA_RECIPES` list. MK4 imports `StickBuilder` without changes. MK4 Unit 4's `ComposePlayer` and `JoinBuilder` calls behave exactly as before.

## 1. Verdict

**Ready after fixes.** All 3 round-1 Blockers are gone: shapes fit their boxes, a square is never "not a rectangle", and the circle fourths are sound. Every Practice kind except Towers now has a typed step. Five new Majors remain:
- Two come from the fixes themselves: a false help line about an oval, and a typed count that the story already says out loud.
- Unit 3's Test asks the same question twice in most sittings.
- Unit 2 Test Q7 uses "same shape" in a way that contradicts Unit 1.
- The plan's half-circle / quarter-circle part of 1.G.2 is now gone. That one needs Mr. Lee's decision.

## 2. Top 5 changes

1. **Unit 3 "Same size?": take the count out of the story** (C2-36). Change "This circle has 4 parts." to "Look at this circle."
2. **Unit 1 "What makes it?": replace the oval near-miss** (C2-35). The help currently says the oval is not round.
3. **Unit 3 Test Q4 / Q5: use the other count from Q1 / Q2** so halves and fourths are both tested in every sitting (C2-37).
4. **Unit 2 Test Q7: in the "No" case, use a turned shape with a different number of sides,** not the tall house (C2-38).
5. **1.G.2 half-circles / quarter-circles: the minimal fix is one Watch tab plus 2 "Same pieces" shapes** (C2-39). Needs Mr. Lee's decision.

## 3. Scorecard (changed parts)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 What Makes a Shape | OK (the build step is K-level: C2-40) | Strong | OK ("closed" is rare on the Test) | **Weak** (the oval help is false) | Strong (0% clipped) | **Weak** (oval "not round") | Strong (typed step in every kind; answers vary) | Unverified |
| 2 Build Shapes | **Weak** (no half / quarter circles: C2-39) | OK | OK (Watch shows no mixed pieces) | Strong | OK (wrong loose triangle in 1 case) | OK | OK (Towers has no typed step; Test leaks) | Unverified (tap fix is in code) |
| 3 Halves and Fourths | Strong ("whole" and "quarters" now in) | **Weak** (the story says the count) | OK ("2 fourths cover a half" is never drawn) | OK | Strong | Strong | **Weak** (Test duplicates; story gives the count) | Unverified |

## 4. All findings

### Unit 1: What Makes a Shape (1.G.1)

**C2-35 · Major · Layers 4/6 · The help for the circle "near miss" (an oval) is false.** (New problem from C1-07.)
- *Who:* the behind 2nd grader on "What makes it?" with a circle. This happens 1 time in 8 (circle 1/4 × "No" 1/2).
- *Evidence:*
  - `nearMiss("circle")` returns the oval (`DefiningAttributes.tsx:362`).
  - Step 2's Show me is `Look at the sides. ${KIND_RULE.circle} This one is not.`, which reads "Circles are round. They have no straight sides. This one is not." The explain is "No. Circles are round. They have no straight sides." (`:412–413`).
  - The oval IS round with no straight sides, and its help label is "no sides" (`labelOf`, `:347`), the same label the circle shows beside it.
  - So the student hears and sees two matching descriptions and is told "No".
- *Fix (pick one):*
  - (a) Recommended: the circle's "No" case is a shape with straight sides, such as a square or triangle tile. Show me: "It has straight sides. A circle has no straight sides."
  - (b) Keep the oval, but give it its own rule and label ("A circle is round the same all the way around. This one is long and flat.", label "long and flat"). This brings in a new idea that Explore never shows.

**C2-40 · Minor · Layers 1/3 · The new "Build a shape" is MK4's kindergarten task unchanged.** (C1-08 is only partly fixed.)
- *Evidence:*
  - `buildBalls(target)` puts one clay ball on each corner of the named shape, plus one middle ball (`StickBuilder.tsx:16`). The student joins dots that already make the shape, and never picks a number of sides or which corners to use.
  - The prompt and hint text match MK4's `build2D` (`BuildingAndCombiningShapes.tsx:557–559`).
  - MG4 also leaves out MK4's `showMeHoldMs: countAlongMs(n)` on both Show me lines (`DefiningAttributes.tsx:589, 599`). "Got it" may therefore open before the stick count-along has played.
- *Fix:*
  - Add `showMeHoldMs: countAlongMs(n)` (from `shared/anim/shapeCountAlong`) to both steps.
  - Name the shape by its attribute: "Build a shape with 3 straight sides." / "4 straight sides, all the same." (my round-1 option a).
  - Optional, **needs Mr. Lee's decision** (new code): give a 2 × 3 grid of balls and accept any closed shape with the right number of sticks. That way the student decides where the corners go.

**C2-44 · Minor · Layer 3 · "Closed" reaches the Unit 1 Test in only about 1 sitting in 4.** (C1-09 is partly fixed.)
- *Evidence:*
  - An open triangle is in Q6 only when the target is triangle and there are 2 odd ones: 1/4 × 1/2 = 12.5% (`DefiningAttributesTest.tsx:237, 241`).
  - Q3's open-triangle claim is 1 of 8 cases.
  - Together, about 23% of sittings test "closed" at all.
- *Fix:* in Q6, when the target is triangle, always include one open or bent triangle. Or make Q6's target triangle 1 time in 2.

### Unit 2: Build Shapes (1.G.2)

**C2-39 · Major · Layer 1 · Half-circles and quarter-circles were removed, so part of 1.G.2 and of the approved plan is now missing. Needs Mr. Lee's decision.**
- *Evidence:*
  - 1.G.2 lists "rectangles, squares, trapezoids, triangles, half-circles, and quarter-circles".
  - The plan's Unit 2 says "two half-circles making a circle, or two quarter-circles making a half-circle" (`plan.md:27–28`).
  - Decision 3 removed them because the old door question used untaught words (E1-01). The fixer flagged this gap (`anim-round-1-fixes.md` §6). Trapezoids were never in Unit 2 either.
- *Why it matters:* the problem was "untaught", not "in the standard". Teaching the pieces with a picture fixes it, and it also sets up Unit 3's circle halves.
- *Minimal fix (recommended):*
  1. **One Watch tab, "Half circles":** 2 half circles slide together and make a circle. Captions: "A half circle." … "2 half circles make a circle." That is one new `ComposePlayer`-style player, or a simple 2-part version of `CutMatchPlayer` played in reverse. `ShapeTile` already draws `halfCircle` and `quarterCircle`.
  2. **Two new made shapes** in `CompositeShape`: `circle-from-2-half-circles` (same-repeated) and `circle-from-4-quarter-circles` (same-many). Add them to the "Same pieces" pool, so step 1 offers "Half circles" and step 2 is typed (2 or 4). Show the quarter-circle piece by picture and number ("4 of these make a circle") so the word "quarter circle" is not needed.
  3. Add both to the Test pools for Q1 / Q2 automatically (they pull from `COMPOSITE_FAMILY`). Leave them out of the sandbox and "Can they make it?" to keep the change small.
- *Other options:*
  - (b) Accept the gap and note in the plan that 1.G.2's curved pieces are covered only by Unit 3's cut circles.
  - (c) Add only the Watch tab: the idea is shown but never practiced. Not recommended.

**C2-38 · Major · Layers 2/6 · Unit 2 Test Q7 calls a house and a tall house "not the same shape", which contradicts Unit 1.**
- *Who:* the student who learned Unit 1 well. Unit 1 Test Q10 marks two different-size triangles as "the same shape: Yes". Q7's "No" case shows a house beside a turned tall house: both are a 4-sided body plus a triangle roof, 5 outside sides, only taller. Its explain says "Its sides are not the same. It is a new shape." (`ComposingShapesTest.tsx:181–199`).
- *Also:* the fixer noted that the difference is hard to see once the shape is turned, and Practice never shows a turned made shape.
- *Fix:* in the "No" case, make the turned shape one with a different number of outside sides: `rect-from-squares` or `square-from-triangles` (4 sides) against the house (5). Explain: "No. It has 4 outside sides. The house has 5." Keep the "Yes" case (the same house, turned).

**C2-41 · Minor · Layer 7 · "Towers" is still the only Practice kind with no typed step.**
- *Evidence:* two picks (`ComposingShapes.tsx:552–572`). A pure guesser gets a clean solve about 1 time in 6.
- *Fix:* build towers of 2 or 3 solids (the bottom one or two are a cube or cylinder). Add a typed step: "How many solids make this tower?" (2 or 3). Then ask "Which solid is on top?".

**C2-42 · Minor · Layer 5/6 · Two picture-accuracy slips in the new Unit 2 code.**
- (a) "Can they make it?", Yes case for `rect-from-triangles` (about 7% of problems). `LoosePiece` draws an isosceles right triangle (`CompositeShape.tsx:280`). Two of those make a square, not the 2:1 rectangle shown. A careful student could rightly say No.
  - *Fix:* give `LoosePiece` a `"wideTriangle"` (legs 2:1) and use it in that case.
- (b) The sandbox counts any pair listed in `COMPOSITE_PAIR`, but 2 rectangles → "Rectangle" is not listed. The tray's 2:1 rectangles really do make a longer rectangle, yet a student who builds it hears "Not yet".
  - *Fix:* add `rect-from-rectangles` (two 2:1 rectangles end to end) as a same-repeated shape, or accept the pair in `madeWith`.

**C2-43 · Minor · Layer 7 · Unit 2 Test Q4 and Q5 often reuse Q1's or Q3's shape.** (New problem from C1-20.)
- *Evidence:*
  - Q4 and Q5 draw from all 7 two-piece shapes. Q1 draws from the 4 same-piece shapes, Q3 from the 3 mixed ones. So Q4 repeats Q1's or Q3's shape 2/7 ≈ 29% of the time, and Q5 the same. In those sittings Q1's answer ("2 squares") tells you Q4's ("Yes, same") and Q5's.
  - Q6's "No" case is always a 3-square rectangle beside a 2-square one. The rule "a different number of pieces means No" always works.
- *Fix:*
  - Q4: the mixed / same family picked opposite to a per-sitting flag.
  - Q5: shapes outside Q1's and Q3's pools, such as `square-from-rectangles` or `rect-from-square-rectangle`.
  - Q6 "No": `rect-from-square-rectangle` (2 pieces, 3:1) beside the 2:1 rectangle.

**C2-47 · Minor · Layer 3 · No Watch example shows two DIFFERENT shapes joining.**
- *Evidence:* CFU Q1 (house, 5 sides), CFU Q2 (tall house) and the "Mixed pieces" Practice kind all use mixed pieces. The Watch shows only triangles → square and the two-ways rectangle. Q1's and Q2's Look here go to "triangles → square", whose outside count is 4.
- *Fix:* add a Watch tab, "A house": a square and a triangle join, and the 5 outside sides are counted. Point CFU Q1 and Q2's Look here at it.

**C2-48 · Polish · Layer 5.** `TwoWaysPlayer` swaps the squares' rectangle for the triangles' one, so the two are never on screen together. The "same rectangle" is remembered, not seen.
- *Fix:* at the end, keep the squares' rectangle small and faded beside the triangles' one, or fade the squares' inside lines into the triangles' diagonal in place.

**C2-49 · Polish · Layer 1.** 1.G.2's solids are cubes, right rectangular prisms, cones and cylinders. Spheres are on top in Practice, the Test and the CFU twin.
- *Fix:* drop the sphere as a top, or keep it as harmless.

### Unit 3: Halves and Fourths (1.G.3)

**C2-36 · Major · Layers 2/7 · "Same size?": the story says the answer to the new typed count.** (New problem from C1-27.)
- *Who:* the non-reader. The voice says "This circle has 4 parts." and then asks "How many parts?" The title "Are they fourths?" also gives it away.
- *Evidence:* `unequalProblem` story `This ${shape} has ${n} parts.` and title `Are they ${name}?` (`PartitioningShapes.tsx:366, 369`).
- *Effect:* the only work left is the Yes / No step, so a guesser gets a clean solve 1 time in 2. This is the problem C1-27 set out to remove.
- *Fix:*
  - Story: "Look at this ${shape}."
  - Title: "Same size?" (the kind's own label).
  - Step 2 prompt stays "Are they ${name}?". The name now comes after the count, which is the trap the plan asks for.

**C2-37 · Major · Layer 7 (rule: no repeated Test questions) · The Unit 3 Test asks the same question twice in most sittings.**
- *Evidence:*
  - Q1 (count) and Q2 (name) now pick halves or fourths 50/50, while Q4 and Q5 are always fourths (`PartitioningShapesTest.tsx:31–137`).
  - When Q1 is fourths, Q1 and Q4 are the same prompt ("The parts are equal. How many parts?") with the same answer, 4. In about 1 in 5 sittings the picture is identical too.
  - When Q2 is fourths, Q2 and Q5 have the same answer, and Q5's prompt even says "4 equal parts."
  - So 3 sittings in 4 have at least one repeat. Half of all sittings never ask for a halves count, and half never ask for a halves name.
  - Q4 and Q5 also have fixed answers (the fixer's §6).
- *Fix (minimal):* Q4 uses the opposite of Q1's count, and Q5 the opposite of Q2's name. `makeQuestions` runs the generators in order, so Q1 / Q2 can set a module-level `lastFour` that Q4 / Q5 read. Change Q5's prompt to "The parts are equal. Is each part a half or a fourth?".
- *Alternative:* put Q1 / Q2 back to halves only and keep Q4 / Q5 fourths only. Every sitting then tests both, with a fixed answer in each slot.

**C2-45 · Minor · Layer 7.** Unit 3 Test Q6 and Q10 are the same question ("This shape has 4 parts. Are they fourths?") with the same picture generator. Q10 only adds a "They are halves." button.
- *Fix:* Q6 squares only, Q10 circles only. Or turn Q10 into the plan's count trap with 2 pictures (4 equal parts vs 4 unequal), asking "Which one has fourths?" with a big button under each picture.

**C2-46 · Minor · Layers 3/4 · "How many fourths cover a half?" is asked, but 2 fourths covering a half is never drawn.**
- *Evidence:*
  - `SmallerPlayer` lays one fourth on a half and rings the uncovered part (`MovingPictures.tsx:150–230`).
  - The Practice Show me says "2 fourths cover all of it", but the picture only rings one part in each shape (`PartitioningShapes.tsx:410–451`).
  - This is asked in 1/3 of compare problems, in Test Q9, and in the Module Test.
- *Fix:*
  - Add one step to `SmallerPlayer`: "Put on one more. 2 fourths cover the half."
  - In the compare kind's Show me for "cover", ring the two fourths that make one half and number them 1, 2.

## 5. Persona walkthrough highlights

- **The first-timer, Unit 3 "Same size?":**
  - The voice says "This square has 4 parts." The pad asks "How many parts?". They type 4, the number they just heard.
  - Then Yes / No: a coin flip for a non-looker. The typed step that was meant to make them count does nothing.
- **The behind 2nd grader, Unit 1 "What makes it?" with a circle:**
  - They type 0 sides (right).
  - An oval appears: "Is it a circle too?" They say Yes.
  - Show me: "Circles are round. They have no straight sides. This one is not.", under an oval labeled "no sides", next to the circle labeled "no sides". They now believe the help is wrong, or that "round" means something they missed.
- **The good Unit 1 student, Unit 2 Test Q7:**
  - They see a house beside a turned tall house: 5 sides and 5 sides, a body and a roof.
  - Unit 1 taught "size and turn do not change the shape", so they answer Yes and are marked wrong.

## 6. What's working well

- **Fit check:** 0.0% clipped across 40 generators × 1,000 draws, including every help rung. `fitSize` is a clean, reusable rule.
- **Typed steps:** Unit 1 and Unit 2 now make the student produce a number in every kind but Towers. "Is that right?" crosses Sam's words with the truth, so his words alone no longer decide it (step 1 is "No" 72% of the time, and step 2 has 4 different answers).
- **"Same rectangle, 2 ways":** it uses one outline for both builds, the outside sides are counted on both, and Look here jumps straight to the triangles. The CFU follow-up shows both rectangles side by side.
- **Unit 3:**
  - The whole is named ("2 halves make the whole square"), and "quarters" comes in once as a second name, as decision 2 asked.
  - The compare kind now varies between bigger and smaller, and its typed step varies between 2 and 4.
  - The circle fourths are geometrically sound.
- **Shared code:** every change is opt-in (MK4 is unaffected). The StickBuilder is imported, not forked.

## 7. Rule gaps (proposed lines for `math-lab-builder.md`; source MG4 anim round 2)

1. **Stories never carry a typed answer (all grades):** "A problem's story and title never state the number a typed step asks for (no 'This circle has 4 parts.' before 'How many parts?'). Check that the story text doesn't contain the answer." (MG4 Unit 3, K–5.)
2. **Near-miss help must be true (K–5):** "A 'No' near-miss must fail the rule the help says. If the help says 'circles are round', the near-miss can't be round." (MG4 Unit 1, K–5.)
3. **Per-sitting variety (all grades):** "When two Test questions test the same skill on the same picture type, let them vary together (one halves, one fourths), so a sitting never asks the same question twice. Check with the sitting simulation." (MG4 Unit 3 Test, all grades.)
4. **One meaning of "same shape" (K–2):** "'Same shape' means the same kind (sides and corners) across the whole lab. To ask about size or stretch, say 'the same rectangle' and show it." (MG4 Units 1–2, K–2.)

## 8. What I could not check

- **The app itself:** nothing seen on screen or heard; no harness or Playwright run. That covers:
  - layout at 820 × 1180;
  - number pad placement;
  - the stick builder at 220 px;
  - the tap-to-place sandbox on real touch;
  - speech;
  - whether the Look here at step 101 lands on the triangles' half in time.
- **Clipping and overlaps:** clipping is checked from the rendered markup (the fixer's script, rebuilt and re-run); the Test overlap rates are worked out by hand.
- **Real students.**

Counts: **Blocker 0 · Major 5 · Minor 8 · Polish 2.** Old fixes: Fixed 28 · Partly fixed 2 · Fixed but caused a new problem 3 · Not fixed 0.
