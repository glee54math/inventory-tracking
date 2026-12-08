# MG7 Quadrilaterals & Equal Parts: round 2 merged fix list (2026-12-06)

- **Inputs:** `round-2-curriculum.md` (0 Blocker, 4 Major, 5 Minor, 1 Polish), `round-2-english.md` (0 Blocker, 1 Major, 6 Minor, 5 Polish), `round-1-merged.md`, `round-1-fixes.md`, `decisions-2026-12-06.md`.
- **Mr. Lee is away.** No Ask user items. Items that needed a decision are marked **Lead's call (Mr. Lee away)**; each is easy to undo.
- **Merge rule:** the curriculum checker decides *what* the student is shown or told; the English checker decides *how it is worded*. Duplicates keep both IDs.
- **Not-fixed-twice check:** no round 1 Fix item is "Not fixed". C1-10b / C1-10c were "partly fixed" and continue as C2-08 (a second, different change, not the same try again).
- **Result:** 22 findings → **17 items, all Fix** (2 of them Lead's calls). 0 Skip. 0 Ask user.

## Lead's calls (Mr. Lee away)

| Item | Call | Undo |
|---|---|---|
| **C2-03 + E2-32** (+ C2-04) "must have … 0 square corners" | **E2-32 Option A, tied to the deciding fact.** Every "Every one?" follow-up asks a positive count of the fact that decides its Yes / No. No follow-up's answer is a 0 "must have". The long-rectangle follow-up uses C2-04's wording (no number in the prompt). The Yes / No spread stays 40–60% (the 4 Yes and 4 No items are unchanged). `vocabulary.md`'s "must have" row is corrected to where it is really taught (the "Every one?" follow-ups and fact lines, not Check Q4). | The `EVERY` lists in `AttributesOfQuadrilaterals.tsx` and `AttributesOfQuadrilateralsTest.tsx`. |
| **C2-05** slash fractions in captions | Fix in this lab: write caption fractions stacked (the same `Frac` the pictures use). **Do not change** `shared/anim/StepFramePlayer.tsx`. The fixer greps other labs' captions for slash fractions and lists them as a shared item for the lead. | Captions in `scenes3.tsx`. |

The new "Every one?" list (Practice and Test use the same items):

| Yes / No question | Answer | Follow-up | Answer | Fact line |
|---|---|---|---|---|
| Is every square a rectangle? | Yes | How many square corners does every square have? | 4 | Every square has 4 square corners. |
| Is every square a rhombus? | Yes | How many sides of a rhombus must be the same length? | 4 | A rhombus must have 4 same-length sides. |
| Is every rectangle a quadrilateral? | Yes | How many sides does every rectangle have? | 4 | Every rectangle has 4 sides. |
| Is every rhombus a quadrilateral? | Yes | How many sides must a quadrilateral have? | 4 | A quadrilateral must have 4 sides. |
| Is every rhombus a rectangle? | No | How many square corners must a rectangle have? | 4 | A rectangle must have 4 square corners. |
| Is every rhombus a square? | No | How many square corners must a square have? | 4 | A square must have 4 square corners. |
| Is every quadrilateral a rectangle? | No | How many square corners must a rectangle have? | 4 | A rectangle must have 4 square corners. |
| Is every rectangle a square? | No | How many sides of a long rectangle are short? | 2 | A long rectangle has 2 long sides and 2 short sides. |

Known cost of this call (for Mr. Lee): the follow-up answer is 4 in 7 of 8 items. Every deciding fact in 3.G.1 is a "4" (4 sides, 4 square corners, 4 same-length sides), so a positive count tied to it is almost always 4. The follow-up now checks the fact, not a count to discover. Option B (keep a 0, teach "does not need" in the Watch first) is the alternative if he wants a spread.

## Fix list

Order for the fixer: lab-local shared pieces (`qp.tsx`, `scenes1-3.tsx`, `tools.tsx`, `testKit.ts`), then Unit 1, 2, 3 (Practice, Check, Test), then the Module Test, the stylesheet, `vocabulary.md`.

### Majors

| ID | Decision | Change |
|---|---|---|
| **C2-01 + E2-33** | Fix | "Every one?" Yes / No steps get their own picture (`qLook`, `qOrder`): a shape of the first kind checked with the second kind's must-have. square→rectangle: square, checker ✓✓✓✓; square→rhombus: square, strip ✓✓✓✓; rectangle→quadrilateral: rectangle, sides lit; rhombus→quadrilateral: rhombus, sides lit; rhombus→rectangle and rhombus→square: rhombus, checker ✗; quadrilateral→rectangle: lopsided, checker ✗; rectangle→square: long rectangle, strip ✗. The follow-up keeps its own picture (now matched to the new follow-ups). The Yes / No Show me says E2-33's `why` line instead of "has what … must have". Lines 3 and 4 are reworded so no Show me states its follow-up's count (lead, from E2-33's own note): "Count the sides of this rectangle. A quadrilateral needs the same number." / "… of this rhombus …". The others as E2-33 wrote them. Re-check: no Yes picture shows a ✗, no No picture shows only ✓. |
| **C2-02 + E2-41** | Fix | `tint` caption for parts that are not equal: "Count each part. The orange part has a different number of squares." (one orange part) / "… The orange parts have a different number of squares." (more than one). |
| **C2-03 + E2-32 + C2-04** | Lead's call | See above. Practice, U1 Test and (through `everyQuestion`) the Module Test. Fix `vocabulary.md`. |
| **C2-05** | Lead's call | Stack the fractions in `scenes3.tsx` captions and work lines: "Each part is ¹⁄ₙ of the area.", "This blue part is ¹⁄ₙ of a shape.", "1 part of 4 equal parts is ¼ of the area.", work line "¼ = 1 fourth", "¼ is a unit fraction…", "Each part is ½ of the area.", and the "not equal parts" fallback (no "1/n parts" text). Check the Watch tab label and Look-here label "Work back from 1/4" in the real shell; if they show a slash, write them without a fraction ("Work back from 1 fourth"). Screenshot Watch "Cut into 4 equal parts", last step, in the real shell. |

### Minors

| ID | Decision | Change |
|---|---|---|
| **C2-06** | Fix | "Is it equal?" count-step hint frame: no other part's count. Number the blue squares up to the end of its first row (at most one less than the blue count) and let the student finish: "Count the blue squares, row by row. Keep counting." |
| **C2-07** | Fix | Test rings question (U1 Q6, Module Q5): the shape is shown alone, large, with its marks, beside the rings (no small shape waiting above them). |
| **C2-08** | Fix | Spreads: gallery odd pool picks by square-corner count (0 / 1 / 2 about a third each) and gains two 1-square-corner shapes; Practice rings pool gets a 1-square-corner shape and a second rhombus (4 ≤ about 35%); "Name the part" and U3 Test Q8: add odd wholes in 3, 4 and 6 parts, fewer 2-part draws; Test rings slot picks the ring first (25% each); Test Yes / No slots: with an odd number of slots, the extra Yes or No is drawn (so each slot is Yes 50% over sittings, and a sitting stays 40–60%); U2 Test Q8 can be an upright square, Q10 a turned look-alike (none of the 3 kinds). |
| **C2-10** | Fix | Count step's hint ("How many square corners does it have?"): a new frame with the checker on every corner, ✓ / ✗, no number: "The corner checker is on each corner. Count where it fits." Yes / No steps keep `cornersDo`. |
| **E2-34** | Fix | `scenes1.tsx` Watch "A square is both": "This shape has no square corners. Its sides are not all the same length. It goes in the Quadrilaterals ring only." `tools.tsx` RingSort: "It has 4 sides. It goes inside the Quadrilaterals ring." |
| **E2-35** | Fix | `LOOK.changeSides.say` → "Look here. Lay the side strip on the next side." |
| **E2-36** | Fix | Every Test explain "`${k} square corners.`" → singular for 1 (U1 Test, U2 Test; the Module Test uses them). |
| **E2-37** | Fix | "The whole rectangle has 9 squares." (Check Q4 show-it and praise), Watch work back "{n} parts. The whole rectangle has {total} squares.", Practice work back wrap-up "The whole rectangle has …". |
| **E2-38** | Fix | "9 and 7. Not the same area. Count the squares. Do not just look." |

### Polish (small and safe: Fix)

| ID | Decision | Change |
|---|---|---|
| **C2-09** | Fix (verify first) | Confirm in the real shell (the lab component inside `StudentProvider`, with its stylesheet). If the Test picture sits left, center it in this lab's stylesheet only: `.qp-lab .test-question .problem-visual { justify-items: center; }` (or the selector the real DOM uses). Not `lab-base.css`. |
| **E2-39** | Fix | "Square corners? Same-length sides? Both? Or none?" |
| **E2-40** | Fix | "Count the squares in each part. Does each part have the same number?" |
| **E2-42** | Fix | Practice work back Show me: "Make {n} parts like the blue one: {counts}."; Look here: "Look here. Make parts like the blue one. Count on."; Check Q4 show-it: "Watch: make 3 parts like the blue one: 3, 6, 9. The whole rectangle has 9 squares." The Watch caption keeps "Lay copies next to it". |
| **E2-43** | Fix | Unit 2 goal: "Draw a quadrilateral that is not a square, a rectangle or a rhombus." |

## Notes for the lead (not fixes)

- **Shared Test engine change** (Multiplication's part-1 lock, `UnitTest.tsx`): works here, removes no giveaway; a mis-tapped Yes / No can't be taken back. All-labs note from the curriculum checker; no action in this lab.
- **Shared item to report:** whether other labs' step-player captions print slash fractions (C2-05). The fixer lists them.

## Proposed rule and guideline changes (wait for Stage 6)

From `round-2-curriculum.md` §7 (source: MG7 Quadrilaterals round 2):
1. (all grades) A Yes / No step's help picture is about that question, not its follow-up; it never shows a ✗ for a Yes or only ✓ for a No.
2. (grades 2–5, shape categories) Never ask how many of an attribute a category "must have" when the answer is 0.
3. (all grades) A caption comparing parts never says "fewer" / "not as many" unless every draw's other part is smaller; use "a different number".
4. (all grades with fractions) Step-player captions and work lines are not stacked by `<StackedFractions>`; write fractions with `Frac` / `StackedNumber` or wrap in `MathText`; the brute force greps scenes for `/{` and digit/digit.

From `round-2-english.md` §6:
5. `math-language-traps.md` §5: "must have / needs + a count of 0" asks about a rule; ask with a positive count or teach "does not need" first (grades 2–5).
6. `checklist.md` → Generated sentences: Test `explain` templates need the same singular / plural care as Practice (all grades).
