import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router";
import { SEO } from "../../components/SEO";
import { useAiProducts } from "../../hooks/useAiPorducts";
import { urlFor } from "../../lib/sanityClient";

/* ─── Types ──────────────────────────────────────────────────────────────── */
interface AiProduct {
  _id: string;
  title: string;
  slug: string;
  publishedAt?: string;
  productType?: string;
  productName?: string;
  productPurpose?: string;
  shortSummary?: string;
  technologiesUsed?: string[];
  status?: string;
  heroImage?: unknown;
}

const fmtDate = (iso?: string) =>
  iso
    ? new Date(iso).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

/* ─── Scroll-reveal ───────────────────────────────────────────────────────── */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.06 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        transitionDelay: `${delay}ms`,
        opacity: on ? 1 : 0,
        transform: on ? "translateY(0)" : "translateY(22px)",
        transition:
          "opacity 0.65s cubic-bezier(.22,1,.36,1), transform 0.65s cubic-bezier(.22,1,.36,1)",
      }}
    >
      {children}
    </div>
  );
}

/* ─── Status pill ─────────────────────────────────────────────────────────── */
function StatusPill({ status }: { status?: string }) {
  if (!status) return null;
  const color =
    status === "Live"
      ? "bg-emerald-400"
      : status === "Beta"
        ? "bg-amber-400"
        : "bg-cyan-400";
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className={`w-1.5 h-1.5 rounded-full ${color} ${status === "Live" ? "animate-pulse" : ""}`}
      />
      <span className="text-[10px] tracking-[0.3em] uppercase text-zinc-500 font-semibold">
        {status}
      </span>
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   SQUARE PRODUCT CARD — image top (1:1), rich content below
   ═══════════════════════════════════════════════════════════════════════════ */
function ProductCard({
  item,
  index,
  delay,
}: {
  item: AiProduct;
  index: number;
  delay: number;
}) {
  const date = fmtDate(item.publishedAt);

  return (
    <Reveal delay={delay} className="w-full">
      <Link
        to={`/ai-products/${item.slug}`}
        className="group flex flex-col w-full h-full rounded-2xl overflow-hidden border border-white/[0.08] bg-[#080f17] hover:border-cyan-400/25 transition-all duration-500 hover:shadow-[0_8px_40px_-12px_rgba(6,182,212,0.2)] hover:-translate-y-1"
      >
        {/* ── Square image (1:1) ── */}
        <div
          className="relative w-full overflow-hidden"
          style={{ paddingBottom: "100%" }}
        >
          <div className="absolute inset-0">
            {item.heroImage ? (
              <>
                <img
                  src={urlFor(item.heroImage)?.width(600).height(600).url()}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080f17]/75 via-[#080f17]/10 to-transparent" />
              </>
            ) : (
              <div className="w-full h-full bg-[#0b1620] flex items-center justify-center relative">
                <div
                  className="absolute inset-0 opacity-[0.05]"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(34,211,238,1) 1px,transparent 1px),linear-gradient(90deg,rgba(34,211,238,1) 1px,transparent 1px)",
                    backgroundSize: "32px 32px",
                  }}
                />
                <svg
                  width="44"
                  height="44"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="rgba(34,211,238,0.18)"
                  strokeWidth={0.8}
                >
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </div>
            )}

            {/* cyan top accent line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400/80 via-cyan-400/40 to-transparent" />

            {/* scan line on hover */}
            <div className="absolute inset-x-0 h-[35%] bg-gradient-to-b from-transparent via-cyan-400/[0.04] to-transparent -translate-y-full group-hover:translate-y-[200%] transition-transform duration-[1300ms] ease-out pointer-events-none" />

            {/* productType — top left */}
            {item.productType && (
              <span className="absolute top-3 left-3 z-10 text-[9px] font-bold tracking-[0.12em] uppercase text-cyan-400 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded border border-cyan-400/20">
                {item.productType}
              </span>
            )}

            {/* date — top right */}
            {date && (
              <span className="absolute top-3 right-3 z-10 text-[9px] text-zinc-400 bg-black/50 backdrop-blur-md px-2 py-1 rounded border border-white/[0.07]">
                {date}
              </span>
            )}

            {/* title + productName overlaid at bottom of image */}
            <div className="absolute bottom-0 left-0 right-0 px-4 pb-4 pt-10 z-10">
              <h2 className="text-white font-extrabold leading-tight tracking-tight text-sm sm:text-base lg:text-[clamp(0.85rem,1.4vw,1.1rem)] line-clamp-2 group-hover:text-cyan-50 transition-colors duration-300">
                {item.title}
              </h2>
              {item.productName && item.productName !== item.title && (
                <p className="text-zinc-400 text-[10px] mt-0.5 tracking-wide line-clamp-1">
                  {item.productName}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* ── Content below image ── */}
        <div className="flex flex-col flex-1 px-4 pt-3.5 pb-4 gap-3 sm:px-5 sm:pb-5">
          {/* cyan accent rule */}
          <div className="h-px w-8 bg-cyan-400/35" />

          {/* status pill */}
          <StatusPill status={item.status} />

          {/* purpose block */}
          {item.productPurpose && (
            <div className="flex items-start gap-2.5 bg-white/[0.03] border border-white/[0.06] rounded-xl px-3 py-2.5">
              <div className="mt-0.5 shrink-0 w-5 h-5 flex items-center justify-center rounded-full bg-cyan-400/10 border border-cyan-400/20">
                <svg
                  width="9"
                  height="9"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                >
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </div>
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="text-[8px] font-bold tracking-[0.14em] uppercase text-cyan-400/70">
                  Purpose
                </span>
                <span className="text-zinc-300 text-[11px] leading-relaxed line-clamp-2">
                  {item.productPurpose}
                </span>
              </div>
            </div>
          )}

          {/* short summary */}
          {item.shortSummary && (
            <p className="text-[11px] text-zinc-500 leading-relaxed line-clamp-2 group-hover:text-zinc-400 transition-colors duration-300">
              {item.shortSummary.length > 120
                ? item.shortSummary.slice(0, 120) + "…"
                : item.shortSummary}
            </p>
          )}

          {/* tech stack */}
          {item.technologiesUsed && item.technologiesUsed.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <span className="text-[8px] font-bold tracking-[0.14em] uppercase text-zinc-700">
                Stack
              </span>
              <div className="flex flex-wrap gap-1">
                {item.technologiesUsed.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="text-[9px] font-medium px-1.5 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] text-zinc-500 hover:bg-cyan-400/10 hover:text-cyan-400 hover:border-cyan-400/25 transition-all duration-200"
                  >
                    {t}
                  </span>
                ))}
                {item.technologiesUsed.length > 4 && (
                  <span className="text-[9px] font-medium px-1.5 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.05] text-zinc-700">
                    +{item.technologiesUsed.length - 4}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* spacer */}
          <div className="flex-1" />

          {/* CTA row */}
          <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
            <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-zinc-600 group-hover:text-cyan-400 transition-colors duration-300">
              View Product
            </span>
            <div className="flex items-center gap-2">
              {item.technologiesUsed && item.technologiesUsed.length > 0 && (
                <span className="text-[9px] text-zinc-700 border border-white/[0.06] px-1.5 py-0.5 rounded hidden sm:block">
                  {item.technologiesUsed.length} tech
                </span>
              )}
              <span className="flex items-center justify-center w-6 h-6 rounded-full border border-white/[0.08] group-hover:border-cyan-400/35 transition-all duration-300">
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-zinc-600 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all duration-300"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

/* ─── Skeleton card ───────────────────────────────────────────────────────── */
function SkeletonCard() {
  return (
    <div className="w-full rounded-2xl overflow-hidden border border-white/[0.05] bg-[#080f17] animate-pulse">
      {/* square image placeholder */}
      <div
        className="w-full bg-white/[0.04]"
        style={{ paddingBottom: "100%" }}
      />
      <div className="px-4 pt-3.5 pb-4 flex flex-col gap-3 sm:px-5">
        <div className="h-px w-8 bg-white/[0.05]" />
        <div className="h-2.5 w-12 rounded bg-white/[0.04]" />
        {/* purpose block */}
        <div className="h-14 rounded-xl bg-white/[0.03] border border-white/[0.05]" />
        {/* summary lines */}
        <div className="flex flex-col gap-1.5">
          <div className="h-2.5 w-full rounded bg-white/[0.04]" />
          <div className="h-2.5 w-4/5 rounded bg-white/[0.03]" />
        </div>
        {/* stack */}
        <div className="flex gap-1.5 flex-wrap">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-5 w-12 rounded-md bg-white/[0.04]" />
          ))}
        </div>
        <div className="h-px w-full bg-white/[0.05] mt-1" />
        <div className="flex justify-between items-center">
          <div className="h-2.5 w-16 rounded bg-white/[0.04]" />
          <div className="h-6 w-6 rounded-full bg-white/[0.04]" />
        </div>
      </div>
    </div>
  );
}

/* ─── Infinite scroll sentinel ────────────────────────────────────────────── */
function InfiniteSentinel({ onVisible }: { onVisible: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) onVisible();
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [onVisible]);
  return <div ref={ref} />;
}

/* ═══════════════════════════════════════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════════════════════════════════════ */
export function ProductsPage() {
  const [page, setPage] = useState(1);
  const [allProducts, setAllProducts] = useState<AiProduct[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [fetching, setFetching] = useState(false);

  const { aiProducts, loading, error } = useAiProducts(page, 6);

  useEffect(() => {
    if (!aiProducts || aiProducts.length === 0) {
      if (!loading) setHasMore(false);
      setFetching(false);
      return;
    }
    setAllProducts((prev) => {
      const ids = new Set(prev.map((p) => p._id));
      return [...prev, ...aiProducts.filter((p: AiProduct) => !ids.has(p._id))];
    });
    if (aiProducts.length < 6) setHasMore(false);
    setFetching(false);
  }, [aiProducts, loading]);

  const loadNext = useCallback(() => {
    if (fetching || !hasMore || loading) return;
    setFetching(true);
    setPage((p) => p + 1);
  }, [fetching, hasMore, loading]);

  return (
    <div className="min-h-screen bg-[#05090f] pt-20 sm:pt-24 pb-32 relative">
      <SEO
        title="AI Products"
        description="Portfolio AI products"
        url={`${window.location.origin}/ai-products`}
      />

      {/* single soft top glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 55% 30% at 50% 0%, rgba(6,182,212,0.055) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* ── HEADER ── */}
        <header className="pb-10 sm:pb-14">
          <div
            className="flex items-center gap-2.5 mb-6"
            style={{ animation: "si 0.6s cubic-bezier(.22,1,.36,1) both" }}
          >
            <span className="w-4 h-px bg-cyan-400/50" />
            <span className="text-[9px] font-bold tracking-[0.5em] uppercase text-cyan-400/50">
              AI Products
            </span>
          </div>

          <h1
            className="text-4xl sm:text-5xl font-black tracking-tight text-white leading-tight mb-4"
            style={{
              animation: "si 0.65s 0.07s cubic-bezier(.22,1,.36,1) both",
            }}
          >
            Products
          </h1>

          <div
            className="flex items-end justify-between gap-4 flex-wrap"
            style={{
              animation: "si 0.65s 0.14s cubic-bezier(.22,1,.36,1) both",
            }}
          >
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed max-w-xs">
              AI-powered tools and experiments, built for production.
            </p>
            {allProducts.length > 0 && (
              <span className="text-[9px] font-bold text-zinc-700 tracking-[0.45em] uppercase tabular-nums">
                {String(allProducts.length).padStart(2, "0")} total
              </span>
            )}
          </div>

          <div
            className="mt-7 h-px bg-white/[0.07]"
            style={{
              animation: "ex 0.8s 0.25s cubic-bezier(.22,1,.36,1) both",
            }}
          />
        </header>

        {error && (
          <p className="text-red-400/70 text-sm py-3 px-4 rounded-xl border border-red-900/25 bg-red-950/10 mb-8">
            {error}
          </p>
        )}

        {/* skeleton */}
        {loading && allProducts.length === 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* ── 1→2→3 COLUMN SQUARE GRID ── */}
        {allProducts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
            {allProducts.map((item, i) => (
              <ProductCard
                key={item._id}
                item={item}
                index={i}
                delay={(i % 2) * 75}
              />
            ))}
          </div>
        )}

        {hasMore && !loading && <InfiniteSentinel onVisible={loadNext} />}

        {(fetching || (loading && allProducts.length > 0)) && (
          <div className="flex justify-center pt-10">
            <span className="w-4 h-4 rounded-full border border-cyan-400/25 border-t-cyan-400 animate-spin" />
          </div>
        )}

        {!hasMore && allProducts.length > 0 && (
          <div className="flex items-center gap-4 mt-12">
            <div className="h-px flex-1 bg-white/[0.06]" />
            <span className="text-[9px] font-bold tracking-[0.6em] uppercase text-zinc-800">
              end
            </span>
            <div className="h-px flex-1 bg-white/[0.06]" />
          </div>
        )}
      </div>

      <style>{`
        @keyframes si { from { opacity:0; transform:translateY(14px) } to { opacity:1; transform:none } }
        @keyframes ex { from { transform:scaleX(0); transform-origin:left } to { transform:scaleX(1) } }
      `}</style>
    </div>
  );
}
