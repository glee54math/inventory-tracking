# MG8 Dividing Bigger Numbers: round 3 curriculum review (re-review, final round)

- **Lab:** MG8 Dividing Bigger Numbers (`MG8_OneDigitDivisionLab`), 5 units + Module Test
- **Round:** 3 (re-review, final), 2026-12-11
- **Grade band assessed:** 4th and up (grade-4 level, any age, first time with multi-digit division and remainders, alone on an iPad, read-aloud on, iPad keyboard)
- **Standards:** 4.NBT.6 (+ 4.OA.3, only the meaning of "left over"), from `_planning/CCSS_K8_STANDARDS_REFERENCE.md`
- **Inputs:** `round-2-merged.md` (Lead's calls L7–L11), `round-2-fixes.md` (L12–L14), `plan.md`, `mockup-v2/answers.json` (11A: stars 4 and 5 need Stage B). `units/Divide.tsx` not reviewed (kept on purpose). The English review was not read.
- **How I checked:**
  - Read every file the fixer changed: the shell, `ddLogic.ts`, `ddKit.tsx`, `ddTest.tsx`, `ddScenes.tsx`, and all unit and Test files.
  - Ran a brute-force script:
    - 300–1,500 draws per Practice bucket.
    - 4,000 sittings of every Unit Test and of the Module Test.
    - 20,000 claim draws.
    - 20,000 simulated Unit 5 star paths through the shell's star cap.
  - Read each Practice step's ask and hint pictures. Only the pieces actually drawn on the frame were counted, so hidden pieces don't show up as false hits.
  - Rendered the real problems in a temporary harness at 820×1180 with touch on. The harness used `StepProblem` / `UnitTestView`, the lab CSS and the unit rail. For the bracket, I also rendered at 1133×744, 1180×820 and 744×1133. I answered wrong on purpose.
  - Screenshots are in `screenshots/round-3/`. The harness is deleted.
- **Shared code:** the fixer changed no shared files this round. The shared files that show as changed in git date from the build. So I did not re-check other labs.

## 0. Status of round 2's fixes

19 Fixed · 1 Fixed, but caused a new problem · 0 Partly · 0 Not fixed (20 Fix rows; C2-08 was "no code change" by L10). L12 (the Unit 5 star cap) is applied, with one gap (C3-02).

| ID | Status | Evidence / note |
|---|---|---|
| C2-01 | Fixed | With `hideTotal`, the "N used" counter is cleared from the left-over frame on (`ddScenes.tsx:103`). The two-step "Find the start" ask shows no counter and no total (`screenshots/round-3/u1-findstart-two-step-ask.png`). |
| C2-02 | Fixed | A wrong claim's replay plays Mia's own last round and stops with her pile still there, ringed (`LeftOver.tsx:376-388`). Example: 15 ÷ 7, Mia says 1 with 8 left over. The replay ends on "1 round: 7 used" with 8 in the pile (`u1-mia-wrong-replay-end.png`). |
| C2-03 + L7 | Fixed | `zeroClaim` over 20,000 draws: "has a 0 → Yes" is right 49.6% of the time, and "a 0 in the tens → Yes" 49.6%. Two-digit claims are 18.2% of draws, and all of them are No. That is the "too small" reason the lab teaches, so it is fine. |
| C2-04 + L8 | Fixed | Zoe is a Practice kind (`ShortWay.tsx:233`), with Yes 48.3% and the same pool as the Test. The right-claim follow-up "how many ones are there to share?" is never printed in the claim: in 4,000 Unit 5 Test sittings it was printed 0 times, and 0.3% of Practice draws. Stage B still locks on the 4 "Steps named" kinds only (`STAGE_B_TYPES = [2]`). |
| C2-05 | Fixed | `leePick` puts every pick on the right side of the Yes/No (20,000 draws, 0 wrong) and always picks a tens number ≤ 90. A wrong "Yes" tap plays start → "3 × 90 = 270 is too many." (`u4-fits-no-wrong-tap-end.png`). Yes is 46.3% in Practice and 49.2–50.8% on the Test. |
| C2-06 + L11 | **Fixed, but caused a new problem** | The multiply box is first on every claim and story path. Groups stories write q × d. Units 2–3 right claims use the rows picture, and the add step has a two-frame Show me. **But the new Unit 1 story box "Check by multiplying: 3 × 6 = ☐" is asked over a picture that shows its answer.** The bags picture prints "18 used", and the number line prints a tick label at 18. See C3-01. (The lines board's Step 4 "6 × ☐ + ☐ = ☐" was not split, as the fixer noted. Its numbers come from Steps 1–3 by design, and fading drops it. No new finding.) |
| C2-07 + L9 | Fixed | Stage B and the Tests have a top box over every digit. A lead box left empty is accepted. A digit typed there gets "1 is less than 5. Nothing goes on top of it. Leave it empty." (`u5-stageB-lead-box-typed.png`). The work rows still show where the first round ends (see C3-06, Polish, a note only). |
| C2-08 + L10 | No change (as decided) | Every bracket box is still graded on the Test. |
| C2-09 | Fixed | The columns are 54 px. No box hangs past the bracket. I measured 4-digit Stage B at 1133×744, 1180×820, 744×1133 and 820×1180 with the rail: the page is never wider than the screen, and the bracket never scrolls sideways. |
| C2-10 | Fixed | `LOOK.miaLeft` "What is left over must be less than the number of bags." is used for Q3 and its first follow-up (`LeftOver.tsx:28, 164, 175`). |
| E2-01 … E2-11 | Fixed (spot-checked in code; the English checker owns the wording) | A grep finds no "won't share" in student text and no "The 0 hundreds are". It does find "Nothing is left. Bring down …", "How many are in the 5 bags?", "What number goes in the blank?", the piles make/made wording, and "Does 120 fit in 136?" in the Check, Practice and Test. |
| L12 (star cap) | Fixed, with a gap | The cap holds The Short Way at 3 stars until Stage B is done. In 20,000 simulated paths, a star was never announced without lighting (0 of 320,000 solves). The reverse can happen: a star can light without being announced. See C3-02. |

## 1. Verdict

**Ready after one small fix.** Round 2's problems are all fixed. Zoe and Ben can no longer be answered by looking for a 0. "Does it fit?" is practiced and replays its "No". The Tests are clean: 0 repeats and 0 answers printed elsewhere in all six Tests, and every Yes/No slot is right 49–51% of the time.

The one Major is new, and it comes from a round-2 fix. Unit 1's new "Check by multiplying: 3 × 6 = ☐" box in Stories is asked over a picture that already shows 18 (C3-01). The fix is about a line of code.

## 2. Top 5 changes

1. **Unit 1 Stories: ask "Check by multiplying" over a picture that doesn't show the product** (C3-01).
2. **The Short Way star cap: announce a star when one lights,** not only hide stars that don't (C3-02).
3. **Zoe's wrong-tap replay: show why the claim is wrong** (a multiply check), not just the hundreds digit Zoe got right (C3-03).
4. **"Does it fit?": redraw when "What is left?" equals Lee's pick** (C3-04, rare).
5. **Number line at 0 left over: drop the second "0 left over" label,** which overlaps the caption (C3-05).

## 3. Scorecard (round 3)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Left Over | Strong | OK | Strong | Strong | Weak: the Stories multiply box is asked over "18 used" or the 18 tick | Strong | OK (C3-01 makes that box copyable) | OK |
| 2 Share Tens and Ones | Strong | OK | Strong | Strong | Strong | Strong | OK ("1 ten left" 62%, forced by the math, accepted in round 1) | OK |
| 3 Share Bigger Numbers | Strong | OK | Strong | Strong | Strong | Strong | Strong (Ben 50/50) | OK |
| 4 Groups You Know | Strong | OK | Strong | Strong | Strong | Strong | Strong | OK |
| 5 The Short Way | Strong | OK | Strong (Zoe practiced) | OK (C3-03) | OK | Strong | OK (C3-02 under-announces a star) | Strong |

## 4. All findings (new this round)

### Unit 1: Left Over

**C3-01 · Major · Layer 5/7: Stories: the new multiply box is asked over a picture that shows its answer (new problem from C2-06)**
- **Who it hurts:** The procedure-follower and the guesser, on every Stories draw that shows a picture (about half of them).
- **Where:** Left Over → Practice → Stories, step 2, "Check by multiplying: 3 × 6 = ☐".
- **Evidence:**
  - **"How many in each" stories (bags).** Step 2 is asked at `bags.at.answer` (`LeftOver.tsx:323`). `bagsFrames` keeps the purple running counter `run` on every frame after the last round. It is cleared only when `hideTotal` is on (`ddScenes.tsx:97, 103`). So the picture says "18 used" in the top right while the box asks 3 × 6 (`screenshots/round-3/u1-story-each-step2-ask.png`).
  - **"How many groups" stories (number line).** Step 2 is asked at `jumps.at.answer` (`LeftOver.tsx:328`). The tick labels `tl1…tlq` stay on, so the end of the last jump is labeled with q × d, the box's answer (`u1-story-groups-step2-ask.png`).
  - **The same number shows earlier, too.** Step 1's Show me and its done frame end on that same picture, so the counter or tick is visible right before step 2.
  - **Brute force, 400 draws:** the step-2 ask picture prints the answer in 150 of 150 picture draws, and the hint picture in 295 of 295.
  - Before C2-06 the box asked d × q + r (= n, printed in the story). So this copy is new.
  - Step 1, the story answer, is still real work, so the star is not free. But the multiply habit the fix asked for is skipped.
- **Fix:**
  - (a) Recommended, and the same as Units 2–3. Ask steps 2 and 3 over `checkRowsFrames(n, d)`, on both story paths:
    - Step 2 at `rows.at.rows`, Show me `rows.at.tens` → `rows.at.sum`.
    - Step 3 at `rows.at.sum`, Show me `sum` → `same`.
    - Pass `frames: rows.frames` in each plan, as `ShareTensOnes.tsx:310-311` does.
    - For q < 10, the rows draw d rows of q cubes: a times array, which is right for a one-digit fact.
  - (b) Smaller, two changes:
    - Bags: a `bagsFrames` option that clears `run` after the last round, as `hideTotal` does, but keeps the total.
    - Number line: a `jumpsFrames` option that hides the tick labels `tl1…tlq` on the left, answer and check frames, keeping 0 and n.
  - Re-run the ask/hint-picture brute force on `leftOver/story s1`. The target is 0.

**C3-05 · Polish · Layer 5/8: number line at 0 left over: "0 left over" is drawn twice and overlaps the caption**
- **Where:** Any `jumpsFrames` picture with r = 0, at the answer frame and after. Example: the Unit 1 "how many groups" stories (`u1-story-groups-step2-ask.png`: "12 ÷ 2 = 6 with 0 left over" runs into a second "0 left over").
- **Evidence:** `ddScenes.tsx:228`. `leftL` is set to "{r} left over" even when r = 0, at the end of the line. The caption at `:229` says the same thing just under it.
- **Fix:** When r = 0, leave `leftL` empty, as the left-over bar already is (`:224`).

### Unit 4: Groups You Know

**C3-04 · Polish · Layer 7: "Does it fit?": the "What is left?" answer can equal Lee's pick**
- **Where:** Groups You Know → Practice → Does it fit?, step 2; and the Unit 4 Test, Lee's pick (q3, q7).
- **Evidence:** When n = p × (d + 1), the answer of "What is left? 360 − 320 = ☐" is 40, which is the "Lee picks 40 groups" printed just above it. The brute force found 0.006 per sitting on the Unit 4 Test (2 slots), so about 0.3% of these questions.
- **Fix:** In `fitsProblem` and `leePickQ`, redraw when `n − d × p === p`.

### Unit 5: The Short Way

**C3-02 · Minor · Layer 7: the 3-star cap hides stars honestly, but can light a star without announcing it**
- **Who it hurts:** A student who finishes "Bracket only" before Zoe has her 2 clean solves.
- **Where:** The Short Way → Practice → Mixed, on the solve that completes Stage B.
- **Evidence:**
  - The wrapper (`MG8_OneDigitDivisionLab.tsx:466`) only turns a shared "star" into "progress".
  - Take a student with all 4 "Steps named" kinds and 5 of 6 "Bracket only" solves. Before the last solve, the shared count is 4 (ceil(5 × 13/16) = 5, capped at 4), and the lab shows 3.
  - The solve that completes Stage B leaves the shared count at 4, so the engine says "progress". But the cap lifts, and the lab shows 4. A star lights in the header and the rail, while the student is told "That counts. Keep going to fill your next star."
  - Simulation: 2,508 of 320,000 solves, about 1 student in 8 when Zoe's solves come at random times.
  - A star was never announced without lighting (0). So honest stars hold in that direction.
- **Fix:** In `onSolved`, compare the shown counts both ways:

  ```ts
  const b = starCount(unit, before), a = starCount(unit, applySolve(before, clean, bucket));
  if (out === "star" && a <= b) return "progress";
  if (counts && clean && a > b) return "star";
  return out;
  ```

**C3-03 · Minor · Layer 4: Zoe's wrong-tap replay never shows why Zoe is wrong**
- **Who it hurts:** The guesser who taps Yes on a wrong Zoe claim (half of the "Is it right?" draws).
- **Where:** The Short Way → Practice → Is it right?, step 1, on a wrong tap or Show me.
- **Evidence:**
  - The replay plays only the hundreds round, `at.q[0]` → `at.r[0]` (`ShortWay.tsx:267`). It has to stop there, because step 2 asks the ones to share after the tens.
  - Every wrong Zoe claim (dropped 0, added 0, wrong ones digit) has the right hundreds digit. So the replay only shows Zoe being right. Example: "Zoe says 611 ÷ 3 = 202 R 2". The replay ends on the 2 over the 6, "6 hundreds ÷ 3 = 2 hundreds" (`u5-zoe-wrong-tap-replay.png`).
  - The student then taps No, the only button left, with no reason shown. The hint, "Check by multiplying: 3 × 202 + 2. Do you get back to 611?", is good, but it is text only.
  - This is close to the checklist line "Yes/No help is about the Yes/No: never only ✓ for a No."
- **Fix:** Add a caption-only frame for the claim check and play start → that frame on a wrong tap and on Show me:
  - Wrong claim: "Check: 3 × 202 + 2 = 608. 608 is not 611." It prints no box's answer.
  - Right claim: "Check: 2 × 449 + 1 = 899. We get back to 899."
  - Don't write the product d × q alone, because a right claim's step 3 asks it.
  - Ben (Unit 3) is fine. His replay reaches the tens, which decides the 0 kinds.

**C3-06 · Polish · Layer 7: Stage B's work rows still show where the first round ends (note for Mr. Lee; no fix needed)**
- **Where:** The Short Way → Practice → Bracket only, and the Unit 5 / Module bracket questions.
- **Evidence:** L9 put a top box over every digit, and that is done. But the first product box still sits under the digits the first round uses. In 196 ÷ 5 it ends under the 9 (`u5-stageB-lead-box.png`), which tells a careful student to start with 19 tens. The number of work rows also gives the number of rounds. Round 2's C2-07 offered "top row only" as the lighter fix, and the Lead took it.
- **Fix (only if Mr. Lee wants it):** Draw the work rows at a fixed width and position (one row pair per digit, unused rows blank and never marked), as MG7's stack rows do.

**C3-07 · Polish · Layer 5: Zoe's right-claim "Check by multiplying" Show me plays the bracket, not multiplying**
- **Where:** The Short Way → Practice → Is it right?, step 3 on a right claim.
- **Evidence:** The step plan is `{ ask: at.r[1], from: at.answer, to: at.answer }` (`ShortWay.tsx:269`). So Show me ends the bracket, which shows the claim's answer again, instead of showing 4 × 238. Units 2–3 got `checkRowsFrames` in round 2 for exactly this step.
- **Fix:** Ask step 3 over `checkRowsFrames(n, d)`, as `ShareBigger.tsx:310` does. A 3-digit q draws labeled rows.

## 5. Persona walkthrough highlights

- **The procedure-follower, Unit 1 Stories** ("Max has 20 stickers… into 3 bags"):
  - They type 6 and 2, which is right.
  - The next box asks "Check by multiplying: 3 × 6 = ☐", with "18 used" in purple at the top of the picture. They type 18 without multiplying.
  - Then they type "18 + 2 = 20", and 20 is in the story.
  - The solve is clean, and the check taught nothing (C3-01).
- **The guesser, Unit 5 "Is it right?"** ("Zoe says 611 ÷ 3 = 202 R 2"):
  - They tap Yes. The replay shows 6 hundreds ÷ 3 = 2 hundreds, the same as Zoe's 2.
  - They tap No because it is the other button. The "why" is only in the text hint (C3-03).
  - The next box, "after the tens, how many ones are there to share?", makes them do the bracket. So the problem as a whole still teaches.
- **The student with a gap, The Short Way stars:**
  - They finish all of "Bracket only" while Zoe still needs one more clean solve.
  - A fourth star lights in the rail, but the message says "Keep going to fill your next star" (C3-02).
  - This is confusing, but harmless.

## 6. What's working well

- **Claims are decided by the math now.** Ben and Zoe draw from one pool where a 0 is right half the time. The wrong kinds are a dropped 0, an added 0 and a wrong ones digit. Every follow-up asks a number no claim prints. The Unit 3 and Unit 5 Tests use the same generator.
- **Every Test kind is practiced.** Zoe, Lee's pick, Mia, Sam and Ben all have Practice kinds with the Test's words.
- **The replays stop in the right place.** Mia's replay stops with her pile still there. "Does it fit?" plays "too many" on a No. Units 2–3 right claims check by multiplying over the rows picture.
- **Stage B no longer gives away where to start in the top row.** A digit typed over a place that doesn't share gets a clear line that names the move.
- **Tests:** 4,000 sittings of each Test gave 0 repeated problems and 0 answers printed in another question. No Yes/No sitting is all Yes or all No, and every slot's top answer is ≤ 40%.
- **Device:** the bracket fits at every iPad size with the rail, and the page never scrolls sideways.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. *(Source: MG8 C3-01, from round 2's C2-06; all grades. It extends "Earlier boxes' pictures hold no later answer".)* "When a fix adds or moves a typed box, re-run the ask-picture and hint-picture check on that box. A running counter, tick label or readout the picture already had can be the new box's answer."
2. *(Source: MG8 C3-02; all labs with a per-lab star cap or lock.)* "A lab that changes the shown star count (a cap, a stage lock) compares the shown count before and after each solve in both directions. It says 'star' when the shown count rises, even if the shared count didn't, and 'progress' when it doesn't, even if the shared count did."

## 8. What I could not check

- Real iPad speech, the iPad keyboard and real touch. The harness ran with speech off.
- The skip-then-miss lock in the Checks and the Watch carousel heights. The fixes didn't touch them, so I did not re-measure them.
- Real students.
