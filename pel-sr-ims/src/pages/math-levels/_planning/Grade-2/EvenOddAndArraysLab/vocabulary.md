# Vocabulary — MG5 Even/Odd & Arrays

- **Level:** MG5 · **Lab:** Even/Odd & Arrays (`EvenOddAndArraysLab`) · **Grade:** 2 · **Standards:** 2.OA.3 (Units 1–2), 2.OA.4 (Units 3–4)
- **Written:** 2026-12-03 (round-0 build list), rewritten 2026-12-03 in the board format after the round-1 fixes (E1-03); line refs refreshed after the round-3 fixes (E3-59), checked against the current code. Unit order: 1 Odd or Even → 2 Equal Addends → 3 Arrays: How Many in All? → 4 Arrays and Equations.
- **Assumes known from earlier labs:** MG2 Add/Subtract Within 20 → MG1 Place Value to 120 → MK lists (`_planning/Grade-1/…/vocabulary.md`, `_planning/Grade-K/…/vocabulary.md`): count, count on, how many, in all, the same, add, +, =, total, number sentence, ☐ / box (spoken "blank"), row (MG1 chart rows), double (MG2), part, top / bottom.
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.

Paths below are relative to `src/pages/math-levels/MG5/EvenOddAndArraysLab/` (`Frames.tsx` = `diagrams/Frames.tsx`; unit files in `units/`).

## Unit 1: Odd or Even

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| pair / pairs / "A pair is 2." | Explore first caption "8 counters. A pair is 2. Pair them up." `Frames.tsx:287`; pairs outlined in light blue, "Pairs: 1, 2, 3, 4" `:288`; Now you try "Make a pair" button `DeterminingOddAndEven.tsx:295–330` | all | Spoken like *pear*; always said over two outlined counters, no fruit anywhere in the lab |
| Pair them up. / Make a pair | Explore captions `Frames.tsx:287`; Now you try (the student pairs, round 1 C1-01) `DeterminingOddAndEven.tsx:324`; CFU / Practice prompts "Pair them up. How many pairs?" | all | |
| partner / no partner | CFU nudge "Look for a counter with no partner." `DeterminingOddAndEven.tsx:91`; wrong-answer "Does every counter have a partner?" `:121`, `:214` | CFU, Practice | |
| left over / none left over / 1 is left over | Explore "4 pairs. 1 is left over." with a violet ring `Frames.tsx:291–292`; key idea `DeterminingOddAndEven.tsx:474` | all | Violet word in Explore / CFU / Practice; plain in Tests |
| even | "None left over." → "8 is even." Explore `Frames.tsx:292–306`; key idea `:474` | all | Also means "the same" in everyday English; here always tied to "none left over" |
| odd | "1 is left over." → "9 is odd." Explore; key idea `:474` | all | Also means "strange"; the picture always shows the ringed counter |
| Mix them up. / Pair them again. / Still 12. | Explore tab "Mix them up" `Frames.tsx:368–395`; Look here `DeterminingOddAndEven.tsx:48`; CFU 3 show-it "We did not add any. We did not take any away." `:155` | Explore, CFU, Practice ("Sam mixed up his counters."), Test | Key idea "Odd stays odd. Even stays even." `:475` |
| skip count by 2s | Explore tab "Skip count by 2s" `DeterminingOddAndEven.tsx:276`; captions "Skip count by 2s: 2, 4, 6" `Frames.tsx:445–448` | Explore | Round 1 (E1-04): one name, as in Units 3–4. Spoken "twos" |
| last digits / end in 0, 2, 4, 6 or 8 | Explore tab "Look at the last digits." `Frames.tsx:451`; "Even numbers end in 0, 2, 4, 6 or 8." `:458`; "Not sure? Pair them up." `:463` | Explore | Noticed from the pairs, never the reason (Mr. Lee decision 2) |
| counter / counters | Explore "8 counters."; Now you try "Pick how many counters." beside the "Counters" stepper `DeterminingOddAndEven.tsx:343` (round 2, E2-49) | all | "1 counter" (round 1, E1-07) |
| rows of 5 / "The last one in a row can pair with the next row." | Practice step-1 hint, only when the counters are drawn in rows of 5 (larger groups, and small groups of 6+, about half the time; round 3, C3-01 / C3-03 / E3-55) `DeterminingOddAndEven.tsx:413`; after a wrong try the picture keeps the rows of 5 and draws each pair, with a line from the end of a row to the start of the next (`rowsPairedFrame`, `Frames.tsx:331`) | Practice (rows of 5 also on the Test and Checks 2 and 4) | Replaces "Pair across the rows too." (*across* means along a row in Units 3–4) |

## Unit 2: Equal Addends

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| Split each pair. | Explore 12: each pair splits, top blue, bottom orange `Frames.tsx:506`; CFU nudge "Count the pairs. Split each pair. 1 goes on top. 1 goes below." `EvenNumbersAsEqualAddends.tsx:41` | all | |
| addend / addends | Explore "6 and 6 are the numbers we add. They are addends." `Frames.tsx:540` (round 1, E1-21) | Units 2 and 4 | New in 2nd grade |
| equal addends | Explore "They are equal addends." `Frames.tsx:541`; key idea "7 and 7 are equal addends. They are the same. 14 = 7 + 7." `EvenNumbersAsEqualAddends.tsx:654` | all | |
| double | Explore "6 + 6 is a double." `Frames.tsx:542` (round 1, C1-15) | Explore | From MG2 doubles |
| splits into equal addends / Can it split? | Key idea "An even number splits into equal addends." `:655`; Practice title "Can it split?" `:586`, `:615`; prompt "Can 15 split into equal addends?" `:549` (words-only step 1 explains with the reason only: "Yes. 16 is even." / "No. 15 is odd." `:561`, round 3 E3-53); Test `EvenNumbersAsEqualAddendsTest.tsx:97`, "Which number splits into equal addends?" | Practice, Test, key idea | Round 1 (E1-18): replaces "Can 7 be two equal addends?" |
| first part / second part | CFU "Type the first part." `:179`, `:197`; "Type the second part." | CFU | Blue / orange words |
| top row / bottom row | Explore tab 6 + 8: "The bottom row has 2 more." (`fixFrames`); "Move some from the bottom row up." `EvenNumbersAsEqualAddends.tsx:185`, `:203` | Explore, CFU, Practice | |
| Fix it. / Make them the same. | CFU 2 "Make them the same. 10 = ☐ + ☐." `:197`; Practice "Fix it. 16 = ☐ + ☐. Use equal addends." `:515`; Test "Lee wrote 12 = 5 + 7. 5 and 7 are not the same. Fix it." | CFU, Practice, Test | |

## Unit 3: Arrays: How Many in All?

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| array | Explore first caption "This is an array. 3 rows. 4 in each row." (`arrayAddFrames` intro) and key line `RectangularArraysFindingTotal.tsx:333` (round 1, E1-27); key idea `:692` | all | |
| row (goes across) | Explore rows example (blue bands); CFU nudge "A row goes across." | Units 3–4 | Blue |
| column (goes up and down) | Explore columns example (orange); Look here "A column goes up and down." `:68`; key idea `:692` | Units 3–4 | Orange |
| in all / total / Same total. | "12 in all." Explore; "Same total. Different picture." Turn it; CFU 3 "Do picture A and picture B have the same total?" `:236` | all | Violet |
| skip count by 2s / 5s | Explore key line "Add 4 for each row. Skip count by 4s: 4, 8, 12. 12 in all." `:333` (round 2, E2-51); help lines use "Skip count by" only for 2s and 5s, else "Add 4 for each row: 4, then 4 more …" (round 1, C1-11) | Explore, CFU, Practice | Spoken "twos", "fours", "fives" through `Ns` (`Frames.tsx`, round 1 E1-01) |
| rows of ("3 rows of 4") | Explore Turn it tags; key idea `:694` | Units 3–4 | Used instead of "groups of" |
| Turn it. / picture A, picture B | Explore Turn it: "Put them side by side. Picture A and picture B.", "Add the rows of picture A. 4 + 4 + 4 = 12.", "Picture A has 3 rows. Picture B has 4 rows." (`turnFrames`); Practice title "Picture A and picture B" (round 3, E3-56; the Practice list label stays "Turn it") `RectangularArraysFindingTotal.tsx:597`, "Picture A is 3 rows of 4. Picture B is 4 rows of 3." + "Do picture A and picture B have the same total?" `:625` / "Are picture A and picture B the same picture?" `:634` (round 2, C2-03; round 3, E3-58; "Turn picture A. You get picture B." in the turned explain) `turnedProblem`; Test `RectangularArraysFindingTotalTest.tsx:110–126` | Explore, CFU, Practice, Test | Round 1 (E1-02): never a lone "A" (voice may say "uh") |
| Same picture. / Different picture. | Turn it last caption; CFU 3 "Are picture A and picture B the same picture?" `:246`; Practice `:634`; Test sameTotal "Are they the same picture?" `RectangularArraysFindingTotalTest.tsx:123` (round 3, E3-58: replaces "look the same?"). When picture B has the same number of rows as A but a different row (round 3, C3-04), the help is "Count one row in each picture." / "Picture A has 4 in each row. Picture B has 5." | CFU, Practice, Test | |
| square / squares | CFU "How many squares in each row?" | all | |

## Unit 4: Arrays and Equations

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| equation / number sentence | Explore rows example last frame "This is an equation. 3 + 3 + 3 + 3 = 12. It is a number sentence." (round 2, E2-43) (`arrayAddFrames` eqWord) and key line `ArraysAsEqualAddendEquations.tsx:332`; key idea `:689` (round 1, E1-33) | title, Practice ("Write an equation."), Test | 2.OA.4 says "write an equation"; earlier labs said *number sentence* |
| addend (one for each row) | Look here "Each row gives one addend." `:57`; Practice "Each row gives one addend. How many rows?" `:470` (round 1, C1-10; round 2, E2-44); "Is Lee right?" step 1 explain "Yes. Each row gives one addend." / "No. One addend for each row." `:653` (round 3, E3-54); key idea `:690` | all | The addend is how many in ONE row; the count of addends is the rows |
| Each 4 is a row. / Build it. | Explore tab "Build it. Each 4 is a row." (`buildFrames`, tab `:345–347`); Look here `:59` (round 1, E1-36) | Explore, CFU | |
| Row 2: 3 more. | Explore rows example captions | Explore | |

## Shell / all units

Grade-2 shell (`MG5/MG5_EvenOddAndArraysLab.tsx`): title "Can everyone find a partner?" and "Pair up to find odd and even. Split even numbers into equal addends. Add the rows of an array." (`:87–88`), "Tap again to clear all stars" (`:456`, round 1 E1-05), plus the shared words (Explore / Practice / Test, Watch, Now you try, Check, Show me, Look here, Try one like it, Mixed, Module Test). ☐ is shown as a box and spoken "blank". Story names: Sam, Mia, Ana, Lee (E1-06: Lee kept, Mr. Lee to decide).

## Words this lab avoids on purpose

| Avoided | Used instead | Why |
|---|---|---|
| multiply, times, ×, product, factor | "rows of", "add the rows", equal addends with + | 2.OA.4 is addition; *multiply* is 3rd grade |
| groups of | "rows of" | One word per idea; arrays only |
| remainder, divisible | "left over" | 3rd–4th grade words |
| whole (for the total) | "all of them", "in all" | Heard as *hole* (E1-19) |
| "Count by 2s" | "Skip count by 2s" | One name for one idea (E1-04) |
| "A has 10" (lone letter) | "Picture A has 10" | The voice can read a lone "A" as "uh" (E1-02) |
| 1s–9s spoken as "four s" | `Ns` span: "4s" on screen, "fours" to the voice | Until shared `mathSpeech.ts` maps 1s–9s (E1-01) |

## Findings

1. **"Pair" sounds like "pear".** Always said over two outlined counters; no fruit in the lab. Check on the iPad voice.
2. **"Skip count by 4s" in Explore** (Mr. Lee decision 3) is shown with the running total 4, 8, 12; help lines only say "skip count" for 2s and 5s (grade-2 skip counts), else "Add 4 for each row".
3. **Lone "A" / "B" still on picture letters and choice buttons** ("Which one shows a column? A, B or C?", button letters). Mid-sentence and on buttons these are usually read "ay"; check on the iPad.
4. **"equation" is now taught once** in Unit 4 Explore ("It is a number sentence."); earlier labs use *number sentence* only.
5. **Tab labels are plain strings:** "Skip count by 2s" (Unit 1 tab) has no spoken override; if "Read all" reads tab labels, the voice may say "2 s" there until the shared fix.
