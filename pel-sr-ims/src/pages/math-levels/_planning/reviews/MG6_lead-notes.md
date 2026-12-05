# MG6 sitting — lead notes for the wrap-up (2026-12-05)

Items to carry into summary.md / LAB_STATUS / glossary / the rule-proposals page.

## Made these, tell me if wrong
- `MG7/QuadrilateralsAndPartitioningLab/units/PartitioningEqualAreas.tsx:50`: the Check choices "1/4 (one fourth)" and "1/2 (one half)" became "1/4" and "1/2". The shared fraction-voice change (MG6 Fractions decision 2) made a screen reader say "one fourth (one fourth)". Source: MG6 Fractions round 0.

## For the lead to edit at wrap-up
- LAB_STATUS: MG6 Fractions Foundations built round 0 on 2026-12-05, read-aloud on.
- Glossary: KCheck fraction boxes (`frac`), KCheck `accept` (more than one right answer), screen readers say fraction names; GeoCheck (Area); placeWords (Place Value).
- Rule ideas from Fractions round 0: the MG6 read-aloud exception (ask him); spoken fractions use names in all labs (tell me if wrong); fraction boxes typed top first (grades 3+); `diagrams/ff.tsx`, Shade, MakeMarks and CutAgain as shared-code candidates (log only).
- Place Value round 0: LAB_STATUS "Built (round 0) 2026-12-05". Glossary: Unit 4 renamed "Multiplying by Tens"; "?" end boxes, dashed middle mark, distance arcs, written column beside the blocks, Times facts button; "Is Jay right?" / "Is Ana right?"; words-first rounding draws; Tests never repeat a question in one sitting. Rule ideas: grades 3+ keep read-aloud without EarlyLearnerProvider (ask him, same as decision 1); Tests never repeat a question in a sitting (all labs; ask whether it belongs in the shared engine). Internal bucket ids still say Regroup/Borrow (hidden; renaming them resets saved progress, so they stay).
- Area round 0: LAB_STATUS "Built (round 0) 2026-12-05". Glossary: new unit titles U3 "Split a Rectangle to Find Area", U4 "Area of Shapes Made of Rectangles", U5 "Perimeter: the Distance Around"; shared GeoCheck. Rule ideas (source MG6 Area): thicker line after every 5th square (propose: all grid pictures, grades 3–5); rows first, then write 3 × 7 (ask, tied to the MG7 order question); no rectangle-perimeter formula (grade 3). Old TilingGrid/PolygonOutline/RectanglePieces/lib/grid.ts deleted. Open: 390 px is cut off in headless Edge (likely a tool limit), so check it on a real phone.
- Fractions open: the fraction boxes need Enter to move to the bottom box; there's no vocabulary.md for the lab.

## Shared fix by the lead (log in SHARED_FIXES_LOG at wrap-up; "made these, tell me if wrong")
- `shared/tts/mathSpeech.ts:138`: × and ÷ were read as part of a word, so the voice never said "times" / "divided by" in ANY lab. The letter range now leaves them out. Checked before/after on all 1,431 ×/÷ lines in src/: all now say "times" / "divided by", none still raw. Source: MG6 Place Value round 1 English E1-01; all labs.
- Shared engine idea (Place Value round 2 E2-38): `shared/engine/StepProblem.tsx:235` wrong-choice line "Reread each choice and test it against the picture." is an idiom and can show with no picture on screen; choice steps can't set their own line. Proposal for the rule page (all labs): plain line "Not that one. Look again." plus an optional per-step miss line. Not changed yet (all labs).
- Place Value titles still open for Mr. Lee: Unit 3 "Subtracting" vs "take away" (E1-18), lab title "Fluency" (E1-27).
- Area call (round 2, C2-08): "Choose the cut" now takes ANY cut that makes two rectangles (✓); a cut not after 5 adds "That works. Rows of 5 are easy to add, too." Made this, tell me if wrong.
- Area shared items still open (round 1/2): C1-25 Walk-around pair is small at 820 (shared StepCarousel stacking); C1-27 shared "Turn on sound" banner covers the bottom of the screen until closed. List on the rule page as shared fixes to schedule.
- Shared fix by the lead (Fractions round 2 E2-38, all labs): `shared/components/MathText.tsx` StackedNumber — a "?" fraction was spoken "what number 6"; now "blank sixths" (named bottoms) or "blank over 9" / "3 over blank". Screen-reader label matches. Made this, tell me if wrong.
- Shared fix by the lead (Fractions round 2 fixer's find, all labs): `shared/tts/reading.ts` visit() + `tokenizeForSpeech({ glued })` — "How many parts are <blue>blue</blue>?" was read "...blue what number" in any lab with a colored word or value right before "?". Now the "?" is punctuation there; "= ?" still says "what number". Fractions' own invisible-joiner workaround (QM) is now unneeded but harmless. Made this, tell me if wrong.
- Fractions round 2: toolbar padding (110 px bottom, lab CSS) could move to the shared read-aloud layout for every lab (C2-09) — shared item to schedule. C2-11 (wrong Yes/No button look in the shared engine) — ask.
