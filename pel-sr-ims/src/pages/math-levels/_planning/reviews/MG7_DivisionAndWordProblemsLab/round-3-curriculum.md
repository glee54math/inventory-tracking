# MG7 Division & Word Problems: curriculum review, round 3 (final re-review)

- **Lab:** MG7 Division & Word Problems (`MG7/MG7_DivisionAndWordProblemsLab.tsx`, `MG7/DivisionAndWordProblemsLab/`)
- **Round:** 3 (final), re-review of the round-2 fixes (`round-2-merged.md`, `round-2-fixes.md`)
- **Date:** 2026-12-06
- **Grade band assessed:** 2nd–3rd (grade-3 audience on an iPad, read-aloud on, iPad keyboard). Short sentences plus pictures; taught words may be asked.
- **Plan used:** the approved mockup (`mockup/index.html`) with Mr. Lee's `mockup/answers.json`, and the lead's calls in `round-1-merged.md` and `round-2-merged.md`.
- **How I checked:**
  - Read every file the fixer changed (`dwLogic.ts`, `dwKit.tsx`, `dwScenes.tsx`, `NowYouTry.tsx`, `FactFluency.tsx` + Test, `WhatDivisionMeans.tsx` + Test, `UnknownFactor.tsx`, `DeterminingUnknownTest.tsx`, `TwoStepWordProblems.tsx` + Test, `vocabulary.md`) and the shell's `Recheck` / re-check path.
  - Rebuilt the scratch bundle from today's code and re-ran the brute force (3,000 draws per Practice kind, 20,000 sittings per Unit Test and the Module Test): scratchpad `dw3/` (`sim2.cjs`, `back.cjs`, plus `clip.cjs` for the number line, 200,000 draws).
  - **A real browser check with motion ON** (the builder's and fixer's screenshot runs use reduced motion, so pictures never move there). A temporary page mounted this lab's own `ShowMe` and `Still` pictures on the running dev server; I read the picture 30 ms after Show me opened, took screenshots, then deleted the page (`wfh3.html`, `src/__wfh3.tsx`, both removed). Screenshots are in `screenshots/round-3/`.
- **Shared Test engine (Multiplication fixer, C3-03):** it has landed (`shared/engine/UnitTest.tsx`, 09:41). Checked for this lab below.
- **Mr. Lee is away:** items marked **Lead's call** give options.
- **Not my lane:** sentence-level wording (the E2 items) is the English checker's. I only checked that those fixes did not change what a student must do or see.

---

## 0. Status of last round's fixes

21 items were marked **Fix**. **19 Fixed, 1 Not fixed, 1 Fixed but caused a new problem.**

| ID | Result | Notes |
|---|---|---|
| C2-24 Passed Check redraws | Fixed | `FactsCheck` reads the re-check value once (`useState(() => (re ? drawFacts() : FIRST))`, `FactFluency.tsx:90`), and the key is gone. The real re-check still gets fresh numbers: the shell keeps `introDone` true and only re-gates on `solvedSinceIntro ≥ 20` (`MG7_DivisionAndWordProblemsLab.tsx:295–297`), so a re-opened Explore mounts a new Check with `re = true`. The fixer also passed it in the real shell. |
| C2-32 + E2-25 "Is it about right?" order | Fixed (option B) | Order is now Step 1 → T is about → c is about → estimate → claim (Yes / No) → "How did X get Y?" → the real answer only when the claim was wrong (`TwoStepWordProblems.tsx:536–581`). Brute force: every typed answer 0% in its own prompt and 0% earlier; Yes 51%. The claim needs the estimate now. Two picture problems on this kind: C3-37 (its rounding Show me's are stills) and C3-38 (an "added" claim falls off the number line). |
| E2-26 Middle numbers | Fixed | `drawAbout` skips T ending in 5 (`dwLogic.ts:313`); c is R2 ± 4, so it never ends in 5 either. |
| C2-25 "10 rows" title | Fixed | One title, "Start from 10 rows". What is left is a choice for the lead: C3-40. |
| E2-27 Hints | Fixed (spot-checked) | "Start with 5 × C" only when R > 5 (`FactFluency.tsx:375`); tenRows hint "N is C tens…" (`dwLogic.ts:176`). |
| C2-26 U4 Test follow-up copies | Fixed | "One more in each group: ☐ ÷ G = S + 1" (`DeterminingUnknownTest.tsx:49–52`). Follow-up answer on screen: 0% (20,000 sittings). It is still "the total is missing: multiply", which Practice teaches. |
| C2-27 "10 rows take away 1" Show me | **Not fixed** | Done as written (`from: at.on`, hint `at.on`, `FactFluency.tsx:46–50`), but my round-2 fix was wrong. **A Show me shows its first frame already finished.** `at.on` is the frame where the slash is drawn, so Show me still opens with the slash in place. Browser check: 30 ms after Show me opens, the slash is fully drawn (stroke offset 0, opacity 1), "Step 1 of 3" (`screenshots/round-3/r3_showme_u3_fromten_30ms.png`). The hint frame does now show the slash, so the student sees 10 rows, then the slash. That is better than round 2, but the take-away is still never seen happening. This is one case of a lab-wide pattern: **C3-37**. |
| C2-28 Rows "in each row" help | Fixed | `rowsScene` `eachUnknown` deals the pile into the R rows round by round (`dwScenes.tsx:358–418`). Ask on the pile, hint on the first round, Show me runs from round 1 to "C in each row" (`WhatDivisionMeans.tsx:395`). By C3-37, the first round shows up already dealt, but the later rounds move. Good enough. |
| C2-29 "Is it right?" step 3 prints its answer | Fixed | Asked on `at.other` (running totals and the label hidden), caption "Check Ana's answer: 5 × 4." (`UnknownFactor.tsx:274–289, 315`). Small leftover in its Show me: C3-41. |
| C2-30 10-rows Test slot always 9 | **Fixed, but caused a new problem** | Half the sittings now ask "The other way: N ÷ 9 = ☐" (`FactFluencyTest.tsx:53–59`). In that half, part 1 is "10 × C = ☐" and the follow-up's answer C is printed in part 1 ("N ÷ C"), so the slot never asks for the 9: **C3-39**. |
| C2-31 Check Q4 follow-up Look here | Fixed | Own Look here `u3-ten-other` ("Look here. 9 rows of 3. How many in each row?") through `moreSpots` on the 27 ÷ 3 example at `count` (`FactFluency.tsx:35, 262, 287`). The shared `StepCarousel` supports `moreSpots` (`StepFramePlayer.tsx` Look-here request). The stop frame shows "3 in each row". The Check asks 4, 6, 7 or 8 in each row, so the stop frame never shows the Check's answer. |
| E2-28 Story and step on two lines | Fixed (English checker to confirm) | `twoLine` in `dwKit.tsx:98–103`. What the student must do is unchanged. |
| E2-29, E2-30, E2-32 | Fixed (spot-checked) | Names in the pick's explain; "Ana says 48 ÷ 6 = 7"; "Each basket gets 1. Count the baskets." |
| C2-34 + E2-31 Vocabulary file | Fixed | Headings match the unit titles; "Missing Factors"; "What goes in the blank?"; the nearest-ten note builds on MG6. One stale line left: C3-42. |
| C2-33 Re-check draws a Watch fact | Fixed | `drawFacts` skips C = 4 with R = 6 or 7 (`FactFluency.tsx:83`). |
| C2-35 Estimate = step before | Fixed | E = R2 in 0.0% of 5,000 draws (`back.cjs`). |
| C2-36 One more row: R = C, R + 2 = C | Fixed | `drawClose` skips both (`dwLogic.ts:234–237`). U3 Test Q3 / Q7 follow-up on screen: 0%. |
| E2-33, E2-34 a–j | Fixed (English checker to confirm) | Nothing here changes what a student must do. |

Skipped as merged:
- **X7:** a small suggestion, C3-43.
- **X8:** I agree it is fine. On the Yes branch the student types the result of the equation that is shown, and the Multiplication-first and Share-first buckets have the student pick the equation.
- **X9:** fine.

**Shared Test engine (C3-03, landed):** in this lab every two-part Test question has a number or Yes/No/pick part 1.
- A number part 1 now can't be sent on empty ("Next" is grayed out).
- A Yes/No part 1 is now selected by a tap and made final by "Next".
- This removes the side effect I noted in round 2 (a mis-tapped Yes/No part 1 could not be changed).
- Part 1 is still locked once the follow-up shows, so the 9 Unit Test slots and 5 Module slots whose follow-ups print part 1's answer stay safe.
- No custom or tap-count steps are used in this lab's Tests.
- I did not check the change in other labs; it is the Multiplication fixer's change.

---

## 1. Verdict

**Ready after one mechanical fix.** Round 2's fixes worked: the passed Division Facts Check stays, "Is it about right?" now needs the estimate, the Test follow-ups no longer copy, and the new rows kind deals into rows.

The browser check with motion on found one lab-wide problem that every earlier screenshot run hid, because those runs use reduced motion. **In this lab, most Show me's open on the frame where their action is already finished** (C3-37). One-frame Show me's ("Count on by 7s", "c is about 20", the estimate) are therefore a still picture. The take-away slash in "10 rows take away 1" is never seen being drawn, which is why C2-27 is not fixed. The fix is a one-word change per picture plan: start each Show me at its ask frame, as MG6 Place Value does.

## 2. Top 5 changes

1. **C3-37** Start every Show me and Check show-it at the frame before its action (the step's ask frame), so the action plays.
2. **C3-39** The Unit 3 Test 10-rows slot: always ask for the quotient (the 9). Spread its answers by drawing 10-rows facts as Practice does, not by asking "the other way".
3. **C3-38** "Is it about right?": widen the number line so an "added" claim (T + c) shows on it.
4. **C3-40** "Start from 10 rows" (lead's call): the title holds the answer of the R = 10 draws.
5. **C3-41 / C3-43** Small picture and explain tweaks (Unit 2 "Is it right?" Show me; Unit 4 divide-form explain).

## 3. Scorecard (changed parts weighed most)

Layers: 1 Standards · 2 Audience · 3 Learning arc · 4 Getting unstuck · 5 Pictures · 6 Math · 7 Mastery · 8 Device

| Unit | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| 1 What Division Means | Strong | Strong | Strong | OK | OK | Strong | Strong | OK |
| 2 Division and Missing Factors | Strong | Strong | Strong | OK | OK | Strong | OK | OK |
| 3 Division Facts | Strong | Strong | Strong | Weak (Show me's for "count on" and "take away 1 row" are stills, C3-37) | Weak (same) | Strong | OK (C3-39, C3-40) | OK |
| 4 Find the Missing Number | Strong | Strong | Strong | OK | OK | Strong | Strong | OK |
| 5 Two-Step Word Problems | Strong | Strong | Strong | OK (rounding Show me's are stills, C3-37) | OK (C3-38) | Strong | Strong | OK |

---

## 4. All findings

New IDs continue after round 2 (C3-37 on). C2-27 keeps its ID and is folded into C3-37.

### Whole lab

**C3-37 · Major · Layers 4, 5 — Show me opens with its action already done** (includes C2-27, not fixed)
- **Who it hurts:** the student with a gap, at the moment they need the picture most (the 2nd miss).
  - In "5 rows and more", the Show me for "Count on by 7s from 35 to 56" appears with all 8 rows already in place, "Step 1 of 1". Nothing moves (`screenshots/round-3/r3_showme_u3_counton_30ms.png`).
  - In "Start from 10 rows", the red slash is already through row 10 at 30 ms (`r3_showme_u3_fromten_30ms.png`).
  - In "Is it about right?", the Show me's for "T is about ☐", "c is about ☐" and "About how many are left?" each show one finished frame: the dot never slides to the nearest ten, and the back arrow never draws.
  - The rule "models animate before → action → after" (Major when a model is two still pictures) is broken at the help rung.
- **Evidence:**
  - `planVisual` / `checkPic` play Show me with `StepPlay frames.slice(from, to + 1)` (`shared/anim/StepCheck.tsx:49, 127`).
  - A freshly mounted picture draws its first frame with no transition (`BlockFramePlayer.tsx:196–235`, `DotFrames.tsx:980–1000`: CSS transitions don't run on first render).
  - This lab sets `from` to the action frame itself, not to the frame before it. Only 16 of 110 picture plans start at their ask frame, against 51 of 55 in MG6 Place Value, where the action plays.
  - One-frame Show me's (`from = to`, so a pure still): U3 `partPlan` known→known and on→on (`FactFluency.tsx:43–52`); U3 Check Q1 on→on (`:125`); U5 about-right r1, r2, est and the right-claim claim (`TwoStepWordProblems.tsx:584–588`); U5 another-step change→change (`:484`, the Yes/No wrong-tap replay); U2 flip, groups, share (`UnknownFactor.tsx:248, 421–422`); U4 given→given and fill1→fill1 (`DeterminingUnknown.tsx:464, 468`, the Yes/No wrong-tap replays); U1 count→count (`WhatDivisionMeans.tsx:329`, a Yes/No wrong-tap replay identical to its ask frame).
  - Multi-frame ones (round1→count, fill1→count, row1→count, on→eq) lose only their first action.
- **Fix (lab only, no shared code):** in every `PicPlan` and `checkPic` in the unit files, set `from` to the frame just before the action. That is almost always the step's own `ask` frame:
  - U3 `partPlan`: `from: ask` for every part, so "10 rows take away 1" plays known → on → count → eq. This closes C2-27.
  - U5 about-right: `{ ask: est.at.start, from: est.at.start, to: est.at.r1 }`, and the same for r2 and est.
  - Yes/No `playOnMiss`: from the ask frame.
  - The equation-only `eq → eq` plans can stay.

  `hold()` recomputes the "Got it" wait by itself. **Verify with reduced motion OFF:** open Show me, screenshot at about 50 ms and again at the end. The first shot must show the before picture.
- **Note for the lead:** MG7 Multiplication uses the same kit and starts only 51 of 145 plans at the ask frame. It probably has the same problem (not checked).

### Unit 3 · Division Facts

**C3-39 · Minor · Layer 7 — The 10-rows Test slot no longer asks for the 10-rows answer in half the sittings** (new problem from C2-30)
- **Who it hurts:** the procedure-follower, and anyone the teacher grades by this Test. In the "other way" half (U3 Test Q6, Module Q12):
  - part 1 is "36 ÷ 4. Start with 10 rows. 10 × 4 = ☐" (a ×10 fact);
  - the follow-up "The other way: 36 ÷ 9 = ☐" has the answer 4, which is printed in part 1.

  The slot never asks for 9, the step that needs the strategy. Brute force: follow-up answer on screen in 50% of sittings, exactly that half. I suggested this fix in round 2; it was wrong.
- **Evidence:** `FactFluencyTest.tsx:53–59`, `strategyQuestion` `:21–33`.
- **Fix (Lead's call, Mr. Lee away):**
  - **(A, recommended)** Always keep "So N ÷ C = ☐". Spread the slot's answers the way the Practice bucket does: draw R = 9 or R = 10. The R = 10 draws ask "N ÷ C. Think: ☐ × C = N. How many rows of C?" (answer 10), then "The other way: N ÷ 10 = ☐", the fact-family follow-up already accepted in the other slots. Every sitting then needs the strategy, and the answers are 9 or 10.
  - **(B)** Revert to "So N ÷ C = ☐" every sitting and accept that a 9-rows strategy's answer is always 9 (the lead already accepted this in Practice).

**C3-40 · Polish · Layer 7 — "Start from 10 rows" names the answer of the R = 10 draws** — **Lead's call**
- About 31% of the bucket's draws are 10-rows facts (60 ÷ 6). Step 1's answer, 10, sits in the title, and the "other way" answer is the divisor in the story. A copier gets a clean solve on those draws. The fixer flagged this for round 3.
- **Options:**
  - **(A)** Accept it: the title names the strategy, and the R = 9 draws' first prompt "10 × C" starts the same way.
  - **(B)** Move the 10-rows facts (N = 10 × C) to "Skip count". Their strategy, "N is C tens", fits there too, and the bucket keeps only R = 9 (answer 9, as accepted).

### Unit 5 · Two-Step Word Problems

**C3-38 · Minor · Layer 5 — An "added" claim falls off the number line**
- **Who it hurts:** a student judging "Zoe says 96 are left". After the Yes/No, the claim frame is the Show me and the picture for "How did Zoe get 96?". The red dot and the "Zoe: 96 ✗" label are missing, or cut to "Zo".
- **Evidence:**
  - `estimateScene` sizes the line to `max(T, R1) + 6` (`dwScenes.tsx:1300`), but an "added" claim is T + c (`TwoStepWordProblems.tsx:527`). The picture box hides anything outside it (`FitWidth` `overflow: hidden`).
  - 1 in 4 about-right draws is "added". Of those, the dot is off the picture in 75% and the label is cut in the other 25% (`dw3/clip.cjs`, 200,000 draws).
  - Screenshot: `screenshots/round-3/r3_u5_aboutright_added_claim_clipped.png` (72 − 24, claim 96: no dot; 63 − 17, claim 80: "Zo").
  - The Watch and Check claims are "stopped after step 1" (on the line), so only Practice is affected.
- **Fix:** size the line to the claim too: `max = ceil((max(T, R1, claim ?? 0) + 6) / 10) * 10`. Anchor a label near the right edge to the end.

### Unit 2 · Division and Missing Factors

**C3-41 · Polish · Layer 5 — "Is it right?" step 3 Show me stops one row short**
- When Ana's claim is one row too many (R + 1), "Check Ana's answer: 6 × 4 = ☐" plays from row 1 to the R rows of the picture (`UnknownFactor.tsx:315`). It ends at 20, not 24. The words ("4, 8, 12, 16, 20, 24.") give 24 and the picture doesn't.
- **Fix:** for a claim of R + 1, end the Show me with a dashed extra row and its running total. Or leave it: the words carry it. Low value.

### Unit 4 · Find the Missing Number

**C3-43 · Polish · Layer 7 — X7: the divide form's explain shows the × fact the next pick asks for**
- In "How many groups? Times", the divide form (1 draw in 3) shows step 1's explain "5 × 9 = 45." on screen above "Which × fact asks the same thing as 45 ÷ 9 = ☐?". Only one choice, "☐ × 9 = 45", has that shape.
- **Fix:** for the divide form only, the step-1 explain is "45 ÷ 9 = 5." (`DeterminingUnknown.tsx:311`).

### Planning file

**C3-42 · Polish · Layer 1 — Vocabulary file still says "nearest ten is new here"**
- `vocabulary.md:5` says "MG6 Place Value (tens, nearest ten is new here)". Line 88 now says it builds on MG6's rounding. Change line 5 to "nearest ten, from MG6 Place Value & Fluency".

---

## 5. Persona walkthrough highlights

- **Student with a gap, Unit 3 "Start from 10 rows", 36 ÷ 4:**
  - Types 40 for "10 × 4".
  - "So 36 ÷ 4 = ☐": types 10. The hint picture now shows the slash through row 10 and "Take away 1 row of 4: 36" (better than round 2).
  - Types 10 again and opens Show me. It appears with the slash already there, numbers the 9 rows, and ends "9 × 4 = 36". They get it, but the take-away itself is still a jump, not a motion (C3-37).
- **Procedure-follower, Unit 5 "Is it about right?" (new order):**
  - Types 54, 50, 20, 30. "Zoe says 75 are left. Is that about right?"
  - 75 is not a number they typed, so matching no longer works. They have to compare 75 with 30. Taps Yes, gets "Is 75 close to 30?", the dot plays, taps No. This is the learning C2-32 wanted.
  - The picture for "How did Zoe get 75?" has no 75 on the line (C3-38).
- **Guesser, Unit 3 Test:** Q6 reads "36 ÷ 4. Start with 10 rows. 10 × 4 = ☐", types 40, then "The other way: 36 ÷ 9 = ☐" and types the 4 from the question. Both right, and no division was done (C3-39).

## 6. What's working well

- The passed Division Facts Check stays on screen, and the real re-check still draws new numbers.
- "Is it about right?" now makes the estimate the tool: the claim is judged before the real answer exists on screen, and Practice matches the Test order.
- No typed answer anywhere in Practice is in its own prompt or earlier, except the accepted fact-family follow-ups, square facts and ÷ 1.
- No repeated question in 20,000 sittings of any Unit Test or the Module Test. Every Yes/No is 48–51% Yes.
- The "in each row" rows kind deals into rows. "Is it right?" step 3 is asked without the running totals.
- The shared Test lock now pairs with "Next" for part 1, so a mis-tap on a Yes/No part 1 can be changed before it locks.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. (From C3-37; all labs on the step player. Source: MG7 Division, round 3.) "A Show me and a Check show-it start at the frame BEFORE their action (usually the step's ask frame). The player shows its first frame already finished, so a plan that starts on the action frame shows a still. Check one Show me per Problem type with reduced motion OFF (a screenshot about 50 ms after it opens must show the before picture)."
2. (From C3-39 and C2-30; grades 3–5, ÷ facts. Source: MG7 Division Unit 3 Test.) "When a fix spreads a Test slot's answers, the slot must still ask for the step its strategy produces. Spread it by drawing more fact kinds of the same strategy, not by swapping in a follow-up whose answer is printed in part 1."
3. (From C3-38; all labs with a number line. Source: MG7 Division Unit 5.) "A number line is sized to every value it may mark (claims, wrong answers, show-it points), not only to the problem's own numbers; brute-force the largest mark against the line's end."

## 8. What I could not check

- **A full walk of the real shell with motion on.** The browser check mounted only the lab's own pictures (`ShowMe`, `Still`), not the whole Practice page. Two things are from code plus that check: the Show me's in the real Practice card starting on the action frame, and the help ladder opening them.
- Real iPad speech, the iPad keyboard and real students.
- The shared Test change (C3-03) in other labs; it belongs to the Multiplication fixer's round.
- Whether MG7 Multiplication has the C3-37 problem (the count suggests it does).
