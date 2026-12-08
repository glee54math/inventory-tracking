# MG7 Division & Word Problems: curriculum review, round 2 (re-review)

- **Lab:** MG7 Division & Word Problems (`MG7/MG7_DivisionAndWordProblemsLab.tsx`, `MG7/DivisionAndWordProblemsLab/`)
- **Round:** 2, re-review of the round-1 fixes (`round-1-merged.md`, `round-1-fixes.md`)
- **Date:** 2026-12-06
- **Grade band assessed:** 2nd–3rd (grade-3 audience on an iPad, read-aloud on, iPad keyboard). Short sentences plus pictures; taught words may be asked.
- **Plan used:** the approved mockup (`mockup/index.html`) with Mr. Lee's `mockup/answers.json`, and the lead's calls in `round-1-merged.md`.
- **How I checked:** read every changed file (`dwLogic.ts`, `dwKit.tsx`, `dwScenes.tsx`, `NowYouTry.tsx`, all 5 unit files and Test files, `ModuleTest.tsx`, the shell); a new brute force on the current code (3,000 draws per Practice kind, 5,000 sittings per Unit Test and the Module Test; the digit check uses `[0-9]`, so the round-1 template-string bug is gone); the fixer's round-1 screenshots. Scripts are in the scratchpad (`dw2/`), not in `src/`.
- **Shared Test engine change (Multiplication fixer):** it has landed (`shared/engine/UnitTest.tsx`, uncommitted): once a two-part question's follow-up is shown, part 1 is locked and "← Back" is gone. Checked for this lab below.
- **Mr. Lee is away:** items marked **Needs the lead's decision** give options.
- **Not my lane:** sentence-level wording (the E1 items) is the English checker's; I only checked that those fixes did not change what a student must do or see.

---

## 0. Status of last round's fixes

43 items were marked **Fix**. **40 Fixed, 1 Not fixed (in part), 2 Fixed but caused a new problem.**

| ID | Result | Notes |
|---|---|---|
| C1-01 Row pictures blank | Fixed | `rowsScene` starts with the pile (`dwScenes.tsx:347`); `divFactScene` / `closeScene` ask on `row1` (one row + "C in each row"), which is also the hint frame (`FactFluency.tsx:44–51`, `:397`; `UnknownFactor.tsx:249, 309`). Screenshot `r1_820x1180_u2_p1.png` shows the 20 dots and the label. |
| C1-02 + E1-05c Right claim = next answer | Fixed | U3: follow-up "One more row again: P ÷ C = ☐" (step 3 answer earlier: 39% → 0%). U5: real answer typed before the claim. Test follow-ups on screen: U3 Q3/Q7 13–14% (only when R + 2 happens to equal C), U5 Q8 6%. See C2-32 for a side effect. |
| C1-03 + X5 Follow-up printed in part 1 | **Not fixed (U4 part)** | U1 `meaningQuestion` 100% → 0%; U2 `claimQuestion` now types first. **U4 `totalQuestion` is still 100%:** the merged fix (my round-1 suggestion) swapped which number is copied: part 1 "☐ ÷ G = S" prints both G and S. New finding C2-26. |
| C1-04 Label on "the other way" asks | Fixed | `other` frame hides the label and running totals (`dwScenes.tsx:333–337, 742–751`). The "Is it right?" step-3 part of my round-1 evidence was not in the merged fix: C2-29. |
| C1-05 + E1-20 Vocabulary file | Fixed | Board format with Unit sections, Shell, Words avoided, Findings. Unit headings use old names: C2-34 (Polish). |
| C1-07 + X1 "Which one tells the story?" | Fixed | Every choice is a true equation; only one tells the story (`WhatDivisionMeans.tsx:272, 371, 386`; Test `whichTellsQuestion`). |
| C1-08 Rows "how many in each row" | Fixed | Half the Rows draws (`:359–376`), Test `rowsQuestion` half the time. Its help pictures are thin: C2-28. |
| C1-09 + X2 + E1-23a Now you try | Fixed | No per-bag count, "All 21 are shared.", bags appear as they fill, new title. |
| C1-11 Two-stories colors | Fixed | Plain numbers (`:481`). |
| C1-12 Now you try buttons | Fixed | `btn ghost` + `pressed`, `aria-pressed`. |
| C1-13 + E1-07 + X3 First number is the groups | Fixed | U4 box second and U2 "Which × fact helps?" box second use `shareScene(N, C)` and "C groups … how many in each?" (`DeterminingUnknown.tsx:284–330`, `UnknownFactor.tsx:322–368`); Test explains follow it. |
| C1-14 U2 Test box-second follow-up | Fixed | "So N ÷ R = ☐" (C). |
| C1-15 Layout predicts the Yes/No | Fixed | Both kinds ask over the loose pile (`shareScene` `bagsLater`; `groupScene` bags start hidden). |
| C1-16 + E1-06 Test asks bare facts | Fixed | `strategyQuestion` walks the strategy (`FactFluencyTest.tsx:21–33`); ÷ 1 / 0 ÷ n prompts no longer state the answer in words (the "7 ÷ 1" itself still does, as the lead noted). |
| C1-17 "10 rows take away 1" | **Fixed, but new problem** | "take away 1 row" moved to the hint; R = 10 draws titled "10 rows" — and the answer to those draws is 10: C2-25. |
| C1-18 Re-check repeats the Check | **Fixed, but new problem** | The re-check draws fresh numbers, but the switch also fires the moment a student passes the Check the first time, wiping the passed Check: C2-24 (Major). It can also draw the Watch's 28 ÷ 4: C2-33. |
| C1-19 Share-first never picks an operation | Fixed | Equation pick first with a wrong second sign and a wrong first sign (`TwoStepWordProblems.tsx:385–389`); Check Q2 is the sign pick. |
| C1-20 + X6 Students never round in Practice | Fixed | "T is about ☐", "c is about ☐", "About how many are left? ☐" typed (`:546–569`); Check Q4 asks the estimate with the rounding as the nudge. |
| C1-21 Estimate is 10 half the time | Fixed | `drawAbout()`: estimate's top answer 10 @ 24%, "T is about" 40 @ 23%, "c is about" 20 @ 36%. |
| C1-22 Keyword "gives away" = Yes | Fixed | Verbs vary; one-step stories use the same verbs about another thing. |
| E1-01, E1-02, E1-03, E1-04 + E1-23e, E1-05, E1-06, E1-08 … E1-19, E1-21, E1-22, E1-23 b–d, E1-24, X4 (24 items) | Fixed (spot-checked) | Spot checks: no "÷ facts" / "(×)" left in student text (only code comments), no "the box" for ☐ in student text, no "is the plates", no capital "TIMES"/"MORE", `letterFor` gives s / p / k / n and every story says "Call it n." before using it, rounding says "the nearest ten" everywhere, X4 hint branches on R ≥ 5 (`FactFluency.tsx:377`). The wording itself is the English checker's to confirm. |

Skipped as merged (not re-reported): C1-06 (shared empty dashed strip), C1-10, C1-23.

**The shared Test lock (Multiplication's change) matters a lot here and works.** In this lab a follow-up prints part 1's answer in 9 Unit Test slots and 5 Module slots (brute force, share of sittings): U2 Q3 51% (the claim when right), Q4 100%, Q10 100%; U3 Q1, Q2, Q8, Q10 100%, Q5 33%; U4 Q5, Q8 100%; Module Q6, Q10, Q17 100%, Q7 49%, Q13 35%. Before the lock a student could read the follow-up, press "← Back" and fix part 1. Now part 1 is locked once the follow-up shows, so these slots are safe. Side effect, accepted in Multiplication: a mis-tapped Yes/No part 1 can't be changed. No other problem seen for this lab's questions.

---

## 1. Verdict

**Ready after one fix.** The round-1 fixes worked: every row picture now has dots to work from, the claim-copy routes are closed, the Unit 3 Test walks the strategy, and Unit 5 has the student round. One fix broke something students will see on day one: in Division Facts, **passing the Check for the first time instantly replaces it with a new, unanswered Check** (C2-24). The rest are small.

## 2. Top 5 changes

1. **C2-24** Read the "re-check" switch once, when the Check opens, so a just-passed Division Facts Check stays on screen.
2. **C2-25 / C2-30** Unit 3 "10 rows" facts: don't print the answer in the title, and give the 10-rows Test slot answers that change.
3. **C2-32** Unit 5 "Is it about right?": make the estimate the tool for judging the claim (now the student already typed the exact answer, so they just compare). **Needs the lead's decision.**
4. **C2-27 / C2-28** Make the two thin Show me's move: "10 rows take away 1" should draw the red slash; Unit 1 "How many in each row?" should deal into rows, not show a still.
5. **C2-26** Drop (or change) the Unit 4 Test "Check it" follow-up, which copies a number from part 1 every time.

## 3. Scorecard (changed parts weighed most)

Layers: 1 Standards · 2 Audience · 3 Learning arc · 4 Getting unstuck · 5 Pictures · 6 Math · 7 Mastery · 8 Device

| Unit | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| 1 What Division Means | Strong | Strong | Strong | OK | OK | Strong | Strong | OK |
| 2 Division and Missing Factors | Strong | Strong | Strong | Strong | OK | Strong | OK | OK |
| 3 Division Facts | Strong | Strong | Weak (passed Check is replaced, C2-24) | OK | OK | Strong | OK | OK |
| 4 Find the Missing Number | Strong | Strong | Strong | Strong | Strong | Strong | OK | OK |
| 5 Two-Step Word Problems | Strong | Strong | OK | Strong | Strong | Strong | OK (claim judged by matching, C2-32) | OK (7-step problem) |

---

## 4. All findings

New IDs continue after round 1 (C2-24 on).

### Unit 3 · Division Facts

**C2-24 · Major · Layers 3, 8 — Passing the Check for the first time replaces it with a new, unanswered Check** (new problem from C1-18)
- **Who it hurts:** every student, the first time through Division Facts. They answer the last Check question right and the whole Check jumps back to question 1 with different numbers and empty boxes. A first-timer thinks they failed and does it again; the "stays open" praise is gone. Mr. Lee's rule: a passed Check stays on screen until the student leaves Explore.
- **Evidence:** the shell wraps Explore in `<Recheck.Provider value={!!progress?.introDone}>` (`MG7_DivisionAndWordProblemsLab.tsx:354`). Passing calls `handleIntroDone` → `recordIntroDone` sets `introDone: true` at once (`hooks/useModuleProgress.ts:308–318`); the shell keeps the same `<unit.Explore onIntroDone>` (the `cfuJustPassed` latch), so `FactsCheck` stays mounted but its context flips false → true. `FactsCheck` draws with `useMemo(() => (re ? drawFacts() : FIRST), [re])` and keys the sequence on the numbers (`FactFluency.tsx:89–90, 111`), so the new value redraws and remounts the Check. Only Unit 3 uses `Recheck`.
- **Fix:** read the value once when the Check opens: `const [d] = useState(() => (re ? drawFacts() : FIRST));` (or `useRef`), and drop `re` from the key. The real re-check (after 20 solves) still opens with `introDone` already true, so it still gets fresh numbers.

**C2-25 · Minor · Layer 7 — The "10 rows" title prints the answer** (new problem from C1-17)
- **Who it hurts:** the guesser. In "10 rows take away 1" Practice, one draw in three is a 10-rows fact (e.g. 60 ÷ 6). Its only strategy step is "60 ÷ 6. Think: ☐ × 6 = 60. How many rows of 6?" (answer 10) under the title "10 rows" (`FactFluency.tsx:347`; `dwLogic.ts:176`). Brute force: step 1's answer is on screen earlier in 33% of the bucket's draws (exactly the R = 10 draws).
- **Fix:** one title for the whole bucket that doesn't depend on the answer, e.g. "Start from 10 rows" (both kinds start there), or move the R = 10 facts out of this bucket into "Skip count" / "Easy facts" with the title they already get there.

**C2-27 · Minor · Layers 4, 5 — "10 rows take away 1": Show me never draws the take-away**
- **Who it hurts:** the student with a gap who misses "So 36 ÷ 4 = ☐". The hint says "take away 1 row", but the picture stays on the 10-rows frame; Show me starts at the `count` frame, where the red slash is already drawn, so the take-away is never seen happening (before → action → after).
- **Evidence:** `partPlan` sets the last step's `from` to `at.count` for `fromTen` (`FactFluency.tsx:46`); the slash is drawn in `at.on` (`dwScenes.tsx:691–700`), which no Practice step plays. The Check's Q4 does play it (`known → count`, `:242`).
- **Fix:** for `fromTen`, the last step plays `from: at.on, to: at.eq` and uses `hint: at.on`.

**C2-30 · Minor · Layer 7 — The 10-rows Test slot has the same answer every sitting**
- **Evidence:** `fromTenQuestion` forces R = 9 (`FactFluencyTest.tsx:53–57`), so its follow-up "So N ÷ C = ☐" is 9 in every sitting (U3 Test Q6, Module Q12). Checklist: no Test slot has the same answer every sitting. (In Practice this is inherent and the lead accepted it.)
- **Fix:** half the sittings, make the follow-up "The other way: N ÷ 9 = ☐" (answer C, 3–8).

**C2-31 · Minor · Layer 3 — Check Q4's follow-up points at a Watch example that never shows it** (missed in round 1)
- "The other way: 36 ÷ 9 = ☐" has `look: LOOK.ten` ("Look here. 10 rows take away 1 row.", `FactFluency.tsx:265`), which opens the 27 ÷ 3 example. That example (built without `other`) never reads the rows the other way, and the line doesn't fit the step. Checklist: the Look-here line fits every step it's attached to.
- **Fix:** a second Look here for this step, same spot, `lookFrom: exTen.at.count` (9 rows of 3 counted), line "Look here. 9 rows of 3. How many in each row?"

**C2-33 · Polish · Layer 3 — The re-check can draw a Watch fact**
- `drawFacts` excludes C = 4, R = 6 for Q3 but not C = 4, R = 7 (`FactFluency.tsx:83`), so 1 re-check in 18 asks 28 ÷ 4, the Watch's second "one more row" example (answer shown there). Exclude it too.

**C2-36 · Polish · Layer 7 — "One more row": the answer is sometimes the divisor**
- `drawClose` allows R = C (36 ÷ 6 = 6: step 1's answer in its own prompt, 14%) and R + 2 = C (the follow-up's answer equals the divisor, 13%) (`dwLogic.ts:228–234`). Skip both in the draw.

### Unit 1 · What Division Means

**C2-28 · Minor · Layers 4, 5 — The new "How many in each row?" kind has thin help** (from C1-08)
- **Who it hurts:** the first-timer who misses "24 chairs in 4 equal rows. How many in each row?". After one miss the picture jumps to the finished array with numbered rows (`hint: at.other`), while the hint text says "Give 1 to each row, again and again", which the picture doesn't show. Show me is one still frame (`from: at.flip, to: at.flip`, `WhatDivisionMeans.tsx:394`) with no before → action → after. Checklist: a fix that adds a question kind also adds a Show me (and a Watch step) for it; the Watch's flip is a still too.
- **Fix:** give `rowsScene` a "deal into R rows" path for `eachUnknown` (the pile, then 1 to each row per round, the same motion as `shareScene`'s rounds); ask on the pile, hint on the first round, Show me plays the rounds to "C in each row".

### Unit 2 · Division and Missing Factors

**C2-29 · Minor · Layer 5 — "Is it right?" step 3's picture prints its answer** (left over from round-1 C1-04)
- "Check Ana's answer: 6 × 4 = ☐" is asked on `at.eq` (`UnknownFactor.tsx:308–310`), where every row's running total shows. When the claim is one row short (about 1 draw in 4) the answer is printed beside that row before the student types. Checklist: no label on an ask frame equals that step's answer.
- **Fix:** ask step 3 on a frame with the running totals hidden (build `rowsScene(..., { other: true })` and ask on `at.other`), hint `at.rows`.

### Unit 4 · Find the Missing Number

**C2-26 · Minor · Layer 7 — Test "the total is missing" follow-up still copies** (C1-03, U4 part)
- `totalQuestion`: "☐ ÷ G = S", then "Check it: N ÷ S = ☐" (G) (`DeterminingUnknownTest.tsx:43–46`). Part 1 prints both G and S, so any ÷ check copies one of them (brute force: 100% of sittings). My round-1 fix suggestion was wrong.
- **Fix:** remove the follow-up (part 1 is not a Yes/No, so no follow-up is needed). "Check it: G × S = ☐" would not help either: its answer is the N the student just typed.

### Unit 5 · Two-Step Word Problems

**C2-32 · Minor · Layers 3, 7 — "Is it about right?" is judged by matching, not by the estimate** — **Needs the lead's decision**
- **Who it hurts:** the procedure-follower. After C1-02 / C1-20 the Practice order is: step 1 (T), step 2 the real answer (L), the nearest tens, the estimate, then "Leo says X are left. Is that about right?". X is always L, T or T + c, and the student has just typed L and T. So the Yes/No is answered by "is it my number?", and the estimate is never needed to judge. 3.OA.8 asks students to judge reasonableness with estimation. It is also a 7-step problem on an iPad (`TwoStepWordProblems.tsx:520–600`). The Test (`aboutRightYesNoQuestion`) asks the claim first, so Practice and Test differ.
- **Options:**
  - (A) Keep as is.
  - (B, recommended) Drop the typed real answer from Practice: step 1, the nearest tens, the estimate, then the claim (Yes / No), then "How did Leo get X?" (the pick). If the claim was wrong, finish with "Now the real answer: T − c = ☐" (no copy, the claim is not L). This matches the Test order and keeps C1-02 safe. 6 steps, or 5 when the claim is right.
  - (C) Keep the order but make the claim a different near number when it is "about right" (L ± 1 to 3). This teaches "about" better but a grade-3 student may find "33 is about right but 31 is the answer" confusing.

**C2-35 · Polish · Layer 7 — The estimate often equals the step before**
- "About how many are left?" equals the "21 is about ☐" answer in 25% of draws (40 − 20 = 20). Redraw when E = R2 in `drawAbout` (`dwLogic.ts:294–309`).

### Whole lab

**C2-34 · Polish · Layer 1 — Vocabulary file uses old unit names**
- `vocabulary.md` headings say "Division as an Unknown Factor", "Division Fact Fluency", "Determining the Unknown"; the lab's titles are "Division and Missing Factors", "Division Facts", "Find the Missing Number". The All Levels board shows these headings; use the lab's titles.

---

## 5. Persona walkthrough highlights

- **First-timer, Unit 3 Check (first visit):** answers 63 ÷ 9 through "36 ÷ 9 = 4" correctly; the moment the last answer is right, the Check reloads at question 1 with new numbers ("54 ÷ 6…"). Practice is open, but nothing says so near the Check, and the praise is gone. They start the Check again (C2-24).
- **Student with a gap, Unit 3 "10 rows take away 1", 36 ÷ 4:** types 40 for "10 × 4". Then "So 36 ÷ 4 = ☐": types 10. Hint: "40 take away 1 row of 4 is 36…", picture still shows 10 full rows. Types 10 again; Show me opens with the slash already there and counts 9 rows. They get the answer but never saw the row being taken away (C2-27).
- **Procedure-follower, Unit 5 "Is it about right?":** types 54, 33, 50, 20, 30; then "Mia says 33 are left. Is that about right?" — taps Yes because 33 is the number they typed. The estimate never mattered (C2-32).
- **Guesser, Unit 2 "Is it right?":** types 24 ÷ 4 = 6; Ana says 5; taps No; "Check Ana's answer: 5 × 4 = ☐" — the 20 beside row 5 is on the picture (C2-29).

## 6. What's working well

- Every row picture now starts from something to work with (the pile, or one row and "C in each row"), and a miss changes the picture.
- The Unit 3 Test now asks exactly what Practice practices (strategy first), and bare facts live in the Warm-up, as Mr. Lee asked.
- "Which one tells the story?" now needs the meaning of ÷ (every choice is true).
- "The first number is the groups" holds across Units 2 and 4, pictures and hints included.
- Unit 5 Practice has the student find the nearest tens and the estimate; the estimate spreads 10–50.
- No repeated question in 5,000 sittings of every Unit Test and the Module Test; every Yes/No stays 48–52% Yes.
- With the shared Test lock, the fact-family follow-ups can no longer be used to go back and fix part 1.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. (From C2-24; all labs.) "A Check whose numbers depend on saved progress (a re-check) reads that progress once, when the Check opens; passing the Check must never redraw or reset it." Source: MG7 Division Unit 3. Scope: all grades.
2. (From C2-26; all grades.) "A follow-up that checks a missing-number equation must not be a fact-family ÷ or × of numbers already printed in part 1; brute-force a proposed follow-up before it goes in the fix list." Source: MG7 Division Unit 4 Test. Scope: grades 3–5 (multiplication and division strand).
3. (From C2-27; all labs on the step player.) "A strategy step's Show me starts at the frame where its action begins (the take-away slash, the new row), never at a frame where the action is already drawn." Source: MG7 Division Unit 3. Scope: all grades.

## 8. What I could not check

- I did not drive the lab in a browser this round: the help ladder with speech, the Look-here timing and the iPad keyboard. C2-24 is from the code (shell + progress hook + `FactsCheck`); I traced it twice but did not click it.
- The fixer's landscape screenshots (`r1_1180x820_u2_p1.png`, `r1_1180x820_u4_p4.png`) show the problem card only 400 px wide, with the empty words-first strip squeezed into a small dashed blob behind the read-aloud button. That is probably the harness page's width, not the real shell; it touches C1-06 (skipped, shared). Worth one look in the real app at 1180×820.
- Real iPad speech and real students.
