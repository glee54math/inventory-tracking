# MG1 Addition & Subtraction Within 20 — cycle "all6", round 1, curriculum review

- **Lab:** MG1 Addition & Subtraction Within 20 (all 6 units, Unit Tests, Module Test)
- **Round:** 1 of cycle "all6" (full review of an existing lab)
- **Date:** 2026-11-28
- **Grade band assessed:** K–1 (Kindergarten/1st graders seeing it first, plus behind 2nd graders; alone on an iPad; mostly non-readers; audio-first)
- **Plan:** `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/plan.md` (5-unit plan; the build split its Unit 5 into Units 5 and 6, as the plan allowed)
- **Standards text:** the condensed reference `_planning/CCSS_K8_STANDARDS_REFERENCE.md`; no finding depends on exact official wording.
- **Not re-reported:** anything fixed in rounds 1–3, the u456 cycle or `u23-moving-help-fixes.md`, and this week's user changes (0.6× Show me, Unit 5 "Why add a + b first?", Unit 5 CFU "8 + 2 = 10. Now add the 4", Unit 6 CFU Q3 picture, ten-frame outlines, raised "try me" buttons).
- **Browser:** headless Chromium, iPad portrait 820×1180 with touch, temporary harness (deleted; server stopped). Screenshots: `C:\Users\GABRIE~1\AppData\Local\Temp\claude\9e6f54297e792395\1cdd81ad-e70f-4cd9-93ad-f04a77285df2\scratchpad\shots\all6-cur\`.

## 1. Verdict

**Ready after fixes.** Units 2–6 now share one moving, colour-coded way of drawing addition and subtraction. **Unit 1, the first thing every student sees, still has none of it.** Its Explore, its CFU "show it" pictures and its Practice "Show me" are still pictures on a small number line. The count-on counters are all one colour, there is no equation above the picture, nothing moves unless the student taps, and "start at the bigger number" appears only as a sentence. Unit 1 should be rebuilt on the Units 2–6 kit (design in section 4a). One shared number-pad problem (C1-05) and two smaller design gaps in Units 1 and 2 are also Major.

**Counts:** 0 Blocker · 6 Major · 7 Minor · 2 Polish.

## 2. Top 5 changes

1. **Rebuild Unit 1's Explore as a moving count-on / count-back model (C1-01, C1-02).** Use the AnimKit pieces: an equation above, Start and "+ Count on" role boxes, counters that hop in numbered 9, 10, 11, and a frog hopping on a big number line at the same moment. It loops on its own, and the boxes swap when the smaller number comes first.
2. **Make Unit 1's CFU "show it" and Practice "Show me" play that same model once (C1-03),** as Units 2–6 do (`run="once"`, `showMeHoldMs` from `playMs`).
3. **Keep Unit 1's count-back to small take-aways (≤ 5) (C1-04).** Today 72% of the "go below 10" problems count back 6 to 9 times (e.g. 11 − 9: nine boxes to fill). That is the slow way, and it contradicts Unit 4's "count up" help for the same kind of fact.
4. **Fix the swallowed first tap on "Check" when the floating number pad closes (C1-05, shared engine).** The pad's removal shrinks the page, the page jumps, and the tap is lost. Every Unit 1 count-back problem hit it in testing.
5. **Animate Unit 2 Explore's "Get to 10 first" and "Same total" modes (C1-06).** The moving players already exist (`GetToTenPlayer`, `SameTotalPlayer`) but are used only in the CFU and Show me.

## 3. Scorecard

| Unit | L1 Standards | L2 Audience | L3 Arc | L4 Unstuck | L5 Pictures | L6 Math | L7 Mastery | L8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Counting On/Back | OK | Weak: "start at the bigger number" is text only; small number line | Weak: Explore never shows the bigger-first trap | OK (ladder works; help pictures are still) | **Weak**: nothing animates, one colour, no equation, all hops drawn at once | OK, but count-back up to 9 is brute force | OK | Weak: swallowed Check tap; tiny labels |
| 2 Making Ten | Strong | Strong | Strong | Strong | Weak: 2 of 3 Explore modes are still pictures | Strong | Strong | OK |
| 3 Add To/Take From | Strong | Strong | Strong | Strong | Strong | Strong | Strong | OK |
| 4 Put Together/Compare | Strong | Strong | Strong | OK (challenge 1st-miss picture, carried) | Strong | Strong | Strong | OK |
| 5 Fast Facts | Strong | Strong | Strong | Strong | Strong | Strong | Strong | OK |
| 6 Equal Sign | Strong | Strong | Strong | Strong | Strong | Strong | Strong | OK |
| Module Test | OK: small coverage gaps (C1-12) | — | — | — | — | OK | OK | — |

## 4. Findings

### Unit 1 — Counting On and Counting Back

**C1-01 · Major · Layer 5 — Explore has no before → action → after model, no loop, no equation and no colour per quantity.**
- *Who it hurts:* the first-timer who can't read. In Explore they tap "➕ Count one more", and one more green square appears in a frame where all the counters are green. Nothing shows which counters were the start and which were added, and no "8 + 3" ties the counting to adding. In count-back mode the frame just shrinks (6 → 3); there is no ✕, nothing leaves, and nothing shows the 3 that were taken. Nothing moves unless the student taps.
- *Evidence:* `units/CountingOnAndBack.tsx:254–261` (`NumberLine` + `TenFrameGroup value={current} tone="a"`). Screenshots: `u1-explore-on3.png` (6 + 3: all 9 squares green; the "start"/"now" tags overlap the hop arcs) and `u1-explore-back3.png` (6 − 3: 3 squares left, no trace of the 3 taken).
- *Rules broken (builder "Models paint one concept…"):* #1 role boxes, #2 colours stay with quantities, #3 before → action → after, #4 one object transforms, #7 equation above in the parts' colours with a "?" unknown, #9 K–5 loop on its own.
- *Fix:* the redesign in section 4a.

**C1-02 · Major · Layers 2/3 — "Start at the bigger number" (the plan's named trap, bucket `countOnSmallFirst`) is taught only by a sentence.**
- *Who it hurts:* the guesser and the behind 2nd grader, who count from the first number written. Explore says it once in small print: "Start at the bigger number. For 2 + 9, start at 9 and count on 2." (`:244–246`). No picture shows why that is faster. CFU Q3 (3 + 7) points its "Look here" at that line, so a non-reader is sent to text.
- *Fix:* in the new count-on loop, when the second number is bigger, the first beat swaps the two role boxes (`useFlip`). The bigger one becomes the 🔒 Start box, drawn bigger, and the equation highlights it. Caption: "Start at the bigger number: 9." Then only 2 hop. Make `cob-bigger` the spot around that loop. The Q3 Look-here request sets the numbers to 2 + 9 and plays it once (as Unit 3 does with `PLAY_AFTER_SCROLL_MS`).

**C1-03 · Major · Layers 4/5 — CFU "show it" and every Practice "Show me" are still pictures.**
- *Who it hurts:* every student who misses twice. Unit 1's help draws all the hop arcs at once on a 0–20 line with 10 px numbers. Units 2–6 play the Explore model once at 0.6× speed. In Unit 1, "Watch and listen: 9, 10, 11" plays over a picture that doesn't move.
- *Evidence:* `CountingOnAndBack.tsx:52–54` (`hopPicture`), `:67`, `:99`, `:127–128` (CFU) and `:277–282` (`hopsFor` jumps straight to `to`). `u1-prac-p0-s2-showme-a.png`: 5 + 13 Show me, with all 5 hops drawn at 0.4 s and no counters. `u1-cfu-q1-miss3.png`: Q1 show-it is a static dot labelled "start". `holdFor` (`:291`) is the only unscaled hold left in the lab.
- *Fix:* use the new player (4a) with `run="once"` for CFU show-it (`run="end"` once answered) and for Practice Show me. Take `showMeHoldMs` from `playMs`, as `countOnMs` does. Q1 show: only the "Start at 8" beat (the 8 pops in the Start box, and the frog lands on 8). Q2: 8 + 3 count-on. Q3: the swap, then 3 hops. Q4: 12 − 3 count-back. Q5: 13 − 4, with the hop numbers 1–4 large and the start ringed "don't count the 13". Practice step 2 ("What do you say first?"): one hop. Step 3: the full play. Remove `holdFor`.

**C1-04 · Major · Layers 5/6 — Count-back goes up to 9 hops, which is the slow way and disagrees with Unit 4.**
- *Who it hurts:* the behind 2nd grader, who counts back 9 times for 11 − 9 and fills nine boxes in "Say the numbers". Several units later, Unit 4's take-away help for a big part says to count up instead (`logic.takeAwayWay` "up").
- *Evidence:* brute force over `countBackCross` (start 11–19, take 2–9, result < 10): 26 of 36 pairs (72%) take 6–9, and 16 (44%) take more than is left. The Unit Test's `countBackCrossNumberQuestion` uses the same pool. `countBackHowManyTimesChoiceQuestion` (take up to 8) and `countBackSayNumbersQuestion` (take up to 6) reach big take-aways too. Seen in the browser: "Find 11 − 9 by counting back", with 9 boxes.
- *Fix:* keep every Unit 1 count-back at take-away 2–5. `countBackCross` becomes start 11–15, take 2–5, result < 10 (13 − 4, 12 − 5, 11 − 3…). This still crosses 10, as the plan asks ("13 − 4"). Make the same change in the three Test generators. Big take-aways stay in Unit 5 ("To take away, you can add") and Unit 4. **Needs the user's decision** only if they want Unit 1 to show "count up when you take away a lot". I don't recommend it, because that is Unit 5's idea.

**C1-05 · Major · Layer 8 (shared engine, `shared/components/NumberPad.tsx`) — The first tap on a step's "Check" is lost when the floating number pad closes.**
- *Who it hurts:* the guesser, who taps Check, sees nothing happen and taps around (or quits). In Unit 1 this hit every count-back "Say the numbers" step in testing.
- *Evidence:* scratch scripts `h10.cjs` and `h11.cjs`. With the pad open, the touch tap on the step's Check (at y 788) fires focusout. The pad unmounts, the page gets shorter, `scrollY` jumps 72 → 0 and the button moves to y 930, so the tap lands on nothing. Second tap: "10, 9, 8 … That is 9 numbers." (the step advances). The pad's own Check key works. Correct and wrong answers behave the same. Seen in headless Chromium with touch emulation; **real iPad unverified**, because iOS may order blur and click differently.
- *Fix (shared, so every lab):* don't let the pad change the page height while it closes. Options: (a) delay removing the pad until after the click (e.g. `setTimeout(…, 0)` in `onOut`, or close on the next `click`/`pointerup` instead of `focusout`), or (b) draw the floating pad `position: fixed`, or keep a spacer of its height until the next frame. Re-test "tap the step's Check with the pad open at the bottom of the page" in MK1–MK4, MG1 and MG2.

**C1-07 · Minor · Layers 2/8 — The number line is too small for K, and its tags collide.** Tick numbers are 12 px and hop numbers 10 px on a ~500 px line. The "start"/"now" tags sit on top of the first and last hop numbers (`u1-explore-on3.png`: "3" under "now"; `u1-prac-p0-s2-showme-a.png`: "13" over hop "1"). *Fix:* in the new MG1 hop line (4a), use tick numbers ≥ 18 px and hop numbers ≥ 16 px above the arcs, put the start tag below the line (or let the frog mark the start), and fill the card width.

**C1-08 · Minor · Layer 5 — The Start colour changes between screens.** The Explore start dot and the count-back Practice/Test start are purple (`tone "c"`, `:258`, `:322`). Count-on Practice and CFU Q1 use green. Units 3–6 draw Start green, "+ add / − take away" orange and End purple. *Fix:* in Unit 1 (Explore, CFU, Practice, Test), make Start green, the counted-on/taken-away part orange and End purple.

**C1-09 · Minor · Layer 7 — "Which number do you start at?" always draws the bigger number green.** (`:375–380`, `:420–423`, Test `countOnSmallFirstChoiceQuestion`.) On a two-button step a guesser learns "tap the green one". *Fix:* colour by written position (first green, second orange), as `CountOnPlayer` does, and turn the bigger one into the 🔒 Start only after the step is answered.

**C1-10 · Polish · Layer 4 — Step 2's Show me says "9 + 1 = 10."** That is fine for adding, but the redesign's single frog hop with "one more than 9 is 10" says it in the unit's own model. It is fixed with C1-03.

**C1-13 · Polish · Layer 6 — Test `startFromKnownChoiceQuestion` offers only "a" or "1".** "1" is a weak distractor because no one picks it once they have seen Explore. *Fix:* use three buttons: a, the other addend, and 1. Its pool already keeps the bigger number first, so it doesn't duplicate Q3.

### Unit 2 — Making Ten

**C1-06 · Major · Layer 5 — Explore's "Get to 10 first" and "Same total" modes are still pictures.**
- *Who it hurts:* the first-timer, who opens "Get to 10 first" and sees a frame and a number bond with nothing happening. CFU Q5/Q6 point their "Look here" (`mt-sub`) at this still picture, while their own show-it plays the moving `GetToTenPlayer`. So the Explore spot teaches less than the help does.
- *Evidence:* `units/MakingTenAndDecomposing.tsx:339` (`<Frame … splitAt>` still) and `:387–415` (two still bonds plus an equation strip; "Move one over" changes numbers with no hop). Compare `:195`, `:213` (CFU uses `GetToTenPlayer`) and the Practice Show me (`SameTotalPlayer`).
- *Fix:* in "Get to 10 first", replace the still `Frame` with `GetToTenPlayer start={start} take={sub} run="loop"` keyed by the numbers (add `"loop"` support if `useRun` doesn't already loop it), and keep the bond and strips under it. In "Same total", reuse `SameTotalPlayer`'s hop: "➡️ Move one over" plays one counter hopping from the first part to the second while the whole stays. Or, cheaper, reuse Unit 4's `PutTogetherPicture` move hop. Check that `mt-sub` still rings the moving picture.

**C1-11 · Minor · Layer 5 — The "Making ten" Explore loop has no equation above it.** `KeepBreakFrames big={a} small={b}` (`:303`) has no `sum`. Unit 5's "Past 10" shows "8 + 5 = ?" above the same picture, and rule #7 asks for it. *Fix:* pass `sum` (the equation above with "?" that pops in), or put `Equation` with `a + b = ?` above the frames. Keep the bond and strips below.

### Unit 4 — Put Together and Compare Stories

**C1-16 · Minor · Layer 5 (carried open item b) — Challenge `fewerAddChallenge`: the first-miss picture still shows both full rows with the gap.** (`PutTogetherCompareWordProblems.tsx:737`, `CompareRows rows showGap`.) The optional type earns no stars, so this stays Minor. *Fix:* on the first miss show only the known row plus a dashed "?" row, as `CompareLoop mode="more"` starts. Or leave it, if the user prefers (it was already raised in u456).

### Whole lab / shared

**C1-12 · Minor · Layer 1 — Module Test coverage gaps.** Five questions per unit, 30 in all, pass at 28. Every unit is covered, but: Unit 5 has no subtraction fact (`factsWithin10SubNumberQuestion` / `factsWithin20SubNumberQuestion` are unused); Unit 4 has no compare "fewer"/smaller-unknown typed question; Unit 1 has no typed small-number-first sum. *Fix:* swap Unit 5's `orderDoesNotMatterQuestion` or `factsWithin10AddNumberQuestion` for `factsWithin20SubNumberQuestion`. Swap Unit 4's `compareBiggerUnknownNumberQuestion` for `compareSmallerUnknownNumberQuestion` (or `compareDiffFewerNumberQuestion`). Swap Unit 1's `countBackSimpleNumberQuestion` for `countOnSmallFirstNumberQuestion` (count-back is still covered twice). The total stays 30 and the pass mark 28.

**C1-14 · Minor · Layer 8 (shared) — The read-aloud toolbar covers the first CFU picture on first load.** In Unit 1 at 820×1180, the fixed Read-to-me/Speed bar sits over the right half of CFU Q1's number line (9–20) until the student scrolls (`u1-explore-on3.png`). It is likely the same in any unit whose CFU starts near the bottom. *Fix:* give the Explore panel bottom padding equal to the toolbar's height, or shrink the toolbar to its speaker button while a CFU picture is under it.

**Carried open items, not re-numbered (no new evidence; still the user's call):** (a) whether Unit 4 "down to 10" counting counts the ones crossed at once (consider it with C1-04, so Units 1, 2 and 4 count back the same way); (c) long Show me holds. Unit 1's redesign should use `playMs` / `SHOW_SPEED` so it doesn't add a new long hold.

### Cross-unit consistency check (what matches)

- **Help ladder:** every unit runs 1st miss hint + "Look here" ring, 2nd miss Show me, and "Try one like it" with the retry lock. Checked in the browser for Unit 1: after help, "New problem" became "Try one like it" and "Next problem" was disabled until a clean solve. The shell's `owesRetry` / `retryDebt` / optional-type early return are present.
- **CFU one at a time, K design, ≥40% typed:** U1 4 of 5 typed, U2 6/6, U3 3/6, U4 5/6, U5 5/6, U6 3/6 (two with `twin`). Every question has a `look` pointer, and the `cfuJustPassed` latch keeps a passed CFU open (seen in `u1-cfu-passed.png`).
- **Honest stars:** the shell records with `recordSolve` and returns `StarOutcome`. No unit hard-codes "⭐".
- **Shared look:** Units 3–6 use the AnimKit role boxes, equation above, Play/Stop, frames with outlines and 0.6× Show me. **Unit 1 matches none of these** (C1-01, C1-03, C1-08), and Unit 2 matches only in its first mode (C1-06, C1-11).

## 4a. Unit 1 redesign — concrete spec for the fixer

Source rule: builder "Models paint one concept and its efficient procedure" (all items). Reuse; don't re-invent. Start from `JoinAnimations.tsx`'s `CountOnPlayer` / `joinActions` (bigger drops in whole, the other hops in numbered) and `TakeAwayPlayer`. Add one new MG1 piece, a big **hop line**. New file: `diagrams/CountAnimations.tsx`, exported from `diagrams/index.ts`.

**A. `HopLine`** (an HTML/SVG 0–20 number line drawn for K)
- Fills the card width. Tick numbers ≥ 18 px, the 10 tick bold. A 🐸 sits on the current number (the same frog element and hop arc as `FrogStory`).
- Props: `start`, `at` (where the frog is now), `dir`, `hops` (arcs drawn so far, each numbered 1, 2, 3 above its arc in orange), `ringStart` (a dashed ring on the start tick with a small "start" tag BELOW the line, never over the arcs).
- The landing tick lights up (bold, orange) as the frog lands. Under reduced motion: no frog flight, just the final arcs.

**B. `CountOnBackPlayer`** (`{ a, b, action: "add" | "take", run: Run, swapFirst?: boolean, compact?: boolean }`)
1. **Equation above:** `Equation` with a in green, b in orange and "?" dashed (`a + b = ?` or `a − b = ?`). When a < b and `action` is "add", the bigger term gets `hi` once it becomes the Start.
2. **Role boxes:** `RoleBox` "🔒 Start" (solid green, big frame, `Cells` size ~40), then `Sign` +/−, then `RoleBox` "+ Count on" or "− Take away" (dashed orange, small frame, size ~24).
3. **Add, steps (`useRun` waits ≈ [1500, 1000 × b, 2800]):**
   - Before: both boxes are full, the frog sits on `a` (bigger), and the caption reads "Start at **8**." The Start frame's last counter shows "8" (as `joinActions` does), so the student starts there instead of counting from 1.
   - If the smaller number was written first, step 0 is a **swap**. The two boxes slide (`useFlip`), the bigger box grows, and the caption reads "Start at the bigger number: **9**."
   - Action, one beat per counter: one orange counter hops (`useHops`) from "+ Count on" into the Start frame, numbered with the number said (9, 10, 11). Its old spot turns into a dashed hole. At the same moment the frog hops one arc on the `HopLine`, and the arc is numbered 1, 2, 3. Caption: "8 … 9, 10, 11" (green 8, orange list). When the frame reaches 10, `TenBadge` pops "10!", the same as Units 2 and 4.
   - After: the Start tag turns into **End** (the same box; rule #4), "?" pops to 11, and the caption reads "**3** hops. 8 + 3 = 11." Loop.
4. **Take, steps (`useRun` waits ≈ [1500, 1000 × b, 500, 2800]):**
   - Before: Start holds 12 green counters, and "− Take away 3" holds 3 dashed spots. The frog is on 12 with its tick ringed and a small tag "don't count 12".
   - Action, one beat per counter: the last green counter gets an ✕ and flies into the Take-away box (as `FrogStory` take). There it is numbered 1, 2, 3 (how many taken), while the frog hops back and the landing tick (11, 10, 9) lights up. Caption: "12 … 11, 10, 9".
   - The ✕ counters fade, the box becomes End, "?" pops to 9, and the caption reads "**3** hops back. 12 − 3 = 9."
   - This is the off-by-one lesson: the hop count 1–3 in orange beside the landing numbers 11–9.
5. **Playback:** `run="loop"` in Explore; `"once"` for CFU show-it and Practice Show me (0.6×); `"end"` once answered or done; `"start"` for the ask picture. Add `countOnBackMs(a, b, action)` = `playMs(waits)` for `showMeHoldMs`.

**C. Explore layout (replaces `CountingOnAndBack.tsx:151–266`)**
- `Segmented` "➕ Count on" / "➖ Count back". Steppers: green "Start" (count on: 0–20; count back: 1–20), orange "Count on" (0 to min(10, 20 − start)) or "Take away" (1 to min(5, start)). Ranges come from each other, so nothing is clamped.
- Defaults: count on **6 + 3**; count back **11 − 4** (crosses 10). Neither is a CFU answer, and every control works on first load.
- Under the steppers: `CountOnBackPlayer run="loop"`, keyed by `${mode}-${start}-${n}`. One read-aloud line under it says what to do: "Start at the bigger number. Count on." / "Start at the number you have. Count back one at a time."
- **"🔄 Swap"** button (count on only): swaps the two steppers, so a student can make 3 + 6 and watch the loop's first beat move the 6 into Start. It grays out when the numbers are equal.
- Keep the student's own stepping as a second, smaller control: "🐸 One hop" moves the frog and one counter one step, for students who want to drive. It grays out at the end of its range, and the live "You hopped 2 times. Now you are on 8." line stays (computed from state, not a trail).
- **Look-here spots:** `cob-keep` → the before beat ("Start at 6" frame plus the frog); `cob-count` → the loop; `cob-bigger` → the loop, with the request setting 2 + 9 and playing the swap once (`PLAY_AFTER_SCROLL_MS`); `cob-back` and `cob-back-rule` → count-back mode playing 11 − 4 once with the hop numbers. No spot may present 8, 11, 7, 9 or 4 as an answer (4 is a take-away amount in the default 11 − 4; the `cob-back-rule` line must not say "4 hops" as Q5's answer. Use 11 − 5 for that request, or have the line say only "One hop for each one you take away").

**D. CFU (keep the five questions and their answers; change only the pictures)**
- Ask pictures: `run="start"` with the boxes and the line, frog on neither number.
- First miss (`wrong`): frog on the start, one hop.
- Show (3rd miss): `run="once"`. Done: `run="end"`. Use `compact` so it fits the 520 px card on one row (check at 820 px).

**E. Practice**
- Replace the bare `NumberLine` visuals with `CountOnBackPlayer`.
- Ask: `run="start"`, colours by written position until step 1 is done (C1-09).
- `pointing(help, i)`: the frog takes the first hop only.
- Show me on step i: `run="once"`, sized to that step (step "What do you say first?" = one hop).
- `done ≥ last`: `run="end"`.
- Keep the "Say the numbers" boxes. Take-away is 2–5 (C1-04).

**F. Test** — same pictures, `run="start"` only. They show the start and the boxes, never hops or the answer.

## 5. Persona walkthrough highlights

- **First-timer (K, non-reader), Unit 1 Explore:** taps the big green "Count one more" three times and sees one green frame of 9. Then switches to count back and sees the frame drop to 3. The voice reads "You counted on 3 times from 6", but nothing on screen separates the 6 from the 3, so the idea "keep the 6, add on" is never shown. Every unit after this one shows it with role boxes.
- **Behind 2nd grader, Unit 1 Practice "11 − 9 by counting back":** has to count back 9 numbers into 9 boxes, taps the step's Check (with the pad open), and nothing happens (C1-05). On the second tap it's graded. Six units later the same fact is taught as "count up from 9: 2".
- **Guesser, Unit 1 Practice step 1:** two buttons, and the bigger number is always green. Taps green and passes without thinking about which is bigger (C1-09).

## 6. What's working well

- The Unit 1 help ladder and retry lock work end to end. "Say the numbers" is a strong typed off-by-one check, and the CFU targets both misconceptions from the plan.
- Units 3–6 are a coherent family: role boxes, equation above, colours that stay, count on from the bigger number, Play/Stop carousels, and help that plays at 0.6×. Unit 1 can copy it almost directly.
- Every unit's CFU has a pointer to Explore, a ≥40% typed mix and one question at a time. Stars are honest (`recordSolve`).

## 7. Rule gaps (proposed sentences for `math-lab-builder.md`)

1. Under "Models paint one concept…", item 9 (source: MG1 all6, Units 1–2; scope K–5): *"Every Explore mode a CFU 'Look here' points to plays the same moving picture as that question's show-it. A moving player used only in help, with a still picture in Explore, is a gap (MG1 Unit 2 'Get to 10 first', Unit 1)."*
2. Under the standard models, "Counting on/back" (source: MG1 all6 Unit 1; scope K–2): *"Count back only for small take-aways (2–5). When the part taken is more than what is left, the efficient way is to count up, so count-back buckets keep the take-away at most 5 and leave big take-aways to the 'to take away, you can add' unit (MG1 Unit 1 had 11 − 9 by counting back)."*
3. Same place (source: MG1 all6 Unit 1; scope K–1): *"A K–1 number line is drawn big: tick numbers at least 18 px, hop numbers above the arcs, and point tags below the line so they never cover an arc. Pair it with counters in role boxes; a bare number line is not a K–1 model."*
4. Verification (source: MG1 all6, shared NumberPad; all labs with the number pad): *"With the floating pad open on the last step near the bottom of the page, tap the step's Check once; it must grade on the first tap (MG1 Unit 1: the pad's closing shrank the page and swallowed the tap)."*

## 8. What I could not check

- A real iPad: whether iOS Safari also loses the first Check tap (C1-05), speech timing, and touch feel.
- Spoken audio: speech isn't captured in this harness, so the voice was judged from the source.
- Real students. Landscape and narrow widths were not re-shot this round, since no layout code changed after the u456/u23 checks; the Unit 1 redesign needs them.
- Units 2–6 Practice was judged from code plus earlier cycles' screenshots; this round walked only Unit 1 Practice in the browser.
