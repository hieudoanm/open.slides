export type SlideFormat = 'wide' | 'vertical';

export type Category =
  | 'Pitch'
  | 'Business'
  | 'Product'
  | 'Marketing'
  | 'Education'
  | 'Reporting'
  | 'Creative'
  | 'Events'
  | 'Finance'
  | 'Nonprofit';

export type Motif =
  | 'orbs'
  | 'grid'
  | 'waves'
  | 'mono'
  | 'editorial'
  | 'neon'
  | 'paper'
  | 'blueprint';

export interface Theme {
  background: string;
  surface: string;
  surfaceAlt: string;
  ink: string;
  muted: string;
  accent: string;
  accent2: string;
  font: string;
  displayFont: string;
  motif: Motif;
  dark: boolean;
}

export interface Stat {
  value: string;
  label: string;
  detail?: string;
}

export interface Step {
  title: string;
  detail: string;
}

export interface ComparisonItem {
  title: string;
  detail: string;
  highlight?: boolean;
}

export type SlideType =
  | 'cover'
  | 'agenda'
  | 'problem'
  | 'solution'
  | 'split'
  | 'stats'
  | 'process'
  | 'timeline'
  | 'comparison'
  | 'quote'
  | 'team'
  | 'matrix'
  | 'closing'
  | 'poster'
  | 'section'
  | 'editorial'
  | 'spotlight'
  | 'dashboard'
  | 'funnel'
  | 'lanes'
  | 'kanban'
  | 'storyboard'
  | 'gallery'
  | 'radial'
  | 'memo'
  | 'schedule'
  | 'checklist'
  | 'framework'
  | 'risk'
  | 'resources'
  | 'scorecard'
  | 'decision';

export type PosterVariant =
  'card' | 'centered' | 'cinematic' | 'split' | 'banner' | 'mosaic' | 'stacked';

export interface SlideSpec {
  type: SlideType;
  layoutId?: number;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  bullets?: string[];
  stats?: Stat[];
  steps?: Step[];
  columns?: ComparisonItem[];
  quote?: string;
  quoteBy?: string;
  notes?: string;
  visualLabel?: string;
  posterVariant?: PosterVariant;
}

export interface DeckContent {
  company: string;
  product: string;
  audience: string;
  domain?: string;
  problem: string;
  solution: string;
  differentiator: string;
  proof: string;
  opportunity: string;
  callToAction: string;
}

export interface ThemeVariant {
  id: string;
  name: string;
  description: string;
  theme: Theme;
}

export interface SlideTemplate {
  id: string;
  format: SlideFormat;
  name: string;
  tagline: string;
  description: string;
  category: Category;
  useCases: string[];
  tone: string;
  difficulty: 'Starter' | 'Polished' | 'Advanced';
  popularity: number;
  featured?: boolean;
  theme: Theme;
  themeVariants?: ThemeVariant[];
  content: DeckContent;
  slides: SlideSpec[];
}

export interface TemplateCustomization {
  themeId?: string;
  accent?: string;
  font?: string;
  displayFont?: string;
  company?: string;
  product?: string;
  audience?: string;
  callToAction?: string;
}
