# MG2 Unit 7 "Adding Ones to a Number": merged fix list, round 2

- **Lab:** MG2 (shown as "Add, Take Away, and Make 10"), Unit 7 only. **Round:** 2 (re-review) · **Date:** 2026-11-29 · **Grade:** 1 (K–1).
- **Inputs:** `u7-round-2-curriculum.md` (Blocker 0 · Major 1 · Minor 3 · Polish 1; round 1: 18 Fixed, 2 Fixed with a new problem, 0 Not fixed), `u7-round-2-english.md` (Blocker 0 · Major 1 · Minor 3 · Polish 8; round 1: 10 Fixed, 1 Fixed with a new problem, 0 Not fixed).
- **Decisions:** 13 Fix · 0 Skip · 1 Ask user (answered).

## User decision (2026-11-29)

- **Key Idea (C2-02 + E2-03):** "Keep the bigger number whole. Fill its ten if you can. Then add the rest." Use the same line under the Fill the ten Explore tab. (Second line unchanged: "Or add the ones first. 10 ones make a new ten.")

## Fix list

| ID(s) | Sev | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| C2-01 + E2-01 + E2-02 | Major | `AddingTwoDigitOneDigit.tsx:419`; `BaseTenBlocks.tsx:429, :497, :899` | Land on a ten, Fill the ten: "36 + 4 = 40" is on screen (done line, strip, caption) before "So 36 + 4 = ?"; "4 is 4 and how many more?" (answer 0) is odd | Fix | **Step 1 prompt unchanged** ("How many more does 36 need to make 40?") — same words in every bucket, so the prompt never reveals the bucket (curriculum decides; English's "fill the ten" rewrite for this bucket alone is not used). When `rest === 0`: (1) step 1 done line "36 needs 4 more."; (2) the `filled` scene has `strips: 0` and caption "10!", strip 1 shows only at `end`; (3) step 2 prompt "How many of the 4 are left?" (answer 0), hint "36 needs 4. Do all 4 go in?", Show me ends "0 are left.". Add a simulation check: for every bucket × way, no prompt, done line, strip or caption shows the total before the last step (target 0 of all problems). |
| E2-04 | Minor | Fill the ten, no new ten | Done line "86 + 4 = 90." then "So 86 + 2 = ?" shows a sum that isn't this problem; 90 typed gets no named message | Fix | When the added number can't fill the ten: done line "86 needs 4 more. 2 is not enough." and a named message for typing the ten-up number: "The ten is not full. The tens stay the same." |
| C2-03 | Minor | `BaseTenBlocks.tsx:977, :992`; `:642` | Challenge "Adding 9": the ✕ lands on the kept number's green cube; 9 is never shown | Fix | Draw the +10 as 10 stacked orange cubes; "Take 1 back" fades the top orange cube with ✕ and shows a small orange "9" under the rest; green 45 untouched. Step 2 hint "Take 1 cube off the new ten." |
| C2-04 | Minor | `CountingOnAndBackTest.tsx:77` (Unit 1) | ~0.6% Module Test sittings repeat a Unit 1 and Unit 5 fact | Fix | Unit 1's small-number-first typed item: big 10–15, small 5 to (20 − big) (e.g. "6 + 13"). Re-run 100,000 Module Test sittings: 0 repeats. |
| C2-05 + E2-05 | Polish | `BaseTenBlocks.tsx:522`; `AddingTwoDigitOneDigit.tsx:512` | Ones first, land on a ten: "40 and 0 is 40" | Fix | When ones left are 0: "4 tens and 0 ones is 40." (caption and Show me), same as Fill the ten. |
| E2-06 | Polish | caption vs hint | "2 from the 5" vs "2 of the 5" | Fix | "of" everywhere. |
| E2-07 | Polish | CFU Q5 | "2" twice for different things | Fix | "2 of the 4 fill the ten." |
| E2-08 | Polish | Fill the ten step 1 mistake message | "That is the ones." | Fix | "24 has 4 ones. Count the empty boxes." (real numbers) |
| E2-09 | Polish | step 3 mistake messages | "That is the ten." / "after 60" | Fix | "That is 60." / "to 60" (real numbers). |
| E2-10 | Polish | smallFirst explain | "Start with 65" after "Which number do you keep whole?" | Fix | "Keep 65 whole." |
| E2-11 | Polish | shell home line | "make ten" vs the name's "Make 10" | Fix | "Count on, make 10, solve stories, and learn what = means. Then add ones to a number like 38." |
| E2-12 | Polish | `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md` | Rows to follow these fixes | Fix | Update the Unit 7 rows (Key Idea, "How many of the 4 are left?", "N needs M more. K is not enough.", Challenge hint, "4 tens and 0 ones"). |
| C2-02 + E2-03 | Minor | Key Idea `:660`, Explore `:272` | "Fill its ten" not true for 34 + 5; "big" vs "bigger" | Fix (user) | See user decision. |

## Out of scope, noted

- "You've mastered" still in the MK1, MG3 and MG4 shells (not this lab).
- With sound off, the "Pick a way" re-prompt gives no cue; the two buttons are the only tap targets (curriculum judged it clear enough for K–1).
- ~2% of prompts coincidentally contain their own answer as a number (e.g. "8 is 4 and how many more?" → 4); not a leak of the final answer.

## Proposed rule and guideline changes (wait for Stage 6)

6. A finished step's line, strip or caption must not show the problem's final answer before the last step, in any bucket or way; check with the generator simulation (MG2 Unit 7 round 2; all grades).
7. When the student picks a way, every bucket uses the same prompt words for the same step (MG2 Unit 7 round 2; all grades).
