# MG7 Multiplying Bigger Numbers: round 0 (build report)

Builder: general-purpose agent following `.claude/agents/math-lab-builder.md`, 2026-12-11.
Spec: `_planning/Grade-3/MultiplyByOneDigitLab/plan.md` + `mockup/answers.json` (1A–12A).
Status: built, not committed, no review rounds yet.

## Verification
- `tsc --noEmit -p tsconfig.app.json` and `vite build` are clean. ESLint: only the usual fast-refresh warnings.
- Answer-math script: every n from 11 to 2499 × every m from 2 to 9, full and joined lines. Every line's equation is true, the grammar is right, and Combine gives the right total. Each Practice problem maker ran 300 times. Unit Tests always have 10 different questions; the Module Test has 12. 0 errors.
- Browser at iPad size (820×1180, touch) and in dark mode (1366×1024): all 5 Checks completed; clean Practice in Units 1–4, including joined lines; a box-way miss shows the red box and hint; the Stage B lock and unlock work; Tests render; no console errors.
- 65 screenshots are in `screenshots/`.
- English self-check: 7 minor flags. "whole number" was changed to "write all of it." "in all" and the echo questions were kept on purpose.

## What each unit has
Every unit has a Watch (step-by-step moving pictures), a Check (stays open once passed; the Practice button glows), Practice with mistake types, a unit Test, and the full help ladder:
- 1st miss: hint + Look here.
- 2nd miss: Show me.
- Then "Try one like it" with new numbers.
- A miss before watching locks the Check and plays that Look here step.

1. **Break Apart Tens and Ones.**
   - Watch: two pictures side by side. 35 × 4 as blocks (adding → 4 groups → turn it → break apart → carry → combine), and the same rows as a rectangle that becomes an empty box.
   - Written-steps lines: all on screen from the start, every number typed, Check checks the current line.
   - Practice types: noCarry, carry, over100, box, mistake.
2. **Break Apart Bigger Numbers.**
   - Watch: 345 × 6 on the place mat with violet carry chips, paired with the 345 × 6 box. 305 × 4 is its own tab.
   - Written steps grow to 9 lines.
   - Practice types: noCarry3, twoCarries, over1000, zeroTens, box.
   - Compare ways with 126 × 4.
3. **Stack It.**
   - Stage A: the carry is written; side facts until 3 clean problems in a row.
   - Stage B: no carry boxes. It is locked with a note until every Stage A type has 2 clean problems. A miss brings the carries back.
   - All 7 types are required, so Stage A alone tops out at 3 stars.
   - Compare ways with 47 × 6.
   - The Test has an answer row only and includes one 4-digit question.
4. **In Your Head.**
   - A head cloud with side facts early, then the cloud only after 3 clean problems in a row.
   - The Test has one answer box per question.
5. **Stories and Is It About Right?**
   - Groups and rows stories; the question never prints the computation.
   - Rounding, estimating and "about right" claims.

**Tests:**
- Unit Tests: 10 questions, pass at 9.
- Module Test: 12 questions, pass at 11. It always has a 4-digit stacked question and shows the full written steps with every blank.

## Exact Check questions
- **Unit 1:**
  - 23 × 3 (written lines)
  - 47 × 3 (written lines)
  - 38 × 5, the box way (8, 40, 190)
  - "Ali says 26 × 4 = 84" → No → 10 → 104
- **Unit 2:**
  - 213 × 3 (written lines)
  - 362 × 5 (written lines)
  - 407 × 6 (written lines)
  - 245 × 4, the box way (800, 160, 20, 980)
- **Unit 3:**
  - 46 × 3, stacked with the carry
  - 287 × 4, stacked with the carry
  - "Is 406 × 5 = 2000 right?" → No → 3 → 2030
  - 1527 × 4 with no carry boxes
- **Unit 4:**
  - 23 × 4 with the head cloud
  - 58 × 6 (48, then 4, then 348)
  - 238 × 7 = 1666 with no help on screen
  - "Sam says 63 × 5 = 3015" → No → 315
- **Unit 5:**
  - 48 crayons × 6 boxes = 288
  - Ben's 168 → round to 50 → 300 → about right? No → 288

## Shared changes
All are additive and logged in SHARED_FIXES_LOG.md and MG7_COORDINATION.md.
- **Thousands pink #be185d:** tone "k" in `placeColors.ts`, `colorWords.tsx` (QK) and `lab-base.css`.
- **`placeWords.tsx`:** knows thousands. `Digits` 4-digit coloring is opt-in, so MG5's 1000 stays plain.
- **Engine:** a new step type `CellsStep` and `Problem.board`, in `types.ts`, `StepProblem.tsx` (exports `CellBox`) and `UnitTest.tsx`.
- **New `shared/components/StepLines.tsx`:** `LinesBoard` + `BoardCheck`.
- No existing lab imports the new pieces. MG5 Extending and MG7 Multiplication Foundations were opened after the change: no errors, no visible change.

## Other changes
- **`levelSubsections.ts`:**
  - The Nx1 Digit Multiplication entry is removed; its files are kept.
  - The comment example now names `MG6_TwoDigitVisualAddition`.
  - The new lab is last in MG7, with its LAB_NEEDS entry.
  - MG9 Multi-Digit Multiplication now needs it.
- **Glossary (2026-12-11):**
  - Updated: Place colors, Compare ways.
  - New: Written steps, Stage A / Stage B, Head cloud.
- **Docs:**
  - `vocabulary.md`
  - `VISUAL_COMPONENT_TODO.txt`
  - LAB_STATUS row (review Not started; Look here Pilot)

## Decisions beyond the plan
1. **Joined lines:** 3-digit problems go to 7 lines, not 6. Each Multiply + Add-the-carry pair joins into one line, the Rewrite lines stay, and every number is still typed.
2. **"A miss brings the full lines back":** the next problem goes back to full lines, not the problem in progress.
3. **Unit 2 Watch:** 345 × 6 on the mat is paired with the 345 × 6 box; 305 × 4 is a separate tab.
4. **Compare ways:** an optional "Compare ways" button in Explore, not a gate. Once opened, both ways are required, then pick a way and a reason.
5. **Stack carry boxes:** there is a box over every place. Students type 0 when there is no carry, and the hint says "Carry 0".
6. **Unit 4 fact order:** facts are written m × d ("6 × 8").
7. **Unit 5 Watch numbers:** 7 bags of 36 marbles, "Is 252 about right?".
8. **Box parts:** roughly equal widths, not drawn to scale.
9. **Mistake questions:** about 35% show a right claim.
10. **Unit 1 Test:** the "The tens are the carry" note stays violet (an exception to plain Tests).

## Files
- **New:**
  - `MG7/MG7_MultiplyByOneDigitLab.tsx`
  - `MG7/MG7_MultiplyByOneDigitLab_styles.css`
  - `MG7/MultiplyByOneDigitLab/` (units, Module Test, `diagrams/mbScenes.tsx`)
  - `shared/components/StepLines.tsx`
  - `_planning/Grade-3/MultiplyByOneDigitLab/vocabulary.md`
- **Modified:**
  - the shared files above
  - `utils/levelSubsections.ts`
  - `admin-glossary/glossaryData.ts`
  - `VISUAL_COMPONENT_TODO.txt`
  - LAB_STATUS.md, SHARED_FIXES_LOG.md, MG7_COORDINATION.md
