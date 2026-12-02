# MK3 Measurement and Classifying: Explore moving pictures, curriculum review round 2

- **Lab:** MK3 Measurement and Classifying (Kindergarten; K.MD.1, K.MD.2, K.MD.3)
- **Round:** 2 of the Explore-animation review (re-review)
- **Date:** 2026-12-02
- **Grade band assessed:** K–1 (non-readers alone on an iPad, audio-first; captions are spoken, a count says only the newest number)
- **Inputs:** `anim-round-1-merged.md` (Mr. Lee's 3 decisions), `anim-round-1-fixes.md`, my `anim-round-1-curriculum.md`; `git diff` of the 12 changed files.
- **Scope:** every Fix item; the shared `ExploreCarousel` pair change (read line by line with `usePlayer`, `useSteps`, `SpeakSteps`/`StepSay`, `watchFirst`); MK1's 4 pair units (committed at b2475b7); the rods trap, last captions, twin pointers, Unit 1 Look-here counts, Unit 3 sort player.
- **Checks run:** `npx tsc --noEmit -p tsconfig.app.json` from `pel-sr-ims`: passes (exit 0). Everything else is from reading the code; nothing was seen on screen or heard.

## 0. Status of last round's fixes

| ID(s) | Status | Notes |
|---|---|---|
| Decision 3 (pair: both move, voice takes turns) | **Fixed, with new problems** | Both sides autoplay with their own Play / Stop; `turn` passes the voice left → right (right restarts) → nobody; Look here gives one side the voice; Watch first = left's first pass; reduced motion = no autoplay. New: C2-16 (a tap inside one side silences the other side's turn), C2-17 (reduced motion: Play flips before/after forever), C2-20, C2-21 (Polish). |
| C1-02 rods trap | **Fixed** | `RODS = { a: 8, b: 6, offB: 3 }`: Rod B ends at 9, past Rod A's 8; after "Slide them together." Rod A is longer by 2. `RODS_LAST` = 5 = last step. |
| C1-01 last captions | **Fixed (voice); picture still echoes the wrong pick** | "This rod goes past. It is longer." with a ring; "This side goes down." / "It is heavier." See C2-19: the ring and arrow still land on the color the student just tapped wrongly. |
| E1-01 "Slide them together." | Fixed | `MovingPictures.tsx` RodsPlayer step 1. |
| C1-05 Q4 count when Look here opens | **Fixed, with a new problem** | `useLookCount` + `LookCountSay` count the blocks under the snake (6), then "6 blocks. It is long." New: C2-18 (the first number is probably cut off). |
| C1-06 Q3 flat-scale count | **Fixed, with a new problem** | Counts the right pan (4), then "The hammer is as heavy as 4 blocks." Same C2-18. |
| C1-07 twins → feather | Fixed | `twin.look: LOOK.up` on Q1 and Q5 twins; KCheck uses `twin.look` on the twin (`KCheck.tsx:221`). Stale comment: C2-22. |
| C1-10 / E1-05 sort player like the bins | Fixed | Grey box, "Red (5)" once counted, shape icons, ink-outlined numbers, current group outlined. Numbers small: C2-23. |
| C1-11 sort player width | Fixed (unverified on device) | SVG with a viewBox (352 × 166), scales to its column. |
| E1-02, E1-03, E1-04 | Fixed | Key line, scale captions, per-landing `key` on StepSay. |
| C1-12 color example ends on red | **Fixed, but caused a new problem (Major)** | Red 5 are all squares, yellow 3 are circles and a triangle: shape now predicts the group. See C2-15. |
| E1-06, E1-07, E1-08, C1-09 | Fixed | |
| E1-09 vocabulary | Fixed | One row is cut off from its table: C2-22. |
| C1-13 comment | Fixed | The fixer made it literally true by removing the red circle, which is what caused C2-15. |
| C1-14 idle side | No longer applies | Both sides move. |

Totals: 14 Fixed, 5 Fixed with a new problem (one Major), 0 Not fixed.

## 1. Verdict

Ready after fixes. Round 1's two Majors are fixed: the rods now show why you line up, and no Look here says a CFU choice's name. One new Major: Unit 3's "sort by color" example now has every red thing a square and no yellow square. Shape and color give the same groups, so the example can't show that sorting by color ignores shape. It also points the "match the shape" guess toward the wrong answer on CFU Q1 (a yellow square) and its twin (a red triangle). The shared pair change works as Mr. Lee described when nobody taps. Once a student taps inside one picture, though, the other picture loses its turn to talk.

## 2. Top 5 changes

1. **C2-15** Unit 3 color example: mix the shapes across both colors again (put a red circle back, e.g. red = 4 squares + 1 circle; yellow = circle, triangle, circle), so shape doesn't tell you the group.
2. **C2-16** Shared pair: a tap inside either picture of the pair should not silence the other one. After a student replays the left picture, the right picture should still talk on its turn (MK1 too).
3. **C2-19** Unit 2: make the Explore examples' winner the twin's answer color (Rod B / orange longer with Rod A starting later; blocks added to blue). Then the Look-here ring and arrow no longer land on the color the student just tapped wrongly.
4. **C2-18** Unit 1 Look-here counts: don't repeat "Count the blocks" before the 1, so the 1 isn't cut off.
5. **C2-17** Shared pair, reduced motion: a Play should show the after picture once and hold it, not flip before/after every few seconds.

## 3. Scorecard (Explore animation scope, changed parts)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Long and Heavy | Strong (length now counted on Look here) | Strong | Strong | OK (count's first number may be cut, C2-18) | Strong | Strong | OK | OK |
| 2 Which Is Longer? | Strong | Strong | Strong (trap shown) | OK (C2-19 color echo) | Strong | Strong | OK | OK |
| 3 Sort and Count | OK | Strong | **Weak**: color example no longer shows shape being ignored (C2-15) | OK | **Weak**: C2-15 | Strong | OK | OK (SVG scales; numbers small, C2-23) |
| Shared pair (all K pairs) | — | OK | OK | OK (C2-16 after a tap) | Strong | — | — | OK (reduced motion C2-17) |

## 4. All findings

### Unit 3 · Sort and Count

**C2-15 · Major · Layer 5 (pictures) and 3 (arc) · new, caused by the C1-12 / C1-13 fix**
- **Who it hurts:** the first-timer who can't read and the guesser, on CFU Q1 and its twin, and on Look here `u3-color`.
- **What happens:** `BY_COLOR` (`ClassifyingAndCountingByCategory.tsx`, the array after the "Red 5 (all squares)" comment) is red = 5 **squares**, yellow = circle, triangle, circle. Every square goes to red and every non-square to yellow, so a student who sorts by shape gets the same groups. The example can't show the one thing "We sort by color" has to teach: ignore the shape. Round 1 praised the old example for exactly this ("mixed shapes and mixed colors, so the other attribute really competes"). It is worse on the CFU. Q1's item is a **yellow square**; the Watch has put every square in red. Q1's twin is a **red triangle**; the Watch's only triangle went to yellow. So a student matching by shape is led to the wrong answer both times, and the 2nd-miss Look here (`u3-color`) replays the same misleading example.
- **Why it happened:** to keep "no example sorts a Check's item", the fixer removed the red circle (Q5's item). Round 1 (C1-13) said that sorting a CFU item by the OTHER rule is fine and only asked for the comment to change. With yellow squares and red triangles also excluded, red can only be squares.
- **Fix:** let a red circle back in (it is sorted by color here and asked by shape in Q5, which gives nothing away). For example, red = square, circle, square, square, square (5); yellow = circle, triangle, circle (3). Then circles land in both groups. Still "Red has more."; counts stay 5 and 3. Update the comment to "no example sorts a Check's item by the same rule."

**C2-23 · Polish · Layer 8**
- SortPlayer's count numbers are `fontSize={12}` in a 352-unit-wide SVG. In a pair column of about 300 px they draw at about 10 px. Raise them to 15–16, the same as SortedBins' numbers if those are bigger, so the count being taught is easy to see.

### Unit 2 · Which Is Longer? Which Is Heavier?

**C2-19 · Minor · Layer 4 · what's left of C1-01**
- **Who it hurts:** the first-timer who listens and follows colors, on the 2nd miss of Q1, Q3 and Q5.
- **What happens:** a twin's 2nd miss is always a tap on Rod A (green) for Q1 and Q3, or on orange for Q5. The Look here then ends with a ring on Explore's **green** Rod A ("This rod goes past. It is longer."). For Q5, it says "Add 1 **orange** block." and shows the arrow on the **orange** side ("This side goes down." "It is heavier."). The voice no longer says the name, but the color the student just tapped wrongly is still the one ringed as the winner.
- **Fix:** flip which side wins in the two Explore examples so they end on the twins' answer color:
  - Rods: `{ a: 6, b: 8, offA: 3 }` (Rod A, the shorter one, starts later and ends at 9, past B's 8). The trap and the 2 extras stay the same; the ring lands on orange Rod B. `RodsPlayer` already takes `offA`. Recheck `RODS_LAST`.
  - Scale: add the blocks to the blue side (a `side` prop on `ScaleAddPlayer`). The arrow and tilt then point at blue.
  - Bonus: a guesser who copies the Watch up front now misses Q1, Q3 and Q5's first answers (A, A, orange), instead of being primed for them.
  - If Mr. Lee prefers to keep the mockup's sides, leave it; the words are already neutral.

**C2-24 · Polish · Layer 5**
- Before the slide, Rod B sticks out past Rod A by only 1 block (ends at 9 vs 8). It is visible, but 2 blocks (`offB: 4`, or `offA: 4` after C2-19) makes "the one that sticks out is not the longer one" plain at a glance. The SVG widens by one block; check it still fits the pair column.

### Unit 1 · Long and Heavy

**C2-18 · Minor · Layer 4 · Unverified by ear · new, from the C1-05 / C1-06 fix**
- **Who it hurts:** the behind 2nd grader on Q4 ("How many blocks are under the train?") and the first-timer on Q3, at Look here.
- **What happens:** `LookCountSay` shows "Count the blocks." then, 1.2 s later, "Count the blocks: 1". `spokenCaption` turns the second one into **"Count the blocks. 1."** (the "say only what is new" rule only trims after a comma). So the instruction is said twice. `useCountAlong` does not wait for the voice, so "2." starts 1 s later and cuts off its own scope's earlier caption. "Count the blocks. 1." takes about 1.3–1.6 s to say, so the **"1" is probably lost**. A count heard without its 1 is the exact gap this Look here exists to close.
- **Fix:** in `LookCountSay`, show only the numbers once counting starts (`shown > 0 ? list(nums(0, shown)) : "Count the blocks."`), so the voice says "1.", "2.", … Or pass `speak={shown > 0 && shown < total ? `${shown}.` : undefined}` to `StepSay`. Listen once at normal and slow speed.

**C2-22 · Polish · notes**
- `WatchScale`'s comment still says the Q1/Q5 Look here "opens the HEAVY example"; it now opens the feather (C1-07). Update it.
- `_planning/Grade-K/MeasurementAndClassifyingLab/vocabulary.md`: the new "Count the blocks. 1 … 6." row is separated from its table by a blank line, so it won't show as a table row. Remove the blank line.

### Shared `ExploreCarousel` pair (MK3 all 3 units, MK1 all 4 units)

What I traced (`ExploreCarousel.tsx`, `player.tsx`, `timing.ts` `useSteps`, `voice.tsx`):
- **Both move:** `L` and `R` each `usePlayer({ autoplay: autoplay && pair })`; the single `p` doesn't autoplay in a pair. Correct.
- **Speech queue:** `turn` starts at 0. Only `turn === i && me.speak` talks. `useSteps` calls `onFinished` only after the last caption is read (`afterVoice` + `endHold`), and through a ref, so `onSideFinished` sees the current `turn`. At the left's end the turn becomes 1 and `R.bump()` restarts the right. Its first caption mounts with the voice on and the left's voice already finished. At the right's end the turn goes to `null` and both loop quietly. Correct.
- **Right restart:** only `if (R.playing)`. If the student stopped the right, nothing restarts and nobody talks. Acceptable.
- **Look here, either side:** `go(0)`, `setTurn(side)`, that side's `playOnceAfterScroll` (waits for the scroll and the Look-here line), from `lookFrom`. The other side keeps moving quietly. At the end it holds (`keepEnd` = `lookOnce`) and the turn goes to `null`. `moreSpots` are found the same way as before. Correct for MK3 and MK1.
- **Watch first:** `watched()` on any pass of the left, or a Look-here pass of either side. Correct per the decision (see C2-21).
- **Quiet-on-tap:** each side has its own `rootRef` (C2-16).
- **Reduced motion:** no autoplay, both sides show their before picture (C2-17).
- **MK1:** no prop changes needed. All 4 units use `layout="pair"` with two examples, except Unit 1 (`CountingOnAndForward`), which has a 3rd tab "Count by tens" (C2-20). `lookFrom` (Unit 4: 6 / 8; Unit 1: 2) and `moreSpots` (Unit 3: 12 / 7) go through the same lookup and `sideLook.start`. They still behave.

**C2-16 · Minor · Layer 4 / 8 · shared (MK1 and MK3)**
- **Who it hurts:** a curious first-timer who taps the left picture's Stop then Play to hear it again (or taps anywhere on the left picture).
- **What happens:** quiet-on-tap is per side. A tap inside the LEFT side is "outside" the RIGHT's `rootRef`, so `R.setTalk(false)`. The left then talks, and at its end `setTurn(1)` and `R.bump()` run. But `bump` doesn't turn the voice back on, so the right's turn passes in silence (no outline either) and the turn then drops to `null`. The right is never heard again unless the student finds its Stop and then Play. Tapping the right's Stop while the left is talking also silences the left mid-caption. The queue Mr. Lee asked for ("left first, then the right restarts and talks") holds only if nobody touches the pair.
- **Fix:** treat a tap anywhere inside the pair as inside for both sides. For example, wrap the two sides in one element and give `usePlayer` an optional "inside" element (or check `t.closest("[data-anim-pair]")` in the pair's players). Taps on the Check, steppers and the rest of the page still silence both. Recheck MK1 Unit 4 (7 and 5 / 3 and 6) by tapping left Stop → Play and listening for the right.

**C2-17 · Minor · Layer 8 · shared**
- **What happens:** with reduced motion, a side's Play runs `me.play()` (not once). `useSteps` jumps to the after picture, finishes, and `onSideFinished` calls `me.bump()` because `loop` is on. That remounts the picture at its BEFORE picture (`i = -1`) for 0.9 s, then it jumps to the after picture again, about every 4–5 s with no end. That is repeated motion for a student who asked for none, and the comment says "each Play shows that picture's after picture." (The single carousel loops the same way under reduced motion; that part is older.)
- **Fix:** in `toggleSide`, use `me.playOnce()` when `reducedMotion()` (the end then holds through `keepEnd`). Or in `onSideFinished`, stop instead of `bump` when reduced. Do the same for the single carousel's Play while there.

**C2-20 · Polish · shared, MK1 Unit 1 only**
- After the 3rd tab ("Count by tens") is tapped, `L.stop()` and `R.stop()` run. A later Look here into the pair (`u1` count-on or new-ten spot) plays only that side. The other sits still at its before picture with a Play button, unlike "both move." Fix: in the Look-here pair branch, `play()` the other side if it isn't playing (quietly: the turn is already the looked-at side).

**C2-21 · Polish · shared**
- If a student stops the left before its first pass ends, then plays the RIGHT all the way through with the voice (`toggleSide(1)`), the Check stays greyed. `watched()` only fires for the left, or for a Look-here pass. Fix: also call `watched()` when `turn === side` at the end of a pass (a pass heard with the voice), or leave it as Mr. Lee's literal rule.

## 5. Persona walkthroughs

- **First-timer, Unit 3 Q1 (yellow square).** In the Watch she saw five red squares go to Red and nothing square go to Yellow. The yellow square looks like "the red ones", so she taps Red. On the twin (red triangle) she remembers the triangle went to Yellow and taps Yellow. Look here replays the same example, where shape and color still agree. The show-it is the first time she sees color win over shape. (C2-15)
- **Curious first-timer, any pair.** She taps the left picture's Stop, then Play, to hear it again. The left talks, the right restarts, and nothing is said. The outline never moves to the right. (C2-16)
- **Behind 2nd grader, Unit 1 Q4.** Look here: "Count the blocks." … "Count the blocks. 1—" cut by "2." She hears 2 to 6, and "6 blocks. It is long." Better than the still picture in round 1, but the first count is the one she skips. (C2-18)

## 6. What's working well

- The rods now teach line-up: Rod B sticks out first, the slide shows Rod A is longer, and the extras are counted 1, 2. CFU Q3's trap is shown before it is checked.
- No Look-here last caption names a CFU choice; the twins' Look here opens the example that teaches their answer (feather → light).
- Unit 1's two count pointers now count along like the CFU show-it, after the scroll and the Look-here line, and stop when another picture is tapped. The length half of K.MD.1 now has something that moves.
- The sort player now looks like the unit's bins, scales to its column, and speaks every landing.
- The pair logic is small and clear. Voice waits for captions to finish before passing the turn (`afterVoice`), so the hand-off doesn't cut words. Look here plays from `lookFrom` on either side, and MK1 needed no changes.
- Docs (builder rule, glossary, LAB_STATUS) match the new behavior.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. Under **Models, counting and pointers** (source: MK3 anim review round 2, C2-15; scope K–2 sort/classify units): "A sorting example must let the other attribute compete: when sorting by color, at least one shape appears in two groups (and by shape, one color in two groups). Sorting a Check's item by the OTHER rule is fine; avoid only sorting it by the same rule."
2. Same section (source: MK3 anim review round 2, C2-19; scope K–2, two-button picks with twins): "A Look-here example's winner should be the twin's answer color or side, not the first question's, so the ring or arrow after a 2nd miss never lands on the color the student just tapped wrongly."
3. Under the side-by-side examples rule (source: MK3 anim review round 2, C2-16; scope all animated labs): "A tap inside either picture of a pair never silences the other picture's turn; only taps outside the pair do."

## 8. What I could not check

- Nothing was seen on screen or heard: the voice hand-off timing, whether "1" is really cut in C2-18, the pair at iPad widths, and the reduced-motion loop are from the code.
- Whether two moving counts side by side (MK1 Units 3–4, MK3 Unit 3), with only one heard, confuse a counting K student. That is Mr. Lee's chosen design; worth a look with real students.
- Real iPad speech and real students.
