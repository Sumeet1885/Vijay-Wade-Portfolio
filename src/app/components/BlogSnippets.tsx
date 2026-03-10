import { Link } from "react-router";
import { useEffect, useRef, useState } from "react";
import { usePopularBlogs } from "../../hooks/useBlogs";
import { urlFor } from "../../lib/sanityClient";
import type { PortableTextBlock } from "../../types/blog";
import { ArrowRight, Clock, Calendar } from "lucide-react";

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

// ─── Blog Card ────────────────────────────────────────────────────────────────
function BlogCard({ item, index }: { item: Blog; index: number }) {
  const { ref, visible } = useInView();
  const date = formatDate(item.publishedAt);
  const readTime = getReadTime(item.excerpt, item.body);
  const preview = item.excerpt?.trim() || getPlainText(item.body) || "";

  return (
    <article
      ref={ref}
      className="group bg-zinc-900 rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(50px)",
        transition: `opacity 0.6s ${index * 0.1}s ease, transform 0.6s ${index * 0.1}s ease`,
      }}
    >
      <Link to={`/blog/${item.slug}`} className="block">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          {item.mainImage ? (
            <img
              // @ts-ignore
              src={urlFor(item.mainImage)?.width(700).height(440).url()}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-zinc-800" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent" />

          {/* Category Badge */}
          {item.blogSubject && (
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 bg-blue-600 text-white text-sm font-semibold rounded-full">
                {item.blogSubject}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-center gap-4 text-sm text-zinc-400 mb-3">
            {date && (
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{date}</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{readTime}</span>
            </div>
          </div>

          <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
            {item.title}
          </h3>

          <p className="text-zinc-300 leading-relaxed mb-4 line-clamp-3">
            {preview}
          </p>

          <div className="flex items-center text-blue-400 font-semibold group-hover:gap-2 transition-all">
            Read More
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
    <div className="bg-zinc-900 rounded-xl overflow-hidden animate-pulse">
      <div className="h-48 bg-zinc-800" />
      <div className="p-6 flex flex-col gap-4">
        <div className="flex gap-4">
          <div className="h-4 w-24 bg-zinc-800 rounded-full" />
          <div className="h-4 w-16 bg-zinc-800 rounded-full" />
        </div>
        <div className="h-5 w-3/4 bg-zinc-800 rounded-full" />
        <div className="space-y-2">
          <div className="h-3 w-full bg-zinc-800 rounded-full" />
          <div className="h-3 w-5/6 bg-zinc-800 rounded-full" />
          <div className="h-3 w-4/6 bg-zinc-800 rounded-full" />
        </div>
        <div className="h-4 w-20 bg-zinc-800 rounded-full" />
      </div>
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────
export function BlogSnippets() {
  const { blogs, loading, error } = usePopularBlogs();
  const { ref, visible } = useInView(0.2);

  return (
    <section id="blog-snippets" className="py-20 bg-zinc-950">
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
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Latest Insights
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6" />
          <p className="text-xl text-zinc-300 max-w-3xl mx-auto">
            Thoughts and lessons from real transformation work, product
            leadership, and agile delivery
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

        {/* Cards */}
        {!loading && blogs.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {blogs.map((blog, index) => (
              <BlogCard key={blog._id} item={blog} index={index} />
            ))}
          </div>
        )}

        {/* View All */}
        {!loading && blogs.length > 0 && (
          <div
            className="text-center"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(30px)",
              transition: "opacity 0.6s 0.4s ease, transform 0.6s 0.4s ease",
            }}
          >
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-semibold text-lg"
            >
              View All Articles
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
