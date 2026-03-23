
import { sanityClient } from "../lib/sanityClient";
import { aiProductQuery, popularaiProductQuery } from "../lib/queries";

import type { AiProduct } from "../types/aiProduct";
import useSWR from "swr";

interface UseAiProductResult {
  aiProducts: AiProduct[];
  loading: boolean;
  error: string | null;
}

export const useAiProducts = (page = 1, pageSize = 6) => {
  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  const fetcher = () =>
    sanityClient.fetch(aiProductQuery, { start, end });

  const { data, error, isLoading } = useSWR(
    `aiProduct:${start}:${end}`,
    fetcher
  );

  return {
    aiProducts: data || [],
    loading: isLoading,
    error: error?.message || null
  };
};


export const usePopularAiProducts = ():UseAiProductResult => {

  const fetcher = () =>
    sanityClient.fetch(popularaiProductQuery);

  const { data, error, isLoading } = useSWR(
    `aiProduct:popular`,
    fetcher
  );

  return {
    aiProducts: data || [],
    loading: isLoading,
    error: error?.message || null
  };
};

