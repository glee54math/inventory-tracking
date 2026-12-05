# MG2 Unit 7 — step round 2 merged fix list (2026-12-04)

Sources: `step-round-2-curriculum.md` (M7C2-nn), `step-round-2-english.md` (M7E2-nn).
Round 2 had 2 Majors → after these fixes, round 3 (the last one allowed).

## Done already (lead)
- **M7C2-02 (Major, shared, all labs)** The try-me glow now also stops while a "⏸️ Pause"
  button shows (`shared/engine/tryMe.ts`). It only matched "⏹ Stop", so since the shared
  Pause change the Pause button glowed while a picture played. Fixer: spot-check it in a
  screenshot (34 + 5 playing: no glow on Pause).

## Fix
1. **M7C2-01 (Major)** While Watch first is locked, nothing outside the picture may pause it,
   end the opening pass, or quiet it. Add a hook to `shared/anim/watchFirst.tsx` (additive; e.g.
   `useWatchFirstActive()`), and have the tap handler in `StepListPlayer.tsx` return early while
   the Check is locked. A tap on the locked Check (the "Watch the picture first" reminder)
   restarts the first example if it isn't playing. Also the first-0.6 s case: an outside tap
   before the opening play starts must not cancel it while the Check is locked.
   **Also apply the same guard to MG5's `StepCarousel`** in `shared/anim/StepFramePlayer.tsx`
   (allowed now: no one else is editing it). There an outside tap sets `chain = false` and
   quiets the voice; in the first 0.6 s that stops the opening play from ever starting, so the
   Check stays locked. Keep its other behavior unchanged.
2. **M7C2-03** A tap outside during the "Look here" line must not freeze the Look here (read the
   voice settings from refs, or leave the voice alone while a Look here is waiting).
3. **M7C2-04 (Polish)** Update the comments and the glossary sentence to the corrected tap rule.
4. **M7E2-01** "The 10 make a new ten." → "13 is 10 and 3. 10 ones make a new ten." (Explore step,
   Check 3b prompt, Practice prompt; with the right numbers each time).
5. **M7E2-02** 34 + 5 note "No ten to fill." → "5 is not enough to fill the ten. Both ways are the
   same here: add the ones." (with the right numbers).
6. **M7E2-03** Check 5 show line → "Watch: keep 58 whole. 2 of the 4 fill the ten. 58 + 2 = 60.
   2 more is 62."
7. **M7E2-04** Practice Fill the ten step 2 Show me: "5 of the 9 fill the ten." (matches the list).
8. **M7E2-06 / -07 (Polish)** as the English report gives them.

## Not fixed: for Mr. Lee
- **M7E2-05** The voice says "new stick" where the list says "new ten": on purpose?
- Everything already logged in `step-round-1-merged.md` ("Not fixed").
