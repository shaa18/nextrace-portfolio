import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const DOMAINS = [
  'Cloud & DevOps',
  'AI & Machine Learning',
  'Enterprise Networking',
  'Security',
  'Backend & Software Systems',
] as const;

export const PROJECT_STATUSES = ['completed', 'experiment', 'in-progress', 'scoping'] as const;

export const CAPABILITY_STATES = [
  'implemented',
  'partially-implemented',
  'planned',
  'under-exploration',
] as const;

export const SKILL_TIERS = [
  'hands-on',
  'working-knowledge',
  'currently-learning',
  'pending-confirmation',
] as const;

export const NOTE_CATEGORIES = [
  'prd',
  'case-study',
  'technical-research',
  'solution-blueprint',
] as const;

export const MILESTONE_TYPES = [
  'experience',
  'education',
  'certification',
  'achievement',
  'learning',
] as const;

const profile = defineCollection({
  loader: glob({ pattern: '**/*.{json,yaml,yml}', base: './src/content/profile' }),
  schema: z.object({
    siteName: z.string(),
    name: z.string(),
    roleLine: z.string(),
    location: z.string().optional(),
    revisionLabel: z.string().optional(),
    headline: z.string(),
    supportingStatement: z.string(),
    introParagraphs: z.array(z.string()),
    positioningAreas: z.array(
      z.object({
        title: z.string(),
        focus: z.string(),
      })
    ),
    approachSteps: z.array(
      z.object({
        index: z.string(),
        title: z.string(),
        description: z.string(),
      })
    ),
    currentExplorations: z.array(
      z.object({
        id: z.string(),
        topic: z.string(),
        domain: z.string(),
        question: z.string(),
        status: z.enum(PROJECT_STATUSES),
      })
    ),
    skillGroups: z
      .array(
        z.object({
          tier: z.enum(SKILL_TIERS),
          description: z.string(),
          skills: z.array(
            z.object({
              name: z.string(),
              domain: z.string(),
            })
          ),
        })
      )
      .default([]),
    links: z.object({
      github: z.string().url().or(z.literal('')),
      linkedin: z.string().url().or(z.literal('')),
      email: z.string().email().or(z.literal('')),
      resumePath: z.string().optional(),
    }),
    isTemplatePlaceholder: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml,json}', base: './src/content/projects' }),
  schema: z.object({
    code: z.string(),
    title: z.string(),
    domain: z.enum(DOMAINS),
    problem: z.string(),
    summary: z.string().optional(),
    seoDescription: z.string().optional(),
    capabilities: z
      .array(
        z.object({
          label: z.string(),
          state: z.enum(CAPABILITY_STATES),
        })
      )
      .default([]),
    missingEvidence: z.array(z.string()).default([]),
    technologies: z.array(z.string()).default([]),
    status: z.enum(PROJECT_STATUSES),
    visibility: z.enum(['active', 'hidden', 'archived']).default('active'),
    ownership: z.enum(['personal', 'professional', 'academic']).optional(),
    featured: z.boolean().default(false),
    featuredCaseStudy: z.boolean().default(false),
    order: z.number().default(100),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    caseStudySlug: z.string().optional(),
    repositoryUrl: z.string().url().or(z.literal('')).optional(),
    liveUrl: z.string().url().or(z.literal('')).optional(),
    diagramKind: z
      .enum(['pipeline', 'mesh', 'ml-loop', 'shield', 'distributed', 'none'])
      .default('pipeline'),
    isTemplatePlaceholder: z.boolean().default(false),
  }),
});

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    projectSlug: z.string(),
    subtitle: z.string(),
    statusNote: z.string(),
    role: z.string().optional(),
    timeframe: z.string().optional(),
    readingScope: z.string().optional(),
    keyTakeaway: z.string().optional(),
    constraints: z
      .array(
        z.object({
          label: z.string(),
          detail: z.string(),
          kind: z.enum(['technical', 'operational', 'resource', 'security']).default('technical'),
        })
      )
      .default([]),
    alternatives: z
      .array(
        z.object({
          approach: z.string(),
          strengths: z.string(),
          weaknesses: z.string(),
          verdict: z.enum(['selected', 'rejected', 'deferred']),
        })
      )
      .default([]),
    decisions: z
      .array(
        z.object({
          decision: z.string(),
          rationale: z.string(),
          tradeoff: z.string(),
          revisitWhen: z.string().optional(),
        })
      )
      .default([]),
    timeline: z
      .array(
        z.object({
          phase: z.string(),
          period: z.string(),
          summary: z.string(),
        })
      )
      .default([]),
    workflowSteps: z
      .array(
        z.object({
          step: z.string(),
          label: z.string(),
          detail: z.string(),
        })
      )
      .default([]),
    isTemplatePlaceholder: z.boolean().default(false),
  }),
});

const fieldNotes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/field-notes' }),
  schema: z.object({
    code: z.string().optional(),
    title: z.string(),
    summary: z.string(),
    category: z.enum(NOTE_CATEGORIES),
    tags: z.array(z.string()).default([]),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    readingTime: z.number().int().positive().optional(),
    coverImage: z.string().optional(),
    relatedProjects: z.array(z.string()).default([]),
    contentLabel: z.string().optional(),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    isTemplatePlaceholder: z.boolean().default(false),
  }),
});

const milestones = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml,json}', base: './src/content/milestones' }),
  schema: z.object({
    type: z.enum(MILESTONE_TYPES),
    title: z.string(),
    organization: z.string(),
    location: z.string().optional(),
    dateStart: z.string(),
    dateEnd: z.string().optional(),
    context: z.string(),
    takeaways: z.array(z.string()).default([]),
    skills: z.array(z.string()).default([]),
    verificationUrl: z.string().url().or(z.literal('')).optional(),
    order: z.number().default(100),
    isTemplatePlaceholder: z.boolean().default(false),
  }),
});

export const collections = {
  profile,
  projects,
  caseStudies,
  fieldNotes,
  milestones,
};
