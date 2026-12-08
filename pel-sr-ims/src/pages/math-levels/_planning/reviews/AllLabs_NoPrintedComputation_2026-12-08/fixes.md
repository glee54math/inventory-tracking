# No printed computation + students write the equation (rule page 2026-12-07, B2 "Apply now"), 2026-12-08

Grade-3 labs: MG7 Division, MG7 Multiplication, MG6 Area & Perimeter, MG6 Place Value & Fluency. Lab-only changes (7 files); no shared file touched.

## What changed
- **Division Unit 5 (Two-Step Word Problems):** prompts ask in words ("How many cards are left?"); the computation is in the hint after a miss, Show me and praise. Students **write the equation**: Practice and Test use `writeEq` (dwKit.tsx): ☐ [+ − × ÷] ☐ [+ − × ÷] ☐ = n, numbers typed, signs tapped, with named reasons (numbers switched, wrong first sign, wrong second sign). The Check writes it one sign at a time (Q2 apples, Q3 tables). Test: 10 questions, pass 9; 2 are "write the equation". Module Test draws them too (25, pass 23).
- **Multiplication Unit 2:** Check Q2 "How many beans are there?", Q3 "How many shells does Kim have now?", Practice Add stories ask the story's question.
- **Area & Perimeter Unit 5 Perimeter:** 11 places ("How far is it all the way around?", "How long is the missing side?", "How many more square units?").
- **Place Value Unit 3:** "Is Ana right?" asks "add back the part she took away. What do you get?"

## Lead's calls
1. In the Check, the equation is written one sign at a time (the shared Check has no whole-equation box). Practice/Test write the whole thing.
2. Check Q3 writes the equation instead of picking it; Q1 keeps "Do you need another step?".
3. Groups number first (6 packs of 9 = 6 × 9); 9 × 6 is a miss with a reason. Accepting either order needs a shared engine change.
4. "Do you need another step?" stories ask the answer in words, with no writing step.
5. No parentheses (grade 3).
6. Division pictures never print the next step's computation in a right-answer replay.

## Open for Mr. Lee
- Area Units 3–4 area-model steps still print "15 + 9 = ☐. What is the whole area?" (~15 lines; AreaDistributiveProperty.tsx:593, 741, 977; CompositeRectilinearAreas.tsx:615, 958, 973, 1057).
- Division Check Q1 "How many marbles are in the bags?": the picture's skip count already shows 35 (from before).

## Verification
tsc, eslint (0 errors), vite build, english-check grade 3 (0 over 15 words). Brute force: 20,000 Division Practice + 3,000 each Unit 5 Test / Module Test, 10,000 each Perimeter / Ana / Mult Unit 2 problem: no printed computation; every written equation equals the answer. Not done: iPad walk-through (check the sign buttons wrap at 820 px).
