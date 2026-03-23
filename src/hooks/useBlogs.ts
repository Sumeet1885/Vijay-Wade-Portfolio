
import { sanityClient } from '../lib/sanityClient';
import { blogsQuery, popularBlogsQuery } from '../lib/queries';

import type { Blog } from '../types/blog';
import useSWR from 'swr';

interface UseBlogsResult {
  blogs: Blog[];
  loading: boolean;
  error: string | null;
}

export const useBlogs = (page = 1, pageSize = 6): UseBlogsResult => {
  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  const fetcher = () =>
    sanityClient.fetch(blogsQuery, { start, end });

  const { data, error, isLoading } = useSWR(
    `blogs:${start}:${end}`,
    fetcher
  );

  return {
    blogs: data || [],
    loading: isLoading,
    error: error?.message || null
  };
};




export const usePopularBlogs = ():UseBlogsResult => {

  const fetcher = () =>
    sanityClient.fetch(popularBlogsQuery);

  const { data, error, isLoading } = useSWR(
    `blogs:popular`,
    fetcher
  );

  return {
    blogs: data || [],
    loading: isLoading,
    error: error?.message || null
  };
};


