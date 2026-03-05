import type { PortableTextBlock, SanityImageSource } from "./blog";

export interface AiProduct {
  _id: string;
  title: string;
  slug: string;
  productName?: string;
  productType?: string;
  productPurpose?: string;
  shortSummary?: string;
  heroImage?: SanityImageSource;
  galleryImages?: SanityImageSource[];
  technologiesUsed?: string[];
  productUrl?: string;
  publishedAt: string;
  body?: PortableTextBlock[];
  challenges?: string[];
  solutions?: string[];
  isPopular?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  seoImage?: SanityImageSource;
}
