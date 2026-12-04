# Which Explore moving pictures need the step-by-step player? (all labs, 2026-12-04)

Read-only assessment. Nothing in the app was changed. Written for Mr. Lee.

**What "the step-by-step player" means here.** Most labs play their Explore examples
with the shared `ExploreCarousel` (`src/pages/math-levels/shared/anim/ExploreCarousel.tsx`):
each caption replaces the last one, about 1–2.5 s per step, with Play/Pause only.
MG5 Extending Add & Subtract now uses the new shared step player
(`src/pages/math-levels/shared/anim/StepFramePlayer.tsx`: `StepCarousel`, `StepPlay`):
every step stays listed under the picture with its written-work line, the pace follows
the voice plus a hold (2.5 s Slow / 1.5 s Normal), Start over / Back / Play-Pause / Next,
tap a step to jump, one example plays at a time, and a Check "Look here" jumps to the
exact step, pauses and reads it.

**Effort key.** S = swap the carousel for `StepCarousel` with the frames the unit already
has (they are already the shared `Frame` list from `shared/anim/BlockFramePlayer.tsx`).
M = the picture player is not frame-based (or uses a different frame type), so either the
frames must be converted, or the unit waits for a shared "step list around any player"
(see section 4); captions may need light rewriting. L = the picture itself needs a redesign.

**Step counts** are counted from each player's step builder (`useSteps` / `useRun` count,
or the frame list). "~" means the count depends on the example's numbers and was worked
out by hand from the builder, so it may be off by one or two.

---

## 1. Summary

I looked at every lab with an Explore moving picture: 16 labs, 50 units. MG5 Extending
Add & Subtract (4 units) already uses the step player. Of the other **46 units: 3 NEEDS,
8 MAYBE, 35 FINE AS IS.** Every Kindergarten unit (MK1–MK4, 17 units) is fine as is:
the pictures are short counting pictures with one idea, the caption is mostly the count
(and the count list or number sentence already grows on screen), and a growing list of
written steps would be extra reading for children who can't read yet. The strong cases
are where written work builds up step by step or where a procedure runs in a fixed order:
**MG2 Unit 7 Adding Ones to a Number** (two ways side by side, 8–11 steps each, making a
new ten), **MG5 Place Value to 1000 Comparing Numbers** (hundreds, then tens, then ones,
then the sign) and **MG5 Place Value to 1000 Reading and Writing Numbers** (digits →
expanded form → words). Effort for the 11 NEEDS + MAYBE units: **3 S, 8 M, 0 L**. The two
MG5 Place Value units are S (their frames already fit). Most of the M units are K–1
pictures built on custom `useSteps`/`useRun` players. Their effort drops to "S-plus" once
one shared change lands: a step list and controls that work around **any** player that
can show "step i" (section 4, change A). About 30 labs have no Explore moving picture yet
(MG5 Measurement/Money, MG5 Shapes, MG6–MG10, most of MG11, MM1). Many of those teach
long written procedures (vertical addition, multi-digit multiplication, long division,
fraction operations), so new pictures there should be **built on StepCarousel from the
start**.

| Verdict | Units |
|---|---|
| NEEDS | 3 (MG2 U7; MG5 Place Value Comparing; MG5 Place Value Reading & Writing) |
| MAYBE | 8 (MG1 Comparing; MG2 U2 Making Ten; MG2 U4 Put Together/Compare; MG3 Telling Time; MG4 Partitioning; MG5 Even/Odd Equal Addends; MG5 Place Value Hundreds/Tens/Ones; MG11 Fraction Division) |
| FINE AS IS | 35 |
| Already done | 4 (MG5 Extending Add & Subtract) |

| Effort (NEEDS + MAYBE) | Units |
|---|---|
| S | 3 (MG5 Place Value: Comparing, Reading & Writing, Hundreds/Tens/Ones) |
| M | 8 (MG2 U7, MG2 U2, MG2 U4, MG1 Comparing, MG3 Telling Time, MG4 Partitioning, MG5 Even/Odd Equal Addends, MG11 Fraction Division) |
| L | 0 |

---

## 2. Tables by level

"Examples × steps" lists each example's step count, in carousel order.
Unit paths are under `src/pages/math-levels/`.

### MK1 Counting & Cardinality (Kindergarten) — player: custom `useSteps` players in `MK1/CountingAndCardinalityLab/diagrams/MovingPictures.tsx` (not frame-based)

| Level | Lab | Unit (file) | Examples × steps | Verdict | Effort | Why |
|---|---|---|---|---|---|---|
| MK1 | Counting & Cardinality | How Many (`MK1/CountingAndCardinalityLab/units/HowManyCardinality.tsx`) | 2: ~14 (count 4, move, circle, scatter), ~6 (one more) | FINE AS IS | — | Counting picture, one idea per example; "Look here" already starts at the right step (`moreSpots` 7, 12). |
| MK1 | Counting & Cardinality | Counting On (`.../units/CountingOnAndForward.tsx`) | 3: 6, 5, 5 | FINE AS IS | — | Short count-on; the "Count on: 7, 8, 9" list grows in the caption itself. |
| MK1 | Counting & Cardinality | Comparing Groups (`.../units/ComparingGroupsAndNumerals.tsx`) | 3: ~10, ~11, 8 | FINE AS IS | — | Line up, count extras; the picture holds the answer; `lookFrom` already jumps to the extras. |
| MK1 | Counting & Cardinality | Writing Numerals (`.../units/WritingAndMatchingNumerals.tsx`) | 3: 10 (7), 18 (14), ~6 (one fewer) | FINE AS IS | — | 18 steps but almost all are counting dots; the numeral stays written. |

### MK2 Addition, Subtraction & Teen Numbers (Kindergarten) — players: `MK2/.../diagrams/StoryPlayers.tsx`, `MovingPictures.tsx`, shared `PartsPlayers.tsx` (`TakeOutPlayer`, `FillFramePlayer`), shared `Join.tsx` (`JoinLoop`); none frame-based

| Level | Lab | Unit (file) | Examples × steps | Verdict | Effort | Why |
|---|---|---|---|---|---|---|
| MK2 | Add, Subtract & Teens | Putting Together & Taking Apart (`MK2/AdditionSubtractionAndTeenNumbersLab/units/PuttingTogetherAndTakingApart.tsx`) | 2: ~6 (4 + 2), 10 (9 − 2) | FINE AS IS | — | One action plus a count; the number sentence grows one term at a time and stays. |
| MK2 | Add, Subtract & Teens | Fast Facts Within 5 (`.../units/FastFactsWithin5.tsx`) | 2: ~5, 5 | FINE AS IS | — | Very short. |
| MK2 | Add, Subtract & Teens | Decomposing Numbers (`.../units/DecomposingNumbers.tsx`) | 2: ~5, ~6 | FINE AS IS | — | Move one dot at a time; the bond sentence is on screen. |
| MK2 | Add, Subtract & Teens | Making Ten (`.../units/MakingTen.tsx`) | 2: ~8, ~6 | FINE AS IS | — | Count on to 10 in one frame. |
| MK2 | Add, Subtract & Teens | Teen Numbers (`.../units/TeenNumbers.tsx`) | 2: ~20 (17), ~14 (11) | FINE AS IS | — | Long but it is counting 1…10 then 11…17; "10 + 7 = 17" builds and stays. |
| MK2 | Add, Subtract & Teens | Word Problems Within 10 (`.../units/WordProblemsWithin10.tsx`) | 4: ~6, 9, ~7, ~10 | FINE AS IS | — | K stories, one action each; compare "Look here" already starts at the extras. |

### MK3 Measurement & Classifying (Kindergarten) — players: shared `MeasurePlayers.tsx` (`RodsPlayer`, `SortPlayer`), `MK3/.../diagrams/MovingPictures.tsx` (scale); not frame-based

| Level | Lab | Unit (file) | Examples × steps | Verdict | Effort | Why |
|---|---|---|---|---|---|---|
| MK3 | Measurement & Classifying | Describing How Objects Are Measured (`MK3/MeasurementAndClassifyingLab/units/DescribingHowObjectsAreMeasured.tsx`) | 2: 4, 4 | FINE AS IS | — | Scale drops; one idea. |
| MK3 | Measurement & Classifying | Comparing Two Objects (`.../units/ComparingTwoObjectsDirectly.tsx`) | 2: ~6 (rods), 5 (scale) | FINE AS IS | — | Short; `moreSpots` already jump to slide / extras. |
| MK3 | Measurement & Classifying | Classifying & Counting (`.../units/ClassifyingAndCountingByCategory.tsx`) | 2: ~10, ~10 | FINE AS IS | — | Sorting one thing at a time; the bins keep the result. |

### MK4 Shapes (Kindergarten) — players: `MK4/ShapesLab/diagrams/MovingPictures.tsx`, shared `ShapePlayers.tsx` (`ComposePlayer`); not frame-based

| Level | Lab | Unit (file) | Examples × steps | Verdict | Effort | Why |
|---|---|---|---|---|---|---|
| MK4 | Shapes | Naming Shapes & Positions (`MK4/ShapesLab/units/NamingShapesAndPositions.tsx`) | 2: 7, ~6 | FINE AS IS | — | Short, one idea each. |
| MK4 | Shapes | Flat or Solid (`.../units/FlatOrSolid.tsx`) | 2: 5, 5 | FINE AS IS | — | Short. |
| MK4 | Shapes | Sides and Corners (`.../units/SidesAndCorners.tsx`) | 2: 16 (hexagon), 4 (circle) | FINE AS IS | — | 16 steps, but they are "count each side, count each corner"; the numbers stay on the shape. |
| MK4 | Shapes | Building & Combining Shapes (`.../units/BuildingAndCombiningShapes.tsx`) | 2: ~4, ~6 | FINE AS IS | — | Short. |

### MG1 Place Value to 120 (K–1 band) — players: `MG1/PlaceValueTo120Lab/diagrams/MovingPictures.tsx` (`useSteps`, not frame-based)

| Level | Lab | Unit (file) | Examples × steps | Verdict | Effort | Why |
|---|---|---|---|---|---|---|
| MG1 | Place Value to 120 | Counting to 120 (`MG1/PlaceValueTo120Lab/units/CountingTo120.tsx`) | 2: 7, 7 | FINE AS IS | — | Hop along the chart; the chart is the record. |
| MG1 | Place Value to 120 | Tens and Ones (`.../units/TensAndOnes.tsx`) | 3: ~8 (24), ~9 (70), ~7 (14) | FINE AS IS | — | Count sticks and cubes; "24 = 20 + 4" stays. |
| MG1 | Place Value to 120 | Comparing Two-Digit Numbers (`.../units/ComparingTwoDigitNumbers.tsx`) | 3: ~7 (36/63), ~12 (45/42), ~13 (53/53) | MAYBE | M | A fixed order (tens first, then ones, then the sign rule "the open side faces the bigger number"); earlier captions ("Same tens.") vanish before the sign. Young readers, so a short list (3–4 lines) at most, or keep one caption and add Back/Next only. Check "Look here" spots (`u3-tens`, `u3-ones`) would gain from jumping to that step. |
| MG1 | Place Value to 120 | Ten More, Ten Less (`.../units/TenMoreTenLess.tsx`) | 4: 4, 4, 6, 5 | FINE AS IS | — | Short; the ones-stay-the-same idea is shown on the chart. |

### MG2 Add, Take Away, and Make 10 (K–1 band) — players: `MG2/AdditionAndSubtractionWithin20Lab/diagrams/*` (`useRun`/`useSteps`), not frame-based; Units 1–6 use `ExploreCarousel`, Unit 7 its own two `usePlayer` engines

| Level | Lab | Unit (file) | Examples × steps | Verdict | Effort | Why |
|---|---|---|---|---|---|---|
| MG2 | Add, Take Away, Make 10 | U1 Counting On and Back (`MG2/AdditionAndSubtractionWithin20Lab/units/CountingOnAndBack.tsx`) | 2: 7 (4 + 9), 9 (11 − 5) | FINE AS IS | — | Hops on a line, one number each; the hops stay drawn. |
| MG2 | Add, Take Away, Make 10 | U2 Making Ten and Decomposing (`.../units/MakingTenAndDecomposing.tsx`) | 3: 6 (4 + 7 keep/break), ~4 (16 − 7), 3 (same total) | MAYBE | M | "Make 10 to add" is a 6-beat strategy ("7 is closer to 10. Keep 7 whole. Break apart 4…"); the two equation strips already stay, but the reasons vanish. Back/Next and a voice-paced hold would help; a full step list may be too much text for 1st grade. `KeepBreakFrames` / `GetToTenPlayer` are custom. |
| MG2 | Add, Take Away, Make 10 | U3 Add To / Take From Stories (`.../units/AddToTakeFromWordProblems.tsx`) | 2: ~7 (8 + 4), ~7 (12 − 4) | FINE AS IS | — | One story, hops counted; "Up or down?" is one question. |
| MG2 | Add, Take Away, Make 10 | U4 Put Together / Compare Stories (`.../units/PutTogetherCompareWordProblems.tsx`) | 3: ~8 (7 + 6), ~9 (13 − 6 part missing), ~10 (compare 8 and 3) | MAYBE | M | Word problems with two questions in "Compare" (how many more? fewer?), and "Part missing" crosses out then counts on; the first answer's caption is gone when the second is asked. Check pointers (`ptc-part`, `ptc-diff`) would gain from step jumps. |
| MG2 | Add, Take Away, Make 10 | U5 Fluency Facts (`.../units/FluencyFactsWithin20.tsx`) | 2 carousels: 3 (~6, ~6, ~4) + 2 (4, ~6) | FINE AS IS | — | Facts are short; "Past 10" repeats U2's make-ten (it would follow U2 if U2 changes). |
| MG2 | Add, Take Away, Make 10 | U6 Equal Sign (`.../units/EqualSignAndEquations.tsx`) | 3: ~6, ~7, ~4 | FINE AS IS | — | Two sides added and compared; both sides stay on screen. |
| MG2 | Add, Take Away, Make 10 | U7 Adding Ones to a Number (`.../units/AddingTwoDigitOneDigit.tsx`, player `diagrams/BaseTenBlocks.tsx` `FillTenPlayer`) | 4 problems (34 + 5, 36 + 4, 38 + 5, 5 + 38) × 2 ways side by side: ~8–11 steps each way | **NEEDS** | M | Regrouping (fill the ten, slide 10 cubes into a new stick) with a number-sentence chain that builds; two pictures move at once; many steps go by at ~1–1.8 s. Check "Look here" (`u7-fill`, `u7-ones`, `u7-land`) points at a moment inside a long play. The player already has `from`/`to` stops (used by Practice Show me), so a step-list wrapper fits well. Grade 1: keep the list short (the chain lines), not every caption. |

### MG3 Measurement, Time & Data (K–1 band) — players: `MG3/MeasurementTimeAndDataLab/diagrams/MovingPictures.tsx`, shared `ClockPlayer.tsx`, `MeasurePlayers.tsx` (not frame-based)

| Level | Lab | Unit (file) | Examples × steps | Verdict | Effort | Why |
|---|---|---|---|---|---|---|
| MG3 | Measurement, Time & Data | Comparing & Ordering Length (`MG3/MeasurementTimeAndDataLab/units/ComparingOrderingLength.tsx`) | 3: 7, 5, ~6 | FINE AS IS | — | Bars stay lined up and ordered; one idea each. |
| MG3 | Measurement, Time & Data | Measuring with Units (`.../units/MeasuringWithUnits.tsx`) | 3: 9 (no gaps), ~10 (gaps), ~12 (on top) | FINE AS IS | — | Counting tiles; the fix is visible. |
| MG3 | Measurement, Time & Data | Telling Time (`.../units/TellingTime.tsx`) | 2: 8 (one hour sweep), 5 (half past 8) | MAYBE | M | Three facts in one example (short hand = hour, long hand goes around, write 5:30); "We write 5:30" is written work that should stay. `moreSpots` already start at steps 3 and 4. Low priority. |
| MG3 | Measurement, Time & Data | Organizing Data (`.../units/OrganizingData.tsx`) | 2: ~15 (sort), ~9 (how many more) | FINE AS IS | — | The graph keeps everything; "How many more" counts extras then all, with `moreSpots` already. |

### MG4 Shapes & Fractions (K–1 band) — players: `MG4/ShapesAndFractionsIntroLab/diagrams/MovingPictures.tsx`, shared `ComposePlayer` (not frame-based)

| Level | Lab | Unit (file) | Examples × steps | Verdict | Effort | Why |
|---|---|---|---|---|---|---|
| MG4 | Shapes & Fractions | Defining Attributes (`MG4/ShapesAndFractionsIntroLab/units/DefiningAttributes.tsx`) | 3: 9, 4, 4 | FINE AS IS | — | One rule per example. |
| MG4 | Shapes & Fractions | Composing Shapes (`.../units/ComposingShapes.tsx`) | 5: ~5, ~8, 11, 12, 4 | FINE AS IS | — | Shapes join; side counts stay on the picture. |
| MG4 | Shapes & Fractions | Partitioning Shapes (`.../units/PartitioningShapes.tsx`) | 3: 8 (halves), 6 (not halves), 10 (more parts) | MAYBE | M | Lots of new words in one play ("halves… half of… fourths… quarters… a fourth is smaller than a half…"); each sentence replaces the last. A short kept list of the 3–4 word lines would help; Back would help re-hear "4 quarters". |

### MG5 Even/Odd & Arrays (grade 2) — player: the lab's own `FramePlayer` in `MG5/EvenOddAndArraysLab/diagrams/Frames.tsx` (its own frame type: `dots`, `say`, `eq`, `under`/`over` SVG — not the shared `Frame`)

| Level | Lab | Unit (file) | Examples × steps | Verdict | Effort | Why |
|---|---|---|---|---|---|---|
| MG5 | Even/Odd & Arrays | Determining Odd and Even (`MG5/EvenOddAndArraysLab/units/DeterminingOddAndEven.tsx`) | 4: ~7, ~7, ~5, ~15 (skip count by 2s) | FINE AS IS | — | Pairing and counting; the pairs stay outlined; the skip-count list grows in the caption. |
| MG5 | Even/Odd & Arrays | Even Numbers as Equal Addends (`.../units/EvenNumbersAsEqualAddends.tsx`) | 3: ~9 (12 = 6 + 6), ~6 (9), ~6 (6 + 8 → 7 + 7) | MAYBE | M | Vocabulary steps ("addends", "equal addends", "a double") each replace the last; the equation above stays, the words don't. Grade 2 readers would use a kept list. Frames need an adapter to the shared `Frame` (dots → pieces, `say` → `cap`, `eq` → `work`). |
| MG5 | Even/Odd & Arrays | Rectangular Arrays (`.../units/RectangularArraysFindingTotal.tsx`) | 3: ~6, ~6, ~6 | FINE AS IS | — | Row-by-row add; the number sentence builds above and stays. |
| MG5 | Even/Odd & Arrays | Arrays as Equal-Addend Equations (`.../units/ArraysAsEqualAddendEquations.tsx`) | 3: ~7, ~5, ~7 | FINE AS IS | — | Same as above; equation already builds and stays. |

### MG5 Place Value to 1000 (grade 2) — player: shared `FramePlayer` (`shared/anim/BlockFramePlayer.tsx`, re-exported from `MG5/PlaceValueTo1000Lab/diagrams/FramePlayer.tsx`); frames in `MG5/PlaceValueTo1000Lab/diagrams/MovingPictures.tsx` — **already shared `Frame`s**

| Level | Lab | Unit (file) | Examples × steps | Verdict | Effort | Why |
|---|---|---|---|---|---|---|
| MG5 | Place Value to 1000 | Hundreds, Tens, Ones (`MG5/PlaceValueTo1000Lab/units/HundredsTensOnes.tsx`) | 3: 13 (342), 11 (304), ~13 (10 tens make 100) | MAYBE | S | Mostly counting (300, 310…), but ends with "The 3 is worth 300. The 4 is worth 40." which the Check points at (`WORTH_T_FRAME`, `WORTH_H_FRAME`). A step list would put those lines where a student can re-read them. Needs `line` support (see 4B). |
| MG5 | Place Value to 1000 | Reading & Writing Numbers (`.../units/ReadingWritingNumbers.tsx`) | 3: ~7 (253), ~7 (403), ~7 (340) | **NEEDS** | S | Written work builds: digits → hundreds part → tens part (or "No tens. Nothing to add.") → ones → expanded form → words. That is exactly the step list's "written-work line per step". `lookFrom`/`moreSpots` already name steps. |
| MG5 | Place Value to 1000 | Comparing Numbers (`.../units/ComparingNumbers.tsx`) | 3: ~6 (512/498 + trap), ~6 (347/372), 6 (which way it points) | **NEEDS** | S | A fixed order (hundreds first → if same, tens → if same, ones → the sign). By the sign step, "The hundreds are the same" is gone. The Check points at "look at the tens" (`lookFrom: 2`). |
| MG5 | Place Value to 1000 | Counting & Skip Counting (`.../units/CountingAndSkipCounting.tsx`) | 4: ~6, ~8, ~7, 6 | FINE AS IS | — | Counting; the number list line already grows. |

### MG5 Extending Addition & Subtraction (grade 2) — already on `StepCarousel`

| Level | Lab | Unit (file) | Examples × steps | Verdict | Effort | Why |
|---|---|---|---|---|---|---|
| MG5 | Extending Add & Subtract | Adding Four Two-Digit Numbers, Add/Subtract Within 1000, Mental Math 10/100, Explaining Strategies (`MG5/ExtendingAdditionAndSubtractionLab/units/*.tsx`, frames in `diagrams/Moves.tsx`) | (pair + tabs per unit) | Done | — | The reference implementation. |

### Grade 3+ labs with some motion (not caption players)

| Level | Lab | Unit (file) | Examples × steps | Verdict | Effort | Why |
|---|---|---|---|---|---|---|
| MG8 | Lines, Angles & Shape Classification | Lines of Symmetry (`MG8/LinesAnglesAndShapeClassificationLab/units/LinesOfSymmetry.tsx`, `diagrams/Symmetry.tsx`) | student-driven fold checker | FINE AS IS | — | Interactive (the student picks the fold); no timed captions. |
| MG11 | Geometry | Volume (`MG11/GeometryLab/modules/Volume.tsx`) | slider + play fills layers | FINE AS IS | — | No captions; the slider already lets the student go back. |
| MG11 | Fractions, Decimals & Factors | Fraction Division (`MG11/MultDivFractionLab/units/FractionDivision.tsx`) | 4 examples (proper, mixed ÷ proper, mixed ÷ mixed, whole ÷ proper): ~5–8 steps each | MAYBE | M | Already has its own step player (`useStepPlayer`, `StepPlayerControls`: to start / back / play / forward / to end) and a numbered stage list (Convert, Keep, Change, Flip, Cancel). Gaps: fixed 2.2 s per step (not voice-paced), no read-aloud per step, no "Look here" jump, a different look from MG5. Could move to the shared wrapper (4A) when the lab is reviewed; not urgent. |

### Labs with no Explore moving picture (nothing to assess yet)

MG5 Measurement, Money & Data; MG5 Shapes & Equal Shares; MG6 Area & Perimeter, Fractions Foundations, Place Value & Fluency to 1000; MG7 Division & Word Problems, Multiplication Foundations, Quadrilaterals & Partitioning, Time Measurement & Data; MG8 Angles & Protractor, Factors/Multiples/Patterns, Multiplicative Comparison, One-Digit Division; MG9 Decimals, Fraction Operations, Intro to Fractions, Measurement Conversion, Multi-Digit Multiplication, Two-Digit Division; MG10 (all three); MG11 Geometry (other modules), MG11 Fractions/Decimals/Factors (other units), MG11 Powers of Ten; MM1 (all three). **When these get Explore pictures, build multi-step ones (vertical addition with regrouping, Nx1 and multi-digit multiplication, long division, fraction add/subtract/multiply, order of operations, decimal operations) on `StepCarousel` from the start.** Those are the long written procedures the player was made for.

---

## 3. Suggested order of work (highest student impact first)

1. **MG5 Place Value to 1000: Comparing Numbers, then Reading & Writing Numbers** (S each, NEEDS). Grade 2, frames already fit. First do shared change 4B (show a frame's `line` in the step player). Then Hundreds/Tens/Ones (S, MAYBE) in the same pass, since it is the same lab and the same frame file. One review round for the lab.
2. **Shared change 4A: a step list + controls around any player that can show "step i"** (the `useSteps`/`useRun` players already take `startAt`; most also have a step-array builder with `say`). This unlocks every M below without redrawing pictures.
3. **MG2 Unit 7 Adding Ones to a Number** (NEEDS, M after 4A). The longest K–1 procedure, two moving pictures at once, regrouping. Use the K–1 variant from 4C: one caption plus the kept number-sentence chain, with Back / Next / Start over and a voice-paced hold. Not every caption listed.
4. **MG2 Unit 2 Making Ten and Unit 4 Put Together / Compare** (MAYBE, M). Same lab, same kit (`KeepBreakFrames`, `GetToTenPlayer`, `PartMissingPlayer`, compare steps). Do with U7 in one MG2 pass; U5's "Past 10" follows U2 automatically if `KeepBreakFrames` changes.
5. **MG5 Even/Odd Equal Addends** (MAYBE, M). Write a small adapter from the lab's own frames to shared `Frame`s (4D), or move the lab to the shared frame type. Then the other three Even/Odd units can switch too if Mr. Lee wants one look across MG5.
6. **MG1 Comparing Two-Digit Numbers** (MAYBE, M). Same compare procedure as MG5 Comparing, for younger students. Decide after seeing MG5 Comparing in use.
7. **MG4 Partitioning, MG3 Telling Time** (MAYBE, M, low). Mostly "let me hear that word again": the K–1 variant (Back/Next, kept word lines) is enough.
8. **MG11 Fraction Division** (MAYBE, M). Move to the shared wrapper when that lab goes through review. It already has Back/Next.

Kindergarten (MK1–MK4): no change suggested. If anything, the K–1 variant's Pause/Back could become a lab-wide option later, but nothing here shows students losing information.

---

## 4. Shared-code changes needed

**A. Step list and controls around any player (the big one).** `StepFramePlayer` only takes `Frame[]` and draws them with `FrameStage`. Most early-lab pictures are custom React players driven by a step number (`useSteps` / `useRun` in `shared/anim/timing.ts`), each with its own step array (`say`, `wait`, sometimes a number sentence). Suggested shape:
- a generic `StepWalk` / `StepCarouselAny` that takes, per example, `steps: { cap: ReactNode; speak?: string; work?: ReactNode }[]` and `render(step: number)` (the player drawn at a fixed step, no timer of its own);
- the existing walk logic (voice-paced hold, Start over / Back / Play-Pause / Next, step bars, tap to jump, one-plays-at-a-time, "Look here" → jump + pause + read) moves out of `StepFramePlayer` into this wrapper; `StepFramePlayer` becomes the wrapper with `render = (i) => <FrameStage frames f={i} …/>`;
- each custom player needs a "controlled" mode: draw step `i` given from outside, with no `useSteps` timer (most already support `startAt` and `run="end"`, so this is a small prop such as `at={i}`; MG2's `CountOnBackPlayer` already has `at`). Each player also needs its step captions exported as data (many already build a `steps` array with `say`; MG2's `FillTenPlayer` has `scenes`).
- Effort: about M once (in `shared/anim/StepFramePlayer.tsx`), then S–M per player.

**B. Show a frame's `line` in the step player.** `Frame.line` (MG5 Place Value's place chart / number line / `BigLine`) is ignored by `StepFramePlayer` today (it renders `cap` and `work` only). Show the current frame's `line` under the stage (it changes each step), or move those lines into `work` where they are written work. Small change; needed before step 1 above.

**C. A K–1 variant (opt-in prop, e.g. `list="short"` or `list={false}` plus kept lines).** For MG1–MG4, show one caption at a time (as now) and keep only the lines marked `work` (the number-sentence chain, "We write 5:30"). Keep Start over / Back / Play-Pause / Next and the voice-paced hold. A full growing list of every caption is too much reading for first-time readers; the controls and the pace are what help them. Today `StepFramePlayer` has `list?: boolean` and `controls?: boolean`, so this is mostly a third mode that lists only `work` lines.

**D. Even/Odd frame adapter.** `MG5/EvenOddAndArraysLab/diagrams/Frames.tsx` has its own `Frame` (`dots`, `say`, `eq`, `under`/`over` SVG). Either a converter (`dot` → shared piece `k: "dot"`/`"cube"`, `say` → `cap`, `eq` → `work`) plus an `under`/`over` slot on the shared stage, or render it through 4A with `render(i)`. 4A is likely simpler because the SVG overlays (pair outlines, row bands) don't map to pieces.

**E. Optional, all carousels.** If Mr. Lee wants slower or re-playable steps everywhere without a list, `ExploreCarousel` could take the same voice-paced hold (`HOLD_MS`) instead of fixed beats. Not needed for any unit marked FINE above.

---

## 5. Take-away pictures where pieces slide away or disappear (red-slash candidates; no rule proposed)

The MG5 Extending look: the taken pieces get a red slash in both rows and stay; nothing slides away. Pictures that do it differently today:

| Where it shows | Player (file) | What happens now |
|---|---|---|
| MK2 Putting Together & Taking Apart ("Take away" 9 − 2), Fast Facts ("Take away" 3 − 1), Word Problems ("Some go" 9 − 3) | `TakeOutPlayer`, `shared/anim/PartsPlayers.tsx` | Taken counters **fly out** of the Start box into a "Take away" box (crossed there); dashed empty spots stay behind. |
| MK1 Writing Numerals ("One fewer") | `OneChangePlayer change="fewer"`, `MK1/CountingAndCardinalityLab/diagrams/MovingPictures.tsx` | One dot gets an X and **fades** to faint. |
| MG1 Ten More, Ten Less ("Take away tens" 50 − 20) | `TakeTensPlayer`, `MG1/PlaceValueTo120Lab/diagrams/MovingPictures.tsx` | Sticks turn violet, are crossed, then **are gone** (only 3 sticks drawn after). |
| MG1 Ten More, Ten Less ("10 less") | `TenMovePlayer dir="less"`, same file | The crossed stick **disappears** in the after picture. |
| MG2 U1 Counting On and Back ("Count back" 11 − 5), also its CFU/Practice pictures | `CountOnBackPlayer`, `MG2/.../diagrams/CountAnimations.tsx` | Taken counters **move** to a "− Take away" box; their dashed holes **vanish** on the fade step. |
| MG2 U3 Add To / Take From ("Take From" 12 − 4) and "Build your own story" | `FrogStory`, `MG2/.../diagrams/StoryAnimations.tsx` | Frog hops back leaving ✕s; the ✕s **disappear** and the rest is the End. |

Pictures that already cross out in place and keep the crossed pieces (✕, not a red slash; a look difference only): MG2 `GetToTenPlayer` (U2 "Get to 10 to take away", U5), `PartMissingPlayer` (U4 "Part missing"), `TakeAwayPlayer` help (`MG2/.../diagrams/KeepBreakFrames.tsx`, `JoinAnimations.tsx`). Still pictures in MK2 CFU/Practice also draw taken dots faded with a dashed outline (`SplitGroup` `goneB`/`goneA`, `Fingers` `gone`, `MK2/.../diagrams/`).
