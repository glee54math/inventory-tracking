# MG8 Factors, Multiples & Patterns: round 7 curriculum review

- **Lab:** MG8 Factors, Multiples & Patterns (4.OA.4, 4.OA.5)
- **Round:** 7 (re-review of the round 6 fixes: `round-6-merged.md` + `round-6-fixes.md`). Last round of this sitting.
- **Date:** 2026-12-17
- **Grade band assessed:** 4th grade (text-led reasoning expected). Students work alone on an iPad, read-aloud on, iPad keyboard.
- **Settled, not re-judged:**
  - the stop redesign (`stop-redesign-2026-12-17.md`);
  - C5-07: a prime may be called with ✋ right after Try 1 (Mr. Lee);
  - option B of C6-01: "Does Maya / Ben need to try t?" first, then "Why?", then "Check it: n ÷ t = ☐ R ☐".
- **Assumed:** the uncommitted working tree is what students get (the dev server serves it). Units 1 and 4 were not changed in round 6, so they were not re-walked.
- **Evidence:**
  - Headless Edge (port 9341, own profile) at 820×1180, right AND wrong answers on every step walked, voice logged through a speech stub.
  - Screenshots: `screenshots/round-7/`.
  - Brute force in Node through Vite:
    - 40,000 Unit 3 "Prime or composite?" draws (9,981 stop questions);
    - 30,000 Unit 2 "Did Maya find them all?" draws;
    - 5,000 sittings each of the Unit 2 Test, the Unit 3 Test and the Module Test.
- **Note on Mr. Lee's message of today** (asked of the lead, not this review): he asked whether "never mark a true statement wrong" is still needed, and wants the "Prime or composite" board directions reworded to reward spotting a prime. Where that rule still shapes this lab, and what changes if he relaxes it, is in **C7-01** and **C7-05**.

---

## 0. Status of last round's fixes

| ID (merged row) | Status | Evidence |
|---|---|---|
| E6-01 + E6-02 + C6-01: the stop question (section points 1–6) | **Fixed, but caused a new problem** | **Point 1 (order): Fixed.** Yes/No → Why? → "Check it" in Practice (both units) and both Checks; Tests keep Yes/No + Why (`u3-stop-*`, `u3-check-q2-*`, `u2-check-q3-*`, `modtest-820-q16/17`).<br>**Point 2 (true Yes only): Fixed, but caused a new problem.** Every version passes (17 Yes, 18 No in Unit 3; 8 in Unit 2). But in Unit 3 "Yes" now means exactly "t is a factor", and t alone gives the answer 88% of the time. See **C7-01** and **C7-02**.<br>**Point 3 (leads): Fixed.** "Ben is checking if 53 is prime. He tried 1 to 7. So far, the only pair is 1 × 53."<br>**Point 4 (Test spread): Fixed.** Yes is 49.7% on the Unit 3 Test, 51.7% on the Unit 2 Test and 51.7% on the Module Test.<br>**Point 5 (wrap-ups): Fixed.** Seen: "6 is less than 8. Ben can stop. 1 × 53 is the only pair, so 53 is prime." and "75 ÷ 3 = 25. 3 × 25 is a new pair, so 75 is composite."<br>**Point 6 (retry): Fixed in the session.** 9,981 of 9,981 like-makers give a stop question. In the browser, 53 → 41 and 75 → 17. After a page reload it can give any kind (**C7-06**). |
| C6-02 + E6-08 (Test "why 8") | Fixed | 0 "Find the other number for t" follow-ups without a "tried" lead in 15,000 sittings. |
| C6-03 + E6-07 (Unit 2 Check 5 → 7) | Fixed | Browser: "Maya tried 1 to 6. Does Maya need to try 7?" (`u2-check-q3-need7-wrongtap.png`). |
| C6-04 + E6-10 (wrap-ups) | Fixed | As point 5. |
| C6-05 (Key Idea stop) | Fixed | The Key Idea now reads "… You can stop when the other number is less than the number you tried. …" |
| C6-06 (retry kind) | Fixed (edge left, C7-06) | As point 6. |
| E6-03 ("the blank") | Fixed | `PrimeComposite.tsx:327–328`. |
| E6-04 (prime ending) | Fixed | Browser, 13: "13 ÷ 4 = 3 R 1. 3 was already tried. You can stop. You found no factor besides 1." (`u3-board-13-stopend.png`). |
| E6-05 (board story / step) | Fixed | Browser: "Is 79 prime? Try 1, 2, 3 and so on, one line at a time." / "… Is 1 × 79 the only pair? Then tap the hand button: I found them all." |
| E6-06 (know-it tip) | Fixed | `fmScenes.tsx:585, 589`. |
| E5-11 rest (plan) | Fixed | `plan.md:17, 39` now mark the 🛑 lines "Superseded by the stop redesign". |
| E6-09, E6-11, E6-14 | Fixed | E6-11 was seen on the Module Test board ("On a check ✓ line, type the other number."). E6-14 is in the Key Idea ("the same way as for factor pairs"). |
| E6-12 (vocabulary) | Fixed (vocabulary.md) | `grade-4.md` is left for Stage 6, as the merged list says. |

**Totals: 13 Fix rows (the fixer counts 14).**
- 12 Fixed.
- 1 Fixed but caused a new problem (the stop-question section, point 2 → C7-01, C7-02).
- 0 Not fixed. 0 Made worse.

Skips stay Skip (C6-07, C6-08, E6-13). C6-08 is still heard: "The answer is The other number for 8 is less than 8. Ben already has every pair.."

---

## 1. Verdict

**Ready for students after one small wording fix (C7-01, first part). The rest are choices for Mr. Lee or small items.**

The stop question finally reads in a sensible order. No true answer is marked wrong. The leads say what was tried. The boards, the Checks and the Tests all use the board's method from Try 1.

The one real learning problem is new, from the "Yes only when it is true for every reader" rule. In Unit 3, every "Yes" has t as a factor, and every "No" does not. The lines that go with Yes teach the wrong reason: "A new pair means Ben must try 3", and on a wrong tap "Is 3 a factor?". A student can learn "you try a number because it is a factor", which is backwards. The board makes you try every number up to the stop, factor or not. A guesser can also answer from t alone 88% of the time.

## 2. Top 5 changes

1. **C7-01 (Major), first part, a lead call:** make the Yes lines say the stop idea, not the factor idea. Explain: "Yes! 25 is bigger than 3, so Ben is not done. He needs to try 3." Wrong tap: "Find 75 ÷ 3. Is the other number bigger than 3?" (drop "Is 3 a factor?").
2. **C7-01, second part (needs Mr. Lee):** decide whether Unit 3 may have "Yes" versions where t is not a factor (35 → try 3, 91 → try 5). With the reason "Ben is not done yet", that removes the factor shortcut. It depends on his answer to his own question about "never mark a true statement wrong".
3. **C7-03 (Minor):** in both Checks, the show-its for "Is 29 prime?", "Do we need to try 6?" and "Why?" print "29 ÷ 6 = 4 R 5", the answer of the "Check it" box two steps later. The same happens in Unit 2 with "40 ÷ 7 = 5 R 5". Give the reason without the quotient: "6 × 6 = 36, more than 29. So the other number for 6 is less than 6."
4. **C7-02 (Minor):** Unit 2's 8 stop versions can be guessed from t: "even t → Yes" is right 87%, up from 75% before round 6. Swap two versions (a verified set is given below).
5. **C7-05 (Minor, needs Mr. Lee):** the Practice prime board and the prime follow-ups don't yet reward spotting a prime the way his message asks. This is the wording he already asked the lead for.

## 3. Scorecard

| Unit | 1 Standards | 2 Audience | 3 Arc | 4 Unstuck | 5 Pictures | 6 Math / meaning | 7 Mastery | 8 Device |
|---|---|---|---|---|---|---|---|---|
| 1 Multiples | not re-walked (unchanged) | | | | | | | |
| 2 Factor Pairs | Strong | Strong | Strong | Strong | Strong | Strong | OK: t-parity guess 87% (C7-02) | Strong |
| 3 Prime or Composite | Strong | Strong | Strong (Key Idea has the stop again) | OK: generic "Is n prime?" miss line (C7-04) | Strong | **Weak**: Yes lines teach "try it because it is a factor" (C7-01) | **Weak**: Yes ⇔ t is a factor (100%); t alone 88% | Strong (no clipping at 820×1180) |
| 4 Patterns | not re-walked (unchanged) | | | | | | | |
| Unit 2 / Unit 3 Checks | Strong | Strong | OK: a miss shows the later typed answer (C7-03) | Strong (Look here plays 37 / 72) | Strong | Strong | OK | Strong |
| Unit 2 Test | Strong | Strong | Strong | n/a | n/a | Strong | OK: stop slot 84% guessable from t | Strong |
| Unit 3 Test | Strong | Strong | Strong | n/a | n/a | Strong | OK: stop slot 88% guessable from t; 0 repeats | not walked in the browser (brute force only) |
| Module Test | Strong | Strong | Strong | n/a | n/a | Strong | OK: stop slots 78% guessable; 0 repeats | Strong (stop question at 820×1180, `modtest-820-q16/17`) |

---

## 4. All findings

### Unit 3: Prime or Composite (the stop question, Practice + Unit 3 Test + Module Test)

**C7-01 · Major · In Unit 3, "Does Ben need to try t?" is Yes exactly when t is a factor, and the Yes lines teach that as the reason**
- **Who it hurts:**
  - **The procedure-follower:** learns "Yes when t is a factor", then "you try a number because it is a factor". The board says the opposite: you try every number up to the stop.
  - **The guesser:** answers from t alone.
- **Where (click path):**
  - Unit 3 → Practice → Prime or composite? (1 draw in 4).
  - Unit 3 Test, 1 slot.
  - Module Test, the Unit 3 stop slot.
- **Evidence:**
  - **Versions** (`listBoard.tsx:883`, `primeStopVersions`):
    - Yes = an odd composite at its first factor: 33@3 … 99@3, 35/55/65/85/95@5, 77@7, 91@7.
    - No = a prime at its stop line: t = 4 to 10.
    - So **"t is a factor of n → Yes" is right in 100% of draws** (brute force, 9,981 stop draws).
  - **Answer from t alone, never dividing:**

    | t | Yes | No |
    |---|---|---|
    | 3 | 100% | 0% |
    | 4 | 0% | 100% |
    | 5 | 72% | 28% |
    | 6 | 0% | 100% |
    | 7 | 42% | 58% |
    | 8, 9, 10 | 0% | 100% |

    The best t-only rule ("t is 3 or 5 → Yes") is right **88.2%** in Practice, **88.4%** on the Unit 3 Test slot and **78.4%** over the Module Test's two stop slots. The "Why?" adds no second check, because its right reason is always "bigger … new pair" for Yes and "less … every pair" for No (by design, `stopReasons`). So a guesser passes both parts at the same rate.
  - **The lines a student hears on a Yes version** (browser, 75 → try 3, `u3-stop-Y-75at3-*.png`):
    - wrong tap: "Find 75 ÷ 3. **Is 3 a factor?** Is the other number bigger than 3?"
    - Why? right: "Yes! **A new pair means Ben must try 3.**"
    - Show me: the same line.
    - (`fmKit.tsx:479–481` explain, `:482` why; `:497` whyStep explain.)

    "Must try 3 because it makes a new pair" gets the logic backwards. Ben can't know there is a pair until he tries 3. He must try 3 because 75 ÷ 3 is still bigger than 3 (he has not reached the stop). A student who takes in this line will think Ben could skip 4 for 91 "because it is not a factor".
  - Cause: round 6 point 2 ("Yes only where t really makes a new pair", so the answer is true for a student who already knows the number is prime). In Unit 3 the only Yes that rule allows is "t is the first factor".
- **Fix:**
  - **Part 1, a lead call (small, recommended now).** Make the Yes lines carry the stop idea:
    - Yes explain (`fmKit.tsx:484`): "Yes! {q} is bigger than {t}, so {who} is not done. {who} needs to try {t}." This prints the quotient. Use it only after the typed check, or say "The other number for {t} is bigger than {t}, so {who} is not done."
    - Yes wrong-tap `why` (`fmKit.tsx:485`): "Find {n} ÷ {t}. Is the other number bigger than {t}?" Drop "Is {t} a factor?".
    - Why? explain for Yes (`fmKit.tsx:499`): "Yes! The other number is bigger than {t}. {who} is not done yet."
    - Keep the reason chip "… It makes a new pair." It is true in every Yes version.
  - **Part 2, needs Mr. Lee's decision** (it hangs on his question about "never mark a true statement wrong"):
    - **Option A (recommended if he relaxes the rule for this question):**
      - Add Yes versions where t is not a factor but the stop isn't reached: 35@3, 55@3, 65@3, 85@3, 95@3, 77@3, 77@5, 91@3, 91@5. Odd t only, so "an odd number can't have an even factor" never makes Yes false.
      - The right Yes reason becomes the board's own words: "The other number for 3 is bigger than 3. Ben is not done yet." That is true for every Yes, factor or not.
      - This breaks the factor shortcut (Yes with t a factor drops to about 60%) and the "t = 3 → Yes" shortcut.
      - Cost: a student who already knows 35 = 5 × 7 might answer "No, he can skip 3". That is the true-statement worry again, on composites only. Primes keep only No, so spotting a prime is never marked wrong (C5-07 stays intact).
    - **Option B (keep the rule):**
      - Only balance t on the Tests: draw the Unit 3 stop slot from t = 5 and 7 only, half Yes and half No (Yes 35, 55, 65, 85, 95@5, 77, 91@7; No 17, 19@5, 41, 43, 47@7). That brings t alone to 50%.
      - What is left to tell them apart is "5 × 5 = 25 is more than 19" and "ends in 5". That is real math.
      - Practice keeps all 35 versions; it has the typed check.
      - The factor shortcut stays at 100%. It can't be removed under the rule.
    - **Option C:** accept, with Part 1 only.
  - Either way, re-run the Yes/No spread, the t-only guess and the reasons script (every wrong reason false).
- **Layer:** 6 (meaning), 7 (mastery).

**C7-04 · Minor · Practice "Is n prime?": a wrong tap says only "Not that one. Look again."**
- **Who:** the student with a gap, who taps No on 61 or Yes on 26.
- **Where:** Unit 3 → Practice → Prime or composite? → the "Is n prime or composite?" draws (1 in 4), step 1.
- **Evidence:**
  - Browser, 61: "Not that one. Look again.", then the hint "Try 1, 2, 3 and so on. Find the other number each time. A factor besides 1 and 61 means composite." The list for 61 plays up to the decision, without the Try 8 line (`u3-isprime-61-wrongtap.png`). 26 gives the same.
  - `PrimeComposite.tsx:400` (`yesNo(...)` with no `why`). Own-test rule 1: a generic miss line where a common mistake could get its own line.
- **Fix:** `withWhy` with one line per side, naming the mistake and not the factor:
  - prime tapped No: "A composite needs a factor besides 1 and 61. Did you find one? Watch the list."
  - composite tapped Yes: "A prime has just one factor pair. Try 2, 3 and so on. Is one of them a factor of 26?"
- **Layer:** 4.

**C7-05 · Minor · Needs Mr. Lee (his message of today): the prime board and the prime follow-ups don't yet reward spotting a prime**
- **Who:** the student who knows 79 is prime.
- **Where and evidence:**
  1. Practice prime board directions:
     - story: "Is 79 prime? Try 1, 2, 3 and so on, one line at a time."
     - step: "… Is 1 × 79 the only pair? Then tap the hand button: I found them all."
     - Nothing on the board says "If you are sure it is prime, you can tap I found them all after Try 1". Only the Explore Watch tip says it (`fmScenes.tsx:585`).
     - The board does reward it: ✋ after Try 1 on 79 → "You found them all!" → prime (`u3-board-79-hand-try1.png`). On 58 it says "Not yet. 1 × 58 is one pair. A bigger number could still be a factor." (`u3-board-58-hand-try1.png`). So only the words lag.
     - Mr. Lee asked today for the board to be set up like Factor Pairs: start with 1 and n, and the student may stop as soon as they think it is prime.
  2. Every prime "Yes" on the Unit 3 Test (`pcQ` ×3, `benQ` ×2) and in Practice is followed by "You tried 1 to 7. Find the other number for 8. 53 ÷ 8 = ☐ R ☐", the line where the pairs "flip over". Mr. Lee wrote: "I don't like that the student is forced to go up to the number that 'flips over'." Here it is one division, not a forced walk. But it says "You tried 1 to 7" to a student who may have spotted the prime at once.
- **Fix (his choice):**
  - (a) Reword the board step, e.g. "Start with Try 1: 1 × 79. If you are sure 79 is prime, tap I found them all. If not, keep going: Try 2, 3 and so on." The English checker words it.
  - (b) For the follow-up: keep it (it checks the stop method), or ask a try before the stop with no "You tried …" claim ("Check one try: 53 ÷ 6 = ☐ R ☐").
- **Layer:** 2, 3.

**C7-06 · Polish · After a page reload, "Try one like it" owed on a stop question can draw any "Prime or composite?" kind**
- **Where:** `MG8_FactorsMultiplesAndPatternsLab.tsx:218–224`. The carried debt uses `debtItem` (the tab's maker). `likeMakerOf` only works on the problem still in memory. The fixer noted the same.
- **Fix:** store a `like: "stop"` flag in the debt (or in the bucket name) and use `pcStopProblem` when it is carried.
- **Layer:** 4.

### Unit 2: Factor Pairs

**C7-02 · Minor · Unit 2's 8 stop versions can be guessed from t ("even t → Yes" 87%, up from 75%)**
- **Who:** the guesser, on Unit 2 → Practice → Did Maya find them all? (1 in 3), the Unit 2 Test and the Module Test.
- **Evidence:**
  - Versions: Yes 36@4, 60@6, 48@4, 72@6 (all even t); No 24@5, 30@6, 48@7, 72@9.
  - Brute force: best t-only rule 87.4% in Practice and 83.7% on the Unit 2 Test slot.
  - Round 6's 72@5 → 72@6 change made it worse (it was 75%).
  - Mr. Lee approved 4–6 versions (v2 Q4), so the small pool stays.
- **Fix:** keep 8 versions, half Yes and half No, and swap so t-parity is 50%:
  - Yes 36@4, 60@6, **45@5**, **63@7**.
  - No 24@5, 48@7, 30@6, **60@8**.
  - All 8 pass `isFairVersion` (checked). 45, 63 and 60 are not Watch/Check numbers.
  - Result: t-only 62.5%, parity 50%, and 60 appears on both sides.
- **Layer:** 7.

### Both Checks (Unit 2 Q3, Unit 3 Q2)

**C7-03 · Minor · A miss before the stop question shows the "Check it" box's answer two steps early**
- **Who:** any student who misses once in the Check. The typed check becomes a copy, and the decision it was meant to confirm is already told.
- **Where and evidence (browser, 820×1180):**
  - Unit 3 Check Q2, first step "Is 29 prime?", wrong tap No. The show-it says "Watch: 1 × 29 = 29. 2, 3, 4 and 5 are not factors. **29 ÷ 6 = 4 R 5**, and 4 was already tried. 29 is prime." (`PrimeComposite.tsx:183`, `u3-check-q2-is29-wrongtap.png`). This is before "29 ÷ 3", "Do we need to try 6?", "Why?" and "Check it: 29 ÷ 6 = ☐ R ☐" (answer 4 R 5).
  - The same Check, "Do we need to try 6?", wrong tap Yes: "Watch: 29 ÷ 6 = 4 R 5. 4 is less than 6. We already tried 4." The picture shows the Try 6 line "29 ÷ 6 = 4 R 5" (`u3-check-q2-need6-wrongtap.png`). The "Why?" show-it says it again (`PrimeComposite.tsx:209, 220`).
  - Unit 2 Check Q3, "Did Maya find every pair?", wrong tap No: "… **40 ÷ 7 = 5 R 5**, and 5 was already tried. Maya has every pair." (`FactorPairs.tsx:207`, `u2-check-q3-first-wrongtap.png`). Then "Does Maya need to try 7?", wrong tap Yes: "Watch: 40 ÷ 7 = 5 R 5 …", and the picture shows Try 7 (`u2-check-q3-need7-wrongtap.png`).
  - Checklist: "Replays and explains never show a later answer". The fixer noted this and judged it fine by the two-button rule. The rule asks for the show-it to end a frame earlier or move the Yes/No; under option B the Yes/No can't move.
- **Fix:**
  - First Yes/No show-its, without the stop line:
    - "Watch: 1 × 29 = 29. 2, 3, 4 and 5 are not factors. We can stop at 6. 29 is prime."
    - "Watch: 3 and 6 are not factors. Maya has every pair."
  - Stop and Why show-its give the reason by size, with no quotient: "Watch: 6 × 6 = 36. That is more than 29. So the other number for 6 is less than 6. We already tried it."
  - Their picture plays the Try 6 line only as far as "29 ÷ 6 = ? R ?", or stops on Try 5 with a "?" Try 6 line.
  - Practice is fine as it is: a wrong tap there already costs the star, and the self-learning rule allows strong help.
- **Layer:** 3, 7.

---

## 5. Persona walkthrough highlights

- **The procedure-follower, Unit 3 Practice stop questions** (`u3-stop-Y-75at3-*`, `u3-stop-N-53at8-*`):
  - On 75 → try 3 they tap No. They hear "Is 3 a factor?", tap Yes, and hear "A new pair means Ben must try 3."
  - On 53 → try 8 they tap Yes and hear "Is the other number one Ben already tried?". Then "Why?" → "less than 8".
  - After a few, their rule is "factor → Yes, not a factor → No" (100% right in Unit 3). It also works on the Test, where there is no typed check (C7-01). The typed check ("8 × 7 = 56. That is more than 53." → 6 R 5) is good work, but it comes after the decision.
- **The guesser, the Unit 3 Test stop slot:** "He tried 1 and 2. Does Ben need to try 3?" → Yes, "bigger … new pair". "He tried 1 to 9. Does he need to try 10?" → No, "less … every pair". That is 88% right with no division.
- **The first-timer, Unit 3 Check Q2:**
  - Taps No on "Is 29 prime?" and hears "29 ÷ 6 = 4 R 5, and 4 was already tried".
  - Three steps later, types 4 R 5 into "Check it" from memory (C7-03).
  - The miss lines in between are good: "Find 29 ÷ 6. Is the other number bigger than 6?"; "6 × 4 = 24. Count on from 24 to 29."
- **The student who spots a prime, the board for 79:** taps ✋ after Try 1 → "You found them all!" → taps composite → "79 has just one factor pair: 1 × 79. That means prime." → prime. This works as Mr. Lee wants. Only the directions don't invite it (C7-05).

## 6. What's working well

- The stop question's order reads naturally. The decision comes first, and every wrong pick has its own line ("Find 53 ÷ 8. Is the other number 8?"; "Ben can stop once the other number is less than the number tried.").
- No version anywhere marks a true answer wrong. Every right reason is true and every wrong reason is false (checked on all 43 versions).
- The leads ("He tried 1 to 7.") and wrap-ups ("6 is less than 8. Ben can stop. 1 × 53 is the only pair, so 53 is prime.") now say what the whole check shows.
- "Try one like it" after a stop question gives another stop question (100% in a session).
- The Key Idea has the stop rule again, in the board's words.
- Tests: 0 repeated questions in 15,000 sittings; stop slots near 50% Yes; follow-up answers spread (top 11.6% on the Unit 3 Test).
- The prime board end line is clear: "13 ÷ 4 = 3 R 1. 3 was already tried. You can stop. You found no factor besides 1."

## 7. Rule gaps (proposals; source: MG8 Factors round 7; scope: all grades with Yes/No claims; ask Mr. Lee)

1. **One-fact shortcuts on built Yes/No versions.** Proposed for the checklist ("Shortcuts on claims are measured"): "When Yes/No versions are picked by a rule ('Yes only where it is true for every reader'), brute-force the single facts a guesser could use: the asked number alone, its parity, 'is it a factor', 'is it the first try'. Keep each at 40–60%, or tell the user which one can't be balanced. The Yes and No lines never state that fact as the reason ('A new pair means Ben must try 3')."
2. **A decision before its typed check.** "When a Yes/No comes before the typed step that checks it, the Yes/No's show-it, wrong-tap line and picture give the reason without the typed answer (a size comparison such as '6 × 6 = 36 is more than 29'), and so do the show-its of earlier steps."

## 8. What I could not check

- Real iPad voice. In the Checks, the stub heard each show-it line twice. The dev build runs React StrictMode (`main.tsx:11`), so this is probably dev-only. Worth one listen on an iPad.
- A full Unit 3 Test or Module Test sitting answered in the browser. Both were brute-forced, and the Module Test's stop question was seen at 820×1180. Other screen sizes were not measured this round; only stop-question text changed.
- "Try one like it" after a page reload (C7-06 is from the code).
- Real students.
