# Explore animations: MK1–MK4 and MG1 (investigation, 2026-12-01)

**Asked by Mr. Lee (2026-12-01):** add animations that show the concept in the Explore tabs of MK1–MK4 and MG1, the way MG2 (Add, Take Away, and Make 10) does. MG2 uses before → action → after moving models, an autoplay ▶️ Play / ⏹️ Stop carousel, frog hops, filling ten-frames, missing-part players and number sentences that build one step at a time. The rules are in `.claude/agents/math-lab-builder.md` ("Cohesive, efficient models").

This is a read-only investigation. No code was changed.

**Note:** the commit d70fa3b ("MG1: moving models in all 6 units") was the **old** MG1, which became **MG2** in the 2026-11-28 swap. Today's MG1 (Place Value to 120) did **not** get that work. Only Unit 2's "Make a ten" moves.

---

## 0. Before any of it: share MG2's animation kit (prerequisite, effort M)

MG2's animation tools live inside the MG2 folder (`MG2/AdditionAndSubtractionWithin20Lab/diagrams/`), so no other lab can use them cleanly.

- **Shared tools:**
  - `AnimKit.tsx` has the step timing (`useSteps`, `useRun`), the hops and slides (`useHops`, `useFlip`) and the building number sentence (`Equation`).
  - `CountAnimations.tsx` has the frog (`HopLine`, `CountOnBackPlayer`).
  - `JoinAnimations.tsx` has `JoinLoop`, `TakeAwayPlayer`, `CompareLoop` and `CountUpTo`.
  - `StoryAnimations.tsx` has `MissingPartPlayer`.
- **The ▶️ Play / ⏹️ Stop carousel is copied 4 times:**
  - [AddingTwoDigitOneDigit.tsx:222](../../../MG2/AdditionAndSubtractionWithin20Lab/units/AddingTwoDigitOneDigit.tsx#L222)
  - [AddToTakeFromWordProblems.tsx:346](../../../MG2/AdditionAndSubtractionWithin20Lab/units/AddToTakeFromWordProblems.tsx#L346)
  - [EqualSignAndEquations.tsx:500](../../../MG2/AdditionAndSubtractionWithin20Lab/units/EqualSignAndEquations.tsx#L500)
  - [PutTogetherCompareWordProblems.tsx:334](../../../MG2/AdditionAndSubtractionWithin20Lab/units/PutTogetherCompareWordProblems.tsx#L334)

**Recommendation:**
1. Move `AnimKit` (timing, hops, slides, `Equation`, `Run`) to `shared/anim/`.
2. Add one `ExploreCarousel` component. It takes a list of examples, autoplays one after another, has ▶️ Play / ⏹️ Stop and a "seen once" flag for the Check gate. This follows the rule that a button waits until the picture has been seen.
3. Keep MG2's players in MG2 but import them from the shared kit.
4. The K labs then import the kit instead of copying it.

MK2's own `useWatch` demo (`MK2/.../diagrams/timing.ts:57`) does one job: it counts one item per second, and the "seen" flag gates the Check. The carousel would replace it.

All timings below follow the saved rules:
- About 1 s per item.
- Picture first, then the number sentence.
- Before → action → after.
- Reduced motion shows the after picture.
- Check stays locked until one full play.

---

## 1. Per-unit proposals

**Key:**
- **Now:** what Explore shows today.
- **Effort:** S is under half a day, M is about 1 day, L is 2+ days.
- **Priority:** H, M or L.

### MK1 Counting and Cardinality (Explore animation today: none; counting along happens only in Practice "Show me")

| Unit | Where to see it | Now | Concept | Proposed animation | Reuse / new | Effort | Priority |
|---|---|---|---|---|---|---|---|
| 1 Counting On and Counting Forward | MK1 → Unit 1 → Explore · [CountingOnAndForward.tsx:100](../../../MK1/CountingAndCardinalityLab/units/CountingOnAndForward.tsx#L100) | "Say the next number" button, still ten-groups, a 5-number trail | Count on from any number; counting by tens; a new ten starts after 9 | Carousel of 3: **(a)** "Start at 6. 7, 8, 9, 10." One dot pops into the ten-group each second and its number joins the trail. **(b)** "27 … 31": at 30 the 10 loose dots slide together into a bundle and the voice says "30! A new ten!" **(c)** By tens, 10 → 50: one whole bundle slides in each second, "10, 20, 30, 40, 50". No number sentence; this is K counting. | `TenGroups` already has a per-tick pop ([TenGroups.tsx:153](../../../MK1/CountingAndCardinalityLab/diagrams/TenGroups.tsx#L153)); bundle slide from MG1 `BaseTenBlocks` bundle ([BaseTenBlocks.tsx:120](../../../MG1/PlaceValueTo120Lab/diagrams/BaseTenBlocks.tsx#L120)) | M | M |
| 2 Writing and Matching Numerals | MK1 → Unit 2 → Explore · [WritingAndMatchingNumerals.tsx:126](../../../MK1/CountingAndCardinalityLab/units/WritingAndMatchingNumerals.tsx#L126) | Number stepper, still counters and big numeral; 6/9 flip already turns | Count, then write the numeral; teen numerals are "1" then the ones | Carousel of 3: counters counted 1/s, then the numeral **draws itself** stroke by stroke, then its word appears ("7. Seven."). For 14: the ten-frame fills (1/s, fast), "1" draws in the ten color, then "4" in the ones color. | `CounterGroup countAlong` exists ([CounterGroup.tsx:243](../../../MK1/CountingAndCardinalityLab/diagrams/CounterGroup.tsx#L243)); **new** `NumeralTrace` (SVG paths 0–9, stroke-dashoffset) | M | H |
| 3 How Many? | MK1 → Unit 3 → Explore · [HowManyCardinality.tsx:123](../../../MK1/CountingAndCardinalityLab/units/HowManyCardinality.tsx#L123) | Tap-to-count; arrangement buttons jump the counters to a new place | The last number said tells how many; moving counters doesn't change how many | Loop: count 7 counters 1/s, last number rings, "7 in all" badge. Then the counters **slide** line → circle → scatter (~1 s per move) while the badge stays "7": "We moved them. Still 7." | `CounterGroup countAlong` + `useFlip` (MG2 AnimKit) with `layoutPositions` as targets | S–M | H |
| 4 Comparing Groups and Numerals | MK1 → Unit 4 → Explore · [ComparingGroupsAndNumerals.tsx:228](../../../MK1/CountingAndCardinalityLab/units/ComparingGroupsAndNumerals.tsx#L228) | Two still groups, numerals with > < = | Match one to one; extras show more/fewer; numerals compare the same way | Loop: two scattered groups **slide into two rows**, a line joins each pair 1/s, the unmatched extras pulse and count "1, 2", "6 is more than 4", then "6 > 4" appears under the rows. Same idea as Mr. Lee's MG2 Unit 4 request (dots not lined up, then snap into line). | `MatchingRows` extras count ([ComparingGroupsAndNumerals.tsx:41](../../../MK1/CountingAndCardinalityLab/units/ComparingGroupsAndNumerals.tsx#L41)) + `useFlip`; MG2 `CompareLoop` ([JoinAnimations.tsx:945](../../../MG2/AdditionAndSubtractionWithin20Lab/diagrams/JoinAnimations.tsx#L945)) | M | H |

### MK2 Addition, Subtraction and Teen Numbers (today: partial; every unit has a "▶ Watch" demo that numbers dots in place, but nothing moves and the number sentence is shown all at once)

| Unit | Where to see it | Now | Concept | Proposed animation | Reuse / new | Effort | Priority |
|---|---|---|---|---|---|---|---|
| 1 Putting Together and Taking Apart | MK2 → Unit 1 → Explore · [PuttingTogetherAndTakingApart.tsx:158](../../../MK2/AdditionSubtractionAndTeenNumbersLab/units/PuttingTogetherAndTakingApart.tsx#L158) | Watch numbers the dots; take-away fades dots | Together is +, take away is − | Carousel: **join** — two groups in separate boxes, the 2nd group slides into the 1st, count "4, 5", sentence builds "3 + 2 = 5" term by term. **Take away** — 2 dots fly out of the box with "− 2", count what's left, "5 − 2 = 3". | MG2 `JoinLoop` ([JoinAnimations.tsx:242](../../../MG2/AdditionAndSubtractionWithin20Lab/diagrams/JoinAnimations.tsx#L242)), `TakeAwayPlayer` (:789), `Equation` | M | H |
| 2 Word Problems Within 10 | MK2 → Unit 2 → Explore · [WordProblemsWithin10.tsx:149](../../../MK2/AdditionSubtractionAndTeenNumbersLab/units/WordProblemsWithin10.tsx#L149) | 5 story modes, Watch counts | Add-to, take-from, put-together, missing part, compare | Per mode, the story acts out:<br>• **More come:** 3 stickers fly in.<br>• **Some go:** crackers leave.<br>• **Missing part:** a "?" box fills.<br>• **Who has more:** the rows slide into line and the extras glow.<br>Each ends with its number sentence. | MG2 `MissingPartPlayer` ([StoryAnimations.tsx:213](../../../MG2/AdditionAndSubtractionWithin20Lab/diagrams/StoryAnimations.tsx#L213)), `CompareLoop` | M | M |
| 3 Decomposing Numbers | MK2 → Unit 3 → Explore · [DecomposingNumbers.tsx:159](../../../MK2/AdditionSubtractionAndTeenNumbersLab/units/DecomposingNumbers.tsx#L159) | Watch moves the divider: "1 and 4, 2 and 3" | A number breaks into two parts many ways | One dot at a time **hops across** the divider and changes color, the bond and "5 = 2 + 3" update, and a list of ways found grows (1 + 4, 2 + 3 …) | `useHops`; MG2 `PartPartWhole` | S–M | M |
| 4 Making Ten | MK2 → Unit 4 → Explore · [MakingTen.tsx:116](../../../MK2/AdditionSubtractionAndTeenNumbersLab/units/MakingTen.tsx#L116) | Watch fills the empty boxes in place | How many more to make 10 | Counters **fly from a pile** into the empty boxes 1/s, "8, 9, 10", then "7 + 3 = 10". Carousel of 3 starting numbers. Sets up MG2 make-ten. | MG2 `Cells` + `useHops` (FillTenPlayer pattern) | S | M–H |
| 5 Fast Facts Within 5 | MK2 → Unit 5 → Explore · [FastFactsWithin5.tsx:129](../../../MK2/AdditionSubtractionAndTeenNumbersLab/units/FastFactsWithin5.tsx#L129) | Watch counts | Know facts within 5 | Short join/take loop per fact (under 3 s), then the fact stays on screen. Fluency gains least from motion. | Same players as Unit 1 | S | L |
| 6 Teen Numbers | MK2 → Unit 6 → Explore · [TeenNumbers.tsx:109](../../../MK2/AdditionSubtractionAndTeenNumbersLab/units/TeenNumbers.tsx#L109) | "Build it" fills the ten-frame then the ones; "Count on" | A teen number is 1 ten and some ones | 10 loose cubes count in and **snap into one ten** (bundle slide), then the extra ones arrive; "1" writes in the ten color, then "4" in the ones color; "10 + 4 = 14". Leads straight into MG1 Unit 2. | MG1 `BaseTenBlocks` bundle ([BaseTenBlocks.tsx:120](../../../MG1/PlaceValueTo120Lab/diagrams/BaseTenBlocks.tsx#L120)) | S–M | H |

### MK3 Measurement and Classifying (today: partial; only "Slide together" on the rods moves)

| Unit | Where to see it | Now | Concept | Proposed animation | Reuse / new | Effort | Priority |
|---|---|---|---|---|---|---|---|
| 1 Describing How Objects Are Measured | MK3 → Unit 1 → Explore · [DescribingHowObjectsAreMeasured.tsx:175](../../../MK3/MeasurementAndClassifyingLab/units/DescribingHowObjectsAreMeasured.tsx#L175) | The scale snaps to its tilt; object-on-blocks is still | Long/short, heavy/light; the heavy side goes down | The object **drops onto the pan** and the beam **tilts** (~0.9 s) toward the heavy side: "The rock goes down. It is heavier." The blocks under the snake count along 1/s: "6 blocks. It is long." | `BalanceScale` needs a tilt transition (new, small); `ObjectOnBlocks countAlong` exists ([ObjectGlyph.tsx:53](../../../MK3/MeasurementAndClassifyingLab/diagrams/ObjectGlyph.tsx#L53)) | S | H |
| 2 Comparing Two Objects Directly | MK3 → Unit 2 → Explore · [ComparingTwoObjectsDirectly.tsx:180](../../../MK3/MeasurementAndClassifyingLab/units/ComparingTwoObjectsDirectly.tsx#L180) | Slide together (button), rings on the extras; the scale snaps | Line up the starts; extras show longer; heavier goes down | Autoplay loop: different starts → slide to the same start → the extra blocks ring and count "1, 2" → "Rod A is longer". On the scale, blocks drop on one at a time and the beam tilts a little each time. | `LengthBars` slide exists ([LengthBars.tsx:118](../../../MK3/MeasurementAndClassifyingLab/diagrams/LengthBars.tsx#L118)); same tilt as Unit 1 | S | M |
| 3 Classifying and Counting by Category | MK3 → Unit 3 → Explore · [ClassifyingAndCountingByCategory.tsx:218](../../../MK3/MeasurementAndClassifyingLab/units/ClassifyingAndCountingByCategory.tsx#L218) | Tap to sort (interactive) | Sort, count each group, compare the counts | "Watch me sort" before the student tries: each item **flies** into its bin 1/s, then each bin counts along, then "4 red, 3 green. Red has more." | `mk3-arrive` keyframes + `SortedBins countAlongBin` exist ([SortedBins.tsx:97](../../../MK3/MeasurementAndClassifyingLab/diagrams/SortedBins.tsx#L97)) | S–M | M |

### MK4 Shapes (today: partial; Turn it / resize, the circle's trace dot and blinking outlines)

| Unit | Where to see it | Now | Concept | Proposed animation | Reuse / new | Effort | Priority |
|---|---|---|---|---|---|---|---|
| 1 Naming Shapes and Positions | MK4 → Unit 1 → Explore · [NamingShapesAndPositions.tsx:256](../../../MK4/ShapesLab/units/NamingShapesAndPositions.tsx#L256) | "Turn it" rotates; resize animates | A shape keeps its name when turned or resized; position words | Loop: the triangle turns, grows and shrinks: "Still a triangle." For position words, a ball **moves** above → below → beside → in front of → behind the box, with the word appearing at each stop. | `Shape2D` turn keyframes exist ([Shape2D.tsx:235](../../../MK4/ShapesLab/diagrams/Shape2D.tsx#L235)); `PositionScene` (blink only today) needs moves | M | M |
| 2 Flat or Solid | MK4 → Unit 2 → Explore · [FlatOrSolid.tsx:237](../../../MK4/ShapesLab/units/FlatOrSolid.tsx#L237) | Still pictures | Flat (2D) vs solid (3D); a solid's face is a flat shape | The can's end **stamps out** a circle; the cube's front face lifts off as a square: "The face is flat. The cube is solid." | New face-lift animation on `Solid3D`; `CanEndTraced` exists, still | M–L | L–M |
| 3 Sides and Corners | MK4 → Unit 3 → Explore · [SidesAndCorners.tsx:190](../../../MK4/ShapesLab/units/SidesAndCorners.tsx#L190) | Tap to count; the circle's trace dot moves | Count sides and corners | Autoplay: a dot **travels** around the shape; each side lights and numbers when the dot finishes it (1 s per side), and each corner pulses as the dot turns: "3 sides. 3 corners." | `Shape2D countAlong` + make `traceDot` work on any shape | S | M |
| 4 Building and Combining Shapes | MK4 → Unit 4 → Explore · [BuildingAndCombiningShapes.tsx:252](../../../MK4/ShapesLab/units/BuildingAndCombiningShapes.tsx#L252) | Stick builder (interactive); compose pieces are still and the outline blinks | Two shapes make a bigger shape | Pieces **slide and turn** from apart into the outline ("2 triangles make a square"), then the outline closes. Carousel of 3 recipes. | `ComposeShapes` recipes ([ComposeShapes.tsx:82](../../../MK4/ShapesLab/diagrams/ComposeShapes.tsx#L82)) + `useFlip` | M | M–H |

### MG1 Place Value to 120 (today: partial; only Unit 2's "Make a ten" moves, counting 10 cubes and bundling them)

| Unit | Where to see it | Now | Concept | Proposed animation | Reuse / new | Effort | Priority |
|---|---|---|---|---|---|---|---|
| 1 Counting to 120 | MG1 → Unit 1 → Explore · [CountingTo120.tsx:201](../../../MG1/PlaceValueTo120Lab/units/CountingTo120.tsx#L201) | "Next number" / "Jump to 99" and a hundred chart; no movement | Count on past a row end and past 100 | Carousel: a token **hops** cell to cell 1/s, 97 → 103. At the row end it slides down-left to the next row and the voice says "Next row." A second example does 108 → 112. | Hundred chart needs a moving marker (new, small); MG2 `HopLine` style | M | M |
| 2 Tens and Ones | MG1 → Unit 2 → Explore · [TensAndOnes.tsx:228](../../../MG1/PlaceValueTo120Lab/units/TensAndOnes.tsx#L228) | **Make a ten** moves ([TensAndOnes.tsx:178](../../../MG1/PlaceValueTo120Lab/units/TensAndOnes.tsx#L178)); the builder is still | A 2-digit number is tens and ones | Carousel "Build 36 / 14 / 70": sticks slide in "10, 20, 30", then cubes "31 … 36", then the sentence builds "36 = 3 tens + 6 ones = 30 + 6". | `BaseTenBlocks countAlong` / `countFrom` exist | S | H |
| 3 Comparing Two-Digit Numbers | MG1 → Unit 3 → Explore · [ComparingTwoDigitNumbers.tsx:121](../../../MG1/PlaceValueTo120Lab/units/ComparingTwoDigitNumbers.tsx#L121) | `BlocksPair` is still | Compare tens first, then ones | Loop: both numbers' sticks **pair off** one to one; the extra sticks glow ("63 has more tens"); then the < / > swings its open side to the bigger number: "36 < 63". If the tens are the same, the ones pair off instead (42 vs 45). | `BlocksPair countAlong` + the MK1 Unit 4 pairing animation | M | H |
| 4 Ten More, Ten Less, and Adding Tens | MG1 → Unit 4 → Explore · [TenMoreTenLess.tsx:124](../../../MG1/PlaceValueTo120Lab/units/TenMoreTenLess.tsx#L124) | Still hop arrow on the hundred chart; 50 − 20 sticks are still | 10 more/less moves one row (the ones stay); adding and taking away tens | **10 more:** the marker slides down one row while a stick slides into the blocks below: "46 + 10 = 56. The ones stay 6." **10 less:** it slides *up a row*. **50 − 20:** 2 sticks fly off, then "5 tens − 2 tens = 3 tens" becomes "50 − 20 = 30". This ties to today's CFU change (7 tens − 3 tens → 70 − 30) and to the "go up a row" hint fix. | `BaseTenBlocks takeTens`; the chart marker from Unit 1 | M | H |

---

## 2. Recommended build order

1. **Shared kit + `ExploreCarousel`** (section 0). Effort M. Everything below depends on it.
2. **MG1 Units 2, 4 and 3**, then **Unit 1**. MG1 is closest to MG2 and its blocks already move, so this is the quickest win. Unit 4 matches this week's CFU work.
3. **MK2 Units 1, 6 and 4**. These are near-direct ports of MG2's join, take-away and make-ten players, and they feed MG1/MG2.
4. **MK1 Units 3 and 4**. They show "still 7 after moving" and "line up to compare", which motion shows best. Then **MK1 Unit 2** (numeral writing) and **Unit 1**.
5. **MK3 Unit 1** (the scale tilts, small and high value), then MK3 Units 2 and 3.
6. **MK4 Units 4 and 3**, then Unit 1, then Unit 2.
7. **Low:** MK2 Units 2, 3 and 5.

Each lab is one builder pass plus the usual review rounds. The Explore "Look here" spots must keep pointing at the same examples, so every carousel needs a way to jump to an example (as MG2's do).

---

## 3. Explore animation status, every lab (for the dashboard column)

**How I checked:** I searched each lab's non-Test files for animation code (timers, keyframes, transforms, players, count-along, Play/Watch buttons) and then read each Explore by hand for MK1–MG2.

**The three statuses:**
- **Done:** moving models in every unit's Explore.
- **Partial:** some units, or simple motion only.
- **None:** still pictures or tap-only manipulatives.

| Level | Lab folder | Status | Note |
|---|---|---|---|
| MK1 | CountingAndCardinalityLab | None | Tap-to-count only; just the 6/9 flip turns. Count-along is in Show me, not Explore. |
| MK2 | AdditionSubtractionAndTeenNumbersLab | Partial | "▶ Watch" demo in all 6 units counts dots in place; nothing moves |
| MK3 | MeasurementAndClassifyingLab | Partial | Unit 2 rods slide together; the scale snaps |
| MK4 | ShapesLab | Partial | Turn/resize, circle trace dot, blinking outline |
| MG1 | PlaceValueTo120Lab | Partial | Unit 2 "Make a ten" only (count + bundle) |
| MG2 | AdditionAndSubtractionWithin20Lab | Done | Moving models + Play/Stop carousels, all 7 units |
| MG3 | MeasurementTimeAndDataLab | None | |
| MG4 | ShapesAndFractionsIntroLab | None | |
| MG5 | EvenOddAndArraysLab | None | |
| MG5 | ExtendingAdditionAndSubtractionLab | None | |
| MG5 | MeasurementMoneyAndDataLab | None | |
| MG5 | PlaceValueTo1000Lab | None | |
| MG5 | ShapesAndEqualSharesLab | None | |
| MG6 | AreaAndPerimeterLab | None | |
| MG6 | FractionsFoundationsLab | None | |
| MG6 | PlaceValueAndFluencyTo1000Lab | None | |
| MG7 | DivisionAndWordProblemsLab | None | |
| MG7 | MultiplicationFoundationsLab | None | |
| MG7 | QuadrilateralsAndPartitioningLab | None | |
| MG7 | TimeMeasurementAndDataLab | None | |
| MG8 | AnglesAndProtractorLab | None | |
| MG8 | FactorsMultiplesAndPatternsLab | None | |
| MG8 | LinesAnglesAndShapeClassificationLab | Partial | Lines of Symmetry: Fold animation |
| MG8 | MultiplicativeComparisonAndWordProblemsLab | None | |
| MG8 | OneDigitDivisionLab | None | |
| MG9 | DecimalsLab | None | |
| MG9 | FractionOperationsLab | None | |
| MG9 | IntroToFractionsLab | None | |
| MG9 | MeasurementConversionAndWordProblemsLab | None | |
| MG9 | MultiDigitMultiplicationLab | None | |
| MG9 | TwoDigitDivisionLab | None | |
| MG10 | AddingAndSubtractingFractionsLab | None | |
| MG10 | NumericalExpressionsAndPatternsLab | None | |
| MG10 | WholeNumberAndDecimalOperationsLab | None | |
| MG11 | GeometryLab | Partial | Volume layers fill; slide transitions |
| MG11 | MultDivFractionLab | Partial | Fraction Division step player (Play/step controls) |
