# MG5 Even/Odd & Arrays: English check, round 1 (2026-12-03)

- **Lab:** MG5 Even/Odd & Arrays (`MG5/MG5_EvenOddAndArraysLab.tsx` + `MG5/EvenOddAndArraysLab/`)
- **Round:** 1 (full review of all 4 units, their Tests, the Module Test and the shell)
- **Grade assessed:** 2nd (`grade-2.md`). Read-alone text checked against 1st (`grade-1.md`), for behind students and English learners.
- **Audience:** 2nd graders seeing it for the first time plus older students who are behind, alone on an iPad, read-aloud.
- **Earlier labs checked for words:** MG2 Add/Subtract Within 20 → MG1 Place Value to 120 → MK2 → MK1 (`LAB_NEEDS`).
- **Script:** `node scripts/english-check.cjs --grade 2 <shell> <lab folder> --all`: 326 strings, 92 flagged. Task text 0/140 over 12 words; after-answer 0/18; screen 2/23 (two key ideas of 13 words); other 2/145 (Unit 4 goal at 16 words, plus a CSS string that isn't student text). Most flags are taught words (*pair*, *left over*, *in all*) and short "That is how many …" lines, which are fine.
- **Generated text:** I read every template at the smallest and largest values each generator and Explore control can produce (I did not run the generators).

## 1. Verdict

**Not yet. 3 Major findings, no Blockers.** The sentences are short and plain, and a 2nd grader can follow almost all of them. Three problems need fixing first:
1. The voice probably reads "2s / 3s / 4s / 5s" as "two s" in about 30 hints, Show me lines and Check lines.
2. *Equation* is in the Unit 4 title, Practice and 5 Test items, but no Explore line teaches it. The earlier labs say *number sentence*.
3. The spoken labels on the "Which array is it?" picture buttons say the answer's words out loud ("A: 3 rows of 4").

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / Home | Strong (0% over) | Strong | OK | n/a | OK | Strong |
| Unit 1 Odd or Even | Strong (0% over) | OK | Strong | OK | OK | OK |
| Unit 2 Equal Addends | OK (key idea 13 words) | OK | OK | Strong | Strong | OK |
| Unit 3 Arrays: How Many in All? | OK (key idea 13 words) | Strong | OK | Strong | Weak | OK |
| Unit 4 Arrays and Equations | OK (goal 16 words) | Strong | Weak | Strong | Weak | OK |
| Module Test | Strong (0% over) | Strong | Weak (*equation*) | Strong | Weak (picture labels) | Strong |

"Word problems": this lab has no add/subtract story types. Its stories are claims ("Mia says…", "Lee wrote…") and short array descriptions. All have 1–3 sentences with the question last, and none relies on a keyword.

## 3. All findings

Counts: **Blocker 0 · Major 3 · Minor 21 · Polish 14** (38 findings).

### Shell and all units

**E1-01 · Major · "2s / 3s / 4s / 5s" read by the voice**
- **Where:** about 30 places in Check, Practice and Explore key lines. Examples:
  - Unit 3 Check `RectangularArraysFindingTotal.tsx:112` "5, 10. Skip count by 5s.", `:169` "Count again. Skip count by 2s.", `:223` "Skip count by 3s. One column at a time."
  - Unit 3 Practice hint and Show me `:351`, `:352`, `:399`, `:438`, `:439`, `:470`, `:471` ("Skip count by {n}s: …")
  - Unit 3 Watch key line `:263` "Skip count by 4s: 4, 8, 12. 12 in all."
  - Unit 4 Check `ArraysAsEqualAddendEquations.tsx:94` "Skip count by 5s.", `:95` "Add all three 5s.", **`:120` prompt "How many 3s did you add?"**, `:212`, `:213` "Add the 2s.", `:234` "Count the 2s.", `:244`, `:245`
  - Unit 4 Practice `:451`, `:452`, `:457` ("Count the {n}s"), `:472`, `:526`
  - Unit 1 Watch key line `DeterminingOddAndEven.tsx:273` "Count by 2s. …"
- **Spoken:** `mathSpeech.ts` passes "5s" to the voice unchanged; only "10s"–"90s" are mapped (DECADES), because voices say "thirty s". The builder already gave the moving pictures a `speak: "Skip count by fours"` override (`Frames.tsx:321`, `:596`), but the plain text lines above have none. "How many 3s did you add?" is a question the student must answer.
- **Breaks:** traps §8 (symbols and text the voice must say; "30s" → "thirties").
- **Rewrite:** keep "5s" on screen and fix the voice once, in `shared/tts/mathSpeech.ts`. Add `"1s": "ones", "2s": "twos", "3s": "threes", "4s": "fours", "5s": "fives", "6s": "sixes", "7s": "sevens", "8s": "eights", "9s": "nines"` to the same map as DECADES. This only improves other labs. If the fix has to stay inside the lab folder, write the words in the spoken lines instead ("How many threes did you add?", "Skip count by fives.").

**E1-02 · Minor · The letter "A" as a picture's name can be spoken as the word "a"**
- **Where:** Unit 3 Check `RectangularArraysFindingTotal.tsx:144` "How many rows in A?", `:174` "A has 10 too. What is true?"; Practice `:467` story "B is A turned.", `:470` "How many in all in A?", `:473` hint "Count the rows in A. Then in B."; Test `RectangularArraysFindingTotalTest.tsx:64`, `:71` "B is A turned. …", `:95` "A is 2 rows of 5. B is …".
- **Spoken:** `normalizeWord` leaves a single capital letter alone. Many voices read "A has 10 too" as "uh has 10 too" and "B is A turned" as "B is a turned". A listener can't tell which picture is meant. Mid-sentence "in A?" is usually said "ay". **Check this on the iPad first.** If the voice says "ay" every time, skip this finding.
- **Breaks:** traps §2 (homophones the voice can't tell apart).
- **Rewrite:** don't start a sentence with A, and don't put it before a word it could be read as an article for: "Picture A has 10 too. What is true?", "Turn picture A. You get B.", "Picture A is 2 rows of 5. B is 5 rows of 2. What is true?" Or add a voice rule: a lone "A" before "?", ".", "," or "has / is / and / turned" → "ay".

**E1-03 · Minor · The vocabulary list is out of date and not in the board's format**
- **Where:** `_planning/Grade-2/EvenOddAndArraysLab/vocabulary.md`.
- **Problems:**
  - It is one table, with no `## Unit N: Title` sections, no file:line for each word, no `## Shell / all units`, no `## Words this lab avoids on purpose` table, and no `## Findings`. The All Levels "Lab order & vocabulary" board reads those headings.
  - It says *array* and *equation* are taught in Explore, but no Explore line says either word (E1-27, E1-33).
  - It says *addend* means "a number you add", but no line in the lab says that (E1-21).
  - It is missing words students meet: *partner* ("no partner", the Unit 1 and 2 hints), *squares*, *top row / bottom row* (Unit 2), *mix them up*, *total* ("Same total", Unit 3), *build it*, *last digits* (Count by 2s), *count by 2s* vs. *skip count* (E1-04).
- **Breaks:** builder → "Vocabulary list"; checklist §3 "Untaught words".
- **Rewrite:** rewrite the list in MG1's format after this round's fixes. Under "Words this lab avoids on purpose", list *multiply, times, groups of, remainder* → *rows of, left over*.

**E1-04 · Polish · Two names for one idea: "Count by 2s" (Unit 1) and "Skip count by 4s" (Unit 3)**
- **Where:** Unit 1 tab and caption `Frames.tsx:321`, `:324`; Unit 3 and Unit 4 everywhere.
- **Breaks:** english-learners.md (one word per idea).
- **Rewrite:** use "Skip count by 2s" on the Unit 1 tab as well (spoken "Skip count by twos"). Mr. Lee's decision 3 already allows *skip count*.

**E1-05 · Polish · "Click again to clear all stars"**
- **Where:** `MG5_EvenOddAndArraysLab.tsx:456`. The build report says this was changed to "Tap again", but the code still says "Click".
- **Rewrite:** "Tap again to clear all stars" (as in MG2, MG4, MK3 and MK4).

**E1-06 · Polish · Needs the user's decision · The story name "Lee" is the teacher's name**
- **Where:** Unit 2 Check Q2, Practice "Is Lee right?" and Tests; Unit 4 Check Q3, Practice and Tests ("Lee wrote 10 = 4 + 6", "Is Lee right?").
- **Why:** students may hear "Is Lee right?" as being about Mr. Lee. It's harmless and maybe fun, but it is his call.
- **Recommendation:** keep "Lee" if Mr. Lee likes it. Otherwise use "Leo" (easy for the voice, same "he").

### Unit 1: Odd or Even

**E1-07 · Minor · "1 counters." at the lowest Explore value**
- **Where:** Explore "Now you try" stepper (min 1) → `Frames.tsx:220` `` `${n} counters. Pair them up.` ``
- **Breaks:** checklist §3 (generated plurals; Explore lines at every control value).
- **Rewrite:** `` `${n} ${n === 1 ? "counter" : "counters"}. Pair them up.` `` (or start the stepper at 2).

**E1-08 · Minor · "Did the number change?" can be read two ways**
- **Where:** Check Q3 `DeterminingOddAndEven.tsx:143` "Sam had 10 counters in pairs. He mixed them up. Did the number change?"; twin `:156`.
- **Why:** after mixing, the picture shows no pairs. A child who thinks "the number" means the number of pairs answers "Yes" while knowing the math.
- **Rewrite:** "Sam had 10 counters in pairs. He mixed them up. Did the number of counters change?" (twin: "…Did the number of counters change?").

**E1-09 · Minor · Passive voice in the Check's show-it**
- **Where:** `DeterminingOddAndEven.tsx:152`, `:165` "Watch. Mix them up. Nothing is added or taken away. Still 10."
- **Breaks:** grade-2.md → Grammar, not yet: passive voice.
- **Rewrite:** "Watch. Mix them up. We did not add any. We did not take any away. Still 10." This matches the wrong-answer line "Mixing moves them. It does not add or take away."

**E1-10 · Minor · Check Q4 is 4 sentences with a quote inside**
- **Where:** `DeterminingOddAndEven.tsx:205` 'Mia says, "16 is even. It ends in 6." Pair them up. How many are left over?'
- **Spoken:** "Mia says, 16 is even. It ends in 6. Pair them up. How many are left over?" A listener can't hear where Mia stops talking.
- **Breaks:** grade-2.md → Limits (word problem 2–3 sentences).
- **Rewrite:** "Mia says 16 is even because it ends in 6. Pair them up. How many are left over?"

**E1-11 · Minor · "All in pairs. Each one is even."**
- **Where:** Count by 2s tab, `Frames.tsx:326`.
- **Why:** "each one" could mean each pair or each counter. The idea is that each count (2, 4, 6 … 20) is even.
- **Rewrite:** "All in pairs. Every number here is even."

**E1-12 · Minor · Key idea "It stays odd or even."**
- **Where:** `DeterminingOddAndEven.tsx:421` "Mixing them up does not change the number. It stays odd or even."
- **Why:** it can be heard as "it becomes either one."
- **Rewrite:** "Mixing them up does not change the number. Odd stays odd. Even stays even."

**E1-13 · Minor · "1 pairs." in the Test review**
- **Where:** `DeterminingOddAndEvenTest.tsx:28` explain `` `${Math.floor(n / 2)} pairs.` `` (pool 3–10, so n = 3 gives "1 pairs."). The Test review shows this line.
- **Rewrite:** `` `${P} ${P === 1 ? "pair" : "pairs"}.` `` Apply it at `:66` and `:141` too, for safety.

**E1-14 · Polish · Goal "Pair up to 20 counters."**
- **Where:** `DeterminingOddAndEven.tsx:416`.
- **Why:** "pair up" + "up to 20" are run together.
- **Rewrite:** "Pair up the counters. None left over: even. 1 left over: odd."

**E1-15 · Polish · "Odd has 1 left over. Here none are left over."**
- **Where:** `DeterminingOddAndEven.tsx:101`; `:131` "Even has none left over. Here 1 is left over."
- **Rewrite:** "An odd number has 1 left over. Here none are left over." / "An even number has none left over. Here 1 is left over." (This tells the rule, not the answer.)

**E1-16 · Polish · No line says what a pair is**
- **Where:** Explore first caption `Frames.tsx:220` "8 counters. Pair them up."
- **Why:** *pair* is the lab's key word. The voice says it like *pear*, and MG2 avoided it for that reason. Explore relies on the picture alone. The Check nudge "Make pairs of 2" comes later.
- **Rewrite:** "8 counters. A pair is 2. Pair them up."

### Unit 2: Equal Addends

**E1-17 · Minor · "Pair them up. 1 pairs." at the lowest Explore value**
- **Where:** Explore stepper (min 2) → `Frames.tsx:377` `` `Pair them up. ${P} pairs.` ``
- **Rewrite:** `` `Pair them up. ${P} ${P === 1 ? "pair" : "pairs"}.` ``

**E1-18 · Minor · "Can 7 be two equal addends?" (pattern, 6 places)**
- **Where:** Check Q3 `EvenNumbersAsEqualAddends.tsx:203`, twin `:216`; Practice `:528`; Test `EvenNumbersAsEqualAddendsTest.tsx:97`; Test `:112` "Which number can be two equal addends?"; Practice type label "Equal addends?" `:578`.
- **Why:** a number can't "be" addends. It is hard to parse and can be heard as "Can 7 be 2?". The key idea already uses the verb *split* ("An even number splits into equal addends").
- **Rewrite:** "Here are 7 counters. Can 7 split into equal addends?" / "Can 15 split into equal addends?" / "Which number splits into equal addends?"

**E1-19 · Minor · "16 is the whole. Split it into 2 same parts."**
- **Where:** Check wrong-answer line `EvenNumbersAsEqualAddends.tsx:65` (the student typed 16).
- **Why:** *whole* is heard as *hole*. MG2 took it out for that reason (vocab E1-10). "2 same parts" isn't grammatical.
- **Rewrite:** "That is all of them. Count the pairs." This matches Unit 1's "That is how many counters. Count the pairs."

**E1-20 · Minor · Key idea uses a relative clause and a "them" with nothing before it**
- **Where:** `EvenNumbersAsEqualAddends.tsx:568` "Equal addends are two parts that are the same, like 14 = 7 + 7." (13 words; relative clause); `:569` "Pair them up. Split each pair. …"
- **Breaks:** grade-2.md → Grammar, not yet: relative clauses; Limits 12 words.
- **Rewrite:** "7 and 7 are equal addends. They are the same. 14 = 7 + 7." / "Pair up the counters. Split each pair. An even number splits into equal addends. An odd number has 1 left over. It has no equal addends."

**E1-21 · Minor · "addend" is never explained on its own**
- **Where:** Explore `Frames.tsx:412` "They are equal addends." is the first time students hear it. Unit 4 then uses *addend* alone ("Each addend is a row", "One addend for each row", "How many addends do you write?" in the Unit 4 Test `:113`).
- **Why:** *addend* is new in 2nd grade (2.OA.3). Earlier labs said "the parts" or "the numbers you add". The answer to "How many addends do you write?" depends on knowing it.
- **Rewrite:** add one caption before `:412`: "6 and 6 are the numbers we add. They are addends." Then keep "They are equal addends."

**E1-22 · Minor · "5 + 4 are not the same."**
- **Where:** Practice wrap-up `EvenNumbersAsEqualAddends.tsx:547`.
- **Spoken:** "5 plus 4 are not the same", which sounds like it is about the sum.
- **Rewrite:** "{n} is odd. It has no equal addends. {P+1} and {P} are not the same."

**E1-23 · Minor · Two Practice types sound the same**
- **Where:** `EvenNumbersAsEqualAddends.tsx:576` label "Equal addends" and `:578` "Equal addends?". When read aloud, the "?" is the only difference.
- **Rewrite:** rename `:578` to "Can it split?" (it matches E1-18).

**E1-24 · Polish · "Each pair gives one to each part." / "One goes on top, one goes below."**
- **Where:** Check nudge `EvenNumbersAsEqualAddends.tsx:64`; Practice hint `:353`.
- **Rewrite:** "Count the pairs. Split each pair. 1 goes on top. 1 goes below." Use two sentences, not a comma.

**E1-25 · Polish · "Yes! Equal addends: 16 is even."**
- **Where:** `EvenNumbersAsEqualAddends.tsx:100`.
- **Rewrite:** "Yes! 8 and 8 are equal addends. 16 is even."

**E1-26 · Polish · "That is not equal addends."**
- **Where:** Test `EvenNumbersAsEqualAddendsTest.tsx:86` "Lee wrote 12 = 5 + 7. That is not equal addends. Fix it."
- **Rewrite:** "Lee wrote 12 = 5 + 7. 5 and 7 are not the same. Fix it." (use `${h - 1}` and `${h + 1}`).

### Unit 3: Arrays: How Many in All?

**E1-27 · Minor · No Explore line says "array"**
- **Where:** the word is in the title, the key idea ("An array has rows and columns."), "Now you try. Make an array." (`:296`), Practice "Look at the array." (`:336`, `:424`) and Tests ("An array has 3 rows…"). No Watch caption or key line names it (`Frames.tsx:582`, Watch key line `RectangularArraysFindingTotal.tsx:263`).
- **Breaks:** README idea 5 (a math word is taught with a picture and said aloud); checklist §3.
- **Rewrite:** first Watch caption, rows example: "This is an array. 3 rows. 4 in each row." Key line `:263`: "This is an array. 3 rows. 4 in each row. Skip count by 4s: 4, 8, 12. 12 in all."

**E1-28 · Minor · Unit 3 and 4 Explore lines at Rows = 1 or Columns = 1**
- **Where:** steppers min 1 (`RectangularArraysFindingTotal.tsx:299–300`, `ArraysAsEqualAddendEquations.tsx:321–322`) → `Frames.tsx:582` "1 rows. 4 in each row.", `:609` "1 rows of 4. 4 in all.", `:595–596` "Skip count by 1s: 1, 2…" spoken "Skip count by 1. 1." (COUNT_WORDS has no 1).
- **Rewrite:** singular for 1 ("1 row", "1 column", "1 row of 4"). For each = 1, say "Count: 1, 2, 3." (or start both steppers at 2; 2.OA.4 arrays don't need 1-wide).

**E1-29 · Minor · Needs the user's decision · Three two-part answer buttons**
- **Where:** Check Q3 `RectangularArraysFindingTotal.tsx:174–179` "A has 10 too. What is true?" with "Same total. Different picture." / "Different total. Same picture." / "Different total. Different picture." The same buttons are in Test `RectangularArraysFindingTotalTest.tsx:95–97`, with no picture, and in the Module Test.
- **Why:** read aloud, it is six short phrases in a row that blur together. A 2nd grader has to hold all three pairs in mind to pick one.
- **Recommendation:** make it two Yes/No questions, "Do A and B have the same total?" (Yes) and "Do A and B look the same?" (No). Or drop the "Same picture" button, which no student would believe. This changes an approved Check (decision 4), so it is Mr. Lee's call.

**E1-30 · Minor · "B has more rows. A different picture."**
- **Where:** Practice explain `RectangularArraysFindingTotal.tsx:473`.
- **Why:** in a problem whose pictures are named A and B, "A different picture" reads (and may sound) like "Picture A is different".
- **Rewrite:** "{B} has more rows. The pictures are different."

**E1-31 · Polish · "How many in all in B?"**
- **Where:** Check `:165`; Practice `:470`, `:471`; Test `RectangularArraysFindingTotalTest.tsx:64`.
- **Rewrite:** "How many squares are in B?"

**E1-32 · Polish · Key idea "3 rows of 4 and 4 rows of 3: same total, different picture." (13 words)**
- **Where:** `RectangularArraysFindingTotal.tsx:499`.
- **Rewrite:** "3 rows of 4 is 12. 4 rows of 3 is 12. Same total. Different picture." (This matches the Watch key line.)

### Unit 4: Arrays and Equations

**E1-33 · Major · "equation" is used but never taught**
- **Where:**
  - title "Arrays and Equations"
  - goal `ArraysAsEqualAddendEquations.tsx:549` "Write an equation for an array, like 4 rows of 3: 3 + 3 + 3 + 3 = 12." (16 words)
  - Practice story `:383` "Write an equation. Add the rows."
  - Practice prompt `:406` "Write the equation. One addend for each row."
  - Test `ArraysAsEqualAddendEquationsTest.tsx:35`, `:41`, `:101` "Write the equation.", `:122` "Which equation adds the rows?"
  - Module Test (2 of these)
- **Why:** no Watch caption, key line or key idea says the word. MK2 and MG2 avoided it on purpose and used *number sentence* (MG2 vocab: "equation: not yet as a word to read"). grade-2.md doesn't list it as known or new. 2.OA.4 itself says "write an equation", so it is fair to teach here, but it has to be taught first.
- **Breaks:** checklist §3 "Untaught words" (titles and Test items count); README idea 5.
- **Rewrite:**
  - Last frame of the rows example (`Frames.tsx:609`, eq mode), and the Watch key line `:283`: "3 + 3 + 3 + 3 = 12 is an equation. It is a number sentence."
  - Key idea, first line: "An equation is a number sentence, like 3 + 3 + 3 + 3 = 12."
  - Goal: "Write an equation for an array. 4 rows of 3: 3 + 3 + 3 + 3 = 12."
  - Add *equation* to the vocabulary list under Unit 4.

**E1-34 · Major · Spoken labels on the picture buttons give the answer away**
- **Where:**
  - Practice "Build the array" `ArraysAsEqualAddendEquations.tsx:466`
  - Test `ArraysAsEqualAddendEquationsTest.tsx:68` (also in the Module Test)
  - Each button's spoken label is `` `${letter}: ${o.r} rows of ${o.c}` ``. StepProblem uses it as both `data-tts-say` and `aria-label` (`StepProblem.tsx:796–797`).
- **Spoken:** the story says "Each row has 4. The rows make 4 + 4 + 4." The buttons say "A: 3 rows of 4. B: 4 rows of 3. C: 4 rows of 4." The student can match the words "rows of 4" and the count of 4s by ear, without reading the pictures. The Check (Unit 3 Q4, Unit 4 Q4) does this right: its `Choice` wrapper speaks only the letter.
- **Breaks:** checklist §3 "Giveaways"; builder (never put the answer in what the student is told).
- **Rewrite:** make the first element of each option just the letter: `[letter, <picture/>]` (so "A", "B", "C"). Keep "3 rows of 4" only in the review explain after the answer.

**E1-35 · Minor · "5 + 5 + 5 and 3 + 3 + 3 + 3 + 3. Are both for this array?"**
- **Where:** Check Q2 `ArraysAsEqualAddendEquations.tsx:129`.
- **Spoken:** "5 plus 5 plus 5 and 3 plus 3 plus 3 plus 3 plus 3" sounds like one long sum. "Are both for this array" is vague.
- **Rewrite:** "Look at 5 + 5 + 5. Look at 3 + 3 + 3 + 3 + 3. Do both match this array?"

**E1-36 · Polish · "Each addend is a row" vs. "The addend is how many are in one row"**
- **Where:** Build tab `Frames.tsx:682` and Look here `ArraysAsEqualAddendEquations.tsx:58` "Each addend is a row."; key idea `:553` "The addend is how many are in one row."
- **Why:** these are two meanings for one word in one unit.
- **Rewrite:** Build tab: "Build it. Each 4 is a row." Look here: "Look here. Each 4 is a row." The Unit 4 Test hint at `:79` ("Each addend is one row.") isn't shown, so leave it.

**E1-37 · Polish · "Each row has 2. 2 + 2 + 2 + 2. Which array is it?"**
- **Where:** Check Q4 `ArraysAsEqualAddendEquations.tsx:225`.
- **Rewrite:** "Each row has 2. Which array shows 2 + 2 + 2 + 2? A, B or C?"

**E1-38 · Polish · "An array's rows make 4 + 4 + 4."**
- **Where:** Test `ArraysAsEqualAddendEquationsTest.tsx:107`.
- **Rewrite:** "The rows of an array make 4 + 4 + 4. How many in all?"

## 4. What's working well

- **Short, plain sentences everywhere.** No task or after-answer sentence is over 12 words. The median longest sentence is 5 words in prompts and 4 in feedback. No *if*, no relative clauses in tasks, no negative questions.
- **One pattern, used every time:** "Pair them up. How many pairs? How many are left over? Is n odd or even?" That suits English learners. Wrong-answer lines name the mistake without giving the answer ("That is how many counters. Count the pairs.").
- **Taught words stay consistent:** *left over*, *in all*, *rows of*, *first part / second part*. The colored words match the picture (blue rows / top, orange columns / bottom, violet answer and left-over).
- **"Pair" sounds like "pear",** but here it is always said over a picture of two counters in an outline, and there is no fruit anywhere in the lab, so the meaning is clear.
- **Count by 2s keeps pairing as the reason** ("Not sure? Pair them up."), as Mr. Lee decided.
- **Names (Sam, Mia, Lee, Ana) are easy to decode,** and the pronouns match every time.
- **The Check's picture choices speak only the letter** (`Choice` wrapper). Practice and the Test should copy this (E1-34).
- **No `->`, no bare signs in sentences, no slashes in student text.** "☐" reads as "blank", which is approved.

## 5. Out of my lane (for the curriculum checker)

- Unit 1 Test `mixedUpQuestion` (`DeterminingOddAndEvenTest.tsx:115`) states "13 is odd" and then asks "Is 13 odd or even now?" A student can copy the word from the prompt.
- Unit 1 Check Q3 twin: the first picture (`mixUpFrames(7)` frame 0) shows 7 in pairs with the left-over counter ringed, before the follow-up asks "Is 7 odd or even now?"
- Unit 3 Check Q3 "A has 10 too." tells the student the totals match before the question asks about totals.
- Unit 2 Check, "Type the second part." nudge "The parts are the same." (`:73`) is almost the answer, since the first part was just typed.
- Test hints are never shown (`UnitTest.tsx` has no hint path), so the Test hints that point at a missing picture ("Split each pair.", "Pair them up.", "Add a row for each row." at `RectangularArraysFindingTotalTest.tsx:78`) can't help or hurt. If Tests are ever given hints, rewrite those first.

## 6. Guideline gaps (proposed text; I did not edit these files)

- **`math-language-traps.md` §8**, after the "30s" line: "Count-by words: '2s', '5s' are read 'two s' by some voices. Keep '2s' on screen; the voice must say 'twos', 'fives' (`mathSpeech.ts` maps 1s–9s), or write the word in spoken-only text (from MG5 Even/Odd, 2026-12-03; all grades)."
- **`checklist.md` §3 Giveaways:** "A picture button's spoken label (the first string in `pictureChoice`, read as `data-tts-say`) must name only the letter or a neutral word, never the picture in the question's words ('A: 3 rows of 4' when the story says 'rows of 4') (from MG5 Even/Odd, 2026-12-03; all grades)."
- **`math-language-traps.md` §2:** "A capital letter used as a name (picture A, array A) can be spoken as the article *a*. Don't start a sentence with it ('A has 10 too'); write 'Picture A has 10 too' (from MG5 Even/Odd, 2026-12-03; all grades; verify on iPad)."
- **`grade-2.md` → Math words, New in 2nd:** add "addend, equal addends (2.OA.3), and *equation* (2.OA.4: 'write an equation'). Earlier labs say *number sentence*; link them once: 'An equation is a number sentence.'" Grade-2 scope, from MG5 Even/Odd.

## 7. What I could not check

- **Real iPad speech:** how the iOS voice says "5s" (E1-01) and a lone "A" (E1-02), and whether KCheck and StepProblem auto-read the picture buttons' labels on their own or only with Read all (E1-34 is a giveaway either way, through the speaker button and VoiceOver).
- **The running app** (login-gated): screen load at real layout, the order the voice reads a Check's question and buttons, and timing.
- **The generators were not run.** I read every template at its smallest and largest values and at every Explore control's lowest value instead. The build's brute-force run checked for errors, not grammar.
- **Real students.**
