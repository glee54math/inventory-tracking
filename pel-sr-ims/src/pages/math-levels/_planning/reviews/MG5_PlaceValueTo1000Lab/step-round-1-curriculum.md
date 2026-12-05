# MG5 Place Value to 1000: step round 1, curriculum and design review

- **Lab:** MG5 Place Value to 1000 (`MG5/PlaceValueTo1000Lab/`, shell `MG5/MG5_PlaceValueTo1000Lab.tsx`)
- **Round:** step round 1. This reviews the 2026-12-04 step-player build (`step-round-0-build.md`). It is not the old round 1.
- **Date:** 2026-12-04
- **Grade band:** 2nd–3rd (grade 2 lab). Assumed students: second graders seeing this for the first time, plus older students who are behind. iPad, with read-aloud.
- **Scope:** Units 3 (Reading & Writing) and 4 (Comparing): the Watch steps, the Check questions, where each "Look here" lands, and the show-its. Also whether Units 1–2 should keep the old carousel, and anything else in the lab that breaks a builder rule.
- **IDs:** `SC1-nn`, so they don't clash with the earlier rounds' `C1-nn`.
- **Standard:** the approved step-player design: Mr. Lee's answers in `MG5_ExtendingAdditionAndSubtractionLab/redesign-2026-12-04/answers.json` (2A, 5A, 6A), plus `math-lab-builder.md`.
- **Evidence:** code (`git diff` of the 3 changed MG5 files, `shared/anim/StepFramePlayer.tsx`, `shared/anim/ExploreCarousel.tsx`, `shared/components/KCheck.tsx`) and the builder's screenshots in `step-screenshots/`. I did not run the lab myself.

## 1. Verdict
**Ready after fixes.** The step lists work well. Each step's written line is correct and in the right colors. Almost every "Look here" lands on the step that teaches that idea without giving away the Check's answer. The biggest problem: the step player never plays the tab examples on its own. Before this change, "Which way it points" (how the > and < signs work) and "340: no ones" each played once after the pair. Now a student who doesn't tap the tabs reaches the sign questions without ever seeing the sign taught.

## 2. Top 5 changes
1. **SC1-01 (Major):** Bring back the "tabs play once after the pair" opening for the step player. The sign lesson and the "no ones" example are otherwise never seen unless the student taps a tab.
2. **SC1-02 (Major):** Unit 3, Check 4. The show-it for "Write five hundred forty-two" writes "542 = 500 + 40 + 2". The very next step asks "542 = 500 + ☐ + 2".
3. **SC1-03 (Major):** Unit 4, Check 1 and its twin. The show-it now stops at the hundreds step, but that step's line "Hundreds: 6 > 3" (twin: "2 < 7") already shows the sign the next step asks for.
4. **SC1-04 (Minor, needs Mr. Lee):** Units 1–2 keep the old carousel, where both side-by-side pictures move and loop at the same time. Mr. Lee said on 2026-12-04 (answer 5A) that this is "too visually distracting". Move Unit 1 to the step player, or at least make one side play at a time.
5. **SC1-05 (Minor):** Unit 4 Watch. The step "The same. Look at the tens." carries the hundreds line ("Hundreds: 3 = 3"), so the voice says "look at the tens" and then reads a hundreds comparison.

## 3. Scorecard (Units 3–4 changed parts; Units 1–2 unchanged since round 3)
| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Hundreds, Tens, Ones | OK | OK | OK | OK | OK (both sides move at once, against 5A) | Strong | OK | OK |
| 2 Counting | OK | OK | OK | OK | OK (same) | Strong | OK | OK |
| 3 Reading & Writing | Strong | Strong | **Weak**: "340: no ones" never plays unless tapped (SC1-01) | Strong | Strong | Strong | **Weak**: the 542 show-it gives the next step's 40 (SC1-02) | OK |
| 4 Comparing | Strong | OK | **Weak**: the sign lesson tab never plays unless tapped (SC1-01) | OK | OK | Strong | **Weak**: the Q1 show-it shows the next step's sign (SC1-03) | OK |

## 4. All findings

### Shared step player (affects Units 3 and 4)

**SC1-01 · Major · Layer 3 (learning arc)**
- **Who it hurts:** All three personas, at the Unit 4 Check steps that ask for a sign: Q1 "612 ☐ 389", Q3 "456 ☐ 465", Q4 "421 ☐ 412" and "Read it". Also at Unit 3 Q3's "Write seven hundred sixty", which needs a 0 in the ones place.
- **Evidence:**
  - `shared/anim/StepFramePlayer.tsx:446-455` starts the left example. `:530-536` (`onEnd`) then plays the right example once and stops, setting `chain.current = false`. Nothing ever plays the tab examples.
  - The old `ExploreCarousel.tsx:376-380` did: "each extra tab plays once with its voice, then back to the pair (Mr. Lee 2026-12-03, C1-03)".
  - In Unit 4 the third example is "Which way it points" (`ComparingNumbers.tsx:352-359`). It is the only place where the open side and the point of the sign are taught. In Unit 3 it is "340: no ones" (`ReadingWritingNumbers.tsx:357-363`).
  - Today a student first sees the sign lesson only after 2 misses, when a "Look here" jumps into that tab. The pair does write "512 > 498" and read it as words, but never explains which way the sign points.
- **Fix:** In `StepCarousel`, copy the old opening tour. When the right example ends while `chain.current` is still on and there are more than 2 examples, switch the view to each extra tab in turn, play it once with its voice, then go back to the pair. Skip the tour if the student has tapped outside (`quiet`) or uses reduced motion, as `ExploreCarousel` does.
  - This is a change to shared code. Check MG5 Extending too: its units also use `StepCarousel` with tabs.
  - Mr. Lee's 5A answer only says one example plays at a time. Playing the tabs one after another still keeps that.

**SC1-06 · Minor · Layer 8 (device)**
- **Who it hurts:** Phone-width and stacked layouts (under about 700 px). At the iPad's 820 px the pair sits side by side, so this does not happen there.
- **What's wrong:** Each step list grows by about 60 px per step. When the pair stacks, the right example's list grows under the left one while the Check is already open. The Check and the number pad slide about 300 px down while the student is working.
- **Evidence:** `StepFramePlayer.tsx:311-335`; compare `u3-explore-390.png` with `u3-pair-end-390.png`.
- **Fix:** When stacked, either reserve the list's final height (`minHeight` from the frame count), or skip the right example's opening play once the Check has opened. Low priority.

**SC1-07 · Nit · Layer 4 (getting unstuck)**
- **What's wrong:** After a "Look here", the yellow "look" mark (`lookKey`) stays on whichever step is current, even after the student presses Next or Back. It clears only on Play or a tab change.
- **Evidence:** `StepFramePlayer.tsx:511`, `:520-523`.
- **Fix:** Clear `lookId` in `onStep` when `auto` is false.

### Unit 3: Reading & Writing Numbers

**SC1-02 · Major · Layer 7 (mastery) and builder rules**
- **Where:** Check 4, "Write five hundred forty-two" → then "542 = 500 + ☐ + 2".
- **Who it hurts:** The guesser and the student with a gap. They see the answer 40 on the 3rd miss, then copy it into the next step.
- **What's wrong:**
  - The show-it `ShowPlay frames={threeWaysFrames(542)}` (`ReadingWritingNumbers.tsx:277`) plays all 6 steps. Step 3 writes "4 tens. 40. / 500 + 40". Step 5 writes "542 = 500 + 40 + 2".
  - The next step's answer is 40.
  - This breaks `math-lab-builder.md:903` ("Trim the first step's praise and show-it so they don't give away a later step's answer"), the "No earlier giveaway" rule (`:446`), and the approved design ("never show the next step's answer").
  - The builder flagged this as decision 6 and left it. It was there before, but now the steps stay listed, so the line is easier to copy.
- **Fix:** Stop the show-it before the tens value appears. Two options:
  - (a) `to={0}`: the number 542 and its blocks. The show line already says "5 hundreds, 4 tens, 2 ones. 542."
  - (b) Recommended: replace the show-it with `<PlaceValueChart value={542} />` plus the show line. It shows words going into place columns, which is the direction this question asks, and it writes no values.

**SC1-08 · Minor · Layer 3 (Look here)**
- **Where:** Check 2's step "506 = 5 hundreds, ☐ tens and 6 ones" (answer 0) → `LOOK.noTens`, which lands on 403's "No tens. Nothing to add." (`ReadingWritingNumbers.tsx:37, 188`).
- **What's wrong:**
  - The new line, "403 has no tens. Nothing to add for the tens.", is about adding parts. The step asks for the tens digit, 0.
  - Nothing in that Watch step links "no tens" to the 0 in the tens place. Unit 1's "304: No tens. Write 0." does.
  - A first-timer may type nothing, or 6.
- **Fix:** Change this step's Look-here line to "Look here. 403 has 0 tens. The 0 is in the tens place." Keep the jump target.
  - Optionally, change 403/340's caption to "0 tens. Nothing to add." so the step itself names the 0. If you do, check with the English checker.

**SC1-09 · Nit · Layer 3**
- **Where:** Unit 3 Q3 "Write seven hundred sixty" → 340 step 6 ("We say: three hundred forty").
- **What's wrong:** The line says "No ones. We do not say a word for the ones." That idea is step 4. The outlined step is 6, though step 4 is on screen just above it.
- **Fix:** Fine as is. Or set `lookFrom` to `AT.ones` (3) to land on step 4, which is the "no ones" step.

### Unit 4: Comparing Numbers

**SC1-03 · Major · Layer 7 (mastery); needs Mr. Lee's decision (ties to builder decision 4)**
- **Where:** Check 1, "Which number has more hundreds?" (612/389; twin 285/704) → next step "612 ☐ 389" (twin "285 ☐ 704").
- **What's wrong:**
  - The builder stopped the show-it at the hundreds step so it no longer writes "612 > 389".
  - But that step now carries the work line "Hundreds: 6 > 3" (twin: "Hundreds: 2 < 7"). The sign points the same way and the numbers are in the same left-to-right order.
  - The student copies the symbol into the very next step without knowing which way it points.
- **Evidence:**
  - `ComparingNumbers.tsx:103, 116` (`to={AT.hundreds}`).
  - `MovingPictures.tsx:582` (`placeWork("Hundreds", …)`).
  - Screenshot `u4-show-q1-612-390.png`, step 3.
- **Fix options:**
  - (a) Recommended: add a `signs = true` argument to `compareFrames`. Check show-its that come before a sign step pass `false`, so their place lines are written "Hundreds: 6 and 3" (or "6 hundreds, 3 hundreds") with no symbol. The Watch keeps the signs.
  - (b) Stop the show-it at "Look at the hundreds first" (`to={1}`). The picture still rings the big squares, but the step doesn't count them.
  - (c) Accept it. Only students who miss the hundreds pick 3 times see it. This goes against the approved "never show the next step's answer", so it is Mr. Lee's call.

**SC1-05 · Minor · Layer 5 (pictures act out the caption in order)**
- **Where:** 347/372 Watch step 3 (and any pair where the hundreds or tens are the same).
- **What's wrong:**
  - The caption is "The same. Look at the tens." The work line it adds is "Hundreds: 3 = 3".
  - The voice reads "The same. Look at the tens. Hundreds: 3 is equal to 3." The student hears "look at the tens" and then a hundreds comparison.
  - Builder rule 6 (`math-lab-builder.md:765`): the picture acts out the caption's words in order.
- **Evidence:** `MovingPictures.tsx:571-573` (hundreds) and `:578` (tens).
- **Fix:**
  - Make the step's caption "3 hundreds. 3 hundreds. The same." with the work "Hundreds: 3 = 3". Start the next step with "Look at the tens. 4 tens. 7 tens."
  - The step count stays the same. Then check that `AT.same` (Q4's "Look here. The hundreds are the same. Look at the tens.") still lands right.
  - Do the same for the "The same. Look at the ones." step.

**SC1-10 · Minor · Layer 4 (show-its)**
- **Where:** Check 4, "421 ☐ 412" show-it.
- **What's wrong:**
  - The show-it stops at the tens step (`ComparingNumbers.tsx:281`, `to={AT.tens}`). It ends with "421 ☐ 412" still showing an empty dashed box, while the show line says "The open side faces 421."
  - The step being shown is this one, so showing its own answer is allowed. Ending on an empty "?" box does not finish the problem the student is stuck on.
- **Fix:** Give `compareFrames` an optional end step with no "is greater than" words. For example, caption "The open side faces 421." and work "421 > 412". Use it for this show-it. The next step ("Read it": greater than / less than) stays hidden, because the words are not written.

**SC1-11 · Minor · Layer 4 (show-its play only that step's frames)**
- **Where:** "Is Mia right?" (`:198`) and "456 ☐ 465" (`:245`).
- **What's wrong:** Both show-its play from frame 1. That replays "299 and 301 / Look at the hundreds first", which the student just answered, before reaching the step that is missed.
  - The approved design and the MG5 Extending reference (`Moves.tsx:930`, with `from`/`to`) play only the step's own frames.
  - At the show pace this is about 6 seconds of repeat before the part that helps.
- **Fix:** Use `from={2}` for Mia (start at "2 hundreds. 3 hundreds."). Use `from={3}` for 456/465 (start at "5 tens. 6 tens.").

**SC1-12 · Nit · Layer 3**
- **Where:** Q3 "456 ☐ 465" → `LOOK.tensSign`, which lands on "347 is less than 372 / 347 < 372".
- **What's wrong:** It is the same sign in the same position (smaller number first) as the answer.
- **Why it's only a Nit:** The jump comes after 2 misses on a 3-button pick, so the answer is already forced. The line "4 tens are less than 7 tens" teaches the reason.
- **Fix:** Optional: `lookFrom: AT.tens` (step 4, "4 tens. 7 tens.") puts the stress on the tens instead of the finished sentence.

**SC1-13 · Nit · Layer 3**
- **Where:** `LOOK.hundreds` (Q1, Q2).
- **What's wrong:** It says "Look at the hundreds first." That is step 2's caption, but it lands on step 3 ("5 hundreds. 4 hundreds."). Step 2 is on screen just above, so this is harmless.
- **Fix:** Optional: "Look here. 5 hundreds. 4 hundreds. Count the big squares."

**SC1-14 · Nit · Layer 4**
- **Where:** "Read it" show-it (`:300`).
- **What's wrong:** It plays the whole sign lesson with 512/498 and 347/372, not 421 > 412.
- **Fix:** Fine as a worked parallel. Or add one frame "421 > 412. Read from left to right." Left for Mr. Lee.

### Units 1–2 (kept on the old carousel)

**SC1-04 · Minor · Layer 5 / 8 · needs Mr. Lee's decision**
- **What's wrong:**
  - The old `ExploreCarousel` pair (Units 1 and 2) moves **both** pictures at once and loops them quietly afterwards (`ExploreCarousel.tsx:66, 85, 176`). Mr. Lee's answer 5A on 2026-12-04: "it's probably too visually distracting to have two examples moving at the same time." Units 3–4 now play one at a time, so one lab has two behaviors.
  - On the content, the builder is right that both units are mostly counting one block at a time. Unit 2's growing number list already acts as a written record.
  - Unit 1 is different: its Check asks "What is the 3 worth? / the 4?" and its Look-here starts at the worth lines. Those lines are exactly the kind of written work the step list keeps on screen.
- **Options:**
  - (a) Recommended: move Unit 1 to the step player. Merge each place's counting into one step ("3 hundreds: 100, 200, 300." with the blocks arriving together, then a work line "300"), giving about 6 steps like Unit 3. Keep Unit 2 on the old carousel, but make the pair play one side at a time (a shared `ExploreCarousel` change, or a per-lab prop).
  - (b) Keep both as they are, and confirm that 5A applies only to step-player labs.
  - (c) Move both units.

## 5. Persona walkthrough highlights
- **First-timer, Unit 4:** Watches the pair (512/498 then 347/372). Never taps "Which way it points". Opens the Check. At "612 ☐ 389" taps "<". The nudge says "The open side faces the greater number", a phrase never shown to them. Taps "=". "Look here" jumps into the sign tab and reads "The open side faces the greater number." Only now does the student see the sign lesson, after two misses (SC1-01).
- **Guesser, Unit 3 Q4:** Types 524, then 5042, then 50042. The show-it plays and lists "542 = 500 + 40 + 2". The student types 542, and then types 40 into "500 + ☐ + 2" straight from the list they just watched (SC1-02).
- **Student with a gap, Unit 4 Q1 twin:** Taps 285 twice. The show-it lists "Hundreds: 2 < 7". The next step "285 ☐ 704" is answered by copying "<" without knowing which way it points (SC1-03).

## 6. What's working well
- Written lines are correct and color-matched. Hundreds are green, tens blue, ones orange, signs violet, and digits are colored by place. The expanded form grows one part at a time (200 → 200 + 50 → 200 + 50 + 3), and "No tens. Nothing to add." adds no line. Checked in `u3-pair-end-1280.png` and `u4-pair-end-820.png`.
- The new Look-here spots in Unit 3 match the Check order (hundreds → tens → ones → parts → words). Each lands on the step that teaches it, and none shows a Check number (168, 506, 706, 760, 542 never appear in the Watch).
- "Is Mia right?" now lands on "498 has two nines. It is still less.", exactly the trap being tested. "Read it" lands on "Read from left to right" with a sentence that reads a "<" (the opposite of the answer), so it teaches without giving the answer.
- The jump pauses with the earlier steps on screen and reads only that step (`StepFramePlayer.tsx:471-497`), as approved in 6A. Only one example plays at a time (5A).
- Silent repeated lines (decision 3) avoid hearing "512 is greater than 498" twice in a row.
- Naming "expanded form" in all three Unit 3 examples (decision 2) fits 2.NBT.3's vocabulary. Agree.

## Judging the builder's "Decisions for Mr. Lee"
| # | Builder's call | My view |
|---|---|---|
| 1 | Units 1–2 keep the old carousel | Partly agree. Unit 2 is fine to keep. Unit 1 is better as steps. Either way the old pair's two-at-once motion goes against 5A (SC1-04). |
| 2 | "Expanded form" named in all three examples | Agree. |
| 3 | Lines that repeat the caption are silent | Agree. |
| 4 | Place comparisons written with signs before the sign tab | Fine in the Watch, since the voice reads the sign as words, **if** the sign tab plays on its own (SC1-01). Not fine inside a Check show-it that comes just before a sign question (SC1-03). |
| 5 | Two show-its stop early | Agree for Q4. For Q1 the early stop still leaks the sign (SC1-03). Q4's should end on a filled box (SC1-10). |
| 6 | 542 show-it left as is | Disagree. It breaks a written builder rule; fix it (SC1-02). |
| 7 | No line under the pair | Agree. Its content is in the steps. |

## 7. Rule gaps (proposed for `math-lab-builder.md`; source: MG5 Place Value step round 1; scope: all labs using the step player, grades 2+)
- "A step-player carousel plays its extra tabs once after the pair on the first visit, like `ExploreCarousel`. A tab that teaches a Check idea must never be reachable only by a tap or by a Look-here."
- "A Check show-it's written work lines (including place lines like 'Hundreds: 6 > 3') count as printed text for the no-earlier-giveaway rule. Check every work line of the show-it slice against the answers of the later steps in the same question."
- "A step's work line belongs to its caption: never attach a line about one place to a caption that moves on to the next place."
- Ask Mr. Lee: should the "only one side plays at a time" rule (5A) cover the old `ExploreCarousel` labs too, all grades? Proposed scope: all animated labs.

## 8. What I could not check
- I did not run the lab in a browser or on a real iPad. Everything above is from code and the builder's screenshots (desktop Edge, with 390 px pinned).
- How the voice reads "Hundreds: 5 > 4", the silent lines, and the timing of a "Look here" line followed by the step being read.
- Real students.
- MG5 Extending's tabs, which may have the same missing tour (SC1-01). I didn't review that lab.
