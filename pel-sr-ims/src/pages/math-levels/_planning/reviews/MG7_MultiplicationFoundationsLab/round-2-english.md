# MG7 Multiplication Foundations: English check, round 2 (re-review)

- **Lab:** MG7 Multiplication Foundations (`MG7/MG7_MultiplicationFoundationsLab.tsx`, `MG7/MultiplicationFoundationsLab/`), plus the student text in `shared/components/FactWarmup.tsx` and the teacher text in `pages/admin-fact-warmups/`.
- **Round:** 2 (re-review of the round-1 fixes). **Date:** 2026-12-06. **Reviewer:** math-lab-english-checker.
- **Grade assessed:** 3rd (iPad, read-aloud on). Text a student reads alone was also held to the **2nd-grade** file (12 words, no passive, no relative clauses).
- **Checked against:** `grade-3.md`, `grade-2.md`, `checklist.md` (with the 2026-12-04 and MG6 additions), `math-language-traps.md`, `english-learners.md`, `round-1-merged.md` (lead's calls), `round-1-fixes.md`, my `round-1-english.md`, the `r1_*` screenshots, `vocabulary.md`, and Mr. Lee's standing rules in MEMORY.md.
- **Assumptions:** "times as many" stays (decision 8B). The lead's round-1 calls (E1-01, E1-13, E1-20, C1-10 stories, C1-21) are settled and not re-argued. Unit 6 (Multiplying by Tens) was not changed in round 1, so I only skimmed it.
- **Mr. Lee is away:** nothing below needs his decision. Two guideline proposals at the end are for the lead to queue for Stage 6.
- **How:**
  - `node scripts/english-check.cjs --grade 3` on the shell, the lab folder and `FactWarmup.tsx`: 539 strings, **0 over the limit (0%)**, 42 flags (all read: "in all" / "mean" traps that are taught, "times as many" (8B), echo diagnoses, plural guesses). None of the flags is a new problem.
  - A scratch esbuild bundle ran every Practice type (and every bucket) 300 times, every unit Test 200 sittings and the Module Test 200 sittings: 26,998 tagged strings, 16,243 distinct sentences. I searched them for "1 rows"-type plurals, a/an, `undefined`/`NaN`, doubled words and "the box". I collapsed them to templates and read every template.
  - A second bundle printed every Watch caption and `speak` line, from the real `ex*` scenes in the unit files. A third printed every scene's captions at the smallest and largest values (rows 2 and 10, 0 × b, 1 × b, 9 × 9, three numbers with a = 2 and 9, and others).
  - Then I read every Check (nudge, why, show line, praise) in the order a student meets them. I also read the Fact Warm-up cards and the vocabulary list.

---

## 0. Status of last round's English fixes

| ID | Sev. | What round 1 asked | Status | Notes (where I checked) |
|---|---|---|---|---|
| E1-01 | Major | "Odd groups of an odd number…" | **Fixed** | Watch "3 groups of 5", last step: "3 groups. 5 in each. Both are odd. One dot is left alone. Odd × odd is odd." Look here label "Explore: 3 groups of 5". |
| E1-02 a, c, d | Major | Check nudges that state the answer | **Fixed** | U3 Q1 "Look at the turned picture. Count the dots in one row."; U3 Q4 why 410 "4 tens. Count by 10s, 4 times."; U4 Q2 why 60 "Count back 7 from 70." (b went away with C1-13.) **But four more lines of the same kind were still there; see E2-29.** |
| E1-03 | Minor | "1 rows" | **Fixed** | No "1 rows" in 16,243 sentences ("…into 2 rows of 5 and 1 row of 1.", "1 row of 3."). |
| E1-04 | Minor | Hints that are the answer | **Fixed** | All four rewrites are in place. |
| E1-05 | Minor | "pair" → "two numbers" | **Fixed, but caused a new problem** | Watch, Look here, Practice and Key Idea are fine. The Check Q4 nudge became "Any two numbers first give the same total." (E2-31). |
| E1-06 | Minor | "Does 4 × 2 first give 40 too?" | **Fixed** | "Now do 4 × 2 first. Do you still get 40?" |
| E1-07 | Minor | The write/say line sounds the same twice | **Fixed** | speak: "3 groups of 4. We write it with the times sign. We say 3 times 4." |
| E1-08 | Minor | "What goes in the box?" | **Fixed** | "We write ☐ × 10 = 20. How many groups?" (Practice); "We write this as ☐ × 10. How many groups?" (Test). |
| E1-09 | Minor | "4 + 3 adds one bag." | **Fixed** | "You added 10 + 2. Skip count by 2s, one bag at a time." |
| E1-10 | Minor | "near fact" | **Fixed** | Story, diagnose and Check Q4 all say "close". |
| E1-11 | Minor | "Take 7 from 70." | **Fixed** | "Start at 70. Take away 7." |
| E1-12 | Minor | An equation as the subject | **Fixed** | "3 × 5 = 15. So 15 is odd."; "Ana says the answer to 3 × 7 is odd." |
| E1-13 | Minor | "Every answer has a twin" / "half as many" | **Fixed** | All four lines say "Most answers…". "Half as many" is gone. |
| E1-14 | Minor | "Rows are the first number." | **Fixed** | "The first number is down the side. The second number is across the top." |
| E1-15 | Minor | "table" never taught | **Fixed** (as merged) | The twins Watch starts "This is a times table. Each box holds a times fact." Two small leftovers: the home line still says "the table" (E2-41), and "box" now means two things (E2-35). |
| E1-16 | Minor | "tens digit goes up" at 1 × 9 | **Fixed** | "Add 1 ten. 9 and 1 ten." |
| E1-17 | Minor | Warm-up cards not read aloud | **Fixed** | The start and end lines are `ReadAloud`; the ticking timer is `data-tts-skip`; the facts stay silent. |
| E1-18 | Minor | "42 s" / "1:05" | **Fixed** | `clockWords()`: "42 seconds", "1 minute 5 seconds", with singular forms. |
| E1-19 | Minor | vocabulary.md format | **Fixed** | Board format, units, shell, "avoided on purpose", Findings, "From MG5". |
| E1-20 | Polish | "You will be timed." | **Fixed** | "10 facts. A clock will time you. Go fast, and get them right." |
| E1-21 | Polish | One way to say each Facts step | **Fixed** | "Each column has 5." / "Skip count by 5s, 7 times." / "Double it: 2 more rows, 12 more." One leftover (Polish, not re-reported): U4 Check why lines still say "Count 7 fives." / "Count 8 fives." (`OneDigitFactsFluency.tsx:152, 191`). |
| E1-22 | Polish | "Find × in word problems." | **Fixed** | "Find equal groups in word problems." |
| E1-23 | Polish | Type names | **Fixed** | "Each box holds…", "Even or odd? Check it." |
| E1-24 | Polish | "How long is the line?" | **Fixed** | "How many feet long are they in all?" |
| E1-25 | Polish | "The 9s digits add to 9." | **Fixed** | "Watch: 7 + 2 = 9. The digits of a 9s answer add to 9." |
| E1-26 | Polish | The odd × odd prompt trails off | **Fixed** | "An odd number times an odd number. Is the answer even or odd?" (plus the two new forms). |
| E1-27 | Polish | U1 Key Idea | **Fixed** | "Equal groups each have the same number of dots." |
| E1-28 | Polish | "A 3 and a 6." | **Fixed** | "Right! A group of 3 and a group of 6. Not the same size." |

**Totals:** 28 of 28 Fixed. 1 of them (E1-05) caused a new problem.

---

## 1. Verdict

**Not ready yet: 1 Major, from text that was already there in round 1, not from the fixes.**
- Every round-1 English fix is in. The sentences are still short (0% over the limit), and the new curriculum text (role questions, "Which two first?", "Which fact will you start from?", the "Add or multiply?" stories) reads well at grade 3.
- **The biggest reason (E2-29):** six Check lines still say the answer to the box the student is on, or to a follow-up below it. Examples: "Count on 4: 13, 14, 15, 16." and the praise "Right! 6 is even." above "2 × 3 = ☐" and "Is 6 even or odd?". This is the same problem as round-1's E1-02, and I missed these in round 1.
- **New from the fixes:** one squeezed nudge from E1-05 (E2-31), "in each plate" in the new add-or-multiply stories (E2-30), and three new lines that are a little off (E2-32 to E2-34). All are Minor.

## 2. Scorecard

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | OK ("the table", E2-41) | — | Strong | Strong |
| U1 What × Means | Strong (0%) | Strong | Strong | — | Strong (E1-07 fixed) | Strong |
| U2 Word Problems | Strong (0%) | OK ("in each plate", E2-30) | Strong | Strong (Table 2 types, 2–3 sentences, question last; no keyword decides add vs. multiply) | Strong | Strong |
| U3 Turn It and Break It Apart | Strong (0%) | OK (E2-31, E2-34, "all 2 rows") | Strong ("two numbers") | — | Strong | Strong |
| U4 Facts | Strong (0%) | OK (E2-32, E2-33) | Strong ("close facts") | — | Strong | OK (3-sentence prompts, as before) |
| U5 Patterns | Strong (0%) | OK (E2-36) | OK ("box" two ways, E2-35) | — | Strong | Strong |
| U6 Multiplying by Tens | Strong (0%) | Strong | Strong | — | Strong | Strong |
| Checks (all units) | Strong (0%) | Strong | Strong | Strong | Strong | **Weak (6 answer giveaways, E2-29)** |
| Module Test | Strong (0%) | OK (the plate stories reach it) | Strong | Strong | Strong | Strong |
| Fact Warm-up (student) | Strong (0%) | Strong | Strong | — | Strong (cards read aloud, "42 seconds") | Strong |
| Fact Warm-up Report (teacher) | Strong | Strong | Strong | — | — | Strong |

---

## 3. All findings

New IDs continue after round 1's last (E1-28).

### Checks (Units 1, 3, 4, 5)

**E2-29 · Major · Check lines that still say the answer (missed in round 1)**

A Check's nudge or "why" line must point, not answer (builder: "A wrong-answer message must not state the answer"). Praise stays on screen above the follow-ups, so it must not state a later box's answer either (checklist §3 "Praise and explain giveaways"). These six lines do. A student who guesses gets the number and types it, and the Check passes them without checking anything. This is the same problem as E1-02, which the merge rated Major.

| # | Where | Box asks | Text now | Rewrite |
|---|---|---|---|---|
| a | `units/PropertiesOfMultiplication.tsx:184` (U3 Check Q3, "Pink: 7 rows of 1 = ☐", why for 1) | 7 | "Each row has 1. There are 7 rows." | "Each row has 1. Count the rows." |
| b | `units/PropertiesOfMultiplication.tsx:199` (U3 Check Q3, "35 + 7", why for 41) | 42 | "35 + 7. Count on carefully: 40, 41, 42." | "35 + 7. Count on 7 from 35." |
| c | `units/OneDigitFactsFluency.tsx:123–124` (U4 Check Q2, "Take away 1 row of ☐.", nudge and why for 10) | 7 | nudge "Each row has 7."; why "Each row has 7, not 10." | nudge "How many dots are in one row?"; why "Not 10. Count the dots in one row." |
| d | `units/PatternsInTheTable.tsx:65` (U5 Check Q1, "4 × 4 = ☐", why for 15) | 16 | "12 + 4. Count on 4: 13, 14, 15, 16." | "12 + 4. Count on 4 from 12." |
| e | `units/PatternsInTheTable.tsx:105` (U5 Check Q2 praise, above "2 × 3 = ☐" and "Is 6 even or odd?") | 6, then even | "Right! 6 is even." | "Right! Not every answer is odd." |
| f | `units/WhatMultiplicationMeans.tsx:102` (U1 Check Q2 praise, above step 3 "☐ × 5 = 10") | 2 | "Right! 2 bags, so 2 comes first." | "Right! The bags come first." |

- **Where in the app:** MG7 → (unit) → Explore → Check for Understanding. Type a wrong answer at that step (a–d), or answer the Yes / No right and look at the next boxes (e, f).
- **How often:** a–d come up for every student who makes that slip; e and f come up for **every** student who gets the first question right.
- **Breaks:** builder "Audience and language" (wrong-answer messages); `checklist.md` §3 Giveaways and "Praise and explain giveaways".

### Unit 2: Word Problems

**E2-30 · Minor · "cookies in each plate" (cookies go *on* a plate)**
- **Where:** the pool entry `{ box: "plate", boxes: "plates", things: "cookies" }` (`units/MultiplicationWordProblemsTest.tsx:21`). It is used by:
  - the stories at `:50` ("There are 9 cookies in each plate."), `:56`, `:119` ("…with 9 cookies in every plate.") and `:131` ("Ana has 3 cookies in one plate and 5 in another plate.");
  - the new role hint at `units/MultiplicationWordProblems.tsx:306` ("The cookies go in the plates. What holds them?").
  - It reaches U2 Practice ("Equal groups story", "Add or multiply?", "Each box holds…"), the U2 Test and the Module Test.
- **How often:** about 1 story in 6 from this pool. The round-1 stories already had it, and the C1-10 stories added two more forms.
- **Breaks:** `checklist.md` §3 "Generated plurals and prepositions" (a fixed preposition before a pooled noun); traps §7 (setting). The Watch itself says it right: "She puts 3 cookies on each plate."
- **Rewrite (pick one):**
  - Swap the entry for one that takes "in": `{ box: "bowl", boxes: "bowls", things: "apples" }` → "There are 5 apples in each bowl." / "The apples go in the bowls."
  - Or store the preposition with the pool (`prep: "on"`) and use it in every template: "There are 9 cookies on each plate." / "Ana has 3 cookies on one plate and 5 on another plate." / "The cookies go on the plates. What holds them?"

### Unit 3: Turn It and Break It Apart

**E2-31 · Minor · "Any two numbers first give the same total." (from the E1-05 fix)**
- **Where:** `units/PropertiesOfMultiplication.tsx:237`, U3 Check Q4 step 3 nudge (the "Now do 4 × 2 first. Do you still get 40?" Yes / No). The "why" beside it at `:238`, "Every dot is still there. Try it: 4 × 2 rows.", is clipped too.
- **Breaks:** `grade-3.md` → Grammar. "Any two numbers first" squeezes a clause, just like the "4 × 2 first" that E1-06 fixed. Heard aloud, "any two numbers first give" is hard to parse.
- **Rewrite:**
  - Nudge: "You can multiply any two numbers first. The total is the same."
  - Why: "Every dot is still there. Try 4 × 2 first."

**E2-34 · Minor · The "that works" lines for a longer way (new text)**
- **Where:**
  - `units/PropertiesOfMultiplication.tsx:541` (U3 Practice "Three numbers", after the student picks a pair other than 2 × 5): "That works. 2 × 5 = 10 is easiest." It stays on screen above "4 × 2 = ☐ rows" (screenshot `r1_1180x820_u3_three_after_pick.png`).
  - `units/OneDigitFactsFluency.tsx:293` (U4 Practice "Which fact will you start from?", other start): "That works too. 5 × 8 is shorter."
- **Breaks:**
  - checklist MG6 additions: "an equation is never the subject of a sentence", and the strategy-step house style "That works. Next time, try rows of 5."
  - "5 × 8 is shorter" can be heard as a smaller number or a smaller picture. It means "the way is shorter".
- **Rewrite:**
  - "That works. Next time, try 2 × 5 first. It makes 10."
  - "That works too. Next time, start from 5 × 8. It is quicker."

**E2-38 · Polish · "all 2 rows"**
- **Where:**
  - Practice "Does it work?" `units/PropertiesOfMultiplication.tsx:469, 471`: "Both parts must keep all 2 rows." / "Right! The pink part needs all 2 rows."
  - Practice "Choose the parts" hints `:339–340`: "The green part keeps all 2 rows."
  - Test `units/PropertiesOfMultiplicationTest.tsx:90`: "No. Both parts need all 2 rows."
  - The break picture `diagrams/mfScenes.tsx:670`: "Both parts keep all 2 rows."
  - Two rows is the most common draw on the Test's 2–3-row slot.
- **Rewrite:** when R is 2, say "both rows" or drop "all": "Both parts must keep the 2 rows." / "The pink part needs both rows."

**E2-39 · Polish · Key Idea "Cut after 5 is easy."**
- **Where:** `units/PropertiesOfMultiplication.tsx:671` (new in C1-17). An order ("Cut after 5") is used as the subject of a sentence.
- **Rewrite:** "A cut after 5 is easy."

**E2-40 · Polish · "Skip count by 5s: 20." shows only the end**
- **Where:** `diagrams/mfScenes.tsx:758`, the picture's caption on the "Three numbers" path where the student picks a × 2 first (new in C1-14). It reads "4 rows of 5. Skip count by 5s: 20." Every other skip-count caption in the lab lists the counts.
- **Rewrite:** "4 rows of 5. Skip count by 5s, 4 times: 20." (the path can reach 18 rows, so don't list them all).

**E2-42 · Polish · "Which two first?"**
- **Where:** `units/PropertiesOfMultiplication.tsx:536`. "Which two?" names nothing. The story right above says "Multiply two numbers first", so most students will get it.
- **Rewrite:** "Which two numbers first?"

### Unit 4: Facts

**E2-32 · Minor · "6 × 10 has 1 more in each row." doesn't say more than what**
- **Where:** `units/OneDigitFactsFluency.tsx:339`, the follow-up after a right "Yes" in Practice "Is it right?" (new in C1-18). The fact it compares with (6 × 9, just found) is never named.
- **Real text:** "6 × 10 has 1 more in each row. 6 × 10 = ☐" (hint "Add 6 to 54.")
- **Breaks:** `grade-3.md` → Grammar (comparatives are fine, but a comparison needs its base); traps §4.
- **Rewrite:** "6 × 10 has 1 more in each row than 6 × 9. 6 × 10 = ☐" (13 words).

**E2-33 · Minor · Watch 7 × 4 ends with "3 rows: 2 rows and 1 more row." over a picture of 7 rows**
- **Where:**
  - `units/OneDigitFactsFluency.tsx:35` (the `tail`), drawn at `diagrams/mfScenes.tsx:989`.
  - App: Facts → Explore → Watch, the 7 × 4 example, the last step after "So 7 × 4 = 28."
  - Shown every time the example plays.
- **Breaks:** `checklist.md` §3 "Text vs. picture". The caption starts a new fact (3 rows) with no numbers. The picture still shows 7 rows of 4 split 5 + 2, so a listener can't tell what "3 rows" refers to.
- **Rewrite:** "The 3s work the same way: 3 rows is 2 rows and 1 more row." Better still is a picture of 3 rows (see Out of my lane).

### Unit 5: Patterns

**E2-35 · Polish · "box" now means two things**
- **Where:** `diagrams/mfScenes.tsx:1205`, twins Watch: "This is a times table. Each box holds a times fact." In Unit 2 a box holds eggs and crayons, and the Practice type is called "Each box holds…".
- **Breaks:** `english-learners.md` ("Several words for one idea" and its reverse); same reason as E1-05.
- **Rewrite:** "This is a times table. Each spot shows a times fact."

**E2-36 · Polish · The wrap-up says the fact twice**
- **Where:** `units/PatternsInTheTable.tsx:401`, Practice "Even or odd? Check it." The wrap-up is `{fact}, {even/odd}. {why}`, and `why` already states the fact.
- **Real text:** "2 × 3 = 6, even. 2 × 3 = 6, and 6 is even." and "3 × 3 = 9, odd. 3 × 3 = 9, and 9 is odd."
- **Rewrite:** when `why` names the product, show `why` alone ("2 × 3 = 6, and 6 is even."). Otherwise write "2 × 3 = 6. 6 is even. An even number times any number is even." (no "6, even" fragment).

**E2-37 · Minor · Column-claim story: "Check one answer." under a claim about every answer**
- **Where:** `units/PatternsInTheTable.tsx:368`, story of the column claims (new in C1-24; the fixer rewrote it after looking at the screenshots).
- **Real text:** story "A whole column of the times table. Check one answer." Then: "Ana says every answer in the 4s column is even. Is that right?"
- **Breaks:** `checklist.md` §3 "Text vs. picture" / "Switches". The story says to check one answer, but the question is about every answer. For a true claim ("every answer in the 4s column is even"), one answer can't settle it. The reason given afterwards ("Each step adds 4, an even number") is a different method.
- **Rewrite:** "Look at the whole column of the times table." (The hint and explain keep their method; see Out of my lane.)

### Shell

**E2-41 · Polish · Home: "Find the patterns in the table."**
- **Where:** `MG7_MultiplicationFoundationsLab.tsx:135`. Unit 5 now teaches "times table", but the home line, read first, says only "the table" (also furniture, traps §1).
- **Rewrite:** "Find the patterns in the times table."

---

## 4. What's working well

- **All 28 round-1 English items are in.** I checked the real text, not the fixer's list.
- **The new curriculum text reads at grade 3:**
  - role questions ("What are the groups?" with "the boxes / the eggs");
  - "What does 4 times as many mean here?";
  - "Which is the same total as 10 × 6?";
  - "Which fact will you start from?" with plain button labels ("4 × 6, then double it");
  - "Ana mixed it up. 35 is ☐ × 7";
  - the sequence form "A column of the times table goes 12, 15, 18. Each step down adds ☐."
- **"Add or multiply?" stories (C1-10):**
  - "more" and "each" show up on both sides, so no keyword decides the operation.
  - Every story has 2–3 sentences with the question last.
  - The multiply "more" story asks only about the new boxes ("How many marbles are in the new bags?"), so the missing starting count never matters.
- **Generated grammar:** no "1 rows", no a/an slips, no `undefined`/`NaN`, no doubled words and no "the box" in 16,243 sentences.
- **Voice:**
  - The Unit 1 times-sign line now sounds different from the screen line, as intended.
  - The Fact Warm-up says "42 seconds" and "1 minute 5 seconds".
  - The timer is skipped by the voice, and the start and end cards read aloud.
- **Honest praise:** a right No is praised with "Right!" everywhere I looked. The new empty "Facts to work on" list says "Every fact was right and fast. Great work!" only when that is true.

## 5. Out of my lane (for the curriculum checker)

- **U4 Check Q4 ("Mia says 6 × 7 = 48"):** this lab plays the show-it picture on a right answer (`PlayShowOnRight`). Check whether that replay's captions show 5 × 7 = 35 and 42 before steps 2–3 ask for them.
- **U4 Watch 7 × 4, last step (E2-33):** the 3s sentence has no picture of 3 rows.
- **U5 column claims (E2-37):** a "Yes" (every answer is even) can't be checked with one answer. The hint for the Yes side ("Try 2 × 2. Is it even?") checks one answer, but the explain uses "each step adds 4". The method may need one clear way.
- **U4 Check Q2 step 2 ("Take away 1 row of ☐."):** the 7 is printed in the step above ("10 rows of 7"), so the step is a copy even without the nudge (E2-29c).
- **U3 "Three numbers", the a × 2 path:** with a = 9 the student skip counts by 5s 18 times. Check that this is wanted, or steer the "rows" path to small a.

## 6. Guideline gaps (proposed; not applied)

- **G-4 (`checklist.md` §3 Giveaways, add):** "A why line that counts on stops before the answer: 'Count on 4 from 12', never '13, 14, 15, 16'. A praise line stays on screen above every later box in the Check, not just the next one; it must not name any of their answers. (MG7 Multiplication Foundations, round 2, 2026-12-06; all grades.)"
- **G-5 (`checklist.md` §3 Generated plurals and prepositions, add):** "A story pool's container keeps its own preposition (marbles *in* a bag, cookies *on* a plate). Store it with the pool and use it in every template and hint. (MG7 Multiplication Foundations, round 2, 2026-12-06; all grades.)"

## 7. What I could not check

- The real iPad voice and real students.
- The two runtime paths of the custom steps ("Which two first?", "Which fact will you start from?"). I read them in the code and in the `r1_*` screenshots. The generator dump only follows the default path.
- The captions the Check pictures replay on a right answer (`PlayShowOnRight`). I did not render them.
- Explore controls at every value: this lab's Explore is fixed Watch examples, and I read all of their captions and `speak` lines.

**Counts (new this round):** Blocker 0 · Major 1 · Minor 6 · Polish 7.
**Round-1 English items:** 28 Fixed · 0 Not fixed · 1 of the 28 Fixed but caused a new problem (E1-05 → E2-31).
