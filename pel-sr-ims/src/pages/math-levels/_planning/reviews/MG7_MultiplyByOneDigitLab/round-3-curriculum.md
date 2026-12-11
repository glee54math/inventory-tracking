# MG7 Multiplying Bigger Numbers: round 3 curriculum and design review (final round)

- **Lab:** MG7_MultiplyByOneDigitLab ("Multiplying Bigger Numbers")
- **Round:** 3, a re-review after the round 2 fixes
- **Date:** 2026-12-11
- **Band assessed:** grades 2–3. The student is a first-time 3rd grader working alone on an iPad with read-aloud on. The lab reaches into 4.NBT.5.
- **Sources:**
  - round-2-merged.md (M1–M4, the Minors), round-2-fixes.md, round-2-curriculum.md
  - the code and the round-2 screenshots
  - I did not read the round-3 English report.
- **Method:**
  - I read every changed file.
  - I bundled the real lab code with esbuild and ran brute-force scripts in the scratchpad (`c3/claims.mjs`, `c3/tests.mjs`, `c3/cmp.mjs`, `c3/neg.mjs`):
    - 20,000 draws per "Is it right?" type
    - 100,000 wrong "about right" claims
    - 20,000 sittings per Unit Test and the Module Test
    - 2,000 Compare-ways problems per unit, with the way-2 board rendered to HTML
  - I did not open a browser. The device notes come from the code and the fixer's round-2 screenshots.

## 0. Status of last round's fixes

| Item | Status | Evidence |
|---|---|---|
| M1 Neutral carry note | **Fixed** | `mbLogic.ts:32` `carryWait` ("Any tens you make are the carry."). `mbKit.tsx:135-136` sets `note` and `doneNote`. `StepLines.tsx:82` shows `doneNote` only on a finished line (`now !== undefined && i < now`). A Test board has no `now`, so a Test shows only the neutral note. Script: 0 notes with a digit across 20,000 random problems. |
| M2 Same step count for right and wrong claims | **Fixed** | Out of 20,000 draws each: Unit 1 has 4 steps for both kinds, Unit 4 has 3, and Unit 5 has 4. Claims are right 50.0–50.2% of the time. |
| M3 No carry number before its box (Unit 1) | **Fixed** | `BreakApartTwoDigit.tsx:287-288`: the explain and show-it have no number. Check Q4 praise is at `:148`. |
| M4 Way 1 hidden during way 2 (Units 2–3) | **Fixed** | `checks.tsx:191-192`. I rendered the board at every way-2 step on 2,000 draws per unit: 0 way-1 parts, sums or totals were on screen. At the pick step every way-1 box is back (0 missing). The Explore preview hides way 1 too (`mbKit.tsx:573`). |
| C2-05 Right-claim follow-ups not readable from the screen | **Fixed in the words, but not in the picture (C3-02)** | The show-it text now stops at "Start at the ones: 3 × 4." But the Yes/No wrong-tap replay picture still ends on "3 × 4 = 12. Write 2. Keep 1 in your head." |
| C2-07 Balance "about right" claims above and below the estimate | **Fixed, but caused a new problem (C3-01)** | The balance is about 50/50. But 21% of wrong claims are now **negative numbers** ("34 × 7 = −62"). |
| C2-08 Answer rows don't show the answer's size | **Fixed** | Stack rows (Practice, Checks and Tests) always have one more box than the top number's digits, and the leading box may stay empty (`mbKit.tsx:288-292`). The Unit 4 Test and the Module Test's head questions have one 5-digit box (`mbTest.tsx:73`). Script, 300 sittings: every stack row has n+1 boxes, and every head question has 1 box. Unit 4 *Practice* keeps one box per place (n+1 boxes) because its steps fill one place at a time. That reveals nothing, so I accept it. |
| C2-09 Unit 1 Test printed answers | **Fixed** | 0.00% across 20,000 sittings (`mbTest.tsx:95-104`). |
| C2-10 Lock note says "in Mixed" | **Fixed** | `MG7_MultiplyByOneDigitLab.tsx:367` |
| C2-11 407 × 6 Look here | **Fixed** | `BreakApartThreeDigit.tsx:34,58` |
| C2-12 Unit 1 Check Q3 box from the start | **Fixed** | `BreakApartTwoDigit.tsx:102-103`; `mbScenes.tsx:243-249`. The "?" label is on the ask frame, and the ones part's product stays hidden. |
| C2-13 One-frame Show me pictures | **Fixed** | Unit 4 Q4 follow-up plays `place[0]` → `end` (`InYourHead.tsx:116`). The Unit 5 last step uses the place mat (`StoriesAboutRight.tsx:255`). The new "36 × 7 on a place mat" Watch uses its own numbers (`:151`). |
| E2: round to tens only | **Fixed** | `drawAboutPair` is 2-digit only (`mbLogic.ts:292`), and `roundQ` uses it (`StoriesAboutRightTest.tsx:173`). |
| E2: Look here for Rewrite the tens | **Fixed** | `BreakApartThreeDigit.tsx:28,42,85` |
| E2-26 "Keep the ten" | **Fixed** | `InYourHead.tsx:198,214-216`; `BreakApartTwoDigit.tsx:271,301` |
| E2-27 to E2-37 | Not checked (the English checker's lane) | |

**Totals:** 13 items checked: 11 Fixed, 0 Not fixed, 2 caused a new problem (C2-05 picture, C2-07 negative claims).

**Star math, checked again** (`useModuleProgress.ts:60-64`; BUCKET_CLEAN_GOAL = 2; Unit 3 has 8 buckets, 16 credits):

| Unit 3 progress | Credits | Stars |
|---|---|---|
| Stage A only | 8 | ceil(5·8/16) = **3** |
| Stage A + 1 clean Compare | 9 | 3 |
| Stage A + 2 clean Compare (or any Stage B bucket) | 10 | **4** |
| Everything | 16 | **5** (`isMastered`) |

- Only Mixed solves count (`counts: mode === "mix"`, `:381`).
- The Stage B lock reads `bucketCleanCounts`, which matches the note.
- Units 1, 2, 4 and 5 follow the same formula.
- No lab code hard-codes ⭐.

**Unit 4 Show me after 2 misses (the fixer's note): judged Minor (C3-03).**
- It does show the next box's answer.
- But Show me already makes the problem not clean and owes "Try one like it", so no star can come from it.

## 1. Verdict

**Ready after one fix.** Every round-2 Major is fixed in the code, and the Tests are clean:
- 0% repeated facts and 0% printed answers in every Unit Test and the Module Test
- Yes/No slots 49.5–50.5% right
- no slot's top answer above 13.2%

**The one thing that must change:** the round-2 fix that balanced the "about right" claims (C2-07) now makes Ben say **negative** answers. "34 × 7 = −62" shows up in:
- about 1 in 10 Unit 5 "Is it about right?" Practice problems
- 21% of Unit 5 Test sittings
- 10% of Module Test sittings

Third graders have never seen a negative number. It is a give-away "No". A student who reads it as "62" is also confused.

**Counts (new findings):** Blocker 0 · Major 1 · Minor 4 · Polish 2

## 2. Top 5 changes

1. **No negative (or zero) claims (C3-01).** In `farClaims`, keep a slip only when `c > 0` (`mbLogic.ts:278-279`). Then re-measure the above/below balance (target 40–60%) and the same-digit share.
2. **The Yes/No wrong-tap replay ends on the decision, not on the next box's answer (C3-02).**
   - Unit 1 ends on "6 ones × 4 = 24 ones".
   - Unit 4 ends on "3 × 4 = 12. Write 2. Keep 1".
   - Both happen 100% of the time after a wrong tap.
3. **The Unit 4 ones-fact Show me stops at the product (C3-03).** Today it plays on to "Write 2. Keep 1", which is the next step's answer.
4. **Unit 1 right claims: no repeat of the same fact (C3-04).** When the number is 22, 33, 44 and so on, "Multiply the tens" repeats "Multiply the ones" (11% of right claims).
5. **Stage B and Test answer rows (C3-05):** don't let the whole number go into one 1-digit box (maxLength), and don't start the cursor in the empty leading box.

## 3. Scorecard (changed parts weighted)

| Unit | Standards | Audience | Learning arc | Unstuck | Pictures | Math | Mastery | Device |
|---|---|---|---|---|---|---|---|---|
| 1 Tens and Ones | Strong | OK | Strong | OK | OK (replay shows step 2's answer) | Strong | Strong | Strong |
| 2 Bigger Numbers | Strong | OK | Strong | Strong | OK | Strong | Strong (Compare hidden) | Strong |
| 3 Stack It | Strong | OK | Strong | OK | Strong | Strong | OK (see C3-07) | OK (leading box, C3-05) |
| 4 In Your Head | Strong | OK | OK | OK (Show me and replay show "keep 1") | OK | Strong | Strong | OK |
| 5 Stories | Strong | **Weak** (negative numbers) | Strong | Strong | Strong | **Weak** (negative claims) | OK (a negative claim is a free "No") | OK |

## 4. All findings

### Unit 5: Stories and Is It About Right?

**C3-01 · Major · Wrong "about right" claims are negative numbers 21% of the time, on Practice and Tests (new, from the C2-07 fix).**
- **Who it hurts:**
  - The first-timer, who has never seen a minus sign in front of a number. They read "−62" as "62", or as subtraction.
  - The guesser, who gets a free "No".
- **Evidence:**
  - `farClaims` builds same-digit slips as `p + j·10^(D−1)` for j = −8…8 and keeps a slip when `String(c).length === D` (`mbLogic.ts:277-280`). For a negative c, the minus sign counts as a digit:
    - 238 − 300 = −62 has length 3, so it passes.
    - 26 − 30 = −4 has length 2, so it passes.
  - The C2-07 change asks for a claim below the estimate half the time, so these negative slips get picked often.
  - Script (`c3/neg.mjs`, 100,000 wrong claims): **21.1% are negative**, for example "59 × 3 = −23", "38 × 9 = −58", "17 × 6 = −98". No claim was 0–9.
  - Practice: right claims are half of the draws, so about 10.6% of "Is it about right?" problems show a negative claim. The fallback `{47, 8, 3256}` is unaffected.
  - Tests (`c3/tests.mjs`, 20,000 sittings): the Unit 5 Test has a negative claim in about 21% of sittings (4,228 negative questions over 40,000 claim slots). The Module Test has one in 10.3%.
  - Checklist: "Answers spread out; traps go both ways", which also requires a misleading cue to be a real cue. Layer 2: no symbol before it is taught (negatives are 6.NS).
- **Fix:**
  - In `farClaims`, change the test to `c > 0 && String(c).length === D && isFar(c, est)`.
  - Then re-run the C2-07 balance: above-estimate share for wrong and right claims, 40–60% each.
  - If too few far, positive, lower slips exist for small products, take the `fewer` claim (only the ones multiplied) or "forgot the carry" for the "below" side. Lower the 60% same-digit target if needed, and say so in plan.md.
  - Check the Test claim slots again after the change (Yes/No 40–60%).
- **Layer:** 2, 6, 7.

### Unit 1: Break Apart Tens and Ones

**C3-02 · Minor · The Yes/No wrong-tap replay ends on the next box's answer (Unit 1 and Unit 4 Practice; C2-05 picture part).**
- **Who it hurts:** the guesser. After a wrong tap, the next box's answer is on the picture.
- **Evidence:**
  - **Unit 1:** step 1 has `playOnMiss` from `at.start` to `at.ones` (`BreakApartTwoDigit.tsx:317`). The last frame's caption and work line say "Step 1. Multiply the ones. 6 ones × 4 = 24 ones." (`mbScenes.tsx:114`). The next box is "Multiply the ones: 6 ones × 4 = ☐ ones", answer 24.
    - Script: 100% of right and wrong claims.
    - For right claims, the replay also holds that 2-digit number, which is the tens product when the digits repeat (C3-04).
  - **Unit 4:** step 1 plays to `at.place[0]` (`InYourHead.tsx:225`). It ends on "3 × 4 = 12. Write 2. Keep 1 in your head." The cloud also reads "3 × 4 = 12. Keep 1." (`mbScenes.tsx:506-510`).
    - That is the answer of step 2 ("3 × 4 = ☐", 100%) and of the right-claim step 3 ("Keep ☐", 100%).
    - The C2-05 fix changed only the text show-it (`:204`), not the picture.
  - Unit 5 is fine: its replay ends on the verdict.
  - These problems are already not clean after a wrong pick, which is why this is Minor.
  - Checklist: "A Yes/No replay ends on the decision" and "Yes/No help never counts the follow-up's answer".
- **Fix:**
  - Unit 1: end the step-1 replay on `at.ba` with a ring on the ones cubes. Or add an `at.onesAsk` frame ("6 ones × 4 = ? ones") in `blocksFrames` and end there.
  - Unit 4: add a frame in `headFrames` before `place[0]`: the ones digit ringed, the cloud showing "3 × 4 = ?". End the step-1 replay there.
- **Layer:** 4, 7.

**C3-04 · Minor · Unit 1 right claim: "Multiply the tens" repeats "Multiply the ones" when both digits match (new, from M2).**
- **Evidence:**
  - The right-claim last step asks t × m (`BreakApartTwoDigit.tsx:304`).
  - When the ones digit equals the tens digit (22, 33 … 99; `drawTwo("mistake")` allows them), it is the same fact as step 2, and its answer is printed in step 2's done card.
  - Script: 11.4% of right-claim draws.
  - Checklist: "A follow-up never repeats ANY earlier step."
- **Fix:** in `drawTwo`'s `mistake` filter, add `o !== t`. The Test's `forgotCarryQ` uses the same draw, which is harmless.
- **Layer:** 7.

### Unit 4: In Your Head

**C3-03 · Minor · The ones-fact Show me plays on to the next step's answer (the fixer's note; confirmed).**
- **Evidence:**
  - Step 2 ("Start at the ones: 3 × 4 = ☐") uses plan `{from: place[0], to: place[0]}` (`InYourHead.tsx:226`).
  - After `leadIn` it plays `start → place[0]`, whose caption ends "Write 2. Keep 1 in your head."
  - On a right claim the next box is "Keep ☐ in your head" (answer 1).
- **Severity:** Minor.
  - Show me already makes the problem not clean, owes "Try one like it", and can't earn a star.
  - The harm is to learning only: the student copies the keep instead of finding it.
- **Fix:** use the same new "product only" frame as C3-02 (cloud "3 × 4 = 12", no write, no keep) as step 2's `to`. Keep `place[0]` for step 3's Show me.
- **Layer:** 4.

### Unit 3: Stack It (and Unit 3/4 Tests)

**C3-05 · Minor · Device: the empty leading box takes the cursor and takes a whole number (the fixer's note; from C2-08).**
- **Evidence:**
  - The leading box comes first in the row (`answerCells(...).reverse()`, `checks.tsx:239,318,389`).
  - Each box is 1 digit wide, but `CellBox` has `maxLength={5}` (`StepProblem.tsx:1564`).
  - The fixer saw focus land on the leftmost box. A student who types "2030" there gets it marked wrong with no reason given. This hits Stage B, Unit 3 Compare way 2, the Unit 3 Check Q4 and Unit 3 Test questions.
  - I did not run a browser this round. The focus part is from the fixer's report, and the maxLength is from the code.
- **Fix:** for `digits: 1` cells, use `maxLength={1}` and move to the box on the left after a digit (stacking goes right to left). Start the cursor in the ones box. Or add a `diagnose` for a multi-digit entry: "One digit in each box. Start at the ones."
- **Layer:** 8.

**C3-06 · Polish · After a miss, the empty leading box is marked, which tells the answer's size.**
- **Evidence:** `StepProblem.tsx:607-609`. `marked` is true for an empty `blankOk` box, so it gets a green border when the answer has n digits and a red one when it has n+1. This only appears after a wrong Check, in Practice and Checks. Tests show no marks.
- **Fix:** don't mark an empty `blankOk` box: `marked = … && val.trim() !== ""`. Grade it as 0 as now.
- **Layer:** 7.

**C3-07 · Polish · Unit 3 Compare: way 2's answer can still come from memory.**
- Way 1's total is hidden now (M4 fixed, and the checklist rule is met). But the student typed the same 3-digit total seconds earlier, so a strong student can retype it without stacking.
- The 4th Unit 3 star can come from Stage A plus two clean Compare problems. Stars 4–5 still need either a real Stage B kind or these Compare stacks.
- **No change needed.** It is part of "do it both ways" by design. Noted so the star promise in plan.md says "Stage B or Compare".
- **Layer:** 7.

## 5. Persona walkthrough highlights

- **The first-timer (Unit 5 Practice):**
  - "Ben says 59 × 3 = −23. Is it about right?" The read-aloud says "minus twenty-three" or "twenty-three", and the student has no model for either.
  - The rounding steps still work (60 × 3 = 180), and "−23 is far from 180" is true. But the lesson is muddied, and on the Test it is a free point.
- **The guesser (Unit 4 Practice):**
  - Taps "No" on a right claim. The replay plays and ends on "Write 2. Keep 1".
  - Taps "Yes", then types 12 and 1 straight from the picture they just saw.
  - The problem is not clean, so no star. "Try one like it" then asks for a fresh one. The ladder works, but that problem taught less than it could.
- **The procedure-follower (Units 2–3 Compare):**
  - Can no longer add way-1 numbers on screen. The written lines and the stack have to be worked.
  - This was the round-2 shortcut, and it is gone.

## 6. What's working well

- **The neutral carry note** keeps Mr. Lee's template note without giving away the carry. The specific note on a finished line is a nice payoff.
- **Tests are tight:**
  - 0% repeated facts and 0% printed answers in all 6 Tests over 20,000 sittings each
  - Yes/No slots at 50%
  - no slot answer above 13.2%
  - the follow-up is locked after part 1
- **Equal step meters** in all three claim types. No step asks the claim's printed number, and no explain prints a later box's answer on the clean path. The only coincidences are a fact equal to the problem's own number, such as 25 × 5 asking 5 × 5 = 25.
- **The answer-row sizes** no longer leak, on Practice or Tests.
- **The new Unit 5 place-mat Watch** gives the Check's last step a real Look here.

## 7. Rule gaps

- **Generated claims are positive whole numbers.** Proposed sentence for `math-lab-builder.md` (source: MG7 Multiplying Bigger Numbers round 3, C3-01; scope: K–5): "A generated wrong answer, claim or distractor is a positive whole number in the unit's range. Brute-force every claim generator for negative, zero and single-digit values after any change to its spread."
- **Replays end before the next box.** This is already in the checklist ("A Yes/No replay ends on the decision"). Add to the builder's picture rules (source: MG7 Multiplying Bigger Numbers round 3, C3-02/C3-03; scope: all grades): "A step's Show me and a Yes/No replay end on a frame that holds no later box's answer. When a frame does two things (multiply, then write and keep), split it so each step can stop at its own frame."

## 8. What I could not check

- Real iPad focus, keyboard and speech (C3-05 relies on the fixer's observation).
- How the read-aloud voice says "−62".
- Real students.
- The round-2 English items (E2-27 … E2-37), which belong to the English checker.
