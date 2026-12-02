# MK2 Explore animations, round 1 merged fix list (2026-12-01)

Sources: `anim-round-1-curriculum.md` (0 Blocker, 4 Major, 7 Minor, 1 Polish) and
`anim-round-1-english.md` (0 Blocker, 3 Major, 4 Minor, 4 Polish).

## Mr. Lee's decisions (2026-12-01)
1. **Unit 6 model → ten-frames.** The carousel fills the first ten-frame 1–10 ("10!"), then the
   ones 11–17 in the second frame, then "10 + 7 = 17" (colored). No sticks in MK2. Use the lab's
   own ten-frame look (dots in boxes, C1-12). Resolves C1-01, C1-02.
2. **Counting → count on (Units 1 and 4), whole unit.** The animations count on, AND the
   Unit 1 and Unit 4 Checks (nudges, why, show-its, Look-here lines), Practice (hints, Show me,
   explain/wrap-up) and Key Idea change to count on too, so the unit tells one story. Join:
   "Start at 4. 5, 6. 4 + 2 = 6." Make 10: "Start at 5. Count on to 10: 6, 7, 8, 9, 10. That is
   5 more." — every count ends by saying the answer, so the last number heard is the answer
   (fixes E1-02's problem). Take away stays "count the dots left" from 1 (counting back is
   1st grade): "Count the dots left. 1." then numbers (E1-01). Tests: change only wording that
   tells the student how to count, if any; don't change answers. Resolves C1-03, C1-05, E1-02, E1-04.
3. **Violet rule → place value only.** Edit math-lab-builder.md "Moved or taken parts are
   violet": applies where tens/ones colors are in use (place value); in join / take-away /
   make-ten pictures the start and the part that joins or leaves keep their own two colors,
   and violet means the total. (Reviewer proposal R1.)

## Fix list
| ID(s) | Sev | Where | Decision | Change |
|---|---|---|---|---|
| C1-01, C1-02 | Major | U6 | Fix | Decision 1 |
| C1-03, C1-05, E1-02, E1-04 | Major/Minor | U1, U4 | Fix | Decision 2 |
| E1-01 | Major | shared/anim PartsPlayers.tsx:67 | Fix | Take away says "Count the dots left." before the count |
| E1-03 + C1-10 | Major/Minor | U6 Look here | Fix | Caption the count "Start at 10. Count on: 11, 12 …" (matches Look here + Practice Show me) after the frame fills |
| C1-04 | Major | U4 "More" pile | Fix | Pile is a loose heap of counters, not a ten-frame with empty boxes |
| C1-06 | Minor | U1 try-it dots/fingers, Practice fingers | Fix | Taken part drawn in the same color the words use |
| C1-07 | Minor | shared colorWords seqTones; U1 Show me | Fix | Color the taken number when a line starts with it; color the two Show me lines |
| C1-08 | Minor | U2, U3, U5 | Fix | Apply color-match everywhere outside Tests (their pictures are two-colored); Unit 2 stories/prompts too |
| C1-09 | Minor | take-away picture | Fix | Drop "Start" tag at the end; Take-away box not a mostly empty ten-frame |
| C1-11 | Polish | U6 last caption | Fix | Color "10 + 7 = 17" |
| C1-12 | Minor | carousels | Fix | Use the lab's ten-frame look (dots in boxes) |
| E1-06 | Minor | U6 | Fix | Say "ones" while the ones arrive |
| E1-07 | Minor | Join "Total" tag | Fix | "In all" in MK2 (option on Join) |
| E1-12 | Minor | vocabulary.md | Fix | Describe the new carousels |
| E1-05, E1-08–E1-11 | Polish | — | Fix if small | As in the English report (E1-05 no change) |

## Rule proposals (Stage 6)
Curriculum R1 (applied via decision 3), R2–R6, English guideline proposals: wait for Mr. Lee.
