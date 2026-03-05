import { useEffect, useState } from "react";
import { sanityClient } from "../lib/sanityClient";
import { aiProductBySlugQuery } from "../lib/queries";
import { fetchCached } from "../lib/cache";
import type { AiProduct } from "../types/aiProduct";

export const useAiProduct = (slug?: string) => {
  const [aiProduct, setAiProduct] = useState<AiProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  console.log(slug);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      setAiProduct(null);
      return;
    }

    let mounted = true;

    fetchCached(`aiProduct:${slug}`, () =>
      sanityClient.fetch<AiProduct | null>(aiProductBySlugQuery, { slug }),
    )
      .then((data) => {
        if (mounted) {
          setAiProduct(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (mounted) {
          setError(
            err instanceof Error ? err.message : "Failed to load Ai Product",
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
  }, [slug]);

  return { aiProduct, loading, error };
};
