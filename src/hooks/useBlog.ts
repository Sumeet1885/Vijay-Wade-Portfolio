import { useEffect, useState } from 'react';
import { sanityClient } from '../lib/sanityClient';
import { blogBySlugQuery } from '../lib/queries';
import { fetchCached } from '../lib/cache';
import type { Blog } from '../types/blog';

export const useBlog = (slug?: string) => {
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      setBlog(null);
      return;
    }

    let mounted = true;

    fetchCached(`blog:${slug}`, () => sanityClient.fetch<Blog | null>(blogBySlugQuery, { slug }))
      .then((data) => {
        if (mounted) {
          setBlog(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (mounted) {
          setError(err instanceof Error ? err.message : 'Failed to load blog');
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

  return { blog, loading, error };
};
