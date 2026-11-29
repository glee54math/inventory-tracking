# MG1 Units 4–6: English check, cycle "u456", round 2 (re-review)

- **Lab:** MG1 Addition & Subtraction Within 20 (`AdditionAndSubtractionWithin20Lab`)
- **Scope:** Units 4 (Put Together and Compare Stories), 5 (Fast Facts to 20) and 6 (Equal Sign and Number Sentences). I checked every word a student sees or hears: Explore captions, tags, buttons, read-aloud lines, spoken labels, the CFU (including the new Unit 5 Q5), Practice and the Unit Test. Units 1–3, the shell and the Module Test are out of scope. The Module Test only had an import renamed.
- **Date:** 2026-11-26 · **Reviewer:** math-lab-english-checker (run as a general-purpose agent)
- **Grade assessed:** 1st, in the K–1 band: first-time 1st graders and behind 2nd graders, alone on an iPad, audio-first. Text a student must read alone was checked against the grade-K limits.
- **Inputs:** `u456-round-1-merged.md` (27 Fix items; the "Decided while away" items stand), `u456-round-1-fixes.md`, my `u456-round-1-english.md`, `u456-round-0-build.md`, and `vocabulary.md`.
- **Assumptions:** the animated captions (`sayStyle`, `aria-hidden`) are never spoken. A non-reader sees them as numerals in a picture, and a reader reads them. `=` is spoken "equals" and ☐ "blank" (`mathSpeech.ts`). Those are earlier cycle decisions and I did not re-report them.

## 0. Status of round-1 English items (and curriculum fixes that changed wording)

| ID | Round-1 problem | Status | Notes |
|---|---|---|---|
| E1-01 | "Line them up" over rows that are already lined up | **Fixed** | No "line them up" is left. The caption, CFU nudge and why lines, `LOOK.diff`, header, hints and Key Idea all say "match them up". |
| E1-02 (+ C1-05) | The compare count ended on the bigger row's number | **Fixed, but caused a new problem** | The solved captions now start with the count of the numbered extras ("5 extras. The gap is 5."). At a gap of 1 the new text says "1 extras", and one of those lines is spoken (E2-01). The Unit 6 box caption is "Count them: 1, 2 …" and then "4 in the box. Same! Both are 9." |
| E1-03 | CFU Q1 Show-it sentence in the wrong order | **Fixed** | "Watch: start at 5. Count on 4: 6, 7, 8, 9." matches the picture: the 5 drops in, then 6, 7, 8, 9. |
| E1-04 | Test both-parts story was 5 sentences long | **Fixed** | "Leo has 9 rocks. 3 are big. The rest are small. How many are small?" / "Now 5 are big. How many are small?" These are the CFU Q2/Q3 wording, with their own name pool. |
| E1-05 | "The bigger number" was said on ties | **Fixed** | Unit 5 now says "Start at 5. Count on 5." Unit 4's whole line now says "Start at one part. Count on." The carousel half of this item went away with C1-13. |
| E1-06 | "Know the total and one part?" | **Fixed** | Now "Part missing? Start with the total. Take away the part." |
| E1-07 | "in all" and "total" for the same number | **Fixed** | The line is now the action line from C1-06. The picture's own caption says "The total is 13." |
| E1-08 | "Add any two first" | **Fixed** | Now "No two make 10. Add the first two. Then add the last one." The make-10 branch of the same line has a new mismatch (E2-04). |
| E1-09 | Tag "Start at 8" on a box that counts up to 12 | **Fixed** | The tag is now "Start". |
| E1-10 | "then add what is left"; hidden strips were read aloud | **Fixed** | Now "Past 10? Make a ten first. Then add the rest." The strips container is `aria-hidden` and no longer a read-aloud part. Unit 2 is unaffected, because it passes no strips. |
| E1-11 (+ C1-04) | Test Q1 "What does = mean?" | **Fixed** | `sameBothSidesPictureQuestion`: "Which one is the same on both sides?" with three picture buttons, spoken "7 is the same as 9" and so on. n is 3–15 and never 6, and the answer's position is random. The hint "Count both sides. Are they the same?" does not name the answer. |
| E1-12 | "This side / That side" vs "first side / other side" | **Fixed** | The tags are "First side" / "Other side". The captions say "First side: start at 6." and "Is the first side the same as the other side?". The CFU lines say "6 on one side. 6 on the other side." |
| E1-13 (+ C1-16) | ≠ said three different ways | **Fixed** | The read-aloud line that said "does not equal" is gone. `SAY_SIGN` says "is not the same as", and the silent caption says "Not the same. 9 is not 7." The merged list's read-aloud sentence was not added, but nothing in Units 4–6 says "does not equal" any more, which was the point. I accept it. |
| E1-14 | vocabulary.md contradicted itself | **Fixed** | The rows match the code: "match them up", "first side / other side", ≠ "is not the same as", and the line refs are refreshed. Small gaps remain (E2-09). |
| C1-06 | The read-aloud stated the result while the picture showed "?" | **Fixed** | Every always-on line now gives the action, and every Look-here key line is true at every control value. I checked ties, 0 and the maximums. |
| C1-01 / C1-03 / C1-07 / C1-10 / C1-12 / C1-15 (new text) | — | Checked below | New findings: E2-01, E2-02 and E2-03 (Unit 5 Q5), E2-05 (C1-12), E2-06 (C1-15), E2-07 (C1-02's "keep the ten"). |

Summary: of 14 round-1 English items, **13 Fixed** and **1 Fixed, but caused a new problem** (E1-02 → E2-01). None is Not fixed.

## 1. Verdict

**The English is ready.** There are no Blockers and no Majors. The round-1 fixes landed cleanly, and the new text is short, present tense and uses words the lab teaches. The script finds nothing real: 0 of 148 task strings are over the limit, and the median longest sentence is 5 words. The five Minors are small slips in the new generated text:
- "1 extras" at a gap of 1 (E2-01).
- A "fewer" Show me that is spoken as "Start at 5. Count on to 12" and drawn under a "How many more?" tag (E2-02).
- Unit 5 Q5's retry lines say "Don't add" right before "Count on" (E2-03).
- "Then add the last one" when the leftover number sits in the middle (E2-04).
- "12 = 13 is false.", which is spoken "12 equals 13 is false" (E2-05).

## 2. Scorecard

| | Length (% over limit) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Unit 4 Put Together / Compare | Strong (0%) | OK ("1 extras", E2-01) | Strong | OK (the "fewer" help sounds like "more", E2-02) | Strong | OK |
| Unit 5 Fast Facts | Strong (0%) | Strong | Strong | Strong | OK (Q5 retry lines, E2-03; "the last one", E2-04) | Strong |
| Unit 6 Equal Sign | Strong (0%; the 1 screen flag is the script joining separate Explore lines) | OK ("12 = 13 is false", E2-05) | OK ("Some need no adding", "amount") | n/a | Strong (≠ never "does not equal") | OK |
| Unit Tests (U4–U6) | Strong (0%) | Strong | Strong (Q1 is now a picture item) | OK (U4 smaller-unknown hint, E2-02) | Strong | Strong |
| vocabulary.md | — | — | OK (E2-09) | — | — | — |

**Script run:** `node scripts/english-check.cjs --grade 1` on the 6 unit files plus `AnimKit`, `JoinAnimations`, `EqualSides`, `CompareRows`, `KeepBreakFrames` and `logic.ts`. It found 288 strings and 6 flags, and none of the flags is a real problem:
- The two "them" plurals are "Match them up" after two named counts.
- "Keep N whole" is the Making Ten word, not "hole".
- "How many in all?" is the story's question.
- One flag is the CSS keyframes in `AnimKit.tsx:27`.
- One is Unit 6's screen text, which the script joins from separate Explore lines.

The script cannot see JSX text such as `{diff} extras`, so it missed E2-01 (see §6).

## 3. Findings

### Unit 4: Put Together and Compare Stories

**E2-01 · Minor · "1 extras" at a gap of 1 (new text from the E1-02 / C1-01 fixes)**
- **Where:**
  - Explore read-aloud, Fewer than: `PutTogetherCompareWordProblems.tsx:253` says "Count ${diff} extras. Match up the rest." and is spoken "Count 1 extras." when Lily = 8 and Ben = 7.
  - Captions: `diagrams/JoinAnimations.tsx:855` "Count 1 extras: 1", `:868` "1 extras. Ben has 7.", `:887` "1 extras. The gap is 1."
  - The gap caption is also seen in CFU-style Show me in Practice `compareDiffMore` / `compareDiffFewer`, where the generators allow diff = 1.
  - Also `:251` "Then add the extras." when the gap is 1.
- **Breaks:** checklist §3 "Generated plurals and prepositions"; grade-1.md Grammar. A beginning reader is learning that *-s* means more than one.
- **Rewrite:** singular at 1, everywhere above. Use `const extras = (n) => n === 1 ? "extra" : "extras"`:
  - "Count 1 extra. Match up the rest."
  - "1 extra. The gap is 1." / "1 extra. Ben has 7."
  - "Count 1 extra: 1"
  - "Then add the extra."

**E2-02 · Minor · The "fewer" story's help says "Start at 5. Count on to 12" and shows "How many more?" (new text from C1-02)**
- **Where:**
  - Practice `compareSmallerUnknown`, `PutTogetherCompareWordProblems.tsx:670–696`. When the take-away is 4 or more, the hint is `takeAwayHelp` "Start at 5. Count on to 12.", and Show me says "Ben has 5 fewer. Start at 5. Count on to 12: 6, 7, … 12. That is 7."
  - The Show me picture is `CountUpTo`. Its answer box is tagged "How many more?" (`JoinAnimations.tsx:675`), and its solved caption says "7 more. 12 − 5 = 7." (`:684`).
  - Unit Test `PutTogetherCompareWordProblemsTest.tsx:220` uses the same hint.
- **Breaks:**
  - grade-1.md Watch for: "More is not a signal to add". Traps §4 (comparison language).
  - Checklist §3 "Text vs. picture".
  - In a story where Ben has *fewer*, the child hears "Start at 5". 5 is not anyone's amount, so the child has to work out that it's the gap. The child then sees Ben's answer under a "How many more?" tag, captioned "7 more."
  - The hint step's picture is the two compare rows with the extras circled, and the hint doesn't point at it.
  - The fixer flagged the same split as "two pictures for fewer" (fixes §6.1).
- **Rewrite (recommendation; the user is away):**
  - **Preferred:** use Explore's Fewer than model here, since this bucket is that unknown. Show me = `CompareLoop mode="fewer" run="once"`. Line: "Lily has 12. Ben has 5 fewer. Count 5 extras. Match up the rest. Ben has 7." Hint: "Count 5 extras. Match up the rest." That hint points at the circled-extras picture. The Test hint is "Count the extras. Match up the rest." or the same line with numbers.
  - **If the C1-02 frame stays:** put the take-away sentence first, so the 5 has a meaning. Hint "12 − 5. Start at 5. Count on to 12." Show me "Ben has 5 fewer. 12 − 5. Start at 5. Count on to 12: 6, … 12. That is 7." This is the same pattern as Unit 6's `boxPart` "{T} − {c}. …". Then give `CountUpTo` a tag option ("How many?" or "The rest") for compare stories, so "more" never labels the smaller amount.

### Unit 5: Fast Facts to 20

**E2-03 · Minor · CFU Q5's retry lines say "Don't add" right before the help says "Count on" (new text from C1-10)**
- **Where:** `FluencyFactsWithin20.tsx:195`:
  - The why lines are 23 → "Take away. Don't add.", 14 → "Take away the 9." and 9 → "Take away the 9."
  - The nudge "Start at 9. Count on to 14." is replaced by these why lines (KCheck plays `why[last] || nudge`), and the picture then shows "Start at 9. Count on to 14."
  - The 2nd-miss Look here is "Start at 8. Count on."
- **Breaks:**
  - english-learners.md (one idea, one pattern). Checklist §3 "Text vs. picture".
  - The unit's message is "To take away, you can add." A child told "Don't add." and then "Count on" hears two opposite instructions.
  - For 14 and 9, "Take away the 9." doesn't point at the count-on picture on screen.
- **Rewrite:** 23 → "Not plus. Start at 9. Count on to 14." (8 words). Delete the 14 and 9 entries, so the nudge "Start at 9. Count on to 14." plays, which matches the picture. Or use 14 → "14 is the end. Start at 9."

**E2-04 · Minor · "Then add the last one" when the number left over is in the middle**
- **Where:**
  - Explore Three numbers read-aloud, `FluencyFactsWithin20.tsx:355`: "${x} + ${y} make 10. Then add the last one."
  - On first load (3, 5, 7) it says "3 + 7 make 10. Then add the last one." The number added last is the 5, the **middle** box, tagged "Then add".
  - Practice hint `:644` "Add the two that make 10. Then add the last number." has the same problem whenever the pair is first and third, which is about a third of make-10 problems after `shuffle`.
- **Breaks:** checklist §3 "Text vs. picture" and "Number of items named". "Last" is read as a position: the 7 is the last one on screen.
- **Rewrite:** name the number. Use "3 and 7 make 10. Then add the 5." in the read-aloud, with no result, so C1-06 still holds. Use "Add the two that make 10. Then add the other one." in the Practice hint. "And" also reads better than "3 + 7 make 10" ("plus … make").

### Unit 6: Equal Sign and Number Sentences

**E2-05 · Minor · "12 = 13 is false." is spoken "12 equals 13 is false" (new text from C1-12)**
- **Where:** Practice `trueFalseTrap` "same" wrap-up, `EqualSignAndEquations.tsx:715`: true "${n} = ${m} is true. Both sides are ${n}." and false "${n} = ${m} is false. ${n} is not ${m}."
- **Breaks:**
  - grade-1.md Grammar: one clause, the equation said as "the same as".
  - Traps §8: symbols the voice must say.
  - A whole equation used as the subject of a sentence is two verbs in a row by ear. The unit otherwise never says "equals" in a sentence the child must parse.
- **Rewrite:** false "12 is not the same as 13. It is false." True "12 is the same as 12. It is true." These match the step's own explain lines.

**E2-06 · Polish · "Some need no adding. 9 is the same as 9." (new text from C1-15)**
- **Where:** `EqualSignAndEquations.tsx:461–463`.
- **Breaks:**
  - "Some" has no noun. Some *what*? The child has never heard "number sentences" in this spot.
  - The line stays "9 is the same as 9" after the student taps "5 + 2 = 2 + 5" (checklist §3 "Mode-dependent lines").
- **Rewrite:** switch the line with the preset. 9 = 9 or no preset: "No adding needed. 9 is the same as 9." 5 + 2 = 2 + 5: "No adding needed. Both sides have 5 and 2." Update the `vocabulary.md` row.

**E2-07 · Polish · "Keep the ten" (confirming the fixer's note 4), plus two small slips**
- **Where:** `logic.ts:116–117` (`takeAwayHelp` "tens"); `PutTogetherCompareWordProblems.tsx:450`.
- **Verdict on the word:** "Keep the ten" is fine. It builds on Unit 2's 🔒 Keep tag, the picture lights the ten as "10", and vocabulary.md lists it.
- **Slips:**
  1. "Take away 4" doesn't say *from what*. "15 is 10 and 5. Keep the ten. Take away 4." is clearer as "Take 4 from the 5."
  2. At a = 20 (Unit 6 Practice `subtract`, `boxPart`) the hint is "20 is 10 and 10. Keep the ten.", and there are two tens.
  3. Unit 4's part-missing Show me says "Keep the ten. Count on: 11, 12.", while `takeAwayHelp` says "Count on from 10: 11, 12."
- **Rewrite:**
  - hint `${a} is 10 and ${a - 10}. Keep the ten. Take ${b} from the ${a - 10}.`
  - At a = 20: "20 is 10 and 10. Keep one ten. Take ${b} from the other."
  - Make Unit 4's line "… Keep the ten. Count on from 10: 11, 12."

**E2-08 · Polish · "Take away all 7. 0 are left. That is 7."**
- **Where:** Practice `findUnknownNonFinal` `takeSecond` Show me, for 7 − ☐ = 0 (`EqualSignAndEquations.tsx:895`).
- **Breaks:** coherence. "That" follows "0 are left", so it sounds like "that" is the 0.
- **Rewrite:** "Take away all 7. 0 are left. The box is 7."

**E2-10 · Polish · "the same amount" in Explore and the Key Idea**
- **Where:** `EqualSignAndEquations.tsx:361` "Both sides must have the same amount." and Key Idea `:989` "Both sides have the same amount."
- **Breaks:** grade-1.md Math words. *Amount* is not on the K–1 lists. Round 1 (E1-11) called it out on the old Test button, which is now gone. It is heard with a picture here, so this is Polish only.
- **Rewrite:** "= means the same as. Both sides must be the same. Try to make them match." Key Idea: "= means the same as. Both sides are the same."

**E2-11 · Polish · `LOOK.diffPick` "Start with the bigger. Take away the smaller."**
- **Where:** `PutTogetherCompareWordProblems.tsx:48`.
- **Breaks:** the lab says "the bigger number" everywhere else, including Q6's own why "Start with the bigger number."
- **Rewrite:** "Look here. Start with the bigger number. Take away the smaller." (9 words).

### Vocabulary list

**E2-09 · Polish · A few new uses aren't listed**
- **Where:** `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md`.
- **Breaks:** builder → Vocabulary list (keep it current).
- **Missing or out of date:**
  - The "How many more? (box tag)" row says Explore only. It is now also on Unit 5 CFU Q5, Unit 5 past-10 Practice Show me, Unit 6 Practice Show me and Unit 4 `compareSmallerUnknown` Show me (see E2-02).
  - Add "match up the rest" (Unit 4 Fewer than), "take away all … / 0 are left" and "count on from 10" (`takeAwayHelp`).
  - After E2-06, change "Some need no adding" to the new line.

## 4. What's working well

- All the round-1 wording fixes landed with no stray copies left: no "line them up", "this side", "does not equal", "any two" or "what is left" in Units 4–6 student text.
- The shared `takeAwayHelp` gives every subtraction hint and Show me one pattern, and each sentence is 2–6 words. 0, "all", 1–3, count-on and keep-the-ten all read correctly at the edges: "Take away 0. All 5 are left.", "The rest is 1.", "Take away all 7. 0 are left."
- The new compare captions say each mode's own sentence: "Ben has 3. Lily has 5 more." → "5 more. Lily has 8."; "Lily has 8. Ben has 5 fewer." → "5 extras. Ben has 3." The child named as having more is computed, so it is right at every value.
- The new Unit 6 Test Q1 is a picture item that speaks its buttons ("7 is the same as 9"), with a hint that doesn't give the answer. It is a clean K–1 replacement for a vocabulary question.
- Unit 5 Q5 is short: "14 − 9 = ?" is shown big, and its show-it line "Watch and listen: start at 9. 10, 11, 12, 13, 14. That is 5." matches the picture count for count.
- The CFU show-it lines match their newly animated pictures in order (U4 Q1/Q2/Q3, U6 Q1/Q2/Q4).

## 5. Out of my lane (for the curriculum checker)

- In `compareSmallerUnknown`, the hint-step picture (`CompareRows` with Ben's row drawn at `smallerAmount`, `PutTogetherCompareWordProblems.tsx:679–685`) lets the child count the answer straight off the picture.
- Fixer note 1, "two pictures for fewer": E2-02 recommends Explore's Fewer than model on English grounds as well.
- Show me holds of up to about 18 s (fixer note 6) are a lot of listening for a K–1 child, even though each line is short.

## 6. Guideline gaps

- **`scripts/english-check.cjs` (plural check):** also scan JSX text nodes like `{diff} extras` / `{n} more`, not only template literals. Round 2 found "1 extras" by hand, and the script couldn't see it (from MG1 u456 round 2, 2026-11-26; all grades).
- **grade-1.md "Watch for" (K–2):** add "Don't make a whole equation the subject of a sentence ('12 = 13 is false.'). The voice says '12 equals 13 is false.' Say '12 is not the same as 13. It is false.'" (from MG1 u456 round 2, 2026-11-26; K–2).
- **checklist.md §3 "Text vs. picture" (K–1):** add "In a 'fewer' story, no tag, caption or line may say 'more' about the smaller amount (a 'How many more?' box holding Ben's count, '7 more.')." (from MG1 u456 round 2, 2026-11-26; K–2).

## 7. What I could not check

- Real iPad (Safari) speech. I traced the voice through `mathSpeech.ts`, `SAY_SIGN` and the `data-tts-say` overrides, but did not listen to it.
- The animations themselves. I read the step code and captions, not the fixer's screenshots, so I did not check caption timing against the hops.
- I didn't brute-force the generators again. The fixer's run covered numbers and ranges. I read every new template at its edge values by hand: 0, 1, ties, a = b, r = 10, a = 20 and the maximums.
