# MG6 Place Value and Fluency to 1000: curriculum and design review, round 1

- **Lab:** MG6 Place Value and Fluency to 1000 (`MG6/MG6_PlaceValueAndFluencyTo1000Lab.tsx` + `MG6/PlaceValueAndFluencyTo1000Lab/`)
- **Round:** 1 (full review) · **Date:** 2026-12-05 · **Reviewer:** curriculum and design checker
- **Grade band assessed:** 2nd–3rd (grade 3, first-time students of any age, iPad, read-aloud on). Short sentences and pictures; taught words may be asked about.
- **Standards:** 3.NBT.1 (Units 1–2), 3.NBT.2 (Unit 3), 3.NBT.3 (Unit 4). I used the condensed reference text; no finding depends on exact wording.
- **Approved calls, not re-flagged:** the 13 decisions in `decisions-2026-12-05.md` (Unit 4 stays in this lab, read-aloud without EarlyLearnerProvider, MG5 place colors, words-first rounding Practice, 1000 allowed as an answer, and the rest). I flag only places where the build doesn't follow them.
- **How I checked:** I read the shell, every unit, Test, diagram and `logic.ts` file. I ran a 20,000-draw scratch simulation of every draw function in `logic.ts` (scratchpad `r1c/sim.ts`). I also looked at the builder's `b0-` screenshots. I did **not** run the app myself (see section 8).

## 1. Verdict

**Ready after fixes.** There are no Blockers. The math is right everywhere a student can see it. The help ladder, Try one like it, honest stars, the Watch-first gate and the Check → Practice → Test chain are all in place.

The biggest problem is in what Explore shows:
- All three Unit 1 Watch examples round **up**.
- Unit 3 never shows "not enough tens → break a hundred", although about a third of the take-away problems need it.
- Unit 4's Watch example (5 × 60) shows both answers of Check question 2 (6 × 50) right above it.

## 2. Top 5 changes

1. **C1-01** Unit 1 Watch: make the first example round **down** (e.g. 63 → 60). Today every example goes up, which can teach "rounding means go to the next ten."
2. **C1-08** Unit 3 Watch and Key Idea: show "Not enough tens? Break a hundred" in an example, and point Check Q4 step 2's Look here at it.
3. **C1-12** Unit 4 Check Q2: change 6 × 50 (= 30 tens = 300). The Watch's 5 × 60 example shows 30 tens and 300 on screen, and Q2's Look-here line says "30 tens = 300."
4. **C1-13** Unit 4 zero facts: make "5 × 40 = ?" typed in Practice. Today the only product step is a 30 / 300 / 3000 pick whose right answer is always the middle-sized number, and the Unit Test asks it typed.
5. **C1-09** "Check by adding" (Unit 3 Check Q3 and the "Is Ana right?" Practice problems): check **Ana's** number by adding. Today the student types the start number, which is already printed in the problem.

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Learning arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Nearest ten | OK (x95 and 91–99 never in Practice) | Strong | **Weak**: every Watch example rounds up | Strong | OK (hundreds-digit miss picture doesn't change) | OK (one false caption that students can't reach) | OK | OK |
| 2 Nearest hundred | Strong | Strong | OK | Strong | OK | Strong | OK (boundary steps 1–2 always the same; trap rarely drawn) | OK |
| 3 Add / take away | Strong | Strong | **Weak**: tens-short break is never shown in Explore | Strong | Strong | Strong | OK (check-by-adding answer can be copied) | OK |
| 4 Multiplying by tens | Strong | OK (facts needed before MG7: decision 2) | **Weak**: Watch shows the Check's answers | OK (facts table only for hard facts) | OK (Check picture leaves empty space) | Strong | **Weak**: zero pick is always "the middle one"; the typed Test version isn't practiced | OK |

Standard-to-question table (no empty cells):

| Standard part | Unit | Practice bucket | Test questions |
|---|---|---|---|
| 3.NBT.1 nearest 10 | 1 | clear, midpoint, boundary, threeDigit, shortcut | clearTen, betweenTen, sideTen, midTen, threeDigitTen, justBeforeTen, boundaryTen, hundredsDigitTen, jayTen, midThreeTen |
| 3.NBT.1 nearest 100 | 2 | clear, midpoint, boundary, mixedDiscrimination, shortcut | clear/up/justBefore/mid/boundary Hundred, betweenHundred, pastMiddle, twoWayTen, twoWayHundred, jayHundred |
| 3.NBT.2 add | 3 | addNoRegroup, addSingleRegroup, addDoubleRegroup | addNone, addTen, addHundred, addBoth |
| 3.NBT.2 subtract | 3 | subNoRegroup, subSingleBorrow, subDoubleBorrow | subNone, subOne, breakFirst, subBoth, subZero |
| 3.NBT.2 add/subtract relationship | 3 | checkAdd | ana |
| 3.NBT.3 | 4 | byTen, easyFact, hardFact, zeroFact, reverse | byTen, tensInAll, easyFact, split, hardFact, hardFactGiven, zeroPick, zeroFact, reverseTens, reverse |

## 4. All findings

### Unit 1: Rounding to the Nearest Ten

**C1-01 · Major · Layer 1/3/6 (learning arc, misconception)**
- **Who it hurts:** the first-timer, and the procedure-follower, in Unit 1 Explore → Check Q1.
- **What the student sees:** all three Watch examples round up:
  - "Which ten is closer? (67)" → 70
  - "Right in the middle (85)" → 90
  - "Across a hundred (196)" → 200

  A student who watches without reading sees "the dot always slides right to the next ten." Check Q1 (34) then asks for the first round-down, and its Look here (step 2, `LOOK.decide`) replays 67 sliding **up** to 70. Unit 2 does this well: 345 → 300 is its second example.
- **Evidence:** `RoundingToNearestTen.tsx:23-25` (`ex67`, `ex85`, `ex196`); `:28-29` and `:78` (Q1 step 2 looks at the 67 arcs).
- **Fix:** change the first example to a round-down number such as 63: "Which ten is closer? (63)" … "63 is 3 away from 60. It is 7 away from 70." … "63 rounds to 60." Keep 85 and 196. Check that the new numbers aren't Check answers (30, 40, 80, 300, 470); 63 / 60 / 70 is clear of them. Q1 step 2's Look here then shows a matching round-down.

**C1-02 · Minor · Layer 7 (every Test case is practiced)**
- **Who it hurts:** the student with a gap, on the Unit 1 Test and the Module Test.
- **What happens:**
  - `midThreeTenQuestion` draws 105–985 ending in 5, so 195, 295 … 995 (→ 1000) come up in about 9% of draws (simulation: 8.8%).
  - Practice never draws a number ending in 95: the midpoint bucket skips numbers whose rounding crosses a hundred, and the boundary bucket skips numbers ending in 5.
  - The plan names 195 → 200 as a boundary example.
  - The two-digit boundary (96 → 100, also the plan's example) is never drawn anywhere.
- **Evidence:** `logic.ts:88-93` (midpoint `continue`s when the rounding crosses a hundred), `:89` (boundary is x91–x94 / x96–x99, hundreds 1–8 only); `RoundingToNearestTenTest.tsx:37`.
- **Fix:** in `drawTen("midpoint")`, allow numbers ending in 95 in about 1 of 5 three-digit draws, and add 91–99 to the boundary bucket's draws. Or remove numbers ending in 95 from `midThreeTenQuestion`, but practicing them is better.

**C1-03 · Minor · Layer 7 (Test kind practiced)**
- **What happens:**
  - In Practice, "Where is n? Before the middle / In the middle / Past the middle" is never answered "In the middle", because midpoint draws skip the step.
  - So a student learns that the middle button is never right.
  - On the Test (`sideTenQuestion`), "In the middle" is right a third of the time.
  - Unit 2 has the same gap: its Practice never answers "In the middle". Its Test asks a Yes/No "Is n past the middle?" instead.
- **Evidence:** `roundPractice.tsx:137-138`; `RoundingToNearestTenTest.tsx:55-75`.
- **Fix:** for numbers in the middle, skip only the "What number is in the middle?" step and keep the side pick (its answer is "In the middle").

**C1-04 · Minor · Layer 5/6 (two-button miss must teach; false caption)**
- **Who it hurts:** a guesser who taps the wrong button on Unit 1 → Practice → Round to the nearest ten → a 3-digit number ending in 91–99 → "Did the hundreds digit change?"
- **What happens:**
  - On the wrong tap, the picture is the "slides to the answer" frame. The ring targets the digit row (`dg`), which isn't on that frame, so nothing new is pointed at.
  - The digit-row frames also always say "The hundreds digit changed too: h0 to h1." For the No half (392 → 390), that reads "changed too: 3 to 3", with the work line "hundreds digit 3 to 3."
  - Today no student can reach that sentence: two-button steps have no Show me, and the done picture is still. It is a trap for any later change.
- **Evidence:** `roundPractice.tsx:122` (`ring: ofIds(["dg"])` on `ask: at.slide`); `roundLine.tsx:231-234`.
- **Fix:**
  - Ask the step on the "Look at the hundreds digit." frame (`at.digits - 1`), where the digit row is drawn, so a miss rings the hundreds digits.
  - Make the caption branch: "The hundreds digit did not change: 3 and 3."

### Unit 2: Rounding to the Nearest Hundred

**C1-05 · Minor · Layer 7 (answers spread; builder's open item 1)**
- **What happens:** in the boundary bucket, step 1 is always "between 900 and 1000" and step 2 is always "950" (simulation: 100%). After one draw, both typed steps are memorized. The real decision (side, then 900 or 1000) still varies 50/50.
- **How to see it:** Unit 2 → Practice → "Round to the nearest hundred" → press New problem until a 9xx number appears. It's 1 of the 3 buckets in that type.
- **Evidence:** `logic.ts:120`; `roundPractice.tsx:138`.
- **Fix:**
  - For `bucket === "boundary"`, drop the between and middle steps and ask: the side pick ("Where is 962? The middle is 950.") → "Round 962 to the nearest hundred." (900 or 1000).
  - Keep the picture's "?" ends as help after a miss.
  - The builder's option (a), keeping it as is, is also defensible; it doesn't need Mr. Lee.

**C1-06 · Minor · Layer 6/7 (the Check's trap is rarely practiced)**
- **What happens:**
  - Check Q2 (446) checks the "round once" trap (446 → 450 → 500).
  - The Unit Test asks it every sitting (`justBeforeHundredQuestion`, 441–849 with tens digit 4).
  - In Practice, the trap (tens digit 4, ones 5–9) is about 9% of "clear" draws and about 6% of "Ten or hundred?" draws (simulation: 5.9%). Two clean solves of each bucket don't require meeting it.
- **Evidence:** `logic.ts:123` (just-before is a third of the "before" half), `:124` / `:129` (mixed).
- **Fix:** in `drawHundred("mixed")`, draw x45–x49 about 40% of the time. The two-line picture then shows "346 → 350 to the ten, but 300 to the hundred", the case the Watch's "Round once" line teaches.

**C1-07 · Minor · Layer 3 (Look-here lines fit their step)**
- **What happens:** Check Q3 (960):
  - Step 1 ("960 is between 900 and ☐") points to the 950 tab's "950 is between 900 and 1000." That line holds the answer.
  - Step 2 ("Round 960") points to "Look here. In the middle, we round up." But 960 is **past** the middle, so the line suggests the wrong reason.
- **Evidence:** `RoundingToNearestHundred.tsx:33-34`, `:124`, `:135`.
- **Fix:**
  - Step 1 look → `LOOK.between` (270: "Find the two hundreds").
  - Step 2 look → `LOOK.decide` (270 arcs: "Which hundred is closer?"), or a new line "Look here. Past the middle: round up."

### Unit 3: Adding and Subtracting Within 1000

**C1-08 · Major · Layer 3 (nothing asked that wasn't shown; Key Idea)**
- **Who it hurts:** the procedure-follower on Check Q4 (538 − 172), and in Practice "Take away".
- **What happens:**
  - The Watch take-away (503 − 168) breaks a hundred only because there are **no tens**. After that the tens are 9 − 6, with no break.
  - No Watch example shows "not enough **tens** → break a hundred" (Tens: 3 − 7).
  - Yet that case is:
    - half of subSingleBorrow and half of subDoubleBorrow (simulation: 50% each)
    - Test `subOneQuestion` (half) and `subBothQuestion` (all)
    - Check Q4 step 2
  - The Key Idea says only "Not enough ones? Break a ten. No tens? Break a hundred first." It never says what to do when the tens run short.
  - Check Q4 step 2's Look here ("Take away the tens") opens 503 − 168 at "Tens: 9 − 6". That spot doesn't teach the step.
  - Practice Show me does play the tens-short frames, so Practice can still teach it.
- **Evidence:** `AddingAndSubtractingWithin1000.tsx:25-27`, `:37`, `:250`, `:736-737`; `blocks.tsx:355-359` (the tens-short frames exist but no Watch example reaches them).
- **Fix (keeps decision 10's 3 examples):**
  - Change the third tab from "Check by adding: 335 + 168" to a take-away with a tens-short break that then adds back. For example, "Take away and check: 524 − 263": tens 2 − 6, not enough, break a hundred, 12 − 6 = 6; 261. Then "Add back: 261 + 263 = 524."
  - Point Check Q4 step 2's Look here at its tens-short step.
  - Add "Not enough tens? Break a hundred." to the Key Idea.

**C1-09 · Minor · Layer 7 (no answer before its step)**
- **What happens:** the "Check by adding" step (Check Q3 step 3: "546 + 156 = ☐" → 702; Practice "Is Ana right?" step 3) asks for the start number. That number is already printed in the story and in step 1 ("702 − 156 = ☐"), so it can be copied. The student never sees adding back do any work. The builder listed this as a by-design flag.
- **Evidence:** `AddingAndSubtractingWithin1000.tsx:178-215`, `:669-701`.
- **Fix:** check **Ana's** number:
  - Order the steps: type the difference → "Check Ana's answer by adding: 654 + 156 = ☐" (= 810, not 702) → "Is she right?"
  - When Ana is wrong, the sum isn't on screen and shows **why** she's wrong. When she's right, it comes back to the start number, which is the point of the check.
  - Keep "type first" (step 1 stays the difference).

**C1-10 · Polish · Layer 5 (same model, chunk by 5)**
- **What happens:**
  - "Now you try" draws the tens in one row of 10 with no gap after 5.
  - It draws the ones as a 5-wide grid, while the place mat draws ones in stacks of 5.
  - The 10 tapped pieces vanish and a stick appears, with no slide.
- **Evidence:** `AddingAndSubtractingWithin1000.tsx:376-393`.
- **Fix:** leave a gap after 5 tens, lay the ones out as on the mat, and slide the 10 tapped pieces into the new stick or flat (as the Watch does).

**C1-11 · Polish · Layer 7**
- **What happens:**
  - In the "Add" single bucket, "Do you make a new ten?" and "Do you make a new hundred?" are always opposite (simulation: one Yes and one No, 50.2% / 49.8%).
  - Each one can be answered from the number in its own prompt ("13 ones. Do you make a new ten?").
  - The typed tens and total steps carry the real check, so nothing breaks.
- **Fix:** none needed. If the steps are ever trimmed, drop these two picks before any typed step.

### Unit 4: Multiplying by Tens

**C1-12 · Major · Layer 3/7 (Check answerable from Explore)**
- **Who it hurts:** a guesser on Unit 4 Explore → Check Q2.
- **What the student sees:** the right side of the Watch pair, "5 × 60: the fact ends in 0", ends its step list with "5 × 6 = 30. That is 30 tens." … "30 tens = 3 hundreds = 300." … "So 5 × 60 = 300." Then Check Q2, right below it, asks "6 × 50. How many tens in all?" (30) and "So 6 × 50 = ?" (300). The same numbers are on screen.
- **Also:** Q2 step 2's Look-here line is "Look here. 30 tens = 300. Two zeros." It says the answer. The look's rule "Watch numbers are never Check numbers" was checked on the inputs only.
- **Evidence:** `MultiplyingByMultiplesOfTen.tsx:25`, `:33`, `:97-120`; `groups.tsx:75`, `:87-95`.
- **Fix:**
  - Change Q2 to 4 × 50 (20 tens, 200) or 8 × 50 (40 tens, 400). Update its `why` and show lines.
  - Change `LOOK.zero.say` to "Look here. The fact already ends in 0."
  - Recheck Q2's numbers against both Watch sides and the tab.

**C1-13 · Major · Layer 7 (pick guessable by layout; typed Test kind not practiced)**
- **Who it hurts:** the procedure-follower and the guesser, in Practice (zero facts), the Test and the Module Test.
- **What happens:**
  - The zero-fact product is asked only as a pick of f / f × 10 / f × 100 (30 / 300 / 3000). The right answer is **always the middle-sized number**. The order is shuffled, but "pick the middle one" passes every time:
    - Check Q2
    - every Practice zero-fact draw
    - Test `zeroPickQuestion`
    - Module Test
  - The zero-fact draws have one typed step (tens in all); the product is never typed.
  - The Unit Test's `zeroFactQuestion` asks "5 × 40 = ?" **typed**, which Practice never asks. This is the plan's named trap (6 × 50 = 300, not 30).
- **Evidence:** `MultiplyingByMultiplesOfTen.tsx:334-346`, `:355-357`; `MultiplyingByMultiplesOfTenTest.tsx:57-73`; `ModuleTest.tsx:45`.
- **Fix:**
  - Make the zero-fact Practice product step typed (`productStep`), with `diagnose` reasons for f ("30 tens, not 30 ones") and f × 100 ("30 tens is 3 hundreds, not 3 thousands").
  - Make Check Q2 step 2 typed too.
  - Turn the Test and Module Test `zeroPickQuestion` into the typed form (draw 5 × even and even × 5 from separate pools, as now).
  - If a pick is kept anywhere, vary which option is right, so the middle one isn't always correct.

**C1-14 · Minor · Layer 4 (help that fits the audience)**
- **What happens:**
  - The facts table appears after a Practice miss only for "hard" facts (both numbers 6 or more).
  - About 70% of "easy fact" draws have a factor of 6–9 (simulation: 69.8%: 9 × 4, 8 × 3, 7 × 4, 3 × 9…). These students haven't had MG7 yet (decision 2), and Check Q1 uses 4 × 8.
  - Check Q3's Look here ("Find the times fact.") scrolls to the closed "Times facts" button; it doesn't open it.
- **Evidence:** `MultiplyingByMultiplesOfTen.tsx:366`, `:376`, `:243-252`; `logic.ts:302`.
- **Fix:**
  - Show the facts table after a miss (or the hint) on the tens step for every fact; it's still never on Tests.
  - Have the Look-here request open the table, without marking the fact.

**C1-15 · Polish · Layer 7**
- **What happens:** in the "×10" bucket, step 1's answer is the first number of the problem ("4 × 10. 10 is 1 ten. How many tens in all?" → 4), so it's a copy. Step 2 (40) is the real typed step, so the solve still counts.
- **Evidence:** `MultiplyingByMultiplesOfTen.tsx:288-299`.
- **Fix:** optional. For × 10, ask step 1 as "4 groups of 1 ten. How many tens?" with the picture, or skip it and keep only the product.

**C1-16 · Polish · Layer 8 (builder's open item 6)**
- **What happens:** at 820 px, the Unit 4 Check picture (and the Watch pair) leave about 150 px of empty space under the groups, because the stage is sized for the last frame (the flats row). See `screenshots/b0-u4-check-820.png`. The answer box sits far below the picture.
- **Fix:** let the Check's ask frame use a stage cropped to its rows, or put the flats row beside the groups when g ≤ 3.

### Shell / all units
I found nothing to fix in the shell. It has:
- read-aloud (decision 1) and Watch first per student
- `cfuJustPassed`
- the retry lock in sessionStorage with `makeUnlike`
- `recordSolve` returning `StarOutcome`, with no hard-coded ⭐
- the Check gating every student
- `PlayShowOnRight` (decision 8)

There are no `<select>` dropdowns and no "multiple", "carry", "borrow" or "regroup" in student text (decisions 3 and 5 are followed).

## 5. Persona walkthrough highlights

- **First-timer, Unit 1:**
  1. Watches 67 → 70, 85 → 90 and 196 → 200, and concludes "round = go up to the next ten".
  2. On Check Q1 types 40 for "34 is between 30 and ☐" (right), then types 40 for "Round 34" (wrong).
  3. The nudge ("The middle is 35. Is 34 before or past the middle?") is good. But the 2nd-miss Look here replays 67 going **up**, which reinforces the mistake. The 3rd-miss show-it finally shows 34 → 30. (C1-01)
- **Procedure-follower, Unit 3 Practice "Take away" 538 − 172:**
  1. Has the Watch routine "not enough ones → break a ten; no tens → break a hundred".
  2. At "Tens: 3 − 7. Do you need to break a hundred?", no rule they were shown fits. Guesses No, then types 4 (7 − 3).
  3. The diagnose ("Not 7 − 3. You broke a hundred…") and Show me do teach it, but only after two misses, and the solve owes a retry. (C1-08)
- **Guesser, Unit 4:**
  1. On Check Q2 copies 30 and 300 from the "5 × 60" step list above. (C1-12)
  2. In Practice zero facts, learns that the middle-sized button is always right. Passes the zero-fact bucket twice without knowing how many zeros. (C1-13)
  3. Meets "5 × 40 = ?" typed on the Test and types 2000.

## 6. What's working well (keep in later fixes)

- The rounding step player is excellent: "?" end boxes that fill in, a dashed middle, arcs that draw themselves, and the dot sliding and turning violet. The steps are the same in the Watch, the Check show-its and Practice Show me.
- Words-first Practice draws (half the rounding, add and take-away draws, and all the "Is Jay right?" / "Is Ana right?" ones) match the no-picture Tests (decision 7). The picture comes in only as help.
- The "Is Jay right?" draws are type-first and Jay is right 50% of the time. The diagnose lines for common wrong answers are specific: nearest ten instead of hundred, double rounding, Ana's "smaller from bigger", 7 − 3 after breaking a hundred.
- Unit 3's written column beside the blocks has violet new-ten marks, crossed digits and red slashes in both rows. It is one function feeding both picture and answers (`addPlan` / `takePlan`).
- Break-through-zero is half of the "both" bucket, and half its draws start with 00 (simulation: 51.6%).
- Unit 4's "6 × 70 means 6 groups of 70 … 70 is 7 tens … 10 tens make 1 hundred" builds × in place-value terms, as 3.NBT.3 asks. Half the hard-fact Test questions give the fact (decision 2).
- `distinct()` stops repeats within a Test sitting.

## 7. Rule gaps (proposed lines for `math-lab-builder.md`)

1. **Rule idea (from C1-01; source MG6 Place Value and Fluency, Unit 1; propose all grades):** "When a unit's decision has two outcomes (round down / up, Yes / No, break / don't break), the Watch examples show both outcomes. A Watch tour where every example goes the same way teaches that way as the rule."
2. **Rule idea (from C1-12; source MG6 Unit 4; all grades):** "Check every Check answer, and every number it asks for on the way (tens in all, the product), against every number each Watch example shows, not only the Watch's starting numbers. 5 × 60 and 6 × 50 both show 30 tens = 300."
3. **Rule idea (from C1-13; source MG6 Unit 4; grades 2–5):** "A 'how many zeros' pick (30 / 300 / 3000) always has the middle one right, so type the number instead. If a pick is kept, vary which size is right."
4. **Rule idea (from C1-03 / C1-08; source MG6 Units 1 and 3; all grades):** "When Practice skips a step for some draws, check the Test doesn't ask that step with exactly those draws' answer. When a bucket has two kinds (no tens / not enough tens), the Watch shows each kind once, and the Key Idea names both."

## 8. What I could not check

- I did not run the app or take my own screenshots; I relied on code, the simulation and the builder's `b0-` screenshots. Not checked live:
  - the help ladder clicked through (wrong → wrong → Show me → Try one like it)
  - the Look-here scroll timing (about 5 s)
  - the Watch-first gate
  - the number keyboard on a real iPad
  - Test screens at 1180×820 and 1366×768
- Real iOS speech, real touch, and real students.
- Wording, sentence length and grammar of generated sentences ("1 tens" in the Test's split question, "? hundreds") are the English checker's.
