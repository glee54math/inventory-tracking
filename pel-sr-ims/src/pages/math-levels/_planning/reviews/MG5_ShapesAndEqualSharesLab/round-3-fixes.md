# MG5 Shapes & Equal Shares — round 3 fixes (2026-12-04, last round)

Applied: `round-3-merged.md` (from `round-3-curriculum.md` SHC3-nn and `round-3-english.md` SHE3-nn). Earlier decisions (`decisions-2026-12-04.md`, top of `round-1-merged.md`, the [lead call]s in `round-2-merged.md`) still hold.
Paths are relative to `src/pages/math-levels/MG5/ShapesAndEqualSharesLab/` unless they start with `src/` or `shared/` (= `src/pages/math-levels/shared/`).

**Summary:** 12 items (5 Minor, 7 Polish incl. the code comments). **12 Fixed**, 0 Partly fixed, 0 Needs decision, 0 Not fixed. Three shared files changed, each narrowly: `shared/components/KCheck.tsx` (the right-answer replay now waits for a step-by-step show-it's last step; MG2 timing unchanged), `shared/anim/StepFramePlayer.tsx` (`StepPlay` gets an optional `onEnd`), `shared/tts/mathSpeech.ts` ("from" + dash; 11 student lines in MG7 and MM1 now say "ay"; no article changed). Nothing committed. **No screenshots deleted.**

## Items

| ID | Sev | Status | What changed | Where |
|---|---|---|---|---|
| SHC3-04 | Minor | Fixed (shared) | A right-answer replay (decision 9) now plays to its last step. A picture that knows its end calls the new `useReplayEnd(active)`; the Check then waits for that end (plus 0.7 s on the last step) instead of "no change for 2.2 s", capped at 20 s (was 15 s). `GeoShow` registers while it is a quick replay (not with reduced motion, where it is already on its last frame) and reports through `StepPlay`'s new `onEnd`. The wait is kept per picture box (a `WeakMap` on the box ref), so follow-up steps' replays use it too. Pictures that don't report (MG2's players) take exactly the old path. | `shared/components/KCheck.tsx:42-160` (`ReplayWait`, `useReplayEnd`, `useCompleteWhenSettled`), providers `:350`, `:837`; `shared/anim/StepFramePlayer.tsx:424-450`; `diagrams/ses.tsx:176-190` |
| SHC3-01 + SHE3-05 | Minor | Fixed | Cube "How many more faces?" hint picture: with numbers, only the faces still to count are outlined in violet (solid if you can see it, dashed if not); faces with numbers stay blue. Hint frame caption "Count the faces that are not blue." (lit 0 unchanged: "Count the faces you can't see too."). Practice hint "Count the faces that are not blue. Count the faces you can't see too." Reasons: wrong 6 → "6 is all the faces. Count only the new faces."; wrong = the story's number → "{lit} faces have numbers. Count the faces that are not blue."; wrong 3 → "Count only the faces that are not blue. Some are at the back." SHC3-01(b) (small numbers on the faces) not done: the "not blue" wording makes it unneeded, and a number on the back face sits on the front face's edge. | `diagrams/scenes1.tsx:327-339`; `units/ClassifyingShapesByAttributes.tsx:692-708` |
| SHC3-02 | Polish | Fixed | The violet "new face" tiles start their own row under the blue ones (blue 1 2 / violet 1 2 3 4). | `diagrams/scenes1.tsx:235-242, 300` |
| SHC3-03 | Minor | Fixed | Unit 2 Check Q2 Yes twin is 2 rows of 5: follow-up answer 10, nudge "Add the rows: 5 + 5.", why {5}, show "5 + 5 = 10.", praise "Yes! 5 + 5 = 10.", picture label "…cut into 10 parts". Its Look here line ("4 + 4 = 8") is no longer its answer. The No twin stays 2 × 4 uneven. | `units/PartitioningRectangles.tsx:85-86, 160-182` |
| SHC3-05 | Minor | Fixed | Practice "Same size?" Yes draws: the solved picture is the "It fits" step (`done: g.at.fits`). | `units/PartitioningRectangles.tsx:649-651` |
| SHE3-01 | Minor | Fixed | "Not thirds" step 1 (Unit 3 Check Q2's Look here spot) no longer prints 1 2 3; the numbers come in one at a time on step 2 ("3 parts. Are they thirds? …"), then the blue part moves. | `diagrams/scenes3.tsx:401-408` |
| SHC3-06 + SHE3-03 | Polish | Fixed | Watch "Draw it" step 5: "Count the spaces on each side: 3, 3, 3, 3. Same marks mean the same length." (tick marks stay). Practice "Angles and sides" Show me end caption: "Each side of shape {A/B/C} has the same mark. All its sides are the same length." | `diagrams/scenes1.tsx:420-426, 533-538` |
| SHE3-02 | Polish | Fixed | "It looks lopsided. Its sides are not the same length." | `diagrams/scenes1.tsx:438` |
| SHE3-04 | Polish | Fixed | Practice "Draw a shape" stories: "Count the angles of a {name}. Then draw it." / "Name the shape. Then draw it." | `units/ClassifyingShapesByAttributes.tsx:621-622` |
| SHE3-06 | Polish | Fixed (lead call, shared) | `AFTER_LETTER` adds "from"; a dash (— or –) after the "A" ends the phrase like other punctuation. | `shared/tts/mathSpeech.ts:178-184, 199-200` |
| Comments | Polish | Fixed | "green" → "violet" in the cube tile / frames comments. | `diagrams/scenes1.tsx:235-239, 294-298` |

### SHE3-06: every string whose speech changes (all labs)

Method: `speakableText` with the old and new `mathSpeech.ts` on every line, string literal and JSX text run with a capital "A" in all of `src/` (4,843 samples; script `scratchpad/r3fix/cmp.cjs`). 25 samples changed = **11 student lines in 3 files**, all letter labels now "ay". **No article "A …" changed** (e.g. "A dash after it…", "A less than B" at a sentence start are untouched).

| Lab | File:line | Now spoken |
|---|---|---|
| MG7 Division | `MG7/DivisionAndWordProblemsLab/units/WhatDivisionMeans.tsx:352` | "…the exact same equation as Story **ay**, but think…" |
| MM1 Exponents & Expressions | `MM1/ExponentsAndExpressionsLab/units/WritingReadingExpressions.tsx:103, 415` | "In general, subtract **ay** from B means…" |
| | `…WritingReadingExpressions.tsx:120` | "Correct, subtract **ay** from B always means B minus ay…" |
| | `…WritingReadingExpressions.tsx:410` | "Subtract ay from B means B minus **ay**, the starting amount…" |
| | `…WritingReadingExpressions.tsx:433` | "A less than B means B minus **ay**, the number named first…" |
| | `…WritingReadingExpressions.tsx:603` | "A divided into B means B ÷ **ay**, the amount being split…" |
| | `…WritingReadingExpressions.tsx:679` | "…but subtract **ay** from B and A divided into B flip the order…" |
| | `…WritingReadingExpressionsTest.tsx:77` | "Subtract ay from B means B minus **ay**, the number you start from…" |
| | `…WritingReadingExpressionsTest.tsx:94` | "A less than B means B minus **ay**, …" |
| | `…WritingReadingExpressionsTest.tsx:116` | "A divided into B means B ÷ **ay**, …" |

Still "A" (article reading) in MM1: "A less than B" / "A divided into B" at the start of a quote (no safe rule; a sentence-start "A" is the article). Not this lab's; listed under Noticed.

## Changed files

- **Shared:** `shared/components/KCheck.tsx` (all KCheck labs; behavior changes only where a picture calls `useReplayEnd`, which today is MG5 Shapes' `GeoShow`), `shared/anim/StepFramePlayer.tsx` (additive optional `onEnd` on `StepPlay`; no caller passes it except `GeoShow`), `shared/tts/mathSpeech.ts` (MG7 Division, MM1 Exponents: the 11 lines above).
- **Lab:** `diagrams/ses.tsx`, `diagrams/scenes1.tsx`, `diagrams/scenes3.tsx`, `units/ClassifyingShapesByAttributes.tsx`, `units/PartitioningRectangles.tsx`.
- **Docs:** `_planning/Grade-2/ShapesAndEqualSharesLab/vocabulary.md`, `src/pages/admin-glossary/glossaryData.ts` (Show it after a right answer, Letter A, Step-by-step player), `_planning/reviews/LAB_STATUS.md`.

## New or rewritten student text

- `diagrams/scenes1.tsx` cube hint frame (lit 2/4): "Count the faces that are not blue."
- `units/ClassifyingShapesByAttributes.tsx` cube hint: "Count the faces that are not blue. Count the faces you can't see too."; reasons "6 is all the faces. Count only the new faces." / "{2|4} faces have numbers. Count the faces that are not blue." / "Count only the faces that are not blue. Some are at the back."
- `diagrams/scenes1.tsx` Draw it step 5: "Count the spaces on each side: 3, 3, 3, 3. Same marks mean the same length."; step 7: "It looks lopsided. Its sides are not the same length."; Angles and sides end: "Each side of shape {A|B|C} has the same mark. All its sides are the same length."
- `units/ClassifyingShapesByAttributes.tsx` Draw a shape story: "Count the angles of a {triangle|quadrilateral|pentagon|hexagon}. Then draw it." / "Name the shape. Then draw it."
- `units/PartitioningRectangles.tsx` Q2 Yes twin follow-up: "Add the rows: 5 + 5." / "That is one row. Add the rows." / "5 + 5 = 10." / "Yes! 5 + 5 = 10."

All under 12 words per sentence; the English script flags none of them.

## Verification

- `npx tsc --noEmit -p tsconfig.app.json`: **pass** (clean).
- `npx eslint` on the 8 changed code files: **0 errors** (71 warnings, all the existing react-refresh kind).
- `npx vite build`: **pass** (chunk-size warning only).
- Test/unit import check: unchanged (no Test file touched).
- `node scripts/english-check.cjs --grade 2` on the 4 changed lab files: 198 strings, 0% of task / after-answer / screen text over the limit; the 2 flags are the old "1 points" false alarm (n is never 1).
- **Brute force** (reviewer's script + cube/draw extras, `scratchpad/r3fix/bf.tsx` → `bf.out`; 6,000 draws per Practice bucket, 3,000 sittings per Test): 0 typed-answer giveaways, 0 reasons that print the answer (values 0–40), 0 plural slips, Yes/No 49–51% everywhere, Try one like it repeats 0/400 in every bucket, cube typed answers 6: 50% / 4: 26% / 2: 25%, dot grid 0 disagreements, Unit 1 Test Q8 faces 16–18%. Every cube "how many more" wrong value 0–7 gets a fitting reason or the hint (see `bf.out` CUBE lines). Draw stories: only the two new forms. Test "identical question" counts are the same Yes/No-prompt repeats as rounds 2–3.
- **Speech:** before/after compare above (`scratchpad/r3fix/cmp.cjs`).
- **Headless Edge** (own port 9930 + own profile, vite on 9931, 820 × 1180, touch on, temporary harness `r3f-harness.html` + `src/r3f-harness.tsx`, deleted afterwards; Edge, vite and the profile removed):
  - **Unit 2 Check Q2, right "No"** (original): "Step 1 of 2" at 0.3 s → "Step 2 of 2 … It does not fit" at 3.8 s → follow-up at 12.2 s (Slow; the last step stays for its reading time). Before: follow-up at 2.3 s on step 1. `screenshots/r3-u2-q2-orig-replay-end.png`, `r3-u2-q2-orig-followup.png`.
  - **Unit 2 Check Q2, Yes twin right**: step 1 → step 2 "Lay one part on the next one. It fits. Every part is the same size." at 3.5 s → follow-up "How many squares in all?" at 11.2 s, twin grid 2 × 5. `r3-u2-q2-twinYes-replay-end.png`, `r3-u2-q2-twinYes-followup.png`.
  - **Unit 1 Check Q1 right (6)**: step 1 → step 2 at 3.9 s → follow-up at 9.0 s.
  - **MG2 right-answer replay** (Unit 3 Check Q1, "the end"): the story player plays, follow-up at 5.4 s; typed 11 → its replay plays, Q2 at 12.6 s. Same "quiet" path as before (no picture reports an end there). `r3-mg2-u3-q1-replay-mid.png`, `r3-mg2-u3-q1-followup.png`, `r3-mg2-u3-q2.png`. 0 console errors (besides React's existing dev style-shorthand warning).
  - **Pictures** (`r3-fix-pics.png`): cube lit 2 ask / show-it end (violet tiles on their own row) / hint (only top, right solid violet; bottom, left dashed violet; front, back blue), lit 4 rest / hint, lit 0 hint unchanged; Not thirds step 1 (no numbers) / step 2 (1 2 3); Draw it same / lopsided; 2 × 5 twin ask / fits.
- Not walked live this round: the Practice cube help ladder (checked by the picture grid + brute force of every wrong value instead).

## Noticed, not fixed

1. MM1 "A less than B" / "A divided into B" at the start of a quote still read the article "uh" (`WritingReadingExpressions.tsx:433, 603`; Test `:94, 116`). A rule can't tell it from a sentence-start article; rewording MM1 ("Letter A less than B") would fix it. Not this lab.
2. `DotGridDraw.tsx:122` screen-reader label still says "N of {target} dots tapped" when `showTarget` is off (English report §5). VoiceOver only.
3. On Slow, a right-answer replay with a long last caption now takes ~12 s before the next question (the quick pace is ~70% of reading time). If that feels long on the iPad, lower `QUICK_SCALE` or the end hold.
4. `vocabulary.md` notes list Round 3 above Round 2 (order only).
