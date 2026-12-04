# Vocabulary — MG5 Extending Addition & Subtraction ("Adding and Subtracting to 1000")

- **Level:** MG5 · **Lab:** Extending Addition & Subtraction (`ExtendingAdditionAndSubtractionLab`) · **Grade:** 2 · **Standards:** 2.OA.2, 2.NBT.5–9, CA 2.NBT.7.1
- **Written:** 2026-12-03, from the round-0 rebuild (approved mockup + Mr. Lee's decisions in `_planning/reviews/MG5_ExtendingAdditionAndSubtractionLab/look-2026-12-03.md`). Unit order: 1 Fast Facts to 20 → 2 Add or Subtract 10 or 100 → 3 Adding Two-Digit Numbers → 4 Adding and Subtracting Within 1000 → 5 Why It Works.
- **Assumes known from earlier labs:** `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md` (make a ten, think addition, count on, fact family), `_planning/Grade-1/PlaceValueTo120Lab/vocabulary.md` (tens, ones, a new ten, 10 more / 10 less), `_planning/Grade-2/PlaceValueTo1000Lab/vocabulary.md` (hundreds, big square / stick / cube, the place frame "4 hundreds, ☐ tens and 3 ones", count by 10s and 100s, *digit* / "3 digits", *worth* ("What are 7 tens worth?")). Round 1 (E1-04): *digit* is known from Place Value to 1000 (used in "Adding Two-Digit Numbers").
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.
- **Round 1 fixes (2026-12-03):** *digit*, *worth* and *make sense* listed as known / taught; *side by side*, *flip*, *in his head*, *dashed* and "Did the number change?" moved to "avoids"; Practice uses the Check's new-tens frame; Unit 4 adds "What do you break first?" and "Are there enough tens?" to more Practice; Unit 5 Practice adds "What did Mia forget?".
- **Round 2 fixes (2026-12-03):** "What do you break first?" → "Do you need to break something first?" (Yes, a ten / Yes, a hundred / No; E2-02); "What did Mia forget?" → "What went wrong?" with choices checked against the numbers (E2-01); "Fill its ten" → "Make 10 first" (E2-08); "14 ones make a new ten" → "14 ones is 1 ten and 4 ones" (E2-13); "Now there is 1 hundred." / "Now there are no tens." (E2-03); "gets" (one tense) in every claim (E2-12); new Practice step "How many ones / tens are there now?" in every take-away (C2-01); "Did the amount change?" now also judges someone's trade (C2-06).
- **Round 3 fixes (2026-12-03):** someone's trade is now a claim: "Ana makes a new ten. She writes 5 tens and 8 ones. Is she right?" (C3-01 + E3-02; "Did the amount change?" is back to the Check only); a wrong claim's wrap-up "Ana made a mistake. A new ten keeps the amount: 48."; the take-away re-count steps name the step before ("No need to break. How many ones are there?" / "Break a ten. How many ones are there now?", same for tens; E3-01); "Her answer is 10 too small." is now also said in the explain (E3-03).

Paths below are relative to `src/pages/math-levels/MG5/ExtendingAdditionAndSubtractionLab/`. Colors: hundreds green, tens blue, ones orange, violet for pieces that move / are new / are broken (`diagrams/easColors.tsx`, `diagrams/Moves.tsx`).

## Unit 1: Fast Facts to 20

Not rebuilt (Mr. Lee's decision 6: `units/WithinTwentyFluency.tsx` and its Test are untouched). Its words are MG2's (make a ten, think addition, count on, fact family). It is the only unit that still uses `<select>` answers.

## Unit 2: Add or Subtract 10 or 100

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| 1 more ten / 1 more hundred | Explore pair 463 + 10 \| 463 + 100: violet stick / big square slides in, caption "1 more ten." (`diagrams/Moves.tsx` shiftFrames) | Explore, Check show-its, Practice Show me | |
| Only the tens change / Only the hundreds change | Explore end caption + narration (`units/MentalMathTenHundred.tsx:228`) | Explore, Check Q1, Practice explain | |
| Which place changes? | Check Q1 pick (hundreds / tens / ones) `units/MentalMathTenHundred.tsx:76`; Practice `:440`; Test `MentalMathTenHundredTest.tsx:54` | Check, Practice, Test | Option words colored by place (not in Test) |
| 10 tens make a new hundred | Explore tab 395 + 10; Check Q2 (290 + 10) | Explore, Check, Practice (cross buckets) | Same words as Units 3–4 |
| How many hundreds are there now? | Practice cross / edge buckets `:419`; Test `MentalMathTenHundredTest.tsx:97` | Practice, Test | Replaces "How many tens are in N?" (banned) |
| No tens / 1 hundred is 10 tens | Explore tab 402 − 10; Check Q3 (604 − 10) | Explore, Check, Practice | Leads into Unit 4's "Break a hundred" |
| 10 hundreds make 1000 | Explore tab "900 + 100" (round 1, C1-11a); Now you try reaches 1000 | Explore, Practice edge, Test | |
| Is Sam right? / Sam finds 463 + 10. | Check Q4 (type 486 + 100 first, then judge); Practice claim bucket ("Sam finds …", round 1 E1-05); Test claimQuestion | Check, Practice, Test | Story never prints the right answer before it is typed |

## Unit 3: Adding Two-Digit Numbers

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| Add the tens / Add the ones | Check prompts "Add the tens: 40 + 30 = ☐" (blue / orange); Practice steps | Check, Practice, Test hints | |
| Put the tens together / Put the ones together | Explore captions: sticks and cubes slide into one pile (`diagrams/Moves.tsx` addFrames) | Explore, Show me | |
| Tens: 30 + 20 = 50. Ones: 8 + 5 = 13. 50 + 13 = 63. | Written work under every picture (Explore 38 + 25) | Explore, Check done, Practice explain | Mr. Lee's decision 3 |
| 10 ones make a new ten / a new ten | Explore 38 + 25 and 16 + 27 + 19 (violet bundle) | all | From MG1/MG2 |
| 10 more ones make another new ten | Explore 16 + 27 + 19 (22 ones) | Explore, Practice manyOnes | |
| ☐ new tens and 3 ones | Check Q3 "23 ones make ☐ new tens and 3 ones." | Check, Practice manyOnes (same frame since round 1, C1-14), Test newTensQuestion (same frame) | Never 22 or 33 ones (the frame would print the answer) |
| Find a ten first / Look at the ones. Which two make 10? | Explore tab 23 + 15 + 17 + 25; Check Q4 pick; Practice findTen | Explore, Check, Practice, Test | Make-a-ten from MG2. Round 1 (E1-09): *ones* is never a pronoun ("Which ones make 10?" is gone) |
| Keep 7 whole. Make 10 first. Then add the rest. | MG2's make-a-ten words, as the hint for two ones over 10 (round 1, C1-12; round 2, E2-08: was "Fill its ten") | Check, Practice hints (Units 3–5) | Count on only when the ones make 10 or less |
| 10 ones make a new ten. Then 10 more ones make another. | Hint for "☐ new tens" (round 2, E2-09: was "Make a ten from each 10 ones") | Check Q3, Practice manyOnes | 20 / 30 ones: "30 ones make ☐ new tens." (no "and 0 ones", E2-10) |
| Count the new ten too | Wrong-answer reason (total − 10) | Check, Practice | |
| You wrote 7, then 13. | Wrong-answer reason for 713-type answers (round 1, E1-02; was "side by side") | Check, Practice | |

## Unit 4: Adding and Subtracting Within 1000

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| Add the hundreds / Hundreds: 200 + 100 = 300 | Explore 256 + 137; Check Q1 | all | Green |
| 10 tens make a new hundred | Explore tab 275 + 148 | Explore, Practice add3Both | |
| Take away the ones / tens / hundreds | Explore 352 − 127; Practice steps | Explore, Check, Practice | "take away" (not "subtract") in student text |
| Not enough ones / Are there enough ones to take away 7? | Explore caption "Only 2 ones. Not enough."; Check Q2 pick (62 − 27) | Explore, Check, Practice sub2, Test enoughOnesQuestion | Yes/No balanced in Practice and Test. "No ones. Not enough." when there are 0 |
| Are there enough tens to take away 5 tens? | Explore caption "Only 2 tens. Not enough." (352 − 127 has none; 305 − 127, Practice sub3 / sub3BreakHundred) | Practice | Round 1 (C1-03): asked in sub3 too, Yes or No by the numbers |
| Not 7 − 2. Break a ten. Then do 12 − 7. | Wrong-answer line for the "take the small one from the big one" mistake (round 1, C1-06 / E1-14; was "Do not flip them") | Check Q2, Q3; Practice | Names the wrong fact, then the right one, in operation order |
| Start at 12. Take away 7. | Hint for the ones (round 1, E1-16; was "Take 7 away from 12") | Check, Practice | Operation order |
| Break a ten into 10 ones / 1 ten is 10 ones | Explore 352 − 127 (violet stick turns into 10 cubes) | all | Replaces "borrow" |
| No tens. Break a hundred into 10 tens. / 1 hundred is 10 tens | Explore tab 305 − 127; Check Q3 (403 − 158) | all | |
| Do you need to break something first? (Yes, a ten / Yes, a hundred / No) | Check Q3 step 2; Practice sub3 (a ten / No) and sub3ZeroTens (a hundred) | Check, Practice | Round 2 (E2-02): was "What do you break first?" (it took for granted that something breaks) |
| Break a ten. How many ones are there now? / No need to break. How many ones are there? (tens: Break a hundred. … / You broke a ten for the ones. … / No need to break. How many tens are there?) | Practice: asked in every take-away, broken or not (round 2, C2-01) | Practice | After a break: "4 ones and 10 more is 14 ones."; no break: "No need to break. Still 8 ones." Round 3 (E3-01): the prompt names the step before, so "now" has one reading; typing the take-away result → "Do not take away yet. Count the ones." |
| You broke a hundred. Now there is 1 hundred. / Now there are no tens. | Wrong-answer reasons (round 2, E2-03) | Check, Practice | The verb agrees; never "there are 1" / "there are 0" |
| 403 = 4 hundreds, ☐ tens and 3 ones | Check Q3; Practice sub3ZeroTens (any of the three places, round 1); Test enoughOnes explain ("62 = 6 tens and 2 ones", E1-19) | Check, Practice, Test | PV place frame. "the empty spot" (was "dashed spot") |
| close to (a hundred) | Explore tab "About how much?" (two number lines, a dot, the near end ringed) | Explore, Check Q4, Practice estimate, Test ("Each number is close to a hundred. Add those hundreds.") | Never "round" (decision 4) |
| About how much? / About 700 | same | same | The estimate is never shown before it is asked |
| Does it make sense? / No. It is too big. / No. It is too small. | Check Q4 step 3; Explore tab "Too big? Too small?" (178 + 409: Ben gets 887, too big; Sam gets 287, too small; round 1 C1-11b, round 2 C2-12 / E2-05); Practice estimate ("Ana adds … and gets …"); Test makesSenseQuestion | Explore, Check, Practice, Test | 3 answers, a third each. *make sense* is taught here. Round 2 (C2-02): a "Yes" answer is always close to the estimate by the "Which hundred is it close to?" rule |

## Unit 5: Why It Works

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| the same amount / Still 13 | Explore 13 ones → 1 ten and 3 ones (`units/ExplainingStrategies.tsx`) | all | |
| Did the amount change? / Is 3 tens and 4 ones the same as 34? | Check Q1 step 3 (twin 1 ten 12 ones); Practice trade (half "the same as", Yes / No by the numbers) | Check, Practice, Test sameAmountQuestion | Round 1 (E1-23): *amount*, not *number*. Round 2 (C2-06) put "Did the amount change?" on someone's trade; round 3 (C3-01 + E3-02) made that a claim (next row) |
| Ben makes a new ten. He writes 4 tens and 4 ones. Is he right? / Ben made a mistake. A new ten keeps the amount. | Practice trade, the other half (right claim Yes, wrong claim No: the new piece counted twice, or a ten broken into 1 one) | Practice | Round 3 (C3-01 + E3-02): a claim is worded as a claim ("writes"), not as a fact; the wrap-up names the mistake. Also "A new hundred keeps the amount" / "Breaking a ten keeps the amount" |
| Mia writes 46 + 38 = 714 | Explore pair right side (46 + 38): Mia's answer in red, then "14 ones is 1 ten and 4 ones" → 84 | Explore, Check Q2 (57 + 26 = 713), Practice critique | Round 1 (E1-27): says what she wrote. Round 2 (E2-13): "14 ones is 1 ten and 4 ones" (not "14 ones make a new ten") |
| Is Mia right? / Is he right? | Check Q2 (types 13, 3, 83 first); Practice critique (types ones + total first, then "Sam gets 74. Is he right?") | Check, Practice, Test | Round 2 (E2-12): "gets", one tense everywhere |
| Swap them. The same total. | Explore tab 26 + 48 = 48 + 26 (the two rows trade places) | Explore, Check Q3, Practice order, Test | |
| Do they have the same total? | Check Q3 (now before the second sum); Practice order (before the second sum; half the pairs change one number → No); Practice title "Same total?" | Check, Practice, Test | Round 1 (E1-26): *they*, not *it* |
| Sam's way (add the tens, then the ones) | Check Q4 (52 + 37, 58 + 37; "The ones made 15. Did Sam's way still work?") | Check | |
| What went wrong? She wrote 13 for the ones. / Her answer is 10 too small. / She did not add the tens. | Practice critique 4th step when the answer is wrong; Test whatWrongQuestion (both mistakes, half each) | Practice, Test | Round 2 (E2-01 + C2-05): was "What did Mia forget? To make / To count the new ten" (two near-twins). The third choice is false for both mistakes |
| Mia made a new ten. 13 ones = 1 ten and ☐ ones. | Practice critique 4th step when the answer is right (round 2, C2-01) | Practice | Every critique problem has 4 steps |

## Shell / all units

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| Adding and Subtracting to 1000 | Lab title (`MG5_ExtendingAdditionAndSubtractionLab.tsx`) | Shell | |
| Watch / Now you try / Show what you know! / Look here | Shared components | Explore, Check | |
| big square / stick / cube | Pictures only (labels from PV) | all | Hundreds / tens / ones |
| Try one like it | Shared retry | Practice | |

## Words this lab avoids on purpose

| Word | Why | Instead |
|---|---|---|
| carry, carrying | Column method is grade 4 (decision 3) | "10 ones make a new ten", "10 tens make a new hundred" |
| borrow | same | "Break a ten into 10 ones", "Break a hundred into 10 tens" |
| regroup, regrouping | same; returns in MG6 Place Value & Fluency to 1000, Unit 3 | "make a new ten", "break a ten" |
| column, "the digit below the line" | same | place sums written as "Tens: … Ones: …" |
| side by side | Idiom (round 1, E1-02) | "You wrote 7, then 13." |
| flip | Not taught (round 1, E1-14) | "Not 7 − 2. … Then do 12 − 7." |
| in his head | Idiom (round 1, E1-05) | "Sam finds 463 + 10." |
| dashed (spot) | Not a grade-2 word (round 1, E1-22) | "the empty spot" |
| Did the number change? | *number* can mean the count of sticks (round 1, E1-23) | "Did the amount change?" |
| Which ones make 10? / Look for ones that make 10. | *ones* read as a pronoun (round 1, E1-09; round 2, E2-06 for the Watch tab) | "Look at the ones. Which two make 10?" / "Find two that make 10." |
| What do you break first? | Takes for granted that something breaks (round 2, E2-02) | "Do you need to break something first?" |
| What did Mia forget? / To make a new ten / To count the new ten | The two choices differ by one verb (round 2, E2-01) | "What went wrong?" with choices checked against the numbers |
| Fill its ten | *its* points at nothing (no ten frame) (round 2, E2-08) | "Make 10 first." |
| round, rounding, nearest hundred | Grade 3 (decision 4) | "close to", "About how much?" |
| subtract (in student text) | Grade-2 reading load | "take away". Round 1 (E1-01): Home line and Practice titles fixed; the lab and unit titles still say *subtract* (waiting for Mr. Lee) |
| How many tens are in 403? | Ambiguous (40 tens) — banned | place frame "403 = 4 hundreds, ☐ tens and 3 ones" |
| In 2nd grade… | No grade references | — |

Carry, borrow and regroup come back in MG6 Place Value & Fluency to 1000, Unit 3.

## Findings

1. "a new ten" now has two meanings across the lab: the violet stick made from 10 cubes (Units 3–5) and "1 more ten" when adding 10 (Unit 2). Unit 2 says "1 more ten", not "a new ten", except when 10 tens make a new hundred — kept apart on purpose.
2. Unit 1 still uses MG2-era `<select>` answers and its own words; it was out of scope (decision 6).
3. "Sam's way" (Unit 5 Check Q4) is the only place a strategy is named after a person; Practice does not use it.
