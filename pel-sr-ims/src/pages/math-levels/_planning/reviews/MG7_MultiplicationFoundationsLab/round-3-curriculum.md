# MG7 Multiplication Foundations: curriculum review, round 3 (final re-review)

- **Lab:** MG7 Multiplication Foundations (`MG7/MG7_MultiplicationFoundationsLab.tsx`, `MG7/MultiplicationFoundationsLab/`), plus the shared Test engine `shared/engine/UnitTest.tsx` (changed in round 2, C2-01 A).
- **Round:** 3, re-review of the round-2 fixes (`round-2-merged.md`, `round-2-fixes.md`, including its "noticed, not fixed" and "out of my lane" notes).
- **Date:** 2026-12-06
- **Reviewer:** math-lab-curriculum-design-checker. I worked separately from the English checker.
- **Grade band assessed:** 2nd–3rd. Students work at grade-3 level on an iPad, with read-aloud on, and type on the iPad keyboard.
- **Mr. Lee is away.** Choices that are a trade-off are marked **"Lead's decision"**.
- **Assumptions:**
  - The lead's round-1 and round-2 calls are settled (the turned row count, the twin's other number, "the 6s column" named in one column form, the row size in the U1 Rows hint).
  - Unit 6 (Tens) and the Fact Warm-up did not change in round 2, so I did not re-walk them.
- **Evidence (all scripts in `scratchpad/mg7r3/`, rebuilt from the current files):**
  - `brute.tsx` (round-2 script, re-run: 3,000 draws per Practice bucket, 20,000 sittings per Unit Test, 10,000 Module) → `brute_out.txt`. Same numbers as the fixer's `brute_out_r2fix.txt`.
  - `back.tsx` and `cross.tsx` (round-2 scripts, re-run, 5,000 / 20,000 sittings).
  - New `rep.tsx`: 100,000 sittings of every Unit Test and the Module Test, exact repeats and "same question with the numbers turned" repeats, and the top part-1 answer per slot → `rep_out.txt`.
  - New `hintpic.tsx`: for every Practice step, does the picture print the step's answer when the student taps "Show hint" before any try, or once the picture is on screen (after a miss on an earlier step)? → `hintpic_out.txt`.
  - New `caps.tsx` / `caps2.tsx`: every frame's caption, work line and picture labels for the Check pictures.
  - New `nm.tsx`: the near-fact follow-up vs. earlier answers.
  - Code reading of the engine lock, `KCheck.tsx` (`PickCheck` right-answer replay), `StepCheck.tsx` (`planVisual`, `Still`, `Show`) and every changed unit file.
  - The fixer's round-2 screenshots (`screenshots/r2_*`), looked at one by one.

---

## 0. Status of last round's fixes

The merged list has 23 rows, all **Fix**:
- **22 are Fixed.**
- **1 is Fixed, but caused a new problem** (C2-01 A, the Test lock: C3-03).
- **0 are Not fixed.**

The E2 rows are wording. I checked that each new line is in the code; the English checker judges the words.

| ID(s) | Status | Note |
|---|---|---|
| C2-01 (A) engine lock | **Fixed, but caused a new problem** | Part 1 is read-only once the follow-up shows; "← Back" is gone; "← Previous question" opens a two-part question on its follow-up; Retake clears the flags (`UnitTest.tsx` 93–100, 173–210, 325–335). The fixer's MG7 U5 and MG6 Area screenshots show it working. New problem: pressing "Next" on an empty part 1 (or one mis-tap on a part-1 choice) now locks it for good (C3-03). |
| C2-01 (B) U5 even/odd order | Fixed | `back.tsx`: U5 Patterns 2.00 → **0** per sitting. U4 (1.00) and Module (0.44) remain by design and are now closed by the lock. Practice words draws ask even/odd first. New, separate issue on the same question: "even" is right 75% of the time (C3-04). |
| E2-29 a–f | Fixed | All six lines are in the code. |
| C2-02 | Fixed | The 2–3-row slot asks the pink part first, C ≥ 7; no slot answer above 40% (brute). |
| C2-03 | Fixed | 9s digit step: 7 values, top "1" 16% (brute). m is below the picture's last row. |
| C2-04 | Fixed | Column sequence starts at 2 × k or later; `samePrompt` 0%. |
| C2-05 | Fixed | Ask frame is the plain cut; the grey row comes only after a miss or hint (screenshots `r2_*_u3_checkcut_*`). |
| C2-06 | Fixed | Key Idea line and the "Two boxes" Watch tab are in (screenshot `r2_820x1180_u2_watch_two_boxes.png`). |
| C2-07 | Fixed | One third of "Three numbers" draws name "Do a × 2 first." |
| C2-08 | Fixed | U1 Rows: `prevSteps` 0%. |
| C2-09 | Fixed (verified, no change) | `r2_820x1180_u1_test_two_pictures_G8.png`: both pictures fit; Picture B wraps. |
| E2-30 | Fixed | "on each plate" stored with the pool. |
| E2-31, E2-32, E2-33, E2-34, E2-37 | Fixed | Lines present. |
| C2-10 | Fixed | "Kim has 2 bags. One has 9 marbles. The other has 4." (screenshot `r2_820x1180_u2_add_two_boxes_miss.png`). |
| E2-35, E2-36, E2-38, E2-39, E2-40, E2-41 + E2-42 | Fixed | Lines present. |

**Shared code (step 3).** The lock is in `UnitTest.tsx` only and has no lab-side props, so it behaves the same in every lab whose Tests use a follow-up: MG6 Area, Fractions, Place Value; MG7 Multiplication, Division, Quadrilaterals, Time. The fixer checked MG6 Area in the browser (finishes and grades). The new problem C3-03 applies to all of them.

**Round-2 notes for round 3 (answered):**

| Note | Answer |
|---|---|
| U4 Check Q4: the right-answer replay vs. the later steps | **Confirmed, and wider:** 7 Check questions in Units 1–5 show their follow-ups' answers right before asking them (C3-01). |
| U4 Check Q2: "Take away 1 row of ☐" copies the 7 from the step above | Not a finding. The step checks the idea (a row of 7, not 10), and the "10" reason handles the trap. Same as the settled "concept in the prompt" cases. |
| U3 "Three numbers", a = 9 gives 18 skip counts | a = 9 can't be drawn (`mfLogic.ts:86`: a is 2, 3, 4, 6 or 7). The longest is a = 7: "14 rows of 5", 14 skip counts. Polish (C3-08). |
| U5 Practice `ruleCheck`: the miss show-it prints the product the next step asks | Confirmed. Minor (C3-06). |
| U5 Test even/odd: "even" right ~75% | Confirmed: 75% and 76% in the two slots, 75% in the Module slot. Minor (C3-04). |
| "5 × 2 × 2. Do 2 × 2 first." | Correct math. Polish, folded into C3-08. |

---

## 1. Verdict

**Ready after one fix.** Every round-2 fix worked. No Test prints another question's answer, nothing repeats in 100,000 sittings of the Module Test, and the "← Back" copy route is closed for every lab.

The one Major problem is in the Checks for Understanding. In 7 of the 20 Check questions in Units 1–5, the picture that plays after a right answer shows the next steps' answers, and the student types them seconds later. Examples: "Mia says 6 × 7 = 48. Is she right?" replays "5 × 7 = 35 … = 42", then asks "5 × 7 = ☐" and "6 × 7 = 35 + 7 = ☐". So the Check doesn't really check those steps.

## 2. Top changes

1. **Stop the Check pictures from showing the next answers (C3-01).** Mostly: move the Yes/No to the end, or end the show-it one frame earlier. The exact change for each question is in the finding.
2. **In U2 Practice, ask "How many in all?" over a picture without the running count (C3-02).** Right now "Show hint" shows "7, 14, 21" over the bags.
3. **Don't let an empty part 1 lock on a Test (C3-03).** Gray out "Next" until part 1 has an answer.
4. **Make the U5 Test even/odd question 50/50 (C3-04).** One slot odd, one even. This also stops "6 × 8" and "8 × 6" both appearing in one sitting.
5. **Give the last three Practice two-button steps a show-it on a wrong tap (C3-05),** and stop the `ruleCheck` show-it before the product (C3-06).

## 3. Scorecard (changed parts and the new checks)

| Unit | Standards | Audience | Arc | Unstuck | Pictures | Math | Mastery | Device |
|---|---|---|---|---|---|---|---|---|
| 1 What × Means | Strong | Strong | **Weak: Check Q2/Q3 show the next answers** | OK: "Which picture?" has no help picture | Strong | Strong | Strong | OK |
| 2 Word Problems | Strong | Strong | **Weak: Check Q1/Q2 show the next answers** | OK: "Add or multiply?" has no show-it on a miss | OK: hint picture prints the total | Strong | Strong | OK |
| 3 Turn / Break | Strong | Strong | **Weak: Check Q4 prints 40 before "8 rows of 5 = ☐"** | Strong | Strong | Strong | Strong | OK |
| 4 Facts | Strong | Strong | **Weak: Check Q4 replays 35 and 42** | Strong | Strong | Strong | Strong (Test lock works) | OK |
| 5 Patterns | Strong | Strong | **Weak: Check Q2 replays "6 is even"** | OK: one two-button step has no show-it | OK: `ruleCheck` miss shows the product | Strong | OK: even/odd Test slots 75% "even" | OK |
| Test engine (all labs) | – | – | – | – | – | – | Strong: copy route closed | OK: an empty part 1 locks (C3-03) |

---

## 4. All findings

### Checks for Understanding (Units 1–5)

**C3-01 · Major · Layer 3 / 7: in 7 Check questions, the show-it picture (played after every right answer) or the ask picture shows the next steps' answers**
- **Who it hurts:** every persona, but most the procedure-follower. They pass the Check by copying the numbers they just watched, so the Check never tests the strategy steps.
- **Where to look:** Unit → Explore → "Check for Understanding" → answer the question right → watch the picture replay → read the next box.
- **How often:** every student, every time. The replay plays after every right answer (`PlayShowOnRight` wraps every unit's Explore, `MG7_MultiplicationFoundationsLab.tsx:353`; `KCheck.tsx:331–333`). The follow-up box opens only after the replay ends (`useCompleteWhenSettled`). A wrong tap plays the same pictures, with the voice reading the numbers. (The shell comment at line 33, "only Unit 6 uses KCheck", is out of date: Units 1–5 use `PickCheck` / `TypeCheck` too.)
- **Evidence** (frame captions and labels from `mg7r3/caps.tsx`):

  | Check | Question that plays | What the replay or picture shows | Next box (answer) |
  |---|---|---|---|
  | U1 Q2 (`WhatMultiplicationMeans.tsx:93–127`) | "Lee says this picture is 5 × 2." No → replay fill → write | "Skip count by 5s: 5, 10." / "We write 2 × 5." | "Skip count by 5s: 5, ☐" (10); "☐ × 5 = 10" (2) |
  | U1 Q3 (`:132–160`) | "Skip count by 3s: 3, 6, 9, ☐" (the prompt itself; replay label "3 in each row") | 3 | "4 × ☐ = 12" (3). The same copy C2-08 fixed in Practice. |
  | U2 Q1 (`MultiplicationWordProblems.tsx:125–140`) | follow-up "Which one fits?" 3 × 6 → replay fill → write | "Skip count by 6s: 6, 12, 18." | "Skip count by 6s: 6, 12, ☐" (18) |
  | U2 Q2 (`:151–176`) | "Which one fits? 4 × 5" → replay group → write | "5, 10, 15, 20". **Also the ask picture of the next box** (`ask: q2.at.write`, line 167) keeps the labels 5, 10, 15, 20 on screen | "4 × 5 = ☐" (20) |
  | U3 Q4 (`PropertiesOfMultiplication.tsx:209–260`) | "Now do 4 × 2 first. Do you still get 40?" Yes → replay other → same | "Or do 4 × 2 first: 8 rows. 8 rows of 5 is 40 too." The prompt itself also says 40. | "4 × 2 = ☐ rows" (8); "8 rows of 5 = ☐" (40) |
  | U4 Q4 (`OneDigitFactsFluency.tsx:173–215`) | "Mia says 6 × 7 = 48." No → replay known → total | "The top 5 rows: 5 × 7 = 35." / "35 + 7 = 42. So 6 × 7 = 42." | "5 × 7 = ☐" (35); "6 × 7 = 35 + 7 = ☐" (42) |
  | U5 Q2 (`PatternsInTheTable.tsx:96–130`) | "Lee says every answer in the 3s column is odd." No → replay ask → result | "2 × 3 = 6. So 6 is even." | "2 × 3 = ☐" (6); "Is 6 even or odd?" (even) |

  This breaks the checklist line "No answer before its step … show-it work lines". The same "answer shown before its box" problem was rated Major in round 2 (E2-29, six nudge lines).
- **Fix** (keep the right-answer replay; it is Mr. Lee's rule). Each show-it should stop before the next box's number, or the Yes/No should move after the typed steps:
  - **U4 Q4:** use the Practice near-fact order. "6 × 7. Start with 5 rows. 5 × 7 = ☐" → "1 more row. 6 × 7 = 35 + 7 = ☐" → "Mia says 6 × 7 = 48. Is she right?" → "Mia mixed it up. 48 is 6 × ☐".
  - **U3 Q4:** "Now do 4 × 2 first. 4 × 2 = ☐ rows" → "8 rows of 5 = ☐" → "Is it the same total as 4 × 10?" (Yes/No last; its show-it other → same then repeats work already typed).
  - **U5 Q2:** `showPicture` plays ask → **join** (not result); show line "Watch: 2 groups of 3. The left-overs pair up. Nothing is alone." The "2 × 3 = ☐" box stays on at.join. "Is 6 even or odd?" shows join → result. This is the same change the fixer made in Practice for C2-01 B.
  - **U2 Q2:** `showPicture` plays group → group ("Each row is a group of 5"). The "4 × 5 = ☐" box is asked on `at.group` (not `at.write`); its show-it still plays skip → total.
  - **U2 Q1:** swap the two follow-ups: "Skip count by 6s: 6, 12, ☐" first, then "Which one fits the story?".
  - **U1 Q2:** `showPicture` plays one → fill ("2 bags. 5 in each bag."). The "☐ × 5 = 10" box then makes the student count the bags.
  - **U1 Q3:** step 2 becomes "Skip count the rows. How many dots in all?" (as C2-08 did in Practice). Its picture plays count → skip (not from `group`, whose label says "3 in each row").
  - Re-check with a script that every Check box's answer is not in the caption, work line or labels of the frames played or shown just before it.
- **Lead's decision (Mr. Lee away):** the per-question fixes above (recommended), or turn the right-answer replay off for Units 1–5 only. Turning it off is simpler, but it breaks the "CFU plays on right" rule, and a wrong tap would still show the answers.

### Unit 2 Word Problems (Practice)

**C3-02 · Minor · Layer 5: the "How many in all?" picture prints the running count up to the answer as soon as it appears**
- **Who it hurts:** the guesser. They tap "Show hint" before trying and copy the last number.
- **Where to look:** Unit 2 → Practice → "Equal groups" (or "Rows", "Each bag holds", "Add or multiply?" multiply draws) → answer step 1 → on "How many marbles in all?" tap "Show hint". The bags appear with "7, 14, 21" under them.
- **Evidence:**
  - `hintpic_out.txt`: the hint picture, and the ask picture once the picture is on screen (after any miss on step 1), shows the answer in **100%** of groupsStory, arrayStory and sizeFirst draws and **47%** of addOrMultiply draws (the multiply half).
  - The cause is the plan `{ ask: at.write, … }` (`MultiplicationWordProblems.tsx:325, 349–350, 429–430`). The `write` frame keeps the skip-count labels.
  - A hint means no clean solve, so stars stay honest. But the hint ("Skip count by 7s") is pointless when the count is already done on screen. The self-learning rule flags help that is complete and copyable before any try.
- **Fix:** ask the product step on the frame before the count:
  - bags: `ask: at.fill`, ring the first bag on a miss;
  - rows: `ask: at.group` ("7 in each row");
  - Show me still plays skip → total.
  - Check that the Look here stop frames don't print the total either.

**C3-05 · Minor · Layer 4: three Practice two-button steps don't play a show-it on a wrong tap**
- **Who it hurts:** the guesser. After a wrong tap the only other button is right, so they learn nothing from the miss.
- **Evidence:** these plan entries have no `playOnMiss`, so a wrong tap only rings the picture (screenshot `r2_820x1180_u2_add_two_boxes_miss.png`: still picture plus hint text):
  - U2 "Add or multiply?", both branches (`MultiplicationWordProblems.tsx:428–429`, `453–454`).
  - U5 "Is T even or odd?" on the picture draws (`PatternsInTheTable.tsx:338–340`).
  - U1 "Which picture is G × N?" (`WhatMultiplicationMeans.tsx:343–370`), which has a still picture for every step. Its product step has no stuck picture or moving Show me either.

  This breaks the checklist line "Practice two-button steps teach … plays the step's show-it and keeps the same question".
- **Fix:**
  - Add `playOnMiss: true` to the first two (Add or multiply: b → notEq → join, or fill → write; even/odd: pairs → result).
  - For "Which picture?", give the problem a `planVisual`: on a miss, ring the picture with G bags and caption "G bags. G × N." Show me for the product skip counts that picture's bags.

### Unit 5 Patterns

**C3-04 · Minor · Layer 7: Test even/odd slots: "even" is right 75% of the time, and the two slots can ask the same fact turned**
- **Who it hurts:** the student with the gap "products are always even". They are right 3 times in 4 on the even/odd part.
- **Where to look:** Unit 5 → Test → questions 3 and 10 ("7 × 4. Is the answer even or odd?"); Module Test question 22.
- **Evidence:**
  - `PatternsInTheTableTest.tsx:41–46` draws a and b from 2–9 with no parity control. `rep_out.txt` (100,000 sittings): slot 2 "even" 75%, slot 9 76%, Module slot 21 75%. Practice is 50/50 (C1-23).
  - In **1.5%** of Unit 5 sittings the two slots ask the same fact turned ("6 × 8" and "8 × 6"). The checklist counts an order swap as a repeat. The Module Test has 0 repeats.
- **Fix:** like `yesNoSlots`: one of the two slots (random) draws an odd product (odd × odd, from 3, 5, 7, 9), the other an even one. Then the two never share a fact. The Module slot picks odd or even half each.

**C3-06 · Minor · Layer 5 / 7: `ruleCheck` Practice: a wrong tap plays a picture whose caption prints the product the next step asks**
- **Who it hurts:** the guesser, about half the time (one wrong Yes/No tap).
- **Where to look:** Unit 5 → Practice → "Even or odd? Check it." → tap the wrong button. The show-it ends on "3 × 5 = 15. So 15 is odd.", then the next box asks "3 × 5 = ☐".
- **Evidence:** `PatternsInTheTable.tsx:376–378` and `410–412`: `{ ask: at.ask, from: at.pairs, to: at.result, playOnMiss: true }`, then `{ ask: at.result, … }`. The fixer flagged this ("Noticed, not fixed").
- **Fix:** do the same as the round-2 even/odd fix:
  - the claim's show-it plays pairs → **join**;
  - the product step asks on `at.join` and its Show me plays join → result.
  - Do this in both forms (the fact claim and the column claim).

### Shared Test engine (all labs with two-part Tests)

**C3-03 · Minor · Layer 7 / 8: an empty part 1 (or one mis-tap on a part-1 choice) is locked for good**
- **Who it hurts:** any student who presses "Next" (or the keyboard's Return) before typing. On an iPad, Return on an empty box is easy to hit. Also any student whose finger slips on a part-1 choice ("even" / "odd"). This is new from C2-01 A. Before it, "← Back" let them fix it.
- **Where to look:** any Unit Test → a two-part question (U4 "6 × 8 = ☐", U5 "7 × 4. Is the answer even or odd?", U3 "Which is the same total…") → press "Next" with the box empty. The follow-up shows "Your answer:" with nothing, and there is no way back.
- **Evidence:**
  - `UnitTest.tsx:173` `next()` sets the lock without checking the input.
  - The "Next" button (line 340) and Enter (`StepProblem.tsx:784`) are always live.
  - A choice tap submits at once (`StepProblem.tsx:801`).
  - Affects MG6 Area, Fractions, Place Value and MG7 Multiplication, Division, Quadrilaterals, Time.
- **Fix:** on a question with a follow-up, part 1's "Next" is grayed out, and Enter does nothing, until every part-1 box has something typed. (A wrong answer still locks; that is the point.) For a part-1 choice, keep the one-tap pick, as on every other choice question.
- **Lead's decision:** also ask "Are you sure?" before a part-1 choice locks, or not. I lean no: it adds a step for every student, and every other choice question also takes one tap.

### Small items

**C3-07 · Polish · Layer 7: U4 near fact 9 × 9 with a right claim asks "9 × 10 = ☐" after the student typed "10 × 9 = ☐"**
- **Evidence:** `nm.tsx`: in 3.0% of near-fact draws the last box repeats an earlier answer (90). Cause: `OneDigitFactsFluency.tsx:338–339` (b = 9 → nb = 10).
- **Fix:** when a = b = 9, use the close fact below: "9 × 8 has 1 fewer in each row than 9 × 9. 9 × 8 = ☐" (72).

**C3-08 · Polish · Layer 5: "Three numbers", rows path: "14 rows of 5" is counted by 5s 14 times**
- **Evidence:**
  - a = 6 or 7 (`mfLogic.ts:86`) gives 12 or 14 skip counts in the hint and Show me (`PropertiesOfMultiplication.tsx:560`; picture "14 rows of 5. Skip count by 5s, 14 times: 70.").
  - The named path (C2-07) now comes up in a third of draws.
  - "5 × 2 × 2. Do 2 × 2 first." is right but reads oddly.
- **Fix:**
  - For 2a > 10, hint "10 rows of 5 is 50. Then 2a − 10 more rows of 5." It uses the unit's own break-apart idea.
  - Optionally leave a = 2 out of the named path.

**C3-09 · Polish · Layer 5: the new 9s digit step's Show me picture doesn't move**
- **Evidence:** `PatternsInTheTable.tsx:482`: `{ ask: stops[0], from: stops[0], to: stops[0] }`. The Show me is only the line "6 + 3 = 9. So 7 × 9 = 63." The Watch teaches the digit sums (`mfScenes.tsx:1328`), but the Practice picture doesn't point at them.
- **Fix:** on hint / Show me, ring the digit pairs of the rows already shown (1 8, 2 7, 3 6, …) with the caption "The digits add to 9."

---

## 5. Persona walkthrough highlights

- **Procedure-follower, U4 Check Q4:**
  - Taps No to "Mia says 6 × 7 = 48".
  - The picture replays "5 × 7 = 35 … 35 + 7 = 42".
  - Types 35 and 42 into the next two boxes without working them out.
  - The Check passes them on to Practice without ever testing the 5s-start strategy on 6 × 7.
- **Guesser, U2 Practice "Equal groups":**
  - Picks "3 × 7" and taps "Show hint" on "How many marbles in all?".
  - Sees 7, 14, 21 under the bags and types 21.
  - "Try one like it" comes. They do the same again.
  - No star (honest), but no skip counting either.
- **Student with a gap ("times makes even"), U5 Test:** taps "even" on both even/odd questions and is right on both 56% of the time. With the products typed right, that is likely two full questions.

## 6. What's working well

- **The Test copy route is closed in every lab.** Part 1 is read-only once its follow-up shows. The U5 even/odd question no longer prints part 1's answer at all.
- **No Test repeats.** 0 exact repeats in 100,000 sittings of every Unit Test and the Module Test, and 0 "turned" repeats in the Module Test.
- **No cross-question giveaways.** 0% of sittings print another question's product.
- **The round-2 pattern fixes make students produce numbers:**
  - the 9s digit step has 7 answers;
  - the column sequence never starts at its own answer;
  - the U3 2–3-row slot spreads over five answers.
- **The checkCut picture now teaches instead of telling.** The grey row comes only with help.
- **The "Two boxes" Watch closes the gap** between the Add stories and what was modeled.

## 7. Rule gaps (proposed for `math-lab-builder.md`; not applied)

1. **Check replays (all grades, from MG7 Multiplication round 3, C3-01).** Proposed builder line: "When a Check question has follow-up boxes, the pictures it plays (show-it on a miss, the replay after a right answer) and the next box's ask picture never show a follow-up's answer. End the show-it a frame earlier, or put the Yes/No after the typed steps." This could also be a line in the shared review checklist, since `PlayShowOnRight` is on in many labs. **Lead:** grade scope looks like all grades (every lab with the replay on).
2. **Ask frames for totals (all grades, from MG7 Multiplication round 3, C3-02).** Proposed builder line: "A step that asks a total is asked, and hinted, on a frame without the running count; the count appears only in Show me." Checking every step's hint picture (`hintpic.tsx`) should be part of the brute force, not only step 1's ask picture.
3. **Two-part Test inputs (all labs, engine, C3-03).** Not a builder rule; it belongs in the shared engine.

## 8. What I could not check

- The lab in a live browser this round. I relied on code reading, rendered frames and the fixer's round-2 screenshots. I took no new screenshots and made no harness page.
- The real iPad keyboard's Return key on an empty Test box (C3-03); I read it from the code.
- How the other six labs' two-part Tests feel with the lock. They share the code path; only MG6 Area was seen in a browser (by the fixer).
- Real iPad speech and real students.
