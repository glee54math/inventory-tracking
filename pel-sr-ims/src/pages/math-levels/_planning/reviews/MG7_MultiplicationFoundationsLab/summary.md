# MG7 Multiplication Foundations — review summary (2026-12-06)

**Plan:** the mockup was answered by Mr. Lee. Decision 8B keeps "times as many" informal, decision 10B checks the strategy every time, and the rest are A. The Fact Warm-up spec is in `fact-warmup-spec.md`.

## Rounds
| Round | Found | Fixed | Skipped |
|---|---|---|---|
| 0 (build) | Open: picture size at 820 px, no rings on one-layer pictures, Fact Warm-up edge cases | — | — |
| 1 | 0 Blocker, 15 Major, 27 Minor, 9 Polish | 51 | C1-21 Test slot (a Test can't hold an ungraded pick) |
| 2 | 2 Major, 12 Minor, 8 Polish | 22 | — |
| 3 (final) | 1 Major, 9 Minor, 7 Polish, plus L3-01 | 18 | — |

## Main fixes
- Tests no longer print another question's answer (it happened in 19–33% of sittings, now 0).
- Ask pictures no longer print the answer.
- Keywords no longer decide add vs. multiply.
- Students pick the pair in "three numbers".
- The strategy is asked before the claim.
- Twin questions no longer hide products.
- Even/odd answers are now 50/50.
- Check replays stop before the next step's answer.
- Picture plans start one frame before the action.
- The Fact Warm-up wording was fixed.

**Shared changes from this lab:**
- The two-part Test lock (part 1 locks once its follow-up shows; Next stays grey while part 1 is empty).
- Select-then-Next for part-1 choices.
- The wrong-choice line "Not that one. Look again."
- The Fact Warm-up and the Fact Warm-up Report.

## Lead's calls (Mr. Lee away), shown on the rule page
C1-10, E1-01, C1-21, E1-13, C1-26, E1-20, C2-01 (A+B), C2-09, C3-01, C3-03, C3-04, E2-30, E3-49, L3-01.

**Confirmed by Mr. Lee 2026-12-07** (rule page `AllLabs_RuleProposals_2026-12-06/`, card B3: "OK, keep them all"). Also from that page: "the first number is the groups" is now a strand rule for grades 3–5 (R1, `strands/multiply-divide.md`), and ☐ is "the blank" in grades 3 and up (A1).

## Still open
- Unit 3 Check question 4 ends on a Yes/No with no follow-up.
- In Unit 4, the replay after a wrong near-fact tap is a still picture, not a moving one.
- The Fact Warm-up countdown speaks only when auto-read is on.
- Quitting a warm-up logs nothing.
- The 3-second "known" line (`FACT_KNOWN_MS`).
- A pass in the live app and on a real iPad.

## Files
- Round reports: `round-0-build.md`, `round-{1,2,3}-{curriculum,english,merged,fixes}.md`
- `mockup/` (including `answers.json`)
- `fact-warmup-spec.md`
- `screenshots/` (kept)
