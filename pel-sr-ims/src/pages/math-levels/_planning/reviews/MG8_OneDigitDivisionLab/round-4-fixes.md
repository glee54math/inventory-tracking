# MG8 Dividing Bigger Numbers: Round 4 fixes (Mr. Lee's rule answers, 2026-12-12)

Fixer: math-lab-fixer. Source: `round-4-merged.md` (his answers in `rules-mockup/answers.json`). Nothing is committed.

## 1. Summary

| | Count |
|---|---|
| Rows in the merged list | 9 (Q1, Q2, Q3, Q4 + S-1 + lists #4, S-1, Q5, L7 + lists, keeps, E-B / lists 1–3) |
| Fixed | 4 change rows (Q1; Q4 + S-1 + lists #4 with Q5; S-1; L7 + lists) |
| Kept, as the list says | Q2, Q3, L1–L3, L4, L8, L11, L12, E-R, E-B, lists 1–3 |
| Needs decision | 0 |
| Shared files changed | 3 shared (`shared/diagrams/DivisionLadder.tsx`, `shared/diagrams/index.ts`, `shared/styles/lab-base.css`) + 1 cross-lab kit (`MG7/MultiplyByOneDigitLab/mbKit.tsx`, the no-repeat rule; see section 3). **The ladder change is opt-in**: MG9 and MG11 do not pass the new `board` prop and get the old ladder unchanged. |

## 2. Items

Paths are under `src/pages/math-levels/MG8/OneDigitDivisionLab/` unless a path says otherwise.

| ID | Status | Change | Where |
|---|---|---|---|
| Q1 | Fixed | Unit 4 question: "136 ÷ 4. Lee picks 4 × 30 = 120. Does 120 fit in 136?" (the same form for every drawn problem, in Practice "Does it fit?", the Check, and the Unit 4 Test). Box captions: "Pick 4 × 30 = 120." / "Next, pick 4 × 3 = 12." "Pick some groups of 4." stays. | `units/GroupsYouKnow.tsx:111` and the "fits" drawer; `units/GroupsYouKnowTest.tsx` (`leePickQ`); `diagrams/ddScenes.tsx` (`boxFrames`) |
| Q2, Q3 | Kept | — | — |
| Q4 + S-1 + lists #4 | Fixed | Unit 5 now uses the shared `ManualDivisionLadder` in a new **board form** (`board={{cell, answerOnly, aside, digitColor, below}}`). Boxes: a quotient box over each digit that gets an answer; under it a product box ("−" and a line) and a result box (what is left, with the next digit brought down); an R box only when the remainder is not 0. Every product and subtraction is typed. Each box is one CellsStep cell, so the shared engine marks every box green/red on Check, and a wrong box is a miss that counts (no more "guess until it sticks"). Stage A keeps the step names beside each row ("Share 31 tens into 7 groups.", "Used: 7 × 4.", "Left, then bring down the 3.", "Left: 33 − 28.", "Write the remainder after R."); Stage B hides them (shown again after a miss, as before). The help ladder is unchanged: hint and Look here on the 1st miss, Show me on the 2nd. The Check (CFU) uses the same board. | `ddKit.tsx:504` (`ladderStages`), `ddKit.tsx:569` (`LadderBracket`); `units/ShortWay.tsx`; `shared/diagrams/DivisionLadder.tsx:203` (`ladderBoxes`), `:245` (`LadderBoard`), `:336` (`ManualDivisionLadder` picks the form) |
| Q5 | Fixed | Classic layout: no top box over a leading digit that does not share (313 ÷ 7: boxes over the 1 and the 3 only; 196 ÷ 5: none over the 1). The first product sits under the first digits that share. This reverses L9. | `shared/diagrams/DivisionLadder.tsx` (`ladderBoxes`) |
| S-1 | Fixed | Unit 5 Test and Module Test bracket questions show only answer boxes: the top boxes, plus an R box only when R ≠ 0. Prompt: "313 ÷ 7. Use the bracket. Write the answer on top and the remainder after R." / "420 ÷ 7. Use the bracket. Write the answer on top." Review label "44 R 5" / "60". This reverses round 1's C1-21. | `ddTest.tsx:70` (`bracketQ`); used by `units/ShortWayTest.tsx` and `units/ModuleTest.tsx` |
| L7 + lists | Fixed | No remainder of 0 is written anywhere. New `qr(q, r)` writes "44 R 5" or just "60". At R 0: answer lines are one box ("45 ÷ 5 = ☐"); Unit 1 lines keep "45 − 45 = 0", then "45 ÷ 5 = ☐" and "5 × ☐ = ☐"; story questions at 0 do not ask "How many are left over?" and the explain says "Nothing is left over."; Mia/Sam/Ben/Zoe claims at 0 are written without R; Watch and wrap-up captions say "Nothing is left over. 72 ÷ 3 = 24." Per-place share lines ("2 tens with 1 ten left over") are kept. The Unit 5 Watch's 3rd example is now 2,346 ÷ 5 = 469 R 1 (was 2,345 ÷ 5, which has no remainder and would have shown no R). | `ddLogic.ts:490` (`qr`), `ansText`; `ddKit.tsx` (`factLines`, `shareLines`, `answerPair`, `storyPair`, `boxLines`); `ddTest.tsx:58` (`answerQ`), `:114` (`storyQ`); `units/LeftOver.tsx`; `diagrams/ddScenes.tsx` (`bagsFrames`, `jumpsFrames`, `platesFrames`, `checkRowsFrames`, `matFrames`, `boxFrames`, `bracketFrames`); `units/ShortWay.tsx` (Watch, Key Idea) |
| L1–L3, L4, L8, L11, L12, E-R, E-B, lists 1–3 | Kept | — | — |

One design choice to look at: the ladder has **one box per number** (type "28" in one box), not one box per digit. It is easier on an iPad, and a box's width never shows how many digits the answer has. The quotient still has one box per digit, because each digit is its own step.

## 3. Changed files

**Shared (opt-in):**
- `shared/diagrams/DivisionLadder.tsx`: new `LadderBox`, `ladderBoxes()`, `ladderRowOf()`, `LadderBoardOptions`, and an internal `LadderBoard`. `ManualDivisionLadder` draws `LadderBoard` only when the `board` prop is given; otherwise it draws the old self-checking ladder, now named `SelfCheckLadder`, whose code is unchanged. MG9 Two-Digit Division (`MG9/TwoDigitDivisionLab/units/Divide.tsx`) and MG11 decimal division (`MG11/MultDivFractionLab/units/DecimalOperations*.tsx`) do not pass `board`.
- `shared/diagrams/index.ts`: exports the new names.
- `shared/styles/lab-base.css`: new `.ladder-board .lb-span` rules. They only match the new board.

**Cross-lab kit:** `MG7/MultiplyByOneDigitLab/mbKit.tsx:419` (`printedNums`). It now reads "2,419" as one number, not as 2 and 419. The brute force found that a Unit 5 Test bracket answer (9,677 ÷ 4 = 2419 R 1) could be the printed dividend of another question ("2,419 ÷ 8"), in about 3 of 10,000 sittings. The no-repeat rule missed it because of the comma. This change can only make the rule stricter (more redraws). It is used by MG7 Multiplying Bigger Numbers (Multiply by One Digit), MG8 Multiplicative Comparison (in progress) and this lab. Questions that print no comma-grouped number behave exactly as before.

**Lab:** `ddLogic.ts`, `ddKit.tsx`, `ddTest.tsx`, `diagrams/ddScenes.tsx`, `units/LeftOver.tsx`, `units/LeftOverTest.tsx`, `units/ShareTensOnes.tsx`, `units/ShareTensOnesTest.tsx`, `units/ShareBigger.tsx`, `units/ShareBiggerTest.tsx`, `units/GroupsYouKnow.tsx`, `units/GroupsYouKnowTest.tsx`, `units/ShortWay.tsx`, `units/ShortWayTest.tsx`. `units/Divide.tsx` is untouched. The old `bracketStages` / `BracketBoard` in `ddKit.tsx` are now unused and kept, with a comment.

**Planning:** `_planning/Grade-4/OneDigitDivisionLab/plan.md` (Unit 5 ladder, classic layout, S-1 Tests, never R 0, Q1 wording, 2,346 ÷ 5) and `vocabulary.md` (R row: never "R 0"; Round 4 line).

## 4. New or rewritten student text

- **Q1:** "136 ÷ 4. Lee picks 4 × 30 = 120. Does 120 fit in 136?" · captions "Pick 4 × 30 = 120." "Next, pick 4 × 3 = 12."
- **Unit 5 ladder:** the step prompts and names are the same as before, without the separate lead-box line. Stage B: "Fill in the next blank." Key Idea now ends "The last number at the bottom is what is left over. If it is not 0, write it after R."
- **Tests (S-1):** "313 ÷ 7. Use the bracket. Write the answer on top and the remainder after R." · "420 ÷ 7. Use the bracket. Write the answer on top."
- **At R 0:** "45 ÷ 5 = ☐" · "Each bag gets 7. Nothing is left over. 28 ÷ 4 = 7." · "0 left. Nothing is left over. 18 ÷ 6 = 3." · "… in each group. Nothing is left over. 72 ÷ 3 = 24." (reverses E1-20's "24 R 0") · "So 72 ÷ 3 = 24." · bracket Watch "… = 0. Nothing is left over." · story questions end at "☐ stickers in each bag."

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | clean |
| eslint (lab + DivisionLadder + diagrams index) | 0 errors (62 old react-refresh warnings) |
| `npx vite build` | built (3,858 modules, no errors) |
| `english-check --grade 4` (every lab file) | 556 strings; 0% over the limit in task / after-answer / other. The 2 long strings are in the untouched `Divide.tsx`. The flags are "left over" in "Nothing is left over." and per-place lines, as allowed. |
| Tests import only ddTest / ddLogic / mbKit, never a unit file | yes |
| Brute force, 20,000 draws of each of the 24 Practice kinds, 10,000 sittings of each Unit Test, 20,000 Module Tests | 0 "R 0" / "with 0 left over" anywhere (Practice, Check, Tests, every Watch caption); 0 R boxes with answer 0; `ladderBoxes` matches long division for every n from 10 to 9,999 and every d from 2 to 9; Tests: 0 repeats, 0 answers printed elsewhere (after the `printedNums` fix; it was 3 in 10,000 Unit 5 sittings before), Yes/No 50.0% in every Test (Module 50.1%) |

**Screenshots** (`screenshots/round-4-fixes/`; I looked at each one):
- Unit 5 Stage A, 313 ÷ 7: `u5-stageA-ask.png`, misses `u5-stageA-miss-q-box.png`, `u5-stageA-miss-p-box.png`, `u5-stageA-miss-R-remainder-box.png` (red box, hint, Look here), 2nd miss with Show me `u5-stageA-miss2-showme-offered.png`, finished `u5-stageA-done.png` ("Solved, with help", Try one like it).
- Unit 5 Stage A at R 0, 420 ÷ 7: `u5-stageA-r0-ask-no-R-box.png`, `u5-stageA-r0-miss-q-box.png`, `u5-stageA-r0-done.png` ("420 ÷ 7 = 60", no R box).
- Unit 5 Stage B, 9,931 ÷ 2: `u5-stageB-ask.png`, `u5-stageB-miss-q-box.png`, `u5-stageB-done.png`.
- Unit 5 Check: `u5-explore-check.png` (84 ÷ 3 on the ladder, no R box).
- Unit 5 Test: `u5-test-q1.png` and `-seed8..11` (no R), `u5-test-q-with-R-box.png`, `u5-test-q-with-R-filled.png` (313 ÷ 7, R box).
- Module Test bracket question: `module-test-bracket-q.png` and `-seed8..11`.
- Unit 4 Lee wording: `u4-does-it-fit-lee.png`, `u4-test-lee.png`.
- Unit 1 at R 0: `u1-lines-r0.png` (14 ÷ 2: "Step 3. Answer. 14 ÷ 2 = ☐"), `u1-story-r0.png` (no left-over question).
- MG9 and MG11 (unchanged): `mg9-explore-ladder.png`, `mg9-practice-ladder.png`, `mg11-explore.png`, `mg11-explore-divide-ladder.png`. They render as before, with no page errors. The only console error on every page was a 404 for a missing resource (favicon) in the test page.

The miss on a result box ("33") was shot, but Windows saved it under the same name as the R-box shot ("miss-r" and "miss-R" are one file there), so only the R-box picture is kept. A result box uses the same marking as the other boxes.

## 6. Noticed, not fixed

- S-1 says "Tests show only answer boxes" for the bracket. The Unit 1–3 written-lines Test questions still give the work lines. The list did not ask to change them; Mr. Lee may want the same rule there.
- Rule files and memory (strand rule "A written-method Test gives the work boxes", grade-4 "never R 0" already in `grade-4.md`, `feedback_division_answers.md`) are left for the lead.
- The "What is left" box in Unit 1 lines still says "Nothing left over? Type 0." That is a subtraction result, not a remainder answer, so it stays.
- `bracketStages` / `BracketBoard` in `ddKit.tsx` are unused (kept, as asked).
- In Tests the R box is there only when R ≠ 0, so its presence hints at the remainder. Mr. Lee accepted that.
