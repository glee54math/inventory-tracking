# MG7 Division & Word Problems: curriculum review, round 1

- **Lab:** MG7 Division & Word Problems (`MG7/MG7_DivisionAndWordProblemsLab.tsx`, `MG7/DivisionAndWordProblemsLab/`)
- **Round:** 1 (full review of the round-0 rebuild)
- **Date:** 2026-12-06
- **Grade band assessed:** 2nd–3rd (grade-3 audience on an iPad, read-aloud on, iPad keyboard; no number pad). Short sentences plus pictures; taught words may be asked.
- **Plan used:** `_planning/Grade-3/DivisionAndWordProblemsLab/plan.md`, overridden by the approved mockup (`mockup/index.html`) and Mr. Lee's `mockup/answers.json` (1A–14A except 8B; decision 7 had no letter, only the note about a ÷ Fact Warm-up Report; Unit 5 note "ask only: Do you need another step?").
- **Standing rules:** Mr. Lee's memory files (strategy first for facts, honest stars, Yes/No follow-ups, retry is never the same problem, etc.) and `math-lab-builder.md`.
- **Assumed:** read the code, the round-0 screenshots and a brute-force run (3,000 draws per Practice kind; 20,000 sittings per Unit Test and the Module Test; script in the scratchpad, not in `src/`). I did not drive the lab in a browser this round (see section 8).
- **Mr. Lee is away:** items marked **Needs the lead's decision** list the options; the lead decides.

---

## 1. Verdict

**Ready after fixes.** The rebuild follows the approved mockup closely and the teaching models are strong. The biggest problem is that the row pictures (Units 1–3) are **blank while the question is asked and stay blank after a miss**, so a stuck student gets no picture help until Show me. Next: some typed answers can be copied from someone's claim, and two Test skills (bare facts in Unit 3, rounding in Unit 5) are never practiced without help.

## 2. Top 5 changes

1. **C1-01** Draw something on every row picture's "asked" frame, and add a hint frame that changes on a miss (Units 1–3, Practice and Check).
2. **C1-02** When someone's claim is right, the next typed step must ask for different work (Unit 3 "One more row", Unit 5 "Is it about right?", and their Test questions).
3. **C1-16 / C1-20** Practice what the Test asks: bare division facts in Unit 3 (strategy as help), and the student doing the rounding in Unit 5.
4. **C1-13** Follow the "first number is the groups" rule from Multiplication in every `C × ☐ = N` picture and hint (Units 2 and 4).
5. **C1-07 / C1-19** Make the student choose the operation: Unit 1 "Which one tells the story?" can be answered by spotting the only true equation; Unit 5 "Share, then one more step" prints ÷ before the equation pick.

## 3. Scorecard

Layers: 1 Standards · 2 Audience · 3 Learning arc · 4 Getting unstuck · 5 Pictures · 6 Math · 7 Mastery · 8 Device

| Unit | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| 1 What Division Means | OK (arrays "how many in each row" missing) | Strong | OK | Weak (Rows picture blank) | OK | Strong | Weak (equation pick by truth; Test follow-up copies) | OK |
| 2 Division and Missing Factors | Strong | Strong | OK | Weak (blank row pictures in Check and Practice) | Weak (blank ask frames) | Weak (`C × ☐` read as groups of C) | OK | OK |
| 3 Division Facts | Strong | Strong | Weak (Test asks bare facts Practice never asks) | Weak (blank ask frames) | OK | Strong | Weak (claim copy; "9" every time in 10 rows) | OK |
| 4 Find the Missing Number | Strong | Strong | OK | OK | OK (layout predicts a Yes/No) | Weak (`C × ☐` read as groups of C) | OK | OK |
| 5 Two-Step Word Problems | OK (no + or − first step) | Strong | Weak (rounding on the Test only) | OK | Strong | Strong | Weak (claim copy; estimate is 10 half the time; operation printed) | OK |

---

## 4. All findings

### Whole lab

**C1-01 · Major · Layers 4, 5 — Row pictures are blank while asked and after a miss**
- **Who it hurts:** the student with a gap (can't yet see 28 ÷ 4 as rows of 4), on every rows question. They miss once, read "Skip count by 4s to 28. Count the 4s", and the picture box is still empty. They have nothing to count until Show me.
- **Evidence:** `rowsScene` puts every dot at opacity 0 (`diagrams/dwScenes.tsx:283`, `putRows(..., false)` at :307) and hides the "C in each row" label and running totals (:293–296), so frames `start` and `think` show an empty stage. `divFactScene` (:571, `at.ask` :580) and `closeScene` (:753, `at.start` :755) do the same. No `PicPlan` in the lab sets `hint` or `ring` (grep `hint: at.` / `ring:` in `units/` finds nothing), so `planVisual` shows the same empty `ask` frame after a miss (`shared/anim/StepCheck.tsx:132`). Seen in `screenshots/round-0/820x1180-u2-practice.png` (a tall empty dashed box over "12 ÷ 4") and `1180x820-u2-check.png` (Check Q1 shows an empty picture area).
- **Where:** Unit 1 Rows step 1 (`WhatDivisionMeans.tsx:369`) and Check Q4 (:178); Unit 2 Check Q1–Q3 (`UnknownFactor.tsx:64, 92, 128`) and Practice step 1 of Think of a × fact, Is it right? and Which × fact helps? (:240, :289, :332–333); Unit 3 Check Q3–Q4 (`FactFluency.tsx:127, 165`), step 1 of Skip count, 5 rows and more, 10 rows take away 1 and Same number of rows (`partPlan` :40), and One more row step 1 (:303). That is about half of all Practice draws in Units 2–3 (the other half are words-first and show the empty dashed strip instead).
- **Fix:** give these `ask` frames something to work from that doesn't print the answer: the N dots as a pile above the empty rows (as `shareScene` does) plus the orange "C in each row" label. Add `hint` to each plan: `at.row1` (one row placed) for "how many rows / what times C" steps, so a miss shows how a row is built. For the Unit 2 / Unit 3 steps where the plan is "think of the × fact, no picture", pass `words: true` for that step instead, so no empty box is drawn, and bring the `row1` frame in as the hint.

**C1-02 · Major · Layer 7 — A right claim is the next step's answer**
- **Who it hurts:** the guesser. When the claim is right, tapping Yes and then typing the number in the claim solves the problem with no division.
- **Evidence:**
  - Unit 3 "One more row" (`FactFluency.tsx:289–299`): "Sam says 32 ÷ 4 = 9. Is he right?" (right half the time, `drawClose` `dwLogic.ts:205–211`), then "32 ÷ 4 = ☐" → 9. Brute force: step 3's answer appears earlier on screen in 39% of draws.
  - Unit 5 "Is it about right?" (`TwoStepWordProblems.tsx:488–507`): the claim is the real answer L in half the draws, then "Now the real answer: T − c = ☐" → L. Brute force: 56%.
  - Tests: `FactFluencyTest.tsx` `closeQuestion` follow-up (on screen in 65% of sittings; Unit Test Q3/Q7, Module Q14) and `TwoStepWordProblemsTest.tsx` `aboutRightYesNoQuestion` follow-up (55%; Module Q24).
  - Builder rule broken: "Someone else's answer in a story must never equal a number a later typed step asks for."
- **Fix:** when the claim is right, the follow-up asks for other work. Unit 3: "Check it: 9 × 4 = ☐" or "36 ÷ 4 = ☐" (one more row again). Unit 5: ask the real answer BEFORE showing the claim (the "Is this right? — type the number first" rule), then judge the claim; on the Test, make the follow-up "About how many are left? ☐" (the estimate).

**C1-03 · Minor · Layer 7 — Test follow-ups that copy a number from part 1**
- **Who it hurts:** the guesser; each of these Yes/No slots becomes about 50% by guessing.
- **Evidence (follow-up answer printed in part 1, share of sittings):** Unit 1 `meaningQuestion` (Q3, Q7; Module Q4): the prompt says "Put S in each bag … N ÷ S = G" and the follow-up "N ÷ G = ☐" is S (100%). Unit 4 `totalQuestion` (Q5): "☐ ÷ G = S" then "Check it: N ÷ G = ☐" is S (100%). Unit 2 `claimQuestion` when right: "Check: R × C = ☐" is N, printed in the claim (53% incl. coincidences).
- **Fix:** Unit 1: drop "N ÷ S = G" from the prompt (ask "Is G the number of …?" after "How many bags?") and make the follow-up "How many bags?" typed. Unit 4: follow-up "Check it: N ÷ S = ☐" (→ G). Unit 2: when right, follow-up "(claim + 1) × C = ☐ … too big?" or the other ÷ fact.

**C1-04 · Minor · Layer 5 — Labels on ask frames show the follow-up's answer**
- **Evidence:** the orange "C in each row" label (`dwScenes.tsx:296`) is visible on the `eq` frame used as the ask picture for "The other way: N ÷ R = ☐" (Unit 2 Check Q1 then, `UnknownFactor.tsx:75`; Practice `:241`; Unit 3 Check Q4 then, `FactFluency.tsx:176`; Unit 3 other-way step `:257`). In Unit 2 "Is it right?" step 3 (`UnknownFactor.tsx:291`), the running totals beside each row include claim × C when the claim is R − 1.
- **Note:** the divisor is in the story too, so the harm is small; "the other way" is a fact-family check whose answer is always the third number. Keep it, but don't count it as the problem's real typed work (every problem has another typed step, so this is fine today).
- **Fix:** use a frame with the top label and running totals hidden for these asks (or accept and note it).

**C1-05 · Minor · Layer 1 — Vocabulary list is not in the board format**
- **Evidence:** `_planning/Grade-3/DivisionAndWordProblemsLab/vocabulary.md` is one table (Word · Where · How said). It has no header with standards and "assumes known from", no `## Unit N: Title` sections, no "Words this lab avoids on purpose" or "Findings". The All Levels "Lab order & vocabulary" board reads those headings (builder rule; Multiplication's file is the model).
- **Fix:** rewrite it in the Multiplication file's format (assumes known: Multiplication + MG6 rounding to the nearest ten).

**C1-06 · Polish · Layer 8 — Words-first Practice shows an empty dashed strip**
- Shared engine behavior (round-0 open item 5), the same in Multiplication. `820x1180-u1-practice.png`. A short "Tap Show hint for a picture" line, or no strip, would be calmer. Shared fix; not this lab's alone.

### Unit 1 · What Division Means (3.OA.2)

**C1-07 · Major · Layers 3, 7 — "Which one tells the story?" is decided by the only true equation** — **Needs the lead's decision**
- **Who it hurts:** the procedure-follower. After typing S, "N ÷ G = S" is the only choice that is arithmetically true ("12 − 3 = 4" and "12 × 3 = 4" are false), so the student can pick it without knowing what ÷ means. Builder rule: the student decides the operation; round-0 open item 1.
- **Evidence:** `WhatDivisionMeans.tsx:271` (share), `:362` (rows); Test `whichTellsQuestion` (`WhatDivisionMeansTest.tsx`), which also prints "Each of G boxes gets S".
- **Options:** (A, recommended) choices with a box, so none is true or false: "N ÷ G = ☐ / N − G = ☐ / N × G = ☐", still asked after the story step (fits 1A). (B) a sign pick "N ☐ G = S" (÷ / − / ×), which is still decided by truth. (C) keep as is.

**C1-08 · Minor · Layer 1 — Arrays "how many in each row" is not practiced or tested**
- The plan's bucket "Arrays, group size unknown (18 chairs in 3 equal rows, how many in each row?)" appears only in the Watch flip. Rows Practice (`:350–392`) and the Test `rowsQuestion` ask only for the number of rows.
- **Fix:** half of the Rows draws ask "N chairs in R rows. How many in each row?" (the flip picture as help); one Test slot asks it.

**C1-09 · Minor · Layer 4 — Now you try says the answer before asking it**
- `diagrams/NowYouTry.tsx:65–68`: share mode ends with "All shared: 3, 6 … 21. That is 7 rounds." then asks "How many stickers are in each bag?" (7). Earlier lines say "Each bag has 6." Group mode draws all 7 bag outlines (faint, :128) before any grouping, so "How many bags?" can be counted off the empty bags.
- **Fix:** last line "All 21 are shared." (no rounds count); in group mode show a bag only once it starts to fill.

**C1-10 · Polish · Layer 7 — Make groups Yes/No matches the word in step 1**
- `:313`: right after "How many bags?" → G, the Yes/No asks "Is G the number of bags?" (Yes) or "… stickers in each bag?" (No). A student can match the word "bags" from step 1. It is still the right trap; consider asking it about Story A/B or "Is G the number in each bag?" more often than not.

**C1-11 · Polish · Layer 5 — Two stories wrap-up colors**
- `:441` colors G blue (groups) in "Both are N ÷ G = S", but in Story B, G is how many in each (orange). Write the two equations' roles separately, or leave G plain.

**C1-12 · Polish · Layer 8 — Now you try mode buttons show no pressed state**
- The buttons are `.btn` with `pressed` (`NowYouTry.tsx:109, 112`); `lab-base.css:510` styles only `.btn.ghost.pressed`, and the screenshot shows both modes looking the same. Use the shared Segmented control or `.btn.ghost`.

### Units 2 and 4 · Division and Missing Factors (3.OA.6), Find the Missing Number (3.OA.4)

**C1-13 · Major · Layers 1, 6 — `C × ☐ = N` is pictured as "groups of C"** — **Needs the lead's decision** (which way to fix)
- **Who it hurts:** every student coming from Multiplication, where the Key Idea and a graded Check say "The first number is the groups" (`MultiplicationFoundationsLab/units/WhatMultiplicationMeans.tsx:500, 238`). This lab grades that rule too: Unit 4 "The total comes first" asks "N = G × ☐. Is ☐ the number in each group?" (Yes; `DeterminingUnknown.tsx:415–427`, Test `boxMeansQuestion`). But:
  - Unit 4 "How many groups? (×)" box second, "C × ☐ = N" (`DeterminingUnknown.tsx:284–305`): picture `groupScene(N, C)` (groups of C), hint "How many groups of C make N?" — so ☐ is the groups. By the rule, C × ☐ is C groups of ☐.
  - Unit 2 "Which × fact helps?" with "C × ☐ = N" as the right answer (`UnknownFactor.tsx:315–330`): the picture is rows of C and its caption says "? × C = N".
- Both readings give the same number (turn-around), so the math is not wrong, but the lab grades the convention in one bucket and breaks it in two others.
- **Options:** (A, recommended) keep the rule: for "C × ☐ = N" use the share picture and the hint "C groups of ☐: share N into C groups" (as "The total comes first" does). (B) drop the graded "Is ☐ the number in each group?" question and let either reading count.

**C1-14 · Minor · Layer 7 — Unit 2 Test follow-up repeats part 1**
- `UnknownFactorTest.tsx` `boxSecondQuestion`: "C × ☐ = N" → R, then "So N ÷ C = ☐" → R again. Checklist: a follow-up never repeats the step before it. **Fix:** follow-up "So N ÷ R = ☐" (→ C).

**C1-15 · Minor · Layer 5 — "The total comes first" picture predicts the Yes/No**
- `DeterminingUnknown.tsx:420–445`: when the box is the number in each group, the asked picture is G bags with a "?" under each; otherwise it is a loose pile. Together with the question, the layout gives the answer (checklist: no layout predicts a Yes/No). **Fix:** ask both kinds over the same picture (the pile and the equation); the bags come with the show-it.

### Unit 3 · Division Facts (3.OA.7)

**C1-16 · Major · Layer 3 — The Test asks bare facts that Practice never asks without help** — **Needs the lead's decision** (with the strategy-first rule)
- **Who it hurts:** the procedure-follower. Every Practice prompt names the strategy: "56 ÷ 7. Start with a fact you know. 5 × 7 = ☐", "N ÷ C. Skip count by Cs to N. How many Cs?", "N ÷ 1. All N go in 1 group. How many are in the group?" (`dwLogic.ts:155–181`, used at `FactFluency.tsx:239`). The Test asks "N ÷ C = ☐" bare in 6 of 10 slots (`easyQuestion` ×2, `skipQuestion`, `squaresQuestion`, `hardFactQuestion`, `missingFactorQuestion`; Module Q13, Q15). The student never practices choosing a start. Builder rule: "Whatever the Test asks, Practice must also ask without help." Also, in ÷ 1 and 0 ÷ n draws (about 25% of "÷ 1, 2, 5 and 10, and 0") the prompt states the answer and the follow-up ("8 × 1 = ☐", "0 × 5 = ☐") copies it, so those draws need no work (brute force: step 1's answer in its own prompt 54%).
- **Options:** (A, recommended) half of each strategy bucket's draws open with the bare "N ÷ C = ☐" (words first); the strategy steps come as the hint and as Show me, and the Test keeps its bare slots. The ÷ 1 / 0 ÷ n prompts become "N ÷ 1 = ☐" with "All N go in 1 group" as the hint. (B) Tests also always name the strategy (Mr. Lee's strategy-first note: "no bare-fact regurgitation"), and fluency is left to the Fact Warm-up.

**C1-17 · Minor · Layer 7 — "10 rows take away 1" always ends in 9**
- `dwLogic.ts:173–177`: the last step's prompt says "40 take away 1 row of 4 is 36. So 36 ÷ 4 = ☐"; the answer is 9 in 67% of the bucket's draws (brute force) and every time the prompt says "take away 1 row". One in three draws is R = 10 ("60 ÷ 6. 60 is 6 tens.") under the title "10 rows take away 1".
- **Fix:** move "take away 1 row" into the hint and ask "36 ÷ 4 = ☐" (the step still follows "10 × 4 = ☐"); give the R = 10 draws the title "10 rows" or move them to the ÷ 10 / skip bucket.

**C1-18 · Minor · Layer 3 — The re-check repeats the same 4 questions** — **Needs the lead's decision** (decision 7 has no letter)
- `requiresIntro` + `reintroEverySolved: 20` (`FactFluency.tsx:354–355`) re-opens the fixed Check (63 ÷ 9, 8 ÷ 1, 42 ÷ 6, 36 ÷ 4). After the first pass it checks memory of the Check, not the facts. Decision 7 was left blank (the note was about the ÷ Report, which exists: `admin-fact-warmups/FactWarmups.tsx:39`); the builder took the recommended A.
- **Options:** (A) keep A as built; (B) A, but the re-check draws its numbers from the same strategy kinds (same questions, new facts); (C) no re-check: the ÷ Fact Warm-up and its Report do that job.

### Unit 5 · Two-Step Word Problems (3.OA.8)

**C1-19 · Major · Layer 3 — "Share, then one more step" never lets the student choose an operation**
- **Who it hurts:** the procedure-follower; it breaks the rule that the student decides the operation in every story problem.
- **Evidence:** `TwoStepWordProblems.tsx:340–358`: step 1 prints "Step 1: N ÷ G = ☐"; step 2's three choices all start with what step 1 printed or obviously don't ("N × G op c", "N − G op c"), and all three use the SAME second operation, so the second step's operation is never chosen. The Check lost the mockup's sign pick too: approved Check 5.2 was "24 ☐ 4 = 6. Which sign? ÷ / × / −"; the build's Q2 prints "Step 1: 30 ÷ 5 = ☐" (`:124`).
- **Fix:** put the equation pick first (as "Groups, then more or less" does) with wrong choices "N ÷ G (other op) c" and "N × G op c"; then step 1 and the letter. Restore the Check's sign pick: "30 ☐ 5 = 6. Which sign?" before "f = ☐".

**C1-20 · Major · Layers 1, 3 — Students never round in Practice, but the Test asks them to**
- `aboutRightProblem` step 2 (`:495`) prints the rounding: "54 is about 50. 21 is about 20. 50 − 20 = ☐". The Check does the same (Q4). The Test `estimateQuestion` (Unit Test Q7) says "54 − 21. Round each number to the nearest ten. About how much is it?" with nothing given. 3.OA.8 asks students to assess reasonableness "including rounding".
- **Fix:** split the Practice step: "Round 54 to the nearest ten: ☐", "Round 21: ☐" (typed, words first; MG6 rounding as the hint), then "About how many are left? ☐".

**C1-21 · Minor · Layer 7 — The estimate is 10 about half the time**
- Brute force: the estimate step's answer is 10 in 51% of Practice draws (`:479`, because `drawMultFirst("−")` takes away between a quarter and almost all of T) and 53% on the Test `estimateQuestion` (10 / 20 / 30 / 40 at 53 / 27 / 13 / 6%). Checklist: no typed answer above about 40%.
- **Fix:** for these two kinds, draw c up to about half of T, or pick the estimate first (10–50 evenly) and build T and c to fit.

**C1-22 · Minor · Layers 2, 6 — "Do you need another step?" can be answered by a keyword**
- `:411–419` and the Test `anotherStepQuestion`: the two-step story always says "gives away c [same things]"; the one-step story always says "has c [other things] too". A student learns "gives away = Yes, too = No".
- **Fix:** the one-step story uses the same verbs ("He gives away 6 pencils." in a stickers story); the two-step story varies (gives away, gets more, eats, buys).

**C1-23 · Minor · Layer 1 — No two-step story starts with + or −** — **Needs the lead's decision**
- Every story starts with × (packs of) or ÷ (shared). 3.OA.8 and the plan say "any mix of the four operations"; common grade-3 stories add or subtract first ("Ana has 15 and gets 9 more. She shares them into 4 bags."; "(a + b) ÷ c", "(a − b) × c" need parentheses or two lines, which 8B's one equation would show as "(15 + 9) ÷ 4 = n").
- **Options:** (A) add a "+ or − first, then share" draw to "Share, then one more step" (totals stay even), with parentheses taught in one Watch step; (B) leave × / ÷ first only and note the scope in the plan.

---

## 5. Persona walkthroughs

- **Student with a gap, Unit 2 Practice "Think of a × fact", 28 ÷ 4 (picture draw):** sees a tall empty box and "Think: ☐ × 4 = 28". Types 6 → "6 × 4 is 24. One more 4." (good diagnose), hint "Skip count by 4s to 28. Count the 4s." The picture is still empty. Types 8 → Show me plays the rows: 4, 8 … 28, 7 rows. They get unstuck only at Show me; one row drawn after the first miss would have been enough (C1-01).
- **Guesser, Unit 3 "One more row":** types 32 ÷ 4 = 8 after a hint, then "Ana says 36 ÷ 4 = 9. Is she right?" Taps Yes. Next: "36 ÷ 4 = ☐" — types 9 from Ana's sentence. Clean solve with no "one more row" thinking (C1-02). Same in Unit 5 "Is it about right?" when the claim is right.
- **Procedure-follower, Unit 3 Practice → Test:** every Practice fact told them which start to use ("Start with 5 × 7"). On the Test, "63 ÷ 9 = ☐" arrives bare; they have never chosen a start themselves (C1-16). In Unit 5 they always read "54 is about 50" in Practice, then the Test says "Round each number" (C1-20).
- **First-timer, Unit 1:** the Watch pair (share in rounds vs. fill plates) and Now you try make the two meanings visible; the Check's Story A / Story B item lands the idea. Here the lab works well. The only slip: Now you try announces "That is 7 rounds" just before asking (C1-09).

## 6. What's working well

- The two meanings of division are acted out (deal in rounds vs. fill a plate), skip counted, and only then named "÷" (1A). Story A / Story B with the same answer is an excellent trap, carried into Practice and the Test.
- One model through the lab: rows of dots in Units 2–3 match Multiplication's arrays; the grey "?" is the unknown everywhere and takes its part's color when found (11A).
- Strategy-first facts: 5 rows and count on, 10 rows take away 1, never counting from 1; 0 ÷ n and n ÷ 1 with plates; never ÷ 0.
- Diagnosed mistakes are named everywhere ("Divide. Do not take away.", "6 × 4 is 24. One more 4.", "That is step 1.").
- Every Yes/No has a follow-up; Yes/No answers are 49–51% in Practice and every Test slot; no repeated question in 20,000 sittings of every Unit Test and the Module Test.
- The shell has everything the rules ask: read-aloud, Watch first per student, Try one like it with `makeUnlike` and the retry lock, honest stars (`recordSolve`), the Check stays open, the ÷ Fact Warm-up (with the ÷ Report already wired).
- Unit 5's "one equation for the whole story" (8B) and the red-slash take-away picture tell one story; "Do you need another step?" asks one thing (Unit 5 note).

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. (From C1-01; all labs using the step player.) "A Practice or Check picture's asked frame must show at least one piece the student can work from; if a builder hides everything until the first step, the plan's `hint` frame (or `words: true`) is required. The brute force lists every PicPlan whose ask frame has no visible pieces."
2. (From C1-13; grades 3–5, multiplication and division strand.) "Once a lab teaches 'the first number is the groups', every picture, hint and graded question for a × b in that lab and later labs on the strand follows it: a × ☐ is a groups of ☐ (share), ☐ × b is ☐ groups of b (fill groups)." Add the same line to `.claude/reference/strands/` (multiplication/division).
3. (From C1-21; all grades.) "Run the 40% spread check on the path of each estimate or rounding step, too; a draw that takes away most of the total makes the estimate 10 every other time."

## 8. What I could not check

- I did not run the lab in a browser this round: no live help-ladder walk (wrong → wrong → Show me → Try one like it) with logged speech, no check of the Watch's Look-here timing, no iPad keyboard layout check. The C1-01 evidence comes from the code plus the round-0 screenshots.
- Real iPad speech, how "what number" is read for the grey "?", and real students.
- The ÷ Fact Warm-up itself (shared component, reviewed with Multiplication); I checked only that the pool never divides by 0 and opens after the Division Facts Check.
- Round-0 open item 2 (the `dwKit.tsx` copy of `mfKit.tsx`) is code structure, not learning: no finding.
