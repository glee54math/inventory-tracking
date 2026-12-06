# "Right!" for a right No: all-labs sweep (2026-12-05)

Rule (Mr. Lee, 2026-12-05, all grades): when the right answer to a question is **No**, the praise line starts **"Right!"**, never "Yes!". Praise for a right Yes may stay "Yes!".

Scope: every lab except `MG6/**`, `MG7/MG7_MultiplicationFoundationsLab*`, `MG7/MultiplicationFoundationsLab/**` (other agents own them right now) and `shared/**` (report only).

How it was checked: every "Yes! " / "Yes, " / "Yes — " line (about 640 across the labs, counting option labels and comments) was paired with its question's answer. Every Yes/No question (`answer: "no"`, a computed `answer: x ? "yes" : "no"`, `choice(...)` steps whose right option may be "No", dropdown blanks `["Yes", "No"]`, MG8 `boxes` with `correct: 1`, and hand-built Yes/No buttons) was read in context.

## Changes (9)

| Lab | File:line | Before → After |
|---|---|---|
| MG5 Even, Odd & Arrays | `MG5/EvenOddAndArraysLab/units/RectangularArraysFindingTotal.tsx:254` (CFU twin "Do picture A and picture B have the same total?", answer No) | `Yes! {V(10)} and 9. Not the same total.` → `Right! {V(10)} and 9. Not the same total.` |
| MG5 Even, Odd & Arrays | `MG5/EvenOddAndArraysLab/units/RectangularArraysFindingTotal.tsx:264` ("Are picture A and picture B the same picture?", answer No) | `Yes! Same total. Different picture.` → `Right! Same total. Different picture.` |
| MG5 Shapes & Equal Shares | `MG5/ShapesAndEqualSharesLab/units/ClassifyingShapesByAttributes.tsx:248` (twin "Is this shape a pentagon?", answer computed) | `twinYes ? "Yes! …pentagon." : "Yes! It has 6 angles. It is a hexagon."` → `… : "Right! It has 6 angles. It is a hexagon."` |
| MG5 Shapes & Equal Shares | `MG5/ShapesAndEqualSharesLab/units/EqualSharesOfCirclesAndRectangles.tsx:188` ("Are they thirds?", answer No) | `Yes! The parts are not the same size. They are not thirds.` → `Right! The parts are not the same size. They are not thirds.` |
| MG5 Shapes & Equal Shares | `MG5/ShapesAndEqualSharesLab/units/EqualSharesOfCirclesAndRectangles.tsx:198` (twin, answer computed) | `yes2 ? "Yes! 3 equal shares…" : "Yes! The parts are not the same size…"` → `… : "Right! The parts are not the same size. They are not thirds."` |
| MG5 Shapes & Equal Shares | `MG5/ShapesAndEqualSharesLab/units/EqualSharesOfCirclesAndRectangles.tsx:268` (twin "Are both squares cut into halves?", No branch) | `Yes! The second square's parts are not the same size.` → `Right! The second square's parts are not the same size.` |
| MG5 Shapes & Equal Shares | `MG5/ShapesAndEqualSharesLab/units/PartitioningRectangles.tsx:148` (CFU 2 "Are the parts all the same size?", answer No) | `Yes! They are not the same size.` → `Right! They are not the same size.` |
| MG5 Shapes & Equal Shares | `MG5/ShapesAndEqualSharesLab/units/PartitioningRectangles.tsx:185` (its twin, No branch) | `Yes! They are not the same size.` → `Right! They are not the same size.` |
| MG8 Lines, Angles & Shapes | `MG8/LinesAnglesAndShapeClassificationLab/units/ClassifyingTriangles.tsx:86` (CFU boxes: "Can one triangle have TWO right angles?" = No, then "Can a right triangle also be scalene?" = Yes; one praise line for both) | `Yes! Two square corners would make…` → `Right! Two square corners would make…` |

Counts: MG5 = 8 (Even/Odd & Arrays 2, Shapes & Equal Shares 6), MG8 = 1. All other labs: 0.

Already following the rule (no change): MG2 Equal Sign, MG3 Measuring With Units, MG4 Defining Attributes + Partitioning Shapes, MG5 Arrays as Equal Addends, Determining Odd/Even, Even Numbers as Equal Addends, Add/Subtract Within 1000, Explaining Strategies, MK2 Making Ten ("Right!"); MG5 Mental Math, Comparing Numbers, Counting & Skip Counting ("Good! Sam made a mistake."); MG8 Lines of Symmetry, Parallel/Perpendicular, Classifying Quadrilaterals ("Exactly!/Right!/Correct!"); MG9/MG10 Yes/No dropdowns ("Right."). Practice `choice(...)` explains across all labs already start "Yes." / "No." (or "Yes —" / "No —") from the same answer flag, so a right No never hears "Yes".

Verify: `npx tsc --noEmit -p tsconfig.app.json` → 0 errors. `npx eslint` on the 5 changed files → 0 errors (27 old react-refresh warnings).

## Shared-file hits (not edited)

None that need a change. `shared/engine/noRepeat.ts:6` is a comment ("Yes, shared engine"). The engine adds no praise word of its own.

## Not sure (left unchanged; True/False, not Yes/No)

These praise a right **False** with "Yes". The rule names "No"; heard aloud, "Yes" after tapping False is the same kind of clash, so Mr. Lee may want "Right" here too.

| Lab | File:line | Praise now | Right answers |
|---|---|---|---|
| MG9 Intro to Fractions | `MG9/IntroToFractionsLab/units/FractionForms.tsx:139` | `Yes, it is false. A proper fraction…` | False |
| MG10 Adding & Subtracting Fractions | `MG10/AddingAndSubtractingFractionsLab/units/AddSubtractUnlike.tsx:94` | `Yes. 3/4 + 2/3 is more than 1…` | False, then typed |
| MG10 Adding & Subtracting Fractions | `MG10/AddingAndSubtractingFractionsLab/units/WhyNotAcross.tsx:143` | `Yes. Adding across never works…` | False, then typed |
| MG10 Numerical Expressions | `MG10/NumericalExpressionsAndPatternsLab/units/PrimeFactors.tsx:123` | `Yes. Order doesn't matter…` | False, False, True |
