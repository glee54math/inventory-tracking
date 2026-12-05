# MG2 Unit 7 "Adding Ones to a Number": step round 1, curriculum & design check

- **Lab:** MG2 "Add, Take Away, and Make 10", Unit 7 only (Explore Watch moved to the step-by-step player on 2026-12-04).
- **Round:** step round 1 (first review of the step-by-step build in `step-round-0-build.md`).
- **Date:** 2026-12-04.
- **Grade band assessed:** K–1 (young first-timers plus behind 2nd graders; iPad; audio-first).
- **Standard to judge against:** the step design Mr. Lee approved on 2026-12-04 for MG5 Extending (`MG5_ExtendingAdditionAndSubtractionLab/redesign-2026-12-04/answers.json`: 2A voice-paced Play with 2.5 s Slow / 1.5 s Normal hold, 5A one picture moving at a time, 6A Look here jumps to the step, pauses, reads it), plus `math-lab-builder.md`.
- **How checked:** I read all the changed code (`shared/anim/StepListPlayer.tsx`, the Unit 7 part of `diagrams/BaseTenBlocks.tsx`, `units/AddingTwoDigitOneDigit.tsx`), traced every Look-here target and every show-it / Show me step range by hand from the scene list, and looked at all 15 builder screenshots. I did not run a browser myself. Findings marked "seen in screenshot" are confirmed in the builder's PNGs.
- **IDs:** `M7C1-nn`.

## 1. Verdict

**Ready after fixes.** The step lists, captions, colors and the two ways teach well, and every Look-here target is the right step without giving away an answer. Three player problems need fixing first:
- The 5 + 38 swap never plays when the student jumps back to step 1. When Question 5's Look here lands on a tab that has not played yet, it shows the numbers in the wrong order (5 + 38) while it says "Keep the bigger number whole: 38." This is seen in `look-swap-1280.png`.
- A Look here acts its step out during the scroll, before the student is looking.
- The Explore picture keeps moving under the Check, so two pictures move at once.

## 2. Top 5 changes

1. **M7C1-01.** When the player goes back to step 1, step 1 must act itself out (Start over, Play again, a tab tap, a Look here). Never show the "before" picture for a Look here.
2. **M7C1-02.** A Look here should act its step out after the "Look here" line, at the same moment the step is read, not during the scroll.
3. **M7C1-03.** A tap in the Check should pause the Explore picture, not only quiet it. Today the next tab starts playing silently while the student answers Question 1.
4. **M7C1-04 (Ask user).** In Ones first, the Keep box's big number goes stale: "30 + 13" over "38", and "50 + 2" over "47". The steps now pause on these frames.
5. **M7C1-05 (Ask user).** The opening pass is about 4 minutes on Slow, and the first tap in the Check ends it. Most students start the Check after 34 + 5, which is the "no new ten" case, and never see the 38 + 5 pair play.

## 3. Scorecard (Unit 7 only, the changed parts)

| Layer | Rating | Why |
|---|---|---|
| 1 Standards & sequence | Strong | Unchanged (1.NBT.4; both ways, landing on a ten, smaller first). |
| 2 Audience | OK | Captions are short and colored. But there are 7 steps per way, and the pair shows 14 captions plus 10 work lines (M7C1-10). Show-its now carry 4 extra buttons (M7C1-09). |
| 3 Learning arc | OK | All 8 Look-here targets teach the missed step and give no answer away. The weak spots are the opening-pass order (M7C1-05) and one part with no pointer (M7C1-11). |
| 4 Getting unstuck | Weak | The Look-here motion is missed (M7C1-02), and the swap is not acted out (M7C1-01). Show me endpoints are correct. |
| 5 Pictures & models | OK | Each step's picture matches its caption, except for the swap (M7C1-01) and the stale Ones first number (M7C1-04). |
| 6 Math accuracy | Strong | Captions, work lines and step ranges are right for every number shape (no new ten, landing on a ten, a new ten with a rest, smaller first, ones = 0). |
| 7 Mastery | Strong | Unchanged. Show me never shows a later step's answer. |
| 8 Device & experience | OK | Two pictures move at once (M7C1-03). Show-its are tall (M7C1-09). The number pad sits correctly at 1280 / 1024 / 820 / 390. |

## 4. All findings (Unit 7)

### Major

**M7C1-01 — Step 1 is not acted out after the first play. Question 5's Look here can show the unswapped 5 + 38 while saying "Keep the bigger number whole: 38."** (Layers 4, 5)
- *Who it hurts:* the guesser who misses Question 5 (4 + 58) twice and taps Look here. It also hurts any student who replays the 5 + 38 tab.
- *Evidence:*
  - `StepListPlayer.tsx:129-132`. Mode is `"before"` when the example has never moved, is not playing and is at step 0. This test comes before the replay check, so a Look here to step 0 (`replay + 1`) on an example that never played draws the still picture from before step 1.
  - Question 5's target is 5 + 38, Fill the ten, step 1 (`fillTenStepOf(..., "keep")` = 0). The opening pass usually ends at 34 + 5, because the student taps in the Check, so 5 + 38 has normally never played.
  - `look-swap-1280.png` shows it: the boxes read "5 + 38", the 5 is on the left, nothing moves, and the step caption says "Keep the bigger number whole: 38.", with "38 + 5" under it.
  - Also, `:132`: going from the last step back to 0 with the same replay key draws mode `"end"`. Start over, "▶️ Play again" (`:242`) and a tab tap (`playTab`, `:433`) all do this. So after its first play, the swap, which is the whole point of 5 + 38 step 1, never moves again. On other tabs step 1 has no motion, so only 5 + 38 is hurt.
- *Fix:*
  1. Draw `"before"` only on first load, when `replayKey` is still its first value. A changed `replayKey` always means `"play"`.
  2. When `playing` turns on at step 0, or the player is sent to step 0 to play (Start over then Play, Play again, a tab tap), act step 0 out. For example, bump a local replay counter in `onPlay` when `k === 0`, and in `playTab`. Keep `"end"` only for Back or a list tap to an earlier step while paused.

**M7C1-02 — A Look here acts its step out during the scroll and the "Look here" line. The read comes after the motion is over.** (Layer 4)
- *Who it hurts:* the first-timer, who looks at the arrow and listens to "Look here. Watch the new ten." The 36 + 4 "A full ten is a new ten." slide takes about 2.3 s. It starts as soon as the button is tapped, while the page is still scrolling and the line is being read.
- *Evidence:*
  - `StepListPlayer.tsx:487-495`. The target gets `replay: cur.replay + 1` right away. That changes `drawKey` (`:134`), so `FillTenPlayer` remounts and plays its `walk` after 250 ms (`BaseTenBlocks.tsx` `WALK_LEAD_MS`).
  - Only the read (`sayKey`) waits `PLAY_AFTER_SCROLL_MS`, plus `whenIdle` for the Look-here line (`:497`, `:199-210`).
  - The builder rule says "A Look-here play starts after the 'Look here' line is read." (`math-lab-builder.md:279`). The old `usePlayer` also played "once after the scroll".
  - The worst cases are Question 3's "How many tens now?" (the slide plus the new stick, about 2.3 s) and Question 5's swap (about 1.5 s). The hop steps (Questions 1, 2c, 3 and 4) are only partly missed.
- *Fix:* in the Look-here handler, set the step and `playing: false`, but draw the end of step i − 1 still (or keep the old replay key). Bump `replay` in the same delayed `patch` as `sayKey`. Better still, in `StepListPlayer` bump the replay inside the `sayKey` effect when `whenIdle` fires, so the motion and the voice start together.

**M7C1-03 — The Explore picture keeps moving while the student works in the Check, so two pictures move at once.** (Layer 8)
- *Who it hurts:* every student on the first visit. The Watch-first gate opens when 34 + 5 ends. The opening pass then starts 36 + 4 right away (`onEnd` → `playTab`). When the student taps the number pad for Question 1, the voice goes quiet but 36 + 4 plays all 6 steps silently, about 30 s or more.
- *Evidence:*
  - `StepListPlayer.tsx:460-470`. A tap outside sets `chain = null` and `quiet`, but the example keeps `playing: true`.
  - `cfu1-show-1280.png` shows it: the Explore picture shows "⏸️ Pause, Step 2 of 4" (still playing) while the Check show-it plays under it.
  - Mr. Lee, answer 5: "it's probably too visually distracting to have two examples moving at the same time."
- *Fix:* in `onTap`, also pause every example and keep its step (`setWalks(w => all playing:false)`). Play, a tab or a Look here starts it again, as now. Do the same in shared code if the MG5 `StepCarousel` has the same behavior (`StepFramePlayer.tsx`, its `onTap`).

### Minor

**M7C1-04 — In Ones first, the Keep box's big number keeps the start number under the new parts: "30 + 13" over "38", "40 + 3" over "38", "50 + 2" over "47".** (Layers 5, 6) **Ask user.**
- *Evidence:*
  - `BaseTenBlocks.tsx:782`: `way === "fill" && (sc.ten || sc.newStick) ? p.tenUp : nums.big`. Only Fill the ten was changed on 2026-12-03 ("so '24 + 6' above it doesn't sit over a stale 24"). Ones first still prints `nums.big`.
  - `cfu3b-show-820.png` shows "50 + 2" over a big "47". That is the end of the "How many tens now?" show-it, and it is held right before "So 47 + 5 = ?". A guesser can type 47.
  - This was there before today, but the step player now pauses on these frames (Pause, Next, Back, the end of a show-it). Before, they flashed by in the moving picture.
- *Fix (options):*
  - (a) In Ones first, once ones hop in (`onesInFrames > ones`), replace the big number with a gray "?" or hide it until `sc.end`.
  - (b) Show the running total, like Fill the ten. But that prints the answer early, so (a) is better.

**M7C1-05 — The opening pass is long, and the first tap in the Check ends it, so the 38 + 5 pair (the main lesson) usually never plays.** (Layer 3) **Ask user** (builder judgment call 2).
- *Evidence:*
  - There are 38 steps in all: 4 + 6 + 7 + 7 + 7 + 7. Each step is the read, plus up to the motion time, plus a 2.5 s hold on Slow (the default in the screenshots). That is about 6 s a step, so about 4 minutes.
  - Watch first opens after 34 + 5 (about 25 s), the "no new ten" case. Question 2 (24 + 9) then asks a Fill-the-ten question with a new ten before the student has seen one. This was true before today too, but each example is now about 3 times longer.
- *Options:*
  - (a) Keep it as built.
  - (b) Open on the 38 + 5 pair, then 36 + 4, 34 + 5, 5 + 38. Watch first then opens after 38 + 5 Fill the ten (about 45 s).
  - (c) Keep the order, but end the pass after 38 + 5 and leave 5 + 38 for its tab.
- I recommend (b): the pair is what Questions 2 and 3 check.

**M7C1-06 — With reduced motion, a one-step show-it or Show me shows the problem's start picture, not the step.** (Layer 5)
- *Evidence:*
  - `StepListPlayer.tsx:328-330`. With reduced motion, `StepListPlay` starts at `slice.length − 1`, not playing.
  - For a one-step slice that is k = 0, so `moved` is false and the mode is `"before"`. `fillTenDraw` then draws `walk {from:0,to:0}`, which is scene 0 of the whole problem.
  - One-step slices are common: Fill "How many more to make 40?", "So 47 + 5 = ?" (Question 3c), Ones-first totals, and keep-whole.
- *Fix:* `StepListPlay` passes something like `noBefore`. `StepListPlayer` then never uses `"before"` when it is set; it uses `"end"` when not playing and the first render is the last step.

**M7C1-07 — Watch first does not open for a student who taps Next through every step.** (Layer 3)
- *Evidence:* `watched()` is called only in `onEnd` (`StepListPlayer.tsx:534`) and on a Look here. Next or a bar tap to the last step pauses, so `onEnd` never fires. "Play again" then restarts at step 1.
- *Fix:* call `watched()` when the first example reaches its last step by any route, for example in `onStep` when `i === steps.length − 1`.

**M7C1-08 — When many cubes hop, the fill step says its result before the picture shows it.** (Layer 5)
- *Evidence:*
  - The Fill-the-ten "fill" step joins the hops and the result in one caption: "5 of the 9 fill the ten. 25 + 5 = 30." (`BaseTenBlocks.tsx`, `hops(..., st("fill", ...))`).
  - For 38 + 5 (2 hops) it lines up. For "Your numbers" 25 + 9 (5 hops, about 5.4 s), "25 + 5 = 30" is spoken at about 3 s, while the 4th cube is still hopping. The same happens for any take of 4 or more.
  - Builder judgment call 5 says "A result is never said before the picture shows it."
- *Fix:* when `take ≥ 4`, split it into two steps: "5 of the 9 fill the ten." (the hops), then "25 + 5 = 30." (the "10!" scene). Or leave the result out of the caption and let the work line carry it.

**M7C1-09 — Check show-its and Practice Show me now carry Start over / Back / Play again / Next, a progress bar and a list. That is a lot for a K–1 Check card, and it pushes the answer box down.** (Layers 2, 8) **Ask user** (builder judgment call 9).
- *Evidence:*
  - In `cfu1-show-1280.png`, the show-it is about 720 px tall and the box and pad start near y ≈ 1890.
  - On an iPad in portrait, a student who has just watched has to scroll to find the box.
  - KCheck's rule is one short question at a time.
- *Options:*
  - (a) Keep the full controls, like MG5.
  - (b) For K–1, `controls={false}` on `FillTenShow`'s `StepListPlay`. Keep the list and add one "▶️ Play again" button.
  - (c) Keep only the list's current and earlier steps, with no buttons.
- I recommend (b).

**M7C1-10 — List length for K–1: 7 steps per way. The 38 + 5 pair ends with 14 captions and 10 work lines on screen.** (Layer 2) **Ask user.**
- *Evidence:*
  - `all-steps-38-5-fill-1280.png` and `all-steps-38-5-ones-1280.png`.
  - Mr. Lee's own note on the MG5 redesign (answer 3): "early levels don't have that many steps in learning concepts".
  - The list is readable and every line is spoken, so this is a judgment, not a defect.
- *Options:*
  - (a) Keep it.
  - (b) Join Ones first steps 5 and 6 ("13 is 10 and 3. 10 of them make a new ten." plus "3 tens and 1 more ten is 4 tens."). But that is a longer sentence.
  - (c) For K–1, show the full list only for the current way. Fold the earlier steps into one line, "Steps 1–4 ✓", that opens on a tap.
- I lean (a) for now and would check it with real students.

**M7C1-11 — Question 2's middle part "9 is 6 and how many more?" still has no Look here.** (Layer 3) **Ask user** (builder judgment call 3).
- *Evidence:*
  - Every split step in 38 + 5 and 5 + 38 shows "3", this part's answer.
  - But 36 + 4, Fill the ten, step 3 ("All 4 go in. 0 are left.", with "4 = 4 + 0" in the picture) teaches the same move: the part that fills the ten, and what is left. That tab shows no 3: its numbers are 36, 4, 40, 0, 30 + 10.
- *Fix:* add `LOOK.split = { target: "u7-split", say: "Look here. Break it apart." }` → 36 + 4, fill, role `"split"`. Otherwise keep it as is: the show-it still comes on the 3rd miss.

### Polish

**M7C1-12 — Question 3b's Look here goes to 36 + 4 Fill the ten (builder judgment call 4).** I agree, since it avoids a "5" on screen. One more option for Mr. Lee: 38 + 5, Ones first, step 6, "3 tens and 1 more ten is 4 tens." That step matches Question 3's Ones-first wording ("How many tens now?") more closely. The only "5" there is the added number in "38 + 5", not a count of tens. **Ask user** (low stakes).

**M7C1-13 — "Your numbers" with a start ending in 0 (for example 20 + 5) says "5 ones." in two captions in a row.** Step 2 is "5 ones." and step 3 is "5 ones. No new ten this time." (`BaseTenBlocks.tsx`, the `together` / `allSay` lines when `ones === 0`). *Fix:* make step 2 "Put in 5 ones." or "Put the ones in the frame."

**M7C1-14 — Pause does not stop a step in the middle of its motion, and Play re-reads the step and waits for its motion again.** `FillTenPlayer`'s `walk` runs on its own after mount, and the pacing effect (`StepListPlayer.tsx:142-195`) restarts with a full `animMs` and a new read. A student who taps Pause mid-hop sees the cubes keep landing. *Fix (optional):* note it in the shared file's comment, or pass `playing` into `walk` to freeze `useSteps`.

**M7C1-15 — The Look-here arrow covers the note's speaker button and the start of the one-line note** (`look-newten-1280.png`, `look-fillrest-1280.png`). This is the shared style (builder judgment call 12). *Fix (shared, later):* move the arrow to `left: 40%` for `[data-anim-carousel]` spots.

## 5. Check the builder's claims

**Look-here table, checked step by step**

| Check part | Target step | Teaches it? | Answer shown on that tab? |
|---|---|---|---|
| 1. 52 + 4 (56) | 34 + 5, Ones first, step 2, "Put the ones together." | Yes | No |
| 2. 24 needs ? to make 30 (6) | 38 + 5, Fill, step 2 (gap marks) | Yes | No |
| 2b. 9 is 6 and ? (3) | none | — | (M7C1-11) |
| 2c. 24 + 9 (33) | 38 + 5, Fill, step 6, "Then add the rest: 3." | Yes | No (33 never shown) |
| 3. 7 ones and 5 ones (12) | 38 + 5, Ones, step 2, "8 needs 2 more to make 10." | Yes | No |
| 3b. how many tens (5) | 36 + 4, Fill, step 5, "A full ten is a new ten." | Yes (4 sticks) | No |
| 3c. 47 + 5 (52) | 38 + 5, Ones, step 7 | Yes | No |
| 4. 53 + 7 (60) | 36 + 4, Fill, step 4, "The 4 fill the ten." | Yes | No (shows 40) |
| 5. 4 + 58 (62) | 5 + 38, Fill, step 1 | Yes, if acted out | No, but the swap is missing (M7C1-01) |

The `fillTenStepOf` indices match the table: together 1, gap 1, rest 5, make10 1, end 6, newTen 4, fill 3, keep 0.

**Show-it and Show me endpoints** (`fillTenStepRange`, checked by hand for every milestone pair)
- Each one plays only its own steps:
  - Fill "how many more" → the gap step.
  - "And how many more" → the split and fill steps.
  - Fill total → the new ten, the rest and the end.
  - Ones "how many ones" → make 10, more, all the ones.
  - Ones "how many tens" → the slide and the tens.
  - Ones total → the end.
  - Smaller-first keep-whole → the swap and keep step.
- No work line shows a later step's answer. The closest is "= 30 + 3" in Question 2b's show-it, which is that step's own result.
- `showMeHoldMs` comes from the same range, so "Got it" waits for it.

**The two ways still teach as before**
- Same scenes, same colors, same one equation. Captions are colored to match the cubes: kept green, added orange, rest violet. In the lab I could check this only in the screenshots taken inside the lab. The all-steps PNGs are plain because their harness had no lab stylesheet.
- In the pair, both lists stay on screen after the pass, so the two ways are easier to compare than before.
- Pick a way, the Practice buckets and steps, and the Tests are unchanged.

**No change leaked into other MG2 units or labs**
- `git diff` touches only Unit 7's unit file, `BaseTenBlocks.tsx` (an added `step` field, a `walk` prop, new exports; the old `run` modes are unchanged, so the Unit and Module Test pictures are unchanged), `diagrams/index.ts`, the new `StepListPlayer.tsx`, and an export block at the end of `StepFramePlayer.tsx`.
- `StepListPlayer` and `FillTenShow` are used only by Unit 7.
- *Note for the caller:* the other uncommitted changes in `StepFramePlayer.tsx` (`showLine`, and a new `onEnd` opening-pass chain in `StepCarousel` that also plays extra tabs and switches views) belong to the MG5 Place Value agent. They change how MG5 Extending's opening pass behaves too. The MG5 reviewers should check that, not this round.

## 6. Persona highlights

- **First-timer, Question 5 (4 + 58), 2nd miss.** Taps Look here. The page scrolls to 5 + 38, which has never played. It shows "5 + 38", with the 5 first and nothing moving, while the voice says "Keep the bigger number whole: 38." The student sees no swap and hears a number that the picture puts second. (M7C1-01)
- **Guesser, Question 3b, 2nd miss.** Taps Look here. The new ten slides into a stick while the page is still scrolling and "Look here. Watch the new ten." is being read. By the time "A full ten is a new ten." is spoken, the picture is still. The guesser does not press Back. (M7C1-02) After the 3rd miss the show-it ends on "50 + 2" over a big "47", and the next question is "So 47 + 5 = ?". (M7C1-04)
- **Behind 2nd grader, first visit.** Watches 34 + 5. The Check unlocks and they start Question 1 while 36 + 4 plays silently above them (M7C1-03). They never see 38 + 5 play before Question 2 asks about filling a ten with a new ten (M7C1-05). They do recover through Look here.

## 7. What's working well

- Approach (b) was the right call. It keeps the reviewed picture exactly as it was, and the picture can now be told "play step i".
- The captions are short. Each one names one move, and their numbers are colored like the cubes. "Put the ones together." avoids saying the same words twice in a row.
- The work line sits under its own caption, so the number sentence is built in the same order as the picture. The picture's own number sentence is hidden, so there is still only one equation.
- Every Look here lands on a teaching step, and none gives the answer away. The three new targets (2c, 3b, 3c) are real improvements over "same as the first part".
- Show-its and Show me stop at their step.
- The number pad placement holds at all four widths (`practice-showme-*.png`).

## 8. Rule gaps (proposed sentences for `math-lab-builder.md`; scope: all labs with step players; source: MG2 Unit 7 step round 1)

- "A step player acts a step out whenever it arrives at that step to play it (Play from step 1, Start over, Play again, a tab, a Look here), not only on the first play. The still 'before' picture is only for first load." (M7C1-01)
- "A Look here into a step player starts that step's motion together with its spoken step, after the 'Look here' line, never during the scroll." (M7C1-02)
- "One picture moves at a time across the page: a tap in the Check pauses the Explore step player (it keeps its step), and a show-it never plays while an Explore picture moves." (M7C1-03)
- "A box's big number never sits under parts that no longer add up to it (Fill the ten's 2026-12-03 rule applies to every way)." (M7C1-04)

## 9. What I could not check

- Real speech timing on an iPad (Slow / Normal), and whether the voice and the hops line up in practice.
- I did not run the app in a browser this round. Player behavior comes from the code, and the pictures come from the builder's screenshots.
- Real K–1 students using a 7-step list.
