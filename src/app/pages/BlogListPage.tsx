import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router";
import { useBlogs } from "../../hooks/useBlogs";
import { urlFor } from "../../lib/sanityClient";
import { SEO } from "../../components/SEO";

/* ─── Types ──────────────────────────────────────────────────────────────── */
interface Blog {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  mainImage?: unknown;
}

/* ─── Scroll-reveal wrapper ──────────────────────────────────────────────── */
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
      { threshold: 0.04 },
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
        transform: on
          ? "translateY(0) scale(1)"
          : "translateY(20px) scale(0.98)",
        transition:
          "opacity 0.55s cubic-bezier(.4,0,.2,1), transform 0.55s cubic-bezier(.4,0,.2,1)",
      }}
    >
      {children}
    </div>
  );
}

/* ─── FEATURED card (wide, square-ish, image left + content right) ────────── */
function FeaturedCard({ blog, index }: { blog: Blog; index: number }) {
  return (
    <Reveal delay={0} className="md:col-span-2 md:row-span-2">
      <Link
        to={`/blog/${blog.slug}`}
        className="group relative flex flex-col md:flex-row h-full min-h-[420px] rounded-2xl overflow-hidden border border-white/10 bg-[#07111a] hover:border-cyan-400/40 transition-all duration-500 hover:shadow-[0_0_80px_-20px_rgba(6,182,212,0.25)]"
      >
        {/* image — left half on desktop */}
        <div className="relative w-full md:w-1/2 h-52 md:h-full overflow-hidden flex-shrink-0">
          {blog.mainImage ? (
            <>
              <img
                src={urlFor(blog.mainImage)?.width(800).height(800).url()}
                alt={blog.title}
                loading="eager"
                className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
              />
              {/* subtle right-edge fade into content panel */}
              <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-transparent via-transparent to-[#07111a]" />
            </>
          ) : (
            <div
              className="w-full h-full"
              style={{
                background:
                  "linear-gradient(135deg, #0a1a24 0%, #071018 50%, #0d1f2d 100%)",
              }}
            >
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #22d3ee 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
              />
            </div>
          )}
          {/* index badge over image */}
          <span className="absolute top-4 left-4 text-[9px] font-bold tracking-[0.4em] text-cyan-300/70 uppercase bg-black/40 backdrop-blur-sm px-2 py-1 rounded-full border border-white/10">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* content — right half */}
        <div className="flex flex-col justify-between p-7 flex-1 gap-4">
          <div className="flex flex-col gap-3">
            <span className="self-start text-[9px] font-bold tracking-[0.45em] uppercase px-3 py-1 rounded-full border border-cyan-400/30 text-cyan-400 bg-cyan-400/5">
              Featured
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight group-hover:text-cyan-50 transition-colors duration-300">
              {blog.title}
            </h2>
            {blog.excerpt && (
              <p className="text-sm text-zinc-300 leading-relaxed line-clamp-3">
                {blog.excerpt}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-white/[0.07]">
            <span className="flex items-center gap-2 text-sm font-semibold text-cyan-400 group-hover:text-cyan-300 transition-colors duration-200">
              Read article
              <svg
                className="translate-x-0 group-hover:translate-x-1.5 transition-transform duration-300"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4-4 4M3 12h18"
                />
              </svg>
            </span>
            {/* decorative dot-trio */}
            <span className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/40" />
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/20" />
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/10" />
            </span>
          </div>
        </div>

        {/* top scan line */}
        <span className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
      </Link>
    </Reveal>
  );
}

/* ─── TALL card (image top + content bottom, both fully visible) ──────────── */
function TallCard({
  blog,
  index,
  delay,
}: {
  blog: Blog;
  index: number;
  delay: number;
}) {
  return (
    <Reveal delay={delay} className="md:col-span-1 md:row-span-2">
      <Link
        to={`/blog/${blog.slug}`}
        className="group relative flex flex-col h-full min-h-[300px] rounded-2xl overflow-hidden border border-white/10 bg-[#07111a] hover:border-cyan-400/35 transition-all duration-500 hover:shadow-[0_0_50px_-12px_rgba(6,182,212,0.18)]"
      >
        {/* image — top 45% */}
        <div className="relative h-[45%] flex-shrink-0 overflow-hidden">
          {blog.mainImage ? (
            <>
              <img
                src={urlFor(blog.mainImage)?.width(600).height(400).url()}
                alt={blog.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#07111a]" />
            </>
          ) : (
            <div
              className="w-full h-full"
              style={{
                background: "linear-gradient(180deg, #0a1a24 0%, #07111a 100%)",
              }}
            >
              <div
                className="absolute inset-0 opacity-[0.08]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, #22d3ee 0, #22d3ee 1px, transparent 0, transparent 40%)",
                  backgroundSize: "16px 16px",
                }}
              />
            </div>
          )}
          <span className="absolute top-3 left-3 text-[9px] font-bold tracking-[0.4em] text-cyan-300/60 uppercase bg-black/40 backdrop-blur-sm px-2 py-1 rounded-full border border-white/10">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* content — bottom 55% */}
        <div className="flex flex-col flex-1 p-5 gap-3 justify-between">
          <div className="flex flex-col gap-2">
            <h2 className="text-lg font-bold text-white leading-snug group-hover:text-cyan-50 transition-colors duration-300">
              {blog.title}
            </h2>
            {blog.excerpt && (
              <p className="text-xs text-zinc-300 leading-relaxed line-clamp-3">
                {blog.excerpt}
              </p>
            )}
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-cyan-400 group-hover:text-cyan-300 pt-2 border-t border-white/[0.06] translate-x-0 group-hover:translate-x-1 transition-transform duration-300">
            Read article
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4-4 4M3 12h18"
              />
            </svg>
          </div>
        </div>

        <span className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </Link>
    </Reveal>
  );
}

/* ─── SMALL card (horizontal: tiny image + content side by side) ─────────── */
function SmallCard({
  blog,
  index,
  delay,
}: {
  blog: Blog;
  index: number;
  delay: number;
}) {
  return (
    <Reveal delay={delay} className="md:col-span-1">
      <Link
        to={`/blog/${blog.slug}`}
        className="group relative flex flex-row h-full min-h-[160px] rounded-2xl overflow-hidden border border-white/10 bg-[#07111a] hover:border-cyan-400/35 transition-all duration-500 hover:shadow-[0_0_40px_-10px_rgba(6,182,212,0.15)]"
      >
        {/* small image strip on left */}
        {blog.mainImage && (
          <div className="relative w-28 flex-shrink-0 overflow-hidden">
            <img
              src={urlFor(blog.mainImage)?.width(300).height(300).url()}
              alt={blog.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#07111a]" />
          </div>
        )}

        {/* content */}
        <div className="flex flex-col justify-between p-4 flex-1 gap-2">
          <div className="flex flex-col gap-1.5">
            <span className="text-[9px] font-bold tracking-[0.4em] text-cyan-400/50 uppercase">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h2 className="text-sm font-bold text-white leading-snug line-clamp-2 group-hover:text-cyan-50 transition-colors duration-300">
              {blog.title}
            </h2>
            {blog.excerpt && (
              <p className="text-[11px] text-zinc-400 leading-relaxed line-clamp-2">
                {blog.excerpt}
              </p>
            )}
          </div>
          <span className="flex items-center gap-1 text-[10px] font-semibold text-cyan-400 translate-x-0 group-hover:translate-x-1 transition-transform duration-300">
            Read
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4-4 4M3 12h18"
              />
            </svg>
          </span>
        </div>

        <span className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </Link>
    </Reveal>
  );
}

/* ─── Render the correct card type based on bento position ───────────────── */
function BlogCard({ blog, index }: { blog: Blog; index: number }) {
  const pos = index % 6;
  const delay = pos * 70;

  // Pattern per 6:
  // 0 → featured (wide 2-col, 2-row)
  // 1 → tall     (1-col, 2-row)
  // 2 → small    (1-col, 1-row)
  // 3 → small    (1-col, 1-row)
  // 4 → tall     (1-col, 2-row)
  // 5 → featured (wide 2-col, 2-row)
  if (pos === 0 || pos === 5) return <FeaturedCard blog={blog} index={index} />;
  if (pos === 1 || pos === 4)
    return <TallCard blog={blog} index={index} delay={delay} />;
  return <SmallCard blog={blog} index={index} delay={delay} />;
}

/* ─── Infinite scroll sentinel ───────────────────────────────────────────── */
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

/* ─── Skeleton ───────────────────────────────────────────────────────────── */
const SKEL = [
  "md:col-span-2 md:row-span-2",
  "md:col-span-1 md:row-span-2",
  "md:col-span-1",
  "md:col-span-1",
];
function SkeletonGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[160px] gap-4">
      {SKEL.map((cls, i) => (
        <div
          key={i}
          className={`${cls} rounded-2xl bg-white/[0.04] border border-white/[0.06] animate-pulse`}
        />
      ))}
    </div>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */
export function BlogListPage() {
  const [page, setPage] = useState(1);
  const [allBlogs, setAllBlogs] = useState<Blog[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [fetching, setFetching] = useState(false);

  const { blogs, loading, error } = useBlogs(page, 6);

  useEffect(() => {
    if (!blogs || blogs.length === 0) {
      if (!loading) setHasMore(false);
      setFetching(false);
      return;
    }
    setAllBlogs((prev) => {
      const ids = new Set(prev.map((b) => b._id));
      return [...prev, ...blogs.filter((b: Blog) => !ids.has(b._id))];
    });
    if (blogs.length < 6) setHasMore(false);
    setFetching(false);
  }, [blogs, loading]);

  const loadNext = useCallback(() => {
    if (fetching || !hasMore || loading) return;
    setFetching(true);
    setPage((p) => p + 1);
  }, [fetching, hasMore, loading]);

  return (
    <div className="min-h-screen bg-[#050a0f] pt-24 pb-32 relative overflow-hidden">
      <SEO
        title="Blog"
        description="Portfolio blog posts"
        url={`${window.location.origin}/blog`}
      />

      {/* ambient glows */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 10% 5%, rgba(6,182,212,0.08) 0%, transparent 70%)," +
            "radial-gradient(ellipse 50% 50% at 90% 90%, rgba(6,182,212,0.05) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10 container mx-auto px-4 lg:px-10 max-w-6xl">
        {/* ── header ── */}
        <header className="mb-14">
          <p
            className="text-[9px] font-bold tracking-[0.5em] uppercase text-cyan-400/60 mb-4"
            style={{ animation: "fd 0.45s ease both" }}
          >
            thoughts & insights
          </p>
          <div
            className="flex items-end gap-4"
            style={{ animation: "fd 0.45s 0.1s ease both" }}
          >
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white leading-none">
              Blog
            </h1>
            {allBlogs.length > 0 && (
              <div className="mb-3 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-xs text-zinc-500 tabular-nums">
                  {allBlogs.length} posts
                </span>
              </div>
            )}
          </div>
          <div
            className="mt-4 h-px w-20 bg-gradient-to-r from-cyan-400 via-cyan-300/50 to-transparent"
            style={{ animation: "ex 0.8s 0.25s ease both" }}
          />
        </header>

        {/* error */}
        {error && (
          <p className="text-red-400 text-sm py-3 px-4 rounded-xl border border-red-900/40 bg-red-950/20 mb-8">
            {error}
          </p>
        )}

        {/* skeleton */}
        {loading && allBlogs.length === 0 && <SkeletonGrid />}

        {/* ── BENTO GRID ── */}
        {allBlogs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[160px] gap-4">
            {allBlogs.map((blog, i) => (
              <BlogCard key={blog._id} blog={blog} index={i} />
            ))}
          </div>
        )}

        {/* infinite scroll trigger */}
        {hasMore && !loading && <InfiniteSentinel onVisible={loadNext} />}

        {/* loading more */}
        {(fetching || (loading && allBlogs.length > 0)) && (
          <div className="flex justify-center mt-12">
            <span className="w-5 h-5 rounded-full border-2 border-cyan-400/30 border-t-cyan-400 animate-spin" />
          </div>
        )}

        {/* end of feed */}
        {!hasMore && allBlogs.length > 0 && (
          <div className="flex items-center gap-5 mt-16 justify-center">
            <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-white/[0.08]" />
            <span className="text-[9px] font-semibold tracking-[0.5em] uppercase text-zinc-600">
              you're all caught up
            </span>
            <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-white/[0.08]" />
          </div>
        )}
      </div>

      <style>{`
        @keyframes fd { from { opacity:0; transform:translateY(-14px) } to { opacity:1; transform:none } }
        @keyframes ex { from { transform:scaleX(0); transform-origin:left } to { transform:scaleX(1) } }
      `}</style>
    </div>
  );
}
