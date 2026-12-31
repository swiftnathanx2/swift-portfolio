import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(160),
    tech: z.array(z.string()),
    repoUrl: z.url({ protocol: /^https$/ }).optional(),
    liveUrl: z.url({ protocol: /^https$/ }).optional(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

const achievements = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/achievements" }),
  schema: z.object({
    title: z.string(),
    issuer: z.string(),
    kind: z.enum(["award", "certificate"]),
    date: z.coerce.date(),
    url: z.url({ protocol: /^https$/ }).optional(),
  }),
});

export const collections = { projects, achievements };
