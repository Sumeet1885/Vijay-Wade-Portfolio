export const blogSchema = {
  name: 'blog',
  title: 'Blog',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: (Rule: any) => Rule.required() },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title', maxLength: 96 }, validation: (Rule: any) => Rule.required() },
    { name: 'excerpt', title: 'Excerpt', type: 'text' },
    { name: 'mainImage', title: 'Main image', type: 'image', options: { hotspot: true } },
    { name: 'publishedAt', title: 'Published at', type: 'datetime', validation: (Rule: any) => Rule.required() },
    { name: 'body', title: 'Body', type: 'array', of: [{ type: 'block' }] },
    { name: 'isPopular', title: 'Popular', type: 'boolean', initialValue: false },
    { name: 'seoTitle', title: 'SEO title', type: 'string' },
    { name: 'seoDescription', title: 'SEO description', type: 'text' },
    { name: 'seoImage', title: 'SEO image', type: 'image', options: { hotspot: true } },
  ],
};
