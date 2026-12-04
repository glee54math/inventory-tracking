# MG5 Extending Addition & Subtraction: summary (2026-12-03)

Third MG5 lab through the workflow. Pass: look → mockup (Mr. Lee's answers 2026-12-03, end of `look-2026-12-03.md`) → build (Units 2–5) → 3 review rounds + a final fix pass (fixer-checked only, no round 4).
**Nothing committed. Not run in the live app (login-gated) or on an iPad.**
**2026-12-03, Mr. Lee: Unit 1 (Fast Facts to 20) dropped** (MG2 has it). Its files and the ten-frame picture are deleted; the lab has 4 units (below, "Units 2–5" = today's Units 1–4); Module Test 20 questions, 5 per unit, pass 19 (brute force 1000 sittings: 0 empty, 0 numbers outside 0–1000, 0 banned words). Saved progress for the old unit id is just ignored.

## What was built (round 0)
- New order (unit ids unchanged, so progress stays): 1 Fast Facts to 20 (untouched), 2 Add or Subtract 10 or 100, 3 Adding Two-Digit Numbers (2 to 4 numbers, now starts with 2.NBT.5), 4 Adding and Subtracting Within 1000 (2-digit take-away first), 5 Why It Works.
- Shell copied from Place Value (number pad, plain feedback, normal sizes, Watch first, Try one like it with the shared `makeUnlike`, stays-open latch). Hundreds green / tens blue / ones orange / violet for new or broken pieces.
- One frame set (`diagrams/Moves.tsx`) drives Explore, Check show-its, Practice Show me and Test pictures: numbers in rows, places slide together, "10 ones make a new ten"; take-away with "Break a ten / a hundred".
- Written method = place sums ("Tens: 30 + 20 = 50. Ones: 8 + 5 = 13. 50 + 13 = 63."). Never *carry, borrow, regroup, column, round, flip*.
- Checks one at a time, 80% typed steps (Units 2–5). Practice by bucket (words-first in half the draws, picture as help); Tests 10 each; Module Test 25 (pass 23).

## Rounds
| Round | Curriculum | English | Fixed |
|---|---|---|---|
| 1 | 0 B · 4 M · 8 Mi · 4 P | 0 B · 4 M · 16 Mi · 8 P | 46 fixed, 2 partly (titles wait; C1-11c skipped), 2 waiting (Unit 1) |
| 2 | 0 B · 2 M · 7 Mi · 3 P | 1 B · 1 M · 6 Mi · 6 P | 24/24 (+1 skip: dashed box, shared) |
| 3 | 0 B · 1 M · 1 Mi · 2 P | 0 B · 2 M · 0 Mi · 3 P | 7/7 (fixer-checked only) |

Main changes from review: "Does it make sense?" claims stay 100–999 and follow the taught "close to"; decision steps vary (each answer 25–60%, two decisions don't predict each other); every Practice bucket has one step count (the step meter gave answers away); "What went wrong?" choices checkable against the numbers; "Do you need to break something first?"; "Did the amount change?" / "She writes … Is she right?"; take-away feedback "Not 7 − 2. Break a ten. Then 12 − 7."; make-a-ten hints in MG2's words; new Watch tabs "900 + 100" and "Too big?".

Verification (last pass): tsc, eslint (0 errors), vite build pass; brute force 1000 draws per bucket / 1000 sittings per Test and Module Test: 0 numbers outside 0–1000, 0 banned words, 0 "1 ones", one step count per bucket, Try one like it never the same. Screenshots `screenshots/` (round 0, r1-*, r2-*, r3-*).

## Redesign of the examples and Checks (2026-12-04)
Why (Mr. Lee, from Unit 4 Check Q2 62 − 27 and its Look here): the steps went by in about 2 s each, each caption replaced the last, Stop sent the picture back to the start, and 352 − 127 only drew 352. Mockup and answers: `redesign-2026-12-04/` (index.html, answers.json).
- **Step-by-step player** (new, shared: `shared/anim/StepFramePlayer.tsx`). Every step stays listed under the picture with the work line it adds; the next step waits for the voice plus 2.5 s (Slow) / 1.5 s (Normal) / 1 s (Fast); Start over / Back / Play–Pause / Next / a bar per step; tap a step to jump and hear it. All 4 units' Watch, "Now you try", Check show-its and Practice Show me use it. [2A, 3A]
- **Pause for every lab**: the shared Play button is now Play / Pause; Pause holds the picture at its step (was Stop → back to the start). Changed in `shared/anim/player.tsx`, `timing.ts`, `ExploreCarousel.tsx` and the 7 MG2 units' buttons. [3A]
- **Take away draws both numbers** (352 over "− 127", same columns). Each taken piece gets a red slash in both rows; nothing slides or is dashed. Breaking a ten (or hundred) is 3 steps: ring it, it splits, the pieces move to their place. 402 − 10 and 486 − 100 draw the ten / hundred taken under the number the same way. [1B]
- **One example plays at a time** in the side-by-side pair (opening pass: left, then right). [5A]
- **Look here jumps to the step**: each Check step names the Watch step that teaches it (Unit 4 add / take / no tens / about; Unit 3 Adding 2–4 numbers tens / ones / new tens; Unit 5 Mia's 714), pauses there with the earlier steps showing, and reads it. [6A]
- **Checks follow the steps** [4A]: Q2 62 − 27 (twin 54 − 18) adds "Tens: 50 − 20 = ☐" before the total; Q3 403 − 158 adds "Ones: 13 − 8 = ☐" and "Tens: 90 − 50 = ☐". Check pictures show the slashes.
- Not yet: a checker review round on the redesign; the grade scope for the two new rules below (red slash in both rows: proposed K–5; one example plays at a time: proposed all animated labs).

## Decisions for Mr. Lee
Waiting:
1. ~~**Unit 1 (Fast Facts to 20):**~~ **Dropped 2026-12-03.** Was: drop (recommended; Module Test 25 → 20, pass 19), recall-only, or keep. Its file has a live bug: `units/WithinTwentyFluencyTest.tsx:74–79` loops forever when start is 19 (Unit 1 Test Q3, ~1 draw in 9). The Module Test uses a fixed copy. Its 5 Module Test questions keep old wording (one shows its answer).
2. **Titles:** lab and Units 2/4 say *subtract*; everything inside says *take away* (MG2 is "Add, Take Away, and Make 10"). Keep (recommended) or change.
3. **Unit 5 take-away "why"** (2.NBT.9 covers both): add one Explore example or not.
4. **Shared step meter:** count only finished steps (fixes the leak in every lab); then the no-break re-count steps in Unit 4 can go.
5. **Shared dashed box** on words-first problems: hide it.
6. Small: wrap-up "Breaking a ten keeps the amount" vs "Break a ten: still 47."; optional Unit 5 Test claim question (C3-04).
Made in the build/fixes (listed in each round's fixes file): words-first in every Practice bucket; 3-digit take-away mix 1:1:1:1; re-count steps as a stopgap; "Did the amount change?" only in the Check.

## Still open
- Live app + iPad: voice, number pad placement at 5 sizes, animation pacing, Look-here jumps.
- Noticed, not fixed: a wrong "new ten" claim can read "10 tens and 3 ones"; when 9 ones are taken away, typing the take-away result gets "A ten is 10 ones, not 1 one."; estimate hint "Which end is it closer to?".
- To move to shared later: `wordFirst` (+ hide its empty box), `onesFactHint`/`onesFactWhy`, `flipOf`/`takeWhy`, `StillFrame`, `ShowPlay`, `planVisual`, `pv`, plural helpers.

## Proposed rule changes (wait for your OK; none added)
Builder (`math-lab-builder.md`):
1. A story's claimed or wrong answer stays inside the lab's number range (grade 2: 0–1000); brute force flags any number outside. All grades. [R1]
2. A decision step's answer varies across a bucket (each answer right 25–60%). All grades. [R1]
3. When two wrong-answer keys match the same number, keep the one that fits the student's earlier steps. All labs with wrong-answer maps. [R1]
4. Once MG2 has taught make-a-ten, sums over 10 are hinted with make-a-ten, not "count on N". Grades 1–3. [R1]
5. A problem's number of steps never depends on an answer (the step meter shows the count). All grades. [R2]
6. A "Yes" estimate claim follows the lab's own estimating rule; no claim on the half-way line. Grades 2–4. [R2]
7. A tap question's right answer isn't always the biggest or smallest choice. All grades. [R2]
8. Words-first Practice: once help brings the picture in, it stays. All grades. [R2]
9. A bucket's star credit comes only from draws that contain the bucket's case. All grades. [R2]
10. When a judge question can go either way, the wrap-up and last picture agree with every answer and name whose work they are about. All grades. [R3]
11. Two decision steps in one problem are brute-forced together; neither predicts the other. All grades. [R3]
English guidelines:
12. traps §1: name a written mistake by what was written, not an idiom ("side by side", "flip"). All grades. [R1]
13. checklist §3: when the right answer is No, praise starts "Right!", not "Yes!". Read-aloud labs. [R1]
14. traps §1: after a trade ask "Did the amount change?", not "Did the number change?". K–3. [R1]
15. grade-2.md: *take away* is the app's word through MG5; teach *subtract* once before using it in a title. Grade 2. [R1]
16. checklist §3: generated "there is/are" agrees with its count, with a zero case ("there are no tens"). All grades. [R2]
17. checklist §3: "What do you ___ first?" assumes something to do; when "nothing" is a choice ask "Do you need to ___ first?". All grades. [R2]
18. checklist §3: two choices differing only by a verb are both defensible; tie each to something checkable in the numbers. All grades. [R2]
19. traps §1: "14 ones make a new ten" is loose; "14 ones is 1 ten and 4 ones". K–3. [R2]
20. checklist §3: don't ask "How many … now?" when nothing changed; name the step that happened. All grades. [R3]
21. checklist §3: a claim to judge is worded as a claim ("She writes …"), and the wrap-up is true for both answers. All grades. [R3]
Overlaps with earlier proposals (counted once if approved): number range ≈ Place Value/EO giveaway checks; no-picture Test needs no-picture Practice (EO 2); each Test kind in Practice (PV 2); show-it stops at the step (EO 3 / PV 7).
