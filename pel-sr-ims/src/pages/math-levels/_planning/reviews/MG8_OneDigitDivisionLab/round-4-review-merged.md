# MG8 Dividing Bigger Numbers: round 4 review merged fix list (2026-12-12)

Sources: `round-4-curriculum.md` (0 B · 0 Major · 6 Minor · 1 Polish) + `round-4-english.md` (0 B · 0 Major · 3 Minor · 2 Polish). No Blocker/Major → after these fixes, stop (no round 5).
All items Fix with the report's proposed change:
- C4-01 + E4-03 + C4-03: Show me / hints on the ladder never say the next box's answer ("8 × 6 fits in 48; 8 × 7 is too many."); a place too small to share: "1 ten for 4 groups. Can every group get 1 ten?" (hint and Look here agree).
- C4-02: a miss on the last subtraction points at the subtraction, not the already-right top box.
- English "outside" note: a miss on the R blank must not play Look here up to the frame showing "313 ÷ 7 = 44 R 5"; stop before the answer (`ShortWay.tsx:48`).
- C4-04 (shared, all labs using BoardCheck): after a right box in the Check, focus moves to the next box (as Practice does) so the iPad keyboard stays open. Log in SHARED_FIXES_LOG.md. Another agent may be editing shared engine files for MG8 Multiplicative Comparison: re-read right before editing; small additive edits.
- C4-05 + C4-06: landscape with keyboard (1180×500): the box being filled and Check visible together; the first-miss help picture must not push the board off screen (put it beside/compact, or scroll the active box into view); no bare-bracket picture that outlines nothing.
- E4-01: blank message uses LEFT_SAY ("Nothing left over? Type 0.") for per-place blanks; no "remainder of 0" wording.
- E4-02: Test prompt "313 ÷ 7. Write the answer on top of the bracket and the remainder after R." (only "and the remainder after R" when R ≠ 0).
- E4-04: "Fill in one blank at a time." E4-05: at remainder 0 "Nothing is left over. 45 ÷ 5 = 9." (no triple "0 left").
- C4-07: update the code comment.
Open for Mr. Lee (no change): should Units 1–4 Tests also be answer boxes only (his 10A full lines vs S-1)? Table in round-4-curriculum.md.
