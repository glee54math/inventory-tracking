# MG7 Division & Word Problems: round 6 curriculum review (final re-review)

- **Lab:** MG7 Division & Word Problems (`MG7/MG7_DivisionAndWordProblemsLab.tsx`, `MG7/DivisionAndWordProblemsLab/`), 4 units
- **Round:** 6 (final; re-review of the round 5 fixes, then the code changed in round 5) · **Date:** 2026-12-09 · **Reviewer:** math-lab-curriculum-design-checker
- **Grade band assessed:** 2nd–3rd (a grade 3 lab: short sentences with pictures; words that were taught may be asked). iPad, read-aloud, iPad keyboard (no number pad).
- **Read first:** `round-4-context.md` (Mr. Lee's 2026-12-09 decisions, kept), `round-4-merged.md` ("Decided (review)" rows are decisions now), `round-5-merged.md`, `round-5-fixes.md`. No round 6 English report was read.
- **Not re-opened (decided earlier):**
  - Estimation (3.OA.8 "assess reasonableness") was removed by Mr. Lee. It is a known gap only.
  - Follow-ups whose answer is printed in part 1 as a fact-family twin ("The other way: 56 ÷ 7" after "Find 56 ÷ 8") were accepted in round 3 (C3-39 A).
  - The third, random blank of a groups sentence (the C) is a copy by design (C4-04 B).
  - "7 groups of 3" in a "groups of 7" sentence is a miss with its own reason (round 4).
  - Practice may still blank the 5 / 10 because step 1 settles it (E5-58 A).
- **Evidence:**
  - Code read: every file changed in round 5 (`dwLogic`, `dwKit`, `FactFluency`, `FactFluencyTest`, `WhatDivisionMeans`, `WhatDivisionMeansTest`, `UnknownFactor`, `TwoStepWordProblems`, `ModuleTest`, the `divFactScene` frames in `dwScenes`, the `StepProblem` class and its `lab-base.css` rule).
  - My own brute-force script, bundled from the real unit files (scratchpad `r6c/bf.tsx`):
    - every Practice kind × 20,000 draws (answer spread) and × 5,000 draws (answer printed before its step);
    - 20,000 sittings of each Unit Test and of the Module Test;
    - 5,000 sittings for the groups-sentence checks.
  - A temporary harness page on the running dev server: the real shell (in a `StudentProvider` with no student) for the Checks and Tests, and the real `StepProblem` inside the shell's rail layout for Practice. Playwright at iPad sizes. The harness is deleted.
  - Screenshots: `screenshots/round-6/`.

## 0. Status of last round's fixes (round 5 merged list: 17 rows, all Fix)

| ID | Round 5 item | Status | Evidence |
|---|---|---|---|
| C5-01 | "☐ group of" gave away a take-away / count-on of 1 | **Fixed** | 71 blank places checked over 5,000 draws of every Practice kind and 5,000 sittings of every Test. No word next to a blank changes with its answer. The one flag is the "+" / "−" sign before the C blank in squares; it is not a cue, because the C is printed at the end of the same sentence. On screen: "63 = 10 groups of 7 − ☐ groups of 7 = ☐ groups of 7" (`u3_tens_groups_after_blank_1180x820.png`). |
| E5-58 | Test groups sentence had several true fillings | **Fixed** | 35,074 Test groups sentences: the start number was a blank **0** times, a sentence had more than one true filling **0** times, and the count-on / take-away was printed **0** times. On screen: "Find 56 ÷ 8. … 56 = 5 groups of 8 + ☐ groups of ☐ = ☐ groups of 8" and "81 = 10 groups of 9 − ☐ groups of ☐ = ☐ groups of 9" (`u3test_q4_1180x820.png`, `u3test_q6_1180x820.png`). |
| C5-02 | Check Q2 part 3 copied "12" from the picture | **Fixed, but caused a new problem** | "How many cookies are on 4 plates?" (24) is one step past the picture, and the nudge is good (`u1_check_q2_part3_miss2_820x1180.png`). However, its Look here opens a Watch example where 4 plates hold **12** cookies (C6-01). |
| C5-03 + E5-63 a | Story B printed Story A's equation | **Fixed** | "Story B: put 3 on each plate. How many plates?" The equation now comes only in the show-it ("Story B has the same equation: 18 ÷ 3.") (`u1_twostories_storyB_ask_1180x820.png`). Two misses, then Show me, work. |
| C5-04 | "Square facts (7 groups of 7)" printed the answer | **Fixed** | The title is "Square facts" (`FactFluency.tsx:377`). The brute force finds no title leak. |
| C5-05 | Module "one more row" Yes/No was Yes 38% | **Fixed** | 20,000 sittings: every Yes/No slot in every Test is 49.5–50.9%. Module Q18 is 50.2%. |
| C5-06 | Unit 1 Test hard share answered 10 in 57% | **Fixed** | The slot's top answer is now under 40% (it is no longer flagged in 20,000 sittings). |
| C5-07 | Title "The total is missing" gave the decision | **Fixed** | The tab is "Find the missing number" (`u2_missingtotal_story_step2_820x1180.png`). "Multiply" now appears only in the hint, the reasons and the wrap-up. |
| C5-08 + E5-63 c | Check Q4 printed the take-away | **Fixed** (small Polish note in C6-02) | Walked in the real shell at 820×1180. Box 2 is "36 = 10 groups of 4 − ☐ groups of 4", asked on the 10 groups with nothing slashed (`u3_check_q4_box2_ask_820x1180.png`). A wrong 4 gets "That is 40 − 36. How many groups of 4 is that?" Box 3 is asked on the slashed row with no "9" printed (`u3_check_q4_box3_ask_820x1180.png`). The Look here line is "Start with 10 groups. Then take away groups." One reason names the next box's answer (C6-02). |
| C5-09 | ÷ 1 and 0 ÷ ended on a copy | **Fixed** | "7 ÷ 1 …" and "0 ÷ 6 …" end on "Solved it!" after one step (`u3_easy_div1_done_820x1180.png`, `u3_easy_zero_done_820x1180.png`). The Unit Test slot is one part ("0 ÷ 5 … Next question", `u3test_q10_1180x820.png`). |
| E5-59 | Story draw jumped to "Now this one" with no equation | **Fixed** | "3 × 7 = 21. The story is 21 ÷ 3 = 7." comes before "Now this one: ☐ ÷ 3 = 8" (`u2_missingtotal_story_step2_820x1180.png`). |
| E5-60 | "56 = ? groups of 7" read "what number groups" | **Fixed** (in code) | `data-tts-say="56 equals how many groups of 7?"` on the header and on the picture's work line (`FactFluency.tsx:465`, `dwScenes.tsx` `row1`). Real speech is not checked here. |
| C5-10 | Layout jumped after the equation step in landscape | **Fixed** (small side effect, C6-03) | 18 of 18 measures: 3 kinds × 1180×820, 1133×744, 1366×1024, 1024×1366, 820×1180, 744×1133, with the unit rail. Column count, picture x / width and step column x / width are the same at the start, on the equation step and after it. Page width = screen width, and the equation row fits. Only this lab uses `layout: "equation"`, so no other lab changes. |
| E5-61 a–c | Missing-total wording | **Fixed** (in code) | `UnknownFactor.tsx:99, 607, 613`. |
| E5-62 | "Altogether means in all." after the question | **Fixed** | `TwoStepWordProblems.tsx:102`. |
| E5-63 b | "That is 63 ÷ 9." | **Fixed** | "The number of groups is 63 ÷ 9." (`FactFluency.tsx:165`). |
| E-out-of-lane | Module Test had no equation pick | **Fixed** | Module Q2: "Max shares 40 stickers equally into 4 bags. Which equation tells the story?" (40 − 4 / 4 ÷ 40 / 40 ÷ 4), then "How many stickers go in each bag?" (`module_q2_820x1180.png`, `module_q2f_820x1180.png`). The total is still 25. |

**Totals:** 17 rows. **Fixed: 16. Fixed, but caused a new problem: 1** (C5-02 → C6-01, Minor). **Not fixed: 0.**

Other checks, all passed:
- **Tests (20,000 sittings each):** 0.00% of sittings print another question's fact, and 0.00% repeat a prompt, in all 4 Unit Tests and the Module Test.
- **Test slots over 40%:** only the slots that cannot go lower:
  - "Think in tens" answers 8 or 9 (50.0% / 50.2%).
  - The share-twice equation's friends number is 2 in 52.4%. It is copied from the story into the equation, so it is not a guessed answer (the fixer's note).
- **Practice spreads:** the same by-design list as round 5:
  - 0 ÷ C is always 0.
  - "Think in tens" with 10 groups is always 10.
  - 8 / 9 is about half and half.
  - 81 is the only square on the tens path.
  - The skip-counted squares are 3 or 4.

## 1. Verdict

**Ready for students.** All 17 round 5 fixes landed, and 16 are clean. No Blocker or Major is left.

The one new issue is Minor (C6-01). The Check's new "How many cookies are on 4 plates?" has a Look here that plays a Watch example where 4 plates hold 12 cookies. A stuck student may copy 12. The third try's show-it still gets them to 24, so nobody stays stuck.

## 2. Top 5 changes (all optional; none blocks students)

1. **C6-01:** Give Check Q2 part 3 a Look here line that fits it ("Look here. Every plate gets the same number."), and a reason for 12 ("12 is 2 plates. Count 4 plates: 6, 12, 18, 24.").
2. **C6-02:** In Check Q4 box 2, don't say "9 groups are left" (box 3's answer). Say "Count only the jumps back from 40 to 36." Do the same for Q1 box 2's "That is all the groups."
3. **C6-03:** In iPad landscape, cap the picture's height on two-step problems so the first step's Check button starts on screen (at 1133×744 it starts at y 769).
4. **C6-04:** "Share, then one more step": redraw when the answer equals the printed total (0.2% of draws).
5. **C6-05:** In Practice groups sentences with the start as a blank, give a true but different start ("6 groups + 1 group") its own reason instead of "check each one".

## 3. Scorecard

Layers: 1 Standards/sequence, 2 Audience, 3 Learning arc, 4 Getting unstuck, 5 Pictures, 6 Math accuracy, 7 Mastery, 8 Device.

| Unit | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| 1 What Division Means | Strong | Strong | Strong | OK (C6-01 Look here) | OK | Strong | Strong | Strong |
| 2 Division and Missing Numbers | Strong | Strong | Strong | Strong | Strong | Strong | Strong | Strong |
| 3 Division Facts | Strong | Strong | Strong | Strong | Strong | Strong | Strong | Strong |
| 4 Two-Step Word Problems | OK (estimation removed by decision) | Strong | Strong | Strong | Strong | Strong | Strong | OK (C6-03, landscape fold) |
| Tests / Module | Strong | Strong | Strong | n/a | Strong | Strong | Strong | Strong |

## 4. All findings

### Unit 1: What Division Means

**C6-01 · Minor · Layer 3 / 4 (checklist "Look-here lines fit their step") · Check Q2 part 3, "How many cookies are on 4 plates?" (`WhatDivisionMeans.tsx:118–128`; LOOK.groups `:44`; Watch `exGroups` `:30–37`) · caused by the C5-02 fix**
- **What happens:** after two wrong tries, "Look here!" opens the Watch's "Make groups of 3: 12 cookies" example. The line is "Look here. Fill a plate. Then count the plates."
  - That line is about counting plates. The question asks for cookies.
  - The example ends on "12 in groups of 3 is 4 groups … Here 4 is the number of plates." So the Watch shows **4 plates holding 12 cookies**, under a question that asks how many cookies are on 4 plates (`u1_check_q2_part3_lookhere_later_820x1180.png`).
- **Who it hurts:** the first-timer, and the guesser who copies a number that matches the words ("4 plates"). They type 12.
  - 12 has no reason of its own (`why` covers 6, 18, 4, 3 and 10), so they get the general nudge again.
  - The third try's show-it ("6, 12, 18. One more plate of 6 makes 24.") does get them unstuck.
- **Also (Polish):** that show-it replays only the 3 plates. The 4th plate is in words only.
- **Fix:**
  - Change part 3's `look` to a line that fits: `{ ...LOOK.groups, say: "Look here. Every plate gets the same number." }`. Or point it at the "count" spot of the share example ("Count one plate").
  - Add `12: "12 is 2 plates. Count 4 plates: 6, 12, 18, 24."` to `why`.
  - Optional: give the show-it one more frame with a 4th plate of 6 (the scene has room on the right).

### Unit 3: Division Facts

**C6-02 · Polish · Layer 7 (checklist "a reason never confirms a later box's answer", from E4-42) · Check Q4 box 2 (`FactFluency.tsx:292`) and Q1 box 2 (`:155`)**
- **Q4 box 2:** a student who types 9 into "36 = 10 groups of 4 − ☐ groups of 4" is told "9 groups are left. How many groups are taken away?". That confirms box 3's answer (9) before box 3 is asked (`u3_check_q4_box2_miss9_820x1180.png`).
- **Q1 box 2:** the same happens for a student who types 7 into "63 = 5 groups of 9 + ☐ groups of 9": "That is all the groups." This one was already there before round 5.
- **Why only Polish:** the student found that number on their own. It is not a copy. But it makes box 3 a confirmation rather than a step.
- **Fix:**
  - Q4: `"Count only the jumps back from ${10 * C4} to ${N4}. How many groups is that?"`
  - Q1: `"Count only the groups after 5: ${F1} to ${N1}."`

**C6-05 · Polish · Layer 6 · Practice groups sentence with the start blank ("5 groups and more", "Think in tens", framed squares; `groupsWhy`, `FactFluency.tsx:388–408`)**
- In Practice, about 1 in 3 framed draws blank the 5 / 10 (allowed by E5-58 A, because step 1 and the prompt "Count on by 4s from 20" set the start).
- A student who writes a different true sentence, e.g. "28 = 4 groups of 4 + 3 groups of 4 = 7 groups of 4", gets only the engine's "check each one". That student is right about the math and wrong about the strategy.
- **Fix:** in `groupsWhy`, when the start slot is a blank and the typed start ≠ 5 (or 10) but the sentence is true, return "That is true. Start from the fact you know: 5 groups of 4 is 20." (10 groups for "Think in tens").

### Unit 4: Two-Step Word Problems

**C6-03 · Polish · Layer 8 (Device) · iPad landscape, one-column two-step problems (`lab-base.css:1611–1623`) · side effect of C5-10 (and C4-01)**
- The whole problem is now one column on wide screens (C5-10 is fixed: nothing jumps). On draws with a picture, the picture box comes first and is mostly empty below the groups.
- That pushes the first step down. Measured at the start of the problem:

  | Size | Picture box height | First step's Check button bottom | Screen height |
  |---|---|---|---|
  | 1133×744 | 358 px | **769 px (off screen)** | 744 |
  | 1366×1024 | 248 px | 629 px | 1024 |
  | 1180×820 | 44 px (words-first draw) | 455 px | 820 |

- Screenshot: `u4_multfirst_eqstep_1180x820.png` (picture draw: the step's row starts at y ≈ 640).
- Later steps scroll the picture off screen. That is the same as portrait in every lab, so it is not new to students. But in landscape the iPad keyboard leaves even less room.
- **Fix:**
  - Under `@media (min-width: 1041px)`, give `.problem.has-eq-step .problem-visual` a `max-height` of about 38vh, with the scene scaled to fit (`svg { max-height: 100%; width: auto }`).
  - Or let the scene's empty lower half collapse (size the SVG to its tallest frame's content).
  - Re-measure: the first step's Check button is on screen at 1133×744.

**C6-04 · Polish · Layer 7 (checklist "No answer before its step") · "Share, then one more step" (+), Practice and Unit 4 / Module Tests (`dwLogic.ts:341–350`)**
- `drawDivFirst("+")` can make the answer L = S + c equal the printed total N (e.g. "Ana shares 12 stickers equally into 3 bags … then she puts 8 more in 1 bag": 4 + 8 = 12).
- The brute force finds it in 0.2% of Unit 4 Test and Module sittings.
- **Fix:** add `L === N` to the redraw condition at `:349`.

### Tests and Module Test

No new findings. (See §0: 0.00% fact leaks, 0.00% repeated prompts, every Yes/No slot 49.5–50.9%. The Module equation pick matches Practice and the Unit 1 Test.)

## 5. Persona walkthrough highlights

1. **The procedure-follower, Unit 3 Check Q4 (real shell, 820×1180).**
   - He used to read "− 1 group of 4" and type 10 − 1.
   - Now box 2 asks the take-away over 10 plain rows. His first guess, 9 (the quotient he knows), gets "9 groups are left. How many groups are taken away?". He then types 4 (40 − 36) and gets "That is 40 − 36. How many groups of 4 is that?". On his third try he types 1.
   - Each reason sends him back to the jumps. The first one also tells him box 3's answer (C6-02, Polish).
   - The miss before the Watch had played locked the Check and played the "27 ÷ 3: think in tens" Watch from "Start with 10 groups" (`u3_check_q4_box2_miss9_820x1180.png`). That is the right example for this box.
2. **The first-timer, Unit 1 Check Q2 part 3.**
   - She types 12. The nudge "Each plate has 6. 6, 12, 18, then one more 6." is clear.
   - She types 12 again. "Look here!" plays "Make groups of 3: 12 cookies", which ends on 4 plates and 12 cookies.
   - On her third try the show-it gives "One more plate of 6 makes 24." She gets there, but the Look here pulled her the wrong way first (C6-01).
3. **The student with a gap (divides when she hears "share"), Unit 2 "Find the missing number".**
   - The title no longer tells her to multiply.
   - "Ana shares some marbles equally into 3 cups. Each cup gets 7. How many marbles does she share?" She types 21 after the hint, then reads "3 × 7 = 21. The story is 21 ÷ 3 = 7." before "Now this one: ☐ ÷ 3 = 8". That link between the story and the bare equation is now explicit.

## 6. What's working well

- **Groups sentences are honest.** No word next to a blank depends on its answer. Every Test sentence has exactly one true filling. The count-on / take-away and the total are always blanks.
- **Check Q4 now matches Q1** (fact you know → the strategy's own number → the total → the other way), with a picture that shows the take-away only after it is answered.
- **Tests are clean on every measure this lab has been held to:**
  - no fact or prompt repeated;
  - Yes/No slots at 50%;
  - narrow pools drawn first, so no slot leans on one answer;
  - "Which equation tells the story?" is in Unit 1 Practice, the Unit 1 Test and the Module Test, in the same form.
- **The two-step layout holds still** at 6 iPad sizes with the rail. The one-line equation fits everywhere.
- **Easy facts no longer end on a copy;** squares, ÷ 1 and 0 ÷ end where the thinking ends.
- **Shared code:** `has-eq-step` applies only to problems with a `layout: "equation"` step. Only this lab has one (the only other "EquationCheck" match in the codebase is an unrelated component name in MG5).

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`; not edited)

1. (C6-01; all grades; source MG7 Division round 6; extends "Look-here lines fit their step".) "A Look here never opens a Watch example whose result answers the Check question's own words with a different number (the question asks 'cookies on 4 plates' and the Watch ends on '4 plates, 12 cookies'). Read the Watch step's last caption against the question: if the same words appear with another number, point elsewhere or add a reason for that number."
2. (C6-02; grades 2+; source MG7 Division round 6; widens the E4-42 rule from "fact you know" boxes to every box.) "In a Check question with several boxes, no box's wrong-answer reason states a later box's answer, even when the student typed it."
3. (C6-03; all labs; source MG7 Division round 6.) "When a layout puts the picture above the steps on a wide screen, measure the first step's Check button at the smallest landscape size (1133×744, with the rail) on a picture draw: it must be on screen without scrolling."

## 8. What I could not check

- **A real iPad:** the on-screen keyboard over the one-line equation in landscape, and how the 44 px sign buttons feel on glass.
- **Real speech:** "56 equals how many groups of 7?" and the new lines (English checker's lane).
- **Show me past its first frames:** in the headless browser, playback is paced by speech, so it stayed on its first steps. The start frames and the frame order were checked in code (each round 5 show-it starts one frame before its action).
- **The whole Module Test on screen:** my Test walker stopped at question 6 (a question type it could not answer blindly). Q2 (the new equation pick) was checked on screen, and the rest by brute force.
- **Real students.**
