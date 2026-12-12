# MG8 Multiplicative Comparison & Word Problems: English review, round 2

- **Lab:** MG8 Multiplicative Comparison & Word Problems (`MG8_MultiplicativeComparisonAndWordProblemsLab`), the 2026-12-12 rebuild
- **Round:** 2 (re-review after `round-1-fixes.md`)
- **Date:** 2026-12-12
- **Grade assessed:** 4 (`grade-4.md`, 18-word limit). Text a student reads alone was also checked against `grade-3.md` (15 words). Read-aloud is on: `speakableText()` was run on samples of every new symbol pattern ($☐, "…", "5s"/"12s", "× fact", "Story A", "n = ☐", "k × 8").
- **Files:** the shell, `mcKit.tsx`, `mcLogic.ts`, `mcWords.tsx`, `msStories.tsx`, `remStories.tsx`, `diagrams/mcScenes.tsx`, the 4 linked units, their Tests and `ModuleTest.tsx`. Old unlinked units and `ModuleTestOld.tsx` skipped. The curriculum review was not read.
- **Also used:** `round-1-merged.md` (Lead's calls L1–L6), `round-1-fixes.md`, checklist.md (incl. "Reasons in a multi-box question name no later answer", "Templates at 0 as well as 1", "Signs as words").

## 0. Status of last round's English fixes

| ID | Status | Note |
|---|---|---|
| E1-01 (L1) | **Fixed** | "so every egg has a spot" everywhere (questions, claims, Check Q1/Q3/Q4, Tests). "for every" is gone. See E2-45 for 3 holder words that still read a little like "one each" (Polish). |
| E1-02 (L3) | **Fixed** | "Rosa shares the rest equally into 8 bags. How many stickers are in each bag?" |
| E1-03 | **Fixed, but caused a new problem** | The numbers to round are named everywhere. The Test's "Keep the 4." (my own round-1 wording) clashes with "Rosa keeps 16" in the same unit: E2-37. |
| E1-04 (L4) | **Fixed** | "5 kids go on a trip. The trip costs $16 for each kid. They also pay $46 for the bus." |
| E1-05 | **Fixed, but caused a new problem** | The 4 listed lines are fixed. But my rewrite "That is the total." still tells the student that the number they typed is the next box's answer (Unit 1 Check Q2, Practice). Part of E2-33. |
| E1-06 | **Fixed** | `caps.eq` given; no "Call 's amount ?". |
| E1-07 | **Fixed** | Stored plurals ("puppies", "bags of rice"); "suitcase" replaces "trunk". |
| E1-08 | **Fixed** | "How many 5s make Ben's shells?" works with or without the picture. |
| E1-09 | **Fixed** | "The tent costs k times as much as the kite. What is k?" / "The pole is ☐ times as long as the stick." |
| E1-10 | **Fixed** | Check Q4 is 26 cookies, bags of 4, answer 7; `apart` keeps N out of the story. |
| E1-11 | **Fixed** | All listed lines are right at 1. Three other templates still break at 1: E2-34, E2-35, E2-36. |
| E1-12 | **Fixed, but caused a new problem** | "3 is the number of kids left over" (my rewrite) is now said when a student types 3 for "How many teams are full?", and the next box asks how many are left over. Part of E2-33. |
| E1-13 | **Fixed** | "blocks" in Units 1–2. One leftover: the Unit 2 cut picture says "parts", the sign reason says "blocks of p" (E2-40). |
| E1-14 | **Fixed** | "one more piece of". |
| E1-15 | **Fixed** | Max in the Unit 2 Watch, Rosa in Unit 3 Check Q2. |
| E1-16 (L5) | **Fixed** | "Call it n." |
| E1-17 | **Fixed** | No passives in the stories or the statement replies. |
| E1-18 | **Fixed** | "Some eggs break. Take away." / "Kim eats some. Take away." |
| E1-19 | **Fixed** | No "→" (lines read "22 is about 20."). |
| E1-20 | **Fixed** | "Now check. 7 × 21 = ☐" / "… Call it n. n = ☐". |
| E1-21 | **Fixed** | "How much does the puppy weigh? Call it p." |
| E1-22 | **Fixed** | `EVERY` in every Practice and Check place; plain in Tests. |
| E1-23 | **Fixed** | Picture uses the pool's verb ("5 kids go on each team"). |
| E1-24 | **Fixed, but caused a new problem** | No more echo questions. The new lines ("12 tells how much more.") confirm the follow-up's answer (Unit 2 Check Q2, Q3, Practice True statements). Part of E2-33. |
| E1-25 | **Fixed** | "Learn how times as many is different from more than." (The Unit 2 goal still says "Tell them apart": E2-42.) |
| E1-26 | **Fixed** | "35 = 5 × 7. That means …" |
| E1-27 | **Fixed** | "What number is 7 times as many as 8?" in the Test too. |
| E1-28 | **Fixed** | "5 times as many as 9 is ☐." |
| E1-29 | **Fixed** | "A string is 6 inches long. … 24 = ☐ × 6. How many strings fit along the ribbon?" |
| E1-30 | **Fixed** | "answer to Step 2", "First, estimate." |
| E1-31 | **Fixed** | Test review lines keep nouns ("We need 8 cartons."); the Watch work line is "4 R 3". |
| E1-32 | **Fixed** | "If you add or take away first, …" |

**Totals:** 28 Fixed · 0 Not fixed · 4 Fixed, but caused a new problem (E1-03, E1-05, E1-12, E1-24). All 4 new problems are in E2-33 and E2-37 below.

## 1. Verdict

**Almost ready. There is no Blocker and 1 Major.** All 32 round-1 English items are fixed. Every sentence is within 18 words, the risky phrases are gone ("for every egg", "with 8 friends", "each number", "fee"), and the voice reads the new text well.

The one Major is a pattern: a wrong-answer line says what the typed number *is* ("12 tells how much more", "That is the total", "The 3 left over …"), and the next box asks for that same number. Three of these came from my own round-1 rewrites. The rest are Minor and Polish template and wording fixes.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| 1 Times As Many | Strong (0%) | OK (E2-41) | Strong | Strong | Strong | OK |
| 2 Times As Many or More Than? | Strong (0%) | OK | OK (E2-39, E2-40, E2-42) | Strong | OK ($☐, "…") | OK |
| 3 Multistep Word Problems | Strong (0%) | Strong | OK (E2-39) | Strong | Strong | OK (Check Q3 and Test share items are 6–7 sentences with the directions) |
| 4 Remainders in Stories | Strong (0%) | Weak at 1 (E2-34, E2-35, E2-36) | OK ("the ones left over", E2-38) | Strong | Strong | OK |
| Module Test | Strong (0%) | OK | OK (E2-37 reaches it) | Strong | OK | OK |

The script found 458 strings, 0 over 18 words. Its 37 flags are 31 "left over" trap notes (the taught remainder word, used correctly), plus 3 "1 are" notes, 1 "them" note, 2 relative-clause notes and 1 if-first note. I read each one. The real ones are E2-34 to E2-36. The others are guarded or fine.

## 3. Findings

### All units

**E2-33 · Major · Wrong-answer lines tell the student that the number they typed is the next box's answer.**
- **Breaks:** checklist "Reasons in a multi-box question name no later answer" (MG7 Division round 4): never confirm a wrong number as another box's answer, "even when the student typed it"; "Giveaways" (a reviewer's own rewrite counts).
- **Instances:**

| Where | Line (typed number) | The box that asks for it next |
|---|---|---|
| `units/TimesAsMany.tsx:62`, Check Q1 | "15 tells how many shells. This asks how many blocks." (15) | Check Q2 "n = ☐" (15) |
| `units/TimesAsMany.tsx:81`, Check Q2 Equation line | "That is the total. Write the number of blocks, then what is in each block." (15) | Answer line "n = ☐" (15) |
| `units/TimesAsMany.tsx:250`, Practice "Times as many story" step 1 | "That is the total. How many blocks?" (k × one) | step 3 "n = ☐" |
| `units/TimesOrMore.tsx:115`, Check Q2 | "12 tells how much more. This asks how many times." (12) | follow-up "How much more does the book cost? $☐" (12) |
| `units/TimesOrMore.tsx:143`, Check Q3 | "18 tells how much longer. This asks how many strings fit." (18) | follow-up "How many inches longer is the ribbon?" (18) |
| `units/TimesOrMore.tsx:493`, Practice "True statements" step 1 | "`${v}` tells how much longer. This asks how many times." | step 2 "How many feet longer is the pole?" |
| `units/RemaindersInStories.tsx:104`, Check Q2 | why 8: "The 3 left over do not make a full team." | follow-up "How many kids are left over?" (3) |
| same line | why 3: "3 is the number of kids left over. How many full teams?" (3) | same follow-up (3) |

- **Rule for the rewrite:** say what *this* box asks and how to find it. Never say what the typed number is when a later box asks for it, and never name the later number.
- **Rewrites:**
  - TimesAsMany:62: "This asks how many blocks. Count the blocks of 5."
  - TimesAsMany:81: "Write the number of blocks first, then what is in each block."
  - TimesAsMany:250: "This asks how many blocks of `${one}`. Read the times."
  - TimesOrMore:115: "This asks how many times. How many 3s make 15?"
  - TimesOrMore:143: "This asks how many strings fit. How many 6s make 24?"
  - TimesOrMore:493: "This asks how many times. Count by `${s}`s."
  - RemaindersInStories:104 (8): "One team is not full. Count only the full teams."
  - RemaindersInStories:104 (3): "This asks for full teams. Count by 5s."
- **Lines that may stay:** lines whose number was already answered or printed. Examples are TimesAsMany:116 "42 is the total" (42 is printed), MultistepStories:138 "That is the total with the bus" (84 is the claim) and RemaindersInStories:156–158. No later box asks for their number.

### Unit 4: Remainders in Stories

**E2-34 · Minor · "1 more eggs" (template at 1).**
- **Where:** `units/RemaindersInStories.tsx:310`, `questionStep` explain for the "fill" kind (Practice "Left over", half its draws).
- **Text:** "6 − 5 = 1 more eggs."
- **How often:** whenever d − r = 1, which is about 1 in 4 fill draws.
- **Breaks:** checklist "Generated plurals"; "Captions at 1".
- **Rewrite:** `${d} − ${r} = ${d - r}. ${nOf(d - r, h.one, h.many)} more.` gives "6 − 5 = 1. 1 more egg." `answerWords`/`wrapOf` already do this right.

**E2-35 · Minor · "It needs a table too" about a child.**
- **Where:** `units/RemaindersInStories.tsx:302`, the "needed" hint at r = 1.
- **Text:** "7 full tables and 1 child left over. It needs a table too." The player holder gives "1 player left over. It needs a team too."
- **How often:** 2 of the 9 holders, at r = 1.
- **Breaks:** checklist "a/an, pronouns that match names" (generated text).
- **Rewrite:** name the thing instead of using a pronoun at 1: "The 1 child left over needs a table too." (the same form `claimProblem` already uses at `:432`).

**E2-36 · Minor · "Which question?" Show me breaks at 1 and quotes a question.**
- **Where:** `units/RemaindersInStories.tsx:382–386`.
- **Text:**
  - At r = 1: "The eggs left over need a carton too: 8." (only 1 egg is left over)
  - All draws: 'So it is "How many cartons do we need so every egg has a spot?"' The voice reads the quoted question as a question at the end of a statement.
- **Breaks:** "Generated plurals" (at 1); checklist "No quoted names inside a question" (the voice joins them).
- **Rewrite:**
  - Use `leftWords`, as in `claimProblem`.
  - End with a statement: "The 1 egg left over needs a carton too: 8. Pick the question about cartons we need." The other kinds become "Pick the question about full cartons." / "Pick the question about eggs left over."

**E2-38 · Minor · "The ones left over" in a lab where "ones" is a place.**
- **Where:** `units/RemaindersInStories.tsx:467`, Key Idea.
- **Text:** "The ones left over need one more group."
- **Breaks:** traps §1 (double meanings: "ones" is a place-value word from grade 1 on); checklist "A word keeps the meaning a needed lab taught".
- **Rewrite:** "The things left over need one more group." Or use the Watch's words: "The kids left over need one more van."

### Unit 3: Multistep Word Problems

**E2-37 · Minor · "Keep the 4." means "don't round it", but "keeps" means "takes out" in this unit.**
- **Where:** `units/MultistepStoriesTest.tsx:67`, the `aboutQ` follow-up in the Test and the Module Test (my round-1 rewrite).
- **Text:** "Round 47 and 36 to the nearest ten. Keep the 4. About how much is 4 × 47 + 36?"
- **Why:** in this unit "Rosa keeps 16" is a take-away. "Keep the 4" can read as "take the 4 out". Practice never uses the phrase (its Estimate line prints the 4), so the Test meets it cold.
- **Breaks:** checklist "A word keeps the meaning a needed lab taught" / one meaning per word in a lab.
- **Rewrite:** "Round 47 and 36 to the nearest ten. Do not round the 4. About how much is 4 × 47 + 36?"

**E2-39 · Minor · A sign used as a word.**
- **Where:**
  - `units/MultistepStories.tsx:338`, the Compare ways reason "It does not use ×."
  - `units/TimesOrMore.tsx:532`, Unit 2 Key Idea "think of a × fact"
  - `units/RemaindersInStories.tsx:274`, the divide hint "Think of a × fact: …"
- **Spoken:** "It does not use times." / "think of a times fact".
- **Breaks:** checklist "Signs as words" (MG7): a sign not between two numbers is written as its phrase.
- **Rewrite:** "It does not multiply." / "think of a times fact" (written out) or "think of a multiplication fact".

### Unit 2: Times As Many or More Than?

**E2-40 · Minor · One part, two names: "parts" in the picture, "blocks of p" in the reply.**
- **Where:** `units/TimesOrMore.tsx:380`, the "Find the smaller amount" sign reason.
- **Text:** "4 times as much: 4 blocks of p. Multiply." The cut picture and its captions say "Cut its bar into 4 equal parts." / "Each part is …".
- **Breaks:** grade-3.md "A renamed part gets one linking line"; checklist "One name per part".
- **Rewrite:** "4 times as much: 4 equal parts of p. Multiply."

### Unit 1: Times As Many

**E2-41 · Minor · Two comparisons in one sentence.**
- **Where:** `units/TimesAsMany.tsx:379` (Practice "Is it right?" after a right claim); `units/TimesAsManyTest.tsx:68` (Test and Module Test `claimBigQ`).
- **Text:** "7 times as many as 6 is ☐ more than 6."
- **Why:** the subject is itself a comparison phrase, and the reader must hold "7 times as many as 6" before meeting "☐ more than 6". Bottom-half readers slow down here. The claim already printed the product, so it can be named.
- **Breaks:** traps §6.1 (long noun phrase as subject); grade-4.md Watch for ("times as many" vs "more than", the key contrast).
- **Rewrite:** "7 times as many as 6 is 42. 42 is ☐ more than 6." (42 is in the right claim, so this gives nothing away.)

### Polish

**E2-42 · Polish · The Unit 2 goal uses the idiom E1-25 removed from the home page.**
- **Where:** `units/TimesOrMore.tsx:525`.
- **Text:** "Tell them apart from more-than stories."
- **Rewrite:** "Know how they are different from more-than stories."

**E2-43 · Polish · Two caption phrasings.**
- `diagrams/mcScenes.tsx:856`:
  - Text: "96 shared equally into 6 groups." This is a participle fragment, and the story says plates or bags, not groups.
  - Rewrite: "Share 96 equally into 6 parts."
- `diagrams/mcScenes.tsx:781`:
  - Text: "Slash them off the end." This is a phrasal verb.
  - Rewrite: "Cross them out at the end."

**E2-44 · Polish · The voice drops "…" and runs the count into the next sentence.**
- **Where:**
  - `units/RemaindersInStories.tsx:76` (Check Q1 hint)
  - `:103` (Check Q2 nudge)
  - `units/TimesOrMore.tsx:142` (Check Q3 nudge)
- **Spoken:** "8, 16, 24 How many eights fit in 50?"; "6, 12," (it stops mid-count).
- **Rewrite:** "Count by 8s: 8, 16, 24, and so on. How many 8s fit in 50?" / "Lay strings along the ribbon: 6, 12, and so on."

**E2-45 · Polish · Three holder words read a little like "one each".**
- **Where:** `mcLogic.ts:227`, `:229`, `:232`.
- **Text:** "… so every shirt has a bag", "… so every card has a pack", "… so every pencil has a cup".
- **Rewrite:** use `spot: "a spot"` for these three, as eggs, photos, plants and muffins already do. Teams and seats read naturally.

**E2-46 · Polish · The lay picture's first caption leaves out "long".**
- **Where:** `diagrams/mcScenes.tsx:584` (Unit 2 Watch, Check Q3, Practice "How many times?" and "True statements").
- **Text:** "The rope is 8 feet. The hose is 40 feet."
- **Rewrite:** "The rope is 8 feet long. The hose is 40 feet long." This matches the story text and E1-29.

**E2-47 · Polish · A length story's reply says "how much more".**
- **Where:** `units/TimesOrMore.tsx:344`, the "How many times?" k step, length draws.
- **Text:** "32 tells how much more."
- **Rewrite:** `money ? "more" : "longer"`. Also follow E2-33: "This asks how many times. Count by 8s."

**E2-48 · Polish · The Mixed title "Story" sits over items that are not stories.**
- **Where:** shell `:220`.
- **Text:** "Story" over "56 = 7 × 8. The = means the same as." (Read the equation) and "☐ is 7 times as many as 8." (Sentence to equation).
- **Rewrite:** "Problem". It is still neutral and true for every kind.

**E2-49 · Polish · "$☐" is spoken as just "blank".**
- **Where:** `units/TimesOrMore.tsx:121`; `units/TimesOrMoreTest.tsx:45`, `:61`.
- **Spoken:** "How much more does the book cost? blank"
- **Rewrite:** give the blank `data-tts-say="blank dollars"`, or ask "How many dollars more does the book cost?"

**E2-50 · Polish · The Unit 1 Check Q4 picture labels the first row "one".**
- **Where:** `diagrams/mcScenes.tsx:472` (`a || "one"`, used because Check Q4 has no name).
- **Text:** "one" beside a bar of 9. It can read as the number 1.
- **Rewrite:** label it "Start" (the caption already says "Start with 9.").

**E2-51 · Polish · A Test review line is only the question.**
- **Where:** `units/RemaindersInStoriesTest.tsx:79` (`whichQQ`, also in the Module Test).
- **Text:** the explain is "How many cartons are full?"
- **Rewrite:** `${Q[target].text} ${answerWords(target, Q[target].answer, h)}`, which gives "How many cartons are full? 7 cartons are full."

## 4. What's working well
- Every round-1 phrase that could flip a right answer is gone:
  - "so every egg has a spot" reads cleanly in all 9 holders, and "every" is bold and underlined only in Practice.
  - "shares the rest equally into 8 bags" can only mean 8.
  - The Test rounding line names its numbers.
- The Unit 2 "how much longer" Watch steps use plain, parallel sentences ("How much longer? Take away: 40 − 8 = 32. The hose is 32 feet longer."). The Check follow-ups use the same words.
- The new frame form ("The pole is ☐ times as long as the stick.") puts the subject first.
- Generated stories are right at 0: "Nothing is left over." "We need 4 vans, not 5." "Divide. Write the answer."
- The voice says "R" as "remainder" in every place. "Story A" and the letters (en, kay, pee, ess) are said clearly, and "5s" is said "fives".

## 5. Out of my lane
- The Unit 1 "Is it right?" right-claim follow-up ("☐ more than 6", a difference) is in Unit 1 Practice and the Unit 1 Test, but finding a difference is first taught in the Unit 2 Watch ("How much longer? Take away").
- Test `aboutQ` still prints the computation ("About how much is 4 × 47 + 36?"). The no-printed-computation rule may apply, as noted in round 1.

## 6. Guideline gaps (proposed; not edited)
- **checklist.md "Reasons in a multi-box question", add:** "This includes naming lines: '12 tells how much more', 'That is the total', '3 is the number left over' confirm the next box's answer. Say what this box asks instead ('This asks how many times.') (MG8 Multiplicative Comparison E2-33; all grades)."
- **checklist.md "Generated plurals", add:** "A pronoun after a count of 1 matches the thing: a child or player is never 'it'. Repeat the noun: 'The 1 child left over needs a table too.' (MG8 E2-35; all grades)."
- **traps §8, add:** "The voice drops '…'. End a count with "and so on." or a period (MG8 E2-44; read-aloud labs)."

## 7. What I could not check
- Real iOS speech. I checked `speakableText()` only. "12s" is passed through unchanged; iOS probably says "twelves", but I could not confirm.
- Whether a frame's work line is spoken after its caption ("We say 4 remainder 3." then "4 R 3").
- I did not run a browser harness or the bundled generators. The generated text was checked by reading every template at 0, at 1 and at the largest values, plus the pool lists.
- Real students.
