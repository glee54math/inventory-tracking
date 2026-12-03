# MG2 Unit 7 (Adding Ones to a Number): side-by-side retrofit (2026-12-02)

Done by Claude while Mr. Lee was away — **pending his OK**.

**Where:** MG2 → Unit 7 → Explore. File: `MG2/AdditionAndSubtractionWithin20Lab/units/AddingTwoDigitOneDigit.tsx` (Explore only; CFU, Practice and Test unchanged).

## What changed
- **The pair:** for each problem, "Fill the ten" (left) and "Ones first" (right) now sit side by side. That follows Mr. Lee's earlier decision to show both ways on one picture. Each side has its name, its own Play / Stop and its own key line ("Keep the bigger number whole…" / "Add the ones first…").
- **Playing:** both sides move at once, and only the voice takes turns. The left talks first, then the right starts over and talks, then the next problem. After one full pass of all problems the voice stops and both keep moving quietly, as before. The talking side is outlined.
- **Problem tabs:** 34 + 5, 36 + 4, 38 + 5, 5 + 38 and "Your numbers" are kept. Tapping one starts both sides over, with the left talking first. The way tabs are gone, because both ways are on screen now.
- **"Look here":** each one opens its problem and plays its side once with the voice. The other side waits at its start picture until that play ends, then moves quietly again (retrofit review C1-04).

  | Spot | Problem · side |
  |---|---|
  | u7-nonew | 34 + 5 · Ones first (right) |
  | u7-land | 36 + 4 · Fill the ten (left) |
  | u7-fill | 38 + 5 · Fill the ten (left) |
  | u7-ones | 38 + 5 · Ones first (right) |
  | u7-swap | 5 + 38 · Fill the ten (left) |

  Each spot wraps only its side, so the highlight lands on the right picture. "Start with the bigger number: 38." now sits inside each side, so the swap spot's key line lights with it.
- **"Watch first":** opens after the left side's first pass, a "Look here" pass, or any pass heard with the voice.
- **Reduced motion:** each side plays once and holds its after picture. On a tab, the right talks after the left.

## Self-review (lessons from side-by-side-retrofit-review.md)
- **Picture fits ~300 px:** yes. FillTenPlayer is an SVG with a viewBox and `width: 100%`, so it scales to its column without FitWidth.
- **CFU answers on both sides and the lines below:** Explore's problems (34+5=39, 36+4=40, 38+5=43) and their chain lines are the same as before the retrofit, which earlier review rounds accepted. No new number is on screen. At a "Look here", the other side shows only its start picture (the problem's two numbers).
- **Other side waits during a "Look here":** done.
- **Nothing dropped as a repeat:** nothing was dropped. The way tabs became the pair.
- **"Look here" timing:** unchanged start steps; each spot plays from the start of its way, as before.

## Choices for Mr. Lee
1. Pair = the two ways for one problem (not two problems). The problem tabs remain because each problem teaches a different case (no new ten / lands on a ten / new ten / smaller first).
2. Tapping a problem tab now starts both sides playing. Before, a tab stopped the picture until Play.
3. Not done: MG2 Units 1–6 still use their own looping pictures. They move to the shared carousel in a later pass.

## Checks
`npx tsc --noEmit -p tsconfig.app.json` exit 0; eslint 0 errors (3 old warnings); `vite build` passes. Not seen on screen or heard.
