# MG7 Division & Word Problems: English check, round 3 (final re-review)

- **Lab:** MG7 Division & Word Problems (`MG7/MG7_DivisionAndWordProblemsLab.tsx`, `MG7/DivisionAndWordProblemsLab/`).
- **Round:** 3 (final; re-review of the round 2 fixes). **Date:** 2026-12-06. **Reviewer:** math-lab-english-checker. Mr. Lee is away: items that need a choice are marked **For the lead**.
- **Grade assessed:** 3rd (iPad, read-aloud on). Text a student reads alone (Tests, words-first Practice) is also held to the **2nd-grade** file.
- **Checked against:** `grade-3.md`, `grade-2.md`, `checklist.md`, `math-language-traps.md`, `english-learners.md`, Mr. Lee's saved rules (MEMORY.md), `round-2-merged.md` (lead's calls; X7–X9 skipped), `round-2-fixes.md`, my `round-2-english.md`, the round-2 screenshots (`screenshots/round-2/`), and this lab's `vocabulary.md`.
- **How:**
  - `node scripts/english-check.cjs --grade 3` on the shell + lab folder: 460 strings, **0 over 15 words** (0% in every kind), 23 flags. All 23 read; they are the same as round 2 and all fine ("whole story", "in all", "N are" where N is never 1, one if-first Key Idea, "Share them out").
  - A new scratch bundle of the current code ran every Practice bucket 400 times and every unit Test and the Module Test 200 times. This round it also captured **every picture caption and work line** (frames reached through `showMs`), not only prompts and help: **49,959 distinct lines**, 0 sentences over 15 words. Searched for "1 rows", "the box", bad letters, passives, "N is the plates", ÷ / × as words, a/an, doubled words, middle numbers (x5) in any "nearest ten" line: **none**. Then read one sample of every template.
  - `speakableText()` on 25 new or changed lines (☐ in a sign slot, the claim lines, ✓ / ✗ labels, the new follow-ups).
  - A 20,000-draw run of `drawAbout()` for the close / far wording.
  - Read by hand: every Check (Units 1–5), Watch caption and Look here line that changed, the U4 and U5 Test builders, `vocabulary.md`.

---

## 0. Status of last round's English fixes

| ID | Sev. | Status | Notes |
|---|---|---|---|
| E2-25 estimate explain answers the Yes / No | Major | **Fixed** | The explain is now only "About 20 are left." The Yes / No praise and show-it keep "38 is far from 20." The claim frame no longer says how the claim was made. |
| E2-26 "Which ten is closer?" for 35, 45 | Major | **Fixed** (option A) | `drawAbout` skips totals ending in 5. 0 middle numbers in about 2,000 Practice draws, every Test sitting and the Module Test. The given-away number never ends in 5 either (it is the nearest ten ± 1 to 4). |
| E2-27 hint branches that state the answer | Minor | **Fixed** | R = 5 now skip counts ("Skip count by 9s to 45."). The tenRows hint is "80 is 8 tens. How many rows of 8 make 8 tens?" |
| E2-28 story and step in one paragraph | Minor | **Fixed** (the four places named) | Seen on two lines in `r2_1180x820_u5_test_q1.png`. Three more prompts with the same shape were not on the list: E3-36. |
| E2-29 "She added, but he gave…" | Minor | **Fixed** | "32 + 6 = 38. Kim added. But Ben gave 6 away." |
| E2-30 "= 7 too" | Minor | **Fixed** | "Ana says 48 ÷ 6 = 7. Is she right?" |
| E2-31 `vocabulary.md` | Minor | **Fixed** | Headings match the unit titles, and the table rows are right. Two older lines at the top and bottom still contradict them: E3-40 f (Polish). |
| E2-32 U1 Check "There are 4 baskets." | Minor | **Fixed** | "Each basket gets 1. Count the baskets." |
| E2-33 "onto" for plates | Polish | **Fixed, but caused a new problem** | "onto" is used everywhere now. But the U1 Share hint now uses both words in one line: "shares 10 onto 5 plates. Which one shares into 5?" (E3-40 e). |
| E2-34 a–j small wording | Polish | **Fixed** (a, b, d–j); **c: Fixed, but caused a new problem** | c: the 1-more-row hint "40, then one more 8." now says the step's answer, "one" (E3-39; the wording was my own round-2 rewrite). j: the nudge and show-it are fixed. One more line in the same Check still says "by 3 friends" (E3-40 a). |

**Summary:** 10 English items from round 2. **Fixed 8**, **Not fixed 0**, **Fixed but caused a new problem 2** (E2-33, E2-34 c). Both new problems are Polish.

**Text from the curriculum fixes**, checked as well:
- C2-24 changed no text.
- C2-25 → E3-35.
- C2-26 → E3-37.
- C2-27 changed no text.
- C2-28 (dealing into rows): clean. "Give 1 to each row. One round uses 4." / "Again, 1 more in each row: 4, 8." / "All 12 are in the rows." The voice says only the new number after the first round.
- C2-29 "Check Ana's answer: 5 × 4." is clean.
- C2-30 "The other way: 36 ÷ 9 = ☐" is clean.
- C2-31 "Look here. 9 rows of 3. How many in each row?" is clean.
- C2-32 (new step order): reads well. "Find the nearest ten. 32 is about ☐" → "6 is about ☐" → "About how many are left? ☐" → "Kim says 38 are left. Is that about right?" → "How did Kim get 38?" → "Now the real answer: 32 − 6 = ☐".
- C2-33, C2-35 and C2-36 changed no text.

---

## 1. Verdict

**Ready, from the English side: 0 Blockers, 0 Majors.** Both round-2 Majors are fixed, and the fixes did not add a long sentence or a grammar slip: 0 problems in about 50,000 generated lines, now including every picture caption. What is left is 3 Minor and 3 Polish items. The biggest is that one Unit 3 type's title, "Start from 10 rows", gives the answer when the answer is 10 (about 1 in 3 of its draws).

## 2. Scorecard

Length = share of sentences over the grade-3 limit (15 words): 0% everywhere (script and generator run).

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | — | Strong | Strong |
| U1 What Division Means | Strong (0%) | Strong | Strong | Strong | Strong | Strong (a 2-row "in each row" Show me deals 10 rounds; see §5) |
| U2 Division and Missing Factors | Strong (0%) | Strong | Strong | — | Strong | Strong |
| U3 Division Facts | Strong (0%) | Strong | OK (one strategy, two names; the title gives an answer: E3-35) | — | Strong | Strong |
| U4 Find the Missing Number | Strong (0%) | OK (Test follow-up fragment, E3-37) | OK ("group" in the follow-up names nothing on screen) | — | Strong | Strong |
| U5 Two-Step Word Problems | Strong (0%) | Strong | Strong | Strong (grade-3 types, time order, question last, no keywords) | Strong | OK (3 story-plus-step prompts still one paragraph, E3-36) |
| Module Test | Strong (0%) | Strong | Strong | Strong | Strong | OK (E3-36 reaches the "Which equation" item) |

---

## 3. All findings

IDs continue after round 2 (last was E2-34). Everything below is new in round 3. No Blocker, no Major.

### Unit 3: Division Facts

**E3-35 · Minor · The title "Start from 10 rows" gives the answer when the answer is 10.** *(new; caused by C2-25)*. **For the lead.**
- **Where:** `units/FactFluency.tsx` TITLES (`fromTen`, "Start from 10 rows"); `dwLogic.ts:176` (the `tenRows` prompt).
  - App: MG7 → Division & Word Problems → Division Facts → Practice → tab "Start from 10 rows". Also in Mixed.
  - How often: the R = 10 draws are about 1 in 3 of this tab (`drawDivFact("fromTen")` picks 9, 9 or 10; the fixer measured 32%).
- **Text:** the title "Start from 10 rows", then "80 ÷ 8. Think: ☐ × 8 = 80. How many rows of 8?" The title names the number the question asks for.
- **Also:** the same strategy has two names. The Watch and Look here say "27 ÷ 3: 10 rows take away 1" / "Look here. 10 rows take away 1 row.", but the Practice tab says "Start from 10 rows" (`english-learners.md`: one idea, one name).
- **Breaks:** checklist §3 Giveaways ("the answer stated in the story, title…"); "Titles that vary" (a title stays true for every case without giving the answer).
- **Options:**
  - **A (recommended):** title "Think in tens" (bucket label too; id `fromTen` kept). It matches both hints ("10 rows of 6 is 6 tens", "80 is 8 tens"), is true for R = 9 and R = 10, and names no answer. Rename the Watch label to "27 ÷ 3: think in tens" so the strategy has one name. The Look here line "10 rows take away 1 row." can stay, because it describes the 27 ÷ 3 picture.
  - **B:** keep the title and move the R = 10 draws to the Easy facts tab (÷ 10 and 10 rows are easy facts). That is a curriculum change, so it is for the curriculum checker or the lead.

**E3-39 · Polish · "40, then one more 8." says the answer (1)** *(E2-34 c; my own round-2 rewrite)*
- **Where:** `dwLogic.ts:185` (Unit 3 "Start from 5 rows" / fromFive, step 2 hint, only when R − 5 = 1, i.e. R = 6; about 1 in 3 draws of that tab).
- **Text:** prompt "Count on by 8s from 40 to 48. How many more 8s?", hint "40, then one more 8."
- **Breaks:** checklist "Hints at the smallest values: a hint that restates the step's own fact is a giveaway"; memory rule *Self-learning hints* (point strongly, but don't give it right away).
- **Rewrite:** hint "Start at 40. Count on by 8s to 48." Keep the Show me as it is ("40 and one more 8 is 48. That is 1 more.").

### Unit 5: Two-Step Word Problems

**E3-36 · Minor · Three more story-plus-step prompts still run together** *(the E2-28 pattern; not on round 2's list)*
- **Where:**
  - `units/TwoStepWordProblemsTest.tsx:54` (`equationQuestion`; Unit 5 Test, Module Test): "Zoe has 8 cups of 6 marbles. She finds 15 more. How many marbles does she have now? Call it n. Which equation tells the whole story?" That is 5 sentences and 2 questions, read alone, with no picture. Every sitting.
  - `units/TwoStepWordProblems.tsx` Check Q3: "4 tables have 6 kids at each. 7 kids go home. How many kids are left? Call it k. Which equation tells the whole story?" Every first visit.
  - `units/TwoStepWordProblems.tsx` Check Q4: "Max has 6 packs of 9 cards. He gives away 21. How many cards are left? Step 1: 6 × 9 = ☐". Every first visit. Q1 and Q2 in the same Check are already on two lines, so Q4 looks different from them.
- **Breaks:** `grade-3.md` → Limits (a word problem is up to 4 sentences, with the question last); `grade-2.md` (read-alone text); checklist §5 (how much to read before acting); round 2's proposed rule "the step starts a new line".
- **Rewrite:** use `twoLine(story, step)` as in E2-28. Keep every word:
  - Test: line 1 "Zoe has 8 cups of 6 marbles. She finds 15 more. How many marbles does she have now?" Line 2: "Call it n. Which equation tells the whole story?"
  - Check Q3: line 2 is "Call it k. Which equation tells the whole story?"
  - Check Q4: line 2 is "Step 1: 6 × 9 = ☐".

**E3-38 · Polish · "How did Kim get 38?"** (the "got" problem from E2-34 e, now in a new prompt)
- **Where:** `units/TwoStepWordProblems.tsx` `aboutRightProblem`, pick step (every "Is it about right?" draw).
- **Text:** "How did Kim get 38?" The story says "Ben gives away 6", so *get* can be read as "receive".
- **Breaks:** traps §1 (an everyday word in a math sense). This is the reason "Mia got 29" became "Mia's answer is 29" last round.
- **Rewrite:** "Which one did Kim do?" The hint ("8 × 4 = 32. Which one makes 38?") and the choices stay. Don't use "find", because "finds" is a story verb in this unit.

### Unit 4: Find the Missing Number

**E3-37 · Minor · Test follow-up "One more in each group: ☐ ÷ 4 = 6" names groups that aren't on screen** *(new; caused by C2-26)*. **For the lead.**
- **Where:** `units/DeterminingUnknownTest.tsx:50` (`totalQuestion`; Unit 4 Test Q5 and the Module Test).
  - App: Find the Missing Number → Test → Q5. Part 1 is only "☐ ÷ 4 = 5" (no words, no picture). Then "Next" shows the follow-up.
  - How often: every sitting.
- **Text / spoken:** "One more in each group: ☐ ÷ 4 = 6" → "One more in each group: blank divided by 4 equals 6". Part 1 has no groups and nothing "in each". A weak reader may try to add 1 or 4 to part 1's answer instead of solving the equation. The line is also a fragment with a colon, and it doesn't ask anything.
- **Breaks:** checklist §3 "Text vs. picture" (a sentence describes what is on screen); "One name per part"; `grade-2.md` (read-alone text: say what to do).
- **Options:**
  - **A (recommended):** "Now this one: ☐ ÷ 4 = 6." It keeps the lead's C2-26 change (answer G × (S + 1), never on screen) and adds no new words.
  - **B:** keep the idea and name it: "4 groups. Now 6 in each. ☐ ÷ 4 = 6." That hints more than a Test usually does (memory rule *Self-learning hints*: Tests have little scaffolding).
  - Either way, update the `vocabulary.md` row "One more in each group".

### Polish, all units

**E3-40 · Polish · Small leftovers**
- **a.** `TwoStepWordProblems.tsx` Check Q2 follow-up, `why[6]`: "That is step 1. Share the 6 by 3 friends." → "That is step 1. Now 3 friends share the 6." (This matches E2-34 j's nudge.)
- **b.** Check Q4 Yes / No `why.yes`: "He had 54 before he gave any away. About 50 − 20 = 30." (the same equation-in-a-sentence as E2-34 f) → "He had 54 before he gave any away. 50 − 20 = 30. About 30 are left."
- **c.** Check Q4 estimate `why[33]`: "That is the real answer. Use the nearest tens: 50 − 20." → "Use the nearest tens: 50 − 20." This matches the round-2 Practice line, and it doesn't call the student's number "the real answer" one step before the step that asks for it.
- **d.** `UnknownFactor.tsx` "Is it right?" Yes / No Show me, when the claim is right: "7 × 5 = 35. That is 35." (a word-for-word echo; checklist "Captions and work lines") → "7 × 5 = 35. So 35 ÷ 5 = 7." The wrong-claim version "7 × 7 = 49. That is not 42." stays.
- **e.** `WhatDivisionMeans.tsx:273` Share hint for plates: "This story shares 10 onto 5 plates. Which one shares into 5?" → use the same word twice: `Which one shares ${intoW(th)} ${G}?` ("…Which one shares onto 5?").
- **f.** `vocabulary.md`:
  - The header line "MG6 Place Value (tens, nearest ten is new here)" contradicts the Findings bullet "builds on MG6…". Change it to "MG6 Place Value & Fluency (tens, round to the nearest ten; this lab says 'find the nearest ten')".
  - The Findings bullet "because the unit title says 'Unknown Factor'" should say "Missing Factors".
- **g.** Unit 5 Key Idea: "3 boxes of 4 cookies. Sam eats 2. 3 × 4 − 2 = n." This is the only story in the unit that uses a letter without naming it first (E1-13 rule). Also, cookies use k everywhere else (`letterFor`). Change it to "3 boxes of 4 cookies. Sam eats 2. Call it k. 3 × 4 − 2 = k."

---

## 4. What's working well

- **Clean generated English, now with the pictures too:** 49,959 distinct lines (prompts, help, wrap-ups, every caption and work line). 0 over 15 words, no "1 rows", no "the box", no passive stories, no letter that is a word, no middle number for "nearest ten".
- **The rebuilt "Is it about right?" reads in order.** One short question per step. The estimate comes before the claim, and no explain line answers the next step. Names replace pronouns where two people are in play.
- **The two-line prompts** (E2-28) look and sound like two parts. The voice reads "Step 1: 4 times 6 equals 24. Do you need another step?" after the story.
- **Dealing into rows** (C2-28) uses the same words as Share equally ("Give 1 to each row. One round uses 4.", "All 12 are in the rows."). So "round" still has its one meaning.
- **The voice:** ☐ is "blank" everywhere, including the sign slot ("30 blank 5 equals 6. Which sign goes in the blank?"). The ✓ / ✗ picture labels are silent.

## 5. Out of my lane (for the curriculum checker)

- **"Close" vs "far" are only a few apart.** In "Is it about right?" a right answer can be up to 8 from the estimate ("Yes! 28 is close to 20."). A "stopped after step 1" claim can be just 12 away ("Right! 32 is far from 20."; 19% of those claims, 20,000 draws). The words are true, but the line between them is thin for a 3rd grader. Consider requiring the wrong claim to be at least 15–20 away.
- **U1 "How many in each row?" with 2 rows** (e.g. "20 plants in 2 equal rows") deals 10 rounds in the Show me. It is long to watch, and the spoken Show me lists 10 numbers.
- **U2 "Is it right?" step 3** ("Check Max's answer: 7 × 5 = ☐") has the total from part 1 as its answer whenever the claim is right (the fixer measured 49%). This is already in `round-2-fixes.md` → "Noticed, not fixed".
- **X7 / X8** (skipped last round) are unchanged. I did not re-report them.

## 6. Guideline gaps (proposals; I did not edit the files)

1. **A Test follow-up names only what part 1 showed.** For `checklist.md` §3, "Text vs. picture" row, add: "A Test follow-up's lead-in words name only things part 1 put on screen. After a bare equation, don't say 'each group' or 'the bags'; write 'Now this one:'. (MG7 Division round 3, 2026-12-06; grades 2–5.)"
2. **Apply a wording rule everywhere it fits.** For `checklist.md` §5, add: "When a fix splits a story from its step, search every prompt with the same shape (story + 'Call it n.' + a question; story + 'Step 1:'), not only the items listed. (MG7 Division round 3; grades 2–5.)"
3. **A one-step count-on hint.** For `checklist.md` "Hints at the smallest values", add the example: "'40, then one more 8' for 'How many more 8s?' says the answer. Write 'Start at 40. Count on by 8s to 48.' (MG7 Division round 3; all grades.)"
4. Round 2's three proposals (middle numbers, "= 7 too", story and step on two lines) and round 1's open gaps are still waiting for Stage 6. I did not repeat them.

## 7. What I could not check

- Real iOS / Safari speech for the new lines (I ran `speakableText()` only).
- Whether `twoLine` keeps its line break inside the Check's `PickCheck` / `TypeCheck` prompt at every screen width. It did in the fixer's two screenshots.
- New screenshots. I took none; I used the fixer's round-2 set. The Watch captions were read from code, not played.
- Real students.
