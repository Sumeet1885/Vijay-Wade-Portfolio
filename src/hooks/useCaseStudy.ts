import { useEffect, useState } from 'react';
import { sanityClient } from '../lib/sanityClient';
import { caseStudyBySlugQuery } from '../lib/queries';
import { fetchCached } from '../lib/cache';
import type { CaseStudy } from '../types/caseStudy';

export const useCaseStudy = (slug?: string) => {
  const [caseStudy, setCaseStudy] = useState<CaseStudy | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      setCaseStudy(null);
      return;
    }

    let mounted = true;

    fetchCached(`caseStudy:${slug}`, () => sanityClient.fetch<CaseStudy | null>(caseStudyBySlugQuery, { slug }))
      .then((data) => {
        if (mounted) {
          setCaseStudy(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (mounted) {
          setError(err instanceof Error ? err.message : 'Failed to load case study');
        }
      })
      .finally(() => {
        if (mounted) {
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, [slug]);

  return { caseStudy, loading, error };
};
