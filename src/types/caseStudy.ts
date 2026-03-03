import type { PortableTextBlock, SanityImageSource } from "./blog";

export interface CaseStudy {
  _id: string;
  title: string;
  slug: string;
  clientName?: string;
  projectType?: string;
  shortSummary?: string;
  heroImage?: SanityImageSource;
  galleryImages?: SanityImageSource[];
  technologiesUsed?: string[];
  projectUrl?: string;
  publishedAt: string;
  body?: PortableTextBlock[];
  challenges?: string[];
  solutions?: string[];
  isPopular?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  seoImage?: SanityImageSource;
}
