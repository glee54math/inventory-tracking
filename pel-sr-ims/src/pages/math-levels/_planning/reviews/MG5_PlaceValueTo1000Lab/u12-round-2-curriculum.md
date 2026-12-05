# MG5 Place Value to 1000: Units 1–2 step player, curriculum review (round 2), 2026-12-04

- **Lab:** MG5 Place Value to 1000. **Scope:** Unit 1 Hundreds, Tens, Ones and Unit 2 Counting & Skip-Counting on the step player. Also the round-1 shared changes in `shared/anim/StepFramePlayer.tsx` (Look-here "cued" forward play, silent show-its start with their line) and `shared/anim/BlockFramePlayer.tsx` (`delay`, `instant`, reduced motion, fast-Next guard), and what they do to Place Value Units 3–4 and MG5 Extending.
- **Grade band assessed:** 2nd–3rd (grade 2, plus older students who are behind; iPad; read-aloud on).
- **How checked:** the code and `git diff`, the round-1 files and screenshots, plus my own headless Edge run of the whole lab (harness deleted, browser closed). Headless Edge has no voice, so timings use the no-voice timing. Note: in headless the speech engine never reports "done" for a tapped line, so a Look-here cue waited the full 6 s cap. On a device it ends when the line ends. This is not a finding.
- **New screenshots:** `u12-screenshots/r2c-*.png`.
- IDs: U12C2-nn.

## 0. Status of round-1 fixes

| # | ID | Status | Evidence |
|---|---|---|---|
| 1 | U12C1-01 "a big square is 10 tens" | **Fixed** | `MovingPictures.tsx:274`. It is read after the count, and the indexes are unchanged (`HundredsTensOnes.tsx:34`). |
| 2 | U12E1-01 + U12C1-06 count by value / Look-here names pieces | **Fixed** | `MovingPictures.tsx:244-306`; `HundredsTensOnes.tsx:40-42` |
| 3 | U12C1-02 Check Q2 → 758 | **Fixed** | `HundredsTensOnes.tsx:142-193`. Its Look-here lands on "The 4 is worth 40." (the 4 in 342, a different digit), and the 7 lands on "The 3 is worth 300". No Watch number gives the 50 or the 700 away. No Practice or Test text quoted 735. |
| 4 | U12C1-03 blocks timed to the voice | **Fixed** | `MovingPictures.tsx:183-207`. The model is 450 ms × speed factor per word plus 250 ms. The voice model is 430 ms ÷ rate. The drift is about 0.1–0.3 s over a 4-number count at every speed. |
| 5 | U12C1-04 Look-here plays forward (shared) | **Fixed** (one Polish side effect, U12C2-03) | Run: Unit 1 Q2 holds frame 6 still (every piece `transition: none`), then moves to frame 7. Unit 2 Q1 holds "10 ones make a ten", then the push plays forward. Every PV Unit 1–2 `lookFrom` has a "step before" that leads into it (table in §5). |
| 6 | U12C1-05 show-its start with their line (shared) | **Fixed as written, but the long show-its still lag** (U12C2-01) | Run: Unit 2 Q1 show-it starts at once, step 2 at about 1 s. The "400!" step arrives at about 11.5 s (Fast). |
| 7 | U12C1-07 chart fills after its count | **Fixed** | `MovingPictures.tsx:114-145, :209` |
| 8 | U12C1-08 reduced motion | **Fixed** | `BlockFramePlayer.tsx:79-89, :209` (code). The fixer checked it in the browser. |
| 9 | U12E1-02 silent repeat lines | **Fixed** | `MovingPictures.tsx:371, :528` (`Quiet`) |
| 10 | U12E1-03 | **Fixed** | `HundredsTensOnes.tsx:48` |
| 11 | U12E1-04 "new hundred" | **Fixed** | `MovingPictures.tsx:412, :479`; `CountingAndSkipCounting.tsx:72-74` |
| 12 | U12E1-05 | **Fixed** | `CountingAndSkipCounting.tsx:162` |
| 13 | U12E1-06 | **Fixed** | `CountingAndSkipCounting.tsx:38` |
| 14 | U12E1-07 vocabulary.md | **Fixed** (file changed; the wording is the English checker's to verify) | `git diff --stat` |
| 15 | U12E1-08/-09/-10, U12C1-10, -12, -15 | **Fixed** | `MovingPictures.tsx:457-475`; `CountingAndSkipCounting.tsx:41,44,226-235`; `HundredsTensOnes.tsx:291-292`; `BlockFramePlayer.tsx:196-226` |
| — | Mia 298 → 598 twin | **Fixed** | Her Look-here (299 → 300) no longer shows her answer (600). Sam (198 → 200) is unchanged. Each twin's show-it stops at "10 tens make a new hundred" and its follow-up asks the number. |

**Totals:** 15 of 15 Fixed. 1 is fixed but leaves a known lag (item 6, now U12C2-01). 1 caused a small new side effect (item 5, U12C2-03). None caused a learning regression.

## 1. Verdict
**Ready for students.** There are no Blocker or Major findings. The round-1 fixes landed. One example plays at a time, and the extra tabs play once and return to the pair (checked in both units). The watch-first guard holds: a tap outside while the Check is locked leaves the play running, and a tap on the locked Check after Pause restarts it. Every Look-here now shows its step's motion going forward. What is left is a timing trade-off for Mr. Lee (show-it lag, U12C2-01) and two small device and polish items.

## 2. Top changes (ranked)
1. **U12C2-01 (Minor, Ask user):** long Check show-its finish 3–4 s after the voice says the answer.
2. **U12C2-02 (Minor, shared):** on a phone-width screen, the "Look here!" button appears under the read-aloud bar and nothing scrolls it into view.
3. **U12C2-03 (Polish):** the Look-here into a "worth" step briefly rings the wrong place while the Look-here line is read.
4. **U12C2-04 (Polish):** Mia's 5-hundreds show-it is very small at 375 px.

## 3. Scorecard (changed parts)
| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Hundreds, Tens, Ones | Strong | OK | Strong | Strong | OK (U12C2-03) | Strong | Strong | OK (U12C2-02) |
| 2 Counting & Skip-Counting | Strong | OK | OK (by-5 tab, C1-09 left for Mr. Lee) | OK (U12C2-01) | OK (U12C2-04) | Strong | Strong | OK (U12C2-02) |
| PV Units 3–4, MG5 Extending (shared player only) | — | — | — | OK (U12C2-01 applies to long show-its) | OK | — | — | OK |

## 4. Findings

### Shared player (Units 1–4, MG5 Extending)

**U12C2-01: Minor. Ask user. Long Check show-its still finish after the voice has said the answer.** Layer 4/5.
- **Where:** `StepFramePlayer.tsx:240-262` (silent show: each step waits `max(1600, estimate) + 900` ms), `MovingPictures.tsx:42-44` (`ShowPlay`), `CountingAndSkipCounting.tsx:71, :74`.
- **Click path:** Explore → Unit 2 → Check Q1 (397, 398, 399, ☐). Type 3100, 3100, tap Look here, type 3100 again.
- **Evidence (my run, Fast, no voice):** the show-it starts with the line (fixed). Steps arrive at 0 s "399", ~1.0 s "1 more", ~4.6 s "10 ones make a ten", ~7.8 s "10 tens make a new hundred", ~11.5 s "400!". The show line ("Watch: 399 and 1 more. 10 ones make a ten. 10 tens make a new hundred. 400!", about 21 spoken words) takes about 8 s at Fast and about 10 s at Normal. The app's own model puts the picture's "400!" at about 13.6 s at Normal. So the voice says "400!" while the picture is still pushing the tens, 3–4 s early. Q3 (490 → 500, 4 steps) lags less, about 2 s. The same happens in any Units 3–4 or Extending show-it longer than 3 steps. Screenshot: `u12-screenshots/r2c-u2q1-show-1280.png`.
- **Who:** the behind student, who hears the answer before seeing why. It is not a blocker, because the picture still plays the whole regroup and stays on screen.
- **Fix options (Mr. Lee):**
  - **(a) Cheap, shared:** when `silentShow`, use a 300 ms hold and a 1000 ms floor instead of 900 / 1600. By the model, Q1's "400!" step then lands at about 10.5 s at Normal, close to the voice. MG5 Extending's Practice `showMs` (`Moves.tsx:935`) uses `stepsMs`, so either pass the same numbers there or leave it (it would only wait a little longer before "Got it").
  - **(b) Fuller (the fixer's option):** the show-it reads its own steps (`voice` on) and the Check's show line becomes "Watch." This matches "Explore animations speak each step". It changes the show text in Units 1–4 and Extending, so the English checker re-checks them.
  - **(c)** Leave it.
  - Recommended: (a) now. Consider (b) at the next full Units 3–4 or Extending pass.

**U12C2-02: Minor. On a phone-width screen the "Look here!" button comes up under the read-aloud bar.** Layer 8 / 4.
- **Where:** `shared/components/CfuPointers.tsx:115-133` (`StuckBox` early button: nothing scrolls it into view when it appears). The panel's bottom padding (`lab-base.css:2116-2118`) only lets the student scroll it up by hand.
- **Click path:** 375×667. Unit 1 → Check Q2 "In 758, what is the 5 worth?". Tap 500, then 5.
- **Evidence:** the button sits at y 520–586 and the fixed bar at y 556–651, so about half the button is hidden behind the bar. Screenshot: `u12-screenshots/r2c-q2-lookbtn-375.png` (same as round 1's `r1-u1-q2-lookhere-375.png`). At 820×1180 (iPad portrait) it is clear of the bar (button bottom 1085, bar top 1112). At 1280×900 it is clear too.
- **Who:** a non-reader on a phone who doesn't scroll. The spoken feedback still says "Look at its place", and the 3rd miss still shows it, so they are not stuck.
- **Fix:** when the early StuckBox first appears, call `scrollIntoView({ block: "nearest", behavior: "smooth" })` on it, with `scroll-margin-bottom: 110px` on `.cfu-look-here-early` so it clears the bar. Shared: every K–5 lab with "Look here!". iPad is the main device, so it is Minor.

**U12C2-03: Polish. A Look-here into a "worth" step briefly rings the wrong place.** Layer 5.
- **Where:** `StepFramePlayer.tsx:224-226` (`shownF = k − 1` when cued), and `HundredsTensOnes.tsx:51-52, :310-311` (worthT → step 7, so the cue shows step 6, the big squares ringed).
- **Click path:** Unit 1 → Check Q2 → 500, 5 → Look here!
- **Evidence:** while "Look here. In 342, the 4 is in the tens place." is read, the picture rings the 3 big squares (step 6's picture) and the list highlights step 7 "The 4 is worth 40.". The rings move to the sticks only when step 7 is read. Screenshot: `u12-screenshots/r2c-q2-cued-1280.png`. The worthH Look-here (to step 6) is fine, because step 5 has no ring.
- **Fix:** only cue (show the step before) when the target step moves pieces. If frames k−1 and k have the same piece positions and visibility (only `ring` changes), set `cued: false` and just read the step. For example, compute `hasMotion(frames[k−1], frames[k])` in the look handler (`StepFramePlayer.tsx:543-552`).

### Unit 2

**U12C2-04: Polish. Mia's show-it (5 big squares + 9 sticks + 9 cubes) is very small on a phone.** Layer 5/8.
- **Where:** `CountingAndSkipCounting.tsx:114` (`crossOneFrames(5)`).
- **Click path:** 375 px. Unit 2 → Check Q2 → Yes (Mia's twin appears) → Yes → Yes.
- **Evidence:** the picture is scaled to about 255 px wide. Cubes are about 3 px, so the single new violet cube is hard to see. Screenshot: `u12-screenshots/r2c-u2q2-mia-show-375.png`. At 1280 and on iPad it reads fine.
- **Fix (optional):** show only the hundred being made. Draw 1 big square with a "500" label in place of the five, or use `crossOneFrames(2)` for the picture while keeping the 598/599 numbers in the words. Or leave it, since phones are not the main device.

## 5. Checked and fine (evidence)
- **One example at a time** (my run, Fast). Unit 1: 342 plays 0–32 s → 304 33–55 s → tab "10 tens make 100" 57–73 s → back to the pair, never more than 1 playing. Unit 2: pair → "By hundreds" → "By fives" → back to "Cross a hundred", never more than 1. Extra tabs play once.
- **Watch first:** the Check unlocks when 342 (Unit 1) or 299 → 300 (Unit 2) ends. A tap outside while locked leaves it playing. Pause then a tap on the locked Check resumes it (`StepFramePlayer.tsx:492-524`).
- **Look-here plays forward in every Unit 1–2 caller.** Each `lookFrom` and the frame shown while cued:
  - 342: hundreds ← intro (blocks then come in with the count); tens ← hundreds; ones ← tens; number ← ones; worthH ← number; worthT ← worthH (U12C2-03).
  - 304: "No tens" ← hundreds; number ← ones.
  - 10 tens: count ← "10 tens." (labels come in with the voice; fixes C1-04's forward case); push ← count; make ← push.
  - 299 → 300: new hundred ← "10 ones make a ten" (seen); "1 more" ← "299".
  - By 10s: push ← "1 more ten"; "310." ← "300.".
  - By fives: hop 1 ← start.
  - Units 3–4 and Extending use the same handler with no per-caller code. Each `lookFrom` there is ≥ 1 or a mid-list step, so "the step before" always exists. A `lookFrom` of 0 just reads with no motion, which is safe. Extending's `StepPlay` show-its pass no `cued`, so they are unchanged.
- **No reused Watch numbers giving answers away:** Q1 461 / Q2 758 / Q3 607 / Q4 14 tens vs 342, 304, 10 tens. Unit 2: 397–401, 198–200 / 598–600, 470–510, 23–43 vs 299 → 300, 280 → 310, 47 → 67. The one remaining overlap is Unit 1 Q4 "What number do 10 tens make?" (its Look-here counts to 100). That question *is* the fact, and the Look-here line itself doesn't state 100, so I agree with leaving it.
- **Practice and Test are unchanged** (no generator touched). No Test file imports `MovingPictures`, so nothing in Practice or Test pairs with the 758 or Mia changes.
- **Fast-Next guard** (`BlockFramePlayer.tsx:196-226`): it only applies on a forward move from a frame with delayed pieces. The old `FramePlayer` (Unit 2 Practice Show me) has no delays, so it is unaffected.
- **Count timing at each speed:** per-word count 585 / 450 / 360 ms vs voice model 614 / 478 / 391 ms (Slow / Normal / Fast). That is close, and the 250 ms per-number gap covers the comma pause.

## 6. Persona walkthrough highlights
- **Guesser, Unit 1 Q2 (758):** taps 500, then 5. Look-here lands on the 4 in 342 (tens). There is no "300" trap line to copy any more. On the follow-up "What is the 7 worth?", the Look-here goes to "The 3 is worth 300." This teaches "hundreds place → hundreds" without giving 700.
- **Behind student, Unit 2 Q1:** 3100 twice → Look here. The picture holds "10 ones make a ten", then pushes the tens into a big square as the voice reads it (fixed). On the 3rd miss, the show-it now moves while the line is read, but "400!" is said about 3 s before the big square appears (U12C2-01).
- **First-timer on a phone:** after the 2nd miss the big "Look here!" button is half under the speed bar (U12C2-02).

## 7. What's working well
- The cued Look-here is a real improvement. The motion that teaches the new hundred is now always seen going forward, in time with the voice.
- The count that lands block by block, with the chart digit after it, now matches the voice closely at all three speeds.
- 758 and 598/599 removed both "the Look-here shows the answer" cases without changing what the Checks teach.

## 8. Rule gaps (proposed; source MG5 Place Value Units 1–2 step player round 2; proposed scope: all K–5 labs with early "Look here!")
1. "When the early 'Look here!' button appears, it scrolls into view above the read-aloud bar." (U12C2-02)
2. "A Look-here only shows the step before (cued) when the target step moves pieces; a step that only changes rings or labels is read in place." (U12C2-03, step-player labs)
3. "A silent show-it's last step lands within about 1 s of its show line ending (check with the reading-time model)." (U12C2-01; scope depends on Mr. Lee's choice of option a or b)

## 9. What I could not check
- A real iPad voice: actual line lengths, and how long the Look-here cue lasts with real speech (headless speech never reported "done", so the cue waited the 6 s cap).
- Reduced motion in the browser (code only; the fixer checked it in the browser).
- A Look-here click-through in MG5 Extending and PV Units 3–4. I checked the code path only. It is the same shared handler, with no per-caller changes.

**Counts:** Blocker 0, Major 0, Minor 2 (U12C2-01 Ask user, U12C2-02), Polish 2 (U12C2-03, U12C2-04). Round-1 items: 15 Fixed, 0 Not fixed. Item 6 is fixed but leaves a known lag (U12C2-01). Item 5 has a small side effect (U12C2-03).
