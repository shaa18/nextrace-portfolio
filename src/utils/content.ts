export const STATUS_META = {
  completed: {
    label: 'Completed',
    ink: 'var(--status-done-ink)',
    bg: 'var(--status-done-bg)',
    dot: 'var(--status-done-dot)',
  },
  experiment: {
    label: 'Experiment',
    ink: 'var(--status-exp-ink)',
    bg: 'var(--status-exp-bg)',
    dot: 'var(--status-exp-dot)',
  },
  'in-progress': {
    label: 'In Progress',
    ink: 'var(--status-wip-ink)',
    bg: 'var(--status-wip-bg)',
    dot: 'var(--status-wip-dot)',
  },
  scoping: {
    label: 'Details Pending',
    ink: 'var(--ink-secondary)',
    bg: 'var(--bg-inset)',
    dot: 'var(--rule-strong)',
  },
} as const;

export const OWNERSHIP_LABELS = {
  personal: 'Personal Project',
  professional: 'Professional Experience',
  academic: 'Academic Work',
} as const;

export const CAPABILITY_STATE_META = {
  implemented: {
    label: 'Implemented',
    ink: 'var(--status-done-ink)',
    bg: 'var(--status-done-bg)',
  },
  'partially-implemented': {
    label: 'Partially Implemented',
    ink: 'var(--status-wip-ink)',
    bg: 'var(--status-wip-bg)',
  },
  planned: {
    label: 'Planned',
    ink: 'var(--ink-secondary)',
    bg: 'var(--bg-inset)',
  },
  'under-exploration': {
    label: 'Under Exploration',
    ink: 'var(--status-exp-ink)',
    bg: 'var(--status-exp-bg)',
  },
} as const;

export const SKILL_TIER_META = {
  'hands-on': {
    label: 'Hands-on',
    code: 'TIER 01',
    accent: 'var(--status-done-ink)',
  },
  'working-knowledge': {
    label: 'Working knowledge',
    code: 'TIER 02',
    accent: 'var(--accent-blue)',
  },
  'currently-learning': {
    label: 'Currently learning',
    code: 'TIER 03',
    accent: 'var(--accent-orange-ink)',
  },
  'pending-confirmation': {
    label: 'Tier pending confirmation',
    code: 'PENDING',
    accent: 'var(--ink-secondary)',
  },
} as const;

export const DOMAIN_ACCENT = {
  'Cloud & DevOps': 'var(--accent-blue)',
  'AI & Machine Learning': 'var(--accent-orange)',
  'Enterprise Networking': 'var(--ink-primary)',
  Security: 'var(--status-done-dot)',
  'Backend & Software Systems': 'var(--domain-backend-accent)',
} as const;

export const NOTE_CATEGORY_LABELS = {
  prd: 'PRDs',
  'case-study': 'Case Studies',
  'technical-research': 'Technical Research',
  'solution-blueprint': 'Solution Blueprints',
} as const;

export const NOTE_CATEGORY_DESCRIPTIONS = {
  prd: 'Product requirements documents — user needs, scope, priorities, success metrics & release criteria.',
  'case-study': 'Independent problem investigations, research, architecture reasoning & proposed solutions.',
  'technical-research': 'Deep dives across AI/ML, Cloud, DevOps/SRE, Enterprise Networking, Security & Software.',
  'solution-blueprint': 'Proposed technical architectures, workflows, implementation roadmaps & trade-offs.',
} as const;

export const MILESTONE_TYPE_LABELS = {
  experience: 'Experience',
  education: 'Education',
  certification: 'Certification',
  achievement: 'Achievement',
  learning: 'Learning Milestone',
} as const;

export function formatEditorialDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function formatMonthYear(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
  }).format(date);
}

export function estimateReadingMinutes(markdownBody: string): number {
  const words = markdownBody
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`|[\]()-]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 210));
}

export function domainSlug(domain: string): string {
  return domain
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
