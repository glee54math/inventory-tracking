# MG8 Factors, Multiples & Patterns: round 6 curriculum review

- **Lab:** MG8 Factors, Multiples & Patterns (4.OA.4, 4.OA.5)
- **Round:** 6 (re-review of the round 5 fixes, `round-5-merged.md` + `round-5-fixes.md`)
- **Date:** 2026-12-17
- **Grade band assessed:** 4th grade (text-led reasoning expected). Students work alone on an iPad, read-aloud on, iPad keyboard.
- **Settled, not re-judged:** the stop redesign (`stop-redesign-2026-12-17.md`); C5-07 (a prime may be called with ✋ right after Try 1, Mr. Lee's choice).
- **Assumed:** the uncommitted working tree is what students will get (it is what the dev server serves). Units 1 and 4 were not changed in round 5 except two Unit 4 wording lines, so they were not re-walked.
- **Evidence:** headless Edge (port 9341) on the dev server at 1180×820 and 820×1180, right and wrong answers on every step I walked, voice logged through a speech stub. Screenshots: `screenshots/round-6/`. Brute force: 20,000 Practice draws per kind and 5,000 sittings of the Unit 3 Test and the Module Test (Node, through Vite).

---

## 0. Status of last round's fixes

| ID | Status | Note |
|---|---|---|
| E5-01 (reason 3 true) | Fixed | Reason 3 is now "The other number would be {t} too." False in every version (checked in the browser: "73 ÷ 9 = 8 R 1. The other number is 8, not 9."). |
| C5-01 (Practice old stop question) | **Fixed, but caused a new problem** | "Which number do you stop at?" is gone. The new 3-step shape asks "Does Ben need to try 5?" right after the student typed 41 ÷ 5. See **C6-01**. |
| C5-02 (Tests old stop question) | Fixed, small new problem | Old question gone from the Unit 3 Test and the Module Test. The prime follow-up "Find the other number for 9." never says why 9. See **C6-02**. |
| C5-03 (Explore starts at 2) | Fixed | Watch walked frame by frame at 820×1180: 51 and 37 start at Try 1, 37 ends "5 was already tried. We found no factor besides 1.", then "1 × 37 is the only factor pair.", then the know-it frame (`u3-watch-f14-820.png`). Nothing clipped. The Key Idea lost its stop rule; see **C6-05**. |
| C5-04 (Check Q2, 29) | **Fixed, but caused a new problem** | Starts at Try 1, no "At 6 we stop". But it types 29 ÷ 6 and then asks "Do we need to try 6?". See **C6-01**. |
| C5-08 (note one line late) | Fixed | `listBoard.tsx:270, 512` use `>= stop` with "the other number is less than the try". |
| E5-02 (reason said twice) | Fixed | Watch frame 13 says the reason once. |
| E5-03 + E5-06 (Unit 3 prompt) | Fixed | Seen on 63 and 89: "Is 1 × 89 the only pair? When you are sure, tap the hand button: I found them all." |
| E5-04 (Test extra box) | Fixed | `listBoard.tsx:698`. |
| E5-06 (hand button name) | Fixed | |
| E5-07 (first board directions) | Fixed | `FactorPairs.tsx:188, 360`. |
| E5-08 ("☐ factor pair") | Fixed | `listBoard.tsx:650`. |
| E5-09 (up / down) | Fixed | `listBoard.tsx:448`. |
| E5-10 (Maya story) | Fixed | Seen: "Maya is listing the factor pairs of 72. She tried 1 to 4. Her pairs so far:". |
| E5-11 (plan / vocabulary) | Partly | `plan.md:17` (6A, "✓ / ✗ / 🛑 pick box"), `plan.md:39` (Unit 2 Practice, "right empty or with 🛑") still describe the old board as the current design. Not student text. |
| C5-05 (Ben from Try 1) | Fixed | `PrimeComposite.tsx:406` (`li = at.lines[d - 1]`). |
| C5-09 (Unit 2 typed step) | **Fixed, but caused a new problem** | The typed step is there; it is the same try the next step asks about. See **C6-01** (72 → 5). |
| C5-10 ("n = f × ☐" slips) | Fixed | `otherFactorWhy`, `PrimeComposite.tsx:296`. |
| C5-11 (caption clipped) | Fixed | No clipped text at 820×1180 on the Watch or the boards. |
| C5-12 (Unit 2 Check Maya kind) | **Fixed, but caused a new problem** | Same shape as C6-01, and it jumps from 5 to 7 with no word about 6. See **C6-01**, **C6-03**. |
| C5-06 (hints start at 1) | Fixed | |
| E5 Polish | Fixed | |

**Totals: 22 Fix items. 16 Fixed, 5 Fixed but caused a new problem (C5-01, C5-02, C5-04, C5-09, C5-12), 1 Partly (E5-11), 0 Not fixed.** C5-07 stays Skip.

---

## 1. Verdict

**Ready after one fix.** Every place in the lab now uses the board's method from Try 1. The board itself is good. It never marks a true line wrong. Its "Not yet" lines teach. A known prime can be called right after Try 1, as Mr. Lee wanted. The one real problem is the new stop question in Practice and both Checks. The student types the division for a try, say 41 ÷ 5 = 8 R 1, and is then asked "Does Ben need to try 5?". The student has just tried 5. In every prime "Yes" version, the right answer is "Yes, he needs to try 5", and its reason says "There could be a new pair". The student has just shown there is none.

## 2. Top 5 changes

1. **C6-01 (Major):** Give the stop question one clear shape. Recommended: after the typed try, ask **"Can Ben stop now?"**, using the board's own words. Other options are in the finding. Needs Mr. Lee's decision, because the Tests use his approved "Does Maya need to try 5?".
2. **C6-04 (Minor, math):** Change the wrap-up "41 is prime. Ben needs to try 5 to show it." Trying 5 does not show that 41 is prime.
3. **C6-02 (Minor):** On the Tests, say why 9: "Ben is checking 67. He tried 1 to 8. Find the other number for 9." Practice already says this.
4. **C6-05 (Minor):** Put the stop back in the Unit 3 Key Idea: "You can stop when the other number is less than the number you tried."
5. **C6-06 (Minor):** "Try one like it" after help on a prime stop question should be another prime stop question, not a board or a composite.

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Multiples | not re-walked (unchanged) | | | | | | | |
| 2 Factor Pairs | Strong | Strong | OK | Strong | Strong | Strong | OK | Strong |
| 3 Prime or Composite | Strong | OK | **Weak**: the stop question asks about a try the student just did (C6-01) | OK (retry may change kind, C6-06) | Strong | OK (wrap-up C6-04) | OK | Strong (no clipping at 820×1180) |
| 4 Patterns | not re-walked (2 wording lines only) | | | | | | | |
| Unit 3 Test / Module Test | Strong | OK | OK (follow-up "why 9", C6-02) | n/a | n/a | Strong | Strong (stop Yes/No 50%, follow-up answers top 11–14%) | not walked in the browser this round |

---

## 4. All findings

### Unit 2 and Unit 3 (shared stop question)

**C6-01 · Major · "Find the other number for 5. 41 ÷ 5 = 8 R 1" then "Does Ben need to try 5?": the student has just tried 5**
- **Who it hurts:** every persona. The procedure-follower learns "Yes when the number is bigger" with no idea behind it. The careful student is confused: "I just tried 5. 5 is not a factor. Why does Ben *need* to try it, and why 'there could be a new pair'?"
- **Where (click path):**
  1. Unit 3 → Practice → Prime or composite? → a Yes/No draw on a prime → after "Yes! 41 is prime." (about 1 draw in 4 of that tab).
  2. Unit 3 → Explore → Check → Q2 (29): "We tried 1, 2, 3, 4 and 5. Find the other number for 6. 29 ÷ 6 = ☐ R ☐", then "Do we need to try 6?".
  3. Unit 2 → Explore → Check → Q3 (40): "Find the other number for 7. 40 ÷ 7", then "Does Maya need to try 7?".
  4. Unit 2 → Practice → Did Maya find them all? (1 draw in 3): "Find the other number for 5. 72 ÷ 5", then "Does Maya need to try 5?".
- **Evidence:**
  - `fmKit.tsx:469–512` (`stopSteps`: typed `n ÷ t`, then "Does {who} need to try {t}?").
  - Brute force (20,000 draws): in Unit 3 Practice, **100% of the prime "Yes" versions (48% of the prime Yes/No draws) have a t that is not a factor**. The student types "41 ÷ 5 = 8 R 1" and must then answer "Yes, Ben needs to try 5". Unit 2: 72 → 5 is 12% of the stop draws.
  - Browser, 41 (`u3-pc-yes-41-try5-wrongtap.png`): the done card above reads "41 ÷ 5 = 8 R 1."; under it, "Does Ben need to try 5?". The wrong tap No says "8 is bigger than 5. A pair with 5 would be new, so Ben must try 5." The right reason is "The other number would be bigger than 5. There could be a new pair." Two lines up, the student has just shown there is no pair with 5. The same in Unit 2 for 72 (`u2-stop-72-try5-wrongtap-820.png`).
  - The "No" versions clash with the board too. On the board, the stop line is a Try line the student does: Try 7 for 37, with the note "5 is less than 7. You already tried 5." and "You can stop." The question says "No, Ben does not need to try 7". But the student has just typed 37 ÷ 7, and that division is the reason he may stop.
  - Mr. Lee's approved Test question (stop-mockup v2 Q4) has no typed step: "Maya tried 1, 2 and 3. Does Maya need to try 4?". There "would be" is a look ahead. The C5-09 typed step turned it into a look back.
- **Why it matters:** the idea being taught is *after a try, can I stop?* The board says this with "You can stop. The other number is less than the number you tried." and "Not yet. … a bigger number could still be a factor." The question should check the same idea in the same words, not a second idea that reads like it.
- **Fix: needs Mr. Lee's decision.** Option A is recommended.
  - **Option A (recommended): "Can Ben stop now?"**, the board's own question. One shape for Practice, both Checks and the Tests.
    - Practice and the Checks:
      - Story: "Ben is checking 41. He tried 1 to 4. Now he tries 5."
      - Typed: "Try 5. 41 ÷ 5 = ☐ R ☐".
      - Yes/No: "Can Ben stop now?"
      - "Why?", with 4 reasons:
        - "The other number is bigger than 5. A bigger number could still be a factor." (right for No)
        - "The other number is less than 5. Ben already tried it. He can stop." (right for Yes, on a stop line)
        - "Ben must try every number up to 41." (never right)
        - "The other number is 5." (never right: the stop versions already leave out n ÷ t = t)
    - The wrong-tap lines are the board's own lines:
      - No version: "Not yet. 41 ÷ 5 = 8 R 1. 8 is bigger than 5, so a bigger number could still be a factor."
      - Yes version: "8 is less than 9. You already tried 8. You can stop."
    - The answer polarity flips: "Yes" = the stop line. Keep 40–60% Yes. The Unit 2 "Yes" versions where t is a factor (36 → 4) become "No, Maya can't stop: 36 ÷ 4 = 9, 9 is bigger than 4."
    - Tests (no typed step, as now): "Ben is checking if 53 is prime. He tried 1 to 8. Can Ben stop now?" + "Why?". The student finds 53 ÷ 8 on scratch paper. That is the same work the current "Does Ben need to try 8?" needs.
  - **Option B (smallest change, keeps Mr. Lee's Test wording):** keep "Does Ben need to try 5?" + "Why?" exactly as the Tests ask it. Move the typed division **after** the Why, as a check: "Check it: 41 ÷ 5 = ☐ R ☐". Then the decision comes before the try, and the try confirms it. The C5-09 typed-step rule is still met. The "No" versions still clash a little with the board, whose stop line is a try.
  - **Option C (the merged list's first wording):** type n ÷ t, then ask "Does Ben need to try t + 1?". Not recommended. The reasons would talk about t + 1 while the typed numbers are about t, which is two numbers to hold.
  - Whatever is chosen, also change:
    - the Yes explain "Yes! Ben needs to try 5." (`fmKit.tsx:482`);
    - the wrap-up (C6-04);
    - the plan's Unit 2 / Unit 3 lines (`plan.md:48–50, 79`);
    - `vocabulary.md`.
  - Re-run the Yes/No spread (40–60%) and the Test no-repeat check.
- **Layer:** 3 (arc), 4 (unstuck), 6 (meaning).

**C6-03 · Minor · Unit 2 Check Q3 jumps from 5 to 7**
- **Who:** the first-timer who follows the board.
- **Where:** Unit 2 → Explore → Check → Q3. Maya's list ends "5 and 8". The next part is "Find the other number for 7. 40 ÷ 7 = ☐ R ☐". Nothing says 6 was tried. The story is the finished "Maya listed …" story (`mayaPrompt`), and the following part asks what she "needs to try".
- **Evidence:** `FactorPairs.tsx:198–212, 214`. A student using the board would try 6 next. The part's show-it mentions 6 ("6 is not a factor"), but only after a miss.
- **Fix:** use the round-5 story for this part: "Maya is listing the factor pairs of 40. She tried 1 to 6. Her pairs so far: …". Then follow C6-01's shape. Or ask Try 6 first: "40 ÷ 6 = 6 R 4. 6 is not less than 6, so keep going."
- **Layer:** 3.

### Unit 3: Prime or Composite

**C6-04 · Minor · Wrap-up "41 is prime. Ben needs to try 5 to show it."**
- **Who:** the procedure-follower, who reads it as "trying 5 shows 41 is prime".
- **Where:** Unit 3 → Practice → Prime or composite? → a prime Yes/No draw, "Yes" version, the end card (`u3-pc-yes-41-try5-end.png`).
- **Evidence:** `PrimeComposite.tsx:373`: `v.yes ? \`${n} is prime. ${who} needs to try ${v.next} to show it.\``. The check of 41 runs to Try 7. Try 5 alone shows nothing.
- **Fix:** use the same wrap-up for both versions: "41 is prime. 1 × 41 is the only factor pair." (Under C6-01 Option A it would be "41 is prime. Ben keeps going until the other number is less than the try.")
- **Layer:** 6.

**C6-05 · Minor · The Unit 3 Key Idea no longer says when to stop**
- **Who:** the student with a gap (skipped or forgot Unit 2), reading the Key Idea while stuck on "Is 97 prime?".
- **Where:** the Unit 3 Key Idea (above every Practice tab).
- **Evidence:** `PrimeComposite.tsx:534`: "To check a number, try 1, 2, 3 and so on, as for factor pairs. Find the other number each time. A factor besides 1 and the number means composite. When 1 × the number is the only pair, it is prime." "And so on" has no end, and the Tests' stop question needs one.
- **Fix:** add one sentence: "You can stop when the other number is less than the number you tried." These are the board's words ("You can stop. The other number is less than the number you tried.").
- **Layer:** 3.

**C6-06 · Minor · "Try one like it" after help on a prime stop question can give a different kind**
- **Who:** the guesser who missed the stop question twice and opened Show me.
- **Where:** Unit 3 → Practice → Prime or composite?. After Show me on the "Why?" step:
  - 73 (stop question) → "Try one like it" gave the **board** for 33.
  - 41 (stop question) → it gave **"Is 22 prime or composite?"** (a composite, with no stop question).
- **Evidence:** walk log (`walk_u3yn`, `walk_u3yes`). `pcProblem` (`PrimeComposite.tsx:340`) flips a coin for the board or the Yes/No form, and then for prime or composite. `makeUnlike` (shared `retryDebt.ts:67`) only redraws from the same maker. So the retry gives the stop question about 1 time in 4.
- **Fix:** give the Yes/No prime stop draws a maker of their own. For example, split "Prime or composite?" into a board kind and a Yes/No kind under one tab, the way Unit 2's `stopProblem` sits inside `allFoundProblem`. Or let `pcProblem` take a `like` argument that the retry passes. Then the retry practises the step that needed help.
- **Layer:** 4.

**C6-07 · Polish · Small primes are always "No"**
- **Where:** Unit 3 Practice prime Yes/No. 11, 13, 17 and 19 have no Yes version, so a prime under 20 always gets "No" on "Does Ben need to try t?". 13 → try 4 is 5.7% of the prime Yes/No draws (above the ~5% one-problem guide).
- **Fix:** draw the stop questions from primes over 20, or lower the weight of 11–19.
- **Layer:** 7.

### Tests

**C6-02 · Minor · "Find the other number for 9." on the Tests never says why 9**
- **Who:** the first-timer. A cold reading of "Is 67 prime? Yes → Find the other number for 9. 67 ÷ 9 = ☐ R ☐" gives no reason for 9 (cold-student check 5). On a prime, "the other number" is board language for the number of groups.
- **Where:**
  - Unit 3 Test, `pcQ` (3 slots) and `benQ` (2 slots) on a prime: about 2–3 a sitting.
  - Module Test `pcQ` / `benQ`: about 1 a sitting.
- **Evidence:** `PrimeCompositeTest.tsx:65–68` (`lastLine`: `divStep(n, s, "Find the other number for ${s}.")`). The Practice step has a lead ("Ben is checking 73. He tried 1 to 8. Find the other number for 9."). The Test does not, so the Test form differs from the Practice form (checklist: moved Test questions match their Practice).
- **Fix:** pass the same lead: "Ben is checking 67. He tried 1 to 8. Find the other number for 9. 67 ÷ 9 = ☐ R ☐". For `benQ` it reads naturally after "Ben says 67 is prime." For `pcQ`, "To check 67, try 1 to 8, then 9." also works. It is a fair division either way, so this is Minor.
- **Layer:** 3.

### Shared look (all labs, seen here)

**C6-08 · Polish · Show me on a sentence choice: "The answer is The other number would be less than 9. Ben already has every pair.."**
- **Where:** Unit 3 Practice "Why?" Show me (heard in the voice log). Shared `StepProblem.tsx:775` prints "The answer is {chip}." around a choice that is already a full sentence: a capital letter in mid-sentence and two periods.
- **Fix (lab side):** give the "Why?" steps a short `answerLabel` (e.g. "less than 9: already has every pair") and no end period. Or the shared engine could leave out "The answer is" when the chip ends in a period (check other labs first).
- **Layer:** 2.

---

## 5. Persona walkthrough highlights

- **The careful first-timer, 41 (Unit 3 Practice):**
  - Types 41 ÷ 5 = 8 R 1 correctly.
  - Reads "Does Ben need to try 5?" and taps **No**, because 5 has already been tried and 5 is not a factor.
  - Hears "8 is bigger than 5. A pair with 5 would be new, so Ben must try 5." That reasoning is about *before* the try. The student is told a sensible answer is wrong (C6-01).
  - In Unit 2, the same student taps No for 72 → 5 for the same reason (`u2-stop-72-try5-wrongtap-820.png`).
- **The procedure-follower:**
  - Learns "bigger → Yes, less → No" from the hints ("Is it bigger than 5, or one Ben already tried?") and passes every stop question without the idea of stopping.
  - On the Test, where "Does Ben need to try 8?" has no typed step, they must find 53 ÷ 8 on their own first. That is fine, but they practised it in a different order.
- **The student with a gap, board for 89:**
  - Misses Try 1 twice (✗, then 88). Each miss gets a clear line ("Find 89 ÷ 1. Is anything left over?"; "1 × 88 = 88. That is less than 89. How many groups of 1 make 89?").
  - Taps ✋ right after Try 1 and gets "You found them all!", then picks composite → "89 has just one factor pair: 1 × 89. That means prime." → prime. The end is "Solved, with help." with Try one like it (`u3-board-89-*`). This works as Mr. Lee intended.
  - On 63, ✋ after Try 1 gives "Not yet. 1 × 63 is one pair. A bigger number could still be a factor.", and the board ends itself at "3 is a factor: 3 × 21 = 63." (`u3-board-63-*`).

## 6. What's working well

- The prime board from Try 1 is calm and consistent with Unit 2. Every wrong line I tried had its own message, and ✋ after Try 1 rewards knowing a prime, exactly as Mr. Lee asked.
- The Watch (51, then 37) now teaches the board's method. Each line is said once, and the know-it frame is the last thing the student sees.
- The reasons are honest now: reason 3 is false in every version, so no Test marks a true statement wrong.
- The typed-division slips have their own lines ("6 × 5 = 30. That is more than 29.", "Switch them. The remainder goes after R.").
- Test spreads are healthy. The prime stop Yes/No is about 50% Yes. Typed follow-up answers top out at 11% (Unit 3 Test) and 14% (Module Test).

## 7. Rule gaps (proposals; source: MG8 Factors round 6; grade scope 3–5, maybe all grades: ask Mr. Lee)

1. **A typed step never does what the next Yes/No asks about.** Proposed for `math-lab-builder.md` (checklist, "Follow-ups are not copies"): "A typed step placed before a Yes/No must not already do the action the Yes/No asks about ('n ÷ t = ☐' then 'Does she need to try t?'). Ask the decision the typed work supports ('Can she stop now?'), or put the typed step after the decision as a check."
2. **A Test follow-up says where its number comes from.** "When a Test follow-up names a number that comes from a method (the stop line, the next try), its prompt says where it comes from, in the same words as the Practice step ('He tried 1 to 8. Find the other number for 9.')."
3. **Wrap-ups state what the problem showed.** "A wrap-up never says a single step 'shows' the result ('Ben needs to try 5 to show it'); it states the result and the reason the whole check gives."

## 8. What I could not check

- Real iPad voice (read-aloud was logged through a speech stub).
- A full Unit 3 Test and Module Test sitting in the browser this round. Both were brute-forced in Node (5,000 sittings), and the fixer walked the Unit 3 Test in round 5.
- Unit 3 Check Q2 in the browser this round. My script lost its place on Q1. It is judged from the code (`PrimeComposite.tsx:205–240`) and the round 5 fixer's walk.
- Real students.
