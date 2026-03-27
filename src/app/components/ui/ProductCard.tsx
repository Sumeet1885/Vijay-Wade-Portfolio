import {useEffect,useState,useRef} from "react"
import {urlFor} from  "../../../lib/sanityClient"
import { ArrowRight, Briefcase, Calendar, Sparkles } from "lucide-react";
import {Link} from "react-router"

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
    status?: string;
  heroImage?: object;
};


export function ProductCard({ item, index }: { item: AiProduct; index: number }) {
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

        {/* ── IMAGE ─────────────────────────────────────────────────────
            Fixed 1600×900 px → 16:9 ratio.
            height is locked — no text, no overlays, no gradients.
            object-cover fills edge-to-edge, no stretch, no letterbox.
        ──────────────────────────────────────────────────────────────── */}
        <div
          className="w-full shrink-0 overflow-hidden"
          style={{ aspectRatio: "1600/900" }}
        >
          {item.heroImage ? (
            <img
              src={urlFor(item.heroImage)?.url()}
              alt={item.title}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-zinc-800" />
          )}
        </div>

        {/* ── TEXT PANEL ─────────────────────────────────────────────── */}
        <div className="px-5 pt-4 pb-5 space-y-2">

          {/* Badges */}
          <div className="flex items-center gap-2 flex-wrap">
            {item.productType && (
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-widest">
                {item.productType}
              </span>
            )}
          </div>

          {/* Product Name + Date */}
          {(item.productName || date) && (
            <div className="flex items-center gap-4 text-xs text-zinc-400">
              {item.productName && (
                <div className="flex items-center gap-1 min-w-0">
                  <Briefcase className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{item.productName}</span>
                </div>
              )}
              {date && (
                <div className="flex items-center gap-1 flex-shrink-0">
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  <span>{date}</span>
                </div>
              )}
            </div>
          )}

          {/* Title — max 2 lines → "..." */}
          <h3 className="text-lg font-bold text-white leading-snug line-clamp-2 group-hover:text-blue-400 transition-colors">
            {item.title}
          </h3>

          {/* Blue subtitle — max 2 lines → "..." */}
          {item.productPurpose && (
            <p className="text-sm text-cyan-400 font-semibold leading-snug line-clamp-2">
              {item.productPurpose}
            </p>
          )}

        </div>
      </Link>
    </article>
  );
}