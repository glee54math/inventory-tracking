# MG6 Place Value & Fluency to 1000: round 2 merged fix list (2026-12-05)

Round 2 found **0 Blocker and 0 Major** in both checks, so the review rounds stop here (no round 3 check).
This last fixer pass handles the round-2 Minors and one-line Polish items. Calls are **Claude's call (you were away)**.

Sources:
- `round-2-curriculum.md`: C2-01 to C2-07.
- `round-2-english.md`: 10 Minor and 7 Polish, E2-29 to E2-38 plus Polish.

## Fix
- **C2-01:** point both Unit 1 Check Q4 steps' Look here at the 196 example (`RoundingToNearestTen.tsx:167`, `:178`).
- **C2-02:** add pictures hide or relabel the top row's number once the blocks show the sum (`blocks.tsx:241`).
- **C2-03 (lead call: yes):** add `playOnMiss` to every remaining Practice Yes/No step: Jay, new ten/hundred, break a hundred, Ana. Two-button rule.
- **C2-04:** the zero-fact Show me plays from the result frame, so "Got it" isn't grey for about 45 s.
- **E2-30:** the take-away miss line names the place that is actually short ("Not enough tens? Break a hundred first.").
- **E2-29:** "☐ hundred" when the answer is 1. Grammar wins over hiding a hint (user decision 2026-11-18).
- **E2-31, E2-32:** the zero-addend hint and "60 has 6 tens" no longer state the answer.
- **E2-33:** "3 times" as occasions → "do it 3 times" is out. Use the checker's text.
- **E2-34:** split equation-as-subject lines ("6 × 7 = 42. That is a times fact.").
- **E2-35:** "1 ten stays."; and reword "No tens to take away. That is enough." per the checker.
- **E2-36:** the "Take away and check" tab ends with "That is the start number again. So 273 is right."
- **E2-37:** "16 tens make 1 new hundred and 6 tens" (same form as the E1-12 fix).
- **Polish:** C2-06, C2-07 and the E2 Polish items, one-line changes only.

## Don't fix (lead handles)
- **E2-38 and C2-05:** shared engine items (`shared/engine/StepProblem.tsx` wrong-choice line; no red ✗ on Practice wrong taps for grade 3+). These go on the rule page as questions; don't edit the shared engine.
- **E1-18, E1-27:** the titles wait for Mr. Lee.

## Verification
Report the following in `round-2-fixes.md`:
- tsc 0 errors, eslint 0 errors, vite build, english-check;
- brute force (Tests 0 repeats; Yes/No 40–60%; no answer before it is asked; `speakableText` has no "question mark" or raw ×);
- screenshots `screenshots/r2f-*.png` (keep them): Unit 1 Check Q4 Look here; an add picture end state; a Jay wrong tap after the show-it.
