# MG2 "Add, Take Away, and Make 10": Explore "Watch" side-by-side, round 2 (curriculum re-review)

- **Lab:** MG2 Addition and Subtraction Within 20, Units 1–6, **Explore only** (Watch pairs and tabs, Now you try, every Check "Look here" target), plus the shared changes: `shared/anim/ExploreCarousel.tsx` (extra tabs play once after the pair) and `shared/anim/FitWidth.tsx` (`ShrinkToFit`).
- **Round:** 2 (re-review). **Date:** 2026-12-03.
- **Grade band assessed:** K–1 (first-time 1st graders and behind 2nd graders, iPad, audio-first).
- **Sources:** `explore-watch-plan.md`, `watch-round-0-build.md`, `watch-round-1-merged.md` (Mr. Lee's decisions), `watch-round-1-fixes.md` (with his two later answers), my `watch-round-1-curriculum.md`.
- **Not findings (Mr. Lee decided):** count-throughs left as they are; the Unit 4 and Unit 6 Now-you-try exceptions; Unit 6 left is false (6 + 3 = 5 + 3); Unit 2 left written 4 + 7; extra tabs auto-play; the Unit 4 Compare line "Match them up. How many more? How many fewer?".
- **Assumed / how checked:** code only (no browser, no speech heard). Pair column about 300 px at its narrowest, about 330–350 px on iPad portrait (estimated from the carousel's `flex: 1 1 300px` and padding).

## 0. Status of round-1 fixes

| ID | Status | Evidence |
|---|---|---|
| C1-01 Unit 2 left silent | **Fixed** | `KeepBreakFrames captions` speaks each beat ("4 + 7." → "Keep the bigger number whole: 7." → "Break apart 4. Fill the ten first." → "7 + 3 = 10." → "10 + 1 = 11."), each beat waits for its speech (`diagrams/KeepBreakFrames.tsx:201-224`, `:404-418`). Now you try's Making ten is inside `SpeakSteps on={now.p.speak}` with `captions` (`units/MakingTenAndDecomposing.tsx:549-552`); the mt-any Look here plays with the voice (`playOnceAfterScroll`, `:499`). See C2-02 for timing. |
| C1-02 bigger number written second | **Fixed** | Watch left is `big={7} small={4} smallFirst` (`MakingTenAndDecomposing.tsx:374-380`): "4 + 7 = ?" in written colors, the boxes start Break apart (4) left / Keep (7) right, then slide past each other (`KeepBreakFrames.tsx:380-401`, order swap at `:458`/`:477`). Q1 (6 + 9) now points to an example where the kept number is written second. |
| C1-03 extra tabs never play | **Fixed, but caused a new problem** | Tour after the right's turn (`shared/anim/ExploreCarousel.tsx:229-255`, trigger `:365`). Logic checked: Look here, tab tap, side Play and `paused` all end it; Watch first unchanged; reduced motion and `autoplay={false}` skip it. New problem: C2-01. |
| C1-04 no "not the same" case (Unit 6) | **Fixed** | Left is `TwoSides a={6} b={3} c={5} d={3}` (`units/EqualSignAndEquations.tsx:341`); the player rings the left-over one and ends "Not the same. 9 is not 8." with "≠" (spoken "is not the same as") (`diagrams/EqualSides.tsx:166-186`, `shared/anim/Equation.tsx` SAY_SIGN). Q2 (false) → eq-scale → this false case; Q1 ("which is the same") → eq-balance → 9 = 9 tab; Q3 → box example. None states its question's answer. |
| C1-05 Unit 2 Q4 follow-ups | **Fixed** | `look: LOOK.sub` on all three steps (`MakingTenAndDecomposing.tsx:285`, `:301`, `:320`); 16 − 7 never shows 2 or 8. |
| C1-06 Now you try prints the answer | **Fixed** | Bond parts "?" and both strips hidden until `now.done` (`MakingTenAndDecomposing.tsx:432-450`, `:557-605`). `p.play()` bumps `run`, so a number change hides them again (`shared/anim/player.tsx:95-100`). |
| C1-07 "fewer" points to a "more" example | **Fixed (Mr. Lee's wording)** | Line now asks "How many more? How many fewer?" (`PutTogetherCompareWordProblems.tsx:257`). Small follow-up: C2-04. |
| C1-08 four pictures at once / Look-here pause | **Partly** | Done as the merged list asked: a Look here into one row stops the other at its start (`FluencyFactsWithin20.tsx:528-561`, carousel `paused` `:257-289`). Still open (not asked): once row 2 starts, row 1's pair keeps looping, so 4 pictures move. Carry to Mr. Lee (Polish). |
| C1-09 Three numbers / row 2 unseen | **Fixed** | Row 2 waits for row 1's `onPassDone` (now after the Three numbers tab), then starts loud or quiet (`FluencyFactsWithin20.tsx:556-560`, `:727-733`). |
| C1-10 Unit 5 Q3 no Look here | **Fixed** | `look={LOOK.makeTen}` (`FluencyFactsWithin20.tsx:241`); 8 + 5 never shows 4. |
| C1-11 Unit 6 Q3 points to the wrong example | **Fixed** | `look={LOOK.missing}` (`EqualSignAndEquations.tsx:214`). |
| C1-12 box example doesn't cross 10 | Skipped (merged list: skip unless trivial) | — |
| C1-13 count-throughs | Decision (left) | — |
| C1-14 wide pictures wrap | **Fixed (code)** | `ShrinkToFit` on TwoSides and Part missing in the pair (`EqualSides.tsx:290`, `AnimKit.tsx:205`); `HopLine` uses the measured width (`CountAnimations.tsx:83-86`). Hops land correctly; their start points are slightly short while scaled (C2-03). Browser check still owed. |
| C1-15 say lines state the result | **Fixed** | All Watch key lines give the strategy or ask (U1 `:220`, `:239`; U2 `:363`, `:395`; U3 `:242`, `:253`; U4 `:228`, `:244`; U5 `:371`, `:403`, `:437`, `:473`; U6 `:330`, `:348`). The Unit 2 "Same total" tab still names 13, but it has no "?" to give away. |
| C1-16 Now you try repeats the Watch | **Fixed** | U4 7 + 8, Lily 7 / Ben 2; U5 2 + 6, 8 + 7, 6 + 2 + 8. U6 kept 6 + 3 = 5 + 4 with a good reason (now a true contrast to the Watch's false 6 + 3 = 5 + 3). |
| C1-17 decision 1 applied unevenly | **Fixed** | U5 `openMode` plays once quietly (`FluencyFactsWithin20.tsx:608-611`); U4/U6 exceptions OK'd by Mr. Lee. Small side effect: C2-05. |
| C1-18 wrong comment | **Fixed** | `CountingOnAndBack.tsx:281-283`. |

**Tally:** Fixed 14 · Fixed but caused a new problem 1 (C1-03) · Partly 1 (C1-08, the rest wasn't asked) · Skipped/decided 2 (C1-12, C1-13).

## 1. Verdict

**Ready for students after one small shared fix.** Every round-1 Major is fixed: Unit 2's make-10 example now talks and shows the trap order (4 + 7, the 7 kept), the compare and three-number tabs now play on their own, and Unit 6 shows a "not the same" case. Every Look-here id resolves to an example that teaches its question without stating its answer. The one thing to fix is in the shared carousel: the new extra-tab tour swaps the Watch picture while most students are already in the Check below it, so the page can jump under them (C2-01).

## 2. Top 5 changes

1. **Carousel tour: stop the page from jumping** (C2-01, all 16 pair carousels with tabs). Hold the Watch's height during the tour; better, run the tour only while the pair is still talking.
2. **Unit 2 make-10 picture: show each step when the voice says it** (C2-02). The "10 + 1 = 11" strip and the total pop in while the voice is still saying "7 + 3 = 10".
3. **Make hops start from the right spot when a picture is shrunk** (C2-03, shared `useHops`).
4. **Unit 4 Compare: end the picture with "Lily has 5 more. Ben has 5 fewer."** (C2-04), so the "fewer" question it asks gets answered in those words.
5. **Unit 5 flu-order Look here: play with the voice** (C2-05).

## 3. Scorecard (Explore only, after round-1 fixes)

| Unit | Standards / sequence | Audience | Learning arc (Look here) | Pictures / models | Math | Device |
|---|---|---|---|---|---|---|
| 1 Counting On and Back | Strong | Strong | Strong | Strong | Strong | OK (browser unchecked) |
| 2 Making Ten | Strong | Strong | Strong | OK (C2-02 timing) | Strong | OK (tour jump, C2-01) |
| 3 Add To / Take From | Strong | Strong | Strong | Strong | Strong | OK |
| 4 Put Together / Compare | Strong | Strong | Strong | OK (Part missing hops, C2-03) | Strong | OK (tour jump) |
| 5 Fast Facts | Strong | OK (long, busy: C1-08 rest) | Strong | Strong | Strong | OK (tour jump) |
| 6 Equal Sign | Strong | Strong | Strong | OK (TwoSides hops, C2-03) | Strong | OK (tour jump) |

## 4. All findings

### Shared (every lab with a pair carousel and extra tabs)

**C2-01 · Minor · The extra-tab tour swaps the Watch picture while the student is usually already in the Check, so the page can jump under them, and the quiet tour is rarely seen.**
- *Who it hurts:* the guesser and the behind 2nd grader, who go to the Check as soon as "Watch first" opens it (after the left's first pass, before the tour starts). They are typing on the number pad below.
- *Evidence:* `startTour` (`shared/anim/ExploreCarousel.tsx:237-244`) stops both sides and switches the carousel from the pair (two compact pictures side by side) to one full-size extra tab (`render` without `compact`, `:463-470`), then back to the pair after the last tab (`endTour`, `:246-255`). The two views have different heights (e.g. MG2 U2: KeepBreakFrames with sum + strips vs SameTotalPlayer; U4: Put together / Part missing vs CompareLoop at `scale 1.6`). Nothing holds the carousel's height. Everything below the Watch (Now you try, the Check, its floating number pad) moves up or down twice per tour, about 20–40 s after the Check opened. Safari on iPad doesn't keep the page still when content above changes size (no scroll anchoring, as far as I know; not checked on a device). If the student has tapped in the Check, the tour runs quietly (`startTour(R.speak)`, `:365`, `:234`), usually above the screen they are looking at, so it teaches little and only moves the page.
- *Where it runs (examples beyond the pair):* MG1 ComparingTwoDigitNumbers (1 tab), TenMoreTenLess (2), TensAndOnes (1); MG2 U2, U4, U5 row 1, U6 (1 each); MG3 ComparingOrderingLength (1), MeasuringWithUnits (1); MG4 ComposingShapes (**3**: the longest, about 30–40 s more voice), DefiningAttributes (1), PartitioningShapes (1); MK1 ComparingGroupsAndNumerals (1), CountingOnAndForward (1), WritingAndMatchingNumerals (1); MK2 WordProblemsWithin10 (2). None passes `autoplay={false}`/`loop={false}`; all extra tabs use players that call `onFinished` with `keepEnd` false (the same path as the tabs layout's autoplay), so none gets stuck. Look-here behaviour in these labs is unchanged (a Look here ends the tour first, `:299`). Spot-checked MG1 TensAndOnes "14" and TenMoreTenLess "Add tens" (no Look here): neither shows a Check answer. 2-example pairs and tabs layouts are untouched.
- *Fix:* (a) **No decision needed:** in `startTour`, read the carousel root's height (`p.rootRef.current.offsetHeight`) and set it as the root's `minHeight` until `endTour` / `endTourByHand` / `paused`, so the content below never moves up; it can still grow if a tab is taller. (b) **Mr. Lee's call** (his decision said the tabs play "with its voice"; the quiet tour was the fixer's addition): when the pair has gone quiet (`!R.speak`), skip the tour and call `passDone()` instead. Unit 5's row 2 still starts quietly after row 1 (C1-09 is unaffected).
- *Layer:* 8 (and 3).

**C2-03 · Polish · Inside `ShrinkToFit`, flying counters start a little short of where they come from (they land correctly).**
- *Evidence:* `useHops` measures the source and target in screen pixels (`getBoundingClientRect`, `shared/anim/motion.ts:44-47`) and plays `translate(dx, dy)` on the target, which sits inside the scaled box (`ShrinkToFit`, `shared/anim/FitWidth.tsx:80`). The scale applies to the translate too, so the counter starts at `scale × distance` from its target, not at its source. It always ends on `translate(0,0)`, its real cell, so **every hop lands home**. At about 0.8 scale (a 300 px column) a Part missing hop (about 120 px across the row) starts about 25 px short; TwoSides' box counters start about 10–15 px off the box. On iPad portrait the scale is about 0.95–1, so it barely shows. KeepBreakFrames (Unit 2/5) isn't inside ShrinkToFit, and its own hoppers are placed in unscaled pixels, so it is fine; `useFlip` has the same issue but nothing scaled uses it today.
- *Fix:* in `useHops` (and `useFlip`), divide by the stage's own scale: `const sc = stage.getBoundingClientRect().width / (stage.offsetWidth || 1) || 1;` then use `dx / sc`, `dy / sc` (and `lift / sc`). This also fixes MK2's `FitWidth` story players if they use hops.
- *Layer:* 5.

### Unit 2: Making Ten

**C2-02 · Minor · In the talking make-10 play, the second strip and the total pop in before the voice gets there.**
- *Who it hurts:* the non-reader, who follows the voice: they hear "7 + 3 = 10" while "10 + 1 = 11" and the 11 in "4 + 7 = ?" appear.
- *Evidence:* staged play (`captions`/`smallFirst`) moves its captions phase by phase and each waits for its speech (`KeepBreakFrames.tsx:201-224`), but the "10!", both strips and the total run on the fixed "once" timeline started at phase 2 (`:334-365`, `t0 = landed + (k === 0 ? 200 : gap2)`). For 4 + 7: "10!" and strip 1 at about 3.5 s, strip 2 and the total at about 4.6 s; phase 3 ("7 + 3 = 10.") starts at about 3.5 s and holds at least 1.5 s plus its speech, so phase 4 ("10 + 1 = 11.") starts at about 5 s or later. The answer shows 0.5–1.5 s early (more with a slow voice), during the previous step's sentence. The fixer noted this (`watch-round-1-fixes.md` §7). Same in Now you try's Making ten ▶️ Play.
- *Fix:* when `staged`, drive the later items by phase instead of the timeline: "10!" and strip 1 appear when phase reaches 3, strip 2 and the total (and the "?" leaving) when phase reaches 4. E.g. skip the `laterRefs` animation when `staged` and set each item's opacity from `phase` in the render. Unstaged runs (Unit 5, CFU, Show me) stay as they are.
- *Layer:* 5.

### Unit 4: Put Together / Compare

**C2-04 · Polish · The Compare tab asks "How many more? How many fewer?" but its picture only answers "The gap is 5."**
- *Evidence:* line `PutTogetherCompareWordProblems.tsx:257` (Mr. Lee's wording, not a finding). The picture's last caption is "5 extras. The gap is 5." (`diagrams/JoinAnimations.tsx:699`). Q5 ("How many fewer crayons does Ben have?") Look here opens this tab, so a student hears "how many fewer?" and is left to work out that the gap is the answer.
- *Fix:* give `CompareLoop` an optional `sayMoreFewer` (Watch only) that makes the final caption "Lily has 5 more. Ben has 5 fewer." (names and colors from `rows`). The result is then said after the picture finds it, like every other Watch example (C1-15). CFU and Practice Show me keep "The gap is 5."
- *Layer:* 3.

### Unit 5: Fast Facts

**C2-05 · Polish · The flu-order Look here now plays Now you try quietly.**
- *Evidence:* the Look here calls `openMode("three")` (`FluencyFactsWithin20.tsx:615`), which since C1-17 calls `playQuiet()` (`:597-611`). Every other Look-here play in the lab speaks. (Before, it didn't play at all, so this is not worse; the spot is mainly the "🔀 Move the numbers around" button.)
- *Fix:* in that Look-here handler, `setMode("three"); setLoud(true); player.playOnceAfterScroll();` so it starts after the "Look here" line, with the voice.
- *Layer:* 3.

### Carried over (not new)

- **C1-08 remainder · Polish · needs Mr. Lee's decision.** After row 2 starts, row 1's pair keeps looping, so four pictures move at once on Unit 5. Option: when row 2 starts on its own, hold row 1 on its end pictures (a `hold` prop on the carousel, or start row 2 with row 1 `paused`). The merged list didn't ask for it.

## 5. Persona walkthrough highlights

- **Non-reader, Unit 2:** autoplay. Left: "4 + 7." The boxes slide: "Keep the bigger number whole: 7." "Break apart 4. Fill the ten first." Three counters hop. While the voice says "7 + 3 = 10", the "10 + 1 = 11" strip and the 11 pop in (C2-02), then the voice catches up. Check Q1 "6 + 9. Which number do you break apart?" Two misses → "Look here. Which number is closer to 10?" → the left replays with the 7 written second and kept. The trap is now taught. Good.
- **Guesser, Unit 4:** watches the left, the Check opens, they start Q1 and tap the number pad. About 25 s later the Watch above switches to the Compare tab quietly and back. On iPad the Check may shift while they type (C2-01). At Q4 they miss twice → the Look here plays Compare with the voice ("Match them up… The gap is 5"). Works, as before.
- **Behind 2nd grader, Unit 6 Q2 "6 = 2 + 3. Is it true?"** taps Yes twice → "Look here. Add up each side." → the left plays 6 + 3 vs 5 + 3: the frames line up, one is left over, "Not the same. 9 is not 8." This is exactly the idea the question needs. Fixed.

## 6. What's working well

- Unit 2's left now shows the trap order and the swap, and it talks; the Check's Q1 Look here finally contradicts "break apart the second number".
- Unit 6 has a true pair (one "not the same", one box made the same), with the yes-case on the tab, and each Look here is re-pointed to the case that matches its question.
- The carousel tour code is careful: any student action (Look here, tab, a side's Play, Stop, `paused`) ends it cleanly, Watch first is untouched, reduced motion and `autoplay={false}` skip it, and it runs once per visit.
- Unit 5's two rows: a Look here into one row holds the other at its start, and row 2 waits for row 1's whole pass, so two voices never overlap.
- Now you try never prints the answer before the picture finds it (Unit 2 bond and strips).

## 7. Rule gaps (proposed sentences for math-lab-builder.md)

- **(Source: MG2 Watch round 2, C2-01; all labs with animated Explore)** "A picture that changes on its own while the student may be working below it (a carousel switching tabs, a row starting) keeps its height steady (hold the old height as a min-height), so the Check and number pad never jump."
- **(Source: MG2 Watch round 2, C2-02; all animated labs)** "In a talking play, every number that appears is shown on the beat whose caption says it, not on a separate clock."
- **(Source: MG2 Watch round 2, C2-03; all labs)** "Hop and slide animations measured on screen must divide by any CSS scale on the stage (FitWidth / ShrinkToFit), so counters start where they come from."

## 8. What I could not check

- Real rendering at 820×1180 and in a 300 px column: whether the tour actually moves the Check on an iPad (C2-01), how big the ShrinkToFit scale is (C2-03), the Unit 2 swap and caption timing with real speech (C2-02).
- The extra-tab tour in each of the 12 other labs in a browser (checked from code: no opt-outs, all tabs use standard players).
- Reduced-motion paths and real students.

**Counts (new findings):** Blocker 0 · Major 0 · Minor 2 (C2-01, C2-02) · Polish 3 (C2-03, C2-04, C2-05). Carried over: C1-08 remainder (Polish, needs decision).
**Round-1 items:** Fixed 14 · Fixed but caused a new problem 1 (C1-03 → C2-01) · Partly 1 (C1-08) · Skipped/decided 2.
