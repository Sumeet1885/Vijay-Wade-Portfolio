import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "motion/react";
import { ArrowRight, Clock, Calendar, ExternalLink } from "lucide-react";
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
  publishedAt?: string;
  blogSubject?: string;
  readTime?: string;
  isExternal?: boolean;
  externalUrl?: string;
  mainImage?: unknown;
}

const fmtDate = (iso?: string) =>
  iso
    ? new Date(iso).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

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

/* ─── Blog Card ──────────────────────────────────────────────────────────── */
interface BlogCardProps {
  blog: Blog;
  isExternal?: boolean;
}

function BlogCard({ blog, isExternal }: BlogCardProps) {
  const date = fmtDate(blog.publishedAt);

  return (
    <>
      {/* Image — responsive height per breakpoint */}
      <div className="relative h-50 sm:h-48 md:h-50 lg:h-65 xl:h-56 overflow-hidden">
        {blog.mainImage ? (
          <img
            src={urlFor(blog.mainImage)?.width(800).height(500).url()}
            alt={blog.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-zinc-900" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent"></div>

        {/* Category Badge */}
        {blog.blogSubject && (
          <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
            <span className="px-2.5 py-1 sm:px-3 sm:py-1 bg-blue-600 text-white text-xs sm:text-sm font-semibold rounded-full">
              {blog.blogSubject}
            </span>
          </div>
        )}

        {/* External Link Badge */}
        {isExternal && (
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4">
            <div className="flex items-center gap-1 px-2.5 py-1 sm:px-3 sm:py-1 bg-zinc-900/80 backdrop-blur text-white text-xs sm:text-sm font-semibold rounded-full">
              <ExternalLink className="w-3 h-3" />
              External
            </div>
          </div>
        )}
      </div>

      {/* Content — responsive padding and text */}
      <div className="p-4 sm:p-5 lg:p-6">
        <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-zinc-400 mb-2 sm:mb-3">
          {date && (
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>{date}</span>
            </div>
          )}
          {blog.readTime && (
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>{blog.readTime}</span>
            </div>
          )}
        </div>

        <h3 className="text-base sm:text-lg lg:text-xl xl:text-2xl font-bold text-white mb-2 sm:mb-3 group-hover:text-blue-400 transition-colors line-clamp-2">
          {blog.title}
        </h3>

        {blog.excerpt && (
          <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4 line-clamp-2 sm:line-clamp-3">
            {blog.excerpt}
          </p>
        )}

        <div className="flex items-center text-blue-400 text-xs sm:text-sm font-semibold group-hover:gap-2 transition-all">
          {isExternal ? "Read on External Site" : "Read Full Article"}
          <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-1 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </>
  );
}

/* ─── Skeleton ───────────────────────────────────────────────────────────── */
function SkeletonCard() {
  return (
    <div className="bg-zinc-950 rounded-xl overflow-hidden animate-pulse">
      <div className="h-40 sm:h-48 md:h-44 lg:h-52 xl:h-56 bg-zinc-900" />
      <div className="p-4 sm:p-5 lg:p-6 flex flex-col gap-3 sm:gap-4">
        <div className="flex gap-3 sm:gap-4">
          <div className="h-3 sm:h-4 w-20 sm:w-24 bg-zinc-800 rounded-full" />
          <div className="h-3 sm:h-4 w-14 sm:w-16 bg-zinc-800 rounded-full" />
        </div>
        <div className="h-5 sm:h-6 w-3/4 bg-zinc-800 rounded-full" />
        <div className="space-y-1.5 sm:space-y-2">
          <div className="h-2.5 sm:h-3 w-full bg-zinc-800 rounded-full" />
          <div className="h-2.5 sm:h-3 w-5/6 bg-zinc-800 rounded-full" />
          <div className="h-2.5 sm:h-3 w-4/6 bg-zinc-800 rounded-full" />
        </div>
        <div className="h-3 sm:h-4 w-24 sm:w-28 bg-zinc-800 rounded-full" />
      </div>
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
    <div className="min-h-screen bg-zinc-900 pt-24 pb-20">
      <SEO
        title="Blog"
        description="Portfolio blog posts"
        url={`${window.location.origin}/blog`}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-14 lg:mb-16"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Blog & Articles
          </h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-base sm:text-lg lg:text-xl text-zinc-300 max-w-3xl mx-auto">
            Insights, lessons, and perspectives from 26 years of product
            ownership, agile transformation, and AI consulting
          </p>
        </motion.div>

        {/* Error */}
        {error && (
          <p className="text-rose-400 text-sm border border-rose-900/40 bg-rose-950/20 rounded-lg px-4 py-3 mb-8">
            {error}
          </p>
        )}

        {/* Skeleton */}
        {loading && allBlogs.length === 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
            {[1, 2, 3, 4].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* Blog Grid */}
        {allBlogs.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
            {allBlogs.map((blog, index) => (
              <motion.article
                key={blog._id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-zinc-950 rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                {blog.isExternal ? (
                  <a
                    href={blog.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <BlogCard blog={blog} isExternal />
                  </a>
                ) : (
                  <Link to={`/blog/${blog.slug}`} className="block">
                    <BlogCard blog={blog} />
                  </Link>
                )}
              </motion.article>
            ))}
          </div>
        )}

        {/* Infinite scroll trigger */}
        {hasMore && !loading && <InfiniteSentinel onVisible={loadNext} />}

        {/* Loading more */}
        {(fetching || (loading && allBlogs.length > 0)) && (
          <div className="flex justify-center mt-12">
            <div className="w-8 h-8 border-2 border-zinc-700 border-t-blue-600 rounded-full animate-spin" />
          </div>
        )}

        {/* End of feed */}
        {!hasMore && allBlogs.length > 0 && (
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
