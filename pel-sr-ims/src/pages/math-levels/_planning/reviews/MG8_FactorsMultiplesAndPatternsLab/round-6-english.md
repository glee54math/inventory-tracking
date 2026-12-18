# MG8 Factors, Multiples & Patterns: English review, round 6

- **Lab:** MG8 Factors, Multiples & Patterns (4.OA.4, 4.OA.5)
- **Round:** 6 (re-review of `round-5-merged.md` + `round-5-fixes.md`). Focus: the rewritten Unit 3 (Watch, Key Idea, Look here, Check Q2, the Practice stop questions, Unit 3 Test and Module Test "Does Ben need to try t?", the new board directions) and the new Unit 2 Check Maya question. Then a skim of the rest.
- **Date:** 2026-12-17
- **Grade assessed:** 4th (`grade-4.md`). Read-alone text checked against 3rd (`grade-3.md`). Read-aloud is on.
- **Settled, not re-opened:** `stop-redesign-2026-12-17.md` (the ✋ button, "Leave extra boxes blank.", a prime may be called any time after Try 1, the Unit 2 Test question "Does Maya need to try 5?" with its 4 reasons).
- **How I checked:**
  - The script (`english-check.cjs --grade 4`): 0% of task sentences over 18 words; every long or passive flag is in `*Old.tsx`.
  - Real sentences from an esbuild run of `stopSteps` (all 8 Unit 2 versions; Unit 3 Yes and No versions at the smallest and largest numbers), `benStopPrompt` + `stopReasons` (every Unit 3 Test version: 57 Yes, 18 No), `listFrames` (37 with the tip, 51, 29, 11, 97, 72, 49, 91) and `speakableText` on the new directions.
  - Headless Edge (port 9342) on the dev server at 1180 × 820. Screenshots are in `screenshots/round-6/`:
    - `e6-u3-watch-37-tip`
    - `e6-u3-primeboard-53-start`
    - `e6-u3-primeboard-53-hand-after-try1`
    - `e6-u3-pc-yes-version-tap-no`

## 0. Status of last round's English items

| ID | Status | Note |
|---|---|---|
| E5-01 (wrong reason that is true) | **Fixed** | "The other number would be {t} too." is false in all 8 Unit 2 versions and in every Unit 3 version (q ≠ t). Unit 3's *prime* Yes versions bring a new true-statement problem: **E6-01**. |
| E5-02 (last line said twice) | **Fixed** | 72: "Try 9. 9 × 8 = 72. 9 × 8 is 8 × 9 turned around. 8 was already tried. We have every pair." Each sentence is said once. |
| E5-03 (prime board directions) | **Fixed** | Small follow-up in **E6-05** (Mr. Lee asked for these directions to be reworded). |
| E5-04 (Test tip) | **Fixed** | `listBoard.tsx:698`: on a Test the tip shows from the start. |
| E5-05 (two starts in Unit 3) | **Fixed, but caused a new problem** | Every Unit 3 list, hint and Key Idea now starts at Try 1. The new stop questions that replaced "Which number do you stop at?" cause **E6-01** and **E6-02**. |
| E5-06 ("tap I found them all") | **Fixed** | Every direction says "tap the hand button: I found them all". The voice is clean. |
| E5-07 (first board directions) | **Fixed** | |
| E5-08 ("☐ factor pair" at 1) | **Fixed** | |
| E5-09 (going down / up) | **Fixed** | |
| E5-10 (Maya story) | **Fixed** | "Maya is listing the factor pairs of 24. She tried 1 to 4. Her pairs so far: …". The Unit 2 Check Q3 has a related gap: **E6-07**. |
| E5-11 (vocabulary list) | **Fixed** | New rows 102–108 are good. Old rows remain (**E6-12**, Polish). |
| E5-12 – E5-17 (Polish) | **Fixed** | "a bigger number", "8 is less than 9. You already tried 8.", "We found no factor besides 1.", Try 1 "Not yet" without "Keep going", "Each ten makes 5 pairs.", "the pattern odd, even, odd, even". |

Totals: 16 Fixed, 1 Fixed but caused a new problem (E5-05), 0 Not fixed.

## 1. Verdict

**Not ready to sign off: 1 Blocker, 1 Major.** The rewritten Unit 3 reads well line by line. The Watch, Key Idea, Look here, board directions and hints are short and use one start (Try 1). The problem is the new stop question's logic in two places:

- **E6-01 (Blocker):** in the Unit 3 "Yes" versions for a prime, the right answer is false for a student who follows the Watch's own tip. "Does Ben need to try 4?" for 31 is marked Yes, but the Watch just taught "Do you already know 31 is prime? Then you can stop after Try 1". On the Unit 3 Test and the Module Test, a student who knows the math can lose the question for it.
- **E6-02 (Major):** in Practice and both Checks, the student first types "67 ÷ 4 = 16 R 3", and the next question asks "Does Ben need to try 4?". He just did, and the wrong-tap line ("A pair with 4 would be new") is false once the remainder is on screen.

**On "never mark a true statement wrong":** this rule is still current. It is why the stop redesign happened (10 × 6 = 60 was marked wrong), and why E5-01 was fixed. E6-01 is the same rule, applied to the new Unit 3 question.

## 2. Scorecard

The Length column gives the share of sentences over 18 words (script, current files only): 0% task, 3% after-answer, 11% screen. Every long screen string is in `*Old.tsx`; the current files have none.

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Shell / home | Strong | Strong | Strong | n/a | Strong | Strong |
| Unit 1 Multiples | Strong | Strong | Strong | OK | Strong | OK |
| Unit 2 Factor Pairs | Strong | Strong | Strong | Weak (E6-02, E6-07) | Strong | OK |
| Unit 2 Test | Strong | Strong | Strong | OK (E6-01 note on 72@5) | Strong | OK (E6-11) |
| Unit 3 Prime or Composite | Strong | OK (E6-03) | OK (E6-03) | Weak (E6-01, E6-02) | Strong | OK (E6-05, E6-06) |
| Unit 3 Test | Strong | Strong | Strong | Weak (E6-01) | Strong | OK (E6-08) |
| Unit 4 Patterns | Strong | Strong | Strong | Strong | Strong | OK |
| Module Test | Strong | Strong | Strong | Weak (E6-01) | Strong | OK |

## 3. Findings

### Unit 3: Prime or Composite (with its Test and the Module Test)

**E6-01 · Blocker · Unit 3 "Yes" versions for a prime mark a true answer wrong**
- **Where:**
  - `listBoard.tsx:874–889` (`primeStopVersions`: for a prime, Yes = any try 4 ≤ t < the stop).
  - `PrimeCompositeTest.tsx:84–105` (`primeStopQ`): Unit 3 Test slot 5, and Module Test slot 15 (`ModuleTest.tsx`).
  - The Practice "Prime or composite?" Yes/No chain (`PrimeComposite.tsx:359–373`), about 48% Yes.
- **Click path:** Unit 3 → Test (or Module Test), the question "Ben is checking if … is prime". It is a prime Yes version in about 3 sittings in 8 (50% Yes × about 75% of Yes versions are primes).
- **Text (real, from the generator):** "Ben is checking if 31 is prime. He tried 1, 2 and 3. So far, the only pair is 1 × 31. Does Ben need to try 4?" The answer is **Yes**. Its Why choices:
  - right: "The other number would be bigger than 4. There could be a new pair."
  - wrong: "The other number would be less than 4. Ben already has every pair."
- **What goes wrong:**
  1. The Watch's last frame (`fmScenes.tsx`, `knowTip`) and the board both teach: "Do you already know 37 is prime? Then you can stop after Try 1." Mr. Lee chose this on purpose ("incentivize students recognizing prime whenever possible"). A student who knows 31 is prime answers **No: Ben does not need to try 4**. That is true for the student and is the behavior the lab rewards, but it is marked wrong. On a Test both parts must be right, so the question is lost.
  2. In the Why list, the "right" reason "There could be a new pair" is false for 31: 31 has no other pair. The wrong reason contains a true sentence: "Ben already has every pair." The `checklist.md` §3 "False distractors" rule (every wrong choice false, as in E5-01) fails again, this time on the right side too.
  3. Unit 2's 72@5 version is milder: "Does Maya need to try 5?" is Yes, but 5 is not a factor of 72, so a student who sees that may say No. Swapping it for 72@6 (6 × 12) fixes this. It is still 4 Yes and 4 No.
- **Breaks:** `checklist.md` §3 False distractors; Mr. Lee's redesign reason (never tell a student a true statement is wrong; `stop-redesign-2026-12-17.md`).
- **Rewrite (keeps the settled question words and the 4 reasons):** make every Unit 3 **Yes** version a number where the asked try **is** a factor. Then "Yes", "There could be a new pair" and "Ben does not have every pair" are true for everyone.
  - Yes versions:
    - 51@3, 57@3, 87@3, 93@3 ("He tried 1 and 2. … Does Ben need to try 3?")
    - 35@5, 55@5, 65@5, 85@5, 95@5
    - 77@7, 91@7
    - Leave out squares (25, 49), where "would be 5 too" is true.
  - Keep the prime versions as **No** only (true for every reader: a student who knows it is prime and one who follows the board both say No).
  - In Practice the Yes/No chain is drawn from primes only. Needs the user's decision on how to keep it near half Yes (curriculum's call): either the composite branch also gets a stop chain on these look-prime numbers, or the prime chain is all No.
  - If Mr. Lee prefers to keep prime Yes versions, the smallest fix is to say Ben doesn't know: "Ben does not know if 31 is prime. He tried 1, 2 and 3. So far, the only pair is 1 × 31. Does Ben need to try 4?". The wrong reason "Ben already has every pair" would still be true, so its 2nd sentence must change too: "The other number would be less than 4. Ben can stop now.".

**E6-02 · Major · The typed step tries t, then the next question asks "Does … need to try t?"**
- **Where:**
  - `fmKit.tsx:466–509` (`stopSteps`): Unit 2 Practice "Does Maya need to try more?" and Unit 3 Practice "Prime or composite?" Yes/No chain.
  - `PrimeComposite.tsx:202–222` (Unit 3 Check Q2, 29).
  - `FactorPairs.tsx` Check Q3 (40).
  - The Tests (no typed step first) are not affected.
- **Click path:** Unit 3 → Practice → Prime or composite? → New problem until "Is 67 prime?" → Yes. Screenshot `e6-u3-pc-yes-version-tap-no-1180x820.png`.
- **Text (real):**
  1. "Ben is checking 67. He tried 1, 2 and 3. Find the other number for 4. 67 ÷ 4 = ☐ R ☐" (student types 16 R 3).
  2. "Does Ben need to try 4?" A wrong tap on No gives "16 is bigger than 4. A pair with 4 would be new, so Ben must try 4."
  3. "Why?" The right choice is "The other number would be bigger than 4. There could be a new pair."
  - The No form: "We tried 1, 2, 3, 4 and 5. Find the other number for 6. 29 ÷ 6 = ☐ R ☐" → "Do we need to try 6?" → No.
- **What goes wrong:**
  - "Try 4" means the Try 4 line, and the student has just done it. A literal reader answers Yes ("we just did, and we had to"), including in the **No** versions.
  - The board backs that reading. Its "You can stop" note and the ✋ glow appear only **after** the stop line is tried (`listBoard.tsx:270, 512`, `>= stop`). So on the board, Ben **does** try 6 for 29.
  - In the Yes versions where t is not a factor (all prime Yes versions, and Unit 2's 72@5), the wrong-tap line "A pair with 4 would be new" is false: the student has just shown 67 ÷ 4 = 16 R 3.
  - "would be" (a guess) sits under a division the student has finished.
  - The fixer flagged the same side effect in `round-5-fixes.md` §1.
- **Breaks:**
  - `checklist.md` "Praise and explain giveaways": a finished step stays on screen, so the next question must still make sense under it.
  - traps §1 (the word "try" means two things on one screen: a Try line, and "should check").
  - `checklist.md` §3 False distractors (the wrong-tap line).
- **Rewrite:** after a typed t line, ask about the **next** number. This is the merged list's own wording in the redesign paragraph ("a typed n ÷ t … then 'Does Ben need to try t+1?'"). Use "is" (the student has the number):
  - Typed step (keep): "Find the other number for 5. 24 ÷ 5 = ☐ R ☐"
  - Yes/No: "Does Maya need to try 6?"
    - wrong tap on Yes (No versions): "4 is less than 5. Maya already tried 4. Every pair from here is turned around."
    - wrong tap on No (Yes versions): "14 is bigger than 5. Maya does not have every pair yet."
  - Why? (for typed chains only; Tests keep their settled reasons):
    - "The other number for 5 is less than 5. Maya already has every pair." (right for No)
    - "The other number for 5 is bigger than 5. There could be a new pair." (right for Yes)
    - "Maya must try every number up to 24."
    - "The other number for 5 is 5 too." (false whenever q ≠ t; the same `isFairVersion` check)
  - Unit 3 Check Q2: "… Find the other number for 6. 29 ÷ 6 = ☐ R ☐" → "Do we need to try 7?" (No) → Why? with "We".
  - Unit 2 Check Q3: "… 40 ÷ 7 = ☐ R ☐" → "Does Maya need to try 8?" (No).
  - Wrap-ups: Yes: "Maya needs to try 6." / "67 is prime. To show it, Ben keeps going past 4." No: unchanged.
  - With E6-01, a Unit 3 Yes version on a composite works the same way ("51 ÷ 3 = 17. Does Ben need to try 4?" No, 3 is a factor), so the Practice chain for composites needs a different question. That is part of the E6-01 decision.

**E6-03 · Minor · "The box is the number of groups of 3." ("box" for the blank, passive "you were given")**
- **Where:** `PrimeComposite.tsx:324–325` (`otherFactorWhy`, new in C5-10). Used by the composite follow-up "51 = 3 × ☐" and Ben's composite step.
- **Text:** "3 is the factor you were given. The box is the number of groups of 3." / "48 is 51 − 3. The box is the number of groups of 3."
- **Breaks:**
  - `grade-4.md` → Watch for: "☐ is 'the blank', never 'the box'" (Mr. Lee 2026-12-07, grades 3+).
  - Passive "you were given" (keep rare).
  - "box" also means the factor boxes in All factors (`checklist.md` "One meaning for 'box'").
- **Rewrite:** "3 is already in the problem. The blank is the number of groups of 3." / "48 is 51 − 3. The blank is the number of groups of 3."

**E6-04 · Minor · The prime stop line says what we found, not that we can stop; the board's prime end says "turned around"**
- **Where:**
  - Watch, Look here and Practice help: `fmScenes.tsx:462–476`, note "5 was already tried. We found no factor besides 1."
  - `PrimeComposite.tsx:39` (`LOOK.stop`).
  - The board's end text in prime mode: `listBoard.tsx:494–500`.
- **Text:**
  - Watch: "Try 7. 37 ÷ 7 = 5 R 2. 5 was already tried. We found no factor besides 1."
  - Board, prime, ✋ at or past the stop: "43 ÷ 7 = 6 R 1. 6 was already tried. Every pair from here is one you already have, turned around. You found them all!"
- **Problem:**
  - In the Watch, "5 was already tried" is the reason to stop, and "We found no factor besides 1" sums up the whole list. Nothing links them, so a weak reader doesn't see why the list ends here. Unit 2's "We have every pair." does link them.
  - The board's prime end uses the Unit 2 pairs sentence. For a prime there are no pairs "from here" to turn around.
  - The board and the Watch use different words for the same moment (`checklist.md` "A taught cue keeps its words").
- **Rewrite:**
  - Watch note: "5 was already tried. We can stop. We found no factor besides 1." (the board already says "You can stop.")
  - Board prime end: "43 ÷ 7 = 6 R 1. 6 was already tried. You can stop. You found no factor besides 1."
  - Pairs mode stays as it is.

**E6-05 · Minor · Unit 3 board directions: "Start with 1." repeats, and "When you are sure" doesn't say sure of what**
- **Where:** `PrimeComposite.tsx:350–351`. Screenshot `e6-u3-primeboard-53-start-1180x820.png`.
- **Text:**
  - story: "Is 53 prime? Start with 1. Try 1, 2, 3 and so on, one line at a time."
  - step: "Tap check ✓ or cross ✗ on each line. On a check ✓ line, type the other number. Is 1 × 53 the only pair? When you are sure, tap the hand button: I found them all."
- **Problem:**
  - Mr. Lee asked for this to match the Factor Pairs set-up. Factor Pairs' story is "Find every factor pair of 36. Try 1, 2, 3 and so on, one line at a time.", with no "Start with 1." Here "Start with 1." says the same thing as "Try 1, 2, 3".
  - "When you are sure" has no object. The Watch already taught the frame "Do you already know 37 is prime? Then you can stop after Try 1."
- **Rewrite:**
  - story: "Is 53 prime? Try 1, 2, 3 and so on, one line at a time."
  - step: "Tap check ✓ or cross ✗ on each line. On a check ✓ line, type the other number. Is 1 × 53 the only pair? Then tap the hand button: I found them all."
  - This gives 4 sentences, the longest 9 words, in the same order as Factor Pairs. "Then" answers the question just asked, as the Watch's frame does.

**E6-06 · Minor · The Watch's "know it is prime" frame asks about a number it just proved, and says "Tap" on a picture**
- **Where:** `fmScenes.tsx` `listFrames` `knowTip` (Unit 3 Watch "Is 51 prime? Is 37 prime?", step 15 of 15). Screenshot `e6-u3-watch-37-tip-1180x820.png`.
- **Text:** "Do you already know 37 is prime? Then you can stop after Try 1. Tap the hand button ✋." (said "… Tap the hand button: I found them all.")
- **Problem:**
  - It comes right after "1 × 37 is the only factor pair. 37 is prime.", so the answer to "Do you already know?" is always "yes, you just told me". The point (next time, when you know) is lost.
  - "Tap the hand button" is on a picture with no button. A student may tap the picture.
- **Rewrite:** "Sometimes you already know a number is prime. Then you can stop after Try 1. On the board, tap the hand button: I found them all." (3 sentences, the longest 11 words.) Update `vocabulary.md` row 107 to match.

**E6-08 · Minor · Test follow-up "Find the other number for 8." doesn't say why 8**
- **Where:** `PrimeCompositeTest.tsx:66–69` (`lastLine`), used by `pcQ` and `benQ` after a right "Yes" (Unit 3 Test and Module Test).
- **Text:** "Is 53 prime?" Yes → "Find the other number for 8. 53 ÷ 8 = ☐ R ☐"
- **Problem:** On a Test with no picture, a student can't tell why 8. Practice and the Check always say what was tried first ("He tried 1 to 7.", "We tried 1, 2, 3, 4 and 5.").
- **Rewrite:** "You tried 1 to 7. Find the other number for 8. 53 ÷ 8 = ☐ R ☐". For `benQ`: "Ben tried 1 to 7. Find the other number for 8. …". This doesn't give away the stop (the student still divides). Use `triedText`.

**E6-09 · Polish · "Ben is checking 67." (Practice) vs "Ben is checking if 67 is prime." (Test)**
- **Where:** `PrimeComposite.tsx:364` (lead) vs `fmKit.tsx` `benStopPrompt`.
- **Rewrite:** Practice lead "Ben is checking if 67 is prime. He tried 1, 2 and 3.". This is one story for the kind, and "checking 67" alone doesn't say for what.

**E6-10 · Polish · Wrap-up "67 is prime. Ben needs to try 4 to show it."**
- **Where:** `PrimeComposite.tsx:373`.
- **Problem:** It reads as if trying 4 shows that 67 is prime.
- **Rewrite:** "67 is prime. To show it, Ben keeps going past 4." (or as E6-02 settles).

**E6-13 · Polish · The Try 1 board line shows "1 × 53 = 53" and "53 ÷ 1 = 53" side by side**
- **Where:** `listBoard.tsx:560` (every done line shows `divText`). Screenshot `e6-u3-primeboard-53-hand-after-try1-1180x820.png`.
- **Rewrite:** On a ✓ line, show the division chip only when it adds something (not on Try 1), or not on ✓ lines at all. The line already says "1 × 53 = 53".

**E6-14 · Polish · Key Idea "as for factor pairs"**
- **Where:** `PrimeComposite.tsx:534`.
- **Rewrite:** "To check a number, try 1, 2, 3 and so on, the same way as for factor pairs."

### Unit 2: Factor Pairs (and its Test)

**E6-07 · Minor · Check Q3 asks "Find the other number for 7." but the story never says Maya tried 1 to 6**
- **Where:** `FactorPairs.tsx` Check Q3 (40). The story is `mayaPrompt` ("Maya listed the factor pairs of 40. 1 and 40, 2 and 20, 4 and 10, 5 and 8. Did Maya find them all?"). Then "Find the other number for 7. 40 ÷ 7 = ☐ R ☐".
- **Problem:** E5-10 fixed this for Practice and the Tests ("She tried 1 to 4."). Here, the jump from the list to "7" has no stated reason, and the later reasons say "Maya already tried 5".
- **Rewrite:** "Maya tried 1 to 6. Find the other number for 7. 40 ÷ 7 = ☐ R ☐" (then the E6-02 question "Does Maya need to try 8?").

**E6-11 · Polish · The Test directions word the ✓ line differently from Practice**
- **Where:** `listBoard.tsx:791` (`wholeListPrompt`): "Type the other number on a check ✓ line." Practice and the Check say "On a check ✓ line, type the other number."
- **Breaks:** `checklist.md` "A taught cue keeps its words".
- **Rewrite:** "Find every factor pair of 36. Try 1, 2, 3 and so on. Tap check ✓ or cross ✗ on each line. On a check ✓ line, type the other number. When you have every pair, tap the hand button: I found them all. Then tap Done."

**E6-12 · Polish · `vocabulary.md` still quotes the old "Stop." lines**
- **Where:** `_planning/Grade-4/FactorsMultiplesAndPatternsLab/vocabulary.md` rows 39–41:
  - "Try 9. 72 ÷ 9 = 8. 8 was already tried. Stop."
  - "The other factor is 6 itself. Stop."
  - "Type the other factor only on a check ✓ line."
  - Row 97 calls them history, but they still read as the current wording.
- **Rewrite:** Update them to the current lines (E5-02 / E5-07 text), or move them under a "History" heading. Also fix `.claude/reference/english-for-math/grade-4.md` "Factor lists", which still says "… Stop." and "The prime check uses the same list from 2". The fixer noted this; it belongs at Stage 6.

## 4. What's working well
- **One start for Unit 3.** The Watch, Key Idea, Look here, hints, Sort hints and Check all say "Try 1, 2, 3 and so on". "try 2, 3, 4" is gone everywhere (checked by search).
- **E5-01 is fixed cleanly.** "The other number would be 5 too." is false in every version. Each wrong reason's reply names the real number ("24 ÷ 5 = 4 R 4. The other number is 4, not 5.").
- **The board's new lines are short and true:** "You can stop. The other number is less than the number you tried.", "8 is less than 9. You already tried 8.", "Not yet. 1 × 88 is one pair. A bigger number could still be a factor.".
- **The typed division steps have good slip lines:** "6 × 5 = 30. That is more than 29.", "The remainder must be less than 6. One more group of 6 still fits.", "Switch them. The remainder goes after R.".
- **The voice** reads every new direction cleanly: "Tap check or cross on each line. … tap the hand button: I found them all."; "R" is said "remainder".
- **No sentence in the current files is over 18 words.**

## 5. Out of my lane (for the curriculum checker)
- **Yes/No balance after E6-01.** If the prime Yes versions go, the Practice prime chain is all No unless composites get a stop chain. Look-prime composites at 3, 5 and 7 are natural Yes versions.
- **The board's ✋ glow and "You can stop" appear only after the stop line is tried** (`>= stop`). This teaches "try the stop line, then stop", which sits awkwardly with any question whose answer is "you don't need to try the stop line" (E6-02).
- **Composite "Not yet" after Try 1** ("A bigger number could still be a factor.") is also true for a prime at Try 1, where ✋ is accepted. This was noted in round 5 and is unchanged.
- **Ben's step 3 wrong tap** "Look at the list: Try 1, Try 2, and on to Try 7. Is 7 there?" all but states the answer. It is allowed for a two-button wrong tap, but worth a look.

## 6. Guideline gaps (proposed, not edited)
- **`checklist.md` §3 "False distractors", add:** "A Yes/No about what a character 'needs' to do must be true for a student who already knows the answer, when the lab teaches that knowing it lets you skip steps ('Do you already know it is prime? Then you can stop.'). Pick versions where every reading gives the same answer. (MG8 Factors round 6 E6-01; all grades.)"
- **`checklist.md` "Praise and explain giveaways", add:** "A question asked right after a typed step must still make sense with that step on screen: don't ask 'Do you need to try 4?' under '67 ÷ 4 = 16 R 3'. (MG8 Factors E6-02; all grades.)"

## 7. What I could not check
- A real iPad voice (`speakableText` and frame `speak` text only).
- A full Unit 3 Test or Module Test sitting in the browser. `primeStopQ` was printed for every version in Node.
- Screen sizes other than 1180 × 820 (the fixer covered 4 sizes for the Watch).
- Real students.

## Counts
Blocker 1 · Major 1 · Minor 6 (E6-03, E6-04, E6-05, E6-06, E6-07, E6-08) · Polish 6 (E6-09, E6-10, E6-11, E6-12, E6-13, E6-14).
Round 5 items: 16 Fixed, 1 Fixed but caused a new problem (E5-05 → E6-01, E6-02), 0 Not fixed.
