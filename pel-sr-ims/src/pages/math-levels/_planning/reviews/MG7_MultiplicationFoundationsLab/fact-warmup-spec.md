# Fact Warm-up — spec (Mr. Lee 2026-12-06)

Source: Mr. Lee's answer to decision 10 (strategy first every time; memorizing facts is a separate
skill practiced alongside) and his follow-up: "10 warm up questions, and have it be timed. Make sure
the student is aware that they are being timed ('3, 2, 1, Start'). … a clean way for me (Mr. Lee) to
monitor the facts that the students are successful in, how many attempts it takes to get the answer
right, and how long they take per question + total time. Feel free to have other metrics."

Scope: MG7 Multiplication Foundations first. Build it as a **shared** piece
(`shared/components/FactWarmup.tsx` + `shared/engine/factWarmup.ts`) so Division can reuse it later
for ÷ facts; only Multiplication turns it on now.

## Student side

**Where:** a "⚡ Fact Warm-up" button at the top of Practice in Units 4 Facts, 5 Patterns and 6 Tens
(after the student has met the Facts unit's strategies). It is offered once per Practice visit
(a gentle prompt, not a lock), and can be opened again any time from the button. No stars, and it
never changes unit progress, mastery or Test scores (Honest stars rule).

**Which facts:** only fact groups the student has already met in the Facts unit (2s, 5s, 10s → 3s,
4s, 8s → 6s, 7s → 9s → squares and neighbors; × 0 and × 1 included once met). Draw 10, no repeats
in one warm-up, both orders allowed (6 × 8 and 8 × 6 are tracked as the same fact). Missed or slow
facts from the last warm-ups come back first (up to 4 of the 10), the rest are random from the met
groups.

**Flow:**
1. Start card: "10 facts. You will be timed. Go as fast as you can and still be right." Big
   **Start** button.
2. Countdown, big and spoken: "3… 2… 1… Go!" (one per second; read-aloud voice; respects mute).
3. One fact at a time, bare: "7 × 8 = ☐", typed with the iPad keyboard (`inputMode="numeric"`),
   Enter or a Check button. A visible timer runs (total time, ticking, top right) so the student
   always knows they are timed.
4. Wrong: "Not yet. Try again." The same fact stays; the timer keeps running. After the 3rd wrong
   try: show the answer ("7 × 8 = 56") for 2 s, count it as missed, move on. (No strategy picture
   here: this is the memory drill; the strategy lives in Practice.)
5. Right: short ✓ (no star) and the next fact.
6. End card: total time, "8 of 10 right on the first try", the facts to work on (the misses and
   the slowest 2), and "Beat your time next warm-up!" with their best time so far. Buttons:
   "Back to Practice" and "Do another warm-up".
7. Leaving in the middle (closing it) saves nothing as finished; it is logged as `quit` with what
   was done so far.

Timing details: time per question runs from when the fact shows to the right answer (or the
reveal); the countdown is not counted; total = sum of question times. Pause the clock if the tab is
hidden (iPad lock/app switch) and note `paused: true`.

## Data saved (one record per warm-up)

Use the existing append-only attempts log (its Firestore path and rules already work):
`students/{location}/students/{studentId}/moduleProgress/{moduleId}/attempts`, via
`logModuleAttempt`. Extend `ModuleAttempt` (in `utils/moduleProgressTypes.ts`) additively:

```ts
mode: "problem" | "test" | "warmup";
warmup?: {
  op: "×";                      // later "÷"
  totalMs: number;
  finished: boolean;            // false = quit early
  paused?: boolean;
  items: {
    a: number; b: number;       // as shown
    fact: string;               // order-free key, small first: "6x8"
    tries: number;              // 1 = right first try; 4 = revealed after 3 wrong
    right: boolean;             // false = revealed
    ms: number;                 // time on this fact
    typed: number[];            // wrong answers typed (for spotting error patterns, e.g. 7×8=54)
  }[];
};
```
Also keep a small local cache (localStorage, like useModuleProgress) of the student's last 5
warm-ups so the "missed facts come back" and "best time" work offline.

## Mr. Lee's view: "Fact Warm-up Report"

A Mr. Lee-only board on the All Levels page, lazy-loaded like `ReviewStatusBoard` /
`LabMapBoard` (`pages/AllLevelsPage.tsx`), in a new folder `pages/admin-fact-warmups/`. It reads the
warm-up records for the students at a location (pick the location; students list the same way other
admin views do).

1. **Class table** (one row per student, sortable): warm-ups done, last warm-up date, latest total
   time, best total time, time trend (last 5, tiny bars), first-try right % (last 5), facts known
   (see below) out of 100, and the 3 facts to work on.
2. **Student page** (click a row):
   - **Fact grid** 0–10 × 0–10 (order-free, so the grid is symmetric). Each cell colored:
     - Known (green): right on the first try in each of its last 2 appearances, each under 3 s.
     - Getting there (yellow): right on the first try, but slow (≥ 3 s), or only once so far.
     - Work on it (red): missed or needed 2+ tries in its last appearance.
     - Not seen yet (grey).
     Tapping a cell shows that fact's history: date, tries, seconds, wrong answers typed.
   - **Warm-up list**: each warm-up's date, total time, first-try right, quit or finished;
     expands to the 10 facts with tries and seconds each.
   - **Other useful numbers:** average seconds per fact, slowest 5 facts, most-missed 5 facts,
     most common wrong answers (e.g. 7 × 8 → 54, 6 × 9 → 56), and which fact groups (2s, 5s, …)
     are strong or weak.
3. The 3-second "known" line is a constant in one place (`FACT_KNOWN_MS = 3000`) so Mr. Lee can
   change it.

Plain words on the board, no codes. Add a glossary entry ("Fact Warm-up") and a line in
`admin-glossary/glossaryData.ts` (the lead does the glossary at wrap-up).

## Checks for the build
- Type-check, eslint, vite build.
- Headless screenshots at 820×1180 and 1180×820: start card, countdown, a question with the timer,
  a wrong try, the end card; the report's class table and student page with sample data (a local
  sample only, never written to Firestore from the test harness).
- Nothing in the warm-up changes stars, mastery or Test scores.
