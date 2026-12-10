# MG7 Division & Word Problems: English check, round 4 (full review after Mr. Lee's 2026-12-09 changes)

- **Lab:** MG7 Division & Word Problems (`MG7/MG7_DivisionAndWordProblemsLab.tsx`, `MG7/DivisionAndWordProblemsLab/`). It has 4 units now: 1 What Division Means, 2 Division and Missing Numbers (the old Unit 4 is merged in), 3 Division Facts, 4 Two-Step Word Problems (called "Unit 5" in `round-4-context.md` and in code comments).
- **Round:** 4 (a full review of every word a student reads or hears). **Date:** 2026-12-09. **Reviewer:** math-lab-english-checker.
- **Grade assessed:** 3rd (iPad, read-aloud on). Text a student reads alone (Tests and words-first Practice) is also held to the **2nd-grade** file.
- **Mr. Lee's 2026-12-09 decisions** (`round-4-context.md`) are taken as given. I review only how they are worded. Nothing below undoes one. The estimation part of 3.OA.8 is a known gap, so I did not flag it.
- **Checked against:** `grade-3.md`, `grade-2.md`, `checklist.md` (with every "Also check" block), `math-language-traps.md`, `english-learners.md`, the builder's "Audience and language" and "Read-aloud" sections, saved rules (MEMORY.md), `round-3-english.md`, `round-3-merged.md`, `round-3-fixes.md`, this lab's `vocabulary.md`, and the vocabulary lists of the labs it needs (`LAB_NEEDS`: MG7 Multiplication, and through it MG5 and MG2).
- **How:**
  - I ran `node scripts/english-check.cjs --grade 3` on the shell and the lab folder: 398 strings, **0 over 15 words** (0% in every kind), 27 flags. I read all 27. They are "whole story" (clear in context), "N are" where N is never 1, "in all" / "altogether" (see E4-52), one If-first Key Idea sentence, and "Share them out".
  - I bundled the four units and the Module Test and ran every Practice kind 600 times, every unit Test 300 times and the Module Test 300 times. I collected every story, prompt, sentence frame, choice, hint, Show me, explain, wrap-up and wrong-answer reason (each `diagnose` was tried with values 0–100, and the writeEq steps one box at a time). That gave **36,655 distinct lines**. I ran each through `speakableText()` and counted spoken words per sentence. I also searched them for "1 groups/rows/bags…", "the box", a/an, doubled words and the letters used.
  - I called `speakableText()` on 60 lines: the new letters ("Call it s/k/p/n"), "Story A", the groups sentences, the sign picker's spoken label, "− 21" after a colon, "?" in Watch labels, and a few lines from other labs to check the new letter rule.
  - I read the code that collects read-aloud text (`shared/tts/reading.ts`) to work out what the new one-line equation row says.
  - I read by hand every Check (Units 1–4), every Watch caption, Look here line and Key Idea that changed, every Test file, the shell, and `vocabulary.md`.
  - I measured how often a story number equals a hint's number (E4-50).

---

## 0. Status of last round's English fixes

| ID | Sev. | Status | Notes |
|---|---|---|---|
| E3-35 title "Start from 10 rows" | Minor | **Fixed** | The tab is "Think in tens" and the Watch is "27 ÷ 3: think in tens". |
| E3-36 story and step on two lines | Minor | **Fixed** | The Test prompt "Which equation" became a write-the-equation prompt, and "Call it n. Write one equation for the whole story." is on line 2. Check Q3 is two lines. Check Q4 (now `EquationCheck`) is two lines. The share-twice Test item keeps "Call it n." on line 1 (E4-54 c). |
| E3-37 "Now this one:" | Minor | **Fixed** | `UnknownFactorTest.tsx` `totalQuestion` (it moved with the merge). |
| E3-38 "Which one did Kim do?" | Polish | **Gone** | "Is it about right?" was removed (Mr. Lee). |
| E3-39 "40, then one more 8." | Polish | **Gone** | The step is now the groups sentence. Its hint is "40 is 5 groups of 8. Count on by 8s to 48: each jump is 1 more group of 8." It doesn't give the blank away. |
| E3-40 a–g | Polish | **a, d, e, g Fixed; b, c gone; f partly** | f: `vocabulary.md` still lists 5 units and the estimation words (E4-56). |

**Summary:** 6 English items from round 3. **Fixed:** 4. **Gone with the removed content:** 1 (E3-38), plus E3-39, whose step was rebuilt. **Partly fixed:** 1 (E3-40 f). **Not fixed:** 0. **Caused a new problem:** 0.

---

## 1. Verdict

**Ready from the English side once the Minors are fixed: 0 Blockers, 0 Majors, 11 Minor, 6 Polish.** The new text is short and plain. 0 sentences are over the limit in the script, and in about 36,700 generated lines nothing is over except the new "groups of" sentence (16 spoken words). The letters now sound right ("Call it ess", "kay equals blank"). The biggest issue is in Unit 3. One picture is called "rows" in the Watch, Key Idea, tab names and some hints, but the sentence the student fills in says "groups", and nothing links the two words (E4-41). Next come two wording issues in the new two-step equation step. The "you worked out" reason and the hint say the same thing twice in two different ways (E4-49). The sign buttons are read aloud as a 22-word run of sign names (E4-51).

## 2. Scorecard

Length is the share of sentences over the grade-3 limit (15 words). It is 0% in the script for every part. The generator run (spoken words) finds only the groups sentence over the limit, at 16 words.

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | — | Strong | Strong (home list order, E4-57) |
| U1 What Division Means | Strong (0%) | Strong | Strong | Strong (the equation pick is clear) | Strong ("Story eigh") | OK ("Make groups" has 5 steps with 2 equation picks) |
| U2 Division and Missing Numbers | Strong (0%) | OK ("Is ☐ the number…", E4-46) | OK ("× fact" / "times fact" mix, E4-48) | — | OK ("The what number is 4", E4-47) | OK (the Key Idea has 4 paragraphs, 2 topics) |
| U3 Division Facts | OK (groups sentence 16 spoken words, Mr. Lee's form) | OK ("☐ groups" when the answer is 1, E4-43) | Weak (rows ↔ groups, E4-41) | — | Strong (the groups sentence reads cleanly) | OK |
| U4 Two-Step Word Problems | Strong (0%) | Strong | OK ("altogether" not taught, E4-52) | Strong (grade-3 types, time order, question last, no keywords, letters named first) | OK (sign picker, E4-51) | OK (reason + hint repeat after a miss, E4-49) |
| Module Test | Strong (0%) | OK (E4-46 reaches Q13) | Strong | Strong | Strong | Strong |

---

## 3. All findings

IDs continue after round 3 (the last was E3-40). No Blocker, no Major.

### Unit 3: Division Facts

**E4-41 · Minor · One picture, two names: the Watch and help say "rows", and the sentence the student fills in says "groups"** *(new, from decision 4)*
- **Where:**
  - Fill-in sentences (Mr. Lee's): `dwLogic.ts:179–180` (`groupsFrame`); the Watch caption `diagrams/dwScenes.tsx:801, 829`; the Check `FactFluency.tsx:142, 157, 275`.
  - Words that say "rows" for the same picture:
    - Key Idea `FactFluency.tsx:497` ("5 rows, then count on. Or 10 rows, then take away 1 row.").
    - Tab names `:345` ("5 rows and more"), `:348` ("Square facts (7 rows of 7)").
    - Watch captions `dwScenes.tsx:774` ("Rows of 7. One row is 7."), `:812` ("Start with 10 rows"), `:822` ("Take away 1 row of 3").
    - Check show-its `FactFluency.tsx:137` ("Watch: 5 rows of 9."), `:270` ("Watch: 10 rows of 4.").
    - Look here `:32` ("Start with 5 rows, then count on."), `:34` ("10 rows take away 1 row.").
    - "Think in tens" with 10 rows: `dwLogic.ts:201` ("How many rows of 7?").
    - Practice reasons `FactFluency.tsx:382` ("7 is in each row. How many rows?") next to `:372` ("7 is in each group. How many groups?").
  - App: MG7 → Division & Word Problems → Division Facts → Explore → Check Q1. "Watch: 5 rows of 9." then "63 = 5 groups of 9 + ☐ groups of 9". Also Practice → "5 rows and more" / "Think in tens" (every draw).
  - How often: every Unit 3 Check, and every "5 rows and more", "Think in tens" and "Square facts" problem.
- **Text:** the tab says "5 rows and more", the picture caption "Rows of 7. One row is 7.", the step "56 = ☐ groups of 7 + 3 groups of ☐ = ☐ groups of 7", and a wrong-answer reason in the same problem "7 is in each row. How many rows?".
- **Breaks:** `english-learners.md` ("Is each math idea named by one word in this unit?"); checklist "A taught cue keeps its words" and "One name per part".
- **Rewrite (keeps Mr. Lee's "groups" sentence; adds one link and uses "groups" in the help around it):**
  - Watch `row1` caption for 5 rows and 10 rows (`dwScenes.tsx:774`): "Rows of 7. Each row is a group of 7."
  - `:785`: "Start with a fact you know: 5 groups of 7. 5 × 7 = 35." `:812`: "Start with 10 groups of 7: 10 × 7 = 70." `:822`: "Take away 1 group of 7: 63."
  - Key Idea `:497`: "Start from a fact you know: 5 groups, then count on. Or 10 groups, then take away 1 group."
  - Check show-its `:137` "Watch: 5 groups of 9. 5 × 9 = 45." and `:270` "Watch: 10 groups of 4. 10 × 4 = 40."
  - Look here `:32` "Look here. Start with 5 groups, then count on." and `:34` "Look here. 10 groups take away 1 group."
  - The tab name "5 rows and more" can become "5 groups and more". (A tab name is a curriculum-visible change. If Mr. Lee wants "rows" kept for the picture, the one link line "Each row is a group of 7." is the minimum fix.)
  - "One more row" and "the other way: … in 9 rows" stay as they are: those steps really are about rows.

**E4-42 · Minor · A wrong answer in the "fact you know" box is told it is the final answer, or is given the next box's answer** *(new)*
- **Where:** Practice `FactFluency.tsx:382` (`diagnose` for the `known` step); Check Q1 `:134`; Check Q4 `:266` and `:268`.
  - App: Division Facts → Practice → "5 rows and more", "Think in tens" or "Square facts". Type the quotient (e.g. 8 for 56 ÷ 7) into "Start with a fact you know. 5 × 7 = ☐". This is the exact slip Mr. Lee saw. Check Q1 and Q4 have the same reasons.
  - How often: every time a student makes that slip. Check Q4's `:268` fires when a student types the total (36) into "10 × 4 = ☐".
- **Text:**
  - "That is the answer to 56 ÷ 7. First find 5 × 7." This confirms that 8 is right for the box the student will fill two steps later.
  - Q4: "36 is 9 groups of 4. 10 groups is 1 more group." This states 9, the answer of the very next box ("36 = 10 groups of 4 − 1 group of 4 = ☐ groups of 4").
- **Breaks:** checklist "Why lines stop before the answer: … praise and explain lines name none of the later boxes' answers"; builder rule "a wrong-answer message must not state the answer".
- **Rewrite:**
  - The quotient typed in the 5 × C box (Practice and Check Q1): "That is not 5 × 7. Skip count by 7s, 5 times." For 10 × C (Check Q4 `:266`, and Practice "Think in tens"): "That is not 10 × 4. 10 groups of 4 is 4 tens."
  - The total typed in the 10 × C box (Q4 `:268`): "36 is the total. Find 10 × 4 first: 10 groups of 4."

**E4-43 · Minor · "☐ groups of 9" when the answer is 1 (Check re-check)** *(new)*
- **Where:** `FactFluency.tsx:142` (Check Q1, first follow-up). The prompt hard-codes "groups". The next line (`:157`) and `groupsFrame` already switch to "group".
  - App: Division Facts → Explore → Check, on a re-check (after 20 solved; `drawFacts` picks 6, 7 or 8 rows). It happens when 6 rows are drawn, about 1 in 3 re-checks. The first-visit Check (63 ÷ 9) is fine.
- **Text:** "54 = 5 groups of 9 + ☐ groups of 9" (answer 1).
- **Breaks:** checklist "Generated plurals" ("Grammar wins over hiding a hint: … keep the correct grammar").
- **Rewrite:** `${N1} = 5 groups of ${C1} + ☐ ${R1 - 5 === 1 ? "group" : "groups"} of ${C1}`.

**E4-44 · Minor · Unit 3 Test prompt "Start from 5 groups of 7" names a blank's answer** *(new)*
- **Where:** `FactFluencyTest.tsx:31` (`strategyQuestion`, framed kinds).
  - App: Division Facts → Test Q4 ("5 rows and more"), Q5 (squares 36, 49, 64, 81), Q6 ("Think in tens", 9-group draws). Module Test Q15–Q17.
  - How often: the first slot (the 5 or the 10) is a blank in about half of these draws (`pickBlanks` 2 of 4). The hard Q9 (`fixed: [2, 3]`) is fine.
- **Text:** "Find 56 ÷ 7. Start from 5 groups of 7. Fill in the blanks." over "56 = ☐ groups of 7 + 3 groups of ☐ = ☐ groups of 7". The prompt says the 5 that the first blank asks for. (In Practice this is fine, because step 1 already asked 5 × 7.)
- **Breaks:** checklist §3 Giveaways ("A prompt that names the thing it asks about is a giveaway too… Search every unit Test and the Module Test").
- **Rewrite:** "Find 56 ÷ 7. Start from a fact you know. Fill in the blanks." (The same words as Practice step 1.)

**E4-45 · Polish · "2 is the groups after 5" and other small Unit 3 lines** *(new)*
- **a.** Check Q1 `FactFluency.tsx:163` "2 is the groups after 5. Add the 5 groups." → "2 is the number of groups after 5. Add the 5 groups." Practice `:370` "That is the groups after 5." → "That is the number of groups after 5. Add the 5 groups." (Checklist "Number words: say what a number counts".)
- **b.** Show me for "5 rows and more" with 6 rows (`dwLogic.ts:225`): "48: 1 more group. 48 = 5 groups of 8 + …" A lone number before a colon reads oddly. → `Count on by ${C}s: ${skipList(…)}. That is ${plural(R - 5, "more group", "more groups")}.` ("Count on by 8s: 48. That is 1 more group.")

### Unit 2: Division and Missing Numbers

**E4-46 · Minor · "Is ☐ the number of groups?" is heard "Is blank the number of groups?"** *(carried in with the merge; missed in rounds 1–3)*
- **Where:**
  - Practice `UnknownFactor.tsx:630` (prompt) and `:633` (explain "Yes! ☐ is the number in each group." → "Yes! blank is …"); hint `:631` "☐ × 4 is ☐ groups of 4."
  - Test `UnknownFactorTest.tsx` `boxMeansQuestion` (the `tyn(…Is ☐…)` line and its explain).
  - App: Division and Missing Numbers → Practice → "The total comes first" (every draw); Test Q9; Module Test Q13.
  - How often: 175 distinct lines in the generator run.
- **Text / spoken:** "35 = ☐ × 7. Is ☐ the number of groups?" → "35 equals blank times 7. Is blank the number of groups?" Unit 1 asks the same kind of question with the article: "12 ÷ 6 = ☐. Is the blank the number of cups?"
- **Breaks:** traps §8 ("The sentence calls it 'the blank'"); checklist "Blanks" (grade 3 and up).
- **Rewrite:** "35 = ☐ × 7. Is the blank the number of groups?"; explains "Yes! The blank is the number in each group." / "Right! The blank is the number of groups."; Test explain "The blank is the number of groups." Leave the ☐ inside the equation as it is.

**E4-47 · Minor · Watch captions use "?" as a noun: "The what number is 4"** *(carried in with the merge)*
- **Where:** `UnknownFactor.tsx:58` (Watch "24 ÷ ? = 6", last frame) and `:80` (Watch "20 = 4 × ?", `given` frame). `<Q />` is read as "what number".
  - App: Division and Missing Numbers → Explore → Watch, the 3rd and 4th examples (every visit, and every Look here that opens them).
- **Text / spoken:**
  - "4 groups of 6. The ? is 4: 24 ÷ 4 = 6." → "4 groups of 6. The what number is 4: …"
  - "4 × ? is 4 groups of ?. Share 20 into 4 groups." → "4 times what number is 4 groups of what number."
- **Breaks:** traps §8 (symbols the voice must say). `totalScene` already fixes the same caption with a `speak` override ("The missing number is 36."), so the two captions disagree.
- **Rewrite:** `:58` "4 groups of 6. The missing number is 4: 24 ÷ 4 = 6." `:80` "4 × ? means 4 groups. Share 20 into 4 groups." (Or keep the picture text and add `speak`: "4 times what number means 4 groups. Share 20 into 4 groups.")

**E4-48 · Polish · Small Unit 2 lines**
- **a.** Tab name "How many groups? Divide" (`UnknownFactor.tsx:312`). Its partner "How many groups? Times" was dropped, so "Divide" now reads like an order. The step itself asks the student to skip count. → "How many groups?"
- **b.** "What is 28 ÷ 7? ☐" (Check Q2 `:175`, Practice `:392`) is spoken "What is 28 divided by 7? blank". The blank comes after the question. → "Now find it: 28 ÷ 7 = ☐".
- **c.** The Key Idea writes the same words two ways: "think of a × fact" (`:690`, `:695`) and "One times fact gives two division facts" (`:693`). Both sound the same aloud. Write "times fact" both times on screen; the titles can keep "×".

### Unit 4: Two-Step Word Problems

**E4-49 · Minor · The "you worked out" reason and the hint say the same thing twice, in two different ways** *(new, from decision 5)*
- **Where:**
  - Reason (`worked`): `TwoStepWordProblems.tsx:345, 444, 541` and Check Q4 `:233`.
  - Hint: `:341, 440, 537`. Check nudge: `:231`.
  - App: Two-Step Word Problems → Practice → any tab. In the equation step, write "24 − 9" style (step 1 worked out) and press Check.
  - How often: every equation step that is missed this way. Mr. Lee names it the hardest part.
- **Text after one miss (feedback, then the hint):**
  - Feedback: "You worked out 6 × 4 = 24. Write 6 × 4 instead: the equation keeps every number from the story."
  - Hint: "6 bags of 4 is 6 × 4. Write 6 × 4, not 24. Then take away 9."
  - That is 5 sentences, and the same idea is said twice. "Worked out" is a phrasal verb this lab uses nowhere else. "The equation keeps every number from the story" is an abstract sentence after a colon, and it doesn't use the prompt's own cue, "Use the numbers from the story".
  - The hint's "not 24" also gives step 1's answer before step 1 is asked, to students who never wrote 24.
- **Breaks:**
  - `english-learners.md` (phrasal verbs: "work out" only if it is the lab's one word for calculate).
  - Checklist "A taught cue keeps its words".
  - Checklist §5 (how much to read after one miss; grade-2 file: feedback is 1 short sentence).
  - Self-learning hints (point at the answer, but don't hand out the next step's).
- **Rewrite (keeps the reason Mr. Lee asked for, and the "6 ×" written in by the hint):**
  - Reason: "24 is not in the story. Use the numbers from the story: 6 × 4." (divFirst: "6 is not in the story. Use the numbers from the story: 30 ÷ 5.")
  - Hint (multFirst / anotherStep): "6 bags of 4 is 6 × 4. Keep 6 × 4 in the equation. Then take away 9." (divFirst: "Ben shares 30 into 5 baskets: 30 ÷ 5. Keep 30 ÷ 5 in the equation. Then what happens?")
  - Check Q4 nudge: "6 packs of 9 is 6 × 9. Keep 6 × 9 in the equation. Then he gives 21 away."

**E4-50 · Minor · A story number equals the hint's "not" number: "Write 8 × 3, not 24. Then add 24."** *(new)*
- **Where:** `dwLogic.ts:290–304` (`drawMultFirst`, "+" stories: c can equal T = G × S) and `:320–324` (`drawDivFirst` "+": c can equal S).
  - App: Two-Step → Practice → "Groups, then more or less" or "Do you need another step?" with an adding verb. Also "Share, then one more step" with "puts … more". The same draws reach the Test and Module Test.
  - How often: 1.6% of "+" groups-first draws, and 0.5% of "+" share-first draws (200,000-draw run).
- **Text:** story "Ben has 8 cups of 3 marbles. He finds 24 more."; hint "8 cups of 3 is 8 × 3. Write 8 × 3, not 24. Then add 24."; wrap-up "24 + 24 = 48." The `worked` reason can never fire here, because 24 is a story number.
- **Breaks:** `grade-3.md` → Limits (no extra or doubled numbers until the skill is solid); Mr. Lee's 2026-12-09 rule that every number in a story is different (color coding).
- **Rewrite:** in both generators, also skip c === T (groups first) and c === S (share first). With E4-49's hint ("Keep 8 × 3 in the equation"), the line would stay true anyway.

**E4-51 · Minor · The sign picker is read as a 22-word run of sign names** *(new, shared `SignPick`)*
- **Where:** `shared/components/SignPick.tsx:43` (`data-tts-say={"choose +, −, ×, or ÷"}`). `reading.ts` reads an empty number box as "blank".
  - App: Two-Step → Practice → any equation step (speaker icon / auto-read; the step prompt reads its input row through `alsoRead`); the Test equation items.
  - How often: every equation step, at least once (more after a "Show hint" re-read).
- **Text / spoken (empty row):** "blank choose plus, minus, times, or divided by blank choose plus, minus, times, or divided by blank equals kay". There is no pause between the parts, and "or divided by" with no numbers is hard to follow.
- **Breaks:** traps §8 ("No bare signs inside a sentence … the voice turns each sign into its full phrase"); checklist "How it sounds"; screen load (spoken before the student can act).
- **Rewrite:** give the empty picker `data-tts-say="sign,"`, so the row reads "blank, sign, blank, sign, blank equals kay." A picked sign already reads as itself ("times"). The prompt and the four visible buttons carry the choices.

**E4-52 · Minor · "altogether" is new in this app and never taught** *(new, from decision 5)*
- **Where:**
  - Check Q1 `TwoStepWordProblems.tsx:100` ("How many marbles are in the bags altogether?").
  - Practice step 1 `:351, :520`.
  - Test `TwoStepWordProblemsTest.tsx:37, :125`; Module Q20, Q22.
  - How often: every two-step problem.
- **Text:** "Step 1: How many cookies are on the plates altogether?"
- **Breaks:** checklist §3 "Untaught words". No earlier list (MG2, MG5, MG7 Multiplication) or this lab's list has *altogether*. `grade-2.md` → Watch for ("in all, altogether, left are idioms; teach them"); `english-learners.md` (*altogether* is on the phrasal-verb/idiom list). Unit 2 of this lab says "in all" for the same idea.
- **Rewrite (keeps Mr. Lee's word):** link it once, where it first appears. Check Q1 first follow-up: "How many marbles are in the bags altogether? Altogether means in all." Or put it in the Watch's step-1 caption: "35 stickers altogether: that is all of them, in all." Add *altogether* to `vocabulary.md` under Unit 4. If "in total" is also used later, teach it the same way, one word at a time.

**E4-53 · Polish · Prepositions and "share … by" in the share-first help**
- **a.** Show me `TwoStepWordProblems.tsx:433` (`second`) always says "puts 9 more in: + 9" and "takes 3 out: − 3", even for plates, where the story says "on 1 plate" / "off 1 plate". → `${she} puts ${c} more ${th.prep}: + ${c}` and `${she} takes ${c} ${th.prep === "on" ? "off" : "out"}: − ${c}` (as `eqWhy` already does at `:447`). (Checklist "Story pools carry their preposition".)
- **b.** Step 2 hint `:459` "Share the 10 by 5 friends." and reason `:462` "That is step 1. Now share by 5." → "5 friends share the 10." / "That is step 1. Now 5 friends share it." (This is the wording round 3 chose for the Check, E3-40 a.)

**E4-54 · Polish · Small Unit 4 lines**
- **a.** Check Q2 / Q3 follow-ups (`:150`, `:190`): "30 ÷ 5 ☐ 3 = n. Which sign goes in the second blank?" Only one blank is on screen. → "Which sign goes in the blank?"
- **b.** Key Idea `:613` "Use a letter for the number you want." → "Use a letter for the number you need to find."
- **c.** Test `TwoStepWordProblemsTest.tsx:95` (share twice) keeps "Call it n." at the end of line 1. `equationQuestion` (`:56`) puts it at the start of line 2. Use one place: line 2 "Call it n. Write one equation for the whole story."

### Unit 1: What Division Means

**E4-55 · Polish · Practice and Test name the new equation question differently**
- **a.** Practice asks "Which equation tells the story?" (`WhatDivisionMeans.tsx:265`). The Test asks "Which one tells the story?" (`WhatDivisionMeansTest.tsx:76`). → Test: "Which equation tells the story?"
- **b.** The pick's explain stays on screen ("24 ÷ 4 = ☐. It shares 24 into 4 jars."), and then the next prompt starts with the same equation ("24 ÷ 4 = ☐. How many shells go in each jar?"). → explain "Yes! It shares 24 into 4 jars." (`:276`, and the "Make groups" / "Rows" explains `:322, :339, :391, :405`: "Yes!" alone is enough there).

### Lab-wide

**E4-56 · Minor · `vocabulary.md` does not match the 4-unit lab**
- **Where:** `_planning/Grade-3/DivisionAndWordProblemsLab/vocabulary.md`.
- **Problems:**
  - The header still lists 5 units and 3.OA.4 as Unit 4.
  - "Unit 2: Division and Missing Factors" should be "Division and Missing Numbers".
  - "Unit 4: Find the Missing Number" should be merged into Unit 2: "missing number / the blank", "total (comes first)", "Now this one". Drop "How many groups? Times".
  - Unit 5 rows 62, 63 and 65 (about right / nearest ten, "Now the real answer", "Use the nearest tens") and row 64 ("Which one did X do?") were removed with estimation. The Unit 1 row "round … rounding says the nearest ten" and the "avoids" row for rounding no longer apply.
  - Missing new words: "Which equation tells the story?" (U1), "Fill in the blanks" and the "N = 5 groups of C + …" sentence (U3), "Write one equation for the whole story. Use the numbers from the story." (U4), and "altogether" (E4-52).
- **Breaks:** builder "Vocabulary list" (the fixer updates it when a fix adds, removes or renames a taught word).

**E4-57 · Polish · Home page lists the units out of order**
- **Where:** `MG7_DivisionAndWordProblemsLab.tsx:135`.
- **Text:** "Share equally and make equal groups. Think of a × fact to divide. Learn the division facts. Find the missing number. Then solve two-step stories." "Find the missing number" is now Unit 2, before the facts.
- **Rewrite:** "Division and Word Problems. Share equally and make equal groups. Think of a times fact to divide, and find the missing number. Learn the division facts. Then solve two-step stories."

---

## 4. What's working well

- **The letters now sound right.** "Call it ess", "Call it kay", "kay equals blank", "6 times 9 minus 21 equals ess". Letters glued to a word stay as they are ("Ella's", "e.g.", the "s" of a plural), and so does a letter after a number ("5 m"). Only n, k, p and s appear (one letter per story pool), and every story names its letter right before it is used.
- **"Story A" is said as the letter** ("Story eigh: …", "In Story eigh, what does 5 count?"). A lowercase article "a" is untouched.
- **"− 21" after a colon is "minus 21", not "negative 21"** (in the Check Q4 show-it and every share-first Show me).
- **The new groups sentence reads cleanly:** "56 equals 5 groups of 7 plus blank groups of blank equals blank groups of 7". The grammar handles 1 ("1 group of 8", "☐ group of 7"), with one exception (E4-43). The "Fill in the blanks." instruction is short.
- **"Which equation tells the story?"** is one short question in every Unit 1 Practice kind. Its hints teach the situation ("Sharing is dividing. The total comes first."), not a keyword.
- **Unit 2 claims:** "Sam says 28 ÷ 7 = 5. Is he right?" → "Check Sam: is 7 × 5 equal to 28?" → "Right! 7 × 5 is 35, not 28." Every line is short, and the pronoun matches the name.
- **Two-step stories** keep grade-3 limits. There are 3 sentences, then "Call it n." The question comes last, in time order, with active verbs. Step 1 says "altogether" as Mr. Lee asked. The one-step distractor ("He loses 17 pencils.") is about something else, so no verb means "another step".
- **Generated grammar:** about 36,700 lines with no "1 groups/rows/bags", no "the box", no a/an slip, and no doubled word.

## 5. Out of my lane (for the curriculum checker)

- **Unit 3 Practice still shows "56 ÷ 7 = ?" right above "Start with a fact you know. 5 × 7 = ☐".** It is the problem's story, not the step prompt. The decision says the ÷ is never printed next to its own × question, and the student who typed 7 may still read across. (E4-42's reason fixes only what the student hears after the slip.)
- **"56 = 5 groups of 7 + ☐ groups of ☐" can be filled two ways.** "3 groups of 7" and "7 groups of 3" both make 21, but the boxes are graded one by one. The engine says "Not a match" for the true "7 groups of 3".
- **Unit 3 Test: a blank for the divisor C is always shown elsewhere.** The end of the sentence prints "groups of 7", so that blank is free.
- **The 5-box equation row shows the shape** (number, sign, number, sign, number). A student who would write "24 − 9 = n" can't press Check. That may be the help Mr. Lee wants; it is worth a look.
- **The Unit 1 Test never asks the equation pick** that Practice now asks first. Its "Which one tells the story?" item has full equations.
- **Still not seen on screen:** the one-line equation, the hint fill ("6 ×" locked) and `EquationCheck` at iPad sizes (see §7).

## 6. Guideline gaps (proposals; I did not edit the files)

1. **`math-language-traps.md` §8**, after "No bare signs inside a sentence": "A sign picker is read as one short word. An empty picker says 'sign', so a row reads 'blank, sign, blank, sign, blank equals n', not every sign's name. (MG7 Division round 4, 2026-12-09; all grades.)"
2. **`checklist.md` §3 ("One name per part")**: "When a lesson renames a picture's parts ('rows' to 'groups'), one Watch line links the two words ('Each row is a group of 7.'). Every caption, hint, Look here and Key Idea for that picture then uses the new word. (MG7 Division round 4; grades 3–5.)"
3. **`checklist.md` "Why lines stop before the answer"**: "A reason for the wrong number in a 'fact you know' box never confirms the number as the final answer ('That is the answer to 56 ÷ 7') or states the next box's answer ('36 is 9 groups of 4'). Say what the box asks: 'That is not 5 × 7.' (MG7 Division round 4; all grades.)"
4. **`math-language-traps.md` §8 ("?" → "what number")**: "A '?' that is spoken 'what number' can't be a noun. Write 'the missing number is 4', not 'The ? is 4'. (MG7 Division round 4; all grades.)"
5. **`checklist.md` "Generated text"**: "A hint that says 'not 24' needs a story with no 24 in it. Brute-force every number a hint or reason names against the story's own numbers. (MG7 Division round 4; all grades.)"
6. The earlier rounds' open proposals (round 3 §6) are still waiting for Stage 6. I did not repeat them.

## 7. What I could not check

- **The new screens in a browser.** This covers the one-line equation, the sign picker folding, the hint fill and `EquationCheck` at iPad sizes. I took no screenshots this round. The read-aloud of the equation row (E4-51) is worked out from `reading.ts` and `SignPick.tsx`, not heard.
- **Real iOS / Safari and Windows speech for "eigh"** (the new spelling for "A"). On some voices it might be spelled out or said "ee". Someone should listen once on an iPad: "Story A", "9 a.m.", "Call it s".
- The Watch captions were read from code, not played.
- Real students.
