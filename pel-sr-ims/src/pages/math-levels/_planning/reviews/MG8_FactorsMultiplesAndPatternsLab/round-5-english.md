# MG8 Factors, Multiples & Patterns: English review, round 5

- **Lab:** MG8 Factors, Multiples & Patterns (4.OA.4, 4.OA.5)
- **Round:** 5 (re-review). Focus: the factor-list redesign (`stop-redesign-2026-12-17.md`), plus Mr. Lee's round 4 fix text (round 4 had no English checker, so its new text is checked here too).
- **Date:** 2026-12-17
- **Grade assessed:** 4th (`grade-4.md`). Read-alone text checked against 3rd (`grade-3.md`). Read-aloud is on.
- **Settled, not re-opened:** every decision in `stop-redesign-2026-12-17.md`, including the tip "Leave extra boxes blank.", the ✋ button, and "Does Maya need to try t?" with 4 to 6 versions.
- **Unit 3's stop-number question** ("Which number do you stop at?") is being redesigned this round. I list English problems in that area (E5-05) but give no new wording for the question itself.
- **How I checked:** the script (`english-check.cjs --grade 4`). Real sentences came from an esbuild run of `listFrames` (36, 72, 40, 20, 51, 37, 29), every Practice pool number's stop and line notes, all 8 `STOP_VERSIONS` with their reasons, and `speakableText` on the new board lines. I ran headless Edge at 1180 × 820, with screenshots in `screenshots/round-5/e5-*`.

## 0. Status of last round's English items

Round 4 was Mr. Lee's own review (`round-4-mrlee-merged.md`), so it had no E-numbered items. These are the round 4 items that changed wording, checked again:

| Round 4 item | What changed | Status |
|---|---|---|
| 5 (vocab first: "2 and 9 are a ☐ of 18.", "6 has ☐ factor pairs.") | `FactorPairs.tsx` 149–172 | **Fixed.** The text is clear, and each wrong-answer line names what the wrong word means. |
| 7 / D1 (the stop words everywhere) | Key Ideas, hints, Look here, list notes | **Fixed, but caused a new problem.** The list picture's last line now says its reason twice (**E5-02**). Unit 3 now has two different starts, 1 and 2 (**E5-05**). |
| 8 (All factors messages) | `listBoard.tsx` 83–123 | **Fixed.** The repeat, missing 1 / n, order and ✗-number messages read well. One Show me line is unclear (**E5-09**). |
| 9 (Unit 3 Check 29) | `PrimeComposite.tsx` 166–216 | **Fixed** (English). The new board starts at 1, so it now sits under E5-05. |
| 13 (Is Ben right? 59) | `PrimeComposite.tsx` 356–404 | **Fixed.** Each step has one question, and the "Was 7 already tried?" frame is clear. |
| 14 ("Not yet. Try again.") | engine | **Fixed.** |
| 15–24 (Unit 4) | `NumberShapePatterns.tsx`, `fmScenes.tsx` | **Fixed**, with two Polish items: **E5-15** ("Every ten is pairs.") and **E5-16** ("the odd, even pattern"). |

## 1. Verdict

**Not ready to sign off: 1 Blocker, 4 Major.** Most of the redesigned board reads well: the line messages, "Not yet…", the turned-around end line and the All factors messages are short, clear and true. The biggest problem is in the new "Does Maya need to try 5?" question. In all 4 "No" versions, the wrong reason "Maya already has 4 pairs. That is enough." is a **true statement**, and on the Unit 2 Test and the Module Test it is marked wrong. That breaks the "never mark a true statement wrong" principle behind this whole redesign.

## 2. Scorecard

The Length column gives the script's share of sentences over 18 words, for the whole lab: task 0%, after-answer 3%, screen 11%, other 1%.

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong | Strong | Strong | n/a | Strong | Strong |
| Unit 1 Multiples (round 4 text only) | Strong | Strong | Strong | OK | Strong | OK |
| Unit 2 Factor Pairs | OK | OK | OK (E5-11, E5-12) | Weak (E5-01, E5-10) | Weak (E5-02, E5-06) | OK (E5-07) |
| Unit 2 Test | OK | Strong | OK | Weak (E5-01) | OK (E5-06) | Weak (E5-04) |
| Unit 3 Prime or Composite | OK | OK | OK | n/a | Weak (E5-02) | Weak (E5-03, E5-05) |
| Unit 3 Test | OK | OK | OK | n/a | OK | OK (old stop question, see E5-05) |
| Unit 4 Patterns (round 4 text) | Strong | OK (E5-15) | Strong | Strong | Strong | OK |
| Module Test | OK | Strong | OK | Weak (E5-01) | OK | Weak (E5-04) |

## 3. Findings

### Unit 2: Factor Pairs (and its Test and the Module Test)

**E5-01 · Blocker · A wrong reason that is true in every "No" version**
- **Where:**
  - `listBoard.tsx:839` (`stopReasons`, reason 3)
  - used by Practice "Did Maya find them all?" (1 draw in 3, `FactorPairs.tsx:356–379`), the Unit 2 Test `stopQ` (`FactorPairsTest.tsx:35–57`) and the Module Test (`ModuleTest.tsx:32`).
- **Click path:** Unit 2 → Practice → "Did Maya find them all?" → New problem until "Does Maya need to try 5?" (24) → No → the Why? list.
- **Text:** "Maya already has 4 pairs. That is enough." It is printed for all 8 versions. It is true in all 4 No versions:
  - 24 has 4 pairs, and she has 4.
  - 30 has 4, and she has 4.
  - 48 has 5, and she has 5.
  - 72 has 6, and she has 6.
- **What happens:** On a Test, both parts must be right, so a student who knows the math, and picks a true statement about Maya's list, loses the question. In Practice, the reply "The number of pairs changes from number to number. Look at the other number." doesn't say why a true sentence is wrong.
- **Breaks:** `checklist.md` §3 "False distractors" (every wrong choice must be false, not just less complete), and Mr. Lee's redesign reason ("A student who doesn't know the design rule is told that 10 × 6 = 60 is wrong").
- **Rewrite:** Replace reason 3 with one that is false in all 8 versions. 24 ÷ 5 = 4, 30 ÷ 6 = 5, 48 ÷ 7 = 6, 72 ÷ 9 = 8, 36 ÷ 4 = 9, 60 ÷ 6 = 10, 48 ÷ 4 = 12 and 72 ÷ 5 = 14, and none of these equals the try.
  - Reason 3: `The other number would be ${v.next} too.`
  - Its Practice reply (`FactorPairs.tsx:375`, key 3): `${divOf(v.n, v.next)}. The other number is ${q}, not ${v.next}.`
  - This also matches the lab's real "meets itself" idea (7 × 7), so it's a believable wrong choice.

**E5-02 · Major · The last line of every list picture says its reason twice, on screen and in the voice**
- **Where:**
  - `fmScenes.tsx:462–474` (`listLineText`, case "stop"): `text` and `note` both end "… was already tried. We have every pair."
  - `fmScenes.tsx:542` joins them into one caption and one spoken line.
  - Every list picture in Units 2–3 shows it:
    - Unit 2 Watch "When to stop (72)"
    - Check Q3 (40)
    - Practice help in "Did Maya find them all?" and "How many?"
    - Unit 3 Watch "Is 37 prime?", Check Q2 (29), "Prime or composite?" Yes/No help, "Is Ben right?".
- **Click path:** Unit 2 → Explore → Watch → "When to stop (72)" → last step.
- **Text (spoken as shown):**
  - "Try 9. 9 × 8 = 72. 8 was already tried. We have every pair. 9 × 8 is 8 × 9 turned around. 8 was already tried. We have every pair."
  - "Try 7. 40 divided by 7 = 5 remainder 5. 5 was already tried. We have every pair. 5 was already tried. We have every pair."
  - "Try 7. 37 divided by 7 = 5 remainder 2. 5 was already tried. No factor before this. 5 was already tried. No factor before this."
- **Breaks:** `checklist.md` "Captions and work lines" (a word-for-word repeat is silent) and "Show me says each thing once". The 72 line runs to 4 sentences on the most important frame of the unit.
- **Rewrite:** Speak the note only once. In the "stop" case, end `text` at the line itself (`72 ÷ 9 = 8` / `9 × 8 = 72`) and keep the reason in `note`. The 72 line is then said:
  - "Try 9. 9 × 8 = 72. 9 × 8 is 8 × 9 turned around. 8 was already tried. We have every pair."
  - The 40 line: "Try 7. 40 ÷ 7 = 5 R 5. 5 was already tried. We have every pair."

**E5-04 · Major · Test boards show an extra empty factor box with no word that it may stay empty**
- **Where:** `listBoard.tsx:211` (`maxBoxes` = factors + 2 to 4 on a Test), `:415` (a new box each time the last is filled), `:688` (the tip "Leave extra boxes blank." shows only in Practice and the Check), `:779` (`wholeListPrompt`).
- **Click path:** Unit 2 Test (or Module Test) → the whole-list question → ✋ → type every factor: one more empty box appears.
- **What happens:** A student who has every factor sees an empty box and may think the list is short. They may hunt for a factor that isn't there, or type a wrong one.
- **Breaks:** `checklist.md` "A blank that may stay empty says so" (E3-02, MG8 Dividing).
- **Rewrite:** On Tests, show Mr. Lee's tip "Leave extra boxes blank." under All factors **from the start** (not when the count is reached). It then says nothing about how many factors there are. Or add it to `wholeListPrompt` before "Then tap Done.".

**E5-06 · Minor · "tap I found them all" is heard as a sentence**
- **Where:** 5 places:
  - `listBoard.tsx:779` (Test prompt)
  - `FactorPairs.tsx:183` (Check Q2)
  - `FactorPairs.tsx:341` (Practice)
  - `PrimeComposite.tsx:327` (Unit 3 Practice)
  - the `vocabulary.md` row.
- **Spoken:** "When you have every pair, tap I found them all." The ✋ is silent. A listener hears "tap … I found them all" with no sign that it is a button name, and "I" reads as the speaker.
- **Breaks:** `checklist.md` "No quoted names inside a question" (E7-02), and traps §8. The name is read as words, but only with a frame.
- **Rewrite:** "When you have every pair, tap the hand button: I found them all." It is spoken the same, and the colon gives a pause. Use the same frame in all 5 places.

**E5-07 · Minor · The first board a student meets doesn't say how to fill a line**
- **Where:** `FactorPairs.tsx:183` (Unit 2 Check Q2) and `FactorPairs.tsx:341` (Unit 2 Practice).
- **Text:**
  - Check: "Find every factor pair of 20. Try 1, 2, 3 and so on, one line at a time. When you have every pair, tap I found them all."
  - Practice: "Tap check ✓ or cross ✗ on each line. When you have every pair, tap I found them all."
- **Problem:** The Check is the student's first time on the new board, and it never says to tap check ✓ or cross ✗. Neither prompt says to type the other number, which Unit 3's prompt (`PrimeComposite.tsx:327`) and the Test prompt both do. A student who taps Check with no sign gets "Tap check ✓ or cross ✗." (not counted as a miss), so they recover, but the first screen should say it.
- **Rewrite (both):** "Tap check ✓ or cross ✗ on each line. On a check ✓ line, type the other number. When you have every pair, tap the hand button: I found them all."
- In the Check, put the steps as a 2nd sentence after "Find every factor pair of 20.", and drop "Try 1, 2, 3 and so on, one line at a time." there, since the board shows Try 1 first.

**E5-08 · Minor · "97 has ☐ factor pairs." when the answer is 1**
- **Where:** `listBoard.tsx:641` (the Count row always says "factor pairs.").
- **Click path:** Unit 2 → Practice → Factor pairs. 97 is in the near-100 pool, which comes up 1 turn in 8. Screenshot: `screenshots/round-5/e5-u2-list-97-count-1180x820.png`.
- **Breaks:** `checklist.md` "Generated plurals": grammar wins next to a blank ("☐ group" when 1; Mr. Lee 2026-11-18, reconfirmed 2026-12-09).
- **Rewrite:** `{n} has ☐ factor {pairCount(n) === 1 ? "pair" : "pairs"}.` (the Test review's `builtText` already does this). The other choice is to take 97 out of the near-100 pool: it is the only prime there, and Unit 2 doesn't teach prime (see Out of my lane).

**E5-09 · Minor · The All factors Show me uses "going down" and "going up" for two different things**
- **Where:** `listBoard.tsx:441`.
- **Text:** "Show me: write the tries with check ✓ going down, then the other numbers going up. 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60."
- **Problem:** Here "going down" and "going up" mean directions on the page, but in this lab "up" means bigger numbers. Both lists of numbers get bigger, so "going down" reads wrong.
- **Breaks:** traps §1 (an everyday word with a math meaning in the same lab). A word keeps one meaning in a lab (MG7 Stage 6).
- **Rewrite:** "Show me: first the check ✓ tries, from the top line down. Then their other numbers, from the bottom line up. 1, 2, 3, …"

**E5-10 · Minor · The "Does Maya need to try 5?" story says Maya is done, and doesn't say what she tried**
- **Where:** `fmKit.tsx:383–395` (`mayaPrompt`, shared with "Did Maya find them all?") as used by `FactorPairs.tsx:378` and `FactorPairsTest.tsx:43`.
- **Text:** "Maya listed the factor pairs of 36. 1 and 36, 2 and 18, 3 and 12. Does Maya need to try 4?"
- **Problem:**
  - "listed" sounds finished, but in the Yes versions she isn't.
  - The reasons and hints talk about numbers Maya "already tried", which the story never names.
  - In Practice, the title and the step prompt are the same question, so it is read twice.
- **Rewrite:** For the stop question only, change the story and leave "Did Maya find them all?" as it is: "Maya is listing the factor pairs of 36. She tried 1, 2 and 3. Her pairs so far:" + the list + "Does Maya need to try 4?". The tries are 1 up to `next − 1`, so this always matches her list. Title: "Does Maya need to try more?"

**E5-11 · Minor · The vocabulary list is out of date for the new board**
- **Where:** `_planning/Grade-4/FactorsMultiplesAndPatternsLab/vocabulary.md`.
  - Row 56 still quotes "Try 9. 72 ÷ 9 = 8. 8 was already tried. Stop." and "37 ÷ 7 = 5 R 2. 5 was already tried. Stop.". The pictures now say "… We have every pair." / "… No factor before this.".
  - "turned around" ("10 × 6 is 6 × 10 turned around") is now a key phrase: it is in the end line, the Count reply and the stop question's explain. It isn't listed, with where it is taught (the 72 Watch frame).
  - "try" as a noun ("a bigger try", "less than the try") isn't listed (see E5-12).
- **Rewrite:** Update row 56 to the new lines. Add a "turned around" row (taught: Unit 2 Watch 72, last line; used: board end line, Count reply, stop question). Note "try (the number on a Try line)".

**E5-12 · Polish · "try" as a noun**
- **Where:**
  - `listBoard.tsx:363, 368–369` ("a bigger try could still make a new pair")
  - `:582` ("You can stop: the other number is less than the try.")
  - `FactorPairs.tsx:375` ("less than the try").
- **Problem:** "a bigger try" is lab shorthand. A weak reader takes "try" as a verb.
- **Rewrite:**
  - "a bigger number could still make a new pair"
  - "You can stop. The other number is less than the number you tried."

**E5-13 · Polish · A colon used as "because"**
- **Where:** `listBoard.tsx:557` ("7 is less than 8: you already tried 7.") and `:582`.
- **Rewrite:** "7 is less than 8. You already tried 7." The colon is silent in the voice, so it runs on.

### Unit 3: Prime or Composite

**E5-03 · Major · The prime board's directions ask for "every pair" when the question is "Is 43 prime?"**
- **Where:** `PrimeComposite.tsx:327–328` (story + step prompt) and `listBoard.tsx:755` (the prime hint).
- **Click path:** Unit 3 → Practice → Prime or composite? → New problem until the board shows. Screenshots: `e5-u3-primelist-42-start-1180x820.png`, `e5-u3-primelist-42-hand-early-1180x820.png`.
- **Text:**
  - "Is 42 prime? Start with 1. Try 1, 2, 3 and so on, one line at a time."
  - "Tap check ✓ or cross ✗ on each line. On a check ✓ line, type the other number. When you have every pair, tap I found them all."
- **Problem:**
  - For a composite, the student never gets "every pair": the board ends itself on the first factor besides 1 (42: Try 2).
  - For a prime, the idea Mr. Lee wants rewarded ("1 × 43 is the only pair, so I can stop") is left for the student to work out from "every pair".
  - The directions don't link the button to the question that was asked. Mr. Lee asked for these directions to be reworded.
  - The hint says "A factor besides 1 and the number means composite.", but the number is right there to name.
- **Breaks:** `checklist.md` "Titles and stories: a Practice title asks what its story asks". The directions match the old Unit 2 job, not this question.
- **Rewrite:** Keep the story. Step prompt: "Tap check ✓ or cross ✗ on each line. On a check ✓ line, type the other number. Is 1 × 43 the only pair? When you are sure, tap the hand button: I found them all." That is 4 sentences, the longest 9 words. For a composite, the question "Is 1 × 42 the only pair?" is still fair and states the definition. Hint: `Try 1, 2, 3 and so on. A factor besides 1 and ${n} means composite. Only 1 × ${n} means prime.`

**E5-05 · Major · Unit 3 now teaches two starts: "Start with 1. Try 1, 2, 3" (board) and "try 2, 3, 4" (everything else)**
- This is part of the redesign, so it is listed here for the fixer. I give no wording for the stop-number question.
- **Where "try 2, 3, 4" (or "3, 4, 5") still is:**
  - Key Idea (`PrimeComposite.tsx:492`)
  - `LOOK.list` (`:37`)
  - Check Q2 wrong-answer line and show text (`:174–175`)
  - the Yes/No draw's hint (`:335`)
  - `stopPrompt` (`:300`)
  - Sort hints (`:432`, `:440`)
  - the Explore list's start frame and caption (`fmScenes.tsx:529–531`: "Look for a factor besides 1 and 51. Try 2, 3, 4 and so on.")
  - Unit 3 Test `stopQ` (`PrimeCompositeTest.tsx:61`)
- **Where "1, 2, 3" is:** the board story (`:328`) and the prime hint (`listBoard.tsx:755`).
- **Breaks:** `checklist.md` "A taught cue keeps its words". The same unit gives two starting numbers.
- **What the fixer needs:** One start for the whole unit, set by the redesign. If the board keeps "Start with 1", the Key Idea and the Explore list should say it too. Example for the Key Idea only: "To check a number, start with 1 × the number. Then try 2, 3, 4 and so on. A factor besides 1 and the number means composite."

**E5-14 · Polish · "No factor before this." (prime list pictures)**
- **Where:** `fmScenes.tsx:446`.
- **Problem:** "this" has no clear noun.
- **Rewrite:** "We found no factor besides 1." This line also goes once E5-02 is fixed, so it is said once.

**E5-17 · Polish · Composite "Not yet" after Try 1 is accurate, but "Keep going: try 2." shows under the Try 2 line that is already open**
- **Where:** `listBoard.tsx:363`.
- **Rewrite:** "Not yet. 1 × 42 is one pair. A bigger number could still be a factor." Drop "Keep going: try 2." on the 1st miss, and keep it on the Show me.

### Unit 4: Number and Shape Patterns (round 4 text)

**E5-15 · Polish · "There are 0 ones. Every ten is pairs."**
- **Where:** `fmScenes.tsx:731`.
- **Problem:** "Every ten is pairs" isn't grammatical.
- **Rewrite:** "There are 0 ones. Each ten makes 5 pairs."

**E5-16 · Polish · "Way 2: use the odd, even pattern."**
- **Where:** `NumberShapePatterns.tsx:630, 649`.
- **Problem:** The voice reads "the odd, even pattern" as a list.
- **Rewrite:** "Way 2: use the pattern odd, even, odd, even." This names the pattern by sound, and doesn't say which kind the 12th term is.

## 4. What's working well
- **Board feedback is short and true.** It never states the answer of a box still open. For example: "Find 60 ÷ 7. Is anything left over?", "6 × 9 = 54. That is less than 60. How many groups of 6 make 60?", "10 × 6 is 6 × 10 turned around. Count that pair once.".
- **The All factors messages** each name one fix ("7 × 7 uses 7 twice. Write 7 only once.", "Write them from smallest to biggest. 60 goes last.").
- **The signs are spoken as words** ("check", "cross"). `speakableText` gives clean speech for every new line I tested, and "R" is said "remainder".
- **"Does Maya need to try 5?" (apart from E5-01).** The Yes/No and its right reasons are short. "would be" is grade-4 modal grammar, and no computation is printed in the question.
- **The board stops at the right places.** Across all 40 Practice pool numbers, the stops and "x is less than y" notes are correct. No "R 0", "0 groups" or "1 pairs" shows anywhere except E5-08.

## 5. Out of my lane (for the curriculum checker)
- **The cue comes one line late.** The "already tried" note and the glowing ✋ start one line after the D1 stop, because the code uses `lastDone.d > stop` (`listBoard.tsx:266, 504`). For 40, the Try 7 line shows "40 ÷ 7 = 5 R 5" with no note, and the cue first shows at Try 8. Yet the Unit 2 Check Q3 teaches "At 7 we stop."
- **97 in the Unit 2 near-100 pool** ends at Try 1 with "You found them all!" and no reason. Prime isn't taught until Unit 3.
- **The prime board's ✋ reason doesn't tell the cases apart.** For a composite, the "Not yet" reason ("18 is bigger than 5, so a bigger try could still be a factor") is also true for a prime at the same try, where ✋ is accepted. Should the reason say something else?
- **The Unit 3 Explore list starts at Try 2, and the board starts at Try 1.** Nothing in Explore shows "1 × n" as the first line.

## 6. Guideline gaps (proposed, not edited)
- **`checklist.md` §3, "False distractors":** add "For a reasons list shared by several versions (Yes and No), check every reason against every version's numbers. A reason that is true in one version can't be a wrong choice there. (MG8 Factors round 5 E5-01; all grades.)"
- **`checklist.md`, "Also check", how it sounds:** add "A direction that names a button whose label is a sentence ('I found them all') gives it a frame: 'tap the hand button: I found them all.' (MG8 Factors E5-06; all grades.)"
- **`checklist.md`, "Captions and work lines":** add "Print the spoken text of every list or table picture's last line. A line's text and its note must not repeat a sentence. (MG8 Factors E5-02; all grades.)"

## 7. What I could not check
- Real iPad / iOS voice. I used `speakableText` only.
- A full Unit 2 Test or Module Test sitting in the browser. The Test board was read in code, and E5-04 is from the code and the decision record.
- Screen sizes other than 1180 × 820, and the Unit 1 and Unit 4 screens in the browser. Their text was only spot-checked against the round 4 list.
- Real students.

## Counts
Blocker 1 · Major 4 · Minor 6 · Polish 6. Round 4 items (table rows): 6 Fixed, 1 Fixed but caused a new problem (item 7 / D1: E5-02, E5-05).
