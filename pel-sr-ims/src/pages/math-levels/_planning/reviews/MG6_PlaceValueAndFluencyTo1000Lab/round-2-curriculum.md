# MG6 Place Value and Fluency to 1000: curriculum and design review, round 2

- **Lab:** MG6 Place Value and Fluency to 1000 (`MG6/MG6_PlaceValueAndFluencyTo1000Lab.tsx` + `MG6/PlaceValueAndFluencyTo1000Lab/`)
- **Round:** 2 (re-review) · **Date:** 2026-12-05 · **Reviewer:** curriculum and design checker
- **Grade band assessed:** 2nd–3rd (grade 3, first-time students of any age, iPad, read-aloud on).
- **Inputs:** `round-1-merged.md` and `decisions-2026-12-05.md` (lead calls while Mr. Lee was away; approved, not re-flagged), `round-1-curriculum.md`, `round-1-fixes.md`.
- **How I checked:** read the changed files (`logic.ts`, `roundPractice.tsx`, `pics.tsx`, `roundLine.tsx`, `blocks.tsx`, `groups.tsx`, all 4 units, all 4 Tests, Module Test, the shell) and the shared engine's choice handling (`StepProblem.tsx`). I ran the app (vite on port 9974, a temporary harness page, headless Edge) and walked a Watch, Check and Practice in the changed units, with wrong answers, Show me and a two-button wrong tap. I also opened a Unit Test and the Module Test. I dumped the new `takeBackFrames` frame list with a scratch script. Screenshots are in `screenshots/r2c-*.png`. The harness and the server are gone.
- **No shared file changed this round** (per `round-1-fixes.md`), so no cross-lab check was needed.

## 0. Status of last round's fixes

| Item | Status | Evidence |
|---|---|---|
| M1 / C1-01 Unit 1 Watch: one example rounds down | **Fixed, but caused a new problem** (C2-01) | `RoundingToNearestTen.tsx:24`: 63 → 60 is the first example; Check Q1 step 2 now looks at it. But `LOOK.decide` is also Check Q4's Look here for both steps (468 rounds UP, and the Jay step), and it now opens 63, the one example where Jay's "change the ones to 0" is right. |
| M2 / C1-08 Unit 3: not enough tens, break a hundred | **Fixed** | New tab "Take away and check: 524 − 251". Screenshots `r2c-u3-watch-back-tensshort-820.png` (step 4: "There are only 2 tens. Not enough. Break a hundred.") and `r2c-u3-watch-back-end-820.png` (12 − 5 = 7, 273, then 273 + 251 = 524 with a new hundred). Check Q4 step 2 looks at it (`AddingAndSubtractingWithin1000.tsx:255`). Key Idea line added (`:753`). None of its numbers (3, 7, 2, 273, 4, 12, 524) is a Check answer. |
| M3 / C1-12 Unit 4 Check Q2 | **Fixed** | Q2 is 8 × 50 (`MultiplyingByMultiplesOfTen.tsx:98-119`). No Watch side shows 40 or 400. `LOOK.zero` no longer says an answer (`:33`). |
| M4 / C1-13 typed zero facts | **Fixed** | Check Q2 step 2 typed (`:109-119`, 2-miss walk in `r2c-u4-check-q2-820.png`). Practice `productStep(..., {zero:true})` (`:327-346`). The help ladder works: 30, then 3000, then Show me (`r2c-u4-zerofact-showme-820.png`). Test `zeroFactQuestion` + `zeroFactSwapQuestion` typed, Module Test uses the swap. Practice draws cover both orders (2/4/6/8 × 5 and 5 × 2/4/6/8). Split question: 10 tens or more, "1 hundred" / "1 ten" (`MultiplyingByMultiplesOfTenTest.tsx:49-59`). |
| M5 ☐ for blanks inside sentences | Fixed (English checker owns the wording) | Spot-checked: `:312`, `:400`, `:409`, U3 `:497`. |
| M6 miss / Look lines don't say the answer | Fixed (spot-checked) | e.g. `roundPractice.tsx:40`, U4 `:33`. Wording is the English checker's. |
| M7 plural helpers | Fixed | `logic.ts:19-38`; used in `blocks.tsx`, Unit 3 steps. |
| M8 middle explain | Fixed | `roundPractice.tsx:85-88`. |
| C1-02 x95 and 91–99 in Practice | **Fixed** | `logic.ts:96-123`. midpoint: 3-digit x95 about 1 draw in 8. boundary: 2-digit 91–99 about 1 in 9, and those skip the hundreds-digit step (`RoundingToNearestTen.tsx:262-263`). |
| C1-03 "In the middle" can be the side answer | **Fixed** | `roundPractice.tsx:155-157`. (See C2-07 on how easy it is.) |
| C1-04 hundreds-digit wrong tap | **Fixed** | Asked on the digit-row frame (`roundPractice.tsx:129`). A wrong tap plays the show-it right away ("The hundreds digit changed too: 2 to 3") and the same question stays: `r2c-u1-hundreds-wrongtap-820.png`. The No caption is right (`roundLine.tsx:236-240`). |
| C1-05 Unit 2 boundary steps that never change | **Fixed** | `sideOnly`: side + round only (`roundPractice.tsx:152-154`, `RoundingToNearestHundred.tsx:251`). |
| C1-06 round-once trap in "Ten or hundred?" | **Fixed** | `logic.ts:675`: about 40% x46–x49. |
| C1-07 Unit 2 Q3 Look-here lines | **Fixed** | `RoundingToNearestHundred.tsx:124`, `:135`. |
| C1-09 check Ana's number by adding | **Fixed** | Check Q3 steps 2–3 (`AddingAndSubtractingWithin1000.tsx:195-220`): 654 + 156 = 810; typing 702 gets "Add 654 + 156. Do not copy the start number." and on the 2nd miss a Look here (`r2c-u3-check-ana-miss2-820.png`). Practice `anaProblem` (`:677-732`). When Ana is right, adding back gives the start number, as the merged list accepted. |
| C1-10 "Now you try" layout (Polish) | Partly (as reported) | Gap after 5 tens and ones in stacks of 5 are visible (`r2c-u3-watch-back-pair.png`). There is still no slide into the new stick. |
| C1-14 facts table for every fact, Look here opens it | **Fixed** | `MultiplyingByMultiplesOfTen.tsx:241-249`, `:376`. |
| C1-15, C1-16 (Polish) | Not fixed (allowed by the merged list) | C1-16 is still visible: about 100 px of empty space under the Unit 4 Watch and Check groups (`r2c-u4-check-q2-820.png`). |
| "Tests carry hints" lead call | Checked, nothing to do | Tests show no hint or picture (`r2c-u3-test-q1-1180.png`). |

**Count:** 15 curriculum-relevant Fix items. 13 Fixed, 1 Fixed but caused a new problem (M1 → C2-01), 1 Partly (C1-10, Polish). 0 Not fixed. The E1 items are the English checker's to confirm.

## 1. Verdict

**Ready for students after a few small fixes.** There are no Blockers and no Majors. Every round-1 Major is fixed, and the new pieces work in the browser:
- the "Take away and check" Watch tab
- the rebuilt Ana check
- the typed zero facts
- the show-it on a wrong hundreds-digit tap

The biggest remaining item is C2-01. Since the 63 → 60 change, the Unit 1 Check's Jay question points students at the one Watch example where Jay's shortcut works.

## 2. Top 5 changes

1. **C2-01** Unit 1 Check Q4: point both Look-heres at a round-up example (196 arcs or 85), not at 63.
2. **C2-02** Unit 3: the add picture's row label (367, 273, 476, 654…) stays beside blocks that now show the sum. Hide or relabel it at the end.
3. **C2-03** Practice Yes/No steps other than the hundreds digit: turn on `playOnMiss`, so a wrong tap teaches the same way everywhere in the lab.
4. **C2-04** Unit 4 zero-fact Show me holds "Got it" for about 45 s at Slow. Shorten what Show me plays for the product step.
5. **C2-05** A wrong tap on a Practice Yes/No is not marked wrong (no red or ✗). This needs a shared-engine change: rule idea.

## 3. Scorecard (changed parts in bold)

| Unit | 1 Standards | 2 Audience | 3 Learning arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Nearest ten | Strong | Strong | **OK** (C2-01: the Jay Look here opens a round-down example) | **Strong** (show-it on a wrong tap) | Strong | Strong | Strong | OK |
| 2 Nearest hundred | Strong | Strong | Strong | Strong | Strong | Strong | **Strong** | OK |
| 3 Add / take away | Strong | Strong | **Strong** (tens-short break is now shown) | Strong | **OK** (C2-02 row label) | Strong | **Strong** | OK |
| 4 Multiplying by tens | Strong | OK (decision 2) | **Strong** | **OK** (C2-04 long hold) | OK (C1-16 empty space) | Strong | **Strong** | OK |

## 4. All findings

### Unit 1: Rounding to the Nearest Ten

**C2-01 · Minor · Layer 3 (Look here fits its step) · regression from M1**
- **Who it hurts:** the procedure-follower and the guesser on Unit 1 → Explore → Check → question 4 (468), after two wrong answers.
- **What the student sees:**
  - Both steps of Q4 use `LOOK.decide`:
    - "Round 468 to the nearest ten." (470, rounds **up**)
    - "Jay wrote 460. He changed the 8 to a 0. Is he right?" (No)
  - Since the M1 fix, `LOOK.decide` opens the **63** example at its arcs, and that example ends "63 rounds to 60."
  - 63 is the one Watch example where Jay's "change the ones digit to 0" gives the right answer. A student who is stuck on "Is Jay right?" is shown a case where he would be.
  - Before round 1 this spot was 67 → 70, which did show Jay wrong.
- **Evidence:** `RoundingToNearestTen.tsx:30` (`decide` → `u1-closer-arcs`), `:167`, `:178`; Watch `:200-206`.
- **Fix:** keep Q1 step 2 on `LOOK.decide` (34 rounds down, a good match). Point Q4 step 1 and the Jay step at `LOOK.acrossSlide` (196 arcs: "Which ten is closer?", rounds up). Or add a spot on the 85 / 196 slide with the line "Look here. Past the middle: round up." Check that the line doesn't say 470.

**C2-03 · Minor · Layer 4 (two-button wrong tap teaches)**
- **What happens:** only the hundreds-digit step got `playOnMiss`. Every other Practice Yes/No in the lab still only rings the picture on a wrong tap and shows the generic "Not that one. Reread each choice and test it against the picture." These are:
  - "Is Jay right?" (Units 1 and 2)
  - "Do you make a new ten / a new hundred?" (Unit 3 Add)
  - "Do you need to break a hundred?" (Unit 3 Take away)
  - "Is Ana right?" (Unit 3)

  On a words-first draw the picture only comes in with the miss line, which makes that line odd. The fixer listed this in `round-1-fixes.md` §6.
- **Who it hurts:** the guesser. A wrong Yes/No tap in Practice gets a ring, while the same kind of tap on the hundreds-digit step plays the show-it.
- **Evidence:** `roundPractice.tsx:193-196` (Jay plan, no `playOnMiss`); `AddingAndSubtractingWithin1000.tsx:545-551`, `:645-651`, `:721`.
- **Fix:** add `playOnMiss: true` to the plan entries of those steps (one flag each). Their `from`/`to` already play the right frames. The Ana step plays `add.at.hund` → `add.at.end`: the sum that is or isn't the start number. The memory rule names CFU two-button questions; extending it to Practice keeps one behavior in the lab. Lead call.

### Unit 2: Rounding to the Nearest Hundred

**C2-07 · Polish · Layer 7**
- **What happens:** in the midpoint bucket (every draw is x50), the side step reads "Where is 450? The middle is 450." The answer "In the middle" is always right in that bucket and can be read off the prompt. The Unit 1 midpoint draws (85, 195) and the Test's `sideTenQuestion` ("The middle is 85. Where is 85?") are the same.
- **Why it's only Polish:** the step's job is to show that "in the middle" is a real case (C1-03), and the round step still has to be typed.
- **Evidence:** `roundPractice.tsx:66`, `:155-157`; `logic.ts:670`.
- **Fix:** none needed. If wanted, for middle numbers drop "The middle is …" from the side prompt ("Where is 450? Find the middle first.").

### Unit 3: Adding and Subtracting Within 1000

**C2-02 · Minor · Layer 5 (a big number never sits beside parts that no longer add up to it)** (fresh pass; round 1 missed it)
- **What the student sees:** in every add picture, the top row's label (the first addend) stays on after the blocks are combined:
  - Watch "Add: 367 + 258" end: "367" sits beside 6 hundreds, 2 tens, 5 ones (`b0-u3-watch-end-820.png`, `r2c-u3-check-ana-miss2-820.png` top-left).
  - New tab end: "273" sits beside 5 hundreds, 2 tens, 4 ones (`r2c-u3-watch-back-end-820.png`).
  - Check Q1 done picture: "476" beside 661 (`r2c-u3-check-ana-miss2-820.png`).
  - The same happens in every Practice "Add" done picture and in Ana's add-back.

  A student who reads the label sees "273" and counts 524.
- **Evidence:** `blocks.tsx:241` hides only `lb` (the bottom label) at the hundreds step; the top label `la` stays through `at.end`.
- **Fix:** at `at.hund` (or `at.end`), hide `la` too, or change it to the total in violet (`<Digits n={a + b} />`). Take-away pictures can keep their label, because the slashed pieces are still drawn.

**C2-06 · Polish · Layer 8**
- **What happens:** in Check Q3, once step 1 (702 − 156 = 546) is right, the picture under the heading "3. 702 − 156 = ☐" switches to the 654 + 156 blocks for the add-back step (`r2c-u3-check-ana-miss2-820.png`). A student looking left sees an add picture under a take-away heading. Every Check shows its follow-up's picture there, but here the operation changes, so it reads oddly.
- **Fix:** optional. Label the add-back picture ("Blocks for 654 + 156", visible caption), or keep the take-away picture done and put the add-back picture with step 2.

### Unit 4: Multiplying by Tens

**C2-04 · Minor · Layer 4 (Show me paced to the step)**
- **What happens:** Practice zero facts' product step Show me plays from the fact frame to the end:
  - the "10 tens make 1 hundred" bundles, one by one
  - the result
  - the "already ends in 0" line
  - "So …"

  "Got it" stays grey for the whole run: the fixer measured about 45 s at Slow for 5 × 60 (`round-1-fixes.md` §6). My screenshot shows "Got it" still grey (`r2c-u4-zerofact-showme-820.png`).
- **Who it hurts:** a student who has already missed twice and is close to quitting.
- **Evidence:** `MultiplyingByMultiplesOfTen.tsx:357` (`from: at.fact, to: at.end`); `groups.tsx` `at.hund` beats `2 + Hn × 1.2`.
- **Fix:** for the zero-fact product step, play `from: at.result` (or `at.zero`) `to: at.end`. Step 1 already did the fact, and the zero line is the strategy being taught. Or shorten the bundle beats in Show me. Check that the hold drops to about 10–15 s.

### Shared engine (all labs, not changed this round)

**C2-05 · Rule idea · Layer 4**
- **What happens:** a wrong tap on a Practice two-button step isn't marked wrong for grade 3+. `StepProblem.tsx:790-797` marks tried buttons only for early learners. In `r2c-u1-hundreds-wrongtap-820.png`, after the wrong "No" tap both buttons look the same, and only the red line says something went wrong. The two-button memory rule says a wrong tap is "clearly marked wrong (red, ✗)". The rule is written for CFU questions, and KCheck does mark them.
- **Fix (needs Mr. Lee's decision, all labs):** mark a tried choice red with ✗ in Practice for every grade, but keep it tappable for grade 3+.

## 5. Persona walkthrough highlights

- **Guesser, Unit 1 Check Q4:**
  1. Types 460 for "Round 468", then 460 again.
  2. The Look here jumps to 63 → 60, where "change the ones to 0" works (C2-01).
  3. Taps "Yes, Jay is right". The show-it then corrects it, but the help pointed the wrong way first.
- **Procedure-follower, Unit 3 Check Q3:**
  1. Types 546.
  2. For "Check her answer by adding: 654 + 156", copies 702 from the story twice.
  3. Gets "Add 654 + 156. Do not copy the start number." and a Look-here button that opens the add-back part of the new tab (`r2c-u3-check-ana-miss2-820.png`).
  4. This is the C1-09 fix working: the typed answer is no longer on screen.
- **Student with a gap, Unit 4 Practice 5 × 60:**
  1. Types 30, then 3000. Each gets a specific line ("30 tens, not 30 ones…", "30 tens is not 3000…").
  2. Show me explains "already ends in 0 … two zeros", but holds "Got it" for a long time (C2-04).

## 6. What's working well (keep)

- The new "Take away and check" tab is clear:
  - "There are 4 ones. That is enough" first, then "There are only 2 tens. Not enough. Break a hundred."
  - The written column shows 4 over the crossed 5 and 12 over the crossed 2.
  - The add-back makes its own new hundred and lands on 524.
  - It reads as one continuous model.
- The hundreds-digit wrong tap now follows the two-button rule in Practice, with a show-it that has the digits colored and ringed.
- Zero facts are typed everywhere, with miss lines for both slips (30 and 3000). Practice covers both orders the Tests use.
- Check Q2 (8 × 50) is fully clear of the Watch numbers, and `LOOK.zero` no longer states an answer.
- The Tests stay bare: no hint and no picture.

## 7. Rule gaps (proposed lines for `math-lab-builder.md`)

1. **From C2-01** (source: MG6 Place Value and Fluency, Unit 1; propose all grades): "When a fix changes a Watch example, re-check every Look here that opens it. A Look here for a 'Is the shortcut right?' question must open an example where the shortcut fails, unless the question's answer is Yes."
2. **From C2-02** (source: MG6 Unit 3; propose grades 1–5, any place-value mat): "When blocks are combined on a mat, the row labels that named the parts are hidden or changed to the total. A label never sits beside blocks that show a different number." (This may already be covered by the checklist line "A box's big number never sits under parts that no longer add up to it." If so, it only needs a builder note naming mat row labels.)
3. **From C2-03 / C2-05** (source: MG6 Units 1–3; all grades; needs Mr. Lee): "Practice Yes/No steps follow the CFU two-button rule: the wrong button is marked, the show-it plays, the same question stays." Today this lives per step (`playOnMiss`). The marking needs the shared engine.

## 8. What I could not check

- Real iPad speech and touch, and real students. I didn't log spoken audio. Read-aloud was off in the headless runs.
- **Unverified:** with Next pressed very fast (every 150 ms, 9 times) in the "Take away and check" tab, the headless browser once left the step-10 picture showing an old take-away frame. At 350 ms spacing, during autoplay, and on a static render, the picture was right. Frame data is correct (scratch dump of `takeBackFrames(524, 251)`), so this is likely a headless virtual-time artifact. Worth one fast-tap try on a real iPad.
- I didn't rerun the 10,000-draw brute force. The fixer's 2,500-per-bucket and 3,000-sitting runs (`round-1-fixes.md` §5) cover the changed generators. I spot-checked their logic by reading `logic.ts`.
- English wording of every new line (the English checker's lane).

## Screenshots (kept)

`screenshots/`:
- `r2c-u3-watch-back-pair.png`
- `r2c-u3-watch-back-tensshort-820.png`
- `r2c-u3-watch-back-end-820.png`
- `r2c-u3-check-ana-miss2-820.png`
- `r2c-u1-between-miss1-820.png`
- `r2c-u1-hundreds-wrongtap-820.png`
- `r2c-u4-check-q2-820.png`
- `r2c-u4-zerofact-showme-820.png`
- `r2c-u3-test-q1-1180.png`
- `r2c-module-test-q1-1366.png`
