
import { sanityClient } from "../lib/sanityClient";
import { aiProductBySlugQuery } from "../lib/queries";
import useSWR from "swr";


export const useAiProduct = (slug?:string) => {

  const fetcher = () =>
    sanityClient.fetch(aiProductBySlugQuery,{slug})

  const { data, error, isLoading } = useSWR(`aiProduct:${slug}`,fetcher)

  return {
    aiProduct: data || [],
    loading: isLoading,
    error: error?.message || null
  };
}

