# MG5 Place Value to 1000: Units 1–2 step player, curriculum review (round 1), 2026-12-04

- **Lab:** MG5 Place Value to 1000. **Scope:** Unit 1 Hundreds, Tens, Ones (`units/HundredsTensOnes.tsx`) and Unit 2 Counting & Skip-Counting (`units/CountingAndSkipCounting.tsx`), just moved to the shared step player (`shared/anim/StepFramePlayer.tsx` `StepCarousel`, `StepPlay`). Also `diagrams/MovingPictures.tsx` and the new `Piece.delay` in `shared/anim/BlockFramePlayer.tsx`.
- **Grade band assessed:** 2nd–3rd (MG5 is grade 2: first-timers plus older students who are behind; iPad; read-aloud on). Short sentences plus pictures; one question at a time.
- **Assumed:** Practice, Tests and the Check questions themselves are unchanged (diff confirms only show-its, Look-here lines/targets and two Sam/Mia show lines changed). I read the code and the builder's screenshots in `u12-screenshots/`. I did not run the app or hear a real iPad voice. Timings below use the app's own reading-time model (`estimateMs` in `StepFramePlayer.tsx:60-63`: 430 ms per word ÷ rate 0.9 at Normal ≈ 480 ms per word).
- IDs: U12C1-nn.

## 1. Verdict
**Ready after fixes.** The step player suits these units: one example plays at a time, the place chart fills in under the blocks, counts start at the known number ("Count on the tens from 300"), and every Look-here lands on the step it names. Two problems need fixing first:
1. "10 tens make 1 hundred" no longer appears in the pair. Most students reach the Check question about it before the tab has played (U12C1-01).
2. The Look-here for "In 735, what is the 3 worth?" now lands just under the line "The 3 is worth 300.", which is the wrong answer they are being steered away from (U12C1-02).

## 2. Top 5 changes
1. **U12C1-01 (Major, Ask user):** put "a big square is 10 tens" back into Build 342.
2. **U12C1-02 (Major):** stop the 735 Look-here from landing under "The 3 is worth 300."
3. **U12C1-03 (Minor):** slow the block-by-block count for three-digit numbers so each stick or cube comes in when the voice says its number.
4. **U12C1-05 (Minor):** make the Check show-its play while their line is read, not after it.
5. **U12C1-04 (Minor):** make a Look-here jump show the step's motion going forward, after the Look-here line.

## 3. Scorecard (changed parts only)
| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Hundreds, Tens, Ones | **Weak**: 10 tens = 100 only in a tab that usually doesn't play first (C1-01) | OK | **Weak**: Q4 asks it before it's shown (C1-01) | **Weak**: Q2 Look-here lands under the trap line (C1-02) | OK (count runs ahead of voice C1-03; chart fills early C1-07) | Strong | Strong (unchanged) | OK (reduced motion C1-08) |
| 2 Counting & Skip-Counting | Strong | OK | OK (by-5 tab usually unseen before Q4, C1-09) | OK (show-it timing C1-05; Look-here motion C1-04) | Strong | Strong | Strong (unchanged) | OK |

## 4. Findings

### Both units / shared player

**U12C1-03: Minor. The block-by-block count runs ahead of the voice for three-digit numbers.** Layer 5.
- **Where:** `MovingPictures.tsx:165` (`countAt(k, lead = 1200, each = 900)`), `:220` (tens, lead 2100), `:233` (ones, lead 2100). App: Explore → Unit 1 → Watch → Build 342, step 3 "Count on the tens from 300: 310, 320, 330, 340."; Build 304, step 4 "Count on the ones from 300: 301, 302, 303, 304."
- **Who:** first-timer and the behind student who are learning to match one block to one spoken number.
- **Evidence:** the blocks come 900 ms apart (× speed factor). But each spoken number is 3 words ("three hundred ten"), which the app's own model times at about 1.4 s plus the comma pause. The drift is about 0.5 s per block. In 342 the 4th stick lands about 1.5 s before "340" is said, and the 4 ones in 304 do the same. "100, 200, 300" (2 words each, about 1 s) and "10, 20, … 100" (600 ms each, 1 word) are about right. The builder's open question 1 flagged this risk.
- **Fix:** set the spacing from the spoken length, e.g. `each = 450 × words in one number + 250` (hundreds about 1150, three-digit counts about 1600, tens by 10 about 700), or pass `each = 1500` for the tens and ones steps of `buildFrames` and keep 900 for the hundreds. Check with a real voice on iPad at Slow and Normal.

**U12C1-04: Minor. A Look-here jump doesn't show the step's motion when the voice needs it.** Layer 4/5.
- **Where:** `StepFramePlayer.tsx:513-522` (the jump sets `step` at once; the step is read after `PLAY_AFTER_SCROLL_MS` plus the Look-here line), `BlockFramePlayer.tsx:205` (`fast` on a backward jump).
- **Evidence and click paths:**
  - **Backward jump** (the usual case, since Watch first plays the example to the end). Example: Unit 2 Check Q1, 397, 398, 399, ☐. Answer 3100 twice. Look-here jumps 299→300 from step 5 back to step 4, "10 tens make a hundred.". The new big square fades back into violet sticks in 0.3 s (the action played in reverse). The step is then read over a still picture. The same happens at Q2 (Sam/Mia) and Q3 (470, 480, 490, ☐ → By 10s step 4). The push that teaches the new hundred is never shown going forward at a Look-here.
  - **Forward jump** (the tab never played). Example: Unit 1 Q4, "What number do 10 tens make?". Answer 10 twice. The tab jumps from step 1 to step 2. The 10 count labels come in (1.1 s + 0.6 s each) during the scroll and the Look-here line. When the voice counts "10, 20, …" they are all already there. Unit 2 Q4 into "By fives from 47" behaves the same.
- **Fix (shared, `StepCarousel` look handler):** jump instantly to `lookFrom − 1`, then move to `lookFrom` (a normal forward move, with the delays) in the same callback that starts reading the step, after the Look-here line. Then the motion and the count start with the voice. MG5 Extending also uses this. Check one Look-here there.

**U12C1-05: Minor. Check show-its sit still while their line is read, then play in silence.** Layer 4.
- **Where:** `MovingPictures.tsx:40-42` (`ShowPlay`, `voice={false}`, `pace="show"`), `StepFramePlayer.tsx:225-238`. The playing effect always waits in `whenIdle` (up to 6 s) for other speech (`:82-92`). Example: Unit 2 Check Q1. Answer wrong 3 times. The show line "Watch: 399 and 1 more. 10 ones make a ten. 10 tens make a hundred. 400!" is read.
- **Evidence:** step 1 ("399") waits until that line is done (it runs about 7–8 s, and the wait is capped at 6 s). Then the 5 steps play silently for about 13 s (`estimateMs` per step + 900 ms hold). The voice says "400!" while the picture still shows 399. Then the motion runs with no words. Q3's show-it (490 → 500) behaves the same way. This also applies to the Units 3–4 show-its (same `ShowPlay`). Not heard on a device. The timing is certain from the code.
- **Fix (pick one):** (a) when `voice` is false, skip `whenIdle`, so the picture plays while the line is read, and shorten "show" holds to match. (b) Turn the show-it's own voice on (read each step) and cut the Check's show line to "Watch." Option (b) is closer to the "speak each step" rule.

**U12C1-08: Minor. Reduced motion still slides blocks in, now up to about 4 s late.** Layer 8.
- **Where:** `BlockFramePlayer.tsx:79-89` (`pieceStyle` always sets `transition` and the new `transitionDelay`). The step player doesn't autoplay with reduced motion (`StepFramePlayer.tsx:432`), but Next and Play still animate. After Next to "Count on the tens…", sticks slide in over about 4 s.
- **Fix:** in `pieceStyle` (or `FrameStage`), when `reducedMotion()`, set `transition: none` and no delay. Pieces then appear in their place at once.

**U12C1-10: Polish. The count timing is fixed when the Watch opens.** `HundredsTensOnes.tsx:285`, `CountingAndSkipCounting.tsx:221-230` (`useMemo(..., [])`). A student who changes Slow/Normal/Fast after the page opens gets blocks paced for the old speed. **Fix:** add the read-aloud speed (from `speechEngine` state) to the memo's dependencies.

**U12C1-15: Polish. Tapping Next during a count leaves blocks arriving in the next step.** `BlockFramePlayer.tsx:88`. A transition that is still in its delay keeps that delay when the next frame doesn't move the piece. So a fast tapper sees hundreds still dropping in during the tens step. **Fix:** on a forward move, drop `delay` for pieces whose delay belongs to an earlier frame. One way: render a piece with `transitionDelay: 0s` whenever the frame's piece has no `delay`. That replaces the pending transition.

### Unit 1 Hundreds, Tens, Ones

**U12C1-01: Major. Ask user. "10 tens make 1 hundred" was dropped from the pair, but Check Q4 asks it, usually before the tab plays.** Layers 1, 3.
- **Where:** `MovingPictures.tsx:205-216` (the hundreds step no longer says "A big square is 10 tens. 100.", which round 1 C1-12 added). `HundredsTensOnes.tsx:218-229` (Q4 "What number do 10 tens make?"). `StepFramePlayer.tsx:463-474` (the first tap in the Check ends the tour). App: Explore → Unit 1, first visit. Build 342 plays and the Check unlocks. The student taps an answer, so 304 finishes silently and the "10 tens make 100" tab never plays.
- **Who:** a first-timer meets "What number do 10 tens make?" (2.NBT.1a, a core part of the standard) having seen big squares only as "100, 200, 300". The Now-you-try key says "A big square is 1 hundred", not 10 tens. The student is taught only after a miss, through the Look-here.
- **Evidence:** builder's open question 2. Same pattern as SC2-01 (Units 3–4), which was handled by putting a one-line version in the pair.
- **Fix options:** (a) **Recommended:** the hundreds step's work line becomes "3 hundreds. A big square is 10 tens." (read aloud). No step is added, so the Look-here indexes stay. (b) Put the line back as its own step before the count (8 steps, so `BUILD` indexes move by 1). (c) Leave it: the Look-here into the tab teaches it after the first miss.

**U12C1-02: Major. The Look-here for "In 735, what is the 3 worth?" lands right under "The 3 is worth 300."** Layers 3, 4.
- **Where:** `HundredsTensOnes.tsx:165` (`look: LOOK.worthT` → Build 342 step 7) and `:41-42`. The step list (`StepFramePlayer.tsx:313`) keeps step 6 "The 3 is worth 300." on screen just above the highlighted step 7. Build 304, beside it, ends on "The 3 is worth 300." too (screenshot `u12-screenshots/u1-pair-end-820.png`). App: Unit 1 Check → Q2. Tap 3, then 300. Look-here is shown, and the student taps it.
- **Who:** the guesser. Tried picks are not locked once a question has a Look-here (`KCheck.tsx:247`, `lockTried = !look || showing`). So after the Look-here they can tap 300 again, steered by the line "The 3 is worth 300." printed twice on screen. The follow-up "What is the 7 worth?" is pointed at that same line ("In 342, the 3 is in the hundreds place."), right after the student learned that the 3 in 735 is in the tens place (E3-38, now worse because the list shows both).
- **Why new:** the old carousel showed one caption at a time. The step list shows the whole history.
- **Fix options:** (a) **Recommended:** change the Check number so no asked digit matches a digit in 342 or 304. For example 758: "what is the 5 worth?" (5 / 50 / 500), then "what is the 7 worth?" (700). Update the show-it chart, praise and `why`, and check the Unit 1 Test doesn't depend on 735. (b) Keep 735 and point the "3" Look-here at Build 304's tens step instead. Weaker: 304 has no tens to be worth anything.

**U12C1-06: Minor. The Look-here for "How many hundreds / tens?" lands on a count by value, and the question's trap is the value.** Layers 3, 4.
- **Where:** `HundredsTensOnes.tsx:36-37, :98, :109` → Build 342 steps 2–3 ("Count the hundreds: 100, 200, 300.", "Count on the tens from 300: 310 … 340."). The `why` for 400 / 60 says "400 is what they are worth. How many big squares?" (`:95, :106`). Screenshot `u1-look-342-tens-1024.png`.
- **Who:** the behind student who typed 400 hears "100, 200, 300" (worth) before the work line "3 hundreds".
- **Fix:** change the Look-here lines so they name the number of pieces. For example: "Look here. In 342, count the big squares. Each one is 1 hundred." and "Look here. In 342, count the sticks. Each one is 1 ten." (They don't repeat the step's own words.)

**U12C1-07: Minor. The place chart and the work line fill in before the blocks are counted.** Layer 5 (before → action → after).
- **Where:** `MovingPictures.tsx:213-214, :226-227, :239-240`. The `line` chart digit pops and `work` ("3 hundreds") is printed as soon as the step starts, while the blocks are still arriving for 3–5 s. Screenshot `u1-count-hundreds-1280.png`.
- **Fix:** delay the chart digit's pop to the last block's arrival (`MiniChart` takes a `delayMs`, using `animation-delay` on `atf-pop`). The work line can stay, since the step list prints everything at once in every unit. Optional.

**U12C1-11: Polish. Watch first now waits longer.** Build 342 has 7 steps read at voice pace. By the app's model that is about 38 s at Normal and about 50 s at Slow before the Check unlocks (the old 13 frames took about 25 s). This is an estimate, not measured. **Option for Mr. Lee:** keep it (the worth steps have their own Look-here targets, builder Q5), or let the Check unlock at step 5 ("3 hundreds, 4 tens, 2 ones. 342.").

**U12C1-13: Polish. "10 tens made the hundred. How many tens are left?" → "Push them together."** `HundredsTensOnes.tsx:251`. The tab has exactly 10 sticks, so nothing is left over. The step shows the 10 that go, not the ones that stay. This was the same before. The `why`/nudge ("Count the sticks that are not in the row of 10") carry it. Leave it, or point this Look-here at the Check's own picture (no Explore spot teaches leftovers).

### Unit 2 Counting & Skip-Counting

**U12C1-09: Minor. Ask user. The "By fives from 47" tab usually hasn't played when Check Q4 asks "Count by 5s: 23, 28, 33, ☐".** Layer 3. `CountingAndSkipCounting.tsx:178-200`. The tour stops at the first tap in the Check (`StepFramePlayer.tsx:463-474`). This was the same with the old carousel. The Look-here (by5 step 2) teaches it after a miss. The same rule question as SC2-01 / proposal 4. **Options:** (a) leave it, since the Look-here works. (b) Have Look-here and nudge carry it (they do now). (c) Let the tour keep going after a tap while the Check is still on Q1–Q2. Recommended: (a).

**U12C1-12: Polish. Color match in "By 10s to 310".** `MovingPictures.tsx:385, :389, :411`. The captions "280.", "290.", "310." are plain black, while "299 to 300" next to it colors every number by place (screenshot `u2-pair-end-820.png`). **Fix:** use `<Digits n={v} />.` for those captions.

**U12C1-14: Polish. Ask user. Practice "Show me" for crossing a hundred still uses the old one-caption player** (`CountingAndSkipCounting.tsx:422-423, :479`), so it looks different from the Watch and Check (builder Q3). It works and its timing holds (`showMeHoldMs` countAlongMs(7) = 8 s at Normal; the 4 frames take about 7.4 beats). Recommended: leave it until Practice is next changed.

## 5. Checked and fine (evidence)
- **Step indexes:** `buildFrames(3,4,2)` → 0 intro, 1 hundreds, 2 tens, 3 ones, 4 number, 5 worth-H, 6 worth-T. `buildFrames(3,0,4)` → 2 "No tens", 4 number. `crossTensFrames(2,8,1)` → 2 "1 more ten", 3 push, 4 "300.", 5 "310.". `crossTensAt(7)` = 3 ("1 more ten"), so `from` 2 = "490." and +2 = 5 = "500.". `hopFrames` first hop = 1. Every `BUILD`/`TENS`/`ONE`/`FIVE` constant matches its step.
- **Show-its never show a later step's answer:** Sam/Mia stop at "10 tens make a hundred." (`to={ONE.newHundred}`). Their work lines end at "199 + 1". The 200/300 answer appears only in the follow-up's own show-it. Q3 shows "490 + 10 = 500" only on the 500 step. The 510 show-it starts at "500.". The hop show-its end on their own answer.
- **One plays at a time:** Play, a tab, Look-here and the tour all pause the others (`patch(..., true)`). Tabs play once after the pair, then the view returns to the pair.
- **Back / Start over:** a backward move uses `fast` and clears `delay` (`BlockFramePlayer.tsx:205`). States are consistent, since every piece is in every frame.
- **Counting on from the known number:** "Count on the tens from 300", "Count on the ones from 340"; the hop "47 and 5 more is 52". There is no count from 1 in the Watch.
- **Rows of 5:** sticks are in one row with a gap after 5, and cubes are in rows of 5.
- **Typed share:** U1 Check 11 of 12 steps typed; U2 7 of 8.
- **Number pad:** inline under the box, below the picture (screenshots).
- **Honest stars and help ladder:** unchanged.

## 6. Persona walkthrough highlights
- **First-timer, Unit 1:** watches Build 342 (about 40 s), the Check opens, and they answer Q1–Q3 while 304 finishes silently. At Q4 "What number do 10 tens make?" they have never heard that 10 sticks make a big square. They type 10. The nudge says to count the top row by tens. Look-here opens the tab, and the labels are already all there when the voice counts (C1-01, C1-04).
- **Guesser, Unit 1 Q2:** taps 3, then 300. Look-here lands on "The 4 is worth 40." with "The 3 is worth 300." right above it, and the same line again in 304. They tap 300 again, then the show-it (C1-02).
- **Behind student, Unit 2 Q1:** types 3100 twice. Look-here plays the new big square backwards into sticks, then reads "10 tens make a hundred." over a still picture. On the 3rd miss, the show line is read over a still "399", then the picture plays silently (C1-04, C1-05).

## 7. What's working well
- Placing the chart under each Build picture is strong. Students see the digit land in its place as each place is counted.
- "Count on the tens from 300" teaches counting on from the known number and keeps each place's value in view.
- The crossing steps ("1 more ten. Now there are 10 tens." → push → "300.") give the regroup its own moment. The Sam/Mia show-its now stop before the answer.
- Each Unit 1 Check step now has its own Look-here target.

## 8. Rule gaps (proposed; source MG5 Place Value Units 1–2 step player; proposed scope: step-player labs, all grades)
1. "A Look-here jump shows the step's motion going forward: jump to the step before, then move to the target step when its own reading starts." (C1-04)
2. "In a step list, the earlier steps stay on screen, so a Look-here must not land below a line that states a Check question's wrong option (e.g. 'The 3 is worth 300.' for a 3 worth 30)." (C1-02)
3. "A count inside one step spaces its pieces by the spoken length of each number (about 450 ms per word + 250 ms), not a fixed 900 ms." (C1-03)
4. "A silent show-it starts with its show line, not after it." (C1-05)
Ask Mr. Lee whether 2 and 3 are grade-2+ only or all labs.

## 9. What I could not check
- A real iPad voice (the count sync in C1-03 and the show-it timing in C1-05 come from the app's own reading-time model and the code).
- The live app with a logged-in student. I did not run the app; I used the builder's screenshots.
- MG5 Extending's Look-here behavior under the proposed shared fix for C1-04.

**Counts:** Blocker 0, Major 2 (U12C1-01 Ask user, U12C1-02), Minor 7 (03, 04, 05, 06, 07, 08, 09 Ask user), Polish 6 (10, 11, 12, 13, 14 Ask user, 15).
