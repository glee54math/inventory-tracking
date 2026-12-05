# MG2 Unit 7 "Adding Ones to a Number": Watch step by step, English review (step round 3, last round)

- **Lab:** MG2 "Add, Take Away, and Make 10", Unit 7 only (step-by-step Watch, after `step-round-2-fixes.md`).
- **Date:** 2026-12-04. **Reviewer:** math-lab-english-checker (Claude), read-only on code.
- **Grade assessed:** 1st, as the K–1 band (first-time readers, behind 2nd graders, iPad, audio-first, English learners). Read-alone text checked against `grade-K.md`; spoken text against `grade-1.md`.
- **Scope:** (1) each round-2 English fix (M7E2-01…07); (2) the fixer's new text (`step-round-2-fixes.md` §4); (3) every Look-here line read with the step it opens; (4) a final fresh pass over all Unit 7 student text (Explore notes and steps, Check, Practice, Challenge). The Unit Test file did not change and was not re-read.
- **Script:** `node scripts/english-check.cjs --grade 1` on the unit and diagram files: 127 strings, 0 over the limit (median longest sentence 5–6 words), 8 flags, all the user-approved *whole*.
- **Real values:**
  - Watch step lists, both ways, from `fillTenSteps` (scratch esbuild bundle) for 29 pairs: the 4 Explore problems, every Check problem (52 + 4, 24 + 9, 47 + 5, 53 + 7, 4 + 58), the default "Your numbers" 25 + 9, and edge cases 30 + 5, 30 + 1, 20 + 1, 10 + 1, 10 + 9, 40 + 9, 11 + 8, 18 + 1, 45 + 1, 39 + 1, 29 + 1, 89 + 1, 81 + 9, 85 + 5, 89 + 9, 16 + 4, 15 + 9, 19 + 2, 26 + 5.
  - Practice: 1,324 generated problems (400 draws × 4 buckets × both ways, by calling the real `make()` and the pick's `onPick`), every prompt, hint, Show me, done line, named wrong-answer message (answers 0–999) and wrap-up. Reduced to 90 templates and read; then spot-read at 1, 9 and the edges.
  - Screenshots viewed: `sr2-34-5-playing-no-glow-1280.png`, `sr2-captions-38-5-30-5-30-1-1280.png`.
- **Not re-raised (for Mr. Lee):** M7E2-05 ("new stick" in the voice, "new ten" in the list), M7E1-08, and everything in `step-round-1-merged.md` "Not fixed". None got worse.

## 0. Status of round-2 English fixes

| ID | Was | Now (file:line), checked at real values | Status |
|---|---|---|---|
| M7E2-01 | "The 10 make a new ten." (heard "The ten make a new ten.") | Explore Ones-first slide step: "13 is 10 and 3. 10 ones make a new ten." / "11 is 10 and 1. …" / "18 is 10 and 8. …"; landing on a ten "10 ones make a new ten." (`BaseTenBlocks.tsx:556`). Check 3b "12 is 10 and 2. 10 ones make a new ten. How many tens now?" (`AddingTwoDigitOneDigit.tsx:182`). Practice Ones-first step 2, both forms (`:577`). No "The 10 make" left anywhere in the lab (grep). | **Fixed** |
| M7E2-02 | 34 + 5 note "No ten to fill." | "5 is not enough to fill the ten. Both ways are the same here: add the ones." (`:294`). True at every no-new-ten value, including adding 1 ("1 is not enough …"), 30 + 5 and 10 + 9 (a whole empty frame). Matches Practice's done line "34 needs 6 more. 5 is not enough." (`:486`) and the picture (6 empty boxes, 5 cubes, `sr2-34-5-playing-no-glow-1280.png`). | **Fixed** |
| M7E2-03 | Check 5 show line "start with 58 … 60." | "Watch: keep 58 whole. 2 of the 4 fill the ten. 58 + 2 = 60. 2 more is 62." (`:229`). Matches the list's steps 1 ("4 + 58. Keep the bigger number whole: 58.") and 4 ("2 of the 4 fill the ten. 58 + 2 = 60."). The last sentence is a small polish item (M7E3-01). | **Fixed** |
| M7E2-04 | Practice Show me dropped "of the 9" | "9 is 5 and 4. 5 of the 9 fill the ten. 4 are the rest." (`:505`). Plurals hold: "9 is 1 and 8. 1 of the 9 fills the ten. 8 are the rest." / "5 is 4 and 1. 4 of the 5 fill the ten. 1 is the rest." The named message one step over still drops "of" (M7E3-02). | **Fixed** |
| M7E2-05 | "new stick" voice vs. "new ten" list | unchanged (`:188`, `:579`) | **Skip** (for Mr. Lee) |
| M7E2-06 | "1 one. No new ten this time." | A whole ten first: "The 5 go in." then "No new ten this time." (30 + 5, 20 + 1, 10 + 9, 40 + 9; `BaseTenBlocks.tsx:571`). With ones: "4 and 5 make 9 ones. No new ten this time." unchanged. | **Fixed** |
| M7E2-07 | Vocabulary gaps | Rows 153 (new wording + "Never 'The 10 make a new ten.'"), 154 (Check 3b show line added, with Mr. Lee), 156 (whole-ten form), 157 (new row for the 34 + 5 note), 159 (Practice Show me, Check 5 show line). All match the code. | **Fixed** |

**Totals:** 6 Fixed, 1 Skip. 0 Not fixed, 0 caused a new problem.

## 1. Verdict

**Ready. No Blocker, Major or Minor.** Every round-2 wording fix landed and reads correctly at every value generated. The one place that taught "the ten" two ways by ear ("The 10 make a new ten.") is gone. The Explore note for 34 + 5 now uses Practice's own words. The Look-here lines and the steps they open are unchanged and still clean (§3). What is left is 3 Polish items. Each is a one-line change and none blocks the unit.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Explore Watch step captions | Strong (0% over) | Strong (plurals right at 1, 4, 9; whole-ten edge clean) | Strong | n/a | Strong | OK (4–8 steps per way) |
| Explore notes under the tabs | Strong | Strong | Strong (now Practice's words) | n/a | Strong | Strong |
| Check Look-here line + its step | Strong (12–17 words heard) | Strong | Strong | n/a | Strong | Strong |
| Check prompts, nudges, why lines, show lines | Strong | Strong | OK ("6 fill the ten" vs. "6 of the 9"; "2 more is 62") | n/a | OK ("new stick", with Mr. Lee) | OK |
| Practice (prompts, hints, Show me, wrap-up) | Strong (0% over) | Strong | OK (same "of the 9" gap in one named message) | n/a (bare equations) | Strong | OK |
| Player controls | Strong | Strong | Strong | n/a | Strong | Strong |

## 3. Look-here lines read with their steps (final check)

All 8 targets were re-found from the current lists (`fillTenStepOf` by role); none moved.

| Check | Heard (line, then the step read) | Words | View |
|---|---|---|---|
| 1 "52 + 4" | Look here. Watch the ones. / Put the ones together. | 9 | Good |
| 2 "How many more does 24 need to make 30?" | Look here. See the empty boxes. / 38 needs 2 more to make 40. | 13 | Good |
| 2c "So 24 + 9 = ?" | Look here. Watch the rest go in. / Then add the rest: 3. | 13 | Good |
| 3 "How many ones?" | Look here. Watch the ones make 10. / 8 needs 2 more to make 10. | 14 | Good |
| 3b "12 is 10 and 2. 10 ones make a new ten. How many tens now?" | Look here. Watch the new ten. / A full ten is a new ten. | 12 | Good. The prompt says "10 ones make a new ten", the step "A full ten is a new ten." Both are the unit's taught sentences (Key Idea lines 1 and 2), so not raised. |
| 3c "So 47 + 5 = ?" | Look here. Count the tens, then the ones. / 4 tens is 40. 40 and 3 is 43. | 17 | Good |
| 4 "53 + 7" | Look here. Watch the ten fill. / The 4 fill the ten. 0 are left. | 14 | Good |
| 5 "4 + 58" | Look here. Find the bigger number. / 5 + 38. Keep the bigger number whole: 38. | 14 | Good. Now matches its show line ("Watch: keep 58 whole."). |

Every sentence heard is at most 8 words. No line repeats or quotes a different step. No step states its question's answer.

## 4. Findings

### Polish

**M7E3-01 · Polish · Check 5 show line ends "2 more is 62."**
- **Where:** `units/AddingTwoDigitOneDigit.tsx:229` (Check 5 "4 + 58 = ?", show-it after the 2nd miss and when the answer is right).
- **Text / heard:** "Watch: keep 58 whole. 2 of the 4 fill the ten. 58 + 2 = 60. 2 more is 62."
- **Problem:** the line has three 2s with two meanings (the 2 that fill the ten, the 2 left over). "2 more is 62" leaves out what the 2 is added to. The same move is said "30 and 3 more is 33." in Check 2c (`:160`) and "40 and 3 more is 43." in the Practice Show me (`:530`).
- **Breaks:** english-learners.md (same sentence pattern every time); traps §1 (one number, two jobs, close together).
- **Rewrite:** "Watch: keep 58 whole. 2 of the 4 fill the ten. 58 + 2 = 60. 60 and 2 more is 62." (4 sentences, longest 6 words). Update vocabulary.md row 159 to match.

**M7E3-02 · Polish · Named message "6 fill the ten." drops "of the 9", one line after the nudge says it**
- **Where:** `units/AddingTwoDigitOneDigit.tsx:149` (Check 2b why for typing 6: "6 fill the ten. Count the rest.") and `:509` (Practice Fill-the-ten step 2 named message for typing the part that fills, e.g. "5 fill the ten. Count the rest." / "1 fills the ten. Count the rest.").
- **Problem:** the nudge or hint for the same step says "6 of the 9 fill the ten. Count the rest." (`:148`, `:504`), and the Show me and Watch step now say "of the 9" too (E2-04). This one message is the only short form left. Heard alone, "Six fill the ten" doesn't say six of what.
- **Breaks:** english-learners.md (one way to say one idea; u7 round 2 E2-06 "of" form).
- **Rewrite:** `:149` "6 of the 9 fill the ten. Count the rest."; `:509` `` `${take} of the ${n.add} ${take === 1 ? "fills" : "fill"} the ten. Count the rest.` `` (the same text as the hint, which is fine for a named message).

**M7E3-03 · Polish · "The 5 go in." is not colored on the Ones-first list (a whole ten first)**
- **Where:** `diagrams/BaseTenBlocks.tsx:1125–1153` (`capTones` has no case for the `together` role), seen in `sr2-captions-38-5-30-5-30-1-1280.png`: 30 + 5 and 30 + 1 Ones-first step 2 "The 5 go in." / "The 1 goes in." in plain black. "Your numbers" 10, 20 … 80 only (no Explore tab or Check uses it).
- **Problem:** the Fill-the-ten list's same sentence ("The 5 go in.", role `goIn`) shows the 5 in orange like the cubes. Color match is a rule for Explore text (feedback: color match + chunk by 5).
- **Rewrite (code):** add `case "together": return ones > 0 ? [] : [[n.add, "b"]];` ("Put the ones together." has no number and stays as it is).

## 5. Fresh pass: what was read, and what is clean

- **Explore notes:** "Keep the bigger number whole. Fill its ten if you can. Then add the rest." / "Add the ones first. 10 ones make a new ten." / "5 is not enough to fill the ten. Both ways are the same here: add the ones." / "The ones fill the ten. Both ways are the same here." All true at every value. The last one is a little loose at 39 + 1 (one cube added, but "the ones" means 9 + 1 together), which is fine.
- **Watch steps, every value above:** plurals and verbs right everywhere ("1 of the 9 fills", "1 more goes in", "The 1 fills the ten. 0 are left.", "1 ten and 1 more ten is 2 tens"). A whole ten first now reads "Add the ones first." / "The 5 go in." / "No new ten this time." / "3 tens is 30. 30 and 5 is 35." with no repeat. 4+ hops keep the result as its own step ("5 of the 9 fill the ten." then "25 + 5 = 30.").
- **Check:** prompts, nudges, why lines and show lines all within 8 words a sentence; no show line states a step before its picture.
- **Practice (90 templates):** no "1 ones", "1 boxes", "1 go" slips ("1 box is empty", "Keep the 1 ten too.", "Add the new ten to the 1 ten."). No named message equals the right answer (guarded at `:458`). Wrap-ups honest: "38 + 5 = 43. 10 ones made a new ten." / "34 + 5 = 39. No new ten this time." No ⭐ text in the unit.
- **Challenge:** unchanged, clean ("Take 1 back. 55 − 1 = ?").

## 6. What's working well

- The regroup sentence is now one sentence everywhere: "10 ones make a new ten." (Key Idea, notes, Watch, Check, Practice, why lines).
- Explore and Practice now say the no-new-ten idea the same way ("5 is not enough").
- All 127 strings are within the K–1 limits; the median longest sentence is 5–6 words.
- Look-here + step pairs sound like one short teacher move, 9–17 words heard.

## 7. Out of my lane

- None new. (Check 3b sends a Ones-first question to a Fill-the-ten step, 36 + 4 "A full ten is a new ten." The English holds; whether that's the right picture is a curriculum call that was made on purpose in step round 1.)

## 8. Guideline gaps

- **math-language-traps.md §2 (homophones), add** (proposed in step round 2, still not added; source: MG2 Unit 7 step round 2, 2026-12-04; scope: K–2 read-aloud labs with base-ten pictures): "*Ten* as a count and *a ten* as a stick sound the same. Don't put both in one sentence ('The 10 make a new ten.'); say '10 ones make a new ten.'" Ask user: K–2 only, or all read-aloud grades?
- **checklist.md §3, "Look-here line + jump"** (proposed in step round 1): a Look-here line names what the target step's picture does, never repeats the step's words, and never quotes a different step. All 8 pairs held for two rounds.

## 9. What I could not check

- Real iOS speech (judged from the text and how `mathSpeech` speaks numerals).
- The Look-here line then cued step with the sound on (the fixer ran headless, where speech never ends).
- I did not open a browser this round; I read two screenshots and generated all text from the code.
- Real students.
