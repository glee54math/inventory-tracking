# MG8 Dividing Bigger Numbers: English review, round 1

- **Lab:** MG8 Dividing Bigger Numbers (`MG8_OneDigitDivisionLab`), 4.NBT.6
- **Round:** 1 (full review), 2026-12-11
- **Grade assessed:** 4 (`grade-4.md`); read-alone text held to the next-younger file (`grade-3.md`). Read-aloud is on, so I checked spoken text too (`speakableText`).
- **Audience (from the plan):** students at grade-4 level of any age, seeing remainders and multi-digit division for the first time, alone on an iPad.
- **How I checked:** `english-check.cjs --grade 4` on the shell and the lab folder (433 strings, 102 flags; `units/Divide.tsx` skipped); every Practice and Test generator run 400 times per kind (53,737 sentences) and searched for slips at value 1 and 0; `speakableText` on a sample of every symbol and frame; the round-0 screenshots; the vocabulary lists of MG7 Division, MG7 Multiplying Bigger Numbers and MG6 Place Value (`LAB_NEEDS`).

## 1. Verdict

The sentences are short and plain (0% over the 18-word limit in tasks, feedback and Tests), and "remainder" and R are taught well. But 7 Major problems need a fix. Two pictures say the wrong thing: the "how many bags" story's number line calls the bag size "groups", and the Find-the-start picture prints the answer. The home page says "Share the tens, then the hundreds," which is backwards. Unit 3's hint "Is 2 3 or more?" is hard to read and hear. The Unit 4 Test asks for "the biggest ten of groups", which Practice never uses. The Unit 5 lock note can't be read as English ("Bracket only open later. First solve Names beside problems…"). The Unit 1 Key Idea says the remainder is less than "the number of groups", which is false in half the stories.

## 2. Scorecard

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Weak (hero 14 w, wrong order) | Weak (lock note) | OK | n/a | OK | OK |
| Unit 1 Left Over | Strong (0%) | OK | OK | Weak (groups picture, giveaway) | OK | OK |
| Unit 2 Share Tens and Ones | Strong (0%) | OK (place words at 1) | Strong | n/a | OK | OK |
| Unit 3 Share Bigger Numbers | Strong (0%) | OK | Strong | n/a | Weak ("Is 2 3 or more?") | OK |
| Unit 4 Groups You Know | Strong (0%) | OK | Weak ("ten of groups", "box") | n/a | OK | OK |
| Unit 5 The Short Way | Strong (7% screen: Key Idea) | OK | Weak ("bracket" never named, "Names beside") | n/a | OK | OK |
| Unit Tests | Strong (0%) | OK (1 tens) | Weak (Unit 4 Q) | OK | OK | Strong |
| Module Test | Strong (0%) | OK | OK | OK | OK | Strong |

## 3. Findings

### Shell / home

**E1-01 · Major · Home hero says the places in the wrong order**
- Where: `MG8/MG8_OneDigitDivisionLab.tsx:114` (home page, first paragraph, read aloud).
- Text: "Dividing Bigger Numbers. Share equally and find what is left over. **Share the tens, then the hundreds.** Use groups you know. Then write it the short way."
- Breaks: checklist §3 Order and Text vs. picture. The whole lab shares the biggest place first (Unit 3 goal: "Share hundreds, then tens, then ones."). This sentence lists the unit order, but a student reads it as the method.
- Rewrite: "Dividing Bigger Numbers. Share equally and find what is left over. Share one place at a time, biggest place first. Use groups you know. Then write it on the bracket." (See E1-15: "the short way" means two things.)

**E1-02 · Major · Unit 5 lock note and the "Names beside" label**
- Where: `MG8_OneDigitDivisionLab.tsx:368` (Practice, Unit 5, read aloud); labels at `units/ShortWay.tsx:201, 227-228` (the problem-type buttons and the problem title).
- Text: "**Bracket only** open later. First solve **Names beside** problems in **Mixed**, with no help. Do 2 of each kind: 3 digits, not enough hundreds, a 0 on top, a remainder."
- Breaks: grade-3.md Limits and Grammar (read-alone text). "Bracket only open later" has no clear subject; heard aloud it sounds like an instruction ("bracket only, open later"). "Names beside" is not a phrase a student knows. The student has to understand this note to open Stage B.
- Rewrite: labels "Steps named" and "Bracket only"; note: "**Bracket only** problems open later. First, solve **Steps named** problems in **Mixed** with no help. Solve 2 of each kind: 3 digits, not enough hundreds, a 0 on top, and a remainder."

**E1-03 · Polish · "Mixed" as a label (shared shell)**
- Where: `MG8_OneDigitDivisionLab.tsx:141, 354, 362, 368`.
- Breaks: traps §1 ("mixed" is a mixed number in grades 4–5). No fractions in this lab, so the risk is small. It's the shared shell wording in every lab; noted only so the lead can decide for MG8 and up.

### Unit 1: Left Over

**E1-04 · Major · The "how many bags" story's picture calls the bag size "groups"**
- Where: `units/LeftOver.tsx:297-299` uses `jumpsFrames` for the `groups` stories; captions at `diagrams/ddScenes.tsx:191, 208, 212`.
- Example: story "Kai has 47 stickers. Kai puts 6 in each bag. How many bags can Kai fill?" The picture says "47 ÷ 6. Share 47 into **6 equal groups**. Each jump is one round: 1 for each of the 6 groups.", then "So 7 jumps: **7 in each group**.", then "There is not enough to give every group one more."
- Breaks: checklist §3 Text vs. picture; traps §5 ("each" decides group size). The story has 6 in each bag and 7 bags; the picture says 6 groups and 7 in each. A student who checks the picture against the story learns that the two numbers swap.
- Rewrite: give `jumpsFrames` a "groups of d" caption set for these stories: start "47 ÷ 6. Each jump is one bag of 6." · left "So 7 jumps: 7 bags. 47 − 42 = 5 left." · answer "5 is less than 6. That is not enough for another bag. 47 ÷ 6 = 7 with 5 left over." (Use the story's container word.)

**E1-05 · Major · Find the start: the picture prints the answer**
- Where: `units/LeftOver.tsx:361-368` (both steps ask at `at.answer`); `diagrams/ddScenes.tsx:106-107` draw "n ÷ d = q with r left over" in the picture. Seen in `screenshots/round-0/u1-practice-t4.png`: "13 ÷ 5 = 2 with 3 left over" sits above "☐ ÷ 5 = 2 with 3 left over. What number was shared?"
- Breaks: checklist §3 Giveaways (the answer is stated on screen). `hideTotal` hides only the top number, not the equation line or the check line.
- Fix: in `hideTotal` mode, write "☐ ÷ 5 = 2 with 3 left over" in the picture's equation line (and "5 × 2 + 3 = ☐" in the check frame) until step 2 is answered.

**E1-06 · Major · Key Idea: "less than the number of groups" is false in half the stories**
- Where: `units/LeftOver.tsx:389` (Key Idea, on screen in every Unit 1 visit).
- Text: "The remainder is always less than the number of groups."
- Breaks: checklist §3 False statements / Mode-dependent lines. In "Leo puts 9 in each pile. How many piles?" stories, the number you divide by is the pile size, not the number of groups (20 ÷ 9 = 2 R 2: 2 is not less than the 2 piles). The plan's wording ("less than the number of groups") works only for the "in each" model.
- Rewrite: "The remainder is always less than the number you divide by." (Same fix in any hint that says "less than the number of groups"; the line hints already say "less than 6", which is fine.)

**E1-07 · Minor · "the left over" as a noun, and lines that say nothing**
- Where: `ddKit.tsx:111` "What is left is the left over."; `ddKit.tsx:208` "The last left over is the left over."; `ddKit.tsx:264` "The left over is the small number at the end."; Key Idea `LeftOver.tsx:388` "What is left is the left over, called the remainder."; and about 20 "Add the left over." hints (`ddKit.tsx:120`, `LeftOver.tsx:287, 289, 333, 364`, `ShareTensOnes.tsx:285`, `ShareBigger.tsx:275`).
- Breaks: english-learners.md (phrasal words; "leftovers" is food); grade-4.md Watch for ("Remainder words: … Pick one per unit"). The lab already teaches "remainder" in the first Watch, so use it as the noun and keep "left over" after a number ("5 left over").
- Rule + examples: "the left over" → "the remainder"; "What is left is the left over." → "What is left is the remainder."; "The last left over is the left over." → "What is left at the end goes in the last blank."; "Add the left over." → "Add the remainder." (or "Add the 5 left over.").

**E1-08 · Minor · Story answer frames: "Bags filled: ☐ R ☐", double colons, "Bags: ☐ with ☐ left over"**
- Where: Practice `LeftOver.tsx:279` with `ddKit.tsx:256`; Test `ddTest.tsx:124`.
- Text: "Fill in: Bags filled: ☐ R ☐" (said "Fill in: Bags filled: blank remainder blank"); "Fill in: Apples in each box:  ☐ with ☐ left over" (two colons, a double space); Test "Bags: ☐ with ☐ left over" (reads as if some *bags* are left over).
- Breaks: traps §5 (the small words carry the meaning); checklist "Titles and stories". The remainder in a "how many bags" story is apples, not bags.
- Rewrite: two labeled boxes on one line, no R in stories: "☐ bags filled. ☐ apples left over." / "☐ apples in each box. ☐ apples left over." (grammar wins: "☐ bag" when the answer is 1 is fine). Drop "Fill in:".

**E1-09 · Minor · "1 pencils left over"**
- Where: `units/LeftOver.tsx:308` (story wrap-up, "how many groups" stories).
- Text: "8 cups, 1 pencils left over." (all 6 pools, about 1 in 8 draws).
- Breaks: checklist "Generated plurals" (captions at 1).
- Rewrite: `${plural(r, th.one, th.many)} left over` → "8 cups, 1 pencil left over."

**E1-10 · Minor · "What number was shared?" (passive; ☐ is "the blank")**
- Where: `LeftOver.tsx:374`, `LeftOverTest.tsx:32` (Find the start, Practice and Test).
- Text: "☐ ÷ 4 = 7 R 2. What number was shared?"
- Breaks: grade-4.md Grammar (keep passive rare); traps §8 (grades 3+: "What goes in the blank?").
- Rewrite: "☐ ÷ 4 = 7 R 2. What number goes in the blank?" Explain: "30 goes in the blank."

**E1-11 · Minor · Mia Test follow-up: "How many does 6 × 7 use?"**
- Where: `units/LeftOverTest.tsx:25` (Unit 1 Test and Module Test, right claims).
- Breaks: grade-4.md Grammar; checklist "Tests ask what Practice taught". Practice asks the same step as "Check with ×: 6 × 7 = ☐" (`LeftOver.tsx:332`).
- Rewrite: "47 ÷ 6. Check it. 6 × 7 = ☐"

**E1-12 · Minor · CFU Q1 "What do we call the 2 left over?" shows the word on the picture**
- Where: `units/LeftOver.tsx:114` (Check 1, third part). The picture is the Watch's 14 stickers (not the 17 apples), and the frame shows the violet tag "the remainder" (`ddScenes.tsx:109`).
- Breaks: checklist Giveaways and Text vs. picture (the question is about apples; the picture is stickers).
- Fix: ask over the apples picture at `ap.at.left` (no tag); show the stickers "the remainder" frame only in the show-it.

**E1-13 · Polish · Two step lines**
- `ddKit.tsx:99` hint "Take the answer of the fact away from 47." → "Subtract the answer from Step 1: 47 − ☐."
- `ddKit.tsx:112` "42 is how many are used. How many in each group?" → "42 is 6 × 7. How many in each group?"

**E1-14 · Polish · "worked out" (phrasal verb) in claim stories**
- Where: `LeftOver.tsx:349`, `ShareTensOnes.tsx:307`, `ShareBigger.tsx:287`.
- Text: "Mia worked out 30 ÷ 4."
- Breaks: english-learners.md (phrasal verbs). Rewrite: "Mia found 30 ÷ 4."

**E1-15 · Minor · "the short way" means two different things**
- Where: Unit 1 Watch `ddScenes.tsx:112, 218` ("We can write it the short way: 14 ÷ 4 = 3 R 2"), Unit 1 Key Idea `LeftOver.tsx:389` ("Write it the short way with R"), home `MG8_OneDigitDivisionLab.tsx:114`; Unit 5's title is "The Short Way" (the bracket).
- Breaks: checklist "A word keeps the meaning…; give a new meaning a new word".
- Rewrite: Unit 1 says "We can write it with R: 14 ÷ 4 = 3 R 2. R is for remainder." and "Write the remainder with R."; "the short way" stays for the bracket only.

### Every unit

**E1-16 · Minor · "×" used as a word: "Check with ×", "the biggest 6 × fact"**
- Where: step label `ddKit.tsx:115`, prompts `LeftOver.tsx:122, 286, 332`, `ShareTensOnes.tsx:99, 277, 284`, `ShareBigger.tsx:275`; Unit 2 Watch tab "Check with ×" (`ShareTensOnes.tsx:204`); hints `ddKit.tsx:164` ("the biggest 3 × fact that fits 7"), `LeftOver.tsx:283`.
- Spoken: "Check with times: 5 times 3 plus 2 equals blank"; "the biggest 3 times fact that fits 7" (heard as "3 times… fact").
- Breaks: checklist (MG7) "Signs as words": a sign not between two numbers is written as its phrase.
- Rewrite: "Check by multiplying: 5 × 3 + 2 = ☐" (tab: "Check by multiplying"); "Think 7 ÷ 3. Use the biggest times fact for 3 that fits 7." (Decision 13A's "check with ×" is the equation form "6 × 7 + 5 = 47"; this only changes the words around it.)

**E1-17 · Minor · Place words and pronouns at 1 (all units)**
- Breaks: grade-3.md "The place word agrees with its number, everywhere"; checklist "Place words at 1".
- Locations and rewrites:
  - `ShareTensOnes.tsx:270`: "Share the tens: 9 tens ÷ 7 = 1 ten with ☐ **tens** left over" (answer 2–6, but 1 in about a third) → use `placeWord(1, lT)` after the blank (grammar wins).
  - `ShareTensOnes.tsx:279`: "1 ten is left over. Sam did not break **them** into ones." → "…did not break it into ones." at 1; `:288` "Break **them**: 1 ten + 6 ones" → "Break it: …" at 1.
  - `ShareTensOnesTest.tsx:37`: "9 tens ÷ 8 = **1 tens** with 1 left over." → `placeW(1, …)` and "with 1 ten left over".
  - `ShareBigger.tsx:269`: "**1 tens** for 5 groups. Can every group get 1 ten?" → `placeW(1, z.cur)`.
  - `ShareBiggerTest.tsx:19`: "Share the tens: **1 tens** ÷ 2." → `placeW(1, z.cur)` (17 of 1,545 sampled Ben prompts).
  - `ddKit.tsx:290`: "1 hundred is not enough for 2 groups. Break **the hundreds** into tens." → "Break the hundred into tens." at 1; `ShareBigger.tsx:79` praise "2 hundreds is not enough. Break **it** into tens." → "Break them into tens." when more than 1.

**E1-18 · Minor · "Look at the ten digit" / "the hundred digit"**
- Where: `ddKit.tsx:166` (Share line, first box, wrong count).
- Text: "How many hundreds are there? Look at the hundred digit." (`PLACES[k][0]` is the singular).
- Rewrite: "Look at the hundreds digit." (`PLACES[k][1]`).

**E1-19 · Minor · An equation as the subject of a sentence**
- `ddScenes.tsx:384-385` (Unit 2 Watch tab): "Same total as before, so 72 ÷ 3 = 24 is right." (said "so 72 divided by 3 equals 24 is right") → "We get back to 72. So 72 ÷ 3 = 24. It is right."
- `GroupsYouKnow.tsx:131` (Unit 4 Check 3): "4 × 4 = 16 is the next part. So 136 ÷ 4 = ☐" → "The next part is 4 × 4 = 16. So 136 ÷ 4 = ☐."
- Breaks: checklist "Equations in sentences".

**E1-20 · Polish · "R 0" on some screens, no R on others**
- The Watch writes "72 ÷ 3 = 24" when nothing is left (`ddScenes.tsx:316-317, 635`); wrap-ups and Test explains write "28 ÷ 7 = 4 R 0" (said "4 remainder 0"; `LeftOver.tsx:262`, `ShareTensOnes.tsx:250`, `ddTest.tsx:35, 41`, etc.). Pick one; "28 ÷ 7 = 4. Nothing is left over." matches the blank message "Nothing left over means a remainder of 0."

### Unit 3: Share Bigger Numbers

**E1-21 · Major · "Is 2 3 or more?"**
- Where: `units/ShareBigger.tsx:77` (Check, wrong tap on the Yes/No), `:225` (Practice hint on the first step of every lines problem).
- Text: "Look at the hundreds: 2 hundreds. Is 2 3 or more?"; spoken "Is 2 3 or more?"
- Breaks: traps §8 (two numbers side by side are heard as one: "two three"); grade-3.md Limits (read alone).
- Rewrite: "Look at the hundreds: 2 hundreds. Can each of the 3 groups get 1 hundred?" (Yes case: "6 hundreds. Can each of the 3 groups get 1 hundred?")

### Unit 4: Groups You Know

**E1-22 · Major · Test asks for "the biggest ten of groups"**
- Where: `units/GroupsYouKnowTest.tsx:23` (Unit 4 Test, 2 of 10 questions). Related Practice hint `GroupsYouKnow.tsx:256`: "How many tens of groups fit in 156?"
- Text: "156 ÷ 4. Pick the biggest ten of groups that fits: 4 × ☐"
- Breaks: checklist "Untaught words"; Tests have no hints, so the student must decode a phrase Practice never used ("ten of groups"). Practice and the Key Idea say "the biggest ten that fits".
- Rewrite (Test): "156 ÷ 4. What is the most groups of 4 you can pick, in tens? 4 × ☐" or, matching E1-23, "156 ÷ 4. Pick the biggest tens number that fits: 4 × ☐". Hint: "Try tens first: 4 × 10 = 40. How many tens of groups…" → "Try tens: 4 × 10 = 40, 4 × 20 = 80. Which is the biggest that fits in 156?"

**E1-23 · Minor · Needs Mr. Lee's decision: "the biggest ten that fits" calls 30 "a ten"**
- Where: `ddKit.tsx:500` (the not-best line), `ddScenes.tsx:556-557`, `GroupsYouKnow.tsx:27` (Look here), `:357` (Key Idea), `ddTest.tsx:107, 113`, `GroupsYouKnowTest.tsx:30`.
- Breaks: grade-3.md Watch for: "'A ten' is one stick (10). Call 640 'a tens number', never 'a ten'." (MG6, grade 3 up). Mr. Lee chose this wording in 8A ("Next time, try the biggest ten that fits"), so it is his call.
- Proposed: "That works. Next time, try the biggest tens number that fits, like 30." / Key Idea "A big tens number, like 30, is fastest."

**E1-24 · Minor · "Pick groups of 4 you know"**
- Where: `ddKit.tsx:607` ("156 left. Pick groups of 4 you know."), `GroupsYouKnow.tsx:50, 255`, goal `:352`.
- Breaks: grade-3.md Grammar (the phrase "of 4 you know" attaches "you know" to the 4).
- Rewrite: "156 left. How many groups of 4? Use a fact you know." / "Use facts you know to take away groups of 4. Stop when less than 4 is left."

**E1-25 · Minor · "box" has three meanings in one lab**
- Where: the container "box" in story pools (`ddLogic.ts:339`: "apples … in each box"); the area model "the box" (Unit 4, from MG7); the answer blank "Fill in the next box." (Unit 5 Stage B, `ShortWay.tsx:63, 191`).
- Breaks: traps §8 (grades 3+: a ☐ is "the blank", never "the box"); MG7 Division vocabulary ("Never 'the box' (a box is a container in the stories)"); checklist "A word keeps the meaning". A Module Test sitting can show "Apples in each box" and "with the box" next to each other.
- Rewrite: stories use "basket / baskets" for apples; Stage B prompt "Fill in the next blank."

### Unit 5: The Short Way

**E1-26 · Minor · "bracket" is never named**
- Where: first use is the Watch title "412 ÷ 4 on the bracket." (`ShortWay.tsx:35`); also the goal, the "Bracket only" label and the Test "Use the bracket." (`ddTest.tsx:80`). No line says what the bracket is. vocabulary.md says it is taught in the 156 ÷ 4 Watch, but that Watch never says the word.
- Breaks: README idea 5 ("A math word is taught, not assumed"); grade-4.md lists "brackets" (the grouping signs) as a 5th-grade word, so it has a second meaning later.
- Rewrite: 156 ÷ 4 Watch first frame: "156 ÷ 4 the short way. This sign is the bracket. 156 goes inside. 4 goes outside." (Keep "bracket" for this sign only; MG10+ grouping signs are "parentheses".)

**E1-27 · Minor · Stage A prompts don't say what to type**
- Where: `ddKit.tsx:326, 335, 344, 355` used as the prompt (`ShortWay.tsx:191`); seen in `u5-practice-t1.png`.
- Text: "Share 56 tens into 7 groups." (the box is the digit on top); "Used: 4 × 3."; "Left, then bring down the 6."
- Breaks: builder rule "Tell the student what to DO"; checklist "Captions and work lines".
- Rewrite (keep the short names beside the rows, change the prompt): "Share 56 tens into 7 groups. How many in each group? Write it on top." · "Multiply: 4 × 3. Write it under 15." · "Subtract 15 − 12. Then bring down the 6." · "What is left at the bottom? Write it after R."

**E1-28 · Minor · Key Idea uses "used" two ways**
- Where: `units/ShortWay.tsx:219-220`.
- Text: "Multiply to find what is used. … Repeat until every digit is used."
- Rewrite: "Multiply to find what is used. Subtract. Bring down the next digit. Do it again until there are no digits left to bring down. The last number at the bottom is the remainder."

**E1-29 · Minor · "That breaks the 3 tens left: 36 ones."**
- Where: `diagrams/ddScenes.tsx:627` (Unit 5 Watch, every "bring down" frame).
- Breaks: grade-4.md Grammar (the "that" has no clear subject; bringing down a digit doesn't break anything).
- Rewrite: "15 − 12 = 3 tens left. The 3 tens are 30 ones. Bring down the 6: 36 ones." (at 1: "The 1 ten is 10 ones.")

**E1-30 · Polish · Small wording in pictures**
- "too much" (Unit 4, `ddScenes.tsx:531-532`, `ddKit.tsx:638`) vs "too many" (Units 1, 5): use "too many" in both.
- Unit 4 Watch `ddScenes.tsx:532`: "4 × 10 = 40 fits. 4 × 40 = 160 is too much." skips 30, the pick it then makes. "4 × 30 = 120 fits. 4 × 40 = 160 is too many."
- `ddScenes.tsx:200` "Bigger. 6 × 7 = 42." → "Try a bigger fact. 6 × 7 = 42."
- `LeftOver.tsx:336` "Give each group 1 more." over a bags picture → "Give each bag 1 more." (the Check says "bag").

### Vocabulary list

**E1-31 · Minor · `vocabulary.md` format and gaps**
- Where: `_planning/Grade-4/OneDigitDivisionLab/vocabulary.md`.
- The board needs the headings `## Shell / all units`, `## Words this lab avoids on purpose` (avoided · used instead · why) and `## Findings`. The file uses "Every unit" and "Never used" instead.
- Missing or wrong: "the bracket" (no teaching line yet, E1-26); "Names beside / Bracket only" labels (E1-02); "fits / too many" (Unit 1 has it, Unit 4 says "too much"); "the short way" (two meanings, E1-15); "left over" listed as taught in `bagsFrames` but used as a noun ("the left over", E1-07).

## 4. What's working well

- Sentences are short everywhere: median longest sentence 5–8 words, 0% over the limit in tasks, feedback and Tests.
- "Remainder" and R are taught exactly as Mr. Lee asked: named in the first Watch, read "3 remainder 2" by the voice (the new `mathSpeech.ts` rule works: "☐ R ☐" is said "blank remainder blank").
- Story structure fits grade 4: the question is last, one action per sentence, no keyword teaching, no printed computation. The story pools carry their own preposition ("onto 4 plates", "in each cup").
- Grammar wins next to blanks in the written lines (`placeWord` after every box in the Share and Break lines).
- Claim names keep one role per unit (Mia, Sam, Ben, Lee, Zoe), and story names never reuse them.
- "Right!" for a right No, and every Yes/No has a typed follow-up.

## 5. Out of my lane (for the curriculum checker)

- Unit 5 Test "Use the bracket. Write the answer and the remainder." (`ddTest.tsx:80`): the bracket shown has no boxes, so on an iPad there's nothing to use. Only the answer is typed.
- The bags drawing is used for plates, jars, cups and piles (`ddScenes.tsx:73`).
- The Unit 1 CFU Q1 "remainder" question shows a different problem's picture (E1-12).

## 6. Guideline gaps

- `math-language-traps.md` §8, add: "**R in a remainder** (grade 4 up; MG8 2026-12-11): write '7 R 2' with spaces, said '7 remainder 2'. Don't write R in a story's answer frame ('Bags filled: 7 R 2'); the remainder there is a count of things, so write '7 bags filled. 5 apples left over.'"
- `grade-4.md` Watch for, add: "**Name the bracket** (the long-division sign) with one line before it is used ('This sign is the bracket. 156 goes inside.'). 'Brackets' as grouping signs come in 5th; there, say 'parentheses'."
- `checklist.md` §3, add: "**A picture made for one story kind is checked against every story kind that uses it** (MG8 E1-04): a 'how many in each' caption ('Share 47 into 6 equal groups') over a 'how many groups' story swaps the two numbers."

## 7. What I could not check

- Real iPad speech (how Safari's voice says "R" alone, as in "Write the remainder after R.").
- The look and timing of each Watch frame (I read the captions and the round-0 screenshots, not live playback).
- Real students.
