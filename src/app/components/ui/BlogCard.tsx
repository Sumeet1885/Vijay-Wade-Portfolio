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
        <div className="relative aspect-video overflow-hidden shrink-0">
          {item.mainImage ? (
            <img
              src={urlFor(item.mainImage)?.url()}
              alt={item.title}
              width={1200}
              height={800}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-zinc-800" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent" />

          {item.blogSubject && (
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 bg-blue-600 text-white text-sm font-semibold rounded-full">
                {item.blogSubject}
              </span>
            </div>
          )}
        </div>

        <div className="p-6 flex flex-col flex-1">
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

          <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors line-clamp-2">
            {item.title}
          </h3>

          <p className="text-zinc-300 leading-relaxed mb-4 line-clamp-3">
            {preview}
          </p>

          <div className="flex items-center text-blue-400 font-semibold group-hover:gap-2 transition-all mt-auto pt-4 border-t border-zinc-800">
            Read More
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Link>
    </article>
  );
}