# MG8 Factors, Multiples & Patterns: English review, round 3 (final round, re-review)

- **Lab:** MG8 Factors, Multiples & Patterns (`FactorsMultiplesAndPatternsLab`)
- **Round:** 3. I re-checked the round 2 fixes (`round-2-merged.md`, `round-2-fixes.md`) and then did a fresh full pass. **Date:** 2026-12-13
- **Grade assessed:** 4 (`grade-4.md`). Text a student reads alone was also held to `grade-3.md`. Read-aloud is on, so spoken text counts too.
- **Kept on purpose (Mr. Lee's decisions, not flagged):**
  - "left over" and R (2B);
  - "the other factor" in Units 2–3, and "partner" for dots only (Q2);
  - the prime definition "A prime has just one factor pair: 1 and itself. They are different numbers." (Q3);
  - "You've reached the other half." (6A);
  - every answer in `mockup/answers.json`;
  - the lead's decisions made while Mr. Lee was away (`round-2-fixes.md`, "Decided").
- **Not reviewed:** `units/*Old.tsx`, `units/cfu.tsx`, `diagrams/FactorRainbow.tsx`.
- **Script:** I ran `node scripts/english-check.cjs --grade 4` on the shell and every listed lab file.
  - It found 634 strings. 0 sentences are over 18 words; the median longest sentence is 6–7 words.
  - It flagged 42. Of those, 32 are "left over" (kept, 2B). 3 are short "If not, …" lines (fine at grade 4). 5 are plural false positives ("1 and N"). 2 are "not a factor" choices (fine).
- **Real values:** a scratch esbuild bundle ran every Practice kind 400 times and printed every title, story, prompt, hint, explain, Show me, choice and diagnose. I read the 846 templates that remained after replacing the numbers. I also listed every sieve window step by step (what is crossed out, and what is left to cross out).
- **Voice:** I ran `speakableText()` on every new string that has a sign (✓ ✗ 🛑, ÷, ☐, R, "·", quotes, "3s").

## 0. Status of the round 2 English fixes

| ID | Sev (R2) | Status | Note |
|---|---|---|---|
| E2-01 | Blocker | **Fixed** | The Test and the Practice board both say: "Find every factor pair of 60. Go in order. Tap check ✓, cross ✗ or stop 🛑. Type the other factor only on a check ✓ line. After stop 🛑, leave the lines empty." It is heard as "Tap check, cross or stop. … After stop, leave the lines empty." The lines past the stop take empty or 🛑, and a tapped sign can be cleared. The new Practice board's Show me and named feedback added new problems: E3-02 and E3-03. |
| E2-02 | Major | Fixed | Step 1's explain is now "Yes! That one is true." Step 2 asks about the other factor ("63 is a ☐ of 7."). One analogy is left (see Out of my lane). |
| E2-03 | Major | Fixed | "Keep 2. Cross out the other multiples of 2. 1 is already crossed out." Windows from 11 up keep "Cross out the multiples of 3." This matches the Watch ("Circle 2. Cross out the other multiples of 2."). Two older sieve lines don't fit the new words (E3-04, E3-05). |
| E2-04 | Minor | Fixed | "10 groups of 8 is 80. What is left over? The remainder goes after R." |
| E2-05 | Minor | Fixed | "There are no ones to share." / "1 ten and 4 ones make 14 ones." / "2 tens and 1 one make 21 ones." No "0 ÷" and no "1 ones" in any draw. |
| E2-06 | Minor | Fixed | "Then take away 1 group of 4." / "Then add 2 more groups of 4." |
| E2-07 | Minor | Fixed | "A prime has just one factor pair: 1 and itself. They are different numbers. Now look at 1 = 1 × 1." |
| E2-08 | Minor | Fixed | "3 is odd, so adding 3 switches odd and even each time." |
| E2-09 | Minor | Fixed | "Look at the ones: 6 and 3. Is the sum odd or even?" / "even + odd = odd. So 16 + 23 is odd." |
| E2-10 | Minor | Fixed | "Stage 1 has 4 tiles. Each stage adds 3 tiles. How many tiles are in Stages 2, 3 and 4?" |
| E2-11 | Minor | Fixed | Both Look here lines use the whole definition. "3 is a factor of 51. One factor besides 1 and 51 is enough. 51 is composite." |
| E2-12 | Minor | Fixed | The hint gives both facts in the Watch's words. |
| E2-13 | Minor | Fixed | Each claim has its own hint. The story is "Ben talks about primes." |
| E2-14 | Polish | Fixed | "1 is already crossed out." |
| E2-15 | Polish | Fixed | The stories that only repeated the prompt are now "" or "Multiples of 7." |
| E2-16 | Polish | Fixed | The printed and spoken lines match. |
| E2-17 | Polish | Fixed | "1 is not composite either." / "… is past the number you check." |
| E2-18 | Polish | Fixed | "Skip count past 18: 21. What comes next?" and the two "Keep adding" lines. |
| E2-19 | Polish | Fixed | "The numbers that are not crossed out are prime: …" |
| E2-20 | Polish | Fixed | "Every pair after 6 × 6 turns around: 9 × 4 is 4 × 9. We found it already." |

**Totals:** 20 Fixed · 0 Not fixed · 0 caused a new problem in the text they changed. (The new Practice whole board, from C2-01, brought E3-02 and E3-03.)

I also read the new student text from the curriculum fixes. These read well:
- C2-03, past the times table: the groups sentence at 1 and at 2 to 6.
- C2-04: "57 = 3 × ☐" with the share-by-place hint.
- C2-07: the between line with blanks only. One gap is left (E3-06).
- C2-09 and C2-12: the decide captions "3 is a factor. 51 is composite." and "The next number to try, times itself, is past 53. No factor before the stop. 53 is prime."
- C2-10: "Try 1, 2, 3 and so on, in order." and "Look for a factor besides 1 and 53."
- C2-13: "How many 3s?", heard as "How many threes?".
- The Module follow-up "1 is not composite. Which is the smallest composite? ☐" (see E3-08).

## 1. Verdict

**Ready on English.** There are no Blocker or Major findings. All 20 round 2 items are fixed.

The four places you asked about read well:
- the new whole-list prompt (5 short sentences, signs spoken as words);
- the Practice whole board;
- the sieve's "Keep 2. Cross out the other multiples of 2.";
- the reworked "Which is true?" sentences.

What is left is 6 Minor and 5 Polish items. The most useful:
- **E3-01:** after a Test, the review shows sign answers as index numbers, and the voice reads them: "Your answer: 0, 88, 0, 44, 1, what number". The lab can fix this itself with `inputText`.
- **E3-04:** a sieve hint asks "Is any number here a multiple of 7?" on steps where every multiple of 7 is already crossed out.
- **E3-06:** the new all-blank between line has more than one true filling.

**Counts (new findings):** 0 Blocker · 0 Major · 6 Minor · 5 Polish (11 findings, E3-01 to E3-11).

## 2. Scorecard

| Part | Length (% over 18) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 1 Multiples | Strong (0%) | Strong | Strong | OK (E3-06 between line) | Strong | OK |
| Unit 2 Factor Pairs | Strong (0%) | Strong | Strong | Strong (prompt fixed) | OK (E3-02, E3-03) | OK (long share-by-place hints) |
| Unit 3 Prime or Composite | Strong (0%) | Strong | Strong | OK (E3-04, E3-05 sieve) | Strong | OK |
| Unit 4 Number & Shape Patterns | Strong (0%) | Strong | Strong (term, rule taught) | Strong | Strong | OK |
| Unit Tests / Module Test | Strong (0%) | Strong | Strong | Strong | OK (E3-01 review) | OK |

## 3. All findings

### Tests (Unit 2, Unit 3, Module)

**E3-01 · Minor · The Test review shows sign answers as numbers, and the voice reads them**
- **Where:** `shared/engine/UnitTest.tsx:41` (`studentAnswerText`) prints a cells step's raw inputs. A sign box stores its index (0 = ✓, 1 = ✗, 2 = 🛑; P = 0, C = 1, N = 2), and an empty box shows "?". The review `<li>` is a `ReadAloud`.
  - Whole list: `fmKit.tsx:223` (`listTestStep`). It is in both Unit 2 Test lists and the Module Test list.
  - Sort: `PrimeCompositeTest.tsx:92` (`sortQ`). It is in two Unit 3 Test questions and the Module Test.
- **How often:** every sitting of the Unit 2 Test, the Unit 3 Test and the Module Test (the fixer saw it too: `round-2-fixes/u2-test-wholelist-graded-right-1180x820.png`).
- **Text:** "Your answer: **0, 88, 0, 44, 1, ?, …**", heard as "Your answer: 0, 88, 0, 44, 1, what number, …".
  - "Correct answer:" for the whole list is the `answerLabel`. It is heard as one run without the signs (see E3-02).
  - "Correct answer:" for the sort is "P · C · C · N · P · C", with no numbers.
- **Breaks:** checklist "How it sounds" (a student hears what they read); "Show me says each thing once" ("a cell … answer reads as a whole number, never '2, 4'").
- **Fix in the lab, with no shared change:** `CellsStep.inputText` already exists (`types.ts:655`) and the review uses it (`UnitTest.tsx:41`).
  - **Whole list:** give `listTestStep` an `inputText` that writes one short sentence per line, with the sign as a word: "Try 1: check, 1 × 60 = 60. Try 2: check, 2 × 30 = 60. … Try 7: cross. Try 8: stop. Try 9: empty. 60 has 6 factor pairs. All factors: 1, 2, 3, …". Use "empty" for an empty sign box and "_" for an empty number box.
  - **Sort:** give `sortQ` an `inputText` that writes "17 prime, 21 composite, 1 neither, …". Make its `answerLabel` the same form, so the correct answer names the numbers.

**E3-08 · Polish · A Test follow-up states the claim's answer**
- **Where:** `PrimeCompositeTest.tsx:48`. The follow-up of "Ben says 1 is not prime and not composite. Is Ben right?" (in Practice, the Unit 3 Test and the Module Test) is "1 is not composite. Which is the smallest composite? ☐".
- **Why:** on a Test there is no feedback. A student who tapped No then reads a sentence that says they were wrong, with no explanation. In Practice it is fine (they already saw "Yes!").
- **Rewrite:** "Which is the smallest composite? ☐". Keep the hint and the explain.

### Unit 2: Factor Pairs

**E3-02 · Minor · The Practice whole board's Show me loses the signs when spoken, and runs the lines together**
- **Where:** `fmKit.tsx:249` (`text`) → `:277` (`showMe: "Watch: ${text}."`), also the `answerLabel` (the Test review's "Correct answer").
- **Text:** "Watch: Try 1. ✓ 1 × 70 = 70 · Try 2. ✓ 2 × 35 = 70 · Try 3. ✗ · … · Try 9. 🛑 · 70 has 4 factor pairs · All factors: 1, 2, 5, 7, 10, 14, 35, 70."
- **Heard:** "Watch: Try 1. 1 times 70 equals 70 Try 2. 2 times 35 equals 70 Try 3. Try 9. 70 has 4 factor pairs All factors: …". The voice drops ✓, ✗, 🛑 and "·", so the cross and stop decisions are lost, and there is no pause between lines.
- **How often:** every Show me on the "whole list" draws (half of the "Factor pairs" problems), and every Test review of a wrong whole list.
- **Breaks:** checklist "How it sounds"; E1-03 (signs said as words); "The voice drops '→' and '…'" (the same for "·").
- **Rewrite:** one short sentence per line, with the sign word, and full stops:
  - "Watch: Try 1. Check. 1 × 70 = 70. Try 2. Check. 2 × 35 = 70. Try 3. Cross. Try 4. Cross. Try 5. Check. 5 × 14 = 70. Try 6. Cross. Try 7. Check. 7 × 10 = 70. Try 8. Cross. Try 9. Stop. 70 has 4 factor pairs. All factors: 1, 2, 5, 7, 10, 14, 35, 70."
  - Or a shorter version, since the list picture plays with it: "Watch: The check lines are 1 × 70, 2 × 35, 5 × 14 and 7 × 10. We stop at Try 9. All factors: 1, 2, 5, 7, 10, 14, 35, 70."

**E3-03 · Minor · Quoted line names in the whole board's feedback make the voice stop mid-sentence**
- **Where:** `fmKit.tsx:263-266` (Practice diagnose).
- **Text, and how it is heard:**
  - `Look at "Try 9." again. Is 9 a factor of 70? …` → "Look at Try 9. again. …"
  - `On "Try 9." leave the blank empty. …` → "On Try 9. leave the blank empty."
  - `Tap a sign on "Try 9." Is 9 a factor of 70?` → "Tap a sign on Try 9. Is 9 …"
  - `Look at "Try 6." again. 6 × what = 72?`
- **Breaks:** checklist "No quoted names inside a question"; "A board line's step name is read once".
- **Rewrite:** name the line without its full stop:
  - "Look again at the Try 9 line. Is 9 a factor of 70? Is 9 × 9 past 70?"
  - "On the Try 9 line, leave the blank empty. Type the other factor only on a check ✓ line."
  - "Tap a sign on the Try 9 line. Is 9 a factor of 70? Is 9 × 9 past 70?"
  - "Look again at the Try 6 line. 6 × what = 72?"

**E3-07 · Polish · "After stop 🛑, leave the lines empty."**
- **Where:** `fmKit.tsx:207` (prompt), `:260` (diagnose), `:276` (hint).
- **Why:** "the lines" could mean every line. The lines meant are the ones below the stop line. Each line already has its own rule, which helps, so this is Polish only.
- **Rewrite:** "After stop 🛑, leave the next lines empty." Use the same words in all three places.

**E3-11 · Polish · The whole board's story comes before anything it can refer to**
- **Where:** `FactorPairs.tsx:339`. The story "You decide when to stop." is read before the prompt, and "stop" has no meaning yet.
- **Rewrite:** "The whole list is on the board. You decide when to stop."

### Unit 3: Prime or Composite

**E3-04 · Minor · The sieve hint asks "Is any number here a multiple of 7?" when every multiple of 7 is already crossed out**
- **Where:** `fmKit.tsx:499`, the hint when `want` is empty: `Skip count by ${p}. Is any number here a multiple of ${p}?`. The prompt on these steps is still "Keep 7. Cross out the other multiples of 7. Some numbers are already crossed out." or "Cross out the multiples of 7. …".
- **When:** these are the steps with nothing new to cross out:
  - window 1–20: the 5 step (5, 10, 15, 20) and the 7 step (7, 14);
  - windows 11–30, 21–40 and 51–70: the 7 step.
  - About 0.8 steps per sieve problem.
- **Why:** the honest answer to the hint is "yes" (7 and 14 are on the chart, and so are 14, 21 and 28), but the right action is to cross out nothing and tap Check. The hint pushes the student to tap something.
- **Breaks:** checklist "Loaded questions … Hints too" (when the answer can be 0, don't ask a question whose literal answer is yes).
- **Rewrite (want empty):** `Skip count by ${p}. Is every multiple of ${p} here crossed out already?` For example: "Skip count by 7. Is every multiple of 7 here crossed out already?" Keep the Show me "Nothing new to cross out. Tap Check."

**E3-05 · Minor · The sieve explain says "The multiples of 3 here: 9, 15." when 3, 6, 12 and 18 are on the chart too**
- **Where:** `fmKit.tsx:500`. `want` lists only the numbers crossed out in this step. It leaves out p (kept) and the numbers already crossed out.
- **Text:** window 1–20: "The multiples of 2 here: 4, 6, 8, …" (2 is left out) and "The multiples of 3 here: 9, 15." (3, 6, 12 and 18 are left out). Window 41–60: "The multiples of 3 here: 45, 51, 57."
- **How often:** every sieve step after the 2 step, and the 2 step in windows from 1.
- **Why:** it is false as written. The prompt now says "Keep 3. Cross out the other multiples of 3.", so the explain should match it.
- **Breaks:** checklist "Text vs. picture"; "A taught cue keeps its words".
- **Rewrite:** `You crossed out ${want.join(", ")}.` (for example, "You crossed out 9 and 15."). Keep "No new multiples of 7 here." for an empty step.

**E3-09 · Polish · "There are 0 ones." in the pairs captions**
- **Where:** `fmScenes.tsx:661` (`termSay`). It is heard in the Watch "Start at 5. Add 5." (10, 20) and on any Practice or help dots picture with a term that ends in 0.
- **Text:** "10 is even. The tens are all pairs. There are 0 ones."
- **Breaks:** checklist "Templates at 0 as well as 1".
- **Rewrite:** "10 is even. The tens are all pairs. There are no ones."

### Unit 1: Multiples

**E3-06 · Minor · The new all-blank between line has more than one true filling**
- **Where:** `Multiples.tsx:301` (`followUps`, the `bare` draws, round 2 C2-07). It appears in "Is it a multiple?" and "Close, or a multiple?" No draws, about 1 problem in 4 of those kinds.
- **Text:** prompt "60 is between two multiples of 7." Line: "7 × ☐ = ☐, 7 × ☐ = ☐. 60 is between."
- **Why:** "7 × 5 = 35, 7 × 10 = 70. 60 is between." is true, but only 8 and 9 are accepted. The words "the last multiple before … the next one" come only in the hint. The other rows print q, so they have only one true filling.
- **Breaks:** checklist "One true filling".
- **Rewrite (prompt):** "Find the multiples of 7 just before and just after 60." Keep the line and the hint.

### Planning files

**E3-10 · Polish · `vocabulary.md` is behind the round 1 and 2 fixes**
- **Where:** `_planning/Grade-4/FactorsMultiplesAndPatternsLab/vocabulary.md`.
- **Changes:**
  - "all the factors, smallest to biggest": change "about half" to "every Practice list (C1-20) and the Check Q2 list".
  - "the other factor": the Test text is now "Type the other factor only on a check ✓ line."
  - "odd / even multiples": add "and multiples of 4 (the even case, C1-05)".
  - "sieve / cross out / circle": add the Practice words "Keep 2. Cross out the other multiples of 2." (E2-03).
  - Add the whole-board direction "Go in order. … After stop 🛑, leave the lines empty." (C2-01).

## 4. What's working well

- Every sentence is 18 words or fewer (median 6), and each fact has its own sentence.
- The whole-list prompt now says exactly what the board needs: go in order, which sign, where to type, and what to leave empty. The signs are spoken as words.
- The sieve follows the Watch's words ("Keep 2. Cross out the other multiples of 2."). "1 is already crossed out." is exact.
- The "Which is true?" sentences are short and parallel ("63 is a multiple of 9" / "9 is a multiple of 63"). Step 2 now asks a new fact.
- Share-by-place hints read correctly at 0 and at 1 ("There are no ones to share.", "1 ten and 4 ones make 14 ones.").
- Mr. Lee's prime definition is used word for word everywhere, and the Key Idea now reads cleanly.

## 5. Out of my lane (for the curriculum checker)

- **"Factor or multiple?" step 1's chosen sentence stays on screen above step 2 and answers it by analogy.**
  - Example: the chip "9 is a factor of 63" sits above "7 is a ☐ of 63." Every right sentence is "smaller is a factor of n" or "n is a multiple of …", so copying the pattern always works.
  - Screenshot: `round-2-fixes/u2-practice-words-step2-1180x820.png`.
  - Whether that is a giveaway is a learning question.
- The Unit 3 Watch "1 and 2" step 1 has an empty picture (the fixer noted it).
- The empty right column on no-picture Practice draws at 1180 wide (the fixer noted it).

## 6. Guideline gaps (proposed, not edited)

- **checklist.md, "How it sounds":** add "A Test review reads sign or tap boxes as their words ('check', 'P, prime'), never as index numbers: give the cells step an `inputText`, and give the correct answer its line names ('17 prime'). (MG8 Factors E3-01; all grades.)"
- **checklist.md, "One true filling":** add "A line with blanks for both multiples ('7 × ☐ = ☐, 7 × ☐ = ☐. 60 is between.') says 'just before and just after 60' in the prompt, or every true pair counts. (MG8 Factors E3-06; grades 3 and up.)"
- **checklist.md, "Loaded questions … Hints too":** add the example "A step that can have nothing to do (a sieve step where every multiple is already crossed out) gets a hint whose honest answer is the right action: 'Is every multiple of 7 here crossed out already?', not 'Is any number here a multiple of 7?' (MG8 Factors E3-04; all grades.)"

## 7. What I could not check

- Real iOS speech. I used `speakableText()`, which is what the app's voice gets.
- The Check replays frame by frame (JSX). I read the plans against the frame captions in the code.
- Real students.
