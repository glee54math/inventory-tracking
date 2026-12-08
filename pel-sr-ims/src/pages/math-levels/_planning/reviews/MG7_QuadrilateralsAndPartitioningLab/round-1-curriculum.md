# MG7 Quadrilaterals & Partitioning: curriculum review, round 1

- **Lab:** MG7 Quadrilaterals & Partitioning (`MG7/MG7_QuadrilateralsAndPartitioningLab.tsx`, `MG7/QuadrilateralsAndPartitioningLab/`)
- **Round:** 1 (full review)
- **Date:** 2026-12-06
- **Reviewer:** curriculum design checker (independent of the English checker)
- **Band assessed:** 2nd–3rd (grade-3 level students of any age, first time with quadrilateral families and equal-area parts). iPad, read-aloud on, iPad keyboard (no number pad, decision 14).
- **Standards:** 3.G.1, 3.G.2. Plan: `_planning/Grade-3/QuadrilateralsAndPartitioningLab/plan.md`. Approved design: `mockup/index.html` + `decisions-2026-12-06.md`. All 16 decisions are Claude's calls because Mr. Lee is away. I judged the build against them and did not reopen them.
- **What I assumed / how I checked:**
  - I read every unit, Test, diagram and tool file, the shell, and the shared `GeoCheck.tsx`, `StepProblem.tsx` and `KCheck.tsx` (PickCheck replay).
  - I bundled the lab's generators with esbuild into a scratch script:
    - 10,000 draws of every Practice group
    - 20,000 sittings of each Unit Test and the Module Test
    - a direct check of every dot-grid shape list
  - I looked at the builder's screenshots.
  - **I did not run my own browser walkthrough.** Everything about the screen comes from code plus the round-0 screenshots (see section 8).
- **Severity tags:** "Fix" means the fixer can do it. **"Lead decides (Mr. Lee away)"** means a trade-off the lead should settle now and record for Mr. Lee.

---

## 1. Verdict

**Ready after fixes.** The design is strong: corner checker, side strip, marks, rings, dot-grid drawing and a real cut tool, with a lot of the standard actually done by the student.

**The single biggest problem:** in many problems the follow-up "How many…?" answer is printed or played just before it is asked. Two places do it:
- the Practice Yes/No explain line ("Yes! It has 4 sides." above "How many sides?")
- the Check's right-answer replay

So the typed step that is meant to prove understanding can be copied.

**One math error** is the Blocker: a dent that points in is counted as a "square corner".

## 2. Top 5 changes

1. **Count only convex corners as square (C1-01).**
   - The dent of the dart in the Unit 2 shape list counts as a square corner today.
   - It shows a square-corner mark, and 25% of "Yes" draws of Unit 2 Test Q2/Q9 grade a correct "0" as wrong.
2. **Stop giving away the follow-up (C1-02, C1-03).**
   - Strip the number from every Yes/No `explain`.
   - End each Check Yes/No show-it before the count its follow-up asks for.
3. **Make the hints usable (C1-05).**
   - Add `hint` frames to every Practice picture plan: the checker laid on corner 1, the strip on side 1, the counts in each part.
   - Today a miss changes nothing in the picture, and the hint tells the student to "lay the corner checker", a tool they don't have.
4. **Teach and practice the real equal-area trap (C1-06, C1-07).**
   - Add near-equal, different-shape "No" cuts to Practice.
   - Stop the Test layout from predicting Yes/No.
   - Fix the "No" stair picture, which splits a part in two 12.7% of the time.
5. **Align "best name" with what Unit 1 teaches (C1-08).**
   - The Test marks "a rectangle" wrong for a square, and it asks a "best name" question that Practice never asks.

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 What Makes a Quadrilateral | Strong | OK | OK | **Weak**: hints name a tool the student can't use; the picture doesn't change on a miss | Strong | OK | **Weak**: explains print the follow-up answer; "Rectangle or not" story predicts No; "best name" marks a true name wrong | OK |
| 2 Draw One That Is None of These | Strong | OK | OK | **Weak**: same hint / picture gap | Strong | **Weak**: the dent counted as a square corner | **Weak**: explains print the follow-up answer | OK |
| 3 Equal Areas and Unit Fractions | OK (the plan's look-alike trap is missing) | Strong | **Weak**: Test "same area? No" kind never taught or practiced | OK | **Weak**: a split part in 12.7% of "No" pictures | OK | **Weak**: Test layout predicts Yes/No | OK |

Standards coverage (standard part → unit → Practice group → Test):

| Standard part | Unit | Practice group | Test question |
|---|---|---|---|
| 3.G.1 shared attributes define a larger category | U1 | The rings; Is every one? | U1 Q6, Q7, Q8; Module Q3, Q5 |
| 3.G.1 rhombuses, rectangles, squares are quadrilaterals | U1 | Is it a quadrilateral?; Rectangle or not (both groups) | U1 Q2–Q4, Q9 |
| 3.G.1 draw quadrilaterals not in those kinds | U2 | Draw one; Find the one; Turned or look-alike | U2 Q4 (draw), Q6; Module Q8 |
| 3.G.2 partition into equal areas | U3 | Cut it; Is it equal? | U3 Q5 (cut), Q3, Q9, Q4, Q10 |
| 3.G.2 each part's area as a unit fraction | U3 | Name the part; Cut it step 2; Work back | U3 Q1, Q2, Q6–Q8 |

No empty cells. The gap is inside 3.G.2's "judge": see C1-06.

## 4. All findings

### Shared across units

**C1-02 · Major · Layer 7 (mastery) · Fix**
- **Problem:** a Practice Yes/No's `explain` stays on screen above the follow-up and states its answer. The typed step, which is meant to be the real work, becomes a copy.
- **Simulation (10,000 draws, share of draws where the step-1 explain contains the step-2 answer):**
  - U1 "Is it a quadrilateral?": 100% ("Yes! It has 4 sides." / "Right! It has 5 sides, not 4.")
  - U1 "Is every one?": 100% (explain = "4 square corners, so a square is a rectangle.")
  - U1 "Rectangle or not": 50% (rectangle and rhombus groups: "all 4 corners are square")
  - U2 "Is it a quadrilateral?": 100%
  - U2 lookAlike: 50%
  - U2 stillKind "No" names the kind ("It is a rectangle"), which gives "4 square corners".
- **Who it hurts:** the procedure-follower and the guesser. A coin-flip Yes/No, then copy the number, gives a clean star about half the time.
- **Evidence:**
  - `AttributesOfQuadrilaterals.tsx:412, 463, 515, 680`
  - `DrawingNonExamples.tsx:388, 441, 483`
  - `StepProblem.tsx:591-593` (a done step shows its explain)
- **Fix:** make the Yes/No explain say only the decision, without the number: "Yes! It is a quadrilateral." / "Right! It is not a quadrilateral." / "Right! Not every rectangle is a square."
  - In `everyProblem`, use a separate short explain for the Yes/No (not `x.f.explain`). Keep `x.f.explain` for the follow-up's own explain.
  - Re-run the no-earlier-giveaway brute force (target 0).

**C1-03 · Major · Layer 3/7 · Lead decides (Mr. Lee away)**
- **Problem:** decision 13 (`PlayShowOnRight`) replays a Yes/No's show-it after a RIGHT tap. The follow-up comes only after the replay ends (`useCompleteWhenSettled`). Each show-it ends on the frame that shows the follow-up's answer:
  - U1 Q1 ends "Count the sides: 1, 2, 3, 4" (follow-up: how many sides = 4)
  - U1 Q2 ends "4 square corners" (follow-up 4)
  - U1 Q3 ends "0 square corners" (follow-up 0)
  - U2 Q1 ends "5 sides"; Q2 "4 square corners"; Q3 "4 sides the same length"
  - U3 Q2 ends with part counts "2, 2, 2, 6", then asks "blue squares?" (2) and "biggest part?" (6)
  - U3 Q3 ends with "8, 8", then asks "squares in each part?" (8)
  - (CFU captions are not spoken, but the frame's caption and count labels are on screen.)
- **Who it hurts:** the guesser. Every Check follow-up after a lucky Yes/No is read off the replay, so the ≥40% typed rule is met on paper only.
- **Evidence:**
  - `KCheck.tsx:331-363`
  - show-its at `AttributesOfQuadrilaterals.tsx:93, 133, 192`; `DrawingNonExamples.tsx:93, 133, 173`; `PartitioningEqualAreas.tsx:120, 166` (all `to: …at.sides/corners/strip/count`)
- **Options:**
  - **(A, recommended)** End each Yes/No `showPicture` on a frame that shows the decision but not the count. For example, a frame where the checker is laid on one corner that doesn't fit, or the two parts' outlines without numbers. Keep the full count only in the follow-up's own show-it.
  - (B) Leave replay on and change the follow-ups to ask something the replay doesn't show.
  - (C) Turn replay off for items that have a typed `then`.
- A fits decision 13 and the "no answer before its step" check.

**C1-05 · Major · Layer 4/5 · Fix**
- **Problem 1:** no Practice picture plan in this lab has a `hint` frame. `geoSteps` falls back to the ask frame, so after a wrong try or "Show hint" the picture is unchanged except for the ring.
- **Problem 2:** the hints tell the student to use a tool they can't use:
  - "Lay the corner checker on each corner. Count where it fits."
  - "Lay the side strip on each side."
  - The checker and strip exist only inside animations.
- **Problem 3:** a wrong Yes/No tap in Practice shows "Not a match" plus the hint and nothing in the picture moves, against the 2026-12-05 checklist "Practice two-button steps teach".
- **Who it hurts:** the first-timer stuck on a turned square, who can't check a corner by eye and gets no picture help until Show me (and a Yes/No never reaches Show me).
- **Evidence:**
  - every `geoSteps([...])` in the 3 unit files (no `hint:` keys)
  - `GeoCheck.tsx:101-111`
  - MG6 Area & Perimeter does this with `hint: f.at.hintKeep` / `f.at.topRow` (`AreaMultiplyingSideLengths.tsx:423, 472`)
- **Fix:**
  - Add a `hint` frame to `quadFrames` / `partsFrames` and use it in each plan:
    - Corners step: the checker laid on corner 1 with its fit/no-fit shown, the same as `OwnShape`'s "wrong" mode in `tools.tsx:381`.
    - Strip step: the strip on side 1 and side 2.
    - Sides step: side 1 lit and numbered.
    - Unit 3: each part's count shown, but not the blue part's count when that count is the answer.
  - Give each Yes/No step a hint frame that acts out the deciding check. That is the show-it, ended before the count (see C1-03).
  - Reword hints to "Watch the corner checker on corner 1. Does it fit the others?"

### Unit 1: What Makes a Quadrilateral

**C1-04 · Major · Layer 7 · Fix**
- **Problem:** in "Rectangle or not" the story depends on the answer. "It looks like a rectangle. Check the corners." appears only on No draws; Yes draws say "Look at the corners." A student who notices the story always taps No on it.
- **Evidence:** `AttributesOfQuadrilaterals.tsx:452`; screenshot `screenshots/u1-practice-Rectangle_or_not-820.png` (a No draw with the "looks like" story).
- **Fix:** use one story for both answers ("Check the corners."), or draw the "looks like" story for 40–60% of Yes draws too.

**C1-08 · Major · Layer 3/6 · Lead decides (Mr. Lee away)**
- **Problem:** "What is the best name for this shape?" appears on U1 Test Q9, U2 Test Q8 and Q10, and Module Q10.
  - Neither "best name" nor "none of these 3" appears anywhere in Explore or Practice (grep: Test files only).
  - For a square, "a rectangle" and "a rhombus" are marked wrong. Those are exactly the true statements Unit 1 teaches ("A square is a rectangle and a rhombus").
  - This breaks the rule that every wrong choice must be false.
  - Practice's only naming pick uses "a rhombus only" / "a rectangle only" (`AttributesOfQuadrilaterals.tsx:540`).
  - U2's version is also asked on unmarked dot grids, including turned squares, a kind Practice never names.
- **Who it hurts:** the student who learned the lesson best. They pick "a rectangle" for a square and lose a Test question.
- **Evidence:** `AttributesOfQuadrilateralsTest.tsx:140-149`; `DrawingNonExamplesTest.tsx:178-186`.
- **Options:**
  - **(A, recommended)** Use the same "only" wording as Practice ("a rectangle only", "a rhombus only", "a square", "none of the 3 kinds"), and add a naming step on the grid to U2's "Turned or look-alike" Practice.
  - (B) Keep "best name". Teach it with one Watch step ("A square is a rectangle too. Its best name is square: it tells the most.") and a Practice step that asks it.

**C1-09 · Minor · Layer 3 (no-picture rule) · Fix**
- **Problem 1:** U1 Test Q6 / Module Q5 ("Rings: Quadrilaterals, Rectangles, Rhombuses. Where does this shape go?") shows only the shape. Practice "The rings" step 2 always shows the rings picture.
- **Problem 2:** U1 Test "every" follow-ups have no picture ("How many square corners does a slanted rhombus have?"). Practice "every" follow-ups always show a shape (only the Yes/No is `wordFirst`).
- **Evidence:** `AttributesOfQuadrilateralsTest.tsx:121-137, 168-179`; `AttributesOfQuadrilaterals.tsx:574-575, 669-670`.
- **Fix:** about half of the rings Practice draws hold the rings picture back until help (`wordFirst`), or the Test shows the empty rings. In `everyProblem`, set `wordFirst` on the follow-up entry too, and word the follow-ups like the Test's.

**C1-10 · Minor · Layer 7 (spreads) · Fix**
- **Problem:** several typed answers are above ~40% of draws:
  - U1 "Is it a quadrilateral?" follow-up: 4 is 50%
  - "Rectangle or not" (rectangle group): 4 is 50%
  - "The rings" step 1: 0 is 54%
  - "Is every one?" follow-ups: 4 is 50%
  - U1 Test Q5 / Module Q4: 0 is 53%
  - (Unit 2 and 3 numbers are under C1-10b.)
- **Fix:**
  - Rings: add the rectangle/square looks (4) and the 2-corner trapezoid more often.
  - Quad follow-up: when Yes, sometimes ask "How many corners?" or count on a dart.
  - Re-run the spread check.

**C1-11 · Minor · Layer 7 (Tests never repeat) · Fix**
- **Problem 1:** U1 Q10 (`sidesQuestion(true)`) is 4 every sitting.
- **Problem 2:** in 25% of sittings Q1 and Q10 are both "How many sides does this shape have? → 4", differing only by picture. The checklist counts a picture-only change as the same question.
- **Fix:**
  - Q1 draws only 3, 5 or 6 sides.
  - Q10 sometimes uses a 5-sided shape with a dent (answer 5), so the "points in" slot varies.

**C1-13 · Minor · Layer 7 · Fix**
- **Problem 1:** every Practice "Is every one?" problem holds exactly one Yes and one No, so the second answer follows from the first.
- **Problem 2:** the Test's No follow-ups name the counterexample ("a slanted rhombus", "a lopsided quadrilateral"), which hints No before part 1 is graded. A Test follow-up must not give away part 1.
- **Evidence:** `AttributesOfQuadrilaterals.tsx:643-654`; `AttributesOfQuadrilateralsTest.tsx:162-165`.
- **Fix:**
  - Draw each question of the pair independently (Yes 50%), so a problem can be Yes/Yes or No/No.
  - Word Test follow-ups so they don't name a counterexample and make sense after either pick. For example, "How many square corners does a shape need to be a rectangle?" (4), or "How many sides of a rhombus are the same length?" (4). Then mix follow-ups whose answer is 2 or 0 into both the Yes and No pools, so the follow-up number doesn't reveal part 1.

**C1-15 · Minor · Layer 6 · Fix**
- **Problem:** in the "Now you try" sort, the wrong-ring reason "Check its corners. They are not square." is false for the trapezoid look whose shift 0.3 + top 0.7 makes 2 square corners.
- **Evidence:** `qp.tsx:196`; `tools.tsx:102`.
- **Fix:** say "Check its corners. Not all 4 are square." Also note that the third `lopsidedQuad` has one corner at 90.2° that counts as square (`qp.tsx:172-176`): either move a point so it has none, or drop "no square corner" from its comment.

### Unit 2: Draw One That Is None of These

**C1-01 · Blocker · Layer 6 (math) · Fix**
- **Problem:** `squareCorners` uses only the dot product, so it counts a 270° dent as a square corner.
  - `NONE[1]` (the dart (0,0)(5,2)(0,4)(2,2)) reports `[false, false, false, true]`, i.e. 1 square corner at the dent (scratch script output).
  - A grade-3 corner checker (or any teacher) says 0: the inside corner there is not a square corner.
  - MiniShape and the "done" pictures draw a square-corner mark at the dent.
- **Where it is used:**
  - Practice: "Find the one" (11% of draws), "Turned or look-alike" Yes (12.5%), "Draw one" when a student draws a dart.
  - Tests: U2 Q2/Q9 Yes follow-up (25% of Yes draws), Q5 No, and the gallery.
  - The Module Test, the same way.
- **Who it hurts:** the student who checks correctly. They are marked wrong and taught a false fact one grade before MG8 names right angles.
- **Evidence:** `qp.tsx:69-75`; `scenes2.tsx:344-349`; `DrawingNonExamplesTest.tsx:46, 81`.
- **Fix:** count a corner as square only when the turn there is convex. The sign of the cross product of the two sides must match the shape's winding. Then re-run the shape-list check and the spread check.

**C1-02, C1-03, C1-05** also apply here (see Shared).

**C1-10b · Minor · Layer 7 (spreads) · Fix**
- **Problem:** typed answers above ~40%:
  - "Find the one" follow-up: 0 is 68%
  - lookAlike: 4 is 50%
  - "Is it a quadrilateral?" follow-up: 4 is 51%
- **Fix:** add `NONE` shapes with 1 or 2 square corners (like `NONE[2]` and `NONE[8]`) so the gallery's count spreads. Under C1-01, the dart's count becomes 0.

**C1-11b · Minor · Layer 7 (Tests never repeat) · Fix**
- **Problem:** Q2 and Q9 are both `leoQuestion`, and Q8 and Q10 are both `nameGridQuestion`, drawn from overlapping lists. In 31% of sittings two questions have the same prompt and answer and differ only by picture.
- **Fix:** split the lists. One leo slot uses TURNED, the other RHOMBI plus NONE. One name slot uses upright pictures, the other turned ones.

**C1-14 · Minor · Layer 4 · Fix**
- **Problem:** in the Unit 2 Check Q4 drawing step, a student who keeps drawing one of the kinds gets the same message and "Start over" forever. There is no "Look here" to "Change a square" and no show-it until the count step. "Every Check step has a Look here."
- **Evidence:** `tools.tsx:427-456`.
- **Fix:** after the 2nd kind drawn, show the Look-here pointer to `LOOK.change`. After the 3rd, play the "Change a square" move on their grid.

**C1-16 · Minor · Layer 6 · Fix**
- **Problem:** "Turned or look-alike", No: "Right! It is a rhombus. It is just turned." The RHOMBI shapes are not turned squares or rectangles, so "just turned" is false for them.
- **Evidence:** `DrawingNonExamples.tsx:441`.
- **Fix:** for a rhombus: "Right! 4 same-length sides: it is a rhombus."

### Unit 3: Equal Areas and Unit Fractions

**C1-06 · Major · Layer 1/3/7 · Fix**
- **Problem:** the plan's bucket 3 asks for "a trap case where similarly-sized-looking regions are NOT equal area".
  - In Explore and Practice every "No" is a set of plainly uneven strips (widths 1/1/2, 1/1/1/3…). Every different-shape cut (stairs, the L wholes) is "Yes".
  - So "different shapes means equal, different widths means not" passes Practice without counting.
  - The Test's `sameAreaQuestion` "No" is a 4×4 stair one square off (9 vs 7). That kind is never in Explore, the Check or Practice.
  - Its layout predicts the answer: every non-square rectangle is Yes, and a 4×4 square is No 80% of the time.
- **Who it hurts:** the procedure-follower, who judges by look, passes Practice, and is surprised on the Test.
- **Evidence:** `PartitioningEqualAreas.tsx:355-366, 482`; `PartitioningEqualAreasTest.tsx:115-131`; U3 Test simulation: Q4/Q10 No → blue 9 in 100% of No draws.
- **Fix:**
  - Add near-equal different-shape No draws to "Is it equal?" (a stair cut one square off, on any rectangle size), at about 25% of draws.
  - Build the Test's No stair from the same sizes as its Yes (2×4, 2×6, 3×4, 4×4) so size doesn't predict the answer.
  - Add one Watch frame (to the "Not thirds" tab, or a step in "Same area, new shape"): "These look the same size. Count: 9 and 7. Not the same area."

**C1-07 · Major · Layer 5 · Fix**
- **Problem:** the Test's "No" stair moves the leftmost white square of a random row to blue. When that row's white part is one square in the middle of a column, the white part splits into two pieces.
  - This happens in 12.7% of No pictures (scratch script).
  - The picture then shows 3 regions while the prompt says "Do the 2 parts have the same area?"
- **Evidence:** `PartitioningEqualAreasTest.tsx:124-131`.
- **Fix:** move a square only where both parts stay joined (flood-fill check, redraw otherwise). The C1-06 rebuild can include this.

**C1-10c · Minor · Layer 7 (spreads) · Fix**
- **Problem:** "Is it equal?" follow-up (blue squares): 2 is 64%. "Name the part": n = 2 is 43%, U3 Test Q8 (`writeFracQuestion(true)`): 1/2 is 66%.
- **Fix:**
  - Let the uneven wholes' blue part be any part except the one equal to the "fair share" size.
  - Add an L whole in 3 parts to `ODD`.

**C1-11c · Minor · Layer 7 · Fix**
- **Problem:** Q3/Q9 (judge) and Q4/Q10 (same area) are two slots each from one generator with the same lists. In 46% of sittings two questions differ only by picture, and No → 9 is the same in both same-area slots.
- **Fix:** give each pair of slots non-overlapping sizes, for example Q3 uses 1- or 2-row wholes and Q9 uses 3- or 4-row wholes.

**C1-12 · Minor · Layer 3 · Fix**
- **Problem:** some Test sizes are never practiced, and some no-picture draws are too rare:
  - U3 Test `backWordsQuestion` uses a part of 5 squares; Practice "Work back" uses 2–4.
  - U1 Test Q1 asks about a 6-sided shape; Practice uses 3–5.
  - "Work back" has no picture in 35% of draws; the rule is about half.
- **Evidence:** `PartitioningEqualAreasTest.tsx:191`; `AttributesOfQuadrilateralsTest.tsx:25`; `PartitioningEqualAreas.tsx:539`.
- **Fix:** add 5 to Practice `p` (or drop it from the Test), add the hexagon to the Practice side counts, and set `noPic` to 0.5.

**C1-17 · Polish · Layer 8 · Fix**
- **Problem:** in the cut tool, a half-drawn cut (a line that doesn't reach the edge) stays orange but cuts nothing. The tool then reads "1 part" with orange lines on it, and the check says "Tap the lines to cut."
- **Evidence:** `tools.tsx:498`.
- **Fix:** when there are cuts but only 1 part, say "A cut goes all the way across. Finish your line."

## 5. Persona walkthrough highlights

- **The guesser, Unit 1 Practice "Is it a quadrilateral?"**
  - Taps Yes (50% right). Step 1 now reads "Yes! It has 4 sides." The follow-up "How many sides?" sits right under it: types 4, gets a clean star.
  - On a miss the picture doesn't move; the hint says to count. With no `hint` frame the sides are not lit or numbered.
  - (C1-02, C1-05)
- **The first-timer, Unit 2 "Turned or look-alike", Leo's turned rectangle on dots.**
  - Can't see square corners on a slant. The hint says "Lay the corner checker on each corner", but there is no checker to lay and nothing moves.
  - The only way forward is to guess the Yes/No. Being right shows "Right! It is a rectangle. It is just turned." above "How many square corners?"
  - So they learn nothing on the first pass. "Try one like it" saves them only if they missed.
  - (C1-02, C1-05)
- **The student with a gap (thinks "different shapes can't be equal"), Unit 3.**
  - The Watch "Same area, new shape" and Check Q3 fix that idea well.
  - Practice then never shows a different-shape cut that is NOT equal, so the student swaps to "different shapes are always equal" and misses the Test's 9-and-7 stair.
  - (C1-06)

## 6. What's working well

- **The attribute tools.** The corner checker, side strip and marks turn 3.G.1 into checkable attributes. The turned square marked as a rectangle is exactly the right trap.
- **The nested rings** show "a square is both" as a place. The sort checks each move and says why.
- **Unit 2 is a real drawing task,** on the same dot grid in Explore, the Check, Practice and the Test. The count follow-up is read from the student's own shape.
- **Unit 3's cut tool** accepts any equal-area split (AP1). The Watch says "Area is how many squares cover it" once, and work-back uses skip counting with no × or ÷ (decisions 8 and 9 kept).
- **The infrastructure is in place:**
  - Read-aloud, Watch first, Try one like it with `makeUnlike`, and the Check stays open after it's passed.
  - Yes/No slots are 40–60% Yes on every Test.
  - No repeated question keys in 20,000 sittings of any Test.
  - The generators threw no errors in 10,000 draws per Practice group.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`; tag: source MG7 Quadrilaterals round 1; grades 3–5 geometry unless noted)

1. **(all grades with shape pictures)** "A shape-fact helper counts a corner as square only when the shape turns the same way there as at its other corners; a corner that points in is never a square corner. The brute force lists every shape with a corner that points in and its square-corner count."
2. **(all grades)** "A Yes/No step's explain says only the decision ('Yes! It is a quadrilateral.'); it never states the number its follow-up asks for. The same goes for a Check show-it that replays after a right answer: it ends before the frame that shows the follow-up's answer."
3. **(all grades)** "A Practice picture plan gives every step a `hint` frame that acts out the hint (the tool laid on the first corner, the first side lit). A hint never names a tool the student cannot use on the picture."
4. **(all grades)** "A problem's title and story are the same for every answer of its Yes/No; never word a story only for the No draws ('It looks like a …')."
5. **(grade 3 and up)** "When a unit's trap is 'looks equal but is not', Practice draws that trap with the same layouts the Yes draws use. No layout (shape kind, whole size, cut style) is right more than 60% of the time for one answer."

## 8. What I could not check

- **No browser walkthrough this round.** I did not drive the lab with Playwright: wrong, wrong, Show me, Try one like it, side doors, and 820×1180 layouts. Findings about pictures come from code plus the builder's 64 screenshots.
  - Not verified on screen: the cut tool and dot grid with real touch, and whether the floating read-aloud bar covers the Practice tools (builder open item 3; seen in `u1-practice-Rectangle_or_not-820.png` next to the Yes/No, not covering it).
- **Not checked:** how the reflex dent's square-corner mark draws (inside or outside the shape), real iPad speech, and real students.
- **English** (sentence length, words like "slanted", "angle dot") is left to the English checker.
- **Scratch scripts** are in the session scratchpad (`qp/`), not in `src/`. No lab code was changed.

**Counts:** Blocker 1 · Major 7 · Minor 8 (+ 3 sub-items under C1-10/C1-11) · Polish 1.
