# MG7 Multiplying Bigger Numbers: round 3 fixes (final round)

Fixer: general-purpose agent following `.claude/agents/math-lab-fixer.md`, 2026-12-11.
Input: `round-3-merged.md` (M1, 7 Minors, 6 Polish), `round-3-curriculum.md` (C3-xx), `round-3-english.md` (E3-xx).
Not committed.

## Summary
- Major: 1 of 1 fixed (M1 = C3-01 + E3-38).
- Minor: 7 of 7 fixed (C3-02, C3-03, C3-04, C3-05, C3-06, E3-39, E3-40).
- Polish: 6 of 6 done (E3-41, E3-42, E3-43, E3-44, C3-07 note in plan.md; C3-07 needed no code change, as the reviewer said).
- Needs decision: 0. Skipped: 0.
- Shared code: additive only (`BoardCell.rightToLeft`; `CellBox` 1-digit limit and cursor; empty leading box never marked; the line note is a block element). Logged in `SHARED_FIXES_LOG.md`. No other lab uses boards, so nothing else changes.
- Re-verification (details below): 0 negative or zero claims; claims right 49.7–50.3%; about-right above/below 50.2% (right) and 50.0% (wrong); equal step counts (U1 4/4, U4 3/3, U5 4/4); replays and Show me stop before the next box; Tests 0% repeated facts and 0% printed answers; 0 place-word slips; Unit 3 star math unchanged.

## Items
Paths are under `src/pages/math-levels/MG7/MultiplyByOneDigitLab/` unless they start with `shared/`.

| ID | Status | Change | file:line |
|---|---|---|---|
| M1 (C3-01, E3-38) | Fixed | A same-digit slip is kept only when it is a positive number with the answer's digits (`c >= big`). Wrong claims: 0.00% negative (was 21%), 0 zero, 0 under 10. Above the estimate: right 50.2%, wrong 50.0%. Wrong claims with the answer's digit count: 53.7% (was about 64%); noted in plan.md. | `mbLogic.ts:280-281`; plan.md "About right" |
| C3-02 | Fixed | Unit 1: a new frame "Step 1. Multiply the ones. 6 ones × 4." (cubes ringed, no product; `blocksFrames(…, { askOnes })`); the Yes/No replay plays Break apart → that frame. Unit 4: a new frame "Start at the ones: 3 × 4." with the cloud "3 × 4 = ?" (`headFrames(…, { split })`); the Yes/No replay ends there. The Explore Watches don't use the new frames (no repeated captions there). | `diagrams/mbScenes.tsx:51-52,64,116,471-474,480,506-511`; `units/BreakApartTwoDigit.tsx:279-280,317`; `units/InYourHead.tsx:199-201,226` |
| C3-03 | Fixed | Unit 4 ones-fact Show me ends on a new frame "3 × 4 = 12." (cloud shows the product only; nothing written, nothing kept). `place[0]` stays for the right claim's "Keep ☐" Show me. | `diagrams/mbScenes.tsx:509-510`; `units/InYourHead.tsx:227` |
| C3-04 | Fixed | `drawTwo("mistake")` never draws 22, 33 … (`o !== t`). 20,000 draws: 0 with matching digits. | `mbLogic.ts:168-169` |
| C3-05 | Fixed | Answer-row boxes (`digits: 1`) take 1 character. New `BoardCell.rightToLeft` on every answer row cell: the cursor starts in the ones box (when a later step opens, and when the student taps any box of an empty row), and a typed digit moves the cursor one box left. Once a digit is in, any box can be tapped and typed, including the leading box. Browser: tapping the leading box puts the cursor in `a0` (ones); typing "2030" fills the row right to left as 0, 3, 0, 2; every box has `maxLength` 1. | `shared/engine/types.ts:579-585`; `shared/engine/StepProblem.tsx:470-471,1543-1604`; `mbKit.tsx:296-297` |
| C3-06 | Fixed | An empty leading box is never marked after a miss (Practice board and BoardCheck). It still counts as 0. Browser: empty leading box → no border mark; a typed 0 there → marked as usual. | `shared/engine/StepProblem.tsx:615-616`; `shared/components/StepLines.tsx:216-217` |
| E3-39 | Fixed | "Check the last digit. Multiply the ones: 2 × 8 = ☐" · explain "2 × 8 = 16. Ben's answer also ends in 6." · new reason for typing only the last digit: "Type all of 2 × 8." | `units/StoriesAboutRight.tsx:239-243` |
| E3-40 | Fixed (closest change) | The step name now shows once and is read once. A written line's Practice step prompt is "Fill in this line." (was the line's name again), and the Check tools under a line use the same default ("Fill in this line."; the name is no longer passed). The line's row keeps its name, and the voice still reads the row (name, then the line). Voice: "Fill in this line. Step 2. Rewrite the ones. blank ones equals …". I changed the lab's steps instead of the engine's read order, because the engine's step card would still show the name twice. | `mbKit.tsx:174-193` (`lineSteps`); `checks.tsx:35`; `units/BreakApartTwoDigit.tsx:74` |
| E3-41 | Fixed | The note after a line is a `<div>` (a flex item, so it looks the same); the voice ends the line's sentence first ("… blank ones. Any tens you make are the carry."). | `shared/components/StepLines.tsx:83-85` |
| E3-42 | Fixed | Stack and head place steps: the card says the fact, then the move once, answer last: "Here's how: 7 × 6 = 42. The answer is 2. Carry the 4." / "… The answer is 2. Keep 4." / "… The answer is 3. Carry 0." / last place "2 × 7 = 14. 14 + 2 = 16. The answer is 16." Rewrite line: the line first, then its note: "Here's how: The answer is 21 ones = 2 tens + 1 one. The tens are the carry." | `checks.tsx:296-302,381-383,505-507`; `mbKit.tsx:180-191` |
| E3-43 | Fixed | "Right! Sam wrote the parts side by side." | `units/InYourHead.tsx:206` |
| E3-44 | Fixed | "Stack it. 1527 × 4. Do not write the carries. Keep them in your head." | `units/StackIt.tsx:101` |
| C3-07 | Fixed (doc only) | plan.md: star 4 in Unit 3 comes from Stage B **or** Compare ways (Stage A + 2 clean Compare = 4 stars); no code change, as the reviewer said. | `_planning/Grade-3/MultiplyByOneDigitLab/plan.md` (Unit 3 Compare ways bullet) |

## Changed files
- **(shared)** `src/pages/math-levels/shared/engine/types.ts`: `BoardCell.rightToLeft` (new optional field).
- **(shared)** `src/pages/math-levels/shared/engine/StepProblem.tsx`: `CellBox` (1-digit `maxLength`, `rightToLeft` cursor), `firstBoardInput` (not exported), the step-focus effect, board marks.
- **(shared)** `src/pages/math-levels/shared/components/StepLines.tsx`: note as a block element; BoardCheck marks.
- Only this lab uses `CellBox`, `Problem.board`, `CellsStep`, `BoardCheck`, `LinesBoard` (searched again), so no other lab changes.
- `src/pages/math-levels/MG7/MultiplyByOneDigitLab/`: `mbLogic.ts`, `mbKit.tsx`, `checks.tsx`, `diagrams/mbScenes.tsx`, `units/BreakApartTwoDigit.tsx`, `units/InYourHead.tsx`, `units/StoriesAboutRight.tsx`, `units/StackIt.tsx`
- Docs: `_planning/Grade-3/MultiplyByOneDigitLab/plan.md`, `_planning/reviews/SHARED_FIXES_LOG.md`, `_planning/reviews/LAB_STATUS.md`
- Glossary: `src/pages/admin-glossary/glossaryData.ts` (Stage A / Stage B: one digit per box, typed ones first)
- No taught word changed, so `vocabulary.md` is unchanged.

## New or rewritten student text
- Unit 1 replay frame (caption and work line): "Step 1. Multiply the ones. 6 ones × 4." / "6 ones × 4"
- Unit 4 replay frames: "Start at the ones: 3 × 4." (cloud "3 × 4 = ?") · "3 × 4 = 12." (cloud "3 × 4 = 12")
- Unit 4: "Right! Sam wrote the parts side by side."
- Unit 5: "Check the last digit. Multiply the ones: 2 × 8 = ☐" · "2 × 8 = 16. Ben's answer also ends in 6." · "Type all of 2 × 8."
- Unit 3 Check Q4: "Stack it. 1527 × 4. Do not write the carries. Keep them in your head."
- Written lines (Units 1–2 Practice, Checks, Unit 2 Compare): step card / Check tools "Fill in this line."; Show me "Here's how: The answer is 21 ones = 2 tens + 1 one. The tens are the carry."
- Stack / head Show me: "Here's how: 7 × 6 = 42. The answer is 2. Carry the 4." · "… The answer is 3. Carry 0." · "Here's how: 8 × 7 = 56. The answer is 6. Keep 5." · last place "The answer is 16."

## Verification
- **Pass:** `npx tsc --noEmit -p tsconfig.app.json` clean (also after the harness was deleted).
- **Pass:** ESLint on every touched file: 0 errors (52 warnings, the usual react-refresh ones; the new helper is not exported, so it adds none).
- **Pass:** `npx vite build` clean, no new warnings.
- **Pass:** Test/unit imports unchanged (Test files still import only `mbTest`/`mbKit`/`mbLogic`).
- **Pass:** English check (`--grade 3`, lab + StepLines + boardSlot): 364 strings, 0% over 15 words; the same 5 flags as rounds 1–2 (all on purpose).
- **Pass:** the reviewers' scripts, re-run on a fresh esbuild bundle of the real code (scratchpad `c3/` and `r3/`; rebuild script `rebuild.sh`; new `c3/bal.mjs`, `c3/claims3.mjs` (claims.mjs with the new replay frames), `c3/fix3.mjs`, `c3/samp.mjs`):
  - **No negative or zero claims:** `c3/neg.mjs` 100,000 wrong claims: 0.00% negative, 0 under 10; Unit 5 Test sittings with a negative claim 0.00%, Module Test 0.00%. `r3/neg.mjs`: 0 of 50,000; Unit 5 Practice 0.00%.
  - **Claims right about 50%:** U1 49.7%, U4 49.7%, U5 49.8–50.3% (20,000 draws each). Test Yes/No slots 49.7–50.2%.
  - **About-right balance (C2-07):** 100,000 draws each: right claims above the estimate 50.2%, wrong 50.0%; right claims all close, wrong all far; wrong claims with the answer's digit count 53.7%.
  - **Equal step counts:** U1 4/4, U4 3/3, U5 4/4 (right/wrong).
  - **No number before its box:** the Unit 1 replay frames (Break apart, "6 ones × 4.") never hold the ones product, the carry or the tens product, except where the product equals the problem's own number (12 × 6 → 12; already accepted by the reviewer). Unit 4 "3 × 4 = ?" never holds the product (0 of every n × m); "3 × 4 = 12." never says Write or Keep (0). Clean-path leaks: only the same "fact equals the problem's own number" cases the reviewer accepted (for example 36 × 6 asks 6 × 6 = 36). The replay-leak counts left in `claims3.mjs` for 1-digit answers are "Step 1" and digits of n (false positives).
  - **Tests (`c3/tests.mjs`, 20,000 sittings each):** 0.00% repeated facts and 0.00% printed answers in all 5 Unit Tests and the Module Test; top answer in any slot at most 13.1%; every stack row n+1 boxes, every head question 1 box.
  - **Compare ways (`c3/cmp.mjs`):** 0 of 2,000 way-2 steps show a way-1 number (Units 2 and 3); the pick shows both; 0 notes with a digit.
  - **Grammar (`r3/check.mjs`):** 2,099,260 strings, 0 place-word agreement slips, 0 story questions with computation. (Its "long" list is whole-board text, as before; its SPEECH lines are fixed samples inside the script.)
  - **C3-04:** 0 of 20,000 Unit 1 claim draws have matching digits.
  - **Unit 3 star math unchanged:** no bucket or star code touched (`src/hooks/useModuleProgress.ts` unchanged); Stage A only = 3, Stage A + 2 clean Compare = 4, everything = 5.
- **Pass:** browser at 820×1180 with touch (temporary harness on vite port 5247, stopped and deleted). No page errors. Read-aloud was off in the harness, so the read text comes from the DOM. Screenshots in `screenshots/round-3/`:
  - Stage B answer row (C3-05): `u3-prac-stageB-tap-leading-focus-ones.png` (tapped the leading box, the cursor is in the ones box), `u3-prac-stageB-typing-moves-left.png` (typed "2030": 0, 3, 0, 2 right to left, 1 digit per box), `u3-test-q1-answer-row-focus.png` (Unit 3 Test: tap → ones box, then a digit → tens box).
  - C3-06: `u3-prac-stageB-miss-leading-neutral.png` (the leading box is in its hundreds green tint, with no mark; the other two are red).
  - C3-02: `u1-prac-claim-right-wrong-tap-replay-end.png`, `u1-prac-claim-wrong-wrong-tap-replay-end.png` (ends on "Step 1. Multiply the ones. 8 ones × 4."), `u4-prac-claim-wrong-tap-replay-end.png` (cloud "2 × 7 = ?").
  - C3-03: `u4-prac-claim-ones-fact-showme-end.png` (cloud "2 × 7 = 14", nothing written; card "2 × 7 = 14. The answer is 14.").
  - E3-39: `u5-prac-about-right-step4-last-digit.png` ("Type all of 4 × 9.").
  - E3-40 / E3-41: `u2-prac-lines-rewrite-ask-name-once.png`, `u1-check-q1-name-once.png` (the name is in the row only; the note is a DIV).
  - E3-42: `u2-prac-lines-rewrite-showme.png`, `u3-prac-stageA-showme.png`, `u4-prac-head-showme.png`.

## Noticed, not fixed
- The tinted answer boxes (place colors) look almost the same focused and not focused (`input.answer.qa:focus` keeps the same border and shadow), so on screen it is hard to see which box has the cursor. That is the shared box style, not this round's change.
- On iPad, a student who taps a middle box of an empty answer row is moved to the ones box. That is the agreed behavior ("start in the ones box"); a student who wants to type left to right can do it after typing the ones digit.
- The Unit 1 replay's first frame is "Break apart" (the lead-in), then "Step 1. Multiply the ones. 6 ones × 4." The lead-in rule (`leadIn`) adds it; it shows no later answer.
