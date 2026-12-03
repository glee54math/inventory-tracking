# MG3 Measurement, Time and Data — English check, anim round 1 (2026-12-02)

- **Reviewer:** math-lab-english-checker (Claude, while Mr. Lee was away)
- **Scope:** the new Explore moving-picture text (all 4 units, side-by-side pairs + Unit 2's 3rd tab),
  "Now you try" lines, Key Ideas and goals, and the rebuilt Check for Understanding (prompts, nudges,
  why lines, show-it, praise, Look-here lines, twins, follow-up steps). Practice / Test / shell text
  was **scanned only** (section 4: what is owed, counts + worst examples, no full rewrites).
- **Grade assessed:** 1st (1st-grade first-timers + behind 2nd graders, iPad, audio-first). Read-alone
  limits checked against **grade-K.md** (next-younger). Spoken sentence limit 10 words.
- **Files:** `MG3/MG3_MeasurementTimeAndDataLab.tsx`, `MG3/MeasurementTimeAndDataLab/` (units + diagrams),
  `shared/anim/ClockPlayer.tsx`, `shared/anim/MeasurePlayers.tsx` (MeasurePlayers is MK3's moved code;
  MG3 uses only its `beat` / `PlayProps`, so no MG3 student text comes from it).
- **Earlier-lab words checked:** MK3 Measurement & Classifying and MG2 Add/Subtract within 20 (`LAB_NEEDS`),
  and their own needs (MK1, MG1). From them: *longer/shorter, longest/shortest, fewest/most, extras,
  match them up, line them up, sticks out, compare, count on, in all* are already taught.
- **How the voice was simulated:** read every caption through `spokenCaption` (shared/anim/voice.tsx)
  and `mathSpeech.ts` (`7:00` → "7 o'clock", `7:30` → "7 30"; a bare `:00` is not a clock token).
  Not heard on a real iPad.

---

## 1. Verdict

The new Explore and Check text is short, plain and mostly at a 1st-grade level (about 1% of
sentences over 10 words, against 43% in the old Practice/Test). **Two Blockers:** Unit 3 Check 5 asks
"How many minutes?", and nothing in Explore says "minutes" or "30". Unit 2 tells students to "count the
marks", but the ribbon has one mark fewer than its length. Eight Majors follow, mostly a few word choices:
*has not got to*, *overlaps*, *measured*, "which number is the shortest", unnamed "Which is longer?",
and word-only buttons that are never spoken. Practice and Test still use the old words (*hour hand,
overlap, unit tiles, category, DIFFERENCE*), so a student who passes the Check meets new names there.

**Counts: Blocker 2 · Major 8 · Minor 12 · Polish 4 (26 findings).**

## 2. Scorecard

New text = Explore + Now you try + Key Idea + Check. "Owed" = the old Practice/Test, which hasn't been rewritten yet.

| Unit | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| U1 Comparing & Ordering Length (new) | Strong (1 of 97 over, 1%) | OK | Weak ("which number is the shortest") | OK (no story problems; "Which is longer?" unnamed) | Weak (name buttons not spoken) | Strong |
| U2 Measuring with Units (new) | Strong (1 of 67, 1%; a counted list) | Weak ("is measured" passive) | Weak ("marks", "No overlaps", "measured") | n/a | OK | Strong |
| U3 Telling Time (new) | Strong (1 of 89, 1%) + Key Idea 13 w | Weak ("has not got to" ×7) | Weak ("minutes" untaught) | n/a | OK (`:00` alone) | Strong |
| U4 Organizing Data (new) | Strong (0 of 55) | Strong | OK ("line them up" vs MG2's "match them up") | Strong (compare, difference unknown: 1st-grade type) | OK | Weak (left side speaks about 30 captions) |
| Practice, all units (owed) | Weak (about 43% of task strings over; worst 27 w) | Weak (passive, *if*, *even though*, NOT) | Weak (*hour hand, overlap, category, difference, classmate, analog*) | Weak ("If 2 more … were added", "How can … if …") | Weak (39 dash asides, `>` between names) | Weak |
| Unit Tests + Module Test (owed) | Weak (worst 24 w) | Weak | Weak (*hour hand, unit tiles, units long, digital*) | Weak | Weak | Weak |
| Shell (owed) | Weak (hero 22 w; Practice note 17 w) | OK | Weak (*cumulative, mastery, information*) | n/a | OK | OK |

---

## 3. All findings

### All units

**E1-01 · Major · Word-only Check buttons are never spoken**
- **Where:** `KCheck` reads the question head only (`QuestionHead`, KCheck.tsx:93); the choice buttons are
  not in it. Word-only picks: U3 Q1 + twin (`TellingTime.tsx:83-86, 98, 108`: "The short hand" / "The long
  hand"); U1 Q1 (`ComparingOrderingLength.tsx:73`: Feather / Toothbrush / Key), U1 Q2 + twin (`:87, :97`);
  U4 Q4 (`OrganizingData.tsx:99`: Apples / Bananas / Grapes). (U1 Q4 names its two choices in the prompt; see E1-13.)
- **Breaks:** checklist §3 → Voice ("Word-only answer buttons must be spoken", from MK3); MK3 D7 / MK4 E1-01
  (Blocker in K). Major here, not Blocker: each button's color matches its row or hand, so a non-reader can
  match by color. A 1st grader still has to read "Toothbrush".
- **Rewrite** (put the choices in the prompt, in button order; don't edit shared KCheck):
  - U3 Q1: "Which hand tells the hour? The short hand or the long hand?"
  - U1 Q1: "Which one is longest? Feather, toothbrush or key?"
  - U1 Q2: "They start in different places. Which is longer, the marker or the feather?" · twin: "Try these. Which is longer, the crayon or the ribbon?"
  - U4 Q4: "Which row has the fewest? Apples, bananas or grapes?"

**E1-02 · Major · Practice and Test use different names for what Explore/Check just taught (owed)**
- **Where:** about 15 student strings say *hour hand* and 8 say *minute hand* (e.g. `TellingTime.tsx:51` "drag the
  thick hour hand", `TellingTimeTest.tsx:104` "Drag the hour hand until the clock matches"); about 15 say
  *overlap(s)/overlapping* (`MeasuringWithUnits.tsx:223, 248, 253, 257`, `MeasuringWithUnitsTest.tsx:24, 56, 77, 90-92`);
  8 say *unit tiles / units long* (`MeasuringWithUnitsTest.tsx:24` "How many units long is the ribbon?"); 9 say
  *category* and 8 say *chart* (Unit 4).
- **Breaks:** english-learners.md → "Several words for one idea in the same unit"; checklist §3 "Untaught words"
  (a Test item a student must understand: "Drag the hour hand" — Explore only ever says "short hand").
- **Rewrite:** one word per idea across the whole unit: *short hand / long hand*, *on top* (not overlap),
  *tiles* / "*N* tiles long" (not units), *row / picture graph* (not category / chart). Part of the owed
  Practice/Test rewrite (section 4).

**E1-03 · Minor · Needs the user's decision · Unit titles use later-grade words**
- **Where:** `ComparingOrderingLength.tsx:461` "Comparing and Ordering Length", `MeasuringWithUnits.tsx:271`
  "Measuring Length with Units", `TellingTime.tsx:409` "Telling and Writing Time", `OrganizingData.tsx:379`
  "Organizing and Interpreting Data". Shown on the home carousel and the Continue button.
- **Breaks:** checklist §3 "Untaught words … check titles too"; grade-1.md → Math words (*interpreting,
  organizing, units* aren't 1st-grade words).
- **Rewrite (if the plan's titles may change):** "Compare Lengths" · "Measure with Tiles" · "Tell Time" ·
  "Sort and Read Picture Graphs".

### Unit 3 — Telling and Writing Time

**E1-04 · Blocker · Check 5 asks for "minutes", and Explore never teaches minutes or 30**
- **Where:** `TellingTime.tsx:206` prompt "The long hand is on 6. How many minutes is that?" (answer 30);
  `:211` why for 6: "The hand points at 6. Half past is 30 minutes." (this **states the answer**); why for 0:
  "That is the long hand on 12. This one is on 6." (unclear: which "that"?).
- Neither moving picture says "minutes" or "30". The only 30 is the digital 5:30 / 8:30 under the clocks,
  which is never spoken. "Minutes" appears only in the Key Idea ("The long hand tells the minutes.").
  1.MD.3 is hours and half-hours; the grade-1 word list has *o'clock, half-hour*, not *minutes*.
- **Breaks:** checklist §3 "Untaught words" (the answer depends on it) and "Giveaways" (a wrong-answer
  message must not state the answer); builder → "A wrong-answer message must not state the answer".
- **Rewrite (Needs the user's decision; builder Choice 3):**
  - (a) **Drop Q5.** Unit 3 is then 2 typed of 4 (50%, still ≥ 40%). Simplest.
  - (b) **Keep it typed, without "minutes":** prompt "The long hand is on 6. Finish the time: 11:☐"
    (spoken "11 blank"), answer 30; nudge "Long hand on 6 is half past."; why 6: "That is where the long
    hand points. Look at the time under the clock in Explore."; why 0: "Long hand on 12 is o'clock. This one is on 6."
    To teach it, add this to HourSweepPlayer step 4 (`ClockPlayer.tsx:168`): "Half past 5. It is 5:30."
    (spoken "5 30"). Recommended: (b) if the user wants the digital :30 taught, otherwise (a).

**E1-05 · Major · "has not got to" (7 places), plus the unclear "It is still 8"**
- **Where:** `ClockPlayer.tsx:209` caption "It has not got to 9. It is still 8."; `TellingTime.tsx:71` Look
  here "Has the short hand got to the next number?"; `:156` nudge "Has the short hand got to 5 yet?"; `:157` why
  "…It has not got to 5."; `:170` why "It has not got to 5. It is still 4."; `:253` example line "At half past,
  the short hand has not got to the next number." (12 words); Key Idea `:418-419` (13 words).
- **Spoken:** "It has not got to nine" can be heard as "it doesn't **have to**" (*got to* = *must* in
  everyday speech). The present perfect with a negative is hard for 1st graders. *Got to* is also British
  usage (American: *gotten to*). "It is still 8": *it* could mean the clock, the hand or the time, and it
  isn't 8 o'clock.
- **Breaks:** english-learners.md → phrasal verbs and idioms; grade-1.md → Grammar (negatives); traps §1
  (double meanings).
- **Rewrite** (use "on", the word the unit already uses for both hands):
  - Caption: "It is not on 9 yet. The hour is still 8."
  - Look here (`:71`): "Look here. The short hand is not on 9 yet." (Explore's number, not the Check's)
  - Q3 nudge: "Look at the short hand. It is not on 5 yet."
  - Q3 why 5: "The short hand is not on 5 yet." · follow-up why 5:30: "The short hand is not on 5 yet."
  - Example line (`:253`): "Half past 8. The short hand is past 8. The hour is still 8."
  - Key Idea: "At half past, the short hand is between two numbers. The hour is the one it just passed."
  - Showtext/praise "It is still 4." → "The hour is still 4."

**E1-06 · Major · Check 1 twin asks "Which hand tells the minutes?"**
- **Where:** `TellingTime.tsx:108` (+ showText `:114`, praise `:115`, Key Idea `:415`).
- "Tells the minutes" is only in the Key Idea text. No caption says it, and it is the twin's whole question.
- **Breaks:** checklist §3 "Untaught words".
- **Rewrite:** keep the twin on the same idea, with the answer on the other button. Prompt "Which hand tells
  the hour? The long hand or the short hand?" (10:00), options in the order [long, short], answer short. Key
  Idea line 1 becomes "The short hand tells the hour. The long hand shows o'clock or half past." If
  the user wants *minutes* taught in 1st grade, add a HourSweep caption "The long hand tells the minutes."
  instead (then E1-04 (b) can say minutes too).

**E1-07 · Minor · "near 9" / "near 5" doesn't match the picture**
- **Where:** `ClockPlayer.tsx:205` "The short hand is near 9."; `TellingTime.tsx:157` "The short hand is near 5."
- At half past the short hand is exactly halfway, so it is just as near 8. Saying "near 9" puts the trap's
  wrong idea in the voice. The left picture already says "between 5 and 6".
- **Breaks:** checklist §3 "Text vs. picture".
- **Rewrite:** "The short hand is past 8." (then E1-05's "It is not on 9 yet. The hour is still 8.").

**E1-08 · Minor · A bare ":00" is read as "zero zero"**
- **Where:** `TellingTime.tsx:141` why "The long hand is on 12. That is :00."; `:196` twin why ":00 is o'clock. Look at the long hand."
- mathSpeech only speaks `h:mm` as a time; a bare `:00` falls through to the number "00".
- **Breaks:** traps §8 (symbols the voice must say).
- **Rewrite:** `:141` "Long hand on 12 is o'clock." · `:196` "Look at the long hand. On 12 is o'clock."
  (Not "2:00 is 2 o'clock": the voice reads that as "2 o'clock is 2 o'clock".)

**E1-09 · Minor · Retry reasons written as questions (KCheck)**
- **Where:** `TellingTime.tsx:127` nudge "Look at the short hand. Where does it point?"; `:156` "Has the short
  hand got to 5 yet?" (see E1-05); `OrganizingData.tsx:100` why for Bananas "Not yet. Count each row. Which is the smallest number?"
- **Breaks:** checklist §3 "Retry reasons" (the reason plays right before the retry question; a question
  there sounds like a second question).
- **Rewrite:** "Look at the short hand. See where it points." · "Not yet. Count each row. Find the smallest number."

**E1-10 · Minor · "Watch the long hand go around." while it goes only halfway**
- **Where:** `ClockPlayer.tsx:164` (step 3: the long hand moves 12 → 6, then stops for "Half past 5").
- **Breaks:** checklist §3 "Text vs. picture".
- **Rewrite:** "Watch the long hand move." (the example line `TellingTime.tsx:245` "The long hand goes around."
  can stay: by the end it has gone all the way around).

**E1-11 · Polish · "hand" is a new meaning of an everyday word**
- **Where:** HourSweepPlayer goes from "5 o'clock." straight to "The short hand is on 5." (`ClockPlayer.tsx:155-158`).
- **Breaks:** traps §1 (everyday word, math meaning).
- **Rewrite:** step 0: "5 o'clock. A clock has two hands." (7 words), then go on as now.

### Unit 1 — Comparing and Ordering Length

**E1-12 · Major · "Which number is the shortest?" asks about a numeral, not a bar**
- **Where:** `ComparingOrderingLength.tsx:115` Q3 "Line them up in your head. Which number is the shortest?"
  (answer 2); `:162` Q5 "Line them up. Which number is the longest?" (answer 3).
- A 1st grader hears "the shortest number" and thinks of the numeral (1 is "smallest"). In Q5 that wrong
  idea gives the right answer (3 is the biggest number), so the question can't tell the two apart. "Line
  them up in your head" is an idiom. "Line them up." (Q5) asks for something the student can't do on screen.
- **Breaks:** traps §1 (double meaning); grade-1.md → Watch for; checklist §3 "Loaded questions" (don't tell
  the child to do what they can't do / the picture does).
- **Rewrite:** Q3 "Which one is shortest? Type its number." · Q5 "Which one is longest? Type its number."
  Nudge Q3 (`:118`, 11 words) → "They start in different places. Look at the starts too."

**E1-13 · Major · "Which is longer?" doesn't say which two**
- **Where:** `ComparingOrderingLength.tsx:127-129` "The ribbon is longer than the string. The string is longer than
  the key. Which is longer?"; twin `:150-152` "… Which is shorter?"
- By ear, the last two things the child heard were the string and the key, so "Which is longer?" sounds like
  it asks about them (answer "the string", which isn't a button). Grade-1 students can follow two *than*
  sentences, but the question has to name its two things.
- **Breaks:** traps §4 (comparison language); grade-1.md → Grammar (a pronoun or gap must point back one sentence only).
- **Rewrite:** "…Which is longer, the ribbon or the key?" · twin "…Which is shorter, the pencil or the crayon?"
  (This also speaks the choices; see E1-01.)

**E1-14 · Minor · The twin's show-it turns every comparison around**
- **Where:** `:158` "The crayon is shorter than the string. The string is shorter than the pencil. So the crayon is shorter."
- The prompt said *longer than* twice; the show-it flips both to *shorter than*. Three flipped
  comparisons in a row is a lot to follow by ear.
- **Rewrite:** "The pencil is longer than the string. The string is longer than the crayon. So the crayon is shorter."

**E1-15 · Polish · small wording**
- `MovingPictures.tsx:148` "Is the carrot longer than the marker? They are far apart." → "Is the carrot longer
  than the marker? We can't move them." (says why the string is needed; check against the picture).
- "Line up the starts" (`:107`, Key Idea, Look here) works with the bars sliding, but *starts* as a noun is
  unusual. Optional: "Make them all start at the line." (7 words). Keep it if the user likes the short form.

### Unit 2 — Measuring Length with Units

**E1-16 · Blocker · "Count the marks" gives the wrong number**
- **Where:** `MeasuringWithUnits.tsx:69` follow-up "Count the marks on the ribbon. How many tiles long is it?"
  (answer 9); `:91` Q3 "These tiles go on top of each other. Count the marks. How long is the ribbon?" (answer 11);
  nudges `:73` "Count the spaces between the marks." and `:94` "…the marks on the ribbon."; whys `:74`, `:95`.
- `TileRow` draws `len − 1` marks inside the ribbon (`MovingPictures.tsx:198`), plus two dashed end lines that
  run the full height. A child who does what the prompt says counts 8 (or 10 with the ends) on the 9 ribbon,
  and 10 (or 12) on the 11 ribbon. The nudge then says "count the **spaces**", and in this unit a space
  between tiles is a **gap** (Practice hint `:253` "Look at the spaces between tiles"). No Explore picture
  shows or says "marks".
- **Breaks:** checklist §3 "Text vs. picture" and "Untaught words"; english-learners.md (one word per idea:
  *spaces* = *gaps*).
- **Rewrite:** call the pieces **parts** and teach them once in Explore:
  - Gaps side, after the recount (`MovingPictures.tsx:264`): "No gaps. The ribbon is 8 tiles long. It has 8 parts." (ticks on)
  - Follow-up: "Count the parts of the ribbon. How many tiles long is it?" · nudge "Count each part one time."
  - Q3: "These tiles go on top of each other. Count the parts of the ribbon. How many tiles long is it?"
  - why 13 "Some tiles are on top. Count the parts of the ribbon." · why 10/8 "Count every part, to the end."
  (Needs the user's decision only if he'd rather drop the marks and ask Q3 another way.)

**E1-17 · Major · "No overlaps." in the On top example**
- **Where:** `MovingPictures.tsx:264` last caption of the 3rd tab: "No overlaps. The ribbon is 6 tiles long."
- The only time the voice says *overlap*, and the builder's own vocabulary list says "Not 'overlap' in student text".
- **Breaks:** english-learners.md (one word per idea); vocabulary.md.
- **Rewrite:** "None on top. The ribbon is 6 tiles long."

**E1-18 · Major · "Which one is measured the right way?"**
- **Where:** `MeasuringWithUnits.tsx:105` (Q4, three picture buttons).
- Passive voice (grade-1 "not yet"); *measure* is never said in Explore (only in the goal text); *right*
  means "correct" here, while the old Practice says "far-right edge" and "furthest right".
- **Breaks:** grade-1.md → Grammar (passive); checklist §3 "Untaught words", traps §1 (*right*).
- **Rewrite:** "Which one has the tiles end to end?" (*end to end* is the Explore word; the student still has
  to see the gaps and the tiles on top.)

**E1-19 · Minor · Use the taught sentence frame "N tiles long"**
- **Where:** `:57` "These tiles have gaps. Is 6 the right length?"; twin `:79` "Now these tiles. Is 3 the right
  length?"; Q3 `:91` "How long is the ribbon?"
- Explore says "The ribbon is 7 tiles long." every time. "The right length" adds *right* and *length*.
- **Rewrite:** "These tiles have gaps. Is the ribbon 6 tiles long?" · "Now these tiles. Is the ribbon 3 tiles long?" · Q3 as in E1-16.

**E1-20 · Polish · "That count is wrong."**
- **Where:** `MovingPictures.tsx:257` (gaps and on top).
- **Rewrite:** "Look at the gaps. 5 is not right." / "Look at the tiles on top. 9 is not right." (the CFU show-it already says "6 is not right.")

### Unit 4 — Organizing and Interpreting Data

**E1-21 · Minor · "Line them up" over rows that are already lined up**
- **Where:** `OrganizingData.tsx:37` Look here "Look here. Line them up. Count the extras."; `:69` nudge "Line them
  up. Count only the extra apples."; `:144` example line "Line up two rows. Count the extras. Then count them
  all."; Key Idea `:385` "Line up two rows."
- The picture graph rows already start at the same place. MG2, the lab this one needs, changed this exact
  line to **"match them up"** (MG2 vocabulary: "u456 E1-01: was 'line them up', said over rows already lined up").
- **Breaks:** checklist §3 "Loaded questions" ("Line them up." over rows already lined up → "Look at…"); MG2 vocabulary.
- **Rewrite:** "Look here. Match them up. Count the extras." · "Match them up. Count only the extra apples." ·
  "Match up two rows. Count the extras. Then count them all."

**E1-22 · Minor · "Look at the extras." is said before anything is ringed**
- **Where:** `MovingPictures.tsx:419` (MorePlayer step 1; `counted` is 0 there, so the ring is empty).
- **Breaks:** checklist §3 "Text vs. picture".
- **Rewrite:** ring all the extras at step 1, or say "Each dog matches a cat. Look at the extra cats." (9 words).

**E1-23 · Minor · Needs the user's decision · "Stars" as a data group**
- **Where:** `OrganizingData.tsx:20` theme Circles / Squares / **Stars ⭐**; it's the starting theme of Now you
  try (`:152`), whose read-aloud tally says "⭐ Stars: 2" (spoken "star Stars 2"), and Practice uses it too.
- The voice and ⭐ mean "you earned a star" everywhere else (Honest stars rule).
- **Suggested swap:** "Hearts ❤️" or "Triangles 🔺".

**E1-24 · Minor · The left (Sort) picture speaks about 30 captions before the right side gets its turn**
- **Where:** `MovingPictures.tsx:344-397` with `PET_ORDER` (14 things): "Watch me sort." + 14 landing words
  + 14 counted numbers + "Cats 7. Dogs 2. Birds 5."
- **Breaks:** checklist §5 (screen load: how much a student must hear before acting).
- **Rewrite:** fewer things (e.g. cats 5, dogs 2, birds 3), or say only the first 3 landings and let the
  rest land quietly. Leave the numbers for the curriculum checker to choose.

**E1-25 · Polish**
- `:106` show-it / praise "Grapes has the fewest." → "The grapes row has the fewest."
- `:79` "How many fruits in all?" → "How many in all?" (the picture says what they are).
- `MovingPictures.tsx:428` "Count them all: 14 in all." → "14 pets in all."

### Shell

**E1-26 · Minor · Shell lines (old text, owed)**
- `MG3_MeasurementTimeAndDataLab.tsx:87` hero (22 words, *information*): → "Compare lengths. Measure with tiles. Tell time. Sort and count."
- `:279` "Practicing one type is great for extra reps, but only Mixed problems count toward your mastery stars." (17 words)
  → "Only Mixed problems give stars."
- `:404` "20 cumulative questions covering every unit … — 5 from each." → "20 questions. 5 from each unit."

---

## 4. Practice and Test: what is owed (scan only)

Script run (`node scripts/english-check.cjs --grade 1 … --all`): 102 flags in all. **About 93 are in
old Practice/Test text** (Practice: U1 21, U3 18, U2 12, U4 12; Tests: U2 14, U1 7, U3 7, U4 2), 3 in the
shell, 4 in old diagram labels, and 2 in the new text (two Key Idea sentences). Task strings are 44 of 103
over the limit (43%); after-answer strings 20 of 45 (44%).

| What | About how many | Worst examples |
|---|---|---|
| Over 10 words | about 64 | `TellingTime.tsx:334` (27 w) "Even though the hour hand looks closer to N, is this time still inside the N o'clock hour, or has it already become the N o'clock hour?" · `TellingTimeTest.tsx:83` (24 w) · `MeasuringWithUnitsTest.tsx:57` (21 w) "The gaps wasted room real tiles would have filled — …" |
| Dash asides (—) | 39 | `ComparingOrderingLength.tsx:357` "Don't just look at the far-right edge — look at how far each bar stretches from its OWN start." |
| Old names for taught ideas | *hour/minute hand* about 23, *overlap* about 15, *unit tiles/units* 8, *category* 9, *chart* 8, *analog/digital* 5 | `TellingTimeTest.tsx:104` "The digital time is N. Drag the hour hand until the clock matches." (E1-02) |
| Later-grade words | *difference* 4, *even though* 6, *necessarily*, *cumulative*, *classmate* 5, *(mis)laid*, *double-covered ground* | `OrganizingData.tsx:323` "Don't just answer with how many N there are — find the DIFFERENCE between the two counts." |
| Not-yet grammar | passive 8, *if* 2, relative clause 1, NOT-questions 2, "How can … if …" / "How do you know, since …" 3 | `OrganizingData.tsx:359` "If 2 more N were added, what would the new total be?" · `ComparingOrderingLength.tsx:361` "How can N be the longest if N's bar reaches further to the right?" |
| Shouted words | 19 (SHORTEST, LONGEST, OWN, DIFFERENCE, EARLIER, IN ALL…) | lowercased by the voice; bold instead |
| Voice | `>` between names (U1 wrap-up `:440`, Test `:122`: "Carrot is greater than string"); "→" chain (`:324`); *right* = side and = correct in one unit (6 "far-right / furthest right") | |
| Logic / why questions (K–1: none) | U1 "How do you know, since…" (`:435`), "Can't tell — they were never shown together"; U2 "Is that measurement correct?" / "What's the mistake?" | |

A full rewrite of Practice/Test is needed, using the new Explore words (E1-02). No line-by-line
rewrites here.

---

## 5. Word choices the builder asked about

| Choice | Verdict | Why |
|---|---|---|
| **short hand / long hand** (not hour / minute hand) | **Keep** for grade 1 | You can see it, the words are easy to decode, and the colors match. Add "tells the hour" once in a caption (now it's only in the example line and Key Idea). Don't ask about *minutes* in 1st grade (E1-04, E1-06). MG5 (2.MD.7, five-minute times) can introduce *hour hand / minute hand* as "the short hand is the hour hand". Practice/Test must switch (E1-02). |
| **o'clock** | **Keep** | It's the standard's word (1.MD.3 list in grade-1.md), the picture shows it, and the voice already reads 7:00 as "7 o'clock". |
| **half past** | **Keep** | grade-1.md: "an idiom; show the clock" — it is shown every time. Use it instead of Practice's "half hour" titles. |
| **has not got to** | **Replace** | "got to" = "must"; British; negative present perfect (E1-05). Use "is not on 9 yet". |
| **on top** (not overlap) | **Keep** | Plain, visual, matches "None on top." Fix the one slip "No overlaps." (E1-17) and Practice/Test (E1-02). |
| **marks on the ribbon** | **Replace** | The mark count is one less than the length, and "spaces" means gaps in this unit (E1-16). Use "parts", and show them once in Explore. |
| **line up the starts** | Keep (Polish option) | The bars slide, so the picture carries it. |
| **line them up** (Unit 4 rows) | **Replace** with **match them up** | It's MG2's word, and the rows are already lined up (E1-21). |
| **extras, fewest, sticks out** | Keep | Taught in MK3 / MG2. |

## 6. Spoken captions, as heard (left speaks, then the right starts over and speaks)

- **U3 left (One hour):** "5 o'clock." · "The short hand is on 5." · "The long hand is on 12." · "Watch the long hand go around." · "Half past 5. The long hand is on 6." · "The short hand is between 5 and 6." · "6 o'clock." — all ≤ 7 words. Issues: E1-10, E1-11.
- **U3 right (Half past 8):** "Look at this clock." · "The long hand is on 6. It is half past." · "The short hand is near 9." · "It has not got to 9. It is still 8." · "Half past 8." — Issues: E1-05, E1-07.
- **U1 left (Line them up):** "A crayon, a pencil and a ribbon." · "The crayon sticks out. Is it longest?" · "Line up the starts." · "The crayon is shortest." · "The ribbon is longest." · "Put them in order." · "Shortest. Middle. Longest." — clean.
- **U1 right (Use a string):** "Is the carrot longer than the marker? They are far apart." · "Use a string." · "The carrot is longer than the string." · "The string is longer than the marker." · "So the carrot is longer than the marker." — clean (E1-15 polish).
- **U2 left (No gaps):** "Lay the tiles end to end." · "Count the tiles. 1." · "2." … "7." · "7 tiles. The ribbon is 7 tiles long." — clean; only the newest number is said.
- **U2 right (Gaps):** "These tiles have gaps." · "Count the tiles. 1." … "5." · "Look at the gaps. That count is wrong." · "Slide them together. More tiles fit." · "Count again. 1." … "8." · "No gaps. The ribbon is 8 tiles long." — E1-20.
- **U2 tab 3 (On top):** "These tiles go on top of each other." · "Count the tiles. 1." … "9." · "Look at the tiles on top. That count is wrong." · "Pull them apart. Take the extras away." · "Count again. 1." … "6." · "**No overlaps.** The ribbon is 6 tiles long." — E1-17.
- **U4 left (Sort):** "Watch me sort." · "Cats." "Birds." "Dogs." "Cats." "Cats." … (14 words) · "Count the cats. 1." … "7." · "Count the dogs. 1." "2." · "Count the birds. 1." … "5." · "Cats 7. Dogs 2. Birds 5." — E1-24 (length). "Cats. Cats." twice in a row is the accepted MK3 E1-04 behavior.
- **U4 right (How many more):** "Are there more cats or dogs?" · "Look at the extras." (nothing ringed yet) · "Count the extras. 1." … "5." · "5 more cats than dogs." · "Count them all: 14 in all." — E1-22, E1-25.

## 7. What's working well

- New sentences are short (about 1% over 10 words), one idea each, present tense, and say what to do.
- Captions speak only the newest number; no two captions in a row repeat (except intended landings).
- Praise is honest and short ("Yes! 4 more apples than grapes."); no star words in the Check.
- Colored words match the picture (short hand blue, long hand orange; tiles, ribbon, rows).
- Most why lines name the student's likely mistake without giving the answer ("That is the long hand. Look at
  the short hand."; "Don't add. Count the extras."; "It sticks out, but it starts late.").
- Unit 4's compare question is the right 1st-grade type (difference unknown, words point the right way),
  answered by counting extras, as in MK3 and MG2.
- No Check question uses Explore's numbers, things or times.

## 8. Out of my lane (for the curriculum checker)

- U3 Q5: minutes / :30 is beyond 1.MD.3 (hours and half-hours).
- U1 Q4: both string pictures share one scale, so the ribbon and key can be compared at a glance; the string isn't needed.
- U1 right: carrot 9 vs marker 4 differ so much that the string isn't needed either.
- U2: CFU Q2/Q3 rely on a counting strategy (ribbon marks/parts) that Explore never shows.
- U4 left: 14 things + 14 counts makes the right picture wait a long time (E1-24).
- U3 right: the trap's "near 9" wording plants the wrong idea (E1-07).

## 9. Guideline gaps (proposed text; not edited)

- **grade-1.md → Watch for:** "**Clock hands** (from MG3, 2026-12-02; K–1): say *short hand / long hand*;
  teach 'the short hand tells the hour' with the picture. Don't ask about *minutes* in 1st grade (1.MD.3 is
  hours and half-hours); bring in *hour hand / minute hand* in 2nd (2.MD.7)."
- **english-learners.md → What hurts (phrasal verbs):** "*got to* means *must* in everyday speech ('I've got to
  go'). Don't use '*has (not) got to 9*' for *reached*; say 'is (not) on 9 yet' (from MG3, 2026-12-02; all grades)."
- **checklist.md → Text vs. picture:** "**Counting marks.** A ruler or ribbon with *N* parts has *N − 1*
  inside marks (*N + 1* with the ends). Ask students to count the parts, and check the drawn mark count
  against the answer (from MG3, 2026-12-02; K–3)."
- **math-language-traps.md §1 table:** add "*hand* · part of your body · a clock's pointer · 1".

## 10. What I could not check

- The real iPad voice (how iOS reads "00", "5 30", "o'clock"), and the pace of the long sort sequence.
- The pictures on screen (bar labels, tick marks at small sizes, the drag clock); nothing was seen.
- Practice generators were not run value by value (scan only; their rewrite is owed).
