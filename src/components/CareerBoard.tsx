import { useCallback, useEffect, useRef, useState } from "react";
import { ChipMark } from "@/components/NachoChip";
import logoMaaya from "@/assets/logos/maaya.svg";
import logoAxionic from "@/assets/logos/axionic.png";
import logoArmoriq from "@/assets/logos/armoriq.png";
import logoRunable from "@/assets/logos/runable.png";
import logoFaff from "@/assets/logos/faff.png";
import logoGrapevine from "@/assets/logos/grapevine.png";

/**
 * Her career as a board game. A token rolls its way from START to HOME (Maaya).
 * Auto-plays until someone grabs the dice.
 */

type Square = { label: string; sub?: string; logo?: string; kind?: "start" | "home" | "stop" };

const squares: Square[] = [
  { label: "Start", sub: "2025", kind: "start" },
  { label: "Grapevine", sub: "Growth intern", logo: logoGrapevine, kind: "stop" },
  { label: "+22%", sub: "engagement" },
  { label: "faff", sub: "Referrals", logo: logoFaff, kind: "stop" },
  { label: "Runable", sub: "100 creators / mo", logo: logoRunable, kind: "stop" },
  { label: "ArmorIQ", sub: "Headed growth", logo: logoArmoriq, kind: "stop" },
  { label: "TiE", sub: "Global Summit" },
  { label: "0 → 25k", sub: "developers" },
  { label: "Axionic", sub: "Headed growth", logo: logoAxionic, kind: "stop" },
  { label: "NYC", sub: "founder dinner" },
  { label: "Vibecoded", sub: "36 builds, 24 days" },
  { label: "Launch", sub: "14 Nov 2026" },
  { label: "₹3L", sub: "revenue" },
  { label: "Home", sub: "Maaya", logo: logoMaaya, kind: "home" },
];

const LAST = squares.length - 1;

const PIPS: Record<number, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

function useCols() {
  const get = () => (typeof window === "undefined" ? 7 : window.innerWidth < 640 ? 4 : 7);
  const [cols, setCols] = useState(get);
  useEffect(() => {
    const on = () => setCols(get());
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return cols;
}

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

const CareerBoard = () => {
  const cols = useCols();
  const [pos, setPos] = useState(0);
  const [face, setFace] = useState(1);
  const [rolling, setRolling] = useState(false);
  const [manual, setManual] = useState(false);
  const [msg, setMsg] = useState("Rolling through her career…");
  const busy = useRef(false);
  const posRef = useRef(0);
  posRef.current = pos;

  const roll = useCallback((fromUser: boolean) => {
    if (busy.current) return;
    busy.current = true;
    if (fromUser) setManual(true);

    // already home: reset
    if (posRef.current >= LAST) {
      setPos(0);
      setMsg("Back to the start. Again!");
      busy.current = false;
      return;
    }

    setRolling(true);
    let ticks = 0;
    const spin = setInterval(() => {
      setFace(1 + Math.floor(Math.random() * 6));
      if (++ticks < 8) return;
      clearInterval(spin);
      // auto mode keeps rolls small so people can read the squares
      const n = fromUser ? 1 + Math.floor(Math.random() * 6) : 1 + Math.floor(Math.random() * 3);
      setFace(n);
      setRolling(false);

      // hop one square at a time
      const target = Math.min(LAST, posRef.current + n);
      const hop = setInterval(() => {
        setPos((p) => {
          const next = Math.min(target, p + 1);
          if (next >= target) {
            clearInterval(hop);
            const sq = squares[next];
            if (next === LAST) setMsg("HOME. Now building Maaya.");
            else if (n === 6) setMsg(`Six! ${sq.label}. Roll again.`);
            else setMsg(`${sq.label}${sq.sub ? `: ${sq.sub}` : ""}`);
            busy.current = false;
          }
          return next;
        });
      }, 170);
    }, 65);
  }, []);

  // autoplay until someone takes the dice
  useEffect(() => {
    if (manual) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => roll(false), pos >= LAST ? 3200 : 1500);
    return () => clearInterval(t);
  }, [manual, pos, roll]);

  const rows = Math.ceil(squares.length / cols);

  return (
    <div>
      <ol
        className="grid gap-1.5 sm:gap-2"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${rows}, auto)` }}
      >
        {squares.map((sq, i) => {
          const r = Math.floor(i / cols);
          const c = i % cols;
          const col = r % 2 === 0 ? c : cols - 1 - c; // snake path
          const here = i === pos;
          const passed = i < pos;
          const isHome = sq.kind === "home";
          return (
            <li
              key={sq.label}
              style={{ gridRow: r + 1, gridColumn: col + 1 }}
              className={`relative flex aspect-square flex-col justify-between overflow-hidden rounded-lg border p-2 transition-colors duration-300 sm:p-2.5 ${
                isHome
                  ? "border-foreground bg-foreground text-background"
                  : here
                    ? "border-hot bg-hot/[0.06]"
                    : passed
                      ? "border-border bg-neutral-50"
                      : "border-border bg-background"
              }`}
            >
              <div className="flex items-start justify-between gap-1">
                <span className={`font-mono text-[9px] ${isHome ? "text-background/50" : "text-neutral-300"}`}>
                  {String(i).padStart(2, "0")}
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
                <p className="truncate font-display text-[13px] leading-tight tracking-[-0.01em] sm:text-[15px]">{sq.label}</p>
                {sq.sub && (
                  <p
                    className={`hidden truncate font-mono text-[9px] uppercase sm:block ${isHome ? "text-background/60" : "text-neutral-400"}`}
                  >
                    {sq.sub}
                  </p>
                )}
              </div>

              {here && (
                <span key={pos} className="token-hop pointer-events-none absolute inset-0 flex items-center justify-center">
                  <ChipMark className="h-8 w-8 drop-shadow-[0_4px_6px_rgba(0,0,0,0.25)] sm:h-10 sm:w-10" />
                </span>
              )}
            </li>
          );
        })}
      </ol>

      <div className="mt-5 flex items-center gap-4">
        <Die face={face} rolling={rolling} onClick={() => roll(true)} />
        <div className="min-w-0 font-mono text-[11.5px] uppercase leading-relaxed">
          <p className="truncate text-foreground">{msg}</p>
          <p className="text-neutral-400">{manual ? "Your turn. Tap the dice." : "Auto-playing. Tap the dice to take over."}</p>
        </div>
      </div>
    </div>
  );
};

export default CareerBoard;
