# MG7 Time, Measurement & Data: round 7 merged fix list (elapsed-time redesign)

- **Lab:** MG7 Time, Measurement & Data (`MG7/MG7_TimeMeasurementAndDataLab.tsx`, `MG7/TimeMeasurementAndDataLab/`)
- **Round:** 7 · **Date:** 2026-12-07 · **Merged by:** the fixer, from the lead's calls
- **Inputs:** `round-7-curriculum.md` (C7-01…C7-04: 2 Minor, 2 Polish), `round-7-english.md` (E7-01…E7-10: 1 Major, 5 Minor, 4 Polish; plus its §5 "Out of my lane" note on the Key Idea). Context: `round-6-merged.md`, `round-6-fixes.md`.
- **Lead's rule for this round:** **fix everything**, using the reporters' suggested wording/fixes. Every "Lead's call" is marked.
- **Merge rule:** the curriculum checker decides what the student is shown or asked; the English checker decides the words.
- **Counts after merging:** 4 curriculum + 10 English + 1 lead item (Key Idea note) = 15 items (E7-10 has 5 parts). Major 1, Minor 7, Polish 7. **Fix 15, Skip 0, Ask user 0.**

Paths are under `MG7/TimeMeasurementAndDataLab/`. Line numbers are the reviewers'.

| ID | Sev. | Where | Problem | Decision | Agreed change |
|---|---|---|---|---|---|
| E7-01 | Major | `units/waysLogic.ts:250` `cueLine` (tensOnes) | "9 to 23: the ones went up just a little" is false in ~32% of Tens, then ones draws (the ones go down across a ten). | Fix · **Lead's call** (the always-true reply) | State the length's tens and ones: "Same hour. 24 is 20 and 4. So adding tens, then ones worked well." Shown only after the minutes are found. |
| C7-01 | Minor | `units/waysLogic.ts` `drawFor` (:163) | In 2.5% of Two ways draws a jump of way 2 equals a jump way 1 already printed. | Fix | Redraw when the cue's way and its pair share a jump value other than 60. Re-check the way mix (each ~20%). Target 0%. |
| C7-02 | Minor | `units/testKit.ts` `distinctTest`; U2, U3, Module Tests | A "how many minutes" answer equals an "N minutes" length printed in another question (U3 19%, U2 23%, Module 11%). | Fix · **Lead's call** (target 0%) | Extend `distinctTest`: track each number answer of a minutes question and each "N minutes" printed in a prompt; a question clashes if its minutes answer is printed elsewhere in the sitting, or it prints an earlier minutes answer. Only "N minutes" lengths, so other units' counts don't cause endless redraws. Re-check way mix and slot ranges. |
| C7-03 | Polish | `units/common.tsx` `samePair` / `howLongProblem` | Same-hour "How long?": end minutes = 2 × start minutes (1.6%), so the start-minutes slip equals the answer. | Fix | Redraw when `e % 60 === 2 * (s % 60)`. Target 0%. |
| C7-04 | Polish | `units/MoreThanOneWay.tsx:662-671` Compare box | The box (~250 px) appears above the Check at ~69 s and pushes the Check down while a student types. | Fix · **Lead's call** (hold the space) | Keep a quiet placeholder of the same height from the start ("Watch both ways to compare."), replaced in place by the box once both sides have played. Nothing jumps. |
| E7-02 | Minor (voice) | `units/MoreThanOneWay.tsx:952` | "Why did you like "Jump past, come back" here?" is heard as "… come back here?". | Fix | "Why did you like it here?" |
| E7-03 | Minor | `units/MoreThanOneWay.tsx:1243` | "How many minutes does Rosa come back from 11:10?" | Fix | "55 minutes is a little less than 1 hour. How many minutes back from 11:10?" Hint keeps "55 + ☐ = 60." |
| E7-04 | Minor | `units/waysLogic.ts:311` `miaWords` (Practice, U3 Test, Module Test) | "She took her second jump away." can mean she skipped it. | Fix | "She took the second jump away from the first." Update any reply that repeats the claim. |
| E7-05 | Minor | `units/MoreThanOneWay.tsx:380` Check q1 | 5 sentences in one paragraph; "Jump past" is not the way's name. | Fix | Story line "Omar reads from 4:38 to 5:30. Find how long, two ways." then a new line "Way 1: Jump past, come back. Jump 1 hour from 4:38. What time is it?" |
| E7-06 | Minor | `units/MoreThanOneWay.tsx:425`, `:339` | "He came back 8." / "She came back 2." about the story child; no unit. | Fix | "That adds the back jump. Take it away: 60 − 8." / "That adds the back jump. Take it away: 30 − 2." |
| E7-07 | Polish | `units/MoreThanOneWay.tsx:339` | "4:44 is not past the hour." (it is past 4:00). | Fix | "4:44 is before 5:00. Use only the minutes." |
| E7-08 | Polish | `units/MoreThanOneWay.tsx:1074` Any way hint | Ends in a bare sum ("20 + 4."). | Fix | "… Add the two jumps: 20 + 4." |
| E7-09 | Polish | `units/waysLogic.ts:198` | "Yes! 60 + 29 makes no new ten." (equation as subject). | Fix | "Yes! 60 + 29. No new ten." |
| E7-10 | Polish | `MoreThanOneWay.tsx:1105, :720, :1142, :261`; `ElapsedTimeAndIntervalsTest.tsx:19` | Small wording; Unit 2 Test name "Mia" can sit in the same Module Test sitting as "Mia's way". | Fix · **Lead's call** (rename Mia) | "… so she must add."; "Check the hour: 1 hour after 3:55." (same hour: "30 minutes after 9:23"); "How many minutes past 5:10 is 5:20?"; "20 is the first jump. Now jump from 4:36 to 4:39."; Unit 2 names: "Mia" → "Noor" (or another name not used by Unit 3's checker). |
| L7-01 (English §5 note) | Minor | Unit 3 Key Idea | "Same hour? Use only the minutes." gives no way to pick between the two same-hour ways. | Fix · **Lead's call** | Add one same-hour line in the single cue wording: in the same hour, add tens then ones, or jump past to an easy number and come back. Either works. Cue words stay identical on every screen. |

Not taken this round (no action asked): English §5 second note ("an easy number" reason "it ends in 0" comes only in a reply) — listed for the next round. Rule proposals from both reports are passed to the lead, not edited into rule files.
