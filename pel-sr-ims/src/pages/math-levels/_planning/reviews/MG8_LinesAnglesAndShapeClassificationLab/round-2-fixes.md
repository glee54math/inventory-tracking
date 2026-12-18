# MG8 Lines, Angles & Shape Classification: round 2 fixes (2026-12-17)

This is the fixer pass on `round-2-merged.md`. Its sources are `round-2-curriculum.md` (C2-xx) and `round-2-english.md` (E2-xx).
Paths are relative to `src/pages/math-levels/MG8/LinesAnglesAndShapeClassificationLab/` unless they start with `MG8/`, `shared/` or `_planning/`.

## Summary

- **Fixed:** all 9 Major items (C2-01 to C2-06, C2-08, E2-27, E2-26 for every line the lab speaks) and every Minor and Polish item in both reports (C2-07, C2-09 to C2-21, E2-28 to E2-38). The round 1 items still marked "partly" (C1-02, C1-04, C1-08, C1-15) are closed through C2-08 / C2-09, C2-05 / C2-07, C2-06 and C2-16.
- **Partly:** E2-25 / E2-26 on answer buttons.
  - The pause is fixed: side-name buttons and Yes / No buttons are now plain buttons, so the reader stops after each one ("C D. ¦ A B. ¦ B C.", "Yes. ¦ No.").
  - A plain button that starts with A ("A B") still goes to the voice as a bare "A". Inside the lab's own sentences A is spelled "eigh" ("Check eigh B with C D", "D eigh is perpendicular to eigh B"). The cause in the button is shared; see "Shared causes".
- **Found in the walk and fixed** (not on the merged list, same rules):
  - On a Check miss, a typed "How many right angles?" no longer shows the checker's ✓ / ✗ marks (the count). The tool stays instead (C2-03 rule), in Unit 1 Check Q3 and Unit 4 Check Q1 and Q4.
  - Every typed Practice step now has its own reason for a wrong number. The engine's "Not yet. Look at the diagram and try again." no longer shows anywhere in the lab (the brute-force check below found 22 steps that fell through to it).
  - "How many right angles?" counts above the number of corners say "It has only 4 corners."
  - The answer to the Show me for "At which vertex is the biggest angle?" no longer passes a frame that names the triangle.
  - In the row of 4 triangles, the numbers no longer sit on a corner's tap circle.
  - The wrong-dot reason no longer repeats the hint word for word.
- **Shared code edited:** none. `shared/**` and `lab-base.css` are unchanged. The glossary edits touch this lab's four entries only.
- **Needs Mr. Lee:** E1-01 ("Right!" for a right No in a right-angle lab) is still open from round 1. This pass did not touch it.

## Items

| ID | Status | Change | Where |
|---|---|---|---|
| C2-01 | Fixed | Every Unit 3 replay and Show me now stops at the frame made for its own step. The isosceles replay goes ask → ticks. Looks equilateral goes ask → read ("Read the 3 lengths. They are (not) all the same."). By angles: "Is it a right triangle?" goes check → fit ("The corner checker fits one corner."). The vertex Show me goes check → big. The "biggest angle" frame now comes **before** the frame that names the triangle, and it no longer says "It is obtuse". Check Q2 goes check → fit. Check Q4 goes ask → read. | `diagrams/scenes3.tsx` `triFrames` (`read`, `fit`, `big` before `angles`); `units/ClassifyingTriangles.tsx` `sidesProblem`, `nearMissProblem`, `anglesProblem`, Check |
| C2-02 | Fixed | All By angles steps ask on the plain triangle with the corner checker tool. No arc and no mark sits on the vertex being asked. The tool stays after a miss (`toolOnHint`). | `ClassifyingTriangles.tsx` `anglesProblem` (`p(f.at.ask, f.at.ask, …, { spots: true })`) |
| C2-03 | Fixed | "How many right angles does the shape have?": the tool stays on the hint picture and after a miss. The hint marks nothing. Show me lays the checker in all 4 corners of this shape (✓ / ✗), then marks the right angles: "It fits at A and D. 2 right angles." Also applied to every other typed right-angle count with the tool: Unit 1 "Right angle?" count and "Angles in a shape", Unit 2 "Perpendicular?" count, Unit 4 Name the shape / Special shapes, and the miss picture of Unit 1 Check Q3 and Unit 4 Check Q1 / Q4. | `diagrams/tool.tsx` (`toolOnHint`); `diagrams/scenes2.tsx` `sidesFrames` (`allCards`, `rights`); `units/ParallelPerpendicular.tsx` `perpSideProblem`, Check Q3; `PointsLinesRaysAngles.tsx:219, 560, 637`; `ClassifyingQuadrilaterals.tsx` `s()` helpers, Check `:128`, `:247` |
| C2-04 | Fixed | Every reason in "Which line is perpendicular to the blue line?" is now true and says something about the line picked. If the student picks a line that is perpendicular when the answer is "both lines": "That line is perpendicular. Check the other line too." If the student picks "no line" when one line fits: "The checker fits at a crossing on the blue line. Look again." The Yes branch is green / both 50 / 50, so no answer is above 52%. | `ParallelPerpendicular.tsx` `threeLinesProblem` `whyBy`; `lib/unit2Gen.ts` `makeThreeLinesFor` |
| C2-05 | Fixed [lead call] | (a) By sides and Two names type a length after the count. When sides match: "How long is each of the matching sides? ☐ cm". When none match: "How long is the longest side?" (b) By angles ends with a row of 4 triangles, each with the tool: "How many of these triangles are obtuse triangles?" (also right / acute). Typed share for Unit 3: 27% → **42.9%**. No length is above 25%, and the row count tops at 36%. | `ClassifyingTriangles.tsx` `lenStep`, `makeRow`, `ROW_HINT`, `ROW_WHY`; `diagrams/scenes3.tsx` `rowFrames` |
| C2-06 | Fixed | The side strip is now a **tool** on the Special shapes picture: "Tap a side to lay the side strip on it." It stays after a miss. "Name the shape" (no lengths written on) leaves rhombus and square off its buttons. Test "Name it" questions write the side lengths on whenever rhombus or square is a button. Rectangles and parallelograms have side lengths at least 25% apart. | `diagrams/tool.tsx` (`sideSpots`, strip tap targets, `stripPic`); `diagrams/scenes4.tsx` `quadFrames` (`sides`); `ClassifyingQuadrilaterals.tsx` `nameChoices`, `specialProblem`; `ClassifyingQuadrilateralsTest.tsx` `choices`, `nameQ`; `lib/unit4Gen.ts` `makeQuad` |
| C2-07 | Fixed | Two names draws the side class first: equilateral 25%, isosceles 35%, scalene 40%. The fixed pairs are gone. The count step is now 0: 41%, 2: 32%, 3: 27%. The angle names are 40 / 34 / 27%. | `ClassifyingTriangles.tsx` `bothPair` |
| C2-08 | Fixed | The Unit 3 Test follow-ups no longer follow from the Yes / No. Looks equilateral: Yes → "How long is each side?", No → the count. Isosceles too?: Yes → "How long is each of the matching sides?", No → "How long is the longest side?" The most common answer is now 14–25% (it was 100%). | `ClassifyingTrianglesTest.tsx` `equilateralQ`, `isoTooQ` |
| C2-09 | Fixed | Perpendicular buckets: the Yes branch is green / both 50 / 50. The No branch is orange 35% / no line 65%, so its right-angle count is 0 / 4 at 50 / 50. | `lib/unit2Gen.ts` `makeThreeLinesFor` |
| C2-10 / E2-27 | Fixed | The problem title is "Perpendicular sides", on its own Practice tab next to "Parallel sides". The merged list asked for its own tab, so the curriculum report's "Sides of a shape" single tab was not used. check-tab-stars passes. | `ParallelPerpendicular.tsx` `perpSideProblem`, `problemTypes` |
| C2-11 | Fixed | Hint pictures now change. Unit 2 pairs: the strips go on the second pair too (`gaps2`). Unit 4 name hint: "Check what it has: parallel sides, right angles, sides the same. Pick the name that tells the most." (no rings named). A true but not-best name says "True, but another name tells more about it." Unit 5 fold count: the folds to try are drawn in gray (`cands`). | `scenes2.tsx` `sidesFrames`; `ClassifyingQuadrilaterals.tsx` `nameStep`; `scenes5.tsx` `allLinesFrames`; `LinesOfSymmetry.tsx` |
| C2-12 | Fixed | With 0 pairs: "Check both pairs. Each pair would meet if they kept going." (Units 2 and 4) | `ParallelPerpendicular.tsx` `inShapeProblem`; `ClassifyingQuadrilaterals.tsx` `pairsStep` |
| C2-13 | Fixed | The Draw it (parallel) hint frame shows the gap strip with no number. The number appears only in Show me. | `scenes2.tsx` `drawLinesFrames` (`hint`); `ParallelPerpendicular.tsx` `drawProblem` |
| C2-14 | Fixed (verified) | The walk measured no sideways scroll after drawing at 1180×820 or 820×1180 (page and picture boxes, 6 parallel / perpendicular drawings). | walk logs below |
| C2-15 | Fixed | Tap-circle radius = max(22, min(29, half the distance to the nearest corner − 1)). Circles near each other shrink but stay at least 44 px across. | `tool.tsx` `tapCircles` |
| C2-16 | Fixed | Triangle corner letters sit 54 px out (`LETTER_GAP`), so a ✗ / ✓ lands beside the letter, not on it (`u3-Byangles-820-p1-s2-showme.png`). | `scenes3.tsx` |
| C2-17 | Fixed | Draw it Show me plays every fold that matches. The hint shows the folds to try. Show me says "4 folds match." | `LinesOfSymmetry.tsx` `drawProblem` |
| C2-18 | Fixed | A Practice drawing miss gives only the reason ("These lines would meet. They are not parallel." / "Not a right angle where they cross."). The step is in the hint. The Check miss adds the step ("From P, go 1 right and 1 down."). | `diagrams/linesDraw.tsx` `linesJudge(t, withStep)` |
| C2-19 | Fixed | The side-strip replay hides the checker ✓s, corner marks and parallel arrows before the strips come in. | `scenes4.tsx` `quadFrames` |
| C2-20 | Fixed | Unit 2 shape grids reach one square past the shape. | `scenes2.tsx` `sidesFrames` |
| C2-21 | Fixed | Side names on buttons and chips use a hair space ("A B" looks like "AB"). The answer chip and explain line match. | `diagrams/kit.tsx` `hairName`; `ParallelPerpendicular.tsx`, `ParallelPerpendicularTest.tsx` |
| E2-25 | Partly | The run-on is fixed: side-name buttons (Unit 2 Practice and Test) and every Yes / No button (`ynStep`, `yesNoStep`) are plain buttons, so the reader stops after each. Logged: "C D. ¦ A B. ¦ B C.", "Yes. ¦ No." (it was "Yes No"). The shared cause is still there for other labs. | `units/testKit.ts` (`yesNo`); `ParallelPerpendicular*.tsx` |
| E2-26 | Partly | `Seg` and every lab sentence speak letters with A spelled "eigh" (`sayLetters`): speakableText gives "eigh B", "D eigh". A plain **button** "A B" still reaches the voice as "A B", because the shared reader reads a leading capital A as the article. It needs a shared fix, and a real iPad listen is still open. | `diagrams/kit.tsx` `sayLetters`, `Seg`; `diagrams/figDraw.ts` `said` |
| E2-28 | Fixed | "What number goes in the blank?" | `ClassifyingQuadrilateralsTest.tsx` FACTS |
| E2-29 | Fixed | The button is "no line". The Check option, the Test and Practice follow suit, and the wrap-up says "No line is perpendicular to the blue line." The Watch keeps "We call that neither." | `ParallelPerpendicular.tsx`, `ParallelPerpendicularTest.tsx` |
| E2-30 | Fixed | See C2-04. | |
| E2-31 | Fixed | "The blue line goes 1 right and 1 up. For your line, swap the numbers. Up becomes down. From P, go 1 right and 1 down." Same wording in the Watch caption and the Look here. | `linesDraw.tsx` `drawHint`; `scenes2.tsx`; `ParallelPerpendicular.tsx` LOOK |
| E2-32 | Fixed | Fold count on a rhombus-like shape: "Only the corner-to-corner folds match. Check the others again." On a rectangle: "The corner-to-corner folds do not match." | `LinesOfSymmetry.tsx` `countSlip` |
| E2-33 | Fixed | Draw explain "You drew line segment AB." uses `Seg`. The Test result text uses hair-space names. Each Test explain names the figure ("Ray PQ has one arrow, past Q."). | `PointsLinesRaysAngles.tsx`, `PointsLinesRaysAnglesTest.tsx` |
| E2-34 | Fixed | "The corner checker fits one corner: a right triangle." | `ClassifyingTriangles.tsx` `anglesPick` |
| E2-35 | Fixed | "Look here. Not parallel and not perpendicular: we call that neither." and "Turn the green line…" | `ParallelPerpendicular.tsx` LOOK; `scenes2.tsx` |
| E2-36 | Fixed | Units on numbers: "The gap is 3 squares at both dots.", "Your line stays 2 squares from the blue line.", "8 cm." | `ParallelPerpendicular*.tsx`, `ClassifyingTriangles.tsx` |
| E2-37 | Fixed | "Some corners only look square. Look for a gap at the checker." (Unit 4). "Find the biggest angle. It is across from the longest side." / "The angle at A is not the biggest. Look again." "Do not go by how it looks. Read all 3 lengths." | `ClassifyingQuadrilaterals.tsx`, `ClassifyingTriangles.tsx` |
| E2-38 | Fixed (widened) | Lab reasons for counts below and above the answer: "Lay the checker at each crossing. It fits at more of them." This round also gave **every** typed Practice step a lab reason (brute force: 22 steps fell through to the engine line; now 0). New lines: "Count again. Touch each square as you count." (gaps), "Read the number written on the side." (lengths), "Check each triangle again. Is one angle bigger than the checker?" (row), "Look at each end. Does it stop at a dot?" (endpoints), the Every? facts (`factWhy`), "It has only 4 corners." | `ParallelPerpendicular.tsx:475, 486, 849`; `ClassifyingTriangles.tsx` `countStep`, `lenStep`, `ROW_WHY`; `PointsLinesRaysAngles.tsx:605, 654, 749`; `ClassifyingQuadrilaterals.tsx:347`, Every?; `ClassifyingQuadrilateralsTest.tsx` `factWhy` |

## Changed files (no shared files)

- `diagrams/kit.tsx`: `sayLetters`, `HAIR`, `hairName`; `Seg` speaks with `sayLetters`.
- `diagrams/figDraw.ts`: `said` uses `sayLetters` (exported).
- `diagrams/tool.tsx`: rewritten.
  - The side strip tool (`SideSpot`, `sideSpots`, `stripPic`).
  - Spaced tap circles (`tapCircles`).
  - `PicStep.toolOnHint`, so the tool stays on the hint picture.
- `diagrams/scenes2.tsx`: `sidesFrames` (grid margin, `gaps2`, `allCards`, `rights`), Watch captions, the parallel hint frame.
- `diagrams/scenes3.tsx`: letter gap, `triFrames` (`read`, `fit`, `big` before `angles`), new `rowFrames`.
- `diagrams/scenes4.tsx`: clean strip frame, `sides` spots.
- `diagrams/scenes5.tsx`: `cands` frame.
- `diagrams/linesDraw.tsx`: `drawHint` swap wording, `linesJudge` / `linesDrawSpec` `withStep`.
- `lib/unit2Gen.ts`: three-lines weights.
- `lib/unit4Gen.ts`: rectangle and parallelogram side lengths at least 25% apart.
- `units/PointsLinesRaysAngles.tsx`, `PointsLinesRaysAnglesTest.tsx`.
- `units/ParallelPerpendicular.tsx`, `ParallelPerpendicularTest.tsx`.
- `units/ClassifyingTriangles.tsx`, `ClassifyingTrianglesTest.tsx`.
- `units/ClassifyingQuadrilaterals.tsx`, `ClassifyingQuadrilateralsTest.tsx`.
- `units/LinesOfSymmetry.tsx`.
- `units/testKit.ts`: Yes / No as plain buttons (`yesNo`). `namedChoice` is now unused and kept.
- Planning:
  - `_planning/Grade-4/LinesAnglesAndShapeClassificationLab/plan.md` (a "Round 2" line in each unit).
  - `vocabulary.md` ("no line", "turn", "swap the numbers", side strip tool, matching / longest side, biggest angle).
- Glossary: `src/pages/admin-glossary/glossaryData.ts`, this lab's entries only:
  - Corner checker tool
  - Gap strip
  - Tap-2-dots drawing
  - Grown rings

## New or rewritten student text (main lines)

- Tool: "Tap a side to lay the side strip on it."
- Unit 2:
  - "That line is perpendicular. Check the other line too."
  - "The checker fits at a crossing on the blue line. Look again."
  - "No line is perpendicular to the blue line."
  - "Your line does not go through K."
  - "Count again. Touch each square as you count."
  - "It has only 4 corners."
  - "Check both pairs. Each pair would meet if they kept going."
- Unit 3:
  - "How long is each of the matching sides?" / "How long is the longest side?"
  - "How many of these triangles are obtuse triangles?"
  - "Triangles 1 and 3 are obtuse triangles. That is 2."
  - "Check each triangle again. Is one angle bigger than the checker?"
  - "Read the number written on the side."
  - "Read the 3 lengths. They are not all the same."
  - "The corner checker fits one corner."
  - "The biggest angle is at A."
- Unit 4:
  - "Check what it has: parallel sides, right angles, sides the same. Pick the name that tells the most."
  - "True, but another name tells more about it."
  - "Look again. Look for a gap at each corner."
  - The `factWhy` lines, for example "A vertex is a corner. Count the corners of any quadrilateral."
- Unit 5:
  - "Try each fold: up and down, side to side, corner to corner."
  - "4 folds match."
  - "Only the corner-to-corner folds match. Check the others again."

Every new line is checked by the script at grade 4 (at most 18 words). Lines read alone are also checked at grade 3 (at most 15 words).

## Verification

- **tsc** (`npx tsc --noEmit -p tsconfig.app.json`): 0 errors. Earlier runs showed errors only in MG8 Angles & Protractor `DrawAnAngle.tsx` (the other agent's). They were gone by the last run.
- **eslint** (lab folder and shell): 0 errors, 71 warnings. These are react-refresh warnings plus the old unused eslint-disable in the shell.
- **check-tab-stars:** "Every unit with kinds can show tab stars."
- **english-check --grade 4:** 678 strings, 0 over 18 words, median longest sentence 6–7 words. There are 9 flags, all false positives:
  - 6× "At which vertex…" (a question word, not a relative clause)
  - "Look at the N."
  - "It has only N corners." (N ≥ 3)
  - "…in a N" (always "a parallelogram / rectangle / rhombus / square")
- **english-check --grade 3:** 3 "long" flags:
  - 2 are Now you try screens where the script joins the button labels into the sentence.
  - "Count the endpoints: a line segment has 2, a ray has 1, a line has 0. An arrow means it keeps going." has 16 words. It is within the grade-4 limit and unchanged since round 1.
- **vite build:** passes (built to a scratch folder).
- **Brute force** (600 draws per kind, 300 sittings per Test):
  - **Typed share:**

    | Unit | Typed share |
    |---|---|
    | U1 | 39.7% (unchanged since round 1, not on the list; see "Noticed") |
    | U2 | 47.3% |
    | U3 | 42.9% (was 27%) |
    | U4 | 47.1% |
    | U5 | 50.0% |

  - **Yes / No:** 42–60% in every kind and 48–50% on every Test.
  - **Repeats:** 0 on every Test.
  - **Unit 3 answers:**
    - Vertex A 40% / B 30% / C 30%.
    - Lengths at most 25%.
    - Row count at most 36%.
    - Count step 0 / 2 / 3 at 41 / 32 / 27%.
  - **Test follow-ups:**
    - Unit 3: at most 25% for lengths, at most 52% for counts.
    - Unit 2 "Which line": 50–68% across 2 values.
    - The Unit 4 "Every?" facts are fixed facts (4 / 2 / 1), as in round 1.
  - **Wrong typed answers:** every typed Practice step gives a lab reason for answer ±1 and +2. The script found 0 steps that fall through to "Look at the diagram".
  - **Replays and Show me:** none shows a later step's answer. The leak detector's hits are the step's own word ("Yes! It is a right triangle." → "right triangle") or a number in a caption about the same step.
- **speakableText:**

  | Text | Spoken as |
  |---|---|
  | `sayLetters("AB")` | "eigh B" |
  | `sayLetters("DA")` | "D eigh" |
  | `hairName("DA")` in a sentence | "D eigh" |
  | `hairName("AB")` alone (a button) | "A B" (shared cause) |
  | "line segment P Q" | "line segment P Q" |

- **Headless Edge** (port 9364, own profile, `?view=lab&lab=MG8_LinesAnglesAndShapeClassificationLab`, speech stubbed and logged). Each question got one wrong answer, then the right one, and every feedback line and spoken line was read.
  - **Checks:**
    - Unit 1 (9 parts), Unit 2 (9 parts + the perpendicular drawing: miss "Not a right angle where they cross. From P, go 1 right and 1 down.", then the crossing dot), Unit 3 (10 parts), Unit 4 (10 parts, at both sizes), Unit 5 (7 parts + the symmetry drawing miss and redraw).
    - All feedback was true for the answer given, and each spoken line matched the screen.
  - **Practice:**
    - Unit 1: Right angle?, Angles in a shape.
    - Unit 2: Perpendicular?, Perpendicular sides, Draw it (4 at 1180 including a perpendicular miss; 2 perpendicular misses at 820×1180).
    - Unit 3: By angles (2 at 1180, 1 at 820 with Show me), By sides, Two names.
    - Unit 4: Special shapes (2 + 1 at 820), Name the shape.
    - Unit 5: Fold it, Draw it (with Show me).
  - **Taps, typing, drawing and tool use** were all exercised:
    - Corner taps and side-strip taps on the ask picture.
    - Dot taps for drawing.
    - The strip tool shows "Tap a side to lay the side strip on it."
    - The row of 4 triangles carries the tool.
  - **Sideways scroll:** none at either size, after drawing or anywhere else.
  - **Screenshots:** `_planning/reviews/MG8_LinesAnglesAndShapeClassificationLab/screenshots/round-2-fixes/` (134 files: each wrong try, Show me, drawing miss / right).
    - `u2-Drawit-820-p2-draw-wrong.png`: perpendicular miss and swap hint.
    - `u4-check-820-q2-wrong.png`: the tool stays on a Check miss.
    - `u3-Byangles-1180-p1-s4-wrong.png`: row of 4.
    - `u4-Specialshapes-1180-p1-s2-wrong.png`: strip replay.
    - `u3-Byangles-820-p1-s2-showme.png`: ✗ beside the letter.

## Shared causes (logged, not edited)

1. **`shared/tts/reading.ts:134`:** an element with `data-tts-say` is pushed as one word with no `brk()`. Answer buttons with a `display` (pictureChoice) run together ("Yes No", "C D D eigh B C"). The lab now avoids `display` on text buttons. Other labs using `pictureChoice` for text Yes / No still run on.
2. **`shared/tts/mathSpeech.ts` `isLetterA`:** a lone "A" followed by another capital letter ("A B", "A C") is not read as the letter. A plain button "A B" reaches the voice as "A B".
3. **The engine answer chip** shows `choices[correct]`, never the `display` node. A lab can't show "AB" on the button and also have it spoken as letters.
4. **Engine fallback** `LOOK_AT_DIAGRAM` says "diagram". This lab never uses that word. All of this lab's typed steps now have their own reasons.
5. **`shared/anim/BlockFramePlayer.tsx:226`:** React warns "Removing transitionDuration transition…" (shorthand and longhand mixed) on every Show me / replay. It is only a console warning.
6. **Check feedback is spoken twice in the logs:** the miss line and then the same line again with "Look here". This was seen on every KCheck miss in all 5 Checks. It may be the KCheck pointer re-reading the nudge on purpose. Worth a listen on an iPad.

## Noticed, not fixed

- **Unit 1 typed share** is 39.7–40.0% across runs, right at the line. It was not on the merged list. The "What is it?" angle variant (an angle, then the vertex) has no typed step, and the obvious typed fact ("How many rays?") is always 2.
- **The "Which line is perpendicular?" No branch** gives "no line" 62–68%. This was chosen so the right-angle count after it is 0 / 4 at 50 / 50 (C2-09). It is within the 2-value limit but above 60%.
- **Unit 4 "Every?" follow-up facts** have one answer each (4, 2 or 1). This is the same as round 1 and was accepted then.
- **In the row of 4 triangles,** thin triangles can still have neighbouring tap circles that touch (each at least 44 px). Scaling the row up would make circles smaller than 44 px on an 820-wide iPad.
- **Show me for a 2nd wrong try that repeats the first wrong pick** does not open, because the engine ignores the same wrong answer twice. That is shared behavior (2026-12-08 rule) and correct, but a student who taps the same wrong button again gets nothing new.
