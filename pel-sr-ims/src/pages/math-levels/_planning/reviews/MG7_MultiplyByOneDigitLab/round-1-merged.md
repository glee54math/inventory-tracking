# MG7 Multiplying Bigger Numbers: round 1 merged fix list

Sources: `round-1-curriculum.md` (C1-xx) and `round-1-english.md` (E1-xx). Full details, file:line and suggested rewrites are in those reports. Counts after merging: Blocker 0 · Major 14 · Minor ~24 · Polish 8 · Ask user 2.

## Major (fix all)
| # | Finding | Source |
|---|---|---|
| M1 | Yes/No claims lean to No (only 30–37% of claims are right). Make it 50% right in Practice, Tests and the Module Test, so always tapping No can't pass. | C1-01 (builder decision 9) |
| M2 | When the claim is right, the follow-up asks for n × m, which is the printed number. Ask for a step part instead (e.g. the carry or a part product), or for a different number, never the claim's own number. | C1-02 |
| M3 | The Check button and feedback card sit far below the line being filled (≈900 px on iPad Practice). Move the Check button and hint under the current line, or keep them fixed and visible while the iPad keyboard is up. Verify with screenshots at iPad size with the keyboard. | C1-03 |
| M4 | Unit 3 Check Q3: the right-tap replay and the wrong-tap show line give away the next box ("3 tens"). | C1-04 |
| M5 | Unit 4 Check Q4: the show line "Write 31" gives the follow-up answer. | C1-05 |
| M6 | Unit 1 Check Q3 prints "Break 38 apart: 30 and 8" and then asks for the 8. The picture also shows it. | C1-06 + E1 out-of-lane note |
| M7 | The Unit 5 Watch shows only an "about right" case. Add a "not about right" example (other numbers than the Check). | C1-07 |
| M8 | "Close" for "about right" isn't one rule. Use one rule for both directions. Wrong claims must not be decidable by counting digits; use the same digit count most of the time. | C1-08 |
| M9 | A box with 0 tens is tested in the Unit 2 Test but never practiced. Let Practice `box` draws include 0 tens (or drop it from the Test). | C1-09 |
| M10 | Unit 3 Compare ways: "I never have to carry." is marked false for the box way on 47 × 6, but that is true. Replace it, e.g. "I never have to multiply." (false). | C1-10 + E1-05 |
| M11 | The place-mat Rewrite caption always says "The tens/hundreds are the carry", even for 1 (e.g. "1 ten + 0 ones. The tens are the carry."). Use the singular rule from `mbKit.tsx:122`. | E1-01 |
| M12 | The Rewrite hint says "from 1 tens". Number and place word must agree. | E1-02 |
| M13 | The box hint says "100 is 1 hundreds". | E1-03 |
| M14 | Unit 3: the step name says "write the tens digit" but the hint says "write the ones digit". Unit 4 says "Keep the tens in your head" at the tens place, where the number kept is hundreds. Use one wording, e.g. "write the last digit, carry the rest", and say "keep the hundreds" where it applies. | E1-04 + C1 minor |

## Minor (fix)
- Every place-word slip: "the tens you carried" when 1 or 0 was carried (E1-06), the lowercased way name in "true for stack it" (E1-07), "whole parts" (E1-08, read-aloud homophone), passive voice (E1-09), names repeating in claim questions (E1-10), "Ben found 58 × 6 in their head" (E1-11), "Use the head cloud." before the cloud is named (E1-12), the missing noun after "in one" and rows called groups (E1-13), Unit 5 Q2 asking "Is it about right?" and then wanting a number (E1-14).
- Test no-repeat: compare numbers, not question words, so no fact repeats and no answer is printed in another question (C1 minor).
- Spread out the typed answers: the carry is 1 in about 60% of draws, and ×2 is 60% of no-carry problems (C1 minor).
- Box widths give away whether the answer is 100 or more: make them neutral (C1 minor).
- Fading streak: count clean problems per bucket, not per unit, if simple. Otherwise note why not (C1 minor).
- Stage B draws should include a 0 in the middle, because the Test does (C1 minor).
- Unit 4 writes facts as "6 × 8" while Units 1–3 write "8 × 6". Make them match Units 1–3 (digit × multiplier), so the student sees the same order across units (C1/E1 note). This overrides builder decision 6.
- Every other C1 and E1 Minor and Polish item that is mechanical, as listed in the two reports.

## Decided without asking (saved rules / arithmetic)
- **Joined lines:** 3-digit problems drop to 7 lines (9 − 2 = 7). The plan's "6" was an arithmetic slip. Keep 7 and fix the wording in plan.md.
- **Claim split:** 50% right (M1), per the honest Yes/No design.
- **Unit 1 Test carry note:** stays violet (builder decision 10). Polish only.

## Ask user (Mr. Lee)
- A1: Compare ways is now an optional Explore button (builder decision 4). Should it be required?
- A2: The Unit 5 Check Q2 repeats Q1's 48 × 6. Should it get new numbers?

**Mr. Lee's answers (2026-12-11):**
- **A1 → Required Practice type.** Compare ways becomes a required Practice bucket in Unit 2 (box vs written steps) and Unit 3 (break apart vs stack). It draws new numbers each time and counts toward stars.
  - Both ways are graded as normal work.
  - The pick + reason stays ungraded (never affects stars or tries).
  - The Explore button can stay as a preview or go.
  - **Constraint:** in Unit 3, Stage A plus the Compare bucket must still top out at 3 stars, and stars 4–5 must still need Stage B. With 8 buckets, 5 mastered gives ceil(5·10/16) = 4, so this needs a fix. Examples: unlock the Compare bucket with Stage B, or count it in the Stage B group.
  - Re-check the star math in Unit 2 too.
- **A2 → New numbers.** Unit 5 Check Q2 gets its own story, e.g. 52 × 7 = 364 with a wrong claim. Not a Watch number and not Q1's numbers. Update plan.md.
