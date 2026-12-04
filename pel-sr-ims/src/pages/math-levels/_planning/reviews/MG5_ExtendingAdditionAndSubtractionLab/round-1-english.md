# MG5 Extending Addition & Subtraction — Round 1 English check (2026-12-03)

- **Lab:** MG5 Extending Addition & Subtraction, "Adding and Subtracting to 1000" (`MG5/MG5_ExtendingAdditionAndSubtractionLab.tsx` + `MG5/ExtendingAdditionAndSubtractionLab/`)
- **Round:** 1 (full review of the round-0 rebuild)
- **Scope:** Units 2–5, the shell (Home text, unit titles, goals, Key Ideas) and the Module Test. **Unit 1 (Fast Facts to 20) is out of scope** (Mr. Lee is deciding whether to keep it). Its five Module Test questions are in scope, because the Module Test is (E1-28).
- **Grade assessed:** 2 (`grade-2.md`). Text a student might read alone was held to the **grade-1** limits (`grade-1.md`), for students who are behind and for English learners.
- **Read-aloud:** yes. I checked the voice path in code: `shared/tts/mathSpeech.ts` ("10s" → "tens", "=" → "equals", "−" → "minus", "☐" → "blank", a "-" with no number before it → a pause), `shared/tts/reading.ts`, `KCheck.tsx` (Check choices are now read with the question, `alsoRead`), and `easColors.tsx` (`Digits` uses `data-tts-say`, so colored numbers are read whole).
- **Earlier labs' words:** `LAB_NEEDS` = MG5 Place Value to 1000 + MG2 Add, Take Away, and Make 10. I checked both vocabulary lists, MG1 Place Value to 120, and this lab's own list.
- **Decided wording, respected:** no carry / borrow / regroup / column / round; "10 ones make a new ten", "Break a ten into 10 ones", "close to", place sums ("Tens: 30 + 20 = 50."). None of the banned words appear in Units 2–5 (confirmed in the real-value dump below).
- **Script:** `node scripts/english-check.cjs --grade 2 <shell> <8 unit files> diagrams logic.ts --all`: 377 strings, 0% over the 12-word limit in tasks and feedback, 4 flags (the 1 "long" hit is the Home page read as one block; the rest are CSS or fine).
- **Real values:** I bundled the generators with esbuild and drew every Practice bucket, every Test question and the Module Test 300 times each, then printed every prompt, hint, Show me, explain, wrap-up, choice list and every `diagnose` message for answers 0–1199 (62,885 sentences, 686 different shapes once numbers are masked). Findings E1-10, E1-12 and E1-15 come from that run, not from reading the code.
- Paths below are relative to `src/pages/math-levels/MG5/ExtendingAdditionAndSubtractionLab/` unless they say otherwise.

## 1. Verdict

**Not ready: 0 Blockers, 4 Major.** The sentences are short and the decided words are used the same way everywhere, so the lab is already close. Four things need a fix:
- **Two feedback lines teach the wrong thing.** In Unit 4, the message for the "flipped" take-away mistake tells the student to do exactly that mistake (E1-14). In Unit 5, "Did the number change?" is asked right after the number of tens changed (E1-23).
- **A negative number can appear** in "About how much?" ("Ben got -98."). The voice reads it as "Ben got, 98" (E1-15).
- **The Module Test's five Unit 1 questions** still use the old wording: "True or false: the ONLY way…", "make-a-ten strategy", and a 26-word explanation (E1-28).

## 2. Scorecard

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%; the 1 hit is the whole page read as one) | Strong | OK (*subtract* vs *take away*, E1-01) | n/a | Strong | Strong |
| Unit 2 Add or Subtract 10 or 100 | Strong (0%) | Strong | OK (E1-01, E1-05) | Strong ("Is Sam right?" types first) | Strong | Strong |
| Unit 3 Adding Two-Digit Numbers | Strong (0%) | OK (E1-10, E1-12) | OK (*ones* as a pronoun, E1-09; *side by side*, E1-02) | n/a | Strong | Strong |
| Unit 4 Within 1000 | Strong (0%) | OK (E1-12, E1-19) | OK (*flip*, *dashed*) | Weak (E1-15, E1-18) | Weak (E1-15, E1-21) | OK (Check Q4 is 4 sentences before the box) |
| Unit 5 Why It Works | Strong (0%) | OK (E1-26) | Weak ("the number", E1-23) | OK (E1-25) | Strong | Strong |
| Module Test | Weak (Unit 1 items up to 26 words) | Weak (E1-28) | Weak (*strategy*, *recall*, *ONLY*) | n/a | OK | Strong |

## 3. All findings

Severity counts: **Blocker 0 · Major 4 · Minor 16 · Polish 8** (28 findings).

---

### Shell / all units

**E1-01 · Minor · Two words for one idea: *subtract* in titles, *take away* everywhere else** — *Needs the user's decision for the unit and lab titles*
- **Where:**
  - Home `MG5_ExtendingAdditionAndSubtractionLab.tsx:89` "Add and take away 10 or 100. Add 2, 3 or 4 numbers. **Add and subtract** to 1000."
  - Lab title `:88`, `:422` and the back button `:477`: "Adding and Subtracting to 1000".
  - Unit 2 title `units/MentalMathTenHundred.tsx:539`, the problem-type label `:550`, and the Practice titles `:457` and `:473`: "Add or subtract 10 or 100".
  - Unit 4 title `units/AddSubtractWithin1000.tsx:775` "Adding and Subtracting Within 1000".
- **Why:** this lab's vocabulary list says "subtract (in student text): avoid, say take away". MG2 was renamed "Add, Take Away, and Make 10". Neither MG2 nor Place Value teaches *subtract*. The Home line uses both words two sentences apart, and Unit 2's Now you try says "add or take away 10 or 100" right under the title "Add or Subtract".
- **Breaks:** english-learners.md (several words for one idea); checklist §3 Untaught words (titles too).
- **Rewrite:**
  - Practice titles, no decision needed: "Add or take away 10 or 100".
  - Home `:89`: "Add and take away to 1000."
  - Titles, Mr. Lee's call: "Add or Take Away 10 or 100" and "Adding and Taking Away to 1000". If he keeps *subtract* in the titles (it is the standard's word), teach it once, for example as a Key Idea line in Unit 2: "Take away is also called subtract."

**E1-02 · Minor · Idiom "side by side" names the 713 mistake**
- **Where:** Unit 3 `units/AddingFourTwoDigitNumbers.tsx:102, :149, :207, :258, :451`; Unit 4 `units/AddSubtractWithin1000.tsx:175, :514`; Unit 5 `units/ExplainingStrategies.tsx:57, :132, :168, :220, :235, :406, :577`. Example: "That puts 7 tens and 13 ones side by side. 10 ones make a new ten."
- **Why:** *side by side* is an idiom, and in this lab the rows of blocks really are side by side. The student who typed 713 doesn't know they "put the parts side by side". They wrote 7, then 13. The voice already helps: 713 is read "seven hundred thirteen".
- **Breaks:** english-learners.md (idioms); traps §1 (a word that also describes the picture).
- **Rewrite:** say what they wrote. Pattern `You wrote ${t}, then ${o}.`:
  - "You wrote 7, then 13. 10 ones make a new ten." (Unit 3 `:102`)
  - "You wrote 80, then 9. 80 + 9." (Unit 5 `:220`)
  - Practice diagnose (`:451`): `You wrote ${s.tSum / 10}, then ${s.oSum}. 10 ones make a new ten.`

**E1-03 · Minor · "Yes!" opens the praise when the right answer was No**
- **Where:**
  - Unit 4 Check Q2: "Yes! Only 2 ones. Not enough." (`AddSubtractWithin1000.tsx:194`), twin `:206`.
  - Unit 5 Check Q1 step 3: "Yes! Still 34. The same amount." (`ExplainingStrategies.tsx:81`), twin `:91`.
  - Unit 5 Check Q2 step 4: "Yes! Not right. 13 ones make a new ten. 83." (`:144`), twin `:153`.
- **Why:** these praise lines are spoken right after the student taps **No**. "Yes! Not right." heard aloud is a contradiction. Even/Odd fixed the same thing with "Right! Still 14." (`MG5/EvenOddAndArraysLab/units/DeterminingOddAndEven.tsx:156`).
- **Breaks:** grade-1.md Feedback (a few words, one meaning); checklist §3 Retry reasons (statements, not mixed signals).
- **Rewrite:** "Right! Only 2 ones. Not enough." / "Right! Still 34. The same amount." / "Right! Mia did not make a new ten. It is 83." / "Right! Ben did not count the new ten."

**E1-04 · Minor · The lab's vocabulary list is out of date**
- **Where:** `_planning/Grade-2/ExtendingAdditionAndSubtractionLab/vocabulary.md`.
- **What:**
  - "Words this lab avoids: **digit**. Not taught yet in this band." That is wrong now: Place Value to 1000 (a `LAB_NEEDS` lab) teaches *digit* (its list, row "digit / 3 digits"). This lab uses it in the Unit 3 title "Adding **Two-Digit** Numbers", in the goal "2, 3 or 4 two-digit numbers", and in the Practice title "Take away (2-digit)".
  - The list doesn't name the other words the lab uses for feedback: *side by side*, *flip*, *in his head*, *dashed spot*, *Sam's way*, *make sense*, *worth* (from Place Value, used in "What are 7 tens worth?").
- **Breaks:** builder → Vocabulary list; agent file (flag a list that is out of date).
- **Rewrite:** move *digit* to "Assumes known (Place Value to 1000)". Add rows for *worth* and *make sense*. After the fixes for E1-02, E1-05, E1-14 and E1-22, list *side by side*, *flip*, *in his head* and *dashed* under "Words this lab avoids".

---

### Unit 2 — Add or Subtract 10 or 100

**E1-05 · Minor · Idiom "in his head" in the claim story**
- **Where:** Practice `claimProblem` story, `units/MentalMathTenHundred.tsx:506`: "Sam does 463 + 10 in his head." (also "in her head").
- **Why:** *in his head* is an idiom, and a picture of blocks sits right under it. A child taking it literally is confused. The story only needs who did the math.
- **Breaks:** english-learners.md (idioms); traps §7.
- **Rewrite:** `${name} finds ${n} ${sign(d)} ${Math.abs(d)}.` → "Sam finds 463 + 10."

**E1-06 · Polish · "There is 1 less hundred now." / "There is 1 less ten now."**
- **Where:** `units/MentalMathTenHundred.tsx:407`; `units/AddSubtractWithin1000.tsx:111, :121, :564, :565`.
- **Why:** *1 less ten* is an unusual phrase. Saying the count is clearer and matches the picture.
- **Rewrite:** `You broke a ten. Now there are ${tensW(p.tensAfterOnes)}.` → "You broke a ten. Now there are 5 tens." Hundreds version: "You broke a hundred. Now there are 2 hundreds."

**E1-07 · Polish · Small Unit 2 wording**
- **Check Q4 twin nudge** "486 + 10 adds 1 ten. How many tens?" (`:198`). "How many tens?" can mean 48 (the banned "How many tens are in…" reading). **Rewrite:** "486 + 10 adds 1 ten. Look at the tens."
- **Key Idea** "Most of the time, only that place changes." (`:544`). *That place* points back to two places. **Rewrite:** "Add 10: 1 more ten. Only the tens change. Add 100: 1 more hundred. Only the hundreds change." (The second line already covers the crossing cases.)
- **Practice Show me** "1 ten comes in or goes away. The tens change." (`:442`). Each problem knows its direction. **Rewrite:** `d > 0 ? "1 ten comes in." : "1 ten goes away."` + " The tens change." (the same for hundreds).
- **Practice diagnose** "That adds 1 one." (`:406`) stops without saying what to do. **Rewrite:** "That adds 1 one. Add 1 ten." (or "Take away 1 ten.").

**E1-08 · Polish · Unit 2 Test hints**
- `units/MentalMathTenHundredTest.tsx:54` hint "What is 10?". That's too vague to help. **Rewrite:** "Look at the number you add or take away."
- `:97` hint "Are there 10 tens? Are there any tens?". Only one of the two fits each problem. **Rewrite:** `d > 0 ? "Are there 10 tens now?" : "Are there any tens?"`

---

### Unit 3 — Adding Two-Digit Numbers

**E1-09 · Minor · "Which ones make 10?": *ones* works as a pronoun ("which ones" = which of them)**
- **Where:**
  - Check Q4 prompt `units/AddingFourTwoDigitNumbers.tsx:221`.
  - Practice `:537`, hint `:538` "Add two ones at a time. Which two make 10?".
  - Look here `:35` "Find two ones that make 10.".
  - Unit 3 Test `units/AddingFourTwoDigitNumbersTest.tsx:97` (prompt and hint "Add two ones at a time.").
- **Why:** traps §1 says that in a tens-and-ones lab, *ones* is never used as a pronoun. By ear, "which ones make 10" is "which of them make 10", and "Add two ones at a time" sounds like "add 2 one-cubes". The orange color helps on screen, but the Test is plain and spoken.
- **Breaks:** traps §1 (*ones*).
- **Rewrite:** prompt "Look at the ones. Which two make 10?"; hint "Look at the ones. Add two at a time."; Look here "Look here. Find two of the ones that make 10."

**E1-10 · Minor · False at 20: "20 ones is more than 20. Make another ten."**
- **Where:** `newTensStep` diagnose, `units/AddingFourTwoDigitNumbers.tsx:431`. The `manyOnes` draw allows exactly 20 ones (seen in the real-value run).
- **Breaks:** checklist §3 Text vs. picture (true at every value).
- **Rewrite:** "10 ones are still left. Make another ten." The sentence is true for every draw: when the answer is 1 or less, at least 10 ones are left.

**E1-11 · Minor · Explore key lines that skip or misstate a step**
- **Where:**
  - Unit 3 Watch `units/AddingFourTwoDigitNumbers.tsx:295`: "Ones: 6 + 7 + 9 = 22. 22 ones make 2 new tens. 62." 22 ones make 2 new tens **and 2 ones**, and the line jumps from 40 to 62.
  - Unit 4 Watch `units/AddSubtractWithin1000.tsx:332`: "Ones: 6 + 7 = 13. 393." It skips the decided third line, "300 + 80 + 13 = 393."
- **Why:** these are the Look-here key lines, and Mr. Lee's decided written form is "50 + 13 = 63".
- **Breaks:** checklist §3 Text vs. picture; decision 3 (place sums).
- **Rewrite:**
  - "Tens: 10 + 20 + 10 = 40. Ones: 6 + 7 + 9 = 22. 22 ones make 2 new tens and 2 ones. 40 + 22 = 62."
  - "Hundreds: 200 + 100 = 300. Tens: 50 + 30 = 80. Ones: 6 + 7 = 13. 300 + 80 + 13 = 393."

**E1-12 · Minor · Generated plurals: "1 ones", "1 tens"** (from the real-value run)
- **Where:**
  - Unit 3 Test `newTensQuestion` explain, `units/AddingFourTwoDigitNumbersTest.tsx:65`: "21 ones = 2 tens and 1 ones." Also Module Test Q14.
  - Unit 4 Test `enoughOnesQuestion` explain, `units/AddSubtractWithin1000Test.tsx:77`: "41 has 1 ones." (and see E1-19).
  - Unit 4 Practice `sub3BreakHundred`, `units/AddSubtractWithin1000.tsx:642`: "Are there enough tens to take away 1 tens?" (when the first number has 0 tens), hint `:643` "Are there 1?".
- **Breaks:** checklist §3 Generated plurals.
- **Rewrite:** use `onesW` / `tensW` from `logic.ts` (Tests may import it):
  - `${ones} ones = ${tensW(Math.floor(ones / 10))} and ${onesW(ones % 10)}.`
  - `pv(\`Are there enough tens to take away ${tensW(p.B.t)}?\`)`, and the hint `Count the sticks. Are there ${p.B.t}?` is fine once the prompt names the tens.

**E1-13 · Polish · Small Unit 3 wording**
- Practice titles "Add two numbers" / "Add 3 numbers" (`:485`) mix words and digits. **Rewrite:** "Add 2 numbers".
- Practice total hint "50 and 8 ones more." (`:444`). **Rewrite:** `${s.tSum} and ${onesW(s.oSum)} more` → "50 and 8 more ones."
- Goal "Add 2, 3 or 4 two-digit numbers." (`:580`): heard as "four two-digit", two numbers in a row. **Rewrite:** "Add 2, 3 or 4 numbers like 38. Add the tens. Add the ones. Put them together."

---

### Unit 4 — Adding and Subtracting Within 1000

**E1-14 · Major · The "flipped" mistake message tells the student to make that mistake**
- **Where:**
  - Practice `finalTake` diagnose, `units/AddSubtractWithin1000.tsx:563`: "Take the small part away from the big one in each place. Break a ten if you need to." It fires when the student typed the flipped answer (for 62 − 27: 7 − 2 in the ones → 45).
  - Check Q2 step 3, `:111`: "Take 7 ones away from the ones. Do not flip them." Twin `:121` and Q3 step 4 `:263` use the same wording.
- **Why:** taking the smaller digit from the bigger one in each place **is** the flip mistake, so the Practice message describes the error as the method. In the Check line, *flip* is never taught. "Take 7 ones away from the ones" names 7 first (traps §3), and "the ones" means two different things in one sentence.
- **Breaks:** builder rules (feedback must be true and point to the fix); traps §3 (word order); checklist §3 Untaught words (*flip*).
- **Rewrite:** name the wrong fact and the right one, in operation order:
  - Practice, ones short: `Not ${p.B.o} − ${p.A.o}. Break a ten. Then do ${p.onesNow} − ${p.B.o}.` → "Not 7 − 2. Break a ten. Then do 12 − 7."
  - Practice, tens short (sub3BreakHundred): `Not ${p.B.t} − ${p.tensAfterOnes} tens. Break a hundred first.`
  - Check `:111`: "Not 7 − 2. Break a ten. Then do 12 − 7." Twin `:121`: "Not 8 − 4. Break a ten. Then do 14 − 8." Q3 `:263`: "Not 8 − 3. Break a hundred, then a ten. Then do 13 − 8."
  - These restate the step the student already answered (12 − 7), not the step being asked, so they give nothing away.

**E1-15 · Major · "Too small" claims can be negative or near 0 ("Ben got -98.")**
- **Where:** Practice `estimateProblem`, `units/AddSubtractWithin1000.tsx:707`; Test `makesSenseQuestion`, `units/AddSubtractWithin1000Test.tsx:123`. `said = a + b − 200 or 300`, and a + b can be as small as 202. The real-value run printed "Ana got -98. Does it make sense?" / "About 200. Ana got -98." and "Ana adds 111 + 222. Ana gets 33."
- **Why:** negative numbers are grade 6. The voice reads "-98" as "Ben got, 98": a "-" after a word is a pause (`mathSpeech.ts:212–215`), so the sentence says something different from the screen. A 2-digit "answer" to a 3-digit sum is also odd. It can appear in the Test and the Module Test.
- **Breaks:** grade-2.md Math words; traps §8 (the screen and the voice must match); checklist §4 (story numbers must make sense at every generated value).
- **Rewrite:** keep the claimed number at 100 or more. For example, choose "too small" only when `a + b - 200 >= 100`, and otherwise draw "yes" or "big" (or re-draw a and b). The same change in both files.

**E1-16 · Minor · "Take 7 away from 12": the words name the numbers in the wrong order**
- **Where:** Check Q2 step 2 nudge `units/AddSubtractWithin1000.tsx:99`; Practice `onesTake` hint `:600`. Also `:605`, "Take the 7 away from the bigger number of ones." (also a long noun phrase).
- **Why:** traps §3: "take 3 away from 10" names 3 first. In Unit 4, the first unit with take-away within 1000, the reversed order isn't the skill.
- **Breaks:** traps §3; traps §6 (long noun phrase).
- **Rewrite:** `Start at ${p.onesNow}. Take away ${p.B.o}.` → "Start at 12. Take away 7." For `:605`: `Start with the ${p.onesNow} ones. Take away ${p.B.o}.`

**E1-17 · Minor · Feedback that states (or nearly states) the next answer**
- **Where:**
  - Check Q3 step 3 "How many tens are there now?" (answer 10): the wrong-answer line for 1 is "1 hundred is 10 tens. Count the sticks." (`:252`). It states the answer.
  - Check Q3 step 1 praise "Yes! 0 tens. **No tens to break.**" (`:228`) and Practice explain `:613`. They stay on screen above "What do you break first? a ten / a hundred / nothing" and rule out "a ten".
- **Breaks:** checklist §3 Giveaways (a wrong-answer message must not state a box's answer; a finished step's line must not state the next step's answer).
- **Rewrite:** `:252` "That is the hundred you broke. Count the sticks." `:228` "Yes! 0 tens." `:613` "0 tens."

**E1-18 · Minor · Practice "Does it make sense?" never says who did what**
- **Where:** `units/AddSubtractWithin1000.tsx:750`. The story is "289 + 412. About how much?", and three steps later comes "Ben got 901. Does it make sense?". Ben hasn't been mentioned before, and "got" what? The Check (`:275`) and the Test (`AddSubtractWithin1000Test.tsx:131`) both say "Mia adds 312 + 489."
- **Also:** Check Q4 switches tense: "She **gets** 801." (`:275`) → "Mia **got** 801." (`:299`).
- **Breaks:** grade-2.md Word problems (the setup comes before the question); traps §6 (pronoun and person with no earlier mention).
- **Rewrite:** `${name} adds ${a} + ${b} and gets ${said}. Does it make sense?` (10 words). Check `:299`: "Mia gets 801. Does it make sense?"

**E1-19 · Minor · "How many ones does 62 have?" has the same problem as the banned "How many tens are in 403?"**
- **Where:** Unit 4 Test `enoughOnesQuestion` hint and explain, `units/AddSubtractWithin1000Test.tsx:77`: "How many ones does 62 have?" / "62 has 2 ones." This Test question has no picture.
- **Why:** 62 *has* 62 ones. Place Value replaced this question type with the place frame (its vocabulary list row "340 = 3 hundreds, 4 tens and ☐ ones"). The explanation is also false when read literally, and it has the "1 ones" slip (E1-12).
- **Breaks:** consistency with Place Value's decided words; checklist §3 Double meanings.
- **Rewrite:** hint "Write it in parts: tens and ones." Explain with the place frame: `${a} = ${a >= 100 ? hundredsW(p.A.h) + ", " : ""}${tensW(p.A.t)} and ${onesW(p.A.o)}.` → "62 = 6 tens and 2 ones."

**E1-20 · Minor · Hidden relative clauses in the estimate wording**
- **Where:**
  - Unit 4 Test `estimateQuestion` prompt `units/AddSubtractWithin1000Test.tsx:113`: "289 + 412. About how much? **Use the hundreds they are close to.**" (the question isn't last, either).
  - Look here `units/AddSubtractWithin1000.tsx:36`: "Find the hundred it is close to."
- **Breaks:** grade-2.md Grammar (not yet: relative clauses); grade-2.md Word problems (question last).
- **Rewrite:** Test: "289 + 412. Each number is close to a hundred. Add those hundreds. About how much?" Look here: "Look here. Look at the dot. Which hundred is it close to?"

**E1-21 · Polish · What the voice says for two labels**
- Practice title "Take away (2-digit)" (`:679`). Brackets are silent and "2-digit" becomes "2, digit": the voice says "Take away 2, digit". **Rewrite:** "Take away within 100".
- Now you try switch "+ Add" / "− Take away" (`:395–396`) is read "plus Add" / "minus Take away" in Read all. **Rewrite:** "Add" / "Take away", or wrap the sign in `<span data-tts-skip>`.

**E1-22 · Polish · Small Unit 4 wording**
- "Only 0 ones. Not enough." / "No. Only 0 ones." (`:539–540`, when the first number ends in 0) and "Only 0 tens." (`:644–645`). **Rewrite:** "No ones. Not enough." / "No tens. Not enough."
- "Look at the dashed spot." (`:225`, `:611`). *Dashed* is not a grade-2 word. **Rewrite:** "Look at the empty spot."
- "Put 300, 70, 8 together." (`:506`). **Rewrite:** `Put ${last.slice(0, -1).join(", ")} and ${last.at(-1)} together.` → "Put 300, 70 and 8 together."
- Key Idea "Take away: take each place away." (`:781`) and Test hint "Take away each place. Are there enough?" (`AddSubtractWithin1000Test.tsx:36`). You take away *in* a place; you don't take the place away. **Rewrite:** "Take away: ones first, then tens, then hundreds." and the hint "Ones first. Not enough? Break a ten."
- Goal "Find about how much." (`:776`). **Rewrite:** "Add and take away numbers to 1000. Find about how much a sum is." (or "…Then ask: about how much?").

---

### Unit 5 — Why It Works

**E1-23 · Major · "Did the number change?" is asked right after the *number of tens* changed**
- **Where:** Check Q1 step 3 `units/ExplainingStrategies.tsx:74` (answer No); twin `:85`; Practice `tradeProblem` `:446` (half the draws).
- **Why:** the step just before asks the student to type the new number of tens (2 → 3), and the picture now has 3 sticks instead of 2. *The number* can mean "the number of sticks", which **did** change. A student who understands the trade can answer Yes for that reason and be marked wrong. The lab's own word for the value is *amount* ("Still 34. The same amount."), taught in the Explore picture. (Even/Odd's "Did the number of counters change?" doesn't have this problem because it names the counters.)
- **Breaks:** traps §1 (an everyday word with a second meaning on the same screen); README idea 5 (use the taught word the same way every time).
- **Rewrite:** "Did the amount change?" (still answer No) in all three places. Twin: "1 ten and 12 ones. Make a new ten: 2 tens and 2 ones. Did the amount change?"

**E1-24 · Minor · Practice title "Swap the numbers" is false in half the draws**
- **Where:** `orderProblem` title, `units/ExplainingStrategies.tsx:512`. Half the problems change one number ("28 + 15 and 15 + 29"), and then the answer is "No".
- **Why:** the title tells the student it's a swap, which points them to "Yes" every time.
- **Breaks:** checklist §3 Giveaways (title); Even/Odd proposal 15 ("when the picture varies, the title must stay true for every case").
- **Rewrite:** "Same total?"

**E1-25 · Minor · Rule questions about "Sam's way"**
- **Where:**
  - Check Q4 step 3 `:241`: "Does Sam's way work when the ones make 10 or more?" (11 words, a *when* clause, a general rule).
  - Twin `:251`: "Does Sam's way work with 3 numbers?" No 3-number example is on screen.
- **Breaks:** grade-2.md Grammar (not yet: *if/when* clauses); grade-1.md ("True or false" about a rule → ask about one example instead; held for read-alone text).
- **Rewrite:** step 3: "The ones made 15. Did Sam's way still work?" Twin: "Can Sam add 16 + 21 + 32 his way too?" Answer Yes in both. (Unit 3 taught 3 numbers this way.)

**E1-26 · Polish · "35 + 49 and 49 + 35. Is it the same total?"**
- **Where:** `:185`, `:196`, `:503`; Unit 5 Test `units/ExplainingStrategiesTest.tsx:99`.
- **Why:** *it* points to two sums.
- **Rewrite:** "35 + 49 and 49 + 35. Do they have the same total?"

**E1-27 · Polish · "Mia writes 714." Writes what?**
- **Where:** Watch key line `:290` and the frame caption `diagrams/Moves.tsx:276` ("Mia writes 714. Is she right?").
- **Rewrite:** "Mia writes 46 + 38 = 714. Is she right?" The Key Idea `:617` already says it this way.

---

### Module Test

**E1-28 · Major · The Module Test's five Unit 1 questions keep the old, unreviewed wording** — *Needs the user's decision (follows the Unit 1 decision)*
- **Where:** `units/ModuleTest.tsx:6`, `:50–54`, and its copy at `:42`. The text comes from `units/WithinTwentyFluencyTest.tsx`:
  - Q1 hint "Try to recall it quickly." (`:23`). *Recall* is not a grade-2 word.
  - Q2 prompt "What is 8 + 5? Use the make-a-ten strategy." and hint "Can you use a make-ten shortcut?" (`:52`). *Strategy* and *shortcut*; MG2's words are "Make 10. Then add the rest."
  - Q3 (the copy in `ModuleTest.tsx:42`) hint "First subtract 5 to reach the ten below, then subtract what's left." That's 14 words, with *subtract*, *reach the ten below*, and *what's left*. The explanation is "15 − 5 = 10, then 10 − 2 = 8."
  - Q4 hint "This uses the same three numbers." (fine).
  - Q5 prompt "True or false: the ONLY way to solve 14 − 9 is to count down from 14, one at a time." (19 words; a true/false question about a rule; ONLY in capitals). Explain (`:143`): "False — 14 − 9 is the same question as "9 plus what makes 14?", which you may already know as a fact." (26 words, a dash aside, and a relative clause).
- **Why:** these are 5 of the 25 Module Test questions, and they're the only text in the in-scope files that breaks the grade-2 limits.
- **Breaks:** grade-2.md Limits; grade-1.md (true/false about a rule); english-learners.md (synonyms: *strategy*, *shortcut*, *make-a-ten*, *make-ten*).
- **Rewrite** (if Unit 1 stays, use these in its Test too):
  - Q1 hint: "Use a fact you know."
  - Q2: "8 + 5 = ? Make 10 first." Hint: "8 needs 2 more to make 10."
  - Q3 (the `ModuleTest.tsx:42` copy): hint `Take away ${toTen} to get to 10. Then take away the rest.` Explain `${start} − ${toTen} = 10. 10 − ${sub - toTen} = ${result}.` (MG2's words: "get to 10 first", "take away the rest").
  - Q5: drop the rule true/false. Ask about one example in MG2's words: "14 − 9 = ? Start at 9. How many more make 14?" (typed, answer 5). That fits "To take away, you can add" (MG2 vocabulary row).
  - If Unit 1 is dropped: replace these 5 with questions from Units 2–5 and change `MODULE_TEST_TOTAL` / `passScore` to match.

## 4. What's working well

- **The decided words hold everywhere.** "10 ones make a new ten", "Break a ten into 10 ones", "close to", "About 700", and place sums "Tens: … Ones: …", with no carry, borrow, regroup, column or round in 62,885 generated sentences.
- **Sentences are short:** 0% of task and feedback sentences are over 12 words. The median longest sentence is 5 words.
- **The voice is clean** for colored numbers (`Digits` uses `data-tts-say`), "10s" / "100s" (now "tens" / "hundreds"), "☐" ("blank"), and the Check choices (read with the question).
- **"Is Sam right?" items** have the student type the deciding number first, and the claimed number is never the student's own answer printed early.
- **Grammar after a number is mostly right** (`hundredsW` / `tensW` / `onesW` are used almost everywhere). The three slips are in E1-12.
- **The same names and the same sentence shapes repeat** across Check, Practice and Test ("Are there enough ones to take away 7?", "Which hundred is 289 close to?"). That helps English learners.

## 5. Out of my lane (for the curriculum checker)

- Unit 2 Check Q2: the follow-up "300 − 10 = ☐" sits under "290 + 10 = ☐", so 290 is on screen. Unit 5 Check Q3 "49 + 35 = ☐" sits under "Yes! 35 + 49 = 84." (and the same happens in the Practice `order` swap draws). Is copying the point (inverse / swap), or a giveaway?
- Unit 3 `findTen`: the other two ones can make 10 or more (p, q from 1–8, e.g. 7 + 8). The pairs branch of `addFrames` (`diagrams/Moves.tsx:241–264`) never bundles them, so the caption says "15 ones left." while the end caption says "… 5 ones".
- Unit 4 "too small" claims like 33 for 111 + 222 are too easy to judge (see E1-15).
- Unit 4 `sub3BreakHundred` "Are there enough tens?" is always No (known, round-0 open item 3).

## 6. Guideline gaps (proposed; not added)

1. **traps §1** (all grades, from MG5 Extending): "Name a written mistake by what was written ('You wrote 7, then 13'), not with an idiom ('side by side', 'flip')."
2. **checklist §3** (all read-aloud labs, from Even/Odd + MG5 Extending): "When the right answer is No, the praise starts 'Right!', not 'Yes!'."
3. **traps §1** (K–3, from MG5 Extending Unit 5): "After a trade (10 ones → a ten), ask 'Did the amount change?', not 'Did the number change?': *number* can mean the count of pieces, which did change."
4. **checklist §4** (all grades, from MG5 Extending Unit 4): "A generated wrong claim ('Ben got …') stays in the grade's number range: never negative, never fewer digits than the sum unless that is the mistake being taught."
5. **grade-2.md → Math words** (grade 2, from MG5 Extending): "*Take away* is the app's word through MG5 (MG2 is 'Add, Take Away, and Make 10'). *Subtract* is not taught yet; teach it once with 'Take away is also called subtract' before using it in a title."

## 7. What I could not check

- Real iOS / Safari speech. I read the tokenizer and `reading.ts` instead of capturing `speechSynthesis` in a browser harness, so the pause readings in E1-15 and E1-21 come from the code path, not from audio.
- The Explore "Now you try" lines at every stepper value. I checked 0, the presets and the top and bottom of each range by reading the code; all were fine.
- Real students.
- Unit 1 (out of scope), except its five Module Test questions.

Scratch run (deleted with the scratchpad): `gen.tsx` bundled with esbuild, every bucket and Test question × 300 draws, `diagnose` probed for 0–1199.
