# MG6 Fractions Foundations: round 2, English check (2026-12-05)

- **Lab:** MG6 Fractions Foundations (`MG6/MG6_FractionsFoundationsLab.tsx` + `MG6/FractionsFoundationsLab/`), after the round 1 fixes (`round-1-fixes.md`). Not committed.
- **Grade assessed:** 3 (`grade-3.md`: 15-word sentences, no passive, no relative clauses, no echo questions). Read-alone text was also checked against **grade 2** (`grade-2.md`: 12 words).
- **Read-aloud:** on (decision 1). Spoken text was checked by running real lines through the real `speakableText()` (`shared/tts/mathSpeech.ts`) and `spokenFractions()` (`shared/components/MathText.tsx`), bundled with esbuild in the scratchpad.
- **Settled calls I did not re-open** (`decisions-2026-12-05.md`, `round-1-merged.md`):
  - "top / bottom number" first;
  - the voice says "3 fourths";
  - "left over" is kept;
  - "paper strip" and "cracker" in the story pool;
  - Sam names the fractions;
  - bars and lines are named by what they show.
- **Lead call for this round:** the voice reads ☐ as "blank", so student text says "blank", not "box", when it means ☐. Every mismatch is listed in E2-40.
- **Script:** `node scripts/english-check.cjs --grade 3 <shell> <lab folder> --all`: 606 strings, 107 flagged.
  - Task text: 0 of 167 over the limit. After-answer text: 0 of 27. Screen text: 2 of 34 (6%). Other: 0 of 378.
  - Flags:
    - 92 "whole" homophone (kept by design; always "1 whole", "whole bar", "whole number" or "the same whole");
    - 7 "left over" (kept);
    - 7 possible "1 plural" (each checked: none can be drawn with 1);
    - 2 "in all" (fine);
    - 2 "Same or not?" (fine);
    - 2 long. One is a button row (`tools.tsx:102`, not a sentence). The other is a real one: the Unit 3 Key Idea, at 17 words (E2-43).
- **Notation:** "Fr 1/3" means a stacked fraction (`<Fr n={1} d={3} />`). It is never slash text on screen.

## 0. Status of round 1's English findings

| ID | Sev. | Status | Notes |
|---|---|---|---|
| E1-01 Sam names a pictured piece | Blocker | **Fixed** | Check Q3, Practice, Unit Test and Module Test all say "Sam says Fr 1/3 is bigger than Fr 1/2." One Watch caption still asks about a pictured piece (E2-41). |
| E1-02 top / bottom for screen position | Major | **Fixed** | A grep for "on top / top bar / bottom point / on the bottom" in student text finds nothing. "put 1 on the bottom" (Unit 3 Key Idea) means the bottom *number*, so it's correct. |
| E1-03 Look here says bottom first | Major | **Fixed, but caused a new problem** | The typing steps are right now. The same line also opens the Watch at the "bottom number" frame, which shows the bottom number first (E2-42). |
| E1-04 "?" read "what number" in sign questions | Major | **Fixed, but caused a new problem** | It is now "☐". The voice says "blank", but the prompt says "the box" (lead call, E2-40). |
| E1-05 words-only draws say "on top" | Major | **Fixed** | Words draws use fraction names: "How many more sixths are in Fr 4/6 than in Fr 2/6?". |
| E1-06 "whole number" untaught | Major | **Fixed** | Watch caption "Whole numbers are 0, 1, 2, 3 and so on." It is spoken. There is a small order issue (E2-50). |
| E1-07 twelfths / sixteenths, crash | Major | **Fixed** | Cuts that leave 2–8 are grayed out. `many()` no longer throws. |
| E1-08 passive "is cut into" | Minor | **Fixed** | |
| E1-09 echo questions | Minor | **Fixed** | |
| E1-10 plurals at 1 | Minor | **Fixed** | Picture labels still say "1 bars" (Polish, E2-56). |
| E1-11 bare "a whole" | Minor | **Fixed** | |
| E1-12 "3 parts of 1 whole" | Minor | **Fixed** | |
| E1-13 "6 over 2" | Minor | **Fixed** | |
| E1-14 story gives the count | Minor | **Fixed** | |
| E1-15 "Leave no parts over" | Minor | **Fixed** | |
| E1-16 "Draw a line down" in hints | Minor | **Fixed** | Hints say "Look straight down…". "Draw a line down" stays only where the line draws itself (Watch, Check show-its). |
| E1-17 "parts of size" | Minor | **Fixed** | |
| E1-18 garden / board | Minor | **Fixed** (lead call) | |
| E1-19 "this bar" on circles | Minor | **Fixed** | |
| E1-20 wrong-answer lines state an answer | Minor | **Fixed** | |
| E1-21 bare signs in the goal | Minor | **Fixed** | |
| E1-22 Now you try sign order | Minor | **Fixed** | |
| E1-23 shaded / blue | Minor | **Fixed** | |
| E1-24 "cut into thirds" twice | Minor | **Fixed** | |
| E1-25 no vocabulary list | Minor | **Fixed, but out of date** | The list says the prompt says "the box". Update it with E2-40. |
| E1-26 to E1-31, E1-33 to E1-37 | Polish | **Fixed** (11 items) | E1-28's pattern came back in two new lines (E2-48). |
| E1-32 "Yes!" before a No answer | Polish | **Not fixed (Skip)** | Left to the lead as a cross-lab praise rule. Not re-reported. |

**Totals:** 33 Fixed, 3 Fixed but caused a new problem (E1-03, E1-04, E1-25), 1 Not fixed on purpose (E1-32).

## 1. Verdict

**Almost ready: no Blockers, 2 Majors.** Round 1's big problems are gone:
- Sam now names fractions.
- Nothing says "on top" for a place on the screen.
- The sign questions no longer say "what number".
- "Whole number" is taught.
- The new text (Sam lines, "count the blue parts", "How many more sixths…?", "Put Fr 3/8 on the line", "Land on a whole number") is short, plain and correct.

The two Majors:
- **E2-38:** in the Unit 3 and Unit 4 Tests and the Module Test, the voice reads a typed unknown "?/6" as **"what number 6"**, right where the student types the top number.
- **E2-39:** Unit 5 teaches two slogans with the same words and opposite results: "More parts is more" and "More parts make smaller parts".

The lead's box-to-blank call is E2-40 (5 prompts).

## 2. Scorecard

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 1 What a Fraction Is | Strong (0%) | OK (tense switch, E2-45) | Strong | Strong | OK (Look here order, E2-42) | Strong |
| Unit 2 Number Line | Strong (0%) | Strong | OK (title "…and place", E2-47) | Strong | Strong | Strong |
| Unit 3 Whole Numbers | OK (Key Idea 17 words, E2-43) | OK (E2-48) | Strong ("whole number" taught) | OK (Test "left over" on under-1 draws, E2-44) | **Weak** (Test "?/1" read "what number 1", E2-38) | Strong |
| Unit 4 Equivalent | Strong (0%) | Strong | Strong | Strong | **Weak** (Test "?/6", E2-38) | Strong |
| Unit 5 Comparing | Strong (0%) | OK (E2-46, E2-49) | **Weak** (two "more parts" slogans, E2-39) | Strong (Sam fixed) | OK (box / blank, E2-40) | Strong |
| Module Test | Strong (0%) | Strong | Strong | Strong | **Weak** (inherits E2-38 in 4 slots) | Strong |

## 3. Findings

New IDs continue after round 1 (E2-38 onward).

### Major

**E2-38 · Major · Tests: the voice reads a typed unknown "?/d" as "what number d" (Unit 3 Test, Unit 4 Test, Module Test)**

- **Where:**
  - `units/EquivalentFractionsTest.tsx:88` (`generateQuestion`): "Fr 2/3 = Fr ?/6. What is the top number?" Used 3 times in the Unit 4 Test and 2 times in the Module Test.
  - `units/FractionsEqualToWholeNumbersTest.tsx:59` (`overOneQuestion`): "4 = Fr ?/1. What is the top number?"
  - `units/FractionsEqualToWholeNumbersTest.tsx:71` (`overKQuestion`): "3 = Fr ?/2. …"
  - Both are also Module Test slots.
- **Spoken now** (checked with the real `speakableText`):
  - "2 thirds equals **what number 6**. What is the top number?"
  - "4 equals **what number 1**. …"
- **Why:**
  - Test prompts are strings. `UnitTest.tsx:241` renders them through `MathText`, and `StackedNumber` (`shared/components/MathText.tsx:72`) sets `data-tts-say` to the raw "?/6".
  - `speakableText("?/6")` reads the "?" as "what number" and drops the slash. The `aria-label` beside it is right ("blank over 6"), but the voice doesn't use it.
  - Practice and Check use the lab's own `Fr`, which says "blank sixths", so they are fine.
- **The problem:**
  - The student hears "what number 6" just as they type the top number over a printed 6.
  - A student who knows the math can type 6.
  - "What number" was the problem round 1 fixed for the sign questions (traps §8).
- **Breaks:** traps §8 ("?" mid-sentence); checklist "How it sounds".
- **Rewrite (needs a shared-file change, so log it in `MG6_COORDINATION.md`):**
  - In `StackedNumber`, speak the same text as the `aria-label` when a part is "?": `data-tts-say={n === "?" || d === "?" ? spokenFraction(n, d, w) : …}`. That gives "2 thirds equals blank over 6".
  - Better, to match Practice ("blank sixths", decision 2): make `spokenFraction` name the bottom number when only the top is "?".
  - This is additive and fixes every lab with a "?/d" Test prompt.
  - If the shared change waits, a lab-only stopgap is to build these three prompts with `Fr` nodes, as the Practice does.

**E2-39 · Major · Unit 5 teaches "More parts is more" and "More parts make smaller parts"**

- **Where:**
  - "More parts is more":
    - `units/ComparingFractions.tsx:109` (Check Q1 sign nudge, "Same size parts. More parts is more.");
    - `:368` (Practice "Same bottom number" sign hint, picture draws);
    - `:232` (Check Q4 praise, "Yes! More eighths is more.").
  - "More parts make smaller parts":
    - `:150` and `:291`;
    - `:517` and `:586` (Practice sign hints);
    - `diagrams/scenes5.tsx:103` (Watch "Same top number" caption).
- **The problem:**
  - Both are sign-step hints in the same unit, and Mixed practice puts them side by side.
  - "More parts" means the number of **blue** parts in one, and the number of **equal parts (cuts)** in the other. The student hears the same two words with opposite results and can't tell which slogan applies.
- **Breaks:** checklist "Switches" (a wrap-up must name which part it means); english-learners.md (one phrase for one idea).
- **Rewrite:** Name what is counted in the "same bottom number" lines, and keep "More parts make smaller parts" for cuts.
  - `:109` / `:368`: "The parts are the same size. More blue parts make a greater fraction."
  - `:232`: "Yes! More blue eighths make a greater fraction."
  - Optional: `:291`, `:517`, `:586` and `scenes5.tsx:103` could say "More equal parts make smaller parts."

### Minor

**E2-40 · Minor (lead call: fix) · "Which sign goes in the box?", but the voice says "blank"**

- **Where:**
  - `units/ComparingFractions.tsx:103` (Check Q1), `:157` (Check Q2), `:197` (Check Q3), `:336` (`signStep`: every Practice sign step);
  - `units/ComparingFractionsTest.tsx:24` (`signPick`: 7 Unit Test items, 3 Module Test items);
  - `_planning/Grade-3/FractionsFoundationsLab/vocabulary.md`, Unit 5 table ('the prompt says "the box"').
- **Spoken now:** "4 sixths **blank** 2 sixths. Which sign goes in the **box**?"
- **Rewrite:**
  - "Fr 4/6 ☐ Fr 2/6. Which sign goes in the blank?"
  - Prefix form: "On the same whole: Fr 1/3 ☐ Fr 1/2. Which sign goes in the blank?"
  - Vocabulary row: '☐ "the blank" (the voice says "blank"); "Which sign goes in the blank?"'.
  - The code comments at `ComparingFractions.tsx:327` and `ComparingFractionsTest.tsx:14` can follow (not student text).
- **Checked, no change needed:**
  - "Then pick the sign: Fr 1/2 ☐ Fr 1/8." (`:264`) doesn't name the box.
  - No other student line says "box". Every other ☐ / "?" prompt is already spoken "blank" through `Fr`.

**E2-41 · Minor · Watch "Same whole?" asks about a pictured piece, and the question isn't last**

- **Where:** `diagrams/scenes5.tsx:133` (the `ask` caption when there's no Sam line). It is spoken in the Watch tab "Same whole?" (`units/ComparingFractions.tsx:31`, `sameWholeFrames(4, 2, 100)`).
- **Text now:** "Which blue part is bigger? The wholes are not the same size."
- **The problem:**
  - This is the E1-01 trap in the model itself. In this picture, the blue fourth of the big bar **is** bigger than the blue half of the small bar.
  - The tab then says "On the same whole, 1 fourth is less than 1 half." So the Watch first asks the question whose literal answer is the wrong one.
  - The question also comes before the statement it depends on.
- **Rewrite:** "The wholes are not the same size. Which is bigger, 1 fourth or 1 half?" Build it from L / Rt: `The wholes are not the same size. Which is bigger, ${fw(1, L[1])} or ${fw(1, Rt[1])}?`.

**E2-42 · Minor · The Unit 1 Look here "Top number first" opens the Watch at the bottom-number frame (follow-on to E1-03)**

- **Where:** `units/WhatAFractionIs.tsx:34` (`LOOK.write.say`), used as a Watch spot at `:65` (`lookFrom: ex.four.at.bottom`). The frame there says "The bottom number tells the equal parts: 4.", then "The top number tells the blue parts: 3." (`diagrams/scenes1.tsx:123, 127`).
- **Text now:** "Look here. Top number first: the blue parts. Then the bottom number: the equal parts."
- **The problem:**
  - On the typing steps (Check Q1 step 3, Q4 step 2) this is right.
  - In the Watch, the voice says "top number first" while the picture shows the bottom number first.
  - R1-03 says the typing order and the Watch order must not be mixed in one line.
- **Rewrite:** "Look here. The bottom number tells the equal parts. The top number tells the blue parts. Type the top number first."
  - That is 3 short sentences, and it is true on both the Watch frame and the typing steps.

**E2-43 · Minor · Unit 3 Key Idea is 17 words**

- **Where:** `units/FractionsEqualToWholeNumbers.tsx:810`.
- **Text now:** "A fraction is a whole number when its parts fill whole bars, with no parts left over."
- **Breaks:** grade-3.md Limits (15); the grade-2 limit (12) for read-alone text.
- **Rewrite:** "A fraction is a whole number when it fills whole bars. No parts are left over." (9 + 5 words)

**E2-44 · Minor · Unit 3 Test: "No. Some parts are left over." is wrong for draws under 1**

- **Where:** `units/FractionsEqualToWholeNumbersTest.tsx:79` (`wholeOrNotQuestion`). It is used twice in the Unit Test and once in the Module Test.
- **The problem:** About 1 in 3 "No" draws are less than 1 (round 1 C1-20). An example is Fr 3/4 on one bar with 1 part white. Nothing is "left over" there: the bar is just not full. Practice already says it the right way ("No. The last bar is not full.", `units/FractionsEqualToWholeNumbers.tsx:742`).
- **Breaks:** checklist "Text vs. picture".
- **Rewrite:** "No. The last bar is not full." (the same as Practice).

**E2-45 · Minor · Unit 1 reverse words draw switches tense ("takes" … "did … take" … "took")**

- **Where:** `units/WhatAFractionIs.tsx:420` (story, "Ana takes Fr 6/8 of the paper strip."), `:430` ("How many parts did Ana take?"), `:441`, `:446` ("Ana took 6."), `:452`.
- **The problem:**
  - The story is in the present tense, and the questions and hints switch to the past.
  - The other words draw (`:470–502`) stays in the present ("What fraction … does Ana take?").
  - The script flags `did ${…}` patterns for this reason.
- **Breaks:** grade-3.md "simple tenses"; english-learners.md (one form per idea).
- **Rewrite (present tense throughout):**
  - "How many parts does Ana take?"
  - Hint: "8 parts make the whole paper strip. Ana takes 6."
  - Diagnose `:441`: "That is all the parts of the paper strip. How many does Ana take?"
  - Diagnose `:452`: "Ana takes 6. How many are left?" / "That is all the parts. Ana takes some."

**E2-46 · Minor · "How many more sixths are in one than in the other?" (equal words draws)**

- **Where:** `units/ComparingFractions.tsx:399`.
- **The problem:**
  - In a fraction lab where "1" is said "one" all the time ("one half"), the pronoun "one" can be heard as the number.
  - The sentence also changes shape only when the answer is 0, which flags the answer.
- **Rewrite:** Use the same frame as the other draws: `How many more ${many(d)} are in Fr a/d than in Fr b/d?`. For example, "How many more sixths are in Fr 3/6 than in Fr 3/6?" (answer 0). The show-me "Both are 3 sixths. 0 more." stays.

**E2-47 · Minor · Practice title "Make the marks and place"**

- **Where:** `units/FractionsOnANumberLine.tsx:443, 612` (the Practice title and the problem-type label; spoken by "Read the tab names").
- **The problem:** "place" with no object reads as the noun ("a place").
- **Rewrite:** "Make the marks, place a fraction". If the label must stay short: "Make marks, then place".

### Polish

- **E2-48:** E1-28's agreement pattern is back in two new lines.
  - Where: `units/FractionsEqualToWholeNumbers.tsx:559` ("That is the hops in 1 whole. Count from 0.") and `:773` ("That is the blue parts in the last bar. Count the white ones.").
  - Rewrite: "That counts the hops in 1 whole. Count from 0." / "That counts the blue parts in the last bar. Count the white ones."
- **E2-49:** "Count only the ones under 1 fourth." and "Count only the ones that cover 1 third." use "ones" as a pronoun, and the second adds a relative clause (grade-3 "not yet").
  - Where: `units/ComparingFractions.tsx:514, 574`.
  - Rewrite: `Count only the ${many(d2)} under 1 ${one(d1)}.` / `Count only the ${many(b)} under 1 ${one(a)}.`
- **E2-50:** Whole-number caption order. "It is a whole number." is said before the term is defined, and "It" could mean 4 fourths.
  - Where: `diagrams/scenes3.tsx:131–132`.
  - Rewrite, when `wholeWord` is on: "4 fourths = 1. 1 is a whole number." then "Whole numbers are 0, 1, 2, 3 and so on."
- **E2-51:** The Unit 4 Show me says "into 2" where the lab says "in half".
  - Where: `units/EquivalentFractions.tsx:421`. Text now: "Cut each of the 3 parts into 2. Now there are 6 parts."
  - Rewrite: `Cut each of the ${d} parts ${cutWord(k)}. Now there are ${D} parts.`
- **E2-52:** Unit 4 Key Idea "To check two fractions, lay the ends side by side." The hints teach "Look straight down from the end of the blue part. Do the ends match?"
  - Where: `units/EquivalentFractions.tsx:537`.
  - Rewrite: "To check two fractions, look at the blue ends. Do they match?"
- **E2-53:** The voice drops "…". "Count a whole at a time: 4, 8 …" is spoken "…4, 8" and stops, so the "keep going" is lost.
  - Where: `units/FractionsEqualToWholeNumbers.tsx:429`.
  - Rewrite: `Count a whole at a time: 4, 8, and keep going.`
- **E2-54:** The Land-on Show me says "Hop 8: 1, 2, …" with no unit.
  - Where: `units/FractionsEqualToWholeNumbers.tsx:539`.
  - Rewrite: `Hop ${fw(kd, d)}: ${nums(kd)}. You land on ${k}.`
- **E2-55:** "Type a top number that makes it true." is a relative clause.
  - Where: `units/ComparingFractions.tsx:222`.
  - Rewrite: "Type a top number to make it true."
- **E2-56:** Picture labels say "1 bars in fourths" when k = 1 (screen readers only).
  - Where: `units/FractionsEqualToWholeNumbers.tsx:448, 482, 483`.
  - Rewrite: `${k} ${k === 1 ? "bar" : "bars"} in …` (or drop the count, see Out of my lane).
- **E2-57:** The Unit 1 Key Idea uses "counts" and "the parts we take". The rest of the unit says "tells" and "the blue parts".
  - Where: `units/WhatAFractionIs.tsx:692`.
  - Rewrite: "The bottom number tells the equal parts in 1 whole. The top number tells the parts we count."

## 4. What's working well

- **The new text is at the right level.** Every Sam line is one short claim plus "Is Sam right?". "Count the blue parts in the first bar" uses the same frame in the caption, prompt and hint. "Put Fr 3/8 on the line. Tap its mark." and "Where does Fr 3/8 go? Tap the letter of its mark." are clear, and the voice reads them correctly.
- **"Land on a whole number"** reads cleanly:
  - "Hop Fr 6/3 from 0. Which whole number do you land on?"
  - "How many thirds from 0 to 3?"
  - The wrong-answer lines name the mistake: "That counts the hops. Which whole number is under the dot?"
- **The new miss lines are short and say what to do:**
  - "You have 4 spaces. More cuts will not make 6. Tap Start over."
  - "The bar has only 8 eighths. Type 8 or less."
  - "That is the second bar. Count the first bar."
- **Spoken forms check out** (with the real `speakableText`):
  - "4 sixths is greater than 2 sixths";
  - "4 minus 2 equals 2";
  - "one third blank one half";
  - "blank eighths";
  - "12 fourths equals what number" (fine: the answer is a number).
- **Length is still excellent.** Task text is at 0% over, with a median of 6 words.
- **No screen-position "top" or "bottom"** anywhere in student text, and **no slash fractions** on screen.

## 5. Out of my lane (for the curriculum checker)

- **The Test picture labels still give the answer to screen readers.** `round-1-fixes.md` §2 says they were fixed, but these still state the answer:
  - `units/FractionsEqualToWholeNumbersTest.tsx:25` (`2 bars in fourths, all blue` for "What whole number is the same as Fr 8/4?");
  - `:77` (`Bars in fourths, 7 blue`);
  - `:85` (`2 bars in …, ${d + r} blue`);
  - `:67` (`3 wholes, each cut into 2 parts`);
  - `units/EquivalentFractionsTest.tsx:86` (`A bar, 2 of 3 equal parts blue`);
  - `units/FractionsOnANumberLineTest.tsx:23` (`… in sixths, with a point`, which gives the bottom number).
- **Unit 3 "A whole number?" Yes draws with k = 1** draw 2 bars with the second one empty (`Math.max(k, 2)`). This is in `units/FractionsEqualToWholeNumbers.tsx:697` and `…Test.tsx:76`. "It fills whole bars" is then said next to a white bar.
- **Unit 5 Sam step 1 hint** "Eighths are smaller than halves." (`ComparingFractions.tsx:568`) more or less answers the Yes / No step that follows.
- **Unit 4 Now you try:** the grayed cut buttons give no reason (`diagrams/tools.tsx:162`). A tap does nothing.

## 6. Guideline gaps

- **`math-language-traps.md` §8** (source: MG6 Fractions Foundations round 2; all grades with read-aloud): "A typed unknown in a Test fraction ('?/6') is spoken from `StackedNumber`'s `data-tts-say`, not its aria-label. Run every '?/d' Test prompt through `speakableText` and listen for 'what number'."
- **`math-language-traps.md` §4 or `grade-3.md` "Watch for"** (source: MG6 FF Unit 5; grades 3–5, fraction labs): "When two rules use the same words with opposite results ('More parts is more' / 'More parts make smaller parts'), name what is counted: 'more blue parts' vs 'more equal parts'."
- **`checklist.md` → "How it sounds"** (source: lead call 2026-12-05, MG6 FF; all grades): "When a prompt shows ☐, the sentence calls it 'the blank', because the voice says 'blank'. Never 'the box'."

## 7. What I could not check

- **Real iOS / iPad speech.** I used `speakableText()` and `spokenFractions()` in Node, not a device. I assume "2nd" is said "second".
- **Generators were read, not brute-forced.** Grammar at the edge values was checked by reading the templates and by the fixer's brute-force numbers (`round-1-fixes.md` §4). The k = 1 case found E2-56.
- **No screenshots this round.** No Vite server was started and no ports were used.
- **Real students.**
