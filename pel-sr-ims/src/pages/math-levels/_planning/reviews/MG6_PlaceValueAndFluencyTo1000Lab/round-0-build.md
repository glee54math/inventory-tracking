# MG6 Place Value and Fluency to 1000 — round 0 (build)

- **Date:** 2026-12-05 · **Builder:** math-lab-builder (Stage 1–2), working from `mockup/index.html`, `look-2026-12-05.md` and `decisions-2026-12-05.md` (13 decisions, Mr. Lee away).
- **Shell:** `src/pages/math-levels/MG6/MG6_PlaceValueAndFluencyTo1000Lab.tsx` (+ `MG6_PlaceValueAndFluencyTo1000Lab_styles.css`)
- **Lab folder:** `src/pages/math-levels/MG6/PlaceValueAndFluencyTo1000Lab/`
- **Not committed.**

## What was built

The old lab was rebuilt in place. Unit ids were kept, so saved progress still matches.

**Shell.** It was generated from the MG5 Extending shell.
- Read-aloud: TtsProvider + ReadAloud.
- Watch first, with the key `mathlab.watchFirst.MG6PVF:<student>:<unitId>`.
- `PlayShowOnRight.Provider` around ExploreArea (decision 8).
- **No** EarlyLearnerProvider (decision 1): typed boxes use the iPad number keyboard.
- Root class `pvf-lab lab-base`. The Key Idea is hidden on Tests by the shared lab-base.css (confirmed in screenshots).
- The help ladder and retry rules come from the shared engine:
  - 1st miss: hint + Look here.
  - 2nd miss: Show me.
  - "Try one like it" uses `makeUnlike`.

**Colors** (decision 9): the same hundreds / tens / ones colors as MG5. Answers are violet. Taken pieces get a red slash in both rows. The colors come from the new shared `shared/components/placeWords.tsx`.

**Pictures** (all step-player frames, built on StepFrameKit):

| File | What it draws |
|---|---|
| `diagrams/roundLine.tsx` | Number line. Every tick is labeled; the end boxes start as "?" and fill in; dashed middle mark; arcs that draw themselves; the dot slides to the answer; digit row (decision 13). `twoWayFrames` draws two lines for "Ten or hundred?". |
| `diagrams/blocks.tsx` | Place mat with flats, sticks and cubes, plus a written column that grows beside it (decision 4). Violet new pieces and small "1" marks. Broken pieces. Cross-outs. "No tens to take away." captions. |
| `diagrams/groups.tsx` | Groups of tens in boxes. Count rings. 10 tens become 1 flat. The missing-number "share" picture. `FactsTable`. |
| `diagrams/pics.tsx` | Still, Show and ShowMe; `checkPic` and `planVisual`. |

**Words-first Practice draws** (decision 7): half the rounding Practice problems start with no picture. The picture appears on the first miss. An empty dashed box no longer shows in the meantime (lab CSS `.pvf-lab .problem-visual:empty`).

### Unit 1: Rounding to the Nearest Ten (3.NBT.1)
- **Watch:**
  - Pair: "Which ten is closer? (67)" and "Right in the middle (85)".
  - Tab: "Across a hundred (196)". The hundreds digit changes.
- **Practice buckets:**

  | Bucket | Number type |
  |---|---|
  | clear | 2-digit |
  | midpoint | ends in 5, half 2-digit |
  | boundary | x91–x99 / x01–x09; asks whether the hundreds digit changed |
  | threeDigit | 3-digit |
  | shortcut | "Is Jay right?": type the answer first, then Yes/No; always words-first |

  - Steps: between (sentence blanks) → middle → Before / In / Past (fixed order) → round.
  - A middle number skips the middle and side steps.
- **Test:** 10 questions, pass 9. Words only.
  - clearTen, betweenTen, sideTen, midTen, threeDigitTen, justBeforeTen, boundaryTen, hundredsDigitTen, jayTen, midThreeTen.

### Unit 2: Rounding to the Nearest Hundred (3.NBT.1)
- **Watch:**
  - Pair: "Which hundred is closer? (270)" and "Just before the middle (345)", which ends "Round once: 345 is not 350."
  - Tabs: "In the middle (950)" and "Ten or hundred? (562)" (two lines).
- **Practice buckets:**
  - clear: a third of the "before the middle" numbers are x41–x49.
  - midpoint
  - boundary: 951–999 / 901–949.
  - mixedDiscrimination ("Ten or hundred?"): random order, and the picture follows that order.
  - shortcut ("Is Jay right?")
- **Test:** 10 questions, pass 9. Words only.
  - clearHundred, betweenHundred, pastMiddleHundred, justBeforeHundred, midHundred, boundaryHundred, twoWayTen, twoWayHundred, jayHundred, upHundred.

### Unit 3: Adding and Subtracting Within 1000 (3.NBT.2)
- **Watch:**
  - Pair: "Add 367 + 258" and "Take away 503 − 168" (no tens: break a hundred first).
  - Tab: "Check by adding: 335 + 168" (decision 10: 3 examples, no Count up tab).
- **Now you try** (decision 11): in 248 + 175, tap 10 ones to make a new ten, then 10 tens to make a new hundred.
- **Practice buckets:**
  - addNoRegroup
  - addSingleRegroup: the Yes/No "new ten? / new hundred?" steps appear only here.
  - addDoubleRegroup
  - subNoRegroup: leaves out the "break?" steps.
  - subSingleBorrow
  - subDoubleBorrow
  - checkAdd ("Is Ana right?")
- **Words** (decision 5): "new ten", "break a ten / a hundred". Students never see carry, borrow or regroup. The bucket ids still say Regroup/Borrow internally (student-invisible).
- **Test:** 10 questions, pass 9.
  - addNone, addTen, addHundred, addBoth, subNone, subOne, breakFirst (No / Yes, a ten / Yes, a hundred), subBoth, subZero, ana.

### Unit 4: Multiplying by Tens (3.NBT.3)
- Title: "Multiplying by Tens" (decision 3). The word "multiple" is never used. The unit id is still `multiplyMultiplesOfTen`.
- **Watch:**
  - Pair: "6 × 70" and "5 × 60: the fact ends in 0".
  - Tab: "Missing number: 4 × ☐ = 280".
- **Times facts** button: the facts table as help (decision 12). It is also shown after a hard-fact miss in Practice. It never appears on Tests.
- **Practice buckets:** byTen, easyFact, hardFact, zeroFact (pick 30 / 300 / 3000, shuffled), reverse ("How many tens make 240?").
- **Look fixes, both done:**
  - The missing-number picture no longer prints "240 = 24 tens" before step 1 asks.
  - Step 2 no longer repeats step 1's question.
- **Test:** 10 questions, pass 9.
  - byTen, tensInAll, easyFact, split, hardFact, zeroPick, zeroFact, reverseTens, reverse, hardFactGiven.
  - Half the hard-fact questions give the fact (decision 2).
  - zeroFact uses 5 × even and zeroPick uses even × 5, so the two never match.

### Module Test
- 20 questions, pass 19, 5 per unit. Words only.
  - Unit 1: clearTen, midThreeTen, boundaryTen, hundredsDigitTen, jayTen.
  - Unit 2: justBeforeHundred, midHundred, boundaryHundred, twoWayHundred, jayHundred.
  - Unit 3: addTen, addBoth, subOne, subZero, ana.
  - Unit 4: byTen, easyFact, hardFact, zeroPick, reverse.
- Every Test and the Module Test use the lab-local `distinct()` from `logic.ts`, so no prompt repeats within one sitting.

## Exact Check questions (16 questions, one at a time, KCheck)

Typed = number box; Pick = buttons. The rule is at least 40% typed: Unit 1 has 6/9, Unit 2 7/8, Unit 3 9/13 and Unit 4 9/10.

**Unit 1**
1. "34 is between 30 and ☐." (Typed 40) → "Round 34 to the nearest ten." (Typed 30)
2. "Is 75 closer to 70 or to 80?" (Pick 70 / 80 / **Same distance**) → "Round 75 to the nearest ten." (Typed 80)
3. "298 is between 290 and ☐." (Typed 300) → "Round 298 to the nearest ten." (Typed 300) → "298 rounds to 300. Did the hundreds digit change?" (Pick Yes)
4. "Round 468 to the nearest ten." (Typed 470; words first) → "Jay wrote 460. He changed the 8 to a 0. Is he right?" (Pick No)

**Unit 2**
1. "630 is between 600 and ☐." (Typed 700) → "Round 630 to the nearest hundred." (Typed 600)
2. "The middle of 400 and 500 is 450. Is 446 past the middle?" (Pick No) → "Round 446 to the nearest hundred." (Typed 400)
3. "960 is between 900 and ☐." (Typed 1000) → "Round 960 to the nearest hundred." (Typed 1000)
4. "Round 385 to the nearest ten." (Typed 390; words first, two lines) → "Round 385 to the nearest hundred." (Typed 400)

**Unit 3**
1. "476 + 185. Ones: 6 + 5 = ☐" (Typed 11) → "11 ones make a new ten and 1 one. Tens: 7 + 8 + 1 = ☐ tens" (Typed 16) → "476 + 185 = ☐" (Typed 661)
2. "600 − 247. Ones: 0 − 7. Do you need to break something first?" (Pick Yes) → "There are no tens. What do you break?" (Pick a hundred) → "Break a hundred, then a ten. 600 = 5 hundreds, ☐ tens and 10 ones." (Typed 9) → "600 − 247 = ☐" (Typed 353)
3. "702 − 156 = ☐" (Typed 546; words first) → "Ana wrote 654. Is she right?" (Pick No) → "Check by adding: 546 + 156 = ☐" (Typed 702)
4. "538 − 172. Ones: 8 − 2. Do you need to break something?" (Pick No) → "Tens: 3 − 7. Not enough. Break a hundred. Tens: 13 − 7 = ☐" (Typed 6) → "538 − 172 = ☐" (Typed 366)

**Unit 4**
1. "4 × 80. How many tens in all? 4 × 8 = ☐ tens" (Typed 32) → "32 tens = 3 hundreds and ☐ tens" (Typed 2) → "4 × 80 = ☐" (Typed 320)
2. "6 × 50. How many tens in all?" (Typed 30) → "So 6 × 50 = ?" (Pick 30 / **300** / 3000)
3. "9 × 7 = ☐" (Typed 63; words first) → "9 × 70 = ☐" (Typed 630)
4. "240 = ☐ tens" (Typed 24) → "3 groups. 24 tens. How many tens in each group?" (Typed 8) → "3 × ☐ = 240" (Typed 80)

## Check → Practice bucket → Test

| Check | Bucket | Test questions |
|---|---|---|
| U1 Q1 34 | clear | clearTen, betweenTen, sideTen |
| U1 Q2 75 | midpoint | midTen, midThreeTen |
| U1 Q3 298 | boundary | boundaryTen, hundredsDigitTen |
| (Watch 196 + Practice) | threeDigit | threeDigitTen, justBeforeTen |
| U1 Q4 468 + Jay | shortcut | jayTen |
| U2 Q1 630 | clear | clearHundred, betweenHundred, upHundred |
| U2 Q2 446 | clear (just before the middle) | pastMiddleHundred, justBeforeHundred |
| (Watch 950 only) | midpoint | midHundred |
| U2 Q3 960 | boundary | boundaryHundred |
| U2 Q4 385 two ways | mixedDiscrimination | twoWayTen, twoWayHundred |
| (U1 Q4 Jay only) | shortcut | jayHundred |
| (none) | addNoRegroup | addNone |
| (Watch + Now you try) | addSingleRegroup | addTen, addHundred |
| U3 Q1 476 + 185 | addDoubleRegroup | addBoth |
| (none) | subNoRegroup | subNone, breakFirst ("No") |
| U3 Q4 538 − 172 | subSingleBorrow (break a hundred) | subOne, breakFirst |
| U3 Q2 600 − 247 | subDoubleBorrow (no tens) | subZero, subBoth, breakFirst |
| U3 Q3 702 − 156 + Ana | checkAdd | ana |
| (Watch 6 × 70 only) | byTen | byTen |
| U4 Q1 4 × 80 | easyFact | tensInAll, easyFact, split |
| U4 Q2 6 × 50 | zeroFact | zeroPick, zeroFact |
| U4 Q3 9 × 70 | hardFact | hardFact, hardFactGiven |
| U4 Q4 240 | reverse | reverseTens, reverse |

**Buckets with no Check question:**
- U2 midpoint and U2 shortcut. Both are taught in the Watch (the 950 tab) and in Unit 1's Check.
- addNoRegroup and subNoRegroup: the easy versions.
- byTen

The checkers may want one more Check question for the U2 midpoint.

## Missing / open items

1. **Unit 2 boundary bucket:** 2 of its 4 step answers are always the same.
   - Step 1 "between" is always 900 and 1000, and step 2 "middle" is always 950, because every boundary number sits in the 900s.
   - Steps 3–4 (side, round) vary.
   - Options: (a) keep it, since the bucket is about rounding up to 1000; (b) also draw x91–x99 numbers rounded to the hundred, which would change what the bucket is about.
   - Seen in brute force as `roundingNearestHundred boundary step0/step1: constant answer`. Click path: Unit 2 → Practice → "Round to the nearest hundred" → keep pressing New problem until 9xx appears.
2. **Unit 4 placement** (decision 2) needs Mr. Lee.
   - "Groups of", "×" and times facts are taught in MG7 Multiplication Foundations, which comes after this lab.
   - Unit 4 teaches "× means groups of" in its Watch and offers the facts table, but a student with no facts will struggle on the hard-fact Test questions.
3. **Bucket ids** still say Regroup/Borrow (addSingleRegroup, subSingleBorrow…). Students never see them; changing them would reset saved progress.
4. **By-design English-check flags:**
   - "1 points" plural false positives on "N rounds to N".
   - "in all" in "How many tens in all?" (from the approved mockup).
   - "Not enough?" in hints.
   - "Which hundred is closer?" labeled as a relative clause.
   - "? hundreds and N tens" mid-question mark (the Test split question).
5. **By-design brute-force "leak" flags:**
   - The rounding answer is one of the two ends the student just typed.
   - "Check by adding" gives back the first number.
6. **The Unit 4 Check picture leaves empty space** under the boxes at 820. The stage is sized for the last frame, when the flat appears.

## Shared files

| File | Change |
|---|---|
| `shared/components/placeWords.tsx` | **NEW** (only shared change). Place-colored words and digits (`pv`, `Digits`, `DigitsSum`, `T3`, `hundredsW` / `tensW` / `onesW`), copied from MG5 Extending's `diagrams/easColors.tsx`. MG5 not touched. Logged in `MG6_COORDINATION.md`, now under Done. |
| `shared/anim/StepFrameKit.tsx`, `StepFramePlayer.tsx`, `BlockFramePlayer.tsx`, `shared/components/KCheck.tsx`, `placeColors`, timing | Read only. |

## Verification

- **`npx tsc --noEmit -p tsconfig.app.json`:** 0 errors in the whole app (last run after the final edits).
- **eslint** (lab folder + shell + placeWords.tsx): 0 errors. 32 react-refresh "only export components" warnings, the same as other labs.
- **`node scripts/english-check.cjs --grade 3`** (units + diagrams): only the by-design flags listed above remain. Fixed earlier:
  - "Read which one is asked" → "Read the question: ten or hundred?"
  - The relative clause in the intro → "Which ten is closest to 67?"
  - The echo question → "How many tens make 240?"
- **Brute force** (scratchpad `bf/brute.tsx`, 400 problems per bucket, 300 sittings per Test). Results:
  - Every bucket draws problems of its own type.
  - Every picture renders at every step and in Show me.
  - `makeUnlike` never returns the same problem.
  - Yes/No answers are about 50/50.
  - Shuffled picks land on every position.
  - Unit Tests have 10 questions and the Module Test has 20.
  - **0 sittings with a repeated prompt** in any Test or the Module Test (3 runs). Before `distinct()` it was 1–2 in 300.
- **Headless Edge screenshots** (vite on port 9971, own user-data-dir per shot):
  - Saved in `screenshots/` with the prefix `b0-` (kept).
  - Sizes: 820×1180, 375×812 (through an iframe, because headless Edge will not lay out narrower than 492 px), 1024×1366, 1180×820, 1366×768, 1280 and 1440.
  - Checked: Watch end states for all units, the two-line 562 tab, Checks for Units 1–4, Practice for Units 1–4, Unit 1 Test, Module Test.
- **Fixed from screenshots:**
  - Words-first Practice showed an empty dashed box.
  - The Unit 3 Watch captions repeated the equation shown in the bold work line underneath. Captions now say the step in words ("Add the tens."); the spoken text and the work line keep the equation.
- **Headless caveat:** inner CSS transitions do not finish under virtual time. Under reduced motion the pictures now turn inner transitions off (the `tr()` helper), which is also right for students with reduced motion.
- **Not tested here:** real audio, a real iPad keyboard, touch timing.

## For the lead (files the builder may not edit)

- **LAB_STATUS.md:** MG6 Place Value and Fluency to 1000 → "Built (round 0), 2026-12-05; review rounds next."
- **glossaryData.ts:**
  - Unit 4 is now titled "Multiplying by Tens".
  - New picture parts: the "?" end boxes, the dashed middle mark, the distance arcs, the written column beside the place mat, and the facts table button.
  - "Is Jay right?" / "Is Ana right?" Practice types.
  - Words-first rounding problems.
  - The Test no-repeat rule within a sitting.
- **Rule files:**
  - Decision 1 needs a line in `math-lab-builder.md`: grade 3+ labs keep read-aloud but leave out EarlyLearnerProvider (iPad number keyboard). Source: MG6 Place Value and Fluency, grades 3+.
  - Proposed rule: Tests must not show the same prompt twice in one sitting. Wrap the question list in a de-dupe like `distinct()`. Source: this lab; scope: all labs. Ask Mr. Lee whether it belongs in the shared engine.
