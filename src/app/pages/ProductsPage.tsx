import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router";
import { SEO } from "../../components/SEO";
import { useAiProducts } from "../../hooks/useAiPorducts";
import { urlFor } from "../../lib/sanityClient";
import { ArrowRight, Briefcase, Calendar, Sparkles } from "lucide-react";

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
        transform: on ? "translateY(0)" : "translateY(50px)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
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
   PRODUCT CARD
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
      <article className="group bg-zinc-950 rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-zinc-800 hover:border-blue-600/50">
        <Link to={`/ai-products/${item.slug}`} className="block">
          {/* Image */}
          <div className="relative h-56 overflow-hidden">
            {item.heroImage ? (
              <img
                src={urlFor(item.heroImage)?.width(600).height(600).url()}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            ) : (
              <div className="w-full h-full bg-zinc-900 flex items-center justify-center">
                <div
                  className="absolute inset-0 opacity-[0.05]"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(34,211,238,1) 1px,transparent 1px),linear-gradient(90deg,rgba(34,211,238,1) 1px,transparent 1px)",
                    backgroundSize: "32px 32px",
                  }}
                />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />

            {/* AI Badge */}
            <div className="absolute top-4 left-4">
              <div className="flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-sm font-bold rounded-full">
                <Sparkles className="w-4 h-4" />
                AI POWERED
              </div>
            </div>

            {/* Industry / productType Badge */}
            {item.productType && (
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 bg-zinc-900/80 backdrop-blur text-zinc-200 text-sm font-semibold rounded-full">
                  {item.productType}
                </span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="flex items-center gap-4 text-sm text-zinc-400 mb-3">
              {item.productName && (
                <div className="flex items-center gap-1">
                  <Briefcase className="w-4 h-4" />
                  <span>{item.productName}</span>
                </div>
              )}
              {date && (
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{date}</span>
                </div>
              )}
            </div>

            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
              {item.title}
            </h3>

            {item.productPurpose && (
              <p className="text-base text-cyan-400 mb-3 font-semibold">
                {item.productPurpose}
              </p>
            )}

            {item.shortSummary && (
              <p className="text-zinc-300 leading-relaxed mb-4">
                {item.shortSummary}
              </p>
            )}

            <StatusPill status={item.status} />

            {/* Technology Tags */}
            {item.technologiesUsed && item.technologiesUsed.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4 mt-4">
                {item.technologiesUsed.slice(0, 4).map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-blue-600/10 border border-blue-600/30 text-blue-400 text-xs rounded"
                  >
                    {tech}
                  </span>
                ))}
                {item.technologiesUsed.length > 4 && (
                  <span className="px-2 py-1 text-zinc-400 text-xs">
                    +{item.technologiesUsed.length - 4} more
                  </span>
                )}
              </div>
            )}

            <div className="flex items-center text-blue-400 font-semibold group-hover:gap-2 transition-all mt-2">
              View Full Case Study
              <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>
      </article>
    </Reveal>
  );
}

/* ─── Skeleton card ───────────────────────────────────────────────────────── */
function SkeletonCard() {
  return (
    <div className="w-full rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 animate-pulse">
      <div className="h-56 bg-zinc-900" />
      <div className="p-6 flex flex-col gap-4">
        <div className="flex gap-4">
          <div className="h-4 w-24 bg-zinc-800 rounded-full" />
          <div className="h-4 w-16 bg-zinc-800 rounded-full" />
        </div>
        <div className="h-6 w-3/4 bg-zinc-800 rounded-full" />
        <div className="h-4 w-1/2 bg-zinc-800 rounded-full" />
        <div className="space-y-2">
          <div className="h-3 w-full bg-zinc-800 rounded-full" />
          <div className="h-3 w-5/6 bg-zinc-800 rounded-full" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-6 w-16 bg-zinc-800 rounded" />
          ))}
        </div>
        <div className="h-4 w-32 bg-zinc-800 rounded-full" />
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
    <div className="min-h-screen bg-zinc-900 pt-24 pb-20">
      <SEO
        title="AI Products"
        description="Portfolio AI products"
        url={`${window.location.origin}/ai-products`}
      />

      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600/20 border border-blue-600/30 rounded-full mb-6">
            <Sparkles className="w-5 h-5 text-blue-400" />
            <span className="text-blue-400 font-semibold">
              AI Innovation Portfolio
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            AI Products & Solutions
          </h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6" />
          <p className="text-xl text-zinc-300 max-w-3xl mx-auto">
            AI-powered tools and experiments, built for production.
          </p>
        </div>

        {error && (
          <p className="text-rose-400 text-sm border border-rose-900/40 bg-rose-950/20 rounded-lg px-4 py-3 mb-8">
            {error}
          </p>
        )}

        {/* Skeleton */}
        {loading && allProducts.length === 0 && (
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {[0, 1, 2, 3].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* Products Grid */}
        {allProducts.length > 0 && (
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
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
            <div className="w-8 h-8 border-2 border-zinc-700 border-t-blue-600 rounded-full animate-spin" />
          </div>
        )}

        {!hasMore && allProducts.length > 0 && (
          <div className="flex items-center gap-4 mt-12 max-w-6xl mx-auto">
            <div className="h-px flex-1 bg-zinc-800" />
            <span className="text-xs font-bold tracking-widest uppercase text-zinc-600">
              you're all caught up
            </span>
            <div className="h-px flex-1 bg-zinc-800" />
          </div>
        )}
      </div>
    </div>
  );
}
