# MG8 Multiplicative Comparison & Word Problems: English review, round 1

- **Lab:** MG8 Multiplicative Comparison & Word Problems (`MG8_MultiplicativeComparisonAndWordProblemsLab`), the 2026-12-12 rebuild
- **Round:** 1 (full review)
- **Date:** 2026-12-12
- **Grade assessed:** 4 (`grade-4.md`, 18-word limit). Text a student reads alone was also checked against `grade-3.md` (15 words; no passive; no relative clauses). Read-aloud is on, so spoken text was checked too (`speakableText()` was run on samples of every symbol and letter the lab uses).
- **Files reviewed:** the shell, `mcKit.tsx`, `mcLogic.ts`, `mcWords.tsx`, `msStories.tsx`, `remStories.tsx`, `diagrams/mcScenes.tsx`, `units/{TimesAsMany,TimesOrMore,MultistepStories,RemaindersInStories}(+Test).tsx`, `units/ModuleTest.tsx`. I skipped the old unit files that are no longer linked and `ModuleTestOld.tsx`.
- **Also used:** plan.md, vocabulary.md, Mr. Lee's `mockup/answers.json` (7B: no "parentheses"; u4: "every" bold and underlined in Practice, plain in Tests), the division wording rules (say "7 remainder 2"; R only in bare equations; story answers use words with nouns; never "R 0"), and round-0-build.md. I did not read the parallel curriculum review.

## 1. Verdict

**Not ready. There is 1 Blocker and 9 Majors.** Sentences are short (no new file goes over 18 words), and the voice handles ×, ÷, ☐, the letters and "R" well. The trouble is in a few phrases that can be read the wrong way:
- "we need 8 cartons **for every egg**" literally means 8 cartons per egg, so a student who knows the math can call a true claim false.
- "shares the rest equally **with** 8 friends" can mean 9 people.
- "Round **each** number to the nearest ten" also covers the 1-digit count (7 rounds to 10).

Smaller problems:
- 4 wrong-answer messages state the answer.
- A few generated sentences break ("5 puppys", "Call 's amount ?").

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | OK | OK | n/a | Strong | Strong |
| 1 Times As Many | Strong (0%) | OK | OK (blocks / groups mixed) | OK | Weak (E1-06) | OK |
| 2 Times As Many or More Than? | Strong (0%) | Weak (E1-07, E1-09) | OK (copies / blocks) | OK | OK | OK |
| 3 Multistep Word Problems | Strong (0%) | OK (passives) | Weak ("fee", "each number") | Weak (E1-02) | OK (arrows) | OK (Compare ways is a long screen, but it has the steps it needs) |
| 4 Remainders in Stories | Strong (0%) | Weak ("1 are") | OK | Weak (E1-01) | Strong ("R" is said "remainder" everywhere) | OK |
| Module Test | Strong (0%) | OK | OK | Weak (E1-01, E1-02, E1-03 reach it) | OK | OK |

About Length: the script's flags for over-long sentences (18 of them) are all in the old files that are no longer linked. In the new files, no sentence a student reads is over 18 words. The longest is the home intro sentence, at 17 words.

## 3. Findings

### Blocker

**E1-01 · Blocker (claims) / Major (questions) · "for every egg" after a number reads as a rate. Needs Mr. Lee's decision (it touches his note u4).**
- **Where:**
  - `remStories.tsx:142`: the "needed" question.
  - `units/RemaindersInStories.tsx:379`: the claim story, in Practice "Is it right?".
  - `units/RemaindersInStories.tsx:159` and `:166`: Check Q4 choice and praise.
  - `:51`: the Check Q1 answer line.
  - `units/RemaindersInStoriesTest.tsx:48–49`: Test claim and its follow-up. Through `u4ClaimQ`, this is also in the Module Test.
- **Text:**
  - "Ty says we need 8 cartons for every egg. Is Ty right?"
  - "Yes! We need 5 bags for every cookie."
  - "How many cartons do we need for every egg?"
- **Why:** after a number, "N cartons for every egg" is the rate structure ("2 cookies for every kid" means 2 each). Read literally, the claim says 8 cartons per egg, which is false, so a student who knows the math taps **No** on a right claim. The claim kind is right half the time. The question form ("How many cartons do we need for every egg?") can also be read as "per egg" (answer 1).
- **Breaks:** traps §5 (small words: *every, each, per*); grade-3.md Watch for ("each / every / in all / per"); checklist §3 "Small words".
- **Rewrite (keeps Mr. Lee's bold, underlined word, moved to "all"):**
  - Question: "How many cartons do we need for **<u>all</u>** the eggs?"
  - Claim: "Ty says we need 8 cartons for all the eggs."
  - Praise: "Yes! We need 5 bags for all the cookies."
  - Answer line: "Boxes we need for all the books: ☐"
  - If he wants to keep "every", the alternative is "How many cartons do we need so every egg is in a carton?" (14 words).
  - The Watch already says "How many vans do we need?", so the shortest fix also works: drop the phrase.

### Major

**E1-02 · Major · "shares the rest equally with 8 friends" can mean 9 people.**
- **Where:**
  - `msStories.tsx:102`: Practice "Add or take away first".
  - `units/MultistepStories.tsx:105`: Check Q2. Its hint is at `:80`; there is another hint at `msStories.tsx:105`.
  - `units/MultistepStoriesTest.tsx:44`: `takeShareQ`.
- **Text:** "Ana has 96 stickers. Ana keeps 16. Ana shares the rest equally with 8 friends. How many stickers does each friend get?"
- **Why:** "share with 8 friends" includes the sharer in everyday English (Ana and 8 friends make 9). A student who knows the math can divide by 9.
- **Breaks:** traps §5 (small words); grade-4.md Word problems (the English decides the answer).
- **Rewrite:** "Ana has 96 stickers. Ana keeps 16. Ana gives the rest to 8 friends. Each friend gets the same number. How many stickers does each friend get? Call it s."
  - Hint: "Give the rest to 8 friends. Each gets the same number."
  - Sign reason: "Each friend gets the same number: divide."

**E1-03 · Major · "Round each number to the nearest ten" also covers the 1-digit count.**
- **Where:**
  - Highest risk, because the Test has no estimate line: `units/MultistepStoriesTest.tsx:66`, in the Test and Module Test `aboutQ` follow-up.
  - Check Q3 and Q5 (`units/MultistepStories.tsx:115`, `:152`).
  - Practice (`:397`, caption `:402`).
  - Key Idea (`:467`).
  - `LOOK.about` (`:30`).
  - Watch caption (`:40`).
- **Text:** "Round each number to the nearest ten. About how much is 7 × 21 − 32?"
- **Why:** a careful reader rounds 7 to 10 (or 4 to 0) and gets 170 instead of 110. The Practice line prints the 7, but the Test does not.
- **Breaks:** grade-4.md Word problems (the English decides the answer); checklist §3 "One true filling".
- **Rewrite:** name the numbers to round.
  - Test: "Keep the 7. Round 21 and 32 to the nearest ten. About how much is 7 × 21 − 32?"
  - Check and Practice: "Round 18 and 12 to the nearest ten. Estimate."
  - Key Idea: "To check, round the 2-digit numbers to the nearest ten. Then estimate."

**E1-04 · Major · "fee" is an untaught word the answer depends on, and the setting is dense.**
- **Where:** `msStories.tsx:142` (the + "about right" story, in about half of + draws, in Practice, the Test and the Module Test); `units/MultistepStories.tsx:115` (Check Q3).
- **Text:** "A trip costs $18 for each of 4 kids. There is also a $12 fee." The voice says "There is also a 12 dollars fee."
- **Why:** "fee" is in no earlier vocabulary list, and you must add it to answer. vocabulary.md asked for this check. "costs $18 for each of 4 kids" packs a group-size phrase into a prepositional phrase.
- **Breaks:** checklist §3 "Untaught words"; traps §7 (setting); traps §6.1 (long noun phrase).
- **Rewrite:** "4 kids go on a trip. Each kid pays $18. The bus costs $12 more. What is the total cost?" The claim and Check Q3 change the same way: "Pat says the total is $84."

**E1-05 · Major · Four wrong-answer messages state the answer of the box being asked.**
- `units/TimesAsMany.tsx:80` (Check Q2, Equation line):
  - Text: "15 is n. Write the blocks and what is in each block." This is the next line's answer (n = 15).
  - Rewrite: "That is the total. Write the number of blocks, then what is in each block."
- `units/TimesOrMore.tsx:190` (Check Q5, why b):
  - Text: "The dog is the big one. 5 cats make 40, so 5 × p = 40." This is choice a, word for word.
  - Rewrite: "The dog is the big one. 5 cats weigh as much as the dog."
- `units/TimesOrMore.tsx:326` (Practice "How many times?", `extra`):
  - Text: "The hose is the total. k × 8 = 40." This is the whole equation the step asks for.
  - Rewrite: "The hose is the total. Write it after the =."
- `units/RemaindersInStories.tsx:105` (Check Q2 follow-up, why 2):
  - Text: "5 kids make a team. 38 − 35 = 3."
  - Rewrite: "7 teams use 35 kids. How many of the 38 kids are left?"
- **Breaks:** checklist §3 "Giveaways"; "Reasons in a multi-box question name no later answer".

**E1-06 · Major · The "Sentence to equation" picture speaks a broken caption.**
- **Where:** `units/TimesAsMany.tsx:384–403` (`sentToEqProblem`: `a: ""`, `b: ""`, `letter: "?"`, no `caps.eq`) plus the default `eq` caption in `diagrams/mcScenes.tsx` `barsFrames`. Step 1's Show me plays from `at.blocks` to `at.end`, which passes through `at.eq`.
- **Text on screen:** "Call 's amount ?. 7 × 8 = ?."
- **Spoken:** "Call s amount what number. 7 times 8 equals what number."
- **Breaks:** checklist §3 "Generated text"; traps §8 ("?" as a noun's partner).
- **Rewrite:** give `caps.eq`: "<B>7</B> times as many as <O>8</O> is <B>7</B> × <O>8</O>." (the same caption claimTimes uses).

**E1-07 · Major · Weight pool plurals are built with + "s".**
- **Where:**
  - `units/TimesOrMore.tsx:363`, the findSmaller hint: "The ${big} is ${k} ${small}s".
  - `diagrams/mcScenes.tsx` `cutFrames` `at.cut`: "the {big}'s bar is {k} {small}s".
  - `WEIGHTS` in `mcLogic.ts:93–97`.
- **Text:** "The goat is 5 puppys." / "The trunk is 4 boxs." / "The sack of flour is 3 bag of rices."
- **How often:** every weight draw (40% of the findSmaller kind).
- **Breaks:** checklist "Also check (2026-12-04)": plurals come from a stored plural.
- **Rewrite:** store `smalls` ("puppies", "boxes", "bags of rice") and say what is true: "The goat weighs as much as 5 puppies: 5 × p = 96." Also, "trunk" has three meanings (tree, elephant, car). Swap it for "a chest" or "a suitcase", or drop it.

**E1-08 · Major · Words-only draws ask about a bar that is not on screen.**
- **Where:** `units/TimesAsMany.tsx:242`, step 1 of the "Times as many story" kind, with `words: Math.random() < 0.5` at `:278`. The picture is hidden until help.
- **Text:** "How many blocks of 5 is Ben's bar?"
- **How often:** half of the draws of this kind.
- **Breaks:** checklist "Lead-ins name only what is on screen".
- **Rewrite:** a prompt that works with or without the picture: "Ben has 3 times as many. How many 5s make Ben's shells?" Or use this only when the picture shows.

**E1-09 · Major · "How many times as long as the stick is the pole?" puts the subject last, after a long comparison.**
- **Where:** `units/TimesOrMore.tsx:318` (story), `:463` (statements step 1); `units/TimesOrMoreTest.tsx:38`, `:111`. These reach the Module Test through `u2ClaimQ`.
- **Why:** the student holds "the stick" before learning which thing is compared. The two names are easy to swap, and swapping them reverses the comparison. Readers in the bottom half of the grade stall here.
- **Breaks:** english-learners.md "Echo questions" (put the question word first or use a frame); traps §6.1.
- **Rewrite:** use the sentence-frame form Unit 1 already uses.
  - "The pole is ☐ times as long as the stick."
  - In the story: "The pole is k times as long as the stick. What is k?"
  - Money: "The tent costs k times as much as the kite. What is k?" This also names the second thing, which the money version leaves out.

**E1-10 · Major · "Which question has the answer N?" when N is also a number in the story.**
- **Where:** `units/RemaindersInStories.tsx:155` (Check Q4: 23 cookies, 5 in each bag, answer 5); `:343` (Practice "Which question?"); `units/RemaindersInStoriesTest.tsx:70` (Test and Module Test).
- **How often:** a brute force of 20,000 `drawRem` draws found an answer equal to the story's "in each" number 11% of the time (full = d: 6.7%; needed = d: 4.6%).
- **Why:** "the answer 5" next to "5 cookies go in each bag" points at the story's 5.
- **Breaks:** checklist "A number a hint names is not in the story … an answer never equals a story number".
- **Rewrite:**
  - Check Q4: "There are 26 cookies. 4 cookies go in each bag. Which question has the answer 7?" The numbers are 6 full, 7 needed, 2 left over, and the praise and show lines follow.
  - Practice and Test: redraw when q, q + 1 or r equals d or n.

### Minor

**E1-11 · Minor · Generated grammar breaks at 1.**
- **How often:** r = 1 in 29% of remainder draws; "1 blocks" in about 5% of claim draws.
- **Instances:**
  - `units/RemaindersInStories.tsx:293`: "1 are left over. How many more fill a carton?"
    - Rewrite: `${nOf(r, one, many)} ${r === 1 ? "is" : "are"} left over.`
  - `:385` (claim Show me): "The 1 need a carton too: 8."
    - Rewrite: "The 1 left over needs a carton too."
  - `:274` (needed hint): "… and 1 egg left over. They need a carton too."
    - Rewrite: "It needs a carton too." when r = 1.
  - `units/TimesAsMany.tsx:357` (claim Show me when k = 2): "8 is 1 blocks of 8, not 2."
    - Rewrite: use `nOf(claim / one, "block", "blocks")`.
- **Breaks:** checklist "Generated plurals"; "Templates at 0 as well as 1".

**E1-12 · Minor · "3 is the kids left over": a number is said to *be* the things.**
- **Instances:**
  - `units/RemaindersInStories.tsx:78` ("2 is the books left over")
  - `:94` ("3 is the kids left over")
  - `:105` ("7 is the full teams")
  - `:133` ("7 is the groups")
  - `:143` ("1 is the person left over")
  - `:174` ("3 is the cookies left over")
  - `:273` ("The full cartons are the 7.")
  - `:291` ("5 is the eggs left over")
  - `:292` ("7 is the full cartons")
- **Breaks:** checklist "Number words" (MG7 rounds): "3 is the number of plates", never "3 is the plates".
- **Rewrite:**
  - "3 is the number of kids left over. How many full teams?"
  - "7 is the number of full teams. How many kids are left?"
  - For `:273`, which also gives the answer away, use: "47 ÷ 6 = 7 R 5. Which number counts the full cartons?"

**E1-13 · Minor · One picture part has three names: blocks, groups and copies.**
- **The rule:** the Unit 1 Watch links them once: "Draw each group as a block of 3." After that, every hint should say "blocks".
- **Hints that still say "groups":**
  - `units/TimesAsMany.tsx:60`, `:246`: "Ben has 3 groups of 5"
  - `units/TimesOrMore.tsx:324` ("k groups of 8"), `:365` ("5 groups of p"), `:332` ("How many groups of the small one?")
  - `mcKit.tsx:142`, the default turned reason "Write the number of groups first."
- **Places in Unit 2 that say "copies":**
  - `units/TimesOrMore.tsx:73`, `:75`, `:431`, `:433`
  - Key Idea `:504`
  - `LOOK.times` `:25`
- **Breaks:** grade-3.md "A renamed part gets one linking line" (grades 3–5); english-learners.md "Several words for one idea".
- **Rewrite:** "3 times as many: Ben has 3 blocks of 5." and "4 times as many is 4 blocks of Sam's 7."
  - If "copies" is wanted for the 2-picture choice, link it once in the Unit 2 Watch: "Each block is a copy of Ty's bar."

**E1-14 · Minor · "a small piece" when the added piece is bigger than the bar.**
- **Where:**
  - `diagrams/mcScenes.tsx` `barsFrames` `at.blocks` ("draw Kim's bar and a small piece of 30")
  - `LOOK.more` (`units/TimesOrMore.tsx:26`)
  - Key Idea `:504`
  - Check Q1 why (`:73`)
  - twins Show me (`:433`)
- **Why:** moreThan draws one 4–40 and k 3–30, so the "small piece" is often the bigger part.
- **Breaks:** checklist "Text vs. picture"; "Titles that vary".
- **Rewrite:** "a piece of 30" / "the same bar and one more piece".

**E1-15 · Minor · Checker names are used as story people.**
- **Where:**
  - Ty is the Unit 4 checker, but he is a story person in the Unit 2 Watch (`units/TimesOrMore.tsx:31–32`; plan "Ty 6 / Zoe 3").
  - Ana is the Unit 1 checker, but she is the story person in Unit 3 Check Q2 (`units/MultistepStories.tsx:79`, `:105`).
- **Breaks:** checklist "One name, one role"; "Checker names have their own list".
- **Rewrite:** Unit 2 Watch "Max 6 / Zoe 3 times"; Unit 3 Check Q2 "Rosa has 96 stickers. Rosa keeps 16. …"

**E1-16 · Minor · The letter m is outside the approved list.**
- **Where:** `units/MultistepStories.tsx:67`, `:73–76`, `:95` (Check Q1 "Call it m."). The voice says "em".
- **Breaks:** grade-4.md Watch for and traps §2. The approved list is n, k, p, w, s and h.
- **Rewrite:** "Call it n." with lines "5 × 14 + 9 = n", "n = 79".

**E1-17 · Minor · Passive voice in stories and replies.**
- `msStories.tsx:35`:
  - Text: "96 cookies are shared equally on 6 plates. Then 7 cookies are eaten from one plate." That is two passives, and "shared on" is an odd preposition.
  - Rewrite: "Kim puts 96 cookies on 6 plates. Each plate gets the same number. Then Kim eats 7 cookies from one plate. How many cookies are on that plate now? Call it n."
- `msStories.tsx:56`:
  - Text: "Then 9 more books are put on the shelf."
  - Rewrite: "Then Kim puts 9 more books on the shelf."
- `mcKit.tsx:277`:
  - Text: "A true statement is not picked."
  - Rewrite: "You missed a true statement. Read each one again."
- `mcKit.tsx:381`:
  - Text: "Both true statements are picked."
  - Rewrite: "Right! You picked both true statements."
- **Breaks:** grade-4.md Grammar (keep passive rare); grade-3.md (passive "not yet").

**E1-18 · Minor · Sign reasons in Unit 3 are not sentences.**
- **Where:** `msStories.tsx:24` with the verbs at `:37`, `:51–56`.
- **Text:**
  - "Break: take away."
  - "Eaten: take away."
  - "Finds more: add."
  - "Add the more. Do not multiply."
- **Breaks:** english-learners.md ("same sentence pattern"); grade-4.md.
- **Rewrite:** store a short clause per story and use it in every reason:
  - "Some eggs break. Take away."
  - "Kim eats some. Take away."
  - "Leo finds more. Add."
  - "Add the 9 more. Do not multiply."

**E1-19 · Minor · Rounding work lines use "→", which the voice drops.**
- **Where:** `units/MultistepStories.tsx:45`, `:69`, `:70`, `:407`.
- **Text:** "22 → 20, 31 → 30". The voice says "22 20, 31 30".
- **Breaks:** traps §8 ("→" → "then"; never an arrow the voice can't say).
- **Rewrite:** "22 is about 20. 31 is about 30." Or make the work line silent with `data-tts-say` matching the caption.

**E1-20 · Minor · Two "about right" prompts name things not on screen.**
- **Where:** `units/MultistepStories.tsx:428–429`.
- **Text:** "Check Step 1: 7 × 21 = ☐". This board has only an Estimate line, so there is no Step 1 on screen.
- **Rewrite:** "Now check. 7 × 21 = ☐"
- **Text:** "Find the real answer. How many crayons are left? n = ☐". The letter is never introduced.
- **Rewrite:** "Find the real answer. How many crayons are left? Call it n. n = ☐"
- **Breaks:** checklist "Lead-ins name only what is on screen"; traps §2 ("Call it n." right before use).

**E1-21 · Minor · The "find the smaller amount" story has no question, and it puts a possessive on a phrase.**
- **Where:** `units/TimesOrMore.tsx:356–357`; `units/TimesOrMoreTest.tsx:128`; `diagrams/mcScenes.tsx` `cutFrames` `at.start`.
- **Text:** "A sack of flour weighs 96 pounds. That is 4 times as much as a bag of rice. Call the bag of rice's weight p."
- **Breaks:** checklist §4 (question last); traps §6.1.
- **Rewrite:** "… That is 4 times as much as a bag of rice. How much does the bag of rice weigh? Call it p."

**E1-22 · Minor · "every" is plain in some Practice text (note u4 asks for bold and underlined in Practice).**
- **Where:**
  - `units/RemaindersInStories.tsx:344` (the "Which question?" choices use `.text`)
  - `:379` (the claim story)
  - `:159` (Check Q4 choice)
- **Rewrite:** use the `node` form with `EVERY` wherever Practice prints the word. This changes again if E1-01 is accepted.

**E1-23 · Minor · The picture caption's verb doesn't match the story pool.**
- **Where:** `diagrams/mcScenes.tsx` `vansFrames` `at.start` ("Each {box} holds {d} {many}.") against `HOLDERS.verb`/`inEach` (`mcLogic.ts:225–235`).
- **Text:** the story says "6 children sit at each table" and "6 players go on each team", but the picture says "Each table holds 6 children" and "Each team holds 6 players".
- **Breaks:** checklist "Story pools: use the pool's stored verb in the hint and wrong-answer lines too".
- **Rewrite:** reuse the story sentence ("6 children sit at each table."), or `${d} ${inEach}`.

**E1-24 · Minor · Echo replies such as "18 is how much more. How many times?"**
- **Where:**
  - `units/TimesOrMore.tsx:332`, `:467`, `:472`, `:476`
  - Check `:112`, `:123`, `:140`, `:151`, `:172`
  - Unit 1 `units/TimesAsMany.tsx:61` ("15 is how many shells")
- **Why:** this is the statement-shaped echo pattern. The script flagged 7, and the builder kept them on purpose. They are readable but slow, and the voice makes them sound like questions.
- **Breaks:** english-learners.md "Echo questions".
- **Rewrite:**
  - "18 tells how much longer. This asks how many times."
  - Statements hint: "4 tells how many times. 18 tells how many inches longer. Find those 2 statements."

**E1-25 · Minor · The home intro uses an idiom.**
- **Where:** shell `MG8_MultiplicativeComparisonAndWordProblemsLab.tsx:101`.
- **Text:** "Tell times as many from more than."
- **Breaks:** english-learners.md (phrasal verbs and idioms: "tell apart").
- **Rewrite:** "Learn how times as many is different from more than."

**E1-26 · Minor · An equation is the subject of a sentence.**
- **Where:** `units/TimesAsMany.tsx:445` (Key Idea) and `:440` (goal).
- **Text:** "35 = 5 × 7 says 35 is 5 times as many as 7." / "Read 35 = 5 × 7 as 35 is 5 times as many as 7."
- **Breaks:** checklist "Equations in sentences" (an equation is never the subject).
- **Rewrite:** "35 = 5 × 7. That means 35 is 5 times as many as 7. It also means 35 is 7 times as many as 5."

### Polish

**E1-27 · Polish · Same question, two wordings.**
- **Where:** `units/TimesAsManyTest.tsx:106`.
- **Text:** "How many is 7 times as many as 8?" Practice says "What number is 7 times as many as 8?"
- **Rewrite:** use the Practice wording.

**E1-28 · Polish · Unit 1 Check Q4 wording.**
- **Where:** `units/TimesAsMany.tsx:132`, `:138`; claim Practice `:359`; `units/TimesAsManyTest.tsx:67`.
- **Text:**
  - "Times as many is blocks."
  - The phrase-equals-number form "4 times as many as 8 = ☐".
- **Rewrite:**
  - "4 times as many is 4 blocks of 8."
  - "4 times as many as 8 is ☐."

**E1-29 · Polish · Unit 2 Check Q3 wording.**
- **Where:** `units/TimesOrMore.tsx:135`, `:163`.
- **Text:** "A string is 6 inches." Also, the equation "24 = ☐ × 6" comes after the question.
- **Rewrite:** "A string is 6 inches long. A ribbon is 24 inches long. 24 = ☐ × 6. How many strings fit along the ribbon?"

**E1-30 · Polish · Small wording fixes in Unit 3.**
- **Where:** `msStories.tsx:42`, `:72`; `units/MultistepStories.tsx:76`, `:115`, `:152`.
- **Text:** "n is the answer of Step 2." / "First estimate."
- **Rewrite:** "n is the answer to Step 2." / "First, estimate."

**E1-31 · Polish · Remainder review lines.**
- **Where:**
  - `units/RemaindersInStoriesTest.tsx:19`, `:71`, `:88`
  - the R Watch work line in `diagrams/mcScenes.tsx` `writeRFrames` `at.say`
- **The Test review lines:**
  - Text: the Test explain for a story question is only "47 ÷ 6 = 7 R 5."
  - Why it matters: story answers keep their nouns.
  - Rewrite: add the words, for example "47 ÷ 6 = 7 R 5. 8 cartons are needed."
- **The Watch work line:**
  - Text: "4 R 3: 4 remainder 3".
  - Why it matters: the voice says "4 remainder 3: 4 remainder 3".
  - Rewrite: show "4 R 3" alone.

**E1-32 · Polish · The Unit 3 Key Idea names only "add first".**
- **Where:** `units/MultistepStories.tsx:464`.
- **Text:** "If you add first, write each step on its own line." The take-away-first stories use lines too.
- **Rewrite:** "If you add or take away first, write each step on its own line."

## 4. What's working well

- Sentences are short and patterned: "Kim has 5 shells. Ben has 3 times as many. Call Ben's shells n."
- The voice:
  - "R" is said "remainder" both in markup and in plain text (mathSpeech).
  - ☐ is "blank".
  - The letters are spoken clearly (kay, pee, ess, en).
- There is no "parentheses" anywhere (7B is kept).
- "R" appears only in equations, there is never an "R 0", and the None-left-over Watch says "we write no R".
- A right "No" gets "Right!", and each unit's checker has their own name.
- "in all" and other keyword cues are gone.
- Test prompts carry no colors or hints, and "every" is plain in the Tests.
- The groups sentence ("50 = 6 groups of 8 + 2 left over") links to "remainder" exactly once.
- Compare ways: the reasons are short "It …" sentences, and every false reason really is false.

## 5. Out of my lane (for the curriculum checker)

- Several Practice hints give the whole equation on the first miss:
  - `units/TimesOrMore.tsx:322` ("k kites cost as much as the tent: k × 8 = 40.") and `:363`
  - the Unit 3 Equation hints
- The Test `aboutQ` follow-up prints the computation ("About how much is 7 × 21 − 32?"). The no-printed-computation rule may apply.
- `drawTakeShare` gives an answer equal to a story number (k or c) in about 8% of draws.
- The Unit 1 Test includes a "more than" item (`timesVsMoreQ`), which is taught in Unit 2. It isn't in the Module Test.

## 6. Guideline gaps (proposed; not edited)

- **traps §5 (small words), add:** "*for every* after a number reads as a rate ('8 cartons for every egg' = 8 per egg). For 'enough for all', write 'for all the eggs' or 'so every egg has a carton' (MG8 E1-01; grade 3 up)."
- **traps §5, add:** "*share with N friends* can include the sharer (N + 1 people). Write 'gives the rest to N friends. Each friend gets the same number.' (MG8 E1-02; grades 3–5)."
- **grade-4.md Watch for, add:** "Rounding directions name the numbers to round ('Round 21 and 32 to the nearest ten'), never 'each number' when a 1-digit count is in the problem (MG8 E1-03; grades 3–5)."
- **traps §8:** the voice drops "→" (it says "22 20"). The rule says → becomes "then", but mathSpeech doesn't do it. Either add "→" = "then" to `mathSpeech.ts`, or add the line "Never type → in a caption or work line; write 'is about' or 'then'."

## 7. What I could not check

- Real iOS speech. I checked the text with `speakableText()` only.
- Whether a frame's `work` line is spoken in the step list, which affects E1-19 and E1-31. I assumed it is, and E1-06 assumes the Show me plays the `eq` frame's caption. Please confirm both on screen.
- I did not open screenshots or a browser harness. The generators were checked by reading the templates, plus a 20,000-draw brute force of `drawRem`, `drawTimes` / `wrongTimesClaim` and `drawTakeShare`.
- Real students.
