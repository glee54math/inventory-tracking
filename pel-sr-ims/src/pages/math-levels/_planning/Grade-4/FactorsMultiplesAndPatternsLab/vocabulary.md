# Vocabulary — MG8 Factors, Multiples & Patterns

- **Level:** MG8 · **Lab:** Factors, Multiples & Patterns (`FactorsMultiplesAndPatternsLab`) · **Grade:** 4 · **Standards:** 4.OA.4, 4.OA.5
- **Written:** 2026-12-13 (round-0 rebuild). **Updated:** 2026-12-13 after review rounds 1–3 (E3-10); 2026-12-15 round 4 (Mr. Lee's own test: D1 stop, place labels, tens sticks, step-ups).
- **Assumes known from earlier labs:** MG7 Multiplication Foundations (rows, groups of, ×, skip count, arrays), MG7 Division (÷, groups sentence "56 = 5 groups of 7 + ☐ groups of 7"), MG8 Dividing Bigger Numbers (left over, remainder, R, "the biggest times fact that fits"), odd / even (MG2–MG5), ☐ (spoken "blank").
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.

Paths are relative to `src/pages/math-levels/MG8/FactorsMultiplesAndPatternsLab/` (`fmScenes.tsx` = `diagrams/fmScenes.tsx`).

## Shell / all units

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| left over / R ("34 ÷ 4 = 8 R 2") | From MG8 Dividing Bigger Numbers; Unit 1 Watch: "34 ÷ 4 = 8 R 2. 2 is left over. Not a multiple." (`hopsFrames`) | Units 1–3 | 2B. Never R 0: with nothing left over the answer is just the number and there is no R box (`rPair`) |
| groups sentence ("91 = 10 groups of 7 + ☐ groups of 7 = ☐ groups of 7") | Unit 1 Watch tab "Past the times table: 84 and 7" (`groupsFrames`) | Units 1–3 past the times table | 3A. ONE line, starts at 10 groups (shared `fillIn`) |
| times table ("past the times table") | Unit 1 Watch tab | Units 1–3 hints | Means past 10 × the number |
| ✓ / ✗ / 🛑 (said "check", "cross", "stop") | Unit 2 Watch "The factor pairs of 36" (`listFrames`) | Units 2–3 lists | The pick box's spoken words come from `PICK_SAY` (BoardCell.signSay). Round 3 (E3-01/E3-02): Show me lines and the Test review write the word, then the sign ("Try 3. Cross ✗.", "Try 9. Stop 🛑.", "Try 10. Empty."), so the voice says each decision |
| Sam / Maya / Ben | Claim names | Sam: Units 1 and 4 claims; Maya: Unit 2 lists; Ben: Unit 3 primes | One name, one role (`CHECKER`) |

## Unit 1: Multiples

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| multiple (NEW to this lab's focus) | Watch A: "Skip count by 4. Each number we land on is a multiple of 4." "4 × 7 = 28, so 28 is a multiple of 4." (`chartFrames`) | all units | "They go on and on." |
| skip count | Watch A; Check Q1 "Skip count by 9: 63, 72, 81, ☐" | Units 1–2 | |
| hop / land on / hop over | Watch B number line (`hopsFrames`) | Unit 1, Unit 4 Q4 | |
| between ("45 is between 42 and 48") | Watch B: "4 × 8 = 32 and 4 × 9 = 36. 34 is between." | Units 1–3 (✗ lines) | 7A |
| odd / even multiples | Watch tab "Odd and even multiples" (multiples of 5), and multiples of 4 (the even case, round 1, C1-05) | Check Q4, "Is Sam right?" | Odd orange, even blue |
| just before and just after ("Find the multiples of 7 just before and just after 60.") | Unit 1 hint "What is the last multiple before 60? What is the next one?" | "Is it a multiple?" / "Close, or a multiple?" No draws with all-blank between lines | Round 3, E3-06 (MG8 Factors, grade 4): the prompt names which two multiples, so only one filling is true |

## Unit 2: Factor Pairs

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| factor (NEW) | Watch A: "3 and 4 are factors of 12. Factors are the numbers we multiply." (`arrayFrames` teach) | Units 2–3 | 4B: asked in Check Q1 and Q4 |
| product (NEW) | Watch A: "12 is the product. The product is the answer when we multiply." | Unit 2 | 4B: Check Q1 "What is 18 called?" |
| factor pair (NEW) | Watch A: "3 and 4 are a factor pair of 12." | Units 2–3 | 4B |
| rows of / in each row | Arrays (rows blue, in each row orange, total violet) | Unit 2 | 5A; past 48 a labeled box |
| the other factor | Watch D (72): "Try 9. 72 ÷ 9 = 8. 8 was already tried. Stop." (round 4, D1); Test and Practice whole list: "Type the other factor only on a check ✓ line." | Units 2–3, Tests | Round 1, Mr. Lee Q2 (E1-14, MG8 Factors, grade 4): "partner" means a dot's partner only (MG5, Unit 4); the factor meaning uses "the other factor" |
| The other factor is 6 itself. Stop. (a square) | Watch B after the list for 36 (`middleFrames`): "6 × 6 = 36. The other factor is 6 itself, so we stop." | Units 2–3 lists of squares (49, 64, 81 …) | Round 4, D1: replaces "This is the middle." and "49 is past 36." |
| stop line ("72 ÷ 9 = 8. 8 was already tried. Stop.") | Watch D, every list | Units 2–3 lists | Round 4, D1. Round 3, C3-06 (lead, option B) still holds on the whole list: ✓ with the other factor on that line, then 🛑 on the next line, also counts; 🛑 stays the taught short way |
| all the factors, smallest to biggest | Watch B last frame | Every Unit 2 Practice list (round 1, C1-20), Check Q2's list, Tests | 6A |
| the whole list: "Find every factor pair of 60. Go in order. Tap check ✓, cross ✗ or stop 🛑. Type the other factor only on a check ✓ line. After stop 🛑, leave the next lines empty." | Practice "Factor pairs: the whole list" (the story, above the board) and the Unit 2 / Module Test prompt | Unit 2 Practice (about half the lists), Tests | Round 2, C2-01 + E2-01; round 3, E3-07 ("the next lines") and C3-01 (directions above the board in Practice) |
| the Try 9 line | Whole-list feedback ("Look again at the Try 9 line.") | Unit 2 Practice whole list | Round 3, E3-03: names a line without quotes |
| a multiple of each factor | Watch tab "24 is a multiple of each factor" (`multEachFrames`) | Check Q4, "Factor or multiple?" | |

## Unit 3: Prime or Composite

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| prime (NEW) | Watch A: "7 has just one factor pair: 1 and 7. They are different numbers. 7 is prime." | Unit 3 | Round 1, Mr. Lee Q3 (E1-09, MG8 Factors, grade 4 up): one definition everywhere, "A prime has just one factor pair: 1 and itself. They are different numbers." For 1: "1 = 1 × 1. The numbers are the same, so 1 is not prime." Never "A prime has 2 factors" |
| composite (NEW) | Watch A: "8 has more than one factor pair. 8 is composite." | Unit 3 | |
| neither | Watch B: "1 is not prime and not composite. It is neither." | Unit 3 | Round 1, E1-15: claims and praise say "not prime and not composite" (no "neither … nor") |
| the only even prime | Watch B | "1 and 2" | Round 3, C3-07: a wrong tap's replay stops before this line when the follow-up asks "Which prime is even?" |
| the smallest composite | "1 and 2" follow-up "Which is the smallest composite? ☐" (hint: "Try 2, 3, 4 and so on.") | "1 and 2", Tests | Round 2; round 3, E3-08 dropped "1 is not composite." from the prompt |
| the other number / already tried ("Stop when the other number is one you already tried.") | Unit 2 Watch "When to stop (72)": "Try 9. 72 ÷ 9 = 8. 8 was already tried. Stop."; Unit 3 Watch "Is 37 prime?": "37 ÷ 7 = 5 R 2. 5 was already tried. Stop." | Units 2–3: list stop lines, Key Ideas, hints, Look here, the stop question, Is Ben right?, Tests | Round 4, Mr. Lee D1 (grade 4 up). Replaces "Even and past 2?", "times itself is past n", "the other half", "the middle" |
| sieve / cross out / circle / keep | Watch tab "The primes up to 50" (`sieveFrames`): "This is a sieve. It keeps the primes." "Circle 2. Cross out the other multiples of 2." | Sieve Practice: "Keep 2. Cross out the other multiples of 2." (round 2, E2-03); "Is every multiple of 7 here crossed out already?" (round 3, E3-04); "You crossed out 9 and 15." (E3-05) | 10C. Round 1, E1-17: the word is taught in the Watch |
| P / C / N | Sort prompt: "Tap P for prime, C for composite, N for neither." | Sort, Test | Spoken "P, prime" etc. (`KIND_SAY`). Round 3: the answer chip and Test review say "17: P, prime." (`sortText`) |

## Unit 4: Number and Shape Patterns

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| 1st, 2nd, 3rd … under each term | Every term picture (`dotsFrames`, `farFrames`), small and grey | Unit 4 | Round 4, item 15 |
| 1 ten, 0 ones (tens sticks) | Term pictures from 10: blue tens sticks, then the ones as pairs ("2 tens, 3 ones") | Unit 4 | Round 4, item 22: replaces "no ones" / "There are no ones." |
| Stage 10 is Stage 1 plus ☐ more stages. | Check Q3 and Growing shape step-up; Watch B "Stage 10 is Stage 1 plus 9 more stages." | Growing shape | Round 4, item 18 |
| Stage 10 is 10 groups of 4 (start = the number each stage adds) | Watch B 3rd example (Stage 1 = 3, add 3) | Growing shape (about half the draws) | Round 4, item 20 |
| A double is always ☐. / Even + 1 is always ☐. / Odd + odd is always ☐. | Watch A pairs picture | Double, Odd or even sums | Round 4, item 23 (asking the reasons) |
| Way 2: use the odd, even pattern. | Compare ways | Unit 4 | Round 4, item 24 |
| rule / term / pattern | Watch A (`dotsFrames` teach): "Start at 1. Add 3. This is the rule. Each number we get is a term." / "1 is the 1st term. 4 is the 2nd term. The terms make a pattern." | Unit 4 | Round 1, E1-06. "the 12th term" (ordinals: `nth`) |
| pairs picture ("one dot has no partner") | Watch A (`dotsFrames`) | Unit 4 | 13A. Round 3, E3-09; round 4, item 22: a term from 10 says "2 tens, 0 ones" with blue tens sticks |
| odd + odd is even (and the other sums) | Watch A after the terms (`sumFrames` 7 + 3, 4 + 3, 4 + 6) | Check Q1, "Odd or even sums" | 13A note |
| The rule never said odd or even. | Watch A | Unit 4 features | |
| double it, then add | "Double, then add or subtract" title (round 1, E1-24) | Unit 4 | 12A. "Double means times 2." in a diagnose |
| more groups (Stage 10 is Stage 1, then 9 more groups of 3) | Watch B far frame | Growing shape | Round 1, E1-16: "adds" is never a noun |
| stage / tiles / table | Watch B (`tilesFrames`) | Growing shape, Check Q3 | 15B: "Stage 10 = 4 + 9 × 3" |
| switches odd and even | Watch tab "Start at 5. Add 5." | Compare ways | |
| Way 1 / Way 2, "Which way did you like?" | Compare ways (shared ComparePick) | Unit 4 | 14A, not graded |

## Words this lab avoids on purpose

| Word | Why | Instead |
|---|---|---|
| divisible | Not a grade-4 word here | "a multiple of", "nothing left over" |
| rainbow / arcs | 6A: never arcs or outside-in | the list in order |
| square number / "the square", "the middle", "times itself", "past n", "the other half" | Round 4, Mr. Lee D1: the stop is said one way | "Stop when the other number is one you already tried."; "The other factor is 7 itself." |
| partner (for a factor) | Round 1, Mr. Lee Q2: "partner" is a dot's partner only | "the other factor" |
| sequence | 4.OA.5 uses pattern | pattern, term |
| R 0 | Mr. Lee 2026-12-12 | just the number |

## Findings

- "left over" is flagged by the English check as a trap phrase; it is kept on purpose (2B) and always follows a number or "nothing is".
- Round 4 (D1): the prime list tries 2, 3, 4, … like Unit 2 (the odd-number-only list is gone).

## Stop redesign (2026-12-17)
The ✓ / ✗ / 🛑 rows above are history. Now: ✓ / ✗ only (said "check", "cross"); "I found them all" (✋, said as words); "No factor. I can stop" (Unit 3); the line note "7 is less than 8: you already tried 7."; "Leave extra boxes blank."; the Test prompt "Find every factor pair of 60. Try 1, 2, 3 and so on. Tap check ✓ or cross ✗ on each line. Type the other number on a check ✓ line. When you have every pair, tap I found them all. Then tap Done."; "Does Maya need to try 5?" with reasons "The other number would be less than 5. Maya already has every pair." / "The other number would be bigger than 5. There could be a new pair."
