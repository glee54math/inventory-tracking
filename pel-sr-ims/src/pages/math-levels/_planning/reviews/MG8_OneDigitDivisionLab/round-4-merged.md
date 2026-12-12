# MG8 Dividing Bigger Numbers: round 4 = Mr. Lee's answers on rules-mockup (2026-12-12)

Source: `rules-mockup/answers.json` (saved 2026-12-12). All items are Fix (his decisions).

| ID | His answer | Change |
|---|---|---|
| Q1 | (a) | Unit 4: "Lee picks 4 × 30 = 120. Does 120 fit in 136?"; captions "Pick 4 × 30 = 120."; keep "Pick some groups of 4." Same in Practice, Check, Test, Watch. |
| Q2 | keep | "the biggest tens number that fits" stays. |
| Q3 | words | R only in bare equations; story answers in words (as now). |
| Q4 + S-1 + lists #4 | see note | **Unit 5 uses the shared long-division ladder** (`shared/diagrams/DivisionLadder.tsx`, `ManualDivisionLadder`) "since it will be re-used" (MG9, MG11). Classic layout: no box over a leading digit that doesn't share (196 ÷ 5: no box over the 1). After typing 3 over the 9 the student writes 15 under the 19, then the subtraction, and so on: every product and subtraction is written, and **the app marks each input box right/wrong** (on Check, per box; a wrong box is a miss reported to the engine, so a guessed solve is not clean — fixes the old "guess until it sticks" bug). Keep Stage A (step names beside rows) / Stage B (ladder only) and the help ladder on top of it. Make shared changes opt-in or verify MG9 Two-Digit Division and MG11 decimal division still work (screenshots). The lab-local `BracketBoard` is then unused (keep the file; don't delete old tools). |
| S-1 | change | **Tests show no work boxes, only answer boxes**: the quotient, plus an R box only if R ≠ 0. Applies to Unit 5 Test and Module Test bracket questions (reverses round 1's C1-21 fix). |
| Q5 | classic | Top boxes only over the digits that get an answer (reverses L9). |
| L7 + lists | change | **Never write a remainder of 0 anywhere** in the lab: 972 ÷ 3 = 324, never "324 R 0", "with 0 left over" as a written answer, or an R box when the remainder is 0 (Practice, Check, Tests, Watch, wrap-ups, explains). Saying "Nothing is left over." / "0 left over" in an explanation is fine. A problem with no remainder simply has no R box (he accepts that this hints; it's self-correction). Unit 1 lines at 0: the What-is-left step may still show "45 − 45 = 0", then the Answer line is just "45 ÷ 5 = ☐". Per-place share lines in Units 2–3 ("7 tens ÷ 3 = 2 tens with 1 ten left over") are not final answers; leave them. Ben's no-0 claim pool (L7) stays. |
| L1–L3, L4, L8, L11, L12, E-R | keep | no change. |
| E-B | no answer | keep "Name the bracket". |
| lists 1–3 | "Don't worry" | no change for "10 + 0 = 10 ones", the 0.5–3.6% same-number pictures, the read-aloud bar. |

Rule files (lead): strand rule "A written-method Test gives the work boxes" → replaced by his rule; grade-4 "R for remainder" += never R 0. Memory: feedback_division_answers.md.
