# MG3 Measurement, Time and Data: curriculum review, round 1 (full lab)

- **Lab:** MG3 Measurement, Time and Data (`MG3/MG3_MeasurementTimeAndDataLab.tsx`, `MG3/MeasurementTimeAndDataLab/`)
- **Round:** 1 (new full-lab review: Explore with side-by-side pairs and the extra-tab tour, Check for Understanding, Practice, unit Tests, Module Test, "Try one like it")
- **Date:** 2026-12-03
- **Grade band assessed:** K–1 (built from a Grade-1 plan; audience = K/1st graders seeing it for the first time plus behind 2nd graders, alone on an iPad, mostly non-readers, audio-first).
- **Standards:** 1.MD.1, 1.MD.2, 1.MD.3, 1.MD.4 (from `_planning/CCSS_K8_STANDARDS_REFERENCE.md`; exact wording checked against the official CCSS text I know: 1.MD.2 "same-size length units", 1.MD.4 "organize, **represent**, and interpret").
- **Assumed / context:** The decisions recorded in `anim-summary.md` (rounds 1–3 of the animation review) stand and are not re-opened here unless something is broken. Evidence is from reading the code and from small calculations; I did **not** run the lab in a browser this round (see section 8).

---

## 1. Verdict

**Ready after fixes.** The Check for Understanding and the moving pictures are strong and the shell's "Try one like it" lock is complete, but four things let a student pass without the idea or show something false: the Unit 3 "Set the clock" step can never be marked wrong (in Practice it always earns a clean star, and on the Tests it can't be missed), o'clock answers are written "7 : 0", Unit 1's "different starts" problems always make the one that sticks out the shortest (a new shortcut students can learn), and the "compare with a third thing" problems can be answered by just looking at the two bars.

## 2. Top 5 changes (ranked)

1. **Unit 3 "Set the clock" must be able to be wrong** (C1-01). Report a wrong "Check hands" to the engine in Practice (hint → Show me → Try one like it), and let the Test record a wrong answer instead of waiting until it's right.
2. **Unit 1 "different starts": vary which one sticks out** (C1-03), and **make "compare with a third thing" need the third thing** (C1-04, needs your decision on the picture).
3. **Write o'clock as 7:00, never "7 : 0"** (C1-02).
4. **Unit 4: fix the "Now you try" sort that scrambles on every tap** (C1-05) and the sort-and-count Show me picture that goes blank (C1-06).
5. **Unit 2 and Unit 3 Tests: stop repeating the same question** (about half of all sittings today, C1-07).

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Compare Lengths | **Weak**: third-thing compare never needs the third thing | Strong | OK | OK | OK | **Weak**: "sticks out = shortest" every time | **Weak**: 3 of 4 kinds are picks only; patterns can be learned | OK (drag on iPad unverified) |
| 2 Measure with Tiles | OK ("same-size" not shown) | Strong | Strong | OK | OK | Strong | **Weak**: Test repeats ~54% of sittings | OK |
| 3 Tell Time | Strong | Strong | Strong | **Weak**: Set the clock has no Show me | Strong | **Weak**: "7 : 0" | **Weak**: Set the clock always clean / can't be missed on Tests; Test repeats ~51% | OK (small drag handle) |
| 4 Picture Graphs | **Weak**: student never builds ("represents") a graph | Strong | **Weak**: "Now you try" sort scrambles; "fewest" not carried | **Weak**: sort Show me blank | OK | Strong | Strong | OK |

---

## 4. All findings

### Unit 3: Tell Time

**C1-01 · Major · Layer 7 (also 4).** "Set the clock" can never be wrong, in Practice or on a Test.
- *Who it hurts:* the guesser (drags anywhere, taps "Check hands" again and again); the stuck first-timer (no Show me ever comes).
- *Evidence:* `TellingTime.tsx:26-56` `SetClockHandsStep` takes only `onDone` and prints its own "Not yet…" line; it never calls the engine's `onWrong` (`shared/engine/types.ts:404-413`, `StepProblem.tsx:513-519`). So the engine sees 0 wrong tries: no automatic hint, no Show me after the 2nd miss, the solve stays clean (a star in Mixed), and "Try one like it" is never owed. On the Tests (`TellingTimeTest.tsx:22-48`, `:95-116`), `UnitTest` shows no Next button for a custom step (`UnitTest.tsx:251-257`) and `check()` grades every custom step right (`StepProblem.tsx:339`), so the student keeps dragging until it is right, with "Not yet. Make the clock show 4:30." feedback on a Test. 4 of the 10 Unit 3 Test questions and 2 of the 20 Module Test questions can't be missed. A guesser's chance of passing the Unit 3 Test rises from about 0.04% to about 1.8%.
- *Fix:* Practice: in `SetClockHandsStep`, on a wrong Check call the second render argument, e.g. `render: (onDone, onWrong, onEdit) => <SetClockHandsStep … onWrong={onWrong} onEdit={onEdit} />`, pass a reason ("The short hand goes between 4 and 5." for a half-past miss that landed on the next hour; "Long hand on 12 is o'clock." otherwise), drop the widget's own "Not yet" line, and call `onEdit` on drag. Add a `showMe` ("Half past 4: the short hand goes past 4, halfway to 5. The long hand goes to 6.") and draw the target on the clock during Show me. Tests: either (a) **recommended**, turn the Test item into a pick of 3 clock pictures ("Which clock shows 4:30?": right one, the next-hour trap 5:30, and 4:00), like Check Q4; or (b) add an optional grade result to custom steps in the engine so a Test widget's single "Check hands" submits the time and `UnitTest` marks it right or wrong (shared engine change; check MK4's custom steps after).

**C1-02 · Major · Layer 6.** O'clock answers are written "7 : 0".
- *Who it hurts:* everyone; 1.MD.3 is "tell and **write** time".
- *Evidence:* the read-the-clock step is a two-box `ratio` step with `answer: [hour, 0]` (`TellingTime.tsx:351-376`). The engine writes ratio answers as `${a} : ${b}` (`StepProblem.tsx:67`), so the answer chip that stays on screen after every o'clock solve, and the Show me line "The answer is …", read "7 : 0" (with spaces; half past reads "4 : 30"). Typing "0" in the minutes box is accepted, so "7:0" is treated as right.
- *Fix:* add an optional answer label to the ratio step (additive, e.g. `answerLabel?: string`, used by `answerText` when set) and pass `clockLabel(t)`; or render the minutes box with a fixed two-digit look ("00") and say in the prompt "Type 00 for o'clock". At least the chip and Show me must say "7:00".

**C1-07 (Unit 3 part) · Major · Layer 7.** See the Tests section below.

**C1-16 · Minor · Layer 8 (Unverified on a device).** The drag handle is small.
- *Evidence:* `diagrams/Clock.tsx:111-120`: the grab circle is r = 14 at the tip of a 36-unit short hand on a 164 px clock (about a 28 px target). A K finger covers it, and it sits near the long hand.
- *Fix:* draw the drag clocks at 220 px in Explore, Practice and Test, make the hit circle r = 24, or let a drag anywhere on the face move the short hand (the angle from the center is already computed).

### Unit 1: Compare Lengths

**C1-03 · Major · Layer 6 (also 7).** In every "different starts" picture the one that sticks out is the shortest, and the longest starts at the line.
- *Who it hurts:* the guesser and the procedure-follower. They can learn "the one that sticks out is shortest; the one at the line is longest" instead of "line up the starts".
- *Evidence:* Practice `misalignedOrderProblem` (`ComparingOrderingLength.tsx:381-399`): the long rod always starts at 0, the short rod always starts late and always ends 1–2 past the long one. The Test generator is the same (`ComparingOrderingLengthTest.tsx:55-71`). Check Q2 and its twin (`:61-63`) and Explore's line-up example (`:241`) are the same shape. Only the typed rod questions (Q3) break it. The builder rule "Verify taught statements from more than one direction" applies.
- *Fix:* in Practice and the Test, pick the late starter at random: about half the time the trap (the shortest or the middle one starts late and sticks out past the longest), the other times the longest starts late and also sticks out (so "sticks out" is sometimes right) and a shorter one starts at the line. Keep at least one bar at the line every time. Count the split in a script (no "sticks out" rule above ~60%).

**C1-04 · Major · Layer 1 (also 6). Needs the user's decision.** "Compare with a third thing" can be answered by looking at the two bars; the string is never needed.
- *Who it hurts:* every persona. 1.MD.1's new idea is comparing two things *indirectly*; Practice and Test never require it.
- *Evidence:* `indirectProblem` (`ComparingOrderingLength.tsx:441-519`) and `indirectComparisonQuestion` (`ComparingOrderingLengthTest.tsx:84-138`) draw A (9–12) and B (2–4) in two rows that both start at the left edge. Same-scale bucket: A is 180–240 px, B 40–80 px. "Counter to glance" bucket: row 1 is scaled so A = 190 px, row 2 so the string = 190 px, which makes B at most 152 px; A still always looks longer. The plan asks for a bucket where "the student must reason rather than eyeball".
- *Options:* (a) **Recommended:** A and B are never on screen together. The picture shows "A and the string" first; when the question opens, that row slides away (A becomes a name card) and "the string and B" shows. Hint/Show me bring the first row back. (b) Draw A standing up (a plant, a door) and B lying down (a rug), each with the string beside it, so the lengths can't be lined up by eye. (c) Keep the pictures and accept that this bucket checks only the words (then rename the "counter to glance" bucket honestly).

**C1-09 · Minor · Layer 4.** The "same start" and "third thing" pictures never change when the student is stuck.
- *Evidence:* `alignedOrderProblem` and `indirectProblem` visuals ignore `help` (`:372`, `:492-497`). The third-thing step has no `showMe`, so Show me is only the sentence.
- *Fix:* aligned: after a miss, ring each bar's end and draw a dashed line down from the furthest end. Third thing: after a miss, ring the string in both rows; Show me slides the string from row 1 to row 2 (reuse `StringPlayer` steps 2–4) with a `showMe` line.

**C1-17 · Minor · Layer 8 (Unverified).** "Now you try" reordering uses browser drag-and-drop (`diagrams/LengthBars.tsx:63-79`: `draggable`, `onDragStart`, `onDrop`). On an iPad this needs a long press at best, and a K student will tap. Fix: tap one row, then tap where it goes (or ▲/▼ buttons on each row).

**C1-20 · Polish · Layer 3.** "Now you try" bars always start at the line (`ComparingOrderingLength.tsx:300-306`), so the student never lines up starts, the unit's main idea (anim round 1 C1-06, still open). Fix: a "Mix up the starts" button; a tap on a bar slides it to the line.

### Unit 2: Measure with Tiles

**C1-11 · Minor · Layer 4.** "Try one like it" after a "Sam is right" problem usually gives a different kind of problem.
- *Evidence:* the clean-wide bucket makes "Did Sam count right?" 1 time in 3 and "How many tiles long?" otherwise (`MeasuringWithUnits.tsx:315-317`). The retry redraws the same bucket (`retryDebt.ts:86`), so after being helped on "No, Sam is right" the student gets a plain count 2 times in 3.
- *Fix:* make every clean-wide problem a "Did Sam count right?" problem with Sam right (the clean-basic bucket keeps the plain count). Then each Sam problem's answer is gaps / on top / right about 1 in 3 each across the Mixed bag, and the retry always matches.

**C1-12 · Minor · Layer 3/8.** "Yes" means the opposite in Practice and on the Test.
- *Evidence:* Practice asks "Did Sam make a mistake?" with "Yes, gaps / Yes, tiles on top / No, Sam is right." (`:283`). The Test asks "Is the ribbon 6 tiles long?" with "Yes. It is right. / No. There are gaps. / No. Tiles are on top." (`MeasuringWithUnitsTest.tsx:35-58`). A non-reader who learned "Yes, gaps" taps "Yes" on the Test.
- *Fix:* use the Practice question and buttons on the Test (plain colors), or change Practice to the Test's wording. One wording everywhere.

**C1-18 · Minor · Layer 1. Needs the user's decision.** 1.MD.2's "same-size units" is never shown, and the thing measured is always a ribbon.
- *Evidence:* every tile is the same; no picture shows mixed long and short tiles giving a wrong count. All Practice/Test text says "ribbon".
- *Options:* (a) add a 4th Explore tab "Same size" (a row with one long tile: "This tile is bigger. The count is wrong.") and a Test pick; (b) only vary the thing measured (pencil, crayon, ribbon) in Practice and Test; (c) leave as is (not in the plan).

**C1-19 · Minor · Layer 5.** "Now you try" uses an older tile picture (`UnitRuler`: numbered tiles, thin overlaps) while Explore's moving pictures, the Check, Practice and Tests use `TileRow` (raised tiles "on top"). Fix: draw "Now you try" with `TileRow` (mode `gaps`/`overlap`, `count` from `tileLayout`). Already listed as open in `anim-summary.md`.

### Unit 4: Sort and Read Picture Graphs

**C1-05 · Major · Layer 3 (also 5).** "Now you try" sorting scrambles the pictures on every tap.
- *Who it hurts:* every student who tries it.
- *Evidence:* `OrganizingData.tsx:195-197` builds `rawItems` with `shuffle(...)` inside the render, with no `useMemo` or state. Each tap (`setSorted`) re-renders, so the glyphs swap places, the faded spots now hold other kinds, and the tallies under it ("Apples: 2") change at random (`:228-235`).
- *Fix:* keep the shuffled items in state, set in `newRound` and on first load (or `useMemo` on `[theme, counts]`). Also give the steppers on the graph screen the same items list.

**C1-06 · Major · Layer 4/5.** Sort-and-count's Show me picture shows nothing.
- *Who it hurts:* the stuck first-timer who reaches Show me.
- *Evidence:* `sortRawProblem` visual (`:293-301`) uses `i = Math.min(done, 2)`. During Show me the engine passes `done = step + 1` (`StepProblem.tsx:545`), so `i` is the NEXT kind and both `stuck` and `show` are false; on the last step `done = 3` fails `done < 3`. Result: during Show me the other kinds are no longer greyed and nothing is numbered, while the voice says "Find each one. Count: 1, 2, 3." (The 1st-miss greying works.)
- *Fix:* `const i = help?.showMe ? help.step : Math.min(done, 2)` and `const show = !!help?.showMe;` (drop the `done < 3` guard for Show me).

**C1-08 · Major · Layer 1. Needs the user's decision.** The student never builds ("represents") a picture graph.
- *Evidence:* 1.MD.4 is "organize, **represent**, and interpret". Practice's sort bucket only asks "How many 🍎 apples?" on a scatter (`:282-316`); the graph is always ready-made in Practice and Tests. Explore's graph appears from a button (`:237-241`). The builder rule "Standards' verbs are done, not just recognized" applies.
- *Options:* (a) **Recommended, small:** in the sort problem, draw an empty picture graph under the scatter; each typed count fills its row (the student's number builds the graph), and add a last step "Which row has the most?" on the graph they built. (b) A tap-to-place sort: tap a picture, then tap its row (wrong row bounces back). (c) Keep as is and note that "represent" is shown, not done.

**C1-13 · Minor · Layer 3.** Check Q4 "Which row has the fewest?" (`:113-126`) is not taught by name in Explore (the pictures say "more" and "fewer", never "fewest" or "most") and never appears in Practice or the Test. Fix: add "Dogs have the fewest." to the sort example's last caption, and a "Which row has the most / fewest?" pick to the 3-row Practice problem and one Test item.

**C1-14 · Minor · Layer 4.** "Add 2 more apples. How many in all now?" (`:451-458`) has no `showMe` and the picture never adds the 2. Fix: on a miss, draw 2 dashed apples at the end of row 1 numbered on from the total; add `showMe: "${total}. Count on 2: ${total+1}, ${total+2}."`.

**C1-21 · Polish · Layer 3.** In "Now you try" a tap sorts any picture into its own group (`:226`); the student never chooses a group and can't be wrong. Fix with C1-08 (b), or tap a group button first.

### All units / shell

**C1-07 · Major · Layer 7.** The Unit 2 and Unit 3 Tests repeat a question in about half of all sittings.
- *Evidence (computed from the generators):* Unit 2 calls `cleanCountQuestion("short")` twice (length 3–6: same question 1 in 4), `("wide")` twice (1 in 6), and each "true length" generator twice (about 1 in 7 each): a repeat in about **54%** of sittings (`MeasuringWithUnitsTest.tsx:108-118`). Unit 3 calls the o'clock read 3 times and the half-past read 3 times (hours 1–12) and each "set the clock" twice: a repeat in about **51%** (`TellingTimeTest.tsx:118-130`). Module Test: the two half-past reads match 1 in 12 (8%). Rule: "No repeated questions" (target 0).
- *Fix:* give each call its own range: Unit 2 short 3–4 / 5–6, wide 7–9 / 10–12, gaps 5–7 / 8–10, on top 5–7 / 8–10. Unit 3 o'clock hours 1–4 / 5–8 / 9–12, half past the same three bands, set the clock 1–6 / 7–12. Module Test: half past bands 1–6 and 7–12.

**C1-10 · Minor · Layer 4.** Practice Show me pictures don't count along, and "Got it" is never held.
- *Evidence:* no `showMeHoldMs` or `wrapUpHoldMs` anywhere in MG3 (grep). Show me pictures number every tile / row at once (`MeasuringWithUnits.tsx:323`, `OrganizingData.tsx:344`), and Unit 2's line is "Count: 1 to 9." rather than a count. The rule asks for about 1 s per item, paced to the voice.
- *Fix:* when `help.showMe`, number the tiles / pictures one per second (the `useSteps` count in `MovingPictures.tsx` already does this) and set `showMeHoldMs` = n × 1000 + 1500. Say the count: "1, 2, 3, … 9."

**C1-15 · Minor · Layer 7.** "Your path" says "Solve each kind of problem with no help. You get a star." (`MG3_MeasurementTimeAndDataLab.tsx:115`). It takes 2 clean Mixed solves per kind, so a student who solved one and sees no star thinks the app is wrong. Fix: the K–1 line from MK1: "Solve each kind of problem 2 times by yourself to fill in your stars. Only Mixed problems count." (MG4 has the same line.)

**Checked and fine (no finding):**
- **Try one like it:** the shell has `onRetrySame`, the `drawRef` token, `owesRetry` (type switch disabled, "New problem" → "Try one like it"), the return-to-Practice redraw, and the per-unit debt in `useRetryDebts` cleared by Reset (`:182-231`, `:410`). Only C1-01 (no wrong tries reported) and C1-11 (retry shape) get around it.
- **CFU gate and stays open:** `introSatisfied` ignores practice history; `cfuJustPassed` latch present (`:239-251`). Unit 3 re-gates every 20 solves.
- **Honest stars:** `recordSolve` with `counts = typeIdx === "mix"`, `StarOutcome` returned (`:330-337`, `:401-405`); no hard-coded ⭐.
- **Extra-tab tour (Units 1 and 2):** both have a 3rd tab ("How many longer", "On top"); the tour plays it only after the right side's spoken turn and only while the student hasn't tapped outside (`ExploreCarousel.tsx` `onSideFinished` / `startTour`), with the height held. Check Look-heres into the 3rd tab (`u1-longer`, `u2-overlap`) still use `go(i, true, start)` + play once. Units 3 and 4 have only the pair, so no tour.
- **KCheck follow-ups start at "ask":** Unit 2 Q2/Q3, Unit 3 Q2/Q3 and Unit 4 Q2 follow-ups draw their own ask picture (no numbers or rings until a miss), so nothing from the earlier show-it leaks.
- **No CFU answer in Explore:** checked both sides of every pair and the extra tabs (Unit 1 2-longer vs 3/4; Unit 2 7/8/6 vs 4/9/11; Unit 3 5:30, 8:30 vs 3, 7, 4:30, 9:30, 11:30; Unit 4 6/1/2 vs 3/4/1/11).

---

## 5. Persona walkthrough highlights

- **The guesser, Unit 3 Practice "Set the clock 4:30".** Drags the short hand to 5, taps Check: "Not yet." Drags to between 5 and 6, Check: "Not yet." Keeps going round the clock; on the 6th try it lands between 4 and 5: "Solved it! You got a ⭐!" in Mixed. No Show me ever appeared, and no retry is owed (C1-01). On the Unit Test the same thing happens, with feedback, and all four "set the clock" questions count as right.
- **The procedure-follower, Unit 1.** After two "different starts" problems they notice the late starter that sticks out is always the shortest and the bar at the line is always the longest. From then on they answer both picks without lining anything up, on Practice and the Test (C1-03). On "compare with a third thing" they look at the two bars, which are always drawn with the longer one longer (C1-04), so they never use the string.
- **The first-timer, Unit 4 "Now you try".** Taps an apple; the whole picture shuffles and the faded spot now shows a banana. Taps again; it shuffles again, and the "Apples" tally goes up by a different kind (C1-05). With no reader nearby, this teaches nothing about sorting. In Practice, after two misses on "How many 🍌 bananas?", Show me opens and the scatter goes back to full color with no numbers (C1-06).

## 6. What's working well

- The Check for Understanding is real K–1 design: one question at a time, mostly typed, Look-here on every part, twins that keep the trap, and finish-the-problem follow-ups (Unit 2's "Now the tiles touch. How many?" after the Yes/No).
- Unit 3's moving clock (long hand sweeps, short hand creeps, "We write 5:30.") and the half-past trap picture with the band between 8 and 9 teach the hardest grade-1 time idea directly; the half-past Practice problem asks the hour first, then the time.
- Unit 2's "Did Sam count right?" with the end-to-end row drawn under Sam's tiles makes the gaps / on-top idea visible and countable, with "Sam is right" a real answer.
- Unit 4's "how many more" rings the extras and counts them; "in all" counts on across rows with running labels, in Explore, the Check, Practice and Show me alike.
- The shell matches MK1's retry lock, the CFU latch, honest stars and Watch first per student.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. **Custom steps can be wrong** (source: MG3 Unit 3 "Set the clock", C1-01; scope: all labs). "A custom Practice widget reports every wrong check through `onWrong` (with a short reason), so the hint, Show me and 'Try one like it' work; it never prints its own 'Not yet' line. A Test never uses a widget that only advances when right: use a pick or a typed step, or a custom step that can submit a wrong answer."
2. **Two calls, two ranges** (source: MG3 Unit 2/3 Tests, C1-07; scope: all labs). "When a Test calls the same generator more than once, give each call its own number range, so a sitting can't repeat a question. A range of 12 or fewer values called twice is always a finding."
3. **Write the time the way it's written** (source: MG3 Unit 3, C1-02; scope: K–3). "A clock or money answer typed in two boxes shows as it is written (7:00, $3.05) in the answer chip, Show me and wrap-up, never as a ratio ('7 : 0')."
4. **A trap must not have a pattern** (source: MG3 Unit 1, C1-03; scope: all labs). "When a picture sets a trap (the one that sticks out, the bigger-looking group), randomize which item carries it, and in some problems make the trap's answer the right one, so 'always pick the other one' fails."
5. **Indirect comparison hides the direct one** (source: MG3 Unit 1, C1-04; scope: K–2). "A 'compare with a third thing' problem never shows the two things side by side at the same scale; the student can only answer by using the third thing."
6. **Shuffles live outside the render** (source: MG3 Unit 4 "Now you try", C1-05; scope: all labs). "Never call `shuffle()` or `Math.random()` in a component's render body; keep the result in state or `useMemo`."

## 8. What I could not check

- I did not run the lab in a browser this round: no screenshots at 820×1180 / 1180×820, no number-pad placement check, no spoken-text log. C1-16 (drag handle size) and C1-17 (drag-to-reorder on iPad) are from the code and need a real iPad.
- Voice turn-taking and timing in the pairs and the extra-tab tour on a real iPad.
- Test repeat rates are computed from the generators' ranges, not from a 100,000-sitting simulation.
- How real K–1 students use the drag clock and the sort sandbox.
