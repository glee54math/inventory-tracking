# MG4 Shapes and Fractions Intro: full-lab review, round 3 (last) merged fix list (2026-12-03)

Sources: `round-3-curriculum.md` (0 Blocker, 1 Major, 2 Minor, 2 Polish; round 2: 10 fixed, 1 caused a new
problem) and `round-3-english.md` (0 Blocker, 0 Major, 2 Minor, 1 Polish; round 2: 8 fixed, 1 caused a new problem).
Round 3 is the last round (3-round cap): these fixes are applied, then whatever is left is reported as open.

## Decided by Claude (easy to undo)
- **C3-02 + E3-34:** the story no longer limits the pair ("Look at this rectangle. You will build it with 2
  shapes."); the wrap-up names the pair the student built and says "same"/"different" only when true. No
  teaching wrong try.

## Fix
| ID(s) | Sev | Where | Change |
|---|---|---|---|
| C3-01 | Major | ComposingShapesTest.tsx Q1, Q3; Module Test Q6; Practice build wrap-up | Test items ask about the drawn parts ("Look at the line inside. What are the 2 parts?"); Practice wrap-up when the built pair differs from the drawn one: "2 triangles make it too. This one has 2 rectangles." Script: 0 Test wrong buttons that Practice accepts on the same picture |
| C3-02 + E3-34 | Minor | Same parts / Different parts build stories + wrap-ups | As decided |
| C3-03 | Minor | build steps' Show me | Show me says what it shows ("Watch. A square and a triangle make the house."), never "You made it!" / "The answer is Made." |
| E3-35 | Minor | Practice "Which one has equal parts? A or B?", "Is each part a half or a fourth?"; Unit 3 Test Q2, Q5, Q8 | Buttons are read aloud after the question: bare questions ("What is each part?", "Which part is bigger?") |
| C3-04 | Polish | Explore sandbox House | Accept a rectangle and a triangle where Practice does |
| E3-36 | Polish | Check Q4 button | "Same size" |
| C3-05 | Polish | — | Skip (optional) |
