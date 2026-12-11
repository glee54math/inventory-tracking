# Place value — strand notes

The place-value wording rules are in the English grade file, because they're about words:
`reference/english-for-math/grade-1.md` →
- "Count the hundreds" (count the pieces) vs "Count by 100s" (count by value).
  Sets up "How many tens are in 340?" (grade 3) and "count the fourths" in fractions.
- "Ten" the count vs "a ten" the stick: "10 ones make a new ten." Sets up regrouping in grades 2–3.

(Source: MG5 Place Value to 1000 and MG2 Unit 7, approved 2026-12-05.)

## Grade 3 (MG6 Place Value & Fluency, 2026-12-05; decided while Mr. Lee was away)
- **Same colors as MG5:** hundreds / tens / ones keep the MG5 colors (`shared/components/placeWords.tsx`).
- **Same words as MG2 / MG5:** "make a new ten / hundred", "break a ten / a hundred"; never carry,
  borrow or regroup. (Until MG7 Multiplying Bigger Numbers, which names "carry"; see below.)
- **Rounding shows both ways:** the first Watch example rounds down (63 → 60), then up, so
  "rounding means go up" never forms. "In the middle, we round up" is its own case.
- **Scope:** grades 3–5 (decimal rounding in grade 5 uses the same two-way picture).
- **Estimating after rounding is taught (MG7 Division E2-26, 2026-12-06; lead's call while Mr. Lee
  was away):** a later lab that estimates with "the nearest ten" either never draws a number in the
  middle (ending in 5), or uses MG6's words ("In the middle, we go up"). It never asks "Which ten is
  closer?" about a middle number. Reach: grade 3–4 estimates to check an answer. Scope: grades 3–5.
- **One closeness rule for "Is it about right?" (Mr. Lee added 2026-12-11, rule R1 from MG7
  Multiplying Bigger Numbers; grades 3–6, decimals too):**
  - A claim is "about right" when it is within 25% of the estimate (a quarter of it). A wrong claim
    is always more than 50% away (half of it). Nothing in between is ever asked.
  - Wrong claims fall above the estimate about half the time and usually have the answer's number
    of digits, so counting digits never decides the No.
  - Claims are positive numbers: a whole number in grades 3–5, a decimal in grade 6.
  - Right and wrong claims are each about half of the Yes/No draws.
  - **Helps later:** 4.OA.3 reasonableness (MG8), MG9 estimating multi-digit × and ÷, grade 5–6
    decimal estimates ("is 3.2 × 4.9 about 15?").
  - **Source:** MG7_MultiplyByOneDigitLab C1-08, C2-07, C3-01/E3-38; code `mbLogic.ts` `isClose` /
    `isFar` / `farClaims`.

## "Carry" is first named in MG7 Multiplying Bigger Numbers (Mr. Lee's decision, 2026-12-10; grade 3 up)
Every lab before it (MG2, MG5, MG6) says "make a new ten / hundred". MG7 Multiplying Bigger Numbers
names the move "carry" (it overrides the grade-3 "never carry" note above for that lab and later
ones). A carry can be more than 1: "20 ones make 2 tens. Carry the 2 tens." The carried number is
small and violet (the color of pieces that move), written over the next place on a stack; the
rewrite line says it in place words first ("21 ones = 2 tens + 1 one"). Earlier labs keep "make a
new ten"; the lab links the two ideas in its Look here and hints ("10 ones make 1 ten. That ten is
the carry.").
- **Helps later:** MG9 multi-digit multiplication (carries into hundreds and thousands, several
  carries in a row) and grade 4 standard adding past 1000, where "carry" is the usual word.
- **Grammar:** the place word agrees with its number everywhere, filled answers included: "1 one",
  "1 ten", "1 hundred", "The ten is the carry." See `english-for-math/grade-3.md`.
- **Source:** MG7_MultiplyByOneDigitLab plan (Mr. Lee 2026-12-10/11). Scope: grade 3 up.
