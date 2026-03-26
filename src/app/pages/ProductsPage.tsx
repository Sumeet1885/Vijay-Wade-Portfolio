import { useState, useEffect, useRef, useCallback } from "react";

import { SEO } from "../../seo/SEO";
import { useAiProducts } from "../../hooks/useAiProducts";
import { Sparkles } from "lucide-react";
import {ProductCard} from "../components/ui/ProductCard.js"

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
  heroImage?: object;
}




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

export default function ProductsPage() {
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

        {loading && allProducts.length === 0 && (
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {[0, 1, 2, 3].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {allProducts.length > 0 && (
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {allProducts.map((item, i) => (
              <ProductCard key={item._id} item={item} index={i} />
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
