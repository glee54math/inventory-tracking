# MG6 Area & Perimeter: round 1 merged fix list (2026-12-05)

Sources: `round-1-curriculum.md` (C1-xx: 0 Blocker, 19 Major, 15 Minor, 3 Polish) and `round-1-english.md`
(E1-xx: 0 Blocker, 9 Major, 17 Minor, 6 Polish). Mr. Lee is away, so every call below is **Claude's call
(you were away)**. Fix everything listed, using the checkers' suggested text unless a call says otherwise.
Read both reports for the details and file:line.

**Already fixed by the lead (don't redo):** E1-01. `shared/tts/mathSpeech.ts` now reads × as "times" in
all labs, including lines 171–175.

## Fix first (Major)

| # | Findings | Fix (lead call where noted) |
|---|---|---|
| M1 | C1-01, 06, 11, 16, 21: Look here lines or their examples give the Check answer (U1 Q4, U2 Q2–Q3, U3 Q3, U4 Q3–Q4, U5 Q4) | Every Look here says *how to find* the answer, never the answer or the word to pick. Explore examples never end on a Check answer: change the Watch/tab numbers or the Check numbers so they differ. |
| M2 | C1-07, 08, 22: the unit word is given before the pick (U2 Q4 "16 square feet", U5 Q1 praise "The fence is 24 meters.", "How many square ___" prompts) | Prompts, replays and praise hold back the unit until the unit pick is done ("How much space does it cover?", "Yes! 24."). |
| M3 | C1-12, 13, 17: a picture number equals the answer (U3 Check Q2; U3 rows-tall 36% Practice / 33% Test; U4 19% and 27%) | Redraw whenever a printed number equals the asked answer. Check numbers chosen by hand. Report 0% from a loop over every generator. |
| M4 | C1-09, 23: no-picture Test kinds never practiced without a picture (U2 and U5 story and unit questions) | Add words-only Practice draws, about half of each matching kind. |
| M5 | C1-14 Unit 3: the student never chooses the cut | Bring back the plan's "choose where to cut" bucket: the student taps where to cut (any cut that gives easy rows is right), then finds both parts and adds. Not always after 5. |
| M6 | C1-18 + C1-16 Unit 4: every L comes already cut, the same way; the corner story gives away add-or-take-away | Add a step where the student picks the cut (either way is right; Practice shows both ways once afterward, per "show both strategies"). Rewrite the corner story so it doesn't say "fill in… then take away" before the Check asks. |
| M7 | C1-03, 15: a wrong Yes/No tap in U1 "No gaps" and U3 "Is the pink part right?" leaves the picture unchanged | Two-button rule: the same question stays, ✗, the show-it plays, answer again. |
| M8 | C1-04, 10: the "One more row" / "1 unit longer" steps have no picture and no Show me | Give them a picture (the added row or column drawn in) and the full help ladder. |
| M9 | E1-02 "the side marked ?" is spoken "marked what number" | "How long is the side with the ☐?" or the checker's text; ☐ on the picture to match. |
| M10 | E1-03 long/wide flips meaning (lead call) | **Use the English checker's recommendation:** "long" is the side drawn across and is never shorter than "wide" (the side going down). Unit 4 asks "How long is the pink part's top?" instead of "How wide…". The Unit 2 generator never makes long < wide. |
| M11 | E1-04 "A 4 by 6 rectangle has a corner cut off" | Don't use "by" or "cut off". Say "A rectangle is 6 long and 4 wide. One corner square is missing." or the checker's text. "Cut" keeps the one meaning: split into parts. |
| M12 | E1-05 to E1-08 | Per the English report: the U5 Test grass item gets a plain question; "How do we say…" becomes "Which words go with…?" (or the checker's text); the U3 "part 3 wide" becomes the Practice wording; the U2 story no longer prints the answer "7 feet". |
| M13 | E1-09 the U3 Show me caption is hard-coded "Leo … his" | Use the drawn student's name and pronoun ("they" if the pool has no pronoun). |
| M14 | Out-of-lane note: the U4 Check Q2 answer box is orange but the part is pink | Color-match the box to the picture part. |

## Then (Minor)
Fix all the C1 and E1 Minors using the checkers' text, including:
- the run-together "= ☐ What…" (add the period);
- "What is the area of the green part?";
- "How many rows does the pink part have?";
- the plural at 1 ("Row 1 has 1 square");
- "Which shape has more area?" when the answer can be "The same" → "Which has more area, or are they the same?";
- the Key Idea example stays off every Practice answer;
- "left" used for a place vs "what is left": use "the left part" only for a place;
- "times" for occasions → "2 more times" / "again".

## Polish
Do only the one-line items. Do the 820 Walk-around picture size from round 0 only if the fix is simple.

## Rule ideas (lead handles at wrap-up; the fixer doesn't edit rule files)
C1 rule ideas (4) and E1 rule ideas (3).

## Verification the fixer must report
- `npx tsc --noEmit -p tsconfig.app.json` (0 errors), eslint (0 errors), `npx vite build`, `node scripts/english-check.cjs --grade 3`.
- Brute force on every bucket, Test and Module Test:
  - 0 repeated questions per sitting;
  - Yes/No split 40–60%;
  - no picture number equals the asked answer (0%);
  - no unit word before the unit pick;
  - no answer before it is asked;
  - "Try one like it" never the same;
  - every generated line through `speakableText()`, with none left saying "what number" or a raw ×.
- Screenshots `screenshots/r1f-*.png` (keep them): the U3 choose-the-cut step, the U4 pick-the-cut step, a wrong two-button tap after the show-it, a "one more row" step with its picture, and a U5 unit pick before and after. Sizes 820×1180, 1180×820, 1366×768.
