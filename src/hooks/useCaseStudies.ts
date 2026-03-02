import { useEffect, useState } from 'react';
import { sanityClient } from '../lib/sanityClient';
import { caseStudiesQuery, popularCaseStudiesQuery } from '../lib/queries';
import { fetchCached } from '../lib/cache';
import type { CaseStudy } from '../types/caseStudy';

interface UseCaseStudiesResult {
  caseStudies: CaseStudy[];
  loading: boolean;
  error: string | null;
}

export const useCaseStudies = (page = 1, pageSize = 6): UseCaseStudiesResult => {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    fetchCached(`caseStudies:${start}:${end}`, () => sanityClient.fetch<CaseStudy[]>(caseStudiesQuery, { start, end }))
      .then((data) => {
        if (mounted) {
          setCaseStudies(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (mounted) {
          setError(err instanceof Error ? err.message : 'Failed to load case studies');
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
  }, [page, pageSize]);

  return { caseStudies, loading, error };
};

export const usePopularCaseStudies = (): UseCaseStudiesResult => {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    fetchCached('caseStudies:popular', () => sanityClient.fetch<CaseStudy[]>(popularCaseStudiesQuery))
      .then((data) => {
        if (mounted) {
          setCaseStudies(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (mounted) {
          setError(err instanceof Error ? err.message : 'Failed to load popular case studies');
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
  }, []);

  return { caseStudies, loading, error };
};
