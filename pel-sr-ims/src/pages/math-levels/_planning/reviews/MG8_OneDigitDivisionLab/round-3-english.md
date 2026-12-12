# MG8 Dividing Bigger Numbers: English review, round 3 (final)

- **Lab:** MG8 Dividing Bigger Numbers (`MG8_OneDigitDivisionLab`), 4.NBT.6
- **Round:** 3 (re-review, final round), 2026-12-11
- **Grade assessed:** 4 (`grade-4.md`). Text a student reads alone is also held to `grade-3.md`. Read-aloud is on, so I checked the spoken text too.
- **Inputs:** `round-2-merged.md` (the Lead's calls L7–L11, taken as decided), `round-2-fixes.md` (with L12–L14), the plan and `vocabulary.md`. I skipped `units/Divide.tsx` (the old unit, kept on purpose) and did not read the parallel curriculum review.
- **How I checked:**
  - Ran `english-check.cjs --grade 4` on the shell and the lab folder: 519 strings, 84 flags. Task, after-answer and other text: 0% over the limit. The 2 long "screen" strings are in `Divide.tsx`. Nearly every flag is "left over" after a number, which is allowed. The 3 passive flags are "what is used", already accepted in round 1. The if-first flag is the Key Idea wording that round 2 asked for.
  - Read every file the round-2 fixes changed, line by line.
  - Ran `zeroClaim`, `leePick`, `drawU4("fits")` and `drawU5("bFour")` in a scratch script, 4,000 draws. I printed Zoe's claim and her step-2 explain for every shape: 1 ten left, R 0, nothing used in the tens, and each wrong kind. I also read Lee's picks.
  - Worked every new or changed template at 0 and at 1 by hand.

## 0. Status of last round's English fixes

| ID | Status | What I saw |
|---|---|---|
| E2-01 "The 0 hundreds are 0 tens." | Fixed | At 0: "4 − 4 = 0. Nothing is left. Bring down the 1: 1 ten." (`diagrams/ddScenes.tsx:691`). The 1 and more-than-1 cases are unchanged ("The 1 ten is 10 ones."). |
| E2-02 "won't share" | Fixed | One wording everywhere: "1 ten is not enough for 4 groups." It is used in the mat, the Unit 3 and Unit 5 Look here lines, the 412 ÷ 4 Watch and the Key Idea. At 0 tens: "There are 0 tens." "won't" is left only in a code comment (`ddLogic.ts:9`). |
| E2-03 groups vs. bags | Fixed | "How many are in the 4 bags? ☐", with the hint "4 bags of 7. Use the times fact 4 × 7." and "28 are in the bags. Add the 3 left over." (`units/LeftOver.tsx:423, :414`) |
| E2-04 "Does it fit?" | Fixed | "Does 120 fit in 136?" in Check Q3, Practice and the Test (`GroupsYouKnow.tsx:111, :367`; `GroupsYouKnowTest.tsx:41`). The Test is now a plain Yes/No with the same words. |
| E2-05 "156 left." before a pick | Fixed | First pick: "156 inside the box. Pick some groups of 4." Later picks: "36 left. Pick more groups of 4." The step line says "Use facts you know" only once (`ddKit.tsx:682`). |
| E2-06 "the tens left over" at 1 | Fixed | "Right! Sam forgot the ten left over." / "Sam did not break the ten left over into ones." / "Break the ten left over into ones." (`ShareTensOnes.tsx:282-284`, `ShareBiggerTest.tsx:31`) |
| E2-07 groups Watch names its things | Fixed | "47 stickers. Put 6 in each bag. Each jump is one bag of 6." It is now groups-first (L11): "7 jumps of 6: 7 × 6 = 42", "Check: 7 × 6 + 5 = 47." |
| E2-08 two blanks | Fixed | "What number goes in the blank?" with no ☐ in the prompt. |
| E2-09 "Ben's ones" | Fixed | "Right! The ones digit of Ben's answer is wrong." / "Right! The tens digit is not 0. Each group gets some tens." |
| E2-10 vague wrong-answer lines | Fixed | "That is the number you had. Multiply 4 × 3." · "There are 2 tens. How many does each group get?" · "Then add the 2 tens each group got." |
| E2-11 "fill" piles | Fixed | "How many piles can Leo make?" / "☐ piles made." (`Thing.fill`), used in stories, explains, wrap-ups and the Test `storyQ`. |

**Totals:** 11 English Fix items. All 11 are Fixed. 0 are Not fixed, and 0 caused a new problem.

## 1. Verdict

The lab is ready on the English side. Every round-2 item is fixed, and I found no Blocker or Major problems. Most of the new text from the curriculum fixes reads plainly at grade 4: Zoe's "Is it right?", the groups-first checks, "Does 120 fit in 156?", the "too many" frame and the lead top boxes. I found 3 Minor and 3 Polish problems. The biggest is the **"at 0" templates**: when a right claim or a story has no remainder (about half of right claims and a quarter of Unit 1 stories), the student is asked to "Add the 0 left over: 28 + 0 = ☐" or "832 + 0 = ☐".

## 2. Scorecard

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | n/a | Strong | OK (the star cap is not explained, E3-06) |
| Unit 1 Left Over | Strong (0%) | OK ("Add the 0 left over", E3-01) | Strong | Strong | Strong | Strong |
| Unit 2 Share Tens and Ones | Strong (0%) | OK ("+ 0", E3-01) | Strong | n/a | Strong | Strong |
| Unit 3 Share Bigger Numbers | Strong (0%) | OK ("+ 0", E3-01) | Strong | n/a | Strong | Strong |
| Unit 4 Groups You Know | Strong (0%) | OK ("30 groups: 4 × 30" order, E3-03) | Strong | n/a | Strong | Strong |
| Unit 5 The Short Way | Strong (0%) | OK (lead box: "Fill in" vs. "Leave it empty", E3-02) | Strong | n/a | Strong | Strong |
| Unit Tests | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Module Test | Strong (0%) | Strong | Strong | Strong | Strong | Strong |

## 3. Findings (new this round)

### Every unit

**E3-01 · Minor · Templates at 0: "Add the 0 left over: 28 + 0 = ☐", "+ 0" in hints**
- **Where:**
  - **Unit 1 Stories** step 3: `units/LeftOver.tsx:303-316`. It reads "Add the 0 left over: 28 + 0 = ☐", with the hint "Add the 0 left over." `drawU1()` has no remainder in about 25% of story draws.
  - **Unit 1 "Is it right?"**, right claim with 0 left over: "28 + 0 = ☐" (`LeftOver.tsx:344`).
  - **Unit 2 "Is it right?"**, right claim: "Add the remainder: 72 + 0 = ☐" (`ShareTensOnes.tsx:290`). The claim pool has no remainder half the time.
  - **Unit 3 "Is it right?"**, right claim: "Add the remainder: 832 + 0 = ☐" (`ShareBigger.tsx:292`). My run: 2,014 of 4,000 pool draws have R 0.
  - **Units 3 and 5, step-1 hint** on every R 0 claim: "Check by multiplying: 4 × 14 + 0. Do you get back to 416?" (`ShareBigger.tsx:282`, `ShortWay.tsx:251`).
  - Click path, for example: Unit 3 → Practice → Is it right? → "Ben says 832 ÷ 4 = 208." → Yes → the last step.
- **Breaks:** checklist §3, "Captions at 1 and halfway" and the round-2 rule "check every template at 0 as well as at 1" (filed in `round-2-merged.md`). The sentence is true but empty. "Add the remainder" when there is none is a step with no meaning, and the box's answer is the number printed in the claim.
- **Rewrite:**
  - Preferred: when r = 0, leave out the add step. The multiply step's explain says "4 × 208 = 832. Nothing is left over. We get back to 832. Ben is right."
  - In the story: "7 × 4 = 28. Nothing is left over. We get back to 28."
  - If the step count must stay the same, word it as a statement: "Nothing is left over. 832 + 0 = ☐".
  - Hints at R 0: "Check by multiplying: 4 × 14. Do you get back to 416?" (drop "+ 0").

### Unit 5: The Short Way

**E3-02 · Minor · Lead top box: "Fill in" vs. "Leave it empty"**
- **Where:**
  - The lead box's wrong-answer line: `ddKit.tsx:345` ("1 is less than 4. Nothing goes on top of it. Leave it empty.")
  - The Stage B prompt on that step: `ShortWay.tsx:205` ("Fill in the next blank.")
  - The Test prompt: `ddTest.tsx:82` ("156 ÷ 4. Use the bracket. Fill in every blank.")
  - How often: about 70% of "4 digits" Stage B draws have a lead box (my run: 0.696). So does every Unit 5 Test "not enough hundreds" question, and most of the 4-digit Test and Module questions.
- **Breaks:** checklist §3 Synonyms / one name, one meaning. The prompt tells the student to fill in the blank that the feedback says to leave empty. The step also has two blanks (the lead box and the real top digit) but says "the next blank". 0 is accepted, so a student who writes 0 is right. The words still contradict each other on the step where the student decides where to start.
- **Rewrite:**
  - Wrong-answer line: "1 is less than 4. Each group gets 0 there. Write 0, or leave it empty." It still does not give the real top digit.
  - Test prompt: "156 ÷ 4. Use the bracket. Fill in the blanks."
  - Stage B prompt, only on a step that has a lead box: "Start at the left. Fill in the blanks on top."

**E3-04 · Polish · Zoe's step 2: wording differs from the Test, with two openers before the question**
- **Where:** `ShortWay.tsx:255`: "On the bracket, after the tens, how many ones are there to share? ☐". The Test (`ShortWayTest.tsx:30`) says "471 ÷ 4 on the bracket. After the tens, how many ones are there to share?"
- **Breaks:**
  - checklist "Tests ask what Practice taught" (same words).
  - grade-3.md Grammar: two fronted phrases before the question.
  - "Lead-ins name only what is on screen": half the Practice draws are words-only, with no bracket on screen.
- **Rewrite:** use the Test's words in Practice: "416 ÷ 4 on the bracket. After the tens, how many ones are there to share? ☐"

**E3-05 · Polish · Zoe Test review line skips what is left in the tens**
- **Where:** `ShortWayTest.tsx:30`, the right-claim follow-up's explain: "Bring down the 6: 16 ones."
- **Breaks:** checklist "a show line has one sentence per picture step". Practice's explain for the same step says "17 − 16 = 1 ten left. Bring down the 6: 16 ones."
- **Rewrite:** "1 ten left. Bring down the 6: 16 ones." Use `placeW(1, c.tens.left)`, so it reads "1 ten" at 1.

### Unit 4: Groups You Know

**E3-03 · Minor · Needs Mr. Lee's decision · "Lee picks 30 groups: 4 × 30 = 120": the words and the × order disagree**
- **Where:**
  - Lee's question: `GroupsYouKnow.tsx:367` (Practice), `:111` (Check Q3) and `GroupsYouKnowTest.tsx:41` (Test, 2 of 10 questions)
  - The box captions: `ddScenes.tsx` `boxFrames` ("Pick 30 groups. 4 × 30 = 120." / "Next, pick 9 groups. 4 × 9 = 36.")
  - BoxPicks: "Pick some groups of 4." over "4 × ☐ = ☐" (`ddKit.tsx:682`)
  - Every Unit 4 pick has this.
- **Breaks:**
  - traps §3 (word order differs from the operation).
  - The lab's own rule, plan 13A and round 2's L11: the first number of a × fact is the groups. Unit 1 now says "7 jumps of 6: 7 × 6". Unit 4 says "30 groups: 4 × 30", so the groups come second.
  - A grade 4 student will usually manage this, so it is Minor. But two units now teach opposite readings of the same "× " sentence.
- **Options:**
  - (a) Drop the group count from the words: "Lee picks 4 × 30 = 120. Does 120 fit in 136?" · "Pick 4 × 30 = 120." · keep "Pick some groups of 4."
  - (b) Use the sharing words, which match 13A and the box (4 tall = 4 groups): "Lee gives each of the 4 groups 30: 4 × 30 = 120. Does 120 fit in 136?"
  - (c) Keep it. The box reads "height × length", as in the MG7 area model.
  - I recommend (a). It is the smallest change, and it removes the clash without re-teaching the box.

### Shell

**E3-06 · Polish · The 3-star cap (L12) is not explained**
- **Where:** `MG8_OneDigitDivisionLab.tsx:466` (`onSolved` returns "progress"). The shared note is "That counts. Keep going to fill your next star." (`StepProblem.tsx:852`).
  - Click path: Unit 5 → Practice → Mixed, with "Steps named" and Zoe done. A clean solve shows "Solved it!" and that note, and the stars stay at 3.
- **Breaks:** the note is honest, and it never says "star" unless one lit. But a student who keeps solving Zoe problems sees no star move and doesn't learn why. The lock note explains only that **Bracket only** opens later.
- **Rewrite:** add a lab line under the Practice bar while the cap applies: "Stars 4 and 5 come from **Bracket only** problems." Don't change the shared engine string.

## 4. Checked and clean

- **Zoe "Is it right?" (L8):** claims in R form, with "Right!" for a right No and "Yes!" for a right Yes. The wrong-claim reasons are true for every wrong kind ("left out the 0", "The tens digit is not 0. Each group gets some tens.", "The ones digit of Zoe's answer is wrong."). The step-2 explain is right at 1 ("1 − 0 = 1 ten left. Bring down the 6: 16 ones.") and when nothing is used in the tens. No praise or explain line names a later box's answer.
- **Groups first (L11):** "7 × 6 = 42", "7 bags of 6. Use the times fact 7 × 6.", "Check: 7 × 6 + 5 = 47", and "1 jump of 6" at 1.
- **"Does 120 fit in 156?"** It is the same in Check, Practice and Test. Right No: "Right! 200 is more than 156. It does not fit." "Too many" frame: "4 × 50 = 200. 200 is more than 156. That is too many."
- **The "progress" message:** it never says or speaks "star" when the cap hides one. The title stays "Solved it!".
- **Bracket at 0 and 1:** "Nothing is left.", "The 1 ten is 10 ones.", "Bring down the 0: 0 tens." and "There are 0 tens." all read correctly.
- **Voice:** "R" is read as "remainder" (`mathSpeech.ts`) and ☐ as "blank". Nothing new is spoken with a raw sign.

## 5. Out of my lane

- C2-08 / L10: the Test still grades every bracket box, so one slip in the work marks a right answer wrong. This was noted for Mr. Lee.
- Under the L12 cap, stars can jump from 3 to 5 at once when Stage B is finished.
- Fixer's note 1: Unit 1's lines Step 4 and Check Q1 still put the × and the + in one box.

## 6. Guideline gaps

- **`checklist.md` → "Also check", generated text:** "At R 0, don't ask the student to add the remainder ('28 + 0 = ☐'), and hints drop '+ 0'. Say 'Nothing is left over.' instead." (From MG8 Dividing round 3, E3-01; grades 3–5 division labs.)
- **`checklist.md` → "Also check":** "A blank that may stay empty is never inside 'Fill in every blank'. The prompt and the wrong-answer line agree on what to do with it." (From MG8 Dividing round 3, E3-02; all grades.)

## 7. What I could not check

- Real iOS speech of the new lines. I read them through `mathSpeech.ts` rules only.
- The Practice screens with the lead box live in a browser. I read the code and the fixer's screenshots list, but did not open a harness.
- Real students.
