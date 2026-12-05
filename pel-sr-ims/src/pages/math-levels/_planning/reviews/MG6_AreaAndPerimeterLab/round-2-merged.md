# MG6 Area & Perimeter: round 2 merged fix list (2026-12-05)

Sources: `round-2-curriculum.md` (C2-xx: 0 Blocker, 4 Major, 6 Minor, 1 Polish) and `round-2-english.md`
(0 Blocker, 0 Major, 6 Minor, 7 Polish). Majors remain, so a round 3 check follows this fix. Calls are
**Claude's call (you were away)**.

## Fix first (Major)
- **C2-01:** Choose the cut, after Show me. Once step 1 is past without a tap, use the cut-after-5 pictures, so no step has an empty picture.
- **C2-02:** every question that names a part (green, pink, teal) is asked over a picture where those parts are already filled in their colors. Covers Unit 4 Check Q1, Practice "Cut and add" (both cuts; the colors stay after the cut), "Its own side", the Stairs teal part, and Unit 4 Test `greenPartQuestion` / `ownSideQuestion`, plus the Module Test. Test pictures too, with no hints added. Color-matched words on Tests are not required (the rule is Explore, Check and Practice), but the picture parts must be colored if the question names a color.
- **C2-04:** Stairs labels show their own row numbers. Hide only the number that is asked ("☐ rows of 3"), never a stray "]" or "?". Grammar for 1 ("1 row of 3").
- **C2-08 + E2-33 (lead call):** **any cut that makes two rectangles is right** (✓, the unit teaches "any cut makes the same area"). When the cut isn't after 5, add one line after the ✓: "That works. Rows of 5 are easy to add, too." The green, pink and whole steps then use the student's own cut (both parts come from it). Note it under "made these, tell me if wrong".

## Then (Minor and the English items)
- **C2-03:** no empty "Look here" box. The Look-here target before the cut is the dashed lines on the picture (or hide the box until there's a picture).
- **C2-05, C2-06:** rebalance so no answer is above 40% ("How many rows does the pink part have?" and the Stairs right part).
- **C2-07:** Unit 4 Check Q1's Look here for the whole stops on a step that shows the method, not "20 + 6 = 26" with the answer.
- **C2-09:** the replay of the other cut keeps the colors consistent: the same part stays the same color, or the caption names the part by place.
- **English E2-34 to E2-37 and E1-18:**
  - "The stickers cover";
  - "Add the two parts for each cut.";
  - "That uses the whole left side. Green has its own side: 3." (with the real numbers);
  - "Right!" for a correct No in U1 Q2, U3 Q4, U5 Q4;
  - "What is the area of the pink part?" in the Unit 3 Test and Module Test.
- **Polish:** the English Polish items and C2 Polish, one-line changes only. Leave C1-25 and C1-27 (shared; the lead lists them).

## Verification (report in `round-2-fixes.md`)
- tsc 0 errors, eslint 0 errors, vite build, english-check.
- Brute force:
  - 0 Test repeats;
  - Yes/No 40–60%;
  - no answer above 40% in any slot;
  - 0 printed number = answer;
  - 0 unit words before the unit pick;
  - 0 part-color questions over an uncolored picture;
  - `speakableText` clean.
- Screenshots `screenshots/r2f-*.png` (keep them), at 820×1180, 1180×820 and 1366×768:
  - Choose the cut: after a non-5 cut, and after Show me;
  - Unit 4 Test green-part question;
  - Stairs step 3.
