// This component goes at the TOP of every page component.
// Pass it the unique title, description, image, and URL for each page.

import { Helmet } from "react-helmet-async";
import { Profile } from "../assets/Profile.webp";

type SEOType = {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  article?: {
    publishedAt: string;
    tags: string[];
  } | null;
  schema?: any;
};

const SEO = ({
  title, // Page-specific title (e.g., "Agile Transformation Guide India")
  description, // 150-160 character summary of this page
  keywords, // Comma-separated focus keywords for this page
  image, // Full URL to the OG image for this page (1200x630px)
  url, // Full canonical URL of this page
  type = "website", // 'website' for normal pages, 'article' for blog posts
  article = null, // Pass article info for blog posts: { publishedAt, tags }
  schema = null, // JSON-LD structured data object (or array of objects)
}: SEOType) => {
  const defaultImage = Profile;
  const siteName = "Vijay Wade | Agile Expert India";
  const fullTitle = title ? `${title} | ${siteName}` : siteName;

  return (
    <Helmet>
      {/* ── Primary SEO Tags ── */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content="index, follow" />
      <meta name="author" content="Vijay Wade" />
      <meta name="geo.region" content="IN" />
      <meta name="language" content="English" />
      <link rel="canonical" href={url || "https://yourdomain.com"} />

      {/* ── Open Graph (Facebook, LinkedIn, WhatsApp) ── */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image || defaultImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content="en_IN" />

      {/* ── Article-specific tags (only for blog posts) ── */}
      {article && (
        <meta property="article:published_time" content={article.publishedAt} />
      )}
      {article && <meta property="article:author" content="Your Full Name" />}
      {article?.tags?.map((tag) => (
        <meta key={tag} property="article:tag" content={tag} />
      ))}

      {/* ── Twitter / X Card ── */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@yourhandle" />
      <meta name="twitter:creator" content="@yourhandle" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image || defaultImage} />

      {/* ── JSON-LD Structured Data ── */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(Array.isArray(schema) ? schema : [schema])}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;
