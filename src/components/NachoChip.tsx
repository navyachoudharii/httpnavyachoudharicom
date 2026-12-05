import { useState } from "react";

/**
 * A tortilla chip, drawn as three shards that meet at the centre so it can
 * "crunch" apart and snap back.
 */

const A = [60, 10];
const B = [110, 98];
const C = [10, 98];
const G = [60, 69]; // centroid-ish

const pts = (...p: number[][]) => p.map(([x, y]) => `${x},${y}`).join(" ");

const shards = [
  {
    points: pts(A, B, G),
    dx: "14px",
    dy: "-12px",
    rot: "14deg",
    specks: [
      [76, 56],
      [70, 40],
      [88, 74],
      [68, 64],
    ],
  },
  {
    points: pts(B, C, G),
    dx: "2px",
    dy: "16px",
    rot: "-6deg",
    specks: [
      [60, 88],
      [44, 92],
      [78, 92],
      [60, 79],
    ],
  },
  {
    points: pts(C, A, G),
    dx: "-15px",
    dy: "-8px",
    rot: "-16deg",
    specks: [
      [44, 58],
      [52, 34],
      [38, 72],
      [52, 46],
    ],
  },
];

export const ChipMark = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 120 108" className={className} aria-hidden>
    <polygon
      points={pts(A, B, C)}
      className="chip-fill"
      strokeWidth={14}
      strokeLinejoin="round"
    />
    <circle cx={60} cy={62} r={4.5} className="fill-hot" />
    <circle cx={44} cy={82} r={3} className="chip-speck" />
    <circle cx={76} cy={80} r={3} className="chip-speck" />
  </svg>
);

const NachoChip = ({
  className = "",
  caption = true,
}: {
  className?: string;
  caption?: boolean;
}) => {
  const [crunches, setCrunches] = useState(0);
  const [anim, setAnim] = useState(false);

  const crunch = () => {
    setCrunches((n) => n + 1);
    setAnim(false);
    requestAnimationFrame(() => setAnim(true));
  };

  const line =
    crunches === 0
      ? "Click the chip."
      : crunches < 5
        ? "Crunch."
        : crunches < 15
          ? "You can't eat just one."
          : crunches < 40
            ? "Okay, you're a regular now."
            : "Save some for the rest of us.";

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <button
        type="button"
        onClick={crunch}
        onAnimationEnd={() => setAnim(false)}
        aria-label="Crunch the nacho chip"
        className="group relative w-full max-w-[300px] cursor-pointer outline-none"
      >
        <svg
          viewBox="-10 -10 140 128"
          className={`chip-float w-full overflow-visible ${anim ? "crunching" : ""}`}
        >
          {/* shadow */}
          <ellipse
            cx={60}
            cy={116}
            rx={42}
            ry={4}
            className="fill-black/[0.06]"
          />
          {shards.map((s) => (
            <g
              key={s.points}
              className="shard"
              style={
                {
                  "--dx": s.dx,
                  "--dy": s.dy,
                  "--rot": s.rot,
                } as React.CSSProperties
              }
            >
              <polygon
                points={s.points}
                className="chip-fill"
                strokeWidth={14}
                strokeLinejoin="round"
              />
              {s.specks.map(([x, y], i) => (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r={i === 0 ? 2.6 : 1.8}
                  className={i === 0 ? "fill-hot" : "chip-speck"}
                />
              ))}
            </g>
          ))}
        </svg>
        {anim && (
          <span className="crunch-pop pointer-events-none absolute -right-2 top-2 rotate-12 bg-foreground px-2 py-1 font-mono text-[12px] font-medium uppercase text-background">
            Crunch!
          </span>
        )}
      </button>
      {caption && (
        <p className="mt-4 font-mono text-[11px] uppercase text-neutral-400">
          {line}{" "}
          {crunches > 0 && (
            <span className="text-foreground">· {crunches} eaten</span>
          )}
        </p>
      )}
    </div>
  );
};

export default NachoChip;
