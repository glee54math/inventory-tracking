# MG1 Place Value to 120: Explore animations, curriculum review, round 1

- **Lab:** MG1 Place Value to 120 (`MG1/MG1_PlaceValueTo120Lab.tsx`, `MG1/PlaceValueTo120Lab/`)
- **Round:** 1 of the animation review (focused: the new Explore carousels only, not the whole lab)
- **Date:** 2026-12-01
- **Band assessed:** K–1 (K/1st first-timers + behind 2nd graders, iPad, audio-first)
- **Read:** `math-lab-builder.md` (shared animation kit, "Models paint one concept" rules 1–11, CFU rules), `shared/anim/*`, `diagrams/MovingPictures.tsx`, the `BaseTenBlocks` and `HundredChart` changes, the 4 unit files (Explore + CFU + Practice generators), `anim-round-0-build.md`, the MG1 section of `AllLabs_ExploreAnimations/investigation-2026-12-01.md`, CCSS 1.NBT.1–6.
- **Assumed / not done:** code reading only. No browser harness, no screenshots, no real speech. Timings below are worked out from the step hooks at "normal" speed (1 s per beat).

## 1. Verdict

**Ready after fixes.** The four players teach the right ideas, before → action → after, at about 1 s per item, and none of them shows a CFU answer. The biggest gap: the moving pictures are **silent**. Only the one-line summary under each example can be read aloud, and only when the student taps it. So a student who can't read sees things move but never hears "Next row", "Match the tens" or "The ones stay the same". Next come two gaps: Unit 4 has no moving picture for **adding tens** (one of its four Practice buckets and half its Key Idea), and the Unit 3 "Look here" pointers still go to still pictures and text while a moving picture that teaches the same idea sits just above.

## 2. Top 5 changes

1. **Let the moving pictures talk** (C1-01). At least read each example's summary line aloud once when it starts. Better: say each step's caption as it appears. **Needs the user's decision** (MG2 is silent too).
2. **Add an "Add tens" example to Unit 4's Watch** (C1-02): 34 + 20, the marker goes down two rows while 2 sticks slide in, "44, 54", then "34 + 20 = 54".
3. **Point Unit 3's "Look here" at the Compare carousel** (C1-03): check 2 (71/74) → "42 and 45", check 3 (82/28) → "36 and 63". Add a "53 and 53" tab for check 4.
4. **Show ">" in Unit 3 and fix the turning sign** (C1-04). Both examples are "<", and with reduced motion a ">" would be drawn as "<".
5. **Make the picture show what the words say** (C1-06, C1-07). For 70, draw the empty ones spot on "No cubes. 0 ones." In 10 more and 10 less, light up the cubes and the ones digit on "The ones stay the same."

## 3. Scorecard (the animation work only)

| Unit | 1 Standards | 2 Audience | 3 Arc (Explore↔CFU) | 4 Unstuck (Look here) | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Counting to 120 | Strong | Weak: silent hop, the "Next row" words are text only | OK | OK: no CFU pointer uses the carousel | Strong | Strong | n/a | OK: two charts on one screen |
| 2 Tens and Ones | Strong | Weak: silent | OK | OK: pointers still go to the still builder | OK: "0 ones" step shows nothing | Strong | n/a | OK: 14 and 70 shown twice |
| 3 Comparing | OK: no ">" example | Weak: silent | Weak: the carousel isn't a pointer target (rule 11) | Weak | OK: ">" glyph bug under reduced motion | Strong | n/a | OK |
| 4 Ten More/Less, Adding Tens | Weak: no animated "add tens" (1.NBT.4) | Weak: silent | OK: matches checks 1–3 and the 70 − 30 steps | OK: the "7 tens is what number?" pointer line is off-topic; check 4 has no pointer | OK: colors don't match their parts | Strong | n/a | OK: two charts, both on 46 |

## 4. All findings

### All units (shared kit use)

**C1-01 · Major · Layer 2 (Audience) · Needs the user's decision**
- **Problem:** the moving pictures are silent.
- **Who it hurts:** the first-timer who can't read, on every Explore screen.
- **Evidence:**
  - `Caption` is `aria-hidden`, and every player is `data-tts-skip` (`MovingPictures.tsx:63-69`, `:112`, `:167`, `:210`, `:305`, `:370`).
  - The carousel's summary line is a `ReadAloud` with no `autoPlay` (`ExploreCarousel.tsx:115`). `ReadAloud` reads on its own only with `autoPlay` or `role="alert"` (`ReadAloud.tsx:173`).
  - So no step's words are heard ("Next row.", "Match the tens.", "Go down one row. 1 more stick.", "The ones stay the same.", "3 tens are left: 10, 20, 30."). A non-reader gets the motion and the numbers on the sticks and chart, but none of the words that name the idea.
  - The build report chose this to match MG2 (`anim-round-0-build.md`, "Captions").
- **Fix options:**
  - (a) **Recommended.** Speak each step's caption with the lab voice when auto-read is on, from the players' step change (`sayText`, as Unit 1's "Next number" does). The beats already follow `countStepMs()`, which is matched to the voice speed. Cancel speech on Stop or a tab change.
  - (b) Minimum: read the example's `say` line once at the start of each example's first play (not on every loop).
  - (c) Keep it silent, as in MG2.
  - If (a) or (b), put the speech in `ExploreCarousel` or the shared kit so MK1–MK4 get it too.

**C1-10 · Minor · Layer 8 (Device)**
- **Problem:** tapping a tab stops the carousel and leaves the empty "before" picture.
- **Who it hurts:** the guesser and the first-timer, who tap "70" or "10 less" and see nothing happen until they find ▶️ Play.
- **Evidence:** the tab's `onChange` calls `go(...)` and then `p.reset()` (`ExploreCarousel.tsx:126-132`). `useSteps` with `playing=false` goes back to step −1.
- **Fix:** a tab tap plays that example once and holds its end (`p.play()` with look-once behavior, or a new `playOnce()` in `usePlayer`). This is a shared-kit change, so check MG2's tab behavior matches.

**C1-14 · Polish · Layer 5**
- **Problem:** the first beat after Play looks frozen.
- **Evidence:**
  - `TenMovePlayer`, `TakeTensPlayer` and `CountHopPlayer` use `s = Math.max(0, i)`, so step 0 looks the same as the before picture (step −1).
  - After Play nothing changes for the lead-in plus the first beat: about 2.9 s in Unit 4 (`beat(2)`) and about 1.9 s in Unit 1.
  - A guesser may think it is broken.
- **Fix:** make step 0 do something (pulse the start cell or the sticks), or start the action at step 0.

**C1-15 · Polish · Layer 8**
- **Problem:** Stop goes back to the "before" picture, so a student who stops to look at the answer loses it.
- **Evidence:** `useSteps` resets to −1 when `playing` turns false unless `keepEnd` is on (`timing.ts`).
- **Fix:** Stop holds the current step. This is a shared-kit choice, so decide once for all labs.

### Unit 1: Counting to 120

**C1-12a · Minor · Layer 4 (Getting unstuck) / rule 11**
- **Problem:** the hop animation is not a "Look here" target.
- **Who it hurts:** the behind 2nd grader who misses "What comes after 109?" or "117, 118, 119. What comes next?" twice.
- **Evidence:**
  - Checks 2 and 4 point to `u1-chart` (`CountingTo120.tsx:82`, `:115`): a still chart where only 1 is lit by default.
  - The "Next row" example (27 → 33) shows the same kind of step, 29 → 30 at a row end, moving one box a second, and gives neither 110 nor 120.
- **Fix:** add `spot: "u1-chart-hop"` to the "Next row" example. Point `LOOK.chart` there, with the line "Look here. Count on one box at a time." Leave check 1 (99 → 100) on `u1-jump`, because the "Past 100" example plays 99 → 100 itself.

*No other findings.* The row-end wording is right: "31. Next row." (the row breaks after 30). Not using the CFU's own numbers was the right call.

### Unit 2: Tens and Ones

**C1-06 · Minor · Layer 5 (rule 6: the picture acts out the caption)**
- **Problem:** the "No cubes. 0 ones." step in the 70 example changes nothing on screen.
- **Who it hurts:** the first-timer. This is the 0-ones idea that CFU check 3 asks ("How many ones are in 10?").
- **Evidence:**
  - `BuildPlayer` passes `labels.ones = "total"` and `room.ones = 0` (`MovingPictures.tsx:113`).
  - `BaseTenBlocks` draws the dashed empty-ones box only for `ring === "ones"` or `labels.ones === "count"` (`BaseTenBlocks.tsx:227`).
  - So the step is text only, and the text is not heard (C1-01).
- **Fix:**
  - On the zero step and after it, pass `ring="ones"` to `BaseTenBlocks`, which draws the dashed empty spot.
  - Reserve the ones row from the start, so the picture doesn't grow when the box appears (`room={{ tens, ones: Math.max(ones, 1) }}`, or make `emptyOnes` count toward `room`).
  - Then point `LOOK.presets` (check 3) at this example: give the "70" tab `spot: "u2-presets"`, or a new id.

**C1-12b · Minor · Layer 4 / rule 11**
- **Problem:** the build animation isn't a "Look here" target.
- **Who it hurts:** a student who misses check 5 ("What number is 4 tens and 3 ones?") or check 4 ("6 sticks, what number?").
- **Evidence:**
  - Both point to `u2-blocks`, the still stepper builder (`TensAndOnes.tsx:136`, `:163`).
  - The CFU's show-it counts "10, 20, 30, 40, 41, 42, 43" with moving labels.
  - The "24" example does exactly that: sticks 10, 20, then cubes 21–24.
- **Fix:** add `spot: "u2-build"` to the "24" example. Add a `LOOK.build` ("Look here. Count the sticks by tens. Then count on the cubes.") and use it for checks 4 and 5.

**C1-16 · Polish · Layer 8**
- **Problem:** 14 and 70 now appear twice, as carousel tabs and as "Show 14 / Show 70" buttons a little further down (`TensAndOnes.tsx:246-254`, `:284-295`). The page is longer on an iPad, and the CFU sits under four pictures.
- **Fix:** keep the presets (they are a "Look here" spot), but give them different numbers (e.g. "Show 15 / Show 80"). Or drop them once C1-06 moves the check 3 pointer into the carousel.

**C1-17 · Polish · Layer 6**
- **Problem:** "70 = 70 + 0" is true, but it is an odd first number sentence for a K–1 student.
- **Fix:** none needed for accuracy. If the user prefers, end the 70 example at "70 is 7 tens and 0 ones."

### Unit 3: Comparing Two-Digit Numbers

**C1-03 · Major · Layer 3 / Layer 4 (rule 11: Explore moves the same way as the CFU's show-it)**
- **Problem:** every Unit 3 "Look here" points to a still spot, and the new moving picture is not a target.
- **Who it hurts:** the guesser who misses check 2 (71 vs 74) or check 3 (82 vs 28) twice, and the non-reader.
- **Evidence:**
  - The carousel examples have no `spot` (`ComparingTwoDigitNumbers.tsx:139-145`).
  - `LOOK.rule` goes to `u3-rule`, a one-line text paragraph (`:183-185`).
  - `LOOK.symbols` goes to a still `BlocksPair`, and `LOOK.presets` to three buttons.
  - The CFU show-its count along. The "36 and 63" example acts out exactly check 3's idea (tens and ones swapped: more tens wins), and "42 and 45" acts out check 2's (same tens: look at the ones).
  - Neither example shows a CFU answer (74, 82).
- **Fix:**
  - Give "42 and 45" `spot: "u3-ones"`, and point check 2 there with "Look here. Same tens? Match the ones."
  - Give "36 and 63" `spot: "u3-tens"`, and point check 3 there with "Look here. More tens? Bigger number."
  - Keep check 1 on `u3-symbols`.
  - Add a third tab, "53 and 53" (`ComparePlayer` already handles equal: "Same tens… Same ones too… Use ="), and point check 4 (`LOOK.presets`) at it.

**C1-04 · Minor · Layer 1 / Layer 5 (latent math-display bug)**
- **Problem:** the carousel never shows ">", and the turning sign would draw ">" wrong with reduced motion.
- **Who it hurts:** the procedure-follower, who sees "<" in both examples and in the still default (42/58). Practice asks ">" about half the time, so the student never sees the open side turn to the left number.
- **Evidence:**
  - Both examples have a < b (`ComparingTwoDigitNumbers.tsx:142-143`).
  - `ComparePlayer` draws ">" as a "<" glyph turned 180° by the `pv120-turn-gt` animation (`MovingPictures.tsx:48-51`, `:343-346`).
  - Under `prefers-reduced-motion` the animation is set to `none`, so the glyph stays "<": the sign would be **wrong**.
  - This is latent today only because no example is ">".
- **Fix:**
  - Make the second example "45 and 42" (same tens, then ones; the sign turns to ">").
  - Render the real ">" glyph for a > b, with its own keyframes (e.g. from `rotate(-90deg)` to `0`), so the glyph is right with no animation.

**C1-05 · Minor · Layer 6 (misconceptions)**
- **Problem:** in "36 and 63", 36 has **more cubes** (6 vs 3). That is the trap check 3 and the `reversedDigits` bucket target, but the animation never says why the cubes don't decide.
- **Evidence:** `compareSteps` goes straight from "63 has more tens. 63 is bigger." to the sign (`MovingPictures.tsx:253-255`).
- **Fix:** after the tens glow, add one step that rings 36's cubes with the caption "36 has more ones. Tens come first." (about 2 beats).

**C1-18 · Polish · Layer 5**
- **Problem:** the tens pair off at 0.8 of a beat each, with the same caption, "Match the tens.", on every pair (`MovingPictures.tsx:251`, `:259`). That is a little under the ~1 s per item rule.
- **Fix:** use 1 beat per pair.

### Unit 4: Ten More, Ten Less, and Adding Tens

**C1-02 · Major · Layer 1 / Layer 5 (rule 3; 1.NBT.4 add a multiple of 10)**
- **Problem:** adding tens has no moving picture.
- **Who it hurts:** every persona in the "Add tens" Practice bucket (e.g. "What is 34 + 20?": "How many tens in 20?", then the hop). The behind 2nd grader counts on by ones because they never saw two rows go by.
- **Evidence:**
  - The unit is titled "…and Adding Tens", and the Key Idea says "Adding 20 is 2 tens more" (`TenMoreTenLess.tsx:520-531`).
  - `addMultipleOfTen` and `subtractMultipleOfTen` (with ones, e.g. 45 − 20) are solved on the chart (`:487-516`).
  - The carousel shows only one row (10 more, 10 less) and 50 − 20 with sticks only (`:315-340`).
  - The only multi-ten picture is the still try-it chart: 46 + 20 = 66, one straight arrow, nothing moving.
- **Fix:**
  - Generalize `TenMovePlayer` to `tens` rows: one hop per row, one stick sliding in per row, captions "44.", "54.".
  - Add a fourth tab, "Add tens", with 34 + 20: "34 is 3 tens and 4 ones." → "Add 2 tens. Go down two rows." → "54. The ones stay the same." → "34 + 20 = 54".
  - Use a start that is not a CFU number and not 46, so the try-it default stays different.

**C1-07 · Minor · Layer 5 (rule 6)**
- **Problem:** "The ones stay the same." is never shown in the picture.
- **Who it hurts:** the first-timer. This is the core idea of 1.NBT.5 and of CFU checks 1 and 2.
- **Evidence:** in `TenMovePlayer`, step 2 changes only the caption and marks the end cell (`MovingPictures.tsx:159-176`). The cubes and the ones digit get no highlight.
- **Fix:** on step 2, ring the cubes (`ring="ones"`). Also color the ones digit of 46 and 56 the same in the equation, or underline it in the two chart cells.

**C1-08 · Minor · Layer 4**
- **Problem:** the "7 tens is what number?" pointer says the wrong thing.
- **Evidence:**
  - It uses `LOOK.tens` (`TenMoreTenLess.tsx:113`), which says "Look here. Take away sticks. Count what is left."
  - That spot's highlighted line is "Take away sticks. Count what is left. 50 − 20 = 30."
  - The step asks to count sticks by tens, not to take away. The right moment is in the example ("5 tens. That is 50."), but the voice points at the wrong idea.
- **Fix:** add `LOOK.tensValue = { target: "u4-tens", label: "Explore: Watch, take away tens", say: "Look here. Each stick is 10. 5 tens is 50." }` and use it for that step. Showing 50 does not give away 70.

**C1-09 · Minor · Layer 4 (every CFU part points to Explore)**
- **Problem:** check 4 (94 and 104, "how far apart?", then 114 and 104, "more or less?") has no `look` on either part.
- **Evidence:** `TenMoreTenLess.tsx:260-285` and `compareSteps` at `:159-178`. After two misses there is no pointer.
- **Fix:** point the "how many apart" part to `u4-less` ("Look here. One row up is 10 less.") and the "more or less" part to `u4-column` ("Look here. Down one row is 10 more."). The example's 46/36/56 don't give away 10.

**C1-11 · Minor · Layer 5 (rules 1, 2, 7: role tags and colors)**
- **Problem:** the equation colors don't match the picture's parts.
- **Evidence:**
  - In 10 more, the "+ 10" is violet (`TONE.c`), but the stick that slides in is blue like the others (`MovingPictures.tsx:165`, `:180-188`).
  - The answer 56 is orange, the same as the cubes (the ones), so "56" can look like "the ones".
  - In Take away tens, "2 tens" is orange and "3 tens" violet, but every stick is blue (crossed ones faded with a red ✕) (`:214-225`).
  - No role tags anywhere (Start / + Add / End).
- **Fix:**
  - Draw the arriving stick in violet so it matches "10". It can turn blue when it lands, or stay violet.
  - Make the end number's color match its cell on the chart only, not the cubes.
  - In Take away tens, color "3 tens" and "30" blue (the sticks left), and draw "2 tens" and "20" the color of the crossed-out sticks.
  - Optional: role tags "Start" and "End" over 46 and 56.

**C1-13 · Polish · Layer 3**
- **Problem:** the "10 less" example (46 → 36) never shows landing in the one-digit row, which is the case CFU check 2 (12 → 2) and half the `tenLessCrossing` items ask.
- **Fix:** optional. A second 10-less case such as 15 → 5. This is not needed for the pointer, because "go up one row" transfers.

**C1-19 · Polish · Layer 8**
- **Problem:** two hundred charts on one screen, both starting from 46.
- **Evidence:** the carousel's chart (rows 31–70, 46 → 56) sits right above the try-it chart (1–120, default 46 + 20 = 66, `TenMoreTenLess.tsx:299`, `:369-380`). Two different sentences start at 46 within one screen.
- **Fix:** give the try-it a different default start (e.g. 23 + 20). Rule 10 still holds: every control works at 23.

## 5. Persona walkthrough highlights

1. **First-timer who can't read, Unit 4 "10 more":**
   - The marker slides down a row and a stick slides in. The child sees motion but hears nothing (C1-01).
   - The caption "The ones stay the same" changes while nothing on the picture changes (C1-07).
   - The child learns "it moves down" but not why. On CFU check 1 (47), the 2nd miss brings the Look-here, which replays this example: good motion, still silent unless the child taps the speaker on the yellow line.
2. **Guesser, Unit 3 check 3 (82 vs 28):**
   - Types 28 (more cubes) and 28 again. "Look here" scrolls up to a gray one-line text paragraph (`u3-rule`), not to the "36 and 63" animation above it, which acts out exactly this trap (C1-03).
   - Even that animation doesn't say why 36's extra cubes don't win (C1-05).
3. **Behind 2nd grader, Unit 4 Practice "What is 34 + 20?":**
   - Gets "How many tens in 20?" (2), then counts 35, 36… on the chart. The hint draws a "?" two rows down.
   - Explore never showed two rows passing (C1-02), so the student doesn't connect "2 tens" with "2 rows".

## 6. What's working well

- **No CFU answer appears in any example**, and the new `u4-less` pointer fixes the old mismatch where "10 less" pointed at the "10 more" chart. The Look-here replays one example after the scroll and holds its end (`player.tsx` `playOnceAfterScroll`; the outer `key={ex.id}` keeps the highlight steady).
- **The efficient strategy is the one shown:**
  - Unit 2 counts by tens, then counts on ("10, 20, 21, 22…"), never from 1.
  - Unit 4 moves by rows.
  - Unit 3 compares tens first and only looks at the ones on a tie.
  - The Take away tens example ends with "5 tens − 2 tens = 3 tens", then "50 − 20 = 30". That is the same tens-to-numbers path as CFU check 3's new follow-ups (7 tens → 70, 3 tens → 30, 70 − 30 = 40).
- **Row words are right everywhere:** "After 30, go to the next row" and "101. Next row" (the rows end at 30 and 100). "Go down one row" / "go up one row" matches the CFU nudges and the "why" messages in Unit 4.
- **The step hooks check out (code read):**
  - Every player uses `useSteps` with `reduceJump`, so reduced motion shows the after picture on Play.
  - `room` keeps every picture the same size while items arrive.
  - The `key={ex.id-run}` remount means every play starts from the before picture.
  - No timer leaks were found: `useSteps` clears its timeout on each change.
  - The `useLookHereRequest` → `go(i)` → `lookHere` retry loop (20 × 50 ms) finds the spot after the tab switch.
- **Total play time at normal speed:**
  - Unit 1: about 10 s per example.
  - Unit 2: 24 is about 13 s, 70 about 15 s.
  - Unit 3: about 13 s and 18 s.
  - Unit 4: about 11, 11 and 13 s.
  - These are reasonable for K–1 attention.

## 7. Open question: should the Check wait until the carousel has been watched?

Today the CFU is not gated by the carousel (build report, "No CFU gate"). The rule "gate buttons until seen" (from early-lab Practice: "gray out buttons until the animation finishes once") points toward gating. But `onSeen` fires only after **every** example has played. In Unit 2 or Unit 4 that is a 35–40 s wait, too long for the guesser, and it would teach them to wait rather than watch.

**Recommendation: a light gate, the first time only.**
- On the unit's first visit (`introActive`), keep the CFU's first number pad / Check button grayed, with "Watch first ▶️", until the **first** carousel example has played to its end (about 10–15 s). Or open it as soon as the student taps a tab or Play and that example finishes.
- Under reduced motion, don't gate (there's no autoplay).
- Never gate on later visits, or when the CFU is opened with the "Check for Understanding" button.
- This needs a small shared-kit change: an `onFirstSeen` (or `seenAfter={1}`) in `ExploreCarousel`, so all K–1 labs gate the same way.
- **Needs the user's decision:** (a) light gate as above (recommended), (b) full gate with `onSeen` (every example), or (c) no gate, as in MG2 today.

## 8. Rule gaps (proposed sentences for `math-lab-builder.md`, Shared animation kit section)

- *(Source: MG1 Place Value to 120 animation review, 2026-12-01; scope K–5.)* "Every carousel example that acts out a CFU question's idea carries that question's `spot`; a CFU 'Look here' that points to a still picture or a text line while a carousel example shows the same idea is a gap (rule 11)."
- *(Same source; scope all grades.)* "A sign or label must be correct with no animation: draw the real glyph (`>`), never a turned copy of another glyph, so reduced motion still shows the right symbol."
- *(Same source; scope K–5.)* "Every Practice bucket's core action has a carousel example (e.g. 'Add tens' moves two rows), not only a still try-it picture."
- *(Pending C1-01, scope K–2 if approved.)* "A K–2 carousel speaks: each step's caption is said in the lab voice as it appears (when auto-read is on), paced by the voice speed; captions that change the meaning ('Next row', 'The ones stay the same') must also change the picture."

## 9. What I could not check

- How the moving pictures look on a real iPad, at any size (the marker's CSS slide on an SVG group, the "<" turn, the stick slide-in with `transform-box: fill-box`). No screenshots were taken.
- Real speech timing, and whether speaking captions (C1-01 option a) keeps up at "slow" speed (1.3 s beats).
- How real students respond to an always-looping carousel above the CFU while they answer.
