import { Link, useParams } from "react-router";
import { useEffect, useRef, useState } from "react";
import { SEO } from "../../components/SEO";
import { PortableTextContent } from "../../components/PortableTextContent";
import { useCaseStudy } from "../../hooks/useCaseStudy";
import { urlFor } from "../../lib/sanityClient";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import type { PortableTextBlock } from "../../types/blog";

// ─── Font injection ───────────────────────────────────────────────────────────
const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap";
if (!document.head.querySelector('[href*="Syne"]'))
  document.head.appendChild(fontLink);

const injectCSS = `
  . { font-family: 'Syne', sans-serif; }
  .    { font-family: 'DM Sans', sans-serif; }

  /* ── Entrance animations ── */
  @keyframes cs-fadeUp {
    from { opacity: 0; transform: translateY(22px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes cs-fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes cs-dotBlink {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.2; }
  }
  @keyframes cs-scanDown {
    0%   { transform: translateY(-100%); opacity: 0.6; }
    100% { transform: translateY(220%);  opacity: 0; }
  }
  @keyframes cs-lineGrow {
    from { width: 0; }
    to   { width: 100%; }
  }

  .cs-dot   { animation: cs-dotBlink 2.2s ease-in-out infinite; }
  .cs-h1    { animation: cs-fadeUp 0.55s 0.05s ease both; }
  .cs-h2    { animation: cs-fadeUp 0.55s 0.15s ease both; }
  .cs-h3    { animation: cs-fadeUp 0.55s 0.25s ease both; }
  .cs-h4    { animation: cs-fadeUp 0.55s 0.35s ease both; }
  .cs-h5    { animation: cs-fadeUp 0.55s 0.45s ease both; }
  .cs-img-in { animation: cs-fadeIn 0.9s 0.2s ease both; }

  /* ── Hero image scanline ── */
  .cs-scanline {
    position: absolute; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, rgba(34,211,238,0.4), transparent);
    animation: cs-scanDown 3s 0.8s ease forwards;
    pointer-events: none; z-index: 5;
  }

  /* ── Scroll reveal ── */
  .cs-reveal {
    opacity: 0; transform: translateY(18px);
    transition: opacity 0.55s ease, transform 0.55s ease;
  }
  .cs-reveal.cs-visible { opacity: 1; transform: translateY(0); }

  /* ── Gallery ── */
  .cs-gallery-img {
    transition: transform 0.55s cubic-bezier(0.4,0,0.2,1);
    transform: scale(1.03);
  }
  .cs-gallery-item { overflow: hidden; cursor: pointer; transition: box-shadow 0.3s ease; }
  .cs-gallery-item:hover .cs-gallery-img { transform: scale(1.08); }
  .cs-gallery-item:hover {
    box-shadow: 0 8px 32px rgba(0,0,0,0.55), 0 0 0 1px rgba(34,211,238,0.15);
  }

  /* ── Tech pill ── */
  .cs-tech-pill {
    transition: background 0.2s, color 0.2s, border-color 0.2s;
  }
  .cs-tech-pill:hover {
    background: rgba(34,211,238,0.1);
    color: #22d3ee;
    border-color: rgba(34,211,238,0.3);
  }

  /* ── Back link ── */
  .cs-back { transition: color 0.2s; display: inline-flex; align-items: center; gap: 6px; }
  .cs-back:hover { color: #22d3ee; }
  .cs-back svg { transition: transform 0.2s; }
  .cs-back:hover svg { transform: translateX(-3px); }

  /* ── CTA button ── */
  .cs-cta-btn {
    transition: background 0.25s, box-shadow 0.25s, transform 0.2s, border-color 0.25s;
  }
  .cs-cta-btn:hover {
    background: rgba(34,211,238,0.1);
    box-shadow: 0 0 0 1px rgba(34,211,238,0.45), 0 6px 20px rgba(34,211,238,0.1);
    transform: translateY(-2px);
    border-color: rgba(34,211,238,0.55);
  }

  /* ── Stat cell hover ── */
  .cs-stat-cell { transition: background 0.2s; }
  .cs-stat-cell:hover { background: rgba(34,211,238,0.04); }
  .cs-stat-val { transition: color 0.2s; }
  .cs-stat-cell:hover .cs-stat-val { color: #22d3ee; }

  /* ── Sidebar sticky ── */
  @media (min-width: 1024px) {
    .cs-sidebar { position: sticky; top: 6rem; }
  }

  /* ── Prose ── */
  .cs-prose { color: #d4d4d8; font-size: clamp(14px, 2.2vw, 15px); line-height: 1.85; }
  .cs-prose h1, .cs-prose h2, .cs-prose h3, .cs-prose h4 {
    font-family: 'Syne', sans-serif; font-weight: 800;
    color: #fafafa; margin-top: 2em; margin-bottom: 0.6em;
    letter-spacing: -0.02em; line-height: 1.25;
  }
  .cs-prose h2 { font-size: clamp(1.1rem, 3vw, 1.35rem); }
  .cs-prose h3 { font-size: clamp(1rem, 2.5vw, 1.15rem); }
  .cs-prose p  { margin-bottom: 1.25em; }
  .cs-prose a  { color: #22d3ee; text-decoration: underline; text-decoration-color: rgba(34,211,238,0.3); }
  .cs-prose a:hover { text-decoration-color: #22d3ee; }
  .cs-prose ul, .cs-prose ol { padding-left: 1.25em; margin-bottom: 1.25em; }
  .cs-prose li { margin-bottom: 0.4em; }
  .cs-prose blockquote {
    border-left: 2px solid rgba(34,211,238,0.4);
    padding-left: 1rem; margin-left: 0;
    color: #a1a1aa; font-style: italic;
  }
  .cs-prose strong { color: #f4f4f5; font-weight: 600; }
  .cs-prose code {
    font-size: 0.85em; background: rgba(34,211,238,0.07);
    border: 1px solid rgba(34,211,238,0.15);
    padding: 0.15em 0.45em; border-radius: 4px;
    color: #67e8f9; word-break: break-word;
  }
  .cs-prose pre {
    background: #0d0d14; border: 1px solid #27272a;
    border-radius: 10px; padding: 1rem; overflow-x: auto;
    margin-bottom: 1.5em; font-size: 13px;
  }
  .cs-prose pre code { background: none; border: none; padding: 0; color: #e4e4e7; }
  .cs-prose hr { border-color: #27272a; margin: 2em 0; }
`;

if (!document.head.querySelector("#cs-detail-styles")) {
  const s = document.createElement("style");
  s.id = "cs-detail-styles";
  s.textContent = injectCSS;
  document.head.appendChild(s);
}

// ─── Types ────────────────────────────────────────────────────────────────────
type CaseStudyDetail = {
  _id: string;
  title: string;
  slug: string;
  clientName?: string;
  projectType?: string;
  shortSummary?: string;
  heroImage?: SanityImageSource;
  galleryImages?: SanityImageSource[];
  technologiesUsed?: string[];
  projectUrl?: string;
  publishedAt: string;
  body?: PortableTextBlock[];
  challenges?: string[];
  solutions?: string[];
  isPopular?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  seoImage?: SanityImageSource;
};

// ─── Scroll reveal hook ───────────────────────────────────────────────────────
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("cs-visible");
          obs.disconnect();
        }
      },
      { threshold: 0.07 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`cs-reveal ${className}`}>
      {children}
    </div>
  );
}

// ─── Section divider heading ──────────────────────────────────────────────────
function SectionHeading({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="h-px flex-1 bg-zinc-800" />
      <span className=" text-[10px] font-bold tracking-[0.18em] uppercase text-zinc-600">
        {label}
      </span>
      <div className="h-px w-8 bg-cyan-400/40" />
    </div>
  );
}

// ─── Challenge / Solution list ─────────────────────────────────────────────────
function ItemList({
  items,
  type,
}: {
  items: string[];
  type: "challenge" | "solution";
}) {
  const isChallenge = type === "challenge";
  return (
    <div
      className={`rounded-xl border overflow-hidden ${
        isChallenge ? "border-rose-900/40" : "border-cyan-900/40"
      }`}
    >
      {/* Label bar */}
      <div
        className={`flex items-center gap-2.5 px-4 py-3 border-b ${
          isChallenge
            ? "border-rose-900/30 bg-rose-950/20"
            : "border-cyan-900/30 bg-cyan-950/10"
        }`}
      >
        <div
          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
            isChallenge
              ? "bg-rose-500/10 border border-rose-500/25"
              : "bg-cyan-400/10 border border-cyan-400/25"
          }`}
        >
          {isChallenge ? (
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
          ) : (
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
          )}
        </div>
        <span
          className={` text-[10px] font-bold tracking-[0.14em] uppercase ${
            isChallenge ? "text-rose-400" : "text-cyan-400"
          }`}
        >
          {isChallenge ? "Challenges" : "Solutions"}
        </span>
        <span
          className={`ml-auto   text-[10px] tabular-nums ${
            isChallenge ? "text-rose-900" : "text-cyan-900"
          }`}
        >
          {String(items.length).padStart(2, "0")}
        </span>
      </div>
      {/* Items */}
      <ul className="px-4 py-3 flex flex-col gap-2.5 bg-zinc-900/30">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-3">
            <span
              className={`mt-[7px] w-1.5 h-1.5 rounded-full shrink-0 block ${
                isChallenge ? "bg-rose-500/70" : "bg-cyan-400/70"
              }`}
            />
            <span className="  text-zinc-300 text-[13.5px] leading-relaxed">
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─── Gallery with lightbox ────────────────────────────────────────────────────
function Gallery({ images }: { images: SanityImageSource[] }) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {images.map((img, i) => (
          <div
            key={i}
            className="cs-gallery-item rounded-xl overflow-hidden aspect-video bg-zinc-900"
            onClick={() => setActive(i)}
          >
            <img
              // @ts-ignore
              src={urlFor(img)?.width(700).height(400).url()}
              alt={`Gallery ${i + 1}`}
              className="cs-gallery-img w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div
          className="fixed inset-0 bg-zinc-950/96 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setActive(null)}
        >
          <button
            className="absolute top-5 right-5  text-zinc-500 hover:text-white text-sm transition-colors"
            onClick={() => setActive(null)}
          >
            ✕ Close
          </button>
          <img
            // @ts-ignore
            src={urlFor(images[active])?.width(1400).height(800).url()}
            alt={`Gallery ${active + 1}`}
            className="max-w-full max-h-[85vh] rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute bottom-6 flex items-center gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.stopPropagation();
                  setActive(i);
                }}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  i === active ? "bg-cyan-400 w-4" : "bg-zinc-600 w-1.5"
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}

// ─── Loading skeleton ─────────────────────────────────────────────────────────
function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-zinc-950   animate-pulse pt-16 sm:pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="h-3 w-28 bg-zinc-800 rounded-full mb-7 sm:mb-10" />
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 sm:gap-10">
          <div className="space-y-5 sm:space-y-6">
            <div className="h-3 w-24 bg-zinc-800 rounded-full" />
            <div className="h-8 w-3/4 bg-zinc-800 rounded-full" />
            <div className="h-px w-12 bg-zinc-800" />
            <div className="space-y-2">
              <div className="h-3 w-full bg-zinc-800 rounded-full" />
              <div className="h-3 w-5/6 bg-zinc-800 rounded-full" />
              <div className="h-3 w-4/6 bg-zinc-800 rounded-full" />
            </div>
            <div className="aspect-video bg-zinc-900 rounded-2xl" />
            <div className="h-28 bg-zinc-800/50 rounded-xl" />
            <div className="h-28 bg-zinc-800/50 rounded-xl" />
          </div>
          <div className="space-y-4">
            <div className="h-48 bg-zinc-900 rounded-2xl" />
            <div className="h-32 bg-zinc-900 rounded-2xl" />
            <div className="h-24 bg-zinc-900 rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export function CaseStudyDetailPage() {
  const { slug } = useParams();
  const { caseStudy, loading, error } = useCaseStudy(slug) as {
    caseStudy: CaseStudyDetail | null;
    loading: boolean;
    error: string | null;
  };

  if (loading) return <LoadingSkeleton />;

  if (error)
    return (
      <div className="min-h-screen bg-zinc-950   flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <p className="text-rose-400 text-sm border border-rose-900/40 bg-rose-950/20 rounded-lg px-5 py-3">
            {error}
          </p>
          <Link
            to="/case-studies"
            className="cs-back  text-zinc-500 text-[10px] font-bold uppercase tracking-widest"
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back
          </Link>
        </div>
      </div>
    );

  if (!caseStudy)
    return (
      <div className="min-h-screen bg-zinc-950   flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <p className=" text-zinc-400 text-xl">Case study not found.</p>
          <Link
            to="/case-studies"
            className="cs-back  text-zinc-500 text-[10px] font-bold uppercase tracking-widest"
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back to Case Studies
          </Link>
        </div>
      </div>
    );

  const seoTitle = caseStudy.seoTitle || caseStudy.title;
  const seoDescription =
    caseStudy.seoDescription || caseStudy.shortSummary || "";
  const seoImage = urlFor(caseStudy.seoImage || caseStudy.heroImage)
    ?.width(1200)
    .height(630)
    .url();
  const url = `${window.location.origin}/case-studies/${caseStudy.slug}`;

  const date = caseStudy.publishedAt
    ? new Date(caseStudy.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <div className="min-h-screen bg-zinc-950  ">
      <SEO
        title={seoTitle}
        description={seoDescription}
        image={seoImage}
        url={url}
        type="article"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: caseStudy.title,
          datePublished: caseStudy.publishedAt,
          description: seoDescription,
          image: seoImage,
          url,
        }}
      />

      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[40vh]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(34,211,238,0.04) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 pt-16 sm:pt-20 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-10 max-w-6xl mx-auto">
        {/* ── Back nav ── */}
        <div className="cs-h1 mb-7 sm:mb-10">
          <Link
            to="/case-studies"
            className="cs-back  text-zinc-600 hover:text-cyan-400 text-[10px] font-bold uppercase tracking-[0.15em]"
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Case Studies
          </Link>
        </div>

        {/* ── Two-column grid: content left, sidebar right ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] xl:grid-cols-[1fr_320px] gap-8 sm:gap-10 xl:gap-14">
          {/* ════ LEFT — main content ════ */}
          <div className="flex flex-col gap-6 sm:gap-8 min-w-0 overflow-hidden">
            {/* ── Hero header ── */}
            <header className="flex flex-col gap-3 sm:gap-4">
              {/* Eyebrow */}
              <div className="cs-h2 flex flex-wrap items-center gap-2.5">
                <span className="cs-dot w-1.5 h-1.5 rounded-full bg-cyan-400 block shrink-0" />
                <span className=" text-[10px] text-cyan-400 tracking-[0.18em] uppercase font-bold">
                  {caseStudy.projectType || "Case Study"}
                </span>
                {caseStudy.isPopular && (
                  <>
                    <span className="w-[3px] h-[3px] rounded-full bg-zinc-700 inline-block" />
                    <span className=" text-[9px] text-amber-400 tracking-[0.12em] uppercase font-bold border border-amber-400/30 bg-amber-400/8 px-2 py-0.5 rounded">
                      ✦ Popular
                    </span>
                  </>
                )}
              </div>

              {/* Title */}
              <h1 className="cs-h3  text-white font-extrabold tracking-tight leading-tight text-[clamp(1.4rem,5vw,3rem)]">
                {caseStudy.title}
              </h1>

              {/* Client */}
              {caseStudy.clientName && (
                <p className="cs-h3   text-zinc-500 text-[13px] tracking-wide -mt-1">
                  Client:{" "}
                  <span className="text-zinc-300">{caseStudy.clientName}</span>
                </p>
              )}

              {/* Cyan accent rule */}
              <div className="cs-h3 h-px w-12 bg-cyan-400/50" />

              {/* Short summary */}
              {caseStudy.shortSummary && (
                <p className="cs-h4   text-zinc-200 text-[14px] sm:text-[15px] leading-relaxed border-l-2 border-cyan-400/40 pl-3 sm:pl-4 max-w-2xl">
                  {caseStudy.shortSummary}
                </p>
              )}

              {/* Meta row */}
              <div className="cs-h5 flex items-center gap-3 flex-wrap pt-1">
                {date && (
                  <span className="  text-[11px] text-zinc-500 flex items-center gap-1.5">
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
                {caseStudy.clientName && date && (
                  <span className="w-[3px] h-[3px] rounded-full bg-zinc-700 inline-block" />
                )}
                {caseStudy.clientName && (
                  <span className="  text-[11px] text-zinc-500 flex items-center gap-1.5">
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    {caseStudy.clientName}
                  </span>
                )}
              </div>
            </header>

            {/* ── Hero image ── */}
            {caseStudy.heroImage && (
              <div className="cs-img-in relative rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800/60">
                <div className="cs-scanline" />
                <img
                  // @ts-ignore
                  src={urlFor(caseStudy.heroImage)
                    ?.width(1200)
                    .height(640)
                    .url()}
                  alt={caseStudy.title}
                  className="w-full object-cover"
                  style={{ maxHeight: "clamp(220px, 50vw, 520px)" }}
                />
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-cyan-400/50 z-10" />
                {/* Project type overlay badge */}
                {caseStudy.projectType && (
                  <span className="absolute top-4 left-4 z-10  text-[9px] font-bold tracking-[0.1em] uppercase bg-zinc-950/85 backdrop-blur-sm text-zinc-300 border border-zinc-700/80 px-2.5 py-1 rounded">
                    {caseStudy.projectType}
                  </span>
                )}
              </div>
            )}

            {/* ── Challenges ── */}
            {caseStudy.challenges && caseStudy.challenges.length > 0 && (
              <Reveal>
                <SectionHeading label="Challenges" />
                <ItemList items={caseStudy.challenges} type="challenge" />
              </Reveal>
            )}

            {/* ── Solutions ── */}
            {caseStudy.solutions && caseStudy.solutions.length > 0 && (
              <Reveal>
                <SectionHeading label="Solutions" />
                <ItemList items={caseStudy.solutions} type="solution" />
              </Reveal>
            )}

            {/* ── Gallery ── */}
            {caseStudy.galleryImages && caseStudy.galleryImages.length > 0 && (
              <Reveal>
                <SectionHeading label="Gallery" />
                <Gallery images={caseStudy.galleryImages} />
              </Reveal>
            )}

            {/* ── Body content ── */}
            {caseStudy.body && caseStudy.body.length > 0 && (
              <Reveal>
                <SectionHeading label="Full Write-up" />
                <div className="cs-prose">
                  <PortableTextContent blocks={caseStudy.body} />
                </div>
              </Reveal>
            )}

            {/* ── Bottom nav ── */}
            <Reveal>
              <div className="pt-4 sm:pt-6 border-t border-zinc-800/60 flex items-center justify-between flex-wrap gap-3 sm:gap-4">
                <Link
                  to="/case-studies"
                  className="cs-back  text-zinc-500 hover:text-cyan-400 text-[10px] font-bold uppercase tracking-[0.15em]"
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="19" y1="12" x2="5" y2="12" />
                    <polyline points="12 19 5 12 12 5" />
                  </svg>
                  Back to Case Studies
                </Link>
                {caseStudy.projectType && (
                  <span className="  text-zinc-700 text-[11px]">
                    {caseStudy.projectType}
                  </span>
                )}
              </div>
            </Reveal>
          </div>

          {/* ════ RIGHT — sidebar ════ */}
          <aside className="cs-sidebar flex flex-col gap-4 sm:gap-5 h-fit w-full">
            {/* ── Live project CTA ── */}
            {caseStudy.projectUrl && (
              <Reveal>
                <a
                  href={caseStudy.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cs-cta-btn block w-full text-center  text-[11px] font-bold tracking-[0.14em] uppercase text-cyan-400 border border-cyan-400/35 bg-cyan-400/5 rounded-xl px-5 py-4"
                >
                  <div className="flex items-center justify-center gap-2">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                    View Live Project
                  </div>
                </a>
              </Reveal>
            )}

            {/* ── Project info ── */}
            <Reveal>
              <div className="bg-zinc-900/50 border border-zinc-800/70 rounded-2xl overflow-hidden">
                <div className="px-5 py-4 border-b border-zinc-800/60">
                  <span className=" text-[10px] font-bold tracking-[0.16em] uppercase text-zinc-600">
                    Project Info
                  </span>
                </div>
                <div className="divide-y divide-zinc-800/50">
                  {[
                    { label: "Client", value: caseStudy.clientName },
                    { label: "Type", value: caseStudy.projectType },
                    { label: "Published", value: date },
                    {
                      label: "Status",
                      value: caseStudy.isPopular ? "Featured" : "Delivered",
                    },
                  ]
                    .filter((r) => r.value)
                    .map((row, i) => (
                      <div
                        key={i}
                        className="flex items-start justify-between px-5 py-3 gap-3"
                      >
                        <span className=" text-[10px] font-bold tracking-[0.1em] uppercase text-zinc-600 shrink-0 pt-0.5">
                          {row.label}
                        </span>
                        <span
                          className={`  text-[12.5px] text-right leading-relaxed ${
                            row.label === "Status" && caseStudy.isPopular
                              ? "text-amber-400"
                              : row.label === "Client"
                                ? "text-zinc-200"
                                : "text-zinc-300"
                          }`}
                        >
                          {row.value}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            </Reveal>

            {/* ── Tech stack ── */}
            {caseStudy.technologiesUsed &&
              caseStudy.technologiesUsed.length > 0 && (
                <Reveal>
                  <div className="bg-zinc-900/50 border border-zinc-800/70 rounded-2xl overflow-hidden">
                    <div className="px-5 py-4 border-b border-zinc-800/60">
                      <span className=" text-[10px] font-bold tracking-[0.16em] uppercase text-zinc-600">
                        Tech Stack
                      </span>
                    </div>
                    <div className="px-5 py-4 flex flex-wrap gap-2">
                      {caseStudy.technologiesUsed.map((tech, i) => (
                        <span
                          key={i}
                          className="cs-tech-pill   text-zinc-400 border border-zinc-800 bg-zinc-900/70 text-[11px] px-3 py-1.5 rounded-lg tracking-wide cursor-default"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )}

            {/* ── Stats grid ── */}
            <Reveal>
              <div className="grid grid-cols-2 gap-px bg-zinc-800/60 rounded-xl overflow-hidden">
                {[
                  {
                    label: "Challenges",
                    value: String(caseStudy.challenges?.length ?? 0).padStart(
                      2,
                      "0",
                    ),
                    color: "text-rose-400",
                  },
                  {
                    label: "Solutions",
                    value: String(caseStudy.solutions?.length ?? 0).padStart(
                      2,
                      "0",
                    ),
                    color: "text-cyan-400",
                  },
                  {
                    label: "Technologies",
                    value: String(
                      caseStudy.technologiesUsed?.length ?? 0,
                    ).padStart(2, "0"),
                    color: "text-zinc-300",
                  },
                  {
                    label: "Gallery",
                    value: String(
                      caseStudy.galleryImages?.length ?? 0,
                    ).padStart(2, "0"),
                    color: "text-zinc-300",
                  },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="cs-stat-cell bg-zinc-900/80 flex flex-col items-center justify-center py-4 gap-0.5 cursor-default"
                  >
                    <span
                      className={`cs-stat-val  font-extrabold text-xl tracking-tight ${stat.color}`}
                    >
                      {stat.value}
                    </span>
                    <span className="  text-zinc-600 text-[9px] tracking-widest uppercase text-center">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* ── Back link ── */}
            <Reveal>
              <Link
                to="/case-studies"
                className="cs-back w-full justify-center  text-zinc-600 hover:text-zinc-400 text-[10px] font-bold uppercase tracking-[0.15em] py-3 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-all duration-200 flex items-center gap-2"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
                All Case Studies
              </Link>
            </Reveal>
          </aside>
        </div>
      </div>
    </div>
  );
}
