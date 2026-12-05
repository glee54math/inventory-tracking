# MG6 Fractions Foundations: round 1, English check (2026-12-05)

- **Lab:** MG6 Fractions Foundations (`MG6/MG6_FractionsFoundationsLab.tsx` + `MG6/FractionsFoundationsLab/`), round 0 build, not committed.
- **Grade assessed:** 3 (`grade-3.md`: 15-word sentences, up to 4-sentence problems, 1 new math word per screen, no passive, no relative clauses, no echo questions). Read-alone text was also checked against **grade 2** (`grade-2.md`: 12 words).
- **Read-aloud:** on (decision 1), so spoken text was checked against `mathSpeech.ts`.
- **Approved calls I treated as settled** (`decisions-2026-12-05.md`):
  - "top / bottom number" comes first;
  - numerator and denominator are named once, in the Unit 1 "Show 5 eighths" tab;
  - "equal parts", with one bridge line from "equal shares";
  - the voice says "3 fourths";
  - "left over" is kept on purpose (`round-0-build.md`, open problem 4).
- **Script:** `node scripts/english-check.cjs --grade 3 <shell> <lab folder> --all`: 510 strings, 94 flagged.
  - Task text: 0 of 138 over the limit. After-answer text: 0 of 26. Screen text: 2 of 35 (6%). Other: 0 of 311.
  - Flags: 72 "whole" homophone (kept by design, see E1-11), 15 possible "1 parts" plurals (3 are real, see E1-10), 8 "left over" (kept), 2 "Same or not?" (not a negative question, fine), 2 long (a button row and a Now-you-try screen, not real sentences), 1 "pair" homophone (E1-33).
- **Notation in this file:** "Fr 1/3" means a stacked fraction (`<Fr n={1} d={3} />`). Never write it as slash text on screen (memory rule "stacked fractions").

## 1. Verdict

**Not ready.** The sentences are short and clear: almost nothing is over the length limit, and the pictures carry the words well. But a few word choices make students who know the math get it wrong:

- **E1-01, Blocker.** "Sam says the blue third is bigger" is literally true of the pictured pieces, yet the answer key says No.
- **E1-02.** Units 4–5 use "top" and "bottom" for where things are on the screen, in the same lab that uses "top number" and "bottom number" for the fraction.
- **E1-03.** A Unit 1 Look here line tells the student to write the bottom number first, while the boxes ask for the top number first.
- **E1-04.** The voice reads every sign question as "4 sixths **what number** 2 sixths".

## 2. Scorecard

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | OK ("Cut a whole", E1-11) | n/a | Strong | Strong |
| Unit 1 What a Fraction Is | Strong (0%) | OK (passive, "1 are", E1-08/E1-10) | OK ("parts of size", "shaded" and "blue", E1-17/E1-23) | OK (garden/board pool, E1-18) | Weak (Look here order, E1-03) | Strong |
| Unit 2 Number Line | Strong (0%) | OK (echo question, "are from", E1-09/E1-26) | Strong | Strong | Strong | Strong |
| Unit 3 Whole Numbers | Strong (0%) | OK (echo questions, E1-09) | Weak ("whole number" never defined, E1-06; "3 parts of 1 whole", E1-12) | OK (giveaway, E1-14) | OK ("6 over 2", E1-13) | Strong |
| Unit 4 Equivalent | Strong (0%) | OK | Weak (top/bottom position, E1-02; twelfths/sixteenths in Now you try, E1-07) | Strong | OK | Strong |
| Unit 5 Comparing | Strong (6% screen) | OK | Weak (top/bottom position, E1-02) | Weak (Sam, E1-01; words-only "on top", E1-05) | Weak ("?" read "what number", E1-04; bare signs in goal, E1-21) | OK |
| Module Test | Strong (0%) | Strong | OK | Weak (inherits E1-01) | Weak (inherits E1-04) | Strong |

## 3. Findings

### Blocker

**E1-01 · Blocker · Unit 5 "Sam says…" (Check Q3, Practice "Sam says…", Unit Test Q8–Q9, Module Test Q24)**

- **Where:**
  - `units/ComparingFractions.tsx:62` (the claim for Check Q3), `:175` (the Check prompt), `:490` (the Practice claim), `:527`
  - `units/ComparingFractionsTest.tsx:84–86`
  - `diagrams/scenes5.tsx:115`
- **Text now:**
  - "Sam says the blue third is bigger. Is he right?" (answer **No**)
  - Practice and Test: "Sam says the blue half is bigger. … Is Sam right?" (answer **Yes**)
- **The problem:** The claim names a **pictured piece** ("the blue third"), not a fraction.
  - In the picture, the blue third of the big bar **is** bigger than the blue half of the small bar. That is how the trap is drawn.
  - So a student who reads the words literally and looks at the picture answers Yes, and the key says No.
  - In every "Sam is right" draw, the named piece (for example "the blue half" of the small bar) is **smaller** on screen, yet the key says Yes.
  - The right answer depends on an unstated rule: "bigger" means "bigger as a fraction of the same whole". 3.NF.3d says a comparison is valid only on the same whole, so a student who knows the math can argue either way.
- **Breaks:** traps §4 (comparison language), checklist "False distractors" and "Text vs. picture".
- **Rewrite:** Make Sam's claim about the **fractions**, and keep the picture as the trap.
  - Check Q3: "Sam says Fr 1/3 is bigger than Fr 1/2. Is he right?" (No)
  - Practice and Test: `Sam says Fr 1/${named} is ${bigger ? "bigger" : "smaller"} than Fr 1/${other}.`
  - Test: "The bars are not the same size. Sam says Fr 1/2 is smaller than Fr 1/4. Is Sam right?"
  - The Practice step "Is Sam right?" and the wrong-answer line "On the same whole it is the other way." stay as they are.

### Major

**E1-02 · Major · "top" and "bottom" used for screen position in a lab that uses "top number" and "bottom number" (Units 4 and 5; 41 lines)**

- **Where:**
  - `units/ComparingFractions.tsx:73, 79, 87, 93, 132, 366, 369, 380, 383`
  - `units/EquivalentFractions.tsx:25, 115, 116, 130, 145, 151, 165–167, 309, 315, 324, 415, 427, 430, 445, 446`
  - `units/EquivalentFractionsTest.tsx:74`
  - `diagrams/scenes4.tsx:93, 101, 122, 127, 131, 134`
  - `diagrams/scenes5.tsx:45, 48`
- **Examples:**
  - "How many sixths are blue **on top**?"
  - "How many sixths from 0 to **the bottom point**?"
  - "Count the small blue parts **on top**."
  - "Draw a line down from the end of **the top blue**."
- **The problem:** The Unit 5 Practice labels are "Same top number" and "Same bottom number", and the next question is "How many sixths are blue on top?". A student who has just learned that "top" means the numerator reads "on top" as "in the top number".
- **Breaks:** `math-language-traps.md` §1, row "top, bottom (grades 3–5)": "If a lab says top/bottom for numerator/denominator … never use top/bottom for a position on the screen in that lab."
- **Rewrite (the rule):** Name each bar or line by what it shows, or by "first" and "second". Never by top or bottom.
  - "How many sixths are blue in Fr 4/6?" or "How many sixths are blue in the first bar?"
  - "How many sixths from 0 to the point on the line in sixths?"
  - "Count the small blue parts in the bar of thirds."
  - "Look straight down from the end of the blue part in thirds."
  - The Watch captions in `scenes4` and `scenes5` change the same way: "Count the blue parts in the first bar." / "Hop 6 eighths on the line in eighths."

**E1-03 · Major · Unit 1 Look here contradicts the typing order**

- **Where:** `units/WhatAFractionIs.tsx:28` (`LOOK.write.say`). It is used on Check Q1 step 3 (`:135`) and Check Q4 step 2 (`:236`).
- **Text now:** "Look here. Write the bottom number first. Then the top number."
- **The problem:**
  - The step's own prompt says "Write the fraction that is blue. **Top number first.**" The boxes are typed top first (decision 14).
  - The Look here plays after a first miss. A student who follows it types the bottom number into the focused top box, and gets "You switched the numbers."
  - The line describes the Watch's order (it writes the bottom number, then the top) as an instruction for typing.
- **Breaks:** checklist "Mode-dependent lines" / "Text vs. picture"; builder rule that a Look here line points at the step it opens.
- **Rewrite:** "Look here. The bottom number tells the equal parts. The top number tells the blue parts."

**E1-04 · Major · Every sign question is spoken "… what number …"**

- **Where:**
  - `units/ComparingFractions.tsx:100, 153, 188` (Check), `:323` (`signStep`, all Practice sign steps)
  - `units/ComparingFractionsTest.tsx:19` (`signPick`, 7 Test items and 3 Module Test items)
- **Text now:** "Fr 4/6 ? Fr 2/6. Pick the sign."
- **Spoken now:** "4 sixths **what number** 2 sixths. Pick the sign." (`mathSpeech.ts`: a "?" after a space that is not followed by a letter is read as "what number".)
- **The problem:** The student hears a request for a number, but the answer is a sign.
- **Breaks:** traps §8: "'?' in the middle of a sentence…".
- **Rewrite:** "Fr 4/6 ☐ Fr 2/6. Which sign goes in the box?"
  - The voice says "blank" for ☐, which the user approved 2026-11-18.
  - The prefix form becomes: "On the same whole: Fr 1/3 ☐ Fr 1/2. Which sign goes in the box?"

**E1-05 · Major · Unit 5 words-only draws refer to a picture that is not there**

- **Where:** `units/ComparingFractions.tsx:345` (`words`), with the prompts at `:366` and `:380` and the hints at `:369` and `:383`. About 30% of "Same bottom number" draws.
- **Text now:**
  - Story: "Two bars, the same whole, in sixths. Compare Fr 3/6 and Fr 5/6."
  - Then: "How many sixths are blue **on top**?" and "How many sixths are blue **on the bottom**?"
  - The picture is hidden until help (`wordFirst`).
- **The problem:** With no picture, "on top" and "on the bottom" point at nothing. The student has to guess that "top" means the first fraction named, and it also clashes with E1-02.
- **Breaks:** checklist "Text vs. picture", "Picture on screen"; memory rule "Self-learning hints" (no-picture draws must be answerable from the words).
- **Rewrite (words draws):** "How many sixths are in Fr 3/6?" then "How many sixths are in Fr 5/6?". The hint becomes "Look at the top number." With E1-02 fixed, the picture draws can use the same words.

**E1-06 · Major · "whole number" is never taught, but answers depend on it (Unit 3)**

- **Where:**
  - `diagrams/scenes3.tsx:120, 123` (the only places it appears in the Watch: "It is a whole number." / "is not a whole number")
  - `units/FractionsEqualToWholeNumbers.tsx:115, 193, 431, 547, 620`
  - `units/FractionsEqualToWholeNumbersTest.tsx:22, 74`
- **The problem:**
  - "Is Fr 7/6 a whole number?" and "… the same as what whole number?" need the word.
  - Grade 2 and the MG5 vocabulary lists never teach "whole number". `grade-3.md` lists only "whole".
  - A grade-3 reader may hear "whole number" as "the number for a whole bar", or as "hole number" (traps §2).
  - It is shown only by example, never said.
- **Breaks:** checklist "Untaught words"; README idea 5 ("A math word is taught, not assumed").
- **Rewrite:** Add one Watch caption on the "4 fourths make 1 whole" step, after "4 fourths = 1.": "1 is a whole number. Whole numbers are 0, 1, 2, 3 and so on."
  - Also add to the Key Idea: "Whole numbers are 0, 1, 2, 3 and so on."
  - Then add "whole number" to the vocabulary list (E1-25).

**E1-07 · Major · Unit 4 "Now you try": "Cut each part in 3" and "in 4" make twelfths and sixteenths**

- **Where:** `diagrams/tools.tsx:136` (`many(parts)`) and `:148–151` (buttons 2, 3, 4); used by `units/EquivalentFractions.tsx:229` (`CutAgain n={3} d={4}`).
- **The problem:**
  - Cutting 3 fourths into 3 or 4 makes 12 or 16 parts. Neither is in this lab's word set (`NAME` has 2, 3, 4, 6, 8 only).
  - For a right answer, `many(12)` throws, so the student who types 9 gets **no feedback at all**. The error happens in a click handler, so the page stays up.
  - Had it worked, "9 twelfths" / "12 sixteenths" are words the lab never teaches, and 3.NF.3 stays within 2, 3, 4, 6 and 8.
- **Breaks:** checklist "Untaught words"; grade-3.md "Fraction words".
- **Rewrite:** Show only the cuts that keep the bottom number at 8 or less (for 3 fourths: "Cut each part in half"). Or use a fraction where 2 and 3 both work, such as Fr 1/2 → fourths and sixths.
  - Feedback: "Yes! 6 eighths. Same amount, more parts. They are equivalent."
  - Out of my lane too: the missing feedback is a code bug.

### Minor

**E1-08 · Minor · Passive "is cut into" in stories and prompts**

- **Where:**
  - `units/WhatAFractionIs.tsx:89` ("This bar is cut into equal parts. How many equal parts?"), `:349`, `:450`
  - `units/FractionsOnANumberLine.tsx:329` ("A line from 0 to 1 is cut into fourths.")
  - `units/FractionsEqualToWholeNumbers.tsx:404` ("2 bars are cut into thirds.")
  - `diagrams/tools.tsx:137` ("Each blue part is cut into 3.")
- **Breaks:** grade-3.md "Not yet: passive voice". MG5 Shapes round 1 already made the same change: "This circle has equal shares."
- **Rewrite:**
  - "This bar has equal parts. How many equal parts are there?"
  - "This circle has equal parts. 1 part is blue."
  - "This bar has 6 equal parts."
  - "Mia cut a line from 0 to 1 into fourths."
  - "You cut each blue part into 3."
- Reduced forms in the captions ("Here is a bar cut into equal parts.") can stay.

**E1-09 · Minor · Echo questions (the question word sits in the middle)**

- **Where:**
  - `units/FractionsEqualToWholeNumbers.tsx:115, 431`, `units/FractionsEqualToWholeNumbersTest.tsx:22`: "Fr 6/6 is the same as what whole number?"
  - `units/FractionsOnANumberLine.tsx:178`: "The middle mark is how many fourths?"
  - `units/EquivalentFractions.tsx:180`: "Cut each fourth in half. Fr 1/4 = how many eighths?"
- **Breaks:** english-learners.md "Echo questions".
- **Rewrite:**
  - "What whole number is the same as Fr 6/6?"
  - "How many fourths from 0 to the middle mark?" (this matches the other hop prompts)
  - "Cut each fourth in half. How many eighths make Fr 1/4?" (this matches Check Q2)

**E1-10 · Minor · Generated plural and agreement slips at 1**

- **Where and text:**
  - `units/WhatAFractionIs.tsx:535` (Practice "Show the fraction", the hint): "4 parts in all. **1 are** shaded." (n = 1 is drawn)
  - `units/FractionsEqualToWholeNumbers.tsx:593` (the wrap-up for "A whole number?"): "**1 more fourths make** 2 wholes." (when r = d − 1)
  - `diagrams/scenes3.tsx:135` (Show me): "**1 more fourths fill** the bar."
  - `units/FractionsOnANumberLineTest.tsx:74` (the Test result chip when Done is tapped before any cut): "**1 spaces**"
- **Breaks:** checklist "Generated plurals".
- **Rewrite:**
  - `${n} ${n === 1 ? "is" : "are"} shaded`
  - `${d - r} more ${d - r === 1 ? one(d) : many(d)} ${d - r === 1 ? "makes" : "make"} …`, and the same pattern for "fill"
  - `${s} ${s === 1 ? "space" : "spaces"}`

**E1-11 · Minor · Bare "a whole" / "the whole", heard as "a hole"**

- **Where:**
  - `MG6_FractionsFoundationsLab.tsx:95` (home): "Cut a whole into equal parts and name the fraction."
  - `units/WhatAFractionIs.tsx:614` (the Unit 1 goal): "Cut a whole into equal parts."
  - Bare "the whole": `units/WhatAFractionIs.tsx:176, 184, 187, 425, 622`; `units/EquivalentFractions.tsx:366`
- **The problem:** The look (`look-2026-12-05.md`, issue 9) committed to saying "whole" with its object, because of MG5 round 1. "Cut a whole…" opens the lab, with no picture next to it.
- **Breaks:** traps §2 (whole/hole).
- **Rewrite:**
  - Home and goal: "Cut 1 whole bar into equal parts." / "Cut a bar into equal parts and name the fraction."
  - The option: "how many equal parts make the whole circle"
  - The Key Idea: "…how many equal parts make 1 whole."
  - Unit 4: "How many equal parts make the whole bar now?"

**E1-12 · Minor · "3 parts of 1 whole" says the wrong thing**

- **Where:** `diagrams/scenes3.tsx:154` (the Watch "Write 3 as a fraction" and the Check Q4 show-it); `units/FractionsEqualToWholeNumbers.tsx:487` (Show me).
- **Text now:** "Each whole is 1 part. 3 parts of 1 whole: 3 is 3 over 1."
- **The problem:** "3 parts of 1 whole" reads as 3 pieces of a single whole, which is the opposite of what the picture shows.
- **Rewrite:** "Each whole is 1 part. Count the parts: 3. 3 is 3 over 1."

**E1-13 · Minor · "6 over 2" in text and voice, where the lab says "6 halves"**

- **Where:** `units/FractionsEqualToWholeNumbers.tsx:489` (explain: "3 = 6 over 2."); `diagrams/scenes3.tsx:168` ("6 halves make 3 wholes. 3 is 6 over 2 too.")
- **The problem:** Decision 2 has the voice say names ("6 halves"), and keeps "over" only for a bottom number of 1. These lines mix the two, and the second one says the same fraction two ways in one breath.
- **Rewrite:**
  - Explain: render `${w} = <Fr n={top} d={den} />.`, which the voice reads "3 equals 6 halves".
  - Caption: "6 halves make 3 wholes. 3 = 6 halves too."
  - Keep "3 over 1".

**E1-14 · Minor · The story gives away the first answer (Unit 3 "Write a whole number as a fraction")**

- **Where:** `units/FractionsEqualToWholeNumbers.tsx:463` (story) and `:471` (step 1).
- **Text now:** "Here are 3 wholes. …" then "How many wholes?"
- **Breaks:** checklist "Giveaways".
- **Rewrite:**
  - Picture draws: "Here are some whole bars. Each bar is 1 whole."
  - Words-only draws need the number, so drop step 1 there and start at "3 = ☐ over 2".

**E1-15 · Minor · "Leave no parts over."**

- **Where:** `units/FractionsEqualToWholeNumbers.tsx:281` (Unit 3 "Now you try").
- **The problem:** This is a squashed form of the idiom "left over". It is not English a grade-3 reader has met.
- **Rewrite:** "Now you try. Shade fourths to fill 2 whole bars. No parts left over."

**E1-16 · Minor · "Draw a line down…" where the student cannot draw; "the top blue" as a noun**

- **Where:** `units/EquivalentFractions.tsx:130, 165, 166, 324, 445`; `diagrams/scenes4.tsx:101`.
- **Text now:** "Draw a line down from the end of the top blue. Do the ends match?"
- **The problem:** It is a hint over a still picture, so there is nothing to draw with. "The top blue" is also missing its noun.
- **Rewrite:** "Look straight down from the end of the blue part. Do the ends match?"
  - Use E1-02's names for the bars.
  - The Watch captions can keep "Draw a line down", because the line draws itself there.

**E1-17 · Minor · "parts of size Fr 1/6" and "The blue is…"**

- **Where:**
  - `units/WhatAFractionIsTest.tsx:65` (a no-picture Test item: "How many parts of size Fr 1/6 make Fr 4/6?")
  - `units/WhatAFractionIs.tsx:435, 442, 474, 485`
- **The problem:**
  - "parts of size Fr 1/6" is a noun phrase taken from the standard. The Watch says it the grade-3 way: "Each part is 1 fourth."
  - `:474` "The blue is 3 parts of size…" is missing a noun.
- **Breaks:** grade-3.md "noun phrases more than 4 words".
- **Rewrite:**
  - Test: "Each part is Fr 1/6. How many parts make Fr 4/6?"
  - Practice `:474`: "Each blue part is Fr 1/d. Write the fraction that is blue. Top number first."
  - Wrap-ups: "3 parts. Each part is Fr 1/6. That makes Fr 3/6."

**E1-18 · Minor (one item needs the user's decision) · Story pool words (Unit 1 "Parts of the same size")**

- **Where:** `units/WhatAFractionIs.tsx:387` (`THINGS = ["bar", "ribbon", "garden", "sandwich", "board"]`).
- **The problems:**
  - "Kim cuts a **garden** into equal parts. … Kim takes 3 parts." You don't cut or take a garden.
  - "**board**" sounds like "bored".
- **Breaks:** traps §7 (setting); traps §2 rule "Always check … names in story pools … let the user decide".
- **Rewrite:** Swap "garden" for "rope" or "paper strip". **Needs the user's decision:** swap "board" (suggest "cracker" or "ribbon"), or keep it.

**E1-19 · Minor · The equivalent-answer hint always says "this bar"**

- **Where:** `units/WhatAFractionIs.tsx:335` (`equivalentHint`).
- **Text now:** "That is the same amount, but this bar has 8 equal parts."
- **The problem:** The same hint shows on circles ("Name 1 part", 40%) and on words-only stories (ribbon, sandwich…).
- **Rewrite:** Pass the thing's name in: `but this ${thing} has ${d} equal parts`. Or say it for every case: "That is the same amount, but use ${d} for the bottom number. There are ${d} equal parts."

**E1-20 · Minor · Wrong-answer messages state the other box's answer**

- **Where:**
  - `units/FractionsOnANumberLine.tsx:493`: "The bottom number tells the spaces in 1 whole: 3."
  - `units/FractionsEqualToWholeNumbers.tsx:104`: "The bottom number tells the equal parts: 6."
  - `units/FractionsEqualToWholeNumbers.tsx:367`: the same line in Practice.
- **Breaks:** checklist "Giveaways" (a wrong-answer message must not state any box's answer).
- **Rewrite:** "The bottom number tells the spaces in 1 whole. Count them." / "The bottom number tells the equal parts. Count them."

**E1-21 · Minor · Bare signs inside the Unit 5 goal**

- **Where:** `units/ComparingFractions.tsx:564`.
- **Text now:** "Compare two fractions of the same whole. Use >, = or <."
- **Spoken now:** "Use is greater than, equals, or is less than."
- **Breaks:** traps §8 "No bare signs inside a sentence".
- **Rewrite:** "Compare two fractions of the same whole. Pick greater than, equal to or less than."

**E1-22 · Minor · Unit 5 "Now you try" never shows which order the sign goes in**

- **Where:** `units/ComparingFractions.tsx:253`.
- **Text now:** "Compare Fr 1/3 and Fr 1/6. Lay one part on the other. Then pick the sign."
- **The problem:** No "Fr 1/3 ☐ Fr 1/6" is written, so the sign's direction depends on an order the student has to guess.
- **Rewrite:** "Now you try. Lay one part on the other. Then pick the sign: Fr 1/3 ☐ Fr 1/6."

**E1-23 · Minor · "shaded" and "blue" for the same idea in Unit 1**

- **Where:** `units/WhatAFractionIs.tsx:268, 513, 516, 519, 535, 546` ("shade", "shaded") next to "blue" everywhere else.
- **Breaks:** english-learners.md "Several words for one idea in the same unit".
- **Rewrite:**
  - Keep "shade" as the action, and teach it once: "Now you try. Show Fr 2/3. Pick the equal parts. Tap parts to shade them blue."
  - Then count "blue" parts: "How many parts are white? 4 parts in all. 1 is blue."

**E1-24 · Minor · Unit 3 words-only story says "cut into thirds" twice**

- **Where:** `units/FractionsEqualToWholeNumbers.tsx:404`.
- **Text now:** "2 bars are cut into thirds. All the parts are blue. Each bar is 1 whole, cut into thirds."
- **Rewrite:** "There are 2 bars. Each bar is 1 whole, cut into thirds. All the parts are blue."

**E1-25 · Minor · No vocabulary list**

- **Where:** `_planning/Grade-3/FractionsFoundationsLab/vocabulary.md` is missing (`round-0-build.md`, open problem 3).
- **The problem:** MG7 Quadrilaterals and MG9 Intro to Fractions list this lab in `LAB_NEEDS`, so their checks have nothing to read.
- **Rewrite:** Write the list. Include: fraction; equal parts (from "equal shares"); top number / bottom number; numerator and denominator (said once); 1 whole, whole bars; whole number (E1-06); number line, mark, space, hop, point, past 1; left over; equivalent, same amount, same point; cover, lay one part on the other; the same whole; greater than / less than / equal to and the open side; the fraction names halves through eighths (no fifths, sevenths or twelfths).

### Polish

- **E1-26:** "How many equal spaces are from 0 to 1?" is missing "there".
  - Where: `units/FractionsOnANumberLine.tsx:85, 135, 309`; `units/FractionsOnANumberLineTest.tsx:26`.
  - Rewrite: "How many equal spaces are there from 0 to 1?"
- **E1-27:** "What does the 8 tell?" and the Look here "What does the bottom number tell?" need an object.
  - Where: `units/WhatAFractionIs.tsx:172, 30`.
  - Rewrite: "What does the 8 tell you?"
- **E1-28:** Number-as-noun lines don't agree.
  - Text now: "5 is the marks.", "8 is the parts.", "2 is the wholes.", "That is the parts."
  - Where: `units/FractionsOnANumberLine.tsx:172`; `units/FractionsEqualToWholeNumbers.tsx:162, 381, 440, 569`.
  - Rewrite: "That counts the marks." / "That counts the parts." / "2 counts the wholes."
- **E1-29:** "…is 4 sixths, not 3." and "not 5" leave out the unit.
  - Where: `units/EquivalentFractions.tsx:131, 327`.
  - Rewrite: "not 3 sixths" / `not ${fw(m, D)}`.
- **E1-30:** "in 3" for "into 3".
  - Text now: "Cut each space in 3", "Cut each part in 3", "Cut each space in 3 equal spaces".
  - Where: `diagrams/tools.tsx:110, 150`; `diagrams/scenes2.tsx:123`; `units/FractionsOnANumberLine.tsx:419–420`.
  - Rewrite: "Cut each space into 3". Keep "in half".
- **E1-31:** The Unit 2 Key Idea "Cut 0 to 1 into equal spaces." has no noun.
  - Where: `units/FractionsOnANumberLine.tsx:537`.
  - Rewrite: "Cut the line from 0 to 1 into equal spaces."
- **E1-32:** "Yes!" right before a "No" answer can sound like it contradicts the tap.
  - Text now: "Yes! Sam is not right.", "Yes! The parts are not equal.", "Yes! They are not equivalent."
  - Where: `units/ComparingFractions.tsx:182`; `units/WhatAFractionIs.tsx:160`; `units/EquivalentFractions.tsx:133`; `units/FractionsEqualToWholeNumbers.tsx:202`.
  - Rewrite: "Right. Sam is wrong. …" (only if the shared praise convention allows it).
- **E1-33:** The "New pair" button sounds like "new pear".
  - Where: `units/ComparingFractions.tsx:274`.
  - Rewrite: "Two new fractions".
- **E1-34:** "Yes! Fr 4/6 is blue: 4 sixths." is spoken "4 sixths is blue: 4 sixths", a word-for-word repeat.
  - Where: `units/WhatAFractionIs.tsx:132`.
  - Rewrite: "Yes! Fr 4/6 is blue."
- **E1-35:** The Test "Show Fr 3/8. Pick the equal parts. Then shade." needs an object.
  - Where: `units/WhatAFractionIsTest.tsx:99`.
  - Rewrite: "Then shade the parts."
- **E1-36:** The eighths Show me "Then cut each space in half again, and again." is hard to follow.
  - Where: `units/FractionsOnANumberLine.tsx:420`.
  - Rewrite: "Cut it in half. Cut each space in half. Then do it again."
- **E1-37:** "The open side faces the bigger one." MG5 Place Value taught "The open side faces the greater number."
  - Where: `units/ComparingFractions.tsx:107, 159, 195, 391, 459`.
  - Rewrite: "The open side faces the greater fraction."

### Rule ideas (each tagged with its source lab and the grades it applies to)

- **R1-01 (source: MG6 Fractions Foundations; grades 3–5, every fraction lab):** "When a lab says top number and bottom number, bars and lines are named by what they show ('the bar in thirds', 'the first bar'), never 'on top' or 'the bottom point'." The trap is already in traps §1, but `math-lab-builder.md` doesn't list it, and the build missed it 41 times.
- **R1-02 (source: MG6 FF Unit 5; 3.NF.3d and MG9; grades 3–4):** "A 'Sam says…' claim about pictures of different wholes names the fractions ('Sam says 1/3 is bigger than 1/2'), never a pictured piece ('the blue third')."
- **R1-03 (source: MG6 FF Unit 1; all grades):** "A Look here line about writing or typing gives the same order as the step's prompt. The Watch's drawing order is not an instruction for typing."
- **R1-04 (source: MG6 FF Unit 3; grade 3):** "Say 'Whole numbers are 0, 1, 2, 3 and so on.' once before asking whether a fraction is a whole number."

## 4. What's working well

- **Sentence length is excellent.** Task text is at 0% over, with a median of 6 words. Almost every line meets even the grade-2 limit.
- **One sentence pattern per idea, used every time.** For example: "How many ___ from 0 to the point?", "Write the fraction. Top number first.", "Count the spaces, not the marks.", "More parts make smaller parts."
- **Bridge words work.** "Equal shares are equal parts." carries over from MG5, and numerator and denominator are each said once, on their own step.
- **"Fourths" only, never "quarters",** so there is no clash with the coin.
- **No grade-4 words.** "Multiple", "divides evenly" and "remainder" are gone. There are no grade references, and no keyword teaching.
- **The voice reads fractions as names** ("3 fourths"), boxes as "blank eighths", and "over 1" where the bottom number is 1.
- **Wrong-answer lines name the mistake,** for example "That counts the marks…" and "You switched the numbers."
- **Every fraction on screen is stacked,** including those in generated Test strings, through MathText.

## 5. Out of my lane (for the curriculum checker)

- **E1-07:** The Unit 4 "Now you try" gives no feedback after a right answer for "in 3" or "in 4" cuts (`many(12)` throws in the click handler).
- **E1-01:** The Sam pictures make the "right" claim look false every time. Check that the Watch tab teaches what the Yes answers need.
- **Screen-reader labels in Tests give the answer.** Examples: "A bar in 6 equal parts, 4 blue" (`units/WhatAFractionIsTest.tsx:44, 86`); "Bars in fourths, 7 blue" (`units/FractionsEqualToWholeNumbersTest.tsx:74, 82`); `units/FractionsOnANumberLine.tsx:331` ("in fourths"). The read-aloud voice doesn't read these labels; screen readers do.
- **Unit 1 Practice hint** "3 parts, each 1 fourth. That is 3 fourths." (`units/WhatAFractionIs.tsx:434`) states the answer on the first hint.
- **Check Q4 of Unit 5** accepts any top number from 4 to 99, but the show-it says "4, 5, 6, 7 or 8".

## 6. Guideline gaps

- **`math-lab-builder.md` → "Audience and language":** add R1-01 word for word. The trap file has it, but the builder doesn't read that table at build time.
- **`grade-3.md` → "Math words", "New in 3rd":** add "whole number (say once: 0, 1, 2, 3 and so on; MG6 Fractions Foundations, 2026-12-05)".
- **`math-language-traps.md` §4:** add R1-02 as an example under comparison language for fractions.
- **`checklist.md` → "Look-here lines":** add R1-03.

## 7. What I could not check

- **Real iOS / iPad speech.** Spoken forms are worked out from `mathSpeech.ts` and `ff.tsx` (`sayFr`), not heard.
- **The generators were not run.** Grammar at extreme values (n = 1, r = d − 1, the Test Done-with-no-cut chip) was checked by reading the templates. The builder's brute-force run covered render errors and slash text, not grammar.
- **No screenshots were taken this round.** I relied on the builder's `b0-*` shots and on the code.
- **Real students.**
