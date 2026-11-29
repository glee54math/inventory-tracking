# MG1 Addition & Subtraction Within 20 — cycle "all6", round 1, fixes

- **Lab:** MG1 `AdditionAndSubtractionWithin20Lab`, all 6 units, their Tests, the Module Test, the shell, and the shared `NumberPad`
- **Work order:** `all6-round-1-merged.md` (every **Fix** row); detail from `all6-round-1-curriculum.md` (§4a = Unit 1 redesign spec) and `all6-round-1-english.md`
- **Date:** 2026-11-28 · **Grade band:** K–1 · Not committed.

## 1. Summary

**33 rows: 31 Fixed, 2 Partly fixed, 0 Needs decision, 0 Not fixed.**

- **Partly fixed:**
  - **C1-01 group:** the Unit 1 redesign is built. Five small changes from §4a are listed in the notes under the item table.
  - **E1-07:** the old "Count one more / back" buttons are gone. The new "🐸 One hop" button stops at the number the student picked, so the frog never reaches the end of the line, and the two end-of-line sentences aren't needed.
- **One spec change from the merged list (E1-22):** the Test ribbons are **"striped / dotted"**, not "red / blue". The builder rule says color words in a story must match the colors on screen (MG1 is green and orange). The English report offered "striped / dotted" as the other choice.
- **Verification:**
  - Static checks: `tsc` 0 errors, `eslint` 0 errors, `vite build` OK.
  - Count back never takes away more than 5 in 20,000 draws per generator (Practice, Test and Module Test).
  - The number-pad fix grades on the first tap in MG1. MK1 and MG2 have no floating-pad boxes in Practice.
  - Screenshots at 820×1180 and 1180×820 are in `C:\Users\GABRIE~1\AppData\Local\Temp\claude\9e6f54297e792395\1cdd81ad-e70f-4cd9-93ad-f04a77285df2\scratchpad\shots\all6-fix\`.

## 2. Item table

| ID | Status | What changed | Where |
|---|---|---|---|
| C1-01 + C1-02 + C1-03 + C1-07 + C1-08 + C1-09 + C1-10 | Fixed (see notes) | New `diagrams/CountAnimations.tsx`:<br>• `HopLine`: big 0–20 line; tick numbers 18–20 px; hop numbers 1, 2, 3 above orange arcs; start ring with its tag *below* the line; a frog hops one arc at a time; the numbers it lands on turn orange.<br>• `CountOnBackPlayer`: equation above; 🔒 Start / "+ Count on" or "− Take away" role boxes; the boxes slide when the smaller number is written first; numbered counters hop into the Start frame, or fly to the Take away box numbered 1, 2, 3; "10!"; Start becomes End.<br>Explore loops it (6 + 3, 11 − 4), with "🔄 Swap", "🐸 One hop" and "🔁 Watch again". CFU show-it plays once (`run="once"`) and "done" holds the end. Practice Show me plays once with `showMeHoldMs` from `playMs` (`countOnBackMs`; `holdFor` removed). Tests show the ask beat only. Colors: Start green, counted / taken orange, End purple. The ask beat is colored as written. | `diagrams/CountAnimations.tsx` (new), `diagrams/index.ts`, `units/CountingOnAndBack.tsx` (rewritten), `units/CountingOnAndBackTest.tsx` |
| C1-04 (+ E1 out-of-lane #3) | Fixed | `countBackCross`: start 11–14, take 2–5, result < 10 (15 − 5 is already 10, so 15 never fits). Test: `countBackCrossNumberQuestion` uses the same limits; `countBackHowManyTimesChoiceQuestion` takes 2–5; `countBackSayNumbersQuestion` starts 11–14 and takes 2–5. Unit 3 `takeFromResult`: when the change is more than 5, the hint, Show me and picture use `takeAwayHelp` / `TakeAwayHelp` / `takeAwayMs` (the shorter way, as in Units 4–6). | `CountingOnAndBack.tsx` `countingProblem`; `CountingOnAndBackTest.tsx`; `AddToTakeFromWordProblems.tsx` takeFromResult |
| C1-05 | Fixed | When focus leaves a pad box, the floating pad (and the `:has(.numpad-float)` room under the page) now closes just after the next `click`. If no click comes (Tab key), it closes after 450 ms once no pointer is held down. A new focus on a pad box cancels the close. The pad's "Done" key still closes it at once. Pad placement is unchanged. | `shared/components/NumberPad.tsx` (`NumberPad` effect) |
| C1-06 | Fixed | **"Get to 10 first":** the still frame is now `GetToTenPlayer run="loop"`, keyed by the numbers; the bond and strips stay under it, inside `mt-sub`. **"Same total":** a `PutTogetherPicture` (Part + Part = Total, joining on a loop). "➡️ Move one over" / "⬅️ Move one back" play one counter hopping between the parts while the Total stays (`MoveOne`). The two bonds and the strip stay below. | `MakingTenAndDecomposing.tsx` Explore |
| E1-16 | Fixed | Unit 3 pictures: the change box is tagged **"Change"** and shows "+ 3" / "− 3" (new optional `MissingBox.prefix`). Missing state: "Change — missing!". FrogStory tag: "Change: + 3" / "Change: − 3". `StoryRolesPlayer` changed the same way. | `diagrams/StoryAnimations.tsx`, `diagrams/AnimKit.tsx` |
| E1-26 | Fixed | Step 1 explain: "Yes! Add 8 + 2 first." Prompt: "Why add 8 + 2 first? 8 and 2 make ☐." Explain: "8 and 2 make 10. That is why you add them first." Show me: "8 + 2 = 10. 8 and 2 make 10." Wrap-up: "… = 14. You made 10 first." | `FluencyFactsWithin20.tsx` three-numbers problem |
| C1-11 | Fixed | `KeepBreakFrames … sum` in "Making ten": "9 + 4 = ?" sits above, and the "?" becomes the total once the ten is made. | `MakingTenAndDecomposing.tsx` Explore |
| C1-12 | Fixed | Module Test swaps: U1 `countBackSimpleNumberQuestion` → `countOnSmallFirstNumberQuestion`; U4 `compareBiggerUnknownNumberQuestion` → `compareSmallerUnknownNumberQuestion`; U5 `factsWithin10AddNumberQuestion` → `factsWithin20SubNumberQuestion`. 30 questions, pass mark 28 (checked). | `units/ModuleTest.tsx` |
| C1-14 | Fixed | Explore panel gets class `as20-explore`; the MG1 stylesheet adds 72 px of bottom padding for the read-aloud bar. The shared toolbar is unchanged. | shell, `MG1_…_styles.css` |
| C1-16 | Fixed | Challenge `fewerAddChallenge`, 1st miss or hint: `CompareLoop mode="more" run="start"` (the known row plus a dashed "?" row) instead of both full rows. | `PutTogetherCompareWordProblems.tsx` |
| E1-01 | Fixed | "land on 10" → "get to 10" (Explore line, Practice Show me). "Make a ten" → "Make 10" in the U2 CFU Q4, U2 Practice story, U2 Test (3 places) and U5 Test. | Unit 2 files, `FluencyFactsWithin20Test.tsx` |
| E1-02 | Fixed | "Fill the ten first. Then add the rest." | U2 Explore |
| E1-03 (part) | Fixed | "Type both numbers." | `PutTogetherCompareWordProblemsTest.tsx` |
| E1-04 | Fixed | "Start at {n}" when a number follows: U3 CFU nudges, takeFromResult hint and Show me, FrogStory caption; U4 CFU nudges, part-missing Show me lines, Practice hints, Test hint. "Start with the total / the bigger number" stays where no number follows. | U3, U4 files, `StoryAnimations.tsx` |
| E1-05 | Fixed | `LOOK.many` says "Look here. Count on one at a time." | `CountingOnAndBack.tsx` |
| E1-06 | Fixed | Shown only after the student's own hops: "You hopped 2 times. Now you are on 8. You did not go back to 1. You kept counting from 6." | U1 Explore |
| E1-07 | Partly | The end-of-line controls are gone (see Summary). | U1 Explore |
| E1-08 | Fixed | "Where did you land?" / "You said 11, 10, 9. You landed on 9." | U1 Practice |
| E1-09 | Fixed | Key Idea: "Start at the bigger number. Then count on." | U1 |
| E1-10 | Fixed | "This is a number bond. The top is the total. The two circles are its parts."; aria "Number bond: total N, parts N and N". | U2 Explore, `PartPartWhole.tsx` |
| E1-11 | Fixed | "Start at 10. Take away the rest." | U2 Practice |
| E1-12 | Fixed | "Get to 10 first. 13 − 5 = ?" | U2 Test |
| E1-13 | Fixed | "3 and how many more make 5?" / "5 − 3 = 2. Take away 2 more." | U2 Practice and Test |
| E1-14 | Fixed | Show me says "Move {k} back: …" when the first number grows. | U2 Practice |
| E1-15 | Fixed | "{a1} got bigger. So the box gets smaller." / "{a1} got {k} bigger. The total stays the same." | U2 Test |
| E1-17 | Fixed | "End missing? Add the change to the start." / (take) "End missing? Begin at the start. Take away the change." / "Start missing? Go back from the end. Take away 3." (Take From: "Add back 3.") / Test "Begin at the start. Add the change." / "… Take away the change." / LOOK "Look here. Begin at the start. Add more." | U3 Explore, CFU, Test |
| E1-18 | Fixed | The change stepper's minimum is 1. | U3 Explore |
| E1-19 | Fixed | Dropped "How many buttons does Nora have left?". | U3 Test |
| E1-20 | Fixed | Key Idea and the matching Practice hint: "Think about what happens. Did it go up or down?" | U3 |
| E1-21 | Fixed | "take away the 4 he got" / "add back the 3 she lost". | U3 Test |
| E1-22 | Fixed (spec change) | Stickers "star / heart"; ribbons **"striped / dotted"** (see Summary). | U4 Practice and Test |
| E1-23 | Fixed | Compare buckets and Challenge: "Look at the two rows. Who has more?" (`sentenceChoice(…, compare)`). Put-together stories keep their own hint. | U4 Practice |
| E1-24 | Fixed | When both have the same: "… Match them up. Are there extras?" | U4 Explore |
| E1-25 | Fixed | "Which one matches the story?" for every Practice story. | U4 Practice |
| E1-27 | Fixed | "5 + 0 = 5. Adding 0 keeps the number the same." / "Add to take away. 8 + ☐ = 12. …" | U5 |
| E1-28 | Fixed | "Add it up. Are both sides the same?" | U6 Practice and Test |
| E1-29 | Fixed | "👀 Show the hidden number". | U6 Explore |
| E1-30 | Fixed | "The total can come first. Tap Flip." / "Look here. The total can come first." | U6 |
| E1-31 | Fixed | "What goes with 6 to make 11?" (both hints). | U6 Practice |
| E1-32 | Fixed | "Tap again to clear all stars". | shell |
| C1-13 | Fixed | Three buttons: a, the other number (now 2 or more, so it's never "1"), and 1. | U1 Test `startFromKnownChoiceQuestion` |
| E1-33 | Fixed | Unit 1 section rewritten; rows added or updated for Units 2–6 and "Words this lab avoids"; Finding 2 notes the "boxes" decision. | `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md` |
| tryMe follow-up | Fixed (no code needed) | `tryMe.ts` styles every `button.btn` in Explore, so "🔄 Swap", "🐸 One hop", "🔁 Watch again" and Unit 2's move buttons get the try-me look on their own (seen in screenshots). No new label contains "Stop". The old "➕ Count one more" is gone. | — |

**Notes on the Unit 1 redesign (how it differs from §4a):**
1. **Count-on stepper labels.** They are "First number" / "Second number", not "Start" / "Count on". With 🔄 Swap the first number is often *not* the Start, so a "Start" label would contradict the picture. Count back keeps "Start" / "Take away".
2. **Smallest count-on is 1, not 0.** A count of 0 has no hops. This matches the E1-18 choice in Unit 3.
3. **Swap colors.** Before the numbers get their jobs (the "ask" beat), they are colored as written, which C1-09 requires. When the swap beat makes the bigger number the 🔒 Start, it turns green. This is the only recolor, and it happens at the moment the job is given. After that, Start is green, the counted part orange and End purple, which C1-08 requires.
4. **CFU first miss on Q1 and Q3.** These keep the ask picture instead of "frog on the start, one hop". The start is these questions' answer, so showing it after one wrong try would hand it over. Q2 and Q4 do take one hop on the first miss.
5. **Count-back counters in the Take away box.** They are numbered 1, 2, 3 without an ✕. The ✕ glyph covered the numbers, and those numbers are the off-by-one lesson. The hole a counter leaves in the Start frame stays dashed, and then fades.

Also:
- The `cob-bigger` Look-here plays 2 + 9 = 11, as the spec says. 11 is Q2's answer, but Q2 is already answered when Q3's pointer appears.
- On a narrow column (landscape Practice), the hop line shows a window around the hops (for example 7–20) so the numbers stay at least 24 px apart. At full width it shows 0–20.
- Test pictures use `bare`: the boxes and the equation only, no line and no caption, so the question fits on one iPad screen.

## 3. Changed files

| File | Shared? | Notes |
|---|---|---|
| `src/pages/math-levels/shared/components/NumberPad.tsx` | **Shared — every lab with the floating pad** (MK1–MK4, MG1–MG4, MG5+ early modes) | Close timing only; placement untouched |
| `MG1/AdditionAndSubtractionWithin20Lab/diagrams/CountAnimations.tsx` | new, MG1 only | |
| `MG1/…/diagrams/index.ts` | MG1 | exports |
| `MG1/…/diagrams/AnimKit.tsx` | MG1 (all units) | `RoleBox` takes `tag={null}` (no tag); `MissingBox.prefix` (optional; unset = unchanged) |
| `MG1/…/diagrams/StoryAnimations.tsx` | MG1 U3 | Change tags |
| `MG1/…/diagrams/PartPartWhole.tsx` | MG1 (U2, U4 bonds) | aria label |
| `MG1/…/units/CountingOnAndBack.tsx` | MG1 U1 | rewritten |
| `MG1/…/units/CountingOnAndBackTest.tsx` | MG1 U1 Test + Module Test | |
| `MG1/…/units/ModuleTest.tsx` | | |
| `MG1/…/units/MakingTenAndDecomposing.tsx`, `MakingTenAndDecomposingTest.tsx` | | |
| `MG1/…/units/AddToTakeFromWordProblems.tsx`, `AddToTakeFromWordProblemsTest.tsx` | | |
| `MG1/…/units/PutTogetherCompareWordProblems.tsx`, `PutTogetherCompareWordProblemsTest.tsx` | | |
| `MG1/…/units/FluencyFactsWithin20.tsx`, `FluencyFactsWithin20Test.tsx` | | |
| `MG1/…/units/EqualSignAndEquations.tsx`, `EqualSignAndEquationsTest.tsx` | | |
| `MG1/MG1_AdditionAndSubtractionWithin20Lab.tsx` | shell | E1-32; `as20-explore` class |
| `MG1/MG1_AdditionAndSubtractionWithin20Lab_styles.css` | | C1-14 padding |
| `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md` | | E1-33 |

No other lab's shell or `UnitView` changed; none of the changes are in the near-copy shell code. Every MG1 shell already passes `onRetrySame` with the retry lock, so no "Try one like it" work was needed.

## 4. New or rewritten student text

**Unit 1 picture captions** (`CountAnimations.tsx`, shown but not read aloud; the boxes' read-aloud line is listed under Explore):
- "6 + 3" (the ask beat)
- "Start at 6." / "Start at the bigger number: 9." / "Start at 12. Take away 3."
- "6 … 7, 8, 9" / "12 … 11, 10, 9"
- "3 hops. 6 + 3 = 9." / "1 hop. …" / "4 hops back. 11 − 4 = 7."
- Tags: "🔒 Start", "End", "+ Count on", "− Take away", "start", "don't count 12"

**Unit 1 Explore:**
- Segmented control "➕ Count on" / "➖ Count back"
- Steppers "First number", "Second number", "Start", "Take away"
- Buttons "🔄 Swap", "🐸 One hop", "🔁 Watch again"
- Read-aloud lines:
  - "Start at the bigger number. Count on one at a time."
  - "Start at the number you have. Count back one at a time."
  - "Start at 6. Don't go back to 1." (spot `cob-keep`)
  - "Start at the bigger number: 9. Count on 2." (spot `cob-bigger`)
  - "One hop for each one you take away." (spot `cob-back-rule`)
  - "You hopped 2 times. Now you are on 8. You did not go back to 1. You kept counting from 6." (count back drops the second sentence)

**Unit 1 CFU and Practice:**
- LOOK.many "Look here. Count on one at a time."
- Practice step 2 Show me: "One hop from 9. One more than 9 is 10."
- Practice hint "Where did you land?"; Show me "You said 12, 11, 10, 9. You landed on 9."
- Key Idea "Start at the bigger number. Then count on."

**Unit 2:**
- "This is a number bond. The top is the total. The two circles are its parts."
- "Fill the ten first. Then add the rest."
- "Take away to get to 10 first. Then take away the rest."
- CFU Q4 "7 + 5. Make 10. What is the total?"
- Practice:
  - Story "Find 8 + 6. Make 10."
  - Show me "13 is 10 and 3 more. Take away 3 to get to 10."
  - "3 and how many more make 5?" / "5 − 3 = 2. Take away 2 more."
  - "Start at 10. Take away the rest."
  - "… Move 2 back: …"
- Test:
  - "Make 10. What is 8 + 5?" / "6 + 9. Make 10. What is the total?"
  - Hint "3 and how many more make 5?"; explain "5 − 3 = 2. Take away 2 more. 10 is not the answer yet."
  - "Get to 10 first. 13 − 5 = ?"
  - "6 got bigger. So the box gets smaller." / "6 got 2 bigger. The total stays the same."
- Explore Same total picture: "Move one to orange / green." and "… The total stays the same." (the existing Unit 4 picture lines)

**Unit 3:**
- Tags "Change: + 3" / "Change: − 3", "Change", "Change — missing!"; box number "+ 3"
- FrogStory "Start at 5. Add 3."
- Missing lines:
  - "End missing? Add the change to the start."
  - "End missing? Begin at the start. Take away the change."
  - "Start missing? Go back from the end. Take away 3."
  - "Start missing? Go back from the end. Add back 3."
- LOOK.story "Look here. Begin at the start. Add more."
- CFU nudges "Start at 6. Count on 5." / "Start at 6. Count on to 11."
- Practice takeFromResult hint and Show me "Start at 12. Count back 3." / "Start at 12. Take away 3. Count back: 11, 10, 9."; for a change over 5, the `takeAwayHelp` lines (already reviewed in u456)
- Hint and Key Idea "Think about what happens. Did it go up or down?"
- Test:
  - "Begin at the start. Add the change." / "Begin at the start. Take away the change."
  - "… To find the start, take away the 4 he got." / "… add back the 3 she lost."
  - "Nora had 9 buttons. Then she gave away 3. What is missing?"

**Unit 4:**
- "Start at 6. Take away the 2." / "Start at 6. Take away the 5."
- "Start at 12. Count back 2: …" / "Start at 12. Take away the 8. Count the rest: …" / "Start at 13. Take away 3 to get to 10. …" / "Start at 15. Take away the 4. Keep the ten. …"
- "Start at 9. Take away 4."
- "Which one matches the story?"; compare hint "Look at the two rows. Who has more?"
- "Lily has 5. Ben has 5. Match them up. Are there extras?"
- Pools: "star / heart" stickers, "striped / dotted" ribbons
- Test "Type both numbers."

**Unit 5:**
- "Yes! Add 8 + 2 first."
- "Why add 8 + 2 first? 8 and 2 make ☐."
- "8 and 2 make 10. That is why you add them first."
- "8 + 2 = 10. 8 and 2 make 10."
- "4 + 8 + 2 = 14. You made 10 first."
- "5 + 0 = 5. Adding 0 keeps the number the same."
- "Add to take away. 8 + ☐ = 12. What number goes in the box?"

**Unit 6:**
- "👀 Show the hidden number"
- "The total can come first. Tap Flip."
- "Look here. The total can come first."
- "What goes with 6 to make 11?"
- "Add it up. Are both sides the same?"

**Shell:** "Tap again to clear all stars".

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass (0 errors) |
| `npx eslint src/pages/math-levels/MG1 src/pages/math-levels/shared/components/NumberPad.tsx` | Pass: 0 errors. 71 warnings, all `react-refresh/only-export-components` (the pattern already used across the codebase) |
| `npx vite build` | Pass. Only chunk-size warnings; no "does not provide an export" |
| Test ↔ unit import check | Pass (`CountingOnAndBack.tsx` imports its Test; the Test imports only `../diagrams`) |
| Brute force, 20,000 rounds in the browser on the real modules | Pass. Biggest count-back take-away is **5** in every Unit 1 generator: Practice `countBackSmall` 2–4 and `countBackCross` 2–5; Test simple 1–4, how-many-times 2–5, cross 2–5, sequence 3–5, say-numbers 2–5; the Module Test's U1 count-back questions 2–5. No result below 0 or above 20, `countBackCross` always ends below 10, count-on answers right, the order-based buckets hold. `startFromKnownChoiceQuestion` always has 3 different buttons. The Module Test has 30 questions, `MODULE_TEST_TOTAL` 30, pass 28 |
| `english-check.cjs --grade 1` on the changed files | Pass. 0% of task / after-answer / screen text is over the limit. Flags: "keep … whole" (user-approved), "start" as a story part, and "1 times" plurals that can't happen (every count back with that sentence takes away 2 or more) |
| Browser: help ladder (U1 count on, 820×1180, touch) | Wrong, wrong → Show me plays one or all hops. "Got it" is gray at 0.3 s and turns on at ~4.3 s (matches the play). After finishing: "Solved, with help.", no ⭐, "Try one like it" shown, "Next problem" disabled. Speech wasn't logged (sound was off after "No thanks") |
| Browser: C1-05 (MG1, touch, both sizes) | Counted back with the floating pad open, then **one** touch tap on the step's Check graded the step. The pad closed, and `scrollY` stayed the same (392 → 392, 465 → 465). MK1 and MG2: no Practice step there uses the floating pad (25 problems a unit checked with the CFU gate opened). Their pads are the inline kind, whose code didn't change |
| Browser: CFU stays one at a time; Q2/Q3 show-it plays; Look here appears | Pass (screenshots) |
| Browser: Test screen fit, U1 Q1 and a count-back question | Pass at 820×1180 and 1180×820 (landscape re-shot after `bare`) |
| Dark mode, 1366×768, 5-size pad placement | Not re-run (no palette or pad-placement code changed) |

**Screenshots** (all in `C:\Users\GABRIE~1\AppData\Local\Temp\claude\9e6f54297e792395\1cdd81ad-e70f-4cd9-93ad-f04a77285df2\scratchpad\shots\all6-fix\`, `-p` = 820×1180, `-l` = 1180×820):
- `u1-explore-on-midhop-*`, `u1-explore-on-after-*`, `u1-explore-swap-moving-*`, `u1-explore-swap-after-*`, `u1-explore-onehop2-*`, `u1-explore-back-midhop-*`, `u1-explore-back-after-*`, `u1-explore-page-*`, `u1-firstload-*`
- `u1-cfu-q2-showit-mid-*`, `u1-cfu-q2-showit-end-*`, `u1-cfu-q3-showit-swap-*`
- `u1-prac-on-step2-*`, `u1-prac-on-showme-onehop-*`, `u1-prac-on-showme-end-p`, `u1-prac-back-showme-mid-*`
- `u1-test-q1-*`, `u1-test-q7-p`
- `u2-get-to-10-*`, `u2-same-total-move-*`, `u2-making-ten-eq-*`
- `u3-frog-change-tag-*`, `u3-missing-change-tag-*`

The temporary harness (`pel-sr-ims/__fix_harness/`) is deleted, the port-5331 server is stopped, and the scratch scripts are removed.

## 6. Noticed, not fixed

- Unit 2's goal still says "Make a ten to add and take away." (E1-01 listed only CFU, Practice and Test). Possible text: "Make 10 to add and take away."
- In portrait Practice, the read-aloud bar can sit over "Show hint" when a step is near the bottom of the screen (seen in `u1-prac-on-step2-p.png`). This is the shared toolbar, the same in every unit.
- The landscape Practice picture column is narrow, so Unit 1's two role boxes wrap onto two rows when the Start needs two ten-frames (`u1-prac-on-showme-onehop-l.png`). It is readable, but "+" sits at the end of the first row.
- The CFU Q3 answer box (7) is green, the Start color. In the ask picture the 3 is green (written first). Kept so the box names the role (Start); a neutral box tone would need a new `KCheck` tone.
- Unit 4 "Start with the total: 12." (`partMissingSteps` caption) keeps "Start with" even though a number follows, because it names the Total role. The next English round can decide.
- Speech wasn't captured in this harness, so spoken pacing on a real iPad is still unchecked. The C1-05 timing on iOS Safari (blur before click) is also unverified.
