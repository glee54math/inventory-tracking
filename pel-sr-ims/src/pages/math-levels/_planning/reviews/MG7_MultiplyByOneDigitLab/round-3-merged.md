# MG7 Multiplying Bigger Numbers: round 3 merged fix list (final round)

Sources: `round-3-curriculum.md` (C3-xx) and `round-3-english.md` (E3-xx). Counts after merging: Blocker 0 · Major 1 · Minor 7 · Polish 6 · Ask user 0.

## Major
| # | Finding | Source | Fix |
|---|---|---|---|
| M1 | About 21% of Ben's wrong "about right" claims are negative (e.g. "64 × 9 = -24"). The voice drops the minus sign, and grade 3 has no negative numbers. This affects about 10% of Unit 5 Practice draws, 21% of Unit 5 Test sittings and 10% of Module Test sittings. | C3-01 + E3-38 | `farClaims` in `mbLogic.ts:277-280`: require claims to be positive whole numbers (`c > 0`, and the digit count measured without a sign). Then re-measure the above/below balance (C2-07) and the 50% right split. |

## Minor
- **C3-02:** the wrong-tap replay picture on Yes/No questions ends on the next box's answer.
  - Unit 1 ends on "6 ones × 4 = 24 ones".
  - Unit 4 ends on "Write 2. Keep 1".
  - Fix: stop the replay before any number the next box asks for.
- **C3-03:** Unit 4's Show me for the ones fact plays on to "Keep 1". Add a frame that shows only the product and stop there.
- **C3-04:** Unit 1 right claims with matching digits (22, 33 and so on) repeat a fact. Add `o !== t` to the `mistake` draw.
- **C3-05:** the empty leading box in Stage B and Test answer rows takes the cursor, and it accepts more than one digit.
  - Limit each digit box to 1 character.
  - Make sure the cursor starts in the first box that needs an answer (the ones box, or the next box, the way the row is typed).
  - The leading box can still be typed in.
- **C3-06:** the leading box gets a green or red border after a miss, which tells the answer's size. When it is correctly blank, don't mark it (neutral border).
- **E3-39:** Unit 5's right-claim step 4: "Check the last digit. Multiply the ones: 2 × 8 = ☐" and "Ben's answer also ends in 6."
- **E3-40:** a written line's step name is printed and read aloud twice. The voice should read only the line, and the name should show once (`StepLines.tsx:77`, `:248-249`, `StepProblem.tsx:501`).

## Polish
- **E3-41:** add a pause/period before the note that follows a line.
- **E3-42:** the Stage A stack and head Show me card says the move twice and ends "The answer is 2, carry 4." Show the move once and give the full answer. A Rewrite line's card should read the line before its note.
- **E3-43:** "Right! Sam wrote the parts side by side."
- **E3-44:** "Do not write the carries. Keep them in your head." (instead of "No carry boxes now")
- **C3-07:** note in `plan.md` that star 4 in Unit 3 comes from Stage B or Compare ways.

## Rule proposals (for Stage 6)
- Generated claims are positive whole numbers (C3 + E3).
- Replays and Show me stop before the next box's answer (C3).
- A board line's step name is read once (E3).
