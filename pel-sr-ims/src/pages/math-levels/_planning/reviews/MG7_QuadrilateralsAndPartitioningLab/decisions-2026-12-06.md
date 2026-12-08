**Confirmed by Mr. Lee 2026-12-07 (rule page B1/B2; this lab is B1):** "OK, keep them all" (`AllLabs_RuleProposals_2026-12-06/`). Every call below now stands as approved.

# MG7 Quadrilaterals & Partitioning: decisions for the build (2026-12-06)

Mr. Lee is away (6–7+ hours) and asked us to keep going on best judgment. He has **not** answered
this lab's mockup (`mockup/index.html`; no `mockup/answers.json`). Every card below is
**Claude's call (Mr. Lee away)**. Each one is easy to undo; the "Undo" line says where.

Rule used: the mockup's recommendation (option A), except two lead overrides (decisions 8 and 14),
and the patterns Mr. Lee set in the MG7 Multiplication and Division mockups
(`MG7_MultiplicationFoundationsLab/mockup/answers.json`, `MG7_DivisionAndWordProblemsLab/mockup/answers.json`):
he picked the recommendation on 22 of 26 cards, wants **skip counting before × and ÷** and
**strategy first** (Multiplication decision 10 note), and asked that skip counts by 2s, 3s, 5s and 10s
play **quickly** (Multiplication Unit 3 note).

| # | Card | Call | Why (one line) | Undo |
|---|---|---|---|---|
| 1 | "Square corner" or "right angle" | **A** (Claude's call, Mr. Lee away): say "square corner"; name "right angle" once, on the last step of the Watch "Check the corners". | "Right angle" is not on the grade-3 word list; MG8 names it, and the one line bridges to it. | One caption in `diagrams/scenes1.tsx` (`cornersFrames`). |
| 2 | How students see square corners and same-length sides | **A** (Claude's call, Mr. Lee away): the Watch lays a **corner checker** and a **side strip** on the shape; later pictures show the marks (violet square-corner marks, orange tick marks). Practice Show me plays the checker / strip. Unit 2 judge pictures sit on a dot grid with no marks (the dots are the check); marks come with help. | 3.G.1 is about attributes; the student needs a way to check them, and a turned square must not look like a rhombus by eye. | `shared/anim/GeoNodes.tsx` pieces are additive; the lab chooses when to show them. |
| 3 | The picture of the families | **A** (Claude's call, Mr. Lee away): nested rings (big Quadrilaterals ring; Rectangles and Rhombuses rings overlap; squares in the overlap). | Shows "a square is both" as a place, not a sentence; the mockup's tab. | `ringsFrames` in `diagrams/scenes1.tsx`, `RingSort` in `diagrams/tools.tsx`. |
| 4 | "True or False" rule questions | **A** (Claude's call, Mr. Lee away): "Is every square a rhombus?" Yes / No, then a follow-up about the fact that decides it; both "every" questions of a pair in one problem; Test Yes 40–60%. | Matches the MG6 rule (every Yes/No has a follow-up) and Mr. Lee's MG6 Q4 answer. | Unit 1 `everyProblem` / Test `everyQuestion`. |
| 5 | Unit 1 sort on an iPad | **A** (Claude's call, Mr. Lee away): tap a shape, then tap the ring it goes in; a wrong ring says why ("Check its corners.") and the shape goes back. | Touch-safe, read aloud, and the sort checks each move (sandbox rule). | `RingSort` in `diagrams/tools.tsx`. |
| 6 | Unit 2 drawing tool | **A** (Claude's call, Mr. Lee away): tap 4 dots on MG5's dot grid (moved to `shared/anim/DotGridDraw.tsx`); "Check my shape" lays the checker and strip and says what it found; no live checklist. | Reuses the tool that refuses crossing / touching sides and names the dot (geometry strand note). | `QuadDraw` in `diagrams/tools.tsx`. |
| 7 | "Parallel" and the trapezoid group | **A** (Claude's call, Mr. Lee away): keep the shape and the trap ("It looks like a rectangle. Check the corners."), never the word "parallel". | "Parallel" is a grade-4 word; the trap (straight-across sides ≠ rectangle) is the point. | Unit 2 `lookAlikeProblem`. |
| 8 | The word "area" | **A — lead override (Area & Perimeter IS required):** the lead already added `MG6_AreaAndPerimeterLab` to this lab's `LAB_NEEDS`. Unit 3 says "area" with one reminder: "Area is how many squares cover it." | Lead decision; matches 3.G.2's own words. | The lead's `LAB_NEEDS` line; one Watch caption. |
| 9 | Working back from a fraction without × and ÷ | **A** (Claude's call, Mr. Lee away): lay copies of the part until the whole is full and skip count the squares (2, 4, 6, 8); the count goes quickly. | Mr. Lee's pattern: skip counting before × and ÷, strategy first (Multiplication 10 note, Area Q2); quick skip counts (Multiplication Unit 3 note). | `workBackFrames` in `diagrams/scenes3.tsx`; Unit 3 `backProblem`. |
| 10 | Practice cut tool | **A** (Claude's call, Mr. Lee away): tap grid-line pieces to cut; parts fill in; any parts with the same number of squares are right, different shapes too. | 3.G.2's verb is "partition"; Mr. Lee's approved rule AP1 (the student chooses the split). | `CutGrid` in `diagrams/tools.tsx`. |
| 11 | Unit titles | **A** (Claude's call, Mr. Lee away): "What Makes a Quadrilateral", "Draw One That Is None of These", "Equal Areas and Unit Fractions". Unit ids unchanged, so saved stars stay. | "Attribute" and "partitioning" are not taught words; titles count. | `title` in the 3 unit files. |
| 12 | Colors | **A** (Claude's call, Mr. Lee away): shapes one soft grey-blue; sides and tick marks orange; corners, checker, strip and square-corner marks violet; Unit 3 counted part and top number blue, cuts and bottom number orange, the whole violet. Tests plain. | Same meanings as MG5 Shapes (sides orange, angles violet) and MG6 Fractions (blue / orange / violet). | `diagrams/qp.tsx` constants. |
| 13 | A right Check answer still plays its show-it | **A** (Claude's call, Mr. Lee away): yes, a little faster (`PlayShowOnRight`). | Mr. Lee said yes for MG5 Shapes, the MG6 labs and MG7 Division (decision 12 A). | One `PlayShowOnRight.Provider` in the shell. |
| 14 | Typing: number pad or iPad keyboard | **B — lead override (Mr. Lee's MG7-wide answer):** the iPad keyboard; no on-screen number pad (no `EarlyLearnerProvider`). Fraction answers still type into two stacked boxes, top first. | Mr. Lee's answer for all MG7 labs. | Shell: no `EarlyLearnerProvider`. |
| 15 | How many Watch examples | **A** (Claude's call, Mr. Lee away): pair + 2 tabs (Unit 1), pair + 1 tab (Unit 2), pair + 2 tabs (Unit 3). | Each tab is a Check trap or a Practice group that must be taught first. | `Watch` in each unit file. |
| 16 | "Now you try" in Explore | **A** (Claude's call, Mr. Lee away): one per unit: 1 sort into the rings; 2 tap 4 dots to draw one that is none of the 3 kinds; 3 cut a rectangle into equal parts. | "Do the action in Explore" rule (K–3); each unit's verb is an action. | `NowTry` in each unit file. |

## Other calls made in the build (beyond the cards)

- **Unit 2 Test has one drawing question.** The look said the Test view can't build a shape. It can
  now, with no engine change: a Test `customStep` with `grade` (added for MG5 Measurement, used by
  MG6 Fractions' "Shade" question) grades what the student drew on Done. The dot grid runs in a
  quiet Test mode (no red marks, no reasons). (Claude's call, Mr. Lee away.) Undo: drop
  `drawQuestion` from `DrawingNonExamplesTest.tsx`.
- **Unit 3 Test has one cutting question**, the same way (the cut tool in a plain Test mode).
  (Claude's call, Mr. Lee away.)
- **MG6 Area's rows of squares were not moved.** Unit 3's grids are drawn from this lab's own
  part maps (any shape of parts, any cut path), not Area's row-by-row skip-count scenes, so Area is
  not a 2nd user yet. Division still decides that move.
- **Old pictures removed:** `QuadTile.tsx`, `QuadBuilder.tsx`, `AreaPartition.tsx` (one user each,
  replaced by the rebuild; the shared-extraction note said the rebuild decides).
