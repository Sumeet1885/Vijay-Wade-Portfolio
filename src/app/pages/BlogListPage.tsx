import { Link, useSearchParams } from 'react-router';
import { useBlogs } from '../../hooks/useBlogs';
import { urlFor } from '../../lib/sanityClient';
import { SEO } from '../../components/SEO';

export function BlogListPage() {
  const [params, setParams] = useSearchParams();
  const page = Number(params.get('page') || '1');
  const { blogs, loading, error } = useBlogs(page, 6);

  const nextPage = () => setParams({ page: String(page + 1) });
  const prevPage = () => setParams({ page: String(Math.max(1, page - 1)) });

  return (
    <div className="min-h-screen bg-zinc-900 pt-24 pb-20">
      <SEO title="Blog" description="Portfolio blog posts" url={`${window.location.origin}/blog`} />
      <div className="container mx-auto px-4 lg:px-8">
        <h1 className="text-4xl font-bold text-white mb-8">Blog</h1>
        {loading && <p className="text-zinc-300">Loading blog posts...</p>}
        {error && <p className="text-red-400">{error}</p>}

        <div className="grid md:grid-cols-2 gap-6">
          {blogs.map((blog) => (
            <article key={blog._id} className="bg-zinc-950 rounded-xl overflow-hidden">
              {blog.mainImage && (
                <img
                  src={urlFor(blog.mainImage)?.width(900).height(500).url()}
                  alt={blog.title}
                  width={900}
                  height={500}
                  loading="lazy"
                  className="w-full h-56 object-cover"
                />
              )}
              <div className="p-6">
                <h2 className="text-2xl font-bold text-white mb-2">{blog.title}</h2>
                <p className="text-zinc-300 mb-4">{blog.excerpt}</p>
                <Link to={`/blog/${blog.slug}`} className="text-blue-400 font-semibold">Read more</Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex gap-4">
          <button type="button" onClick={prevPage} disabled={page === 1} className="px-4 py-2 bg-zinc-800 text-white rounded disabled:opacity-50">Previous</button>
          <button type="button" onClick={nextPage} disabled={blogs.length < 6} className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50">Next</button>
        </div>
      </div>
    </div>
  );
}
