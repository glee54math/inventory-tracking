# MK2 Explore animations, round 2 fixes (2026-12-01)

Applied from `anim-round-2-merged.md`. Checks (from pel-sr-ims):
- `npx tsc --noEmit -p tsconfig.app.json`: exit 0.
- eslint on MK2, shared/anim, colorWords and the glossary: 0 errors (warnings as before).
- `npx vite build`: passes.

Nothing was seen in a browser or heard.

**Found on the way:** `glossaryData.ts:246` had unescaped `"who has more"` quotes from the round 1 fixer. The real type check failed on it, so round 1's "tsc passes" can't have been run with `tsconfig.app.json` after that edit. Fixed with curly quotes.

| ID(s) | Status | Where | What changed |
|---|---|---|---|
| Decision: Unit 2 "more come" counts on (C2-08, E2-17) | Fixed | `WordProblemsWithin10.tsx` (LOOK.addTo; CFU 1 picture, nudge, show-it; Explore add-to demo and line; Practice addToResult hint, Show me and picture); `WordProblemsWithin10Test.tsx:23, 160` hints | "Start at 3. Count on." The show-it and Show me mark the start dot and count on. The Explore demo counts on from the first group ("Start at 6. Count on. 7."). Put together, take from, missing part and compare are unchanged. Test answers are unchanged. Unit 5's Look here ("Count all the dots.") is not part of the decision and is left as is. |
| C2-01 | Fixed | `MakingTen.tsx` `countOnMiss`; Practice typed steps (make 10, and "Now m" after "Do they make 10?") | A typed 10 now gets "Stop at 10. How many numbers did you say?" and a typed start gets "n is the start. Count on to 10.", the Check's own words. |
| C2-02 + E2-15 | Fixed | `shared/anim/PartsPlayers.tsx` fillSteps last step; `MakingTen.tsx` keyIdea | The carousel ends "5 and 5 make 10. That is 5 more." The Key Idea is a real example: "Start at 5. Count on to 10: 6, 7, 8, 9, 10. 5 and 5 make 10. That is 5 more." It is colored and ends on the answer. |
| C2-09 | Fixed | `PartsPlayers.tsx` fillSteps last step | The dots counted on get a dashed ring on "That is N more." (the existing `Cell.ring`). |
| E2-13 + C2-10 | Fixed | `PartsPlayers.tsx` fillSteps / takeSteps first step | "1 dot." in the singular, and the same guard on take away. |
| E2-14 | Fixed | `diagrams/MovingPictures.tsx` TEN step | "10 ones fill every box. That is one ten." |
| E2-16 | Fixed | `MakingTen.tsx` verifyPair hint | "Start at 6. Count on to 10. Is it 5 more?", with the start and the shown number colored. |
| C2-03 | Fixed | `PuttingTogetherAndTakingApart.tsx` `countOnLine` (add-to, fingers, equation Show me) | Counted lists stay plain; only the start is colored. |
| C2-04 | Fixed | `diagrams/Fingers.tsx` new opt-in `newestOn`; Unit 1 Fingers "1 more" Show me | The finger that just went up is numbered last, even on the first hand. Without `newestOn` the order is unchanged (left, then right). |
| C2-05 | Fixed | Unit 1 CFU 5 and its twin `showPicture` | `countOnFrom` 3 (twin 2). |
| C2-06 | Fixed | Unit 1 `LOOK.fingers` | "Look here. Start at the first hand. Count on." |
| E2-18 | Fixed | Unit 1 carousel `dropSay`, CFU 1 and 4 show-its | "Start at 4. Count on." and "Watch and listen: start at 3. Count on: 4, 5." |
| C2-07 | Fixed | `MovingPictures.tsx` | The count 1 … 10 is drawn in the ten's color (blue), like its dots. "Count the ones" and "10 ones" are plain; "one ten" is blue; 11 … orange. |
| E2-19 | Fixed | `TeenNumbers.tsx:69` | "Watch and listen: start at 10. Count on: 11, 12, 13, 14." |
| E2-20 | Fixed | `vocabulary.md` | Rows 15, 52, 69, 115, 116 updated, including Unit 2 counting on. |
| E2-21 | Fixed | Unit 1 take-away tab line | "9 dots. Take away 2. 7 are left. 9 − 2 = 7." |
| C1-10 | Fixed | `shared/anim/timing.ts` `useSteps` `startAt` (opt-in); `ExploreCarousel` `lookFrom` / `startAt`; `TeenBuildPlayer` `startAt`; Unit 6 "17" `lookFrom: TEEN_FULL_STEP` | A Look-here play of 17 starts at the full, numbered first frame with "10!" ("That is one ten."), then counts on. "Start at 10" comes after about 5 s instead of about 17 s. Play and tabs still start from 1. MG1 and MG2 pass no `lookFrom`, so nothing changes for them. |

**Docs:** LAB_STATUS MK2 row (rounds 1–2 fixed; Unit 2 counts on); the glossary's "Explore carousel" entry mentions the partway Look-here start.

**Noticed, not fixed:** Unit 5's Look here still says "Count all the dots." Its add facts are within 5, and it wasn't part of the decision.
