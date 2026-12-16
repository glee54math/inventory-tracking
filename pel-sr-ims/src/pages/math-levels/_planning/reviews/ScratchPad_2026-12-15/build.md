# Scratch paper: build (2026-12-15)

A shared **Scratch paper** component, its save module and a demo page. It is **not in any lab yet**. Mr. Lee's answers in `mockup/answers.json` and the task brief decided the design: Picture/Scratch tabs in the picture column, a tear-out floating card, a bottom sheet that snaps to 40%, black + rainbow + pink pens, and clearing only on New/Next problem.

## Try it

- **Demo URL (dev):** `http://localhost:5173/inventory-tracking/dev/scratch-paper` (use whatever port `npm run dev` prints). Screenshots in `screenshots/` are named `{size}-{nn}-{state}.png`; the folder also has the 01–13 states plus `02b-grid-eraser-undo`.
  - **On the iPad:** run `npm run dev -- --host`, then open `http://<PC's Wi-Fi IP>:5173/inventory-tracking/dev/scratch-paper` in Safari on the same Wi-Fi.
  - In a deployed build, the same path is **Mr. Lee only** (admin + Mr. Lee as the active worker).
- **What the demo shows:** a fake MG8 Factors screen with a unit list, a picture column, and a question column with 2 steps and the floating number pad.
  - **New problem** clears the paper.
  - A wrong Check brings back the Picture tab, as Look here will.
  - **Times fact (mental math)** turns the pad off.
  - **Test question (no picture)** shows only the Scratch tab.
  - A **"What would be saved"** box lists each record the lab would write. The demo itself never saves.

## How it works for the student

| Action | Result |
|---|---|
| Tap **✏️ Scratch paper** | The picture column shows the paper. **🖼 Picture** switches back. |
| Hold the Scratch tab ~400 ms | The tab lifts (orange glow). |
| …then drag | The tab tears out as a **floating card** under the finger. |
| Drag the card's top bar | Moves it. A drop zone appears at the bottom of the screen. |
| Drop on the bottom zone, or tap **⤓ Bottom** | Docks it as a **bottom sheet** (40% of the screen). Drag the sheet's bar to resize it (180 px to 80%). |
| Drag the card's corner | Resizes it (smallest 280 × 240). |
| **↩ Put back**, or tap the dashed torn-out tab | Back in the column, Scratch tab open. |
| A step is checked | The drawing stays. |
| A wrong answer (Look here) | The Picture tab comes back. The drawing is kept. |
| New problem / Next problem | Saved, then a clean page. The column shows the new picture first; a card or sheet stays where it is. |

- **Tools:** ✏️ Pen, 🧽 Eraser, ↶ Undo, 🗑 Clear all, ▦ Grid (28 px squares).
  - Undo also undoes a Clear all.
  - **Colors:** black (default), red, orange, yellow, green, blue, purple, pink. They are 30 px dots.
  - Yellow ink gets a thin dark-gold outline so it reads on the cream paper.
- **The card never covers the question column.** After a drop, a resize, a rotation or the end of a scroll, it slides beside, above or below the question column, and narrows if it must. If no spot fits on a drop, it docks as the bottom sheet.
  - By default, "the question column" is every sibling of the picture column (`.problem-work` in StepProblem). The `avoid` prop overrides it.
- **The card and sheet never cover the number pad.** They sit at z-index 45, under the read-aloud bar (50) and the number pad (60), and carry `data-numpad-avoid`, so the floating pad picks a spot clear of them when there is one.
  - The sheet adds bottom padding to the page so every question can scroll above it.
  - It scrolls the current step above itself when it opens.
  - A box that gets focus under it scrolls up.
  - The read-aloud bar moves up above it.
- **Drawing details:**
  - Pointer events with `touch-action: none` and coalesced events.
  - Only the first touch draws (palm rest), and a finger is ignored once an Apple Pencil was used.
  - The canvas is scaled by devicePixelRatio (capped at 3).
  - **perfect-freehand** smooths the lines.
  - Long-press callouts, the magnifier, double-tap zoom and text selection are blocked.
  - Strokes are kept in paper px. When the box gets smaller than the ink, everything is drawn smaller, never cut off. It goes back to full size when there is room again or after Clear all.

## Files (all new, except two additive edits)

| File | What |
|---|---|
| `src/pages/math-levels/shared/components/scratch/index.ts` | README comment block + exports |
| `…/scratch/PictureWithScratch.tsx` | The wrapper: tabs, tear-out, card, bottom sheet, drop zone, keeping the card off the question |
| `…/scratch/ScratchPad.tsx` | Tools + canvas (pointer input, DPR, palm rest, fit-to-box) |
| `…/scratch/scratchInk.ts` | Stroke drawing with perfect-freehand (eraser = `destination-out`) |
| `…/scratch/scratchSession.ts` | One problem's strokes, undo/clear history, counts, checkpoints; `markCheckpoint()` |
| `…/scratch/useScratchSession.ts` | New session per `problemKey`; save on key change, unmount, page hide, checkpoint |
| `…/scratch/scratchRecord.ts` | Pure record builder (compact points, size cap) |
| `…/scratch/scratchRecord.test.ts` | Its unit tests (Node, no browser) |
| `…/scratch/scratchSave.ts` | Firestore write + the rules note at the top |
| `…/scratch/scratchTypes.ts` | Types, colors, the per-kind flag, `scratchAllowed()` |
| `…/scratch/scratch.css` | Layout (card, sheet, canvas, drop zone) |
| `src/pages/math-levels/shared/styles/lab-base.css` | **Additive**: `.scr-tab`, `.scr-tool`, `.scr-swatch` button looks, appended at the end |
| `src/pages/admin-scratch-demo/ScratchPaperDemo.tsx` + `.css` | The demo page |
| `src/routes/AppRoutes.tsx` | **Additive**: the `/dev/scratch-paper` route (public on the dev server, Mr. Lee only when built) |
| `src/pages/admin-glossary/glossaryData.ts` | **Additive**: a "Scratch paper" entry (Lab parts), per the keep-the-glossary-updated rule |
| `package.json`, `package-lock.json` | **Added dependency `perfect-freehand` ^1.2.3** (MIT, about 3 KB gzipped, no dependencies of its own) |

I did not touch `shared/engine/*`, `MG8/*`, `components/lab_map/*` or `utils/labOrder.ts`.

## What is saved

- **Path:** `students/{location}/students/{studentDocId}/scratchPads/{autoId}`. This is the student path the Fact Warm-up uses (`moduleProgressService.ts`).
- **One document per used pad.** A used pad has at least one pen stroke. Each save writes the same doc again (`setDoc` on a fixed id).
- **When it saves:**
  - on every `markCheckpoint`;
  - when `problemKey` changes (`endedAt` is set);
  - when the unit unmounts (`endedAt` is set);
  - on `pagehide` / `visibilitychange: hidden`.

  An unchanged pad is not written again.
- **No student** (no signed-in student in `StudentContext`, or `student: null`): nothing is written. Nothing is logged in production; a failed save warns only on the dev server.

**Record fields** (`ScratchRecord` in `scratchTypes.ts`):

| Group | Fields |
|---|---|
| Version | `v: 1` |
| Lab and problem | `level`, `labId`, `unit`, `kind`, `part` (`practice` / `check` / `test`), `problemText` (whitespace collapsed, max 600 chars), `problemKey` |
| Times (epoch ms) | `startedAt`, `firstInkAt`, `lastInkAt`, `savedAt`, `endedAt`. `reason` says why it saved: `problem` / `leave` / `hide` / `checkpoint`. |
| Counts | `undoCount`, `eraseCount`, `clearCount`, `strokeCount`, `pointCount` |
| History | `clears`: the stroke indexes where Clear all happened. Wiped strokes stay in the record, so the teacher still sees them. |
| Paper and input | `grid`, `paper {w, h}` (the largest paper size, for a future viewer), `inputs` (touch / mouse / pen) |
| Strokes | `[{ c: color, e?: 1 (eraser), w: width, t: start ms, d: duration ms, p: [x0, y0, x1, y1, …] }]`. Points are whole CSS px in one flat list, because Firestore can't nest arrays. A point that repeats the last whole px is dropped. Above 20,000 points the record is thinned evenly (`thinned: true`). |
| Checkpoints | `[{ step, right, note?, at: ms, strokes: count on the paper then }]` |

- **No name fields.** A test checks this.
- **Size:** a typical problem is 1–5 KB. The thinning cap keeps the worst case far under Firestore's 1 MiB limit.

## Firestore rules needed (not deployed)

The repo has no rules file, so check the live rules in the Firebase console. If students can already write under `students/{location}/students/{id}/{document=**}`, nothing is needed. Otherwise, add a rule next to the moduleProgress rule:

```
match /students/{location}/students/{studentId}/scratchPads/{padId} {
  allow create, update: if <same check the moduleProgress/attempts writes use>
                        && request.resource.data.v == 1;
  allow read: if <admin / Mr. Lee check>;
  allow delete: if false;
}
```

The same note is at the top of `scratchSave.ts`.

## Integration steps (for later; another agent owns the engine and MG8 right now)

1. **Turn it off for mental-math kinds.** Add an optional field to the engine types (`shared/engine/types.ts`):
   - `ProblemType.scratch?: ScratchKindFlag` (or just `mentalMath?: true`).
   - Optionally `Problem.scratch?` for a per-problem override, and `TestQuestion.scratch?`.

   `scratchAllowed(flag)` returns false for `{ mentalMath: true }` or `{ scratch: false }`. The default is on.
2. **Practice and Checks (`StepProblem.tsx`).**
   - At `<div className="problem-visual…">`, wrap the visual:
     `<PictureWithScratch scratch={cfg} lookHereKey={lookHere ? `${current}-${cur.wrong}-${cur.showMe}` : null}>{hasVis ? <MathText>{vis}</MathText> : null}</PictureWithScratch>`.
   - Pass `null` children when there is no picture, so only the Scratch tab shows.
   - `cfg` needs new optional StepProblem props from the lab shell: `scratch?: { problemKey, info, enabled }`.
   - **problemKey:** use the shell's existing problem identity (the `key` it gives `<StepProblem>`, or `problemKey(problem)` from `retryDebt.ts`), **plus a counter**, so a repeat of the same numbers is a new pad. It must **not** change between steps.
   - **info:** `{ level, labId: MODULE_ID, unit: unit.id, kind: bucket ?? type label, part: "practice" | "check", problemText: title + story + first prompt as text }`. `nodeText()` in `engine/noRepeat.ts` turns ReactNodes into text.
3. **Checkpoints.** In `StepProblem.submit()`, after grading, call `markCheckpoint({ step: i + 1, right })`. Optional notes: `"show me"` on Show me, `"retry"` on Try one like it.
4. **Tests (`UnitTest.tsx`).**
   - Wrap `q.visual` the same way. When a question has no visual, still render `<PictureWithScratch scratch={…}>{null}</PictureWithScratch>`, which gives a Scratch tab that opens and closes the paper in place.
   - `problemKey` = test attempt + question index, so each question gets its own pad.
   - `part: "test"`. Call `markCheckpoint` when an answer is recorded.
   - Mr. Lee's answers include Tests. Keep `scratch` off for test kinds that are mental math.
5. **MG8 Factors pilot (Units 2–3, per the answers).**
   - In the lab shell, pass `scratch` only for the Factor Pairs and Prime/Composite units, and only for Practice + Check + Tests.
   - Set `mentalMath: true` on bare-fact kinds.
   - Import `lab-base.css` (already done by every lab). `scratch.css` comes in with the component.
6. **Rules:** deploy the Firestore rule above before turning the pilot on for students.
7. **Teacher view (later):** a report that reads `scratchPads` per student and replays the strokes. The record keeps stroke order, timing, clears and checkpoints for that.

## Verification

- `npx tsc --noEmit -p tsconfig.app.json`: clean.
- `npx eslint` on the new and changed files: clean.
- `npx vite build`: built. The demo is its own lazy chunk, `ScratchPaperDemo-*.js`, 31 KB (11 KB gzip). It includes the number pad and perfect-freehand.
- **Unit tests:** `node --experimental-strip-types src/pages/math-levels/shared/components/scratch/scratchRecord.test.ts` runs 5 tests, all passing. They cover:
  - an untouched or eraser-only pad doesn't save;
  - every field is present and there are no name fields;
  - whole-px flat points, with repeats dropped;
  - thinning past 20,000 points, keeping the last point;
  - problem text is cut at 600 characters; checkpoints are kept.
- **Headless Edge (CDP from Node 22)** against the dev server, with touch emulation at DPR 2, at all 6 sizes. Results are under RESULTS below. Screenshots are in `screenshots/`, named `{size}-{nn}-{state}.png`.

All of these passed at **1366×1024, 1180×820, 1133×744, 1024×768, 820×1180 and 768×1024**. The raw numbers are in `screenshots/_report.json`.

| Check | Result |
|---|---|
| Quick tap on the Scratch tab | Switches tabs; the canvas backing store is 2× its CSS size (DPR). |
| Drawing (touch, 6 strokes × 3 colors) | Ink drawn. Yellow shows its gold outline. |
| Grid, eraser, undo | The grid shows. Two eraser passes, then Undo removes the 2nd pass. |
| Clear all, then Undo | Clear all empties the page; Undo brings every stroke back. |
| Wrong Check | Picture tab comes back; the drawing is unchanged (pixel count equal). |
| Right Check → step 2 | The drawing is unchanged. |
| Hold 550 ms | The tab lifts. |
| Hold + drag | Floating card. Dropped on the question column, it slid clear (no overlap with `.problem-work` after drop, bar drag or corner resize). |
| Drawing on the card | The card doesn't move. |
| Dragging the card's bar | No ink is added. |
| Corner resize (mouse) | Works. |
| Drag to the bottom | The drop zone lights up; drop makes a sheet 40% of the screen tall. |
| Sheet handle drag | Resizes the sheet. |
| Body padding with the sheet open | Equals the sheet height; the active step is scrolled above the sheet. |
| Number pad with the sheet open | Opens on top of the sheet, never under it. |
| Put back | Returns to the tab with all the ink. |
| New problem | A "problem (ended)" record with the **old** problem's text (84); the new pad is empty (0 ink pixels). |
| Two fingers drawing at once + one mouse stroke | The record shows 2 strokes (palm rest works). |
| Mental-math kind | 0 tabs; the plain picture column shows. |
| Test kind with no picture | Only the Scratch tab shows, and it opens the paper. |

- **1024×768 (one-column layout, short screen):** the question column fills nearly the whole screen, so a torn-out card has nowhere to sit clear of it. As designed, it docks straight to the bottom sheet (`1024x768-06-card.png`). The snap-zone and card shots don't exist for this size.
- **A bug found and fixed in testing:** the old pad's record was taking the next problem's text when the problem changed (`useScratchSession.ts`).
- **Not fixed: the rail in portrait.** At 768×1024 the card can be moved over the top unit bar (the horizontal `.rail`) (`768x1024-07-card-moved-resized.png`). If that matters, `clampCard` can treat the bar's bottom edge as the top limit.
- **The column in one-column layouts.** In layouts at ≤1040 px wide (1024×768, portrait), the paper in the column is about 340 px tall and pushes the question down. On those screens the card or the bottom sheet is the better place to work.

## What I couldn't test

- **Firestore writes.** There is no student login in a headless run. The demo passes `student: null`, and the record builder is unit-tested instead. The `setDoc` path and the rules are untested.
- **A real iPad.**
  - Safari's own long-press callout and magnifier, the edge-swipe Back gesture and rotation.
  - Apple Pencil pressure and palm rejection with a real Pencil (only emulated touch and mouse were tested).
  - Real finger feel and lag.

  Mr. Lee should try the demo on his iPad.
- **`pagehide` saves** when Safari closes: the browser may cut the write short. The next checkpoint or problem change saves again, as long as the page is still open.
