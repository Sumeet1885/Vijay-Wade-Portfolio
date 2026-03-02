import { Link } from 'react-router';
import { usePopularCaseStudies } from '../../hooks/useCaseStudies';
import { urlFor } from '../../lib/sanityClient';

export function CaseStudies() {
  const { caseStudies, loading, error } = usePopularCaseStudies();

  return (
    <section id="case-studies" className="py-20 bg-zinc-900">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-4xl font-bold text-white mb-8">Case Studies</h2>
        {loading && <p className="text-zinc-300">Loading...</p>}
        {error && <p className="text-red-400">{error}</p>}
        <div className="grid md:grid-cols-3 gap-6">
          {caseStudies.map((item) => (
            <article key={item._id} className="bg-zinc-950 rounded-xl overflow-hidden">
              {item.heroImage && <img src={urlFor(item.heroImage)?.width(600).height(360).url()} alt={item.title} width={600} height={360} loading="lazy" className="w-full h-48 object-cover" />}
              <div className="p-5">
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-zinc-300 mb-4">{item.shortSummary}</p>
                <Link to={`/case-studies/${item.slug}`} className="text-blue-400">View Case Study</Link>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8">
          <Link to="/case-studies" className="text-blue-400">View all case studies</Link>
        </div>
      </div>
    </section>
  );
}
