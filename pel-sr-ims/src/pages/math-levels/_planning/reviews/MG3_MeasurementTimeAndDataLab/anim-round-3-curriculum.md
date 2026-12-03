# MG3 Measurement, Time and Data: curriculum review, animation round 3 (final re-review)

- **Lab:** MG3 Measurement, Time and Data (`MG3/MG3_MeasurementTimeAndDataLab.tsx` + `MeasurementTimeAndDataLab/`)
- **Round:** 3, re-review of the round 2 fixes. Date 2026-12-02.
- **Grade band assessed:** K–1 band (1st-grade first-timers and behind 2nd graders, iPad, audio-first, early-learner shell).
- **Inputs:** `anim-round-2-merged.md` (4 decisions Claude made while Mr. Lee was away, pending his OK), `anim-round-2-fixes.md`, my `anim-round-2-curriculum.md`, all 4 unit files, all 4 Test files, `ModuleTest.tsx`, `diagrams/MovingPictures.tsx` (FixedTiles, TileRow, PictureGraph, MorePlayer, GraphSortPlayer), `diagrams/UnitRuler.tsx`, `shared/components/KCheck.tsx` (twin logic), `shared/engine/StepProblem.tsx` (title display, ratio check), `hooks/useModuleProgress.ts` (2 clean solves per bucket).
- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` from `pel-sr-ims` exited with 0.
- **Generator script:** 100,000 draws per generator (scratchpad `sim.py`): every bucket in every unit makes a valid problem (results in section 8).
- **Not run in a browser.** Picture sizes (how big a gap or overlap looks) were worked out from the drawing code, not seen.

---

## 0. Status of last round's fixes

| ID | What | Status | Evidence / note |
|---|---|---|---|
| C2-01 | U2 Practice/Test "end to end, how many tiles?" can't be answered | **Fixed** | `FixedTiles` draws the end-to-end row (not numbered) under Sam's tiles once step 1 is done (`MeasuringWithUnits.tsx:295-305`); the Test's two trueLength generators draw it from the start (`MeasuringWithUnitsTest.tsx:56`, `:90`). Both rows share one width, so they line up. A student who understands can now count the answer. See C3-03 for a picture problem that this change brought into Practice. |
| C2-02 | U2 Check Q3 first try unanswerable | **Fixed, but caused a new problem** | Q3 is now a Yes / No on the pile, then a typed count on the pulled-apart row, shown from the start (`:107-150`). Good. But a student who taps "Yes" gets the twin (5 clean tiles, "Yes"), and the twin has no follow-up, so they never count the pulled-apart row (C3-04). |
| C2-03 | Practice pictures don't react to help | **Partly fixed** | Fixed: U1 rods line up after a miss and the extras ring on Show me (`ComparingOrderingLength.tsx:411-417`); U2 gaps ring and the fixed row is numbered on Show me; U3 rings the hand and bands the short hand for half past (`TellingTime.tsx:394-399`); U4 more/fewer rings the extras and in all counts on (`OrganizingData.tsx:361-366`, `:408-410`). Not fixed: U2 overlap has no ring (`ringGaps` only draws in gaps mode, `MovingPictures.tsx:225`); U4 sort and 2-row read never change (C3-08). |
| C2-04 | U2 "Is it N tiles long?" always No | **Fixed, but caused new problems** | "What went wrong?" (Gaps / Tiles on top / Nothing), with Sam right 1 time in 3. But the title names the answer (C3-01), a "Sam is right" problem earns the gaps or on-top star with a copyable answer (C3-02), and "Nothing" is now a live answer while small overlaps are hard to see (C3-03). |
| C2-05 | U3 picks that never change | **Fixed** | Half past: hour pick first (`hour` vs `nextHour`, shuffled), then the typed time. O'clock: one typed step. Set the clock: drag only. |
| C2-06 | U1 Test misaligned picture (decision) | **Fixed** | Test draws the same block rods (`ComparingOrderingLengthTest.tsx:78`). No "how many longer" item, as decided. |
| C2-07 | U1 indirect pick-only (decision) | Left, as decided | See C3-06: a different problem with the same questions. |
| C2-08 | Fewer copies the number just praised | **Fixed** | Check: "How many fewer grapes than bananas?" → 1 (`OrganizingData.tsx:83`). Practice: the third row against another row (`:353-355`), always a valid pair. It still equals the "more" answer in 30% of draws (C3-10, Polish). |
| C2-09 | Clock hover title | **Fixed** | `Clock.tsx:122` "Drag the short hand to set the time." |
| C2-10 | Rods tab never says the number | **Fixed** | "Line up the starts. Count the extras. Rod A is 2 blocks longer." (`ComparingOrderingLength.tsx:274`). |
| E2-27 | U3 "minutes" labels | **Fixed** | "What time is it? Type the hour. Then finish the time." No box labels (`TellingTime.tsx:345`). |
| E2-28 | Drop "Add 1 more tile" (decision) | **Fixed** | The clean problem is one typed step (`MeasuringWithUnits.tsx:268-270`); still can't be guessed. |
| E1-24 | Shorter Unit 4 sort pair (decision) | **Fixed** | Checked by hand, see below. |

**Totals:** 9 Fixed, 1 Partly fixed (C2-03), 2 Fixed but caused a new problem (C2-02, C2-04), 1 left as decided (C2-07).

### The 4 decisions (pending Mr. Lee): do they hold up for learning?

| Decision | My view |
|---|---|
| C2-06: Test misaligned on block rods, no "how many longer" item | **Holds.** Practice and Test now use the same picture. |
| C2-07: third-thing problem stays one pick | **Holds for the guess rate**, but the right answer is always "longer" (C3-06). That is a separate fix and doesn't need the typed step. |
| E2-28: drop "Add 1 more tile" | **Holds.** It wasn't in 1.MD.2, and the clean problem is still a typed count. |
| E1-24: cats 6, dogs 1, birds 2 | **Holds against every Check answer.** Sort `PET_ORDER` gives 6 / 1 / 2 (9 pets). The More tab goes: extras 5 → "5 more cats than dogs" (step 7) → "5 fewer dogs than cats" (step 8) → "Count them all. 6 cats." (step 9) → 7, 8, 9 → "9 pets in all." The Look-here `lookFrom` = 2 + 5 + 2 = **9**, which is exactly "Count them all" (`OrganizingData.tsx:168`, `MovingPictures.tsx:526-531`). Explore answers 5 / 5 / 9 are not Check answers (3, 4, 1, 11, grapes). The fewer follow-up (1) points to the More tab, which never says "1" as an answer. Small catch: with only 1 dog, "Match them up" shows one pair (C3-11, Polish). |

---

## 1. Verdict

**Ready after fixes (no Blockers).** Every round 2 Blocker and Major is fixed in a way that teaches: the end-to-end row can now be counted in Practice and Test, and Practice pictures move with the help in most places. The biggest remaining problem is the new **Unit 2 "What went wrong?" step**: its title says the answer, a "Sam is right" problem can earn the gaps or on-top star by copying a number, and small overlaps are too thin to see now that "Nothing" can be right. Two Tests can also still be passed by a size rule ("tap the smallest / the biggest", "tap longer").

## 2. Top 5 changes

1. **Unit 2 Practice: one neutral title, and "Sam is right" problems come from the clean buckets** (C3-01, C3-02).
2. **Unit 4 Test: make how many more / fewer / in all typed** (or add a distractor on each side). Right now the answer is always the smallest or the biggest choice (C3-05).
3. **Unit 2: make "tiles on top" easy to see** (raise every other tile in a pile, ring the overlaps after a miss, at least 2 extra tiles on long ribbons) (C3-03).
4. **Unit 2 Check Q2/Q3 twins: add the typed recount after the twin** so a student who believed the wrong count still sees the fix and counts it (C3-04).
5. **Unit 1: half the third-thing questions ask about the shorter thing** ("Is the pencil longer or shorter than the rope?" → shorter) (C3-06).

## 3. Scorecard (changed parts, plus the Tests' picks)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Accuracy | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Compare Lengths | Strong | Strong | Strong | Strong | Strong | Strong | **Weak**: the third-thing answer is always "longer" (C3-06) | Unverified |
| 2 Measure with Tiles | Strong | OK | OK | OK (overlap gets no ring, C3-03) | **Weak**: small overlaps barely show (C3-03) | Strong | **Weak**: title gives the answer, copyable "Sam is right" earns the star, twins skip the recount (C3-01, 02, 04) | Unverified (the two stacked rows need a phone check) |
| 3 Tell Time | Strong | Strong | Strong | OK (engine's "ratio" wrong messages, C3-07) | Strong | Strong | Strong | Unverified |
| 4 Picture Graphs | Strong | Strong | Strong | OK (sort and 2-row read never change, C3-08) | OK (Test draws a different graph, C3-09) | Strong | **Weak**: Test picks follow a size rule (C3-05) | Unverified |

---

## 4. All findings

### Unit 2: Measure with Tiles (1.MD.2)

**C3-01 · Major · Layer 2 / Layer 7 (new, from the C2-04 fix).** The Practice title says the answer to "What went wrong?", and is wrong when Sam is right.
- *Who it hurts:* the guesser (the title is read aloud first, so "Gaps" is a free pick), and the careful student when Sam is right (the title says there is a gaps mistake, the answer is "Nothing").
- *Evidence:* `MeasuringWithUnits.tsx:292`: `title: mode === "gapped" ? "Find the mistake: gaps" : "Find the mistake: tiles on top"`. It is the same when `samRight` is true. The engine shows the title as the problem's heading and reads it with the story (`StepProblem.tsx:557-563`). Step 1's choices are "Gaps / Tiles on top / Nothing" (`:288-290`).
- *Fix:* One title for every flawed problem, e.g. "Is Sam right?" (or "Check Sam's count"). Don't name the mistake anywhere before step 1 is answered.

**C3-02 · Major · Layer 7 (new, from the C2-04 fix).** A "Sam is right" problem counts for the gaps or on-top star, and its typed answer is on screen.
- *Who it hurts:* mastery. A student can light the gaps star without ever fixing a row with gaps.
- *Evidence:* when `samRight` is true, `bucket` is still `"gapped"` / `"overlap"` (`:293`). Sam's tiles are drawn end to end and **numbered 1 … length** (`FixedTiles` always numbers Sam's row, `MovingPictures.tsx:259`), the story says "Sam counted {length}", and step 2's answer is that same length. Mastery needs 2 clean solves per bucket (`useModuleProgress.ts:18`). From the generator, both counted gaps solves are "Sam is right" for **11%** of students, and at least one is for **56%**.
- *Fix (recommended):* Draw "Sam is right" problems from the clean buckets instead. E.g. `cleanWide` sometimes becomes "Sam put down these tiles. Sam counted N. What went wrong?" → Nothing → "How many tiles long?" Then the gaps and on-top buckets always have a mistake to fix. With the neutral title (C3-01) the student still can't tell which kind is coming, so "Nothing" stays a real answer (C2-04 stays fixed). Alternative: keep it in the bucket, but don't number Sam's row and don't credit the bucket when `samRight`.

**C3-03 · Major · Layer 5 / Layer 4 (new: TileRow came into Practice with C2-01, and "Nothing" became an answer with C2-04).** On longer ribbons, "tiles on top" is only a few pixels and looks like tiles that just touch, so the student can't tell "Tiles on top" from "Nothing". After a miss, nothing on the picture changes.
- *Who it hurts:* the first-timer and the behind 2nd grader, in the on-top bucket (a required bucket), and everyone on the Test's "Is it N?" picks.
- *Evidence (worked out from the drawing code, not seen):* `TileRow` spreads `length + miscount` tiles over the ribbon (`MovingPictures.tsx:198`). Tiles are 29 wide on a 32 step, so end-to-end tiles already almost touch. The visible overlap is:

  | length | 1 extra tile | 2 extra tiles |
  |---|---|---|
  | 5 | 5.9 px | 10.2 px |
  | 7 | 4.1 px | 7.5 px |
  | 10 | **2.7 px** | 5.3 px |

  `flawedProblem` uses `length 5-10`, `miscount 1-2` (`MeasuringWithUnits.tsx:283-285`). So about a third of on-top problems have 3–4 px of overlap on a 32 px tile. Explore's on-top tab uses 6 vs 9 (about 9 px), so Practice is much harder to see than what was taught. Gaps with 1 missing tile on a 9–10 ribbon are 4.5–5 px (also thin). After a miss on step 1, `ring` only draws in gaps mode (`MovingPictures.tsx:225`), so an on-top picture never changes. The step 1 hint "Look at how the tiles sit. Do they touch?" (`MeasuringWithUnits.tsx:310`) gets "yes" for an on-top row, which points to "Nothing". The Test's "Is it N?" picks (`UnitRuler`) are just as thin: 2.5 px at length 10.
- *Fix:* (1) In `TileRow` overlap mode (MG3-only diagram), draw every other tile raised about 8 px and on top, so "on top" is visible at any length. Ring the tiles that sit on top when `ringGaps` is set (rename the prop to `ring`). (2) In `flawedProblem` and both Test generators, use 2 extra or missing tiles when the length is 7 or more. (3) Step 1 hint: "Look at the tiles. Gaps? Tiles on top?" (4) Check with screenshots at lengths 7 and 10.

**C3-04 · Major · Layer 3 / Layer 4 (new, from the C2-02 fix; Q2 had the same gap before).** In Check Q2 and Q3, a student who taps "Yes" (who believes the wrong count) gets the twin, taps "Yes" again, and passes without seeing the fix or counting it.
- *Who it hurts:* exactly the student who has the misconception. In Q3 they think 13 tiles on top is right. After one miss the twin shows 5 clean tiles ("Is it 5?" → Yes). They tap Yes, which is the same thinking, and Q3 is done. The pulled-apart picture (`showPicture`) never appears, because the twin replaces the question on the first miss. The typed recount (11) is skipped, because `twin.then` is `[]` (`MeasuringWithUnits.tsx:147`; `KCheck.tsx:227` uses the twin's own list). Q2 works the same way (`:98`).
- *Evidence:* `KCheck.tsx:215-227, :284-285`. The typed share for this student falls to 2 of 5 (one twin) or 1 of 4 (both twins).
- *Fix:* Give each twin a typed follow-up about the first pile, with the fixed picture shown from the start. Q3 twin: `then: [{ prompt: "Look at the first ribbon again. End to end, how many tiles long is it?", answer: 11, picture: the pulled-apart row (as in Q3's follow-up) … }]`. Q2 twin: the same with the slid-together 9. That keeps the round 1 C1-08 fix (the follow-up matches its own picture), and nobody leaves the Check without counting a fixed row.

**C3-09 · Minor · Layer 8 / Layer 3.** Tests draw different pictures from Practice.
- *Evidence:* the Unit 2 Test "Is it N?" picks still use `UnitRuler` (solid bar, grey numbers, tiles in the ribbon's color) (`MeasuringWithUnitsTest.tsx:38`, `:74`). The Test's trueLength items and all of Practice use `TileRow`/`FixedTiles`, so one Test has two different tile pictures. In those picks "Yes. It is right." is never the answer, but Practice can now be "Nothing". In Unit 4, the Test uses `DataChart` for more / fewer / in all (`OrganizingDataTest.tsx:90`, `:128`), but Practice uses `PictureGraph` (rows of 5, extras ringed).
- *Fix:* Draw the Unit 2 Test picks with `TileRow` (Sam's row, numbered), and make one of the two a "Sam is right" case 1 time in 3, so the answer isn't always "No". Draw the Unit 4 Test's more / fewer / in all with `PictureGraph` (plain, no ring).

### Unit 4: Sort and Read Picture Graphs (1.MD.4)

**C3-05 · Major · Layer 7 / Layer 6 (there before, not caught until now).** The Test's how many more / fewer / in all picks can be answered by a size rule.
- *Evidence:* `howManyMoreQuestion` gives the choices {difference, bigger row, sum}. The difference is **always the smallest** choice (100% of 100,000 draws). `combinedTotalQuestion` gives {total, total − smallest row, total − biggest row}, and the total is **always the biggest** (100%) (`OrganizingDataTest.tsx:92-100`, `:130-138`). That is 6 of the 10 Unit 4 Test questions (pass mark 9) and 3 of the 20 Module Test questions. A guesser who notices this passes without matching up or counting on. Practice asks the same skills as typed steps.
- *Fix (recommended):* Make the three Test items typed `number` steps, like Practice (the Test has no hints, so typing doesn't add help). Or keep picks, with distractors on both sides: more/fewer {diff, diff + 1 or the smaller row's count when it isn't diff, the bigger row}; in all {total, total − 1 (an off-by-one count), total + 1, or total minus one row}.

**C3-08 · Minor · Layer 4 / Layer 5 (rest of C2-03).** The sort and 2-row read Practice pictures never change after a miss, and their steps have no Show me line.
- *Evidence:* `sortRawProblem` `visual: () => <MixedScatter …/>` (`OrganizingData.tsx:291`); `read2CatProblem` `visual: () => <DataChart …/>` (`:323`); no `showMe` in either. A K student who miscounts a scattered pile is the most common stuck student in this unit.
- *Fix:* Sort: on `pointing(help, i)`, grey out the other two kinds (`MixedScatter`'s `sortedIndices` already greys items), and on Show me number that kind. Add `showMe: "Find each {kind}. Count: 1, 2, …"`. 2-row read: draw it with `PictureGraph` and number the asked row on Show me.

**C3-10 · Polish · Layer 7.** The "fewer" answer equals the "more" answer just typed in 30% of Practice problems, so retyping it works.
- *Fix:* in `read3CatHowManyMoreProblem`, re-draw when `fDiff === diff`.

**C3-11 · Polish · Layer 5 (from E1-24).** With 1 dog, Explore's "Match them up." matches only one pair, so matching is hard to see. Optional: cats 5, dogs 2, birds 1 (8 pets; 3 more, 3 fewer, 8 in all). Look here would then start at step 2 + 3 + 2 = 7. None of these is a Check answer for the Look-here spots (4, 1, 11). Fine as is if Mr. Lee prefers.

### Unit 1: Compare Lengths (1.MD.1)

**C3-06 · Major · Layer 7 (there before, not caught until now; separate from the C2-07 decision).** In "Compare with a third thing", the right answer is always "The ___ is longer".
- *Evidence:* Practice `indirectProblem` always says "A longer than C, C longer than B" and asks "Is the A longer or shorter than the B?" → always "The A is longer" (`ComparingOrderingLength.tsx:502-516`). Test `indirectComparisonQuestion` does the same (`ComparingOrderingLengthTest.tsx:126-134`): 3 of 10 Unit 1 Test questions and 2 of 20 Module Test questions. This is 2 of the 4 required Practice buckets. The builder rule "no choice step whose right answer is the same every time" applies. A guesser learns "tap longer".
- *Fix:* Half the time ask about the short end: "Is the {B} longer or shorter than the {A}?" → "The {B} is shorter". The story and pictures stay the same. Do the same in the Test generator. This keeps the C2-07 decision (one pick).

**C3-12 · Polish · Layer 5.** In the different-starts problem, a miss on step 1 lines the rods up. After the right pick, step 2 starts with the rods back where they began (`alignStarts` is `done >= 2 || pointing(...)`, `:416`), so the picture undoes the help. Optional: once help has lined them up, keep them lined up for the rest of the problem. That needs the shell to remember it, so this is only worth doing if it's cheap.

### Unit 3: Tell Time (1.MD.3)

**C3-07 · Minor · Layer 4 (there before, now on the main typed step).** A wrong typed time gets the engine's ratio messages, which make no sense on a clock.
- *Evidence:* the time step is `kind: "ratio"` (`TellingTime.tsx:344-361`). Wrong answers get "Not yet. Count each quantity again.", "Order matters in a ratio. Your numbers are switched." (typing 30 : 4), or "That ratio is equivalent…" (e.g. 1 : 10 for 3:30) (`StepProblem.tsx:345-353`). A 1st grader hears "quantity" and "ratio".
- *Fix:* Add an opt-in `diagnose` to ratio steps in the shared check (no change to other labs when it's left out), and give MG3: wrong hour → "The short hand tells the hour."; minutes not 30 at half past → "Long hand on 6: 30."; not 0 at o'clock → "Long hand on 12: 00."; switched → "The hour goes first."

**C3-13 · Polish · Layer 5.** For o'clock, a miss rings only the long hand (`ring: "minute"`, `:396`), but the usual o'clock mistake is the hour (reading 12 from the long hand). Ring the short hand for o'clock (its minutes part is always 00), or both hands.

### Learning-arc table (changed rows)

| Unit | Concept | Explore | CFU | Look here | Practice | Test |
|---|---|---|---|---|---|---|
| 2 | gaps → slide together, recount | Gaps tab | Q2 + typed 9 (**skipped after the twin**, C3-04) | gaps | gapped: what went wrong + count the fixed row | trueLength (fixed row) + pick |
| 2 | on top → pull apart, recount | On top tab (≈9 px overlap) | Q3 Yes/No + typed 11 (**skipped after the twin**, C3-04) | overlap | overlap bucket (**2.7–10 px overlap**, C3-03) | trueLength + pick |
| 2 | Sam is right | — (clean tab) | Q2/Q3 twins | — | 1 in 3 flawed problems (**earns the gaps/on-top star**, C3-02) | never |
| 3 | half past hour | half-past tab | Q3 + twin | half past | pick hour, then type time | picks |
| 4 | fewer | "5 fewer dogs than cats." | 1 fewer grape | more (step 1) | different pair, typed | pick (**always smallest**, C3-05) |
| 4 | in all, count on | "6 cats." 7, 8, 9 | 11 (labels count on) | all (step 9 ✓) | typed, count-on Show me | pick (**always biggest**, C3-05) |

---

## 5. Persona walkthrough highlights

- **The guesser, Unit 2 Practice.** The heading is read aloud: "Find the mistake: gaps." They tap "Gaps", right. Then they count the fixed row. Clean solve. On the next problem the heading says "Find the mistake: tiles on top", but Sam is right. They tap "Tiles on top", hear the hint, owe a "Try one like it", and learn that the heading lies 1 time in 3 (C3-01).
- **The behind 2nd grader, Unit 2 Check Q3.** They believe Sam's count. They tap "Yes" on the 13-tile pile and hear "Not yet. Look closely at the tiles." Then 5 clean tiles: "Is it 5?" Yes. Q3 is done. They never saw the pile pulled apart and never counted 11 (C3-04).
- **The guesser, Unit 4 Test.** After two "how many more" items they notice that the right answer is the small number. They tap the smallest on every more / fewer and the biggest on every "in all", which gets 6 of 10 right with no counting (C3-05).

## 6. What's working well

- **The fixed row in Unit 2** is exactly the picture Explore teaches ("Now they are end to end."), not numbered until Show me. Practice and Test now ask only what the picture can show.
- **Practice help moves the picture** in the main steps of every unit: rods line up and the extras ring, the short hand gets a band between two numbers, the graph's extras ring, and "in all" counts on with the labels. Every new Show me line counts along.
- **Unit 3 Practice** now asks the half-past trap first (a 2-button hour pick) and then makes the student type the whole time. No pick has an answer that never changes.
- **The shorter Unit 4 sort pair** checks out against every Check answer and the Look-here step number.
- **All generators are valid in 100,000 draws:** U1 the short rod always sticks out; U2 flawed rows always have 3+ tiles; U3 12 → 1 wraps; U4 the fewer pair always differs and never ties.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`; don't edit, for the merge)

1. **Titles never name a pick's answer** (source: MG3 U2 C3-01; scope all labs): "A Practice title must not name, or contradict, the answer of any step. When a problem's case varies (mistake or no mistake), use one neutral title for all cases."
2. **A bucket is earned only by its own case** (source: MG3 U2 C3-02; scope all labs): "A problem that can turn out as a different case (e.g. 'Sam is right' inside the gaps bucket) records the bucket of the case it actually shows."
3. **Pick answers can't follow a size rule** (source: MG3 U4 Test C3-05, U1 C3-06; scope all labs): "In a number pick, the right answer must sometimes be the middle choice (put distractors above and below). In a compare pick, ask both directions ('longer' and 'shorter')."
4. **Twins still teach the fix** (source: MG3 U2 Check C3-04; scope K–2): "When a Yes / No question's twin has no trap (the answer is Yes), the twin keeps a typed follow-up about the first picture, fixed, so the student who believed the wrong count still counts the right one."
5. **Flaw pictures are big enough to see** (source: MG3 U2 C3-03; scope K–2): "A picture whose mistake the student must spot (gaps, overlaps, a late start) shows it at least as plainly as Explore did, at every generated size: check the smallest case in a screenshot."

## 8. What I could not check

- **Nothing was seen in a browser.** The overlap sizes in C3-03 are worked out from the drawing code. The two stacked rows of `FixedTiles` on a phone, and the number pad's position, are unchecked.
- Real speech on an iPad (does the title read before the story? The code says yes: `ReadAloud` wraps both).
- Generator script results (`sim.py`, 100,000 draws each): U4 Practice fewer pair invalid 0, equals the more answer 30.3%, range 1–7; U4 Test more/fewer answer is the smallest choice 100.0%, in all the biggest 100.0%; U2 flawed invalid 0; U1 short rod sticks out 100.0% (middle rod also ends past the long one 5.4%, a fair extra trap).
