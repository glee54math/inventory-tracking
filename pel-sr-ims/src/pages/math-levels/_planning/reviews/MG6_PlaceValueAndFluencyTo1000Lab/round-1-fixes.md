# MG6 Place Value and Fluency to 1000: round 1 fixes (2026-12-05)

- **Fixer:** math-lab-fixer (run by a general-purpose agent following `.claude/agents/math-lab-fixer.md`).
- **Input:** `round-1-merged.md` (lead calls made while Mr. Lee was away count as approved), `round-1-curriculum.md`, `round-1-english.md`, `decisions-2026-12-05.md`, `round-0-build.md`.
- **Not committed.** No screenshots deleted. No rule, agent, LAB_STATUS, glossary or rule-proposals file edited.

## 1. Summary

- **Fixed: 41** (all 8 Majors M1–M8, every C1/E1 Minor, and the one-line Polish items).
- **Partly fixed: 1** (C1-10: gap after 5 tens and ones in stacks of 5 are done; the "slide into the new stick" animation is not one line, so it is left).
- **Not fixed (by the merged list's own rules): 4.** C1-11 (checker says no fix), C1-15 (optional, not one line), C1-16 (not simple CSS), E1-27 (lab title; not a one-line change, needs Mr. Lee). E1-18 kept as is by lead call.
- **No shared file was touched.** Everything is inside the lab folder plus the lab's own `vocabulary.md`. `shared/tts/mathSpeech.ts` (E1-01) was already fixed by the lead and not redone.

## 2. Item table

Paths: `L/` = `src/pages/math-levels/MG6/PlaceValueAndFluencyTo1000Lab/`.

### Majors

| ID | Status | What changed | Where |
|---|---|---|---|
| M1 / C1-01 | Fixed | Unit 1 Watch first example is now **63 → 60** (round down); 85 and 196 still round up. Check Q1 step 2's Look here (`LOOK.decide`) now opens the 63 arcs ("3 is less than 7. 63 is closer to 60."). 63/60/70 are not Check answers. Screenshot below. | `L/units/RoundingToNearestTen.tsx:22-24`, `:199-205` |
| M2 / C1-08 | Fixed | Third Unit 3 tab is now **"Take away and check: 524 − 251"**: enough ones (4 − 1), **not enough tens** (2 − 5) → break a hundred → 12 − 5 = 7 → 273; then "Check by adding. Add back 251: 273 + 251." → 12 tens make a new hundred → 524 (one joined frame list, new `takeBackFrames`). I used 524 − 251 instead of the suggested 524 − 263 because 263's tens step answers 6, which is Check Q4 step 2's answer. New spot `u3-back-tens` (Look here "Not enough tens. Break a hundred.") is Check Q4 step 2's Look here; `u3-back` (add back) moved to the add-back start. Key Idea adds "Not enough tens? Break a hundred." | `L/diagrams/blocks.tsx:390-425` (`takeBackFrames`); `L/units/AddingAndSubtractingWithin1000.tsx:24-29`, `:41`, `:255`, `:316-323`, `:753` |
| M3 / C1-12 + E1-19 | Fixed | Check Q2 is now **8 × 50** (40 tens, 400). No Watch side shows 40 or 400 (Watch: 42 tens / 420, 30 tens / 300, 28 tens / 70). `LOOK.zero.say` → "Look here. The fact already ends in 0. Count the zeros." (no answer). | `L/units/MultiplyingByMultiplesOfTen.tsx:33`, `:49`, `:96-122` |
| M4 / C1-13 + E1-20 | Fixed | Zero facts are **typed** everywhere: Check Q2 step 2 "So 8 × 50 = ☐" (miss lines for 40: "40 tens, not 40 ones." and 4000: "40 tens. 10 tens make 1 hundred. Try again."); Practice zeroFact uses `productStep(g, m, { zero: true })` with miss lines for f ("30 tens, not 30 ones. What number is 30 tens?") and f × 100 ("30 tens is not 3000. 10 tens make 1 hundred."); the Test/Module Test `zeroPickQuestion` became the typed `zeroFactSwapQuestion` (even × 5; `zeroFactQuestion` keeps 5 × even, so they never match). Test split question: draws only products of 10 tens or more, uses `hundredsW`/`tensW` ("1 hundred", "1 ten"), and ☐. | `L/units/MultiplyingByMultiplesOfTen.tsx:108-120`, `:322-346`, `:356`; `L/units/MultiplyingByMultiplesOfTenTest.tsx:45-72`; `L/units/ModuleTest.tsx:6`, `:45` |
| M5 / E1-02 | Fixed | ☐ for every blank inside a sentence: "Tens: 2 + 4 + 1 = ☐ tens", "81 tens = ☐ hundreds and 1 ten", "28 tens = 2 hundreds and ☐ tens", and the missing-factor "4 × ☐ = 280" (Practice prompt, story, hint and Test). A "?" is left only at the very end ("So 367 + 258 = ?", read "what number"). Brute force: 0 generated lines spoken as "question mark". | `L/units/AddingAndSubtractingWithin1000.tsx:497`; `L/units/MultiplyingByMultiplesOfTen.tsx:312`, `:400`, `:409`, `:427`; `L/units/MultiplyingByMultiplesOfTenTest.tsx:60-62`, `:83` |
| M6 / E1-03 | Fixed | All 16 miss / Look lines now say how to find the answer, not the answer (list in section 4). Show me (2nd miss) still shows it. | U1 `:65`, `:125`, `:136`; U2 `:65`, `:121`; `roundPractice.tsx:40`; U4 `:75`, `:86`, `:115`, `:143`, `:171`, `:182`, `:340-345`, `:415`; `LOOK.zero` `:33` |
| M7 / E1-04 | Fixed | Plural helpers copied (not imported) from MG5 Extending round 2 into `logic.ts`: `thereAre`, `thereOnly`, plus `placesW` (leaves out 0 places), `oneMore` ("10 ones is 1 ten.", never "and 0 ones"), `leftW` ("No tens left."). Used in the take-away hints, the "not enough" captions, the tens-short caption ("There are no tens.", never "only 0 tens"), the add/take Show me lines and the new-ten / new-hundred lines. Brute force found and fixed more cases than the report listed ("Tens: 1 + 0 = 1 tens.", "10 tens is 1 hundred and 0 tens.", "0 tens left.", "Take away 0 tens.", "Can you take away 0 tens?"). | `L/logic.ts:19-38`; `L/diagrams/blocks.tsx:203`, `:213`, `:225`, `:235`, `:338`, `:348`, `:358`; `L/units/AddingAndSubtractingWithin1000.tsx:487-512`, `:525`, `:581`, `:591`, `:604`, `:613-614`, `:625` |
| M8 / E1-05 | Fixed | Middle numbers explain: "675 is in the middle. In the middle, we round up. 675 rounds to 680." ("closer" only for before / past). | `L/units/roundPractice.tsx:84-89` |

### Minors (curriculum)

| ID | Status | What changed | Where |
|---|---|---|---|
| C1-02 | Fixed | Lead call: Practice draws x95 like the Test. `drawTen("midpoint")`: 1 in 5 three-digit draws is x95 (195 → 200). `drawTen("boundary")`: about 1 in 9 draws is 2-digit 91–94 / 96–99 (96 → 100); those skip the hundreds-digit question (no hundreds digit). The Test's hundreds-digit question asks `threeOnly`. | `L/logic.ts:96-123`; `L/units/RoundingToNearestTen.tsx:259-263`; `L/units/RoundingToNearestTenTest.tsx:79` |
| C1-03 | Fixed | Lead call: middle numbers skip only "What number is in the middle?"; "Where is 85? The middle is 85." stays, answer "In the middle". Share in the "Round to the nearest ten" type ≈ 25% (Test 33%); Unit 2 ≈ 33%. | `L/units/roundPractice.tsx:143-165` |
| C1-04 | Fixed | Lead call (two-button rule): "Did the hundreds digit change?" is asked on the "Look at the hundreds digit." frame (new `at.digitsLook`); a wrong tap keeps the same question, shows the miss line, rings the hundreds digits and **plays the show-it at once** (new optional `PicPlan.playOnMiss`), then the student answers again. The No case now says "The hundreds digit did not change: 1 and 1." (work line "hundreds digit stays 1"); the false "changed too: 3 to 3" is gone. | `L/diagrams/roundLine.tsx:41-44`, `:234-240`; `L/diagrams/pics.tsx:63-69`, `:103`; `L/units/roundPractice.tsx:126-129` |
| C1-05 | Fixed | Lead call: Unit 2 boundary (900s) asks only the side ("Where is 962? The middle is 950.") and the rounding (`sideOnly`). Picture asked at the "middle" frame. | `L/units/roundPractice.tsx:138-155`; `L/units/RoundingToNearestHundred.tsx:250-251` |
| C1-06 | Fixed | `drawHundred("mixed")`: 40% are x46–x49 (the round-once trap). (x45 stays out: "Ten or hundred?" never draws a number ending in 5.) | `L/logic.ts:137-152` |
| C1-07 | Fixed | Unit 2 Check Q3 step 1 Look here → `LOOK.between`; step 2 → `LOOK.decide`. | `L/units/RoundingToNearestHundred.tsx:124`, `:135` |
| C1-08 | Fixed | See M2. | |
| C1-09 | Fixed | Check Q3 and Practice "Is Ana right?": type the difference → **check Ana's number** by adding ("Ana did 702 − 156. She wrote 654. Check her answer by adding: 654 + 156 = ☐" → 810) → "Adding back gives 810. The start was 702. Is Ana right?" (No). When Ana is right, adding back gives the start number again (the point of the check; see section 5). `drawAna` keeps Ana's sum within 999 so the picture fits 3 places. | `L/units/AddingAndSubtractingWithin1000.tsx:190-222`, `:672-735`; `L/logic.ts:304-306` |
| C1-14 | Fixed | The facts table now appears after a miss or the hint on the tens step for **every** fact (not only hard ones; not for × 10); never on Tests. Check Q3's Look here opens it (`useLookHereRequest`, no fact marked). | `L/units/MultiplyingByMultiplesOfTen.tsx:241-249`, `:373-377` |

### Minors (English) and lead calls

| ID | Status | What changed | Where |
|---|---|---|---|
| E1-06 | Fixed (lead call "a tens number") | "299 is not a tens number. Count by tens."; "35 / 465 is the middle. Round to a tens number."; "640 / 970 is a tens number. Count by hundreds."; "650 / 450 is the middle. Which hundred is closer?" | U1 `:76`, `:125`, `:164`; U2 `:65`, `:76`, `:104`, `:121` |
| E1-07 | Fixed | "closer" only: Watch intro "Which ten is closer to 63?"; Practice "Which ten is it closer to?" | `L/diagrams/roundLine.tsx:164`; `L/units/roundPractice.tsx:96` |
| E1-08 | Fixed | Key Ideas "Which two tens / hundreds is the number between? …"; "Look at the number. Round it only once."; Watch 345 "345 rounds to 300. Do not round to 350 first."; Test hint "Look at 632, not 630." (Test hints are never shown; see Tests note). | U1 `:277`; U2 `:24`, `:269-270`; `RoundingToNearestHundredTest.tsx:65` |
| E1-09 | Fixed | "Which two tens is 521 between?" / "Which two hundreds is 521 between?" | `RoundingToNearestTenTest.tsx:49`; `RoundingToNearestHundredTest.tsx:48` |
| E1-10 | Fixed | "To the nearest ten, 632 rounds to 630. Now round 632 to the nearest hundred." / explain "To the nearest hundred, 632 rounds to 600." | `RoundingToNearestHundredTest.tsx:64-66` |
| E1-11 | Fixed | "Yes! Jay made a mistake. 468 rounds to 470."; "Yes! Ana made a mistake. She did 6 − 2."; "Yes! 75 is in the middle."; "Yes! 446 is just before the middle."; Practice wrap-up "Jay made a mistake." | U1 `:99`, `:177`; U2 `:95`; U3 `:219`; `roundPractice.tsx:205` |
| E1-12 | Fixed | "11 ones is 1 ten and 1 one." | U3 `:88` |
| E1-13 | Fixed | Check: "Ana did 702 − 156. She wrote 654."; Practice story "Ana finds 200 − 118. Find it too. Then check Ana's answer."; Test "Ana finds 811 − 559. She gets 252. Is she right?" | U3 `:198`, `:727`; `AddingAndSubtractingWithin1000Test.tsx:82` |
| E1-14 | Fixed | 0 addend: "7 + 0 = 7. Adding 0 keeps the same number."; Show me lines drop 0 places ("6 tens and 7 ones. 67."); reverse hint "200 has 2 hundreds."; take-away tens with 0: "Taking away 0 keeps the same number." | U3 `:467`, `:525`, `:613`, `:625`; U4 `:390` |
| E1-15 | Fixed | "Do not take the smaller digit from the bigger one. Not enough ones? Break a ten first." | U3 `:630`, `:692` |
| E1-16 | Fixed | Test: "951 − 797. Start with the ones. Do you need to break something first?"; explain "Yes. Not enough ones. Break a ten." / "Yes. No tens. Break a hundred first." / "No. There are enough ones." | `AddingAndSubtractingWithin1000Test.tsx:64-66` |
| E1-17 | Fixed | "7 + 8 + 1 is more than 10. Type all the tens." | U3 `:95` |
| E1-18 | Kept (lead call) | Unit 3 title stays "Adding and Subtracting Within 1000"; open item for the rule page. | |
| E1-21 + lead call "times fact" | Fixed | The Watch already opens with "6 × 70 means 6 groups of 70." (before any "times fact"); its fact step now says "6 groups of 7 tens. 6 × 7 = 42 is a times fact. That is 42 tens." "Times, not plus." → "4 groups of 8 tens. Not 4 + 8." (and 8 + 5, 9 + 7, Practice `Not g + m`). Watch title "5 × 60: the times fact ends in 0". | `L/diagrams/groups.tsx:46`, `:78`; U4 `:25`, `:64`, `:103`, `:132`, `:220`, `:300` |
| E1-22 | Fixed | "5 × 6 = 30 already ends in 0. 30 tens = 300. 300 has two zeros." (Watch frame, Check Q2 show, Practice Show me). | `L/diagrams/groups.tsx:97`; U4 `:116`, `:340` |
| E1-23 | Fixed | Split hint with 1 hundred says "10 tens make 1 hundred." once. | U4 `:313` |
| E1-28 | Fixed | `vocabulary.md` updated: share / equal groups / in each group, ones digit / tens and ones digits, "Not 4 + 8", two zeros, same distance source, "in all" source fixed (MG5 Even/Odd), and every word this round changed. | `_planning/Grade-3/PlaceValueAndFluencyTo1000Lab/vocabulary.md` |
| Tests carry hints (lead call) | Checked, nothing to remove | `shared/engine/UnitTest.tsx:72-79` never shows `step.hint`, Show me or feedback during a Test; every Test question in this lab has `visual: null` (brute force: 0 Test questions with a picture). The `hint` strings are a required field the engine ignores. No lab-added Test help exists. The English checker's note came from reading the `hint` field. | |

### Polish

| ID | Status | Note |
|---|---|---|
| E1-24 | Fixed | "Times facts. The orange ones are harder." (the hard cells are orange in the lab CSS, not gray). `L/diagrams/groups.tsx:183` |
| E1-25 | Fixed | "Jay's way only works before the middle." `roundPractice.tsx:187` |
| E1-26 | Fixed | Add total hint "Then write the tens and the ones." U3 `:524` |
| E1-27 | Not fixed | Lab title "Place Value and Fluency to 1000": renaming touches the shell, LAB_STATUS and glossary, not a one-line change. Needs Mr. Lee. |
| C1-10 | Partly | "Now you try": gap after 5 tens, ones in stacks of 5 (as on the mat). The slide of 10 tapped pieces into the new stick is not one line; left. U3 `:381-399` |
| C1-11 | Not needed | Checker: no fix. |
| C1-15 | Not fixed | Optional, not one line. |
| C1-16 | Not fixed | The stage is sized for the last frame (`frameStageSize`), not CSS; cropping the ask frame needs a picture change. Still visible: `screenshots/r1f-u4-check-q2-820.png` (about 100 px under the groups). |

## 3. Changed files

All in this lab; **no shared file changed** (so no other lab is affected). `MG6_COORDINATION.md` needed no line.

- `L/logic.ts` (plural helpers, draws for C1-02 / C1-06 / C1-09)
- `L/diagrams/roundLine.tsx`, `L/diagrams/pics.tsx` (`playOnMiss`, optional; nothing else uses it yet), `L/diagrams/blocks.tsx` (`takeBackFrames`, captions), `L/diagrams/groups.tsx`
- `L/units/roundPractice.tsx`, `RoundingToNearestTen.tsx`, `RoundingToNearestTenTest.tsx`, `RoundingToNearestHundred.tsx`, `RoundingToNearestHundredTest.tsx`, `AddingAndSubtractingWithin1000.tsx`, `AddingAndSubtractingWithin1000Test.tsx`, `MultiplyingByMultiplesOfTen.tsx`, `MultiplyingByMultiplesOfTenTest.tsx`, `ModuleTest.tsx`
- `_planning/Grade-3/PlaceValueAndFluencyTo1000Lab/vocabulary.md`
- The shell `MG6_PlaceValueAndFluencyTo1000Lab.tsx` was not changed (it already passes `onRetrySame` with `makeUnlike`).

## 4. New or rewritten student text

**Unit 1**
- Watch: "Round 63 to the nearest ten. Which ten is closer to 63?" … "63 is 3 away from 60. It is 7 away from 70." "3 is less than 7. 63 is closer to 60." "63 rounds to 60." (generated)
- Watch 196 / Practice boundary: "The hundreds digit did not change: 3 and 3." (No case; work line "hundreds digit stays 3")
- Check: "You typed the tens. Type the whole number." · "35 is the middle. Round to a tens number." · "Yes! 75 is in the middle." · "Count by tens: 290, then the next ten. It has 3 digits." (×2) · "299 is not a tens number. Count by tens." · "465 is the middle. Round to a tens number." · "Yes! Jay made a mistake. 468 rounds to 470."
- Key Idea: "Which two tens is the number between? Find the middle."
- Practice: "Count by tens from 60. What ten comes next?" · "675 is in the middle. In the middle, we round up. 675 rounds to 680." · "Which ten is it closer to?" · "No. 468 rounds to 470. Jay's way only works before the middle." · wrap-up "Jay made a mistake."
- Test: "Which two tens is 521 between?"

**Unit 2**
- Watch 345: "345 rounds to 300. Do not round to 350 first."
- Check: "640 is a tens number. Count by hundreds." · "You typed the hundreds. Type the whole number." (×2) · "650 is the middle. Which hundred is closer?" · "450 is the middle. Which hundred is closer?" · "Yes! 446 is just before the middle." · "970 is a tens number. Count by hundreds."
- Key Idea: "Which two hundreds is the number between? The middle ends in 50." · "Look at the number. Round it only once."
- Test: "Which two hundreds is 521 between?" · "To the nearest ten, 632 rounds to 630. Now round 632 to the nearest hundred." · explain "To the nearest hundred, 632 rounds to 600." · (hint, never shown) "Look at 632, not 630."

**Unit 3**
- Watch tab "Take away and check: 524 − 251": "Start with the ones. Take away 1 one. There are 4 ones. That is enough." · "Take away 5 tens. There are only 2 tens. Not enough. Break a hundred." · "Check by adding. Add back 251: 273 + 251." · "Add back the part you took away. So 273 + 251 = 524." Look here: "Look here. Not enough tens. Break a hundred."
- Captions (generated): "There is only 1 one." / "There are no tens." / "10 ones is 1 ten." / work "1 new ten".
- Check Q1: "11 ones is 1 ten and 1 one." · "7 + 8 + 1 is more than 10. Type all the tens."
- Check Q3: "Ana did 702 − 156. She wrote 654. Check her answer by adding: 654 + 156 = ☐" · nudge "Ones: 4 + 6 = 10. 10 ones make a new ten." · why "Count the new ten." / "Count the new hundred." / "Add 654 + 156. Do not copy the start number." · show "Watch: add back the part Ana took away. 654 + 156 = 810." · "Yes! 654 + 156 = 810." · "Adding back gives 810. The start was 702. Is Ana right?" · nudge "Adding back must give the start number again. Is 810 the same as 702?" · why "810 is not 702. Ana did 6 − 2 in the ones. Not enough ones: break first." · "Yes! Ana made a mistake. She did 6 − 2."
- Key Idea: "Not enough tens? Break a hundred."
- Practice (generated): "Tens: 2 + 4 + 1 = ☐ tens" · "7 + 0 = 7. Adding 0 keeps the same number." · "10 ones is 1 ten." · "Yes. 10 ones make a new ten. No ones left." · "Put the tens together. No tens." · explain "Tens: 0 + 0 = 0." · "Then write the tens and the ones." · "6 tens and 7 ones. 67." · "Count the ones in 538. Can you take away 2 ones?" · "There is 1 ten. Can you take away 7 tens?" / "There are no tens to take away." · "Taking away 0 keeps the same number." · "No tens to take away. 6 tens stay." · "Take away 7 tens. No tens left." · "Do not take the smaller digit from the bigger one. Not enough ones? Break a ten first."
- Practice "Is Ana right?": story "Ana finds 466 − 179. Find it too. Then check Ana's answer." · "Ana wrote 287. Check her answer by adding: 287 + 179 = ?" · hint "Add back the part she took away. Ones first." · "Add Ana's number. Do not copy the start number." · "Adding back gives 466. The start was 466. Is Ana right?" · hint "Adding back must give 466 again. Did it?" · show "Yes. Adding back gives 466 again." / "No. Adding back gives 610, not 466. Ana took the smaller digit from the bigger one." · wrap-up "… Ana is right." / "… 433 + 179 = 612, not 466. Ana made a mistake."
- Test: "951 − 797. Start with the ones. Do you need to break something first?" · explains above · "Ana finds 811 − 559. She gets 252. Is she right?"

**Unit 4**
- Watch: "6 groups of 7 tens. 6 × 7 = 42 is a times fact. That is 42 tens." · "5 × 6 = 30 already ends in 0. 30 tens = 300. 300 has two zeros." · title "5 × 60: the times fact ends in 0" · Look "Look here. The fact already ends in 0. Count the zeros."
- Times facts caption: "Times facts. The orange ones are harder."
- Check Q1: "4 groups of 8 tens. Not 4 + 8." · "Type only how many tens are left." · "32 tens has one 0 at the end, not two. Try again."
- Check Q2: "8 × 50. How many tens in all?" · nudge "50 is 5 tens. 8 groups of 5 tens. 8 × 5." · "8 groups of 5 tens. Not 8 + 5." · "That is 8 × 50. How many tens is that?" · show "Watch: 8 groups of 5 tens. 8 × 5 = 40. 40 tens." · "Yes! 40 tens." · "So 8 × 50 = ☐" · nudge "40 tens. 10 tens make 1 hundred." · "40 tens, not 40 ones." · "40 tens. 10 tens make 1 hundred. Try again." · show "Watch: 8 × 5 = 40 already ends in 0. 40 tens = 400. 400 has two zeros." · "Yes! 8 × 50 = 400."
- Check Q3: "9 groups of 7. Not 9 + 7." · "63 tens has one 0 at the end, not two. Try again."
- Check Q4: "Type how many tens, not the number." · "8 tens has one 0 at the end, not two. Try again."
- Practice (generated): "6 groups of 7. Not 6 + 7." · "81 tens = ☐ hundreds and 1 ten" / "28 tens = 2 hundreds and ☐ tens" · "10 tens make 1 hundred." (1 hundred) · zero fact "So 5 × 60 = ?", hint "30 tens. 10 tens make 1 hundred.", show "5 × 6 = 30 already ends in 0. 30 tens = 300. 300 has two zeros.", miss "30 tens, not 30 ones. What number is 30 tens?" / "30 tens is not 3000. 10 tens make 1 hundred." · other facts "21 tens is not 2100. 10 tens make 1 hundred." · missing number "3 × ☐ = 240", "3 tens is not 3. What number is 3 tens?" / "3 tens is not 300. What number is 3 tens?" · "200 has 2 hundreds."
- Test: "12 tens = 1 hundred and ☐ tens" / "81 tens = ☐ hundreds and 1 ten" · "6 × 50 = ?" (typed) · "3 × ☐ = 240".

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | **0 errors** (whole app, last run after the final edit) |
| `npx eslint` (lab folder + shell) | **0 errors**, 28 warnings (react-refresh "only export components", same kind as round 0's 32) |
| `npx vite build` | **Built** (1 m 8 s). Only the usual chunk-size warning. |
| Test / unit import check | Every `*Test.tsx` and `ModuleTest.tsx` imports only `logic.ts`, shared files or other Test files. |
| `node scripts/english-check.cjs --grade 3` (units + diagrams) | 371 strings, **0 over 15 words**. 20 flags, all the round-0 by-design kinds ("N rounds to N" plural false positives, "in all", "Not enough …?" questions, "Which hundred is closer?" labels). No new kind. |
| Brute force (scratchpad `r1f/brute.tsx`, every bucket × 2,500 draws, every Test and the Module Test × 3,000 sittings, 7,672 picture scenes) | See below. |

**Brute force numbers** (final run, `out4.txt`):
- **Repeated questions per sitting: 0** in all 4 Unit Tests and the Module Test (3,000 sittings each). Lengths always 10 / 20.
- **Yes/No split: 48–52% Yes** in every Yes/No slot (Practice: boundary hundreds digit 51%, Jay 50–51%, new ten / new hundred 48/52%, break a hundred 49%, Ana 51%; Tests: 50–52%).
- **Typed / pick share ≤ 40% in every slot, with four inherent exceptions** (each slot has only 2 or 3 possible answers by design):
  - "Where is n?" pick per bucket (one bucket is all one side by definition: midpoint is always "In the middle"; clear/boundary/threeDigit are before/past about 50/50). Across the "Round to the nearest ten" type it is about 38% / 25% / 37%; Unit 2 about 33% each.
  - Unit 2 boundary rounding: 900 or 1000, 50/50 (the bucket's whole point). Unit 2 Test `boundaryHundredQuestion` and Module Test q8: 1000 at 51% (same two outcomes).
  - Unit 3 take-away "break first?" per bucket (single: a ten 51%; double: a hundred 51%); across the type no answer is over 40%.
  - Zero-fact answers spread over 4 products (top 25–27%).
- **No answer shown before it is asked: 0 leaks** in every bucket and Test, except the intended one: "Is Ana right?" step 2 when Ana is right (about half the draws), adding back gives the start number that is in the story. That is the check working (C1-09: "When she's right, it comes back to the start number, which is the point of the check").
- **"Try one like it" never the same: 0 / 600** per bucket (`makeUnlike` + `problemKey`); live check also logged a different problem (5 × 60 → 8 × 50).
- **`speakableText()`** on 707,380 generated lines (final run) (prompts, hints, Show me, explains, wrap-ups, diagnose lines, Test prompts/explains) and every frame caption / spoken / work line: **0 "question mark", 0 raw ×/÷**.
- Grammar scan: 0 "1 tens / 1 hundreds / 1 ones", 0 "There are 1 / There are 0 / only 0", 0 "Count on 0", 0 "closest", 0 "Times, not plus", 0 "Two zeros." fragment, 0 "is a ten". The only "0 tens" left is the take-away work line after a ten is broken from a single ten, e.g. "6 hundreds, 0 tens, 15 ones": a place list that matches the written column's crossed-out digit, kept on purpose. The final run also caught one Show me line "0 tens. That is enough." (take-away tens step when the number taken has no tens); it now says "No tens to take away. That is enough." (`L/units/AddingAndSubtractingWithin1000.tsx:605`).
- Every picture renders at step 0 and finished (0 throws).

**Browser** (headless Edge, own user-data-dir per shot, `--force-prefers-reduced-motion`, vite on 9976, temporary harness page, now deleted). Screenshots kept in `screenshots/`:
- Unit 1 Watch round-down (63 → 60, end state): `r1f-u1-watch-rounddown-820.png`, `-1180.png`, `-1366.png`
- Unit 3 new tab end state (524 − 251, then 273 + 251 = 524; written column 5 2 4): `r1f-u3-takeback-end-820.png`, `-1180.png`, `-1366.png`
- Unit 4 Check Q2 (8 × 50, step 2 typed box): `r1f-u4-check-q2-820.png`, `-1180.png`, `-1366.png`
- Typed zero-fact Practice after a 3000 miss (miss line, hint, ring, no answer shown): `r1f-u4-zerofact-typed-820.png`, `-1180.png`, `-1366.png`
- Wrong two-button tap after the show-it ("Did the hundreds digit change?"; the show-it has played to "changed too: 1 to 2" / "did not change: 1 and 1", hundreds digits ringed, same question still asked): `r1f-u1-twobutton-wrongtap-820.png` (Yes case), `-1180.png`, `-1366.png` (No case)

**Help ladder walk** (Practice zero fact, spoken text through `speakableText`):
1. "So 5 times 60 equals what number" → typed 3000 → "30 tens is not 3000. 10 tens make 1 hundred." + hint "30 tens. 10 tens make 1 hundred."
2. typed 30 → "30 tens, not 30 ones. What number is 30 tens?" → Show me button.
3. Show me: "Here's how: 5 times 6 equals 30 already ends in 0. 30 tens equals 300. 300 has two zeros. 5 times 60 equals 300. The answer is 300."
4. Got it → wrap-up "Solved, with help. 5 times 60 equals 5 times 6 tens equals 30 tens equals 300. Now solve one like it on your own." Try one like it shown, Next problem locked.
5. Try one like it → a different problem (8 × 50).

Two-button walk (Practice boundary 296): wrong tap → prompt stays "296 rounds to 300. Did the hundreds digit change?", feedback "Not that one. Reread each choice and test it against the picture.", hint "Look at the hundreds digit of 296 and of 300.", show-it plays; the same question is still asked afterwards.

## 6. Noticed, not fixed (for the next round)

- **Practice two-button steps elsewhere** (Jay, Ana, "new ten?", "new hundred?", "break a hundred?") still only ring the picture on a wrong tap; the merged list asked for the show-it-on-miss only for the hundreds-digit step. `PicPlan.playOnMiss` now exists, so it is one flag per step if the lead wants it.
- **The tapped wrong button is not marked red/✗ in Practice** for grade 3+: `shared/engine/StepProblem.tsx:790-797` marks tried buttons only for early learners. The two-button memory rule says "clearly marked wrong (red, ✗)". That is a shared-engine change (all labs), so not done here.
- **Show me hold is long on zero / big facts**: "Got it" stayed disabled about 45 s at the default Slow speed for 5 × 60 (the hold is the length of the frames from the fact to the end, including 3 bundles sliding). Not changed this round.
- The engine's generic choice miss line "Not that one. Reread each choice and test it against the picture." shows on a words-first draw before the picture has appeared (the picture comes in with the same miss).
- `src/pages/math-levels/bash.exe.stackdump` (04:55, before this fixer started) and `ffr1f-harness.html` / `src/ffr1f-harness.tsx` (another agent's harness) are in the tree; not mine, not touched.

## 7. Rule ideas (lead handles; tagged with source and scope)

1. **Two-outcome Practice steps that drop a step for some draws** (source: MG6 Place Value, Unit 2 boundary, C1-05; scope all grades): "When a bucket's draws make a step's answer always the same, drop that step for the bucket rather than the bucket's other draws; keep the step that still decides something." (Probably just a checklist note, not a rule for Mr. Lee.)
2. **A Watch example's answers on the way must clear the Check's step answers, not only its final answer** (source: this lab Unit 3, the suggested 524 − 263 would have shown "6 tens left", Check Q4 step 2's answer; scope all grades). Same idea as the curriculum checker's rule idea 2; this is one more example for it.
3. **Plural / zero helpers belong in shared code** (source: MG5 Extending E2-03 and this lab E1-04, now copied twice; scope all grades): `thereAre`, `thereOnly`, `placesW`, `oneMore`, `leftW` could move to `shared/components/placeWords.tsx` on the next shared pass so a third lab doesn't copy them again.
