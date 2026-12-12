# MG8 Dividing Bigger Numbers: Round 2 fixes (2026-12-11)

Fixer: math-lab-fixer. Source: `round-2-merged.md`, including the Lead's calls L7–L11, plus the Lead's calls L12–L14 on this report's Needs decision items (section 7). Details came from `round-2-curriculum.md` and `round-2-english.md`. Nothing is committed.

## 1. Summary

| | Count |
|---|---|
| Fix items in the merged list | 21 IDs (10 C2, 11 E2), plus L7–L11 |
| Fixed | 20 |
| No code change, as the list says | 1 (C2-08, per L10) |
| Needs decision | 0 (the 3 items were decided by the Lead as L12–L14; see section 7) |
| Shared files changed | 0 |

## 2. Items

All paths are under `src/pages/math-levels/MG8/OneDigitDivisionLab/` unless a path says otherwise.

| ID | Status | Change | Where |
|---|---|---|---|
| C2-01 | Fixed | When `hideTotal` is on, the purple "N used" counter is cleared from the left-over frame onward. The left-over, answer and check frames no longer print step 1's answer. Show me still plays the rounds with the counter. | `diagrams/ddScenes.tsx:103` (`bagsFrames`) |
| C2-02 | Fixed | A wrong claim's replay now follows the Check's pattern. Step 1 plays to Mia's last round (`rounds[last-1]`) with her pile ringed (ids d0..d(cr-1)). Step 2 starts at `rounds[last]` only after step 1 is answered. Neither the replay nor a hint shows the last round before the follow-ups. | `units/LeftOver.tsx:374-387` |
| C2-03 + L7 | Fixed | Ben's claim pool now has two shapes in equal parts. "zero" answers have a 0 in the tens (408 ÷ 2 = 204). "none" answers have no 0 (856 ÷ 4 = 214). Half of each shape has a remainder. Wrong claims: 25% wrong ones digit. Otherwise a 0 answer drops the 0 (204 → 24), and a no-0 answer adds a 0 (214 → 204). Round 1's "move the 0" case was dropped, because a 0 in the ones digit was always wrong, which was a new tell. Practice, Unit 3 Test q4/q8 and Module q8 all use `zeroClaim`. | `ddLogic.ts:343, :352` (`drawClaimPool`), `:397` (`zeroClaim`), `addZero`; `units/ShareBigger.tsx:265`; `units/ShareBiggerTest.tsx:26` |
| C2-04 + L8 | Fixed | New Unit 5 Practice kind "Is it right?" (bucket `claim`, problem type 2 of 3) with Zoe's claims from `zeroClaim`. Step 1 is Yes/No. Step 2 asks "On the bracket, after the tens, how many ones are there to share? ☐". Neither the claim nor the problem prints that number. Step 3 for a right claim is "Check by multiplying: d × q = ☐". For a wrong claim it is the answer pair. The picture is the bracket. Half the draws show the words plan. The Test's `zoeClaimQ` uses the same follow-up. Stage B unlock: see section 7, item 1. | `units/ShortWay.tsx:192-194` (`U5_BUCKETS`, `STAGE_B_TYPES = [2]`), `:232` (`claimProblem`), `:298`; `units/ShortWayTest.tsx:28` |
| C2-05 | Fixed | New `leePick`. For a pick that fits: a third of the time it uses a smaller tens number (when the biggest is 20 or more); otherwise the biggest. For a pick that is too many: biggest + 20 (half the time, when the biggest is 70 or less), otherwise biggest + 10. The fits bucket's n is capped at 89, so a pick is never more than 90. On a wrong "Yes" tap and on Show me, a "too many" frame plays: "4 × 50 = 200. 200 is more than 156. That is too many." Then the box plays the biggest picks. | `ddLogic.ts:412`, `:425` (`leePick`); `diagrams/ddScenes.tsx:582-586` (`boxFrames` `over`); `units/GroupsYouKnow.tsx:354` (`fitsProblem`); `units/GroupsYouKnowTest.tsx:27` |
| C2-06 + L11 | Fixed | The multiply box comes first on every check path. Unit 1 stories: "Check by multiplying: 4 × 9 = ☐", then "Add the 2 left over: 36 + 2 = ☐". A "how many groups" story writes the groups first ("7 × 5"). Units 1–3 right claims follow the same order. Units 2–3 right claims play over `checkRowsFrames`: the multiply step rings the rows; the add step sits at `same`, and its Show me has two frames. | `units/LeftOver.tsx:303-316`; `units/ShareTensOnes.tsx:305`; `units/ShareBigger.tsx:271` |
| C2-07 + L9 | Fixed | `bracketStages(n, d, { allTop })` adds a lead box (`qz0…`) over each first digit that doesn't share. It has answer 0, `blankOk`, and is never marked wrong. Stage B and Tests use `allTop`. Stage A ("Steps named") keeps its layout. If a student types a number other than 0 there: "1 is less than 4. Nothing goes on top of it. Leave it empty." | `ddKit.tsx:337-346`, `:410`; `ddTest.tsx:74` |
| C2-08 + L10 | No change | Every bracket box is still graded on Tests (Mr. Lee's rule: Tests may need every practiced step). Option (b), "grade only the top and R", is noted for him. A code comment marks it. | `ddTest.tsx:71-74` |
| C2-09 | Fixed | Bracket grid columns go from 44 px to 54 px, so the outside minus fits in its column and the first product box no longer hangs past the bracket. This is lab CSS only. | `ddKit.tsx:464` |
| C2-10 | Fixed | New look `LOOK.miaLeft`: "Look here. What is left over must be less than the number of bags." Used for Check Q3 and its first follow-up. | `units/LeftOver.tsx:28, :164, :175` |
| E2-01 | Fixed | At 0: "4 − 4 = 0. Nothing is left. Bring down the 1: 1 ten." | `diagrams/ddScenes.tsx:691-692` (`bracketFrames`) |
| E2-02 | Fixed | One wording: "1 ten is not enough for 4 groups." Used in the mat Watch, the Unit 3 and Unit 5 Look here lines, the 412 ÷ 4 Watch and the Key Idea. At 0 tens: "There are 0 tens." | `diagrams/ddScenes.tsx:500`; `units/ShareBigger.tsx:31`, Key Idea `:331`; `units/ShortWay.tsx:31, :37` |
| E2-03 | Fixed | "How many are in the 4 bags? ☐". Hint: "4 bags of 7. …". The Look here rings the first bag. | `units/LeftOver.tsx:423` |
| E2-04 | Fixed | "Does 120 fit in 136?" in Check Q3, Practice and the Test. | `units/GroupsYouKnow.tsx:111, :367`; `units/GroupsYouKnowTest.tsx:27` |
| E2-05 | Fixed | First pick: "156 inside the box. Pick some groups of 4." Later picks: "36 left. Pick more groups of 4." The step line says it once: "Use facts you know. Stop when less than 4 is left." C1-16 is kept: after a pick, the remaining number shows only after the student types it. | `ddKit.tsx:682`; `units/GroupsYouKnow.tsx:262` |
| E2-06 | Fixed | `placeWord(1, …)` gives "the ten left over" at 1, in the Unit 2 claim explain and Show me and in the Unit 3 Test follow-up. | `units/ShareTensOnes.tsx:282-284`; `units/ShareBiggerTest.tsx:31` |
| E2-07 | Fixed | "47 stickers. Put 6 in each bag. Each jump is one bag of 6." The jumps are written groups first: "7 jumps of 6: 7 × 6 = 42". Check: "7 × 6 + 5 = 47". | `diagrams/ddScenes.tsx:204-234` (`jumpsFrames`) |
| E2-08 | Fixed | "What number goes in the blank?" The prompt has no second ☐; the ☐ is in the equation. | `units/LeftOver.tsx:414` |
| E2-09 | Fixed | "Right! The ones digit of Ben's answer is wrong." / "Right! The tens digit is not 0. Each group gets some tens." / "Yes! Each place of Ben's answer is right." | `units/ShareBigger.tsx:282` |
| E2-10 | Fixed | Bracket diagnose: "That is the number you had. Multiply 4 × 3." Unit 2 hint: "Then add the 2 tens each group got." Zoe's Check Q3 why: "There are 2 tens. How many does each group get?" | `ddKit.tsx:377`; `units/ShareTensOnes.tsx:300`; `units/ShortWay.tsx:108` |
| E2-11 | Fixed | Piles are made, not filled: "How many piles can Leo make?" / "☐ piles made." New `Thing.fill` and `fillOf`. These are used by `storyPair`, Unit 1 stories, explains, wrap-ups and Test `storyQ`. | `ddLogic.ts:479`; `ddKit.tsx:274`; `ddTest.tsx` `storyQ` |
| L12 (Unit 5 stars) | Fixed | Zoe stays open from the start, but per 11A stars 4 and 5 need Stage B. The shell caps The Short Way at 3 stars until all 3 "Bracket only" kinds have their 2 clean solves, whatever other kinds are starred. Honest stars: when the cap hides a star the shared count would add, the solve says "progress", never a star. The Stage B lock is unchanged. | `MG8/MG8_OneDigitDivisionLab.tsx:60-65` (`stageBDone`, `SHORT_CAP`), `:76` (`starCount`), `:466` (`onSolved`); comment `units/ShortWay.tsx:186-191`; `plan.md` Stage B line |
| L13 ("ones to share") | Kept | No change. The math forces it, and it is still a real bring-down step. | — |
| L14 (R 0 right claims) | Kept | No change. The multiply box (d × q = ☐) comes first, so the student still does the work. | — |

## 3. Changed files

None are shared. `units/Divide.tsx` and `shared/diagrams/DivisionLadder.tsx` were not touched.

- `MG8/MG8_OneDigitDivisionLab.tsx`: header comment, and the L12 3-star cap for The Short Way (`stageBDone`, `starCount`, `onSolved`). The lock note is unchanged.
- `MG8/OneDigitDivisionLab/ddLogic.ts`, `ddKit.tsx`, `ddTest.tsx`, `diagrams/ddScenes.tsx`
- `MG8/OneDigitDivisionLab/units/`: `LeftOver.tsx`, `ShareTensOnes.tsx`, `ShareBigger.tsx`, `ShareBiggerTest.tsx`, `GroupsYouKnow.tsx`, `GroupsYouKnowTest.tsx`, `ShortWay.tsx`, `ShortWayTest.tsx`
- `_planning/Grade-4/OneDigitDivisionLab/plan.md`:
  - the Unit 5 Zoe kind (L8) and the star table
  - the L7 claim pool
  - C2-05 picks
  - C2-06 multiply first
  - L9 lead boxes, L10
- `_planning/Grade-4/OneDigitDivisionLab/vocabulary.md`:
  - E2-01/02/03/04/05/07/08/09/11 and L11
  - "ones to share (after the tens)"
  - new avoided words: "won't share", "Ben's ones"
  - Round 2 Findings line

The shared files that show as modified in git (StepProblem, StepLines, types, mathSpeech, levelSubsections) were already modified before this round. I did not change them.

## 4. New or rewritten student text

- **Unit 1**
  - "What number goes in the blank?"
  - "How many are in the 4 bags? ☐" (hint "4 bags of 7. …")
  - "Check by multiplying: 4 × 9 = ☐" / "Add the 2 left over: 36 + 2 = ☐"
  - "How many piles can Leo make?" / "☐ piles made."
  - "Look here. What is left over must be less than the number of bags."
  - Jumps: "47 stickers. Put 6 in each bag. Each jump is one bag of 6." / "7 jumps of 6: 7 × 6 = 42." / "Check: 7 × 6 + 5 = 47. We get back to 47."
- **Unit 2**
  - "Right! Sam forgot the ten left over." (at 1)
  - "Share the 40 ones. Then add the 1 ten each group got."
- **Unit 3**
  - "1 ten is not enough for 4 groups. … Keep the 0." / "There are 0 tens."
  - Key Idea: "Share one place at a time. If a place is not enough for every group, each group gets 0 there. Keep the 0."
  - Ben: "Right! The ones digit of Ben's answer is wrong." / "Right! The tens digit is not 0. Each group gets some tens." / "Yes! Each place of Ben's answer is right."
  - "Share the tens. Break the 2 tens left over into ones: 2 tens + 4 ones = ☐ ones"
  - Rows: "Multiply the hundreds. 4 × 2 hundreds = 8 hundreds." / "800 + 32 = 832. So 4 × 208 = 832."
  - Test follow-up: "674 ÷ 5. Break the 2 tens left over into ones. How many ones are there to share?"
- **Unit 4**
  - "136 ÷ 4. Lee picks 30 groups: 4 × 30 = 120. Does 120 fit in 136?"
  - "4 × 50 = 200. 200 is more than 156. That is too many."
  - "156 inside the box. Pick some groups of 4." / "36 left. Pick more groups of 4."
  - "Use facts you know. Stop when less than 4 is left."
- **Unit 5**
  - "4 − 4 = 0. Nothing is left. Bring down the 1: 1 ten."
  - "Look here. 1 ten is not enough for 4 groups. Write 0 on top."
  - "That is the number you had. Multiply 4 × 3."
  - Zoe: "Zoe says 471 ÷ 4 = 117 R 3. Is Zoe right?" / "On the bracket, after the tens, how many ones are there to share? ☐" / "Check by multiplying: 4 × 117 = ☐"
  - Lead box: "1 is less than 4. Nothing goes on top of it. Leave it empty."
  - "There are 2 tens. How many does each group get?"

english-check (grade 4): 0% over the limit. Its flags are benign. The "if-first" flag is on the Key Idea sentence the list asked for.

## 5. Verification

- `npx tsc --noEmit -p tsconfig.app.json`: clean.
- eslint: 0 errors. The only warnings are the known react-refresh pattern.
- `vite build`: clean ("built in 34s").
- No Test file imports its unit file. Units import their Tests, as before.

- **L12 re-check:** `tsc` clean, eslint 0 errors, `vite build` clean. A quick check with the shared star math and the cap gives:

  | Kinds done | Stars without the cap | Stars shown |
  |---|---|---|
  | "Steps named" only | 3 | 3 |
  | "Steps named" + Zoe | 4 | 3 |
  | "Steps named" + Zoe + 2 of "Bracket only" | 4 | 3 |
  | "Steps named" + all "Bracket only" | 4 | 4 |
  | All 8 | 5 | 5 |

  A second clean Zoe solve under the cap: the shared outcome is "star", and the shell turns it into "progress".

### Brute force: claims and picks (20,000 draws each)

| Re-run | "has a 0 → Yes" right | "a 0 in the tens → Yes" right | Yes overall | Pass |
|---|---|---|---|---|
| C2-03 Ben Practice | 50.4% | 50.4% | 50.6% | Pass |
| C2-03 Ben Test generator | 49.8% | 49.8% | 49.9% | Pass |
| C2-04 Zoe Practice | 50.7% | 50.7% | 50.4% | Pass |
| C2-04 Zoe Test generator | 50.1% | 50.1% | 49.8% | Pass |

- **Claim follow-ups:**
  - Zoe's Test follow-up answer is printed in the claim 0 times, and it equals the claim's first digit 0 times. Pass.
  - Ben's Test follow-up answer is printed 0 times. Pass.
  - "A 2-digit claim → No" is right 100% of the time, but only on drop claims, about 19% of draws. It is the "too small" reason the lab teaches.
- **C2-05 fits:**
  - Yes is 50.2%; the Test generator gives 50.8%.
  - 30.0% of fitting picks are smaller than the biggest.
  - Too-many offsets: +10 in 5,604 draws, +20 in 4,357 (Test: 5,537 / 4,299). The follow-up answer is no longer always pick − 10.
  - The biggest pick is 90.
  - Every "No" has a replay frame. Pass.
- **C2-06 multiply box first:**
  - 10,000 / 10,000 Unit 1 stories, 5,071 / 5,071 Unit 1 right claims, 4,989 / 4,989 Unit 2 right claims, 10,111 / 10,111 Unit 3 right claims.
  - Groups stories write q × d in 4,998 / 4,998. Pass.
- **Practice sweep:** 72,000 draws (3,000 per bucket). Reserved Watch and Check numbers drawn: 0. Real grammar flags: 0. A regex flagged 1,032 "the tens left over … 1 ten" hits; checked by hand, they are the plural at 4 tens next to "1 ten" each. E2-06 is 0 bad of 3,693 draws with 1 ten left.

### Brute force: Tests (4,000 sittings each, Units 1–5 and Module)

- Repeated problems: 0 in every Test. Pass.
- A final answer printed in another question: 0 in every Test. Pass.
- Sittings with all Yes or all No: 0. Yes per slot: 49.3–50.8%. Pass.
- The top answer per slot is at most 32.1%; the highest are Unit 2 q5/q9 and Module q5, the Yes/No slots. Pass (≤ 40%).
- Unit 5 bracket boxes with one value over 40%: only boxes the problem kind forces (a 0 on top in "a 0 on top", R 0, a last subtraction of 0), as in round 1.
- L9: 15,138 / 15,138 Test bracket questions whose first digit doesn't share have a top box over it. There are 0 extra boxes.

### Screenshots: `screenshots/round-2-fixes/`

These come from a temporary harness at 820×1180 that rendered the real scene frames and `StepProblem` with the lab CSS. The harness is now deleted.

| File | Shows | Result |
|---|---|---|
| `r2-findstart.png` | C2-01: 38 ÷ 5 find the start, left-over frame. No "35 used" counter and no total. | Pass |
| `r2-mia.png` | C2-02: the wrong-claim replay end at Round 5 ("20 used"), with Mia's 6 still in the pile, ringed | Pass |
| `r2-fitsover.png` | C2-05: "4 × 50 = 200 is too many." frame | Pass |
| `r2-rows.png` | C2-06: 832 ÷ 4 rows with 208 in each row, "800 + 32 = 832" | Pass |
| `r2-jumps.png` | L11 / E2-07: "Check: 7 × 6 + 5 = 47" | Pass |
| `r2-b412.png` | E2-01: "4 − 4 = 0. Nothing is left. Bring down the 1: 1 ten." | Pass |
| `r2-zoe.png` | L8: Unit 5 "Is it right?" Practice (Zoe, bracket picture) | Pass |
| `r2-stageb.png` | L9 / C2-09: Stage B 3,540 ÷ 6 with a top box over the 3; no product box hangs past the bracket | Pass |
| `r2-test.png`, `r2-test-lead-empty.png` | L9: Test 156 ÷ 4, with a top box over the 1. With that box left empty and the rest right, the question is marked right ("39 R 0"). | Pass |

## 6. Noticed, not fixed

1. **Unit 1 lines Step 4 and the Unit 1 Check Q1 check were not split.** These are the one-line "Check by multiplying. 6 × ☐ + ☐ = ☐" in the lines board and "Check by multiplying: 5 × 4 + 3 = ☐" in Check Q1. C2-06 named stories and right claims, so I left these as they are. Where: Unit 1 → Practice → lines problems; Unit 1 → Check Q1 part 4 (`units/LeftOver.tsx:137`).
2. **Unit 5 Test `zoeClaimQ` draws its Yes/No from `claimRight()` only inside a sitting.** Outside a sitting, the generator is a fair coin (50.8%). This is as designed.
3. **The 412 ÷ 4 bracket picture note** at the 0 frame still says "4 − 4 = 0 hundreds. Bring down: 1 ten" in the picture, while the caption says "Nothing is left." The two agree, and E2-01 named only the caption. Where: Unit 5 → Explore → "412 ÷ 4: a 0 on top" (`diagrams/ddScenes.tsx` `bracketFrames`, `pv` note).

## 7. Needs decision (decided by the Lead: L12–L14)

The three items below were sent as Needs decision. The Lead decided them; they are kept here as the record.

- **L12 → item 1:** keep Zoe open from the start, and cap Unit 5 at 3 stars until "Bracket only" is done (11A). Applied; see the L12 row in section 2.
- **L13 → item 2:** keep the follow-up as it is. The math forces it, and it is still a real bring-down step.
- **L14 → item 3:** keep it. The multiply box comes first, so the student still does the work.

1. **Unit 5 star math with Zoe.**
   - Zoe's "Is it right?" is open from the start and is not part of the Stage B lock. So Stage A's 4 kinds plus Zoe give 4 of 5 stars before Stage B opens. Before this round, Stage A alone gave 3.
   - Stage B still opens after the same 4 Stage A kinds. Zoe is not needed to unlock it.
   - Other choice: open Zoe together with Stage B, so Stage A alone stays at 3 stars and Zoe comes after the student has done the bracket alone.
   - Where: Unit 5 → Practice → problem type picker. `units/ShortWay.tsx:192-194` (`U5_BUCKETS`, `STAGE_B_TYPES`).
   - How often: every student in Unit 5.
2. **Zoe's and Ben's "ones to share" follow-up.**
   - Its answer equals the last two digits of n in about 55% of draws (Zoe Practice: 54.8%).
   - The math forces this: when the tens digit of the answer is 0, nothing is left from the hundreds, so the ones to share are the last two digits of n.
   - The other choice, asking for the last subtraction instead, often gives the remainder, which a right claim prints.
   - Where: Unit 5 → Practice → "Is it right?" step 2; Unit 3 → Practice → Ben's claim step 2; Unit 3 / Unit 5 / Module Test claim follow-ups.
3. **Right claims with R 0: the multiply answer equals the printed n.**
   - "Check by multiplying: 4 × 208 = ☐" is 832, which the claim already shows.
   - It happens in about a quarter of right claims (Zoe Practice: 5,022 of 20,000 draws) and in 24.7% of Unit 1 stories.
   - Real typed work is still elsewhere in each problem: the ones to share, or the story answer.
   - Choices: keep it (the check is "we get back to n"), or ask for one partial product instead when R is 0.
   - Where: Unit 1 → Practice → stories; Units 2, 3 and 5 → Practice → "Is it right?" right claims.
