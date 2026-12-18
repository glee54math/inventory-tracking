# MG8 Lines, Angles & Shape Classification: round 1 curriculum review

- **Lab:** MG8 Lines, Angles & Shape Classification (`MG8_LinesAnglesAndShapeClassificationLab`), 5 units + Module Test
- **Round:** 1 (full review), **date** 2026-12-17, reviewer: math-lab-curriculum-design-checker (run as a general-purpose agent)
- **Grade band judged against:** 4th grade and up (text-led reasoning, vocabulary and "is it always true?" traps are expected). Students at grade-4 level, any age, alone on an iPad, read-aloud on, iPad keyboard.
- **Standards:** 4.G.1, 4.G.2 (CA: special triangles and quadrilaterals), 4.G.3, from `_planning/CCSS_K8_STANDARDS_REFERENCE.md` (condensed text; no exact-wording finding depends on the official text).
- **Plan:** `_planning/Grade-4/LinesAnglesAndShapeClassificationLab/plan.md` + `vocabulary.md`. Decisions 1A–12A were lead calls (Mr. Lee did not answer the mockup). I reviewed them as the plan. None is mathematically wrong. 5A (isosceles = at least 2 sides) and 6A (trapezoid = at least 1 pair) are the inclusive definitions; they hold up in every Watch, Check, Practice and Test line I read.
- **Evidence:** I read the code. I ran a brute-force script over every Practice bucket (3,000 draws each) and every Test (5,000 sittings), plus extra runs of 20,000. I also walked the lab in headless Edge against the dev server (`/dev/tab-stars?view=lab&lab=MG8_LinesAnglesAndShapeClassificationLab`). Screenshots are in `screenshots/round-1/` (files starting `u1-` … `u5-`). The `E1-` files belong to the English checker.
- **Assumed:** the dev route loads demo progress, so every Check opened in "show it again" mode (Practice already open). The skip-then-miss lock still fired.

---

## 0. The builder's 3 possible shared-code problems

| Builder's note | Verdict | Where the cause is |
|---|---|---|
| Watch autoplay "seemed stuck on step 1" with voice off, headless | **Ruled out.** It is not stuck: it is slow. I measured Step 1 → Step 2 at about 11 s, then about 8 s per step. No speech call was made (I wrapped `speechSynthesis.speak`: 0 calls). With the voice off, each step waits a reading-time estimate. That is 430 ms per word ÷ the speed rate, plus a 1.5–2.5 s hold. The dev profile was on 🐢 Slow (rate 0.7, about 615 ms per word). A 12-word caption holds about 9–10 s. A headless run that shoots within 10 s sees step 1. | `shared/anim/StepFramePlayer.tsx:76-79` (`estimateMs`), `:137-161` (`readStep`), `:38` (`HOLD_MS`). Nothing to fix. |
| Practice "Draw it" shows an empty dashed picture box | **Confirmed. The fix is in the lab, not shared code.** The lab's `visual` returns `null` (Unit 1 `drawProblem`, Unit 2 `drawProblem`, Unit 5 `drawProblem`, and Unit 4 "Every?" before help). `StepProblem` always renders `.problem-visual`, and its dashed border comes from `lab-base.css:712-721`. Factors and Division hide it with a lab rule (`MG8_FactorsMultiplesAndPatternsLab_styles.css:169-177`). This lab's stylesheet has no such rule. At 1180×820 the left column is an empty dashed strip, and the drawing grid is squeezed into the right column (about 270 px wide). Screenshots `u2-pr-draw-ask.png`, `u2-pr-draw-820.png`. | `shared/engine/StepProblem.tsx:689`. Fix in `MG8_LinesAnglesAndShapeClassificationLab_styles.css`. See C1-17. |
| Corner checker's ✗ text is invisible | **Partly confirmed. The ✗ is not hidden. It is drawn on top of the corner letter.** On ask frames the ✓/✗ sits in the page at opacity 0. That is intended, and it is skipped by read-aloud and screen readers (`StillFrame` is `role="img"` + `data-tts-skip`). On hint and Show me frames the ✓/✗ shows, but it lands on the corner name (A, B, C, D): the ✓/✗ is placed 26 px outside the corner and the letter 22 px outside, along the same line. Both are hard to read. Screenshot `u1-pr-inshape-hint.png` (B and A under green ✓, C and D under red ✗). | Verdict: `shared/anim/GeoNodes.tsx:371-375` (`outside(…, 26)`), used by `GeoChecker` (~`:488`). Letters: lab `diagrams/kit.tsx:176` (22 px) via `scenes1.tsx` `cornerNames`. Fix in the lab: move the names out. See C1-15. |

---

## 1. Verdict

**Ready after fixes.** The lab teaches the right ideas with the right tools. The inclusive definitions are consistent, the geometry is exact, and nothing I checked is mathematically wrong. But mastery is not real in several places. Many follow-ups only repeat the Yes/No answer (Yes → "4" → "perpendicular"). Several Test slots have the same answer every sitting. Some answers rest on judging by eye while the lab itself says never to trust your eyes. **0 Blockers, 11 Major, 13 Minor, 2 Polish.**

## 2. Top 5 changes that would most help students learn

1. **Make follow-ups real work** (C1-02). Today "Do the lines make a right angle?" Yes → "How many right angles?" 4 → "perpendicular" is one coin flip answered three times. The same pattern runs through triangles by angles and Unit 1 angle kinds.
2. **Give the student the tool, or keep by-eye answers far from the line** (C1-01). Near-right angles of 76–80° and 100–104° are asked with no corner checker on every first try and on every Test. The same goes for right triangles drawn without labels, tilted rectangles, and quadrilaterals with no grid (C1-08).
3. **Fix the Test slots that never change their answer, and the skewed draws** (C1-03, C1-04, C1-05). Examples: Unit 4 Test Q8 is always "quadrilateral". Unit 5 Q2 is always 1 and Q7 is always 0. "Is it a trapezoid?" is Yes 67% of the time. "Acute triangle" draws are 70% equilateral (C1-10).
4. **Teach and practice perpendicular sides in a shape, and how to draw a perpendicular line** (C1-06, C1-07). Perpendicular sides are only on the Test. The Check and Practice ask for a perpendicular through P to a 2-over-1-up line that no Watch frame shows how to draw. Every miss gets the same message, even when it is false.
5. **Make wrong Yes/No taps teach, and remove the label tell** (C1-11, C1-09). In Unit 5 a wrong fold tap shows the same picture as before plus "Not that one. Look again." The second tap always wins. On labeled triangles, "only 2 sides labeled" always means a right triangle.

## 3. Scorecard

| Unit | L1 Standards | L2 Audience | L3 Arc | L4 Unstuck | L5 Pictures | L6 Math | L7 Mastery | L8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Points, Lines, Rays & Angles | OK (drawing angles not practiced, C1-21) | Strong | OK | OK | **Weak** (near-right by eye, C1-01; ✓/✗ on letters, C1-15) | Strong | **Weak** (copy follow-up, 2 always, C1-02, C1-04) | OK (empty box, C1-17) |
| 2 Parallel & Perpendicular | **Weak** (perpendicular sides Test-only, C1-06) | Strong | **Weak** (draw a perpendicular never shown, C1-07) | **Weak** (one draw message, C1-07) | OK (shapes judged by eye, C1-23) | Strong | **Weak** (4 / perpendicular, 0 / neither, C1-02; Test Q6, C1-03) | OK (empty box, small dots, C1-17) |
| 3 Classifying Triangles | Strong | Strong | OK | OK | **Weak** (label tell, C1-09) | Strong | **Weak** (acute = equilateral, C1-10; always-Yes, C1-05; copy, C1-02) | Strong |
| 4 Classifying Quadrilaterals | Strong | Strong | OK (no Watch for checking corners, C1-14) | OK | **Weak** (no grid, "count the squares", C1-08) | Strong | **Weak** (pairs always 2, rights 0 at 79%, Q8 constant, C1-03/04/05) | Strong |
| 5 Lines of Symmetry | Strong | Strong | OK | **Weak** (wrong tap shows nothing new, C1-11) | Strong | Strong | **Weak** (Test Q2 = 1, Q7 = 0; squares always Yes, C1-03, C1-22) | OK |

---

## 4. All findings

### Whole lab (several units)

**C1-01 · Major · Layer 5/7 · Right angle or not is decided by eye, though the lab says never to trust your eyes**
- *Who it hurts:* the student with a gap (MG7 taught "check with the corner checker"). The procedure-follower, who has learned "close is not right" but has no way to check.
- *Evidence:* Practice ask frames show no checker. Unit 1 "Right angle?" uses `threeAnglesFrames` `ask` (`PointsLinesRaysAngles.tsx:565`), where each ray is 46 px long (screenshot `u1-pr-angle-0.png`); the "Almost a right angle" kind uses 76/78/80° or 100/102/104° (`scenes1.tsx:236-243`). Tests use `still(…, at.ask)`: Unit 1 `nearRight` (`PointsLinesRaysAnglesTest.tsx` `nearRight`, turned 15°, 30°, 180° or 200°), Unit 3 `rightQ`/`byAnglesQ(s, false)` (no labels, turned), Unit 4 `rightsQ` (tilted rectangles, no grid). The Watch says "Close is not a right angle… Lay the corner checker" (`nearRightFrames`). Students never hold the checker. It only appears after a miss.
- *Fix:* **Needs the user's decision.** (a) **Recommended:** a "Lay the corner checker" button the student can tap on any angle picture in Practice **and** Tests. It is a tool, like a ruler: it lays the card and shows the gap but never says ✓/✗ on Tests. (b) Keep judging by eye, but in Tests draw every angle on the square grid with one ray along a grid line, and keep near-right angles to Practice only. (c) Widen Test near-right angles to 70° or 110° or more and say so in plan.md.

**C1-02 · Major · Layer 7 · Follow-ups that only repeat the Yes/No answer**
- *Who it hurts:* the guesser and the procedure-follower. One coin flip plus a rule ("Yes → 4 → perpendicular") earns the star.
- *Evidence (brute force, 3,000 draws per bucket):* Unit 2 Perpendicular: Yes → 4 (100%) → perpendicular (100%); oblique: No → 0 (100%) → neither (100%) (`ParallelPerpendicular.tsx:450-497`). Unit 3 By angles: Yes → 1, No → 0 (`ClassifyingTriangles.tsx:470-484`); after Yes the name is always "right triangle". Unit 1 Right angle?: after Yes, "What kind of angle?" is always "right" (50% of draws, `PointsLinesRaysAngles.tsx:581-590`). Unit 2 Draw it: the typed step is 0 for every parallel draw and 4 for every perpendicular one (`:620-643`). Tests: Unit 2 `rightQ` follow-up (No → neither, Yes → perpendicular), `countRightQ` (0 or 4); Unit 3 `rightQ` follow-up (1 or 0). The Unit 3 Check Q2 asks "1" three times in a row.
- *Fix:* follow-ups ask something the Yes/No did not settle.
  - Unit 2 crossing lines: draw 3 lines (blue, green, orange). Ask "Which line is perpendicular to the blue line?" (green / orange / neither) and "How many right angles are in the picture?" (0, 4 or 8).
  - Unit 3 by angles: Yes → "At which vertex is the right angle?" (A/B/C). No → "At which vertex is the biggest angle?", then acute or obtuse.
  - Unit 1: after a Yes, ask about another angle ("What kind of angle is angle 2?"), never the one just answered.
  - Unit 2 Draw it: replace the typed step with "How many squares apart are the lines at P?" (parallel) or "Which dot is where they cross?" (perpendicular).
  - Tests: the same changes.

**C1-03 · Major · Layer 7 · Test slots with the same answer every sitting**
- *Evidence (5,000 sittings):* Unit 4 Test Q8 `nameQ(["kite","irregular"])` is "quadrilateral" 100%. Unit 5 Test Q2 `countQ("one")` is 1 (100%), Q7 `countQ("none")` is 0 (100%), and the Q1/Q10 `foldQ("one")` follow-ups are 1 (100%). Module Test Q21's follow-up is 1 (100%) and Q25 is 0 (100%). Unit 2 Q6 `countRightQ` is 0 or 4 only (C1-02). A student who retakes the Test learns the answers by slot.
- *Fix:* `countQ` draws its group (one / many / none) once per sitting, spread across slots (each group at most once). Unit 4 Q8 draws from all six names, with kite/irregular about 1 in 3. The `foldQ` follow-ups ask the count for a shape from a mixed group. Re-run the slot spread afterwards (no answer above 40%).

**C1-04 · Major · Layer 7 · Typed answers above 40% (or fixed per kind) in Practice**
- *Evidence:* Unit 4 Special shapes: "pairs" is 2 every time (100%), right angles 4 in 78% (`ClassifyingQuadrilaterals.tsx:350-375`). Unit 4 Name the shape: right angles 0 in about 79% of Mixed draws (parallelogram 100%, none 80%, trapezoid 56%). Unit 4 Every?: follow-up 4 in 59%. Unit 3 Looks equilateral: count 3 in 48%. Unit 1 Right angle?: "how many right angles" 1 in 48%. Unit 1 What is it? (angle draws): "How many rays make it?" is always 2 (with segments, "2" is 49% of that kind's typed steps). Unit 5 Fold it "one": count always 1.
- *Fix:* Special shapes: drop the "pairs" step, or mix in trapezoids and kites ("special" = 2 pairs needs a non-special to be real). Draw rectangle : rhombus : square as 1 : 1 : 1, so 4 right angles shows about 67% → ask "How many sides are the same length?" instead (4 or 2-and-2). Name the shape: add right trapezoids and one-right-angle kites so 0 right angles drops below 40%. Unit 1 angle branch: replace the rays count with "How many endpoints does ray GK have?" or drop it (keep the vertex pick). Every?: see C1-22.

**C1-05 · Major · Layer 7 · Yes/No shares outside 40–60%**
- *Evidence:* Unit 4 "Is it a trapezoid?": Yes in the trapezoid and parallelogram buckets, No only in "none", so 67% Yes in Mixed (`ClassifyingQuadrilaterals.tsx:320`). Unit 3 "Is it isosceles too?" is asked only on equilateral draws, so it is always Yes (19% of "By sides", `:385-393`). Unit 5 "many": 78% Yes, because squares and the plus have no wrong fold to show (`LinesOfSymmetry.tsx:379`, `bad.length === 0`).
- *Fix:* Unit 4: ask "Is it a trapezoid?" on kites and irregular shapes half the time (e.g. a "none" draw in 1 of 2 Name-the-shape problems), or ask "Is it a parallelogram?" on trapezoid draws. Unit 3: ask "Is it isosceles?" on equilateral (Yes) and scalene (No) draws half and half, as the Test's `isoTooQ` already does. Unit 5: see C1-22.

**C1-15 · Minor · Layer 5 · The checker's ✓/✗ covers the corner letters** (the builder's third problem; see section 0)
- *Evidence:* `u1-pr-inshape-hint.png`. It shows in every `shapeFrames`, `triFrames` and `quadFrames` hint and Show me (Units 1, 3, 4). The next step often asks "At which vertex…".
- *Fix (lab only):* when a scene has a checker, put corner names about 40 px out (add a distance prop to `Pts`, or a `cornerNames` offset). The ✓/✗ then sits between the corner and its letter.

**C1-17 · Minor · Layer 8 · Empty dashed box; drawing grid squeezed; small dots** (the builder's second problem)
- *Evidence:* section 0. At 1180×820 the drawing grid is about 270 px wide, so the tap circles (r = 18 × about 0.69) are about 25 px wide, small for a finger. At 820×1180 the grid is full size (440 px), with a 688×28 empty dashed strip above it.
- *Fix:* add `.lasc-lab .problem-visual:empty { display: none; }` (copy the Factors pair of rules, including the "keep the column" rule for 1041 px and wider). Better still, show the drawing grid itself as the problem's picture (the `visual` renders a read-only copy of the grid) so the grid uses the big column. Check the tap circles are at least 40 px at 1180×820.

### Unit 1 · Points, Lines, Rays & Angles

**C1-16 · Minor · Layer 3 · Check Q2 is the Watch's last picture**
- *Evidence:* Check Q2 is a 100° angle, first ray flat (`PointsLinesRaysAngles.tsx:122`). The "Almost a right angle" Watch ends on the same 100° angle (`nearRightFrames`: rotate −10° from 90°, base 0), answer "obtuse".
- *Fix:* Q2 uses 104° with the first ray at 15°, or 78° (answer acute).

**C1-21 · Minor · Layer 1 · 4.G.1 "draw angles (right, acute, obtuse)" is not practiced or tested**
- *Evidence:* Draw it covers segment / ray / line only (`drawProblem`). Angles are only "made" in the Explore Now you try, which is never mastered.
- *Fix:* **Needs the user's decision.** (a) Add an angle draw: tap the vertex, then one dot on each ray; judged by kind; one Practice bucket plus one Test question. (b) Leave it to MG8 Angles & Protractor's Sketching Angles unit and note that in plan.md.

### Unit 2 · Parallel & Perpendicular Lines

**C1-06 · Major · Layer 1/3 · "Which side is perpendicular to AB?" is on the Test only**
- *Evidence:* `perpSideQ` (`ParallelPerpendicularTest.tsx:109-124`). Practice "Parallel sides" asks only about parallel sides (`ParallelPerpendicular.tsx:500-545`), and so do the Check (Q3) and the Watch "Sides of a shape" (`sidesFrames`). 4.G.1 says to identify perpendicular lines in 2D figures.
- *Fix:* add a bucket `perpSide` to "Parallel sides": half the draws ask "Which side is perpendicular to AB?" on right trapezoids and one-right-angle shapes, with the checker on the hint. Add a Watch frame to "Sides of a shape" (the checker at a corner: "AD is perpendicular to AB"). Add `perpSide` to `requiredBuckets` and run `check-tab-stars.mjs`.

**C1-07 · Major · Layer 3/4 · Drawing a perpendicular line is never shown; every miss gets the same message**
- *Who it hurts:* the first-timer at Check Q4 (it gates Practice). Persona walk 1 below.
- *Evidence:* no Watch example draws a line through a point. Check Q4's blue line goes 2 right, 1 up (`Q4_DRAW`, `ParallelPerpendicular.tsx:93`). `linesJudge` gives one message for every perpendicular miss: "Not a right angle where they cross. Turn your line a little." (`linesDraw.tsx:22`). That is false when the student draws a parallel line, which never crosses. It is unhelpful when the line is far off (vertical drawn, `u2-cfu-q4-miss1..3.png`). After 3 misses the answer line shows, with no checker at the crossing to prove the right angle (`u2-cfu-q4-miss3-show.png`). Practice hint: "Turn the blue line's steps: a right angle where they cross."
- *Fix:*
  - Watch: add a frame to "Perpendicular" (or a tab): "The blue line goes 2 right, 1 up. Turn the steps: from P go 1 right, 2 down." Show the corner checker fitting.
  - `linesJudge`: give a parallel line drawn for a perpendicular task its own line ("Your line runs the same way as the blue line. They never cross. Perpendicular lines cross at a right angle."), and a general miss "From P, go {b} right and {a} down."
  - Check Q4: use a flat or 1-to-1 blue line; keep 2-to-1 lines for Practice.
  - Show-it: end with the checker at the crossing.

**C1-18 · Minor · Layer 3 · Yes/No is asked before the evidence**
- *Evidence:* "Are the lines parallel?" comes before the two gap counts (Check Q1, Practice `acrossProblem`, Test `parallelQ`). "Is it a trapezoid?" comes before counting pairs (Unit 4 Name the shape). The student guesses by eye, then counts. In parallel draws the dot 2 gap always equals dot 1 (copy).
- *Fix:* count first, decide last (gap at dot 1 → gap at dot 2 → "So are they parallel?"; pairs → "Is it a trapezoid?"), as the MG7 rule "put the Yes/No after the typed steps" says.

**C1-23 · Minor · Layer 5 · Parallel sides in a shape are judged "the same way" by eye**
- *Evidence:* `sidesFrames` draws shapes with no grid and no gap strip ("CD runs the same way as AB"). The strand rule says parallel is checked with the gap strip.
- *Fix:* draw Unit 2 shapes on the square grid (as the line pictures are) and put the gap strip on the hint frame.

**C1-19 · Minor · Layer 4 · Wrong-answer messages that give the answer or say nothing**
- *Evidence:* Unit 2 crossing, typed 2: "Check every angle around the crossing. There are 4." That states the answer after one try (`u2-pr-perp-typed2.png`). Other steps have no message for common slips: Unit 4 right angles (4 on a parallelogram), Unit 5 counts (4 for a rectangle), Unit 2 "Which side is parallel?" (an adjacent side), Unit 1 shape corners (only "all corners" has one).
- *Fix:* "There are 4 angles. Lay the checker in each one." becomes "Lay the checker in each angle around the crossing." Add `diagnose`/`why` for the slips listed, reusing the Check's lines ("The corner-to-corner folds do not match.", "The corners are slanted. The checker does not fit.", "BC meets AB at B.").

### Unit 3 · Classifying Triangles

**C1-09 · Major · Layer 5/7 · "Only 2 sides labeled" always means a right triangle**
- *Evidence (20,000 draws):* a right isosceles triangle leaves the long side unlabeled (`unit3Gen.ts:113`). That is 49% of right-triangle draws and 0% of other draws. When labels show (Practice By angles half the time, Test `byAnglesQ(s, true)`), a missing label means "right". `bothQ` says "The long side is not labeled…" in 16.5% of draws, and every one of them is a right triangle. Practice `bothProblem` says the same in its story.
- *Fix:* **Needs the user's decision** (it touches 8A). (a) **Recommended:** ask right isosceles triangles only with no labels and their ticks always on (sides by ticks), so the label count never changes. (b) Also hide one label on about half of non-right triangles in By-angles draws (sides aren't asked there), so a missing label means nothing. Remove the "not labeled" sentence from `bothQ` and `bothProblem`.

**C1-10 · Major · Layer 6/7 · "Acute triangle" draws are mostly equilateral**
- *Evidence (20,000 draws of `makeTriangle({angle:"acute"})`):* equilateral 70.5%, isosceles 24.0%, scalene 5.6%. Random scalene sides rarely pass the ≤80° picture rule (`unit3Gen.ts:96-99`, `fair`). Right scalene triangles come from only 4 triples (3-4-5, 6-8-10, 5-12-13, 9-12-15), which make only 2 shapes. A student can learn "acute = all sides equal" and miss an acute scalene triangle on the Test (`byAnglesQ`, Practice By angles "No" half).
- *Fix:* when only `angle` is given, pick the side class first (each possible one about equally), then build the triangle. For scalene acute, build from angles (e.g. 50–75° pairs) and round the sides. Add the 8-15-17 and 7-24-25 triples, or right scalene triangles with unlabeled legs.

### Unit 4 · Classifying Quadrilaterals

**C1-08 · Major · Layer 5 · No grid on quadrilaterals; the hint says "Count the squares"**
- *Evidence:* `quadFrames` / `putQuad` draw no grid (`scenes4.tsx:46-69`; screenshots `u4-pr-special-1.png`, `-3.png`). Special shapes hint: "Count the squares along each side." (`ClassifyingQuadrilaterals.tsx:362`), but there are no squares. Test `sameSidesQ` asks "Are all 4 sides the same length?" on tilted rectangles vs rhombuses with no labels, no grid and no ticks. The rhombus built from (5,0) and (3,4) can't be checked by counting even on a grid at grade 4. This is the "A hint never names a tool the student can't use" check.
- *Fix:* draw quadrilaterals on the square grid (`SqGrid`, as in Unit 2). Rhombuses with slanted sides get tick marks on the hint frame (orange, as in MG7), and the hint becomes "Look for the same mark on each side." Tests: either keep the grid plus straight-edged shapes (counting works), or label side lengths, like the triangles.

**C1-14 · Minor · Layer 3 · No Watch step checks the corners of a 4-sided shape; the Look here points to parallel pairs**
- *Evidence:* Check Q1 and Q4, step "How many right angles does it have?", point to `LOOK.pairs` ("Look here. Count the pairs of parallel sides.") (`ClassifyingQuadrilaterals.tsx:121, 233`). `pairsWatchFrames` never lays the checker. The plan says "count parallel pairs, then right angles, then same sides".
- *Fix:* add a step to "Count parallel pairs" after the trapezoid ("Lay the corner checker in each corner: 2 right angles"), give it a spot (`u4-rights`), and point both steps there.

**C1-22 · Minor · Layer 7 · "Every?" has few problems; Unit 5 squares are always Yes**
- *Evidence:* `EVERY_PAIRS` has 6 Yes and 6 No problems (target: about 15 per branch), and each follow-up is fixed by the bigger shape (4 in 59%). Unit 5: squares, the tilted square and the plus never get a wrong fold line, so a square on screen means Yes, in Practice and in Test `foldQ("many")`.
- *Fix:* add pairs (quadrilateral → trapezoid, kite → rhombus, "Is every quadrilateral a trapezoid?" etc.) and ask the follow-up about the smaller shape half the time. Unit 5: add near-miss folds for squares (a line through a corner and the middle of a side that is not opposite; or a line half a square off the middle).

### Unit 5 · Lines of Symmetry

**C1-11 · Major · Layer 4 · A wrong Yes/No tap in Practice teaches nothing; the second tap always wins**
- *Who it hurts:* the guesser.
- *Evidence:* Unit 5 "Fold it" step 0 has `hint: f.at.ask` (`LinesOfSymmetry.tsx:389`), so after a wrong tap the picture is the same. The text is the generic "Not that one. Look again." (walk: `u5-pr-fold-*.png`). The other button is then the only choice, and the fold animation never plays unless the student taps Show me. Every Practice Yes/No in the lab has no `why` for the wrong button. The checklist says "Practice two-button steps teach: a wrong Yes/No tap plays the step's show-it and keeps the same question."
- *Fix:* Unit 5: `hint: f.at.fold` (the half folding over). In every lab Yes/No, add a wrong-button `why` ("Fold it in your mind: one corner sticks out.", "Count the gap at each dot."). If the shared engine doesn't yet play the show-it on a wrong two-button Practice tap, raise it for the shared engine (one change for all labs).

**C1-20 · Minor · Layer 3 · The Check asks the rectangle's count twice**
- *Evidence:* Q2's follow-up ("How many lines of symmetry does a rectangle like this have?" → 2) and Q4's follow-up (a rectangle → 2). In Unit 2, Q2 and Q4 both ask "How many right angles…" → 4, and Q4's Show me plays Q2's picture (`ParallelPerpendicular.tsx:248`).
- *Fix:* Unit 5 Q4 draws on an isosceles triangle or the letter T (count 1). Unit 2 Q4's follow-up asks something else (C1-02), with its own picture.

### Polish

**C1-25 · Polish · Layer 8 ·** the Watch with the voice off on Slow holds each step about 9–10 s (section 0). Fine for read-aloud students, slow for readers. No change needed unless Mr. Lee wants it.

**C1-26 · Polish · Layer 5 ·** Unit 1 "Right angle?" draws three angles with 46 px rays in a 330 px box (`scenes1.tsx` `threeAnglesFrames`). On an iPad the near-right angle is tiny. Rays of 60 px or more (two rows if needed) would help, whatever C1-01 decides.

### Other Minor items

**C1-12 · Minor · Layer 7 ·** Unit 3 "Looks equilateral": the count is 3 in 48% (C1-04 family). Draw the near-miss "No" kinds evenly, and Yes about 45%.

**C1-13 · Minor · Layer 7 ·** Unit 4 Test Q3/Q7 `everyQ` "No" follow-ups are 4 in 41–43% of sittings (C1-22 fixes it).

**C1-24 · Minor · Layer 2 ·** Unit 1 Draw it step 1 says "Then add an arrow at each end that keeps going" for every kind, while the story says "Draw line segment PQ". The step line suggests arrows are always needed. Say "Add an arrow at any end that keeps going."

---

## 5. Persona walkthrough highlights

1. **First-timer, Unit 2 Check Q4** ("Draw a line through P that is perpendicular to the blue line"; blue goes 2 right, 1 up). She draws straight up from P: "Not a right angle where they cross. Turn your line a little." She tries a slant: same line. Look here takes her to the Perpendicular Watch, which shows two crossing lines but not how to draw one. On the 3rd miss the answer line appears. She copies it and passes, without learning the 1-right, 2-down turn. (`u2-cfu-q4-miss1..3.png`)
2. **Procedure-follower, Unit 2 Practice "Perpendicular?"** After two problems he sees the pattern: Yes → 4 → perpendicular, No → 0 → neither. From then on each problem is one 50/50 tap (on a slanted crossing he can't check). Two clean Mixed solves light the star. Unit 3 By angles works the same way (Yes → 1 → right triangle).
3. **Student with a gap, Unit 1 Test Q4** (an 80° angle with its first ray turned 15°, no checker, no grid). The Watch told her "Close is not a right angle. Lay the corner checker." She has no checker, so she guesses. A careful student and a careless one score the same.

## 6. What's working well (keep it)

- The shell has every December rule: read-aloud, skip-then-miss, Try one like it (with retry owed after a tapped hint, `u1-pr-inshape-hint.png`), Check stays open, Practice glow, tab stars with plain kind names, honest stars, and the Key Idea hidden on Tests.
- Inclusive definitions are carried everywhere. "Isosceles means at least 2 sides the same" and "This one has 2, so it is a trapezoid too" are in the Watch, asked in the Check and Practice, and the Test never asks "name it by its sides" of an equilateral triangle. The "True, but… a smaller ring fits" messages are excellent.
- Exact geometry: all classification uses whole-number vectors and squared lengths, and the symmetry count is computed, never typed in by hand. I found no wrong answer, explanation or Show me line in any generator.
- The corner checker, gap strip and fold are good, standard grade-4 models, drawn consistently. The red reflected outline on a wrong symmetry line is a strong way to get unstuck.
- Drawing steps accept any right drawing. Unit 1's figure judge gives a specific reason for each slip ("A ray has 1 endpoint. Take off one arrow.").
- Tests: 0 repeated keys, Yes/No exactly half per sitting, no corner checker or ticks on Test pictures.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. *(MG8 Lines & Shapes C1-01; all grades with geometry tools)* "When the strand rule says an attribute is checked with a tool (corner checker, gap strip, ticks, fold), either the student can use that tool on every Practice and Test picture, or the Test values are far enough from the boundary to judge by eye (write the margin in plan.md). A Watch that says 'don't trust your eyes' can't be followed by a Test that only allows eyes."
2. *(C1-02; all grades)* "A follow-up that the Yes/No fully decides (Yes → 4, No → 0; Yes → 'right') is a copy. Brute-force each follow-up's answer split by the Yes/No answer; if any branch has one answer above 90%, replace it."
3. *(C1-10; all grades)* "When a generator is asked for one attribute (an angle class), draw the other attributes (side class) first and evenly. Brute-force the cross-table: no pairing above 50% of the draws."
4. *(C1-09; all grades)* "A missing label, a different number of labels, or a special sentence ('the long side is not labeled') must not occur in only one answer class."
5. *(C1-08; all grades)* "A hint names only what is on the picture: no 'count the squares' without a grid, no 'lay the checker' without a checker frame."
6. *(C1-06; all grades)* Already covered by "Every Test kind and every Check idea has a Practice bucket". Add to the builder's verification: "grep each Test generator's prompt in the unit file; a prompt with no Practice twin is a finding."

## 8. What I could not check

- Real iPad speech and real finger taps (I used synthetic pointer events in headless Edge). Whether the drawing grid's 25 px tap circles are usable on a real iPad.
- The 6-size clipping and layout-jump measurements (I looked at 1180×820 and 820×1180 only), and the Explore "holds its place" timing.
- The Unit 3 and Unit 5 Checks and every Now you try in the browser (code-read only). The Unit 4 RingSort tap regions. The Module Test in the browser (brute-forced only).
- Whether the shared engine plays the show-it on a wrong two-button Practice tap in other labs (C1-11 is written for this lab).
- Real students.
