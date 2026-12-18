# MG8 Factors, Multiples & Patterns: English review, round 7

- **Lab:** MG8 Factors, Multiples & Patterns (4.OA.4, 4.OA.5)
- **Round:** 7, the last round of this sitting. Re-review of `round-6-merged.md` + `round-6-fixes.md`.
- **Date:** 2026-12-17
- **Grade assessed:** 4th (`grade-4.md`). Read-alone text checked against 3rd (`grade-3.md`). Read-aloud is on.
- **Focus:**
  - The new stop question order: "Does Maya/Ben need to try t?" → "Why?" → "Check it: n ÷ t = ☐ R ☐".
  - The new reasons with "is", and the leads "He tried 1 to 7."
  - The wrap-ups, the prime board's end line, the Watch tip and the Key Idea.
  - Every true/false statement in reasons and feedback.
  - Then a skim of the rest.
- **How I checked:**
  - **The script:** `english-check.cjs --grade 4` on the shell and lab folder.
    - Current files: 0% of task sentences over 18 words.
    - Only known flags remain: "left over", "1 points", and the agreed "The blank is …" long-noun-phrase.
  - **Real sentences, from an esbuild run** (`scratchpad/e7/entry.tsx`):
    - `stopSteps` for all 8 Unit 2 versions and every Unit 3 version: 17 Yes, 18 No.
    - `benStopPrompt`, `mayaStopPrompt` and `stopReasons`.
    - 400 draws each of `pcQ` and `benQ`.
    - The Unit 3 Practice maker and the Key Idea.
  - **A truth script:** each of the 4 reasons tested against the real division for every version.
  - **Headless Edge** (port 9342, 1180 × 820, speech stub).
    - Walked: Unit 3 Practice "Prime or composite?" stop question (43, No version), with a wrong tap, 2 wrong reasons, and the help lines.
    - The dev page reloaded mid-walk (other agents' edits), so the Show me screen was not captured. The fixer's round-6 walks cover the Yes path and the Checks.
    - Screenshots are in `screenshots/round-7/`.

## 0. Status of last round's English items

| ID | Status | Note |
|---|---|---|
| E6-01 (prime Yes marked a true No wrong) | **Fixed** | Unit 3 Yes versions are now odd composites at their first factor: 33@3 … 99@3, 35/55/65/85/95@5, 77@7, 91@7. Primes are No only, at their stop line (11@4 … 97@10). A student who already knows the number is prime says No, and No is right. |
| E6-02 (asked "need to try t?" after typing t) | **Fixed** | The order is now Yes/No, then Why?, then "Check it: …". Nothing before the typed check prints its answer. "Check it:" reads well after "Right! Ben does not need to try 7." |
| E6-03 ("the box", "you were given") | **Fixed** | "3 is already in the problem. The blank is the number of groups of 3." |
| E6-04 (prime stop line / board end) | **Fixed** | Watch: "5 was already tried. We can stop. We found no factor besides 1." Board: "… You can stop. You found no factor besides 1." |
| E6-05 (Unit 3 board directions) | **Fixed** | "Is 53 prime? Try 1, 2, 3 and so on, one line at a time." / "… Is 1 × 53 the only pair? Then tap the hand button: I found them all." Spoken cleanly ("check", "cross", "1 times 53"). |
| E6-06 (Watch tip) | **Fixed** | "Sometimes you already know a number is prime. Then you can stop after Try 1. On the board, tap the hand button: I found them all ✋." |
| E6-07 (Unit 2 Check Q3 lead) | **Fixed** | "Maya tried 1 to 6. Does Maya need to try 7?" |
| E6-08 (Test follow-up "for 8" had no lead) | **Fixed, but caused a new problem** | Ben's claim, "Ben tried 1 to 7.", is fine. But the plain "Is 53 prime?" now says "**You** tried 1 to 7." On a Test with no picture, the student tried nothing. See **E7-01**. |
| E6-09 (Practice lead) | **Fixed** | "Ben is checking if 43 is prime. He tried 1 to 6. So far, the only pair is 1 × 43." |
| E6-10 (wrap-up "to show it") | **Fixed** | Yes: "93 ÷ 3 = 31. 3 × 31 is a new pair, so 93 is composite." No: "2 is less than 4. Ben can stop. 1 × 11 is the only pair, so 11 is prime." Both are true for every version. |
| E6-11 (Test ✓-line wording) | **Fixed** | `listBoard.tsx:794` now matches Practice. |
| E6-12 (vocabulary.md old "Stop." lines) | **Fixed** (one leftover) | Rows 39 and 41 are updated. Row 40's term column still reads "The other factor is 6 itself. Stop." (**E7-06**). `grade-4.md` is left for Stage 6, as agreed. |
| E6-13 | Skip (as merged) | |
| E6-14 (Key Idea "as for") | **Fixed** | "… the same way as for factor pairs." |

Totals: 12 Fixed, 1 Fixed but caused a new problem (E6-08 → E7-01), 0 Not fixed, 1 Skip.

## 1. Verdict

**Ready to sign off on the English: 0 Blocker, 0 Major.** The stop question now passes the "never mark a true statement wrong" test everywhere. I checked every Unit 2 and Unit 3 version by script:
- Every right answer and every right reason is true.
- Every wrong reason is false (0 mismatches in 43 versions).
- Every wrap-up is a true sentence.

What is left is small:
- **E7-01 (Minor):** "You tried 1 to 7." on the Test claims something the student did not do.
- **E7-02 (Minor):** in the stop question, one wrong tap shows two near-identical lines.
- Four Polish items.

## 2. Scorecard

The Length column gives the share of sentences over 18 words (script): task 0%, after-answer 3%, screen 11%. Every long one is in `*Old.tsx`. The current files have none.

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong | Strong | Strong | n/a | Strong | Strong |
| Unit 1 Multiples | Strong | Strong | Strong | OK | Strong | OK |
| Unit 2 Factor Pairs | Strong | Strong | Strong | Strong | Strong | OK (E7-02) |
| Unit 2 Test | Strong | Strong | Strong | Strong | Strong | OK |
| Unit 3 Prime or Composite | Strong | Strong | Strong | Strong | Strong | OK (E7-02) |
| Unit 3 Test | Strong | Strong | Strong | OK (E7-01) | Strong | OK |
| Unit 4 Patterns | Strong | Strong | Strong | Strong | Strong | OK |
| Module Test | Strong | Strong | Strong | OK (E7-01) | Strong | OK |

## 3. Findings

### Unit 3: Prime or Composite (with its Test and the Module Test)

**E7-01 · Minor · "You tried 1 to 7." states something the student did not do**
- **Where:**
  - `PrimeCompositeTest.tsx:65` (`lastLine`, who = "You"), used by `pcQ`: Unit 3 Test slots 2, 8 and 10, and Module Test slot 11.
  - `PrimeComposite.tsx` `pcProblem`, the prime branch of the Practice "Is n prime?" draw (about 1 draw in 8 of the tab).
- **Click path:** Unit 3 → Test, the question "Is 47 prime?" → Yes. It comes up in about half of the "Is n prime?" questions (the prime ones).
- **Text (real):** "Is 47 prime?" → Yes → "You tried 1 to 6. Find the other number for 7. 47 ÷ 7 = ☐ R ☐". Also "You tried 1, 2 and 3. Find the other number for 4. 11 ÷ 4 = ☐ R ☐".
- **What goes wrong:**
  - On the Test there is no list. The student only tapped Yes, so "You tried 1 to 6" is false for them.
  - It is most false for the student the lab rewards: the one who knew 47 was prime and tried nothing (Mr. Lee: "incentivize students recognizing prime whenever possible"). A literal reader may think they skipped a step.
  - Ben's version ("Ben tried 1 to 6.") is fine, because the story says what Ben did.
- **Breaks:** `checklist.md` §3 False distractors, in spirit: a sentence given as fact must be true for every reader. `math-language-traps.md`: "you" must mean the reader.
- **Rewrite:** state the math fact, which is true for everyone and still says why 7:
  - "2 to 6 are not factors of 47. Find the other number for 7. 47 ÷ 7 = ☐ R ☐"
  - Use "2 and 3" when the stop is 4 ("2 and 3 are not factors of 11. Find the other number for 4.") and "2, 3 and 4" when it is 5. This is a small `triedText`-style helper that starts at 2.
  - Keep "Ben tried 1 to 6." for `benQ`.
  - Practice may use the same line. Its picture does show the tries 1 to s − 1, so "You tried" is less wrong there, but one wording for Practice and the Test is better.

**E7-02 · Minor · A wrong tap on the stop question shows two lines that say almost the same thing**
- **Where:** `fmKit.tsx:466–500` (`stopSteps`): the `why` lines and `hint` of the Yes/No step and of the Why? step, in Unit 2 and Unit 3 Practice. The same pattern is in Unit 2 Check Q3 (`FactorPairs.tsx:219–220`) and Unit 3 Check Q2 (`PrimeComposite.tsx` 29: `nudge` + `why`), if the Check shows both on a miss.
- **Click path:** Unit 3 → Practice → Prime or composite? → New problem until "Ben is checking if 43 is prime…" → tap Yes. Screenshot `e7-u3-stop-no-43-wrongtap-1180x820.png`.
- **Text (on screen together after one wrong tap):**
  - "Find 43 ÷ 7. Is the other number one Ben already tried?"
  - "💡 Find 43 ÷ 7. Is the other number bigger than 7, or one Ben already tried?"
  - Why? step, wrong "7 too": "Find 43 ÷ 7. Is the other number 7?" + "💡 Find 43 ÷ 7. Is the other number bigger than 7, or less?" (`e7-u3-stop-no-43-why-2miss-1180x820.png`)
- **Problem:**
  - A struggling reader reads (and hears) "Find 43 ÷ 7. Is the other number …" twice and has to spot the difference.
  - The lab's own rule is in the `otherFactorWhy` comment: "Each line names the slip; the hint (said next) asks the question, so it is not said twice."
- **Rewrite:** the wrong-tap line names the slip in a short statement, with no repeated "Find …". The 💡 hint keeps the question.
  - Yes/No, No version (Yes tapped): "Yes means 7 could make a new pair. Check the other number first."
  - Yes/No, Yes version (No tapped): "No means Ben already has every pair. Is 3 a factor? Check first."
  - Why?, "bigger" picked in a No version: "Bigger would make a new pair. Divide to check."
  - Why?, "less" picked in a Yes version: "Less would mean Ben is done. Divide to check."
  - Why?, "7 too": "The other number is 7 only when 7 × 7 = 43. Is it?" (7 × 7 = 49, so this is a fair check, not the answer.)
  - Keep "Ben can stop once the other number is less than the number tried." for "every number up to 43". It is not a repeat.

**E7-03 · Polish · "Yes! A new pair means Ben must try 3." has its cause and effect turned around**
- **Where:** `fmKit.tsx` `stopSteps`, Why? `explain` for Yes versions (Units 2 and 3 Practice).
- **Rewrite:** "Yes! 3 makes a new pair, so Ben must try 3." (Maya: "Yes! 4 makes a new pair, so Maya must try 4.") It still prints no division, so the "Check it" step is not given away.

**E7-04 · Polish · The story asks "prime or composite?", then the step asks "Is 13 prime?"**
- **Where:** `PrimeComposite.tsx` `pcProblem`, the "Is n prime?" branch: story `Is ${n} prime or composite?`, then the step `Is ${n} prime?` (Yes / No).
- **Problem:** two different questions about the same number, one after the other. The first asks for a word, the second has Yes/No buttons.
- **Rewrite:** story "Ben's number is 13." or no story line. Or make the story "Is 13 prime?", the same as the step and the Test.

**E7-05 · Polish · Unit 3 Check Q2 lead "We tried 1, 2, 3, 4 and 5." is worded differently from everywhere else ("1 to 5")**
- **Where:** `PrimeComposite.tsx` Check Q2, step 3 prompt.
- **Rewrite:** "We tried 1 to 5. Do we need to try 6?" This matches `triedText` in Practice and the Tests. It is a shorter sentence with the same meaning.

### Lab files

**E7-06 · Polish · `vocabulary.md` row 40 still names the term "The other factor is 6 itself. Stop."**
- **Where:** `_planning/Grade-4/FactorsMultiplesAndPatternsLab/vocabulary.md:40`, term column.
- **Rewrite:** "The other factor is 6 itself. (a square)". The row's own text already gives the current line, "… We have every pair."

## 4. What's working well
- **The true/false audit passes.**
  - Script: 8 Unit 2 versions and 35 Unit 3 versions, 4 reasons each, 0 mismatches.
  - Every "right" line is true: "Right! Ben does not need to try 7.", "Yes! Ben can stop. 1 × 11 is the only pair.", "Yes! Every pair from here is one Maya already has, turned around.".
  - Every Yes story is literally true: "So far, the only pair is 1 × 57" holds, because no factor is skipped before t.
- **The question order reads naturally.** The decision comes first, then "Why?", then "Check it:". "Check it" fits after a No ("Right! Ben does not need to try 7." → "Check it: 43 ÷ 7 = ☐ R ☐").
- **The "is" reasons** are short, concrete and parallel: "The other number for 7 is less than 7. Ben already has every pair." / "… is bigger than 7. It makes a new pair."
- **The leads now say what was tried** in Practice, the Checks and the Tests ("He tried 1 to 6.", "Maya tried 1 to 6.", "Ben tried 1 to 7.").
- **The Watch tip** speaks about any number, next time, and says where the button is. The Key Idea states the method and the stop with no answers.
- **The voice** reads the new lines cleanly: "1 times 43", "check", "cross", "I found them all".

## 5. Out of my lane (for the curriculum checker)
- **The Practice stop question has no list picture while it is asked.** At 1180 × 820 the left column holds only Scratch paper. The fixer's own `u3-stop-no-ask-820.png` shows the same. The plan asks over `li(t − 1)`, so check whether this is meant. The story's "He tried 1 to 6." carries the English either way.
- **Guessable pattern:** every Unit 3 version with "He tried 1 and 2." (t = 3) is a Yes, and every even t is a No. The fixer noted this too.
- **The board's prime end has two endings:** ✋ before the stop line gives "You found them all!", and ✋ at or past it gives "… You can stop. You found no factor besides 1." Both are true. One shared ending might teach more.

## 6. Guideline gaps (proposed, not edited)
- **`checklist.md` §3, add:** "'You tried …' / 'You found …' in a lead must be something the student did on this screen. On a no-picture Test, state the math fact instead ('2 to 6 are not factors of 47.'). (MG8 Factors round 7, E7-01; grades 3+.)"
- **`checklist.md` 'Praise and explain giveaways', add:** "A wrong-tap line and the hint shown with it must not open with the same words. The line names the slip; the hint asks the question. (MG8 Factors E7-02; all grades.)"
- **Still open from round 6, for Stage 6:**
  - The two round-6 checklist sentences (E6-01 / E6-02 gaps).
  - The `grade-4.md` "Factor lists" text, which still has "… Stop.".

## 7. What I could not check
- The Why? Show me screen in this round (the page reloaded). C6-08, "The answer is The other number … pair..", is a known shared item.
- A full Unit 3 Test or Module Test sitting in the browser. The generators were printed in Node instead.
- Screen sizes other than 1180 × 820.
- A real iPad voice, and real students.

## Counts
Blocker 0 · Major 0 · Minor 2 (E7-01, E7-02) · Polish 4 (E7-03, E7-04, E7-05, E7-06).
Round 6 items: 12 Fixed, 1 Fixed but caused a new problem (E6-08 → E7-01), 0 Not fixed, 1 Skip.
