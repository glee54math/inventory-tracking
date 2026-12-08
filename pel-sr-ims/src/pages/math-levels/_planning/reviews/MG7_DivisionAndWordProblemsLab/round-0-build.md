# MG7 Division & Word Problems: round 0 build (2026-12-06)

Builder: rebuilt all 5 units from the approved mockup (`mockup/`) with Mr. Lee's answers
(decisions 1A–14A and the Unit 5 note). Unit ids, `MODULE_ID` and the lab's place in
`levelSubsections.ts` are unchanged (saved progress keeps working). Not committed.

Click path: All Levels → MG7 → Division & Word Problems → a unit in the left rail.

## What was built, by unit

Every unit: a moving Watch (shared step player, a side-by-side pair, only one side moves at a
time; tabs only for a different idea), Watch first + "Show me the picture", every step spoken,
a KCheck Check for Understanding (one question at a time, Look here on the 1st miss, Show me on
the 2nd, a right answer replays its show-it a little faster), 4 Practice kinds (each a required
bucket), a 10-question Test (pass 9) and 5 questions in the Module Test. Practice draws words
first half the time (the picture comes in with help), as on the Tests. Colors (11A): groups /
rows blue, in each orange, total violet, taken red (with a red slash), added green, the unknown
a dashed grey "?" (read aloud "what number"). No grade references. No remainders, never ÷ 0.

### Unit 1 — What Division Means (3.OA.2) — `units/WhatDivisionMeans.tsx`
- Watch pair: "Share equally: 12 cookies on 3 plates" (one round gives 1 to each plate; the rounds
  skip count 3, 6, 9, 12; count one plate; then "We write 12 ÷ 3 = 4. We say 12 divided by 3.")
  and "Make groups of 3: 12 cookies" (fill a plate, then the next: 3, 6, 9, 12; count the plates;
  "Here 4 is the plates."). Tab: "Chairs in rows: 35 chairs" (rows of 5, then the other way).
- Now you try (10A), `diagrams/NowYouTry.tsx`: 21 stickers; "Share 21 stickers into 3 bags" or
  "Put 3 stickers in each bag"; tap the pile or "Move 1 sticker"; then one typed question (7).
- Check:
  1. "20 apples, 4 baskets. One round gives 1 to each basket. How many apples does one round
     use?" → 4; then "Skip count the rounds by 4s: 4, 8, 12, 16, 20. How many apples are in each
     basket?" → 5.
  2. "18 cookies. Put 6 on each plate. How many plates?" → 3; "Is 3 the number of cookies on each
     plate?" → No ("Right! 3 is the plates."); "How many cookies are on each plate?" → 6.
  3. "Story A: 15 stickers. Share them equally into 3 bags. How many in each bag?" → 5; "Story B:
     15 stickers. Put 3 in each bag. How many bags?" → 5; "Both answers are 5. In Story B, what
     does 5 count?" → the bags.
  4. "24 chairs. 6 in each row. How many rows?" → 4; "We write it 24 ÷ ☐ = 4. What goes in the
     box?" → 6.
- Practice: Share equally (typed, then "Which one tells the story?"), Make groups (typed, Yes / No
  "Is G the number of …?" with the answer varied, then the other ÷ fact), Rows (typed, then the
  equation), Two stories (A and B typed, then what the answer counts, A or B asked at random).

### Unit 2 — Division and Missing Factors (3.OA.6) — `units/UnknownFactor.tsx`
- Watch pair (2A): "32 ÷ 8: what times 8 is 32?" (the same rows picture; "32 ÷ 8 = ?" turns into
  "? × 8 = 32"; rows of 8 skip count to 32; count the rows) and "One picture, four facts" (3 rows of
  7: rows, columns, share, groups; the small triangle only as the last-step summary).
- Check:
  1. "30 ÷ 6. Think: ☐ × 6 = 30. Skip count by 6s. How many 6s?" → 5; "The other way: 30 ÷ 5 = ☐"
     → 6.
  2. "28 ÷ 4 = ☐" → 7; "Sam says 28 ÷ 4 = 6. Is he right?" → No; "Check Sam's answer: 6 × 4 = ☐"
     → 24.
  3. "Which one helps with 45 ÷ 5?" → ☐ × 5 = 45 (not 45 × 5 = ☐, 5 + ☐ = 45); "☐ × 5 = 45. What
     goes in the box?" → 9.
  4. "6 × 8 = 48. Does that tell you 48 ÷ 6 = 8?" → Yes; "48 ÷ 8 = ☐" → 6.
- Practice: Think of a × fact (typed, then the other way), Is it right? (typed, Yes / No about
  someone's answer, right half the time, then the × check), Which × fact helps? (the box first or
  second, varied), The same 3 numbers (Yes / No, then both ÷ facts).
- 5A: no square-fact count question anywhere (the old `squareFactCountQuestion` is gone).

### Unit 3 — Division Facts (3.OA.7) — `units/FactFluency.tsx`
- requiresIntro + reintroEverySolved 20 (7). Strategy first in Check, Practice and Test: think of
  the × fact, then start from a fact you know (`dwLogic.divPlan` / `divParts`).
- Watch pair: "56 ÷ 7: 5 rows and count on" (5 × 7 = 35, count on 42, 49, 56: 5 + 3 = 8 rows)
  and "6 ÷ 1 and 0 ÷ 4" (6A: all in 1 plate; nothing to share). Tabs: "27 ÷ 3: 10 rows take away
  1" and "24 ÷ 4, then 28 ÷ 4" (one more row is one more).
- "Quotient" is said once, in the Key Idea ("The answer to a division is called the quotient.");
  never asked (3A).
- Check:
  1. "63 ÷ 9. Start with 5 × 9 = 45. Count on by 9s: 54, 63. How many more 9s?" → 2; "5 rows and 2
     more rows. So 63 ÷ 9 = ☐" → 7.
  2. "8 ÷ 1 = ☐" → 8; "0 ÷ 8 = ☐" → 0.
  3. "42 ÷ 6 = ☐" → 7; "Ana says 48 ÷ 6 = 7 too. Is she right?" → No; "48 ÷ 6 = ☐" → 8.
  4. "36 ÷ 4. Think: ☐ × 4 = 36. What goes in the box?" → 9; "The other way: 36 ÷ 9 = ☐" → 4.
- Practice (13A, facts to 10 × 10): ÷ 1, 2, 5 and 10, and 0; Skip count; 5 rows and more; 10 rows
  take away 1; Same number of rows (square facts kept, 5A); One more row (Yes / No about a close
  fact, right half the time). Each ends with the other ÷ fact or a × check.
- ÷ Fact Warm-up (7): `<FactWarmup op="÷">` at the top of Practice in Units 3, 4 and 5 once the
  Division Facts Check is passed; offered once per Practice visit; 10 timed facts, "3, 2, 1, Go!",
  no stars; logged as mode "warmup" (the admin Fact Warm-up Report already reads Division for ÷).
  The pool grows with the buckets met (÷ 0/1/2/5/10 first; 3s and 4s; 6s–8s; 9s; squares).

### Unit 4 — Find the Missing Number (3.OA.4) — `units/DeterminingUnknown.tsx`
- Watch pair: "? × 4 = 12" (fill groups of 4, count them) and "24 ÷ ? = 6" (fill groups of 6,
  count them). Tabs: "20 = 4 × ?" (the total comes first: 4 groups of ?; share 20 into 4) and
  "? ÷ 3 = 5" (the total is missing: multiply).
- Key Idea uses 12 and 3 only (look bug fixed: it no longer prints a Check answer).
- Check:
  1. "☐ × 5 = 35. What goes in the box?" → 7; "Which one asks the same thing?" → 35 ÷ 5 = ☐ (not
     35 × 5 = ☐, 35 − 5 = ☐).
  2. "18 = 3 × ☐. Is the missing number 18?" → No ("Right! 18 is the total."); "18 = 3 × ☐. What
     goes in the box?" → 6.
  3. "28 ÷ ☐ = 4. Put 4 in each group. Skip count by 4s to 28. How many groups?" → 7; "Which fact
     checks it?" → 7 × 4 = 28 (not 7 + 4 = 28, 28 × 4 = 7).
  4. "☐ ÷ 6 = 5. 6 groups, 5 in each. How many in all?" → 30 (11: "You added. 6 groups of 5.");
     "Check it: 30 ÷ 6 = ☐" → 5.
- Practice: How many groups? (×) (box first, box second or ÷ form, then which asks the same
  thing), How many groups? (÷) (then which fact checks it), The total is missing (then check with
  ÷), The total comes first (Yes / No "Is ☐ the number in each group / of groups?", varied, then
  the box).

### Unit 5 — Two-Step Word Problems (3.OA.8) — `units/TwoStepWordProblems.tsx`
- Watch pair: "6 × 8 − 19 = s" (Mia: one equation for the whole story first (8B), skip count the
  packs, step 1 = 48, step 2 take away 19 with red slashes, s = 29) and "Is it about right?"
  (9A: 48 is about 50, 19 is about 20, 50 − 20 = 30; 29 ✓; Jay's 48 ✗ "He stopped after step 1.").
  Tab: "24 ÷ 4 ÷ 2 = f" (share, then share again).
- Check:
  1. "Leo has 5 bags of 7 marbles. He finds 8 more. How many marbles does he have now? First find
     the marbles in the bags. Which way?" → 5 × 7; "5 × 7 = ☐" → 35; "Do you need another step?"
     → Yes; "One equation: 5 × 7 + 8 = m. m = ☐" → 43.
  2. "30 apples are shared equally into 5 baskets. Step 1: 30 ÷ 5 = ☐" → 6; "1 basket is shared by
     3 friends. One equation: 30 ÷ 5 ÷ 3 = f. f = ☐" → 2.
  3. "4 tables have 6 kids at each. 7 kids go home. How many kids are left? Call it k. Which
     equation tells the whole story?" → 4 × 6 − 7 = k; "4 × 6 − 7 = k. k = ☐" → 17.
  4. "Max has 6 packs of 9 cards. He gives away 21. Step 1: 6 × 9 = ☐" → 54; "Max says 54 cards
     are left. Is that about right?" → No; "About how many are left? 50 − 20 = ☐" → 30; "Now the
     real answer: 54 − 21 = ☐" → 33.
- Every Yes / No asks one thing only (Unit 5 note): "Do you need another step?", "Is that about
  right?".
- Practice: Groups, then more or less (pick the one equation, step 1, the letter), Share, then one
  more step (−, + or ÷ again), Do you need another step? (two-step or a story with a number about
  something else; Yes / No, then finish), Is it about right? (step 1, the estimate, Yes / No about
  someone's answer: right, stopped after step 1, or added; then the real answer).

## Typed share and Yes / No
- Check typed steps: U1 7 of 10, U2 6 of 9, U3 8 of 9, U4 5 of 8, U5 8 of 12 (all at least 40%).
- Every Yes / No has a follow-up (Check, Practice, Tests via `followUp`, both parts must be right).
  Test Yes / No slots are balanced per sitting (`yesNoSlots`); brute force: every slot 48–52 % Yes.

## Shared changes
- `shared/anim/DotFrames.tsx` (append only, coordination file "Done"): `pilePos`, `pileSize`,
  `dealSpot`.
- Nothing else shared was edited. The ÷ warm-up and its report were already built by the
  Multiplication builder (`op="÷"`).
- Lab-local: `dwLogic.ts` (draws, strategies), `dwWords.tsx` (colored words, the grey "?"),
  `dwKit.tsx` (step builders, a copy of Multiplication's `mfKit` shape), `diagrams/dwScenes.tsx`
  (every moving picture), `diagrams/NowYouTry.tsx`.
- Deleted (nothing imports them): `diagrams/EqualGroups.tsx`, `diagrams/FactFamily.tsx`,
  `units/cfu.tsx`. Three MG8/MG9 `cfu.tsx` files mention the old Division `cfu.tsx` in a comment
  only.
- Shell `MG7_DivisionAndWordProblemsLab.tsx` rebuilt from the Multiplication shell (read-aloud,
  Watch first, Try one like it, PlayShowOnRight, cfuJustPassed, ÷ warm-up). CSS: added `--qh`
  (green), `.dw-red-text`, `.dw-q` (the grey "?"), `.dw-nyt`, light and dark.
- `_planning/Grade-3/DivisionAndWordProblemsLab/vocabulary.md` (new).

## Checks
- `npx tsc --noEmit -p tsconfig.app.json`: clean (whole app). One mid-run check showed an error in
  Time's `LinePlotsWithFractionalData.tsx` (another builder's file being edited); gone at the final run.
- eslint (lab files + DotFrames): 0 errors; warnings are only react-refresh "only export
  components" (same as the other MG7 labs) and the shell's copied eslint-disable line.
- `npx vite build`: built.
- `node scripts/english-check.cjs --grade 3`: 406 strings, none over the length limit. Fixed: "in
  the plates" → "on the plates" (prep with a pooled noun), never "1 are taken" (draw starts at 2).
  Left as is: "whole story" (homophone flag; the word is meant), "in all" for a missing total
  (Unit 4 is about the total), a few passives ("are shared equally" is the unit's phrase).
- Brute force (scratchpad script, 3000 draws per Practice kind, 1500 sittings per Test, 800 Module
  Test sittings): no errors (answers whole numbers, the arithmetic in every "a op b = ☐" prompt,
  no ÷ 0, no duplicate choices, every wrong equation choice is false, every Yes / No has a
  follow-up, no question twice in a sitting, Module Test 25 questions).
- Screenshots: `screenshots/round-0/` at 820x1180 and 1180x820 (home; each unit's Explore first
  and last step, the Check, Practice, a Test question; Unit 1 Now you try; Unit 3 ÷ warm-up).
  Fixed from them: the 0 ÷ 4 plates ran past the picture's right edge; the two-step story picture
  was too small (bags now in 2 rows of at most 4).

## Open items (for the reviewers)
1. Equation picks keep ÷ as the right answer's sign with arithmetic-false wrong choices (e.g.
   "18 − 3 = 6"); a student could pick by "the one that is true". Mr. Lee may want a sign pick
   instead in Unit 1.
2. `dwKit.tsx` is a lab-local copy of Multiplication's `mfKit.tsx`; both could move to `shared/`
   together after that lab's review round.
3. Unit 3 Watch has 4 examples (a pair + 2 tabs). The tabs are different ideas (10 rows take away
   1; one more row), per the side-by-side rule.
4. Test pictures (Units 1, 2, 4 easy questions) show the filled bags / rows; the student still
   counts the groups or rows.
5. A words-first Practice draw shows an empty dashed picture box until help is used (shared
   engine behavior, the same in Multiplication). Seen in `820x1180-u1-practice.png`.
6. Rows pictures start with the dots hidden, so the first Watch step of "56 ÷ 7" has an empty
   picture while "Think: ? × 7 = 56" is read.
7. The ÷ warm-up pool comes from the Division Facts Practice kinds met; a student who skips Unit 3
   gets no warm-up in Units 4–5 (same as Multiplication).
