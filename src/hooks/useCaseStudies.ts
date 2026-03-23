
import { sanityClient } from '../lib/sanityClient';
import { caseStudiesQuery, popularCaseStudiesQuery } from '../lib/queries';
import type { CaseStudy } from '../types/caseStudy';
import useSWR from 'swr';

interface UseCaseStudiesResult {
  caseStudies: CaseStudy[];
  loading: boolean;
  error: string | null;
}

export const useCaseStudies = (page = 1, pageSize = 6): UseCaseStudiesResult => {
  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  const fetcher = () => 
    sanityClient.fetch(caseStudiesQuery, { start, end })

    const { data, error, isLoading } = useSWR(
    `caseStudies:${start}:${end}`,
    fetcher
  );

  return {
    caseStudies: data || [],
    loading: isLoading,
    error: error?.message || null
  };
}



export const usePopularCaseStudies = ():UseCaseStudiesResult => {

  const fetcher = () =>
    sanityClient.fetch(popularCaseStudiesQuery);

  const { data, error, isLoading } = useSWR(
    `caseStudies:popular`,
    fetcher
  );

  return {
    caseStudies: data || [],
    loading: isLoading,
    error: error?.message || null
  };
};


