export interface SanityImageSource {
  _type?: "image";
  asset?: {
    _ref?: string;
    _type?: "reference";
  };
}

export interface PortableTextSpan {
  _key: string;
  _type: "span";
  text: string;
}

export interface PortableTextBlock {
  _key: string;
  _type: "block";
  style?: string;
  children?: PortableTextSpan[];
}

export interface Blog {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  subject?: string;
  tags?: string[];
  category?: string[];
  mainImage?: SanityImageSource;
  publishedAt: string;
  body?: PortableTextBlock[];
  isPopular?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  seoImage?: SanityImageSource;
}
