import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type MouseEvent } from "react";
import portrait from "@/assets/portrait.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "About — Tofique Adam, AI Engineer" },
      { name: "description", content: "I build AI that looks closely and ships with care: retrieval, evaluation and Amharic-aware NLP." },
      { property: "og:title", content: "About — Tofique Adam" },
      { property: "og:description", content: "AI engineer & full-stack developer." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const NAV = ["home", "work", "ai lab", "about", "contact"];
const TABS = ["Principles", "Timeline", "Stack"] as const;
type Tab = (typeof TABS)[number];

const PRINCIPLES = [
  { t: "See Before You Answer", tag: "Evidence", d: "Retrieval comes first. Hybrid BM25 + dense search finds the evidence, and answers cite the sources behind them." },
  { t: "Verified, Not Vibes", tag: "Rigor", d: "Tests, CI and independent checks. Overhead ships with 47 tests, and the Amharic RAG is designed around a recall eval that gates every change." },
  { t: "Full-Vertical Ownership", tag: "Craft", d: "From Amharic text normalization and retrieval to Cloudflare Workers, GPU shaders and the interface in your hand." },
];
const TIMELINE = [
  { y: "Now", t: "Amharic RAG", d: "Recall-gated retrieval for low-resource language search." },
  { y: "2025", t: "Overhead", d: "Shipped with 47 tests and a full CI pipeline." },
  { y: "2024", t: "Full-stack & edge", d: "Interfaces on Cloudflare Workers, GPU shaders in the browser." },
  { y: "Start", t: "First models", d: "Fell for NLP by normalizing messy Amharic text." },
];
const STACK = [
  { g: "AI / ML", items: ["Python", "PyTorch", "BM25", "Dense retrieval", "Evals"] },
  { g: "Product", items: ["TypeScript", "React", "Tailwind", "WebGL"] },
  { g: "Infra", items: ["Cloudflare Workers", "Postgres", "CI/CD", "Docker"] },
];
const STATS = [
  { n: "47", l: "tests on Overhead" },
  { n: "3", l: "layers owned end-to-end" },
  { n: "1", l: "recall eval gating every change" },
];

function About() {
  const [tab, setTab] = useState<Tab>("Principles");
  const [open, setOpen] = useState(0);
  const card = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = card.current?.getBoundingClientRect();
    if (!r) return;
    setTilt({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 grain opacity-60" />
      <div className="pointer-events-none absolute -right-40 top-1/3 h-[38rem] w-[38rem] rounded-full bg-signal/20 blur-3xl" />

      <nav className="sticky top-4 z-30 mx-auto mt-4 flex w-fit gap-1 rounded-full border border-ink/40 bg-ink/90 p-1.5 font-mono text-xs text-background shadow-2xl backdrop-blur">
        {NAV.map((n) => (
          <a key={n} href="#" className={`rounded-full px-4 py-2 transition-colors ${n === "about" ? "bg-background/15 text-signal" : "opacity-70 hover:opacity-100"}`}>
            {n === "about" && <span className="mr-1.5">•</span>}{n}
          </a>
        ))}
      </nav>

      <main className="relative mx-auto max-w-6xl px-6 pb-20 pt-16">
        <header className="flex items-center justify-between border-b border-border pb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          <span>[ 04 // About · Engineer ]</span>
          <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-signal animate-pulse-dot" />Open to roles</span>
        </header>

        <div className="mt-14 grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Portrait */}
          <div className="animate-rise">
            <div ref={card} onMouseMove={onMove} onMouseLeave={() => setTilt({ x: 0, y: 0 })}
              className="relative mx-auto aspect-[4/5] max-w-sm [perspective:900px]">
              <svg viewBox="0 0 200 200" className="absolute -inset-8 h-[calc(100%+4rem)] w-[calc(100%+4rem)] animate-spin-slow text-muted-foreground/40" aria-hidden>
                <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeDasharray="1 4" />
                <text className="fill-current font-mono" fontSize="6.5" letterSpacing="3">
                  <textPath href="#c" startOffset="0">RETRIEVE · EVALUATE · VERIFY · SHIP · RETRIEVE · EVALUATE · VERIFY · SHIP ·</textPath>
                </text>
                <defs><path id="c" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" /></defs>
              </svg>
              <div className="relative h-full overflow-hidden rounded-[2rem] border border-border bg-card shadow-2xl transition-transform duration-200 ease-out"
                style={{ transform: `rotateY(${tilt.x * 10}deg) rotateX(${-tilt.y * 10}deg)` }}>
                <img src={portrait.url} alt="Portrait of Tofique Adam" fetchPriority="high" className="h-full w-full object-cover grayscale-[35%] transition duration-500 hover:grayscale-0" />
                <div className="pointer-events-none absolute inset-0 opacity-60 mix-blend-soft-light"
                  style={{ background: `radial-gradient(circle at ${(tilt.x + 0.5) * 100}% ${(tilt.y + 0.5) * 100}%, var(--signal), transparent 55%)` }} />
                <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-background/20 bg-ink/70 p-4 text-background backdrop-blur-md">
                  <p className="font-display text-2xl leading-none">Tofique Adam</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] opacity-70">AI Engineer & Full-Stack Developer</p>
                </div>
              </div>
            </div>
            <div className="mx-auto mt-8 flex max-w-sm gap-2 font-mono text-[11px] uppercase tracking-[0.18em]">
              {["GitHub", "LinkedIn", "Resume"].map((l) => (
                <a key={l} href="#" className={`group flex flex-1 items-center justify-center gap-1.5 rounded-full border py-2.5 transition-all hover:-translate-y-0.5 ${l === "Resume" ? "border-signal bg-signal text-ink" : "border-border hover:border-foreground"}`}>
                  {l}<span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                </a>
              ))}
            </div>
          </div>

          {/* Copy */}
          <div className="animate-rise [animation-delay:120ms]">
            <h1 className="text-5xl leading-[1.02] tracking-tight md:text-6xl">
              I build AI that <em className="font-display text-[1.15em] font-normal">looks closely</em> and ships{" "}
              <em className="relative font-display text-[1.15em] font-normal">with care<svg className="absolute -bottom-1 left-0 w-full text-signal" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden><path d="M1 6 Q 50 0 99 5" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" /></svg></em>.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              I'm an AI engineer and full-stack developer. I pair retrieval, evaluation and Amharic-aware NLP with interfaces that feel calm and tactile — and I check results against independent sources before I call them done.
            </p>

            <dl className="mt-8 grid grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card/60 backdrop-blur">
              {STATS.map((s) => (
                <div key={s.l} className="p-4">
                  <dt className="font-display text-4xl">{s.n}</dt>
                  <dd className="mt-1 font-mono text-[10px] uppercase leading-snug tracking-[0.15em] text-muted-foreground">{s.l}</dd>
                </div>
              ))}
            </dl>

            <div role="tablist" className="mt-10 flex gap-1 rounded-full border border-border bg-card/60 p-1 font-mono text-[11px] uppercase tracking-[0.2em]">
              {TABS.map((t, i) => (
                <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
                  className={`flex-1 rounded-full px-3 py-2.5 transition-colors ${tab === t ? "bg-ink text-background" : "text-muted-foreground hover:text-foreground"}`}>
                  <span className={tab === t ? "text-signal" : ""}>0{i + 1}</span> // {t}
                </button>
              ))}
            </div>

            <div key={tab} className="mt-6 min-h-80 animate-rise">
              {tab === "Principles" && (
                <ul className="divide-y divide-border border-y border-border">
                  {PRINCIPLES.map((p, i) => (
                    <li key={p.t}>
                      <button onClick={() => setOpen(i)} aria-expanded={open === i} className="group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-4 py-5 text-left">
                        <span className="font-mono text-xs text-signal">0{i + 1}</span>
                        <span>
                          <span className="block text-xl font-medium transition-transform group-hover:translate-x-1">{p.t}</span>
                          <span className={`grid transition-all duration-500 ${open === i ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                            <span className="overflow-hidden text-muted-foreground">{p.d}</span>
                          </span>
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{p.tag} {open === i ? "−" : "+"}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {tab === "Timeline" && (
                <ol className="relative ml-2 border-l border-border">
                  {TIMELINE.map((e, i) => (
                    <li key={e.t} className="relative pb-7 pl-8">
                      <span className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full ${i === 0 ? "bg-signal animate-pulse-dot" : "bg-muted-foreground/50"}`} />
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{e.y}</p>
                      <p className="mt-1 text-xl font-medium">{e.t}</p>
                      <p className="text-muted-foreground">{e.d}</p>
                    </li>
                  ))}
                </ol>
              )}
              {tab === "Stack" && (
                <div className="space-y-6">
                  {STACK.map((g) => (
                    <div key={g.g}>
                      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{g.g}</p>
                      <div className="flex flex-wrap gap-2">
                        {g.items.map((it) => (
                          <span key={it} className="rounded-full border border-border bg-card px-4 py-2 text-sm transition-all hover:-translate-y-0.5 hover:border-signal">{it}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-8 flex items-center justify-between gap-4 rounded-3xl bg-ink p-6 text-background">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-60">Next // Collaboration</p>
                <p className="mt-1 font-display text-2xl">Have a hard problem worth looking at closely?</p>
              </div>
              <a href="#" className="group flex shrink-0 items-center gap-2 rounded-full bg-signal px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] text-ink transition-transform hover:scale-105">
                Get in touch <span className="transition-transform group-hover:rotate-45">↗</span>
              </a>
            </div>
          </div>
        </div>

        <footer className="mt-20 overflow-hidden border-t border-border pt-6">
          <p className="select-none whitespace-nowrap font-display text-[14vw] leading-none text-foreground/[0.06]">Evidence · Rigor · Craft</p>
        </footer>
      </main>
    </div>
  );
}
