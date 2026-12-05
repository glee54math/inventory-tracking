# MG6 Place Value and Fluency to 1000: round 2 fixes (final pass, 2026-12-05)

- **Fixer:** math-lab-fixer (run by a general-purpose agent following `.claude/agents/math-lab-fixer.md`).
- **Input:** `round-2-merged.md` (lead calls made while Mr. Lee was away count as approved), `round-2-curriculum.md`, `round-2-english.md`, `round-1-fixes.md`.
- **Not committed.** No screenshot deleted. No rule, agent, LAB_STATUS, glossary, rule-proposals or `shared/engine/StepProblem.tsx` edit. **No shared file touched**, so `MG6_COORDINATION.md` needed no line and no other lab is affected.

## 1. Summary

- **Fixed: 20.** C2-01, C2-02, C2-03, C2-04, C2-06, C2-07, E2-29 to E2-37, E2-39 to E2-45.
- **Partly: 0.** (C2-04: the hold dropped from about 47 s to about 19 s at Slow, not the 10–15 s the checker hoped for. 19 s is the read-aloud time of the two lines that teach the strategy; see the table.)
- **Not fixed, by the merged list:** E2-38 and C2-05 (shared engine, lead), E1-18 and E1-27 (titles wait for Mr. Lee).

## 2. Item table

Paths: `L/` = `src/pages/math-levels/MG6/PlaceValueAndFluencyTo1000Lab/`.

| ID | Status | What changed | Where |
|---|---|---|---|
| C2-01 | Fixed | New `LOOK.pastUp` (target `u1-across-slide`, the 196 arcs frame: "196 is 4 away from 200. It is 6 away from 190."; voice "Look here. Past the middle: round up."). Check Q4 step 1 (468) and the Jay step now open it, not the 63 → 60 example. It does not say 470. Q1 step 2 keeps `LOOK.decide` (34 rounds down). | `L/units/RoundingToNearestTen.tsx:35-37`, `:170`, `:181` |
| C2-02 | Fixed | The add picture hides the top row's label (`la`) at the hundreds step, with the bottom label. The label never sits beside blocks that show the sum (Watch, Check, Practice add, Ana's add-back, "Take away and check"). Take-away pictures keep their labels. | `L/diagrams/blocks.tsx:241-244` |
| C2-03 | Fixed (lead call yes) | `playOnMiss: true` on every remaining Practice Yes/No: "Is Jay right?" (Units 1 and 2, shared `jayProblem`), "Do you make a new ten?", "Do you make a new hundred?", "Do you need to break a hundred?", "Is Ana right?". A wrong tap plays the step's show-it, and the same question stays live. (The 3-way "Do you need to break something first?" is not Yes/No and is unchanged.) | `L/units/roundPractice.tsx:196-197`; `L/units/AddingAndSubtractingWithin1000.tsx:548-551`, `:656`, `:729` |
| C2-04 | Fixed | Zero-fact Show me now plays from the "already ends in 0" frame to "So …" (`from: at.zero`), not from the fact through every bundle. Measured with `showMs` (Slow): 5 × 60, 5 × 80, 8 × 50: **47.1 s → 19.2 s**; 2 × 50: 45.9 s → 19.2 s. (Starting at the result frame would be 26.7 s.) | `L/units/MultiplyingByMultiplesOfTen.tsx:358-360` |
| C2-06 | Fixed (Polish) | `checkPic` takes an optional visible `caption`. Check Q3's add-back picture now shows "Check by adding: 654 + 156" over the blocks (aria label "Blocks for 654 + 156"). | `L/diagrams/pics.tsx:71-96`; `L/units/AddingAndSubtractingWithin1000.tsx:203` |
| C2-07 | Fixed (Polish) | Practice middle numbers: "Where is 450? Find the middle first." (no longer names the middle, which was the answer). Hint "The middle of two hundreds ends in 50." / "…two tens ends in 5." Other numbers are unchanged. The Test prompt is unchanged (see section 6). | `L/units/roundPractice.tsx:66-68` |
| E2-29 | Fixed | The word after ☐ matches the answer: "18 tens = ☐ hundred and 8 tens", "21 tens = 2 hundreds and ☐ ten", "Tens: 1 + 0 = ☐ ten". Practice split, Test split (also used in the Module Test bank) and the Unit 3 tens step. | `L/units/MultiplyingByMultiplesOfTen.tsx:312-313`; `L/units/MultiplyingByMultiplesOfTenTest.tsx:58-59`; `L/units/AddingAndSubtractingWithin1000.tsx:498` |
| E2-30 | Fixed | New `flipWhy(a, b)` names the short place: "…Not enough ones? Break a ten first." or "…Not enough tens? Break a hundred first." Used in Take away (last step) and "Is Ana right?" step 1. Brute force: 977 ones / 1,023 tens lines, 0 mismatches. | `L/units/AddingAndSubtractingWithin1000.tsx:577-581`, `:638`, `:700` |
| E2-31 | Fixed | The zero-addend hint is "Adding 0 keeps the same number." (plus " Then add the new ten." on the tens step). It no longer gives "9 + 0 = 9". | `L/units/AddingAndSubtractingWithin1000.tsx:467-468` |
| E2-32 | Fixed | When the total is under 100: "Count by tens to 60. How many tens did you count?" Bigger totals keep "240 has 2 hundreds and 4 tens." | `L/units/MultiplyingByMultiplesOfTen.tsx:393-394` |
| E2-33 | Fixed | Check Q1 show-it: "Watch: 30 tens make 3 hundreds. 2 tens are left." | `L/units/MultiplyingByMultiplesOfTen.tsx:76` |
| E2-34 | Fixed | Equations split from the sentence: Watch "6 groups of 7 tens. 6 × 7 = 42. That is a times fact. So 42 tens."; zero frame / Check Q2 show / Practice Show me "5 × 6 = 30. 30 already ends in 0. 30 tens = 300. 300 has two zeros." | `L/diagrams/groups.tsx:78-79`, `:98`; `L/units/MultiplyingByMultiplesOfTen.tsx:116`, `:334` |
| E2-35 | Fixed | "No tens to take away. 1 ten stays." / "…6 tens stay."; break step "No tens to take away. You do not need to break." | `L/units/AddingAndSubtractingWithin1000.tsx:613`, `:622` |
| E2-36 | Fixed | The "Take away and check" Watch ends "So 273 + 251 = 524. That is the start number again. So 273 is right." (new `endTail` option on `addFrames`; the step before already says "Check by adding. Add back 251: 273 + 251."). Check Q3 "Adding back gives 810. Ana started with 702. Is Ana right?", with the nudge "Adding back must give 702 again. Did it?". Practice "Is Ana right?" says "Ana started with …". | `L/diagrams/blocks.tsx:180-181`, `:250-252`, `:409-410`; `L/units/AddingAndSubtractingWithin1000.tsx:211`, `:215`, `:718` |
| E2-37 | Fixed | Check Q1 step 3 nudge: "16 tens is 1 hundred and 6 tens. Hundreds: 4 + 1 + 1." | `L/units/AddingAndSubtractingWithin1000.tsx:109` |
| E2-39 | Fixed | Unit 2 Check Q1: "Round to the nearest hundred. Which hundred is closer?" | `L/units/RoundingToNearestHundred.tsx:76` |
| E2-40 | Fixed | "You broke a hundred. Take 1 from the hundreds." | `L/units/AddingAndSubtractingWithin1000.tsx:640` |
| E2-41 | Fixed | "Put the tens together. There are no tens." / "No tens to take away. No tens are left." | `L/units/AddingAndSubtractingWithin1000.tsx:502`, `:622` |
| E2-42 | Fixed | New ten / new hundred explain: "Yes. 15 ones is 1 ten and 5 ones." / "Yes. 10 tens is 1 hundred." (`oneMore`; no "left" in add). | `L/units/AddingAndSubtractingWithin1000.tsx:489`, `:513` |
| E2-43 | Fixed | "The hundreds digit did not change. It is 3 in both." | `L/diagrams/roundLine.tsx:240` |
| E2-44 | Fixed | "6 groups of 7 tens. Not 6 + 7." (byTen: "2 groups of 1 ten. Not 2 + 1.") | `L/units/MultiplyingByMultiplesOfTen.tsx:300` |
| E2-45 | Fixed | Unit 1 Check Q2: "Which is closer to 75: 70 or 80? Or are they the same distance?" | `L/units/RoundingToNearestTen.tsx:91` |
| E2-38, C2-05 | Not fixed (lead) | Shared engine items, per the merged list. | |
| E1-18, E1-27 | Not fixed (Mr. Lee) | Titles. | |

## 3. Changed files

All inside the lab, plus the lab's vocabulary list. No shared file.

- `L/diagrams/blocks.tsx`, `L/diagrams/groups.tsx`, `L/diagrams/pics.tsx`, `L/diagrams/roundLine.tsx`
- `L/units/RoundingToNearestTen.tsx`, `L/units/RoundingToNearestHundred.tsx`, `L/units/roundPractice.tsx`, `L/units/AddingAndSubtractingWithin1000.tsx`, `L/units/MultiplyingByMultiplesOfTen.tsx`, `L/units/MultiplyingByMultiplesOfTenTest.tsx`
- `_planning/Grade-3/PlaceValueAndFluencyTo1000Lab/vocabulary.md`: the "check by adding" row now gives the round 2 wording; the times-fact and zero rows give the split sentences.
- The shell was not changed. It already passes `onRetrySame` with `makeUnlike`.

## 4. New or rewritten student text

- **Unit 1:** Look here "Look here. Past the middle: round up." · "Which is closer to 75: 70 or 80? Or are they the same distance?" · Practice middle "Where is 85? Find the middle first." with hint "The middle of two tens ends in 5." · digit frame "The hundreds digit did not change. It is 3 in both."
- **Unit 2:** "Round to the nearest hundred. Which hundred is closer?" · middle "Where is 450? Find the middle first." with hint "The middle of two hundreds ends in 50."
- **Unit 3:**
  - Watch end "So 273 + 251 = 524. That is the start number again. So 273 is right."
  - "16 tens is 1 hundred and 6 tens. Hundreds: 4 + 1 + 1."
  - Picture caption "Check by adding: 654 + 156"
  - "Adding back gives 810. Ana started with 702. Is Ana right?" with nudge "Adding back must give 702 again. Did it?"
  - Practice: "Adding 0 keeps the same number." (+ " Then add the new ten.") · "Tens: 1 + 0 = ☐ ten" · "Put the tens together. There are no tens." · "Yes. 15 ones is 1 ten and 5 ones." / "Yes. 10 ones is 1 ten." / "Yes. 12 tens is 1 hundred and 2 tens." · "No tens to take away. You do not need to break." · "No tens to take away. 1 ten stays." / "No tens are left." · "Do not take the smaller digit from the bigger one. Not enough tens? Break a hundred first." · "You broke a hundred. Take 1 from the hundreds." · "Adding back gives 466. Ana started with 466. Is Ana right?"
- **Unit 4:**
  - Watch "6 groups of 7 tens. 6 × 7 = 42. That is a times fact. So 42 tens." · other facts "4 groups of 8 tens. 4 × 8 = 32. That is 32 tens."
  - "5 × 6 = 30. 30 already ends in 0. 30 tens = 300. 300 has two zeros." (Watch, Check Q2 as "Watch: 8 × 5 = 40. 40 already ends in 0. …", Practice Show me)
  - "Watch: 30 tens make 3 hundreds. 2 tens are left."
  - "6 groups of 7 tens. Not 6 + 7." · "18 tens = ☐ hundred and 8 tens" / "21 tens = 2 hundreds and ☐ ten" (Practice and Test)
  - "Count by tens to 60. How many tens did you count?"

## 5. Verification

| Check | Result |
|---|---|
| `npx tsc --noEmit -p tsconfig.app.json` | **0 errors in this lab.** The whole-app run shows 2 errors, both in `src/aap-r2f-harness.tsx`, the Area & Perimeter fixer's temporary harness. Not mine, not touched. |
| `npx eslint` (lab folder + shell) | **0 errors**, 28 warnings (the same react-refresh kind as round 1) |
| `npx vite build` (to a scratch outDir) | **Built** in 56 s; only the usual chunk-size warning |
| Test / unit import rule | Unchanged. The only Test file touched (`MultiplyingByMultiplesOfTenTest.tsx`) still imports only `logic.ts` and shared files |
| `node scripts/english-check.cjs --grade 3` (units + diagrams) | 374 strings, **0 over 15 words**. 20 flags, all the by-design kinds from rounds 1–2 ("N rounds to N", "in all", "Not enough …?", "Which hundred is closer?"). The new "Not enough tens? Break a hundred first." has the same by-design flag. |

**Brute force** (scratch `r2f/brute.tsx`, esbuild bundle). Every Practice bucket × 2,000 (about 50,000 problems). Each Unit Test and the Module Test × 1,000 sittings. Every prompt, hint, Show me, explain, wrap-up and diagnose line (at ×10, ×100, ÷10, ±10, ±100, 0, 1) went through the real `speakableText`.
- **Tests: 0 repeated questions** in any sitting. Lengths are always 10 / 20. 0 Test questions with a picture.
- **Yes/No: 48–53% Yes** in every slot: Practice hundreds digit 48/51, Jay 48–49, new ten / new hundred 49–52, break a hundred 49–53, Ana 50–52; Tests 48–53.
- **`speakableText`: 0 "question mark", 0 raw ×.**
- **Grammar:**
  - 0 "1 tens / 1 hundreds / 1 ones", 0 "1 ten stay", 0 "There are 1 / 0".
  - 0 equation-as-subject ("= 42 is", "= 30 already").
  - 0 "N times," as occasions, 0 "No tens to take away. That is enough.", 0 "The start was".
  - 0 "☐ hundreds" / "☐ tens" when the answer is 1. The singular "☐ hundred" was seen 354 times.
- **E2-30:** 977 "ones" and 1,023 "tens" flip lines. Each one names the place that is actually short.
- **E2-31 / E2-32:** the zero hint was seen 1,946 times and the "Count by tens to" hint 310 times. Neither gives the answer.
- **Answer before it is asked:**
  - No new cases.
  - The rounding step's answer is one of the two tens the student typed one step earlier. That is by design.
  - In Take away, 2 of 2,000 draws had a coincidental number match in a column line.
- **Pictures:** `takeBackFrames(524, 251)` end spoken "So 273 + 251 = 524. That is the start number again. So 273 is right." The add mat's top label is hidden at the hundreds step and the end, and still shown at the tens step.

**Browser** (headless Edge, own user-data-dir per run, `--force-prefers-reduced-motion`, `--virtual-time-budget`, vite on 9976, temporary harness `r2f-harness.html` + `src/r2f-harness.tsx`, both deleted). The DOM-driven walks were logged:
- **Unit 1 Check Q4:** typed 460 twice. The 2nd miss shows "468 is past the middle. Round up." and a "Look here: Explore: Across a hundred" button. Clicking it lights `u1-across-slide`: the 196 example at step 6, "196 is 4 away from 200. It is 6 away from 190." with the arcs. → `screenshots/r2f-u1-check-q4-lookhere-820.png`
- **Practice "Is Jay right?" (468, Jay 460):** typed 470, then tapped the wrong "Yes". Feedback was the engine line plus the hint "You found 470. Is that the same as 460?". The show-it played to "468 rounds to 470" (step 4 of 4). The same question stayed, with Yes and No both live. → `screenshots/r2f-u1-jay-wrongtap-showit-820.png`
- **Add picture end state:** 367 + 258 at the hundreds step and at the end, plus the "Take away and check" end. No row label beside the summed blocks. → `screenshots/r2f-u3-add-end-820.png`
- `screenshots/r2f-u1-check-q4-miss2-820.png` came out mostly blank: a headless paint glitch after a programmatic scroll. The same state is in the Look here shot and the DOM log. I kept it because the rules say no screenshots get deleted.

## 6. Noticed, not fixed

- **Unit 4 Practice split hint** ("10 tens make 1 hundred. 30 tens make 3 hundreds." for "36 tens = ☐ hundreds and 6 tens") states the hundreds answer when the hundreds are asked. This is the same giveaway kind as E2-31/E2-32, but it was not on the list. It is on every split step that asks the hundreds (about half).
- **Test `sideTenQuestion`** ("85 is between 80 and 90. The middle is 85. Where is 85?") still names the middle for middle numbers. C2-07 changed only Practice. The Test is now no harder than Practice, so the "Test needs practiced steps" rule holds.
- **Unit 4 Check Q2 step 2** show-it (8 × 50) still plays from the fact through all 4 bundles (not changed; the Check plays at the "show" pace too).
- **Practice new-ten / new-hundred "No" show-it** (no new ten) plays a single frame ("Start with the ones. Ones: 3 + 4 = 7"). It works, but it is short.
- **Vite on port 9976 was already running when I started** (pid 22924, started 05:36 from `cmd /c vite --port 9976 --strictPort`, before this pass). I used it and did not stop it, because I did not start it. Every Edge process I started has exited.
- **Other agents' harness files are in the tree:** `aap-r2f-harness.html`, `src/aap-r2f-harness.tsx` (Area & Perimeter; holds the 2 tsc errors), `ffr2c-harness.html`, `src/ffr2c-harness.tsx`. Not mine, not touched.
