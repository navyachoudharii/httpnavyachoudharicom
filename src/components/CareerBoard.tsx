import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
import { ChipMark } from "@/components/NachoChip";
import logoIdentityLabs from "@/assets/logos/identitylabs.png";
import logoMaaya from "@/assets/logos/maaya.svg";
import logoTeamify from "@/assets/logos/teamify.svg";
import logoBharatLiquid from "@/assets/logos/bharatliquid.svg";
import logoAxionic from "@/assets/logos/axionic.png";
import logoArmoriq from "@/assets/logos/armoriq.png";
import logoAydus from "@/assets/logos/aydus.png";
import logoRunable from "@/assets/logos/runable.png";
import logoFaff from "@/assets/logos/faff.png";
import logoGrapevine from "@/assets/logos/grapevine.png";

/**
 * Her career as a real game of snakes and ladders.
 *
 * Like the board game, it starts bottom-left and winds upward to HOME at the top.
 * Land on the FOOT of a ladder and you climb up it. Land on a snake's HEAD and you
 * get bitten and slide down to its tail. Landing on a ladder's top or a snake's
 * tail does nothing. The dice are a little loaded, so it happens a lot.
 */

type Square = {
  label: string;
  sub?: string;
  logo?: string;
  kind?: "start" | "home" | "ladder" | "snake";
  /** ladder foot → its top, or snake head → its tail */
  to?: number;
};

const squares: Square[] = [
  /* row 1 (bottom) */
  { label: "Start", sub: "2025", kind: "start" },
  { label: "Grapevine", sub: "Growth intern", logo: logoGrapevine },
  { label: "Self-taught", sub: "0 marketing degrees", kind: "ladder", to: 16 },
  { label: "+22%", sub: "engagement" },
  { label: "faff", sub: "Referrals", logo: logoFaff },
  { label: "15 in a day", sub: "creator deals", kind: "ladder", to: 19 },
  { label: "Runable", sub: "100 creators / mo", logo: logoRunable },
  /* row 2 */
  { label: "ArmorIQ", sub: "Headed growth", logo: logoArmoriq },
  { label: "0 → 25k", sub: "developers" },
  { label: "300+", sub: "US creators" },
  { label: "On stage", sub: "IIT talks", kind: "ladder", to: 24 },
  { label: "TiE", sub: "Global Summit" },
  { label: "DevCon", sub: "Events" },
  { label: "Axionic", sub: "Headed growth", logo: logoAxionic },
  /* row 3 */
  { label: "Doomscroll", sub: "Lost on X again", kind: "snake", to: 1 },
  { label: "NYC", sub: "founder dinner" },
  { label: "Aydus", sub: "594+ creators", logo: logoAydus },
  { label: "Award", sub: "Leadership, at 20" },
  { label: "Vibecoded", sub: "36 builds, 24 days" },
  { label: "Toastmasters", sub: "Best guest · Nepal" },
  { label: "LinkedIn", sub: "Cringe. Posted anyway", kind: "snake", to: 7 },
  /* row 4 (top) */
  { label: "Bharat Liquid", sub: "Waitlist videos", logo: logoBharatLiquid },
  { label: "The Teamify", sub: "Building", logo: logoTeamify },
  { label: "Lost to Mom", sub: "At Ludo. Rare", kind: "snake", to: 9 },
  { label: "Maaya", sub: "Founder, solo", logo: logoMaaya },
  { label: "₹3L", sub: "revenue" },
  { label: "Leg day", sub: "Skipped it", kind: "snake", to: 12 },
  { label: "Identity Labs", sub: "Jr. Head of Growth", logo: logoIdentityLabs, kind: "home" },
];

const LAST = squares.length - 1;
const jumps = squares.flatMap((sq, from) => (sq.to !== undefined ? [{ from, to: sq.to, kind: sq.kind as "ladder" | "snake" }] : []));

/** How often a roll is nudged onto a ladder foot or a snake head when one is in reach. */
const LOADED = 0.65;
const HOP_MS = 170;
const SLIDE_MS = { ladder: 850, snake: 1100 };

const PIPS: Record<number, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

function useCols() {
  // 7 columns in the prerendered HTML and on the first client render, then match the viewport.
  const [cols, setCols] = useState(7);
  useEffect(() => {
    const on = () => setCols(window.innerWidth < 640 ? 4 : 7);
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return cols;
}

type Pt = { x: number; y: number };
type Geo = { w: number; h: number; cell: number; anchors: Pt[]; mids: Pt[] };

/** Measure each square so the snakes, ladders and token line up exactly. */
function useBoardGeometry(cols: number) {
  const boardRef = useRef<HTMLOListElement>(null);
  const cellRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [geo, setGeo] = useState<Geo | null>(null);

  useIsomorphicLayoutEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const measure = () => {
      const cells = cellRefs.current;
      if (!cells[0]) return;
      const at = (fx: number, fy: number) =>
        cells.map((c) => (c ? { x: c.offsetLeft + c.offsetWidth * fx, y: c.offsetTop + c.offsetHeight * fy } : { x: 0, y: 0 }));
      setGeo({
        w: board.clientWidth,
        h: board.clientHeight,
        cell: cells[0].offsetWidth,
        // snakes and ladders sit right of centre so the labels on the left stay readable
        anchors: at(0.7, 0.45),
        mids: at(0.5, 0.42),
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(board);
    return () => ro.disconnect();
  }, [cols]);

  return { boardRef, cellRefs, geo };
}

/** Ladder from its foot (a) up to its top (b). */
const Ladder = ({ a, b, cell }: { a: Pt; b: Pt; cell: number }) => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const half = cell * 0.11; // half the ladder's width
  const nx = -uy * half;
  const ny = ux * half;
  const rungs = Math.max(3, Math.round(len / (cell * 0.2)));
  const rail = Math.max(2.5, cell * 0.032);
  // rails poke out a little past the foot and the top, like a real ladder
  const ext = cell * 0.08;
  const a2 = { x: a.x - ux * ext, y: a.y - uy * ext };
  const b2 = { x: b.x + ux * ext, y: b.y + uy * ext };
  return (
    <g className="text-amber-700 dark:text-amber-400" strokeLinecap="round">
      <line x1={a2.x + nx} y1={a2.y + ny} x2={b2.x + nx} y2={b2.y + ny} stroke="currentColor" strokeWidth={rail} />
      <line x1={a2.x - nx} y1={a2.y - ny} x2={b2.x - nx} y2={b2.y - ny} stroke="currentColor" strokeWidth={rail} />
      {Array.from({ length: rungs }).map((_, i) => {
        const t = (i + 0.5) / rungs;
        const x = a.x + dx * t;
        const y = a.y + dy * t;
        return <line key={i} x1={x + nx} y1={y + ny} x2={x - nx} y2={y - ny} stroke="currentColor" strokeWidth={rail * 0.8} />;
      })}
    </g>
  );
};

/** Snake with its head on one square and its tail trailing down to another. */
const Snake = ({ head, tail, cell }: { head: Pt; tail: Pt; cell: number }) => {
  const dx = tail.x - head.x;
  const dy = tail.y - head.y;
  const len = Math.hypot(dx, dy);
  const nx = -dy / len;
  const ny = dx / len;
  const amp = cell * 0.15;
  const waves = Math.max(1.5, len / cell) * 1.1;
  const N = 56;
  const body = Math.max(6, cell * 0.09);
  // a fat body that tapers to a thin tail
  const left: string[] = [];
  const right: string[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const env = Math.sin(Math.PI * Math.min(1, t * 1.1));
    const off = amp * env * Math.sin(t * Math.PI * 2 * waves);
    const cx = head.x + dx * t + nx * off;
    const cy = head.y + dy * t + ny * off;
    const w = (body / 2) * (1 - 0.85 * t);
    left.push(`${(cx + nx * w).toFixed(1)},${(cy + ny * w).toFixed(1)}`);
    right.push(`${(cx - nx * w).toFixed(1)},${(cy - ny * w).toFixed(1)}`);
  }
  const outline = `M${left.join(" L")} L${right.reverse().join(" L")} Z`;
  const r = body * 0.95;
  // the head faces away from the body
  const fx = -dx / len;
  const fy = -dy / len;
  const eye = (side: 1 | -1) => ({
    cx: head.x + fx * r * 0.35 + nx * side * r * 0.45,
    cy: head.y + fy * r * 0.35 + ny * side * r * 0.45,
  });
  return (
    <g>
      <path d={outline} fill="hsl(var(--hot))" />
      {/* forked tongue */}
      <path
        d={`M${head.x + fx * r * 1.1},${head.y + fy * r * 1.1} l${fx * r * 0.9},${fy * r * 0.9} m0,0 l${(fx + nx) * r * 0.35},${(fy + ny) * r * 0.35} m${-(fx + nx) * r * 0.35},${-(fy + ny) * r * 0.35} l${(fx - nx) * r * 0.35},${(fy - ny) * r * 0.35}`}
        stroke="hsl(var(--hot))"
        strokeWidth={Math.max(1.5, r * 0.18)}
        strokeLinecap="round"
        fill="none"
      />
      <circle cx={head.x} cy={head.y} r={r * 1.3} fill="hsl(var(--hot))" />
      {([1, -1] as const).map((s) => {
        const e = eye(s);
        return (
          <g key={s}>
            <circle cx={e.cx} cy={e.cy} r={r * 0.34} fill="#fff" />
            <circle cx={e.cx + fx * r * 0.08} cy={e.cy + fy * r * 0.08} r={r * 0.17} fill="#111" />
          </g>
        );
      })}
    </g>
  );
};

const Die = ({ face, rolling, onClick }: { face: number; rolling: boolean; onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="Roll the dice"
    className={`grid h-14 w-14 shrink-0 grid-cols-3 grid-rows-3 gap-0.5 rounded-xl border-[1.5px] border-foreground bg-background p-2 shadow-[3px_3px_0_0_hsl(var(--foreground))] transition hover:-translate-y-0.5 hover:shadow-[4px_5px_0_0_hsl(var(--foreground))] active:translate-y-0.5 active:shadow-none ${
      rolling ? "dice-roll" : ""
    }`}
  >
    {Array.from({ length: 9 }).map((_, i) => (
      <span key={i} className="flex items-center justify-center">
        {PIPS[face].includes(i) && <span className={`h-2 w-2 rounded-full ${face === 6 ? "bg-hot" : "bg-foreground"}`} />}
      </span>
    ))}
  </button>
);

const pad = (n: number) => String(n + 1).padStart(2, "0");

/** A fair-ish die that likes drama: when a ladder foot or snake head is in reach, it often lands there. */
function loadedRoll(from: number, max: number) {
  const drama: number[] = [];
  for (let k = 1; k <= max; k++) if (squares[from + k]?.to !== undefined) drama.push(k);
  if (drama.length && Math.random() < LOADED) return drama[Math.floor(Math.random() * drama.length)];
  return 1 + Math.floor(Math.random() * max);
}

const CareerBoard = () => {
  const cols = useCols();
  const { boardRef, cellRefs, geo } = useBoardGeometry(cols);
  const [pos, setPos] = useState(0);
  const [moveMs, setMoveMs] = useState(HOP_MS);
  const [moving, setMoving] = useState<"hop" | "ladder" | "snake">("hop");
  const [face, setFace] = useState(1);
  const [rolling, setRolling] = useState(false);
  const [manual, setManual] = useState(false);
  const [msg, setMsg] = useState("Rolling through her career…");
  const [tally, setTally] = useState({ ladders: 0, bites: 0 });
  const busy = useRef(false);
  const posRef = useRef(0);
  posRef.current = pos;
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  }, []);

  useEffect(() => () => timers.current.forEach((t) => clearTimeout(t)), []);

  const land = useCallback((at: number, n: number) => {
    const sq = squares[at];
    if (sq.to !== undefined) {
      const to = sq.to;
      const dest = squares[to];
      const snake = sq.kind === "snake";
      setMsg(snake ? `Bitten! ${sq.label}. Sliding down to ${dest.label}.` : `Ladder! ${sq.label}. Climbing up to ${dest.label}.`);
      setTally((t) => (snake ? { ...t, bites: t.bites + 1 } : { ...t, ladders: t.ladders + 1 }));
      later(() => {
        const ms = snake ? SLIDE_MS.snake : SLIDE_MS.ladder;
        setMoving(snake ? "snake" : "ladder");
        setMoveMs(ms);
        setPos(to);
        later(() => {
          setMoving("hop");
          setMoveMs(HOP_MS);
          setMsg(snake ? `Ouch. Back on ${dest.label}.` : `Up on ${dest.label}${dest.sub ? `: ${dest.sub}` : ""}.`);
          busy.current = false;
        }, ms + 60);
      }, 450);
      return;
    }
    if (at === LAST) setMsg("HOME. Junior Head of Growth at Identity Labs.");
    else if (n === 6) setMsg(`Six! ${sq.label}. Roll again.`);
    else setMsg(`${sq.label}${sq.sub ? `: ${sq.sub}` : ""}`);
    busy.current = false;
  }, [later]);

  const roll = useCallback(
    (fromUser: boolean) => {
      if (busy.current) return;
      busy.current = true;
      if (fromUser) setManual(true);

      // already home: back to the start
      if (posRef.current >= LAST) {
        setMoveMs(500);
        setPos(0);
        setMsg("Back to the start. Again!");
        later(() => {
          setMoveMs(HOP_MS);
          busy.current = false;
        }, 520);
        return;
      }

      setRolling(true);
      let ticks = 0;
      const spin = setInterval(() => {
        setFace(1 + Math.floor(Math.random() * 6));
        if (++ticks < 8) return;
        clearInterval(spin);
        // auto mode keeps rolls small so people can read the squares
        const n = loadedRoll(posRef.current, fromUser ? 6 : 3);
        setFace(n);
        setRolling(false);

        // hop one square at a time
        let cur = posRef.current;
        const target = Math.min(LAST, cur + n);
        const hop = setInterval(() => {
          cur += 1;
          setPos(cur);
          if (cur >= target) {
            clearInterval(hop);
            later(() => land(cur, n), HOP_MS);
          }
        }, HOP_MS + 20);
      }, 65);
    },
    [land, later],
  );

  // autoplay until someone takes the dice
  useEffect(() => {
    if (manual) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => roll(false), pos >= LAST ? 3200 : 1600);
    return () => clearInterval(t);
  }, [manual, pos, roll]);

  const rows = Math.ceil(squares.length / cols);
  const token = geo?.mids[pos];
  const tokenSize = geo ? Math.min(44, Math.max(28, geo.cell * 0.32)) : 0;

  return (
    <div>
      <div className="relative">
        <ol
          ref={boardRef}
          className="grid gap-1.5 sm:gap-2"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${rows}, auto)` }}
        >
          {squares.map((sq, i) => {
            const r = Math.floor(i / cols); // 0 = bottom row
            const c = i % cols;
            const col = r % 2 === 0 ? c : cols - 1 - c; // boustrophedon, like the real board
            const here = i === pos;
            const passed = i < pos;
            const isHome = sq.kind === "home";
            const isSnake = sq.kind === "snake";
            const isLadder = sq.kind === "ladder";
            return (
              <li
                key={sq.label}
                ref={(el) => (cellRefs.current[i] = el)}
                style={{ gridRow: rows - r, gridColumn: col + 1 }}
                className={`relative flex aspect-square flex-col justify-between overflow-hidden rounded-lg border p-2 transition-colors duration-300 sm:p-2.5 ${
                  isHome
                    ? "border-foreground bg-foreground text-background"
                    : here
                      ? "border-hot bg-hot/[0.06]"
                      : isSnake
                        ? "border-hot/30 bg-hot/[0.05]"
                        : isLadder
                          ? "border-amber-600/30 bg-amber-500/[0.06]"
                          : passed
                            ? "border-border bg-neutral-50"
                            : "border-border bg-background"
                }`}
              >
                <div className="flex items-start justify-between gap-1">
                  <span className={`font-mono text-[9px] ${isHome ? "text-background/50" : "text-neutral-300"}`}>
                    {pad(i)}
                    {sq.to !== undefined && (
                      <span className={`ml-1.5 uppercase ${isSnake ? "text-hot" : "text-amber-700 dark:text-amber-400"}`}>
                        {isSnake ? "↓" : "↑"}
                        {pad(sq.to)}
                      </span>
                    )}
                  </span>
                  {sq.logo && (
                    <img
                      src={sq.logo}
                      alt=""
                      className={`h-5 w-5 rounded-[22%] object-cover ring-1 ring-black/10 transition sm:h-6 sm:w-6 ${
                        passed || here || isHome ? "" : "grayscale"
                      }`}
                    />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-[12px] leading-tight tracking-[-0.01em] sm:text-[15px]">{sq.label}</p>
                  {sq.sub && (
                    <p
                      className={`hidden truncate font-mono text-[9px] uppercase sm:block ${
                        isHome
                          ? "text-background/60"
                          : isSnake
                            ? "text-hot/80"
                            : isLadder
                              ? "text-amber-700/80 dark:text-amber-400/80"
                              : "text-neutral-400"
                      }`}
                    >
                      {sq.sub}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        {geo && (
          <svg className="pointer-events-none absolute inset-0 z-10 h-full w-full" viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden>
            <g opacity={0.85}>
              {jumps
                .filter((j) => j.kind === "ladder")
                .map((j) => (
                  <Ladder key={j.from} a={geo.anchors[j.from]} b={geo.anchors[j.to]} cell={geo.cell} />
                ))}
            </g>
            <g opacity={0.85}>
              {jumps
                .filter((j) => j.kind === "snake")
                .map((j) => (
                  <Snake key={j.from} head={geo.anchors[j.from]} tail={geo.anchors[j.to]} cell={geo.cell} />
                ))}
            </g>
          </svg>
        )}

        {/* the token glides between squares, up ladders and down snakes */}
        {token && (
          <span
            className="pointer-events-none absolute left-0 top-0 z-20"
            style={{
              width: tokenSize,
              height: tokenSize,
              transform: `translate(${token.x - tokenSize / 2}px, ${token.y - tokenSize / 2}px)`,
              transition: `transform ${moveMs}ms ${moving === "hop" ? "ease-out" : moving === "snake" ? "cubic-bezier(.5,0,.3,1)" : "cubic-bezier(.3,0,.2,1)"}`,
            }}
          >
            <span key={`${pos}-${moving}`} className={`block h-full w-full ${moving === "snake" ? "token-wobble" : "token-hop"}`}>
              <ChipMark className="h-full w-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]" />
            </span>
          </span>
        )}
      </div>

      <div className="mt-5 flex items-center gap-4">
        <Die face={face} rolling={rolling} onClick={() => roll(true)} />
        <div className="min-w-0 flex-1 font-mono text-[11.5px] uppercase leading-relaxed">
          <p className="truncate text-foreground">{msg}</p>
          <p className="text-neutral-400">{manual ? "Your turn. Tap the dice." : "Auto-playing. Tap the dice to take over."}</p>
        </div>
        <dl className="hidden shrink-0 gap-4 font-mono text-[10.5px] uppercase sm:flex">
          <div className="text-right">
            <dt className="text-neutral-400">Ladders</dt>
            <dd className="text-[18px] text-amber-700 dark:text-amber-400">{tally.ladders}</dd>
          </div>
          <div className="text-right">
            <dt className="text-neutral-400">Bites</dt>
            <dd className="text-[18px] text-hot">{tally.bites}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
};

export default CareerBoard;
