# MG8 Dividing Bigger Numbers: Round 1 fixes (2026-12-11)

Fixer: math-lab-fixer. Source: `round-1-merged.md`, including the Lead's calls L1–L6. Nothing is committed.

## 1. Summary

| | Count |
|---|---|
| Fix items in the merged list | 39 rows (41 IDs, with C1/E1 pairs counted once) |
| Fixed | 39 |
| Skipped, as the list says | 2 (C1-24, E1-03) |
| Needs decision | 0 |
| Shared files changed | 0 |

I also made one extra fix that came out of the screenshots (see X-01).

## 2. Items

All paths are under `src/pages/math-levels/MG8/OneDigitDivisionLab/` unless a path says otherwise.

| ID | Status | Change | Where |
|---|---|---|---|
| C1-03 | Fixed | When the student's fact is one short, the hint names the move and not the answer: "There is room for another group of 4. Try a bigger fact." The q diagnose on the bracket follows the same rule. | `ddKit.tsx:88`, `:354` |
| C1-09 | Fixed | Wrong-tap lines, praise and replays give only the reason, never the follow-up's number. Replays use show mode and end before the answer. | `ShareTensOnes.tsx` Check Q3/Q4 and claim; `ShareBigger.tsx` claim; `ShortWay.tsx:95` |
| C1-02 + L1 | Fixed | The Look-here lines have no numbers. Check Q1 is now 23 apples into 5 bags (4 in each, 3 left over), not the stickers from the Watch. | `units/LeftOver.tsx:79-98` |
| C1-01 + E1-12 | Fixed | "What do we call…" now asks over the Q1 apples picture at its left-over frame. The picture shows the left-over pieces; it no longer prints "the remainder". | `units/LeftOver.tsx` Check Q1 part 3 (`checkPic` ask `at.left` → `at.name`) |
| C1-05 + E1-05 + E1-10 | Fixed | Find the start: the total is ☐ everywhere in the picture (start, equation, and check "5 × 7 + 3 = ☐"). Practice has a one-step version and a two-step version. The Test asks "What number goes in the blank?" | `diagrams/ddScenes.tsx` `bagsFrames` `hideTotal`; `units/LeftOver.tsx:389`; `units/LeftOverTest.tsx` |
| C1-06 + E1-04 | Fixed | `jumpsFrames(..., { groups })` uses grouping captions: "Put 6 in each bag. Each jump is one bag of 6." / "So 7 jumps: 7 bags." / "That is not enough for another bag." A new Watch tab, "Put 6 in each bag. How many bags?", teaches it. Stories use these frames. | `diagrams/ddScenes.tsx:158-161`; `units/LeftOver.tsx` `exGroups` |
| E1-06 | Fixed | Key Idea: "The remainder is always less than the number you divide by." | `units/LeftOver.tsx:434` |
| C1-10 | Fixed | New `drawSpread` gives each first digit of the answer an equal share. One problem is capped at 2%; small pools can rise to at most 2.5%. An inner balance stops "1 ten left" from taking over. Numbers are in section 5. | `ddLogic.ts` `drawSpread`, `drawU2`, `drawU3`, `drawU5` |
| C1-11 + L2 | Fixed | Unit 2 Check Q2 is now 91 ÷ 7 = 13. | `units/ShareTensOnes.tsx:71, :86` |
| C1-13 | Fixed | Ben's wrong claims: 50% drop the 0, 25% move the 0 (280 for 208), and 25% have a wrong ones digit. Step 2 asks "Each group gets 0 tens. Break the X tens into ones: … = ☐ ones", so its answer changes from problem to problem. | `ddLogic.ts` `benWrong` / `benSays`; `units/ShareBigger.tsx` `claimProblem`; `units/ShareBiggerTest.tsx` `benClaimQ` |
| C1-16 | Fixed | In Box Practice, after each right pick the student types "What is left? 156 − 120 = ☐" before the next pick. Test box questions use the same lines: "Pick the biggest tens number." / "What is left." / "Pick the rest." / "Add the parts." / "Answer." | `ddKit.tsx:547-700` (`BoxPicks`, `boxLines`); `ddTest.tsx` `boxQ` |
| C1-17 + L4 | Fixed | New Practice bucket "Does it fit?" (`fits`, Yes 50%). The Test's Lee question draws from it. | `units/GroupsYouKnow.tsx:227, :349`; `units/GroupsYouKnowTest.tsx` `leePickQ` |
| C1-18 | Fixed | In Compare ways, the add step says only "Add the parts on top." The parts show only in the box picture, which is hidden during way 2. The plain box problem keeps its parts. | `units/GroupsYouKnow.tsx:252-255` (`hideParts`) |
| C1-19 + L3 | Fixed | Unit 4 Check Q1 is now 168 ÷ 7. | `units/GroupsYouKnow.tsx:93` |
| C1-21 | Fixed | Bracket Test questions use `BracketBoard` with names off, plain colors, no help, and every box shown, with prompt "Use the bracket. Fill in every blank." Every box is graded. The old `BracketBlank` is gone. | `ddTest.tsx:83-84` |
| E1-01 + C1-23 | Fixed | Hero: "Dividing Bigger Numbers. Share equally and find what is left over. Share one place at a time…" | `MG8_OneDigitDivisionLab.tsx:114` |
| E1-02 | Fixed | The labels are now "Steps named" and "Bracket only", and the lock note was rewritten. | `units/ShortWay.tsx:205`; shell lock note |
| E1-21 | Fixed | "Look at the hundreds: 2 hundreds. Can each of the 3 groups get 1 hundred?" | `units/ShareBigger.tsx:55` (`canEach`) |
| E1-22 + L5 | Fixed | The Test asks "Pick the biggest tens number that fits: 4 × ☐", and its answers are tagged. | `units/GroupsYouKnowTest.tsx:10` (`biggestTenQ`) |
| E1-23 | Fixed | "biggest ten" is now "biggest tens number" everywhere: `notBestLine`, `boxFrames`, Unit 4 text, Tests. | `ddKit.tsx`, `diagrams/ddScenes.tsx`, `units/GroupsYouKnow*.tsx`, `ddTest.tsx` |
| C1-04 | Fixed | The hint frames change on a miss. Step 1 shows a smaller fact that fits (`at.small`, which is always present now). Step 2 rings the q × d tick and n. | `units/LeftOver.tsx:46` (`jumpsPlans`) |
| C1-07 | Fixed | The Mia replay now plays rounds[4]→rounds[5] and ends with 6 still in the pile. | `units/LeftOver.tsx:156` |
| C1-12 | Fixed | Ones cubes use one layout: broken tens become blocks of 10, 3 per row. The plate width grows with the tens count. Screenshots: 98÷2, 95÷5, 79÷2. | `diagrams/ddScenes.tsx:288` (`oneSpot`) |
| C1-14 | Fixed | Each Unit 3 Test slot and Module q5–q7 draws Yes/No first (`claimRight()`), then a problem that fits. | `units/ShareBiggerTest.tsx:14`; `units/ModuleTest.tsx` |
| C1-15 | Fixed | The break-apart Show me starts at `at.start`. The enough replays and the Lee replays use show mode. | `units/ShareBigger.tsx:38-44`; `units/GroupsYouKnow.tsx` |
| C1-20 | Fixed | BoxPicks registers its Look here with `useCfuPointers` and `StuckBox`, so skip-then-miss works. Its own Look-here button was removed. | `ddKit.tsx:557, :691` |
| C1-22 | Fixed | Follow-up answers, biggest-tens answers and the quotient in `breakQ` are added to the `tagQ` answers. | `ddTest.tsx` `claimQ`; `units/ShareTensOnesTest.tsx`; `units/GroupsYouKnowTest.tsx` |
| E1-07 | Fixed | When used as a noun, "the left over" is now "the remainder". "left over" stays only after a number. | `ddKit.tsx`, `units/LeftOver.tsx`, `units/ShareTensOnes.tsx`, `units/ShareBigger.tsx` |
| E1-08 + L6 | Fixed | New `storyPair`: "☐ bags filled. ☐ apples left over." Grammar follows the answer. No "Fill in:" and no double colons. | `ddKit.tsx:272`; `ddTest.tsx` `storyQ` |
| E1-09 | Fixed | Plural wording: "1 pencil left over". | `units/LeftOver.tsx` story wrap-up |
| E1-11 | Fixed | "47 ÷ 6. Check it. 6 × 7 = ☐" | `units/LeftOverTest.tsx:25` |
| E1-15 | Fixed | "We can write it with R: … R is for remainder." "The short way" now means only the bracket. | `diagrams/ddScenes.tsx:116`; `units/LeftOver.tsx` Key Idea |
| E1-16 | Fixed | "Check by multiplying." replaces "Check with ×" everywhere. | `ddKit.tsx:113`; `diagrams/ddScenes.tsx` `checkRowsFrames`; units |
| E1-17 | Fixed | `placeWord`/`placeW` give "1 ten" / "2 tens" and "it" / "them". | `units/ShareTensOnes.tsx`, `units/ShareTensOnesTest.tsx`, `units/ShareBigger.tsx`, `units/ShareBiggerTest.tsx`, `ddKit.tsx` |
| E1-18 | Fixed | "the hundreds digit" | `ddKit.tsx:164` |
| E1-19 | Fixed | "Check: 4 × 39 + 0 = 156. We get back to 156. So … It is right." | `diagrams/ddScenes.tsx:240`; `units/GroupsYouKnow.tsx` prompt |
| E1-24 | Fixed | "{left} left. How many groups of 4? Use a fact you know." | `ddKit.tsx` `BoxPicks` |
| E1-25 | Fixed | Apples now go in baskets. Stage B says "Fill in the next blank." | `ddLogic.ts:409`; `units/ShortWay.tsx` |
| E1-26 | Fixed | "156 ÷ 4 the short way. This sign is the bracket. 156 goes inside. 4 goes outside." | `units/ShortWay.tsx:35` |
| E1-27 | Fixed | Stage A prompts say what to type, for example "Share 15 tens into 4 groups. How many in each group? Write it on top." | `ddKit.tsx:350` (`BStage.prompt`) |
| E1-28 | Fixed | The Key Idea was rewritten so "used" has one meaning. | `units/ShortWay.tsx` Key Idea |
| E1-29 | Fixed | "15 − 12 = 3 tens left. The 3 tens are 30 ones. Bring down the 6: 36 ones." For 1 ten: "The 1 ten is 10 ones." | `diagrams/ddScenes.tsx` `bracketFrames` |
| E1-31 | Fixed | `vocabulary.md` restructured (Shell / all units, each unit, "Words this lab avoids on purpose", Findings). Added: bracket, Steps named / Bracket only, fits / too many, the short way, remainder as a noun. | `_planning/Grade-4/OneDigitDivisionLab/vocabulary.md` |
| E1-13, E1-14, E1-30 | Fixed | "found", "too many", "Try a bigger fact.", "Give each bag 1 more.", "4 × 30 = 120 fits. 4 × 40 = 160 is too many." | `ddKit.tsx`, `units/LeftOver.tsx:165`, `diagrams/ddScenes.tsx` `boxFrames` |
| E1-20 | Fixed | R-form lines and captions always write R, including "R 0". Word form writes "with 0 left over". | `diagrams/ddScenes.tsx` `platesFrames`/`matFrames`/`boxFrames`/`bracketFrames`; `ddKit.tsx` |
| C1-24 | Skipped | As the list says: Mia's claim covers it. | — |
| E1-03 | Skipped | As the list says: the shell label is shared. | — |
| X-01 (new) | Fixed | Found in the screenshots: on the bracket board (Watch "Steps named" and Tests), a one-digit product box was squeezed to about 20 px by the minus sign, which is hard to tap on an iPad. The minus now sits outside the box, so every box keeps its full 44 px. This is lab CSS only. | `ddKit.tsx:421` (`brk-pc`); `MG8_OneDigitDivisionLab_styles.css:248-261` |

## 3. Changed files

None are shared. `units/Divide.tsx` and `shared/diagrams/DivisionLadder.tsx` were not touched.

- `MG8/MG8_OneDigitDivisionLab.tsx`, `MG8/MG8_OneDigitDivisionLab_styles.css`
- `MG8/OneDigitDivisionLab/ddLogic.ts`, `ddKit.tsx`, `ddTest.tsx`, `diagrams/ddScenes.tsx`
- `MG8/OneDigitDivisionLab/units/`: `LeftOver.tsx`, `LeftOverTest.tsx`, `ShareTensOnes.tsx`, `ShareTensOnesTest.tsx`, `ShareBigger.tsx`, `ShareBiggerTest.tsx`, `GroupsYouKnow.tsx`, `GroupsYouKnowTest.tsx`, `ShortWay.tsx`, `ModuleTest.tsx`
- `_planning/Grade-4/OneDigitDivisionLab/plan.md`: new Unit 4 "fits" bucket, Check numbers 23÷5, 91÷7 and 168÷7, box "What is left?" step, bracket Test boards
- `_planning/Grade-4/OneDigitDivisionLab/vocabulary.md`

The shared files that show as modified in git (StepProblem, StepLines, types, mathSpeech, levelSubsections) were already modified before this round. I did not change them.

## 4. New or rewritten student text (main lines)

- Hero: "Dividing Bigger Numbers. Share equally and find what is left over. Share one place at a time…"
- Unit 1:
  - "There is room for another group of 4. Try a bigger fact."
  - "Put 6 in each bag. Each jump is one bag of 6." / "So 7 jumps: 7 bags." / "That is not enough for another bag." / "Put 6 in each bag. How many bags?"
  - "23 apples. Share them equally into 5 bags. How many apples go in each bag?"
  - "We can write it with R: … R is for remainder."
  - "☐ bags filled. ☐ apples left over."
  - "Give each bag 1 more. 6 − 4 = ☐ left over"
  - "47 ÷ 6. Check it. 6 × 7 = ☐"
  - "What number goes in the blank?"
  - "Some stickers. Share them equally into 5 bags." / "Check: 5 bags of 7, and 3 more. 5 × 7 + 3 = ☐."
  - Key Idea: "The remainder is always less than the number you divide by. Write the remainder with R."
- Unit 2:
  - "Check by multiplying."
  - "Break it/them …" (placeWord)
  - "Step 2. Break the ten left over. 1 ten = 10 ones."
- Unit 3:
  - "Look at the hundreds: 2 hundreds. Can each of the 3 groups get 1 hundred?"
  - "Ben's answer is too small. 4 × 28 is not close to 832."
  - "Each group gets 0 tens. Break the X tens into ones: … = ☐ ones"
  - "Break the tens left over into ones. How many ones are there to share?"
- Unit 4:
  - "Use a fact you know. 4 × 30 = 120 fits. 4 × 40 = 160 is too many."
  - "What is left? 156 − 120 = ☐" (miss: "Subtract: 156 − 120.")
  - "{left} left. How many groups of 4? Use a fact you know."
  - "Pick the biggest tens number that fits: 4 × ☐"
  - "Add the parts on top."
  - Box Test lines: "Pick the biggest tens number." / "What is left." / "Pick the rest." / "Add the parts." / "Answer."
  - "Does it fit?" bucket
  - "Check: 4 × 39 + 0 = 156. We get back to 156. So … It is right."
- Unit 5:
  - "156 ÷ 4 the short way. This sign is the bracket. 156 goes inside. 4 goes outside."
  - "Share 15 tens into 4 groups. How many in each group? Write it on top." / "Multiply: 4 × 3. Write it under 15." / "Subtract…"
  - "15 − 12 = 3 tens left. The 3 tens are 30 ones. Bring down the 6: 36 ones."
  - "Fill in the next blank."
  - "Zoe's answer is too small. 6 × 14 is not close to 624."
  - "Steps named" / "Bracket only"
  - Test: "Use the bracket. Fill in every blank."

english-check (grade 4) is 0% over the limit. Its flags are false positives, or "left over" used after a number.

## 5. Verification

- `npx tsc --noEmit -p tsconfig.app.json`: clean, rerun after X-01.
- eslint: 0 errors. The only warnings are the known react-refresh pattern.
- `vite build`: clean.
- Every unit and Test imports, and every bucket draws.

### Brute force: Practice (4000 draws per bucket)

There were 0 reserved Check problems and 0 grammar flags.

**C1-10 (problem spread)**
- U2 "tens each": the top value is 1 at 38–39%, down from 77–80%.
- U2 noBreak: the top problem is 2.5%. The pool has only 48 problems.
- U3 threeDigit: the top first-left value is 38%.
- U5 aThree/bThree: the top problem is 0.4%. 999 ÷ 9 no longer leads, and no problem is above 2.5% anywhere (it was 12–13%).
- U2 breakTen/claim "tens left = 1" is still about 61–62%. The math forces this: when 2 or more tens go to each group, only 1 ten can be left. See section 6.

**C1-13 (Ben's claim)**
- Yes is 49%.
- The top answer for step 2 is 5% (it was always 0).
- The "has a 0 → Yes" shortcut is right 63% of the time, down from 100%.

**U4 fits:** Yes is 50%.

### Brute force: Tests (4000 sittings)

- **C1-22:** an answer appearing in another question is 0.0% in Units 1–4 and the Module, and 0.1% in Unit 5. There are 0 repeated problems.
- **C1-14:** each Unit 3 enough slot is Yes 49–51%. Module q5/q6/q7 are about 50% each.

### Screenshots: `screenshots/round-1-fixes/`

These come from a temporary harness that rendered the real scene and kit components. The harness is now deleted.

| File | Shows |
|---|---|
| `plates-98d2.png`, `plates-95d5.png`, `plates-79d2.png` | C1-12: broken-ten cubes in blocks, no overlap; "R 0" (E1-20) |
| `jumps-groups-47d6.png` | C1-06: grouping captions |
| `jumps-hint-23d7.png` | C1-04: Step 1 hint frame |
| `bags-hidetotal-38d5.png` | C1-05: ☐ for the total in the caption, the equation and the check |
| `bags-apples-23d5.png` | L1: Check Q1 apples remainder frames |
| `box-tryit-156d4.png` | E1-30/E1-23: "fits" / "too many"; R 0 |
| `bracket-watch-156d4.png` | E1-26 intro, E1-29 bring-down, R 0 |
| `bracket-test-9773d6.png`, `bracket-test-412d4.png` | C1-21: plain Test board with every box; X-01 full-width boxes |
| `box-picks-what-is-left.png`, `box-picks-two-misses.png`, `box-picks-next-pick.png` | C1-16 "What is left?" step; C1-20 Look here + Show me after 2 misses |

## 6. Noticed, not fixed

1. **U2 "1 ten left" is about 61%.** The math causes this: when each group gets 2 or more tens, at most 1 ten can be left over. The only way to lower it is to draw more 1-ten-each problems, which would undo C1-10. Seen in U2 breakTen and claim draws, about 61% of them.
2. **Unit 1 find-the-start counter.** In the bags picture, the purple "35 used" counter is still visible while the total is ☐ (see `bags-hidetotal-38d5.png`). It gives away part of the total, not the answer, because the student still has to add 3. If it matters, hide the counter when `hideTotal` is on. Where: Unit 1 → Practice → "find the start" bucket. Code: `diagrams/ddScenes.tsx` `bagsFrames`.
3. **Ben's "has a 0" shortcut is still right 63% of the time.** Most true answers in the zero-in pool contain a 0, so a 50/50 split is not possible without wrong claims that also have a 0. This is the 25% "move the 0" case. Where: Unit 3 → Practice → Ben's claim; Unit 3 Test.
4. **First bracket box overhang.** On the bracket board, the first product box sits a few pixels left of the bracket line, because the minus is now outside the box (X-01). It is only a looks issue.
