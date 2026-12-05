# MG2 Unit 7 "Adding Ones to a Number": step round 3, curriculum and design check (2026-12-04)

- **Lab:** MG2 "Add, Take Away, and Make 10" (Grade 1 lab, K–1 audience, iPad, audio-first), Unit 7 only.
- **Round:** step round 3 (the last one allowed). I checked each round-2 fix, then whether the shared changes can hurt other labs, then did a short fresh pass over Unit 7.
- **Grade band assessed:** K–1 (almost all visual and spoken; non-readers; Watch first on the first visit).
- **Files read:** `shared/anim/watchFirst.tsx` (whole), `shared/anim/StepListPlayer.tsx` (whole), `shared/anim/StepFramePlayer.tsx` (`StepCarousel`, plus the full working-copy diff), `shared/anim/player.tsx` (`KEEP_VOICE`, `usePlayer` tap rule), `shared/engine/tryMe.ts` (whole, plus diff), `shared/tts/ReadAloud.tsx` (the "Stop" buttons), `MG2/.../units/AddingTwoDigitOneDigit.tsx` (whole), `MG2/.../diagrams/BaseTenBlocks.tsx:480-580` (the step lists), `admin-glossary/glossaryData.ts:231-254`, the round-2 curriculum, English, merged and fixes reports, and every `sr2-*` screenshot.
- **Searched:** every shell that turns on Watch first (11 labs: MK1–MK4, MG1–MG5 Even/Odd, MG5 Extending, MG5 Place Value). Every place that uses `StepCarousel` (MG5 Extending, 4 units; MG5 Place Value, Units 3–4). Every button label in `math-levels` that contains "Pause", "Stop", ⏸ or ⏹.
- **Not run:** a browser. The fixer's `sr2-*` screenshots cover the main paths, and I traced the code a second time for each claim below.

## 0. Status of the round-2 fixes

| # | ID | Status | Notes |
|---|---|---|---|
| lead | M7C2-02 (Major, shared) | **Fixed, safe for other labs** | `tryMe.ts:58` now treats `⏸` / `Pause` as "playing", as it already did `⏹` / `Stop`. Only buttons with the `btn` class count (`:36`). The only `btn` buttons that read "Pause" are the shared players: `player.tsx:184` `PlayStopButton`, `StepFramePlayer.tsx:290` and `StepListPlayer.tsx:290`. No other lab has a `btn` button whose label contains "Pause" or ⏸. The other "Stop" labels (Read all `ReadAloud.tsx:217`, toolbar `:113`, MG8 "Stop challenge") already matched the old `\bStop\b`, so nothing changed for them. MG11's icon Play/Pause has no `btn` class and no text. Screenshots: `sr2-34-5-playing-no-glow` (no glow while 34 + 5 plays) and `sr2-mg5-ext-u4-...` (MG5 Extending playing, `glow=[]`). |
| 1 | M7C2-01 (Major) | **Fixed** | (a) While the Check is locked, `StepListCarousel`'s outside-tap handler returns early (`StepListPlayer.tsx:512-513`, `lockedRef` from `useWatchFirstActive()`, `:466-467`). A 🔊, "Read all", the note or the page no longer pauses, quiets or ends the pass. (b) The first-0.6 s case: the same early return leaves `chain` set, so the opening play at `:483-485` still starts (`sr2-tap-note-keeps-playing`, `sr2-tap-note-later`). (c) A tap on the locked Check: `WatchFirstGate.remind` (`watchFirst.tsx:171-176`) now calls `ctx.resume()`. `StepListCarousel` registers one (`StepListPlayer.tsx:538-552`). If nothing plays, it plays the open tab's first picture on from its step, with the pass back on. Its end calls `watched()`, so the Check opens (`sr2-locked-check-tap-restarts`: `pauseBtns=1` after the tap). I also traced the edge cases: paused on the last step (it plays that step, then opens); a tap in the first 0.6 s (resume sets `touched` and plays, and the timer then does nothing); "Your numbers" (`noPass`, resumes as "tab"). All are correct. |
| 1, shared | `watchFirst.tsx` resume where nothing is registered | **Safe** | `resume` is `resumeRef.current?.()` (`:94`). Only `StepListCarousel` calls `useWatchFirstResume`, and only MG2 Unit 7 uses that carousel. In the other 10 Watch-first labs the ref stays `null`, so a tap on the locked Check works as before: it says the note and scrolls up. The new context fields are additive. `useWatchFirstActive` returns `false` outside a provider. |
| 1, shared | `StepCarousel` guard (MG5 Extending, MG5 Place Value Units 3–4) | **Safe** | `StepFramePlayer.tsx:435-436, 465`. It only adds an early return to the outside-tap handler while the Check is locked. The first-visit timer (`:449-456`) and `onEnd → watched()` are unchanged, so the first visit still plays and still opens the Check (`sr2-mg5-ext-u4-opening-play-after-early-tap`: a page tap at 0.2 s, and the play still runs). After the Check opens, a tap quiets the voice and ends the pass as before. Note: the working copy of this file also has other changes (`showLine`, extra tabs playing once in the pass). They come from the MG5 Place Value work, not this fixer, and they don't touch the guard. |
| 2 | M7C2-03 | **Fixed** | The `sayKey` effect reads the voice from `speakRef` / `cuedRef`, and its deps are `[sayKey, playing, id, k]` (`StepListPlayer.tsx:146-149, 234-254`). A tap outside during the "Look here" line still quiets the voice, but it no longer cancels the wait. The step acts itself out silently (`sr2-look-tap-during-line-still-acts`: frame full, "10!", 2 + 3 split). |
| 3 | M7C2-04 (Polish) | **Fixed** | Unit comment `AddingTwoDigitOneDigit.tsx:244-253`, carousel doc `StepListPlayer.tsx:430-441`, glossary `glossaryData.ts:236` and `:254`. All match the new rule. |
| 4 | M7E2-01 | **Fixed** | `BaseTenBlocks.tsx:556` "13 is 10 and 3. 10 ones make a new ten." (`sr2-captions`). Check 3b `:182`. Practice `:577`. No "The 10 make" is left in MG2. |
| 5 | M7E2-02 | **Fixed** | `:294`. It is true for every no-new-ten pair: the ones plus the number added stay under 10, so the number added can never fill the ten. |
| 6 | M7E2-03 | **Fixed** | `:229`. |
| 7 | M7E2-04 | **Fixed** | `:505`. It matches the hint and the Watch list. |
| 8 | M7E2-06 / -07 | **Fixed** | `BaseTenBlocks.tsx:570-571`. For 30 + 5 and 30 + 1, step 3 says "No new ten this time." (`sr2-captions`). Practice never draws a number with 0 ones (`drawAddNums`: ones 1–9), so Practice never hits this case. |

**Count:** 8 of 8 Fix items and the lead's item are fixed. None caused a new problem in Unit 7. None of the shared changes can hurt another lab.

## 1. Verdict

**Ready for students.** Every round-2 fix works. The first visit no longer has a trap: taps outside the picture leave it playing while the Check is locked, a tap on the locked Check gets a paused picture moving again, and Pause no longer glows. The shared changes do nothing in labs that don't opt in. I found no Blocker and no Major this round. What is left is one Minor in MG5 (outside this unit) and three Polish items.

## 2. Top changes (none is required before students use the unit)

1. **M7C3-01 (Minor, MG5 labs):** give MG5's `StepCarousel` the same "tap on the locked Check starts it again" resume. Right now only the outside-tap guard was copied over.
2. **M7C3-02 (Polish):** when a pair's right picture was paused, the resume plays the left one instead.
3. **M7C3-03 (Polish, Unverified):** check which button glows after a student's own Pause while the Check is locked. The two `sr2` runs disagree.
4. **M7C3-04 (Polish):** the header comment in `watchFirst.tsx` doesn't mention the two new hooks.

## 3. Scorecard (Unit 7 only)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 7 Adding Ones to a Number | Strong | OK (wording items with Mr. Lee) | Strong | Strong | Strong (stale Keep number is with Mr. Lee) | Strong | Strong | Strong |

## 4. All findings

### M7C3-01: MG5's step player got the lock guard but not the "start it again" on a tap of the locked Check: **Minor (other labs: MG5 Extending, MG5 Place Value Units 3–4)**

- **Layer:** 4 (getting unstuck), 8.
- **Who it hurts:** a first-timer in MG5 who presses ⏸️ Pause on the first example during a first visit, then taps the greyed Check. She hears "Watch the picture first." and the page scrolls up to a still picture.
- **Evidence:** `watchFirst.tsx:94`: `resume` calls only a registered function. `StepFramePlayer.tsx`'s `StepCarousel` calls `useWatchFirstActive` (`:436`) but not `useWatchFirstResume`. So in MG5 the tap on the locked Check does what it did before round 2. This is **not worse** than before, and it is now less likely: Pause no longer glows during play (M7C2-02), and outside taps no longer stop the first play. The student can still get out with ▶️ Play, Next to the end, or a tab.
- **Fix:** in `StepCarousel`, add `useWatchFirstResume(() => { if (reducedMotion() || Object.values(walks).some((w) => w.playing)) return; chain.current = true; setQuiet(false); const id = view === "__pair" ? examples[0].id : view; patch(id, { playing: true }, true); });`. This mirrors `StepListPlayer.tsx:541-552`. It is a shared change, so check the first visit in MG5 Extending and MG5 Place Value Unit 3 afterwards. This can go to the next MG5 round instead of this one.

### M7C3-02: The resume always plays the open tab's LEFT picture: **Polish**

- **Layer:** 4.
- **Who it hurts:** the guesser, on a first visit. He opens the 38 + 5 tab (the pair), presses Play on the right picture ("Ones first"), then Pause, then taps the greyed Check.
- **Evidence:** `StepListPlayer.tsx:546` `const e = t.examples[0];`. The left picture ("Fill the ten") plays from its own step (often step 1), not the picture he paused. Nothing breaks: the left one plays through, which opens the Check, and then the pass hands on to the right one. It is just a different picture from the one he was watching.
- **Fix (optional):** resume the example in the open tab whose step is past 0 and not at the end, if there is one. Otherwise use `examples[0]`. For example: `const e = t.examples.find((x) => { const w = walk(x.id); return w.step > 0 && w.step < x.steps.length - 1; }) ?? t.examples[0];`.

### M7C3-03: Which button glows after the student's own Pause while the Check is locked: **Polish, Unverified**

- **Layer:** 8.
- **Evidence:** the two `sr2` runs disagree. Both tapped ⏸️ Pause at 2.5 s on 34 + 5 step 1. In `sr2-pause-only-stays-paused`, the probe says `glow=[▶️ Play]` at 3.0 s and 9.2 s. In `sr2-locked-check-tap-restarts`, it says `glow=[]` at 3.0 s, while still paused. By the code, the Play/Pause button is "tried" by its node once Pause is tapped (`tryMe.ts:40, 70`). So the glow should skip ▶️ Play and go to Next ▶ (Start over and Back are disabled on step 1). That is neither result, so I can't tell which is real without a run.
- **Why it is only Polish:** the trap this would matter for is now covered by the tap on the locked Check (M7C2-01 part 2).
- **Fix:** none yet. On the next harness run, take one screenshot of "Pause on step 1 during the first visit" and record which button glows. If it is Next, it might be better to let a play/pause button that is now showing ▶️ Play count as untried, so Play glows when the picture is paused. That would be a shared `tryMe.ts` change. **Ask user** whether the glow should point at Play after a pause.

### M7C3-04: The `watchFirst.tsx` header comment doesn't list the new hooks: **Polish**

- `watchFirst.tsx:18-26` describes Shell / Source / Gate, but not `useWatchFirstActive` / `useWatchFirstResume`. They are documented only at their own lines (`:140-160`). Add one line under "Source:", for example: "A step player may also call `useWatchFirstActive()` (don't let outside taps stop it while locked) and `useWatchFirstResume(fn)` (a tap on the locked Check starts it again)". This helps the next builder reuse them.

## 5. Persona walkthrough highlights

- **First-timer, first visit, sound on.** 34 + 5 starts after 0.6 s, even if she taps the page right away. Nothing glows while it plays. She taps the 🔊 on "Watch the picture first": the note is read and the picture keeps going. The steps' reads take turns with it. When 34 + 5 ends, the Check opens and the pass goes on to 36 + 4. If she presses Pause and then taps the grey Check, she hears the note and the picture plays again from its step. No dead end.
- **Guesser, Check 3, second miss.** He taps "Look here!" and taps the page during the line. The 38 + 5 "Ones first" step 2 still acts itself out (silently, since his tap quieted the voice). He sees the frame fill to "10!". Before this round the picture froze at 8 ones and an empty frame.
- **Behind 2nd grader.** "Your numbers" 30 + 5: "Add the ones first." / "The 5 go in." / "No new ten this time." / "3 tens is 30. 30 and 5 is 35." Nothing is said twice and every line matches the picture.

## 6. What's working well

- The tap rules are now clear in one sentence for each phase. Before the Check opens, only the picture's own buttons control it. After the Check opens, a tap elsewhere pauses it. A Look here waits for its line, then acts out its step.
- The shared changes are opt-in and additive. A lab that doesn't register a resume or call `useWatchFirstActive` behaves exactly as before.
- Every round-2 wording fix landed in all three places it appears (Watch list, Check, Practice), with the right numbers and plurals.
- The fixer verified with targeted screenshots, including one in MG5 Extending. That is the right habit for a shared change.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

- **Source: MG2 Unit 7 step round 3; scope: K–5 labs with Watch first and a step player.** "Every Explore player that can be paused during Watch first registers `useWatchFirstResume`, so a tap on the locked Check starts its first example again." (This would have caught M7C3-01.) The round-2 rule proposal (no outside tap may stop the first play while the Check is locked) still stands and is now met by both step players.

## 8. What I could not check

- No browser run this round. I relied on the fixer's `sr2-*` screenshots and traced every claim in code twice. M7C3-03 needs one screenshot to settle.
- Real iPad speech timing (the `whenIdle` wait, up to 6 s, during a Look here or a resume).
- The 5-size screenshot sweep and the full Check help ladder (no layout or Check logic changed in round 2, only text and tap handling).
- Items logged for Mr. Lee were not re-raised, and none got worse: M7E2-05 "new stick" vs "new ten" (still at `AddingTwoDigitOneDigit.tsx:188, 579`); M7C1-04 stale Keep number (seen again in `sr2-look-tap-during-line-still-acts`, "30 + 10" over 38, and in the tiny "30" mid-hop in `sr2-locked-check-tap-restarts`, the same issue); M7C1-05 pass length; M7C1-09/-10/-11; M7E1-08.
