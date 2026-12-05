# MG5 Place Value to 1000: step round 1 fixes (2026-12-04)

Fixer for `step-round-1-merged.md` (items 1–11 under "Fix"). Mr. Lee was away; nothing committed.
Nothing under `shared/` was edited; no other lab touched.

## 1. Summary
**11 Fixed**, 0 partly fixed, 0 needs decision, 0 not fixed. One extra change: the 347 example's
main Look-here (`LOOK.tens`, Check Q4 "421 ☐ 412") now lands on step 4 "Look at the tens…" instead
of step 3 (see item 3).

**Item 4 choice: option A.** "Greater means bigger." moved up to the 512/498 hundreds step
("5 hundreds. 4 hundreds. Greater means bigger." + "Hundreds: 5 > 4"), so the meaning is heard just
before the first spoken *greater*; the sign step is now just "512 is greater than 498." (E2-35's
order kept: meaning where *greater* is first used.) In code, `meaning` puts the line on the first
place step whose work line uses ">".

## 2. Items
| # | ID | Status | What changed | Where |
|---|---|---|---|---|
| 1 | SC1-02 | Fixed | Unit 3 Check 4 ("Write five hundred forty-two") show-it is now the words above a place chart with 5 / 4 / 2 in the columns (reviewer's option b). No part's worth is written, so "40" never shows before "542 = 500 + ☐ + 2". | `units/ReadingWritingNumbers.tsx:75-83` (`WordsInChart`), `:289-291` |
| 2 | SC1-03 | Fixed | Unit 4 Check 1 show-it (612/389) and its twin (285/704) stop at step 2 "Look at the hundreds first." (`to={AT.first}`): the problem line with an empty "?" box and the ringed big squares, no sign. Other Unit 4 show-its checked: Q2 Mia, Q3 456/465 and "Read it" are each the last step of their question; Q4 "421 ☐ 412" ends on its own sign with no "greater than" words (item 9). None shows a later step's sign or box answer. | `units/ComparingNumbers.tsx:77, 106, 119` |
| 3 | SE1-01 + SC1-05 | Fixed | `compareFrames`: "the same" and its work line sit on the step of their place; the next place starts "Look at the …". 347/372: step 3 "3 hundreds. 3 hundreds. The same." + "Hundreds: 3 = 3"; step 4 "Look at the tens. 4 tens. 7 tens." + "Tens: 4 < 7". Tens the same too: "Look at the tens. 4 tens. 4 tens. The same." + "Tens: 4 = 4", then "Look at the ones. 5 ones. 6 ones." + "Ones: 5 < 6" (one step fewer; no Look-here or show-it uses that path); all equal ends "… Every place is the same." The 421/412 show-it follows the same pattern. 347's step numbers unchanged. **Look-here recheck:** `LOOK.tens` (Q4 "421 ☐ 412") moved from step 3 to step 4 (`AT.tens`): its line now says the hundreds are the same, and step 4 says "Look at the tens…", with steps 1–3 listed above. Landing on step 3 would stop before "Look at the tens" is on screen. `AT.same` removed. | `diagrams/MovingPictures.tsx:549-597`; `units/ComparingNumbers.tsx:76-77, 347-349` |
| 4 | SE1-02 | Fixed (option A) | See Summary. | `diagrams/MovingPictures.tsx:571-583`; `units/ComparingNumbers.tsx:340` (comment) |
| 5 | SE1-03 | Fixed | Look-here lines no longer repeat the step they jump to. Unit 4: `trap` "Look here. 498 has more nines, but fewer hundreds."; `signsRead` "Look here. Start with the first number."; `signs` "Look here. Find the open side."; `tens` "Look here. 347 and 372 have the same hundreds."; Unit 3: `noTens` (item 8). Also Unit 3 `threeWays` → "Look here. 253 has 3 parts." (its old line "put the parts together" would have repeated item 6's new caption word for word). | `units/ComparingNumbers.tsx:84, 87, 90, 91`; `units/ReadingWritingNumbers.tsx:34` |
| 6 | SE1-04 | Fixed | Unit 3 step 5 (all of 253, 403, 340, and the 706 / 805 show-its): caption "Expanded form: put the parts together." with the work line "253 = 200 + 50 + 3" read once. The old caption "200 + 50 + 3 is expanded form." and its `speak` are gone. *Expanded form* kept in all three examples. | `diagrams/MovingPictures.tsx:495-506` |
| 7 | SE1-05 | Fixed | The examples are named: `threeWaysWords` "Look here. In 253, we say hundreds, then tens, then ones."; `noTensWords` "Look here. 403 has no tens. We do not say a word for tens."; `noOnes` "Look here. 340 has no ones. We do not say a word for ones."; `hundredsPart` "Look here. In 403, 4 hundreds are 400. That is the first part."; `tensSign` "Look here. 347 has 4 tens. 372 has 7 tens." | `units/ReadingWritingNumbers.tsx:38, 41, 42, 44`; `units/ComparingNumbers.tsx:89` |
| 8 | SC1-08 | Fixed | `noTens` (Check 2 "506 = 5 hundreds, ☐ tens and 6 ones"): "Look here. 403 has 0 tens. The 0 is in the tens place." It still lands on 403's step 3 "No tens. Nothing to add." It only talks about 403, not 506. The optional 403 caption change was not made. | `units/ReadingWritingNumbers.tsx:39` |
| 9 | SC1-10 / SE1-07 | Fixed | `compareFrames` takes an `endCap`. The Check 4 "421 ☐ 412" show-it plays all 5 steps and ends on "The open side faces 421." with the box filled: "421 > 412" (the 5th step's line is silent). It never says "is greater than", the "Read it" answer. The show line matches the picture. | `diagrams/MovingPictures.tsx:549, 590-597`; `units/ComparingNumbers.tsx:284` |
| 10 | SC1-11 | Fixed | The Mia show-it starts at "2 hundreds. 3 hundreds." (`from={AT.hundreds}` = 2), and the "456 ☐ 465" show-it starts at "Look at the tens. 5 tens. 6 tens." (`from={AT.tens}` = 3). | `units/ComparingNumbers.tsx:201, 248` |
| 11 | SE1-06 | Fixed | `tensCount`: "Look here. 347 and 372 have the same hundreds. Count the sticks." | `units/ComparingNumbers.tsx:88` |

### Look-here / step-index recheck (all spots)
Each frame list was printed (scratch esbuild run) and checked:
- Unit 3 (`AT` unchanged: 1 hundreds, 2 tens, 3 ones, 4 parts, 5 words). 253: H→"2 hundreds. 200.", T→"5 tens. 50.", O→"3 ones. 3.", parts→"Expanded form: put the parts together.", words→"We say:". 403: notens→"No tens. Nothing to add.", hundreds→"4 hundreds. 400.", ones→"3 ones. 3.", words→"We say:". 340: words→"We say: three hundred forty". All OK.
- Unit 4: 512 `hundreds` 2→"5 hundreds. 4 hundreds. Greater means bigger.", `trap` 4→"498 has two nines. It is still less."; 347 `tens` 3→"Look at the tens. 4 tens. 7 tens." (moved, see item 3), `tensCount` 3→same step, `tensSign` 4→"347 is less than 372."; signs `faces` 1→"The open side faces the greater number.", `read` 5→"Read from left to right." All OK.

## 3. Changed files
- `src/pages/math-levels/MG5/PlaceValueTo1000Lab/diagrams/MovingPictures.tsx` (lab only)
- `src/pages/math-levels/MG5/PlaceValueTo1000Lab/units/ComparingNumbers.tsx`
- `src/pages/math-levels/MG5/PlaceValueTo1000Lab/units/ReadingWritingNumbers.tsx`
- `src/pages/math-levels/_planning/Grade-2/PlaceValueTo1000Lab/vocabulary.md` (rows: expanded form; greater / Greater means bigger; Look at the hundreds first / the same)
- No shared files. Practice, the Unit Tests and the Module Test don't use these frames or lines (no Practice/Test change needed).

## 4. New or rewritten student text
Watch captions (`MovingPictures.tsx`):
- "Expanded form: put the parts together." (Unit 3 step 5; work line still read, e.g. "253 equals 200 plus 50 plus 3")
- "{h} hundreds. {h} hundreds. The same." / "Look at the tens. {t} tens. {t'} tens.[ The same.]" / "Look at the ones. {o} ones. {o'} ones.[ Every place is the same.]"
- "5 hundreds. 4 hundreds. Greater means bigger." (512/498); sign step "512 is greater than 498."
- Show-it end step: "The open side faces 421." (work "421 > 412", silent)

Look-here lines:
- Unit 3: "Look here. 253 has 3 parts." / "Look here. In 253, we say hundreds, then tens, then ones." / "Look here. 403 has 0 tens. The 0 is in the tens place." / "Look here. 403 has no tens. We do not say a word for tens." / "Look here. 340 has no ones. We do not say a word for ones." / "Look here. In 403, 4 hundreds are 400. That is the first part."
- Unit 4: "Look here. 498 has more nines, but fewer hundreds." / "Look here. 347 and 372 have the same hundreds." / "Look here. 347 and 372 have the same hundreds. Count the sticks." / "Look here. 347 has 4 tens. 372 has 7 tens." / "Look here. Find the open side." / "Look here. Start with the first number."

## 5. Verification
- `npx tsc --noEmit -p tsconfig.app.json`: pass.
- `npx eslint` on the 3 changed files: 0 errors (20 old fast-refresh warnings).
- `npx vite build`: pass (only the usual chunk-size warning).
- Test/unit import check: no imports changed.
- Frames brute force (scratch, esbuild + renderToStaticMarkup): about 10,000 pairs (a 100–999 step 7 × b 100–999 step 11) with `meaning` on. "Greater means bigger." appears exactly once when a > b and never otherwise. No "The same. Look…" caption is left. The longest caption sentence is 5 words. The named examples above are printed and correct, including the singular "1 ten" and "1 one".
- `node scripts/english-check.cjs --grade 2` on the 3 files: 129 strings, 0 over 12 words. 1 flag: the old false "passive" on the Key Idea "… is expanded form." (`ReadingWritingNumbers.tsx:608`, not changed).
- Screenshots (harness of StepFramePlayer at the last step, 1280 wide; harness deleted):
  - `step-screenshots/sr1-u4-watch-pair-end-1280.png`: 512/498 and 347/372 with the new steps.
  - `step-screenshots/sr1-u4-showits-1280.png`: the Q1 show-it and its twin (stop at step 2), Mia (from step 3), 456/465 (from step 4), 421/412 (ends on the filled sign), and 345/346 (tens the same).
  - `step-screenshots/sr1-u3-watch-and-542-show-1280.png`: 253 and 403 with the new step 5, and the 542 show-it (words + place chart).
- Not done: the help-ladder walk in the live app with spoken text logged (login-gated; the KCheck shell was not changed). No iPad / voice listening.

## 6. Noticed, not fixed
- `LOOK.hundreds` (Unit 4 Q1/Q2) still says "Look here. Look at the hundreds first." and doesn't name 512/498 (SC1-13 nit; not in this list).
- Unit 4 `LOOK.words` ("The words say the hundreds, then the tens, then the ones.") doesn't name its example. It points to Now you try (not a step player).
- Unit 3 Key Idea still says "200 + 50 + 3 is expanded form." (`ReadingWritingNumbers.tsx:608`). It is fine as is, but it no longer matches the Watch wording "Expanded form: put the parts together."
- The Unit 3 work lines still say the parts twice in a row: step 4 "200 + 50 + 3", then step 5 "253 = 200 + 50 + 3". This was accepted in SE1-04 (one repeat removed).
- SC1-07 (the look mark stays after Next/Back) and SC1-06 (stacked phone layout) are shared or left for Mr. Lee. Not touched.

_Note (fixer, later the same day):_ a stuck screenshot job finished after the harness was deleted and overwrote two sr1 images with blank/login pages. Both were retaken: `sr1-u4-showits-1280.png` and `sr1-u3-watch-and-542-show-1280.png`. The new Unit 3 image shows the code as it is now, so its step 5 reads "Expanded form shows the parts." (a later round's wording), not this round's "Expanded form: put the parts together." The blank `sr1-u4-explore-820.png` was removed.
