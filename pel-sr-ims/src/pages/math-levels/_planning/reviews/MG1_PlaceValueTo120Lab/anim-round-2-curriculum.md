# MG1 Place Value to 120: Explore animations, curriculum review, round 2 (re-review)

- **Lab:** MG1 Place Value to 120 (`MG1/MG1_PlaceValueTo120Lab.tsx`, `MG1/PlaceValueTo120Lab/`), plus the shared changes (`shared/anim/*`, `shared/tts`, `shared/engine/ExploreArea.tsx`, `shared/components/KCheck.tsx`) and the MG2 shell and players they touch.
- **Round:** 2 of the animation review (re-review of `anim-round-1-merged.md` / `anim-round-1-fixes.md`).
- **Date:** 2026-12-01
- **Band assessed:** K–1 (K/1st first-timers + behind 2nd graders, iPad, audio-first).
- **Mr. Lee's decisions applied as the standard:** every step caption is spoken (shared, all labs, MG2 too); "Watch first" greys the Check on a unit's first visit until the carousel's first example has played once (K–5).
- **How I checked:** I read the code only. I traced the speech timing by hand through `voice.tsx`, `timing.ts` (`afterVoice`), `player.tsx`, `ExploreCarousel.tsx`, `watchFirst.tsx`, `speechEngine.ts`, `ReadAloud.tsx`, `CfuPointers.tsx` and `KCheck.tsx`. I didn't run a browser and didn't hear real speech. Times below use the default "slow" speed (1.3 s per beat; the voice at rate 0.7).

## 0. Status of last round's fixes

| ID | Status | Notes |
|---|---|---|
| C1-01 + E1-03 Spoken captions | **Fixed, but caused new problems** | Captions are spoken. Sound off, "Read to me: off", no TtsProvider and reduced motion are all handled. Stop, a tab change and leaving the page cut a caption off. Nothing speaks twice: the CFU is muted, and "Read all" skips the captions. New problems: C2-01 (the carousel keeps talking while the student works), C2-02 (the "Look here" replay loses its first caption), C2-03 / C2-04 (MG2 looping pictures), C2-07 (one caption pauses every picture on the page). |
| "Watch first" Check gate | **Fixed in MG1; MG2 only in part** | MG1: wired in all 4 units, opens when the first example finishes, no wait with reduced motion. New issues: C2-05 (MG2 Units 1–6 never wait) and C2-06 (remembered per iPad, not per student). |
| C1-02 Add tens example | Fixed | 34 + 20: two rows, one violet stick per row, "44. 1 more stick.", "54. 1 more stick.", then "34 + 20 = 54". 54 is not a Unit 4 CFU answer. |
| C1-03 Unit 3 Look here | Fixed | Check 2 → "45 and 42" (`u3-ones`), check 3 → "36 and 63" (`u3-tens`), check 4 → "53 and 53" (`u3-same`). No pair is a CFU pair. |
| C1-04 ">" with reduced motion | Fixed | The real ">" glyph is drawn and turns from −90°. With no animation it is still ">". "45 and 42" shows it. |
| C1-05 Why 36's extra cubes don't win | Fixed | New step rings 36's extra cubes: "36 has more ones. Tens come first." It appears only when the smaller number has more ones (`MovingPictures.tsx:328`). |
| C1-06 Empty ones spot for 70 | Fixed | A dashed box is drawn from "No cubes. 0 ones." on, with its room kept from the start. Check 3 points here. |
| C1-07 "The ones stay the same" shown | Fixed | The cubes are ringed on that step and on the number sentence. The ones digit itself isn't colored; I accept this, since the merged list said "e.g.". |
| C1-08 "7 tens" pointer line | Fixed | `LOOK.tensValue`: "Each stick is 10. 5 tens is 50." |
| C1-09 Check 4 pointer | Skipped (reason accepted) | Every Unit 4 example shows "10" and "more"/"less", which are this check's answers. This matches the merged list's condition. |
| C1-10 Tab tap plays | Fixed | `playOnce` plays the example and holds its end. Re-tapping the current tab replays it, because `Segmented` always calls `onChange`. |
| C1-11 Colors | Fixed | The moving ten is violet like "10". The end number is green on the chart and in the equation. In Take away tens, the sticks taken are orange like "2 tens" and the sticks left are blue like "3 tens". |
| C1-12a / C1-12b Pointers to the moving examples | Fixed | Unit 1: checks 2 and 4 → "Next row". Unit 2: checks 4 and 5 → "24". |
| C1-14 First beat looks frozen | Fixed | Step 0 rings the tens/sticks (Unit 4) or puts the marker on the start (Unit 1). |
| C1-16 Repeated 14 / 70 | Fixed | The buttons are now "Show 15 / Show 80". |
| C1-18 Pair pace | Fixed | One beat per pair. |
| C1-19 Two charts on 46 | Fixed | The try-it starts at 23. |
| C1-13, C1-15, C1-17 | Skipped (optional) | Allowed by "fix if small and safe". Not re-reported. |
| E1-01, E1-02, E1-04, E1-05, E1-06 | Fixed | Seen in code and in `vocabulary.md` rows 60 and 74. |

**Totals:** 20 Fixed, 2 Fixed but caused a new problem, 0 Not fixed, plus 1 skip whose reason I accept (C1-09).

## 1. Verdict

**Ready after fixes.** All of round 1's picture and pointer fixes landed and check out, and the captions now really talk. The biggest new problem is where they talk. On every Explore visit, the carousel narrates its whole first pass, about 60–80 s in Unit 4. "Watch first" opens the Check after the first example, so a K–1 student answering "What is 10 more than 47?" hears "34 + 20 = 54… The ones stay the same" from the carousel in between. In MG2, two or three looping pictures on one screen now take turns talking.

## 2. Top 5 changes

1. **Hush the carousel when the student starts doing something else** (C2-01). Any tap in Explore outside the carousel (the CFU, a stepper, a count button) silences the rest of the current pass. The pictures keep moving. Play, a tab or a "Look here" turns the voice back on.
2. **Only one MG2 loop talks at a time, and only the one the student is using** (C2-03). Today Units 4 and 5 interleave captions from 2–3 different problems.
3. **The "Look here" replay waits for the "Look here" line to finish** (C2-02), so its first captions ("10, 20…", "5 tens. That is 50.") are heard, not skipped.
4. **A picture waits only for its own caption** (C2-07), so a CFU show-it no longer freezes while the carousel above it talks.
5. **Remember "Watch first" per student, not per iPad** (C2-06). Decide what MG2 Units 1–6 should wait for (C2-05).

## 3. Scorecard (the changed parts only)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Counting to 120 | Strong | OK: talks now; first pass talks over the try-it (C2-01) | Strong | OK: the replay drops "Start at 27" (C2-02) | Strong | Strong | n/a | OK |
| 2 Tens and Ones | Strong | OK (C2-01) | Strong | Weak: the "24" Look-here replay skips "10, 20", the very idea it points at (C2-02) | Strong | Strong | n/a | OK |
| 3 Comparing | Strong | OK (C2-01) | Strong | Strong | Strong | Strong | n/a | OK |
| 4 Ten More/Less, Adding Tens | Strong | Weak: 4 examples, about 60–80 s of talking while the CFU is open (C2-01) | Strong | OK: the replay skips "5 tens. That is 50." (C2-02) | Strong | Strong | n/a | OK |
| Shared / MG2 | n/a | Weak: MG2 Units 4 and 5 loops talk in turns (C2-03) | n/a | OK: MG2 loop Look-here replays are silent (C2-04) | OK | n/a | n/a | OK: show-its pause behind captions (C2-07) |

## 4. All findings

### Shared kit (affects MG1 and MG2)

**C2-01 · Major · Layer 2 (Audience) / Layer 8 · new, from C1-01**
- **Problem:** the carousel narrates its whole first pass, whatever the student is doing. "Watch first" opens the Check after example 1. Examples 2–4 keep talking while the student answers, types, or uses the steppers and count buttons below.
- **Who it hurts:** the first-timer who can't read and the guesser, on every MG1 unit (and MG2 Unit 7). For an audio-first student, the only voice on the page is talking about other numbers while they answer. The CFU questions don't read themselves; only the feedback does (`KCheck.tsx:450`, `:612`).
- **Evidence:**
  - `usePlayer` turns talking on at mount (`talk` = true, `player.tsx:213`).
  - `ExploreCarousel` hushes only when the loop wraps back to example 1 (`ExploreCarousel.tsx:111-116`).
  - `StepSay` skips a caption only while *other* reading is playing (`voice.tsx:88`). As soon as the student's feedback, the count-along "10, 20…" (`TensAndOnes.tsx:214`, `CountingTo120.tsx:193`) or the "Next number" voice ends, the next caption starts.
  - The result is interleaving: "20" / "Go down one row." / "30" / "54. The ones stay the same."
  - Unit 4's pass is 4 examples of 5–6 steps at 2 beats each, about 60–80 s with speech. Every new Explore visit starts talking again (talk resets on mount).
- **Fix:**
  - In `ExploreArea`, listen for `pointerdown` (capture) outside any carousel. Mark the carousel root with `data-anim-carousel`.
  - On such a tap, broadcast a "hush" that each `ExploreCarousel` applies with `p.hush()`.
  - `play`, `playOnce` and `playOnceAfterScroll` already turn talking back on.
  - Optional: also hush when the "Watch first" gate opens. The student has watched example 1 and is now free to work.

**C2-02 · Minor · Layer 4 (Getting unstuck) · new, from C1-01**
- **Problem:** a CFU "Look here" replays the example, but its first caption or two are skipped, because the "Look here" line is still being read.
- **Who it hurts:** the behind 2nd grader who missed twice. Unit 2 checks 4 and 5 ("Look here. Count the sticks by tens. Then count on the cubes.", about 4.5 s) replay "24", but "Let's build 24", "10" and "20" fall inside that line. The child hears only "22, 23, 24…". The tens count the pointer is about is silent. The same goes for Unit 4's "Each stick is 10. 5 tens is 50." (about 4 s), which hides the example's "5 tens. That is 50."
- **Evidence:**
  - The "Look here" button calls `sayText` (`CfuPointers.tsx:124`).
  - The carousel starts 700 ms later plus a 900 ms lead (`player.tsx:242-246`, `timing.ts` lead).
  - `StepSay` drops a caption while non-caption speech is playing (`voice.tsx:88`), and `afterVoice` doesn't wait for non-caption speech (`voice.tsx:43`), so the step moves on silently.
- **Fix:** in `usePlayer.playOnceAfterScroll`, after the 700 ms, poll until `getState().playingId === null` (at most about 6 s) before `setPlaying(true)`. This covers MG2's Play pictures too.

**C2-07 · Minor · Layer 8 · new (the fixer's "Noticed" item, now with an effect)**
- **Problem:** while any caption is being read, every moving picture on the page waits, including a CFU show-it lower down (`timing.ts:225-234`, the global `animVoiceBusy`).
- **Who it hurts:** a guesser who gets a CFU question wrong twice during the carousel's first pass (MG1) or the loops' first pass (MG2). The show-it stalls step by step. In MG2, `PlayShowOnRight` treats the picture as finished after 2.2 s with no change (`KCheck.tsx:32`, `:58-64`), so a stall of 2.2 s or more brings the next question in mid show-it.
- **Fix:**
  - Scope the wait. `SpeakSteps` gives its subtree an id. `StepSay` speaks with id `anim-step-{scope}-…`. `useSteps` reads the scope from context and waits only while a caption with that scope is speaking.
  - The CFU's `SpeakSteps on={false}` scope then never waits.

**C2-06 · Minor · Layer 3 (Arc) · new, from the Watch-first fix**
- **Problem:** "seen" is saved per device (`watchFirst.tsx:30-38`, key `mathlab.watchFirst.MG1:unitId`), not per student. On a shared classroom iPad, the second student never gets "Watch first". A student who passed on another iPad must wait again when they open "Check for Understanding" here.
- **Fix:** add the student's id to the key. The shell has `useStudentContext()` (`MG1_PlaceValueTo120Lab.tsx:385`), so pass it as `watchFirst={`MG1:${studentId}:${unit.id}`}`. Do the same in MG2.

**C2-08 · Minor · Layer 8 · Unverified (needs a real iPad)**
- **Problem:** on iPad Safari, speech that doesn't start from a tap may be blocked. A student who turned sound on yesterday doesn't see the sound banner today. The carousel's first caption then starts from a timer.
- **The risk:** if Safari drops that utterance without any `end` or `error` event, `playingId` stays set (`speechEngine.ts:257`). Every step then waits the full 8 s extra (`timing.ts:224`): the carousel crawls, and "Watch first" takes over a minute.
- **Fix (safety net):** if an utterance's `onstart` hasn't fired within about 1.5 s, call `finish()`. Also cap the per-caption wait at an estimate (about 0.5 s per word ÷ rate) instead of a flat 8 s. Kept out of the top list until checked on a device.

**C2-09 · Polish · Layer 2**
- **Problem:** the "👀 Watch first." note isn't spoken, and taps on the greyed Check do nothing (`pointerEvents: none`, `watchFirst.tsx:92`). A non-reader who scrolls down and taps sees no response.
- **Fix:** make the greyed area a big tap target that says "Watch first." and scrolls to the carousel. It should not auto-read, which would cut a caption.

**C2-10 · Polish · Layer 8**
- **Problem:** the glossary and builder text say the gate takes "about 10–15 seconds". At the default "slow" speed with speech, the first examples take about 12 s (Unit 1), 17 s (Unit 2), 20 s (Unit 3) and 17 s (Unit 4).
- **Fix:** say "about 15–20 seconds" in `glossaryData.ts:234`.

### Unit 2 / Unit 3 (MG1)

**C2-11 · Polish · Layer 4**
- **Problem:** `LOOK.rule` (`u3-rule`) and the `u2-presets` spot are no longer the target of any check. They are dead pointer spots; that's harmless, but a later fixer may point at them by mistake.
- **Fix:** remove `LOOK.rule` from `ComparingTwoDigitNumbers.tsx:30`, and leave a comment on `u2-presets` that nothing points there.

### MG2 (shared-change regressions)

**C2-03 · Major · Layer 2 / Layer 8 · new in MG2, from C1-01**
- **Problem:** `ExploreArea` now makes every looping picture say each caption once (`ExploreArea.tsx:294`, mode "once"). Where 2–3 loops are on screen together, they talk in turns about different problems:
  - Unit 5 "Past 10": `GetToTenPlayer` 13 − 6 and `CountUpTo` 12 − 8, plus the Keep/Break picture, at `FluencyFactsWithin20.tsx:398-427`.
  - Unit 4: `PutTogetherPicture` and `CompareLoop` (`PutTogetherCompareWordProblems.tsx:302`, `:374`).

  All of those pictures pause while any one talks (C2-07), so the motion stutters too. When the loops mount together, the last one to start cuts off the others' first caption. `StepSay` only skips over *non*-caption speech (`voice.tsx:88`), so caption-on-caption interrupts. The cut caption is already marked "said" (`voice.tsx:90`) and is never repeated. The fixer's note says "the first to speak wins"; the code says the last one wins.
- **Who it hurts:** the MG2 first-timer who can't read. They can't tell which picture is talking.
- **Fix:**
  - Default `ExploreArea`'s wrapper to `on={false}`.
  - In MG2, wrap each loop in its own `<SpeakSteps on={touched} mode="once" resetKey={numbers}>`. `touched` turns on when the student changes that picture's numbers or taps it. The top picture of each unit or mode starts on.
  - In `StepSay`, don't interrupt another picture's caption: treat any `anim-step` speech from a different id as "busy" and try again on the next render.

**C2-04 · Minor · Layer 4 · new in MG2**
- **Problem:** in MG2 Units 1, 2 and 5 (loops under `ExploreArea`'s "once" mode), a CFU "Look here" replay is silent. Its captions were already "said once" when the unit opened, and the `spoken` set only resets with `unit.id`.
- **Examples:** `CountingOnAndBack.tsx:378-382` (`lookRun`), `FluencyFactsWithin20.tsx:317-328` (`takeRun`).
- **Who it hurts:** the student who missed twice: the moment the spoken captions are most needed.
- **Fix:** wrap the looked-at picture in `<SpeakSteps on mode="always" resetKey={lookRun}>` while a Look-here run is set (or put the look run in the outer `resetKey`).

**C2-05 · Minor · Layer 3 · Needs the user's decision**
- **Problem:** in MG2, "Watch first" only waits in Unit 7. Units 1, 2 and 5 loop, and Units 3, 4 and 6 need a Play tap, so no source registers (`watchFirst.tsx:151`: `active` needs `sources > 0`). The shell still passes `watchFirst` (`MG2_AdditionAndSubtractionWithin20Lab.tsx:304`), which reads as "done".
- **Options:**
  - (a) Loops register too, and count as watched after one full cycle of the top loop (`useRun` would need an "on cycle done" signal).
  - (b) Play-tap units auto-play their first example once on a first visit, then register.
  - (c) Leave MG2 Units 1–6 ungated, as today, and say so in the builder rule ("a unit with no autoplay carousel doesn't wait" is already there).

**MG2 regression checks that passed:**
- `useSteps` is the same as the old `AnimKit` copy, except for the voice wait.
- The Play, Stop and Look-here behavior of Units 3, 4, 6 and 7 is unchanged with the shared `usePlayer`. Unit 4's Look here now sets `lookOnce`, which Unit 4 never reads, so it's harmless.
- No double speech: no MG2 Explore line has `autoPlay`; Unit 7's "Pick a way" speaks only when nothing is playing (`AddingTwoDigitOneDigit.tsx:413`); every CFU uses `CheckSequence` (muted).
- Practice "Show me" has no `SpeakSteps`, so it stays silent and its "Got it" timing is unchanged.

## 5. Persona walkthrough highlights

1. **First-timer, MG1 Unit 4, first visit (sound on):**
   - The carousel says "46 is 4 tens and 6 ones… 10 more. Go down one row… 46 + 10 = 56." That's good: the idea is heard with the picture.
   - The Check lights up. The child types 57 for "10 more than 47" and hears "Yes!".
   - The carousel is now on "Add tens" and says "Add 2 tens. Go down two rows… 34 + 20 = 54." while question 2 ("10 less than 12") appears.
   - The child hears "54" and "two rows" while looking at 12 (C2-01).
2. **Behind 2nd grader, MG1 Unit 2 check 5, two misses:**
   - Taps "Look here!" and hears "Look here. Count the sticks by tens. Then count on the cubes."
   - The page scrolls and "24" replays, but "10, 20" fall under that line and are silent. The child hears "22, 23, 24" (C2-02).
   - The sticks still show their 10 and 20 labels, so a looker can recover; a listener can't.
3. **Guesser, MG2 Unit 5 "Past 10", first open:**
   - Three pictures start together. One caption is cut at once.
   - Then "13. Take away 3." / "Start at 8." / "10 and 3 make 13." come in turns, from different pictures, with each picture freezing while another talks (C2-03).

## 6. What's working well

- **All round-1 picture fixes landed and are mathematically right:**
  - The "36 has more ones. Tens come first." step appears only when the smaller number has more ones.
  - The ">" glyph is right with no animation.
  - The add-tens example moves one row and one violet stick at a time.
  - The 0-ones spot is reserved from the start, so nothing jumps.
- **No CFU answer appears in any pointed-at example:** 54, 45/42 and 53/53 are not CFU pairs. "Watch 70" teaches 0 ones by analogy without naming check 3's number.
- **The speech plumbing is careful:**
  - It respects sound off, "Read to me: off" and no-TtsProvider.
  - The CFU is muted, and "Read all" can't read the captions (they are `aria-hidden` inside `data-tts-skip`).
  - A step lasts its time or its speech, whichever is longer, with an 8 s cap. Repeated captions ("Look at the tens.") are said once.
  - Stop, a tab change and leaving the page cut speech off. The CFU's always-off `SpeakSteps` can't cut the carousel above it (`voice.tsx:56-66`).
  - Reduced motion: only the before and after captions are said, and there's no gate.
- **The "Watch first" gate is light and safe:** it opens on the first finished example (any tab counts). It's inert and greyed rather than hidden, so nothing remounts when it opens.
- **Tapping a tab replays that example (C1-10)**, including the current tab.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`, "Shared animation kit")

- *(Source: MG1 Place Value to 120 animation review round 2, 2026-12-01; scope: all labs with spoken captions.)* "Only one moving picture talks at a time: the one the student is watching or last touched. A carousel goes quiet as soon as the student taps anything else in Explore, and talks again on Play, a tab or a Look here."
- *(Same source; all labs.)* "A Look-here replay starts after the Look-here line has finished, so the replay's first captions are heard."
- *(Same source; all labs.)* "A picture waits only for its own caption. A CFU show-it never pauses for an Explore caption."
- *(Same source; K–5.)* "'Watch first' is remembered per student (the key includes the student id), not per device."

## 8. What I could not check

- Real speech on an iPad: whether timer-started captions are blocked without a tap (C2-08), the real caption lengths at "slow", and voices that send no word timings.
- How the interleaved voices actually sound to a K–1 child (C2-01, C2-03). These findings come from code timing, not from watching children.
- Screens at iPad sizes. There were no screenshots this round. The greyed Check and its note above the number pad haven't been seen.
