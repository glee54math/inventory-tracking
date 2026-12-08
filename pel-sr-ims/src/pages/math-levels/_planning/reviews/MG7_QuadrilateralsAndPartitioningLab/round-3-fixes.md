# MG7 Quadrilaterals & Equal Parts: round 3 fixes (2026-12-06, final round)

- **Merged list:** `round-3-merged.md` (10 Fix items, 3 of them Lead's calls; C3-02 kept as is for Mr. Lee; the shared error boundary is a proposal only).
- **Result:** **10 Fixed, 0 Partly fixed, 0 Needs decision, 0 Not fixed.** No code change for C3-02 (Lead's call, option C) or the error boundary.
- **Shared files:** none changed (`shared/`, `lab-base.css`, the Test engine and `StepFramePlayer` untouched), so no `MG7_COORDINATION.md` line was needed. No other lab is affected.
- **Paths below:** `L/` = `src/pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/`.

## Item table

| ID | Status | What changed | Where |
|---|---|---|---|
| **C3-01** (Blocker) | Fixed | The "What is it?" Show me in "None of the 3 kinds?" plays from the first check's result to the second's: `first = rh ? strip : corners`, `second = rh ? corners : strip`. For a rhombus it now plays strip → corners (4 frames) instead of an empty backwards slice. Browser, motion ON: No → 0 → "a square" → "a rectangle only" → Show me: Step 1 of 4 at 80 ms, Step 2 at 11 s, Step 3 at 16 s, "Got it" works, no page error, no white page. | `L/units/DrawingNonExamples.tsx:444-447, 457` |
| C3-01 brute-force check (lead's call) | Done | New scratch check `r3show.cjs` (+ `r3build.mjs`, `jsxrec/`): a test bundle records every picture element made with `frames` + `from`/`to` (or a still `k`) and every Check `geoPic` plan (each Check question rendered at once). It renders every step's Show me, hint, ask and done picture on every draw of all 14 Practice kinds (4,000 draws each), every Check picture (200 Explore renders per unit), and every Test / Module Test picture (2,000 sittings each). It fails on `from > to`, an index out of range, a missing frame or a frame with no pieces. **Result: 645,600 elements / plans, 0 bad.** Sanity run with the old plan put back (`REVERT=1`): it reports "stillKind step 2 ShowMe GeoPlay: from=5 to=2", so the check catches C3-01. | scratchpad `qp/r3show.cjs`, `qp/r3show.out` |
| **E3-44 + C3-03** | Fixed (lead's call) | Every `EVERY` item has a `topic` (`sq-corners` on items 1 and 6, `rect-corners` on items 5 and 7, the rest their own). Practice `draw()` never pairs two items with the same topic. U1 Test: `everyQuestion(yes, taken)` skips a topic already asked in the sitting (Q7 / Q8 pass `s.taken`; the Module Test has one "every" slot). | `L/units/AttributesOfQuadrilaterals.tsx:648-652, 669-774, 789`; `L/units/AttributesOfQuadrilateralsTest.tsx:175-201, 214-215` |
| **C3-04** | Fixed | U2 Test Q9 ("rhombus" slot): a Yes draws its count first (1 or 2, half each); the 2-square-corner choices add `LOOKALIKE[0]` and `LOOKALIKE[4]`. Q10: the answer is picked first, evenly; if the other naming slot already used it, the pick moves to a free answer both slots can have, so "a rhombus only" (only the slanted slot has it) is not favored. (Picking only from the free answers, as written, still gave "a rhombus only" 45%; this version gives 33 / 33 / 34.) Q8 and Q10 still never share an answer (0 in 50,000). | `L/units/DrawingNonExamplesTest.tsx:57-61, 203-228` |
| **E3-45** | Fixed (lead's call B) | "Equal parts?": a 1-square part is never blue (`z > 1` in the blue-part filter). | `L/units/PartitioningEqualAreas.tsx:555-556` |
| **C3-05** | Fixed | Look-alike "What is it?" Show me plays `from: ask, to: corners`: the bare shape, then the checker laid again (Step 1 of 4 at 80 ms, Step 2 at 4 s). "Find the one" left as is. | `L/units/DrawingNonExamples.tsx:502-503` |
| **C3-06** | Fixed | `.qp-lab .problem-visual { justify-items: center; }` in this lab's stylesheet. Practice picture centered (5 px from center) at 820 and 1180; the Show me step controls still lay out well. | `MG7/MG7_QuadrilateralsAndPartitioningLab_styles.css:355-358` |
| **E3-46** | Fixed | "Count the sides of this rectangle. A quadrilateral must have that many sides." / "… of this rhombus. …" (The U1 Test list has no `why` lines.) | `L/units/AttributesOfQuadrilaterals.tsx:698, 713` |
| **E3-47** | Fixed | `cornersAll` caption: "The corner checker is on each corner. Count the corners where it fits." Hints / nudge: "Look at the corner checker. Count the corners where it fits." (U1 Check nudge, U1 rectangle count, U2 Draw one, U2 look-alike count). | `L/diagrams/scenes1.tsx:100`; `L/units/AttributesOfQuadrilaterals.tsx:213, 477`; `L/units/DrawingNonExamples.tsx:306, 520` |
| **E3 out of lane: strip ✓ on the corner-count hint** | Fixed | In `quadFrames`, a "corners" step that follows a "strip" step first takes the strip's ✓ / ✗ away (its tick marks stay). This covers both places a corner count follows the strip: U2 "None of the 3 kinds?" with a rhombus and U1 "Square or rhombus?". Browser: U1 rhombus count hint ✓0 ✗4 (was 4 ✓ + 4 ✗); U2 rhombus count hint shows only the checker's ✗. No other picture orders strip before corners. | `L/diagrams/scenes1.tsx:79-82` |
| **E3 out of lane: U1 Test same follow-up twice** | Fixed | Same change as C3-03. | as C3-03 |

### Numbers after the fix (scratch scripts in `qp/`)

| Check | Before (round 3 review) | Now |
|---|---|---|
| Show me plans with `from > to` / empty (all kinds, Checks, Tests) | 718 / 4,000 stillKind draws | **0 of 645,600** (`r3show.out`) |
| Practice "Every one?" same-topic pair | about 3% | **0 / 20,000** (`r3fix.cjs`) |
| U1 Test: same "every" follow-up twice in a sitting | 3.41% | **0.00% of 100,000** (`r3fix.cjs`, `r3ev.cjs`) |
| U2 Test Q9 Yes follow-up | 1 at 42% (84% of Yes) | Yes → 1 26%, Yes → 2 25%, No → 0 49% (`tests-r3fix.out`) |
| U2 Test Q10 | "a rhombus only" 44% | a square 34%, a rhombus only 33%, none 33% |
| U3 "Equal parts?" 1-square blue part | about 3% | **0 / 20,000**; never throws |
| Tests: repeated key / repeated prompt + answer / throws | 0 | 0 / 0 / 0 (U1, U2, U3, Module; 20,000 sittings each) |

## Changed files

All in this lab and its review folder; **no shared files**:
- `L/diagrams/scenes1.tsx` (`quadFrames`: strip verdicts cleared before corners; caption)
- `L/units/AttributesOfQuadrilaterals.tsx`, `L/units/AttributesOfQuadrilateralsTest.tsx`
- `L/units/DrawingNonExamples.tsx`, `L/units/DrawingNonExamplesTest.tsx`
- `L/units/PartitioningEqualAreas.tsx`
- `MG7/MG7_QuadrilateralsAndPartitioningLab_styles.css`
- `_planning/reviews/MG7_QuadrilateralsAndPartitioningLab/round-3-merged.md`, `round-3-fixes.md`, `screenshots/round-3/`

`vocabulary.md` unchanged: no taught word was added or removed ("must have" is already listed; "needs" was never a taught word).

## New or rewritten student text

- "Count the sides of this rectangle. A quadrilateral must have that many sides." (U1 Practice "Every one?" Show me)
- "Count the sides of this rhombus. A quadrilateral must have that many sides." (same)
- "The corner checker is on each corner. Count the corners where it fits." (count-step hint caption, U1 and U2)
- "Look at the corner checker. Count the corners where it fits." (U1 Check Q3 nudge, U1 rectangle count hint, U2 Draw one count hint, U2 look-alike count hint)

## Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass (no errors anywhere) |
| `npx eslint` on the 7 changed code files | 0 errors; only the usual `react-refresh/only-export-components` warnings |
| `npx vite build` | Pass (built in 32 s; only the usual chunk-size note) |
| Test / unit import check | Pass (no Test file imports its unit file; unchanged) |
| Brute force | `r3show.cjs` 0 bad of 645,600; `r3fix.cjs`; `tests.cjs` (`tests-r3fix.out`); `prac.cjs` (`prac-r3fix.out`: same spreads as round 3 except the fixed ones; U1 "every" follow-up still 4 at 86–87%, the open C3-02 item) |
| `node scripts/english-check.cjs --grade 3` (lab folder) | 399 strings, 0 over 15 words, 36 flags (the same known kinds as round 3) |
| Browser, motion ON, real shell (lab inside `StudentProvider`, guest progress, headless Edge, touch) | C3-01 rhombus Show me at 820 and 1180 (plays, Got it, "Try one like it" offered, 0 page errors); C3-05 look-alike Show me at 820 and 1180; U1 / U2 rhombus count hints (no strip ✓); U1 rectangle count hint text; E3-46 Show me line; Practice picture centering at both sizes. Read-aloud is off by default, so no speech was logged; the spoken lines are the on-screen lines above. |
| Screenshots | `screenshots/round-3/` (35 files, 820×1180 and 1180×820): `u2-rhombus-name-showme-{80ms,3s,8s,16s}-*`, `u2-rhombus-name-after-*`, `u2-rhombus-count-hint-*`, `u2-lookalike-name-showme-{80ms,4000ms}-*`, `u1-rhombus-count-hint-*`, `u1-rect-count-hint-*`, `u1-rect-ask-*`, `u1-rhombus-ask-*`, `u2-stillkind-*`, `u1-every-sides-showme-*`. Some full-page shots show the sticky unit bar over the middle of the picture (a full-page screenshot artifact, not the app). |
| Harness | `wfh-quads/` (port 9974) deleted; its Vite server stopped; port free |

## Noticed, not fixed

- **C3-02 (open for Mr. Lee):** the "Every one?" follow-up is still 4 in 86–87% of Practice draws, and a different fact line ("Every square has 4 square corners.") can sit above a square-corner follow-up for another kind in about 18% of Practice problems. Kept by the lead's call; see `round-3-merged.md`.
- **Show me at the default "Slow" speed** holds each step about 10 s, so the rhombus name Show me (4 steps) takes about 40 s before it ends. Shared step-player pacing, the same in every lab; not changed.
- **U2 count hint for a rhombus** keeps its older text "Look at the corner checker. Check every corner." (it never had "Count where it fits", so E3-47 did not cover it). Reads fine.
