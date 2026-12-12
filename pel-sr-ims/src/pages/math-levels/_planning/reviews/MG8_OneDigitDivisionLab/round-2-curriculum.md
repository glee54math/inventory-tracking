# MG8 Dividing Bigger Numbers: round 2 curriculum review (re-review)

- **Lab:** MG8 Dividing Bigger Numbers (`MG8_OneDigitDivisionLab`), 5 units + Module Test
- **Round:** 2 (re-review), 2026-12-11
- **Grade band assessed:** 4th and up (grade-4 level, any age, first time with multi-digit division and remainders, alone on an iPad, read-aloud on, iPad keyboard)
- **Standards:** 4.NBT.6 (+ 4.OA.3, only the meaning of "left over"), from `_planning/CCSS_K8_STANDARDS_REFERENCE.md`
- **Inputs:** `round-0-build.md`, `round-1-merged.md` (Lead's calls L1–L6 taken as decided), `round-1-fixes.md`, `plan.md`, `vocabulary.md`. `units/Divide.tsx` not reviewed (kept on purpose). The English review was not read.
- **How I checked:** read every changed unit, Test, kit and scene file. Ran a brute-force script (1,500–3,000 draws per Practice bucket, 4,000 sittings per Unit Test and the Module Test, 20,000 draws per Unit 3 and Unit 5 pool). Rendered the real Practice problems in a temporary harness (`StepProblem` with the lab's CSS) at 820×1180 with touch on, and answered wrong on purpose. Screenshots are in `screenshots/round-2/`. The harness is deleted.
- **Shared code:** the fixer changed no shared files this round. The shared files that show as changed in git date from the round-0 build. So I did not re-check other labs.

## 0. Status of round 1's fixes

36 Fixed · 2 Partly fixed · 1 Fixed, but caused a new problem · 0 Not fixed (39 Fix rows). Skipped as listed: C1-24, E1-03.

| ID | Status | Evidence / note |
|---|---|---|
| C1-03 | Fixed | `ddKit.tsx:88`, `:354`, `:736`. A one-short miss now says "There is room for another group of 4. Try a bigger fact." The product is not printed. |
| C1-09 | **Partly** | Fixed in the Checks (Units 2, 3, 5) and in the Unit 2, 3 and 4 Practice claims. **Not fixed in Unit 1 Practice "Is it right?" when the claim is wrong.** The replay ends on "Round 5. 30 used." That frame shows the answers to both follow-ups. See C2-02. |
| C1-02 + L1 | Fixed | The Look-here lines have no numbers. Check Q1 is 23 apples into 5 bags (4 R 3). |
| C1-01 + E1-12 | Fixed | Part 3 is asked over the apples at the `left` frame. The "the remainder" label shows only at the `name` frame (show-it and done). |
| C1-05 + E1-05 + E1-10 | **Fixed, but caused a new problem** | The total is ☐ everywhere, and the Test wording matches Practice. But the new two-step version asks "How many are in the 5 groups?" over a picture that prints "35 used". See C2-01. |
| C1-06 + E1-04 | Fixed | `jumpsFrames(..., { groups })` uses grouping captions. There is a new Watch tab, "Put 6 in each bag. How many bags?". Stories use these frames. |
| E1-06 | Fixed | The Key Idea says "less than the number you divide by". |
| C1-10 | Fixed | The top problem is ≤1.2% in every Unit 3 and Unit 5 pool (it was 12–13%). U2 "1 ten left over" is still 61%. The fixer showed the math forces this, and I agree. Boxes that are always 0 by the kind's own definition (the "no break" left over, the "box" remainder, the `aThree` R) are not counted as findings. |
| C1-11 + L2 | Fixed | Q2 is 91 ÷ 7. Its lines (1 ten, 2 left, 21 ones, 3) differ from the 72 ÷ 3 Watch. |
| C1-13 | **Partly** | Step 2 now varies. But the claim's look still decides Yes/No: "has a 0 → Yes" is right 75–80% of the time, and "a 0 in the tens → Yes" about 88–90%. See C2-03. |
| C1-16 | Fixed | "What is left? 156 − 120 = ☐" is typed after each pick (`ddKit.tsx:598-614`). Half the box draws use the Test's line form. |
| C1-17 + L4 | Fixed | The `fits` bucket has Yes 50.8%. The Test draws from the same pool. Smaller problems are in C2-05. |
| C1-18 | Fixed | The prompt is "Add the parts on top. ☐". The box picture is hidden during way 2, and way 1's chips show ✓. |
| C1-19 + L3 | Fixed | Q1 is 168 ÷ 7 (first pick 20). The Look here plays the Watch's 30. |
| C1-21 | Fixed | The Test bracket shows every work box, plain (`screenshots/round-2/u5-test-bracket-724d3-board.png`). C2-07 and C2-08 are about how the boxes are laid out and graded. |
| E1-01 + C1-23 | Fixed | Shell `:114`: "…Share one place at a time, biggest place first…" |
| E1-02 | Fixed | "Steps named" / "Bracket only", with the new lock note (shell `:368`). |
| E1-21 | Fixed | `canEach` (`ShareBigger.tsx:56`). |
| E1-22 + L5 | Fixed | `biggestTenQ` wording. |
| E1-23 | Fixed | Only code comments still say "biggest ten". |
| C1-04 | Fixed | Step 1 hint frame `at.small`. Step 2 rings the q × d tick and n. |
| C1-07 | Fixed | The Mia Check replay is rounds[4]→rounds[5] and ends with 6 still in the pile. |
| C1-12 | Fixed (from code and the fixer's screenshots) | `oneSpot` blocks of 10. |
| C1-14 | Fixed | Each Unit 3 enough slot is Yes 51.5% / No 51.5%. Module q5–q7 are about 51%. |
| C1-15 | Fixed | The Break apart Show me starts at `at.start`. Replays use show mode. |
| C1-20 | Fixed (from code) | `useCfuPointers` + `StuckBox` in `BoxPicks` (`ddKit.tsx:557, 691`). The lock was not tested in a browser. |
| C1-22 | Fixed | 0.000 final answers printed in another question per sitting (all six Tests, 4,000 sittings). 0% repeated problems. No Test slot's answer is above 40%. |
| E1-07, E1-08 + L6, E1-09, E1-11, E1-15, E1-16, E1-17, E1-18, E1-19, E1-24, E1-25, E1-26, E1-27, E1-28, E1-29, E1-31, E1-13/14/30, E1-20 | Fixed (spot-checked in code; the English checker owns the wording) | A grep finds no "the left over" noun, "Check with ×", "fits too" (except the Watch frame after a try), "Fill in:", or "hundred digit" in student text. |

## 1. Verdict

**Ready after fixes.** Round 1's big problems are fixed. The help no longer says the next box's number in the Checks. The box makes the student subtract. The Test bracket has work space, and the answers are spread out. Two help pictures in Unit 1 Practice still show the answer to the step being asked (C2-01, C2-02). Unit 5's Test asks Zoe's claim, which is never practiced and can be answered by checking for a 0 (C2-04).

## 2. Top 5 changes

1. **Unit 1 "Find the start": hide the "35 used" counter** while the student is asked (C2-01).
2. **Unit 1 Practice wrong-claim replay: stop on Mia's rounds**, not the full deal (C2-02).
3. **Zoe's claim: practice it, or take it off the Test,** and make sure a 0 doesn't decide it (C2-04).
4. **Ben's claim: make "does it have a 0 in the tens?" stop deciding Yes/No** (C2-03).
5. **"Does it fit?": vary how far Lee's pick is off, and give the "No" a replay** (C2-05).

## 3. Scorecard (round 2)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Left Over | Strong | OK | Strong | OK | Weak: the find-the-start ask picture and the wrong-claim replay print the step's answer | Strong | OK | OK |
| 2 Share Tens and Ones | Strong | OK | Strong | Strong | OK | Strong | OK ("1 ten left" 61%, math-forced) | OK |
| 3 Share Bigger Numbers | Strong | OK | Strong | OK | OK | Strong | Weak: Ben's claim decided by the 0 (88–90%) | OK |
| 4 Groups You Know | Strong | OK | Strong | OK | OK | Strong | OK (C2-05) | OK |
| 5 The Short Way | OK | OK | Weak: the Zoe Test kind is not practiced | OK | OK | Strong | Weak: Zoe decided by the 0 (99%); the right-claim follow-up is a copy | OK (box 4 px overhang) |

## 4. All findings (new this round)

### Unit 1: Left Over

**C2-01 · Major · Layer 5/7: Find the start, two-step: the ask picture prints the answer to step 1 (new problem from C1-05)**
- **Who it hurts:** Every student on half the "Find the start" draws that show a picture (about 1 in 4 of these problems). It also hurts the procedure-follower, who stops multiplying.
- **Evidence:**
  - `bagsFrames` keeps the purple running counter `run` ("35 used") on every frame after the last round (`ddScenes.tsx:84, 97`). `hideTotal` hides only the total.
  - The two-step version asks "How many are in the 5 groups? ☐" (answer 35) at `at.answer` (`LeftOver.tsx:406, 412`). The picture shows "35 used" in the top right. Screenshot: `screenshots/round-2/u1-findstart-two-step-ask-shows-used.png`.
  - The one-step version shows the same counter, so 5 × 7 is done for the student. Only "+ 2" is left. The Test asks it with no picture (`LeftOverTest.tsx:31`).
- **Fix:** In `bagsFrames`, when `hideTotal` is on, hide `run` (and the per-round `work` text "N rounds: 35 used") on the `left`, `answer` and `check` frames. Keep it in the Show me frames, the rounds the Show me plays. If a hint is wanted after a miss, add a `hint` frame that rings one bag ("7 in each bag"), not the product.

**C2-02 · Major · Layer 4/5: Practice "Is it right?": a wrong claim's replay ends on both follow-ups' answers (C1-09, not fixed here)**
- **Who it hurts:** The guesser who taps Yes on a wrong claim (half the draws of this kind).
- **Evidence:** `claimProblem` step 0 plays `rounds[last-1]→rounds[last]`, and with the lead-in it plays from `rounds[last-2]` (`LeftOver.tsx:369`). `rounds[last]` is the full correct deal:
  - The caption says "Round 5. 30 used."
  - Each bag holds 5, and 3 dots are in the pile.
  - Next, the student is asked "Give each bag 1 more. 9 − 6 = ☐ left over" (3) and "33 ÷ 6 = ☐ with 3 left over" (5).
  - Logged and screenshot: Mia says 33 ÷ 6 = 4 R 9, tap Yes, the replay ends on "Round 5. 30 used. 5 rounds: 30 used" (`screenshots/round-2/u1-practice-wrong-claim-replay-end.png`).
  - The Check version (Mia 30 ÷ 4) was fixed to stop with 6 still in the pile. Practice was not.
- **Fix:** Use the Check's pattern. Step 0 plays `rounds[last-2]→rounds[last-1]`, which is Mia's rounds, with cr still in the pile and the caption "Round 4. 24 used." Ring the pile. Step 1 is then asked at `rounds[last-1]`, as it is now. Re-check that the step 1 hint frame doesn't show `rounds[last]` either.

**C2-10 · Minor · Layer 3/4: Mia's Check Look here says the opposite of the lesson**
- **Who it hurts:** The student who misses Mia's Yes/No (skip, then miss) or its first follow-up.
- **Evidence:** Q3 and its "Give each bag 1 more. 6 − 4 = ☐" follow-up use `LOOK.left`, "Look here. What is left is not enough for every bag." (`LeftOver.tsx:26, 162, 173`). For Mia, the 6 left over IS enough for every bag. A student who hears the line before answering is pushed to "Mia is right". It is also heard right before "Give each bag 1 more."
- **Fix:** Give Q3 its own look on the same Watch spot: "Look here. What is left over must be less than the number of bags." Use it for both Q3 and its first follow-up.

### Unit 3: Share Bigger Numbers (+ Unit 3 Test and Module Test)

**C2-03 · Major · Layer 7: Ben's claim is still decided by where the 0 is (C1-13, partly fixed)**
- **Who it hurts:** The procedure-follower, in Practice "Is it right?", Unit 3 Test q4 and q8, and Module q8.
- **Evidence:**
  - Brute force, 1,500 Practice draws: "has a 0 → Yes" is right 80% of the time.
  - "Has a 0 in the tens → Yes" is right 88–90% (expected 87.5%). Every right claim has the 0 in the tens. A dropped 0 (50% of wrong claims) and a moved 0 (12.5%) have none there. Only the wrong-ones claims (12.5%) keep it.
  - So a student who never divides gets about 9 in 10 of these right. The step-2 box now varies, which is fixed.
- **Fix (pick one):**
  - (a) Let the claim pool also include problems whose answer has no 0, e.g. 856 ÷ 4 = 214, where a wrong claim adds a 0 (204). Then "a 0 in the tens" is right about half the time, and "Ben left out the 0" stays the main wrong kind.
  - (b) Keep the pool. Make most wrong claims keep the 0 in the tens (wrong ones 207, wrong hundreds 308) and few drop it. This lowers the shortcut to about 60%, but the "left out the 0" misconception is then rare.
  - I recommend (a). Re-run the shortcut check: target 40–60% for both "has a 0" and "a 0 in the tens".

### Unit 4: Groups You Know

**C2-05 · Minor · Layer 4/7: "Does it fit?": a pattern answers the follow-up, and the "No" has no replay**
- **Who it hurts:** The guesser, in Practice `fits` and on Unit 4 Test q3 and q7.
- **Evidence:**
  - A too-many pick is always exactly one ten over (`p = t + 10`, `GroupsYouKnow.tsx:355`; `GroupsYouKnowTest.tsx:22`). So "Pick the biggest tens number that fits" is always Lee's number − 10 (100%).
  - A fitting pick is always the biggest (`p = t`), so a pick that fits but isn't the biggest never comes up.
  - For "No" draws, step 0 has no `playOnMiss`, and its Show me is one frame (`from = to = at.start`). A wrong tap shows only the ringed box and the hint "Is 300 more than 279?" (`screenshots/round-2/u4-fits-no-wrong-tap.png`). The checklist calls for a two-button wrong tap in Practice to play the show-it.
  - Lee's pick can be "100 groups" (t = 90) in a lesson about tens numbers.
- **Fix:**
  - Draw a too-many pick of t + 10 or t + 20 (still over n), so the follow-up isn't a fixed offset.
  - Let about a third of the fitting picks be a smaller tens number. The "What is left?" follow-up already varies.
  - Add a `boxFrames` frame that shows only "4 × 40 = 160 is too many" (no fitting pick), and play start→that frame on a wrong tap and on Show me.
  - Draw only problems where t ≤ 80, so Lee's pick stays a tens number.

### Unit 5: The Short Way (+ Unit 5 Test)

**C2-04 · Major · Layer 3/7: Zoe's claim is on the Test but never practiced; a 0 decides it; its right-claim follow-up is a copy**
- **Who it hurts:** Everyone on Unit 5 Test q5 and q9 (2 of 10, pass 9).
- **Evidence:**
  - Unit 5 Practice has only "Steps named" and "Bracket only" (`ShortWay.tsx:230-233`). Zoe appears only in Check Q3. `plan.md` says "Each Unit Test: 10 questions over every Practice kind". (Round 1 missed this. It is the same gap as C1-17 in Unit 4.)
  - A wrong Zoe claim always drops the 0 (`dropZero`, `ShortWayTest.tsx:30`). Brute force: "has a 0 → Yes" decides 98.8% of 4,000 sittings.
  - The right-claim follow-up "What digit goes on top first?" is the first digit of Zoe's printed answer in 100% of draws (e.g. "Zoe says 456 ÷ 9 = 50 R 6" → 5). This breaks "A right claim's follow-up asks real work".
- **Fix (Needs the user's decision, or a Lead's call like L4):**
  - (a) Add an "Is it right?" Practice kind to Unit 5 (Stage A), with C2-03's mixed wrong claims. Its right-claim follow-up asks a box the claim doesn't print: the bring-down number ("After the hundreds, how many tens are there to share? ☐") or the last subtraction. This adds a star kind. Stage A then has 5 kinds, so re-check the 3-star cap math in `ShortWay.tsx:183`.
  - (b) Replace the two Zoe Test slots with `bracketSmallQ` / `bracketLeftQ`. Keep Zoe as a Check idea only.
  - Either way, fix the right-claim follow-up and the 0 shortcut if Zoe stays on the Test.

**C2-07 · Minor · Layer 7: the bracket's box layout makes the "where do I start?" decision**
- **Who it hurts:** The student with a gap, on "Bracket only" and on the Test's "not enough in the first place" questions (Unit 5 Test q3; Module q10 and q11 when the first digit doesn't share).
- **Evidence:** `BracketBoard` puts a top box only over the digits that get an answer digit (`ddKit.tsx:418`). For 156 ÷ 4, the empty spot over the 1 tells the student to start with 15 tens. Units 3–5 teach exactly this decision ("Are there enough hundreds?"). The rows of work boxes also show how many cycles there are. This is the MG7 rule "Answer rows don't show the answer's size".
- **Fix:** On Stage B and Tests, draw a top box over every digit. A box over a digit that doesn't share may stay empty and is never marked right or wrong (as in MG7's stack rule). Stage A can keep the current layout, because its names say it. If this is too heavy for the work rows, do it only for the top row. Needs the user's OK if he prefers the classic look.

**C2-08 · Minor · Layer 7: the Test grades every bracket box (up to 13) with pass 9 of 10**
- **Who it hurts:** A careful first-timer on Unit 5 Test (5 bracket questions, two 4-digit) and Module q10 and q11. One slip in any box (a bring-down typed as "3" instead of "36") fails the whole question. The pass is 9 of 10, so two slips fail the Test.
- **Evidence:** `bracketQ` grades `stages.flatMap(cells)` (`ddTest.tsx:83`). The merged list allowed "at least the top digits and R".
- **Fix (Needs the user's decision):**
  - (a) Keep it. The boxes are the method, and Practice grades them too.
  - (b) Grade the top digits and R. The other boxes are work space that is shown but not graded.
  - (c) Keep every box but pass the Unit 5 Test at 8 of 10.
  - I lean to (b) for the 4-digit questions only.

**C2-09 · Polish · Layer 8: the first product box sits 4 px left of the bracket**
- **Evidence:** Measured at 820×1180 on the Test board for 724 ÷ 3. The first product box starts at x = 116. The digit columns start at 120. The minus is at 100–115, left of the bracket's side line (`screenshots/round-2/u5-test-bracket-724d3-board.png`). This came from X-01. It is a looks issue only.
- **Fix:** Shift `.brk-pc` right by the minus width on the first cycle, or put the minus in the divisor column's right padding.

### All units

**C2-06 · Minor · Layer 5/7: "Check by multiplying" steps answer the printed starting number, and right-claim check pictures show sharing**
- **Who it hurts:** The guesser. They type n without multiplying and get a clean step.
- **Evidence (brute force):**
  - The typed answer equals a number already printed in: the Unit 1 story bucket's step 2 "d × q + r = ☐" in 100% of draws; Unit 1 right claims' "+ r = ☐" in about 100% of right claims; Unit 2 and Unit 3 right claims' last step (761 and 731 of 1,500 draws, i.e. all right claims); and the last box of every Unit 1 lines Step 4 and Test lines question.
  - The right-claim check steps in Units 2 and 3 are asked over the sharing picture (`ShareTensOnes.tsx:305-306`: ask `leftT`/`combine`, Show me `combine`, a one-frame Show me; `ShareBigger.tsx:294`). The picture doesn't show multiplying, even though Unit 2 has `checkRowsFrames` for exactly this.
  - Each problem still has real typed work elsewhere, so no star is free.
- **Fix:**
  - For right claims in Units 2 and 3, ask the multiply step over `checkRowsFrames(n, d)` (rows → sum) and its add step at `same`. Give the add step a two-frame Show me.
  - Keep "get back to n" as a check, but make sure the multiply box (d × q = ☐) comes first on every path, including the Unit 1 story bucket, where it is now folded into one "d × q + r = ☐" box. Split that box into "d × q = ☐", then "+ r".

## 5. Persona walkthrough highlights

- **The procedure-follower, Unit 1 "Find the start" (☐ ÷ 5 = 7 with 2 left over), two-step version.** The first question is "How many are in the 5 groups?". The answer, "35 used", is in purple at the top of the picture, so they type 35. They then add 2 without ever multiplying. On the Test, the same question has no picture, and they have never done 5 × 7 here.
- **The guesser, Unit 1 Practice "Is it right?" (Mia says 33 ÷ 6 = 4 R 9).** They tap Yes. The replay deals every round and stops on "Round 5. 30 used", with 5 in each bag and 3 in the pile. The next two boxes ask 3 and then 5. They copy both, and the solve counts as helped, so it isn't a free star. But the replay taught the answer, not why 9 left over is too many.
- **The student with a gap, Unit 5 Test (Zoe says 423 ÷ 7 = 6 R 3).** They never practiced Zoe. Then they notice that every "No" Zoe answer has no 0. On the next Zoe question ("456 ÷ 9 = 50 R 6"), they tap Yes and type 5 for "What digit goes on top first?", copied from Zoe's 50. They pass both parts without dividing.

## 6. What's working well

- The help ladder is now honest in every Check. Wrong-tap lines give only the reason ("Sam did not break the tens left over into ones."). Replays stop before the asked number, as in Sam 75 ÷ 5, Ben 832 ÷ 4 and Zoe 624 ÷ 6.
- The box now makes the student subtract after every pick. The Test's line form is half of Practice, and "Does it fit?" is practiced with Yes at 50%.
- Answers are well spread. No single problem is drawn more than 1.2% of the time in Unit 3 or Unit 5 (999 ÷ 9 was 12–13%).
- The Tests are clean. In 4,000 sittings of each Test: 0 repeated problems, no final answer printed in another question, and no slot's answer above 40%. Every Yes/No slot is right 50–52% of the time, and no sitting has all-Yes or all-No.
- The Test bracket gives the student a full work space. The grouping story ("Put 6 in each bag. How many bags?") has its own Watch tab and captions.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. *(Source: MG8 C2-01; all grades.)* "A running counter or readout on a picture (e.g. '35 used') counts as printed text. When a step asks for that number, hide the counter on the ask and hint frames. It shows only in Show me."
2. *(Source: MG8 C2-02; all grades. It extends 'Replays, Show me and notes stop before the next box'.)* "A fix to a Check's replay is also made in the Practice kind that shares its picture. Check every claim kind's Practice replay on a wrong claim."
3. *(Source: MG8 C2-03, C2-04; grades 3–5.)* "A claim about a missing 0 also needs claims about answers with no 0. Wrong claims that add a 0 or keep it must be as common as wrong claims that drop it, so 'look for a 0' is right 40–60% of the time."
4. *(Source: MG8 C2-04; all grades. It extends 'every Test kind is practiced'.)* "Every Check claim kind that a Test asks is a Practice kind. The lab's checker list (Mia, Sam, Ben, Lee, Zoe) is checked against the Practice kinds."

## 8. What I could not check

- Real iPad speech, the keyboard and touch. The harness ran with speech off.
- The skip-then-miss lock in Unit 4's box picks (C1-20). I checked this from code only.
- The Explore Watch carousels after the new Unit 1 "groups" tab, and the "Check sits under the line being filled" measurement with the keyboard open. Neither was re-measured this round.
- Real students.
