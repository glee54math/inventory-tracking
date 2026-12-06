import { useEffect, useRef, useState, type ReactNode } from "react";
import { Segmented } from "../engine/controls";
import { ReadAloud } from "../tts/ReadAloud";
import { lookHereSpot, useLookHereRequest } from "../lib/lookHere";
import { PlayStopButton, usePlayer } from "./player";
import { SpeakSteps } from "./voice";
import { useWatchFirstResume, useWatchFirstSource } from "./watchFirst";
import { reducedMotion } from "./timing";

/*
 * ExploreCarousel (2026-12-01): the K–5 Explore "watch it happen" pattern in
 * one piece. A few examples play one after another on their own (before →
 * action → after, ~1 s per item), with ▶️ Play / ⏹️ Stop and tabs to pick
 * one. Built from MG2's carousels (Units 3, 4, 7); MG2 itself uses the same
 * `usePlayer` engine directly because its tabs are two-level.
 *
 *   <ExploreCarousel
 *     label="Example"
 *     examples={[
 *       { id: "36", label: "36", spot: "pv-build",
 *         say: "3 tens and 6 ones make 36.",
 *         render: ({ playing, keepEnd, onFinished }) => (
 *           <BuildPlayer n={36} playing={playing} keepEnd={keepEnd} onFinished={onFinished} />
 *         ) },
 *       …
 *     ]}
 *     onSeen={() => setSeen(true)}   // gate the Check until one full play
 *   />
 *
 * - The render's player must call `onFinished` once its after picture has
 *   held (useSteps' onFinished does this). It is keyed per example and run,
 *   so every Play starts from the before picture.
 * - `spot`: a CFU "Look here" id. The carousel jumps to that example, waits
 *   for the scroll, plays it once and holds the end (no moving on).
 * - `onSeen`: called once, when every example has played through (or a
 *   Look-here play finished). Use it for "gate buttons until seen".
 * - Reduced motion: no autoplay; Play shows each example's after picture.
 * - Step captions (StepSay) are read aloud while it plays (2026-12-01);
 *   after one full pass of the autoplay loop, or as soon as the student taps
 *   anything outside the carousel (round 2, C2-01), it goes quiet until the
 *   student taps Play, a tab or a "Look here". A Look-here play waits for
 *   the "Look here" line to finish first (C2-02).
 * - "Watch first": the first example that plays through opens the Check
 *   (shared/anim/watchFirst.tsx; only if the shell turned it on).
 * - Tapping a tab plays that example once and holds its end (MG1 C1-10).
 * - `lookFrom` (optional): a Look-here play of that example starts at this
 *   step (passed to render as `startAt`), so it reaches the spot its line
 *   names within a few seconds (MK2 anim C1-10). Play and tabs still start
 *   from the before picture.
 * - `moreSpots` (optional, opt-in; MK2 anim2 round 2, Mr. Lee 2026-12-02):
 *   more "Look here" ids on the same example, each with its own start step
 *   (e.g. "who has more" from the start, "count the extras" from the ring).
 * - Buttons use the shared look (lab-base.css); nothing to style per lab.
 * - `layout="pair"` (opt-in; Mr. Lee 2026-12-02, MK1/MK3/MK4 mockup review;
 *   all animated labs): the first two examples sit SIDE BY SIDE (the 2nd to
 *   the right of the 1st, like the CFU follow-up column; they wrap under on
 *   a narrow screen) instead of behind a tab, so students see more with less
 *   clicking. Examples after the first two (a 3rd+ that teaches a different
 *   idea) stay as tabs next to a tab for the pair (`pairLabel`). A 2nd
 *   example must serve a purpose (a different case, not a repeat).
 *   ONLY ONE PICTURE MOVES AT A TIME (Mr. Lee 2026-12-05, all labs; replaces
 *   the 2026-12-02 "both move at the same time"). Each side has its own
 *   ▶️ Play / ⏸️ Pause. Opening pass: the left plays with its voice while the
 *   right waits at its before picture; when the left ends it holds its end
 *   picture and the right plays (with its voice, if the left was heard).
 *   After that pass nothing loops: both hold their end pictures. Tapping Play
 *   on one side stops the other side. Its own Play, the
 *   pair's tab or a "Look here" gives a picture the voice again. "Watch
 *   first" opens after the left one plays once (or a Look-here play of
 *   either). Reduced motion: no autoplay; each Play shows that picture's
 *   after picture.
 *   During a "Look here" the OTHER picture stops at its start (before)
 *   picture while the looked-at side plays, and stays still afterwards.
 *   Each side's render gets `compact: true` (a column about 300 px wide), and
 *   fixed-size stages use <FitWidth> (shared/anim/FitWidth.tsx) so they shrink
 *   to the column instead of running off the edge.
 *   Extra tabs play once on their own (Mr. Lee 2026-12-03, MG2 Watch round 1
 *   C1-03; all labs, only pair layouts with more than 2 examples): after the
 *   pair's spoken turns (left, then right), the carousel opens each extra tab
 *   in order and plays it once with its voice, then goes back to the pair and
 *   both sides loop quietly (the one spoken pass). Only while the pair is
 *   still in its spoken pass (MG2 Watch round 2, C2-01; Claude 2026-12-03,
 *   easy to undo): if the student has tapped outside the carousel (e.g. into
 *   the Check), the carousel stays on the pair and never switches tabs above
 *   where they are working; a tap outside during a tab skips the rest and goes
 *   back to the pair. While a tab plays, the carousel keeps at least its
 *   height from before (min-height), so nothing below it moves up. This
 *   happens once per visit; a Look here, a tab tap or a side's Play before or
 *   during it ends it and works as before. "Watch first" is unchanged (the
 *   left's first pass opens the Check).
 *
 *     <ExploreCarousel layout="pair" pairLabel="6 and 57" examples={[left, right, byTens]} />
 *
 * - `onPassDone` (optional; MG2 Unit 5's two rows): called once, when the
 *   opening pass is over (the pair's turns and the extra tabs, or a tabs
 *   carousel's first loop), or when the first play the student started (a
 *   Look here, a tab, a side's Play) ends. Use it to start a second carousel
 *   after this one's voice is done.
 * - `quiet` (optional): autoplay with no spoken turns (both sides move, no
 *   voice) until the student taps Play, a tab or a Look here.
 * - `paused` (optional): while true, every picture stops at its before
 *   picture (e.g. a Look here into ANOTHER carousel on the page; MG2 Unit 5
 *   C1-08). When it turns false, pictures that were moving start again,
 *   quietly. `onLookDone`: called when a Look-here (or tab) play ends.
 */

export interface CarouselExample {
  id: string;
  /** The tab's text. */
  label: string;
  /** Optional "Look here" spot id for this example. */
  spot?: string;
  /** What the example says under the picture (read aloud; the Look-here key line). */
  say?: ReactNode;
  /** Optional: the step a "Look here" play of this example starts at (see above). */
  lookFrom?: number;
  /** Optional: more "Look here" ids on this example, each with its own start step. */
  moreSpots?: { spot: string; lookFrom?: number }[];
  /**
   * `compact` is true for a side of a side-by-side pair (a column about 300 px
   * wide): players that have a smaller size use it (2026-12-02 retrofit review C1-06).
   */
  render: (p: { playing: boolean; keepEnd: boolean; onFinished: () => void; startAt?: number; compact?: boolean }) => ReactNode;
}

export function ExploreCarousel({
  examples,
  label = "Example",
  autoplay = true,
  loop = true,
  showTabs = true,
  layout = "tabs",
  pairLabel,
  onSeen,
  onChange,
  onPassDone,
  quiet = false,
  paused = false,
  onLookDone,
}: {
  examples: CarouselExample[];
  /** The tabs' name (read aloud). */
  label?: string;
  /** Start playing on its own (K–5 default). */
  autoplay?: boolean;
  /** After the last example, start again from the first (else stop). */
  loop?: boolean;
  showTabs?: boolean;
  /** "pair": the first two examples side by side (see above). Default "tabs". */
  layout?: "tabs" | "pair";
  /** The pair's tab label when there are more examples (default "A and B" from the two labels). */
  pairLabel?: string;
  onSeen?: () => void;
  /** Tells the page which example is showing (e.g. to change a line elsewhere). */
  onChange?: (id: string) => void;
  /** Called once when the opening pass (or the student's first play) is over (see above). */
  onPassDone?: () => void;
  /** Autoplay without the spoken turns (see above). */
  quiet?: boolean;
  /** Hold every picture at its before picture while true (see above). */
  paused?: boolean;
  /** Called when a Look-here or tab play ends. */
  onLookDone?: () => void;
}) {
  const [index, setIndex] = useState(0);
  // While the current play came from a "Look here": the step it starts at (`lookFrom`).
  const [fromLook, setFromLook] = useState(false);
  const [lookStart, setLookStart] = useState<number | undefined>(undefined);
  const pair = layout === "pair" && examples.length >= 2;
  // Single view (tabs layout, or a pair layout's 3rd+ tab).
  const p = usePlayer({ autoplay: autoplay && !pair });
  // Pair view: each side its own player; only one moves at a time (Mr. Lee 2026-12-05).
  // `turn` = whose captions are spoken. The right waits until the left's first pass ends.
  const L = usePlayer({ autoplay: autoplay && pair });
  const R = usePlayer({ autoplay: false });
  // A side that finished a pass holds its end picture (until it plays again).
  const [held, setHeld] = useState<[boolean, boolean]>([false, false]);
  const hold = (side: 0 | 1, v: boolean) => setHeld((h) => (side === 0 ? [v, h[1]] : [h[0], v]));
  // The left's pass hands the turn to the right (opening pass, or the pair tab). Off once the student takes over.
  const handOff = useRef(true);
  const [turn, setTurn] = useState<0 | 1 | null>(0);
  const [sideLook, setSideLook] = useState<{
    side: 0 | 1;
    start?: number;
  } | null>(null);
  const played = useRef(new Set<string>());
  // Reduced motion: the pair tab played both sides once; the left's end hands the voice to the
  // right (MK3 anim review round 3, C3-26).
  const pairTabOnce = useRef(false);
  // During a pair Look-here: the side waiting at its start, to restart when the looked-at side ends (C1-04).
  const lookWaiting = useRef<0 | 1 | null>(null);
  const seen = useRef(false);
  const watched = useWatchFirstSource();
  const ex = examples[Math.min(index, examples.length - 1)];
  const inPair = pair && index < 2;
  // Extra tabs' play-once after the pair's turns (C1-03): the tabs still to play while it runs
  // (null when not running), whether it has run (or the student took over), and its voice.
  const tourLeft = useRef<number[] | null>(null);
  const tourDone = useRef(false);
  const passFired = useRef(false);
  // While the extra tabs play once: the carousel's height before the tour, held as its min-height
  // so the Check and number pad below never move up (MG2 Watch round 2, C2-01).
  const [holdHeight, setHoldHeight] = useState<number | null>(null);

  // `quiet`: autoplay with no voice (the turns still pass, silently).
  useEffect(() => {
    if (!quiet) return;
    L.hush();
    R.hush();
    p.hush();
    // Once, on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = (i: number, look = false, start?: number) => {
    setFromLook(look);
    setLookStart(start);
    setIndex(i);
    onChange?.(examples[i].id);
  };
  const markSeen = () => {
    if (seen.current) return;
    seen.current = true;
    onSeen?.();
  };
  /** The opening pass (or the student's first play) is over. */
  const passDone = () => {
    if (passFired.current) return;
    passFired.current = true;
    onPassDone?.();
  };
  /** The student took over (Look here, tab, a side's Play): no extra-tab play-once now. */
  const endTourByHand = () => {
    tourLeft.current = null;
    tourDone.current = true;
    setHoldHeight(null);
  };
  /** Open extra tab `list[0]` and play it once, with its voice. */
  const playTourTab = (list: number[]) => {
    const [i, ...more] = list;
    tourLeft.current = more;
    go(i);
    p.play();
  };
  /**
   * After the pair's spoken turns: each extra tab plays once, then back to the pair (C1-03).
   * Only while the pair is still talking (C2-01 b): the caller checks that.
   */
  const startTour = () => {
    tourDone.current = true;
    const h = p.rootRef.current?.offsetHeight;
    if (h) setHoldHeight(h);
    L.stop();
    R.stop();
    setTurn(null);
    playTourTab(examples.slice(2).map((_, k) => k + 2));
  };
  /** The last extra tab is done (or the student tapped outside during it): back to the pair, both looping quietly. */
  const endTour = () => {
    tourLeft.current = null;
    setHoldHeight(null);
    go(0);
    p.stop();
    setSideLook(null);
    setTurn(null);
    // One picture at a time: back on the pair, both hold their end pictures.
    passDone();
  };

  // `paused` (C1-08): stop at the before pictures; when it ends, what was moving moves again, quietly.
  const wasMoving = useRef(false);
  const lastPaused = useRef(paused);
  useEffect(() => {
    if (lastPaused.current === paused) return;
    lastPaused.current = paused;
    if (paused) {
      wasMoving.current = L.playing || R.playing || p.playing;
      tourLeft.current = null;
      tourDone.current = true;
      setHoldHeight(null);
      lookWaiting.current = null;
      L.stop();
      R.stop();
      p.stop();
      L.bump();
      R.bump();
      p.bump();
      setTurn(null);
      setSideLook(null);
    } else if (wasMoving.current && !reducedMotion()) {
      wasMoving.current = false;
      if (pair) {
        // One picture at a time: the pair stays still (its Play buttons start a side).
        go(0);
      } else {
        p.play();
        p.hush();
      }
    }
    // Only when `paused` changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused]);

  useLookHereRequest((id) => {
    let i = examples.findIndex((e) => e.spot === id);
    let start = i >= 0 ? examples[i].lookFrom : undefined;
    if (i < 0) {
      i = examples.findIndex((e) => e.moreSpots?.some((m) => m.spot === id));
      if (i < 0) return;
      start = examples[i].moreSpots!.find((m) => m.spot === id)!.lookFrom;
    }
    endTourByHand();
    if (pair && i < 2) {
      // Pair: that side plays once from `lookFrom` with the voice. The other side waits at its
      // start (before) picture until the looked-at side finishes (retrofit review C1-04), so the
      // silent side can't show a Check answer at the Look-here moment.
      const side = i as 0 | 1;
      pairTabOnce.current = false;
      handOff.current = false;
      hold(side, false);
      hold(side === 0 ? 1 : 0, false);
      go(0);
      setSideLook({ side, start });
      setTurn(side);
      p.stop();
      (side === 0 ? L : R).playOnceAfterScroll();
      const other = side === 0 ? R : L;
      other.stop();
      other.bump();
      lookWaiting.current = side === 0 ? 1 : 0;
      return;
    }
    go(i, true, start);
    p.playOnceAfterScroll();
  });

  /** A pair side finished one pass (its picture holds its end briefly, then starts over). */
  const onSideFinished = (side: 0 | 1) => {
    const me = side === 0 ? L : R;
    played.current.add(examples[side].id);
    // Watch first: the left's first pass, a Look-here pass, or any pass heard with the voice (C2-21).
    if (side === 0 || me.lookOnce || turn === side) watched();
    if (played.current.has(examples[0].id) && played.current.has(examples[1].id)) markSeen();
    if (me.lookOnce) {
      // A Look-here (or tab) play: hold the end; the voice is done for now.
      me.stop();
      onLookDone?.();
      if (lookWaiting.current !== null && lookWaiting.current !== side) {
        // The Look-here side is done; the other side stays still (one picture at a time).
        lookWaiting.current = null;
        if (turn === side) setTurn(null);
        passDone();
        return;
      }
      if (side === 0 && turn === 0 && pairTabOnce.current) {
        // Reduced motion, back on the pair tab: the right's turn to talk (C3-26).
        pairTabOnce.current = false;
        setTurn(1);
        R.playOnce();
        return;
      }
      if (turn === side) setTurn(null);
      passDone();
      return;
    }
    // One picture at a time (Mr. Lee 2026-12-05): a finished side holds its end picture; no loop.
    me.stop();
    hold(side, true);
    if (side === 0 && handOff.current) {
      // The left's pass is done: the right's turn. If the left was heard (or the carousel is `quiet`),
      // the right plays now (quietly with `quiet`); if the student moved on (into the Check), it waits.
      handOff.current = false;
      if (L.speak || quiet) {
        setTurn(1);
        hold(1, false);
        R.play();
        if (quiet) R.hush();
      } else {
        setTurn(null);
        passDone();
      }
    } else if (turn === side) {
      // The right's turn is over: each extra tab plays once with its voice, then back to the pair
      // (Mr. Lee 2026-12-03, C1-03). Only if the right was still talking (C2-01 b): once the
      // student has tapped outside (e.g. into the Check), the carousel stays on the pair, so the
      // picture above them never switches on its own. Not with reduced motion.
      if (side === 1 && !tourDone.current && examples.length > 2 && autoplay && !reducedMotion() && R.speak) startTour();
      else {
        if (side === 1) tourDone.current = true;
        setTurn(null);
        passDone();
      }
    }
  };
  /** A side's own Play / Stop: Play starts that side over and gives it the voice. */
  const toggleSide = (side: 0 | 1) => {
    const me = side === 0 ? L : R;
    pairTabOnce.current = false;
    lookWaiting.current = null;
    endTourByHand();
    if (sideLook?.side === side) setSideLook(null);
    if (me.playing) {
      // Pause holds the picture where it is; Play goes on from there (Mr. Lee 2026-12-04, all labs).
      me.pause();
      if (turn === side) setTurn(null);
      passDone();
    } else {
      // Only one picture moves: starting this side stops the other one (Mr. Lee 2026-12-05).
      handOff.current = false;
      const other = side === 0 ? R : L;
      if (other.playing || other.paused) {
        other.stop();
        other.bump();
        hold(side === 0 ? 1 : 0, false);
      }
      hold(side, false);
      setTurn(side);
      // Reduced motion: one play that holds its after picture (C2-17).
      if (reducedMotion()) me.playOnce();
      else me.play();
    }
  };

  // A tap on the locked Check or "Show me the picture" (Mr. Lee 2026-12-05, all labs): the
  // picture that opens the Check plays (if nothing is moving) and is returned, so the page can
  // scroll to it and outline it. In the pair that is the left one (or the side that is moving).
  useWatchFirstResume(() => {
    if (inPair) {
      if (L.playing) return L.rootRef.current;
      if (R.playing) return R.rootRef.current;
      if (!reducedMotion()) toggleSide(0);
      return L.rootRef.current;
    }
    if (!p.playing && !reducedMotion()) {
      setFromLook(false);
      p.play();
    }
    return p.rootRef.current;
  });

  const onFinished = () => {
    played.current.add(ex.id);
    watched();
    if (p.lookOnce) {
      markSeen();
      onLookDone?.();
      passDone();
      return p.stop();
    }
    if (played.current.size >= examples.length) markSeen();
    if (tourLeft.current !== null) {
      // Pair layout, extra tabs playing once after the pair's turns (C1-03). If the student tapped
      // outside during a tab (it went quiet), skip the rest and go back to the pair (C2-01 b).
      if (tourLeft.current.length && p.speak) playTourTab(tourLeft.current);
      else endTour();
      return;
    }
    if (index < examples.length - 1) go(index + 1);
    else if (loop) {
      // Back to the first (a new run, so a one-example carousel starts over too).
      // One full pass has been heard: keep moving, stop talking.
      go(0);
      p.bump();
      p.hush();
      passDone();
    } else {
      p.stop();
      passDone();
    }
  };

  const renderSide = (side: 0 | 1) => {
    const e = examples[side];
    const me = side === 0 ? L : R;
    const look = sideLook?.side === side ? sideLook.start : undefined;
    return (
      <>
        <div className="control-row">
          <PlayStopButton playing={me.playing} onClick={() => toggleSide(side)} />
        </div>
        {/* Keyed by example and run: each new Play (and each loop) starts from the before picture. */}
        <div key={`${e.id}-${me.run}`}>
          {e.render({
            playing: me.playing,
            keepEnd: me.lookOnce || held[side],
            onFinished: () => onSideFinished(side),
            startAt: look,
            compact: true,
          })}
        </div>
        {e.say && (
          <ReadAloud as="p" className="muted small" data-look-here-key>
            {e.say}
          </ReadAloud>
        )}
      </>
    );
  };
  const spotWrap = (e: CarouselExample, inner: ReactNode) => (
    <div key={e.id} {...(e.spot ? lookHereSpot(e.spot) : {})} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {(e.moreSpots ?? []).reduce<ReactNode>(
        (acc, m) => (
          <div {...lookHereSpot(m.spot)}>{acc}</div>
        ),
        inner,
      )}
    </div>
  );

  const body = (
    <>
      {/* Keyed by example and run: each example and each new Play starts from the before picture
          (two examples drawn by the same player must not share its step state). */}
      <div key={`${ex.id}-${p.run}`}>
        {ex.render({
          playing: p.playing,
          keepEnd: p.lookOnce,
          onFinished,
          startAt: fromLook ? lookStart : undefined,
        })}
      </div>
      {ex.say && (
        <ReadAloud as="p" className="muted small" data-look-here-key>
          {ex.say}
        </ReadAloud>
      )}
    </>
  );

  return (
    <div
      ref={p.rootRef}
      data-anim-carousel=""
      style={{ display: "flex", flexDirection: "column", gap: 10, minHeight: holdHeight ?? undefined }}
    >
      {(!inPair || (showTabs && examples.length > 2)) && (
        <div className="control-row" data-readaloud-part>
          {showTabs && pair && examples.length > 2 && (
            <Segmented
              label={label}
              value={inPair ? "__pair" : ex.id}
              onChange={(id) => {
                endTourByHand();
                if (id === "__pair") {
                  // Back to the pair: the left plays first, then the right (one at a time).
                  go(0);
                  setSideLook(null);
                  setTurn(0);
                  lookWaiting.current = null;
                  setHeld([false, false]);
                  if (reducedMotion()) {
                    pairTabOnce.current = true;
                    L.playOnce();
                    R.playOnce();
                  } else {
                    handOff.current = true;
                    L.play();
                    R.stop();
                    R.bump();
                  }
                  p.stop();
                } else {
                  L.stop();
                  R.stop();
                  go(examples.findIndex((e) => e.id === id));
                  p.playOnce();
                }
              }}
              options={[
                {
                  id: "__pair",
                  label: pairLabel ?? `${examples[0].label} and ${examples[1].label}`,
                },
                ...examples.slice(2).map((e) => ({ id: e.id, label: e.label })),
              ]}
            />
          )}
          {showTabs && !pair && examples.length > 1 && (
            <Segmented
              label={label}
              value={ex.id}
              onChange={(id) => {
                go(examples.findIndex((e) => e.id === id));
                p.playOnce();
              }}
              options={examples.map((e) => ({ id: e.id, label: e.label }))}
            />
          )}
          {!inPair && (
            <PlayStopButton
              playing={p.playing}
              onClick={() => {
                setFromLook(false);
                if (tourLeft.current !== null) {
                  // Stop during the extra tabs' play-once: the student took over.
                  endTourByHand();
                  passDone();
                }
                // Reduced motion: one play that holds its after picture, no loop (C2-17).
                if (!p.playing && reducedMotion()) p.playOnce();
                else p.toggle();
              }}
            />
          )}
        </div>
      )}
      {inPair ? (
        // Pair layout: both examples on screen, the 2nd to the right (wraps under when narrow).
        // One side moves at a time; the side whose turn it is talks (its own SpeakSteps) and is outlined.
        <div>
          <div
            data-anim-pair=""
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 18,
              alignItems: "flex-start",
            }}
          >
            {([0, 1] as const).map((i) => {
              const me = i === 0 ? L : R;
              const talking = turn === i && me.speak;
              return (
                <div
                  key={examples[i].id}
                  ref={me.rootRef}
                  style={{
                    flex: "1 1 300px",
                    minWidth: 0,
                    padding: 8,
                    borderRadius: 14,
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    border: `2px solid ${talking ? "rgba(124, 58, 237, 0.45)" : "transparent"}`,
                    transition: "border-color .3s ease",
                  }}
                >
                  <SpeakSteps on={talking}>{spotWrap(examples[i], renderSide(i))}</SpeakSteps>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Keyed by example (not run), so a lit "Look here" spot never changes under the highlight. */
        <div key={ex.id} {...(ex.spot ? lookHereSpot(ex.spot) : {})} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <SpeakSteps on={p.speak}>
            {(ex.moreSpots ?? []).reduce<ReactNode>(
              (inner, m) => (
                <div {...lookHereSpot(m.spot)}>{inner}</div>
              ),
              body,
            )}
          </SpeakSteps>
        </div>
      )}
    </div>
  );
}
