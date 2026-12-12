# MG8 Multiplicative Comparison & Word Problems: English review, round 3 (final)

- **Lab:** MG8 Multiplicative Comparison & Word Problems (`MG8_MultiplicativeComparisonAndWordProblemsLab`), the 2026-12-12 rebuild
- **Round:** 3, re-review after `round-2-fixes.md`
- **Date:** 2026-12-12
- **Grade assessed:** grade 4 (`grade-4.md`, 18-word limit). Text a student reads alone was also checked against `grade-3.md` (15 words).
- **Read-aloud:** on. `speakableText()` was run on every new line listed below.
- **Files:**
  - The shell, `mcKit.tsx`, `mcLogic.ts`, `msStories.tsx` and `remStories.tsx`
  - `diagrams/mcScenes.tsx`
  - The 4 linked units, their Tests and `ModuleTest.tsx`
  - Skipped: the old unlinked units and `ModuleTestOld.tsx`. I did not read the curriculum review.
- **Also used:** `round-2-merged.md`, `round-2-fixes.md`, `round-2-english.md`, `vocabulary.md` (its Round 2 section), and the round-2 fix screenshots.
- **Real values:**
  - I bundled the 4 units with esbuild in the scratchpad and ran every Practice generator 40 times and every Test generator 40 times.
  - Each prompt, hint, Show me, wrap-up and Test review line was rendered to text, and each diagnose was tried on about 40 typed numbers. That gave 9,475 unique lines.
  - I searched them for grammar at 1 ("1 eggs", "1 are", "It needs"), "R 0", "undefined" and "NaN": there were no hits. Then I read samples of every kind.

## 0. Status of last round's English fixes

| ID | Status | Note |
|---|---|---|
| E2-33 (Major) | **Fixed** | All 8 lines now say what this box asks. Examples: "This asks how many blocks. Count the blocks of 5." (`TimesAsMany.tsx:62`), "Write the number of blocks first, then what is in each block." (`:81`), "This asks how many blocks of 4. Read the times." (`:250`), "This asks how many times. How many 3s make 15?" (`TimesOrMore.tsx:118`), "This asks how many strings fit. How many 6s make 24?" (`:146`), "This asks how many times. Count by 8s." (`:501`), "One team is not full. Count only the full teams." / "This asks for full teams. Count by 5s." (`RemaindersInStories.tsx:106`). The "N tells how many times" lines that remain (`TimesOrMore.tsx:129, 157, 178, 506, 510`) name a number the student has already answered, so they are allowed. I checked every other "That is …" / "N is the number of …" line: none names a later box's answer. |
| E2-34 | **Fixed** | "6 − 5 = 1. 1 more egg." (`RemaindersInStories.tsx:314`). |
| E2-35 | **Fixed** | "12 full trays and 1 muffin left over. The 1 muffin left over needs a tray too." (`:305`) |
| E2-36 | **Fixed** | Right at 1, and the Show me ends with a statement: "The 1 egg left over needs a carton too: 8. Pick the question about cartons we need." The number after the colon is a little unclear (E3-52, Polish). |
| E2-37 | **Fixed** | "Round 32 and 21 to the nearest ten. Do not round the 7. What is your estimate?" (`MultistepStoriesTest.tsx:70`). It is spoken cleanly. |
| E2-38 | **Fixed** | "The things left over need one more group." (`RemaindersInStories.tsx:472`) |
| E2-39 | **Fixed** | "It does not multiply." / "think of a multiplication fact" (Unit 2 Key Idea, Unit 4 divide hint). No "× fact" or "times fact" is left. |
| E2-40 | **Fixed** | "5 times as much: 5 equal parts of p. Multiply." (`TimesOrMore.tsx:383`) |
| E2-41 | **Fixed** (covered by C2-01) | The sentence "… is ☐ more than 6" is gone from Practice and the Test. |
| E2-42 | **Fixed** | "Know how they are different from more-than stories." |
| E2-43 | **Fixed** | "Share 90 equally into 5 parts." / "Cross them out at the end." |
| E2-44 | **Fixed** | "Count by 8s: 8, 16, 24, and so on." It is spoken as "Count by eights: 8, 16, 24, and so on." No "…" is left in student text. |
| E2-45 | **Fixed** | Shirts, cards and pencils use "a spot". |
| E2-46 | **Fixed** | "The rope is 8 feet long. The hose is 40 feet long." |
| E2-47 | **Fixed** | "This asks how many times. Count by 8s." (no "how much more" on length draws) |
| E2-48 | **Fixed** | The Mixed title is "Problem" (shell `:221`). |
| E2-49 | **Fixed** | "How many dollars more does the book cost?" appears in Check Q2 and Test Q5. |
| E2-50 | **Fixed** | The first row is labeled "Start" (`mcScenes.tsx:495`). |
| E2-51 | **Fixed** | "How many cartons are full? 7 cartons are full." |

**Totals:** 19 Fixed · 0 Not fixed · 0 Fixed, but caused a new problem.

The round-2 "Out of my lane" notes are also resolved:
- Unit 1 no longer asks a difference.
- The Test `aboutQ` no longer prints "About how much is 4 × 47 + 36?".

## 1. Verdict

**Ready on the English. There are no Blockers, no Majors and no Minors.** Every round-2 item is fixed, and the new text from the round-2 fixes reads well at grade 4 and for students reading at grade 3. That text is:
- the Unit 1 "(k + 1) times as many" follow-up
- the story-word "Now check" questions
- "Do not round the 4."
- the "This asks …" wrong-answer lines
- the "Problem" title
- the templates at 0 and at 1

I found 5 new Polish items. None would stop a student who knows the math.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| 1 Times As Many | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| 2 Times As Many or More Than? | Strong (0%) | Strong | Strong | Strong | Strong | OK (Check Q3 and Q4 have 4–5 short sentences) |
| 3 Multistep Word Problems | Strong (0%) | Strong | Strong | Strong | OK (E3-54) | OK (Test Q6/Q7 run to 8 sentences: E3-55) |
| 4 Remainders in Stories | Strong (0%) | Strong (right at 0 and 1) | Strong | Strong | OK (E3-52) | OK |
| Module Test | Strong (0%) | Strong | Strong | Strong | Strong | OK (it reuses Q6/Q7: E3-55) |

**Script:** `english-check --grade 4` over the linked files found 39 flags and **0 over 18 words**. I read each one:
- 30 are "left over" trap notes, the taught remainder word, used correctly.
- 3 are fixed-noun notes on `partAsk` ("How many crayons are in the 4 boxes?"). They are fine.
- 3 are "1 are" notes. They are fine: the full count is always 3 or more, and the "left over" line is a question.
- The rest are 1 "them" note, 2 relative-clause prompts the plan approved, and 1 if-first Key Idea sentence. They are fine.

## 3. Findings (all new, all Polish)

### Unit 4: Remainders in Stories

**E3-52 · Polish · A number after a colon can be heard as the wrong noun.**
- **Where:** `units/RemaindersInStories.tsx:389`, the "Which question?" Show me for the needed kind.
- **Text:** "The pencils left over need a cup too: 25. Pick the question about cups we need."
- **Why:** The 25 is the number of cups we need, but it comes right after "pencils left over … a cup". A listener may take it as 25 pencils. The full-kind ("The full cartons: 4.") and left-over ("… left over: 7.") versions are clear, because the noun is just before the colon.
- **How often:** 1 in 3 "Which question?" Show me's.
- **Breaks:** checklist "One meaning per sentence" (a number names one thing); grade-4.md: say the noun with the number in help text.
- **Rewrite:** use the Check's form (Unit 4 Check Q3: "7 full boats + 1 more = 8 boats."):
  - `${leftWords}. ${q} full ${h.boxes} + 1 more = ${q + 1} ${h.boxes}. Pick the question about ${h.boxes} we need.`
  - That gives "The pencils left over need a cup too. 24 full cups + 1 more = 25 cups. Pick the question about cups we need."
  - At 1: "The 1 egg left over needs a carton too. 7 full cartons + 1 more = 8 cartons. …"

### Unit 2: Times As Many or More Than?

**E3-53 · Polish · "How many caps make 28?" uses a verb the unit does not teach for money or length.**
- **Where:** `units/TimesOrMore.tsx:347`, the "How many times?" k step's reply after a wrong answer, when the student multiplies the two numbers.
- **Text:** "Do not multiply them. How many caps make 28?" (money). On length draws: "How many sticks make 40?"
- **Why:** The unit's own words are "k caps cost as much as the coat" (the hint at `:337`) and "k sticks fit along the pole" (Watch and captions). "Caps make 28" mixes a count with a dollar amount.
- **Rewrite:** `Do not multiply them. How many ${sN}s ${money ? `cost as much as the ${lN}` : `fit along the ${lN}`}?`
  - Money: "Do not multiply them. How many caps cost as much as the coat?"
  - Length: "Do not multiply them. How many sticks fit along the pole?"

### Unit 3: Multistep Word Problems

**E3-54 · Polish · The about-right question drops the $ on money stories.**
- **Where:**
  - `units/MultistepStories.tsx:431`: Practice "Is it about right?" step 2.
  - `units/MultistepStoriesTest.tsx:71`: Test Q6/Q7 and the Module Test.
- **Text:** "Pat says the total is $107." then "Is 107 about right?"
- **Why:** The Check asks "Is $84 about right?", and the voice says "84 dollars". Practice and the Test say a bare number for the same kind of story. The meaning is still clear, so this is only about matching.
- **Rewrite:** For the trip story, ask "Is $107 about right?" (spoken "Is 107 dollars about right?"). A `money` flag on `aboutStory` can carry this, or the story's `claimWords` can be reused for the question.

**E3-55 · Polish · The Test estimate item says "estimate" twice in 8 sentences.**
- **Where:** `units/MultistepStoriesTest.tsx:70` (Unit 3 Test Q6 and Q7, Module Test).
- **Text:** "5 kids go on a trip. The trip costs $32 for each kid. They also pay $21 for the bus. Pat says the total is $181. First, estimate. Round 32 and 21 to the nearest ten. Do not round the 5. What is your estimate?" (8 sentences, about 45 words, with no picture or hint.)
- **Why:** Each sentence is short and fine. But this is the longest item a student meets with no help. "First, estimate." repeats what the last sentence asks.
- **Rewrite:** "… Pat says the total is $181. Round 32 and 21 to the nearest ten. Do not round the 5. What is your estimate?" Practice already uses "Round 23 and 17 to the nearest ten. Estimate." without "First".

### Planning files

**E3-56 · Polish · `vocabulary.md` has two stale lines.**
- **Where:** `_planning/Grade-4/MultiplicativeComparisonAndWordProblemsLab/vocabulary.md`.
  - `:54` quotes "Cut it into 5 equal parts of p". The lab says "5 times as much: 5 equal parts of p. Multiply." (the cut caption is "Cut its bar into 5 equal parts.").
  - `:63` keeps "'N is how many times. How much longer?' echo diagnoses" as kept on purpose. Those lines are now "N tells how many times. This asks how much more." (E2-33).
- **Rewrite:** Quote the lab's current text in both lines. For `:63`, add: "Reasons name only numbers already answered (E2-33)."

## 4. What's working well

- **The (k + 1) follow-up reads naturally.**
  - The follow-up "8 times as many as 3 is ☐." comes right after "Ana says 7 times as many as 3 is 21."
  - The miss reply "That is 7 times as many. This asks 8 times as many." names only the printed claim.
  - The Show me caption "8 times as many: one more block of 3. 21 + 3 = 24." uses Unit 1 words only.
- **The story-word checks** ("Now check. How many crayons are in the 4 boxes?" / "How many dollars do the 4 kids pay, without the bus?") are short and in the story's own nouns, and they print no computation. "That is the total with the bus. Leave out the bus." names only the printed claim.
- **"Do not round the 4." is clear.** It cannot be confused with "Rosa keeps 16".
- **The "This asks …" pattern is now the same in every unit.** It is short, parallel and gives nothing away.
- **The remainder templates are right at 0 and 1** across all 9 holders:
  - "Nothing is left over. Do you need one more carton?"
  - "1 child still has no table."
  - "1 more egg would fill one more carton."
  - "We need 6 cups." (no "R 0")
- **The voice:** "R" is said "remainder" everywhere. "$84" is said "84 dollars". "8s" is said "eights", and "n = ☐" is said "en equals blank".

## 5. Out of my lane

- **Green on the extra block.** The Unit 1 "(k + 1)" Show me draws the extra block filled green (`mcScenes.tsx:388`, `GREEN_S`). In Unit 2, green means "more than" (the added piece). The color may suggest adding rather than one more block. A blue dashed block would keep Unit 1's color for times-as-many blocks.

## 6. Guideline gaps (proposed; not edited)

My three round-2 proposals are not in the reference files yet (checked `checklist.md`, `math-language-traps.md`). I still propose them:
- **checklist.md, "Reasons in a multi-box question", add:** "This includes naming lines: '12 tells how much more', 'That is the total' and '3 is the number left over' all confirm the next box's answer. Say what this box asks instead ('This asks how many times.') (MG8 Multiplicative Comparison E2-33; all grades)."
- **checklist.md, "Generated plurals", add:** "A pronoun after a count of 1 matches the thing: a child or player is never 'it'. Repeat the noun: 'The 1 child left over needs a table too.' (MG8 E2-35; all grades)."
- **math-language-traps.md §8, add:** "The voice drops '…'. End a count with 'and so on.' or a period. (MG8 E2-44; read-aloud labs)"

One new proposal:
- **checklist.md, "Help text", add:** "A number after a colon names the noun just before the colon. If the nearest noun is a different thing, write the number with its noun: '24 full cups + 1 more = 25 cups.' (MG8 E3-52; grades 2–5)."

## 7. What I could not check

- **Real iOS speech.** I checked only `speakableText()`. It passes "12s", "13s" and "25s" through as written ("Count by 12s"). iOS probably says "twelves", but I could not confirm this.
- **Screens.** I read the round-2 fix screenshots only. I did not open the running app.
- **Real students.**
