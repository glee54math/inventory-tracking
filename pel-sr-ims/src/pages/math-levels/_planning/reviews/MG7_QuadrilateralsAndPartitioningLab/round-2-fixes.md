# MG7 Quadrilaterals & Equal Parts: round 2 fixes (2026-12-06)

- **Merged list:** `round-2-merged.md` (17 items, all Fix; 2 Lead's calls, Mr. Lee away).
- **Result:** **17 Fixed, 0 Partly fixed, 0 Needs decision, 0 Not fixed.** Plus 3 small follow-on fixes found in the screenshots (listed under "Found while checking").
- **Shared files:** none changed. `shared/anim/StepFramePlayer.tsx`, `lab-base.css` and the Test engine are untouched, so no `MG7_COORDINATION.md` line was needed.
- **Paths below:** `L/` = `src/pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/`.

## Item table

| ID | Status | What changed | Where |
|---|---|---|---|
| C2-01 + E2-33 | Fixed | Each "Every one?" Yes / No step has its own picture (`qLook` / `qOrder`): a shape of the first kind checked for what the second kind must have. Yes pictures: square + checker ✓✓✓✓, square + strip ✓✓✓✓, rectangle / rhombus with sides lit. No pictures: rhombus + checker ✗ (×2), lopsided + checker ✗, long rectangle + strip ✗. Brute force: 0 Yes pictures with a ✗, 0 No pictures that are all ✓. The Show me says the item's `why` line. The follow-up keeps its own picture. | `L/units/AttributesOfQuadrilaterals.tsx:649-800` |
| C2-02 + E2-41 | Fixed | Tint caption: "The orange part has a different number of squares." (1 orange part) / "The orange parts have a different number of squares." (2 or more). | `L/diagrams/scenes3.tsx:96-107` |
| C2-03 + E2-32 + C2-04 | Fixed (lead's call) | New `EVERY` list in Practice and the U1 Test (the Module Test uses it): every follow-up is a positive count of the deciding fact. No "must have 0". The long-rectangle prompt no longer prints its answer. `vocabulary.md` "must have" row corrected. | `L/units/AttributesOfQuadrilaterals.tsx:649-760`; `L/units/AttributesOfQuadrilateralsTest.tsx:174-195`; `_planning/Grade-3/QuadrilateralsAndPartitioningLab/vocabulary.md:45-46` |
| C2-05 | Fixed (lead's call) | Caption and work-line fractions are stacked (`Frac`, the same piece as the picture labels): "Each part is ¹⁄ₙ of the area.", "This blue part is ¹⁄ₙ of a shape.", "… is ¼ of the area.", "¼ = 1 fourth", "¼ is a unit fraction…", "… ½ of the area." The not-equal fallback says "equal parts", not "1/n parts". Real shell: the Watch tab label "Work back from ¼" is already stacked (Segmented goes through MathText). The Look-here label prints raw ("Look here first: …"), so it is now "Watch: Work back from 1 fourth". Voice reads "one fourth". | `L/diagrams/scenes3.tsx:138-145, 186, 233-243, 284-288`; `L/units/PartitioningEqualAreas.tsx:28` |
| C2-06 | Fixed | The "Is it equal?" count hint numbers the blue squares up to the end of the blue part's first row (at most one less than its size): "Count the blue squares, row by row. Keep counting." It shows no other part's count. 20,000 draws: answer never reachable, 0 part counts shown. | `L/diagrams/scenes3.tsx:109-120` |
| C2-07 | Fixed | Test rings question: the shape is drawn alone, large (140–170), with its marks, beside the empty rings. It wraps under them at 820 wide. | `L/units/AttributesOfQuadrilateralsTest.tsx:128-160`; `L/diagrams/scenes1.tsx:408-418` (`empty` option); stylesheet `.qp-rings-test` |
| C2-08 | Fixed | See the spreads table below. New `oneCorner` look; 2 new 1-square-corner grid shapes (`NONE_ODD` is now 9); `UPRIGHT_SQ`, `TURNED_LOOKALIKE`; 3 new odd wholes (3, 4, 6 parts) in Practice and the Test; stairs 10% of "Name the part"; Practice rings and Test rings pick the ring first; gallery picks the count first; `testKit` odd Yes slot drawn by chance; the two naming slots never share an answer in a sitting (`Sitting.taken`). | `L/diagrams/qp.tsx:210-243`; `L/diagrams/scenes2.tsx:421-470`; `L/units/AttributesOfQuadrilaterals.tsx:566-569`; `L/units/DrawingNonExamples.tsx:540-544`; `L/units/DrawingNonExamplesTest.tsx:190-215`; `L/units/PartitioningEqualAreas.tsx:326-372`; `L/units/PartitioningEqualAreasTest.tsx:47-65`; `L/units/testKit.ts:17-36` |
| C2-09 | Fixed (confirmed real) | In the real shell the Test picture sat at the left of its dashed box (`screenshots/round-2/` probe; `.problem-visual` is a grid with no centering). Centered in this lab's stylesheet only: `.qp-lab .test-question .problem-visual { justify-items: center; }`. | `MG7/MG7_QuadrilateralsAndPartitioningLab_styles.css:349-353` |
| C2-10 | Fixed | New `cornersAll` frame: the checker on every corner, ✓ / ✗, no number ("The corner checker is on each corner. Count where it fits."). It is the hint of every "How many square corners" count step (U1 rectangle, rhombus, rings; U2 turned / look-alike, look-alike, gallery). The Yes / No steps keep `cornersDo`. | `L/diagrams/scenes1.tsx:94-100, 146`; `L/units/AttributesOfQuadrilaterals.tsx:459-460, 511, 584`; `L/units/DrawingNonExamples.tsx:451-452, 497, 557` |
| E2-34 | Fixed | "… Its sides are not all the same length. It goes in the Quadrilaterals ring only." / "It has 4 sides. It goes inside the Quadrilaterals ring." | `L/diagrams/scenes1.tsx:370`; `L/diagrams/tools.tsx:100` |
| E2-35 | Fixed | "Look here. Lay the side strip on the next side." | `L/units/DrawingNonExamples.tsx:27` |
| E2-36 | Fixed | All 6 Test explains say "1 square corner." for 1 (`sqText`). | `L/units/AttributesOfQuadrilateralsTest.tsx:22`; `L/units/DrawingNonExamplesTest.tsx:26` |
| E2-37 | Fixed | "The whole rectangle has 9 squares." (Check Q4 show-it and praise), Watch work back, Practice work back wrap-up. | `L/units/PartitioningEqualAreas.tsx:226, 230, 666`; `L/diagrams/scenes3.tsx:213` |
| E2-38 | Fixed | "9 and 7. Not the same area. Count the squares. Do not just look." | `L/diagrams/scenes3.tsx:363` |
| E2-39 | Fixed | "Square corners? Same-length sides? Both? Or none?" | `L/units/DrawingNonExamples.tsx:424` |
| E2-40 | Fixed | "Count the squares in each part. Does each part have the same number?" | `L/units/PartitioningEqualAreas.tsx:578` |
| E2-42 | Fixed | Show me "Make {n} parts like the blue one: {counts}."; Look here "Look here. Make parts like the blue one. Count on."; Check Q4 show-it "Watch: make 3 parts like the blue one: 3, 6, 9. …". The Watch keeps "Lay copies next to it". | `L/units/PartitioningEqualAreas.tsx:28, 226, 656` |
| E2-43 | Fixed | "Draw a quadrilateral that is not a square, a rectangle or a rhombus." (The script counts 13 words; was 15.) | `L/units/DrawingNonExamples.tsx:607` |

### Spreads after the fix (C2-08; 10,000 Practice draws, 20,000 Test sittings)

| Where | Before (checker) | Now |
|---|---|---|
| U2 "Find the one" follow-up | 0 at 45% | 0 / 1 / 2 at 33% each |
| U1 Practice rings, step 1 | 4 at 44% | 4 39%, 0 39%, 2 14%, 1 7% (ring: Quadrilaterals only 36%, others 20–25%) |
| U3 "Name the part" | n = 2 at 44% | 4 35%, 2 27%, 3 23%, 6 15% |
| U3 Test Q8 | ½ at 50% | ½ 29%, ¼ 28%, ⅓ 28%, ⅙ 15% |
| U1 Test Q6 / Module Q5 rings | Quadrilaterals only 50% | 25% each |
| Test Yes / No slots (U1 Q2–Q4, U2 Q3 …) | Yes 60–61% | every slot 49–51% Yes; a sitting stays 40–60% |
| U2 Test Q8 / Q10 | 2 answers each | Q8: square / rectangle only / none 33% each; Q10: rhombus only 44%, none 28%, square 28%; never the same answer as Q8 in a sitting |
| Every Test | 0% repeats | 0% repeated key, 0% repeated prompt + answer, 0 throws (U1, U2, U3, Module) |

## Found while checking (follow-on fixes)

1. **Strip ✓ cut off at the top** of the new "Every one?" Yes / No pictures (a square with the strip). The pictures are a little smaller and lower now (`everyPts`, `L/units/AttributesOfQuadrilaterals.tsx:769`). Shot: `prac-u1-every-strip-square-a-rhombus-820.png`.
2. **✓ / ✗ cut off at the dot grid's edge** once the C2-10 hint lays the checker on every corner (a corner on row 0 or column 0). `gridQuadFrames` now adds an 18 px margin all round (`L/diagrams/scenes2.tsx:24-37`). This affects every Unit 2 Check and Practice grid picture (a little smaller). Shot: `prac-u2-count-hint-*.png`.
3. **Follow-up hint for "How many sides of a long rectangle are short?"** said "Count the sides of this shape." (that counts to 4). It now says "Look at this long rectangle. Count its short sides." (optional `hint` on that `EVERY` item, `L/units/AttributesOfQuadrilaterals.tsx:761`).

## Changed files

No shared files. All in this lab, its stylesheet, its vocabulary and its review folder:
- `L/diagrams/qp.tsx`, `L/diagrams/scenes1.tsx`, `L/diagrams/scenes2.tsx`, `L/diagrams/scenes3.tsx`, `L/diagrams/tools.tsx`
- `L/units/AttributesOfQuadrilaterals.tsx`, `L/units/AttributesOfQuadrilateralsTest.tsx`, `L/units/DrawingNonExamples.tsx`, `L/units/DrawingNonExamplesTest.tsx`, `L/units/PartitioningEqualAreas.tsx`, `L/units/PartitioningEqualAreasTest.tsx`, `L/units/ModuleTest.tsx` (comment only), `L/units/testKit.ts` (lab-local copy)
- `MG7/MG7_QuadrilateralsAndPartitioningLab_styles.css`
- `_planning/Grade-3/QuadrilateralsAndPartitioningLab/vocabulary.md`
- `_planning/reviews/MG7_QuadrilateralsAndPartitioningLab/round-2-merged.md`, `round-2-fixes.md`, `screenshots/round-2/`

## New or rewritten student text

- **"Every one?" follow-ups** (Practice and Test): "How many square corners does every square have?" · "How many sides of a rhombus must be the same length?" · "How many sides does every rectangle have?" · "How many sides must a quadrilateral have?" · "How many square corners must a rectangle have?" · "How many square corners must a square have?" · "How many sides of a long rectangle are short?"
- **Fact lines** (follow-up Show me, explain, wrap-up): "Every square has 4 square corners." · "A rhombus must have 4 same-length sides." · "Every rectangle has 4 sides." · "A quadrilateral must have 4 sides." · "A rectangle must have 4 square corners." · "A square must have 4 square corners." · "A long rectangle has 2 long sides and 2 short sides."
- **Yes / No Show me (`why`)**: "A rectangle must have square corners. Every square has them." · "A rhombus must have same-length sides. Every square has them." · "Count the sides of this rectangle. A quadrilateral needs the same number." · "Count the sides of this rhombus. A quadrilateral needs the same number." · "A rectangle must have square corners. This rhombus has none." · "A square must have square corners. This rhombus has none." · "A rectangle must have square corners. This quadrilateral has none." · "A square must have same-length sides. This rectangle has long and short sides." Lines 3–4 differ from E2-33's: its wording ("A quadrilateral must have 4 sides.") would print the follow-up's answer, which E2-33 itself said to avoid.
- **Follow-up hint (long rectangle):** "Look at this long rectangle. Count its short sides."
- **Captions:** "The corner checker is on each corner. Count where it fits." · "Count each part. The orange part has a different number of squares." / "… The orange parts have a different number of squares." · "Count the blue squares, row by row. Keep counting." · "They are not equal parts." (fallback, n > 4) · "{n} parts. The whole rectangle has {total} squares." · "9 and 7. Not the same area. Count the squares. Do not just look." · "This shape has no square corners. Its sides are not all the same length. It goes in the Quadrilaterals ring only."
- **Other:** "It has 4 sides. It goes inside the Quadrilaterals ring." · "Look here. Lay the side strip on the next side." · "Square corners? Same-length sides? Both? Or none?" · "Draw a quadrilateral that is not a square, a rectangle or a rhombus." · "Count the squares in each part. Does each part have the same number?" · "Make {n} parts like the blue one: {counts}." · "Look here. Make parts like the blue one. Count on." · "Watch: make 3 parts like the blue one: 3, 6, 9. The whole rectangle has 9 squares." · "Yes! 3, 6, 9. The whole rectangle has 9 squares." · "{n} parts of {p} squares. The whole rectangle has {n·p} squares." · Test explains "1 square corner." · Look-here label "Watch: Work back from 1 fourth".

## Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass (no errors anywhere) |
| `npx eslint` on the 14 changed code files | 0 errors; only the usual `react-refresh/only-export-components` warnings |
| `npx vite build` | Pass; no per-import warnings (only the usual chunk-size note) |
| Test / unit import check | Pass (no Test file imports its unit file) |
| Brute force (scratch `qp/`: `r1.cjs`, `prac.cjs`, `tests.cjs`, new `r2.cjs`, `r2c.cjs`; bundle rebuilt) | Grid lists 0 bad; `oneCorner` always "none" with 1 square corner, other corners ≥ 15.9° from square; `NONE_ODD` / `UPRIGHT_SQ` / `TURNED_LOOKALIKE` 0 bad; all 8 `EVERY` pictures agree with their answer and no `why` holds its follow-up's number; C2-06 hint 0 bad in 20,000; scenes3 captions 0 slash fractions; Tests 0% repeats, 0 throws. Outputs: `prac-r2.out`, `tests-r2.out`, `r1-r2.out`, `r2.out`, `r2c.out` |
| `node scripts/english-check.cjs --grade 3` | 373 strings, 0 over 15 words; 36 flags, all the known kinds (whole, "1 points", adjective passives, statements) |
| `--grade 2` (read alone) | 3 long: home screen 15 and Unit 1 Key Idea 14 (both unchanged), Unit 2 goal 13 (was 15; E2-43's wording) |
| Real-shell screenshots (lab inside `StudentProvider`, guest progress, headless Edge, 820×1180 and 1180×820) | `screenshots/round-2/`: `watch-u3-fourths-last` (stacked ¼ in captions and work line), `watch-u3-notthirds-last`, `watch-u3-workback-lay` / `-whole`, `watch-u1-rings-other`, `prac-u1-every-ask-*` / `-wrongtap-*` (Yes / No pictures), `prac-u1-every-strip-square-a-rhombus-820`, `prac-u1-count-hint`, `prac-u2-count-hint`, `prac-u3-equal-after-yes`, `prac-u3-count-hint`, `test-u1-q1` (centered), `test-u1-q6-rings`, `ladder-u1-every-*` |
| Help ladder ("Every one?", sound on, speech logged) | Wrong tap → "Not yet." + hint, the Yes / No picture shows; Show me → "Here's how:" + `why` line, "Got it" gray until the demo ends; follow-up wrong ×2 → Show me "A long rectangle has 2 long sides and 2 short sides. The answer is 2."; next part starts. Spoken captions with ¼ say "one fourth". |
| Harness | `wfh-quads/` (port 9974) removed; server stopped |

## Noticed, not fixed

- **"Every one?" follow-ups are 4 in 7 of 8 items** (87% of Practice follow-ups; Test "every" slots 4 at 87%). This is the cost of the lead's call (every deciding fact in 3.G.1 is a 4). The leak script also flags that the first follow-up's fact line ("… 4 square corners.") prints a 4 before the second follow-up (72% of draws). It is a different fact, not a giveaway, but a guesser who types 4 is right most of the time. For Mr. Lee: Option B in the merged list.
- **U2 Test Q9** (someone says it is none of the 3 kinds, the "rhombus" slot): its Yes follow-up is now 1 square corner in 42% of sittings (more 1-corner shapes in the pool). Below the 50% Yes / No line; next round can judge.
- **U2 Test Q10** "a rhombus only" is 44% (it is the slot's answer whenever Q8 took one of the other two).
- **Thin rhombuses on the dot grid:** the checker cards overlap when laid on every corner (`prac-u2-count-hint-1180.png`). Readable, but crowded.
- **The floating read-aloud bar** covers part of a caption or a button in several full-page shots (e.g. `watch-u1-rings-other-820.png`). Shared layout, seen in other labs too; not this round's change.
- **Shared item for the lead (C2-05):** a grep of every other lab's step-player scene files (`*.snap(` / `cap:` in MG5–MG7 and `shared/anim`) found **no slash-fraction captions**: they already use stacked pieces (`Fr`, `Frac`, `StackedNumber`). `StepFramePlayer.tsx:384` still prints `fr.cap` raw, so a future caption with "1/4" text would show a slash. Separately, `CfuPointers.tsx:159` prints a Look-here `label` raw ("Look here first: …"), so a label with a slash fraction shows a slash in any lab (MG10 has `label:` strings with slash fractions, but those are answer-box labels, not Look-here labels; not checked further).
