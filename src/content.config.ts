import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// The words on each page: home.md, testers.md, privacy.md, support.md, updates.md (Coming next).
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Home page hero only
    headline: z.string().optional(),
    subhead: z.string().optional(),
    ctaNote: z.string().optional(),
    screenshot: z.string().optional(), // path in public/, e.g. "screenshot.png"
    video: z.string().optional(), // link to the demo video
    videoCaption: z.string().optional(),
    // Voice card beside How it works: [{ you: '...' } | { siri: '...' }]
    voiceDemo: z.array(z.object({ you: z.string().optional(), siri: z.string().optional() })).optional(),
    // Export sample section (shown after How it works once exportSample is set)
    exportTitle: z.string().optional(),
    exportIntro: z.string().optional(),
    exportSample: z.string().optional(),
    exportNote: z.string().optional(),
    updated: z.coerce.date().optional(),
  }),
});

// One Markdown file per update: src/content/updates/<slug>.md -> /updates/<slug>/
const updates = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/updates' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    version: z.string().optional(),
    build: z.string().optional(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { pages, updates };
