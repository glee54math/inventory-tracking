# MG8 Lines, Angles & Shape Classification: round 2 curriculum review (re-review)

- **Lab:** MG8 Lines, Angles & Shape Classification (`MG8_LinesAnglesAndShapeClassificationLab`), 5 units + Module Test
- **Round:** 2 (re-review of `round-1-merged.md` + `round-1-fixes.md`), **date** 2026-12-17, reviewer: math-lab-curriculum-design-checker (run as a general-purpose agent)
- **Grade band judged against:** 4th grade (text-led reasoning, vocabulary and "is it always true?" traps expected). Students at grade-4 level, any age, alone on an iPad, read-aloud on, iPad keyboard. Standards 4.G.1, 4.G.2, 4.G.3.
- **Lead calls treated as settled:** C1-01 (checker as a tool), C1-09, C1-21 (Skip), E1-01 ("Right!" waits for Mr. Lee; not raised again).
- **Evidence:**
  - Brute force (my own script, 1,500 problems per Practice bucket, 3,000 sittings per Unit Test and the Module Test; generator-only run of 20,000 draws for shapes).
  - Headless Edge (port 9362, own profile) against the dev server at 1180×820. I answered wrong on purpose at every step I walked (taps, typing and drawing), then right, and read every feedback line. I opened Show me and wrong-tap replays.
  - Screenshots are in `screenshots/round-2/`. Files starting `p-` are Practice, `x1-` / `x4-` are Unit 1 / Unit 4 Tests. Files starting `E2-` belong to the English checker.
  - `node scripts/check-tab-stars.mjs` passes. No shared files were changed by the fixer (git status), so no other lab needed a check.
- **Assumed:** the dev route loads demo progress, so Practice was open in every unit.

---

## 0. Status of last round's fixes

24 items were marked Fix (C1-01 … C1-26, without C1-21 Skip and C1-25 no change).
- **Fixed:** 16
- **Partly fixed:** 4
- **Fixed, but caused a new problem:** 4
- **Not fixed:** 0

| ID | Status | Notes (new IDs are in section 4) |
|---|---|---|
| C1-01 right angles by eye | **Fixed, new problem** | The tool works on Practice ask pictures and on Tests: tapping a corner lays the card, with no ✓ / ✗ (`x1-q3-tool.png`, `p-u2-perpside-tool.png`, `p-u4-sp-tool.png`). But after a miss the tool goes away, on steps whose hint says "Lay the corner checker in each corner" (C2-03). The tap circles also overlap on thin shapes (C2-15). |
| C1-02 follow-ups repeat the Yes/No | **Partly** | Practice is much better: Unit 1 asks about another angle, Unit 2 has three lines, Unit 3 asks the vertex. Still copies: Unit 3 Test "Is this triangle isosceles?" follow-up is 3 after every Yes and 0 after every No. "Is this triangle equilateral?" Yes is followed by 3 every time (C2-08). Unit 2 "Perpendicular lines" bucket: Yes → "both lines" 70% → 8 right angles 70% (C2-09). |
| C1-03 Test slots with one answer | **Fixed** | Every Test slot spreads. The top answer in any non-drawing slot is ≤ 42%, except Yes/No slots, whose combined Yes/follow-up label is ≤ 52%. 0 repeats per sitting in all 6 Tests. |
| C1-04 typed answers > 40% | **Partly** | Unit 4 Special shapes: right angles 0 / 4 at 50 / 50. Unit 1 counts are spread. Unit 3 Two names: count "0" is 59%, and Unit 3 is 27% typed (C2-05, C2-07). |
| C1-05 Yes/No outside 40–60% | **Fixed** | Mixed Yes share: U1 49%, U2 50%, U3 51%, U4 50%, U5 41–62% by bucket. Two edges: U3 "Is it isosceles?" is exactly 60%, and U5 "Shapes with 1 line" is 62%. |
| C1-06 perpendicular sides Test-only | **Fixed, new problem** | It now has a Watch step, a "Perpendicular sides" Practice kind and a Check part. In the new kind, the count step's Show me is one frame about the wrong step, and the hint picture loses the tool (C2-03). The kind is titled "Parallel sides" (C2-10). |
| C1-07 + E1-10 drawing a perpendicular | **Fixed** | Code: a Watch step draws through P, and there are separate messages for parallel / not a right angle / not through P. I walked a parallel draw in the browser (wrong slant, then right). The perpendicular misses were checked in code only. Small issues: the feedback repeats the hint word for word (C2-18), and the done picture scrolls sideways (C2-14). |
| C1-08 + E1-19 no grid, equal sides by eye | **Partly** | The grid is in, the side strip is the hint, and Tests label rectangles, rhombuses and squares. But the Practice "Are all 4 sides the same length?" first try is still by eye, and unlabeled Test parallelograms offer "rhombus" (C2-06). |
| C1-09 label tell | **Fixed** | Labeled triangles have 3 labels, and the "not labeled" prompt is gone. |
| C1-10 acute = equilateral | **Fixed** | Test Q3 by angles: 36 / 33 / 31%. Two names, Q6: no pair above 21%. |
| C1-11 wrong Yes/No taps teach nothing | **Fixed, new problem** | The replay plays and says why, and the student answers the same question again (`p-u2-perp-wrongtap-b.png`, `p-u4-sp-wrongtap-b.png`, `p-u5-fold-wrongtap.png`). In Unit 3, three replays end on frames that state the next steps' answers (C2-01). |
| C1-12 Looks equilateral | Fixed | Yes is 41%. The length after a Yes spreads (top 14%). |
| C1-13 Every? follow-up | Fixed | Test Q3 / Q7: the top label is 23%. |
| C1-14 no Watch step for corners | Fixed | Code: `scenes4.tsx:161`, and the Check's rights steps point there. |
| C1-15 ✓/✗ on corner letters | **Partly** | 4-sided shapes: the ✓ now sits beside the letter. Triangles: the ✗ still lands on A, B and C (`p-u3-ang-s2-ask.png`) (C2-16). |
| C1-16 Check Q2 = Watch picture | Fixed | Code: 104°, turned 15°. |
| C1-17 empty box, squeezed grid | Fixed | The Draw it grid is full width (`p-u2-draw-ask.png`). The done picture after drawing scrolls sideways (C2-14). |
| C1-18 count first, decide last | Fixed | |
| C1-19 slip messages | **Fixed, new problem** | The new lines are good ("That side meets it at B…", "Some corners only look square…"). One new line is false (C2-04), and one is slightly false for 0-pair shapes (C2-12). |
| C1-20 Check repeats | Fixed | Code. |
| C1-22 Every? pool, squares always Yes | Fixed | 46–50 distinct problems per branch. Squares get near-miss folds. |
| C1-23 shapes on grid + gap strips | Fixed | The grid only covers the shape's box (C2-20). |
| C1-24 "add any arrows it needs" | Fixed | |
| C1-26 bigger three-angle rays | Fixed | |
| Builder notes (empty box, letters) | Fixed / Partly | See C1-17 and C1-15. |

---

## 1. Verdict

**Ready after fixes.** The round-1 fixes worked: the corner checker is a real tool on Tests, the Test slots spread, and wrong Yes/No taps now teach. The biggest remaining problem is in **Unit 3, Classifying Triangles**:
- Its replays and one ask picture show the next step's answer: an arc or right-angle mark on the vertex being asked, and a caption that names the triangle (C2-01, C2-02).
- It is still only 27% typed, and one Practice kind has no typed step at all (C2-05).

**0 Blockers, 7 Major, 10 Minor, 4 Polish.**

## 2. Top 5 changes that would most help students learn

1. **Unit 3: stop showing the next answer** (C2-01, C2-02).
   - The "Is it a right triangle?" wrong-tap replay ends on "The angle at A is bigger than a right angle: an obtuse triangle." That answers both of the next two steps.
   - The vertex question is asked over a picture that already marks that vertex.
2. **Unit 3: reach 40% typed, with a typed step in every kind** (C2-05). The proposal below uses measured spreads.
3. **Keep the checker in the student's hands on "how many right angles" steps, and make that Show me teach** (C2-03). Today a miss removes the tool. The hint then says to use it, and Show me plays one frame about a different step.
4. **Fix the false wrong-pick line in Unit 2's "Which line is perpendicular?"** (C2-04). A student who picks the green line, when both lines are right, is told to "look for a gap" where there is none.
5. **Equal sides: give the tool or the labels** (C2-06). Practice asks "Are all 4 sides the same length?" by eye first. Test parallelograms with no labels can show "rhombus" as a choice, while 23% of parallelograms have sides within 15% of each other.

## 3. Scorecard (changed parts weighted most)

| Unit | L1 Standards | L2 Audience | L3 Arc | L4 Unstuck | L5 Pictures | L6 Math | L7 Mastery | L8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Points, Lines, Rays & Angles | OK (C1-21 skipped) | Strong | Strong | Strong | OK | Strong | Strong | OK |
| 2 Parallel & Perpendicular | Strong | Strong | Strong | **Weak** (false line C2-04; tool gone and one-frame Show me C2-03) | OK | OK | OK (C2-09) | OK (C2-14) |
| 3 Classifying Triangles | Strong | Strong | OK | **Weak** (replays give later answers, C2-01) | **Weak** (ask picture marks the answer, C2-02; ✗ on letters) | Strong | **Weak** (27% typed, no typed step in By angles, Test copies, C2-05/07/08) | Strong |
| 4 Classifying Quadrilaterals | Strong | Strong | Strong | OK (ring hint with no rings, C2-11) | **Weak** (equal sides by eye, C2-06) | Strong | OK | OK (tap circles overlap, C2-15) |
| 5 Lines of Symmetry | Strong | Strong | Strong | OK (count hint picture unchanged, C2-11/17) | Strong | Strong | OK | Strong |

---

## 4. All findings

### Unit 3 · Classifying Triangles

**C2-01 · Major · Layer 4/7 · Unit 3 replays and Show me show the next steps' answers** (new, caused by C1-11 + C1-02)
- *Who it hurts:* the guesser. One wrong tap plays a replay that names the next two answers.
- *Evidence:*
  - **By angles, step 1** "Is it a right triangle?" (`ClassifyingTriangles.tsx:544`, `p(f.at.ask, f.at.check, f.at.ticks, f.at.angles, { … playOnWrong })`). The replay plays ticks → sides → check → angles. Its last caption is the `angles` frame (`scenes3.tsx:99-113`):
    - "The angle at A is bigger than a right angle: an obtuse triangle." gives the step-2 vertex and the step-3 name.
    - "It fits at B. 1 right angle: a right triangle." does the same for right triangles.
    - It also opens with two side-length frames ("2 sides are the same length… isosceles") in an angles problem.
    - Browser walk: an 8 m / 13 m / 8 m triangle, wrong tap "Yes". The replay's 4th step reads "The angle at A is bigger than a right angle: an obtuse triangle." (`p-u3-ang-wrongtap-end.png`). The same plan is used for this step's Show me.
  - **By sides, step 2** "Is it isosceles?" (`:446`, from `ticks` to `sides`). The replay and Show me end on "2 sides the same: isosceles." / "No sides the same: scalene." / "…equilateral…". That is the answer to step 3, "Name it by its sides", in 100% of draws.
  - **Looks equilateral, step 1** (`:485`, from `ask` to `sides`). After a wrong tap on a No draw, the replay passes "2 sides are the same length. They get the same mark." The next step asks "How many sides are the same length?" (No branch, 59% of draws).
- *Fix:*
  - By angles step 1: `from: f.at.check, to: <a new "fit" frame>`. That frame shows the cards with ✓/✗ and the caption "It fits one corner." / "It does not fit any corner.", with no vertex letter and no name. Keep `angles` for step 3's Show me.
  - By sides step 2: `to: f.at.ticks` (its caption only repeats the count, already answered).
  - Looks equilateral step 1: end on a frame whose caption is "Read the 3 lengths. They are not all the same." with no count and no ticks.
  - Brute-force every `playOnWrong` and Show me plan against later steps' answers (target 0).

**C2-02 · Major · Layer 5/7 · "At which vertex…?" is asked over a picture that marks that vertex** (new, from the C1-02 vertex step)
- *Evidence:* step 2 of By angles uses `p(f.at.angles, f.at.big, …, { spots: true })` (`ClassifyingTriangles.tsx:545`). The `angles` frame turns on the obtuse arc (`scenes3.tsx:98`) or the right-angle mark at the right corner (`:97`). So the asked vertex is marked in every right draw (49%) and every obtuse draw (27%): 76% of By angles problems.
  - `p-u3-ang-s2-ask.png`: "At which vertex is the biggest angle?" with a purple arc at A. The answer is A.
  - The next step ("Name it by its angles") is then asked over a picture that already shows ✗ at every corner and the arc.
- *Fix:* step 2 `ask: f.at.ask` with the tool. `hint: f.at.check` (cards with ✓/✗), Show me `from: f.at.check` → `to: f.at.big`. Step 3 `ask: f.at.ask` with the tool too.

**C2-05 · Major · Layer 7 · Unit 3 is 27% typed, and "By angles" has no typed step** (known open; proposal requested)
- *Evidence:*
  - Typed share across the unit's Practice steps is 27%, matching the fixer's number:
    - By sides: 1 of 3 steps typed.
    - Looks equilateral: 1 of 2.
    - By angles: 0 of 3.
    - Two names: 1 of 3.
  - The By angles kind has no typed step in any draw. The rules say every Problem type has a typed step and every draw of every Practice group has a typed step.
  - Two names' one typed answer is "0" in 59% of draws (C2-07).
- *Candidate typed steps I measured* (20,000 draws of the lab's own `makeTriangle`; target: no answer above ~40%):

| Candidate | Where | Answer spread (measured) | Verdict |
|---|---|---|---|
| "How many sides are the same length?" | added to By angles | labeled half 0: 70% / 2: 15% / 3: 15%; unlabeled half (ticks on the ask picture) 0: 44% / 2: 40% / 3: 15%; **together 0: 57%** | Fails. Even with side classes rebalanced, "0" stays ≈ 46% (equilateral only exists in acute draws). |
| "How many angles are smaller than a right angle?" | By angles / Two names | 2: 75% / 2: 60% | Fails |
| **"How long is each of the matching sides? ☐ cm"** (isosceles and equilateral draws) | By sides (Yes branch), Two names (isosceles) | top value 8 cm: 16%, then 10: 14%, 9: 14%, 7: 13%, 5: 12%, 6: 12% | **Passes.** It also proves the "2" was found, not guessed. |
| **"How long is the longest side? ☐ cm"** (scalene draws) | By sides (No branch), Two names (scalene) | top value 10 cm: 16%, 12: 12%, 11: 11%, 9: 11% | **Passes** (reading only, but it sets up "the biggest angle is across from the longest side", which the By angles hint already uses) |
| **"How many of these triangles are right triangles? ☐"** over a row of 4 triangles, each the asked kind with chance 0.4 (the asked kind rotates: right / obtuse / acute) | By angles (new last step, or a new bucket) | 0: 13%, 1: 35%, 2: 35%, 3: 15%, 4: 3% (worked out from that chance, not run on built code; each triangle from `makeTriangle`) | **Passes**, and a guess is right only about 1 time in 3 |

- *Recommended fix:*
  - (a) By sides and Two names get one more typed step after the count. If 2 or 3 sides match: "How long is each of the matching sides?". If none match: "How long is the longest side?". Every draw then has one more typed step.
  - (b) By angles gets the row-of-4 count as its last step. The row uses the checker tool on each small triangle, and the triangles are drawn at least 120 px wide.
  - Result: By sides 2 of 4, Looks equilateral 1 of 2, By angles 1 of 4, Two names 2 of 4 → **6 of 14 = 43% typed**, with no typed answer above 35%.
  - With (a) alone, the unit reaches 5 of 13 = 38%, and By angles still has no typed step.
  - If Mr. Lee prefers not to add the row picture, a smaller fallback for By angles is the "ask the reasons" fill-in that rule 3 allows: "A right triangle has ☐ right angle." / "An obtuse triangle has ☐ obtuse angle." The answer is always 1, so it passes the 40% check only through that exception.
  - **Needs the lead's or Mr. Lee's decision** on (b), since it adds a picture type.

**C2-07 · Minor · Layer 7 · Two names: count "0" in 59% and "scalene" in 59%**
- *Evidence:* `BOTH_PAIRS` (`ClassifyingTriangles.tsx:579`) has 3 scalene pairs of 5. Brute force: step 0 is 0 in 59% and 2 in 41%; the side name is scalene in 59%. There is no equilateral pair, so the count has only two values.
- *Fix:* add ["equilateral", "acute"] to Practice Two names (the "tells more" message already exists in `sidesPick`). Draw the side class first, about a third each, then an angle class that fits, so each angle name is 25–40%. Re-measure. This works together with C2-05(a).

**C2-08 · Major · Layer 7 · Unit 3 Test follow-ups still decided by the Yes/No** (C1-02 partly)
- *Evidence (3,000 sittings):*
  - `isoTooQ` (Unit 3 Test Q8, Module Q15) draws only equilateral (Yes) or scalene (No), then asks "How many of its sides are the same length?": Yes → 3 and No → 0 in 100% of sittings.
  - `equilateralQ` (Unit 3 Q5, Module Q13): Yes → 3 in 100%.
  - Practice was fixed (after a Yes it asks the length), but the Test was not (`ClassifyingTrianglesTest.tsx:79-114`).
- *Fix:*
  - `equilateralQ`: after a Yes, ask "How long is each side?" (spread, as Practice does). After a No, keep the count (0 / 2).
  - `isoTooQ`: follow-up "Name this triangle by its angles." with the tool on the picture (acute / right / obtuse spread).
  - Re-run "no follow-up value above 90% in either branch".

**C2-16 · Minor · Layer 5 · The ✗ still sits on triangle corner letters** (C1-15 partly)
- *Evidence:* `p-u3-ang-s2-ask.png`: "C" and "B" have a red ✗ across them, and A's ✗ touches the letter. 4-sided shapes were moved out (gap 36). The triangle `cornerNames` / `Pts` call was not.
- *Fix:* use the same `gap: 36` (or more) for the triangle `Pts`.

### Unit 2 · Parallel & Perpendicular Lines

**C2-03 · Major · Layer 4/5 · "How many right angles does the shape have?": the tool disappears after a miss, and Show me is one frame about the other step** (new, from C1-06 + C1-01)
- *Who it hurts:* the first-timer in the new "Perpendicular sides" kind and in Check Q3's new last part.
- *Evidence:*
  - Practice `perpSideProblem` step 2 uses `plan: { ask: f.at.perp, hint: f.at.perp, from: f.at.perp, to: f.at.perp }` (`ParallelPerpendicular.tsx:715`). In `picSteps`, the tool is shown only when nothing is being pointed at (`tool.tsx:120`, `if (!point && s.spots)`). So after a miss the picture becomes the `perp` frame with no tool. That frame has a single right-angle mark at one end of the side asked in step 1. Meanwhile:
    - the hint says "Lay the corner checker in each corner. Count where it fits";
    - the message says "Some corners only look square. Look for a gap at the checker." (`p-u2-perpside-s2-miss1.png`).
  - The single mark is the answer (1) for "one right angle" shapes, 48% of draws. For right trapezoids it is wrong, since it shows 1 of 2.
  - Show me plays "Step 1 of 1", whose caption is step 1's answer ("AB meets BC at a right angle. AB is perpendicular to BC."), and then says "The checker fits at 1 corner." (`p-u2-perpside-s2-showme-b.png`). It never lays the checker in each corner.
  - Check Q3's last part has the same plan (`:282`, `from: q3.at.perp, to: q3.at.perp`). Its show text says "The checker fits at A and at D", but the picture marks only A.
- *Fix:*
  - Add a frame to `sidesFrames` with cards in all 4 corners and ✓/✗, and a "rights" frame with the right-angle mark at every fitting corner.
  - Step 2: `hint` = the all-cards frame, Show me from the all-cards frame to the rights frame.
  - In `picSteps`, keep the tool on the hint picture when the hint frame has no cards: draw `ToolPic` on `plan.hint` when `s.spots` is set.

**C2-04 · Major · Layer 4/6 · "Which line is perpendicular to the blue line?": a false message when the student picks a line that is perpendicular**
- *Evidence:* `crossProblem` step 2 `whyBy` (`ParallelPerpendicular.tsx:565-571`). For any single-line pick, the message is "Lay the checker where ${x} crosses the blue line. Look for a gap.". When the answer is "both lines" and the student picks "the green line" (which is perpendicular), there is no gap.
  - Browser: after "Yes" on green, the student picks "the green line" and reads "Lay the checker where the green line crosses the blue line. Look for a gap." (`p-u2-perp-s2-miss.png`).
  - The answer is "both lines" in 70% of the "Perpendicular lines" bucket. "The green line" is the most likely wrong pick right after answering Yes about green.
- *Fix:* when the picked line is perpendicular (answer "both lines"), say "Yes, that line is perpendicular. Check the other line too." Keep "Look for a gap" only for a picked line that is not perpendicular.

**C2-09 · Minor · Layer 7 · Perpendicular buckets: follow-ups follow the bucket** (C1-02 partly)
- *Evidence:*
  - "Perpendicular lines" bucket: "both lines" 70% → 8 right angles 70%.
  - "Lines that cross" bucket: "neither line" 75%.
  - The kind as a whole is fine (both 35%, neither 37%), but within a branch the pattern "Yes → both → 8" holds 70% of the time. Only 2–3 prompt/answer combinations per bucket exist; the line positions vary.
- *Fix:* in `makeThreeLinesFor`, draw `perpTo` 50 / 50 inside each bucket: "green" or "both" for perpendicular, "orange" or "neither" for oblique. Each count is then 50 / 50 within a branch.

**C2-10 · Minor · Layer 3 · The "Perpendicular sides" problems are titled "Parallel sides"**
- *Evidence:* `perpSideProblem` `title: "Parallel sides"` (`ParallelPerpendicular.tsx:716`), and the tab is "Parallel sides". The title says parallel over "Which side is perpendicular to side BC?" (`p-u2-perpside-ask.png`). A student who reads titles looks for a parallel side.
- *Fix:* title both buckets "Sides of a shape", and rename the tab "Sides of a shape" (bucket names stay "Parallel sides" / "Perpendicular sides").

**C2-12 · Minor · Layer 4 · "One pair would meet" for shapes with 0 pairs**
- *Evidence:* Unit 2 pairs step, typed 1 on a 0-pair shape: "Check the gap for each pair. One pair would meet." (`p-u2-ps-s2-miss1.png`). Both pairs would meet. Unit 4 `pairsStep` has the same message.
- *Fix:* when the answer is 0, say "Check both pairs. Each pair would meet if they kept going."

**C2-13 · Minor · Layer 5 · Draw it (parallel): after one typed miss, the hint picture prints the answer**
- *Evidence:* the follow-up "How many squares is it from P straight up or down to the blue line?". After one wrong number, the Look-here picture shows the strip labeled "2", which is the answer (`p-u2-draw-s2-miss.png`). One typed miss does not owe a retry, so the student copies the number and goes on.
- *Fix:* the hint frame shows the strip with no number. The number appears in Show me.

**C2-14 · Minor · Layer 8 · After a drawing, the picture scrolls sideways at 1180×820**
- *Evidence:* `p-u2-draw-s2-miss.png`: the done or hint picture in the left column has a horizontal scroll bar, and the grid's right part is cut off.
- *Fix:* let the after-drawing picture scale to the column (FitWidth), or keep drawing kinds full width for the follow-up too. Measure at the 6 sizes.

### Unit 4 · Classifying Quadrilaterals

**C2-06 · Major · Layer 5/7 · Equal sides are still judged by eye in Practice, and on some Test choices** (C1-08 partly)
- *Who it hurts:* the careful student, who can't tell by eye and is marked wrong. The guesser, who is right half the time either way.
- *Evidence:*
  - Generator (20,000 draws each):
    - Parallelograms: 22.6% have the two side lengths within 15% of each other (e.g. a 4-square side and a 1-over-4-up side, 4.12). 95.3% have a slanted side that can't be counted on the grid.
    - Rhombuses: 48.1% have slanted sides.
  - Practice "Special shapes" step 2, "Are all 4 sides the same length?", is asked on the plain picture (no strip, no labels). The strip appears only after a miss (`ClassifyingQuadrilaterals.tsx:470`).
  - Tests:
    - `nameQ(["trapezoid","parallelogram"])` (Unit 4 Q2, Module Q20) and `nameAnyQ` (Unit 4 Q8) draw parallelograms with no labels (`ClassifyingQuadrilateralsTest.tsx:61-66`, labels only for rectangle / rhombus / square).
    - `choices("parallelogram")` includes "rhombus" in 50% of draws.
    - `x4-q2.png`: an unlabeled parallelogram with a 3-square side and a 2-over-3 side, with "rhombus" as a choice.
- *Fix:*
  - Tests: write the side lengths on any shape whose choices include "rhombus" or "square" (always label in `nameQ` when the answer is parallelogram). Or keep rhombus out of a parallelogram's choices when it is unlabeled.
  - Practice: either (a) make the side strip a tap tool on the ask picture, like the checker ("Tap a side to lay the strip on it"); (b) write lengths on the ask picture when the step asks "all 4 the same?"; or (c) draw parallelograms whose sides differ by at least 40%.
  - Recommended: (a), since it keeps the lesson "check with a tool, not by eye". This matches the C1-01 lead call.

**C2-11 · Minor · Layer 4/5 · Hint pictures that don't change, and a hint about rings that aren't on screen**
- *Evidence:*
  - Unit 4 "Which name tells the most about it?" hint: "Find the smallest ring it fits in." No rings are on the Practice screen; they are only in the Explore ring sort (`p-u4-sp-name-miss.png`). This is the "a hint names only what is on the picture" check.
  - Unit 2 pairs step: `ask = hint = side` (`p-u2-ps-s2-miss1.png`).
  - Unit 5 Fold it count: `ask = hint = a.at.ask` (`LinesOfSymmetry.tsx:351`, `p-u5-count-miss.png`).
- *Fix:*
  - Unit 4: hint "Check what it has: parallel pairs, right angles, sides the same. Pick the name that needs the most of them.", or show the ring picture on the hint frame.
  - Unit 2: the hint frame puts the gap strips on the other pair.
  - Unit 5: the hint frame draws the candidate folds as dashed lines (up and down, side to side, corner to corner) without ✓/✗.

**C2-15 · Minor · Layer 8 · Checker tap circles overlap on thin or small shapes**
- *Evidence:* `x4-q2.png` (a thin Test parallelogram: the A and D circles overlap, and so do B and C) and `p-u4-sp-ask.png` (a thin tilted rectangle). The radius is 29 px whatever the shape size (`tool.tsx:65`), so a tap can lay the card in the neighbouring corner. The fixer noticed this too.
- *Fix:* place each circle along the corner's bisector at a distance tied to the shorter side, and shrink the radius when circles would overlap (keep at least a 44 px target). Or scale thin shapes up so neighbouring corners are at least 60 px apart.

### Unit 5 · Lines of Symmetry

**C2-17 · Minor · Layer 4 · Draw it: the count step's Show me only says the number**
- *Evidence:* `drawProblem` step 2 Show me is `still(show.frames, show.at.drawn)` with `showMe: "${t.total}."` (`LinesOfSymmetry.tsx:419-436`). The picture shows the one drawn line and "4.", without the other folds.
- *Fix:* Show me plays `allLinesFrames(pts)` from ask to lines, as Fold it does.

### Whole lab · Polish

- **C2-18 · Polish · L4:** the Unit 2 Draw it miss line repeats the hint word for word ("These lines would meet. The blue line goes straight across. Your line goes straight across through P." plus the same hint, `p-u2-draw-miss1.png`). Show only the reason after a miss, and the hint on "Show hint".
- **C2-19 · Polish · L5:** the side-strip replay is busy. It shows strips on all 4 sides at once, plus checker ✓s next to letters and parallel arrows (`p-u4-sp-wrongtap-b.png`). Hide the checker ✓s and arrows on strip frames, and lay the strip on one side at a time.
- **C2-20 · Polish · L5:** Unit 2 shape grids cover only the shape's box (`p-u2-ps-ask.png`). Extend one square past the shape, as in Unit 4.
- **C2-21 · Polish · L2:** side-name answer chips show "A B" with a space (`p-u2-perpside-s2-miss1.png`), while the explain line shows "AB". This is a side effect of E1-02. Render the chip with the `Seg` display node.

---

## 5. Persona walkthrough highlights

1. **The procedure-follower, Unit 3 "By angles"** (8 m / 13 m / 8 m triangle). He taps "Yes, right triangle" to see what happens. The replay plays, and its last line reads "The angle at A is bigger than a right angle: an obtuse triangle." He taps No, A and "obtuse triangle". All three are right, from one wrong tap. On the next problem, the vertex question has a purple arc on the answer vertex (`p-u3-ang-wrongtap-end.png`, `p-u3-ang-s2-ask.png`).
2. **The first-timer, Unit 2 "Perpendicular sides".** She types 2 right angles for a shape with 1. The checker she had been tapping disappears. The hint tells her to lay it in each corner, and she can't. Show me plays one frame about the side she already found (`p-u2-perpside-s2-miss1.png`, `p-u2-perpside-s2-showme-b.png`).
3. **The student with a gap, Unit 2 "Perpendicular?".** She says Yes, green is perpendicular, then picks "the green line". She is told to "look for a gap" where green crosses blue, but the checker fits there. The real point (orange fits too) is only in the hint below the message (`p-u2-perp-s2-miss.png`).

## 6. What's working well (keep it)

- **The corner checker as a tool** is a big step. It is a calm "tap a corner" card with no ✓ / ✗, on Practice ask pictures and on every Test angle picture I opened (`x1-q2.png`, `x1-q3-tool.png`).
- **Wrong Yes/No taps now teach:** a ✗, a reason line and the show-it, then the same question again (`p-u2-perp-wrongtap-b.png`, `p-u5-fold-wrongtap.png`).
- **The new specific slip lines** are excellent: "That side meets it at B. They are not parallel.", "That side is across from it. They do not meet at a corner.", "Some corners only look square. Look for a gap at the checker.", and "It is isosceles too… Pick the name that tells more."
- **Tests:** 0 repeats in 3,000 sittings of every Test, Yes 50% in every Test, and spread answers in every slot.
- **Retry lock:** reloading brings back a problem of the same kind. Switching kinds is blocked while a retry is owed.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. *(MG8 Lines & Shapes C2-01; all grades)* "A step's show-it or wrong-tap replay ends on a frame made for that step. If the scene's next frame names a later step's answer (a vertex, a name, a count), split it: one frame for this step's decision, one for the later step. Brute-force each step's `to` frame caption and pieces against every later step's answer."
2. *(C2-03; all grades with hands-on tools)* "If a step lets the student use a tool on the ask picture, the tool stays on the hint picture too. A hint that says 'lay the checker' needs the checker on screen. A Show me for a count shows each counted thing (a card in each corner)."
3. *(C2-04; all grades)* "A 'which one' pick whose answer can be 'both' gives a different reason for a pick that is half right ('Yes, that one is. Check the other one too.') than for a pick that is wrong."
4. *(C2-05; all grades)* "When a typed count on one figure can't spread (two or three values), use a length the student reads or a count over a row of figures, and measure before building."

## 8. What I could not check

- Real iPad speech and real finger taps (synthetic events in headless Edge). Whether the 29 px tool circles feel right on a real iPad.
- The 6-size layout and clipping pass (I used 1180×820 only), and Explore "holds its place".
- In the browser: the Unit 1, 3, 4 and 5 Checks, the Module Test, and a perpendicular Draw it miss. These were read in code; the fixer walked the Checks.
- Real students.
