# Vocabulary — MG7 Multiplication Foundations

- **Level:** MG7 · **Lab:** Multiplication Foundations (`MultiplicationFoundationsLab`) · **Grade:** 3 · **Standards:** 3.OA.1 (Unit 1), 3.OA.3 (Unit 2), 3.OA.5 (Unit 3), 3.OA.7 (Unit 4), 3.OA.9 (Unit 5), 3.NBT.3 (Unit 6)
- **Written:** 2026-12-06 (round-0 build); rewritten in the board format in round 1 (E1-19). Unit order (decision 3A): 1 What × Means → 2 Word Problems → 3 Turn It and Break It Apart → 4 Facts → 5 Patterns → 6 Multiplying by Tens (moved in from MG6 Place Value; keeps its own words).
- **Assumes known from earlier labs:** `LAB_NEEDS` = MG5 Even/Odd & Arrays + MG6 Place Value & Fluency to 1000: row (goes across), column, rows of, array, in all / total, skip count by 2s / 5s / 10s, equal, pair / partner, even / odd, double, tens / hundreds, digit, add, take away, count on, ☐ (spoken "blank").
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.
- **Round 1 fixes (2026-12-06):** rows marked *(r1)* changed in round 1 (`_planning/reviews/MG7_MultiplicationFoundationsLab/round-1-fixes.md`).

Paths below are relative to `src/pages/math-levels/MG7/MultiplicationFoundationsLab/` (`mfScenes.tsx` = `diagrams/mfScenes.tsx`; unit files in `units/`).

## Unit 1: What Multiplication Means

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| equal groups | Watch "3 bags of 4": every bag gets the same number of dots (`groupsScene`, `mfScenes.tsx:57`); Key Idea "Equal groups each have the same number of dots." *(r1)* | all | |
| in each / in each bag | Watch: the bags appear first, then "How many in each bag?" and the labels come in (`mfScenes.tsx:110`) *(r1, C1-06)* | all | The first number is the groups (decision 5A) |
| × / times | Watch "We write it with the times sign. We say 3 times 4." (`mfScenes.tsx:169`) | all | Decision 1A |
| groups of | "3 groups of 4"; Check "What does 3 × 4 mean?" (3 groups of 4 / 4 groups of 3 / 3 + 4) *(r1)* | all | |
| row / Each row is a group | Watch tab "Rows" (`mfScenes.tsx:190`) | Units 1–6 | From MG5; here a row is a group (decision 2A) |
| not equal groups | Watch tab "Equal groups and not equal groups" (`mfScenes.tsx:296`) | Unit 1, Unit 2 add-or-multiply | Then we add |

## Unit 2: Word Problems

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| holds / Each box holds… | Watch tab "Each bag holds 10" (`mfScenes.tsx:110`); Practice "Each box holds…" *(r1, E1-23)* | Unit 2 | |
| What are the groups? | Check Q1 pick (the boxes / the eggs) *(r1, C1-03)* | Unit 2 Check, Practice | Asks the role, not a copied number |
| end to end | Watch "Lay them end to end." (`mfScenes.tsx:476`) | Unit 2 lengths | No ruler (decision 9A) |
| feet / inches / long | Stories "Each ribbon is 5 feet long." (`mfScenes.tsx:447`, `MultiplicationWordProblemsTest.tsx:35`) | Unit 2 | See Findings: from MG5 Measurement |
| add or multiply | Watch: a group joins another (add) vs. equal groups (multiply) (`mfScenes.tsx:394`) | Unit 2 | |
| times as many | Watch tab "Mia has 3 stickers. Jo has 4 times as many." = 4 groups of 3 (`mfScenes.tsx:497`); Practice "What does 4 times as many mean here?" *(r1)* | Unit 2 | Decision 8B; no "half as many" *(r1, G-2)* |

## Unit 3: Turn It and Break It Apart

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| turn it | Watch "Turn it." (`mfScenes.tsx:584`), every dot stays | Units 3, 5 | No property names (7A) |
| the same total | Watch "The same total." | Units 3, 5 | Practice "Which is the same total as 4 × 7?" *(r1, C1-13)* |
| break it apart / cut / part | Watch "Cut after 5." green part and pink part; "Each part keeps all the rows." (`PropertiesOfMultiplication.tsx:39`) | Unit 3 | Key Idea "any cut works" *(r1)* |
| Multiply two numbers first. Pick two that are easy. | Watch "Three numbers" (`mfScenes.tsx:730`); Practice "Which two first?" *(r1, C1-14)* | Unit 3 | Replaces "an easy pair" *(r1, E1-05)* |
| tray | Three-number pictures, "Each tray has 2 rows of 5." | Unit 3 | |

## Unit 4: Facts

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| start from a fact you know | Key Idea; Practice "Which fact will you start from?" *(r1, C1-21)* | Unit 4 | |
| double it | Watch "4 × 6: double the 2s"; "Double it: 2 more rows, 14 more." (`mfScenes.tsx:967`) *(r1, E1-21)* | Units 3, 4 | "double" is from MG2 / MG5 |
| Each column has 5 / Each column is a ten | Watch tabs "5 × 6: skip count the columns" and "10 × 6: 6 tens" *(r1, C1-20)*; `mfLogic.ts:273` | Unit 4 | "column" is from MG5 |
| take away 1 row | Watch "9 rows is 10 rows take away 1 row." (`mfScenes.tsx:899`) | Unit 4 | Never "add a zero" (11A) |
| square | Watch "7 rows of 7 is a square." (`mfScenes.tsx:926`) | Unit 4 | |
| 1 more in each row | Watch "7 × 8: the square and 1 more" | Unit 4 | |
| facts that are close | Practice "Facts that are close get mixed up."; Check Q4 "Close facts get mixed up." *(r1, E1-10)* | Unit 4 | Replaces "near fact" |
| Fact Warm-up / A clock will time you. | Practice button; start card "10 facts. A clock will time you. Go fast, and get them right." *(r1, E1-20)* | Units 4–6 Practice | Read aloud; the facts themselves are silent |

## Unit 5: Patterns

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| times table / times fact | Twins Watch "This is a times table. Each spot shows a times fact." (`mfScenes.tsx` `twinsScene`) *(r1, E1-15; r2, E2-35)* | Units 5, 6 | |
| down the side / across the top | "The first number is down the side. The second number is across the top." *(r1, E1-14)* | Unit 5 | |
| column of the times table / each step down | Watch "The 6s column": "Each step down is one more group of 6." (`mfScenes.tsx:1053`) | Unit 5 | |
| even / odd, partner | Watch "3 groups of 5": "Can every dot find a partner?"; "Odd × odd is odd." *(r1, E1-01)* | Unit 5 | From MG5 Even/Odd (decision 12A) |
| twin / across the line | Watch "They are twins across the line."; "Most answers have a twin." (`mfScenes.tsx:1232`) *(r1, E1-13)* | Unit 5 | |
| the digits add to 9 | Watch "The 9s" (`mfScenes.tsx:1309`) | Unit 5 | "digit" is from MG6 Place Value |
| missing digit | Check Q4 and Practice "The 9s": "9 × 9 = 8☐. Type the missing digit." *(r3, E3-43)* | Unit 5 | Uses "digit" from MG6 Place Value |

## Shell / all units

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| Find equal groups in word problems. | Home line (`MG7_MultiplicationFoundationsLab.tsx:135`) *(r1, E1-22)* | Home | Was "Find × in word problems." |
| Look here | Check help pointer | all | Shared |

## Words this lab avoids on purpose

| Avoided | Used instead | Why |
|---|---|---|
| commutative / associative / distributive | turn it, multiply two numbers first, break it apart | Decision 7A: no property names |
| parentheses | "Multiply two numbers first." | Decision 7A |
| add a zero | "10 rows of 6 is 6 tens: 60." | Decision 11A |
| ruler | "Lay them end to end." | Decision 9A |
| near fact | facts that are close | Never taught *(r1, E1-10)* |
| pair (as "an easy pair") | two numbers | *(r1, E1-05)* |
| half as many | — | Later comparison; lead's call *(r1, G-2)* |
| factor / product | the numbers / the answer | Not needed at this level |

## Findings

- **From MG5 Measurement, not in `LAB_NEEDS`:** feet / inches / long (Unit 2 lengths). The stories say the length ("Each ribbon is 5 feet long"), so the words are read, not decoded. The lead may add `MG5_MeasurementMoneyAndDataLab` to this lab's `LAB_NEEDS` (`utils/levelSubsections.ts`, lead-only).
- partner, pair and column are **From MG5** Even/Odd & Arrays, not first taught here *(r1, E1-19)*.
