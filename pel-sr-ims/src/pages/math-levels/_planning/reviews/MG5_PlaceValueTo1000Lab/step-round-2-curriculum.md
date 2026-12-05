# MG5 Place Value to 1000: step round 2, curriculum and design review

- **Lab:** MG5 Place Value to 1000 (`MG5/PlaceValueTo1000Lab/`)
- **Round:** step round 2 (re-review of the step-player redesign of Units 3 and 4, after `step-round-1-fixes.md`)
- **Date:** 2026-12-04
- **Grade band:** 2nd–3rd (grade 2 lab). Students are second graders seeing this for the first time, plus older students who are behind. iPad, with read-aloud.
- **Scope:** every round-1 **Fix** item, the shared `StepCarousel` tab tour (SC1-01, done by the lead), then a new pass over Units 3–4 Watch, Check and Practice. Items under "Not fixed — for Mr. Lee" (SC1-04, SC1-06, rule proposals) are not raised again unless they got worse.
- **Evidence:** code (`shared/anim/StepFramePlayer.tsx`, `shared/lib/lookHere.ts`, `shared/components/KCheck.tsx`, `diagrams/MovingPictures.tsx`, `units/ReadingWritingNumbers.tsx`, `units/ComparingNumbers.tsx`). I worked out every Look-here step index by hand from the frame builders. Screenshots `step-screenshots/sr1-*.png`. I did not run the lab in a browser.
- **IDs:** `SC2-nn`.

## 0. Status of last round's fixes

| Item | ID | Status | Checked |
|---|---|---|---|
| Lead | SC1-01 tab tour | **Fixed** (see SC2-01: on a first visit most students stop the tour before the sign tab plays) | `StepFramePlayer.tsx:530-546`. When the right example ends with the tour still on, the view switches to each extra tab in turn (`setView(next.id)`), plays it, and then goes back to the pair (`setView("__pair")`). Unit 3: 253 → 403 → "340: no ones" → pair. Unit 4: 512 → 347 → "Which way it points" → pair. A tap outside, Play, Pause, a step tap or a tab tap turns the tour off. Reduced motion never starts it. Look-here still switches to the right view (`:483`). MG5 Extending also uses it (3 to 5 examples per unit). It plays its tabs the same way, as the old `ExploreCarousel` did. No breakage found. |
| 1 | SC1-02 | **Fixed** | `ReadingWritingNumbers.tsx:76-83, 291`. The show-it is the colored words above a place chart that shows 5 / 4 / 2 with no worth values. "40" first appears only after the next step is answered (`:310`). Screenshot `sr1-u3-watch-and-542-show-1280.png`. |
| 2 | SC1-03 | **Fixed** | `ComparingNumbers.tsx:106, 119` (`to={AT.first}` = 1). It shows frames 0–1 only ("612 and 389." with the empty "?" box, then "Look at the hundreds first." with the big squares ringed). No sign is shown. The follow-up step's picture also replaces the show picture (`KCheck.tsx:259`, `stepPic`). Small cost, see SC2-02. |
| 3 | SE1-01 + SC1-05 | **Fixed** | `MovingPictures.tsx:573-588`. 347/372: step 3 "3 hundreds. 3 hundreds. The same." + "Hundreds: 3 = 3"; step 4 "Look at the tens. 4 tens. 7 tens." + "Tens: 4 < 7". When the tens are also the same, it goes on to the ones, and when every place is the same it ends "Every place is the same." Each caption now matches its work line and its ringed blocks. |
| 4 | SE1-02 | **Fixed (option A)** | "Greater means bigger." now sits on the first place step whose line uses ">" (`:576-580`). For 512/498 that is step 3, so it comes before the first spoken "greater". The sign step is now just "512 is greater than 498." Only 512 passes `meaning` (`ComparingNumbers.tsx:72`), so the show-its never add it. |
| 5 | SE1-03 | **Fixed** | No Look-here line repeats the step it lands on word for word (`ComparingNumbers.tsx:83-91`, `ReadingWritingNumbers.tsx:34-44`). The 253 near-repeats ("In 253, 2 hundreds are 200." → "2 hundreds. 200.") were kept on purpose (SE1-03 allowed it). |
| 6 | SE1-04 | **Fixed** | `MovingPictures.tsx:497-506`. Caption "Expanded form: put the parts together." with the work line "253 = 200 + 50 + 3". The same caption is used for 403, 340 and the 706/805 show-its. |
| 7 | SE1-05 | **Fixed** | 253, 403, 340 and 347/372 are now named in their Look-here lines. |
| 8 | SC1-08 | **Fixed** | `noTens`: "Look here. 403 has 0 tens. The 0 is in the tens place." It lands on 403 step 3, "No tens. Nothing to add." (index 2 = `AT.tens`). It doesn't mention 506. The 403 digits on step 1, with a blue 0, stay listed just above. |
| 9 | SC1-10 / SE1-07 | **Fixed** | `endCap`. The 421/412 show-it ends on "The open side faces 421." with the box filled ("421 > 412"). It never writes "greater than", the answer to "Read it". The "Read it" step draws its own "421 > 412" anyway, so the filled sign gives nothing away. Screenshot `sr1-u4-showits-1280.png`. |
| 10 | SC1-11 | **Fixed** | Mia `from={AT.hundreds}` (2) starts at "2 hundreds. 3 hundreds." The 456/465 show-it (`from={AT.tens}` = 3) starts at "Look at the tens. 5 tens. 6 tens." Both are the last step of their question, so showing the sign there is allowed. |
| 11 | SE1-06 | **Fixed** | `tensCount`: "… Count the sticks." |

**Look-here step indexes (checked again by hand):**
- **Unit 3** (`AT` 1–5 on the 6-frame `threeWaysFrames`):
  - hundreds → "2 hundreds. 200."; tens → "5 tens. 50."; ones → "3 ones. 3."; parts → "Expanded form…"; words → "We say:".
  - 403: hundreds → "4 hundreds. 400."; tens → "No tens."; ones → "3 ones. 3."; words → "We say: four hundred three".
  - 340: words → "We say: three hundred forty".
  - None shows a Check answer (168, 60, 8, 500, 6, 0, 706, 760, 850, 542, 40).
- **Unit 4:**
  - 512: `hundreds` 2 → "5 hundreds. 4 hundreds. Greater means bigger."; `trap` 4 → "498 has two nines…".
  - 347: `tens` and `tensCount` 3 → "Look at the tens. 4 tens. 7 tens."; `sign` 4 → "347 is less than 372."
  - Signs tab: `faces` 1 → "The open side faces the greater number."; `read` 5 → "Read from left to right."
  - All correct. The Q4 "421 ☐ 412" jump lands on a "<" line, the opposite of its answer, so nothing is given away.

**Show-it endpoints:**
- None of them shows a later step's answer:
  - Unit 3: 706/805 → the next step is 760/850; 542 → no worth values shown.
  - Unit 4: Q1 → no sign; Q4 sign → no "greater than" words.
- The Mia, 456/465 and "Read it" show-its are each the last step of their question.

**Totals:** 12 of 12 **Fixed**, 0 not fixed, 0 caused a new problem in the code. One fix works as coded but reaches few students on a first visit (SC2-01).

## 1. Verdict
**Ready for students, after one teacher decision.** Every round-1 fix landed correctly, and none of them introduced a giveaway or a wrong Look-here jump. The one remaining gap is SC2-01. The tab tour works, but it ends as soon as the student taps the Check. The Check unlocks after the first example. So on a first visit most students still answer "612 ☐ 389" before the "Which way it points" tab has played. Students can still get unstuck: the nudge names the open side, and Look-here jumps to the tab. The sign is also known from MG1.

## 2. Top changes
1. **SC2-01 (Minor, Ask user):** add "The open side faces 512." (and "…faces 372.") to the pair's sign step, so every student who watches the first example sees which way the sign points.
2. **SC2-02 (Polish):** optionally let the Q1 show-it count the hundreds without a sign.
3. **SC2-03 (Polish):** make the Unit 3 Key Idea use the Watch's "Expanded form" wording.

## 3. Scorecard (Units 3–4; Units 1–2 not changed since round 3)
| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 3 Reading & Writing | Strong | Strong | Strong | Strong | Strong | Strong | Strong | OK |
| 4 Comparing | Strong | Strong | OK (sign tab usually not seen before Q1's sign step, SC2-01) | Strong | Strong | Strong | Strong | OK |

## 4. Findings

### Unit 4: Comparing Numbers

**SC2-01 · Minor · Layer 3 (learning arc) · Ask user**
- **Who it hurts:** first-timers on their first visit to Unit 4, at Check Q1's step "612 ☐ 389" (twin "285 ☐ 704").
- **What happens:**
  - Watch-first unlocks the Check when the **first** example (512/498) ends (`StepFramePlayer.tsx:531`, `watched()`).
  - The Check is already on screen below, greyed (`requiresIntro`, `ComparingNumbers.tsx:445`).
  - The student's first tap in the Check is "outside" the carousel. It sets `chain.current = false` (`StepFramePlayer.tsx:460-465`), so 347/372 finishes silently and the "Which way it points" tab never plays.
  - At Slow speed the tab would start about 80 s after the page opens, while the Check unlocks at about 40 s.
- **Result:** most students meet the sign step without having seen the sign taught on this page. The pair writes "512 > 498" and reads it as "is greater than", but it never says which way the sign points.
- **Why only Minor:**
  - The sign is known from MG1 (1.NBT.3).
  - The 1st-miss nudge says "The open side faces the greater number."
  - After the 2nd miss, Look-here jumps into the tab and reads that step.
  - Mr. Lee approved the same "a tap ends the tour" rule for the old carousel (2026-12-03, C1-03).
- **Fix options (Mr. Lee's call):**
  - (a) **Recommended, lab-only:** give `compareFrames` an optional sign line for the Watch. The 512 example's sign step becomes "512 is greater than 498. The open side faces 512." and 347's becomes "347 is less than 372. The open side faces 372." Use `endCap`-style wording, keeping "is greater than" for the Watch.
    - Every student hears the 512 one before the Check unlocks.
    - Step counts and every `AT` index stay the same.
    - The Check show-its pass no extra line, so they don't change. Q4's show-it already ends on "The open side faces 421."
  - (b) Leave it. The tab is reached by the nudge and the Look-here, as with the old carousel.
  - (c) Shared change: unlock the Check only after the whole tour. This makes every grade 2+ step-player lab wait 2 minutes or more. Not recommended.

**SC2-02 · Polish · Layer 5 (pictures)**
- **Where:** Check Q1 show-it (612/389; twin 285/704), `ComparingNumbers.tsx:106, 119`.
- **What:**
  - Since SC1-03 the moving picture stops at "Look at the hundreds first.", with the big squares ringed. It no longer acts out "6 hundreds. 3 hundreds.", the step's own answer. That part is only in the show line (`:113`).
  - This is fine: the student can count the ringed squares, and it is a 2-button pick.
  - But the picture shows less than the show line says.
- **Fix (optional):** SC1-03's option (a). Add a `signs = false` flag so the place line reads "Hundreds: 6 and 3" (no symbol). Then play to `AT.hundreds`.

### Unit 3: Reading & Writing Numbers

**SC2-03 · Polish · Layer 3**
- **Where:** Unit 3 Key Idea, `ReadingWritingNumbers.tsx:608`: "200 + 50 + 3 is expanded form."
- **What:** the Watch now says "Expanded form: put the parts together." (SE1-04). The Key Idea still uses the old wording, so the unit has two phrasings for one idea. The fixer noted this.
- **Fix:** change it to "Expanded form: 253 = 200 + 50 + 3. Put the parts together." or similar. Leave the exact wording to the English checker.

### Shared step player

**SC2-04 · Polish · Layer 8 (device) · relates to SC1-06 (logged for Mr. Lee)**
- **What:** the tour now swaps the view from the pair, to the tab, and back to the pair, all on its own. On a narrow phone (pair stacked), the Explore height changes by roughly one example's list each time. The greyed Check below moves while the student may be reading it. At iPad 820 px the pair is side by side and the tab is about the same height, so there is little or no jump.
- **Fix:** none needed for iPad. If SC1-06 is ever fixed (reserve list height when stacked), apply the same min-height to the tour's view swap.

## 5. Persona walkthrough highlights
- **First-timer, Unit 4, first visit:**
  1. Watches 512/498 (about 40 s). The Check unlocks.
  2. Taps 612. The 347 example goes quiet, and the tab never plays.
  3. At "612 ☐ 389" taps "<". The nudge says "The open side faces the greater number."
  4. Taps "=". Look-here opens the tab at "The open side faces the greater number." and reads it.
  5. Taps ">". The student is unstuck, but learned the sign from help, not from the Watch (SC2-01).
- **Guesser, Unit 3 Q4:**
  1. Types 524, 5042, then 50042. The show-it shows "five hundred forty-two" above 5 | 4 | 2.
  2. Types 542.
  3. At "542 = 500 + ☐ + 2", nothing on screen says 40. The student has to work out what the blue 4 is worth (or use the 1st-miss nudge "What are 4 tens worth?"). SC1-02 is fixed in practice.
- **Student with a gap, Unit 4 Q1 twin:**
  1. Taps 285 twice. The show-it stops at the ringed big squares with "285 ? 704".
  2. Next, "285 ☐ 704" must be worked out from "The open side faces the greater number" (the nudge). Nothing shows a "<" to copy. SC1-03 is fixed in practice.

## 6. What's working well
- **Place steps are consistent.** Each place step now has one shape: [Look at the …] count, count, [The same.] + "Place: x ? y". The ring moves with the caption. Hundreds, tens and ones are colored green, blue and orange in the caption, the work line and the blocks.
- **Look-here lines add something.** They name the example and what to look for, and then the step itself is read. Every jump lands on the right step (all indexes checked).
- **Every show-it now stops at its own step's answer** (Q1 before the sign; 542 with no worth values; Q4 sign with no "greater than" words).
- **"Greater means bigger." comes before the first spoken "greater".**
- **The tab tour copies the old carousel's approved behavior,** one example at a time. A Look-here or a tab tap takes over cleanly.
- **Practice and the Tests were not touched,** and they still use the same words as the Watch: "The hundreds are the same. Look at the tens."; "Every place is the same."; "The open side faces the greater number."

## 7. Rule gaps (proposed; source: MG5 Place Value step round 2; scope: grade 2+ labs on the step player)
- "When a tab teaches the idea of a Check step that comes before the tour would reach it (Check unlocks after the first example), put a one-line version of that idea in the first example too. The tour ends at the student's first tap in the Check." **Ask Mr. Lee:** grade 2+ only, or all step-player labs?

## 8. What I could not check
- I did not run the lab live or on an iPad, so I did not time how long the tour takes before the Check unlocks. The ~40 s / ~80 s figures are estimates from the pace code (Slow hold 2.5 s plus speech at 0.7 rate).
- The colored number words in `sr1-u3-watch-and-542-show-1280.png` look black. The harness probably lacked the lab's `--qa`/`--qb` CSS. Not verified in the app.
- I did not hear the voice: the silent `Quiet` lines, and "Greater means bigger." followed by "Hundreds: 5 is greater than 4".
- Real students.
