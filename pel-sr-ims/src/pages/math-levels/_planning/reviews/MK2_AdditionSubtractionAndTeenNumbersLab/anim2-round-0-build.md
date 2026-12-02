# MK2 Units 2, 3, 5: Explore moving pictures, build report (2026-12-02)

Source: Mr. Lee approved the mockup as-is (`_planning/reviews/AllLabs_ExploreAnimations/mockups/mk2/`).
The old "▶ Watch" demos (useWatch) in Units 2, 3, 5 are replaced by ExploreCarousels at the top of
Explore; the student's own controls stay under "Now you try." "Watch first" (shared, MK2 shell)
gates the Check on a first visit; the units' own "Tap Watch first." lines are gone.

## New pictures (`MK2/.../diagrams/StoryPlayers.tsx`)
- **JoinStoryPlayer** (mockup card 1 and 3). Story: "6 birds." → "2 more come." (orange dots appear
  outside the box under "More come") → they slide in → "Start at 6. Count on." (blue ring, the
  last blue dot shows 6) → "7." "8." (each orange dot numbered; spoken as the new number only) →
  "6 + 2 = 8." with the equation built after the picture. `fact` (Unit 5): "2 + 1 = ?" shows first
  and stays; the 1 slides in with the ring; "3."; the "?" becomes 3. Under 5 s at normal speed.
- **MoveDotPlayer** (mockup card 2): dots on two sides of a line in dashed trays. "8 is 7 and 1." →
  "Move one dot." (the dot lifts) → it hops across and turns orange → "8 is 6 and 2." … →
  "Many ways make 8!". Equation "8 = 6 + 2" updates; "Ways so far: 7 + 1 · 6 + 2 · 5 + 3".
- **CompareStepPlayer**: "Zoe has 7. Ben has 4." → "Line them up." → pairs light 1, 2, 3, 4 →
  "Look at the extras. Zoe has more." (extras ringed). Uses the unit's CompareRows.
- CSS transitions (left/top/color/opacity), none with reduced motion; useSteps reduceJump shows the
  after picture.

## Per unit
| Unit | Carousel examples | Look-here spots | Not the Check's |
|---|---|---|---|
| 2 Story problems | More come 6 + 2 (birds), Some go 9 − 3 (TakeOutPlayer), Who has more? Zoe 7 / Ben 4 | u2-addto (lookFrom 3 = "Start at 6"), u2-takefrom, u2-compare; u2-together stays on the try-it | 3 + 2 = 5, 6 − 2 = 4, 4 + 3 = 7, 5 vs 3, 6 vs 2 |
| 3 Break apart | 8 (7+1 → 6+2 → 5+3), 4 (3+1 → 2+2 → 1+3) | u3-ways (lookFrom 1 = "Move one dot."); u3-split, u3-same stay on the try-it | 7 = 4 + 3, 6 = 3 + 3, 5 = 3 + 2, 7 = 5 + 2, 8 = 4 + 4 |
| 5 Fast facts | Add 2 + 1 (fact, count on), Take away 4 − 3 (TakeOutPlayer) | u5-add, u5-sub; u5-doubles, u5-missing stay on the try-it | 3 + 1, 2 + 3 (and turnarounds), 5 − 2, 4 − 1, 2 + 2, 1 + 1, 1 + ☐ = 5, 4 + ☐ = 5 |

## Decisions beyond the mockup
- Mockup numbers (3 + 2, 5, 3 + 1) were placeholders and match Check answers; replaced as above.
- Unit 2's "Two colors" and "Missing part" got no moving example (both count all; no shared player
  fits without a new count-all join). They stay as try-it pictures; "Two colors" keeps its Look here.
- Unit 3's 8 stops at 5 and 3 so 4 + 4 (Check 4's answer) never shows.
- The try-it pictures that used the demo's ticking numbers now show their numbers at once (count on
  from the first group in More come / Add / Same two).

## Files
- New: `MK2/.../diagrams/StoryPlayers.tsx`; `diagrams/index.ts` exports it.
- `units/WordProblemsWithin10.tsx`, `units/DecomposingNumbers.tsx`, `units/FastFactsWithin5.tsx`.
- Docs: LAB_STATUS MK2 animation cell (Done, all 6 units), glossary "Explore carousel" levels,
  `_planning/Grade-K/AdditionSubtractionAndTeenNumbersLab/vocabulary.md`.

## Verification
`npx tsc --noEmit -p tsconfig.app.json` exit 0; eslint on changed files 0 errors (fast-refresh
warnings only, as before); `npx vite build` passes. Not seen in a browser or heard.
