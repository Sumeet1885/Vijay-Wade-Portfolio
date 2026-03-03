import { Link, useParams } from "react-router";
import { SEO } from "../../components/SEO";
import { PortableTextContent } from "../../components/PortableTextContent";
import { useAiProduct } from "../../hooks/useAiProduct";
import { urlFor } from "../../lib/sanityClient";

export function ProductDetailPage() {
  const { slug } = useParams();
  const { aiProduct, loading, error } = useAiProduct(slug);

  if (loading)
    return (
      <div className="min-h-screen bg-zinc-900 text-zinc-300 pt-24 px-4">
        Loading case study...
      </div>
    );
  if (error)
    return (
      <div className="min-h-screen bg-zinc-900 text-red-400 pt-24 px-4">
        {error}
      </div>
    );
  if (!aiProduct)
    return (
      <div className="min-h-screen bg-zinc-900 text-zinc-300 pt-24 px-4">
        404 - Case study not found.
      </div>
    );

  const seoTitle = aiProduct.seoTitle || aiProduct.title;
  const seoDescription =
    aiProduct.seoDescription || aiProduct.shortSummary || "Case study";
  const seoImage = urlFor(aiProduct.seoImage || aiProduct.heroImage)
    ?.width(1200)
    .height(630)
    .url();
  const url = `${window.location.origin}/case-studies/${aiProduct.slug}`;

  return (
    <div className="min-h-screen bg-zinc-900 pt-24 pb-20">
      <SEO
        title={seoTitle}
        description={seoDescription}
        image={seoImage}
        url={url}
        type="article"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: aiProduct.title,
          datePublished: aiProduct.publishedAt,
          description: seoDescription,
          image: seoImage,
          url,
        }}
      />
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        <Link to="/case-studies" className="text-blue-400">
          ← Back to Case Studies
        </Link>
        <h1 className="text-4xl font-bold text-white mt-4 mb-4">
          {aiProduct.title}
        </h1>
        {aiProduct.heroImage && (
          <img
            src={urlFor(aiProduct.heroImage)?.width(1200).height(680).url()}
            alt={aiProduct.title}
            width={1200}
            height={680}
            className="w-full rounded-xl mb-8"
          />
        )}
        <PortableTextContent blocks={aiProduct.body} />
      </div>
    </div>
  );
}
