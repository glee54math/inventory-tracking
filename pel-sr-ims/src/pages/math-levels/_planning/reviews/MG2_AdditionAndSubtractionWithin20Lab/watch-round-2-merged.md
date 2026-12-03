# MG2 Units 1–6 Watch, round 2 (final) merged fix list (2026-12-03)

Sources: `watch-round-2-curriculum.md` (0 Blocker, 0 Major, 2 Minor, 3 Polish) and
`watch-round-2-english.md` (0 Blocker, 0 Major, 3 Minor, 3 Polish). No Blocker or Major, so this
is the last round: fixes are applied without a round 3.

## Decided by Claude (Mr. Lee present but not asked; easy to undo)
- **C2-01 (b):** extra tabs auto-play only while the pair is still in its spoken pass (the student
  hasn't tapped outside the carousel). If the student has moved on (e.g. into the Check), the
  carousel stays on the pair: no silent tab switch above where they're working. Plus (a): hold the
  Watch's height while a tab plays so nothing below moves.
- **C1-08 (four Unit 5 pictures moving at once after row 2 starts):** left as is (Polish), listed
  for Mr. Lee's hand check.

## Fix
| ID(s) | Sev | Where | Change |
|---|---|---|---|
| C2-01 | Minor | shared ExploreCarousel.tsx:237-255 | (a) + (b) above; update doc comment |
| C2-02 | Minor | KeepBreakFrames.tsx:334-365 | each strip / the total appears on the step whose caption says it |
| E2-01 | Minor | KeepBreakFrames.tsx:421 (smallFirst branch) | "7 is closer to 10. Keep 7 whole." |
| E2-02 + C2-04 | Minor/Polish | CompareLoop opt-in (Unit 4 Watch Compare tab only) | last caption "5 extras. Lily has 5 more. Ben has 5 fewer."; Mr. Lee's on-screen line stays |
| E2-03 | Minor | EqualSignAndEquations.tsx:335 | "Is 6 + 3 the same as 5 + 3? Add up each side." |
| C2-03 | Polish | shared motion.ts useHops | divide the hop start offset by the picture's shrink factor (ShrinkToFit) |
| C2-05 | Polish | U5 flu-order Look here | plays with its voice like the others |
| E2-04 | Polish | U2 key line | match the voice ("Break apart the 4." both) |
| E2-06 | Polish | U2, U4, U5, U6 tab row names | one word: "Watch" |
| E2-05 | Polish | — | skip (reviewer: leave) |
