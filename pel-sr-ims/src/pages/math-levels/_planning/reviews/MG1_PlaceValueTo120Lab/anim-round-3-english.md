# MG1 Place Value to 120: Explore animations, English check, round 3 (final) (2026-12-01)

**Reviewer:** math-lab-english-checker (re-review)
**Grade assessed:** 1st (audience: K/1st first-timers + behind 2nd graders, iPad, audio-first; captions are spoken). **grade-K.md** was used for text a student might read alone.
**Scope:**
- every English item from `anim-round-2-merged.md` / `anim-round-2-fixes.md`;
- all new or changed student text: MG1 Unit 3 captions, Look here line and try-it labels, Unit 4 "3 tens are left" caption, the "Watch the picture first" note and tap reminder;
- the MG2 counting captions, now spoken as only the newest number, checked as heard alone;
- Mr. Lee's changes after round 2 in MG2 Unit 5 (`units/FluencyFactsWithin20.tsx`): check 2 step 3, and check 4's new "How many are left?" step.

**How I checked:**
- **Spoken text:** I bundled `shared/tts/mathSpeech.ts` (`speakableText`) with a copy of `spokenCaption` (`shared/anim/voice.tsx:95`) in a scratch script. I ran 16 caption sequences as the players build them and printed what the voice says at each step. The sequences cover MG1 U3 (all 3 pairs) and U4, and MG2 count on/back, join, compare more/fewer/gap, equal sides, keep the ten, get to 10, and story missing part.
- **Code:** I read the MG2 caption code around every "…" list (`CountAnimations.tsx:340–375`, `JoinAnimations.tsx:290–330, 525–775, 840–925`, `EqualSides.tsx:60–145`, `KeepBreakFrames.tsx:400–460`, `StoryAnimations.tsx:108–200`) to find the step before each first hop.
- **Script pass:** `english-check.cjs --grade 1` on `FluencyFactsWithin20.tsx`, `MovingPictures.tsx`, `ComparingTwoDigitNumbers.tsx` and `watchFirst.tsx`: 127 strings, 0% over the limit. The only hit was a CSS string.

## 0. Status of round 2's English fixes

| ID | Status | Notes |
|---|---|---|
| E2-07 "Look at the ones." twice | **Fixed** | 45 and 42 is now heard as "Same tens." → "Look at the ones." → "45 has more ones. 45 is bigger." (`MovingPictures.tsx:356–360`). |
| E2-08 "Tens come first." | **Fixed** | "36 has more ones. But 63 has more tens." (`:354`). `vocabulary.md` row 60 is updated. The step before says "63 has more tens. 63 is bigger.", so "63 has more tens" is heard twice in a row. Here the repeat is the point (the "but" sets it against the ones), so it is not a finding. |
| E2-09 "Which is bigger?" over 53 and 53 | **Fixed** | "53 and 53. Is one bigger?" (`:344`). The sequence answers it: "Same ones too. They are the same." (Note: in a lab about *ones*, "one" here is a pronoun. I don't think a listener will hear "Is 1 bigger?", because no 1 is on screen, so this is not a finding.) |
| E2-10 first caption lost under the Look here line | **Fixed** (not checked on a device) | A Look here play waits up to 6 s for the line to end (`player.tsx:19`, `LOOK_LINE_WAIT_MAX`). |
| E2-11 "Watch first" note not spoken | **Fixed** | A tap on the greyed Check says "Watch the picture first. Then show what you know." and scrolls to the picture (`watchFirst.tsx:135–139`). The note on screen matches. Both are short (4 + 5 words), and "picture" fits every unit, including U2 "Build a number" and U3 "Compare". |
| E2-12 "3 tens are left: 10, 20, 30." | **Fixed** | "3 tens are left. 10, 20, 30." (`:275`). For a small latent risk, see E3-22. |
| E2-13 "Use =." | **Fixed** | Spoken "Same number. Use the equals sign." |
| E2-14 "Same tens?" in Look here | **Fixed** | "Look here. Same tens. Look at the ones." (`ComparingTwoDigitNumbers.tsx:41`). |
| E2-15 two rows of the same pairs | **Fixed** | "Try 27 and 72 / Try 58 and 54 / Try 40 and 40" (`:182–190`). None repeats a tab or a CFU pair, and "Try" tells the two rows apart. |
| E2-16 MG2 voice re-reads the growing list | **Fixed, but caused a new problem** | Every count now speaks only the newest number: "Start at 8." → "9." → "10." … → "5 hops. 8 plus 5 equals 13." Heard alone, these make sense in 15 of 16 sequences, because a "Start at N." line comes just before the first hop. The exception is the MG2 compare "more" picture: there the first hop follows "Match them up.", so the start number is never said (E3-17, Minor). |

Old findings: **10 checked: 9 Fixed, 0 Not fixed, 1 Fixed but caused a new problem (Minor).**

## 1. Verdict

**Ready to close the animation work, with 2 Minor and 2 Polish English fixes (4 findings in all; 0 Blocker, 0 Major).**
- **MG1:** every new Unit 3 and Unit 4 caption sounds right through the voice. All round-2 MG1 items are fixed, and nothing new came in.
- **MG2 counting:** the voice no longer re-counts from the start. One picture (compare, "has 3 more") still counts on without saying where it starts.
- **MG2 Unit 5 (Mr. Lee's changes):** the new prompt's "14 too" states its own Yes/No answer, and its hint points at a total that isn't on screen. The new "How many are left?" step reads well.

## 2. Scorecard (new or changed text only)

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| MG1 U3 Compare (captions, Look here, try-it labels) | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| MG1 U4 Take away tens | Strong (0%) | Strong (E3-22 latent) | Strong | n/a | Strong | Strong |
| Shared: Watch first note + tap reminder | Strong (0%) | Strong | Strong | n/a | Strong | Strong |
| MG2 counting captions (speech only) | Strong | Strong | Strong | n/a | OK (E3-17) | Strong |
| MG2 U5 CFU check 2 step 3 | Strong (0%) | OK (E3-20) | Strong | n/a | Strong | OK (E3-18, E3-19) |
| MG2 U5 CFU check 4 new step | Strong (0%) | Strong | Strong | n/a | Strong | Strong (E3-21 Polish) |

## 3. Findings

### MG2: counting captions (from the E2-16 fix)

**E3-17 · Minor · The compare "more" picture counts on without saying the start number**
- **Where:** `MG2/.../diagrams/JoinAnimations.tsx:848–860`: the compare steps in "more" mode (bigger unknown, "Ben has 3 more"). The voice comes from `shared/anim/voice.tsx:95`, `spokenCaption`, which says only the number after "…".
- **What the student hears** (Ann has 5, Ben has 3 more): "Ann has 5. Ben has 3 more." → "Match them up." → "6." → "7." → "8." → "3 more. Ben has 8."
  - The screen shows "5 … 6", but the 5 is never spoken next to the count.
  - Every other count in MG2 has a "Start at N." line just before the first hop, so it is heard right: "Start at 8." → "9." (count on), "Start at 12. Take away 3." → "11." (count back), "Keep the ten. 10." → "11.", "First side: start at 8." → "9.".
  - Here the start is two captions back, behind "Match them up." A K/1 listener hears a count that starts at 6.
- **Breaks:** grade-K.md → "Assume no independent reading" (the voice must model counting on from the known number); checklist §3 Voice.
- **Rewrite:** caption "Match them up." (`:850`, only in "more" mode) → **"Match them up. Start at 5."** (`Start at ${small.count}.`). Then "6." "7." "8." follow a spoken start, as everywhere else. Don't change the gap or "fewer" modes: they count the extras 1, 2, 3, which start at 1.

### MG2 Unit 5: Fast Facts (Mr. Lee's changes after round 2)

**E3-18 · Minor · Check 2 step 3: "14 too" gives away the Yes/No answer, and the prompt runs to 4 sentences**
- **Where:** `MG2/.../units/FluencyFactsWithin20.tsx:195` (CFU check 2, third step, right column).
- **Text (spoken):** "Before, you added 8 plus 2 first. You got 14. Now you got 14 too. Is the total the same?"
- **Problem:**
  - "Too" already means "the same". A student can answer Yes from the words alone, without looking at either total. That is a giveaway (checklist §3).
  - **Length:** four sentences before the question is one more than grade-1.md's "1–2 sentences + the question". Each sentence is short (≤ 7 words), so this part is light.
  - **Grammar:** "Now you got" mixes *now* with past tense. That is fine by ear, but a little odd.
- **Breaks:** checklist §3 Giveaways; grade-1.md → Limits (story length).
- **Rewrite:** **"Before, you added 8 + 2 first. You got 14. Is the total the same this time?"** (7 + 3 + 7 words).
  - "This time" echoes check 2's own opening ("This time add 4 + 8 first.").
  - The student's own 14 is still on screen in the step just above (follow-up steps stay on the right), so the student compares 14 with 14 instead of hearing "too".
  - **Check with Mr. Lee:** this is his wording.

**E3-19 · Minor · Check 2 step 3 hint: "Look at the two totals" when only one is on screen**
- **Where:** `FluencyFactsWithin20.tsx:201` (nudge).
- **Text:** "Look at the two totals. Before: 14. Now: 14."
- **Problem:**
  - This step has no picture of its own, so it keeps the step before's picture (`KCheck.tsx:480–485`), which shows 4 + 8 = 12, 12 + 2 = 14.
  - Check 1's total (8 + 2 first) is not on screen: check 1 is a different question (one at a time). "Look at" sends the child to look for something that isn't there.
  - The "Before: 14. Now: 14." part works by ear (spoken with short pauses), so the hint still helps.
- **Breaks:** checklist §3 "Text vs. picture".
- **Rewrite:** **"Before, you got 14. Look at your total now."** It points at the 14 the student just typed, and it still points strongly (self-learning hints).

**E3-20 · Polish · Wrong-answer reason "Before you got 14." reads as half a sentence**
- **Where:** `FluencyFactsWithin20.tsx:202` (`why.no`).
- **Text:** "Before you got 14. Now you got 14. Look again."
- **Problem:** with no comma, "Before you got 14…" is the start of a longer sentence ("Before you got 14, you…"). A reader stalls, and the voice may not pause after "Before". The prompt and the hint both use "Before," with a comma.
- **Rewrite:** **"Before, you got 14. Now you got 14. Look again."**

**E3-21 · Polish · Check 4 new step hint "7 is 1 and how many more?"**
- **Where:** `FluencyFactsWithin20.tsx:256` (nudge, the "How many are left?" step).
- **Text:** "7 is 1 and how many more?"
- **Problem:**
  - This is an echo question: the question word sits in the middle of a statement (checklist "A quick scripted pass": echo questions).
  - It does match the picture's bond "7 = 1 + ?" (`KeepBreakFrames.tsx:338`), so most students will follow it.
  - The step's own prompt ("You took 1 from the 7 to make 10. How many are left?") and its wrong-answer reasons read well. "Left" is used only as "still there" in MG1 and MG2 (no left/right sides in student text), so it has one meaning.
- **Rewrite (optional):** **"1 went to the 9. Count the rest of the 7."** This points at the counters still in the 7's frame. It matches the wording of `why[1]` and `why[10]` ("Look at the rest of the 7.").

### MG1 Unit 4: Ten More, Ten Less

**E3-22 · Polish (latent) · "${tensW(left)} are left." has no singular**
- **Where:** `MG1/.../diagrams/MovingPictures.tsx:275` (`TakeTensPlayer`).
- **Problem:** with 1 ten left, it would say "1 ten are left." Today it is used only as 5 − 2 (`TenMoreTenLess.tsx:353`), so no student sees it. It matters only if a tab or try-it is added later.
- **Breaks:** checklist §3 "Generated plurals".
- **Rewrite:** `${tensW(left)} ${left === 1 ? "is" : "are"} left.`

(E3-22 is listed for the next build; it doesn't need a fix round.)

## 4. What's working well

- **MG1 U3 sounds right for all three pairs.**
  - 36/63: "Which is bigger?" → "Look at the tens." (once while the 3 pairs light up) → "63 has more tens. 63 is bigger." → "36 has more ones. But 63 has more tens." → "The open side faces the bigger number." → "36 is less than 63."
  - 53/53: "53 and 53. Is one bigger?" → … → "Same ones too. They are the same." → "Same number. Use the equals sign." → "53 is equal to 53."
- **The tab line, the Look here line and the captions now use the same words:** "Same tens. Look at the ones."
- **MG2 counting now models counting on:** "Start at 8." "9." "10." "11." The colon rule also helps lines like "Start at the bigger number. 8.", "Count 3 extras. 1.", "Other side. 5." and "Keep the ten. 10.", which now get a full stop before the number.
- **The one summary line that re-reads a list** ("7, then 8, 9. The end is 9.") reads it once, at the end. That's fine.
- **The "Watch first" reminder** is short, spoken on tap, and uses the lab's word *picture*.
- **Check 4's new step** is a clean bridge: "You took 1 from the 7 to make 10. How many are left?" (9 + 4 words). Its reasons ("1 went to the 9.", "Take 1 away from 7.") are short, and none states 6.

## 5. Out of my lane

- **E3-18:** even reworded, a Yes/No "same total?" step is easy to get right by guessing (50%). Whether it is worth a step, or should be just a statement in the praise ("The same total. The order does not change it."), is a curriculum call.

## 6. Guideline gaps (proposed; wait for Mr. Lee)

- **checklist.md §3, Voice row, add** (from MG2 count captions, anim round 3, 2026-12-01; K–5):
  > "When the voice says only the newest number of a count, the start number must be spoken in the step just before the first hop ('Start at 5.'). Otherwise the child hears a count that starts at 6."
- The round-2 proposals still stand: say only what is new in each spoken step, and a caption's question must allow "the same".

## 7. What I could not check

- **The real iPad voice and timing:** E2-10 (the Look here wait), C2-08 (blocked speech), and how long it pauses at "Before:" and "Now:".
- **Which picture gets the voice** in MG2 screens with several loops. Only the hearing order within one picture was checked.
- **Real values:** I ran the MG2 caption sequences with typical values (8 + 5, 12 − 3, 5 vs 8, 13 − 3, and others), not every Explore control value. The caption code has no singular/plural branches that the spoken-number rule touches.
