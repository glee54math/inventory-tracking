# MG2 Unit 7 "Adding Ones to a Number": merged fix list, round 3 (final)

- **Lab:** MG2 (shown as "Add, Take Away, and Make 10"), Unit 7. **Round:** 3 (final re-review) · **Date:** 2026-11-29 · **Grade:** 1 (K–1).
- **Inputs:** `u7-round-3-curriculum.md` (Blocker 0 · Major 0 · Minor 1 · Polish 2; round 2: 12 Fixed, 1 Fixed with a new problem), `u7-round-3-english.md` (Blocker 0 · Major 0 · Minor 0 · Polish 5; round 2: 9 Fixed, 1 Fixed with a new problem, 1 code-fixed/list behind, 1 Partly fixed).
- **Decisions:** 7 Fix · 0 Skip · 0 Ask user. No Blocker or Major: per the stopping rule, no round 4.

| ID(s) | Sev | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| C3-01 + E3-01 | Minor | land on a ten, Fill the ten, step 2 | "How many of the 4 are left?" while all 4 still sit in Break apart (a literal child types 4); "How many of the 1 are left?" sounds odd | Fix | Say the move first (curriculum), English wording: "The 4 go in the ten. How many are left?"; for 1: "The 1 goes in the ten. How many are left?". Hints: "36 needs 4. Do all 4 go in?"; for 1: "39 needs 1. Look at the empty box." |
| C3-02 + E3-02 | Polish | `BaseTenBlocks.tsx:495` caption (Practice, Explore 36 + 4 tab, CFU Q4 show-it) | Silent caption "4 is 4 and 0." vs voice "The 4 fill the ten. 0 are left." | Fix | When nothing is left over: "All 4 go in. 0 are left." (for 1: "The 1 goes in. 0 are left."). Break apart box may keep "4 = 4 + 0". |
| E3-03 | Polish | Ones first, typed ten-up number | Message "The ten is not full. The tens stay the same." uses Fill-the-ten wording on the Ones first path | Fix | Ones first path: "No new ten this time. The tens stay the same." (Fill the ten keeps its line.) |
| E3-04 | Polish | smallFirst, Fill the ten, Show me | Says "Start with the bigger number" right after "Which number do you keep whole?" | Fix | "Keep the bigger number whole: 65." |
| C3-03 | Polish | Unit 1 `CountingOnAndBackTest.tsx` count-on item | Same pair as the typed small-first item in the other order (~1.1% of sittings) | Fix | In the count-on item, redraw when the first number is 10–15 and the second is 5 or more. Re-check: 0 identical and 0 reversed-pair repeats in 100,000 Unit 1 Test and Module Test sittings. |
| E2-11 + E2-12 + E3-05 | Polish | `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md` (:85/:89 shell line, row 148) | List behind the code | Fix | Shell line "make 10"; rows for the C3-01/E3-01, C3-02, E3-03, E3-04 wording. |

## Proposed rule changes (wait for Stage 6)

8. Say the move before asking "how many are left?" (MG2 Unit 7 round 3; reviewer proposes K–2).
9. The same pair in the other order counts as a repeat within one Test sitting (MG2 Unit 7 round 3; all grades).
