# MG5 Measurement, Money & Data — Round 3 English review (2026-12-04)

- **Lab:** MG5 `MeasurementMoneyAndDataLab` (shell `MG5/MG5_MeasurementMoneyAndDataLab.tsx`, 6 units + Unit Tests + Module Test), after the round-2 fixes.
- **Round:** 3 (the last round). Reviewer: English checker. I did not edit any source files.
- **Grade assessed:** 2nd (2.MD.1–2.MD.10). Text a student reads alone is also held to the 1st-grade limits. Read-aloud is on (iPad, voice first).
- **Also reviewed (shared):** `shared/components/KCheck.tsx` tap to place (reasons, prompts, aria labels) and `shared/tts/mathSpeech.ts` (a.m./p.m. said "ay em"/"pee em", sentence pause, "1¢", "☐:00"). I also read the glossary entries "Tap to place" and "Time and cents words (read-aloud)" (`src/pages/admin-glossary/glossaryData.ts:438, 510`). Both match the code.
- **Read:** `round-2-english.md`, `round-2-merged.md`, `round-2-fixes.md` (including "Noticed, not fixed"), `vocabulary.md`, and the screenshots `r2-*` (bed to scale, Unit 6 Now you try colors, Practice line plot and draw-a-graph boards, Test board after Previous).
- **Script:** `node scripts/english-check.cjs --grade 2 <shell> <lab folder> shared/components/KCheck.tsx`: 657 strings, 44 flags, **0 of 254 task sentences over 12 words** (median longest sentence 6 words). The one "long" flag is the shell home page's strings run together. The other flags are taught words (*cents*, *whole*, *in all*, *whose*), the existing "N is how many coins" reasons (Skip in round 1), and "How many inches are in 1 foot?" (correct English).
- **Generated text:** I bundled the six Practice generators and the Unit 2, 3, 4 and 6 Tests with esbuild in the scratchpad. I ran 400 draws of each Practice generator and 200 sittings of each Test, then read the unique lines. Plurals, a/an and names are clean ("1 X", "leaves", "1 card says", "A door is about 7 feet."). No "a tape" story is left.
- **Speech:** I bundled `mathSpeech.ts` and ran `speakableText` on the new lines. The outputs are quoted below.
- **IDs:** `MME3-nn`. Click paths start at Math → MG5 → *Measurement, Money & Data* → the unit tab.

## 0. Status of round-2 English findings

| ID | Status | Note |
|---|---|---|
| MME2-01 a.m. pause | **Fixed** | "Before noon is a.m. After noon is p.m." → "Before noon is ay em. After noon is pee em." "a.m. or p.m.?" → "ay em or pee em?" "Is it a.m., or p.m.?" → "Is it ay em, or pee em?" A final "7:15 p.m." keeps its period. |
| MME2-02 "uh M" | **Fixed** | "ay em" / "pee em". Not heard on an iPad. |
| MME2-03 "4:☐" | Not changed (Polish; round 2 said no change needed) | It still says "4: blank". Skip. |
| MME2-04 Unit 1 Look here | **Fixed** | "Look here. A bed is a big thing. How did we measure the bed?" |
| MME2-05 "2 meter sticks" | **Fixed** | "Each stick is 1 meter long. The bed is almost 2 sticks long. That is about 2 meters." The voice says the same words. The picture shows the 2nd stick past the foot, so "almost" is true. |
| MME2-06 door "tall" | **Fixed** | "🚪 About how tall is a door?" (Practice and Test); "A door is about 7 feet." |
| MME2-07 fact above its question | **Fixed** | The typed step now comes first ("How many inches are in 3 feet?"). No step's answer is printed above it. |
| MME2-08 Unit 3 title | **Fixed** | "How much did she get?" is the title when the story asks it. |
| MME2-09 "a tape" | **Fixed** | Things are ribbon, string, rope; "Max ties on 24 more inches." |
| MME2-10 "Jump back" on an add-on sentence | **Fixed** | "Start at 26. Count on to 72: the tens, then the ones." / Show me "26 + 46 = 72." (A small leftover is in MME3-07.) |
| MME2-11 "How much now?" | **Fixed** | "How long is it now?" |
| MME2-12 4-sentence Tests | **Fixed** | "Zoe had some ribbon and got 22 more inches. Now she has 52 inches. How much did she have at first?" The Test "How much longer?" pick question is still 4 sentences; the fixer listed it under "noticed, not fixed" (MME3-01). |
| MME2-13 half-hour hint | **Fixed, new problem** | The hint no longer says 30. The new "Start at 5." can be read as the clock number 5 (MME3-02). |
| MME2-14 on-the-hour hint | **Fixed** | "Read the hour hand. Where is the minute hand? It is the start of the hour." |
| MME2-15 "morning or night" | **Fixed** | "The clock says 7:15. Is it before noon or after noon?" This matches the strip labels "a.m. (morning)" / "p.m. (after noon)". |
| MME2-16 echo question | **Fixed** | "How many dollars and cents is 125¢?" |
| MME2-17 "Check its number again" | **Fixed** | "The Green bar is too short. Count again." / "The Red row is too short. Read its bar again." (screenshot `r2-u6-practice-drawgraph-colors-820`). A color problem in this line is MME3-05. |
| MME2-18 "faint" | **Fixed** | "Tap on the light X's: 1 X for each card." / "Tap to match the light bars: Grapes 5, Pears 2." |
| MME2-19 "Cats has more" | **Fixed** | "Yes! The cats row has more."; "Apples: 7. That is the most."; "Fish: 3. Birds: 5." (Practice and Test). |
| MME2-20 caption ≠ voice | **Fixed** | The cards caption and the place-step caption now match the voice. I found one more mismatch in another frame (MME3-04). |
| MME2-21 "How many apples?" | **Fixed** | "How many votes for apples?" / "Yes! 7 votes." |
| MME2-22 aria labels | **Fixed** | "Make the Red bar 3 long", "Put 3 pictures in the Red row", "4: 2 X's. Tap to put one more." |
| MME2-23 vocabulary.md | **Fixed** | The rows are marked *(r2)*: *unit* is back in Unit 2, plus the bed lines, light X's, "Check it", and "ay em". |

**Totals:** 20 Fixed, 1 Fixed but caused a new problem (MME2-13), 1 Not changed by plan (MME2-03, Polish), 0 Not fixed. MME2-12 is fixed, but the 4-sentence Test question the fixer noticed is still there (MME3-01).

**Other labs' speech:** I grepped `src/pages/math-levels` for `[apAP].[mM]`, "☐:00" and "1¢" outside this lab. The only hits are code (`a.map(`, `pair.A.m`), never student text. The `ampm` token can't fire on a word ("Pick a. Map the way." and "Draw a map." are unchanged). **No other lab's speech changes.**

## 1. Verdict

**Ready to wrap up: 0 Blocker, 0 Major, 5 Minor, 4 Polish.**
- Every round-2 English finding is fixed. All the new text is short and at grade level: the bed with "almost 2 sticks", the color-word rows, the "Look at the units" typed step, the Unit 4 minutes hints, the Unit 5 "Check it" step and the tap-step reasons.
- What is left is small:
  - one 4-sentence Test question
  - a "Start at 5" hint that can be read as a clock number
  - a "Check it" hint that tells the student the answer is the price
  - one Watch frame whose voice says a sentence that is not on screen
  - the color word "Green" printed in red in the feedback line (Ask user)

## 2. Scorecard

| Unit | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell | Strong (0%) | Strong | Strong | — | Strong | Strong |
| 1 Measure and Estimate | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| 2 Two Units | Strong (0%) | Strong | Strong | Strong | Strong | OK (3 steps on "Look at the units") |
| 3 Length Stories | Strong (0%) | Strong | Strong | OK (Test pick question is 4 sentences) | Strong | Strong |
| 4 Time | Strong (0%) | Strong | Strong | Strong | Strong ("ay em", pauses kept) | Strong |
| 5 Money | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| 6 Graphs + tap to place | Strong (0%) | Strong | Strong | Strong | OK (one caption ≠ voice) | OK (picture + board + 3-sentence prompt) |
| Module Test | Inherits the unit Tests (its Unit 3 item is the 3-sentence one) | — | — | — | — | Strong |

## 3. Findings

### Unit 3: Length Stories and the Number Line

**MME3-01 · Minor · The Test "How much longer?" pick question is 4 sentences** (the fixer noticed it in round 2 but did not fix it)
- **Where:** `units/LengthWordProblemsNumberLineTest.tsx:56` (story) and `:64` (pick prompt). This is Unit 3 Test Q5 in every sitting. The Module Test uses only the typed version (`compareQuestion(false)`, 3 sentences), so it is not affected.
- **Click path:** Unit 3 → Unit Test → Q5.
- **Text:** "The rope is 40 centimeters. The string is 30 centimeters. How much longer is the rope? Which number sentence finds it?"
- **Breaks:** grade-2.md → Limits (a word problem is 2–3 sentences, question last).
- **Rewrite:** join the two facts into one compound sentence (compound sentences are grade-2 "yes"). Change only the pick prompt:
  - `` prompt: `The ${na} is ${a} ${unit}, and the ${nb} is ${b} ${unit}. How much longer is the ${na}? Which number sentence finds it?` ``
  - Example: "The rope is 40 centimeters, and the string is 30 centimeters. How much longer is the rope? Which number sentence finds it?" The first sentence has 11 words; with "red ribbon" pairs (Practice only) it would have 13, but the Test pairs are rope/string and ribbon/tape.
  - Keep `story` as it is for the typed version.

### Unit 4: Telling Time to 5 Minutes

**MME3-02 · Minor · "Start at 5." can be read as the clock number 5 (new, from the MME2-13 fix)**
- **Where:** `units/TellingTime5Min.tsx:448` (hint) and `:461` (reason "30 minutes is how long. Start at 15 and count on."). This is Practice "Time facts" (half), step 2, when the start is :05 … :25.
- **Click path:** Unit 4 → Practice → "Time facts" (the half-hour version; about 5 in 12 of its draws).
- **Text:** "It is 6:05. Half an hour later, it is 6:☐." Hint: "Start at 5. Count on 30 minutes by 5s."
- **Why:** in this unit, students count by 5s around the clock face, where the number 5 means 25 minutes. "Start at 5" (or "Start at 10", "Start at 20") can send a student to that number on the clock and give 55. The same bare minute number is in the reason line.
- **Breaks:** traps §1 (one word, two meanings); checklist §3 (a hint must point the right way).
- **Rewrite:** say "minutes".
  - Hint: `` `Start at ${m0} minutes. Count on 30 more minutes by 5s.` `` ("Start at 5 minutes. Count on 30 more minutes by 5s.")
  - Reason: `` `30 minutes is how long. Start at ${m0} minutes and count on.` ``

### Unit 5: Money

**MME3-03 · Minor · The "Check it" hint tells the student that the answer is the price**
- **Where:** `units/MoneyWordProblems.tsx:522`. This is Practice "Count up for change", step 2 (new in round 2, MMC2-12).
- **Click path:** Unit 5 → Practice → "Count up for change" → step 2.
- **Text:** prompt "Check it: 100¢ − 30¢ = ☐¢". Hint: "Take the change away from what she paid. Do you get what it costs?"
- **Why:** the price ("A ball costs 70¢.") is in the story on the same screen. "Do you get what it costs?" tells the student to copy 70 without taking away. This breaks the self-learning hint rule (point at the work; don't hand over the answer). "What she paid" / "what it costs" are also two free relatives in one hint.
- **Breaks:** checklist §3 Giveaways; feedback_self_learning_hints.
- **Rewrite:** point at the take-away, not at the result:
  - Hint: `` `Start at 100. Take away ${ch}. Jump back the tens, then the ones.` `` For ch < 10 (5¢): `` `Start at 100. Count back ${ch}.` ``
  - Keep the Show me as it is ("100 − 30 = 70. That is what it costs. The change is right."). It comes after the try, so it can name the price.

### Unit 6: Line Plots and Graphs, and tap to place

**MME3-04 · Minor · The voice says a sentence that is not on screen ("Read the end of each bar.")**
- **Where:** `diagrams/scenesData.tsx:144–152`, `picToBarFrames` → `read` step. This is the Unit 6 Watch "Picture graph to bar graph", last step. It is also the Look here target `LOOK.read` (Check Q3 step 1 after a miss).
- **Click path:** Unit 6 → Explore → Watch "Picture graph to bar graph" → last step.
- **On screen:** "Cats 6. Dogs 3. Birds 5." (names in their colors)
- **Spoken:** "Read the end of each bar. Cats 6. Dogs 3. Birds 5."
- **Breaks:** the caption must equal the spoken line (the same rule as MME2-20).
- **Rewrite:** put the sentence on screen too. Add `Read the end of each bar.{" "}` before the colored names in the caption, and keep the `speak`. Or drop it from `speak`. Showing it is better, because the Look here line says "Look here. Read the end of each bar."

**MME3-05 · Minor · Ask user · The color word "Green" is printed in red in the wrong-answer line**
- **Where:** `shared/components/KCheck.tsx:850` (`tapBoardWhy`), shown through the feedback line (Practice `onWrong` → the engine's red feedback; Check `BuildCheck` feedback `className="feedback bad"`). Screenshot: `r2-u6-practice-drawgraph-colors-820` ("The Green bar is too short. Count again." in red).
- **Click path:** Unit 6 → Practice → "Draw the bar graph" (color set) → leave the Green bar short → Check. About 1 in 4 graph draws use the color set.
- **Why:** round 2's Major (MMC2-01) was that "Red" was drawn blue. Now every row, label and bar matches its color, but the feedback line prints "Green" or "Blue" in red. That is the same kind of clash: a beginning reader who reads by color can look at the red row. The same happens in any red feedback that names a color row, such as a Practice "Do not add" line. Those lines don't name rows, so only the tap-board reason is affected.
- **Breaks:** feedback_color_match_chunk5 (part text matches picture colors in Explore/CFU/Practice).
- **Options (Ask user):**
  - **(a)** Color the name. `tapBoardWhy` returns a string. Add a ReactNode version for `BuildCheck` that wraps `nm` in `<span style={{ color: spec.colors?.[i] }}>`. Practice `onWrong(reason)` takes a string, so it would need the engine to accept a node there (a shared change).
  - **(b)** Keep the words and accept it. The ring around the row already shows which row is meant.
  - My suggestion is (a) in `BuildCheck` (Check, MG5-only code) and (b) in Practice, unless the engine already renders nodes.

### Shared across Units 2, 3 and 6 (Polish)

**MME3-06 · Polish · "Look at the units": the explain lists the two lengths out of story order; the wrap-up starts with "So"**
- **Where:** `units/ComparingUnitsLengthDifferences.tsx:579` (step 2 explain) and `:599` (wrap-up).
- **Text:** the story is "Mia's stick is 180 centimeters. Sam's stick is 1 meter." The explain is "100 centimeters and 180 centimeters. So 180 centimeters is longer than 1 meter." The wrap-up is "So 180 centimeters is longer than 1 meter. Check the units first." The wrap-up never says the step-3 answer (80).
- **Rewrite:**
  - Explain: name each stick, in story order. Add `const inSmall = (s: TrapSide) => unitWord(s.unit === d.bigU ? s.n * per : s.n, d.smallU);` and use `` `${l.who}: ${inSmall(l)}. ${r.who}: ${inSmall(r)}. ${explain}` `` → "Mia: 180 centimeters. Sam: 100 centimeters. So 180 centimeters is longer than 1 meter."
  - Wrap-up (smallWins): `` `${cap(smallT)} is longer than ${bigT}. It is ${unitWord(d.smallN - conv, d.smallU)} longer. Check the units first.` `` → "180 centimeters is longer than 1 meter. It is 80 centimeters longer. Check the units first."
  - Wrap-up (trap and plain draws): no change. They don't start with "So".

**MME3-07 · Polish · After an add-on sentence, the explain and wrap-up switch to a minus sentence**
- **Where:**
  - Unit 3 Practice "How much longer?" (words first): `units/LengthWordProblemsNumberLine.tsx:594` (step) and `:604` (wrap-up).
  - Unit 2 Practice "How much longer?" (words first): `units/ComparingUnitsLengthDifferences.tsx:455` (step; explain from `diffStep` `:428`) and `:459` (wrap-up).
- **Text:** the student types into "26 + ☐ = 72". The explain says "72 − 26 = 46." and the wrap-up says "72 − 26 = 46. The ribbon is 46 centimeters longer."
- **Why:** it works, but the sentence the student solved disappears. "Both find it" was the point of the pick step.
- **Rewrite:** when `addOn`, set explain to `` `${b} + ${a - b} = ${a}.` `` and start the wrap-up with `{b} + <C>{a - b}</C> = {a}.` Keep the rest ("The ribbon is 46 centimeters longer.").

**MME3-08 · Polish · "Count by 100s, once for each meter."**
- **Where:** `units/ComparingUnitsLengthDifferences.tsx:570`, "Look at the units" step 1 hint (2–4 meters).
- **Rewrite:** "1 meter is 100 centimeters. Add 100 for each meter." This matches the feet hint ("Add 12 for each foot.") and drops the "once for each" idiom.

**MME3-09 · Polish · Unit 6 Test review "Correct answer: 4: 0, 5: 2, 6: 1"**
- **Where:** `units/LinePlotsAndGraphsTest.tsx:50` (correct answer) and `:53` (`builtText`, "Your answer"). This is the end-of-Test review list for the line-plot question (and in the Module Test).
- **Why:** "4: 0" is a bare number pair. A student reading the review may not see that it means "0 X's above 4".
- **Rewrite:** `` `${x}: ${answer[i]} ${answer[i] === 1 ? "X" : "X's"}` `` → "4: 0 X's, 5: 2 X's, 6: 1 X". Do the same in `builtText` for plots. The bar version ("Green 4, Red 6, Yellow 9") is fine.

## 4. What's working well

- **The bed step.** "Each stick is 1 meter long. The bed is almost 2 sticks long. That is about 2 meters." It uses short sentences, the voice says the same words, and "almost" matches the drawn sticks. No line says "2 meter sticks".
- **"Look at the units".** The typed step comes first ("How many inches are in 3 feet?"), with a clear hint ("1 foot is 12 inches. Add 12 for each foot.") and Show me ("12 + 12 + 12 = 36. 3 feet is 36 inches."). Step 3 asks "How many inches longer is Sam's stick?" in plain words.
- **Unit 4 hints point and don't tell.** Examples: "Count on 30 minutes by 5s. Does the minute hand pass 12?" and "Count on 15 minutes by 5s from 7:45. Where does the minute hand stop?" The on-the-hour Show me "It is 8:00. 0 minutes past 8." is clear.
- **Tap-step reasons are short and never say how many.** "Too many X's above 6. Tap an X to take it away." / "Look at 4 again. Count the cards that say 4." / "The Red row is too short. Read its bar again."
- **Color words.** Red, Blue, Green and Yellow are in their own colors in frames, prompts, stepper labels and boards. "How many votes for Red?" reads well.
- **Speech.** "ay em" / "pee em", sentence pauses kept, "1 cent", "blank o'clock". Nothing changes in other labs.

## 5. Out of my lane (for the curriculum checker)

- **Unit 5 "Check it":** the answer (the price) is always in the story on screen, so the step can be answered by copying it, whatever the hint says (MME3-03 fixes only the hint).
- **Unit 6 "Draw the bar graph" board:** in `r2-u6-practice-drawgraph-colors-820`, the purple ring around the first wrong row covers the end of the label "Green" at 820 px.
- **Unit 2 "Look at the units":** with the new typed step, a smallWins draw has 3 steps. It is the longest Practice item in the unit, so check that it doesn't slow the star pace.

## 6. Guideline gaps (proposed; not edited)

- **`math-language-traps.md` §1 (two meanings), add:** "**Minutes vs clock numbers.** In a time hint, say 'Start at 15 minutes', not 'Start at 15'; a bare 5 can be read as the clock number 5 (25 minutes) (from MG5 Measurement round 3, 2026-12-04; grades 1–3)."
- **`checklist.md` §5 (colors), add:** "A color word that names a row (Red, Blue, Green, Yellow) is in its own color or in plain ink. It is never in a different color, including the red of a wrong-answer line (from MG5 Measurement round 3, 2026-12-04; K–5)."
- **`checklist.md` §3, Giveaways row, add:** "A 'check it' step whose answer is already in the story must not have a hint that names that part of the story ('Do you get what it costs?') (from MG5 Measurement round 3, 2026-12-04; all grades)."

## 7. What I could not check

- Real iPad voices for "ay em" / "pee em", "X's", "I N", and "4: blank".
- The full help ladder in a browser (wrong, wrong, Show me, Try one like it) with the spoken text logged. I read the code and the `r2-*` screenshots.
- Whether the engine's Practice feedback can render a colored node (MME3-05 option a).
- Students' reactions.
