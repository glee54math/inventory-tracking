# MK1 Counting and Cardinality: Explore moving pictures, summary (2026-12-02)

**Built** from Mr. Lee's approved mockup (`AllLabs_ExploreAnimations/mockups/mk1/`): a Watch
carousel at the top of every unit's Explore, the student's own controls under "Now you try",
"Watch first" per student in the shell.
- Unit 1: count on in a ten-frame (Start at 6, Start at 3), "Start at 57" (a new ten at 60),
  "Count by tens" 60 → 100.
- Unit 2: count, then the numeral writes itself (7; 14 with "1" for the ten); "One fewer" 4 → 3.
  New shared piece `shared/anim/NumeralTrace.tsx` (digits 0–9, strokes from the top).
- Unit 3: count 9 / 4, "9 in all.", move to a circle and recount, scatter, "Still 9."; "One more" 3 → 4.
- Unit 4: scattered groups line up, pair off, extras counted (7 and 5, 3 and 6, 5 and 5),
  "7 is more than 5." and "7 > 5".

**Rounds**
- Round 1: 6 Major (Unit 1 showed nothing past 10 though the Check asks 29 → 30 and tens;
  no Look-here pointers; older Now-you-try text far over K limits; Unit 3 moved on the wrong
  line), 13 Minor, 7 Polish → fixed.
- Round 2: 2 Major (a try-it line said "29, then 30" above "What comes after 29?"; Unit 4
  "How many MORE … than" with − / =), 16 Minor, 7 Polish → fixed.
- Round 3 (final): 1 Major (the reason heard at a twin swap described the old picture),
  9 Minor, 7 Polish → 16 fixed, 3 skipped as decided.

**Mr. Lee's decisions (2026-12-02)**
- Add "Look here" pointers to MK1's Check now (they open the matching Watch example).
- Unit 1 gets a past-a-ten example and count by tens (built as 57 → 61 and 60 → 100, to stay off
  the Check's 29/30, 21, 39–41, 50).
- Rewrite the older Now-you-try / explanation text to K English in this pass.
- Unit 4 "how many more" stays but is worded as counting the extras: "Count the dotted circles.
  How many?" / "Group A has 2 extras." (no "than", no − / =).
- Two-button check questions get twins (new numbers after the 1st miss) so "Look here" can
  come on the 2nd miss; shared KCheck gained an opt-in `twin.look`.
- Unit 4 keeps "Group A / Group B" (the mockup said blue / orange; colors unchanged).

**Open**
- Nothing seen on screen or heard: needs a real iPad (speech timing, the numeral tracing,
  the twin swap, Look-here jumps).
- Older Practice / Key Idea / Test text still over K limits, and older wording copied by the
  twins ("Tap the numeral.", "8 has more dots than 5."): MK1's full review (not started).
- Unit 1 try-it says "A new ten!" twice on a crossing (old feedback + new line).

**Rule proposals waiting for Mr. Lee** (from all three rounds; each report's last section)
- Curriculum: carousel examples together cover every idea the Check asks (K–5); compare
  carousels show the second group bigger and say FEWER once (K–2); a numeral that writes itself
  starts every stroke at the top (K–2); carousel and Practice/Test pictures share names and
  marks (K–5); a Look-here line never says an answer button's words (K–2); point each question
  to the example with the same task shape (K–5); no Explore line prints a Check question's own
  numbers (all); a twin's answer is not named by the swap line or its own Look here (K–2); the
  swap line stays true for the twin's picture (K–2); "one more" says the start, then the next
  number (K–1).
- English: the move caption plays with the motion, the "after" line once it stops (K);
  > and < spoken "is more than" / "is less than" in K, the same in signs and voice; a try-it
  line above a CFU never holds its numbers; no bare digit for a pattern ("59, then 60", K–1);
  a sign with `data-tts-say` needs a matching `aria-label` (all); twin swap reasons true for both
  pictures; a `speak` override still says the caption's instruction on the first count step.
