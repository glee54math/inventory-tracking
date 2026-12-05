# MG6 Fractions Foundations: round 3 (last round), English check (2026-12-05)

- **Lab:** MG6 Fractions Foundations (`MG6/MG6_FractionsFoundationsLab.tsx` + `MG6/FractionsFoundationsLab/`), after the round 2 fixes (`round-2-fixes.md`) and the lead's shared reader change. Not committed.
- **Grade assessed:** 3 (`grade-3.md`: 15-word sentences, no passive, no relative clauses). Read-alone text was also checked against **grade 2** (12 words).
- **Read-aloud:** on (decision 1). Spoken text was checked with the real `speakableText()` and `tokenizeForSpeech(text, { glued })` (`shared/tts/mathSpeech.ts`) and the real `spokenFraction()` (`shared/components/MathText.tsx`), bundled with esbuild in the scratchpad. The new `glued` logic in `shared/tts/reading.ts` `visit()` was read line by line.
- **Settled calls not re-opened:** "blank" not "box" (lead call), Sam names fractions, "top / bottom number" first, the voice says "3 fourths", "left over" kept, "= ?" read "equals what number" at the end of a question (accepted in round 2).
- **Script:** `node scripts/english-check.cjs --grade 3 <shell> <lab folder> --all`: 615 strings, 107 flagged.
  - Task text 0 of 169 over the limit; after-answer 0 of 27; screen 1 of 34 (the `tools.tsx:102` button row, not a sentence); other 0 of 385. Median longest sentence: 6 words.
  - The flags are the same accepted set as round 2: 93 "whole" (always "1 whole", "whole bar(s)", "whole number", "the same whole"), 6 "left over", 7 possible plurals (each checked: none can be drawn with 1), 2 "in all", 2 "Same or not?" (a title). Nothing new.
- **No screenshots** this round; no Vite server started.

## 0. Status of round 2's English findings

| ID | Sev. | Status | Notes |
|---|---|---|---|
| E2-38 "?/6" read "what number 6" | Major | **Fixed** (lead) | Checked with the real `spokenFraction`: "?/6" → "blank sixths", "?/8" → "blank eighths", "?/2" → "blank halves", "?/1" → "blank over 1". `MathText`'s `FRAC_RE` catches "?/d" in Test strings, so "2/4 = ?/8. What is the top number?" is spoken "2 fourths equals blank eighths. What is the top number?". |
| E2-39 two "more parts" slogans | Major | **Fixed** | "The parts are the same size. More blue parts make a greater fraction." (`ComparingFractions.tsx:117`, `:376`); "Yes! More blue sixths make a greater fraction." (`:240`); every cut line says "More equal parts make smaller parts." (`:158`, `:299`, `:522`, `:593`, `scenes5.tsx:103`) and "Fewer equal parts make bigger parts." (`scenes5.tsx:104`). A grep finds no "More parts is more". One small gap: the Watch never says the "blue parts" line (E3-62, Polish). |
| E2-40 "box" → "blank" | Minor | **Fixed** | `ComparingFractions.tsx:111, 165, 205, 344`; `ComparingFractionsTest.tsx:25`; `vocabulary.md:62`. Spoken "4 sixths blank 2 sixths. Which sign goes in the blank?". No student line says "box". |
| E2-41 Watch asks about a pictured piece | Minor | **Fixed** | `scenes5.tsx:136`: "The wholes are not the same size. Which is bigger, 1 fourth or 1 half?" |
| E2-42 Look here order | Minor | **Fixed** | `WhatAFractionIs.tsx:33`. True on the Watch frame and on the typing steps. |
| E2-43 Unit 3 Key Idea 17 words | Minor | **Fixed** | 9 + 5 words (`FractionsEqualToWholeNumbers.tsx:809`). |
| E2-44 "left over" on draws under 1 | Minor | **Fixed, but caused a new problem** | The line is now "No. The last bar is not full." The round 2 C2-04 change adds Yes draws whose last bar is empty, so the same words are true of some Yes pictures (E3-58). |
| E2-45 tense switch | Minor | **Fixed** | Present tense throughout (`WhatAFractionIs.tsx:435–457`). |
| E2-46 "in one than in the other" | Minor | **Fixed** | `ComparingFractions.tsx:408`. |
| E2-47 "Make the marks and place" | Minor | **Fixed** | "Make the marks, then place it" (`FractionsOnANumberLine.tsx:452`, `vocabulary.md`). |
| E2-48 to E2-57 | Polish | **Fixed** (10 items) | Each line read in the code: `FractionsEqualToWholeNumbers.tsx:430, 449, 483–484, 542, 562, 773`; `ComparingFractions.tsx:230, 519, 581`; `scenes3.tsx:132–133`; `EquivalentFractions.tsx:443, 559`; `WhatAFractionIs.tsx:700`. |
| Out-of-lane notes (Test labels, k = 1 empty bar, Sam step 1 hint) | n/a | **Fixed** | No Test label states an answer. Sam hint: "Make the wholes the same size. Lay eighths on 1 half. Count them." |

**Totals:** 19 Fixed, 1 Fixed but caused a new problem (E2-44 → E3-58), 0 Not fixed.

## 1. Verdict

**Ready: no Blockers and no Majors.** Both round 2 Majors are fixed. The voice no longer says "what number" inside a fraction or after a colored word. Unit 5 now says "more blue parts" and "more equal parts" one way each.

Two Minors are left, both from round 2 changes:
- **E3-58:** "No. The last bar is not full." is now also true of some Yes pictures (an empty third bar).
- **E3-59:** "Cut the line in half 3 times." can be read as 3 cuts (4 spaces).

Neither stops a student who knows the math. The rest is Polish.

## 2. Scorecard

| Part | Length (% over) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| Unit 1 What a Fraction Is | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Unit 2 Number Line | Strong (0%) | Strong | Strong | OK (Check Q3 "in half 3 times", E3-59) | Strong | Strong |
| Unit 3 Whole Numbers | Strong (0%) | Strong | Strong | OK ("the last bar" with an empty bar, E3-58) | Strong ("= ?" form accepted) | Strong |
| Unit 4 Equivalent | Strong (0%) | Strong | Strong | Strong | Strong ("blank eighths") | Strong |
| Unit 5 Comparing | Strong (0%) | Strong | Strong (one phrase per idea) | Strong | Strong | Strong |
| Module Test | Strong (0%) | Strong | Strong | OK (inherits E3-58 in 1 slot) | Strong | Strong |

## 3. Findings

New IDs continue after round 2 (E3-58 onward).

### Minor

**E3-58 · Minor · Unit 3 "A whole number?": "The last bar is not full." also fits some Yes pictures**

- **Where:**
  - `units/FractionsEqualToWholeNumbers.tsx:740` (No Show me) and `:742` (No explain);
  - `units/FractionsEqualToWholeNumbersTest.tsx:81` (Unit 3 Test, 2 items; Module Test, 1 slot);
  - the draw: `diagrams/scenes3.tsx:243–247` (`wholeOrNotDraw`). A Yes with k = 2 shows **3 bars, the last one empty**, in half of those draws (round 2 C2-04).
- **Text now:** "No. The last bar is not full."
- **The problem:**
  - On No draws, the student learns a short rule: "The last bar is not full, so No."
  - On a Yes draw such as 8 fourths on 3 bars, the last bar is empty. It is "not full" too, yet the answer is Yes.
  - The words tell the student to look at the wrong bar. A student who leans on the explanation's words gets the Yes item wrong.
- **Breaks:** checklist "Text vs. picture"; traps (a phrase that is true of the opposite case).
- **Rewrite:** name the bar that is part blue. In every No draw, exactly one bar is part blue, and it is always the last blue one.
  - No Show me and explain: "No. One bar is only part blue."
  - Yes explain (no change needed): "Yes. It fills whole bars."
  - The Practice step "How many more sixths fill the last bar?" (`:764`) and the Test (`…Test.tsx:89`) are fine: they are only asked on No draws, where the part-blue bar is the last one.

**E3-59 · Minor · Unit 2 Check Q3: "Cut the line in half 3 times." (new in round 2, C2-13)**

- **Where:** `units/FractionsOnANumberLine.tsx:177` (prompt) and `:181` (showText "Cut it in half 3 times. 8 equal spaces.").
- **The problem:**
  - "Cut the line in half" three times can be read as 3 cuts. That gives 4 spaces, or the student adds 2 + 2 + 2 = 6.
  - The answer, 8, needs "cut **each space** in half" each time. That is what the tool button says ("Cut each space in half", `diagrams/tools.tsx:102`).
  - The nudge ("Cut in half: 2 spaces. Again: 4 spaces. Again: how many?") rescues the student only after a miss.
- **Breaks:** traps (one action, two readings); checklist "Text vs. picture" (the tool's words differ).
- **Rewrite** (keeps the tool's words; 9 words):
  - Prompt: "Cut each space in half, 3 times. How many equal spaces?"
  - showText: "Cut each space in half, 3 times: 2, 4, 8. 8 equal spaces."
  - The nudge and the "9 counts the marks" line stay.

### Polish

- **E3-60:** Check Q4's "2" reason doesn't say what it is equal to, and "Go higher" is an idiom.
  - Where: `units/ComparingFractions.tsx:63`.
  - Text now: "2 sixths is equal, not greater. Go higher."
  - Rewrite: "2 sixths = 2 sixths. Type a bigger top number."
- **E3-61:** The Check Q4 show-it opens with "Which fractions are more?" More than what?
  - Where: `diagrams/scenes5.tsx:135`.
  - Rewrite: `${cap(fw(n, d))} is blue. Which fractions are more than ${fw(n, d)}?` ("2 sixths is blue. Which fractions are more than 2 sixths?", 11 words).
- **E3-62:** "More blue parts make a greater fraction" is in the hints, the Check Q1 nudge and the Q4 praise, but the Watch never says it. The "Same bottom number" sign caption stops at "The parts are the same size."
  - `vocabulary.md:64` says it is taught in "Watch captions", so the list is also out of date.
  - Where: `diagrams/scenes5.tsx:62` (the `sign` snap in `sameBottomFrames`).
  - Rewrite: `The parts are the same size. More blue parts make a greater fraction. ${cap(fw(a, d))} ${signWord[s]} ${fw(b, d)}.` For the Watch's 3 and 5 eighths, that is "…3 eighths is less than 5 eighths." The equal case (a = b) keeps today's line.
- **E3-63:** This is a note for the lead about the shared reader. Nothing changes in the lab, but **keep `QM`**.
  - The new `glued` check (`shared/tts/reading.ts:116–117`) sets `b.tail` only from text nodes. An element read through `data-tts-say`, such as a stacked fraction `Fr` / `StackedNumber`, does not update `tail`.
  - So in "Is <Fr/> the same amount as <Fr/>?", the "?" still sees the text before the fraction (" as ", which ends in a space). It is read as "**what number**".
  - Checked with `tokenizeForSpeech`:
    - glued true: "?" → "?", "? Count the parts." → "? Count the parts.", "?." → "?.";
    - glued false: "?" → "what number".
  - In this lab, 9 questions end in a fraction plus `{QM}` and depend on the word joiner:
    - `ComparingFractions.tsx:408`;
    - `EquivalentFractions.tsx:97, 122, 173, 194, 375, 516`;
    - `FractionsEqualToWholeNumbers.tsx:125, 427`.
  - `round-2-fixes.md` §6 says "Then `QM` can go". It can't yet: removing it brings "what number" back on those 9 lines.
  - Shared fix, additive: in `visit()`'s `data-tts-say` branch (and the input branch), set `b.tail = say` (or any non-space text) before `return`. Other labs with "<StackedNumber/>?" have the same gap.

## 4. What's working well

- **All the new text is short and plain, and it reads right aloud** (real `speakableText` / `spokenFraction` output):
  - "The parts are the same size. More blue parts make a greater fraction."
  - "1 eighth covers only part of 1 fourth. More equal parts make smaller parts."
  - "4 sixths blank 2 sixths. Which sign goes in the blank?"
  - "2 sixths is less than blank sixths. Type a top number to make it true."
  - "The bar has only 6 sixths. Type 6 or less." / "Any top number more than 2 works: 3, 4, 5 or 6."
  - "The wholes are not the same size. Which is bigger, 1 fourth or 1 half?"
- **Land on a whole number** reads cleanly. Every line holds when the line runs 2 wholes past k:
  - "A number line in thirds, from 0 to 4."
  - "3 thirds make 1 whole. Count a whole at a time."
  - "Hop 6 thirds from 0: 1, 2, 3, 4, 5, 6."
  - "You land on 2. 6 thirds and 2 are the same point."
  - "Keep hopping to 3: 7, 8, 9."
  - Show me: "Hop 6 halves: 1, 2, 3, 4, 5, 6. You land on 3."
- **The miss rings** carry their own words ("1 whole", "2 wholes"). The step they help with ("8/4 = ?", hint "How many full bars?") now asks on the counted bars without them, so the words don't give the answer away.
- **The new Yes pairs** ("Two bars, the same whole: 1 half and 3 sixths." / "Are 2 fourths and 3 sixths equivalent?" / "1 half = 3 sixths. Same amount, more parts.") use the same frame as every other "Same or not?" draw.
- **The reader fix works:** a "?" right after a colored word is now punctuation, even without `QM`.
- **Length:** 0% of task and after-answer text is over the limit. The median longest sentence is 6 words.

## 5. Out of my lane (for the curriculum checker)

- **Unit 4 "Same or not?" cross Yes pairs:** step 1 asks "Cut each fourth in half. How many eighths make 2 fourths?", but the second bar is in sixths (`EquivalentFractions.tsx:375`, CROSS_YES). The cut step doesn't help the decision that follows; the ends must be compared by eye. It was the same for the cross No pairs before. Worth one look: is the cut step useful there, or should cross draws skip it?
- **Unit 3 "A whole number?" Yes draws with an empty third bar** (E3-58): besides the wording, decide whether an empty bar belongs in a "fills whole bars" picture at all.

## 6. Guideline gaps

- **`math-language-traps.md` §8** (source: MG6 Fractions Foundations round 3; all grades with read-aloud): "A '?' that ends a question right after a stacked fraction is still read 'what number' unless the reader knows the fraction came just before. Until the shared reader fix lands, end those questions with the lab's word-joiner '?'. Check them with `tokenizeForSpeech(text, { glued })`."
- **`checklist.md` → "Text vs. picture"** (source: MG6 FF round 3 E3-58; all grades): "A wrong-answer reason must not also be true of a right-answer picture in the same problem kind. Read each No reason against a Yes draw."

## 7. What I could not check

- **Real iOS / iPad speech.** I used the real tokenizer in Node, not a device. The `glued` path in `visit()` was read, not run in a browser.
- **Generators were read, not brute-forced** this round. The fixer's round 2 numbers stand (0 "1 bars"-type slips, 0 "in the box").
- **Real students.**
