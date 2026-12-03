# MG5 Even/Odd & Arrays: English check, round 2 (2026-12-03)

- **Lab:** MG5 Even/Odd & Arrays (`MG5/MG5_EvenOddAndArraysLab.tsx` + `MG5/EvenOddAndArraysLab/`). The Place Value lab in the same folder was not looked at.
- **Round:** 2 (re-review). Inputs: `round-1-english.md`, `round-1-merged.md` ([away] items treated as approved), `round-1-fixes.md`.
- **Grade assessed:** 2nd (`grade-2.md`). Text a student reads alone was also checked against 1st (`grade-1.md`).
- **Audience:** 2nd graders seeing this for the first time, plus older students who are behind. They work alone on an iPad with read-aloud on.
- **Script:** `node scripts/english-check.cjs --grade 2 <shell> <lab folder> --all` found 355 strings and flagged 96. Over the 12-word limit: task text 0 of 146, after-answer text 0 of 19, screen text 0 of 25, other 1 of 165 (the one "other" is a CSS string, not student text). No later-grade words. Most flags are taught words (*pair*, *left over*, *in all*) and short "That is how many …" lines, which are fine.
- **Generated text:** I read every template at the smallest and largest values, and every Explore control at its lowest value. I didn't run the generators myself. The fixer's brute-force run (72,500 Practice problems, 4,000 runs of each Unit Test, 5,000 Module Test runs) found no "1 pairs/rows/counters" slips and no 2s–5s text without a spoken word.

## 0. Status of the round-1 English fixes

37 English items marked Fix, plus 1 out-of-lane item marked Fix (the Unit 1 Test prompt). E1-06 was Skip.

**Totals:** Fixed 34 · Partly fixed 1 · Fixed, but caused a new problem 3 · **Not fixed 0**.

| ID | Status | What I checked |
|---|---|---|
| E1-01 "2s/5s" voice | **Partly** | The `Ns` span ("4s" on screen, "fours" to the voice) is used in every Check, Practice and key line that shows 2s–5s. Frame captions have `speak` overrides on the first count, and later counts speak only the new number. **Gap:** the Unit 1 tab label "Skip count by 2s" (`DeterminingOddAndEven.tsx:276`) is a plain string inside a `data-readaloud-part` Segmented, so Read all may say "two s". The fixer already listed this (Noticed 4). It closes with the shared `mathSpeech.ts` 1s–9s map. Until then, leave it. It's Minor and only heard through Read all. |
| E1-02 lone "A" | Fixed | "Picture A / picture B" in U3 Check 3, Practice Turn it and the Tests. The only lone letters left are at the end of a sentence ("A, B or C?") and on buttons. |
| E1-03 vocabulary list | Fixed | Rewritten in the board format. It has unit sections with file:line, the Shell section, "Words this lab avoids on purpose" and Findings, and it matches the code. |
| E1-04 one name ("Skip count by 2s") | Fixed | Tab and captions at `Frames.tsx:372–375`. |
| E1-05 "Tap again" | Fixed | Shell `:456`. |
| E1-06 "Lee" | Skip [away] | Not touched, as decided. |
| E1-07 "1 counters" | Fixed | Stepper min 2; `nWord` at `Frames.tsx:254`. |
| E1-08 "number of counters" | Fixed | `DeterminingOddAndEven.tsx:146`, `:159`. |
| E1-09 passive | Fixed | `:155`, `:169`. |
| E1-10 quote inside | Fixed | `:209`. |
| E1-11 "Every number here is even." | Fixed | `Frames.tsx:377`. |
| E1-12 "Odd stays odd." | Fixed | `:470`. |
| E1-13 "1 pairs." (Test) | Fixed | `DeterminingOddAndEvenTest.tsx:28`, `:66`, `:146`. |
| E1-14 goal | Fixed | `:465`. |
| E1-15 rule, not the answer | Fixed | `:104`, `:134`. |
| E1-16 "A pair is 2." | Fixed | `Frames.tsx:254`, and the Make a pair caption `DeterminingOddAndEven.tsx:302`. |
| E1-17 "1 pair." | Fixed | `Frames.tsx:432`. |
| E1-18 "split into equal addends" | Fixed | Check, twin, Practice and Tests. |
| E1-19 *whole* | Fixed | `EvenNumbersAsEqualAddends.tsx:79`. |
| E1-20 key idea | Fixed | `:649–650`. |
| E1-21 *addend* taught | Fixed | `Frames.tsx:467` ("6 and 6 are the numbers we add. They are addends."). |
| E1-22 wrap-up | Fixed | `:576`. |
| E1-23 "Can it split?" | Fixed | `:585`, `:611`, `:659`. |
| E1-24 two short sentences | Fixed | `:41`. |
| E1-25 order | Fixed | `:114`. |
| E1-26 Test "not the same" | Fixed | `EvenNumbersAsEqualAddendsTest.tsx:86`. |
| E1-27 "This is an array." | Fixed | `Frames.tsx:639` (intro), key line `RectangularArraysFindingTotal.tsx:326`. |
| E1-28 "1 rows" | Fixed | Row and column steppers min 2 (U3 and U4); singular words in `arrayAddFrames`. |
| E1-29 three two-part buttons | **Fixed, but caused a new problem** | The Check and Tests now ask two Yes/No questions, which reads much better. New: the Test and Module Test ask "Do they look the same?" with **no picture on screen** (E2-40), and the Check's nudge uses "the two totals you found" (E2-41). |
| E1-30 "The pictures are different." | Fixed | `:591`. |
| E1-31 "How many squares are in …" | Fixed | U3 Check 3, Practice, Test. |
| E1-32 key idea | Fixed | `:617`. |
| E1-33 *equation* taught | **Fixed, but caused a new problem** | Taught in the frame, key line, key idea and goal. New: "3 + 3 + 3 + 3 = 12 is an equation." runs the equation into the verb when spoken (E2-43). |
| E1-34 picture buttons say the answer | Fixed | Practice `ArraysAsEqualAddendEquations.tsx:588–597` and Test `ArraysAsEqualAddendEquationsTest.tsx:65–75` speak only the letter. The MiniArray aria label is "Picture A". The explain line keeps "3 rows of 4". |
| E1-35 two sums | Fixed | `:145`. |
| E1-36 "Each 4 is a row." | Fixed | `Frames.tsx:772`, Look here `:59`. |
| E1-37 order | Fixed | `:251`. |
| E1-38 possessive | Fixed | Test `:108`. |
| Out-of-lane: U1 Test "13 is odd" in the prompt | **Fixed, but caused a new problem** | The prompt no longer names odd or even. New: "Sam had 13 counters in pairs and 1 left over." can be read as 13 + 1 (E2-39). |

## 1. Verdict

**Ready on English: no Blockers, no Majors.** All 3 round-1 Majors are fixed. The new text is short and plain: Make a pair, the word-only Practice, the Unit 3 Check 3 Yes/No steps, the equation lines and the spoken 2s–5s. What's left is 6 Minor and 7 Polish findings. The two Minors most worth fixing are on Tests, where there is no help: a Yes/No question about how two pictures "look" with no picture on screen (E2-40), and a Unit 1 story that can be read as 13 + 1 counters (E2-39).

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / Home | Strong (0% over) | Strong | Strong | n/a | Strong | Strong |
| Unit 1 Odd or Even | Strong (0% over) | Strong | Strong | OK (Test story, E2-39) | OK (tab label, E1-01 gap) | Strong |
| Unit 2 Equal Addends | Strong (0% over) | Strong | Strong | Strong | Strong | Strong |
| Unit 3 Arrays: How Many in All? | Strong (0% over) | OK (E2-41, E2-42) | Strong | OK (Test, E2-40) | Strong | OK (Check 3 has 7 steps; each step is short, so the load builds up but no one screen is long) |
| Unit 4 Arrays and Equations | Strong (0% over) | OK (E2-44) | Strong (*equation* taught) | Strong | OK (E2-43) | Strong |
| Module Test | Strong (0% over) | Strong | Strong | OK (E2-39, E2-40 come in from the Unit Tests) | Strong | Strong |

## 3. All findings (new this round)

Counts: **Blocker 0 · Major 0 · Minor 6 · Polish 7** (13 new findings). There is also 1 carried-over gap (E1-01, Partly, Minor; see section 0).

### Unit 1: Odd or Even

**E2-39 · Minor · "Sam had 13 counters in pairs and 1 left over." can be read as 14 counters**
- **Where:** Unit 1 Test `mixedUpQuestion`, `DeterminingOddAndEvenTest.tsx:115` (both forms). It is also in the Module Test.
- **Text:** "Sam had 13 counters in pairs and 1 left over. He mixed them up. Is 13 odd or even now?" (even form: "…in pairs and none left over.")
- **Why:** "13 counters in pairs **and** 1 left over" sounds like 13 in pairs plus 1 more. A careful reader works out that 13 is the total, but a student at the bottom of the range may picture 14. There's no picture and no help on a Test.
- **Breaks:** traps §5 (small words carrying meaning: *and*); checklist §3 "Counts of two groups" (one number shared across two groups).
- **Rewrite:** "Sam put 13 counters in pairs. 1 was left over. He mixed them up. Is 13 odd or even now?" Even form: "Sam put 12 counters in pairs. None were left over. He mixed them up. Is 12 odd or even now?" That's 4 short sentences, fine when read aloud. For 3, use a compound sentence, which grade 2 allows: "Sam put 13 counters in pairs, and 1 was left over."

**E2-49 · Polish · "Now you try. Pick a number. Tap Make a pair."**
- **Where:** `DeterminingOddAndEven.tsx:343`. The control beside it is labeled "Counters".
- **Rewrite:** "Now you try. Pick how many counters. Tap Make a pair."

**E2-50 · Polish · "Mixing them up does not change that."**
- **Where:** Practice wrap-up, mixed-up bucket, `DeterminingOddAndEven.tsx:452`. *that* points back to "n is odd / even" in the sentence before.
- **Rewrite:** " Mixing them up does not change the number." (the same words as the key idea, `:470`).

### Unit 2: Equal Addends

**E2-46 · Polish · "So is 16 even?"**
- **Where:** Check 1 follow-up, `EvenNumbersAsEqualAddends.tsx:105`.
- **Why:** When spoken, "So is 16…" can sound like "16 is too." A question that starts with *So* is also harder for English learners to parse.
- **Rewrite:** "Is 16 even?"

**E2-47 · Polish · "Lee is right. Now you. Here are 10 counters."**
- **Where:** Practice "Is Lee right?" (right case), step 2, `EvenNumbersAsEqualAddends.tsx:510`.
- **Why:** "Now you." is a fragment that English learners may not follow.
- **Rewrite:** "Lee is right. Now you try. Here are 10 counters. 10 = ☐ + ☐."

**E2-48 · Polish · "Pair up 15. How many are left over?" over counters already in pairs**
- **Where:** Practice "Can it split?", word-only form, step 2, `EvenNumbersAsEqualAddends.tsx:599`. Once step 1 is answered, the picture (`pairedFrame`, `:592`) already shows the pairs.
- **Breaks:** checklist §3 "Loaded questions" (don't tell the child to do what the picture has already done; tagged K–1, but it applies here too).
- **Rewrite:** "Look at the pairs. How many are left over?"

### Unit 3: Arrays: How Many in All?

**E2-40 · Minor · Needs a small decision · "Do they look the same?" with no picture**
- **Where:** Unit 3 Test `sameTotalQuestion`, 2nd question, `RectangularArraysFindingTotalTest.tsx:111` (`visual: null`). It is also in the Module Test.
- **Text:** "Picture A is 3 rows of 5. Picture B is 5 rows of 3. Do they look the same?"
- **Why:** The question asks how two pictures look, but none is on screen. The student has to imagine both, and "look the same" is loose (both are grey squares in a rectangle). In the Check the same question had the two arrays in view. A student who knows the idea can still answer wrong because of how this is worded.
- **Breaks:** checklist §3 "Text vs. picture" (the sentence describes a picture that isn't shown).
- **Rewrite, option a (recommended):** show the two grey arrays on this question only (`twoArrays(r, c, c, r)`, as `turnedTotalQuestion` does) and keep the words. The first question ("Do they have the same total?") stays words-only, so the picture doesn't give away the total.
- **Rewrite, option b (no picture):** "Picture A is 3 rows of 5. Picture B is 5 rows of 3. Do they have the same number of rows?" This asks for a fact in the words instead of a look. It is a slightly different question, so the curriculum side should agree.

**E2-41 · Minor · "Look at the two totals you found."**
- **Where:** Check 3, "same total?" step: nudge `RectangularArraysFindingTotal.tsx:233`, wrong-answer line `:234` ("Look again at the two totals you found.").
- **Breaks:** grade-2.md → Grammar, not yet: relative clauses ("the totals [that] you found").
- **Rewrite:** nudge "Look at both totals."; wrong-answer line "Look again at both totals." (a statement, per the checklist's "Retry reasons" rule).

**E2-42 · Minor · "How many in all 4 rows?"**
- **Where:** Check 2, last step, `RectangularArraysFindingTotal.tsx:162`; Practice "Add row by row" `allStep`, `:453` (`How many in all ${rows} rows?`, rows 4–5).
- **Why:** *in all* is the taught phrase for the total. Here *all* is also counting the rows ("all 4 rows"), so the two meanings run together. The steps before it say "How many in 2 rows?" / "How many in 3 rows?".
- **Breaks:** grade-2.md → Watch for ("in all" is an idiom; teach it, use it one way); traps §5.
- **Rewrite:** "Add all 4 rows. How many in all?" (Practice: `` `Add all ${rows} rows. How many in all?` ``). The question stays last.

**E2-51 · Polish · Two names for one move: "Skip count by 4s" (Explore) and "Add 4 for each row" (help)**
- **Where:** Explore key line `RectangularArraysFindingTotal.tsx:326` and frame captions (`Frames.tsx:653`); Practice and Check help through `addEach` (`:43–59`, round-1 C1-11).
- **Why:** A student who watched "Skip count by 4s: 4, 8, 12" hears "Add 4 for each row: 4, 8, 12" as help. Both are right, but english-learners.md asks for one word per idea. Mr. Lee allowed "skip count by 4s" (decision 3), so link the two once instead of dropping one.
- **Rewrite:** Watch key line "This is an array. 3 rows. 4 in each row. Add 4 for each row. Skip count by 4s: 4, 8, 12. 12 in all." (`Ns` on the 4s.)

### Unit 4: Arrays and Equations

**E2-43 · Minor · "3 + 3 + 3 + 3 = 12 is an equation." when spoken**
- **Where:** `arrayAddFrames` eqWord frame `Frames.tsx:677`; Watch key line `ArraysAsEqualAddendEquations.tsx:332`.
- **Spoken:** "3 plus 3 plus 3 plus 3 equals 12 is an equation." The listener hears "equals 12 is", which sounds like the sum is still going.
- **Breaks:** traps §8 (symbols the voice must say); grade-2.md Limits (one idea per sentence).
- **Rewrite:** "This is an equation. 3 + 3 + 3 + 3 = 12. It is a number sentence." Use it for both the frame and the key line. The key idea (`:688`, "An equation is a number sentence, like 3 + 3 + 3 + 3 = 12.") is fine as it is.

**E2-44 · Minor · "How many rows? That is how many addends."**
- **Where:** Practice "Add the rows / columns" count step, `ArraysAsEqualAddendEquations.tsx:470` (new in round 1, C1-10). It appears in the words-only form too, right after the story.
- **Why:** The question comes first, then a statement whose *That* points back to an answer the student hasn't given yet. Read alone, a 2nd grader may take "That is how many addends" as a second question, or as a claim about something on screen.
- **Breaks:** checklist §4 (question last); grade-2.md Limits.
- **Rewrite:** "Each row gives one addend. How many rows?" / "Each column gives one addend. How many columns?" (This matches the Look here line "Each row gives one addend.")

### Several units

**E2-45 · Polish · "That is the pairs / rows / columns."**
- **Where:** U1 Check 2 `DeterminingOddAndEven.tsx:121`, Check 4 `:214`, Practice `:425`; U3 Check 1 `RectangularArraysFindingTotal.tsx:104`, Check 2 `:142`, Check 3 `:207`, `:216`, `:225`, Practice `:414`, Check 4 `:285` ("That is the columns."); U4 Check 3 `ArraysAsEqualAddendEquations.tsx:199`, `:220`.
- **Why:** "is" with a plural, and the student typed a number, not "the rows". Other lines in the lab already say it the clear way ("That is how many counters.", "That is how many rows.").
- **Rule + examples:** write "That is how many ___." every time. "That is how many pairs. How many have no partner?" / "That is how many rows. How many squares?" / "That is how many rows. Count one row."

## 4. What's working well

- **Make a pair** is just right for the ear: "6 counters. A pair is 2." → "Pairs: 1." → … → "Pairs: 4. 1 is left over. 9 is odd." Each tap brings one short line, and the button name matches the instruction.
- **The word-only Practice uses the same words as the Test** ("Write 16 as equal addends.", "Can 15 split into equal addends?", "An array has 4 rows. Each row has 5."), so the Test wording isn't new to anyone.
- **The Yes/No steps** ("Do picture A and picture B have the same total?", "…look the same?") replace six phrases that blurred together with two plain questions.
- **The 2s–5s voice fix is careful:** "4s" stays on screen for reading practice, the voice says "fours", plain strings write the word ("Count the fours."), and help says "skip count" only for 2s and 5s.
- **Picture buttons speak only the letter** everywhere, in the Check, Practice and Tests.
- **No regressions:** 0% over the length limit everywhere, no later-grade words, singular/plural right at every value, and help lines still point at the picture without giving the answer.

## 5. Out of my lane (for the curriculum checker)

- U1 Check 2 and Check 4, and every U1 Test picture, still use rows of 5, while Practice now uses two lined-up rows (fixer's Noticed 3).
- U1 Test `mixedUpQuestion`: the prompt now states "1 left over", so the item checks the rule (left over → odd) more than "mixing doesn't change it". That may be what's wanted; it's a curriculum call.
- U3 Check 3 is 7 steps in one question. Each step is short, but check that the right column fits at iPad width (fixer's Noticed 2).
- U3 Test `wordsTotalQuestion` hint "Add a row for each row." (`RectangularArraysFindingTotalTest.tsx:82`) makes no sense, but Test hints are never shown (Skip from round 1). Fix it if Tests ever get hints.

## 6. Guideline gaps (proposed text; I did not edit these files)

- **`checklist.md` §3 "Text vs. picture":** add "A question about how something looks ('Do they look the same?') needs the picture on screen. With no picture, ask about a fact the words give (from MG5 Even/Odd, 2026-12-03; all grades)."
- **`math-language-traps.md` §8:** add "When an equation is the subject of a sentence ('3 + 3 = 6 is an equation'), the voice runs it into the verb ('equals 6 is'). Put the equation in its own sentence: 'This is an equation. 3 + 3 = 6.' (from MG5 Even/Odd, 2026-12-03; all grades)."
- **`grade-2.md` → Watch for, "in all":** add "Don't use *all* as a quantifier in the same question as *in all* ('How many in all 4 rows?'). Write 'Add all 4 rows. How many in all?' (from MG5 Even/Odd, 2026-12-03; K–3)."
- The 4 round-1 proposals (2s/5s voice map, picture-button letter only, "Picture A", grade-2 *addend/equation*) are still waiting for Stage 6.

## 7. What I could not check

- **Real iPad speech:** how the voice says "pair" vs "pear", the lone letters on buttons, "Pairs: 3." after each fast tap on Make a pair (does a new tap cut off the line before it?), and whether Read all reads the carousel tab "Skip count by 2s" as "two s".
- **The running app** (login is required): how the 7-step Unit 3 Check 3 looks at iPad width, and the order the voice reads the right column.
- **The generators were not run by me.** I read templates at their extremes and relied on the fixer's brute-force run for plurals and the 2s–5s spoken words.
- **Real students.**
