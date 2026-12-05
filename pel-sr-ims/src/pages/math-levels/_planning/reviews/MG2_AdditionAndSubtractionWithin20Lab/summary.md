# MG1 Addition & Subtraction Within 20 — review summary

- Lab: MG1 `AdditionAndSubtractionWithin20Lab`, Grade 1 (1.OA), 6 units + Tests + Module Test. Audience K/1st first-timers + behind 2nd graders, iPad, audio-first.
- Dates: 2026-11-16 (CFU pointer pilot) → 2026-11-17 (3 review rounds). Not committed. Agents ran as general-purpose agents following `.claude/agents/*.md`.
- First review of this lab (built before the workflow; no round-0 build report).

## Unit 7 step-by-step Watch (2026-12-04; built and reviewed while Mr. Lee was away)
Files: `step-round-0-build.md`, `step-round-{1,2,3}-*.md`; the step screenshots were deleted 2026-12-04 (Mr. Lee).
- **Built:** Unit 7 Watch on the step-by-step design (every step stays listed with its number-sentence line; voice-paced; Start over / Back / Play–Pause / Next; one picture plays at a time; Look here jumps to the exact step). MG2's own picture is kept: a new shared `shared/anim/StepListPlayer.tsx` puts the list and buttons around any picture that can show "step i". Teaching, both ways, Pick a way, Practice and Tests unchanged.
- **Rounds:** round 1: 3+1 Major (swap not acted out after a jump; Look here moved before its line ended; a second picture kept playing during the Check; a Look-here line that didn't match its step) → fixed. Round 2: 2 Major (a tap could pause the first picture while the Check was still locked → dead end; the Pause button glowed in every lab, from the shared Pause change) → fixed. Round 3: 0 Blocker, 0 Major → final small fixes.
- **Player rule now:** a played step acts itself out from its start; a jump while paused shows the step's end; a Look here waits for its line, then acts the step out while it is read. While Watch first is locked, taps outside the picture don't pause it, and a tap on the greyed Check starts it again.
- **Calls made while you were away (easy to undo):** 36 + 4's steps 3–4 merged ("The 4 fill the ten. 0 are left."); 4+ cubes filling the ten get their own result step; "10 ones make a new ten." everywhere; a tap in the Check now *pauses* the Explore picture (so only one thing moves), except while Watch first is locked; number-sentence lines under each step are not read aloud (as before).
- **Open for you:**
  - The Keep box's big number goes stale in Ones first ("30 + 13" over 38, "50 + 2" over 47); older bug, more visible now that the player pauses there.
  - The opening pass plays all 6 pictures (~4 min on Slow) and stops at the first tap in the Check, so most students never see the 38 + 5 pair play. Open on the 38 + 5 pair instead?
  - K–1 load: 7 steps per way; show-it buttons make the Check card tall.
  - Look-here lines don't name their problem (an MG5 rule; adds 3–4 words in K–1).
  - The voice says "new stick" where the list says "new ten": on purpose?
  - After the student's own Pause while the Check is locked, should the try-me glow point at Play?
  - Check 2b ("9 is 6 and how many more?") has no Look here (every split step shows its answer).
- **Rule proposals (not added):** (1) while Watch first is locked, nothing outside the picture may pause it, and a tap on the greyed Check restarts it (K–5 Watch-first labs); (2) when a shared button's label changes, update every rule that matches its text (all labs); (3) a Look-here line and the step it jumps to must not repeat or contradict each other (all grades); (4) don't use "ten" the count and "a ten" the stick in the same sentence (K–2 read-aloud).

## Before round 1
- CFU "Look here" pointer pilot (early-grade variant) — approved by the user.
- Making Ten rule (user): always break apart the smaller number; the bigger is closer to 10; wording bigger/smaller. Fixed in U2 generators, Test, Explore steppers, CFU, Key Idea.

## Rounds
| Round | Curriculum | English | Merged | Fixed |
|---|---|---|---|---|
| 1 | 1 B · 17 Maj · 19 Min · 2 Pol | 2 B · 15 Maj · 11 Min · 4 Pol | Fix 58 · Skip 1 · 3 asked | 57/58 + 1 asked (C1-26) |
| 2 | 0 B · 1 Maj · 6 Min · 1 Pol | 0 B · 2 Maj · 9 Min · 6 Pol | Fix 25 · Skip 1 · 2 asked | 25/25 |
| 3 | 0 B · 0 Maj · 3 Min · 4 Pol | 0 B · 0 Maj · 4 Min · 6 Pol | Fix 15 · 2 asked | 15/15 |

Stopped after round 3 (3-round limit; round 3 had no Blocker/Major). Both round-3 verdicts: ready.

## User decisions
- R1: rebuild all 6 CFUs with KCheck (one question at a time) keeping the pointers; start-unknown stories stay a required Practice type with an Explore picture, 1 Unit Test item; "make your own split" not now.
- R2: "fewer means add" story → optional challenge type (no stars, not in Mixed/Tests); ☐ still read as "blank".
- R3: tried buttons stay tappable on picks with a pointer until show-it; no retry lock on optional types.

## Main changes
- CFUs: 33 one-at-a-time K questions, 24 typed (every unit ≥ 40%); 1st miss nudge, 2nd miss "Look here" (per part, persists until right), 3rd miss worked picture; no answer giveaways; no rule True/False; twins for Yes/No picks.
- Explore: no clamped/false math; totals ≤ 20; Steppers instead of sliders; new pictures (start/change/end "What is missing?", "Same total" mode, compare rows, equation box mode + Flip); defaults never show a CFU answer.
- Practice/Tests: pictures don't show the answer before a try; "Which one matches the story?" step; Show me teaches through the picture; Making Ten rule everywhere (bigger fills the ten); balanced answer positions; generators in range and grammatical at n = 0/1 (brute-forced).
- English: K–1 sentence limits met (english-check flags 290 → 19, all accepted); later-grade words replaced; right-way compare wording.
- Shared code (additive): KCheck `look` + `twin` + tried-buttons-live with `look`; `ProblemType.optional`; `lab-base.css` hover only on hover devices. MK1–MK4 verified unchanged; MG2 gets the tried-buttons-live behavior (user decision).

## Still open
- Real-iPad check: speech (feedback line spoken twice in headless runs — also in MK2, likely a dev artifact), touch, a "Target crashed" in long headless runs.
- With tried buttons live, the last tapped button keeps a dark focus outline (may look "chosen").
- After a helped solve in the optional challenge, "Next problem" stays grey (needs a shared `StepProblem` change); "Try one like it" / type switch work.
- Other lab shells still say "Complete the activity above to unlock practice problems."; MG11 has its own sticky hover rule.
- ☐ is read "blank" while text says "box" (user: leave it).

## Rule changes (user-approved 2026-11-17)
- Builder: ranges never clamp; strategy sandbox fits the strategy; bigger fills the ten everywhere; one right choice + derived-range checks; pointer with live choices; twin keeps answer type; Look-here spots never show answers; pointer 2nd / show-it 3rd; color by role; equation pictures fit one line at 820 px; document `twin` and `optional`.
- English: no rule True/False (+ mode-dependent lines true in every mode); word traps (take smaller from bigger, cross out, say = suppose, fewer as a label); english-check.cjs flags.
- Declined: praise/Show-me/3-sentence story wording; voice-matches-text check.

Reports: this folder (round-1..3 curriculum/english/merged/fixes). Pointer mapping: `../CFU_Pointer_Rollout/MG1_AdditionAndSubtractionWithin20Lab.md`.

---

## Later work (2026-11-26 to 2026-11-28)

### Cycle "u456" — Units 4–6 Explore redesign (2026-11-26)
- Built to the "models paint one concept and its efficient procedure" rules, then 2 review rounds (round 1 and 2 fixes all applied; 17/17 fixed in round 2). Round 3 was paused when the user returned; cycle "all6" below re-reviewed Units 4–6 as part of all six units.

### Follow-up user requests (2026-11-28)
- Ten frames: stronger outline, box edges and colors (`TF` / `TONE_EDGE` in `diagrams/TenFrame.tsx`).
- Explore buttons pair an emoji with a word; "try me" glow on one untried button at a time (`tryMe.ts`), paused while a ⏹️ Stop button shows.
- Unit 5: the make-10 pair is never written first, plus a "Why add … first?" step; Show me plays faster (`SHOW_SPEED` 0.6); Unit 6 CFU Q3 picture shows "+ ☐".

### Cycle "all6" — one review round of all 6 units (2026-11-28)
- **Round 1:** curriculum 0 Blocker · 6 Major · 7 Minor · 2 Polish; English 0 Blocker · 2 Major · 18 Minor · 13 Polish. Merged into 44 Fix · 3 Skip · 3 Ask user. Fixer: 31 Fixed, 2 Partly fixed (`all6-round-1-fixes.md`).
- **User decisions:** count back takes away 2–5 only; keep "boxes" (not "spots") for ten-frame squares; leave Unit 3 (count on) and Unit 4 (take away) missing-part ways as they are.
- **Main changes:**
  - Unit 1 redesign: new moving count player (`diagrams/CountAnimations.tsx`): big number line with a hopping frog and numbered arcs, Start / Count on / Take away role boxes, 🔄 Swap and 🐸 One hop. Count back only takes away 2–5; Unit 3 big take-aways use the shorter way.
  - Unit 2 "Get to 10 first" and "Same total" now move; Unit 3 change box tagged "Change".
  - Shared number pad: the first tap on Check is no longer lost when the pad closes.
  - About 30 wording fixes (one name for each idea: "Make 10", "get to 10", "Start at"); Module Test coverage swaps (still 30 questions, passes at 28).
- **"Noticed but not fixed" follow-ups (done by hand):** "Make a ten" → "Make 10" in Units 2 and 5; Unit 4 caption "Start at the total: 12."; Unit 1 CFU Q3 box orange like its 7; Practice bottom room so the read-aloud bar doesn't cover "Show hint"; Unit 1 boxes stay on one row in landscape.
- **User request: a right CFU answer still plays the animation.** The question's show-it plays once after a right answer, and the next question waits for it (skipped if already watched after misses). Shared `KCheck.tsx` `PlayShowOnRight` (off by default); MG1 turns it on. All 35 MG1 CFU questions.
- **Skipped:** "spots" wording (user keeps "boxes"); Unit 3/4 missing-part match (user); Unit 5 "Why" step always 10 (user accepted earlier).
- **Only one round run (user request),** although round 1 had Majors. A second round would re-check the Unit 1 redesign.

### Still open
- Unit 4 "down to 10": should the ones crossed out at once count as hops?
- Landscape screenshot of the Unit 1 one-row fix not retaken.
- Play-on-right rollout to other labs waits for the user.
- Real-iPad check (speech, touch, the frog animation's feel).

### Rule changes (user-approved 2026-11-28)
- Builder: Explore moves the same way as the CFU's show-it (K–5); count back only for take-aways 2–5 (K–2); K–1 number line drawn big, paired with counters (K–1); Check grades on the first tap with the pad open (all labs with the pad); a right CFU answer still plays the show-it (MG1 on, rollout pending).
- English: a finished step's explain line must not state the next step's answer (all grades); picture tags use the question's word (all grades); always check story word lists for sound-alikes and let the user decide (all grades).
