# MG2 "Add, Take Away, and Make 10": Explore "Watch" side-by-side, round 1 (curriculum)

- **Lab:** MG2 Addition and Subtraction Within 20, Units 1–6, **Explore only** (the new Watch pairs and tabs, "Now you try", and every Check "Look here" target).
- **Round:** 1 (scoped review). **Date:** 2026-12-03.
- **Grade band assessed:** K–1 (first-time K/1st graders and behind 2nd graders, iPad, audio-first).
- **Sources:** `explore-watch-plan.md` (Mr. Lee's decisions 1–5), `watch-round-0-build.md`, `.claude/agents/math-lab-builder.md`, CCSS reference (1.OA.1, 1.OA.3, 1.OA.6, 1.OA.7, 1.OA.8).
- **Assumed:** Check questions, Practice and Tests are unchanged and out of scope except where a Watch/Now-you-try change affects them. Reviewed from code only: no browser, no screenshots, no speech heard. Pair column width estimated from code (about 300 px at the narrowest pair layout, about 350 px on iPad portrait).

## 1. Verdict

**Ready after fixes.** The six pairs each show two genuinely different cases and almost all model the efficient strategy, and every Look-here target exists and lands on an example that teaches its question without stating that question's answer. The biggest problem is in Unit 2: its main "make 10" example is silent (no spoken steps), and it is written bigger-number-first, which is exactly the case where the trap rule ("always break apart the second number") still works.

## 2. Top 5 changes

1. **Unit 2: give the "Make 10 to add" example a voice** (C1-01). Right now a non-reader watches the unit's key strategy with no words.
2. **Unit 2: write the left example smaller-number-first (4 + 7)** so it shows the 7 being kept even though it comes second, which is the Check's Q1 trap (C1-02).
3. **Unit 4: make sure students see a comparison move before the Check asks about one** (C1-03). Before this change the compare picture looped by itself. Now it only plays if the student taps the "Compare" tab or a Play button, yet Check questions 4–6 test it. Needs Mr. Lee's decision.
4. **Unit 6: include one "not the same" case in Watch** (C1-04). All three Watch examples end with "Same!", but Check Q2 and its twin are both false. Needs Mr. Lee's decision.
5. **Unit 5: keep four pictures from moving at once**, and make sure the "Three numbers" tab and the "Taking away" row get seen before the Check (C1-08, C1-09).

## 3. Scorecard (Explore only)

| Unit | Standards / sequence | Audience | Learning arc (Look here) | Pictures / models | Math | Device |
|---|---|---|---|---|---|---|
| 1 Counting On and Back | Strong | Strong | Strong | Strong | Strong | OK |
| 2 Making Ten | OK | **Weak**: left example silent | **Weak**: Q1 trap not shown | OK | Strong | OK |
| 3 Add To / Take From | Strong | Strong | Strong | Strong | Strong | OK |
| 4 Put Together / Compare | Strong | OK | **Weak**: compare only plays if tapped | OK | Strong | OK (Part missing may wrap) |
| 5 Fast Facts | Strong | OK (long, busy) | OK | Strong | Strong | OK |
| 6 Equal Sign | OK | Strong | **Weak**: no false case shown | OK | Strong | OK (TwoSides may wrap) |

## 4. All findings

### Unit 2: Making Ten and Decomposing

**C1-01 · Major · The "Make 10 to add" example (and Now you try's Making ten) plays with no voice.**
- *Who it hurts:* first-timer who can't read, on the very first picture of the unit.
- *Evidence:* `KeepBreakFrames` has no `StepSay` captions (`diagrams/KeepBreakFrames.tsx:326-414`; build notes confirm). The Watch left (`units/MakingTenAndDecomposing.tsx:365-376`) adds none, unlike Unit 5's identical "Past 10" side, which adds a spoken `StepSay` (`units/FluencyFactsWithin20.tsx:426`). The example's `say` line is only read on a Look here or Read to me, so during autoplay the left's turn to talk is silent (and the right only talks after the left's silent pass ends). Now you try's add mode (`MakingTenAndDecomposing.tsx:520`) has the same gap: ▶️ Play "with the voice" says nothing, which breaks decision 1, and so does the mt-any Look-here play. Rule: "Explore animations speak each step (all labs)."
- *Fix:* Under the Watch left's `KeepBreakFrames`, add `<StepSay speak="7 + 4. Keep 7 whole. It needs 3. Break apart the 4. 10 and 1 make 11.">Keep 7. Fill the ten.</StepSay>`, as Unit 5 does. Better: give `KeepBreakFrames` real step captions timed to its beats (before: "Keep 7. It needs 3."; hops: "Move 3."; "10!"; after: "10 + 1 = 11."), so Unit 2 Now you try, Unit 5 and the CFU all get them. Add the same `StepSay` (built from `a`/`b`) to Now you try's add mode.
- *Layer:* 2 / 5.

**C1-02 · Major · The Watch never shows the bigger number written second, which is Check Q1's trap and half of Practice.**
- *Who it hurts:* the guesser and the behind 2nd grader who use "break apart the second number." Q1 (6 + 9) points them via mt-keep to 7 + 4, where breaking the second number is right, so the Look here confirms the wrong rule.
- *Evidence:* Watch left `big={7} small={4}` (`MakingTenAndDecomposing.tsx:366-368`). `KeepBreakFrames` takes only `big`/`small`: it always draws Keep on the left, and its `sum` equation prints `big + small` (`KeepBreakFrames.tsx:334-336`). Practice writes the smaller number first half the time (`MakingTenAndDecomposing.tsx:~692`, `smallFirst = Math.random() < 0.5`). Now you try's steppers are "Bigger number" / "Smaller number", so no Explore screen shows a bigger-second sum. This was also true before the Watch change.
- *Fix:* Add a written-order option to `KeepBreakFrames` (e.g. `first: "small"`) that writes the equation as given ("4 + 7 = ?") and shows an opening beat where the 7 slides into the 🔒 Keep box (as `CountOnBackPlayer`'s swap does). Then use **4 + 7** on the Watch left, with say "4 + 7. 7 is closer to 10. Keep 7 whole. Break apart the 4." Check: no Unit 2 Check answer is added (it shows 3, 1, 11, 10).
- *Layer:* 3 / 5.

**C1-05 · Minor · Q4's three follow-up steps still have no Look here, though the Watch now has a safe one.**
- *Evidence:* `MakingTenAndDecomposing.tsx:284` says "No Look here: the Explore's 14 − 6 shows a 2 and an 8." The new Watch right (16 − 7) shows 16, 6, 10, 1, 9 and never shows 2 or 8 (Q4's follow-up answers 2, 2, 8).
- *Fix:* Add `look: LOOK.sub` to Q4's three `then` steps (lines 270–318). A stuck student then sees "take away to 10, then the rest" acted out.
- *Layer:* 3.

**C1-06 · Minor · Now you try prints the answer under a picture that is still showing "?".**
- *Evidence:* Add mode: the static bond and strips (`MakingTenAndDecomposing.tsx:527-537`) show "9 + 1 = 10" and "10 + 3 = 13" while `KeepBreakFrames sum` above shows "9 + 4 = ?" until it plays. Subtract mode does the same (lines 560-570). Builder rule 7: the unknown's number pops in only when the picture finds it. Also, "9 + 1 = 10" is Q1's follow-up answer (1), shown on screen above the Check.
- *Fix:* Show the bond's rest part and both strips only once the picture has finished (after `onFinished`, or render them as the picture's own `strips`, as the Watch does), and before that show the bond's parts as "?".
- *Layer:* 5.

### Unit 4: Put Together / Compare

**C1-03 · Major · No comparison plays unless the student taps; Check Q4–Q6 (half the Check) test it.**
- *Who it hurts:* the first-timer who watches and then goes to the Check. Before this change, the compare picture looped by itself (the old `CompareLoop` in Now you try had no `playing`). Now it is on the Watch's 3rd tab, which never plays by itself (the pair loops forever on its own tab), and Now you try's compare (`PutTogetherCompareWordProblems.tsx:452-462`) waits for ▶️ Play or a number change.
- *Evidence:* `ExploreCarousel.tsx` autoplays only the pair when `layout="pair"`; extra tabs play only when tapped. `WatchParts` puts "Compare" third (`PutTogetherCompareWordProblems.tsx:237-252`).
- *Fix (needs Mr. Lee's decision):* (a) Shared carousel option: after both sides have had their spoken turn, play each extra tab once (with voice), then go back to the pair, quietly looping. This affects every lab using `pairLabel` + extra tabs (MG2 Units 2, 4, 5, 6 and MK labs). (b) Give the carousel's extra tabs the shared try-me glow (`data-try-sections`) until opened. (c) Unit 4 only: Now you try's compare plays once quietly on first load. (a) or (b) also fixes C1-09 and the eq-same tab in Unit 6.
- *Layer:* 3.

**C1-07 · Minor · "Fewer" (Q5) points to an example that only says "more."**
- *Evidence:* Q5 "How many fewer crayons does Ben have?" uses `LOOK.diff` → the Compare tab, whose line is "…Lily has 5 more." (`PutTogetherCompareWordProblems.tsx:241`). The gap picture ends "5 extras. The gap is 5."
- *Fix:* Make the tab's say line "Lily has 5 more. Ben has 5 fewer. Same gap." (the line doesn't name 4).
- *Layer:* 3.

### Unit 5: Fast Facts to 20

**C1-08 · Minor · Up to four pictures move at once, and the opening Watch talks for a long time.**
- *Who it hurts:* first-timer (screen is busy; which picture to watch?).
- *Evidence:* When row 2 starts (`FluencyFactsWithin20.tsx:510-535`, `:700`), row 1's pair keeps looping quietly, so 4 pictures move. During a Look here into row 1, row 2 keeps moving too (the "other side waits" rule works only inside one carousel). Spoken pass before row 2 is quiet: 4 examples, roughly 40 s.
- *Fix:* When row 2 starts on its own, stop row 1 on its end pictures (an `onSeen`/flag that sets row 1 to hold instead of loop). On any Look here, stop the carousel that isn't being looked at (a shared "pause other carousels" signal, or row-level `stop` in `useRowTwoStart`).
- *Layer:* 8.

**C1-09 · Minor · Q1/Q2's three-number idea and Q5's get-to-10 are often unseen before the Check.**
- *Evidence:* "Watch first" opens the Check after row 1 left (3 + 5). The "Three numbers" tab never plays by itself (see C1-03), and any tap in the Check keeps row 2 still for good (`useRowTwoStart`, `held`). So a student who goes to the Check meets Q1 (4 + 8 + 2) and Q5 (14 − 9) having seen neither model unless they miss twice. Mitigated: Now you try's "Try" picker glows untried sections.
- *Fix:* Same shared fix as C1-03 (a) or (b). In addition, let row 2 start after row 1's spoken pass even if the student tapped in the Check, but silently.
- *Layer:* 3.

**C1-10 · Minor · Q3 (6 + ☐ = 10) has no Look here, and two Look-here targets are unused.**
- *Evidence:* Q3 (`FluencyFactsWithin20.tsx:220-239`) has no `look`. `LOOK.within` and `LOOK.takeAdd` (lines 111, 113) are defined, their Watch spots exist, but no question uses them (this was already so before the change).
- *Fix:* Give Q3 `look: LOOK.makeTen`. The Past 10 side (8 + 5) shows a ten-frame's empty boxes being filled ("8 + 2 = 10") and never shows 4. Delete the two unused LOOK entries or leave them with a comment.
- *Layer:* 3.

### Unit 6: Equal Sign and Equations

**C1-04 · Major · Every Watch example ends "Same!", but Check Q2 (and its twin) and the Practice "true/false trap" are false.**
- *Who it hurts:* the guesser, who learns "Is it the same? Yes." Q2's Look here (eq-scale) opens 6 + 3 = 5 + 4, "Same! Both sides are 9."
- *Evidence:* `EqualSignAndEquations.tsx:319-366`: left 6 + 3 = 5 + 4 (true), right 7 + 2 = 4 + ☐ (made true), tab 9 = 9 (true). Now you try's default is also true (lines 381-384). Practice bucket `trueFalseTrap` (line 614). Builder rule: verify a taught statement from more than one direction.
- *Fix (needs Mr. Lee's decision, it changes the approved pair):* (a) Make the left a false case, e.g. **6 + 3 = 5 + 3** ("9 and 8. Not the same."), keeping the right (box) as the true case. Then the pair truly shows two cases; eq-balance (Q1, "which is the same?") could move to the "No adding needed" tab or the right. Check answers: 9 and 8 are not Unit 6 answers; the addend 3 equals Q5's answer, but only as a given number, which the 2026-11-26 shared-number exception allows. (b) Keep the pair and add a 4th tab "Not the same" (6 + 3 = 5 + 3) for eq-scale.
- *Layer:* 3 / 6.

**C1-11 · Minor · Q3 (a box question) points to the example without a box.**
- *Evidence:* Q3 "7 + 1 = 6 + ☐" uses `LOOK.scale` → left "Same on both sides?" (`EqualSignAndEquations.tsx:210`, `:322`). The right, "What goes in the box?", is the one that acts out Q3's procedure (add up one side, fill the other side to match). The builder probably avoided the right because its count "1, 2, 3, 4, 5" passes 2, but Q5's Look here already accepts the same pass-through (it passes 3).
- *Fix:* Point Q3 to `eq-missing` (`look: LOOK.missing` with its say "Look here. Make both sides the same."). If Mr. Lee prefers to avoid the pass-through, keep it as is.
- *Layer:* 3.

**C1-12 · Minor · The box example never crosses 10, so it can't show Q5's make-10 nudge.**
- *Evidence:* Q5's nudge is "8 needs how many to make 10? Then 1 more makes 11" (`:259`). The right example, 7 + 2 = 4 + ☐, counts 1…5 inside 10.
- *Fix:* Use a box example that crosses 10 and avoids Unit 6 answers, e.g. **9 + 4 = 8 + ☐ (5)**: "9 + 4 is 13. 8 needs 2 to make 10, then 3 more" (the count passes 2 and 3, the same known pass-through). Or leave it and accept that counting on matches Q5's show-it (9, 10, 11).
- *Layer:* 5.

### All units

**C1-13 · Minor · Counting in a Look-here example passes through the question's answer (the known issue).**

| Unit / Look here | Question → answer | Where it is passed |
|---|---|---|
| U1 cob-count | Q1-then 11, Q2-then 10 | left counts 10, 11 (also printed in its say line) |
| U1 cob-back | Q3 9 | right counts back 10, 9 |
| U1 cob-back-rule | Q4 4 | hop labels / take-away cells 1–5 |
| U3 atf-story | Q1-then 11 | frog counts 9, 10, 11, 12 |
| U4 ptc-whole | Q1 9 | counts on 8, 9, … 13 |
| U4 ptc-diff | Q4/Q5 4 | extras 1–5 |
| U5 flu-pair | Q1-then 14 | 10 … 11–15 |
| U6 eq-missing | Q5 3 | box count 1–5 |

- *How much it matters:* little. In every case the example is a different problem, the number is passed in the middle of a count, never ended on, and never named as an answer. A student would have to know which counted number to copy, and that is the skill. Copying is likeliest for U1 cob-count, where the say line prints "10, 11, 12, 13" right under the picture. No Look here **ends** on, or **states**, its question's answer. Unit 2's and Unit 5's make-10/get-to-10 Look heres are fully clean.
- *Fix:* None needed. Optional: for U1 left, make the say line "Start at the bigger number, 9. Count on 4." and let the step captions say the numbers.
- *Layer:* 3.

**C1-14 · Minor · Wide pictures may wrap in a ~300 px pair column (unverified).**
- *Evidence (code estimates):* `TwoSides` compact is about 120 + 56 + 120 px plus gaps and box padding, with `flexWrap: "wrap"` (`diagrams/EqualSides.tsx:283`). At ~300 px the "Other side" drops below the "First side" and the spot-for-spot comparison is lost. It probably fits the ~350 px iPad-portrait column. `PartMissingPlayer` compact is three 84 px boxes, two signs and a "Part — missing!" tag, `flexWrap: "wrap"` (`AnimKit.tsx` MissingBoxesPlayer stage), so the Total box likely wraps (Unit 4 right). `CountOnBackPlayer`'s `HopLine` floors its width at 280 px (`CountAnimations.tsx:~85`), so it overflows slightly in a column under 280 px. Its boxes are `nowrap` and fit. `FrogStory` compact looks fine.
- *Fix:* Wrap `TwoSides` and `MissingBoxesPlayer` stages in `<FitWidth>` (or `nowrap` when `compact`), as the builder rule requires. Floor `HopLine` at the measured width, not 280. Screenshot all three at 300 px and 820×1180.
- *Layer:* 8.

**C1-15 · Minor · Each Watch say line prints the result from the first frame, under a picture that shows "?".**
- *Evidence:* E.g. U2 "…10 + 1 = 11", U3 "It went up to 12", U4 "7 are orange", U6 "5 goes in the box". The carousel renders `say` all the time (`ExploreCarousel.tsx` renderSide). Builder rule 7: the unknown's number appears only when the picture finds it. Watch examples teach rather than ask, so this hurts less than in a Check.
- *Fix:* Keep say lines to the strategy ("Start at 8. Add 4 more. Did it go up?"), and let the picture's last caption give the result. Or accept it as the pattern for Watch (Mr. Lee's call; MK labs do the same).
- *Layer:* 5.

**C1-16 · Polish · Now you try starts on the same numbers as the Watch.**
- *Evidence:* U4 6 + 7 / 13 − 6 / Lily 8, Ben 3 (`PutTogetherCompareWordProblems.tsx:280-307`). U5 3 + 5, 8 + 5, 3 + 5 + 7 (`FluencyFactsWithin20.tsx:551-560`). U6 6 + 3 = 5 + 4 (`EqualSignAndEquations.tsx:381-384`). The first Play repeats the Watch.
- *Fix:* Pick new defaults that keep every control working and avoid Check answers. Examples: U4 7 + 8 (total 15, part 7), Lily 7 / Ben 2. U5 2 + 6, 9 + 3, 6 + 2 + 8. U6 7 + 2 = 6 + 3. Check each against that unit's answer list first.
- *Layer:* 3.

**C1-17 · Polish · Decision 1 is applied a little differently from unit to unit.**
- *Evidence:* Switching mode plays the new picture once, quietly, in U1 (`fresh`) and U2 (`change(setMode)`), but only shows the before picture in U5 (`openMode`: stop + bump). U4's own part-missing picture doesn't play on a number change (documented bend). U6 box mode doesn't auto-play (documented, correct: it would show the answer).
- *Fix:* Make U5's `openMode` call `playQuiet()` like U1/U2, or make U1/U2 match U5. Ask Mr. Lee to OK the U4 and U6 exceptions (both are sensible).
- *Layer:* 8.

**C1-18 · Polish · Unit 1's Now-you-try comment is wrong about Check answers.**
- *Evidence:* `CountingOnAndBack.tsx:271` says 6 + 3 and 11 − 4 have "no CFU answer", but 9 is Q3's answer and 7 is Q2's answer. No Look here opens them, and they only show after a tap, so the effect is tiny.
- *Fix:* Correct the comment. If you want to change the numbers, 11 − 5 is the only crossing-10 take-away of 2–5 that avoids every Unit 1 answer, and that is the Watch's own example, so keeping the defaults is fine.
- *Layer:* 3.

## 5. Persona walkthrough highlights

- **Non-reader, Unit 2:** autoplay starts. The left picture (7 + 4) moves counters into the ten in silence, then the right starts talking ("Start at 16. Take away 6. 10!"). The Check opens after the silent left pass. Q1 "6 + 9. Which number do you break apart?" is read, and they type 9. Second miss → "Look here. Which number is closer to 10?" → the left plays (silently) a sum where the bigger number is first. Nothing they saw contradicts "break the second one." (C1-01, C1-02.)
- **Guesser, Unit 4:** watches the pair, goes to the Check, gets Q1–Q3 (parts), then Q4 "How many more crayons does Lily have?" They have never seen rows match up. Two misses → the Look here opens the Compare tab and plays it well ("Match them up. Count the extras: 1, 2, 3, 4, 5"). It works, but only after two failures. (C1-03.)
- **Behind 2nd grader, Unit 6 Q2 "6 = 2 + 3. Is it true?"** taps Yes twice → Look here → "Same! Both sides are 9." The procedure is right, but every example they have seen says "Same!" (C1-04.)

## 6. What's working well

- Every pair shows two real cases: count on / count back, make 10 / get to 10, up / down, total unknown / part unknown, within 10 / past 10, get to 10 / count up, true check / missing box. None repeats with other numbers.
- Efficient strategies everywhere: the swap to start at the bigger number (U1, U4, U5), keep-the-ten (U2, U5), get to 10 first (U2, U4's 13 − 6, U5), count back only 4–5 (U1, U3), count up from 8 (U5).
- Every Look-here id resolves to a real spot. No Look-here example ends on or names its question's answer. The pair's "other side waits at its start" keeps the silent side from showing an answer.
- Unit 5's two-row voice queue is careful: row 2 waits for row 1's spoken pass, and any outside tap keeps it still, so two voices never overlap.
- Unit 6 box mode not auto-playing (it would reveal the box) is the right call.

## 7. Rule gaps (proposed sentences for math-lab-builder.md)

- **(Source: MG2 Watch round 1, C1-01; all animated labs)** "Every Watch example speaks: a player with no step captions gets a `StepSay` (or `speak=`) under it, because an example's `say` line is read only on a Look here or Read to me."
- **(Source: MG2 Watch round 1, C1-02; K–2)** "The Look-here example for a 'which number' trap shows the trap's order (e.g. the bigger number written second), not the case where the wrong rule also works."
- **(Source: MG2 Watch round 1, C1-03/C1-09; K–5)** "A Check idea taught only on a carousel's extra tab, or on a picture that waits for a tap, must also be seen without a tap before the Check (an extra tab that plays once after the pair, or a glowing try-me tab)." Scope question for Mr. Lee: K–5 only, or all grades?
- **(Source: MG2 Watch round 1, C1-04; all grades)** "A Watch that asks a yes/no idea ('Same on both sides?') shows at least one 'no' case."

## 8. What I could not check

- Real rendering: pair column widths, wrapping and HopLine overflow (C1-14) are estimated from code only.
- Real speech timing: how long each voice turn lasts, and whether Unit 5's row 2 hand-off feels natural.
- Reduced-motion behaviour of the new Now-you-try play-once paths.
- Real students.

**Counts:** Blocker 0 · Major 4 (C1-01 to C1-04) · Minor 11 (C1-05 to C1-15) · Polish 3 (C1-16 to C1-18).
