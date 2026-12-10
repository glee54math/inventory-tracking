# MG7 Division & Word Problems: English check, round 5 (re-review of the round 4 fixes)

- **Lab:** MG7 Division & Word Problems (`MG7/MG7_DivisionAndWordProblemsLab.tsx`, `MG7/DivisionAndWordProblemsLab/`). 4 units: 1 What Division Means, 2 Division and Missing Numbers, 3 Division Facts, 4 Two-Step Word Problems.
- **Round:** 5 (re-review). **Date:** 2026-12-09. **Reviewer:** math-lab-english-checker.
- **Grade assessed:** 3rd (iPad, read-aloud on). Text a student reads alone (Tests, words-first Practice draws) is also held to the **2nd-grade** file.
- **Mr. Lee's 2026-12-09 decisions** (`round-4-context.md`) are taken as given. Nothing below undoes one. Estimation (3.OA.8) is a known gap and is not flagged.
- **Read for this round:** `round-4-context.md`, `round-4-merged.md`, `round-4-fixes.md`, my `round-4-english.md`, `grade-3.md`, `grade-2.md`, `checklist.md`, and this lab's `vocabulary.md`. I did not read any round-5 curriculum report.
- **How:**
  - **Script:** `node scripts/english-check.cjs --grade 3` on the shell and lab folder found 415 strings, **0% over 15 words** in every kind, and 29 flags. I read all 29. They are "whole story", "N are" where N is never 1, "altogether" / "in all", the "If the total is missing" Key Idea line, and the "(7 groups of 7)" tab. All are fine in context.
  - **Brute force:** I bundled the real units with esbuild and ran every Practice kind 600 times, every unit Test 300 times and the Module Test 300 times. I collected every story, prompt, frame, choice, hint, Show me, explain, wrap-up and wrong-answer reason (each `diagnose` was tried with 0–100). That gave **37,378 distinct lines**. I ran each through `speakableText()` and searched them for:
    - "1 groups/rows/bags…", doubled words, a/an slips and "the box";
    - "?" used as a noun;
    - he/she that doesn't match the name (0 found).
  - **Read-aloud:** I called `speakableText()` on 40 new lines: the groups header, "Now this one", the sign row, "Story A", "Altogether means in all", and the new reasons and hints. I read `SignPick.tsx` and `shared/tts/reading.ts` to work out what the one-line equation row says.
  - **Open sentences:** I measured how often a Test's groups sentence can be filled in more than one true way (5,000 sittings of the Unit 3 Test and of the Module Test).
  - **By hand:** I read every changed Check, Watch caption, Look here, Key Idea, Test file, the shell and `vocabulary.md`.

---

## 0. Status of last round's English fixes

| ID | Sev. | Status | Notes |
|---|---|---|---|
| E4-41 rows ↔ groups | Minor | **Fixed** | The Watch says "Rows of 7. Each row is a group of 7." The Key Idea, show-its, Look here lines, tabs ("5 groups and more", "Square facts (7 groups of 7)") and reasons say "groups". "Rows" stays only where a step is really about rows ("One more row", "The other way … in 8 rows"). |
| E4-42 "fact you know" reasons | Minor | **Fixed** | "That is not 5 × 7. Skip count by 7s, 5 times." / "36 is the total. Find 10 × 4 first: 10 groups of 4." This is the same in Practice (`knownWhy`), Check Q1 and Check Q4. |
| E4-43 "☐ groups" when the answer is 1 | Minor | **Fixed** | `FactFluency.tsx:148`. Over 37,378 lines, no "1 groups". |
| E4-44 Test prompt named a blank's answer | Minor | **Fixed, but caused a new problem** | The prompt is now "Find 56 ÷ 7. Start from a fact you know. Fill in the blanks." With "5 groups" gone from the prompt, a sentence whose first number is a blank can be filled in several true ways. See **E5-58**. My round-4 rewrite caused this. |
| E4-45 "the groups after 5" / "48: 1 more group." | Polish | **Fixed** | "2 is the number of groups after 5. Add the 5 groups."; "Count on by 8s: 48. That is 1 more group." |
| E4-46 "Is ☐ the number of groups?" | Minor | **Fixed** | "35 = ☐ × 7. Is the blank the number of groups?" is fixed in Practice and the Test. |
| E4-47 "The ? is 4" | Minor | **Fixed** | "4 groups of 6. The missing number is 4: …" / "4 × ? means 4 groups." The "?" is read "what number" and is never used as a noun. |
| E4-48 a–c small Unit 2 lines | Polish | **Fixed** | Tab "How many groups?"; "Now find it: 28 ÷ 7 = ☐"; "times fact" in the Key Idea. |
| E4-49 reason and hint repeat | Minor | **Fixed** | Reason: "24 is not in the story. Use the numbers from the story: 6 × 4." Hint: "6 bags of 4 is 6 × 4. Keep 6 × 4 in the equation. Then take away 9." Check Q4 is the same. |
| E4-50 a story number equals the hint's number | Minor | **Fixed** | `dwLogic.ts:314, 344` (c ≠ T, c ≠ S). The "worked" reason fires only from the first number box. |
| E4-51 sign picker read as a 22-word run | Minor | **Fixed** | An empty row now reads "blank sign, blank sign, blank equals kay". After the hint fills in "6 ×", it reads "6 times blank sign, blank equals en". Each part is short and clear. (There is no comma after "blank", so it is said "blank sign". That still makes sense: an empty sign spot.) |
| E4-52 "altogether" not taught | Minor | **Fixed** | Check Q1: "… altogether? Altogether means in all." The definition comes after the question (Polish **E5-62**). |
| E4-53 a–b prepositions, "share … by" | Polish | **Fixed** | "she takes 3 off: − 3" / "puts 4 more on: + 4"; "5 friends share the 10." |
| E4-54 a–c | Polish | **Fixed** | "Which sign goes in the blank?"; "the number you need to find"; "Call it n." starts line 2 in every Test item. |
| E4-55 a–b | Polish | **Fixed** | The Test asks "Which equation tells the story?". The explain is "Yes! It shares 24 into 4 jars." / "Yes!". |
| E4-56 `vocabulary.md` | Minor | **Fixed** | It now covers 4 units, with the merged Unit 2 rows, no estimation rows, and the new rows (altogether, sign, Fill in the blanks, Use the numbers from the story). |
| E4-57 home text order | Polish | **Fixed** | "… Think of a times fact to divide, and find the missing number. Learn the division facts. Then solve two-step stories." |
| Out-of-lane §5 a (÷ above the × step) | — | **Fixed** | The header is "56 = ? groups of 7". How it is spoken is **E5-60**. |
| Out-of-lane §5 b (swapped "7 groups of 3") | — | **Fixed** | "Each group has 7. Write 3 groups of 7." |
| Out-of-lane (Unit 1 Test never picks first) | — | **Fixed** | `whichTellsQuestion` matches Practice. |

**Summary:** 17 English items from round 4 (plus 3 out-of-lane notes). **Fixed:** 16. **Fixed, but caused a new problem:** 1 (E4-44 → E5-58). **Not fixed:** 0. All 3 out-of-lane notes were fixed.

---

## 1. Verdict

**Not quite ready: 0 Blockers, 1 Major, 2 Minor, 3 Polish.** The round-4 wording fixes are in, and the new text is short and plain. No sentence is over 15 words except Mr. Lee's groups sentence (16 spoken words). No grammar slips turned up in 37,378 generated lines. The one Major is in the Division Facts Tests (Unit Test and Module Test). The prompt no longer says "5 groups", so when the first number of "56 = ☐ groups of 7 + ☐ groups of 7 = ☐ groups of 7" is a blank, there are several true answers ("6 groups + 2 groups"). The Test still marks those wrong. This happens in about 37% of Unit 3 Test sittings and 39% of Module Test sittings (E5-58).

## 2. Scorecard

Length is the share of sentences over the grade-3 limit (15 words): 0% in the script for every part. In the generated lines, only the groups sentence (16 spoken words, Mr. Lee's form) and two wrap-up lists ("One picture, four facts: …", "One more row of 7 adds 1: …") go over. These are the same as in round 4.

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | — | Strong | Strong |
| U1 What Division Means | Strong (0%) | Strong ("Story B is the same equation", E5-63 a) | Strong | Strong (the equation pick first; the Test matches) | Strong | OK (Make groups is 4 steps now) |
| U2 Division and Missing Numbers | Strong (0%) | Strong | Strong | OK (the missing-total story, then a bare "Now this one", E5-59) | Strong ("the blank", "the missing number") | OK |
| U3 Division Facts | OK (groups sentence 16 words, Mr. Lee's form) | Strong | Strong (rows ↔ groups linked) | — | OK ("56 equals what number groups of 7", E5-60) | OK |
| U3 Test | OK | **Weak** (open sentence, E5-58) | Strong | — | Strong | OK |
| U4 Two-Step Word Problems | Strong (0%) | Strong | Strong ("altogether" taught) | Strong (grade-3 types, time order, question last, letter named first) | Strong (sign row is short now) | Strong (one reason + one hint after a miss) |
| Module Test | Strong (0%) | **Weak** (E5-58 reaches Q15–Q17, Q19) | Strong | Strong | Strong | Strong |

---

## 3. All findings

IDs continue after round 4 (the last was E4-57).

### Unit 3: Division Facts (and its Test, Module Test)

**E5-58 · Major · A Test groups sentence can have more than one true answer, and only one is accepted** *(new; caused by the E4-44 fix)*
- **Where:**
  - `FactFluencyTest.tsx:32` (`strategyQuestion`, framed kinds): the prompt is "Find N ÷ C. Start from a fact you know. Fill in the blanks."
  - `dwLogic.ts:179` (`groupsFrame`): the third blank is drawn from slots 0, 1 or 3, so the first number (the 5 or the 10) is a blank in 1 of 3 draws. Grading is fixed per box (`dwKit.tsx:145`, `fillIn`).
  - App: MG7 → Division & Word Problems → Division Facts → Unit Test, Q4 (5 groups and more), Q5 (square facts 36–81), Q6 (think in tens, 8 groups). Module Test Q15, Q16, Q17. The hard Q9 is not affected (`fixed: [2, 3]`, so the 5 is printed).
  - How often (5,000 sittings each): a sentence with the first number blank **and** a count-on or take-away of 2 or more is in **37% of Unit 3 Test sittings** and **39% of Module Test sittings** (12–13% of all groups sentences). When the count-on is 1, the singular "☐ group" leaves only one answer, so those draws are fine.
- **Text (seen alone, Test, no picture):**
  - "Find 56 ÷ 7. Start from a fact you know. Fill in the blanks." over "56 = ☐ groups of 7 + ☐ groups of 7 = ☐ groups of 7". The only accepted answer is 5, 3, 8. "6 groups of 7 + 2 groups of 7 = 8 groups of 7" is true and is marked wrong. "4 + 4" is also true and also marked wrong.
  - "Find 48 ÷ 6. Start from a fact you know. Fill in the blanks." over "48 = ☐ groups of 6 − ☐ groups of 6 = ☐ groups of 6". Here 10, 2, 8 is accepted, but 12, 4, 8 and 11, 3, 8 are true too.
  - In round 4 the prompt said "Start from 5 groups of 7", which settled it but gave away a blank. Practice is fine: step 1 asks 5 × 7, and step 2 says "Count on by 7s from 35 to 56". The Check is fine: the 5 is printed.
- **Breaks:** checklist §6 Blocker/Major definition (a student who knows the math gets it wrong). Checklist "Giveaways" (the fix for a giveaway must not open the question). `grade-3.md` → Word problems ("asks for one thing").
- **Rewrite (needs the lead's call between A and B; A is my recommendation):**
  - **A (recommended):** In the Tests, the third blank comes from the C slots only (1 or 3), never slot 0. Pass `fixed` from `strategyQuestion`, e.g. `[2, 4, pick([1, 3])]` for the open set. Then the start is printed ("56 = 5 groups of ☐ + ☐ groups of 7 = ☐ groups of 7"). The prompt can stay "Find 56 ÷ 7. Fill in the blanks." ("Start from a fact you know" now points at the printed 5.) This is a Test-only change to C4-04's random blank. Practice and the Check keep slot 0 as a possible blank, because step 1 settles it there.
  - **B:** Keep the blanks and grade the sentence as a whole. Accept any filling where the first two group counts add (or take away) to the last, every "of" number is C, and the last is R. This is a shared-engine change and needs a curriculum yes, because Mr. Lee's goal is the 5 and 10 facts.
  - Not recommended: putting "Start from 5 groups" back. That is the round-4 giveaway.

**E5-60 · Minor · The new header "56 = ? groups of 7" is spoken "56 equals what number groups of 7"** *(new, from the round-4 header fix)*
- **Where:** Practice story header `FactFluency.tsx:447–450` (framed kinds: "5 groups and more", "Think in tens", framed squares; every draw). The picture's work line `dwScenes.tsx:787–790` has the same words. `<Q />` is read "what number" (`dwWords.tsx:18`).
  - App: Division Facts → Practice → "5 groups and more" → speaker on the story (or auto-read).
- **Text / spoken:** "56 = ? groups of 7" → "56 equals what number groups of 7". "What number groups" is not English. For "? ÷ 3 = 5" the same voice is fine ("what number divided by 3"), because there the "?" stands alone as a number.
- **Breaks:** traps §8 (how a symbol sounds in its sentence); checklist "How it sounds"; my round-4 gap proposal 4 ("?" spoken "what number" is never a noun or adjective).
- **Rewrite:** give the header (and the work line, if it is read) one spoken version: `data-tts-say={\`${N} equals how many groups of ${C}?\`}`. Keep "56 = ? groups of 7" on screen. Spoken: "56 equals how many groups of 7?"

**E5-63 b · Polish · "That is 63 ÷ 9." under the last groups box (Check Q1, part 3)** *(not new; first noticed this round)*
- **Where:** `FactFluency.tsx:163` (Check Q1, second follow-up, line 2).
- **Text:** "63 = 5 groups of 9 + 2 groups of 9 = ☐ groups of 9" / "That is 63 ÷ 9." "That" could mean the whole sentence or the blank.
- **Rewrite:** "The number of groups is 63 ÷ 9."

**E5-63 c · Polish · Check Q4's Look here says "take away 1 group" on an 8-groups re-check** *(new, from C4-05)*
- **Where:** `FactFluency.tsx:34` (`LOOK.ten.say`), heard after a miss on Check Q4 parts 1–2. Re-checks now draw 8 groups about half the time ("48 = 10 groups of 6 − 2 groups of 6 = ☐ groups of 6").
- **Text:** "Look here. 10 groups take away 1 group." The student's sentence takes away 2. The Look here opens the 27 ÷ 3 Watch, which takes away 1, so it is true of the Watch but not of the question.
- **Rewrite:** "Look here. Start with 10 groups. Then take away groups." (This uses the Key Idea's words.)

### Unit 2: Division and Missing Numbers

**E5-59 · Minor · After the new missing-total story, "Now this one: ☐ ÷ 7 = 7" points back to an equation the student never saw** *(new, from C4-02 + C4-10)*
- **Where:** `UnknownFactor.tsx:606–622` (`missingTotalProblem`, story draws, step 2).
  - App: Division and Missing Numbers → Practice → "The total is missing". Half the draws are the story. Half of those are words-first, with no picture until help (`StepCheck.tsx:118`). So about 1 in 4 draws of this kind has no equation on screen.
- **Text (words-first story draw):**
  - Story: "Ana shares some shells equally into 7 jars. Each jar gets 6."
  - Step 1: "How many shells does she share?" (42), explain "7 × 6 = 42."
  - Step 2: "Now this one: ☐ ÷ 7 = 7".
  - "This one" asks the student to compare with a "☐ ÷ 7 = 6" that was never written. The hint "One more in each group" says "group" where the story said "jar".
- **Breaks:** checklist "Lead-ins name only what is on screen … check words-first draws"; checklist "Switches" (the problem moves from a story to a bare equation without saying so).
- **Rewrite:** In story draws, the step-1 explain writes the story's equation: "Yes! 7 × 6 = 42. The story is 42 ÷ 7 = 6." Then the existing "Now this one: ☐ ÷ 7 = 7" follows it. This gives no later answer. The hint in story draws: "One more in each jar. Multiply: 7 jars of 7."

**E5-61 · Polish · Small wording in the missing-total story** *(new, from C4-02)*
- **a.** The Watch caption mixes tenses and leaves out "equally": "Ben shares some cookies onto 3 plates. Each plate gets 5. How many did he share?" (`UnknownFactor.tsx:98`). Practice and the Module Test say "shares some … equally … How many … does she share?" → "Ben shares some cookies equally onto 3 plates. Each plate gets 5. How many cookies does he share?"
- **b.** The hint "She shares them out. You know the jars and how many in each. Multiply." (`:608`) says "the jars" for "the number of jars" (checklist "Number words: say what a number counts"). → "She shares them out. You know how many jars, and how many in each. Multiply."
- **c.** The picture caption in story draws asks "How many shells in all?" (`:603`), and the step asks "How many shells does she share?". These are two questions for one blank on one screen. → caption "7 jars, 6 in each." (drop the question; the step asks it).

### Unit 4: Two-Step Word Problems

**E5-62 · Polish · "Altogether means in all." comes after the question** *(new, from E4-52)*
- **Where:** `TwoStepWordProblems.tsx:101` (Check Q1, first follow-up).
- **Text / spoken:** "How many marbles are in the bags altogether? Altogether means in all." The voice ends on a statement, after the question. A student who answers when the question ends misses the definition.
- **Breaks:** `grade-3.md` → Word problems ("question last"); checklist "Retry reasons" (a step ends on its question).
- **Rewrite:** "Altogether means in all. How many marbles are in the bags altogether?"

### Unit 1: What Division Means

**E5-63 a · Polish · "Story B is the same equation"** *(new, from C4-08)*
- **Where:** `WhatDivisionMeans.tsx:482` ("Two stories", step 3).
- **Text:** "Story B: put 3 in each bag. Story B is the same equation: 15 ÷ 3 = ☐. How many bags?" A story is not an equation. It *has* one.
- **Rewrite:** "Story B: put 3 in each bag. It has the same equation: 15 ÷ 3 = ☐. How many bags?" (The wrap-up "Both stories are 15 ÷ 3" can become "Both stories have the equation 15 ÷ 3.")

---

## 4. What's working well

- **The equation row now reads in short parts:** "blank sign, blank sign, blank equals kay". After the hint it reads "6 times blank sign, blank equals en". A picked sign reads as its word.
- **Unit 3's words match its picture.** The one link line ("Rows of 7. Each row is a group of 7.") comes before every "groups" sentence. Help, tabs and Key Idea all say "groups".
- **"Fact you know" reasons** say what the box asks ("That is not 5 × 7.") and never confirm a later answer.
- **"Think in tens" with 8 groups** reads cleanly: "Now use it. Take away groups of 6 from 60 to get 48. Fill in the blanks." The show is "48 = 10 groups of 6 − 2 groups of 6 = 8 groups of 6." "Group" and "groups" follow the number everywhere.
- **The Unit 1 Test now asks what Practice asks:** "Ana shares 24 shells equally into 4 jars." / "Which equation tells the story?", then "How many shells go in each jar?".
- **The missing-total story** is a clean grade-3 equal-groups, product-unknown story. It has 3 short sentences, active voice and the question last. The pronoun matches the name in all draws (0 mismatches).
- **Two-Step help after one miss** is one reason and one hint, in the prompt's own words ("Use the numbers from the story", "Keep 6 × 4 in the equation"). No hint names step 1's answer early.
- **Generated grammar:** 37,378 lines with no "1 groups", no a/an slip, no doubled word, no "the box", and no "?" used as a noun in text.

## 5. Out of my lane (for the curriculum checker)

- **The Module Test has no "Which equation tells the story?" item.** Unit 1's Test has it (`whichTellsQuestion`), but `ModuleTest.tsx` doesn't import it, so the Module Test never checks the step Mr. Lee put first in Unit 1 (decision 1).
- **E5-58 is also a learning question:** whether Mr. Lee wants other true splits (6 + 2) accepted, or the start (5 or 10) fixed, in the Tests.
- **Easy facts ÷ 1:** "Check it: 8 × 1 = ☐" still copies the 8 from the problem (noted by the fixer, `FactFluency.tsx:430–433`).

## 6. Guideline gaps (proposals; I did not edit the files)

1. **`checklist.md` → Giveaways** (after "A prompt that names the thing it asks about"): "When a fix takes a printed cue out of a fill-in sentence, check that the sentence still has only one true filling. '56 = ☐ groups of 7 + ☐ groups of 7 = ☐ groups of 7' with no start given also takes 6 + 2 and 4 + 4. Print the start, or accept every true filling. (MG7 Division round 5, 2026-12-09; all grades.)"
2. **`math-language-traps.md` §8** ("?" is read "what number"): "Before a noun, a '?' needs its own spoken line: '56 = ? groups of 7' is said '56 equals how many groups of 7?', not 'what number groups'. (MG7 Division round 5; grades 2–5.)" (This goes with round 4's proposal 4.)
3. **`checklist.md` → "Lead-ins name only what is on screen"**: "'Now this one:' after a story needs the story's equation on screen first (write it in the step's explain line), including words-first draws with no picture. (MG7 Division round 5; all grades.)"
4. Round 4's proposals (§6, 1–5) are still waiting for Stage 6. I did not repeat them.

## 7. What I could not check

- **The screens on a real iPad.** That includes the one-line equation, the groups sentence line breaks and the folding sign picker. I took no screenshots. The fixer's Playwright run (30 of 30 sizes) covers layout, not reading.
- **Real speech.** The sign-row and header readings come from `reading.ts` and `speakableText()`, not from listening. Someone should still listen once on an iPad to "Story A" ("eigh"), "Call it s", and the empty sign row.
- **Watch captions played in order**, and how long each takes to speak. I read them from code.
- **Real students.**
