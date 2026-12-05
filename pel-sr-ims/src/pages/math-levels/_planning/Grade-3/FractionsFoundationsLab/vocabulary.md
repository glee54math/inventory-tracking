# Vocabulary — MG6 Fractions Foundations

- **Level:** MG6 · **Lab:** Fractions Foundations (`MG6/FractionsFoundationsLab`) · **Grade:** 3 · **Standards:** 3.NF.1 (Unit 1), 3.NF.2a–b (Unit 2), 3.NF.3c (Unit 3), 3.NF.3a–b (Unit 4), 3.NF.3d (Unit 5)
- **Written:** 2026-12-05 by the round 1 fixer (E1-25), read from the code after the round 1 fixes (`reviews/MG6_FractionsFoundationsLab/round-1-fixes.md`). Unit order: 1 What a Fraction Is → 2 Fractions on a Number Line → 3 Fractions Equal to Whole Numbers → 4 Equivalent Fractions → 5 Comparing Fractions.
- **Assumes known from earlier labs:** MG5 Shapes & Equal Shares (`_planning/Grade-2/ShapesAndEqualSharesLab/vocabulary.md`): equal shares, halves, thirds, fourths, a half / a third / a fourth, the whole circle, "More parts make smaller parts.", lay one part on the next one, it fits / it does not fit, look for a gap. MG5 Place Value to 1000: number line, greater than / less than / equal to, the open side faces the greater number, ☐ (spoken "blank"). MG2: count on, take away, left.
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.

Paths below are relative to `src/pages/math-levels/MG6/FractionsFoundationsLab/` (`scenes1.tsx` … `scenes5.tsx`, `ff.tsx`, `tools.tsx` = `diagrams/`; unit files in `units/`). Colors: blue = the parts we count and the top number; orange = the cuts, the equal parts and the bottom number; violet = the whole. No colors in Tests.

## Unit 1: What a Fraction Is (`units/WhatAFractionIs.tsx`, `scenes1.tsx`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| 1 whole | Watch "Count the fourths": "Here is 1 whole." (violet ring) | all units | Always with its object or "1": "the whole bar", "1 whole" (E1-11; whole / hole) |
| equal parts | Watch "Count the fourths": "Equal shares are equal parts. Cut it into 4 equal parts." (bridge line from MG5) | all | "This bar has equal parts." (no passive, E1-08) |
| fraction | Unit title; Watch "Write the fraction" | all | |
| top number / bottom number | Watch "Count the fourths": "The bottom number tells the equal parts." / "The top number tells the blue parts." | all | Typed top first; Look here says "Top number first" (E1-03) |
| numerator / denominator | Watch "Show 5 eighths" only (said once, decision 5) | Watch only | Never asked |
| 1 fourth, each part is 1 sixth | Watch "Each part is 1 fourth." | all | "Each part is 1/6. How many parts make 4/6?" replaces "parts of size" (E1-17) |
| halves, thirds, fourths, sixths, eighths | Watch tabs; fraction names read by the voice ("3 fourths") | all | No fifths, sevenths or twelfths anywhere (Unit 4 tools stay inside 2, 3, 4, 6, 8) |
| shade (tap parts to shade them blue) | Now you try: "Tap parts to shade them blue." | Now you try, Practice "Show the fraction", Test | Then "blue" only (E1-23) |
| blue parts / white parts | Watch counts; Check Q3 follow-up "How many eighths are white?" | Unit 1 | |
| apart ("The blue parts are apart. It is still 3 fourths.") | Watch "Count the fourths", last step: a blue part moves to the end (C1-23) | Check Q4, Practice, Test | |
| not equal / Lay a real part on the blue part | Watch "Not fourths" | Check Q2, Practice "Equal parts?", Test | |

## Unit 2: Fractions on a Number Line (`units/FractionsOnANumberLine.tsx`, `scenes2.tsx`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| number line, 0 to 1 | Watch "Fourths on a line" | Units 2–4 | |
| mark / marks | Watch: the marks draw in | Unit 2 | "Count the spaces, not the marks." |
| equal spaces | Watch "Cut the line from 0 to 1 into 4 equal spaces." | Unit 2 | "How many equal spaces are there from 0 to 1?" (E1-26) |
| cut in half / cut each space into 3 | Watch tab "Make the marks" (sixths, C1-18); MakeMarks / TapMark tools | Now you try, Practice "Make the marks, then place it", Test | "into 3", never "in 3" (E1-30); "in half" stays |
| hop / hops | Watch: hops from 0 to the point, counted | Units 2–4 | |
| point ("Put 3/4 on the line"), tap the mark | Check Q3 lettered marks; Practice "Make the marks, then place it"; Test "Put … on the line" (C1-03) | Unit 2, Module Test | |
| past 1 | Watch tab "Past 1" | Practice "Past 1?", Test | |

## Unit 3: Fractions Equal to Whole Numbers (`units/FractionsEqualToWholeNumbers.tsx`, `scenes3.tsx`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| whole number | Watch "Whole numbers are 0, 1, 2, 3 and so on." (E1-06, spoken) | Unit 3 all | NEW for grade 3 |
| fill 1 whole bar | Watch "6 sixths fill 1 whole bar." | Unit 3 | |
| whole bars / wholes | Watch "Count the wholes" | Unit 3 | "2 counts the wholes." (E1-28) |
| over 1 ("3 is 3 over 1") | Watch "Write 3 as a fraction": "Each whole is 1 part. Count the parts: 3. 3 is 3 over 1." (E1-12) | Unit 3, Tests | "over" is said only for a bottom number of 1 (decision 2) |
| left over / No parts left over | Now you try "No parts left over." (E1-15) | Unit 3 | |
| land on a whole number | Watch "8 fourths and 2 are the same point."; Practice "Land on a whole number"; Test (C1-09) | Unit 3 | |

## Unit 4: Equivalent Fractions (`units/EquivalentFractions.tsx`, `scenes4.tsx`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| equivalent / same amount | Watch "Cut again": "Same amount, more parts. They are equivalent." | Units 4–5 | |
| cut each part in half / into 3 | Watch "Cut again"; Now you try (only cuts that stay inside 2, 3, 4, 6, 8) | Unit 4 | |
| the first bar / the second bar; the line in fourths | Watch captions name bars and lines by what they show (E1-02) | Units 4–5 | Never "top bar", "bottom point", "on top" for screen position |
| same point | Watch "Same point": "Draw a line down from the first point. It lands on the second point." | Unit 4 | Hints say "Look straight down…" (E1-16) |
| the ends match / do not match | Watch tabs "Not the same" (1 third vs 2 fourths) and "The ends match" (3 sixths vs 4 eighths, round 3 C3-07): "Draw a line down from where the blue ends in the first bar." | Unit 4 "Same or not?" | |

## Unit 5: Comparing Fractions (`units/ComparingFractions.tsx`, `scenes5.tsx`)

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| greater than / equal to / less than, ☐ "the blank" (the voice says "blank"; never "the box", round 2 E2-40) | Watch "Same bottom number"; sign question "4/6 ☐ 2/6. Which sign goes in the blank?" (E1-04, E2-40) | Unit 5, Tests | Signs always in the order > = < |
| The open side faces the greater fraction. | Watch; hints (E1-37) | Unit 5 | |
| More blue parts make a greater fraction. (same bottom number) / More equal parts make smaller parts. (same top number) | Watch captions (the "Same bottom number" sign caption says it from round 3, E3-62); sign hints; Check Q1, Q2, Q4 | Unit 5 | Round 2 E2-39: each line names what is counted ("blue parts" vs "equal parts"); never "More parts is more" |
| same bottom number / same top number | Practice titles; Watch tabs | Unit 5 | |
| cover ("2 eighths cover 1 fourth") | Watch "Same top number" and "Same whole?" ("2 fourths cover 1 half: 1, 2.", round 3 C3-04); Practice cover count; "Sam says…" Show me | Unit 5 | |
| the same whole / the wholes are the same size | Watch "The same whole" (C1-05) | Unit 5, "Sam says…" | |
| Sam says 1/3 is bigger than 1/2. Is Sam right? | Check Q3, Practice "Sam says…", Tests | Unit 5 | Names the fractions, never a pictured piece (E1-01) |

## Words never used (by design)

- quarter / quarters (coin clash), fifths, sevenths, twelfths, sixteenths
- "multiple", "divides evenly", "remainder" (grade 4)
- "parts of size 1/d" (E1-17), "garden" and "board" in stories (E1-18: now "paper strip" and "cracker")
- "on top", "top bar", "bottom point" for screen position (E1-02)
- bare "a whole" / "the whole" with no object (E1-11)
- "the box" for ☐ (E2-40: say "the blank"); "More parts is more" (E2-39)
