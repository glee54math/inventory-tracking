# MG8 Factors, Multiples & Patterns: English review, round 2 (re-review)

- **Lab:** MG8 Factors, Multiples & Patterns (`FactorsMultiplesAndPatternsLab`)
- **Round:** 2, re-review of the round 1 fixes plus a fresh full pass. **Date:** 2026-12-13
- **Grade assessed:** 4 (`grade-4.md`). Text a student reads alone was also held to `grade-3.md`. Read-aloud is on, so spoken text counts too.
- **Kept on purpose (Mr. Lee's decisions, not flagged):** "left over" and R (2B); factor, factor pair and product taught and asked (4B); "the other factor" in Units 2–3, with "partner" for dots only (Q2); the prime definition "A prime has just one factor pair: 1 and itself. They are different numbers." (Q3); "You've reached the other half." (6A).
- **Not reviewed:** `units/*Old.tsx`, `units/cfu.tsx`, `diagrams/FactorRainbow.tsx`.
- **Script:** `node scripts/english-check.cjs --grade 4` on the shell and every listed lab file found 594 strings. 0 sentences are over 18 words (median 6). There are 41 flags: "left over" (kept), "1 and N" false plurals, 3 short "If not, …" hints (fine at grade 4) and 2 "not a factor" choices (fine).
- **Voice:** I ran `speakableText()` on samples of every new string with a sign (✓ ✗ 🛑, ÷, ☐, R, "?", −). "Tap check ✓, cross ✗ or stop 🛑." is now heard "Tap check, cross or stop." The fix works.
- **Real values:** a scratch script ran `placeHint` on every list line and every follow-up past the times table (see E2-05).

## 0. Status of the round 1 English fixes

| ID | Sev (R1) | Status | Note |
|---|---|---|---|
| E1-01 | Blocker | Fixed | "36 is even. 36 = 2 × ☐", with a new number each time. One answer. |
| E1-02 | Blocker | Fixed | "To check 53, we try 3, 5, 7 and so on. At which number do we stop? ☐" in Practice, the Unit Test and the Module Test. |
| E1-03 | Major | Fixed | Fixed in the lab's own strings. Every spoken pick line says the word before the sign (`fmKit.tsx:112-127, 162, 175`; `FactorPairsTest.tsx:23`; `FactorPairs.tsx:35`). |
| E1-04 | Major | Fixed | The Yes/No explain lines give only the decision. See E2-02 for a different explain giveaway in "Factor or multiple?". |
| E1-05 | Major | Fixed | "Watch: 3 is not a factor. 6 is not a factor. Then we try 7, and stop. Maya has every pair." |
| E1-06 | Major | Fixed | "Start at 1. Add 3. This is the rule. Each number we get is a term." / "1 is the 1st term. 4 is the 2nd term. The terms make a pattern." |
| E1-07 | Major | Fixed | "the square" is gone. "the middle" is used, with 6 rows of 6. |
| E1-08 | Major | **Partly fixed** | The groups sentence, the caption and the fill-in are right at 0 and at 1. One line was missed: the R step's hint still says "Add the groups: 10 + 0." (E2-04). |
| E1-09 | Major | Fixed | One definition everywhere. Two small leftovers: one Look here line drops "They are different numbers.", and the sieve hint's word order (E2-07, E2-11). |
| E1-10 | Major | **Fixed, but caused a new problem** | The prompt and note say "blanks" and "Leave the other blanks empty." But the C1-07 fix added lines past the stop that must stay untapped, and the prompt still says "On each line, tap …" (E2-01, Blocker). |
| E1-11 | Minor | Fixed | Every "…" is now a question. |
| E1-12 | Minor | Fixed | No "and on" is left. |
| E1-13 | Minor | Fixed | "Stop when the number you try, times itself, is past 36." |
| E1-14 | Major | Fixed (Q2) | "the other factor" in Units 2–3 and the Tests. "partner" is left only for dots. |
| E1-15 | Minor | Fixed | "not prime and not composite". |
| E1-16 | Minor | Fixed | Every line listed is fixed. One more "add" used as a noun turned up in Compare ways (E2-08). |
| E1-17 | Minor | Fixed | Practice says "not crossed out", and the Watch names the sieve. The Watch's last line still says "The numbers left" (E2-19, Polish). |
| E1-18 | Minor | Fixed | "97 has 1 factor pair." |
| E1-19 | Minor | Fixed | The even line says "Tap check ✓ or cross ✗.", and the label is "Even and past 2?" everywhere. |
| E1-20 | Minor | Fixed | "Try 3, 5, 7 and so on, in order." |
| E1-21 | Minor | Fixed | "21 is the part past 70. How many groups of 7 is 21?" and the other rewrites are in. |
| E1-22 | Minor | Fixed | "24 = 12 pairs. Nothing is left over." |
| E1-23 | Minor | Fixed | Maya's list is printed one pair per line (`mayaPrompt`). |
| E1-24 | Minor | Fixed | "Right! One term does not fit."; "Is 4 odd or even?"; the title is "Double, then add or subtract". |
| E1-25 | Minor | Fixed | The Show me lines stop before the next blank's answer. |
| E1-26 | Minor | Fixed | "Not yet. How many full groups? What is left over?" |
| E1-27 | Polish | Fixed | The goal is reworded. |
| E1-28 | Polish | Fixed | "Close, or a multiple?" |
| E1-29 | Polish | Fixed | "You solved 20 problems."; "Tell if a number is prime or composite." |
| E1-30 | Polish | Fixed | The capital letters and the a = b wrap-up are fixed, and the U1 story is better. Similar number-only stories are left in other kinds (E2-15). |
| E1-31 | Polish | Fixed | The Key Ideas use full sentences. |
| E1-32 | Polish | Fixed | "Find out two ways: is the 12th term odd or even?" |

**Totals:** 30 Fixed · 1 Partly fixed (E1-08) · 1 Fixed, but caused a new problem (E1-10). I also checked the new student text from the curriculum fixes. These read well: C1-03 Show me lines, C1-05 even multiples, C1-06 "also a multiple", C1-08 middle frames, C1-10 claims, C1-12 bare sums, C1-19 even step and subtract tab, C1-24 and C1-29. The problems they caused are E2-02, E2-03, E2-05, E2-09 and E2-15.

## 1. Verdict

**Not ready yet, but close.** 30 of the 32 round 1 items are fully fixed, and the sentences are short and grade 4. One new **Blocker** came from adding lines past the stop to the Test's whole list. The Test prompt says "On each line, tap check ✓, cross ✗ or stop 🛑.", but those extra lines are graded right only when they are left untapped. Two **Major** problems are new too:
- In "Factor or multiple?", a step asks the sentence that the step before it just printed as its explain.
- In sieve windows that start at 1, the prompt says "Cross out the multiples of 2." 2 is a multiple of 2, but the lab marks crossing it out as wrong.

**Counts (new findings):** 1 Blocker · 2 Major · 10 Minor · 7 Polish (20 findings, E2-01 to E2-20).

## 2. Scorecard

| Part | Length (% over 18) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 1 Multiples | Strong (0%) | OK ("take away 1 4") | Strong | OK | Strong | OK |
| Unit 2 Factor Pairs | Strong (0%) | Strong | Strong | Weak (E2-01 Test prompt; E2-02 giveaway) | Strong (signs now spoken) | OK (long place hints) |
| Unit 3 Prime or Composite | Strong (0%) | OK | OK (Look here wording) | OK (E2-03 sieve) | Strong | OK |
| Unit 4 Number & Shape Patterns | Strong (0%) | OK ("each add") | Strong (term taught) | OK | OK (ones captions) | OK |
| Module Test | Strong (0%) | Strong | Strong | Weak (has E2-01) | Strong | OK |

## 3. All findings

### Unit 2: Factor Pairs (and the Module Test)

**E2-01 · Blocker · The Test's whole list says "On each line, tap …", but the lines past the stop must stay untapped**
- **Where:** `FactorPairsTest.tsx:23` prompt; `fmKit.tsx:233-240` adds 1 or 2 lines past the stop whose pick box is right only when it is empty (`answer: EMPTY, blankAs: EMPTY`). Used in both Unit 2 Test whole lists and in the Module Test's whole list.
- **Text:** "Find every factor pair of 70. On each line, tap check ✓, cross ✗ or stop 🛑. On a check ✓ line, type the other factor. Leave the other blanks empty." Screenshot `round-1-fixes/u2-test-wholelist-1180x820.png`: the list for 70 stops at "Try 9.", but "Try 10." still shows ✓ ✗ 🛑.
- **Why it blocks:** the only "leave empty" words are about blanks, and a pick box is not a blank to the student. A student who knows the math, follows "on each line" and taps 🛑 (or ✗) on "Try 10." is marked wrong on a no-hint Test. The Practice whole board never asks for this: tapping 🛑 there ends the list for the student.
- **Breaks:** checklist "A blank that may stay empty says so" ("The prompt never says 'Fill in every blank' when one may stay empty"); "One true filling"; Blocker scale.
- **Rewrite:** "Find every factor pair of 70. Go in order. Tap check ✓, cross ✗ or stop 🛑. Type the other factor only on a check ✓ line. After stop 🛑, leave the lines empty." (5 sentences, each 9 words or fewer.) Keep the note "Leave any extra blanks empty." on the All factors line.

**E2-02 · Major · "Factor or multiple?" step 2 asks the sentence that step 1 just printed**
- **Where:** `FactorPairs.tsx:389-393` (`wordsProblem`). Step 1 is "4 × 6 = 24. Which is true?" Its right choice is "6 is a factor of 24", and its explain, which stays on screen, is "6 is a factor of 24." When `bigFirst` is false, step 2 is "6 is a ☐ of 24." with the buttons factor / multiple.
- **How often:** half of the non-"Is it a factor?" draws, so about 1 in 3 "Factor or multiple?" problems.
- **Breaks:** checklist "Praise and explain giveaways" (an explain stays on screen above the next step); "Giveaways".
- **Rewrite:** ask step 2 about the other factor, so it is a new fact: `bigFirst ? "${n} is a ☐ of ${a}." : "${a} is a ☐ of ${n}."` ("24 is a ☐ of 4." / "4 is a ☐ of 24."), with the hints changed to match. Also make step 1's explain the decision only: "Yes! That one is true."

**E2-15 (part) · Polish:** see the Unit 4 section for the story that repeats the prompt (`isFactorProblem`).

### Unit 3: Prime or Composite

**E2-03 · Major · Sieve from 1: "Cross out the multiples of 2." 2 is a multiple of 2, but crossing it out is marked wrong**
- **Where:** `fmKit.tsx:466` (prompt), `:467` (hint "Skip count by 2. The first one here is 4."), `:500` (the wrong message "2 is prime. Keep it. Cross out only the other multiples."). It happens only in windows that start at 1 (`PrimeComposite.tsx:385`, about 1 sieve problem in 4), on all four prime steps (2, 3, 5, 7). The window from 1 is new in round 1.
- **Text vs. Watch:** the Watch says "Circle 2. Cross out the other multiples of 2." (`fmScenes.tsx:589`). The Practice prompt drops "other", so a student who reads it as written does the wrong thing.
- **Breaks:** checklist "A taught cue keeps its words"; "One true filling".
- **Rewrite:** when p is in the window: "Keep 2. Cross out the other multiples of 2." (and "Keep 3. Cross out the other multiples of 3. Some numbers are already crossed out."). Windows from 11 up keep today's words.

**E2-07 · Minor · Sieve hint for 1: "They" seems to mean the two 1s**
- **Where:** `fmKit.tsx:467`. "1 = 1 × 1. A prime has just one factor pair: 1 and itself. They are different numbers." Right after "1 × 1", "They are different numbers" reads as a claim about 1 and 1, which is false.
- **Breaks:** traps §5 (small words carrying meaning); english-learners.md (pronouns).
- **Rewrite:** "A prime has just one factor pair: 1 and itself. They are different numbers. Now look at 1 = 1 × 1." (This order matches the oneTwo hint at `PrimeComposite.tsx:347`.)

**E2-11 · Minor · Two Look here lines in Unit 3**
- **Where:**
  - `PrimeComposite.tsx:35` LOOK.found: "Look here. One factor besides 1 is enough. It is composite." For 51, 51 is a factor besides 1 too, and "It" has no noun before it.
  - `:30` LOOK.seven: "Look here. A prime has just one factor pair: 1 and itself." This drops the second sentence of Mr. Lee's Q3 definition.
- **Breaks:** Q3 "one wording everywhere"; checklist "Look-here lines" / "A taught cue keeps its words".
- **Rewrite:** "Look here. 3 is a factor of 51. One factor besides 1 and 51 is enough. 51 is composite." / "Look here. A prime has just one factor pair: 1 and itself. They are different numbers."

**E2-13 · Minor · One hint for six different "1 and 2" claims, under a story that fits only some of them**
- **Where:** `PrimeComposite.tsx:347` hint: "A prime has just one factor pair: 1 and itself. They are different numbers. 1 = 1 × 1." The same hint shows for "every prime is odd", "every even number past 2 is composite" and "2 is prime", where it doesn't help. The story at `:353`, "Ben talks about 1 and 2.", doesn't fit "every even number past 2 is composite".
- **Breaks:** checklist "Loaded questions … Hints too" (the hint points at what decides this item).
- **Rewrite:** keep a hint with each claim in `ONE_TWO`:
  - "1 is prime" / "1 is composite" / "1 is not prime and not composite": today's hint.
  - "every prime is odd": "Is 2 prime? Is 2 odd?"
  - "every even number past 2 is composite": "An even number = 2 × another number. Is 2 a factor?"
  - "2 is prime": "2 = 1 × 2. Are the numbers different?"
  - Story: "Ben talks about primes."

**E2-14 · Polish · "Some numbers are already crossed out." when only 1 is crossed out**
- **Where:** `fmKit.tsx:466`, the 2 step of a window from 1 (`before = [1]`).
- **Rewrite:** `before.length === 1 ? "1 is already crossed out." : "Some numbers are already crossed out."`

**E2-16 · Polish · A Watch line says more than it shows**
- **Where:** `PrimeComposite.tsx:45`. It is printed "2 = 1 × 2. The numbers are different. 2 is prime." but spoken with an added "2 has just one factor pair."
- **Rewrite:** print the same words: "2 = 1 × 2. The numbers are different. 2 has just one factor pair. 2 is prime."

**E2-17 · Polish · Unit 3 Key Idea**
- **Where:** `PrimeComposite.tsx:407-408`. "… so 1 is not prime. 1 is not prime and not composite." says "1 is not prime" twice. "Stop when the number you try, times itself, is past it." has an unclear "it".
- **Rewrite:** "1 = 1 × 1. The numbers are the same, so 1 is not prime. 1 is not composite either." / "Stop when the number you try, times itself, is past the number you check."

**E2-19 · Polish · The sieve Watch still says "left"**
- **Where:** `fmScenes.tsx:593` "The numbers left are prime: …"; LOOK.sieve `PrimeComposite.tsx:36` "What is left is prime." Practice now says "not crossed out" (E1-17).
- **Rewrite:** "The numbers that are not crossed out are prime: 2, 3, 5, …" / "Look here. Cross out the multiples. The numbers that are not crossed out are prime."

### Unit 1: Multiples

**E2-04 · Minor · (E1-08, the missed line) "Add the groups: 10 + 0."**
- **Where:** `Multiples.tsx:393`. The R step after a "past the times table" No has the hint `Add the groups: 10 + ${more}. The remainder goes after R.` With 0 more groups (about 55% of these No draws, from round 1's count), it reads "Add the groups: 10 + 0."
- **Breaks:** checklist "Templates at 0 as well as 1" ("at 0 … drop the empty step").
- **Rewrite:** `more ? "Add the groups: 10 + ${more}. The remainder goes after R." : "There are 10 full groups. The remainder goes after R."`

**E2-05 · Minor · Share-by-place hints at 0 ones and 1 one**
- **Where:** `fmLogic.ts:195-196` (`placeHint`), used on list ✓ and R lines, "Is d a factor?", the "also a multiple" step and the Unit 3 follow-ups.
- **Real values:**
  - "Share by place. 6 tens ÷ 3 = 2 tens. Then the ones: 0 ÷ 3." (60 ÷ 3)
  - "… 2 tens and 0 ones make 20 ones. Then 20 ones ÷ 4." (60 ÷ 4)
  - "… 2 tens and 1 ones make 21 ones." (81 ÷ 3)
- **How often:** of the 163 list lines past the times table, 29 (18%) end in 0 ones and 10 (6%) say "1 ones". The Unit 3 follow-ups hit it too (50, 60, 70, 80, 90, 81, 91).
- **Breaks:** checklist "Templates at 0 as well as 1"; grade-3 "The place word agrees with its number, everywhere".
- **Rewrite:** at 0 ones: "Share by place. 6 tens ÷ 3 = 2 tens. There are no ones to share." / "… with 2 tens left over. 2 tens make 20 ones. Then 20 ones ÷ 4." At 1: "2 tens and 1 one make 21 ones."

**E2-06 · Minor · "Then take away 1 4." looks and sounds like "14"**
- **Where:** `Multiples.tsx:419`, the hint for a right claim's follow-up "4 × 9 = ☐": "4 × 10 = 40. Then take away 1 4." With j = 11 it reads "Then add 1 more 4." With j = 7 or 8 it is "take away 3 4s".
- **How often:** 2 of every 5 right claims (j is 9 or 11).
- **Breaks:** checklist "Generated plurals" (a singular case); traps §8 (two numbers side by side are heard as one).
- **Rewrite:** use groups: "4 × 10 = 40. Then take away 1 group of 4." / "Then add 1 more group of 4." / "Then take away 3 groups of 4."

**E2-18 · Polish · "…, then?" fragments**
- **Where:**
  - `Multiples.tsx:218` "Skip count past 18: 21, then?"
  - `NumberShapePatterns.tsx:171` "Keep adding 5: 18, then 23, then?"
  - `:199` "Keep adding 2: 9, 11, then?"
- **Rewrite:** "Skip count past 18: 21. What comes next?" / "Keep adding 5: 18, 23. What comes next?" / "Keep adding 2: 9, 11. What comes next?"

**E2-15 (part):** see the Unit 4 section (`pastProblem` "85 and 8.", `nearProblem` "Sam checked 30 and 4.").

### Unit 4: Number and Shape Patterns

**E2-08 · Minor · "each add" (an "add" used as a noun, which E1-16 removed elsewhere)**
- **Where:** `NumberShapePatterns.tsx:472`, Compare ways explain: "3 is odd, so each add switches odd and even."
- **Breaks:** english-learners.md (a verb used as a noun); E1-16.
- **Rewrite:** "3 is odd, so adding 3 switches odd and even each time."

**E2-09 · Minor · The sums picture's captions use the ones digits as if they were the problem**
- **Where:** `fmScenes.tsx:681` and `:687` in `ones` mode (`sumsProblem`, every help picture). Over "12 + 44", the voice says "2 + 4. Is the sum odd or even?" and then "even + even = even. 2 + 4 = 6." The labels say "The ones: 2 is even", but the captions never say "ones".
- **Breaks:** checklist "Text vs. picture"; "Captions and work lines" (a caption and its picture are about the same thing).
- **Rewrite (ones mode):** start: "Look at the ones: 2 and 4. Is the sum odd or even?" Rule: "even + even = even. So 12 + 44 is even." (Drop "2 + 4 = 6"; the second step asks the real sum.)

**E2-10 · Minor · "Fill in the table." with no table on screen**
- **Where:** `NumberShapePatterns.tsx:422`. The prompt is "Stage 1 has 3 tiles. Each stage adds 2. Fill in the table." The board is one line ("Stage 2: ☐, Stage 3: ☐, Stage 4: ☐"), and half the draws start with no picture (`words: coin()`). "adds 2" also drops "tiles", unlike the Check and the Test ("adds 2 tiles"). The story at `:437` has the same wording.
- **Breaks:** checklist "Lead-ins name only what is on screen"; "A taught cue keeps its words".
- **Rewrite:** "Stage 1 has 3 tiles. Each stage adds 2 tiles. How many tiles are in Stages 2, 3 and 4?"

**E2-12 · Minor · The Compare ways hint gives only odd facts, even when the step is even**
- **Where:** `NumberShapePatterns.tsx:472` hint: "Is 4 odd or even? Odd + odd is even. Even + odd is odd." With an even step, the fact that decides it (adding an even number keeps odd or even the same) is not in the hint.
- **Breaks:** checklist "Loaded questions … Hints too".
- **Rewrite:** "Is 4 odd or even? Adding an odd number switches odd and even. Adding an even number keeps odd or even the same." (These are the Watch's own words, `LOOK.five` and `LOOK.even`. A strong Practice hint is allowed.)

**E2-15 · Polish · Stories that repeat the prompt or name only numbers**
- **Where:**
  - `FactorPairs.tsx:428`: story "Is 7 a factor of 84?" and prompt "Is 7 a factor of 84?" (heard twice).
  - `NumberShapePatterns.tsx:409`: story "12 + 44." then "12 + 44. Is the sum odd or even?"
  - `Multiples.tsx:401`: story "85 and 8."
  - `Multiples.tsx:361`: story "Sam checked 30 and 4."
- **Breaks:** checklist "Titles and stories" (E1-30's sibling cases).
- **Rewrite:** drop the story where it repeats the prompt; "Multiples of 8." for Past the times table; "Multiples of 4." for Sam's near miss.

**E2-20 · Polish · "Every pair after this turns around"**
- **Where:** `fmScenes.tsx:556`. "this" could be the 7 × 7 line just said, not the middle.
- **Rewrite:** "Every pair after 6 × 6 turns around: 9 × 4 is 4 × 9. We found it already."

## 4. What's working well

- Every sentence is still 18 words or fewer (median 6), and each fact has its own sentence.
- Signs are spoken now: "Tap check, cross or stop." "Count the check lines." Show me lines give a reason, not the next box ("9 is a factor of 72. Nothing is left over. Tap check ✓.").
- Mr. Lee's prime definition is used word for word in the Watch, the Check, hints and the Key Idea. "1 = 1 × 1. The numbers are the same, so 1 is not prime." reads clearly.
- "term" and "rule" are taught before any "nth term" question. "the middle" with 6 rows of 6 replaces "the square" and explains the stop.
- The Yes/No explains give only the decision ("Yes! We land on 48.", "Right! One pair is missing."). "Right!" praises a right No.
- The groups sentence is grammatical at 1 and drops its middle at 0 ("85 = 10 groups of 8 + ☐"). There is no "R 0" anywhere.
- Maya's list on its own lines is much easier to read and to hear.

## 5. Out of my lane (for the curriculum checker)

- **The Key Idea shows during the Unit Test.** The screenshot `u2-test-wholelist-1180x820.png` shows "Try 1, 2, 3 in order. Stop when the number you try, times itself, is past the product." above the no-hint whole list. The shell renders it on every tab (`MG8_FactorsMultiplesAndPatternsLab.tsx:294`). The "Key Idea hidden on Tests" rule says it should not show. The sibling shell `MG8_OneDigitDivisionLab.tsx:319` looks the same.
- The Practice whole board ends the list when the student taps 🛑, so "leave the lines past the stop empty" is never practiced but is graded on the Test (see E2-01).
- The 72 Watch note "72 = 10 groups of 3 + 14 groups of 3" uses a "more" part that is itself past the times table (the fixer noted this too).

## 6. Guideline gaps (proposed, not edited)

- **checklist.md, "A blank that may stay empty says so":** add "A board line that must stay untapped (lines past a stop) is named in the direction ('After stop 🛑, leave the lines empty.'). A direction never says 'on each line' when some lines stay empty. (MG8 Factors E2-01; all grades)."
- **checklist.md, "A taught cue keeps its words":** add "A cross-out direction says 'the other multiples of 3' (and 'Keep 3.') whenever 3 itself is on the chart. (MG8 Factors E2-03; grades 4 and up)."
- **checklist.md, "Templates at 0 as well as 1":** add "This includes place-by-place hints: 'There are no ones to share.', '2 tens make 20 ones.', '1 one'. (MG8 Factors E2-05; grades 3 and up)."

## 7. What I could not check

- Real iOS speech. I used `speakableText()`, which is what the app's voice gets.
- The Check replays (JSX) frame by frame. I read the plans against the frame captions in code.
- A full generator sweep of every kind. I ran `placeHint` over every pool and read the rest of the templates by hand at their smallest and largest values. The draw frequencies come from the pools and coins in the code.
- Real students.
