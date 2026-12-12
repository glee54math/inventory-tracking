# MG8 Dividing Bigger Numbers: round 4 review fixes (2026-12-12)

Fixer: math-lab-fixer. Source: `round-4-review-merged.md` (details in `round-4-curriculum.md` and `round-4-english.md`). Nothing is committed.

## 1. Summary

All 12 items are **Fixed**: C4-01 to C4-07, E4-01 to E4-05, and the English "outside" note. 0 Partly fixed, 0 Needs decision. One shared file changed: `shared/components/StepLines.tsx` (`BoardCheck`, C4-04). The ladder (`DivisionLadder.tsx`) did not need any change, so MG9 and MG11 are untouched. The open question for Mr. Lee (should the Unit 1–4 Tests be answer boxes only?) was not touched.

## 2. Items

Paths are under `src/pages/math-levels/MG8/OneDigitDivisionLab/` unless a path says otherwise.

| ID | Status | Change | Where |
|---|---|---|---|
| C4-01 | Fixed | A top box's Show me never says the product: "8 × 6 fits in 48. 8 × 7 is too many. Write 6 on top." (the same at 0: "1 is less than 4. Write 0 on top."). Also changed in the unused `bracketStages`. | `ddKit.tsx` `ladderStages` (q `show`), `bracketStages` |
| C4-03 + E4-03 | Fixed | When the place is too small to share (cur < d), the hint is "1 ten for 4 groups. Can every group get 1 ten?" / "0 ones for 7 groups. Can every group get 1 one?". It matches the Look here's "is not enough for 4 groups". Other top boxes keep the times-fact hint. | `ddKit.tsx` `ladderStages`, `bracketStages` (q `hint`) |
| C4-02 | Fixed | A miss on the last subtraction box: if the student typed the number they had, "Subtract what you used: 9 − 8."; if the answer is d or more, "9 is not less than 8. Subtract again." It no longer says "Check the number on top." | `ddKit.tsx` `ladderStages`, `bracketStages` (r `diagnose`) |
| English "outside" note | Fixed | The R box's miss picture no longer shows "313 ÷ 7 = 44 R 5". The last subtraction frame's caption is now the subtraction ("33 − 28 = 5"), and the R box's miss rings the last number at the bottom. The answer line shows only on the answer frame (the R box's Show me). The Watch's R Look here (2,346 ÷ 5) now starts at the last subtraction, where the remainder comes from. | `diagrams/ddScenes.tsx` `bracketFrames` (last-cycle `cap`); `units/ShortWay.tsx` `bracketPlans`, Watch `b2345` |
| C4-04 (shared) | Fixed | `BoardCheck`: after a right step, the cursor goes to the next step's first box, or to the rightmost box for an answer row typed right to left. This uses `preventScroll`, the same rule as Practice. The line and its Check are then scrolled into view (`nearest`). Logged in `SHARED_FIXES_LOG.md`. | `shared/components/StepLines.tsx` (`BoardCheck`, new effect) |
| C4-05 | Fixed (option b) | In Unit 5 Practice and the Check, the Check card sits beside the box being filled, level with its row. On a screen too narrow for both, it wraps under the bracket (744 px portrait). The step names may now take 2 lines (max 160 px) so the card fits beside them. At 1180×500 and 820×780 the box and Check were on screen together at every step, including after a miss. | `ddKit.tsx` `LadderBracket` (`dd-ladder-split`, measured `sideTop`); `MG8_OneDigitDivisionLab_styles.css` |
| C4-06 | Fixed (a + lab-level b) | (a) Each top box now has a hint frame: "31 tens ÷ 7 = ?" with the number being shared ringed. The digit on top is not drawn yet. Every miss ring now points at something drawn: q rings the number being shared, p rings the digit on top and the divisor, r rings the number and the product under it, R rings the last number at the bottom. A brute-force check found 0 empty rings. (b) The help picture of a ladder problem now sits under the work (CSS `order`, this lab only), so a first miss never pushes the bracket down. The engine's scroll to the card (now beside the box) keeps the box in view. I made no engine change. | `diagrams/ddScenes.tsx` (`hints` option, `at.hint`, `at.curIds`); `units/ShortWay.tsx` (`bracketPlans`, `{ hints: true }`); lab CSS |
| C4-07 | Fixed | The `shareLines` doc comment no longer gives "24 R 0" or "0 left over" as examples. | `ddKit.tsx:137` |
| E4-01 | Fixed | Every left-over blank says LEFT_SAY ("Fill in every blank. Nothing left over? Type 0."). `REM_SAY` ("a remainder of 0") is removed. Plan and vocabulary are updated. | `ddKit.tsx` (`factLines`, `shareLines`, `bracketStages`) |
| E4-02 | Fixed | The Test prompt is now "313 ÷ 7. Write the answer on top of the bracket and the remainder after R." / "420 ÷ 7. Write the answer on top of the bracket." (Unit 5 Test and Module Test). The plan is updated. | `ddTest.tsx` `bracketQ` |
| E4-04 | Fixed | "Fill in one blank at a time." (Stage A story and Check prompt). | `units/ShortWay.tsx` |
| E4-05 | Fixed | Number line at 0: "Nothing is left over. 45 ÷ 5 = 9." Bags at 0: "Nothing is left. Every sticker is in a bag." | `diagrams/ddScenes.tsx` (`jumpsFrames`, `bagsFrames`) |

## 3. Changed files

- **Shared:** `src/pages/math-levels/shared/components/StepLines.tsx` (`BoardCheck` focus and scroll). It affects every board Check: MG7 Multiplying Bigger Numbers (I checked it in the browser), MG8 Multiplicative Comparison (not opened; that lab is being edited by another agent), and this lab (Units 1–3 lines Checks and the Unit 5 Check).
- **Lab:** `ddKit.tsx`, `ddTest.tsx`, `units/ShortWay.tsx`, `diagrams/ddScenes.tsx`, `src/pages/math-levels/MG8/MG8_OneDigitDivisionLab_styles.css`.
- **Planning:** `_planning/Grade-4/OneDigitDivisionLab/plan.md` (blank message, Test prompt), `vocabulary.md` (blank message), `_planning/reviews/SHARED_FIXES_LOG.md`.
- **Not changed:** `shared/diagrams/DivisionLadder.tsx`, the shell, and the engine.

## 4. New or rewritten student text

- Top box Show me: "8 × 6 fits in 48. 8 × 7 is too many. Write 6 on top." (Check: "Watch: …").
- Top box hint (place too small): "1 ten for 4 groups. Can every group get 1 ten?" · "0 ones for 7 groups. Can every group get 1 one?"
- Last subtraction miss: "Subtract what you used: 9 − 8." · "9 is not less than 8. Subtract again."
- Hint frame caption (picture): "31 tens ÷ 7 = ?" · frame text "Share 31 tens into 7 groups."
- Last subtraction frame caption (picture): "33 − 28 = 5" (was the answer line).
- Blank message: "Fill in every blank. Nothing left over? Type 0." (all left-over blanks)
- Test: "313 ÷ 7. Write the answer on top of the bracket and the remainder after R." · "420 ÷ 7. Write the answer on top of the bracket."
- "313 ÷ 7 the short way. Fill in one blank at a time."
- "Nothing is left over. 45 ÷ 5 = 9." · "Nothing is left. Every sticker is in a bag."

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | clean |
| eslint (the 4 lab files + StepLines.tsx) | 0 errors (42 old react-refresh warnings) |
| `npx vite build` | built, 3,857 modules, no errors or new warnings |
| `english-check --grade 4` (ddKit, ddTest, ShortWay, ddScenes) | 300 strings, 0% over the limit. Flags are the accepted "left over" / passive ones; no new line is flagged. |
| Test imports | unchanged (Tests import only ddTest / ddLogic / mbKit) |
| Brute force (bundled real files) | Every n 10–9,999 × d 2–9 (79,900 pairs): Show me never says "= product", and each "fits in / too many" claim is true. The zero hint is grammatical every time (1 ten / 0 ones). The last-subtraction messages never say "number on top". Every miss ring outlines a drawn piece. A q miss never draws its digit. The R miss never shows "n ÷ d = q". (27 regex hits were false positives where the remainder equals the quotient, e.g. "10 − 8 = 2" for 10 ÷ 4; that line is the subtraction, not the answer.) Practice: 140,000 Unit 5 draws + 20,000 Zoe claims: 0 "R 0" / "remainder of 0" / "Use the bracket". Every Unit 1–3 left-over blank says LEFT_SAY. Tests: 10,000 Unit 5 Tests, 10,000 Module Tests, 2,000 of each other Unit Test: 0 repeats, 0 R-0 text, 0 R boxes with answer 0, and every bracket prompt matches the new form. |
| Browser (temporary harness against the dev server, real StepProblem / BoardCheck / lab CSS; removed) | Unit 5 Practice 313 ÷ 7 at 1180×500, 1180×820, 820×780, 820×1180, 744×1133, 1133×744, 1366×1024: box and Check on screen together on every step and after each miss. The cursor is in the next box after every right step. No sideways scroll. Stage B 2,508 ÷ 6 at 1180×500: the same on all 9 steps. Check 84 ÷ 3: the cursor moved on 5 of 5 steps. MG7 Multiplying Bigger Numbers Check 23 × 3: the cursor moved to the next line 5 of 5, with the line and Check in view. No page errors. |

Screenshots are in `screenshots/round-4-review-fixes/` (I looked at each one):
- First miss on the top box: `u5-820x780-first-miss-top-box.png`, `u5-1180x500-first-miss-top-box.png` (the card is beside the box; the ringed "31 tens ÷ 7 = ?" picture is under the work); asking screens `u5-820x780-ask.png`, `u5-1180x500-ask.png`.
- `u5-1180x500-second-top-box-miss.png`, `u5-820x780-last-subtract-miss.png`, `u5-1180x500-full-R-box-miss-picture.png` (R miss: the picture shows "33 − 28 = 5" with the 5 ringed, no answer line).
- `u5-489div8-top-box-show-me.png` (C4-01 words), `u5-489div8-last-subtract-used-message.png` (C4-02), `u5-440div4-zero-on-top-hint.png` (C4-03), `u5-440div4-tens-box-miss.png`.
- Stage B 4-digit at 1180×500: `u5-stageB-1180x500-ask.png`, `-step4.png`, `-miss-names-back.png`.
- Check: `u5-check-1180x500-focus-moved-step3.png`, `u5-check-1180x500-miss.png`; MG7: `mg7-check-820x1180-focus-moved-line3.png`.

## 6. Noticed, not fixed

- The **Check** (`BoardCheck`, shared) still draws its help picture above the board. At 1180×500, after a miss, the picture is above the screen (the card and box are in view). Moving it would be a shared engine change to every board Check.
- Show me on a one-frame ladder step holds "Got it" for about 15 s at Slow pace (`showMeHoldMs` from the frame's beats). This was the same before this round.
- The Unit 1–4 Tests still show full work lines (open question for Mr. Lee, unchanged).
- The rule sentences the reviewers proposed (board Check cursor, Show me never names the next product, board help is seen, blank-message wording, "Use the bracket") are left for the lead.
