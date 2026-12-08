# MG7 Multiplication Foundations: English check, round 3 (final re-review)

- **Lab:** MG7 Multiplication Foundations (`MG7/MG7_MultiplicationFoundationsLab.tsx`, `MG7/MultiplicationFoundationsLab/`), plus the shared Test engine's new locked-part text (`shared/engine/UnitTest.tsx`). `shared/components/FactWarmup.tsx` and `pages/admin-fact-warmups/` have not changed since round 2, so I did not re-read them.
- **Round:** 3 (re-review of the round-2 fixes). **Date:** 2026-12-06. **Reviewer:** math-lab-english-checker.
- **Grade assessed:** 3rd (iPad, read-aloud on). Text a student reads alone was also held to the **2nd-grade** file (12 words, no passive voice, no relative clauses).
- **Checked against:** `grade-3.md`, `grade-2.md`, `checklist.md` (including the 2026-12-04 and MG6 additions), `round-2-merged.md`, `round-2-fixes.md`, my `round-2-english.md`, the `r2_*` screenshots, `vocabulary.md`, and Mr. Lee's standing rules in MEMORY.md.
- **Assumptions:** "times as many" stays (decision 8B). The lead's calls from rounds 1 and 2 (C2-01 A + B, C2-09) are settled. I don't argue them again.
- **Mr. Lee is away:** nothing below needs his decision. The items marked "lead" are small calls the lead can make.
- **How I checked:**
  - **Script:** `node scripts/english-check.cjs --grade 3` on the shell, the lab folder, `FactWarmup.tsx` and `UnitTest.tsx`. Result: 554 strings, **0 over the limit (0%)**, 39 flags. I read every flag. All of them are known and accepted: taught "in all" / "mean", "times as many" (8B), echo diagnoses, "pair up", and the "Look at the {boxes}" hint, which is fine for every pool noun.
  - **Generators:** a scratch esbuild bundle ran every Practice maker 600 times (U5 by bucket), every unit Test 150 sittings and the Module Test 150 sittings. That gave 52,021 strings and 10,762 distinct sentences, which I collapsed to 1,017 templates and read.
  - **Searches:** `undefined` / `NaN`, "1 rows"-type plurals, doubled words, and every plate sentence.
  - **Voice:** `speakableText()` on the new prompts ("9 × 9 = 8☐", "7 × 4. Is the answer even or odd?", the pink-first break, "Skip count by 5s, 8 times", and others).
  - **On screen:** I read every changed Check line in the code and looked at the `r2_*` screenshots.

---

## 0. Status of last round's English fixes

| ID | Sev. | What round 2 asked | Status | Notes (where I checked) |
|---|---|---|---|---|
| E2-29 a | Major | U3 Check Q3 why for 1 | **Fixed** | `PropertiesOfMultiplication.tsx:184` "Each row has 1. Count the rows." |
| E2-29 b | Major | U3 Check Q3 why for 41 | **Fixed** | `:199` "35 + 7. Count on 7 from 35." |
| E2-29 c | Major | U4 Check Q2 nudge / why | **Fixed** | `OneDigitFactsFluency.tsx:123–124` "How many dots are in one row?" / "Not 10. Count the dots in one row." |
| E2-29 d | Major | U5 Check Q1 why for 15 | **Fixed** | `PatternsInTheTable.tsx:65` "12 + 4. Count on 4 from 12." |
| E2-29 e | Major | U5 Check Q2 praise | **Fixed** | `:105` "Right! Not every answer is odd." |
| E2-29 f | Major | U1 Check Q2 praise | **Fixed** | `WhatMultiplicationMeans.tsx:102` "Right! The bags come first." |
| E2-30 | Minor | "cookies in each plate" | **Not fixed in one template** | `prep` is stored and used in 5 templates, the role hint and the picture captions. One ask was missed: "How many cookies are **in** the new plates?" (`MultiplicationWordProblemsTest.tsx:123`). See below. |
| E2-31 | Minor | "Any two numbers first give…" | **Fixed** | `PropertiesOfMultiplication.tsx:237–238` |
| E2-32 | Minor | "1 more in each row" with no base | **Fixed** | `OneDigitFactsFluency.tsx:339` "6 × 10 has 1 more in each row than 6 × 9. 6 × 10 = ☐" (11 + 4 words). `drawNearMiss` always uses b + 1 on the right side, so the base is never the same fact. |
| E2-33 | Minor | "3 rows: 2 rows and 1 more row." | **Fixed** | `OneDigitFactsFluency.tsx:35` |
| E2-34 | Minor | "2 × 5 = 10 is easiest." / "5 × 8 is shorter." | **Fixed** | `PropertiesOfMultiplication.tsx:541`, `OneDigitFactsFluency.tsx:293`. Neither line names the next box's answer. |
| E2-35 | Polish | "box" two ways | **Fixed** | `mfScenes.tsx:1224` "Each spot shows a times fact." (`vocabulary.md` still quotes the old line: E3-48.) |
| E2-36 | Polish | Wrap-up says the fact twice | **Fixed** | Templates: "j × k = T. T is even. Each step adds k, an even number. Every answer is even." / "j × k = T, and T is odd." |
| E2-37 | Minor | "Check one answer." | **Fixed, but caused a new problem** | The new story "Look at the whole column of the times table." sends the student to a column that is not on screen (E3-44). My round-2 rewrite caused this. |
| E2-38 | Polish | "all 2 rows" | **Fixed** | `allRows()` in every line; "Both parts keep both rows." in the picture. There is no "all 2 rows" in 10,762 sentences. |
| E2-39 | Polish | "Cut after 5 is easy." | **Fixed** | Key Idea `:694` "A cut after 5 is easy." |
| E2-40 | Polish | "Skip count by 5s: 20." | **Fixed** | `mfScenes.tsx:777` "8 rows of 5. Skip count by 5s, 8 times: 40." |
| E2-41 | Polish | Home "the table" | **Fixed** | Shell `:135` "Find the patterns in the times table." |
| E2-42 | Polish | "Which two first?" | **Fixed** | `PropertiesOfMultiplication.tsx:536` "Which two numbers first?" |

**Totals (14 IDs; E2-29 has 6 parts):**
- 12 Fixed.
- 1 Fixed, but caused a new problem (E2-37 → E3-44).
- 1 Not fixed in one template (E2-30).

**New text from the curriculum fixes, checked too:**
- **C2-01 B:** "7 × 4. Is the answer even or odd?"; hint "Is one of the numbers even?"
- **C2-02:** "3 rows of 8. Cut after 5. 3 rows of 3 = ☐" → "Add 3 rows of 5. So 3 × 8 = ☐"
- **C2-03:** the missing-digit step. Two new problems: E3-43 and E3-45.
- **C2-05:** the "Green: only 2 rows. One row is left out." frame (E3-47).
- **C2-06:** the "Two boxes" Watch and Key Idea (E3-46).
- **C2-07:** "a × 2 × 5. Do a × 2 first."
- **C2-08:** "Skip count the rows. How many dots in all?"
- **C2-10:** "Ana has 2 boxes. One has 4 crayons. The other has 7."
- **The engine's "Your answer:" lock.**

All read well at grade 3 apart from the items below.

---

## 1. Verdict

**Ready from the English side: 0 Blocker, 0 Major.**
- Every round-2 Major (the six Check giveaways in E2-29) is fixed.
- Sentences are still 0% over the limit. Generated grammar is clean: no plural slips, no `undefined`, no doubled words.
- What is left is small:
  - **The new missing-digit step (E3-43):** "9 × 9 = 8☐" doesn't say to type only one digit. A student who knows 9 × 9 = 81 and types 81 is marked wrong. In Practice that costs the star.
  - **The column-claim story (E3-44)** points at a picture that is not there.
  - One missed plate ask (E2-30), and one "why" line that hands over the missing digit (E3-45).
- All four are one-line fixes. None blocks the lab.

## 2. Scorecard

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong ("times table") | — | Strong | Strong |
| U1 What × Means | Strong (0%) | Strong | Strong | — | Strong | Strong |
| U2 Word Problems | Strong (0%) | OK (one "in the new plates", E2-30) | Strong | Strong (Table 2 types; the new "2 boxes. One has 4…" Add form breaks the "number of boxes = multiply" shortcut; question last) | Strong | Strong |
| U3 Turn It and Break It Apart | Strong (0%) | Strong ("both rows"; E3-47 Polish) | Strong | — | Strong | Strong |
| U4 Facts | Strong (0%) | Strong | Strong | — | Strong | OK (3-sentence prompts, as before) |
| U5 Patterns | Strong (0%) | OK (E3-44) | Strong | — | Strong | OK (the missing-digit format is new and has no instruction, E3-43) |
| U6 Multiplying by Tens | Strong (0%) | Strong | Strong | — | Strong | Strong (not changed) |
| Checks (all units) | Strong (0%) | Strong | Strong | — | Strong | OK (U5 Q4 step 3: E3-43, E3-45; all six E2-29 giveaways gone) |
| Unit Tests + Module Test | Strong (0%) | Strong | Strong | Strong | Strong | Strong (part 1 shows as "Your answer: 7" once the follow-up is on screen. The label is plain and short and is not spoken, which is fine) |

---

## 3. All findings

New IDs continue after round 2's last (E2-42).

### Unit 5: Patterns

**E3-43 · Minor · The missing-digit step doesn't say "one digit" until the student gets it wrong (new in C2-03)**
- **Where:**
  - U5 Check Q4 step 3: `units/PatternsInTheTable.tsx:191`, "The digits of a 9s answer add to 9. 9 × 9 = 8☐". Every student meets it.
  - U5 Practice "The 9s", the extra step: `units/PatternsInTheTable.tsx:481`, "The digits of a 9s answer add to 9. 7 × 9 = 6☐". It comes up in about half of the "The 9s" draws with k ≤ 7.
  - Screenshot: `screenshots/r2_820x1180_u5_nines_digit_step.png`.
  - Click path: MG7 → Patterns → Explore → Check for Understanding, question 4, step 3. Or Practice → "The 9s".
- **What happens:**
  - In every other step of this lab, ☐ is the whole answer. Here ☐ is one digit stuck to another digit, and the voice says "9 times 9 equals 8 blank".
  - A student who knows 9 × 9 = 81 will type 81. Only then do they see "Type only the missing digit." (`:195`, `:481` diagnose).
  - In Practice that first wrong try means no star, for a student who knew the fact (honest-stars rule).
- **Breaks:**
  - `checklist.md` §3 "Blanks" (a blank's job must be clear before the student types).
  - `checklist.md` §5: new format and new idea on the same screen.
- **Rewrite** (keeps the math and gives nothing away; "digit" is known from MG6):
  - Check: "The digits of a 9s answer add to 9. 9 × 9 = 8☐. Type the missing digit."
  - Practice: "The digits of a 9s answer add to 9. ${m} × 9 = ${t}☐. Type the missing digit."
  - Keep the 81 diagnose as it is.

**E3-44 · Minor · "Look at the whole column of the times table." with no column on screen (from my E2-37 rewrite)**
- **Where:**
  - `units/PatternsInTheTable.tsx:384`, the story of the column claims in Practice "Even or odd? Check it." (about 1 in 3 of those draws).
  - The draw is words-first (`words: true`), so no picture shows when the story is read.
  - The help picture that comes in after a miss is groups of dots in pairs (`pairsScene(j, k)`), not a column.
- **What happens:** "Look at…" is an order the student can't follow. A careful reader looks for a column that isn't there.
- **Breaks:** `checklist.md` §3 "Text vs. picture" and "Picture on screen".
- **Rewrite:** "Think about every answer in one column of the times table." (10 words). The hint and explain stay as they are.

**E3-45 · Minor · Check why "8 + 0 = 8. One more." hands over the digit (new in C2-03)**
- **Where:**
  - `units/PatternsInTheTable.tsx:195`, U5 Check Q4 step 3, the why for a typed 0.
  - Click path: MG7 → Patterns → Check, question 4, step 3; type 0.
  - Rare: only students who type 0.
- **What happens:** "One more" after 0 is 1, the answer. The second try then checks nothing. This is the same kind of line E2-29 removed. It also breaks the proposed rule G-4: a why line that counts on stops before the answer.
- **Breaks:** builder "Audience and language" (a wrong-answer message must not state the answer); `checklist.md` §3 Giveaways.
- **Rewrite:** "8 + 0 = 8, not 9. 8 + ☐ = 9."

### Unit 2: Word Problems

**E2-30 (not fixed in one template) · Minor · "How many cookies are in the new plates?"**
- **Where:**
  - `units/MultiplicationWordProblemsTest.tsx:123`, the ask of the Multiply "more" story ("Ana gets 4 more plates. Every new plate holds 6 cookies.").
  - It is used by U2 Practice "Add or multiply?", the U2 Test add-or-multiply slots and the Module Test.
  - About 1 in 18 Multiply stories: the plate entry (1 in 6) × the "more" form (1 in 3).
  - My run did not happen to draw it, but the template has no `prep`.
- **Breaks:** `checklist.md` §3 "Generated plurals and prepositions" (proposed G-5: the container's preposition goes in every template).
- **Rewrite:** `How many ${t.things} are ${t.prep} the new ${t.boxes}?` → "How many cookies are on the new plates?" / "How many marbles are in the new bags?"

**E3-46 · Polish · "Two boxes" Watch: "The 7 join the 4." for a story where nothing joins (new in C2-06)**
- **Where:**
  - `diagrams/mfScenes.tsx:437`, the `join` caption of `addScene`. It plays in the new Watch tab "Two boxes" (`units/MultiplicationWordProblems.tsx:59–68`): "Leo has 4 crayons in one box and 7 in another box." → … → "The 7 join the 4. That is adding: 4 + 7 = 11."
  - It also plays in Practice "Add or multiply?" for every non-"more" Add story (`:448`), on the help / Show me picture.
  - Click path: MG7 → Word Problems → Explore → Watch → "Two boxes", step 3.
- **What happens:**
  - C2-06 added this tab to model stories where two groups just sit side by side. The caption then says one group "joins" the other, which is the "5 more" idea.
  - In the same Practice picture, the first caption ("A group of 4 and a group of 7.") is repeated word for word at the start of the next one (checklist 2026-12-04: "a word-for-word repeat is silent").
- **Rewrite:**
  - Give `addScene` an optional `capJoin`. For `full` scenes use: "Put them together. That is adding: 4 + 7 = 11."
  - In Practice, the first caption can be "Two groups." so the next caption ("A group of 4 and a group of 7. Not the same size. Not equal groups.") is new.

### Unit 3: Turn It and Break It Apart

**E3-47 · Polish · "One row is left out." (new in C2-05)**
- **Where:**
  - `diagrams/mfScenes.tsx:673`, the help frame of Practice "Does it work?" after a wrong tap: "Green: only 2 rows. One row is left out."
  - Screenshot: `screenshots/r2_820x1180_u3_checkcut_miss_grey_row.png`.
  - Shown after every miss on a "No" draw.
- **Breaks:** `grade-2.md` / `grade-3.md` Grammar: passive voice is "not yet" for text read alone. This one is short and common, so it is Polish only.
- **Rewrite:** "Green: only 2 rows. The last row is missing." (Pink: "Pink: only 2 rows. The last row is missing.")

### Lab files

**E3-48 · Polish · `vocabulary.md` quotes the old twins line**
- **Where:** `_planning/Grade-3/MultiplicationFoundationsLab/vocabulary.md:60` still says "Each box holds a times fact." (`mfScenes.tsx:1205`).
- **Rewrite:** "This is a times table. Each spot shows a times fact." (`mfScenes.tsx:1224`, r2, E2-35). If E3-43 is applied, optionally add "missing digit" to the Unit 5 row.

### Shared engine (not from this round's fixes; the lead decides)

**E3-49 · Polish · The generic wrong-choice line on a Yes / No step**
- **Where:**
  - `shared/engine/StepProblem.tsx:235`: "Not that one. Reread each choice and test it against the picture."
  - In this lab it shows under every wrong Yes / No and Add / Multiply tap in Practice (screenshot `r2_820x1180_u3_checkcut_miss_grey_row.png`).
- **What happens:**
  - "Test it against" is an idiom, not plain grade-3 English.
  - With only two buttons, "each choice" is odd.
  - The line sits right above the step's own hint, which already says what to check.
- **Rewrite (for the shared log, all grades 2+):** "Not that one. Look at the picture again."
- **Lead's call:** fix it in the shared engine now, or log it in `SHARED_FIXES_LOG.md` for later. It is not specific to MG7.

---

## 4. What's working well

- **All six Check giveaways (E2-29) are gone.** No Check nudge, why or praise line in the lab now states the box's answer or a later box's answer. The one exception is the new E3-45.
- **The plate preposition** is stored with the pool and used in 5 templates, the role hint ("The cookies go on the plates. What holds them?") and the picture captions ("5 plates. How many on each plate?"). Only one ask was missed.
- **The new Add form** "Ana has 2 boxes. One has 4 crayons. The other has 7." is three short sentences. A number of containers no longer always means multiply.
- **The pink-first break item** ("3 rows of 8. Cut after 5. 3 rows of 3 = ☐" → "Add 3 rows of 5. So 3 × 8 = ☐") follows the same "Add R rows of b." frame as the other-cut item, so the Test speaks one way.
- **"Both rows" / "all R rows"** reads naturally at every value.
- **Even / odd asked first** ("7 × 4. Is the answer even or odd?", hint "Is one of the numbers even?") reads and sounds clean: "7 times 4. Is the answer even or odd?"
- **The engine lock** adds only "Your answer: 7" above the follow-up and removes the in-question "← Back". Arrows are silent in the voice, so "← Previous question" is read as "Previous question".
- **Honest praise:** a right No still gets "Right!" (checkCut, ruleCheck, nearMiss).

## 5. Out of my lane (for the curriculum checker)

- **Locked part 1 in Tests (C2-01 A):** nothing tells the student why part 1 can't be changed now. A student who taps "← Previous question" to fix part 1 lands on the previous question instead. Check whether a short line ("Part 1 is locked.") is wanted.
- **U4 Check Q2 step 2** ("9 rows is 10 rows take away 1 row. Take away 1 row of ☐."): the 7 is printed in the step above ("10 rows of 7"), so the step is still a copy. This was carried from round 2 as a check, not a fix.
- **U5 Test even / odd:** "even" is right about 75% of the time (natural for products of 2–9; fixer's note). Practice is 50/50.
- **U5 Practice fact claims, words draws:** after a miss, the help plays to `at.result`, whose caption prints the product the next step asks for (fixer's note).
- **U3 "Three numbers", a × 2 path:** with a = 9 it is "Skip count by 5s, 18 times." The path is now drawn in 1 of 3 draws (C2-07). The wording is fine. Whether 18 skip counts is wanted is a learning call.

## 6. Guideline gaps (proposed; not applied)

- **G-6 (`checklist.md` §3 "Blanks", add):** "A blank that stands for one digit inside a number ('8☐') says so in the prompt: 'Type the missing digit.' Every other blank in a lab is a whole answer, so students type the whole number. (MG7 Multiplication Foundations, round 3, 2026-12-06; grades 2 up, wherever a digit blank appears.)"
- **G-7 (`checklist.md` §3 "Picture on screen", extend):** "A story or prompt that says 'Look at…' needs that thing on screen when it is read. Check words-first draws, where the picture only comes in after a miss. (MG7 Multiplication Foundations, round 3, 2026-12-06; all grades.)"
- G-4 and G-5 from round 2 are still pending for Stage 6. E3-45 and E2-30 are fresh examples of each.

## 7. What I could not check

- The real iPad voice and real students.
- The engine lock in a live browser. I used the fixer's `r2_*_engine_*` screenshots and read `UnitTest.tsx:286–347`.
- The captions the Check pictures replay on a right answer (`PlayShowOnRight`). I did not render them.
- The custom-step paths ("Which two numbers first?", "Which fact will you start from?"). I read them in the code. The generator dump follows the default path only.

**Counts (new this round):** Blocker 0 · Major 0 · Minor 3 (E3-43, E3-44, E3-45) · Polish 4 (E3-46, E3-47, E3-48, E3-49).
**Round-2 English items (14 IDs):** 12 Fixed · 1 Not fixed in one template (E2-30, Minor, still open) · 1 Fixed but caused a new problem (E2-37 → E3-44).
