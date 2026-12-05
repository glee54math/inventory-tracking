# MG2 Unit 7 "Adding Ones to a Number": step round 2, curriculum and design check (2026-12-04)

- **Lab:** MG2 "Add, Take Away, and Make 10" (Grade 1 lab, K–1 audience, iPad, audio-first), Unit 7 only.
- **Round:** step round 2 (re-review of the step-round-1 fixes, then a fresh pass over Watch / Check / Practice).
- **Grade band assessed:** K–1 (almost all visual and spoken; non-readers; Watch first on the first visit).
- **Files read:** `shared/anim/StepListPlayer.tsx` (whole), `shared/anim/player.tsx` (KEEP_VOICE), `shared/anim/watchFirst.tsx`, `shared/engine/ExploreArea.tsx`, `shared/engine/tryMe.ts`, `shared/tts/ReadAloud.tsx`, `shared/lib/lookHere.ts`, `shared/components/CfuPointers.tsx` (Look here button), `MG2/.../units/AddingTwoDigitOneDigit.tsx` (whole), `MG2/.../diagrams/BaseTenBlocks.tsx` (Unit 7 scenes, steps, draw, ranges), the shell's Explore section (`MG2_AdditionAndSubtractionWithin20Lab.tsx:260-310`), the round-1 merged list and fixes, and the `sr1-*` and `explore-open-1280.png` screenshots.
- **Assumed:** the first visit to Unit 7 has Watch first on (`ExploreArea watchFirst=...` at shell `:308`, `requiresIntro: true`), so the Check sits under the picture, locked, until the first example (34 + 5) has played.
- I did not run a browser this round. Every finding below was traced in code, line by line, and checked a second time. The two Majors are backed by code paths plus one existing screenshot.

## 0. Status of the round-1 fixes

| # | ID | Status | Notes |
|---|---|---|---|
| 1 | M7C1-01 | **Fixed** | `StepListPlayer.tsx:159-169`: the drawing comes from what changed. Play, Play again, a tab, the pace and Next all act the step out from its start ("play", new `seq`). A paused jump shows the step's end. Step 1 is no longer special except on first load. On 5 + 38, the start of step 1 (`fillTenDraw` "start" → scene 0, `swapped: true`) is the problem as given, and "play" goes from scene 0 to the swap. Play again (`:280-281`) sets step 0 and playing in one batch, so the swap acts out again. |
| 2 | M7C1-02 | **Fixed, with a new problem (M7C2-03, Minor)** | A Look here pauses, sets `cued`, and holds the step's start (`:540-547`). At +0.7 s `sayKey` is set; `whenIdle` waits for the "Look here" line, then bumps the drawing and reads the step together (`:238-244`). Screenshots `sr1-look-swap-during-scroll` / `-after-read` / `sr1-look-newten-holds-start` agree. New: a tap outside the picture while the "Look here" line is still being read cancels the wait, and the step never acts itself out (see M7C2-03). |
| 3 | M7C1-03 | **Fixed, but caused a new problem (M7C2-01, Major)** | A tap outside the carousel now pauses every playing picture (`:506-522`). On a first visit this pauses the first example while the Check is still locked. See M7C2-01. |
| 4 | M7E1-01 | Fixed | `AddingTwoDigitOneDigit.tsx:65` "Look here. See the empty boxes." → 38 + 5 step 2 (gap marks appear as it is read). |
| 5 | M7E1-02 | Fixed | `:66` → 38 + 5 Fill step 6 "Then add the rest: 3." |
| 6 | M7E1-03 | Fixed | `:67` → 38 + 5 Ones first step 2 "8 needs 2 more to make 10." |
| 7 | M7E1-04 | **Fixed** | `BaseTenBlocks.tsx:515-519`: on a landing problem the split, the hops and "10!" are one `fill` step. 36 + 4 is now 5 steps: Keep / 36 needs 4 more / The 4 fill the ten. 0 are left. / A full ten is a new ten. / end. **Indices re-checked by hand:** Check 4 → `fill` = step 3 ✓; Check 3b → `newTen` = step 4 ✓; Check 4 show-it (53 + 7, start → end) = all 5 steps ✓; Practice landing step 2 Show me (`gap` → `filled`) = the merged step only ✓; landing step 3 Show me (`filled` → `end`) = new ten + end ✓. `fillTenStepRange` still finds a range for every Practice stop pair, because the `filled` scene is the last scene of the merged step. Screenshot `sr1-look-land-36-4-merged-1280.png` agrees. |
| 8 | M7E1-05 | Fixed | `BaseTenBlocks.tsx:549-552`; Check 3 show line `:177`; Practice Show me `:562`. |
| 9 | M7E1-06 | Fixed | `:496-499`; `capTones` keep colors 5 orange / 38 green `:1127-1129`. |
| 10 | M7E1-07 | Fixed | `:566-569` "The 5 go in." for a whole ten first. |
| 11 | M7E1-09/-10/-11 | Fixed | `LOOK.swap`, `LOOK.onesEnd`, the slide caption all as listed. |
| 12 | M7E1-12 | Fixed | `vocabulary.md:148`, `:152`, `:166`, `:167`. |
| 13a | M7C1-06 | Fixed | `StepListPlayer.tsx:382` `before={false}`. |
| 13b | M7C1-07 | Fixed | `:575`: reaching the last step by Next or a bar counts as watched. |
| 13c | M7C1-08 | Fixed | `BaseTenBlocks.tsx:520-527`: with 4 or more hops the result is its own `filled` step. 25 + 9 lists 8 steps (`sr1-own-25-9-820.png`). Check 2b's show-it (gap → filled) now shows split / fill / "24 + 6 = 30.", which matches its "Watch" line. |
| 14 | lint | Fixed | `StoryAnimations.tsx` no longer imports `useSteps`. |
| 15 | color | Confirmed | `sr1-all-steps-38-5-colors-1280.png`. |
| extra | `touched` ref (first-0.6 s tab race) | **Correct** | See section 4, "The touched ref". |

**Count:** 15 of 15 items landed. 13 have no new problem; 2 caused a new one (items 2 and 3).

## 1. Verdict

**Ready after two fixes.** The round-1 player rule is clean and consistent, and the 36 + 4 merge and every index after it are right. But the new "a tap pauses the picture" rule also works on a first visit, before the Check opens. There, any tap on a 🔊 speaker, "Read all" or the page pauses the first example and leaves a K–1 student with a locked Check and a still picture. The glowing button during that example is **Pause**, which points straight into the same trap.

## 2. Top changes

1. **M7C2-01 (Major):** while Watch first is still locked, a tap outside the picture must not pause it, end the opening pass, or quiet it. Also, a tap on the locked Check should start the first example again if it is not playing.
2. **M7C2-02 (Major, shared, all labs):** "no glow while a picture plays" broke when the button became "⏸️ Pause". Pause now glows while the first example plays.
3. **M7C2-03 (Minor):** a tap outside during the "Look here" line freezes the Look here (the step never acts itself out).
4. **M7C2-04 (Polish):** the Explore comment says the pass "stops" when you tap anywhere. With M7C2-01 fixed, the comment and the glossary sentence should say "after the Check opens".

## 3. Scorecard (Unit 7 only)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 7 Adding Ones to a Number | Strong | OK | Strong | **Weak**: first-visit pause (C2-01) and a Look here that can freeze (C2-03) | Strong (stale Keep number is with Mr. Lee) | Strong | Strong | **Weak**: Pause glows during play (C2-02) |

## 4. All findings

### M7C2-01: On a first visit, a tap can pause the first example while the Check is locked: **Major**

- **Layer:** 4 (getting unstuck), 8 (device).
- **Who it hurts:** the first-timer who can't read (K). She is audio-first, so the 🔊 speakers are what she taps most. Also the guesser, who taps the greyed Check area and the page.
- **What happens:** `StepListCarousel`'s document tap listener (`StepListPlayer.tsx:506-522`) pauses every playing picture on any `click` that is outside the carousel and not in `KEEP_VOICE`. `KEEP_VOICE` (`player.tsx:76`) is only `[data-keep-anim-voice], .tts-toolbar, .tts-sound-banner`. Watch first opens only from `watched()`: the end of a played example (`:589`), Next or a bar to the last step (`:575`), or a Look here (`:550`, not reachable while locked).
  - **Taps that pause the first example and leave the Check locked:**
    - the 🔊 on the Watch-first note itself, "👀 Watch the picture first. Then show what you know." (`watchFirst.tsx:144-147`). It is a `ReadAloud`, so its speaker is a `SpeakButton` with class `tts-btn` (`ReadAloud.tsx:138-150`). It sits above the overlay, which starts at `top: 48`. This is the worst one: the note tells the student to watch, and its speaker stops the picture;
    - the 🔊 on the unit goal and the Key Idea (shell `:270`, `:282`), and the "Read all" button (shell `:305`, class `tts-read-all`);
    - the 🔊 on "Challenge: adding 9? …" (unit `:345`) and the "Start with" / "Add" steppers. A stepper also starts "Your numbers", so it is not stuck;
    - any tap on blank page, the heading, or the side list.
  - **Taps that do NOT pause:** the locked Check body (the overlay button is `data-keep-anim-voice`, `watchFirst.tsx:161`), "Turn on sound" / "No thanks", the read-aloud toolbar, and anything inside the picture or its tabs.
  - **The same trap in the first 0.6 s:** an outside tap before the first-visit play starts sets `chain.current = null` (`:511`). The timer at `:483-485` then never starts 34 + 5. The picture sits still on step 1 and the Check is locked.
  - **The trap inside the picture:** the button that glows while 34 + 5 plays is "⏸️ Pause" (M7C2-02, `explore-open-1280.png`). A tap on it gives the same result.
- **Why it matters:** the student can still get out by pressing ▶️ Play, tapping Next to the end, or tapping a tab. Nothing tells her that. A tap on the locked Check says "Watch the picture first." and scrolls to a picture that is not moving (`watchFirst.tsx:136-140`). After a pause on step 2 or later, the glow goes to "⏮ Start over" first (the first untried button, `tryMe.ts`). Start over while paused shows step 1's end, still, and the Check stays locked. If she already tapped the glowing Pause, the Play/Pause button counts as tried, so the glow skips Play and goes to Next. This is not a full dead end, so I rate it Major, not Blocker. But a K–1 student is very likely to sit there, hear "Watch the picture first" again, and call the teacher. Before round 1, this tap only quieted the voice and the example finished and opened the Check (fixes §6, "noticed, not fixed").
- **Fix (the behavior I recommend):**
  1. **While Watch first is locked, a tap outside the picture does nothing to it:** no pause, no end of the opening pass, no quiet. Add `export function useWatchFirstActive(): boolean { return !!useContext(WatchFirstContext)?.active; }` to `watchFirst.tsx`. In `StepListCarousel`, keep it in a ref and return early from `onTap` (`:507`) while it is true. The pause rule then starts once the Check is open, which is when the student really is working in the Check (the reason for answer 5A). A 🔊 read during the lock still takes turns with the step voice, because the step reads wait in `whenIdle` and an interrupted step read just ends.
  2. **A tap on the locked Check gets the picture moving again.** `remind()` should restart the first example if nothing is playing (and say "Watch the picture first."). For example, the source registers a `resume` callback with the watch-first context. `StepListCarousel` resumes the open tab's first example from its current step, or from step 1 if it never started. This covers any other way it got paused, including the student's own Pause.
  3. Optional: on the first visit, if the first example is paused for about 10 s while the Check is locked, the Play button glows (see M7C2-02) and the note says "Press Play." (wording: English checker).
- Not "Ask user": the merged list already allowed "finish the current example silently". This keeps 5A (only one picture moves once the student works in the Check) and removes the trap.

### M7C2-02: The "no glow while a picture plays" rule broke when the button became "⏸️ Pause": **Major (shared, all labs)**

- **Layer:** 8 (device), 4.
- **Who it hurts:** every K–5 student on a first visit, in every lab with a Play picture or a step player. In this unit it is the first-timer: the one glowing button while 34 + 5 plays is Pause.
- **Evidence:** `tryMe.ts` (comment and `update`): "No glow while a picture plays (a '⏹️ Stop' button is showing)" is checked by `/⏹|\bStop\b/.test(label(b))`. Since commit 28fb575 (shared Pause, 2026-12-04) the play button says "⏸️ Pause": `player.tsx:184` `PlayStopButton` default, `StepFramePlayer.tsx:290`, and `StepListPlayer.tsx:285`. So the check never matches and the glow stays on during play. On step 1 of 34 + 5, Start over and Back are disabled, so the glow lands on **Pause**: see the ring around Pause in `step-screenshots/explore-open-1280.png`. The "tried" memory is kept per node and per text, so it does not stop this.
- **Fix:** in `tryMe.ts`, treat Pause as playing: `/⏹|⏸|\bStop\b|\bPause\b/`. Also update the comment ("a ⏸️ Pause or ⏹️ Stop button is showing"). This is a shared change. Spot-check one Play picture in another lab (for example MG2 Unit 2 or MK2) and MG5 Extending's step player: no glow while it plays, and the glow comes back on Play when it stops.
- This came from the lead's shared Pause commit, not the round-1 fixer, but it feeds straight into M7C2-01.

### M7C2-03: A tap outside during the "Look here" line freezes the Look here: **Minor**

- **Layer:** 4 (getting unstuck).
- **Who it hurts:** the guesser at the Check's 2nd miss. He taps "Look here!" and taps again somewhere outside the picture (the page, the Check, the number pad if it is still on screen) while the line is still being read. That is about 1–3 s at Slow.
- **Evidence:** `StepListPlayer.tsx:232-249`. The cued step acts itself out only from inside the `whenIdle` callback of the `sayKey` effect. That effect's deps include `voice`. A tap outside sets `quiet` to true (`:512`, even when nothing is playing), which changes `voice`. The cleanup cancels the pending `whenIdle`, and the re-run returns early at `:233` because `sayKey` hasn't changed. `cued` stays true, so the picture holds the step's START, still, with no read. For "Look here. Watch the ones make 10." that is 8 green ones and an empty frame, the opposite of what the line promised. The student gets out by pressing Play or tapping Look here again.
- **Fix:** read `voice` / `ttsOn` from refs inside the effect, and keep only `[sayKey, playing, k, id]` as deps, so a voice change mid-wait doesn't cancel it. Or, in `onTap`, leave `quiet` alone while any walk is `cued`. With sound off `whenIdle` fires at once, so this only happens with sound on.

### M7C2-04: Comments and the glossary describe the old tap rule: **Polish**

- `AddingTwoDigitOneDigit.tsx:252-253` ("stops when the student taps anywhere else") and the `StepListCarousel` doc comment (`StepListPlayer.tsx:429-431`) should say what the fixed rule does: once the Check is open, a tap outside pauses the picture on its step; before that, taps don't stop it (M7C2-01). Update the "Step-by-step player" glossary sentence the fixer added in `admin-glossary/glossaryData.ts` the same way.

## 5. Persona walkthrough highlights

- **First-timer, first visit, sound on.** 34 + 5 starts. The glowing button is Pause. She taps it, or the 🔊 on "Watch the picture first", which is right above the grey Check. The picture stops on step 1 or 2. She taps the grey Check: "Watch the picture first." The page scrolls to a still picture. The glow is on Start over (or Next). She is stuck until she happens to press Play or Next to the end (M7C2-01, M7C2-02).
- **Guesser, Check 3 second miss.** He taps "Look here!", hears "Look here. Watch the ones make 10.", and the page scrolls. He taps the page to scroll back and keep typing. The 38 + 5 Ones-first picture now holds "8 ones, empty frame" and never fills (M7C2-03).
- **Behind 2nd grader.** "Your numbers" 25 + 9: Fill the ten reads 8 short steps, and "5 of the 9 fill the ten." then "25 + 5 = 30." is said after the cubes land (C1-08 fix works). Ones first has its own controls, and only one picture moves. No new problem.

## 6. What's working well

- The player now has one rule for every step. Play acts the step out, a paused jump shows its end, and a Look here holds the start and then acts it out with the read. The Play-again label logic (`:285`) and the pair hand-off (`:593-596`) are consistent with it.
- The landing-on-a-ten merge makes 36 + 4 one clean move ("The 4 fill the ten. 0 are left."), and every Look-here, show-it and Show me range still lands on the right step.
- Splitting off the result when 4 or more cubes hop means the voice never says a number before the picture shows it.
- The `touched` ref (`:455`, `:472`, `:484`) is right. A tab tap or a "Your numbers" change in the first 0.6 s now wins over the first-visit play. Play, Next, Back and a bar set `chain` to null, so they win too. The only remaining 0.6 s case is an outside tap, which cancels the first play; that is covered by M7C2-01.
- Reduced motion: `StepListPlay before={false}` shows a one-step show-it's end; the carousel starts still, and Watch first is already open (`watchFirst.tsx:50`).

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

- **Source: MG2 Unit 7 step round 2; scope: K–5 labs with Watch first.** "While Watch first is still locked, nothing outside the Explore picture may pause it or end its first play: taps on read-aloud speakers, 'Read all', the note or the page leave it playing; a tap on the locked Check starts it again if it is not playing."
- **Source: MG2 Unit 7 step round 2; scope: all labs (shared `tryMe.ts`).** "When a shared button's label changes (Stop → Pause), update every rule that matches its text (the try-me 'no glow while playing' check)."

## 8. What I could not check

- No browser run this round. M7C2-01 and M7C2-03 are traced in code. The Pause glow is shown in the round-0 `explore-open-1280.png`, and the code it depends on has not changed. Worth a quick harness check after the fix: first visit, tap the note's 🔊 at 3 s. The picture should keep playing and the Check should open when 34 + 5 ends.
- Real iPad speech timing for the Look-here wait (`whenIdle`, up to 6 s).
- MG5 `StepCarousel` has the same first-0.6 s outside-tap case, and its own tap rule only quiets the voice, so it is not trapped the same way. It is not part of this unit.
- Items logged "Not fixed: for Mr. Lee" (M7C1-04 stale Keep number, visible again in `sr1-own-25-9-820.png` "20 + 6" over 25 mid-hop; M7C1-05 pass length; M7C1-09/-10/-11; M7E1-08) were not re-raised; none got worse.
