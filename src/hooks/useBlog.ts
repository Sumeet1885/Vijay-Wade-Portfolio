
import { sanityClient } from '../lib/sanityClient';
import { blogBySlugQuery } from '../lib/queries';

import useSWR from 'swr';

export const useBlog = (slug?:string) => {

  const fetcher = () =>
    sanityClient.fetch(blogBySlugQuery,{slug})

  const { data, error, isLoading } = useSWR(`blog:${slug}`,fetcher)

  return {
    blog: data || [],
    loading: isLoading,
    error: error?.message || null
  };
}

