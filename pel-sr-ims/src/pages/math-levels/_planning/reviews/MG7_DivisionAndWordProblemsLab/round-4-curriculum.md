# MG7 Division & Word Problems: round 4 curriculum review

- **Lab:** MG7 Division & Word Problems (`MG7/MG7_DivisionAndWordProblemsLab.tsx`, `MG7/DivisionAndWordProblemsLab/`)
- **Round:** 4 (a full review of the whole lab after Mr. Lee's 2026-12-09 changes; the lab now has 4 units)
- **Date:** 2026-12-09 · **Reviewer:** math-lab-curriculum-design-checker
- **Grade band assessed:** 2nd–3rd (grade 3 lab; short sentences plus pictures, taught words may be asked). iPad, read-aloud, iPad keyboard (no number pad).
- **Read first:** `round-4-context.md`. Mr. Lee's 2026-12-09 decisions are treated as fixed. Nothing below undoes one; where a fix touches one, it says **Needs the user's decision**.
- **Assumed / not re-litigated:** the plan (`_planning/Grade-3/DivisionAndWordProblemsLab/plan.md`) predates 2026-12-09, so the context file wins. Estimation (3.OA.8 "assess reasonableness") was removed by Mr. Lee; it is listed only as a known gap. The "groups first" grading of written equations (6 × 9, not 9 × 6) is his 2026-12-08 rule B2 and is not questioned. Fact-family follow-ups ("The other way: N ÷ R") whose answer is printed in part 1 were accepted in round 3 (C3-39, option A) and are not re-reported.
- **Evidence:** code read in full (shell, 4 unit files, 4 Test files, Module Test, `dwKit`, `dwLogic`, the changed parts of `dwScenes`, the shared `StepProblem` / `types` / `KCheck.EquationCheck` / `SignPick` / `lab-base.css` changes). A 20,000-draw script over every Practice kind and 20,000 sittings of every Test. A temporary harness page on the running dev server (deleted after), screenshots with Playwright at 6 iPad sizes, with and without the shell's left unit rail. Screenshots: `screenshots/round-4/`.

## 0. Status of last round's fixes (round 3 merged list, items marked Fix)

The 2026-12-09 rework rewrote several of these areas, so some are "superseded" rather than re-fixed.

| ID | Round 3 item | Status now |
|---|---|---|
| C3-37 (+ C2-27) | Show me starts one frame before its action (`dwKit.lead`) | **Fixed, still holds.** Every new plan goes through `lead` (`dwKit.tsx:43–60`). Browser: the new "write one equation" Show me opens on the before picture ("3 boxes. 8 pencils in each.", Step 1 of 2), `screenshots/round-4/u5_multfirst_showme_50ms_820x1180.png`. Unit 3's groups-sentence Show me now plays known → count on → groups line. Equation picks stay one-frame (allowed). |
| C3-39 | Unit 3 Test / Module 10-rows slot | **Fixed, superseded.** R = 9 now asks the groups sentence; R = 10 unchanged (`FactFluencyTest.tsx:23–43, 69–72`). |
| C3-40 + E3-35 | "Think in tens" title | **Fixed, still holds** (`FactFluency.tsx:347`). |
| C3-38 | Estimate number line too short | **Moot:** "Is it about right?" removed (Mr. Lee, decision 5). |
| E3-36 | Story and step on separate lines | **Fixed, still holds** (Check Q3, Q4 via `twoLine`; Test `equationQuestion`). |
| E3-37 | "Now this one: ☐ ÷ 4 = 6" | **Fixed, still holds** (moved to `UnknownFactorTest.tsx:120–123`). |
| C3-41 | "Is it right?" step 3 Show me (extra row) | **Superseded:** the claim is now about N ÷ R (decision 2). The new step 3 Show me ends on the flipped rows picture, which is correct. |
| C3-43 | Missing-divisor explain in divide form | **Fixed, still holds** (`UnknownFactor.tsx:542`, "N ÷ G = S."). |
| E3-39 | "40, then one more 8" hint | **Superseded:** the fact-you-know step is now the groups sentence (decision 4). |
| E3-38, E3-40 a–g, C3-42 | Wording and vocabulary file | Not re-checked here (English checker's lane). |

Fixed 7, superseded/moot 3, not re-checked 1 (English). No old finding got worse.

## 1. Verdict

**Ready after fixes.** Mr. Lee's 2026-12-09 changes are carried out faithfully and mostly well, especially the "write one equation" help (the hint fill and the "you worked out 3 × 8 = 24" reason both work on screen). The single biggest problem: **in iPad landscape (1180 × 820, 1133 × 744, 1366 × 1024) the new one-line equation in Practice runs off the right edge of the screen**, so the third number box and "= n" can't be seen and the page scrolls sideways (C4-01). Close behind: the Tests often print another question's whole fact (C4-03), one Module Test question kind is never practiced (C4-02), and half of the Unit 3 groups sentences only ask the student to add 5 + a printed number (C4-04).

## 2. Top 5 changes

1. **C4-01:** Fix the one-line equation's width (a CSS selector loses to the shared 110 px answer box). Re-measure at 6 iPad sizes with the unit rail showing.
2. **C4-03:** No two questions in one Test sitting use the same fact (same a, b, a × b). Today 94% of Module Test sittings print an answer in another question.
3. **C4-04:** In the groups sentence, the "more groups" number (the count on) is always a blank. Today it is printed in half the "5 rows and more" draws, on Tests too.
4. **C4-02:** Practice the missing-total story ("Ana shares some stickers equally into 4 bags. Each bag gets 6. How many does she share?"); it is on the Module Test and never practiced.
5. **C4-10 + C4-09:** Replace the copy follow-ups ("Check it: 36 ÷ 4 = ☐" after "☐ ÷ 4 = 9"; "N ÷ G = ☐. How many in each?" after "Put S in each") with questions that need thinking, as Mr. Lee's 2026-12-09 rule asks. The "Now this one: ☐ ÷ 4 = 10" follow-up the Test already uses is the natural swap, and it gets that Test follow-up practiced too.

## 3. Scorecard

Layers: 1 Standards/sequence, 2 Audience, 3 Learning arc, 4 Getting unstuck, 5 Pictures, 6 Math accuracy, 7 Mastery, 8 Device.

| Unit | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| 1 What Division Means | Strong | Strong | OK | Strong | Strong | Strong | OK | OK |
| 2 Division and Missing Numbers | Strong | OK | **Weak:** the missing-total story on the Module Test is never practiced (C4-02); bare Test forms not practiced (C4-11) | Strong | Strong | Strong | **Weak:** "Check it" copies the given number (C4-10); Test leaks 65% (C4-03) | OK |
| 3 Division Facts | Strong | OK | OK | Strong | Strong | Strong | **Weak:** half the groups sentences are 5 + a printed number (C4-04); "think in tens" blanks are constants (C4-05) | **Weak:** the groups sentence breaks into 3 unreadable lines (C4-06) |
| 5 Two-Step Word Problems (4th unit) | OK (estimation removed by decision) | Strong | Strong | Strong | OK | Strong | OK | **Weak:** the equation runs off screen in landscape (C4-01) |
| Tests / Module | Strong | Strong | OK | n/a | Strong | Strong | **Weak:** same fact printed in another question (C4-03) | Strong |

## 4. All findings

### Unit 5: Two-Step Word Problems

**C4-01 · Major · Layer 8 (Device) · Practice "Write one equation" (all three kinds)**
- **Who it hurts:** every student on an iPad held sideways, in "Groups, then more or less", "Share, then one more step" and "Do you need another step?" (Yes stories).
- **What happens:** the one-line equation is wider than the step column. At 1180 × 820 with the unit rail, the step card sticks out of the panel by about 250 px and the page is 1379 px wide. The second sign group is half cut and the third box and "= s" are off screen (`screenshots/round-4/rail_practice_u5_multfirst_1180x820.png`). Measured page width / screen width: 1180 → 1379, 1133 → 1357, 1366 → 1479. Portrait sizes (820, 744, 1024 wide) fit. The Check (Q4, `EquationCheck`) and the Unit 5 Test fit at all sizes (`rail_eqcheck_q4_1180x820.png`, `rail_test_u5_equation_1133x744.png`), because they get the full panel width.
- **Why:** `.lab-base input.answer { width: 110px }` (`lab-base.css:834–835`) is a stronger selector than `.lab-base .eq-build-num { width: 3.4em }` (`lab-base.css:1578`), so each number box is 110 px, not about 68 px. The row is 556–627 px wide before the signs are picked (each sign is an 84 px 2 × 2 grid), and the Practice step column is about 360–440 px in landscape (`.problem` uses two columns above 1040 px).
- **Fix (shared CSS):** (1) write the rule as `.lab-base input.answer.eq-build-num` so 3.4em wins (saves about 126 px); (2) give the step column `min-width: 0` so the row's own `overflow-x: auto` works as a last resort instead of widening the card; (3) if the row still doesn't fit at 1133 × 744, put the picture above the steps while a `layout: "equation"` step is open. Re-measure at 1180 × 820, 1133 × 744, 1366 × 1024, 1024 × 1366, 820 × 1180, 744 × 1133 **with the unit rail** (my first harness run without the rail looked almost fine; the real shell has the 250 px rail at every width above 860 px).

**C4-12 · Minor · Layer 7 (Mastery) · Practice "Share, then one more step" + Test `shareTwiceQuestion`**
- **Evidence (30,000 draws of `drawDivFirst`):** "then friends share 1 basket" answers **2 in 49.5%** of draws (above the ~40% line), so the Unit 5 Test's hard question answers 2 in half the sittings. "Takes c out of 1 box" answers 1 in 33%.
- **Fix:** spread the share-twice draws: allow S up to 12 (N ≤ 60) and pick F so that S / F is 2 in at most a third of draws (e.g. draw L from 2–5 first, then F, then S = L × F). For "takes c out", keep c at most S − 2 in two thirds of draws. Re-run the 40% check.

**C4-13 · Minor · Layer 8 (Device) · `SignPick` (shared, used by every written equation)**
- The four sign buttons are 40 × 40 px with 4 px gaps (`lab-base.css:1599–1606`), smaller than the 44 pt iPad touch size, and "−" and "÷" sit right next to each other. A wrong sign counts as a wrong try on Practice and on the Test.
- **Fix:** 44 px buttons with 6 px gaps (the row still fits once C4-01 is fixed), or show the four signs in one row of 44 px buttons when there is room.

**C4-15 · Polish · Layer 4 (Getting unstuck) · `eqWhy` in `TwoStepWordProblems.tsx:307–316`**
- When the added number happens to equal G × S ("+" draws, 1.7%), a student whose equation is wrong anywhere else, but who wrote c correctly, is told "You worked out 3 × 5 = 15. Write 3 × 5 instead". That is not what they did.
- **Fix:** in `drawMultFirst("+")`, redraw when c equals G × S (same for any later kind), or only give the "worked" reason when the worked-out number is in the FIRST number box.

**C4-16 · Polish · Layer 5 (Pictures) · Show me of "Write one equation" in "Share, then one more step" (take/add) and "Do you need another step?"**
- The Show me picture is a still of the start (`TwoStepWordProblems.tsx:472`) or of the change (`:567`), and never shows the equation. Only the text does, and the text says it three times: Show me, explain and "The answer is …" (`u5_multfirst_showme_50ms_820x1180.png`; the words are the English checker's call).
- **Fix:** end those Show me's on a frame whose work line shows the written equation, as "Groups, then more or less" does (`at.eq`).

### Unit 2: Division and Missing Numbers (with the old Unit 4 merged in)

**C4-02 · Major · Layer 3 (Learning arc) · Module Test Q11 `totalStoryQuestion` (`UnknownFactorTest.tsx:126–131`)**
- "Ana shares some stickers equally into 4 bags. Each bag gets 6. How many stickers does she share?" is on every Module Test. No Practice draw, Check question or Watch step anywhere in the lab has a missing-total **story**. The only missing-total practice is the bare "☐ ÷ 4 = 6. 4 groups, 6 in each. How many in all?" (`UnknownFactor.tsx:579`). The story's word "shares" pulls students to divide 6 ÷ 4 or 24 ÷ 4. That is the classic trap, and it is never taught. (It came over from the old Unit 4 Test, which had the same gap; the merge kept it.)
- **Fix:** in "The total is missing", make half the draws this story ("Kim shares some … equally into G … Each … gets S. How many … does she share?") with the picture of G groups of S, hint "She shares them out. You know the groups and how many in each. Multiply.", and keep the bare form for the other half. Add one Watch caption line to the "? ÷ 3 = 5" example: "Ben shares some cookies onto 3 plates. Each plate gets 5. How many did he share?"

**C4-10 · Minor · Layer 7 (Mastery) · "The total is missing" step 2 and Check Q5 follow-up**
- Practice step 2 "Check it: N ÷ G = ☐" (`UnknownFactor.tsx:586`) answers S. S is printed in the story "☐ ÷ G = S" and in step 1's prompt (100% of draws). Check Q5 does the same: "☐ ÷ 4 = 9" then "Check it: 36 ÷ 4 = ☐" (`:260`). This is the kind of repeat Mr. Lee ruled out on 2026-12-09 ("no follow-up question may repeat what was just answered"; here it repeats what was given). The Test fixed the same thing in round 2 (C2-26) with "Now this one: ☐ ÷ G = S + 1", and that Test follow-up is itself never practiced.
- **Fix:** Practice step 2 and Check Q5's follow-up become "Now this one: ☐ ÷ G = S + 1" (Check: "Now this one: ☐ ÷ 4 = 10"), hint "One more in each group. Multiply: G groups of S + 1." The Show me adds one dot to each group. This also gets the Test follow-up practiced.

**C4-11 · Minor · Layer 3 (Learning arc) · Unit 2 Test `divisorQuestion` and `totalQuestion` (old Unit 4)**
- The Test asks the bare "35 ÷ ☐ = 7" and "☐ ÷ 5 = 7". Every Practice draw adds the translation in the prompt itself: "Put 7 in each group. How many groups?" and "5 groups, 7 in each. How many in all?" (`UnknownFactor.tsx:538, 579`). A student never practices reading the bare equation, the very skill 3.OA.4 asks for.
- **Fix:** in half the Practice draws of both kinds, the prompt is the bare equation plus "What goes in the blank?"; the translation moves to the hint.

### Unit 3: Division Facts

**C4-04 · Major · Layer 7 (Mastery) · the groups sentence (`dwLogic.ts:171–181`), Practice, Unit 3 Test, Module Test**
- `groupsFrame` opens the total groups (R) plus 2 random places out of [5, C, R − 5, C]. The "more groups" number R − 5 (the count on, the strategy's real work) is **printed in 50% of draws** (`fromFive` blank patterns, 20,000 draws: `_n_n_`, `n__n_`, `_nn__` each about 1 in 6). The other blanks are printed elsewhere anyway: 5 in "Start from 5 groups of C", and C in the prompt, the story and the sentence's own ending ("= ☐ groups of 4"). So in half the sittings the Unit 3 Test's "5 rows and more" question (`fromFiveQuestion`), the framed square facts (`squaresQuestion`) and the Module Test's `fromFiveQuestion` reduce to **5 + a printed number** (`screenshots/round-4/rail_test_u3_frame_1180x820.png`: "32 = ☐ groups of 4 + 3 groups of ☐ = ☐ groups of 4", answers 5, 4, 8, with 5 and 4 printed in the prompt). Practice is the same, but step 1 there still asks 5 × C.
- Mr. Lee's own example has the count on as a blank: "56 = 5 groups of 7 + ☐ groups of ☐ = ☐ groups of 7".
- **Fix (fits his example):** R − 5 is always a blank in "5 rows and more" (as the hard question already does with `fixed: [2, 3]`), plus one more random blank from [5, C, C]. If Mr. Lee meant fully random places, this becomes **Needs the user's decision:** (A) R − 5 always open on Tests only; (B) always open everywhere (recommended); (C) keep fully random.

**C4-05 · Minor · Layer 7 (Mastery) · "Think in tens" groups sentence and Check Q4 · Needs the user's decision**
- For 9 rows the sentence is always "N = 10 groups of C − 1 group of C = 9 groups of C". Every blank that is not C has the same answer every time: the total groups is **9 in 100%** of draws (13,386 framed draws), "10" and "1" never change, and C is printed. Check Q4's middle part is always 9 too. After one problem the student can type 10, 1, 9 without thinking (the "pattern's constant" check in the MG7 checklist).
- **Options:** (A) accept: the strategy is only for 9s, and the earlier "10 × C = ☐" step does vary; (B) also use "think in tens" for 8 rows ("10 groups − 2 groups"), so the take-away and the total vary (recommended; it is the same compose / decompose Mr. Lee wants for 23 × 7 later); (C) ask the take-away as the total ("N = 10 groups of C − ☐ = ☐ groups of C" with ☐ = C as a number), so the student must see that C is 1 group.

**C4-06 · Minor · Layer 8 (Device) / Layer 5 · Practice groups sentence layout**
- In Practice the sentence wraps at random spots around 110 px boxes: "56 = ☐ groups of / ☐ + 2 groups of 8 = / ☐ groups of 8" (`rail_practice_u3_fromfive_1180x820.png`). The split hides the structure the step is meant to teach (5 groups + 2 groups = 7 groups); the second line starts with a box that belongs to "groups of". On the Test (full width) it fits on one line and reads well.
- **Fix:** give the groups sentence its own layout: one term per line, broken before "+", "−" and "=" ("56 = 5 groups of 8 / + 2 groups of 8 / = 7 groups of 8"), with narrow (3.4em) boxes. Or reuse `layout: "equation"` once C4-01 is fixed.

**C4-17 · Polish · Layer 7 · Square facts 9 ÷ 3 and 16 ÷ 4**
- These two squares are solved by skip counting, then "Check it: 3 × 3 = ☐". The answer (9, 16) is printed in the story (1 in 3 squares draws; `FactFluency.tsx:391–394`). Pre-existing.
- **Fix:** for these two, end after the skip count (as the framed squares now end after the groups sentence), or ask "Check it: ☐ × 4 = 16" (answer 4) so the check is not a copy.

### Unit 1: What Division Means

**C4-07 · Minor · Layer 3 (Learning arc) · Unit 1 Test Q8 `whichTellsQuestion` (`WhatDivisionMeansTest.tsx:66–79`)**
- After decision 1, Practice "Share equally" asks "Which equation tells the story?" with "20 ÷ 4 = ☐" against "4 ÷ 20 = ☐", "20 − 4 = ☐" and "20 × 4 = ☐" (wrong sign or order). The Test still asks the old round-1 kind: three TRUE equations with answers ("24 ÷ 6 = 4", "24 ÷ 4 = 6", "4 × 6 = 24"), only one of which tells THIS story. That meaning trap is no longer practiced in "Share equally". "Make groups" step 4 comes close ("24 ÷ 4 = ☐" against "24 ÷ 6 = ☐"), but only with ☐ and after the other meaning was just solved.
- **Fix (A, recommended):** make the Test item match Practice: the story without "Each … gets S", "Which equation tells the story?", choices N ÷ G = ☐ / G ÷ N = ☐ / N × G = ☐, then a follow-up types S. **(B):** keep the Test and add the three-true-equations pick as the LAST step of "Share equally" (after S is found, as it was before 12-09). B keeps Mr. Lee's pick-first step and the trap.

**C4-08 · Minor · Layer 3 · Practice "Two stories" has no equation pick · Needs the user's decision (scope of decision 1)**
- Decision 1 says Unit 1 Practice picks the division equation before typing the answer. "Two stories" (`WhatDivisionMeans.tsx:453–504`), 1 of the 4 required kinds, still types Story A and Story B with no equation. Its wrap-up then says "Both stories are 15 ÷ 3", which is never asked.
- **Options:** (A) add "Which equation tells Story A?" (N ÷ G = ☐ against G ÷ N, N − G) before Story A; Story B then reuses it. That sets up "Both answers are S" (recommended). (B) Leave as is: the kind is about meaning, not the equation.

**C4-09 · Minor · Layer 7 · Practice "Make groups" step 5 and Check Q2 part 3 copy a number from the story**
- "Make groups" now has 5 steps. Step 5 "N ÷ G = ☐. How many in each box?" (`WhatDivisionMeans.tsx:341`) answers S, which the story prints ("Put 5 in each bag"): **100% of draws** (script). Check Q2's third part "How many cookies are on each plate?" answers 6, printed in its own question ("Put 6 on each plate"). Step 4's pick (share N into G boxes) already checks "the other way". Under Mr. Lee's 2026-12-09 rule this last step only repeats what is given.
- **Fix:** drop step 5 (the problem ends on the "other way" pick, and the wrap-up states N ÷ G = S). In Check Q2 drop part 3, or ask "How many cookies in 2 plates?" (12), which needs the picture.

### Tests and Module Test

**C4-03 · Major · Layer 7 (Mastery) · every Unit Test and the Module Test (`distinctQ` in `dwKit.tsx:192–202`, `distinctWords` in `ModuleTest.tsx:27–37`)**
- No-repeat works on words only (0% repeated prompts). But many generators draw from the same small fact pool (`drawShare`, `drawFactSmall`, `drawDivFact`), so another question in the same sitting often prints the whole fact a question asks for. Share of 20,000 sittings where a typed answer's whole fact (a, b and a × b) is printed in another question: **Unit 1 41%, Unit 2 65%, Unit 3 45%, Unit 5 1%, Module 94%.** Examples: Module "35 stamps in 7 equal rows. How many in each row?" with "35 ÷ ☐ = 7 … 35 ÷ 5 = 7. Which fact checks it?". Unit 1 "24 apples. Share them equally into 6 baskets. How many in each?" with "Mia shares 24 shells equally into 6 jars. Each jar gets 4. Which one tells the story?" ("Which one tells" prints a whole fact every sitting). Unit 2 "48 dots in rows of 6. 48 ÷ 6 = ☐" with "… The other way: 48 ÷ 6 = ☐". The Test has "← Previous question", so a later question can also be used to fix an earlier one. MG7 checklist: "Tests: no answer printed in another question … target 0%."
- **Fix:** key no-repeat by the fact, not only the words. Each question records its fact as the sorted triple {a, b, a × b} (all facts it prints or asks, including its follow-up's). `distinctQ` / `distinctWords` redraw a question whose fact was already used in the sitting (40 tries). Unit 1's pool is small (about 20 share facts with totals up to 40), so there also let `drawShare` take a `not` list of used totals. Re-run the brute force: target 0% (Unit 5 too).

### Shell

**C4-14 · Minor · Layer 2/8 · Module Test description (`MG7_DivisionAndWordProblemsLab.tsx:168, 565`)**
- "25 questions. 5 from each unit." is read aloud, but there are 4 units and the split is 5 + 8 + 6 + 6 (`ModuleTest.tsx:11–13`). A student counting along will be confused.
- **Fix:** "25 questions from all 4 units."

## 5. Persona walkthrough highlights

1. **The first-timer on a sideways iPad, Unit 5 Practice.** She reads the story, taps into the first box and sees boxes march off the right edge. "= s" is not on screen, so she does not know the equation ends with the letter. She types "24 − 9" into the first three boxes, and the Check stays grey (the 4th and 5th boxes are off screen and empty). With no visible reason she can't go on. She has to find the sideways scroll herself (C4-01). In portrait the same screen works well. Her first try "24 − 9 − 1" gets "You worked out 3 × 8 = 24. Write 3 × 8 instead…", and the hint writes "3 ×" in, locked and green (`u5_multfirst_miss1_hintfill_820x1180.png`). After that she finishes. That help is exactly what Mr. Lee asked for.
2. **The procedure-follower, Unit 3 Test.** "Find 32 ÷ 4. Start from 5 groups of 4. Fill in the blanks. 32 = ☐ groups of 4 + 3 groups of ☐ = ☐ groups of 4." He copies 5 and 4 from the prompt and adds 5 + 3. Right, with no count on (C4-04). In the "think in tens" question he types 10, 1, 9 as last time (C4-05).
3. **The student with a gap (still divides whenever she hears "share"), Module Test.** "Ana shares some stickers equally into 4 bags. Each bag gets 6. How many stickers does she share?" She divides 24 by 4 and types "6". Nothing in Practice ever showed her a sharing story where the total is the unknown (C4-02).

## 6. What's working well

- **Decision 5 (write the equation) is well built.** One line, tap signs that fold to the picked sign, the hint writes "3 ×" in and locks it, a named reason for the worked-out step-1 answer, and "Use the numbers from the story". Every two-step Practice kind writes the equation, including "Do you need another step?" on a Yes. Check Q4 (`EquationCheck`) and the Test version lay out cleanly at every size.
- **Decision 2:** "Is it right?" claims are about the other ÷ fact (Yes right 49.4%); a wrong claim is finished by typing; a right Yes in "The same 3 numbers" ends the problem.
- **Decision 4:** the "fact you know" step never prints the ÷ beside its × question, and a quotient typed there gets "That is the answer to 56 ÷ 8. First find 5 × 8." The Check builds the groups sentence one box at a time, and the Show me plays known → count on → groups line.
- **Decision 3:** the merge keeps every old Unit 4 idea with its Watch tab, two Check questions with working Look here targets, Test questions and the Module split 5 + 8 + 6 + 6. Saved progress keeps the `unknownFactor` id.
- **Colors (decision 5):** the story numbers are all different (repeated number 0.36% of share draws, 0% of groups draws). The extra number is colored by its verb in both one-step and two-step stories, so color never tells "another step".
- **All Yes/No Practice steps and Test slots** are right 49–51% of the time. No Test sitting repeats a prompt. Every typed Practice answer stays under 40%, except the two noted in C4-05 and C4-12.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`; not edited)

1. (C4-01; all labs; source MG7 Division round 4.) "A new shared layout class must beat `.lab-base input.answer` (write `input.answer.your-class`). Measure any new answer row at the iPad landscape sizes (1180 × 820, 1133 × 744, 1366 × 1024) **with the shell's unit rail showing**: the page must not be wider than the screen."
2. (C4-03; all labs with fact Tests; source MG7 Division round 4.) "A Test's no-repeat key is the fact, not the words: no two questions in a sitting may use the same {a, b, a × b} (or {a, b, a + b}). Brute-force 20,000 sittings; target 0%."
3. (C4-04; grades 3–5, fill-in-the-blank frames; source MG7 Division round 4.) "When blanks are placed at random, the number the strategy produces (the count on, the take-away) is always a blank. A blank whose answer is printed elsewhere on the screen does not count as work."
4. (C4-02, C4-11; all labs; source MG7 Division round 4.) "When units are merged or a Test question moves, check each moved Test question against the destination unit's Practice, in the same form (story or bare equation, words or no words)."

## 8. What I could not check

- Real iPad: the on-screen keyboard covering the equation row in landscape, and how `SignPick` taps feel on glass.
- Real speech: how the voice reads "choose +, −, ×, or ÷" on the sign grid and the new letter names (the English checker owns the words).
- Real students.
- The headless browser does not play speech, so Show me's that are paced by the voice stayed on step 1 in my shots. The start frame was checked; the playback was checked in code only.
- The full shell flow (Explore → Check → Practice gating, retry debts) was not re-walked in the browser this round. The pieces were mounted directly in a temporary harness page (now deleted). The gating code is unchanged except `WARMUP_UNITS`.
