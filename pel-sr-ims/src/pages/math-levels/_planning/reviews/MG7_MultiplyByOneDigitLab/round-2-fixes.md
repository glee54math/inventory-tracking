# MG7 Multiplying Bigger Numbers: round 2 fixes

Fixer: general-purpose agent following `.claude/agents/math-lab-fixer.md`, 2026-12-11.
Input: `round-2-merged.md` (M1–M4, Minors, Polish), `round-2-curriculum.md` (C2-xx), `round-2-english.md` (E2-xx).
Not committed.

## Summary
- Major: 4 of 4 fixed (M1–M4; M5 was counted in M1).
- Minor: 12 of 12 fixed (C2-05 … C2-13, the two E2 out-of-lane notes, E2-26 … E2-29).
- Polish: 10 of 10 applied (E2-30 … E2-37, C2-14). C2-15 needed no change, as the reviewer said.
- Needs decision: 0. Skipped: 0.
- Shared code: two additive fields (`WrittenLine.doneNote`, `BoardCell.blankOk`), logged in `SHARED_FIXES_LOG.md`. No other lab uses boards, so nothing else changes.
- All round-1 guarantees still hold (see Verification): place-word grammar, claims right 50%, follow-ups never ask the claim's number, no Test repeats or leaks, Unit 3 star math (Stage A only = 3), Watch ≠ Check numbers, the Compare pick and reason never graded.

## Items
Paths are under `src/pages/math-levels/MG7/MultiplyByOneDigitLab/` unless they start with `shared/` or `MG7/`.

| ID | Status | Change | file:line |
|---|---|---|---|
| M1 (C2-04, E2-25) | Fixed | A Rewrite line's note is neutral while it is asked, on later lines and on Tests: "Any tens you make are the carry." ("Any hundreds …", "Any thousands …"), the same words on every problem, no number. Once the line is checked right it switches to its own note ("No carry." / "The ten is the carry." / "The tens are the carry."). The voice reads the current line, so it only says the neutral note. I used "you make" instead of the merged list's "(The tens box is the carry.)", because in this lab "the box" means the area model (the English report: ☐ is never called "the box"). | `mbLogic.ts` (`carryWait`); `mbKit.tsx` (`writtenLines` note/doneNote); `shared/components/StepLines.tsx` (`WrittenLine.doneNote`, `LinesBoard`) |
| M2 (C2-02) | Fixed | A right and a wrong claim now have the same number of steps. Unit 1: 4 either way (Yes/No, the ones product, the carry, then n × m or the tens × m). Unit 4: 3 either way (Yes/No, the ones fact, then "Keep ☐" or n × m). Unit 5: 4 either way (round, estimate, Yes/No, then n × m or "Check the ones of Ben's answer: 2 × 7 = ☐"). No step asks the claim's number. The Tests and the Module Test already had 2 parts for every claim. | `units/BreakApartTwoDigit.tsx` (`mistakeProblem`); `units/InYourHead.tsx` (`mistakeProblem`); `units/StoriesAboutRight.tsx` (`aboutProblem`) |
| M3 (C2-01) | Fixed | The Unit 1 Practice explain after "No" is "Right! Ali forgot to add the carry." (no number). The show-it no longer says the ones product either. The Check Q4 praise is the same sentence (E2-30). | `units/BreakApartTwoDigit.tsx` (`mistakeProblem`, Check Q4) |
| M4 (C2-03, C2-06) | Fixed | Compare ways Practice: every way-1 box (parts, sum line, total) shows "✓" while way 2 is worked; both ways show again at the pick. The Explore preview does the same: way 1 is hidden (kept mounted, with a ✓ by its name) while way 2 is open. The Unit 3 star claim still holds: the 4th star needs a real stack with the carry in your head. | `checks.tsx` (`compareProblem`); `mbKit.tsx` (`CompareWays`) |
| C2-05 | Fixed | Unit 4: the Yes/No show-it stops at "Start at the ones: 3 × 4." and adds "Sam kept the rest and added it." / "…wrote the parts side by side." The keep step no longer prints "3 × 4 = 12. Write 2."; the student types 12 in the step before. Unit 1: the right-claim last step asks tens × m (before the carry), which the claim doesn't print. | `units/InYourHead.tsx`; `units/BreakApartTwoDigit.tsx` |
| C2-07 | Fixed | Right and wrong "about right" claims are above the estimate half the time each (measured: 49–51% both). Lower wrong claims are same-digit slips (364 → 164), a far forgot-the-carry answer, or "multiplied only the ones" (52 × 7 → 64). Wrong claims have the answer's digit count about 64% of the time. | `mbLogic.ts` (`farClaims`, `drawAbout`) |
| C2-08 | Fixed | Stack and in-your-head answer rows always have one more box than the top number's digits, on Practice, Checks and Tests; the leading box may stay empty (counts as 0). The Unit 4 Test (and the Module Test's head questions) use one 5-digit box for the whole number (6A). The in-your-head picture's answer slots follow the same rule. | `mbKit.tsx` (`answerCells`, `StackBoard`, `HeadBoard one`); `mbTest.tsx` (`stackQ`, `headQ`); `diagrams/mbScenes.tsx` (`headFrames`); shared `BoardCell.blankOk` |
| C2-09 | Fixed | `rewriteQ` is tagged, so the no-repeat check sees its printed total. Unit 1 Test printed-answer rate: 1.3% → 0%. | `mbTest.tsx` (`rewriteQ`) |
| C2-10 | Fixed | Lock note: "First solve **Carry written** problems in **Mixed**, with no help." | `MG7/MG7_MultiplyByOneDigitLab.tsx:367` |
| C2-11 | Fixed | 407 × 6: LOOK.zero is only on the tens Multiply line and says "Look here. The tens part is empty: there are 0 tens." The Add-the-carry line goes to LOOK.tens. | `units/BreakApartThreeDigit.tsx` (LOOK, Check Q3) |
| C2-12 | Fixed | Check Q3 shows the box from the start: "30" and "?" on top, 5 on the side (a new first frame of `boxFrames`, `blankOnes`). The 8 appears after a miss. | `diagrams/mbScenes.tsx` (`boxFrames`); `units/BreakApartTwoDigit.tsx` (Check Q3) |
| C2-13 | Fixed | Unit 4 Q4 follow-up Show me plays the tens step to the end (place 1 → end). Unit 5 Practice last step: Show me multiplies on a place mat (`matFrames`). Unit 5 Check Q2's last Look here points at a new Watch, "36 × 7 on a place mat" (Watch number, not a Check number). | `units/InYourHead.tsx`; `units/StoriesAboutRight.tsx` (LOOK.mult, Watch, `aboutProblem`) |
| E2 out-of-lane: hundreds rounding | Fixed (rounding to tens only) | "About right" draws and the Unit 5 Test's rounding question use 2-digit numbers, rounded to the nearest ten, which the Watch shows. Stories still draw 3-digit numbers (no rounding there). | `mbLogic.ts` (`drawAboutPair`, `drawAbout`); `units/StoriesAboutRightTest.tsx` (`roundQ`) |
| E2 out-of-lane: Rewrite-the-tens Look here | Fixed | New LOOK.rewriteTens ("10 tens make 1 hundred. Carry the hundreds.") with its own Watch spot. | `units/BreakApartThreeDigit.tsx` |
| E2-26 | Fixed | "Keep the ten." / "Keep only the ten." / "Carry only the ten." when it is 1. | `units/InYourHead.tsx`; `units/BreakApartTwoDigit.tsx` |
| E2-27 | Fixed | BoardCheck Show me line ends with a period: "Watch: 3 ones × 3 = 9 ones. Now type it." | `mbKit.tsx` (`lineShow`); `checks.tsx`; `units/BreakApartTwoDigit.tsx` |
| E2-28 | Fixed | Show me cards say each thing once. Lines: "Here's how: [the done note, if any] The answer is 9 tens × 5 = 45 tens." Box: "200 × 4 = 800. The answer is 800." Stack/head place steps: "7 × 6 = 42. Write the 2. Carry the 4. The answer is 2, carry 4." Last place: "The answer is 28." | `mbKit.tsx` (`lineSteps`); `checks.tsx` (`boxSteps`, `stackProblem`, `headProblem`, `placeAnswer`) |
| E2-29 | Fixed | "Look here. 2142 is far from 280. It is not about right." | `units/StoriesAboutRight.tsx` (LOOK.far) |
| E2-30 | Fixed | See M3. | `units/BreakApartTwoDigit.tsx` |
| E2-31 | Fixed | "That is what is left in the ones. How many tens?" | `units/BreakApartTwoDigit.tsx` |
| E2-32 | Fixed | "Write the 3. Carry 0." when nothing carries. | `checks.tsx` (`writeShow`) |
| E2-33 | Fixed | "Keep the carry in your head." / "The carry is on top now." when there is one carry; "carries" otherwise (Stage B, Unit 3 Compare, StackCheck). | `checks.tsx` (`keepCarries`, `stageBHint`) |
| E2-34 | Fixed | "Ben says 36 × 7 = 2142. Is it about right?" | `diagrams/mbScenes.tsx` (`roundFrames`) |
| E2-35 | Fixed | "8 × 6 = 48. Carry the 4 tens." | `units/StoriesAboutRight.tsx` (Check Q1) |
| E2-36 | Fixed | "Watch: 0 tens × 5 = 0 tens. 0 tens + 3 tens = 3 tens." | `units/StackIt.tsx` (Check Q3) |
| E2-37 | Fixed | "The small 4 is the 4 tens I carried." | `units/StackIt.tsx` (`u3Ways`) |
| C2-14 | Fixed | Check Q4 follow-up: the carried "2 tens" is violet, the 26's "2 tens" stays blue. | `units/BreakApartTwoDigit.tsx` |
| C2-15 | No change | The reviewer listed it so it isn't re-flagged. | — |

## Changed files
- **(shared)** `src/pages/math-levels/shared/components/StepLines.tsx`: `WrittenLine.doneNote`; `BoardCheck` handles `blankOk`. Only this lab uses it.
- **(shared)** `src/pages/math-levels/shared/engine/types.ts`: `BoardCell.blankOk`.
- **(shared)** `src/pages/math-levels/shared/engine/StepProblem.tsx`: cells grading, `cellsFilled`, board marks, `CellBox` handle `blankOk`. Only boards set it (only this lab).
- **(shared)** `src/pages/math-levels/shared/engine/UnitTest.tsx`: `partFilled` skips `blankOk` boxes.
- `src/pages/math-levels/MG7/MG7_MultiplyByOneDigitLab.tsx` (lock note)
- `src/pages/math-levels/MG7/MultiplyByOneDigitLab/`: `mbLogic.ts`, `mbKit.tsx`, `checks.tsx`, `mbTest.tsx`, `diagrams/mbScenes.tsx`, `units/BreakApartTwoDigit.tsx`, `units/BreakApartThreeDigit.tsx`, `units/StackIt.tsx`, `units/InYourHead.tsx`, `units/StoriesAboutRight.tsx`, `units/StoriesAboutRightTest.tsx`
- Docs: `_planning/Grade-3/MultiplyByOneDigitLab/plan.md`, `_planning/Grade-3/MultiplyByOneDigitLab/vocabulary.md`, `_planning/reviews/SHARED_FIXES_LOG.md`, `_planning/reviews/LAB_STATUS.md`
- Glossary: `src/pages/admin-glossary/glossaryData.ts` (Compare ways, Stage A/B, in your head)

## New or rewritten student text
- Rewrite-line note (asked / Tests): "Any tens you make are the carry." · "Any hundreds you make are the carry." · "Any thousands you make are the carry."
- Unit 1 Practice "Is it right?":
  - explain: "Yes! n × m = claim." / "Right! Ali forgot to add the carry."
  - show-it: "Check the ones: 6 ones × 4. That makes a carry. Ali added it." / "…Ali did not add it."
  - "Multiply the ones: 6 ones × 4 = ☐ ones" (hint "Use the times fact 6 × 4.")
  - "24 ones. Carry ☐ tens" (or "☐ ten"); reasons "That is what is left in the ones. How many tens?" / "Rewrite it as tens and ones. Carry only the ten(s)."
  - right claim: "Multiply the tens: 2 tens × 4 = ☐ tens"; explain "2 tens × 4 = 8 tens. Add the carry: 10 tens. Ali is right."; reason "Just multiply here. The carry comes next."
  - wrong claim hint: "Multiply the tens: 2 tens × 4. Add the carry. Then combine with the ones."
- Unit 1 Check Q3 picture caption: "38 × 5 with the box. 5 on the side. Break 38 apart to fill in the top." Q4 praise: "Right! Ali forgot to add the carry."
- Unit 2: "Look here. The tens part is empty: there are 0 tens." · "Look here. 10 tens make 1 hundred. Carry the hundreds."
- Unit 3: "Keep the carry in your head." · "The carry is on top now." · "Write the 3. Carry 0." · "Watch: 0 tens × 5 = 0 tens. 0 tens + 3 tens = 3 tens." · "The small 4 is the 4 tens I carried."
- Unit 3 lock note: "… First solve **Carry written** problems in **Mixed**, with no help. …"
- Unit 4 Practice "Is it right?": show-it "Start at the ones: 3 × 4. Sam kept the rest and added it." / "…Sam wrote the parts side by side."; "Start at the ones: 3 × 4 = ☐"; "Write one digit. Keep ☐ in your head." (hint "12 is 1 ten and 2 ones. Keep the ten."; reasons "You write the 2. Keep the rest." / "Keep only the ten."); explain "Write 2. Keep 1."
- Unit 5: "Check the ones of Ben's answer: 7 × 9 = ☐" (explain "7 × 9 = 63. 603 ends in 3 too."); "Look here. 2142 is far from 280. It is not about right."; "Look here. Start at the ones. Carry to the next place."; Watch "36 × 7 on a place mat"; "Ben says 36 × 7 = 2142. Is it about right?"; "8 × 6 = 48. Carry the 4 tens."
- Show me answers: "2, carry 4" / "2, keep 4" (a place's answer), the whole number for the last place and for Stage B.

## Verification
- **Pass:** `npx tsc --noEmit -p tsconfig.app.json` clean (also after the harness was deleted).
- **Pass:** ESLint on every touched file: 0 errors (52 warnings, the usual react-refresh ones).
- **Pass:** `npx vite build` clean, no new warnings.
- **Pass:** Test/unit imports unchanged (Tests import only `mbTest`/`mbKit`/`mbLogic`; no `placeWords` in Test files).
- **Pass:** English check (`--grade 3`): 359 strings, 0% over 15 words; the same 5 flags as round 1 (all on purpose).
- **Pass:** generator scripts (esbuild bundle of the real code, scratchpad `f2/fix.mjs`, `f2/sim.mjs`, `f2/tests.mjs`), 0 errors:
  - 143,400 written lines: neutral note never has a number and is one of the 3 sentences; done notes, labels and lines agree in number everywhere.
  - Answer cells: always digits + 1 boxes, the value is right, only the leading box is `blankOk`.
  - Claims, 20,000 draws each: right 50.0–50.9%. Steps: U1 4/4, U4 3/3, U5 4/4 for right/wrong. No step asks the claim's number. No Yes/No explain or show-it prints the next box's answer (U1 wrong explain: 0% with a number, was 100%).
  - About right: above the estimate, right 49–51%, wrong 50%; wrong same digit count 64%; right claims all within 25%, wrong ones all more than 50% off; 0 three-digit draws.
  - Compare: while way 2 is open, 0 way-1 boxes are drawn (all ✓); at the pick all are back.
  - Tests, 10,000 sittings each: 0% repeated facts, 0% printed answers in every Test and the Module Test (Unit 1 was 1.3%); follow-up = claim 0 times; claim slots 49.4–50.6% right.
  - Unit 3 stars (shared formula): Stage A only 3, Stage A + Compare 4, everything 5 (unchanged).
- **Pass:** browser at 820×1180 with touch (temporary harness, vite on port 5219, stopped and deleted). Help ladder walked on Unit 2 written steps: wrong ("Use the tens digit of 195."), wrong, Show me ("Here's how: The answer is 9 tens × 5 = 45 tens."), Got it, finish, "Try one like it" shown. No page errors. The voice was off in the harness (nothing spoken); the read text was taken from the DOM. Screenshots in `screenshots/round-2/`:
  - Written steps: `u2-prac-lines-ask-neutral-note.png`, `u2-prac-lines-rewrite-done-note.png`, `u2-prac-lines-showme.png`, `u2-prac-lines-finished-try-one-like-it.png`
  - Tests: `u1-test-q1.png` (neutral notes), `u3-test-q1.png` (3 boxes for 85 × 7), `u4-test-q1.png` (one box), `module-test-q1.png`, `module-test-stack.png` (4 boxes for 749 × 8), `module-test-head.png`
  - Stack: `u3-prac-stageA-ask.png`, `u3-prac-stageB-ask.png`
  - Compare ways: `u2-prac-compare-way2-way1-hidden.png`, `u2-prac-compare-pick-both-shown.png`, `u3-prac-compare-way2-way1-hidden.png`, `u3-prac-compare-pick-both-shown.png`
  - Claims: `u1-prac-claim-right-after-tap.png`, `u1-prac-claim-wrong-after-tap.png`, `u4-prac-claim-right-step3.png`, `u4-prac-claim-wrong-step3.png`, `u5-prac-about-right-last-step-showme.png`, `u5-prac-about-wrong-last-step-showme.png` (step meter 4 / 3 / 4 for both kinds)
  - `u1-check-q3-box-from-start.png` (30 and ? on top), `u5-explore-watch-mat.png` (the place-mat Watch is a 2nd tab beside the pair, as in Unit 2)

## Noticed, not fixed
- Unit 4 Practice right claim: the ones-fact step's Show me plays the "write 2, keep 1" frame, so after two misses it shows the next step's answer. Show me makes the problem not clean, so this is minor; a fix would need a head frame with the product only.
- Unit 2 Practice written steps: the place-mat picture shows the "+2" carry chip while Step 3 is asked (it follows the last done line). Same as round 1.
- The Unit 1 Check Q3 picture's hidden part products (150, 40) are in the DOM text of the scene (hidden pieces), as in every scene picture; they are not visible or spoken.
- Focus on a Stage B / Test stack row goes to the leftmost (leading) box; a student who types the whole number there gets it wrong. The boxes are one digit each, as before.
