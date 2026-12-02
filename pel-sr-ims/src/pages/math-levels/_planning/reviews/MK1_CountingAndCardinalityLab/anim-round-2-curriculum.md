# MK1 Counting and Cardinality: Explore moving pictures, curriculum re-review round 2

- **Lab:** MK1 Counting and Cardinality (all 4 units): the Watch carousels, the new "Look here" pointers on every Check question, the rewritten Explore text, and the Unit 4 line-up changes in Practice and the Test
- **Round:** anim round 2 (re-review), 2026-12-02
- **Grade band assessed:** K–1 (Kindergarten first-timers, non-readers, iPad, audio-first; captions are spoken, a count says only the newest number)
- **Inputs:** `anim-round-1-merged.md` (Mr. Lee's 3 decisions), `anim-round-1-fixes.md`, my `anim-round-1-curriculum.md`; code in `MK1/CountingAndCardinalityLab/` (diagrams, units, the MK1 shell), `shared/anim/Equation.tsx`, `shared/anim/NumeralTrace.tsx`; shared `KCheck.tsx` and `CfuPointers.tsx` were read but are unchanged.
- **Type check:** `npx tsc --noEmit -p tsconfig.app.json` from `pel-sr-ims`: passes, no errors.
- **Not done:** no browser run, no sound heard. Timings are worked out from the step waits at the normal read-aloud speed (1 beat = 1 s). Steps also wait for their caption to finish being spoken, so real times are a little longer.

## 0. Status of last round's fixes

| ID | Status | Notes |
|---|---|---|
| C1-01 Look here on MK1 Checks | **Fixed, but caused new problems** | Every Check question now has a pointer (Unit 1: 5, Unit 2: 5, Unit 3: 6, Unit 4: 7). The try-it start values that matched answers were changed (U3 8 → 10; U4 6/4 → 5/3). Some pointers go to a spot that doesn't teach the question, take too long, or say the answer: C2-02 to C2-08. |
| C1-02 Unit 1 new ten + count by tens | Fixed | "Start at 57" (58, 59, "60! A new ten.", 61) and "Count by tens" (60 → 100) on the unit's own ten-frames. Fits K.CC.1 (see Unit 1 below). |
| E1-06, E1-07, E1-08 older text to K English | **Fixed, but caused a new problem** | Wording is the English checker's. One rewritten Unit 1 line still says "29, then 30", Check question 1's answer (C2-01). |
| E1-01 + C1-07 move on "Move them." | Fixed | `MovingPictures.tsx` CountMovePlayer: line until "9 in all", circle from "Move them.", scatter from the 2nd "Move them.", "Still 9." after it lands. |
| C1-08 count around the circle | Fixed | Ringed start, "Count again. 1." … 9, "Stop where you started. Still 9." Makes the Watch first wait longer (C2-05). |
| C1-05 numeral 4 from the top | Fixed | `NumeralTrace.tsx` line 20: `M30 8 L6 66 L56 66 M42 8 L42 92`. |
| C1-03 colored words | Fixed (partly, as allowed) | U1 Check and Practice numbers colored like the picture; U3 "one more" colored; the one-color pictures are noted in LAB_STATUS. |
| C1-09 Group B has more / the same | Fixed | "3 and 6" (Group B has more, Group A has **FEWER**) and "5 and 5" ("They are the same.", 5 = 5). |
| C1-10 Group A / B names, dotted extras | Fixed | Practice and Test line-up pictures say Group A / Group B; carousel extras are dotted until counted. |
| C1-11 Test rows of 5 | Fixed | `ComparingGroupsAndNumeralsTest.tsx` MatchingRows `cx(i)` gap after every 5th. |
| C1-14 FEWER show-it matches the carousel | Fixed | Show-it is the lined-up rows (7 and 4), "Group B runs out first." |
| E1-02 key sentences | Fixed | |
| E1-05 ">" label | Fixed | See "The '>' wording" below. |
| E1-09, E1-10, E1-11 | Fixed | "Find the group with fewer." / "Count on from 9." / show-it rewritten. |
| C1-04 violet ring on a full frame | Fixed | |
| C1-06 soft ring in the counter's own color | Fixed | |
| C1-12 count tags at row ends | Fixed | |
| C1-13 dot past the edge | **Fixed, but caused a new problem** | [214, 92] is inside now. The new 6th spot [330, 100] (for "3 and 6") ends 4 px below the stage (C2-11). |
| E1-03, E1-04, E1-12 | Fixed | Vocabulary file has no stray tags; ">" note says "is more than". |

**Totals:** 26 Fix items: 23 Fixed, 0 Not fixed, 3 Fixed but caused a new problem.

## 1. Verdict

**Ready after small fixes.** No Blocker or Major findings. The new examples teach what the Checks ask (Unit 1 now shows a new ten and counting by tens; Unit 4 shows Group B winning and "the same"), and the Unit 3 recount is now a real model of "still 9". What's left is tuning the new "Look here" pointers. Three of them point to a spot that doesn't teach the question. Three reach their key line in about 7 seconds instead of 5. One says the answer ("The same."). Also, one Unit 1 Explore line prints the first Check answer ("29, then 30").

## 2. Top 5 changes

1. **Unit 1: change "29, then 30." under the try-it to "59, then 60."** (C2-01). As it is, the line above the Check prints and reads aloud Check question 1's answer.
2. **Point each "Look here" at the example that teaches its question** (C2-02, C2-03, C2-08). Unit 1's "Start at 38, count on 3" should go to "Start at 57", not to "Start at 6". Unit 2's 2-vs-5 question should open the 2 & 5 pair. Unit 4's 9-vs-10 question should go to "Just the numbers".
3. **Start the slow pointers closer to their line** (C2-06). For Unit 4 FEWER, start at "Group B has more." For Unit 3 "We moved them!", start at the scatter move. Each then reaches its line in about 2 seconds, not 7.
4. **Unit 4 question 1's "Look here" shouldn't say "The same."** (C2-07). That is the answer button's label.
5. **Unit 3: shorten the ~25-second Watch first wait** (C2-05). Put the "4" example first; the pointers stay on the "9".

## 3. Scorecard (changed parts only)

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Counting On | Strong (K.CC.1 by ones and tens to 100, K.CC.2) | Strong | OK: "29, then 30" printed; Q4 pointer goes to the wrong example | OK | OK: counted dots turn back blue in "57" | Strong | OK | OK |
| 2 Writing Numerals | Strong | Strong | OK: look-alike pointer doesn't teach the tell | OK | Strong (4 from the top) | Strong | OK | OK |
| 3 How Many? | Strong | Strong | OK: "move" pointer about 7 s; one-more pointer needs 10 taps first | OK | Strong (recount around the circle) | Strong | OK | OK: about 25 s Watch first |
| 4 Comparing | Strong (more, fewer, the same) | Strong | OK: Q1 pointer says the answer; Q3 about 7 s; Q5 goes to a different strategy | OK | Strong | Strong | OK | OK (one dot 4 px past the edge) |

## 4. All findings

### Unit 1: Counting On and Counting Forward

**Standards check (asked by the caller).** K.CC.1 asks students to count to 100 by ones and by tens. The carousel now shows:
- counting on by ones inside a ten (6 → 10, 3 → 10)
- counting on across a ten (57 → 61, with the full frame blinking at 60)
- counting by tens to 100 (60 → 100)

The try-it's Tens mode counts 0 → 100 by tens. The Check's numbers are 30, 21, 30, 50 and 39–41. None of them is a number the carousel calls out. The carousel does start at 60, not 10, so a student never sees 10, 20, 30 … said in the carousel. That is fine, because the try-it's Tens mode starts at 0. "Start at 57" also models K.CC.2 (count forward from a given number), which is the same task shape as Check question 4.

**C2-01 · Minor · Layer 3 — the try-it line prints Check question 1's answer**
- *Who it hurts:* the guesser. Check question 1 is "What comes after 29?". The line right above the Check says "After 9 comes a new ten. 29, then 30." It is also read aloud with Read all.
- *Evidence:* `CountingOnAndForward.tsx` line 261. The old text had "like 29 then 30" too, but the rewrite for decision 3 kept the same pair and made it stand out more. The file's own comment (lines 19–23) says the Explore avoids the Check's answers.
- *Fix:* "After 9 comes a new ten. 59, then 60." This matches the Watch example and is not a Check answer.

**C2-02 · Minor · Layer 3 — the "Count on 3 more from 38" pointer goes to an example that doesn't cross a ten**
- *Who it hurts:* the behind 2nd grader who says "39, 30" or "39, 310". Their miss is at the crossing, but "Look here" opens "Start at 6" (6 → 10, inside one frame).
- *Evidence:* `CountingOnAndForward.tsx` line 127 `look={LOOK.countOn}`. The "Start at 57" example (line 156) is the same task shape: start, count on 4, and cross a ten.
- *Fix:* use `look={LOOK.newTen}` on question 4. Keep `LOOK.countOn` for the "count by ONES after 20" half of question 2.

**C2-09 · Polish · Layer 5 — the colors in the carousel examples don't match**
- *Evidence:*
  - In "Start at 6" (CountOnFramePlayer), the counted-on dots stay orange, and the full frame rings violet with a violet "10".
  - In "Start at 57" (CrossTenPlayer), each new number pops as an orange dot. Once the next number pops, it turns blue like the start dots. At 60, the full frame blinks with an orange outline (`TenGroups` `blinkFrame` uses `targetTone` "b"). The caption's 60 is orange.
  - So within one carousel, "the frame is full" is violet in one example and orange in the next.
- *Fix (optional):* pass `targetTone="c"` to the "60!" blink so a full ten is violet everywhere. Keeping 58–60 orange would need a "counted from" option on `TenGroups`; skip that unless it's cheap.

**C2-12 · Polish · Layer 3 — the frame labels show 30 and 50**
- *Evidence:* both new players use `TenGroups labels`, so "10 20 30 40 50 …" print under the full frames. The comments in the file say the examples avoid 30 and 50.
- *Fix:* none needed. The labels are the decade chain the unit teaches, and no "Look here" line names 30 or 50 as an answer (this is the user-approved 2026-11-26 exception). Correct the comment at lines 19–23 so a later reviewer isn't misled.

**C2-13 · Polish · Layer 4 — in the 3-number count-on, the pointer can come after one miss**
- *Evidence:* `units/KCheck.tsx` CountOnCheck. The pointer counts misses for the whole question (`useCfuPointers` key "q"). The "show it" picture counts misses per number (`wrong` resets after each right number). So one miss on 39 and one miss on 40 bring "Look here!" while the nudge is still on its first rung. This doesn't hurt anyone: the pointer comes a little early, not late.
- *Fix:* none needed. Or call `ptr.record` only when `wrong >= 1` for the current number.

### Unit 2: Writing and Matching Numerals

**C2-03 · Minor · Layer 3 — the look-alike pointers don't teach the tell, and question 3 lands on the wrong pair**
- *Who it hurts:* the first-timer who mixes up 2 and 5.
- *Evidence:*
  - Questions 2 (6 or 9) and 3 (5 or 2) both point to the look-alike block (`WritingAndMatchingNumerals.tsx` lines 77, 92, 220–233).
  - The block opens on the 6 & 9 pair, and the pointer doesn't switch it. So for question 3 the student lands on 6 and 9.
  - The block's spoken lines are "Look-alikes. Some numbers look alike." and, only after flipping, "Turn 2 upside down and it does not look like 5. They just both have curves."
  - The tells the Check uses ("A 6 has its circle at the bottom." "A 5 has a flat line on top.") are not in Explore anywhere.
- *Fix:*
  1. Under each pair, add one line with its tell: 6 & 9 "6: the circle is at the bottom. 9: the circle is at the top."; 2 & 5 "5 has a flat line on top."; 1 & 7 "7 has a line across the top."
  2. Give the 2 & 5 pair its own spot id, or have question 3's pointer select that pair, with say "Look here. A 5 has a flat line on top."
- *Note:* both questions have two buttons, so few students reach the pointer (see C2-04b).

**C2-04 · Minor · Layer 3 — "one fewer" (Unit 2) and "one more" (Unit 3) point to a try-it the student must work first**
- *Who it hurts:* the first-timer who taps "Look here!" and expects to be shown something.
- *Evidence:*
  - Unit 2, question 5 points to the number try-it (`WritingAndMatchingNumerals.tsx` line 206). Nothing moves. The student has to tap − themselves, and the try-it has no X to match the Check picture's X.
  - Unit 3, question 6 points to the tap-to-count try-it (`HowManyCardinality.tsx` lines 241–258). It starts at 10 counters. "Add one more counter" appears only after all 10 are tapped, so the idea is at least 10 taps away.
  - The fixer listed the Unit 2 case as "noticed, not fixed".
- *Fix (pick one):*
  - Make the say lines tell the action: Unit 2 "Look here. Tap minus. One goes away. Count again."; Unit 3 "Look here. Count them all. Then tap Add one more."
  - Better: add a short carousel example to each unit. Unit 2: 4 counters, one gets an X, "3." Unit 3: 4 counters, one more joins, "5." (avoid 8 / 6 / 5 if they clash; 3 and 4 are safe in Unit 2; in Unit 3 use 3 → 4). Then point there.

### Unit 3: How Many?

**C2-05 · Minor · Layer 8 — "Watch first" now waits about 25 seconds**
- *Who it hurts:* the guesser, who waits with the Check greyed out.
- *Evidence:* the first example, "9" (`HowManyCardinality.tsx` line 165), now has 24 steps (`MovingPictures.tsx` CountMovePlayer):
  - lead-in, then "Count them." 1.4
  - 9 counts × 1
  - "9 in all" 2.2
  - "Move them." 1.8
  - 9 recounts × 0.6 (longer while each number is spoken)
  - "Stop where you started. Still 9." 2.4
  - "Move them." 1.8
  - "Still 9." 1.8 plus the end hold

  That adds up to about 25–28 s, over the 15–20 s guide. The fixer flagged it too.
- *Fix:* put the "4" example first (about 17 s). The "Look here" spots are tied to the "9" example's `spot` / `moreSpots`, not to its place in the list, so the pointers still work.

**C2-06 · Minor · Layer 3 — two pointers reach their line in about 7 seconds (Unit 3 "moved", Unit 4 FEWER)**
- *Evidence:*
  - **Unit 3, "We moved them!":** the pointer starts at "Move them." (step 11, into the circle). It reaches "Still 9." only after the 9-count recount, at about 7 s.
  - **Unit 4 FEWER:** the pointer starts at "Look at the extras." in "3 and 6" (`lookFrom: 4`). It reaches "Group A has FEWER." after the ring, 3 extras and "Group B has more.", at about 7.5 s.
  - The guide is about 5 s.
- *Fix:*
  - **Unit 3:** set the "move" `moreSpots` entry to `lookFrom: 22` (the 2nd "Move them."). The counters slide from the line to the scatter, then "Still 9." comes about 2 s later. The scatter also matches the Check's scattered picture. Keep "circle" at 12.
  - **Unit 4:** set `lookFrom: 8`. That step shows the lined-up rows with the ring and the counted extras, says "Group B has more.", then "Group A has **FEWER**." about 2.5 s later.

### Unit 4: Comparing Groups and Numerals

**C2-07 · Minor · Layer 3 — question 1's "Look here" says the answer**
- *Who it hurts:* the guesser. After two wrong taps (Grid group, Scattered group), the button says "Look here. Every one has a partner. **The same.**" The answer button is labeled "The same".
- *Evidence:* `ComparingGroupsAndNumerals.tsx` line 23. The rule is that a "Look here" line must not present the question's answer.
- *Fix:* say "Look here. Line them up. Does every one have a partner?" The "5 and 5" picture then says "They are the same." on its own, with different numbers from the Check's 6 and 6.

**C2-08 · Minor · Layer 3 — the 9-vs-10 "Which has MORE?" pointer teaches a different strategy from the Check's**
- *Evidence:*
  - Question 5's picture is two scattered groups that can't be lined up.
  - Its why and show-it say "Count on from 9." / "Count on: 9, 10. 10 is more."
  - Its pointer opens "7 and 5", which teaches lining up and extras (line 242 `look={LOOK.more}`).
  - The idea the question needs is "the number you say later is more". The `LOOK.numbers` line says exactly that ("Look here. The number you say later is more.").
- *Fix:* `look={LOOK.numbers}` on question 5. Keep `LOOK.more` free for a later "which has more" question that has a line-up picture.

**C2-11 · Polish · Layer 8 — the new 6th scatter spot hangs 4 px below the stage**
- *Evidence:* `SCATTER_B` `[330, 100]` (line 257) + TOP 22 + a 36 px dot = 158. The stage is `TOP + 132` = 154 (`MovingPictures.tsx`). This only happens in the "3 and 6" before picture. The wrapper has `overflowX: auto`, so it may clip or show a thin scrollbar.
- *Fix:* `[330, 96]`.

### Across all units

**C2-04b · Minor · Layer 3 · Needs Mr. Lee's decision — two-button picks almost never reach "Look here"**
- *Who it hurts:* the guesser.
- *Evidence:* with `look`, a tried button stays tappable (shared `KCheck.tsx` lines 236–237). After one wrong tap on a two-button question, the guesser taps the other button and is right. "Look here" appears only for a student who taps the same wrong button twice. In MK1 this applies to:
  - Unit 2, questions 2 and 3
  - Unit 4, questions 3 (FEWER), 4 (6 vs 9) and 5 (9 vs 10)

  MG2 solved this with `twin`: the first wrong tap swaps in a same-kind question with new numbers.
- *Options:*
  - **A:** add a `twin` to each MK1 two-button pick, as MG2 did. Example: Unit 4 question 3 twin = 5 and 8, "Which group has FEWER?"
  - **B:** accept it. The show-it still teaches on the 3rd miss, and the Watch carousel already played before the Check opened.

### Shared code

- **CfuPointers / shared KCheck:** unchanged this round. MK1's `CountOnCheck` gained `look` by calling the shared `useCfuPointers` and `StuckBox`. `CountOnCheck` lives in MK1's own `units/KCheck.tsx`, and only `CountingOnAndForward.tsx` imports it, so no other lab is affected. Turning `look` on moves MK1's "show it" to the 3rd miss and keeps tried buttons live. This is the same as MG2 and is expected.
- **Equation.tsx:** the default ">" / "<" labels changed to "is greater than" / "is less than" (matching `mathSpeech.ts` line 57). A search of `math-levels` finds no other lab drawing ">" or "<" with `Equation`, so no other lab's speech changes.
- **NumeralTrace.tsx:** only MK1 imports it.
- **TenGroups `callout` prop:** made public. MK1 only.

### The ">" wording (asked by the caller)

**Consistent; no finding.** Inside MK1, ">" is always heard as "is more than":
- the caption "6 is more than 3."
- the Equation's own `label` (`MovingPictures.tsx` line 506)
- the try-it's `data-tts-say` (`ComparingGroupsAndNumerals.tsx` lines 313, 363)

The carousel sits in `data-tts-skip`, so Read all never reaches the bare sign. No MK1 Check, Practice or Test text contains a ">" for `mathSpeech` to read as "is greater than". The shared default only applies to a lab that passes no label. This matches the K vocabulary choice ("save greater for later").

One cross-lane note for the English checker: the Check and Practice compare numerals with "bigger" ("Which number is bigger?", "9 is bigger than 6."), while the carousel and try-it say "is more than". Both are fine K words. Mr. Lee may want one of them.

## 5. Persona walkthrough highlights

- **Guesser, Unit 1, question 1:** reads or hears "29, then 30." in the try-it line, types 30, done. They never needed the "Start at 57" example (C2-01).
- **Behind 2nd grader, Unit 1, question 4:** types 39, then "30". The nudge says "Say 39. What comes next?". After the 2nd miss, "Look here!" opens "Start at 6" … 10, with no frame crossing. Their mistake is never shown. The "show it" on the 3rd miss saves them (C2-02).
- **First-timer, Unit 4, question 1:** taps Grid group, then Scattered group. "Look here!" says "… The same." They tap "The same" without watching the line-up (C2-07).

## 6. What's working well

- Unit 1's new examples use the unit's own ten-frame picture, with a big numbered dot on each new number and the full frame blinking at the new ten. This is the same model as the Check, so "Look here" from "What comes after 29?" shows 59 → 60 → 61 within about 3 seconds.
- Unit 3's recount around the circle, with a ringed start and "Stop where you started.", models the circle trap that the Check asks about.
- Unit 4 now teaches all three outcomes (A more, B more, the same). It says FEWER out loud, and the Practice and Test line-up pictures use the same Group A / B names and dotted extras as the carousel.
- The try-it start values that matched Check answers were changed in Units 3 and 4.
- Every unit's pointer table is written next to its code, with the Check's answers listed. That made this check fast, and it should make the next one fast too.

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. *CFU pointers (K–2; source: MK1 anim round 2, Unit 4 Q1):* "A 'Look here' say line names the step to do, never the answer choice's own words (not 'The same.' when a button says 'The same')."
2. *CFU pointers (K–5; source: MK1 anim round 2, Units 1 and 4):* "Point each question to the example that has the same task shape and strategy as its show-it (crossing a ten → the crossing example; 'count on from 9' → the numbers spot), not just the same unit idea."
3. *Explore text (all grades; source: MK1 anim round 2, Unit 1):* "No Explore line, example or default value prints a Check question's own number pair (e.g. '29, then 30' above 'What comes after 29?')."

## 8. What I could not check

- Real timings with speech: each step waits for its caption to be spoken. The 5-second and 25-second estimates come from the code's waits and may run longer.
- How it looks on an iPad. The 4 px overflow (C2-11) and the layout of the "Look here!" buttons were worked out from the code.
- Real students.
