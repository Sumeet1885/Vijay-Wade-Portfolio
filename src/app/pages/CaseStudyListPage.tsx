import { Link, useSearchParams } from "react-router";
import { SEO } from "../../components/SEO";
import { useCaseStudies } from "../../hooks/useCaseStudies";
import { urlFor } from "../../lib/sanityClient";

export function CaseStudyListPage() {
  const [params, setParams] = useSearchParams();
  const page = Number(params.get("page") || "1");
  const { caseStudies, loading, error } = useCaseStudies(page, 6);

  return (
    <div className="min-h-screen bg-zinc-900 pt-24 pb-20">
      <SEO
        title="Case Studies"
        description="Portfolio case studies"
        url={`${window.location.origin}/case-studies`}
      />
      <div className="container mx-auto px-4 lg:px-8">
        <h1 className="text-4xl font-bold text-white mb-8">Case Studies</h1>
        {loading && <p className="text-zinc-300">Loading case studies...</p>}
        {error && <p className="text-red-400">{error}</p>}

        <div className="grid md:grid-cols-2 gap-6">
          {caseStudies.map((item) => (
            <article
              key={item._id}
              className="bg-zinc-950 rounded-xl overflow-hidden"
            >
              {item.heroImage && (
                <img
                  src={urlFor(item.heroImage)?.width(900).height(500).url()}
                  alt={item.title}
                  width={900}
                  height={500}
                  loading="lazy"
                  className="w-full h-56 object-cover"
                />
              )}
              <div className="p-6">
                <h2 className="text-2xl font-bold text-white mb-2">
                  {item.title}
                </h2>
                <p className="text-zinc-300 mb-4">{item.shortSummary}</p>
                <Link
                  to={`/case-studies/${item.slug}`}
                  className="text-blue-400 font-semibold"
                >
                  View details
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex gap-4">
          <button
            type="button"
            onClick={() => setParams({ page: String(Math.max(1, page - 1)) })}
            disabled={page === 1}
            className="px-4 py-2 bg-zinc-800 text-white rounded disabled:opacity-50"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => setParams({ page: String(page + 1) })}
            disabled={caseStudies.length < 6}
            className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
