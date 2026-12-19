import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const regionEnum = z.enum(['shoulder', 'elbow', 'wrist-hand']);

const conditions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/conditions' }),
  schema: z.object({
    title: z.string(),
    region: regionEnum,
    summary: z.string(),
    keySymptoms: z.array(z.string()),
    typicalTreatments: z.array(z.string()),
    relatedProcedures: z.array(z.string()).optional(),
    relatedRehab: z.array(z.string()).optional(),
    order: z.number().default(10),
  }),
});

const procedures = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/procedures' }),
  schema: z.object({
    title: z.string(),
    region: regionEnum,
    category: z.enum(['Arthroscopic Surgery', 'Open Surgery', 'Joint Replacement', 'Non-Surgical']),
    summary: z.string(),
    anaesthetic: z.string(),
    hospitalStay: z.string(),
    slingOrSplint: z.string(),
    returnToDriving: z.string(),
    returnToDeskWork: z.string(),
    relatedRehab: z.string().optional(),
    order: z.number().default(10),
  }),
});

const rehab = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/rehab' }),
  schema: z.object({
    title: z.string(),
    region: regionEnum,
    type: z.enum(['Post-Operative Protocol', 'Non-Operative Programme']),
    summary: z.string(),
    slingDuration: z.string(),
    expectedRecovery: z.string(),
    phases: z.array(
      z.object({
        name: z.string(),
        timeframe: z.string(),
        goals: z.array(z.string()),
        precautions: z.array(z.string()),
      })
    ),
    order: z.number().default(10),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    category: z.enum([
      'Shoulder Conditions',
      'Elbow Conditions',
      'Hand and Wrist Conditions',
      'Surgical & Recovery Guides',
    ]),
    regionSlug: z.enum([
      'shoulder-conditions',
      'elbow-conditions',
      'hand-and-wrist-conditions',
      'recovery-guides',
    ]),
    summary: z.string(),
    readTime: z.string().default('4 min read'),
    order: z.number().default(50),
  }),
});

export const collections = { conditions, procedures, rehab, articles };
