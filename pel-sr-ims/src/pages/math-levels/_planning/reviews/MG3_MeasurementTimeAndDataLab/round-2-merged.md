# MG3 Measurement, Time and Data: full-lab review, round 2 (final) merged fix list (2026-12-03)

Sources: `round-2-curriculum.md` (0 Blocker, 0 Major, 4 Minor, 3 Polish; round 1: 22 fixed, 2 partly, 1 fixed
with a new problem) and `round-2-english.md` (0 Blocker, 0 Major, 5 Minor, 3 Polish; round 1: 15 fixed).
No Blocker or Major, so this is the last round: fixes are applied without a round 3.

## Mr. Lee's decision (2026-12-03)
- **E2-18:** in the words-only third-thing Test item only, the key can be the shortest of the three but never
  longer than another thing. Practice (with pictures) unchanged.

## Fix
| ID(s) | Sev | Where | Change |
|---|---|---|---|
| C1-10 | Minor | MeasuringWithUnits.tsx:319, :348, :380 | Show me count-along keys only on `help.showMe && help.step === k` (drop `done < …`) |
| C2-22 | Minor | MeasuringWithUnits.tsx:319 | `all={done >= 2}` so step 2's count isn't printed early |
| C2-23 | Minor | Unit 4 more/fewer extras; Unit 1 "How many blocks longer?" | Extras numbered one per second during Show me, `showMeHoldMs` |
| C2-24 | Minor | ComparingOrderingLength(.Test).tsx | Bring "ends first = shortest" ≤ ~60% (script); Tests ask shortest/longest balanced (Module Test item random) |
| E2-17 | Minor | TellingTimeTest clock pick | Print 1 / 2 / 3 under each clock (MG3 only; no shared results-page change) |
| E2-18 | Minor | words-only third-thing Test item | As decided |
| E2-19 | Minor | U1 Check Q1, U3 Check Q1 + twin, U4 Check Q4, U4 Practice most/fewest step | The Check now reads its buttons (shared MG5-session change): drop the choice list from these prompts |
| E2-20 | Minor | TellingTime.tsx half-past diagnose | "The long hand is on 6. That is half past." |
| E2-21 | Minor | OrganizingData sort story | "Count each kind. Watch the picture graph fill up." |
| C2-25, C2-26, C2-27 | Polish | per curriculum report | as written (C2-27: number the dashed apples so the row doesn't read "1, 2, 3, 13, 14") |
| E2-22, E2-23, E2-24 | Polish | per English report | as written |

Open for the hand check: the floating number pad next to the clock on "What time is it?" (a shared change from
the MG5 session now opens it there).
