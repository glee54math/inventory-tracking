# MG8 Factors, Multiples & Patterns: round 1 fixes

Date: 2026-12-13. Fixer: math-lab-fixer, working from `round-1-merged.md` with Mr. Lee's answers to Q1, Q2 and Q3. Nothing is committed.

**Result:** every row marked Fix is fixed, except C1-21, which is only partly fixed (see below). E1-03 is fixed inside this lab instead of in the shared `SYMBOLS` (see "Decided while Mr. Lee was away").

## Rows

| ID(s) | Status | What changed |
|---|---|---|
| C1-01 | Fixed | `oddEvenMultFrames` writes its caption from the multiples it draws (`oddEvenWords`). For an odd k it ends "Some multiples of 5 are odd, and some are even." For an even k it ends "4 is even. Each group of 4 makes pairs, so every multiple of 4 is even." |
| E1-01 | Fixed | The "every even number past 2 is composite" follow-up is now "36 is even. 36 = 2 × ☐", with a new even number each time (Practice and Test). |
| E1-02 | Fixed | "To check 53, we try 3, 5, 7 and so on. At which number do we stop? ☐" is used in Practice, the Unit Test and the Module Test. |
| C1-02 + E1-04 | Fixed | The Yes/No done lines only state the decision: "Yes! We land on 48." / "Right! We hop over 30." / "Right! Something is left over." / "Right! One pair is missing." / "Yes! Maya found every pair." / Ben's composite: "Right! 49 has more than one factor pair." The brute force found 0 cases where an explain gives away the next step's answer. |
| C1-03 + E1-25 + E1-05 | Fixed | Every Check show-it now stops on the decision frame. **U1** Q2–Q4 play blind → decide ("We hop over 45."); Q4's follow-ups are 3 × 8 = ☐ and "Is 24 odd or even?". **U2** Q3 stops at the line for 6. Its show-it says "Watch: 3 is not a factor. 6 is not a factor. Then we try 7, and stop. Maya has every pair." The follow-ups are reordered so "7 × 7 = ☐" comes before the frame that shows 49. **U3** Q1 frames say "1 = 1 × 1. The numbers are the same, so 1 is not prime." (they no longer say "1 has one factor"). Q2 stops at the line for 3: "Watch: 23 is odd. 3 is not a factor. Then we stop." Q3 plays ten → decide: "The rest is groups of 3 too. Nothing is left over." Its follow-up is asked over the decide frame. **U4** Q1's follow-up is asked at `start`, and the join frame shows "5 + 3 = ?". Q2 uses 5-term frames, and the 6th-term step has its own 6-term frames. Q4 plays blind → decide. |
| C1-04 | Fixed | The hop line shows only the 0 and k ticks until a hop lands. It ends 1–3 multiples past n, at random. Each tick gets its number as the hop lands. |
| C1-05 | Fixed | New Watch step in the odd/even tab: the multiples of 4, "4 is even…". `LOOK.evenMult` points there. Claims come from `drawClaim`: a wrong claim says "even" 80% of the time and "odd" 20%, so the word "even" predicts Yes about 56% of the time (target ≤ 60%). A wrong claim is followed by "Type a multiple of 7 that is even." Any right number is accepted (`anyOfStep`). A right claim is followed by "4 × 8 = ☐", with the second factor drawn from 7, 8, 9, 11 or 12. |
| C1-06 + C1-23 | Fixed | "Factor or multiple?" step 2 asks "36 is a ☐ of 9." or "9 is a ☐ of 36.", and its buttons are shuffled. Step 3 is now "36 is also a multiple of 4. 4 × ☐ = 36" (c is never 1, a, b or n). The Check Q4 is now 5 × 6 = 30, ending with "30 is also a multiple of 3. 3 × ☐ = 30" (10). The Test `wordsQ` follow-up is the same "also a multiple" step. |
| C1-07 + E1-10 + C1-25 | Fixed | The Test's whole list runs 1–2 lines past the stop, at random. Those lines are right only when left empty (shared `blankAs`). The prompt reads "Find every factor pair of 54. On each line, tap check ✓, cross ✗ or stop 🛑. On a check ✓ line, type the other factor. Leave the other blanks empty." The note says "Leave any extra blanks empty." In Practice, about half the lists show the whole board from the start, with 1–2 empty lines past the stop ("You decide when to stop."). Every line still keeps its work (Q1). |
| C1-08 | Fixed | New `middleFrames(6)` after the 36 list: "Why do we stop? Look at 6 rows of 6." → "6 × 6 = 36. This is the middle." → "7 rows of 7 need 49 squares. 49 is past 36." → "Every pair after this turns around: 9 × 4 is 4 × 9. We found it already." `LOOK.stop` points at it. |
| C1-09 | Fixed (Q1) | Hints past the times table share by place (`placeHint`): "Share by place. 9 tens ÷ 3 = 3 tens. Then the ones: 6 ÷ 3." Tens that don't share evenly get "with 1 ten left over. 1 ten and 7 ones make 17 ones. Then 17 ones ÷ 2." This applies to ✓ lines, R lines, "Is d a factor?" and the "also a multiple" step. Near-100 lists now come 1 turn in 8, instead of 1 in 4. |
| C1-10 | Fixed | Practice and Test share `drawFeature`. A right claim's follow-up asks a term at a random place from the 4th to the 8th. A wrong claim's asks a term that does not fit, from the 3rd to the 8th. The follow-up never copies the printed start. The "multiple of the step" wrong claim stays, because it fails at every term. The explain now says "Right! One term does not fit." |
| C1-11 | Fixed | Way 1's three steps have `hideDoneUntil = 5` (way 2's last step). |
| C1-12 | Fixed | Half the sums draws ask "12 + 44. Is the sum odd or even?" with no kind words and no picture (`words: true`). The kinds come in the hint, and the picture comes with help. |
| C1-13 | Fixed | The pairs picture shows a term's ones digit only. Columns are at most 96 px, and terms are 22 px numerals. It is readable at 820×1180 (screenshots `u4-*`). |
| E1-03 | Fixed (lab-local) | Every spoken pick string says the word before the sign: "Tap check ✓, cross ✗ or stop 🛑."; "Count the check ✓ lines."; "Tap stop 🛑.". The shared `SYMBOLS` is unchanged (see "Decided"). |
| E1-06 | Fixed | The first Watch says "Start at 1. Add 3. This is the rule. Each number we get is a term." Then "1 is the 1st term. 4 is the 2nd term. The terms make a pattern." (`dotsFrames` teach). The Key Idea adds "Each number we get is a term." `vocabulary.md` is updated. |
| E1-07 | Fixed | "the square" is never said. The stop wording is "Stop when the number you try, times itself, is past 51." The hint is "A pair like 6 and 6, a number times itself, gives just 1." |
| E1-08 | Fixed | One group reads "1 group of 8". With 0 more groups, the middle is dropped: "85 = 10 groups of 8 + ☐", hint "10 groups of 8 is 80. What is left over?". The decide caption no longer names the rest (see the brute force). The shared `groupsSentence.ts` is unchanged. |
| E1-09 | Fixed (Q3) | The same words are used everywhere: "A prime has just one factor pair: 1 and itself. They are different numbers." For 1: "1 = 1 × 1. The numbers are the same, so 1 is not prime." "A prime has 2 factors" is gone. |
| E1-14 | Fixed (Q2) | Units 2–3 and the Tests say "the other factor": "9 is already the other factor of 8. You've reached the other half." / "What is the other factor? 6 × ☐ = 48" / "type the other factor". "Partner" is kept for dots only (Unit 4). `vocabulary.md` and `plan.md` are updated. |
| C1-15 | Fixed | Half the Practice "not a multiple" draws ask "n ÷ k = ☐ R ☐" after the between line (q is not printed). |
| C1-16 | Fixed | A "past the times table" Yes no longer asks q twice. |
| C1-17 | Fixed | The Look here lines are now "Look here. Count the factors of 1." / "Look here. Which numbers do we multiply? What do we get?" / "Look here. Is each multiple odd?". |
| C1-14 | Fixed | Pick Show me lines give the reason, never the next box's number: "9 is a factor of 72. Nothing is left over. Tap check ✓." / "2 is not a factor of 97. Something is left over. Tap cross ✗." |
| C1-20 | Fixed | Every Practice list ends with the all-factors line. Check Q2 (the list for 20) ends with it too. |
| C1-18 | Fixed | After a prime Yes, the follow-up is the stop question (its answer changes with n). Ben's right claims spread their stop numbers over 7, 9 and 11 (`drawBenPrime`). The "1 and 2" follow-ups now have the answers 1, a drawn number, 2, a drawn number, 3 and 1 (1 in 2 of 6). On a Test the claim's truth now takes turns with the sitting's other claims (`claimRight`). |
| C1-19 | Fixed | New 4th Watch tab "Start at 4. Add 6.": "The terms go even, even, even. Adding an even number keeps odd or even the same." Then "Start at 31. Subtract 4.": "We can subtract too. 4 is even, so the terms stay odd." It has a new spot `LOOK.even`. |
| C1-21 | Partly | The hop line and list text are bigger (22 px and 20 px scene text, with fewer labels), and the notes have their own row. There is no separate `compact` pair-column layout. In a pair column the text still scales to about 65%. |
| C1-22 + E1-17 | Fixed | "Some numbers are already crossed out." is said only when some are. The count step reads "The numbers that are not crossed out are the primes. How many are there from 11 to 30?" The Watch's first frame says "This is a sieve. It keeps the primes." |
| E1-11 | Fixed | Every "…" prompt is now a question: "5 + 3 is odd + odd. Is the sum odd or even?", "So is 51 prime or composite?", "After the 1st term, are the terms always odd or always even?", "So is the 12th term odd or even?", "When you add 5 each time, what happens?", "Count them: 1, 40, 2, 20, and so on.". |
| E1-12 | Fixed | "and on" → "and so on" everywhere. |
| E1-13 | Fixed | The Look here, Key Ideas and hints say "Stop when the number you try, times itself, is past 36." |
| E1-15 | Fixed | "not prime and not composite" in the claims and praise. |
| E1-18 | Fixed | Uses `plural()` ("97 has 1 factor pair."). |
| E1-19 | Fixed | The even line says "Tap check ✓ or cross ✗.", and the label is "Even and past 2?" everywhere. |
| E1-20 | Fixed | "Try 3, 5, 7 and so on, in order." |
| E1-21 | Fixed | "21 is the part past 70. How many groups of 7 is 21?"; "Count the 9s you landed on. 9 is the 1st one. Which one is 90?"; "Count the multiples you landed on."; U3 "9 is the part past 30." |
| E1-22 | Fixed | "24 = 12 pairs. Nothing is left over." (the Check Q4 follow-up is now 24). |
| E1-23 | Fixed | Maya's list is printed one pair per line (`mayaPrompt`) in Check Q3, Practice (the story, with the question as the step) and the Test. |
| E1-26 | Fixed | "Not yet. How many full groups? What is left over?" |
| E1-16 | Fixed | "Stage 10 is Stage 1, then 9 more groups of 3."; "Stage 4 has Stage 1, then 3 more groups of 2."; "Stage 1 is the start. Count the stages after it."; Key Idea "Stage 10 is Stage 1, then 9 more groups of the same size." |
| E1-24 | Fixed | "Right! One term does not fit."; "Way 2: use the pattern. Is 4 odd or even?"; title and label "Double, then add or subtract". |
| Out-of-lane (English §5) | Fixed | The Module Test has 5 questions per unit: Unit 3 gets a second `pcQ`, and Unit 4 drops `continueQ`. The total stays 20. About 1 sieve window in 4 is 1–20. It starts with "Is 1 prime? If not, cross it out.", then 2, 3, 5 and 7 are kept by the student. |
| C1-24 | Fixed | U3 Check Q2's last step: "Is 3 a factor of 23? 23 ÷ 3 = 7 R ☐" (2). |
| C1-27 | Fixed | The sums picture labels "The ones: 2 is even". No ones digit is 0. |
| C1-28 | Fixed | About a third of the "Factor or multiple?" draws are the Test's "Is 7 a factor of 84?" (no picture, title "Is it a factor?"). Yes is followed by "7 × ☐ = 84", and No by "n ÷ d = ☐ R ☐". |
| C1-29 | Fixed | Practice adds the rules start 4 and start 5 (both "add 2"); "always odd" is now right 6 times in 11. The Test adds start 1 and start 4 ("add 2"; 5 times in 9). |
| E1-27 … E1-32 | Fixed | Goal "Tell if a number is a multiple. Do it past the times table too."; "Close, or a multiple?"; "You solved 20 problems. Can you still find the primes up to 20?"; shell "Tell if a number is prime or composite."; the Test explains start with a capital, and the a = b wrap-up no longer repeats a number; the U1 story is "Multiples of 4."; Key Idea full sentences ("3 × 4 = 12. 3 and 4 are factors. They are a factor pair. 12 is the product."; "A number that is even and past 2 is composite."); Compare story "Start at 4. Add 3. Find out two ways: is the 12th term odd or even?". |

## Changed files

Lab (`src/pages/math-levels/MG8/`):
- `MG8_FactorsMultiplesAndPatternsLab.tsx` (Home line)
- `FactorsMultiplesAndPatternsLab/lib/fmLogic.ts`: `drawBenPrime`, `placeHint`, `drawClaim`, `drawFeature`, and 30 added to the numbers the Watch/Check already show
- `FactorsMultiplesAndPatternsLab/fmKit.tsx`: list whole-board mode, Test list past the stop, pick words, `anyOfStep`, `mayaPrompt`, sieve from 1, place hints
- `FactorsMultiplesAndPatternsLab/diagrams/fmScenes.tsx`: odd/even caption, hop line, groups decide, list text, `middleFrames`, sieve caption, `dotsFrames` teach / ones, `sumFrames` ones, tiles caption
- `FactorsMultiplesAndPatternsLab/units/Multiples.tsx`, `MultiplesTest.tsx`, `FactorPairs.tsx`, `FactorPairsTest.tsx`, `PrimeComposite.tsx`, `PrimeCompositeTest.tsx`, `NumberShapePatterns.tsx`, `NumberShapePatternsTest.tsx`, `ModuleTest.tsx`

Shared (additive, logged in `_planning/reviews/SHARED_FIXES_LOG.md`):
- `shared/engine/types.ts`: `BoardCell.blankAs`
- `shared/engine/StepProblem.tsx` and `shared/components/StepLines.tsx` read `blankAs ?? 0`. No other lab sets it, so they grade exactly as before.

Planning:
- `_planning/Grade-4/FactorsMultiplesAndPatternsLab/plan.md`: the other factor, the middle, the prime definition, the new Check numbers, Practice kinds, sieve, Module Test.
- `_planning/Grade-4/FactorsMultiplesAndPatternsLab/vocabulary.md`: the other factor, the middle, the stop wording, prime, neither, sieve, rule/term/pattern, more groups. The "Words this lab avoids" list adds "the square" and "partner (for a factor)". Each entry is tagged with its source row and grade.
- `_planning/reviews/LAB_STATUS.md`: MG8 Factors set to "In review: round 1 fixes applied".

Not touched: `units/*Old.tsx`, `cfu.tsx`, `FactorRainbow.tsx`, the lab map, `labOrder.ts`, `levelSubsections.ts`, `LevelFilesPage.tsx`, `PracticeSessionPage.tsx`.

## Verification

- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` passes.
- **ESLint** on every touched file: 0 errors. The only warnings are react-refresh "only-export-components", the same as before.
- **Build:** `npx vite build` passes (run again after the last edit).
- **Brute force:** a Node bundle of the four units and the Module Test.
  - Coverage: 1,000 draws per Practice kind, and 1,000 full sittings for each Unit Test and the Module Test.
  - **Text scan:** 0 hits for "R 0", "0 groups" / "1 groups", "neither … nor", "…", "and on", "partner of", "type the partner" and "A prime has 2 factors".
  - **Yes share:** 46–55% in every Practice Yes/No kind (isMult 46, past 48, near 55, claim 50, allFound 51, words/isFactor 50, pc 51, looksPrime 46, oneTwo 50, feature 50).
    - On Tests, each claim slot takes turns within a sitting (`claimRight`), so a sitting is half Yes.
    - `oneTwoQ` used to sit at 66% / 30% on its two slots. It now takes turns too.
  - **Explain leaks:** 0. The run first found one: Ben's "Right! 7 is a factor of 49." above "Write a factor pair of 49". It was fixed.
  - **Ask-frame leaks:** 0 real ones. The run first found one: the groups decide caption "7 is less than 8" sat above "87 = 10 groups of 8 + ☐". The caption now says "The rest is less than 8." The other hits are false positives:
    - the R step after the between line, which shows the student's own just-typed products (the C1-15 design);
    - "Try 7." in a list;
    - the "9" in "a + 9 × b".
  - **Fixed answers:** every typed follow-up varies, with two exceptions that are a fact or are given: "Which prime is even?" (2) and "Which is the next prime after 2?" (3), which share their claim with 4 others.
    - One fixed answer was found and fixed: Ben's "49 = 7 × ☐" and "21 = 3 × ☐" were always 7. They are now "Write a factor pair of 49 that is not 1 and 49." (any order accepted).
    - Not leaks, by design: list lines whose answer is fixed by position ("Try 1" is always ✓), and the sums odd/even pick once its kind words are printed.
  - **Check replays:** these are JSX, so they were not brute-forced. Each was walked by hand against the C1-03 table (see the C1-03 row).
- **English check** (`node scripts/english-check.cjs --grade 4` on all lab files): 593 strings, 0 sentences over the length limit (median 6 words). 42 flags, all known:
  - 31 "left over", which is binding;
  - "plural" false positives on "1 and N";
  - 3 if-first hints ("If not, …");
  - 2 "not a factor" choices.
  - The one passive ("is made of pairs") was rewritten to "makes pairs".
- **Headless Edge** (CDP, Node 22) at 1180×820 and 820×1180: 0 console errors and no sideways scroll on every screen. 44 screenshots are in `screenshots/round-1-fixes/`:
  - the Explore + Check for each unit;
  - the 36 Watch on "6 × 6 = 36. This is the middle.";
  - U4 Watch "term" frames and the "Start at 4. Add 6." tab;
  - U2 Practice whole-board list, Maya, words, is-a-factor;
  - U3 Practice pc, Ben, 1 and 2, the sieve from 1;
  - U4 double, feature, sums, compare;
  - the Test whole list (two empty lines past the stop), the Test Maya and Ben.
  - The temporary harness (`fm-harness.html`, `src/fmHarness.tsx`), the brute-force and screenshot scripts, and the Edge profiles are deleted.

## Decided while Mr. Lee was away

1. **E1-03 (the voice and ✓ ✗ 🛑):** fixed in this lab's strings ("Tap check ✓, cross ✗ or stop 🛑."), not in the shared `SYMBOLS`. A grep found ✓/✗ in 79 other lab files, mostly badges ("✓ Finished") and feedback marks. A global "check"/"cross" reading would change how those sound.
   - Where to look: Unit 2 Practice, Factor pairs: the pick prompt. Code: `fmKit.tsx` `pickPrompt`/`pickShow` (lines ~108–127).
   - How often: every list line.
2. **C1-07 (whole-board Practice):** half the Practice lists (`coin()`) show every line name and pick box from the start, plus 1–2 empty lines past the stop. A line's boxes still open only after its tap, and every line keeps its work (Q1).
   - Where to look: Practice → Factor pairs, story "You decide when to stop.".
   - Code: `FactorPairs.tsx` `listProblem`; `fmKit.tsx` `buildList({ whole })`.
3. **C1-05 (balancing claims):** 80% of the wrong claims say "even" and 20% say "odd". Equal halves would have left "even → Yes" right 75% of the time. This mix gives about 56%. "every multiple of k is odd" is always No, but it comes in only about 10% of draws.
   - Code: `fmLogic.ts` `drawClaim`.
4. **U1 Check Q4 follow-ups:** they use 24 ("3 × 8 = ☐", "Is 24 odd or even?"), a multiple past the row on screen, so nothing is copied.
5. **U2 Check Q4:** now 5 × 6 = 30, ending with "30 is also a multiple of 3. 3 × ☐ = 30". The nudge reads "Each row of 6 is 2 groups of 3." 30 was added to the numbers the Watch/Check already show, so Practice doesn't draw it.
6. **"Factor or multiple?" step 3 (C1-06):** "n is also a multiple of c. c × ☐ = n" with c a factor other than 1, a, b and n. n with no such factor (such as 5 × 7) is redrawn. The fix list also offered "Skip count by b to n. How many skips?"; it was not used because it copies a printed number.
7. **C1-28:** the plain "Is d a factor of n?" draw sits inside the "Factor or multiple?" bucket (1 in 3), not in a new bucket, so the required buckets don't change.
8. **C1-18 "1 and 2" follow-ups:**
   - "1 is composite" → "A composite has more than one factor pair. 12 = 1 × 12 = 3 × ☐" (drawn);
   - "2 is prime" → "Which is the next prime after 2? ☐" (3);
   - "1 is prime" → factors of 1 (1);
   - "every prime is odd" → 2;
   - "1 is not prime and not composite" → 1.
9. **Module Test balance:** Unit 4 loses `continueQ`, its easiest kind; `doubleQ` already checks continuing a rule. Unit 3 gains a second `pcQ`.
10. **C1-10 "multiple of the step" wrong claims:** kept. When the start is not a multiple of the step, every term fails, so a later term can always be asked.
11. **Sieve from 1:** about 1 window in 4 (`coin(0.25)`) is 1–20, starting with a "cross out 1" step.
12. **Ben's q ≤ 10 composites (found by the brute force):** "Write a factor pair of 49 that is not 1 and 49." replaces "49 = 7 × ☐". The only numbers drawn here were 21 and 49, so the answer was always 7.

## Noticed, not fixed

- **List speech names a number past the times table:** the list Watch and help speak lines like "Try 3. 3 × 12 = 36. 36 = 10 groups of 3 + 2 groups of 3 = 12 groups of 3."
  - Where: Unit 2 Watch, the factor pairs of 36, step 4; code `fmScenes.tsx` `listLineText`.
  - It is long but correct, and it predates round 1.
- **Blank first frame in the Unit 4 Watch:** the 4th tab's second example ("Start at 31. Subtract 4.") opens on an empty picture with only its caption. Every `dotsFrames` start frame does this, including the existing "Start at 5. Add 5." tab.
  - Where: Explore → "Start at 4. Add 6." step 8.
- **C1-21 (only part done):** the pair columns still scale the 520–540 px scenes to about 65%. A real `compact` layout would be a shared player change, so it was left for round 2 to judge from the new screenshots.
- **One fact answer left:** "Which prime is even?" (2) is always 2, because it is a fact. It is one of 6 claims.
