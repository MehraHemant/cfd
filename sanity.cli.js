// Config for the Sanity CLI (used by `npm run seed`). Reads the same .env as the website.
import { existsSync } from 'node:fs';
import { defineCliConfig } from 'sanity/cli';

for (const file of ['.env.local', '.env']) {
  if (existsSync(file)) process.loadEnvFile(file); // never overrides variables already set
}

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  },
});
