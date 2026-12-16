# MG8 Factors, Multiples & Patterns — curriculum review, round 1

- **Lab:** MG8 `FactorsMultiplesAndPatternsLab` (rebuild of 2026-12-13), 4 units + Module Test
- **Round:** 1 (first full review) · **Date:** 2026-12-13 · **Reviewer:** math-lab-curriculum-design-checker
- **Grade band assessed:** 4th and up (text-led reasoning, vocabulary and "is it always true?" traps are expected), with read-aloud on, iPad, student alone, first time with factors, multiples, prime/composite and pattern features.
- **Read:** plan.md, mockup `answers.json` (notes on 4, 6, 10, 13), `look-2026-12-11.md`, `round-0-build.md` and its screenshots, 4.OA.4 / 4.OA.5 in the standards reference, `math-lab-builder.md`, `strands/multiply-divide.md`, the shell, every listed unit / Test file, `fmKit.tsx`, `fmScenes.tsx`, `lib/fmLogic.ts`, and the shared files the build changed.
- **Assumed / how checked:** LAB_NEEDS is MG7 Multiplication, MG7 Division, MG8 Dividing Bigger Numbers (`levelSubsections.ts:494`), so "R" and 2-digit ÷ 1-digit are known. Evidence is code reading, the round-0 screenshots and a brute-force script (scratchpad, deleted) that re-implements the generators. I did **not** run a new browser pass this round, so no new screenshots are in `screenshots/round-1/`; findings that rest on what the screen shows cite a round-0 screenshot or the exact frame code.

## 1. Verdict

**Ready after fixes.** Mr. Lee's decisions are mostly built well: the check-in-order list, the words factor / product, the sieve as a real activity, the sums rules and Compare ways. But the build repeats one pattern across the units. A replay, a done-line or a picture shows the next box's answer. So many follow-up boxes are copies, not work. One picture states false math: it says "Odd, even, odd, even" over the multiples of an even number.

## 2. Top 5 changes

1. **Stop showing the next box's answer** (C1-02, C1-03, C1-04). Three places do it: the Yes/No done-lines in Practice, the Check's right-tap replays, and the hop number line, which labels every tick and ends at the next multiple. The same fix pattern works in all four units: end each replay a frame before the follow-up's number, and keep the explain line to the decision only.
2. **Fix the odd/even multiples picture and teach the even case** (C1-01, C1-05). The caption must be built from the numbers on screen. Add a Watch example with an even number, since half of the claims Practice and the Test ask use one.
3. **Make the Unit 2 Test's whole list test where to stop** (C1-07). Right now the last line drawn is always the 🛑 line, and its line shape differs from Practice.
4. **Give every Practice kind a real typed step** (C1-06, C1-10, C1-11). Right now three kinds have copy steps: "Factor or multiple?", "Is Sam right?" in Unit 4, and way 2 of Compare ways.
5. **Teach why the list stops at the square, with the square array (decision 6A)** (C1-08). Also give lines past the times table a hint that works (C1-09).

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Multiples | OK | OK | Weak: the even-k case is never shown (C1-05) | Weak: done-lines and replays hand over the follow-ups (C1-02, C1-03) | Weak: the hop line gives the Yes/No away (C1-04) | **Weak: a false caption (C1-01)** | Weak: the follow-ups are copies | OK (the number line is small) |
| 2 Factor Pairs | Strong | OK | Weak: no square array; the Test layout is not practiced (C1-07, C1-08) | Weak: the hint fails past the times table (C1-09) | OK | Strong | Weak: "Factor or multiple?" has a fixed button and a copy step (C1-06); the Test gives the stop away | OK (lists are long and tall) |
| 3 Prime or Composite | Strong | OK | OK | Weak: replays leak (C1-03) | OK | Strong | OK (some fixed follow-ups, C1-18) | OK |
| 4 Patterns | Strong | OK | Weak: the sums scaffold is only in Practice (C1-12); no even step in the Watch (C1-19) | Weak: replays and an ask picture leak (C1-03) | **Weak: the pairs picture is unreadable (C1-13)** | OK | Weak: feature follow-up copies (C1-10); Compare way 2 copies (C1-11) | Weak (C1-13) |

## 4. All findings

Counts: **Blocker 1 · Major 12 · Minor 12 · Polish 4.**

### Unit 1: Multiples

**C1-01 · Blocker · Layer 6 (math) / 5.** The odd/even multiples picture always says "Odd, even, odd, even" (`fmScenes.tsx:88`, hard-coded). Unit 1 Practice "Is Sam right?" draws it with an even k: every right claim uses k = 2, 4, 6 or 8, and wrong "odd" claims use 4 or 6 (`Multiples.tsx:375-377`). So a student who taps No on "every multiple of 4 is even" sees the wrong-tap replay (`playOnMiss`, `Multiples.tsx:391`) say "Odd, even, odd, even. 8 is a multiple of 4, and it is even." over a row of all-blue even numbers. Show me on step 2 plays the same frame. That is false, and it teaches the very confusion the problem checks.
- *Who it hurts:* the first-timer and the procedure-follower, at the moment they are wrong and looking for the reason.
- *Fix:* build the caption from the drawn multiples: "Even, even, even. Every multiple of 4 is even." when k is even, and "Odd, even, odd, even…" only when k is odd. Re-check the Show me frame for each k from 2 to 9.

**C1-02 · Major · Layer 7 / 4.** The Practice Yes/No done-lines print the follow-ups' answers. StepProblem shows a finished step's `explain` above the next step (`StepProblem.tsx:697-700`).
- Is it a multiple? and Close, or right on? (Yes): "Yes! 8 × 6 = 48." sits above "8 × ☐ = 48" (`Multiples.tsx:317, 333` vs `:287`). This happens on 100% of Yes draws.
- Same two kinds (No): "Right! 45 ÷ 6 has 3 left over." sits above "45 ÷ 6 = 7 R ☐" (`:317, :333` vs `:294`). This happens on 100% of No draws.
- Past the times table (No): "Right! 2 are left over." sits above the groups sentence's last blank and the R box (`:348` vs `:355, :360`).
- Unit 2 "Did Maya find them all?" (No): "Right! Maya missed 3 and 28." sits above "Find the missing pair ☐ × ☐" (`FactorPairs.tsx:321` vs `:329`). This happens on 100% of No draws.

So these kinds' typed steps are copies, and a 50% guess plus copying earns a clean solve.
- *Fix:* explain = the decision only ("Yes! It is a multiple of 8." / "Right! It is not a multiple." / "Right! A pair is missing."). The number goes in the follow-up's own explain.

**C1-03 · Major · Layer 4 / 7 (all units).** The Check's right-tap replay plays the show-it, and that show-it ends on the follow-ups' answers. The shell turns on `PlayShowOnRight` (`MG8_…Lab.tsx:319`), and a right tap plays `showPicture` before the follow-ups start (`KCheck.tsx:358-390`). Every student who taps right sees the next box's answer just before it is asked:

| Check question | The replay shows | Then asks |
|---|---|---|
| U1 Q2 Is 45 a multiple of 6? (`Multiples.tsx:110`) | "6 × 7 = 42 and 6 × 8 = 48" | 6 × 7 = ☐, 6 × 8 = ☐ |
| U1 Q3 91 and 7 (`:160`) | "21 is 3 groups of 7" | 91 = 10 groups of 7 + ☐ groups |
| U1 Q4 multiples of 3 (`:199`) | "6 is a multiple of 3, and it is even" | 3 × 2 = ☐, Is 6 odd or even? |
| U2 Q3 Maya's 40 (`FactorPairs.tsx:166`) | "7 × 7 = 49. That is past 40" | 7 × 7 = ☐ |
| U3 Q1 Is 1 prime…? (`PrimeComposite.tsx:111`) | "1 has just one factor" | How many factors does 1 have? |
| U3 Q2 Is 23 prime? (`:143`) | "Try 3…", "5 × 5 = 25" | 5 × 5 = ☐, the number before 5 |
| U3 Q3 Ben's 39 (`:182`) | "9 is 3 groups of 3" | 39 = 10 groups of 3 + ☐ groups |
| U4 Q1 5 + 3 (`NumberShapePatterns.tsx:95`) | "5 + 3 = 8, even" (the `eq` piece at `join`, `fmScenes.tsx:547`) | 5 + 3 = ☐. **Its ask picture (`:107`, `ask: s53.at.join`) shows it too, for every student.** |
| U4 Q2 follow-up "10th term odd or even?" (`:146`) | 23, 28 (plays to `never`) | The 6th term is ☐ (28) |
| U4 Q4 50 and start 4 add 4 (`:212`) | "4 × 12 = 48 and 4 × 13 = 52" | 4 × 12 = ☐, 4 × 13 = ☐ |

- *Fix:* end each Yes/No `showPicture` on the decision frame, before any number a follow-up asks: hops up to the landing with the products shown as "?", groups up to "rest", the list up to the line before the stop. Move U4 Q1's follow-up ask to `s53.at.start`, and make the `join` frame show "5 + 3 = ?". Re-run the brute force on every replay frame and every follow-up ask frame (target 0).

**C1-04 · Major · Layer 5.** The hop number line gives the Yes/No and both multiples away while asked. `HopLine` labels every tick up to the end (`fmScenes.tsx:107-118`). The end is the first multiple at or past n (`:139-140`), and n is always marked. So "is n the last tick, or between the last two?" decides the Yes/No, and the two labels beside n are the "k × q = ☐, k × (q+1) = ☐" answers. You can see this in the round-0 Explore screenshot (`screenshots/round-0/u1-explore-1180x820.png`: 34 between the 32 and 36 labels before any hop). It is the ask picture for Unit 1 Practice "Is it a multiple?" and "Close, or right on?" on about half the draws (`words: coin()`, `Multiples.tsx:322, 338`; plan `ask: at.start`). It is also the ask picture for U1 Check Q2 (`:109`) and U4 Check Q4 (`NumberShapePatterns.tsx:211`).
- *Fix:* while asked, draw the line a random 1–3 multiples past n, with only 0 and k labeled. Labels appear only as hops land, which happens in the hint, the show-it and the done frame.

**C1-05 · Major · Layer 3 / 6.** The even half of "odd/even multiples" is never shown, and the problem kind is guessable. The Watch shows only k = 5 (`Multiples.tsx:36`), and the Check uses k = 3. Yet half of Practice "Is Sam right?" and half of Test `claimQ` are "every multiple of an even k is even. Yes" (`:375`, `MultiplesTest.tsx:56`). That idea appears only in the after-answer explain. Three more problems:
- The follow-up "k × j = ☐" is a times fact printed in the step 1 hint ("List some multiples of k: k, 2k, 3k", `:382`) and in the ask picture (the full row at `turns`, `:392`).
- The word shortcut "even → Yes, odd → No" is right in 83% of Practice draws and 75% of Test draws (script).
- The checklist says "Watch shows both outcomes".
- *Fix:* add a Watch step (or a second line in the tab) with multiples of 4: "4, 8, 12, 16. Every one is even. 4 is even, so its groups make pairs." Point the claim kind's Look here there. Make the follow-up ask the multiple that decides the claim without printing it: "Type a multiple of 7 that is even: ☐", with any even multiple accepted. Draw wrong claims as "every multiple of 6 is odd" as often as "every multiple of 7 is even", so the claim word does not decide.

**C1-15 · Minor · Layer 3.** The Unit 1 Test asks "n ÷ k = ☐ R ☐" (find q and r) on No draws of `isMultQ` and `nearQ` (`MultiplesTest.tsx:17`). Practice always prints q ("45 ÷ 6 = 7 R ☐", after "6 × 7 = ☐", `Multiples.tsx:289-294`). Finding the multiple below n is never practiced inside the times table.
- *Fix:* in about half of Practice No draws, ask "n ÷ k = ☐ R ☐" (`rPair`) after the "between" line, with no q printed.

**C1-16 · Minor · Layer 7.** "Past the times table" (Yes) asks q twice: the groups sentence's last blank, then "n ÷ k = ☐" (`Multiples.tsx:350` and `:360`).
- *Fix:* on Yes, replace the second ask with "☐ × k = n", or drop it.

**C1-17 · Minor · Layer 3 (Units 1–3).** Some Look-here lines say the word to pick:
- U3 Q1 `LOOK.one`: "1 is not prime and not composite" (`PrimeComposite.tsx:28`), answer "neither".
- U2 Q1 `LOOK.words`: "The product is the answer" (`FactorPairs.tsx:28`), answer "product".
- U1 Q4 `LOOK.oddEven`: "Odd and even take turns" (`Multiples.tsx:30`), answer No.
- *Fix:* name what to watch, not the verdict: "Look here. Count the factors of 1." / "Look here. Which numbers do we multiply? What do we get?" / "Look here. Is each multiple odd?"

### Unit 2: Factor Pairs

**C1-06 · Major · Layer 7 / 1.** "Factor or multiple?" is passable without the idea, and it is the only Practice check of "a number is a multiple of each of its factors" (4.OA.4). In `FactorPairs.tsx:344-363`:
- Step 2 "n is a ☐ of b" is always "multiple", always the 2nd button (`:353`).
- Step 3 "n = ☐ groups of b" answers a, and a is printed in the story ("a rows of b make n", `:362`) and in step 1's prompt ("a × b = n").
- So the kind has no real typed step. A clean solve needs only the 50% step 1 tap.
- The Test version (`wordsQ`, `FactorPairsTest.tsx:52`) has the same copy follow-up, and U2 Check Q4 ends the same way.
- *Fix:*
  - Vary step 2: ask "n is a ☐ of b" or "b is a ☐ of n", and shuffle the buttons.
  - Replace step 3 with work the story doesn't print: "n is a multiple of b. Skip count by b to n: how many skips? ☐", with the story not naming a. Or give a factor and ask for a different factor: "n is also a multiple of ☐" (any factor other than 1, a, b, n).

**C1-07 · Major · Layer 3 / 7.** The Test's whole list gives away where to stop, and its layout is not practiced. `listTestStep` draws exactly the lines up to the stop (`fmKit.tsx:194-198`), so the last line drawn is always the 🛑 line. Example: 88 shows "Try 1" … "Try 10", and 10 is the stop (`screenshots/round-0/u2-test-wholelist-820x1180.png`). "When to stop" is decision 6A's main idea, and the Test never checks it. Two more problems:
- **Line shape.** Every Test line is "☐ d × ☐ = n". Practice never shows that shape on a ✗ or stop line: Practice has "4 × 7 = ☐, 4 × 8 = ☐", "n ÷ d = ☐ R ☐", or "9 × 9 = ☐. That is past 72, so stop."
- **Stop on a factor.** For 30, 42, 56 and 90 (4 of the 14 "many" numbers, script), the stop number is a factor, so the line "6 × ☐ = 30" invites ✓ 5. Typing 5 after 🛑 is graded wrong (`blankOk` answer 0), and the prompt never says to leave it empty.
- *Fix:* draw the Test board to "Try 10." every time (or to a random 1–2 lines past the stop), and tell the student: "Stop at the right line. Leave the lines after it empty." Use Practice's stop-line shape for the line the student marks 🛑 (a box for d × d). Practice the "many lines, stop yourself" shape in one Practice draw kind (a list with 10 lines shown, all tap-only), or make the Test lines match Practice.

**C1-08 · Major · Layer 3 / 5.** "The square is the middle" is a rote rule with no picture. Decision 6A says "stop once the number times itself is past your number … **shown with the square array**". The Unit 2 Watch has no square array (`FactorPairs.tsx:37-46`: 3 × 4, the rectangles for 12, the 36 list, the 24 tab, the 72 tab). Nothing shows why the pairs repeat past the square (4 × 9 then 9 × 4). Only the 72 tab's note hints at it. A procedure-follower learns "stop when d × d is past" with no reason. That is the exact weakness Mr. Lee raised about the rainbow technique.
- *Fix:* add the 36 square step to the 36 list: 6 rows of 6, "6 × 6 = 36. The square is the middle." Then 7 rows would need 49 squares, past 36, and every pair after this turns around: 9 × 4 is 4 × 9, already found. Point `LOOK.stop` at it.

**C1-09 · Major · Layer 4 (Units 2–3) · part needs the user's decision.** Lines past the times table have a hint that doesn't work, and long lists are very long. A ✗ line past the table asks "n ÷ d = ☐ R ☐", and the hint is "Start with 10 groups of d. How many groups in all?" (`fmKit.tsx:119`). That works for 91 ÷ 7, not for 97 ÷ 2 (48 R 1) or 94 ÷ 3 (31 R 1). A ✓ line like "2 × ☐ = 96" has only "How many groups of 2 make 96?" (`:115`).
- **How often:** the near-100 kind (1 in 4 list draws) has 7.1 such lines per list on average, and every near-100 list is 22 steps. The "many" kind averages 4.7 such lines. Prime lists for 91–97 add more (script).
- **Effect:** a student with a division gap follows the hint, gets stuck, and copies Show me seven times per problem.
- *Fix:* make the hint use the MG8 Dividing Bigger Numbers method: "Share by place: 9 tens ÷ 2, then the ones." Or start at a bigger round number ("40 groups of 2 is 80. How many more groups?"), built from q.
- *Needs the user's decision:*
  - A: keep near-100 lists as they are.
  - B: draw near-100 lists half as often in Mixed (as MG7 Time did for a 9-step problem).
  - C: on lines past the table, ask only ✓ / ✗ plus the partner on ✓ lines, so the ✗ lines need no R.

**C1-14 · Minor · Layer 4.** On a list line, the pick step's Show me says the next box's answer: "8 × 9 = 72. Tap ✓." or "97 ÷ 2 has 1 left over. Tap ✗." (`fmKit.tsx:101-102, 110`). The checklist says "Replays, Show me and notes stop before the next box".
- *Fix:* "9 is a factor of 72 (nothing is left over). Tap ✓." / "2 is not a factor of 97 (something is left over). Tap ✗."

**C1-20 · Minor · Layer 3 / 7.** "All factors, smallest to biggest" appears in only half of the Practice lists (`FactorPairs.tsx:292`) and never in the Check (the list for 20 ends at the count). About 25% of students fill both list stars without writing it once, yet the Test always asks it. Mr. Lee asked for sequential writing.
- *Fix:* always end Practice lists with "All factors", or make it a required part of every 2nd list, and add it to Check Q2.

**C1-23 · Minor · Layer 7.** Two copy follow-ups, both after "3 × 9 = 27" / "a × b = n" printed a: U2 Check Q4's "27 = ☐ groups of 9" (`FactorPairs.tsx:231`) and Test `wordsQ`'s "n = ☐ groups of b".
- *Fix:* see C1-06.

**C1-28 · Polish.** Test `isFactorQ` ("Is d a factor of n?") has no Practice kind of its own. It is practiced only as a line of the list. That is acceptable, but a plain Yes/No draw in "Factor or multiple?" would match the Test form.

### Unit 3: Prime or Composite

**C1-18 · Minor · Layer 7 (Units 3, 2).** Some follow-ups have the same answer most of the time:
- After "Is n prime? Yes", the follow-up "How many factor pairs does n have?" is always 1 (`PrimeComposite.tsx:279`, `PrimeCompositeTest.tsx:37`).
- The "1 and 2" follow-ups answer 1 in 4 of the 6 claims (67%).
- "Every even number has which factor?" is answered by the claim's own "past 2".
- Ben's right-claim stop is 9 in 54% of draws (script).
- *Fix:* after a prime Yes, ask the stop number ("We stop at ☐ × ☐, past n") or the last odd number tried. Rewrite the even-factor follow-up as "Write 2 × ☐ = 36" with a drawn even number.

**C1-22 · Minor · Layer 2.** The sieve's first step says "Some are crossed out from before." when nothing is crossed yet (the multiples of 2, `fmKit.tsx:407`).
- *Fix:* say it only when `before.length > 0`.

**C1-24 · Polish.** Check Q2's last step "What is the only number we try before 5?" (`PrimeComposite.tsx:163`) checks a by-product, and the step's own prompt states the method. A stronger last step: "Is 3 a factor of 23? 23 ÷ 3 = 7 R ☐".

### Unit 4: Number and Shape Patterns

**C1-10 · Major · Layer 7 (Practice and Test).** The "Is Sam right?" follow-up copies the rule's start. A wrong claim's follow-up asks the first term that breaks it (`NumberShapePatterns.tsx:359-364`, `NumberShapePatternsTest.tsx:61`). In 78% of wrong claims that is "The 1st term is ☐", the start printed in "Start at 7. Add 4." (script). So about 39% of draws have no real typed step. The ordinal also tells the answer: "5th" appears only on right claims.
- *Fix:* for a wrong claim, ask a later breaking term: "Write the first term past the 3rd that breaks it: the ☐th term is ☐". For a right claim, ask a term at a drawn place (4th–8th), so the place says nothing. Also draw wrong "multiple of step" claims where the start is a multiple of the step but a later term is not; that needs a non-add rule, or drop the "mult" claim kind for wrong claims.

**C1-11 · Major · Layer 7.** In Compare ways, way 2 is a copy of way 1. Way 1 ends with "So the 12th term is… odd/even" (`NumberShapePatterns.tsx:453`). That answer chip and its explain ("t₁₂ is odd") stay on screen, and way 2's last step asks the same thing (`:456`). There is no `hideDoneUntil`. The rule says: while way 2 is worked, every number way 1 made shows "✓".
- *Fix:* set `hideDoneUntil` on steps 1–3 to the index of way 2's last step, as MG7 Time did.

**C1-12 · Major · Layer 3.** The odd/even sums scaffold is in Practice only. The Practice prompt always prints both kinds ("12 + 44. Even + even is…", `NumberShapePatterns.tsx:381`; screenshot `u4-practice-k3-820x1180.png`), and the picture labels them ("2 is even"). The Test asks "12 + 44. Is the sum odd or even?" with no kinds (`NumberShapePatternsTest.tsx:68`). The rule says the Test never leaves out a scaffold that Practice always shows.
- *Fix:* in about half of the draws, ask "Is the sum odd or even?" with no kind words. Bring the kinds and the pairs picture in after a miss or Show hint.

**C1-13 · Major · Layer 5 / 8.** The pairs picture is too wide to read. `dotsFrames` gives each term a column as wide as its biggest dot picture (`fmScenes.tsx:515-516`). For the Practice rules the scene is 1,990 px wide at the median, 4,210 px at the 90th percentile, and 4,870 px at most, because subtract rules start at 60–99 (script). FitWidth shrinks that into a ~620 px column, so 14 px dots draw at about 2–5 px. Check Q2's picture (3 … 28) is 1,700 px. This picture is decision 13A's "why", and it appears in Practice help for "Continue", "Is Sam right?", "Double" and "Compare ways".
- *Fix:* show the terms as numerals with a small pairs picture of the **ones digit only** (as the sums kind already does), or cap each column at ~90 px. Above 20, draw tens as one bar plus the ones in pairs. Re-measure at 820×1180 with the rail.

**C1-19 · Minor · Layer 3.** Two things Practice asks are never in the Watch. First, no pattern in the Watch adds an even number, so odd/even never stays the same: both patterns add an odd number (`NumberShapePatterns.tsx:36, 44`; only the sum 4 + 6 shows even + even). Yet Compare way 2's "keeps odd or even the same" is right half the time, and "every term is even" claims need an even step. Second, subtract rules (30% of "Continue" draws and of Test `continueQ`) are never shown.
- *Fix:* add a 3rd tab, "Start at 4. Add 6." (even, even, even: "adding an even number keeps odd or even"), whose last step counts down a subtract rule, or add a subtract example to the existing tab.

**C1-26 · Polish (decision 14A).** In Compare ways, the numbers never make "write the terms" the easier way to find the 12th term's odd/even. The rule asks that each way be the easy one about equally often. A future version could also ask "the 4th term" (where writing is easy), but 14A fixed the question, so this is noted only.

**C1-27 · Polish.** The sums picture draws the ones digits labeled as if they were the numbers ("2 is even" over 12 + 44; `NumberShapePatterns.tsx:379`, `fmScenes.tsx:541`).
- *Fix:* label it "the ones: 2 is even".

**C1-29 · Polish.** "Double, then add": "always odd" is right in 67% of draws (6 of 9 rules, `NumberShapePatterns.tsx:308-318`). Add 2 more "add 2" rules.

### All units / device

**C1-21 · Minor · Layer 8.** Watch pair pictures render small on an iPad. The 520 px number line and list stages show at about 65% in a pair column, so tick labels are about 9 px and list text about 11 px (`screenshots/round-0/u1-explore-1180x820.png`). The builder flagged this too.
- *Fix:* give the hop line and the list a `compact` layout (fewer labels, 20 px text) for the pair column.

**C1-25 · Minor.** (Folded into C1-07.) The Test's stop-line box has no "leave it empty" instruction.

## 5. Persona walkthrough highlights

- **First-timer, Unit 1 Check Q2 ("Is 45 a multiple of 6?").** The picture already shows 45 sitting between the labels 42 and 48 (C1-04). She taps No and is right. The replay ends on "6 × 7 = 42 and 6 × 8 = 48" (C1-03), and the next two boxes ask exactly those numbers. She passes the Check without ever multiplying. In Practice "Is it a multiple?" she taps Yes, and the done line reads "Yes! 8 × 6 = 48." above "8 × ☐ = 48" (C1-02).
- **Procedure-follower, Unit 2 "Factor or multiple?".** After two problems he learns that the second question is always "multiple", second button. The third box's number is in the story. He earns the bucket's stars without connecting "factor" and "multiple" (C1-06). On the Unit Test's whole list he notices the last line is always 🛑 (C1-07).
- **Student with a division gap, a near-100 list (96).** Line "Try 7": he taps ✗, then sees "96 ÷ 7 = ☐ R ☐". The hint "Start with 10 groups of 7" works. On "Try 3" the boxes ask "3 × ☐ = 96", and the hint "How many groups of 3 make 96?" gives no way in. After 2 misses Show me gives 32, and this repeats on about 7 lines of a 22-step problem. A helped solve means "Try one like it", which can be another near-100 list (C1-09).
- **Student with a gap (odd/even), Unit 1 "Is Sam right? every multiple of 4 is even".** He taps No, and the replay says "Odd, even, odd, even" over 4, 8, 12, 16, 20, 24, 28 (C1-01).

## 6. What's working well

- **The shell.** It meets the current rules: read-aloud, Watch first with skip-then-miss, Try one like it with `makeUnlike` and side doors closed, `cfuJustPassed`, the practice glow, honest stars through `recordSolve`, and the primes-to-20 re-check every 20 solves.
- **The factor list.** It follows Mr. Lee's method: 1, 2, 3, … in order, one line per number, ✓ / ✗ / 🛑 with spoken words, and "you've reached the other half". Lines appear one at a time, so the Practice board never shows where it stops. There are no arcs or outside-in reading anywhere (FactorRainbow is unlisted).
- **Decision 4B.** Factor, factor pair and product are taught with the array and asked in Check Q1, as his note asked.
- **The sieve (10C).** It is real work: four tap rounds and a count, over 20-number windows from 11 to 100, and what is left is truly prime.
- **The rest.** The Sort (P / C / N, then a non-trivial factor pair), "never R 0" (`rPair`), and the groups sentence on one line (3A) all work. The sums rules are taught, checked and practiced (13A + note). Compare ways is a required bucket (14A). Stage 10 = a + 9 × b uses the table (15B).
- **Tests.** Every Test question has no picture and no hint, and Yes/No follow-ups are on every Yes/No.
- **Shared code.** `HundredChart` (now in `shared/anim`), `groupsSentence.fillIn` (the new `accept` is optional) and `BoardCell.signSay` are additive. MG1's file is a pure re-export, the old props render identically (only new optional props were added), and MG7 Division's `dwKit` re-exports `fillIn` / `frameText` unchanged. **MG1 Place Value to 120 and MG7 Division should behave the same** (code diff; not re-run in a browser).

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. **Captions come from the numbers drawn** (from C1-01; all grades): "A caption that names a pattern ('odd, even, odd, even', 'every one is even') is built from the numbers on screen, never hard-coded; render it for every value the generator can pass."
2. **Number lines don't end at the answer** (from C1-04; extends 'Number lines run past the answer'): "On an ask frame, a hop or skip-count line runs a random amount past the asked number and labels only 0 and the hop size; multiples are labeled as hops land."
3. **Practice Yes/No done-lines say only the decision** (from C1-02; extends the existing Check rule to Practice explains, all grades): "In Practice, a Yes/No step's `explain` stays on screen above its follow-ups, so it states only the decision; any number goes in the follow-up's own explain."
4. **Repeated-object scenes cap their width** (from C1-13; all grades): "A picture that draws one object per unit (dots, tiles) for each term caps every column (≈ 90 px) and the whole scene at ≈ 620 px; above 20, draw tens as bars or show only the ones."
5. **A whole-method Test doesn't end where the method stops** (from C1-07; grades 3–5): "When knowing where to stop is part of the method, the Test board shows a fixed number of lines (or lines past the stop), so the last line drawn never tells the stop."
6. **Hints past the times table fit the numbers** (from C1-09; grades 3–5): "A division or partner hint is built from q: '10 groups' only when q is 10–19; for bigger q, start from the nearest tens of groups (40 groups of 2 is 80), or the division method the needed lab taught."

## 8. What I could not check

- No new browser pass this round: the help-ladder walkthrough with sound, the measurements at 5 iPad sizes, and the Check-position checks during the Watch were not re-run. Layer 8 rests on the round-0 screenshots and frame sizes.
- Test no-repeat over 100,000 sittings was not re-measured (the generators are TypeScript; the builder reports 300 sittings with no repeats). Mark it **Unverified**.
- Real iPad speech: whether the ✓ / ✗ / 🛑 `signSay` words read well, and whether "🛑" is skipped by the voice.
- Real students, especially how long a near-100 list takes.
