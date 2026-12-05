# MG6 Fractions Foundations: round 2 merged fix list (2026-12-05)

Sources:
- `round-2-curriculum.md` (C2-xx): 0 Blocker, 2 Major, 8 Minor, 6 Polish.
- `round-2-english.md` (E2-xx): 0 Blocker, 2 Major, 8 Minor, 10 Polish.

Majors remain, so a round 3 check follows (the last round). Calls are **Claude's call (you were away)**.

**Already fixed by the lead (don't redo):** E2-38. `shared/components/MathText.tsx` now speaks "?/6" as "blank sixths" (it used to say "what number 6").

## Fix first (Major)
- **C2-01:** in "Land on a whole number" (Practice and Unit 3 Test), the line runs 1 or 2 wholes past the answer at random, so "the label before the end" isn't the answer.
- **C2-02:** in "A whole number?", the "8/4 = ?" step and Unit 3 Check Q1 step 3 are asked over the counted picture, with no "1 whole / 2 wholes" labels. Show the labels only as help (after a miss) or after the step.
- **E2-39:** say "more parts" one way only. The comparing-tops lines become "The parts are the same size. More blue parts make a greater fraction." (`ComparingFractions.tsx:109`, `:232`, `:368`). "More parts make smaller parts" keeps its meaning (more cuts).

## Then (Minor)
- **E2-40 (lead call from round 2):** "box" → "blank" in the 5 places listed in `round-2-english.md` and in `vocabulary.md`.
- **C2-03:** Practice answer spreads. Draw (top, bottom) from one flat list of pairs, and draw k and "how many more" evenly, so no answer the topic doesn't force is above 40%. Report the new spreads.
- **C2-04, C2-05:** no layout tells.
  - The number of bars can't predict Yes/No (aim for 40–60%).
  - Add Yes cross pairs (such as 1/2 vs 3/6) to "Same or not?".
- **C2-06:** Sam pictures, when stretched, keep thin outlines and a thin cut (scale the stroke, not the shape).
- **C2-07:** the Sam cover-count step gets a hint picture (lay the small parts on the big one).
- **C2-08:** Unit 5 Check Q4's show-it shows a fraction that is bigger. Its Look here points at an example that isn't the same numbers (decision 13).
- **C2-09:** at 820×1180 the read-aloud toolbar must not cover the Check / "Look here!" buttons. Prefer lab CSS bottom padding. Don't edit the shared ReadAloud; if a shared fix is needed, note it for the lead.
- **C2-10:** tap-the-mark targets are at least 44 px (a larger invisible hit area is fine).
- **The English Minors E2-41 to E2-47, using the checker's text:**
  - E2-41: the Watch caption about a pictured piece is reworded.
  - E2-42: the Watch Look here matches the order of the picture.
  - E2-43: the Unit 3 Key Idea is 15 words or fewer.
  - E2-44: "left over" only when something is left over.
  - E2-45: the story keeps one tense.
  - E2-46: "one" is not heard as the number.
  - E2-47: the Practice title becomes "Make the marks, then place it" or the checker's text.
- **English out-of-lane notes:**
  - Unit 2–4 Test picture screen-reader labels must not give the answer (for example "2 bars in fourths, all blue"). Fix every Test `aria-label` / `data-tts-say` that does.
  - In Unit 3 "A whole number?", Yes draws no longer show one full bar next to an empty one.
  - In Unit 5, the Sam step 1 hint no longer gives away step 2.

## Polish
Fix the C2 and E2 Polish items that are one-line changes. Leave C2-11 alone: it's the shared engine's wrong Yes/No button look, and the lead puts it on the rule page.

## Verification (report in `round-2-fixes.md`)
- tsc 0 errors, eslint 0 errors, vite build, english-check.
- Brute force:
  - 0 Test repeats;
  - Yes/No 40–60%;
  - no unforced answer above 40% in Practice or the Tests;
  - no Test picture label states the answer;
  - `speakableText` clean, with no "what number" left.
- Screenshots `screenshots/r2f-*.png` (keep them), at 820×1180, 1180×820 and 1366×768:
  - Land on a whole number;
  - "A whole number?" ask step;
  - Unit 5 Check Q4 show-it;
  - a stretched Sam picture;
  - the 820 toolbar with the Check button visible.
