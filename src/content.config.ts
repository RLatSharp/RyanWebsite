import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Each project is one Markdown file in src/content/projects.
// To add a project, copy an existing file and change the front matter.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['game', 'software']),
    summary: z.string(),
    status: z.string(),
    role: z.string(),
    stack: z.array(z.string()),
    order: z.number().default(0),
    links: z
      .array(z.object({ label: z.string(), href: z.string().url() }))
      .default([]),
    // Optional screenshot in public/, e.g. "/images/hook-and-shoot.png"
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

export const collections = { projects };
