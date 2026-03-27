import { urlFor } from "../../../lib/sanityClient";
import {
  TrendingUp,
  Users,
  Clock,
  CheckCircle,
  Building2,
  ArrowRight,
} from "lucide-react";
import {useEffect,useState,useRef} from "react"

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

export function CaseStudyCard({ item, index }: { item: CaseStudy; index: number }) {
  const { ref, visible } = useInView();

  const date = item.publishedAt
    ? new Date(item.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
      })
    : null;

  // ── Shared text panel used by both mobile & desktop ──────────────────────
  const TextPanel = ({ compact = false }: { compact?: boolean }) => (
    <div className={`flex flex-col justify-between h-full ${compact ? "p-5" : "p-8"}`}>

      {/* TOP: Badge + Title + Blue subtitle */}
      <div className="space-y-3">

        {/* Badge — top right */}
        {item.projectType && (
          <div className="flex justify-end">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-blue-400/20">
              <Building2 className="w-3 h-3 text-blue-400" />
              <span className="text-[11px] font-semibold text-blue-400 tracking-widest uppercase">
                {item.projectType}
              </span>
            </div>
          </div>
        )}

        {/* Title */}
        <h3
          className={`font-bold text-white leading-tight line-clamp-2 ${
            compact ? "text-2xl" : "text-2xl lg:text-3xl"
          }`}
        >
          {item.title}
        </h3>

        {/* Blue accent line under title */}
        <div className="w-10 h-[2px] bg-blue-500 rounded-full" />

        {/* Blue subtitle / shortSummary purpose line */}
        {item.shortSummary && (
          <p
            className={`text-blue-400 font-medium leading-snug line-clamp-2 ${
              compact ? "text-xs" : "text-sm"
            }`}
          >
            {item.shortSummary}
          </p>
        )}
      </div>

      {/* DIVIDER */}
      <div className="my-4 border-t border-zinc-800" />

      {/* BOTTOM: Client + Date */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        {item.clientName && (
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-widest">
              Client
            </span>
            <span
              className={`text-zinc-300 font-medium truncate ${
                compact ? "text-xs" : "text-sm"
              }`}
            >
              {item.clientName}
            </span>
          </div>
        )}
        {date && (
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-widest">
              Date
            </span>
            <span
              className={`text-zinc-300 font-medium ${compact ? "text-xs" : "text-sm"}`}
            >
              {date}
            </span>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div
      ref={ref}
      className="bg-zinc-950 rounded-2xl overflow-hidden shadow-2xl my-10"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(50px)",
        transition: `opacity 0.8s ${index * 0.2}s ease, transform 0.8s ${index * 0.2}s ease`,
      }}
    >
      {/* ══════════════════════════════════════════
          MOBILE  (< lg) — image top, text below
      ══════════════════════════════════════════ */}
      <div className="lg:hidden">
        <div className="w-full" style={{ aspectRatio: "800/450" }}>
          {item.heroImage ? (
            <img
              src={urlFor(item.heroImage)?.url()}
              alt={item.title}
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-zinc-800" />
          )}
        </div>
        <TextPanel compact />
      </div>

      {/* ══════════════════════════════════════════
          DESKTOP  (>= lg) — image left, text right
      ══════════════════════════════════════════ */}
      <div className="hidden lg:flex lg:flex-row">

        {/* LEFT — image */}
        <div className="w-[55%] flex-shrink-0" style={{ aspectRatio: "800/450" }}>
          {item.heroImage ? (
            <img
              src={urlFor(item.heroImage)?.url()}
              alt={item.title}
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-zinc-800" />
          )}
        </div>

        {/* RIGHT — text */}
        <div className="flex-1">
          <TextPanel />
        </div>
      </div>
    </div>
  );
}