# MG6 builds — shared-file coordination (2026-12-05)

Three MG6 labs are built and reviewed at the same time by different agents in the same working tree.
Before you edit ANY file outside your own lab folder (`shared/`, `admin-glossary/`, scripts, other labs):

1. Read this file. If another agent has an open line for the same file, keep your change **additive**
   (new exports or optional props; never rename, remove or reorder existing ones), re-read the file
   right before each edit, and touch only your own lines.
2. Add a line under "Open" before you start: date/time, lab, file, what you add.
3. When you're done and type-check is clean for your files, move your line to "Done".
4. Type-check errors in another lab's folder or in another agent's open shared change are not yours.
   Note them in your report; don't fix them.
5. Never revert, reformat or "clean up" code you didn't write.

The LAB_STATUS board, glossaryData.ts and the rule-proposals page are edited only by the lead (not by build, check or fix agents).

## Open

## Done
- 2026-12-05 (Place Value & Fluency builder): NEW file `shared/components/placeWords.tsx` — place-colored words and digits (`pv`, `Digits`, `DigitsSum`, `T3`, `hundredsW`/`tensW`/`onesW`), copied from MG5 Extending's `diagrams/easColors.tsx` (3rd consumer). New file only; the MG5 labs are not touched. Imports `shared/anim/StepFramePlayer.tsx` / `BlockFramePlayer.tsx` / `StepFrameKit.tsx` / `KCheck.tsx` read-only. Done 2026-12-05: type-check clean (0 errors in the whole app); no other shared file edited by this builder.
- 2026-12-05 (Area & Perimeter builder): NEW file `shared/anim/GeoCheck.tsx` — Check/Practice picture helpers for GeoScene frames (GeoShow, GeoPlay, geoPic, geoPlan, geoSteps, still, playMs, yesNoSlots), copied from MG5 Shapes `diagrams/ses.tsx` so a 2nd lab can import them. New file only; MG5 Shapes not touched. Done 2026-12-05: type-check clean; no other shared file edited by this builder (Fractions Foundations imports it read-only).
- 2026-12-05 (Fractions Foundations builder): `shared/components/KCheck.tsx` — additive optional `frac` on `TypeCheck` and `TypeStep` (stacked top/bottom answer boxes; answer "n/d"; `answer`/`why` types widened to number | string). Nothing else in KCheck changes. Done 2026-12-05: type-check clean.
- 2026-12-05 (Fractions Foundations builder): `shared/components/KCheck.tsx` — additive optional `accept` on `TypeCheck` (more than one right answer, e.g. 3 eighths < ☐ eighths takes 4–8; the chip shows what was typed). Leaving it out changes nothing. Done 2026-12-05: type-check clean.
- 2026-12-05 (Fractions Foundations builder): `shared/components/MathText.tsx` — `spokenFraction` says "3 fourths", "1 half", "2 and 3 fourths" (decision 2, all labs; other bottoms keep "over"). Uses `fractionWords` from `shared/tts/mathSpeech.ts` (read only, not changed). Done 2026-12-05: type-check clean.
- 2026-12-05 (Fractions Foundations builder): imports `shared/anim/GeoCheck.tsx` (Area & Perimeter's new file) read-only; no edits. Done 2026-12-05: type-check clean.
- 2026-12-05 (lead): `shared/tts/mathSpeech.ts` — the `word` token's letter range now leaves out × and ÷ (À-ÖØ-öø-ɏ), so the voice says "times" / "divided by" (MG6 Place Value E1-01). All 1,431 ×/÷ lines in src/ changed from raw sign to the word; none still raw. Done.
- 2026-12-05 (lead): `shared/components/MathText.tsx` — a fraction with a "?" part now goes to the voice in words ("?/6" → "blank sixths", "3/?" → "3 over blank") instead of raw "?/6" (spoken "what number 6"). Number fractions unchanged. tsc clean apart from another agent's temporary harness file. Done.
- 2026-12-05 (lead): `shared/tts/reading.ts` + `shared/tts/mathSpeech.ts` — a "?" at the start of a text node right after a word with no space (a colored word, a fraction, a {value} in its own span) is read as the question's punctuation, not "what number". `tokenizeForSpeech` takes an optional `{ glued }`; leaving it out keeps the old reading. "8 + 3 = ?" still says "what number". tsc clean. Done.
- 2026-12-05 (lead): `shared/tts/reading.ts` — a stacked fraction (data-tts-say), a dropdown or a typed box also counts as a word for a "?" right after it (FF round 3 E3-63). Done.
