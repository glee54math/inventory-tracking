# MG4 Shapes and Fractions Intro — round 1 fixes (2026-12-02)

Fixer, following `anim-round-1-merged.md` (decisions made by Claude while Mr. Lee was away — **all pending his OK**), with details from `anim-round-1-curriculum.md` and `anim-round-1-english.md`.

## 1. Summary

- **Blockers (4):** all Fixed — C1-05 (shapes cut off), C1-06 (square "not a rectangle"), C1-26 (broken circle fourths), E1-01 (door question).
- **Majors (27):** Fixed, except C1-28's separate Practice step (folded into the compare kind; see table).
- **Minors / Polish:** Fixed, except C1-34 (Polish, rectangles cut into halves / fourths: Skipped, new picture work) and part of E1-23 (kept "is turned" / "is closed": describing words, as the report allows).
- **Needs decision:** none. The decisions below are Claude's while Mr. Lee was away:
  1. Builder's 10 choices: per the curriculum report §8.
  2. "quarter": taught once as a second name ("4 fourths make the whole square. We also say 4 quarters.").
  3. Only taught shapes in Unit 2: half-circles, quarter-circles and the door removed. **1.G.2 names half- and quarter-circles**, so a later round could teach them with a picture.
  4. 1.G.1 build: MK4's stick builder in Unit 1 Practice.
  5. "Same rectangle, 2 ways" Watch example.
  6. No "still a…" / NOT questions.

## 2. Item table

| ID | Status | What changed | Where |
|---|---|---|---|
| C1-05 | Fixed | New `TILE_EXTENT` + `fitSize()`: every Unit 1 tile is sized from its turned reach. Simulation: 0% clipped in every Practice kind and Test question (was up to 99%). | `diagrams/ShapeTile.tsx`; all Unit 1 callers |
| C1-06 | Fixed | A rectangle sort never has a square as the odd one. "Which one is a rectangle?" is asked as "Which one has 2 long sides and 2 short sides?". Test Q5/Q8/Q10 never mark a square "not a rectangle". | `DefiningAttributes.tsx` sort; `DefiningAttributesTest.tsx` |
| C1-26 | Fixed | Circle 4 unequal parts `[a, b, a, rest]`, a 0.10–0.18, b 0.30–0.40: every part ≥ 0.10 and adds to 1. | `PartitioningShapes.tsx` `fourUnequal`; Test `fourUnequal` (Q6, Q10) |
| E1-01 | Fixed | The door question is gone. Check 2 is now the tall house: "Which two shapes make this tall house? A rectangle and a triangle? 2 rectangles? Or 2 triangles?" | `ComposingShapes.tsx` CFU Q2 |
| C1-01 / E1-04 / E1-13 / E1-29 | Fixed | Every Test question has a picture. U1 Q10: two shapes in two colors, "Are they the same shape?" (Yes or No). U2 Q6: two rectangles, the same or not. U2 Q7: a turned house, the same or not. U3 Q9: typed "How many fourths cover a half? / halves or fourths make the whole?". | Tests |
| C1-02 | Fixed | Counts are numbered only on "show" (CFU) or "Show me" (Practice). A miss thickens lines or rings without numbers. | U2 CFU Q3, U3 CFU Q1 and Q3, all Practice visuals |
| C1-03 | Fixed | Module Test: one typed question per unit (U1 sort count, U2 outside sides, U3 Q9). | `ModuleTest.tsx` |
| C1-04 | Fixed | Neutral screen-reader labels: "a shape", "a shape made of parts", "a tower of 2 solids", "a circle cut into parts". | OddShape, CompositeShape, SolidTower, ShapePartition, Unit 1 players |
| C1-07 | Fixed | "What makes it?" is typed "How many straight sides?", then a new shape, the same kind (Yes) or a near miss (No), 50/50. "Is that right?" crosses Sam's words with the truth (7 cases), then a typed side count. | `DefiningAttributes.tsx` |
| C1-08 | Fixed | "Build a shape" Practice: build a triangle, square or rectangle with sticks (MK4's `JoinBuilder`), then "How many sticks did you use?". Imported from MK4's folder, **not moved**, because MK4 has uncommitted review work. | `DefiningAttributes.tsx` `buildProblem` |
| C1-09 | Fixed | Triangle sorts include an open or bent triangle (Practice, Test Q6/Q7). The Test sort has "not closed". | sort + Test |
| C1-10 / E1-08 | Fixed | CFU Q1: "This shape is turned. How many straight sides…", then "What shape is it: a rectangle, a square, or a triangle?". Test Q5: "The small shape got bigger and turned. What shape is it now?" (answer varies). | CFU, Test |
| C1-11 | Fixed | Help labels "4 same sides" / "2 long, 2 short" / "3 sides". Show me names the difference. | `DefiningAttributes.tsx` |
| C1-12 | Fixed | Test Q4 rewritten positive: "This square can change one thing. It stays a square. Which one?". The answer varies: color, size or turn. | Test Q4 |
| C1-13 | Fixed | StillTrianglePlayer viewBox 200×210. | `MovingPictures.tsx` |
| C1-14 / E1-32 / choice 7 | Fixed | A real red (`RED`, #d64545) everywhere the lab says red. Parts captions say "Put one part on the other part." | CFU, Watch |
| C1-15 | Fixed | CFU Q3 lights on "show" only. Q1 keeps one color. | CFU |
| C1-16 / C1-17 | Fixed | "Same pieces": a pick (squares, triangles or rectangles), then typed "How many … make it?" (2/3/4). "Mixed pieces": a pick, then typed outside sides (4/5). "Can they make it?": Yes/No 50/50 over the outline and 2 loose shapes, then typed outside sides. | `ComposingShapes.tsx` |
| C1-18 / decision 5 | Fixed | Right Watch example `TwoWaysPlayer`: 2 squares make a rectangle (outside sides counted), then 2 triangles make the same rectangle. CFU Q3's Look here starts the second half. New opt-in `ComposePlayer` props `plain`, `outsideCount`, `lastSay`, and recipe `trianglesToRectangleWide` in a separate `EXTRA_RECIPES` (MK4's pools unchanged). | `MovingPictures.tsx`, `shared/anim/ShapePlayers.tsx`, `shared/anim/ComposeShapes.tsx` |
| C1-19 | Fixed | House body is a real square (and in the CFU). | `CompositeShape.tsx` |
| C1-20 | Fixed | Test: Q1 = 2 same pieces, Q2 = 3–4 same pieces (typed), Q3 = mixed, Q5 = a different question (can these make it?). No repeated picture-and-answer. | Test |
| C1-21 / C1-22 / C1-23 | Fixed | Tower: ring the top on a miss, "top"/"bottom" on Show me. The bottom is a cube or cylinder. CFU Q4 = cube + cone (twin cylinder + sphere). | `SolidIcon.tsx`, Practice, Test, CFU |
| C1-24 / E1-03 | Fixed | One label style ("2 squares", "A square and a triangle") in Practice and Test. No half / quarter circles. | `CompositeShape.tsx` |
| C1-25 | Fixed | Sandbox: tap a shape, then tap a box (drag kept). Any valid pair counts (2 squares OR 2 triangles make a rectangle). | `ComposingShapes.tsx` |
| C1-27 | Fixed | "Equal parts" and "Same size?" each make halves or fourths (buckets follow the picture; `make(bucket)` honored for Try one like it). "Same size?" starts with a typed count. Compare asks bigger or smaller, then typed "fourths cover a half" or "halves/fourths make the whole" (2 or 4). | `PartitioningShapes.tsx` |
| C1-28 / E1-31 / decision 2 | Fixed (Practice step folded into compare) | Watch: "Each part is half of the square.", "2 halves make the whole square.", "4 fourths make the whole square. We also say 4 quarters.". Key Idea + Test Q9. A separate "how many halves make the whole?" step in the equal kind would repeat its own count, so it lives in the compare kind instead. | `MovingPictures.tsx`, Unit 3 |
| C1-29 / E1-29 | Fixed | Test Q7 "Each one has 4 parts. Are both cut into fourths?": one is off-center 1 time in 2. | Test |
| C1-30 | Fixed | Squares are whole until the cut line draws; parts appear after. | `CutMatchPlayer`, `SmallerPlayer` |
| C1-31 / C1-32 / E1-27 | Fixed | Now you try starts on "4 parts, Not the same". "Move the cut". | Unit 3 Explore |
| C1-33 | Fixed | A same-size "Are they halves?" problem counts for the equal bucket. A "Sam is right" problem counts for "defining". | Units 1 and 3 |
| C1-34 | Skipped | Rectangles cut into halves / fourths: Polish, a new picture. Noted for a later round. | — |
| E1-02 | Fixed | "Ana made this one with 2 squares. Is it the same rectangle?" with both pictures. | CFU Q3 |
| E1-05 / E1-06 / E1-07 | Fixed | Titles "Same pieces" / "Mixed pieces" / "Can they make it?". No "splits". "2 squares make a rectangle." (no "big"). "Which solid is on top". LOOK lines rewritten. Sandbox one action per sentence. | Unit 2 |
| E1-09 | Fixed | No "square corners". Rectangle "4 straight sides. 2 long, 2 short." | Unit 1, Test |
| E1-10 | Fixed | "Look at the second shape. Is it a ___ too?" | Practice |
| E1-11 | Fixed | No NOT questions: "Which one is a ___?" / sides wording. Test Q4 and Q9 positive. | Unit 1 |
| E1-12 | Fixed | Test Q2 "Look at both shapes. Which ones are ___s?": Both / Only the small one / Only the big one (answer varies). | Test |
| E1-14 / E1-15 / E1-16 / E1-17 / E1-18 | Fixed | One idea for bent. The why for 3 doesn't give the count. Now-you-try one action per sentence; new goal line. No "turned circle". "It is red." / "It is this size." | Unit 1 |
| E1-19 / E1-26 | Fixed | "Is each part a half or a fourth?" (CFU, Practice, Test). No "a whole" distractor; *whole* is now taught. | Unit 3 |
| E1-20 / E1-21 / E1-22 / E1-24 / E1-25 / E1-28 / E1-30 / E1-33 / E1-36 | Fixed | "part" (no slice). "More parts make smaller parts." everywhere. *put* (no lay). No question-form retry reasons. "not all the same size". Caption and line fixes. "Are they fourths?". "It is still a triangle." / "They are not halves.". "Right!" after a No. | Unit 3, Unit 1 |
| E1-23 | Partly | "has" instead of "is cut into" everywhere. "is turned" / "is closed" kept (describing words). Composite explains say "2 squares make the rectangle." | all |
| E1-34 | Fixed | Vocabulary list rewritten in MK4's format. | `_planning/Grade-1/ShapesAndFractionsIntroLab/vocabulary.md` |
| E1-35 | Fixed | "Learn what makes a shape. …", "Tap again to clear all stars". | `MG4_ShapesAndFractionsIntroLab.tsx` |

## 3. Changed files

- **MG4:** shell; `units/DefiningAttributes.tsx`, `DefiningAttributesTest.tsx`, `ComposingShapes.tsx`, `ComposingShapesTest.tsx`, `PartitioningShapes.tsx`, `PartitioningShapesTest.tsx`, `ModuleTest.tsx`; `diagrams/ShapeTile.tsx`, `CompositeShape.tsx` (rewritten), `MovingPictures.tsx`, `ShapePartition.tsx` (label), `SolidIcon.tsx`.
- **Shared (opt-in only; MK4 unchanged):**
  - `shared/anim/ShapePlayers.tsx` (`ComposePlayer`: `plain`, `outsideCount`, `lastSay`, all default off).
  - `shared/anim/ComposeShapes.tsx` (`EXTRA_RECIPES` + `recipeById` searches both; `COMPOSE_RECIPES` unchanged, so MK4's random pools don't change).
- **Not moved:** MK4's `StickBuilder.tsx` is imported by MG4, unchanged.
- **Docs:** vocabulary (above), LAB_STATUS MG4 row, `GLOSSARY_UPDATED` 2026-12-02.

## 4. New or rewritten student text

Every line is in the item table and the vocabulary list. The main new lines:
- **Unit 1:**
  - "This shape is turned. How many straight sides does it have?"
  - "What shape is it: a rectangle, a square, or a triangle?"
  - "Look at the second shape. Is it a ___ too?"
  - Sam's 7 claims.
  - "Which one has 2 long sides and 2 short sides?"
  - "Build a ___. Close it all the way around."
  - "How many sticks did you use?"
- **Unit 2:**
  - "Which two shapes make this tall house? A rectangle and a triangle? 2 rectangles? Or 2 triangles?"
  - "Ana made this one with 2 squares. Is it the same rectangle?"
  - "Which shape makes this ___?"
  - "How many ___ make it?"
  - "Can these 2 shapes make the ___?"
  - "How many outside sides does the ___ have?"
  - "2 triangles make the same rectangle. 2 ways."
  - "Tap a shape. Then tap a box."
- **Unit 3:**
  - "This circle has equal parts. How many parts?"
  - "Is each part a half or a fourth?"
  - "Each part is half of the square."
  - "2 halves make the whole square."
  - "4 fourths make the whole square. We also say 4 quarters."
  - "How many fourths cover a half?"
  - "Two squares. Each one has 4 parts. Are both cut into fourths?"

## 5. Verification

- `npx tsc --noEmit -p tsconfig.app.json`: pass.
- `npx eslint` on MG4 + the two shared files: 0 errors (warnings only, all pre-existing kinds).
- `npx vite build`: pass.
- Test/unit import check: Tests import no unit file and no `colorWords`. Pass.
- Generator simulation, real generators bundled with esbuild and rendered to markup, 1,000 per kind (scratchpad `mg4sim2.tsx`):
  - **Clipping:** 0% clipped in every Practice kind and Test question.
  - **Answers vary in every step except:**
    - Unit 1 "Build a shape" step 1 (a build, no single answer).
    - Unit 3 Test Q4 and Q5 (fourths count / name; Q1 and Q2 now vary between halves and fourths).
  - **Unit 1 Test Q3:** "No" was 85%. Two "Sam is right" cases were added (now 2 of 8).
- `english-check --grade 1`: no new length flags. Kept on purpose:
  - "whole" homophone flags: *whole* is now taught.
  - "1 points" plural flags: false alarms, the count is never 1.
  - "is turned" passive flags.
- Browser and iPad checks: **not done** (no harness run). Nothing seen on screen or heard.

## 6. Noticed, not fixed

- **1.G.2 coverage:** half-circles and quarter-circles are no longer in the lab (decision 3). A later round could teach them with a picture.
- **Unit 3 Test Q4 / Q5:** always fourths. Q1 and Q2 vary, so the Test as a whole has no fixed pattern.
- **Unit 2 Test Q7:** the house vs tall house difference is subtle when turned. Watch on a screen.
- **C1-34:** rectangles cut into halves / fourths (Polish).
- **Unit 1 Explore "Turn" stepper:** still shows degrees (0–345).
