# MG5 Place Value to 1000: Units 1–2 on the step player, build (round 0), 2026-12-04

Mr. Lee decided (2026-12-04) that Units 1 and 2 move off the old side-by-side carousel, because it moves
both pictures at once. Both units' Watch now uses the shared `StepCarousel`, the same player Units 3–4 use.
Only one example plays at a time, each has its own controls, every step stays listed, and the extra tabs play
once after the pair. Nothing is committed. The checkers have not reviewed this yet. It has not been run in the
live app (it needs a login) or on an iPad.

## Files changed
- `MG5/PlaceValueTo1000Lab/diagrams/MovingPictures.tsx`:
  - `buildFrames` and `tenTensFrames` are rewritten as grouped steps.
  - `hundredsFrames` is regrouped to 4 steps.
  - `hopFrames`: the first hop says what it does.
  - `crossOneFrames` and `crossTensFrames` get `work` lines. One caption changed (below).
  - New: `crossTensAt(t0)`, plus the helpers `countAt` and `arrive`.
  - Removed the old players nothing uses any more: `BuildPlayer`, `TenTensPlayer`, `HundredsPlayer`, `HopPlayer`. `CrossOnePlayer` and `CrossTensPlayer` stay, because Unit 2 Practice "Show me" still uses them.
- `units/HundredsTensOnes.tsx`: Watch now uses `StepCarousel`. New Look-here map (4 new spots). The Look lines that repeated their step are rewritten.
- `units/CountingAndSkipCounting.tsx`: Watch now uses `StepCarousel`. Check show-its now use `ShowPlay` (step by step, like Units 3–4). Two show-its stop early, and their two show lines no longer say the next step's answer. One new Look spot.
- **Shared (additive only):** `shared/anim/BlockFramePlayer.tsx` gets a new optional `Piece.delay` (ms). It adds a `transition-delay` to a piece, and `FrameStage` sets it back to 0 when stepping back (`fast`). Pieces without `delay` behave exactly as before. I needed it so one step ("Count the hundreds: 100, 200, 300.") can bring its blocks in one at a time with the voice. A frame stage had no way to stagger pieces inside one frame. No other shared file was touched. MG2 was not touched.

### How the count inside a step works
`countAt(k, lead, each)` = (lead + k × each) × read-aloud speed factor (`countStepMs()/1000`: Slow 1.3, Normal 1, Fast 0.8). Each step's lead-in is roughly the time its first words take:
- "Count the hundreds:" 1.3 s
- "Count on the tens from 300:" 2.1 s
- "Count by 10s:" 1.1 s, then 0.6 s per number
- "Count by 100s:" 1.5 s

The frames are built when the Watch opens (`useMemo`), so they use the speed set at that moment.

## Unit 1 Hundreds, Tens, Ones: Watch steps
The place chart (Hundreds | Tens | Ones) sits under each Build picture (`showLine`) and fills in as each place is counted. "Work" is the line the step adds under its caption, and it is read aloud too. Each big square gets its running total under it (100, 200, 300) as it comes in.

**Build 342** (left of the pair), 7 steps (was 13 frames):
1. 342. Let's build it. (empty stage, blank chart)
2. Count the hundreds: 100, 200, 300. (3 big squares come in one at a time) Work: 3 hundreds
3. Count on the tens from 300: 310, 320, 330, 340. (4 sticks, one at a time) Work: 4 tens
4. Count on the ones from 340: 341, 342. (2 cubes) Work: 2 ones
5. 3 hundreds, 4 tens, 2 ones. 342.
6. The 3 is worth 300. (big squares ringed)
7. The 4 is worth 40. (sticks ringed)

**Build 304** (right of the pair), 6 steps:
1. 304. Let's build it.
2. Count the hundreds: 100, 200, 300. Work: 3 hundreds
3. No tens. Write 0. (dashed tens spot; chart tens = 0)
4. Count on the ones from 300: 301, 302, 303, 304. Work: 4 ones
5. 3 hundreds, 0 tens, 4 ones. 304.
6. The 3 is worth 300.

**10 tens make 100** (tab), 4 steps (was 13 frames):
1. 10 tens.
2. Count by 10s: 10, 20, … 100. (each stick's number comes in as it is said; the voice says "Count by tens")
3. Push them together. (sticks slide into one, violet)
4. 10 tens make 1 hundred. Work: 10 tens = 1 hundred = 100

Changed wording: the counts now say what they count, and they start at the known number ("Count on the tens from 300: …"). Before, each block had its own caption ("310.", "320." …). "A big square is 10 tens. 100." is gone from the first big square. "3 hundreds" (work line) and the key above Now you try ("A big square is 1 hundred …") carry that idea now. See open question 2.

### Unit 1 Check → Look here
| Check step | Jumps to | Look-here line (then the step is read) |
|---|---|---|
| Q1 (461 blocks) "How many hundreds?" | 342, step 2 | "Look here. In 342, each big square is 1 hundred." |
| Q1 "How many tens?" | 342, step 3 (new spot `u1-342-tens`) | "Look here. In 342, each stick is 1 ten." |
| Q1 "How many ones?" | 342, step 4 (new `u1-342-ones`) | "Look here. In 342, each cube is 1 one." |
| Q1 "What number is it?" (461) | 342, step 5 (new `u1-342-number`) | "Look here. In 342, write the hundreds, then the tens, then the ones." |
| Q2 "In 735, what is the 3 worth?" | 342, step 7 | "Look here. In 342, the 4 is in the tens place." (the "It is worth 40." tail was cut, since the step says it) |
| Q2 "What is the 7 worth?" | 342, step 6 | "Look here. In 342, the 3 is in the hundreds place." (same cut) |
| Q3 (607 blocks) "How many tens?" | 304, step 3 (No tens. Write 0.) | "Look here. 304 has no sticks. Watch the tens place." (now names 304) |
| Q3 "What number is it?" (607) | 304, step 5 (new `u1-304-number`) | "Look here. In 304, the 0 is in the tens place." |
| Q4 "What number do 10 tens make?" | 10 tens, step 2 (the count to 100) | "Look here. 10 sticks. Each stick is 10." |
| Q4 "14 tens. How many hundreds can you make?" | 10 tens, step 4 (new `u1-tentens-make`) | "Look here. 10 sticks become 1 big square." |
| Q4 "10 tens made the hundred. How many tens are left?" | 10 tens, step 3 (new `u1-tentens-push`) | "Look here. It takes 10 sticks to make the hundred." |
| Q4 "What number is it?" (140) | 342, step 5 | "Look here. In 342, write the hundreds, then the tens, then the ones." (was the 10-tens example) |

Unit 1 show-its are still pictures that count along (`Blocks3`), not moving pictures, so they are unchanged. No Check question, Practice or Test changed.

## Unit 2 Counting & Skip-Counting: Watch steps
**299 to 300** (left of the pair), 5 steps (same steps as before):
1. 299
2. 1 more. Work: 299 + 1
3. 10 ones make a ten. (10 cubes stack into a violet stick)
4. 10 tens make a hundred. (the sticks push together)
5. 300! Work: 299 + 1 = 300

**By 10s to 310** (right of the pair), 6 steps. Crossing the hundred takes steps 3–5:
1. 280.
2. 290.
3. 1 more ten. Now there are 10 tens. (was "10 tens."; the 10th stick comes in violet)
4. 10 tens make a new hundred. (push together)
5. 300. Work: 290 + 10 = 300
6. 310.

**By hundreds to 1000** (tab), 4 steps (was 6). Each counted big square gets its number under it:
1. Start at 600.
2. Count by 100s: 700, 800, 900. (3 big squares come in one at a time; voice "Count by hundreds")
3. 1000!
4. 10 hundreds make 1000. Work: 10 hundreds = 1000

**By fives from 47** (tab), 6 steps:
1. Start at 47.
2. 47 and 5 more is 52. (was "52."; the first hop says what a hop does)
3. 57.
4. 62.
5. 67.
6. You can start at any number. Add 5 each hop.

### Unit 2 Check → Look here
| Check step | Jumps to | Line |
|---|---|---|
| Q1 "Count by 1s: 397, 398, 399, ☐" | 299→300, step 4 (10 tens make a hundred) | "Look here. In 299 and 1 more, the 10 ones made a ten." (was "Watch 1 more make a new hundred." and played from step 1, ~15 s) |
| Q1 "What comes after 400?" | 299→300, step 2 (1 more.) | "Look here. In 299, 1 more cube comes in." |
| Q2 Sam / Mia "Is he/she right?" + "What comes after 199 / 299?" | 299→300, step 4 | same as Q1 |
| Q3 "Count by 10s: 470, 480, 490, ☐" | By 10s, step 4 (10 tens make a new hundred) | "Look here. In 290, 9 sticks and 1 more make 10 sticks." (was "10 tens make a new hundred.", the step's own words) |
| Q3 "…, 500, ☐" (510) | By 10s, step 6 (310.) (new spot `u2-tens-after`) | "Look here. In the count by 10s, 300 and 10 more." |
| Q4 "Count by 5s: 23, 28, 33, ☐" and "…38, ☐" | By fives, step 2 | "Look here. From 47, each hop adds 5." |

### Unit 2 Check show-its (now `ShowPlay`, step by step, no voice of their own)
| Check step | Show-it plays | Note |
|---|---|---|
| Q1 397…399 → 400 | 399→400, all 5 steps | ends "399 + 1 = 400": its own answer |
| Q2 Sam (twin Mia) Yes/No | 199→200 (298→300), **steps 1–4 only** | **Changed:** it used to end on "200!" / "300!", which is the answer to the next step "What comes after 199 / 299?". The show lines lost "200," / "300,": now "Watch: 199 and 1 more. 10 tens make a new hundred. Not 1100." (and Mia's with 2100). |
| Q2 "What comes after 199 / 299?" | all 5 steps | its own answer |
| Q3 470, 480, 490 → 500 | **from step 3 "490."** to "500." (`from={crossTensAt(7) - 1}`) | the prompt already shows 470 and 480 (as SC1-11 in Units 3–4) |
| Q3 500 → 510 | **from "500." to "510."** | |
| Q4 23, 28, 33 → 38 | "23, 28, 33." then "33 and 5 more is 38." | |
| Q4 38 → 43 | "23, 28, 33, 38." then "38 and 5 more is 43." | |

None of them shows a later step's answer.

## Practice / Tests
No change in what is asked. Unit 2 Practice "Show me" (crossing a hundred) still uses the old one-caption players, `CrossOnePlayer` and `CrossTensPlayer`. Its timing (`showMeHoldMs`) is set for those players. These players read the same frames, so the Practice show now shows "1 more ten. Now there are 10 tens." instead of "10 tens.". Nothing else is visible there (Practice shows `line`, not `work`).

## Checks run
- `npx tsc --noEmit -p tsconfig.app.json`: passes.
- eslint on the 4 changed files: 0 errors, only the usual fast-refresh warnings.
- `npx vite build`: passes.
- Screenshots, taken in headless Edge with a throwaway harness at the pel-sr-ims root (deleted afterwards), are in `u12-screenshots/`:
  - Pair at the end of the opening pass: `u1-pair-end-{375,820,1024,1280,1440}.png` and `u2-pair-end-{…}.png`. The 375 shots were taken with the page pinned to 375 px, because headless Edge lays out at least ~500 px wide.
  - Tabs finished: `u1-tentens-end-1280`, `u2-hundreds-end-1280`, `u2-by5-end-1280`.
  - Mid-count: `u1-count-hundreds-1280` shows step 2 with the 3 big squares landing.
  - Look here: `u1-look-342-tens-1024`, `u2-look-crosstens-1024`. The example is outlined, paused at the right step, and the earlier steps are listed.
  - Show-its: `u2-show-{q1,mia,q3,q3b,q4}-400`.
- What the screenshots show:
  - At ≥ 820 px the pair sits side by side. At 375 it stacks, nothing is clipped, and both Build pictures fit their columns.
  - The Check's number pad is the inline pad under the answer box, below its picture, never over it.
- Note: headless virtual time freezes CSS transitions part-way, so the first end-state shots had blocks missing. The final end-state shots were taken with transitions turned off in the harness. I checked the computed styles: every piece is in place at the last step. The mid-count shot keeps transitions on.

## Open questions for Mr. Lee
1. **Shared `Piece.delay`** (additive) makes a count inside one step bring its blocks in one at a time, in time with the voice. The lead-in times are estimates. On a real iPad voice the blocks may run a little ahead of or behind the spoken numbers. Not checked by ear.
2. **"A big square is 10 tens. 100."** (round 1, C1-12) is no longer its own line in Build 342. The hundreds step says "Count the hundreds: 100, 200, 300." plus "3 hundreds", and the 10-tens tab teaches "10 tens make 1 hundred". Should the hundreds step start with "A big square is 100."? That would make it longer and push the count later.
3. **Unit 2 Practice "Show me"** still plays the old one-caption pictures, so Practice looks different from the Watch and Check. Moving it to `ShowPlay` means re-timing `showMeHoldMs` with `stepsMs`. I didn't do it, because the task said to keep Practice the same.
4. **Sam/Mia show lines** lost "200," / "300," (see the show-it table). This is a small change to Check text, made to keep the next step's answer hidden.
5. Build 342 has 7 steps, one more than the 4–6 target. Merging "The 3 is worth 300." and "The 4 is worth 40." into one step would cost Q2 its separate Look-here targets, so I kept them apart.
6. The "By 10s" example keeps one step per stick ("280.", "290.") and three steps for the crossing (10 tens → push → 300). Merging the push and the new big square would need two motions in one step. I left it.
