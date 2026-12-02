# MK1 Counting and Cardinality: Explore moving pictures, English review (round 3, final)

- **Lab:** MK1 Counting and Cardinality (`CountingAndCardinalityLab`), all 4 units
- **Round:** anim round 3 (re-review of the round 2 fixes)
- **Date:** 2026-12-02
- **Grade assessed:** Kindergarten (K.CC.1–7). Non-readers, iPad, audio-first. There is no younger grade file, so grade-K.md is used for everything. Captions are spoken; a count says only the newest number.
- **Inputs:** `anim-round-2-merged.md`, `anim-round-2-fixes.md`, my `anim-round-2-english.md`. Code: `MK1_CountingAndCardinalityLab.tsx`, `MK1/CountingAndCardinalityLab/` (diagrams incl. `MovingPictures.tsx`, units, local `KCheck.tsx`), shared `components/KCheck.tsx` (`PickTwin.look`), `shared/anim/` (`Equation`, `voice.tsx`).
- **Scope:** every new or changed line from both reviewers' round 2 fixes: Unit 1 try-it line and `LOOK.newTen`; Unit 2 look-alike tells and notes, the twins' prompts / reasons, the "One fewer" example, "the take-away button"; Unit 3 "One more" example, the "4" example, "Stop where you started."; Unit 4 Look-here lines, "No extras.", "Pick a new look.", "They are the same.", "Like 5 dots and 3 dots.", the twins, Practice / Test "Count the dotted circles. How many?" / "Group A has 2 extras."; vocabulary.md. Older text nothing touched is left for MK1's full review.
- **How the voice was checked:** simulated from code with the kit's rule (`voice.tsx` `StepSay`: a step's `speak` prop if given, else `spokenCaption`) and Read All's rule (`data-tts-say`, `aria-label`, block breaks). The twin swap was traced in `shared/components/KCheck.tsx:215–305`.

## 0. Status of last round's English fixes

| ID | Sev (R2) | Status | Notes |
|---|---|---|---|
| E2-13 | Major | **Fixed** | `CountingOnAndForward.tsx:265` "After 59 comes 60. A new ten!"; `LOOK.newTen` "Look here. 59, then 60. A new ten!" (`:29`). The pointer opens "Start at 57" at step 2, so the child hears "59." then "60! A new ten." right after. No Check answer is said. (The line is added after every count, see E3-28.) |
| E2-14 | Major | **Fixed** | Practice `ComparingGroupsAndNumerals.tsx:463–474` (prompt `:466`), Test `ComparingGroupsAndNumeralsTest.tsx:109–112`: "Count the dotted circles. How many?"; "That is 2 extras."; "Group A has 2 extras." No *than*, no − / =. Checked with real values 1–9: "Group B has 1 extra." / "Group A has 9 extras." are correct. |
| E2-15 | Minor | **Fixed** | Caption "No extras." then "They are the same." (`MovingPictures.tsx:482–484`); Read All and `LOOK.same` match. |
| E2-16 | Minor | **Fixed** | All six Look-here lines read as proposed (`ComparingGroupsAndNumerals.tsx:25–31`, `WritingAndMatchingNumerals.tsx:23`, `CountingOnAndForward.tsx:30`). |
| E2-17 | Minor | **Fixed, but caused a new problem** | The sign is said once, and its `aria-label` matches the voice (`:407`). But my own rewrite "Like {a} dots and {b} dots." says "1 dots" when a group has 1 (E3-29). |
| E2-18 | Minor | **Fixed** | "Pick a new look. Still 5 and 3." / "They are the same." (`:389–396`). |
| E2-19 | Minor | **Fixed** | Spoken "Tap the take-away button for one fewer. Count again." (`WritingAndMatchingNumerals.tsx:262`). |
| E2-20 | Minor | **Fixed** | Story "Look at the two rows."; hint "Find the dotted circles."; no pronouns (`:454–461`). |
| E2-21 | Minor | **Fixed** | The start ring stays through "Stop where you started. Still 9." (`MovingPictures.tsx:396`, `i <= stillC`). |
| E2-22 | Polish | **Fixed** | "Look. Group B runs out first." (`:178`). |
| E2-23 | Polish | **Fixed** | "Start at 0. Tap Say the next number." But it shows only at 0 (Tens mode); in the default Ones mode the student never sees it (E3-28). |
| E2-24 | Polish | **Fixed** | New rows added. A few Unit 4 rows are still out of date (E3-34). |

**Totals:** 11 Fixed, 0 Not fixed, 1 Fixed but caused a new problem.

## 1. Verdict

**All of last round's items are fixed, but the new twin questions add one Major problem.** When a student taps the wrong group, the twin question takes its place. But the first question's reason stays on screen and is read aloud, and it describes the old picture. In Unit 4 it then points to the wrong group: the voice says "Group A has 7. That is more. Find the group with fewer. Which group has FEWER?" The new picture has Group A with 3, and Group A is the answer (E3-25). The fix is a wording change in 5 reasons. Everything else that is new is good K English. Five Minor items remain: one example's voice drops "Count again", the Unit 1 try-it line, a "1 dots" slip, two-clause look-alike notes, and one twin pointer that plays its own answer.

**Counts (new findings):** 0 Blocker, 1 Major, 5 Minor, 4 Polish.

## 2. Scorecard (new and changed text only)

| Unit | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| 1 Counting On | Strong (0% over) | Strong | Strong | n/a | Strong | OK (the 59/60 line follows every count, E3-28) |
| 2 Writing Numerals | OK (notes 9–10 words, E3-30) | OK (notes have two clauses) | OK (twins say *numeral*, E3-33) | n/a | OK ("Count again" not spoken, E3-27) | Weak (twin swap reason talks about 6 and 9 over a 1 and 7, E3-25) |
| 3 How Many? | Strong (0% over) | Strong | OK (*comes* vs the Check's *joins*, E3-31) | n/a | OK (E3-27) | Strong |
| 4 Comparing | Strong (0% over) | OK ("1 dots", E3-29) | Strong | Strong (E2-14 fixed) | OK (FEWER twin pointer plays its answer, E3-26) | Weak (twin swap reason points at the wrong group, E3-25) |
| Shared (KCheck twin) | n/a | n/a | n/a | n/a | n/a | Weak (the swap shows the old reason under the new picture, E3-25) |

The script (`english-check.cjs --grade K`) found no new or changed line over 8 words. On new text it flagged only the `OneChangePlayer` screen-reader label ("N are left", "N in all": fine, n is 3 or 4). Its other flags are in older text, for the full review (24% of task strings, 44% of screen strings over the limit, as last round).

## 3. What the voice says (simulated)

"→" separates spoken captions.

- **U1 try-it (Ones mode, as it opens):** Read All: "Now you try." … "1. After 59 comes 60. A new ten!" After a few taps: "23. That is 2 tens and 3 more. After 59 comes 60. A new ten!" (E3-28).
- **U1 Look here "a new ten":** "Look here. 59, then 60. A new ten!" → (example from step 2) "59." → "60! A new ten." → "61." Good.
- **U2 "One fewer" (4 → 3):** "4 dots." → "One goes away." → "1." → "2." → "3." → "3 are left." The caption shows "Count again: 1", but the step's `speak` is "1.", so "Count again" is never heard (E3-27). The Look-here line says "Look here. One goes away. Count again.", so the words don't line up.
- **U3 "One more" (3 → 4):** "3 dots." → "One more comes." → "1." … "4." → "4 in all." Same gap (E3-27).
- **U3 "4":** "Count them." → "1." … "4." → "4 in all." → "Move them." → "Count again. 1." → "2." … "4." → "Stop where you started. Still 4." (the ring stays on) → "Move them." → "Still 4." Good.
- **U4 Look here FEWER:** "Look here. The short row has fewer." → (3 and 6 from step 8) "Group B has more." → "Group A has fewer." → "6 is more than 3." Group A is the short row on screen. Good for the first question; see E3-26 for the twin.
- **U4 Look here "the same":** "Look here. Line them up. Look for extras." → "3." → "4." → "5." → "No extras." → "They are the same." Good.
- **U4 try-it, Read All (5 and 3):** "Group A has 5. Group B has 3. Group A has more. Pick a new look. Still 5 and 3." → "Just the numbers." → "5 is more than 3." → "Like 5 dots and 3 dots." Good. With Group B at 1: "… Like 5 dots and 1 dots." (E3-29).
- **Twin swap, U4 FEWER (Group A tapped):** "Group A has 7. That is more. Find the group with fewer." → "Which group has FEWER?" The picture is now 3 and 8; the answer is Group A (E3-25).
- **Twin swap, U4 9 vs 10 (Group A tapped):** "Group A has 9. Group B has 10. Count on from 9." → "Which group has MORE?" The picture is now 7 and 6; the answer is Group A (E3-25).

## 4. All findings

### Shared / all units with twins

**E3-25 · Major · At the twin swap, the first question's reason stays on screen and is read aloud, but it describes the old picture. In Unit 4 it points to the wrong group.**
- **Where:** the swap logic, `shared/components/KCheck.tsx:235` (`onTwin && firstWrong ? why[firstWrong]`), shown in red under the twin and read before the twin's prompt (`:304`). The reasons:
  | Question | Reason now (only ever heard at the swap) | Twin on screen | Effect |
  |---|---|---|---|
  | U4 Q2 FEWER, `ComparingGroupsAndNumerals.tsx:181` | "Group A has 7. That is more. Find the group with fewer." | Group A 3, Group B 8; answer **Group A** | Says Group A is "more" just before Group A is the answer |
  | U4 Q4 9 vs 10, `:270` | "Group A has 9. Group B has 10. Count on from 9." | Group A 7, Group B 6; answer **Group A** | Says Group B has 10 over a picture with no 10 or 9 |
  | U4 Q3 bigger, `:212` | "Count up: 6, 7, 8, 9. 9 comes later. Later is bigger." | buttons 8 and 5 | Numbers not on screen |
  | U2 Q2, `WritingAndMatchingNumerals.tsx:79` | "That is 9. A 6 has its circle at the bottom." | buttons 1 and 7, 7 dots | Talks about 6 and 9; no circle on 1 or 7 |
  | U2 Q3, `:107` | "That is 2. A 5 has a flat line on top." | buttons 5 and 2, 2 dots; answer **2** | A red "That is 2." over a question whose answer is 2 |
  Path: MK1 → Unit 4 → Explore → Check → Q2 "Which group has FEWER?" → tap Group A. Happens on every first wrong tap of these 5 questions (every child who misses once).
- **Text (spoken):** "Group A has 7. That is more. Find the group with fewer. Which group has FEWER?"
- **Breaks:** checklist "Text vs. picture" (words must match the picture on screen); grade-K Grammar not yet ("pronouns that point back to an earlier sentence": here a sentence points back to a picture that is gone); builder K–1 rule (a hint points at the picture on screen). A K child who goes by sound hears "Group A … more" and taps Group B, so a child who knows the math misses.
- **Rewrite:** because these reasons are heard only at the swap, make each one true of both pictures (no numbers, no group names from the first picture):
  - U4 Q2 why "Group A": "Not yet. Find the group with fewer."
  - U4 Q4 why "Group A": "Not yet. Count both groups."
  - U4 Q3 why "6": "Not yet. Count up. Later is bigger."
  - U2 Q2 why "9": "Not yet. Look at the shapes."
  - U2 Q3 why "2": "Not yet. A 5 has a flat line on top."
  The twins' own reasons (shown on the twin's picture) are fine as they are.

### Unit 1: Counting On

**E3-28 · Minor · The try-it line: the "what to tap" sentence hides in the default mode, and "After 59 comes 60. A new ten!" follows every count.**
- **Where:** `CountingOnAndForward.tsx:262–266`. Path: Unit 1 → Explore → under the ten-frames.
- **Text:** the unit opens in Ones mode at 1, so the line reads "1. After 59 comes 60. A new ten!" "Start at 0. Tap Say the next number." shows only at 0 (Tens mode, or Start at 0). After counting: "23. That is 2 tens and 3 more. After 59 comes 60. A new ten!" The picture shows 23, the voice says 59 and 60.
- **Breaks:** checklist "Text vs. picture"; grade-K Limits (1 action at a time; the child is never told which button in the default mode).
- **Rewrite:** before the first tap: "Start at {start}. Tap Say the next number." After a tap: `countLine(current)`. When the count just crossed a ten: "{n}. A new ten!" Drop the fixed 59/60 sentence (the Watch example "Start at 57" teaches it, and the pointer opens that example). Or, if Mr. Lee wants a fixed example, show it only before the first tap.

### Unit 2: Writing Numerals (and Unit 3)

**E3-27 · Minor · "One fewer" and "One more" examples: "Count again" is on screen but never spoken.**
- **Where:** `MovingPictures.tsx:614` (`speak` = `${counted}.` from the first recount step). Both examples: U2 "One fewer" (4 → 3), U3 "One more" (3 → 4).
- **Text:** caption "Count again: 1"; voice "1." The Look-here line for U2 is "Look here. One goes away. Count again." The Read All line says "Count again." too. Only the moving picture leaves it out.
- **Breaks:** voice rule "the voice says what the caption says, newest number only" (the other players say "Count again. 1." / "Count the extras. 1." on the first count, `MovingPictures.tsx:380, :501`).
- **Fix (keep the words):** `speak = counted === 1 ? "Count again. 1." : \`${counted}.\``, as in `CountMovePlayer`.

**E3-30 · Minor · Look-alike notes: two clauses, 9–10 words.**
- **Where:** `WritingAndMatchingNumerals.tsx:168–170` (`note`, shown and read after "Turn the 6 upside down"). Shortened this round.
- **Text:** "Turn 6 upside down and it looks like 9." / "Turn 2 upside down and it does not look like 5." / "Turn 1 upside down and it does not look like 7."
- **Breaks:** grade-K Limits (8 words, one idea); Grammar not yet (two clauses; *it* pointing back).
- **Rewrite:** "Upside down, 6 looks like 9." / "Upside down, 2 is not 5." / "Upside down, 1 is not 7."

### Unit 3: How Many?

**E3-31 · Polish · "One more comes." (example) vs "One more joins." (the Check it points to).**
- **Where:** `MovingPictures.tsx:608, :618`; `HowManyCardinality.tsx:190` (Read All line). The Check: "One more joins. How many now?" (`:126`); vocabulary.md lists "one more / joins".
- **Breaks:** english-learners.md (one word per idea; hear the Check's word in the picture first).
- **Rewrite:** "One more joins." (caption, Read All line "3 dots. One more joins. Count again. 4 in all.", and the `aria-label`).

### Unit 4: Comparing

**E3-26 · Minor · The FEWER twin's "Look here" plays its own answer.**
- **Where:** twin at `ComparingGroupsAndNumerals.tsx:187–197` has no `look`, so it uses `LOOK.fewer` → the "3 and 6" example, which ends "Group A has FEWER." The twin is 3 and 8, and its answer is Group A (Group A has 3 in both). Path: Unit 4 → Check Q2 → wrong tap → twin → wrong tap → Look here.
- **Breaks:** grade-K Watch for ("Don't put the answer in the voiced story"); my round 2 reason for the short/long row lines (the example should name the *other* letter, so the child looks at the rows, not the letter).
- **Rewrite:** give the twin its own pointer to "7 and 5" (Group B is the short row there): `look: { target: LOOK.more.target, label: "Explore: the short row has fewer", say: "Look here. The short row has fewer." }`. It plays "Look at the extras." → "1." → "2." → "Group A has more." → "Group B has FEWER." (`LOOK.more` is not used by any Check question now, so its spot is free.)

**E3-29 · Minor · "Like 5 dots and 1 dots."** (caused by my E2-17 rewrite)
- **Where:** `ComparingGroupsAndNumerals.tsx:414`. The Steppers go 0–10, so a or b can be 1.
- **Rewrite:** `Like {a} dot{a === 1 ? "" : "s"} and {b} dot{b === 1 ? "" : "s"}.`

**E3-32 · Polish · The hint repeats the prompt.**
- **Where:** Practice `ComparingGroupsAndNumerals.tsx:467`, Test `ComparingGroupsAndNumeralsTest.tsx:110`. Prompt "Count the dotted circles. How many?"; hint "Count the dotted circles."
- **Rewrite (points at the picture):** "Look at the end of the long row."

**E3-33 · Polish · The twins copy two older wordings.** "Count the dots. Tap the numeral." (U2 twins, `WritingAndMatchingNumerals.tsx:85, :112`; *numeral* is the open decision in vocabulary.md Finding 3) and "8 has more dots than 5." (U4 twin, `ComparingGroupsAndNumerals.tsx:224`; a *than* sentence longer than "more than 5"). They match their original questions, so leave them for MK1's full review and change all copies together ("Tap the number." / "8 is more than 5.").

### Shared / docs

**E3-34 · Polish · vocabulary.md: a few Unit 4 rows are still out of date.**
- **Where:** `_planning/Grade-K/CountingAndCardinalityLab/vocabulary.md`. "dotted circles (the extras): Practice 'Look for the dotted circles.' `:320`" (now "Find the dotted circles."); "Used before taught: − and = signs … `ComparingGroupsAndNumerals.tsx:330`; Test `:107`" (gone from Unit 4; Unit 1 Practice still has "+", so keep the row for Unit 1 only); Finding 5 is now resolved (E2-14); the try-it lines "Pick a new look. Still 5 and 3." and "Like 5 dots and 3 dots." are not listed; "one more / joins" vs "One more comes." (E3-31).
- **Fix:** update those rows.

## 5. What's working well

- Every new caption and Look-here line is 2–8 words with one idea. The look-alike tells ("A 5 has a flat line on top.", "A 7 has a line across the top.") use position words K knows and say the shape, not a rule.
- "After 59 comes 60" and "59, then 60. A new ten!" use the example's real numbers. Nothing near the Check says 30 or 50.
- Unit 4 Practice / Test now asks a K question ("Count the dotted circles. How many?") and answers it with the carousel's own word, *extras*. Real values 1–9 all read correctly.
- "The short row has fewer." / "Count up. The later number is bigger." point the child at the picture with statements, not questions.
- The ">" sign is said once, with the same words by Read All and VoiceOver.
- "Stop where you started." now has its ring on screen while it is said.

## 6. Out of my lane (for the curriculum checker)

- The FEWER twin (3 and 8) uses the same Group A number (3) as the "3 and 6" example its pointer opens (E3-26 covers the voice).
- U3 "One more" example ends "4 in all." while its pointer says "One more is the next number." The idea "the next number" is never shown as counting on from 3 (it recounts from 1). Fine for K, but the Look-here line promises a slightly different picture.

## 7. Guideline gaps (proposed; not edited)

- **checklist.md → "Retry reasons":** "When a wrong pick swaps in a twin question, the first question's reason stays on screen under the twin's picture. It must be true of both pictures: no numbers or group names from the first one (from MK1 anim round 3, 2026-12-02; K–5, any lab using `twin`)." The same sentence belongs in math-lab-builder.md where `twin` is described.
- **math-language-traps.md §2 (voice):** "If a moving picture overrides a step's spoken text (`speak`), the first count step must still say the caption's words ('Count again. 1.'), or the voice drops the instruction (from MK1 anim round 3, 2026-12-02; all grades)."
- Last round's three proposals (CFU giveaways in try-it lines; bare digit for a pattern; `aria-label` with `data-tts-say`) are still open.

## 8. What I could not check

- The real iPad voice and VoiceOver; the swap read-out order is traced from code (`alsoRead` reads the twin prompt after the reason), not heard.
- Whether "Tap Say the next number." is heard as one instruction or as "Tap. Say the next number." by a real child.
- Real students and real timing.
