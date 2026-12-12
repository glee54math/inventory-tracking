# MG8 Multiplicative Comparison & Word Problems: round 0 build report (2026-12-12)

Built by the math-lab-builder from the approved mockup + Mr. Lee's answers (1A 2A 3A 4A 5C 6C 7B 8A 9A 10A 11A 12A + notes u1–u4). Plan: `_planning/Grade-4/MultiplicativeComparisonAndWordProblemsLab/plan.md` (old plan kept as plan-2026-old.md), `vocabulary.md`. Grade 4 (4.OA.1–3), iPad keyboard, read-aloud.

Verification: tsc pass; eslint 0 errors (59 react-refresh warnings); vite build pass; english-check grade 4: 44 flags reviewed (kept ones listed in vocabulary.md); brute force 2,500 draws per Practice kind, 1,500 sittings per Test, 20,000 logic draws, 0 bad (no "R 0", Yes/No ~50/50); screenshots 820×1180 in `screenshots/round-0/` (~115).

## Units
**1 Times As Many (4.OA.1)** — Watch pair: From groups to bars (Mia 3 / Jo 4 times as many; bags → blocks; "n" bracket on top; 4 × 3 = n = 12) | Read the equation (35 = 5 × 7, "= means the same as", turn it); tab Not more (12 vs 7). Check: (1) How many blocks of 5 is Ben's bar? → 3; (2) ☐ × ☐ = n, n = ☐ → 3, 5, 15 (turned 5 × 3: "Same total. Write the number of blocks first."); (3) Ana: 42 is 6 times as many as 7 → Yes, then 42 is also ☐ times as many as 6 → 7; (4) Ana: 4 times as many as 8 is 12 → No, then 32; (5) which sentence matches 24 = 3 × 8, then 8. Buckets timesStory, readEq, claimTimes, sentToEq. Test 10.
**2 Times As Many or More Than? (4.OA.2)** — Watch pair Ty 6 / Zoe 3 times vs 3 more; tabs rope 8 / hose 40 (k = 5), bike $45 = 5 × helmet (p = 9). Check: (1) pick the picture for Story A → 28, then 11; (2) pen $3 / book $15 → 5, then 12; (3) string 6 / ribbon 24 → 4, then 18; (4) multi-select 5 statements, 2 true; (5) dog 40 = 5 × cat → 5 × p = 40, then 8. Buckets timesBigger, howManyTimes, findSmaller, moreThan (either order), twins, statements. Students type numbers and tap signs. Test 10.
**3 Multistep Word Problems (4.OA.3)** — Watch pair 6 packs of 22 − 31 = s | Is it about right? (estimate 90; Pat's 163 far); tabs boxes both ways (no ( )), three steps. Check (6): Leo lines → 79; Ana 96 − 16 = 80, 80 ÷ 8 = s, s = 10; trip estimate 4 × ☐ + ☐ = ☐ → 20, 10, 90; Is $84 about right? → Yes, then 4 × 18 = 72; Kai estimate → 20, 30, 110; Is 179 about right? → No, then n = 115. Buckets multFirst, addFirst (7B two lines), threeSteps, compareWays (required; u3 brackets), aboutRight. Test 10 (Equation + Answer lines only).
**4 Remainders in Stories (4.OA.3)** — Watch pair 27 kids in vans of 6 (groups sentence, "the remainder") | Three questions (4/5/3); tabs None left over (24), Write it with R (27 ÷ 6 = 4 R 3; 24 ÷ 6 = 4, no R). Check: (1) 50 = ☐ groups of 8 + ☐ left over → 6, 2, then 7 boxes; (2) 38 kids, teams of 5 → 7, then 3; (3) Ty: 7 boats for 29 → No, then 1, then 8; (4) 23 cookies: which question has answer 5, then 4. Buckets fullGroups, groupsNeeded, leftOver, noneLeft, whichQuestion, claim (n to 278 ÷ 9; ☐ R ☐ with one box when none left; "every" bold+underlined in Practice). Test 10.
**Module Test** 20 Q (5 per unit), distinctQ, pass 19. Old module test kept as `units/ModuleTestOld.tsx`.

## Files
Shell `MG8/MG8_MultiplicativeComparisonAndWordProblemsLab.tsx` (rewritten from the MG7 Multiplying Bigger Numbers shell) + styles; lab folder: mcKit.tsx, mcLogic.ts, mcWords.tsx, msStories.tsx, remStories.tsx, diagrams/mcScenes.tsx, units/{TimesAsMany, TimesOrMore, MultistepStories, RemaindersInStories}(+Test).tsx, ModuleTest.tsx; old units unlinked, kept. Shared additive: `engine/types.ts` (BoardCell.signs, CellsStep.accept, SentenceStep.accept), `engine/StepProblem.tsx` (sign cells, accept), `components/StepLines.tsx` (BoardCheckStep.accept). Imports from MG7 mbKit/mbLogic. Docs: MATH_TSX_STYLE_GUIDE.txt, VISUAL_COMPONENT_TODO.txt.

## Decisions beyond the plan
1. A turned × equation is marked wrong lab-wide with a named reason (note u3 over 4A's "accepted").
2. 3-number equations accept only the story's order ("Write the × part first").
3. Unit 3 Check has 6 items (estimate lines as own items). 4. Unit 2 Check has 5 items ("Pick the 2 true statements"; Practice/Tests "Pick every true statement").
5. Unit 1 prints ×; Units 2–3 student taps the sign; Unit 4 prints ÷.
6. "Forgot to multiply" wrong claim only in + stories. 7. Keyword cleanup ("in all" removed). 8. Practice equation boxes uncolored.

## Open
Dark mode not screenshotted; no full help-ladder walk with speech; Enter after a Number step before a Choice step unchecked; Watch-pair scenes at ~75% size (small numbers on iPad); readEq / sentToEq pools ~55 pairs.
