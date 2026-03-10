import { useEffect, useState } from "react";
import { sanityClient } from "../lib/sanityClient";
import { aiProductQuery, popularaiProductQuery } from "../lib/queries";
import { fetchCached } from "../lib/cache";
import type { AiProduct } from "../types/aiProduct";

interface UseAiProductResult {
  aiProducts: AiProduct[];
  loading: boolean;
  error: string | null;
}

export const useAiProducts = (page = 1, pageSize = 6): UseAiProductResult => {
  const [aiProducts, setAiProducts] = useState<AiProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    fetchCached(`aiProduct:${start}:${end}`, () =>
      sanityClient.fetch<AiProduct[]>(aiProductQuery, { start, end }),
    )
      .then((data) => {
        if (mounted) {
          setAiProducts(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (mounted) {
          setError(
            err instanceof Error ? err.message : "Failed to load ai Products",
          );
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


  return { aiProducts, loading, error };
};

export const usePopularAiProducts = (): UseAiProductResult => {
  const [aiProducts, setAiProducts] = useState<AiProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    fetchCached("aiProduct:popular", () =>
      sanityClient.fetch<AiProduct[]>(popularaiProductQuery),
    )
      .then((data) => {
        if (mounted) {
          setAiProducts(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (mounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load popular ai Products",
          );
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

  return { aiProducts, loading, error };
};
