# MG7 Division & Word Problems: English check, round 6 (FINAL re-review of the round 5 fixes)

- **Lab:** MG7 Division & Word Problems (`MG7/MG7_DivisionAndWordProblemsLab.tsx`, `MG7/DivisionAndWordProblemsLab/`). 4 units: 1 What Division Means, 2 Division and Missing Numbers, 3 Division Facts, 4 Two-Step Word Problems.
- **Round:** 6 (final, re-review). **Date:** 2026-12-09. **Reviewer:** math-lab-english-checker.
- **Grade assessed:** 3rd (iPad, read-aloud on). Text a student reads alone (Tests, Test review, words-first Practice draws) is also held to the **2nd-grade** file (12 words a sentence).
- **Taken as given:** Mr. Lee's 2026-12-09 decisions (`round-4-context.md`) and the round-5 review decision that the word right after a blank is always "groups" ("☐ groups of 4"), even when the answer is 1. I do not re-flag that as a grammar error. I comment on it as a guideline question in §6. Estimation (3.OA.8) is a known gap and is not flagged.
- **Read for this round:** `round-4-context.md`, `round-5-merged.md`, `round-5-fixes.md`, my `round-5-english.md`, `grade-3.md`, `grade-2.md` (limits), `checklist.md`, and this lab's `vocabulary.md`. I did not read any round-6 curriculum report.
- **How:**
  - **Script:** `node scripts/english-check.cjs --grade 3` on the shell and lab folder: 417 strings, **0% over 15 words** in every kind, 28 flags. I read all 28. They are the same as in round 5 ("whole story", "N are" where N is never 1, "in all", "altogether", and the Key Idea's "If the total is missing"). All are fine in context.
  - **Brute force:** I re-bundled the real units with esbuild and ran every Practice kind 600 times, every unit Test 300 times and the Module Test 300 times. I collected every title, story, prompt, frame, choice, hint, Show me, explain, wrap-up and wrong-answer reason (each `diagnose` tried with 0–100). That gave **37,797 distinct lines**. Each went through `speakableText()`. I compared the line *templates* (numbers and names masked) with round 5's run: 133 templates are new, 92 are gone, and I read every one.
  - **Extra runs:** the answer chip and Test review text of every groups sentence (`answerText()` and the Test `explain`, 4,000–5,000 draws or sittings each); the names used as a "says … Is she right?" checker and as a story person in the same sitting (3,000 sittings).
  - **Read-aloud:** `speakableText()` on 33 new or changed lines (listed under each item). I read the `data-tts-say` on the groups header and the picture's work line.
  - **By hand:** every changed Check question, Watch caption, Look here, Practice tab title, the Two-stories steps, the missing-total story, the Module Test list and `vocabulary.md`.

---

## 0. Status of last round's English fixes

| ID | Sev. | Status | Notes |
|---|---|---|---|
| E5-58 Test groups sentence with more than one true answer | Major | **Fixed** | On Tests the 5 or 10 is always printed. In my run, no Test line starts "N = ☐ groups"; that shape is only in Practice ("5 groups and more", "Think in tens", "Square facts"), where step 1 settles it. Prompt unchanged: "Find 56 ÷ 7. Start from a fact you know. Fill in the blanks." The "fact you know" is now the printed 5. |
| E5-59 "Now this one" after a story with no equation | Minor | **Fixed** | Story draws: "7 × 6 = 42. The story is 42 ÷ 7 = 6." then "Now this one: ☐ ÷ 7 = 7". The hint says "One more in each jar. Multiply: 7 jars of 7." The Show me and reasons of that step still say "group" (Polish **E6-69**). The "The story is …" wording: Polish **E6-68**. |
| E5-60 header read "56 equals what number groups of 7" | Minor | **Fixed** | Header and work line both carry `data-tts-say="56 equals how many groups of 7?"`. Screen text unchanged. |
| E5-61 a–c missing-total story wording | Polish | **Fixed** | (a) "Ben shares some cookies equally onto 3 plates. Each plate gets 5. How many cookies does he share?" (b) "She shares them out. You know how many jars, and how many in each. Multiply." (plates: "on each"). (c) Caption "7 jars, 6 in each." with no question. |
| E5-62 "Altogether means in all." after the question | Polish | **Fixed** | "Altogether means in all. How many marbles are in the bags altogether?" The step ends on its question. |
| E5-63 a "Story B is the same equation" | Polish | **Fixed** | Story B is now asked on its own: "Story B: put 6 in each jar. How many jars?" The show-it and explain say "Story B has the same equation: 30 ÷ 6." The optional wrap-up change was not made ("Both stories are 30 ÷ 6."), see **E6-68**. Story B no longer names its total, see **E6-67**. |
| E5-63 b "That is 63 ÷ 9." | Polish | **Fixed** | "The number of groups is 63 ÷ 9." |
| E5-63 c Look here "take away 1 group" | Polish | **Fixed** | "Look here. Start with 10 groups. Then take away groups." |
| Out-of-lane: no equation pick in the Module Test | — | **Fixed** | Module Q2 is now Unit 1's "Which equation tells the story?" with "How many shells go in each jar?" after it. Its review line says "groups" for jars (Polish **E6-71**). |
| C5-01 (curriculum; English effect) "☐ groups" after a blank | — | **Fixed, but caused a new problem** | Right next to an empty blank it is now always "groups", as decided. But wherever the sentence is shown *filled in* (the Practice answer chip, the Test review), the 1 is now printed and still followed by "groups": "36 = 10 groups of 4 − 1 groups of 4 = 9 groups of 4". See **E6-64**. |
| C5-02 (curriculum) "cookies on 4 plates" | — | **Fixed, new wording to check** | No longer a copy. The question asks about 4 plates in a story that has 3; see **E6-65**. |
| C5-04 / C5-07 / C5-08 / C5-09 (curriculum) | — | **Read; fine** | "Square facts" (see Polish **E6-72**), "Find the missing number", the Check Q4 take-away box (see Polish **E6-70**), easy facts ending after step 1. |

**Summary:** 8 English items from round 5 plus the out-of-lane note: **Fixed 9, Not fixed 0, Fixed but caused a new problem 0.** Of the curriculum fixes, one (C5-01) **caused a new English problem** (E6-64).

---

## 1. Verdict

**Ready, with small fixes: 0 Blockers, 0 Major, 3 Minor, 7 Polish.** Every round-5 wording fix is in, and the new text (Story B, the 4-plates question, the take-away box, the tab names, the missing-total story) is short, plain and in the student's own story words. Nothing would make a student who knows the math get a question wrong. The biggest leftover is a side effect of the "always ☐ groups" decision: once a groups sentence is filled in, the green answer chip and the Test review print "**1 groups** of 4" (about a third of three Practice kinds, and 84% of Unit 3 Test sittings in the review). It is after the answer, so it costs no points, but it is printed English a weak reader should not see (E6-64).

## 2. Scorecard

Length is the share of sentences over the grade-3 limit (15 words): 0% in the script for every part. Only the groups sentence (Mr. Lee's form) and two wrap-up lists go over in the generated lines, as in rounds 4 and 5.

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | — | Strong | Strong |
| U1 What Division Means | Strong (0%) | Strong | Strong | OK ("4 plates" in a 3-plate story, E6-65; Story B has no total, E6-67) | Strong | OK |
| U2 Division and Missing Numbers | Strong (0%) | Strong ("The story is 42 ÷ 7 = 6", E6-68) | Strong ("jar"/"group" mix in one step, E6-69) | Strong | Strong | OK |
| U3 Division Facts | OK (groups sentence, Mr. Lee's form) | **OK** ("1 groups" in the answer chip, E6-64) | OK ("Square facts", E6-72) | — | Strong ("56 equals how many groups of 7?") | OK |
| U3 Test | OK | **Weak** ("1 groups" in the review, 84.7% of sittings) | Strong | — | Strong | OK |
| U4 Two-Step Word Problems | Strong (0%) | Strong | Strong ("altogether" taught first) | Strong | Strong | Strong |
| Module Test | Strong (0%) | OK ("1 groups" in the review, 83.4%) | Strong | OK (one name in two roles, E6-66) | Strong | Strong |

---

## 3. All findings

IDs continue after round 5 (the last was E5-63).

### Unit 3: Division Facts (and its Test, Module Test)

**E6-64 · Minor · A filled-in groups sentence prints "1 groups of 4"** *(new; caused by the C5-01 fix)*
- **Where:**
  - Practice answer chip: `shared/engine/StepProblem.tsx:616–619` shows `answerText(step)` for a done step. For a `fillIn` sentence that is the frame with the answers put in (`StepProblem.tsx:70–75`), and the frame now always has " groups of " after the count-on / take-away blank (`dwLogic.ts:184–187`, `groupsFrame`). The explain line right under it (`pt.show`) says "1 group", so the two lines disagree on one screen.
  - Test review: the Unit 3 Test explain is `frameText(framed.frame, true)` (`FactFluencyTest.tsx:34`; `dwKit.tsx:167`), shown in the end-of-test review (`shared/engine/UnitTest.tsx:294–295`). The "Correct answer:" line uses the same `answerText`.
  - App: Division Facts → Practice → "5 groups and more" / "Think in tens" / "Square facts" → solve the groups sentence; Division Facts → Unit Test (or Module Test) → finish → review.
  - How often: in Practice, **34.0%** of "5 groups and more", **39.2%** of "Think in tens" and **32.8%** of "Square facts" draws. In the review, **84.7% of Unit 3 Test sittings** and **83.4% of Module Test sittings** (5,000 each).
- **Text:**
  - Chip: "48 = 5 groups of 8 + **1 groups** of 8 = 6 groups of 8", then the explain "Count on by 8s: 48. That is 1 more group. 48 = 5 groups of 8 + 1 group of 8 = 6 groups of 8. So 48 ÷ 8 = 6."
  - Test review: "36 = 10 groups of 4 − **1 groups** of 4 = 9 groups of 4. 36 ÷ 4 = 9."
- **Breaks:** checklist §3 "Generated plurals" (grammar wins wherever the 1 is printed; "1 group" only after a printed 1, the round-5 decision's own rule); `grade-2.md` (read-alone review text); checklist "Captions at 1 and halfway".
- **Rewrite:** keep "☐ groups" next to an *empty* blank (the decision). When the sentence is written out *filled in*, use the filled number's grammar:
  - `frameText(segs, true)`: when a filled blank is 1 and the next text starts with " groups", write " group". → "36 = 10 groups of 4 − 1 group of 4 = 9 groups of 4. 36 ÷ 4 = 9."
  - The answer chip and "Correct answer:": give the sentence step a written answer (for example an optional `answerLabel` on `SentenceStep`, used by `answerText`, the way `ratio` steps already have one), and have `fillIn` pass the same singular-fixed text. "Your answer:" in the review can stay as the student typed it.
  - Re-run: no "1 groups" in any chip, explain or review line.

**E6-70 · Polish · Check Q4's take-away box: passive "are taken away", and one reason names box 3's answer** *(new, from C5-08)*
- **Where:** `FactFluency.tsx:291–296` (Check Q4, box 2 "36 = 10 groups of 4 − ☐ groups of 4", reasons). App: Division Facts → Explore → Check → Q4 → after "10 × 4", type a wrong number.
- **Text:** "9 groups are left. How many groups are taken away?" / "4 is in each group. How many groups are taken away?" / "That is all 10 groups. How many are taken away?"
  - "are taken away" is passive (`grade-3.md` → Grammar: not yet / keep rare). Practice says it actively: "Take away groups of 6 from 60 to get 48."
  - "9 groups are left." tells the student that 9 is box 3's answer (checklist "Why lines stop before the answer"; round 4's E4-42 rule "a reason never confirms a later box's answer"). The student did type 9, so this is small.
- **Rewrite:**
  - 9: "That is the groups left. How many groups do you take away? Count back from 40 to 36." (or, to say nothing about box 3: "Count the jumps back from 40 to 36. How many groups do you take away?")
  - 4: "4 is in each group. How many groups do you take away?"
  - 10: "That is all 10 groups. How many do you take away?"

**E6-72 · Polish · The tab title "Square facts" uses a word the lab never teaches** *(new, from C5-04)*
- **Where:** `FactFluency.tsx:376–377` (Practice tab). The Watch never names a square, and the MG7 Quadrilaterals lab uses "square" for a shape.
- **Text:** "Square facts". The old "(7 groups of 7)" showed what it meant but gave an answer away.
- **Breaks:** checklist §3 "Untaught words" (titles too); traps §1 (a shape word with a new math meaning). A student does not need the word to answer, so this is Polish.
- **Rewrite:** "Square facts (like 5 × 5)" (5 is never drawn), or "Same-number facts". If "square facts" stays, add one line to the first square draw's hint or Key Idea: "6 groups of 6 is a square fact: the two numbers are the same."

### Unit 1: What Division Means

**E6-65 · Minor · "How many cookies are on 4 plates?" in a story with 3 plates** *(new, from C5-02)*
- **Where:** `WhatDivisionMeans.tsx:118–128` (Check Q2, part 3). App: What Division Means → Explore → Check → Q2 → after "3 plates" and "Is 3 the number of cookies on each plate?".
- **Text:** The story says "18 cookies. Put 6 on each plate." The picture has 3 plates. Then: "How many cookies are on 4 plates?" There is no 4th plate and no 6 more cookies, so a literal reader can say "18" (all the cookies) or stop. The reason for 6, "That is 1 plate. Count 4 plates.", asks the student to count plates that are not there.
- **Breaks:** checklist §3 "Text vs. picture" (a sentence must be true of what is on screen); traps §1 (the question changes the story without saying so); checklist "Switches" (name the new situation).
- **Rewrite:** say that this is a new plate: "Now there are 4 plates, with 6 on each. How many cookies?" (11 words; spoken the same). Reason for 6: "That is 1 plate. Add 6 for each of the 4 plates." Keep the nudge ("Each plate has 6. 6, 12, 18, then one more 6."), the 18 reason ("That is all 3 plates. Add one more plate.") and the show-it.

**E6-67 · Polish · Story B no longer says how many things there are** *(new, from C5-03)*
- **Where:** `WhatDivisionMeans.tsx:483–489` (Practice "Two stories", step 3).
- **Text:** "Story B: put 6 in each jar. How many jars?" The total (30 shells) is only in the problem's first line ("Two stories. Both have 30 shells."), two steps up. The Check says it in Story B itself ("Story B: 15 stickers. Put 3 in each bag. How many bags?"), and so does the Unit 1 Test ("Story B: put 15 stickers in bags, 3 in each bag.").
- **Breaks:** `english-learners.md` (the same words every time); `grade-3.md` → Word problems (a story gives what it needs).
- **Rewrite:** "Story B: 30 shells. Put 6 in each jar. How many jars?" This still does not print the equation (C5-03's point).

**E6-68 · Polish · "The story is 42 ÷ 7 = 6." and "Both stories are 30 ÷ 6."** *(new, from E5-59; the wrap-up is the round-5 leftover)*
- **Where:** `UnknownFactor.tsx:615–616` (missing-total story draws, step 1 explain; this was my own round-5 rewrite); `WhatDivisionMeans.tsx:515` ("Two stories" wrap-up).
- **Text / spoken:** "7 times 6 equals 42. The story is 42 divided by 7 equals 6." / "Both stories are 30 divided by 6." A story is not an equation; it *has* one. Step 3 of "Two stories" now says it the right way ("Story B has the same equation: 30 ÷ 6."), so the wrap-up disagrees with it on the same screen.
- **Breaks:** checklist "Equations in sentences" (keep the equation out of the subject / "is" slot).
- **Rewrite:** "7 × 6 = 42. The story's equation is 42 ÷ 7 = 6." / "Both stories have the equation 30 ÷ 6."

**E6-71 · Polish · The equation pick's review line says "groups" where the story says "jars"** *(Module Test new, from the out-of-lane fix)*
- **Where:** `WhatDivisionMeansTest.tsx:79` (`whichTellsQuestion`, the explain), shown in the Unit 1 Test review and now the Module Test review (Q2).
- **Text:** Story "Ana shares 24 shells equally into 4 jars." → review "24 shared into 4 groups: 24 ÷ 4 = ☐." Practice's explain for the same pick uses the story's word ("Yes! It shares 24 into 4 jars.").
- **Breaks:** checklist "Story pools carry their preposition" / "use the pool's words in every template".
- **Rewrite:** `${N} shared ${into(th.prep)} ${G} ${th.boxes}: ${N} ÷ ${G} = ☐.` → "24 shared into 4 jars: 24 ÷ 4 = ☐."

### Unit 2: Division and Missing Numbers

**E6-69 · Polish · The missing-total story step 2 says "jar" in the hint but "group" in the Show me and reasons** *(new, from E5-59)*
- **Where:** `UnknownFactor.tsx:627–634` (step 2 of story draws: Show me and `diagnose`).
- **Text:** Hint "One more in each jar. Multiply: 7 jars of 7." Show me "1 more in each group: 7, 14, … 49. 7 × 7 = 49." Reasons "That is 7 groups of 6. Now each group has 7." / "7 is in each group. How many in all?"
- **Breaks:** `english-learners.md` (one word for one thing in a problem); checklist "Story pools" (the pool's word in hints *and* wrong-answer lines).
- **Rewrite (story draws only; bare draws keep "group"):** Show me "1 more in each jar: 7, 14, … 49. 7 × 7 = 49." Reasons "That is 7 jars of 6. Now each jar has 7." / "7 is in each jar. How many in all?" (plates: "on each plate").

**E6-73 · Polish · The picture caption prints "The ? is 42."** *(not new; first noticed this round)*
- **Where:** `dwScenes.tsx:1109–1113` (`totalScene`, the `total` frame: Watch "? ÷ 3 = 5" and every "Find the missing number" draw after step 1 or its Show me).
- **Text:** On screen "42 in all. The [?] is 42." It is already spoken "42 in all. The missing number is 42." A reader alone sees the "?" box used as a noun (round 4's E4-47 fixed this in the step text).
- **Rewrite:** print what is spoken: "42 in all. The missing number is 42."

### Across units (Module Test)

**E6-66 · Minor · The same name is a "checker" and a story person in one Module Test** *(not new; first noticed this round)*
- **Where:** checker items draw from the story `NAMES` pool (`dwLogic.ts:53`): `UnknownFactorTest.tsx:59` ("Ella says 15 ÷ 5 = 4. Is she right?"), `FactFluencyTest.tsx:97`, and Practice `UnknownFactor.tsx:396`, `FactFluency.tsx:501`. Fixed checkers in the Checks: "Sam says 28 ÷ 7 = 5" (`UnknownFactor.tsx:170`), "Ana says …" (`FactFluency.tsx:237`). Ana and Sam are also story people.
- **How often:** in **80.7% of Module Test sittings** (3,000), one name is both someone who "says" a fact and someone in a story ("Max says 18 ÷ 9 = 2. Is he right?" … "Max has 4 boxes of 6 pencils."). Unit Tests: 0% (each has only one kind).
- **Breaks:** checklist "One name, one role" (E8-04, all grades: a named checker keeps that name for one role in the whole lab; story people use other names).
- **Rewrite:** one checker name for every "says … Is she right?" item in the lab (Checks, Practice, Tests). Mr. Lee's own example uses Ella ("Ella says 14 ÷ 2 = 7"), so: take Ella out of `NAMES`, and use "Ella says … Is she right?" everywhere a claim is made (including the Check's "Sam says" and "Ana says").

---

## 4. What's working well

- **The new Unit 3 Check box** reads just like Q1: "36 = 10 groups of 4 − ☐ groups of 4", with "Count back by 4s from 40 to 36. Count the jumps." It is spoken "36 equals 10 groups of 4 minus blank groups of 4", one clear piece at a time.
- **The groups header** is heard as a real question: "56 equals how many groups of 7?"
- **Tests are now fair:** no Test groups sentence can be filled in two true ways, and the prompt's "Start from a fact you know" now points at a printed 5 or 10.
- **The missing-total story** is a clean grade-3 product-unknown story in 3 short sentences, one tense, "equally", the noun in the question. Its caption no longer asks a second question.
- **"Altogether means in all."** now comes first; the step ends on its question.
- **"Find the missing number"** is a neutral, plain tab title, and the decision words stay in the help.
- **Generated grammar:** 37,797 lines. No "1 groups" next to a blank's answer that was decided otherwise, no a/an slip, no doubled word, no "the box", no "?" used as a noun in text (apart from E6-64 and E6-73 above). Pronouns match names in every draw.

## 5. Out of my lane (for the curriculum checker)

- **"Two stories" step 4** asks "In Story B, what does 5 count?" while step 3's prompt ("How many jars?") and explain ("Story B: 5 jars.") are still on screen above it. It is a look-back question, so this may be on purpose; if not, the explain could drop the noun ("Yes! 5.").
- **Square facts 81 ÷ 9** is the only "Think in tens" square, so its take-away is always 1 (already noted by the fixer).

## 6. Guideline gaps and the "☐ groups" question (proposals; I did not edit the files)

1. **The round-5 question ("a word right after a blank never depends on its answer"):** I support it for grades 3 and up. In a groups sentence the student reads the sentence to decide what to type, so "☐ group of 4" gives the answer away, while "1 groups" inside a box being typed is short-lived. Two riders:
   - **When the sentence is shown filled in** (answer chip, Show me, explain, Test review), use the grammar of the number that is now printed: "1 group of 4". (E6-64; MG7 Division round 6.)
   - **K–2 keep "grammar wins"** (the 2026-11-18 decision), because early readers decode each word as written. Proposed text for `checklist.md` → "Generated plurals": "Exception (grades 3+; MG7 Division rounds 5–6, 2026-12-09): a word right after an empty blank never depends on its answer ('☐ groups of 4', even when the answer is 1). Once the sentence is written filled in (answer chip, explain, Show me, Test review), it uses the printed number's grammar ('1 group of 4')."
2. **`checklist.md` → "Equations in sentences":** add "A story is not an equation: 'The story's equation is 42 ÷ 7 = 6.', 'Both stories have the equation 30 ÷ 6.' (MG7 Division round 6; all grades.)"
3. **`checklist.md` → "One name, one role":** add "Draw checker names from their own one-name list, never from the story pool; check a Module Test sitting, not one unit. (MG7 Division round 6: 81% of sittings.)"
4. **`checklist.md` → "Text vs. picture":** add "A 'what if' question about more things than the picture has says it is new: 'Now there are 4 plates, with 6 on each.', not 'How many are on 4 plates?' over 3 plates. (MG7 Division round 6; grades 2–5.)"
5. Round 4 and 5 proposals are still waiting for Stage 6; I did not repeat them.

## 7. What I could not check

- **The screens on a real iPad**, including where the groups sentence and the answer chip break lines. I took no screenshots this round.
- **Real speech.** All readings come from `speakableText()` and the `data-tts-say` attributes, not from listening.
- **Watch captions played in order** and how long each takes to speak (read from code).
- **Real students.**
