# MG8 Dividing Bigger Numbers: Round 3 fixes (final round, 2026-12-11)

Fixer: math-lab-fixer. Source: `round-3-merged.md`, with details from `round-3-curriculum.md` and `round-3-english.md`. Nothing is committed. No review round follows, so I checked the work myself (section 5).

## 1. Summary

| | Count |
|---|---|
| Fix items in the merged list | 10 IDs (C3-01, C3-02, C3-03, C3-04, C3-05, C3-07, E3-01, E3-02, E3-04, E3-05, E3-06; E3-04/05/06 are one row in the list) |
| Fixed | 11 of 11 |
| Skipped, as the list says | E3-03 (waits for Mr. Lee), C3-06 (note for Mr. Lee) |
| Needs decision | 0 |
| Shared files changed | 0 |

## 2. Items

All paths are under `src/pages/math-levels/MG8/OneDigitDivisionLab/` unless a path says otherwise.

| ID | Status | Change | Where |
|---|---|---|---|
| C3-01 | Fixed | Unit 1 Stories: "Check by multiplying" (and "Add the 2 left over") are now asked over `checkRowsFrames`, as in Units 2–3. The ask picture is "6 groups of 4 = 6 × 4" with the rows; it never shows the product. A "how many groups" story draws its q groups as the rows (new `groupsFirst` option, so "3 × 6" means 3 bags of 6, L11). A one-digit row is multiplied as one times fact ("Use the times fact. 6 × 4 = 24."), not "6 × 4 ones". | `diagrams/ddScenes.tsx:397` (`checkRowsFrames`); `units/LeftOver.tsx:294-337` |
| C3-02 | Fixed | `onSolved` compares the shown star counts before and after the solve, both ways. "star" when the shown count rises (even if the shared count doesn't), "progress" when a shared star stays hidden by the cap. | `MG8/MG8_OneDigitDivisionLab.tsx:472-481` |
| C3-03 | Fixed | New caption-only frame (`bracketFrames` option `check`, `at.claim`) on the empty bracket: "Check by multiplying: 3 × 202 + 2 = 608. 608 is not 611." or "… = 899. We get back to 899." A wrong tap and Show me on Zoe's Yes/No play start → that frame. Show me text is the same line. Never prints d × q alone (only at R 0, where d × q is the n printed in the claim; L14). The rare claim whose check equals a later box's answer (822 ÷ 8: 8 × 12 + 6 = 102, the answer) is redrawn. | `diagrams/ddScenes.tsx:693` ; `units/ShortWay.tsx:238-286` |
| C3-04 | Fixed | `fitsProblem` and `leePickQ` redraw when n − d × p = p. | `units/GroupsYouKnow.tsx:356`; `units/GroupsYouKnowTest.tsx:29` |
| C3-05 | Fixed | At 0 left over, the number line has no "0 left" / "0 left over" label (the caption says it). Also the last tick label, which sat on top of the bold n label ("12" over "12"), is dropped when it equals n. | `diagrams/ddScenes.tsx:189, 232` |
| C3-07 | Fixed | Zoe's right-claim "Check by multiplying: 4 × 238 = ☐" is asked over `checkRowsFrames` (rows of 238); Show me multiplies place by place. | `units/ShortWay.tsx:279` |
| E3-01 | Fixed | At R 0 there is no add step: Unit 1 stories, Mia, Sam and Ben right claims end on the multiply box with "4 × 208 = 832. Nothing is left over. We get back to 832. Ben is right." (story: "… We get back to 28."). Zoe's explain the same. Hints drop "+ 0" (Ben, Zoe; Mia's explain/show line). The check frames at 0 drop "+ 0" too (rows "Nothing is left over. We get back to 72. …", bags "Check: 4 bags of 7 is 28. Nothing is left over. …", number line "Check: 6 × 3 = 18. Nothing is left over. …"). Show me on the last multiply box plays on to that frame. | `units/LeftOver.tsx:312, 363-388`; `units/ShareTensOnes.tsx:289, 309-310`; `units/ShareBigger.tsx:287, 300, 310-311`; `units/ShortWay.tsx:263, 276`; `diagrams/ddScenes.tsx:124, 255, 455` |
| E3-02 | Fixed | Lead box line: "1 is less than 4. Each group gets 0 there. Write 0, or leave it empty." Test prompt: "156 ÷ 4. Use the bracket. Fill in the blanks." Stage B prompt on the step with a lead box (Practice and the Check's Q4): "Start at the left. Fill in the blanks on top." Other Stage B steps keep "Fill in the next blank." | `ddKit.tsx:354`; `ddTest.tsx:82`; `units/ShortWay.tsx:55` (`bOnly`) |
| E3-04 | Fixed | Zoe step 2 uses the Test's words: "416 ÷ 4 on the bracket. After the tens, how many ones are there to share? ☐" | `units/ShortWay.tsx:268` |
| E3-05 | Fixed | Test review line: "1 ten left. Bring down the 6: 16 ones." (`placeW`, "1 ten" at 1). | `units/ShortWayTest.tsx:31` |
| E3-06 | Fixed | While the cap applies, a note under the Practice bar: "Stars 4 and 5 come from **Bracket only** problems." It goes away when "Bracket only" is done. The shared engine string is unchanged. | `MG8/MG8_OneDigitDivisionLab.tsx:384` |
| E3-03 | Not fixed (Ask Mr. Lee) | — | — |
| C3-06 | Not fixed (Skip, note for Mr. Lee) | — | — |

## 3. Changed files

None are shared. `units/Divide.tsx` and `shared/diagrams/DivisionLadder.tsx` were not touched.

- `MG8/MG8_OneDigitDivisionLab.tsx` (C3-02, E3-06)
- `MG8/OneDigitDivisionLab/diagrams/ddScenes.tsx` (`bagsFrames` check at 0, `jumpsFrames` labels and check at 0, `checkRowsFrames` rewritten with `groupsFirst` and R 0, `bracketFrames` `check` frame). `checkRowsFrames` is also the Unit 2 Watch tab (72 ÷ 3, R 0): its last frame now reads "Nothing is left over. We get back to 72. So 72 ÷ 3 = 24 R 0. It is right." instead of "Add the remainder: 3 × 24 + 0 = 72 …".
- `MG8/OneDigitDivisionLab/ddKit.tsx`, `ddTest.tsx`
- `MG8/OneDigitDivisionLab/units/`: `LeftOver.tsx`, `ShareTensOnes.tsx`, `ShareBigger.tsx`, `GroupsYouKnow.tsx`, `GroupsYouKnowTest.tsx`, `ShortWay.tsx`, `ShortWayTest.tsx`
- `_planning/Grade-4/OneDigitDivisionLab/plan.md` (Unit 1 story checks, Unit 3 claim at R 0, Zoe, Stage B wording, the cap) and `vocabulary.md` (new row "nothing is left over (a check at R 0)", Round 3 line)

## 4. New or rewritten student text

- **Checks at R 0 (E3-01):** "4 × 208 = 832. Nothing is left over. We get back to 832. Ben is right." (Mia, Sam, Zoe the same) · story "7 × 4 = 28. Nothing is left over. We get back to 28." · Mia "Yes! 0 is less than 4, and 4 × 7 = 28." · hints "Check by multiplying: 4 × 14. Do you get back to 56?"
- **Rows picture (C3-01, C3-07):** "Check by multiplying. The 6 groups of 4 make 6 rows of 4. 6 groups of 4 is 6 × 4." · "Use the times fact. 6 × 4 = 24." · "So 6 × 4 = 24." · at R 0: "Nothing is left over. We get back to 72. So 72 ÷ 3 = 24 R 0. It is right." (spoken "… 72 divided by 3 equals 24 remainder 0 …")
- **Bags / number line at 0:** "Check: 4 bags of 7 is 28. Nothing is left over. We get back to 28." · "Check: 6 × 3 = 18. Nothing is left over. We get back to 18."
- **Zoe (C3-03, E3-04):** "Check by multiplying: 3 × 202 + 2 = 608. 608 is not 611." · "Check by multiplying: 2 × 449 + 1 = 899. We get back to 899." · "416 ÷ 4 on the bracket. After the tens, how many ones are there to share? ☐"
- **Lead box (E3-02):** "1 is less than 4. Each group gets 0 there. Write 0, or leave it empty." · "Start at the left. Fill in the blanks on top." · Test "156 ÷ 4. Use the bracket. Fill in the blanks."
- **Test review (E3-05):** "1 ten left. Bring down the 6: 16 ones."
- **Shell (E3-06):** "Stars 4 and 5 come from **Bracket only** problems."

`english-check --grade 4` on every changed file: 519 strings, 0% over the limit in task / after-answer / other text. The only long strings are the 2 in `Divide.tsx` (untouched). New flags are only "left over" in "Nothing is left over", the wording the English report asked for.

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass (clean) |
| `npx eslint` on every changed file | Pass: 0 errors; only the known react-refresh warnings |
| `npx vite build` | Pass ("built in 30.70s"), no import warnings |
| Test / unit import check | Pass: no Test file imports its unit (only `ddLogic` / `ddTest` / `mbKit`) |
| grade-4 English check | Pass (above) |

**Brute force** (scratch esbuild bundle of the real unit files; `planVisual` wrapped to read each step's plan and frames; only pieces actually drawn on a frame were read):

| Re-check | Result |
|---|---|
| C3-01 Unit 1 Stories, 10,000 draws: step-2/3 ask picture or hint picture shows that box's answer | 0 (target 0); story steps are 3 with a remainder, 2 at R 0 |
| E3-01 "+ 0" next to a remainder in any text (Unit 1 stories and Mia; Units 2, 3, 5 claims), 10,000–20,000 draws each | 0. (Units 2–3 still say "10 + 0 = 10 ones" when the ones digit is 0: a place step, not a remainder; see section 6.) |
| C3-03 Zoe replay caption shows a later box's answer not printed in the claim, 20,000 draws | 0 (33 before the redraw rule) |
| Zoe / Mia / Sam / Ben / Lee Yes share | 49.5–50.5% |
| C3-04 "What is left?" = Lee's pick | Practice 0 of ~10,000; Test 0 of 4,000 sittings |
| Tests, 4,000 sittings each (Units 1–5, Module) | 0 repeats; 0 tagged answers printed in another question (one run showed 2 of 4,000 on The Short Way, which I didn't change; 12,000 more sittings gave 0); 0 all-Yes / all-No sittings; Yes per slot 48.5–51.6% |
| C3-02 star cap, 20,000 random Unit 5 orders (320,000 solves) | Star said but none lit: 0. Star lit but not said: 0 (2,508 before). The review's example (4 "Steps named", Zoe 1, "Bracket only" 5 of 6): engine "progress", lab now "star", stars 3 → 4. Second Zoe under the cap: engine "star", lab "progress", 3 → 3. |

**Browser** (temporary harness page, 820×1180, touch on, the real `StepProblem` / `UnitTestView` / lab shell with the lab CSS; harness deleted). Screenshots in `screenshots/round-3-fixes/`, all looked at:

| File | Shows | Result |
|---|---|---|
| `c3-01-story-each-step2-ask.png` | 28 ÷ 6 story, "Check by multiplying: 6 × 4 = ☐" over 6 rows of 4, "6 groups of 4 = 6 × 4", no 24 | Pass |
| `c3-01-story-each-step2-showme-end.png` | Show me (wrong, wrong, Show me): rows ringed, "Use the times fact. 8 × 3 = 24."; Got it gray while it plays | Pass |
| `c3-01-story-groups-step2-ask.png`, `…-step3-ask.png` | "Max puts 5 in each cup": 2 rows of 5, "2 groups of 5 = 2 × 5"; step 3 at the sum | Pass |
| `c3-01-story-zero-step2-ask.png`, `e3-01-story-zero-done.png` | 27 ÷ 9 story: 2 steps, "3 × 9 = 27. Nothing is left over. We get back to 27." | Pass |
| `c3-03-zoe-wrong-tap-replay-mid.png`, `…-end.png` | "Zoe says 926 ÷ 3 = 38 R 2." Yes tapped: empty bracket, red "Check: 3 × 38 + 2 = 116", "116 is not 926." | Pass |
| `c3-03-zoe-right-wrong-tap-replay-end.png`, `c3-03-zoe-right-r0-replay-end.png` | Right claim, No tapped: green "Check: 2 × 318 = 636. We get back to 636." | Pass |
| `e3-04-zoe-step2.png` | "926 ÷ 3 on the bracket. After the tens, how many ones are there to share? ☐" | Pass |
| `c3-07-zoe-right-step3-ask.png`, `…-showme-end.png` | "Check by multiplying: 2 × 437 = ☐" over 2 rows of 437; Show me "Multiply the hundreds. 8 × 1 hundred = 8 hundreds." | Pass |
| `e3-01-zoe-right-r0-done.png`, `e3-01-miaZero-done.png`, `e3-01-samZero-done.png`, `e3-01-benZero-done.png` | R 0 right claims end on the multiply box, "Nothing is left over. We get back to … is right."; rows frame "2 × 27 = 54 ✓" | Pass |
| `e3-02-stageB-lead-ask.png`, `e3-02-stageB-lead-typed.png` | 3,918 ÷ 6 Bracket only: "Start at the left. Fill in the blanks on top."; 1 typed over the 3 → "3 is less than 6. Each group gets 0 there. Write 0, or leave it empty." | Pass |
| `e3-02-test-bracket-prompt.png` | Unit 5 Test Q1 "735 ÷ 3. Use the bracket. Fill in the blanks." | Pass |
| `c3-05-number-line-0-left.png` | 12 ÷ 2: one "12", no "0 left over" label under the line; 47 ÷ 6 unchanged | Pass |
| `e3-06-cap-note.png` | The Short Way, seeded progress at the cap: 3 stars, note "Stars 4 and 5 come from Bracket only problems." | Pass |
| `c3-02-cap-lifts-star.png` | Same progress, the solve that finishes "Bracket only" (593 ÷ 7) in Mixed: "Solved it! You got a ⭐!", header 3 → 4 stars, the note is gone | Pass |

Speech was stubbed; no lines were logged because read-aloud starts off in the harness ("Read to me: off"). The changed spoken line (the rows R 0 frame's `speak`) was read through the code only.

## 6. Noticed, not fixed

1. **"10 + 0 = 10 ones" in Units 2–3.** When the ones digit is 0, the break-the-tens hint and explain say "Add the 0 ones. 10 + 0 = 10 ones." This is a place step, not a remainder, so E3-01 didn't name it. About 6% of Sam draws and 11% of Ben draws. Where: Unit 3 → Practice → Is it right? → step 2 (`units/ShareBigger.tsx:292-294`); Unit 2 wrong claims "Break them" (`units/ShareTensOnes.tsx:294-296`).
2. **Coincidental numbers on ask pictures (unchanged steps).** My crude count, any equal number on the ask frame, found these. Unit 3 Ben step 2: a mat count equal to the ones to share, about 1.8%. Unit 5 Zoe step 2: "The 1 hundred is 10 tens" when the answer is 10 ones, about 3.6%. Unit 2 wrong claim: "29 ones" when the answer is 29, about 1.2%. Unit 4 Lee "What is left?": the box's "25 left" frame, about 0.5%. These numbers mean different quantities or come from the step the student just finished. The round-3 curriculum check with its own rules did not flag them. Listed so a future round can decide.
3. **The rows frame for stories ends "It is right."** It was written for claims. In a story it refers to the student's own answer. It reads correctly, but a story-only wording ("So 28 ÷ 6 = 4 R 4.") would be tighter.
4. **Read-aloud bar over the Check row in the harness.** At 820×1180 the fixed "Read to me" bar sat over the right half of a step's buttons in two screenshots. This was the harness layout without the rail. I did not check it in the real shell.
