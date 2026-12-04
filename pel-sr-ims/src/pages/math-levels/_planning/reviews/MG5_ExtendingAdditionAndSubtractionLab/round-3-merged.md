# MG5 Extending Addition & Subtraction: round 3 merged fix list (2026-12-03)

- Inputs: `round-3-curriculum.md` (0 B · 1 M · 1 Mi · 2 P; round 2: 22 fixed, 2 fixed but caused new issues), `round-3-english.md` (0 B · 2 M · 0 Mi · 3 P; round 2: 14/14 fixed).
- Last round. Majors remain, so one final fix pass, checked by the fixer only (no round 4), as with the other MG5 labs.
- Same constraints. Still waiting on Mr. Lee: Unit 1, *subtract* in titles, Unit 5 take-away "why", shared step meter (would remove the re-count steps), dashed box.

| ID(s) | Sev | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| C3-01 + E3-02 | Major | U5 Practice "Same amount?" `ExplainingStrategies.tsx:486, :503, :510, :524`; `Moves.tsx:734, :749` | A right trade presented, then "Did the amount change?" = Yes; wrap-up / Show me say "Still 71. The same amount." | Fix | Wrong-trade case asked as "She writes 5 tens and 8 ones. Is she right?" (No); its wrap-up names the mistake ("Ana made a mistake. A new ten keeps the amount: 48."); Show me picture and words match each case. Keep answers mixed 25–60%. |
| E3-01 | Major | U4 Practice re-count steps `AddSubtractWithin1000.tsx:704–713, 738–756` | "How many ones are there now?" after "No need to break" invites typing the take-away result | Fix | "No need to break. How many ones are there?" / "Break a ten. How many ones are there now?" (same for tens); add a why for the take-away result ("Do not take away yet. Count the ones."). |
| C3-02 | Minor | U4 sub3 take-away mix (fixer decision 4) | First decision predicts the second (85%); Explore's case only 15% | Fix | 1:1:1:1 — no break / break a ten / break a hundred only (ones fine, tens short) / break both; check that the two decisions don't predict each other (each answer 25–60%). |
| E3-03 | Polish | "Her answer is 10 too small." | Only in a Show me before the Test | Fix | Also say it in the explain. |
| E3-04 | Polish | Right-claim typed step | "10 ones = 1 ten and ☐ ones" (0); "1 is the new ten." | Fix | Avoid the 0 case or word it "and no ones"; reword the why. |
| E3-05 | Polish | Three leftovers | "closer to the other end"; "What is it worth?"; "Sam gets 287" with no setup | Fix | Per report. |
| E3 out-of-lane | — | U4 zero-tens Practice | No ones take-away step before the total | Fix | Add the ones step, keeping equal step counts in the bucket. |
| C3-03 | Polish | Right-claim 4th step | Near copy | Skip | Keep (reviewer's advice). |
| C3-04 | Polish | U5 Test has no "Did the amount change?" | Optional | Skip | Note for Mr. Lee. |
