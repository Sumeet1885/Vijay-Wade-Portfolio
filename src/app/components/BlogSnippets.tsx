import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { usePopularBlogs } from '../../hooks/useBlogs';
import { urlFor } from '../../lib/sanityClient';
import type { PortableTextBlock } from '../../types/blog';

const formatDate = (publishedAt?: string) => {
  if (!publishedAt) {
    return 'Recently published';
  }

  return new Date(publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

const getPlainText = (blocks?: PortableTextBlock[]) => {
  if (!blocks?.length) {
    return '';
  }

  return blocks
    .flatMap((block) => block.children ?? [])
    .map((child) => child.text)
    .join(' ')
    .trim();
};

const getReadTime = (excerpt?: string, blocks?: PortableTextBlock[]) => {
  const source = excerpt?.trim() || getPlainText(blocks);
  if (!source) {
    return '1 min read';
  }

  const words = source.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
};

const clampStyle = {
  display: '-webkit-box',
  WebkitLineClamp: 3,
  WebkitBoxOrient: 'vertical' as const,
  overflow: 'hidden',
};

export function BlogSnippets() {
  const { blogs, loading, error } = usePopularBlogs();

  return (
    <section id="blog-snippets" className="py-20 bg-zinc-950">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Latest Insights</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6" />
          <p className="text-xl text-zinc-300 max-w-3xl mx-auto">
            Thoughts and lessons from real transformation work, product leadership, and agile delivery
          </p>
        </div>

        {loading && <p className="text-zinc-300 text-center">Loading latest blogs...</p>}
        {error && <p className="text-red-400 text-center">{error}</p>}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {blogs.map((blog) => {
            const preview = blog.excerpt?.trim() || getPlainText(blog.body) || 'Read this latest insight.';
            return (
              <article
                key={blog._id}
                className="group bg-zinc-900 rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                <Link to={`/blog/${blog.slug}`} className="block">
                  <div className="relative h-52 overflow-hidden">
                    {blog.mainImage ? (
                      <img
                        src={urlFor(blog.mainImage)?.width(900).height(520).url()}
                        alt={blog.title}
                        width={900}
                        height={520}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-zinc-800" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/65 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-blue-600 text-white text-sm font-semibold rounded-full">
                        Popular Insight
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-zinc-400 mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(blog.publishedAt)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{getReadTime(blog.excerpt, blog.body)}</span>
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors" style={clampStyle}>
                      {blog.title}
                    </h3>

                    <p className="text-zinc-300 leading-relaxed mb-5" style={clampStyle}>
                      {preview}
                    </p>

                    <div className="inline-flex items-center text-blue-400 font-semibold group-hover:gap-2 transition-all">
                      Read More
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>

        <div className="text-center">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-semibold text-lg"
          >
            View All Articles
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
