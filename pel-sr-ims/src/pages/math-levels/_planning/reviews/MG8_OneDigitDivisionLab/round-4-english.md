# MG8 Dividing Bigger Numbers: English review, round 4 (Mr. Lee's round-4 changes)

- **Lab:** MG8 Dividing Bigger Numbers (`MG8_OneDigitDivisionLab`), 4.NBT.6
- **Round:** 4 (re-review of Mr. Lee's 2026-12-12 answers), 2026-12-12
- **Grade assessed:** 4 (`grade-4.md`). Text a student reads alone is also held to `grade-3.md`. Read-aloud is on, so I checked the spoken text too.
- **Inputs:** `round-4-merged.md` (his decisions: Lee wording, never write R 0, Tests answer boxes only, the shared ladder, classic layout) and `round-4-fixes.md`. I skipped `units/Divide.tsx` and did not read the parallel curriculum review.
- **How I checked:**
  - Ran `english-check.cjs --grade 4` on the shell, the lab folder and `shared/diagrams/DivisionLadder.tsx`: 591 strings, 102 flags. Task, after-answer and other text: 0% over the limit. The 2 long strings are in `Divide.tsx`. Almost every flag is "left over" after a number (allowed). The passive and if-first flags are the wording accepted in rounds 1–3.
  - Read every round-4 change line by line: `ladderStages` / `LadderBracket` (`ddKit.tsx:504-610`), the board form (`DivisionLadder.tsx:184-337`), `factLines`, `shareLines`, `answerPair`, `storyPair`, `boxLines`, `ddTest.tsx`, the R 0 branches in `LeftOver.tsx`, the Lee lines in `GroupsYouKnow.tsx` / `GroupsYouKnowTest.tsx`, the caption changes in `diagrams/ddScenes.tsx`, and `ShortWay.tsx`.
  - Worked each new template by hand at R 0 and at R 1 (313 ÷ 7, 420 ÷ 7, 412 ÷ 4, 2,346 ÷ 5, 28 ÷ 4, 45 ÷ 5).
  - Looked at the fixer's screenshots (`screenshots/round-4-fixes/`): Unit 5 Stage A ask / R-box miss / R 0 done, Unit 5 Test with an R box, Unit 1 lines at R 0.

## 0. Status of the round-4 rows that touch words

| Row | Status | What I saw |
|---|---|---|
| Q1 Lee wording (also closes E3-03) | **Fixed** | "136 ÷ 4. Lee picks 4 × 30 = 120. Does 120 fit in 136?" is the same in the Check (`GroupsYouKnow.tsx:111`), Practice (`:372`, with the story "136 ÷ 4 with the box.") and the Test (`GroupsYouKnowTest.tsx:43`). Captions: "Pick 4 × 30 = 120." / "Next, pick 4 × 3 = 12." (`ddScenes.tsx:648`). "Pick some groups of 4." stays. No "Pick 30 groups" is left anywhere in the active code. |
| Q4 + Q5 the shared ladder, classic layout | **Fixed** | The step prompts, names and Show me lines carry over from round 3 and read plainly ("Share 31 tens into 7 groups. How many in each group? Write it on top.", "Multiply: 7 × 4. Write it under 31.", "Subtract 31 − 28. Then bring down the 3."). With no lead boxes, round 3's "Write 0, or leave it empty" / "Start at the left" lines are gone from the live screens (kept only in the unused `bracketStages`). The new board adds no student text except its aria label "313 divided by 7 on the bracket". Two older lines now show on more screens (E4-03, E4-04). |
| S-1 Tests answer boxes only | **Fixed, but caused a new problem** | "313 ÷ 7. Use the bracket. Write the answer on top and the remainder after R." / "420 ÷ 7. Use the bracket. Write the answer on top." The second half is clear. "Use the bracket." now asks for something the screen doesn't allow: there are no work boxes (E4-02). |
| L7 never write R 0 | **Partly fixed** | Every answer, claim, story, caption, wrap-up and Test line I checked writes the number alone at R 0 ("28 ÷ 4 = 7", "Each bag gets 7. Nothing is left over. 28 ÷ 4 = 7.", "Step 4. Combine. 2 tens + 4 ones = 24 in each group. Nothing is left over. 72 ÷ 3 = 24.", "The answer is on top. 420 ÷ 7 = 60."). Stories at R 0 stop after the first question and use one blank ("☐ stickers in each bag."). One line is left: the empty-blank message still says "a remainder of 0" (E4-01). |
| Q2, Q3, L1–L4, L8, L11, L12, E-R, E-B, lists 1–3 | Kept | No change asked. I did not re-report them. |

**Round 3's English items** (E3-01, E3-02, E3-04, E3-05, E3-06) were Fixed in round 3 and are still fixed. E3-02's wording no longer appears because the lead box it fixed is gone. E3-03 is closed by Q1.

**Totals:** 4 change rows touch words. 2 are Fixed, 1 is Partly fixed, and 1 is Fixed but caused a new problem.

## 1. Verdict

Mr. Lee's round-4 wording is in, and it reads well at grade 4. The Lee question now matches the box, and "R 0" is gone from every answer. I found no Blocker or Major problems. There are 3 Minor and 2 Polish problems. The biggest are two small mismatches between the words and the screen. The empty-blank message still says "a remainder of 0". The new Test prompt says "Use the bracket." where there is nothing to write in.

## 2. Scorecard

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 1 Left Over | Strong (0%) | Strong | OK ("a remainder of 0", E4-01) | Strong (no left-over question at 0) | Strong | OK ("0 left" said 3 times, E4-05) |
| Unit 2 Share Tens and Ones | Strong (0%) | Strong | OK (E4-01) | n/a | Strong | Strong |
| Unit 3 Share Bigger Numbers | Strong (0%) | Strong | OK (E4-01) | n/a | Strong | Strong |
| Unit 4 Groups You Know | Strong (0%) | Strong (Q1 fixed) | Strong | n/a | Strong | Strong |
| Unit 5 The Short Way | Strong (0%) | OK ("one row at a time", E4-04) | Strong | n/a | Strong | OK (hint at a 0 on top, E4-03) |
| Unit Tests | Strong (0%) | OK ("Use the bracket.", E4-02) | Strong | Strong | Strong | Strong |
| Module Test | Strong (0%) | OK (E4-02) | Strong | Strong | Strong | Strong |

## 3. Findings (new this round)

### Units 1–3

**E4-01 · Minor · The empty-blank message says "a remainder of 0"**
- **Where:** `ddKit.tsx:24` (`REM_SAY`: "Fill in every blank. Nothing left over means a remainder of 0. Type 0."). It is used by:
  - Unit 1 written lines, Step 2 "What is left", the second blank (`ddKit.tsx:93`), on every Unit 1 lines problem.
  - Units 2–3 written lines, the last place's left-over blank (`ddKit.tsx:163`), on every share-lines problem.
  - Click path: Unit 1 → Practice → Written steps → 14 ÷ 2 → Step 2 → leave the second blank empty → Check. This message shows and is read aloud.
  - It appears in Practice and the Check. Tests use `plainLines`, which removes it.
- **Breaks:** Mr. Lee's round-4 rule "never write a remainder of 0" (`grade-4.md` → "R for remainder"; `vocabulary.md` R row). The written answer is now right everywhere ("14 ÷ 2 = 7"), but the help message still names a remainder of 0, so it teaches the idea he removed. The fixer's report (section 6) says this blank says "Nothing left over? Type 0.". The code uses `REM_SAY`, not `LEFT_SAY`.
- **Rewrite:** use the plain message for both blanks: "Fill in every blank. Nothing left over? Type 0." (the existing `LEFT_SAY`). The 0 here is a subtraction result, which he allows ("45 − 45 = 0").

### Unit 5: The Short Way

**E4-03 · Minor · The hint for a place that is too small: "Which times fact for 4 comes closest to 1 without going over?"**
- **Where:** `ddKit.tsx:526`, the q-step hint: `${d} groups. Which times fact for ${d} comes closest to ${c.cur} without going over?`
  - Real lines: "4 groups. Which times fact for 4 comes closest to 1 without going over?" (412 ÷ 4, the tens). "7 groups. Which times fact for 7 comes closest to 0 without going over?" (420 ÷ 7, the ones).
  - It shows on every "a 0 on top" step: the 412 ÷ 4 Watch kind, the "a 0 on top" Practice kind and Stage B draws. It also shows on every dividend that ends in 0 after an even share (420 ÷ 7, 3 of the fixer's Test seeds). The text is not new, but this round it moved to the shared ladder, the Check (Q4) and Stage B.
  - Click path: Unit 5 → Practice → Steps named → a 0 on top → 412 ÷ 4 → the second top blank → Show hint.
- **Breaks:**
  - checklist "one name, one meaning": the Look here line and the Watch for the same step say "1 ten is not enough for 4 groups. Write 0 on top." (`ShortWay.tsx:35, :41`). The hint asks about a "times fact" whose answer is 4 × 0, which a grade 4 student doesn't think of as a fact.
  - math-language-traps "closest to 0" is an empty search.
  - Units 3 and 5 already use the better frame ("2 tens for 6 groups. Can every group get 1 ten?", `ShortWay.tsx:113`).
- **Rewrite:** when `c.cur < d`, use: `pv(\`${placeW(c.k, c.cur)} for ${d} groups. Can every group get 1 ${placeWord(c.k, 1)}?\`)`. Examples: "1 ten for 4 groups. Can every group get 1 ten?" and "0 ones for 7 groups. Can every group get 1 one?" Keep the current hint when `c.cur >= d`.

**E4-04 · Polish · "Fill in one row at a time." The top row is filled a blank at a time**
- **Where:** the Stage A story and the Check prompt (`ShortWay.tsx:72, :189`): "313 ÷ 7 the short way. Fill in one row at a time."
  - The board now has one blank per step. The top row (the answer digits and R) is filled in 3 separate steps, between the rows below it (screenshot `u5-stageA-miss-R-remainder-box.png`).
- **Breaks:** checklist "the prompt matches what the screen asks". Stage B already says "Fill in the next blank."
- **Rewrite:** "313 ÷ 7 the short way. Fill in one blank at a time."

### Tests

**E4-02 · Minor · "Use the bracket." when the Test has no work boxes**
- **Where:** `ddTest.tsx:81` (`bracketQ`): "313 ÷ 7. Use the bracket. Write the answer on top and the remainder after R." / "420 ÷ 7. Use the bracket. Write the answer on top."
  - It appears in 5 of 10 Unit 5 Test questions and 2 of 12 Module Test questions (screenshot `u5-test-q-with-R-box.png`: only the top blanks and R).
- **Breaks:** checklist "lead-ins name only what is on screen". The student sees the bracket, but there is nowhere to "use" it. A careful reader may look for blanks under the number or think something failed to load. A Test has no hint to clear it up.
- **Rewrite:**
  - "313 ÷ 7. Write the answer on top of the bracket and the remainder after R." (15 words)
  - "420 ÷ 7. Write the answer on top of the bracket."
  - If Mr. Lee wants students to work it out on paper, add one short sentence first: "Work it out on paper." (See "Out of my lane".)

### Unit 1 pictures at R 0

**E4-05 · Polish · "0 left" three times in a row on the number line and bags at R 0**
- **Where:**
  - Number line (`ddScenes.tsx:240, :249`). The left frame says "So 9 jumps: 9 bags. 45 − 45 = 0 left." Then the answer frame says "0 left. Nothing is left over. 45 ÷ 5 = 9."
  - Bags (`ddScenes.tsx:111`): "0 are left. Every sticker is in a bag."
  - They show in Unit 1 stories with no remainder (about 25% of story draws) and Mia's R 0 claims.
- **Breaks:** grade-3.md (read-alone): say each fact once. "0 are left" is also an awkward subject for a listener.
- **Rewrite:**
  - Number line answer frame: "Nothing is left over. 45 ÷ 5 = 9."
  - Bags: "Nothing is left. Every sticker is in a bag."

## 4. Checked and clean

- **Lee (Q1):** the question, its hint "Is 120 more than 136?", "Yes! 120 is less than 136. It fits." / "Right! 160 is more than 136. It does not fit." and the captions all use × in one order, with no group count.
- **Never R 0:**
  - Unit 1 lines at 0: "Step 3. Answer. 14 ÷ 2 = ☐", "Step 4. 2 × ☐ = ☐", and the hint "The fact tells how many in each group."
  - Units 2–3 Combine at 0: "72 ÷ 3 = ☐" / "2 tens + 4 ones = ☐ in each group." Per-place share lines are kept, as he decided.
  - Unit 4 box lines: "Answer. 136 ÷ 4 = ☐" with the hint "The sum is the answer."
  - Mia, Sam, Ben and Zoe claims at 0 have no R.
  - Mia's wrong claim at 0: "Give each bag 1 more. 4 − 4 = ☐", then "28 ÷ 4 = ☐".
  - `storyQ` at 0: "How many stickers go in each bag?" with the review "7 stickers in each bag. Nothing is left over."
  - The ladder's last row at 0: "0 − 0 = 0. Nothing is left over." The bracket Watch: "The answer is on top. 420 ÷ 7 = 60." The voice says "equals 60", with no "remainder 0" (`rSay`).
- **Ladder R step:** "What is left at the bottom? Write it after R." The hint is "The remainder is the last number at the bottom." The Show me is "The last number at the bottom is 5. Write R 5." The Key Idea is "The last number at the bottom is what is left over. If it is not 0, write it after R." All are short, and none puts a later word on the screen.
- **2,346 ÷ 5 Watch:** "2,346 ÷ 5. Four digits, the same steps." … "46 − 45 = 1. 1 left over." … "2,346 ÷ 5 = 469 R 1", spoken "469 remainder 1". The label and the Look here ("Explore: 2,346 ÷ 5") match.
- **Voice:** "R" before a number or blank is said "remainder" (`mathSpeech.ts:273`). "after R." is said as the letter, which is right.

## 5. Out of my lane

- Unit 5, a miss on the R blank: Look here plays to the answer frame, whose caption shows "313 ÷ 7 = 44 R 5" (`ShortWay.tsx:48`: the R stage maps to `at.answer`). So the 1st miss shows the answer. The board already shows the 5 at the bottom, but the frame still states the answer.
- S-1 Tests: with no work boxes, can students use paper? The prompt wording in E4-02 depends on that.
- The fixer's note stands: the Unit 1–3 written-lines Test questions still give the work lines, unlike the bracket questions.

## 6. Guideline gaps

- **`checklist.md` → "Also check", generated text:** "Messages for an empty blank, hints and Show me lines follow the same answer rules as the answer. With nothing left over, never say 'a remainder of 0'. Say 'Nothing left over? Type 0.'" (From MG8 Dividing round 4, E4-01; grades 3–5 division labs.)
- **`checklist.md` → "Lead-ins name only what is on screen":** add "A Test prompt never tells the student to use a tool the screen doesn't give them a place to use, such as 'Use the bracket.' with only answer blanks." (From MG8 Dividing round 4, E4-02; all grades.)
- **`math-language-traps.md`:** "A hint for a place that is too small to share asks 'Can every group get 1 ten?', not 'Which times fact comes closest to 1?'. The answer would be × 0, and students don't think of that as a fact." (From MG8 Dividing round 4, E4-03; grades 3–5.)

## 7. What I could not check

- Real iOS speech of the new lines. I checked them against the `mathSpeech.ts` rules only.
- The live ladder in a browser. I used the code and the fixer's screenshots. I did not run the generators. The fixer's brute force (0 "R 0" in 20,000 draws of each kind) covers the written answers. My E4-01 is a message for an empty blank, which that search did not look at.
- Real students.
