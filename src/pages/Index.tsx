import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import CareerBoard from "@/components/CareerBoard";
import NachoChip, { ChipMark } from "@/components/NachoChip";
import ThemeToggle from "@/components/ThemeToggle";
import {
  EMAIL,
  LINKEDIN,
  TWITTER,
  TWITTER_HANDLE,
  allLogos,
  extras,
  flexes,
  jobs,
  logoChrist,
  logoDps,
  lore,
  projects,
  stages,
  stats,
  taglines,
  type Job,
  type Project,
} from "@/data/profile";
import photoLaptop from "@/assets/photos/laptop.jpg";
import photoWine from "@/assets/photos/wine.jpg";
import photoGym from "@/assets/photos/gym.jpg";
import photoConcert from "@/assets/photos/concert.jpg";
import photoAwardStage from "@/assets/photos/award-stage.jpg";
import photoAwardTrophy from "@/assets/photos/award-trophy.jpg";

/* ---------- hooks ---------- */

function useInView<T extends Element>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- primitives ---------- */

const Reveal = ({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) => {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${inView ? "is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
};

const Kicker = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`mono-caps text-center text-muted-foreground ${className}`}>{children}</p>
);

const Heading = ({ grey, black }: { grey: string; black: ReactNode }) => (
  <h2 className="font-display text-[30px] font-light leading-[1.12] tracking-[-0.025em] sm:text-[40px]">
    <span className="text-neutral-400">{grey}</span>
    <br />
    {black}
  </h2>
);

const Logo = ({ src, alt, className = "" }: { src: string; alt: string; className?: string }) => (
  <img src={src} alt={alt} className={`aspect-square rounded-[22%] object-cover ring-1 ring-black/[0.07] ${className}`} />
);

const Ext = ({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) => (
  <a href={href} target="_blank" rel="noreferrer" className={`group/ext inline-flex items-center gap-0.5 ${className}`}>
    {children}
    <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400 transition group-hover/ext:-translate-y-0.5 group-hover/ext:translate-x-0.5 group-hover/ext:text-hot" />
  </a>
);

const LiveDot = ({ color = "bg-hot" }: { color?: string }) => (
  <span className="relative inline-flex h-1.5 w-1.5">
    <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${color} opacity-60`} />
    <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${color}`} />
  </span>
);

/* ---------- hero bits ---------- */

const Rotator = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reducedMotion()) return;
    const t = setInterval(() => setI((v) => (v + 1) % taglines.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span key={i} className="rotate-in inline-block">
      {taglines[i]}
    </span>
  );
};

const CountUp = ({ to, render }: { to: number; render: (n: number) => string }) => {
  const { ref, inView } = useInView<HTMLSpanElement>(0.5);
  // Final value in the prerendered HTML so crawlers do not read the stats as zero.
  const [n, setN] = useState(() => (typeof window === "undefined" ? to : 0));
  useEffect(() => {
    if (!inView) return;
    if (reducedMotion()) {
      setN(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1400);
      setN(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref} suppressHydrationWarning>
      {render(n)}
    </span>
  );
};

/* ---------- sections ---------- */

const tilts = ["-rotate-3", "rotate-2", "-rotate-2", "rotate-3", "-rotate-1", "rotate-2", "-rotate-3", "rotate-1", "rotate-2", "-rotate-2", "rotate-1"];

const LogoWall = () => (
  <ul className="pop-cells grid grid-cols-4 gap-px border border-border bg-border sm:grid-cols-6">
    {allLogos.map((l, i) => (
      <li key={l.name} className="group relative flex aspect-[4/5] flex-col items-center justify-center bg-background px-3">
        <div
          className={`w-[62%] ${tilts[i]} transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-0 group-hover:scale-110`}
        >
          <Logo
            src={l.logo}
            alt={l.name}
            className="w-full shadow-[0_8px_18px_-12px_rgba(0,0,0,0.45)] grayscale transition duration-300 group-hover:grayscale-0"
          />
        </div>
        <span className="mono-caps absolute bottom-1.5 left-0 right-0 px-1 text-center text-[8.5px] leading-tight sm:bottom-2 sm:truncate sm:text-[9.5px] text-neutral-400 transition-colors group-hover:text-hot">
          <span className="group-hover:hidden">{l.name}</span>
          <span className="hidden group-hover:inline">{l.tag}</span>
        </span>
      </li>
    ))}
    <li className="group relative flex aspect-[4/5] flex-col items-center justify-center bg-background px-3">
      <a href="#contact" className="flex w-full flex-col items-center text-center" aria-label="Your company could be next: get in touch">
        <span className="flex aspect-square w-[62%] items-center justify-center rounded-[22%] border-[1.5px] border-dashed border-neutral-300 font-display text-[26px] font-light text-neutral-400 transition group-hover:rotate-6 group-hover:border-hot group-hover:text-hot">
          +
        </span>
      </a>
      <span className="mono-caps absolute bottom-1.5 left-0 right-0 px-1 text-center text-[8.5px] leading-tight text-neutral-400 transition-colors group-hover:text-hot sm:bottom-2 sm:text-[9.5px]">
        You next?
      </span>
    </li>
  </ul>
);

const JobRow = ({ job, defaultOpen = false }: { job: Job; defaultOpen?: boolean }) => {
  const [open, setOpen] = useState(defaultOpen);
  const expandable = job.details.length > 0;
  return (
    <li className="group/row border-t border-border py-7 first:border-t-0 first:pt-2">
      <div className="flex gap-4">
        <Logo
          src={job.logo}
          alt=""
          className="mt-1 h-10 w-10 shrink-0 self-start grayscale transition duration-300 group-hover/row:grayscale-0"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <p className="font-display text-[20px] tracking-[-0.01em]">{job.url ? <Ext href={job.url}>{job.company}</Ext> : job.company}</p>
            <p className="mono-caps shrink-0 text-[11px] text-neutral-400">{job.dates}</p>
          </div>
          <p className="mono-caps mt-0.5 text-[11px] text-neutral-500">
            {job.role} · {job.where}
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-neutral-800">{job.headline}</p>

          {job.owned && (
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {job.owned.map((o) => (
                <li
                  key={o}
                  className="mono-caps border border-foreground/80 px-2 py-0.5 text-[10.5px] transition-colors group-hover/row:border-hot group-hover/row:text-hot"
                >
                  {o}
                </li>
              ))}
            </ul>
          )}

          {expandable && (
            <>
              <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <dl className="overflow-hidden">
                  {job.details.map((d) => (
                    <div
                      key={d.k}
                      className="mt-3 grid gap-x-4 gap-y-0.5 border-t border-dashed border-border pt-3 sm:grid-cols-[7.5rem_minmax(0,1fr)]"
                    >
                      <dt className="mono-caps text-[10.5px] text-hot">{d.k}</dt>
                      <dd className="text-[14px] leading-relaxed text-neutral-600">{d.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                className="mono-caps mt-4 inline-flex items-center gap-2 text-[11px] text-neutral-500 transition hover:text-hot"
              >
                <span className={`inline-block transition-transform duration-300 ${open ? "rotate-45" : ""}`}>+</span>
                {open ? "Less" : "The spicy details"}
              </button>
            </>
          )}
        </div>
      </div>
    </li>
  );
};

const MaayaLive = ({ p }: { p: Project }) => (
  <article className="cell overflow-hidden transition duration-300 hover:shadow-[0_24px_50px_-30px_rgba(0,0,0,0.4)]">
    <div className="mono-caps flex items-center justify-between border-b border-border px-4 py-2.5 text-[10.5px] text-neutral-500">
      <span className="inline-flex items-center gap-2">
        <LiveDot />
        <span className="text-hot">Building</span>
        <span className="text-neutral-300">|</span> {p.name.toUpperCase()}
      </span>
      <span className="hidden sm:inline">{p.dates}</span>
    </div>
    <div className="p-5">
      <div className="flex items-center gap-3">
        <Logo src={p.logo} alt="" className="h-11 w-11" />
        <div>
          <Ext href={p.url ?? "#"} className="font-display text-[22px] tracking-[-0.01em]">
            {p.name}
          </Ext>
          <p className="mono-caps text-[10.5px] text-neutral-500">{p.role}</p>
        </div>
      </div>
      <p className="mt-4 font-display text-[19px] font-light leading-snug tracking-[-0.01em] text-neutral-800">{p.blurb}</p>
      <dl className="mono-caps mt-5 text-[11px]">
        {p.chips.map((c) => {
          const [k, ...rest] = c.split(" ");
          return (
            <div key={c} className="flex items-baseline gap-2 border-t border-dashed border-border py-1.5">
              <dd className="w-16 shrink-0 text-foreground">{k}</dd>
              <dt className="text-neutral-500">{rest.join(" ")}</dt>
            </div>
          );
        })}
      </dl>
    </div>
  </article>
);

const SideCard = ({ p }: { p: Project }) => (
  <article className="group/card cell p-5 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-30px_rgba(0,0,0,0.4)]">
    <div className="flex items-center gap-3">
      <Logo src={p.logo} alt="" className="h-9 w-9 grayscale transition duration-300 group-hover/card:grayscale-0" />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          {p.url ? (
            <Ext href={p.url} className="font-display text-[18px]">
              {p.name}
            </Ext>
          ) : (
            <span className="font-display text-[18px]">{p.name}</span>
          )}
          {p.badge ? (
            <span className="mono-caps inline-flex shrink-0 items-center gap-1.5 text-[10.5px] text-hot">
              <LiveDot /> {p.badge}
            </span>
          ) : (
            <span className="mono-caps shrink-0 text-[10.5px] text-neutral-400">{p.dates}</span>
          )}
        </div>
        <p className="mono-caps text-[10.5px] text-neutral-500">{p.role}</p>
      </div>
    </div>
    <p className="mt-3 text-[14px] leading-relaxed text-neutral-700">{p.blurb}</p>
    <ul className="mt-3 flex flex-wrap gap-1.5">
      {p.chips.map((c) => (
        <li key={c} className="mono-caps border border-border px-2 py-0.5 text-[10.5px] text-neutral-600">
          {c}
        </li>
      ))}
    </ul>
  </article>
);

const LoreFile = () => (
  <div className="cell overflow-hidden">
    <div className="mono-caps flex items-center justify-between border-b border-border bg-neutral-50 px-4 py-2.5 text-[10.5px] text-neutral-500">
      <span className="inline-flex items-center gap-2">
        <ChipMark className="h-3.5 w-3.5" /> nacho.txt
      </span>
      <span className="flex gap-1.5">
        <span className="h-2 w-2 rounded-full border border-neutral-300" />
        <span className="h-2 w-2 rounded-full border border-neutral-300" />
        <span className="h-2 w-2 rounded-full bg-hot" />
      </span>
    </div>
    <dl className="mono-caps px-4 py-3 text-[12px] sm:px-6 sm:py-5">
      {lore.map((l, i) => (
        <div
          key={l.k}
          className="group grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3 py-2 sm:grid-cols-[1.75rem_11rem_minmax(0,1fr)] sm:py-1.5"
        >
          <span className="text-neutral-300">{String(i + 1).padStart(2, "0")}</span>
          <dt className="text-neutral-400 transition-colors group-hover:text-hot">{l.k}</dt>
          <dd className="col-start-2 text-foreground sm:col-start-3">{l.v}</dd>
        </div>
      ))}
      <div className="pt-2 text-neutral-400">
        &gt; <span className="blink inline-block h-3.5 w-2 translate-y-0.5 bg-foreground" />
      </div>
    </dl>
  </div>
);

/* ---------- photos ---------- */

const Polaroid = ({ src, alt, caption, className = "" }: { src: string; alt: string; caption?: string; className?: string }) => (
  <figure
    className={`bg-white p-1.5 pb-2 shadow-[0_18px_40px_-22px_rgba(0,0,0,0.55)] ring-1 ring-black/5 transition duration-300 hover:z-10 hover:rotate-0 hover:scale-[1.04] sm:p-2 sm:pb-3 ${className}`}
  >
    <img src={src} alt={alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
    {caption && (
      <figcaption className="mono-caps mt-2 text-center text-[9px] leading-tight text-black/50 sm:text-[10px]">{caption}</figcaption>
    )}
  </figure>
);

/* ---------- off the clock ---------- */

const LudoCard = () => {
  const [poked, setPoked] = useState(false);
  return (
    <div className="flex h-full flex-col bg-background p-6 sm:p-8">
      <p className="mono-caps text-[11px] text-neutral-400">01 · Pro Ludo King player</p>
      <p className="mt-4 font-display text-[24px] font-light leading-snug tracking-[-0.015em]">
        <span className="text-neutral-400">Plays with her parents every day.</span> Even when they're in different cities.
      </p>
      <div className="mt-auto grid grid-cols-2 gap-2 pt-10">
        <div className="border border-border p-3">
          <p className="font-display text-[30px] font-light leading-none tracking-[-0.03em]">Daily</p>
          <p className="mono-caps mt-2 text-[10.5px] text-neutral-500">Games with Mum &amp; Dad</p>
        </div>
        <button
          type="button"
          onClick={() => setPoked((v) => !v)}
          className="border border-border p-3 text-left transition hover:border-hot"
        >
          <p className="font-display text-[30px] font-light leading-none tracking-[-0.03em] text-hot">0</p>
          <p className="mono-caps mt-2 text-[10.5px] text-neutral-500">{poked ? "Not even on launch day" : "Days missed (tap)"}</p>
        </button>
      </div>
    </div>
  );
};

const gymLines = [
  { at: 0, text: "Your turn. Drop and give me one." },
  { at: 1, text: "Warm-up set. Cute." },
  { at: 5, text: "Okay, form looks good." },
  { at: 10, text: "Ten. You're a gym bro now." },
  { at: 25, text: "Twenty-five. Go hydrate." },
  { at: 50, text: "Fifty?? Respect. Skip leg day, I won't tell." },
];

const RepButton = ({ label, n, lifted, onClick }: { label: string; n: number; lifted: boolean; onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    className="flex flex-1 items-center justify-between gap-3 border border-neutral-900 px-3 py-2.5 transition hover:bg-foreground hover:text-background active:scale-[0.97]"
  >
    <span className="mono-caps text-[11px]">+1 {label}</span>
    <span key={n} className={`font-display text-[20px] tabular-nums ${lifted ? "rep-lift" : ""}`}>
      {n}
    </span>
  </button>
);

const GymCard = () => {
  const [push, setPush] = useState(0);
  const [pull, setPull] = useState(0);
  const [bump, setBump] = useState<"push" | "pull" | null>(null);
  const total = push + pull;
  const line = [...gymLines].reverse().find((l) => total >= l.at)?.text;
  const rep = (kind: "push" | "pull") => {
    if (kind === "push") setPush((n) => n + 1);
    else setPull((n) => n + 1);
    setBump(kind);
  };
  return (
    <div className="flex h-full flex-col bg-background p-6 sm:p-8">
      <p className="mono-caps text-[11px] text-neutral-400">02 · Certified gym bro</p>
      <p className="mt-4 font-display text-[24px] font-light leading-snug tracking-[-0.015em]">
        <span className="text-neutral-400">Pull-ups and push-ups.</span> Growth in the funnel, growth in the gym.
      </p>
      <div className="mt-auto pt-10">
        <div className="flex gap-2">
          <RepButton label="Push-up" n={push} lifted={bump === "push"} onClick={() => rep("push")} />
          <RepButton label="Pull-up" n={pull} lifted={bump === "pull"} onClick={() => rep("pull")} />
        </div>
        <p className="mono-caps mt-3 text-[11.5px] text-neutral-500">{line}</p>
      </div>
    </div>
  );
};

/* ---------- contact ---------- */

const CopyEmail = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="mono-caps inline-flex max-w-full items-center gap-3 bg-foreground py-3 pl-4 pr-3 text-[12px] text-background transition hover:bg-hot active:scale-[0.98]"
    >
      <span className="truncate">{copied ? "Copied. Talk soon." : EMAIL}</span>
      {copied ? <Check className="h-3.5 w-3.5 shrink-0" /> : <Copy className="h-3.5 w-3.5 shrink-0" />}
    </button>
  );
};

const nav = [
  { href: "#work", label: "Work" },
  { href: "#built", label: "Built" },
  { href: "#nacho", label: "Nacho" },
  { href: "#contact", label: "Contact" },
];

/* ---------- page ---------- */

const Index = () => {
  return (
    <main className="frame min-h-screen overflow-x-hidden bg-background text-foreground">
      {/* top bar */}
      <header className="fixed inset-x-0 top-0 z-30 bg-background/85 backdrop-blur-sm">
        <div className="flex items-center justify-between px-7 py-4 sm:px-10">
          <a href="#" className="group flex items-center gap-2">
            <ChipMark className="h-5 w-5 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
            <span className="font-serif text-[22px] leading-none tracking-[-0.01em]">
              Navya<span className="italic">Choudhari</span>
            </span>
          </a>
          <div className="flex items-center gap-6">
            <nav className="mono-caps hidden gap-6 text-[11px] text-neutral-400 sm:flex">
              {nav.map((n) => (
                <a key={n.href} href={n.href} className="transition-colors hover:text-hot">
                  {n.label}
                </a>
              ))}
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1000px] px-7 sm:px-12">
        {/* Hero card */}
        <section className="pt-28 sm:pt-36">
          <Reveal>
            <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-start lg:justify-center lg:gap-8">
              <Polaroid
                src={photoLaptop}
                alt="Navya Choudhari at her laptop"
                className="w-56 -rotate-2 sm:w-64 lg:mt-14 lg:w-[260px] lg:shrink-0"
              />
              <div className="cell relative w-full max-w-[600px] px-6 py-9 sm:px-11 sm:py-12">
                {/* the chip, crunchable */}
                <div className="absolute -right-5 -top-8 w-24 rotate-6 sm:-right-12 sm:-top-10 sm:w-32">
                  <NachoChip caption={false} />
                </div>

                <p className="mono-caps mb-8 inline-flex items-center gap-2 text-[10.5px] text-neutral-500">
                  <LiveDot color="bg-emerald-500" /> Junior Head of Growth @ Identity Labs · building Maaya + The Teamify
                </p>
                <h1 className="font-display text-[28px] font-light leading-[1.18] tracking-[-0.03em] sm:text-[34px]">
                  <span className="text-neutral-400">Navya Choudhari is a</span>
                  <br />
                  founder and growth operator who{" "}
                  <span className="relative block min-h-[2.4em] sm:min-h-[1.2em]">
                    <Rotator />
                  </span>
                </h1>

                <div className="mono-caps mt-8 space-y-5 text-[12px] text-neutral-700">
                  <p>
                    Friends call her{" "}
                    <span className="nacho relative cursor-default font-serif text-[16px] normal-case italic text-foreground">
                      Nacho
                      <span className="nacho-tip pointer-events-none absolute -top-8 left-1/2 whitespace-nowrap bg-foreground px-2 py-1 font-mono text-[10px] not-italic text-background">
                        yes, like the chip 🌶️
                      </span>
                    </span>
                    . College dropout turned self-made marketer and content expert. Headed growth at two AI startups. Now Junior Head of Growth at Identity Labs, and vibecoding Maaya,
                    Nepal's first AI dating app, and The Teamify, pickup sports for Bangalore. Also learning tech from her ex.
                  </p>
                  <p>She does three things:</p>
                  <ul className="space-y-1.5 pl-1">
                    <li className="flex gap-3">
                      <span className="text-hot">•</span> Content that travels: LinkedIn, X, Substack and reels, from zero
                    </li>
                    <li className="flex gap-3">
                      <span className="text-hot">•</span> Sells: cold invites, B2B pipeline, sponsors and creators, in English, Hindi and
                      Nepali
                    </li>
                    <li className="flex gap-3">
                      <span className="text-hot">•</span> Fills rooms: dev communities, founder dinners, campus tours and summits
                    </li>
                  </ul>
                </div>

                <div className="mono-caps mt-9 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-6 text-[11.5px]">
                  <a href={`mailto:${EMAIL}`} className="link">
                    Email
                  </a>
                  <a href={TWITTER} target="_blank" rel="noreferrer" className="link">
                    X / Twitter
                  </a>
                  <a href={LINKEDIN} target="_blank" rel="noreferrer" className="link">
                    LinkedIn (cringe)
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Ludo board */}
        <section className="mt-24 sm:mt-32">
          <Reveal>
            <Kicker className="mb-8">Her career, as snakes and ladders</Kicker>
            <CareerBoard />
            <p className="mono-caps mx-auto mt-6 max-w-[600px] text-center text-[11.5px] text-neutral-700">
              1) Start as an intern. <span className="hl">Climb</span> the ladders, dodge the snakes. Land home at Identity Labs.
            </p>
          </Reveal>
        </section>

        {/* Logos */}
        <section className="mt-28">
          <Reveal>
            <Kicker className="mb-8">Where she's done damage</Kicker>
            <LogoWall />
          </Reveal>
        </section>

        {/* Numbers */}
        <section className="mt-20">
          <Reveal>
            <dl className="pop-cells grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-background p-5 sm:p-6">
                  <dt className="font-display text-[44px] font-light leading-none tracking-[-0.04em] tabular-nums sm:text-[52px]">
                    <CountUp to={s.value} render={s.display} />
                  </dt>
                  <dd className="mono-caps mt-4 text-[10.5px] text-neutral-500">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>

        {/* Jobs | Built */}
        <section id="work" className="mt-32 scroll-mt-24">
          <div className="grid gap-16 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-12">
            <Reveal>
              <Heading grey="Jobs." black="Where she headed growth." />
              <ol className="mt-10">
                {jobs.map((j, i) => (
                  <JobRow key={j.company} job={j} defaultOpen={i < 3} />
                ))}
              </ol>
            </Reveal>

            <div id="built" className="scroll-mt-24">
              <div className="lg:sticky lg:top-24">
                <Reveal delay={100}>
                  <Heading grey="Built." black="Her own things." />
                  <div className="mt-10 flex flex-col gap-4">
                    <MaayaLive p={projects[0]} />
                    {projects.slice(1).map((p) => (
                      <SideCard key={p.name} p={p} />
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Stages */}
        <section className="mt-32">
          <Reveal>
            <Kicker className="mb-8">Stages she's been on</Kicker>
            <ul className="pop-cells grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-3">
              {stages.map((s) => (
                <li key={s.name} className="group bg-background px-5 py-6 transition-colors hover:bg-foreground">
                  <p className="font-display text-[22px] font-light tracking-[-0.02em] transition-colors group-hover:text-background">
                    {s.name}
                  </p>
                  <p className="mono-caps mt-1 text-[10.5px] text-neutral-400 transition-colors group-hover:text-hot">{s.kind}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* Award */}
        <section className="mt-28">
          <Reveal>
            <Kicker className="mb-8">The award</Kicker>
            <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] md:gap-8">
              <figure className="cell overflow-hidden">
                <img
                  src={photoAwardStage}
                  alt="Navya receiving the Women in Leadership Excellence Award on stage at the GCC Leadership Conclave"
                  loading="lazy"
                  className="aspect-[2000/1028] w-full object-cover"
                />
                <figcaption className="mono-caps flex items-center justify-between gap-3 border-t border-border px-4 py-2.5 text-[10.5px] text-neutral-500">
                  <span>On stage · GCC Leadership Conclave</span>
                  <span className="shrink-0 text-hot">Age 20</span>
                </figcaption>
              </figure>
              <div className="flex flex-col items-center gap-6 text-center">
                <Polaroid
                  src={photoAwardTrophy}
                  alt="Navya holding her trophy"
                  caption="Her, and the trophy"
                  className="w-44 rotate-3 sm:w-52"
                />
                <p className="font-display text-[20px] font-light leading-snug tracking-[-0.015em]">
                  <span className="text-neutral-400">Women in Leadership Excellence Award.</span> Bengaluru, at 20.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Flexes */}
        <section className="mt-28">
          <Reveal>
            <Kicker className="mb-8">Small flexes</Kicker>
            <ul className="pop-cells grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {flexes.map((f) => (
                <li key={f.small} className="group bg-background p-6">
                  <p className="font-display text-[40px] font-light leading-none tracking-[-0.04em] transition-colors duration-300 group-hover:text-hot">
                    {f.big}
                  </p>
                  <p className="mono-caps mt-4 text-[11px] text-neutral-500">{f.small}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* Lore */}
        <section id="nacho" className="mt-32 scroll-mt-24">
          <Reveal>
            <div className="mx-auto max-w-[760px]">
              <Heading grey="Known facts" black="about Nacho." />
              <div className="mt-10">
                <LoreFile />
              </div>
            </div>
          </Reveal>
        </section>

        {/* Off the clock */}
        <section className="mt-28">
          <Reveal>
            <Kicker className="mb-8">Off the clock</Kicker>
            <div className="grid gap-px border border-border bg-border md:grid-cols-2">
              <LudoCard />
              <GymCard />
            </div>
            <div className="mx-auto mt-12 grid max-w-[640px] grid-cols-3 gap-3 sm:gap-8">
              <Polaroid src={photoWine} alt="Navya raising a glass of wine" caption="Off duty" className="-rotate-3" />
              <Polaroid src={photoConcert} alt="Navya at a concert" caption="Concert mode" className="mt-4 rotate-2" />
              <Polaroid src={photoGym} alt="Navya's gym mirror selfie" caption="Gym bro, as promised" className="-rotate-2" />
            </div>
          </Reveal>
        </section>

        {/* School */}
        <section className="mt-28">
          <Reveal>
            <Kicker className="mb-8">School, briefly</Kicker>
            <div className="mx-auto grid max-w-[760px] gap-px border border-border bg-border">
              <div className="flex flex-col gap-5 bg-background p-6 sm:flex-row sm:items-center sm:p-8">
                <Logo src={logoDps} alt="" className="h-12 w-12 shrink-0" />
                <div className="flex-1">
                  <p className="font-display text-[20px] tracking-[-0.01em]">Delhi Public School, R.K. Puram</p>
                  <p className="mono-caps mt-0.5 text-[11px] text-neutral-500">New Delhi · School</p>
                </div>
                <p className="mono-caps text-[10.5px] text-neutral-400 sm:text-right">Where it started</p>
              </div>
              <div className="flex flex-col gap-5 bg-background p-6 sm:flex-row sm:items-center sm:p-8">
                <Logo src={logoChrist} alt="" className="h-12 w-12 shrink-0" />
                <div className="flex-1">
                  <p className="font-display text-[20px] tracking-[-0.01em]">Christ University, Bengaluru</p>
                  <p className="mono-caps mt-0.5 text-[11px] text-neutral-500">B.A. Economics &amp; Psychology · 2023</p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="mono-caps inline-block -rotate-2 border border-hot px-2 py-1 text-[11px] text-hot">Dropped out</p>
                  <p className="mono-caps mt-2 text-[10.5px] text-neutral-400">Kept the psychology. Uses it on funnels.</p>
                </div>
              </div>
            </div>
            <p className="mono-caps mx-auto mt-4 max-w-[760px] text-[10.5px] text-neutral-500">
              Everything after that: self-taught. {extras.length > 0 && <>Plus {extras.join(", ")}.</>} Now learning tech from her ex.
            </p>
          </Reveal>
        </section>

        {/* Contact */}
        <footer id="contact" className="mt-36 scroll-mt-24 pb-10">
          <Reveal>
            <div className="cell mx-auto max-w-[600px] px-6 py-10 text-center sm:px-11 sm:py-14">
              <p className="font-display text-[32px] font-light leading-[1.12] tracking-[-0.03em] sm:text-[40px]">
                <span className="text-neutral-400">Got a funnel that</span>
                <br />
                won't behave<span className="text-hot">?</span>
              </p>
              <div className="mt-8 flex justify-center">
                <CopyEmail />
              </div>
              <div className="mono-caps mt-6 flex justify-center gap-6 text-[11.5px]">
                <a href={TWITTER} target="_blank" rel="noreferrer" className="link">
                  {TWITTER_HANDLE}
                </a>
                <a href={LINKEDIN} target="_blank" rel="noreferrer" className="link">
                  LinkedIn
                </a>
              </div>
            </div>
            <p className="mono-caps mt-12 flex items-center justify-center gap-2 text-center text-[10.5px] text-neutral-400">
              <ChipMark className="h-3.5 w-3.5" /> © {new Date().getFullYear()} Navya Choudhari · probably winning at Ludo right now
            </p>
          </Reveal>
        </footer>
      </div>
    </main>
  );
};

export default Index;
