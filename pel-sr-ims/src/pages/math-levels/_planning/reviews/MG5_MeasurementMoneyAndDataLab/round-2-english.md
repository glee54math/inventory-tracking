# MG5 Measurement, Money & Data — Round 2 English review (2026-12-04)

- **Lab:** MG5 `MeasurementMoneyAndDataLab` (shell `MG5/MG5_MeasurementMoneyAndDataLab.tsx`, 6 units + Unit Tests + Module Test), after the round-1 fixes.
- **Round:** 2 (re-review). Reviewer: English checker. Read-only on source.
- **Grade assessed:** 2nd (2.MD.1–2.MD.10). Text a student reads alone is also held to the 1st-grade limits (behind students, English learners). Read-aloud is on (iPad, voice first).
- **Also reviewed (shared):** `shared/components/KCheck.tsx` tap to place (prompts, reasons, aria labels) and `shared/tts/mathSpeech.ts` (a.m./p.m., "1¢", "☐:00").
- **Read:** `round-1-english.md`, `round-1-merged.md`, `round-1-fixes.md`, `round-0-build.md`, `decisions-2026-12-04.md`, `vocabulary.md`, screenshots `r1-*` (bed steps, Unit 6 Check Q2/Q3 boards, Unit 4 Q4); grade-2 and grade-1 guideline files.
- **Script:** `node scripts/english-check.cjs --grade 2 <shell> <lab folder> shared/components/KCheck.tsx`: 640 strings, 42 flags, **0 task sentences over 12 words** (median longest sentence 5–6 words). The one "long" flag is the shell home page's strings run together. The other flags are taught words (*cents*, *whole*, *in all*, *whose*), plus the echo questions listed below.
- **Speech:** I bundled `mathSpeech.ts` with esbuild into the scratchpad and ran `speakableText` on the new lines. The outputs are quoted below.
- **Generated text:** I read every generator's pools and ranges at their smallest and largest values. The fixer's brute force (1,500 draws) already covers plurals and NaN.
- **IDs:** `MME2-nn`. Click paths assume Math → MG5 → *Measurement, Money & Data* → unit tab.

## 0. Status of round-1 English fixes

| ID | Status | Note |
|---|---|---|
| MME1-01 a.m./p.m. voice | **Fixed, new problem** | "a.m." is now one token. But the sentence's period is swallowed, so there is no pause ("…is A M After noon…"). "A M" may also be read "uh M" (MME2-01, -02). |
| MME1-02 plurals | Fixed | `unitWord`, `nCoins`, "1 vote", `plural("leaf")` = "leaves". |
| MME1-03 "1 tens" | Fixed | `tensWord` / `onesWord` everywhere. |
| MME1-04 a–l | Fixed | Every line is rewritten as given. |
| MME1-04 m (Unit 1 Look here) | **Partly** | The line no longer names "feet". It now says "Which units fit big things?", but *unit* is untaught in Unit 1 and *fit* is an idiom (MME2-04). |
| MME1-05 jump hints | Fixed | `LengthWordProblemsNumberLine.tsx:431, 446`. |
| MME1-06 Look-here targets | Fixed | |
| MME1-07 "start" two meanings | Fixed | |
| MME1-08 question before "finds it?" | Fixed | |
| MME1-09 "5s than 6s" | Fixed | |
| MME1-10 abbreviations | **Fixed, new problem** | The cards say "5 in." and the caption teaches it. The voice says a different sentence (MME2-20). |
| MME1-11 meter size | **Fixed, new problem** | The bed + meter sticks step is in. "2 meter sticks fit" can be heard as "two-meter sticks" (MME2-05). |
| MME1-12 *unit* in Unit 1 | **Partly** | The prompts are clean. The Look here still says "units". vocabulary.md says Unit 1 captions teach *unit*, but none do (MME2-04, -23). |
| MME1-13 – MME1-23 | Fixed | |
| MME1-24 category names | **Partly** | "votes for Red" and "The cats row has 6" are done. "Cats has more." / "Apples has the most." remain (MME2-19). |
| MME1-25 – MME1-31 | Fixed | |
| MME1-32 vocabulary.md | **Partly** | Rows are stale (MME2-23). |
| MME1-33 – MME1-39 | Fixed | |

**Totals:** 32 Fixed, 4 Partly, 3 Fixed but caused a new problem, 0 Not fixed.

## 1. Verdict

**Ready for wrap-up once the Minors are fixed: 0 Blocker, 0 Major, 18 Minor, 5 Polish.**
- Every round-1 Major is fixed.
- The new tap-to-place questions use short, clear wording.
- The new Unit 3 wording works ("What was there first?", "Add or take away?").
- The remaining problems are small:
  - The shared a.m./p.m. speech rule drops a sentence's period (no pause).
  - A few hints or explain lines put the next step's answer on screen.
  - One Practice title asks a different question than its story.
  - A few small wordings: "A tape", "faint", "Cats has more".

## 2. Scorecard

| Unit | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell | Strong (0%) | Strong | Strong | — | Strong | Strong |
| 1 Measure and Estimate | Strong (0%) | Strong | OK (*units* in Look here) | Strong | OK ("2 meter sticks") | Strong |
| 2 Two Units | Strong (0%) | Strong | Strong | Strong | Strong | OK (fact shown above its own question) |
| 3 Length Stories | Strong (0%) | OK ("A tape") | Strong | OK (title vs question; Test 4 sentences) | Strong | OK |
| 4 Time | Strong (0%) | Strong | Strong | Strong | OK (a.m. pause, "A M") | Strong |
| 5 Money | Strong (0%) | OK (echo question) | Strong | Strong | Strong ("1¢" = "1 cent") | OK |
| 6 Graphs + tap to place | Strong (0%) | OK ("Cats has more") | OK (*faint*) | Strong | OK (caption ≠ voice once) | OK (picture + board + 3-sentence prompt) |
| Module Test | Inherits the unit Tests | — | — | — | — | Strong |

## 3. Findings

### Shared speech (`shared/tts/mathSpeech.ts`)

The three new rules fire only where intended. Outside this lab, nothing in `src/pages/math-levels` has "a.m."/"p.m.", "¢" or "☐:" (checked with grep), so no other lab's speech changes. Tested outputs:
- "In 10 minutes, it is ☐:00." → "In 10 minutes, it is blank o'clock."
- "It is 4:00. 1 hour later, it is ☐:00." → "It is 4 o'clock. 1 hour later, it is blank o'clock."
- "A nickel is 5¢, not 1¢." → "…5 cents, not 1 cent." "11¢" and "21¢" still say "cents".
- "Use a pa.m. word" / "data.m.x" do not fire.

**MME2-01 · Minor · A sentence-final "a.m."/"p.m." loses its period: no pause between sentences**
- **Where:** `mathSpeech.ts:134` (`ampm` token `[apAP]\.[mM]\.` eats the final dot). It is heard in:
  - Unit 4 Key Idea (`TellingTime5Min.tsx:530`) "Before noon is a.m. After noon is p.m." → spoken **"Before noon is A M After noon is P M"**.
  - Unit 4 goal (`:525`) "Tell a.m. from p.m. Find the time a few minutes later." → "Tell A M from P M Find the time…".
  - Any future "…a.m. Then…".
- **Click path:** Unit 4 → Key Idea → speaker.
- **Breaks:** traps §8 (what the voice says); read-aloud must keep sentence breaks for listeners.
- **Fix (additive):** match `(?<ampm>[apAP]\.[mM])(?=\.)` and leave the last "." to the normal punctuation branch. In that branch, give the dot `spoken: ""` when the previous token is `ampm` and the next non-space character is lowercase, "?", "," or ")". Otherwise keep it as a pause. Expected: "Before noon is A M. After noon is P M." and "a.m. or p.m.?" unchanged.

**MME2-02 · Minor · Listen first · "A M" may be read "uh M"**
- **Where:** `mathSpeech.ts:206` (`spoken: … "A M" : "P M"`). These are the Unit 4 answer buttons (Check Q3, Practice "a.m. or p.m.?", Test).
- **Why:** this file already says that voices read a lone capital "A" before another word as the article "uh" (`isLetterA`, MG4 E1-09). That is why labels are spoken "ay".
- **Fix:** speak `"ay em"` / `"pee em"`, the same way `isLetterA` speaks "ay". Or listen once on an iPad before changing.

**MME2-03 · Polish · "4:☐" and "$☐" are read with a pause or a silent sign**
- "5 minutes later, it is 4:☐." → "…it is 4: blank." (Unit 4 Check Q1 step 3, `TellingTime5Min.tsx:104`; Time facts "It is 4:00. Half an hour later, it is 4:☐.", `:441`). It is understandable.
- Optional rule: a ":" between a digit and ☐ is silent ("4 blank").
- "$☐" drops "$" ("125¢ = $☐ and ☐¢" → "125 cents equals blank and blank cents"). The ratio frame is rendered with `MathText`, not ReadAloud, so this is probably never spoken. The Test prompt "How many dollars do the bills make? $☐" already says "dollars". No change needed unless the frame becomes spoken.

### Unit 1: Measure and Estimate Length

**MME2-04 · Minor · Look here uses untaught "units" and the idiom "fit" (MME1-04m / MME1-12, partly fixed)**
- **Where:** `MeasuringEstimatingLength.tsx:37`, LOOK.big. Shown on Check Q4 ("About how tall is a door?") after a miss.
- **Text:** "Look here. A bed is a big thing. Which units fit big things?"
- **Breaks:** checklist §3 Untaught words (*unit* is taught in Unit 2); traps §1 (idioms).
- **Rewrite:** "Look here. A bed is a big thing. How did we measure the bed?" This points at "about 6 feet" in the Watch without saying "feet".

**MME2-05 · Minor · "2 meter sticks fit" is heard as "two-meter sticks"**
- **Where:** `diagrams/scenesLength.tsx:213`, the Watch "Guess, then measure", last step. Screenshot `r1-u1-watch-bed-steps-1280`.
- **Text:** "A meter stick is 1 meter long. 2 meter sticks fit. That is about 2 meters."
- **Why:** by ear, "two meter sticks" can mean sticks that are 2 meters each. *Fit* is vague here.
- **Rewrite:** "A meter stick is 1 meter long. Put them along the bed: 1 meter, 2 meters. That is about 2 meters." (The work line "1 meter + 1 meter = about 2 meters" stays.)

**MME2-06 · Polish · A door is "long" in Practice and "tall" in Check**
- **Where:** `MeasuringEstimatingLength.tsx:439`. Practice "Guess the length" metric/customary step 2: "🚪 About how long is a door?". The Test does the same (`MeasuringEstimatingLengthTest.tsx:91`). Check Q4 says "About how tall is a door?".
- **Rewrite:** add a `verb: "tall"` to the door items in `logic.ts:24, 31` and use `About how ${it.verb ?? "long"} is ${it.name}?`.
- The Test explain at `:91` starts with lowercase ("a door is about…"). Use `cap(it.name)`.

### Unit 2: Two Units, and How Much Longer

**MME2-07 · Minor · The answer to step 2 is on screen during step 2 ("Look at the units")**
- **Where:** `ComparingUnitsLengthDifferences.tsx:529–530, 544, 550`. Click path: Unit 2 → Practice "Look at the units".
- **Problem:** step 1's hint always ends "1 foot is 12 inches." / "1 meter is 100 centimeters.". In the "smaller unit wins" draws (about 1 in 3), step 1's explain is "1 foot is 12 inches. So 20 inches is longer than 1 foot.". That line stays above step 2, which asks "How many inches are in 1 foot?".
- **Breaks:** checklist §3 Giveaways (a step's answer must not be printed above it).
- **Rewrite:**
  - Step-1 hint: "Look at the units, not just the numbers. Which unit is bigger?"
  - Step-1 explain (smallWins): `So ${smallT} is longer than ${bigT}.`
  - Keep the fact in step 2's explain and in the wrap-up (both are already there).

### Unit 3: Length Stories and the Number Line

**MME2-08 · Minor · The title "What was there first?" sits on a story that asks "How much did she get?"**
- **Where:** `LengthWordProblemsNumberLine.tsx:685` (title for both take-away kinds), story `:693`, prompt `:675`. Click path: Unit 3 → Practice "What was there first?" (about 1 in 4 of its draws).
- **Text:** title "What was there first?". Story "Zoe had 30 inches of ribbon. She got some more. Now she has 52 inches." Step "How much did she get? Add or take away?".
- **Why:** the heading asks for the start amount, which is given (30). A student who reads the heading first may answer 30.
- **Rewrite:** `title: kind === "hadNow" ? "How much did she get?" : "What was there first?"`. The Practice menu label can stay.

**MME2-09 · Minor · "A tape is 53 inches long." / "ties on a 24-inch piece" of tape**
- **Where:**
  - `THINGS` includes "tape": Practice `:396`, Test `LengthWordProblemsNumberLineTest.tsx:12`.
  - Used in `cutProblem` story `:546` ("A {thing} is …"), join template 3 `:517`, join template 2 `:514` ("ties on"), Test `cutQuestion` `:42`.
- **Why:** "a tape" reads as a cassette or video. You don't tie on tape. "24-inch piece" is a compound adjective with a number.
- **Rewrite:**
  - Drop "tape" from both `THINGS` lists, leaving ribbon, string, rope. Keep "the tape" in the compare pairs, which read fine.
  - Template 2: `{who} ties on <B>{b}</B> more {unit}. How long is it now?`

**MME2-10 · Minor · "Which number sentence finds it?" then "Jump back" for an add-on sentence**
- **Where:** `LengthWordProblemsNumberLine.tsx:592–594`, Practice "How much longer?", words-first half. When `right` is `b + ☐ = a`, the step shows "35 + ☐ = 62". Its hint says "Start at 62. Jump back 2 tens, then 7 ones." and Show me says "Jump back the tens, then the ones: 27."
- **Why:** the words contradict the sentence on screen. Unit 2 already switches its hint (`ComparingUnitsLengthDifferences.tsx:450`).
- **Rewrite:** when `right` is `b + ☐ = a`:
  - hint `` `Start at ${b}. Count on to ${a}: the tens, then the ones.` ``
  - showMe `` `${b} + ${a - b} = ${a}.` ``

**MME2-11 · Minor · Test "How much now?" (fragment)**
- **Where:** `LengthWordProblemsNumberLineTest.tsx:26`, Unit 3 Test Q1–Q2 (and the Module Test).
- **Text:** "Max has 35 inches of string. Max gets 24 more. How much now?"
- **Rewrite:** `` `${who} has ${a} ${unit} of ${thing}. ${who} gets ${b} more. How long is it now?` `` This matches Practice `:511`.

**MME2-12 · Minor · Test start-unknown stories are 4 sentences**
- **Where:** `LengthWordProblemsNumberLineTest.tsx:98–99` (the Test and the Module Test).
- **Text:**
  - "Zoe had some ribbon. She got 22 more inches. Now she has 52 inches. How much did she have at first?"
  - "Zoe had 30 inches of ribbon. She got some more. Now she has 52 inches. How much did she get?"
- **Breaks:** grade-2 Limits (word problem 2–3 sentences). Practice splits the question into the step; the Test can't.
- **Rewrite:** use compound sentences, which are grade-2 "yes":
  - "Zoe had some ribbon and got 22 more inches. Now she has 52 inches. How much did she have at first?"
  - "Zoe had 30 inches of ribbon and got some more. Now she has 52 inches. How much did she get?"

### Unit 4: Telling Time to 5 Minutes

**MME2-13 · Minor · The half-hour hint gives the answer**
- **Where:** `TellingTime5Min.tsx:442`. Practice "Time facts" (half), step 2 "It is 4:00. Half an hour later, it is 4:☐." (answer 30).
- **Text:** hint "Half an hour is 30 minutes. The minute hand goes to 6."
- **Breaks:** self-learning hints (point strongly, don't give it away); checklist §3 Giveaways.
- **Rewrite:** "Half an hour later, the minute hand is on 6. Count by 5s to it."

**MME2-14 · Minor · The a.m./p.m. Practice hint gives the minutes when the time is on the hour**
- **Where:** `TellingTime5Min.tsx:390`, Practice "a.m. or p.m.?", step 1 "What time is it? It is ☐ : ☐". It happens when m = 0 (about 1 in 12 draws).
- **Text:** "The minute hand is on 12. That is 0 minutes."
- **Rewrite:** "Read the hour hand. Where is the minute hand? It is the start of the hour."

**MME2-15 · Polish · "Is it morning or night?" while p.m. also means the afternoon**
- **Where:** `diagrams/scenesTime.tsx:247`, Watch tab "a.m. or p.m.", step 1. The p.m. activities include "plays after school" (3–5). The Practice hint says "Is it morning, or after noon?".
- **Rewrite:** "The clock says 7:15. Is it before noon or after noon?"

### Unit 5: Money

**MME2-16 · Minor · Echo question in the new typed step**
- **Where:** `MoneyWordProblems.tsx:657`, Practice "Cents to dollars", step 1 (new, MMC1-09).
- **Text:** "125¢ is how many dollars and cents?" (script flag: echo-question). Round 1 fixed the same pattern in the Test (MME1-18).
- **Rewrite:** "How many dollars and cents is 125¢?"

### Unit 6: Line Plots and Graphs, and tap to place (`KCheck.tsx`)

The tap-to-place wording is short and clear:
- "Tap above a number to put an X. Tap an X to take it away."
- "Too many X's above 6. Tap an X to take it away."
- "Then tap Done."

The reasons never say how many (`tapBoardWhy`, `KCheck.tsx:840–848`).

**MME2-17 · Minor · "Check its number again" when the bar comes from pictures**
- **Where:** `KCheck.tsx:847`, `tapBoardWhy`, bars without `icons`. Where it shows:
  - Unit 6 Check Q3 (Grapes / Pears bars from a picture graph)
  - Practice "Draw the bar graph" (picture graph → bars)
- **Text:** "The Pears bar is too short. Check its number again." There is no number. The student counts pictures.
- **Rewrite (shared, generic):**
  - Bars: `` `The ${nm} bar is too short. Count again.` ``
  - Rows (`icons`): `` `The ${nm} row is too short. Read its bar again.` ``
  - Optional: a spec field `from?: "pictures" | "bars"` for a more exact line.

**MME2-18 · Minor · "faint" is not a grade-2 word**
- **Where:** `LinePlotsAndGraphs.tsx:170` "Copy the faint X's: 1 X for each card." and `:212` "Copy the faint bars: Grapes 5, Pears 2.". This is Check Q2/Q3, the show-it after misses.
- **Rewrite:**
  - "Tap on the light X's: 1 X for each card."
  - "Tap to match the light bars: Grapes 5, Pears 2."
  - The ghost cells are drawn light with a dashed edge (`KCheck.tsx:936–937, 1007–1009`).

**MME2-19 · Minor · Category name + "has" ("Cats has more.")**
- **Where:**
  - `LinePlotsAndGraphs.tsx:279` Check Q4 step 2 praise "Yes! Cats has more."
  - `:535` Practice picture graph "most" explain `${name} has the most.` ("Apples has the most.")
  - `:712` Practice "In all" step 2 explain "Fish has 3. Birds has 5."
  - `LinePlotsAndGraphsTest.tsx:112` Test explain "Apples has 7."
- **Breaks:** grade-2 Grammar (subject–verb agreement). Round 1 already changed the Check line to "The cats row has 6." (MME1-24).
- **Rewrite:**
  - Praise: "Yes! The cats row has more."
  - Explains: `` `${name}: ${n}. That is the most.` `` / `` `${a.name}: ${a.n}. ${b.name}: ${b.n}.` ``
  - Color rows still read well as "Red has the most."

**MME2-20 · Minor · Caption ≠ spoken line (the first line-plot step)**
- **Where:** `diagrams/scenesData.tsx:46`. This is the Unit 6 Watch "Make a line plot" step 1, and the first frame of every Practice "Make a line plot" picture.
- **On screen:** `We measured 7 pencils. "in." is short for inches.`
- **Spoken:** "We measured 7 pencils. The cards show the lengths in inches."
- **Why:** the caption and the voice must match (highlighting follows the words). The short form is taught only to students who read.
- **Rewrite:** caption: `We measured 7 pencils. The cards say "in." That is short for inches.` and `speak`: "We measured 7 pencils. The cards say I N. That is short for inches."
- Also, the `place` step (`:53`) speaks the data list, which is not on screen. Add it to the caption ("Each pencil gets 1 X above its length: 5, 6, 6, 7.") or drop it from `speak`.

**MME2-21 · Polish · "How many apples?" on a graph of votes**
- **Where:** `LinePlotsAndGraphs.tsx:217`, Check Q3 step 2 (the key says "Each picture is 1 vote."). Praise "Yes! 7 apples.".
- **Rewrite:** "How many votes for apples?" and "Yes! 7 votes."

**MME2-22 · Polish · Board aria labels**
- **Where:** `KCheck.tsx:990`, "Make Pears 3 long" / "Take one away from Pears" (screen readers only).
- **Rewrite:**
  - Bars: `` `Make the ${nm} bar ${j + 1} long` `` / `` `Take a box away from the ${nm} bar` ``
  - Picture rows: `` `Put ${j + 1} pictures in the ${nm} row` ``

### Vocabulary list

**MME2-23 · Minor · `vocabulary.md` is partly stale** (`_planning/Grade-2/MeasurementMoneyAndDataLab/vocabulary.md`)
- **Unit 1 "unit" row:** says *unit* is taught by "Watch 'Guess, then measure' captions". No Unit 1 caption says "unit". After MME2-04 the word is not used in Unit 1 at all, so move it back to Unit 2 (the Watch "Smaller units? You need more of them.").
- **Unit 1 "foot / feet" row:** "Where it's used" says Practice "Which unit fits best?". The prompt is now "Inches or feet?" (MME1-12).
- **Add (Unit 3):** "How much did she get?" (the change-unknown story, r1).
- **Add (Unit 6):** "light X's / light bars" (show-it on the tap boards, after MME2-18). Also "draw the bar graph / draw the picture graph" (Practice "Draw a graph" titles).
- **Add (Unit 5):** "Check it: N¢ + N¢ = ☐¢" (Practice change, step 2).

## 4. What's working well

- **Length:** 0 of 248 task sentences are over 12 words. The new tap prompts are 3 short sentences each.
- **New Unit 3 wording:** "Add or take away?" with "Does the rope get longer or shorter?" is a good situation-first hint, with no keyword. "How much did she have at first? Add or take away?" puts the question first, as the round-1 fix asked.
- **Money with zeros:** "No dimes. That is 0 tens." and "There are no dimes. Keep the 0 in the tens place." are clear and tie to place value.
- **Generated plurals:** all clean (1 inch / 1 foot / 1 coin / 1 vote / 1 ten / 1 one / leaves).
- **Coin and hour words:** color-matched (CoinWord in Check Q2/Q4 and Practice compare).
- **Speech:** "blank o'clock" and "1 cent" are read right. The rules can't fire in other labs.

## 5. Out of my lane (for the curriculum checker)

- **Unit 2 trap step 2:** after step 1, "How many inches are in 1 foot?" is a recall question with the fact visible (MME2-07). Consider asking it before the comparison, or as its own bucket.
- **Unit 4 Time facts half:** step 2 only re-applies step 1's 30. A start time that isn't :00 (e.g. 4:15 → half an hour later) would make it a real 2nd step.
- **Unit 6 Practice "Make a line plot":** still shows two number lines (picture and board), as the fixer noted.

## 6. Guideline gaps (proposed; not edited)

- **`math-language-traps.md` §8:** "**Abbreviations with a final dot** (a.m., p.m., in.): when the speech code reads the short form as words, keep the sentence's period as a pause. 'Before noon is a.m. After noon is p.m.' must not run together (from MG5 Measurement round 2, 2026-12-04; all grades)."
- **`checklist.md` §3, Giveaways row, add:** "A step's explain line stays on screen above the next step. It must not hold the next step's answer (e.g. '1 foot is 12 inches' above 'How many inches are in 1 foot?') (from MG5 Measurement round 2, 2026-12-04; all grades)."
- **`checklist.md` §2 (word problems):** "A Practice title is a question too. It must ask the same thing as the story (from MG5 Measurement round 2, 2026-12-04; all grades)."

## 7. What I could not check

- Real iPad voices for "A M" / "P M" (MME2-02), "blank o'clock", "X's".
- The Practice and Test tap boards in a browser. I read the code and the Check screenshots `r1-u6-*`.
- Students' reactions.
