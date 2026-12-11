# Vocabulary — MG7 Multiplying Bigger Numbers

- **Level:** MG7 · **Lab:** Multiplying Bigger Numbers (`MultiplyByOneDigitLab`) · **Grade:** 3 (into 4) · **Standards:** 3.NBT.3, 4.NBT.5 (n-digit × 1-digit)
- **Written:** 2026-12-11 (round-0 build), same board format as MG7 Division and Multiplication Foundations.
- **Assumes known from earlier labs:** MG7 Multiplication Foundations (equal groups, groups of, × / times, turn it, rows of, times fact, Multiplying by Tens), MG6 Area & Perimeter (split a rectangle), MG6 Place Value & Fluency (ones / tens / hundreds, place mat, make a new ten, round to the nearest ten / hundred), ☐ (spoken "blank").
- **Fixer:** update this list whenever a fix adds, removes or renames a taught word.

Paths below are relative to `src/pages/math-levels/MG7/MultiplyByOneDigitLab/` (`mbScenes.tsx` = `diagrams/mbScenes.tsx`; unit files in `units/`).

## Every unit

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| ones / tens / hundreds / thousands | Place mat and blocks, words in place colors (ones orange, tens blue, hundreds green, thousands pink) | all | Grammar wins next to a blank: "1 ten", "☐ one" when the answer is 1 |
| thousand ("10 hundreds make 1 thousand") | Unit 2 Watch, 345 × 6 on the place mat (`matFrames`) | Units 2–5 | Thousands pink `#be185d` (shared) |
| carry / the carry | Unit 1 Watch: "20 ones = 2 tens + 0 ones. The tens are the carry." Violet rods / chips slide to the next place | all | Mr. Lee's decision: "carry" is used here (overrides the grade-3 strand note). A carry can be more than 1. Line note: "The ten is the carry." when it is 1 |
| break apart | Unit 1 Watch "Break apart 35 = 3 tens + 5 ones" | Units 1–3 | |
| multiply the ones / tens / hundreds | Written-steps step names ("Step 1. Multiply the ones.") | Units 1–4 | Ones first, always |
| rewrite (the ones / the tens) | "Step 2. Rewrite the ones. 20 ones = 2 tens + 0 ones" | Units 1–2 | No carry: "9 ones = 0 tens + 9 ones" |
| add the carry | "Step 4. Add the carry." | Units 1–3 | Stage A side facts say "+ the carry" (never the carry's number) |
| combine | "Step 5. Combine. 14 tens + 0 ones = 140 + 0 = 140" | Units 1–2 | |

## Unit 1: Break Apart Tens and Ones

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| groups of / turn it around | Watch "35 + 35 + 35 + 35 = 4 groups of 35 = 4 × 35. Turn it around: 35 × 4. Same total." (`blocksFrames`) | Unit 1 | From Multiplication Foundations |
| written steps | Check and Practice lines, all on screen from the start (`LinesBoard`) | Units 1–2, Unit and Module Tests | Fades to joined lines after 3 clean problems in a row |
| the box (the box way) | Watch tab 2: the rows become a rectangle, then an empty box (`rectFrames`, `boxFrames`) | Units 1–3 | |
| Is ___ right? | Check 4 "Ali says 26 × 4 = 84." | Units 1, 3, 4 | "Right!" for a right No; typed follow-up every time |

## Unit 2: Break Apart Bigger Numbers

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| place mat | Watch 345 × 6 on a hundreds / tens / ones mat (`matFrames`) | Units 2–4 pictures | |
| Compare ways / Pick a way | Required Practice type in Units 2–3 (round 1, Mr. Lee A1): new numbers each time; both ways graded as normal work, then pick a way and a true reason (`ComparePick`). Explore keeps a preview button. | Units 2–3 | Pick and reason never graded; Unit 3's opens with Stage B |

## Unit 3: Stack It

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| stack (stack the numbers) | Watch "Stack the parts", then "The short way" (`stackFrames`) | Units 3, Module Test | |
| carry box | Stage A: small violet boxes over the next place; 0 typed when there is no carry | Unit 3 Stage A | Not in Tests |
| Stage A / Stage B | Practice: carry written, then "Keep the carries in your head." (Stage B opens after Stage A) | Unit 3 | Glossary entry "Stage A / Stage B" |
| answer row | Stage B and Tests: only the answer row | Unit 3, Tests | |

## Unit 4: In Your Head

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| in your head / keep (what you kept) | Watch "Write 0, keep 3." (`headFrames`) | Unit 4 | Side facts read "+ what you kept" |
| head cloud ("In my head") | Cloud beside the answer boxes; type the digit and what you keep. Taught in the Unit 4 Watch: "This cloud is your head. Keep the carry here." | Unit 4 Watch, Check, Practice | Glossary entry "Head cloud"; gone in Tests |
| side by side (mistake) | "Sam wrote 30 and 15 side by side." | Unit 4 | |

## Unit 5: Stories and Is It About Right?

| Word or phrase | How it's taught | Where it's used | Notes |
|---|---|---|---|
| in all | Story question "How many crayons in all?" (`storyFrames`) | Unit 5 | The question never prints the computation; the hint after a miss may |
| rows (garden rows) | Rows story | Unit 5 | |
| round to the nearest ten / hundred | Watch: 36 → 40 on a number line (`roundFrames`) | Unit 5 | MG6 words; never a number ending in 5 |
| about right / about how much | "Is 252 about right?"; "About how much is 36 × 7?" | Unit 5 | |

## Round 1 wording (2026-12-11)
- "Write the last digit. Carry the rest." (Unit 3 stack, Unit 4 head) replaces "write the tens/ones digit".
- Carry note agrees with its number: "No carry." / "The ten is the carry." / "The tens are the carry."
- "Add the carry from the place on its right." replaces "the place before".
- Unit 4 facts are digit × multiplier (8 × 6), like Units 1–3.
- "estimate" is not used in student text; Unit 5 says "about how much" and "about right". Round 2 (E2-29): the last spoken "estimate" (Unit 5 Look here) is gone.
- Round 2: the Rewrite-line note while the line is asked (and on Tests) is "Any tens you make are the carry." (hundreds / thousands); no new word.
