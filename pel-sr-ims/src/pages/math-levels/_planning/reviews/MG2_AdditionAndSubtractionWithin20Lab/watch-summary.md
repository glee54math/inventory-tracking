# MG2 Units 1–6 Watch side by side: summary (2026-12-03)

Plan: `explore-watch-plan.md` (Mr. Lee's decisions). Build: `watch-round-0-build.md`. Two review
rounds (curriculum + English), each fixed; round 2 had no Blocker or Major, so no round 3.

| Round | Found | Result |
|---|---|---|
| 1 | Curriculum 4 Major, 11 Minor, 3 Polish · English 1 Major, 6 Minor, 5 Polish | 26 fixed, 2 partly, 3 skipped; Mr. Lee decided extra tabs auto-play, Unit 6 left false (6 + 3 = 5 + 3), count-throughs stay, Unit 2 written 4 + 7, both Now-you-try exceptions OK, Compare line asks "How many more? How many fewer?" |
| 2 | Curriculum 2 Minor, 3 Polish · English 3 Minor, 3 Polish | all fixed (E2-05 skipped by the list). Claude decided: extra tabs play only while the student is still watching; the Watch keeps its height during a tab |

What students see now:
- U1 count on 4 + 9 | count back 11 − 5. U2 make 10 to add 4 + 7 (swaps, keeps 7) | get to 10 to take away 16 − 7, tab Same total.
- U3 Add To 8 + 4 | Take From 12 − 4; Start / Change / End carousel unchanged (loops).
- U4 put together 6 + 7 | part missing 13 and 6, tab Compare (Lily 8, Ben 3).
- U5 Adding: within 10 | past 10 (8 + 5), tab Three numbers; Taking away: get to 10 (13 − 6) | how many more (12 − 8).
- U6 6 + 3 = 5 + 3 (not the same) | 7 + 2 = 4 + ☐, tab 9 = 9.
- Now you try: a number change plays once quietly and holds; ▶️ Play replays with the voice (U4 own part-missing and U6 box mode wait for their own Play / Find it).

Shared changes: `useRun` play mode (ExplorePlay), ExploreCarousel extra-tab tour + height hold + row options,
`ShrinkToFit` (FitWidth.tsx), `useHops`/`useFlip` shrink-aware start offsets, KCheck follow-up step starts at "ask".

Open (hand check): never seen in a browser or heard. Check at iPad width: Unit 2 caption timing with real
speech, the tab tour not starting after a tap in the Check, the page staying still during a tab, hops in a
300 px column, Unit 5's four pictures moving at once once row 2 starts (C1-08, left as is).
Rule proposals: in the four round reports, for the wrap-up.
