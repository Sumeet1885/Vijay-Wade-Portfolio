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
 
        {/* ── TOP: Badges + Meta + Title + Blue subtitle ── */}
        <div className="px-5 pt-5 pb-4 space-y-3">
 
          {/* Badge row */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-xs font-bold rounded-full">
              <Sparkles className="w-3 h-3" />
              AI POWERED
            </div>
            {item.productType && (
              <span className="px-3 py-1 bg-zinc-900 border border-zinc-700 text-zinc-300 text-xs font-semibold rounded-full">
                {item.productType}
              </span>
            )}
          </div>
 
          {/* Meta row */}
          {(item.productName || date) && (
            <div className="flex items-center gap-4 text-sm text-zinc-400">
              {item.productName && (
                <div className="flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.productName}</span>
                </div>
              )}
              {date && (
                <div className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  <span>{date}</span>
                </div>
              )}
            </div>
          )}
 
          {/* Title */}
          <h3 className="text-xl font-bold text-white leading-snug group-hover:text-blue-400 transition-colors">
            {item.title}
          </h3>
 
          {/* Blue subtitle */}
          {item.productPurpose && (
            <p className="text-sm text-cyan-400 font-semibold leading-snug">
              {item.productPurpose}
            </p>
          )}
        </div>
 
        {/* ── MIDDLE: Image — flush left/right, 16:9, no gaps ── */}
        <div className="w-full aspect-video bg-zinc-800 overflow-hidden">
          {item.heroImage ? (
            <img
              src={urlFor(item.heroImage)?.url()}
              alt={item.title}
              width={1600}
              height={900}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-zinc-800" />
          )}
        </div>
 
        {/* ── BOTTOM: Summary + Tech chips + CTA ── */}
        <div className="px-5 pt-4 pb-5 space-y-4">
 
          {item.shortSummary && (
            <p className="text-zinc-300 text-sm leading-relaxed line-clamp-3">
              {item.shortSummary}
            </p>
          )}
 
          {item.technologiesUsed && item.technologiesUsed.length > 0 && (
            <div className="grid grid-cols-2 gap-2 p-3 bg-zinc-900/50 rounded-lg">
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