# MG8 Lines, Angles & Shape Classification: round 3 curriculum review (re-review, final round)

- **Lab:** MG8 Lines, Angles & Shape Classification (`MG8_LinesAnglesAndShapeClassificationLab`), 5 units + Module Test
- **Round:** 3 (re-review of `round-2-merged.md` + `round-2-fixes.md`). **Date:** 2026-12-17. Reviewer: math-lab-curriculum-design-checker (run as a general-purpose agent).
- **Grade band judged against:** 4th grade (text-led reasoning, vocabulary and "is it always true?" traps expected). Students at grade-4 level, any age, alone on an iPad, read-aloud on, iPad keyboard. Standards 4.G.1, 4.G.2, 4.G.3.
- **Settled and not raised again:** C1-01 (checker as a tool), C1-09, C1-18 (count first, decide last), C1-21 (Skip), the Unit 4 "Every?" fixed facts, E1-01 ("Right!" for a right No waits for Mr. Lee).
- **Evidence:**
  - Brute force: the fixer's harness re-run by me (1,500 problems per Practice bucket, 3,000 sittings per Unit Test and the Module Test).
  - Headless Edge (port 9362, own profile, closed when done), dev route `?view=lab&lab=MG8_LinesAnglesAndShapeClassificationLab`, speech stubbed and logged. I answered wrong on purpose at every step (wrong tap, wrong number, 2 misses + Show me on every other problem), then right, and read every line.
    - Practice at 1180×820: Unit 1 Right angle? (2), Angles in a shape (1); Unit 2 Perpendicular? (2), Perpendicular sides (2); Unit 3 By angles (3), By sides (2), Two names (2); Unit 4 Special shapes (2), Name the shape (2); Unit 5 Fold it (2), Draw it (1).
    - Checks: Units 1, 2, 3, 5 at 1180×820; Unit 4 at 820×1180. Unit 3 By angles row step at 820×1180.
  - Screenshots: `screenshots/round-3/` (`u{unit}-{kind}-{width}-p{n}-s{step}-{wrong|showme}.png`, `u{unit}-check-{width}-q{n}-{wrong|right}.png`, `port-u3-row-ask.png`).
  - Shared files: the fixer changed none (round-2-fixes "Shared code edited: none"), so no other lab needed a check.
- **Not walked this round:** Practice Draw it (Unit 1 and 2), Every?, the Unit Tests and the Module Test in the browser (read in code and brute-forced).

---

## 0. Status of last round's fixes

21 curriculum items were marked Fix (C2-01 … C2-21), plus E2-27 (title / tab), which touches the learning arc.
- **Fixed:** 17
- **Partly fixed:** 3 (C2-03, C2-09, C2-15)
- **Fixed, but caused a new problem:** 2 (C2-06, C2-11), both Minor
- **Not fixed:** 0

| ID | Status | Notes (new IDs are in section 4) |
|---|---|---|
| C2-01 replays give later answers (Unit 3) | **Fixed** | Wrong-tap replays now stop at their own step: "The corner checker fits one corner." / "does not fit any corner." (`u3-Byangles-1180-p3-s1-wrong.png`), "Read the 3 lengths. They are not all the same.", ticks for "Is it isosceles?". The vertex Show me plays check → fit → "The right angle at C is the biggest angle." and stops (`u3-Byangles-1180-p2-s2-showme.png`). One leftover in the Yes branch: the replay's ✓ sits on the vertex the next step asks (C3-03). |
| C2-02 vertex asked over a marked picture | **Fixed** | All By angles steps ask on the plain triangle with the checker tool; no arc, no mark (`u3-Byangles-1180-p3-s4-wrong.png` and the s1–s3 shots). |
| C2-03 "How many right angles?" tool and Show me | **Partly** | Unit 2 Perpendicular sides: fixed. The tool stays after a miss, the hint picture marks nothing, Show me lays the checker in every corner (`u2-Perpendicularsides-1180-p1-s2-wrong.png`). But Unit 1 "Angles in a shape" and Unit 4 "Special shapes" / "Name the shape" still use the ✓ / ✗ checker frame as the hint picture, so one typed miss shows the count (C3-02). |
| C2-04 false "look for a gap" line | **Fixed** | Browser: answer "both lines", pick "the green line" → "That line is perpendicular. Check the other line too."; pick "no line" → "The checker fits at a crossing on the blue line. Look again."; answer green, pick "both lines" → "Check each crossing on the blue line. The checker does not fit at both." All true. |
| C2-05 Unit 3 typed share | **Fixed** | 42.9% typed. Lengths top 16–26%; row count top 35–37%; every Unit 3 kind has a typed step. The row of 4 triangles works with the tool (`u3-Byangles-1180-p3-s4-wrong.png`). |
| C2-06 equal sides by eye | **Fixed, new problem** | The side strip is a tool on Special shapes ("Tap a side to lay the side strip on it"); Name the shape never offers rhombus / square; Test "Name it" labels lengths when rhombus / square is a choice. New: the labels themselves now tell the answer's family (C3-05), and the rhombus generator draws 16°–23° slivers (C3-04). |
| C2-07 Two names spread | **Fixed** | Count 0 / 2 / 3 at 41 / 34 / 25%; side names 41 / 34 / 25%; angle names 39 / 35 / 26%. |
| C2-08 Unit 3 Test follow-ups | **Fixed** | Every Unit 3 Test follow-up ≤ 51% (lengths 13–26% top, counts 51%, vertex 35–42%). |
| C2-09 perpendicular branches | **Partly** | Yes branch: both / green 52 / 48. No branch: "no line" 64% in Practice and 65% in the Unit 2 Test follow-up (C3-08). |
| C2-10 / E2-27 "Parallel sides" title | **Fixed** | Title and tab "Perpendicular sides"; check-tab-stars passed in round 2, tab shows in the picker. |
| C2-11 hint pictures that don't change | **Fixed, new problem** | Unit 2 pairs (gaps2), Unit 4 hint text and Unit 5 dashed candidate folds all work. New: Unit 5's "corner to corner" folds are the picture box's diagonals, not the shape's corners (C3-07). |
| C2-12 "One pair would meet" on 0-pair shapes | **Fixed** | Browser: "Check both pairs. Each pair would meet if they kept going." (Unit 4 Name the shape). |
| C2-13 Draw it hint prints the gap | Fixed (code) | `scenes2.tsx:670` hint frame "Count the squares along the strip." with no number. Not walked in the browser this round. |
| C2-14 sideways scroll after drawing | Fixed (fixer's walk) | Not re-measured by me. |
| C2-15 tap circles overlap | **Partly** | Circles shrink (44–58 px measured at 820×1180 on the row of 4), but on a thin rhombus two pairs of circles still overlap (`u4-Specialshapes-1180-p1-s1-wrong.png`) (C3-04). |
| C2-16 ✗ on triangle letters | Fixed | ✗ sits beside A, B, C on triangles (`u3-Byangles-1180-p3-s1-wrong.png`). Unit 1 shapes still put ✗ on the letters (C3-10). |
| C2-17 Draw it count Show me | Fixed | Show me: "2 folds match." with every fold drawn. |
| C2-18 Draw it miss repeats hint | Fixed (code + fixer's walk) | Check miss adds the step; Practice miss gives only the reason. |
| C2-19 busy strip replay | Fixed (code) | `scenes4.tsx` strip frames clear ✓ / ✗, marks and arrows. |
| C2-20 Unit 2 grid margin | Fixed | Grid reaches one square past the shape (`u2-Perpendicularsides-1180-p1-s2-wrong.png`). |
| C2-21 "A B" chip | Fixed | Chips and explain lines show "CD" (`u2-check` and Practice shots). |

---

## 1. Verdict

**Ready for students after one Major fix.** The round-2 fixes held up in the browser: Unit 3 no longer hands out later answers, the checker stays in the student's hands, every typed step has its own wrong-answer reason (0 fall-throughs in 1,500 draws per bucket), and every Test has 0 repeats with Yes at 50%. The one real problem left is in the **Checks**: in Units 1–4, a student who skips the Watch and misses Check question 1 is shown a Watch step that states that question's answer ("…dot 1 to the green line: 3", "2 pairs. It is a parallelogram.", "All 3 sides are 6 cm", "This is a ray") (C3-01).

**0 Blocker, 1 Major, 8 Minor, 3 Polish.** Nothing needs the user's decision; C3-06 is a lead call.

## 2. Top changes that would most help students learn (ranked)

1. **C3-01 (Major): change the Check numbers so no Look here states the answer.** Unit 2 Q1 (gap 3 = the Watch's 3), Unit 4 Q1 (a parallelogram, as in the Watch), Unit 3 Q1 (equilateral, as in the Watch) and Q2 (the Watch's own 6-8-10 triangle), Unit 1 Q1 (the Watch's ray frame says "This is a ray").
2. **C3-02: units 1 and 4 hint pictures for "How many right angles?" show the ✓ / ✗ count.** Use the Unit 2 fix (plain picture + tool after a miss).
3. **C3-03: By angles, Yes branch: the next two steps are already answered.** The replay ✓ marks the vertex, and "Name it by its angles" is "right triangle" every time after a Yes.
4. **C3-04: thin rhombuses (16°–23°)** are hard to see and their tap circles overlap.
5. **C3-06: Unit 1 "What is it?" angle draws have no typed step** (Unit 1 is 39.7% typed).

## 3. Scorecard (changed parts weighted most)

| Unit | L1 Standards | L2 Audience | L3 Arc | L4 Unstuck | L5 Pictures | L6 Math | L7 Mastery | L8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Points, Lines, Rays & Angles | OK (C1-21 skipped) | Strong | **Weak** (Check Q1 Look here names the answer, C3-01) | OK (hint shows the count, C3-02) | OK (C3-10) | Strong | OK (39.7% typed, C3-06) | OK |
| 2 Parallel & Perpendicular | Strong | Strong | **Weak** (Check Q1 Look here = answer 3, C3-01) | Strong | Strong | Strong | OK (C3-08) | Strong |
| 3 Classifying Triangles | Strong | Strong | **Weak** (Check Q1/Q2 Look here, C3-01) | Strong | Strong | Strong | OK (Yes branch settled, C3-03) | OK (row off screen at portrait, C3-09) |
| 4 Classifying Quadrilaterals | Strong | Strong | **Weak** (Check Q1 Look here = "2 pairs, parallelogram", C3-01) | OK (C3-02) | OK (slivers, C3-04) | Strong | OK (label tell, C3-05) | OK (overlapping circles) |
| 5 Lines of Symmetry | Strong | Strong | Strong | OK (C3-07) | Strong | Strong | OK | Strong |

---

## 4. All findings

### Whole lab (Checks)

**C3-01 · Major · Layer 3/4 · A Check question's Look here plays a Watch step that states that question's answer (Units 1–4)**
- *Who it hurts:* the procedure-follower who skips the Watch (most students; the Watch is skippable, "Skip, then miss"). Their first miss on Check Q1 locks the Check and plays the Look-here step, which says the number or name they were asked for. They copy it and pass the gate without counting.
- *Evidence (browser, voice log, 1st miss on Q1 with the Watch not played):*
  - **Unit 2 Q1** "How many squares apart are the lines at dot 1?" answer 3 (`Q1_LINES` gaps 3 then 1, `ParallelPerpendicular.tsx:102`). Look here (`LOOK.par`, `WATCH_PAR` gaps 3 and 3, `scenes2.tsx:156`) says: "Count the squares straight down from dot 1 to the green line: **3**. 3 squares apart" (`u2-check-1180-q1-wrong.png`).
  - **Unit 4 Q1** "How many pairs of parallel sides does it have?" on a 5-4-5-4 parallelogram, answer 2, follow-up name "parallelogram". Look here (`LOOK.pairs`, `lookFrom: ex.p.at.two`, `ClassifyingQuadrilaterals.tsx:49`) says "**2 pairs. It is a parallelogram.** 2 pairs" (`u4-check-820-q1-wrong.png`, Watch at step 8 of 9).
  - **Unit 3 Q1** "How many sides are the same length?" (7-7-7, answer 3, follow-up "Is it isosceles too?"). Look here (`LOOK.sides`, the 6-6-6 example) says "All **3** sides are 6 cm. An equilateral triangle." **Unit 3 Q2** "Is this a right triangle?" uses `fixedTri([8, 10, 6], 180)` (`ClassifyingTriangles.tsx:76`), the same 6-8-10 triangle as the Watch's right example (`scenes3.tsx:180`); its Look here (`LOOK.angles`, `lookFrom: ex.a.at.right`) ends "1 right angle: a **right triangle**."
  - **Unit 1 Q1** "How many endpoints does this figure have?" (ray MN, answer 1, follow-up "So what is it?" → a ray). Look here ends "It never stops. **This is a ray.**"
  - Unit 5 Q1 is clean ("Fold the shape on the dashed line.").
- *Fix (the "Watch and Check differ in every in-between answer" check):*
  - Unit 2: Q1 gaps 4 then 1, e.g. `{ a1: 1, b1: 3, a2: 5, b2: 4 }` (not 3 = Watch parallel, not 5 / 2 = Watch "not touching yet"). Re-check the Q1 parts' replay captions.
  - Unit 4: keep the Q1 shape and point its Look here at the Watch's method step ("Count the pairs of parallel sides", step 1), not the result frame `at.two`; or give Q1 a shape whose count and name differ from the Watch frame it opens (a trapezoid, while the Look here opens the 2-pair frame).
  - Unit 3: keep Q1 equilateral but point its Look here at the isosceles example ("2 sides are 7 cm"), and point Q3 (isosceles 6-10-6, answer 2) at the equilateral example. Q2: use a 9-12-15 or 5-12-13 right triangle (not 6-8-10).
  - Unit 1: Q1 Look here stops one frame earlier (the frame before "This is a ray"), or Q1 asks about a line segment while the Look here plays the ray.
  - Then brute-force every Check part: the Look-here step's caption, voice and labels never contain that part's answer or any of its follow-ups' answers (target 0).

### Unit 1 · Points, Lines, Rays & Angles

**C3-02 · Minor · Layer 4/5 · "How many right angles?" hint picture shows the ✓ / ✗ count after one typed miss (Units 1 and 4)** (C2-03 partly)
- *Evidence:* Unit 1 "Angles in a shape" step 1 hint = `f.at.checkDo` (`PointsLinesRaysAngles.tsx:637`, `scenes1.tsx:463`: checker lit in every corner with ✓ / ✗). After typing 3 for a 2-right-angle shape the picture shows ✓ at A and D, ✗ at B and C (`u1-Anglesinashape-1180-p1-s1-wrong.png`). Unit 4 Special shapes step 1 and Name the shape step 3 use `f.at.check` as the hint (`ClassifyingQuadrilaterals.tsx:404, 452`): 4 ✓ on a square (`u4-Specialshapes-1180-p2-s1-wrong.png`), 4 ✗ on a rhombus (`…-p1-s1-wrong.png`). One typed miss does not owe a retry, so the student copies the count and moves on. Unit 2 Perpendicular sides already does it the round-2 way (plain picture + tool).
- *Fix:* hint = the ask frame with the tool kept (`toolOnHint`), as in `perpSideProblem` (`ParallelPerpendicular.tsx:741`). Keep the ✓ / ✗ frames for Show me only.

**C3-06 · Minor · Layer 7 · "What is it?" angle draws (25% of the kind) have no typed step; Unit 1 is 39.7% typed**
- *Evidence:* `figureProblem` angle branch has two picks ("What is it?" → an angle 100%, "Which point is the vertex?") and no number step (`PointsLinesRaysAngles.tsx:424-468`). Brute force: Unit 1 typed share 7142 / 18000 = 39.7%. Checklist: "Every draw of every Practice group has a typed step." (The fixer noted this as "noticed, not fixed".)
- *Fix (lead call):* in the angle branch draw 2 or 3 rays from one point and ask "How many angles do you see?" (2 rays → 1, 3 rays → 3; Unit 1 already teaches three-ray angles, C1-26), or drop the angle draw from this kind (angles are covered by Right angle? and Angles in a shape).

**C3-10 · Polish · Layer 5 · Unit 1 shapes: ✗ sits on the corner letters**
- *Evidence:* `u1-Anglesinashape-1180-p1-s1-wrong.png`: the ✗ crosses "B" and touches "C"; B sits against the top of the picture. C2-16 moved triangle letters (54 px) but `shapeFrames` still uses `gap: 36` (`scenes1.tsx:461`).
- *Fix:* the same `LETTER_GAP` as triangles, and one more grid row of margin at the top.

### Unit 2 · Parallel & Perpendicular Lines

**C3-08 · Minor · Layer 7 · "Which line is perpendicular?" No branch: "no line" 64% (Practice) and 65% (Unit 2 Test follow-up)** (C2-09 partly)
- *Evidence:* brute force: Practice oblique bucket "no line" 64% / orange 36%; Unit 2 Test Q1 and Q9 No follow-up "no line" 65%. Above the 60% line for a two-value branch; always tapping "no line" after a No is right 2 times in 3.
- *Fix:* orange 45% / no line 55% in `makeThreeLinesFor` (the count after it is then 4 / 0 at 45 / 55, still inside 40–60%).

### Unit 3 · Classifying Triangles

**C3-03 · Minor · Layer 7/4 · By angles, Yes branch: the replay marks the vertex the next step asks, and "Name it by its angles" is always "right triangle"**
- *Evidence:*
  - Brute force: "Name it by its angles" in By angles is "right triangle" in 50% of draws, every one of them after "Is it a right triangle? Yes". That step repeats step 1 (checklist: "a follow-up never repeats ANY earlier step").
  - A wrong tap on step 1 (Yes draw) plays check → fit, which ends with ✓ on the right-angle vertex; step 2 then asks "At which vertex is the right angle?" (same in the Check: `u3-check-1180-q3-wrong.png` shows ✓ at A, then "At which vertex is the right angle?" → A).
- *Fix (pick one):*
  - Yes branch step 2 asks "Which side is across from the right angle?" (side-name buttons; it is the longest side; this sets up "the biggest angle is across from the longest side", which the No-branch hint already uses), and step 3 asks "Name it by its sides." (labels are on half the draws; use labeled triangles in the Yes branch). Same step count in both branches.
  - Or order the kind as "Name it by its angles" (3-way pick, the real skill) → "At which vertex is the biggest angle?" (one prompt for all) → row count, and move the Yes / No to its own small bucket.
  - Check Q2: the follow-up after "Yes" asks "Which side is across from the right angle?" instead of the vertex.

**C3-09 · Minor · Layer 8 · At 820×1180 the row of 4 triangles is mostly off screen when its question is asked**
- *Evidence:* `port-u3-row-ask.png`: after steps 1–3 are done, the step-4 box sits at the bottom; only the bottom of triangles 3 and 4 shows above the question. With the iPad keyboard open the row is gone. The student must scroll up to use the tool, then down to type.
- *Fix:* for this step, collapse the done step cards to one line each, or keep the picture sticky above the active step in portrait. (If this is the shared engine's portrait layout, log it for Stage 6; the 4-step By angles kind is where it hurts most.)

**C3-11 · Polish · Layer 5 · Same-length ticks stay on the checker frames**
- *Evidence:* `u3-Byangles-1180-p2-s2-showme.png`: an angles Show me draws orange ticks on two sides (the `ticks` frame lit them and `check` / `fit` / `big` never turn them off, `scenes3.tsx:77-121`). Not an answer, but extra marks in an angles problem.
- *Fix:* `sc.g("tk", { lit: 0 })` before the `check` frame (and back on for Two names' last step if wanted).

**C3-12 · Polish · Layer 8 · Row numbers still touch a tap circle**
- *Evidence:* `u3-Byangles-1180-p3-s4-wrong.png`: "4" sits on the edge of triangle 4's top-left circle.
- *Fix:* place the number in the cell's corner farthest from that triangle's nearest vertex, or shrink the triangle box by 10 px more.

### Unit 4 · Classifying Quadrilaterals

**C3-04 · Minor · Layer 5/8 · Thin rhombuses (16°–23°) and overlapping tap circles** (C2-15 partly)
- *Evidence:* `unit4Gen.ts:58-61`: rhombus type 1 is `parallelogramFrom([a, b], [b, a])`, a, b in 1–4. (3, 4) / (4, 3) gives a 16° rhombus and (2, 3) / (3, 2) a 23° one: 4 of the 12 type-1 pairs, about 1 rhombus in 9. `u4-Specialshapes-1180-p1-s1-wrong.png`: a 16° sliver whose B and D circles overlap each other and the cards; the side strip and checker are hard to place. Tests draw from the same generator.
- *Fix:* reject rhombuses (and parallelograms) whose smallest angle is under 30° in `makeQuad`; re-run the Special shapes spreads after.

**C3-05 · Minor · Layer 7 · Test "Name it": written-on side lengths tell the answer's family**
- *Evidence:* `nameQ` labels lengths only when the kind is rectangle, rhombus or square (`ClassifyingQuadrilateralsTest.tsx:61-69`). So "lengths written on" means the answer is rectangle / rhombus / square, and "no lengths" means it never is. Practice never writes lengths on 4-sided shapes (it uses the strip tool), so this Test-only convention is also unpracticed (checklist: Test-only conventions appear in about half of Practice draws).
- *Fix:* also label about half of the parallelograms and trapezoids drawn with whole-number sides (`makeLabeled` already exists), so labels don't predict the family. In Practice Special shapes, write the lengths on about half the draws (and the strip tool on the other half).

### Unit 5 · Lines of Symmetry

**C3-07 · Minor · Layer 4/5 · "Corner to corner" means two different things**
- *Evidence:* the help picture draws the candidate folds as the picture box's diagonals (`candidateFolds`, `geometry.ts:378-389`). On a diamond rhombus those slanted lines touch no corner, while the rhombus's real corner-to-corner folds are the up-and-down and side-to-side lines (`u5-Foldit-1180-p1-s2-wrong.png`). The rhombus miss line "Only the corner-to-corner folds match" (`LinesOfSymmetry.tsx:346`) then points at the wrong lines in the student's eyes.
- *Fix:* draw the corner-to-corner candidates through the shape's own opposite corners (for 4-sided shapes), and keep "up and down / side to side" through the middle. Re-read `countSlip` against the new picture.

---

## 5. Persona walkthrough highlights

1. **The procedure-follower, Unit 2 Check.** He skips the Watch and types 2 for "How many squares apart at dot 1?". The Check greys out and plays the Watch: "Count the squares straight down from dot 1 to the green line: 3." He types 3: "Yes! 3 squares apart." He never counted (`u2-check-1180-q1-wrong.png`). The same happens in Unit 4 ("2 pairs. It is a parallelogram.") and Unit 3 ("All 3 sides…").
2. **The guesser, Unit 4 Special shapes.** He types 5 right angles on a square. The message is good ("It has only 4 corners."), but the picture now shows 4 green ✓. He types 4 and moves on (`u4-Specialshapes-1180-p2-s1-wrong.png`). In Unit 2, the same slip leaves him with the plain shape and the tool, which is the better design.
3. **The student with a gap, Unit 3 By angles.** She taps No on a right triangle. The replay lays the checker and ends with ✓ at C; the next question asks where the right angle is (C), then "Name it by its angles" (right triangle). Two of the four steps are free after one wrong tap; the row of 4 triangles at the end is real work and she has to use the tool for it.

## 6. What's working well (keep it)

- **Unit 3 is now a strong unit:** every step asks on a clean picture with the checker tool, replays stop at the step's own decision, the vertex Show me plays check → fit → biggest angle, and the new row of 4 triangles makes the student use the tool on 12 corners (count spread 0–4, top 37%).
- **Wrong-answer reasons everywhere:** 0 typed steps fall through to the engine's generic line (1,500 draws per bucket, answer ±1 and +2). New lines are true and specific: "That line is perpendicular. Check the other line too.", "It has only 4 corners.", "Check both pairs. Each pair would meet if they kept going.", "That side is across from it. They do not meet at a corner."
- **The checker as a tool** stays after a miss on every step that says "lay the checker" (Units 2 and 3), and the side strip tool works on Special shapes.
- **Tests:** 0 repeats in 3,000 sittings of every Unit Test and the Module Test; Yes 50–51% in every Test; Unit 3 follow-ups now spread (lengths top 13–26%).
- **Typed share:** Unit 2 47%, Unit 3 43% (was 27%), Unit 4 47%, Unit 5 50%.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. *(MG8 Lines & Shapes C3-01; all grades)* "For every Check question, read the Watch step its Look here opens (caption, voice, picture labels) against that question's answer and every follow-up's answer. A match is a finding even when the numbers come from a different example: give the Check its own numbers and shape kind (never the Watch's triangle, gap or count), or point the Look here at the method step before the result."
2. *(C3-02; all grades with a hands-on tool)* "When a tool's teaching frame marks results (✓ / ✗ in each corner), a typed count's hint picture is the plain picture with the tool, not that frame; the marked frame is for Show me."
3. *(C3-04; grades 3–5 geometry)* "Generated polygons the student checks corner by corner have every angle at least 30° and every pair of tap targets at least 44 px apart; reject and redraw slivers."
4. *(C3-05; all grades)* "A Test picture convention (written-on lengths, labels) is used on right and wrong answer families alike, so its presence predicts nothing, and it appears in Practice too."

## 8. What I could not check

- Real iPad speech and finger taps (synthetic events; speech stubbed and logged).
- The 6-size clipping pass; I measured only 1180×820 and 820×1180 (no sideways scroll at either; row tap circles 44–58 px).
- In the browser: Practice Draw it (Units 1, 2), Every?, the Unit Tests and the Module Test (code + brute force only).
- Whether the portrait scroll in C3-09 is the shared engine's layout for every lab.
- Real students.
