# MG8 Lines, Angles & Shape Classification — round 0 build (2026-12-17)

Builder: math-lab-builder (general-purpose agent following `.claude/agents/math-lab-builder.md`).
Job: bring the existing, never-reviewed lab up to every current rule. Standards 4.G.1, 4.G.2 (CA special triangles and quadrilaterals), 4.G.3. Grade 4, any age, alone on iPad, read-aloud, iPad keyboard (no number pad).

Mr. Lee did not answer the look mockup (`look-2026-12-11.md` + `mockup/`). Every card took its Recommended option, recorded in plan.md as "[lead call: Recommended option, Mr. Lee did not answer the mockup]":

| Card | Call |
|---|---|
| 1A | This lab comes first in MG8 geometry. `LAB_NEEDS` already says so: **no change** to `src/utils/levelSubsections.ts`. |
| 2A | "right angle" from Unit 1 ("A right angle is a square corner"); tool keeps MG7's name "corner checker". |
| 3A | MG7 violet corner checker in every Watch, help and Show me; near-right angles are 10°+ off (76–80°, 100–104°). |
| 4A | Tap-2-dots drawing in Units 1, 2, 5 (Practice, one Test question each, Unit 2 and Unit 5 Checks). Any right drawing is accepted. |
| 5A | Isosceles = at least 2 sides the same (equilateral is isosceles too). |
| 6A | Trapezoid = at least 1 pair of parallel sides (every parallelogram is a trapezoid). |
| 7A | Grow the MG7 rings: quadrilateral ⊃ trapezoid ⊃ parallelogram ⊃ rectangle and rhombus; square in the overlap. |
| 8A | Triangles: cm labels on most draws; ticks with help only; "By angles" half unlabeled. |
| 9A | Keep 5 units, ids unchanged (saved stars kept). |
| 10A | Colors: violet arcs / marks / checker / gap strip; orange sides and ticks; blue and green lines in Unit 2. |
| 11A | One "Now you try" per unit, each checks before it praises. |
| 12A | Grid shapes plus block letters T, H, E, U, F, I, L (A skipped); circle only in one Watch line, never asked. |

## What was built, per unit

Shell re-copied from the MG7 Quadrilaterals shell (tab stars, honest stars, skip-then-miss Watch, Try Practice glow, retry never the same problem, Key Idea hidden on Tests via shared CSS). All pictures are step-frame scenes on the shared GeoScene / StepCarousel (lab-local `diagrams/kit.tsx` LScene). Every Explore has a Watch pair (left then right, one side moves at a time) plus tabs for a 3rd idea, a Now you try, and a one-at-a-time Check (grade 4 uses KCheck for these short geometry checks; there is no multi-line written procedure in this lab).

### Unit 1 — Points, Lines, Rays & Angles (4.G.1)
- Watch: name the figure (endpoints count), angle kinds with the corner checker, angles inside a shape. Now you try: turn a ray to make acute, right, obtuse (Close it / Open it / Check this angle, tally).
- Check (typed 4 of 9 steps):
  1. Ray picture. "How many endpoints does this figure have?" **1** (typed) → "What is it called?" **a ray**. Why: one endpoint, goes on forever one way.
  2. 100° angle. "Is this a right angle?" **No** → "What kind of angle is it?" **obtuse**. Why: opens wider than the checker's square corner.
  3. Shape (0,0),(5,0),(5,4),(2,4). "How many right angles?" **2** (typed) → "Which vertex has the obtuse angle?" **D** → "How many acute angles?" **1** (typed).
  4. Angle K-G-H. "How many rays make this angle?" **2** (typed) → "What is point G called?" **the vertex**.
- Practice kinds/buckets: figure, angle, nearRight, inShape, draw (draw a segment/ray/line by tapping 2 dots → typed endpoints).
- Test (10 Q, pass 9, 4 Yes/No slots): figureName, endpoints, oneKind, nearRight, threeAngles, shapeRights, shapeVertex, vertexName, drawIt.

### Unit 2 — Parallel & Perpendicular Lines (4.G.1)
- Watch: gap strip (same gap at 2 places = parallel; different = they meet later), corner checker at a crossing, parallel / perpendicular sides in shapes. Now you try: turn the green line until parallel, then perpendicular.
- Check (typed 5 of 9):
  1. Lines with gaps 3 and 1. "Are the lines parallel?" **No** → gap at dot 1 **3** → dot 2 **1** (typed).
  2. Crossing lines meeting at (7,4). "Do they make a right angle?" **Yes** → "How many right angles?" **4** (typed) → **perpendicular**.
  3. Right trapezoid (0,0),(3,0),(6,4),(0,4). "Which side is parallel to AB?" **CD** → "How many pairs of parallel sides?" **1** (typed).
  4. Draw a line through P perpendicular to the blue line (any right drawing accepted, reason messages on a miss) → "How many right angles does it make?" **4** (typed).
- Practice buckets: parallel, meetLater, perpendicular, oblique, inShape, draw ("The lines keep going. How many times will they cross?" 0 for parallel; right angles 4 for perpendicular).
- Test: parallelQ, rightQ, countRightQ, relationQ, parSideQ, perpSideQ, pairsQ, drawQ.

### Unit 3 — Classifying Triangles (4.G.2)
- Watch: by sides (ticks), by angles (corner checker), both names. Now you try: pick sides + angles to build a right isosceles and an obtuse scalene (impossible pairs say why).
- Check (typed 5 of 10):
  1. 7, 7, 7 cm. "How many sides are the same length?" **3** (typed) → "Is it isosceles too?" **Yes** (at least 2 the same).
  2. 6, 8, 10 triangle. "Is there a right angle?" **Yes** → count **1** (typed) → "How many right angles can one triangle have?" **1** (typed).
  3. 6, 10, 6 cm. same sides **2** (typed) → **isosceles** → **obtuse** (angle at A).
  4. Mia says 8, 9, 8 cm is scalene. "Is Mia right?" **No** → "How many sides are 8 cm?" **2** (typed).
- Practice buckets: sides, nearMiss, angles, both.
- Test: countQ, bySidesQ, byAnglesQ, rightQ, equilateralQ, isoTooQ, bothQ, obtuseVertexQ.

### Unit 4 — Classifying Quadrilaterals (4.G.2)
- Watch: count parallel pairs, then right angles, then same sides, then name; grown rings; "every square is a rectangle". Explore sort: RingSort4 (tap the smallest ring).
- Check (typed 6 of 10):
  1. Parallelogram (0,0),(5,0),(7,3),(2,3). pairs **2** (typed) → right angles **0** (typed) → "Which name tells the most about it?" **parallelogram**.
  2. "Is every rhombus a parallelogram?" **Yes** → pairs **2** (typed).
  3. Kite. pairs **0** (typed) → **quadrilateral**.
  4. Right trapezoid (0,0),(4,0),(6,4),(0,4). pairs **1** (typed) → right angles **2** (typed) → **trapezoid**.
- Practice buckets: trapezoid, parallelogram, special (rectangle / rhombus / square: pairs → rights → all sides same? → name), none, every.
- Test: pairsQ, rightsQ, nameQ, everyQ, isTrapQ, sameSidesQ.

### Unit 5 — Lines of Symmetry (4.G.3)
- Watch: fold and check, all lines of a shape, letters T/H/F, how many (square 4, parallelogram 0, circle in one line only). Now you try: fold a rhombus on each candidate line.
- Check (typed 4 of 8):
  1. Kite, fold on x = 3. "Is this a line of symmetry?" **Yes** → total lines **1** (typed).
  2. Rectangle folded on a diagonal. **No** → total **2** (typed).
  3. Square: lines **4** (typed) → letter H lines **2** (pick).
  4. Draw a line of symmetry on rectangle (2,1)-(6,4) (either line accepted) → "How many lines of symmetry does it have?" **2** (typed).
- Practice buckets: one, many, none, letters, draw (red dashed reflected outline shows a wrong fold).
- Test: foldQ (near-miss fold lines for No), countQ, letterCountQ, letterFoldQ, drawQ.

## CFU → Practice bucket → Test map
| Unit | Check Q | Practice bucket | Test generator |
|---|---|---|---|
| 1 | Q1 endpoints/name | figure, draw | figureName, endpoints, drawIt |
| 1 | Q2 right? kind | angle, nearRight | oneKind, nearRight, threeAngles |
| 1 | Q3 angles in a shape | inShape | shapeRights, shapeVertex |
| 1 | Q4 rays/vertex | figure (angle draws) | vertexName |
| 2 | Q1 gap strip | parallel, meetLater | parallelQ, relationQ |
| 2 | Q2 crossing | perpendicular, oblique | rightQ, countRightQ, relationQ |
| 2 | Q3 sides in a shape | inShape | parSideQ, perpSideQ, pairsQ |
| 2 | Q4 draw | draw | drawQ |
| 3 | Q1 equilateral is isosceles | sides | isoTooQ, equilateralQ |
| 3 | Q2 right triangle | angles | rightQ, byAnglesQ |
| 3 | Q3 both names | both | bothQ, obtuseVertexQ, bySidesQ |
| 3 | Q4 Mia | nearMiss | countQ, bySidesQ |
| 4 | Q1 / Q4 name it | trapezoid, parallelogram | pairsQ, rightsQ, nameQ, isTrapQ |
| 4 | Q2 every | every | everyQ |
| 4 | Q3 kite | none | nameQ |
| 4 | (Watch) special | special | nameQ special, sameSidesQ |
| 5 | Q1 / Q2 fold | one, many, none | foldQ, countQ |
| 5 | Q3 count / letter | many, letters | countQ, letterCountQ, letterFoldQ |
| 5 | Q4 draw | draw | drawQ |

## Module Test (25 Q, pass 23 = 5 stars per moduleStars bands, 9 Yes/No slots)
U1 figureName, nearRight, shapeVertex, vertexName, drawIt · U2 parallelQ, rightQ, parSideQ, relationQ (medium), drawQ · U3 countQ, bothQ, equilateralQ, byAnglesQ (no labels), isoTooQ · U4 everyQ, nameQ (special, hard), isTrapQ, pairsQ, nameQ (trapezoid / parallelogram) · U5 foldQ (one), countQ (many), letterFoldQ, drawQ, countQ (none).

## Decisions beyond the plan (all lead calls, easy to undo)
- "Which name tells the most about it?" wording for the most-exact quadrilateral name.
- Letter L included; A skipped (not a clean polygon on the grid).
- Unit Tests use 4 Yes/No slots per sitting so each sitting is 50% Yes (3 slots gave uneven sittings).
- Unit Tests 10 Q pass 9; Module Test pass 23 / 25 (was 20 in the old build).
- "Every …" pictures in Practice zoomed to 0.7 (`.lasc-zoom`) so the rings fit the 330 px picture box.
- All Practice / Test pictures redrawn at 330 px wide or less (old threeAngles 410 px and lines 400 px overflowed).
- Old files deleted (unused after rebuild): `units/cfu.tsx`, `diagrams/Geo.tsx`, `Symmetry.tsx`, `Unit1Figures.tsx`–`Unit4Figures.tsx`, `QuadSorter.tsx`.
- No scratch paper in this lab (no multi-digit mental math), so no mental-math kinds.

## Verification
- `npx tsc --noEmit -p tsconfig.app.json`: no errors in this lab, shell or glossary.
- eslint on lab + shell: 0 errors (warnings only: react-refresh, plus 1 unused-disable warning copied from the MG7 shell).
- `node scripts/check-tab-stars.mjs`: "Every unit with kinds can show tab stars."
- English check (grade 4): 509 strings, 0 over 18 words; remaining flags are false positives ("At which vertex…", "Look at the N.").
- Brute force (300 draws per bucket): every problem has a typed step, no bad choices, all required buckets reached. Practice Yes share: U1 49%, U2 50%, U3 55%, U4 57%, U5 46%. Unit Tests: 0 repeats, 0 bad items, 50% Yes every sitting. Module Test: 25 Q, 0 repeats, 49% Yes (44–56% per sitting).
- Browser (headless Edge, dev server, dev tab-stars route): no console errors; every unit's Watch pair and tabs, Now you try, Check, Practice kinds, Test and Module Test render. Drawing walk gives reason messages then the typed step. Check wrong-answer walk: skip-then-miss "Watch this part first", why messages, Look here on 2nd miss, show-it on 3rd. Overflow sweep at 1180 × 820: 0 px on 14 Practice draws + 10 Test questions per unit. Screenshots at 5 sizes (1366 × 1024, 1180 × 820, 1024 × 768, 820 × 1180, 768 × 1024). 73 screenshots in `screenshots/round-0/`.
- Noticed, not fixed (shared code, outside this job): Watch autoplay seemed to stay on step 1 headless with voice off; Practice "Draw it" shows an empty dashed visual box (the drawing is in the step); GeoChecker ✗ text sits in the DOM at opacity 0.

## Files changed
Lab folder `src/pages/math-levels/MG8/LinesAnglesAndShapeClassificationLab/`:
- New: `diagrams/kit.tsx`, `draw.tsx`, `drawSteps.tsx`, `figDraw.ts`, `linesDraw.tsx`, `symDraw.tsx`, `scenes1.tsx`–`scenes5.tsx`; `units/testKit.ts` (copied from MG7).
- Rewritten: all 5 unit files and their Test files, `units/ModuleTest.tsx`.
- Changed: `lib/geometry.ts` (inclusive trapezoid, QUAD_RULE wording), `lib/unit3Gen.ts` (isosceles rule wording).
- Deleted: `units/cfu.tsx`, `diagrams/Geo.tsx`, `diagrams/Symmetry.tsx`, `diagrams/Unit1Figures.tsx`–`Unit4Figures.tsx`, `diagrams/QuadSorter.tsx`.
Shell + styles: `MG8/MG8_LinesAnglesAndShapeClassificationLab.tsx`, `MG8/MG8_LinesAnglesAndShapeClassificationLab_styles.css`.
Docs: `_planning/Grade-4/LinesAnglesAndShapeClassificationLab/plan.md` (rewritten), `vocabulary.md` (new), `_planning/reviews/LAB_STATUS.md` (this row), `admin-glossary/glossaryData.ts` (3 entries added: Gap strip, Tap-2-dots drawing, Grown rings), `VISUAL_COMPONENT_TODO.txt` (rebuild note), `MATH_TSX_STYLE_GUIDE.txt` (drawn-answer note).
Shared code: **none edited.** `src/utils/levelSubsections.ts`: **not changed** (decision 1A).

Still worth a manual pass on a real iPad before calling this done.
