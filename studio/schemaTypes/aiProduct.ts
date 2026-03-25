export const aiProductSchema = {
  name: "aiProduct",
  title: "Ai Product",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule: any) => Rule.required(),
    },
    { name: "productName", title: "Product name", type: "string" },
    { name: "productType", title: "Product type", type: "string" },
    { name: "productPurpose", title: "Product Purpose", type: "string" },
    { name: "shortSummary", title: "Short summary", type: "text" },
    {
      name: "heroImage",
      title: "Hero image",
      type: "image",
      description:
        "Image must have a 3:2 aspect ratio (e.g. 1200x800, 1500x1000)",
      options: {
        hotspot: true,
      },
      validation: (Rule) =>
        Rule.custom(async (value, context) => {
          if (!value?.asset?._ref) return true;

          const client = context.getClient({ apiVersion: "2023-01-01" });

          const asset = await client.fetch(
            `*[_id == $id][0]{metadata{dimensions}}`,
            { id: value.asset._ref },
          );

          const { width, height } = asset.metadata.dimensions;

          const ratio = width / height;

          if (Math.abs(ratio - 3 / 2) > 0.01) {
            return "Image must have a 3:2 aspect ratio (e.g. 1200x800, 1500x1000)";
          }

          return true;
        }),
    },
    {
      name: "galleryImages",
      title: "Gallery images",
      type: "array",
      of: [{ type: "image" }],
    },
    {
      name: "technologiesUsed",
      title: "Technologies used",
      type: "array",
      of: [{ type: "string" }],
    },
    { name: "productUrl", title: "Product URL", type: "url" },
    {
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
      validation: (Rule: any) => Rule.required(),
    },
    { name: "body", title: "Body", type: "array", of: [{ type: "block" }] },
    {
      name: "challenges",
      title: "Challenges Faced",
      type: "array",
      of: [{ type: "string" }],
    },
    {
      name: "solutions",
      title: "Solutions Proposed",
      type: "array",
      of: [{ type: "string" }],
    },
    {
      name: "isPopular",
      title: "Popular",
      type: "boolean",
      initialValue: false,
    },
    { name: "seoTitle", title: "SEO title", type: "string" },
    { name: "seoDescription", title: "SEO description", type: "text" },
    {
      name: "seoImage",
      title: "SEO image",
      type: "image",
      options: { hotspot: true },
    },
  ],
};
