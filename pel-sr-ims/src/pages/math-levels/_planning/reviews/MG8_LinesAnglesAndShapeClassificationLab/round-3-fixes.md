# MG8 Lines, Angles & Shape Classification: round 3 fixes (2026-12-17)

This is the fixer pass on `round-3-merged.md` (the final round). Its sources are `round-3-curriculum.md` (C3-xx) and `round-3-english.md` (E3-xx).
Paths are relative to `src/pages/math-levels/MG8/LinesAnglesAndShapeClassificationLab/` unless they start with `MG8/`, `shared/` or `_planning/`.

## Summary

- **Fixed:** every Fix row on the merged list: C3-01 (Major), E2-26 (Major, the one allowed shared change), C3-02 to C3-11, E3-39 to E3-43, and the 4 lab-local English polish items (E3-44 to E3-49 lab-local parts).
- **Skipped (as the list says):** "Show me says the answer 3 times" (shared engine). Logged below for SHARED_FIXES_LOG.
- **Found in the walk and fixed** (same rules, not on the list):
  - Unit 3 Check Q2: the 8-15-17 triangle stood on its short side, so it was thin and its A and B tap circles overlapped. It is now turned on its side (`fixedTri([8, 17, 15], 90)`); circles 75 px apart.
  - Unit 4 Test and Special shapes: the side-strip tap circle on a short side sat on top of the corner circles (the 44 px rule only measured corner circles). The spacing check now counts side circles too, and a corner circle shrinks to leave room for a side circle.
  - Unit 3 By angles row Show me said "2 triangles are acute." It now says "2 triangles are acute triangles." / "1 triangle is an acute triangle." (same rule as E3-39).
- **Shared code edited:** `shared/tts/mathSpeech.ts` only (`isLetterA`, E2-26). Affects every lab's voice, but only for a capital A followed by another single capital letter. See "E2-26 speech changes".
- **Needs Mr. Lee:** E1-01 ("Right!" for a right No in a right-angle lab), still open from round 1. Not touched.

## Items

| ID | Status | Change | Where |
|---|---|---|---|
| C3-01 | Fixed | Every Check part now has its own numbers or shape, and every Look here opens a method step, not a result step. **U1:** Q1 Look here = "the endpoints" step (main) and "the line" step (follow-up); Q2 follow-up = "turned in" (acute) step; Q3 shape is new (right angle at B only, obtuse D, acute A and C; answer 1, Watch had 2); Q4 Look here = "one ray" step, and the follow-up asks "Which point is the vertex?" (K / G / H), not the word. **U2:** Q1 gaps are 4 then 1 (Watch 3 / 3 and 5 / 2); Look here = "count the gap at both ends" step; Q2 follow-up = "lay the checker in every angle" step; Q3 letters start at B, so the answers (DA, AB) are not the sides the Watch names. **U3:** Q1 is 9-9-9 (Watch 6-6-6), Look here = isosceles method step; Q2 is a new 8-15-17 right triangle asking "At which vertex is the biggest angle?" (Look here = biggest-angle step), then "Is it a right triangle?", then the "most right angles" count. **U4:** Look heres open the rings steps and the "count the pairs" / "lay the checker" method steps, never the step that names that question's shape. **U5:** Q3 (a square) opens the parallelogram step. Script check: 0 matches (below). | `units/PointsLinesRaysAngles.tsx:52-64, 123, 287`; `units/ParallelPerpendicular.tsx:51, 106, 118`; `units/ClassifyingTriangles.tsx:31, 79-170`; `units/ClassifyingQuadrilaterals.tsx:34, 54`; `units/LinesOfSymmetry.tsx:45`; `diagrams/scenes1.tsx:484, 531`; `diagrams/scenes3.tsx:143, 232`; `diagrams/scenes4.tsx:204` |
| E2-26 | Fixed (shared, narrow) | `isLetterA`: a capital A followed by one capital letter and then the end, a space or punctuation is the letter ("eigh"). Plain answer buttons "A B" are now heard "eigh B". | `shared/tts/mathSpeech.ts:229-230` |
| C3-02 | Fixed | U1 Angles in a shape and U4 Special shapes / Name the shape: after a typed miss the hint picture is the plain picture with the tool (no ✓ / ✗ count). The marks are only in Show me. | `PointsLinesRaysAngles.tsx:650`; `ClassifyingQuadrilaterals.tsx:434, 491` |
| C3-03 | Fixed | By angles is now: "At which vertex is the biggest angle?" (one clear biggest angle, at least 8° more than the next; its Show me has no checker, so no ✓ appears) → "Name it by its angles." (acute / right / obtuse about a third each) → the row count. The right-triangle Yes / No left this kind, so no later step is settled by an earlier one. Check Q2 asks the vertex first, then "Is it a right triangle?". Test `rightQ` uses a triangle with one clear biggest angle. | `ClassifyingTriangles.tsx:599-675`; `lib/unit3Gen.ts:202` (`oneBiggest`); `diagrams/scenes3.tsx:143` (`bigFrames`); `ClassifyingTrianglesTest.tsx:68` |
| C3-04 (+C2-15, C3-12) | Fixed | Rhombus narrow angle 45°–80° (measured 53°–74°); no quadrilateral angle under 30°. `fitTaps` draws again until every tap circle is 44 px from every other (corner and side-strip circles); used on every U1, U2, U3 (single and row) and U4 picture with a tool. Row numbers go to the spot in their cell farthest from the circles (0 touching). | `lib/unit4Gen.ts:148`; `diagrams/tool.tsx:67-89, 100-120`; `diagrams/scenes4.tsx` (`quadTaps`); `diagrams/scenes3.tsx:256-260`; call sites in all unit files |
| C3-05 (+C2-06) | Fixed | U4 Test: no side lengths written on any picture. Every Test tool picture has both the corner checker and the side strip (tip: "Tap a corner for the corner checker. Tap a side for the side strip."), so all six names can be choices. | `ClassifyingQuadrilateralsTest.tsx:16, 37, 60, 188`; `diagrams/tool.tsx:170` |
| C3-06 | Fixed [lead call] | U1 What is it? angle draws end with a typed letter: "Which point is the vertex? Type its letter." Upper or lower case counts; blank → "Type a letter first." (not a miss); a letter on the figure → "M is a point on one ray. The vertex is where the 2 rays meet."; any other letter → "Type a letter you see on the figure." The vertex letter varies (A 10%, the rest 7–8%). U1 typed share 39.7% → **41.7%**. | `diagrams/letterStep.tsx` (new); `PointsLinesRaysAngles.tsx:473-484`; `MG8/MG8_LinesAnglesAndShapeClassificationLab_styles.css:401-420` |
| C3-07 + C2-11 | Fixed | "Corner to corner" means one thing: a line through two of the shape's own corners. A 4-sided shape's extra folds to try are its own diagonals; other shapes' extra folds are "on a slant". Hints and the Watch caption use the same words (`foldWays`). | `lib/geometry.ts:375-410` (`candidateFolds`, `foldWays`); `LinesOfSymmetry.tsx:264`; `diagrams/scenes5.tsx`; `lib/unit5Gen.ts:94` |
| C3-08 (+C2-09) | Fixed | Perpendicular? No branch: the orange line and "no line" are each right half the time (Practice measured 47 / 53, Test 50 / 50; was 65%). Right-angle follow-up 0 / 4 / 8 spread kept. | `lib/unit2Gen.ts:309` |
| C3-09 | Fixed | By angles row step: in one-column layouts (≤ 1040 px wide) the picture box sticks under the top bar while the row step is live, so the 4 triangles and the answer box are both on screen. Measured: 820×1180 and 768×1024 picture at 120–519 px, answer box at 645–918 px; 1180×820 picture at 16–405 px, answer box at 465–522 px. | `ClassifyingTriangles.tsx:588-596` (`rowSticky`); styles `:421-437` |
| E3-41 | Fixed | Lengths in inches and meters are full words in every sentence and answer-box suffix ("9 inches", "☐ meters"), so the voice never says "in" or "m". "cm" stays. Note: the screen also shows the full word (the row said "screen keeps the short form"); a sentence with "9 in" on screen would still be read "9 in", so the screen follows the voice. The picture labels keep the short form. | `lib/unit3Gen.ts:185-200` (`unitWordOf`, `lensWords`); `ClassifyingTriangles.tsx:365-370`; `ClassifyingTrianglesTest.tsx:29` |
| E3-39 | Fixed | Row wrap-up: "The big triangle is an acute triangle. 2 of the 4 small triangles are obtuse triangles." / "1 of the 4 small triangles is a right triangle." / "None of the 4 small triangles is …". | `ClassifyingTriangles.tsx:666-672` |
| E3-40 | Fixed | Row count captions: "Triangle 4 is an acute triangle." | `diagrams/scenes3.tsx:325` |
| E3-42 | Fixed | Perpendicular? wrap-up when no line is perpendicular to the blue line but green ⟂ orange: "No line is perpendicular to the blue line. The green and orange lines cross at right angles: 4 right angles." Otherwise "The picture has N right angles." | `ParallelPerpendicular.tsx:619-625` |
| E3-43 | Fixed | U2 Test parallel questions: the picture shows the gap strip at the other dot, the student types the asked dot's gap, then "Are the lines parallel?" (no "So"). | `ParallelPerpendicularTest.tsx:39-52`; `diagrams/scenes2.tsx:102` (`only2` frame) |
| C3-10 | Fixed | Corner letters sit 54 px out (as Unit 3), so ✓ / ✗ never sits on a letter (screenshot `u1-check-820-q7-wrong.png`). | `diagrams/scenes1.tsx:450` |
| C3-11 | Fixed | Same-length ticks are hidden in the angle steps and angle Show me. | `diagrams/scenes3.tsx:95` |
| E3 polish (lab-local) | Fixed | Explain and Test review lines start with a capital. "0 sides the same" → "No sides the same: scalene." "bigger / smaller than the checker" → "bigger / smaller than a right angle". Typed 0 pairs → "Check both pairs of sides across from each other. Look for a pair with the same gap." (the "Check the other pair … too" line is kept only for 1 when the answer is 2). "both lines" wrong: none fits → "Check each crossing on the blue line. Look for a gap."; one fits → "The checker fits at only one crossing on the blue line. Look again." (E3-49: two lines instead of the list's single "The checker fits at neither corner.", because that line is false when one line fits.) | `ClassifyingTriangles.tsx`, `ClassifyingTrianglesTest.tsx`, `ClassifyingQuadrilaterals*.tsx`, `ParallelPerpendicular*.tsx` (`explain`, `diagnose`, `whyBy`) |
| E3 polish (Show me says the answer 3 times) | Skipped (shared) | Engine behavior. Logged below. | `shared/engine` |

## Changed files

- `shared/tts/mathSpeech.ts` **(shared: every lab's voice; only "A" + single capital letter changes)**
- New: `diagrams/letterStep.tsx`
- `units/PointsLinesRaysAngles.tsx`, `units/PointsLinesRaysAnglesTest.tsx`
- `units/ParallelPerpendicular.tsx`, `units/ParallelPerpendicularTest.tsx`
- `units/ClassifyingTriangles.tsx`, `units/ClassifyingTrianglesTest.tsx`
- `units/ClassifyingQuadrilaterals.tsx`, `units/ClassifyingQuadrilateralsTest.tsx`
- `units/LinesOfSymmetry.tsx`
- `diagrams/tool.tsx`, `diagrams/scenes1.tsx`, `diagrams/scenes2.tsx`, `diagrams/scenes3.tsx`, `diagrams/scenes4.tsx`, `diagrams/scenes5.tsx`
- `lib/geometry.ts`, `lib/unit2Gen.ts`, `lib/unit3Gen.ts`, `lib/unit4Gen.ts`, `lib/unit5Gen.ts` (comment)
- `MG8/MG8_LinesAnglesAndShapeClassificationLab_styles.css` (lab-local)
- `_planning/Grade-4/LinesAnglesAndShapeClassificationLab/plan.md` (Round 3 bullets per unit), `vocabulary.md` (vertex, biggest angle, corner to corner, E3-41 note)
- `admin-glossary/glossaryData.ts`: this lab's "corner checker tool" entry (44 px rule, side circles, both tools on Unit 4 Tests) and the "Letter A or the word a" entry (the 2026-12-17 letter-pair rule).

## New or rewritten student text

- U1 Practice: "Which point is the vertex? Type its letter." / "Type a letter first." / "M is a point on one ray. The vertex is where the 2 rays meet." / "Type a letter you see on the figure."
- U1 Check: Q3 "Yes! 1 right angle." / "Watch: the corner checker fits only at B. 1 right angle."; acute follow-up "Check every corner. Is C smaller than a right angle too?", "B is a right angle and D is obtuse. They are not acute.", "The angles at A and C are smaller than a right angle. 2 acute angles.", "Yes! 2 acute angles, at A and C."; Q4 "Watch: 2 rays start at the same point. 2 rays make an angle.", follow-up "Which point is the vertex?" with "X is a point on one ray. The vertex is where the 2 rays meet."
- U1 picture caption: "2 rays start at the same point. They make an angle."; "The angles at A and C are smaller than a right angle. They are acute."
- U2: "Look here. Count the gap at both ends. The same gap means parallel." / "Look here. Lay the checker in every angle at each crossing." / "Check each crossing on the blue line. Look for a gap." / "The checker fits at only one crossing on the blue line. Look again." / "The green and orange lines cross at right angles: 4 right angles." / "Check both pairs of sides across from each other. Look for a pair with the same gap." / Test "Are the lines parallel?" / caption "Dot 2: N squares apart."
- U3: "At which vertex is the biggest angle?" / "The angle at X is not the biggest. Look across from the longest side." / "The biggest angle is at X. It is across from the longest side." / "The longest side is 17 cm. The biggest angle is across from it, at A." / "All 3 sides are 9 cm." / "No sides the same: scalene." / "The big triangle is an acute triangle. 2 of the 4 small triangles are obtuse triangles." / "Triangle 4 is an acute triangle." / "1 triangle is an acute triangle." / "9 inches", "9 meters".
- U4: tip "Tap a corner for the corner checker. Tap a side for the side strip."
- U5: "Try up and down, side to side, and corner to corner." / "… and on a slant." (shapes that are not 4-sided).

## E2-26 speech changes

Method: every string in `src/pages/math-levels` with "A" followed by a capital (grep `A [A-Z]\b`, 217 strings, placeholders replaced by a lowercase word) plus 17 synthetic lines, run through the old and the new `speakable`. 16 of 234 change; every change is "A" + one capital letter.

| Source | Before | After |
|---|---|---|
| `MG8/LinesAnglesAndShapeClassificationLab/diagrams/kit.tsx:51` (comment, not spoken) | A B | eigh B |
| `MG8/LinesAnglesAndShapeClassificationLab/lib/geometry.ts:452` (comment) | Vertex letters, A B C... | Vertex letters, eigh B C... |
| `MG8/LinesAnglesAndShapeClassificationLab/units/ParallelPerpendicular.tsx:620` (comment) | A B | eigh B |
| `MG8/LinesAnglesAndShapeClassificationLab/units/ParallelPerpendicular.tsx:622` (comment) | C D D A B C | C D D eigh B C |
| `shared/anim/Equation.tsx:72` (comment, not spoken) | A K lab passes … | eigh K lab passes … |
| synthetic (this lab's button "A B", hair-space name) | A B / A B. / A C, / A D. | eigh B / eigh B. / eigh C, / eigh D. |
| synthetic | A B C / Side A B is long. / Which side is parallel to A B? / A B and C D | eigh B C / Side eigh B is long. / … to eigh B? / eigh B and C D |
| synthetic edge cases (no such string in any lab) | A I / A U.S. map | eigh I / eigh U. S. map |

Not changed: "Make A Ten", "A T-shirt", "A square.", "A ray", every sentence-start "A" before a lowercase word. No spoken line in another lab changes (the 5 real-code hits are comments).

## For SHARED_FIXES_LOG

- **E2-26 (done, 2026-12-17):** `shared/tts/mathSpeech.ts` `isLetterA`: `/^[A-Z](?=$|[\s.,?!;:)—–])/.test(next)` → letter A. All labs; only letter pairs change (table above).
- **Skip, log only:** Show me states the answer three times (engine: Show me text + "The answer is …" + the step's explain).
- **Carried (log only):** `reading.ts` gives no pause after buttons with their own spoken text (E2-25 cause, other labs); the engine answer chip can't show a button's display version, and the engine fallback says "diagram"; `BlockFramePlayer.tsx:226` mixed `transition` / `transitionDuration` warning (seen again in every walk log); a Check miss line is spoken twice in the speech log (needs an iPad listen).

## Proposed rules (for Stage 6)

- A Check question never reuses the Watch's numbers or shape, so its Look here never shows the answer (curriculum C3-01; also Angles C2-01 → 2 labs).
- Test pictures carry the same marks for every answer family (no family-only labels) (curriculum C3-05).
- Spoken unit abbreviations are full words (English E3-41).

## Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass (0 errors) |
| eslint (lab folder + shell + `mathSpeech.ts`) | Pass: 0 errors, 76 warnings (all `react-refresh/only-export-components` and the shell's old unused-disable; +1 for `quadTaps`) |
| `node scripts/check-tab-stars.mjs` | Pass ("Every unit with kinds can show tab stars.") |
| `vite build` (to a scratch folder) | Pass |
| English check (grade 4) | 683 strings, 0 over the limit; 8 flags, all old or false ("At which vertex…", "N corners", pooled noun) |
| Look-here audit (every Check part's Look-here text and picture captions vs every answer in that question) | **0 matches** (U1–U5) |
| Brute force (1000 problems × each kind, 1500 Tests) | errs 0 everywhere. Typed share: U1 **41.7%**, U2 47.2%, U3 46.2%, U4 47.1%, U5 50.0%. Yes / No: 44–62% per bucket (U5 one-line 62% Yes, unchanged). "no line" 53% Practice / 50% Test (by design 50%). Test repeats: 0 in all 5 Tests and the Module Test. By angles: vertex A / B / C 34 / 32 / 34%; name 34 / 32 / 34%. Every NODIAG (no-picture draw) check passes. Rerun after the side-circle change (300 per kind): errs 0, typed shares the same (U2 46.7%), "no line" 52%, Test repeats 0. |
| Geometry (3000 draws per kind) | After `fitTaps`, 0 pictures with tap circles under 44 px apart (U1 shapes, U2 side figures, U3 triangles and rows, all 10 quad kinds with side circles counted); rhombus narrow angle 53°–74°; all quads ≥ 31°; row numbers 0 touching a circle. |
| Browser walks (headless Edge, port 9364, speech stubbed; browser closed) | Check U1–U5 right + wrong at 1180×820 and 820×1180; U1 letter step (blank, shown letter, other letter, right in lower case) both sizes; U1 Angles in a shape miss + Show me both sizes; U2 and U4 Tests (1180×820, U4 also 820×1180); U3 By angles row at 820×1180, 768×1024, 1180×820; U4 Special shapes, U5 Fold it, U2 Perpendicular?, U3 By sides Practice. Speech log: "Check eigh B with C D", "D eigh is parallel to B C", "The biggest angle is at eigh." Screenshots: `screenshots/round-3-fixes/` (u1-check-*, u2-check-*, u3-check-*, u4-check-*, u5-check-*, u1-letter-*, u1-inshape-*, u3-row-*, u2-test-*, u4-test-*, u4-special-*, u5-fold-*, u2-perp-*, u3-sides-*). |

## Noticed, not fixed

- Unit 1 **Test** still asks the vertex as a pick (K / G / H). The lead call was for Practice angle draws; the Test has its own typed questions (Test typed share unchanged).
- U2 **Practice** parallel problems still end "So are the lines parallel?" after both gaps are typed (the student found both gaps, so "So" follows). E3-43 was the Test, where only one gap is typed.
- U1 hint "The vertex is the point where the two rays meet." uses "two" while the new reason line says "2 rays" (both old wording; harmless).
- C3-09 sticky top uses the top bar's measured height (117 px at 768–820 wide) through a fallback value (`--lasc-rail-h`, 120 px). If the top bar's height changes, update that value.
- The tap circles on small Test pictures are 44 px apart in picture units; on narrow screens the picture is scaled down, so they touch (do not overlap). Same as before this round.
- The walker's Test runs scored 8 / 10 because it typed into a blank box before it was live (walker timing, not the lab).
