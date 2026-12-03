# MG5 Place Value to 1000: round 2 merged fix list (2026-12-03)

- Inputs: `round-2-curriculum.md` (0 B · 1 M · 6 Mi · 3 P; round 1: 33 fixed, 2 partly, 0 not fixed, 2 caused new issues), `round-2-english.md` (0 B · 2 M · 5 Mi · 4 P; round 1: 24 fixed, 1 caused a new issue, 1 not fixed = E1-03, deferred to shared KCheck).
- Mr. Lee away; [away] = decided for him. Same constraints (no MG2, no shared files, no Even/Odd files, no docs/rules).
- Totals: Fix 20 · Skip 3. Majors 3 (all Fix) → round 3 will run.

| ID(s) | Sev | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| C2-19 | Major | U3 Practice numToWord / zeroPlace / numToExpanded stories `ReadingWritingNumbers.tsx:535,:537,:547` | Story "Look at 403." spoken as "four hundred three" before "Which words say 4, 0, 3?" | Fix | Use `SayDigits` (digits one at a time) for the number in these stories, and anywhere else the number whose words are the answer is spoken before the pick (Tests and Module Test too). |
| E2-27 | Major | U4 Check Q4 step 2 praise + show-it `ComparingNumbers.tsx:255-256` | "Yes! 421 > 412." read aloud above "Read it: 421 is ___ 412." | Fix | Praise "Yes! The open side faces 421."; show-it "2 tens. 1 ten. 421 has more tens. The open side faces 421." |
| E2-28 + C2-20 | Major | U2 Practice first skip step `:348`; checkCount `:458` | "What comes after 200?" means 201 in plain English; checkCount's crossing only checked by a Yes/No coin flip | Fix | Whenever the count is by more than 1, name it: "Count by 10s. What comes after 200?". checkCount: story shows Sam's first two numbers ("Sam counts by 10s: 180, 190, …"); typed step "Count by 10s. What comes after 190?" (the crossing, keeps the "1100"-type diagnose); then "Sam said {X}. Is he right?" (Yes/No); no typed answer printed before it is asked. |
| C2-21 | Minor | U1 Check Q2 Look here | Plays Build 342 from the start; first worth line is Q2's wrong answer | Fix | `moreSpots`/`lookFrom` starting at "The 4 is worth 40." with a tens-place line; within ~5 s. |
| C2-22 | Minor | U1 Practice | Place frame "340 = 3 hundreds, 4 tens and ☐ ones" only in Tests | Fix | Add the frame as a Practice step (no-picture draw sometimes, picture as help after a miss). |
| C2-23 | Minor | U3 Check Q2 step 1 pointer | Points past the hundreds frame; line about words | Fix | Point at the 403 example's hundreds frame with a hundreds-part line. |
| C2-24 | Minor | U4 Check Q4 step 1 pointer | Points to a compare example with no number words | Fix | Point at a number-words example (U3-style words line inside U4, or a short Look here picture that writes the words → number). |
| C2-25 + E2-32 | Minor | U4 `equal` Practice story; "Is it right?" Yes/No explain | Typed answer / comparison printed before it is asked | Fix | Don't print the answer in the story; Yes/No explain says only "Yes." / "No." plus the place counts, not the comparison. |
| C2-26 | Polish | U1 Now you try | 5 lines of text | Fix | Trim to ≤ 3 lines (keep number, worth of the changed digit). |
| C2-27 | Polish | Worth frames | Blocks not ringed | Fix | Ring the blocks each worth line talks about. |
| C2-28 | Polish | U2 Check Q1 follow-up (→ 401) Look here | Points at the crossing | Fix | Point at a +1 frame (after 300 → 301) or the cube-adding frames. |
| E2-30 | Minor | U1 Test place frame `logic.ts:38` | "☐ tens" when answer 1 | Skip | The blank hides the number; "tens" with an unknown is standard. |
| E2-31 | Minor | Brackets silent | "big squares (hundreds)" | Fix | "Count the big squares next to 299. How many hundreds?" (no brackets anywhere spoken). |
| E2-33 | Minor | U1 Now you try repeated digits | "The 3 is worth 300. The 3 is worth 30." | Fix | Name the place: "The 3 in the hundreds place is worth 300." when digits repeat. |
| E2-34 | Minor | U1 Key Idea | "A digit's place tells what it is worth." | Fix | "The place of a digit tells its worth. In 342, the 4 is worth 40." |
| E2-35 | Polish | U4 tab 1 | "Greater means bigger." comes after *greater* | Fix | Say it on the first use. |
| E2-36 | Polish | = wording | "is equal to" vs "equals" | Fix | Use "is equal to" everywhere. |
| E2-37 | Polish | U3 caption | "We call this expanded form." | Fix | "200 + 50 + 3 is expanded form." (keeps active, names it). |
| E2-29 | Polish | "4, 0, 3" vs "four hundred zero three" | Spoken zero echoes the trap | Skip | Watch in the pilot (report recommends no change now). |
| E1-03 | — | Check choices not read with question | Shared KCheck | Skip | To move to shared later. |

Proposed rule/guideline lines from round 2 (3 builder, 3 English) join the Stage 6 list.

## Fixer "Needs decision" answers (2026-12-03, decided while Mr. Lee was away) [away]
1. E2-36: sign buttons say "is equal to"; "=" inside a number sentence ("506 = 500 + 6") keeps the shared voice's "equals" — accepted (no per-lab wrapping; any all-labs voice change is Mr. Lee's call).
2. Noticed by the fixer (not fixed, pre-existing): U4 two-number pictures wrap 6+ big squares onto a second row → for round 3 review.
