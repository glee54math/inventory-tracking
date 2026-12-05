# MG2 Unit 7 "Adding Ones to a Number": Watch step by step, English review (step round 2)

- **Lab:** MG2 "Add, Take Away, and Make 10", Unit 7 only (step-by-step Watch, after `step-round-1-fixes.md`).
- **Date:** 2026-12-04. **Reviewer:** math-lab-english-checker (Claude), read-only on code.
- **Grade assessed:** 1st, as the K–1 band (first-time readers, behind 2nd graders, iPad, audio-first, English learners). Read-alone text checked against `grade-K.md`; spoken text against `grade-1.md`.
- **Scope:** (1) each round-1 English fix (M7E1-01…12); (2) all new text from either reviewer's fixes: the 5 changed Look-here lines, the changed captions, the new hop-result step (`filled`); (3) each Look-here line read together with the step it jumps to; (4) a fresh pass over all Unit 7 student text (Explore notes and controls, Check, Practice, Challenge). The Unit Test file did not change and was not re-read.
- **Script:** `node scripts/english-check.cjs --grade 1` on both files: 127 strings, 0 over the limit, 8 flags, all the user-approved *whole*.
- **Real values:** printed every Watch step list (both ways) with a scratch esbuild bundle of `fillTenSteps` for the 4 Explore problems, every Check problem (52 + 4, 24 + 9, 47 + 5, 53 + 7, 4 + 58), the default "Your numbers" 25 + 9, and edge cases 30 + 5, 30 + 1, 10 + 9, 39 + 1, 81 + 9, 89 + 9, 16 + 4, 15 + 9, 19 + 2, 26 + 5. Screenshots `sr1-all-steps-38-5-colors-1280.png` and `sr1-24-9-show-split-result.png` viewed.
- **Not re-raised (for Mr. Lee in the merged file):** M7E1-08 (Look-here lines don't name their problem), M7C1-04/-05/-09/-10/-11. None got worse.

## 0. Status of round-1 English fixes

| ID | Was | Now (file:line) | Status |
|---|---|---|---|
| M7E1-01 | "Look here. Watch the ten fill." landed where nothing fills | "Look here. See the empty boxes." → "38 needs 2 more to make 40." (`AddingTwoDigitOneDigit.tsx:65`). During the line the picture holds 38 with 2 empty boxes, so the line is true before the marks appear. | **Fixed** |
| M7E1-02 | Look-here line = the step's words | "Look here. Watch the rest go in." → "Then add the rest: 3." (`:66`). The 3 cubes hop in during that step. | **Fixed** |
| M7E1-03 | Line quoted step 1, landed on step 2 | "Look here. Watch the ones make 10." → "8 needs 2 more to make 10." (`:67`). The 2 cubes hop in and the frame fills. | **Fixed** |
| M7E1-04 | 36 + 4: two steps said one move, the first before it happened | One step: "The 4 fill the ten. 0 are left." (`BaseTenBlocks.tsx:518–519`); adding 1: "The 1 fills the ten. 0 are left." Same words as the Practice Show me (`AddingTwoDigitOneDigit.tsx:514`). The Check 4 Look here ("Watch the ten fill.") now lands where the ten fills. | **Fixed** |
| M7E1-05 | "3 more." fragment | "3 more go in." / "1 more goes in." (`BaseTenBlocks.tsx:550`), also the Check 3 show line (`AddingTwoDigitOneDigit.tsx:177`) and the Practice Show me (`:562`). | **Fixed** |
| M7E1-06 | 5 + 38 never said | "5 + 38. Keep the bigger number whole: 38." / "5 + 38. Start with the bigger number: 38." (`BaseTenBlocks.tsx:498`), 9 words, colored like the boxes (`:1129`). | **Fixed** (see M7E2-03 for the Check 5 show line, which now plays over this step) |
| M7E1-07 | 30 + 5: "5 ones." twice | Step 2 "The 5 go in." (`:568`); step 3 "5 ones. No new ten this time." | **Fixed** (edge case 30 + 1, see M7E2-06) |
| M7E1-08 | Look-here lines don't name their problem | unchanged | **Skip** (for Mr. Lee) |
| M7E1-09 | "Start with" then "Keep … whole" | "Look here. Find the bigger number." (`AddingTwoDigitOneDigit.tsx:72`) | **Fixed** |
| M7E1-10 | "Tens, then ones." no verb | "Look here. Count the tens, then the ones." (`:68`) | **Fixed** |
| M7E1-11 | "10 of them make a new ten." | "13 is 10 and 3. The 10 make a new ten." (`BaseTenBlocks.tsx:556`) | **Fixed, but caused a new problem**: heard aloud it is "The ten make a new ten." (M7E2-01). That was my own round-1 rewrite. |
| M7E1-12 | Vocabulary list behind | Unit 7 rows updated: merged step, "3 more go in.", Look-here lines with targets, player buttons, the `filled` split (vocabulary.md rows 144–168). | **Fixed** (small gaps, M7E2-07) |

**Totals:** 10 Fixed, 1 Fixed but caused a new problem, 1 Skip. 0 Not fixed.

## 1. Verdict

**Ready. No Blocker or Major.** Every round-1 fix landed. Each Look-here line now names what its step's picture does. None of them repeats the step or states the question's answer. Every line plus its step is 3–4 short sentences (12–17 spoken words). The new hop-result step ("5 of the 9 fill the ten." then "25 + 5 = 30.") reads cleanly. What is left is 4 Minor and 3 Polish. The biggest is a fix that sounds wrong when spoken. "The 10 make a new ten." is heard as "The ten make a new ten.", so *ten* means two things in five words and the verb sounds wrong. The unit already says "10 ones make a new ten." everywhere else.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Explore Watch step captions | Strong (0% over; longest 12 words in 2 sentences) | OK ("1 one." edge case) | Strong | n/a | OK ("The 10 make a new ten.") | OK (4–8 steps per way) |
| Explore notes under the tabs | Strong | Strong | OK ("No ten to fill" vs. Practice) | n/a | Strong | Strong |
| Check Look-here line + its step | Strong (12–17 words heard, 3–4 sentences) | Strong | Strong | n/a | Strong (no repeats or mismatches left) | Strong |
| Check prompts, nudges, show lines | Strong (0% over) | OK ("60." fragment) | OK ("start with" vs. "keep whole"; "new stick" vs. "new ten") | n/a | OK | OK |
| Practice (prompts, hints, Show me) | Strong (0% over) | Strong | OK (same "new stick" pair) | n/a (bare equations) | OK (Show me said ≠ listed in one step) | OK |
| Player controls | Strong | Strong | Strong | n/a | Strong | Strong |

## 3. Findings

### Minor

**M7E2-01 · Minor · "The 10 make a new ten." is heard as "The ten make a new ten."**
- **Where:** `diagrams/BaseTenBlocks.tsx:556` (Ones-first `slide` step, every problem with ones left over: 38 + 5, 5 + 38, "Your numbers" 25 + 9, the Check 3b show-it list); `units/AddingTwoDigitOneDigit.tsx:182` (Check 3b prompt "12 is 10 and 2. The 10 make a new ten. How many tens now?"); `:575` (Practice Ones-first step 2 prompt).
- **Heard:** "Thirteen is ten and three. The ten make a new ten." A listener can't hear the numeral, so *the ten* (10 cubes) and *a new ten* (a stick) sound like the same word. "The ten make" also sounds like a grammar slip ("the ten makes"). This is the step that teaches the regroup, so it is the one place the meaning must be clear. In round 1 I suggested this wording to match the Check, but the Check line had the same problem.
- **Breaks:** traps §2 (homophones/look-alikes by ear) and §1 (one word, two meanings in one sentence); english-learners.md "same sentence pattern every time". The Key Idea (`:747`), the Ones-first note (`:263`), the landing-on-a-ten step (`BaseTenBlocks.tsx:556`) and the Check why line (`:198`) all say "10 ones make a new ten."
- **Rewrite:** use the unit's own sentence in all three places:
  - `BaseTenBlocks.tsx:556`: `` `${sum} is 10 and ${rest}. 10 ones make a new ten.` `` ("13 is 10 and 3. 10 ones make a new ten.")
  - `AddingTwoDigitOneDigit.tsx:182`: "12 is 10 and 2. 10 ones make a new ten. How many tens now?"
  - `:575`: `` `${sum} is 10 and ${rest}. 10 ones make a new ten. How many tens now?` `` (the rest-0 form, "10 of the ones make a new ten.", can stay or match: "10 ones make a new ten. How many tens now?")
  - Update vocabulary.md row 153.

**M7E2-02 · Minor · 34 + 5 note "No ten to fill." disagrees with Practice**
- **Where:** `AddingTwoDigitOneDigit.tsx:292`, the read-aloud note under the one picture for a problem with no new ten (34 + 5; "Your numbers" like 25 + 4 or 30 + 5).
- **Text:** "No ten to fill. Both ways are the same here: add the ones."
- **Problem:** there *is* a ten to fill; the ones just can't fill it. In Practice a student who picks Fill the ten for the same kind of problem is asked "How many more does 34 need to make 40?" and told "34 needs 6 more. 5 is not enough." (`:484`) and "The ten is not full." (`:542`). The Explore note teaches the opposite idea right before Practice.
- **Breaks:** checklist §3 "Text vs. picture" (the frame with empty boxes is on screen); english-learners.md (one way to say one idea in a unit).
- **Rewrite:** `` `${add} is not enough to fill the ten. Both ways are the same here: add the ones.` `` (first sentence 8 words; "5 is not enough to fill the ten." Practice's own words). It stays true at 30 + 5 and for adding 1.

**M7E2-03 · Minor · Check 5 show line says "start with" and "60." over a list that says "Keep … whole"**
- **Where:** `AddingTwoDigitOneDigit.tsx:229` (Check 5 "4 + 58 = ?", show-it after the 2nd miss and when the answer is right). It now plays over the 7-step Fill-the-ten list. That list starts "4 + 58. Keep the bigger number whole: 58." (M7E1-06).
- **Heard / listed:** "Watch: start with 58. 2 of the 4 fill the ten. 60. 2 more is 62." The voice says *start with* while step 1 on screen says *keep … whole*. The round-1 fix (M7E1-09) took this exact pair out of the Look here. "60." is a one-word fragment, and the list says "58 + 2 = 60."
- **Breaks:** english-learners.md (one word per idea; the Fill-the-ten way says "keep whole", u7 round 3 E3-04); grade-K.md (one idea per sentence, not a fragment).
- **Rewrite:** "Watch: keep 58 whole. 2 of the 4 fill the ten. 58 + 2 = 60. 2 more is 62." (4 sentences, none over 7 words, matching the list's steps 1, 4 and 7.)

**M7E2-04 · Minor · Practice Show me says one thing, the step list under it another**
- **Where:** `AddingTwoDigitOneDigit.tsx:503` (Practice Fill-the-ten step 2 Show me, ones left over). With the step player, its picture lists the steps from `gap` to `filled`.
- **Heard vs. listed (25 + 9):** heard "9 is 5 and 4. 5 fill the ten. 4 are the rest." Listed "9 is 5 and 4. | 5 of the 9 fill the ten. | 25 + 5 = 30." The voice drops "of the 9", which the hint one line up uses (`:502`, "5 of the 9 fill the ten. Count the rest."). Since the 4+ hop split, the listed "25 + 5 = 30." is never said.
- **Breaks:** english-learners.md (same pattern every time; u7 round 2 E2-06 "of" form).
- **Rewrite:** `` `${n.add} is ${take} and ${rest}. ${take} of the ${n.add} ${take === 1 ? "fills" : "fill"} the ten. ${rest} ${rest === 1 ? "is" : "are"} the rest.` `` ("9 is 5 and 4. 5 of the 9 fill the ten. 4 are the rest.")

### Polish

**M7E2-05 · Polish · "new stick" in the voice, "new ten" in the list**
- **Where:** `AddingTwoDigitOneDigit.tsx:188` (Check 3b show line "Watch: 10 ones make a new stick. 4 tens and 1 more ten is 5 tens.") and `:577` (Practice Ones-first step 2 Show me). Both now play over a list whose step says "… make a new ten."
- **Rewrite:** "Watch: 10 ones make a new ten. 4 tens and 1 more ten is 5 tens." (`:188`), and the same start at `:577`. *Ask user* only if "new stick" is kept on purpose to name the picture (vocabulary.md row 154); if kept, keep it in both places and add the Check 3b line to that row.

**M7E2-06 · Polish · "1 one. No new ten this time." sounds like a stutter**
- **Where:** `BaseTenBlocks.tsx:570` (Ones-first `onesAll` step when the first number is a whole ten). "Your numbers" 10, 20 … 80 with Add = 1.
- **Heard:** "The 1 goes in." then "One one. No new ten this time." "5 ones." (30 + 5) is also a bare phrase.
- **Rewrite:** when the first number has 0 ones, the step before already names the count ("The 5 go in."), so say only `"No new ten this time."` here. Or use `` `Now there ${add === 1 ? "is 1 cube" : `are ${add} ones`}. No new ten this time.` ``.

**M7E2-07 · Polish · Vocabulary list small gaps**
- **Where:** `_planning/Grade-1/AdditionAndSubtractionWithin20Lab/vocabulary.md` rows 153–157.
- **Update:** row 154 "new stick" also appears in the CFU Q3 "How many tens now?" show line (or drop the row if M7E2-05 is applied). Row 153 should follow M7E2-01. Row 156 should follow M7E2-06. Add the 34 + 5 note (M7E2-02) to the "No new ten this time" row or its own row: "… is not enough to fill the ten."

## 4. Look-here lines read with their steps

| Check | Heard (line, then the step read) | Words | View |
|---|---|---|---|
| 1 "52 + 4" | Look here. Watch the ones. / Put the ones together. | 9 | Good |
| 2 "How many more does 24 need to make 30?" | Look here. See the empty boxes. / 38 needs 2 more to make 40. | 13 | Good. The boxes are on screen while the line plays; the step marks them. Does not say 6. |
| 2c "So 24 + 9 = ?" | Look here. Watch the rest go in. / Then add the rest: 3. | 13 | Good. "Then" right after a jump is a little loose, but it reads as "watch, then add". No change needed. |
| 3 "How many ones?" | Look here. Watch the ones make 10. / 8 needs 2 more to make 10. | 14 | Good. "make 10" twice is an echo, not a repeat (line = what to watch, step = how). |
| 3b "How many tens now?" | Look here. Watch the new ten. / A full ten is a new ten. | 12 | Good |
| 3c "So 47 + 5 = ?" | Look here. Count the tens, then the ones. / 4 tens is 40. 40 and 3 is 43. | 17 | Good. The line names the order the step then follows. |
| 4 "53 + 7" | Look here. Watch the ten fill. / The 4 fill the ten. 0 are left. | 14 | Good. The ten now fills in this step. |
| 5 "4 + 58" | Look here. Find the bigger number. / 5 + 38. Keep the bigger number whole: 38. | 14 | Good. The picture holds "5 + 38" unswapped during the line, so the child can find it, then the voice answers. |

Every sentence heard is at most 8 words. No line repeats or quotes a different step. No step states its question's answer (the tabs' numbers differ from every Check answer).

## 5. New captions checked at real values

- "5 of the 9 fill the ten." then "25 + 5 = 30." (25 + 9), "6 of the 9 …" / "24 + 6 = 30." (Check 2b show-it), "4 of the 5 fill the ten." / "26 + 4 = 30.": correct plurals; the result is its own sentence, said after the hops. 2–3 hops keep "2 of the 5 fill the ten. 38 + 2 = 40." (12 words, two sentences of 7 and 5). 1 hop: "1 of the 9 fills the ten. 89 + 1 = 90." Correct.
- "The 4 fill the ten. 0 are left." / "The 7 fill the ten. 0 are left." / "The 1 fills the ten. 0 are left.": correct at 1, 4, 7, 9.
- "3 more go in." / "1 more goes in." / "8 more go in.": correct.
- "5 + 38. Keep the bigger number whole: 38." / "4 + 58. Start with the bigger number: 58.": 9 words, colored.
- "The 5 go in." / "The 1 goes in." / "The 9 go in.": correct.
- "10 ones make a new ten." (landing on a ten, Ones first): good, and the model for M7E2-01.

## 6. What's working well

- All 127 strings are within the K–1 limits. The median longest sentence is 5–6 words.
- The Look-here + step pairs now sound like one short teacher move ("watch this", then the step) rather than a stutter.
- The 36 + 4 list is shorter (5 steps), and its words match the Practice Show me and the Check 4 show-it exactly.
- Singular and plural forms hold at every edge value checked (adding 1, landing on a ten, 1 cube filling the ten, 89 + 9).
- The caption numbers are colored to match the picture (`sr1-all-steps-38-5-colors-1280.png`).

## 7. Out of my lane

- Check 3 "How many ones?" (answer 12): the Look here plays only the `make10` step (38 + 5 Ones first step 2) and then pauses. The step that shows the total of the ones ("8 + 5 = 13 ones.") is two steps later and is not played. Curriculum checker: is one step enough here?
- The fixer's note "a stray tap during the first example pauses it and keeps the Check locked" (step-round-1-fixes.md §6) affects K–1 children, who tap often. It's a curriculum/UX call.

## 8. Guideline gaps

- **math-language-traps.md §2 (homophones), add** (source: MG2 Unit 7 step round 2, 2026-12-04; scope: K–2 read-aloud labs with base-ten pictures): "*Ten* as a count and *a ten* as a stick sound the same. Don't put both in one sentence ('The 10 make a new ten.'); say '10 ones make a new ten.'"
- **checklist.md §3, "Look-here line + jump"** (proposed in round 1, still not added): this round shows that the rule works. All 8 pairs are now clean.

## 9. What I could not check

- Real iOS speech, especially "The 10 make a new ten." and "1 one." (I judged them from the text and from how `mathSpeech` speaks numerals).
- The timing of the Look-here line, then the cued step, with the sound on (the fixer checked it with the sound off only).
- I did not open a browser this round. I viewed two screenshots.
- Real students.
