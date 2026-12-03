# MG3 Measurement, Time and Data: curriculum review, animation round 2 (re-review)

- **Lab:** MG3 Measurement, Time and Data (`MG3/MG3_MeasurementTimeAndDataLab.tsx` + `MeasurementTimeAndDataLab/`)
- **Round:** 2, re-review of the round 1 fixes. Date 2026-12-02.
- **Grade band assessed:** K–1 band (1st-grade first-timers and behind 2nd graders, iPad, audio-first, early-learner shell).
- **Inputs:** `anim-round-1-merged.md` (8 decisions Claude made while Mr. Lee was away, all still waiting for his OK), `anim-round-1-fixes.md`, my `anim-round-1-curriculum.md`, `math-lab-builder.md` (help-ladder, picture and Practice rules re-read), the unit, Test and diagram files, `shared/anim/LengthBars.tsx`, `MeasurePlayers.tsx`, `ClockPlayer.tsx`, `ExploreCarousel.tsx`, `KCheck.tsx` (twin follow-up line 227), MK1's `UnitView` (to compare the "Try one like it" port).
- **Scope:** Practice and Test were rewritten in round 1, so this round I reviewed them in full for the first time (round 1 skipped them). That is where most of the new findings come from. Several of them were there before round 1, but nobody had checked them until now.
- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` from `pel-sr-ims` exited with 0.
- **Not run in a browser.** All findings come from the code, with the numbers worked out by hand (see section 8).

---

## 0. Status of last round's fixes

| ID | What | Status | Evidence / note |
|---|---|---|---|
| C1-01 | Explore things not the Check's | **Fixed** | Explore now uses spoon / brush / scarf and bat / flashlight (`ComparingOrderingLength.tsx:240`, `:264`). None of them is a Check choice. |
| C1-02 | Q2 twin keeps the trap | **Fixed** | Crayon 5 starts at 6 and ends at 11. Ribbon 9 ends at 9 (`:63`). The answer is on button 2, which is the button the student tapped wrong on Q2. |
| C1-03 | Typed questions find a number (decision 2) | **Fixed** | Q3 Rod A 7 (start 0) vs Rod B 4 (start 2). The ends are 1 apart, but the answer is 3. Q5 Rod A 5 (start 4) vs Rod B 9. The ends line up, but the answer is 4 (`:151`, `:210`). The trap answers 1 and 0 each get a reason. |
| C1-04 | Q4 needs the string | **Fixed** | `viaString(..., shift 2)`: ribbon 9 and key 7 both end at 9, so you can't tell by looking. Same in the twin (pencil 8 / crayon 6). Explore says "Their ends line up." / "We can't move them. Use a string." |
| C1-05 | Q3's picture changes after a miss | **Fixed** | In `wrong` mode the rods slide together. In `show` mode the extras are ringed and numbered. |
| C1-06 | "Mix up the starts" button (Polish) | Not fixed | Left for review. Not raised again. |
| C1-07 | Unit 2 "count the marks" | **Fixed, but caused a new problem** | "Marks" is gone, and the Q2 follow-up is good. But **Q3's first try can't be answered**: see C2-02. |
| C1-08 | Twin follow-up bug | **Fixed** | The Unit 2 Q2 twin has `then: []`. `[] \|\| then` gives `[]`, so the 9-tile step no longer shows after the twin. No shared change was needed. |
| C1-09 | TilesPlayer motion and caption | **Fixed** (worked out from the code, not seen) | "None on top." New tiles drop in (`dropFrom`). The extras lift from their pile spots, which sit at x = 120–160 inside the 192-wide ribbon. |
| C1-10 | short hand / long hand in Practice and Test | **Fixed** | Practice and Test now say "short hand / long hand". Practice clocks are colored and Test clocks are plain. One leftover: the drag clock's hover title still says "thick hour hand" (C2-09). |
| C1-11 | Write the time (decision 1) | **Fixed** | Q5 is "Finish the time: 11 : ☐" → 30. The sweep has "We write 5:30.", the digital time is ringed on that step, and Look here starts at step 4. |
| C1-12 | Unit 3 Q4 twin button | **Fixed** | The twin's answer is on button 1, the button the student tapped wrong. Q1's twin is reversed the same way. |
| C1-13 | Picture-of-a-hand buttons (Polish) | Not fixed | The choices are now spoken (E1-01). Not raised again. |
| C1-14 | "In all" counts on | **Fixed** | `MorePlayer` says "7 cats." and then counts on 8 … 14 with the labels going on too (`numberFrom`). Check Q3's show-it labels go 1–6, 7–9, 10–11. Look here starts at "Count them all. 7 cats." (lookFrom 9, which I checked by hand). |
| C1-15 | Sort pile clipped and things jump | **Fixed** (not seen) | The pile is two rows of 7, with x up to 295 inside a 330-wide picture. Each thing slides from its pile spot into its row. |
| C1-16 | "Fewer" | **Fixed** | Explore says "5 fewer dogs than cats." Check Q2 has a "How many fewer grapes than apples?" follow-up. See C2-08 for a small weakness in it. |
| C1-17 | "Now you try" defaults | **Fixed** | 5 / 1 / 6. |
| C1-18 | "Try one like it" in the shell | **Fixed** | `UnitView` matches MK1 line for line: `useRetryDebts`, `onHelped` → `owesRetry`, the type switch is locked, "New problem" turns into "Try one like it", leaving and coming back draws a fresh problem (`usedTokenRef`), and `onRetrySame` is passed. Stars come back through `recordSolve`. |
| C1-19 | Unit 1 Practice typed step | **Partly fixed** | The misaligned bucket has a typed "how many blocks longer?" step. The other 3 of 4 required buckets are still pick-only (C2-07). Its picture never slides together (C2-03). |
| C1-20 | Practice/Test grade-1 text | **Fixed** (learning side) | Capital-letter stress words, dashes and "why" choices are gone, and the home lines are plain. The English checker owns the rest. Hand-off for them: the Unit 1 Test still builds sentences from labels like "🖍️ Crayon is longer than 🥕 Carrot." (`ComparingOrderingLengthTest.tsx:123-125`). |
| C1-21 | vocabulary.md format | **Fixed** | It now has unit sections, "Words this lab avoids on purpose" and Findings. "Marks" is noted as replaced. |
| E1-01, 03, 04, 05, 06, 12, 13, 16, 17, 18, 23 | English items in the merged list | **Fixed** (spot-checked in code) | The choices are said in the prompt, the titles are plain, "is not on 9 yet", "Which hand tells the hour? The long hand or the short hand?", "Which one has the tiles end to end?", "None on top.", and "Hearts". The English checker confirms the rest. |

**Totals for the C items:** 17 Fixed, 1 Partly fixed (C1-19), 1 Fixed but caused a new problem (C1-07), 2 Not fixed (both Polish, left on purpose).

### The 8 decisions (pending Mr. Lee): do they hold up for learning?

| # | Decision | My view |
|---|---|---|
| 1 | U3 Q5 "Finish the time: 11 : ☐" + "We write 5:30." | **Holds.** It checks the "write" half of 1.MD.3 with a typed number, and Look here plays exactly that step. |
| 2 | U1 typed questions on block rods + new "How many longer" tab | **Holds in the Check.** Both rod questions have a typed trap answer (1 and 0) that only lining up gets past. Note: "how many longer" goes beyond 1.MD.1. It is review from MK3 (K.MD.2) and a preview of 2.MD.4. It is fine as a way to check lining up, but the Test never asks it and the Test's misaligned picture isn't rods (C2-06). |
| 3 | U2 no "marks", count after slide together / pull apart | **Holds for Q2.** For **Q3 the picture on the first try is still the pile**, so the count can't be found (C2-02). The same idea in Practice and Test is the Blocker C2-01. |
| 4 | U4 count on for "in all", "fewer" in Explore and Check, "Match them up." | **Holds.** |
| 5 | Twins keep the trap; the answer goes on the button tapped wrong | **Holds** for all 4 twins (U1 Q2, U1 Q4, U3 Q1, U3 Q4). A guesser who switches buttons fails, and the "sticks out" and "o'clock" ideas still pick the wrong button. |
| 6 | Practice/Test/shell rewrite | **Text and shell hold.** The pictures were not reworked, and Practice help never changes the picture (C2-03). |
| 7 | "Stars" → "Hearts" | Holds. |
| 8 | Plainer titles | Holds. |

---

## 1. Verdict

**Ready after fixes.** Explore, the Check and the shell are now in good shape. Every round 1 Check finding is fixed, and "Try one like it" works like MK1's. Practice and Test were reviewed for the first time, and they still have one serious problem: **in Unit 2, the "how many tiles long, end to end?" question cannot be answered from its picture.** It shows tiles with gaps or tiles on top, numbered with the wrong count, and never shows them laid end to end. So even a student who understands has to guess. That decides 4 of the 10 Unit 2 Test questions (pass mark 9).

## 2. Top 5 changes

1. **Unit 2 Practice and Test "true length": show the tiles laid end to end before asking for the count** (C2-01, Blocker).
2. **Unit 2 Check Q3: on the first try, show the pulled-apart picture, or split it into "Is 13 right?" → "Pull them apart. How many?"** (C2-02).
3. **Practice pictures must respond to help in every unit:** slide the rods together and ring the extras, ring the gaps, ring the extras in picture graphs, band the short hand, and add `showMe` lines (C2-03).
4. **Unit 1 Test: use the same block rods as Practice for the misaligned questions, and ask one "how many blocks longer?"**, or ask Mr. Lee to make it Check/Practice only (C2-06).
5. **Remove picks whose answer never changes** (Unit 2 "Is it N tiles long?" is always No; Unit 3 "On 12" and "The short hand") (C2-04, C2-05).

## 3. Scorecard (changed parts + Practice/Test, which were reviewed for the first time)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Accuracy | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Compare Lengths | OK ("how many longer" goes past 1.MD.1, C2-06) | Strong | OK. **Weak** link from Practice to Test (rods vs bars, C2-06) | **Weak** in Practice: the rods never slide together (C2-03) | Strong in the Check | Strong | OK (indirect buckets pick-only, C2-07) | Unverified |
| 2 Measure with Tiles | Strong | Strong | OK | **Weak**: Check Q3 first try (C2-02) | **Weak**: Practice/Test never show the fixed row (C2-01) | **Weak**: the true length can't be found from the picture (C2-01) | **Weak**: the always-"No" pick (C2-04); the Test can't be passed reliably (C2-01) | Unverified |
| 3 Tell Time | Strong | Strong | Strong | OK (the Practice clock never bands the short hand, C2-03) | Strong | Strong | OK (picks that never change, C2-05) | Unverified |
| 4 Picture Graphs | Strong | Strong | Strong | OK (Practice charts never ring extras, C2-03) | Strong | Strong | OK (the fewer follow-up copies 4, C2-08) | Unverified |

---

## 4. All findings

### Unit 2: Measure with Tiles (1.MD.2)

**C2-01 · Blocker · Layer 6 / Layer 5 / Layer 7.** The "end to end, how many tiles long?" question in Practice and Test can't be answered from its picture.
- *Who it hurts:* every persona, including a student who has fully learned the idea.
- *Evidence:* Practice `flawedProblem` step 3, "Lay them end to end. How many tiles long is the ribbon?" (`MeasuringWithUnits.tsx:261-267`), and Test `gappedMistakeQuestion("trueLength")` / `overlapMistakeQuestion("trueLength")` (`MeasuringWithUnitsTest.tsx:52-64`, `:86-98`). All of them draw `UnitRuler` in its flawed mode, and Practice ignores `help` (`visual: () => …`, `:249`). `UnitRuler` draws the ribbon as one plain bar with no unit marks. It draws `tilesShown` tiles numbered 1…`tilesShown`, which is the wrong count (`UnitRuler.tsx:102-118`). The true length is the wrong count plus or minus 1–2 (`miscount = randInt(1, 2)`), and the gaps or overlaps are spread as fractions of a tile, so no first grader can see the true length. Explore and the Check always show the fixed row ("Slide them together. More tiles fit." then a recount), but Practice and Test never do.
- *Effect:* In Practice, nearly every gapped or overlap problem ends in Show me. That leaves a "Try one like it" debt, and the retry is the same kind of problem, so a clean solve in these two required buckets comes down to a coin flip. In the Test, 4 of the 10 questions are this kind. A student who knows the idea and guesses "one more" or "one less" gets each right half the time, so their chance of 9/10 is about (1 + 4)/16 ≈ **31%**. The Module Test has 2 of them.
- *Fix:* Ask the count the way Explore and the Check do. Under the flawed row, draw the same ribbon with the tiles laid end to end (`UnitRuler mode="clean"`, tiles not numbered), with the line "Now they are end to end." Then ask "How many tiles long is the ribbon?" In Practice, number the clean tiles only on Show me or once the step is done. In the Test, show both rows (no numbers on the clean row). If Mr. Lee wants the Test to check the trap without the fixed picture, use a pick instead: "Sam counted 6. Is the ribbon longer than 6 tiles, shorter, or 6?". That asks the direction, which 1.MD.2's trap really tests, and can be read from the picture.

**C2-02 · Major · Layer 4 / Layer 3 (new, from the C1-07 fix).** Check Q3's first try shows the pile, so a student who understands still can't find 11.
- *Who it hurts:* the first-timer and the behind 2nd grader. They hear "Pull them apart. How many tiles long is the ribbon?", but the picture still shows 13 tiles squeezed under an 11-tile ribbon with no marks. A student who knows 13 is wrong has nothing to count. They type 12 or 10, hear "Count every tile, to the end." or "Count each tile one time." (which don't fit), and only then does the picture pull apart.
- *Evidence:* `MeasuringWithUnits.tsx:110`. In `ask` mode the picture is `TileRow mode="overlap" count={13}`, and only in the later modes is it the clean row. Compare Q2's follow-up, which shows the slid-together row from the start (`:75`). Round 1's fix asked for a pick ("Is 13 the right length?" → No) and then the typed recount on a pulled-apart picture.
- *Fix:* Either (a) do what round 1 asked: make Q3 a Yes / No pick on the pile ("These tiles go on top of each other. Is the ribbon 13 tiles long?" → No, with a twin), then a typed follow-up "Pull them apart. How many tiles long?" whose picture is the pulled-apart row from the start (the 2 extras lifted above, the 11 end to end). Or (b) keep one typed question, but in `ask` mode show the pulled-apart row with the 2 extras lifted (`hideFrom` style). Then 13 is still the trap answer (counting the lifted ones too), and 11 can be counted. (b) keeps 2 of 4 typed. (a) adds a follow-up and also keeps ≥ 40% typed.

**C2-04 · Minor · Layer 7.** Practice step 1, "Is the ribbon N tiles long?", is always "No".
- *Evidence:* `flawedProblem` (`:251-255`). The gapped and overlap buckets always show a flawed row, so the answer never changes. This breaks the builder rule "No choice step whose right answer is the same every time."
- *Fix:* Sometimes (1 in 3) draw Sam's tiles laid end to end in these buckets. Then the answer is "Yes" and the problem ends with "Sam is right." Or drop step 1 and start at "What went wrong?" (Gaps / Tiles on top / Nothing).

### Lab-wide Practice

**C2-03 · Major · Layer 4 / Layer 5.** No Practice picture changes when the student is stuck, and no step has a `showMe` line.
- *Who it hurts:* the first-timer. In every unit, the hint tells them to do something to the picture ("Line up the starts. Count only the extra blocks." / "Match them up. Count only the extras." / "The short hand is not on 5 yet."), but the picture stays the same after a wrong try and during Show me.
- *Evidence:* every Practice `visual` is `() => …` and ignores `help` (`ComparingOrderingLength.tsx:371, 408, 471`; `MeasuringWithUnits.tsx:231, 249`; `OrganizingData.tsx:287, 319, 343, 381`; `TellingTime.tsx:392, 411`). There is no `showMe` anywhere in the unit files. Builder rules: "Every Problem type in a K–1 lab should do this for at least its main step" and "Every visual branches on `help?.showMe && help.step === i`." The Check already does each of these.
- *Fix, per unit (the shared parts already exist):*
  - **Unit 1 misaligned:** `visual: (done, help) => <BlockRods … alignStarts={pointing(help, 0) || pointing(help, 1) || pointing(help, 2) || done >= 2} />`. On step 2's Show me, give the longest rod `extraFrom = shortLen` (and dim the middle rod). Add `showMe: "Slide them together. Count the extras: 1, 2, … {diff}."`
  - **Unit 2 flawed:** see C2-01. Ring the gaps or the tiles on top on step 1–2 help (`TileRow ringGaps` already exists).
  - **Unit 3 read clock:** on help, use the shared `ClockFace` with `ring="minute"` for o'clock, and `ring="hour"` + `band=[h, h+1]` for half past (as in Check Q3).
  - **Unit 4 more/fewer and in all:** use `PictureGraph` (already in the lab) instead of `DataChart` for these buckets. On help, ring the extras (`ring={row, from, to}`). On Show me for in all, use `numberFrom` to count on. Add `showMe` lines matching the Check's show-it text.

**C2-07 · Minor · Layer 7.** Unit 1's aligned and indirect buckets are pick-only, and an indirect problem can be solved cleanly by guessing 1 in 3.
- *Evidence:* `indirectProblem` has one 3-way pick (`:477-494`). `alignedOrderProblem` has two 3-way picks (a 1 in 9 guess). All 4 buckets are required for stars.
- *Fix (Needs Mr. Lee's decision, a small one):* (a) add a second pick to the indirect problem, "Which is shortest of all three?", which brings the guess down to 1 in 9; or (b) accept the transitive bucket as pick-only, since comparing with a third thing has no number answer. Recommend (a).

### Unit 1: Compare Lengths (1.MD.1)

**C2-06 · Minor · Layer 3 / Layer 8 · Needs Mr. Lee's decision (part of decision 2).** Practice and Test draw the "different starts" problem with different pictures, and the Test never asks "how many blocks longer?"
- *Evidence:* Practice's misaligned bucket draws block rods (`ComparingOrderingLength.tsx:408`). Test `misalignedOrderQuestion` still draws the solid bars (`ComparingOrderingLengthTest.tsx:74`). The Check and Practice teach "how many blocks longer?" with a typed step, but no Test question asks it (all 10 Unit 1 Test questions are picks).
- *Options:* (a) **Recommended:** draw the Test's misaligned questions with the same block rods, and make one of the three a typed "How many blocks longer is the ___ than the ___?" (plain, no colors). (b) Keep "how many longer" as a check of lining up only (Check and Practice), since 1.MD.1 doesn't ask for it, and just switch the Test picture to rods so it matches Practice.

### Unit 3: Tell Time (1.MD.3)

**C2-05 · Minor · Layer 7.** Practice has picks whose answer never changes, and one step that asks the same thing twice.
- *Evidence:* the o'clock read step 2, "It is o'clock. Where is the long hand?", is always "On 12" (`TellingTime.tsx:380-386`). The set-the-clock step 1, "Which hand tells the hour?", is always "The short hand" (`:417-421`). In the half-past read problem, step 2 ("The short hand is between 4 and 5. What is the hour?") comes after the student has already typed the hour in step 1 (`:343-378`), so it asks the same thing twice. Mastery still rests on the typed step and the drag, so this is Minor.
- *Fix:* In the half-past problem, put the hour pick **before** the typed time. That way it scaffolds the trap first, and the typed step checks it. For o'clock, change step 2 to "Is it 3:00 or 3:30?" with the answer's place shuffled, or drop it. Drop "Which hand tells the hour?" from the set-the-clock problem. The Check and the drag already cover it.

### Unit 4: Sort and Read Picture Graphs (1.MD.4)

**C2-08 · Minor · Layer 7.** The "fewer" follow-up's answer is the number just praised (4), so it can be copied.
- *Evidence:* Check Q2's praise is "4 more apples than grapes." The follow-up "How many fewer grapes than apples?" is also 4, and its picture already rings the 4 extras (`OrganizingData.tsx:80-91`). Practice step 2 is the same (`:356-366`). It teaches "fewer is the same extras" (good), but it can't tell whether the student understood.
- *Fix:* Ask fewer about a different pair in the Check: "How many fewer grapes than bananas?" → 1 (rows 3 and 2; picture: ring the 1 extra banana only after a miss). In Practice, ask fewer about the third row against one of the first two when the counts differ.

### Polish

**C2-09 · Polish · Layer 2.** The drag clock's hover title still says "Drag the thick hour hand to set the time." (`diagrams/Clock.tsx:122`). Change it to "Drag the short hand." (the aria label already says this).

**C2-10 · Polish · Layer 3.** The new "How many longer" tab ends with "This rod goes past. It is longer." It never says the number in the Check's words. Add one more step to `RodsPlayer` (opt-in prop, so MK3 is unchanged): "Rod A is 2 blocks longer." The sweep could also end with "We write 6:00." (round 1's suggestion). This is optional.

### Learning-arc table (changed rows only)

| Unit | Concept | Explore | CFU | Look here | Practice | Test |
|---|---|---|---|---|---|---|
| 1 | how many blocks longer | tab 3 (7 vs 5 → 2) | Q3 (3), Q5 (4), typed | longer (step 1) | misaligned step 3 (typed) | **none** (C2-06) |
| 1 | compare with a string, ends line up | right: "Their ends line up." | Q4 + twin | string | indirect buckets | yes |
| 2 | gaps → slide, recount | right | Q2 + typed follow-up | gaps | gapped step 3 (**picture never fixed**, C2-01) | trueLength (**same**, C2-01) |
| 2 | on top → pull apart, recount | tab 3 | Q3 (**first try unanswerable**, C2-02) | overlap | overlap step 3 (C2-01) | trueLength (C2-01) |
| 3 | write the time | sweep step 5 "We write 5:30." | Q5 typed | write (step 4) | read clock (typed hour : minutes) | picks |
| 4 | how many fewer | "5 fewer dogs than cats." | Q2 follow-up | more | HowManyMore step 2 | yes |
| 4 | in all, count on | "7 cats." then 8 … 14 | Q3 (labels count on) | all (step 9) | Total (hint only, C2-03) | yes |

---

## 5. Persona walkthrough highlights

- **The behind 2nd grader, Unit 2 Practice, gapped.** Sam counted 6. They answer "No" and "Gaps" (easy: step 1 is always No). Then: "Lay them end to end. How many tiles long?" The picture still shows 6 numbered tiles with gaps. They type 6, and hear "Gaps make the count too small. More tiles fit." They type 7, which is wrong (it's 8). Show me says "End to end, the ribbon is 8 tiles long." The picture never shows 8 tiles. "Try one like it" brings the same situation back, and it has to be a guess again (C2-01).
- **The first-timer, Unit 2 Check Q3.** They hear "Pull them apart." but can't pull anything apart, so they count the 13 tiles they can see. That gets "Some tiles are on top. Count them again, end to end." Now the picture pulls apart, they count 11, and pass. It works, but only after a miss the question forced on them (C2-02).
- **The guesser, Unit 1 Check.** Q2: they tap feather (it sticks out). The twin shows crayon sticking out, and they tap crayon again. Wrong, so the trap held. Q3: they type 1 (the ends) → "The starts are not lined up." The rods slide together, they count 3, and pass. The rods pull them back to the idea each time. This works as designed.

## 6. What's working well

- **Every round 1 Check finding is fixed in a way that teaches.** The rod questions put the trap into a typed number (1 and 0). The string question can't be judged by eye. "In all" counts on in both the voice and the labels. "Fewer" is taught in Explore before the Check asks it.
- **The twins** now follow one rule across the lab: they keep the trap, and the answer is on the button tapped wrong.
- **"Try one like it"** is a faithful copy of MK1's code, including keeping the debt per unit across visits and the locked type switch.
- **Practice and Test words** now match Explore (short hand / long hand, on top, tiles, picture graph, match up). Practice is colored and Test is plain.
- **Explore's "How many longer" tab** reuses MK3's `RodsPlayer` without changing MK3, and the shorter rod sticks out, so lining up changes the answer.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`; don't edit, for the merge)

1. **Ask only what the picture can show** (source: MG3 Unit 2 Practice/Test C2-01 and CFU Q3 C2-02; scope K–3): "A typed question must be answerable from what is on screen at that moment. If the question names an action ('Slide them together', 'Pull them apart', 'Lay them end to end'), the picture shows the result of that action before the student answers, unless the answer is meant to be found by doing it with a draggable picture."
2. **Practice inherits the Check's moving help** (source: MG3 round 2 C2-03; scope K–1): "When a Check question changes its picture after a miss (rods slide together, extras ringed, band on the short hand), the Practice problem of the same kind does the same through `pointing(help, i)` and `help.showMe`."
3. **Test pictures match Practice pictures** (source: MG3 Unit 1 C2-06; scope all labs): "When Practice switches a bucket to a different picture (bars to block rods), switch the Test's matching questions in the same change, and give every typed Practice skill at least one Test question, or note in the plan that it is practice-only."

## 8. What I could not check

- **Nothing was run in a browser.** The rod slide in Check Q3/Q5, the new 3rd tab's layout in the pair, the tile drop and lift, the pile slide, and the number pad position were all worked out from the code, not seen.
- Real speech on an iPad, and whether the count-on caption "Count on: 8, 9, 10…" reads well when spoken.
- No 10,000-trial script. I checked the generators by hand. Unit 1 misaligned: the short rod always sticks out (ends at long + 1..2), and the picture width covers every rod. The Unit 4 more/fewer and total distractors never equal the answer. The Unit 3 Test distractors never equal the answer. These generators are unchanged except for their words.
- The ExploreCarousel change in the working tree (the other side waits during a Look-here) came from a different review (the side-by-side retrofit), not this lab's fixer, so I did not re-check other labs for it here.
