# MK2 Explore animations, round 3 (final) merged fix list (2026-12-01)

Sources: `anim-round-3-curriculum.md` (0 Blocker, 0 Major, 3 Minor, 2 Polish) and
`anim-round-3-english.md` (0 Blocker, 2 Major, 1 Minor, 3 Polish). Final round: these fixes
are applied without another review round.

## Mr. Lee's decision (2026-12-01)
- **C3-03 + E3-27 → Fix, count on:** Unit 5 adding facts count on like Units 1, 2, 4 (Look
  here, Explore demo, Practice Show me, show-its, Key Idea, Test hints if they say how to
  count); facts with 0 unchanged; answers unchanged.

## Fix list
| ID(s) | Sev | Where | Decision | Change |
|---|---|---|---|---|
| E3-22 | Major | U2 "More come" Watch `WordProblemsWithin10.tsx:181` | Fix | Lead line finishes before the count (kit wait-on-voice or longer first wait); words stay |
| E3-23 | Major | shared `StepProblem.tsx:244–248` | Fix | K–1 wrong branch uses `s.diagnose?.(v) ?? EARLY_WRONG`, so step messages reach the child (MK2 U4 "Stop at 10…"). Check every K–1 lab using diagnose (MG1, MK1–MK4, MG2) for messages that will now appear; make sure they are K–1 plain and don't give the answer; list them in the fixes report. |
| C3-01 | Minor | U2 Check 1 | Fix | Feedback for typing the start (3) and only the new ones (2), like U1 Check 1 |
| C3-02 | Minor | U2 Key Idea | Fix | Count on |
| E3-24 | Minor | U2 Look here `:37`, nudge `:62` | Fix | "Look here. Start at the blue dots. Count on."; shorten nudge |
| C3-04 | Polish | U6 Look-here play | Fix | Don't say "Count the ones." when the count is skipped |
| C3-05 | Polish | U2 add-to Show me | Fix | `holdFor(b)` like U1 |
| E3-25 | Polish | U6 Check 4 show-it `TeenNumbers.tsx:104, :123` | Fix | "Start at 10. Count on: 11, 12, 13." |
| E3-26 | Polish | vocabulary.md row 15 | Fix | Update |

## Rule proposals (Stage 6, for Mr. Lee)
Curriculum R2–R10 (incl. R10: one counting strategy per picture across a lab; R7 extension:
count-on steps name the common wrong answers); English guideline proposals from all rounds.
