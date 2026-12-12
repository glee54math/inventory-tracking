# MG8 Dividing Bigger Numbers: English review, round 2

- **Lab:** MG8 Dividing Bigger Numbers (`MG8_OneDigitDivisionLab`), 4.NBT.6
- **Round:** 2 (re-review), 2026-12-11
- **Grade assessed:** 4 (`grade-4.md`). Text a student reads alone is also held to `grade-3.md`. Read-aloud is on, so I checked the spoken text too.
- **Inputs:** `round-1-merged.md` (with the Lead's calls L1–L6, taken as decided), `round-1-fixes.md`, the plan, `vocabulary.md` and `mockup-v2/answers.json`. I skipped `units/Divide.tsx` (the old unit, kept on purpose).
- **How I checked:**
  - Ran `english-check.cjs --grade 4` on the shell and the lab folder: 480 strings, 80 flags. 67 of the flags are "left over" after a number, which is allowed.
  - Read every changed file line by line.
  - Worked each generated template through at its edge values (an answer or remainder of 0 or 1, 1 ten left, a 0 in the middle of the bracket).
  - Checked how `mathSpeech.ts` reads "R" aloud.

## 0. Status of last round's English fixes

| ID | Status | What I saw |
|---|---|---|
| E1-01 hero order | Fixed | "Share one place at a time, biggest place first. … Then write it on the bracket." (`MG8_OneDigitDivisionLab.tsx:114`) |
| E1-02 lock note / labels | Fixed | "**Bracket only** problems open later. First, solve **Steps named** problems in **Mixed** with no help. Solve 2 of each kind: …" (shell `:368`) |
| E1-04 groups picture | Fixed | `jumpsFrames(..., { groups })`: "Put 6 in each bag. Each jump is one bag of 6." / "So 7 jumps: 7 bags." / "That is not enough for another bag." There is a new Watch tab. See E2-07 for a small gap. |
| E1-05 find-the-start giveaway | Fixed | `hideTotal` writes ☐ in the caption, the equation and the check (`ddScenes.tsx:88-123`). |
| E1-06 Key Idea | Fixed | "The remainder is always less than the number you divide by." |
| E1-07 "the left over" as a noun | Fixed | No noun uses are left (grep is clean). "left over" now comes only after a number or in "what is left over". |
| E1-08 story answer frames | Fixed | `storyPair`: "☐ stickers in each bag. ☐ stickers left over." / "☐ bags filled. ☐ stickers left over." No R, no "Fill in:". |
| E1-09 "1 pencils" | Fixed | `plural()` in the wrap-up and the explain. |
| E1-10 "was shared" | Fixed | "What number goes in the blank?" (Practice and Test). |
| E1-11 Mia Test follow-up | Fixed | "47 ÷ 6. Check it. 6 × 7 = ☐" |
| E1-12 remainder question picture | Fixed | Asked over the apples at the left-over frame, with no label. The label shows only in the show-it. |
| E1-13 step lines | Fixed | "Subtract the answer from Step 1: 47 − ☐." · "42 is 6 × 7. How many in each group?" |
| E1-14 "worked out" | Fixed | "Mia found 30 ÷ 4." |
| E1-15 "the short way" | Fixed | Unit 1 now says "We can write it with R … R is for remainder." "The short way" appears only in Unit 5. |
| E1-16 "Check with ×" | Fixed | "Check by multiplying" everywhere; "the biggest times fact for 3 that fits 7". |
| E1-17 place words at 1 | Fixed | Every listed spot uses `placeW`/`placeWord`, plus "Break it/them". A generic "the tens left over" is still used when only 1 ten is left: see E2-06. |
| E1-18 "hundred digit" | Fixed | "Look at the hundreds digit." |
| E1-19 equation as subject | Fixed | "We get back to 72. So 72 ÷ 3 = 24 R 0. It is right." · "The next part is 4 × 4 = 16." |
| E1-20 R 0 | Fixed | Lines in R form write "R 0"; lines in word form write "with 0 left over". |
| E1-21 "Is 2 3 or more?" | Fixed | "Look at the hundreds: 2 hundreds. Can each of the 3 groups get 1 hundred?" |
| E1-22 "ten of groups" | Fixed | "Pick the biggest tens number that fits: 4 × ☐". Hint: "Try tens: 4 × 10 = 40, 4 × 20 = 80. Which is the biggest that fits in 156?" |
| E1-23 "biggest ten" (L5) | Fixed | "the biggest tens number that fits" everywhere students see it. The old wording is left only in code comments. |
| E1-24 "Pick groups of 4 you know" | Fixed | "How many groups of 4? Use a fact you know." See E2-05 for the first pick's "156 left." |
| E1-25 "box" three ways | Fixed | Apples now go in baskets. Stage B says "Fill in the next blank." |
| E1-26 bracket never named | Fixed | "156 ÷ 4 the short way. This sign is the bracket. 156 goes inside. 4 goes outside." |
| E1-27 Stage A prompts | Fixed | "…How many in each group? Write it on top." · "Multiply: 4 × 3. Write it under 15." · "Subtract 15 − 12. Then bring down the 6." · "What is left at the bottom? Write it after R." |
| E1-28 Key Idea "used" | Fixed | "Do it again until there are no digits left to bring down." |
| E1-29 "That breaks the 3 tens left" | **Fixed, but caused a new problem** | The new template says "The 0 hundreds are 0 tens." when nothing is left. It plays in the 412 ÷ 4 Watch. See E2-01. |
| E1-30 small wording | Fixed | "too many", "Try a bigger fact.", "Give each bag 1 more.", "4 × 30 = 120 fits. 4 × 40 = 160 is too many." |
| E1-31 vocabulary.md | Fixed | It has the board headings, the avoided-words table, and the bracket, labels, fits/too many and the short way. |
| E1-03 "Mixed" | Skip (as decided) | Not re-reported. |

**Totals:** 30 English Fix items. 29 are Fixed, 0 are Not fixed, and 1 was fixed but caused a new problem (E1-29).

## 1. Verdict

The round-1 fixes worked. The Blocker and Major problems are gone, and the new text reads plainly at grade 4. That new text is the "Does it fit?" bucket, the groups captions and Watch tab, the bracket naming, the Stage A prompts and the "What is left?" steps. I found 6 Minor and 5 Polish problems and nothing worse. The biggest is a line the E1-29 fix added: "The 0 hundreds are 0 tens." It plays in the 412 ÷ 4 Watch.

## 2. Scorecard

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | n/a | Strong | OK |
| Unit 1 Left Over | Strong (0%) | Strong | OK (groups/bags, E2-03) | Strong | Strong | OK |
| Unit 2 Share Tens and Ones | Strong (0%) | OK ("the tens left over" at 1 ten, E2-06) | Strong | n/a | Strong | Strong |
| Unit 3 Share Bigger Numbers | Strong (0%) | OK ("won't share", E2-02) | Strong | n/a | Strong | Strong |
| Unit 4 Groups You Know | Strong (0%) | Strong | Strong | n/a | Strong | OK (repeated prompt, E2-05) |
| Unit 5 The Short Way | Strong (0%; Key Idea under the screen limit) | OK ("0 hundreds are 0 tens", E2-01) | Strong (the bracket is named) | n/a | Strong | Strong |
| Unit Tests | Strong (0%) | Strong | OK (Lee's question worded differently from Practice, E2-04) | Strong | Strong | Strong |
| Module Test | Strong (0%) | Strong | Strong | Strong | Strong | Strong |

## 3. Findings (new this round)

### Unit 5: The Short Way (and the bracket help pictures)

**E2-01 · Minor · "The 0 hundreds are 0 tens." (caused by the E1-29 fix)**
- **Where:** `diagrams/ddScenes.tsx:654`, the bring-down frame of `bracketFrames`. Every cycle where nothing is left before a bring-down uses it. That includes the Unit 5 Watch "412 ÷ 4: a 0 on top" (4 − 4 = 0, then bring down the 1). It also appears in the help and Show me pictures of Practice bracket problems that have a 0 in the middle (aZero, bFour).
- **Text:** "4 − 4 = 0 hundreds left. The 0 hundreds are 0 tens. Bring down the 1: 1 ten."
- **Breaks:** checklist §3 Generated text at 0 (the template was only written for "1" and "more than 1"). grade-4.md Grammar: the sentence is true but empty, and "0 hundreds are 0 tens" sounds like a rule to learn.
- **Rewrite:** when `c.rem === 0`: "4 − 4 = 0. Nothing is left. Bring down the 1: 1 ten." The 1 and more-than-1 cases stay as they are ("The 1 ten is 10 ones." / "The 3 tens are 30 ones.").

**E2-02 · Minor · "won't share (into 4 groups)"**
- **Where:**
  - `diagrams/ddScenes.tsx:473` (the Unit 3 mat Watch and help frames: "1 hundred won't share into 4 groups.")
  - `units/ShareBigger.tsx:30` (Look here) and `:315` (Key Idea: "A place that won't share gives each group 0 there.")
  - `units/ShortWay.tsx:30` (Look here: "1 ten won't share.") and `:36` (412 ÷ 4 Watch)
  - The teaching line in `vocabulary.md` (keep the 0)
- **Breaks:**
  - english-learners.md: contractions and verbs used in an unusual way. Everywhere else in the lab a person or the student *shares* things. Here the ten "won't share", as if it refuses.
  - grade-3.md Grammar: "A place that won't share" packs a relative clause and a contraction into a Key Idea a student reads alone.
  - The same idea already has a plain wording elsewhere in the lab: "1 hundred is not enough for 4 groups."
- **Rewrite** (one wording everywhere):
  - Mat caption: "1 hundred is not enough for 4 groups."
  - Look here (Unit 3): "Look here. 1 ten is not enough for 4 groups. Keep the 0."
  - Look here (Unit 5): "Look here. 1 ten is not enough for 4 groups. Write 0 on top."
  - 412 Watch: "1 ten is not enough for 4 groups. Write 0 on top. Keep the 0."
  - Key Idea: "Share one place at a time. If a place is not enough for every group, each group gets 0 there. Keep the 0."

### Unit 1: Left Over

**E2-03 · Minor · Find the start (two-step) asks about "groups" over a picture of bags**
- **Where:** `units/LeftOver.tsx:406` (step 1, "How many are in the 5 groups? ☐") and `:398` (its hint, "10 are in the groups. Add the 3 left over."). This is about half of the Find-the-start draws.
- **Breaks:** checklist §3 Text vs. picture. The picture's own captions say "bags" ("Some stickers. Share them equally into 5 bags.", "Check: 5 bags of 2, and 3 more."). Round 1 E1-30 changed "Give each group 1 more" to "bag" for the same reason.
- **Rewrite:** "How many are in the 5 bags? ☐" and hint "10 are in the bags. Add the 3 left over." The step-1 hint "5 groups of 2. Use the times fact 5 × 2." becomes "5 bags of 2. Use the times fact 5 × 2."

### Unit 4: Groups You Know

**E2-04 · Minor · "Does it fit?": the Test asks it in different words, and "fit" never says in what**
- **Where:**
  - Practice: `units/GroupsYouKnow.tsx:360` ("Lee picks 30 groups: 4 × 30 = 120. Does it fit?", under the story "156 ÷ 4 with the box.")
  - Check Q3: `:110`
  - Test: `units/GroupsYouKnowTest.tsx` `leePickQ`, built through `claimQ` ("Lee says 4 × 30 = 120 fits in 156. Is Lee right?"). It is 2 of the 10 Unit 4 Test questions.
- **Breaks:** checklist "Tests ask what Practice taught" (same idea, same words). traps §5 (the small words carry the meaning). In Practice, "Does it fit?" leaves the student to work out what "it" fits in. The Test then switches to "Is Lee right?" with "fits in 156" inside the claim.
- **Rewrite:**
  - Practice and Check: "Lee picks 30 groups: 4 × 30 = 120. Does 120 fit in 156?"
  - Test: the same question as a plain Yes/No: "156 ÷ 4. Lee picks 30 groups: 4 × 30 = 120. Does 120 fit in 156?" Keep the follow-up as it is.

**E2-05 · Minor · The first pick says "156 left." before anything is taken, and the prompt shows twice**
- **Where:** `ddKit.tsx:665` (`BoxPicks`: "156 left. How many groups of 4? Use a fact you know.") sits under the step prompt `units/GroupsYouKnow.tsx:260` ("How many groups of 4? Use facts you know. Stop when less than 4 is left."). The Check (`:50`) has its own head line above it too.
- **Breaks:** checklist §6 Screen load, because the voice reads almost the same question twice. "156 left" is also misleading before the first pick, since nothing has been taken away yet.
- **Rewrite:** BoxPicks line, first pick: "156 inside the box. Pick some groups of 4." Later picks: "36 left. Pick more groups of 4." The step prompt keeps "Use facts you know. Stop when less than 4 is left." This puts "Use a fact you know" in one place only.

### Every unit

**E2-06 · Minor · "the tens left over" when 1 ten is left**
- **Where:**
  - Unit 2 Sam's claim: `units/ShareTensOnes.tsx:281` ("Right! Sam forgot the tens left over." / "Yes! Sam shared the tens left over too.") and `:283` (Show me: "Sam did not break the tens left over into ones.")
  - Unit 3 Test, Ben's follow-up: `units/ShareBiggerTest.tsx:33` ("Break the tens left over into ones. How many ones are there to share?")
  - The fixer's own count is that about 61% of Unit 2 claim draws have exactly 1 ten left. The next box then reads "with ☐ ten left over".
- **Breaks:** grade-3.md "The place word agrees with its number, everywhere" (Mr. Lee, reconfirmed 2026-12-11).
- **Rewrite:** use `placeWord(1, lT)`. Examples: "Right! Sam forgot the ten left over." / "Sam did not break the ten left over into ones." / "Break the ten left over into ones. How many ones are there to share?" The plural stays when more than 1 ten is left. This gives away nothing the next box doesn't already show ("☐ ten").

**E2-07 · Polish · The groups Watch tab never says what goes in the bags**
- **Where:** `diagrams/ddScenes.tsx:201` with the Unit 1 Watch tab "Put 6 in each bag. How many bags?"
- **Text:** "47 ÷ 6. Put 6 in each bag. Each jump is one bag of 6."
- **Breaks:** grade-4.md Word problems. A story names its things. This tab is the model for the "how many groups" stories, and those always name them.
- **Rewrite:** "47 stickers. Put 6 in each bag. Each jump is one bag of 6." Use `g.many`, so story pictures say "47 marbles. Put 6 in each jar."

**E2-08 · Polish · Two blanks, one question: "What number goes in the blank? ☐"**
- **Where:** `units/LeftOver.tsx:397`, the Find the start Practice step. The story above it is "☐ ÷ 5 = 2 with 3 left over."
- **Spoken:** "What number goes in the blank? blank"
- **Rewrite:** "What number goes in the blank? Type it here: ☐". Or, if the engine allows a prompt with no ☐ (as the Test's `numQ` does), drop the ☐ from the prompt.

**E2-09 · Polish · "Ben's ones are wrong" / "Ben put it in the ones"**
- **Where:** `units/ShareBigger.tsx:273` (explain lines for Ben's wrong claims).
- **Breaks:** traps §1 ("ones" can mean the number 1). The lab says "the hundreds digit" elsewhere.
- **Rewrite:** "Right! The ones digit of Ben's answer is wrong." / "Right! The 0 goes in the tens place. Ben put it in the ones place."

**E2-10 · Polish · Vague wrong-answer lines**
- `ddKit.tsx:364` (bracket "used" row): "That is what was there. Multiply 4 × 3." → "That is the number you had. Multiply 4 × 3."
- `units/ShortWay.tsx:105` (Zoe follow-up): "2 is what is there. How many does each group get?" → "There are 2 tens. How many does each group get?"
- `units/ShareTensOnes.tsx:298` (Sam answer hint): "Share the 16 ones. Then combine with the 2 tens each." → "Share the 16 ones. Then add the 2 tens each group got."

**E2-11 · Polish · "How many piles can Kai fill?"**
- **Where:** stories with the cards/piles item: `units/LeftOver.tsx:294`, `ddTest.tsx` `storyQ`, and the answer frame "☐ piles filled." (`ddKit.tsx:273`).
- **Breaks:** grade-3.md setting and word choice. You *make* a pile; you don't fill one.
- **Rewrite:** give `Thing` an optional verb. For piles: "How many piles can Kai make?" and "☐ piles made." All other items keep "fill".

## 4. What's working well

- The new "Does it fit?" bucket is short and parallel. Each case has its own reason ("160 is more than 156. It does not fit."), and the "too many" path asks for "the biggest tens number that fits" in exactly the Test's words.
- The groups captions now match the story: "So 7 jumps: 7 bags." / "That is not enough for another bag." The Watch tab gives this kind of story its own model.
- The bracket is named once, plainly, before it is used. The Stage A prompts now say what to type and where ("Write it on top.", "Write it under 15.", "Write it after R.").
- The box "What is left?" step uses the same words in the Check, Practice and the Test lines ("What is left? 156 − 120 = ☐"). A miss gets a named move ("Take away. Do not add." / "Subtract: 156 − 120."), not the number.
- The voice says "7 R 2" as "7 remainder 2", while "Write it after R." keeps the letter.
- 0% of task, feedback and Test sentences are over the 18-word limit. The median longest sentence is 5–8 words.

## 5. Out of my lane (for the curriculum checker)

- **The × order in "how many groups" stories.** On the groups number line and in the story check line, the bag size comes first ("6 × 7 = 42", "Check by multiplying: 6 × 7 + 5"). But 13A says the first number is the groups, and here the groups are the 7 bags.
- **The "too many" path in "Does it fit?"** skips from "Pick the biggest tens number that fits" straight to the answer pair. The hint then lists three actions (take it away, pick the rest, add) that have no boxes.
- **The "35 used" counter** still shows in Find the start while the total is ☐. The fixer noted this in round-1-fixes §6.2.

## 6. Guideline gaps

- `checklist.md` §3 Generated text, add: "**A template written for 1 and for more than 1 is also checked at 0** (MG8 E2-01: 'The 0 hundreds are 0 tens.'). At 0, say 'Nothing is left.' (grades 3–5)."
- `english-learners.md`, add: "**The thing being shared doesn't 'share'.** Say '1 ten is not enough for 4 groups', not '1 ten won't share' (MG8 E2-02; grades 3–5)."

## 7. What I could not check

- I did not run the generators this round. I worked each changed template through at its edge values by hand, and I relied on the fixer's brute-force grammar scan (4,000 draws per bucket, 0 flags) for the rest.
- I could not hear real iPad speech.
- I could not test with real students.
