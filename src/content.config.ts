import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      org: z.string(),
      role: z.string(),
      kind: z.enum(['job', 'education']),
      start: z.string().regex(/^\d{4}(-\d{2})?$/),
      end: z.string().regex(/^\d{4}(-\d{2})?$/).optional(), // omitted = present
      location: z.string().optional(),
      country: z.enum(['ES', 'NL', 'GB']),
      url: z.url().optional(),
      logo: image().optional(),
      initials: z.string().optional(), // badge text when there is no logo file
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    icon: z.enum(['flask', 'microscope', 'workflow', 'bot', 'phone']),
    tags: z.array(z.string()),
    order: z.number(),
    url: z.url().optional(),
    linkLabel: z.string().optional(),
    note: z.string().optional(),
  }),
});

const publications = defineCollection({
  loader: file('./src/data/publications.yaml'),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    venue: z.string(),
    year: z.number(),
    doi: z.string().regex(/^10\.\d{4,9}\/\S+$/),
  }),
});

const certificates = defineCollection({
  loader: file('./src/data/certificates.yaml'),
  schema: ({ image }) => z.object({ title: z.string(), issuer: z.string(), logo: image().optional() }),
});

export const collections = { work, projects, publications, certificates };
