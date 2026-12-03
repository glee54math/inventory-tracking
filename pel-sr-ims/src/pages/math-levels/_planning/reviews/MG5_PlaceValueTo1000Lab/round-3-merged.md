# MG5 Place Value to 1000: round 3 merged fix list (2026-12-03)

- Inputs: `round-3-curriculum.md` (0 B · 0 M · 1 Mi · 3 P; round 2: 15 fixed, 1 partly (accepted), 1 caused new issues, 0 not fixed), `round-3-english.md` (0 B · 0 M · 3 Mi · 4 P; round 2: 9 fixed, 0 not fixed).
- **Stopping rule met:** no Blocker or Major in round 3, and it is the last round. One small fix pass, checked by the fixer only (no round 4).
- Same constraints as before. Totals: Fix 10 · Skip 0.

| ID(s) | Sev | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| C3-01 | Minor | U1 Practice zeroTens / zeroOnes, blocks version `HundredsTensOnes.tsx:702,:706` | Frame step's answer printed above it; repeats step 1 | Fix | Remove the frame step from the blocks version (the no-picture frame problem practices it). |
| C3-02 + E3-40 | Polish/Minor | U1 no-picture place-frame problem `HundredsTensOnes.tsx:666-692` | Step 1's frame shows step 2's answer | Fix | One frame per problem (one blank), then a typed "What is the {d} worth?" for another digit; nothing on screen gives a later answer. |
| C3-03 | Polish | U4 `TwoRows` | Two numbers 6 px apart when squares wrap | Fix | Gap ≈ 14 px; keep rows of 5. |
| C3-04 | Polish | U4 Check show-it | 6–7 squares in one row; still picture uses rows of 5 | Fix | Show-it uses rows of 5 like the still picture. |
| E3-38 | Minor | U1 Check Look here `HundredsTensOnes.tsx:30-31` | "The 3 is … worth 300" right after 735's 3 = 30 | Fix | "In 342, the 3 is in the hundreds place. It is worth 300." (same for the 4 line). |
| E3-39 | Minor | U3 Practice numbers → parts `ReadingWritingNumbers.tsx:438-456` | Digit-by-digit voice where no words are picked | Fix | Speak "this number" after the story; digit-by-digit voice only where the answer is number words. |
| E3-41 | Polish | checkCount Show me; U2 Check Q3 praise | "After 190 comes 200" in by-tens | Fix | "190 and 10 more is 200." |
| E3-42 | Polish | 2 Test explain lines | Lowercase start | Fix | Capitalize. |
| E3-43 | Polish | U4 reasons | "4 is the hundreds." | Fix | "The 4 is in the hundreds place." |
| E3-44 | Polish | "40 is what they are worth." | Unclear "they" | Fix | "40 is what the tens are worth." |
