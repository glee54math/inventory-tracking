# MG5 Even/Odd & Arrays: summary (2026-12-03)

First MG5 lab through the workflow. Pass: look → mockup (Mr. Lee approved, 2026-12-03) → build →
3 review rounds + a small round-3 fix pass. Built and reviewed while Mr. Lee was away (7 h);
decisions made for him are marked **[away]** in the merged files and listed below.
**Nothing committed. Not run in the live app (login-gated) or on an iPad.**

## What was built (round 0)
- Shell: number pad + plain feedback (EarlyLearnerProvider), normal button sizes (no `lab-early`),
  Watch first, Try one like it, CFU gate with the stays-open latch, grade-2 Home text.
- Explore, every unit: two moving pictures side by side + extra tabs, spoken captions, Play/Stop,
  Look here targets; old steppers kept as "Now you try".
  - U1 Odd or Even: pair up 8 | pair up 9 (left-over ringed); Mix them up; Skip count by 2s
    (ones digits light up; "Not sure? Pair them up."). Now you try has a **Make a pair** button.
  - U2 Equal Addends: 12 → 6 + 6 | 9 → 5 + 4 (odd); 6 + 8 → move 1 → 7 + 7; "6 + 6 is a double."
  - U3 Arrays, How Many in All?: add the rows 4, 8, 12 | add the columns 3, 6, 9, 12; **Turn it:
    3 rows of 4 next to 4 rows of 3, 4 + 4 + 4 = 12 and 3 + 3 + 3 + 3 = 12, "Same total. Different picture."**
  - U4 Arrays and Equations: rows equation 3 + 3 + 3 + 3 | columns 4 + 4 + 4; Build it 4 + 4 + 4 + 4 + 4;
    "This is an equation. … It is a number sentence."
- Checks: one question at a time (KCheck), 4 per unit, help ladder (hint → Look here → show it),
  typed share 44–85% per unit. Practice by bucket; Tests 10 questions each; Module Test 20 (pass 19).
- No `<select>` anywhere. New pictures in `MG5/EvenOddAndArraysLab/diagrams/Frames.tsx`.

## Rounds
| Round | Curriculum | English | Fixed |
|---|---|---|---|
| 1 | 0 B · 2 M · 8 Mi · 6 P | 0 B · 3 M · 21 Mi · 14 P | 41 Fix: 39 fixed, 2 partly (Yes/No twins need shared code; one Test question each dropped to keep 10/20) |
| 2 | 0 B · 3 M · 2 Mi · 2 P (all from round-1 fixes) | 0 B · 0 M · 6 Mi · 7 P | 18/18 |
| 3 | 0 B · 0 M · 2 Mi · 2 P | 0 B · 0 M · 5 Mi · 3 P | 11/11 (fixer-checked only, no round 4) |

Main changes from review: students pair counters themselves (Make a pair, lined-up rows and rows of
5 in Practice); word-only Practice so the no-picture Test questions aren't new; show-its and Show me
stop at the step asked; wrong-answer lines no longer say the answer; *pair*, *addend*, *array*,
*equation* taught in Explore; voice says "twos…fives" (lab-only fix); picture buttons speak only
the letter; U3 "same total / same picture" asked as two Yes/No questions with both pictures, answers varied.

Verification (last pass): type check, eslint (0 errors), vite build pass; brute force of every
Practice bucket, Test and Module Test: 0 errors; grade-2 English script: 0 over the limit;
overlap script for Make a pair (119 states): closest counters 26 px (counter 22 px).
Screenshots: `screenshots/explore-pictures-round2.png`, `screenshots/rows-of-5-paired-round3.png`.

## Decisions for Mr. Lee (all easy to undo)
Made while you were away [away]:
1. U1 Now you try "Make a pair" button + Practice counters in lined-up rows or rows of 5 (C1-01, C2-02).
2. U3 Check 3 uses 2 rows of 5 vs 5 rows of 2 (Explore keeps 3 × 4 / 4 × 3, so the Check isn't a copy); it asks both totals, then "Same total?" and "Are they the same picture?" (C1-06, E1-29).
3. Story name "Lee" kept ("Is Lee right?"). Say if you want "Leo" (E1-06).
4. "A right answer still plays the show-it" stays off in MG5 until your all-labs decision (C1-16).
5. To keep Tests at 10 / 20: dropped "which has more rows" (U3 Test) and the turned total (Module Test).
6. U1 Check 3 uses 14 counters; Check 1 uses 10.
From the build (round-0-build.md §Decisions, 11 items), the main ones: U1 Check 3 asks "Did the number of counters change?"; U3 Check 4 "tap a column" became a 3-picture pick; U4 Build it uses 4 + 4 + 4 + 4 + 4; equations are typed sentences (the shared ratio step has no number pad); shorter unit titles ("Odd or Even", "Equal Addends", "Arrays: How Many in All?", "Arrays and Equations").

## Still open
- Live app + real iPad: timing and voice ("twos", "pair"/"pear", "picture A"), number pad placement at 5 sizes, Make a pair picture height (220) and the 7-step U3 Check 3 column at 820 px, Look-here jumps.
- **To move to shared after the MG2 review:** `mathSpeech` 1s–9s → "ones…nines" (then the U1 tab label "Skip count by 2s" is spoken right in Read all); twins on Yes/No follow-up steps in KCheck; number pad on the ratio step; a lettered picture-choice wrapper; `Frames.tsx` players if MG6/MG7 arrays want them.
- LAB_STATUS row updated. Glossary update waits until Place Value to 1000 is done too (one edit).

## Rule changes: all ADDED 2026-12-03 (Mr. Lee: "Yes to all"; the no-picture Practice rule stressed as important for self-learning)
Added, merged with the other MG5 lab's list (22 rules), to `math-lab-builder.md` ("Rules from the MG5 Even/Odd and Place Value reviews" + pointers in Practice and Unit Test), `checklist.md` §3, `math-language-traps.md` §1 and §8, `grade-2.md` Math words, `english-learners.md` What helps. Each is tagged with source lab and grade range.

Builder (`math-lab-builder.md`):
1. Action on objects (pair, group, share) is done by the student at least once in Explore; the Practice layout must not fight it (no rows of 5 for pairing). K–3. [R1]
2. A no-picture Test question needs a no-picture Practice draw of the same skill, picture as help after a miss. All grades. [R1]
3. Practice Show me stops at the step asked (slice frames), like a Check show-it. All grades. [R1]
4. Grouped objects and loose objects use separate areas; script-check overlaps for every count and tap. All grades. [R2]
5. A layout change in Practice is checked against every Check/Test that draws the same objects; each Test layout appears in Practice at that size range. All grades. [R2, R3]
6. Yes/No or pick Test questions never have the same answer every time; each answer right 40–60% on the Test; same question form in Practice. All grades. [R2, R3]
English guidelines:
7. traps §8: "2s/5s" spoken "twos/fives" (shared map). All grades. [R1]
8. checklist §3: a picture button's spoken label is the letter only. All grades. [R1]
9. traps §2: a capital letter as a name → "Picture A". All grades. [R1]
10. grade-2.md: *addend*, *equal addends*, *equation* ("An equation is a number sentence."). Grade 2. [R1]
11. checklist §3: "Do they look the same?" needs the picture on screen. All grades. [R2]
12. traps §8: put an equation in its own sentence ("This is an equation. 3 + 3 = 6."). All grades. [R2]
13. grade-2.md: don't mix *all* and *in all* in one question. K–3. [R2]
14. checklist §3: a step's explain must not give the next step's answer (check every form). All grades. [R3]
15. checklist §3: when a picture varies, the title must stay true for every case. All grades. [R3]
16. traps §1: *across* in array labs means along a row only. Grades 2–3. [R3]
