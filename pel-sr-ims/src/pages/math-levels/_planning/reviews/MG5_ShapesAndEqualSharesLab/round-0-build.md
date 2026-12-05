# MG5 Shapes & Equal Shares — round 0 (build), 2026-12-04

Built from the approved mockup (`mockup/index.html`) with Mr. Lee's choices in
`decisions-2026-12-04.md` (they win over the mockup) and `look-2026-12-04.md`.
Not reviewed yet (next: curriculum checker + English checker, round 1).

Lab: `src/pages/math-levels/MG5/MG5_ShapesAndEqualSharesLab.tsx` (shell) +
`MG5/ShapesAndEqualSharesLab/` (units, diagrams). Unit ids kept
(`classifyingShapes`, `partitioningRectangles`, `equalShares`), so saved stars stay.
Vocabulary: `_planning/Grade-2/ShapesAndEqualSharesLab/vocabulary.md` (new).

## Shell

Copied from the MG5 Measurement shell (same behavior in every MG5 lab): grade-2
early-learner number pad (no `lab-early`), Watch first (`MG5SES:{student}:{unit}`),
"Try one like it" owed per unit and never the same problem (`makeUnlike`), Check
stays open once passed (`cfuJustPassed`), Module Test view. New here: the Explore
is wrapped in `PlayShowOnRight.Provider` (decision 9: a right Check answer still
plays its show-it once), and that show-it plays **a little faster** (see "Shared
files" below). Hero line: "Count sides and angles to name a shape. Cut a rectangle
into rows and columns. Cut shapes into equal shares."

Old lab code removed: the old units (dropdown CFUs, `<select class="answer">`),
`diagrams/ShapeTile.tsx`, `PartitionGrid.tsx`, `SharePartition.tsx` (tracked in
git; MG4's own `ShapeTile.tsx` is untouched). The lab CSS lost its
`select.answer` rule and gained `--qh` (share green), `--seas-pink`,
`--seas-shape` (light + dark), `.seas-pink-text`, `.seas-dotgrid`, `.seas-try`,
`.seas-cut-options` (no button CSS: buttons use lab-base `choice` / `btn`).

## How the pictures work

All Watch, Check and Practice pictures are step frames (`StepFrameKit` scenes) drawn
with a new shared overlay kit, `shared/anim/GeoNodes.tsx` (polygons, arcs/sectors,
lines that draw themselves, numbered sides / angles / dots, dot grids, all with CSS
transitions). So the Watch, every Check show-it and every Practice Show me play the
same steps, and a Look here jumps to the exact step. Each builder returns
`{ frames, at }` (named step indexes):

- `diagrams/ses.tsx` — colors, color words, `Say`, `OneThird`, shape geometry
  (`makeShape` regular / lopsided / dented with checked side lengths and angles),
  `GeoShow` (Check show-it), `geoPic` (Check picture by mode), `geoPlan` /
  `geoSteps` (Practice visual: ask frame, hint frame after a miss / hint, Show me
  plays only that step's frames; `wordFirst` steps have no picture until help).
- `diagrams/scenes1.tsx` (Unit 1), `scenes2.tsx` (Unit 2), `scenes3.tsx` (Unit 3),
  `DotGridDraw.tsx` (the tap-the-dots widget).

## Unit 1: Name a Shape by Counting (2.G.1) — `units/ClassifyingShapesByAttributes.tsx`

Watch: pair **Count to name it** + **Does it look like one?**; tabs **A cube**, **Draw it**
(decision 10). Sides orange, angles violet, faces blue.

| Example | Steps (caption = spoken line) |
|---|---|
| Count to name it (lopsided, turned pentagon) | 1 Here is a shape. What is it? Count to find out. · 2 Start at the dot. Go around once. · 3 Count the sides: 1, 2, 3, 4, 5. · 4 A corner is called an angle. (decision 1, said once) · 5 Count the angles: 1, 2, 3, 4, 5. · 6 5 sides and 5 angles. It is a pentagon. · 7 Turn it and make it bigger. It is still a pentagon. |
| Does it look like one? (neat hexagon, dented hexagon) | 1 This is a hexagon. It has 6 sides and 6 angles. · 2 This shape looks different. What is it? · 3 Start at the dot. Count the sides: 1, 2, 3, 4, 5, 6. · 4 Count the angles: 1, 2, 3, 4, 5, 6. · 5 This angle points in. It counts too. · 6 6 sides and 6 angles. It is a hexagon too. · 7 The count tells the name, not the look. |
| A cube (decision 8) | 1 This is a cube. It is a solid shape. · 2 The flat parts of a cube are called faces. · 3 Count the faces in pairs. Front: 1. Back: 2. · 4 Top: 3. Bottom: 4. · 5 Left: 5. Right: 6. · 6 6 faces. Each face is a square. They are all the same size. (Each face lights and slides to a numbered tile, rows of 5 then 1; each pair shown together.) |
| Draw it | 1 Draw a shape with 4 angles. · 2 Put 4 dots first. Each dot is an angle: 1, 2, 3, 4. · 3 Join the dots with straight sides: 1, 2, 3, 4. · 4 4 sides and 4 angles. It is a quadrilateral. · 5 Here is another one. 4 dots, then the sides. · 6 It looks lopsided. It still has 4 angles. It is a quadrilateral too. |

**Now you try** (decision 6): pick 3–6 angles (default 4), tap that many dots on a
7 × 5 dot grid, the sides join by themselves in tap order; 3 dots in a line or
crossing sides are named ("Three dots in a line make one side, not an angle. Tap
Undo." / "The sides cross. Tap Undo and try other dots."); then "What is your
shape?" (4 names) with feedback; "Draw another one".

**Check** (4 questions, one at a time; 4 typed / 4 pick steps = 50% typed):

| # | Question → follow-up | Look here (Watch step) | Show-it (frames) |
|---|---|---|---|
| 1 | Lopsided hexagon. "How many angles does this shape have?" (6, violet box; why 5 / 7) → "What is this shape?" quadrilateral / pentagon / hexagon | angles → Count to name it, step 5; name → step 6 | ask → angles counted; then angles → sides + name |
| 2 | Dented pentagon. "How many sides does this shape have?" (5, orange; why 4 / 6) → "Is it a pentagon?" Yes (twin after a wrong tap: a dented hexagon, "Is this shape a pentagon?" No) | sides → Count to name it, step 3; Yes/No → Does it look like one?, step 5 | ask → sides; sides → angles + name |
| 3 | Three shapes A (lopsided pentagon), B (dart), C (triangle). "Which shape is a quadrilateral?" B → "How many angles does shape A have?" 5 | pick → Draw it, step 6 (lopsided); typed → Count to name it, step 5 | B's angles counted; A's angles counted |
| 4 | Cube. "How many faces does a cube have?" (6, blue; why 3 / 4) → "What shape is each face?" a square / a triangle / a circle | faces → A cube, step 3; face shape → A cube, step 6 | faces counted 1–6 in pairs; cube steps 5 → 6 |

**Practice** (5 buckets, all required): *Name the shape* — `name2d` (count sides or
angles, then name it; regular or lopsided, turned) and `lopsided` ("Sam says it is a
pentagon." count the angles, then "Is Sam right?" Yes/No about half each); *Draw a
shape* — `draw` (no picture first: "How many angles does a hexagon have?" or "A shape
has 5 angles. What is it?", then tap the dots on the grid; Show me plays dots then
sides); *A cube* — `cube` (some faces already counted, "How many faces in all?", then
either a face's pair or the faces' shape); *Two rules* — `twoRules` (count one of three
shapes, then "Which shape has N angles and all sides the same length?").

**Test** (10, pass 9, plain words, still "ask" pictures): count angles (lopsided),
count sides (dented), name it, "Is this shape a …?" No, angles of a name (no picture),
name of a count (no picture), cube faces, cube face shape, "Is this shape a …?" Yes,
two rules.

## Unit 2: Rows and Columns of Squares (2.G.2) — `units/PartitioningRectangles.tsx`

Watch: pair **Rows and columns** + **Not the same size**; tabs **How many rows?**, **The
middle counts** (decision 7). Rows blue, columns orange, total violet.

| Example | Steps |
|---|---|
| Rows and columns (3 × 4) | 1 Cut this rectangle into same-size squares. · 2 Cut it into 3 rows. A row goes across. · 3 Cut it into 4 columns. A column goes up and down. · 4 Add the rows. Row 1 has 4 squares. · 5 Add row 2: 4 + 4 = 8. · 6 Add row 3: 4 + 4 + 4 = 12. · 7 3 rows of 4. 12 squares in all. |
| Not the same size | 1 This rectangle is cut into 8 parts. Are they same-size squares? · 2 Lay one part on the next one. It does not fit. · 3 They are not the same size. They are not same-size squares. · 4 Move the column lines so the parts are the same. · 5 Lay one part on the next one. Now it fits. · 6 2 rows of 4 same-size squares. 4 + 4 = 8. |
| How many rows? (15, 5 in a row) | 1 15 squares. 5 in each row. How many rows? · 2 Make a row of 5. That is 5. · 3 Another row, and another: 5, 10, 15. That is all 15. · 4 3 rows of 5 make 15. There are 3 rows. |
| The middle counts (4 × 5) | 1 4 rows of 5 squares. How many squares in all? · 2 Count only the edge? That makes 14. Some squares are missing. · 3 The middle squares count too. · 4 Add every row: 5, 10, 15, 20. · 5 5 + 5 + 5 + 5 = 20. 20 squares in all. |

**Now you try** (decision 6): Rows and Columns steppers (1–5), the rectangle redraws
with blue / orange lines, "How many squares in all? Add the rows." typed on the number
pad; "Yes! 3 + 3 = 6." or "Add the rows: 3 in each row."

**Check** (numbers moved off the mockup's Q4, which repeated the Watch's 4 × 5 = 20):

| # | Question → follow-up | Look here | Show-it |
|---|---|---|---|
| 1 | 3 × 3. "How many squares are in one row?" 3 → "Add the rows: 3 + 3 + 3. How many squares in all?" 9 | row → Rows and columns, step 4; add → step 5 | top row counted; rows added |
| 2 | Uneven 2 × 3. "Are the parts all the same size?" No (twin: even 2 × 4, Yes, then "How many squares in all?" 8) → "Now the column lines move. How many same-size squares?" 6 | pick → Not the same size, step 2; typed → step 4 | lay one part on the next (gap); lines moved → rows added |
| 3 | 4 × 4. "How many squares in all?" 16 (why 12 "That is only the edge…", 4, 8) | The middle counts, step 2 | top row → rows added |
| 4 | Pile of 8. "8 squares. 2 in each row. How many rows?" 4 (why 2 / 16 / 8) | How many rows?, step 2 | rows of 2 made one at a time |

Typed steps: 5 of 6 (83%).

**Practice** (4 buckets): *Cut it* — `cut` (steppers + Cut button: reasons for wrong
rows, wrong columns, rows/columns swapped; then add the rows); *Add the rows* —
`addRows` (one row, then all; half words first with no picture until help); *Same
size?* — `uneven` (Yes/No about half each, then how many same-size squares); *How many
rows?* — `reverse` (rows from the total, then "Add one more row of N. How many squares
now?"). Edge-only, one-row and rows+columns answers have their own reasons.

**Test** (10, pass 9): small total, one row, count rows, total with middle squares,
same size? No, rows × squares in words (no picture), same size? Yes, how many rows (no
picture), one more row, pick the total (edge-only and rows + columns as traps).

## Unit 3: Equal Shares: Halves, Thirds, Fourths (2.G.3) — `units/EqualSharesOfCirclesAndRectangles.tsx`

Watch: pair **Thirds of a circle** + **Same size, new shape**; tabs **Not thirds**,
**Which is bigger?**. Each share its own color; "a third", "a half", "a fourth" match.

| Example | Steps |
|---|---|
| Thirds of a circle | 1 A circle. Equal parts are called equal shares. (decision 2 bridge) · 2 Cut it into 3 equal shares. Cut from the middle. · 3 Pull the shares apart: blue, orange, green. · 4 Put them back. Lay the blue share on the orange share. It fits. · 5 Lay it on the green share. It fits too. · 6 3 equal shares are called thirds. · 7 Each share is a third [small stacked 1 over 3, decision 4, not read aloud] of the circle. · 8 3 thirds make the whole circle. |
| Same size, new shape | 1 Two squares. They are the same size. · 2 Cut this one down the middle. 2 halves. · 3 Cut this one corner to corner. 2 halves. · 4 The blue halves look different. Are they the same size? · 5 Cut the blue triangle. Turn the small part. · 6 Now it is a rectangle. Lay it on the other blue half. · 7 It fits. Same size. Equal shares can have different shapes. |
| Not thirds | 1 This rectangle has 3 parts. Are they thirds? · 2 Lay the blue part on the orange part. · 3 It does not fit. The orange part is bigger. · 4 The parts are not the same size. · 5 3 parts, but not equal shares. They are not thirds. |
| Which is bigger? | 1 Three same rectangles. This one is cut into halves. · 2 This one is cut into thirds. · 3 This one is cut into fourths. We also say quarters. (decision 3, said once) · 4 Lay a third on a half. · 5 A third covers only part of a half. It is smaller. · 6 A fourth is smaller still. More shares make smaller shares. |

**Now you try** (decision 6): Rectangle / Circle; 3 cuts drawn plain (rectangle: 3
unequal strips, 3 equal strips, 4 equal strips; circle: fourths, 3 unequal, thirds).
Tapping one plays its cut (count, lay one share on the next, name) with "Yes! 3 equal
shares. Each share is a third." / "That cut makes 4 equal shares: fourths. Find 3." /
"3 parts, but not the same size. They are not thirds."

**Check**:

| # | Question → follow-up | Look here | Show-it |
|---|---|---|---|
| 1 | Circle in 4. "This circle is cut into equal shares. How many equal shares?" 4 → "Each share is …" a half / a third / a fourth | count → Thirds of a circle, step 3; name → Which is bigger?, step 3 | shares numbered; lay one on the next + "Each share is a fourth" |
| 2 | Rectangle, 3 unequal parts. "How many parts?" 3 → "Are they thirds?" No (twin: 3 equal rows, Yes) | count → Thirds step 3; Yes/No → Not thirds, step 2 | parts numbered; lay the blue part on the orange (gap) |
| 3 | Two same squares, across / corner to corner. "How many halves make the whole square?" 2 → "Are the two blue halves the same size?" Yes (twin: halves vs unequal parts, "Are both squares cut into halves?" No) | Same size, new shape, step 5 | halves numbered; cut, turn, lay on (fits) |
| 4 | Two same pizzas, halves and thirds. "How many thirds make the whole pizza?" 3 → "Which is bigger?" a half / a third | count → Thirds, step 8; compare → Which is bigger?, step 4 | thirds numbered; a third laid on a half |

Typed steps: 4 of 8 (50%).

**Practice** (4 buckets): *Name the share* — `name` (count equal shares, then "Each
share is …"; circles, strips, 2 × 2, corner-to-corner); *Equal or not?* — `unequal`
(count the parts, "Are they thirds?" Yes/No about half each); *Same size, new shape* —
`sameWhole` (two squares cut two ways, count, "Are both squares cut into halves /
fourths?" Yes/No about half each); *Which is bigger?* — `compare` (how many b-shares
make the whole, then which share is bigger; half words first).

**Test** (10, pass 9): count shares, name a share (rectangle), name a share (circle),
"Are they …?" No, "Are they …?" Yes, how many make a whole (no picture), which is
bigger (no picture), which is bigger (picture), both cut into …? Yes, …? No.

## Module Test

15 questions (5 per unit from the unit Test banks), pass 14, stars by
`shared/engine/moduleStars.ts`. Yes/No: 2 Yes, 2 No.

## Shared files added / changed

- **New** `shared/anim/GeoNodes.tsx`: shape pieces for the step player (polygon /
  path, a line that draws itself, numbered sides / angles / dots, dot grid) and
  `GeoScene` (a `StepFrameKit` Scene subclass). Only this lab uses it.
- **Additive** `shared/anim/StepFramePlayer.tsx`: a third pace `"quick"` for
  `StepPlay` / `StepFramePlayer` (shorter hold and minimum step time, steps × 0.7);
  "explore" and "show" unchanged.
- `KCheck.tsx`, `mathSpeech.ts`: **not changed**. The faster right-answer show-it is
  lab-local (`GeoShow` in `diagrams/ses.tsx` looks for the green praise line when
  it starts). Open: KCheck could tell a picture "this is a right-answer replay"
  directly (an additive `mode` or context); then GeoShow's DOM check can go.

## Checks run

- `npx tsc --noEmit -p tsconfig.app.json`: clean.
- eslint on every changed file: 0 errors (react-refresh warnings only, as in the other labs).
- `npx vite build`: passes.
- `node scripts/english-check.cjs --grade 2` on the lab: 53 flags, all looked at.
  Fixed the 3 long ones; the rest are template false alarms ("N points"), "whole"
  (meant), "in all" (the Watch teaches it as add the rows), "pair" (cube faces).
- Brute force (scratchpad script, every Practice bucket × 300, every Test and Module
  Test question × 100–200, every Practice picture rendered in every help state):
  0 errors; Yes/No balance 46–53% Yes in every Practice kind; Tests fixed 2 Yes / 2 No.
- Headless Edge (temporary harness at the pel-sr-ims root, port 9870, own profile;
  both removed): `screenshots/` at 375, 820, 1024, 1280, 1440 — `uN-pair-W` (Watch
  pair), `u1-cube-W` (cube count, step 5), `u3-thirds-third-W` (Thirds step 7 with the
  stacked 1 over 3), `uN-check-W` (Check 1 with the number pad), `uN-try-W` (Now you
  try after a try). Fixed with them: the Unit 3 cut buttons drew their pictures too
  big; fast taps on the dot grid lost dots; empty first captions in show-its.

## Open questions

1. KCheck "right-answer replay" signal (see Shared files) — now that KCheck is free.
2. LAB_NEEDS: this lab needs MG4 Shapes & Fractions only; rows / columns are taught
   again in the Unit 2 Watch, so Even/Odd & Arrays is not needed first.
3. Check Q4 (Unit 3) Look here for "How many thirds make the whole pizza?" goes to the
   Thirds step "3 thirds make the whole circle", which shows the answer 3 (a
   teaching step; Mr. Lee may prefer the Count step).
4. The Check's Q1 hexagon (mockup points) is only a little lopsided.
5. Not seen: a real iPad, the voice, Look here flows on screen, wrong-answer flows on
   screen (all built through KCheck as in the other MG5 labs).
