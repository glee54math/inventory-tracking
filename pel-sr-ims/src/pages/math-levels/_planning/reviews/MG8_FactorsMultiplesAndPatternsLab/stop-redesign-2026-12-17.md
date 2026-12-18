# MG8 Factors: the stop redesign (2026-12-16/17)

**Why:** Mr. Lee's own test of the 60 board. The ✓ / ✗ / 🛑 board marked true lines wrong: 8 ✗, 9 ✗ and 10 × 6 = 60 are all true, but the board wanted 🛑 at 8. "The difference between 'not a factor' and stop feels arbitrary." A student who doesn't know the design rule is told that 10 × 6 = 60 is wrong.

**Mockups:** `stop-mockup/` (Idea 1: stop at a pair you already have; Idea 2: the two ends meet on a number line) and `stop-mockup-v2/` (the combined board). Answers are in each folder's `answers.json`.

## Decisions (Mr. Lee)
| # | Question | Answer |
|---|---|---|
| v1 Q2 | Who notices the repeated pair? | The student. |
| v1 Q3 | Number line for primes? | No number line in Practice; Explore only. Students type the factors in order; nothing is filled in for them; boxes grow (2, then one more at a time, max = factors + a few); "Leave extra boxes blank." and a glowing Check once the boxes hold every factor. Stop in the middle (Idea 2) without the rainbow. |
| v1 Q4 | The division on a ✗ line | Shown by the board after Check ("60 ÷ 7 = 8 R 4"). |
| v1 Q5 | A stop question on Tests | Add it to the Unit 2 Test and the Module Test. |
| v2 Q1 | Who ends the board? | The student taps "I found them all ✋". A student who knows they found the last pair (60: 6 × 10) need not cross out 7, 8, 9. |
| v2 Q2 | Does going past the stop cost the star? | No. Only a too-early ✋ costs it. "A student should be able to stop at the last factor pair." |
| v2 Q3 | Tip wording | "Leave extra boxes blank." |
| v2 Q4 | The Test question | Looks right; 4 to 6 versions (Yes and No). |
| Follow-up | 94: the last pair is Try 2 | Allow ✋ there; the board just ends (nothing more shown). |
| Follow-up | Past the stop | The board ends itself on the first turned-around pair (60: 10 × 6), or 3 lines past the stop. |

## What was built
- `FactorsMultiplesAndPatternsLab/listBoard.tsx`: the board (Check, Practice, Test), `listStep` (Practice, `selfHelp`), `listTestStep` (graded by `gradeList`), `FactorListCheck` (the Explore Check), `STOP_VERSIONS` + `stopReasons` (8 versions, 4 Yes and 4 No).
- Unit 2: Check question 2 (20), Practice "Factor pairs" (one board, no picture), "Did Maya find them all?" draws "Does Maya need to try 5?" 1 time in 3, Key Idea and goal reworded. Unit 2 Test: the whole list is the new board; `stopQ` replaces the 2nd count question. Module Test: `stopQ` replaces the other-factor question (still 5 per unit, 20 in all).
- Unit 3: Practice "Prime or composite?" list draws use the same board; "So is n prime or composite?" is on the board.
  - Follow-up (Mr. Lee 2026-12-17, after commit 698e15d): the prime board starts at Try 1 (1 × n) and uses the same "I found them all ✋". A prime may be called any time after Try 1 (rewards knowing a prime; no forced walk to the stop). A composite ends on its first factor besides 1; ✋ before that is "Not yet". Instructions: "Is 43 prime? Start with 1. Try 1, 2, 3 and so on, one line at a time." / "Tap check ✓ or cross ✗ on each line. On a check ✓ line, type the other number. When you have every pair, tap I found them all." End message no longer says "No factor besides 1 and n". Explore pictures, the Yes/No draws and the Unit 3 stop questions still use the list from 2 (not changed).
- Explore pictures (`fmScenes.tsx` `listLineText`): ✗ lines show the division; the last line says "7 was already tried. We have every pair." with no 🛑.
- Removed from `fmKit.tsx`: `buildList`, the old `listTestStep`, `stopNote`, `AFTER_STOP`, the 🛑 sign arrays.
- Shared: `CustomStep.selfHelp` (engine: no feedback line, automatic hint or whole-step Show me for that step; misses still counted), `.btn.nudge-glow` (lab-base.css).

## Checked
- Type-check and lint clean.
- Grading (`gradeList`), 11 cases: right at the last pair (60 after 6, 94 after 2), at the stop, past it (10 × 6); wrong when too early, a wrong sign, a wrong count, a gap or a wrong order in the factors, or not ended. The 8 stop-question versions are each right for their answer.
- Headless runs on the real lab (1180 × 820 and 820 × 1180): Practice lists (46, 78, 90 to the last pair; 96 and 25 and 38 past the stop), the Unit 3 list (primes 83, 19, 13; composites 57, 77, 92), the Unit 2 Check (miss → hint + Look here, 2nd miss → Show me, praise), the Module Test board (no tip, boxes grow, Done) and "Does Maya need to try 6?".

## Not done / open
- This change has not been through a review round (curriculum + English checkers).
- The Explore number line (Idea 2) is allowed but not built.
- The step meter: a list problem is now one step.
