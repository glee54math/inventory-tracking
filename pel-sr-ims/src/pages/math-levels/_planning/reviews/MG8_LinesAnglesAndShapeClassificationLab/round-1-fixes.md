# MG8 Lines, Angles & Shape Classification: round 1 fixes (2026-12-17)

Fixer pass on `round-1-merged.md` (sources `round-1-curriculum.md` C1-xx, `round-1-english.md` E1-xx).
Paths are relative to `src/pages/math-levels/MG8/LinesAnglesAndShapeClassificationLab/` unless they start with `MG8/` or `_planning/`.

## Summary

- **Fixed:** 47 items (all 11 curriculum Major, all 7 English Major except the E1-01 rule itself, every Minor and Polish item that asked for a change, the 2 builder notes and the 2 E1 notes).
- **Partly (as the merged list said):** E1-01. Questions are reworded so "right" never means two things in one line. The "Right!" rule stays until Mr. Lee decides (question below).
- **Skipped (as the merged list said):** C1-21. It is now noted in plan.md. C1-25 asked for no change.
- **Shared code edited:** none. E1-02 was done in the lab, so `shared/tts/mathSpeech.ts` is unchanged. `lab-base.css` and `shared/**` are unchanged. The glossary changes are entries for this lab only.
- **Needs Mr. Lee:** E1-01, the "Right!" praise in a right-angle lab (below).

### Question for Mr. Lee (E1-01)

In this lab "right" means both "correct" and "90°". His rule says a right "No" gets "Right!". I kept the rule and reworded the questions instead:
- "Is she right?" became "Do you agree with Mia?"
- No line says "Right! She is not right."

Lines like "Right! It is not a right angle." (Unit 1 Check Q2, Practice "Right angle?") still pair "Right!" with "right angle". The English report proposes "Correct!" for a right No, in angle labs only, from grade 4 up. **Keep "Right!" or switch to "Correct!" in angle labs?** The Angles & Protractor review raised the same question.

## Items

| ID | Status | Change | Where |
|---|---|---|---|
| C1-01 | Fixed [lead call] | The corner checker is a **tool** on every Practice ask picture and Test picture that asks about corners: Unit 1 right angle / angles in a shape / near-right, Unit 2 crossings / perpendicular sides, Unit 3 by angles / right triangle / both names, Unit 4 rights / names / is it a trapezoid. Tapping a corner lays the card in it, and tapping again lifts it. No ✓ / ✗, no answer. Near-right angles are only asked where the tool is on the picture | `diagrams/tool.tsx` (new: `ToolPic` :96, `cornerSpots` :40, `picSteps` :109); used in all unit and Test files |
| C1-02 | Fixed | Follow-ups ask something new. U1: the kind of *another* angle. U2: three lines (green? → which line → 0 / 4 / 8). U2 Draw it: the gap or the crossing dot. U3: which vertex. U3 Looks equilateral after Yes: "How long is each side?". U4 Test: rights or the name. U5: counts over mixed groups | `units/*.tsx`, `units/*Test.tsx` |
| C1-03 | Fixed | Test slots now vary across sittings. U4 Q8 draws all six names (`nameAnyQ`). U5 count and fold slots draw their group once per sitting. Module Q21 and Q25 vary too (Q21 follow-up: 1 = 38%, 0 = 25%, 2 = 21%, 4 = 17%; Q25: 1 = 34%, 0 = 34%, 2 = 19%, 4 = 13%) | `units/ClassifyingQuadrilateralsTest.tsx`, `units/LinesOfSymmetryTest.tsx`, `units/ModuleTest.tsx` |
| C1-04 | Fixed | Typed answers spread. U4 adds right trapezoids, right-angle kites and one-right shapes (`lib/unit4Gen.ts`). Special shapes are drawn evenly, and the pairs step (always 2) is gone. U1 / U2 counts spread. Typed share of Practice steps: U1 39–40% (a draw step counts as not typed), U2 47%, U3 27% (see Noticed), U4 47%, U5 50% | `lib/unit4Gen.ts`, `units/ClassifyingQuadrilaterals.tsx:372` |
| C1-05 | Fixed | Yes/No now 40–60% (brute force below). U4 asks "trapezoid?" or "parallelogram?" half and half. U3 "Is it isosceles?" is asked on Yes and No draws. U5 squares and the plus sign get near-miss lines | as above; `lib/unit5Gen.ts:72` `offCenterLines` |
| C1-06 | Fixed | Perpendicular sides: a Watch step lays the checker on the shape's corners, a new Practice kind "Perpendicular sides" (`perpSide`), and Check Q3 adds a perpendicular part plus a typed rights count | `diagrams/scenes2.tsx:339`, `units/ParallelPerpendicular.tsx:703` |
| C1-07 + E1-10 | Fixed | The Watch shows how to draw a perpendicular through P ("From P, go 1 right and 2 up"). Each miss gets its own message: parallel / not a right angle / not through P. A straight blue line gets "straight across / straight up and down" wording | `diagrams/scenes2.tsx:165`, `diagrams/linesDraw.tsx:39-70` |
| C1-08 + E1-19 | Fixed | Quadrilaterals sit on the square grid (one square past the shape). The side strip (as long as side AB) is the hint for "all 4 the same?". Tests write whole-number side lengths on when equal sides matter (`makeLabeled`) | `diagrams/scenes4.tsx:69-100`, `units/ClassifyingQuadrilateralsTest.tsx` |
| C1-09 | Fixed [lead call] | All 3 sides are labeled on a labeled triangle; right triangles use whole-number triples. A right isosceles triangle is only drawn unlabeled. The "long side is not labeled" prompt is gone | `lib/unit3Gen.ts:32`, `units/ClassifyingTrianglesTest.tsx` |
| C1-10 | Fixed | Asked for an angle class, the generator draws the side class first and evenly (By angles Test Q3: 34 / 34 / 32%; Two names Q6: no pair above 21%) | `lib/unit3Gen.ts` |
| C1-11 | Fixed | A wrong Yes/No tap in Practice plays that step's show-it (fold, checker, gap strip, side strip) and says why. Same question, answer again (`ynStep` + `playOnWrong`). U5 hint frame = `at.fold` | `units/testKit.ts` `ynStep`, `diagrams/tool.tsx:117`, `units/LinesOfSymmetry.tsx:343` |
| C1-12 | Fixed | Looks equilateral: Yes 42%. After Yes it asks the length (spread), after No the count (0 / 2) | `units/ClassifyingTriangles.tsx:476` |
| C1-13 | Fixed | Every?: the follow-up fact is about either shape (Test Q3 / Q7: 2 = 42%, 4 = 42%, 1 = 17%) | `units/ClassifyingQuadrilateralsTest.tsx` `EVERY_PAIRS`, `FACTS` |
| C1-14 | Fixed | The "Count parallel pairs" Watch adds a right trapezoid with a "rights" step (checker in each corner). The Check rights steps point there | `diagrams/scenes4.tsx:161`, `units/ClassifyingQuadrilaterals.tsx:26` |
| C1-15 | Fixed | Corner letters moved further out (`gap: 36`), clear of the card | `diagrams/kit.tsx` `Pts` |
| C1-16 | Fixed | U1 Check Q2 is a new angle (104°, turned 15°), not the Watch's last picture, and it has the tool | `units/PointsLinesRaysAngles.tsx:175` |
| C1-17 / builder note | Fixed | An empty picture box takes no room; on two columns it keeps its column. Drawing kinds go full width, and dot taps are 48–59 px (measured) | `MG8/MG8_LinesAnglesAndShapeClassificationLab_styles.css` (end of file) |
| C1-18 | Fixed | Count first, decide last: U2 Parallel? (gaps → "So are the lines parallel?"), U4 Name the shape (pairs → trapezoid / parallelogram?), U3 By sides (count → isosceles?) | unit files |
| C1-19 | Fixed | Slip messages for: U4 rights ("Some corners are slanted…"), U5 counts (4 for a rectangle: "The corner-to-corner folds do not match."), U2 adjacent side ("…meets AB at B"), U1 shape corners. The U2 crossing hint no longer gives the 4 | unit files |
| C1-20 | Fixed | U5 Check Q4 draws on an isosceles triangle (1 line). U2 Q4 asks the crossing dot, with its own picture | `units/LinesOfSymmetry.tsx:87`, `units/ParallelPerpendicular.tsx` Check |
| C1-21 | Skip [lead call] | Noted in plan.md: Angles & Protractor's Draw an Angle unit practices drawing angles | `_planning/Grade-4/LinesAnglesAndShapeClassificationLab/plan.md` |
| C1-22 | Fixed | Every? has 14 Yes / 15 No pairs. U5 squares, the tilted square and the plus get near-miss folds half a square off the middle | `units/ClassifyingQuadrilateralsTest.tsx`, `lib/unit5Gen.ts:72-104` |
| C1-23 | Fixed | Parallel sides in a shape: gap strips from each end on the square grid | `diagrams/scenes2.tsx:339` |
| C1-24 + E1-06 | Fixed | Draw it: "Tap X and Y. Then add any arrows it needs." | `diagrams/figDraw.ts` |
| C1-25 | No change | Asked for none | — |
| C1-26 | Fixed | Three-angle rays are 62 px (were 46). The picture scales to its box | `diagrams/scenes1.tsx` `threeAnglesFrames` |
| E1-01 | Partly | Questions reworded ("Do you agree with Mia?"). Rule question above | `units/ClassifyingTriangles.tsx:212` |
| E1-02 | Fixed (lab-local) | Side names are spoken letter by letter (`Seg` → `data-tts-say="A B"`). Engine buttons carry spaced text ("A B") with a `Seg` display. Engine `why` strings name corners instead | `diagrams/kit.tsx:52`, `units/testKit.ts` `namedChoice` |
| E1-03 | Fixed | Home: "Name lines, rays and angles." | `MG8/MG8_LinesAnglesAndShapeClassificationLab.tsx:99` |
| E1-04 | Fixed | "Close" → "almost square" / "a little smaller" | `diagrams/scenes1.tsx`, Unit 1 |
| E1-05 | Fixed | "Lay the corner checker in it. It is a card with a square corner." | `diagrams/scenes1.tsx` |
| E1-07 | Fixed | The Now you try tallies speak ("Acute: done") | Units 1, 2 |
| E1-08 | Fixed | "A dot with a ring is an endpoint."; "The dots join."; "smaller / bigger than a right angle" | `diagrams/scenes1.tsx:138,146`, Unit 1 |
| E1-09 | Fixed | "neither" is taught in the Watch: "Not parallel and not perpendicular. We call that neither." | `diagrams/scenes2.tsx` |
| E1-11 | Fixed | "1 square apart" | `diagrams/scenes2.tsx` `sqApart` |
| E1-12 | Fixed | Neighbor sides: "BC meets AB at B." | Unit 2 |
| E1-13 | Fixed | "Count the gap at dot 1 and at dot 2." | `units/ParallelPerpendicular.tsx:48` |
| E1-14 | Fixed | a / an by the next word (`aAn`) | `units/testKit.ts` |
| E1-15 | Fixed | "What is the most right angles one triangle can have?" | Unit 3 Check Q2 |
| E1-16 | Fixed | Test: "Name this triangle by its angles and by its sides." | `units/ClassifyingTrianglesTest.tsx:123` |
| E1-17 | Fixed | Lengths always carry their unit ("8 cm, 9 cm and 8 cm") | Unit 3 |
| E1-18 | Fixed | "A trapezoid has at least ☐ pair of parallel sides. What number goes in the box?" | `units/ClassifyingQuadrilateralsTest.tsx` `FACTS` |
| E1-20 | Fixed | "What does every rectangle have?" | `factHint` |
| E1-21 | Fixed | Ring names as on the picture ("the Rhombuses ring"); "It is a X. A smaller ring fits it. Find the smallest ring." | `diagrams/scenes4.tsx` `RING_NAME`, `RingSort4` |
| E1-22 | Fixed | One phrase: "Think about folding on the line. Does each part land on a matching part?" (hints, Check reasons, Key Idea) | `units/LinesOfSymmetry.tsx` |
| E1-23 | Fixed | "1 up-and-down fold, 1 side-to-side fold and 2 corner-to-corner folds. 4 lines." | Unit 5 Check Q3 |
| E1-24 | Fixed | "Find both lines of symmetry." | Unit 5 Now you try |
| E1 note: plan Check Q4 | Fixed | plan.md now matches the code ("equilateral", 8 / 9 / 8 cm) | plan.md |
| E1 note: shell comment | Fixed | The code already does the current rule (only a right TAP replays; typed goes on, KCheck.tsx:1156). The comment is updated | `MG8/MG8_LinesAnglesAndShapeClassificationLab.tsx:311` |

## Changed files (no shared files)

- **New:** `diagrams/tool.tsx`
- **Lab code:** `diagrams/` kit.tsx, scenes1–5.tsx, linesDraw.tsx, figDraw.ts, drawSteps.tsx, draw.tsx · `lib/` unit2Gen.ts, unit3Gen.ts, unit4Gen.ts, unit5Gen.ts · `units/` all 5 units, their Tests, ModuleTest.tsx, testKit.ts
- **Shell and CSS:** `MG8/MG8_LinesAnglesAndShapeClassificationLab.tsx` (home text and comment), `MG8/MG8_LinesAnglesAndShapeClassificationLab_styles.css` (add-only rules)
- **Planning:** `_planning/Grade-4/LinesAnglesAndShapeClassificationLab/plan.md`, `vocabulary.md`
- **Glossary** (`src/pages/admin-glossary/glossaryData.ts`, this lab's entries only):
  - new entry "Corner checker tool (tap a corner)"
  - updated "Gap strip (parallel lines)", "Tap-2-dots drawing" and "Grown rings"

## New or rewritten student text (main lines)

- **Tool:** "Tap a corner to lay the corner checker in it."
- **Unit 1:**
  - "Lay the corner checker in it. It is a card with a square corner."
  - "Almost square is not a right angle. This one is a little smaller. It is acute."
  - "Is angle 2 a right angle?" → "What kind of angle is angle 3?"
  - "At which vertex is the obtuse angle?"
  - "Tap P and Q. Then add any arrows it needs."
  - "The dots join."
  - "A dot with a ring is an endpoint."
- **Unit 2, Watch and Check:**
  - "…Not parallel and not perpendicular. We call that neither."
  - "From P, go 1 right and 2 up."
  - "How many squares apart are they at dot 2?" → "So are the lines parallel?"
- **Unit 2, Practice:**
  - "Is the green line perpendicular to the blue line?" → "Which line is perpendicular to the blue line?" → "How many right angles are in the picture?"
  - "Which side is perpendicular to side AB?"
  - "Which dot is where your line crosses the blue line?"
- **Unit 2, drawing messages:**
  - "These lines would meet. The blue line goes …"
  - "Your line runs the same way as the blue line. They never cross. Perpendicular lines cross at a right angle."
  - "The blue line goes straight up and down. Your line goes straight across through P."
- **Unit 3:**
  - "At which vertex is the right angle?"
  - "What is the most right angles one triangle can have?"
  - "Mia says this triangle is equilateral. Do you agree with Mia?"
  - "Is it isosceles?"
  - "How long is each side? Type the number."
  - "Name this triangle by its angles and by its sides."
- **Unit 4:**
  - "So is it a trapezoid?" / "So is it a parallelogram?"
  - "Some corners are slanted. The checker does not fit there."
  - "Are all 4 sides the same length?" with "Look at the side strip. It is as long as side AB. Does it match every side?"
  - "True, but a smaller ring fits. Find the smallest ring."
  - "A trapezoid has at least ☐ pair of parallel sides. What number goes in the box?"
  - "What does every rectangle have?"
- **Unit 5:**
  - "Think about folding on the line. Does each part land on a matching part?"
  - "Watch the fold. A part sticks out."
  - "The corner-to-corner folds do not match."
  - "1 up-and-down fold, 1 side-to-side fold and 2 corner-to-corner folds. 4 lines."
  - "Find both lines of symmetry."
  - Check Q4: "How many lines of symmetry does this triangle have?"
- **Home:** "Name lines, rays and angles. …"

## Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass (0 errors) |
| eslint on the lab folder and shell | Pass: 0 errors, 66 warnings (all `react-refresh/only-export-components`, plus 1 old unused eslint-disable in the shell) |
| `node scripts/check-tab-stars.mjs` | Pass ("Every unit with kinds can show tab stars"; `perpSide` included) |
| `node scripts/english-check.cjs --grade 4` (all changed lab files) | Pass: 646 strings, 0 over 18 words. Removed the "in all" flags. 9 notes are left: "At which vertex…" ×6 (a question word, not a relative clause), "Some corners are slanted", 2 context notes |
| `npx vite build` | Pass |
| Brute force (3,000 problems per kind, 5,000 sittings per Test) | Pass: every Test has Yes 50%, the Module 44–56% per sitting, 0 repeats in any sitting, no Test slot with one answer every sitting except the drawing slots, no NaN answers, no duplicate choices, no `why` on a right answer. Practice Yes in Mixed: U1 49%, U2 50%, U3 51%, U4 50%, U5 41%. Typed shares above. Limits are listed under "Noticed" |
| Headless Edge (port 9364, own profile) at **1180×820 and 820×1180** | Pass after fixes. Practice: one problem per kind in every unit, with wrong answers then right; every feedback line was read. Checks: all 5 units walked with wrong then right answers, including both drawing Checks (miss, then the right line), every line read. Tests: U4 at 1180, U1 at 820, 10 questions each. Tool tap circles measured at 46–58 px, drawing dots 48–59 px. No console errors |
| Own-test checks | **Wrong-answer walk:** every wrong tap or typed miss had a specific line (logs above). **Look here:** it appears on the 2nd miss and points at the Watch step (U2 Q1 "Look here!" → the parallel step). **Layout jump:** none, because the empty box keeps its column on two columns. **Clipping:** found and fixed (three-angle picture scrolled sideways; labeled shapes cut the top letter; the tool layer was drawn at half size) |

Screenshots are in `screenshots/round-1-fixes/`:
- `L-*`: Practice walk, 1180×820
- `T1180-*`, `T820-*`: tool and drawing layout
- `C1180-*`: Check walk, including `C1180-u2-draw-miss.png`, `C1180-u2-draw-right.png`, `C1180-u5-draw-*.png`
- `X1180-u4-test-q1..10.png`, `X820-u1-test-q*.png`: Tests

Note: the `L-*` and early `T1180-*` shots were taken before the tool-layer, clipping and grid fixes. The later `T820-*`, `X*` and `C*` shots show the fixed state.

## Noticed, not fixed

- **Answers that follow from the earlier step** (brute-force flags, judged OK):
  - U3 By sides: after "No, not isosceles" the name is always scalene.
  - U3 By angles: after "Yes, a right triangle" the name is always "right triangle". The vertex step between them is new.
  - U4 "Name the shape" buckets: trapezoid → trapezoid, none → quadrilateral.
  - U5 "1 line" / "no lines" buckets: the count is the bucket.
  - All of these are chains where the student counts first and then decides; they spread in Mixed.
- **U3 typed share is 27% (needs a call: below the 40% target).** By angles has no typed step now (its old "how many right angles?" was always 1 or 0). The unit's typed steps are in By sides, Looks equilateral and Two names. Raising it would need a new typed step (for example "How many acute angles does it have?").
- **U5 letter slots:** Q4 / Q9 count 1 = 41–42%, and the Q8 follow-up 1 = 52%. The letter pool (T, H, E, U, F, I, L) is mostly 1-line letters. These were not in the fix list.
- **U2 Practice:**
  - In parallel draws the dot 2 gap always equals the dot 1 gap. That is the meaning of parallel.
  - "Perpendicular lines" bucket: "both lines" 70%. "Lines that cross" bucket: "neither line" 74% (the count spreads 0 / 4 / 8).
- **Tool circles on small shapes:** the circles overlap the outline on small or thin shapes (e.g. `X1180-u4-test-q2.png`). They still work, but are busy.
- **Not done here:** real iPad speech of `data-tts-say` side names and real finger taps. LAB_STATUS.md is left for the lead's Stage 6.
