# MG5 Place Value to 1000: step-by-step Watch pictures, English check (step round 1)

- **Date:** 2026-12-04
- **Grade assessed:** 2nd (MG5; standards 2.NBT.3 for Unit 3, 2.NBT.4 for Unit 4). Text a student may read alone was also held to the 1st-grade limits.
- **Scope:** only the new or changed student text from `step-round-0-build.md`: Units 3 and 4 Watch step captions and work lines (as shown and as spoken), the new and moved "Look here" lines, and the Check show-its now played with `ShowPlay`. Everything else in the lab passed review rounds 1 to 3 on 2026-12-03 and was not re-read.
- **IDs:** `SE1-nn` (step round 1, English) so they don't clash with the 2026-12-03 `E1-nn` IDs.
- **How the voice reads a step (checked in code):** `StepFramePlayer.tsx:317-318` puts the caption and the work line in one `<span>`, so they are read as one run: caption, then work line. A `Quiet` work line (`data-tts-say=""`) is skipped. In a sign line the `Sign` span is read "is greater than / is less than / is equal to"; a plain "=" in Unit 3 is read "equals" (`mathSpeech.ts:54`, already noted in `vocabulary.md`). A "Look here" line is spoken first, then the player jumps to its step and reads that step (`StepFramePlayer.tsx:241-254`, `:471-496`), so the two are heard back to back.

## 1. Verdict

No Blockers, one Major. The new layout reads well and stays short (0% of sentences over the 12-word limit). The biggest problem is in Unit 4: the step "The same. Look at the tens." is followed by the work line "Hundreds: 3 is equal to 3". The student hears "look at the tens" and then a sentence about the hundreds, while the picture still rings the hundreds. The other findings are repeats: several "Look here" lines say the same words as the step they jump to, and Unit 3's step 5 says "200 plus 50 plus 3" for the third time in a row.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Unit 3 Watch steps (253, 403, 340) | Strong (0% over) | Strong | OK ("expanded form" vs "parts", SE1-04) | n/a | OK (triple repeat, SE1-04) | Strong |
| Unit 3 Check: Look here and show-its | Strong (0%) | Strong | Strong | n/a | OK (repeats, SE1-03) | Strong |
| Unit 4 Watch steps (512/498, 347/372, signs) | Strong (0%) | OK ("The same." fragment, SE1-01) | OK ("greater" before its meaning, SE1-02) | n/a | Weak (order, SE1-01) | Strong |
| Unit 4 Check: Look here and show-its | Strong (0%) | Strong | OK (sticks vs tens, SE1-06) | n/a | OK (exact repeats, SE1-03) | Strong |

Script: `node scripts/english-check.cjs --grade 2` on `ReadingWritingNumbers.tsx`, `ComparingNumbers.tsx`, `MovingPictures.tsx`: 129 strings, 2 flags, both the false "passive" on "… is expanded form." (`MovingPictures.tsx:500`, `ReadingWritingNumbers.tsx:594`). Not findings.

## 3. Findings

### Unit 4: Comparing Numbers

**SE1-01 · Major · "The same. Look at the tens." is followed by the hundreds line**
- **Where:** `diagrams/MovingPictures.tsx:566` (hundreds the same) and `:567-571` (tens the same too). Seen in: Explore → Unit 4 → Watch → "347 and 372", step 3; Check Q4 "421 ☐ 412" show-it, step 3 (screenshot `step-screenshots/u4-show-q4sign-421-390.png`); the "Look here" `LOOK.tens` (`ComparingNumbers.tsx:84`, used at `:287`) lands on this step. Every Practice-like pair with the same hundreds builds this step.
- **Text, as shown:** step 3 "The same. Look at the **tens**." / work "Hundreds: 3 = 3".
- **Spoken:** "The same. Look at the tens. Hundreds: 3 is equal to 3."
- **Problems:**
  1. Order: the voice sends the student to the tens, then talks about the hundreds. The picture at this step still rings the big squares (the sticks are ringed only at step 4). The caption and its work line say two different things.
  2. "The same." has no subject. The listener has to guess what is the same. The Check nudge and Look here say the whole sentence ("The hundreds are the same."), so the step doesn't match the words the student hears in the Check.
  3. The 347 example never says "3 hundreds. 3 hundreds." the way 512 says "5 hundreds. 4 hundreds.", so the two side-by-side examples don't follow one pattern.
  4. When the tens are the same too, the same thing happens one place over: "4 tens. 4 tens." (no work line), then "The same. Look at the ones." + "Tens: 4 = 4".
- **Breaks:** checklist §3 "Text vs. picture" and "Order"; english-learners.md "The same sentence pattern every time"; grade-2.md Limits (one idea per line).
- **Rewrite:** put "the same" and its work line on the step of the place it is about, and start the next place's step with "Look at the …":
  - Hundreds the same: step 3 "3 hundreds. 3 hundreds. The same." + work "Hundreds: 3 = 3" (read). Step 4 "Look at the tens. 4 tens. 7 tens." + work "Tens: 4 < 7".
  - Tens the same too: "Look at the tens. 4 tens. 4 tens. The same." + "Tens: 4 = 4", then "Look at the ones. 5 ones. 6 ones." + "Ones: 5 < 6". (One step fewer in that path; no Look here uses it.)
  - Hundreds different (512/498): no change ("5 hundreds. 4 hundreds." + "Hundreds: 5 > 4").
  - The step indexes for 347/372 stay the same (`AT.same` 2, `AT.tens` 3, `AT.sign` 4), so the Look-here spots still land right. Spoken step 3 becomes "3 hundreds. 3 hundreds. The same. Hundreds: 3 is equal to 3." Spoken step 4: "Look at the tens. 4 tens. 7 tens. Tens: 4 is less than 7."

**SE1-02 · Minor · "greater" is now heard before "Greater means bigger."**
- **Where:** `MovingPictures.tsx:564` (step 3 work line) and `:577` (step 4 caption). Explore → Unit 4 → Watch → "512 and 498" (the first example that plays).
- **Text:** step 3 work "Hundreds: 5 > 4", spoken "Hundreds: 5 is greater than 4." Step 4: "512 is greater than 498. Greater means bigger."
- **Problem:** round 2 (E2-35) put "Greater means bigger." where *greater* is first used. The new work line in step 3 now says "greater" one step earlier. *Greater than* is known from MG1 (vocabulary.md, "Assumes known"), so this only slows students. It doesn't block them.
- **Breaks:** checklist §3 "Math words" (a word used before the line that teaches it); round-2 E2-35 decision.
- **Rewrite (pick one):**
  - A: move the meaning to step 3 when `meaning` is set: "5 hundreds. 4 hundreds. Greater means bigger." + work "Hundreds: 5 > 4". Step 4 becomes "512 is greater than 498."
  - B: in the `meaning` example only, make the step-3 work line `Quiet` (still shown, not read), so the first spoken "greater" stays with its meaning in step 4.

**SE1-03 · Minor · "Look here" lines say the same words as the step they jump to, back to back**
- **Where and how it sounds (Look-here line, then the step it reads):**
  - `ComparingNumbers.tsx:81` `LOOK.trap` (Check Q2 "Is Mia right?"): "Look here. 498 has two nines. It is still less." → step 5 "498 has two nines. It is still less." **Same words twice.**
  - `:88` `LOOK.signsRead` (Check Q4 "Read it: 421 is ___ 412"): "Look here. Read from left to right." → "Read from left to right. 347 is less than 372."
  - `:87` `LOOK.signs` (Check Q1 "612 ☐ 389", twin "285 ☐ 704"; the line is unchanged, but now the step is read after it): "Look here. The open side faces the greater number." → step 2, same sentence. **Same words twice.**
  - `:84` `LOOK.tens` (Check Q4 "421 ☐ 412"): "Look here. The hundreds are the same. Look at the tens." → "The same. Look at the tens. Hundreds: 3 is equal to 3."
  - `ReadingWritingNumbers.tsx:37` `LOOK.noTens` (Check Q2 "506 = 5 hundreds, ☐ tens and 6 ones"): "Look here. 403 has no tens. Nothing to add for the tens." → "No tens. Nothing to add."
  - Near repeats (Polish only): `:33-35` "Look here. In 253, 2 hundreds are 200." → "2 hundreds. 200." (and the same for the tens and ones).
- **Problem:** a student who missed twice hears the same sentence twice in a row. The second time sounds like the app is stuck, and the Look-here line adds nothing that tells the student where to look.
- **Breaks:** grade-2.md Limits (feedback: 1 short sentence); checklist §5 "how much must they hear before acting".
- **Rule plus rewrites:** the Look-here line says *which example* and *what to look at*; the step it jumps to says the rest.
  - `trap`: "Look here. 498 has more nines, but fewer hundreds." (then the step: "498 has two nines. It is still less.")
  - `signsRead`: "Look here. Start with the first number."
  - `signs`: "Look here. Find the open side."
  - `tens` (with SE1-01's new step 3): "Look here. 347 and 372 have the same hundreds."
  - `noTens`: "Look here. 403 has 0 tens." (the step then says "No tens. Nothing to add.")
  - The near repeats in 253 can stay.

### Unit 3: Reading and Writing Numbers

**SE1-04 · Minor · Step 5 says the parts three times in a row; "expanded form" is not tied to "parts"**
- **Where:** `MovingPictures.tsx:497-506` (step 5 of every `threeWaysFrames` number). Explore → Unit 3 → Watch → "253 three ways", "403: no tens", "340: no ones"; and the Check show-its for 706, 805 and 542. Screenshot `step-screenshots/u3-pair-end-1280.png`.
- **Spoken (253), steps 4 then 5:** "3 ones. 3. 200 plus 50 plus 3." / "200 plus 50 plus 3 is expanded form. 253 equals 200 plus 50 plus 3."
- **Problems:** "200 plus 50 plus 3" three times in about 8 seconds. Also, every question and the Look-here line for this step say "parts" ("Write 506 in parts.", "Look here. In 253, put the parts together."), but the step it lands on says only "expanded form". So the student hears two names for one idea and nothing links them (builder decision 2).
- **Breaks:** english-learners.md "Several words for one idea in the same unit"; grade-2.md Limits.
- **Rewrite:** caption "Expanded form: put the parts together." with the work line "253 = 200 + 50 + 3" still read. Spoken: "Expanded form: put the parts together. 253 equals 200 plus 50 plus 3." This uses the same label-colon pattern as Unit 4's "Hundreds: 5 > 4". It links *expanded form* to *parts*, matches the Look-here line, and cuts one repeat. The same pattern works for 403 and 340 ("403 = 400 + 3"). Update `speak` to match, and the `vocabulary.md` "expanded form" row.

**SE1-05 · Minor · Look-here lines that don't name their example**
- **Rule:** english-learners.md "Name the example a pointer is about" (MG5 Place Value, 2026-12-03). Builder note in code: "each line names the example it points to (rule 17)" (`ReadingWritingNumbers.tsx:31`).
- **Where and rewrites:**
  - `ReadingWritingNumbers.tsx:36` `threeWaysWords` (Check Q4 "Write five hundred forty-two"; lands on 253 step 6): "Look here. The words say the hundreds, then the tens, then the ones." → "Look here. In 253, we say hundreds, then tens, then ones." (9 + 2 words)
  - `:39` `noTensWords` (Check Q3 "Which words say 706?"; lands on 403 step 6): "Look here. No tens. We do not say a word for the tens." → "Look here. 403 has no tens. We do not say a word for tens."
  - `:40` `noOnes` (Check Q3 "Write seven hundred sixty", twin "eight hundred fifty"; now lands on 340 step 6): "Look here. No ones. …" → "Look here. 340 has no ones. We do not say a word for ones."
  - `:42` `hundredsPart` (unchanged line, still on 403): "Look here. 4 hundreds are 400. …" → "Look here. In 403, 4 hundreds are 400. That is the first part."
  - `ComparingNumbers.tsx:86` `tensSign` (Check Q3 "456 ☐ 465"; lands on 347 step 5): "Look here. 4 tens are less than 7 tens." → "Look here. 347 has 4 tens. 372 has 7 tens." Spoken with the step: "… 372 has 7 tens. 347 is less than 372."

**SE1-06 · Polish · "Count the tens" where the question says "Count the sticks"**
- **Where:** `ComparingNumbers.tsx:85` `LOOK.tensCount` (Check Q3 "Count the sticks next to 456. How many tens?" and its 465 step).
- **Text:** "Look here. In 347 and 372, the hundreds are the same. Count the tens."
- **Rewrite:** "Look here. 347 and 372 have the same hundreds. Count the sticks." (11 words; uses the question's own verb and object.)

**SE1-07 · Polish · Q4 sign show-it line names a sign the picture no longer shows**
- **Where:** `ComparingNumbers.tsx:280` (picture stops at the tens step, `to={AT.tens}`) with the show line at `:284`: "2 tens. 1 ten. 421 has more tens. The open side faces 421." Screenshot `u4-show-q4sign-421-390.png`.
- **Problem:** the stopped picture ends on "Tens: 2 > 1", and no "421 ☐ 412" sign is drawn. "The open side" refers to the answer buttons, which a listener may not connect. It is clear enough because the buttons are on screen.
- **Rewrite (optional):** "2 tens. 1 ten. 421 has more tens. Pick the sign that opens to 421." Or leave it as is.

## 4. Builder's "Decisions for Mr. Lee" about wording

| # | Decision | English view |
|---|---|---|
| 2 | "Expanded form" named in all three Unit 3 examples; questions say "parts" | **Keep it in all three**: *expanded form* is the 2.NBT.3 word and is never needed to answer. Link it to "parts" with SE1-04's caption, so one sentence teaches that the two words mean the same thing. **Ask Mr. Lee.** |
| 3 | Work lines that only repeat the caption are silent | **Agree.** Without it, "512 is greater than 498" would be said twice. Two repeats are left: Unit 3 step 5 (SE1-04) and the Look-here lines (SE1-03). |
| 4 | Signs in the place lines ("Hundreds: 5 > 4") before the "Which way it points" tab | **Fine for the English.** The signs and their spoken names are known from MG1 (1.NBT.3; `vocabulary.md` "Assumes known"), and the voice reads them as words, which helps. The one cost is SE1-02 ("greater" before "Greater means bigger."). |
| 6 | Unit 3 Q4 show-it writes "542 = 500 + 40 + 2" before the next step asks "542 = 500 + ☐ + 2" | Checklist §3 "Praise and explain giveaways": text that stays on screen must not hold the next step's answer. If the show picture really goes away when the next step starts (the builder says so; not seen in the live app), it is fine. If it can still be seen, stop it at step 1 (`to={0}`: "542" only), or at step 2. **Ask Mr. Lee; check in the live app.** |
| 7 | No summary line under the pair | Fine. Its words are now in steps 5 and 6. |

## 5. What's working well
- Every new caption and work line is short (median 4 to 6 words; none over 12) and has no passive voice, *if*, or relative clauses.
- Marking the problem line, the result line and the first part as `Quiet` stops the worst repeats ("512 is greater than 498" twice).
- "We say:" plus the colored words is read as one phrase ("We say: two hundred fifty-three"). `WordsColored` has the whole phrase in `data-tts-say`, so the colored spans don't break it.
- Singular and plural are right for every number used: "1 ten" in 421/412 (`logic.ts:25`), "7 hundreds", "No tens."
- The place-colored labels "Hundreds: / Tens: / Ones:" give Unit 4 one steady sentence pattern, which helps English learners.
- Most new Look-here lines name their example ("In 253, 5 tens are 50.", "403 has no tens. The parts are 400 and 3.").

## 6. Out of my lane
- Check Q1 show-it (612/389) stops at the hundreds, but its work line "Hundreds: 6 > 3" shows a ">" sign. If that picture is still visible when "612 ☐ 389" is asked, it gives a strong hint for that step. The builder says the show picture goes away; worth confirming.
- The Unit 4 problem line draws a dashed "?" box. The Check prompts use "☐". It's silent here, so this isn't a voice issue, but the two marks look different.

## 7. Guideline gaps (proposed, not edited)
- **checklist.md §3, new row "Look here + step read":** "A 'Look here' that jumps to a step player is followed at once by that step being read. The Look-here line must not repeat the step's words: it names the example and what to look at; the step says the rest (from MG5 Place Value step round, 2026-12-04; all grades)."
- **checklist.md §3, new row "Caption and work line":** "In a step list, a step's caption and its work line are read as one. They must be about the same thing, in the same order as the picture. Don't say 'Look at the tens' and then read the hundreds line (from MG5 Place Value step round, 2026-12-04; all grades)."
- **`scripts/english-check.cjs`:** the passive check flags "is expanded form" (an adjective, not a passive). Add "expanded" to the participle exceptions.

## 8. What I could not check
- The real iPad voice: how "Hundreds:" (the colon pause) and "Tens: 4 is less than 7" sound, and whether a `Quiet` line is truly silent in Safari speech.
- The live app (login-gated). I read the read order from the code (`StepFramePlayer.tsx`, `reading.ts`), not by listening.
- Whether show-it pictures leave the screen when the next Check step starts (decision 6, the Q1 note above).
- No real students.

## Counts
Blocker 0 · Major 1 · Minor 4 · Polish 2.
