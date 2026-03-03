import { Link } from "react-router";
import { useEffect, useRef, useState } from "react";
import { usePopularAiProducts } from "../../hooks/useAiPorducts";
import { urlFor } from "../../lib/sanityClient";

const injectCSS = `


  @keyframes ap-lineDraw {
    from { width: 0; }
    to   { width: 2.5rem; }
  }
  @keyframes ap-dotBlink {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.2; }
  }
  @keyframes ap-scanline {
    0%   { transform: translateY(-100%); }
    100% { transform: translateY(500%); }
  }

  .ap-anim-dot  { animation: ap-dotBlink 2.4s ease-in-out infinite; }
  .ap-anim-line { animation: ap-lineDraw 0.7s 0.25s ease both; }

  .ap-card {
    transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
    border: 1px solid rgba(39,39,42,0.9);
  }
  @media (min-width: 640px) {
    .ap-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(34,211,238,0.13);
      border-color: rgba(34,211,238,0.22);
    }
  }

  /* Image scanline + zoom */
  .ap-img-wrap { overflow: hidden; }
  .ap-img-wrap::after {
    content: '';
    position: absolute;
    left: 0; right: 0; height: 35%;
    background: linear-gradient(to bottom, transparent, rgba(34,211,238,0.05), transparent);
    transform: translateY(-100%);
  }
  @media (min-width: 640px) {
    .ap-card:hover .ap-img-wrap::after { animation: ap-scanline 1.3s ease forwards; }
    .ap-card:hover .ap-img-wrap img { transform: scale(1.07) !important; }
  }
  .ap-img-wrap img { transition: transform 0.75s cubic-bezier(0.4,0,0.2,1); transform: scale(1.03); }

  /* Tech pill */
  .ap-tech-pill { transition: background 0.2s, color 0.2s, border-color 0.2s; }
  .ap-tech-pill:hover { background: rgba(34,211,238,0.1); color: #22d3ee; border-color: rgba(34,211,238,0.28); }

  /* CTA arrow */
  .ap-cta-arrow { transition: transform 0.25s ease; display: inline-block; }
  .ap-card:hover .ap-cta-arrow { transform: translateX(5px); }

  /* Purpose row */
  .ap-purpose { transition: background 0.2s; }
  .ap-purpose:hover { background: rgba(34,211,238,0.07); }
`;

if (!document.head.querySelector("#ap-styles")) {
  const tag = document.createElement("style");
  tag.id = "ap-styles";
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
type AiProduct = {
  _id: string;
  title: string;
  slug: string;
  publishedAt?: string;
  productType?: string;
  productPurpose?: string;
  productName?: string;
  shortSummary?: string;
  technologiesUsed?: string[];
  heroImage?: object;
};

// ─── Product card ─────────────────────────────────────────────────────────────
function ProductCard({ item, index }: { item: AiProduct; index: number }) {
  const { ref, visible } = useInView();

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
      className="ap-card   bg-zinc-950 rounded-2xl overflow-hidden flex flex-col"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.6s ${index * 0.1}s ease, transform 0.6s ${index * 0.1}s ease`,
      }}
    >
      {/* ── Hero image ── */}
      <div
        className="ap-img-wrap relative w-full shrink-0 bg-zinc-900"
        style={{ height: "clamp(200px, 28vw, 280px)" }}
      >
        {item.heroImage ? (
          <img
            // @ts-ignore
            src={urlFor(item.heroImage)?.width(800).height(500).url()}
            alt={item.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          /* Grid placeholder */
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="absolute inset-0 opacity-[0.05]"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(34,211,238,1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(34,211,238,1) 1px, transparent 1px)
                `,
                backgroundSize: "32px 32px",
              }}
            />
            <svg
              width="44"
              height="44"
              viewBox="0 0 24 24"
              fill="none"
              stroke="rgba(34,211,238,0.2)"
              strokeWidth="0.8"
            >
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
          </div>
        )}

        {/* Dark bottom fade into card body */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent pointer-events-none" />

        {/* Cyan top line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-cyan-400/60 z-10" />

        {/* Product type — top left */}
        {item.productType && (
          <span className="absolute top-3 left-3 z-10 bg-zinc-950/85 backdrop-blur-sm text-cyan-400 border border-cyan-400/25 text-[9px] font-bold tracking-[0.12em] uppercase px-2.5 py-1 rounded">
            {item.productType}
          </span>
        )}

        {/* Date — top right */}
        {date && (
          <span className="absolute top-3 right-3 z-10  text-[10px] text-zinc-400 bg-zinc-950/70 backdrop-blur-sm px-2 py-1 rounded">
            {date}
          </span>
        )}

        {/* Title overlaid at bottom of image */}
        <div className="absolute bottom-0 left-0 right-0 px-5 pb-4 pt-8 z-10">
          <h3 className=" text-white font-extrabold leading-tight tracking-tight text-[clamp(1.1rem,2.2vw,1.35rem)]">
            {item.title}
          </h3>
          {item.productName && item.productName !== item.title && (
            <p className=" text-zinc-400 text-[11px] mt-0.5 tracking-wide">
              {item.productName}
            </p>
          )}
        </div>
      </div>

      {/* ── Body ── */}
      <div className="flex flex-col flex-1 px-5 pt-4 pb-5 gap-4">
        {/* Cyan accent rule */}
        <div className="h-px w-10 bg-cyan-400/40" />

        {/* Purpose row */}
        {item.productPurpose && (
          <div className="ap-purpose flex items-start gap-3 bg-zinc-900/60 border border-zinc-800/70 rounded-xl px-4 py-3">
            <div className="mt-0.5 shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-cyan-400/10 border border-cyan-400/20">
              <svg
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#22d3ee"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </div>
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className=" text-[9px] font-bold tracking-[0.14em] uppercase text-cyan-400">
                Purpose
              </span>
              <span className=" text-zinc-300 text-[13px] leading-relaxed">
                {item.productPurpose}
              </span>
            </div>
          </div>
        )}

        {/* Summary */}
        {item.shortSummary && (
          <p className=" text-zinc-500 text-[13.5px] leading-relaxed">
            {item.shortSummary.length > 160
              ? item.shortSummary.slice(0, 160) + "…"
              : item.shortSummary}
          </p>
        )}

        {/* Technologies */}
        {item.technologiesUsed && item.technologiesUsed.length > 0 && (
          <div className="flex flex-col gap-2">
            <span className=" text-[9px] font-bold tracking-[0.14em] uppercase text-zinc-600">
              Stack
            </span>
            <div className="flex flex-wrap gap-1.5">
              {item.technologiesUsed.slice(0, 6).map((tech, i) => (
                <span
                  key={i}
                  className="ap-tech-pill  text-zinc-400 border border-zinc-800 bg-zinc-900/70 text-[11px] px-2.5 py-1 rounded-lg tracking-wide"
                >
                  {tech}
                </span>
              ))}
              {item.technologiesUsed.length > 6 && (
                <span className=" text-zinc-600 text-[11px] px-2 py-1">
                  +{item.technologiesUsed.length - 6}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Spacer */}
        <div className="flex-1" />

        {/* Bottom divider + CTA */}
        <div className="pt-3 border-t border-zinc-800/60 flex items-center justify-between">
          <Link
            to={`/ai-products/${item.slug}`}
            className=" inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 text-[11px] font-bold tracking-[0.12em] uppercase transition-colors duration-300"
          >
            View Product
            <span className="ap-cta-arrow">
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
            </span>
          </Link>

          {/* Tech count pill */}
          {item.technologiesUsed && item.technologiesUsed.length > 0 && (
            <span className="  text-[10px] text-zinc-600 border border-zinc-800 px-2 py-0.5 rounded">
              {item.technologiesUsed.length} technologies
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-800/40 animate-pulse">
      <div
        className="bg-zinc-900"
        style={{ height: "clamp(200px, 28vw, 280px)" }}
      >
        <div className="absolute bottom-4 left-5 right-5 space-y-2">
          <div className="h-4 w-2/3 bg-zinc-800 rounded-full" />
          <div className="h-2.5 w-1/3 bg-zinc-800 rounded-full" />
        </div>
      </div>
      <div className="p-5 flex flex-col gap-4">
        <div className="h-px w-10 bg-zinc-800" />
        <div className="h-16 bg-zinc-800/60 rounded-xl" />
        <div className="space-y-2">
          <div className="h-2.5 w-full bg-zinc-800 rounded-full" />
          <div className="h-2.5 w-5/6 bg-zinc-800 rounded-full" />
          <div className="h-2.5 w-4/6 bg-zinc-800 rounded-full" />
        </div>
        <div className="space-y-2">
          <div className="h-2 w-8 bg-zinc-800 rounded-full" />
          <div className="flex gap-1.5 flex-wrap">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-7 w-16 bg-zinc-800/70 rounded-lg" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────
export function ProductSnippets() {
  const { aiProducts, loading, error } = usePopularAiProducts();
  const { ref, visible } = useInView(0.04);

  return (
    <section id="ai-products" className="  bg-zinc-950 py-16 md:py-28">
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
            <span className="ap-anim-dot w-1.5 h-1.5 rounded-full bg-cyan-400 block" />
            <span className=" text-[10px] text-cyan-400 tracking-[0.18em] uppercase font-bold">
              Built with AI
            </span>
          </div>

          <div className="flex items-end gap-3 flex-wrap">
            <h2 className=" text-white font-extrabold tracking-tight leading-none text-[clamp(1.75rem,5vw,3.25rem)]">
              AI Products
            </h2>
            <span className=" text-zinc-700 font-bold text-[clamp(1rem,2.5vw,2rem)] leading-none mb-0.5 hidden sm:block">
              [{" "}
              {aiProducts.length > 0
                ? String(aiProducts.length).padStart(2, "0")
                : "--"}{" "}
              ]
            </span>
          </div>

          <div className="ap-anim-line mt-4 h-px bg-cyan-400/40" />

          <p className="  text-zinc-600 text-sm leading-relaxed mt-4 max-w-md">
            Production-grade AI tools engineered for real-world impact.
          </p>
        </div>

        {/* ── Loading ── */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {[1, 2, 3, 4].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* ── Error ── */}
        {error && (
          <p className="  text-rose-400 text-sm border border-rose-900/40 bg-rose-950/20 rounded-lg px-4 py-3">
            {error}
          </p>
        )}

        {/* ── Grid — 1 col mobile, 2 col sm+ ── */}
        {!loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {aiProducts.map((item, index) => (
              <ProductCard key={item._id} item={item} index={index} />
            ))}
          </div>
        )}

        {/* ── View all ── */}
        {!loading && aiProducts.length > 0 && (
          <div className="mt-12 md:mt-16 flex justify-center">
            <Link
              to="/ai-products"
              className=" inline-flex items-center gap-2.5 text-zinc-500 hover:text-cyan-400 text-[11px] tracking-[0.14em] uppercase font-bold border border-zinc-800 hover:border-cyan-400/40 px-6 py-3.5 md:px-8 md:py-4 rounded-xl transition-all duration-300 hover:bg-cyan-400/5"
            >
              All AI Products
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
