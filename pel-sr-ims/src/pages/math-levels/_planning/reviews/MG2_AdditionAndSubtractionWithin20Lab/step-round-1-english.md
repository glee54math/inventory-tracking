# MG2 Unit 7 "Adding Ones to a Number": Watch step by step, English review (step round 1)

- **Lab:** MG2 "Add, Take Away, and Make 10", Unit 7 only (the step-by-step Watch built 2026-12-04, `step-round-0-build.md`).
- **Date:** 2026-12-04. **Reviewer:** math-lab-english-checker (Claude), read-only on code.
- **Grade assessed:** 1st, treated as the K–1 band (first-time readers, behind 2nd graders, iPad, audio-first, English learners). Read-alone text checked against `grade-K.md`; spoken text against `grade-1.md`.
- **Scope:** every new or changed student-facing line: step captions (`BaseTenBlocks.tsx` `fillTenScenes` `st(...)` captions, 493–560), the new caption "Put the ones together.", the Check Look-here lines and their new targets (`AddingTwoDigitOneDigit.tsx` 59–80), how each Look-here line sounds followed by the step it jumps to (`StepListPlayer.tsx` 472–498: the line is spoken, then the step is read), Check show-its and Practice Show me in the step player, the new player controls. Earlier-reviewed text that did not change (Check prompts, nudges, "why" lines, Practice) was not re-reviewed.
- **Script:** `node scripts/english-check.cjs --grade 1` on both files: 122 strings, 0 over the length limit, 9 flags (8 × *whole* homophone, already user-approved "keep … whole"; 1 × "10 of them", see M7E1-06).
- **Real values:** read the captions for all 4 problems, both ways, the default "Your numbers" 25 + 9, and edge cases of "Your numbers" (39 + 1, 30 + 5, 89 + 9, take = 1, rest = 1).

## 1. Verdict

**Ready after small fixes. No Blocker.** Every caption is short (all at or under 10 spoken words, most 3–7), uses words this lab already taught, and matches the picture. The one Major is a Look-here line that no longer matches where it now lands: "Watch the ten fill." jumps to a step where nothing fills. The rest are repeats or near-repeats between a Look-here line and the step read right after it, two steps that say the same move, and one fragment.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Explore Watch step captions | Strong (0% over) | OK ("3 more." fragment; "10 of them") | Strong | n/a | OK (two repeats: 36 + 4 steps 3–4; "Your numbers" 30 + 5) | OK (7 steps per way; long opening pass, see Out of my lane) |
| Check Look-here lines + jump | Strong | OK | Strong | n/a | Weak (1 mismatch, 1 exact repeat, 1 echo of a different step) | OK |
| Check show-its / Practice Show me (step player) | Strong | Strong | Strong | n/a | OK (captions silent; the Check's "Watch" line is spoken) | OK |
| Player controls | Strong | Strong | Strong | n/a | OK | OK |

## 3. Findings

### Major

**M7E1-01 · Major · "Watch the ten fill." now lands where nothing fills**
- **Where:** `units/AddingTwoDigitOneDigit.tsx:61` (`LOOK.fill`), used by Check 2 "24 + 9. How many more does 24 need to make 30?"; target `LOOK_AT` line 76 → 38 + 5, Fill the ten, step 2.
- **Heard:** "Look here. Watch the ten fill." then (step 2 read) "38 needs 2 more to make 40." The picture shows the 2 empty boxes marked and then pauses. No cube moves into the ten until step 4.
- **Breaks:** checklist §3 "Text vs. picture" (the voice says what to watch; the picture must do it). Before today this Look here played the whole picture, so the line was true; the new target made it false. A literal K–1 listener waits for the ten to fill, and it never does.
- **Rewrite:** `"Look here. See the empty boxes."` Heard: "Look here. See the empty boxes. 38 needs 2 more to make 40." ("empty boxes" is the unit's own phrase from Unit 2 and the Check 2 nudge; it does not state 6.) Keep `LOOK.land` (line 65, Check 4 → "The 4 fill the ten.") as it is: there the ten does fill.

### Minor

**M7E1-02 · Minor · Look-here line and the step read after it say the same words**
- **Where:** `AddingTwoDigitOneDigit.tsx:62` (`LOOK.fillRest`, new), Check 2's "So 24 + 9 = ?" → 38 + 5, Fill the ten, step 6.
- **Heard:** "Look here. Then add the rest. Then add the rest: 3."
- **Breaks:** the build's own rule (two captions in a row never say the same words; judgment call 6); it sounds like the voice stuttered. "Then" also opens the Look-here line with nothing before it.
- **Rewrite:** `"Look here. Watch the rest go in."` Heard: "Look here. Watch the rest go in. Then add the rest: 3." (the 3 cubes hop in during that step).

**M7E1-03 · Minor · Look-here line repeats step 1, then reads step 2**
- **Where:** `AddingTwoDigitOneDigit.tsx:63` (`LOOK.ones`), Check 3 "47 + 5. 7 ones and 5 ones. How many ones?" → 38 + 5, Ones first, step 2.
- **Heard:** "Look here. Add the ones first. 8 needs 2 more to make 10." The line is step 1's caption ("Add the ones first: 8 and 5."), but step 1 is not the one that lights up. The student sees step 1 listed above with the words they just heard and the outline on step 2.
- **Breaks:** checklist §3 "Text vs. picture" (the line should name what the lit step shows).
- **Rewrite:** `"Look here. Watch the ones make 10."` Heard: "Look here. Watch the ones make 10. 8 needs 2 more to make 10." (does not state 12).

**M7E1-04 · Minor · 36 + 4: two steps say the same move, and step 3 says it before it happens**
- **Where:** `diagrams/BaseTenBlocks.tsx:513–516` (Fill the ten, landing on a ten: the `split` step and the `fill` step). Shows in the 36 + 4 tab, Check 4's show-it (53 + 7) and "Your numbers" like 39 + 1.
- **Listed and heard:** step 3 "All 4 go in. 0 are left." (the cubes do not move; then a 1–2.5 s hold), step 4 "The 4 fill the ten." (now they hop). Adding 1: "The 1 goes in. 0 are left." then "The 1 fills the ten."
- **Breaks:** checklist §3 "Text vs. picture"; the build's "a result is never said before the picture shows it" (judgment call 5). In the old player the hops followed at once; the step hold now splits the words from the move. Two steps in a row also say one move twice ("go in" / "fill").
- **Rewrite:** when the ones land on a ten (rest 0), join the `split` step into the `fill` step, with the Practice Show me's words (line 509): `"The 4 fill the ten. 0 are left."` (adding 1: `"The 1 fills the ten. 0 are left."`). 36 + 4 becomes 5 steps. The Check 4 Look here (role `fill`) still finds it. If the curriculum checker wants the dashed "0" spot as its own step, keep it but caption it by what is on screen, not by the move to come: `"36 needs all 4."` (adding 1: `"39 needs the 1."`). (**Ask user** only if the merge is unwanted.)

**M7E1-05 · Minor · "3 more." is a fragment right after a different "more"**
- **Where:** `BaseTenBlocks.tsx:541` (`more` step), Ones first, every problem with ones left over (38 + 5, 5 + 38, 25 + 9, Check 3 and 5 show-its).
- **Listed and heard:** step 2 "8 needs 2 more to make 10." then step 3 "3 more." In step 2, *more* is what 8 needs; in step 3 it is cubes arriving. A child who reads the list hears "3 more" as "needs 3 more". As a line that stays on screen, "3 more." has no verb.
- **Breaks:** english-learners.md (one meaning per word in a unit; short sentences with familiar patterns); grade-K.md (one idea per sentence, a sentence not a fragment for read-alone text).
- **Rewrite:** `` `${rest} more go in.` `` / for 1: `"1 more goes in."` (lists as "3 more go in."). Optional: the Check 3 show line "2 more." (line 167) could match ("2 more go in.").

**M7E1-06 · Minor · 5 + 38: the problem as given is never said or listed**
- **Where:** `BaseTenBlocks.tsx:497` (`smallFirst` step 1). The old voice said "5 + 38." first; the step caption drops it, and the line under it shows "38 + 5". The removed key line "Start with the bigger number: 38." went too (judgment call 8).
- **Listed and heard:** step 1 "Keep the bigger number whole: 38." with "38 + 5" under it, while the boxes swap.
- **Breaks:** checklist §3 "Text vs. picture" (the list's first line is not the problem on the tab); traps §8 "Put an equation in its own sentence". A listener never hears that 5 + 38 and 38 + 5 are this one problem.
- **Rewrite:** step caption `` `${add} + ${big}. Keep the bigger number whole: ${big}.` `` (heard "5 plus 38. Keep the bigger number whole: 38.", 9 words) and for Ones first `` `${add} + ${big}. Start with the bigger number: ${big}.` ``. Color 5 orange and 38 green like the boxes.

**M7E1-07 · Minor · "Your numbers" with a whole ten first: the same words two steps in a row**
- **Where:** `BaseTenBlocks.tsx:556–557` (`together` and `onesAll` captions when the first number has 0 ones). Reached when the student sets "Start with" to 10, 20, … 80.
- **Listed and heard (30 + 5):** 1 "Add the ones first." 2 "5 ones." 3 "5 ones. No new ten this time." 4 "3 tens is 30. 30 and 5 is 35."
- **Breaks:** the build's own no-repeat rule; step 2 is a bare phrase.
- **Rewrite:** step 2 `` add === 1 ? "The 1 goes in." : `The ${add} go in.` `` (the Fill-the-ten "go in" words, `BaseTenBlocks.tsx:524`); step 3 unchanged.

**M7E1-08 · Minor · Look-here lines don't say which problem they open (Ask user)**
- **Where:** all 8 `LOOK` lines, `AddingTwoDigitOneDigit.tsx:60–67`. Every Check question opens a different problem's picture, and with the step jump the next thing heard is that problem's numbers.
- **Heard (Check 4, 53 + 7):** "Look here. Watch the ten fill. The 4 fill the ten." The student was just thinking about 7; "the 4" comes from 36 + 4, named only on the tab.
- **Breaks:** english-learners.md "Name the example a pointer is about" (from MG5 Place Value, 2026-12-03; all grades).
- **Rewrite pattern:** put the problem first, one short sentence: `"Look here at 36 + 4. Watch the ten fill."` (Check 4), `"Look here at 38 + 5. See the empty boxes."` (Check 2), `"Look here at 34 + 5. Watch the ones."` (Check 1). Heard about 8–9 words.
- **Ask user:** this adds 3–4 spoken words to every Look here in a K–1 unit, and the opened tab shows the problem in big numbers. Apply the rule here, or note a K–1 exception when the tab name is on screen?

### Polish

**M7E1-09 · Polish · Two verbs for one idea, back to back**
- **Where:** `AddingTwoDigitOneDigit.tsx:67` (`LOOK.swap`), Check 5 "4 + 58 = ?" → 5 + 38, Fill the ten, step 1.
- **Heard:** "Look here. Start with the bigger number. Keep the bigger number whole: 38."
- **Breaks:** english-learners.md (one word per idea). The Check nudge already pairs them, so the student would get there.
- **Rewrite:** `"Look here. Find the bigger number."`

**M7E1-10 · Polish · "Tens, then ones." has no verb**
- **Where:** `AddingTwoDigitOneDigit.tsx:64` (`LOOK.onesEnd`, new), Check 3's "So 47 + 5 = ?" → 38 + 5 Ones first step 7.
- **Heard:** "Look here. Tens, then ones. 4 tens is 40. 40 and 3 is 43."
- **Rewrite:** `"Look here. Count the tens, then the ones."` (the unit's "Count the sticks by tens" idea; does not state 52).

**M7E1-11 · Polish · "10 of them" vs. the Check's "The 10"**
- **Where:** `BaseTenBlocks.tsx:545` (Ones first `slide` step: "13 is 10 and 3. 10 of them make a new ten."); the Check 3 follow-up (line 175) says "12 is 10 and 2. The 10 make a new ten."
- **Breaks:** english-learners.md (same sentence pattern every time); traps §5 (*of*); the script's pronoun flag (*them* points at a number). The wording is from an earlier reviewed round, but it now stays on screen as a step.
- **Rewrite:** `` `${sum} is 10 and ${rest}. The 10 make a new ten.` `` (the Check's words).

**M7E1-12 · Polish · Vocabulary list is behind the code**
- **Where:** `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md`, Unit 7 rows 145–165.
- **Update:** add "Put the ones together." (Explore step caption; same as the Practice hint, `AddingTwoDigitOneDigit.tsx:555`; *put together* is from Unit 4); the new Look-here lines (after the fixes above); the controls row ("▶️ Play / ⏹️ Stop" → "⏮ Start over / ◀ Back / ▶️ Play / ⏸️ Pause / Next ▶ / ▶️ Play again / Step 1 of 7 / 🔊 Read this step"); drop "Explore numbers line … 10 of them make a new ten" and the 5 + 38 key line "Start with the bigger number: 38." (both removed); row 148: "All 4 go in. 0 are left." is now a spoken, listed step, not a silent caption (or whatever M7E1-04 settles on).

## 4. The builder's wording calls

| Call | My view |
|---|---|
| 6. New caption "Put the ones together." | **Agree.** 4 words, taught in Unit 4 ("put together"), the same words as the Practice hint, and it matches the picture (the orange cubes hop next to the green ones). It removes the old "Add the ones first: 4 and 5." → "4 ones and 5 ones." echo. Imperative like the other captions ("Keep 38 whole."), so the list reads as one voice. |
| 7. Number-sentence lines not read aloud | **Agree for K–1.** Every caption already says the move in words; reading "= 30 + 8 + 5" too would add about 5 spoken words and a symbol string to every step. The 🔊 "Read this step" button also reads only the caption, which is consistent. Revisit only if Mr. Lee wants the lines heard like MG5 Extending (`readWork`). |
| 5. Merged steps (hops + "10!" with "8 needs 2 more…"; hops + "38 + 2 = 40" with "2 of the 5 fill the ten") | **Agree,** except the 36 + 4 pair (M7E1-04), where the two steps should be one. |
| 5. "10!" and "40!" left out of the list | **Agree.** Step 2 already says "to make 10" and step 4 "= 40"; the pops still show. Spoken alone they were exclamations, not sentences, and would have been the only one-word steps. |
| 8. Removed the two lines under the pictures | **Agree** for "8 and 5 make 13 ones. 10 of them…" (the list says it). For "Start with the bigger number: 38." see M7E1-06: the 5 + 38 step 1 should then say "5 + 38." |

## 5. What's working well

- All captions are within the K–1 limits: 0% over, the longest is 2 short sentences ("2 of the 5 fill the ten. 38 + 2 = 40.").
- Every math word in the captions was taught earlier in this lab or in MG1 (keep … whole, fill the ten, the rest, new ten, tens, ones, make 10, go in, 0 are left).
- Singular forms hold at every "Your numbers" value checked: "1 of the 5 fills the ten.", "1 ten and 1 more ten is 2 tens.", "The 1 goes in.", "9 needs 1 more to make 10."
- Check show-its and Practice Show me keep one voice: the Check's "Watch: …" line or the Show me line is spoken, the listed captions are silent, and the words agree (e.g. Check 2's "Watch: 24 needs 6 more to make 30." over "24 needs 6 more to make 30.").
- Look here on "How many tens now?" (new) reads "Look here. Watch the new ten. A full ten is a new ten.": clear and no answer shown.
- No Look-here jump states its question's answer.

## 6. Out of my lane

- **Listening load of the opening pass (curriculum / Ask user):** 6 pictures in a row is about 36 spoken captions (~3 minutes) before the pass ends. A tap stops it, but a K–1 child who waits hears a lot. Builder judgment call 2 already offers "play only the first tab".
- Check 3's follow-up "How many tens now?" is a Ones-first question whose Look here opens a Fill-the-ten picture (36 + 4). The words match well enough; whether the change of way confuses is the curriculum checker's call.
- The "Look here" arrow can cover the start of the one-line note (build call 12); if the note is read aloud on a Look here, the student can't see its first words.

## 7. Guideline gaps

- **checklist.md §3, new row "Look-here line + jump"** (source: MG2 Unit 7 step player, 2026-12-04; scope: all labs whose Look here jumps to a step and reads it): "When a Look here jumps to a step and reads it, read the line and the step as one: the line must not repeat the step's words, must not quote a different step, and must name something the step's picture does ('Watch the ten fill' only where the ten fills)."
- **english-learners.md, "Name the example a pointer is about":** say whether a K–1 Look here may skip the name when the opened tab shows the problem (see M7E1-08).

## 8. What I could not check

- Real speech (iOS voices), especially how "5 + 38. Keep the bigger number whole: 38." and the Look-here line + step read run together, and the timing on Slow.
- That the Look-here line always finishes before the step is read (the code waits for other reading, `StepListPlayer.tsx` 485–497; not heard).
- I did not open a browser; the screenshots `all-steps-38-5-ones-1280.png` and `look-swap-1280.png` were viewed. In the first, the captions' numbers look black, not colored; the curriculum checker should confirm the color match.
- Real students.
