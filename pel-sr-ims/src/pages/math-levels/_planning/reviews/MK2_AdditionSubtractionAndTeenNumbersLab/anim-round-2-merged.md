# MK2 Explore animations, round 2 merged fix list (2026-12-01)

Sources: `anim-round-2-curriculum.md` (0 Blocker, 1 Major, 9 Minor, 1 Polish) and
`anim-round-2-english.md` (0 Blocker, 0 Major, 5 Minor, 4 Polish).

## Mr. Lee's decision (2026-12-01)
- **C2-08 + E2-17 → Fix:** Unit 2 "more come" (add-to) stories count on too, like Unit 1:
  hints, show-its, Look-here lines, Practice hints/Show me, Key Idea and Test hints say
  "Start at 3. Count on." Every spoken count ends with the answer. Other Unit 2 story
  types are unchanged.

## Fix list
| ID(s) | Sev | Where | Decision | Change |
|---|---|---|---|---|
| C2-01 | Major | U4 Practice `MakingTen.tsx` ~253, ~312 | Fix | Typed 10 gets the Check's feedback via `diagnose` ("Stop at 10. How many numbers did you say?") |
| C2-02 + E2-15 | Minor | U4 carousel + Key Idea | Fix | End with the answer: "… 6, 7, 8, 9, 10. 5 and 5 make 10. That is 5 more." Key Idea uses the same concrete example. |
| C2-09 | Minor | U4 carousel | Fix | Ring the orange dots on "That is N more." |
| E2-13 + C2-10 | Minor | `shared/anim/PartsPlayers.tsx:136` | Fix | "1 dot." singular |
| E2-14 | Minor | U6 | Fix | "10 ones fill every box. That is one ten." |
| E2-16 | Minor | U4 Practice "Do they make 10?" | Fix | "Start at 6. Count on to 10." (with the start number) |
| C2-03 | Minor | U1 Show me count-on lines | Fix | Counted lists stay plain (no seqTones on the list) |
| C2-04 | Minor | U1 Fingers "1 more" Show me, b = 5 | Fix | Count-on numbers land on the new fingers |
| C2-05, E2-18 | Minor/Polish | U1 Check 5 show-it, U1 picture/show-its | Fix | Count on, say "Count on." |
| C2-06 | Minor | U1 Check 4 Look here | Fix | "Start at 3. Count on." wording |
| C2-07 | Minor | U6 | Fix | Count 1–10 numbers and "ones" for the first frame in the ten's color (blue); the extra ones orange |
| E2-19 | Polish | U6 Check show-it | Fix | "Start at 10. Count on." |
| E2-20 | Polish | vocabulary.md row 52 | Fix | Update |
| E2-21 | Polish | U1 take-away line | Fix | Not a bare "9." |
| C1-10 | Minor (leftover) | U6 Look here | Fix | Optional `lookFrom` on a carousel example: Look-here play starts at the full ten-frame (~5 s to "Start at 10"). Shared, opt-in. |

## Rule proposals (Stage 6)
Curriculum R7–R9 and earlier R2–R6; English guideline proposals: wait for Mr. Lee.
