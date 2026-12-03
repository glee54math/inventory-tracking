# MG4 Shapes and Fractions — Step 8 build report (round 0, 2026-12-02)

Built while Mr. Lee was away (he asked to keep going on the steps). **There is no approved
mockup:** every picture, word and number below is the builder's pick from the investigation
(`AllLabs_ExploreAnimations/investigation-MG3-MG4-2026-12-02.md`), the builder rules and the
MG3 lessons. All choices he hasn't approved are listed at the end.

Grade 1 (K–2 band: 1st-grade first-timers + behind 2nd graders, iPad, audio-first).

## Checks run
- `npx tsc --noEmit -p tsconfig.app.json`: exit 0.
- eslint on MG4, MK4 and `shared/anim`: 0 errors (warnings that were already there).
- `npx vite build`: passes.
- Generator simulation (esbuild bundle of the units, 20,000 Practice draws per bucket and
  5,000 per Test question): every bucket makes a valid problem (0 bad), and answer positions
  vary. Same-size / halves / fourths checks are now sometimes Yes, sometimes No. Unit 1 sort
  counts are 3 or 4. Unit 2's "same shape?" step is Yes or No by shape. The "how many solids?"
  step that was always 2 is now "Which solid is on top?".
- Not seen on screen or heard (no browser here).

## 1. Shared moves (MK4 unchanged)
- `MK4/ShapesLab/diagrams/Shape2D.tsx`, `countAlong.ts` and `ComposeShapes.tsx` were moved
  with `git mv` to `shared/anim/Shape2D.tsx`, `shared/anim/shapeCountAlong.ts` and
  `shared/anim/ComposeShapes.tsx`. MK4's old paths are one-line re-exports, so every MK4 import
  is the same.
- `ComposePlayer` (slide-and-turn pieces into an outline), `PlayProps` and the shape helpers
  (`beat`, `MOTION_CSS`, `svgStyle`, `pts`, `center`) were moved to the new
  `shared/anim/ShapePlayers.tsx`. MK4's `MovingPictures.tsx` re-exports `ComposePlayer` and
  imports the helpers from there. The code is word for word except for import paths.
- MK4's own players (walk, circle walk, change, position, face, stamp) stay in MK4.

## 2. Shell (`MG4_ShapesAndFractionsIntroLab.tsx`)
A copy of MG3's rebuilt shell with MG4's names. It includes:
- `EarlyLearnerProvider` (number pad, plain feedback, locked tried buttons);
- "Watch first" per student (`MG4:{student}:{unit}`);
- "Try one like it" (retry debts carried per student);
- plain lines: "Finish the Check above. Then you can practice.", "You did the practice! Take
  the test to finish this unit.", "You finished this unit. You passed the test.";
- hero: "Shapes and Fractions. What makes a shape. Build new shapes. Cut shapes into equal
  parts.";
- Module Test line: "{MODULE_TEST_TOTAL} questions. 5 from each unit." (15).

## 3. Units (MG4 → unit → Explore)
Every unit opens with a **Watch** carousel: two examples side by side (`layout="pair"`) and a
third idea on a tab. The student's own controls sit under **Now you try.** The Explore button
is now **Check for Understanding** (was "Quick Check").

### Unit 3, Halves and Fourths (`units/PartitioningShapes.tsx`, new `diagrams/MovingPictures.tsx`)
- **Left (CutMatchPlayer, equal):**
  1. "A square."
  2. "Cut it down the middle." The cut line draws itself.
  3. "Pull the parts apart."
  4. "Put the orange part on the blue part."
  5. "They match. 2 equal parts."
  6. "2 equal parts. Halves."
- **Right (CutMatchPlayer, not equal):**
  1. "Cut it. This cut is not in the middle."
  2. The same steps, then the extra sticks out and is ringed.
  3. "They do not match. Not the same size." "Not the same size. Not halves."
- **Tab "More parts" (SmallerPlayer):**
  1. "Two squares. Same size."
  2. "Cut this one into 2." "2 equal parts. Halves."
  3. "Cut this one into 4." "4 equal parts. Fourths."
  4. "Put a fourth on a half." "The fourth is smaller." The uncovered part of the half is ringed.
  5. "More parts. Smaller parts."
- **Check for Understanding:**
  - **1 (typed):** "This circle is cut into equal parts. How many parts?" → **2**.
    - Follow-up pick: "2 equal parts. Each part is…?" a half / a fourth → **a half**.
    - Look here: the square-cut example.
  - **2 (pick):** "This circle is cut into 2 parts. Are they halves? Yes or no?" (a 22/78 cut) → **No**.
    - Twin: a 45° equal cut → **Yes**, on the button tapped wrong.
    - Look here: not halves.
  - **3 (typed):** "This square is cut into equal parts. How many parts?" (X cut) → **4**.
    - Follow-up pick: "4 equal parts. Each part is…?" → **a fourth**.
    - Look here: halves at "Put the orange part on the blue part."
  - **4 (pick, 3 buttons):** "Two pizzas. Same size. Which slice is bigger: a half, a fourth, or
    the same?" → **A half**.
    - Show it rings one slice of each.
    - Look here: more parts at "Put a fourth on a half."
- **Practice:**
  - **Count steps:** a miss or Show me numbers the parts.
  - **Same-size steps:** a miss or Show me rings the biggest part.
  - **"Are they halves / fourths?":** the parts are the same size 1 time in 3 (answer Yes).
  - **Compare:** the halves and fourths pictures switch sides.
  - **Titles:** "Look at the parts", "Are they halves?", "Halves and fourths".
  - Unit title: "Halves and Fourths".
- **Test:** grade-1 English.
  - Q3 and Q6 are Yes 1 time in 3.
  - Q8's two pictures switch sides.
  - "quarter" and "pieces" are gone.

### Unit 2, Build Shapes (`units/ComposingShapes.tsx`)
- **Left:** the shared `ComposePlayer` with "trianglesToSquare". The pieces turn and slide in,
  then "Count the outside sides: 1 … 4", then "2 triangles make a square."
- **Right:** `ComposePlayer` "squares2ToRectangle": "Count the small squares: 1, 2." "2 small
  squares make a big rectangle."
- **Tab "A tower" (TowerPlayer):** "A cylinder." "A cone comes down." "The cone sits on top."
  "A cylinder and a cone make a tower."
- **Check for Understanding:**
  - **1 (typed):** "A square and a triangle make a house. How many outside sides does the house
    have?" → **5**.
    - Show it lights and numbers the 5 outside sides.
    - Look here: the triangles example at the outside count, which shows 4, not 5.
  - **2 (pick, 3 buttons):** "Which two shapes make this door?" → **A rectangle and a half
    circle** (others: 2 rectangles / A square and a triangle).
    - Look here: the triangles example.
  - **3 (typed):** "How many triangles make this rectangle?" (2 squares, each cut corner to
    corner) → **4**.
    - Follow-up pick: "Ana makes the same rectangle from 2 squares. Is it the same rectangle?"
      → **Yes**.
    - Look here: the squares example.
  - **4 (pick):** "Look at this tower. Which shape is on top: the cone or the cylinder?" →
    **The cone**.
    - Twin: a cube with a cylinder on top → **The cylinder**, on the button tapped wrong.
    - Look here: the tower tab.
- **Practice:**
  - **Help:** a miss or Show me numbers the pieces with thick outlines.
  - **"Take it apart":** step 2 is now "Are the 2 parts the same shape?", Yes or No by shape.
    It was "True or False: could it be built a different way", which was always True.
  - **"Stack solids":** step 1 is "Which solid is on top?". It was "How many solids?", always 2.
  - **Words:** "half circle" (no hyphen), "2 squares" (not "Two squares").
  - Unit title: "Build Shapes".
- **Test:**
  - Q4 "Are the 2 parts the same shape?" now uses any shape, so it varies.
  - Q6 is "Can you make the same shape in two ways?" (Yes).
  - Q7 is "You turn a shape. Is it a new shape?" (No).
  - Q8 is "Which solid is on top?".
  - Q10 is now typed: "How many outside sides does this shape have?" (4 or 5). It replaces the
    "Composing" vocabulary pick.

### Unit 1, What Makes a Shape (`units/DefiningAttributes.tsx`)
- **Left (StillTrianglePlayer):**
  1. "A triangle. Count the sides."
  2. "1." "2." "3." Each side lights orange and is numbered.
  3. "3 straight sides."
  4. "Turn it." "Make it big." "Make it red." "Still a triangle."
- **Right (BentSidePlayer):** "Look at this shape." "One side bends." "This side is not
  straight." "Not a triangle." The straight side fades into a curve.
- **Tab "Not closed" (OpenCornerPlayer):** "One corner opens." "It is not closed." "Not a
  triangle."
- **Check for Understanding:**
  - **1 (typed):** "This rectangle is turned. How many straight sides does it have?" → **4**.
    - Follow-up pick: "It is turned. Is it still a rectangle?" → **Yes**.
    - Look here: still a triangle at "Turn it."
  - **2 (pick):** "Is this shape a triangle? Yes or no?" (a triangle with one curved side) →
    **No**.
    - Twin: a big, red, turned triangle → **Yes**, on the button tapped wrong.
    - Look here: a side bends.
  - **3 (typed):** "How many of these shapes are triangles?" (2 triangles, 1 open, 1 bent) → **2**.
    - Look here: the not-closed tab.
  - **4 (pick, 3 buttons):** "What makes a shape a triangle? 3 straight sides, it is red, or it
    is big?" → **3 straight sides**.
    - Look here: a side bends. It doesn't say "3 straight sides".
- **Practice:**
  - **Help:** a miss or Show me writes each shape's side count under it ("3 sides", orange).
  - **"Is that right?":** Sam is right 1 time in 3 (a bent triangle).
  - **"Sort":** 3 or 4 of 5 shapes are the target kind.
  - **Screen-reader labels:** they no longer name each shape's kind (that gave the answer).
  - Unit title: "What Makes a Shape".
- **Test:**
  - Grade-1 English.
  - Q3 is Yes 1 time in 3 (a square called "not a triangle").
  - Q5 and Q10 are Yes questions; they were "True or False" with the answer always False.
  - Q6 is 3 or 4.
  - Shape labels no longer name the kind.

## 4. Docs
- LAB_STATUS MG4 row: in review, CFU pointer Done, Explore animation Done, Side-by-side Done.
- Glossary levels, adding MG4 to:
  - Explore carousel;
  - Side-by-side examples;
  - Watch first;
  - Color-matched words;
  - Early-learner mode;
  - Try one like it.
- New vocabulary list: `_planning/Grade-1/ShapesAndFractionsIntroLab/vocabulary.md`.

## 5. Choices for Mr. Lee (not approved; all reversible)
1. **No mockup:** all the moving pictures, their steps and wording are the builder's.
2. **"part" everywhere, not "piece":** "quarter" is dropped; only "fourth" is used.
3. **Look here on counting questions:** Unit 3 Q1's "Look here" opens a square cut into 2
   equal parts. A halves example can't avoid the number 2.
   - Q3 (answer 4) points at the halves "lay one on the other" step instead of the fourths
     picture, so it doesn't show 4.
4. **Unit 2 Q1 asks about the house's outside sides (5).** It's a typed question that uses
   Explore's "count the outside sides".
5. **Unit 1 Q4's "Look here" goes to "a side bends", not to "3 straight sides".** The latter
   would show the answer text.
6. **Unit 1 CFU pictures are new outline drawings** (bent side, open corner), not the lab's
   colored ShapeTiles.
7. **"Make it red."** In the still-a-triangle picture the color change is to red. Color isn't a
   part, so the word is plain.
8. **Unit titles changed for students:** "What Makes a Shape", "Build Shapes", "Halves and
   Fourths". Ids are unchanged.
9. **Test Q10 in Unit 2 is now typed:** "How many outside sides?" It replaces "Composing" as a
   vocabulary word, which isn't on the grade-1 list.
10. **Practice step changes so no answer is always the same:**
    - "Take it apart" step 2;
    - "Stack solids" step 1;
    - the Yes-1-in-3 cases.

## 6. Not done
- **Review:** not reviewed (rounds 1–3 next).
- **Practice help in Unit 2:** pictures with numbered, thick-outlined pieces. There's no moving
  "take apart" picture.
- **Test text:** some answer labels still use `COMPOSITE_PIECES_LABEL` wording ("Two
  quarter-circles") in the Unit 2 Test (Q1, Q3, Q5).
- **Explore controls:** the old "Now you try" controls are kept (the sandbox drag-and-drop for
  Unit 2, the shape / size / turn / color for Unit 1, the cut switches for Unit 3), with shorter
  text.
