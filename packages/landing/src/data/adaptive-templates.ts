import type {
  Category,
  DeckContent,
  Motif,
  SlideSpec,
  SlideTemplate,
  SlideType,
  Theme,
} from '@/types';

const fontStack = (font: string) => `${font}, Inter, Arial, sans-serif`;

function theme(
  background: string,
  surface: string,
  surfaceAlt: string,
  ink: string,
  muted: string,
  accent: string,
  accent2: string,
  font: string,
  displayFont: string,
  motif: Motif,
  dark = false
): Theme {
  return {
    background,
    surface,
    surfaceAlt,
    ink,
    muted,
    accent,
    accent2,
    font: fontStack(font),
    displayFont: fontStack(displayFont),
    motif,
    dark,
  };
}

function content(
  company: string,
  product: string,
  audience: string,
  domain: string,
  outcome: string,
  callToAction: string
): DeckContent {
  return {
    company,
    product,
    audience,
    domain,
    problem: `Important ${domain} work slows down when context, ownership, and evidence live in different places.`,
    solution: `A complete ${domain} narrative that connects the current state, recommended response, proof, and next decision.`,
    differentiator: `Purpose-built slide architecture for ${domain}, with layouts designed around decisions rather than decorative filler.`,
    proof: `Use the built-in operating metrics, examples, ownership model, and audience voice to make the recommendation concrete.`,
    opportunity: outcome,
    callToAction,
  };
}

interface BlueprintOptions {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: Category;
  useCases: string[];
  tone: string;
  difficulty: SlideTemplate['difficulty'];
  popularity: number;
  featured?: boolean;
  theme: Theme;
  content: DeckContent;
}

function blueprint(options: BlueprintOptions): SlideTemplate {
  return { ...options, format: 'wide', slides: [] };
}

const additionalBlueprints: SlideTemplate[] = [
  blueprint({
    id: 'sales-pursuit',
    name: 'Sales Pursuit',
    tagline: 'Enterprise deal strategy',
    description:
      'A complete pursuit deck for qualification, stakeholder alignment, proof, risk, commercial strategy, and mutual next steps.',
    category: 'Business',
    useCases: ['Enterprise sales', 'Deal review', 'Mutual close plan'],
    tone: 'Confident, commercial, precise',
    difficulty: 'Advanced',
    popularity: 96,
    theme: theme(
      '#07111F',
      '#0D1B2E',
      '#17283F',
      '#F5F8FF',
      '#91A0BA',
      '#3B82F6',
      '#F59E0B',
      'Inter',
      'Archivo',
      'neon',
      true
    ),
    content: content(
      'Pursuit OS',
      'A rigorous enterprise pursuit narrative',
      'Buying committees and revenue leadership',
      'enterprise sales',
      'Advance a complex opportunity with evidence, consensus, and an explicit close plan.',
      'Approve the mutual close plan and confirm the next stakeholder workshop.'
    ),
  }),
  blueprint({
    id: 'customer-success-review',
    name: 'Customer Success Review',
    tagline: 'Renewal-ready value story',
    description:
      'A customer-facing operating review that connects adoption, outcomes, risks, roadmap, expansion, and renewal decisions.',
    category: 'Business',
    useCases: ['QBR', 'Renewal review', 'Customer health'],
    tone: 'Trusted, outcome-led, practical',
    difficulty: 'Polished',
    popularity: 94,
    theme: theme(
      '#F3FAF8',
      '#FFFFFF',
      '#DDF0EA',
      '#17322E',
      '#607A74',
      '#008C76',
      '#F2A93B',
      'Inter',
      'Public Sans',
      'grid'
    ),
    content: content(
      'Outcome Grid',
      'A customer value operating review',
      'Customer executives and success teams',
      'customer success',
      'Turn adoption data into a renewal-ready story about realized and future value.',
      'Confirm the renewal path, success milestones, and expansion pilot.'
    ),
  }),
  blueprint({
    id: 'research-readout',
    name: 'Research Readout',
    tagline: 'Evidence to product direction',
    description:
      'A synthesis deck for interviews, observations, themes, confidence, opportunity sizing, and research-backed recommendations.',
    category: 'Product',
    useCases: ['User research', 'Discovery readout', 'Insight synthesis'],
    tone: 'Curious, rigorous, human',
    difficulty: 'Polished',
    popularity: 92,
    theme: theme(
      '#F8F5FF',
      '#FFFFFF',
      '#E8DFFA',
      '#2D2343',
      '#736985',
      '#6D28D9',
      '#D946EF',
      'Inter',
      'Fraunces',
      'editorial'
    ),
    content: content(
      'Signal Atlas',
      'A research synthesis that preserves nuance',
      'Product, design, and research teams',
      'user research',
      'Convert scattered observations into confident product direction without flattening the human story.',
      'Approve the recommended opportunity area and the next discovery sprint.'
    ),
  }),
  blueprint({
    id: 'crisis-response-brief',
    name: 'Crisis Response Brief',
    tagline: 'Fast alignment under pressure',
    description:
      'A command-center deck for incident facts, impact, decision ownership, communications, risk, and time-bound recovery.',
    category: 'Business',
    useCases: [
      'Incident response',
      'Crisis communications',
      'Operational escalation',
    ],
    tone: 'Calm, direct, controlled',
    difficulty: 'Advanced',
    popularity: 91,
    theme: theme(
      '#160B0D',
      '#261116',
      '#3A1B22',
      '#FFF7F5',
      '#C59AA0',
      '#EF4444',
      '#F97316',
      'Inter',
      'Barlow Condensed',
      'neon',
      true
    ),
    content: content(
      'Northline Response',
      'A controlled crisis alignment system',
      'Executives, incident commanders, and communications leads',
      'crisis response',
      'Create one factual operating picture so the organization can act quickly and communicate consistently.',
      'Approve the response posture, owner assignments, and next update cadence.'
    ),
  }),
  blueprint({
    id: 'hiring-plan',
    name: 'Hiring Plan',
    tagline: 'Capacity with evidence',
    description:
      'A workforce planning deck for demand, capability gaps, hiring sequence, compensation, funnel health, and decision gates.',
    category: 'Business',
    useCases: ['Headcount planning', 'Recruiting review', 'Workforce strategy'],
    tone: 'Analytical, fair, decisive',
    difficulty: 'Polished',
    popularity: 89,
    theme: theme(
      '#F5F8EF',
      '#FFFFFF',
      '#E4EDCF',
      '#24311F',
      '#69785F',
      '#4D7C0F',
      '#D97706',
      'Inter',
      'IBM Plex Sans',
      'paper'
    ),
    content: content(
      'Capacity Studio',
      'A transparent workforce investment plan',
      'People leaders, finance partners, and executives',
      'workforce planning',
      'Tie every hiring request to customer demand, capability gaps, budget, and measurable operating leverage.',
      'Approve the prioritized hiring sequence and recruiting operating cadence.'
    ),
  }),
  blueprint({
    id: 'onboarding-journey',
    name: 'Onboarding Journey',
    tagline: 'Time-to-value made visible',
    description:
      'A journey deck for activation, milestones, enablement, handoffs, friction, ownership, and measurable first value.',
    category: 'Education',
    useCases: [
      'Customer onboarding',
      'Employee onboarding',
      'Implementation planning',
    ],
    tone: 'Welcoming, structured, practical',
    difficulty: 'Starter',
    popularity: 88,
    theme: theme(
      '#F0F8FF',
      '#FFFFFF',
      '#D9EBFA',
      '#17304A',
      '#637B95',
      '#0284C7',
      '#14B8A6',
      'Inter',
      'Public Sans',
      'blueprint'
    ),
    content: content(
      'First Mile',
      'A guided onboarding journey system',
      'Implementation teams and new customer stakeholders',
      'onboarding',
      'Shorten time-to-value by making every milestone, handoff, dependency, and proof point visible.',
      'Approve the onboarding path and assign milestone owners.'
    ),
  }),
  blueprint({
    id: 'partnership-proposal',
    name: 'Partnership Proposal',
    tagline: 'A shared-value alliance case',
    description:
      'A partner-facing proposal for market logic, complementary strengths, operating model, incentives, risk, and launch governance.',
    category: 'Pitch',
    useCases: [
      'Strategic partnerships',
      'Channel alliances',
      'Co-marketing proposals',
    ],
    tone: 'Collaborative, ambitious, concrete',
    difficulty: 'Polished',
    popularity: 87,
    theme: theme(
      '#F6F4FF',
      '#FFFFFF',
      '#E4DFFC',
      '#251E46',
      '#716A8B',
      '#5B4FD8',
      '#00A88F',
      'Inter',
      'Space Grotesk',
      'waves'
    ),
    content: content(
      'Alliance Frame',
      'A partnership proposal built around shared value',
      'Partner executives and corporate development teams',
      'partnership development',
      'Move from abstract synergy to a concrete operating model with aligned incentives and measurable launch milestones.',
      'Approve the partnership pilot scope and joint working group.'
    ),
  }),
  blueprint({
    id: 'product-requirements-brief',
    name: 'Product Requirements Brief',
    tagline: 'Scope shaped by evidence',
    description:
      'A PRD-style deck for user needs, requirements, scope boundaries, dependencies, analytics, risk, and delivery decisions.',
    category: 'Product',
    useCases: ['PRD review', 'Scope alignment', 'Feature kickoff'],
    tone: 'Precise, practical, evidence-led',
    difficulty: 'Advanced',
    popularity: 86,
    theme: theme(
      '#F3F6F8',
      '#FFFFFF',
      '#E0E7ED',
      '#17242E',
      '#627380',
      '#2563EB',
      '#14B8A6',
      'Inter',
      'Aptos Display',
      'grid'
    ),
    content: content(
      'Spec Room',
      'A decision-ready product requirements narrative',
      'Product, engineering, design, and data teams',
      'product definition',
      'Align the team on user value, explicit scope, measurable outcomes, and delivery risk before build starts.',
      'Approve the scope boundary, success metrics, and delivery sequence.'
    ),
  }),
  blueprint({
    id: 'design-review',
    name: 'Design Review',
    tagline: 'Critique with a decision frame',
    description:
      'A design critique deck for principles, user evidence, concept comparison, system implications, accessibility, and direction.',
    category: 'Creative',
    useCases: ['Design critique', 'Concept review', 'Design system decisions'],
    tone: 'Taste-led, candid, constructive',
    difficulty: 'Advanced',
    popularity: 85,
    theme: theme(
      '#101014',
      '#1A1A22',
      '#282832',
      '#FAF7FF',
      '#A8A3B8',
      '#EC4899',
      '#8B5CF6',
      'Inter',
      'Clash Display',
      'mono',
      true
    ),
    content: content(
      'Form Field',
      'A design review that turns taste into decisions',
      'Design leaders, product partners, and researchers',
      'design decision-making',
      'Evaluate concepts against user evidence, system coherence, craft quality, and implementation cost.',
      'Select the direction to refine and define the next critique milestone.'
    ),
  }),
  blueprint({
    id: 'engineering-execution-plan',
    name: 'Engineering Execution Plan',
    tagline: 'Technical delivery without ambiguity',
    description:
      'A delivery deck for architecture context, milestones, dependencies, quality gates, operational risk, staffing, and launch readiness.',
    category: 'Product',
    useCases: [
      'Engineering planning',
      'Technical program review',
      'Launch readiness',
    ],
    tone: 'Systematic, direct, accountable',
    difficulty: 'Advanced',
    popularity: 84,
    theme: theme(
      '#071318',
      '#0D2028',
      '#17343F',
      '#EDFBFF',
      '#8FAEBA',
      '#22D3EE',
      '#A3E635',
      'Inter',
      'IBM Plex Sans',
      'blueprint',
      true
    ),
    content: content(
      'Buildline',
      'A transparent engineering execution system',
      'Engineering leadership and cross-functional partners',
      'technical delivery',
      'Make dependencies, quality gates, operational risk, and ownership visible before commitments harden.',
      'Approve the delivery sequence, staffing model, and launch readiness gates.'
    ),
  }),
  blueprint({
    id: 'security-governance-review',
    name: 'Security Governance Review',
    tagline: 'Risk, control, accountability',
    description:
      'A governance deck for threat context, control maturity, exceptions, incident learning, investment, ownership, and audit readiness.',
    category: 'Reporting',
    useCases: ['Security review', 'Risk committee', 'Compliance posture'],
    tone: 'Sober, rigorous, accountable',
    difficulty: 'Advanced',
    popularity: 83,
    theme: theme(
      '#0D1110',
      '#16201D',
      '#24332E',
      '#F1FFF8',
      '#94AA9F',
      '#22C55E',
      '#FACC15',
      'Inter',
      'IBM Plex Sans',
      'mono',
      true
    ),
    content: content(
      'Control Plane',
      'A security posture and governance narrative',
      'Security leaders, auditors, and risk committees',
      'security governance',
      'Connect threat exposure, control maturity, residual risk, and accountable remediation investment.',
      'Approve the control roadmap, exception decisions, and reporting cadence.'
    ),
  }),
  blueprint({
    id: 'budget-scenario-planner',
    name: 'Budget Scenario Planner',
    tagline: 'Tradeoffs before numbers harden',
    description:
      'A finance planning deck for baseline, scenarios, drivers, constraints, investment choices, downside protection, and approval.',
    category: 'Finance',
    useCases: [
      'Budget planning',
      'Scenario review',
      'Investment prioritization',
    ],
    tone: 'Analytical, transparent, decisive',
    difficulty: 'Advanced',
    popularity: 82,
    theme: theme(
      '#F7F8F1',
      '#FFFFFF',
      '#E5E8D3',
      '#1E2B1B',
      '#68775D',
      '#4F772D',
      '#C58B2E',
      'Inter',
      'IBM Plex Sans',
      'grid'
    ),
    content: content(
      'Ledgerline',
      'A scenario-based budget decision narrative',
      'Finance partners, operators, and executives',
      'financial planning',
      'Expose the assumptions, tradeoffs, and operating consequences behind every budget scenario.',
      'Approve the recommended budget scenario and trigger-based review cadence.'
    ),
  }),
  blueprint({
    id: 'board-strategy-session',
    name: 'Board Strategy Session',
    tagline: 'Enterprise choices at altitude',
    description:
      'A boardroom strategy deck for market context, strategic options, financial implications, risk, governance, and decisive next steps.',
    category: 'Business',
    useCases: [
      'Board meeting',
      'Strategy offsite',
      'Executive decision session',
    ],
    tone: 'Concise, authoritative, high-trust',
    difficulty: 'Advanced',
    popularity: 81,
    theme: theme(
      '#09101E',
      '#101B31',
      '#1B2B48',
      '#F7F9FF',
      '#9AA8C4',
      '#D4AF37',
      '#60A5FA',
      'Inter',
      'Fraunces',
      'editorial',
      true
    ),
    content: content(
      'Meridian Boardroom',
      'A strategy session built for consequential choices',
      'Board members and executive leadership',
      'enterprise strategy',
      'Focus the board on the few strategic choices that determine enterprise value, resilience, and direction.',
      'Approve the strategic direction, capital allocation guardrails, and management milestones.'
    ),
  }),
  blueprint({
    id: 'market-entry-playbook',
    name: 'Market Entry Playbook',
    tagline: 'Expansion with explicit proof',
    description:
      'A market expansion deck for demand evidence, segmentation, entry motion, localization, economics, risk, and stage gates.',
    category: 'Marketing',
    useCases: ['Market expansion', 'Regional launch', 'Go-to-market strategy'],
    tone: 'Opportunistic, disciplined, evidence-led',
    difficulty: 'Advanced',
    popularity: 80,
    theme: theme(
      '#FFF7ED',
      '#FFFFFF',
      '#F8E4CC',
      '#332414',
      '#806D58',
      '#EA580C',
      '#0F9488',
      'Inter',
      'Manrope',
      'waves'
    ),
    content: content(
      'Entry Vector',
      'A market entry system grounded in proof',
      'Growth, revenue, and executive leadership',
      'market expansion',
      'Sequence market entry around validated demand, operational readiness, and explicit kill-or-scale gates.',
      'Approve the entry pilot, investment envelope, and scaling criteria.'
    ),
  }),
  blueprint({
    id: 'content-editorial-engine',
    name: 'Content Editorial Engine',
    tagline: 'Editorial operations with taste',
    description:
      'A content operations deck for audience insight, editorial pillars, channel system, production flow, measurement, and governance.',
    category: 'Creative',
    useCases: [
      'Editorial planning',
      'Content operations',
      'Campaign storytelling',
    ],
    tone: 'Editorial, energetic, systematic',
    difficulty: 'Polished',
    popularity: 79,
    theme: theme(
      '#FAF5EA',
      '#FFFDF8',
      '#EBDDC4',
      '#2D2119',
      '#7B6B5C',
      '#7C3AED',
      '#C2410C',
      'Inter',
      'Fraunces',
      'paper'
    ),
    content: content(
      'Storydesk',
      'An editorial engine for consistent, high-quality output',
      'Content, brand, growth, and communications teams',
      'editorial operations',
      'Build a repeatable publishing system that protects taste while improving velocity and measurable audience value.',
      'Approve the editorial operating model and first content cycle.'
    ),
  }),
  blueprint({
    id: 'community-activation',
    name: 'Community Activation',
    tagline: 'Participation designed as a system',
    description:
      'A community strategy deck for member insight, rituals, programs, contribution paths, safety, measurement, and mobilization.',
    category: 'Marketing',
    useCases: ['Community strategy', 'Member activation', 'Advocacy programs'],
    tone: 'Warm, participatory, energetic',
    difficulty: 'Polished',
    popularity: 78,
    theme: theme(
      '#FFF5F3',
      '#FFFFFF',
      '#F9DCD5',
      '#34201C',
      '#82665F',
      '#E14D3D',
      '#2563EB',
      'Inter',
      'Archivo',
      'waves'
    ),
    content: content(
      'Commons Lab',
      'A community activation system people want to join',
      'Community leaders, members, partners, and marketing teams',
      'community building',
      'Turn passive audience reach into structured participation, contribution, advocacy, and belonging.',
      'Approve the activation rituals, member journey, and launch measures.'
    ),
  }),
  blueprint({
    id: 'pricing-proposal',
    name: 'Pricing Proposal',
    tagline: 'Monetization with evidence',
    description:
      'A pricing strategy deck for value drivers, packaging, willingness-to-pay, competitive context, scenarios, migration, and governance.',
    category: 'Finance',
    useCases: ['Pricing review', 'Packaging strategy', 'Monetization proposal'],
    tone: 'Analytical, commercial, crisp',
    difficulty: 'Advanced',
    popularity: 77,
    theme: theme(
      '#F2FBF7',
      '#FFFFFF',
      '#DDF2E8',
      '#173327',
      '#668071',
      '#059669',
      '#2563EB',
      'Inter',
      'Space Grotesk',
      'grid'
    ),
    content: content(
      'Value Meter',
      'A pricing proposal anchored in customer value',
      'Executives, product leaders, sales, and finance partners',
      'pricing strategy',
      'Align packaging and price with measurable customer value while protecting adoption, expansion, and trust.',
      'Approve the pricing experiment, migration posture, and governance cadence.'
    ),
  }),
  blueprint({
    id: 'data-quality-initiative',
    name: 'Data Quality Initiative',
    tagline: 'Trusted data as a product',
    description:
      'A data governance deck for quality dimensions, ownership, lineage, incident patterns, remediation, adoption, and measurement.',
    category: 'Reporting',
    useCases: ['Data governance', 'Analytics quality', 'Data platform review'],
    tone: 'Systematic, credible, operational',
    difficulty: 'Advanced',
    popularity: 76,
    theme: theme(
      '#F1F6FF',
      '#FFFFFF',
      '#DDE8FB',
      '#182B4D',
      '#63769A',
      '#1D4ED8',
      '#0891B2',
      'Inter',
      'Public Sans',
      'blueprint'
    ),
    content: content(
      'Trust Layer',
      'A data quality program treated like a product',
      'Data leaders, analysts, engineers, and business owners',
      'data quality management',
      'Make trust measurable by connecting data quality dimensions to ownership, incidents, remediation, and business decisions.',
      'Approve the data quality operating model and first remediation wave.'
    ),
  }),
  blueprint({
    id: 'ai-adoption-roadmap',
    name: 'AI Adoption Roadmap',
    tagline: 'Useful AI, governed responsibly',
    description:
      'An AI transformation deck for use-case value, workflow redesign, data readiness, governance, adoption, measurement, and scaling.',
    category: 'Product',
    useCases: [
      'AI transformation',
      'Automation roadmap',
      'Responsible AI adoption',
    ],
    tone: 'Ambitious, grounded, responsible',
    difficulty: 'Advanced',
    popularity: 75,
    featured: true,
    theme: theme(
      '#090A18',
      '#11142A',
      '#202448',
      '#F5F6FF',
      '#9AA1C8',
      '#8B5CF6',
      '#22D3EE',
      'Inter',
      'Space Grotesk',
      'neon',
      true
    ),
    content: content(
      'Augment OS',
      'An AI adoption program focused on real workflow value',
      'Executives, operators, technology leaders, and risk partners',
      'AI adoption',
      'Move beyond experimentation by prioritizing valuable use cases, redesigning workflows, and governing risk explicitly.',
      'Approve the first AI workflow cohort, governance guardrails, and scaling criteria.'
    ),
  }),
  blueprint({
    id: 'sustainability-report',
    name: 'Sustainability Report',
    tagline: 'Impact with operating evidence',
    description:
      'A sustainability narrative for material topics, emissions, initiatives, targets, governance, tradeoffs, and stakeholder accountability.',
    category: 'Nonprofit',
    useCases: [
      'Sustainability reporting',
      'ESG review',
      'Climate program update',
    ],
    tone: 'Responsible, transparent, evidence-led',
    difficulty: 'Polished',
    popularity: 74,
    theme: theme(
      '#F6F8EF',
      '#FFFFFF',
      '#E2EBCF',
      '#24321E',
      '#6F7E64',
      '#3E7C4F',
      '#D97706',
      'Inter',
      'Fraunces',
      'paper'
    ),
    content: content(
      'Terra Ledger',
      'A credible sustainability operating narrative',
      'Investors, employees, partners, and sustainability committees',
      'sustainability management',
      'Connect environmental commitments to operating evidence, transparent tradeoffs, and accountable progress.',
      'Approve the sustainability roadmap, reporting commitments, and governance cadence.'
    ),
  }),
  blueprint({
    id: 'mobile-app-launch',
    name: 'Mobile App Launch',
    tagline: 'Launch momentum across every surface',
    description:
      'A mobile launch deck for audience insight, positioning, store presence, growth loops, lifecycle messaging, measurement, and readiness.',
    category: 'Marketing',
    useCases: ['App launch', 'Growth planning', 'Lifecycle marketing'],
    tone: 'Energetic, polished, measurable',
    difficulty: 'Polished',
    popularity: 73,
    theme: theme(
      '#0D0814',
      '#181026',
      '#2A1B40',
      '#FFF8FF',
      '#B49BC5',
      '#D946EF',
      '#38BDF8',
      'Inter',
      'Clash Display',
      'orbs',
      true
    ),
    content: content(
      'Launch Loop',
      'A mobile launch system built for adoption and retention',
      'Growth, product, brand, and lifecycle marketing teams',
      'mobile app launch',
      'Coordinate positioning, store conversion, lifecycle messaging, measurement, and launch readiness in one operating picture.',
      'Approve the launch plan, channel allocation, and readiness gates.'
    ),
  }),
];

interface ProgramEntry {
  type: SlideType;
  eyebrow: string;
  title: string;
  subtitle: string;
  visual: string;
  note: string;
}

const program: ProgramEntry[] = [
  {
    type: 'cover',
    eyebrow: '{company}',
    title: '{product}',
    subtitle: '{opportunity} Designed for {audience}.',
    visual: '{product} opening visual',
    note: 'Open with the audience, the stakes, and the decision this presentation is built to support.',
  },
  {
    type: 'memo',
    eyebrow: 'Executive brief',
    title: 'The context worth aligning on first',
    subtitle:
      'A concise operating brief that separates facts, assumptions, and the decision now required.',
    visual: 'Annotated context brief',
    note: 'Use this as the one-minute context reset before details or debate.',
  },
  {
    type: 'poster',
    eyebrow: 'Core thesis',
    title: 'Make {domain} impossible to misread',
    subtitle: '{differentiator}',
    visual: 'Large-format thesis poster',
    note: 'State the thesis boldly. This slide should survive even if the rest of the meeting runs short.',
  },
  {
    type: 'agenda',
    eyebrow: 'Narrative map',
    title: 'The path from context to commitment',
    subtitle:
      'The deck moves from evidence to options, then from ownership to a concrete next step.',
    visual: 'Thirty-two-part decision journey',
    note: 'Orient the audience to the decision arc rather than reading every agenda item verbatim.',
  },
  {
    type: 'problem',
    eyebrow: 'Current constraint',
    title: '{problem}',
    subtitle:
      'The visible symptom is only part of the cost; hidden coordination drag compounds the impact.',
    visual: 'Current-state friction map',
    note: 'Anchor the problem in operational consequences rather than blame.',
  },
  {
    type: 'editorial',
    eyebrow: 'Human context',
    title: 'Behind every metric is a person making a decision',
    subtitle:
      'Audience behavior, stakeholder incentives, and practical constraints explain why the current system persists.',
    visual: 'Audience portrait and marginal notes',
    note: 'Humanize the system before introducing the recommendation.',
  },
  {
    type: 'solution',
    eyebrow: 'Recommended response',
    title: '{solution}',
    subtitle:
      'The recommendation is intentionally practical: visible ownership, explicit evidence, and a cadence the team can sustain.',
    visual: 'Future-state operating concept',
    note: 'Position this as an operating system for decisions, not a cosmetic process update.',
  },
  {
    type: 'framework',
    eyebrow: 'Operating model',
    title: 'The operating model in one frame',
    subtitle:
      'Connect inputs, decisions, owners, and evidence so the audience can see how the system behaves.',
    visual: 'Four-part operating framework',
    note: 'Use this as the conceptual anchor for the detailed slides that follow.',
  },
  {
    type: 'split',
    eyebrow: 'Signal versus noise',
    title: 'Separate the decision signal from operational noise',
    subtitle:
      'The team needs fewer inputs, not more dashboards; the right distinction changes where attention goes.',
    visual: 'Two-column diagnostic contrast',
    note: 'Clarify what should be measured, what should be ignored, and why.',
  },
  {
    type: 'dashboard',
    eyebrow: 'Baseline reading',
    title: 'Read the current state before debating the response',
    subtitle:
      'A shared baseline prevents the loudest anecdote from becoming the operating truth.',
    visual: 'Decision dashboard',
    note: 'Treat the numbers as decision prompts rather than passive reporting.',
  },
  {
    type: 'stats',
    eyebrow: 'Proof signals',
    title: 'Momentum your audience can verify',
    subtitle:
      'The proof combines directional indicators, operating evidence, and explicit confidence levels.',
    visual: 'Evidence scoreboard',
    note: 'Explain what each measure proves and what it does not yet prove.',
  },
  {
    type: 'funnel',
    eyebrow: 'Momentum analysis',
    title: 'Where momentum is gained or lost',
    subtitle:
      'The critical leak is rarely at the top of the system; it appears where ownership or evidence becomes ambiguous.',
    visual: 'Decision conversion funnel',
    note: 'Focus the discussion on the transition most likely to change the outcome.',
  },
  {
    type: 'process',
    eyebrow: 'Execution path',
    title: 'Move from intention to execution',
    subtitle:
      'A visible sequence turns broad agreement into concrete work, owners, dependencies, and review moments.',
    visual: 'Execution process chain',
    note: 'Walk through the sequence once, then return to the highest-risk dependency.',
  },
  {
    type: 'lanes',
    eyebrow: 'Ownership lanes',
    title: 'Give every workstream one accountable owner',
    subtitle:
      'Shared ownership is useful for input, but each operating lane still needs one person accountable for movement.',
    visual: 'Cross-functional ownership lanes',
    note: 'Resolve ambiguity now rather than letting it reappear as delay later.',
  },
  {
    type: 'kanban',
    eyebrow: 'Work in progress',
    title: 'Make work-in-progress visible before it stalls',
    subtitle:
      'The board exposes blocked work, excessive parallel work, and missing decisions while there is still time to act.',
    visual: 'Operating workboard',
    note: 'Use the board as a management tool, not a status-reporting ritual.',
  },
  {
    type: 'storyboard',
    eyebrow: 'Experience storyboard',
    title: 'Show the experience before explaining the system',
    subtitle:
      'A concrete sequence of moments helps the audience evaluate what will actually change for people.',
    visual: 'Six-moment experience storyboard',
    note: 'Invite the audience to react to the moments, not the abstractions.',
  },
  {
    type: 'gallery',
    eyebrow: 'Evidence gallery',
    title: 'Evidence organized as a system, not a scrapbook',
    subtitle:
      'Examples, artifacts, and proof points become persuasive when each one is tied to a decision-relevant claim.',
    visual: 'Curated proof gallery',
    note: 'Choose the strongest example and connect it directly to the recommendation.',
  },
  {
    type: 'radial',
    eyebrow: 'Ecosystem view',
    title: 'No single function creates the outcome alone',
    subtitle:
      'The operating system works only when adjacent teams, shared inputs, and decision forums reinforce one another.',
    visual: 'Ecosystem relationship map',
    note: 'Use the radial structure to surface dependencies without turning the slide into an org chart.',
  },
  {
    type: 'comparison',
    eyebrow: 'Deliberate tradeoff',
    title: 'Choose the tradeoff deliberately',
    subtitle:
      'Every credible option optimizes a different combination of speed, certainty, investment, and organizational effort.',
    visual: 'Option comparison table',
    note: 'Do not imply the tradeoff is free; explain what the recommendation intentionally accepts.',
  },
  {
    type: 'matrix',
    eyebrow: 'Prioritization',
    title: 'Focus effort where value and confidence intersect',
    subtitle:
      'The matrix protects the team from confusing urgency with leverage or novelty with value.',
    visual: 'Two-axis priority matrix',
    note: 'Move at least one item out of the high-priority zone to prove the matrix is selective.',
  },
  {
    type: 'spotlight',
    eyebrow: 'North-star signal',
    title: 'One number should govern the next move',
    subtitle:
      'The spotlight measure creates a shared test for whether the system is working, without replacing diagnostic detail.',
    visual: 'High-contrast metric spotlight',
    note: 'Explain why this measure deserves attention and what behavior it should change.',
  },
  {
    type: 'scorecard',
    eyebrow: 'Operating scorecard',
    title: 'Assess performance against the operating standard',
    subtitle:
      'A balanced scorecard keeps adoption, quality, speed, economics, and risk in the same conversation.',
    visual: 'Weighted performance scorecard',
    note: 'Use the scorecard to direct intervention, not merely to grade the team.',
  },
  {
    type: 'risk',
    eyebrow: 'Risk register',
    title: 'Name the risks before they name themselves',
    subtitle:
      'The highest-value risk work is explicit: trigger, owner, mitigation, and the decision that changes exposure.',
    visual: 'Risk heatmap and register',
    note: 'Focus on the risk that most affects the decision in front of the room.',
  },
  {
    type: 'resources',
    eyebrow: 'Resource logic',
    title: 'Match investment to the actual bottleneck',
    subtitle:
      'People, budget, tools, attention, and executive sponsorship are not interchangeable; each constraint needs its own response.',
    visual: 'Resource allocation map',
    note: 'Make the investment request concrete enough to accept, reduce, or reject.',
  },
  {
    type: 'timeline',
    eyebrow: 'Roadmap',
    title: 'Sequence proof before scale',
    subtitle:
      'The roadmap earns the right to scale by turning each phase into evidence for the next commitment.',
    visual: 'Phased proof roadmap',
    note: 'Emphasize gates and learning, not just dates.',
  },
  {
    type: 'schedule',
    eyebrow: 'Operating rhythm',
    title: 'Turn the plan into an operating rhythm',
    subtitle:
      'A sustainable cadence makes decisions visible, keeps owners synchronized, and prevents urgency from becoming chaos.',
    visual: 'Weekly operating calendar',
    note: 'Describe the purpose of each forum; a calendar without decisions is only overhead.',
  },
  {
    type: 'checklist',
    eyebrow: 'Readiness bar',
    title: 'Do not proceed until the readiness bar is visible',
    subtitle:
      'The checklist distinguishes real readiness from enthusiasm, availability, or pressure to begin.',
    visual: 'Launch readiness checklist',
    note: 'Use this slide to prevent preventable failure, not to create bureaucratic drag.',
  },
  {
    type: 'decision',
    eyebrow: 'Decision frame',
    title: 'Choose the intervention with explicit ownership',
    subtitle:
      'A good decision names the choice, the owner, the supporting evidence, the reversal trigger, and the next checkpoint.',
    visual: 'Decision canvas',
    note: 'Ask for a decision in the room or define exactly what evidence is missing.',
  },
  {
    type: 'team',
    eyebrow: 'Ownership team',
    title: 'A small team with clear ownership',
    subtitle:
      'The operating model stays credible when decision rights, support roles, and escalation paths are explicit.',
    visual: 'Accountable team constellation',
    note: 'Keep the team small enough to act and connected enough to escalate.',
  },
  {
    type: 'quote',
    eyebrow: 'Audience voice',
    title: 'The strongest case is repeated by the audience',
    subtitle:
      'Use a credible stakeholder voice to connect the system to the outcome people actually want.',
    visual: 'Audience voice portrait',
    note: 'Read the quote once, then connect it directly to the decision.',
  },
  {
    type: 'section',
    eyebrow: 'Synthesis',
    title: 'Everything now points to one practical commitment',
    subtitle:
      'The evidence, operating model, ownership, and risks converge on a bounded next step rather than an open-ended transformation.',
    visual: 'Synthesis divider',
    note: 'Pause here and make the logical convergence explicit before the final ask.',
  },
  {
    type: 'closing',
    eyebrow: 'Decision requested',
    title: '{callToAction}',
    subtitle:
      'Confirm the decision, owners, cadence, and first checkpoint before the meeting ends.',
    visual: 'Commitment path visual',
    note: 'End with a concrete decision request and a visible next checkpoint.',
  },
];

export function fill(text: string, template: SlideTemplate) {
  const domain =
    template.content.domain ??
    template.useCases[0]?.toLowerCase() ??
    template.category.toLowerCase();
  return text
    .replaceAll('{company}', template.content.company)
    .replaceAll('{product}', template.content.product)
    .replaceAll('{audience}', template.content.audience)
    .replaceAll('{opportunity}', template.content.opportunity)
    .replaceAll('{problem}', template.content.problem)
    .replaceAll('{solution}', template.content.solution)
    .replaceAll('{differentiator}', template.content.differentiator)
    .replaceAll('{callToAction}', template.content.callToAction)
    .replaceAll('{domain}', domain);
}

const leverageValues = [
  '3×',
  '2.4×',
  '4.2×',
  '2.8×',
  '3.6×',
  '1.8×',
  '5×',
  '2×',
];
const confidenceValues = [
  '42%',
  '36%',
  '68%',
  '31%',
  '57%',
  '74%',
  '49%',
  '63%',
];
const latencyValues = ['18d', '12d', '9d', '21d', '14d', '7d', '16d', '11d'];

function capitalizeCopy(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function generatedFields(
  template: SlideTemplate,
  templateIndex: number,
  slideIndex: number
) {
  const domain =
    template.content.domain ??
    template.useCases[0]?.toLowerCase() ??
    template.category.toLowerCase();
  const a =
    leverageValues[(templateIndex * 3 + slideIndex) % leverageValues.length];
  const b =
    confidenceValues[
      (templateIndex * 5 + slideIndex * 2) % confidenceValues.length
    ];
  const c =
    latencyValues[(templateIndex * 7 + slideIndex * 3) % latencyValues.length];
  return {
    bullets: [
      `${capitalizeCopy(domain)} context is fragmented across people, tools, and decision forums.`,
      `The cost appears as slower decisions, repeated alignment work, and weak evidence discipline.`,
      `The response must make ownership, proof, and the next checkpoint visible in the same frame.`,
    ],
    stats: [
      {
        value: a,
        label: 'target leverage',
        detail:
          'Directional operating improvement when the recommendation is adopted.',
      },
      {
        value: b,
        label: 'evidence confidence',
        detail: 'Share of critical claims currently supported by direct proof.',
      },
      {
        value: c,
        label: 'decision latency',
        detail:
          'Typical time from surfaced issue to accountable decision today.',
      },
    ],
    steps: [
      {
        title: 'Frame',
        detail: `Agree on the ${domain} outcome, decision owner, and evidence standard.`,
      },
      {
        title: 'Focus',
        detail:
          'Select the audience moment or bottleneck where intervention creates the most leverage.',
      },
      {
        title: 'Build',
        detail:
          'Turn the response into visible work, named ownership, and a measurable checkpoint.',
      },
      {
        title: 'Commit',
        detail:
          'Confirm the next decision, reversal trigger, and review cadence before leaving the room.',
      },
    ],
    columns: [
      {
        title: 'Current state',
        detail:
          'Fragmented context, uneven ownership, and decisions that depend on memory or urgency.',
      },
      {
        title: 'Working system',
        detail:
          'A shared evidence base, explicit decision rights, and a practical operating rhythm.',
        highlight: true,
      },
      {
        title: 'Decision impact',
        detail:
          'Less repeated alignment, faster intervention, and clearer accountability for outcomes.',
      },
    ],
    quote: `This is the first time the tradeoffs, owners, and next decision are visible in one place.`,
    quoteBy: `Stakeholder voice, ${template.content.audience.split(',')[0]}`,
    notes:
      'Replace the directional measures with verified operating data before using this slide externally.',
  };
}

export function permuteLayoutId(ordinal: number) {
  const mixed = (ordinal * 33) % 1024;
  return ((mixed << 5) | (mixed >> 5)) & 1023;
}

function adaptiveSlides(
  template: SlideTemplate,
  templateIndex: number
): SlideSpec[] {
  return program.map((entry, slideIndex) => {
    const source = template.slides.find((slide) => slide.type === entry.type);
    const generated = generatedFields(template, templateIndex, slideIndex);
    return {
      type: entry.type,
      layoutId: permuteLayoutId(templateIndex * 32 + slideIndex),
      eyebrow: source?.eyebrow ?? fill(entry.eyebrow, template),
      title: source?.title ?? fill(entry.title, template),
      subtitle: source?.subtitle ?? fill(entry.subtitle, template),
      bullets: source?.bullets?.length ? source.bullets : generated.bullets,
      stats: source?.stats?.length ? source.stats : generated.stats,
      steps: source?.steps?.length ? source.steps : generated.steps,
      columns: source?.columns?.length ? source.columns : generated.columns,
      quote:
        entry.type === 'quote'
          ? (source?.quote ?? generated.quote)
          : source?.quote,
      quoteBy:
        entry.type === 'quote'
          ? (source?.quoteBy ?? generated.quoteBy)
          : source?.quoteBy,
      notes: source?.notes ?? fill(entry.note, template),
      visualLabel: source?.visualLabel ?? fill(entry.visual, template),
      posterVariant:
        entry.type === 'poster'
          ? (
              [
                'card',
                'centered',
                'cinematic',
                'split',
                'banner',
                'mosaic',
                'stacked',
              ] as const
            )[templateIndex % 7]
          : undefined,
    };
  });
}

export function buildAdaptiveCatalog(
  baseTemplates: SlideTemplate[]
): SlideTemplate[] {
  return [...baseTemplates, ...additionalBlueprints].map((template, index) => ({
    ...template,
    popularity: 100 - index,
    slides: adaptiveSlides(template, index),
  }));
}
