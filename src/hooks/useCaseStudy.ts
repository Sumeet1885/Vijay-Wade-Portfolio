import { sanityClient } from '../lib/sanityClient';
import { caseStudyBySlugQuery } from '../lib/queries';
import useSWR from 'swr';


export const useCaseStudy = (slug?:string) => {

  const fetcher = () =>
    sanityClient.fetch(caseStudyBySlugQuery,{slug})

  const { data, error, isLoading } = useSWR(`caseStudy:${slug}`,fetcher)

  return {
    caseStudy: data || [],
    loading: isLoading,
    error: error?.message || null
  };
}


