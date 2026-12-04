# MG3 Measurement, Time and Data: curriculum review, round 2 (re-review)

- **Lab:** MG3 Measurement, Time and Data (`MG3/MG3_MeasurementTimeAndDataLab.tsx`, `MG3/MeasurementTimeAndDataLab/`)
- **Round:** 2 (re-review of the round 1 fixes)
- **Date:** 2026-12-03
- **Grade band assessed:** K–1 (Grade-1 plan; K/1st first-timers plus behind 2nd graders, alone on an iPad, mostly non-readers, audio-first).
- **Inputs:** `round-1-merged.md` (Mr. Lee's decisions at its top are final), `round-1-fixes.md`, `round-1-curriculum.md`. I did not read any round 2 English report.
- **Method:** read every changed file (shell, 3 changed diagrams, 4 units, 4 Tests, Module Test, the two shared engine lines). I also ran a 200,000-trial script over the new "different starts" layout rule (`lateStarts`). No browser run this round (see section 8). MG5 was ignored.
- **Shared code:** the fixer added one optional field (`answerLabel` on the two-box step, `shared/engine/types.ts:258`, `StepProblem.tsx:67`). Only MG3 sets it, so no other lab changes. The other shared diffs in the working tree (number pad on two-box steps, KCheck, colorWords) come from the MG5 session, so they are not reviewed here. One side effect: MG3's "What time is it?" boxes now open the floating number pad instead of the iPad keyboard. That is good, but the pad's position next to the clock is not verified.

---

## 0. Status of last round's fixes

| ID(s) | Status | Evidence / note |
|---|---|---|
| C1-01 + E1-11 (Set the clock can't be wrong) | **Fixed** | `TellingTime.tsx:37-61`: a wrong "Check hands" calls `onWrong(reason)` with 4 short reasons, a drag calls `onEdit`, and the widget has no "Not yet" line of its own. Show me text plus the set clock is drawn during Show me (`:438-444`). Tests: "Which clock shows 4:30?" is a pick of 3 clocks (right answer, next-hour trap, same hour o'clock; for o'clock: same-hour :30 and the hour-before :30 trap) (`TellingTimeTest.tsx:71-98`, `ModuleTest.tsx:51-52`). The buttons are voiced as "Clock 1/2/3", and the engine keeps their order. |
| C1-02 ("7 : 0") | **Fixed** | `answerLabel: clockLabel(t)` (`TellingTime.tsx:374`). The answer chip, Show me and wrap-up now say "7:00" / "4:30". |
| C1-03 + E1-01 + E1-03 (sticks out = shortest) | **Partly** | `lateStarts()` now varies which rod sticks out: the longest 50% of the time, the shortest 30%, the middle 20% (`ComparingOrderingLength.tsx:420-432`; the Test copy is at `ComparingOrderingLengthTest.tsx:59-71`). Hints and Test explain are reworded. Remaining gap: the naive rule "the one that ends first is shortest" is still right **65%** of the time, above the ~60% bar the fix list set. See **C2-24**. |
| C1-04 + E1-06 (third thing not needed) | **Fixed** | `ThirdThingPicture` (`:500-547`): A + C show first, then after 3 s C + B, with A kept as a name card. Help shows both rows with C ringed. Show me slides the string. The Test is words only with two name buttons, and 3 name pools mean no repeats (`ComparingOrderingLengthTest.tsx:120-151`). The picture remounts for every problem (the shell keys `StepProblem` by seed), so each new problem starts again on the A + C row. |
| C1-05 (sort scrambles) | **Fixed** | `useMemo` on `[theme, counts]` (`OrganizingData.tsx:199-202`). |
| C1-06 (sort Show me blank) | **Fixed** | `i = showing ? help.step : min(done,3)` (`:330`). The other kinds go grey and this kind is counted one a second. |
| C1-07 (Test repeats) | **Fixed** | Each call has its own band or theme (Unit 2 `MeasuringWithUnitsTest.tsx:115-125`, Unit 3 `TellingTimeTest.tsx:104-113`, Unit 4 themes `OrganizingDataTest.tsx:156-166`, Unit 1 easy/medium lengths, Module Test half-past 1–6 / 7–12). Checked by reading: no two calls in one sitting can produce the same question. |
| C1-08 + C1-13 (student builds the graph; "fewest") | **Fixed** | "Sort and count" draws an empty picture graph that fills row by row as counts are typed, then asks "Which row has the most / fewest?" (`OrganizingData.tsx:309-379`). The asked row is unique and the hint is "Find the longest/shortest row". The sort example says "Dogs have the fewest." (`MovingPictures.tsx:536-541`). The Test has `mostFewestQuestion` (`OrganizingDataTest.tsx:128-151`). |
| C1-09 (help pictures) | **Fixed** | Ends are ringed and a dashed line is drawn (`LengthBars.tsx:130-138`, used at `:403`). Third thing: C is ringed in both rows, and Show me slides the string. |
| C1-10 (Show me counts one a second) | **Partly: not working in Unit 2** | Unit 4 works (sort, row reads). In **Unit 2 the count-along never plays**. All three Unit 2 pictures start it only when `done < step+1` (`MeasuringWithUnits.tsx:319, :348, :380`), but during Show me the engine passes `done = step + 1` (`StepProblem.tsx:546`). So the condition is always false: every tile is numbered at once while the voice counts 1, 2, 3, … "Got it" is held (`countHold`), so the timing looked right in the fixer's browser pass. Fix below. |
| C1-11 (retry shape after "Sam is right") | **Fixed, but caused a new problem** | Every wide-clean problem is now "Did Sam count right?" with Sam right (`:341`), so "Try one like it" matches. But that problem numbers every tile as soon as step 1 is done (`all={done >= 1}`, `:319`), so step 2's typed answer is printed on the picture. This used to happen in 1 of 3 wide problems; now it is every one. See **C2-22**. |
| C1-12 + E1-09 (Yes means the same) | **Fixed** | The Test uses "Did Sam make a mistake?" / "Yes, gaps" / "Yes, tiles on top" / "No, Sam is right." in one plain color (`MeasuringWithUnitsTest.tsx:42-67`). |
| C1-14 (add 2 more) | **Fixed** | 2 dashed apples, not numbered on a miss. Show me says "{total}. Count on 2: …" with a hold (`OrganizingData.tsx:512-538`). One small numbering oddity: **C2-27**. |
| C1-15 (Your path) | **Fixed** | Shell `:115`. |
| C1-16 (clock grab) | **Fixed** | The whole face takes the touch (`Clock.tsx:70-85`). |
| C1-17 (tap to reorder) | **Fixed** | Tap a row, then tap a row (`LengthBars.tsx:92-102`), with a `.picked` outline. Side effect: **C2-25**. |
| C1-19 ("Now you try" tiles) | **Fixed** | `TileRow` (`MeasuringWithUnits.tsx:258`). |
| E1-02 | **Fixed** | `ComparingOrderingLength.tsx:346, :368`. |
| E1-07 | **Fixed** | `MeasuringWithUnits.tsx:70, :135`. |
| E1-08 | **Fixed** | `:164`. |
| E1-10 | **Fixed** | `TellingTime.tsx:381`. |
| E1-12 | **Fixed** | `extrasLine` (`OrganizingData.tsx:430`); Test explain lines `:96-97`. |
| E1-15 | **Fixed** | Shell `:458`. |
| C1-20 ("Mix up the starts") | **Fixed** | `ComparingOrderingLength.tsx:299-306, :356-359`. "Check" while the starts are mixed says "Line up the starts first." |
| E1-05, E1-13, E1-14, E1-16 | **Fixed** | "stops first / goes the furthest", "Find the {x} row. Count its pictures.", "New things", vocabulary.md lines 17 and 54. |

**Totals:** 25 Fix rows. 22 Fixed, 2 Partly (C1-03, C1-10), 1 Fixed but caused a new problem (C1-11), 0 Not fixed.

---

## 1. Verdict

**Ready after small fixes.** Every round 1 Major is resolved:
- "Set the clock" can be wrong, with a full help ladder, and the Tests use clock picks.
- Times read "7:00".
- The third-thing problems now need the third thing.
- Students build the picture graph.
- Tests no longer repeat.

The biggest leftover is that Unit 2's "Show me" count-along never actually counts (one wrong condition, three places). Nothing found is a Blocker or Major.

## 2. Top 5 changes (ranked)

1. **Unit 2 Show me: make the count-along run** (C1-10, still open). In `MeasuringWithUnits.tsx` change the three conditions to:
   - `:348` `counting={!!help?.showMe && help.step === 0}`
   - `:319` `counting={!!help?.showMe && help.step === 1}`
   - `:380` `!!help?.showMe && help.step === 1 ? …`

   Drop the `done < …` part of each.
2. **Unit 2 "Sam is right": don't number the tiles before the count step is done** (C2-22). In `:319` use `all={done >= 2}`.
3. **Count the extras one a second** in Unit 1 "How many blocks longer?" and Unit 4 "How many more / fewer?" Show me, and hold "Got it" (C2-23).
4. **Unit 1 different starts: break the "ends first = shortest" rule** (65% today) (C2-24).
5. **Explore "Now you try" (Unit 1): while starts are mixed, a row tap should not pick the row** (C2-25).

## 3. Scorecard (changed parts; unchanged cells carry round 1's rating)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Compare Lengths | Strong | Strong | Strong | Strong | Strong | OK (ends-first rule 65%) | OK | OK |
| 2 Measure with Tiles | OK | Strong | Strong | **Weak**: Show me count-along never plays | OK | Strong | OK (Sam-right count printed) | OK |
| 3 Tell Time | Strong | Strong | Strong | Strong | Strong | Strong | Strong | OK (pad placement unverified) |
| 4 Picture Graphs | Strong | Strong | Strong | OK (extras not counted along) | Strong | Strong | Strong | OK |

---

## 4. All findings

### Unit 2: Measure with Tiles

**C1-10 (still open) · Minor · Layer 4.** The Show me count-along never plays in Unit 2.
- *Who it hurts:* the stuck first-timer who reaches Show me on any Unit 2 count. All tiles get numbers at once, while the voice counts "1, 2, 3, … 9" for 9 seconds over a finished picture.
- *Evidence:* `MeasuringWithUnits.tsx:348`:
  - `counting={done < 1 && !!help?.showMe && help.step === 0}`
  - During Show me the engine calls `visual(current + 1, help)` (`shared/engine/StepProblem.tsx:546`), so `done` is 1 and `done < 1` is false.
  - The same happens at `:319` (`done < 2`, step 1, where done is 2) and `:380` (flawed problems, `done < 2`, step 1). The flawed problem then falls through to `FixedTiles numberFixed={done >= 2}`, which numbers every tile.
  - Unit 4 does this correctly (`OrganizingData.tsx:330, :408`).
- *Fix:* remove the `done < …` test in all three places, i.e. `counting={!!help?.showMe && help.step === 0}` (`:348`), `counting={!!help?.showMe && help.step === 1}` (`:319`), `!!help?.showMe && help.step === 1 ? <CountFixedTiles …/> : …` (`:380`). Re-test Show me on all four Unit 2 kinds.

**C2-22 · Minor · Layer 7 (from C1-11).** Every wide-clean problem now prints step 2's answer on the picture.
- *Who it hurts:* the guesser. After any right pick on "Did Sam make a mistake?", the tiles are numbered 1…N. "How many tiles long?" is then copied, not counted. The plain 7–12 tile count, which the Test asks twice ("wide" 7–9 and 10–12), is no longer practiced unnumbered in this bucket.
- *Evidence:* `samRightProblem` visual: `<CountTiles … all={done >= 1} />` (`:319`). Since C1-11, `cleanProblem("cleanWide")` always returns this problem (`:341`). Compare the flawed problems, which number only after step 2 (`numberFixed={done >= 2}`, `:384`). The story also says "Sam counted N", so "Sam is right, so it's N" is valid reasoning. That is why this is Minor, not a printed-answer Major. The loss is the counting practice.
- *Fix:* `all={done >= 2}` (number the tiles only during Show me or after step 2), so the student counts to check Sam. Optional: make the step 2 prompt "Count to check. How many tiles long is the ribbon?"

### Unit 1: Compare Lengths

**C2-24 · Minor · Layer 6/7 (rest of C1-03).** In different-start problems, "the one that ends first is shortest" is right 65% of the time.
- *Who it hurts:* the procedure-follower, who still eyeballs the ends without lining up. On the Test, 2 of the 3 different-start items ask "shortest" (`ComparingOrderingLengthTest.tsx:159-161`), and the Module Test's only one does too (`ModuleTest.tsx:36`).
- *Evidence:* a 200,000-trial script of `lateStarts` with the real lengths (short 3–4, middle 5–6, long 7–9):
  - naive "ends first = shortest": right **64.8%**
  - naive "goes furthest = longest": right 50.1%
  - both naive answers right: 44.8%
  - the fixer measured other rules (latest start, at the line), all under 50%

  The shortest rod ends first whenever it isn't the rod pushed out (70% of problems), unless the third rod's 0–2 start happens to reorder the ends.
- *Fix:* in both copies of `lateStarts`, when the shortest is not the far rod, about half the time start it late enough that it ends past the middle rod's end but before the far rod's end. Then "ends first" sometimes points at the middle rod. Re-run the count: no naive rule above 60%. Alternatively (smaller), make the Unit Test ask "longest" twice and "shortest" once.

**C2-25 · Polish · Layer 8 (from C1-17 + C1-20).** In "Now you try", while the starts are mixed, a tap on a bar already at the line (or on the row's empty track) picks that row for reordering. The screen says "Tap a bar to slide it to the line."
- *Who it hurts:* the first-timer. They tap the at-line bar and it gets an outline but doesn't move. Their next tap on a late bar slides it, but the earlier outline is still waiting, so a later tap swaps rows unexpectedly.
- *Evidence:* `LengthBars.tsx:92-101`: the row `onClick` picks whenever `draggableReorder` is set. Only late bars (`start > 0`) stop the click (`:115-121`). Explore passes both handlers at all times (`ComparingOrderingLength.tsx:351-359`).
- *Fix:* pass `draggableReorder={lined}` (and `onReorder` only when lined) in Explore, so reordering turns on only after every start is at the line.

**C2-26 · Polish · Layer 3/8.** Practice and the Test ask the third-thing question in different forms.
- *Evidence:* Practice asks "Is the {P} longer or shorter than the {Q}?" with "The pencil is longer / shorter / We can't tell" (`:603-626`). Check Q4 and the Test ask "Which is longer, the x or the y?" with two name buttons (`:167, :184`; Test `:142`). The fixer noted this; it follows Mr. Lee's words-only Test decision.
- *Fix:* in Practice, ask the Check/Test form ("Which is longer, the pencil or the key?") half the time, keeping "We can't tell" as a third button so a guess is still 1 in 3.

### Unit 4: Sort and Read Picture Graphs

**C2-23 · Minor · Layer 4 (also Unit 1).** "Count the extras: 1, 2, 3" Show me lines number all the extras at once, and "Got it" is not held.
- *Evidence:* Unit 4 `read3CatHowManyMoreProblem` uses `ringFor(…, numbered)`, which numbers all `counts[big] − counts[small]` extras in one frame (`OrganizingData.tsx:458, :465-466`). Both steps have no `showMeHoldMs` (`:470-493`). Unit 1 `misalignedOrderProblem` step 3 is the same: "Count the extras: 1, 2…" with the extras marked all at once and no hold (`ComparingOrderingLength.tsx:465, :474-485`). C1-10's rule (about 1 s per item, paced to the voice) applies here too. These spots weren't named in round 1.
- *Fix:* number the ringed extras one a second during Show me (`useCountAlong(showMe, diff)` passed as `numbered`) and add `showMeHoldMs: countHold(diff)`. Do the same for Unit 1 step 3's extras.

**C2-27 · Polish · Layer 5 (from C1-14).** The 2 dashed apples are numbered on from the total, but they sit in the first row, so the row reads "1, 2, 3, 13, 14".
- *Evidence:* `ghost={{ row: 0, n: 2, numberFrom: total }}` (`OrganizingData.tsx:517`) with the first row numbered 1…counts[0] (`numberFrom[0] = 0`).
- *Fix:* optional. Either number the dashed apples "+1, +2", or leave the dashed apples unnumbered in the row and show "13, 14" in the Show me line only (the voice already says it).

### Unit 3: Tell Time

No new findings. Help-ladder walk from the code for "Set the clock 4:30":
- wrong → "Not yet. Put the short hand between 4 and 5." plus the hint
- wrong → Show me ("Half past 4. Put the short hand between 4 and 5. Then the long hand is on 6.") with the set clock drawn, ringed and banded
- Got it → solved with help → "Try one like it" owed

A guesser's chance of a clean solve is about 1 in 24 per try.

---

## 5. Persona walkthrough highlights

- **First-timer, Unit 2 "How many tiles long?" (9 tiles), wrong twice → Show me.** The voice says "Count: 1, 2, 3, … 9." over 9 seconds, but all nine numbers are already on the tiles when Show me opens (C1-10). She hears a count but sees nothing move, and the counting-along that was meant to teach "touch each one once" doesn't happen.
- **Guesser, Unit 2 Mixed, wide-clean bucket.** Taps "No, Sam is right." (1 in 3). The tiles are now numbered 1…11, so they type 11 and get a clean solve. Two lucky picks fill the bucket's star without counting a long ribbon (C2-22).
- **Procedure-follower, Unit 1 Test, "They start in different places. Which one is shortest?"** Picks the rod that ends first without lining up and is right about 2 times in 3 (C2-24). On "longest" the same habit is now only a coin flip, which is the fix working.
- **Behind 2nd grader, Unit 4 "Sort and count".** Types 4, 2, 5. Each number fills its row of the empty graph. Then "Which row has the most?": picks the longest row. This is the 1.MD.4 "represent" step working as intended.

## 6. What's working well

- **"Set the clock" (Practice):** a real help ladder now. The reasons name only the short hand (the one the student moves). The Show me clock is banded between the two numbers.
- **The Test clock pick:** its two traps target the actual grade-1 error (the hour the short hand is heading to), and the voice says "Clock 1/2/3", not the times.
- **The third-thing problem:** it now teaches indirect comparison. A and B are never on screen together while asking. Help brings both rows back with the string ringed, and Show me slides the string across.
- **Sort and count:** fills the graph the student builds and ends on a "most / fewest" question about it, with "fewest" taught by name in Explore.
- **Test repeats:** handled by bands and themes per call. The words-only Test item uses separate name pools.
- **The "different starts" layout:** "sticks out = longest" is now a coin flip, and the help picture lines up the starts before the hint talks about them.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. **Help pictures read the help step, not `done`** (source: MG3 Unit 2, C1-10; scope: all labs). "During Show me the engine passes `done = step + 1`. A picture that animates during Show me must key on `help.showMe && help.step === k` only, never on `done < k + 1`. Open Show me on every step and watch the count actually move."
2. **A retry-matching fix must not remove a skill** (source: MG3 Unit 2, C2-22; scope: all labs). "When a bucket is narrowed to one problem shape so 'Try one like it' matches, check that its typed step still makes the student produce the number (nothing on the picture equals the answer before the step is done)."
3. **Count the naive rule, both ways** (source: MG3 Unit 1, C2-24; scope: all labs with a visual trap). "For a trap picture, script the success rate of every naive reading (largest end, smallest end, at the line, latest start) for each question asked, and keep each under 60%."

## 8. What I could not check

- No browser run this round. Not verified:
  - the 3 s A + C → C + B change and its timing against the voice
  - the floating number pad's position next to the clock on "What time is it?" (now on, from the MG5 session's shared change)
  - how the different-start rods look when they reach 15–19 blocks wide (about 20% of problems): the blocks shrink in the iPad portrait panel
  - whether a whole-face touch on the 220 px clock stops a page scroll that starts on it
- Test repeat rates: I checked them by reading the bands, not by simulation. The fixer reports 0 in 100,000 sittings.
- Real iPad speech and real students.
