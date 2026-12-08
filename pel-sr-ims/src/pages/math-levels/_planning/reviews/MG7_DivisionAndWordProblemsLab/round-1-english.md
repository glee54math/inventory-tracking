# MG7 Division & Word Problems: English check, round 1

- **Lab:** MG7 Division & Word Problems (`MG7/MG7_DivisionAndWordProblemsLab.tsx`, `MG7/DivisionAndWordProblemsLab/`).
- **Round:** 1 (full review). **Date:** 2026-12-06. **Reviewer:** math-lab-english-checker.
- **Grade assessed:** 3rd (students working at that level, any age, iPad, read-aloud on, iPad keyboard). Text a student reads alone (Tests, words-first Practice draws) was also held to the **2nd-grade** file (12 words, no passive, no relative clauses).
- **Checked against:** `grade-3.md`, `grade-2.md`, `checklist.md` (with the 2026-12-04 and 2026-12-05 additions), `math-language-traps.md`, `english-learners.md`, builder "Audience and language" + "Read-aloud", the approved plan (`mockup/index.html` + `mockup/answers.json`: 1A–14A except 8B; 3A = teach "divide" and ÷, say "quotient" once, never ask dividend / divisor), `round-0-build.md`, this lab's `vocabulary.md` and MG7 Multiplication Foundations' `vocabulary.md` (its `LAB_NEEDS` parent; "groups of", "in each", "times fact", "turn it", "square").
- **Assumptions:** "Call it s" / one equation for the whole story is kept on purpose (8B). The rounds-of-sharing picture and "Is it about right?" by rounding are approved (1A, 9A); I only report the **words** they use. "Kai" and the other story names are not reported (could not hear them on iOS).
- **How:** `node scripts/english-check.cjs --grade 3` on the shell and the lab folder: 404 strings, 0 over 15 words, 34 flags (all read). Then a scratch esbuild bundle ran every Practice bucket 300 times and every unit Test 200 times: 26,549 distinct sentences, searched for grammar slips ("1 rows", "1 tens", letters, passives) and read by sample; 0 sentences over 15 words. Then `speakableText()` on a sample of every symbol and letter. Then every Watch caption, Now you try line, Check line, Key Idea and the shell, in the order a student meets them.

---

## 1. Verdict

**Not ready yet: 0 Blockers, 8 Majors.** The sentences are short (0% over the limit anywhere in generated text) and the word problems are all grade-3 types (equal groups and arrays, group size unknown, number of groups unknown, two steps in time order).
- The biggest problem is a word with **two meanings in one lab**: "round" means one deal of the sharing in Unit 1 ("One round uses 4") and "round to the nearest ten" in Unit 5, and both are on Unit 5 screens.
- Next: the ÷ sign used as a word is **spoken "divided by"** ("10 timed divided by facts", "two divided by facts"); the letter for the unknown is **"a"** for apples (heard as the word "a"); Unit 5 stories and Tests are **passive** ("30 apples are shared equally…"); and several help lines and explain lines **say the answer** of the step the student is on or the next one.

## 2. Scorecard

Length = share of sentences over the grade-3 limit (15 words), from the script and the generator run.

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | — | Weak ("÷ Fact Warm-up", "10 timed ÷ facts") | Strong |
| U1 What Division Means | Strong (0%) | OK ("3 is the plates"; one passive Test item) | Weak ("round") | Strong | OK ("We write… We say…" heard twice; "with ÷") | OK (Test "Two stories" item: 5 sentences, 37 words) |
| U2 Division and Missing Factors | Strong (0%) | OK (equations as subjects; "1 rows") | OK ("Factors" in the title) | — | OK ("What number?" twice; "two ÷ facts") | Strong |
| U3 Division Facts | Strong (0%) | OK ("Skip count 7 fives", "Double what number…") | Strong ("quotient" once, as 3A) | — | Weak (type name "÷ 1, 2, 5 and 10, and 0") | OK (5-line Key Idea) |
| U4 Find the Missing Number | Strong (0%) in text; the Key Idea's first sentence is 25 words when spoken | Weak (Key Idea; "groups of 6" for 6 × ☐) | OK ("operation" untaught) | — | OK ("(×)", "(÷)" in type names) | OK |
| U5 Two-Step Word Problems | Strong (0%) | Weak (passive stories) | Weak ("round", "the unknown") | OK (types and steps right; 3 Check stories have no question) | Weak (letter "a"; "c" heard as "see") | OK (Check Q1: 5 sentences) |
| Module Test | Strong (0%) | Weak (passive stories reach it: share twice, "Some … are shared", "19 are given away") | OK | OK | Weak (letter "a") | OK |

---

## 3. All findings

### All units

**E1-01 · Major · "round" has two meanings in one lab** — *Needs Mr. Lee's decision*
- **Where:** sharing turn: `diagrams/dwScenes.tsx:126` ("Give 1 to each bag. One round uses 3."), `:1048` (Unit 5 "Each round uses 4"), `diagrams/NowYouTry.tsx:67,71`, `units/WhatDivisionMeans.tsx:41,66,71–73,77,81,83,137,139,266–267,408`. Rounding: `dwScenes.tsx:1131`, `units/TwoStepWordProblems.tsx:41,46,495,563`, `units/TwoStepWordProblemsTest.tsx:96`.
  - App: MG7 → Division & Word Problems → What Division Means → Explore (left Watch example, step 2) and Check Q1; then Two-Step Word Problems → Explore: the tab "Share, then share again" says "Each round uses 4", and the side example "Is it about right?" says "Round each number to the nearest ten."
  - How often: every Unit 1 Watch, Check Q1/Q3, every "Share equally" Practice hint and Show me (about 1 in 4 Unit 1 draws); every Unit 5 estimate item (1 in 4 Practice draws, 2 Test items, 1 Module Test item).
- **Text:** "20 apples, 4 baskets. One round gives 1 to each basket. How many apples does one round use?" … "Is the answer about right? Round each number to the nearest ten."
- **Breaks:** `math-language-traps.md` §1 (teach the math meaning; avoid the everyday meaning in the same lab); `grade-3.md` → Watch for ("Round also means circle-shaped"); `english-learners.md` (one word, one idea).
- **Why it matters:** "round" is a taught grade-3 math word (rounding, MG6). Here it first means "one turn of dealing", and then, in Unit 5, the rounding meaning comes back. On Unit 5's Watch both are one tab apart.
- **Options:**
  - **A (recommended):** keep "round" for the sharing (it is in the approved mockup), and never say "round" for rounding in this lab: "Is it about right? Find the nearest ten." / "48 is about 50. 19 is about 20." (Key Idea: "Then check: find the nearest tens. Is your answer about right?"; Test: "48 − 19. Use the nearest tens. About how much is it?").
  - **B:** keep "round" for rounding (it reaches MG8–MG9 estimation) and drop the noun for the sharing: "Give 1 to each basket. That uses 4." / "Each time we give 1 to each basket, we use 4." (no noun; longer).
  - Either way, add the choice to `vocabulary.md`.

**E1-02 · Major · The ÷ sign used as a word is spoken "divided by"**
- **Where (spoken text checked with `speakableText`):**
  - `MG7_DivisionAndWordProblemsLab.tsx:383` "Warm up first? 10 timed ÷ facts." → "10 timed divided by facts"; `:379` button "⚡ ÷ Fact Warm-up" → "divided by Fact Warm-up". App: Division Facts (or Units 4–5) → Practice, once the Check is passed.
  - `units/UnknownFactor.tsx:416` Key Idea "One × fact gives two ÷ facts." → "…gives two divided by facts." (every Unit 2 visit).
  - `units/FactFluency.tsx:349` Key Idea "Use the ÷ Fact Warm-up to get fast."
  - `units/FactFluency.tsx:223` Practice type "÷ 1, 2, 5 and 10, and 0" → "divided by 1, 2, 5 and 10, and 0". This one also **reads as dividing by 0**, which the lab never does (6A).
  - `units/WhatDivisionMeans.tsx:43` Look here "We write it with ÷." → "with divided by"; `:462` goal "Then write it with ÷."
  - `units/DeterminingUnknown.tsx:273–274` type names "How many groups? (×)" / "(÷)" → "How many groups? divided by" (brackets are silent, traps §8).
- **Breaks:** `math-language-traps.md` §8 (no bare signs inside a sentence; brackets are silent); checklist §3 "How it sounds".
- **Rewrite:** say the word, keep the sign for equations. "Division Fact Warm-up" / "Warm up first? 10 timed division facts." / "One times fact gives two division facts." / "We write it with the division sign." / goal "Then write it with the division sign: ÷." with `data-tts-skip` on the bare ÷, or end the sentence before it / types "Easy facts: 1, 2, 5, 10 and 0" (or "÷ 1, 2, 5, 10, and 0 ÷ a number"), "How many groups? Times" / "How many groups? Divide" (or "Missing groups: × fact" / "Missing groups: ÷ fact" with `data-tts-say`). (The × sign is fine: "times fact" is taught in MG7 Multiplication.)

### Unit 5: Two-Step Word Problems

**E1-03 · Major · The letter for the unknown is "a" (apples) or "c" (cookies, crayons)**
- **Where:** `units/TwoStepWordProblems.tsx:273` (`letterOf = th.many[0]`, used at :281, :338, :406, :491) and `units/TwoStepWordProblemsTest.tsx:18` (`x: th.many[0]`).
  - App: Two-Step Word Problems → Practice → "Groups, then more or less" or "Share, then one more step" with apples; Unit 5 Test "Which equation tells the whole story?", "letter" and "share twice" items; Module Test.
  - How often: about 1 in 7 stories get "a", 2 in 7 get "c"; 74 of the generated "Call it" sentences were "Call it a."
- **Text:** "Kai has 5 baskets of 4 apples. He gives away 7. How many apples are left? Call it a." … "Step 2: 5 × 4 − 7 = a. a = ☐". Spoken: "…Call it a. … equals a. a equals blank" — the voice says the article "uh". "c" is heard as "see / sea".
- **Breaks:** `math-language-traps.md` §2 (homophones), §8 (a capital letter as a name; here a lowercase one, which the letter-A rule does not catch); `grade-3.md` → Math words ("a letter standing for the unknown").
- **Rewrite:** pick the letter from a list of letters that are not words and don't sound like words, e.g. the thing's first letter only when it is in {s, m, p, k, n, t, f}, else **n**: stickers s, shells s, marbles m, pencils p, apples **n**, cookies **n**, crayons **n** (Check Q3 already uses k, the Watch s). Use the same helper in the Practice and the Test file.

**E1-04 · Major · Passive stories in Unit 5, its Test and three other Test items**
- **Where:**
  - `units/TwoStepWordProblems.tsx:387` + `:340` (Practice "Share, then one more step"): "30 apples **are shared** equally into 5 baskets. Then 2 **are taken** from 1 basket. How many are in that basket now? Call it a." / "Then 1 basket **is shared** equally by 3 friends."
  - `:124`, `:135` (Check Q2): "30 apples are shared equally into 5 baskets." / "1 basket is shared by 3 friends."
  - `diagrams/dwScenes.tsx:1036`, `:1063` (Watch tab "Share, then share again", Check Q2 show-it): "Then 1 plate is shared by 3 friends." / "Step 2: 1 plate of 6 is shared by 3 friends."
  - `:561` Key Idea "3 boxes of 4, then 2 **are eaten**".
  - `:492` (Practice "Is it about right?" picture line): "She added. 19 **were given away**."
  - Tests: `TwoStepWordProblemsTest.tsx:70–71` (share then), `:81` (share twice, hard, words only), `:132` ("4 jars of 8 shells. 19 **are given away**. Kim says…"); `DeterminingUnknownTest.tsx:56` ("Some cookies **are shared** equally on 4 plates…", hard, words only); `WhatDivisionMeansTest.tsx:73` ("24 cookies are shared equally. Each of 4 plates gets 6."). All reach the Module Test except `WhatDivisionMeansTest.tsx:73`.
  - How often: 1 in 4 Unit 5 Practice draws, 1 of 4 Unit 5 Check questions, 3 of 10 Unit 5 Test items, 1 of 10 in Units 1 and 4, 3 of 25 Module Test items.
- **Breaks:** `grade-3.md` → Grammar (passive voice "not yet / keep rare", its own example is "24 apples are shared by 4 friends"); `grade-2.md` → Grammar (not yet, for read-alone Test text); traps §6 item 2. Unit 1 already teaches the active form ("Share them equally into 3 bags").
- **Rewrite (active, a person does it, time order):**
  - "Kim shares 30 apples equally into 5 baskets. Then she takes 2 apples out of 1 basket. How many apples are in that basket now? Call it n."
  - "Kim shares 30 apples equally into 5 baskets. Then 3 friends share 1 basket equally. How many apples does each friend get? Call it f."
  - Check Q2: "Share 30 apples equally into 5 baskets. Step 1: 30 ÷ 5 = ☐" → "3 friends share 1 basket. One equation: 30 ÷ 5 ÷ 3 = f. f = ☐"
  - Key Idea: "3 boxes of 4 cookies. Sam eats 2. 3 × 4 − 2 = n."
  - Picture line: "She added. She gave 19 away."
  - Tests: "Kim has 4 jars of 8 shells. She gives away 19. She says 13 are left. Is that about right?" / "Kim shares some cookies equally on 4 plates. Each plate gets 6. How many cookies does she share?" / "Kim shares 24 cookies equally on 4 plates. Each plate gets 6. Which one tells the story?"

**E1-13 · Minor · Three Check stories have no question, and the letter is not named** (see Minor list below; kept here for the unit order)

### Units 1–3: explain lines and help lines that say the answer

**E1-05 · Major · An explain line that stays on screen says the next step's answer**
- **Where (Practice; the finished step's explain stays above the next step):**
  - `units/UnknownFactor.tsx:279` "Is it right?" when the claim is right: "Yes! 5 × 6 = 30." → next step "Check Ana's answer: 5 × 6 = ☐" (answer 30). About 1 in 8 Unit 2 draws.
  - `units/UnknownFactor.tsx:364` "The same 3 numbers" when the answer is No: "Right! 24 ÷ 6 = 4, not 6." → next step "24 ÷ 6 = ☐" (answer 4). About 1 in 8 Unit 2 draws.
  - `units/FactFluency.tsx:292` "One more row" when the claim is right: "Yes! One more row: 28 ÷ 4 = 7." → next step "28 ÷ 4 = ☐" (answer 7). About 1 in 12 Unit 3 draws.
  - `units/WhatDivisionMeans.tsx:316` "Make groups" when the answer is No: "Right! 3 is the plates. Each plate has 6." → next step "…18 ÷ 3 = ☐" (answer 6). About 1 in 8 Unit 1 draws.
- **Breaks:** checklist §3 Giveaways ("A finished step's explain line stays on screen, so it must not state the next step's answer"; "Praise and explain giveaways").
- **Rewrite:** "Yes! Ana is right." / "Right! That is not the same fact." / "Yes! One more row is one more." / "Right! 3 is the number of plates."

**E1-06 · Major · Check "why" lines, nudges and Practice prompts/hints that state the answer**
- **Where:**
  - `units/FactFluency.tsx:101` Unit 3 Check Q2 "8 ÷ 1 = ☐" why for 1, 7, 0: "1 is the group. All 8 go in it." / "Nothing is taken away. All 8 go in 1 group." / "All 8 go in the 1 group." — each says 8.
  - `:112` Check Q2 "0 ÷ 8 = ☐" why for 1: "There is nothing to share. Each group gets nothing."
  - `:177` Check Q4 "36 ÷ 9 = ☐" nudge: "9 rows of 4 is 36. 36 in 9 rows: how many in each?" — says 4.
  - `:255` Practice "The other way" hint: "${R} rows of ${Cn} is ${N}. ${N} in ${R} rows: how many in each row?" — says the answer Cn (every Unit 3 strategy draw that is not 0, 1 or a square).
  - `units/UnknownFactor.tsx:366` Practice "The same 3 numbers" step 2 hint: "4 rows of 6 make 24." for "24 ÷ 6 = ☐" (answer 4).
  - `dwLogic.ts:165–166` Practice prompts and hints for n ÷ 1 and 0 ÷ n: "7 ÷ 1. All 7 go in 1 group. How many are in the group?" (hint "1 group gets all of them."); "0 ÷ 5. There is nothing to share. How many go in each group?" (hint "No dots. Each group gets nothing.").
  - App: Division Facts → Explore → Check Q2 and Q4; Practice "÷ 1, 2, 5 and 10, and 0" (about 1 in 4 of its draws are n ÷ 1 or 0 ÷ n).
- **Breaks:** builder "A wrong-answer message must not state the answer"; checklist §3 Giveaways; memory rule "Self-learning hints" (Practice hints may point strongly, but don't give the answer right away). MG7 Multiplication round 1 E1-02 was the same pattern (rated Major there).
- **Rewrite:** Q2 why: "1 is the group. How many go in it?" / "Nothing is taken away. Put them all in 1 group." / "Share 8 into 1 group. Count what is in it."; "0 ÷ 8" why 1: "There is nothing to share. What does each group get?"; Q4 nudge and :255 hint: "36 in 9 rows. Skip count rows until you reach 36. How many in each row?" (or "Think: 9 × ☐ = 36."); :366 hint: "Rows of 6 make 24. Count the rows."; dwLogic: "7 ÷ 1. Share 7 into 1 group. How many are in the group?" (hint "Put every dot in the 1 group. Count them.") and "0 ÷ 5. Share 0 into 5 groups. How many go in each group?" (hint "Are there any dots to share?").

### Unit 4: Find the Missing Number

**E1-07 · Major · "6 × ☐ = 30" is called "groups of 6", against the lab's own words**
- **Where:** `units/DeterminingUnknown.tsx:286` (`form === "boxSecond"`) with the step at `:300–305`: prompt "6 × ☐ = 30. What goes in the box?", hint "How many groups of 6 make 30?", Show me "5 groups of 6.", explain "5 × 6 = 30." Also `units/UnknownFactor.tsx:318–326` ("Which × fact helps?" with the box second: Show me "That is 5 6s.").
  - App: Find the Missing Number → Practice → "How many groups? (×)" (1 in 3 of its draws). The same unit's "The total comes first" asks "30 = 6 × ☐. Is ☐ the number in each group?" and its hint says "6 × ☐ is 6 groups of ☐."
- **Breaks:** `english-learners.md` (one idea, one word, the same every time); checklist §3 "Text vs. picture" and "One name per part"; the Key Idea at `:484` ("A × fact is groups × in each") and MG7 Multiplication decision 5A (the first number is the groups).
- **Why it matters:** a student who learns "6 × ☐ is groups of 6" from this hint then gets the Unit 4 Yes / No ("Is ☐ the number in each group?") wrong, and the explain line "5 × 6 = 30" turns the equation around.
- **Rewrite (words):** hint "6 groups. How many in each group make 30? Share 30 into 6 groups."; Show me "30 shared into 6 groups is 5 in each."; explain "6 × 5 = 30." Unit 2 Show me: "That is 5 sixes." (The picture for this form draws groups of 6; see Out of my lane.)

**E1-08 · Major · Unit 4 Key Idea: a 25-word sentence with three equations as its subject; "operation" untaught**
- **Where:** `units/DeterminingUnknown.tsx:481` and `:486`. App: Find the Missing Number, the Key Idea box (every visit; read aloud by the shell).
- **Text:** "☐ × 3 = 12, 12 ÷ 3 = ☐ and 12 = ☐ × 3 all ask: how many 3s make 12?" Spoken: "what number times 3 equals 12, 12 divided by 3 equals what number and 12 equals what number times 3 all ask: how many threes make 12?" … "If the total is missing, multiply. To check, use the other operation."
- **Breaks:** `grade-3.md` → Limits (15 words; the script can't count it because the colored spans split it); checklist "Equations in sentences: an equation is never the subject"; traps §8 ("Put an equation in its own sentence"); "operation" is on no earlier vocabulary list and not taught here (checklist §3 Untaught words).
- **Rewrite:** "These three ask the same thing. ☐ × 3 = 12. 12 ÷ 3 = ☐. 12 = ☐ × 3. How many 3s make 12?" … "If the total is missing, multiply. Then divide to check."

### Minor

**E1-09 · Minor · "What goes in the box?" (15 student lines)**
- **Where:** `WhatDivisionMeans.tsx:186,191`; `UnknownFactor.tsx:142,224,323`; `UnknownFactorTest.tsx:25,37`; `FactFluency.tsx:162`; `DeterminingUnknown.tsx:119,162,300,426,429`; `DeterminingUnknownTest.tsx:77`.
- **Breaks:** checklist "Also check (2026-12-05) → Blanks" ("The sentence calls it 'the blank' … never 'the box'"; the voice says "blank"). In this lab "box" is also a container ("Ben has 4 boxes of 6 pencils", "How many pencils go in each box?"). MG7 Multiplication fixed the same line in round 1 (E1-08).
- **Rewrite:** "☐ × 5 = 45. What goes in the blank?" or ask the meaning: "☐ × 5 = 45. How many groups?"; "4 is the rows. The blank is how many in each row."; Show me "6 groups of ☐: the blank is the number in each group."

**E1-10 · Minor · Equations as the subject of a sentence**
- **Where:** `UnknownFactor.tsx:321` "☐ × 6 = 30 helps."; `DeterminingUnknown.tsx:141` "Yes! ☐ × 5 = 35 and 35 ÷ 5 = ☐ ask the same thing.", `:292` "☐ × 6 = 30 asks the same thing.", `:297` "…and 30 ÷ 6 = ☐ ask the same thing.", `:201` "Yes! 7 × 4 = 28 checks it.", `:343`; `UnknownFactorTest.tsx:97`; `WhatDivisionMeans.tsx:441` "Both are 15 ÷ 3 = 5."
- **Breaks:** checklist 2026-12-05 "Equations in sentences".
- **Rewrite:** "Yes! This one helps: ☐ × 6 = 30." / "Yes! They ask the same thing." / "Yes! This fact checks it: 7 × 4 = 28." / "Both stories are 15 ÷ 3. Both answers are 5."

**E1-11 · Minor · "3 is the plates" (a number "is" a set of things)**
- **Where:** `dwScenes`-based captions and lines: `WhatDivisionMeans.tsx:34,99,111–112,121,138,165,269,315–316,323`; `NowYouTry.tsx:94,97`; `UnknownFactor.tsx:77,236` ("5 is the rows"); `FactFluency.tsx:112,178` ("8 is the groups", "9 is the rows"); `TwoStepWordProblems.tsx:129,352`.
- **Breaks:** `english-learners.md` (same pattern every time): the Yes / No asks "Is 3 **the number of** plates?", and the answer lines say "3 is the plates". EL readers decode by pattern; the short form is not standard English.
- **Rewrite:** "3 is the number of plates." / "Here 4 counts the plates." (matches the Check's "what does 5 count?").

**E1-12 · Minor · Generated grammar slips**
- **Where and text (from the 26,549-sentence run):**
  - `UnknownFactor.tsx:282` "1 rows of 7. Skip count by 7s." (claim R − 1 = 1); also the prompt "Check Ana's answer: 1 × 7 = ☐". Unit 2 Practice "Is it right?" and Test.
  - `TwoStepWordProblems.tsx:497` "4 tens take away 1 tens." (Practice "Is it about right?", hint, whenever the given-away number rounds to 10).
  - `dwScenes.tsx:233,235` "Fill the next bags: 10, 20." when only 1 bag is left (groups of 2 total; Unit 1 "Make groups" and Unit 4 Show me / Look here).
  - `UnknownFactor.tsx:326` Show me "That is 5 6s." (spoken "five sixes", but read as "5 6s").
- **Breaks:** builder "Generated sentences must be grammatical for every value"; checklist "plurals from a stored plural… a singular case".
- **Rewrite:** `plural(claim, "row")` → "1 row of 7"; `plural(R2 / 10, "ten")` → "1 ten"; "Fill the next bag" when G − 1 = 1 (`G - 1 === 1 ? th.box : th.boxes`); "That is 5 sixes." (`nsWord`).

**E1-13 · Minor · Unit 5 Check stories with no question or a letter that is never named**
- **Where:** `TwoStepWordProblems.tsx:70` Check Q1: "Leo has 5 bags of 7 marbles. He finds 8 more. How many marbles does he have now? First find the marbles in the bags. Which way?" (5 sentences; the story question is in the middle; "Which way?" is vague), then `:107` "5 × 7 + 8 = m" with no "Call it m". `:124` Check Q2: no question at all, then "f" appears. `:184` Check Q4: "Max has 6 packs of 9 cards. He gives away 21. Step 1: 6 × 9 = ☐" (no "How many cards are left?"). Practice "Do you need another step?" (`:411–417`) and Test `equationQuestion` / `anotherStepQuestion` (`TwoStepWordProblemsTest.tsx:47,111`) use a letter the story never names.
- **Breaks:** `grade-3.md` → Word problems ("The question goes last and asks for one thing"); checklist §4; `english-learners.md` (same sentence pattern every time: the Watch and Practice end with "Call it s.").
- **Rewrite:** Q1 "Leo has 5 bags of 7 marbles. He finds 8 more. How many marbles does he have now? Call it m." then the step: "Step 1: find the marbles in the bags. Which one?"; Q2 "…How many apples does each friend get? Call it f."; Q4 "…How many cards are left?"; Practice/Test: end every story with "Call it ${x}." before the letter is used.

**E1-14 · Minor · Long words-only Test items**
- **Where:** `WhatDivisionMeansTest.tsx:109` (Unit 1 Test and Module Test, hard): "Story A: share 15 stickers equally into 3 bags. Story B: put 3 in each bag. Both answers are 5. In Story A, what does 5 count?" (5 sentences, 37 words, no picture; Story B has no total). `TwoStepWordProblemsTest.tsx:111` (Unit 5 Test ×2, Module Test): "…How many pencils are left? Step 1 is 4 × 6 = 24. Do you need another step?" (5 sentences; a question, a fact, a second question).
- **Breaks:** `grade-3.md` → Limits (word problem up to 4 sentences, question last); `grade-2.md` (2–3 sentences for read-alone text).
- **Rewrite:** "Story A: share 15 stickers into 3 bags. Story B: put 15 stickers 3 in each bag. In Story A, what does the answer count?" (the student need not be told both are 5; if kept, put it in its own line under the stories). "Ben has 4 boxes of 6 pencils. He gives away 9. 4 × 6 = 24. Is 24 the number left? / Do you need another step?" (story first, step 1 as its own line, one question last).

**E1-15 · Minor · Unit 2 title "Division and Missing Factors": "factor" is untaught** — *Needs Mr. Lee's decision* (he picked these names, 14A)
- **Where:** `units/UnknownFactor.tsx` unit `title`; rail, Home "Your path", Continue button, heading.
- **Breaks:** checklist §3 Untaught words ("Titles too"); MG7 Multiplication's vocabulary list avoids "factor / product" on purpose; `grade-3.md` → Watch for ("Factor isn't an everyday word for kids").
- **Options:** A: "Divide with a Times Fact" (the unit's own words); B: keep 14A and teach "factor" once in the Key Idea with a picture ("The numbers you multiply are factors.") — that is a second new word on a screen that already teaches ÷ facts.

**E1-16 · Minor · "We write 12 ÷ 3 = 4. We say 12 divided by 3." is heard as the same sentence twice**
- **Where:** `dwScenes.tsx:158` (Unit 1 first Watch example, last step, `sayDiv`); `WhatDivisionMeans.tsx:473` (Key Idea "We write 10 ÷ 2. We say 10 divided by 2.").
- **Breaks:** checklist "How it sounds": the voice reads the written sentence as "We write 12 divided by 3 equals 4", so the "We say" sentence adds nothing for a listener, and the ÷ sign is never named.
- **Rewrite:** keep the screen text; give the first sentence `data-tts-say="We write it with the division sign."` so the voice says: "We write it with the division sign. We say 12 divided by 3." (Key Idea likewise.)

**E1-17 · Minor · Unit 5 Key Idea: "the unknown" untaught; example without its noun**
- **Where:** `TwoStepWordProblems.tsx:559,561`.
- **Text:** "Write one equation for the whole story, with a letter for the unknown." / "3 boxes of 4, then 2 are eaten: 3 × 4 − 2 = n."
- **Breaks:** checklist §3 Untaught words ("unknown" as a noun is on no list; the Watch says "Call it s"); grade-3 Grammar (passive; covered in E1-04).
- **Rewrite:** "Some stories need two steps. Write one equation for the whole story. Use a letter for the number you want." / "3 boxes of 4 cookies. Sam eats 2. 3 × 4 − 2 = n."

**E1-18 · Minor · Practice type names and Watch labels a student can't decode**
- **Where:** `FactFluency.tsx:227` "Same number of rows" (the square facts: it means "as many rows as in each row"); `:201` pair label "56 ÷ 7, and 1 and 0"; `:33` Look here "Look here. Dividing by 1, and 0 to share."
- **Breaks:** checklist "Titles and stories: a Practice title asks what its story asks"; traps §1 note on labels.
- **Rewrite:** "Square facts (7 rows of 7)" ("square" is taught in MG7 Multiplication Unit 4); "56 ÷ 7, then ÷ 1 and 0 ÷"; spoken label via `data-tts-say` "56 divided by 7, then dividing with 1 and 0"; "Look here. Share into 1 group. Then share 0."

**E1-19 · Minor · Awkward strategy lines (Practice, Unit 3; Module Test reaches some)**
- **Where:** `dwLogic.ts:180` hint "Skip count 7 fives: 5, 10, 15 …"; `:167` prompt "14 ÷ 2. Double what number makes 14? ☐ + ☐ = 14"; `:169` "60 ÷ 10. 60 is how many tens?" (echo question); `dwScenes.tsx` (`divFactScene`, zero) "0 to share. Share it into 4 groups."
- **Breaks:** `english-learners.md` → Echo questions; grade-3 Grammar.
- **Rewrite:** "Skip count by 5s, 7 times: 5, 10, 15 …"; "14 ÷ 2. What number plus the same number makes 14? ☐ + ☐ = 14"; "60 ÷ 10. How many tens make 60?"; "Nothing to share. Share 0 into 4 groups."

**E1-20 · Minor · `vocabulary.md` is not in the board format and misses words**
- **Where:** `_planning/Grade-3/DivisionAndWordProblemsLab/vocabulary.md`.
- **Breaks:** builder → "Vocabulary list" (header with level, lab, grade, standards, "assumes known from"; one `## Unit N: Title` section per unit with the 4 columns word · how taught (file:line) · where used · notes; `## Shell / all units`; `## Words this lab avoids on purpose`; `## Findings`). The All Levels board reads those headings. The list is one flat table.
- **Missing or to note:** "divide / division" (Key Idea, Unit 1), "fact / times fact / division fact" (from MG7 Multiplication), "check it", "Story A / Story B", "in all" (from MG5), "column" (from MG5), "Call it s" / letter, "about" + "nearest ten" (from MG6), "operation" and "the unknown" (used, never taught: E1-08, E1-17), "factor" (title, E1-15), "the box / the blank" (E1-09), and the choice made in E1-01. "Avoided on purpose": dividend, divisor, remainder, per, factor/product.

### Polish

**E1-21 · Polish · Capital letters for stress:** `UnknownFactor.tsx:136` "What TIMES 5 is 45?"; `FactFluency.tsx:73` "How many MORE after 5?". Use bold lowercase (traps §8 all-caps note; the look found ~170 caps words before the rebuild). Rewrite: "What **times** 5 is 45?" / "How many **more** after 5?"

**E1-22 · Polish · "What number" is said twice:** `UnknownFactor.tsx:27` Watch start "32 ÷ 8 = ?. What number?" is spoken "32 divided by 8 equals what number. What number?" Rewrite: "32 ÷ 8 = ?" (alone), or "32 ÷ 8 = ? Let's find it."

**E1-23 · Polish · Small wording**
- `NowYouTry.tsx:106` "Now you try: you do the sharing." also heads the "Put 3 stickers in each bag" mode → "Now you try: you move the stickers."
- `TwoStepWordProblems.tsx:200` "54 is before he gives any away. 50 − 20 is about 30." → "He had 54 before he gave any away. About 50 − 20 = 30." (50 − 20 *is* 30).
- `DeterminingUnknown.tsx:199` "7 groups of 4 is ×." (spoken "is times") → "7 groups of 4 means multiply."
- `TwoStepWordProblems.tsx:430` hint 'Read the story again: "He has 9 stickers too." Does that change the pencils?' → "…Does that change how many pencils he has?"
- `WhatDivisionMeansTest.tsx:73` "Each of 4 plates gets 6." → "Each plate gets 6." (with E1-04's rewrite).

**E1-24 · Polish · Prepositions with "share":** "Share them equally on 4 plates" (`WhatDivisionMeans.tsx:287`, `dwScenes.tsx:108`, Tests) and "18 shared into 3 plates" (`WhatDivisionMeans.tsx:318`). Rewrite: "Share them equally onto 4 plates." / "18 cookies on 3 plates. 18 ÷ 3 = ☐" (or use `intoW` in `:318` too).

---

## 4. What's working well

- **Short sentences everywhere:** 0% over 15 words in all 26,549 generated sentences and in every hand-written line except the Unit 4 Key Idea (which is split into colored spans).
- **3A is followed:** "divide" and ÷ are taught by doing first, "quotient" is said once in the Unit 3 Key Idea, and dividend / divisor / remainder / per / "times as many" never appear.
- **The words match MG7 Multiplication:** "groups of", "in each", "rows of", "times fact", "a fact you know", "turn it", "10 rows take away 1 row".
- **Word problems are grade-3 types** (Table 2: equal groups, arrays; group size unknown and number of groups unknown), two steps told in time order, one change per story, plain settings (bags, plates, baskets, jars), names with matching pronouns, and no keyword teaching ("gives away" and "gets more" both appear with ÷ and ×).
- **The voice:** "?" becomes "what number" through `<Q>`, digit plurals are words ("sevens"), "Story A" is said "ay", every Yes / No has one question only (Mr. Lee's Unit 5 note), a right "No" is praised "Right!".
- **Wrong-answer reasons name the mix-up** in plain words ("Divide. Do not take away.", "That is step 1. Take away 7.", "He stopped after step 1.").

## 5. Out of my lane (for the curriculum checker)

- Unit 1 Practice "Which one tells the story?" (`WhatDivisionMeans.tsx:271,362`): the right equation is the only true one, so a student can pick by arithmetic (builder open item 1).
- Now you try (`NowYouTry.tsx:67,71`): the running captions say "Each bag has 6" and "That is 7 rounds" just before the typed question "How many stickers are in each bag?"
- Unit 4 "How many groups? (×)" with the box second (`DeterminingUnknown.tsx:286`): the picture draws groups of 6 for "6 × ☐ = 30", which by the lab's own rule is 6 groups (I fixed the words in E1-07; the picture is yours).
- Unit 3 "One more row" first-step hint (`FactFluency.tsx:284`): "Start with 5 × 4 = 20" when the fact is 16 ÷ 4 (`drawClose` R = 4): the start fact is past the total.
- Unit 1 Test Yes / No (`WhatDivisionMeansTest.tsx:87–88`): the follow-up "24 ÷ 4 = ☐" has its answer in its own story ("Put 6 on each plate").
- Unit 5 "Is it about right?" Check Q4 nudge and Practice step 2 (`TwoStepWordProblems.tsx:199,495`) do the rounding for the student ("48 is about 50. 19 is about 20."); decide whether the student should round.

## 6. Guideline gaps (proposals; I did not edit the files)

1. **Letters for the unknown** — `math-language-traps.md` §8, add: "A letter for an unknown must not be a word or sound like one: never *a* or *I*; avoid *b, c, o, r, u, y* (be, see, oh, are, you, why). Use *n, s, m, p, k, t, f*. (MG7 Division round 1, 2026-12-06; grades 3 and up.)"
2. **A sign used as a word** — `math-language-traps.md` §8, add: "A sign that is not between two numbers is still read as its phrase: '÷ facts' is heard 'divided by facts', '(×)' is heard 'times'. Write 'division facts', 'the division sign'. (MG7 Division round 1, 2026-12-06; all grades.)"
3. **"round" (a turn)** — `math-language-traps.md` §1 table, add a row: "round · a turn in a game; dealing ('one round gives 1 to each') · nearest ten / hundred · 3 — in a lab that rounds, don't use 'round' for a turn." (MG7 Division round 1; grade 3 up.)
4. **"the box" vs "the blank"** — `math-language-traps.md` §8 still says the 2026-11-18 "the box" wording is approved and not to flag it, while `checklist.md` (2026-12-05) says "never 'the box'". MG7 Multiplication round 1 proposed the same fix (G-1); it is still open. Proposed text: "`☐` is spoken 'blank'. The sentence calls it 'the blank', never 'the box'."
5. **"N is the plates"** — `english-learners.md` → What helps, add: "When a number counts something, say what it counts in one pattern: '3 is the number of plates' (or '3 counts the plates'), the same words as the question. (MG7 Division round 1; all grades.)"

## 7. What I could not check

- Real iOS / Safari speech: how "Kai", the letters "s / m / p / k", "☐" and the "what number" overrides actually sound; whether a voice reads "= m." as "meters".
- The ÷ Fact Warm-up cards and start card (`shared/components/FactWarmup.tsx`, op "÷"): reviewed for × in the MG7 Multiplication round; I only checked the lab's own button and offer line.
- Watch captions at every picture step were read from code, not played; Look here timing with the voice.
- Real students; the live app (I read the round-0 screenshots' file list only).
