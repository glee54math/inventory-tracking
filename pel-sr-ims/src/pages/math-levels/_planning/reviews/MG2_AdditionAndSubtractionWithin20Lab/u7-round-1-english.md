# MG2 Addition and Subtraction Within 20: Unit 7 English review, round 1

- **Lab:** MG2 Addition and Subtraction Within 20. **Scope:** Unit 7 only, "Adding Ones to a Number" (moved here unchanged from Place Value to 120 on 2026-11-28).
- **Round:** 1 (fresh review of this unit in its new lab). **Date:** 2026-11-29.
- **Grade assessed:** 1st (K–1 early-learner band: K and 1st graders seeing it for the first time plus 2nd graders who are behind; alone on an iPad; read aloud). Text a child might read alone is held to **grade-K.md** limits.
- **Files:** `units/AddingTwoDigitOneDigit.tsx`, `units/AddingTwoDigitOneDigitTest.tsx`, the 5 Unit 7 items in `units/ModuleTest.tsx`, `units/placeValueWords.ts`, `diagrams/BaseTenBlocks.tsx`, and the shell home line (`MG2_AdditionAndSubtractionWithin20Lab.tsx:89`) plus the shell lines that print the unit title (`:359`, `:367`).
- **Earlier labs used for untaught-word checks:** MK1–MK4, MG1 Place Value to 120 (`LAB_NEEDS` confirms MG2 needs MG1), and Units 1–6 of this lab.
- **Already decided, not re-raised:** MG1 E1-32 (one phrase "make a new ten"; no regroup/bundle/carry), E1-13 (title "Adding Ones to a Number"), E1-34 / C2-31 (two-box sentence item "8 + 5 = ☐ ones."), E2-42 ("10 of the ones make a new ten"), E3-50 (the "why" choices say "There are N ones", not "The ones make N"); MG2 round-1 E1-32 (hero "Count on, make ten, solve stories, and learn what = means."); ☐ spoken "blank" (user decision).

## Method

- `node scripts/english-check.cjs --grade 1` on the four Unit 7 files: 58 strings, **0 flagged**, 0% over the 10-word limit (median longest sentence 4–7 words).
- **Real values:** I copied every Practice and Explore template into a scratch script and printed all 720 start/add pairs (10–89 + 1–9) for every line: ones prompt, both Show me forms, total Show me, new-ten hint and Show me, and both Explore feedback lines. I read the Test generators at their smallest and largest values. Plurals are right everywhere ("1 one", "1 ten", "There is 1 one"). There are no "1 ones" or "1 tens" slips.
- **Voice:** I read the code paths in `mathSpeech.ts`. "34 + 5 = ?" is spoken "34 plus 5 equals what number". ☐ is spoken "blank". SVG text inside `BaseTenBlocks` is never read (`reading.ts:65`). Test and Practice choices are read with the prompt (`UnitTest.tsx:150`, `StepProblem.tsx:463`).

---

## 1. Verdict

**Ready, with small wording fixes. No Blockers, no Majors.** The unit already went through three English rounds in Place Value to 120, and it shows. Every sentence is short, the words are the ones MG1 taught (*stick, cube, tens, ones, make a new ten*), and the generated grammar is clean at every value. The main issue is that **the "when do you make a new ten?" cutoff is said three ways** ("more than 9", "9 or less", "10 or more"). Two smaller ones: a Test "why" item whose wrong choices are true statements, and Practice help that says "the ones" twice with two meanings.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| U7 Explore + CFU | Strong (0%) | Strong | OK (cutoff said 3 ways: E1-01) | n/a | OK (Look here "Tap Add": E1-02) | Strong |
| U7 Practice | Strong (0%) | Strong | OK ("ones" twice: E1-05) | n/a | OK (Show me doesn't say the numbers: E1-04) | Strong |
| U7 Test | Strong (0%) | Strong | OK | n/a (no stories) | Strong | OK (why item: E1-06) |
| Module Test (U7 items) | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Shell (U7 lines) | OK | OK | Weak ("mastered": E1-07) | n/a | Strong | Strong |

## 3. Findings

**Counts:** Blocker 0 · Major 0 · Minor 6 · Polish 5.

### Unit 7 Explore and CFU

**E1-01 · Minor · The cutoff for a new ten is said three ways**
- **Where:** Explore feedback `AddingTwoDigitOneDigit.tsx:273`: "7 and 5 make 12 ones. **That is more than 9.** Make a new ten." / "**The ones are 9 or less.** The tens stay the same." Key Idea `:421` and three Test hints (`AddingTwoDigitOneDigitTest.tsx:95, :148, :240`): "**10 or more** ones? Make a new ten."
- At 3 + 7 the line says "3 and 7 make 10 ones. That is more than 9." It's true, but a 1st grader has to turn "more than 9" into "10 or more" to match the Key Idea. "9 or less" is a two-part phrase ("9, or less than 9"). Units 2 and 5 add a fourth form, "Past 10?" (`FluencyFactsWithin20.tsx:349`), which leaves out exactly 10, so Unit 7 must not borrow it.
- **Breaks:** english-learners.md → "Several words for one idea"; README idea 5; grade-K.md Limits (one idea a sentence, for the read-alone level).
- **Rewrite** (keeps "10 or more" from the Key Idea and Test, and links to Unit 2's "make 10" without a new word):
  - Regroup line: `` `${b.ones} and ${add} make ${b.sumOnes} ones. 10 of them make a new ten.` `` (for example, "7 and 5 make 12 ones. 10 of them make a new ten.")
  - No-regroup line: `` `${b.ones} and ${add} make ${b.sumOnes} ones. No new ten this time.` `` (matches the Practice wrap-up `:409`). With 0 ones at the start it reads "0 and 4 make 4 ones. No new ten this time." That's fine. If you want to avoid "0 and", say "4 ones. No new ten this time." when `b.ones === 0`.
  - "The tens stay the same" can stay as a 2nd sentence if wanted. It's MG1's phrase.

**E1-02 · Minor · Look here "Tap Add" names a word that is on two controls, and the button may be gone**
- **Where:** `AddingTwoDigitOneDigit.tsx:54`, `LOOK.ones.say`: "Look here. Tap Add. Count the cubes." (CFU items 1 and 2, 2nd miss).
- "Add" is the label of the **stepper** (`:194`, "Add 5") and the start of the **button** ("Add 5 cubes", `:245`). A child who hears "Tap Add" may tap the stepper's +. If the Explore is past its first stage, the button now reads "Make a new ten" or "Start again", and no "Add" button is on screen.
- **Breaks:** checklist §3 "Text vs. picture" (the voice names something the screen doesn't show); grade-1 Limits (1 action).
- **Rewrite:** "Look here. Watch the new cubes. Count them all." (6 words). The Look-here spot `u7-newten` already holds the picture. See "Out of my lane" for resetting the Explore so the cubes actually come in.

**E1-03 · Polish · Silent picture banner mixes the two names**
- **Where:** `BaseTenBlocks.tsx:297–299`: "10 cubes make a new ten!" (11 px green SVG text, never spoken). The voice says "10 ones make a new ten" (`:282`, `:55`) and "10 cubes make a new stick" (`:130`, `:390`).
- A non-reader can't use it, and a reader sees a third version of the rule.
- **Breaks:** english-learners.md (one phrase per idea); grade-K.md (on-screen text the student must read: none).
- **Rewrite:** "New ten!" (or drop the text and keep the green ring). Keep the two spoken lines as they are: "10 ones make a new ten" is the rule, and "10 cubes make a new stick" narrates the animation. That pairing is the one MG1 taught ("A stick is 1 ten. A cube is 1 one.").

### Unit 7 Practice

**E1-04 · Minor · The total step's Show me says "count on 8 ones" and doesn't say the numbers**
- **Where:** `AddingTwoDigitOneDigit.tsx:364`: `` `Count by tens: ${countTens(b.newTens)}. Then count on ${onesW(b.newOnes)}. ${n} + ${add} = ${b.total}.` `` Real values: "Count by tens: 10, 20, 30, 40. Then count on 3 ones. 38 + 5 = 43." and "Then count on 1 one."
- The CFU's Show it for the same step (`:144`) says "Watch and listen: 10, 20, 30, 40. Then 41, 42, 43." The Practice picture writes 41, 42, 43 on the cubes (`labels.ones: "total"`), but the voice doesn't say them. By ear, "count on 3 ones" sounds like an instruction to count on by 3 rather than the counting itself. "Count on 1 one" is a tongue-twister.
- **Breaks:** english-learners.md ("the same sentence pattern every time"); builder "Show me … written to be heard".
- **Rewrite:** `` `Count by tens: ${countTens(b.newTens)}.${b.newOnes > 0 ? ` Then ${countOn(b.newTens * 10, b.newOnes)}.` : ""} ${n} + ${add} = ${b.total}.` ``, which gives "Count by tens: 10, 20, 30, 40. Then 41, 42, 43. 38 + 5 = 43." (`countOn` is already in the file at `:332`.)

**E1-05 · Minor · "Add the ones to the ones": one word, two meanings**
- **Where:** Practice diagnose `AddingTwoDigitOneDigit.tsx:374` "Add the ones to the ones, not the tens."; Test hint `AddingTwoDigitOneDigitTest.tsx:221` "Add the ones to the ones." (Unit Test Q9).
- The first "ones" means the number being added (5). The second means the ones of 34. A 1st grader who is still sorting out "ones" (grade-1.md Watch for: "Ones" vs. "one") hears the same word twice. The CFU already says it clearly (`:99`): "Add 5 to the ones, not the tens."
- **Breaks:** grade-1.md Watch for ("ones" vs. "one"); traps §1 (*ones* row: don't let *ones* mean two things in a tens-and-ones lab).
- **Rewrite:** diagnose `` `Add ${add} to the ones, not the tens.` `` and Test hint `` `Add ${add} to the ones.` ``

**E1-08 · Polish · "Did you make a new ten?" asks a question the child can't answer**
- **Where:** `AddingTwoDigitOneDigit.tsx:370`, the diagnose for the forgot-the-new-ten answer (33 for 38 + 5).
- It's a yes/no question spoken right before the retry. The CFU says "Don't forget the new ten." for this exact error (`:129`, `:143`), and so does Practice step 2 (`:395`).
- **Breaks:** checklist §3 "Retry reasons" (a statement, not a question; written for KCheck, but the same reasoning applies here); one phrase per error.
- **Rewrite:** "Don't forget the new ten."

**E1-09 · Polish · "Count the cubes: 4." is heard as "count 4 cubes"**
- **Where:** `AddingTwoDigitOneDigit.tsx:354`, ones-step Show me: "Count the cubes: 4. Then 5, 6, 7, 8, 9. That is 9 ones."
- The 4 starting cubes get their numbers at once, so "4" is the last number, not a count to do. The CFU (`:100`, `:115`) uses "Watch and listen: 4. Then 5, 6, 7, 8, 9 …"
- **Rewrite:** `` `Watch and listen: ${ones}. Then ${countOn(ones, add)}. That is ${onesW(b.sumOnes)}.` `` Keep the 0-ones branch as is ("Count the cubes: 1, 2, 3. That is 3 ones.").

### Unit 7 Test (and Module Test)

**E1-06 · Minor · The "why" item's wrong choices are true about other numbers in the problem**
- **Where:** `AddingTwoDigitOneDigitTest.tsx:173–179` (Unit Test Q7; not in the Module Test). Example: "38 + 5. Why do you make a new ten?" with choices "There are 13 ones" / "There are 5 ones" / "There are 3 ones".
- "There are 5 ones" is true of the "+ 5". The student just heard "5 ones" in Practice ("8 ones and 5 ones"). "There are 3 ones" is true of the answer, 43. The code comment says every wrong choice is false, and E3-50 already redraws the case where a choice matches the picture. But by ear, the choices don't say *which* ones they mean. A child who knows the math can reasonably pick "5 ones".
- **Breaks:** checklist §3 "False distractors" (every wrong choice must be false, not just less complete).
- **Rewrite:** tie every choice to "in all" (known from MK2 and Unit 4), and keep "make" out of the choices as E3-50 wanted:
  - Choices: `` `${b.sumOnes} ones in all` `` / `` `${add} ones in all` `` / `` `${b.sumOnes - 10} ones in all` `` (for example, "13 ones in all" / "5 ones in all" / "3 ones in all"). Use "1 one in all" for the singular, which `onesW` already handles.
  - Explain: `` `${b.sumOnes} ones in all. 10 of them make a new ten.` ``
  - Keep the redraws (no sum of exactly 10; no `add === ones`).

No other Test or Module Test text needs a change. The five Module Test items (`noRegroupEasy`, `regroupStandard`, `forgotCarryChoice`, `newTenTyped`, `regroupSentenceProduction`) are the same strings as the Unit Test. They're short, typed or numeric-choice, and spoken cleanly.

### Shell and cross-unit wording

**E1-07 · Minor · The mastery lines say "mastered", and Unit 7's title makes them long**
- **Where:** `MG2_AdditionAndSubtractionWithin20Lab.tsx:359` "You've mastered adding ones to a number. Take the test to finish this unit." and `:367` "🔥 You've mastered adding ones to a number and passed the test." (11 words plus a spoken-silent emoji). This affects every unit, and Unit 7's title is one of the longest.
- *Mastered* is not a 1st-grade word. MG1 already fixed the same lines when it was the MG2 shell (MG1 round 2, E2-41). This shell never got that fix.
- **Breaks:** grade-1.md Math words (general rule) and Limits.
- **Rewrite** (MG1's lines, `MG1_PlaceValueTo120Lab.tsx:351, :358`): "You did it! Now take the test." / "You did it! You passed the test." / "You did it!"

**E1-10 · Polish · Composing a ten has two names across the lab. Keep both, and add one bridge (no rename)**
- Units 2 and 5 say **"make 10"** and **"fill the ten"** for ten-frames ("8 and 2 make 10", "Fill the ten first. Then add the rest."). MG1 Unit 2 says **"Make a ten" / "10 ones make 1 ten"** for sticks. Unit 7 says **"make a new ten" / "10 ones make a new ten"**.
- **Which wording should win:** keep **"make a new ten"** in Unit 7. It's the user-approved replacement for regroup/carry/bundle (grade-1.md → Not yet), and "new" tells the child a stick is *added to* the tens already there. Keep **"make 10 / fill the ten"** in Units 2 and 5, where nothing is added to existing tens. Don't bring "fill the ten" or "Past 10" into Unit 7, and don't bring "a new ten" back into Units 2 and 5.
- **The bridge:** E1-01's regroup line ("7 and 5 make 12 ones. 10 of them make a new ten.") uses Unit 2's "make" sense ("X and Y make 12") right before Unit 7's phrase, so the two units connect without a third phrase. Nothing else to change.
- Also checked: "Add the ones first" (Unit 7) and "Fill the ten first" / "Make 10 first" (Units 2 and 5) use *first* the same way (this step before the next), and the steps agree. "The tens stay the same" matches MG1's "the ones stay the same". "Count by tens" and "count on" are MG1 and Unit 1 words.

**E1-11 · Polish · Vocabulary list: Unit 7 rows to add**
- `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md`, Unit 7 section: add "count the sticks by tens / count on the cubes" (from MG1 *count by tens* and Unit 1 *count on*), "the tens stay the same" (MG1 Unit 4), "Don't forget the new ten", "See the answer" (button), and, after E1-01, replace "more than 9 / 9 or less" with "10 or more (Key Idea) · No new ten this time". Under "Words this lab avoids on purpose", add MG1's Unit 7 rows: *regroup / carry / bundle* → "make a new ten"; *digit / two-digit* → "ones", "tens", title "Adding Ones to a Number"; *sum* → "38 + 5 = ?". The line numbers in the Unit 7 table still match the code.

### Shell home line

"Count on, make ten, solve stories, and learn what = means. Then add ones to a number like 38." The new sentence has 8 words, every word is taught, and "38" matches the CFU's example. **No finding.** The first sentence was decided in round 1 (E1-32).

---

## 4. What's working well

- **Zero script flags and 0% over the limit.** Every prompt follows one of three patterns: "What is 38 + 5?", "8 ones and 5 ones. How many ones?", "10 of the ones make a new ten. How many tens now?"
- **Grammar is right at all 720 value pairs.** "1 one / 1 ten / There is 1 one", and "0 ones" is handled with its own Show me branch.
- **One word per object**, kept from MG1: stick, cube, tens, ones, make a new ten. No regroup, carry, bundle, digit or sum anywhere.
- CFU feedback is short, uses statements, and names the error, not the answer ("Keep the 3 tens too.", "Don't forget the new ten.").
- Wrap-ups are honest and star-free: "38 + 5 = 43. 10 ones made a new ten." / "No new ten this time."
- The Explore "Add 1 cube / Add 5 cubes" button handles the singular (MG1 E2-40 held).

## 5. Out of my lane (for the curriculum checker)

- CFU items 1 and 2 point at the Explore with "Look here", but the Explore stays at whatever stage it was left in. The cubes only come in after "Start again" and "Add N cubes", and the start number isn't the CFU's 34 or 38. Consider having Look here reset the Explore to the start stage.
- Unit 7 never links to Units 2 and 5's make-10 strategy (38 + 2 = 40, then 3 more). That's fine for 1.NBT.4, but a child fresh from Unit 5 may use it and get no picture support for it.
- The Unit Test's "why" item (Q7) is a reasoning choice with pass mark 9/10. That's a high bar for one choice item in K–1 (MG1 left passScore to the user).

## 6. Guideline gaps (proposed; not edited)

- **checklist.md §3, "False distractors" row**, add: "In a *why* item, a wrong choice that names another number from the problem ('There are 5 ones' for the + 5, or '3 ones' from the answer 43) is true of that number. Tie every choice to the same thing ('13 ones in all' / '5 ones in all'). (From MG2 Unit 7, 2026-11-29; all grades.)"
- **grade-1.md → Watch for**, add: "**Say a cutoff one way in a lab.** '10 or more ones', not also 'more than 9' or '9 or less', and not 'past 10', which leaves out 10. (From MG2 Unit 7, 2026-11-29; K–1.)"

## 7. What I could not check

- Real iOS Safari speech. I read `mathSpeech.ts` rules instead.
- I ran the Practice and Explore templates through a JavaScript copy of the templates, not the bundled TSX, so a later code change wouldn't show up here. I read the Test generators by hand at their smallest and largest values.
- Real students.

---

## Lab name (recommendation only; not renamed)

The current title "Addition and Subtraction Within 20" no longer fits, because Unit 7 adds to numbers like 38. It also uses three words the lab never teaches or says to students: *addition*, *subtraction* (the lab says "add" and "take away" throughout) and *within* (a small word that is hard by ear). Suggestions, all made of words taught in MK2 or this lab, said the same way they're written:

1. **"Add and Take Away"** *(recommended)*. 4 words, and both verbs are the lab's own words for the two operations. It fits the hero line ("Count on, make ten, solve stories, … Then add ones to a number like 38") and doesn't promise a number range.
2. **"Adding and Taking Away"**. The same idea in the "-ing" style of the unit titles ("Adding Ones to a Number", "Making Ten").
3. **"Add, Take Away, and Make a Ten"**. It names the lab's big idea, but it's longer, and the ten-frame units say "make 10".
4. **"Adding, Taking Away, and New Tens"**. It names Unit 7 directly, but "new tens" is only clear after Unit 7.

Avoid any title with "to 100" or "two-digit". Taking away stays within 20, and "digit" isn't taught. If the title changes, the rail brand and "← Back to …" (`MG2_AdditionAndSubtractionWithin20Lab.tsx:435, :491`), the `levelSubsections.ts:381` label and `utils/labRenames.ts` change with it.
