# MG4 Shapes and Fractions Intro: full-lab review, round 3 (last) fixes (2026-12-03)

**Fixer:** math-lab-fixer.
- **Fix list:** `round-3-merged.md`.
- **Reports:** `round-3-curriculum.md` and `round-3-english.md`.
- **Lab:** grade 1 (iPad, audio-first).
- **Commits:** none.

## Summary

The fix list has 6 items to fix; C3-05 is skipped, as the list decided.
- **Fixed: 6.**
- **Partly fixed: 0.**
- **Not fixed: 0.**
- **Needs decision: 0.**

Still open after the 3-round cap: listening to the "ay" letter labels on a real iPad voice (E1-09), and a live help-ladder click-through. Playwright isn't available here.

| ID | Sev | Status | Change |
|---|---|---|---|
| C3-01 | Major | Fixed | See "C3-01: the Test and Practice now agree" below. |
| C3-02 + E3-34 | Minor | Fixed (as decided) | See "C3-02 + E3-34: stories and wrap-ups" below. |
| C3-03 | Minor | Fixed | Build Show me: "Watch. A square and a triangle make the house. Count the parts: 1, 2." The explain line is empty before a build (no "You made it!"), and the answer line names the parts ("The answer is a square and a triangle."). The tower build's Show me line is "Bottom first, then up. That makes this tower." and its answer is the order ("the cube, then the cone"), not "You built the tower!" / "Built". No engine change. |
| E3-35 | Minor | Fixed | See "E3-35 + E3-36: prompts no longer read their choices" below. |
| C3-04 | Polish | Fixed | The Explore sandbox's House uses `buildMatch` for the house, so a rectangle and a triangle count, as in Practice. Its line names the pair built ("You made a house! A rectangle and a triangle."). |
| E3-36 | Polish | Fixed | See "E3-35 + E3-36: prompts no longer read their choices" below. |

### C3-01: the Test and Practice now agree

**Test Q1, Q3 (and Module Test Q6)**
- They now ask about the drawn parts: "Look at the line inside. What are the 2 parts?", with explain "The parts are 2 squares."
- The hint is "Look at one part. Count its sides. Then look at the other part." For the half circles it is "…It is half of a circle."
- I also removed every wrong button whose pair the Practice build accepts for that outline (`alsoFills`). That brought the checker's script to 0, as the fix list asked.
- To keep the answer guessable from neither side, the wrong-button pool now includes "2 half circles". For a shape made of 2 same shapes, one wrong button also names 2 same shapes. For 2 different shapes, one wrong button also names 2 different shapes (the C1-11 rule).

**Practice wrap-up**
- When the student built a different pair from the parts drawn, the wrap-up says: "2 triangles make it too. This one has 2 rectangles."

**Where the build table lives now**
- `BUILD_FITS` / `buildMatch` moved from `ComposingShapes.tsx` to `diagrams/CompositeShape.tsx`. This lets the Test use it without importing the Practice unit.
- `ComposingShapes.tsx` re-exports `buildMatch`.

### C3-02 + E3-34: stories and wrap-ups

**Stories**
- "Same parts": "Look at this rectangle. You will build it." It has no "2", because step 2 asks that count.
- "Different parts": "Look at this house. You will build it with 2 shapes."

**Wrap-ups** (`BuildWrap`, both kinds) name the built pair and say *same* or *different* only when true:
- "2 triangles make this square. Both parts are the same shape."
- "A square and a triangle make this house. They are different shapes. It has 5 outside sides."
- When the drawing shows other parts: "2 rectangles make it too. This one has a square and a rectangle. It has 4 outside sides."

### E3-35 + E3-36: prompts no longer read their choices

The engine reads the answer buttons after the question, so these prompts no longer list their choices:

| Where | New prompt |
|---|---|
| Practice | "Which one has equal parts?" / "What is each part?" |
| Test Q2 and Q5 | "The parts are equal. What is each part?" |
| Test Q8 | "Two shapes, the same size. Which part is bigger?" / "…smaller?" |

I found no other MG4 Practice or Test prompt that lists its choices.

E3-36: the Check Q4 button now reads "Same size" (was "The same"). Its id and its "why" line are unchanged.

## Changed files
All paths are under `src/pages/math-levels/`. No shared file was changed.
- `MG4/ShapesAndFractionsIntroLab/diagrams/CompositeShape.tsx`: the build table moved here (`BuildPair`, `BUILD_FITS`, `SAME_OUTLINE`, `buildMatch`).
- `MG4/ShapesAndFractionsIntroLab/units/ComposingShapes.tsx`:
  - `BuildWrap`, plus the `BuiltLine` change (no praise before a build);
  - the stories, the build and tower Show me lines and answer text;
  - the sandbox house.
- `MG4/ShapesAndFractionsIntroLab/units/ComposingShapesTest.tsx`: the Q1/Q3 prompt, hint and explain; `alsoFills`, `LABEL_POOL`, and the `distinctLabels` order.
- `MG4/ShapesAndFractionsIntroLab/units/PartitioningShapes.tsx`: Practice prompts and the "Same size" button.
- `MG4/ShapesAndFractionsIntroLab/units/PartitioningShapesTest.tsx`: Q2, Q5 and Q8 prompts.
- `_planning/Grade-1/ShapesAndFractionsIntroLab/vocabulary.md`: the round 3 rows and note.

## Verification

**Checker's script** (`scratchpad/mg4r3/r3.tsx`):

| Check | Result |
|---|---|
| Test Q1 sittings with a wrong button the build accepts | 0.0% |
| Test Q3 sittings with a wrong button the build accepts | 0.0% |
| Test Q5 "No" answers whose pair the build accepts | 0 |
| "Same parts" / "Different parts" targets that accept a pair the story rules out | 0.0% / 0.0% |
| Practice typed-answer leaks (every kind) | 0 |
| Module Test sittings with a repeated prompt and answer | 0 |

**My script** (`scratchpad/mg4fix3/r3fix.tsx`):
- **Q1 and Q3 buttons:** the answer was never the only "same" or the only "different" button, there were always 3 buttons, and the answer's position was 33/33/34%.
- **Wrap-ups:** I rendered the wrap-up and explain for every target × accepted pair. Each is true for what was built and what is drawn.
- **Show me before a build:** the explain is empty and the answer names the parts.

**Earlier rounds' scripts:**
- Round 1 sim: C1-01 and C1-02 are 0.0%, and Module repeats are 0.
- Round 2 script: build table 0 / 0 / 0, "2 ways" 50.3%, wrap-ups at most 4 sentences, 0 leaks.

**Builds and checks:**
- `npx tsc --noEmit -p tsconfig.app.json`: clean (no errors outside MG5/).
- `npx vite build`: **fails, but only inside MG5/.** The error is `AddingFourTwoDigitNumbersTest.tsx` importing a missing `buildAddColumns` from MG5's `logic.ts`, which is the other session's work in progress. MG4 itself transforms without errors.
- `english-check --grade 1`: the same 2 long-line flags as round 2 (the shell screen block and the accepted Mia prompt).

**Pictures:** no picture changed this round except the sandbox's success line, so there was no new render.

## Noticed, not fixed
- **C3-05 (skipped):** a Yes-case miss rings one part and shows "1 of n", which shows a part, not that the parts are the same size.
- **Q1 and Q3 share a prompt.** Both now say "Look at the line inside. What are the 2 parts?" in one Unit 2 Test sitting. They have different pictures and answers, and the repeat check (prompt + answer) passes.
- **"Different parts" star.** The "different-combo" star can be earned by building a target with 2 same shapes (2 triangles for the long rectangle). That follows the decision that every true fit counts. The wrap-up now says what was built.
- **E1-09:** listening to "ay" on a real iPad is still open.
- **LAB_STATUS.md** was not updated; the caller can update it.
