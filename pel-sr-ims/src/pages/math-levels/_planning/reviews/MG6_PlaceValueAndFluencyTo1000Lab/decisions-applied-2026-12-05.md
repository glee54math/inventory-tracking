# Mr. Lee's answers applied: MG6 Place Value and MG7 Multiplication Foundations (2026-12-05)

These are Mr. Lee's answers on `_planning/reviews/AllLabs_RuleProposals_2026-12-05/answers.json`: Q3 (move Unit 4), Q7 (lab title), Q4 (Yes/No follow-ups) and Q6 ("Right!" when the answer is No).

- **Not committed, nothing staged.** I used `git mv` for history and then unstaged it, so git shows the moved files as deleted (D) in MG6 and new (??) in MG7.
- **No screenshot deleted.** I overwrote my own first `d1f-mg6-test-followup-820.png` (a harness click mistake) and the two `d1f-mg7-u6-check-*` shots (a headless blank-paint glitch). All three were made in this pass.
- **Not touched:** `shared/**`, other labs, md rule files, LAB_STATUS and the glossary.

## 1. Q3: Unit 4 "Multiplying by Tens" moved to the end of MG7

### Files moved or removed (MG6 → MG7)

| From (MG6 `PlaceValueAndFluencyTo1000Lab/`) | To (MG7 `MultiplicationFoundationsLab/`) |
|---|---|
| `units/MultiplyingByMultiplesOfTen.tsx` | `units/MultiplyingByMultiplesOfTen.tsx` (moved) |
| `units/MultiplyingByMultiplesOfTenTest.tsx` | `units/MultiplyingByMultiplesOfTenTest.tsx` (moved) |
| `diagrams/groups.tsx` (only Unit 4 used it) | `diagrams/TensGroups.tsx` (moved; class `pvf-facts*` → `mf-facts*`) |
| `diagrams/pics.tsx` (Units 1–3 still use it, so it **stays**) | `diagrams/TensPics.tsx` (a **copy**; labs never import across labs) |
| `logic.ts` "Multiplying by tens (Unit 4)" section: `isHardFact`, `MultKind`, `drawMult`, `drawReverse` (**removed from MG6**) | `tensLogic.ts` (new): those, plus `hundredsW` / `tensW` / `onesW` / `placesW` / `distinct` copied |
| MG6 CSS times-facts table (`.pvf-facts*`, **removed**) | MG7 CSS `.mf-facts*`, plus `.problem-visual:empty`, plus `--qh` hundreds green (light and dark) |

### MG6 lab after the move
- **Unit list:** `units/index.ts` now lists 3 units.
- **Home text:** "Round to the nearest ten and hundred. Add and take away within 1000." The "Multiply by tens." sentence is gone (`MG6_PlaceValueAndFluencyTo1000Lab.tsx:102-103`).
- **Module Test:** it keeps its rule of 5 questions from each unit, so it is now **15 questions** (was 20).
  - Pass mark: **14** (was 19). 14/15 = 5 stars and 13/15 = 4 stars by `moduleStars.ts`, so it still passes at 5 stars.
  - Location: `units/ModuleTest.tsx`. The home card still reads "15 questions. 5 from each unit."
- **No Key Idea mentioned Unit 4.** I found no other text that names it.

### MG7 lab
- **Unit list:** `units/index.ts` adds the unit 6th, after Patterns in the Table. The unit id `multiplyMultiplesOfTen` is kept.
  - Saved MG6 stars for this unit do not carry over, because progress is stored per lab.
- **Content carried over as reviewed:**
  - The Watch pair (6 × 70 with 5 × 60, then a Missing-number tab).
  - The 4-question KCheck with Look-here spots. The ids are now `u6-*`.
  - Practice: two types, 5 buckets, words-first draws, and the times-facts table as help after a miss.
  - The 10-question Test (pass 9) and the help ladder.
- **Leans on the times facts:** the Key Idea now reads "6 × 70 means 6 groups of 70. 70 is 7 tens. / Use the times fact: 6 × 7 = 42. So 6 × 70 = 42 tens. / 10 tens make 1 hundred. 42 tens = 420." (`units/MultiplyingByMultiplesOfTen.tsx:460-464`).
- **No Yes/No question** in this unit (Check, Practice or Test), so the Q4 follow-up rule adds nothing here. Every praise line is for a typed answer, so Q6 does not apply either.
- **Module Test:** now **30 questions** (was 25). It adds `byTenQuestion`, `easyFactQuestion`, `hardFactQuestion` (imported as `tensHardFactQuestion`), `zeroFactSwapQuestion` and `reverseQuestion`.
  - Pass mark: **28** (was 23). 28/30 = 5 stars and 27/30 = 4 stars, the same "passes at 5 stars" rule as before.
- **New in the MG7 Module Test:** `distinctWords()` (`units/ModuleTest.tsx`) keeps a prompt from showing twice in one sitting, judged by its words.
  - Brute force found "What is 9 × 9?" (and 9 × 6, 9 × 7, 9 × 8) from One-Digit Facts **and** from Patterns in the Table in the same sitting: 137 times in 3,000 sittings.
  - The shared engine did not catch these, because its key also counts the picture.
  - This problem was there before the move, in the older MG7 units.

### MG7 shell changes (`MG7_MultiplicationFoundationsLab.tsx`, now built the way the MG6 shell is)
- **Read-aloud** (required in MK1–MG11 by Mr. Lee's Q1):
  - The lab is wrapped in `TtsProvider`, with no EarlyLearnerProvider, so typed boxes use the iPad number keyboard.
  - `ReadAloud` covers the hero text, unit goal, Key Idea, foot notes and mastery banner.
  - `SpeakButton` reads the tab names, and `ReadAllButton` is in the Explore, Practice and Test panels.
- **Watch first:** `ExploreArea watchFirst={`MG7MF:${student}:${unit.id}`}`. Only Unit 6 has a moving Explore picture, so only Unit 6 waits.
- **PlayShowOnRight:** a right KCheck answer replays its show-it a little faster. Only Unit 6 uses KCheck.
- **"Try one like it"** in every MG7 unit (the retry rule covers all labs):
  - It never repeats the same problem (`makeUnlike`) and is kept per unit in sessionStorage (`useRetryDebts`).
  - While a retry is owed, the type switch is locked. Reset clears owed retries.
- **Home text:** shortened into grade-3 sentences, because it is now read aloud. "Learn what × means: equal groups and arrays. … Then multiply by tens."
  - The heading is unchanged: "3 groups of 4 = 3 × 4 = 12".
  - The stars note is now the MG6 one: "Solve each kind of problem 2 times with no help. Only Mixed problems give stars."
- **Module Test card:** "30 questions. 5 from each unit."

### `src/utils/levelSubsections.ts`
- `MG7_MultiplicationFoundationsLab` now needs `["MG5_EvenOddAndArraysLab", "MG6_PlaceValueAndFluencyTo1000Lab"]`, with a comment: the moved unit uses tens and hundreds (line ~486).

## 2. Q7: lab title
- **New title:** "Round, Add, and Subtract within 1,000". It is used in the lab heading (`MG6_PlaceValueAndFluencyTo1000Lab.tsx:102`), the rail brand (`:440`) and `levelSubsections.ts:114` (label).
  - The back button now says "← Back to Round, Add, and Subtract" (`:494`).
- **Kept:** file names, the skillId, the export names and the unit titles.
- **Glossary not touched:** `admin-glossary/glossaryData.ts:631` still says "MG6 Place Value & Fluency". **For the lead or the glossary owner.**

## 3. Q4: every Yes/No gets a follow-up (MG6; the moved unit has none)

**How I read the rule:**
- A follow-up's answer is never **stated** before it is asked, in the Yes/No prompt, its explain or its praise. I changed several explains and praises for this.
- Restating something the student already worked out is allowed, as Mr. Lee wrote ("even if it's restating something…").
- Test follow-ups never say who is right and make sense whatever was picked.

### Checks (KCheck; a wrong tap still follows the two-button rule; the follow-up comes next)

| Where | Yes/No (right answer) | Follow-up (typed) → answer |
|---|---|---|
| U1 Check Q3, `RoundingToNearestTen.tsx:157` | "298 rounds to 300. Did the hundreds digit change?" (Yes). The praise is now "Yes! The hundreds digit changed." and no longer names the digit. | "What is the hundreds digit of 300?" → **3** |
| U1 Check Q4, `:198` | "Jay wrote 460… Is he right?" (No). Praise: **"Right!** Jay made a mistake…" | "468 is ☐ away from 470." → **2** (words only; the show-it draws the distances) |
| U2 Check Q2, `RoundingToNearestHundred.tsx:95` | "Is 446 past the middle?" (No). Praise: **"Right!** 446 is just before the middle." | Already followed by the typed "Round 446 to the nearest hundred." → **400** (no change) |
| U3 Check Q2 | "Ones: 0 − 7. Do you need to break something first?" (Yes) | Already followed by "There are no tens. What do you break?" (A ten / **A hundred**). It is a two-button pick, not Yes/No, so I kept it. Then the typed steps 9 and 353. |
| U3 Check Q3, `AddingAndSubtractingWithin1000.tsx:222` | "…Is Ana right?" (No). Praise: **"Right!** Ana made a mistake. She did 6 − 2." | "Break first. Then do the ones. Ones: 12 − 6 = ☐" → **6** |
| U3 Check Q4, `:259` | "Ones: 8 − 2. Do you need to break something?" (No). The praise already said "Right!". | New: "Ones: 8 − 2 = ☐" → **6** (then the tens step 13 − 7 = 6 and 366, as before) |

### Practice (StepProblem; the follow-up is the next step)

| Where | Yes/No | Follow-up → answer |
|---|---|---|
| U1 boundary bucket, `roundPractice.tsx:124, :200` | "N rounds to R. Did the hundreds digit change?" Its explain no longer names the digit. | "What is the hundreds digit of R?" → R's hundreds digit. Typing R says "Type only the hundreds digit."; typing N's digit says "That is the hundreds digit of N. Look at R." |
| U1 + U2 "Is Jay right?", `roundPractice.tsx:140, :231` | "Jay wrote J… Is he right?" | "N is ☐ away from R." → \|N − R\| (picture asked before the distances are drawn) |
| U3 Add (new ten / new hundred buckets), `AddingAndSubtractingWithin1000.tsx:529, :574` | "N ones. Do you make a new ten?" and "N tens. Do you make a new hundred?" Explains are now "Yes. 10 ones make a new ten." and "No. There are less than 10 ones." | **Yes:** "13 ones = 1 ten and ☐ ones" → 3 ("☐ one" when it is 1). **No:** "No new ten. How many ones are in the answer?" → the ones. The same pair is used for the tens / hundred. |
| U3 Take away (break buckets), `:700` | "Tens: a − b. Do you need to break a hundred?" Explain: "Yes. Break a hundred into 10 tens." | "You break a hundred into 10 tens. How many tens are there now?" or "You do not break a hundred. How many tens are there now?" → the tens now. The hint names what was already broken. |
| U3 "Is Ana right?", `:786` | **Reordered:** check by adding first, then "Is Ana right?". Its explain no longer gives the difference. | "Ana made a mistake. Find the right answer: a − b = ?" or "Ana is right. Find it yourself too: a − b = ?" → a − b. This was step 1 before. Story: "…Check Ana's answer. Then find it yourself." |

The 3-choice steps ("Before / In / Past the middle", "No / Yes, a ten / Yes, a hundred") are not two-button Yes/No. I left them as they were, and each is followed by a typed step.

### Tests (`followUp` on the TestQuestion: part 1, then part 2; right only when both are right)

| Question | Follow-up (typed) → answer |
|---|---|
| U1 `hundredsDigitTenQuestion` (also in the Module Test) | "Round N to the nearest ten." → R |
| U1 `jayTenQuestion` (also in the Module Test) | "How far is N from the nearest ten?" → \|N − R\| |
| U2 `pastMiddleHundredQuestion` | "Round N to the nearest hundred." → R. This is Mr. Lee's own example: "Is 347 closer to 300? → What is 347 rounded to the nearest hundred?" |
| U2 `jayHundredQuestion` (also in the Module Test) | "How far is N from the nearest hundred?" → \|N − R\| |
| U3 `anaQuestion` (also in the Module Test) | "a − b = ?" → a − b. Part 1's explain (shown only on the results page) is now "Yes. She is right." / "No. She made a mistake." |

- **Jay follow-up changed after brute force:** it was "Round N…" at first. When Jay is right, his number **is** the rounded number, so that answer was printed in part 1 half the time. I switched it to the distance.
- **Repeat check:** the lab's own `distinct()` (`logic.ts:327`) now also checks follow-up prompts. "Round 396 to the nearest ten." can no longer appear as one question's follow-up and as another question in the same sitting.

## 4. Q6: "Right!", not "Yes!", when the answer is No
- **MG6:** U1 Check Q4 (Jay), U2 Check Q2 (446), U3 Check Q3 (Ana). U3 Check Q4 already said "Right!".
  - Brute force: 0 Practice explains for a No answer start with "Yes".
- **MG7 (whole lab checked):** no "Yes!" praise anywhere for a No answer.
  - The old units praise with "Right — …".
  - Their No-answer explains start "No — …".
  - The moved unit has no Yes/No.

## Measured numbers (brute force: esbuild bundle in the scratchpad plus the real `drawDistinct` from the shared engine)

### Practice: every type × bucket × 2,000

| Unit | Problems | Yes/No steps | Yes share | Without a follow-up | Follow-up not typed |
|---|---|---|---|---|---|
| MG6 U1 | 10,000 | 3,775 | 51.1% | 0 | 0 |
| MG6 U2 | 10,000 | 2,000 | 48.4% | 0 | 0 |
| MG6 U3 | 14,000 | 10,000 | 50.6% | 0 | 0 |
| MG7 U6 | 10,000 | 0 | — | — | — |

- **U1 and U2:** a follow-up answer appears in its Yes/No's prompt or explain 0 times.
- **U3:** that count is 4,357 of 10,000. These are the **No** cases, where the follow-up restates a count already in the prompt (e.g. "7 ones. Do you make a new ten?" → No → "How many ones are in the answer?" 7). Restating is allowed by Mr. Lee's note. The Yes cases are never printed.

### Tests: 3,000 sittings each

| Test | Length / pass | Repeats | Yes/No without a follow-up | Yes share | Follow-up answer in part 1 |
|---|---|---|---|---|---|
| MG6 U1 | 10 / 9 | 0 | 0 | 50.1%, 51.3% | 0 |
| MG6 U2 | 10 / 9 | 0 | 0 | 50.5%, 49.5% | 3,000 (the past-the-middle rounding) |
| MG6 U3 | 10 / 9 | 0 | 0 | 51.2% | 1,537 (Ana right) |
| MG6 Module | 15 / 14 | 0 | 0 | 51.3%, 52.1%, 50.1%, 49.3% | 1,478 (Ana right) |
| MG7 U6 | 10 / 9 | 0 | — | — | — |
| MG7 Module | 30 / 28 | 0 (was 137 before `distinctWords`) | — | — | — |

- **Wrong length:** 0 in every Test.
- **Follow-ups never name the answer or who is right:** 0 times in every Test.
- **U2 past-the-middle:** its answer (300 or 400) is one of the two ends printed in part 1, exactly as in Mr. Lee's example.
- **Ana right:** the right difference is Ana's number. This cannot be avoided for any follow-up that asks the difference.
- **Follow-up answer spread:** the most common follow-up answer is 26% (distance 3 on the Jay ten question). The rest are under 15%.
- **Answers above 40% (not caused by this pass):**
  - U2 `boundaryHundredQuestion` is "1000" 50% of the time. The last hundred has only 2 possible answers (900 or 1000) by design. The same question is in the MG6 Module Test.
  - MG7 `sameTotalSamePictureQuestion` (older Unit 1) is a fixed "False — …" question.
- **Most common answer on other questions:** about 34% on the 3-choice questions. MG7 U6 is 26%.

## Verification
- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` → 0 errors (whole app).
- **eslint** on all changed files (MG6 shell and folder, MG7 shell and folder, levelSubsections) → 0 errors. 49 warnings, all the existing `react-refresh/only-export-components` kind.
- **Build:** `npx vite build` → built in 37 s. The only warning is the usual chunk-size one.
- **English:** `node scripts/english-check.cjs --grade 3` (MG6 shell and folder, MG7 shell, the moved unit, its Test and TensGroups) → 472 strings, **0 over 15 words**.
  - 23 flags, all by-design kinds: "N rounds to N" plural false positives, "Not enough …?", "in all", "Which hundred is closer?".
- **Screenshots** in `screenshots/`: headless Edge with reduced motion, a temporary harness `pvd1f-harness.html` + `src/pvd1f-harness.tsx` (both deleted), vite on port 9984 (stopped), and every Edge I started has exited.
  - `d1f-mg6-home-820.png`, `d1f-mg6-home-1180.png`: the renamed lab home. It shows 3 units and "Module Test: 15 questions. 5 from each unit."
  - `d1f-mg7-u6-watch-820.png`, `d1f-mg7-u6-watch-1180.png`: MG7 Unit 6 in the rail (6th), the new Key Idea, read-aloud icons and the Watch pair.
  - `d1f-mg7-u6-check-820.png`, `d1f-mg7-u6-check-1180.png`: the Check "1. 4 × 80. How many tens in all? 4 × 8 = ☐ tens". Each is cropped from a tall shot, because scrolling in headless Edge paints blank.
  - `d1f-mg6-test-followup-820.png`, `d1f-mg6-test-followup-1180.png`: after tapping "Yes" on "Jay rounds 154… Is he right?", the follow-up "How far is 154 from the nearest ten?" shows with a typed box.
    - In the 1180 shot the harness's own page grid squeezes the panel. That is the harness, not the lab.
- **Not tested:** the live app (it needs a login), a real iPad, the voice, and tapping through every new follow-up in a browser.

## For the lead
- **Shared engine:** `noRepeat.ts` `questionKey` ignores `followUp` and counts the picture. Two questions with the same words but different pictures, such as MG7 "What is 9 × 9?", still both show. I fixed this per lab (MG6 `distinct`, MG7 `distinctWords`). A shared fix would cover every lab.
- **Glossary** (`glossaryData.ts:631`) still uses the old MG6 lab name.
- **Lab status:** LAB_STATUS was not updated.
