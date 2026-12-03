# MG3 Measurement, Time and Data — Step 8 build (round 0), 2026-12-02

Built while Mr. Lee was away ("keep going on the reviews and steps"). No mockup was approved,
so everything follows the MG3/MG4 investigation
(`AllLabs_ExploreAnimations/investigation-MG3-MG4-2026-12-02.md`) and the saved builder rules.
Every design choice he hasn't approved is listed at the end ("Choices for Mr. Lee").

Grade 1 (K–2 band), iPad, audio-first. Nothing was seen on screen or heard. Not committed.
Checks: `npx tsc --noEmit -p tsconfig.app.json` exit 0; eslint on MG3, shared/anim, MK3: 0 errors
(warnings only, as before); `npx vite build` passes.

## 1. Shared moves (MK3 unchanged)
- `MK3/.../diagrams/LengthBars.tsx` → `shared/anim/LengthBars.tsx` (git mv; MK3 file re-exports).
- `MK3/.../diagrams/SortedBins.tsx` → `shared/anim/SortedBins.tsx` (git mv; MK3 file re-exports).
- `RodsPlayer`, `SortPlayer` (+ `PlayProps`, `beat`, `useTween`) → new `shared/anim/MeasurePlayers.tsx`
  (code moved as is; only the CSS class name `mk3-mv` → `sm-mv`). MK3's `MovingPictures.tsx` keeps
  the two scale players and re-exports the moved ones, so every MK3 import is unchanged.
- New `shared/anim/ClockPlayer.tsx`: `clockAngles` / `clockLabel` / `ClockTime` moved here from MG3
  `Clock.tsx` (which now imports and re-exports them — still ONE angle function for every clock),
  plus `ClockFace` (draws from raw angles so hands can sweep; short hand blue, long hand orange;
  optional ring on a hand and a band between two numbers), `DigitalTime`, `HourSweepPlayer`,
  `HalfPastPlayer`.
- `shared/anim/index.ts` exports the new files. MG3 `Clock` gained an opt-in `colored` prop
  (Practice/Test clocks unchanged).
- Note: MG3 uses its own `BarsStage` for Unit 1 (continuous lengths with names, smooth row reorder),
  not the shared block rods; the shared rods/bins are now ready for any later lab.

## 2. Shell (`MG3_MeasurementTimeAndDataLab.tsx`)
- `EarlyLearnerProvider` inside `TtsProvider` (number pad, plain feedback, locked tried buttons).
- "Watch first" per student: `<ExploreArea … watchFirst={`MG3:${studentId}:${unit.id}`}>`.
- Root already had `lab-early` and `ExploreArea`.

## 3. Units — where to see each (MG3 → unit → Explore → Watch, two pictures side by side)

### Unit 3 Telling and Writing Time (built first)
- **Left, "One hour" (5 → 6):** "5 o'clock." → "The short hand is on 5." (short hand ringed) →
  "The long hand is on 12." → "Watch the long hand go around." (long hand sweeps to 6 while the
  short hand creeps halfway) → "Half past 5. The long hand is on 6." → "The short hand is between
  5 and 6." (band) → long hand on to 12 → "6 o'clock." Digital time under it: 5:00 → 5:30 → 6:00.
- **Right, "Half past 8" (the trap):** "Look at this clock." → "The long hand is on 6. It is half
  past." → "The short hand is near 9." → "It has not got to 9. It is still 8." (band 8–9) →
  "Half past 8." with 8:30.
- **Now you try:** the drag clock (now colored), its digital time, and "Half past 4. The long hand
  is on 6." / "4 o'clock. The long hand is on 12."
- **CFU (5 questions, 3 typed):**
  1. Pick: "Which hand tells the hour?" (3:00) → the short hand. Twin: "Which hand tells the
     minutes?" (10:00) → the long hand. Look here: "One hour" from step 1.
  2. Typed: "What hour is it? Look at the short hand." (7:00) → 7; then pick "The long hand is on
     12. Is it 7:00 or 7:30?" → 7:00. Look here: "One hour".
  3. Typed: "Half past. What hour is it? Look at the short hand." (4:30) → 4 (5: "The short hand is
     near 5. It has not got to 5."); then pick "So is it 4:30 or 5:30?" → 4:30. Look here: "Half
     past 8".
  4. Pick: "Which clock shows 9:30?" (two clocks) → the 9:30 clock. Twin: "Which clock shows
     2:00?" → 2:00. Look here: "One hour" from the sweep.
  5. Typed: "The long hand is on 6. How many minutes is that?" (11:30) → 30. Look here: "One hour"
     from the sweep.

### Unit 1 Comparing and Ordering Length
- **Left, "Line them up":** crayon (4, starts late), pencil (7), ribbon (10). "A crayon, a pencil and
  a ribbon." → "The crayon sticks out. Is it longest?" → "Line up the starts." (all slide to the
  line) → "The crayon is shortest." → "The ribbon is longest." → "Put them in order." (rows slide)
  → "Shortest. Middle. Longest."
- **Right, "Use a string":** carrot (9) and marker (4) far apart → "Use a string." → "The carrot is
  longer than the string." → "The string is longer than the marker." → "So the carrot is longer
  than the marker."
- **Now you try:** the drag-to-order bars (unchanged), shorter text.
- **CFU (5 questions, 2 typed):**
  1. Pick: "Which one is longest?" (feather 5, toothbrush 8, key 3, lined up) → toothbrush.
  2. Pick: "They start in different places. Which one is longer?" (marker 8; feather 4 starting
     late, sticks out) → marker. Twin: crayon 5 / ribbon 9 (late) → ribbon. Look here: line up.
  3. Typed: "Line them up in your head. Which number is the shortest?" (bars 1, 2, 3 at different
     starts) → 2.
  4. Pick: "The ribbon is longer than the string. The string is longer than the key. Which is
     longer?" → ribbon. Twin: pencil / string / crayon, "Which is shorter?" → crayon. Look here:
     "Use a string".
  5. Typed: "Line them up. Which number is the longest?" → 3 (the 2 sticks out but starts late).

### Unit 2 Measuring Length with Units
- **Left, "No gaps":** a ribbon 7 tiles long; tiles counted "1." … "7." → "7 tiles. The ribbon is 7
  tiles long."
- **Right, "Gaps":** 5 tiles with gaps counted → "Look at the gaps. That count is wrong." (gaps
  ringed) → "Slide them together. More tiles fit." → counted again to 8 → "No gaps. The ribbon is 8
  tiles long."
- **3rd tab, "On top" (a different idea):** 9 tiles on top of each other → pulled apart, 3 lift away →
  counted to 6.
- **Now you try:** length stepper + "No gaps / Gaps / On top" switch over the tile ruler; grade-1
  sentences ("Gaps! Only 4 tiles. But the ribbon is 6 tiles long.").
- **CFU (4 questions, 2 typed + a typed step):**
  1. Typed: "No gaps. How many tiles long is the ribbon?" (4) → 4.
  2. Pick: "These tiles have gaps. Is 6 the right length?" → No; then typed step "Count the marks
     on the ribbon. How many tiles long is it?" → 9. Twin (clean 3): "Is 3 the right length?" → Yes.
  3. Typed: "These tiles go on top of each other. Count the marks. How long is the ribbon?" (13
     tiles on 11) → 11.
  4. Pick (3 pictures): "Which one is measured the right way?" → end to end.

### Unit 4 Organizing and Interpreting Data
- **Left, "Sort":** "Watch me sort." 14 pets go one at a time into a picture graph (cats 7, dogs 2,
  birds 5; rows of 5), each landing said ("Cats."); then each row counted; "Cats 7. Dogs 2. Birds 5."
- **Right, "How many more":** "Are there more cats or dogs?" → "Look at the extras." → extras ringed
  and counted "1." … "5." → "5 more cats than dogs." → "Count them all: 14 in all."
- **Now you try:** tap-to-sort and the picture graph with steppers (unchanged), shorter text, names
  colored; `DataChart` rows now have a gap after every 5 (also in Practice/Test pictures).
- **CFU (4 questions, 3 typed; chart apples 6, bananas 3, grapes 2):**
  1. Typed: "How many bananas?" → 3.
  2. Typed: "How many more apples than grapes?" → 4 (6: "That is all the apples. Count only the
     extras."; 8: "Don't add. Count the extras.").
  3. Typed: "How many fruits in all?" → 11.
  4. Pick: "Which row has the fewest?" → grapes.

## 4. Rules applied
- One question at a time (`KCheck`), number pad, show-it, help ladder (hint → Look here on the 2nd
  miss → show it on the 3rd), twins on every two-button pick, retry. 10 of 18 questions typed (56%),
  plus a typed follow-up step (Unit 2 Q2) and pick follow-ups (Unit 3 Q2, Q3).
- Every CFU question has a Look here into a Watch example (`spot` / `moreSpots` / `lookFrom`), and no
  Watch example uses a CFU's numbers, things or times.
- Captions spoken, only the newest number in a count; side-by-side pairs; Watch first.
- Colors (parts only, not Tests): short hand blue / long hand orange; bars, string, ribbon / tiles,
  graph rows in their picture's color; totals violet. Shape of a length model unbroken (no gap
  after 5); picture graphs get rows of 5.
- Grade-1 English in all new and rewritten text (goals, Key Ideas, Explore, CFU).

## 5. Choices for Mr. Lee (made from the rules while he was away)
1. **No mockup.** All four units' pictures, wording and numbers are my picks; please look at them
   in the app (or ask for a mockup) before the review rounds go further.
2. **Unit 3 numbers:** one hour 5 → 6, trap at half past 8; CFU 3:00 / 10:00, 7:00, 4:30, 9:30 /
   2:00, 11:30. "Short hand / long hand" (not "hour hand / minute hand") in student text.
3. **Unit 3 CFU 5 asks "How many minutes?" (30).** The Look here plays the sweep, which shows 5:30 —
   the ":30 = half past" convention can't be shown without its 30. Alternative: drop Q5 (then 2 of 4
   typed in that unit).
4. **Unit 1:** I used my own bar picture (names + continuous length, rows slide) rather than the
   shared block rods. CFU 3 and 5 ask "which number" (typed) so the unit reaches 40% typed.
5. **Unit 2:** "on top" instead of "overlap" in student words; the CFU counts "the marks on the
   ribbon" (faint marks one tile apart) to get the true length after gaps / overlaps.
   The overlap example is a 3rd tab (a different idea), not part of the pair.
6. **Unit 4:** Explore pets (cats 7, dogs 2, birds 5); CFU fruit chart changed from 5 / 3 / 2 to
   6 / 3 / 2 so its answers (3, 4, 11) are not Explore's numbers. The "how many more" example and the
   "in all" count share one picture (right side).
7. **Twin answers** sit on the other button (as in MK1/MK3), so a guesser still has a real choice.

## 6. Not done
- **Review rounds** (curriculum + English) not run yet.
- **Practice and Test text** is still the old long English (em-dashes, "necessarily", 20+ word
  hints); colors not added there. Owed under the grade-1 and color rules.
- **MG3.tsx** (old, unwired file in the MG3 folder) untouched.
- Nothing seen on screen or heard (iPad check needed: clock sweep smoothness, bar/row slides, the
  tile picture sizes inside PickCheck buttons).
