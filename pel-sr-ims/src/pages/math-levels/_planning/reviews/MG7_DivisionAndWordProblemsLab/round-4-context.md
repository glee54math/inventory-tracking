# MG7 Division & Word Problems — context for rounds 4–6 (2026-12-09)

Rounds 1–3 reviewed the 2026-12-06 build. Since then Mr. Lee looked at the lab and asked for
the changes below (2026-12-09). They are **his decisions**: review how well they are carried
out, but do not propose undoing them. Anything that would reverse one is a "Needs the user's
decision" item.

## Mr. Lee's decisions (2026-12-09)

1. **Unit 1 (What Division Means), Practice:** the student picks the division equation for the
   story ("30 ÷ 3 = ☐") BEFORE typing the answer (replaces the earlier "story first, equation
   second" order). "Make groups" asks what the blank counts (Yes / No) before the answer.
2. **Unit 2 (now "Division and Missing Numbers"), "Is it right?":** the claim is about the OTHER
   ÷ fact (after 14 ÷ 7 = 2: "Ella says 14 ÷ 2 = 7"), never the fact just typed. A wrong claim is
   finished by typing the right answer. "The same 3 numbers": no follow-up that repeats what a
   right Yes already said. General: no follow-up question may repeat what was just answered.
3. **Unit 4 (Find the Missing Number) merged into Unit 2** (Mr. Lee thought it repeated other
   units). Its "☐ × 4 = 12" kind was dropped (repeats Unit 2); missing number you divide by
   (24 ÷ ☐ = 6), missing total (☐ ÷ 3 = 5) and total first (20 = 4 × ☐) moved into Unit 2 with
   their Watch steps, 2 Check questions and Test questions. Unit ids kept (`unknownFactor`);
   `determiningUnknown` removed. The lab now has 4 units. Module Test: 25 = 5 + 8 + 6 + 6.
4. **Unit 3 (Division Facts):** a "fact you know" step never prints the ÷ next to its own ×
   question (a student typed 7 into "49 ÷ 7. Start with a fact you know. 5 × 7 = ☐"). The
   strategy is said in groups, with blanks at random places, the number of groups always a
   blank: "56 = 5 groups of 7 + ☐ groups of ☐ = ☐ groups of 7"; "27 = 10 groups of 3 − 1 group
   of 3 = ☐ groups of 3". Reason: composing/decomposing for 2-digit × 1-digit later
   (23 × 7 = 20 × 7 + 3 × 7). Practice, Check (one box at a time) and Test.
5. **Unit 5 (Two-Step Word Problems):**
   - The goal is that the student can WRITE the whole two-step equation ("3 × 5 − 9 = n"), not
     only solve step by step. Every two-step Practice kind has a "write one equation" step
     (numbers typed, signs tapped), including "Do you need another step?" when the answer is Yes.
     Check Q4 writes the whole equation in one go (shared `EquationCheck`); Q2/Q3 keep the
     one-sign-at-a-time build (he liked the breakdown for learning).
   - Strong help on writing the equation: the prompt says "Use the numbers from the story"; the
     hint (after a miss or "Show hint") writes the first number and sign in for the student
     ("3 ×", locked: shared `SentenceStep.hintFill`); writing step 1's worked-out answer (15
     instead of 3 × 5) gets its own reason.
   - The equation is written on ONE line (shared `SentenceStep.layout: "equation"`, sign blanks
     are a small 2 × 2 of sign buttons that fold to the picked sign).
   - Color coding: the blue, orange and red/green numbers in a story are all different numbers;
     "Share, then one more step" colors its second number too.
   - "Is it about right?" (estimation, rounding to the nearest ten) is REMOVED from the whole
     unit: "not the place to introduce estimation". Do not flag 3.OA.8's estimation part as
     missing; note it only as a known gap.
   - Use "altogether" / "in total" in step 1 ("How many shells are in the jars altogether?").
6. **Read-aloud (shared, all labs):** a capital letter A label is sent to the voice as "eigh"
   (the Windows voice said "ay" like "eye": "Story I"); a lone lowercase letter is said as its
   letter name ("Call it s" was read "Call its").

## Files changed on 2026-12-09

- Lab: `MG7/DivisionAndWordProblemsLab/units/*` (DeterminingUnknown*.tsx deleted), `dwLogic.ts`,
  `dwKit.tsx` (`fillIn`, `frameText`, `writeEq` layout + `hintFirst`), `diagrams/dwScenes.tsx`
  (estimate scene removed; Unit 3 captions), `MG7_DivisionAndWordProblemsLab.tsx`.
- Shared: `shared/tts/mathSpeech.ts`, `shared/engine/types.ts` (`layout`, `hintFill`,
  `withHintFill`), `shared/engine/StepProblem.tsx`, `shared/components/SignPick.tsx` (new),
  `shared/components/KCheck.tsx` (`EquationCheck`), `shared/styles/lab-base.css` (`.eq-build`,
  `.sign-pick`).
- Not yet seen in a browser by anyone: the one-line equation layout, the hint fill, EquationCheck.
  Please check these on screen (iPad sizes) as part of the review.
