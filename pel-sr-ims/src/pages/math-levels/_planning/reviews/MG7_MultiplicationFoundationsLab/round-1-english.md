# MG7 Multiplication Foundations: English check, round 1

- **Lab:** MG7 Multiplication Foundations (`MG7/MG7_MultiplicationFoundationsLab.tsx`, `MG7/MultiplicationFoundationsLab/`), plus the student text in `shared/components/FactWarmup.tsx` and the teacher text in `pages/admin-fact-warmups/`.
- **Round:** 1 (full review). **Date:** 2026-12-06. **Reviewer:** math-lab-english-checker.
- **Grade assessed:** 3rd (students working at that level, iPad, read-aloud on). Text a student reads alone was also held to the **2nd-grade** file (12 words, no passive, no relative clauses).
- **Checked against:** `grade-3.md`, `grade-2.md`, `checklist.md`, `math-language-traps.md`, `english-learners.md`, builder "Audience and language" + "Read-aloud", the approved plan (`mockup/index.html`, `mockup/answers.json`, `fact-warmup-spec.md`), `round-0-build.md`, the screenshots, and the vocabulary lists of the labs this one needs (MG5 Even/Odd & Arrays, MG6 Place Value & Fluency).
- **Assumptions:** "times as many" is kept on purpose (Mr. Lee, decision 8B), so it is not reported. "Lee" as a story name was in the approved decision 5A text and is a known MG5 name, so it is not reported. Unit 6 (Multiplying by Tens) was reviewed twice in MG6. I re-read it but found nothing new.
- **How:** `node scripts/english-check.cjs --grade 3` on the shell, the lab folder and `FactWarmup.tsx`: 461 strings, 0 over 15 words, 34 flags (all read). Then a scratch esbuild bundle ran every Practice bucket 300 times and every unit Test 200 times: 10,068 distinct sentences, searched for grammar slips and read by sample. Then every Watch caption, Check line, Key Idea and the shell, in the order a student meets them.

---

## 1. Verdict

**Close, but not ready yet: 0 Blockers and 2 Majors.**
- The sentences are short (0% over the limit anywhere) and the voice handles every symbol.
- The biggest problem is in Unit 5. Its odd-times-odd rule line says "**Odd groups** of an odd number". A student hears "odd" as "strange" right where the word is being given its math meaning.
- The second problem is in the Checks. Four Check nudges and "why" lines say the answer the student just missed.

## 2. Scorecard

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | OK ("table" untaught) | — | Strong | Strong |
| U1 What × Means | Strong (0%) | OK | Strong | — | OK (write/say line) | Strong |
| U2 Word Problems | Strong (0%) | Strong | Strong | Strong (Table 2 types, question last, 2–4 sentences; 8B kept) | Strong | Strong |
| U3 Turn It and Break It Apart | Strong (0%) | Weak ("1 rows", "Does 4 × 2 first give…") | OK ("pair" means two numbers here) | — | OK | Strong |
| U4 Facts | Strong (0%) | Weak ("1 rows") | OK ("near fact" untaught) | — | Strong | OK (3-step prompts, fine) |
| U5 Patterns | Strong (0%) | OK | Weak ("odd groups", "table", "every answer has a twin") | — | Strong | Strong |
| U6 Multiplying by Tens | Strong (0%) | Strong | Strong | — | Strong | Strong |
| Module Test | Strong (0%) | Weak (the "1 rows" draws reach it) | OK | Strong | Strong | Strong |
| Fact Warm-up (student) | Strong (0%) | OK (one passive) | Strong | — | Weak (cards not read aloud; "42 s") | Strong |
| Fact Warm-up Report (teacher) | Strong | Strong | Strong (plain words, no codes) | — | — | Strong |

---

## 3. All findings

### Unit 5: Patterns

**E1-01 · Major · "Odd groups" uses the everyday meaning of *odd* at the moment the rule is taught**
- **Where:** `diagrams/mfScenes.tsx:1106`. Unit 5 Watch, tab "3 groups of 5", last step (`pairsScene` with `rule`).
  - App: MG7 → Patterns → Explore → Watch, the 3 groups of 5 example (it sits beside the 6s column), Next to the last step.
  - Shown every time the student watches this example.
- **Text:** "Odd groups of an odd number leave one alone. Odd × odd is odd." Spoken: "…Odd times odd is odd."
- **Breaks:** `grade-2.md` → Watch for ("Odd also means strange"; don't explain a word with a word that has a math meaning); traps §1; `grade-3.md` → Grammar (noun phrases more than 4 words).
- **Why it matters:** "Odd groups" sounds like "strange groups". The student needs "an odd *number* of groups", and the sentence packs both odd numbers into one noun phrase. This is the only sentence that states the rule (decision 12A) before the Key Idea repeats it.
- **Rewrite:** "3 groups. 5 in each. Both are odd. One dot is left alone. Odd × odd is odd." This keeps the numbers on screen and states the rule last. If a general line is wanted: "An odd number of groups. An odd number in each. One is left alone."

### Every unit's Check (Units 3 and 4)

**E1-02 · Major · Check nudges and "why" lines that say the answer**

A Check's first-miss line must point, not answer (builder: "A wrong-answer message must not state the answer"; checklist §3 Giveaways). These four say the number the box asks for. A student who guesses wrong reads the answer and types it, and the Check passes them without checking anything.

| # | Where | Asks | Text now | Rewrite |
|---|---|---|---|---|
| a | `units/PropertiesOfMultiplication.tsx:58` (U3 Check Q1 nudge) | "Now it is 7 rows of ☐." → 5 | "Turn it. The rows become columns. Each row now has 5." | "Look at the turned picture. Count the dots in one row." |
| b | `units/PropertiesOfMultiplication.tsx:90` (U3 Check Q1, last step nudge) | "So 5 × 7 = ☐" → 35 | "Turning it keeps the total. 7 × 5 = 35." | "Turning it keeps the total. Look at your answer for 7 × 5." |
| c | `units/PropertiesOfMultiplication.tsx:232` (U3 Check Q4, why for 410) | "4 × 10 = ☐" → 40 | "4 tens. Count 10, 20, 30, 40." | "4 tens. Count by 10s, 4 times." |
| d | `units/OneDigitFactsFluency.tsx:122` (U4 Check Q2, why for 60) | "9 × 7 = 70 − 7 = ☐" → 63 | "70 − 7 is 63. Count back 7 from 70." | "Count back 7 from 70." |

- **Where in the app:** MG7 → Turn It and Break It Apart (or Facts) → Explore → Check for Understanding, then type a wrong answer at that step.
- **How often:** every student who misses that step.

### Unit 3: Turn It and Break It Apart

**E1-03 · Minor · "1 rows" in generated sentences (also Unit 4)**
- **Where:**
  - Unit 3 Practice "Does it work?": `units/PropertiesOfMultiplication.tsx:459–466` (`short = R − 1` is 1 when R = 2).
  - Unit 3 Test and Module Test: `units/PropertiesOfMultiplicationTest.tsx:60–63`.
  - Unit 4 Practice "0s, 1s, 5s and 10s": `units/OneDigitFactsFluency.tsx:258` (story) and `:262` (picture label), when the fact is 1 × b.
  - How often: about 1 in 5 "Does it work?" problems on the No side, and about 1 in 10 of the "easy" Facts draws.
- **Real text (generator run):**
  - "Sam breaks 2 rows of 7 into 2 rows of 5 and **1 rows** of 2. Does that work?"
  - "1 × 7: **1 rows** of 7."
- **Breaks:** checklist §3 "Generated plurals"; builder "Generated sentences must be grammatical for every value".
- **Rewrite:** use the lab's `rowsW(n)` ("1 row" / "5 rows") in all three places:
  - "Sam breaks 2 rows of 7 into 2 rows of 5 and 1 row of 2. Does that work?"
  - "1 × 7: 1 row of 7."

**E1-04 · Minor · Practice hints that are the answer**

Practice hints may point strongly, but the first hint must not *be* the answer (Mr. Lee's self-learning-hints rule; checklist "Hints at the smallest values").

| Where | Step | Hint now | Rewrite |
|---|---|---|---|
| `units/PropertiesOfMultiplication.tsx:312` (U3 "Turn it") | "Now it is 7 rows of ☐." → R | "Turn it. Each new row has 4." | "Turn it. Count the dots in one new row." |
| `units/PropertiesOfMultiplication.tsx:503` (U3 "Three numbers") | "2 × 5 = ☐" → 10 | "2 × 5 makes 10. Tens are easy." | "Find 2 × 5 first. It makes a ten." |
| `mfLogic.ts:223` (U4 "0s, 1s, 5s and 10s", 1 × b) | "1 × 7 = ☐" → 7 | "1 row of 7 is just 7." | "1 row. How many dots are in it?" |
| `mfLogic.ts:222` (U4, 0 × b) | "0 × 7 = ☐" → 0 | "There are no rows. So there are no dots." | "There are no rows. How many dots can there be?" |

(The Show me lines may keep the full sentences. They come after a second miss.)

**E1-05 · Minor · "pair" means two numbers in Unit 3 and two dots in Unit 5, and it sounds like "pear"**
- **Where:**
  - `units/PropertiesOfMultiplication.tsx:35` (Look here "Pick an easy pair."), `:514` (Practice story), `:576` (Key Idea "multiply an easy pair first").
  - `diagrams/mfScenes.tsx:705` ("Pick an easy pair: 2 × 5 = 10 in each tray."), `:741` ("Pick the pair that is easy.").
  - App: Turn It and Break It Apart → Explore → tab "Three numbers: 3 × 2 × 5".
- **Breaks:**
  - `english-learners.md` ("Several words for one idea"; one meaning per word in a lab).
  - traps §2 (pair/pear). MG5 taught "A pair is 2" (two counters), and Unit 5 uses it that way.
- **Rewrite:** say "two numbers":
  - "Multiply two numbers first. Pick two that are easy: 2 × 5 = 10 in each tray."
  - "The same total either way. Pick the two that are easy."
  - Key Idea: "Three numbers: multiply two easy ones first."
  - Look here: "Look here. Pick two easy numbers."

**E1-06 · Minor · "Does 4 × 2 first give 40 too?"**
- **Where:** `units/PropertiesOfMultiplication.tsx:238`, U3 Check Q4 third step.
- **Breaks:** `grade-3.md` → Grammar. "4 × 2 first" is a squeezed clause, and the spoken "Does 4 times 2 first give 40 too" is hard to parse by ear.
- **Rewrite:** "Now do 4 × 2 first. Do you still get 40?"

### Unit 1: What × Means

**E1-07 · Minor · "We write 3 times 4. We say 3 times 4." (two identical sentences to the ear)**
- **Where:** `diagrams/mfScenes.tsx:156`, the `speak` line of the first Watch example (3 bags of 4), step "We write 3 × 4. We say 3 times 4."
- **Breaks:** builder "Two captions in a row never say the same words"; checklist "How it sounds".
- **Why:** on screen the two sentences differ (× vs "times"). Heard, they are the same. A listener can't tell what is being taught (decision 1A's point is that × is *said* "times").
- **Rewrite (spoken only; the screen text stays as approved):** `speak: "3 groups of 4. We write it with the times sign. We say 3 times 4."`

**E1-08 · Minor · "What goes in the box?"**
- **Where:**
  - `units/WhatMultiplicationMeans.tsx:241` (Practice "Equal groups", step 3).
  - `units/WhatMultiplicationMeansTest.tsx:33` (Test "We write this as ☐ × 4. What goes in the box?").
- **Breaks:** checklist §3, MG6 additions ("The sentence calls it 'the blank' … never 'the box'"). See Guideline gap G-1: traps §8 still says "the box" is approved.
- **Rewrite:** "We write ☐ × 4 = 12. What goes in the blank?" Or follow the Check's own pattern: "We write ☐ × 4. How many groups?"

**E1-09 · Minor · "4 + 3 adds one bag."**
- **Where:** `units/WhatMultiplicationMeans.tsx:239`. Practice "Equal groups", step 2 diagnose, when the student types bags + dots in a bag.
- **Text:** "4 + 3 adds one bag. Skip count every bag."
- **Breaks:** `grade-3.md` (an equation as the subject of a sentence, and the sentence doesn't say what went wrong).
- **Rewrite:** "You added 4 + 3. Skip count by 3s, one bag at a time."

### Unit 4: Facts

**E1-10 · Minor · "near fact" is never taught**
- **Where:**
  - `units/OneDigitFactsFluency.tsx:295`: Practice story "Near facts get mixed up. Check Ana's answer."
  - `:283`: diagnose "54 is a near fact. Use the steps."
  - `:200`: Check Q4 show-it "Near facts get mixed up."
- **Breaks:** checklist §3 Untaught words. The phrase isn't on any vocabulary list.
- **Rewrite:**
  - Story: "Facts that are close get mixed up. Check Ana's answer."
  - Diagnose: "54 is the answer to a fact close by. Use the steps."
  - Show-it: "Watch: 6 × 8 = 48. Close facts get mixed up."

**E1-11 · Minor · "Take 7 from 70." (word order)**
- **Where:** `units/OneDigitFactsFluency.tsx:121`, U4 Check Q2 last step nudge ("70 − 7. Take 7 from 70.").
- **Breaks:** traps §3 (the words name the smaller number first).
- **Rewrite:** "Start at 70. Take away 7."

### Unit 5: Patterns (continued)

**E1-12 · Minor · "So 3 × 5 = 15 is odd." (equation as the subject)**
- **Where:** `diagrams/mfScenes.tsx:1094`. Every pairs picture's result step:
  - Unit 5 Watch (3 groups of 5, 3 groups of 4)
  - Check Q2 show-it
  - Practice "Even or odd?" and "Is the rule right?" pictures
- **Breaks:** checklist §3 MG6 additions ("an equation is never the subject of a sentence"). Spoken, "equals 15 is odd" runs together.
- **Rewrite:** "3 × 5 = 15. So 15 is odd."
- **Same pattern, Polish:** "Ana says 3 × 5 is odd." (`units/PatternsInTheTable.tsx:316`, `PatternsInTheTableTest.tsx:58`) could be "Ana says the answer to 3 × 5 is odd."

**E1-13 · Minor · "Every answer has a twin" isn't true, and "half as many" is a 4th-grade comparison**
- **Where:**
  - `diagrams/mfScenes.tsx:1155` (Watch "Twins", last step: "Every answer has a twin. So you learn about half as many facts.")
  - `units/PatternsInTheTable.tsx:34` (Look here), `:356` (Practice story "Every answer in the table has a twin."), `:418` (Key Idea, on screen the whole time).
- **Breaks:**
  - checklist §3 Text vs. picture: the diagonal answers (1, 4, 9, 16, 25) have no twin, and the line is drawn right through them.
  - `grade-3.md` → Not yet ("times as many" is 4th; "half as many" is the same comparison structure, and 8B kept only "times as many").
- **Rewrite:**
  - Watch: "Most answers have a twin. So there are fewer facts to learn."
  - Look here: "Look here. The twin is across the line."
  - Practice story: "Most answers in the table have a twin."
  - Key Idea: "Most answers have a twin across the line."

**E1-14 · Minor · "Rows are the first number. Columns are the second." (unclear by ear)**
- **Where:** `diagrams/mfScenes.tsx:1140`, the first step of every times-table picture. It shows in the Watch "Twins", Check Q3 and Practice "Twins".
- **Breaks:** `grade-3.md` (a row isn't a number). The sentence means "the numbers down the side are the first number".
- **Rewrite:** "The first number is down the side. The second number is across the top." (blue side, orange top, as drawn)

**E1-15 · Minor · "table" / "times table" is used but never taught**
- **Where:**
  - Shell home `MG7_MultiplicationFoundationsLab.tsx:135` ("Find the patterns in the table.")
  - Unit 5 goal `units/PatternsInTheTable.tsx:410` ("Find patterns in the times table…")
  - Practice story `:257` ("The 4s column of the times table.")
  - Practice twins story `:356`
- **Breaks:** checklist §3 Untaught words; traps §1 ("table" also means furniture). None of the needed labs' lists teach it, and no Watch caption names the table.
- **Rewrite:** add one caption to the twins Watch's first step: "This is a times table. Each box holds a times fact." Or, until then, write "the times facts" on the home page and in the goal.

**E1-16 · Minor · "The tens digit goes up 1" for 9 + 10**
- **Where:** `units/PatternsInTheTable.tsx:372`, Practice "The 9s" hint when the start is 1 × 9 (k = 1, about 1 draw in 8).
- **Real text:** "1 × 9 = 9. Add 10: 9 + 10 = ☐". Hint: "Add 1 ten. The tens digit goes up 1." But 9 has no tens digit.
- **Breaks:** checklist "Hints at the smallest values".
- **Rewrite:** `k === 1 ? "Add 1 ten. 9 and 1 ten." : "Add 1 ten. The tens digit goes up 1."`

### Fact Warm-up (`shared/components/FactWarmup.tsx`)

**E1-17 · Minor · The start and end cards are not read aloud**
- **Where:** `FactWarmup.tsx:220` (start card), `:239` ("Fact 1 of 10"), `:277–293` (end card).
  - App: Units 4–6 → Practice → ⚡ Fact Warm-up.
  - Every warm-up.
- **Breaks:** builder Read-aloud (MG6–MG11 keep read-aloud). Plain `<p>`s have no speaker icon and don't auto-read. A student who reads below grade doesn't hear "You will be timed" or the end-card result. Only the countdown and the feedback are spoken.
- **Fix:** make the start-card line and the end-card lines `<ReadAloud as="p">`. Don't make the fact itself auto-read: it is timed.

**E1-18 · Minor · Times are written "42 s" and "1:05"**
- **Where:** `shared/engine/factWarmup.ts` `clock()`. Shown in `FactWarmup.tsx:209, 221, 277, 293`.
- **Breaks:** `grade-2.md` → "Short unit names … write the whole word". The voice reads "42 s" as "42 ess" and "1:05" as a time of day ("1 oh 5").
- **Rewrite:** for the student cards, "42 seconds" and "1 minute 5 seconds". The ticking timer at the top may stay "0:42" if it is `data-tts-skip`. The teacher report can keep "s".

### Vocabulary list

**E1-19 · Minor · `_planning/Grade-3/MultiplicationFoundationsLab/vocabulary.md` is not in the board format and is missing words**
- **Format:** it is one table, but the builder's required format is a header, `## Unit N: Title` per unit, file:line for each word, `## Shell / all units`, `## Words this lab avoids on purpose`, and `## Findings`. The All Levels "Lab order & vocabulary" board reads those headings.
- **Missing words:**
  - times table / table (E1-15)
  - near fact (E1-10)
  - times fact (Unit 6 Watch)
  - "step down" (Unit 5)
  - "end to end"
  - "holds" ("Each box holds 6")
  - lengths / feet / inches as used here
- **Avoided on purpose, not recorded:** commutative / distributive / associative (7A), parentheses (7A), "add a zero" (11A), ruler (9A).
- **Wrong source:** "partner", "pair" and "column" are listed as first taught here, but they come from MG5 Even/Odd. Mark them "From MG5".

### Polish (clearer, but the student would get there)

**E1-20 · Polish · "You will be timed." (passive)**
- **Where:** `FactWarmup.tsx:220`. These are the spec's words, so change them only if Mr. Lee agrees.
- **Rewrite:** "10 facts. A clock will time you. Go fast, and get them right."

**E1-21 · Polish · One way to say each Facts step**
- **Where:**
  - `mfLogic.ts:226` says "Each column has 5", but `diagrams/mfScenes.tsx:786` says "Each column is 5".
  - `mfLogic.ts:227, 256` say "Skip count 7 fives", while every other unit says "Skip count by 5s".
  - `mfScenes.tsx:916` says "Double it: 2 rows more", not "2 more rows".
- **Rewrite:**
  - "Each column has 5." in both places.
  - "Skip count by 5s, 7 times." (the form Unit 3 uses)
  - "Double it: 2 more rows, 14 more."

**E1-22 · Polish · Home: "Find × in word problems."**
- **Where:** `MG7_MultiplicationFoundationsLab.tsx:135`. Spoken, it is "Find times in word problems".
- **Rewrite:** "Find equal groups in word problems."

**E1-23 · Polish · Practice type names a student can't decode**
- **"Size first":** `units/MultiplicationWordProblems.tsx:306, 519`, also the Watch tab `:251`. Rewrite: "Each box holds…"
- **"Is the rule right?":** `units/PatternsInTheTable.tsx:325, 427`. The problem checks one claim, not a rule. Rewrite: "Even or odd? Check it."

**E1-24 · Polish · "How long is the line?" when no line is named (no picture on the Test)**
- **Where:**
  - `units/MultiplicationWordProblemsTest.tsx:73` ("How many feet long is the line?") and `:81`
  - Practice `units/MultiplicationWordProblems.tsx:357`
- **Rewrite:** "Each board is 4 feet long. Jo lays 5 boards end to end. How many feet long are they in all?"

**E1-25 · Polish · "The 9s digits add to 9."**
- **Where:** `units/PatternsInTheTable.tsx:190`, Check Q4 show-it.
- **Rewrite:** "Watch: 7 + 2 = 9. The digits of a 9s answer add to 9."

**E1-26 · Polish · "An odd number times an odd number is always…"**
- **Where:** `units/PatternsInTheTableTest.tsx:47–48`. Spoken, it trails off with no question.
- **Rewrite:** "An odd number times an odd number. Is the answer even or odd?" Use the same pattern for the even version.

**E1-27 · Polish · Unit 1 Key Idea: "Equal groups all have the same number."**
- **Where:** `units/WhatMultiplicationMeans.tsx:425`. "The same number" of what?
- **Rewrite:** "Equal groups each have the same number of dots."

**E1-28 · Polish · "Right! A 3 and a 6. Not the same size."**
- **Where:** `units/MultiplicationWordProblems.tsx:170`.
- **Rewrite:** "Right! A group of 3 and a group of 6. Not the same size." (the same words as the show-it)

---

## 4. What's working well

- **Length:** 0 of 461 strings are over 15 words, and most are under 8. Read-alone text also meets the 2nd-grade limit.
- **The voice:**
  - × is read "times", ☐ "blank", and "4s" "fours".
  - "10s" says "tens".
  - Each Watch caption is a short, single idea.
- **Word problems:**
  - Every story is a CCSS Table 2 3rd-grade type: equal groups, arrays, lengths end to end.
  - Each has 2–4 sentences, with the question last.
  - No keyword teaching: the "Add or multiply?" bucket makes the student decide from the situation (a group joins vs. equal groups).
- **No property names and no parentheses anywhere (7A).** "Never add a zero" holds (11A).
- **Yes/No:** every one has a follow-up, a right No is praised "Right!", and the "That works. Next time, try 5 and …" line follows the strategy-step rule.
- **Story pools:** the names are easy to say. The things and verbs (bakes / plants / sets up / lines up) are familiar, and no pool word is a homophone.
- **Teacher report:** plain words and no codes ("Known / Getting there / Work on it / Not seen yet", "Quit early", "Only you see this").

## 5. Out of my lane (for the curriculum checker)

- **U3 Check Q2 praise:** "Yes! Any cut works." Practice "Does it work?" then asks about splits whose answer is No (a part that loses a row). A student may carry over "any cut works" and tap Yes. The split being judged isn't a single straight cut.
- **U2 Check Q1:** "Each box holds 6 eggs. Sam has 3 boxes. How many boxes?" The answer is in the story. That's a scaffold by design, but it checks reading, not groups.
- **U5 "The 4s column … Each step down adds ☐":** the column's name ("4s", also in the picture header) is the answer. The same goes for the Test's "In the 2s column, each step down adds ☐."
- **U4 Test, fives with no picture:** "5 × 8. 5 rows of 8. Each column has 5. How many columns?" has no picture to look at.
- **Test pictures' `aria-label`s state the answer** (VoiceOver users only, not the lab voice). Example: U1 Test "☐ × 3 = 12" over a picture labeled "An array of 4 rows of 3 dots" (`WhatMultiplicationMeansTest.tsx:47`).

## 6. Guideline gaps

- **G-1 (`math-language-traps.md` §8):** it still says "`☐` is spoken 'blank' while the text may call it 'the box' … don't flag it" (2026-11-18). `checklist.md` (MG6 additions, 2026-12-05) says "never 'the box'". Proposed replacement for the §8 bullet: "`☐` is spoken 'blank'. The sentence calls it 'the blank', never 'the box' (MG6 reviews, 2026-12-05; replaces the 2026-11-18 note)."
- **G-2 (`grade-3.md` → Not yet):** add "*half as many / twice as many* (the same 4th-grade comparison as *times as many*; MG7 Multiplication Foundations, 2026-12-06; grade 3)." Ask Mr. Lee whether 8B's "keep times as many" covers these too.
- **G-3 (`checklist.md` §3 Double meanings):** add "A word a needed lab taught with one meaning (MG5: *pair* = 2 counters) keeps that meaning in later labs; give a new meaning a new word (*two numbers*) (MG7 Multiplication Foundations, 2026-12-06; all grades)."

## 7. What I could not check

- The real iPad voice, especially "pair" vs "pear", how "…" is read, and the speed of the Fact Warm-up countdown.
- Real students.
- Every Explore step at every control value. The Watch examples are fixed numbers, and I read all of their captions in `mfScenes.tsx`. Practice pictures were checked only through the generator text, not rendered.
- Whether "Read all" on the Practice tab reads the Fact Warm-up card (E1-17 assumes it doesn't auto-read).

**Counts:** Blocker 0 · Major 2 · Minor 17 · Polish 9.
