# MG7 Quadrilaterals & Partitioning: round 0 build (2026-12-06)

- **Built by:** the round 0 builder, following `.claude/agents/math-lab-builder.md`.
- **Built from:** `decisions-2026-12-06.md` (lead overrides: 8 = Area & Perimeter required; 14 = iPad keyboard), `look-2026-12-05.md`, `mockup/index.html` and `MG7_COORDINATION.md`.
- **Mr. Lee was away**, so every choice below marked "Claude's call" is open for review.
- **Nothing was committed.**

## Where to look

- **The lab:** All Levels → MG7 → Quadrilaterals & Partitioning.
  - Shell: `src/pages/math-levels/MG7/MG7_QuadrilateralsAndPartitioningLab.tsx`
  - Styles: `MG7_QuadrilateralsAndPartitioningLab_styles.css`
- **Lab folder:** `MG7/QuadrilateralsAndPartitioningLab/`.
  - `diagrams/qp.tsx`: colors, shape facts (`kindOf`, `squareCorners`), shape makers, rings and part maps.
  - `diagrams/scenes1.tsx`, `scenes2.tsx`, `scenes3.tsx`: the Watch builders for Units 1, 2 and 3.
  - `diagrams/tools.tsx`: RingSort, QuadDraw, DrawCountCheck and CutGrid / CutTry.
  - `units/`: the 3 units, their Tests, `ModuleTest.tsx` and `testKit.ts`.
- **Screenshots:** `screenshots/`, each taken at 820 and 1180 wide.
  - `u{n}-explore-first` and `u{n}-explore-last`
  - `u{n}-tab{t}-last`
  - `u{n}-check`
  - `u{n}-nowtry`
  - `u{n}-practice-<group>`
  - `u{n}-test`
  - `move-before/` and `move-after/` for the shared moves.
- **Vocabulary:** `_planning/Grade-3/QuadrilateralsAndPartitioningLab/vocabulary.md`.

## The shell

The shell is copied from MG6 Fractions Foundations:
- read-aloud
- Watch first, with "Show me the picture"
- Try one like it (never the same problem)
- a passed Check stays open
- `PlayShowOnRight` (decision 13)
- no `EarlyLearnerProvider`, so there is no number pad (decision 14)

Other shell details:
- **Module id:** `MG7_QuadrilateralsAndPartitioningLab`.
- **Watch-first key:** `MG7QP:<student>:<unit>`.
- **Home text:** "Check the sides and corners of a shape to name it. Draw one that is none of the kinds. Cut shapes into parts with the same area."
- **Unit Tests:** 10 questions, pass at 9.
- **Module Test:** 15 questions, pass at 14; stars come from `moduleStars`.
- **Key Idea:** hidden on Tests, and it never states an answer.

## Unit 1: What Makes a Quadrilateral (3.G.1), `units/AttributesOfQuadrilaterals.tsx`

**Watch:** a pair, then 2 tabs.
- The pair:
  - "Count the sides": count, name, an angle that points in, turned, the rule.
  - "Check the corners": the corner checker on each corner; a rectangle has 4 square corners. "Right angle" is said once.
- Tab "Same-length sides": the side strip, rhombus, a corner check (not a rectangle).
- Tab "A square is both": the rings are drawn in steps.

**Check:** one question at a time. Exact questions:
1. A lopsided shape that points in: "Is this shape a quadrilateral?" (Yes). Follow-up: "How many sides does it have?" (4, typed).
2. A turned square with its marks: "Is this shape a rectangle?" (Yes). Then: "How many square corners does it have?" (4, typed). Then: "Its 4 sides are the same length too. Where does it go?" (Both: the middle).
3. A slanted rhombus with its marks: "Is this shape a rectangle?" (No). Then: "How many square corners does it have?" (0, typed). Then: "Its 4 sides are the same length. What is it?" (a rhombus).
4. "Is every square a rhombus?" (Yes). Then: "A square has ☐ sides the same length." (4, typed). Then: "Is every rhombus a rectangle?" (No). Then: "How many square corners does this rhombus have?" (0, typed).

**Now you try:** RingSort. Tap a shape, then a ring. A wrong ring says why, and the shape goes back. The tray includes a pentagon that goes outside the rings.

**Practice groups:**
- "Is it a quadrilateral?" (Yes/No, then the side count)
- "Rectangle or not" (rectangles and rhombuses, then the square-corner count)
- "The rings"
- "Is every one?" (no pictures; this matches the no-picture Test questions)

**Test (10 questions):**
- side counts (one is a shape that points in)
- is it a quadrilateral
- is it a rectangle
- a turned square or a rhombus
- square corners
- the rings
- 2 "every" questions
- the best name

There are 5 Yes/No slots, drawn half Yes each sitting. Every Yes/No has a typed follow-up, and both parts must be right.

## Unit 2: Draw One That Is None of These (3.G.1), `units/DrawingNonExamples.tsx`

**Watch:** a pair, then 1 tab.
- The pair:
  - "Change a square": move a dot, check the corners, then the sides. The result is none of the kinds.
  - "Still 4 sides": a 5-sided shape loses a corner.
- Tab "Turned is still a rectangle".

**Check:** exact questions:
1. Maya's 5-sided shape: "Maya wants a quadrilateral that is none of the 3 kinds. She draws this. Is it a quadrilateral?" (No). Follow-up: "How many sides does Maya's shape have?" (5, typed).
2. Leo's turned rectangle: "Leo says his shape is none of the 3 kinds. Is Leo right?" (No). Follow-up: "How many square corners does Leo's shape have?" (4, typed).
3. Ana's rhombus with its ticks: "Ana says her shape is none of the 3 kinds. Is Ana right?" (No). Then: "How many sides are the same length?" (4, typed). Then: "So what is Ana's shape?" (a rhombus).
4. DrawCountCheck: "Draw a quadrilateral that is none of the 3 kinds. Tap 4 dots." Then: "Good! It is none of the 3 kinds. How many square corners does your shape have?" (typed). The answer is counted from the student's own shape.

**Now you try:** QuadDraw. Tap 4 dots, then tap "Check my shape". The checker and strip are laid on the shape, and it says what it found.

**Practice groups:**
- "Draw one": the picture is "Not these 3 kinds"; Show me plays Change a square; the follow-up count is answered from the drawn shape.
- "Is it a quadrilateral?"
- "Turned or look-alike"
- "Find the one": a gallery of MiniShapes.

**Test (10 questions):**
- is it a quadrilateral (grid)
- Leo
- look-alike
- same sides
- **one drawing question**, graded on Done in a quiet grid
- the gallery
- sides
- name on the grid

There are 5 Yes/No slots.

## Unit 3: Equal Areas and Unit Fractions (3.G.2), `units/PartitioningEqualAreas.tsx`

**Watch:** a pair, then 2 tabs.
- The pair:
  - "Cut into 4 equal parts". It says "Area is how many squares cover it." (decision 8) and "1 part of 4 equal parts".
  - "Same area, new shape": a stair cut.
- Tab "Not thirds".
- Tab "Work back from 1/4": lay copies of the part and skip count; no × or ÷.

**Check:** exact questions:
1. A 2×6 grid in 3 parts: "How many equal parts does this rectangle have?" (3, typed). Then: "What fraction of the area is the blue part?" (1/3, typed in stacked boxes, top first).
2. A grid cut with widths 1, 1, 1, 3: "This rectangle has 4 parts. Is the blue part 1/4 of the rectangle?" (No). Then: "How many squares are in the blue part?" (2, typed). Then "How many squares are in the biggest part?" (6, typed).
3. A 4×4 stair: "This square is cut into 2 parts. Do the parts have the same area?" (Yes). Then: "How many squares are in each part?" (8, typed). Then: "What fraction of the area is the blue part?" (1/2, typed).
4. "This blue part is 1/3 of a rectangle. How many squares are in the whole rectangle?" (9, typed).

**Now you try:** CutTry. Choose 2, 3, 4 or 6 parts on a 3×4 grid.

**Practice groups:**
- "Name the part" (includes 3 wholes that are not rectangles)
- "Cut it"
- "Is it equal?"
- "Work back"

**Test (10 questions):**
- count the parts
- write the fraction (one on a whole that is not a rectangle)
- 2 "is the blue part 1/n"
- 2 "same area"
- **one cut question**, graded on Done
- work back with a picture
- work back with no picture

There are 4 Yes/No slots.

## Module Test, `units/ModuleTest.tsx`

- 15 questions, 5 from each unit's Test bank, with no repeats in a sitting.
- 7 Yes/No slots, each with a follow-up.
- Includes one drawing question and one cutting question.
- Pass at 14, with star bands by percent.

## Typed share in the Check (at least 40%)

| Unit | Typed answers | Share |
|---|---|---|
| Unit 1 | 5 of 12 | 42% |
| Unit 2 | 4 of 9, plus the drawing | 44% |
| Unit 3 | 7 of 9 | 78% |

## Claude's calls (Mr. Lee away)

- **Decisions 1–7 and 9–13, 15 and 16:** as written in `decisions-2026-12-06.md`. Decisions 8 and 14 were the lead's overrides.
- **Tests have a drawing (Unit 2) and a cutting (Unit 3) question.** These use a Test `customStep` with `grade`, so there was no engine change. To undo, drop `drawQuestion` / `cutQuestion`.
- **MG6 Area's rows of squares were not moved to shared.** Unit 3 draws from its own part maps, so Area is not a 2nd user yet.
- **Old pictures deleted:** `QuadTile.tsx`, `QuadBuilder.tsx`, `AreaPartition.tsx`.
- **The Unit 2 "Draw one" Practice picture is "Not these 3 kinds"** (`kindsFrames`, `scenes1.tsx`): a square, a rectangle and a rhombus with their marks. Before this, the picture box was empty. Show me still plays Change a square.
- **The Unit 2 draw follow-up is counted from the student's own shape.** The NumberStep answer is a getter, so the follow-up asks about the shape they drew.
- **Some English-check flags were kept on purpose:**
  - "It is turned" and "This shape is slanted" are flagged as passive. They are kept because they read as describing the shape.
  - "Area is how many squares cover it." is flagged as an echo. It is kept as the bridge line from Area & Perimeter.
  - "whole" is flagged as a homophone. It is always written with "1" or its object.

## Shared changes (each one is in `SHARED_FIXES_LOG.md`, dated 2026-12-06; before/after shots are in `screenshots/move-*`)

- **MG6 FractionKit and FractionTools → `shared/anim/`.** This was the coordination move; the MG6 labs were checked with before/after screenshots.
- **MG5 DotGridDraw → `shared/anim/DotGridDraw.tsx`.** MG5 Shapes now imports it from there.
- **`shared/anim/GeoNodes.tsx`, additive only:**
  - `GeoCornerMarks`, `GeoTicks` (optional `len`), `GeoChecker` and `GeoStrip`
  - GeoSpec kinds `corners`, `ticks`, `checker` and `strip`
  - MG5 Shapes after the change: 0 px of difference.
- **`MG7_COORDINATION.md`:** Done lines for the DotGridDraw and GeoNodes moves.

## Check results

- **`npx tsc --noEmit -p tsconfig.app.json`:** clean. An earlier run showed errors only in the MG7 Division lab's ModuleTest, which belongs to another builder; the last run had none.
- **eslint on all changed files:** 0 errors, 110 warnings. The warnings are the same kinds as in the MG6 shell.
- **`npx vite build`:** built.
- **`node scripts/english-check.cjs --grade 3`:** 0 sentences over the length limit. There were 39 flags, all reviewed:
  - 21 are "whole" (homophone).
  - 11 are the "possible 1 + plural" check; N is never 1 in any of them.
  - 6 are passive and 1 is an echo, both kept on purpose (see Claude's calls).
- **Brute-force run of every generator:** 2,000 draws for each Practice group and 500 sittings for each Test and the Module Test. Nothing went wrong:
  - no throws and no bad answers
  - no repeats in a sitting
  - every Yes/No has a follow-up
  - Practice Yes/No is about half and half
  - in each sitting, 3 of 5 Test slots are Yes in Units 1 and 2, 2 of 4 in Unit 3, and 4 of 7 in the Module Test
  - every dot-grid shape list holds the kind it says (`kindOf`)
- **Screenshots:** 64 shots, no page errors.

## Open items

1. **The Unit 2 Watch "Change a square" is busy on its last step.** One side-strip ✓ sits just above the stage top. It is minor.
   - Where: Unit 2 → Explore → Watch "Change a square" → last step.
   - Shot: `screenshots/u2-explore-last-*.png`.
   - Code: `changeSquareFrames` in `diagrams/scenes2.tsx`.
2. **MG8 comments still name the deleted `QuadBuilder`.** These are comments only, with no import, so nothing breaks.
3. **The floating read-aloud speed bar can sit over the Practice tools** in full-page shots (`u2-practice-Draw_one-1180.png`, `u3-practice-Cut_it-820.png`). This is shared shell behavior, not new here.
