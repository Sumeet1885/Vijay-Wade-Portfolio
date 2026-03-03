import { Link } from "react-router";
import { useEffect, useRef, useState } from "react";
import { usePopularCaseStudies } from "../../hooks/useCaseStudies";
import { urlFor } from "../../lib/sanityClient";

// ─── Font + keyframe injection ────────────────────────────────────────────────

const injectCSS = `

  @keyframes cs-lineDraw {
    from { width: 0; }
    to   { width: 2.5rem; }
  }
  @keyframes cs-dotBlink {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.25; }
  }

  .cs-anim-dot  { animation: cs-dotBlink 2.2s ease-in-out infinite; }
  .cs-anim-line { animation: cs-lineDraw 0.7s 0.25s ease both; }

  .cs-img { transition: transform 0.8s cubic-bezier(0.4,0,0.2,1); transform: scale(1.04); }
  .cs-card-root:hover .cs-img { transform: scale(1.08); }

  .cs-cta-link::after {
    content: '';
    display: block;
    height: 1px;
    width: 0;
    background: #22d3ee;
    transition: width 0.3s ease;
    margin-top: 2px;
  }
  .cs-cta-link:hover::after { width: 100%; }

  .cs-card-root {
    border-left: 3px solid transparent;
    transition: border-color 0.35s ease, box-shadow 0.35s ease, transform 0.3s ease;
  }
  @media (min-width: 768px) {
    .cs-card-root:hover {
      border-left-color: #22d3ee;
      box-shadow: 0 16px 56px rgba(0,0,0,0.65), inset 0 0 0 1px rgba(34,211,238,0.07);
      transform: translateY(-3px);
    }
  }

  .cs-stat:hover .cs-stat-val { color: #22d3ee; }
  .cs-stat-val { transition: color 0.25s ease; }
`;

if (!document.head.querySelector("#cs-min-styles")) {
  const tag = document.createElement("style");
  tag.id = "cs-min-styles";
  tag.textContent = injectCSS;
  document.head.appendChild(tag);
}

// ─── Intersection observer ────────────────────────────────────────────────────
function useInView(threshold = 0.06) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

// ─── Types ────────────────────────────────────────────────────────────────────
type StatItem = { label: string; value: string };

type CaseStudy = {
  _id: string;
  title: string;
  slug: string;
  publishedAt?: string;
  projectType?: string;
  clientName?: string;
  shortSummary?: string;
  challenges?: string[];
  solution?: string;
  heroImage?: object;
  stats?: StatItem[];
};

// ─── Stats grid ───────────────────────────────────────────────────────────────
const FALLBACK_STATS: StatItem[] = [
  { label: "Timeline", value: "12 wks" },
  { label: "Team Size", value: "6" },
  { label: "Delivered", value: "On Time" },
  { label: "Impact", value: "High" },
];

function StatsGrid({ stats }: { stats: StatItem[] }) {
  return (
    // 2 cols on mobile, 4 cols on md+
    <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-800/60 rounded-xl overflow-hidden mt-2">
      {stats.map((s, i) => (
        <div
          key={i}
          className="cs-stat bg-zinc-900/80 flex flex-col items-center justify-center py-3.5 px-2 gap-1 cursor-default"
        >
          <span className="cs-stat-val  text-white font-extrabold text-lg tracking-tight">
            {s.value}
          </span>
          <span className=" text-zinc-500 text-[10px] tracking-widest uppercase text-center leading-tight">
            {s.label}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Challenge / Solution ─────────────────────────────────────────────────────
function ChallengesSolutions({
  challenges,
  solution,
}: {
  challenges?: string[];
  solution?: string;
}) {
  if (!challenges?.length && !solution) return null;

  return (
    <div className="mt-2 flex flex-col rounded-xl overflow-hidden border border-zinc-800/70">
      {/* Challenges */}
      {challenges && challenges.length > 0 && (
        <div className="flex">
          <div className="w-1 shrink-0 bg-rose-500/70" />
          <div className="flex-1 px-4 py-4 bg-zinc-900/50 border-b border-zinc-800/60">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-rose-500/10 border border-rose-500/20 shrink-0">
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#f43f5e"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <span className=" text-[10px] font-bold tracking-[0.14em] uppercase text-rose-400">
                Challenges
              </span>
            </div>
            <ul className="flex flex-col gap-2">
              {challenges.slice(0, 5).map((point, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-rose-500/70 shrink-0 block" />
                  <span className=" text-zinc-300 text-[13px] leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Solution */}
      {solution && (
        <div className="flex">
          <div className="w-1 shrink-0 bg-cyan-400/70" />
          <div className="flex-1 px-4 py-4 bg-zinc-900/30">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-cyan-400/10 border border-cyan-400/20 shrink-0">
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <span className=" text-[10px] font-bold tracking-[0.14em] uppercase text-cyan-400">
                Solution
              </span>
            </div>
            <ul className="flex flex-col gap-2">
              {solution
                .split(/(?:\. +|\n+|; *)/)
                .map((s) => s.trim())
                .filter(Boolean)
                .slice(0, 5)
                .map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-cyan-400/70 shrink-0 block" />
                    <span className=" text-zinc-300 text-[13px] leading-relaxed">
                      {point.replace(/\.+$/, "")}.
                    </span>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────
function CaseStudyCard({ item, index }: { item: CaseStudy; index: number }) {
  const { ref, visible } = useInView();
  const flip = index % 2 !== 0;
  const stats = item.stats ?? FALLBACK_STATS;

  const date = item.publishedAt
    ? new Date(item.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

  return (
    <div
      ref={ref}
      className="cs-card-root w-full overflow-hidden rounded-2xl bg-zinc-950 border border-zinc-800/60"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.6s ${index * 0.1}s ease, transform 0.6s ${index * 0.1}s ease`,
      }}
    >
      {/*
        Layout:
        - Mobile  → column (image on top, content below)
        - md+     → row (image left/right alternating)
      */}
      <div
        className={`flex flex-col ${flip ? "md:flex-row-reverse" : "md:flex-row"}`}
      >
        {/* ── Image ── */}
        <div
          className="relative w-full md:w-[40%] md:shrink-0 overflow-hidden"
          style={{ minHeight: "220px" }}
        >
          {item.heroImage ? (
            <img
              // @ts-ignore
              src={urlFor(item.heroImage)?.width(900).height(700).url()}
              alt={item.title}
              className="cs-img w-full h-full object-cover absolute inset-0"
              loading="lazy"
            />
          ) : (
            <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center">
              <svg
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#27272a"
                strokeWidth="1.2"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </div>
          )}

          {/* Mobile: bottom fade into content */}
          <div className="absolute inset-0 pointer-events-none md:hidden bg-gradient-to-b from-transparent via-transparent to-zinc-950/60" />
          {/* Desktop: side fade */}
          <div
            className={`absolute inset-0 pointer-events-none hidden md:block ${
              flip ? "bg-gradient-to-l" : "bg-gradient-to-r"
            } from-transparent to-zinc-950/25`}
          />

          {/* Cyan top bar */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-cyan-400/40 z-10" />

          {/* Index watermark */}
          <div
            className={`absolute bottom-3 left-4  text-zinc-800/60 font-extrabold text-[3rem] md:text-[4.5rem] leading-none select-none pointer-events-none`}
          >
            {String(index + 1).padStart(2, "0")}
          </div>

          {/* Project type badge */}
          {item.projectType && (
            <span className="absolute top-3 left-3  bg-zinc-950/85 backdrop-blur-sm text-zinc-300 border border-zinc-700/80 text-[9px] font-bold tracking-[0.1em] uppercase px-2.5 py-1 rounded z-10">
              {item.projectType}
            </span>
          )}
        </div>

        {/* ── Content ── */}
        <div className="flex flex-col flex-1 px-5 py-5 sm:px-6 sm:py-6 md:px-8 md:py-7 gap-4">
          {/* Meta */}
          <div className="flex items-center gap-2 flex-wrap">
            {item.clientName && (
              <span className=" text-[11px] text-zinc-400 tracking-wide">
                {item.clientName}
              </span>
            )}
            {item.clientName && date && (
              <span className="w-[3px] h-[3px] rounded-full bg-zinc-700 inline-block" />
            )}
            {date && (
              <span className=" text-[11px] text-zinc-600 flex items-center gap-1.5">
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                {date}
              </span>
            )}
          </div>

          {/* Title */}
          <div>
            <h3 className=" text-white font-extrabold leading-tight tracking-tight text-[clamp(1.1rem,3vw,1.7rem)]">
              {item.title}
            </h3>
            <div className="mt-2.5 h-px w-8 bg-cyan-400/50" />
          </div>

          {/* Summary */}
          {item.shortSummary && (
            <p className=" text-zinc-500 text-[13.5px] leading-relaxed">
              {item.shortSummary.length > 200
                ? item.shortSummary.slice(0, 200) + "…"
                : item.shortSummary}
            </p>
          )}

          {/* Stats */}
          <StatsGrid stats={stats} />

          {/* Challenges + Solution */}
          <ChallengesSolutions
            challenges={item.challenges}
            solution={item.solution}
          />

          {/* CTA */}
          <div className="flex items-center justify-between pt-3 mt-auto border-t border-zinc-800/60">
            <Link
              to={`/case-studies/${item.slug}`}
              className="cs-cta-link  inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 text-[11px] font-bold tracking-[0.14em] uppercase transition-colors"
            >
              View Full Case Study
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="w-full rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800/40 animate-pulse">
      {/* Mobile image placeholder */}
      <div
        className="h-48 md:hidden bg-zinc-900"
        style={{ minHeight: "180px" }}
      />
      <div className="flex flex-col md:flex-row">
        <div
          className="hidden md:block md:w-[40%] bg-zinc-900"
          style={{ minHeight: "460px" }}
        />
        <div className="flex-1 p-5 md:p-8 flex flex-col gap-4 justify-center">
          <div className="h-2 w-24 bg-zinc-800 rounded-full" />
          <div className="h-5 w-2/3 bg-zinc-800 rounded-full" />
          <div className="h-px w-8 bg-zinc-800" />
          <div className="space-y-2">
            <div className="h-2.5 w-full bg-zinc-800 rounded-full" />
            <div className="h-2.5 w-5/6 bg-zinc-800 rounded-full" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-xl overflow-hidden">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-14 bg-zinc-800/80" />
            ))}
          </div>
          <div className="rounded-xl overflow-hidden border border-zinc-800/40">
            <div className="h-20 bg-zinc-800/60 border-b border-zinc-800/40" />
            <div className="h-20 bg-zinc-800/40" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────
export function CaseStudies() {
  const { caseStudies, loading, error } = usePopularCaseStudies();
  const { ref, visible } = useInView(0.04);

  return (
    <section id="case-studies" className=" bg-zinc-950 py-16 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* ── Header ── */}
        <div
          ref={ref}
          className="mb-10 md:mb-14"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : "translateY(24px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <div className="flex items-center gap-2.5 mb-3">
            <span className="cs-anim-dot w-1.5 h-1.5 rounded-full bg-cyan-400 block" />
            <span className=" text-[10px] text-cyan-400 tracking-[0.18em] uppercase font-bold">
              Our Work
            </span>
          </div>
          <h2 className=" text-white font-extrabold tracking-tight leading-none text-[clamp(1.75rem,5vw,3.25rem)]">
            Case Studies
          </h2>
          <div className="cs-anim-line mt-4 h-px bg-cyan-400/40" />
          <p className=" text-zinc-600 text-sm leading-relaxed mt-4 max-w-md">
            Real problems. Considered solutions. Measured results.
          </p>
        </div>

        {/* ── Loading ── */}
        {loading && (
          <div className="flex flex-col gap-5">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        )}

        {/* ── Error ── */}
        {error && (
          <p className=" text-rose-400 text-sm border border-rose-900/40 bg-rose-950/20 rounded-lg px-4 py-3">
            {error}
          </p>
        )}

        {/* ── Cards ── */}
        <div className="flex flex-col gap-5 md:gap-6">
          {caseStudies.map((item, index) => (
            <CaseStudyCard key={item._id} item={item} index={index} />
          ))}
        </div>

        {/* ── View all ── */}
        {!loading && caseStudies.length > 0 && (
          <div className="mt-12 md:mt-16 flex justify-center">
            <Link
              to="/case-studies"
              className=" inline-flex items-center gap-2.5 text-zinc-500 hover:text-cyan-400 text-[11px] tracking-[0.14em] uppercase font-bold border border-zinc-800 hover:border-cyan-400/40 px-6 py-3.5 md:px-8 md:py-4 rounded-xl transition-all duration-300 hover:bg-cyan-400/5"
            >
              All Case Studies
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
