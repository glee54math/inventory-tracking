# MG2 Units 1–6 Watch side-by-side: build notes (2026-12-03)

Plan: `explore-watch-plan.md` (Mr. Lee's decisions 1–5). Type check + vite build pass. Not seen in a browser.

## Shared (players)
- `shared/anim/timing.ts` `useRun` + `ExplorePlay` (`playing, keepEnd, onFinished, startAt, compact`): play once at Explore pace, hold, onFinished. Every MG2 player takes it (CountOnBackPlayer, KeepBreakFrames, GetToTenPlayer, SameTotalPlayer, FrogStory, MissingPartPlayer, PutTogetherPicture, PartMissingPlayer, CountUpTo, CompareLoop, ThreeNumbersPicture, TwoSides [needs playing + keepEnd], JoinLoop).
- KeepBreakFrames has no spoken step captions (the example's say line carries the words); ignores startAt.
- No FitWidth (hops measure the screen). May wrap at ~300 px: TwoSides (~450 px a side), FrogStory (~360 px), CountOnBackPlayer.

## Unit 1 (CountingOnAndBack.tsx)
- Watch pair: 4 + 9 count on (swap, start at 9) | 11 − 5 count back. Look heres: cob-bigger/keep/count → left; cob-back/back-rule → right. cob-keep relabeled "don't start at 1".
- Now you try: no loop; change plays once quietly; ▶️ Play replays with voice; One hop kept; "Watch again" removed.
- Counts pass through Check answers (10, 11 on the left; 9 on the right; hop labels 1–5 include 4); none ends on one.

## Unit 2 (MakingTenAndDecomposing.tsx)
- Watch pair "Making ten": 7 + 4 (KeepBreakFrames) | 16 − 7 (GetToTenPlayer); tab "Same total" 4 + 9 → 6 + 7. Look heres: mt-keep, mt-bond → left; mt-sub → right; mt-any → Now you try (resets to 9 + 4 if the numbers make 12).
- Now you try defaults still 9 + 4 and 14 − 6 (14 − 6 shows Q4's 2 and 8; no Look here opens it).

## Unit 3 (AddToTakeFromWordProblems.tsx)
- Watch pair: Add To 8 + 4 = 12 | Take From 12 − 4 = 8. atf-story → left. What is missing? carousel unchanged, looping (5 + 3). atf-roles, atf-missing-* unchanged.
- Now you try frog story: change plays once quietly; ▶️ Play.

## Unit 4 (PutTogetherCompareWordProblems.tsx)
- Watch pair "Parts and total": Put together 6 + 7 = 13 | Part missing 13, 6 → 7; tab "Compare" Lily 8, Ben 3. ptc-whole → left, ptc-part → right, ptc-diff → Compare tab, ptc-ways → Now you try.
- Now you try: put together and compare play once quietly + ▶️ Play; the student's own part-missing picture plays only on its own Play (bends decision 1).

## Unit 5 (FluencyFactsWithin20.tsx)
- Row 1 "Adding" pair: Within 10 3 + 5 | Past 10 8 + 5 (KeepBreakFrames + caption); tab Three numbers 3 + 5 + 7. Row 2 "Taking away" pair: Make 10 13 − 6 | How many more? 12 − 8. Row 2 waits still until row 1's spoken pass ends (or stays still if the student taps elsewhere first). Only row 1 opens the Check (gap: tapping row 2 Play first also opens it).
- Look heres: flu-within → row 1 left; flu-make-ten → row 1 right; flu-pair → Three numbers tab; flu-take-ten → row 2 left; flu-take-add → row 2 right; flu-order → Now you try.
- Now you try: Try picker (Within 10 / Past 10 / Three numbers), play once quietly, ▶️ Play.

## Unit 6 (EqualSignAndEquations.tsx)
- Watch pair "Add up each side": 6 + 3 = 5 + 4 | 7 + 2 = 4 + ☐ (5); tab "No adding needed" 9 = 9. eq-scale/eq-balance → left; eq-missing → right; eq-same → tab; eq-either-side → Now you try (Flip).
- Now you try: box mode doesn't auto-play (would show the answer): "Tap Find it."
