# MG8 Factors, Multiples & Patterns: round 3 merged fix list (2026-12-13)

Sources: `round-3-curriculum.md` (0 B · 2 M · 5 Mi · 2 P + C2-14) and `round-3-english.md` (0 B · 0 M · 6 Mi · 5 P; all 20 round 2 English items fixed).
This is the last round (stopping rule: 3 rounds). These fixes are applied, then the lab goes to wrap-up with no round 4 review. **Mr. Lee is away; the lead decided C3-06.**

| ID(s) | Sev | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| C3-01 | Major | Practice "whole list" board (`fmKit.tsx`, lab CSS `.wl-line`) | Cut off in landscape: at 1133×744 the "1 × ☐ = 96" part is scrolled out of sight (can't type); at 1180×820 "= n" and 🛑 are clipped. The board belongs to the step and gets the narrow column; `flex-shrink: 0` makes lines overflow. | Fix | Put the board on the problem (as the step-by-step list does, full column), or let `.wl-line` wrap. Re-measure at 1366×1024, 1180×820, 1133×744, 1024×768, 820×1180, 768×1024; every box reachable, no clipping, no hidden scroll. |
| C3-02 | Major | `MultiplesTest.tsx` `claimQ` | The same "every multiple of k is even" claim twice in 10% of sittings (keyed by k × j). | Fix | Key/tag by the claim (k and kind). 0 repeats over 20,000 sittings. |
| C3-06 | Minor | Whole list grading (Test + Practice board) for 42, 56, 90 | On a "reached the other half" stop line (7 for 42), ✓ + the other factor is graded wrong; Mr. Lee's note says "8? Yes. 9? Yes. You can stop." | Fix (Lead: option B) | On that line also accept ✓ with the other factor (the repeat pair), then 🛑 on the next line; 🛑 on the line itself stays right. The count and all-factors answers don't change. Hint/Show me keep teaching 🛑 as the short way. Noted for Mr. Lee. |
| C3-03 + E3-01 | Minor | `listTestStep`, `sortQ` (Unit 2/3 Tests, Module Test) | Test review shows sign answers as numbers ("0, 88, 0, 44, 1"), and the voice reads them. | Fix | Use `CellsStep.inputText` (lab-side) so the review shows ✓ / ✗ / 🛑 / empty and P / C / N, spoken as words. If the shared `studentAnswerText` would also fix MG8 Multiplicative Comparison's sign boxes in a purely additive way, do it there instead and log it. |
| C2-09 / C2-12 | Minor | Unit 3 "1 and 2" | A wrong tap still replays "2 is the only even prime" right before "Which prime is even? ☐". | Fix | End that replay on the decide frame (no "only even prime" text), or change the follow-up to one the replay doesn't answer. |
| C3-04 | Minor | Unit 3 Test Sort | The two Sort questions share a number in 63% of sittings; a sorted number appears in another question 64%. | Fix | Draw the two Sorts from disjoint numbers and avoid numbers used by other questions in the sitting. |
| C2-11 | Minor | Unit 4 Test tiles | Repeats in 0.28% of sittings. | Fix | Tag by (start, step). |
| E3-02 | Minor | Practice whole board Show me | Signs and "·" dropped when spoken. | Fix | One sentence per line with the sign word ("Try 3. Cross. 3 is not a factor."). |
| E3-03 | Minor | Whole board feedback | "Look at Try 9. again." | Fix | "Look again at the Try 9 line." |
| E3-04 | Minor | Sieve hint | "Is any number here a multiple of 7?" when all are crossed already. | Fix | "Is every multiple of 7 here crossed out already?" |
| E3-05 | Minor | Sieve explain | "The multiples of 3 here: 9, 15." is false. | Fix | "You crossed out 9 and 15." |
| E3-06 | Minor | All-blank between line | "7 × ☐ = ☐, 7 × ☐ = ☐. 60 is between." has many true fillings. | Fix | "Find the multiples of 7 just before and just after 60." (keep the blanks). |
| Out-of-lane (English) | Minor | "Factor or multiple?" | Step 1's chosen sentence ("9 is a factor of 63") answers step 2 ("7 is a ☐ of 63.") by analogy. | Fix | Step 2 asks the other relation ("63 is a ☐ of 7.") so the analogy doesn't carry over. |
| Remaining Polish | Polish | both reports | E3 Polish ("leave the next lines empty", "1 is not composite." explain, "There are no ones.", vocabulary.md catch-up, story order) and C3 Polish. | Fix | The reports' rewrites. |
| C2-14 | Polish | shared step meter | Meter length shows the list length. | Skip | Shared screen code, Polish; noted for Mr. Lee. |
