import type { PortableTextBlock, SanityImageSource } from "./blog";

type Stats = {
  label: string;
  value: string;
};

export interface CaseStudy {
  _id: string;
  title: string;
  slug: string;
  clientName?: string;
  projectType?: string;
  shortSummary?: string;
  heroImage?: SanityImageSource;
  galleryImages?: SanityImageSource[];
  industry?: string;
  projectUrl?: string;
  publishedAt: string;
  body?: PortableTextBlock[];
  challenges?: string[];
  solutions?: string[];
  stats?: Stats[];
  isPopular?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  seoImage?: SanityImageSource;
}
