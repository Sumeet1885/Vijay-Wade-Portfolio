import { Link, useParams } from 'react-router';
import { SEO } from '../../components/SEO';
import { PortableTextContent } from '../../components/PortableTextContent';
import { useBlog } from '../../hooks/useBlog';
import { urlFor } from '../../lib/sanityClient';

export function BlogDetailPage() {
  const { slug } = useParams();
  const { blog, loading, error } = useBlog(slug);

  if (loading) {
    return <div className="min-h-screen bg-zinc-900 text-zinc-300 pt-24 px-4">Loading blog post...</div>;
  }

  if (error) {
    return <div className="min-h-screen bg-zinc-900 text-red-400 pt-24 px-4">{error}</div>;
  }

  if (!blog) {
    return <div className="min-h-screen bg-zinc-900 text-zinc-300 pt-24 px-4">404 - Blog post not found.</div>;
  }

  const seoTitle = blog.seoTitle || blog.title;
  const seoDescription = blog.seoDescription || blog.excerpt || 'Blog post';
  const seoImage = urlFor(blog.seoImage || blog.mainImage)?.width(1200).height(630).url();
  const url = `${window.location.origin}/blog/${blog.slug}`;

  return (
    <div className="min-h-screen bg-zinc-900 pt-24 pb-20">
      <SEO
        title={seoTitle}
        description={seoDescription}
        image={seoImage}
        url={url}
        type="article"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: blog.title,
          datePublished: blog.publishedAt,
          description: seoDescription,
          image: seoImage,
          url,
        }}
      />
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        <Link to="/blog" className="text-blue-400">← Back to Blog</Link>
        <h1 className="text-4xl font-bold text-white mt-4 mb-4">{blog.title}</h1>
        {blog.mainImage && <img src={urlFor(blog.mainImage)?.width(1200).height(680).url()} alt={blog.title} width={1200} height={680} className="w-full rounded-xl mb-8" />}
        <PortableTextContent blocks={blog.body} />
      </div>
    </div>
  );
}
