# MG4 Shapes and Fractions Intro, round 3 (final) fixes (2026-12-02)

Applies `anim-round-3-merged.md` (details in `anim-round-3-curriculum.md` and
`anim-round-3-english.md`). Final round: no review round follows. Nothing seen on screen
or heard; nothing committed.

**Checks:**
- `npx tsc --noEmit -p tsconfig.app.json` exits 0.
- eslint on `MG4/` and `MK4/ShapesLab/diagrams/StickBuilder.tsx`: 0 errors (1 warning that was already there).
- `npx vite build` passes.
- Reviewer scripts re-run (scratchpad `mg4r3.tsx`, 5,000 sittings; `mg4sim2.tsx`, 1,000 draws per kind):
  - Unit 3 button-label sets: 3, and 0 of them decide the answer (the old "There are" rule now scores 0.33, below chance).
  - Unit 2 Test Q2 answer 4: 50.3% (was 74.8%).
  - Unit 1 Test Q6 answer 3: 50.6% (was 75.2%). An open or bent triangle still appears in 70% of sittings.
  - No shape is clipped in any Practice kind or Test question. Every step's most common answer is at most 74%.
  - Unit 3 Test: no Q1 = Q4 or Q2 = Q5 repeats.

| ID | Status | Where | What changed |
|---|---|---|---|
| C3-50 | Fixed | `PartitioningShapes.tsx:393`; `PartitioningShapesTest.tsx` Q3, Q6, Q10 (Module Test uses the same functions) | Same two buttons in both cases: "Yes. They are halves." / "No. They are not halves." (fourths alike); Q10 keeps "They are halves." as its third button |
| C3-52 | Fixed | `DefiningAttributesTest.tsx` `sortPieces` | A triangle sort always hides an open or bent triangle; the second odd shape comes only half the time, so the count is 3 or 4 |
| C3-51 | Fixed (option a) | `DefiningAttributes.tsx` `makeClaim`; `DefiningAttributesTest.tsx` Q3 | New right claims that name a turn or a color ("This is a triangle. It is turned.", "This is a circle. It is red."), and a positive wrong color claim ("This is a square. It is red." on a rectangle). "not" still only appears in wrong claims (E2-40 kept) |
| C3-53 | Fixed | `DefiningAttributes.tsx` `buildJudge` / `closedLoop`; `MK4/ShapesLab/diagrams/StickBuilder.tsx` (new optional `judge` prop; MK4 doesn't pass it) | Any closed 3-stick loop is a triangle. A closed loop that isn't the shape hears "It is closed. Look at the sides." instead of "There is a gap." |
| E3-49 | Fixed | `DefiningAttributes.tsx` `BUILD_BY_SIDES` | "Build a shape. It has 3 straight sides." (all three alike, ≤ 10 words a sentence) |
| C3-54 | Fixed | `ComposingShapesTest.tsx` Q2 | Pick the count first (3 or 4), then a shape with that count |
| C3-55 | Fixed | `ComposingShapes.tsx` `samePiecesProblem` | Half-circle hint: "Look at one part. It is half of a circle." |
| C3-56 + E3-52 | Fixed | `ComposingShapes.tsx` `quarterPartsProblem`; `MovingPictures.tsx` `HalfCirclesPlayer`; Watch `say` | The always-No "Is each part a half circle?" became typed "How many of these parts make a half circle?" (2). Caption "4 of these parts make a circle too." |
| C3-59 | Fixed | `HalfCirclesPlayer` | The 4 parts are counted aloud "1." … "4.", numbered one at a time |
| C3-57 | Fixed | `SolidIcon.tsx` (`numbers`, `outlined`, default label "a tower of solids"); `ComposingShapes.tsx` `solidTowerProblem` | A miss on the count outlines each solid; Show me numbers them 1, 2, 3 from the bottom; the label says the real count |
| C3-60 | Fixed | `solidTowerProblem` | Title "Towers" (matches the Practice kind and Watch tab) |
| "Rectangles" for squares | Fixed | `samePiecesProblem` | "Rectangles" is never a wrong choice when the parts are squares |
| E3-50 | Fixed | `ComposingShapes.tsx` `LOOK.tall` | CFU Q2's Look here: "Look here. Two different shapes join. Look at the top. Look at the bottom." |
| C3-58 | Fixed | `HousePlayer` | The waiting triangle starts above and to the right, clear of the square |
| C2-46 leftover | Fixed | `ShapePartition.tsx` (`highlights`); `PartitioningShapes.tsx` compare kind | Show me on "How many fourths cover a half?" rings the half and the 2 fourths on that same half |
| E3-51 | Fixed | `DefiningAttributes.tsx` | "A rectangle has 4 sides." (the house line already said "5 outside sides") |
| E3-54 | Fixed | `DefiningAttributesTest.tsx` Q9 | "This is a square. It has 4 sides, all the same." |
| E3-53 | Fixed | `_planning/Grade-1/ShapesAndFractionsIntroLab/vocabulary.md` | *pizza*, the Yes/No button wording, the new build sentence, the half-circle count, a round-3 line |

**Open, not fixed (listed in `anim-summary.md`):**
- The build step's balls still sit on the corners (C2-40). A free grid needs new builder code and Mr. Lee's decision.
- No browser, iPad, speech or screenshot check.
