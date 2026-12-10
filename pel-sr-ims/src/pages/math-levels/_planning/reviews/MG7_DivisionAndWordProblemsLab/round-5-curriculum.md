# MG7 Division & Word Problems: round 5 curriculum review (re-review)

- **Lab:** MG7 Division & Word Problems (`MG7/MG7_DivisionAndWordProblemsLab.tsx`, `MG7/DivisionAndWordProblemsLab/`), 4 units
- **Round:** 5 (re-review of the round 4 fixes, then the whole lab again) · **Date:** 2026-12-09 · **Reviewer:** math-lab-curriculum-design-checker
- **Grade band assessed:** 2nd–3rd (grade 3 lab: short sentences with pictures; taught words may be asked). iPad, read-aloud, iPad keyboard (no number pad).
- **Read first:** `round-4-context.md` (Mr. Lee's 2026-12-09 decisions, treated as fixed), `round-4-merged.md` (rows marked "Decided (review)" are decisions now), `round-4-fixes.md`. No round-5 English report was read.
- **Assumed / not re-opened:** estimation (3.OA.8 "assess reasonableness") was removed by Mr. Lee and is a known gap only. Fact-family follow-ups whose answer is printed in part 1 were accepted in round 3 (C3-39 A). Test follow-ups that print part 1's answer are safe because part 1 locks (accepted in round 2). The third, random blank of a groups sentence (5 / 10 or C) is a copy by design (C4-04 B: "plus one more random blank").
- **Evidence:**
  - Code read: the 4 units, 4 Tests, Module Test, `dwKit`, `dwLogic`, the changed parts of `dwScenes`, and the shared `StepProblem` `terms` render and `lab-base.css` rules.
  - A brute-force script bundled from the real unit files: every Practice kind × 20,000, and 20,000 sittings of each Unit Test and the Module Test.
  - A temporary harness page on the running dev server (the real shell layout with the unit rail; now deleted). Playwright at 6 iPad sizes.
  - Screenshots: `screenshots/round-5/`.

## 0. Status of last round's fixes (round 4 merged list, every row marked Fix)

| ID | Round 4 item | Status | Evidence |
|---|---|---|---|
| C4-01 | One-line equation runs off the screen in landscape | **Fixed** | 36 of 36 measures passed: 3 equation kinds + 3 groups-sentence kinds at 1180×820, 1133×744, 1366×1024, 1024×1366, 820×1180, 744×1133, unit rail showing. Page width = screen width, and the row is not wider than its box. Sign buttons measure 44 px. `u4_*_eq_*.png`, `u3_*_terms_*.png`. The fix causes a layout jump after the equation step (C5-10, Polish). |
| C4-03 | Another Test question prints a question's whole fact | **Fixed, but caused 2 new problems** | 20,000 sittings each: whole fact printed elsewhere **0.00%** in all 4 Unit Tests and the Module Test, and repeated prompts are 0.00%. But the fact redraws now skew one Module Yes/No slot to 38% Yes (C5-05) and the Unit 1 Test's hard question to answer 10 in 57% (C5-06). |
| C4-04 | Count-on printed in "5 groups and more" | **Fixed** (but see C5-01) | In 46,829 groups sentences (Practice, Unit 3 Test, Module), the count-on or take-away was printed 0 times, the total groups was always a blank, and every sentence has 3 blanks. However, the word after that blank now tells its answer (C5-01). |
| C4-02 | Missing-total story never practiced | **Fixed** | Half of "The total is missing" is now the story. The Show me opens on "? ÷ 8 = 5" and skip counts (`u2_totalstory_showme_60ms_820x1180.png`). The reasons for a miss are good ("You added. 8 groups of 5." / "5 is in each box. How many in all?"). One new issue: the kind's title names the decision (C5-07). |
| C4-05 | "Think in tens" blanks are constants | **Fixed** (but see C5-01) | 8 and 9 groups come up about half and half (the 9 blank is 50.2%). The singular "☐ group of" now tells the take-away every time (C5-01). |
| C4-06 + E4-41 | Groups sentence wraps at random places; rows vs groups | **Fixed** | `terms` layout: lines break only before + / − / =, and "56 = 10 groups of 7" stays together (`u3_fromten_terms_1180x820.png`). The Watch line "Rows of 7. Each row is a group of 7." and "groups" are used in the help. |
| C4-07 + E4-55 | Unit 1 Test "which tells" did not match Practice | **Fixed** | "Kai shares 8 marbles equally into 4 cups. Which equation tells the story?" with 8 ÷ 4 / 4 ÷ 8 / 8 − 4, then a typed follow-up (`u1_test_q8_whichtells_1180x820.png`). |
| C4-08 | "Two stories" has no equation pick | **Fixed, but caused a new problem** | The pick is there. But Story B now prints "Story B is the same equation: 30 ÷ 6 = ☐" right under Story A's answered "30 ÷ 6 = 5" (C5-03). |
| C4-09 | "Make groups" step 5 copied the story; Check Q2 part 3 | **Fixed, but caused a new problem** | Step 5 is gone. Check Q2 part 3 is now "How many cookies are on 2 plates?" (12), but part 2's own picture prints "12" over plate 2 (C5-02). |
| C4-10 | "Check it: 36 ÷ 4" copies | **Fixed** | "Now this one: ☐ ÷ 4 = 10" in the Check and "Now this one: ☐ ÷ G = S + 1" in Practice, with a "1 more in each group" picture (`UnknownFactor.tsx:264–277, 622–628`). |
| C4-11 | Bare "35 ÷ ☐ = 7" never practiced | **Fixed** | Half of "How many groups?" draws, and half of "The total is missing" draws, are bare ("What goes in the blank?"), with the meaning in the hint (`UnknownFactor.tsx:552–554, 606–608`). |
| C4-12 | Share twice answers 2 in 49.5% | **Fixed** | No Two-Step Word Problems answer is over 40% (20,000 draws per kind). |
| C4-13 + E4-51 | Sign buttons 40 px; picker read as a long run | **Fixed** | 44 px buttons (measured). `data-tts-say="sign,"` (`SignPick.tsx:45`). |
| C4-14 + E4-57 | Module line; home order | **Fixed** | "25 questions from all 4 units." (`:168, :565`). The home text is in unit order (`:135`). |
| C4-15 + E4-50 | Added number equal to step 1's answer | **Fixed** | `dwLogic.ts:314, 344`. The "worked" reason fires only for box 1 (`TwoStepWordProblems.tsx:315`). On screen: "27 is not in the story. Use the numbers from the story: 3 × 9.", with "3 ×" written in and locked (`u4_eq_miss1_1180x820.png`). |
| E4-49 | Reason and hint repeated each other | **Fixed** | As above; the hint and the reason now differ. |
| E4-42 | "Fact you know" reasons gave a later answer | **Fixed** | `knownWhy`, `FactFluency.tsx:390–397`; Check Q1 and Q4 too. |
| E4-43 | "☐ groups of 9" when the answer is 1 | **Fixed, but caused a new problem** | The noun now follows the blank's answer, which gives the answer away (C5-01, Major). |
| E4-44 | Test prompt named a blank's answer | **Fixed** | "Find 18 ÷ 3. Start from a fact you know. Fill in the blanks." (`u3_test_q9_hard_1180x820.png`). |
| E4-46, E4-47, E4-48, E4-52, E4-53, E4-54, E4-56, E4-45 | Wording | **Fixed** (spot-checked in code; wording is the English checker's lane) | E.g. "Is the blank the number of groups?", "The missing number is 4", "Now find it: 28 ÷ 7 = ☐", "Altogether means in all.", "Which sign goes in the blank?". The vocabulary file has 4 units and no estimation rows. |
| Out-of-lane a | ÷ printed above the × step in Unit 3 | **Fixed** | Framed headers read "56 = ? groups of 7" (`u3_tens_grammar_group_820x1180.png`). |
| Out-of-lane b | Swapped "7 groups of 3" got "Not a match" | **Fixed** | `groupsWhy`, `FactFluency.tsx:367–387`. |
| C4-16 | Write-equation Show me never showed the equation | **Fixed** | `eqTwo` / `eqAfter` frames; plan steps start one frame before (`TwoStepWordProblems.tsx:441–459, 595`). |
| C4-17 | Skip-counted squares ended on a copy | **Fixed** | `FactFluency.tsx:428`; Test `:39`. |

**Totals:** 31 rows. **Fixed: 26. Fixed, but caused a new problem: 5** (C4-03, C4-08, C4-09, E4-43, and C4-01's small layout jump). **Not fixed: 0.** C4-04 and C4-05 reached their goals, but C5-01 (from E4-43) undoes part of them.

## 1. Verdict

**Ready after fixes (one Major).** Every round 4 item landed: the equation fits at all 6 iPad sizes with the rail, Tests never print another question's fact, and the missing-total story is practiced and taught well.

The single biggest problem is new, and small to fix. The grammar fix "☐ group of 4" (singular when the answer is 1) **tells the student the answer to the blank right in front of it**:
- In "Think in tens" the take-away is always 1 or 2, so "group" or "groups" gives it away every time, and the total groups is then 10 minus that.
- In "5 groups and more" it gives away a count-on of 1 (a third of draws).

This happens in Practice, the Check re-check, the Unit 3 Test and the Module Test (C5-01).

## 2. Top 5 changes

1. **C5-01:** After a blank, always write "groups" (singular only after a printed 1). Today "☐ group of" answers the blank (`dwLogic.ts:181–184`, `FactFluency.tsx:148`).
2. **C5-03:** Story B should not print "Story B is the same equation: 30 ÷ 6 = ☐" under Story A's answered "30 ÷ 6 = 5". Ask Story B on its own and move the "same equation" line to the hint and wrap-up.
3. **C5-02:** Check Q2 part 3 ("How many cookies are on 2 plates?" = 12) is asked right after a picture that prints "12" over plate 2. Ask "How many cookies are on 4 plates?" instead, or ask part 2 on a frame without the running totals.
4. **C5-05 + C5-06:** Test redraws should not skew answers. The Module "one more row" Yes/No is Yes in only 38% of sittings, and the Unit 1 Test's hard share answers 10 in 57%.
5. **C5-07 + C5-04:** Titles that give the decision or the answer. "The total is missing" sits over the sharing story built to test that very decision. "Square facts (7 groups of 7)" sits over 49 = ☐ groups of 7.

## 3. Scorecard

Layers: 1 Standards/sequence, 2 Audience, 3 Learning arc, 4 Getting unstuck, 5 Pictures, 6 Math accuracy, 7 Mastery, 8 Device.

| Unit | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| 1 What Division Means | Strong | Strong | Strong | Strong | OK | Strong | OK | Strong |
| 2 Division and Missing Numbers | Strong | Strong | Strong | Strong | Strong | Strong | OK | Strong |
| 3 Division Facts | Strong | OK | Strong | Strong | Strong | Strong | **Weak:** "☐ group of" gives away the take-away / a count-on of 1 (C5-01) | Strong |
| 4 Two-Step Word Problems | OK (estimation removed by decision) | Strong | Strong | Strong | Strong | Strong | Strong | OK (layout jump in landscape, C5-10) |
| Tests / Module | Strong | Strong | Strong | n/a | Strong | Strong | OK (C5-01 on Tests; C5-05, C5-06 skews) | Strong |

## 4. All findings

### Unit 3: Division Facts

**C5-01 · Major · Layer 7 (Mastery) · groups sentence everywhere (Practice "5 groups and more", "Think in tens", "Square facts"; Check Q1; Unit 3 Test; Module Test) · Needs the lead's call (curriculum vs. E4-43 grammar)**
- **What happens:** `groupsFrame` picks the noun after the count-on / take-away blank from that blank's own answer: `grp(R − 5)` / `grp(10 − R)` (`dwLogic.ts:181–184`). Check Q1 does the same (`FactFluency.tsx:148`). So the sentence reads:
  - "36 = 10 groups of 4 − ☐ **group** of ☐ = ☐ groups of 4": the take-away is 1, the groups are 9 (`u3_tens_grammar_group_820x1180.png`).
  - "18 = 5 groups of 3 + ☐ **group** of ☐ = ☐ groups of 3": the count-on is 1 (`u3_test_q9_hard_1180x820.png`, the Unit 3 Test's hard question).
- **How often (46,829 sentences):**
  - "Think in tens" (take-away 1 or 2): the noun decides the take-away in **100%** of draws, and the total groups is then 10 minus it. 69% of Test sentences of this kind read "☐ group of".
  - "5 groups and more" (count-on 1, 2 or 3): "☐ group of" gives away the 1 in **about a third** of draws.
  - It is on the Tests too, where no help is shown.
- **Why it matters:** this is the blank Mr. Lee's decision 4 and C4-04 / C4-05 made the student's real work (the count-on and the take-away). The procedure-follower types 1 after "group" and 10 − 1 = 9 at the end, with no count back.
- **Fix, option A (recommended):** after a blank, always write "groups" ("☐ groups of 4"). That is the usual worksheet form, and the blank stands for "how many groups". Keep the singular only after a printed 1 (the Watch, the show-it lines, Check Q4's printed take-away). Apply it in `groupsFrame` and Check Q1's prompt.
- **Option B:** move the noun before the number ("+ groups of 7: ☐") so no word depends on the answer.
- **Not an option:** removing the 1s. The take-away has only 1 and 2.
- After the fix, re-run: no word next to a blank changes with its answer.

**C5-04 · Minor · Layer 7 / checklist "Titles never print what a step asks" · Practice "Square facts (7 groups of 7)" (`FactFluency.tsx:356`)**
- The title is shown over every squares problem (Mixed too). For 49 ÷ 7 (1 in 6 squares draws) it prints the answer to both "49 = ☐ groups of 7" blanks: "**7** groups of 7" (`u3_square_title_49_820x1180.png`).
- The brute force flags 16.8% of squares problems, where the title holds a typed answer.
- **Fix:** a title with a square that is never drawn: "Square facts (5 groups of 5)". Squares are drawn from 3, 4, 6, 7, 8, 9. Or just "Square facts".

**C5-08 · Minor · Layer 7 · Check Q4 prints the take-away (`FactFluency.tsx:282`)**
- Q1 asks the count-on as its own box ("63 = 5 groups of 9 + ☐ groups of 9"), then the total.
- Q4 prints the take-away ("36 = 10 groups of 4 − 1 group of 4 = ☐ groups of 4") and asks only the total, so the take-away is never found in the Check. On the first visit the answer is 9.
- Practice and Tests leave the take-away as a blank (C4-04). The fixer noted this as "by design: one move at a time", but Q1 already shows the one-at-a-time form.
- **Fix:** match Q1. Box 2: "36 = 10 groups of 4 − ☐ groups of 4" (answer 1; the nudge "Count back by 4s from 40 to 36. Count the jumps."). Box 3: the total groups, with the take-away now printed. Keep the "other way" box. With C5-01's option A, box 2 says "groups".

**C5-09 · Minor · Layer 7 · Easy facts: ÷ 1 and 0 ÷ end on a copy (`FactFluency.tsx:430–433`, Test `FactFluencyTest.tsx:41–45`)**
- "6 ÷ 1 = ☐" (6), then "Check it: 6 × 1 = ☐" (6 again).
- "0 ÷ 4 = ☐" (0), then "Check it: 0 × 4 = ☐" (0 again).
- The fixer noticed this and left it. It is the same copy C4-17 removed for squares, and Mr. Lee's 2026-12-09 rule says no follow-up repeats what was just answered. Brute force: "Check it" answers 0 in 48% of the easy kinds that have it.
- **Fix:** end ÷ 1 and 0 ÷ after the first step, as C4-17 did for squares. In the Test, these slots become one-part questions.

### Unit 1: What Division Means

**C5-03 · Minor · Layer 7 · Practice "Two stories" Story B (`WhatDivisionMeans.tsx:480–486`) · caused by the C4-08 fix**
- Step 2 is "Story A: 30 ÷ 6 = ☐. How many in each jar?" (5). Step 3, just below it, is "Story B: put 6 in each jar. Story B is the same equation: 30 ÷ 6 = ☐. How many jars?" (5).
- The student copies the 5 from the box above (`u1_twostories_storyB_820x1180.png`). This happens in 100% of draws.
- Before C4-08, Story B did not name its equation, so the student had to find (or notice) that the answer is the same. That is the point of this kind, and it is what step 4 ("Both answers are 5…") relies on.
- **Fix:** Story B's prompt becomes "Story B: put 6 in each jar. How many jars?". The hint says "Fill a jar with 6. Then the next. Count the jars." The show-it adds "Story B is the same equation: 30 ÷ 6." The wrap-up already says "Both stories are 30 ÷ 6."

**C5-02 · Minor · Layer 5 / checklist "Replays never show a later answer" · Check Q2 part 3 (`WhatDivisionMeans.tsx:108, 117–127`) · caused by the C4-09 fix**
- Part 2 ("Is 3 the number of cookies on each plate?") is asked on `q2.at.count`. That picture labels the plates 1, 2, 3 and prints the running totals 6, **12**, 18 over them (`u1_check_q2_part2_ask.png`).
- Part 3 then asks "How many cookies are on 2 plates?" (12). Its own picture shows only one plate with 6 (`u1_check_q2_part3_ask.png`), but the student has just seen "12" over plate "2".
- The Q2 show-it, "Watch: 6, 12, 18. 3 plates.", says it too.
- **Fix (recommended):** "How many cookies are on 4 plates?" (24). The nudge would be "Each plate has 6. 6, 12, 18, then one more 6." It needs one step past the picture, and the "18" reason ("That is all 3 plates. Add one more plate.") still fits.
- **Or:** ask part 2 on a frame with the plate numbers but no running totals.

### Unit 2: Division and Missing Numbers

**C5-07 · Minor · Layer 3 / checklist "Titles never print what a step asks" · Practice "The total is missing" story half (`UnknownFactor.tsx:322, 636`)**
- C4-02 added the story "Kai shares some cookies equally onto 8 plates. Each plate gets 2. How many cookies does he share?" because "shares" pulls students to divide. That trap is what the Module Test checks (no title there).
- In Practice, the title over every draw (Mixed too) says **"The total is missing"**, which is the decision the student is meant to make (`u2_missingtotal_story_820x1180.png`). The hint then says it again ("Multiply"), which is fine after a miss.
- **Fix:** a neutral title for the kind, e.g. "Find the missing number" (Unit 2's other kinds are "How many groups?" and "The total comes first"). Keep "The total is missing. Multiply." in the Watch, the Look here and the hint.

### Unit 4: Two-Step Word Problems

**C5-10 · Polish · Layer 8 (Device) · iPad landscape: the layout jumps after the equation step (`lab-base.css:1616–1621`)**
- The C4-01 fix puts the picture above the steps while a one-line equation step is open (screens over 1040 px wide).
- When the equation is answered, the problem snaps back to two columns. The step card moves from x 326 to x 747, the picture shrinks from 778 to 393 px wide, and the story rewraps from 1 line to 4 (measured at 1180 × 820; `u4_eq_miss1_1180x820.png` → `u4_after_equation_step_1180x820.png`).
- Every two-step problem does this once in landscape.
- **Fix:** keep the one-column layout for the whole problem when any of its steps is `layout: "equation"`. For example, StepProblem adds a class to `.problem` when the problem has an equation step, and the rule keys on that instead of `.step.active .eq-build`.

### Tests and Module Test

**C5-05 · Minor · Layer 7 / checklist "Yes/No Test slots right 40–60%" · Module Test "one more row" (`FactFluencyTest.tsx:90–105`, `dwLogic.ts:370–376`, `dwKit.tsx:232–261`) · caused by the C4-03 fix**
- In the Module Test, `closeYesNoQuestion` is Yes in only **38.2%** of 20,000 sittings (it was about 50%). All other Yes/No slots are 49.5–50.4%.
- **Why:**
  - `distinctQ` now redraws a question whose fact clashes, and each redraw calls `slot(0)`, which reshuffles Yes/No.
  - A Yes draw prints one more fact than a No draw (the claim R + 1 makes {C, R + 1, M}), so it clashes more and is replaced more often.
  - In the Unit 3 Test the pair (slot 0 + slot 1) keeps one Yes and one No, so only the Module's single slot drifts.
- **Fix:** the Yes/No answer is drawn once per sitting, not once per redraw. Either `distinctQ` passes a sitting number that `yesNoSlots` keys on, or `closeQuestion` gets its `yes` from a per-sitting draw. Re-run: every Yes/No slot is 40–60% in every Test.

**C5-06 · Minor · Layer 7 / checklist "No Test slot has the same answer every sitting" · Unit 1 Test hard share (`WhatDivisionMeansTest.tsx:41–48, 128`) · caused by the C4-03 fix**
- `shareWordsQuestion(true)` (totals 24–40) is drawn last in the sitting. By then the fact no-repeat has often used 4 × 6 and 5 × 6, so the slot answers **10 in 56.8%** of sittings (only 30 = 3 × 10 and 40 = 4 × 10 are left).
- The Module's copy of the slot is fine (under 40%).
- **Fix:** draw the narrow-pool slot first while keeping the display order (`distinctQ` can draw the generators in a given order). Or, since this slot has no picture (decision 13A allows facts to 10 × 10 without a picture), let it draw "in each" from 2–9 as well as 10. Re-run the slot spread.

## 5. Persona walkthrough highlights

1. **The procedure-follower, Unit 3 Test, hard question.**
   - He sees "Find 18 ÷ 3. Start from a fact you know. Fill in the blanks. 18 = 5 groups of 3 + ☐ group of ☐ = ☐ groups of 3."
   - He reads "group", types 1, copies 3 from the prompt, and adds 5 + 1 = 6. He passes without skip counting from 15 to 18.
   - In "Think in tens" the same reading gives 1 or 2 for the take-away every time (C5-01).
2. **The first-timer, Unit 1 Practice "Two stories".**
   - She picks "30 ÷ 6 = ☐" for Story A (good: Mr. Lee's pick-first) and deals 30 shells into 6 jars to get 5.
   - Story B then says "the same equation: 30 ÷ 6 = ☐". She types 5 without filling a single jar, and step 4's "Both answers are 5" teaches her nothing new (C5-03).
3. **The student with a gap (divides whenever she hears "share"), Unit 2 Practice.**
   - The new story kind is exactly her trap, and the help is good: "You added. 8 groups of 5." The Show me opens on "? ÷ 8 = 5" and skip counts to 40.
   - But the title "The total is missing" told her to multiply before she read the story, so she never has to notice it herself. On the Module Test (no title) she may still divide (C5-07).

## 6. What's working well

- **The write-the-equation step now fits and teaches** at every iPad size, with the rail (36 of 36 measures). A worked-out first number gets "27 is not in the story. Use the numbers from the story: 3 × 9.", and the hint writes "3 ×" in and locks it. A second miss opens Show me, which starts on the before picture ("6 plates. 4 cookies in each.").
- **Tests:** no question prints another's fact (0.00% in all 5 Tests), with no repeated prompts. The Unit Test Yes/No slots are 49–51%.
- **The groups sentence:** the count-on / take-away and the total groups are always blanks (0 of 46,829 printed), and lines break only before + / − / =. Swapped "7 groups of 3" gets its own reason.
- **The missing-total story:** practiced, given a Watch caption ("Ben shares some cookies onto 3 plates…"), with named miss reasons and a Show me that writes "? ÷ 8 = 5".
- **Practice "Now this one: ☐ ÷ G = S + 1"** replaces a copy with real work, and the Test's follow-up is now practiced.
- **Unit 1 Test "Which equation tells the story?"** now matches Practice exactly.
- **Two-step answers** are spread (none over 40%), and an added number never equals step 1's answer.
- **Shared code:** `layout: "terms"`, `layout: "equation"`, `hintFill`, `SignPick` and `EquationCheck` are used only by this lab. The new CSS is scoped with `:has(.eq-build, .eq-terms)`, so no other lab changes.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`; not edited)

1. (C5-01; all grades; source MG7 Division round 5.) "No word next to a blank may change with the blank's answer: singular / plural ('☐ group' vs '☐ groups'), 'a' / 'an', 'is' / 'are'. After a blank, use the form that fits every answer (usually the plural). The brute force renders each frame for every answer value and flags any text that differs."
2. (C5-05, C5-06; all labs with Test no-repeat; source MG7 Division round 5.) "A Test redraw (no repeated words or facts) must not change a Yes/No slot's answer or narrow a slot's pool. Draw Yes/No once per sitting, and draw narrow-pool slots first. After any change to the no-repeat rule, re-run every Yes/No slot (40–60%) and every slot's top answer (under 40%)."
3. (C5-02; all grades; source MG7 Division round 5; extends 'Replays and explains never show a later answer'.) "This also covers the ask pictures of the boxes BEFORE it: a running total or label that equals a later box's answer must not be on any earlier box's ask picture in the same Check question."
4. (C5-10; all labs; source MG7 Division round 5.) "A layout that changes for one step (picture above the steps) is applied to the whole problem, so the picture and the step card never jump between steps."

## 8. What I could not check

- **Real iPad:** the on-screen keyboard over the one-line equation in landscape (with the picture above, the row sits about 625 px down at 1180 × 820), and how the 44 px sign buttons feel on glass.
- **Real speech:** the "sign," reading and the new captions (English checker's lane).
- **Show me playback past its first frame:** in the headless browser it is paced by speech, so it stayed on step 1. The start frames were checked on screen; the rest was checked in code.
- **The full shell gating** (Explore → Check → Practice, retry debts) was not re-walked. The pieces were mounted in the real shell layout with the rail, and the gating code is unchanged since round 4.
- **Module Test question 11 on screen:** my Test walker did not reach it. Its text is unchanged since round 4, and it was checked by brute force only.
- **Real students.**
