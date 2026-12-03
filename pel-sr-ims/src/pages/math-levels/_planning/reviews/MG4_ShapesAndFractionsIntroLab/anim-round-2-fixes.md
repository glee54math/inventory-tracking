# MG4 Shapes and Fractions Intro, round 2 fixes (2026-12-02)

Applied from `anim-round-2-merged.md` (details in `anim-round-2-curriculum.md` and
`anim-round-2-english.md`). Grade 1, audio-first, early learner. Built while Mr. Lee was away:
the two decisions below are **pending his OK**.

## Decisions (made while Mr. Lee was away — pending his OK)
- **C2-39, half circles back (1.G.2):** a new "Half circles" Watch tab (`HalfCirclesPlayer`): 2
  half circles slide together ("2 half circles make a circle."), then 4 round-cornered parts
  slide together, numbered 1–4 ("4 of these make a circle too."). Two new made shapes:
  `circle-from-2-halves` (Practice "Same pieces": "What shape are the parts?" → Half circles,
  then typed 2) and `circle-from-4-quarters` (typed "How many parts make this circle?" → 4, then
  "Is each part a half circle?" → No). The 4-part piece is never named "quarter circle". Both
  reach Test Q1 / Q2 through the existing pools; they stay out of the sandbox, "Can they make
  it?" and every outside-sides question (`CURVED`, excluded from `TWO_PIECE`).
- **Build step (C2-40, partly):** the shape is named by its sides ("Build a shape with 3
  straight sides." / "…4 sides, all the same." / "…2 long sides and 2 short sides."), story
  "Use sticks.", hint "Join ball to ball, all the way around.", and "Got it" waits for the stick
  count-along (`showMeHoldMs: countAlongMs(n)` on both steps). **Not done:** the balls are still
  MK4's pre-placed corners; a free grid that accepts any closed shape needs new builder code
  (MK4's `JoinBuilder` checks exact edges).

## Fix list
| ID(s) | Status | Where | What changed |
|---|---|---|---|
| C2-36 / E2-38 | Fixed | `units/PartitioningShapes.tsx` `unequalProblem` | Title "Same size?", story "Look at this ___." — no count before "How many parts?" |
| C2-35 / E2-37 | Fixed | `units/DefiningAttributes.tsx` `nearMiss`, `definingProblem` | Each near-miss has its own true reason: bent "One side is not straight…", open "It has a gap. It is not closed…", circle → a square or triangle "It has straight sides. A circle has no straight sides.", square → rectangle "It has 2 long sides and 2 short sides. It is not a square.", rectangle → triangle "It has 3 straight sides. A rectangle has 4." (no oval, no trapezoid). No "This one is not." Wrap-up for No: "{reason} Look at the sides, not the color." |
| C2-37 | Fixed | `units/PartitioningShapesTest.tsx` | Q4 / Q5 take the other count / name from Q1 / Q2 (module-level pick, cleared after use; random when run alone). Q5 prompt "The parts are equal. Is each part a half or a fourth?" Simulation: Q1 = Q4 and Q2 = Q5 in 0.0% of 1,000 sittings. |
| C2-38 | Fixed | `units/ComposingShapesTest.tsx` Q7 | "No" case: the turned shape is a rectangle of 2 squares or a square of 2 triangles (4 outside sides) vs the house / tall house (5). Explain "No. It is a different shape. It has 4 outside sides. The house has 5." |
| C2-39 | Fixed (decision) | `diagrams/CompositeShape.tsx`, `diagrams/MovingPictures.tsx`, `units/ComposingShapes.tsx` | As above; Key Idea adds "2 half circles make a circle." |
| C2-40 | Partly fixed | `units/DefiningAttributes.tsx` `buildProblem` | As above |
| C2-41 | Fixed | `units/ComposingShapes.tsx` `solidTowerProblem` | Towers of 2 or 3 solids (bottom ones cube / cylinder); typed "How many solids make this tower?", then "Which solid is on top?" |
| C2-42a | Fixed | `diagrams/CompositeShape.tsx` `LoosePiece`, Practice + Test decompose | New `wideTriangle` (legs 2:1) used for the long rectangle's Yes case |
| C2-42b | Fixed | `diagrams/CompositeShape.tsx` | New `rect-from-rectangles` (2 rectangles end to end): the sandbox's 2-rectangle rectangle now counts |
| C2-43 | Fixed | `units/ComposingShapesTest.tsx` | Q4 / Q5 never reuse Q1's or Q3's shape in a sitting (`usedThisSitting`); Q6 "No" is a square + rectangle rectangle (2 pieces, longer) |
| C2-44 | Fixed | `units/DefiningAttributesTest.tsx` | A triangle sort always hides an open or bent triangle; Q6's target is a triangle 1 time in 2 |
| C2-45 | Fixed | `units/PartitioningShapesTest.tsx` | Q6 squares only, Q10 circles only |
| C2-46 / E2-44 | Fixed (Explore + words) | `diagrams/MovingPictures.tsx` `SmallerPlayer` | New step: a second fourth slides on, the half is ringed: "Put on one more fourth. 2 fourths cover the half." Practice hint "Put a fourth on the half. Then put another fourth on it."; Test hint "…Count the fourths on one half."; Key Idea "2 fourths cover a half." Not done: the Practice Show me does not ring the 2 covering fourths (text only). |
| C2-47 | Fixed | `diagrams/MovingPictures.tsx` `HousePlayer`, `units/ComposingShapes.tsx` | New "A house" Watch tab: a square slides in, a triangle goes on top, then the 5 outside sides are counted. CFU Q1's Look here (outside) starts at the count (step 4); CFU Q2's Look here is the house. |
| C2-48 | Skipped (Polish) | — | The 2-ways rectangles still swap rather than sit side by side |
| C2-49 | Skipped (Polish, harmless) | — | Sphere still allowed on top |
| E2-39 | Fixed | `units/ComposingShapes.tsx` | "Look at this ___. Its parts are all the same shape." / "What shape are the parts?" |
| E2-40 | Fixed | Practice `makeClaim`, Test Q3 | Right claims are positive ("This is a square. It has 4 sides, all the same.", "This is a circle. It is round.", "This is a triangle. It has 3 straight sides."); "not" only in wrong claims |
| E2-41 | Fixed | CFU U2 Q3, CFU U3 Q4, Test U2 Q4 | "Ana made the second one…", "One pizza has 4 parts…", "Look at one part. Then look at the other part." |
| E2-42 | Fixed | U3 carousel line, Practice explain, Key Idea | "We also say 4 quarters." everywhere; Test Q5 keeps "We also say a quarter." |
| E2-43 | Fixed | U1 Practice / CFU / Test | Sentences say "2 long sides and 2 short sides" and "4 sides, all the same"; no *length* (Test Q8) |
| E2-45 | Fixed | U2 carousel line | "One rectangle, 2 ways." |
| E2-46 | Fixed | `CutMatchPlayer` | Step 5 "They are halves." |
| E2-47 | Fixed | various | "It has no straight sides."; circle Yes "A new size and color."; build story/hint; "parts with a ring"; U3 Test Q7 and U2 Test Q7 explains; `DEFINING_ATTRIBUTE` deleted from MG4's `ShapeTile.tsx` |
| E2-48 | Fixed | `_planning/Grade-1/ShapesAndFractionsIntroLab/vocabulary.md` | New rows / words (stick, ball, house, half circle, cover, top / bottom); avoid *length*, *ringed*, *quarter circle* |
| "Out of lane": trapezoid vs rectangle | Fixed | Practice near-miss, Test Q8 candidates | No trapezoid next to a square or rectangle |

## Checks
- `npx tsc --noEmit -p tsconfig.app.json`: exit 0.
- `npx eslint src/pages/math-levels/MG4`: 0 errors (31 warnings, as before).
- `npx vite build`: passes.
- Generator simulation (`scratchpad/mg4sim2.tsx`, the real generators, 1,000 draws each, every
  help rung rendered): 0.0% clipped everywhere; every step varies except the build step's
  custom step (1 answer by design); Unit 3 Test Q1 = Q4 and Q2 = Q5 in 0.0% of sittings.
- MK4: unchanged (no shared file touched; `StickBuilder` still imported, not edited).
- Not checked: browser, iPad, speech, layout of the new tabs.
