# Explore animations: MG3 and MG4 (investigation, 2026-12-02)

**Asked by Mr. Lee (2026-12-02), Step 8:** look at MG3 Measurement, Time and Data and MG4
Shapes and Fractions Intro and propose moving pictures for every unit's Explore, the way MK1,
MK2, MG1 and MG2 now have them. Also list what each lab still owes under the current builder
rules. Read-only investigation; no code was changed.

**Audience:** the K–2 band's 1st-grade labs (1.MD.1–4 and 1.G.1–3): 1st graders seeing it for
the first time plus 2nd graders who are behind, iPad, audio-first. Rules applied are the ones
in `.claude/agents/math-lab-builder.md` as of today: shared animation kit (ExploreCarousel,
spoken captions saying only the newest number, Watch first per student), color-matched words
(not in Tests), rows of 5, violet for moved parts only in place value, models / counting /
pointers (same model as the unit, Explore counts like the Check, Look here within ~5 s, name the
likely wrong answer), finish the problem, help ladder with twins on two-button checks.

---

## 0. Headline findings

1. **Neither lab has any Explore animation** (confirmed by reading: no transitions, keyframes or
   timers in either lab's diagrams or styles). Explore is a set of controls (steppers, segmented
   switches, drag handles) over a still picture, plus a long explanation paragraph.
2. **Neither lab has been through the review workflow** (LAB_STATUS: "Not started"), and their
   Check for Understanding is the old all-four-at-once style: every question on screen at once
   (`align-drill`), mostly `<select>` dropdowns and True/False, with one-line right/wrong
   feedback, no show-it, no Look here, no follow-up steps. Under current rules for the K–1 band
   these become one-at-a-time `KCheck` questions. **That rewrite is as big as the animations,**
   so each lab is best done as one pass: mockup → build (animations + CFU + shell) → review rounds.
3. **Reuse beats new.** MG3 Unit 1 and Unit 4 match MK3 pictures that already move (MK3
   LengthBars "slide together", SortedBins arrive + count-along). MG4 Units 1 and 2 match MK4
   pictures planned in Step 6 (Shape2D turn + count-along, ComposeShapes). Move those to
   `shared/anim` once, not copy. The clock and the fraction cut are the two genuinely new pieces.

---

## 1. Per-unit proposals

Key: **Effort** S < ½ day, M ≈ 1 day, L 2+ days (animation only; CFU rewrite is separate, in
section 2). **Priority** H / M / L. All captions are spoken; counts say only the newest number;
the number sentence or word appears after the picture moves; ~1 s per item; reduced motion shows
the after picture; examples avoid the CFU's numbers (CFU numbers listed per unit).

### MG3 Measurement, Time and Data (today: no animation)

| Unit | Where to see it | Now | Concept | Proposed moving picture | Reuse / new | Effort | Priority |
|---|---|---|---|---|---|---|---|
| 1 Comparing and Ordering Length (1.MD.1) | MG3 → Unit 1 → Explore · [ComparingOrderingLength.tsx:244](../../../MG3/MeasurementTimeAndDataLab/units/ComparingOrderingLength.tsx#L244) | Drag-handle reorder of 3 bars that all start at the left edge; "New objects"; two long paragraphs | Order 3 by length; line up the starts; compare two through a third | Carousel of 3. **(a) Line them up:** a crayon, pencil and ribbon start at different places; "Line up the starts." they slide left to one start line; the far ends ring one at a time; rows slide into order (useFlip): "Shortest. Middle. Longest." **(b) Looks longest:** the bar that reaches furthest right starts late; "It looks longest." then the bars slide to one start: "Line them up. It is not the longest." **(c) Use a third:** "A is longer than C." (A over C) → "C is longer than B." (C over B) → A and B appear with C between: "So A is longer than B." | MK3 `LengthBars` slide (`alignStarts`, [MK3 LengthBars.tsx:64](../../../MK3/MeasurementAndClassifyingLab/diagrams/LengthBars.tsx#L64)) → move to shared/anim; `useFlip` for the reorder | M | H (CFU 2 and 4 are the late-start trap) |
| 2 Measuring Length with Units (1.MD.2) | MG3 → Unit 2 → Explore · [MeasuringWithUnits.tsx:233](../../../MG3/MeasurementTimeAndDataLab/units/MeasuringWithUnits.tsx#L233) | Length stepper + "No gaps / With gaps / Overlapping" switch over a still ruler; sentence states both counts | Lay units end to end, no gaps, no overlaps; the count is the length | Carousel of 3. **(a) No gaps:** tiles drop from a pile one per second, end to end under the ribbon, numbered (gap after 5): "1." … "8." "8 tiles. The ribbon is 8 long." **(b) Gaps:** tiles drop with spaces: "6." then "Look at the gaps." gaps ring; tiles slide together and 2 more drop in: "No gaps. 8." **(c) Overlap:** tiles pile over each other: "10." then they slide apart and 2 lift away: "No overlaps. 8." | New `TileLayPlayer` (MG3) on `useSteps` + `useFlip`; `Pile` from shared/anim as the tile source; MG3 `UnitRuler` layout math ([UnitRuler.tsx](../../../MG3/MeasurementTimeAndDataLab/diagrams/UnitRuler.tsx)) | M | H |
| 3 Telling and Writing Time (1.MD.3) | MG3 → Unit 3 → Explore · [TellingTime.tsx:261](../../../MG3/MeasurementTimeAndDataLab/units/TellingTime.tsx#L261) | Drag the hour hand around a clock; sentence names the time | Hours and half hours; the short hand is the hour, still in that hour at half past | Carousel of 2. **(a) One hour:** clock at 2:00: "2 o'clock. The long hand is on 12." The long hand sweeps to 6 while the short hand creeps halfway: "Half past 2. The short hand is between 2 and 3." Sweeps on to 12: "3 o'clock." Digital "2:00 → 2:30 → 3:00" writes under it. **(b) The half-hour trap:** at 5:30 the short hand rings: "It is near 6. It is still 5." "Half past 5." The hour hand's path from 5 to 6 is drawn as a band so "between" is visible. | New `ClockPlayer`: animate the hand angles of MG3 `Clock` ([Clock.tsx:85](../../../MG3/MeasurementTimeAndDataLab/diagrams/Clock.tsx#L85), `clockAngles` :25) with `useSteps` + CSS rotate transition | M | H (CFU 3 and 4 are the half-hour trap) |
| 4 Organizing and Interpreting Data (1.MD.4) | MG3 → Unit 4 → Explore · [OrganizingData.tsx:218](../../../MG3/MeasurementTimeAndDataLab/units/OrganizingData.tsx#L218) | Tap each scattered item to sort it; then a still picture graph with steppers | Sort into up to 3 groups; read counts; how many more / fewer; total | Carousel of 3. **(a) Watch me sort:** each item flies from the pile into its row, one per second; each row counts along (gap after 5): "Cats 4. Dogs 2. Fish 3." **(b) How many more:** the two rows line up, the extras ring and count: "1, 2. 2 more cats than dogs." **(c) In all:** the rows count on across: "4 … 5, 6 … 7, 8, 9. 9 in all." and "4 + 2 + 3 = 9". Numbers avoid the CFU chart (5 apples, 3 bananas, 2 grapes; answers 2, 10). | MK3 `SortedBins` arrive + `countAlongBin` ([MK3 SortedBins.tsx:97](../../../MK3/MeasurementAndClassifyingLab/diagrams/SortedBins.tsx#L97)) → shared; extras ring + count from the MK1/MK2 compare players; MG3 `DataChart` ([DataChart.tsx:22](../../../MG3/MeasurementTimeAndDataLab/diagrams/DataChart.tsx#L22)) gains rows of 5 | M | M–H |

### MG4 Shapes and Fractions Intro (today: no animation)

| Unit | Where to see it | Now | Concept | Proposed moving picture | Reuse / new | Effort | Priority |
|---|---|---|---|---|---|---|---|
| 1 Defining Attributes of Shapes (1.G.1) | MG4 → Unit 1 → Explore · [DefiningAttributes.tsx:219](../../../MG4/ShapesAndFractionsIntroLab/units/DefiningAttributes.tsx#L219) | Shape switch + Size and Turn steppers + color buttons over a still shape; long paragraph | Defining (sides, corners, closed) vs non-defining (color, size, turn) attributes | Carousel of 3. **(a) Still a triangle:** a dot travels the sides, each side lights and numbers: "3 sides." Then the triangle turns, grows, changes color: "Turned. Bigger. Red. Still a triangle." **(b) Not a triangle:** one side bends into a curve: "A side is not straight. Not a triangle." **(c) Open:** a corner pulls apart: "It is not closed. Not a triangle." Same for a square in a 4th tab if short. | MK4 `Shape2D` count-along + turn ([MK4 Shape2D.tsx:205](../../../MK4/ShapesLab/diagrams/Shape2D.tsx#L205)); the trace dot made to work on any shape is Step 6's MK4 Unit 3 job: build it once in shared/anim and use it in both | S–M | M |
| 2 Composing Shapes (1.G.2) | MG4 → Unit 2 → Explore · [ComposingShapes.tsx:324](../../../MG4/ShapesAndFractionsIntroLab/units/ComposingShapes.tsx#L324) (sandbox :217, solids :306) | Drag-and-drop sandbox (2 slots, tray with decoys); solids tower from two switches; all still | Put 2 shapes together to make a new shape; one shape can be made in different ways; stack solids | Carousel of 4. **(a)** 2 triangles slide and turn into a square outline: "2 triangles make a square." **(b)** A square and a triangle make a house. **(c) Two ways:** the same rectangle fills from 2 squares, then empties and fills from 2 triangles: "2 ways. Same rectangle." (CFU 2's idea, other shape so it doesn't give the answer). **(d)** A cone drops onto a cylinder: "A cylinder and a cone make a tower." | MK4 `ComposePicture` / recipes ([MK4 ComposeShapes.tsx:77](../../../MK4/ShapesLab/diagrams/ComposeShapes.tsx#L77)) — Step 6 builds the slide-and-turn for MK4 Unit 4; share it; MG4 `CompositeShape` / `SolidTower` outlines | M | M–H |
| 3 Partitioning Into Halves and Fourths (1.G.3) | MG4 → Unit 3 → Explore · [PartitioningShapes.tsx:201](../../../MG4/ShapesAndFractionsIntroLab/units/PartitioningShapes.tsx#L201) | Five switches/steppers (shape, pieces, equal, cut style, orientation, how uneven) over a still cut shape | Equal shares; halves and fourths; more pieces means smaller pieces; unequal cuts are not halves | Carousel of 4. **(a) Halves:** a cut line draws down a circle; the two pieces slide apart, one flips onto the other and they match: "2 equal parts. Halves." **(b) Fourths:** a second cut; the 4 pieces stack and match: "4 equal parts. Fourths." **(c) Not halves:** an off-center cut; one piece laid on the other doesn't match (the extra rings): "Not the same size. Not halves." **(d) Smaller:** a half and a fourth from same-size squares; the fourth slides onto the half and covers only part: "More pieces. Smaller pieces." (CFU 3 uses pizza halves vs fourths; use a square here.) Words only, no fraction symbols (1.G.3 has none; if any appear later, stacked). | MG4 `ShapePartition` ([ShapePartition.tsx](../../../MG4/ShapesAndFractionsIntroLab/diagrams/ShapePartition.tsx)) + new cut-line draw (stroke-dashoffset, like `NumeralTrace`) + `useFlip` for slide/flip-and-match | M | H (fraction foundation for MG5/MG6; CFU 2–4) |

---

## 2. What each lab owes under the current rules

| Rule (source) | MG3 | MG4 |
|---|---|---|
| `lab-early` on the root (shared button look) | Has it (`MG3_MeasurementTimeAndDataLab.tsx:355`) | Has it (`MG4_ShapesAndFractionsIntroLab.tsx:353`) |
| `EarlyLearnerProvider` (number pad, plain feedback, locked tried buttons) | **Missing** | **Missing** |
| `<ExploreArea>` + try-me glow | Has it (:248) | Has it (:246) |
| Watch first (per student) | **Missing** (no moving picture yet) | **Missing** |
| CFU one question at a time (`KCheck`: TypeCheck / PickCheck, number pad, picture per question) | **Missing**: 4 questions at once, 24 `<select>`/dropdown spots (e.g. [ComparingOrderingLength.tsx:215](../../../MG3/MeasurementTimeAndDataLab/units/ComparingOrderingLength.tsx#L215)) | **Missing**: 4 at once; inline pick buttons + 5 dropdowns (e.g. [DefiningAttributes.tsx:198](../../../MG4/ShapesAndFractionsIntroLab/units/DefiningAttributes.tsx#L198)) |
| ≥40% typed CFU answers | **Owed** (almost all picks) | **Owed** |
| Help ladder: hint → Look here (2nd miss) → show it (3rd); twins on two-button picks; retry | **Missing** (right/wrong line only; many True/False two-button questions) | **Missing** (True/False, Yes/No) |
| CFU Look-here pointers to Explore | **Missing** (no `lookHereSpot` anywhere) | **Missing** |
| Finish the problem (`then`) | Owed: e.g. Unit 4 CFU 2 "how many more" is asked as "Jada says 5, is she right?" dropdown, no count of the extras | Owed: e.g. Unit 3 CFU 2 count + "not halves" in one dropdown row |
| Color-matched words (not Tests) | **Owed**: the pictures already use tones a/b/c (bars, chart rows) but text is plain | **Owed** where pictures have parts (pieces, composites) |
| Rows of 5 | Owed: picture-graph rows up to 9 icons, tile rulers up to 12 (no gap after 5) | n/a mostly (pieces ≤ 4) |
| Grade-1 English | **Owed**: long multi-clause lines ("Don't just look at the far-right edge — look at how far each bar stretches from its OWN start."), words like *necessarily*, *generalization* | **Owed**: similar ("Size, color, and which way it's turned never change what shape something is.") |
| CFU button label | "Check for Understanding" (inline style copy) | "Quick Check" (different name, inline style copy) — make both the shared label/style |
| Review workflow | Not started | Not started |
| Explore animation (dashboard) | None | None |

---

## 3. Recommended order and rough time

Each lab as one pass, like MK1/MK2: **mockup (Mr. Lee approves) → build (shell + animations +
KCheck CFU with pointers and help ladder + colors/rows of 5 + grade-1 English) → up to 3 review
rounds → commit.**

0. **Shared moves first (½ day):** MK3 `LengthBars` slide and `SortedBins` arrive/count-along
   into `shared/anim` (MK3 keeps working through re-exports). Do this during or right after
   Step 5 (MK3), since that step touches the same pictures.
1. **MG3 (≈ 5 days):** Unit 3 Time (clock motion is the idea; CFU traps), Unit 1 Length,
   Unit 2 Units, Unit 4 Data. ~3 days animations + shell, ~1½ days KCheck CFU rewrite with
   pointers, then review rounds. MG3 does not depend on Step 6.
2. **MG4 (≈ 4 days), after Step 6 (MK4):** Unit 3 Partitioning first (highest value, its own
   new piece), then Unit 2 Composing and Unit 1 Attributes, which reuse what Step 6 moves to
   shared (slide-and-turn composing, trace dot on any shape). ~2 days animations, ~1½ days CFU,
   then review rounds.

Running MG3 alongside Step 6 (MK4) is fine: different folders; only the shared-kit edits and
the docs (LAB_STATUS, glossary, builder rules) need to be serialized.
