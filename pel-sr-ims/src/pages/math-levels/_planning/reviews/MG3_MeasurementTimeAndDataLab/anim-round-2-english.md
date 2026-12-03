# MG3 Measurement, Time and Data: English check, anim round 2 (2026-12-02)

- **Reviewer:** math-lab-english-checker (Claude, while Mr. Lee was away). **Re-review mode.**
- **Inputs:** `anim-round-1-merged.md`, `anim-round-1-fixes.md`, my `anim-round-1-english.md`.
- **Grade assessed:** 1st (1st-grade first-timers + behind 2nd graders, iPad, audio-first; captions
  spoken, newest number only). Read-alone limits checked against **grade-K.md**. Spoken limit 10 words.
- **Files read in full:** `MG3/MG3_MeasurementTimeAndDataLab.tsx` (student text), all 4 units + their
  Tests + `ModuleTest.tsx`, `diagrams/MovingPictures.tsx`, `Clock.tsx`, `UnitRuler.tsx`,
  `shared/anim/ClockPlayer.tsx`; checked `RodsPlayer` (shared `MeasurePlayers.tsx`, MK3's) for the new
  Unit 1 tab, `ExploreCarousel` pair voice order, `spokenCaption`, `mathSpeech`, `KCheck` follow-up layout.
- **Scope:** every round-1 English item; all new/changed text from both reviewers' fixes, including the
  **full Practice/Test rewrite** (owed in round 1), the new captions, spoken choices, new unit titles,
  "Hearts" and the shell.
- **How the voice was simulated:** captions run through `spokenCaption` + `mathSpeech` by hand
  (`5:30` → "5 30", `7:00` → "7 o'clock", `☐` → "blank", `&` → "and", emoji silent). Generated text
  read at the smallest and largest values each generator can make. Not heard on a real iPad.

---

## 0. Status of round 1's English findings

| ID | Sev (r1) | Status | Note |
|---|---|---|---|
| E1-01 | Major | **Fixed** | Choices are in the prompt: U1 Q1, Q2 + twin, Q4 + twin; U3 Q1 + twin; U4 Q4 |
| E1-02 | Major | **Fixed** (3 leftovers → E2-27, E2-35) | Practice/Test now say short/long hand, on top, tiles, picture graph. Left: "minutes" (new Practice prompt), "Charts" (Practice type label), "hour hand" (clock tooltip) |
| E1-03 | Minor | **Fixed, but caused a new problem** (E2-32) | New verb titles read well, but the shell says "You've mastered tell time." |
| E1-04 | Blocker | **Fixed** | "Finish the time: 11 : ☐" (spoken "11, blank"); "We write 5:30." taught; no wrong-answer line says 30 |
| E1-05 | Major | **Fixed** | "It is not on 9 yet. The hour is still 8." everywhere; no "got to" left |
| E1-06 | Major | **Fixed** | Twin asks the same idea with the buttons turned around |
| E1-07 | Minor | **Fixed** | "The short hand is past 8." |
| E1-08 | Minor | **Fixed** | "Long hand on 12 is o'clock."; no bare ":00" |
| E1-09 | Minor | **Fixed** | All retry reasons are statements |
| E1-10 | Minor | **Fixed** | "Watch the long hand move." |
| E1-11 | Polish | **Fixed** | "5 o'clock. A clock has two hands." |
| E1-12 | Major | **Fixed** | Replaced by "How many blocks longer is Rod A?" (a count, no "which number") |
| E1-13 | Major | **Fixed** | "Which is longer, the ribbon or the key?" |
| E1-14 | Minor | **Fixed** | Twin show-it keeps "longer than" |
| E1-15 | Polish | **Fixed** | "Their ends line up." / "We can't move them. Use a string." |
| E1-16 | Blocker | **Fixed** | No "marks"; students count tiles after they slide together / pull apart |
| E1-17 | Major | **Fixed** | "None on top." |
| E1-18 | Major | **Fixed** | "Which one has the tiles end to end?" |
| E1-19 | Minor | **Fixed** | "Is the ribbon 6 tiles long?" / "How many tiles long is the ribbon?" |
| E1-20 | Polish | **Fixed** | "Look at the gaps. 5 is not right." |
| E1-21 | Minor | **Fixed** | "Match them up" in Look here, nudge, say line, Key Idea, Practice and Test |
| E1-22 | Minor | **Fixed** | The extras are ringed when "Look at the extra cats." plays |
| E1-23 | Minor | **Fixed** | "Hearts ❤️" (the emoji is silent; the tally says "Hearts: 2") |
| E1-24 | Minor | **Not fixed** (deferred by the fixer), **slightly worse** | See section 3, Unit 4 |
| E1-25 | Polish | **Fixed** | "The grapes row has the fewest." / "How many in all?" / "14 pets in all." |
| E1-26 | Minor | **Fixed** | Hero, stars line, Module Test line are short and plain |

**Totals: 24 Fixed · 1 Fixed, but caused a new problem (E1-03) · 1 Not fixed (E1-24).**

## 1. Verdict

The round-1 fixes worked. The rewritten Practice and Tests now match the Explore words, and nearly
every sentence is at a 1st-grade level (script: **0 of 122** task and after-answer strings over 10 words,
down from 43%). The new captions are short, correct and read well in turn. **No Blockers. Two Majors**,
both in the new Practice text: Unit 3 asks for "the minutes" (a word this lab avoids on purpose), and
Unit 2 asks "Add 1 more tile. How many tiles long now?", where a student who understands measuring
will say the ribbon hasn't changed.

**Counts (new findings): Blocker 0 · Major 2 · Minor 10 · Polish 5 (17).** Plus E1-24, still open (Minor).

## 2. Scorecard

| Unit | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| U1 Compare Lengths | Strong (0%) | OK ("it" unclear in one hint; Test names without "the") | OK ("Slide them together" vs "Line up the starts") | Strong | Strong | Strong |
| U2 Measure with Tiles | Strong (0%) | OK | Strong | Weak ("Add 1 more tile. How many tiles long now?") | Strong | OK (orders the student can't carry out) |
| U3 Tell Time | Strong (0%) | Strong | Weak ("minutes" in Practice) | n/a | Strong | OK (a finished line gives the next answer) |
| U4 Sort and Read Picture Graphs | Strong (0%) | OK ("1 are extras"; "Fewer is the same extras") | OK ("Charts" label) | Strong (compare, difference unknown) | Strong | Weak (the pair speaks about 48 captions) |
| Unit Tests + Module Test | Strong (0%) | OK (U1 names without "the"; "1 are extras") | Strong | Strong | Strong | Strong |
| Shell | Strong | Weak ("You've mastered tell time.") | OK (*mastered, activity, unlock*) | n/a | OK | OK |

Script run: `node scripts/english-check.cjs --grade 1 <shell> <lab folder> shared/anim/ClockPlayer.tsx --all`:
246 strings, 14 flags. **What's left after reading each one:**
- 7 × "in all": the taught phrase (1.MD.4; MK3/MG2 word). Fine.
- 2 × "1 are": **real** at diff = 1 (E2-29).
- 2 × "1 points": aria labels (`DataChart.tsx:110`, `MovingPictures.tsx:203`); counts are always ≥ 2. Fine.
- 1 × prep (`MovingPictures.tsx:269` "Look at the ${word}"): the word is "gaps" or "tiles on top". Fine.
- 2 × long: the CSS block (`MovingPictures.tsx:26`) and the home screen read as one string (`MG3_…Lab.tsx:84`,
  each real sentence ≤ 7 words). False alarms.

---

## 3. All findings

### Unit 3: Tell Time

**E2-27 · Major · Practice asks for "the minutes"**
- **Where:** `TellingTime.tsx:345` prompt "What time is it? Write the hour. Then the minutes."; `:357`
  box labels `["hour", "minutes"]` (shown under the boxes and read with the prompt, since the prompt
  reads its inputs: `StepProblem.tsx:622`). Every "Read the clock" Practice problem (2 of 4 buckets).
- **What happens:** the second box's answer depends on "minutes", and Explore and the Check never say
  it. The lab's own `vocabulary.md` lists *minutes* under "avoids on purpose", and round 1 (E1-04, E1-06)
  took it out of the Check for this reason.
- **Breaks:** checklist §3 "Untaught words"; grade-1.md → Math words (1.MD.3: o'clock, half-hour); vocabulary.md.
- **Rewrite:** prompt "What time is it? Type the hour. Then finish the time." Drop the box labels (or
  use `["hour", ""]`) so the frame `☐ : ☐` speaks for itself, as in CFU 5 ("Finish the time: 11 : ☐").
  Hint for o'clock (`:352`): "The long hand is on 12. That is o'clock." (keep; no bare ":00").

**E2-31 · Minor · A finished line gives the follow-up's answer**
- **Where:** CFU 2 (`TellingTime.tsx:133-134`): praise "Yes! It is 7 o'clock." stays on the left
  (`KCheck.tsx:523`) while the follow-up asks "Is it 7:00 or 7:30?" (spoken "7 o'clock or 7 30"). CFU 3
  (`:163`): praise "Yes! The hour is still 4. Half past 4." above "So is it 4:30 or 5:30?". Practice
  "Read the clock: half past" (`:355` → `:369`): step 1's explain "It is 7:30." stays above step 2
  "…What is the hour?".
- **Breaks:** checklist §3 "Giveaways" (a finished step's line must not state the next step's answer; MG2 U5).
- **Rewrite:** CFU 2 praise "Yes! The short hand is on 7." · showText "The short hand is on 7. The hour
  is 7." · CFU 3 praise "Yes! The hour is still 4." · showText "The short hand is between 4 and 5. The
  hour is still 4." · Practice: ask the hour step **first**, then the full time (explain "The hour is
  still 7." no longer gives "7:30").
- (Unit 4's "4 more apples" above "How many fewer…?" is the same pattern, but there the "same extras"
  step is the point of the question (C1-16). Left as designed.)

**E2-39 · Polish · "It is o'clock."** (`TellingTime.tsx:382`, Practice o'clock step 2) → "It is ${hour} o'clock. Where is the long hand?"

**E2-40 · Polish · "The hour is the number it is past."** (Key Idea `TellingTime.tsx:468`; Test hint
`TellingTimeTest.tsx:85`) → "The hour is the number it just passed."

**E2-42 · Polish · "tells the hour" is never in a caption**
- Taught only by the say line under the left clock and the Look-here line. CFU 1 asks "Which hand tells
  the hour?". Round 1 asked for one spoken caption.
- **Rewrite:** `ClockPlayer.tsx:157` step 1: "The short hand is on 5. It tells the hour." (10 words).

### Unit 2: Measure with Tiles

**E2-28 · Major · "Add 1 more tile. How many tiles long now?"**
- **Where:** `MeasuringWithUnits.tsx:234`, step 2 of both "How many tiles long?" buckets (2 of 4
  Practice buckets, every time). Answer `length + 1`; explain "1 more than 5 is 6."
- **What happens:** the question has no subject. Every other line in the unit says "*the ribbon* is N
  tiles long". A student who understands measuring knows that adding a tile doesn't make the ribbon
  longer, so they type N and are marked wrong. The picture doesn't change either.
- **Breaks:** grade-1.md → Grammar (a gap must point back one sentence only); checklist §3 "Text vs. picture".
- **Rewrite:** "The ribbon gets 1 tile longer. How many tiles long is it now?" (hint "Start at N. Count
  on 1." stays). Or drop the step (see Out of my lane).

**E2-30 · Minor · Orders the student can't carry out, or that the picture already did** (K–1 "Loaded
questions": "say 'Look at…'")
- U2 CFU 3 (`MeasuringWithUnits.tsx:105`): "These tiles go on top of each other. **Pull them apart.** How
  many tiles long…?" The ask picture is a static pile; it only pulls apart after a miss.
  → "These tiles go on top of each other. End to end, how many tiles long is the ribbon?"
- U2 CFU 2 follow-up (`:72`): "**Slide them together.** How many tiles long…?" over a picture that is
  already together. → "Now the tiles touch. How many tiles long is the ribbon?"
- U2 Practice "Find the mistake" step 3 (`:263`): "**Lay them end to end.** How many tiles long…?" →
  "End to end, how many tiles long is the ribbon?" (the Test's wording, `MeasuringWithUnitsTest.tsx:58`).
- U1 CFU 3 and 5 nudge (`ComparingOrderingLength.tsx:152, :211`) "Line up the starts. Count only the
  extra blocks." and why 1 / why 0 (`:153`, `:212`) "Slide them … first": the rods have **already** slid
  together (`align: m !== "ask"`). → nudge "Look. Now the starts line up. Count only the extra blocks." ·
  why 1 "The starts did not line up. Look now. Count the extras." · why 0 "The ends line up, but the
  starts do not. Look now. Count the extras."
- U1 Practice step 3 hint (`:419`) "Line up the starts." on static rods. → `Count the blocks in each. ${longLen} and ${shortLen}. Count on from ${shortLen}.`
- U4 Practice "Sort and count" story (`OrganizingData.tsx:286`) "Sort them." over a picture that can't
  be sorted. → "Count each kind."

### Unit 1: Compare Lengths

**E2-33 · Minor · "Slide them together" means two different things**
- U1's rods tab, CFU 3/5 showText (`ComparingOrderingLength.tsx:154, :213`), Look here (`:50`) and tab say
  line (`:273`): "Slide them together" = **line up the starts**. U2 (`MovingPictures.tsx:271`, CFU 2):
  "Slide them together" = **close the gaps**. Inside U1, the same action is also "Line up the starts" (tab 1, Q2, Key Idea).
- **Breaks:** english-learners.md (one word per idea).
- **Rewrite:** in MG3's own U1 lines use "Line up the starts": Look here "Look here. Line up the starts.
  Count the extras." · showText "Line up the starts. The extras: 1, 2, 3. Rod A is 3 blocks longer."
  `RodsPlayer`'s caption "Slide them together." is MK3's shared text: leave it (the picture shows the
  move), or give it an optional caption prop for MG3.

**E2-34 · Minor · The rods tab never says "N blocks longer"**
- `RodsPlayer` ends "This rod goes past. It is longer." The tab's say line (`:273`) is "Slide them together.
  Count the extras. That is how many blocks longer." CFU 3/5 then ask "How many blocks longer is Rod A?"
- **Rewrite:** say line "Line up the starts. Count the extras. Rod A is 2 blocks longer." (Optional, MG3
  only: a last caption "Rod A is 2 blocks longer.")

**E2-36 · Minor · "It" points two ways in a Practice hint**
- `ComparingOrderingLength.tsx:487`: "Use the crayon. The pencil is longer than it. It is longer than the
  key." The last "It" could mean the pencil (the subject just before) or the crayon.
- **Breaks:** grade-1.md → Grammar (a pronoun must point back clearly one sentence).
- **Rewrite:** "Use the crayon. The pencil is longer than the crayon. The crayon is longer than the key."

**E2-37 · Minor · Test and Practice names without "the"**
- Test (`ComparingOrderingLengthTest.tsx:123`): "Pencil is longer than Crayon. Crayon is longer than Key. Is
  Pencil longer or shorter than Key?" (spoken that way; reads like three people's names). Explain lines
  `:43`, `:80`, `:125` ("Key is shortest."). Practice buttons `ComparingOrderingLength.tsx:492-493`
  "✏️ Pencil is longer" / "is shorter".
- **Rewrite:** "The pencil is longer than the crayon. The crayon is longer than the key. Is the pencil
  longer or shorter than the key?" · buttons "The pencil is longer" / "The pencil is shorter" · explain
  "The key is shortest." (lowercase names after "the", like Practice).

### Unit 4: Sort and Read Picture Graphs

**E1-24 · Minor · Not fixed (deferred), slightly worse: the pair talks for about a minute**
- Left (Sort), as heard: "Watch me sort." · 14 landing words ("Cats." "Birds." "Dogs." "Cats." "Cats." …) ·
  "Count the cats. 1." … "7." · "Count the dogs. 1." "2." · "Count the birds. 1." … "5." · "Cats 7.
  Dogs 2. Birds 5." = **30 captions**. Then the right starts over: "Are there more cats or dogs?" · "Match
  them up. Look at the extra cats." · "Count the extras. 1." … "5." · "5 more cats than dogs." · "5 fewer
  dogs than cats." · "Count them all. 7 cats." · "Count on. 8." … "14." · "14 pets in all." = **18
  captions** (round 1: about 10). About 48 in all before the Check.
- **Rewrite:** as round 1: fewer pets (e.g. cats 5, dogs 2, birds 3; the Check answers 3, 4, 11 and
  grapes still differ), or speak only the first 3 landings. Numbers are the curriculum checker's call.

**E2-29 · Minor · "1 are extras" / "1 more apples"**
- `OrganizingData.tsx:353` explain "`${n}` apples match the grapes. **1 are extras.** 1 more."; `:368` wrap-up
  "**1 more apples** than bananas."; `OrganizingDataTest.tsx:96` "**1 are extras.** The answer is 1."
  Counts are 2–9 and never tied, so the difference is 1 in 14 of 56 pairs (**1 problem in 4**).
- **Breaks:** builder rules → generated plurals; checklist §3 "Generated plurals".
- **Rewrite:** `diff === 1 ? "1 is extra." : "${diff} are extras."`; wrap-up with a singular name at 1
  ("1 more apple than bananas"; singulars: apple, banana, grape, cat, dog, bird, circle, square, heart).

**E2-38 · Minor · "Fewer is the same extras."**
- `OrganizingData.tsx:86` (CFU 2 follow-up nudge "Fewer is the same extras. Count them.") and `:363`
  (Practice hint). A word used as a noun with a singular verb over a plural; odd to model.
- **Rewrite:** "Look at the same extras. Count them." · Practice hint "Count the same extras."

**E2-41 · Polish · "2 more apples come."** (`OrganizingData.tsx:392`) works for pets, not for fruit or
shapes. → "Add 2 more apples. How many in all now?"

### All units

**E2-35 · Minor · Old names still on screen (E1-02 leftovers)**
- `OrganizingData.tsx:426` Practice type label "Sort & Read **Charts**" (shown on the type switch). →
  "Sort and Read Picture Graphs" (or "Sort and Count").
- `Clock.tsx:122` `<title>Drag the thick **hour hand** to set the time.</title>` (a hover tooltip and
  screen-reader text on every draggable clock). → "Drag the short hand to set the time." (the aria label
  at `:91` already says this).
- `LengthBars.tsx:57` aria "Pencil: 7 **units**" (screen readers only). → "7 long".

**E2-32 · Minor · New titles make the mastered line ungrammatical (E1-03, new problem)**
- `MG3_MeasurementTimeAndDataLab.tsx:346` "You've mastered `${title.toLowerCase()}`. Take the test to
  finish this unit." → "You've mastered **tell time**." / "**compare lengths**." / "**sort and read picture
  graphs**." Also `:354`. It's read aloud; *mastered* is not a 1st-grade word.
- **Rewrite:** "You did the practice! Take the test to finish this unit." · "🔥 You finished this unit.
  You passed the test."

**E2-43 · Polish · Small leftovers**
- `MeasuringWithUnits.tsx:248` "Sam **laid** these tiles." → "Sam put down these tiles."
- Shell `:301` "Complete the activity above to unlock practice problems." (*complete, activity, unlock*).
  It's in every lab's shell (MK1, MG4–MG11…), so fix it in all of them at once: "Finish the Check above.
  Then you can practice."

---

## 4. Spoken captions across the side-by-side pairs (the left speaks first, then the right starts over)

- **U1 Line them up → Use a string:** "A spoon, a brush and a scarf." · "The spoon sticks out. Is it
  longest?" · "Line up the starts." · "The spoon is shortest." · "The scarf is longest." · "Put them in
  order." · "Shortest. Middle. Longest." → "Is the bat longer than the flashlight? Their ends line up." ·
  "We can't move them. Use a string." · "The bat is longer than the string." · "The string is longer than
  the flashlight." · "So the bat is longer than the flashlight." **Clean.** The handover reads naturally
  (new names start the right side). Lengths check out (spoon ends at 11, past the scarf's 10; bat 9 >
  string 6 > flashlight 4).
- **U1 tab 3 (rods):** "Rod A and Rod B." · "Slide them together." · "Look at the extras." · "Count the
  extras. 1." "2." · "This rod goes past. It is longer." (E2-33, E2-34).
- **U2 No gaps → Gaps:** "Lay the tiles end to end." · "Count the tiles. 1." … "7." · "7 tiles. The ribbon
  is 7 tiles long." → "These tiles have gaps." · "Count the tiles. 1." … "5." · "Look at the gaps. 5 is
  not right." · "Slide them together. More tiles fit." · "Count again. 1." … "8." · "No gaps. The ribbon
  is 8 tiles long." **Clean.** Only the newest number is said.
- **U2 tab 3 (On top):** "These tiles go on top of each other." · "Count the tiles. 1." … "9." · "Look at
  the tiles on top. 9 is not right." · "Pull them apart. Take the extras away." · "Count again. 1." …
  "6." · "**None on top.** The ribbon is 6 tiles long." **Clean.**
- **U3 One hour → Half past 8:** "5 o'clock. A clock has two hands." · "The short hand is on 5." · "The
  long hand is on 12." · "Watch the long hand move." · "Half past 5. The long hand is on 6." · "**We write
  5 30.**" · "The short hand is between 5 and 6." · "6 o'clock." → "Look at this clock." · "The long hand
  is on 6. It is half past." · "The short hand is past 8." · "**It is not on 9 yet. The hour is still 8.**"
  · "Half past 8." **Clean.** "Look at this clock." marks the change of picture; "It" points back one
  caption to the short hand. "We write 5:30" is heard as "5 30". The ring on the time under the clock
  shows *how* it's written. (E2-42 polish.)
- **U4 Sort → How many more:** see E1-24. Every caption is ≤ 7 words. "5 more cats than dogs." and
  "**5 fewer dogs than cats.**" point the right way (1st-grade compare, difference unknown). "Count them
  all. 7 cats." then "Count on. 8." … "14." matches the labels going on across the rows. "**14 pets in
  all.**" Clean apart from the length.
- **Look-here starts** (from the fixer's notes) land on the right lines: U3 write → "Half past 5. The long
  hand is on 6." then "We write 5 30."; U4 in all → "Count them all. 7 cats."

## 5. What's working well

- The Practice/Test rewrite really is at grade level: 0 of 122 task/after-answer strings over 10
  words, no dash asides, no capitals for stress, no *if … were added*, no ">" between names, no *difference*.
- One word per idea held across Explore → Check → Practice → Test for *short/long hand*, *on top*,
  *tiles long*, *picture graph*, *match them up*, *extras*.
- Spoken choices in the prompts read naturally ("Which is longer, the marker or the feather?").
- The new unit titles are plain; "Hearts" removes the star clash without a new word.
- Generated sentences hold up at the edges (hour 12 → "between 12 and 1"; length 3; counts 1–9), apart from E2-29.

## 6. Out of my lane (for the curriculum checker)

- U2 Practice step 2 ("1 more tile"): counting on 1 is not 1.MD.2; consider dropping it (E2-28).
- U2 CFU 3 and Practice "Find the mistake" step 3 / Test "true length": with no marks on the ribbon,
  the true length of a gapped or piled row can only be found after the picture fixes it, or by estimating.
  Can a student get 11 on the first try in CFU 3?
- U4 Explore pair: about 48 captions before the Check (E1-24).

## 7. Guideline gaps (proposed; not edited)

- **checklist.md → Giveaways:** add "A titled Practice problem with a 'which hour' step after a 'write
  the time' step gives the hour away. Ask the smaller step first (from MG3, 2026-12-02; all grades)."
- **checklist.md → Loaded questions:** add "A Check picture that changes after a miss (rods slide, tiles
  pull apart) needs a nudge that says *Look*, not the order the picture just carried out (from MG3,
  2026-12-02; K–1)."
- **builder → shell:** the mastered line `You've mastered ${title.toLowerCase()}` only works with noun
  titles. Write it without the title (from MG3, 2026-12-02; all labs).

## 8. What I could not check

- Real iPad speech ("5 30", "11, blank", the pause at ":").
- The screens themselves (the ring on the digital time, rods sliding, tile drops); nothing was seen.
- The generators were read at their edge values by hand, not run in a harness.
