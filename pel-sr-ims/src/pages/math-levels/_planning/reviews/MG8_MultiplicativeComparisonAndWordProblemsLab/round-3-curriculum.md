# MG8 Multiplicative Comparison & Word Problems: round 3 curriculum review (final)

- **Lab:** `MG8_MultiplicativeComparisonAndWordProblemsLab` (Times As Many; Times As Many or More Than?; Multistep Word Problems; Remainders in Stories; Module Test)
- **Round:** 3 (re-review of the round 2 fixes; final round)
- **Date:** 2026-12-12
- **Grade band assessed:** 4th grade and up (readers). The student is any age, working at grade 4 level, alone on an iPad with read-aloud and the iPad keyboard.
- **Standards:** 4.OA.1, 4.OA.2 and 4.OA.3, from the condensed reference (`CCSS_K8_STANDARDS_REFERENCE.md`).
- **Mr. Lee's picks that win:** answers.json (1A 2A 3A 4A 5C 6C 7B 8A 9A 10A 11A 12A, notes u1–u4); his division rules (never "R 0"; Tests show answer boxes only for written division; R only in bare equations); the round 2 decisions in `round-2-fixes.md` (Unit 4 Check Q4 is 44 ÷ 5; Unit 2 Test wrong-claim mix 10 / 70 / 20).
- **What I read:** `round-2-merged.md`, `round-2-fixes.md` (including its "Noticed, not fixed" list), my `round-2-curriculum.md`, every file the fixer changed, and the shared `StepLines.tsx` change (BoardCheck moves the cursor after a right step). I did not read the parallel English review. Old unlinked units and `ModuleTestOld.tsx` were skipped.
- **How I checked:**
  - **Brute force (real generators, bundled with esbuild):** 3,000 draws per Practice kind (ask and hint pictures, answer spread, Yes/No share, right-claim copies); every step's Show me (range, one frame, later answers); 5,000 sittings per Unit Test and 10,000 for the Module Test; 20,000 extra draws for the claim shortcuts and the "about right" slips.
  - **Browser:** a temporary harness of the real shell at 820×1180 and 820×780 (keyboard-open height), touch on. I answered wrong on purpose. Screenshots are in `screenshots/round-3/`. The harness is deleted.
  - `tsc --noEmit -p tsconfig.app.json` is clean.

## 0. Status of last round's fixes

Every round 2 finding was marked **Fix**.

| ID | Finding (short) | Status | Evidence |
|---|---|---|---|
| C2-01 (Major) | Unit 1 right-claim follow-up asked an untaught difference | **Fixed, but caused a new problem** | Right claims now ask "(k + 1) times as many as one is ☐" with a "one more block" Show me frame (0 of 2,465 Practice right claims ask a difference; 0% of Unit 1 Test sittings). But a right claim now never uses k = 9, so "9 times as many" is always No (C3-01). |
| C2-02 | Compare ways: Way 1's total on Way 2's picture | **Fixed** | Way 2 Step 1 asks on `boxSums`. Way 1's total on Way 2's ask pictures: 0% on all three steps. |
| C2-03 | "About right" printed the computation | **Fixed, but caused a new problem** | Practice and Check ask in story words ("How many crayons are in the 4 boxes?"); the Test asks the estimate first with no expression; printed "a × b" in prompts 0/4,000 Practice draws and 0 in every Test. But removing the label from the packs picture's first frame left it with nothing on it. That empty frame is the ask picture in Unit 3 Check Q1, Check Q6's follow-up and 65% of "One equation" draws (C3-02). |
| C2-04 | Unit 2 Test: "a 1-digit claim is right" 98.8% | **Fixed** | 57.3% in the Unit 2 Test, 58.1% in the Module Test. (Small leftovers: C3-03, C3-04.) |
| C2-05 | Picture choices printed "4 more" / "4 blocks" | **Fixed** | `noTag` on the Check Q1 and twins choices; the tag returns on the solved picture. |
| C2-06 | Twins: a wrong picture tap taught nothing | **Fixed** | A wrong tap plays Story A's bar being built (untagged) and keeps the question. |
| C2-07 | Boxes picture cut off for 7–8 boxes | **Fixed** | Widths k3 334 px … k6 616, k7 616, k8 612 px. The fixer's 1133×744 rail shot shows 8 boxes inside the panel. |
| C2-08 (C1-12) | "About right" slips mostly one kind | **Fixed** | Slips 25.2 / 25.2 / 24.8 / 24.8% (step 1 / no × / sign / place); claims above the estimate 45.3%. |
| C2-09 | Unit 4 Check Q4 had Q1's answers | **Fixed** | 44 ÷ 5 (8 full, 9 needed, 4 left over); none is a Q1 answer (6, 7, 2). The fixer's reason for not using 49 ÷ 5 (10 would be a skip-count label) is correct. |
| C2-10 | Unit 1 Test Q7 "k more than" | **Fixed** | Q7 is a second "other reading" from a separate pool (one 7, 8, 9, 11, 12). Top answers 25.9% (Q4) and 28.0% (Q7). |
| C2-11 | Number-line ticks equal a rounding box | **Fixed** | Rounding frames with any tick label other than 0: 0.0%. Ticks equal to a later answer: 0. |
| C2-12 | Unit 3 Test Q5 and Q9 same generator | **Fixed** | Q9 is `shareAnswerQ` (share first, answer box only). It shares the share-first story kind with Q2 (which asks Equation + Answer lines), as I proposed; exact repeats 0. |
| C2-13 | Take-away slash over the share's number | **Fixed** | The "?" sits above the slashed block (`u3-share-minus-showme.png`). |
| C2-14 | Mixed title "Story" | **Fixed** | Shell line 220: "Problem". |
| C2-15 | Check pair not kept out of draws | **Fixed** | `drawRem` skips 44 ÷ 5, 26 ÷ 4, 23 ÷ 5 (and the other Check pairs). Check pairs drawn: 0. |
| C2-16 | One-frame Show me | **Fixed** | One-frame Show me: 0.0% in every Practice kind. |

**Totals:** 14 Fixed · 2 Fixed but caused a new problem (C2-01 → C3-01, C2-03 → C3-02) · 0 Not fixed · 0 Partly.

**Shared change: BoardCheck moves the cursor after a right step (`StepLines.tsx`).** Works in this lab. After a right line the next line's first number box is focused and on screen:
- Unit 1 Check Q2 (cursor to "n = ☐"; `u1-check-q2-cursor-after-step1.png`)
- Unit 3 Check Q1, every line (Equation → Step 1 → Step 2 → Answer; sign boxes are skipped correctly; `u3-check-q1-cursor-after-eq.png`)
- Unit 4 Check Q1 (`u4-check-q1-cursor-after-step1.png`).

At 820×780 (keyboard open) the focused box is at y = 487 and the Check button at y = 604, both on screen (`u3-check-q1-cursor-after-step2-780.png`). The new `accept` hook (a turned-around addition counts as right) is used through `specChecks`. No page errors.

**Fixer's "Noticed, not fixed" list:**

| Item | My call |
|---|---|
| Unit 1 Test claim: "a multiple of the one amount → Yes" right 73.8% | Confirmed at 74.3%. With the new "k = 9 is always No" it is part of **C3-01** (Minor). |
| About right: "about 100 away → No" right 73.9% | Confirmed at 73.5%. I agree it can't be avoided: being far from the estimate is the skill being checked. **Not a finding.** |
| Unit 4 Test Q3 "left over" is 1 in 24% | Confirmed at 26.3%. Under the 40% limit. **Not a finding.** |
| Empty first picture in "One equation" (groups) | Confirmed, and it is wider than Practice: Check Q1 and Check Q6's follow-up use the same empty frame, and a miss rings the empty box with "Look here". **C3-02** (Minor). |

## 1. Verdict

**Ready for students after two small fixes.** There are no Blockers and no Majors.
- **What round 2 fixed:**
  - Unit 1's right-claim follow-up now asks a Unit 1 skill and has its own picture.
  - "About right" no longer prints the computation.
  - Wrong claims vary.
  - The pictures fit.
- **What's left:** two side effects of those fixes.
  - **C3-02:** an empty picture box, ringed by "Look here" after a miss, in the Unit 3 Check and in "One equation" Practice.
  - **C3-01:** in Unit 1, a "9 times as many" claim is always wrong.

## 2. Top changes

1. **C3-02:** give the packs picture something to look at on the Equation step (the blocks of the story, with no sign decided), in Unit 3 Check Q1, Check Q6's follow-up and "One equation".
2. **C3-01:** let right claims use k = 9 again (or stop wrong claims from using it), and make more wrong claims "one group off" so "a multiple → Yes" falls toward 60%.
3. **C3-03 / C3-04 (Polish):** Unit 2 Test claim: keep Yes/No in a fixed order, and keep the short length out of the wrong-claim mix (or keep it rare).

## 3. Scorecard

| Unit | Standards | Audience | Learning arc | Getting unstuck | Pictures | Math | Mastery | Device |
|---|---|---|---|---|---|---|---|---|
| 1 Times As Many | Strong | Strong | Strong (the follow-up is now a Unit 1 skill) | Strong | Strong | Strong | OK (k = 9 → No; multiple → Yes 74%) | Strong |
| 2 Times or More | Strong | Strong | Strong | Strong (wrong picture tap now plays Story A) | Strong | Strong | OK (Yes/No order shuffled on the Test claim) | Strong |
| 3 Multistep | Strong | Strong | Strong | OK (Look here rings an empty box on the Equation step) | **Weak** (empty ask picture in Check Q1, Check Q6's follow-up and 65% of "One equation") | Strong | Strong | Strong (boxes fit; cursor follows the lines) |
| 4 Remainders | Strong | Strong | Strong | Strong | Strong | Strong | Strong | Strong |
| Module Test | Strong | n/a | Strong | n/a | n/a | Strong | OK (inherits C3-01, C3-03) | n/a |

## 4. All findings

### Unit 1 · Times As Many

**C3-01 · Minor · "9 times as many" is always wrong, and "a multiple → Yes" works 74% of the time** (caused by the C2-01 fix; checklist "Shortcuts on claims are measured", "no layout predicts a Yes/No answer"; Layer 7)
- **Who it hurts:** the procedure-follower, in Unit 1 "Is it right?" Practice, Unit 1 Test Q5/Q9, and Module Test Q4.
- **What happens:**
  - A right claim asks "(k + 1) times as many" next, so `claimTimesProblem` and the Test `claimQ` redraw any right claim with k = 9 (they never ask "10 times as many"). Wrong claims still use k = 9.
  - So a "9 times as many" claim is right 0% of the time:
    - 9.4% of Practice claims;
    - 8.8% of Unit 1 Test claims;
    - 7.2% of Module Test claims.
  - For every other k, Yes is 53–58%.
  - On top of that, "the claim is a multiple of the one amount → Yes" is right 74.3% of the time in the Unit 1 Test. Half of wrong claims are "added" (k + one), which is almost never a multiple.
- **Evidence:**
  - `TimesAsMany.tsx:349`: `while (k === 2 || (right && k === 9))`.
  - `TimesAsManyTest.tsx:76`: `(right && (k === 9 || …))`.
  - `mcLogic.ts:39–47` `wrongTimesClaim` (added 50%).
  - Screenshot `screenshots/round-3/u1-claim-k9-always-no.png` ("Ana says 9 times as many as 7 is 56": always No).
- **Fix:**
  - Use the same k range for right and wrong claims. Either skip k = 9 for every claim (simplest; k is 3–8 both ways), or let a right k = 9 claim ask "8 times as many as one is ☐" (one block fewer, with a matching Show me frame).
  - Then shift `wrongTimesClaim` to "added" about 35% and "one group off" about 65%.
  - Re-measure: Yes 40–60% for every k, and "a multiple → Yes" at or under about 65%.

### Unit 2 · Times As Many or More Than?

**C3-03 · Polish · The Unit 2 Test claim shuffles the Yes/No buttons** (Layer 8 "Test pictures and wording match Practice")
- `TimesOrMoreTest.tsx:143` builds the claim with `ch(...)`, which shuffles, so "No" is the first button about half the time.
- Everywhere else in the lab (Practice `yesNo`, the Unit 1, 3 and 4 Tests, the Module Test's other claims) Yes comes first. A student who has learned "Yes is on top" taps the wrong one. This is in the Unit 2 Test Q8 and Module Test Q10.
- **Fix:** use a fixed `choices: ["Yes", "No"], correct: right ? 0 : 1`, as in `TimesAsManyTest.tsx:86`.

**C3-04 · Polish · A wrong claim that equals the short length is a look-only No** (checklist "Shortcuts on claims are measured")
- 15.0% of Unit 2 Test claims say "the pole is 4 times as long" when the stick is 4 feet long. A right claim is never the short length (`drawTimes` never draws one = k), so "the claim is the short length → No" is right 100% of the time.
- It decides only those items, so the impact is low.
- **Fix:** drop the short-length kind from `wrongLengthClaim` and split its 20% between the difference and k ± 1. Re-measure the 1-digit shortcut (keep 40–60%).

### Unit 3 · Multistep Word Problems

**C3-02 · Minor · The Equation step's picture is an empty box, and a miss rings it with "Look here"** (caused by the C2-03 fix; checklist "Every asked picture has something to work from", "No step shows an empty picture box or a Look-here ring around an empty box"; Layers 4 and 5)
- **Who it hurts:** the first-timer, who misses the equation and is told to look at the picture.
- **What happens:**
  - `packsFrames` `at.start` hides every piece. C2-03 removed its only visible piece, the "4 × 48, take away 17" label.
  - That frame is the ask (and first-miss) picture in three places:
    - **Unit 3 Check Q1** (Leo's 5 bags of 14), `MultistepStories.tsx:97`. Before the miss there is a blank area above the board. After a miss the box gets the blue ring and a "Look here" button, with nothing inside.
    - **Unit 3 Check Q6's follow-up** ("Find the real answer", `kaiPacks.at.start`), `MultistepStories.tsx:176`.
    - **Practice "One equation", groups kind** (about 65% of draws), `MultistepStories.tsx:271`. The picture box is a thin empty strip; after a miss it opens, ringed, and empty. The hint text ("9 packs of 16: 9 × 16. Then take away 44.") is the only help until Show me.
- **Evidence:**
  - `mcScenes.tsx:761–785` (every piece starts at `op: 0`; `at.start` is snapped before any is shown).
  - Screenshots: `u3-check-q1-ask-empty-picture.png`, `u3-check-q1-miss1-empty-picture.png`, `u3-one-equation-groups-ask.png`, `u3-one-equation-groups-miss1.png`.
- **Fix** (no answer is printed by either option; the story already prints k, e and the change):
  - Ask the Equation step on `at.packs`: k blocks of e, no product bracket and no running labels.
  - Give it a `hint` frame of `at.change` (the change drawn: a green block or the red slash), which acts out "Then add / take away …".
  - Apply both to Check Q1, Check Q6's follow-up and `multFirstProblem` (groups kind).
  - Re-run the ask/hint leak check. `at.packs` shows no product, and `at.change` shows only story numbers.

### Unit 4 · Remainders in Stories

No new findings. Check Q4 (44 ÷ 5) works as intended. The bracket-free Test boxes, "never R 0" (0 hits) and "R only in bare equations" all hold.

### Shell / shared

No new findings. The BoardCheck cursor change works in all four BoardCheck items (see section 0).

## 5. Persona walkthrough highlights

- **The first-timer, Unit 3 Check Q1:**
  - Types 14 + 5 + 9 = n and taps Check.
  - "Equal groups: multiply." appears, and the picture box above lights up with "Look here", but it is empty.
  - The student has only the text to go on until the second miss's Show me plays the bags (C3-02).
- **The procedure-follower, Unit 1 Test:**
  - Learns from Practice that "Ana says 9 times as many…" is never right, and taps No on sight.
  - Taps Yes whenever the claim is in the one amount's times table, which is right 74% of the time (C3-01).
- **The student with a gap, Unit 1 "Is it right?" (right claim):**
  - Taps Yes, then is asked "8 times as many as 3 is ☐".
  - Types 21 and gets "That is 7 times as many. This asks 8 times as many."
  - Show me adds one dashed block: "21 + 3 = 24".
  - Clear and taught: the C2-01 fix works for this student.

## 6. What's working well

- Round 2's issues are fixed and checked with numbers:
  - 0 ask or hint leaks in every Practice kind.
  - 0 later answers in any Show me, and 0 one-frame Show mes.
  - 0 right-claim copies in Practice or any Test.
  - 0 printed computation in "about right".
  - 0 exact Test repeats.
  - 0 "R 0".
- Yes/No is 49–51% in every Practice kind and Test slot (apart from C3-01's k = 9).
- The "about right" slips are spread evenly (25% each), and claims fall on both sides of the estimate.
- The new Unit 1 follow-up ("one more block") reuses the unit's own model.
- Unit 2's untagged picture choices make the student read the model's shape. A wrong tap now plays the story being built.
- The boxes picture fits at every k, with the rail showing.
- The shared BoardCheck cursor move makes the Unit 1, 3 and 4 Checks type straight through on an iPad keyboard.

## 7. Rule gaps (proposed lines for `math-lab-builder.md`)

1. *(from MG8 Comparison C3-01; all grades)* "**A follow-up that depends on the claim must not narrow the claim's numbers on one side.** If a right claim's follow-up needs a smaller range (k + 1 ≤ 9), use the same range for wrong claims too, then re-measure Yes/No by every printed number (each k at 40–60%)."
2. *(from MG8 Comparison C3-02; all grades)* "**Removing a label can empty a frame.** After a fix removes or hides a picture label, re-check every place that frame is an ask or hint picture (Check, follow-ups, Practice): each must still show at least one piece."
3. *(from MG8 Comparison C3-03; all grades)* "**Yes/No buttons keep one order everywhere** (Yes first), in Practice, the Check and every Test. Never shuffle a two-button Yes/No."

## 8. What I could not check

- Real iPad speech and the real on-screen keyboard. The harness ran with reduced motion and sound off.
- Dark mode.
- Real students.
- The full Unit 2 and Unit 4 Checks in the browser after the round 2 changes. I read them in the code and relied on the fixer's screenshots for the twins and cookies pictures.

## Counts

- **New findings (round 3):** 0 Blocker · 0 Major · 2 Minor · 2 Polish.
  - Minor: C3-01, C3-02.
  - Polish: C3-03, C3-04.
- **Round 2 fixes:** 14 Fixed · 2 Fixed but caused a new problem (C2-01 → C3-01, C2-03 → C3-02) · 0 Not fixed.
