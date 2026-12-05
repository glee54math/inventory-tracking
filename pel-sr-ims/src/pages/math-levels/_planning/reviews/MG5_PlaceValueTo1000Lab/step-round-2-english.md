# MG5 Place Value to 1000: step-by-step Watch pictures, English check (step round 2)

- **Date:** 2026-12-04
- **Grade assessed:** 2nd (MG5; 2.NBT.3 for Unit 3, 2.NBT.4 for Unit 4). Text a student may read alone was also held to the 1st-grade limits.
- **Scope:** re-review after `step-round-1-fixes.md`. Checked: every SE1 wording fix, the curriculum fixes that changed text or what is heard (SC1-02, SC1-03, SC1-08, SC1-10, SC1-11), all new text, how each Look-here line sounds with the step read right after it, the two leftovers the fixer noted, and a fresh read of all Unit 3–4 student text (Watch, Now you try, Check, Practice, Key Ideas, Unit Tests).
- **How it was checked:** code read (`MovingPictures.tsx` `threeWaysFrames` / `compareFrames` / `signsFrames`; `ReadingWritingNumbers.tsx`; `ComparingNumbers.tsx`; `KCheck.tsx` feedback order; `StepFramePlayer.tsx` Look-here jump and read). Screenshots `step-screenshots/sr1-u4-watch-pair-end-1280.png`, `sr1-u4-showits-1280.png`, `sr1-u3-watch-and-542-show-1280.png`. Script: `node scripts/english-check.cjs --grade 2` on the 3 changed files: 129 strings, 0% over 12 words, 1 flag (the false "passive" on the Key Idea "… is expanded form.", `ReadingWritingNumbers.tsx:609`; not a finding).
- **Voice facts used:** `ShowPlay` has no voice (`MovingPictures.tsx:37-39`). In a Check, the voice reads only the show line (`showText`) while the show picture plays, and the praise replaces the show line once answered (`KCheck.tsx:727`). A Look-here line is spoken, then the player jumps to its step and reads that step's caption and work line.
- **IDs:** `SE2-nn`. Items logged "for Mr. Lee" in `step-round-1-merged.md` are not re-raised (none got worse).

## 0. Status of step round 1 English fixes

| ID | Was | Status | Notes |
|---|---|---|---|
| SE1-01 | "The same. Look at the tens." carried "Hundreds: 3 = 3" | **Fixed** | 347/372 step 3 "3 hundreds. 3 hundreds. The same." + "Hundreds: 3 = 3" (spoken "…is equal to 3"); step 4 "Look at the tens. 4 tens. 7 tens." + "Tens: 4 < 7". Caption and work line are now about the same place, in picture order. Same pattern in the 421/412 show-it and in the tens-same path (345/346). Both Watch examples now follow one pattern ("5 hundreds. 4 hundreds." / "3 hundreds. 3 hundreds."). |
| SE1-02 | "greater" heard before "Greater means bigger." | **Fixed** (option A) | Step 3: "5 hundreds. 4 hundreds. Greater means bigger." then "Hundreds: 5 is greater than 4." The meaning now comes just before the first spoken *greater*. Only in the 512 example (`meaning` is off in every show-it). |
| SE1-03 | Look-here lines repeat the step they jump to | **Fixed** | No exact repeats left. Heard back to back: "Look here. 347 and 372 have the same hundreds." → "Look at the tens. 4 tens. 7 tens. Tens: 4 is less than 7." / "Look here. Find the open side." → "The open side faces the greater number." / "Look here. 403 has 0 tens. The 0 is in the tens place." → "No tens. Nothing to add." All read well. Two small leftovers in SE2-06 and SE2-07. |
| SE1-04 | Step 5 said the parts three times; "expanded form" not tied to "parts" | **Fixed, but caused a new problem** | The triple repeat is gone. The new caption "Expanded form: put the parts together." uses the Practice phrase that means "make the number" (see SE2-01). |
| SE1-05 | Look-here lines that don't name their example | **Fixed** | All five now name 253, 403, 340 or 347/372. The new 253 words line has an odd phrase ("we say hundreds"); see SE2-05. |
| SE1-06 | "Count the tens" → "Count the sticks" | **Fixed** | "Look here. 347 and 372 have the same hundreds. Count the sticks." (10 words), the question's own words. |
| SE1-07 | Q4 sign show-it named a sign it didn't show | **Fixed** | The picture now ends on "The open side faces 421." with "421 > 412" filled in (silent). It never says "is greater than", the next step's answer. Timing note in SE2-03. |

**Curriculum fixes that changed text or sound**

| ID | Status (English view) | Notes |
|---|---|---|
| SC1-02 (542 show-it) | **OK** | Words "five hundred forty-two" above a Hundreds/Tens/Ones chart with 5, 4, 2. Show line "5 hundreds, 4 tens, 2 ones. 542." matches the picture exactly; no "40" is shown or said before "542 = 500 + ☐ + 2". |
| SC1-03 (Q1 show-it stops at "Look at the hundreds first.") | **OK picture, show line now runs past it** | See SE2-02: the voice still ends "612 is greater." |
| SC1-08 (`noTens` line) | **OK** | "Look here. 403 has 0 tens. The 0 is in the tens place." (two short sentences, about 403 only). Heard with the step: "…No tens. Nothing to add." Links "0 tens" and "No tens" on purpose. |
| SC1-10 | **OK** | Same as SE1-07. |
| SC1-11 (show-its start at the missed step) | **OK** | Mia: picture from "2 hundreds. 3 hundreds."; show line "299 has two nines. It is still less." matches the last step. 456/465: picture from "Look at the tens. 5 tens. 6 tens."; show line "5 tens. 6 tens. 456 is less than 465." matches step for step. |

**The two leftovers the fixer noted**
- Unit 4 Look-here lines without their example (`LOOK.hundreds`, `LOOK.words`): reported as SE2-04 and SE2-05.
- Unit 3 Key Idea "200 + 50 + 3 is expanded form." vs the Watch caption: part of SE2-01.

## 1. Verdict

No Blockers, no Majors. Every round-1 English fix is in and reads well; the Unit 4 compare steps now say one place per step, in picture order, and the Look-here lines no longer sound stuck. What is left is Minor: the new Unit 3 caption "Expanded form: put the parts together." reuses the Practice phrase that means "write the number", so it can make *expanded form* sound like the combined number (SE2-01, ask Mr. Lee). Three other Minors are show lines and one Look-here line that don't match what the picture or the question is about.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Unit 3 Watch (253, 403, 340) | Strong (0% over) | Strong | OK (SE2-01) | n/a | Strong | Strong |
| Unit 3 Check: Look here + show-its | Strong (0%) | Strong | Strong | n/a | OK (SE2-05) | Strong |
| Unit 3 Practice, Key Idea, Test (fresh read, unchanged) | Strong (0%) | Strong | OK (Key Idea, SE2-01) | Strong | Strong | Strong |
| Unit 4 Watch (512/498, 347/372, signs) | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 4 Check: Look here + show-its | Strong (0%) | Strong | Strong | n/a | OK (SE2-02, SE2-03, SE2-04) | Strong |
| Unit 4 Practice, Key Idea, Test (fresh read, unchanged) | Strong (0%) | Strong | Strong | Strong | Strong | Strong |

## 3. Findings

### Unit 3: Reading and Writing Numbers

**SE2-01 · Minor · Ask user · "Expanded form: put the parts together." uses the Practice phrase for the opposite job**
- **Where:** `diagrams/MovingPictures.tsx:499` (step 5 of every `threeWaysFrames`: Explore → Unit 3 → Watch → "253 three ways", "403: no tens", "340: no ones"; and the Check Q3 show-its for 706 / 805). Related: Practice story "Put the parts together." (`units/ReadingWritingNumbers.tsx:592`, bucket expandedToNum: "300 + 40 + 2 = ☐", the answer is the number 342); Key Idea "253 = 200 + 50 + 3. 200 + 50 + 3 is expanded form." (`:609`); `vocabulary.md:45`. How often: every Watch play (3 examples), each Q3 show-it, and every Check Q1 last-step Look here ("Look here. 253 has 3 parts." lands on it).
- **Text, as shown and spoken (253):** "Expanded form: put the parts together. 253 equals 200 plus 50 plus 3."
- **Problem:** In Practice, "Put the parts together." means "join the parts into one number" (answer 342). Here the same words sit right after "Expanded form:", so a student can take *expanded form* to mean the joined number (253) or a thing you do ("put together"), not the written-out parts. The Key Idea says the other thing ("200 + 50 + 3 is expanded form."), so the unit now has two different explanations of one word. *Put together* is also a phrasal verb (english-learners.md "What hurts"). The word is never needed to answer, so this is Minor.
- **Breaks:** english-learners.md "Several words for one idea" (here: one phrase, two meanings); traps §1 double meanings; checklist §3 "Text vs. picture" (the caption should name what the work line shows).
- **Rewrite (recommended):** caption "Expanded form shows the parts." (5 words, subject + verb, no colon). Spoken: "Expanded form shows the parts. 253 equals 200 plus 50 plus 3." It still ties *expanded form* to *parts* (the SE1-04 goal), and the Look here "253 has 3 parts." still leads into it. Key Idea: keep "253 = 200 + 50 + 3." and change the next sentence to "Expanded form shows the parts: 200 + 50 + 3." (or leave "200 + 50 + 3 is expanded form." which already agrees). Update `vocabulary.md:45`.
- **Ask Mr. Lee:** SE1-04 was decided while you were away. Keep "put the parts together" (shorter link to Practice's words, but two meanings) or change it to "Expanded form shows the parts."?

**SE2-05 · Polish · "we say hundreds, then tens, then ones" (and the Unit 4 twin)**
- **Where:** `units/ReadingWritingNumbers.tsx:38` `LOOK.threeWaysWords` (Check Q4 step 1 "Write "five hundred forty-two" as a number.", 2nd miss; lands on 253 step 6 "We say: two hundred fifty-three"). Unit 4 `units/ComparingNumbers.tsx:86` `LOOK.words` (Check Q4 step 1 "Write "four hundred twenty-one" as a number."; points at Now you try "We say six hundred thirty-five. We write 635.").
- **Text and sound:** "Look here. In 253, we say hundreds, then tens, then ones." → "We say: two hundred fifty-three." A young listener can take "we say hundreds" literally, and the words that follow never say "hundreds", "tens" or "ones". (This was my own round-1 rewrite.) Unit 4: "Look here. The words say the hundreds, then the tens, then the ones." It doesn't name the example; Now you try's number changes, so name it by its row.
- **Rewrite:** Unit 3: "Look here. In 253, the words start with the hundreds." Unit 4: "Look here. See how we say and write the first number."

### Unit 4: Comparing Numbers

**SE2-02 · Minor · Q1 show line ends "612 is greater." (the picture stops before it, and the question asks about hundreds)**
- **Where:** `units/ComparingNumbers.tsx:113` (Check Q1 "Which number has more hundreds?", 612 / 389, 3rd miss), twin `:126` (285 / 704). The picture stops at step 2 "Look at the hundreds first." (`to={AT.first}`, SC1-03; screenshot `sr1-u4-showits-1280.png`, top left).
- **Text, spoken:** "Look at the hundreds first. 6 hundreds. 3 hundreds. 612 is greater."
- **Problems:** (1) The question asks "more hundreds", but the show line answers "greater", so the answer to the question asked is never said. (2) "612 is greater" is heard right before the next step "612 ☐ 389", whose sign is read "is greater than". SC1-03 took the sign out of the picture; the voice still says it. (3) The voice goes past the picture: the picture ends on "Look at the hundreds first." and never says "612 is greater."
- **Breaks:** checklist §3 "Praise and explain giveaways" (spoken text must not say the next step's answer) and "Text vs. picture".
- **Rewrite:** "Look at the hundreds first. 6 hundreds. 3 hundreds. 612 has more hundreds." Twin: "Look at the hundreds first. 2 hundreds. 7 hundreds. 704 has more hundreds." (The praise "Yes! 6 hundreds are more than 3 hundreds." already uses this pattern.)

**SE2-03 · Minor · Q4 sign show-it: the voice starts at the tens while the picture starts at "421 and 412."**
- **Where:** `units/ComparingNumbers.tsx:284` (picture: all 5 steps of `compareFrames(421, 412, …)`) and `:288` (show line). Check Q4 step 2 "421 ☐ 412", 3rd miss. Screenshot `sr1-u4-showits-1280.png`, middle bottom.
- **Text, spoken:** "2 tens. 1 ten. 421 has more tens. The open side faces 421." The picture plays "421 and 412." → "Look at the hundreds first." → "4 hundreds. 4 hundreds. The same." → "Look at the tens. 2 tens. 1 ten." → "The open side faces 421."
- **Problem:** the student hears "2 tens. 1 ten." while the picture shows the big squares and "Look at the hundreds first." By the time the sticks are ringed, the voice has finished. Q3's show-it (456/465) was fixed to start at the tens step (SC1-11), so this one is the odd one out.
- **Breaks:** checklist §3 "Text vs. picture".
- **Rewrite (pick one):** A (preferred, same as Q3): start the picture at the tens step, `from={AT.tens}` (step 4 "Look at the tens. 2 tens. 1 ten." → step 5 "The open side faces 421."). B: keep the full picture and say "The hundreds are the same. 2 tens. 1 ten. The open side faces 421." (drop "421 has more tens", so the line stays short).

**SE2-04 · Minor · "Look here. Look at the hundreds first." (leftover)**
- **Where:** `units/ComparingNumbers.tsx:83` `LOOK.hundreds` (Check Q1 "Which number has more hundreds?" 2nd miss; Q2 "Count the big squares next to 299 / 301" 2nd miss; jumps to 512/498 step 3). How often: three Check steps, the most-used Unit 4 Look here.
- **Text and sound:** "Look here. Look at the hundreds first." → "5 hundreds. 4 hundreds. Greater means bigger. Hundreds: 5 is greater than 4."
- **Problems:** "Look here. Look at…" sounds like a stutter; it doesn't name 512 and 498 (english-learners.md "Name the example a pointer is about"); and after the jump, step 2 "Look at the hundreds first." is listed just above, so the Look-here line repeats a caption on screen (the SE1-03 rule).
- **Rewrite:** "Look here. Count the big squares in 512 and 498." (9 words; uses the Check's own words "Count the big squares", fits Q1 and both Q2 steps.)

**SE2-06 · Polish · The two sign Look-here lines don't name their example**
- **Where:** `units/ComparingNumbers.tsx:90` `LOOK.signs` (Q1 step 2 "612 ☐ 389", twin "285 ☐ 704"; lands on "The open side faces the greater number." with 512 > 498 drawn big); `:91` `LOOK.signsRead` (Q4 step 3 "Read it: 421 is ___ 412."; lands on "Read from left to right. 347 is less than 372.").
- **Text:** "Look here. Find the open side." / "Look here. Start with the first number." "The first number" could mean 421 (the question) or 347 (the picture).
- **Rewrite:** "Look here. Find the open side in 512 and 498." / "Look here. Start with 347." Heard with its step: "Look here. Start with 347. Read from left to right. 347 is less than 372."

**SE2-07 · Polish · "498 has more nines, but fewer hundreds." then "498 has two nines."**
- **Where:** `units/ComparingNumbers.tsx:84` `LOOK.trap` (Check Q2 "Is Mia right?" 2nd miss; lands on 512/498 step 5).
- **Heard:** "Look here. 498 has more nines, but fewer hundreds. 498 has two nines. It is still less." "More nines" than what is left unsaid, and the nines are said twice.
- **Rewrite:** "Look here. 498 has only 4 hundreds." (Same pattern as Q1's wrong-answer line "389 has an 8 and a 9, but only 3 hundreds.") Heard: "…498 has only 4 hundreds. 498 has two nines. It is still less."

## 4. What's working well
- Every caption, work line, Look-here line and show line is 12 words or fewer (longest 10); no passive, *if*, or relative clauses.
- The Unit 4 compare steps now use one steady pattern: "[Look at the tens.] 4 tens. 7 tens. [The same.]" + "Tens: 4 < 7". It matches Practice's hint pattern ("5 hundreds. 4 hundreds.") and the Check nudges.
- Look-here line + step sound like one explanation, not a repeat: e.g. "Look here. 347 has 4 tens. 372 has 7 tens. 347 is less than 372."
- The new show lines match their pictures step for step (Mia, 456/465, 542 chart).
- Singular and plural are right everywhere they're generated ("1 ten", "1 one", "4 hundreds").
- Fresh read of Practice, Key Ideas and both Unit Tests: no new problems; nothing there changed.

## 5. Out of my lane
- The 512/498 step 3 caption "Greater means bigger." is on screen before the reader meets *greater* in the work line ("Hundreds: 5 > 4" shows only the sign). Fine with the voice on; a read-alone student sees the meaning before the word. Low priority.
- The Watch problem line still draws a dashed "?" box where the Check uses "☐" (noted in step round 1).

## 6. Guideline gaps (proposed, not edited)
- **checklist.md §3, row "Show line vs. picture"** (from MG5 Place Value step round 2, 2026-12-04; all grades with show-it pictures): "When a show-it picture is cut short (`to`) or starts later (`from`), cut the show line to match: it says only what the shown steps say, and it answers the question asked, not the next step's."
- **checklist.md §3, "Double meanings"** add (from MG5 Place Value step round 2; all grades): "A caption that names a math word must not reuse a direction from Practice that means something else ('Expanded form: put the parts together.' where Practice's 'Put the parts together.' asks for the number)."
- Step round 1's proposed rows ("Look here + step read", "Caption and work line") still stand, for Mr. Lee.

## 7. What I could not check
- The real iPad voice and the live app (login-gated): read order taken from code and screenshots, not heard.
- Show-it pacing against the length of the show line (SE2-03 is from the step count, not timed).
- No real students.

## Counts
Blocker 0 · Major 0 · Minor 4 (SE2-01 ask user, SE2-02, SE2-03, SE2-04) · Polish 3 (SE2-05, SE2-06, SE2-07).
Step round 1 English: 6 Fixed, 0 Not fixed, 1 Fixed but caused a new problem (SE1-04 → SE2-01).
