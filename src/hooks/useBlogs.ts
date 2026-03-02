import { useEffect, useState } from 'react';
import { sanityClient } from '../lib/sanityClient';
import { blogsQuery, popularBlogsQuery } from '../lib/queries';
import { fetchCached } from '../lib/cache';
import type { Blog } from '../types/blog';

interface UseBlogsResult {
  blogs: Blog[];
  loading: boolean;
  error: string | null;
}

export const useBlogs = (page = 1, pageSize = 6): UseBlogsResult => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    fetchCached(`blogs:${start}:${end}`, () => sanityClient.fetch<Blog[]>(blogsQuery, { start, end }))
      .then((data) => {
        if (mounted) {
          setBlogs(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (mounted) {
          setError(err instanceof Error ? err.message : 'Failed to load blogs');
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

  return { blogs, loading, error };
};

export const usePopularBlogs = (): UseBlogsResult => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    fetchCached('blogs:popular', () => sanityClient.fetch<Blog[]>(popularBlogsQuery))
      .then((data) => {
        if (mounted) {
          setBlogs(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (mounted) {
          setError(err instanceof Error ? err.message : 'Failed to load popular blogs');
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

  return { blogs, loading, error };
};
