import { Link } from "react-router";
import { useEffect, useRef, useState } from "react";
import { usePopularAiProducts } from "../../hooks/useAiProducts";
import { urlFor } from "../../lib/sanityClient";
import { ArrowRight,Sparkles } from "lucide-react";

import {ProductCard} from "../components/ui/ProductCard"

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

export function ProductSnippets() {
  const { aiProducts, loading, error } = usePopularAiProducts();
  const { ref, visible } = useInView(0.2);

  return (
    <section id="ai-products" className="py-20 bg-zinc-900">
      <div className="container mx-auto px-4 lg:px-8">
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

        {loading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[1, 2, 3].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {error && (
          <p className="text-rose-400 text-sm border border-rose-900/40 bg-rose-950/20 rounded-lg px-4 py-3">
            {error}
          </p>
        )}
        {!loading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {aiProducts.map((item, index) => (
              <ProductCard key={item._id} item={item} index={index} />
            ))}
          </div>
        )}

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
