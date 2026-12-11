# MG7 Multiplying Bigger Numbers: round 2 merged fix list

Sources: `round-2-curriculum.md` (C2-xx) and `round-2-english.md` (E2-xx). Details and file:line are in those reports. Counts after merging: Blocker 0 · Major 5 · Minor 12 · Polish 10 · Ask user 0.

## Major (fix all)
| # | Finding | Source | Fix direction |
|---|---|---|---|
| M1 | The carry note on Rewrite lines ("No carry." / "The ten is the carry.") shows from the start, on Tests too, and is spoken with the line. It gives away the carry box. | C2-04 + E2-25 | Mr. Lee's template has a step note on the Rewrite line, so keep a note, but **neutral before the line is checked**: the same words for every problem, no number, correct grammar, e.g. "(The tens box is the carry.)" / "(The hundreds box is the carry.)". After the line is checked right, it may switch to the specific note ("The 2 tens are the carry." / "No carry."). Tests show only the neutral note. The voice reads only what is on screen. |
| M2 | The step meter tells Yes from No. A right claim has 3 steps and a wrong one has 4 (Unit 1 "Is it right?", Unit 5 "Is it about right?"). | C2-02 | Right and wrong claims get the same number of steps. Give a right claim an equal-length follow-up that still asks for real work and never the claim's printed number. Check every claim type in Units 1, 4 and 5, Tests and the Module Test. |
| M3 | Unit 1: after a right "No", the note says "Ali forgot to add the carry: 2 tens.", and the next box is "Carry ☐ tens". | C2-01 | Don't state the carry before its box. Say "Ali forgot to add the carry." with no number. |
| M4 | Unit 3 Compare ways: while the student does way 2 (stack), the box way's part products stay on screen, so the stacked answer is just their sum. | C2-03 | Hide all of way 1's numbers (parts and total) while way 2 is worked. Show them side by side again for the pick. Do the same in Unit 2 (C2-06): the written steps must not be copyable from the box. |
| M5 | (counted in M1) | | |

## Minor (fix)
- **C2-05:** Unit 4, right claims: the replay says the "keep" answer just before it is asked. Unit 1's tens total is always the claim minus its ones digit. Reorder or change the follow-up so the answer isn't said or printed first.
- **C2-07:** balance wrong "about right" claims, about half above the estimate and half below, the same for right claims.
- **C2-08:** the answer rows give away the answer's size.
  - Stack answer rows: always one more box than the top number's digits, even on Tests. The leading box may stay empty, or take 0 if the engine needs it.
  - In Your Head: one answer box for the whole number, not one box per digit.
- **C2-09:** tag `rewriteQ` in `mbTest.tsx` so no Unit 1 Test question prints another question's answer.
- **C2-10:** the Stage B lock note must say the solves have to be in Mixed (or wherever they count).
- **C2-11:** 407 × 6, the 0-tens Look here: don't say the answer. Fix "That part is empty" on the add-the-carry line.
- **C2-12:** Unit 1 Check Q3 says "with the box" but shows no box until a miss. Show the box from the start.
- **C2-13:** two Show me pictures are single still frames that don't show the step (Unit 4 Q4 follow-up, Unit 5 Practice n × m). Give them step frames. Point Unit 5 Q2's last Look here at multiplying (the E2 out-of-lane note agrees).
- **E2 out-of-lane:**
  - About 30% of Unit 5 problems round to the nearest hundred, but the Watch only shows rounding to the nearest ten. Either add a hundreds example to the Watch or keep rounding to tens.
  - The Look here for Unit 2's Rewrite-the-tens line still talks about the ones.
- **E2-26:** "15 is 1 ten and 5 ones. Keep the tens." should be "Keep the ten." Also fix "Keep only the tens." and "Carry only the tens." when it is 1.
- **E2-27:** add the missing period before "Now type it."
- **E2-28:** Show me repeats the same text 2–3 times, and the Stage A stack ends "The answer is 2, 4." Use distinct parts and write the full number.
- **E2-29:** remove "estimate" from the spoken Look here, or add it to the vocabulary if it is taught.

## Polish (apply)
E2-30 … E2-37 (pronoun "he" → name or "they"/rephrase; "That is the ones that are left"; "Carry the 0" vs "Carry 0"; "carries" when there is one; "Is it about right?" wording; no equation tacked onto a reason; "0 + 3 = 3 tens" wording; "The small 4 keeps the tens I carried"), plus the C2 polish items.

## Decided without asking
- **M1:** Mr. Lee's own template puts a note on the Rewrite line, so a neutral note keeps his design without giving the answer away.
- **C2-08:** the stack keeps digit boxes because the written form uses them, and a fixed number of boxes hides the answer's size. In Your Head uses one box, like its Test (decision 6A).
