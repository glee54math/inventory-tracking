# MG5 Even/Odd & Arrays: round 1 merged fix list (2026-12-03)

- Inputs: `round-1-curriculum.md` (0 B · 2 M · 8 Mi · 6 P), `round-1-english.md` (0 B · 3 M · 21 Mi · 14 P).
- Mr. Lee is away (7 h). "Ask user" items were **decided while Mr. Lee was away** from the saved rules
  and are marked **[away]** so he can reverse them.
- Constraint for the fixer (unchanged from the build): no edits under `MG2/` or to shared files
  (`shared/*`), LAB_STATUS, glossary or rule files. A shared change goes on the "to move to shared
  later" list instead.
- Totals: 45 items → **Fix 41 · Skip 4**. Majors: 5 (all Fix).

| ID(s) | Sev | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| C1-01 | Major | U1 Explore Now you try `DeterminingOddAndEven.tsx:285-302`; Practice/Test pictures `Frames.tsx:170` | Student never pairs counters; rows of 5 work against pairing | Fix **[away]** (option a) | Now you try gets a **"Make a pair" button**: each tap slides the next 2 counters into a pair column, says "Pairs: N", greys out at 0–1 left; the left-over counter is ringed violet. Practice "rows" buckets draw counters in **2 lined-up rows** (pair columns), left-over sticks out; mixed-up bucket and Test pictures unchanged. Check 1 starts with 10 counters (14 moves to a later Practice/Test spot or stays out). |
| C1-02 | Major | U2 Test `EvenNumbersAsEqualAddendsTest.tsx:27-117` vs Practice | 6/10 Test items have no picture; Practice always has counters | Fix | `evenSplitProblem` and `canSplitProblem`: ~1 in 3 draws are word-only ("Write 16 as equal addends." / "Can 15 split into equal addends?"); counters appear after the 1st wrong try (`pointing(help,0)`), pairs on Show me. Same idea for U3 largerArray and U4 addByRows: sometimes "4 rows. 5 in each row." with the picture only as help. |
| E1-01 | Major | ~30 lines U1/U3/U4 ("2s", "5s", "How many 3s did you add?" `ArraysAsEqualAddendEquations.tsx:120`) | Voice may say "two s" | Fix (local) | Shared `mathSpeech.ts` is off-limits now → in the lab: wherever a component accepts a spoken override (`speak`), speak "twos/threes/fours/fives"; where it doesn't, write the word on screen ("How many threes did you add?", "Skip count by fives"). Add "map 1s–9s in mathSpeech.ts" to the to-move-to-shared list. |
| E1-33 | Major | U4 title, goal `:549`, Practice `:383,:406`, Tests, Module Test | *equation* never taught | Fix | Last frame of the rows-equation example + Watch key line: "3 + 3 + 3 + 3 = 12 is an equation. It is a number sentence." Key idea first line: "An equation is a number sentence, like 3 + 3 + 3 + 3 = 12." Goal: "Write an equation for an array. 4 rows of 3: 3 + 3 + 3 + 3 = 12." Add to vocabulary. |
| E1-34 | Major | U4 Practice Build `:466`; Test `ArraysAsEqualAddendEquationsTest.tsx:68`; Module Test | Picture buttons speak "A: 3 rows of 4" | Fix | Spoken/aria label = the letter only; "3 rows of 4" only in the after-answer explain. |
| C1-04 + E1-out-of-lane | Minor | U1 Check 1, 2, 4 show-its (`:76,:116,:208`); U2 Check 3 (`:205,:218`); U1 Check 3 twin first picture | Show-it plays past the step, reveals follow-ups; twin's first picture rings the left-over | Fix | Slice show-its to the step: `pairUpFrames(...).slice(0, P + 1)`; U2 Check 3 stops at "Split each pair."; twin opens without the ring. |
| C1-03 | Minor | U4 Lee step 1 `:506`, Build step 1 `:443`; U1 step 1 `:351`; U3 Turn it Show me `:468` | Practice Show me plays past the step | Fix | Slice as listed in C1-03 (play.slice(0,-1); buildFrames slice to rows+1; pairUp slice to P+1); U3 Turn it Show me plays `arrayAddFrames(r,c,"row","total")` for the array asked. |
| C1-05 + E1-15 | Minor | U1 Check 2 `:118`; U2 `:234`; U4 Check 4 `:234`; U1 `:101,:131` | Wrong-answer lines say the answer | Fix | U1/U2: "Look again. Does every counter have a partner?"; U4: "Count the 2s. Each 2 is one row."; U1 `:101/:131`: "An odd number has 1 left over. Here none are left over." / "An even number has none left over. Here 1 is left over." |
| C1-06 + E1-29 + E1-31 | Minor | U3 Check 3 `RectangularArraysFindingTotal.tsx:141-186`; Test `:95-97`; Module Test | "A has 10 too" gives away same total; 3 two-part buttons blur when read aloud | Fix **[away]** | Keep 2 rows of 5 vs 5 rows of 2 **[away]** (Explore Turn it is 3×4/4×3; a 3×4 Check could copy it). Steps: rows in picture A (2) → rows in picture B (5) → how many in each row of B (2) → "How many squares are in picture A?" (10) → "How many squares are in picture B?" (10) → Yes/No "Same total?" (Yes) → Yes/No "Do A and B look the same?" (No), twins per the help ladder. Test/Module Test: the same two Yes/No questions in place of the 3 buttons. |
| C1-07 + E1-32 | Minor | `Frames.tsx:648-668`; key idea `:499` | Turn it says "12" instead of showing the adding | Fix | Under A: 4 + 4 + 4 = 12; under B: 3 + 3 + 3 + 3 = 12. Caption before last: "A has 3 rows. B has 4 rows." Key idea: "3 rows of 4 is 12. 4 rows of 3 is 12. Same total. Different picture." |
| C1-08 + E1-24 | Minor | U2 `splitStep` hint `:353` (fix case `:469-475`); Check `:64` | Hint says split pairs; picture has rows | Fix | `splitStep` optional hint; fix case: "Move some from the bottom row up. Make the rows the same." Other hint: "Count the pairs. Split each pair. 1 goes on top. 1 goes below." |
| C1-09 | Minor | U3 `rowsColsProblem` `:415-453` | Never adds both ways | Fix | Last typed step: "Add the rows. How many in all?" with rows banded blue. |
| C1-10 | Minor | U4 `eqStep` `:345-353` | Box count gives away the number of addends | Fix | Typed step first: "How many rows (columns)? That is how many addends." Named mistake for typing the size: "That is how many in one row." Then the boxes. |
| C1-11 | Polish | U3 `:351,:438`; U4 `:472,:526` | "Skip count by 3s/4s" with no fallback | Fix | "Add {n} for each row: {n}, then {n} more …"; "Skip count by {n}" kept only for 2s/5s (spoken per E1-01). |
| C1-12 | Polish | U3 `:326`; Test `:24` | 2×2 lets rows+columns pass | Fix | Replace [2,2] with [2,4] in both pools. |
| C1-13 + E1-28 + E1-07 + E1-17 + E1-13 | Minor | Steppers U3 `:299-300`, U4 `:321-322`; `Frames.tsx:220,:377,:582,:595,:609`; U1 Test `:28,:66,:141` | "1 rows", "1 counters", "1 pairs", "Skip count by 1s" | Fix | Row/column steppers start at 2; singular/plural everywhere a count can be 1 ("1 counter", "1 pair", "1 row"). |
| C1-14 | Polish | U3 Check 1; U4 Check 2 | Look here shows the Check's number in the flipped role | Fix (U3 only) | U3 Check 1 → 4 rows of 2 (each row 2, rows 4, total 8). U4 Check 2 left as is (Skip, low risk). |
| C1-15 | Polish | U2 Explore 12 example | Link to doubles | Fix | Add caption "6 + 6 is a double." |
| C1-16 | Polish | MG5 `PlayShowOnRight` | Turn on right-answer show-it? | Skip **[away]** | Waits for Mr. Lee's all-labs rollout decision. |
| E1-02 + E1-30 | Minor | U3 Check `:144,:174`; Practice `:467-473`; Test `:64,:71,:95` | Lone "A" may be spoken "uh" | Fix | Say "picture A / picture B" ("Turn picture A. You get picture B."); Practice explain: "Picture B has more rows. The pictures are different." |
| E1-03 | Minor | `_planning/Grade-2/EvenOddAndArraysLab/vocabulary.md` | Out of date, not in board format | Fix | Rewrite in MG1's format (Unit sections with file:line, Shell, "Words this lab avoids on purpose": multiply, times, groups of, remainder → rows of, left over; Findings). Include pair, partner, left over, addend, equal addends, array, row, column, equation, number sentence, total, skip count, double. |
| E1-04 | Polish | U1 Count by 2s tab `Frames.tsx:321,:324` | Two names for one idea | Fix | "Skip count by 2s" (spoken "twos"). |
| E1-05 | Polish | Shell `:456` | "Click again" | Fix | "Tap again to clear all stars". |
| E1-06 | Polish | U2/U4 "Lee" stories | Teacher's name | Skip **[away]** | Keep "Lee"; Mr. Lee to say if he wants "Leo". |
| E1-08 | Minor | U1 Check 3 `:143,:156` | "Did the number change?" ambiguous | Fix | "…Did the number of counters change?" |
| E1-09 | Minor | U1 `:152,:165` | Passive | Fix | "Watch. Mix them up. We did not add any. We did not take any away. Still 10." |
| E1-10 | Minor | U1 Check 4 `:205` | Quote inside 4 sentences | Fix | "Mia says 16 is even because it ends in 6. Pair them up. How many are left over?" |
| E1-11 | Minor | `Frames.tsx:326` | "Each one is even" | Fix | "All in pairs. Every number here is even." |
| E1-12 | Minor | U1 key idea `:421` | "It stays odd or even." | Fix | "Odd stays odd. Even stays even." |
| E1-14 | Polish | U1 goal `:416` | Run-together | Fix | "Pair up the counters. None left over: even. 1 left over: odd." |
| E1-16 | Polish | `Frames.tsx:220` | *pair* not defined | Fix | "8 counters. A pair is 2. Pair them up." |
| E1-18 + E1-23 | Minor | U2 `:203,:216,:528`; Test `:97,:112`; label `:578` | "Can 7 be two equal addends?" | Fix | "Can 7 split into equal addends?" / "Which number splits into equal addends?"; Practice label "Can it split?" |
| E1-19 | Minor | U2 `:65` | *whole* / "2 same parts" | Fix | "That is all of them. Count the pairs." |
| E1-20 | Minor | U2 key idea `:568-569` | Relative clause, dangling "them" | Fix | "7 and 7 are equal addends. They are the same. 14 = 7 + 7." / "Pair up the counters. Split each pair. An even number splits into equal addends. An odd number has 1 left over. It has no equal addends." |
| E1-21 + E1-36 | Minor | `Frames.tsx:412`; U4 `:58,:553`, Build tab `:682` | *addend* never explained; two meanings | Fix | Caption before `:412`: "6 and 6 are the numbers we add. They are addends." Build tab / Look here: "Each 4 is a row." |
| E1-22 | Minor | U2 wrap-up `:547` | "5 + 4 are not the same" | Fix | "{n} is odd. It has no equal addends. {P+1} and {P} are not the same." |
| E1-25 | Polish | U2 `:100` | Order | Fix | "Yes! 8 and 8 are equal addends. 16 is even." |
| E1-26 | Polish | U2 Test `:86` | "That is not equal addends." | Fix | "Lee wrote 12 = 5 + 7. 5 and 7 are not the same. Fix it." (generated). |
| E1-27 | Minor | U3 Explore `Frames.tsx:582`, key line `:263` | *array* never said in Explore | Fix | "This is an array. 3 rows. 4 in each row." (+ key line). |
| E1-35 | Minor | U4 Check 2 `:129` | Long run-on sum | Fix | "Look at 5 + 5 + 5. Look at 3 + 3 + 3 + 3 + 3. Do both match this array?" |
| E1-37 | Polish | U4 Check 4 `:225` | Order | Fix | "Each row has 2. Which array shows 2 + 2 + 2 + 2? A, B or C?" |
| E1-38 | Polish | U4 Test `:107` | Possessive | Fix | "The rows of an array make 4 + 4 + 4. How many in all?" |
| E-out-of-lane (U1 Test) | Minor | `DeterminingOddAndEvenTest.tsx:115` | Prompt states "13 is odd" then asks it | Fix | "Sam had 13 counters in pairs and 1 left over. He mixed them up. Is 13 odd or even now?" → must not name odd/even in the prompt; state the counters only. |
| E-out-of-lane (U2 nudge) | Polish | U2 Check `:73` "The parts are the same." | Near-answer nudge | Skip | Equal parts IS the idea being checked; the nudge restates the rule, not the number. |
| E-out-of-lane (Test hints) | — | Test hints never shown | — | Skip | No effect today. |

## Proposed rule / guideline changes (wait for Stage 6, Mr. Lee approves)
Curriculum (builder):
1. Action on objects done by the student at least once in Explore; picture layout must not fight the action (no rows of 5 for pairing). K–3. (C1 §7.1)
2. A no-picture Test question needs a no-picture Practice draw of the same skill, picture as help after a miss. All grades. (C1 §7.2)
3. Practice Show me stops at the step asked (slice frames). All grades. (C1 §7.3)
English (reference files):
4. traps §8: "2s/5s" spoken "twos/fives" (map 1s–9s in mathSpeech). All grades.
5. checklist §3: picture-button spoken label = letter only. All grades.
6. traps §2: a capital letter as a name ("A has 10") → "Picture A". All grades.
7. grade-2.md: addend, equal addends, equation ("An equation is a number sentence."). Grade 2.

## To move to shared later (after the MG2 review)
- `mathSpeech.ts`: 1s–9s → ones…nines (E1-01).
- From the build: `Frames.tsx` players; number pad for the ratio step; picture-choice with A/B/C letters.

## Fixer "Needs decision" answers (2026-12-03, decided while Mr. Lee was away) [away]
1. Unit 3 Test stays 10 questions and Module Test 20: dropping "which has more rows" (U3 Test) and the turned-array total (Module Test) to make room for the two Yes/No questions — accepted.
2. U1 Check 3 uses 14 counters (Check 1 now uses 10) — accepted.
3. No twins on Yes/No follow-up steps until the shared KCheck supports them — accepted; on the to-move-to-shared list.
