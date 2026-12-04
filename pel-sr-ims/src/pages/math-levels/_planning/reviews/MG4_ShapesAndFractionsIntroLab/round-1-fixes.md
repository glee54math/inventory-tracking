# MG4 Shapes and Fractions Intro: full-lab review, round 1 fixes (2026-12-03)

Fixer: math-lab-fixer, working from `round-1-merged.md` (Mr. Lee's decisions at its top), `round-1-curriculum.md`, and `round-1-english.md`.
Grade 1 (K/1st first-timers + 2nd graders who are behind; iPad; audio-first). Nothing committed.

## Summary

42 items (C1-01..C1-18, E1-01..E1-24; C2-40 skipped per Mr. Lee).
- **Fixed: 41**
- **Partly fixed: 1** (C1-06: the "Same parts" build covers only the shapes made of 2 parts)
- **Not fixed: 0**
- **Needs decision: 0** (E1-09's iPad listening check stays open; see below)

The four scripted targets all reach 0: C1-01 (Test Q7 names a kind that isn't drawn), C1-02 (side count leaks in "Is that right?"), C1-08 (wrong choices that are true when a square counts as a rectangle) and C1-11 (Test Q3 and Practice always include a false "2 different shapes" distractor).

## Items

| ID | Sev | Status | What changed (file) |
|---|---|---|---|
| C1-01 + E1-01 | Blocker | Fixed | `sortPieces(targetKind, otherAlwaysDrawn)`. Q7 passes `true`, so the named kind is always drawn exactly once. Q6 keeps the near-miss case (DefiningAttributesTest.tsx). ModuleTest reuses the Unit 1 Test makers, so it is covered too. |
| C1-02 | Major | Fixed | "Is that right?" claims and step 1 explains say no side count. Open: "This is a triangle. Its sides are straight." Square: "This is a square. All its sides are the same." The count moved to the wrap-up (DefiningAttributes.tsx; Test Q3 mirrors this). |
| C1-03 | Major | Fixed | New `countSides` mode on ShapeTile and OddShape. Sides light orange one per second (useCountAlong) with upright numbers. A bent side shows as a dashed violet mark. A gap gets a ring. A circle gets a dashed trace plus a big "0" (`zeroMark`). Used in the CFU Q1 show, Practice "What makes it?" Show me (+`showMeHoldMs`), and "Is that right?" step 1 on a first wrong tap. |
| C1-04 | Minor | Fixed | Build step 2 is now a name pick, "What shape did you build?". The 3 names are shuffled (DefiningAttributes.tsx). |
| C1-05 | Minor | Fixed | Shell path line now reads: "Solve each kind of problem 2 times by yourself to fill in your stars. Only Mixed problems count." |
| C1-06 | Major | **Partly** | Practice build steps, using a new `PieceBuilder` customStep that shares the `TrayAndBoxes` widget with ComposeSandbox. Wrong tries go through `onWrong`; there is a hint and a Show me with numbered count-along. Details below. |
| C1-07 | Major | Fixed | New required kind **"2 ways"**, bucket `two-ways`, title "Is it the same?", added to `requiredBuckets`. Step 1: "Is the second one the same (shape)?" (Yes 2/3 of the time); a miss draws the first shape's outline as a dashed ghost. Step 2 (typed): "How many parts make the second one?" |
| C1-08 | Major | Fixed | `trueUnderSquareRule` filter on choice lists (Test Q1/Q3 and Practice "Same parts" old flow). `rect-from-square-rectangle` was dropped from Test Q4's pool. |
| C1-09 | Minor | Fixed | HalfCirclesPlayer step 11: "2 of these parts make a half circle." with the top half ringed. In Practice, a miss rings the top half; Show me numbers only its 2 parts (`numberOnly` + count-along). |
| C1-10 | Minor | Fixed | CFU Q1 Look here now points to the "2 ways" example's outside count (`moreSpots`, lookFrom 3), not the house. |
| C1-11 | Minor | Fixed | `distinctLabels` puts a false "2 different shapes" label first for different-combo kinds. |
| C1-12 | Minor | Fixed | `lastTower`/`towerKey`: Test Q9 re-picks to avoid Q8's tower. |
| C1-13 | Polish→Fix | Fixed | New solid "rectangular prism" (a long low box) in Practice/Test tower solids and the Explore sandbox tray. The Explore TowerPlayer animation was not changed. |
| C1-14 | Minor | Fixed | New `LOOK.four` spot ("Look here. Count the parts.") on "More parts" (moreSpots, lookFrom 3), used by CFU Q3. |
| C1-15 | Minor | Fixed (worded differently) | "Equal parts" step 1 is now "Which one has equal parts? A or B?", with positions random; a miss rings the big part of the unequal shape. I did not use "Tap the one with halves", because it would give away the half/fourth step that follows. Then: typed count, then half or fourth. |
| C1-16 + E1-15 | Minor | Fixed | In Practice "Same size?" fourths, about 1/3 of problems are the two-squares variant: "How many parts does each square have?" (4), then "Do both have fourths?". Test Q7 prompt: "Two squares. Each one has 4 parts. Do both have fourths?" |
| C1-17 | Minor | Fixed | `countAlong` on CompositeShape and ShapePartition (one number per second) + `showMeHoldMs`. "Make the whole" Show me numbers the 2 halves or 4 fourths. |
| C1-18 | Minor | Fixed | First wrong tap changes the picture. "Can they make it?" shows dashed inside lines with light numbers. "Equal parts" step 3 rings one part with "1 of 2"/"1 of 4". The build step shows dashed insides. |
| E1-02 | Major | Fixed | "Color and size do not matter. 3 straight sides, closed. That makes a triangle." / "Yes! 3 straight sides, closed. It is a triangle." / Test "3 straight sides. It is closed." |
| E1-03 | Major | Fixed | Sort Show me: "(rule) Count the squares: A, C, D. 3 squares." New `SortPics` rings each target one per second as it is said. |
| E1-04 | Minor | Fixed | Test Q4: "What can change? It is still a (shape)." Choices "The color" / "The size" / "How it is turned" against "The sides" / "The corners". |
| E1-05 | Minor | Fixed | "Look at both shapes. Find the triangles." / "Both are triangles". |
| E1-06 | Minor | Fixed | "It is turned. It is still a triangle." (no count in step 1; the Test why keeps the full form). |
| E1-07 | Minor | Fixed | Circle hint: "Go all the way around. Is any part straight?" |
| E1-08 | Minor | Fixed | Unit 1 "Turn it" button (+30°), no number shown or spoken. Unit 3 "Move the cut" ◀ ▶ buttons, no number. |
| E1-09 | Minor | Fixed (iPad check open) | Shared `mathSpeech.ts` rule: a lone capital "A" label is spoken "ay" (see Shared changes). Listening on an iPad is still to be done. |
| E1-10 | Minor | Fixed | "Same parts" / "Different parts". |
| E1-11 | Minor | Fixed | "No. These 2 do not fit. 2 squares make the rectangle." (pattern). Test Q5 hint: "Put them on the shape. Look for gaps." |
| E1-12 | Minor | Fixed | Test Q7: "Look at both. One is turned. Are they the same shape?" |
| E1-13 | Minor | Fixed | 2 parts: "One part is bigger. They are not the same size." (Explore caption + Practice `notSameLine(n)`). |
| E1-14 | Minor | Fixed | "Look at the shape with halves/fourths. Count its parts." The Test Q9 hints match Practice. |
| E1-16 | Polish | Fixed | "Mia wants a shape with 2 long sides and 2 short sides. She draws this. What is wrong?" (and the "4 sides, all the same" form). |
| E1-17 | Polish | Fixed | Numerals everywhere: "Which 2 shapes make this …?" (CFU Q2, Practice, Test Q1/Q3); Look here "2 shapes join to make a new shape." |
| E1-18 | Polish | Fixed | CFU Q3 retry reason: "Count again. There are more than 2." |
| E1-19 | Polish | Fixed | "Put one more fourth on the half. 2 fourths cover the half." (Explore); the Practice cover hint matches. |
| E1-20 | Polish | Fixed | "No. These parts are not the same size." |
| E1-21 | Polish | Fixed | "Look here. Put one part on the other. See if they match." |
| E1-22 | Polish | Fixed | CFU Q4: "Two circles, the same size." (no *pizza*). |
| E1-23 | Polish | Fixed | "Pull the 2 parts apart." in plain ink. |
| E1-24 | Polish | Fixed | `_planning/Grade-1/ShapesAndFractionsIntroLab/vocabulary.md` updated (new words, renamed kinds, avoided *edge*/*pizza*/*Its turn*/*box* for a solid). |

### C1-06: why it is only partly fixed
- **"Same parts":** shapes made of 2 parts (about half of these problems) are now build, then typed "How many parts make it?". Shapes with 3–4 parts or curved parts keep the old choice-and-count flow. The builder has only 2 boxes, and other correct ways to tile those shapes would be marked wrong. The typed count in the build version is therefore always 2 (see Noticed).
- **"Different parts":** build, then typed outside sides.
- **Matching is lenient where another answer is also right.** The 2:1 rectangle accepts 2 squares or 2 triangles. The square accepts 2 triangles or 2 rectangles. The house and tall house accept either body. `BUILD_FITS` / `buildMatch` in ComposingShapes.tsx.
- **Towers:** steps are the count, then "on top", then "Build this tower. Tap the bottom solid first." Each tap is checked ("Not yet. Look at the bottom one." / "…the next one up."). The build is last, so it doesn't give away the earlier answers.

## Changed files
Paths are under `src/pages/math-levels/`.
- `MG4/MG4_ShapesAndFractionsIntroLab.tsx`: the path line.
- `MG4/ShapesAndFractionsIntroLab/diagrams/ShapeTile.tsx`: `countSides`, `zeroMark`; small shapes put their numbers just outside the side.
- `MG4/ShapesAndFractionsIntroLab/diagrams/CompositeShape.tsx`: `countAlong`, `dashInside`, `ringPieces` (+`hull()`), `numberOnly`, `ghost`. The SVG got a 14px margin so outside-side numbers aren't cut off. This was an old bug: the house's bottom "4" was clipped in the CFU Q1 show and in Practice.
- `MG4/ShapesAndFractionsIntroLab/diagrams/ShapePartition.tsx`: `countAlong`.
- `MG4/ShapesAndFractionsIntroLab/diagrams/SolidIcon.tsx`: `prism` solid.
- `MG4/ShapesAndFractionsIntroLab/diagrams/MovingPictures.tsx`: Half circles step 11; E1-19 and E1-23 lines.
- `MG4/ShapesAndFractionsIntroLab/units/DefiningAttributes.tsx`, `DefiningAttributesTest.tsx`
- `MG4/ShapesAndFractionsIntroLab/units/ComposingShapes.tsx`, `ComposingShapesTest.tsx`
- `MG4/ShapesAndFractionsIntroLab/units/PartitioningShapes.tsx`, `PartitioningShapesTest.tsx`
- `_planning/Grade-1/ShapesAndFractionsIntroLab/vocabulary.md`
- **SHARED: `shared/tts/mathSpeech.ts`** (affects ALL labs). Additive: `AFTER_LETTER` + `isLetterA()`. In the word branch, a lone capital "A" is spoken "ay" when the next thing is punctuation, the end of the text, or one of *to/is/and/or/has*. "Shape A is a circle." → "Shape ay is…"; "A or B?" → "ay or B"; "A square." is unchanged. I re-read the file just before editing; the other session's "5s" decades additions were kept.

Not changed: ModuleTest.tsx, KCheck, the engine, StepProblem, and MK4's StickBuilder/ShapesLab (MK4 behavior unchanged). Nothing under MG5/.

## New or rewritten student text (main lines)
- Unit 1: "Turn it"; "Go all the way around. Is any part straight?"; "This is a triangle. Its sides are straight."; "This is a square. All its sides are the same."; "Turning does not change it. It is still a triangle."; "It is round. It is a circle."; "What shape did you build?"; "(rule) Count the squares: A, C, D. 3 squares."; Test "What can change? It is still a square." / "How it is turned"; "Look at both shapes. Find the triangles."; "Mia wants a shape with …".
- Unit 2: "Make this rectangle. Tap a shape, then a box." / "Look at the shape. Which 2 shapes fill it?" / "Not yet. These 2 do not fit." / "You made it!"; "Look at this rectangle. Its parts are the same shape."; "Look at this house. 2 different shapes make it."; "Look at Ana's shapes. The first one is a square." / "Is the second one the same square?" / "How many parts make the second one?"; "Build this tower. Tap the bottom solid first." / "Not yet. Look at the bottom one." / "Not yet. Look at the next one up."; "2 of these parts make a half circle."; "Put them on the shape. Look for gaps."; "No. These 2 do not fit. 2 squares make the rectangle."; "Look at both. One is turned. Are they the same shape?"; "Count again. There are more than 2."
- Unit 3: "Look here. Put one part on the other. See if they match."; "Look here. Count the parts."; "Look at shapes A and B." / "Which one has equal parts? A or B?" / "Look at shape A. How many equal parts?"; "One part is bigger. They are not the same size."; "No. These parts are not the same size."; "How many parts does each square have?" / "Do both have fourths?"; "Look at the shape with halves. Count its parts."; "Put a fourth on the half. Put one more fourth on the half."; "Two circles, the same size."
- Shell: "Solve each kind of problem 2 times by yourself to fill in your stars. Only Mixed problems count."

## Verification
- **The curriculum checker's sim** (`scratchpad/mg4r1/sim.tsx`), 20,000 runs: C1-01 named kind missing 0.0%; C1-02 leak 0.0%; Module repeats 0; answer splits fine.
- **Fix sim** (`scratchpad/mg4fix/fix.tsx`):

  | Check | Result |
  |---|---|
  | C1-08 true-but-wrong labels (Test Q1, Test Q3, Practice Same old flow) | 0 / 0 / 0 |
  | C1-11 missing false "2 different shapes" label | 0 |
  | Test Q4 square+rectangle | 0 |
  | Build table accepts every kind's own pair | yes |
  | C1-12 same tower in Q8 and Q9 | 0 |
  | Repeats per sitting (U1, U2, U3, Module) | 0 each |
  | Bad choice lists | 0 |
  | Practice typed-answer leaks in story or prompt | 0 (after fixing 3 the sim found) |
  | Speech rule outputs | as intended |

- **Pictures:** I rendered them headless in Edge (static harness, `scratchpad/mg4fix/page.tsx`) and looked at them all: countSides (rectangle, triangle, circle "0", open-corner ring, bent side dashed), the sort ring, same-build dashed insides, the outside count (house now shows 1–5), the 2-ways ghost (Yes and No), the quarter-circle top-half ring and Show me 1–2, "Can they make it?" dashed insides, the tower with prism + the build widget, the solids, Unit 3 equal-parts rings and "1 of 4", the two squares, and compare "make the whole" numbering. I read the Half circles step 11 ring in code; the static harness can't jump to step 11.
- **Not done:** a live click-through of the help ladder in the running app (no Playwright here). The help-ladder states were rendered as static props instead.
- `npx tsc --noEmit -p tsconfig.app.json`: clean (no errors outside MG5/).
- `npx vite build`: builds. Only the old chunk-size and dynamic-import warnings.
- `node scripts/english-check.cjs --grade 1 src/pages/math-levels/MG4`: 42 soft flags.
  - 1 over-long line in tasks and 1 in screens:
    - the C1-05 path line (wording given in the fix list);
    - the Mia prompt (the reviewer's E1-16 rewrite; first sentence 11 words).
  - The rest are passive "is turned/closed", "whole" homophone and plural flags on `N` placeholders. All existed before or are wording that was asked for.
- The Test/unit import rule holds: Test files do not import their Practice units.

## Noticed, not fixed
- **Same-build count is always 2.** Practice "Same parts" build version: the typed "How many parts make it?" is always 2 (only 2-part kinds can be built in 2 boxes). The Test asks the 3- and 4-part counts. Practice still asks those through the old flow for the other kinds, so the bucket mixes 2/3/4 overall.
- **Tour says the house count.** The Explore house tab still counts "5 outside sides" aloud. CFU Q1 asks the house's outside sides, but Look here now points to the "2 ways" count (4), so the tab works as teaching, not as a giveaway. Leave it unless the next checker disagrees.
- **Crowded triangle numbers.** In "What makes it?" Show me, the triangle's three side numbers sit close together inside a mid-size triangle. They are legible, but a bigger tile would help.
- **Another session's KCheck.tsx errors.** An earlier tsc run showed errors in `KCheck.tsx` from the other session's in-progress edit. They are gone in the final run.
- **LAB_STATUS not updated.** `_planning/reviews/LAB_STATUS.md` was not touched; the caller can update it at Stage 6.
