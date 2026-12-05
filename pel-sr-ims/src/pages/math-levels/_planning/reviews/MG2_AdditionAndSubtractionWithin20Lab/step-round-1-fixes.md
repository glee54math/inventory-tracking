# MG2 Unit 7 "Adding Ones to a Number": step round 1 fixes (2026-12-04)

Fixer (Stage 5), applying items 1–15 under "Fix" in `step-round-1-merged.md`. Nothing committed.

## 1. Summary

**15 of 15 fixed.** One small extra fix (a tab tap in the first 0.6 s was overridden by the opening play), listed under item 3. Nothing marked Needs decision. The "Not fixed: for Mr. Lee" items (M7C1-04, -05, -09/-10/-11, M7E1-08) were left alone.

**The player rule now** (`shared/anim/StepListPlayer.tsx`, the comment at the top of the file). It is the same for every step, step 1 included:
- **A step that is played acts itself out from its start.** This covers Play, Play again, Start over then Play, a tab tap, the pace moving on, and Next (one step on).
- **A jump while paused shows the step's end, still**, so the picture matches the caption in the list. This covers Back, Start over, and a tap on a bar or a list item.
- **A Look here first holds the step's start, still,** through the scroll and the "Look here" line. Then the step acts itself out as it is read.
- **The still picture before step 1 shows only on first load,** before anything has played.

## 2. Items

| # | ID | Status | What changed | Where |
|---|---|---|---|---|
| 1 | M7C1-01 | Fixed | The draw mode now comes from what changed: a Look here, a play starting, or the step moving (one step on, or while playing → play; any other jump → end). The test that drew "before" on any step 0 and the replay-key test are gone. A new mode `"start"` (`DrawMode` is now `"play" \| "end" \| "start"`) replaces `"before"` and works for any step: it draws the end of step i − 1. On 5 + 38, Start over then Play, Play again, a tab tap and a Look here all act out the swap again. The `replayKey` prop is removed; it is replaced by `cued` / `onCued`. | `StepListPlayer.tsx:32-41` (rule), `:97-103` (props), `:146-170` (mode), `BaseTenBlocks.tsx:1189-1190` (`fillTenDraw` "start") |
| 2 | M7C1-02 | Fixed | A Look here now sets `cued: true` and pauses, with no replay. The picture holds the step's start. When the delayed `sayKey` fires and `whenIdle` reports that the "Look here" line is done, the player bumps a local key: the step acts itself out and its read starts at the same moment. Then `onCued` clears the flag. This also works with the sound off, when the motion starts after the scroll wait. | `StepListPlayer.tsx:229-252` (say effect), `:534-549` (Look here handler), `:563-564` |
| 3 | M7C1-03 | Fixed | A tap outside the carousel now pauses every playing picture and keeps its step (it used to only quiet the voice and stop the chain). The step that is moving finishes its motion. No next step, picture or tab starts. **Choice:** I paused instead of "finish the current example silently". The merged list allows either. Pausing is the only way to keep one picture moving while a Check show-it plays. **Extra:** a tab tap (or a "Your numbers" change) in the first 0.6 s was overridden by the first-visit play of 34 + 5 (a `touched` ref now blocks that). I found this while taking screenshots. `StepCarousel` (MG5) has the same tap behavior, but it is not changed: `StepFramePlayer.tsx` may only gain exports. | `StepListPlayer.tsx:503-523`, `:453-455`, `:472`, `:484` |
| 4 | M7E1-01 | Fixed | `LOOK.fill`: "Look here. See the empty boxes." | `AddingTwoDigitOneDigit.tsx:65` |
| 5 | M7E1-02 | Fixed | `LOOK.fillRest`: "Look here. Watch the rest go in." | `AddingTwoDigitOneDigit.tsx:66` |
| 6 | M7E1-03 | Fixed | `LOOK.ones`: "Look here. Watch the ones make 10." | `AddingTwoDigitOneDigit.tsx:67` |
| 7 | M7E1-04 | Fixed | When the ones land on a ten, the split scene now starts the `fill` step, with the caption "The 4 fill the ten. 0 are left." ("The 1 fills the ten. 0 are left." for adding 1). The hops belong to that step. 36 + 4 now has 5 steps. **Indices re-checked** (Look-here targets are found by role): Check 4 → 36 + 4 step 3 (merged); Check 3b → 36 + 4 step 4 "A full ten is a new ten."; the Check 4 show-it (53 + 7) lists the merged step. Every Practice Show me stop pair still has a step range: 0 missing over every number pair, both ways, smaller first too. | `BaseTenBlocks.tsx:515-519`, `capTones` `fill` `:1134-1135`, comments `AddingTwoDigitOneDigit.tsx:43-60` |
| 8 | M7E1-05 | Fixed | "3 more." became "3 more go in." ("1 more goes in.") in the Watch step and its hops. I followed it through to the Check 3 show line "2 more go in." and the Practice Ones-first step 1 Show me, so the words match the step. | `BaseTenBlocks.tsx:549-552`, `AddingTwoDigitOneDigit.tsx:177`, `:562` |
| 9 | M7E1-06 | Fixed | Step 1 of 5 + 38: "5 + 38. Keep the bigger number whole: 38." (Ones first: "5 + 38. Start with the bigger number: 38."). The 5 is orange and the 38 green, like the boxes. The step still holds the swap: the boxes trade places as it is read. | `BaseTenBlocks.tsx:496-499`, `capTones` `keep` `:1127-1129` |
| 10 | M7E1-07 | Fixed | A whole ten first (30 + 5): step 2 is now "The 5 go in." ("The 1 goes in."). Step 3 "5 ones. No new ten this time." is unchanged. | `BaseTenBlocks.tsx:566-569` |
| 11 | M7E1-09 / -10 / -11 | Fixed | `LOOK.swap` is now "Look here. Find the bigger number." `LOOK.onesEnd` is now "Look here. Count the tens, then the ones." The Ones-first slide step is now "13 is 10 and 3. The 10 make a new ten." (the Check's words). When the ones land on a ten it says "10 ones make a new ten." (was "10 of them …"). | `AddingTwoDigitOneDigit.tsx:68`, `:72`; `BaseTenBlocks.tsx:555-556` |
| 12 | M7E1-12 | Fixed | The vocabulary list is updated: merged 36 + 4 step, "3 more go in.", "The 10 make a new ten.", "Put the ones together." and "The 5 go in.", the 4+ hop split, the 5 + 38 step 1, the player buttons row (it replaces ▶️ Play / ⏹️ Stop), and all 8 Look-here lines with their target steps. The "Explore numbers line" mentions that were removed are gone. | `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md` Unit 7 rows |
| 13a | M7C1-06 | Fixed | `StepListPlay` passes `before={false}`. With reduced motion, a one-step show-it or Show me now shows that step's end, not the problem's start. | `StepListPlayer.tsx:380-382`; screenshot `sr1-reduced-motion-one-step-show.png` |
| 13b | M7C1-07 | Fixed | Reaching the last step with a button or a tap (Next, a bar, a list item) now counts as watched. The pace reaching it still counts at `onEnd`. | `StepListPlayer.tsx:574-575` |
| 13c | M7C1-08 | Fixed | When 4 or more cubes fill the ten and some are left, the result becomes its own step after the hops, with the new role `filled`: "5 of the 9 fill the ten." then "25 + 5 = 30." (that line is "= 30 + 4"). 2 or 3 cubes keep the one step "2 of the 5 fill the ten. 38 + 2 = 40.", because the result is spoken after the last cube lands. **Choice:** I split the step, as the curriculum checker suggested, rather than delaying the read. A late read would leave about 4 s of silent hops. This affects "Your numbers" and Check 2's 24 + 9 show-its. The 2b show-it now lists "9 is 6 and 3. \| 6 of the 9 fill the ten. \| 24 + 6 = 30.", which matches its "Watch" line. The Explore problems and the Look-here targets are unchanged. | `BaseTenBlocks.tsx:520-527`, `StepRole` `:439`, `capTones` `filled` `:1136` |
| 14 | lint | Fixed | Removed the unused `useSteps` import. | `diagrams/StoryAnimations.tsx:5` |
| 15 | color | Confirmed, no fix needed | With the lab's root classes (`as20-lab lab-base lab-early`), the caption numbers match the picture: kept green, added orange, rest violet. The black numbers in round 0 came from a harness without `.as20-lab`, so `--qa-text` etc. were not set. | `sr1-all-steps-38-5-colors-1280.png` |

## 3. Changed files

- `src/pages/math-levels/shared/anim/StepListPlayer.tsx`: shared, but used only by MG2 Unit 7. The API changed: `replayKey` was removed and `cued`, `onCued` and `before` were added. `DrawMode` `"before"` is now `"start"`.
- `src/pages/math-levels/MG2/AdditionAndSubtractionWithin20Lab/diagrams/BaseTenBlocks.tsx`: Unit 7 scenes, captions and `fillTenDraw`. The old `run` modes, which the Unit Test start picture uses, are unchanged except for the scene `say` words in item 8 and item 10. Tests show only the `start` scene, quiet.
- `src/pages/math-levels/MG2/AdditionAndSubtractionWithin20Lab/units/AddingTwoDigitOneDigit.tsx`
- `src/pages/math-levels/MG2/AdditionAndSubtractionWithin20Lab/diagrams/StoryAnimations.tsx`: import only.
- `src/pages/math-levels/_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md`
- `src/pages/admin-glossary/glossaryData.ts`: one sentence added to "Step-by-step player" levels, describing MG2 Unit 7's play / jump / Look here / tap rules. Other uncommitted edits in this file are not mine.
- **Not touched:** `StepFramePlayer.tsx`, `ExploreCarousel.tsx`, other units and labs.

## 4. New or changed student text

Explore Watch steps (`BaseTenBlocks.tsx`, spoken and listed):
- "5 + 38. Keep the bigger number whole: 38." / "5 + 38. Start with the bigger number: 38." (`:498`)
- "The 4 fill the ten. 0 are left." / "The 1 fills the ten. 0 are left." (`:518`)
- "5 of the 9 fill the ten." then "25 + 5 = 30." (4 or more cubes fill; `:524`, `:527`)
- "3 more go in." / "1 more goes in." (`:550`)
- "13 is 10 and 3. The 10 make a new ten." / "10 ones make a new ten." (`:556`)
- "The 5 go in." / "The 1 goes in." (a whole ten first; `:568`)

Check (`AddingTwoDigitOneDigit.tsx`):
- Look-here lines: "Look here. See the empty boxes." (`:65`), "Look here. Watch the rest go in." (`:66`), "Look here. Watch the ones make 10." (`:67`), "Look here. Count the tens, then the ones." (`:68`), "Look here. Find the bigger number." (`:72`)
- Check 3 show line: "Watch: 7 needs 3 more to make 10. 2 more go in. 12 ones." (`:177`)

Practice: the Ones-first step 1 Show me is now "8 needs 2 more to make 10. 3 more go in. 13 ones." ("1 more goes in.") (`:562`).

What each Look here sounds like with its step:
- Check 1: "Look here. Watch the ones." / "Put the ones together."
- Check 2: "… See the empty boxes." / "38 needs 2 more to make 40."
- Check 2c: "… Watch the rest go in." / "Then add the rest: 3."
- Check 3: "… Watch the ones make 10." / "8 needs 2 more to make 10."
- Check 3b: "… Watch the new ten." / "A full ten is a new ten."
- Check 3c: "… Count the tens, then the ones." / "4 tens is 40. 40 and 3 is 43."
- Check 4: "… Watch the ten fill." / "The 4 fill the ten. 0 are left."
- Check 5: "… Find the bigger number." / "5 + 38. Keep the bigger number whole: 38."

## 5. Verification

- `npx tsc --noEmit -p tsconfig.app.json`: **pass**.
- `npx eslint` on the 5 changed code files: **0 errors** (only the usual fast-refresh warnings).
- `npx vite build`: **pass** (only the usual chunk-size and dynamic-import warnings).
- Test/unit import check: `AddingTwoDigitOneDigitTest.tsx` is unchanged. It imports only `FillTenPlayer` (start picture, quiet) and nothing color-matched.
- Brute force (scratch, bundled with esbuild):
  - Coverage: every `big` 10–89 × `add` 1–9 (total ≤ 99) × smaller first or not × both ways (about 2,600 lists).
  - Captions: no two steps in a row say the same thing, and none is over 12 words.
  - Results: no caption says the total before the last step. The landing-on-a-ten "make 40" gap step is allowed, as before.
  - Grammar: singular and plural forms are right ("1 more goes in.", "The 1 fills the ten. 0 are left.").
  - Ranges: every Show me and show-it stop pair has a valid step range.
  - Look-here targets and the 9 Check show-it step lists were printed and match section 4 and items 7 and 13c.
- `node scripts/english-check.cjs --grade 1` on both unit and diagram files: 127 strings, 0 over the limit, 8 flags. All 8 are the user-approved *whole*.
- Browser (headless Edge, a throwaway harness with the lab's root classes, `TtsProvider`, `EarlyLearnerProvider` and `ExploreArea`; sound off). The harness was deleted. Screenshots are in `step-screenshots/`:
  - `sr1-look-swap-during-scroll-1280.png`: Look here into the unplayed 5 + 38 tab, 0.5 s in. The picture holds the unswapped start ("5" first), still.
  - `sr1-look-swap-after-read-1280.png`: the same Look here 3.5 s in. The swap has been acted out: Keep 38 on the left.
  - `sr1-swap-startover-paused-1280.png`: after a play and Next, Start over while paused shows step 1's end (swapped). This matches "38 + 5" under the caption.
  - `sr1-swap-startover-play-a-1280.png` / `-b-`: Play from there starts at the unswapped start, then the boxes swap again (C1-01).
  - `sr1-tap-pauses-explore-1280.png`: a tap outside at 4 s. At 20 s the picture is still paused on step 1, with ▶️ Play showing (C1-03).
  - `sr1-look-newten-holds-start-1280.png`: Look here to 36 + 4 "A full ten is a new ten.", 0.6 s in. It shows the end of step 3 (full frame, "10!"), and nothing slides during the scroll (C1-02).
  - `sr1-look-land-36-4-merged-1280.png`: 36 + 4 has 5 steps. Step 3 is "The 4 fill the ten. 0 are left." (E1-04).
  - `sr1-reduced-motion-one-step-show.png`: reduced motion, the one-step "So 47 + 5" show-it shows its end (C1-06).
  - `sr1-24-9-show-split-result.png`: reduced motion, the Check 2b show-it with "6 of the 9 fill the ten." then "24 + 6 = 30." (C1-08).
  - `sr1-all-steps-38-5-colors-1280.png`: the whole 38 + 5 pair with colored caption numbers (item 15) and "3 more go in." / "The 10 make a new ten."
  - `sr1-look-swap-820.png`, `sr1-own-25-9-820.png`: iPad width. "Your numbers" 25 + 9 shows the 8-step Fill-the-ten list.
- **Not run:**
  - The help-ladder walk in Practice. Practice logic did not change, only one Show me sentence.
  - Real speech, so the voice timing with the motion (item 2) was checked with the sound off only. With sound on, the motion starts when `whenIdle` fires, which is the same moment the read starts.
  - The Watch-first gate via Next to the last step was checked in code only.

## 6. Noticed, not fixed

- **A stray tap during the first example now pauses it.** The tap pause (item 3) also applies on the first visit, before Watch first opens. If a student taps outside the carousel during 34 + 5, the picture pauses and the Check stays locked until they press Play (or tap a tab, or Next to the end). Before this round the picture finished silently and opened the gate. Watch-first's own button is excluded (`data-keep-anim-voice`), so this only happens on a tap somewhere else.
- **A paused jump and Play redo the step.** Pressing Play after Pause starts the current step over from its start, with its read (M7C1-14 is now consistent rather than half-moved). A Pause in the middle of a step still lets that step's motion finish.
- **MG5 `StepCarousel` has the same tap behavior** (it quiets the voice and stops the chain, but the picture keeps playing). It was not changed because `StepFramePlayer.tsx` may only gain exports. It is also open to the same tab-tap-in-the-first-0.6 s race.
- **The Ones-first Keep box shows a stale big number.** In `sr1-own-25-9-820.png` the Ones-first picture shows "25" under the hopped ones (M7C1-04, left for Mr. Lee).
