import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { postTypes } from './lib/post-types';

// The CMS saves a cleared field as '' or null. Treat that as an omitted field so the build
// does not fail on it; any other value is still validated.
const blankToUndefined = (value: unknown) =>
  value === null || (typeof value === 'string' && value.trim() === '') ? undefined : value;

const optionalText = z.preprocess(blankToUndefined, z.string().min(1).optional());
const optionalDate = z.preprocess(blankToUndefined, z.coerce.date().optional());
// Public upload path only. A bare file name (CMS entry-relative) fails the build.
const optionalPostImage = z.preprocess(
  blankToUndefined,
  z
    .string()
    .regex(
      /^\/images\/posts\/[^/]+$/,
      'Must be a public path such as /images/posts/hip-replacement.jpg',
    )
    .optional(),
);

// Keep frontmatter fields in sync with the post collections in public/admin/config.yml
// (GitHub backend, not Git Gateway). One file per post, in `{locale}/{type}/`.
// The same file name links the two languages when both exist; it is not required.
const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '*/*/*.{md,mdx}' }),
  schema: z.object({
    type: z.enum(postTypes),
    title: optionalText,
    description: optionalText,
    image: optionalPostImage,
    pubDate: optionalDate,
    updatedDate: optionalDate,
    draft: z.preprocess(blankToUndefined, z.boolean().default(false)),
  }),
});

export const collections = { posts };
