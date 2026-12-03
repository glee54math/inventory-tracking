# MG2 Units 1–6: Explore "Watch" side-by-side plan (approved by Mr. Lee 2026-12-03)

Plan page: https://claude.ai/artifact/GwMA1h55qeTgLehajj3bMr (his answers below override it).
Unit 7 is already done (`units/AddingTwoDigitOneDigit.tsx`): do not touch it.

## Layout (every unit 1–6)
1. **Watch** at the top: `ExploreCarousel layout="pair"` (shared/anim/ExploreCarousel.tsx):
   two examples side by side, each with its own Play / Stop, both move, voices take turns
   (left first), autoplay, "Watch first" opens the Check after the left plays once. A 3rd
   tab only where listed. During a "Look here", only the looked-at side plays; the other
   waits at its start (built into the carousel).
2. **Now you try** below: today's steppers / buttons and pictures. **Mr. Lee decision 1:**
   these pictures no longer loop. A number change plays the picture once, quietly (captions
   on screen, not spoken), and holds the end; a ▶️ Play button replays it with the voice.
3. **Check for Understanding**: unchanged questions. Its "Look here" ids point to the Watch
   side (or tab) that teaches it (use the example's `spot` / `moreSpots` / `lookFrom`), or
   stay on the Now-you-try spot when only that part teaches it. A Look here may switch tabs.
   Never show a question's answer in the example its Look here opens.

## Per unit
| Unit | Watch left | Watch right | Extra |
|---|---|---|---|
| 1 Counting On and Back | Count on 4 + 9 (swap: start at 9; 10, 11, 12, 13) | Count back 11 − 5 (10, 9, 8, 7, 6) | none. cob-keep / cob-count / cob-bigger → left; cob-back / cob-back-rule → right |
| 2 Making Ten | Make 10 to add 7 + 4 (KeepBreakFrames: 7 needs 3; 4 = 3 + 1; 11) | Get to 10 to take away 16 − 7 (GetToTenPlayer: 6 then 1; 9) | 3rd tab "Same total" |
| 3 Add To / Take From | **Add To** frog story 8 + 4 = 12 (went up) | **Take From** frog story 12 − 4 = 8 (went down) | **Mr. Lee decision 2:** keep the Start / Change / End "What is missing?" carousel exactly as it is, looping |
| 4 Put Together / Compare | **Put together** 6 + 7 = 13 | **Part missing** 13 in all, 6 green → 7 orange | **Mr. Lee decision 3.** 3rd tab "Compare" (Lily 8, Ben 3) |
| 5 Fast Facts to 20 | Row 1 (adding): **Within 10** 3 + 5 | **Past 10** 8 + 5 = ? (make 10) | **Mr. Lee decision 4:** Row 1 tab "Three numbers". Row 2 (taking away), a 2nd pair carousel: **Make 10** 13 − 6 (get to 10 first) \| **How many more?** 12 − 8 (start at 8, count on). Look heres: flu-within → row 1 left; flu-make-ten → row 1 right; flu-pair → row 1 Three numbers tab; flu-take-ten → row 2 left; flu-take-add → row 2 right; flu-order stays in Now you try |
| 6 Equal Sign | Same on both sides? 6 + 3 = 5 + 4 | What goes in the box? 7 + 2 = 4 + ☐ (5) | 3rd tab "No adding needed" (5 + 2 = 2 + 5, 9 = 9). Flip stays in Now you try |

Check answers to keep off the Look-here example of each question (verify again in code):
U1 8, 11, 7, 10, 9, 4, 12 · U2 6, 1, 15, 2, 4, 14, 12, 3, 2, 8 · U3 11, 5, 3, 7 ·
U4 9, 4, 1, 4, 4 · U5 8+2, 14, 12, 4, 1, 6, 16, 5 · U6 6=6, no, 2, yes, 3, 11.

**Mr. Lee decision 5:** no mockup; build it, he checks by hand.
