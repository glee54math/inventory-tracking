# MG8 Dividing Bigger Numbers: round 2 merged fix list (2026-12-11)

Sources: `round-2-curriculum.md` (round-1 items: 36 Fixed, 2 Partly, 1 new problem; new: 0 Blocker, 4 Major, 5 Minor, 1 Polish) + `round-2-english.md` (29 of 30 Fixed, 1 new problem; new: 0 Blocker, 0 Major, 6 Minor, 5 Polish).
All items → Fix. Lead's calls (Mr. Lee away; easy to undo; listed in summary.md):
- L7 (C2-03): Ben's claim pool also includes answers with no 0 (856 ÷ 4 = 214, wrong claim adds a 0: 204). Target 40–60% for both "has a 0" and "a 0 in the tens" shortcuts.
- L8 (C2-04): add an "Is it right?" Practice kind to Unit 5 Stage A (Zoe), with mixed wrong claims (as L7); its right-claim follow-up asks a box the claim doesn't print (the bring-down number or the last subtraction). Re-check the Stage B unlock math. Same reason as L4: every Test kind is practiced.
- L9 (C2-07): on Stage B and Tests, a top box over every digit; a box over a digit that doesn't share may stay empty (or 0) and is never marked wrong. Stage A keeps its layout.
- L10 (C2-08): keep grading every bracket box on Tests (Mr. Lee's rule: Tests may need every practiced step; Practice grades them too). Option (b) "grade only top + R" noted for him.
- L11 (E2 note, 13A): in "how many groups" stories the groups come first: 47 stickers, 6 in each bag → "7 × 6 = 42" ("7 bags of 6"), check "7 × 6 + 5 = 47"; number-line captions "7 jumps of 6".

| ID(s) | Sev | Where | Problem | Agreed change |
|---|---|---|---|---|
| C2-01 + (C1-05 new problem) | Major | `bagsFrames` hideTotal | "35 used" prints step 1's answer | Hide `run` / per-round work text on left/answer/check frames in hideTotal; keep in Show me; optional hint frame rings one bag. |
| C2-02 (C1-09 partly) | Major | Unit 1 Practice "Is it right?" | Wrong-claim replay ends on both follow-ups' answers | Check's pattern: play to Mia's rounds (the pile still holding cr, ringed); never show `rounds[last]` before the follow-ups, hints included. |
| C2-03 (C1-13 partly) | Major | Unit 3 Practice, Test q4/q8, Module q8 | Where the 0 is decides Ben | L7. |
| C2-04 | Major | Unit 5 Practice / Test q5, q9 | Zoe never practiced; 0 decides; follow-up copied | L8. |
| C2-05 | Minor | `GroupsYouKnow.tsx:355`, `GroupsYouKnowTest.tsx:22` | Fits follow-up always pick − 10; No has no replay; "100 groups" | too-many pick t+10 or t+20; ~1/3 fitting picks smaller; a "too many" frame played on wrong tap and Show me; t ≤ 80. |
| C2-06 | Minor | Unit 1 story step 2, right claims Units 1–3 | Check step's answer is the printed n; sharing picture | Multiply box first on every path ("d × q = ☐", then "+ r = ☐"); Units 2–3 right claims over `checkRowsFrames`, add step at `same` with a two-frame Show me. Groups order per L11. |
| C2-07 | Minor | `ddKit.tsx:418` | Box layout tells where to start | L9. |
| C2-08 | Minor | `ddTest.tsx:83` | Every box graded | L10: no code change. |
| C2-10 | Minor | Unit 1 Check Q3 Look here | Says the opposite of Mia's case | Own look: "Look here. What is left over must be less than the number of bags." for Q3 and its first follow-up. |
| E2-01 | Minor | `ddScenes.tsx:654` | "The 0 hundreds are 0 tens." | At 0: "4 − 4 = 0. Nothing is left. Bring down the 1: 1 ten." |
| E2-02 | Minor | `ddScenes.tsx:473`; `ShareBigger.tsx:30, 315`; `ShortWay.tsx:30, 36`; vocabulary.md | "won't share" | One wording: "1 ten is not enough for 4 groups." (+ rewrites in the report). |
| E2-03 | Minor | `LeftOver.tsx:398, 406` | "groups" over bags | "How many are in the 5 bags? ☐"; hints with "bags". |
| E2-04 | Minor | `GroupsYouKnow.tsx:110, 360`; `GroupsYouKnowTest.tsx` | "Does it fit?" vague; Test differs | "Does 120 fit in 156?" in Practice, Check and Test. |
| E2-05 | Minor | `ddKit.tsx:665`; `GroupsYouKnow.tsx:260` | "156 left." before any pick; prompt twice | "156 inside the box. Pick some groups of 4." / "Pick more groups of 4." (keep C1-16: no remaining number printed after a pick, since the student types it). |
| E2-06 | Minor | `ShareTensOnes.tsx:281, 283`; `ShareBiggerTest.tsx:33` | "the tens left over" at 1 | placeWord(1, …). |
| C2-09 | Polish | `.brk-pc` | 4 px overhang | Shift the first product box / minus into the divisor padding. |
| E2-07, E2-08, E2-09, E2-10, E2-11 | Polish | as listed | small wording | As in the English report (E2-08: drop the ☐ from the prompt if the engine allows, else "Type it here: ☐"). |

## Proposed rule / guideline changes (Stage 6)
English: check every template at 0 as well as at 1; never "a ten won't share". Curriculum: none new beyond round 1's list (C2-04 repeats round 1's "every Test kind is practiced").
