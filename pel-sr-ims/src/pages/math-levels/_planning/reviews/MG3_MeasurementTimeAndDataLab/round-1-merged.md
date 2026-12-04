# MG3 Measurement, Time and Data: full-lab review, round 1 merged fix list (2026-12-03)

Sources: `round-1-curriculum.md` (0 Blocker, 8 Major, 11 Minor, 2 Polish) and `round-1-english.md`
(0 Blocker, 1 Major, 9 Minor, 6 Polish). The curriculum report decides *what* is shown/told; the English
report decides *how it's worded*. Details and exact rewrites are in the reports.

## Mr. Lee's decisions (2026-12-03)
- **C1-01 Tests:** "Set the clock" on the Unit 3 Test and Module Test becomes a pick of 3 clock pictures
  ("Which clock shows 4:30?": the right one, the next-hour trap 5:30, and 4:00), like Check Q4. Practice keeps
  the drag, now with wrong tries, hint, Show me and Try one like it.
- **C1-04:** "Compare with a third thing": in Practice, A and B are **never on screen together** unless the
  student is getting help (hint / Show me may bring both rows back). On the **Test there are no pictures**:
  the question is words only (spoken), e.g. "The pencil is longer than the crayon. The crayon is longer than
  the key. Which is longer?" with name buttons.
- **C1-08:** counts fill a graph: the sort problem shows an empty picture graph under the scatter; each typed
  count fills its row; a last step "Which row has the most?" (or fewest) on the graph the student built.
- **E1-04 + C1-18:** leave both (Key stays; Unit 2 keeps the ribbon; no "same size" tab).

## Fix (sorted Major → Polish)
| ID(s) | Sev | Where | Change |
|---|---|---|---|
| C1-01 + E1-11 | Major | TellingTime.tsx:26-56, :441-450; TellingTimeTest.tsx:22-48, :95-116; Module Test | Practice: `SetClockHandsStep` reports wrong checks via `onWrong` with a reason, calls `onEdit` on drag, drops its own "Not yet" line; add `showMe` + target drawn during Show me. Hints/explain per E1-11 ("put the short hand… Then the long hand is on 6."). Tests: pick of 3 clocks as decided |
| C1-02 | Major | TellingTime.tsx:351-376; shared StepProblem.tsx:67 | Answer chip / Show me / wrap-up say "7:00", "4:30" (additive `answerLabel` on the ratio step, or equivalent). Typing 0 for o'clock: accept "0" or "00", but show "7:00" |
| C1-03 + E1-01 + E1-03 | Major | ComparingOrderingLength.tsx:381-421; ComparingOrderingLengthTest.tsx:55-84; Check Q2 + twin :61-63 | Randomize which bar starts late and sticks out (sometimes the trap, sometimes "sticks out" is right; one bar always at the line; no rule >~60%, count it in a script). Hints per E1-01 ("Look. Now the starts line up. Which one ends first?" / "…goes the furthest?"). Test explain per E1-03. Explore example may stay |
| C1-04 + E1-06 | Major | ComparingOrderingLength.tsx:441-519; ComparingOrderingLengthTest.tsx:84-138 | As decided. Practice hint "Use the {C}. Find it in both pictures." (help brings both rows back) |
| C1-05 | Major | OrganizingData.tsx:195-235 | Shuffle once (state / useMemo on theme+counts); steppers use the same list |
| C1-06 | Major | OrganizingData.tsx:293-301 | `i = help?.showMe ? help.step : Math.min(done, 2)`; Show me greys and numbers |
| C1-07 | Major | MeasuringWithUnitsTest.tsx:108-118; TellingTimeTest.tsx:118-130; Module Test | Own number range per call (bands in the report); with C1-01 the clock picks use the bands too. 0 repeats |
| C1-08 + C1-13 | Major/Minor | OrganizingData.tsx:282-316, :113-126 | As decided; the last pick uses "most" / "fewest"; add "Dogs have the fewest." to the sort example's last caption; one Test item "Which row has the most / fewest?" |
| C1-09 | Minor | ComparingOrderingLength.tsx:372, :492-497 | Help pictures: ring ends + dashed line (same start); ring the string, Show me slides it (third thing) |
| C1-10 | Minor | MeasuringWithUnits.tsx:323, OrganizingData.tsx:344 | Show me counts one per second, `showMeHoldMs` = n×1000+1500, says "1, 2, 3, … 9." |
| C1-11 | Minor | MeasuringWithUnits.tsx:315-317 | Clean-wide bucket is always "Did Sam count right?" with Sam right |
| C1-12 + E1-09 | Minor | MeasuringWithUnitsTest.tsx:35-58 | Test uses the Practice question and buttons ("Did Sam make a mistake?" / "Yes, gaps" / "Yes, tiles on top" / "No, Sam is right."), plain colors |
| C1-14 | Minor | OrganizingData.tsx:451-458 | Miss: 2 dashed apples numbered on; `showMe` "{total}. Count on 2: …" |
| C1-15 | Minor | MG3 shell :115 | "Solve each kind of problem 2 times by yourself to fill in your stars. Only Mixed problems count." |
| C1-16 | Minor | diagrams/Clock.tsx:111-120 | Bigger grab: hit circle r=24, or a drag anywhere on the face moves the short hand |
| C1-17 | Minor | diagrams/LengthBars.tsx:63-79 | Tap a row, then tap where it goes (keep drag too) |
| C1-19 | Minor | MeasuringWithUnits.tsx "Now you try" | Draw with `TileRow` like the rest of the unit |
| E1-02 | Minor | ComparingOrderingLength.tsx:330, :339 | "Shortest at the top. Longest at the bottom." / "Not yet. Put the shortest at the top." |
| E1-07 | Minor | MeasuringWithUnits.tsx:68, :133 | "Right! …" after a correct No |
| E1-08 | Minor | MeasuringWithUnits.tsx:162 | "Now none are on top. End to end, how many tiles long is it?" |
| E1-10 | Minor | TellingTime.tsx:371 | "The long hand is on 12. That is o'clock." |
| E1-12 | Minor | OrganizingData.tsx:359, :408, :420; OrganizingDataTest.tsx:89 | Name the extras' row per E1-12 |
| E1-15 | Minor | shell :456 | "Tap again to clear all stars." |
| C1-20 | Polish | ComparingOrderingLength.tsx:300-306 | "Mix up the starts" button; tap a bar to slide it to the line (if small) |
| E1-05, E1-13, E1-14, E1-16 | Polish | per report | as written |

## Skip
| ID | Reason |
|---|---|
| E1-04, C1-18 | Mr. Lee: leave both |
| C1-21 | covered by C1-08's chosen option (counts fill a graph), not tap-to-place |

## Proposed rule changes (wait for wrap-up)
Curriculum §7: custom steps can be wrong; two calls two ranges; write the time as written; a trap must not
have a pattern; indirect comparison hides the direct one; shuffles live outside the render.
English §6: hint written for the changed picture; "Right!" not "Yes!" after a correct No; hints name only
parts the student can move.
