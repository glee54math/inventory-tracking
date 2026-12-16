# Round 0 — rebuild of MG8 Factors, Multiples & Patterns (2026-12-13)

Built by math-lab-builder from Mr. Lee's mockup answers (decisions 1–16). Not committed.
Plan: `_planning/Grade-4/FactorsMultiplesAndPatternsLab/plan.md` (old plan kept as `plan-2026-old.md`); vocabulary: `vocabulary.md` in the same folder.

Verification: tsc (app) pass; eslint on every new or touched file: 0 errors (react-refresh warnings only, as in every lab); vite build pass; grade-4 English check: 0 sentences over 18 words (37 flags, mostly "left over", which is kept on purpose per 2B); brute force 0 failures (every list 2–100 checked against factorPairs and the stop rule; 600 draws per Practice kind, 300 sittings per Test: no "R 0", no undefined / NaN, no number-step answer printed in its own prompt, every Test Yes / No has a follow-up, Yes rates 48–53%); headless Edge at 1180×820 and 820×1180, no console errors from the lab (one HMR "createRoot twice" message caused by editing during the run), no sideways scroll. Screenshots: `screenshots/round-0/` (home, each unit's Explore, every Practice kind, each Unit Test, the Module Test, the Test's whole list, the list after a ✓ tap, the sieve after crossing).

## What was built, per unit

**Unit 1: Multiples (4.OA.4).** Watch pair: multiples of 4 on the hundred chart | Is 34 a multiple of 4? (hops; "4 × 8 = 32 and 4 × 9 = 36. 34 is between."; "34 ÷ 4 = 8 R 2"). Tabs: 84 and 7 (10 groups + 2 groups), odd and even multiples of 5. Practice: Next multiple, Is it a multiple?, Past the times table (7, 8, 9; groups sentence on one line), Close, or right on? (Sam; 1–2 away), Is Sam right? (odd / even multiples).
Check: 1 "Skip count by 9: 63, 72, 81, ☐" (90) → "9 × ☐ = 90" (10) · 2 "Is 45 a multiple of 6?" No → "6 × 7 = ☐" (42) → "6 × 8 = ☐" (48) → "45 ÷ 6 = 7 R ☐" (3) · 3 "Is 91 a multiple of 7?" Yes → "91 = 10 groups of 7 + ☐ groups of 7" (3) → "91 = 10 groups of 7 + 3 groups of 7 = ☐ groups of 7" (13) · 4 "Sam says every multiple of 3 is odd. Is Sam right?" No → "3 × 2 = ☐" (6) → "Is 6 odd or even?" (even).

**Unit 2: Factor Pairs (4.OA.4).** Watch pair: 3 rows of 4 (factors, product, factor pair) then the rectangles for 12 | the list for 36 (1, 2, 3, … in order; stop at 7; all factors). Tabs: 24 is a multiple of each factor; the other half (72: "9 is already a partner of 8. You've reached the other half."). Practice: Factor pairs (the whole list; few / many / square / near 100 take turns; about half end with all the factors), Did Maya find them all?, Factor or multiple?, How many?
The list (6A, 7A) is the StepLines template: each line is a tap step (✓ / ✗ / 🛑, spoken "check, a new pair" / "cross, not a factor" / "stop") then a typed step (✓ "7 × ☐ = 63"; ✗ "4 × 7 = ☐, 4 × 8 = ☐. 30 is between." or past the table "97 ÷ 2 = ☐ R ☐"; 🛑 "8 × 8 = ☐. That is past 60, so stop."), then "60 has ☐ factor pairs." and, about half the time, every factor in boxes. A line's boxes appear only after its tap and the next line only when reached, so the board never shows the answer.
Check: 1 "18 squares in 3 equal rows. 3 rows of ☐" (6) → "3 × 6 = 18. What is 18 called?" (the product) → "What are 3 and 6?" (factors of 18) → "Another factor pair of 18: 2 and ☐" (9) · 2 the list for 20 (BoardCheck, each line tap then type, then the count) · 3 "Maya listed the factor pairs of 40: 1 and 40, 2 and 20, 4 and 10, 5 and 8. Did Maya find them all?" Yes → "How many factors does 40 have?" (8) → "Why stop after 6? 7 × 7 = ☐" (49) · 4 "3 × 9 = 27. Which is true?" (9 is a factor of 27) → "27 is a ☐ of 9." (multiple) → "27 = ☐ groups of 9" (3).
Test (8A): 2 whole lists (every line the same shape, "☐ 7 × ☐ = 88", plus count and every factor with 2 spare boxes), count, partner, Maya, words, "Is d a factor of n?".

**Unit 3: Prime or Composite (4.OA.4).** Watch pair: 7 and 8 | 1 and 2. Tabs: Is 51 prime? (the prime list: "Even and past 2?", then 3 ✓ with "51 = 10 groups of 3 + 7 groups of 3 = 17 groups of 3"), the sieve to 50. Practice: Prime or composite? (half the whole prime list then the verdict, half Yes / No with no picture), Is Ben right?, 1 and 2 (6 claims, 3 right), Sort (6 numbers in P / C / N boxes, then a factor pair of a composite, any order), Sieve (20 numbers in 8 ranges; cross out multiples of 2, 3, 5, 7 one prime at a time, then count). `reintroEverySolved: 20` kept; the re-check is Check Q4 alone.
Check: 1 "Is 1 prime, composite, or neither?" (neither) → "How many factors does 1 have?" (1) · 2 "Is 23 prime?" Yes → "Why stop at 5? 5 × 5 = ☐" (25) → "23 is odd, so we try odd numbers. What is the only number we try before 5? ☐" (3) · 3 "Ben says 39 is prime. Is Ben right?" No → "39 = 10 groups of 3 + ☐ groups of 3" (3) → "39 = 3 × ☐" (13) · 4 "Tap every prime from 1 to 20." → "How many primes are there from 1 to 20?" (8).

**Unit 4: Number and Shape Patterns (4.OA.5).** Watch pair: Start at 1. Add 3. (pairs picture; "The rule never said odd or even."; then 7 + 3, 4 + 3, 4 + 6 with the sums rules) | a growing shape (Stage 1 = 4, add 3; table; "Stage 10 = 4 + 9 × 3 = 31"). Tab: Start at 5. Add 5. Practice: Continue the pattern (add or subtract), Double, then add (12A; always odd / always even with the pairs picture), Is Sam right? (a feature the rule never said), Odd or even sums, Growing shape (table, then "Stage 10 = a + ☐ × b = ☐"), Compare ways (required, 14A: write 11 terms in two lines, the 12th's odd / even; then the pattern: start odd / even, adding switches or keeps, the 12th; then ComparePick).
Check: 1 "5 + 3. Odd plus odd is…" (even) → "5 + 3 = ☐" (8) → "6 + 3. Even plus odd is…" (odd) · 2 "Start at 3. Add 5. 3, 8, 13, ☐" (18) → "Is the 10th term odd or even?" (even) → "The 6th term is ☐" (28) · 3 "Stage 1 has 3 tiles. Each stage adds 2 tiles. How many tiles are in Stage 4?" (9) → Stage 6 (13) → "Stage 10 = 3 + 9 × 2 = ☐" (21) · 4 "Start at 4. Add 4. Sam says 50 is a term. Is Sam right?" No → "4 × 12 = ☐" (48) → "4 × 13 = ☐" (52).

**Module Test:** 20 questions, 5 per unit (one whole list), pass 19 (5 stars, shared moduleStars). Unit Tests: 10 questions, pass 9. Key Idea hidden on Tests by the shared CSS.

**Shell:** copied from MG8 Dividing Bigger Numbers (TtsProvider, watchFirst `MG8FMP:`, Try one like it, PlayShowOnRight, cfuJustPassed, practice glow, honest stars). Prime or Composite's re-check opens as `PrimeRefreshExplore` (fixed when it opens). Unit ids kept (`multiples`, `factorPairs`, `primeComposite`, `numberShapePatterns`), so saved progress carries over. Lab CSS rewritten from the DD palette; the old `.align-drill button` and `.fmp-prime-grid button` rules are gone (no button rules in the lab CSS).

## Shared code promoted or changed (all additive)
- `shared/anim/HundredChart.tsx` (moved from MG1, 2nd user): new optional `soft`, `crossed`, `circled`, `rings`, `maxWidth`, `label`. MG1's old path re-exports it; MG1 passes none, so it is unchanged.
- `shared/components/groupsSentence.ts` (moved from MG7 Division's dwKit.tsx, 2nd user): `fillIn` gained optional `accept`. dwKit re-exports it.
- `BoardCell.signSay` (types.ts) + CellBox + `SignPick says`: spoken words for sign picks. Pickers without it read as before.
- Lab-local (1 user each): fmScenes.tsx, fmKit.tsx (buildList, listTestStep, TapGrid, TapSetCheck, sieveStep, sortLines, rPair), lib/fmLogic.ts (re-exports the first build's numberTheory.ts).

## Kept on disk, unlisted
`units/*Old.tsx` (all 9 first-build unit, test and module test files, imports fixed), `units/cfu.tsx`, `diagrams/FactorRainbow.tsx` and the other first-build diagrams.

## Decisions beyond the brief
1. The prime list tries odd numbers only after "Even and past 2?"; Check Q2's last step asks "What is the only number we try before 5?" (3).
2. The stop pick is 🛑 (said "stop"), so all three picks fit one row of 44 px buttons.
3. The Test's whole list gives every line one shape and adds 2 spare factor boxes, so the board never tells the ✓ lines or the factor count.
4. Unit 2 Check Q4 uses 3 × 9 = 27, because 4 × 7 = 28 is in the Unit 1 Watch.
5. Unit 1 has a 5th kind (Is Sam right? odd / even multiples), so Check Q4 is practiced and tested.
6. "Prime or composite?" Practice is half whole list, half Yes / No with no picture (the Test's form); the sieve is not on the Test (it is done on the chart), the Test asks prime / composite instead.
7. The Watch pair in Unit 2 runs 3 rows of 4 and then the 12 rectangles as one example (the rectangles were not given their own tab).

## Open items
- Watch pair pictures use a 520 px stage and show at about 70% in the pair; the number line and list text read small on an iPad (VISUAL_COMPONENT_TODO).
- The Sort and list pickers are tall at 820 px (one line per number); fine to use, could be denser.
- The list problems are long (up to 22 steps for numbers near 100); reviewers may want fewer near-100 draws.
- Admin glossary not updated (no new app feature names); the review rounds should confirm.
- The MG1 Place Value chart was not re-screenshotted (same component, no new props passed).

Still worth a manual pass on a real iPad before calling this done.
