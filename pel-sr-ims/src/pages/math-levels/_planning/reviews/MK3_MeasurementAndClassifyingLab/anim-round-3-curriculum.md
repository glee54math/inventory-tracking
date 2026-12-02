# MK3 Measurement and Classifying: Explore moving pictures, curriculum review round 3 (final)

- **Lab:** MK3 Measurement and Classifying (Kindergarten; K.MD.1, K.MD.2, K.MD.3)
- **Round:** 3 of the Explore-animation review (re-review, final)
- **Date:** 2026-12-02
- **Grade band assessed:** K–1 (non-readers alone on an iPad, audio-first; captions are spoken, a count says only the newest number)
- **Inputs:** `anim-round-2-merged.md` (C2-19 skipped on purpose: Mr. Lee's mockup sides stay), `anim-round-2-fixes.md`, my `anim-round-2-curriculum.md`; `git diff` of the changed files and the untracked `MK3/.../diagrams/MovingPictures.tsx`.
- **Scope:** every Fix item; the shared pair code (`shared/anim/ExploreCarousel.tsx`, `shared/anim/player.tsx`, with `timing.ts` `useSteps` and `voice.tsx` `StepSay` / `SpeakSteps`) traced for quiet-on-tap, reduced motion, Look here and Watch first; MK1's 4 pair units (committed at b2475b7); Unit 3 color sort; Unit 1 Look-here counts; Unit 2 rods.
- **Checks run:** `npx tsc --noEmit -p tsconfig.app.json` from `pel-sr-ims`: passes (exit 0). Everything else is from reading the code; nothing was seen on screen or heard.

## 0. Status of last round's fixes

| ID(s) | Status | Notes |
|---|---|---|
| C2-15 Unit 3 color example | **Fixed** | `BY_COLOR` (`ClassifyingAndCountingByCategory.tsx:233`) is red = square, circle, square, square, square (5); yellow = circle, triangle, circle (3). Circles land in both groups, and the red circle lands right after a yellow circle, so a watching student sees two circles go to two different groups. Still "Red has more."; counts 5 and 3 (not the CFU's 6 and 4). The count Look here still starts at the first count (`lookFrom: BY_COLOR.length + 1` = 9 = SortPlayer's `countStart`). Comment updated ("by the SAME rule"). Note: all squares are still red and the only triangle is yellow, so a student who matches CFU Q1's yellow square by shape can still guess red; avoiding that would mean sorting Q1's own item (or its twin's) by color, which the merged list ruled out. The circles now carry the "ignore shape" idea. Not a finding. |
| C2-16 pair quiet-on-tap | **Fixed** | `player.tsx:87–88`: a tap whose target is inside the same `[data-anim-pair]` as the side's root is ignored. The side roots (`me.rootRef`) sit inside the `data-anim-pair` div, so a tap on either side's Stop / Play or picture no longer hushes the other. Taps on the pair tab, the Check and the rest of the page still hush both; the pair tab then calls `L.play()` / `R.play()`, which turn the voice back on (same click, batched). MK1 and MK3 alike. |
| C2-17 reduced motion | **Fixed** | A side's Play (`toggleSide`, `:200`), the pair tab (`:304`) and the single carousel's Play use `playOnce` under reduced motion. `onSideFinished` (`:184`) takes the `lookOnce` branch, stops, and `keepEnd` (= `lookOnce`, which `stop` doesn't clear) holds the after picture. No before/after loop. The non-Look-here branch also stops instead of `bump` when reduced (`:191`). All MK3 and MK1 players pass `reduceJump`, so each Play jumps to the after picture. Autoplay stays off (`usePlayer` starts `playing` false). One small gap: C3-26. |
| C2-18 + E2-10 Unit 1 Look-here counts | **Fixed** | `LookCountSay` (`DescribingHowObjectsAreMeasured.tsx:253`): "Count the blocks." is a plain, unspoken line while `shown === 0`; then `StepSay speak="1."` … `"6."` (the last one too); at `total + 1` the line, spoken whole (`spokenCaption` leaves it alone). It mounts only after `useLookCount` waits for the scroll and the Look-here line, and uses the same `useCountAlong` timer as the picture (`ObjectOnBlocks`, `BalanceScale` `countSide`), so the spoken number matches the numbered block. A one-word "1." fits easily inside one step (1 s normal, 1.3 s slow), so nothing is cut. `vocabulary.md:62` row is back in its table. One small gap: C3-25. |
| E2-11 rods key line | Fixed | `ComparingTwoObjectsDirectly.tsx:211`. |
| E2-12 try-it line | Fixed | `:295`. |
| C2-20 Look here un-freezes the other side | **Fixed** | `ExploreCarousel.tsx:169–170`: after a Look here into the pair, the other side `play()`s if stopped (not with reduced motion). Its voice is on but `turn` is the looked-at side, so it stays quiet and has no outline. Correction to my round-2 note: three MK1 units have a 3rd tab, not only Counting On: `ComparingGroupsAndNumerals` ("5 and 5"), `WritingAndMatchingNumerals` ("One fewer") and `CountingOnAndForward` ("Count by tens"). The fix is generic, so all three are covered. |
| C2-21 Watch first from either side | **Fixed** | `onSideFinished` (`:181`): `side === 0 || me.lookOnce || turn === side`. A right-side pass on its turn now opens the Check. |
| C2-22 comments / vocabulary row | Fixed | `WatchScale` comment says the twins open the LIGHT (feather) example. |
| C2-23 sort count numbers | Fixed | `fontSize={16}`, white with an ink outline. |
| C2-24 rods stick out by 2 | **Fixed** | `RODS = { a: 8, b: 6, offB: 4 }`: Rod B ends at 10, 2 past Rod A's 8. `RODS_LAST` = 5 = RodsPlayer's last step (extras 2 + 4 − 1). `LengthBars` widens its viewBox by the largest offset (`max + maxOffset` = 12 blocks, 420 units), so nothing is clipped; in a ~300 px pair column a block draws about 20 px wide. After the slide, Rod A is longer by 2 and is the one ringed. |
| C2-19 | Skipped (per merged list) | Not re-reported. Mr. Lee keeps the mockup's sides; captions name no choice. |

Totals: 11 Fix items, 11 Fixed, 0 Not fixed, 0 caused a Blocker / Major / Minor problem (2 left small Polish gaps: C3-25, C3-26).

## 1. Verdict

Ready for students. Every round-2 fix is in and works as described in the code. The Unit 3 color example now shows circles going to both groups, so it teaches "sort by color, ignore shape" again. The pair no longer goes silent after a tap inside it. Reduced motion shows each after picture once and holds it. Only three Polish items remain, all edge cases.

## 2. Top changes (all Polish, optional)

1. **C3-25** Unit 1 flat-scale Look here: say "Count the blocks." once, since its Look-here line doesn't.
2. **C3-26** Shared pair, reduced motion, back to the pair tab (MK1 only): let the right side talk after the left.
3. **C3-27** Shared pair: when the left's voiced pass hands over to the right, turn the right's voice on too.

## 3. Scorecard (Explore animation scope, changed parts)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Long and Heavy | Strong | Strong | Strong | Strong (count spoken in step with the blocks) | Strong | Strong | OK | OK |
| 2 Which Is Longer? | Strong | Strong | Strong (trap shown, sticks out by 2) | OK (C2-19 skipped by decision) | Strong | Strong | OK | OK |
| 3 Sort and Count | Strong | Strong | Strong (shape competes again) | OK | Strong | Strong | OK | OK (count numbers bigger) |
| Shared pair (MK3 3 units, MK1 4 units) | — | Strong | Strong | Strong (taps inside the pair no longer hush) | Strong | — | — | OK (reduced motion holds; C3-26 edge) |

## 4. All findings

### Unit 1 · Long and Heavy

**C3-25 · Polish · Layer 4 · new, from the C2-18 fix**
- **Who it hurts:** the first-timer who can't read, on CFU Q3 (flat scale) after Look here.
- **What happens:** "Count the blocks." is now only shown, because the `u1-blocks` Look-here line already says "Look here. Count the blocks." (`DescribingHowObjectsAreMeasured.tsx:34`). But the `u1-same` Look-here line is "Look here. See the flat scale." (`:33`), and it uses the same `LookCountSay` (`:356`). So on Q3 the student hears "Look here. See the flat scale." then "1. 2. 3. 4. The hammer is as heavy as 4 blocks." The word "count" is never heard. The numbers appear on the blocks one at a time, so most students will follow anyway.
- **Fix:** give `LookCountSay` a `sayFirst` flag, set only on the `u1-same` use, that speaks the first line ("Count the blocks.") through a `StepSay`. Or change the `u1-same` Look-here line to "Look here. See the flat scale. Count the blocks." (English checker's call on length).

### Shared `ExploreCarousel` pair (MK3 all 3 units, MK1 all 4 units)

What I traced this round:
- **Quiet-on-tap (C2-16):** taps inside the pair are ignored by both sides' listeners; taps elsewhere still hush both. The pair tab's own `play()` calls turn the voice back on in the same click.
- **Hand-off:** left's pass on its turn → `setTurn(1)` and `R.bump()` (`:193–196`); right's pass on its turn → `setTurn(null)`. A side's Play while the other is talking moves the turn; the other's `SpeakSteps` turns off and cuts its caption (`voice.tsx` SpeakSteps effect), so the new side's first caption isn't blocked.
- **Reduced motion (C2-17):** every Play path is `playOnce` / `playOnceAfterScroll`, so a pass ends in the `lookOnce` branch, stops and holds the after picture. C2-20's restart of the other side is skipped under reduced motion. Watch first opens after the first Play (`me.lookOnce`).
- **Look here (C2-20):** looked-at side plays once from `lookFrom` with the voice; the other side is (re)started quietly if it was stopped.
- **Watch first (C2-21):** left's pass, a Look-here pass, or a pass on its turn.
- **MK1:** `HowManyCardinality` (2 examples) and `ComparingGroupsAndNumerals`, `WritingAndMatchingNumerals`, `CountingOnAndForward` (pair + a 3rd tab) need no prop changes. `lookFrom` / `moreSpots` (`HowManyCardinality` 12 / 7; `ComparingGroupsAndNumerals` 6 / 8; `CountingOnAndForward` 2) go through the same side-look path. All MK1 players use `reduceJump`.

**C3-26 · Polish · Layer 8 · shared, MK1 only (3 units with a 3rd tab)**
- **Who it hurts:** a student with reduced motion turned on, going back from the 3rd tab ("5 and 5", "One fewer", "Count by tens") to the pair tab.
- **What happens:** under reduced motion the pair tab runs `L.playOnce()` and `R.playOnce()` with `turn = 0` (`ExploreCarousel.tsx:304`). Both are Look-here-style passes, so the left's end goes through the `lookOnce` branch (`:184`), which sets the turn to `null` instead of passing it to the right. The right's after picture appears, but its caption is never spoken. (A side's own Play still speaks it.) MK3 has no 3rd tabs, so it is not affected.
- **Fix:** in the `lookOnce` branch, if `turn === 0 && side === 0 && R.lookOnce` (both started by the pair tab), `setTurn(1)` and `R.playOnce()` (restart so its caption mounts with the voice on) instead of `setTurn(null)`.

**C3-27 · Polish · Layer 4 · shared (MK1 and MK3)**
- **Who it hurts:** a student who answered a Check question (a tap outside the pair hushes both pictures), then taps the left picture's Play to hear it again.
- **What happens:** the left's Play turns its voice back on (`play()` sets `talk`), but the right's voice is still off from the earlier outside tap. At the hand-off, `R.bump()` (`:196`) restarts the right without turning its voice on, so the right's turn passes silently with no outline, and the turn drops to `null`. The queue "left, then the right talks" holds only when nothing outside was tapped first. The right's own Play still works.
- **Fix:** at the hand-off, if the left was talking on this pass (`L.speak` at its end), call `R.play()` (restarts AND turns the voice on) instead of `R.bump()`. If the left was hushed (the student is busy with the Check), keep `R.bump()` so nothing talks over the Check.

## 5. Persona walkthroughs

- **First-timer, Unit 3 Watch then CFU Q1.** She sees "Yellow." on a yellow circle, then "Red." on a red circle a second later. Two circles, two groups: the color decides. On Q1 (yellow square) she may still lean red because all the squares went red, but the 2nd-miss Look here replays this example, where the two circles split, and the show-it puts the square in yellow. Better than round 2, where nothing ever split by shape.
- **Curious first-timer, any pair.** She taps the left Stop, then Play. The left talks; then the right starts over and talks with its outline. Fixed (C2-16).
- **Behind 2nd grader, Unit 1 Q4 Look here.** "Look here. Count the blocks." … the blocks number one by one with "1." … "6." in step, then "6 blocks. It is long." No double instruction, no lost "1". On Q3 the same count plays, but "count" is never said (C3-25).

## 6. What's working well

- The color example now does its job: a shape lands in both groups, while staying off every CFU count and never sorting a Check item by its own rule.
- The rods trap is plain at a glance: Rod B sticks out 2 past Rod A, then the slide flips it and the 2 extras are counted.
- The pair code is small and the turn logic is easy to follow; reduced motion now has one clear path (play once, hold).
- The Look-here counts reuse the CFU's own count-along timer, so voice and picture stay in step at every speech speed.
- Type check passes.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. Under the side-by-side examples rule (source: MK3 anim review round 3, C3-26 / C3-27; scope: all animated labs using `layout="pair"`): "When the left picture's voiced pass hands over to the right, the right talks too, including after a reduced-motion pair-tab play; only a tap outside the pair keeps both quiet."
2. Under **Models, counting and pointers** (source: MK3 anim review round 3, C3-25; scope K–2): "A count-along that a Look here opens says its instruction ("Count the blocks.") once: in the Look-here line or in the picture's first caption, never both and never neither."

## 8. What I could not check

- Nothing was seen on screen or heard: the hand-off timing, the counts at slow speed, the reduced-motion hold, and the rods at iPad widths are from the code.
- Whether two moving pictures side by side (only one heard) distract a counting K student: Mr. Lee's chosen design; worth watching with real students.
- Real iPad speech and real students.

## Counts

- Last round's Fix items: 11 Fixed, 0 Not fixed, 0 caused a new Blocker / Major / Minor (2 left Polish gaps).
- New findings: 0 Blocker, 0 Major, 0 Minor, 3 Polish (C3-25, C3-26, C3-27).
