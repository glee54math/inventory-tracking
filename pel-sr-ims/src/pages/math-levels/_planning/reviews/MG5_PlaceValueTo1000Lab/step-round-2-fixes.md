# MG5 Place Value to 1000: step round 2 fixes (2026-12-04)

Source: `step-round-2-merged.md` items 1–6 (details in `step-round-2-curriculum.md`, `step-round-2-english.md`).

## 1. Summary
**Fixed 6 of 6** (SC2-01, SE2-01 + SC2-03, SE2-02, SE2-03, SE2-04, SE2-05/-06/-07). Partly fixed 0, Needs decision 0, Not fixed 0.
No step was added or removed anywhere, so every Look-here and show-it index is unchanged (rechecked below).
Two calls were **[decided while away]** (SC2-01 and SE2-01), for Mr. Lee to check.

## 2. Items

| ID | Status | What changed | Where |
|---|---|---|---|
| SC2-01 [decided while away] | Fixed (option a) | `compareFrames` has a new optional `openSide` argument, used only in the Watch. The pair's sign step now says "512 is greater than 498. The open side faces 512." and "347 is less than 372. The open side faces 372." The step holds a little longer (3 beats instead of 2.4). Check show-its don't pass the argument, so they are unchanged. | `diagrams/MovingPictures.tsx:549-553, 596, 602`; `units/ComparingNumbers.tsx:72-74` |
| SE2-01 [decided while away] + SC2-03 | Fixed | Unit 3 step 5 caption → "Expanded form shows the parts." The Key Idea now says "Expanded form shows the parts: 253 = 200 + 50 + 3." (this replaces "253 = 200 + 50 + 3. 200 + 50 + 3 is expanded form."). `vocabulary.md` updated to match. | `MovingPictures.tsx:500`; `units/ReadingWritingNumbers.tsx:609-610`; `_planning/Grade-2/PlaceValueTo1000Lab/vocabulary.md:45` |
| SE2-02 | Fixed | The Check Q1 show line now ends "612 has more hundreds." and its twin's ends "704 has more hundreds." | `ComparingNumbers.tsx:114, 127` |
| SE2-03 | Fixed (option A) | The Q4 "421 ☐ 412" show-it now starts at the tens step (`from={AT.tens}`), like Q3. The picture and the line "2 tens. 1 ten. …" now start together. | `ComparingNumbers.tsx:285` |
| SE2-04 | Fixed | `LOOK.hundreds` → "Look here. Count the big squares in 512 and 498." | `ComparingNumbers.tsx:84` |
| SE2-05 | Fixed | Unit 3 `threeWaysWords` → "Look here. In 253, the words start with the hundreds." Unit 4 `LOOK.words` → "Look here. See how we say and write the first number." | `ReadingWritingNumbers.tsx:38`; `ComparingNumbers.tsx:87` |
| SE2-06 | Fixed | `LOOK.signs` → "Look here. Find the open side in 512 and 498." `LOOK.signsRead` → "Look here. Start with 347." | `ComparingNumbers.tsx:91-92` |
| SE2-07 | Fixed | `LOOK.trap` → "Look here. 498 has only 4 hundreds." | `ComparingNumbers.tsx:85` |

**Indexes, rechecked (no change in step counts):**
- **512/498** (5 steps)
  - `hundreds` 2 → "5 hundreds. 4 hundreds. Greater means bigger."
  - `trap` 4 → "498 has two nines…"
  - Step 3 is now the longer sign step.
- **347/372** (5 steps)
  - `tens` and `tensCount` 3 → "Look at the tens. 4 tens. 7 tens."
  - `tensSign` 4 → "347 is less than 372. The open side faces 372." This is a "<" line for Q3 "456 ☐ 465". That was already shown before this round; it uses different numbers.
- **Signs tab**
  - `faces` 1 → "The open side faces the greater number."
  - `read` 5 → "Read from left to right."
- **Q4 show-it on 421/412:** index 3 is the tens step, because the hundreds are the same.
- **Unit 3:** the `AT` indexes 1–5 on `threeWaysFrames` are unchanged.
- **Giveaways:** none of the new lines gives a Check answer. Q1's show line no longer says "greater". The Watch's "The open side faces 512/372" uses the Watch numbers, not the Check's.

## 3. Changed files
- `src/pages/math-levels/MG5/PlaceValueTo1000Lab/diagrams/MovingPictures.tsx` (lab only)
- `src/pages/math-levels/MG5/PlaceValueTo1000Lab/units/ComparingNumbers.tsx`
- `src/pages/math-levels/MG5/PlaceValueTo1000Lab/units/ReadingWritingNumbers.tsx`
- `src/pages/math-levels/_planning/Grade-2/PlaceValueTo1000Lab/vocabulary.md` (rows "expanded form" and "The open side faces…")

No shared files were touched.

## 4. New or rewritten student text
- Unit 3 Watch step 5 (253, 403, 340; also the 706/805 show-its): "Expanded form shows the parts."
- Unit 3 Key Idea: "Expanded form shows the parts: 253 = 200 + 50 + 3."
- Unit 3 Look here (Q4 words): "Look here. In 253, the words start with the hundreds."
- Unit 4 Watch sign steps: "512 is greater than 498. The open side faces 512." / "347 is less than 372. The open side faces 372."
- Unit 4 Q1 show lines: "Look at the hundreds first. 6 hundreds. 3 hundreds. 612 has more hundreds." / "… 2 hundreds. 7 hundreds. 704 has more hundreds."
- Unit 4 Look here lines:
  - "Look here. Count the big squares in 512 and 498."
  - "Look here. 498 has only 4 hundreds."
  - "Look here. See how we say and write the first number."
  - "Look here. Find the open side in 512 and 498."
  - "Look here. Start with 347."

## 5. Verification
- `npx tsc --noEmit -p tsconfig.app.json`: **pass**, 0 errors.
  - The first run showed 1 error in MG2 `BaseTenBlocks.tsx:1173`. That file is not mine (another agent's work in progress), and the error was gone on the second run.
- `npx eslint` on the 3 changed .tsx files: **pass**, 0 errors. The 20 warnings are the existing react-refresh warnings.
- `npx vite build`: **pass**. The only warning is the usual chunk-size one.
- `node scripts/english-check.cjs --grade 2` on the 3 files: **pass**, 130 strings, 0 flagged, 0% over 12 words.
- Generators: none changed. Only fixed captions and lines changed, so no brute-force run was needed.
- Screenshot `step-screenshots/sr2-watch-and-q4-show-1280.png`, from a harness at 1280 wide (the harness is deleted). It shows:
  - the 512/498 and 347/372 sign steps with the open-side line
  - 253 step 5 "Expanded form shows the parts."
  - the Q4 show-it, which now starts at "Look at the tens. 2 tens. 1 ten." and ends on "The open side faces 421." with 421 > 412

  Every line fits on one row.
- Not run: the iPad-size help-ladder walk with the voice log. The changes are text and a start index only.

## 6. Noticed, not fixed
- Unit 4 Now you try: "the first number" in the Look-here line depends on that row staying first. If Now you try is ever reordered, check this line again.
- The signs tab step 5 "The open side faces 372. It is greater." now repeats the pair's new 347 sign step. This is harmless, and the tab is usually reached through a Look here.
