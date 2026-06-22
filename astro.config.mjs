// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import node from '@astrojs/node';
import sentry from '@sentry/astro';
import spotlightjs from '@spotlightjs/astro';
import { storyblok } from '@storyblok/astro';

const { STORYBLOK_TOKEN } = loadEnv(process.env.NODE_ENV || '', process.cwd(), '');
const isDev = process.env.NODE_ENV !== 'production';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  adapter: node({ mode: 'standalone' }),

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    react(),
    mdx(),

    // --- Spotlight (Sentry dev overlay) — DEV ONLY, never shipped to production ---
    ...(isDev
      ? [
          sentry({ sourceMapsUploadOptions: { enabled: false } }),
          spotlightjs(),
        ]
      : []),

    // --- Storyblok headless CMS — only active once a token is configured ---
    ...(STORYBLOK_TOKEN
      ? [
          storyblok({
            accessToken: STORYBLOK_TOKEN,
            apiOptions: { region: 'eu' },
            components: {
              page: 'storyblok/Page',
              blogPost: 'storyblok/BlogPost',
              docArticle: 'storyblok/DocArticle',
              jobRole: 'storyblok/JobRole',
              featureCategory: 'storyblok/FeatureCategory',
            },
          }),
        ]
      : []),
  ],
});
