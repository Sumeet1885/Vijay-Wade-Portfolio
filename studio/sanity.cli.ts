import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || '6alh2clz',
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
});
