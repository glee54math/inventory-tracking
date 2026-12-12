# MG8 (grade-4 level): look before the builds, overview (2026-12-11)

Five read-only looks, each with a decisions mockup for Mr. Lee. No lab code changed.

| Lab | Look | Mockup | Decisions |
|---|---|---|---|
| One-Digit Division | `MG8_OneDigitDivisionLab/look-2026-12-11.md` | http://localhost:5178/MG8_OneDigitDivisionLab/mockup/ | 14 |
| One-Digit Division **v2** (Mr. Lee 2026-12-11: Left Over first, under 100; each place reuses it, "7 tens ÷ 3 = 2 tens with 1 ten left over") | same | http://localhost:5178/MG8_OneDigitDivisionLab/mockup-v2/ | 15 (card 2 decided; new 15, 16) |
| Multiplicative Comparison & Word Problems | `MG8_MultiplicativeComparisonAndWordProblemsLab/look-2026-12-11.md` | http://localhost:5178/MG8_MultiplicativeComparisonAndWordProblemsLab/mockup/ | 12 |
| Factors, Multiples & Patterns | `MG8_FactorsMultiplesAndPatternsLab/look-2026-12-11.md` | http://localhost:5178/MG8_FactorsMultiplesAndPatternsLab/mockup/ | 16 |
| Lines, Angles & Shape Classification | `MG8_LinesAnglesAndShapeClassificationLab/look-2026-12-11.md` | http://localhost:5178/MG8_LinesAnglesAndShapeClassificationLab/mockup/ | 12 |
| Angles & Protractor | `MG8_AnglesAndProtractorLab/look-2026-12-11.md` | http://localhost:5178/MG8_AnglesAndProtractorLab/mockup/ | 13 |

## Same in all five
- **No Watch moves.** Every Explore is sliders, steppers or a sandbox over a still picture.
- **Old-style Checks:**
  - Four labs use lab-local dropdown Checks with every question on screen at once.
  - None has a help ladder, Look here or follow-ups.
  - Typed answers are well under 40%.
  - One-Digit Division and Angles Unit 3 have no Check at all.
- **Old shells:** none has read-aloud, the Watch-first / skip-then-miss key, Try one like it or the right-answer replay.
- **Fixed answers:** Yes/No and True/False items with the same answer every time, in every lab.
- **English:** long lines, passive voice, CAPS for stress and em dashes in student text.

## Cross-lab questions (decide together)
1. **Remainders.** Three labs touch them, and they must use one form and one order.
   - **One-Digit Division (decisions 4–7):**
     - remainders are first met in its Unit 3, written "15 with 2 left over" + "3 × 15 + 2 = 47";
     - "remainder" is named once, never "R";
     - round-up and drop stories are left to Multiplicative Comparison.
   - **Multiplicative Comparison (decision 6):** numbers under 100, written "27 = 4 groups of 6 + 3 left over", "remainder" named once, no "R". It doesn't need Division today.
   - **Factors (decision 2):** says "not a multiple" without remainders ("between two multiples").
   - **Lead's suggestion:**
     - Order One-Digit Division before Multiplicative Comparison (add it to Multiplicative Comparison's needs).
     - Use ONE answer form everywhere: "☐ with ☐ left over", with the check line "☐ × ☐ + ☐ = ☐".
     - Multiplicative Comparison then only interprets remainders in stories.
     - Factors may say "left over" if it comes after Division; otherwise keep 2A.
2. **Lines vs Angles order.**
   - Both looks recommend Lines, Angles & Shape Classification first. That is today's `LAB_NEEDS` (`levelSubsections.ts:495-496`), and Lines Unit 1 already teaches ray, vertex and the three kinds of angle without degrees.
   - The MG8 level list (`levelSubsections.ts:263-277`) shows Angles first, so swap the display order if confirmed.
   - Both labs' option A colors match: the turning ray, arcs, square-corner marks and checker card are violet.
3. **`LAB_NEEDS` changes proposed** (lead edits after answers):
   - One-Digit Division += MG7 Multiplying Bigger Numbers.
   - Multiplicative Comparison += MG7 Multiplying Bigger Numbers (2-digit ×, "about right"), and += One-Digit Division if question 1 is accepted.
4. **Written steps (grades 3–5 rule).**
   - One-Digit Division: Share / Left / Break / Combine lines, with the same fading as Multiplying Bigger Numbers.
   - Multiplicative Comparison: Equation, Step 1, Step 2, Answer lines.
   - Factors: a factor-pair list with a ✓/✗ cell per line.
   - All three reuse `shared/components/StepLines.tsx`.
5. **Compare ways (a required Practice type) is proposed in four labs:**
   - Division: box vs share lines.
   - Multiplicative Comparison: one box first vs each kind first.
   - Factors: write the terms vs use the pattern.
   - Angles: turn the protractor vs subtract; subtract vs count up.

## Shared pieces to move before the builds (the MG7 way: only those with 2+ real users)
| Piece | From | Users |
|---|---|---|
| Blocks, place mat, the box (`blocksFrames`, `matFrames`, `BoxBoard`, `boxFrames`; the box gets an unknown-side mode) | `MG7/MultiplyByOneDigitLab` (`mbScenes.tsx`, `mbKit.tsx`) | MG7 Multiplying Bigger Numbers, One-Digit Division, (Factors' labeled box) |
| Arrays, turn it, times-as-many groups (`arrayScene`, `turnScene`, `timesAsManyScene`, `pairsScene`) | `MG7/MultiplicationFoundationsLab/diagrams/mfScenes.tsx` | MG7 Multiplication, Factors, Multiplicative Comparison |
| Plates / share scene (+ base-ten pieces and "break a ten"), write-the-equation step (`writeEq`, + "( )"), groups sentence "N = 10 groups of k + ☐ groups of k" | `MG7/DivisionAndWordProblemsLab` (`dwScenes.tsx`, `dwKit.tsx`) | MG7 Division, One-Digit Division, Multiplicative Comparison, Factors |
| "About right" rule (`isClose`, `isFar`, `farClaims`) → `shared/lib` | `MG7/MultiplyByOneDigitLab/mbLogic.ts` | MG7 Multiplying Bigger Numbers, Multiplicative Comparison |
| New: "☐ with ☐ left over" answer + a "fill groups, some left over" scene | new | One-Digit Division, Multiplicative Comparison |
| New: animated comparison bars (copies along a bar, extra piece, cut into equal parts) | new | Multiplicative Comparison (later MG9 Measurement, MM1 tape diagrams) |
| Geometry: ray with arrowheads, vertex dot, angle arc/wedge, right-angle mark (`GeoCornerMarks`), the corner checker on one angle (`GeoChecker`), a touch-safe drag handle | `shared/anim/GeoNodes.tsx` + both labs' `Geo.tsx` / `AngleFigure.tsx` | Lines, Angles |
| Protractor (move/turn handles) + `angleGeometry.ts` | `MG8/AnglesAndProtractorLab` | Angles (Lines' checker), later labs |
| Hundred chart (skip-count lighting, sieve) | MG1 `PlaceValueTo120Lab/diagrams/HundredChart.tsx` + Factors' `HundredGrid.tsx` | MG1, Factors |
| `StepLines`: optional ✓/✗ pick cell per line | `shared/components/StepLines.tsx` | Factors (additive) |
| New bracket board, checked a row at a time | new | One-Digit Division (MG9/MG11 later) |

## Found outside MG8 (not fixed)
- **The shared `ManualDivisionLadder` lets a student guess digits** (`shared/diagrams/DivisionLadder.tsx:233-240`). It confirms each digit as it is typed and never reports a wrong one, so a guessed solve earns stars. MG9 Two-Digit Division and MG11 decimal division use it too.
- **Angles & Protractor:** `touch-action:none` on the whole picture stops the page from scrolling on an iPad.

## Still needed before a build
For each lab, after Mr. Lee's answers: a `plan.md` + `vocabulary.md` under `_planning/Grade-4/{Lab}/` (One-Digit Division has none yet), then the shared moves above, then builds one at a time.
