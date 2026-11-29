# MG1 Units 4–6 — English check, cycle "u456", round 1

- **Lab:** MG1 Addition & Subtraction Within 20 (`AdditionAndSubtractionWithin20Lab`)
- **Scope:** Units 4 (Put Together and Compare Stories), 5 (Fast Facts to 20), 6 (Equal Sign and Number Sentences): Explore (including the new animated captions, role-box tags, buttons, read-aloud lines, spoken labels), CFU, Practice, Unit Test. Shell, Units 1–3 and the Module Test are out of scope for this cycle.
- **Date:** 2026-11-26 · **Reviewer:** math-lab-english-checker (run as a general-purpose agent)
- **Grade assessed:** 1st (K–1 band: first-time 1st graders and behind 2nd graders, alone on an iPad, mostly non-readers, audio-first). Read-alone text checked against grade-K limits.
- **Inputs:** brief `u456-round-0-brief.md`, build report `u456-round-0-build.md`, plan, `vocabulary.md`, cycle-1 reports (`round-1..3-*`) for history.
- **Assumptions:** the animated captions under each picture are `aria-hidden` and never spoken (as in Unit 3), so for a non-reader they are a picture with numerals, not a sentence. CFU, Practice and Test text other than the build report's changes was reviewed in cycle 1 (3 rounds). I re-read all of it and report only what is still a problem or what the new pictures made wrong.

## 1. Verdict

**Close to ready; one Major to fix.** The new Explore text is short, grammatical at every control value and uses taught words. The script flags none of it. The one Major is older and was missed in cycle 1: Unit 6 Test Q1 asks "What does = mean?" with two text-only answers and no picture, which is a vocabulary question in a K–1 Test. The Minor findings are mostly places where the new pictures and the older words now disagree: "Line them up" over rows that are already lined up, "this side / that side" against the unit's "first side / other side", three different spoken forms of ≠, a Show-it sentence in the wrong order for its new picture, and a count-on caption that ends on the wrong number.

## 2. Scorecard

| | Length (% over limit) | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Unit 4 Put Together / Compare | Strong (0%) | Strong | OK ("line them up" over lined-up rows; "in all" next to "total") | OK (Test both-parts cluster is 5 sentences) | OK | OK (3 looping pictures; captions silent) |
| Unit 5 Fast Facts | Strong (0%) | Strong | Strong | Strong | OK ("bigger number" on ties) | OK |
| Unit 6 Equal Sign | Strong (0%) | Strong | Weak (Test vocabulary question; two names for the sides) | n/a | OK (≠ said three ways) | OK |
| vocabulary.md | — | — | OK (one row contradicts the "avoided" table) | — | — | — |

Script (`node scripts/english-check.cjs --grade 1`, the 6 unit files + `AnimKit`, `JoinAnimations`, `EqualSides`, `CompareRows`): 268 strings, 5 flags, 0 real. The flags were the `AnimKit.tsx:27` CSS keyframes (long, paren), "All N are left" (`total` ≥ 2, so never "1 are"), "Keep N whole" (the Making Ten word, not *hole*), "How many in all?" and "What does = mean?" (covered in E1-11). Task text: 0/150 over the limit; screen text: 0/15; median longest sentence 5–6 words.

## 3. Findings

### Unit 4: Put Together and Compare Stories

**E1-01 · Minor · "Line them up" over rows that are already lined up**
- **Where:** new compare caption `diagrams/JoinAnimations.tsx:520` ("Line them up." at step 0, over `CompareRows`, which is always drawn lined up). The same instruction is in older text, all over lined-up `CompareRows`: Explore header `PutTogetherCompareWordProblems.tsx:347` "Compare: line them up. Find the extras."; CFU Q4/Q5 nudge `:117`, `:132`; CFU why `:118`, `:133` "Don't add. Line them up."; `LOOK.diff` `:30`; Practice hint `:554`; Test hints `PutTogetherCompareWordProblemsTest.tsx:119`, `:217`; Key Idea `:711`.
- **Breaks:** checklist §3 "Loaded questions" (from MK4, K–1): "Don't tell the child to do what the picture has already done ('Line them up.' over rows already lined up); say 'Look at…'". A child told to line up rows that are already lined up looks for something to drag.
- **Rewrite:** caption step 0 "Look at the two rows." then "Match them up." (as now). Everywhere else use "Match them up. Count the extras." (CFU nudge, `LOOK.diff` "Look here. Match them up. Count the extras.", Practice/Test hints); CFU why "Don't add. Match them up."; Explore header "Compare: match them up. Find the extras."; Key Idea "To compare, match them up. Find the extras." Update `vocabulary.md` Unit 4 ("line them up" → "match them up").

**E1-02 · Minor · The compare count ends on the bigger row's number, not on the gap**
- **Where:** `JoinAnimations.tsx:523–526` (compare caption "3 … 4, 5, 6, 7, 8" while the ringed extras are numbered 1, 2, 3, 4, 5), solved caption `:505–518` ("The gap is 5." / "Lily has 5 more." / "Ben has 5 fewer."). Same pattern in Unit 6 box mode, `EqualSides.tsx:117–121` ("5 … 6, 7, 8, 9" while the box counters read 1–4), solved "Same! The box is 4."
- **Breaks:** checklist §3 "Text vs. picture". The last numeral the child sees in the caption is 8, which is CFU Q4's named wrong answer ("That is all of Lily's."). Unit 3's version of this picture bridges the two counts ("That is 5 more."). These two don't.
- **Rewrite:** start the solved caption with the count of the numbered extras. Gap: "5 extras. The gap is 5." More than: "5 extras. Lily has 5 more." Fewer than: "5 extras. Ben has 5 fewer." Unit 6 box: "4 in the box. Same! Both are 9." (or keep "Same! The box is 4.", since the box itself shows 1–4).

**E1-03 · Minor · CFU Q1 Show-it sentence is in the old order for its new picture**
- **Where:** `PutTogetherCompareWordProblems.tsx:70` showText "Watch: put them together. 4 and 5 make 9." Its picture (`:67`, changed this cycle) now fills the orange 5 first, then the green 4.
- **Breaks:** brief rule "picture acts out the caption's words in order"; checklist §3 "Text vs. picture". The voice says 4 first while the 5 fills first.
- **Rewrite:** "Watch: start at 5. Count on 4: 6, 7, 8, 9." (9 words; the same pattern as Unit 5 CFU Q3 "Watch and listen: start at 6. 7, 8, 9."). Praise "Yes! 4 + 5 = 9." stays.

**E1-04 · Minor · Test both-parts cluster: 5 sentences, and "Some are…" is replaced later**
- **Where:** `PutTogetherCompareWordProblemsTest.tsx:100` "Owen has 7 blocks. Some are big. Some are small. 3 are big. How many are small?" (and the "Now 5 are big." twin).
- **Breaks:** grade-1.md Limits (story 1–2 sentences + the question). This is the same problem as cycle-1 E3-53, which was fixed in CFU Q2 but not here. In a Test item the whole thing is one spoken prompt.
- **Rewrite:** Q1 `${person} has ${total} ${item}. ${g1} ${isAre} ${partA}. The rest are ${partB}. How many are ${partB}?` Q2 `Now ${g2} ${isAre} ${partA}. How many are ${partB}?` (the CFU Q2/Q3 wording).

**E1-05 · Minor · "The bigger number" is said when the two numbers are the same (U4 and U5)**
- **Where:** Unit 4 carousel read-aloud `PutTogetherCompareWordProblems.tsx:340` "Total missing? Start at the bigger number. Count on." shows at Green = Orange (e.g. 7 and 7). Unit 5 Within 10 read-aloud `FluencyFactsWithin20.tsx:237` "Start at 5, the bigger number." at 5 + 5 (the builder noted this one). The animated captions already handle ties ("Start at 6."). The read-aloud lines don't.
- **Breaks:** checklist §3 "Mode-dependent lines" (a line must be true at every control value).
- **Rewrite:** Unit 5: `p === q ? "Start at ${p}. Count on ${q}: …" : "Start at ${pqBig}, the bigger number. Count on …"`. Unit 4: `green === orange ? "Total missing? Start at one part. Count on." : "Total missing? Start at the bigger number. Count on."` (or just "Start at the bigger part" with a tie branch).

**E1-06 · Polish · "Know the total and one part?" is a hidden *if* clause**
- **Where:** `PutTogetherCompareWordProblems.tsx:340` (Part tab).
- **Breaks:** grade-1.md Grammar ("not yet: *if…then*"). The Total tab's line next to it uses the easier pattern "Total missing? …".
- **Rewrite:** "Part missing? Start with the total. Take away the part." This keeps `LOOK.part` and the Practice hint the same.

**E1-07 · Polish · "in all" and "total" for the same number in one spot**
- **Where:** `PutTogetherCompareWordProblems.tsx:283` "6 green and 7 orange make 13 in all. 6 + 7 = 13." The picture above it is tagged "Total" and its caption ends "The total is 13."
- **Breaks:** english-learners.md ("several words for one idea in the same unit"). Both words are known, so this is Polish.
- **Rewrite:** "6 green and 7 orange make 13. The total is 13." (The CFU and Practice question "How many … in all?" can stay. It's the story's question.)

### Unit 5: Fast Facts to 20

**E1-08 · Polish · No pair makes 10: "the first two" vs "any two"**
- **Where:** caption `JoinAnimations.tsx:591` "No two make 10. Add the first two." The read-aloud right under it, `FluencyFactsWithin20.tsx:293`, says "No two make 10 here. Add any two first. The total is N."
- **Breaks:** english-learners.md (one pattern each time). The picture (tags "Add first" on the first two) acts out "the first two".
- **Rewrite:** read-aloud "No two make 10. Add the first two. The total is N."

**E1-09 · Polish · Tag "Start at 8" on a box whose number climbs to 12**
- **Where:** `JoinAnimations.tsx:446` (`CountUpTo`). The box's big number goes 8 → 12 under a tag that says 8.
- **Breaks:** checklist §3 "Text vs. picture" (mild). The caption already says "Start at 8. Count on to 12."
- **Rewrite:** tag "Start" (the same tag as the Within 10 picture).

**E1-10 · Polish · "then add what is left" vs the lab's "then add the rest"; hidden strips read aloud**
- **Where:** `FluencyFactsWithin20.tsx:263` "Past 10? Make a ten first, then add what is left." Also `KeepBreakFrames.tsx` strips container (`data-readaloud-part`): "Read all" speaks "8 + 2 = 10. 10 + 3 = 13." even while the strips are at opacity 0 waiting for the "10!".
- **Breaks:** english-learners.md (one phrase per idea: Unit 2 teaches "add the rest"). grade-1.md Limits (one action per sentence).
- **Rewrite:** "Past 10? Make a ten first. Then add the rest." For the strips, accept it (it's Explore) or move `data-readaloud-part` off the strip container.

### Unit 6: Equal Sign and Number Sentences

**E1-11 · Major · Test Q1 is a vocabulary question with text-only answers**
- **Where:** `EqualSignAndEquationsTest.tsx:34–45` `equalSignMeaningChoiceQuestion`: "What does = mean?" with buttons "Both sides are the same amount" / "The answer comes next", `visual: null`, hint "= means the same as." It's the first of 10 questions, and the pass mark is 9.
- **Breaks:** builder → Audience and language, K–1 row ("No vocabulary questions"). grade-1.md Limits (read-alone text ≤ 8 decodable words; *amount* and "comes next" are not on any K–1 list). Checklist §3 "Untaught words". The hint also gives the answer away. Cycle 1 removed this exact question from the CFU (C2-01 / E1 list "U6 Q1") but not from the Test. A child who understands = and can't hold two 5-word sentences loses one of the only two points the Test lets them miss.
- **Rewrite:** use the CFU Q1 picture item: prompt "Which one is the same on both sides?", three `MiniEq` buttons (e.g. 7 = 4, 7 = 7, 7 = 9, spoken "7 is the same as 4" …), why "Count both sides. Are they the same?", explain "7 = 7. Both sides are the same." Use new numbers (not the CFU's 6s). Answer position varied.

**E1-12 · Minor · Two names for the sides: "This side / That side" vs "first side / other side"**
- **Where:** new tags and captions `EqualSides.tsx:83` "This side: start at 6.", `:94` "That side: start at 5.", `:186` / `:195` tags "This side" / "That side", `:76` "Is this side the same as that side?". The rest of the unit says "first side / other side": CFU Q3 nudge/why `EqualSignAndEquations.tsx:202–203`, Practice prompts `:602`, `:710–711`, Test hint `EqualSignAndEquationsTest.tsx:75`. That was the cycle-1 decision (E1-12), and `vocabulary.md`'s "avoided" table says the same.
- **Breaks:** english-learners.md ("several words for one idea in the same unit"). *This/that* only works with a pointing finger. Heard in Practice with no finger, "first side / other side" says which one.
- **Rewrite:** tags "First side" / "Other side"; captions "First side: start at 6." / "Other side: start at 5." / "Is the first side the same as the other side?" (9 words). CFU Q1/Q4 Show-it lines "6 on this side. 6 on that side." can stay (they're said over a two-sided picture), or become "6 on one side. 6 on the other side."

**E1-13 · Minor · ≠ is said three different ways**
- **Where:** read-aloud `EqualSignAndEquations.tsx:434` "Not the same. 9 ≠ 7. Change the numbers until both sides match." is spoken "9 does not equal 7" (`mathSpeech.ts` `≠`). The picture caption (`EqualSides.tsx:142`) says "9 is not 7". The equation label (`AnimKit.tsx` `SAY_SIGN`) says "is not the same as". `vocabulary.md` says it is spoken "is not the same as".
- **Breaks:** english-learners.md (one phrase per idea). grade-1.md ("the equal sign means *the same as*"). "Does not equal" is the one form this lab never teaches.
- **Rewrite:** "Not the same. 9 is not 7. Change the numbers until both sides match." (or keep the symbol and add `data-tts-say` "9 is not the same as 7").

### Vocabulary list (`_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md`)

**E1-14 · Minor · New rows conflict with the list's own "avoided" table and the code**
- **Where:** Unit 6 row "This side / That side (box tags)" vs "Words this lab avoids … Left / Right side → first side / other side". The ≠ row says "Spoken 'is not the same as'", but the read-aloud line says "does not equal" (E1-13). The Unit 4 rows still cite pre-redesign line numbers (`:227`, `:270`, `:276`…). The ≠ line is quoted as "9 ≠ 7" while the caption says "9 is not 7".
- **Breaks:** builder → Vocabulary list (keep it current; later labs check it).
- **Rewrite:** after E1-12/E1-13, change the row to "first side / other side (box tags)", the ≠ row to "Not the same. 9 is not 7.", spoken "is not the same as", and "line them up" to "match them up" (E1-01). Refresh the Unit 4–6 line numbers.

## 4. What's working well

- All the new caption text is 1–8 words, present tense, one action per line. Ties ("Start at 6."), 0 ("Adding 0 keeps 5.") and 1 ("1 is left.") are all handled.
- Role tags use taught words only (Part, Total, Start, Count on, Make 10, Then add, How many more?). "10!" and "Same!" / "Not the same" are short and match the pictures.
- Compare stays right-way for 1st grade. "More than" / "Fewer than" captions name the right child at every value (the bigger row is computed, not fixed).
- Button labels speak cleanly: the emoji in "▶️ Play", "⏹️ Stop" and "▶️ Find it" are silent. The equation pictures have spoken labels ("Is 6 plus 3 the same as 5 plus 4?", "5 plus what number equals …").
- Units 4–6 add no later-grade words. *gap*, *extras*, *split*, *total* and *part* are all on the list.

## 5. Out of my lane (for the curriculum checker)

- `flu-within`'s Look-here spot wraps only the read-aloud line (`FluencyFactsWithin20.tsx:234`), not the Within 10 picture above it.
- Unit 4 Explore now runs three looping pictures at once (Put together, the carousel when playing, Compare). Check whether that's too much movement for a K–1 screen.
- The Unit 4 Part tab draws the total in purple inside the orange "Part" box, while CFU Q2/Q3 Show-it split the total green/orange (the builder noted this).

## 6. Guideline gaps

- **checklist.md §3, "Text vs. picture" row,** add: "A running count in a caption (3 … 4, 5, 6) next to counters numbered 1, 2, 3 must end with the count of the numbered ones ('That is 3 more.'), so the last number shown isn't the bigger amount (from MG1 u456, 2026-11-26; K–1)."
- **grade-1.md "Watch for",** add: "Name the two sides of = one way per lab ('first side / other side'). *This side / that side* needs a pointing finger and doesn't work by ear alone (from MG1 u456, 2026-11-26; K–2)."

## 7. What I could not check

- Real iPad speech (Safari voice) for the read-aloud lines. I checked the tokenizer by reading `mathSpeech.ts`, not by listening.
- The animations themselves (caption timing against the hops). I read the step code, not the screenshots.
- Practice and Test generators were not brute-forced again. Their text didn't change this cycle (cycle 1 brute-forced them). The new Explore lines were checked by hand at 0, 1, ties and maximums.
