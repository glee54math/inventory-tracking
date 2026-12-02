# MK2 Addition, Subtraction and Teen Numbers: Explore animations, English check, round 3 (final re-review)

- **Lab:** MK2 Addition, Subtraction and Teen Numbers (`MK2/AdditionSubtractionAndTeenNumbersLab`, shell `MK2_AdditionSubtractionAndTeenNumbersLab.tsx`)
- **Round:** anim round 3 (re-review of `anim-round-2-fixes.md`, against `anim-round-2-merged.md` and my `anim-round-2-english.md`)
- **Date:** 2026-12-01
- **Grade assessed:** Kindergarten (non-readers, iPad, audio-first). There is no younger grade file, so K limits apply to everything: spoken sentences of 8 words or fewer, one idea each, nothing the student must read. Captions are spoken; a growing count says only the newest number.
- **Scope:** Mr. Lee's decision (Unit 2 "more come" stories count on): CFU check 1 (nudge, show-it, Look here), Explore "More come" (Watch demo and line), Practice hint and Show me, Test hints. Unit 4 (Practice "Stop at 10…" feedback, carousel ending, "1 dot.", Key Idea, "Do they make 10?" hint). Unit 6 ("10 ones fill every box.", CFU show-it, Look-here start partway). Unit 1 (count-on show-its, carousel "Count on.", take-away tab line). Unit 5's Look here.
- **How:** `english-check.cjs --grade K` on the shell, the MK2 folder and `shared/anim/PartsPlayers.tsx` (431 strings, 25 flagged: the Key Idea's 9-word count list, which is fine, and old Test lines / false positives checked in earlier rounds). A scratch simulation of every carousel caption through a copy of the kit's `spokenCaption` rule and the `speak` overrides (Fill 5 / 9 / 1, Teen 17 / 11 / 15 with and without the Look-here start, Join 4 + 2, Take 9 − 2 / 3 − 3 / 2 − 1). I traced the Practice check path in `shared/engine/StepProblem.tsx` and the Explore Watch timing in `diagrams/timing.ts` + `shared/tts/speechEngine.ts`. I read the code; nothing was heard on a device.

## 0. Status of last round's findings

| ID | Sev | What | Status | Notes |
|---|---|---|---|---|
| E2-13 | Minor | "1 dots." | **Fixed** | `PartsPlayers.tsx:136` → "1 dot. 1 and how many make 10?"; take away guarded too (`:61`). |
| E2-14 | Minor | "fill the frame" | **Fixed** | `MovingPictures.tsx:68` → "10 ones fill every box. That is one ten." (9 words over two sentences, fine). |
| E2-15 | Minor | Key Idea hidden question | **Fixed** | `MakingTen.tsx:340–344`: "Start at 5. Count on to 10: 6, 7, 8, 9, 10. 5 and 5 make 10. That is 5 more." Concrete, ends on the answer. |
| E2-16 | Minor | "Do they make 10?" hint had no start | **Fixed** | `MakingTen.tsx:309`: "Start at 6. Count on to 10. Is it 5 more?" |
| E2-17 | Minor (decision) | Two instructions for "more come" | **Fixed, but caused new problems** | All Unit 2 add-to lines now say "Start at 3. Count on." (CFU, Explore, Practice, both Test items; no "Count them all" left on add-to). New: the Explore Watch voice cuts off its own first number (E3-22, Major) and the Look here says "Start at what she had." (E3-24). |
| E2-18 | Polish | Unit 1 picture/show-its never said "Count on" | **Fixed** | Spoken: "4 dots and 2 dots. Put them together." → "Start at 4. Count on." → "5." → "6." → "4 + 2 = 6. 6 in all." Show-its: "start at 3. Count on: 4, 5." / "… Count on: 4." |
| E2-19 | Polish | Unit 6 CFU show-it | **Fixed** | `TeenNumbers.tsx:69`: "Watch and listen: start at 10. Count on: 11, 12, 13, 14." (Its sibling in Check 4 still says "Count: 10, 11 …", E3-25.) |
| E2-20 | Polish | Vocabulary row 52 | **Fixed** | Row 52 is right. Row 15 quotes the old show-it (E3-26). |
| E2-21 | Polish | Bare "9." | **Fixed** | "9 dots. Take away 2. 7 are left. 9 − 2 = 7." |

Curriculum items with new words, checked too: C2-02 (carousel ends "5 and 5 make 10. That is 5 more.") fine; C2-03 (`countOnLine`, only the start colored) fine; C2-06 ("Look here. Start at the first hand. Count on.") fine; C1-10 (Look-here start partway) fine, spoken "10 ones fill every box. That is one ten." → "Start at 10. Count on. 11." … **C2-01 ("Stop at 10. How many numbers did you say?" in Practice) is in the code but the child never sees or hears it** (E3-23).

**Old findings:** Fixed 8 · Not fixed 0 · Fixed but caused a new problem 1 (E2-17).

## 1. Verdict

The words are right everywhere: Units 1, 2, 4 and 6 now say "Start at 3. Count on." the same way in every place, every spoken count ends on the answer, and all round-2 English items are fixed. **But two Majors are about what the child actually hears, not the words.** (1) Unit 2's "More come" Watch demo says "Start at 6. Count on. 7." in a 1-second beat, and the next number cuts it off, so the child likely hears "Start at 6." then "8." The first counted-on number is lost. (2) Unit 4's new Practice feedback "Stop at 10. How many numbers did you say?" never shows: K labs use the early-learner check, which answers every wrong number with "Not yet. Look at the picture and try again." before the lab's own message is looked at.

**New findings:** Blocker 0 · Major 2 · Minor 1 · Polish 3.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Unit 1 | Strong (0% over) | Strong | Strong | Strong | Strong | Strong |
| Unit 2 | Strong (0%) | OK (E3-24 "what she had") | Strong | Strong | **Weak** (E3-22) | Strong |
| Unit 3 | Strong (unchanged) | Strong | Strong | n/a | Strong | Strong |
| Unit 4 | Strong (0%; Key Idea list 9 words, fine) | Strong | Strong | n/a | OK (E3-23: feedback not reached) | Strong |
| Unit 5 | Strong (unchanged) | Strong | Strong | n/a | Strong | OK (E3-27, mixed count all / count on) |
| Unit 6 | Strong (0%) | Strong | Strong (no "frame") | n/a | Strong | Strong |
| Shared players | Strong | Strong ("1 dot.") | Strong | n/a | Strong | n/a |
| Module Test | Strong | Strong | Strong | Strong | Strong | Strong (add-to now one strategy) |
| Shell | Strong | Strong | Strong | n/a | Strong | Strong |

## 3. Findings

### Unit 2 (Word Problems)

**E3-22 · Major · The "More come" Watch demo cuts off its own first number**
- **Where:** `units/WordProblemsWithin10.tsx:181` (the Watch demo's say function), run by `diagrams/timing.ts:57–90` (`useWatch`). Seen in MK2 → Unit 2 → Explore → "More come" → Watch (the default picture, 6 + 3; it is also the first thing a new student plays, because the Check waits for it).
- **What happens:** `useWatch` speaks one line every `stepMs()` (1 s at normal speed) with `sayText`, and `sayText` → `play()` calls `stop()` first, which cancels anything still being read. Tick 1 now says **"Start at 6. Count on. 7."** (6 words, three sentences, about 3 s at rate 0.9). At 1 s tick 2 says "8." and cancels it.
- **Heard (likely):** "Start at six." → "8." → "9." The 7 is never heard, so the model count skips a number, which is the exact step Mr. Lee's decision teaches. Only b = 1 is safe (no second tick). Unit 2 is the only Watch demo with a long first line; the others say one word per tick ("Take away.", "11", "3").
- **Breaks:** grade-K.md → the voice is the text (a K child cannot read the caption); checklist §5 voice; builder → spoken step captions (a count says only the newest number, and every number is said).
- **Fix:** let the lead line finish before the count starts. Either (a) speak "Start at 6. Count on." when Watch is tapped and start the 1-a-second ticks only after it ends (the kit's `useSteps` lead-in already waits on the voice; moving this demo to a kit player or `StepSay` gets that for free), then ticks say "7." "8." "9."; or (b) give tick 1 its own longer wait. Words stay as they are: "Start at 6. Count on." → "7." → "8." → "9."

**E3-24 · Minor · "Start at what she had." (new Look here)**
- **Where:** `units/WordProblemsWithin10.tsx:37` (`LOOK.addTo.say`, the 2nd miss on CFU check 1). Same idea in the check's nudge, `:62` "Blue is what she had. Orange is new. Start at 3. Count on." (first two sentences are old; with the new ones it is now 4 sentences, 12 words).
- **Problem:** "what she had" is a hidden clause ("the thing that she had"), a later-grade structure for K, and it switches to past tense while the story says "Jen **has** 3 stickers." Unit 1 says the same thing concretely: "Start at the first group."
- **Breaks:** grade-K.md → Grammar (no embedded clauses); english-learners.md → same tense as the story, same pattern every time.
- **Rewrite:** Look here: "Look here. Start at the blue dots. Count on." Nudge (optional, shorter): "Start at 3, the blue dots. Count on." or keep "Start at 3. Count on." alone, since the colors already match the words.

### Unit 4 (Make 10)

**E3-23 · Major · The new Practice feedback "Stop at 10. How many numbers did you say?" never reaches the child (C2-01 not effective)**
- **Where:** `units/MakingTen.tsx:22` (`countOnMiss`), used as `diagnose` at `:264` and `:323`. Blocked by `shared/engine/StepProblem.tsx:244–248`: for early learners (`EarlyLearnerProvider`, which the MK2 shell uses at `MK2_AdditionSubtractionAndTeenNumbersLab.tsx:460`), a number step returns `EARLY_WRONG` ("Not yet. Look at the picture and try again.") before the `diagnose` call at `:291` is reached.
- **Seen in:** MK2 → Unit 4 → Practice → "Make 10" (any start) → type 10 (or the start number) in "6 and how many make 10?". About 3 in 4 Unit 4 Practice problems have this step, and 10 is the likeliest wrong answer after counting on.
- **Text the child gets:** "Not yet. Look at the picture and try again." Expected: "Stop at 10. How many numbers did you say?" / "6 is the start. Count on to 10."
- **Breaks:** the fix report says it is fixed; the student-facing words are not the ones reviewed. (The CFU's `why` for 10 does work; this is Practice only.)
- **Fix (code, for the fixer):** in the early-learner branch, use the step's own message first: `return numbersMatch(v, s.answer) ? ok : { ok: false, msg: s.diagnose?.(v) ?? EARLY_WRONG };`. Shared engine change; it also turns on MG1's existing K–1 diagnoses (`CountingTo120.tsx:524, 538`, `TensAndOnes.tsx:444, 478`, `TenMoreTenLess.tsx:452`), which seem to be silent for the same reason; their words should be read once it is on.

### Unit 6 (Teen Numbers)

**E3-25 · Polish · Check 4 show-it still counts without "Start at 10. Count on."**
- **Where:** `units/TeenNumbers.tsx:104` and its twin `:123`.
- **Text:** "Count: 10, 11, 12, 13. The ten comes first."
- **Problem:** every other Unit 6 count says "Start at 10. Count on: 11, 12 …" (Look here, nudge, carousel, Check 1/3 show-it now). Unchanged line, the sibling of E2-19.
- **Rewrite:** "Start at 10. Count on: 11, 12, 13. The ten comes first." (twin: "… Count on: 11, 12. …").

### Unit 5 (Fast Facts)

**E3-27 · Polish · Needs Mr. Lee's decision · Look here "Count all the dots." (noted, as asked)**
- **Where:** `units/FastFactsWithin5.tsx:38` (`LOOK.add`, 2nd miss on Check 1, e.g. "3 + 1 = ☐").
- **What I found:** Unit 5 is mixed inside itself. The Look here and the Explore "add" Watch (`:165`, "1, 2, 3, 4") count all; Practice Show me counts all ("Count the dots: 1, 2, 3, 4.", `:349`, `:419`); but the Check 1 nudge says "Look at the dots. 3, and 1 more." and its show-it counts on ("Watch and listen: 3, then 4.", `:69–74`, picture `from: p`). So a child who misses twice hears "3, then 4" and then "Count all the dots."
- **Options:** (a) leave it. Facts are within 5 and the unit is about knowing them; count all is right for K and the Look here matches the Explore picture it points at. (b) Make Unit 5 add count on like Units 1, 2, 4: Look here "Look here. Start at the first group. Count on.", Explore Watch "Start at 3. Count on." then "4." (mind E3-22's timing), Practice Show me "Start at 3. Count on: 4." My lean: (a), but change the Check 1 show-it to match it ("Watch and listen: 1, 2, 3, 4.") so the unit says one thing.

### Docs

**E3-26 · Polish · Vocabulary row 15 quotes the old show-it**
- **Where:** `_planning/Grade-K/AdditionSubtractionAndTeenNumbersLab/vocabulary.md:15`.
- **Text:** "CFU checks 1 and 4 (nudge, show-it "start at 3. 4, 5.")".
- **Rewrite:** "show-it "Start at 3. Count on: 4, 5."", and add Unit 1's carousel "Start at 4. Count on." and Unit 6's Check show-it "Start at 10. Count on: 11 …".

## 4. What's working well

- **One count-on story across four units.** "Start at 3. Count on." is word for word the same in Units 1, 2, 4 and 6: Look here, nudge, show-it, hint, Show me, Key Idea, Test hint. Unit 2's put together, take from, missing part and compare lines did not change, so "Count both colors." still means a different job.
- **Every simulated caption is right** (kit rule, every example): "1 dot." singular; Fill 9 says "Start at 9. Count on. 10! Every box is full." with no doubled 10; each Fill ends "N and M make 10. That is M more."; take away ends "9 − 2 = 7. 7 are left." / "3 − 3 = 0." / "1 is left."; teens end "One ten and 1 one." → "10 + 1 = 11." Every caption is 8 words or fewer per sentence.
- **Look-here start partway (C1-10)** opens on a full sentence ("10 ones fill every box. That is one ten."), not a bare number, then "Start at 10. Count on. 11."
- **Key Idea and hints use real numbers** ("Start at 5…", "Start at 6. Count on to 10. Is it 5 more?"). Wrong-answer lines still never say the answer.
- **Test hints** changed only the strategy words; prompts and answers are untouched, and they stay short.

## 5. Out of my lane (for the curriculum checker)

- Unit 2 Practice add-to allows a = 1, b = 9 ("Start at 1. Count on." through 10): counting on 9 from the small part. Unit 1 has the same range. Fine if intended.
- Unit 2 Practice add-to Show me hold is `holdFor(total)`; Unit 1's same line uses `holdFor(b)`.
- `PartsPlayers.tsx:22` header comment still describes the old ending order ("That is 3 more. 7 and 3 make 10."); code is right.
- E3-23 is also C2-01 (curriculum Major) and a shared-engine issue for MG1.

## 6. Guideline gaps (proposed; not edited)

- **builder `math-lab-builder.md` → Spoken step captions**, add: "A Watch demo that speaks on a fixed 1-second beat may say only one short word per beat (a number, 'Take away.'). A lead line ('Start at 6. Count on.') must finish before the first beat; use a kit player or wait on the voice. (Source: MK2 anim round 3, E3-22; all K–5 labs.)"
- **builder → Help ladder / wrong-answer messages**, add: "A K–1 number step's `diagnose` must be heard; check it in an early-learner lab by typing the trap answer. (Source: MK2 anim round 3, E3-23; K–1 band.)"
- Round-2 proposals ("1 dot." agreement; Key Idea with a real number) and the round-1 ones still wait for Mr. Lee.

## 7. What I could not check

- Real iPad speech: whether "Start at six." gets out before the cut in E3-22 (it depends on how the voice splits sentences), the "10!" intonation, and pacing of "Count on. 6.".
- E3-23 by playing it: I traced the code (early branch returns before `diagnose`); I did not type 10 in a browser.
- Real students.
