# MG4 Shapes and Fractions Intro: full-lab review, round 2 fixes (2026-12-03)

**Fixer:** math-lab-fixer.
- **Fix list:** `round-2-merged.md`.
- **Reports:** `round-2-curriculum.md` and `round-2-english.md`.
- **Lab:** grade 1 (iPad, audio-first).
- **Commits:** none.

## Summary

The fix list has 14 items to fix; C2-05 is skipped, as the list decided.
- **Fixed: 14.**
- **Partly fixed: 0.**
- **Not fixed: 0.**
- **Needs decision: 0.**
- **Open for the hand check:** listen to the "ay" letter labels on a real iPad voice (E1-09).
- **C1-06 (always 2 after a "Same parts" build):** left as is, as decided.

| ID | Sev | Status | Change |
|---|---|---|---|
| C2-01 | Major | Fixed | See "C2-01: what each target accepts" below. |
| C2-02 + E2-25 | Minor + Major | Fixed | See "C2-02 + E2-25: teaching the rectangular prism" below. |
| C2-03 | Minor | Fixed | "2 ways" is now Yes/No 50/50 (`< 0.5`). The ghost outline on a miss is kept. |
| C2-04 | Minor | Fixed | See "C2-04: a miss now changes the picture" below. |
| E2-26 | Minor | Fixed | **Story:** "Look at this square. You will build it. Both parts are the same shape." **Wrap-up** names the pair that was built: "2 triangles make this square. Both parts are the same shape." It drops the second sentence for a square + rectangle. I did not use the report's story "2 parts make it.": it gave away step 2's typed answer, and my leak script caught it. |
| E2-27 | Minor | Fixed | **Square group, No:** "No. The outside is not the same. The second one is a rectangle." / wrap-up "The second one is a rectangle, not a square. It has N parts." **Rectangle group, No:** "…It is a different rectangle." / "A different rectangle. The second one has N parts." |
| E2-28 | Minor | Fixed | Each claim now has its own `wrap`, in the order verdict → count → reason, at most 4 sentences. Example (open triangle): "Sam is not right. It has 3 straight sides. But it is not closed. It is not a triangle." |
| E2-29 | Minor | Fixed | Practice and Test Q7 now read: "Both squares have 4 parts, all the same size. Both have fourths." / "Look at the square with big and small parts. Its parts are not the same size." (that square is ringed) / "Yes. Both have 4 equal parts. Both have fourths." / "No. Only one has fourths. The other has big and small parts." / hint "…The cuts can be different." / wrap-up "Both have fourths. The cuts are different." |
| E2-30 | Minor | Fixed (as decided) | See "E2-30: Check prompts no longer list their choices" below. |
| E2-31 | Minor | Fixed | "Solve each kind of problem 2 times by yourself. That fills your stars. Only Mixed problems count." |
| E2-32 | Polish | Fixed | Build hint: "Look at the big shape. Find 2 shapes that fill it." |
| E2-33 | Polish | Fixed | Test Q5: "…Each part is a fourth. We also say 4 quarters." |

### C2-01: what each target accepts

Each target now accepts every pair that really fits, counting a square as a rectangle:

| Target | Accepted pairs |
|---|---|
| 2:1 rectangle | 2 squares, 2 triangles, 2 rectangles, square + rectangle |
| 3:1 and 4:1 rectangles | square + rectangle, 2 triangles, 2 rectangles |
| Square | 2 triangles, 2 rectangles (never 2 squares) |
| House | square + triangle, or rectangle + triangle |
| Tall house | rectangle + triangle only |

After the build, the picture keeps the target's outline:
- **When a drawing of the student's pair exists** (the 2:1 rectangle or the square), the picture shows the student's own parts.
- **Otherwise** it shows the target, and the explain adds: "You made it! 2 rectangles make it too."

Code: `BUILD_FITS`, `SAME_OUTLINE`, `buildMatch`, `BuiltLine` and `BuildRecord` in `ComposingShapes.tsx`.

### C2-02 + E2-25: teaching the rectangular prism

The Watch "A tower" tab (TowerPlayer) now:
- shows a rectangular prism alone first: "A rectangular prism.";
- then the cone comes down: "A rectangular prism and a cone make a tower."

The tab's line is now "A rectangular prism. A cone comes down on it. They make a tower." The solid sandbox opens with the prism at the bottom. The CFU's tower question still uses the cylinder and the sphere.

### C2-04: a miss now changes the picture

The first wrong tap now changes the picture in the Yes case too:
- **"Same size?" with equal parts:** one part is ringed, with "1 of 2" or "1 of 4" under it.
- **Two squares where both have fourths:** one part is ringed in each square (a small square and a triangle), each with "1 of 4".

The new `OneOf` helper draws the "1 of 2" / "1 of 4" line.

### E2-30: Check prompts no longer list their choices

The shared Check component now reads the answer buttons after the question, so these prompts no longer list their choices:

| Unit | New prompts |
|---|---|
| 1 | "What shape is it?", "Is this shape a triangle?" (×2), "What makes it a triangle?" |
| 2 | "Which 2 shapes make this tall house?", "Look at this tower. Which solid is on top?" (×2) |
| 3 | "This circle has 2 parts. Are they halves?" (×2), "Two circles, the same size. Which part is bigger?", follow-ups "What is each part?" (×2) |

Every one of these buttons has a text label, so the voice reads them. Practice and Test keep "Is each part a half or a fourth?", because they don't read buttons.

## Changed files
All paths are under `src/pages/math-levels/`. No shared file was changed this round.
- `MG4/MG4_ShapesAndFractionsIntroLab.tsx`: the path line.
- `MG4/ShapesAndFractionsIntroLab/diagrams/MovingPictures.tsx`: TowerPlayer redrawn with a rectangular prism.
- `MG4/ShapesAndFractionsIntroLab/units/ComposingShapes.tsx`: build table and pictures, the "Same parts" story and wrap-up, "2 ways", the sandbox, the tab line, Check prompts.
- `MG4/ShapesAndFractionsIntroLab/units/DefiningAttributes.tsx`: claim wrap-ups, Check prompts.
- `MG4/ShapesAndFractionsIntroLab/units/PartitioningShapes.tsx`: C2-04 pictures, E2-29 lines, Check prompts.
- `MG4/ShapesAndFractionsIntroLab/units/PartitioningShapesTest.tsx`: Q5 quarters line, Q7 lines.
- `_planning/Grade-1/ShapesAndFractionsIntroLab/vocabulary.md`: prism taught in Watch, the new lines, the round 2 note.

Not touched: MK4, MG5/, KCheck, the engine, `mathSpeech.ts`.

## Verification

**My script** (`scratchpad/mg4fix2/r2fix.tsx`):

| Check | Result |
|---|---|
| Build table (8 targets × 10 tray pairs): true fits rejected / false fits accepted / outline switched to another shape | 0 / 0 / 0 |
| "2 ways" Yes share (20,000 runs) | 49.7% |
| "2 ways" No lines that call a rectangle a square | 0 |
| "Is that right?" wrap-ups: most sentences / open triangle ending on a side count | 4 / 0 |
| Practice typed-answer leaks, all units (after the E2-26 story fix) | 0 |

**The checker's `scratchpad/mg4r2/r2.tsx`:**
- The build table now matches the list above.
- "2 ways" is Yes in 50.5% of runs.
- Every Practice kind has 0 leaks.
- Unit 2 Test sittings with a repeated prompt and answer: 0.
- The speech rule output is unchanged.

**The round 1 sim (`mg4r1/sim.tsx`):**
- C1-01 and C1-02: 0.0%.
- Module Test sittings with a repeated prompt and answer: 0.
- Answer splits are even, and "2 ways" is 50/50.

**Pictures:** I rendered these headless in Edge and looked at each one:
- the tower tab: the prism alone at step 0, then the cone on the prism at the end;
- two squares that both have fourths: a miss rings one part in each square, with "1 of 4" under each;
- "Same size?" halves and fourths: a miss rings one part, with "1 of n".

**Builds and checks:**
- `npx tsc --noEmit -p tsconfig.app.json`: clean (no errors outside MG5/).
- `npx vite build`: builds.
- `english-check --grade 1` on MG4 flags 2 long lines:
  - the shell screen block (13 words). The path line itself is now 9 + 4 + 4; I didn't find which other sentence is flagged.
  - the accepted Mia prompt.
  - The other flags are passive "turned"/"closed", "whole", and number placeholders, as in round 1.

**Not done:** a live click-through of the help ladder in the app. Playwright isn't available here.

## Noticed, not fixed
- **"1 of 4" on the two-square Yes miss.** Ringing a small square in one picture and a triangle in the other shows that each is a fourth, but not that the two are the same size. Overlaying one on the other, like the "match" Watch, would show that better. That is a bigger picture change, so it is left for the next checker.
- **Story hints at the count.** The "Same parts" build story's "Both parts" hints at 2. The count step is the always-2 one already accepted under C1-06, and no number appears in the story.
- **LAB_STATUS.md** was not updated; the caller can update it.
