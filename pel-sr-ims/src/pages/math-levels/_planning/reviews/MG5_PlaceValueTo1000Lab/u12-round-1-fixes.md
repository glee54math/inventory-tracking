# MG5 Place Value to 1000: Units 1–2 step player, round 1 fixes (2026-12-04)

Source list: `u12-round-1-merged.md` (from `u12-round-1-curriculum.md` and `u12-round-1-english.md`). Nothing is committed.

## 1. Summary

All 15 merged items are **Fixed**. Two Polish findings were left alone because the reports recommended leaving them (U12C1-11, U12C1-13). One "for Mr. Lee" note was partly done: Mia's count moved to 598 → 600, and Unit 1 Q4 "10 tens" was left as it is (reasons in §6). The shared player changes are additive. Units 3–4 and MG5 Extending were re-checked in the browser: one example plays at a time, extra tabs play once after the pair, and the watch-first guard still works.

## 2. Items

| # | ID | Status | What changed | Where |
|---|---|---|---|---|
| 1 | U12C1-01 | Fixed | The hundreds step's work line is now "3 hundreds. A big square is 10 tens." (read aloud after the count). No step was added, so every Look-here index is the same. Build 304 gets the same line. | `diagrams/MovingPictures.tsx:274` |
| 2 | U12E1-01 + U12C1-06 | Fixed | Steps now say: "Count by 100s: 100, 200, 300." / "Count on from 300 by 10s: 310, 320, 330, 340." / "Count on from 340: 341, 342." (304: "Count on from 300: 301, 302, 303, 304."). "100s" and "10s" are spoken "hundreds" and "tens" (`BySkip`) and keep their place colors. Look-here lines: "Look here. 342 has 3 big squares." / "… 4 sticks." / "… 2 cubes." | `MovingPictures.tsx:263-306`; `units/HundredsTensOnes.tsx:40-42` |
| 3 | U12C1-02 | Fixed | Check Q2 now uses 758: "In 758, what is the 5 worth?" (options 5 / 50 / 500, answer 50), then "What is the 7 worth?" (700). The chart, show-it blocks (5 sticks), `why`, show line and praise were all updated. No Practice or Test text quoted 735 (searched). | `HundredsTensOnes.tsx:147-186`, comment `:23-26` |
| 4 | U12C1-03 | Fixed | Each block in a count arrives as its number is said. The time is 450 ms per spoken word + 250 ms, after the lead-in words, scaled by the read-aloud speed. "three hundred ten" counts as 3 words. Helpers are `spokenWords`, `countTimes`, and `arrive` (which now takes the times). They are used in Build hundreds/tens/ones, the 10-tens count and the by-100s count. | `MovingPictures.tsx:177-215`, `:247-249`, `:359`, `:518` |
| 5 | U12C1-04 | Fixed (shared) | `StepCarousel` Look-here now follows the MG2 `StepListPlayer` rule. It jumps to the target step with `cued`, so the picture shows the step *before* it, still (no motion, so no reverse push). When the Look-here line is done (`whenIdle`), the picture moves forward into the step as the step is read. New optional props `cued` / `onCued` on `StepFramePlayer`. `cued` is cleared by Play, Next/Back/tap, tab change, watch-first resume and the opening chain. | `shared/anim/StepFramePlayer.tsx:182-183, 223-232, 264-281, 295-297, 433, 540-555, 570-602, 659` |
| 6 | U12C1-05 | Fixed (shared) | A silent show-it (`pace="show"`, `voice` off) no longer waits in `whenIdle` for the Check's show line. Its steps start with the line. The per-step timing is unchanged (see §6 for why the holds were not shortened). This covers all `ShowPlay` show-its (MG5 PV Units 1–4, MG5 Extending). | `StepFramePlayer.tsx:240-262` |
| 7 | U12C1-07 | Fixed | `MiniChart` takes an optional `delay` per place. The digit fades and pops in 600 ms after the last block of that place's count. `ensureStyle()` is now called so the shared `atf-fade`/`atf-pop` keyframes exist on the page. | `MovingPictures.tsx:105-140`, `:275, :292, :305` |
| 8 | U12C1-08 | Fixed (shared) | Reduced motion: pieces appear in place at once, with no transition and no delay. Checked in the browser with emulated `prefers-reduced-motion`: computed `transition-property: none`, delay 0 s, every flat in place right after Next. | `shared/anim/BlockFramePlayer.tsx:79-89, 209` |
| 9 | U12E1-02 | Fixed | "10 tens make 1 hundred" step: the caption is now "10 tens make 1 hundred. 1 hundred is 100." and the work line "10 tens = 1 hundred = 100" is `Quiet` (shown, not read). "10 hundreds = 1000" is `Quiet`. | `MovingPictures.tsx:368-373`, `:528` |
| 10 | U12E1-03 | Fixed | `LOOK.tenTensPush` → "Look here. All 10 sticks move to make 1 hundred." | `HundredsTensOnes.tsx:48` |
| 11 | U12E1-04 | Fixed | "10 tens make a new hundred." in `crossOneFrames` step 4 (so Watch, Sam/Mia show-its and Practice Show me match), plus the Q1 nudge and Q1 show line. | `MovingPictures.tsx:412`; `units/CountingAndSkipCounting.tsx:72, :74` |
| 12 | U12E1-05 | Fixed | Q3 show line → "Watch: 490 and 1 more ten. 10 tens make a new hundred. 500." | `CountingAndSkipCounting.tsx:162` |
| 13 | U12E1-06 | Fixed | `LOOK.crossOne` → "Look here. 299 has 9 tens. 1 more makes 10 tens." | `CountingAndSkipCounting.tsx:38` |
| 14 | U12E1-07 | Fixed | `vocabulary.md` updated with the report's rows, plus: Build step-2 work line, "Count on from N" row, "1 hundred is 100." / Quiet work lines, Look-here wording, Q2 758, Mia 598 → 600. | `_planning/Grade-2/PlaceValueTo1000Lab/vocabulary.md` (Unit 1 rows 14–19, Unit 2 rows 29, 34, 38) |
| 15a | U12E1-08 | Fixed | "1 more ten." in violet (`QC`), then `pv("Now there are 10 tens.")`. | `MovingPictures.tsx:470-475` |
| 15b | U12E1-09 | Fixed | `LOOK.tensAfter` → "Look here. Count by 10s from 300." | `CountingAndSkipCounting.tsx:41` |
| 15c | U12E1-10 | Fixed | `LOOK.oneMore` → "Look here. See the new cube in 299." | `CountingAndSkipCounting.tsx:44` |
| 15d | U12C1-10 | Fixed | Both Watch frame sets are rebuilt when the read-aloud speed changes (`useTtsState().speed` in the `useMemo` deps). | `HundredsTensOnes.tsx:291-292`; `CountingAndSkipCounting.tsx:226-235` |
| 15e | U12C1-11 | Not fixed | This is an option for Mr. Lee, not a change: Watch-first takes ~38 s at Normal. Nothing to apply. | — |
| 15f | U12C1-12 | Fixed | "By 10s to 310" number captions use `<Digits>` (place colors), with `speak` kept as the plain number. | `MovingPictures.tsx:451-456, :466, :495` |
| 15g | U12C1-13 | Not fixed (report's "leave it") | No Explore spot teaches "how many are left". The `why` and nudge carry it. The Look-here line changed with item 10. | — |
| 15h | U12C1-15 | Fixed (shared) | `FrameStage` remembers the frame it last drew. On a forward move, a piece that had a `delay` in the previous frame, has none now, and stays put is drawn with `transition: none`, so a pending delayed arrival can't drop in during the next step. (Changing only `transition-delay` would not cancel a pending CSS transition; removing the transition does.) | `BlockFramePlayer.tsx:196-226` |
| — | "Try one like it" (fixer standing rule) | Already present | The shell is unchanged; `onRetrySame` was already wired in round 0. | — |

## 3. Changed files

- `src/pages/math-levels/shared/anim/StepFramePlayer.tsx` (**shared**: MG5 PV Units 1–4, MG5 Extending all 4 units. The `whenIdle`/`readStep` exports used by MG2's `StepListPlayer` are unchanged, and MG2 doesn't use `StepCarousel`/`StepPlay`.)
- `src/pages/math-levels/shared/anim/BlockFramePlayer.tsx` (**shared**: `FrameStage` is used by `StepFramePlayer` (above) and the old `FramePlayer` (MG5 PV Unit 2 Practice Show me). All new behavior is opt-in (`instant`), reduced-motion only, or only applies after a delayed frame. Frames with no `delay` and no reduced motion behave as before.)
- `src/pages/math-levels/MG5/PlaceValueTo1000Lab/diagrams/MovingPictures.tsx`
- `src/pages/math-levels/MG5/PlaceValueTo1000Lab/units/HundredsTensOnes.tsx`
- `src/pages/math-levels/MG5/PlaceValueTo1000Lab/units/CountingAndSkipCounting.tsx`
- `src/pages/math-levels/_planning/Grade-2/PlaceValueTo1000Lab/vocabulary.md`

Not touched: MG2, `StepListPlayer.tsx`, the other labs, the Shapes and Measurement mockup folders.

## 4. New or rewritten student text

Unit 1 Watch (`buildFrames`, both Build 342 and 304):
- "Count by 100s: 100, 200, 300." (spoken "Count by hundreds: …")
- Work: "3 hundreds. A big square is 10 tens."
- "Count on from 300 by 10s: 310, 320, 330, 340." (spoken "… by tens: …")
- "Count on from 340: 341, 342." / 304: "Count on from 300: 301, 302, 303, 304."

Unit 1 "10 tens make 100" tab: "10 tens make 1 hundred. 1 hundred is 100." (work line "10 tens = 1 hundred = 100" is now silent).

Unit 1 Look-here: "Look here. 342 has 3 big squares." / "Look here. 342 has 4 sticks." / "Look here. 342 has 2 cubes." / "Look here. All 10 sticks move to make 1 hundred."

Unit 1 Check Q2:
- "In 758, what is the 5 worth?" with options 5 / 50 / 500
- why "The 5 is in the tens place. Each ten is 10." / "The 5 is not in the hundreds place. Look at its place."
- show "The 5 is in the tens place. 5 tens are 50."
- praise "Yes! 5 tens are 50."
- follow-up "What is the 7 worth?" with praise "Yes! 758 = 700 + 50 + 8."

Unit 2 Watch:
- "10 tens make a new hundred." (299 to 300 step 4)
- "1 more ten." (violet) "Now there are 10 tens."
- "10 hundreds = 1000" is now silent

Unit 2 Check:
- Q1 nudge "399 and 1 more. 10 ones make a ten. 10 tens make a new hundred."
- Q1 show "Watch: 399 and 1 more. 10 ones make a ten. 10 tens make a new hundred. 400!"
- Q3 show "Watch: 490 and 1 more ten. 10 tens make a new hundred. 500."
- Mia twin: "Mia counts 598, 599, 5100. Is she right?" with:
  - why "599 and 1 more is not 5100. 5100 is much bigger."
  - show "Watch: 599 and 1 more. 10 tens make a new hundred. Not 5100."
  - then "What comes after 599?" (600), with nudge "599 and 1 more makes a new hundred.", why 5100 "That is Mia's mistake. 10 tens make a new hundred.", why 510 "599 and 1 more makes a new hundred.", show "Watch: 599 and 1 more. 600.", praise "Yes! 598, 599, 600."

Unit 2 Look-here: "Look here. 299 has 9 tens. 1 more makes 10 tens." / "Look here. Count by 10s from 300." / "Look here. See the new cube in 299."

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | Pass (exit 0) |
| `npx eslint` on the 2 shared files + the whole `MG5/PlaceValueTo1000Lab` folder | 0 errors (only the usual fast-refresh warnings) |
| `npx vite build` | Pass. The only warning is the existing large-chunk one |
| Test import check | No `*Test.tsx` in the lab imports `pvColors` or `MovingPictures` |
| Generators | None touched (Practice/Test unchanged), so no brute-force run was needed |
| `node scripts/english-check.cjs --grade 2` on the 3 lab files | 162 strings, 0% over 12 words; the same 8 old false "fixed preposition" flags on unchanged Practice lines |
| Opening pass, headless Edge via CDP, Fast speed | Unit 1: 342 → 304 → "10 tens" tab → back to pair. Unit 2: 299 → by 10s → hundreds → fives → back to pair. Unit 3: 253 → 403 → 340 → pair. Unit 4: pair → signs → pair. MG5 Extending Unit 1: pair → 3 tabs → pair. **At most 1 example playing at any moment in all five.** |
| Watch-first guard (harness with `watchFirst`), MG5 PV Units 1 & 2 and MG5 Extending Unit 1 | A tap outside the carousel while the Check is locked leaves the opening play running. After Pause, a tap on the locked Check resumes play. Pass in all three |
| Look-here plays forward | Unit 2 Q1 (3100 twice → Look here): the picture holds "10 ones make a ten" (stacked violet stick), then pushes forward into the big square as the step is read. Unit 1 Q2: holds step 6 (big squares ringed), then moves to step 7 (sticks ringed) |
| Show-it starts with its line | Unit 2 Q1, 3rd miss: the show-it is already playing (Pause button shown, step 1 → 2) while the show line is on screen |
| Reduced motion | Pieces appear in place at once (computed `transition: none`, delay 0) |

Screenshots in `u12-screenshots/` (new ones start with `r1-`; I looked at each):
- Build 342 hundreds step, mid-count (1 big square in, chart still blank) and end (3 squares, "3" in the chart): `r1-u1-342-hundreds-mid-{1280,375}.png`, `r1-u1-342-hundreds-end-{1280,375}.png`
- Check Q2 with 758 after 2 misses, with the "Look here!" button: `r1-u1-q2-lookhere-{1280,375}.png`. At 375 the button sits just under the clipped area, behind the speed bar.
- Q2 Look-here jump into Build 342: `r1-u1-q2-lookjump-cued-{1280,375}.png` and `r1-u1-q2-lookjump-after-{1280,375}.png`. The 375 "cued" shot was taken after the cue had already ended (no voice in headless, so the cue lasts only ~0.7 s). The 1280 one shows the cue.
- Look-here jump that plays forward (Unit 2, 299 to 300): `r1-u2-look-crossone-cued-*`, `-moving-*`, `-after-*` at 1280 and 375
- Show-it mid-play (Unit 2 Q1): `r1-u2-q1-show-mid-{1280,375}.png`
- Reduced motion after Next: `r1-u1-reduced-motion-next-1280.png`

The harness (`u12harness.html` / `.tsx` at the pel-sr-ims root) and its dev server are deleted and stopped. Headless Edge has no speech, so every "read" ran on the no-voice timing (`readStep` falls back after 1.6 s). Timing against a real iPad voice is still unchecked.

## 6. Noticed, not fixed / notes for the next round

- **Show-it holds not shortened (item 6, U12C1-05 option a's second half).** MG5 Extending's Practice Show me uses `stepsMs` (`Moves.tsx:935` `showMs`) to wait for its show-it. Shorter holds would make that wait wrong. With the `whenIdle` wait removed, the show-it now ends sooner than before, so it fits `showMs` better. A long show-it (Unit 2 Q1, 5 steps) still runs past its show line, and the voice says "400!" before the picture reaches 400. Option (b) (the show-it reads its own steps and the Check line becomes "Watch.") would fix that fully. It changes Check text in Units 1–4 and Extending, so it is for the next round or Mr. Lee.
- **Unit 1 Q4 "What number do 10 tens make?"** (English note) still matches the tab's own example. The question *is* the fact "10 tens make 100", so another number would change what it teaches. Left as is. Its Look-here count now starts with the voice (item 5), but the count still ends on the answer.
- **Mia (Q2 twin)** changed from 298/299/2100 to 598/599/5100 so her Look-here (299 → 300) doesn't show her answer. Sam (198 → 200) was already different. The show-it uses `crossOneFrames(5)`: 5 big squares, scaled to fit (`FitWidth`).
- Without a voice, a Look-here cue lasts only `PLAY_AFTER_SCROLL_MS` (0.7 s) before the step moves. With the voice on, it lasts as long as the "Look here" line. This is the same as MG2.
- U12C1-09 and U12C1-14 are for Mr. Lee (merged list). No change.
- Another headless Edge was already listening on port 9333 when I started (a different scratch profile, `edge-prof`). I left it running.
