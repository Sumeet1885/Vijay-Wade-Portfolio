import { Link } from "react-router";
import { useEffect, useRef, useState } from "react";
import { usePopularAiProducts } from "../../hooks/useAiProducts";
import { urlFor } from "../../lib/sanityClient";
import { ArrowRight, Briefcase, Calendar, Sparkles } from "lucide-react";

// ─── Intersection observer ────────────────────────────────────────────────────
function useInView(threshold = 0.2) {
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

// ─── Product Card ─────────────────────────────────────────────────────────────
function ProductCard({ item, index }: { item: AiProduct; index: number }) {
  const { ref, visible } = useInView();

  const date = item.publishedAt
    ? new Date(item.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
      })
    : null;

  return (
    <article
      ref={ref}
      className="group bg-zinc-950 rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-zinc-800 hover:border-blue-600/50"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(50px)",
        transition: `opacity 0.6s ${index * 0.1}s ease, transform 0.6s ${index * 0.1}s ease`,
      }}
    >
      <Link to={`/ai-products/${item.slug}`} className="block">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          {item.heroImage ? (
            <img
              // @ts-ignore
              src={urlFor(item.heroImage)?.width(800).height(500).url()}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-zinc-800" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent" />

          {/* AI Badge */}
          <div className="absolute top-4 left-4">
            <div className="flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-xs font-bold rounded-full">
              <Sparkles className="w-3 h-3" />
              AI POWERED
            </div>
          </div>

          {/* Industry / Product Type Badge */}
          {item.productType && (
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1 bg-zinc-900/80 backdrop-blur text-zinc-200 text-xs font-semibold rounded-full">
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

          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
            {item.title}
          </h3>

          {item.productPurpose && (
            <p className="text-sm text-cyan-400 mb-3 font-semibold">
              {item.productPurpose}
            </p>
          )}

          {item.shortSummary && (
            <p className="text-zinc-300 leading-relaxed mb-4 line-clamp-3">
              {item.shortSummary}
            </p>
          )}

          {/* Technologies as quick stats */}
          {item.technologiesUsed && item.technologiesUsed.length > 0 && (
            <div className="grid grid-cols-2 gap-2 mb-4 p-3 bg-zinc-900/50 rounded-lg">
              {item.technologiesUsed.slice(0, 2).map((tech, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-sm font-bold text-blue-400">{tech}</div>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center text-blue-400 font-semibold group-hover:gap-2 transition-all">
            View Details
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Link>
    </article>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="bg-zinc-950 rounded-xl overflow-hidden border border-zinc-800 animate-pulse">
      <div className="h-48 bg-zinc-900" />
      <div className="p-6 flex flex-col gap-4">
        <div className="flex gap-4">
          <div className="h-4 w-24 bg-zinc-800 rounded-full" />
          <div className="h-4 w-16 bg-zinc-800 rounded-full" />
        </div>
        <div className="h-5 w-3/4 bg-zinc-800 rounded-full" />
        <div className="h-4 w-1/2 bg-zinc-800 rounded-full" />
        <div className="space-y-2">
          <div className="h-3 w-full bg-zinc-800 rounded-full" />
          <div className="h-3 w-5/6 bg-zinc-800 rounded-full" />
          <div className="h-3 w-4/6 bg-zinc-800 rounded-full" />
        </div>
        <div className="h-16 bg-zinc-900/50 rounded-lg" />
      </div>
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────
export function ProductSnippets() {
  const { aiProducts, loading, error } = usePopularAiProducts();
  const { ref, visible } = useInView(0.2);

  return (
    <section id="ai-products" className="py-20 bg-zinc-900">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className="text-center mb-16"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(50px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600/20 border border-blue-600/30 rounded-full mb-6">
            <Sparkles className="w-5 h-5 text-blue-400" />
            <span className="text-blue-400 font-semibold">
              AI Products Portfolio
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            AI Products I've Built
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6" />
          <p className="text-xl text-zinc-300 max-w-3xl mx-auto">
            Real-world AI solutions delivering measurable business impact across
            industries
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[1, 2, 3].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* Error */}
        {error && (
          <p className="text-rose-400 text-sm border border-rose-900/40 bg-rose-950/20 rounded-lg px-4 py-3">
            {error}
          </p>
        )}

        {/* Grid */}
        {!loading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {aiProducts.map((item, index) => (
              <ProductCard key={item._id} item={item} index={index} />
            ))}
          </div>
        )}

        {/* View All */}
        {!loading && aiProducts.length > 0 && (
          <div
            className="text-center"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(30px)",
              transition: "opacity 0.6s 0.4s ease, transform 0.6s 0.4s ease",
            }}
          >
            <Link
              to="/ai-products"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg transition-all font-semibold text-lg shadow-lg shadow-blue-600/30"
            >
              <Sparkles className="w-5 h-5" />
              Explore All AI Products
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
