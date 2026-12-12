# MG8 Dividing Bigger Numbers: round 1 curriculum review

- **Lab:** MG8 Dividing Bigger Numbers (`MG8_OneDigitDivisionLab`), 5 units + Module Test
- **Round:** 1 (full review), 2026-12-11
- **Grade band assessed:** 4th and up (grade-4 level, any age, first time with multi-digit division and remainders, alone on an iPad, read-aloud on, iPad keyboard)
- **Standards:** 4.NBT.6 (+ 4.OA.3, only the meaning of "left over"), from `_planning/CCSS_K8_STANDARDS_REFERENCE.md`
- **Judged against:** `plan.md`, `vocabulary.md`, mockup v2 and Mr. Lee's `answers.json` (R taught in Unit 1, "remainder" from the first Watch, any pick that fits on the box with a star only for the biggest, blank remainder box gives a message with no try, Unit 3 starts with "enough hundreds?"). `units/Divide.tsx` is not reviewed (kept on purpose).
- **How I checked:** read every unit, Test, kit and scene file; ran a brute-force script (4,000 draws per Practice bucket, 20,000 sittings per Test); walked Units 1, 2 and 5 in the browser at 820×1180 with touch on, sound on and speech logged, answering wrong on purpose. Screenshots are in `screenshots/round-1/`. The temporary harness is deleted.

## 1. Verdict

**Ready after fixes.** The plan is well built. Every unit works the method line by line, and the four ways of dividing (sharing by place, the box, the × check, and the bracket) connect to each other. The biggest problem is the help. In several places a hint, a wrong-tap replay or a "Look here" line says the number the next box asks for. Examples: "4 × 7 = 28 fits too", "Sam forgot the 2 tens", and "Look here. 2 are left." A student who misses once can copy the answer without doing the division.

## 2. Top 5 changes

1. **Help says the next box's number** (C1-03, C1-09, C1-02). Make the wrong-tap lines, replays and Look-here lines name the idea, not the number.
2. **Unit 4 Practice never makes the student subtract, but the Test does** (C1-16). Also, "Does it fit?" is tested but never practiced (C1-17).
3. **Unit 5 Tests give a bracket with nowhere to write** (C1-21). Students would have to do 4-digit long division in their head.
4. **Answers repeat too often** (C1-10). In Unit 2, "1 ten in each group" is the answer about 4 times in 5. In Unit 5, 999 ÷ 9 comes up in 1 of 8 draws.
5. **Checks reuse the Watch's numbers** (C1-01, C1-11, C1-19). The Unit 1 remainder question prints "the remainder" right on its own picture. Unit 2 Q2 and Unit 4 Q1 copy lines from the Watch exactly.

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Left Over | Strong | OK | Weak: "how many groups" stories are never shown; Find the start always printed in Practice, bare on the Test | Weak: a miss names the answer; Look here says the answer | Weak: the remainder question's picture prints "the remainder" | Strong | OK | OK |
| 2 Share Tens and Ones | Strong | OK | OK | Weak: a wrong tap speaks the follow-up's number | OK (broken-ten cubes overlap) | Strong | Weak: "1 ten" in 77–80% of draws | OK |
| 3 Share Bigger Numbers | Strong | OK | OK | Weak (Ben's replay gives the 0) | OK | Strong | Weak: Ben's step 2 is always 0; "has a 0" decides Yes/No | OK |
| 4 Groups You Know | Strong | OK | Weak: the Test's subtract line and "fits?" are never practiced | OK | OK | Strong | Weak: Compare ways leaks way 1's parts | OK |
| 5 The Short Way | OK (4-digit only in Stage B and Tests, as planned) | OK | Weak: the Test has no work space | Weak (bracket miss names the digit) | OK | Strong | Weak: 999 ÷ 9 in 12–13% of draws | OK |

## 4. All findings

### Unit 1: Left Over

**C1-01 · Major · Layer 5/3: the remainder question's picture prints its answer**
- **Who it hurts:** Every student, at Check Q1 part 3 ("What do we call the 2 left over?").
- **Evidence:** The ask picture is the Watch's 14-stickers frame (`LeftOver.tsx:114`, `Still … k={exBags.at.name}`). It shows the violet label "the remainder" next to the 2 left over, plus "14 ÷ 4 = 3 with 2 left over", above a question about 17 apples. Screenshot: `screenshots/round-1/u1-cfu-q1-picture-prints-remainder.png`. This is the Check's only vocabulary question, and it is answered by the picture. The picture also shows a different problem from the one asked.
- **Fix:** Use the apples picture `bagsFrames(17, 5, { thing: APPLES })` at `at.left`, which has no "the remainder" label. Show the label only on the show-it or done frame: give the apples call `teach: true` and use `at.name` only for show and done.

**C1-02 · Major · Layer 3/4: Look-here lines and the Watch say the Check's answers**
- **Who it hurts:** The student who skips the Watch and misses (skip, then miss), at Check Q1, Q2 and Q3.
- **Evidence:** The Watch 14 ÷ 4 = 3 R 2 and Check Q1 17 ÷ 5 = 3 R 2 have the same answers, so the Look here for Q1 part 1 plays "Each bag gets 3".
  - `LOOK.left` says "Look here. 2 are left." (`LeftOver.tsx:25`). It is used on Q1 part 2 (answer 2) and on Mia's part 2 "6 − 4 = ☐" (answer 2).
  - `LOOK.answer` says "7 in each group, 5 left over." (`:30`). It is used on Mia's part 3 "30 ÷ 4 = ☐ with 2 left over" (answer 7) and on Q2's Step 3 for 29 ÷ 4 (answer 7).
- **Fix:**
  - (a) Rewrite the two lines with no numbers: "Look here. What is left is not enough for every bag." and "Look here. The fact tells how many in each group."
  - (b) Give Q1 an answer that differs from the Watch, e.g. 23 apples into 5 bags (4 R 3), or change the Watch to 13 ÷ 4. The Check numbers were in the approved plan, so **this needs the user's OK**.

**C1-03 · Major · Layer 4/7: the first-miss message gives the full answer when the student is one short (Units 1 and 5)**
- **Who it hurts:** The guesser and the first-timer. One too few is the most common miss.
- **Evidence:** `ddKit.tsx:90` says `${d} × ${a + 1} = ${d*(a+1)} fits too.` When a = q − 1, that is the answer. Logged on Check Q2 after typing 6 and 24: "4 times 7 equals 28 fits too." Screenshot: `u1-cfu-q2-miss-gives-answer.png`. The bracket's top-digit message does the same (`ddKit.tsx:329`, "4 × 4 = 16 fits too. Use the biggest."). Both happen in Practice and in the Checks.
- **Fix:** Name the move, not the product: "There is room for another group of 4. Try a bigger fact." Keep the full fact for Show me.

**C1-04 · Minor · Layer 4/5: a miss on Step 1 or Step 2 doesn't change the picture**
- **Evidence:** `jumpsPlans` (`LeftOver.tsx:41–43`) rings `j…` on the Step 1 ask frame and `leftBar` on the Step 2 ask frame. Both pieces are still hidden on those frames, so the number line looks the same after a miss (same screenshot as C1-03: only 0 and 29 show).
- **Fix:** Give these steps a `hint` frame. Step 1: `at.small` (a fact that fits, not the biggest), or the first two jumps. Step 2: `at.fits`, with a ring on the tick label of q × d and on n.

**C1-05 · Major · Layer 3: Find the start always prints the method in Practice; the Test asks it bare**
- **Evidence:** Practice (`LeftOver.tsx:363–364`) always shows "4 groups of 7: 4 × 7 = ☐" and then "Add the left over: 28 + 2 = ☐". The Test's `findStartQ` (`LeftOverTest.tsx:30`) asks only "☐ ÷ 4 = 7 R 2. What number was shared?". This breaks "the Test never helps" and "no printed computation (grades 3+)".
- **Fix:** In about half the draws, ask "What number was shared? ☐" as one typed step, with the × then + idea in the hint and Show me. Or keep two steps but word them without the printed sum: "How many are in the 4 groups? ☐", then "What number was shared? ☐".

**C1-06 · Major · Layer 3/5: "How many groups" stories are practiced and tested but never shown; their Show me describes sharing**
- **Who it hurts:** The procedure-follower, at the Stories bucket (half the draws) and Test `storyGroupsQ`.
- **Evidence:** Both Watch examples are sharing: bags, and "each jump is one round: 1 for each of the 6 groups". Groups stories ("Kai puts 6 in each bag. How many bags can Kai fill?") get the number line, whose captions say "Share 47 into 6 equal groups … So 7 jumps: 7 in each group" (`ddScenes.tsx:191, 208`). For this story the 7 is bags, not "in each group".
  - *Partly unverified:* I confirmed these captions show in the Watch player. I did not open a groups-story Show me in Practice.
- **Fix:** Give `jumpsFrames` a "groups" wording: "Each jump is one bag of 6.", "7 jumps: 7 bags.", "5 are left over." Use it for groups stories, and add one Watch line or tab: "Put 6 in each bag. How many bags?"

**C1-07 · Minor · Layer 4: Mia's replay ends on the follow-ups' answers**
- **Evidence:** In Check Q3, `showPicture` is the `at.left` frame (`LeftOver.tsx:142`): 2 left over ringed, and 7 in every bag. That frame plays on a wrong tap and on the quick right-tap replay, just before "6 − 4 = ☐ left over" and "30 ÷ 4 = ☐".
- **Fix:** End on `rounds[5]`, with 6 still in the pile and the line "6 is not less than 4".

### Unit 2: Share Tens and Ones

**C1-09 · Major · Layer 4: wrong-tap lines say the follow-up's number (Units 2, 3 and 5)**
- **Evidence (logged):**
  - Unit 2 Q3: tapping No says "Watch: 4 times 24 equals 96. 96 plus 1 equals 97." The next box asks "4 × 24 = ☐" (`ShareTensOnes.tsx:94`).
  - Unit 2 Q4: tapping Yes says "7 tens divided by 5 equals 1 ten with 2 tens left over. Sam forgot the 2 tens." The next box asks "☐ tens left over" (`:133`). The Yes/No picture also stays on the caption "7 tens ÷ 5 = 1 ten with 2 tens left over" while that box is asked. Screenshot: `u2-cfu-q4-replay-prints-followup.png`.
  - Unit 3 Ben Q4: the line says "Each group gets 0 tens", the praise says "Ben left out the 0", and the `showPicture` at `share[1]` draws 0 in every group. The next box asks "☐ tens" (0) (`ShareBigger.tsx:117–122`).
  - Unit 5 Zoe Q3: the line says "Write 0 on top." The next box asks "☐ tens in each group" (0) (`ShortWay.tsx:93`).
- **Fix:**
  - Lines say only the reason for the decision. Q3: "Check with ×: 4 groups of 24, plus 1. Do you get back to 97?" Q4: "Sam did not break the tens left over into ones."
  - Pictures stop at the frame before the asked number (Q4: `at.shareT` with the leftover rods not counted; Ben and Zoe: the `brk[0]` / `r[0]` frame).
  - Praise: "Right! Ben's answer is too small." Practice `showMe` lines are already neutral.

**C1-10 · Major · Layer 7: answers repeat too often (Units 2, 3 and 5)**
- **Evidence (brute force, 4,000 draws per bucket):** `drawSpread` groups by divisor, and with divisors 5–9 there is only 1 ten to share.
  - Unit 2: "Share the tens" answer is 1 in 76–80% of draws in `noBreak`, `breakTen`, `leftOver` and `claim`. The Combine tens box is 1 in 77–80%. `noBreak` has only 48 different problems; 50 ÷ 5, 80 ÷ 8 and 70 ÷ 7 come up about 7% each.
  - Unit 3 `threeDigit`: hundreds in each group is 1 in 79%; 999 ÷ 9 in 6.7% of draws.
  - Unit 5 `aThree` / `bThree`: 999 ÷ 9 in 12–13% of draws; first top digit is 1 in 81%.
  - The Unit Tests show the same.
- **Fix:** Spread by the answer's first digit (or weight each divisor by how many problems it has), and cap any one problem at about 2%. Re-run the 40% check on every typed box.

**C1-11 · Major · Layer 3: Check Q2 copies the Watch**
- **Evidence:** In 92 ÷ 4, Step 1 is "9 tens ÷ 4 = 2 tens with 1 ten left over" and Step 2 is "1 ten + 2 ones = 12 ones". The Watch's 72 ÷ 3 has the same answers in Step 1 (2, 1) and an identical Step 2 line. The Look here plays those lines.
- **Fix:** Use a problem whose lines differ from the Watch, e.g. 91 ÷ 7 = 13 (9 tens ÷ 7 = 1 ten, 2 tens left; 21 ones). Not reserved; this **needs the user's OK** because Check numbers are in the plan.

**C1-12 · Minor · Layer 5: broken-ten cubes overlap (from code; not measured)**
- **Evidence:** `platesFrames` puts broken-ten cubes at y = 34 + 12·row and the original ones at 44 + 12·row (`ddScenes.tsx:270` vs `:297`), so the rows overlap (75 ÷ 5: 25 cubes). With 4 tens broken, the pile reaches about y 142, past the plates' top at 112. With 4 tens per plate (80–99 ÷ 2), more than 5 ones run past the plate's edge.
- **Fix:** Use one layout for all ones cubes (same base y, rows of 5, a gap after every 2 rows). Lift the plates or move the pile to the side. Screenshot the worst cases: 98 ÷ 2, 95 ÷ 5, 79 ÷ 2.

### Unit 3: Share Bigger Numbers

**C1-13 · Major · Layer 7: Ben's claim can be decided without dividing, and step 2 is always 0**
- **Evidence:**
  - In Practice, step 2 "Share the tens … = ☐ tens" is 0 in 100% of draws (brute force).
  - On the Test, the right-claim follow-up always has answer 0 (`ShareBiggerTest.tsx:22`).
  - Right claims always contain a 0 and wrong claims never do (`dropZero`), so "has a 0 → Yes" is always right.
  - The step 2 prompt also prints "with 3 tens left over", which equals the tens there, so 0 is easy to see.
- **Fix:**
  - Make half the wrong claims put the 0 in the wrong place (280 for 208), or have a wrong ones digit.
  - Replace step 2 with a box that varies, e.g. "Break the tens: ☐ ones to share" (z.next) or "Each group gets ☐ ones".
  - Re-check that each claim wording is right 40–60% of the time.

**C1-14 · Minor · Layer 7: the "enough hundreds?" answer is the same for a Test slot every sitting**
- **Evidence:** In 20,000 sittings, slots q1 and q6 (`threeDigitQ`) are always Yes and q2 and q8 (`smallFirstQ`) always No. Module q5 is always No.
- **Fix:** Draw each lines slot's Yes/No in turn (like `claimRight`) and pick the problem to fit.

**C1-15 · Minor · Layer 5: some Show me and replays are stills**
- **Evidence:** In `matPlans`, the Break apart step runs from `at.ba` to `at.ba`, which is before its ask frame `at.enough` (`ShareBigger.tsx:43`), so Show me is one still frame. Every Check `showPicture` is a `Still` (all units).
- **Fix:** Start the Break apart step at `at.start`. Use `checkPic`'s show mode (from → to) for the replays.

### Unit 4: Groups You Know

**C1-16 · Major · Layer 3: Practice does the subtraction for the student; the Test asks for it**
- **Evidence:**
  - After each pick, `BoxPicks` says "Right! 36 left." and "36 left. Pick groups of 4 you know." The app subtracts (`ddKit.tsx:566, 607`).
  - The Test's `boxQ` (`ddTest.tsx:101–114`; Unit Test slots q1, q3, q5, q8 and the Module Test) shows a 5-line form ("Pick the biggest ten / What is left n − ☐ = ☐ / Pick the rest / Add the parts / Answer"). This form never appears in Practice.
  - The only place a student subtracts is Check Q3.
- **Fix:** After a right pick, ask "What is left? ☐" (typed) before the next pick, and drop the number from the praise. Show the Test's line form in about half the box draws.

**C1-17 · Major · Layer 3: "Does Lee's pick fit?" is tested but not practiced**
- **Evidence:** `leePickQ` is 2 of the 10 Unit 4 Test questions. The question type appears only in Check Q3; no Practice bucket has it (buckets: `box`, `boxLeft`, `compare`). This breaks "carry every Check idea forward" and "every Test kind is practiced".
- **Needs the user's decision:**
  - (a) Add a `fits` bucket: Lee's pick fits about half the time. Fits → "What is left?"; too much → "the biggest ten that fits". This changes the stars to 4 kinds.
  - (b) Replace the two Test slots with box and biggest-ten questions.

**C1-18 · Major · Layer 7: Compare ways shows way 1's parts while way 2 is worked**
- **Evidence:** The step prompt "Add the parts on top: 30 + 9 = ☐" stays on screen. `hideDoneUntil` only hides its answer chip (`StepProblem.tsx:681–688`). So way 2's Combine "3 tens + 9 ones = ☐ … ☐ in each group" copies 30 + 9. This repeats the MG7 C2-03 rule ("every number way 1 made shows ✓").
- **Fix:** Word the prompt "Add the parts on top." and show the parts only in the box picture, which is hidden during way 2. Or extend `hideDoneUntil` to hide the prompt's numbers.

**C1-19 · Major · Layer 3: Check Q1's Look here shows Q1's exact first pick**
- **Evidence:** Q1 is 128 ÷ 4, whose biggest pick is 4 × 30 = 120. `LOOK.pick` opens the 156 ÷ 4 Watch at "Pick 30 groups. 4 × 30 = 120." `LOOK.tryIt` says "4 × 40 is too much."
- **Fix:** Use a different divisor for Q1, e.g. 168 ÷ 7 = 24. **Needs the user's OK**, because the Check numbers are in the plan.

**C1-20 · Minor · Layer 4: the box picks skip "skip, then miss"**
- **Evidence:** In Q1, Q2 and Q4, `BoxPicks` uses its own Look-here button (`ddKit.tsx:617`), not `look` / `useCfuPointers`. A miss before watching doesn't lock the Check and play the Watch step.
- **Fix:** Register its look with the shared pointers so the skip-then-miss lock works.

### Unit 5: The Short Way

**C1-21 · Major · Layer 3/8: Test bracket questions have nowhere to write**
- **Evidence:**
  - `BracketBlank` draws only the divisor and the number; the student types only the answer and the remainder. Screenshot: `u5-test-q1-bracket.png`.
  - This is 5 of 10 Unit 5 questions (including two 4-digit, e.g. 9,773 ÷ 6) and 2 of 12 in the Module Test. A student alone on an iPad must do 4-digit long division in their head.
  - Practice always gives a box per row.
- **Fix:** Use `BracketBoard` on Tests with names off and plain colors: every box shown, no help, the rows filled in any order. This matches 10A ("Tests show the full lines"). Grade the boxes, or at least the top and R.

C1-03 (the miss message gives the top digit) also applies here.

### All units, Tests, shell

**C1-22 · Minor · Layer 7: a Test answer can appear in another question**
- **Evidence:** In 4,000 sittings, a final answer of 10 or more appears in another question's text in: Unit 1 13%, Unit 2 0%, Unit 3 52%, Unit 4 90%, Unit 5 44%, Module 57%. Most cases are numbers that happen to match. In Unit 4, the biggest-ten answers (10–90) collide with other prompts. `distinctQ` keys only on the quotient and doesn't include follow-up answers.
- **Fix:** Add the follow-up answers and the biggest-ten answers to `tagQ` answers. Target 0.

**C1-23 · Minor · Layer 1: the Home text reverses the taught order**
- **Evidence:** "Share the tens, then the hundreds." (`MG8_OneDigitDivisionLab.tsx:114`). The lab always shares the biggest place first.
- **Fix:** "Share the tens and ones, then bigger numbers."

**C1-24 · Polish · Layer 3: no Check asks "is it always true?"**
- **Evidence:** No Check asks a generalization question, such as "Can you have 6 left over when you share into 6 groups?". Mia's claim comes close.
- **Fix:** Optionally add a Yes/No + typed follow-up to Unit 1 Q3.

## 5. Persona walkthrough highlights

- **The guesser, Unit 1 Check Q2 (29 ÷ 4).** Types 6 and 24, one group short. The message immediately says "4 × 7 = 28 fits too", so they copy 7 and 28, and Steps 2–4 follow from them. They pass the lines without finding the biggest fact.
- **The procedure-follower, Unit 2 Q4 (Sam says 75 ÷ 5 = 11).** Taps Yes. The voice says "7 tens ÷ 5 = 1 ten with 2 tens left over. Sam forgot the 2 tens." The next box asks "☐ tens left over", and the caption above it still shows 2. They copy it.
- **The student with a gap (never met "put 6 in each bag").** On a "How many bags can Kai fill?" story, Show me says "7 in each group". They now believe the 7 is the bag size and type 7 again on the Test's groups story: right number, wrong meaning. On the Unit 5 Test they face 9,773 ÷ 6 with nowhere to write.

## 6. What's working well

- The sequence is coherent. Unit 1's single fact becomes each place's step in Units 2–3, the same steps become the bracket in Unit 5, and the box offers a second way.
- The written lines are on screen from the start. Lines never change shape (a "0 tens + 5 ones" Break line keeps its form). The blank remainder box gives a message with no try.
- "Remainder" and R are taught in the first Watch with a picture and used the same way after.
- The "left over is less than the number of groups" check appears in the notes, hints and Mia's claim.
- The Watch numbers and Check numbers are never drawn in Practice or Tests (0 reserved draws). No Test repeats a problem (0% repeats). Yes/No claims are right 49–51% of the time and alternate within a sitting.
- Stage B of the bracket is locked behind Stage A. Fading works per bucket, and a miss brings the full lines back.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. *(Source: MG8 Dividing Bigger Numbers C1-03; grades 3–5. Ask Mr. Lee whether it also holds K–2.)* "A 'try a bigger one' message never prints the next fact's product: name the move ('There is room for another group'), because the most common miss is one short and the message would be the answer."
2. *(Source: MG8 C1-02, C1-11, C1-19; all grades.)* "Watch numbers and Check numbers must also differ in their answers and in every intermediate line (each fact, each left over, each first pick), not only in the problem itself."
3. *(Source: MG8 C1-16; grades 3–5.)* "When a tool computes a running value for the student (what is left), the Test may not ask the student to compute it unless a Practice bucket does."
4. *(Source: MG8 C1-21; grades 3–5.)* "A Test that asks for a written method's answer gives the method's work boxes (no names, no help); never a blank picture with only an answer box."

## 8. What I could not check

- Real iPad speech and touch feel.
- A groups-story Show me in Practice (C1-06): I confirmed the caption text from code and the Watch player, not in Practice.
- The cube overlap in C1-12: from code coordinates only, not measured.
- Unit 3 and Unit 4 Checks and all Practice screens in the browser: these were checked from code and the brute force only.
- Real students.
