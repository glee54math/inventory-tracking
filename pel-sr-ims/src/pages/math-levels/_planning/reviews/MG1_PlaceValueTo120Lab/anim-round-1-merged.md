# MG1 Place Value to 120: Explore animations, round 1 merged fix list (2026-12-01)

Sources: `anim-round-1-curriculum.md` (0 Blocker, 3 Major, 10 Minor, 7 Polish) and
`anim-round-1-english.md` (0 Blocker, 0 Major, 3 Minor, 3 Polish).

## Mr. Lee's decisions (2026-12-01)
- **C1-01 + E1-03, narration → Fix (shared, all labs):** speak each step's caption as it
  appears, in the shared animation kit / ExploreCarousel, so MG1, MG2 and every later lab
  get it. Steps wait for the voice to finish (or a minimum time), so a play gets a bit longer.
  Respect the lab's existing read-aloud / mute settings and reduced motion. MG2's players
  must speak too (shared change); keep their captions as they are.
- **Check gate → Fix (shared, K–5):** on a unit's first visit, the Check for Understanding is
  greyed with "Watch first" until the **first** example of the Explore carousel has played
  once (shared `onFirstSeen` or equivalent). No wait on later visits or with reduced motion.
  Apply in MG1 and MG2 (both shells), and document in the builder rule.

## Fix list
| ID(s) | Sev | Where | Problem | Decision | Change |
|---|---|---|---|---|---|
| C1-01 + E1-03 | Major | shared/anim | Animations silent | Fix | See decisions above |
| C1-02 | Major | MG1 U4 Explore | No moving picture for adding tens | Fix | 4th tab 34 + 20: marker goes down two rows while 2 sticks slide in; "34 + 20 = 54" after the picture. Check no CFU answer is 54 on that screen. |
| C1-03 | Major | MG1 U3 Look here | Pointers go to still pictures | Fix | Check 2 (71/74) → "42 and 45" tab; check 3 (82/28) → "36 and 63" tab; add a "53 and 53" (equal) tab for check 4, unless that gives the check's answer away, then pick other equal numbers. |
| C1-04 | Minor | MG1 U3 | ">" drawn by turning "<" breaks under reduced motion | Fix | Render the final sign directly when reduced motion is on. |
| C1-06, C1-07 | Minor | MG1 U2 Build 70, U4 | Words with no picture change | Fix | Per the curriculum report (e.g. empty ones place glows; the ones digit glows as it stays). |
| C1-08 | Minor | MG1 U4 check 3 step | Pointer line about the wrong idea | Fix | Pointer line for "7 tens is what number?" talks about counting tens by tens. |
| C1-09 | Minor | MG1 U4 check 4 | No Look here | Fix | Add one only if a spot teaches more/less by rows without giving 10 / less / more away; else Skip with reason. |
| C1-10 | Minor | carousel tabs | Tapping a tab shows an empty start, nothing happens | Fix | Tapping a tab plays that example (shared carousel). |
| C1-11 | Minor | MG1 U4 | Equation colors don't match the parts | Fix | Match tones. |
| other C1 Minor/Polish | — | — | — | Fix if small and safe | As in the curriculum report. |
| E1-01 | Minor | U3 `ComparingTwoDigitNumbers.tsx:143` | Unanswered "Same tens?" | Fix | "Same tens. Look at the ones. 45 has more ones. 42 < 45." |
| E1-02 | Minor | U1 `CountingTo120.tsx:244` | "past 100: 101" misheard | Fix | "After 100, go to the next row. 101, 102." |
| E1-04 | Polish | U3 captions | "Match the tens." tells child to act | Fix | "Look at the tens." / "Look at the ones." |
| E1-05 | Polish | vocabulary.md | Missing / duplicate rows | Fix | As in the English report. |
| E1-06 | Polish | Look here labels | "Explore: Watch, 10 more" reads as a list | Fix | Name the idea, MG2 style. |

## Proposed rule / guideline changes (Stage 6, wait for Mr. Lee)
See both reports' proposal sections, plus the two decisions above (narration spoken; first-example gate), which go into math-lab-builder.md now since Mr. Lee decided them.
