# MG7 Division & Word Problems: English check, round 2 (re-review)

- **Lab:** MG7 Division & Word Problems (`MG7/MG7_DivisionAndWordProblemsLab.tsx`, `MG7/DivisionAndWordProblemsLab/`).
- **Round:** 2 (re-review of the round 1 fixes). **Date:** 2026-12-06. **Reviewer:** math-lab-english-checker. Mr. Lee is away: items that need a choice are marked **For the lead**.
- **Grade assessed:** 3rd (iPad, read-aloud on). Text a student reads alone (Tests, words-first Practice) also held to the **2nd-grade** file.
- **Checked against:** `grade-3.md`, `grade-2.md`, `checklist.md` (incl. the 2026-12-04 / 2026-12-05 additions), `math-language-traps.md`, `english-learners.md`, Mr. Lee's saved rules (MEMORY.md), `round-1-merged.md` (lead's calls), `round-1-fixes.md`, my `round-1-english.md`, the round-1 screenshots, this lab's `vocabulary.md` and MG6 Place Value & Fluency's `vocabulary.md` (rounding).
- **How:**
  - `node scripts/english-check.cjs --grade 3` on the shell + lab folder: 454 strings, **0 over 15 words**, 25 flags. All read: "whole" (whole story, fine), "1 are" (counts never 1), "in all" (taught), one if-first (fine), one echo line and one passive (both in E2-34).
  - A scratch esbuild bundle ran every Practice bucket 400 times and every unit Test 200 times: **34,447 distinct sentences**, 0 over 15 words. I searched them for "1 rows / 1 tens", "the box", bad letters (a, b, c, i, o, r, t, u, y), passives, "N is the plates", ÷ used as a word, all-caps, doubled words and a/an. **None found.** Then I read samples of every key.
  - `speakableText()` on 25 new or changed lines (signs, letters, ☐, the sign-pick buttons, type names).
  - I read every Check (Units 1–5), Watch caption, Now you try line, Key Idea, type name and the shell by hand.

---

## 0. Status of last round's English fixes

| ID | Sev. | Status | Notes |
|---|---|---|---|
| E1-01 "round" two meanings | Major | **Fixed** | "round" now only means a dealing turn (55 generated lines, all Unit 1). Unit 5 says "Find the nearest ten." No "round" for rounding anywhere. (The new hint has its own problem when the number ends in 5: E2-26.) |
| E1-02 ÷ / × used as a word | Major | **Fixed** | "Division Fact Warm-up", "10 timed division facts", "One times fact gives two division facts.", "Easy facts: 1, 2, 5, 10 and 0", "How many groups? Times / Divide". Checked with `speakableText`. |
| E1-03 letters a / c | Major | **Fixed** | Only s, p, k, n in 34k sentences. Every story says "Call it n." first. |
| E1-04 passive stories | Major | **Fixed** | No passive in any generated story or Test. Two small leftovers are participles in show lines (E2-34 j) and "All 21 are shared." (E2-34 g). |
| E1-05 explain lines give the next answer | Major | **Fixed** (all 4 lines) | "Yes! Ana is right." / "Right! That is not the same fact." / "Right! 3 is the number of plates." But the reordered "Is it about right?" has a **new** giveaway of the same kind: E2-25. |
| E1-06 whys / nudges / hints state the answer | Major | **Fixed** | U3 Check Q2 whys, Q4 nudge, "The other way" hint, ÷ 1 / 0 ÷ n prompts all reworded. |
| E1-07 "6 × ☐" called groups of 6 | Major | **Fixed** | "6 groups. Share 18 into 6 groups. How many in each?" / "That is 6 groups of 3." Matches the lead's call. |
| E1-08 Unit 4 Key Idea | Major | **Fixed** | "These three ask the same thing. … If the total is missing, multiply. Then divide to check." |
| E1-09 "the box" | Minor | **Fixed** | 0 "the box" lines. |
| E1-10 equations as subjects | Minor | **Fixed** | The 8 lines changed. Two small leftovers in E2-34 f, i. |
| E1-11 "3 is the plates" | Minor | **Fixed** | "3 is the number of plates." everywhere. |
| E1-12 generated slips | Minor | **Fixed** | No "1 rows", "1 tens"; "Fill the next bag"; "4 fives". New small slip in the "1 more" case: E2-34 c. |
| E1-13 Check stories without a question / letter | Minor | **Fixed, but caused a new problem** | Questions are last and letters are named, but the story and the step are now one 6-sentence paragraph with two questions (U5 Check Q1, Q2; Test share-twice). See E2-28. |
| E1-14 long words-only Tests | Minor | **U1: Fixed. U5: Not fixed** | U5 "Do you need another step?" is still 5 sentences with two questions in one paragraph (round-1 screenshot `r1_1180x820_u5_test.png`). See E2-28. U1's "put 15 stickers 3 in each bag" reads and sounds run together: E2-34 a. |
| E1-15 "factor" in the title | Minor | **Fixed** (lead's call) | Unit 2 Watch says once "The numbers we multiply are called factors." |
| E1-16 "We write … We say …" | Minor | **Fixed** | Spoken "We write it with the division sign. We say 12 divided by 3." |
| E1-17 Unit 5 Key Idea | Minor | **Fixed** | |
| E1-18 type names / labels | Minor | **Fixed** | "Square facts (7 rows of 7)", "56 ÷ 7, then 1 and 0", "Share into 1 group. Then share 0." |
| E1-19 awkward strategy lines | Minor | **Fixed** | |
| E1-20 `vocabulary.md` | Minor | **Fixed, but caused a new problem** | Board format done, but three unit headings don't match the unit titles and one note is false ("this lab is the first to round"). See E2-31. |
| E1-21 caps for stress | Polish | **Fixed** | "What **times** 5 is 45?", "How many **more** after 5?" |
| E1-22 "What number" twice | Polish | **Fixed** | "32 ÷ 8 = ? Let's find it." |
| E1-23 a–e small wording | Polish | **Fixed** | |
| E1-24 "onto" for plates | Polish | **Not fixed (partly)** | Practice text and the U1 Test use "onto". Two Practice hints say "shares 10 into 5 plates", and the U5 Tests say "shares 24 cookies equally on 4 plates". See E2-33. |

**Summary:** 24 English items. **Fixed 20**, **Not fixed 2** (E1-14 Unit 5 part, E1-24 partly), **Fixed but caused a new problem 2** (E1-13, E1-20).
Other fixes that caused English problems: **C1-02 + C1-20** (the reordered "Is it about right?") → E2-25. **C1-21** (estimate drawn first) → E2-26. **X4 + C1-17** (new hint branches) → E2-27.

---

## 1. Verdict

**Not ready yet: 0 Blockers, 2 Majors.** Round 1's wording problems are fixed, and the generated text is clean: 0 long sentences and 0 grammar slips in 34,447 sentences. Both Majors come from the rebuilt Unit 5 "Is it about right?" type:
- The estimate step's explain line ("About 50 are left. 56 is close to 50.") stays on screen and answers the next Yes / No in about 4 of 10 draws.
- When the total ends in 5 (35, 45; about 1 in 10 draws, Test too), the hint "Which ten is closer?" is false. MG6 taught these students "In the middle, we round up."

## 2. Scorecard

Length = share of sentences over the grade-3 limit (15 words). Script and generator run: 0% everywhere.

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | — | Strong (E1-02 fixed) | Strong |
| U1 What Division Means | Strong (0%) | Strong | Strong ("round" = a turn only) | Strong | OK ("15 stickers 3 in each bag") | Strong |
| U2 Division and Missing Factors | Strong (0%) | Strong | OK ("factor" taught once, lead's call) | — | Strong | Strong |
| U3 Division Facts | Strong (0%) | OK ("One more row is one more") | Strong | — | OK ("= 7 too" heard "7 two") | Strong |
| U4 Find the Missing Number | Strong (0%) | Strong | Strong | — | Strong | Strong |
| U5 Two-Step Word Problems | Strong (0%) | OK (pronouns with two people) | OK ("nearest ten" with a middle number) | Strong (grade-3 types, time order, question last) | Strong (letters fixed) | Weak (two-part prompts in one paragraph; explain gives the Yes / No) |
| Module Test | Strong (0%) | Strong | OK (E2-26 reaches Q24) | Strong | Strong | OK (share-twice and another-step items are 5–6 sentences) |

---

## 3. All findings

IDs continue after round 1 (last was E1-24). Everything below is new in round 2.

### Unit 5: Two-Step Word Problems

**E2-25 · Major · The estimate's explain line answers the Yes / No below it** *(new; caused by C1-02 / C1-20's new step order)*
- **Where:** `units/TwoStepWordProblems.tsx:564` (step "About how many are left? ☐", `explain`), then the Yes / No at `:566`.
  - App: MG7 → Division & Word Problems → Two-Step Word Problems → Practice → "Is it about right?" → solve steps 1–5.
  - How often: every draw shows the line; it states the Yes answer whenever the claim is the real answer (66 of 160 claim lines in the run, about **4 in 10** "Is it about right?" draws).
- **Text (stays on screen):** "About 50 are left. 56 is close to 50." → next step: "Zoe says 56 are left. Is that about right?" (Yes / No). The Yes praise is then the same sentence: "Yes! 56 is close to 50."
- **Breaks:** checklist §3 Giveaways ("A finished step's explain line stays on screen, so it must not state the next step's answer") and "Praise and explain giveaways". Same pattern as E1-05 (Major).
- **Rewrite:** `explain: \`About ${E} are left.\`` (drop the second sentence). The Yes / No's own show-it and praise keep "56 is close to 50."

**E2-26 · Major · "Which ten is closer?" when the number is in the middle (35, 45)** — **For the lead**
- **Where:** `units/TwoStepWordProblems.tsx:548` (hint), `:551` (diagnose), `:555`/`:558` (same for the given-away number, which never ends in 5); `dwLogic.ts:294–308` (`drawAbout`: T can be 15, 25, 35, 45…); `units/TwoStepWordProblemsTest.tsx:102` (Test, no hint) and Module Q24.
  - App: Two-Step Word Problems → Practice → "Is it about right?" → step 3 "Is it about right? Find the nearest ten. 35 is about ☐"; Unit 5 Test "45 − 32. Use the nearest tens. About how much is it?"
  - How often: about **1 in 10** "Is it about right?" draws (simulated 100,000 `drawAbout` calls: 9.5% end in 5). The Test estimate item is the same.
- **Text:** hint "35 is between 30 and 40. Which ten is closer?". A student who types 30 is told "Which ten is closer to 35?". Neither ten is closer, so both lines are false. In the Test, "45 − 32" expects 50 − 30 = 20. A student who goes down to 40 gets 10 and is marked wrong.
- **Breaks:** checklist 2026-12-05 "Fixed reasons inside generators: a reason must be true for every draw it can show in"; `english-learners.md` (one idea, one word). These students learned the middle case in **MG6 Place Value & Fluency** with set words: "Same distance. In the middle, we round up." (`_planning/Grade-3/PlaceValueAndFluencyTo1000Lab/vocabulary.md:20–23`). This lab never says "middle", and it can't say "round" (E1-01).
- **Options:**
  - **A (recommended):** `drawAbout()` skips any T that ends in 5 (`T % 10 === 5 → continue`). That is one line and changes no words. The Test then never asks a middle number, so a student who knows the math can't be marked wrong by the wording.
  - **B:** keep middle numbers and use MG6's words without "round": hint "35 is right in the middle of 30 and 40. In the middle, go up to 40." Show me "35 is in the middle. Go up: 40." Diagnose for 30: "35 is in the middle. In the middle, we go up." Add "middle / go up" to `vocabulary.md` as built on MG6. That puts a new phrase on a screen that already teaches estimation (checklist §5).

**E2-28 · Minor · Two-part prompts run together in one paragraph** *(E1-14 Unit 5 not fixed; E1-13 made Check Q1 / Q2 longer)*
- **Where:**
  - `units/TwoStepWordProblemsTest.tsx:120` (Unit 5 Test ×2, Module Test): "Ben has 4 boxes of 6 pencils. He gives away 9. How many pencils are left? 4 × 6 = 24. Do you need another step?" This is 5 sentences, 2 questions, read alone. Screenshot `screenshots/round-1/r1_1180x820_u5_test.png` shows it as one block ("5 × 3 = 15. Do you need another step?").
  - `units/TwoStepWordProblemsTest.tsx:90` (share twice, hard, Module): "Zoe shares 30 apples equally into 5 baskets. Then 3 friends share 1 basket equally. How many does each friend get? Call it n. 30 ÷ 5 ÷ 3 = n. n = ☐" (6 sentences).
  - `units/TwoStepWordProblems.tsx:73` (Check Q1): "…How many marbles does he have now? Call it n. Step 1: find the marbles in the bags. Which one?" and `:127` (Check Q2): "…How many apples does each friend get? Call it n. 30 ☐ 5 = 6. Which sign goes in the blank?" (6 sentences, about 33 words).
  - How often: 2 of 10 Unit 5 Test items, 2–3 Module items, 2 of 4 Unit 5 Check questions (every visit).
- **Breaks:** `grade-3.md` → Limits ("word problem up to 4 sentences, question last"); `grade-2.md` (2–3 sentences for read-alone text); checklist §5 (how much to read before acting).
- **Rewrite (keep every word; split the story from the step):** put the step on its own line, labelled, as the Watch does ("Step 1: …").
  - Test: story line "Ben has 4 boxes of 6 pencils. He gives away 9. How many pencils are left?" + new line "Step 1: 4 × 6 = 24. Do you need another step?"
  - Check Q2: "… How many apples does each friend get? Call it n." + new line "Step 1: 30 ☐ 5 = 6. Which sign goes in the blank?"
  - Check Q1: second line "Step 1: find the marbles in the bags. Which one?"
  - Share twice: second line "One equation: 30 ÷ 5 ÷ 3 = n. n = ☐"
  - If the Test prompt can't take a line break, start the step with "Step 1:" so the voice and the eye hear a new part.

**E2-29 · Minor · "She added, but he gave 19 away": two people, two pronouns**
- **Where:** `units/TwoStepWordProblems.tsx:575` (Practice "Is it about right?" last step "How did Zoe get X?", explain when the claim added).
  - How often: the "added" claim is about 1 in 3 wrong claims. In about half of those the speaker and the story person differ in gender, so the line reads "She added, but he gave…". In the other half both are "he" or both "she", which is worse ("He added, but he gave 19 away" names one person for both).
- **Text:** "72 + 16 = 88. She added, but he gave 16 away."
- **Breaks:** `english-learners.md` (pronouns need one clear referent); traps §6 (who does what).
- **Rewrite:** use names: `\`${T} + ${c} = ${T + c}. ${judge.name} added. But ${who.name} gave ${c} away.\``

**E2-30 · Minor · "= 7 too" is heard as "seven two"**
- **Where:** `units/FactFluency.tsx:209` (Unit 3 Check Q3, step 2, every visit and every re-check).
- **Text / spoken:** "Ana says 48 ÷ 6 = 7 too. Is she right?" → "Ana says 48 divided by 6 equals 7 too." Said right after a number, "too" sounds like "two".
- **Breaks:** traps §2 (homophones the voice can't tell apart); checklist "How it sounds".
- **Rewrite:** "Ana says 48 ÷ 6 = 7. Is she right?" (Q3's first part, 42 ÷ 6 = 7, is already on screen, so the claim needs no "too".)

### Unit 3: Division Facts

**E2-27 · Minor · Two hint branches state the step's answer** *(new; caused by X4 and C1-17)*
- **Where:**
  - `units/FactFluency.tsx:377` ("One more row", step 1 hint). X4 made it start from 5 × C when R ≥ 5, and R = 5 is 1 in 5 draws (`drawClose`, R 4–8). The result is "45 ÷ 9 = ☐", hint "Think: what times 9 is 45? Start with 5 × 9 = 45."
  - `dwLogic.ts:176` ("10 rows take away 1" type, the R = 10 draws C1-17 added). The result is "60 ÷ 6. Think: ☐ × 6 = 60. How many rows of 6?", hint "60 is 6 tens. 10 rows of 6 is 6 tens."
- **Breaks:** checklist 2026-12-05 "Hints at the smallest values: a hint that restates the step's own fact is a giveaway"; memory rule "Self-learning hints" (point strongly, don't give it right away).
- **Rewrite:** `R > 5 ? …Start with 5 × C… : …Skip count by Cs to N.` (so R = 5 skip counts); tenRows hint: "60 is 6 tens. How many rows of 6 make 6 tens?"

### Unit 1: What Division Means

**E2-32 · Minor · A Check "why" line states the answer**
- **Where:** `units/WhatDivisionMeans.tsx:71` (Unit 1 Check Q1, typed 1). Every visit.
- **Text:** "Each basket gets 1. There are 4 baskets." The question is "How many apples does one round use?", so the answer is 4.
- **Breaks:** builder rule "A wrong-answer message must not state the answer"; checklist §3 Giveaways. (I missed this in round 1.)
- **Rewrite:** "Each basket gets 1. Count the baskets."

### Vocabulary list

**E2-31 · Minor · `vocabulary.md`: headings don't match the unit titles; one false note**
- **Where:** `_planning/Grade-3/DivisionAndWordProblemsLab/vocabulary.md`.
  - `:23` "## Unit 2: Division as an Unknown Factor" (title is "Division and Missing Factors"); `:33` "Unit 3: Division Fact Fluency" ("Division Facts"); `:45` "Unit 4: Determining the Unknown" ("Find the Missing Number"). The All Levels board reads these headings.
  - `:28` "the title keeps 'Unknown Factor'": the title says "Missing Factors".
  - `:87` "this lab is the first to round": false. MG6 Place Value & Fluency teaches "round to the nearest ten" with "the middle" and "round up". That is why E2-26 matters.
  - `:31` "What number goes in the blank?": the lab says "What goes in the blank?"
- **Breaks:** builder → "Vocabulary list" (one `## Unit N: Title` per unit, the unit's title).
- **Rewrite:** headings = the unit titles; `:28` "…the title says 'Missing Factors'"; `:87` "Builds on MG6 Place Value & Fluency's 'round to the nearest ten'; this lab says 'find the nearest ten' and never 'round' for it (E1-01)", plus the E2-26 choice; `:31` "What goes in the blank?".

### Polish

**E2-33 · Polish · "onto" for plates is not used everywhere** (E1-24, partly)
- `units/WhatDivisionMeans.tsx:273` hint "This story shares 10 into 5 plates." Use `intoW(th)` → "onto 5 plates".
- `units/TwoStepWordProblemsTest.tsx:72, :88` `into = th.prep === "on" ? "on" : "into"` → "Kim shares 24 cookies equally on 4 plates." Use "onto", as Practice and the Unit 1 / 4 Tests do.

**E2-34 · Polish · Small wording**
- a. `WhatDivisionMeansTest.tsx:114` "Story B: put 15 stickers 3 in each bag." (spoken "15 stickers 3 in each bag") → "Story B: put 15 stickers in bags, 3 in each bag."
- b. `FactFluency.tsx:35` Look here and `:386` explain "One more row is one more." (one more what?) → "One more row adds 1 to the answer." / "Yes! One more row adds 1. Ben is right." (states the strategy, not the next number).
- c. `dwLogic.ts:185` hint when only 1 more row: "40, then 48 … Stop at 48." → when R − 5 = 1: "40, then one more 8." (and show "48. That is 1 more." → "40 and one more 8 is 48. That is 1 more.").
- d. `TwoStepWordProblems.tsx:348` wrap-up ends with the story's change: "4 × 3 − 6 = k. 12 − 6 = 6. She gives away 6." End with the answer → "… 6 cookies are left." / "… She has 61 pencils now."
- e. `TwoStepWordProblems.tsx:41` Watch "Mia got 29. Is it about right?" ("got" can mean she received 29) → "Mia's answer is 29. Is it about right?"
- f. Test explains with an equation inside a sentence: `DeterminingUnknownTest.tsx:37` "How many 2s make 16: 16 ÷ 2 = ☐." → "16 ÷ 2 = ☐. It asks: how many 2s make 16?"; `TwoStepWordProblemsTest.tsx:139` "About 50 − 20 = 30 are left." → "50 − 20 = 30. About 30 are left."
- g. `NowYouTry.tsx:99` "3 is how many in each bag. Count the bags." → "3 go in each bag. Count the bags." (matches Check Q3b); `NowYouTry.tsx:69` / `dwScenes.tsx:147,154` "All 21 are shared." → "You shared all 21." / "All 21 are in the bags."
- h. `WhatDivisionMeans.tsx:387` "This story makes rows of 5. Which one makes groups of 5?" → "…Which one makes rows of 5?" (one name per part).
- i. `UnknownFactor.tsx` Check Q3 praise "Yes! What times 5 is 45?" (praise as a question) → "Yes! It asks: what times 5 is 45?"
- j. `TwoStepWordProblems.tsx:146,148` "Share the 6 apples in 1 basket by 3 friends." / "6 apples shared by 3 friends." → "3 friends share the 6 apples in 1 basket." / "3 friends share 6 apples. 2 each."

---

## 4. What's working well

- **Clean generated English:** 34,447 distinct sentences, 0 over 15 words. No "1 rows", no "the box", no passive stories, no letter that is a word.
- **The voice:** every ÷ / × that was a word is now a word; letters are s, p, k, n; ☐ is "blank"; the sign-pick buttons are spoken "divided by / times / minus".
- **One pattern, every time:** "3 is the number of plates", "Call it n.", "What goes in the blank?", "Find the nearest ten." These match MG7 Multiplication's round-1 words.
- **Word problems:** grade-3 types only. Two steps are told in time order and the question is last. The verbs vary (gives away, loses, gets, buys, finds), so no keyword picks the operation. One-step stories use the same verbs about the other thing.
- **The new Unit 5 order** (type first, then the claim) reads well step by step. Only the one explain line in E2-25 needs trimming.

## 5. Out of my lane (for the curriculum checker)

- U4 "How many groups? Times" (`DeterminingUnknown.tsx`): step 1's explain "5 × 9 = 45." stays above "Which × fact asks the same thing as 45 ÷ 9 = ☐?". The right choice ☐ × 9 = 45 is the same shape.
- U5 "Do you need another step?" Yes branch: the last step prints the whole equation ("One equation: 3 × 4 + 21 = k. k = ☐"). The No branch asks the student to pick it.
- U5 "Is it about right?": the claim is "close" in about 4 of 10 draws and "far" in 6. Its Yes / No balance is fine, but the "How did Zoe get X?" pick follows every claim, even a right one.

## 6. Guideline gaps (proposals; I did not edit the files)

1. **Middle numbers when a lab estimates** — `math-language-traps.md` §1 or `grade-3.md` → Watch for, add: "'Which ten is closer?' is false for a number that ends in 5. A lab that estimates either never draws one, or uses the words MG6 taught ('In the middle, we go up'). (MG7 Division round 2, 2026-12-06; grade 3 up.)"
2. **A number followed by 'too'** — `math-language-traps.md` §2 homophones, add: "'= 7 too' is heard 'seven two'. Don't put *too / to* right after a number. (MG7 Division round 2; all grades.)"
3. **Story and step in one paragraph** — `checklist.md` §5, add: "When a prompt holds a story and a step, the step starts a new line with 'Step 1:'. Count the story's sentences without it. (MG7 Division round 2; grades 2–5.)"
4. Round 1's open gaps (letters, a sign used as a word, "round", "the box" vs "the blank", "N is the plates") are still waiting for Stage 6. I did not repeat them.

## 7. What I could not check

- Real iOS / Safari speech: how "= 7 too", "k = blank" and the letters s / p / k / n actually sound.
- Whether the Test prompt can show a line break (E2-28 depends on it).
- The Watch captions were read from code, not played; the Look here timing; real students.
- New screenshots: I used the fixer's round-1 set (taken after the fixes). I took none myself.
