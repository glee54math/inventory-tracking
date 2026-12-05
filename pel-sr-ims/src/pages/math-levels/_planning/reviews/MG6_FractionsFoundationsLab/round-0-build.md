# MG6 Fractions Foundations: round 0 (build), 2026-12-05

The builder rebuilt the lab from the approved plan: `look-2026-12-05.md`, `mockup/index.html` and `decisions-2026-12-05.md` (14 decisions). Mr. Lee was away, so the lead made the calls. This build was not committed.

- **Shell:** `MG6/MG6_FractionsFoundationsLab.tsx`
- **Lab folder:** `MG6/FractionsFoundationsLab/`
- **Screenshots:** `screenshots/b0-*.png`, kept

## Status

All 5 units are built as the plan describes. Each unit has:

- a Watch pair, plus a tab or two
- one "Now you try"
- 4 Check questions, one at a time
- rebuilt Practice and a rebuilt Unit Test

The Module Test is also rebuilt.

Checks run:

- `tsc --noEmit -p tsconfig.app.json` is clean for this lab. The only errors are in the Area & Perimeter lab, which is not mine.
- eslint shows 0 errors (warnings only).
- The brute force run is clean.
- Every screenshot screen was looked at. Details are under "Verification".

## How the lab is built now

**Pictures**

- `diagrams/ff.tsx` holds the colors, the colored words and the stacked fractions:
  - `Fr` is a stacked fraction for text: blue top, orange bottom, an ink bar, and the voice says "3 fourths".
  - `StageFr` is a stacked fraction on the stage.
  - It also has GeoScene helpers: `bar`, `pie`, `nline`, hops, rings and labels.
- Every picture is a `GeoScene` (shared GeoNodes). The Watch, the Check show-its and Practice "Show me" all play the same steps.
- The scene builders are `diagrams/scenes1.tsx` to `diagrams/scenes5.tsx`, one file per unit.
- The hands-on tools are in `diagrams/tools.tsx`:
  - `Shade`: pick the equal parts with a stepper, then tap parts to shade them.
  - `MakeMarks`: cut the space in half or in 3, again and again.
  - `CutAgain`
- The old diagram files are deleted: `UnequalPartsBar`, `PartsCircle`, `EquivalentBars`, `StackedNumberLines` and `index.ts`. Nothing imports them now.

**Check and Practice**

- The Check pictures use `shared/anim/GeoCheck.tsx`, a new file from the Area & Perimeter builder. I only read it; I made no edits.
- Typed fractions (decision 14):
  - **In the Check:** two stacked boxes. These come from KCheck's new `frac` option.
  - **In Practice:** a `ratio` step with `stacked`. The tones are blue/orange in Practice and plain in Tests.
- A "☐ over 8" answer uses a `number` step with `overDen`.
- Signs use `pictureChoice` in a fixed order: >, =, <.
- Yes/No is always "Yes, No", in that order. The Yes/No answer is decided half and half before anything is drawn. In Tests it is set through `yesNoSlots`.

**Shell**

- The shell is a copy of the MG5 Shapes shell:
  - "Try one like it" is kept per unit (`useRetryDebts`, `makeUnlike`).
  - Watch first, with the key `MG6FF:student:unit`.
  - The Check stays open once passed (the `cfuJustPassed` latch).
  - `PlayShowOnRight` (decision 8).
  - `TtsProvider` and `ReadAloud` (decision 1).
- It has **no** `EarlyLearnerProvider`. Typed boxes use `inputMode="numeric"`.
- The Key Idea is hidden on Tests by the shared `lab-base.css` rule.

## What was built, unit by unit

Words follow the grade-3 rules. Every fraction a student sees is stacked.

### Unit 1 · What a Fraction Is (3.NF.1)

**Watch**

- **Pair, left, "Count the fourths":**
  1. 1 whole, with a violet ring.
  2. The cuts draw. Caption: "Equal shares are equal parts. Cut it into 4 equal parts." This is decision 4's bridge line.
  3. Count the parts 1–4, in orange.
  4. Each part is 1 fourth, shown with a ring and a stacked 1 over 4.
  5. Count the blue parts 1–3; each part turns blue as it is counted.
  6. Write the bottom number 4.
  7. Write the top number 3.
  8. "3 fourths is 3 parts. Each part is 1 fourth."
- **Pair, right, "Not fourths":**
  1. 4 parts that are not equal. Part 1 is blue.
  2. Count the parts.
  3. Lay a real fourth (dashed) on the blue part. It does not fit, and a red gap shows.
  4. "Not 1 fourth."
  5. The cuts slide until the parts are equal.
  6. Lay the fourth again. It fits, and 1 over 4 shows.
- **Tab, "Show 5 eighths":**
  1. Cut in half, then cut each half in half, then cut each part in half again.
  2. "The bottom number is 8. It is the denominator."
  3. Count 5 eighths.
  4. "The top number is 5. It is the numerator."
  This is the only place the lab names numerator and denominator (decision 5).

**Now you try:** Show 2 thirds. Use the stepper to pick the number of equal parts (2, 3, 4, 6 or 8), then tap parts to shade them.

A wrong try says what to fix:

- "Make 3 equal parts. The bottom number is 3."
- or "Shade 2 parts. You have N. The top number is 2."

**Check**

Each line below is one step: the question, then the answer, then what a wrong try says. Typed answers are 7 of 10.

- **Q1.** A bar of 6 equal parts, 4 of them blue.
  - "How many equal parts?" Answer: **6**. A wrong 4 says "4 parts are blue. Count all the parts."
  - "How many parts are blue?" Answer: **4**. A wrong 6 says "That is all the parts…"
  - "Write the fraction that is blue. Top number first." Answer: stacked **4/6**. A wrong 6/4 says "You switched the numbers…"
- **Q2.** A bar in 3 unequal parts.
  - "How many parts?" Answer: **3**.
  - "Is the blue part 1 third?" Options: Yes / **No**. The show-it lays a real third on the blue part.
- **Q3.** A circle of 8 parts, 3 blue, with 3 over 8 shown.
  - "What does the 8 tell?" Options: **how many equal parts make the whole** / how many parts are blue / how many parts are white.
  - "How many eighths are white?" Answer: **5**.
- **Q4.** A bar of 4 parts; parts 1 and 3 are blue.
  - "How many fourths are blue?" Answer: **2**.
  - Write the fraction. Answer: **2/4**.
  - "The blue parts are apart. Is it still 2 fourths?" Options: **Yes** / No.

**Practice** (buckets `unit`, `nonunit`, `build`, `trap`)

- **Name 1 part:** a bar or a circle.
  - Type the number of equal parts.
  - Type 1/d in the stacked boxes.
- **Count the parts:**
  - Type the number of blue parts. In 30% of draws some blue parts are apart.
  - Then type "The blue is n parts of size 1/d" as a fraction.
  - In 35% of draws (words only; the picture shows on help), the story is "Ana cuts a bar into equal parts. Each part is 1/d. She takes n parts."
    - First type the equal parts, worked out from 1/d.
    - Then type n/d.
  - This covers 3.NF.1's "a parts of size 1/b".
- **Show the fraction:**
  - The student really shades, using `Shade` with the stepper. A wrong try sends the fix as the step's feedback.
  - Then type how many parts are white.
- **Equal parts?:**
  - The parts are equal or unequal, half and half.
  - Type the count first, then Yes/No.

**Test** (10 questions, pass at 9): no True/False and no dropdowns.

1. Count the equal parts of a circle.
2. Write the blue fraction (bar).
3. Write the blue fraction (circle).
4. Words only: "n parts of size 1/d", then type the fraction.
5. Words only: how many parts of size 1/d make n/d.
6. Yes/No equal parts. Slots 6 and 7 are drawn 1 Yes and 1 No each sitting.
7. Yes/No equal parts.
8. How many are white.
9. Shade n/d. This is graded with `grade`; the button reads "Done".
10. Write the blue fraction, with the blue parts apart.

### Unit 2 · Fractions on a Number Line (3.NF.2a/b)

**Watch**

- **Pair, left, "From a bar to a line":**
  1. A fourths bar with 3 parts blue.
  2. The bar lies down on the line: the cuts slide down and become marks.
  3. Count the spaces 1–4 in orange. "Each space is 1 fourth."
  4. Hop 3 times; the dot moves along.
  5. 3 over 4 shows.
  6. "3 fourths is a point on the line. It is a number, like 0 and 1."
- **Pair, right, "Count the spaces, not the marks"** (decision 12):
  1. Thirds.
  2. Count the marks 1–4 in red: "That is 4 marks."
  3. Count the spaces 1–3 in orange: "Count the spaces, not the marks."
  4. Hop to 2 thirds.
- **Tab, "Past 1":** 0 to 2 in fourths. Hop to 5 fourths. A violet ring shows 1, and the caption says "past 1".
- **Tab, "Make the marks":** a blank line from 0 to 1. Cut it in half, then cut each half in half, then count the spaces. "Its end is the point 1 fourth."
  - The tab stops there, because the middle mark is a Check answer (decision 13).

**Now you try:** make sixths with MakeMarks. Tap "Cut each space in half" or "Cut each space in 3", then Check. A wrong try says what to fix.

**Check** (typed answers are 9 of 10)

- **Q1.** A line from 0 to 1 in sixths, with a dot at 4/6.
  - Spaces from 0 to 1: **6**. A wrong 7 says "That counts the marks…"
  - Sixths to the point: **4**.
  - Write the point: **4/6**.
- **Q2.** A line in eighths, with a dot at 5/8.
  - Spaces: **8**. A wrong 9 says it counts the marks.
  - Write the point: **5/8**. A wrong 6/8 says "Count the spaces, not the marks."
- **Q3.** A blank line from 0 to 1.
  - "Make fourths… How many equal spaces?" Answer: **4**.
  - "The middle mark is how many fourths?" Answer: **2**.
- **Q4.** A line from 0 to 2 in thirds, with a dot at 4/3.
  - Thirds to the point: **4**.
  - Write the point: **4/3**.
  - "Is 4/3 more than 1?" Options: **Yes** / No.

**Practice** (buckets `identify-unit`, `identify-nonunit`, `partition-then-place`, `beyond-one`)

- **Name the first point:**
  - Type the spaces, then type 1/d.
  - 30% of draws are words only.
- **Name the point:**
  - Type the spaces, then type the hops ("how many d-ths from 0", not "tick number"), then type n/d.
  - Wrong answers that count the marks get their own feedback.
- **Make the marks:**
  - The student makes the marks with `MakeMarks`.
  - Then: "How many marks are between 0 and 1?" The answer is d − 1, so it changes with d.
- **Past 1?:**
  - Type the hops, then type n/d.
  - Then Yes/No "more than 1?", half and half.

**Test** (10 questions, pass at 9):

- Name the first point.
- Words only: spaces from 0 to 1.
- Name a point, 2 times.
- Hops to the point.
- Make the marks (graded).
- Marks between 0 and 1.
- A point past 1.
- Yes/No "more than 1?", 2 times, 1 Yes and 1 No.

### Unit 3 · Fractions Equal to Whole Numbers (3.NF.3c)

**Watch**

- **Pair, left, "4 fourths make 1 whole":**
  1. Fill and count 1–4.
  2. "4 fourths fill 1 whole bar. No parts are left over."
  3. Hop 4 fourths on the line and land on 1.
  4. 4/4 = 1.
- **Pair, right, "6 thirds make 2 wholes":**
  1. Two bars end to end.
  2. Count 1–3. The violet "1 whole" ring shows.
  3. Count on 4–6. "2 wholes" shows.
  4. 6/3 = 2.
- **Tab, "Not a whole number":**
  1. 5 fourths on 2 bars.
  2. "Fill 1 whole bar and 1 more part."
  3. Hop and land between 1 and 2. "It is not a whole number."
- **Tab, "Write 3 as a fraction"** (decision 6):
  1. 3 whole bars. Count the wholes.
  2. "Each whole is 1 part. 3 is 3 over 1."
  3. Cut each whole in half. Count the halves 1–6.
  4. 6/2 = 3.

The unit never says "multiple" or "divides evenly" (curriculum fix).

**Now you try:** 3 bars in fourths. "Shade fourths to make 2 wholes. Leave no parts over." A wrong try says either "Some parts are left over. Fill whole bars." or "You filled N bars."

**Check** (typed answers are 8 of 10)

- **Q1.** 1 bar of 6 sixths, all blue.
  - Sixths that are blue: **6**.
  - Write the fraction: **6/6**.
  - "6/6 is the same as what whole number?" Answer: **1**.
- **Q2.** 2 bars of fourths, all blue.
  - Fourths that are blue: **8**.
  - Whole bars: **2**.
  - "Are 8/4 and 2 at the same point on the line?" Options: **Yes** / No. The show-it hops on the line.
- **Q3.** 2 bars of sixths, 7 blue.
  - "Is 7/6 a whole number?" Options: Yes / **No**.
  - "How many more sixths make 2 wholes?" Answer: **5**. The show-it fills the rest.
- **Q4.** 4 whole bars.
  - "4 = ☐ over 1." Answer: **4**.
  - "Cut each whole in half. 4 = ☐ over 2." Answer: **8**.

**One change from the plan:** the plan had **3** wholes in Q4. I used **4**, because the "Write 3 as a fraction" Watch tab already shows 3 (decision 13).

**Practice** (buckets `selfequal`, `wholemultiple`, `writewhole`, `trap-notwhole`)

- **Fill 1 whole:**
  - Type the count d.
  - Type d/d in stacked boxes.
  - "How many d-ths make 2 wholes?" This counts on, so the answer is 2d and changes with d. It is not the always-1 "= ?".
- **Count the wholes:**
  - k is 1, 2 or 3 bars.
  - Type the count kd, then "kd/d is the same as what whole number?", which is k.
  - The line shows in half of the draws. 30% of draws are words only.
- **Write a whole number as a fraction:**
  - About 1 in 3 draws are "w = ☐ over 1". The rest are "w = ☐ over 2, 3 or 4", typed over a printed bottom number.
  - Type the count of wholes first.
  - 30% of draws are words only.
- **A whole number?:**
  - Whole or not, half and half.
  - Type the count, then Yes/No.
  - Then, if it is whole: "= ?". If it is not: "how many more fill the last bar". So the last answer changes from draw to draw.

**Test** (10 questions, pass at 9):

- Write d/d.
- kd/d = ? with a picture, 2 times.
- kd/d = ? in words only.
- How many make 2 wholes.
- w = ?/1.
- w = ?/k with a picture.
- Yes/No whole number, 2 times.
- How many more fill the last bar.

### Unit 4 · Equivalent Fractions (3.NF.3a/b)

Equivalents come from cutting each part again (decision 10). The unit has no "×2" rule.

**Watch**

- **Pair, left, "Cut each part again":**
  1. 1 third is blue.
  2. Cut each third in half. The new orange cuts are thinner.
  3. Count the blue sixths: 1, 2.
  4. 1/3 = 2/6. "Same amount, more parts. They are equivalent."
- **Pair, right, "Same point":** lines in fourths and in eighths.
  1. Hop 3 fourths on the top line.
  2. Hop 6 eighths on the bottom line.
  3. A violet line drops from the top point and lands on the bottom point.
  4. "Same point, same number…"
- **Tab, "Not the same":** 1 third against 2 fourths. A line drops from the end of the top blue. The ends do not match, and a red gap shows.

**Now you try:** CutAgain on 3 fourths. Tap "Cut each part in 2", "in 3" or "in 4". Then type the new top number over the printed bottom number. A wrong try says what to fix.

**Check** (typed answers are 5 of 8)

- **Q1.** A bar with 1/2 blue. Cut each half into 4.
  - Blue eighths: **4**.
  - 1/2 = ☐/8: **4**.
- **Q2.** Top bar 2/3, bottom bar 3/6.
  - "Cut each third in half. How many sixths make 2/3?" Answer: **4**.
  - "Are 2/3 and 3/6 equivalent?" Options: Yes / **No**.
- **Q3.** Two lines, in halves and in sixths, with both points shown.
  - Sixths to the bottom point: **3**.
  - "Same point as 1/2?" Options: **Yes** / No.
- **Q4.** A bar with 1/4 blue, cut in half.
  - 1/4 = how many eighths: **2**.
  - "What does equivalent mean?" Options: **the same point, the same size** / the same top number / the same number of parts.

**Practice** (buckets `recognize`, `generate`, `explain`)

The old "nonexample" bucket is folded into "Same or not?", as the plan says.

- **Same or not?:**
  - Equivalent or not, half and half. The "not" draws use n·k ± 1.
  - Type first: "how many d·k-ths make n/d", after the cut.
  - Then Yes/No "equivalent?".
- **Cut each part again:**
  - Type the parts now (d·k).
  - Then "n/d = ☐ over dk".
  - 30% of draws are words only.
- **Same point?:**
  - Two lines, the same point half the time.
  - Type the hops on the bottom line.
  - Then Yes/No "same point as n/d?".

**Test** (10 questions, pass at 9):

- Parts after a cut, words only.
- Generate with a picture, 2 times.
- Generate in words only, 2 times.
- Yes/No same amount, 2 times.
- Hops to the point.
- Yes/No same point, 2 times.

The 4 Yes/No questions are 2 Yes and 2 No each sitting.

### Unit 5 · Comparing Fractions (3.NF.3d)

**Watch**

- **Pair, left, "Same bottom number":**
  1. 3/8 and 5/8.
  2. Count the top blue parts.
  3. Count the bottom blue parts.
  4. The sign shows: "3 eighths is less than 5 eighths."
- **Pair, right, "Same top number":**
  1. 1/3 and 1/6.
  2. "2 sixths cover 1 third."
  3. A dashed sixth lifts onto the third. "It covers only part. More parts make smaller parts."
  4. 1/3 > 1/6.
- **Tab, "Same whole?"** (decision 11): 1/4 of a big bar against 1/2 of a small bar.
  1. Stretch the small bar to the same size.
  2. "On the same whole, 1 fourth is less than 1 half. Compare on the same whole."

**Now you try:** rotating pairs (1/3 and 1/6, 1/2 and 1/8, …).

1. Tap "Lay it on". It plays the lay step.
2. Pick >, = or <.
3. Feedback, and a "New pair" button.

**Check** (typed answers are 4 of 9, with no dropdowns)

- **Q1.** 4/6 and 2/6.
  - Top blue sixths: **4**.
  - Bottom blue sixths: **2**.
  - Sign: **>**.
- **Q2.** 1/4 and 1/8.
  - "How many eighths cover 1 fourth?" Answer: **2**.
  - "Which is bigger?" Options: **1/4** / 1/8.
  - Sign: **>**.
- **Q3.** A big bar in thirds and a small bar in halves.
  - "Sam says the blue third is bigger. Is he right?" Options: Yes / **No**.
  - "On the same whole: 1/3 ? 1/2." Answer: **<**.
- **Q4.** "3/8 < ☐/8. Type a top number that makes it true."
  - Any number above 3 is right: the new KCheck `accept` option. The chip shows what was typed.
  - A wrong 3 says "equal, not greater".

**Practice** (buckets `same-denom`, `same-num`, `diff-whole`; the old "equal" bucket now goes into the sign pick)

- **Same bottom number:**
  - Type the top count, then the bottom count.
  - Then the sign, in the order > = <. "=" is right about 1 time in 3.
  - 30% of draws are words only.
- **Same top number:**
  - Type "how many d2-ths cover 1 d1-th". The answer is 1 when the two fractions are the same.
  - Then the sign, with the order of the two fractions flipped half the time.
  - 30% of draws are words only.
- **Sam says…:**
  - Sam is right about half the time. His words are "the blue X is bigger" or "the blue X is smaller".
  - Type the count of the smaller parts that cover the bigger part, on the same whole.
  - Then Yes/No "Is Sam right?".
  - Then the sign on the same whole.
  - The picture always makes the smaller fraction look bigger, so trusting the picture fails.

**Key Idea** (method only): "Same bottom number: count the parts. Same top number: lay one part on the other. Compare on the same whole."

**Test** (10 questions, pass at 9):

- Same bottom number: 2 with a picture, 2 in words only.
- Cover count.
- Same top number: 2 with a picture, 1 in words only.
- "Sam says" Yes/No, 2 times, 1 Yes and 1 No.

### Module Test

- 25 questions, 5 from each unit's own Test bank.
- It passes at 23, which is 5 stars (`moduleStars`).
- It has 6 Yes/No questions, always 3 Yes and 3 No.
- There is no True/False and no dropdown.

## Shared files changed

All of these changes only add things. Each one is logged in `MG6_COORDINATION.md`.

- **`shared/components/KCheck.tsx`**
  - New `frac` option on `TypeCheck` and `TypeStep`: two stacked boxes with the answer "n/d", typed top first. The top box matches the blue top number and the bottom box the orange bottom number.
    - Enter in the top box moves to the bottom box. Enter in the bottom box checks.
    - The boxes do **not** jump to the bottom box after one digit, because 2-digit top numbers exist. This differs a little from decision 14.
  - New `accept` option on `TypeCheck`, for answers that can be more than one number.
  - The `answer` and `why` types now take numbers or strings.
- **`shared/components/MathText.tsx`:** `spokenFraction` now says "3 fourths", "one half" and "2 and 3 fourths" (decision 2, all labs). It uses `fractionWords` from `shared/tts/mathSpeech.ts`, which I only read; I did not change it. The list is in the next section.
- **Not changed:**
  - `shared/anim/GeoCheck.tsx` is imported. I made no edits.
  - The MG5 labs are not touched.
  - I did **not** move MG5 Measurement's `NumberLineNode` / `ArcNode` to shared. This lab's fraction line is a different picture (orange part marks, stacked labels, hop arcs), drawn with GeoScene lines in `diagrams/ff.tsx`. So it is not a copy.

## Spoken fractions (decision 2): what changed

- **The voice did not change.** It already said "3 fourths": `mathSpeech.fractionWords` reads `data-tts-say`.
- **What changed** is the **screen-reader label** (`aria-label`) built by `spokenFraction` and `spokenFractions`. That is:
  - `StackedNumber` (every stacked fraction drawn by MathText)
  - the engine's `Frac`
  - the fraction labels on shared `FractionBar` and `NumberLine`
  - local diagrams in MG9, MG10, MG11 and MM1
- **Check:** a script compared the old reading with the new one on every string literal in `src/pages/math-levels` that holds a fraction.
  - 454 strings hold a fraction; 428 of them now read differently.
  - By lab: MG9 159, MG10 106, MG7 46, shared 40, MM1 30, MG6 20, MG11 17, MG8 8, MG3 1, MG4 1.

How different kinds of fraction read now:

| Kind | Example | Before | After |
|---|---|---|---|
| Mixed number | 2 3/4 | 2 and 3 over 4 | 2 and 3 fourths |
| Improper | 5/4 | 5 over 4 | 5 fourths |
| Bottom number 1 | 3/1 | 3 over 1 | 3 over 1 (same as before) |
| Grade 6+, bottom 9 | 7/9 | 7 over 9 | 7 over 9 (same as before) |
| Grade 6+, bottom 16 | 11/16 | 11 over 16 | 11 over 16 (same as before) |
| Twelfths | 5/12 | 5 over 12 | 5 twelfths |
| Hundredths | 3/100 | 3 over 100 | 3 hundredths |
| Thousandths | 5/1000 | 5 over 1000 | 5 over 1000 (same as before) |
| A blank | ?/12 | blank over 12 | blank over 12 (same as before) |
| One half | 1/2 | 1 over 2 | one half (spoken the same as "1 half") |

Bottom numbers that have a name (2–6, 8, 10, 12, 100) use it. Every other bottom number keeps "over".

**One side effect to look at (not fixed; it is another lab's file):** `MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreas.tsx:50` has the strings "1/4 (one fourth)" and "1/2 (one half)". A screen reader now says "one fourth (one fourth)". The fix is to drop the words in parentheses.

The full list of changed lines, before and after, is in the appendix at the end.

## Still missing / open problems

1. **The read-aloud rule conflict (decision 1).** `math-lab-builder.md` says not to add read-aloud to MG6+, at lines ~473 and ~1045. This lab has read-aloud because of decision 1. The rule file needs a lab exception, or Mr. Lee's answer on the rule page.
2. **Two-digit fraction boxes.** In the Check fraction boxes, Enter moves from the top box to the bottom box. They do not jump after one digit.
3. **No vocabulary file.** `_planning/Grade-3/FractionsFoundationsLab/vocabulary.md` does not exist; only `plan.md` does. New words in this lab:
   - fraction
   - equal parts
   - top number and bottom number
   - numerator and denominator, said once each, in a Unit 1 tab
   - unit fraction (not used as a term)
   - equivalent
   - whole and whole number
   - number line, mark and space
4. **Words the English check flags** that are kept on purpose:
   - "whole" (could be heard as "hole"). The whole lab is about wholes. Each "whole" sits next to a picture or "1 whole".
   - "left over". This is the plan's wording: "fills whole bars, no parts left over".
   - "Same or not?" as a Practice type name.

## Files that need someone else to edit them

These are listed here; I did not edit them.

- **LAB_STATUS.md:** MG6 Fractions Foundations, round 0 built on 2026-12-05 from the mockup. Read-aloud is on (decision 1). Not reviewed yet.
- **admin-glossary `glossaryData.ts`:**
  - KCheck fraction boxes ("Fraction boxes: type the top number, then the bottom number").
  - KCheck `accept` ("more than one right answer").
  - Screen readers now say fraction names ("3 fourths").
- **Rule files:**
  - `math-lab-builder.md`: the MG6 read-aloud exception (decision 1).
  - "Spoken fractions use names (3 fourths), all labs" (decision 2).
  - The fraction-box rule: typed top first, in two stacked boxes, all fraction labs (decision 14, source MG6 Fractions Foundations, grades 3+).
  - `VISUAL_COMPONENT_TODO.txt` and the style guide: the new `diagrams/ff.tsx` kit, and the `Shade`, `MakeMarks` and `CutAgain` tools. These could move to shared on a 2nd user.

## Verification

- **Type-check** (`npx tsc --noEmit -p tsconfig.app.json`): 0 errors in the whole app (2026-12-05, after the last edit).
- **eslint** on the 19 lab files plus `KCheck.tsx` and `MathText.tsx`: 0 errors, 75 warnings (style warnings of the kind the other labs have too).
- **English check** (`node scripts/english-check.cjs --grade 3`, 19 lab files): 510 strings, 97 flagged:
  - 70 "whole" (sounds like "hole"); kept, see open problem 4.
  - 15 possible "1 parts" plurals. The two that could really say "1 parts" (the Watch end line in `scenes1.tsx`, and the shading hint in `tools.tsx`) now use the `nParts()` helper. The rest only run with 2 or more.
  - 8 "left over", 2 "Same or not?", 2 long (the Unit 3 Key Idea at 17 words, and the tool's button row, which is not a sentence).
- **Brute force** (esbuild bundle + `renderToStaticMarkup`, 7200 problems drawn):
  - Every Practice bucket in all 5 units: no answer shown before it is asked, "Try one like it" never repeats the problem, no render errors, no "a/b" slash text on screen.
  - Yes/No answers split about 50/50; >, =, < about 1/3 each.
  - All 5 Unit Tests and the Module Test (25 questions, pass 23): 0 render errors; Yes/No balanced in 300 of 300 sittings.
- **Screenshots** (headless Edge through playwright-core, Vite on port 9951): 67 shots in `screenshots/`, all `b0-`, at 820×1180, 1180×820 and 1366×768. They cover home, every unit's Watch (a middle step and the end), the extra tabs, "Now you try", Check (question, right, 2nd miss), each Practice type and each Test, plus the Module Test. No page errors.
  - Fixed from the shots: the home preview spilled out of its card (now `zoom: 0.6`).
  - Some Practice shots have an empty band at the top. That is the screenshot script scrolling, not the page.
- **Cleanup:** the harness files are deleted (`harness-ff.html`, `src/harness-ff.tsx`). Vite on 9951 is stopped. No Edge is left from my profiles. The other agents' `harness-aap` / `harness-pvf` files are untouched. Nothing is committed.

<details>
<summary>Appendix: every changed screen-reader line (before / after), 428 entries</summary>

```
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/diagrams/BenchmarkLine.tsx:9
    before: "3 over 8"
    after:  "3 eighths"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/diagrams/BenchmarkLine.tsx:61
    before: "3 over 8 is between 0 and 1 over 2."
    after:  "3 eighths is between 0 and one half."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/diagrams/RecutBars.tsx:20
    before: "9 over 12"
    after:  "9 twelfths"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/diagrams/RecutBars.tsx:23
    before: "2 over 3"
    after:  "2 thirds"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/diagrams/RecutBars.tsx:24
    before: "4 over 6"
    after:  "4 sixths"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/diagrams/SvgMath.tsx:6
    before: "1 and 1 over 2"
    after:  "1 and one half"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/lib/fractions.ts:52
    before: "3 over 4"
    after:  "3 fourths"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/lib/fractions.ts:55
    before: "1 and 5 over 12"
    after:  "1 and 5 twelfths"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/lib/fractions.ts:55
    before: "2 over 3"
    after:  "2 thirds"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/lib/fractions.ts:65
    before: "4 and 15 over 12"
    after:  "4 and 15 twelfths"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/lib/fractions.ts:316
    before: "2 over 2"
    after:  "2 halves"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/lib/fractions.ts:316
    before: "1 and 3 over 5"
    after:  "1 and 3 fifths"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/lib/fractions.ts:538
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/lib/fractions.ts:538
    before: "1 and 1 over 2"
    after:  "1 and one half"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/lib/fractions.ts:541
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/lib/fractions.ts:541
    before: `${Math.floor(h / 2)} 1 over 2`
    after:  `${Math.floor(h / 2)} one half`
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/lib/stories.ts:7
    before: "3 over 4 mile"
    after:  "3 fourths mile"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/lib/stories.ts:7
    before: "1 and 1 over 4 miles"
    after:  "1 and one fourth miles"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/lib/unit1.tsx:77
    before: "[Name] added across ... That gives 2 over 5."
    after:  "[Name] added across ... That gives 2 fifths."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/AddSubtractUnlike.tsx:39
    before: "2 over 3 in twelfths"
    after:  "2 thirds in twelfths"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/AddSubtractUnlike.tsx:40
    before: "1 over 4 in twelfths"
    after:  "one fourth in twelfths"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/AddSubtractUnlike.tsx:45
    before: > and 1 over 4 = <
    after:  > and one fourth = <
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/AddSubtractUnlike.tsx:45
    before: >. So 2 over 3 + 1 over 4 = <
    after:  >. So 2 thirds + one fourth = <
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/AddSubtractUnlike.tsx:48
    before: "Yes! Same-size pieces first, then add the tops: 8 + 3 = 11. The answer is 11 over 12."
    after:  "Yes! Same-size pieces first, then add the tops: 8 + 3 = 11. The answer is 11 twelfths."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/AddSubtractUnlike.tsx:49
    before: "Not quite. Find the smallest number both 3 and 4 go into. What do you multiply 3 by to get it? Multiply the top of 2 over 3 by the same number. Do the same for
    after:  "Not quite. Find the smallest number both 3 and 4 go into. What do you multiply 3 by to get it? Multiply the top of 2 thirds by the same number. Do the same for
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/AddSubtractUnlike.tsx:59
    before: "Is 4 over 6 equal to the sum"
    after:  "Is 4 sixths equal to the sum"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/AddSubtractUnlike.tsx:60
    before: "Is 4 over 6 in simplest form"
    after:  "Is 4 sixths in simplest form"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/AddSubtractUnlike.tsx:71
    before: "Right. 4 over 6 is equal to the sum, but 4 and 6 can both be divided by 2. In simplest form it is 2 over 3."
    after:  "Right. 4 sixths is equal to the sum, but 4 and 6 can both be divided by 2. In simplest form it is 2 thirds."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/AddSubtractUnlike.tsx:72
    before: "Not quite. 1 over 2 = 3 over 6, and 3 over 6 + 1 over 6 = 4 over 6, so it IS equal. But can 4 and 6 both be divided by the same number?"
    after:  "Not quite. one half = 3 sixths, and 3 sixths + one sixth = 4 sixths, so it IS equal. But can 4 and 6 both be divided by the same number?"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/AddSubtractUnlike.tsx:94
    before: "Yes. 3 over 4 + 2 over 3 is more than 1. 12 over 12 makes 1 whole, and 5 over 12 is left: 1 and 5 over 12."
    after:  "Yes. 3 fourths + 2 thirds is more than 1. 12 twelfths makes 1 whole, and 5 twelfths is left: 1 and 5 twelfths."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/AddSubtractUnlike.tsx:95
    before: "Look at 3 over 4 + 2 over 3 = 17 over 12. Is 17 over 12 less than 1?"
    after:  "Look at 3 fourths + 2 thirds = 17 twelfths. Is 17 twelfths less than 1?"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/AddSubtractUnlike.tsx:106
    before: "3 over 2 in fourths"
    after:  "3 halves in fourths"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/AddSubtractUnlike.tsx:112
    before: >. So 3 over 2 − 2 over 4 = <
    after:  >. So 3 halves − 2 fourths = <
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/AddSubtractUnlike.tsx:115
    before: "Yes! 6 over 4 − 2 over 4 = 4 over 4. Four fourths is 1 whole, so the simplest form is just 1."
    after:  "Yes! 6 fourths − 2 fourths = 4 fourths. Four fourths is 1 whole, so the simplest form is just 1."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/AddSubtractUnlike.tsx:116
    before: "Not quite. 3 over 2 is 3 halves, and each half is 2 fourths. Then 4 over 4 is how many wholes?"
    after:  "Not quite. 3 halves is 3 halves, and each half is 2 fourths. Then 4 fourths is how many wholes?"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/AddSubtractUnlikeTest.tsx:47
    before: "4 over 2"
    after:  "4 halves"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/CommonDenominators.tsx:97
    before: "New top for 5 over 6"
    after:  "New top for 5 sixths"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/CommonDenominators.tsx:101
    before: > and 5 over 6 = <
    after:  > and 5 sixths = <
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/CommonDenominators.tsx:104
    before: "Yes. 9 × 2 = 18, so 2 over 9 = 4 over 18. 6 × 3 = 18, so 5 over 6 = 15 over 18."
    after:  "Yes. 9 × 2 = 18, so 2 over 9 = 4 over 18. 6 × 3 = 18, so 5 sixths = 15 over 18."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/MixedNumbers.tsx:49
    before: "Yes. To borrow, take 1 whole from the whole number and turn it into fraction pieces: 1 = 4 over 4."
    after:  "Yes. To borrow, take 1 whole from the whole number and turn it into fraction pieces: 1 = 4 fourths."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/MixedNumbers.tsx:69
    before: "Right. 5 and 1 over 4 = 4 + 4 over 4 + 1 over 4 = 4 and 5 over 4. It's the same amount, written a new way."
    after:  "Right. 5 and one fourth = 4 + 4 fourths + one fourth = 4 and 5 fourths. It's the same amount, written a new way."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/MixedNumbers.tsx:95
    before: "Correct. Jo switched the fractions, so Jo's answer is too big. With borrowing, 4 and 5 over 4 − 2 and 3 over 4 = 2 and 2 over 4 = 2 and 1 over 2."
    after:  "Correct. Jo switched the fractions, so Jo's answer is too big. With borrowing, 4 and 5 fourths − 2 and 3 fourths = 2 and 2 fourths = 2 and one half."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/MixedNumbers.tsx:98
    before: "Jo's way gives 3 and 2 over 4. Check it: 3 and 2 over 4 + 2 and 3 over 4 = 6 and 1 over 4. That's not 5 and 1 over 4, so Jo's way is wrong."
    after:  "Jo's way gives 3 and 2 fourths. Check it: 3 and 2 fourths + 2 and 3 fourths = 6 and one fourth. That's not 5 and one fourth, so Jo's way is wrong."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/MixedNumbers.tsx:101
    before: "2 and 2 over 4 in simplest form: 2 and 4 can both be divided by 2."
    after:  "2 and 2 fourths in simplest form: 2 and 4 can both be divided by 2."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/MixedNumbers.tsx:125
    before: "Yes! 6 = 5 and 3 over 3. Then 5 − 2 = 3 and 3 over 3 − 1 over 3 = 2 over 3. The answer is 3 and 2 over 3."
    after:  "Yes! 6 = 5 and 3 thirds. Then 5 − 2 = 3 and 3 thirds − one third = 2 thirds. The answer is 3 and 2 thirds."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:54
    before: "Ana added across: 2 over 5."
    after:  "Ana added across: 2 fifths."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:58
    before: "1 over 3"
    after:  "one third"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:58
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:58
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:58
    before: "2 over 5 is less than"
    after:  "2 fifths is less than"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:59
    before: "1 over 3"
    after:  "one third"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:59
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:59
    before: "1 over 3"
    after:  "one third"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:59
    before: "2 over 5 is more than"
    after:  "2 fifths is more than"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:66
    before: 's answer, 2 over 5, is less than {a}, but more than {b}. Adding should make a number {c} than each fraction you add. So Ana'
    after:  's answer, 2 fifths, is less than {a}, but more than {b}. Adding should make a number {c} than each fraction you add. So Ana'
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:73
    before: "Yes. 2 over 5 is more than 1 over 3, but less than 1 over 2. 1 over 2 + 1 over 3 must be more than 1 over 2, so adding across gave an answer that is too small.
    after:  "Yes. 2 fifths is more than one third, but less than one half. one half + one third must be more than one half, so adding across gave an answer that is too smal
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:76
    before: `Look at the bars. Is 2 over 5 shorter or longer than ${values[0]}?`
    after:  `Look at the bars. Is 2 fifths shorter or longer than ${values[0]}?`
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:78
    before: `Look at the bars. Is 2 over 5 shorter or longer than ${values[1]}?`
    after:  `Look at the bars. Is 2 fifths shorter or longer than ${values[1]}?`
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:80
    before: "Think of 1 over 2 + 1 over 3 as 1 over 2, and then 1 over 3 more. Is that bigger or smaller than 1 over 2?"
    after:  "Think of one half + one third as one half, and then one third more. Is that bigger or smaller than one half?"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:82
    before: "Read your first sentence again. 2 over 5 is less than 1 over 2. Should 1 over 2 + 1 over 3 be more or less than 1 over 2?"
    after:  "Read your first sentence again. 2 fifths is less than one half. Should one half + one third be more or less than one half?"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:95
    before: "1 over 3 in ninths"
    after:  "one third in ninths"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:100
    before: >. So 1 over 3 + 1 over 9 = <
    after:  >. So one third + 1 over 9 = <
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:103
    before: "Right! Now the pieces are the same size: 3 ninths + 1 ninth = 4 ninths. The answer is 4 over 9, not 2 over 12."
    after:  "Right! Now the pieces are the same size: 3 ninths + 1 ninth = 4 ninths. The answer is 4 over 9, not 2 twelfths."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:134
    before: "1 and 1 over 4"
    after:  "1 and one fourth"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:143
    before: "Yes. Adding across never works: it gives 4 over 6, which is less than 1. But 3 over 4 and 1 over 2 are each at least 1 over 2, so the sum is more than 1. 1 ove
    after:  "Yes. Adding across never works: it gives 4 sixths, which is less than 1. But 3 fourths and one half are each at least one half, so the sum is more than 1. one 
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:145
    before: "Look again at question 1. Adding across gave 2 over 5, which is too small. So it does not always work."
    after:  "Look again at question 1. Adding across gave 2 fifths, which is too small. So it does not always work."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:149
    before: `You added across. ${t} is less than 3 over 4, but adding should make a bigger number. 1 over 2 = 2 over 4, so add fourths.`
    after:  `You added across. ${t} is less than 3 fourths, but adding should make a bigger number. one half = 2 fourths, so add fourths.`
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:150
    before: "Not yet. 2 fits in 4, so write 1 over 2 in fourths first: 1 over 2 = 2 over 4. Then add the fourths. 4 fourths make 1 whole."
    after:  "Not yet. 2 fits in 4, so write one half in fourths first: one half = 2 fourths. Then add the fourths. 4 fourths make 1 whole."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:385
    before: "See why 1 over 2 + 1 over 3 is not 2 over 5. Pieces must be the same size before you add them."
    after:  "See why one half + one third is not 2 fifths. Pieces must be the same size before you add them."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:33
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:56
    before: "3 over 8"
    after:  "3 eighths"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:56
    before: "5 over 6"
    after:  "5 sixths"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:59
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:59
    before: "Benchmark closest to 3 over 8"
    after:  "Benchmark closest to 3 eighths"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:60
    before: "Benchmark closest to 5 over 6"
    after:  "Benchmark closest to 5 sixths"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:67
    before: "Yes. 3 over 8 is only 1 over 8 away from 1 over 2. 5 over 6 is only 1 over 6 away from 1."
    after:  "Yes. 3 eighths is only one eighth away from one half. 5 sixths is only one sixth away from 1."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:78
    before: "Benchmark for 1 over 8"
    after:  "Benchmark for one eighth"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:79
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:79
    before: "Benchmark for 3 over 5"
    after:  "Benchmark for 3 fifths"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:80
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:97
    before: "Right. 0 + 1 over 2 = 1 over 2. The exact answer, 29 over 40, is close to 1 over 2."
    after:  "Right. 0 + one half = one half. The exact answer, 29 over 40, is close to one half."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:98
    before: "Not quite. 1 over 8 is a tiny piece. 3 over 5 is a little more than half. Add the two benchmarks."
    after:  "Not quite. one eighth is a tiny piece. 3 fifths is a little more than half. Add the two benchmarks."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:109
    before: "2 over 11 compared to 1 over 3"
    after:  "2 over 11 compared to one third"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:110
    before: "The sum compared to 1 over 3"
    after:  "The sum compared to one third"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:119
    before: "Correct. The estimate is 0 + 1 over 2 = 1 over 2, and 2 over 11 is close to 0. Also, 2 over 11 is less than 1 over 3 alone. Leo added across."
    after:  "Correct. The estimate is 0 + one half = one half, and 2 over 11 is close to 0. Also, 2 over 11 is less than one third alone. Leo added across."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:120
    before: "Not quite. Estimate first: 1 over 8 is close to 0 and 1 over 3 is close to 1 over 2. Is 2 over 11 close to 1 over 2?"
    after:  "Not quite. Estimate first: one eighth is close to 0 and one third is close to one half. Is 2 over 11 close to one half?"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:130
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:139
    before: "Yes! 21 over 24 − 8 over 24 = 13 over 24. That is close to 1 over 2, so it makes sense."
    after:  "Yes! 21 over 24 − 8 over 24 = 13 over 24. That is close to one half, so it makes sense."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:140
    before: "7 over 8 is close to 1. 1 over 3 is close to 1 over 2. Subtract the benchmarks."
    after:  "7 eighths is close to 1. one third is close to one half. Subtract the benchmarks."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:272
    before: "The estimate is far from the exact answer here. Try fractions closer to 0, 1 over 2 or 1."
    after:  "The estimate is far from the exact answer here. Try fractions closer to 0, one half or 1."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:334
    before: "Estimate first. Round each fraction part to 0, 1 over 2, or 1. About how much is the answer?"
    after:  "Estimate first. Round each fraction part to 0, one half, or 1. About how much is the answer?"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:335
    before: "Estimate first. Round each fraction to its benchmark: 0, 1 over 2, or 1. About how much is the answer?"
    after:  "Estimate first. Round each fraction to its benchmark: 0, one half, or 1. About how much is the answer?"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:540
    before: "3 over 8"
    after:  "3 eighths"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblems.tsx:546
    before: "Solve fraction word problems, and use benchmarks (0, 1 over 2, 1) to check that an answer makes sense."
    after:  "Solve fraction word problems, and use benchmarks (0, one half, 1) to check that an answer makes sense."
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblemsTest.tsx:29
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG10/AddingAndSubtractingFractionsLab/units/WordProblemsTest.tsx:68
    before: "Round each fraction to 0, 1 over 2, or 1."
    after:  "Round each fraction to 0, one half, or 1."
pages/math-levels/MG10/MG10_AddingAndSubtractingFractionsLab.tsx:96
    before: >1 over 2 + 1 over 3 = 5 over 6<
    after:  >one half + one third = 5 sixths<
pages/math-levels/MG10/WholeNumberAndDecimalOperationsLab/lib/decimals.ts:104
    before: "3 + 0 × 1 over 10 + 4 × 1 over 100 + 2 × 1 over 1000"
    after:  "3 + 0 × one tenth + 4 × one hundredth + 2 × 1 over 1000"
pages/math-levels/MG10/WholeNumberAndDecimalOperationsLab/lib/decimals.ts:112
    before: "4 + 7 over 10 + 5 over 1000"
    after:  "4 + 7 tenths + 5 over 1000"
pages/math-levels/MG10/WholeNumberAndDecimalOperationsLab/lib/decimals.ts:112
    before: "300 + 40 + 7 + 3 over 10 + 2 over 1000"
    after:  "300 + 40 + 7 + 3 tenths + 2 over 1000"
pages/math-levels/MG10/WholeNumberAndDecimalOperationsLab/lib/steps.ts:98
    before: "3.042 = 2 × 1 over 1000 + 3 + [ ] × 1 over 10 + [ ] × 1 over 100"
    after:  "3.042 = 2 × 1 over 1000 + 3 + [ ] × one tenth + [ ] × one hundredth"
pages/math-levels/MG10/WholeNumberAndDecimalOperationsLab/lib/steps.ts:144
    before: `Look at the number each box is times. 1 over 10 means tenths, 1 over 100 means hundredths, 1 over 1000 means thousandths.${w >= 10 ? " 100 means hundreds, 10 m
    after:  `Look at the number each box is times. one tenth means tenths, one hundredth means hundredths, 1 over 1000 means thousandths.${w >= 10 ? " 100 means hundreds, 1
pages/math-levels/MG10/WholeNumberAndDecimalOperationsLab/units/ReadingComparingDecimals.tsx:80
    before: "5 × 1 over 1000 + 6 + 3 × 1 over 10 as a decimal"
    after:  "5 × 1 over 1000 + 6 + 3 × one tenth as a decimal"
pages/math-levels/MG10/WholeNumberAndDecimalOperationsLab/units/ReadingComparingDecimals.tsx:81
    before: "4 × 1 over 100 + 8 as a decimal"
    after:  "4 × one hundredth + 8 as a decimal"
pages/math-levels/MG10/WholeNumberAndDecimalOperationsLab/units/ReadingComparingDecimals.tsx:93
    before: "Don't copy the digits in the order you see them. 1 over 10 means tenths, 1 over 100 means hundredths, 1 over 1000 means thousandths."
    after:  "Don't copy the digits in the order you see them. one tenth means tenths, one hundredth means hundredths, 1 over 1000 means thousandths."
pages/math-levels/MG10/WholeNumberAndDecimalOperationsLab/units/ReadingComparingDecimals.tsx:397
    before: >The third place after the point is the thousandths place. 3.042 is three and forty-two thousandths, or 3 + 0 × 1 over 10 + 4 × 1 over 100 + 2 × 1 over 1000.<
    after:  >The third place after the point is the thousandths place. 3.042 is three and forty-two thousandths, or 3 + 0 × one tenth + 4 × one hundredth + 2 × 1 over 1000.
pages/math-levels/MG11/GeometryLab/lib/math.ts:5
    before: "3 over 4"
    after:  "3 fourths"
pages/math-levels/MG11/GeometryLab/lib/math.ts:5
    before: "1 and 1 over 2"
    after:  "1 and one half"
pages/math-levels/MG11/GeometryLab/lib/math.ts:40
    before: "1 and 1 over 2"
    after:  "1 and one half"
pages/math-levels/MG11/GeometryLab/lib/math.ts:40
    before: "3 over 4"
    after:  "3 fourths"
pages/math-levels/MG11/GeometryLab/modules/WordProblems.tsx:77
    before: "5 over 2 × 3 over 2 = 15 over 4"
    after:  "5 halves × 3 halves = 15 fourths"
pages/math-levels/MG11/GeometryLab/modules/WordProblems.tsx:78
    before: "15 over 4 × 2 = 30 over 4"
    after:  "15 fourths × 2 = 30 fourths"
pages/math-levels/MG11/GeometryLab/shapes/primitives.tsx:92
    before: "1 and 1 over 2 ft"
    after:  "1 and one half ft"
pages/math-levels/MG11/MG11_PowersOfTen_PlaceValueExplorer.tsx:108
    before: "absolute bottom-[3px] left-[70%] z-[2] h-[11px] w-[11px] -translate-x-1 over 2 rounded-full bg-[#C93B33] dark:bg-[#FF8078]"
    after:  "absolute bottom-[3px] left-[70%] z-[2] h-[11px] w-[11px] -translate-x-one half rounded-full bg-[#C93B33] dark:bg-[#FF8078]"
pages/math-levels/MG11/MG11_PowersOfTen_questions.tsx:329
    before: "1 over 10"
    after:  "one tenth"
pages/math-levels/MG11/MultDivFractionLab/diagrams/RecipeCard.tsx:20
    before: "3 over 4"
    after:  "3 fourths"
pages/math-levels/MG11/MultDivFractionLab/diagrams/RecipeCard.tsx:20
    before: "9 and 2 over 3"
    after:  "9 and 2 thirds"
pages/math-levels/MG11/MultDivFractionLab/units/FractionDivision.tsx:140
    before: "= 2 over 3"
    after:  "= 2 thirds"
pages/math-levels/MG11/MultDivFractionLab/units/FractionDivision.tsx:556
    before: "1 and 1 over 3"
    after:  "1 and one third"
pages/math-levels/MG11/MultDivFractionLab/units/FractionDivision.tsx:614
    before: "1 and 1 over 2"
    after:  "1 and one half"
pages/math-levels/MG11/MultDivFractionLab/units/FractionDivision.tsx:615
    before: "2 and 1 over 4"
    after:  "2 and one fourth"
pages/math-levels/MG11/MultDivFractionLab/units/FractionDivision.tsx:1227
    before: "9 and 2 over 3"
    after:  "9 and 2 thirds"
pages/math-levels/MG11/MultDivFractionLab/units/FractionDivision.tsx:1322
    before: "2 over 5"
    after:  "2 fifths"
pages/math-levels/MG3/MeasurementTimeAndDataLab/units/TellingTimeTest.tsx:68
    before: "Clock 1 over 2 / 3"
    after:  "Clock one half / 3"
pages/math-levels/MG4/ShapesAndFractionsIntroLab/units/DefiningAttributesTest.tsx:77
    before: "Shape 1 over 2"
    after:  "Shape one half"
pages/math-levels/MG6/FractionsFoundationsLab/diagrams/ff.tsx:20
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG6/FractionsFoundationsLab/diagrams/ff.tsx:68
    before: "3 over 4"
    after:  "3 fourths"
pages/math-levels/MG6/FractionsFoundationsLab/diagrams/scenes3.tsx:47
    before: "6 over 3 = 2"
    after:  "6 thirds = 2"
pages/math-levels/MG6/FractionsFoundationsLab/diagrams/scenes5.tsx:20
    before: "3 over 8 < 5 over 8"
    after:  "3 eighths < 5 eighths"
pages/math-levels/MG6/FractionsFoundationsLab/units/FractionsEqualToWholeNumbers.tsx:100
    before: "6 over 6"
    after:  "6 sixths"
pages/math-levels/MG6/FractionsFoundationsLab/units/FractionsEqualToWholeNumbers.tsx:104
    before: "1 over 6"
    after:  "one sixth"
pages/math-levels/MG6/FractionsFoundationsLab/units/FractionsOnANumberLine.tsx:116
    before: "4 over 6"
    after:  "4 sixths"
pages/math-levels/MG6/FractionsFoundationsLab/units/FractionsOnANumberLine.tsx:120
    before: "6 over 4"
    after:  "6 fourths"
pages/math-levels/MG6/FractionsFoundationsLab/units/FractionsOnANumberLine.tsx:147
    before: "5 over 8"
    after:  "5 eighths"
pages/math-levels/MG6/FractionsFoundationsLab/units/FractionsOnANumberLine.tsx:151
    before: "6 over 8"
    after:  "6 eighths"
pages/math-levels/MG6/FractionsFoundationsLab/units/FractionsOnANumberLine.tsx:151
    before: "8 over 5"
    after:  "8 fifths"
pages/math-levels/MG6/FractionsFoundationsLab/units/FractionsOnANumberLine.tsx:206
    before: "4 over 3"
    after:  "4 thirds"
pages/math-levels/MG6/FractionsFoundationsLab/units/FractionsOnANumberLine.tsx:210
    before: "3 over 4"
    after:  "3 fourths"
pages/math-levels/MG6/FractionsFoundationsLab/units/FractionsOnANumberLine.tsx:210
    before: "1 over 3"
    after:  "one third"
pages/math-levels/MG6/FractionsFoundationsLab/units/WhatAFractionIs.tsx:124
    before: "4 over 6"
    after:  "4 sixths"
pages/math-levels/MG6/FractionsFoundationsLab/units/WhatAFractionIs.tsx:128
    before: "6 over 4"
    after:  "6 fourths"
pages/math-levels/MG6/FractionsFoundationsLab/units/WhatAFractionIs.tsx:225
    before: "2 over 4"
    after:  "2 fourths"
pages/math-levels/MG6/FractionsFoundationsLab/units/WhatAFractionIs.tsx:229
    before: "4 over 2"
    after:  "4 halves"
pages/math-levels/MG6/MG6_VerticalAddition.tsx:648
    before: "absolute -top-6 left-1 over 2 transform -translate-x-1 over 2 flex flex-col-reverse items-center"
    after:  "absolute -top-6 left-one half transform -translate-x-one half flex flex-col-reverse items-center"
pages/math-levels/MG6/MG6_VerticalAddition.tsx:690
    before: "absolute -top-6 left-1 over 2 transform -translate-x-1 over 2 flex flex-col-reverse items-center"
    after:  "absolute -top-6 left-one half transform -translate-x-one half flex flex-col-reverse items-center"
pages/math-levels/MG7/MG7_QuadrilateralsAndPartitioningLab.tsx:89
    before: >What makes a shape a quadrilateral, building quadrilaterals that aren't rhombuses, rectangles, or squares, and splitting shapes into equal-area parts named wit
    after:  >What makes a shape a quadrilateral, building quadrilaterals that aren't rhombuses, rectangles, or squares, and splitting shapes into equal-area parts named wit
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/diagrams/QuadTile.tsx:63
    before: 'T require). Unit 1 over 2'
    after:  'T require). Unit one half'
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreas.tsx:50
    before: "1 over 4 (one fourth)"
    after:  "one fourth (one fourth)"
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreas.tsx:50
    before: "1 over 2 (one half)"
    after:  "one half (one half)"
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreas.tsx:72
    before: "Right — when a whole is cut into 4 equal parts, each part is 1 over 4. The bottom number tells how many equal parts make the whole."
    after:  "Right — when a whole is cut into 4 equal parts, each part is one fourth. The bottom number tells how many equal parts make the whole."
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreas.tsx:119
    before: >there are 4 of them, so each one is 1 over 4<
    after:  >there are 4 of them, so each one is one fourth<
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreas.tsx:162
    before: "Right — area is how much space a part covers. Same number of unit squares means same area, even if the shapes are different. Each part is 1 over 2."
    after:  "Right — area is how much space a part covers. Same number of unit squares means same area, even if the shapes are different. Each part is one half."
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreas.tsx:192
    before: "False — each piece is 1 over 5 only if all 5 pieces have EQUAL area. 5 uneven pieces aren't fifths."
    after:  "False — each piece is one fifth only if all 5 pieces have EQUAL area. 5 uneven pieces aren't fifths."
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreas.tsx:209
    before: >Quick check: let's make sure "equal parts" and fractions like 1 over 4 make sense before you try practice problems.<
    after:  >Quick check: let's make sure "equal parts" and fractions like one fourth make sense before you try practice problems.<
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreas.tsx:327
    before: `Both parts cover ${blue} squares, so they're equal in area: each is 1 over 2, even though the shapes are different.`
    after:  `Both parts cover ${blue} squares, so they're equal in area: each is one half, even though the shapes are different.`
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreas.tsx:329
    before: "Each part is 1 over 2 — they have equal area."
    after:  "Each part is one half — they have equal area."
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreas.tsx:331
    before: "The bigger-looking part is 1 over 2 and the other is less."
    after:  "The bigger-looking part is one half and the other is less."
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreas.tsx:334
    before: "Equal area doesn't need the same shape. Two parts that cover the same amount are each 1 over 2."
    after:  "Equal area doesn't need the same shape. Two parts that cover the same amount are each one half."
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreas.tsx:342
    before: "Yes — equal area, so each part is 1 over 2."
    after:  "Yes — equal area, so each part is one half."
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreas.tsx:342
    before: "No — they cover different amounts, so neither part is 1 over 2."
    after:  "No — they cover different amounts, so neither part is one half."
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreas.tsx:353
    before: "Are they right — is each part 1 over 2 of the whole?"
    after:  "Are they right — is each part one half of the whole?"
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreas.tsx:355
    before: `${blue} = ${orange}, so the parts are equal in area. Each is 1 over 2, even though they look different.`
    after:  `${blue} = ${orange}, so the parts are equal in area. Each is one half, even though they look different.`
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreas.tsx:359
    before: "No — they cover different amounts, so neither part is 1 over 2."
    after:  "No — they cover different amounts, so neither part is one half."
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreas.tsx:359
    before: "Yes — equal area, so each part is 1 over 2."
    after:  "Yes — equal area, so each part is one half."
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreas.tsx:359
    before: "Yes — there are 2 pieces, so each one is 1 over 2."
    after:  "Yes — there are 2 pieces, so each one is one half."
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreas.tsx:444
    before: "Split a shape into parts that all have the same area, and name one part with a unit fraction like 1 over 4."
    after:  "Split a shape into parts that all have the same area, and name one part with a unit fraction like one fourth."
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreasTest.tsx:109
    before: "1 over 2 — two equal-area parts are halves, whatever their shapes."
    after:  "one half — two equal-area parts are halves, whatever their shapes."
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreasTest.tsx:111
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreasTest.tsx:227
    before: "This rectangle is cut into 4 pieces. Is each piece 1 over 4 of the whole?"
    after:  "This rectangle is cut into 4 pieces. Is each piece one fourth of the whole?"
pages/math-levels/MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreasTest.tsx:233
    before: "Yes — there are 4 pieces, so each is 1 over 4."
    after:  "Yes — there are 4 pieces, so each is one fourth."
pages/math-levels/MG7/TimeMeasurementAndDataLab/diagrams/LinePlot.tsx:5
    before: "3 and 1 over 4"
    after:  "3 and one fourth"
pages/math-levels/MG7/TimeMeasurementAndDataLab/diagrams/LinePlot.tsx:5
    before: "3 and 1 over 2"
    after:  "3 and one half"
pages/math-levels/MG7/TimeMeasurementAndDataLab/diagrams/LinePlot.tsx:5
    before: "3 and 3 over 4"
    after:  "3 and 3 fourths"
pages/math-levels/MG7/TimeMeasurementAndDataLab/diagrams/LinePlot.tsx:10
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG7/TimeMeasurementAndDataLab/units/LinePlotsWithFractionalData.tsx:106
    before: >Above the FIRST short tick after 3 — exactly 3 and 1 over 4<
    after:  >Above the FIRST short tick after 3 — exactly 3 and one fourth<
pages/math-levels/MG7/TimeMeasurementAndDataLab/units/LinePlotsWithFractionalData.tsx:116
    before: "Correct — between 3 and 4 there are three ticks: short (3 and 1 over 4), medium (3 and 1 over 2), short (3 and 3 over 4). The dot goes exactly at 3 and 1 over 
    after:  "Correct — between 3 and 4 there are three ticks: short (3 and one fourth), medium (3 and one half), short (3 and 3 fourths). The dot goes exactly at 3 and one 
pages/math-levels/MG7/TimeMeasurementAndDataLab/units/LinePlotsWithFractionalData.tsx:117
    before: "Not quite — the plot is marked in quarter inches, so don't round. Between 3 and 4: the first short tick is 3 and 1 over 4, the medium tick is 3 and 1 over 2, t
    after:  "Not quite — the plot is marked in quarter inches, so don't round. Between 3 and 4: the first short tick is 3 and one fourth, the medium tick is 3 and one half,
pages/math-levels/MG7/TimeMeasurementAndDataLab/units/LinePlotsWithFractionalData.tsx:137
    before: "How many crayons measured 2 and 1 over 2 inches?"
    after:  "How many crayons measured 2 and one half inches?"
pages/math-levels/MG7/TimeMeasurementAndDataLab/units/LinePlotsWithFractionalData.tsx:137
    before: "2 and 1 over 2."
    after:  "2 and one half."
pages/math-levels/MG7/TimeMeasurementAndDataLab/units/LinePlotsWithFractionalData.tsx:147
    before: >2 and 1 over 2 — that's the length<
    after:  >2 and one half — that's the length<
pages/math-levels/MG7/TimeMeasurementAndDataLab/units/LinePlotsWithFractionalData.tsx:148
    before: >4 — count the dots stacked above 2 and 1 over 2<
    after:  >4 — count the dots stacked above 2 and one half<
pages/math-levels/MG7/TimeMeasurementAndDataLab/units/LinePlotsWithFractionalData.tsx:158
    before: " asks for a count: there are 4 dots above 2 and 1 over 2, so 4 crayons."
    after:  " asks for a count: there are 4 dots above 2 and one half, so 4 crayons."
pages/math-levels/MG7/TimeMeasurementAndDataLab/units/LinePlotsWithFractionalData.tsx:159
    before: "Not quite — 2 and 1 over 2 is the length being asked about, not how many. Count the dots stacked above 2 and 1 over 2: there are 4, so 4 crayons."
    after:  "Not quite — 2 and one half is the length being asked about, not how many. Count the dots stacked above 2 and one half: there are 4, so 4 crayons."
pages/math-levels/MG7/TimeMeasurementAndDataLab/units/LinePlotsWithFractionalData.tsx:196
    before: "Correct — unlabeled ticks are still real positions. 3 and 3 over 4 goes on the short tick just before 4, not on the 4 itself."
    after:  "Correct — unlabeled ticks are still real positions. 3 and 3 fourths goes on the short tick just before 4, not on the 4 itself."
pages/math-levels/MG7/TimeMeasurementAndDataLab/units/LinePlotsWithFractionalData.tsx:197
    before: "Not quite — the unlabeled ticks still count. 3 and 3 over 4 has its own tick (the short one just before 4); moving it to 4 changes the data."
    after:  "Not quite — the unlabeled ticks still count. 3 and 3 fourths has its own tick (the short one just before 4); moving it to 4 changes the data."
pages/math-levels/MG7/TimeMeasurementAndDataLab/units/LinePlotsWithFractionalData.tsx:305
    before: `How long is the ${obj.name}, to the nearest 1 over 4 inch? (Type the whole number and the fraction.)`
    after:  `How long is the ${obj.name}, to the nearest one fourth inch? (Type the whole number and the fraction.)`
pages/math-levels/MG7/TimeMeasurementAndDataLab/units/LinePlotsWithFractionalData.tsx:401
    before: `After ${whole}: short tick = ${whole} 1 over 4, medium tick = ${whole} 1 over 2, short tick = ${whole} 3 over 4.`
    after:  `After ${whole}: short tick = ${whole} one fourth, medium tick = ${whole} one half, short tick = ${whole} 3 fourths.`
pages/math-levels/MG7/TimeMeasurementAndDataLab/units/LinePlotsWithFractionalData.tsx:410
    before: `Count only the dots on the ${inchText(v)} tick — not the ones on ${whole} or ${whole} 1 over 2 next to it.`
    after:  `Count only the dots on the ${inchText(v)} tick — not the ones on ${whole} or ${whole} one half next to it.`
pages/math-levels/MG7/TimeMeasurementAndDataLab/units/LinePlotsWithFractionalData.tsx:434
    before: >Between two whole inches: short tick = 1 over 4, medium tick = 1 over 2, short tick = 3 over 4. Put each dot on its exact tick — don't round.<
    after:  >Between two whole inches: short tick = one fourth, medium tick = one half, short tick = 3 fourths. Put each dot on its exact tick — don't round.<
pages/math-levels/MG7/TimeMeasurementAndDataLab/units/LinePlotsWithFractionalDataTest.tsx:34
    before: `How long is the ${obj.name}, to the nearest 1 over 4 inch? (Type the whole number and the fraction.)`
    after:  `How long is the ${obj.name}, to the nearest one fourth inch? (Type the whole number and the fraction.)`
pages/math-levels/MG7/TimeMeasurementAndDataLab/units/LinePlotsWithFractionalDataTest.tsx:149
    before: `After ${Math.floor(v)}: short tick = 1 over 4, medium = 1 over 2, short = 3 over 4. Count only that tick's dots.`
    after:  `After ${Math.floor(v)}: short tick = one fourth, medium = one half, short = 3 fourths. Count only that tick's dots.`
pages/math-levels/MG8/AnglesAndProtractorLab/lib/angleFacts.ts:10
    before: "1 over 4"
    after:  "one fourth"
pages/math-levels/MG8/AnglesAndProtractorLab/lib/angleFacts.ts:11
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG8/AnglesAndProtractorLab/lib/angleFacts.ts:12
    before: "3 over 4"
    after:  "3 fourths"
pages/math-levels/MG8/AnglesAndProtractorLab/units/SketchingAngles.tsx:241
    before: `${target}° is ${name} — ${target === 90 ? "1 over 4" : "1 over 2"} of 360°.`
    after:  `${target}° is ${name} — ${target === 90 ? "one fourth" : "one half"} of 360°.`
pages/math-levels/MG8/AnglesAndProtractorLab/units/WhatIsAnAngle.tsx:180
    before: "Not quite — degrees are not percents. A full circle is 360°, and a quarter turn is 1 over 4 of that."
    after:  "Not quite — degrees are not percents. A full circle is 360°, and a quarter turn is one fourth of that."
pages/math-levels/MG8/AnglesAndProtractorLab/units/WhatIsAnAngle.tsx:313
    before: "1 over 3"
    after:  "one third"
pages/math-levels/MG8/AnglesAndProtractorLab/units/WhatIsAnAngleTest.tsx:31
    before: "1 over 3"
    after:  "one third"
pages/math-levels/MG8/AnglesAndProtractorLab/units/WhatIsAnAngleTest.tsx:181
    before: "1 over 100 of a circle"
    after:  "one hundredth of a circle"
pages/math-levels/MG9/DecimalsLab/lib/decimals.ts:51
    before: "0.47 = 47 over 100"
    after:  "0.47 = 47 hundredths"
pages/math-levels/MG9/DecimalsLab/units/DecimalNotation.tsx:112
    before: "Correct — the first place after the point is tenths, the second is hundredths. 0.47 = 4 tenths + 7 hundredths = 47 over 100."
    after:  "Correct — the first place after the point is tenths, the second is hundredths. 0.47 = 4 tenths + 7 hundredths = 47 hundredths."
pages/math-levels/MG9/DecimalsLab/units/DecimalNotation.tsx:177
    before: "Not quite — whole number before the point, then tenths, then hundredths. Does 4 over 100 have any tenths?"
    after:  "Not quite — whole number before the point, then tenths, then hundredths. Does 4 hundredths have any tenths?"
pages/math-levels/MG9/DecimalsLab/units/DecimalNotation.tsx:505
    before: "47 over 100 = 0.47"
    after:  "47 hundredths = 0.47"
pages/math-levels/MG9/DecimalsLab/units/DecimalNotation.tsx:517
    before: >The first digit after the point is tenths; the second is hundredths. 3 over 10 = 0.3 and 47 over 100 = 0.47.<
    after:  >The first digit after the point is tenths; the second is hundredths. 3 tenths = 0.3 and 47 hundredths = 0.47.<
pages/math-levels/MG9/DecimalsLab/units/DecimalNotation.tsx:518
    before: >7 over 100 has no tenths, so a 0 holds the tenths place: 0.07. Without it, 0.7 would mean 7 tenths — ten times as much.<
    after:  >7 hundredths has no tenths, so a 0 holds the tenths place: 0.07. Without it, 0.7 would mean 7 tenths — ten times as much.<
pages/math-levels/MG9/DecimalsLab/units/DecimalNotationTest.tsx:13
    before: "3 over 10"
    after:  "3 tenths"
pages/math-levels/MG9/DecimalsLab/units/TenthsToHundredths.tsx:40
    before: "54 over 100"
    after:  "54 hundredths"
pages/math-levels/MG9/DecimalsLab/units/TenthsToHundredths.tsx:96
    before: "Correct — the square is cut into 10 strips, so one strip is a tenth. Each strip holds 10 tiny squares, and there are 100 tiny squares in all, so 1 over 10 = 10
    after:  "Correct — the square is cut into 10 strips, so one strip is a tenth. Each strip holds 10 tiny squares, and there are 100 tiny squares in all, so one tenth = 10
pages/math-levels/MG9/DecimalsLab/units/TenthsToHundredths.tsx:128
    before: "27 over 100"
    after:  "27 hundredths"
pages/math-levels/MG9/DecimalsLab/units/TenthsToHundredths.tsx:128
    before: >27 over 100<
    after:  >27 hundredths<
pages/math-levels/MG9/DecimalsLab/units/TenthsToHundredths.tsx:129
    before: "27 over 10"
    after:  "27 tenths"
pages/math-levels/MG9/DecimalsLab/units/TenthsToHundredths.tsx:129
    before: >27 over 10<
    after:  >27 tenths<
pages/math-levels/MG9/DecimalsLab/units/TenthsToHundredths.tsx:130
    before: "54 over 100"
    after:  "54 hundredths"
pages/math-levels/MG9/DecimalsLab/units/TenthsToHundredths.tsx:130
    before: >54 over 100<
    after:  >54 hundredths<
pages/math-levels/MG9/DecimalsLab/units/TenthsToHundredths.tsx:131
    before: "324 over 100"
    after:  "324 hundredths"
pages/math-levels/MG9/DecimalsLab/units/TenthsToHundredths.tsx:131
    before: >324 over 100<
    after:  >324 hundredths<
pages/math-levels/MG9/DecimalsLab/units/TenthsToHundredths.tsx:141
    before: "Correct — 3 tenths and 24 hundredths are different-size pieces, so you can't just add 3 + 24. Rewrite first: 3 over 10 = 30 over 100, then 30 over 100 + 24 ove
    after:  "Correct — 3 tenths and 24 hundredths are different-size pieces, so you can't just add 3 + 24. Rewrite first: 3 tenths = 30 hundredths, then 30 hundredths + 24 
pages/math-levels/MG9/DecimalsLab/units/TenthsToHundredths.tsx:142
    before: "Not quite — is a tenth the same size as a hundredth? Rewrite 3 over 10 as hundredths before adding."
    after:  "Not quite — is a tenth the same size as a hundredth? Rewrite 3 tenths as hundredths before adding."
pages/math-levels/MG9/DecimalsLab/units/TenthsToHundredths.tsx:164
    before: "Correct — it can go past 1 whole. 7 over 10 + 80 over 100 = 70 over 100 + 80 over 100 = 150 over 100, which is 1 whole and 50 over 100."
    after:  "Correct — it can go past 1 whole. 7 tenths + 80 hundredths = 70 hundredths + 80 hundredths = 150 hundredths, which is 1 whole and 50 hundredths."
pages/math-levels/MG9/DecimalsLab/units/TenthsToHundredths.tsx:165
    before: "Not quite — try 7 over 10 + 80 over 100. Rewrite 7 over 10 as hundredths and add. Is it less than 100 over 100?"
    after:  "Not quite — try 7 tenths + 80 hundredths. Rewrite 7 tenths as hundredths and add. Is it less than 100 hundredths?"
pages/math-levels/MG9/DecimalsLab/units/TenthsToHundredths.tsx:212
    before: "Not quite — each tenth is 10 hundredths. Rewrite 6 over 10 first, then add the 5 hundredths."
    after:  "Not quite — each tenth is 10 hundredths. Rewrite 6 tenths first, then add the 5 hundredths."
pages/math-levels/MG9/DecimalsLab/units/TenthsToHundredths.tsx:493
    before: `${10 * a} + ${b} = ${s}, so the total is ${s}/100 — more than 100 over 100.`
    after:  `${10 * a} + ${b} = ${s}, so the total is ${s}/100 — more than 100 hundredths.`
pages/math-levels/MG9/DecimalsLab/units/TenthsToHundredths.tsx:515
    before: "3 over 10 + 24 over 100 = 54 over 100"
    after:  "3 tenths + 24 hundredths = 54 hundredths"
pages/math-levels/MG9/DecimalsLab/units/TenthsToHundredths.tsx:525
    before: >One tenth is 10 hundredths, so 3 over 10 = 30 over 100.<
    after:  >One tenth is 10 hundredths, so 3 tenths = 30 hundredths.<
pages/math-levels/MG9/DecimalsLab/units/TenthsToHundredths.tsx:526
    before: >To add 3 over 10 + 24 over 100, rename the tenths FIRST: 30 over 100 + 24 over 100 = 54 over 100. Never add 3 + 24 — those are different-size pieces.<
    after:  >To add 3 tenths + 24 hundredths, rename the tenths FIRST: 30 hundredths + 24 hundredths = 54 hundredths. Never add 3 + 24 — those are different-size pieces.<
pages/math-levels/MG9/FractionOperationsLab/lib/fractions.ts:31
    before: "2 and 3 over 8"
    after:  "2 and 3 eighths"
pages/math-levels/MG9/FractionOperationsLab/lib/fractions.ts:31
    before: "3 over 8"
    after:  "3 eighths"
pages/math-levels/MG9/FractionOperationsLab/lib/fractions.ts:312
    before: "3 over 8"
    after:  "3 eighths"
pages/math-levels/MG9/FractionOperationsLab/lib/fractions.ts:312
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG9/FractionOperationsLab/lib/fractions.ts:313
    before: "1 and 1 over 4"
    after:  "1 and one fourth"
pages/math-levels/MG9/FractionOperationsLab/lib/steps.tsx:25
    before: "2 and 3 over 8"
    after:  "2 and 3 eighths"
pages/math-levels/MG9/FractionOperationsLab/lib/words.ts:34
    before: "3 over 4 yard"
    after:  "3 fourths yard"
pages/math-levels/MG9/FractionOperationsLab/lib/words.ts:34
    before: "2 and 1 over 4 yards"
    after:  "2 and one fourth yards"
pages/math-levels/MG9/FractionOperationsLab/lib/words.ts:65
    before: `${each} 3 over 4 ${one}.`
    after:  `${each} 3 fourths ${one}.`
pages/math-levels/MG9/FractionOperationsLab/units/AddSubtractFractions.tsx:43
    before: "Took away 1 whole and 3 over 4 — 1 whole and 2 over 4 are left."
    after:  "Took away 1 whole and 3 fourths — 1 whole and 2 fourths are left."
pages/math-levels/MG9/FractionOperationsLab/units/AddSubtractFractions.tsx:43
    before: "One whole is now 4 loose fourths: 2 wholes and 5 over 4."
    after:  "One whole is now 4 loose fourths: 2 wholes and 5 fourths."
pages/math-levels/MG9/FractionOperationsLab/units/AddSubtractFractions.tsx:43
    before: "3 wholes and 1 over 4."
    after:  "3 wholes and one fourth."
pages/math-levels/MG9/FractionOperationsLab/units/AddSubtractFractions.tsx:46
    before: "Can you take 3 over 4 from 1 over 4"
    after:  "Can you take 3 fourths from one fourth"
pages/math-levels/MG9/FractionOperationsLab/units/AddSubtractFractions.tsx:75
    before: "Yes — 3 and 1 over 4 = 2 + 4 over 4 + 1 over 4 = 2 and 5 over 4. Same amount, just one whole opened up into pieces."
    after:  "Yes — 3 and one fourth = 2 + 4 fourths + one fourth = 2 and 5 fourths. Same amount, just one whole opened up into pieces."
pages/math-levels/MG9/FractionOperationsLab/units/AddSubtractFractions.tsx:93
    before: "Correct — 2 − 1 = 1 whole, and 5 over 4 − 3 over 4 = 2 over 4. So 3 and 1 over 4 − 1 and 3 over 4 = 1 and 2 over 4. Check: 1 and 2 over 4 + 1 and 3 over 4 = 2 
    after:  "Correct — 2 − 1 = 1 whole, and 5 fourths − 3 fourths = 2 fourths. So 3 and one fourth − 1 and 3 fourths = 1 and 2 fourths. Check: 1 and 2 fourths + 1 and 3 fou
pages/math-levels/MG9/FractionOperationsLab/units/AddSubtractFractions.tsx:94
    before: "Not quite — subtract the wholes (2 − 1), then the fourths (5 over 4 − 3 over 4)."
    after:  "Not quite — subtract the wholes (2 − 1), then the fourths (5 fourths − 3 fourths)."
pages/math-levels/MG9/FractionOperationsLab/units/AddSubtractFractions.tsx:134
    before: "Correct — 3 + 4 = 7 pieces (the numerator counts them), and they're still eighths (the denominator names the size): 7 over 8."
    after:  "Correct — 3 + 4 = 7 pieces (the numerator counts them), and they're still eighths (the denominator names the size): 7 eighths."
pages/math-levels/MG9/FractionOperationsLab/units/AddSubtractFractions.tsx:147
    before: "Correct — flipping changes the problem. Check Jo's answer: 2 and 2 over 4 + 1 and 3 over 4 = 4 and 1 over 4, not 3 and 1 over 4. The real answer, 1 and 2 over 
    after:  "Correct — flipping changes the problem. Check Jo's answer: 2 and 2 fourths + 1 and 3 fourths = 4 and one fourth, not 3 and one fourth. The real answer, 1 and 2
pages/math-levels/MG9/FractionOperationsLab/units/AddSubtractFractions.tsx:148
    before: "Not quite — try checking Jo's answer by adding it back: 2 and 2 over 4 + 1 and 3 over 4 = 4 and 1 over 4. Is that the number we started with?"
    after:  "Not quite — try checking Jo's answer by adding it back: 2 and 2 fourths + 1 and 3 fourths = 4 and one fourth. Is that the number we started with?"
pages/math-levels/MG9/FractionOperationsLab/units/AddSubtractFractions.tsx:166
    before: "Correct — 6 of the 9 sixths make one whole, with 3 over 6 left: 9 over 6 = 1 and 3 over 6."
    after:  "Correct — 6 of the 9 sixths make one whole, with 3 sixths left: 9 sixths = 1 and 3 sixths."
pages/math-levels/MG9/FractionOperationsLab/units/DecomposingFractions.tsx:55
    before: "What each 1 over 6 is called"
    after:  "What each one sixth is called"
pages/math-levels/MG9/FractionOperationsLab/units/DecomposingFractions.tsx:56
    before: "How many of them make 5 over 6"
    after:  "How many of them make 5 sixths"
pages/math-levels/MG9/FractionOperationsLab/units/DecomposingFractions.tsx:63
    before: "Correct — a fraction with 1 on top is a unit fraction, one single piece. 5 over 6 is just 5 of those 1 over 6 pieces put together."
    after:  "Correct — a fraction with 1 on top is a unit fraction, one single piece. 5 sixths is just 5 of those one sixth pieces put together."
pages/math-levels/MG9/FractionOperationsLab/units/DecomposingFractions.tsx:64
    before: "Not quite. A fraction with a 1 on top is one single piece — count how many of those pieces make 5 over 6."
    after:  "Not quite. A fraction with a 1 on top is one single piece — count how many of those pieces make 5 sixths."
pages/math-levels/MG9/FractionOperationsLab/units/DecomposingFractions.tsx:77
    before: "an eighth (1 over 8)"
    after:  "an eighth (one eighth)"
pages/math-levels/MG9/FractionOperationsLab/units/DecomposingFractions.tsx:77
    before: "a fifth (1 over 5)"
    after:  "a fifth (one fifth)"
pages/math-levels/MG9/FractionOperationsLab/units/DecomposingFractions.tsx:77
    before: "an eighth (1 over 8)"
    after:  "an eighth (one eighth)"
pages/math-levels/MG9/FractionOperationsLab/units/DecomposingFractions.tsx:105
    before: "Correct — 1 over 6 + 1 over 6 + 1 over 6 + 1 over 6 + 1 over 6 is the only unit-fraction way, but two parts can be 1 + 4 or 2 + 3 (two different ways). 1 over 
    after:  "Correct — one sixth + one sixth + one sixth + one sixth + one sixth is the only unit-fraction way, but two parts can be 1 + 4 or 2 + 3 (two different ways). on
pages/math-levels/MG9/FractionOperationsLab/units/DecomposingFractions.tsx:106
    before: "Not quite. Unit fractions are all the same size, so there's only one way to write 5 over 6 with them. For two parts, which numerator goes with 1 to make 5?"
    after:  "Not quite. Unit fractions are all the same size, so there's only one way to write 5 sixths with them. For two parts, which numerator goes with 1 to make 5?"
pages/math-levels/MG9/FractionOperationsLab/units/DecomposingFractions.tsx:119
    before: "1 over 6"
    after:  "one sixth"
pages/math-levels/MG9/FractionOperationsLab/units/DecomposingFractions.tsx:119
    before: "What 6 over 6 equals"
    after:  "What 6 sixths equals"
pages/math-levels/MG9/FractionOperationsLab/units/DecomposingFractions.tsx:126
    before: "Correct — 7 over 6 = 6 over 6 + 1 over 6, and 6 over 6 fills one whole bar. So 7 over 6 = 1 + 1 over 6."
    after:  "Correct — 7 sixths = 6 sixths + one sixth, and 6 sixths fills one whole bar. So 7 sixths = 1 + one sixth."
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:19
    before: "2 over 4"
    after:  "2 fourths"
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:45
    before: "Dots above 3 over 4"
    after:  "Dots above 3 fourths"
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:51
    before: "Right — 3 dots, so 3 beetles that were each 3 over 4 inch long."
    after:  "Right — 3 dots, so 3 beetles that were each 3 fourths inch long."
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:52
    before: "Not quite — find the 3 over 4 tick (it's highlighted) and count only the dots stacked on it."
    after:  "Not quite — find the 3 fourths tick (it's highlighted) and count only the dots stacked on it."
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:64
    before: "Yes — 3 + 3 + 3 = 9 fourths. (That's 3 × 3 over 4 — the multiplying idea from Unit 4!)"
    after:  "Yes — 3 + 3 + 3 = 9 fourths. (That's 3 × 3 fourths — the multiplying idea from Unit 4!)"
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:65
    before: "Not quite — add the numerators of the three copies of 3 over 4: 3 + 3 + 3. The pieces stay fourths."
    after:  "Not quite — add the numerators of the three copies of 3 fourths: 3 + 3 + 3. The pieces stay fourths."
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:82
    before: "Correct — 8 of the 9 fourths make 2 whole inches, with 1 over 4 left: 2 and 1 over 4 inches in all."
    after:  "Correct — 8 of the 9 fourths make 2 whole inches, with one fourth left: 2 and one fourth inches in all."
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:100
    before: "4 dots at 1 over 2 total 4 and 1 over 2"
    after:  "4 dots at one half total 4 and one half"
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:116
    before: "1 over 8 of an inch"
    after:  "one eighth of an inch"
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:117
    before: "3 beetles were each 3 over 4 inch long"
    after:  "3 beetles were each 3 fourths inch long"
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:117
    before: "one beetle was 3 and 3 over 4 inches long"
    after:  "one beetle was 3 and 3 fourths inches long"
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:117
    before: "3 over 4 of the beetles"
    after:  "3 fourths of the beetles"
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:117
    before: "3 beetles were each 3 over 4 inch long"
    after:  "3 beetles were each 3 fourths inch long"
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:117
    before: "What 3 dots above 3 over 4 mean"
    after:  "What 3 dots above 3 fourths mean"
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:124
    before: "Correct — every dot is one beetle, placed above its length. A stack of 3 dots at 3 over 4 means three beetles that each measured 3 over 4 inch."
    after:  "Correct — every dot is one beetle, placed above its length. A stack of 3 dots at 3 fourths means three beetles that each measured 3 fourths inch."
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:136
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:136
    before: "7 over 8"
    after:  "7 eighths"
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:136
    before: "7 over 8"
    after:  "7 eighths"
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:137
    before: "7 over 8"
    after:  "7 eighths"
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:137
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:137
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:144
    before: "Correct — the LONGEST is the dot farthest to the right (7 over 8). The MOST COMMON length is the tallest stack (1 over 2, with 4 dots). Two different questions
    after:  "Correct — the LONGEST is the dot farthest to the right (7 eighths). The MOST COMMON length is the tallest stack (one half, with 4 dots). Two different question
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:156
    before: "4 and 1 over 2"
    after:  "4 and one half"
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:156
    before: "4 over 8"
    after:  "4 eighths"
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:163
    before: "Correct — Theo wrote the count next to the length. The total is 1 over 2 + 1 over 2 + 1 over 2 + 1 over 2 = 4 over 2 = 2 inches."
    after:  "Correct — Theo wrote the count next to the length. The total is one half + one half + one half + one half = 4 halves = 2 inches."
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:164
    before: "Not quite. Four beetles that are each 1 over 2 inch: add 1 over 2 four times. Is that 4 and 1 over 2?"
    after:  "Not quite. Four beetles that are each one half inch: add one half four times. Is that 4 and one half?"
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:440
    before: `Click above the right tick for each measurement (${s.data.length} dots in all). Watch out: a measurement like 2 over 4 goes on the tick labeled 1 over 2 — same
    after:  `Click above the right tick for each measurement (${s.data.length} dots in all). Watch out: a measurement like 2 fourths goes on the tick labeled one half — sam
pages/math-levels/MG9/FractionOperationsLab/units/FractionLinePlots.tsx:472
    before: >Each dot is one measurement, placed above its value. A stack of 3 dots at 3 over 4 means three things each measured 3 over 4.<
    after:  >Each dot is one measurement, placed above its value. A stack of 3 dots at 3 fourths means three things each measured 3 fourths.<
pages/math-levels/MG9/FractionOperationsLab/units/FractionWordProblems.tsx:57
    before: "4 over 8 cup"
    after:  "4 eighths cup"
pages/math-levels/MG9/FractionOperationsLab/units/FractionWordProblems.tsx:57
    before: "10 over 8 cup"
    after:  "10 eighths cup"
pages/math-levels/MG9/FractionOperationsLab/units/FractionWordProblems.tsx:57
    before: "4 over 8 cup"
    after:  "4 eighths cup"
pages/math-levels/MG9/FractionOperationsLab/units/FractionWordProblems.tsx:64
    before: " mean some is taken away: 7 over 8 − 3 over 8 = 4 over 8 cup. The pieces are still eighths."
    after:  " mean some is taken away: 7 eighths − 3 eighths = 4 eighths cup. The pieces are still eighths."
pages/math-levels/MG9/FractionOperationsLab/units/FractionWordProblems.tsx:78
    before: "he should have added the denominators: 2 over 4"
    after:  "he should have added the denominators: 2 fourths"
pages/math-levels/MG9/FractionOperationsLab/units/FractionWordProblems.tsx:101
    before: "Correct — false! They also have to be parts of the same whole (or same-size wholes). 1 over 2 of a small pizza + 1 over 2 of a large pizza isn't 2 over 2 of an
    after:  "Correct — false! They also have to be parts of the same whole (or same-size wholes). one half of a small pizza + one half of a large pizza isn't 2 halves of an
pages/math-levels/MG9/FractionOperationsLab/units/FractionWordProblems.tsx:120
    before: 'Correct — "bought more" makes it grow (add), "used" makes it shrink (subtract): 2 and 3 over 4 + 1 and 2 over 4 = 4 and 1 over 4, then 4 and 1 over 4 − 2 and 1
    after:  'Correct — "bought more" makes it grow (add), "used" makes it shrink (subtract): 2 and 3 fourths + 1 and 2 fourths = 4 and one fourth, then 4 and one fourth − 2
pages/math-levels/MG9/FractionOperationsLab/units/FractionWordProblems.tsx:194
    before: "1 over 2 of a small pizza"
    after:  "one half of a small pizza"
pages/math-levels/MG9/FractionOperationsLab/units/FractionWordProblems.tsx:194
    before: "1 over 2 of a large pizza"
    after:  "one half of a large pizza"
pages/math-levels/MG9/FractionOperationsLab/units/FractionWordProblems.tsx:196
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG9/FractionOperationsLab/units/FractionWordProblems.tsx:353
    before: >You can only add or subtract fractions of the SAME whole — 1 over 2 of a small pizza and 1 over 2 of a large pizza are not the same amount.<
    after:  >You can only add or subtract fractions of the SAME whole — one half of a small pizza and one half of a large pizza are not the same amount.<
pages/math-levels/MG9/FractionOperationsLab/units/MultiplyFractionByWhole.tsx:52
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG9/FractionOperationsLab/units/MultiplyFractionByWhole.tsx:52
    before: "1 over 5"
    after:  "one fifth"
pages/math-levels/MG9/FractionOperationsLab/units/MultiplyFractionByWhole.tsx:52
    before: "2 over 5"
    after:  "2 fifths"
pages/math-levels/MG9/FractionOperationsLab/units/MultiplyFractionByWhole.tsx:52
    before: "1 over 5"
    after:  "one fifth"
pages/math-levels/MG9/FractionOperationsLab/units/MultiplyFractionByWhole.tsx:59
    before: "Correct — 2 over 5 is 2 copies of the unit fraction 1 over 5: 2 over 5 = 2 × 1 over 5."
    after:  "Correct — 2 fifths is 2 copies of the unit fraction one fifth: 2 fifths = 2 × one fifth."
pages/math-levels/MG9/FractionOperationsLab/units/MultiplyFractionByWhole.tsx:72
    before: "6 over 5"
    after:  "6 fifths"
pages/math-levels/MG9/FractionOperationsLab/units/MultiplyFractionByWhole.tsx:72
    before: "5 over 6"
    after:  "5 sixths"
pages/math-levels/MG9/FractionOperationsLab/units/MultiplyFractionByWhole.tsx:72
    before: "6 over 5"
    after:  "6 fifths"
pages/math-levels/MG9/FractionOperationsLab/units/MultiplyFractionByWhole.tsx:79
    before: "Correct — 3 copies of 2 fifths is 6 fifths: 3 × 2 over 5 = 6 × 1 over 5 = 6 over 5. The pieces are still fifths, so it isn't 6 over 15."
    after:  "Correct — 3 copies of 2 fifths is 6 fifths: 3 × 2 fifths = 6 × one fifth = 6 fifths. The pieces are still fifths, so it isn't 6 over 15."
pages/math-levels/MG9/FractionOperationsLab/units/MultiplyFractionByWhole.tsx:91
    before: "Correct — false! 4 × 3 over 4 = 12 over 4 = 3 exactly. When the pieces fill whole bars with none left over, the product is a whole number."
    after:  "Correct — false! 4 × 3 fourths = 12 fourths = 3 exactly. When the pieces fill whole bars with none left over, the product is a whole number."
pages/math-levels/MG9/FractionOperationsLab/units/MultiplyFractionByWhole.tsx:92
    before: "Not quite — try 4 × 3 over 4: that's 12 fourths. How many whole bars do 12 fourths fill?"
    after:  "Not quite — try 4 × 3 fourths: that's 12 fourths. How many whole bars do 12 fourths fill?"
pages/math-levels/MG9/FractionOperationsLab/units/MultiplyFractionByWhole.tsx:101
    before: "5 + 3 over 4"
    after:  "5 + 3 fourths"
pages/math-levels/MG9/FractionOperationsLab/units/MultiplyFractionByWhole.tsx:101
    before: "5 × 3 over 4"
    after:  "5 × 3 fourths"
pages/math-levels/MG9/FractionOperationsLab/units/MultiplyFractionByWhole.tsx:101
    before: "5 × 4 over 3"
    after:  "5 × 4 thirds"
pages/math-levels/MG9/FractionOperationsLab/units/MultiplyFractionByWhole.tsx:101
    before: "5 × 3 over 4"
    after:  "5 × 3 fourths"
pages/math-levels/MG9/FractionOperationsLab/units/MultiplyFractionByWhole.tsx:103
    before: "Correct — 5 equal laps of 3 over 4 mile: 5 × 3 over 4 = 15 over 4 = 3 and 3 over 4 miles."
    after:  "Correct — 5 equal laps of 3 fourths mile: 5 × 3 fourths = 15 fourths = 3 and 3 fourths miles."
pages/math-levels/MG9/FractionOperationsLab/units/MultiplyFractionByWhole.tsx:325
    before: >Multiply the numerator by the whole number; the denominator (piece size) stays the same. Sometimes the answer is a whole number: 4 × 3 over 4 = 3.<
    after:  >Multiply the numerator by the whole number; the denominator (piece size) stays the same. Sometimes the answer is a whole number: 4 × 3 fourths = 3.<
pages/math-levels/MG9/IntroToFractionsLab/diagrams/FractionNumberLine.tsx:12
    before: "1 and 1 over 6"
    after:  "1 and one sixth"
pages/math-levels/MG9/IntroToFractionsLab/units/ComparingFractions.tsx:79
    before: "How many more shaded pieces 5 over 8 has"
    after:  "How many more shaded pieces 5 eighths has"
pages/math-levels/MG9/IntroToFractionsLab/units/ComparingFractions.tsx:87
    before: "Yes. Same-size pieces, so more pieces is more. 5 − 3 = 2, and 5 over 8 > 3 over 8."
    after:  "Yes. Same-size pieces, so more pieces is more. 5 − 3 = 2, and 5 eighths > 3 eighths."
pages/math-levels/MG9/IntroToFractionsLab/units/ComparingFractions.tsx:112
    before: "Right. Cutting a whole into 8 pieces makes smaller pieces than cutting it into 4. 2 eighths fill one fourth, so 1 over 4 > 1 over 8."
    after:  "Right. Cutting a whole into 8 pieces makes smaller pieces than cutting it into 4. 2 eighths fill one fourth, so one fourth > one eighth."
pages/math-levels/MG9/IntroToFractionsLab/units/ComparingFractions.tsx:122
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG9/IntroToFractionsLab/units/ComparingFractions.tsx:126
    before: "3 over 8 compared to 1 over 2"
    after:  "3 eighths compared to one half"
pages/math-levels/MG9/IntroToFractionsLab/units/ComparingFractions.tsx:128
    before: "4 over 6 compared to 1 over 2"
    after:  "4 sixths compared to one half"
pages/math-levels/MG9/IntroToFractionsLab/units/ComparingFractions.tsx:136
    before: "Yes. 3 over 8 is less than half and 4 over 6 is more than half, so 4 over 6 is bigger."
    after:  "Yes. 3 eighths is less than half and 4 sixths is more than half, so 4 sixths is bigger."
pages/math-levels/MG9/IntroToFractionsLab/units/ComparingFractions.tsx:149
    before: "2 over 3 in twelfths"
    after:  "2 thirds in twelfths"
pages/math-levels/MG9/IntroToFractionsLab/units/ComparingFractions.tsx:150
    before: "3 over 4 in twelfths"
    after:  "3 fourths in twelfths"
pages/math-levels/MG9/IntroToFractionsLab/units/ComparingFractions.tsx:158
    before: "Right, it is false. 3 over 4 has the bigger denominator, but 9 over 12 > 8 over 12, so 3 over 4 is bigger. The rule only works when the numerators are the same
    after:  "Right, it is false. 3 fourths has the bigger denominator, but 9 twelfths > 8 twelfths, so 3 fourths is bigger. The rule only works when the numerators are the 
pages/math-levels/MG9/IntroToFractionsLab/units/ComparingFractions.tsx:159
    before: "Not quite. For 2 over 3, multiply the top and bottom by 4. For 3 over 4, multiply the top and bottom by 3. Then compare."
    after:  "Not quite. For 2 thirds, multiply the top and bottom by 4. For 3 fourths, multiply the top and bottom by 3. Then compare."
pages/math-levels/MG9/IntroToFractionsLab/units/ComparingFractions.tsx:189
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG9/IntroToFractionsLab/units/ComparingFractions.tsx:444
    before: >Different everything: rename both with the same denominator (cross-multiplying is the shortcut), or compare each to a benchmark like 1 over 2.<
    after:  >Different everything: rename both with the same denominator (cross-multiplying is the shortcut), or compare each to a benchmark like one half.<
pages/math-levels/MG9/IntroToFractionsLab/units/ComparingFractionsTest.tsx:150
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG9/IntroToFractionsLab/units/ComparingFractionsTest.tsx:155
    before: "Compare each one to the benchmark 1 over 2 — no cross-multiplying needed."
    after:  "Compare each one to the benchmark one half — no cross-multiplying needed."
pages/math-levels/MG9/IntroToFractionsLab/units/ComparingFractionsTest.tsx:156
    before: `${n1}/${d1} is less than 1 over 2 (${n1} is less than half of ${d1}), and ${n2}/${d2} is more than 1 over 2 (${n2} is more than half of ${d2}) — so ${n2}/${d2}
    after:  `${n1}/${d1} is less than one half (${n1} is less than half of ${d1}), and ${n2}/${d2} is more than one half (${n2} is more than half of ${d2}) — so ${n2}/${d2}
pages/math-levels/MG9/IntroToFractionsLab/units/EquivalentFractions.tsx:62
    before: "Yes. Each third became 2 pieces. 2 × 2 = 4 and 3 × 2 = 6, so 2 over 3 = 4 over 6."
    after:  "Yes. Each third became 2 pieces. 2 × 2 = 4 and 3 × 2 = 6, so 2 thirds = 4 sixths."
pages/math-levels/MG9/IntroToFractionsLab/units/EquivalentFractions.tsx:78
    before: "Is 3 over 5 equal to 1 over 3"
    after:  "Is 3 fifths equal to one third"
pages/math-levels/MG9/IntroToFractionsLab/units/EquivalentFractions.tsx:86
    before: "Right. 1 over 3 is less than half, but 3 over 5 is more than half. Adding changes the amount. 1 × 2 = 2 and 3 × 2 = 6, so 1 over 3 = 2 over 6."
    after:  "Right. one third is less than half, but 3 fifths is more than half. Adding changes the amount. 1 × 2 = 2 and 3 × 2 = 6, so one third = 2 sixths."
pages/math-levels/MG9/IntroToFractionsLab/units/EquivalentFractions.tsx:99
    before: "How 9 over 12 compares to 3 over 4"
    after:  "How 9 twelfths compares to 3 fourths"
pages/math-levels/MG9/IntroToFractionsLab/units/EquivalentFractions.tsx:128
    before: "Yes. 2 × 2 = 4 and 5 × 2 = 10, so it is true. For 1 over 2: the top went from 1 to 5, so multiply by 5. 2 × 5 = 10."
    after:  "Yes. 2 × 2 = 4 and 5 × 2 = 10, so it is true. For one half: the top went from 1 to 5, so multiply by 5. 2 × 5 = 10."
pages/math-levels/MG9/IntroToFractionsLab/units/FractionForms.tsx:20
    before: "2 and 0 over 4"
    after:  "2 and 0 fourths"
pages/math-levels/MG9/IntroToFractionsLab/units/FractionForms.tsx:75
    before: "Not quite. Count all the parts in the bar. Which number in 3 over 8 matches that count?"
    after:  "Not quite. Count all the parts in the bar. Which number in 3 eighths matches that count?"
pages/math-levels/MG9/IntroToFractionsLab/units/FractionForms.tsx:89
    before: "2 and 1 over 4"
    after:  "2 and one fourth"
pages/math-levels/MG9/IntroToFractionsLab/units/FractionForms.tsx:89
    before: "9 over 4 as a mixed number"
    after:  "9 fourths as a mixed number"
pages/math-levels/MG9/IntroToFractionsLab/units/FractionForms.tsx:89
    before: "2 and 1 over 4"
    after:  "2 and one fourth"
pages/math-levels/MG9/IntroToFractionsLab/units/FractionForms.tsx:96
    before: "Yes. 8 fourths fill 2 whole bars, and 1 fourth is left over. 9 over 4 = 2 and 1 over 4."
    after:  "Yes. 8 fourths fill 2 whole bars, and 1 fourth is left over. 9 fourths = 2 and one fourth."
pages/math-levels/MG9/IntroToFractionsLab/units/FractionForms.tsx:104
    before: >2 and 2 over 3<
    after:  >2 and 2 thirds<
pages/math-levels/MG9/IntroToFractionsLab/units/FractionForms.tsx:115
    before: >2 and 2 over 3<
    after:  >2 and 2 thirds<
pages/math-levels/MG9/IntroToFractionsLab/units/FractionForms.tsx:118
    before: "Yes. 2 × 3 = 6 thirds, plus 2 more thirds makes 8 thirds. 2 and 2 over 3 = 8 over 3."
    after:  "Yes. 2 × 3 = 6 thirds, plus 2 more thirds makes 8 thirds. 2 and 2 thirds = 8 thirds."
pages/math-levels/MG9/IntroToFractionsLab/units/FractionForms.tsx:132
    before: "How many wholes 6 over 6 is equal to"
    after:  "How many wholes 6 sixths is equal to"
pages/math-levels/MG9/IntroToFractionsLab/units/FractionForms.tsx:139
    before: "Yes, it is false. A proper fraction is less than 1 whole. 6 over 6 fills the whole bar, so it is improper."
    after:  "Yes, it is false. A proper fraction is less than 1 whole. 6 sixths fills the whole bar, so it is improper."
pages/math-levels/MG9/IntroToFractionsLab/units/FractionForms.tsx:228
    before: "6 over 6"
    after:  "6 sixths"
pages/math-levels/MG9/IntroToFractionsLab/units/FractionForms.tsx:476
    before: >A mixed number writes the same value as a whole number plus a proper fraction — 7 over 3 and 2 and 1 over 3 are the same number.<
    after:  >A mixed number writes the same value as a whole number plus a proper fraction — 7 thirds and 2 and one third are the same number.<
pages/math-levels/MG9/IntroToFractionsLab/units/FractionFormsTest.tsx:19
    before: "2 and 0 over 4"
    after:  "2 and 0 fourths"
pages/math-levels/MG9/IntroToFractionsLab/units/SimplifyingFractions.tsx:89
    before: "Yes. 6 ÷ 2 = 3 and 8 ÷ 2 = 4, so 6 over 8 = 3 over 4."
    after:  "Yes. 6 ÷ 2 = 3 and 8 ÷ 2 = 4, so 6 eighths = 3 fourths."
pages/math-levels/MG9/IntroToFractionsLab/units/SimplifyingFractions.tsx:132
    before: "Right, it is false. 4 over 12 and 1 over 3 are the same amount. Dividing the top and bottom by the same number never changes the value."
    after:  "Right, it is false. 4 twelfths and one third are the same amount. Dividing the top and bottom by the same number never changes the value."
pages/math-levels/MG9/MeasurementConversionAndWordProblemsLab/diagrams/TapeBar.tsx:26
    before: "1 and 1 over 2 L"
    after:  "1 and one half L"
pages/math-levels/MG9/MeasurementConversionAndWordProblemsLab/diagrams/TapeBar.tsx:58
    before: "3 over 4 km"
    after:  "3 fourths km"
pages/math-levels/MG9/MeasurementConversionAndWordProblemsLab/lib/measures.ts:78
    before: "1 and 1 over 2"
    after:  "1 and one half"
pages/math-levels/MG9/MeasurementConversionAndWordProblemsLab/lib/measures.ts:86
    before: "1 over 2"
    after:  "one half"
pages/math-levels/MG9/MeasurementConversionAndWordProblemsLab/units/MeasurementWordProblemsTest.tsx:95
    before: `1 ${c.big} = ${fmt(c.f)} ${c.smalls}. 1 over 2 of that is ${fmt(c.f / 2)}, 1 over 4 of it is ${fmt(c.f / 4)}.`
    after:  `1 ${c.big} = ${fmt(c.f)} ${c.smalls}. one half of that is ${fmt(c.f / 2)}, one fourth of it is ${fmt(c.f / 4)}.`
pages/math-levels/MG9/MG9_FractionOperationsLab.tsx:85
    before: >3 over 8 + 4 over 8 = 7 over 8<
    after:  >3 eighths + 4 eighths = 7 eighths<
pages/math-levels/MG9/MG9_IntroToFractionsLab.tsx:85
    before: >3 over 8 = 6 over 16 = 0.375<
    after:  >3 eighths = 6 over 16 = 0.375<
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressions.tsx:826
    before: "A cube has side length s = 1 over 2. Find its volume using V = s³."
    after:  "A cube has side length s = one half. Find its volume using V = s³."
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressions.tsx:827
    before: >V = s³, s = 1 over 2<
    after:  >V = s³, s = one half<
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressions.tsx:829
    before: "What is s³ when s = 1 over 2?"
    after:  "What is s³ when s = one half?"
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressions.tsx:829
    before: "(1 over 2) × (1 over 2) × (1 over 2)."
    after:  "(one half) × (one half) × (one half)."
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressions.tsx:829
    before: "(1 over 2)³ = 1 over 8."
    after:  "(one half)³ = one eighth."
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressions.tsx:836
    before: "V = s³ = (1 over 2)³ = 1 over 8."
    after:  "V = s³ = (one half)³ = one eighth."
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressions.tsx:842
    before: "A cube has side length s = 1 over 2. Find its total surface area using A = 6s²."
    after:  "A cube has side length s = one half. Find its total surface area using A = 6s²."
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressions.tsx:845
    before: >A = 6s², s = 1 over 2<
    after:  >A = 6s², s = one half<
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressions.tsx:846
    before: >6 × 1 over 4<
    after:  >6 × one fourth<
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressions.tsx:851
    before: "After substituting s = 1 over 2, what's the next step?"
    after:  "After substituting s = one half, what's the next step?"
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressions.tsx:851
    before: "(1 over 2)² is next — the exponent is evaluated before multiplying by 6."
    after:  "(one half)² is next — the exponent is evaluated before multiplying by 6."
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressions.tsx:852
    before: "(1 over 2)²"
    after:  "(one half)²"
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressions.tsx:853
    before: "6 × 1 over 2"
    after:  "6 × one half"
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressions.tsx:855
    before: "What is s² when s = 1 over 2?"
    after:  "What is s² when s = one half?"
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressions.tsx:855
    before: "(1 over 2) × (1 over 2)."
    after:  "(one half) × (one half)."
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressions.tsx:855
    before: "(1 over 2)² = 1 over 4."
    after:  "(one half)² = one fourth."
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressions.tsx:856
    before: "6 × 1 over 4 = 3 over 2."
    after:  "6 × one fourth = 3 halves."
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressions.tsx:858
    before: "A = 6s² = 6 × 1 over 4 = 3 over 2."
    after:  "A = 6s² = 6 × one fourth = 3 halves."
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressionsTest.tsx:92
    before: `A cube has side length s = 1 over 2. Using V = s³, what is the cube's volume?`
    after:  `A cube has side length s = one half. Using V = s³, what is the cube's volume?`
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressionsTest.tsx:93
    before: `(1 over 2)³ = (1 over 2) × (1 over 2) × (1 over 2).`
    after:  `(one half)³ = (one half) × (one half) × (one half).`
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressionsTest.tsx:94
    before: `V = s³ = (1 over 2)³ = 1 over 8.`
    after:  `V = s³ = (one half)³ = one eighth.`
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressionsTest.tsx:108
    before: `A cube has side length s = 1 over 2. Using A = 6s², what is the cube's total surface area?`
    after:  `A cube has side length s = one half. Using A = 6s², what is the cube's total surface area?`
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressionsTest.tsx:109
    before: `First find s² = (1 over 2)² = 1 over 4, then multiply by 6.`
    after:  `First find s² = (one half)² = one fourth, then multiply by 6.`
pages/math-levels/MM1/ExponentsAndExpressionsLab/units/EvaluatingExpressionsTest.tsx:110
    before: `A = 6s² = 6 × 1 over 4 = 3 over 2.`
    after:  `A = 6s² = 6 × one fourth = 3 halves.`
pages/math-levels/MM1/RatioLab/diagrams/DoubleNumberLine.tsx:78
    before: "3 over 4"
    after:  "3 fourths"
pages/math-levels/MM1/RatioLab/diagrams/TapeDiagram.tsx:37
    before: "3 over 4"
    after:  "3 fourths"
pages/math-levels/MM1/RatioLab/units/UnitRate.tsx:32
    before: "3 over 4 cup"
    after:  "3 fourths cup"
pages/math-levels/MM1/RatioLab/units/UnitRate.tsx:32
    before: "1 and 1 over 2 cups"
    after:  "1 and one half cups"
pages/math-levels/MM1/RatioLab/units/UnitRate.tsx:306
    before: >3 over 4 cup of flour<
    after:  >3 fourths cup of flour<
pages/math-levels/MM1/RatioLab/units/UnitRateTest.tsx:172
    before: `${a} ÷ ${b}. A fraction like 2 over 3 is fine.`
    after:  `${a} ÷ ${b}. A fraction like 2 thirds is fine.`
pages/math-levels/shared/components/answerKinds.ts:38
    before: "1 and 3 over 4"
    after:  "1 and 3 fourths"
pages/math-levels/shared/components/answerKinds.ts:38
    before: "3 over 4"
    after:  "3 fourths"
pages/math-levels/shared/components/CfuQuestion.tsx:50
    before: "1 over 2"
    after:  "one half"
pages/math-levels/shared/components/CfuQuestion.tsx:50
    before: "2 over 4"
    after:  "2 fourths"
pages/math-levels/shared/components/CfuQuestion.tsx:60
    before: "1 over 2"
    after:  "one half"
pages/math-levels/shared/components/CfuQuestion.tsx:60
    before: "1 and 1 over 2"
    after:  "1 and one half"
pages/math-levels/shared/components/CfuQuestion.tsx:106
    before: "1 and 1 over 2"
    after:  "1 and one half"
pages/math-levels/shared/components/CfuQuestion.tsx:112
    before: "1 over 2"
    after:  "one half"
pages/math-levels/shared/components/CfuQuestion.tsx:112
    before: "1 and 1 over 2"
    after:  "1 and one half"
pages/math-levels/shared/components/KCheck.tsx:478
    before: "4 over 6"
    after:  "4 sixths"
pages/math-levels/shared/components/KCheck.tsx:479
    before: "6 over 4"
    after:  "6 fourths"
pages/math-levels/shared/components/KCheck.tsx:518
    before: "4 over 6"
    after:  "4 sixths"
pages/math-levels/shared/components/MathText.tsx:6
    before: "3 over 4"
    after:  "3 fourths"
pages/math-levels/shared/components/MathText.tsx:6
    before: "2 and 3 over 4"
    after:  "2 and 3 fourths"
pages/math-levels/shared/components/MathText.tsx:19
    before: "I don't want to see 1 over 2"
    after:  "I don't want to see one half"
pages/math-levels/shared/components/MathText.tsx:32
    before: "2 and 3 over 4"
    after:  "2 and 3 fourths"
pages/math-levels/shared/components/MathText.tsx:36
    before: "than 1 over 3?"
    after:  "than one third?"
pages/math-levels/shared/components/MathText.tsx:65
    before: "3 over 8 is near 1 over 2"
    after:  "3 eighths is near one half"
pages/math-levels/shared/components/MathText.tsx:109
    before: "3 over 4"
    after:  "3 fourths"
pages/math-levels/shared/components/SvgMath.tsx:6
    before: "1 and 1 over 2"
    after:  "1 and one half"
pages/math-levels/shared/engine/controls.tsx:25
    before: "2 over 3"
    after:  "2 thirds"
pages/math-levels/shared/engine/StepProblem.tsx:117
    before: "1 and 5 over 12"
    after:  "1 and 5 twelfths"
pages/math-levels/shared/engine/StepProblem.tsx:117
    before: "9 over 12"
    after:  "9 twelfths"
pages/math-levels/shared/engine/StepProblem.tsx:136
    before: "2 over 2"
    after:  "2 halves"
pages/math-levels/shared/engine/StepProblem.tsx:136
    before: "1 and 3 over 5"
    after:  "1 and 3 fifths"
pages/math-levels/shared/engine/StepProblem.tsx:265
    before: "Write this as a fraction (like 1 over 3), not a decimal."
    after:  "Write this as a fraction (like one third), not a decimal."
pages/math-levels/shared/engine/StepProblem.tsx:274
    before: "Type a number or a fraction, like 3 over 4."
    after:  "Type a number or a fraction, like 3 fourths."
pages/math-levels/shared/engine/StepProblem.tsx:274
    before: "Type a number, like 12, 2.5 or 3 over 4."
    after:  "Type a number, like 12, 2.5 or 3 fourths."
pages/math-levels/shared/engine/types.ts:68
    before: "3 over 4"
    after:  "3 fourths"
pages/math-levels/shared/engine/types.ts:69
    before: "3 over 4"
    after:  "3 fourths"
pages/math-levels/shared/engine/types.ts:69
    before: "2 and 1 over 4"
    after:  "2 and one fourth"
pages/math-levels/shared/engine/types.ts:82
    before: "4 and 1 over 2"
    after:  "4 and one half"
pages/math-levels/shared/engine/types.ts:159
    before: "1 and 0 over 4"
    after:  "1 and 0 fourths"
pages/math-levels/shared/engine/types.ts:183
    before: "2 over 2"
    after:  "2 halves"
pages/math-levels/shared/engine/types.ts:183
    before: "1 and 3 over 5"
    after:  "1 and 3 fifths"
pages/math-levels/shared/engine/types.ts:320
    before: "3 over 4 = [ ]/12 and 5 over 6 = [ ]/12"
    after:  "3 fourths = [ ]/12 and 5 sixths = [ ]/12"
pages/math-levels/shared/lib/math.ts:41
    before: "3 over 4"
    after:  "3 fourths"
pages/math-levels/shared/lib/math.ts:41
    before: "1 and 1 over 2"
    after:  "1 and one half"
pages/math-levels/shared/lib/math.ts:54
    before: "3 over 4"
    after:  "3 fourths"
pages/math-levels/shared/lib/math.ts:54
    before: "1 and 1 over 2"
    after:  "1 and one half"
```

</details>
