# MG3 Measurement, Time and Data: English check, anim round 3 (final) (2026-12-02)

- **Reviewer:** math-lab-english-checker (Claude, while Mr. Lee was away). **Re-review mode, round 3.**
- **Inputs:** `anim-round-2-merged.md`, `anim-round-2-fixes.md`, my `anim-round-2-english.md`.
- **Grade assessed:** 1st (1st-grade first-timers + behind 2nd graders, iPad, audio-first; captions
  spoken, newest number only). Read-alone limits checked against **grade-K.md**. Spoken limit 10 words.
- **Files read in full:** all 4 units, the 3 changed Tests (U1, U2, U3) and the U4 Test's changed part,
  `diagrams/MovingPictures.tsx` (new `FixedTiles`), `shared/anim/ClockPlayer.tsx` (sweep + half-past
  captions), the shell's student text (`MG3_MeasurementTimeAndDataLab.tsx`), `StepProblem.tsx:546-634`
  (to see what is shown and read: the problem **title is read aloud with the story**), `RodsPlayer` captions.
- **How the voice was simulated:** captions and generated lines read through `spokenCaption` +
  `mathSpeech` rules by hand (`7:00` → "7 o'clock", `4:30` → "4 30", `☐` → "blank", emoji silent), at the
  smallest and largest values each generator can make. Not heard on a real iPad.

---

## 0. Status of round 2's English findings

| ID | Sev (r2) | Status | Note |
|---|---|---|---|
| E1-24 | Minor | **Fixed** (decision) | Sort pair is 9 pets (cats 6, dogs 1, birds 2): about **34** spoken captions, down from 48 (left 20, right 14) |
| E2-27 | Major | **Fixed** | "What time is it? Type the hour. Then finish the time." No box labels; no "minutes" anywhere a student sees or hears |
| E2-28 | Major | **Fixed** (decision) | The "Add 1 more tile" step is gone |
| E2-29 | Minor | **Fixed** | `extrasLine`: "1 is extra." / "N are extras."; wrap-up "1 more apple than bananas." The script's 2 "1 are" flags are guarded (`n === 1`) |
| E2-30 | Minor | **Fixed** | U2 CFU 2 "Now the tiles touch."; U2 CFU 3 rebuilt (pick, then "End to end, how many…?"); Practice "End to end, how many…?"; U1 nudges "Look. Now the starts line up."; U4 "Count each kind." |
| E2-31 | Minor | **Fixed** | CFU 2 praise "Yes! The short hand is on 7."; CFU 3 praise "Yes! The hour is still 4."; half past asks the hour first |
| E2-32 | Minor | **Fixed** | "You did the practice! Take the test to finish this unit." / "🔥 You finished this unit. You passed the test." |
| E2-33 | Minor | **Fixed** | MG3's own U1 lines say "Line up the starts". MK3's shared `RodsPlayer` caption still says "Slide them together." (allowed in round 2; the picture shows the move) |
| E2-34 | Minor | **Fixed** | Tab say line "Line up the starts. Count the extras. Rod A is 2 blocks longer." |
| E2-35 | Minor | **Fixed** | "Sort and Read Picture Graphs" type label; clock tooltip "Drag the short hand to set the time."; bar aria "N long" |
| E2-36 | Minor | **Fixed** | "Use the crayon. The pencil is longer than the crayon. The crayon is longer than the key." |
| E2-37 | Minor | **Fixed** | "The pencil is longer" / "The pencil is shorter"; Test prompts and explains use "the" |
| E2-38 | Minor | **Fixed** | "Match up these two rows. Count the extras." |
| E2-39 | Polish | **Fixed** | The o'clock "Where is the long hand?" step is gone |
| E2-40 | Polish | **Fixed** | "The hour is the number it just passed." (Key Idea, Test hint) |
| E2-41 | Polish | **Fixed** | "Add 2 more apples. How many in all now?" (reads right for every theme) |
| E2-42 | Polish | **Fixed** | Sweep caption "The short hand is on 5. It tells the hour." (9 words) |
| E2-43 | Polish | **Fixed** (MG3 only) | "Sam put down these tiles." / "Finish the Check above. Then you can practice." Other labs' shells still have "Complete the activity above to unlock practice problems." |

**Totals: 18 Fixed · 0 Not fixed · 0 caused a new problem.** One new problem came from a
curriculum fix (C2-04, Sam is sometimes right): see E3-44.

## 1. Verdict

The round-2 English fixes all landed, and the new text is short and at a 1st-grade level (script:
**0 of 92** task strings and **0 of 40** after-answer strings over 10 words). **No Blockers. One Major:**
Unit 2's "Find the mistake: gaps" title is read aloud before the question, so it gives away the
answer 2 times in 3 and says the wrong thing the 1 time in 3 that Sam is right ("Nothing"). It's a
one-line string fix.

**Counts (new findings): Blocker 0 · Major 1 · Minor 2 · Polish 1 (4).**

## 2. Scorecard

| Unit | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| U1 Compare Lengths | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| U2 Measure with Tiles | Strong (0%) | Strong | Strong | Weak (title gives / contradicts the answer, E3-44) | Strong | OK (one hint points the wrong way for "on top", E3-46) |
| U3 Tell Time | Strong (0%) | Strong | Strong | n/a | Strong | OK (titles say "o'clock" / "half past" before the student reads the clock, E3-45) |
| U4 Sort and Read Picture Graphs | Strong (0%) | Strong | Strong | Strong (compare, difference unknown, "more" and "fewer") | Strong | OK (pair about 34 captions, was 48) |
| Unit Tests + Module Test | Strong (0%) | Strong | Strong | Strong | Strong | Strong |
| Shell | Strong (3%: the home screen read as one string; each sentence ≤ 7 words) | Strong | Strong | n/a | Strong | Strong |

Script run (from `pel-sr-ims/`): `node scripts/english-check.cjs --grade 1 src/pages/math-levels/MG3/MG3_MeasurementTimeAndDataLab.tsx src/pages/math-levels/MG3/MeasurementTimeAndDataLab src/pages/math-levels/shared/anim/ClockPlayer.tsx --all`:
257 strings, 15 flags. **After reading each one, none is a finding:**
- 8 × "in all": the taught phrase (1.MD.4). Fine.
- 2 × "1 are": guarded by `n === 1` (`OrganizingData.tsx:335`, `OrganizingDataTest.tsx:96`). Fine.
- 2 × "1 points": aria labels; counts are always ≥ 2. Fine.
- 1 × prep (`MovingPictures.tsx:308` "Look at the ${word}"): "gaps" / "tiles on top". Fine.
- 2 × long: the CSS block (`MovingPictures.tsx:26`) and the home screen read as one string (`MG3_…Lab.tsx:84`). False alarms.

---

## 3. All findings

### Unit 2: Measure with Tiles

**E3-44 · Major · The title gives the answer away, or says the wrong thing**
- **Where:** `MeasuringWithUnits.tsx:292`, Practice "Find the mistake" (2 of 4 buckets, every time).
  `title: mode === "gapped" ? "Find the mistake: gaps" : "Find the mistake: tiles on top"`. The title is
  read aloud with the story (`StepProblem.tsx:558-564`), so the student hears it before step 1.
- **The exact text, as heard:** "Find the mistake: gaps. Sam put down these tiles. Sam counted 6. What
  went wrong?" (choices Gaps / Tiles on top / Nothing).
- **What happens:** 2 times in 3, the title says the answer ("gaps") before the student looks. 1 time
  in 3 (`samRight`, added for C2-04), Sam is right and the answer is "Nothing", but the title still says
  "Find the mistake: gaps". A student who listens carefully is told there is a gap mistake; one who
  looks carefully sees none. The wording pushes a student who knows the math to the wrong button.
- **Breaks:** checklist §3 "Giveaways"; checklist §3 "Text vs. picture"; grade-1.md → Word problems
  (the question must not contradict the picture).
- **Rewrite:** one title for both buckets: **"Did Sam count right?"** (it fits all three answers).
  Optional, to stop "What went wrong?" assuming a mistake when the answer is "Nothing": step 1 prompt
  "Did Sam make a mistake?" with choices "Yes, gaps" / "Yes, tiles on top" / "No, Sam is right." (keep
  the step 1 explain lines as they are).

**E3-46 · Minor · "Do they touch?" points the wrong way for tiles on top**
- **Where:** `MeasuringWithUnits.tsx:310`, Practice "Find the mistake" step 1 hint: "Look at how the
  tiles sit. Do they touch?"
- **What happens:** tiles on top of each other **do** touch. In the "tiles on top" bucket, a student who
  follows the hint ("Yes, they touch") picks "Nothing". *Sit* is also used in a figurative way.
- **Breaks:** checklist §3 "Hints must point at the answer"; math-language-traps.md (everyday word with
  a narrower math meaning).
- **Rewrite:** "Look at the tiles. Are there gaps? Are some on top?" (10 words; it names both mistakes
  without saying which one, so it gives nothing away).

**E3-47 · Polish · "Count the tiles that touch." when Sam's tiles are still on screen**
- **Where:** `MeasuringWithUnits.tsx:320`, Practice step 2 hint for gaps and on top: "…Count the tiles
  that touch." `FixedTiles` keeps Sam's row on top and draws the end-to-end row under "Now they are end
  to end." Tiles on top touch too, so "the tiles that touch" could mean Sam's row.
- **Rewrite:** "Gaps make the count too small. Count the tiles in the bottom row." / "Tiles on top make
  the count too big. Count the tiles in the bottom row." (The Test's "Count the tiles that are end to
  end." is fine; the U2 CFU 3 nudge is fine too, since only the end-to-end row is shown there.)

### Unit 3: Tell Time

**E3-45 · Minor · The Practice titles say "o'clock" or "half past" before the student reads the clock**
- **Where:** `TellingTime.tsx:389` "Read the clock: half past" / "Read the clock: o'clock"; `:408` "Set
  the clock: half past" / "Set the clock: o'clock". Read aloud before the story (`StepProblem.tsx:560`).
- **What happens:** "Read the clock: o'clock" tells the student the second box before they look at the
  long hand (the half of the skill the Check tests in Q2's follow-up and Q4). "Set the clock: half past"
  with "Make the clock show 5:30." does the 5:30 = half past step for them. Unchanged since before round 1
  (only the dash was removed), but now that the long hand is the point of these problems, the titles
  count. A clean solve still earns a star, so the star doesn't show the skill.
- **Breaks:** checklist §3 "Giveaways"; self-learning rule (Practice may hint, not tell before a try).
- **Rewrite:** "Read the clock" (both) and "Set the clock" (both). The bucket is not shown anywhere else,
  so nothing is lost.

### Unit 1 and Unit 4

No new findings. New lines read well: "Rod A is 2 blocks longer.", "The pencil is longer.", "Line up the
starts.", "How many fewer grapes than bananas?" (1st-grade compare, "fewer" pointing the right way),
"2 bananas match the 2 grapes. 1 banana is extra. 1 fewer grape.", "1 is extra.", "1 more apple than
bananas.", "Count each kind.", "Add 2 more apples. How many in all now?" (all themes: "Add 2 more cats",
"Add 2 more circles").

### Shell

No new findings. "Compare lengths. Measure with tiles. Tell time. Sort and count." / "Solve each kind of
problem with no help. You get a star." / "20 questions. 5 from each unit." / "Finish the Check above. Then
you can practice." / "You did the practice! Take the test to finish this unit." / "🔥 You finished this
unit. You passed the test." All ≤ 8 words a sentence, no *mastered / activity / unlock*.

---

## 4. Spoken captions and new lines, as heard

- **U2 Check Q2 → follow-up:** "These tiles have gaps. Is the ribbon 6 tiles long?" → (No) "Yes! The gaps
  make the count wrong." → "Now the tiles touch. How many tiles long is the ribbon?" (9). Clean: the
  picture under the follow-up already shows them touching.
- **U2 Check Q3:** "These tiles go on top of each other. Is the ribbon 13 tiles long?" (13 is on the
  numbered pile) → (No) → "End to end, how many tiles long is the ribbon?" over the row with the 2 extras
  lifted away (11). Clean. Twin: "Now these tiles. Is the ribbon 5 tiles long?" → Yes. Clean.
- **U2 Practice, as heard (gaps, Sam wrong):** "Find the mistake: gaps. Sam put down these tiles. Sam
  counted 6. What went wrong?" (E3-44) → "There are gaps." → under "Now they are end to end.": "End to
  end, how many tiles long is the ribbon?" (8) → "End to end, the ribbon is 8 tiles long." **Sam right:**
  "Find the mistake: gaps. … Sam counted 7. What went wrong?" → "Nothing. The tiles are end to end." →
  "Sam is right. The ribbon is 7 tiles long." The title clash is E3-44; the rest is clean.
- **U3 sweep (left):** "5 o'clock. A clock has two hands." · "The short hand is on 5. It tells the
  hour." · "The long hand is on 12." · "Watch the long hand move." · "Half past 5. The long hand is on 6." ·
  "We write 5 30." · "The short hand is between 5 and 6." · "6 o'clock." → **right:** "Look at this
  clock." · "The long hand is on 6. It is half past." · "The short hand is past 8." · "It is not on 9 yet.
  The hour is still 8." · "Half past 8." **Clean.** Every caption ≤ 10 words.
- **U3 Practice half past (hour 12):** "Read the clock: half past. Look at the clock." (E3-45) · "The short
  hand is between 12 and 1. What is the hour?" (12 / 1) → "The hour is still 12." · "What time is it? Type
  the hour. Then finish the time." (☐ : ☐) → "It is 12 30." Clean apart from the title. O'clock: one step,
  "It is 7 o'clock."
- **U1 tab 3:** captions (MK3's) "Rod A and Rod B." · "Slide them together." · "Look at the extras." ·
  "Count the extras: 1." "2." · "This rod goes past. It is longer." + say line "Line up the starts. Count
  the extras. Rod A is 2 blocks longer." Fine.
- **U4 pair (shorter):** left "Watch me sort." · 9 landings ("Cats." "Birds." "Cats." "Dogs." …) · "Count
  the cats: 1." … "6." · "Count the dogs: 1." · "Count the birds: 1." "2." · "Cats 6. Dogs 1. Birds 2." =
  20 captions. Right: "Are there more cats or dogs?" · "Match them up. Look at the extra cats." · "Count the
  extras: 1." … "5." · "5 more cats than dogs." · "5 fewer dogs than cats." · "Count them all. 6 cats." ·
  "Count on: 7." "8." "9." · "9 pets in all." = 14 captions. **34 in all, was 48.** The "in all" Look here
  starts on "Count them all. 6 cats." (`lookFrom` = 9). Clean.
- **U4 Check Q2 → follow-up:** "How many more apples than grapes?" (4) → "Yes! 4 more apples than grapes."
  → "How many fewer grapes than bananas?" (1). The praised number is no longer the next answer (C2-08).
  Clean.

## 5. What's working well

- Every round-2 fix landed as written, and none of them added long or "not yet" grammar.
- One word per idea now holds across Explore → Check → Practice → Test in all four units (*line up the
  starts*, *end to end*, *on top*, *short/long hand*, *finish the time*, *match them up*, *extras*).
- Generated singulars are right at 1 ("1 is extra.", "1 more apple", "1 fewer grape").
- The shell reads like the rest of the lab.

## 6. Out of my lane (for the curriculum checker)

- U2 Practice "Find the mistake": with E3-44 fixed, check that "Nothing" (1 time in 3) still works as a
  real choice and not a trick, and that step 2 is not a repeat of the story's number when Sam is right.
- U3 o'clock Practice: the second box answer is 0; check that "00" typed on the pad is accepted.
- Stale code comment `OrganizingData.tsx:139-142` still says "cats 7, dogs 2, birds 5 … 14 in all" (code
  only; the data is 6 / 1 / 2).

## 7. Guideline gaps (proposed; not edited)

- **checklist.md → Giveaways:** add "A Practice problem's title is read aloud before the question. It must
  not name the answer or the bucket (e.g. 'Find the mistake: gaps', 'Read the clock: o'clock'). Name the
  task instead ('Did Sam count right?', 'Read the clock'). (From MG3, 2026-12-02; all grades.)"
- **builder → Practice generators:** add "When a generator can make the 'nothing is wrong' case, check the
  title, story and every hint still make sense in that case. (From MG3, 2026-12-02; all grades.)"

## 8. What I could not check

- Real iPad speech ("5 30", "12 30", "11, blank", the colon pause).
- Whether "Now they are end to end." (a plain line inside the Practice/Test picture, `MovingPictures.tsx:262`)
  is read by Read All; it is not inside a `ReadAloud`. The step 2 prompt "End to end, …" carries the idea
  either way.
- The screens themselves; the generators were read at their edge values by hand, not run in a harness.
