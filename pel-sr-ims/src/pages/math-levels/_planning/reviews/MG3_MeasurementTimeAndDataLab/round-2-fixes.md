# MG3 Measurement, Time and Data: round 2 (final) fixes (2026-12-03)

The fix list is `round-2-merged.md`, and Mr. Lee's decision on E2-18 was followed. Paths below are under `src/pages/math-levels/MG3/MeasurementTimeAndDataLab/` unless they say otherwise.

## Summary counts
| Status | Items |
|---|---|
| Fixed | 18 (C1-10, C2-22, C2-23, C2-24, C2-25, C2-26, C2-27, E2-17, E2-18, E2-19, E2-20, E2-21, E2-22, E2-23, E2-24, plus the vocabulary update) |
| Partly / closest change | 1: C2-27 (a third way, see the table) |
| Not fixed | 0 |
| Needs decision | 0 |
| Open hand check | Number pad position on "What time is it?" (screenshots below; one thing to look at, at 768×1024) |

## Items
| ID | Status | Change | File:line |
|---|---|---|---|
| C1-10 | Fixed | Unit 2 Show me count-alongs key only on `help.showMe && help.step === k`. The `done < …` checks are gone, so the tiles now count one a second during Show me (browser: 0,1,2,3,…). | units/MeasuringWithUnits.tsx:319, :348, :380 |
| C2-22 | Fixed | "Sam is right" tiles are numbered only after step 2 (`all={done >= 2}`). Browser check: 0 numbers on the picture before the count step is done. | units/MeasuringWithUnits.tsx:319 |
| C2-23 | Fixed | During Show me, the extras are numbered one a second and "Got it" waits until the count ends. Unit 4 uses a new `CountRingGraph` and `showMeHoldMs: countHold(diff)` on both steps. Unit 1 "How many blocks longer?" uses a new `CountRods` (the shared rods' existing `extraShown` prop) with `showMeHoldMs`. | units/OrganizingData.tsx:301, :486, :499; units/ComparingOrderingLength.tsx:440, :496 |
| C2-24 | Fixed | In both copies of `lateStarts()`, when the shortest rod isn't the one sticking out, 30% of the time it starts late enough to end past the rod at the line. Script over the Test generator, 100k: "ends first = shortest" 48.9%, "goes furthest = longest" 50.2%, "latest start = shortest" 58.4%. All are 60% or less, and a rod always starts at the line. On the Unit Test the third different-starts item asks shortest or longest at random, and so does the Module Test's item. | units/ComparingOrderingLength.tsx:430-433; units/ComparingOrderingLengthTest.tsx:64-70, :167; units/ModuleTest.tsx:36 |
| C2-25 | Fixed | Explore `draggableReorder={lined}`: row taps start reordering only once every bar starts at the line. Browser: 0 rows picked while the starts are mixed, 1 once they are lined up. | units/ComparingOrderingLength.tsx:353 |
| C2-26 | Fixed | Half the time Practice asks the Check/Test form "Which is {longer/shorter}, the {x} or the {y}?" with the two name buttons plus "We can't tell" (a guess is still 1 in 3). The other half keeps "Is the {P} longer or shorter…". | units/ComparingOrderingLength.tsx:601, prompt/answers in `indirectProblem` |
| C2-27 | Fixed (closest) | I did not use either of the report's two options. Once the dashed pictures carry "13, 14" (during Show me and after), the rows' own numbers are hidden, so the first row no longer reads "1, 2, 3, 13, 14". On a miss the rows keep their numbers and the dashed pictures stay unnumbered, so the answer is not printed. | units/OrganizingData.tsx:524-528 |
| E2-17 | Fixed (option a, MG3 only) | A big "1 / 2 / 3" under each clock in the Test pick. The explain starts "Clock 3. …", so the results page names a clock the student saw. | units/TellingTimeTest.tsx:92-101 |
| E2-18 | Fixed as decided | In the words-only Test item the Key is never the middle thing: if it is drawn as the middle thing, it swaps to become the shortest. Script: 0 times in the middle out of 90k questions. Practice is unchanged. | units/ComparingOrderingLengthTest.tsx:131-134 |
| E2-19 | Fixed | Choice lists dropped from the prompts: U1 Check Q1 "Which one is longest?"; U3 Check Q1 + twin "Which hand tells the hour?"; U4 Check Q4 "Which row has the fewest?"; U4 Practice "Which row has the {most/fewest}?" The two-way questions are kept. | units/ComparingOrderingLength.tsx:105; units/TellingTime.tsx:106, :118; units/OrganizingData.tsx:117, sort step 4 |
| E2-19 add-on (coordinator: Practice and Tests also read their buttons now) | Fixed (nothing more to change) | I checked every MG3 Practice and Test prompt (all `choice` / `pictureChoice` steps in the 4 units, 4 Tests and the Module Test). The only one that listed its buttons was Practice "Sort and count" step 4, already cut to "Which row has the {most}?" above. Kept as natural two-way questions (the names are part of the question, as E2-19 says): Practice "Which is longer/shorter, the x or the y?" / "Is the {P} longer or shorter than the {Q}?" (buttons are full sentences plus "We can't tell") and the Test's words-only "Which is longer, the x or the y?". The Check's "Is it 7:00 or 7:30?" / "So is it 4:30 or 5:30?" are kept too. The other prompts are bare questions ("Which one is shortest?", "Did Sam make a mistake?", "What time is it?", "Which clock shows 4:30?", "Which row has the most?", "What is the hour?"). | units/*.tsx, units/*Test.tsx |
| E2-20 | Fixed | "The long hand is on 6. That is half past." | units/TellingTime.tsx:379 |
| E2-21 | Fixed | "Count each kind. Watch the picture graph fill up." | units/OrganizingData.tsx:328 |
| E2-22 | Fixed | Sort example caption: "The dogs row has the fewest." The sort problem's Show me now ends with the answer: "… The bananas row has the most." | diagrams/MovingPictures.tsx:543; units/OrganizingData.tsx (sortRaw step 4 showMe) |
| E2-23 | Fixed | "Look at the long one. Count only the extra blocks." | units/ComparingOrderingLength.tsx:494 |
| E2-24 | Fixed | The MG3-local `StringPlayer` gets an optional `ending` prop. Practice passes "So the {P} is {longer/shorter}.", so the caption and the voice end on the same sentence (browser: "So the toothbrush is shorter."). | diagrams/MovingPictures.tsx:132, :164; units/ComparingOrderingLength.tsx:537, :620 |

## Changed files
- **Shared: none this round.**
- MG3 local diagrams: `diagrams/MovingPictures.tsx` (StringPlayer `ending`, sort caption)
- MG3 units:
  - `ComparingOrderingLength.tsx`, `ComparingOrderingLengthTest.tsx`
  - `MeasuringWithUnits.tsx`
  - `TellingTime.tsx`, `TellingTimeTest.tsx`
  - `OrganizingData.tsx`
  - `ModuleTest.tsx`
- Plan: `_planning/Grade-1/MeasurementTimeAndDataLab/vocabulary.md` ("fewest" row; new "Round 2 full-lab review fixes" section)

## New or rewritten student text
- "Which one is longest?" / "Which hand tells the hour?" / "Which row has the fewest?" / "Which row has the {most}?"
- "Look at the long one. Count only the extra blocks."
- "Which is {shorter}, the {key} or the {pencil}?" (Practice, half the time) and Show me caption "So the {key} is {shorter}."
- "The long hand is on 6. That is half past."
- Test clock pick: 1 / 2 / 3 under the clocks; explain "Clock 3. The short hand is between 4 and 5. The long hand is on 6."
- "Count each kind. Watch the picture graph fill up."
- "The dogs row has the fewest." / sort Show me "… The bananas row has the most."

## Verification
- `npx tsc --noEmit -p tsconfig.app.json`: 0 errors outside MG5/.
- eslint on MG3: 0 errors. The 27 warnings were already there.
- **Script over the real Test generators:**
  - 0 sittings with a repeated question out of 50,000 for each of the 4 Unit Tests and the Module Test.
  - The different-starts split is in the C2-24 row; the Key check is in the E2-18 row.
- **Browser (private harness, 820×1180, touch on, fake speech).** Numbers below are how many pictures were numbered, checked every 0.7 s during Show me.
  - Unit 2: "Sam is right" went 0,1,2,3,3,4,5,6. Plain count went 0,1,2,3,3,4,5. The mistake problem's end-to-end row counted up from Sam's numbers.
  - Unit 4 more: 0,1,2,3,4. Unit 4 fewer: 0,1,2,3,3,4,5.
  - Unit 4 total step 2 Show me: only "6, 7" on the dashed pictures, with the rows unnumbered.
  - Unit 1 extras: 0,1,2,3,4.
  - Third thing Show me caption: "So the toothbrush is shorter."
  - The which-form problem showed "🥕 Carrot / 🖍️ Crayon / We can't tell".
  - Explore reorder is gated as described in C2-25.
  - Unit 3 Test clock pick screenshot: "Which clock shows 1:00?" with 1 / 2 / 3 under the clocks.
  - No page errors. The only console error was the harness's own 404.
- **Number pad hand check ("What time is it?"):**
  - 820×1180: the pad sits under the boxes and does not cover the clock.
  - 1180×820: the pad sits to the left of the boxes, under the clock picture, and does not cover the clock.
  - 768×1024: the pad sits under the boxes, but its bottom rows (⌫ 0 Check) fall below the screen edge, under the Read-to-me bar, until the page scrolls. The pad's position comes from the shared number pad (the MG5 session's change), not from MG3. Please look at this by hand.

## Noticed, not fixed
- Number pad at 768×1024: see the hand check above. This is shared pad code owned by the MG5 session's change; I did not touch it.
- The sort problem's last Show me now ends "The {x} row has the {most}." Its explain line, shown after the solve, says the same sentence.
- From round 1, still open: the read-the-clock Show me and explain both say "It is 11:30."; `diagrams/UnitRuler.tsx` is unused.
- The proposed rule changes in the curriculum report (§7: help pictures key on help.step; a retry-matching fix must not remove a skill; count each naive rule) are waiting for wrap-up.
