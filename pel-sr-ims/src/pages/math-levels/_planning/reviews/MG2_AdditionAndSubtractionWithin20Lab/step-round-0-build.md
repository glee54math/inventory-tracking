# MG2 Unit 7 "Adding Ones to a Number": Watch step by step (build, 2026-12-04)

Built by Claude while Mr. Lee was away. Not committed. Not yet reviewed by the checkers.

**What changed for students.** Unit 7's Explore "Watch" pictures now use the step-by-step design
Mr. Lee approved for MG5 Extending on 2026-12-04:

- Every step stays on screen in a numbered list under the picture. The current step has an outline.
  Each step has a short caption. The number-sentence line that step adds ("= 38 + 2 + 3") sits
  under its caption. Nothing is replaced or erased.
- The pace follows the voice. The next step starts after the step is read aloud **and** the
  picture has finished acting it out (the cubes hop about 1 s each), then a hold of 2.5 s on Slow,
  1.5 s on Normal, or 1 s on Fast. With the sound off, it waits for a reading-time estimate.
- Buttons: Start over, Back, Play / Pause (Pause keeps the step), Next, plus a bar for each step.
  Tapping a step jumps to it and reads it.
- Only one picture plays at a time. On the first visit, each problem tab plays once, in order
  (34 + 5, 36 + 4, 38 + 5 left then right, 5 + 38 left then right). A tap anywhere else
  stops the pass after the picture that is playing. Tapping a tab plays that tab, left then right.
- A Check "Look here" opens the right tab. It jumps to the step that teaches the missed step and
  pauses there, with the earlier steps still listed. The picture acts that step out once, and the
  step is read.
- Check "show it" pictures and Practice "Show me" play only their own steps, in the same player
  (no voice of their own; the Check still reads its "Watch: …" line).

The teaching is the same: the same pictures, numbers, the two ways (Fill the ten / Ones first),
"Pick a way", Practice buckets and steps, Check questions and Tests. Practice step counts and
buckets did not change.

## Files

| File | Change |
|---|---|
| `src/pages/math-levels/shared/anim/StepListPlayer.tsx` | **New shared file.** `StepListPlayer` (a step list and buttons around any picture that can draw "step i"), `StepListPlay` (one picture on its own: a show-it or Show me), `StepListCarousel` (tabs, each with one picture or a side-by-side pair; one plays at a time; Look here jumps to a step), `listShowMs` (Show me timing). |
| `src/pages/math-levels/shared/anim/StepFramePlayer.tsx` | **Exports only**, added at the end: its pacing, voice and list-look helpers (`HOLD_MS`, `estimateMs`, `nodeText`, `whenIdle`, `readStep`, `listStyle`, `itemStyle`, `badgeStyle`). Nothing that was already there changed. (The other uncommitted changes in this file, `showLine`, are the MG5 Place Value agent's.) |
| `MG2/AdditionAndSubtractionWithin20Lab/diagrams/BaseTenBlocks.tsx` | The Unit 7 picture (`FillTenPlayer`): each scene can start a Watch step (`step: { role, cap }`); a new `walk` prop plays one step's scenes from the end of the step before, with no caption or number sentence of its own. New: `fillTenSteps` (captions in the picture's colors, number-sentence lines, timing), `fillTenStepOf`, `fillTenDraw`, `fillTenStepRange`, `FillTenShow` (show-it / Show me in the step player), `fillTenShowMs`. The old play modes are unchanged (the Check "ask"/"done" pictures, the Unit Test and Module Test pictures still use them). |
| `MG2/AdditionAndSubtractionWithin20Lab/diagrams/index.ts` | Exports the new helpers. |
| `MG2/AdditionAndSubtractionWithin20Lab/units/AddingTwoDigitOneDigit.tsx` | Explore rebuilt on `StepListCarousel`. Check show-its use `FillTenShow`. Check steps 2c, 3b and 3c get their own Look-here targets. Practice Show me uses `FillTenShow`; its "Got it" wait (`showMeHoldMs`) now comes from `fillTenShowMs`. |
| `_planning/reviews/LAB_STATUS.md` | A note in the MG2 row. |

## Which approach and why: (b), a new step list around any picture

Unit 7's picture is not a list of shared frames. It is its own SVG drawing. Cubes hop into the
ten-frame in an arc, the full frame slides into a new stick, the two role boxes glide when they
swap, and "10!" pops. To use (a), I would have had to redraw all of that as shared `Frame` /
`Piece` lists. That is a new picture, with a real risk of changing what students see and
breaking rules that were already reviewed (ten-frame, colors that stay with their cubes, one
object transforms).

(b) keeps the reviewed picture exactly as it is. The only change is that the picture can now be
told "play step i". The new shared file reuses `StepFramePlayer`'s pacing and voice code through
added exports. `StepFramePlayer`, `StepCarousel` and `ExploreCarousel` keep their behavior and
props, so MG5 Extending, MG5 Place Value (being changed at the same time) and every other lab are
untouched. This is the "step list around any player" from section 4A of the all-labs assessment.
MG2 Units 2 and 4 (marked MAYBE there) could use the same file later.

The trade-off: about 60 lines of buttons and list markup are copied from `StepFramePlayer`,
because I was not allowed to change that file's behavior. A later clean-up could make
`StepFramePlayer` a thin wrapper around `StepListPlayer`.

## The Watch steps (exact captions; the line under a caption is its number-sentence line)

Numbers in captions are colored like the picture: the kept number green, the number added (and
the part that fills the ten) orange, the rest violet.

**34 + 5** (no new ten; one picture, "Ones first". Its note: "No ten to fill. Both ways are the same here: add the ones.")
1. Add the ones first: 4 and 5. — `34 + 5` / `= 30 + 4 + 5`
2. Put the ones together.
3. 4 and 5 make 9 ones. No new ten this time. — `= 30 + 9`
4. 3 tens is 30. 30 and 9 is 39. — `= 39`

**36 + 4** (lands on 40; one picture, "Fill the ten". Its note: "The ones fill the ten. Both ways are the same here.")
1. Keep 36 whole. — `36 + 4`
2. 36 needs 4 more to make 40.
3. All 4 go in. 0 are left.
4. The 4 fill the ten.
5. A full ten is a new ten. — `= 30 + 10`
6. 4 tens and 0 ones is 40. — `= 40`

**38 + 5, Fill the ten** (left)
1. Keep 38 whole. — `38 + 5`
2. 38 needs 2 more to make 40.
3. 5 is 2 and 3. — `= 38 + 2 + 3`
4. 2 of the 5 fill the ten. 38 + 2 = 40. — `= 40 + 3`
5. A full ten is a new ten.
6. Then add the rest: 3.
7. 40 + 3 = 43. — `= 43`

**38 + 5, Ones first** (right)
1. Add the ones first: 8 and 5. — `38 + 5` / `= 30 + 8 + 5`
2. 8 needs 2 more to make 10.
3. 3 more.
4. 8 + 5 = 13 ones. — `= 30 + 13`
5. 13 is 10 and 3. 10 of them make a new ten. — `= 30 + 10 + 3`
6. 3 tens and 1 more ten is 4 tens. — `= 40 + 3`
7. 4 tens is 40. 40 and 3 is 43. — `= 43`

**5 + 38** (both ways; the boxes swap during step 1)
- Fill the ten: 1. Keep the bigger number whole: 38. — `38 + 5`; steps 2–7 as 38 + 5 Fill the ten.
- Ones first: 1. Start with the bigger number: 38. — `38 + 5` / `= 30 + 8 + 5`; steps 2–7 as 38 + 5 Ones first.

**Your numbers** (default 25 + 9) builds its steps the same way from the student's numbers.

## Each Check step → where its "Look here" goes

| Check step | Look here line | Watch tab, way, step |
|---|---|---|
| 1. 52 + 4 = ? | "Look here. Watch the ones." | 34 + 5, Ones first, step 2 "Put the ones together." |
| 2. 24 + 9. How many more does 24 need to make 30? | "Look here. Watch the ten fill." | 38 + 5, Fill the ten, step 2 "38 needs 2 more to make 40." |
| 2, then: 9 is 6 and how many more? | none (as before) | — see judgment call 3 |
| 2, then: So 24 + 9 = ? | "Look here. Then add the rest." (**new target**, was the same as question 2) | 38 + 5, Fill the ten, step 6 "Then add the rest: 3." |
| 3. 47 + 5. 7 ones and 5 ones. How many ones? | "Look here. Add the ones first." | 38 + 5, Ones first, step 2 "8 needs 2 more to make 10." |
| 3, then: 12 is 10 and 2 … How many tens now? | "Look here. Watch the new ten." (**new**; had no Look here) | 36 + 4, Fill the ten, step 5 "A full ten is a new ten." |
| 3, then: So 47 + 5 = ? | "Look here. Tens, then ones." (**new target**, was the same as question 3) | 38 + 5, Ones first, step 7 "4 tens is 40. 40 and 3 is 43." |
| 4. 53 + 7 = ? | "Look here. Watch the ten fill." | 36 + 4, Fill the ten, step 4 "The 4 fill the ten." |
| 5. 4 + 58 = ? | "Look here. Start with the bigger number." | 5 + 38, Fill the ten, step 1 "Keep the bigger number whole: 38." |

I checked that no Look-here tab shows that step's answer as a number on its own (the unit's
existing rule): 56, 6, 33, 12, 5, 52, 60 and 62 do not appear in the tab each one opens.

## Judgment calls for Mr. Lee (with screenshots)

Screenshots are in `step-screenshots/` next to this file. They were taken with the sound off,
so the pace was the reading-time estimate.

1. **Approach (b), a new shared file** (see above). `all-steps-38-5-fill-1280.png` and
   `all-steps-38-5-ones-1280.png` show the full lists for 38 + 5.
2. **The opening pass plays every problem tab once** (34 + 5 → 36 + 4 → 38 + 5 left, right →
   5 + 38 left, right), then stops. That keeps the old unit's "play each problem" order. MG5's
   pair stops after its one pair. A full pass is about 3 minutes, but any tap elsewhere (the
   student starts the Check) stops it after the picture that is playing. The other choice is to
   play only the first tab. `explore-open-1280.png` shows the start (34 + 5, step 1 playing).
3. **No Look here on "9 is 6 and how many more?" (answer 3).** The only Watch steps that break a
   number apart are on 38 + 5 and 5 + 38, which show "5 is 2 and 3". A student could copy the 3.
   This step had no Look here before either. It still shows it on the 2nd miss.
4. **New Look here on "How many tens now?" (answer 5) goes to 36 + 4, not 38 + 5.** 38 + 5 shows
   "5" on screen. 36 + 4's "A full ten is a new ten." shows a new stick joining the tens.
   `look-newten-1280.png`.
5. **Short K–1 steps.** Some scenes are joined into one step so the list stays short: the hops
   and "10!" go with "8 needs 2 more to make 10"; the hops and "38 + 2 = 40" go with "2 of the 5
   fill the ten". The swap of 5 + 38 is part of step 1 (`look-swap-1280.png`). A result is never
   said before the picture shows it: "3 more." and "8 + 5 = 13 ones." are separate steps. Two
   short captions were left out of the list: "10!" and "40!" (the picture still shows them).
6. **One caption is new:** for no new ten, Ones first step 2 says "Put the ones together." (the
   unit's Practice hint words). Before, the voice said "4 ones and 5 ones." right after "Add the
   ones first: 4 and 5.", and the rules say two captions in a row never say the same words.
7. **The number-sentence lines are not read aloud.** Only the caption is read, as before (the old
   number sentence was silent too). This keeps the voice short for 1st grade. MG5 Extending reads
   its work lines. This can be switched on with one prop (`readWork`).
8. **Removed two lines under the pictures:** "8 and 5 make 13 ones. 10 of them make a new ten."
   (under the pair) and "Start with the bigger number: 38." (5 + 38). The step list now says both.
   Each way's one-line summary under its name is kept ("Keep the bigger number whole. Fill its ten
   if you can. Then add the rest." / "Add the ones first. 10 ones make a new ten.").
9. **Check show-its and Practice Show me now include the step list and the buttons**, like MG5
   Extending's. They are taller than before. The number pad still sits beside or under its box
   and never covers the picture at 1280, 1024, 820 and 390: `cfu1-show-1280.png` (Check 1 after 3
   misses, all 4 steps), `cfu3b-show-820.png` (the "How many tens now?" show-it, only its 2
   steps), `practice-showme-1280.png`, `-1024.png`, `-820.png`, `-390.png` (Fill the ten Show me
   for "9 is … and how many more?").
10. **Show-it pace.** A show-it has no voice, so each step stays at least 1.1 s, or until its
    cubes land, then 0.7 s. This keeps the picture changing at least every ~2 s, so the "a right
    answer still plays its show-it" wait (it waits until the picture is still for 2.2 s) does not
    move on to the next question too early.
11. **Narrow screens.** The pair stacks: Fill the ten on top, Ones first under it
    (`look-ones-820.png` side by side, `look-ones-390.png` stacked, `look-ones-1024.png`). At
    390 px the five problem tabs wrap onto two lines, and the chosen tab's pill looks a bit tall.
    That is the shared tab control's own wrapping.
12. **The "Look here" arrow** sits at the top left of the lit example and can cover the start of
    its one-line note (`look-fillrest-1280.png`, `look-newten-1280.png`). That is the shared
    Look-here style, the same in other labs.

## Checks run

- Type check `npx tsc --noEmit -p tsconfig.app.json`: passes.
- `npx eslint` on the changed files: no errors (only the usual fast-refresh warnings). One error
  is in a file I did not touch: `diagrams/StoryAnimations.tsx` imports `useSteps` but does not use it.
- `npx vite build`: passes.
- Screenshots at 1280, 1024, 820 and 390 px. Headless Edge will not make a window narrower than
  about 490 px, so the 390 shots put the page in a 390 px column (the red line is its edge).
- Practice: no step, bucket or step count changed, so the equal-step-count check was not needed.
- The throwaway harness (`mg2u7-harness.html` / `.tsx`) was deleted.

## Not done / not checked

- Not heard with real speech (headless has no voice), not on an iPad, and not with students.
  How speech and hops line up on Slow is not tested.
- The checkers (curriculum + English) have not reviewed this yet.
- MG2 Units 2 and 4 (MAYBE in the assessment) were not changed. They could use `StepListPlayer` next.
- No builder rule was added for "step list around any picture". A possible rule, for Mr. Lee to
  decide (source: MG2 Unit 7, 2026-12-04; scope: all labs with custom moving pictures): "A custom
  picture that needs the step player uses `shared/anim/StepListPlayer.tsx` with a `draw(i)` for its
  own player. Do not redraw it as frames."
