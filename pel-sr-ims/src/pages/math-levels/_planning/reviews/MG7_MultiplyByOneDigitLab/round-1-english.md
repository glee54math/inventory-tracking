# MG7 Multiplying Bigger Numbers: round 1 English check

- **Lab:** MG7 Multiplying Bigger Numbers (`MG7_MultiplyByOneDigitLab`), review round 1 (full review)
- **Date:** 2026-12-11
- **Grade assessed:** 3 (`grade-3.md`). Text a student reads alone was checked against `grade-2.md`. The lab reads aloud, on an iPad.
- **Assumptions:** the plan's grade (3) and the standards it lists (3.NBT.3, 3.OA.8, 3.NBT.1, reaching into 4.NBT.5). Mr. Lee's decisions apply: he chose "carry", and grammar wins next to a blank ("☐ one" when the answer is 1; "21 ones = 2 tens + 1 one").
- **Script:** `node scripts/english-check.cjs --grade 3 <shell> <lab folder> StepLines.tsx --all`. It found 302 strings, 0% over the 15-word limit, and 5 flags. All 5 are fine on purpose ("in all" is taught, and the echo questions are fine). Real values were checked with a scratch script over every 3-digit n × m from 2 to 9.

## 1. Verdict

The English is short, plain and consistent. Every sentence is within the grade-3 length limit, and the written-steps lines use singular words correctly next to blanks. It is **not ready yet** because of 5 Major findings:
- 3 grammar slips in generated text: "The tens are the carry." after 1 ten, "from 1 tens", and "100 is 1 hundreds". Mr. Lee asked for exactly these to be right everywhere.
- 1 pair of Stack It lines that contradict each other: the step name says "write the tens digit" and the hint says "write the ones digit".
- 1 Compare ways reason marked false that is true.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell (home, lock note) | Strong (0%) | OK | OK | n/a | Strong | OK |
| Unit 1 Break Apart Tens and Ones | Strong (0%) | OK | Strong | n/a | Strong | OK (6 lines on screen at once, as approved) |
| Unit 2 Break Apart Bigger Numbers | Strong (0%) | Weak (E1-01, E1-02, E1-03) | Strong | n/a | Strong | OK (9 lines, as approved) |
| Unit 3 Stack It | Strong (0%) | Weak (E1-04, E1-05) | OK | n/a | Strong | Strong |
| Unit 4 In Your Head | Strong (0%) | OK | OK ("head cloud", E1-12) | n/a | Strong | Strong |
| Unit 5 Stories and Is It About Right? | Strong (0%) | OK | Strong | Strong (equal groups and rows only, question last, no printed computation) | Strong | OK |
| Unit Tests + Module Test | Strong (0%) | Strong | Strong | Strong | Strong | OK |

## 3. All findings

### Shared text: written steps, place mat, box and stack builders (used by several units)

**E1-01 · Major · "The tens are the carry." after 1 ten (place-mat captions)**
- **Where:** `MG7/MultiplyByOneDigitLab/diagrams/mbScenes.tsx:339` (`matFrames`, the Rewrite caption). This picture is used in the Unit 2 Watch, the Unit 2 Check and Practice pictures, the Unit 3 and Unit 4 Check and Practice pictures, and Show me.
- **Text:** `` `… ${w.carryOut ? `The ${nx[1]} are the carry.` : "No carry."}` `` always uses the plural. Real examples:
  - Unit 2 Check Q2, 362 × 5: "Step 2. Rewrite the ones. 10 ones = 1 ten + 0 ones. The tens are the carry."
  - Unit 3 Check Q1, 46 × 3: "18 ones = 1 ten + 8 ones. The tens are the carry."
  - Unit 3 Check Q4, 1527 × 4: "10 tens = 1 hundred + 0 tens. The hundreds are the carry."
  - Unit 4 Check Q1, 23 × 4: same pattern.
- **How often:** 3015 of the 12944 rewrite lines (23%) over all 3-digit draws.
- **Breaks:** Mr. Lee's grammar rule (plan, "Grammar always wins"); checklist §3 "Generated plurals". The written lines already get this right (`mbKit.tsx:122`), and so does the Unit 1 blocks caption (`mbScenes.tsx:125`). Only the mat is wrong.
- **Rewrite:** use the same rule as `mbKit.tsx:122`: `w.carryOut === 1 ? `The ${nx[0]} is the carry.` : `The ${nx[1]} are the carry.``. That gives "10 ones = 1 ten + 0 ones. The ten is the carry."

**E1-02 · Major · "How many hundreds can you make from 1 tens?" (Rewrite hint)**
- **Where:** `MG7/MultiplyByOneDigitLab/mbKit.tsx:127`, the hint for the Rewrite line (1st miss). It shows in Unit 2 Practice, the Check and Compare ways.
- **Text:** `` `10 ${pl} make 1 ${nx[0]}. How many ${nx[1]} can you make from ${x.total} ${pl}? What is left?` `` For 103 × 4, Step 5 "Rewrite the tens" gives "10 tens make 1 hundred. How many hundreds can you make from **1 tens**? What is left?"
- **How often:** 153 of the 522 Unit 2 "0 in the tens" draws (29%): any draw where the tens total is 1 (102 × 5, 103 × 4, 105 × 2…).
- **Breaks:** Mr. Lee's grammar rule; checklist §3 "Generated plurals".
- **Rewrite:** `` `… from ${placeW(x.k, x.total)}? What is left?` `` That gives "…from 1 ten?" ("How many hundreds" stays plural, because it asks a count.)

**E1-03 · Major · "100 is 1 hundreds" (box hint)**
- **Where:** `MG7/MultiplyByOneDigitLab/checks.tsx:48` (BoxCheck) and `:109` (boxProblem). It shows on the 1st miss in Unit 2's box way, the Unit 2 Check Q4 pattern and Compare ways.
- **Text:** `` `${p.v} is ${p.k === 1 ? tensW(p.d) : `${p.d} ${PL[p.k]}`}. Use ${p.d} × ${m}, then make it ${PL[p.k]}.` `` For 1xx × m this gives "100 is **1 hundreds**. Use 1 × 4, then make it hundreds."
- **How often:** 567 of the 5103 Unit 2 box draws (11%): every number from 100 to 199.
- **Breaks:** Mr. Lee's grammar rule; checklist §3. Only the tens get a singular case.
- **Rewrite:** `` `${p.v} is ${placeW(p.k, p.d)}. Find ${p.d} × ${m}. The answer is that many ${PL[p.k]}.` `` That gives "100 is 1 hundred. Find 1 × 4. The answer is that many hundreds." It also replaces the vague "make it hundreds".

**E1-04 · Major · Stack It's step name and hint name different digits**
- **Where:** `MG7/MultiplyByOneDigitLab/checks.tsx:172` (`writeName`) against `:174` (`writeHint`), in Unit 3 Stage A Practice and Check Q1, Q2 and Compare ways. A related case is in Unit 4: `checks.tsx:320` (`headHint`).
- **Text:** For 873 × 5 at the tens place:
  - Step name: "Tens: write the **tens digit**. Carry the hundreds."
  - Hint: "7 × 5 + the carry. Write the **ones digit** of that number here. Carry the rest to the hundreds."
  - Both mean "write the 6 of 36", but they name it with opposite words. A 3rd grader who reads "write the tens digit" and looks at 36 writes 3.
  - Unit 4 has the same problem: at the tens place the hint says "Write its ones digit. **Keep the tens in your head.**" The number kept there is hundreds.
- **Breaks:** english-learners.md (one name for one idea); checklist "One name per part"; traps §1 (*ones* used as a pronoun or digit name in a place-value lab).
- **Rewrite:** use the Unit 4 step-name pattern, which never names the digit:
  - Stack name: "Tens: write one digit. Carry the rest to the hundreds." (last place: "Hundreds: write all of it.")
  - Stack hint: "7 × 5 + the carry. Write the last digit of that number here. Carry the rest. Nothing to carry? Carry 0."
  - Head hint: "6 × 4 + what you kept. Write the last digit. Keep the rest in your head. Nothing to keep? Keep 0."
  - Also change "Write only the ones digit here." (`checks.tsx:191, :255`) to "Write only the last digit here."

**E1-05 · Major · A true reason is marked "not true" (Unit 3 Compare ways)**
- **Where:** `MG7/MultiplyByOneDigitLab/units/StackIt.tsx:144`. Click path: Stack It → Explore → Compare ways → solve both → pick "Break apart".
- **Text:** "I never have to carry." is set `ok: false` for the break-apart (box) way of 47 × 6. With the box the student finds 240 and 42 and adds them (282). Nothing is carried, so the sentence is true, and the reply says "That is not true for break apart."
- **Breaks:** checklist "False distractors" (every wrong choice must be false).
- **Rewrite:** `{ text: "I never have to multiply.", ok: false }`. This is the same false reason the Unit 2 box way uses (`BreakApartThreeDigit.tsx:104`).

**E1-06 · Minor · "the tens you carried" when 1 ten or 0 tens was carried**
- **Where:** `mbKit.tsx:101` (joined-line hint) and `:112` (Add the carry hint).
- **Text:** "Add the tens you just made and the tens you carried." The 1st miss shows this when the carry is 1 ten (23% of add lines) or 0 (21%). With 0 it tells the student to add something that is not there.
- **Breaks:** Mr. Lee's grammar rule (agreement).
- **Rewrite:** `:112` → "Add the ${pl} you just made and the carry." `:101` → "Multiply the ${pl} digit by ${m}. Then add the carry." "The carry" is the taught word, and it works for 0, 1 or more.

**E1-07 · Minor · Way names put into a sentence: "true for stack it."**
- **Where:** `mbKit.tsx:442` and `:453` (`ways[way].name.toLowerCase()`).
- **Text:** "Why? Pick a reason that is true for stack it." / "…true for break apart." / "That is not true for written steps."
- **Breaks:** grade-3.md Grammar (a command used as a noun).
- **Rewrite:** give each Way a `phrase` field: "the box way", "the written steps", "the break-apart way", "the stack way". For example: "Pick a reason that is true for the stack way."

**E1-08 · Minor · "I add whole parts"**
- **Where:** `units/BreakApartThreeDigit.tsx:103` and `units/StackIt.tsx:143`.
- **Text:** "I add whole parts: 400, 80 and 24." The voice says "whole", which sounds the same as "hole" (traps §2), and a "whole part" is unclear.
- **Rewrite:** "I add 3 parts: 400, 80 and 24." / "I add 2 parts: 240 and 42."

**E1-09 · Minor · Passive voice (grade 3: not yet)**
- **Where and rewrites:**
  - `units/StackIt.tsx:69` showText "The 3 was left out." and `:70` praise "Right! The 3 we carried was left out." → "Right! The answer left out the 3 we carried."
  - `units/BreakApartTwoDigit.tsx:267` hint "Is there a carry? Was it added?" → "Is there a carry? Did ${who} add it?"
  - `units/BreakApartTwoDigit.tsx:268` "…forgot to add the 2 tens carried from the ones." → "…forgot to add the carry: 2 tens."
  - `units/InYourHead.tsx:191` "Was the rest kept and added?" → "Did ${who} keep the rest and add it?"
  - `units/InYourHead.tsx:63` why "The 8 is written. Keep the tens." → "You wrote the 8. Keep the tens."
  - `units/StackIt.tsx:140` "47 × 6, broken apart: 40 and 7." → "47 × 6 with the box. 47 = 40 + 7."
- **Breaks:** grade-3.md Grammar "Not yet: passive voice"; traps §6.

**E1-10 · Minor · Claim checkers' names come from the story pool**
- **Where:**
  - `mbKit.tsx:365` (`NAMES` includes Sam and Ben, who are the fixed checkers in Unit 4 Check Q4 and Unit 5 Check Q2).
  - Practice claims in `BreakApartTwoDigit.tsx:263` and `InYourHead.tsx:186`.
  - Test claims (`claimQ` in all Tests); `aboutRightQ`; the stories (`stories.ts`).
- **How often:** the Module Test has 3 claim questions (forgotCarry3Q, sideBySideQ, aboutRightQ), each with a name from the same 10. About 28% of sittings give two different claim questions the same person (1 − 10·9·8/1000). The rows story can add a 4th name.
- **Breaks:** checklist "One name, one role" and "Checker names have their own list" (MG7 Division E6-66).
- **Rewrite:** add a one-name checker list (for example `CHECKERS = ["Ali"]`, or one fixed name per unit) for every "says … Is ___ right?" and "got ___ for" item. Take Ali, Sam and Ben out of the story `NAMES`.

**E1-11 · Minor · "in their head" with a named child, and "found"**
- **Where:** `units/InYourHead.tsx:209` "`${who} found ${n} × ${m} in their head.`" and `units/BreakApartTwoDigit.tsx:292` "`${who} found ${n} × ${m}.`"
- **Text:** "Ben found 58 × 6 in their head." Grade-3 English learners hear "their" as more than one person, and "found" suggests finding a lost object.
- **Breaks:** traps §7 (pronouns must match the names); traps §1.
- **Rewrite:** "${who} did ${n} × ${m} in one line, with no steps." and "${who} worked out ${n} × ${m}." (or drop the story line: the step already says "${who} says …").

**E1-12 · Minor · "head cloud" is used before it is taught**
- **Where:** `units/InYourHead.tsx:43`, Unit 4 Check Q1 prompt "In your head: 23 × 4. Use the head cloud."
- **Text:** The Watch labels the cloud "In my head" (`mbScenes.tsx:479`) and never says "head cloud".
- **Breaks:** checklist §3 "Untaught words"; vocabulary.md lists "head cloud" as taught.
- **Rewrite:** "In your head: 23 × 4. Type what you keep in the cloud." Optionally add one Watch line at `headFrames` start: "This cloud is your head. Keep the carry here."

**E1-13 · Minor · Unit 5 hints: "in one" with no noun, and rows called groups**
- **Where:**
  - `units/StoriesAboutRight.tsx:168` hint "`Find how many ${st.things} are in one.`" gives "Find how many books are in one." (in one what? The books are on a shelf.)
  - `:170` hint "`${m} groups of ${n}`" in a rows story gives "6 groups of 45" when the story said rows.
  - `diagrams/mbScenes.tsx:536` caption "6 equal groups of 45." is also shown for rows stories.
- **Breaks:** checklist "Story pools carry their preposition"; grade-3.md "A renamed part gets one linking line" (use the story's word).
- **Rewrite:**
  - Store `one: "in one box" | "in one bag" | "in one pack" | "on one shelf" | "in one jar" | "in one row"`, then "Find how many books are on one shelf."
  - Hint 3 for rows: "6 rows of 45. That is 45 × 6." Pass `holder` to the caption: "6 rows of 45."

**E1-14 · Minor · Unit 5 Check Q2 asks a question, then asks for a number**
- **Where:** `units/StoriesAboutRight.tsx:64`.
- **Text:** "Ben got 168 for 48 × 6. Is it about right? Round 48 to the nearest ten: ☐". The student hears a Yes/No question, then has to type a number. "got 168 for" is also an idiom.
- **Breaks:** grade-3.md (one question, asked last); traps §7.
- **Rewrite:** "Ben says 48 × 6 = 168. Check it by rounding. Round 48 to the nearest ten: ☐". The Practice story (`:228`) and `aboutRightQ` (`StoriesAboutRightTest.tsx:31`) could use the same "says" frame as Units 1–4: "${who} says ${n} × ${m} = ${claim}. Is it about right?"

**E1-15 · Minor · "Carry each time." is not true for every problem**
- **Where:** `units/BreakApartThreeDigit.tsx:154` (goal) and `:159` (Key Idea). Unit 2 Practice and Check Q1 have no carry (213 × 3).
- **Rewrite:** Key Idea: "Multiply the ones, then the tens, then the hundreds. Carry to the next place when you can. Then combine." Goal: "Multiply a 3-digit number by a 1-digit number."

**E1-16 · Minor · The Stage B lock note names "kinds" the student can't see**
- **Where:** `MG7_MultiplyByOneDigitLab.tsx:362`. Screenshot: `screenshots/u3_prac0.png`.
- **Text:** "**Carry in your head** opens when you solve each **Carry written** kind 2 times with no help." The type switch shows only "Carry written". The four kinds inside it (2-digit, 3-digit, 0 in the middle, 4-digit) are never named.
- **Rewrite:** "**Carry in your head** opens when you solve **Carry written** problems with no help: 2 of each size." Or name them: "…2-digit, 3-digit, 4-digit, and a 0 in the middle, 2 times each."

**E1-17 · Minor · Unit 1 Check Q3 prints its own answer, and one odd reason**
- **Where:** `units/BreakApartTwoDigit.tsx:98` and `:125`.
- **Text:**
  - "38 × 5 with the box. Break 38 apart: **30 and 8**. 38 × 5 = 30 × 5 + ☐ × 5". The answer is 8.
  - The reason for 180 is "Add the 40 again: 150 + 40." The student never added 40 once, so "again" makes no sense.
- **Breaks:** checklist "Giveaways".
- **Rewrite:**
  - "38 × 5 with the box. Break 38 apart. 38 × 5 = 30 × 5 + ☐ × 5". (The picture still shows the 8; see Out of my lane.)
  - Reason for 180: "150 + 40. Count on 4 tens from 150."

**E1-18 · Minor · "the place before" (Stage B hint)**
- **Where:** `checks.tsx:197` and `:264`.
- **Text:** "Add the carry from the place before." "Before" in the order you work means to the right, but on the page it reads as to the left.
- **Rewrite:** "Add the carry from the place on its right."

**E1-19 · Minor · An equation used as the end of a sentence**
- **Where:** `units/StackIt.tsx:68`.
- **Text:** "The tens are 0 × 5 = 0, plus the 3 we carried."
- **Breaks:** checklist "Equations in sentences".
- **Rewrite:** "Look at the ones: 6 × 5 = 30. Carry the 3. Tens: 0 × 5 = 0. Then add the 3 we carried."

**E1-20 · Polish · "Each digit tells how many of its place."**
- **Where:** `mbKit.tsx:75`.
- **Rewrite:** "Read the digits of ${n}. Each digit tells how many hundreds, tens or ones." (For 2 digits: "how many tens or ones".)

**E1-21 · Polish · With no carry, the line note and the mat caption disagree**
- **Where:** `mbKit.tsx:122` against `mbScenes.tsx:339` and `:125`.
- **Text:** With no carry, the written line's note says "The tens are the carry." (0 tens), while the picture above says "No carry." Both are true, but the student gets two messages.
- **Rewrite:** make the mat say what the line says: "9 ones = 0 tens + 9 ones. 0 tens is the carry." Or leave it, and keep the line note as is.

**E1-22 · Polish · "Stack it." over a problem that is already stacked (Tests)**
- **Where:** `mbTest.tsx:50`.
- **Rewrite:** "${n} × ${m}, stacked. Write the answer."

**E1-23 · Polish · A sentence fragment in the Unit 3 Watch**
- **Where:** `diagrams/mbScenes.tsx:446`.
- **Text:** "The same 2 tens we carried with the blocks."
- **Rewrite:** "They are the same 2 tens we carried with the blocks."

**E1-24 · Polish · "got 168 for 48 × 6" in the Unit 5 Watch, Practice and Test**
- **Where:** `units/StoriesAboutRight.tsx:228`, `units/StoriesAboutRightTest.tsx:31`.
- **Rewrite:** "${who} says ${n} × ${m} = ${claim}. Is it about right?" This also matches E1-14.

### Checked and fine (no finding)

- **Singular and plural in the written-steps lines.** Break apart, Multiply, Add the carry, Rewrite and Combine are all right at 0, 1 and 2 or more, next to a blank and in filled text, for every n from 11 to 999 and every m from 2 to 9. Examples: "103 = ☐ hundred + ☐ tens + ☐ ones" and "21 ones = 2 tens + 1 one".
- **Unit 1 Practice "Add the carry … = ☐ tens".** The answer is always 3 or more, so the plural is right.
- **No grade references** anywhere in student text.
- **No printed computation in a story question.** Every story asks "How many ___ in all?"; the multiplication appears only in a hint after a miss.
- **No fraction** in the lab.
- **One-line rule.** The lines and notes stay on one row at 820 px (`u2_prac0.png`).
- **"Carry".** It is used the same way in all 5 units. Unit 4 says "keep", tied to the cloud ("Keep the carry in your head").
- **Blank wording.** A blank is ☐ ("blank"), and no line says "the box" for a blank. "The box" always means the area model.
- **"Right!" for a right No** in every claim Check.

## 4. What's working well

- **Short sentences.** The median longest sentence is 4–6 words, and nothing in the lab is over 15.
- **The written-steps template is easy to listen to.** Every step name is a short command ("Step 3. Multiply the tens."), and the Watch uses the same words in the same order.
- **Few new words.** Every new word ("carry", "rewrite", "combine", "stack", "in your head") is said in the Watch first, with a moving picture.
- **The word problems fit grade 3.** They use equal groups and rows only, unknown product, question last, the same "How many ___ in all?" frame every time, and no computation printed in the question.
- **Wrong-answer reasons don't give away the answer.** "Multiply. Do not add." / "Add the parts. Do not write them side by side." / "That is Ali's answer. Add the carry."

## 5. Out of my lane (for the curriculum checker)

- `StoriesAboutRight.tsx:214`: the line "That is close to ${est}." is always shown. The about-right rule (`mbLogic.ts:199`) calls 149 × 6 = 894 "about right" against 600, so a student is told 894 is "close to" 600.
- Unit 1 Check Q3 (`BreakApartTwoDigit.tsx:101`): the box picture shows "30 | 8" on top, so the first blank is copied from the picture.
- Unit 4 writes its facts as m × d ("6 × 8"), while Units 1–3 write d × m ("8 × 6"). This is build decision 6; the curriculum checker should confirm it is meant.
- Screenshot `u2_prac0.png` (103 × 4) shows the Step 2 note "The tens are the carry." under a 1-ten carry. The current code (`mbKit.tsx:122`) would say "The ten is the carry." The screenshot is probably older than the code; check it once in the browser.

## 6. Guideline gaps (proposed; not edited)

- **checklist.md → "Generated plurals and prepositions"**, add: "A place-word helper (placeW, tensW) must be used for **every** place, not only tens: check each `${n} ${placeName}` template at the value 1 for ones, tens, hundreds and thousands, and in picture captions as well as hints (from MG7 Multiplying Bigger Numbers E1-01/02/03, 2026-12-11; all grades)."
- **checklist.md, new row "Digit names in multi-digit work"**: "When a place's total is 2 digits (36 tens), never call the digit you write by a place name ('write the tens digit'); say 'one digit' / 'the last digit' and 'the rest'. Step name and hint use the same words (from MG7 Multiplying Bigger Numbers E1-04, 2026-12-11; grades 3–5)."

## 7. What I could not check

- I did not hear the real iOS voice. Spoken text was checked by reading the strings and against `mathSpeech.ts` rules (×, ☐ and "+" between words).
- I did not run a live browser harness. Generated text was checked from the templates plus a scratch script over every 3-digit n × m from 2 to 9 (`chk.js` in the session scratchpad). Practice wrap-up star wording is in the shared engine, which I did not re-check.
- No real students.
