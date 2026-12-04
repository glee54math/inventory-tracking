# MG5 Extending Addition & Subtraction: round 1 merged fix list (2026-12-03)

- Inputs: `round-1-curriculum.md` (0 B · 4 M · 8 Mi · 4 P), `round-1-english.md` (0 B · 4 M · 16 Mi · 8 P).
- Scope: Units 2–5, shell, Module Test. **Unit 1 files stay untouched** (Mr. Lee deciding: drop / recall-only / keep).
- Waiting on Mr. Lee (not for the fixer): E1-01 lab + unit titles (*subtract*), E1-28 + C1-16 (Module Test's Unit 1 questions).
- Constraints: don't edit existing shared files, MG1–MG4, Place Value, Even/Odd, LAB_STATUS, glossary, rule files. Don't commit.
- Majors: 7 (all Fix) → round 2 will run.

| ID(s) | Sev | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| C1-01 + E1-15 | Major | U4 "Does it make sense?" `AddSubtractWithin1000.tsx:707`, Test `:123`, Module Test | Claimed answers over 999 or below 0 ("Ben got -98", "Sam gets 1296"); near 0 | Fix | Keep every claimed / wrong answer in 100–999 (and the true sum ≤ 999); brute-force check flags any printed number outside 0–1000. |
| C1-03 + E1-23 | Major | U4 Practice break steps; U5 trade steps `ExplainingStrategies.tsx:74, :85, :446` | Decision steps with a fixed answer ("enough tens?" always No, "break first?" always a hundred, place step always 0, "Did it change?" always No, "Is it still n?" always Yes); "Did the number change?" read as the number of tens | Fix | Draw across cases so each answer is right 25–60% of the time (some problems have tens to break, some don't; mix the two U5 questions). Reword to "Did the amount change?" everywhere. |
| C1-02 | Major | All Tests vs Practice | Many Test questions have no picture; Practice always has one (U4 estimate never practiced without a line) | Fix | Each no-picture Test kind gets a no-picture Practice draw (about half the draws), with the picture shown as help after a miss. |
| C1-04 | Major | U5 Test "What did she forget?" | Same right answer every time; never practiced | Fix | Vary the right answer across draws (at least 2 real mistakes, e.g. forgot the new ten / added the new ten twice / took the small digit from the big one) and add the same question kind to Practice. |
| C1-06 + E1-14 + E1-16 | Major | U4 take-away feedback `AddSubtractWithin1000.tsx:563`, Check `:111, :121, :263` | "Take the small part away from the big one in each place" teaches the flip; "Do not flip them" (untaught word); wrong reason wins for 45; "Take 7 away from 12" order | Fix | "Not 7 − 2. Break a ten. Then 12 − 7." pattern; drop *flip*; fix the why-map collision so 45 gets the reason that fits the student's steps; say "12 − 7" (or "Take 7 away from 12" only in the right order). |
| C1-05 | Minor | U4 2-digit take-away | "Are there enough ones to take away 0?" | Fix | Never draw ones = 0 in the subtracted number for that bucket (or skip the step). |
| C1-07 | Minor | U4 Check Q3 show-it | First show-it plays "Break a hundred" (next step's answer) | Fix | Stop the show-it at the step asked. |
| C1-08 | Minor | U4 estimate Practice | Rings the right hundred after one miss | Fix | First miss: hint only; ring after the 2nd miss / in Show me. |
| C1-09 | Minor | U2 − 10 / − 100 Practice | Nothing ringed after a miss; picture jumps to the after state | Fix | Ring the place being taken from; keep the before picture until Show me. |
| C1-10 + E1-17 | Minor | U2 Check Q2 (290 on screen), U5 Check Q3, other feedback | Next step's answer on screen / in feedback | Fix | Remove each; brute-force check that no later answer is printed or spoken earlier. |
| C1-11 | Minor | Explore gaps | (a) no 1000 example, (b) no "too big / too small" estimate, (c) no subtraction "why" in U5 | Fix (a)(b); Skip (c) [away] | (a) add a 900 + 100 = 1000 frame or tab line in U2 (10 hundreds make 1000); (b) a second estimate example where the answer is not close ("Too big"). (c) noted for Mr. Lee (2.NBT.9 says addition and subtraction). |
| C1-12 | Minor | U3/U4 one-digit sum hints | "Start at 7. Count on 6." | Fix | Over 10: make-a-ten hint in MG2's words ("Keep 7 whole. Fill its ten."). |
| E1-02 | Minor | "side by side" (15 places) | Idiom | Fix | Plain words, e.g. "Mia wrote 7 tens and 13 ones: 713." |
| E1-03 | Minor | Praise when answer is No | "Yes! Not right." | Fix | "Right! …" or start with the fact ("No. 713 is too big."). |
| E1-04 | Minor | vocabulary.md | Out of date (*digit*) | Fix | Update. |
| E1-05 | Minor | "in his head" | Idiom | Fix | Plain words. |
| E1-09 | Minor | "Which ones make 10?" | *ones* read as pronoun | Fix | "Which two ones digits make 10?" → or "Find two numbers of ones that make 10." (pick a grade-2 wording; avoid *digit* if not taught here). |
| E1-10 | Minor | "20 ones is more than 20." | False | Fix | Correct the line ("20 ones make 2 new tens."). |
| E1-11 | Minor | Explore key lines | Skip or misstate a step | Fix | Per report. |
| E1-12 | Minor | Generated plurals | "1 ones", "1 tens" | Fix | Singular/plural helper everywhere. |
| E1-18 | Minor | Practice "Does it make sense?" | Never says who | Fix | Name the person ("Ana added …"). |
| E1-19 | Minor | "How many ones does 62 have?" | Same as banned "How many tens are in N?" | Fix | Place frame "62 = 6 tens and ☐ ones" (Place Value's 2.NBT.1 frame). |
| E1-20 | Minor | Estimate wording | Hidden relative clauses | Fix | Per report. |
| E1-24 | Minor | Practice title "Swap the numbers" | False in half the draws | Fix | Title true for every draw. |
| E1-25 | Minor | "Sam's way" rule questions | Per report | Fix | Per report. |
| E1-01 | Minor | *subtract* vs *take away* | Home line, U2 Practice title: fix now; lab + unit titles: **wait for Mr. Lee** | Fix (part) | Home line and Practice titles say *take away*; leave the lab and unit titles. |
| E1-28 + C1-16 | Major/Polish | Module Test Unit 1 questions | Old wording; freezing copy | **Wait** | Mr. Lee's Unit 1 decision. |
| C1-13, C1-14, C1-15, E1-06, E1-07, E1-08, E1-13, E1-21, E1-22, E1-26, E1-27 | Polish | various | Per reports | Fix | Per reports (delete stray `screenshots$1.png`). |

Rule proposals from this round: curriculum §7 (4 sentences); join the Stage 6 list.
