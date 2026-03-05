export const BLOG_FIELDS = `{
  _id,
  title,
  "slug": slug.current,
  excerpt,
  subject,
  tags,
  category,
  mainImage,
  publishedAt,
  body,
  isPopular,
  seoTitle,
  seoDescription,
  seoImage
}`;

export const CASE_STUDY_FIELDS = `{
  _id,
  title,
  "slug": slug.current,
  clientName,
  projectType,
  shortSummary,
  heroImage,
  galleryImages,
  industry,
  projectUrl,
  publishedAt,
  body,
  challenges,
  solutions,
  stats,
  isPopular,
  seoTitle,
  seoDescription,
  seoImage
}`;

export const AI_PRODUCT_FIELDS = `{
  _id,
  title,
  "slug": slug.current,
  productName,
  productType,
  productPurpose,
  shortSummary,
  heroImage,
  galleryImages,
  technologiesUsed,
  productUrl,
  publishedAt,
  body,
  challenges,
  solutions,
  isPopular,
  seoTitle,
  seoDescription,
  seoImage
}`;

export const blogsQuery = `*[_type == "blog"] | order(publishedAt desc)[$start...$end] ${BLOG_FIELDS}`;
export const blogBySlugQuery = `*[_type == "blog" && slug.current == $slug][0] ${BLOG_FIELDS}`;
export const popularBlogsQuery = `*[_type == "blog" && isPopular == true] | order(publishedAt desc)[0...3] ${BLOG_FIELDS}`;

export const caseStudiesQuery = `*[_type == "caseStudy"] | order(publishedAt desc)[$start...$end] ${CASE_STUDY_FIELDS}`;
export const caseStudyBySlugQuery = `*[_type == "caseStudy" && slug.current == $slug][0] ${CASE_STUDY_FIELDS}`;
export const popularCaseStudiesQuery = `*[_type == "caseStudy" && isPopular == true] | order(publishedAt desc)[0...3] ${CASE_STUDY_FIELDS}`;

export const aiProductQuery = `*[_type == "aiProduct"] | order(publishedAt desc)[$start...$end] ${AI_PRODUCT_FIELDS}`;
export const aiProductBySlugQuery = `*[_type == "aiProduct" && slug.current == $slug][0] ${AI_PRODUCT_FIELDS}`;
export const popularaiProductQuery = `*[_type == "aiProduct" && isPopular == true] | order(publishedAt desc)[0...3] ${AI_PRODUCT_FIELDS}`;
