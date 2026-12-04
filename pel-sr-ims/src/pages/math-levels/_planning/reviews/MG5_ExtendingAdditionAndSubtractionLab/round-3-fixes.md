# MG5 Extending Addition & Subtraction: round 3 fixes (2026-12-03, final pass)

- **Input:** `round-3-merged.md`. Details are in `round-3-curriculum.md` and `round-3-english.md`. History is in `round-2-fixes.md`.
- **No review round follows.** This pass was checked only by the fixer (brute force, build and screenshots below).
- **Not touched:**
  - the Unit 1 files, the Module Test's Unit 1 questions, and the lab and unit titles;
  - all shared files, MG1–MG4, MG5 Place Value and Even/Odd;
  - LAB_STATUS, the glossary, and the rule, agent and skill md files.
- Nothing was committed.
- **Paths:** they are under `pel-sr-ims/src/pages/math-levels/MG5/ExtendingAdditionAndSubtractionLab/` unless they say otherwise. Every change has a `Round 3 (ID)` comment in the code.

## Summary

| Result | Count | IDs |
|---|---|---|
| Fixed | 7 | C3-01 + E3-02 (counted once), E3-01, C3-02, E3-03, E3-04, E3-05 (all 3 lines), E3 out-of-lane (zero-tens ones step) |
| Skip (as agreed) | 2 | C3-03, C3-04 |
| Needs decision | 0 | |

Both Majors (C3-01 + E3-02, E3-01) are fixed.

## Items

| ID | Result | What changed | Where |
|---|---|---|---|
| C3-01 + E3-02 | Fixed | The "someone's trade" half of "Same amount?" is now a claim: "Ana makes a new ten. She writes 5 tens and 8 ones. Is she right?". A right claim (the honest trade) is Yes. A wrong one (the new piece counted twice, or a ten broken into 1 one) is No. "Did the amount change?" is gone from Practice and stays only in the Check, where it is always No. See the wording table below. The "Is … the same as N?" half is unchanged. | `units/ExplainingStrategies.tsx:470–499, 531` |
| E3-01 | Fixed | Each re-count prompt now names the step before it, so "now" has one reading. Typing the take-away result gets "Do not take away yet. Count the ones." (for tens: "… Count the sticks."). See the prompt table below. | `units/AddSubtractWithin1000.tsx:701, 708–721, 743–766` |
| C3-02 | Fixed | The sub3 mix is now 1 : 1 : 1 : 1: no break / break a ten / break a hundred only (ones fine, tens short) / break both. | `units/AddSubtractWithin1000.tsx:664–674` |
| E3-03 | Fixed | The no-new-ten explain now says "53 is 10 too small." in Practice and the Test, which also covers the Module Test. | `units/ExplainingStrategies.tsx:702`; `units/ExplainingStrategiesTest.tsx:180` |
| E3-04 | Fixed | A right claim in "Is it right?" is drawn with 11–19 ones, so its 4th step never has 0 as the answer. The diagnose is now "You typed 1. That is the new ten. How many ones are left?". | `units/ExplainingStrategies.tsx:627–633, 690` |
| E3-05 | Fixed | (a) The estimate diagnose says "Look at the dot. Is it near 200 or 300?" (the two ends of that number line), not "the other end". (b) The Test and Module q22 hint is "What number is 6 tens and 13 ones?". (c) The "Too big? Too small?" `say` line now sets up Sam: "… Sam adds 178 + 409. He gets 287. 287 is not close to 600. It is too small." | `units/AddSubtractWithin1000.tsx:924, 411`; `units/ExplainingStrategiesTest.tsx:82` |
| E3 out-of-lane | Fixed | Zero tens, 403 − 158 half: after "Then break a ten. How many ones are there now?" there is now "Take away the ones: 13 − 8 = ?" before the total. To keep one step count in the bucket, the 405 − 132 half gets "Take away the tens: 10 − 3 = ?" after the hundred is broken. Both halves now have 6 steps. `drawSub3` no longer draws a tens take-away whose answer equals the tens taken away (10 − 5). | `units/AddSubtractWithin1000.tsx:773–793, 836–856`; `logic.ts` (`drawSub3`, zeroTensOnesOk guard) |
| C3-03 | Skip | As agreed. The right claim's 4th step stays. | none |
| C3-04 | Skip | As agreed: the Unit 5 Test has no claim item. It is listed for Mr. Lee. | none |

**C3-01 + E3-02: the new trade-claim text**

| Line | Wrong claim (answer No) | Right claim (answer Yes) |
|---|---|---|
| Show me | "5 tens and 8 ones is 58, not 48. Ana made a mistake. Look: 4 tens and 8 ones. Still 48." The picture then plays the right trade and ends on "4 tens, 8 ones = 48". | "4 tens and 8 ones is 48. The same amount." |
| Explain | "No. 5 tens and 8 ones is 58, not 48." | "Yes. Still 48." |
| Wrap-up | "Ana made a mistake. A new ten keeps the amount: 48." The other kinds say "A new hundred keeps the amount" or "Breaking a ten keeps the amount". | "Still 48. The same amount." |

**E3-01: the new re-count prompts**

| Re-count | No break | After a break |
|---|---|---|
| Ones | "No need to break. How many ones are there?" | "Break a ten. How many ones are there now?" |
| Tens | "No need to break. How many tens are there?" | "Break a hundred. How many tens are there now?" or "You broke a ten for the ones. How many tens are there now?" |

## Decisions I made (please check)

1. **C3-02: I took the reviewer's "better" option** and added "ones fine, tens short" (breakHundred) to sub3.
   - Its first decision is "Take away 4 ones. Do you need to break something first?" → No ("No. There are enough ones."). The "Yes, a hundred" choice is false there.
   - Round 1 worried that "a hundred" could be read as thinking ahead. With today's wording, the prompt names only the ones.
   - Where: Unit 4 → Practice → Take away within 1000. `units/AddSubtractWithin1000.tsx:674`.
   - How often: 1 sub3 problem in 4.
2. **To keep sub3ZeroTens at one step count, both halves gained a step** (E3 out-of-lane). The 403 − 158 half got the ones take-away the English checker asked for. The 405 − 132 half got "Take away the tens: 10 − 3 = ?". The other options were to drop a step or leave the halves uneven (a step-meter leak, C2-01).
   - Side effect: in that half, the total's hint and Show me still say "Take away 3 tens and 1 hundred." as a summary of the whole problem.
   - Where: `units/AddSubtractWithin1000.tsx:851`.
3. **Wrong-claim Show me (C3-01):** the words name the mistake first and then say "Look: 4 tens and 8 ones. Still 48." That way the picture, which plays the right trade, agrees with what is said. I took the reviewer's option "say first: The right way" in plain words. The picture code did not change.
4. **"Breaking a ten keeps the amount"** is the English checker's suggested wording for the break-a-ten wrap-up. It uses one gerund. If Mr. Lee prefers, "Break a ten: still 47." would avoid it.
5. **"Do not take away yet" is added to the after-break re-count too**, not only to the no-break one. The reading is the same: typing the ones left after taking away.
   - When the ones left are one more than the old ones (taking away 9), the existing "A ten is 10 ones, not 1 one." fires first. This is about 10% of break draws.
6. **The tens take-away guard** (`drawSub3` zeroTensOnesOk: the tens left ≠ the tens taken away). This follows the round-1 C1-13 rule for ones.

## Changed files

All of these are lab-local. No shared file changed and no other lab is affected.

- `units/ExplainingStrategies.tsx`
- `units/ExplainingStrategiesTest.tsx` (the Module Test picks up q22's hint and the Unit 5 Test explain)
- `units/AddSubtractWithin1000.tsx`
- `logic.ts` (one guard in `drawSub3`)
- `pel-sr-ims/src/pages/math-levels/_planning/Grade-2/ExtendingAdditionAndSubtractionLab/vocabulary.md`: a round-3 line; the "How many … now?" row rewritten; the "Did the amount change?" row updated; a new row "Ben makes a new ten. He writes … Is he right? / … made a mistake. A new ten keeps the amount."
- New screenshots: `screenshots/r3-u5-trade-claim.png`, `screenshots/r3-u4-sub3-four-kinds.png`, `screenshots/r3-u4-zerotens-six-steps.png`

## New or rewritten student text

- **U5 trade:**
  - Prompt: "{Name} makes a new ten / makes a new hundred / breaks a ten. {He/She} writes {parts}. Is {he/she} right?"
  - Show me (right): "{parts} is 48. The same amount."
  - Show me (wrong): "{parts} is 58, not 48. {Name} made a mistake. Look: 4 tens and 8 ones. Still 48."
  - Explain (right): "Yes. Still 48."
  - Explain (wrong): "No. {parts} is 58, not 48."
  - Wrap-up (wrong): "{Name} made a mistake. A new ten keeps the amount: 48." (or "A new hundred keeps the amount" / "Breaking a ten keeps the amount")
- **U5 critique:**
  - Explain: "{Name} left out the new ten. 53 is 10 too small. 38 + 25 = 63." (Practice and the Test)
  - Diagnose: "You typed 1. That is the new ten. How many ones are left?"
- **U5 Test (and Module q22) hint:** "What number is 6 tens and 13 ones?"
- **U4 re-counts:**
  - Ones: "No need to break. How many ones are there?" / "Break a ten. How many ones are there now?"
  - Tens: "No need to break. How many tens are there?" / "Break a hundred. How many tens are there now?" / "You broke a ten for the ones. How many tens are there now?"
  - Diagnose: "Do not take away yet. Count the ones." / "Do not take away yet. Count the sticks."
- **U4 zero tens, new tens step:**
  - Prompt: "Take away the tens: 10 − 3 = ?"
  - Hint: "Start at 10. Take away 3."
  - Show me: "Take away 3 tens. 7 tens left."
  - Explain: "Tens: 10 − 3 = 7."
  - Diagnose: "Take away. Do not add."
- **U4 estimate diagnose:** "Look at the dot. Is it near 200 or 300?"
- **U4 Watch `say`:** "… Sam adds 178 + 409. He gets 287. 287 is not close to 600. It is too small."

## Verification

- `npx tsc --noEmit -p tsconfig.app.json`: 0 errors, after the last edit.
- `npx eslint` on the lab folder and the shell: **0 errors**, 40 warnings. These are the same 40 as rounds 1–2.
- `npx vite build`: passes, after the last edit. The only warning is the chunk-size one that was already there.
- **Test/unit import check:** no `*Test.tsx` imports a unit file. `ModuleTest.tsx` imports only `*Test.tsx` files.
- `node scripts/english-check.cjs --grade 2` on the 3 changed unit files: 237 strings, 0% over the limit. The only flag is the known "Not enough ones?" in the Key Idea.
- **Brute force** (esbuild bundle + `renderToStaticMarkup`; scratch `r3fix/` in the session scratchpad, not in the repo). It ran 1000 draws of all 24 Practice buckets, with every prompt, hint, Show me, explain, wrap-up and `diagnose` for 0–1000, and the picture at each help rung. It also ran 1000 sittings of each unit Test (2–5) and of the Module Test. Extra checks used 4000 draws.

| Check | Result |
|---|---|
| Numbers outside 0–1000, negative answers | 0 (after the guard: 5000 more zero-tens draws and 1000 Module sittings, 0) |
| Banned words (carry, borrow, regroup, column, round, flip, side by side) | 0 |
| "1 ones / 1 tens / 1 hundreds", "there are 1 / 0", "and 0 ones" | 0 |
| Duplicate choices, `diagnose` firing on the right answer, render errors at any rung | 0 |
| One step count per bucket | Yes, every bucket. U2 2; U3 3 (manyOnes 4); U4 add 4, sub2 4, sub3 6, sub3BreakHundred 4, **sub3ZeroTens 6**, estimate 4; U5 trade 3, order 3, critique 4. |
| "Try one like it" (`makeUnlike`) repeats the problem | 0/1000 in every bucket |
| Prompts still asking a plain "How many ones/tens are there now?" | 0 |
| Right claim's 4th step answer 0 | 0 (answers 1–8) |
| Trade wrap-up / Show me / explain agree with the answer | 0 mismatches in 4000 draws. The harness flagged the finished picture 4000 times, but the check was looking for "Still N" in the work lines, which say "7 tens, 12 ones = 82". The numbers agree in every draw. |

**Decision splits (share of each right answer):**

| Decision | Split |
|---|---|
| U4 sub3 "Do you need to break something first?" | a ten 50 / No 50 |
| U4 sub3 "Are there enough tens?" | Yes 52 / No 48 |
| U4 sub3, both decisions together (break first → enough tens) | ten→Yes 26 · ten→No 24 · No→Yes 26 · No→No 24. Knowing the first answer predicts the second only 51–52% of the time (was 85%). |
| U5 trade, claim ("Is she right?") | Yes 51 / No 49 |
| U5 trade, "same as" | Yes 51 / No 49 |
| U4 sub2 "Are there enough ones?" | 50 / 50 |
| U4 sub3BreakHundred "Are there enough tens?" | No 58 / Yes 42 |
| U5 "Is she right?" | about 50 / 50 |
| U5 order | 50 / 50 |
| Tests and Module | unchanged from round 2 (T5 "What went wrong?": 10 too small 49%; Module q22 Yes 50%) |

**By design (unchanged):**
- In sub3ZeroTens, each half has a fixed decision answer.
- U2 "Which place changes?" has one place per bucket.

**Printed before asked:** I checked every flag by hand. They are the known kinds:
- a digit of the problem's own number (the no-break re-count, the place frame);
- the student's own earlier answer;
- help (a hint or Show me) printing a later count;
- the critique's "1 ten" (C3-03, Skip).

None is new text that gives an answer away.

- **Screenshots** (headless Edge, one call each, from a static harness page in the scratchpad). I looked at each one:
  - `screenshots/r3-u5-trade-claim.png`: "Leo makes a new ten. He writes 10 tens and 3 ones. Is he right?" (No). It shows the Show me words, the explain, the wrap-up "Leo made a mistake. A new ten keeps the amount: 93." and the finished picture (9 tens, 3 ones = 93). It also shows a right claim: "Leo breaks a ten. He writes 3 tens and 14 ones." (Yes, "Still 44").
  - `screenshots/r3-u4-sub3-four-kinds.png`: the four sub3 kinds with their 6 prompts (the new break-a-hundred-only case included) and the picture after a miss on step 5.
  - `screenshots/r3-u4-zerotens-six-steps.png`: both zero-tens halves at 6 steps (new ones step and new tens step), with the picture after a miss on step 5.
- **Not done:** the browser help-ladder walk with speech logged. There is no browser driver, and the app needs a login. The shared engine did not change.

## Noticed, not fixed

- **Wrong "new ten" claims can say "10 tens".** When there are 8 tens, the counted-twice claim is "10 tens and 3 ones" (103). The math is correct, but "10 tens" is a hundred, which a student may find odd. This was already there in round 2.
- **When the ones taken away are 9,** the after-break re-count's diagnose for the take-away result says "A ten is 10 ones, not 1 one." The two readings type the same number. This happens in about 10% of break draws.
- **Leftover "which end" hint:** the estimate hint is still "Look at the dot. Which end is it closer to?". E2-14 removed this pattern from the Check, and E3-05 changed only the diagnose.
- **"Take away 1 one / 1 ten" still almost always means No break**, from round 2. This is the math, not the wording.
- **In the zero-tens 405 − 132 half,** the total's hint and Show me repeat the tens already taken away (decision 2).

## For Mr. Lee

- **C3-04:** the Unit 5 Test (and Module Test) have no "someone's trade" claim item. It is optional.
- **Decision 4:** keep "Breaking a ten keeps the amount" or change it to "Break a ten: still 47."?
- **Still waiting from earlier rounds:**
  - Unit 1 and the Module Test's Unit 1 questions;
  - *subtract* in the titles;
  - Unit 5 take-away "why";
  - the shared step meter (C2-01), which would let the no-break re-count steps and the critique's 4th step go;
  - the empty dashed box (C2-10).
- **Rule proposals:** none were added to a rule file. Both reviewers proposed rules for the Stage 6 list:
  - curriculum §7: the wrap-up agrees with every answer; two decisions are brute-forced together;
  - English §6: "How many … now?" only after a change; a claim is worded as a claim.
