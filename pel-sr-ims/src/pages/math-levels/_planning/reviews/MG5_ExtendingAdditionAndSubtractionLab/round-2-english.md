# MG5 Extending Addition & Subtraction: Round 2 English check (2026-12-03)

- **Lab:** MG5 Extending Addition & Subtraction, "Adding and Subtracting to 1000" (`MG5/MG5_ExtendingAdditionAndSubtractionLab.tsx` + `MG5/ExtendingAdditionAndSubtractionLab/`)
- **Round:** 2 (re-review after `round-1-fixes.md`)
- **Scope:** Units 2–5, the shell's student text and the Module Test's 20 questions from Units 2–5. **Out of scope / waiting on Mr. Lee:** the Unit 1 files, the Module Test's 5 Unit 1 questions (E1-28), and the lab and unit titles' *subtract* (E1-01).
- **Grade assessed:** 2 (`grade-2.md`). Text a student might read alone was held to the grade-1 limits (`grade-1.md`). Read-aloud lab.
- **Inputs read:** `look-2026-12-03.md`, `round-1-english.md`, `round-1-merged.md`, `round-1-fixes.md`, `_planning/Grade-2/ExtendingAdditionAndSubtractionLab/vocabulary.md`, the MG2 Add/Take Away list (`_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md`), the Place Value to 1000 list, the english-for-math files.
- **Script:** `node scripts/english-check.cjs --grade 2 <shell> <9 unit files> diagrams logic.ts --all`: 395 strings, **0% over the 12-word limit** in task and feedback text (median longest sentence 5 words), 6 flags. Only 1 is real: the 14-word "long" hit is the Home page read as one block. The `prep:` flags ("Look at the N ones") are fine, and the "Not enough?" flags are fine.
- **Real values:** I bundled every Practice maker (all 21 buckets), every unit Test question (Units 2–5), `whatWrongQuestion` and the Module Test's 20 Unit 2–5 questions with esbuild. I drew each one 300 times and printed every title, story, prompt, hint, Show me, explain, wrap-up and choice list, plus every `diagnose` message for typed answers 0–1199. That gave 944,826 lines and 584 different sentence shapes once numbers are masked. Findings E2-03, E2-07 and E2-10 come from that run.
- **Voice:** I ran sample lines through `speakableText` (`shared/tts/mathSpeech.ts`). "☐" is read "blank", "−" is read "minus", "= ?" is read "equals what number", and the trailing "…" is silent. Explore captions are spoken frame by frame (`StepSay`), and each example's `say` line is read too, so a caption and the `say` line are both heard.
- Paths are relative to `src/pages/math-levels/MG5/ExtendingAdditionAndSubtractionLab/` unless they say otherwise.

## 0. Status of round 1's English fixes

| ID | Was | Status | Evidence |
|---|---|---|---|
| E1-01 | *subtract* vs *take away* | **Partly (as agreed)** | Home line `MG5_…Lab.tsx:90` "Add and take away to 1000." Unit 2 Practice titles and label "Add or take away 10 or 100" (`units/MentalMathTenHundred.tsx:489, 512, 605`). Unit 4 "Take away within 100/1000" (`units/AddSubtractWithin1000.tsx:800`). The lab and unit titles wait for Mr. Lee. |
| E1-02 | "side by side" | Fixed | Gone from student text. The run shows "You wrote 5, then 13. 10 ones make a new ten." in U3, U4 and U5. |
| E1-03 | "Yes!" before a No answer | Fixed | "Right! Only 2 ones. Not enough." (`AddSubtractWithin1000.tsx:227, 239`); "Right! Still 34. The same amount." (`ExplainingStrategies.tsx:83, 93`); "Right! Mia did not make a new ten. It is 83." (`:147`). |
| E1-04 | Vocabulary list out of date | Fixed | *digit* and *worth* are listed as known. The "avoids" rows were added. The new steps are listed. |
| E1-05 | "in his head" | **Fixed, but caused a new problem** | "Sam finds 463 + 10." (`MentalMathTenHundred.tsx:563`). The judge then asks "Sam **got** 473. Is he right?" (`:571`): two tenses for one action. See E2-12 (Polish). |
| E1-06 | "1 less hundred" | **Fixed, but caused a new problem** | The count is said now, but with no singular or zero case: "You broke a hundred. Now there **are 1 hundred**." (104 draws). "You broke a ten. Now there **are 1 ten**." / "…there are **0 tens**." See E2-03. |
| E1-07 | Small Unit 2 wording | Fixed | Twin nudge "486 + 10 adds 1 ten. Look at the tens." (`:201`); Key Idea `:598`; Show me depends on direction (`:471`); "That adds 1 one. Add 1 ten." (`:433`). |
| E1-08 | Unit 2 Test hints | Fixed | `MentalMathTenHundredTest.tsx:54, 97`. |
| E1-09 | *ones* as a pronoun | **Partly** | Fixed in the Check, Practice and Test ("Look at the ones. Which two make 10?"). The Watch tab "Find a ten first" still says, and speaks twice, "**Look for ones that make 10.**" (`AddingFourTwoDigitNumbers.tsx:305, 306`). See E2-06. |
| E1-10 | "20 ones is more than 20" | Fixed | "N ones are still left. Make another ten." (`:437`). True at every value in the run (N ≥ 10). |
| E1-11 | Explore key lines | Fixed | U3 `:298` "…22 ones make 2 new tens and 2 ones. 40 + 22 = 62."; U4 `:365` "…300 + 80 + 13 = 393." |
| E1-12 | "1 ones", "1 tens" | Fixed | 0 hits for "1 ones / 1 tens / 1 hundreds / 1 new tens" in the run. The "there are 1" problem is new (E2-03). |
| E1-13 | Small Unit 3 wording | Fixed | "50 and 8 more ones."; "Add 2 numbers"; goal "Add 2, 3 or 4 numbers like 38." |
| E1-14 | Flip message taught the flip | Fixed | "Not 7 − 2. Break a ten. Then do 12 − 7." and "In the tens: not 6 − 2. Break a hundred. Then do 12 − 6." (`AddSubtractWithin1000.tsx:64–65`). No *flip* in student text. |
| E1-15 | Negative or 2-digit claims | Fixed | `drawJudge` (`logic.ts:343`). The run found no printed number below 0 or above 1000 and no "-" before a number. |
| E1-16 | "Take 7 away from 12" | Fixed | "Start at 12. Take away 7." (`:132, :696`); "Start with the 12 ones. Take away 7." (`:701`). |
| E1-17 | Feedback states the next answer | Fixed | `:283` "That is the hundred you broke. Count the sticks."; `:258` "Yes! 0 tens." |
| E1-18 | "Ben got …" never set up | Fixed (Practice, Check) | "Ana adds 289 + 412 and gets 901. Does it make sense?" (`:854`); Check "Mia gets 801." (`:331`). The **new** "Too big?" Watch tab repeats the old problem (E2-05). |
| E1-19 | "How many ones does 62 have?" | **Fixed, but caused a new problem** | Explain "62 = 6 tens and 2 ones." (`AddSubtractWithin1000Test.tsx:82`). The new hint "**Write** it in parts: tens and ones." is on a tap question where nothing can be written. See E2-11 (Polish). |
| E1-20 | Hidden relative clauses (estimate) | Fixed | Test: "289 + 412. Each number is close to a hundred. Add those hundreds. About how much?"; Look here (about): "Look here. Look at the dot. Which hundred is it close to?" The **new** Look here for "Too big?" has one (E2-05). |
| E1-21 | What the voice says for labels | Fixed | "Take away within 100"; switch "Add" / "Take away". |
| E1-22 | Small Unit 4 wording | **Fixed, but caused a new problem** | "empty spot", "No ones. Not enough.", "Put 300, 70 and 8 together." The new Test hint "Ones first. Not enough? Break a ten." (`AddSubtractWithin1000Test.tsx:37`) is shared by the zero-tens question (403 − 158), where there is no ten to break. It is also Module Test Q18. See E2-04. |
| E1-23 | "Did the number change?" | Fixed | "Did the amount change?" (`ExplainingStrategies.tsx:75, 87, 465`). No "number change" remains. |
| E1-24 | Title "Swap the numbers" | Fixed | "Same total?" (`:570`). |
| E1-25 | "Sam's way" rule questions | Fixed | "The ones made 15. Did Sam's way still work?"; "Can Sam add 16 + 21 + 32 his way too?" |
| E1-26 | "Is it the same total?" | Fixed | "Do they have the same total?" in the Check, Practice and Test. |
| E1-27 | "Mia writes 714." | Fixed | "Mia writes 46 + 38 = 714. Is she right?" (`diagrams/Moves.tsx:277`); Watch `:297`. |
| E1-28 | Module Test Unit 1 items | Waiting (Mr. Lee) | Not re-checked. |

**Tally (28 items):** Fixed 21 · Fixed, but caused a new problem 4 (E1-05, E1-06, E1-19, E1-22) · Partly 2 (E1-01 as agreed, E1-09) · Not fixed 0 · Waiting 1 (E1-28).

## 1. Verdict

**Not ready: 1 Blocker, 1 Major.** Both come from new decision steps added in round 1:
- **"What did Mia forget?"** (Unit 5 Practice and Test). The choices are "To make a new ten" and "To count the new ten". They differ by one verb, and each one can be argued for either mistake. A student who knows the math can pick the other one and be marked wrong (E2-01).
- **"What do you break first?"** (Unit 4 Practice). The answer is "nothing" in about 38% of draws, but the question assumes that something gets broken (E2-02).

Everything else is short and in the decided words. Round 1's other fixes hold up at real values.

## 2. Scorecard

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%; the 1 hit is the whole page read as one) | Strong | OK (titles' *subtract* waiting) | n/a | Strong | Strong |
| Unit 2 Add or Subtract 10 or 100 | Strong (0%) | OK (E2-03) | Strong | Strong (E2-12 tense) | Strong | Strong |
| Unit 3 Adding Two-Digit Numbers | Strong (0%) | Strong | OK (E2-06, E2-08) | n/a | Strong | Strong |
| Unit 4 Within 1000 | Strong (0%) | OK (E2-03, E2-05) | Strong | OK (E2-02, E2-05) | Strong | OK |
| Unit 5 Why It Works | Strong (0%) | Strong | **Weak** (E2-01) | OK | Strong | OK (E2-14: the story repeats the prompt) |
| Module Test (Units 2–5 items) | Strong (0%) | Strong | Strong | Strong | Strong | Strong (E2-04 hint) |

## 3. All findings

Severity counts: **Blocker 1 · Major 1 · Minor 6 · Polish 6** (14 new findings, E2-01 to E2-14).

---

### Unit 5: Why It Works

**E2-01 · Blocker · "What did Mia forget?": the two right-looking choices differ by one verb, and each fits both mistakes** *(new step from C1-04; please merge with the curriculum checker)*
- **Where:**
  - Practice critique, 4th step (when the claim is wrong): `units/ExplainingStrategies.tsx:584` (`FORGOT`), `:639–649`.
  - Unit 5 Test `whatWrongQuestion`: `units/ExplainingStrategiesTest.tsx:160, :174`.
- **Text:** "Mia got 513. Is she right?" → No → "What did Mia forget?" Choices: **To make a new ten** / **To count the new ten** / To add the tens. The answer is "make" when she wrote 5, then 13 (513), and "count" when she wrote 53.
- **Why:**
  - For 53, Mia never put a new ten into her tens, so "she forgot to make a new ten" is a fair reading.
  - For 513, the 10 ones are not counted as a ten, so "she forgot to count the new ten" is also a fair reading.
  - The only difference is *make* vs. *count*, and with the same object ("a new ten" / "the new ten") the difference can't be heard. A student who understands both mistakes can choose the other verb and be marked wrong. The Test gives no picture and no second try.
- **Breaks:** checklist §3 False distractors (every wrong choice must be false; tie every choice to the same thing); traps §1 (two phrases for one idea); english-learners.md (near-synonyms *make / count*).
- **Rewrite:** tie each choice to something the student can check in Mia's number. The answer is always that something went wrong, so "What went wrong?" is not a loaded question here.
  - Prompt: `What went wrong?`
  - Choices: `She wrote ${s.oSum} for the ones.` (glued) / `Her answer is 10 too small.` (no new ten) / `She did not add the tens.` (false for both).
  - Check with real numbers (38 + 25 = 63): for 513, "She wrote 13 for the ones." is true, "10 too small" is false (513 is not 53) and "did not add the tens" is false (5 tens are there). For 53, only "10 too small" is true (63 − 10 = 53; she wrote 3 for the ones).
  - Hints: glued `${name} wrote ${t}, then ${oSum}.`; no new ten `You got ${total}. ${name} got ${said}.`
  - Explain: glued `${oSum} ones is 1 ten and ${onesW(oSum − 10)}. ${a} + ${b} = ${total}.`; no new ten `${name} left out the new ten. ${a} + ${b} = ${total}.`
  - Same choices in Practice and the Test (`FORGOT` in both files). Update the vocabulary list's "What did Mia forget?" row.

**E2-13 · Polish · "14 ones make a new ten" (only 10 of them do)**
- **Where:**
  - Look here `ExplainingStrategies.tsx:25` "Look here. 14 ones make a new ten."
  - Watch `:297` and Key Idea `:683`: "…14 ones make a new ten. 46 + 38 = 84."
  - Check Q4 `:240–241` "15 ones make a new ten."
  - Practice Show me `:643` "13 ones make a new ten. Mia did not make it."
  - Test explain `ExplainingStrategiesTest.tsx:176`.
- **Why:** the lab's rule sentence is "10 ones make a new ten". "14 ones make a new ten" is true only loosely (4 are left), and it sits right next to "23 ones make 2 new tens and 3 ones", which is exact.
- **Breaks:** checklist §3 Text vs. picture (true at every value).
- **Rewrite:** "14 ones is 1 ten and 4 ones." (already the frame caption in `Moves.tsx:281`). Look here: "Look here. 10 of the ones make a new ten." Show me `:643`: `${onesW(s.oSum)} is 1 ten and ${onesW(s.oSum − 10)}. ${name} did not make the new ten.`

---

### Unit 4: Adding and Subtracting Within 1000

**E2-02 · Major · "What do you break first?" when the answer is "nothing"** *(new step from C1-03)*
- **Where:** Practice `breakFirst`, `units/AddSubtractWithin1000.tsx:616–632` (prompt `:620`, Show me `:626`, explain `:627`). Used in sub3 (answer "nothing" in 114 of 300 draws) and sub3ZeroTens ("a hundred"). The Check Q3 step uses the same wording (`:262`, answer "a hundred").
- **Text:** "Take away 7 ones. What do you break first?" (choices a ten / a hundred / nothing; right answer **nothing**). Show me: "8 ones. Enough. Break nothing."
- **Why:** the question takes for granted that something gets broken: *What* do you break, and *first*, which means more breaking comes after. This is the "What is wrong?" when nothing is wrong pattern. A student who sees that 8 ones are enough can still feel pushed toward "a ten". "Break nothing" is an odd thing to tell someone to do.
- **Breaks:** checklist §3 Loaded questions (ask with the same wording in both cases).
- **Rewrite** (one wording for all three answers):
  - Prompt: `Take away ${onesW(p.B.o)}. Do you need to break something first?`
  - Choices: "Yes, a ten" / "Yes, a hundred" / "No". (Check Q3 `:262–267`: the same three.)
  - Show me (nothing): `${onesW(p.A.o)}. That is enough. No need to break.`
  - Explain (nothing): `No. There are enough ones.` (a ten): `Yes. Break a ten.` (a hundred): `Yes. No tens. Break a hundred first.`
  - Hints are unchanged.

**E2-03 · Minor · "Now there are 1 hundred." / "…1 ten." / "…0 tens." (the E1-06 fix)** (from the real-value run)
- **Where:**
  - `units/MentalMathTenHundred.tsx:435` (minus10Cross and claim: 37 draws).
  - `units/AddSubtractWithin1000.tsx:66` (`takeWhy`, hundreds: 47 draws in sub3, sub3BreakHundred and sub3ZeroTens) and `:67` (tens: "Now there are 1 ten." 28, "Now there are 0 tens." 22).
- **Why:** the verb doesn't agree with 1, and "there are 0 tens" is hard to say. Also, in the sub3 "both" draws the "0 tens" line is heard while 10 broken-hundred tens are on the picture.
- **Breaks:** checklist §3 Generated plurals (agreement with a generated count).
- **Rewrite:** add a helper to `logic.ts`, for example `nowThere(n, one, many)`. It gives "Now there is 1 hundred." / "Now there are 4 hundreds." / "Now there are no tens.":
  - `MentalMathTenHundred.tsx:435`: `You broke a hundred. ${nowThere(h, "hundred", "hundreds")}`
  - `AddSubtractWithin1000.tsx:66–67`: the same for hundreds and tens. For the "both" case, where a hundred is broken after the ten, use: `You broke a ten. Then you broke a hundred. Count the tens again.`

**E2-04 · Minor · Test hint "Break a ten" on a problem with no tens** *(the E1-22 fix)*
- **Where:** `units/AddSubtractWithin1000Test.tsx:37` (`takeQ`, shared by sub2, sub3, sub3BreakHundred and **sub3ZeroTens** `:63–66`, which is also Module Test Q18).
- **Text:** "403 − 158 = ?" → hint "Ones first. Not enough? Break a ten." There is no ten to break.
- **Breaks:** builder rules (a hint must be true for the problem); checklist §3 Text vs. picture.
- **Rewrite:** one hint, true for every kind, in the Key Idea's words: "Ones first. Not enough? Break a ten. No tens? Break a hundred." (10 words.)

**E2-05 · Minor · New "Too big?" Watch tab: "Ben got 887" with no setup, and a hidden relative clause in its Look here** *(new from C1-11b)*
- **Where:**
  - `say` `units/AddSubtractWithin1000.tsx:404`: "178 + 409. About 600. Ben got 887. 887 is not close to 600. It is too big."
  - Spoken frame caption `diagrams/Moves.tsx:640`: "Ben got 887. Is 887 close to 600?"
  - Look here `AddSubtractWithin1000.tsx:40`: "Look here. Is it close to **the hundreds you added**?"
- **Why:**
  - Ben shows up with no story, and "got" what? This is the same problem E1-18 fixed in Practice ("Ana adds … and gets …").
  - The Look here line has a hidden relative clause, and *it* has no clear referent (Ben's answer? 178?).
  - The tense is "got", but the Check says "gets".
- **Breaks:** grade-2.md Word problems (setup before the question); grade-2.md Grammar (not yet: relative clauses); traps §6.
- **Rewrite:**
  - `say`: "Ben adds 178 + 409. He gets 887. About 600. 887 is not close to 600. It is too big."
  - Caption `Moves.tsx:640`: `${claim.name} adds ${a} + ${b}. ${claim.name} gets ${claim.said}. Is ${claim.said} close to ${est}?` (or put the "adds" in the first claim frame).
  - Work line `Moves.tsx:641`: `${claim.name} gets ${claim.said}`.
  - Look here: "Look here. About 600. Is Ben's answer close to 600?"

**E2-10 · Polish · Zero cases in generated lines** (from the real-value run)
- **Where and text:**
  - Hint `AddSubtractWithin1000.tsx:706` "1 hundred is 10 tens. **0 tens and 10 more.**" and explain `:708` "0 tens and 10 more is 10 tens." (430 lines, when the tens are 0 before the break).
  - Unit 3 new-tens frame `AddingFourTwoDigitNumbers.tsx:430` and Test `AddingFourTwoDigitNumbersTest.tsx:70`: "30 ones make ☐ new tens and **0 ones**." (also Module Test Q14).
  - Unit 2 edge Show me `MentalMathTenHundred.tsx:456`: "1 hundred, then 0 hundreds."
- **Rewrite:**
  - `:706` when `tensAfterOnes === 0`: "1 hundred is 10 tens. No tens before. Now 10." Explain: "No tens, then 10 tens."
  - Unit 3: keep 20/30 out of the "many" draw (it already skips 22 and 33), or print `${s.oSum} ones make ☐ new tens.` when the ones are 0.
  - Unit 2: "1 hundred, then no hundreds."

**E2-11 · Polish · "Write it in parts: tens and ones." on a tap question** *(the E1-19 fix)*
- **Where:** `units/AddSubtractWithin1000Test.tsx:81`. The question is Yes/No. Nothing can be written, and for 3-digit numbers the hundreds are left out.
- **Rewrite:** `Look at the ones in ${a}. Are there ${p.B.o}?` is unsafe (*ones in 62* = 62). Use instead: `${a} = ☐ tens and ☐ ones. Look at the ones.` (3-digit: `☐ hundreds, ☐ tens and ☐ ones`). This is Place Value's frame, as a thought, not a box.

---

### Unit 3: Adding Two-Digit Numbers

**E2-06 · Minor · "Look for ones that make 10." (E1-09 left in the Watch tab)**
- **Where:** `units/AddingFourTwoDigitNumbers.tsx:305` (`say`) and `:306` (`start`, the first spoken caption). It is heard twice per play.
- **Why:** *ones* works as a pronoun here ("look for ones" = look for some). This is the exact trap E1-09 removed everywhere else.
- **Breaks:** traps §1 (*ones*).
- **Rewrite:** `say`: "23 + 15 + 17 + 25. 3 and 7 make 10. 5 and 5 make 10. Look at the ones. Find two that make 10." `start`: "23 + 15 + 17 + 25. Look at the ones. Find two that make 10."

**E2-08 · Minor · "Keep 7 whole. Fill its ten. Then add the rest.": *its ten* with no ten-frame on screen** *(new from C1-12)*
- **Where:** `logic.ts:36` (`onesFactHint`). This is the ones hint in Unit 3 (Check Q1 `:92`, Practice `:417`), Unit 4 (Check Q1 `:191`, Practice `:522`) and Unit 5 (Check Q2 `:112`, Practice `:610`).
- **Why:** MG2 taught "Fill the ten first. Then add the rest." with a ten-frame, and later changed "Make a ten" to "Make 10" (MG2 vocabulary row "fill the ten / make 10"). This lab's picture is loose cubes, so "its ten" (the pronoun *its* standing for 7) has nothing to point at.
- **Breaks:** english-learners.md (use the taught phrase exactly); traps §6 (pronoun with an unclear referent).
- **Rewrite:** `Keep ${big} whole. Make 10 first. Then add the rest.` The near-miss line `onesFactWhy` ("7 + 3 is 10. Then 3 more.") already shows how, so it can stay.

**E2-09 · Polish · "Make a ten from each 10 ones. 10, 20 …"**
- **Where:** Check Q3 `units/AddingFourTwoDigitNumbers.tsx:193`; Practice `:431`.
- **Why:** "each 10 ones" is a hard use of *each* (traps §5). The voice drops the "…".
- **Rewrite:** "10 ones make a new ten. Then 10 more ones make another."

**E2-14 · Polish · Small wording (Units 3–5)**
- `AddingFourTwoDigitNumbers.tsx:417` findTen ones hint "Add the 10 first. Then the rest.": no 10 is on screen. **Rewrite:** `${x} + ${y} is 10. Then add the rest.` (the step above already says so).
- `AddSubtractWithin1000.tsx:294` Check Q3 reason for 255: "You broke a ten. 9 tens are left before you take 5." (a *before* clause). **Rewrite:** "You broke a ten. Now there are 9 tens. Take away 5 tens."
- `AddSubtractWithin1000.tsx:313` Check Q4 reason for 400: "The dot is near the end. Look again." (which end?). **Rewrite:** "Look at the dot. Is it near 400 or 500?"
- `ExplainingStrategies.tsx:465, :469` judge hint "Count what it is worth now." (a free relative clause, and *it* has no referent). **Rewrite:** "Count the tens and ones now. What number is it?"
- `ExplainingStrategies.tsx:494` vs `:409`: the trade story "2 tens, 14 ones." is heard and then repeated in the first prompt "2 tens, 14 ones. What number is it?". **Rewrite:** prompt "What number is it?" (the story stays above it).

---

### Unit 5 Test / Module Test

**E2-07 · Minor · Test hint "Look at the 13 ones." when 13 is not on screen**
- **Where:** `units/ExplainingStrategiesTest.tsx:175` (`whatWrongQuestion`; no picture). For the "no new ten" draw, the prompt is "Mia says 38 + 25 = 53. What did she forget?". The 13 isn't printed anywhere, so the hint points at nothing.
- **Breaks:** checklist §3 Text vs. picture.
- **Rewrite:** use E2-01's hints: glued `${name} wrote ${t}, then ${oSum}.`; no new ten `Add ${a} + ${b} yourself. Is it ${said}?` (a Test hint should give little help).

---

### All units: tense of the claims

**E2-12 · Polish · One action, two tenses: "finds / adds … got"**
- **Where:**
  - Unit 2 claim: story "Sam finds 463 + 10." (`MentalMathTenHundred.tsx:563`), then "Sam got 573. Is he right?" (`:571`, also `:573`).
  - Unit 4 estimate Show me "About 700. Ana got 901." (`AddSubtractWithin1000.tsx:856`) under "Ana adds … and gets 901."
  - Unit 5 critique: "Mia adds 38 + 25." → "Mia got 513. Is she right?" (`ExplainingStrategies.tsx:628, :631`). The Unit 5 Test says "Mia gets 513" (`ExplainingStrategiesTest.tsx:135`).
- **Why:** round 1 (E1-18) chose "gets" for the Check. The Practice and Test versions of the same question should use the same verb form.
- **Rewrite:** "gets" everywhere: `${name} gets ${said}. Is ${pron} right?`; `About ${est}. ${name} gets ${said}.`

---

## 4. What's working well

- **The round 1 fixes hold at real values.** There are no negatives, no numbers over 1000, and no "1 ones / 1 tens". There is no *flip*, *side by side*, *in his head*, *dashed*, "Did the number change?", *carry*, *borrow*, *regroup* or *round* anywhere in Units 2–5 (944,826 generated lines).
- **Decision steps are balanced** (run tallies):
  - Unit 2 "Is he right?": 152 Yes / 148 No.
  - Unit 4 "Does it make sense?": 99 / 95 / 106.
  - Unit 5 trade judge: 154 / 146.
  - "Are there enough tens?" in sub3: 71 Yes / 115 No.
- **The flip and take-away lines** ("Not 7 − 2. Break a ten. Then do 12 − 7.", "Start at 12. Take away 7.") are in operation order and are read cleanly: "Not 7 minus 2…".
- **The new "900 + 100" tab** is short and exact: "900 + 100. 1 more hundred. 10 hundreds make 1000." Its captions match: "900. Add 1 hundred." → "1 more hundred." → "10 hundreds make 1000."
- **"Did the amount change?"** and "Is 3 tens and 4 ones the same as 34?" are clear. *Amount* is taught in the Explore captions ("Still 13. The same amount.").
- **Every task and feedback sentence is 12 words or fewer** (median 5).

## 5. Out of my lane (for the curriculum checker)

- E2-01 changes the choices of a step C1-04 added. Please confirm that "What went wrong?" with number-checkable choices still teaches what C1-04 wanted.
- In Unit 5 trade, the "same as" Yes form ("Is 3 tens and 4 ones the same as 34?") repeats the number the student typed at step 1, which is still on screen. It is a read-back, not a judgment.
- In Unit 4 sub3 "both" draws, the "0 tens" line (E2-03) is heard after a miss while the picture can already show the broken hundred's 10 tens.
- In the Unit 4 Check Q4 prompt there are 4 sentences before the box. It was noted in round 1 and is unchanged.

## 6. Guideline gaps (proposed; not added)

1. **checklist §3 Generated plurals** (all grades, from MG5 Extending round 2): "A generated count after *there is/are* needs the verb to agree, with a zero case: 'Now there is 1 hundred.' / 'Now there are no tens.'" Script: flag `there are ${`.
2. **checklist §3 Loaded questions** (all grades, from MG5 Extending Unit 4): "'What do you ___ first?' assumes there is something to do. When 'nothing' is a choice, ask 'Do you need to ___ first?'"
3. **checklist §3 False distractors** (all grades, from MG5 Extending Unit 5): "Two choices that differ only by a verb on the same object ('make a new ten' / 'count the new ten') are both defensible. Tie each choice to something the student can check in the numbers ('She wrote 13 for the ones.' / 'Her answer is 10 too small.')."
4. **traps §1** (K–3, from MG5 Extending Unit 5): "'14 ones make a new ten' is loose; say '14 ones is 1 ten and 4 ones' or '10 of the ones make a new ten'."

## 7. What I could not check

- Real iOS / Safari speech. I used `speakableText` on sample lines, not a browser harness that captures `speechSynthesis`.
- The Explore Now you try lines at every stepper value. I read the code at 0, 1000 and the presets; all were fine ("100 − 100 = 0. Only the hundreds change.", "990 + 10 … 10 hundreds make 1000.").
- The Module Test's 5 Unit 1 questions and the Unit 1 files (out of scope).
- Real students.

Scratch harness (`gen.tsx`, bundled with esbuild) is in the session scratchpad, not in the repo.
