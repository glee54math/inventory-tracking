# Vocabulary: MG7 Quadrilaterals & Equal Parts

- **Level:** MG7. **Lab:** Quadrilaterals & Equal Parts (shown name since round 1, E1-30; the folder and ids keep "Partitioning": `MG7/QuadrilateralsAndPartitioningLab`). **Grade:** 3. **Standards:** 3.G.1 (Units 1 and 2), 3.G.2 (Unit 3).
- **Written:** 2026-12-06 by the round 0 builder, read from the code as built (`reviews/MG7_QuadrilateralsAndPartitioningLab/round-0-build.md`). **Updated** 2026-12-06 by the round 1 fixer (`round-1-fixes.md`, E1-31).
- **Unit order:**
  1. What Makes a Quadrilateral
  2. Draw One That Is None of the 3 Kinds
  3. Equal Areas and Unit Fractions
- **Assumes known from earlier labs:**
  - MG5 Shapes & Equal Shares: sides, corners, angle (MG5: "A corner is called an angle."), triangle, pentagon, equal shares, halves / thirds / fourths, "lay one part on the next one", it fits / it does not fit.
  - MG6 Fractions Foundations: fraction, 1 whole, equal parts, top number / bottom number (typed top first), 1 fourth, "1 part of 4 equal parts".
  - MG6 Area & Perimeter: area, square units, "count the squares".
  - MG2: count on.
- **Not assumed:** "square corner". MG5 never says it (it says "angle"); MG4 avoided it. This lab teaches it (Unit 1). (Round 1, E1-05.)
- **Words this lab does not use:** "best name" (Tests ask "What is it?" with "only" choices, C1-08); "lopsided" in prompts (Test follow-ups reworded, E1-07; the word stays only in code names); "parallel" (decision 7); "angle dot" (now "corner dot", E1-11).
- **"kind" vs "type":** in this lab "kind" is a math word (the 3 kinds of quadrilateral). Labels about problems say "type" ("Solve each type of problem 2 times", E1-29).
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.

Paths below are relative to `src/pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/`. `scenes1.tsx`, `scenes2.tsx`, `scenes3.tsx`, `tools.tsx` and `qp.tsx` are in `diagrams/`; the unit files are in `units/`.

Colors (Explore, Check and Practice only; no colors on Tests):
- Blue: sides and the part we name.
- Orange: same-length tick marks, cuts and the bottom number.
- Violet: square-corner marks and the whole.

## Unit 1: What Makes a Quadrilateral (`units/AttributesOfQuadrilaterals.tsx`, `scenes1.tsx`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| quadrilateral | Watch "Count the sides": "4 sides. It is a quadrilateral." | all units | Rule said as "A quadrilateral has 4 sides." |
| side / sides, count each side once | Watch "Count the sides" | Units 1–2 | Look here: "Count each side once." |
| a corner that points in | Watch "Count the sides", step "in": "This corner points in. It still has 4 sides." | Check Q1, Practice "Is it a quadrilateral?", Test | One bridge line before it: "Each corner is also called an angle." (E1-11). A corner that points in is never a square corner (C1-01) |
| square corner (violet mark) | **Taught here** (round 1, E1-05): Watch "Check the corners": "This card has a square corner. It looks like the corner of a page." | Units 1–2 | "right angle" is said once in this Watch and is never asked |
| corner checker | Watch "Check the corners": "We call it the corner checker."; the card is laid on each corner, ✓ or ✗ | Units 1–2 (Show me; Practice hint pictures) | Hints say "Look at the corner checker." (the hint picture lays it) |
| rectangle: 4 square corners | Watch "Check the corners", step "rect" | all of Units 1–2 | |
| same length, same-length sides (orange ticks) | Watch "Same-length sides" | Units 1–2 | "Its 4 sides are the same length." |
| side strip | Watch "Same-length sides": "This side strip is as long as this side." | Units 1–2 (Show me; hint pictures) | "Lay the side strip on the next side." (E1-12) |
| rhombus / rhombuses: 4 same-length sides | Watch "Same-length sides" | Units 1–2 | Plural "rhombuses" (not "rhombi") |
| square: both kinds | Watch "A square is both" | Units 1–2 | "A square goes where the rings overlap." |
| the rings: Quadrilaterals ring only, Rectangles ring, Rhombuses ring, Both rings: the middle | Watch "A square is both"; Now you try (RingSort) | Check Q2, Practice "The rings", Tests (the Test shows the rings) | Ring choices are the same four words everywhere (round 1, C1-09 + E1-08) |
| a square, a rectangle only, a rhombus only, none of the 3 kinds | Practice "Square or rhombus?" step 3; Unit 2 Practice "Turned or look-alike" step 3 | Unit 1–2 Tests ("What is it?") | "only" so no true name is ever marked wrong (C1-08) |
| overlap | Watch "A square is both" | Look here only | |
| turned, turning ("Turning does not change the corners.") | Watch "Count the sides", step "turn"; Check Q2 | Units 1–2 | Kept as is: the English checker flags "It is turned" as passive |
| slanted | Watch "Same-length sides" ("This shape is slanted.") | Units 1–2 | Kept as is (passive flag) |
| "Is every … a …?" | Check Q4 ("Is every square a rhombus?", "Is every rhombus a rectangle?"; no "must") | Practice "Every one?", Unit 1 Test, Module Test | No pictures; Practice has the same no-picture draws |
| "must have" (what a kind needs) | Practice "Every one?": the story "Think about what each kind must have.", the hint, the Show me lines ("A rectangle must have square corners. Every square has them.") and the fact lines ("A rectangle must have 4 square corners.") | Practice "Every one?" follow-ups, Unit 1 Test, Module Test ("How many square corners must a rectangle have?", "How many sides must a quadrilateral have?", "How many sides of a rhombus must be the same length?") | Round 2 (C2-03 + E2-32, lead's call): every "must" count is positive (4); never "must have 0". Check Q4 does not say "must" (the round 1 row was wrong) |
| not how it looks | Key Idea; why lines | Units 1–2 | Replaced "not the look" (E1-09) |

## Unit 2: Draw One That Is None of These (`units/DrawingNonExamples.tsx`, `scenes2.tsx`, `tools.tsx`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| the 3 kinds; none of the 3 kinds (not a square, not a rectangle, not a rhombus) | Watch "Change a square", first step: "The 3 kinds: a square, a rectangle, a rhombus." (E1-14); unit title; the Practice picture "Not these 3 kinds" | Unit 2, Module Test | Always "the 3 kinds", never "subcategories" |
| corner dot (move one corner dot, take one corner dot away) | Watch "Change a square", "Still 4 sides" | Unit 2 | Was "angle dot" (E1-11). The shared dot grid still says "Dot 3 is not an angle." |
| dots, tap 4 dots | Now you try (QuadDraw); Practice "Draw one" | Unit 2, Tests | Undo / Start over / Check my shape |
| change a square | Watch "Change a square": move 1 dot, then check the corners and the sides | Unit 2 | |
| still 4 sides | Watch "Still 4 sides": a 5-sided shape loses a corner | Check Q1, Practice "Is it a quadrilateral?" | |
| it is still one of the kinds (turned rectangle) | Watch "Turned is still a rectangle" | Check Q2, Practice "Turned or look-alike", Tests | |
| looks like a rectangle (look-alike) | Practice "Turned or look-alike" | Unit 2, Tests | Practice title "It looks like a rectangle" |
| Maya, Leo, Ana, Zoe … ("Is Leo right?") | Check Q1–Q3 | Unit 2, Tests | Names come from `PEOPLE` in `qp.tsx` |

## Unit 3: Equal Areas and Unit Fractions (`units/PartitioningEqualAreas.tsx`, `scenes3.tsx`, `tools.tsx`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| area ("Area is how many squares cover it.") | Watch "Cut into 4 equal parts" | Unit 3 | A bridge line from Area & Perimeter. Kept: the checker flags it as an echo question |
| same area, equal areas | Watch "Same area, new shape" | Unit 3 | "Same number of squares: same area." |
| equal parts, 1 part of 4 equal parts, 1/4 of the area | Watch "Cut into 4 equal parts"; Key Idea | Unit 3 | Fractions always stacked (MathText) |
| whole, 1 whole rectangle / shape / square | Watch and the picture labels | Unit 3 | Always with its object or "1" (whole / hole). Prompts say "this rectangle / square / shape", never a bare "this whole" (E1-20) |
| cut, tap the lines to cut | Now you try (CutTry); Practice "Cut it"; Tests | Unit 3 | Check my parts (Practice) / Done (Tests) |
| unit fraction ("1/4 is a unit fraction: 1 part of the whole rectangle. The top number is 1.") | Watch "Cut into 4 equal parts", last step (round 1, E1-26) | Unit title | Not asked in a question |
| not thirds (parts that are not the same area); look about the same size, 9 and 7 | Watch "Not thirds" (a 9-and-7 step added, C1-06) | Check Q2, Practice "Equal parts?", Tests | |
| work back, lay copies of the part, count on, make n parts like the blue one | Watch "Work back from 1/4" | Check Q4, Practice "Work back", Tests | The Watch skip counts the squares (decision 9); the hint says "Make 3 parts like the blue one. Count on by 3." (E1-28); the Show me and Look here say "Make n parts like the blue one" (round 2, E2-42). No × or ÷ |
| the blue part, the biggest part | Check Q2 follow-ups | Unit 3 | |
| halves, thirds, fourths, sixths, eighths | the part names (`PART_NAME` in `qp.tsx`) | Unit 3 | Only 2, 3, 4, 6 and 8 parts |
