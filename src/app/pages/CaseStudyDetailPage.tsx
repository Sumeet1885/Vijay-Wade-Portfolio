import { Link, useParams } from 'react-router';
import { SEO } from '../../components/SEO';
import { PortableTextContent } from '../../components/PortableTextContent';
import { useCaseStudy } from '../../hooks/useCaseStudy';
import { urlFor } from '../../lib/sanityClient';

export function CaseStudyDetailPage() {
  const { slug } = useParams();
  const { caseStudy, loading, error } = useCaseStudy(slug);

  if (loading) return <div className="min-h-screen bg-zinc-900 text-zinc-300 pt-24 px-4">Loading case study...</div>;
  if (error) return <div className="min-h-screen bg-zinc-900 text-red-400 pt-24 px-4">{error}</div>;
  if (!caseStudy) return <div className="min-h-screen bg-zinc-900 text-zinc-300 pt-24 px-4">404 - Case study not found.</div>;

  const seoTitle = caseStudy.seoTitle || caseStudy.title;
  const seoDescription = caseStudy.seoDescription || caseStudy.shortSummary || 'Case study';
  const seoImage = urlFor(caseStudy.seoImage || caseStudy.heroImage)?.width(1200).height(630).url();
  const url = `${window.location.origin}/case-studies/${caseStudy.slug}`;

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
          '@type': 'Article',
          headline: caseStudy.title,
          datePublished: caseStudy.publishedAt,
          description: seoDescription,
          image: seoImage,
          url,
        }}
      />
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        <Link to="/case-studies" className="text-blue-400">← Back to Case Studies</Link>
        <h1 className="text-4xl font-bold text-white mt-4 mb-4">{caseStudy.title}</h1>
        {caseStudy.heroImage && <img src={urlFor(caseStudy.heroImage)?.width(1200).height(680).url()} alt={caseStudy.title} width={1200} height={680} className="w-full rounded-xl mb-8" />}
        <PortableTextContent blocks={caseStudy.body} />
      </div>
    </div>
  );
}
