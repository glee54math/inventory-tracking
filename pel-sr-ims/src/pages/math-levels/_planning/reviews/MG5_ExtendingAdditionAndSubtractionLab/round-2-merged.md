# MG5 Extending Addition & Subtraction: round 2 merged fix list (2026-12-03)

- Inputs: `round-2-curriculum.md` (0 B · 2 M · 7 Mi · 3 P; round 1: 16 fixed, 1 partly by design, 3 fixed but caused new issues), `round-2-english.md` (1 B · 1 M · 6 Mi · 6 P; round 1: 21 fixed, 4 fixed but caused new issues, 2 partly, 1 waiting).
- Same constraints as round 1 (Unit 1 files, the Module Test's Unit 1 questions and the lab/unit titles untouched; no existing shared files; no commit).
- Still waiting on Mr. Lee: Unit 1 (E1-28 / C1-16), titles (E1-01), Unit 5 take-away "why" (C1-11c).
- Blocker/Majors: 4 (all Fix) → round 3 will run.

| ID(s) | Sev | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| E2-01 + C2-05 | Blocker | U5 "What did Mia forget?" Practice step + U5 Test | Choices differ by one verb; both defensible | Fix | "What went wrong?" with choices checkable against the numbers (E2-01 rewrite: "She wrote 13 for the ones." / "Her answer is 10 too small." / "She did not add the tens.", or equivalent per mistake); right answer varies; same kind in Practice. |
| C2-01 | Major | U4 enough-ones / break-first / enough-tens; U5 "Is she right?" | Practice step meter (number of steps) gives the decision's answer away | Fix (lab-local) | Every problem in a bucket has the same number of steps whatever the answer (e.g. a "No" path still asks a finishing step; a "Yes" path asks the same count). Shared fix (meter counts only finished steps) → "To move to shared later", for Mr. Lee. |
| E2-02 | Major | U4 "What do you break first?" when nothing needs breaking | Question presupposes a break | Fix | "Do you need to break something first?" — Yes, a ten / Yes, a hundred / No. (Keep the step count equal per C2-01.) |
| C2-02 | Major | `drawJudge` "Does it make sense?" (Practice, U4 Test, Module Test q20) | "Yes" claims break the taught "close to" (531 → 600); totals half way | Fix | Draw numbers whose tens are 0–3 or 6–9 (never 4 or 5), so "close to" has one clear hundred; a "Yes" claim is within the taught estimate; check by brute force. |
| C2-03 | Minor | Words-first Practice | Picture shown after a miss disappears at the next step | Fix | Once shown, keep it for the rest of the problem. |
| C2-04 | Minor | U4 "break a hundred" bucket | Half its draws break nothing but earn its star | Fix | Every draw of a bucket practices its named skill; put the "nothing to break" cases in another bucket (keep C2-01 equal steps). |
| C2-06 | Minor | U5 trade judge | Answerable from wording ("change → No, same as → Yes" 84%) | Fix | Add an honest Yes for "Did the amount change?" (judging someone's wrong trade, e.g. "Sam trades 10 ones for 2 tens"), so wording doesn't give the answer. |
| C2-07 | Minor | U3 Test q10 / Module Test q15 | Right answer always the biggest choice | Fix | Mix the distractor sizes so the answer's position/size varies. |
| C2-08 | Minor | U2 + 10 across a hundred, 900 + 100 | Hint / first miss shows the new hundred already made | Fix | First-miss picture stops before the bundle (show-it rule). |
| C2-09 | Minor | Try one like it | Can repeat the same problem (edge bucket 12%) | Fix | Use the shared `makeUnlike` (retryDebt.ts) like the other labs (use it, don't edit it); widen the edge bucket's draws. |
| E2-03 | Minor | Round-1 count lines | "Now there are 1 hundred / 0 tens" | Fix | Helper: "There is 1 hundred." / "There are no tens." |
| E2-04 | Minor | U4 Test hint (also Module Test Q18) | "Break a ten" shown for no-tens problems | Fix | Add "No tens? Break a hundred." where it applies. |
| E2-05 | Minor | "Too big?" Watch tab | No setup; hidden relative clause | Fix | Per E2-05 rewrite (name what Ben did). |
| E2-06 | Minor | "Find a ten first" tab | "Look for ones that make 10." (spoken twice) | Fix | Use the round-1 E1-09 wording; say it once. |
| E2-07 | Minor | U5 Test hint | "Look at the 13 ones." when Mia's answer is 53 | Fix | Hint matches the drawn mistake. |
| E2-08 | Minor | Make-a-ten hints | *its* with no ten frame | Fix | "Keep 7 whole. Make 10 first. Then add the rest." |
| C2-10 | Polish | Words-first dashed box | Needs shared change | Skip | To move to shared later. |
| C2-11, C2-12, E2-09…E2-14 | Polish | "Only 0 ones" captions; no "too small" Explore example; other wording | Per reports | Fix | Per reports (C2-12: add a short "too small" frame or line to the "Too big?" tab only if it fits; else note). |

Rule proposals from this round: curriculum (5) and English, join the Stage 6 list.
