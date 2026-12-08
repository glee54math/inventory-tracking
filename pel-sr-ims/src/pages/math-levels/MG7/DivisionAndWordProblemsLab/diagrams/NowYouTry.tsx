import { useState } from "react";
import { bagsLayout, pilePos, pileSize } from "../../../shared/anim/DotFrames";
import { FitWidth } from "../../../shared/anim/FitWidth";
import { palette } from "../../../shared/lib/palette";
import { ReadAloud } from "../../../shared/tts/ReadAloud";
import { A, C as Vi, O } from "../dwWords";
import { skipList } from "../dwLogic";

/*
 * Unit 1 "Now you try" (Mr. Lee 2026-12-06, decision 10A; builder rule "Do the
 * action in Explore", K–3): the student does the sharing. Tap the pile: one
 * sticker moves at a time. "Share" deals 1 to each bag in rounds (the rounds
 * skip count by 3); "Put 3 in each bag" fills a bag, then the next (the bags
 * skip count by 3). Then one typed question, checked before any praise.
 * Numbers (21 stickers, 3) are not any Check question's numbers.
 */

const N = 21;
const K = 3;
type Mode = "share" | "group";

export function NowYouTry() {
  const [mode, setMode] = useState<Mode>("share");
  const [moved, setMoved] = useState(0);
  const [typed, setTyped] = useState("");
  const [fb, setFb] = useState<{ ok: boolean; text: string } | null>(null);
  const [round, setRound] = useState(0);
  const G = mode === "share" ? K : N / K;
  const S = mode === "share" ? N / K : K;
  const ps = pileSize(N);
  const top = 26 + ps.h + 34;
  const lay = bagsLayout(G, S, { top, minW: 360 });
  const H = lay.H + 4;
  const pile = pilePos(N, (lay.W - ps.w) / 2 + 8, 30);
  // Where the i-th moved sticker goes.
  const spot = (i: number) => (mode === "share" ? lay.dots(i % K)[Math.floor(i / K)] : lay.dots(Math.floor(i / K))[i % K]);
  // Round 1 (C1-09): in "put 3 in each bag" a bag is drawn only once it starts to fill (no empty bags to count).
  const bagOn = (g: number) => mode === "share" || moved > g * K;
  const done = moved >= N;

  const reset = (m: Mode) => {
    setMode(m);
    setMoved(0);
    setTyped("");
    setFb(null);
    setRound((r) => r + 1);
  };
  const tap = () => {
    if (done) return;
    setMoved((n) => n + 1);
  };
  const say = (() => {
    if (moved === 0)
      return mode === "share" ? (
        <>
          Share <Vi>21 stickers</Vi> equally into <A>3 bags</A>. Tap the pile to give the next bag 1.
        </>
      ) : (
        <>
          Put <O>3 stickers</O> in each bag. Tap the pile to fill a bag.
        </>
      );
    if (mode === "share") {
      const r = Math.floor(moved / K);
      if (moved % K !== 0) return <>Keep going. Give each bag 1.</>;
      // Round 1 (C1-09): no per-bag count or number of rounds before the question asks it.
      return done ? (
        <>
          <Vi>{skipList(K, r)}</Vi>. All <Vi>21</Vi> are in the bags.
        </>
      ) : (
        <>
          Each round uses <A>3</A>: <Vi>{skipList(K, r)}</Vi>.
        </>
      );
    }
    const b = Math.floor(moved / K);
    if (moved % K !== 0) return <>Keep going. Fill this bag with 3.</>;
    return done ? (
      <>
        <Vi>{skipList(K, b)}</Vi>. No stickers are left.
      </>
    ) : (
      <>
        A bag of <O>3</O>. <Vi>{skipList(K, b)}</Vi>.
      </>
    );
  })();
  const sayKey = `${mode}-${round}-${moved % K === 0 ? moved : "go"}`;

  const check = () => {
    const v = typed.trim();
    if (v === "7") {
      setFb({
        ok: true,
        text: mode === "share" ? "Yes! 7 in each bag. We write 21 ÷ 3 = 7." : "Yes! 7 bags. We write 21 ÷ 3 = 7. Here 7 is the number of bags.",
      });
    } else if (v === "3") {
      setFb({ ok: false, text: mode === "share" ? "3 is the number of bags. Count the stickers in one bag." : "3 go in each bag. Count the bags." });
    } else if (v === "21") {
      setFb({ ok: false, text: "21 is all the stickers. " + (mode === "share" ? "Count one bag." : "Count the bags.") });
    } else setFb({ ok: false, text: mode === "share" ? "Count the stickers in one bag." : "Count the bags." });
  };

  return (
    <section className="dw-nyt" aria-label="Now you try">
      <ReadAloud as="p" className="intro-gate-title">
        Now you try: you move the stickers.
      </ReadAloud>
      <div className="control-row" data-readaloud-part>
        <button type="button" className={`btn ghost${mode === "share" ? " pressed" : ""}`} aria-pressed={mode === "share"} onClick={() => reset("share")}>
          Share 21 stickers into 3 bags
        </button>
        <button type="button" className={`btn ghost${mode === "group" ? " pressed" : ""}`} aria-pressed={mode === "group"} onClick={() => reset("group")}>
          Put 3 stickers in each bag
        </button>
        <button type="button" className="btn ghost" onClick={() => reset(mode)}>
          ↺ Start over
        </button>
      </div>
      <FitWidth width={lay.W} height={H}>
        <svg width={lay.W} height={H} viewBox={`0 0 ${lay.W} ${H}`} style={{ display: "block", touchAction: "manipulation" }} role="img" aria-label={`${N - moved} stickers in the pile`}>
          <rect x={(lay.W - ps.w) / 2 - 6} y={14} width={ps.w + 12} height={ps.h + 18} rx={10} fill={palette.cSoft} stroke={palette.c} strokeDasharray="5 4" style={{ cursor: done ? "default" : "pointer" }} onClick={tap} />
          <text x={12} y={22} style={{ fill: palette.c, fontWeight: 800, fontSize: 15 }}>
            {N - moved} left
          </text>
          {Array.from({ length: G }, (_, g) => {
            const b = lay.bag(g);
            return (
              <g key={g} style={{ opacity: bagOn(g) ? 1 : 0, transition: "opacity .3s" }}>
                <rect x={b.x} y={b.y} width={lay.bw} height={lay.bh} rx={14} style={{ fill: palette.paper, stroke: palette.a, strokeWidth: 2.5 }} />
              </g>
            );
          })}
          {Array.from({ length: N }, (_, i) => {
            // The i-th sticker moved is the one at the end of the pile.
            const p = i < moved ? spot(i) : pile[N - 1 - i];
            return <circle key={`${round}-${i}`} r={6.5} onClick={tap} style={{ transform: `translate(${p.x}px, ${p.y}px)`, transition: "transform .45s ease", fill: palette.cSoft, stroke: palette.c, strokeWidth: 1.5, cursor: done ? "default" : "pointer" }} />;
          })}
        </svg>
      </FitWidth>
      <div className="control-row">
        <button type="button" className="btn primary" disabled={done} onClick={tap}>
          Move 1 sticker
        </button>
      </div>
      <ReadAloud as="p" role="alert" autoPlayKey={sayKey} className="small">
        {say}
      </ReadAloud>
      {done && (
        <div className="align-drill" data-no-tryme>
          <ReadAloud as="p" className="intro-gate-title">
            {mode === "share" ? "How many stickers are in each bag?" : "How many bags?"}
          </ReadAloud>
          <div className="control-row">
            <input
              className="answer"
              inputMode="numeric"
              autoComplete="off"
              aria-label="Your answer"
              value={typed}
              style={{ width: 70 }}
              onChange={(e) => {
                setTyped(e.target.value);
                setFb(null);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && typed.trim()) check();
              }}
            />
            <button type="button" className="btn primary" disabled={!typed.trim()} onClick={check}>
              Check
            </button>
          </div>
          {fb && (
            <ReadAloud as="p" role="alert" className={`feedback ${fb.ok ? "good" : "bad"}`}>
              {fb.text}
            </ReadAloud>
          )}
        </div>
      )}
    </section>
  );
}
