# MG7 Multiplication Foundations: round 3 merged fix list (final round)

- **Lab:** MG7 Multiplication Foundations (`MG7/MG7_MultiplicationFoundationsLab.tsx`, `MG7/MultiplicationFoundationsLab/`), plus the shared engines `shared/engine/UnitTest.tsx` (C3-03) and `shared/engine/StepProblem.tsx` (E3-49).
- **Round:** 3 (final; there is no round 4) · **Date:** 2026-12-06 · **Merged by:** the lead's Stage 4 run (Mr. Lee away)
- **Inputs:** `round-3-curriculum.md` (0 Blocker, 1 Major, 5 Minor, 3 Polish; round-2 items: 22 Fixed, 1 Fixed with a new problem, 0 Not fixed), `round-3-english.md` (0 Blocker, 0 Major, 3 Minor, 4 Polish; round-2 items: 12 Fixed, 1 Fixed with a new problem, 1 Not fixed in one template).
- **Rule of the merge:** the curriculum checker decides what the student must be shown or asked; the English checker decides the words.
- **Mr. Lee is away: no Ask user items.** The lead's calls are marked "Lead's call (Mr. Lee away)".
- **E2-30** was Fix in round 2 and is "not fixed in one template" now. The other templates, hint and captions were fixed; one ask line was missed. That is a missed line, not a failed approach, so it stays Fix (**Lead's call (Mr. Lee away)**) instead of escalating.
- **Counts after merging:** 17 findings (9 + 8) → 17 items: Major 1, Minor 9, Polish 7, plus 1 lead's add (L3-01, Minor). All 18 are Fix.

Line numbers are the reviewers' (files as of 2026-12-06, after the round-2 fixes).

| ID(s) | Sev. | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| C3-01 | Major | Checks: U1 Q2/Q3 (`WhatMultiplicationMeans.tsx:93–160`), U2 Q1/Q2 (`MultiplicationWordProblems.tsx:125–176`), U3 Q4 (`PropertiesOfMultiplication.tsx:209–260`), U4 Q4 (`OneDigitFactsFluency.tsx:173–215`), U5 Q2 (`PatternsInTheTable.tsx:96–130`) | The right-answer replay (or the next box's ask picture) shows the answers to the next typed boxes. | Fix · **Lead's call (Mr. Lee away): per-question fixes; the right-answer replay stays on (Mr. Lee's "CFU plays on right" rule).** | Per question, as the report says: **U4 Q4** near-fact order: "5 × 7 = ☐" → "6 × 7 = 35 + 7 = ☐" → "Mia says 6 × 7 = 48. Is she right?" → "48 is 6 × ☐". **U3 Q4** "4 × 2 = ☐ rows" → "8 rows of 5 = ☐" → Yes/No "same total?" last. **U5 Q2** claim show-it plays ask → join; "2 × 3 = ☐" asked on join; even/odd shows join → result. **U2 Q2** show-it plays group only; "4 × 5 = ☐" asked on `at.group`, its show-it skip → total. **U2 Q1** skip-count box first, then "Which one fits?". **U1 Q2** show-it one → fill; the "☐ × 5" box makes them count bags. **U1 Q3** step 2 "Skip count the rows. How many dots in all?", picture count → skip. Re-check with a script: no box's answer is in the caption, work line or labels of the frames played/shown just before it. |
| C3-02 | Minor | U2 Practice `MultiplicationWordProblems.tsx:325, 349–350, 429–430` | "How many in all?" is asked and hinted on the `write` frame, which prints the running count to the answer. | Fix | Ask on the frame before the count (bags `at.fill`, rows `at.group`); Show me still plays skip → total. Check the Look-here stop frames too. Re-run `mg7r3/hintpic.tsx`. |
| C3-03 | Minor | `shared/engine/UnitTest.tsx:173` `next()`, Next button :340; `StepProblem.tsx:784` (Enter), `:801` (choice submits on tap) | An empty part 1 (Next/Return on an empty box) or one mis-tap on a part-1 choice locks part 1 for good (new from C2-01 A). All labs with two-part Tests. | Fix · **Lead's call (Mr. Lee away):** | **(a)** On a two-part question, part 1 can't be advanced while empty: Next/Return does nothing (or a gentle "Type an answer first."). **(b)** A part-1 choice is final only when the student presses Next: a tap selects it, and the student can change it before Next. **(c)** Once the follow-up shows, part 1 stays locked (as now). No "Are you sure?". Log in `MG7_COORDINATION.md` and `SHARED_FIXES_LOG.md`; verify on one MG6 Test and one other MG7 lab's Test with a follow-up (screenshots). |
| C3-04 | Minor | U5 Test `PatternsInTheTableTest.tsx:41–46`; Module slot | Even/odd part: "even" right 75%; the two slots can ask the same fact turned (1.5%). | Fix · **Lead's call (Mr. Lee away): 40–60% even, no turned-order repeats.** | One U5 slot (random) draws an odd product (odd × odd, from 3, 5, 7, 9), the other an even one, so they never share a fact. The Module slot picks odd or even half each. Re-run `mg7r3/rep.tsx`. |
| C3-05 | Minor | U2 "Add or multiply?" (`MultiplicationWordProblems.tsx:428–429, 453–454`); U5 "Is T even or odd?" picture draws (`PatternsInTheTable.tsx:338–340`); U1 "Which picture?" (`WhatMultiplicationMeans.tsx:343–370`) | Two-button Practice steps with no show-it on a wrong tap. | Fix | `playOnMiss: true` on the first two (Add/Multiply: b → notEq → join, or fill → write; even/odd: pairs → result). "Which picture?": a `planVisual` that rings the picture with G bags on a miss ("G bags. G × N."); Show me for the product skip counts that picture's bags. |
| C3-06 | Minor | U5 `ruleCheck` (`PatternsInTheTable.tsx:376–378, 410–412`) | A wrong tap plays to `at.result`, whose caption prints the product the next step asks. | Fix | The claim's show-it plays pairs → join; the product step asks on `at.join`, Show me join → result. Both forms (fact claim, column claim). |
| E3-43 | Minor | U5 Check Q4 step 3 (`PatternsInTheTable.tsx:191`); Practice "The 9s" (`:481`) | "9 × 9 = 8☐" doesn't say to type one digit. | Fix | Add "Type the missing digit." to both prompts. Keep the 81 diagnose. |
| E3-44 | Minor | U5 Practice column-claim story (`PatternsInTheTable.tsx:384`) | "Look at the whole column of the times table." with no column on screen. | Fix | "Think about every answer in one column of the times table." |
| E3-45 | Minor | U5 Check Q4 step 3 why for 0 (`PatternsInTheTable.tsx:195`) | "8 + 0 = 8. One more." gives the digit. | Fix | "8 + 0 = 8, not 9. 8 + ☐ = 9." |
| E2-30 | Minor | `MultiplicationWordProblemsTest.tsx:123` | "How many cookies are in the new plates?" | Fix · **Lead's call (Mr. Lee away): finish the round-2 fix (one missed template).** | `How many ${t.things} are ${t.prep} the new ${t.boxes}?` |
| C3-07 | Polish | U4 near fact (`OneDigitFactsFluency.tsx:338–339`) | 9 × 9 with a right claim asks "9 × 10" after "10 × 9" was typed. | Fix | When a = b = 9: "9 × 8 has 1 fewer in each row than 9 × 9. 9 × 8 = ☐". |
| C3-08 | Polish | U3 "Three numbers" rows path (`PropertiesOfMultiplication.tsx:560`, `mfScenes.tsx` threeScene) | "14 rows of 5" counted by 5s 14 times; "5 × 2 × 2" reads oddly. | Fix | For 2a > 10: hint "10 rows of 5 is 50. Then 2a − 10 more rows of 5." Leave a = 2 out of the named path. |
| C3-09 | Polish | U5 9s digit step (`PatternsInTheTable.tsx:482`) | The Show me picture doesn't move. | Fix | On hint / Show me, ring the digit pairs of the rows shown, caption "The digits add to 9." (closest change if the picture can't ring digits: a frame with that caption.) |
| E3-46 | Polish | `mfScenes.tsx:437` `addScene` join caption; Practice Add picture | "The 7 join the 4." for side-by-side groups; repeated caption. | Fix | Optional `capJoin`; `full` scenes say "Put them together. That is adding: 4 + 7 = 11." Practice first caption "Two groups." |
| E3-47 | Polish | `mfScenes.tsx:673` | "One row is left out." (passive). | Fix | "Green: only 2 rows. The last row is missing." (same for Pink). |
| E3-48 | Polish | `_planning/Grade-3/MultiplicationFoundationsLab/vocabulary.md:60` | Quotes the old twins line. | Fix | "This is a times table. Each spot shows a times fact."; add "missing digit" to the Unit 5 row. |
| E3-49 | Polish | `shared/engine/StepProblem.tsx:235` | "Not that one. Reread each choice and test it against the picture." (idiom; odd with two buttons). | Fix · **Lead's call (Mr. Lee away): change it now in the shared engine (all labs), log it.** | "Not that one. Look again." Log in `MG7_COORDINATION.md` and `SHARED_FIXES_LOG.md`. |

### Lead's add (from Division round 3 C3-37)

| ID | Sev. | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| L3-01 (Division C3-37) | Minor | Every picture plan in this lab (Show me, Check show-it, wrong-tap replay, right-answer replay) | The step player draws a plan's first frame at once, and most plans start ON their action frame, so with motion on the Show me opens with the action already done (a one-frame Show me is a still). Only 51 of 145 plans start at the frame before the action. | Fix · **Lead's add (Mr. Lee away).** | Start each plan at the step's ask frame (the frame before the action). Lab files only; don't change the shared player. Verify a few in a browser with motion ON. |

## Proposed rule and guideline changes (not applied; for Stage 6)

1. **Check replays** (curriculum §7.1; all grades with the right-answer replay, from MG7 Multiplication round 3, C3-01): the pictures a Check question plays (miss show-it, right-answer replay) and the next box's ask picture never show a follow-up's answer; end the show-it a frame earlier or put the Yes/No after the typed steps.
2. **Ask frames for totals** (curriculum §7.2; all grades, C3-02): a step that asks a total is asked and hinted on a frame without the running count; the count appears only in Show me. Brute force checks every step's hint picture.
3. **Two-part Test inputs** (curriculum §7.3, C3-03): engine behavior, not a builder rule (now in `UnitTest.tsx`).
4. **G-6** (English §6; grades 2 up): a one-digit blank inside a number ("8☐") says "Type the missing digit."
5. **G-7** (English §6; all grades): a "Look at…" prompt needs that thing on screen when read; check words-first draws.
6. G-4 and G-5 (round 2) still pending; E3-45 and E2-30 are new examples.

## Not merged

- English "out of my lane": a "Part 1 is locked." line in Tests (C3-03 keeps the lock as is; not added); U4 Check Q2 "Take away 1 row of ☐" (the curriculum checker ruled it not a finding).
