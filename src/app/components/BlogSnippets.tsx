import { Link } from "react-router";
import { useEffect, useRef, useState } from "react";
import { usePopularBlogs } from "../../hooks/useBlogs";
import { urlFor } from "../../lib/sanityClient";
import type { PortableTextBlock } from "../../types/blog";

// ─── Helpers ──────────────────────────────────────────────────────────────────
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

// ─── Font + keyframe injection ────────────────────────────────────────────────

const injectCSS = `
  . { font-family: 'Syne', sans-serif; }
  .   { font-family: 'DM Sans', sans-serif; }

  @keyframes bl-lineDraw {
    from { width: 0; }
    to   { width: 2.5rem; }
  }
  @keyframes bl-dotBlink {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.2; }
  }

  .bl-anim-dot  { animation: bl-dotBlink 2.2s ease-in-out infinite; }
  .bl-anim-line { animation: bl-lineDraw 0.7s 0.25s ease both; }

  /* Regular card */
  .bl-card {
    transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
    border: 1px solid rgba(39,39,42,0.9);
  }
  @media (min-width: 640px) {
    .bl-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 20px 56px rgba(0,0,0,0.55), 0 0 0 1px rgba(34,211,238,0.1);
      border-color: rgba(34,211,238,0.18);
    }
  }

  /* Featured card */
  .bl-featured-card {
    border: 1px solid rgba(34,211,238,0.15);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
  @media (min-width: 640px) {
    .bl-featured-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(34,211,238,0.18);
    }
  }

  /* Image zoom */
  .bl-img-wrap { overflow: hidden; }
  .bl-img-wrap img {
    transition: transform 0.75s cubic-bezier(0.4,0,0.2,1);
    transform: scale(1.03);
  }
  @media (min-width: 640px) {
    .bl-card:hover .bl-img-wrap img,
    .bl-featured-card:hover .bl-img-wrap img {
      transform: scale(1.07) !important;
    }
  }

  /* Tag pill hover */
  .bl-tag {
    transition: background 0.2s, color 0.2s, border-color 0.2s;
    cursor: default;
  }
  .bl-tag:hover {
    background: rgba(34,211,238,0.1);
    color: #22d3ee;
    border-color: rgba(34,211,238,0.3);
  }

  /* Subject badge — slightly different from tags */
  .bl-subject-badge {
    transition: background 0.2s, color 0.2s;
  }
  .bl-subject-badge:hover {
    background: rgba(34,211,238,0.15);
    color: #22d3ee;
  }
`;

if (!document.head.querySelector("#bl-styles")) {
  const tag = document.createElement("style");
  tag.id = "bl-styles";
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

// ─── Tags row ─────────────────────────────────────────────────────────────────
function TagsRow({ tags, max = 4 }: { tags: string[]; max?: number }) {
  const visible = tags.slice(0, max);
  const overflow = tags.length - max;
  return (
    <div className="flex flex-wrap gap-1.5">
      {visible.map((tag, i) => (
        <span
          key={i}
          className="bl-tag  text-[10px] text-zinc-500 border border-zinc-800 bg-zinc-900/60 px-2 py-0.5 rounded tracking-wide"
        >
          #{tag}
        </span>
      ))}
      {overflow > 0 && (
        <span className=" text-[10px] text-zinc-700 px-1 py-0.5">
          +{overflow}
        </span>
      )}
    </div>
  );
}

// ─── Subject pill (prominent) ─────────────────────────────────────────────────
function SubjectPill({ label }: { label: string }) {
  return (
    <span className="bl-subject-badge  inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.1em] uppercase text-cyan-400 bg-cyan-400/8 border border-cyan-400/25 px-3 py-1.5 rounded-lg">
      <svg
        width="9"
        height="9"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
      </svg>
      {label}
    </span>
  );
}

// ─── Meta row ─────────────────────────────────────────────────────────────────
function MetaRow({
  date,
  readTime,
}: {
  date: string | null;
  readTime: string;
}) {
  return (
    <div className="flex items-center gap-3 flex-wrap">
      {date && (
        <span className=" text-[11px] text-zinc-500 flex items-center gap-1.5">
          <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          {date}
        </span>
      )}
      {date && (
        <span className="w-[3px] h-[3px] rounded-full bg-zinc-700 inline-block" />
      )}
      <span className=" text-[11px] text-zinc-500 flex items-center gap-1.5">
        <svg
          width="10"
          height="10"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        {readTime}
      </span>
    </div>
  );
}

// ─── Notebook placeholder ──────────────────────────────────────────────────────
function NotebookPlaceholder() {
  return (
    <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center">
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg, transparent, transparent 31px,
            rgba(34,211,238,0.8) 31px, rgba(34,211,238,0.8) 32px
          )`,
        }}
      />
      <svg
        width="38"
        height="38"
        viewBox="0 0 24 24"
        fill="none"
        stroke="rgba(34,211,238,0.18)"
        strokeWidth="1"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    </div>
  );
}

// ─── FEATURED card ────────────────────────────────────────────────────────────
function FeaturedBlogCard({ item, index }: { item: Blog; index: number }) {
  const { ref, visible } = useInView();
  const date = formatDate(item.publishedAt);
  const readTime = getReadTime(item.excerpt, item.body);
  const preview = item.excerpt?.trim() || getPlainText(item.body) || "";

  return (
    <div
      ref={ref}
      className="bl-featured-card w-full overflow-hidden rounded-2xl bg-zinc-950 flex flex-col md:flex-row"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.65s ${index * 0.1}s ease, transform 0.65s ${index * 0.1}s ease`,
      }}
    >
      {/* Image */}
      <div
        className="bl-img-wrap relative w-full md:w-[45%] md:shrink-0"
        style={{ minHeight: "clamp(220px, 30vw, 360px)" }}
      >
        {item.mainImage ? (
          <img
            // @ts-ignore
            src={urlFor(item.mainImage)?.width(900).height(600).url()}
            alt={item.title}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <NotebookPlaceholder />
        )}

        <div className="absolute inset-0 pointer-events-none hidden md:block bg-gradient-to-r from-transparent to-zinc-950/35" />
        <div className="absolute inset-0 pointer-events-none md:hidden bg-gradient-to-b from-transparent to-zinc-950/50" />
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-cyan-400/55 z-10" />

        {/* Featured badge */}
        <span className="absolute top-4 left-4 z-10  text-[9px] font-bold tracking-[0.14em] uppercase bg-cyan-400/12 text-cyan-400 border border-cyan-400/35 px-2.5 py-1 rounded backdrop-blur-sm">
          ✦ Featured
        </span>

        {/* Read time on image */}
        <span className="absolute bottom-4 right-4 z-10  text-[10px] text-zinc-300 bg-zinc-950/80 backdrop-blur-sm px-2.5 py-1 rounded border border-zinc-800/60">
          {readTime}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 px-5 py-6 sm:px-7 sm:py-7 gap-4">
        <MetaRow date={date} readTime={readTime} />

        {/* Subject — prominent */}
        {item.blogSubject && <SubjectPill label={item.blogSubject} />}

        {/* Title */}
        <h3 className=" text-white font-extrabold leading-tight tracking-tight text-[clamp(1.2rem,2.5vw,1.65rem)]">
          {item.title}
        </h3>

        <div className="h-px w-10 bg-cyan-400/40" />

        {/* Short summary — bright, prominent */}
        {item.shortSummary && (
          <p className=" text-zinc-200 text-[14px] leading-relaxed border-l-2 border-cyan-400/40 pl-3.5">
            {item.shortSummary}
          </p>
        )}

        {/* Excerpt */}
        {preview && (
          <p className=" text-zinc-400 text-[13px] leading-relaxed">
            {preview.length > 220 ? preview.slice(0, 220) + "…" : preview}
          </p>
        )}

        {/* Tags */}
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-col gap-1.5">
            <span className=" text-[9px] font-bold tracking-[0.14em] uppercase text-zinc-600">
              Tags
            </span>
            <TagsRow tags={item.tags} max={5} />
          </div>
        )}

        {/* CTA */}
        <div className="mt-auto pt-3 border-t border-zinc-800/60 flex items-center justify-between">
          <Link
            to={`/blog/${item.slug}`}
            className=" inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 text-[11px] font-bold tracking-[0.14em] uppercase transition-colors duration-300"
          >
            Read Article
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
          {item.blogSubject && (
            <span className=" text-[10px] text-zinc-600 border border-zinc-800 px-2 py-0.5 rounded">
              {item.blogSubject}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── REGULAR card ─────────────────────────────────────────────────────────────
function BlogCard({ item, index }: { item: Blog; index: number }) {
  const { ref, visible } = useInView();
  const date = formatDate(item.publishedAt);
  const readTime = getReadTime(item.excerpt, item.body);
  const preview = item.excerpt?.trim() || getPlainText(item.body) || "";

  return (
    <div
      ref={ref}
      className="bl-card  bg-zinc-950 rounded-2xl overflow-hidden flex flex-col"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.6s ${index * 0.09}s ease, transform 0.6s ${index * 0.09}s ease`,
      }}
    >
      {/* Image */}
      <div
        className="bl-img-wrap relative w-full shrink-0 bg-zinc-900"
        style={{ height: "clamp(180px, 24vw, 230px)" }}
      >
        {item.mainImage ? (
          <img
            // @ts-ignore
            src={urlFor(item.mainImage)?.width(700).height(440).url()}
            alt={item.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <NotebookPlaceholder />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-cyan-400/35 z-10" />

        {/* Subject badge on image — always visible */}
        {item.blogSubject && (
          <span className="absolute top-3 left-3 z-10  text-[9px] font-bold tracking-[0.1em] uppercase bg-zinc-950/85 backdrop-blur-sm text-cyan-400 border border-cyan-400/30 px-2.5 py-1 rounded">
            {item.blogSubject}
          </span>
        )}

        {/* Read time */}
        <span className="absolute top-3 right-3 z-10  text-[10px] text-zinc-300 bg-zinc-950/80 backdrop-blur-sm px-2 py-1 rounded border border-zinc-800/50">
          {readTime}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 px-5 pt-4 pb-5 gap-3">
        <MetaRow date={date} readTime={readTime} />

        {/* Title — bright white */}
        <h3 className=" text-white font-extrabold leading-tight tracking-tight text-[clamp(1rem,1.8vw,1.2rem)]">
          {item.title}
        </h3>

        <div className="h-px w-8 bg-cyan-400/35" />

        {/* Short summary — bright, readable */}
        {item.shortSummary && (
          <p className=" text-zinc-200 text-[13px] leading-relaxed border-l-2 border-cyan-400/30 pl-3">
            {item.shortSummary.length > 120
              ? item.shortSummary.slice(0, 120) + "…"
              : item.shortSummary}
          </p>
        )}

        {/* Excerpt */}
        {preview && (
          <p className=" text-zinc-400 text-[12.5px] leading-relaxed">
            {preview.length > 140 ? preview.slice(0, 140) + "…" : preview}
          </p>
        )}

        {/* Tags */}
        {item.tags && item.tags.length > 0 && (
          <TagsRow tags={item.tags} max={3} />
        )}

        <div className="flex-1" />

        {/* CTA */}
        <div className="pt-3 border-t border-zinc-800/60 flex items-center justify-between">
          <Link
            to={`/blog/${item.slug}`}
            className=" inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 text-[11px] font-bold tracking-[0.12em] uppercase transition-colors duration-300"
          >
            Read Article
            <svg
              width="11"
              height="11"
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
          {date && <span className=" text-[10px] text-zinc-600">{date}</span>}
        </div>
      </div>
    </div>
  );
}

// ─── Skeletons ────────────────────────────────────────────────────────────────
function SkeletonFeatured() {
  return (
    <div className="w-full rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800/40 animate-pulse flex flex-col md:flex-row">
      <div
        className="w-full md:w-[45%] bg-zinc-900"
        style={{ minHeight: "clamp(220px, 30vw, 360px)" }}
      />
      <div className="flex-1 p-6 md:p-7 flex flex-col gap-4 justify-center">
        <div className="h-2 w-20 bg-zinc-800 rounded-full" />
        <div className="h-6 w-2/3 bg-zinc-800 rounded-full" />
        <div className="h-px w-10 bg-zinc-800" />
        <div className="space-y-2">
          <div className="h-3 w-full bg-zinc-800 rounded-full" />
          <div className="h-3 w-5/6 bg-zinc-800 rounded-full" />
        </div>
        <div className="space-y-2">
          <div className="h-2.5 w-full bg-zinc-800 rounded-full" />
          <div className="h-2.5 w-4/6 bg-zinc-800 rounded-full" />
        </div>
        <div className="flex gap-1.5">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-5 w-14 bg-zinc-800/60 rounded" />
          ))}
        </div>
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-800/40 animate-pulse">
      <div
        className="bg-zinc-900"
        style={{ height: "clamp(180px, 24vw, 230px)" }}
      />
      <div className="p-5 flex flex-col gap-3">
        <div className="h-2 w-28 bg-zinc-800 rounded-full" />
        <div className="h-4 w-3/4 bg-zinc-800 rounded-full" />
        <div className="h-px w-8 bg-zinc-800" />
        <div className="space-y-2">
          <div className="h-2.5 w-full bg-zinc-800 rounded-full" />
          <div className="h-2.5 w-4/5 bg-zinc-800 rounded-full" />
        </div>
        <div className="flex gap-1.5">
          {[1, 2].map((i) => (
            <div key={i} className="h-5 w-12 bg-zinc-800/60 rounded" />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────
export function BlogSnippets() {
  const { blogs, loading, error } = usePopularBlogs();
  const { ref, visible } = useInView(0.04);

  const [featured, ...rest] = blogs;

  return (
    <section id="blog-snippets" className=" bg-zinc-950 py-16 md:py-28">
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
            <span className="bl-anim-dot w-1.5 h-1.5 rounded-full bg-cyan-400 block" />
            <span className=" text-[10px] text-cyan-400 tracking-[0.18em] uppercase font-bold">
              Insights
            </span>
          </div>

          <div className="flex items-end gap-3 flex-wrap">
            <h2 className=" text-white font-extrabold tracking-tight leading-none text-[clamp(1.75rem,5vw,3.25rem)]">
              From the Blog
            </h2>
            <span className=" text-zinc-700 font-bold text-[clamp(1rem,2.5vw,2rem)] leading-none mb-0.5 hidden sm:block">
              [{" "}
              {blogs.length > 0 ? String(blogs.length).padStart(2, "0") : "--"}{" "}
              ]
            </span>
          </div>

          <div className="bl-anim-line mt-4 h-px bg-cyan-400/40" />

          <p className=" text-zinc-500 text-sm leading-relaxed mt-4 max-w-md">
            Thoughts and lessons from real transformation work, product
            leadership, and agile delivery.
          </p>
        </div>

        {/* ── Loading ── */}
        {loading && (
          <div className="flex flex-col gap-5 md:gap-6">
            <SkeletonFeatured />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3].map((i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          </div>
        )}

        {/* ── Error ── */}
        {error && (
          <p className=" text-rose-400 text-sm border border-rose-900/40 bg-rose-950/20 rounded-lg px-4 py-3">
            {error}
          </p>
        )}

        {/* ── Content ── */}
        {!loading && blogs.length > 0 && (
          <div className="flex flex-col gap-5 md:gap-6">
            {featured && <FeaturedBlogCard item={featured} index={0} />}
            {rest.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {rest.map((blog, i) => (
                  <BlogCard key={blog._id} item={blog} index={i + 1} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── View all ── */}
        {!loading && blogs.length > 0 && (
          <div className="mt-12 md:mt-16 flex justify-center">
            <Link
              to="/blog"
              className=" inline-flex items-center gap-2.5 text-zinc-500 hover:text-cyan-400 text-[11px] tracking-[0.14em] uppercase font-bold border border-zinc-800 hover:border-cyan-400/40 px-6 py-3.5 md:px-8 md:py-4 rounded-xl transition-all duration-300 hover:bg-cyan-400/5"
            >
              All Articles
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
