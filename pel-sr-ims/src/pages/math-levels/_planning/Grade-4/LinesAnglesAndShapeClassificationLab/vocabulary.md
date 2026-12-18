# Vocabulary — MG8 Lines, Angles & Shapes

- **Level:** MG8 · **Lab:** Lines, Angles & Shape Classification (`LinesAnglesAndShapeClassificationLab`) · **Grade:** 4 · **Standards:** 4.G.1, 4.G.2, 4.G.3
- **Written:** 2026-12-17 (round-0 rebuild); updated the same day for the round 1 fixes.
- **Assumes known from earlier labs:** MG7 Quadrilaterals & Equal Parts (quadrilateral, side, corner, square corner, corner checker, same length, ticks, rectangle, rhombus, square, the rings), MG5 Shapes (triangle, shape names), point / dot.
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.

Paths are relative to `src/pages/math-levels/MG8/LinesAnglesAndShapeClassificationLab/`.

## Shell / all units

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| corner checker | MG7 name kept (decision 2A). Unit 1 Watch "What makes an angle": "Lay the corner checker in it. It is a card with a square corner." | all units' help and Show me; a tool on Practice and Test pictures ("Tap a corner to lay the corner checker in it.") | Violet. Round 1: always "corner checker" (or "checker"), not "the card" alone. The tool gives no ✓ / ✗ |
| almost square | Unit 1 Watch "Almost a right angle": "Almost square is not a right angle." | Unit 1 | Round 1 (E1-04): replaces "close"; "close" is never used for "near" |
| side names (AB, DA) | Spoken letter by letter ("A B") through `Seg` in `diagrams/kit.tsx`; buttons carry the spaced text | Units 2, 4 | Round 1 (E1-02). A few plain-text Show me / explain lines still name sides (see round-1-fixes.md) |
| right angle (NEW) | Unit 1 Watch: "A right angle is a square corner." | all | Grade-4 trap: "right" also means "correct". Praise for a right No is "Right!" only when the answer is No (rule); "Yes!" otherwise |
| vertex (NEW) | Unit 1 Watch: "The rays meet at B. B is the vertex." | Units 1, 3, 4 ("At which vertex…"); Unit 1 What is it?: "Which point is the vertex? Type its letter." (round 3, C3-06) | Corner names A, B, C, D sit outside the shape |

## Unit 1: Points, Lines, Rays & Angles

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| point | Watch: "A point is one exact spot." (`segRayLineFrames`) | Unit 1 | Named with a capital letter |
| line segment (NEW) | Watch: stops at both ends, 2 endpoints | Units 1, 5 | Always "line segment", never "segment" alone in student text |
| ray (NEW) | Watch: starts at a point, an arrow keeps going | Units 1–2 | "Ray PQ starts at P and goes on through Q" in the drawing prompt |
| line (NEW meaning) | Watch: arrows at both ends, keeps going both ways | all | |
| endpoint (NEW) | Watch rings each endpoint; Key Idea "a line segment has 2, a ray has 1, a line has 0" | Unit 1 | Colored violet in Explore / Check / Practice |
| angle (NEW) | Watch: "Two rays from one point make an angle." | all | |
| acute / obtuse (NEW) | Watch: ray inside the card = acute; outside = obtuse | Units 1, 3 | "acute" sounds like "a cute" (grade-4 note): always written, never only spoken |

## Unit 2: Parallel & Perpendicular Lines

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| parallel (NEW) | Watch: gap strip 3, 3, 3: "Always 3 apart. They never meet." | Units 2, 4 | Checked with the gap at dot 1 and dot 2, never by eye |
| perpendicular (NEW) | Watch: the checker fits where they cross; 4 right angles | Units 2, 4 | A tipped line: "Now the checker does not fit." |
| neither (NEW) | Watch "Perpendicular" (tipped line) and the crossing picture: "Not parallel and not perpendicular. We call that neither." | Unit 2 | Round 1 (E1-09): taught before it is asked. Round 2 (E2-29): the answer button is "no line" ("No line is perpendicular to it."); "neither" stays in the Watch and the Look here |
| squares apart | "How many squares apart are the lines at dot 1?" | Unit 2 | Counted straight down; "1 square apart" (singular) |
| go … right and … up | Watch "Perpendicular": "From P, go 1 right and 2 up." | Unit 2 drawing hints | Round 1 (E1-10): replaces "Copy the blue line's steps". Round 2 (E2-31): "Swap the numbers. Down becomes up." before the steps |
| turn (the green line) | Now you try: "Turn the green line." | Unit 2 | Round 2 (E2-35): replaces "tip" |
| pair of parallel sides | "Sides of a shape" tab; orange arrow marks | Units 2, 4 | "1 pair", "2 pairs" (grammar wins) |

## Unit 3: Classifying Triangles

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| equilateral (NEW) | Watch: "All 3 sides are 6 cm. An equilateral triangle." | Unit 3 | |
| isosceles (NEW) | Watch: "2 sides are 7 cm." and "Isosceles means at least 2 sides the same. So an equilateral triangle is isosceles too." | Unit 3 | Decision 5A. Never asked "name it by its sides" of an equilateral triangle |
| scalene (NEW) | Watch: "No sides the same." | Unit 3 | |
| right / acute / obtuse triangle (NEW) | Watch "Name it by its angles" with the checker | Unit 3 | "A triangle can have only 1 right angle" (Check Q2 follow-up) |
| name it by its sides / by its angles | Practice step prompts | Unit 3 | Round 1: the Test asks "Name this triangle by its angles and by its sides." ("full name" removed) |
| matching sides / longest side | "How long is each of the matching sides?" / "How long is the longest side?" | Unit 3 Practice and Test follow-ups | Round 2 (C2-05a / C2-08): typed length with its unit |
| biggest angle | "At which vertex is the biggest angle?" | Unit 3 (By angles step 1 since round 3; Check Q2) | "It is across from the longest side." (hint, Show me) |

## Unit 4: Classifying Quadrilaterals

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| trapezoid (NEW) | Watch: "1 pair. It is a trapezoid." then "A trapezoid has at least 1 pair. This one has 2, so it is a trapezoid too." | Unit 4 | Decision 6A |
| parallelogram (NEW) | Watch: "2 pairs." | Unit 4 | |
| the rings / smallest ring | Watch "The rings grow"; Now you try "Tap the smallest ring this shape fits in." | Unit 4 | MG7 rings grown (7A) |
| Which name tells the most about it? | Check / Practice / Test name pick | Unit 4 | A true but bigger ring is offered and explained ("True, but… A smaller ring fits.") |
| every ("Is every rhombus a parallelogram?") | Watch tab "Every square is a rectangle" (rings lit) | Unit 4 | No picture until help. Hint for the fact: "What does every rectangle have?" (E1-20); ring names as on the picture ("the Rhombuses ring", E1-21) |
| side strip | Watch "Count parallel pairs" frame: "Lay the side strip along each side. It is as long as side AB." | Unit 4 Special shapes (tool on the picture) | Round 1 (C1-08 / E1-19): replaces "Count the squares along each side". Round 2 (C2-06): a tool the student taps: "Tap a side to lay the side strip on it." |
| at least ☐ pair | "A trapezoid has at least ☐ pair of parallel sides." | Unit 4 Every? and Tests | Round 1 (E1-18): a one-blank sentence |

## Unit 5: Lines of Symmetry

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| line of symmetry (NEW) | Watch: fold on the dashed line; "The halves match. It is a line of symmetry." | Unit 5 | Violet dashed line |
| fold / halves / match | Watch "Fold and match" | Unit 5 | A wrong fold: "A part sticks out." (red) |
| through the middle is not enough | Watch: rectangle corner-to-corner fold | Unit 5 | Key Idea |
| Think about folding on the line. | Hints, Check reasons, Key Idea: "Think about folding on the line. Does each part land on a matching part?" | Unit 5 | Round 1 (E1-22): one phrase; replaces "Picture folding it" and "Fold it in your mind" |
| up-and-down / side-to-side / corner-to-corner fold | Check Q3: "1 up-and-down fold, 1 side-to-side fold and 2 corner-to-corner folds. 4 lines." | Unit 5 | Round 1 (E1-23). Round 3 (C3-07): "corner to corner" always means through two of the shape's own corners; other shapes' extra folds are "on a slant". |
| letter T, H, E, U, F, I, L | Watch tab "Letters"; Practice / Test | Unit 5 | Block letters on the grid (12A) |

## Words this lab avoids on purpose

- "degrees", "°", protractor words: belong to MG8 Angles & Protractor (after this lab).
- "infinite", "forever" alone: we say "keeps going".
- "congruent", "reflection", "intersect": "same length", "fold", "cross".
- "segment" without "line" in student text.
- "exactly 2" for isosceles and "exactly 1 pair" for trapezoid (decisions 5A, 6A).

## Findings

- English check (`node scripts/english-check.cjs --grade 4`): 509 strings, 0 over 18 words. Fixed: "If the lines keep going, …" (if-first) and "in all" (addition cue) in Unit 1. Left: 3 "At which vertex…" flags (the checker reads "which" as a relative clause; it is a question word).
- Round 3 (E3-41): lengths in sentences say "inches" and "meters" in full ("9 inches"), so the voice never says "in" or "m"; triangle pictures keep the short labels. Answer boxes show "inches" / "meters" after the box.
