# MK2 Units 2, 3, 5 Explore moving pictures: English review, round 3 (final re-review)

- **Lab:** MK2 Addition, Subtraction and Teen Numbers (Units 2, 3, 5 moving pictures, plus every line changed by the round 2 fixes and Mr. Lee's Check 4 request)
- **Round:** 3 (anim2) · **Date:** 2026-12-02
- **Grade assessed:** Kindergarten (non-readers, iPad, audio-first). There is no younger grade file, so the K limits apply to everything: spoken sentences of 8 words or fewer, one idea each, nothing the child has to read.
- **Inputs:** `anim2-round-2-merged.md` (Mr. Lee's request: Check 4 "how many more" step + the Explore compare example counts the extras), `anim2-round-2-fixes.md`, my `anim2-round-2-english.md`.
- **Code read:** `units/WordProblemsWithin10.tsx` (Check 4 `howManyMore`, `ExtrasRows`, WatchCarousel, missing-part Practice, Key Idea), `diagrams/StoryPlayers.tsx` (`CompareStepPlayer`, `compareExtrasStep`, `JoinStoryPlayer` together mode), `units/DecomposingNumbers.tsx`, `units/FastFactsWithin5.tsx`, `shared/anim/ExploreCarousel.tsx` (`moreSpots`), `shared/anim/PartsPlayers.tsx` (`takeSteps`), `shared/anim/voice.tsx` (`spokenCaption`), `shared/components/KCheck.tsx` (follow-up steps), `_planning/Grade-K/AdditionSubtractionAndTeenNumbersLab/vocabulary.md`.
- **How the voice was checked:** I copied the kit's `spokenCaption` rule (voice.tsx) into a scratch script, rebuilt each player's step list from the code (before caption, `speak` overrides, the `lookFrom` start), dropped repeats as StepSay does, and ran every spoken line through the real `speakableText` (mathSpeech.ts, bundled with esbuild).
- **Script pass:** `node scripts/english-check.cjs --grade K` on the 5 changed files: 164 strings, **0% over the length limit** (median longest sentence 4 words). 4 flags: "N has how many more than N?" (Mr. Lee's own wording, kept by his decision), "Whose row is longer?" ×2 and "How many in all?" (older lines, kept in earlier rounds).

## What the child hears now (simulated)

| Example | Heard, in order |
|---|---|
| Unit 2 · Who has more? (Play) | "Zoe has 7. Ben has 4." "Line them up." "1." "2." "3." "4." "Look at the extras. Zoe has more." "Count the extras. 1." "2." "3." "Zoe has 3 more." |
| Unit 2 · Who has more?, **Look here from Check 4's step** (`u2-extras`, starts at step 5) | "Look here. Count the extras." then "Look at the extras. Zoe has more." "Count the extras. 1." "2." "3." "Zoe has 3 more." |
| Unit 2 · Two colors | "6 are blue. 3 are orange." "Start at 6. Count on." "7." "8." "9." "6 plus 3 equals 9." |
| Unit 5 · Take away (now 3 − 1) | "3 dots." "Take away 1." "Count the dots left. 1." "2." "3 minus 1 equals 2. 2 are left." |
| Unit 2 · Check 4 step (Mia 5 / Theo 3) | Prompt "Mia has how many more than Theo?" · miss: "Look at the extras. Count them." (extras ringed) · typed 5: "That is all of Mia's. Count just the extras." · typed 3: "That is Theo's. Count Mia's extras." · typed 8: "Don't add. Count the extras." · show: "Count the extras: 1, 2." · right: "Yes! Mia has 2 more." · Look here: "Look here. Count the extras." |
| Unit 2 · Check 4 twin (Ana 8 / Leo 2) | "Ana has 8. Leo has 2. Who has more?" → "Ana has how many more than Leo?"; why 8 / 2 / 10 and show "Count the extras: 1, 2, 3, 4, 5, 6." in the same pattern; "Yes! Ana has 6 more." |

Every count says only the newest number. Every caption is 1 to 7 words. The compare play's last line, "Zoe has 3 more.", comes right after "3.", so the child hears the count become the answer.

## 0. Status of last round's English fixes

| ID | Was | Status | Checked at |
|---|---|---|---|
| E2-08 | Key Idea "More come, or two colors? Start at the blue." (hidden *if*) | **Fixed.** "Listen to the story. Look at the picture. To add, start at the blue dots. Count on. To take away, count the dots left. To find who has more, line them up. Look at the extras." The either/or question is gone. The new "who has more" line has a small new item: E3-14 (Polish). | WordProblemsWithin10.tsx:696 |
| E2-09 | Two colors "6 blue. 3 orange." | **Fixed.** Caption "6 are blue. 3 are orange." (is/are by number); key line "6 are blue. 3 are orange. Start at 6. Count on. 6 + 3 = 9." Same pattern as Check 3, the try-it and Practice. (vocabulary.md still quotes the old line: E3-17.) | StoryPlayers.tsx:127; WordProblemsWithin10.tsx:251 |
| E2-10 | Check 3 why "Count on the 3 orange too." | **Fixed.** "That is the blue. Start at 4. Count on." Matches `why[3]` and the nudge; does not state 7. | WordProblemsWithin10.tsx:157 |
| E2-11 | Missing-part Show me "That is 4 orange." | **Fixed.** "Start at 3. Count on: 4, 5, 6, 7. 4 are orange." (b = 1: "1 is orange."). | WordProblemsWithin10.tsx:578 |
| E2-12 | U3 Look here "Count the other part." | **Fixed.** "Look here. Count the orange dots." Same words as the lit spot and the Check nudge. | DecomposingNumbers.tsx:33 |
| E2-13 | U3 "4" key line had no ending | **Fixed.** "4 is 3 and 1. 4 is 2 and 2. 4 is 1 and 3. Many ways make 4!" Matches the play and the "8" line. | DecomposingNumbers.tsx:209 |
| (round 2 Out of my lane) Two colors before frame | Orange dots slid in, like "More come" | **Fixed** (from the code): `inside = kind === "together" \|\| …`, so the before frame and every replay start with both colors in the box. Not seen in a browser. | StoryPlayers.tsx:206 |

**7 of 7 Fixed, 0 Not fixed, 0 caused a new problem** (E2-08's new wording has one Polish note, E3-14, not a regression).

Other new or changed text from this round, also checked:

| Item | New text | English verdict |
|---|---|---|
| Mr. Lee's request: Check 4 step | Prompt "Mia has how many more than Theo?" | **Kept, Mr. Lee's own wording.** It is a compare question with "than" (grade-K.md lists compare problems and longer *than* sentences as "not yet"), but it is asked only after the child has picked Mia, over rows already lined up, and the answer is reached by counting visible extras. 7 words; the voice reads it cleanly. No finding. |
| Check 4 nudge | "Look at the extras. Count them." | Good. The miss rings the extras, so "the extras" points at something on screen. "Them" points back to the sentence just before (fine at 2 short sentences). |
| Check 4 why (5 / 3 / 8) | "That is all of Mia's. Count just the extras." · "That is Theo's. Count Mia's extras." · "Don't add. Count the extras." | Good, short, never states 2. Small wording note: E3-15 ("Mia's" / "Theo's" with no noun). |
| Check 4 show / praise | "Count the extras: 1, 2." · "Yes! Mia has 2 more." | Good. The praise is the same sentence shape as the Explore ending "Zoe has 3 more." |
| Twin (Ana 8 / Leo 2) | Same lines with Ana / Leo, 8, 2, 10; answer 6 | Good. Names match the pronoun-free lines; 6 is not another Check answer (5, 4, 7). |
| Look here | "Look here. Count the extras." → plays from "Look at the extras. Zoe has more." | Good. The child hears "extras" three times in about 4 seconds, all pointing at the ringed dots. The play reaches the count within about 3 s. |
| Explore compare ending | "Count the extras. 1." "2." "3." "Zoe has 3 more." | Good. Only the newest number is spoken after the first; "Look at the extras. Zoe has more." is kept before it, as asked. |
| Compare key line | "Line them up. Zoe has more. Zoe has 3 more." | OK; skips the step the Look here names. E3-16 (Polish). |
| Missing part (C2-01) | Hint "Start at 3. Count on to 7 on your fingers."; diagnose "7 is all of them. How many are orange?" / "3 are blue. How many are orange?" (a = 1: "1 is blue. …") | Good. Two "on"s in the hint, but it is the lab's set pattern (Unit 6 "Start at 10. Count on to 16 on your fingers."), so I keep it. The diagnose lines name what the typed number is, then re-ask, without stating the answer. |
| Unit 5 take away | "3 dots. Take away 1. 3 − 1 = 2." | Good; follows the play. (The play itself ends "2 are left."; the key line stops at the equation, as the round 2 Unit 5 line did. Fine.) |

## 1. Verdict

**Ready.** No Blocker, Major or Minor. All 7 round 2 English items are fixed, and Mr. Lee's new "how many more" step and the Explore ending use short, picture-pointing lines that match each other ("Count the extras." → "Mia has 2 more." / "Zoe has 3 more."). Four Polish notes remain, none of which would stop a child who knows the math.

## 2. Scorecard

| Part | Length | Grammar | Vocabulary | Word problems | Voice | Screen load |
|---|---|---|---|---|---|---|
| Unit 2 carousel (More come, Some go, Two colors, Who has more?) | Strong (0% over) | Strong | Strong | Strong | Strong | OK |
| Unit 2 Check 4 + its step and twin | Strong (0% over) | OK (E3-15) | Strong | OK (compare stretch, Mr. Lee's decision) | Strong | OK |
| Unit 2 Check 3, missing-part Practice, Key Idea | Strong (0% over) | OK (E3-14) | Strong | Strong | Strong | OK (Key Idea is now 8 short sentences) |
| Unit 3 carousel + Look here | Strong (0% over) | Strong | Strong | n/a | Strong | Strong |
| Unit 5 carousel | Strong (0% over) | Strong | Strong | n/a | Strong | Strong |
| StoryPlayers.tsx / ExploreCarousel.tsx | Strong (0% over) | Strong | Strong | n/a | Strong | OK |

## 3. Findings

### Unit 2: Story problems

**E3-14 · Polish · Key Idea "To find who has more, line them up." hides a question inside a sentence**
- **Where:** `units/WordProblemsWithin10.tsx:696` (`keyIdea`). App: MK2 → Unit 2 → the Key Idea box (read aloud).
- **Text:** "Listen to the story. Look at the picture. To add, start at the blue dots. Count on. To take away, count the dots left. To find who has more, line them up. Look at the extras."
- **Why:** "To find who has more" puts a question ("who has more") inside a *to*-clause, inside a sentence that then gives an order: two clauses and an embedded question (grade-K.md → Grammar "not yet: two clauses in one sentence"). "To add, …" and "To take away, …" are easier because each names one action word the child knows from buttons. The box is also now 8 sentences (about 35 words) in one breath, the longest Key Idea in the unit.
- **Breaks:** grade-K.md → Grammar "not yet"; Limits "one idea".
- **Rewrite:** "… To take away, count the dots left. Who has more? Line them up. Look at the extras." "Who has more?" is the button label and the Check question the child already knows, used as a name for the next two lines (one choice, not the either/or of E2-08). Optional, to shorten: drop "Look at the picture." (each line after it already points at the picture).

**E3-15 · Polish · Check 4 why lines say "all of Mia's" / "Theo's" with no noun**
- **Where:** `units/WordProblemsWithin10.tsx:81–82` (`howManyMore` `why`). App: MK2 → Unit 2 → Check 4 → pick Mia → type 5 (or 3). Twin: type 8 (or 2).
- **Text:** "That is all of Mia's. Count just the extras." · "That is Theo's. Count Mia's extras."
- **Why:** "Mia's" and "Theo's" stand for "Mia's apples" / "Theo's apples", a word the child has to fill in from three sentences back (grade-K.md → "pronouns that point back to an earlier sentence"; the same thing for a bare possessive). The twin story never names a noun at all ("Ana has 8. Leo has 2."), so "all of Ana's" has nothing to point back to. The child is looking at rows, so "row" is the word on screen; the Pick question's own hint already says "Whose row is longer?".
- **Rewrite** (same length, still does not state the answer): "That is all of Mia's row. Count just the extras." · "That is Theo's row. Count Mia's extras." (Twin: "That is all of Ana's row." · "That is Leo's row.") Generated from `${more}` / `${less}`, so one change covers both.

**E3-16 · Polish · The compare key line skips "Count the extras", the step the new Look here names**
- **Where:** `units/WordProblemsWithin10.tsx:260` (WatchCarousel compare `say`). App: MK2 → Unit 2 → Explore → Watch → "Who has more?" (the line under the picture; it is the Look-here key line).
- **Text:** "Line them up. Zoe has more. Zoe has 3 more."
- **Why:** Check 4's Look here says "Look here. Count the extras." and lights this example; the line under the picture then says "Zoe has more. Zoe has 3 more." with no "count". The other key lines follow the play step by step (E1-06), which here goes line up → extras → count → answer.
- **Breaks:** english-learners.md → the same wording for one idea each time.
- **Rewrite:** "Line them up. Zoe has more. Count the extras. Zoe has 3 more." (4 sentences, 2–4 words each.)

### Docs

**E3-17 · Polish · vocabulary.md still quotes the old Two colors and missing-part lines**
- **Where:** `_planning/Grade-K/AdditionSubtractionAndTeenNumbersLab/vocabulary.md:35` ("both colors / the rest" row).
- **Text:** "… \"6 blue. 3 orange.\" …" and "missing part \"Start at 3. Count on to 7.\""
- **Now in the lab:** "6 are blue. 3 are orange." (E2-09) and "Start at 3. Count on to 7 on your fingers." / Show me ending "4 are orange." (C2-01, E2-11).
- **Rewrite:** update the two quotes to match. (Round 2's fix list asked for the first; it was missed.)

### Unit 3: Break apart
No new findings. "Look here. Count the orange dots." and "Many ways make 4!" are in and match the plays.

### Unit 5: Fast facts
No new findings. 3 − 1 is heard as "3 dots." "Take away 1." "Count the dots left. 1." "2." "3 minus 1 equals 2. 2 are left." The Look here ("Look here. Count the dots left.") now lands on a count with two numbers, as intended.

### Checked and kept
- "Mia has how many more than Theo?" / "Ana has how many more than Leo?": Mr. Lee's wording; kept as asked (see the table above and Guideline gaps).
- "Don't add. Count the extras.": "add" is taught in this unit's "Add, or take away?" step; the contraction is everyday speech.
- "Count just the extras.": "just" = "only" in everyday K speech; fine.
- Missing-part hint "Count on to 7 on your fingers.": two "on"s, but it matches Unit 6 and the Unit 2 Practice pattern Mr. Lee chose (C2-01).
- The Look-here voice says "Count the extras." and the play's next lines are "Look at the extras. Zoe has more." "Count the extras. 1." Repeating "extras" three times is helpful here, not wordy.
- No Explore number is a Check 4 answer (Zoe/Ben 3 extras vs. Mia 2, Ana 6).

## 4. What's working well
- The new step reads like the rest of the Check: one short question, a nudge that points at the ringed extras, three wrong-answer lines that each name what the typed number is, never the answer.
- One idea has one set of words everywhere: "Line them up." → "Look at the extras." → "Count the extras." → "*Name* has *N* more." in the Explore play, the Check step, the Look here, and the optional Challenge's Show me ("Count the extras: …").
- The spoken-caption rule works on the new count: "Count the extras. 1." then just "2." "3.", with no repeated lines.
- All 7 round 2 English items were fixed as written.

## 5. Out of my lane
- **Unit 5 Take away's answer is 2,** and the second Check set asks 1 + 1 = 2 (doubles). Different Look-here spot (Same two), so low risk; the fixer's comment lists only the facts and their turnarounds, not answers.
- **Check 4 twin show-it counts 6 extras.** The show text "Count the extras: 1, 2, 3, 4, 5, 6." is read as one line while `useCountAlong` numbers the dots one a second; I could not check whether the voice and the numbers stay together on an iPad.
- Practice "Who has more?" still never asks how many more (D1, noted by the fixer). The Check step is now the only place a child must answer it.

## 6. Guideline gaps
- **grade-K.md, Word problems, after "Not yet: … compare problems." add:** "Exception (Mr. Lee, MK2 Unit 2 Check 4, 2026-12-02; K only): 'Mia has how many more than Theo?' may be asked as a follow-up step after 'Who has more?', over lined-up rows, answered by counting the visible extras. Not in Practice buckets or Tests."
- **grade-K.md, Grammar "Not yet", add:** "A *to*-clause that holds a question ('To find who has more, line them up.') is two clauses. Name the idea first, then the action: 'Who has more? Line them up.' (from MK2 anim2 round 3, 2026-12-02; K–1)"
- My round 1 and round 2 proposals (checklist.md Voice row; Look-here starts row; *count on* with an object; either/or as a rule) are still waiting for Mr. Lee.

## 7. What I could not check
- Real iPad speech and timing, including the Look-here jump to step 5 of the compare play and the twin's 6-count show-it.
- The Check 4 step's picture (lined up / ringed / numbered extras) and the Two colors before frame in a real browser: read from the code only.
- Real Kindergarten listeners.

**Counts this round:** 0 Blocker · 0 Major · 0 Minor · 4 Polish (E3-14 to E3-17). Last round: 7 Fixed · 0 Not fixed · 0 caused a new problem.
