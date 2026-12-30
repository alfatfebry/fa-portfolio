import z from "zod";

const text = (max: number) => z.string().trim().min(1, 'required').max(max);
const optionalUrl = z.string().trim().url('Must be valid URL').nullable();

export const projectInputSchema = z.object({
  slug: z
    .string().trim().min(2, 'To short').max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      'Use lowercase letters, numbers, and hyphens only',),
      titleEn: text(120),
      titleId: text(120),
      categoryEn: text(80),
      categoryId: text(80),
      summaryEn: text(300),
      summaryId: text(300),
      contentEn: z.string().trim().max(20000).nullable(),
      contentId: z.string().trim().max(20000).nullable(),
      image: z.string().trim().min(1).nullable(),
      stack: z.array(z.string().trim().min(1).max(40)).max(20),
      repoUrl: optionalUrl,
      liveUrl: optionalUrl,
      sortOrder: z.number().int().min(0).max(9999),
      isPublished: z.boolean(),
      
});

export type ProjectInput = z.infer<typeof projectInputSchema>