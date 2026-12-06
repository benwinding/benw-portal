import { z } from "zod";

const imageListSchema = z.array(z.string().trim().min(1));

export const projectSchema = z
  .object({
    slug: z.string().trim().min(1),
    name: z.string().trim().min(1),
    year: z.number().int(),
    priority: z.number().optional(),
    tags: z.array(z.string().trim().min(1)).min(1),
    description: z.string().trim().min(1),
    article_link: z.string().optional(),
    code_link: z.string().optional(),
    deploy_link: z.string().optional(),
    presentation_link: z.string().optional(),
    thumbnail: z.string().trim().min(1),
    gallery: imageListSchema.optional(),
    preview_images: imageListSchema.optional(),
    galleries: z.record(z.string(), imageListSchema).optional(),
    gallery_descriptions: z.record(z.string(), z.string()).optional(),
    tools: z.array(z.string()).optional(),
    icons: z.array(z.string()).optional(),
    open_same_page: z.boolean().optional(),
    wip: z.boolean().optional(),
  })
  .strict();

type InferredProject = z.infer<typeof projectSchema>;

type RequiredKeys<T, K extends keyof T> = T & { [P in K]-?: NonNullable<T[P]> };

// strictNullChecks is disabled in this repo, which makes zod infer every key as
// optional. Restore the fields that are genuinely required.
export type Project = RequiredKeys<
  InferredProject,
  "slug" | "name" | "year" | "tags" | "description" | "thumbnail"
>;
