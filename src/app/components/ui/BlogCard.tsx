import {useEffect,useRef,useState} from "react"
import {urlFor} from "../../../lib/sanityClient"
import type { PortableTextBlock } from "../../../types/blog";
import { Link } from "react-router";
import { ArrowRight, Clock, Calendar } from "lucide-react";


type Blog = {
  _id: string;
  title: string;
  slug: string;
  publishedAt?: string;
  excerpt?: string;
  shortSummary?: string;
  blogSubject?: string;
  tags?: string[];
  mainImage?: object;
  body?: PortableTextBlock[];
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

const formatDate = (publishedAt?: string) => {
  if (!publishedAt) return null;
  return new Date(publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const getPlainText = (blocks?: PortableTextBlock[]) => {
  if (!blocks?.length) return "";
  return blocks
    .flatMap((b) => b.children ?? [])
    .map((c) => c.text)
    .join(" ")
    .trim();
};

const getReadTime = (excerpt?: string, blocks?: PortableTextBlock[]) => {
  const source = excerpt?.trim() || getPlainText(blocks);
  if (!source) return "1 min read";
  const words = source.split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
};




export function BlogCard({ item, index }: { item: Blog; index: number }) {
  const { ref, visible } = useInView();
  const date = formatDate(item.publishedAt);
  const readTime = getReadTime(item.excerpt, item.body);
  const preview = item.excerpt?.trim() || getPlainText(item.body) || "";

  return (
    <article
      ref={ref}
      className="group flex flex-col h-full bg-zinc-900 rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-zinc-700 hover:border-blue-600/50"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(50px)",
        transition: `opacity 0.6s ${index * 0.1}s ease, transform 0.6s ${index * 0.1}s ease`,
      }}
    >
      <Link to={`/blog/${item.slug}`} className="flex flex-col flex-1 h-full">

        {/* ── IMAGE ─────────────────────────────────────────────────────────
            Fixed 1200×800 px → aspect ratio 3:2.
            object-cover fills edge-to-edge with no stretch or letterbox.
            shrink-0 prevents flex from squishing the image height.
        ──────────────────────────────────────────────────────────────── */}
        <div
          className="relative w-full shrink-0 overflow-hidden"
          style={{ aspectRatio: "1200/800" }}
        >
          {item.mainImage ? (
            <img
              src={urlFor(item.mainImage)?.url()}
              alt={item.title}
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <div className="absolute inset-0 bg-zinc-800" />
          )}

          {/* Bottom fade so text panel blends in */}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/30 to-transparent pointer-events-none" />

          {/* Subject badge */}
          {item.blogSubject && (
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
                {item.blogSubject}
              </span>
            </div>
          )}
        </div>

        {/* ── TEXT PANEL ────────────────────────────────────────────────── */}
        <div className="p-5 flex flex-col flex-1">

          {/* Date + Read Time */}
          <div className="flex items-center gap-4 text-xs text-zinc-400 mb-3">
            {date && (
              <div className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>{date}</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{readTime}</span>
            </div>
          </div>

          {/* Title — max 2 lines → "..." */}
          <h3 className="text-base font-bold text-white mb-2 line-clamp-2 leading-snug group-hover:text-blue-400 transition-colors">
            {item.title}
          </h3>

          {/* Excerpt — max 3 lines → "..." */}
          <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3 mb-4">
            {preview}
          </p>

          {/* Read More — pinned to bottom */}
          <div className="flex items-center text-blue-400 text-sm font-semibold mt-auto pt-4 border-t border-zinc-800 group-hover:gap-2 transition-all">
            Read More
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

      </Link>
    </article>
  );
}