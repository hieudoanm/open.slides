import type {
  DeckContent,
  Motif,
  SlideSpec,
  SlideTemplate,
  Theme,
} from '@/types';
import { buildAdaptiveCatalog } from './adaptive-templates';
import { specializedTemplates } from './specialized-templates';
import { buildVerticalCatalog } from './vertical-templates';

const fontStack = (font: string) => `${font}, Inter, Arial, sans-serif`;

function makeTheme(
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

function makeSlides(content: DeckContent, flavor = 0): SlideSpec[] {
  const comparisonSlide: SlideSpec =
    flavor % 2 === 0
      ? {
          type: 'comparison',
          eyebrow: 'Why now',
          title: 'A clearer choice for every stakeholder',
          columns: [
            {
              title: 'Before',
              detail:
                'Fragmented context, slow handoffs, and decisions made without a shared source of truth.',
            },
            {
              title: 'With us',
              detail: `${content.product} creates one aligned workflow with visible ownership and measurable outcomes.`,
              highlight: true,
            },
            {
              title: 'Impact',
              detail:
                'Faster execution, fewer meetings, and a story your audience can repeat with confidence.',
            },
          ],
          notes:
            'Use this slide to contrast the current state with the proposed future state.',
        }
      : {
          type: 'matrix',
          eyebrow: 'Prioritization',
          title: 'Focus effort where value is highest',
          columns: [
            {
              title: 'Now',
              detail:
                'High-value, low-effort improvements that create immediate momentum.',
              highlight: true,
            },
            {
              title: 'Next',
              detail:
                'High-value initiatives that need alignment, resourcing, or validation.',
            },
            {
              title: 'Later',
              detail:
                'Useful ideas to revisit after the core workflow is stable.',
            },
            {
              title: 'Avoid',
              detail:
                'Low-value work that adds complexity without improving the audience outcome.',
            },
          ],
          notes:
            'A practical prioritization framework that can be adapted to any decision.',
        };

  return [
    {
      type: 'cover',
      eyebrow: content.company,
      title: content.product,
      subtitle: `${content.opportunity} Built for ${content.audience}.`,
      visualLabel: 'Hero visual',
      notes: `Open with the core promise: ${content.opportunity}`,
    },
    {
      type: 'agenda',
      eyebrow: 'Agenda',
      title: 'What we will cover',
      steps: [
        {
          title: 'Context',
          detail:
            'The audience, the pain, and why the status quo is expensive.',
        },
        {
          title: 'Recommendation',
          detail: `How ${content.product} solves the problem in a practical way.`,
        },
        {
          title: 'Proof',
          detail:
            'Evidence, metrics, examples, and implementation considerations.',
        },
        {
          title: 'Next steps',
          detail: 'A clear path from alignment to action.',
        },
      ],
      notes: 'Keep the agenda concise and outcome-oriented.',
    },
    {
      type: 'problem',
      eyebrow: 'The problem',
      title: content.problem,
      subtitle: 'The cost of doing nothing compounds quietly.',
      bullets: [
        'Teams lose time reconciling conflicting versions of the same story.',
        'Important decisions are delayed because context is scattered.',
        `${content.audience} need a simpler way to understand what matters and act.`,
      ],
      visualLabel: 'Pain-point visual',
      notes:
        'Anchor the pain in a specific, recognizable moment for the audience.',
    },
    {
      type: 'solution',
      eyebrow: 'The answer',
      title: content.solution,
      subtitle: content.differentiator,
      bullets: [
        'A guided narrative structure that makes complex ideas easy to follow.',
        'Reusable sections for evidence, roadmap, team, and calls to action.',
        'Designed to be edited quickly without sacrificing visual quality.',
      ],
      visualLabel: 'Solution mockup',
      notes: `Position ${content.product} as the shortest path to a confident decision.`,
    },
    {
      type: 'stats',
      eyebrow: 'Proof points',
      title: 'Momentum your audience can understand at a glance',
      stats: [
        {
          value: '3×',
          label: 'faster alignment',
          detail: 'when the narrative is structured around decisions',
        },
        {
          value: '42%',
          label: 'less rework',
          detail: 'by standardizing repeatable sections',
        },
        {
          value: '10 min',
          label: 'to customize',
          detail: 'swap copy, colors, images, and data',
        },
      ],
      notes: 'Replace the sample metrics with real data before presenting.',
    },
    {
      type: 'process',
      eyebrow: 'How it works',
      title: 'From rough idea to polished narrative',
      steps: [
        {
          title: 'Frame',
          detail: 'Clarify audience, decision, tone, and desired action.',
        },
        {
          title: 'Shape',
          detail: `Turn raw material into a concise story using ${content.product}.`,
        },
        {
          title: 'Prove',
          detail: 'Add evidence, visuals, examples, and credible detail.',
        },
        {
          title: 'Deliver',
          detail: 'Export, present, share, and iterate with confidence.',
        },
      ],
      notes:
        'This workflow slide is useful for implementation and change-management conversations.',
    },
    comparisonSlide,
    {
      type: 'timeline',
      eyebrow: 'Roadmap',
      title: 'A practical path from pilot to scale',
      steps: [
        {
          title: 'Week 1',
          detail:
            'Align goals, stakeholders, success metrics, and source material.',
        },
        {
          title: 'Weeks 2–3',
          detail:
            'Build the first version, gather feedback, and tighten the narrative.',
        },
        {
          title: 'Month 1',
          detail:
            'Launch the polished story with owners, assets, and measurement in place.',
        },
        {
          title: 'Quarter 1',
          detail: 'Scale usage, learn from results, and expand the system.',
        },
      ],
      notes:
        'Use the roadmap to make the recommendation feel concrete and achievable.',
    },
    {
      type: 'team',
      eyebrow: 'Who is involved',
      title: 'A small team with clear ownership',
      columns: [
        {
          title: 'Executive sponsor',
          detail:
            'Creates alignment, removes blockers, and reinforces the decision.',
        },
        {
          title: 'Story owner',
          detail: `Shapes the narrative and keeps ${content.product} accurate and current.`,
          highlight: true,
        },
        {
          title: 'Operators',
          detail:
            'Contribute examples, data, customer evidence, and implementation detail.',
        },
      ],
      notes: 'Swap these roles for real names, photos, and responsibilities.',
    },
    {
      type: 'quote',
      eyebrow: 'Customer voice',
      title: 'Make the proof human',
      quote: `“${content.proof}”`,
      quoteBy: `Representative customer, partner, or internal stakeholder`,
      notes: 'Replace this placeholder quote with a real customer statement.',
    },
    {
      type: 'closing',
      eyebrow: 'Next step',
      title: content.callToAction,
      subtitle:
        'Download, customize, present, and turn alignment into momentum.',
      bullets: [
        'Confirm the decision you want today.',
        'Assign owners and dates.',
        'Share the final deck as a source of truth.',
      ],
      notes: 'End with one specific ask rather than a generic thank-you slide.',
    },
  ];
}

interface TemplateSeed {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: SlideTemplate['category'];
  useCases: string[];
  tone: string;
  difficulty: SlideTemplate['difficulty'];
  popularity: number;
  featured?: boolean;
  theme: Theme;
  content: DeckContent;
}

const seed = (item: TemplateSeed, index: number): SlideTemplate => ({
  ...item,
  format: 'wide',
  slides: makeSlides(item.content, index),
});

const seeds: TemplateSeed[] = [
  {
    id: 'aurora-pitch',
    name: 'Aurora Pitch',
    tagline:
      'A luminous investor pitch with a crisp problem-to-proof narrative.',
    description:
      'Designed for founders who need a polished, high-contrast pitch deck with space for metrics, market context, product proof, roadmap, and a decisive ask.',
    category: 'Pitch',
    useCases: ['Investor pitch', 'Demo day', 'Fundraising update'],
    tone: 'Bold, optimistic, premium',
    difficulty: 'Polished',
    popularity: 98,
    featured: true,
    theme: makeTheme(
      '#080B16',
      '#101827',
      '#162238',
      '#F7F8FF',
      '#9AA6C3',
      '#7C5CFF',
      '#20E3B2',
      'Inter',
      'Space Grotesk',
      'orbs',
      true
    ),
    content: {
      company: 'Aurora Labs',
      product: 'The category-defining growth platform',
      audience: 'investors, operators, and early customers',
      problem:
        'Growing companies are drowning in fragmented customer signals and slow go-to-market decisions.',
      solution:
        'A unified operating layer that turns scattered signals into focused action.',
      differentiator:
        'Fast enough for a startup, rigorous enough for a boardroom.',
      proof: 'We finally understood which growth motions were working and why.',
      opportunity: 'A sharper path to efficient growth.',
      callToAction: 'Help us accelerate the next phase of growth',
    },
  },
  {
    id: 'meridian-business',
    name: 'Meridian Business',
    tagline:
      'A versatile corporate deck for reviews, updates, and executive decisions.',
    description:
      'A clean business system with strong hierarchy, credible data slides, implementation plans, ownership models, and concise decision framing.',
    category: 'Business',
    useCases: ['Business review', 'Executive update', 'Strategy alignment'],
    tone: 'Confident, clear, executive',
    difficulty: 'Starter',
    popularity: 94,
    featured: true,
    theme: makeTheme(
      '#F5F7FB',
      '#FFFFFF',
      '#EAF0F8',
      '#17233C',
      '#64748B',
      '#2563EB',
      '#14B8A6',
      'Inter',
      'Aptos Display',
      'grid'
    ),
    content: {
      company: 'Meridian Group',
      product: 'The operating review that drives decisions',
      audience: 'executives, operators, and cross-functional leaders',
      problem:
        'Business reviews often report activity without creating clarity around tradeoffs, owners, or action.',
      solution:
        'A decision-first operating narrative that connects performance, priorities, and execution.',
      differentiator:
        'Structured enough for leadership, flexible enough for every team.',
      proof:
        'Leadership meetings became shorter because the decision points were visible upfront.',
      opportunity: 'Better decisions with less operational drag.',
      callToAction: 'Align on the decision and move into execution',
    },
  },
  {
    id: 'noir-keynote',
    name: 'Noir Keynote',
    tagline:
      'A dramatic keynote deck with cinematic contrast and memorable statements.',
    description:
      'Built for big rooms and high-stakes moments, with oversized typography, minimal distractions, and strong visual rhythm across narrative sections.',
    category: 'Creative',
    useCases: ['Keynote', 'Vision talk', 'Launch moment'],
    tone: 'Cinematic, minimal, confident',
    difficulty: 'Advanced',
    popularity: 91,
    theme: makeTheme(
      '#050505',
      '#111111',
      '#1D1D1D',
      '#FAFAFA',
      '#A3A3A3',
      '#F97316',
      '#FDE047',
      'Inter',
      'Archivo',
      'mono',
      true
    ),
    content: {
      company: 'Noir Studio',
      product: 'A keynote people remember after the room empties',
      audience: 'leaders, creatives, customers, and press',
      problem:
        'Most presentations ask for attention but never create a moment worth remembering.',
      solution:
        'A cinematic narrative system built around sharp statements, contrast, and controlled pacing.',
      differentiator: 'Less noise, more gravity.',
      proof:
        'The audience did not just understand the idea—they repeated it afterward.',
      opportunity: 'Turn a presentation into a moment.',
      callToAction: 'Make the idea impossible to ignore',
    },
  },
  {
    id: 'atlas-launch',
    name: 'Atlas Launch',
    tagline: 'A product launch story that moves from insight to adoption.',
    description:
      'Ideal for announcing new products or features, with sections for user pain, product value, launch milestones, proof, ownership, and adoption asks.',
    category: 'Product',
    useCases: ['Product launch', 'Feature announcement', 'Beta recap'],
    tone: 'Modern, energetic, product-led',
    difficulty: 'Polished',
    popularity: 96,
    featured: true,
    theme: makeTheme(
      '#F7FBFF',
      '#FFFFFF',
      '#E8F4FF',
      '#102A43',
      '#627D98',
      '#0EA5E9',
      '#8B5CF6',
      'Inter',
      'Plus Jakarta Sans',
      'waves'
    ),
    content: {
      company: 'Atlas Product Co.',
      product: 'Launch a product story users instantly understand',
      audience: 'customers, internal teams, analysts, and partners',
      problem:
        'Product teams ship powerful capabilities, but users often miss why the launch matters.',
      solution:
        'A launch narrative that connects user pain, product value, proof, and adoption in one flow.',
      differentiator:
        'Clear enough for customers, detailed enough for internal teams.',
      proof:
        'Users finally understood the value without needing a walkthrough.',
      opportunity: 'A launch that creates understanding and demand.',
      callToAction: 'Bring this launch story to every audience',
    },
  },
  {
    id: 'prism-marketing',
    name: 'Prism Campaign',
    tagline:
      'A colorful marketing deck for campaigns, messaging, and growth plans.',
    description:
      'A flexible marketing system with energetic visual moments, audience framing, channel plans, proof points, timelines, and clear calls to action.',
    category: 'Marketing',
    useCases: ['Campaign pitch', 'Marketing plan', 'Brand messaging'],
    tone: 'Expressive, upbeat, persuasive',
    difficulty: 'Polished',
    popularity: 90,
    theme: makeTheme(
      '#FFF7FB',
      '#FFFFFF',
      '#FCE7F3',
      '#3B0764',
      '#7E6A91',
      '#EC4899',
      '#FACC15',
      'Inter',
      'Sora',
      'orbs'
    ),
    content: {
      company: 'Prism Collective',
      product: 'Campaigns that make the message impossible to miss',
      audience: 'marketing leaders, creatives, sales teams, and customers',
      problem:
        'Campaigns fragment across channels, messages, and teams until the core idea loses force.',
      solution:
        'A campaign narrative that aligns positioning, channels, creative, and measurement.',
      differentiator:
        'Vibrant enough to inspire, structured enough to execute.',
      proof:
        'Every channel finally told the same story in its own native language.',
      opportunity: 'Sharper campaigns with stronger recall.',
      callToAction: 'Align the campaign around one unforgettable idea',
    },
  },
  {
    id: 'pulse-update',
    name: 'Pulse Update',
    tagline: 'A fast-moving startup update for investors, teams, and boards.',
    description:
      'A crisp monthly or quarterly update format with momentum metrics, priority framing, roadmap visibility, team ownership, and direct requests.',
    category: 'Pitch',
    useCases: ['Investor update', 'Board update', 'All-hands'],
    tone: 'Direct, fast, transparent',
    difficulty: 'Starter',
    popularity: 89,
    theme: makeTheme(
      '#0B1020',
      '#131B31',
      '#1C2945',
      '#F8FAFC',
      '#94A3B8',
      '#22C55E',
      '#38BDF8',
      'Inter',
      'IBM Plex Sans',
      'neon',
      true
    ),
    content: {
      company: 'Pulse Systems',
      product: 'A startup update that makes progress obvious',
      audience: 'investors, board members, employees, and advisors',
      problem:
        'Startup updates often bury the most important signal beneath scattered activity.',
      solution:
        'A transparent operating update focused on momentum, learning, priorities, and asks.',
      differentiator:
        'Concise enough to read quickly, rigorous enough to trust.',
      proof:
        'Investors knew exactly where we were winning, stuck, and needed help.',
      opportunity: 'A tighter loop between progress and support.',
      callToAction:
        'Point us toward the introductions and feedback that matter most',
    },
  },
  {
    id: 'scholar-education',
    name: 'Scholar Education',
    tagline: 'A warm teaching deck for lessons, workshops, and explainers.',
    description:
      'A clear educational system with strong sequencing, concept framing, examples, recap moments, facilitator notes, and accessible typography.',
    category: 'Education',
    useCases: ['Lesson', 'Workshop', 'Training'],
    tone: 'Warm, clear, encouraging',
    difficulty: 'Starter',
    popularity: 87,
    theme: makeTheme(
      '#FFFDF5',
      '#FFFFFF',
      '#FEF3C7',
      '#312E2A',
      '#78716C',
      '#D97706',
      '#84CC16',
      'Inter',
      'Source Serif 4',
      'paper'
    ),
    content: {
      company: 'Scholar Studio',
      product: 'Teach complex ideas with clarity and confidence',
      audience: 'students, workshop participants, teams, and lifelong learners',
      problem:
        'Learners struggle when ideas arrive without context, sequence, or memorable examples.',
      solution:
        'A teaching narrative that moves from context to concept, practice, proof, and reflection.',
      differentiator: 'Structured for learning, not just information transfer.',
      proof: 'Participants could explain the idea back in their own words.',
      opportunity: 'Learning that feels intuitive and sticks.',
      callToAction: 'Practice the concept while it is still fresh',
    },
  },
  {
    id: 'vanguard-proposal',
    name: 'Vanguard Proposal',
    tagline:
      'A persuasive client proposal with credibility, scope, and next steps.',
    description:
      'A polished proposal system for agencies, consultants, and service teams with problem framing, recommended approach, proof, delivery plan, and ownership.',
    category: 'Business',
    useCases: ['Client proposal', 'Consulting pitch', 'Services scope'],
    tone: 'Assured, precise, client-centric',
    difficulty: 'Polished',
    popularity: 92,
    theme: makeTheme(
      '#F8FAFC',
      '#FFFFFF',
      '#E2E8F0',
      '#0F172A',
      '#64748B',
      '#4F46E5',
      '#06B6D4',
      'Inter',
      'Manrope',
      'editorial'
    ),
    content: {
      company: 'Vanguard Advisory',
      product: 'A proposal that turns uncertainty into a confident yes',
      audience: 'clients, procurement teams, executives, and project sponsors',
      problem:
        'Clients hesitate when scope, value, timeline, and ownership feel ambiguous.',
      solution:
        'A proposal narrative that makes the desired outcome, method, evidence, and path forward unmistakable.',
      differentiator: 'Persuasive without becoming vague or overproduced.',
      proof:
        'The client understood exactly what would happen, when, and why it mattered.',
      opportunity: 'Higher-confidence buying decisions.',
      callToAction: 'Approve the scope and begin the first milestone',
    },
  },
  {
    id: 'horizon-roadmap',
    name: 'Horizon Roadmap',
    tagline:
      'A roadmap deck for strategy, sequencing, dependencies, and tradeoffs.',
    description:
      'A structured roadmap system for product and operations teams, with prioritization logic, phased delivery, ownership, metrics, and decision points.',
    category: 'Product',
    useCases: ['Roadmap review', 'Planning', 'Dependency alignment'],
    tone: 'Strategic, calm, organized',
    difficulty: 'Advanced',
    popularity: 88,
    theme: makeTheme(
      '#F6F8F4',
      '#FFFFFF',
      '#E8F1E4',
      '#172A1F',
      '#647067',
      '#16A34A',
      '#EAB308',
      'Inter',
      'Outfit',
      'grid'
    ),
    content: {
      company: 'Horizon Planning',
      product: 'A roadmap that explains not just what, but why',
      audience: 'product leaders, engineering teams, operators, and executives',
      problem:
        'Roadmaps fail when they become lists of features rather than sequences of outcomes and tradeoffs.',
      solution:
        'A roadmap narrative that connects priorities, dependencies, timing, ownership, and measurable value.',
      differentiator:
        'Strategic enough for leadership, concrete enough for delivery teams.',
      proof:
        'Teams stopped debating every item because the sequencing logic was visible.',
      opportunity: 'Roadmaps that create alignment instead of confusion.',
      callToAction: 'Commit to the sequence and protect the critical path',
    },
  },
  {
    id: 'minimal-portfolio',
    name: 'Minimal Portfolio',
    tagline:
      'A refined portfolio deck for case studies, craft, and creative proof.',
    description:
      'A restrained portfolio format with elegant typography, space for visuals, process storytelling, outcomes, client voices, and a memorable close.',
    category: 'Creative',
    useCases: ['Portfolio review', 'Case study', 'Creative pitch'],
    tone: 'Refined, spacious, editorial',
    difficulty: 'Polished',
    popularity: 86,
    theme: makeTheme(
      '#FAFAF7',
      '#FFFFFF',
      '#EFEDE8',
      '#1D1D1B',
      '#77756F',
      '#C2410C',
      '#737373',
      'Inter',
      'Cormorant Garamond',
      'editorial'
    ),
    content: {
      company: 'Studio North',
      product: 'A portfolio that lets the work breathe',
      audience: 'clients, creative directors, collaborators, and hiring teams',
      problem:
        'Strong creative work can undersell itself when case studies lack context, craft, and outcome.',
      solution:
        'A portfolio narrative that connects intention, process, craft, evidence, and impact.',
      differentiator: 'Quiet structure, strong presence.',
      proof:
        'The work felt more valuable because the thinking behind it was visible.',
      opportunity:
        'A portfolio that earns trust before the conversation starts.',
      callToAction:
        'Start the next collaboration with a shared standard for quality',
    },
  },
  {
    id: 'clarity-report',
    name: 'Clarity Report',
    tagline:
      'A data-forward report deck for analysis, progress, and recommendations.',
    description:
      'A dependable reporting format with executive summaries, metrics, trends, implications, ownership, and recommendation slides that remain readable.',
    category: 'Reporting',
    useCases: ['Monthly report', 'Analysis readout', 'Progress update'],
    tone: 'Analytical, composed, trustworthy',
    difficulty: 'Starter',
    popularity: 93,
    featured: true,
    theme: makeTheme(
      '#F8FAFC',
      '#FFFFFF',
      '#E0F2FE',
      '#0C4A6E',
      '#557085',
      '#0284C7',
      '#10B981',
      'Inter',
      'Libre Franklin',
      'blueprint'
    ),
    content: {
      company: 'Clarity Analytics',
      product: 'Reports that turn data into decisions',
      audience: 'analysts, executives, operators, and stakeholders',
      problem:
        'Reports often present numbers without interpretation, implication, or a clear recommended action.',
      solution:
        'A reporting narrative that connects data, insight, implication, owner, and next step.',
      differentiator: 'Readable by leadership, useful to operators.',
      proof:
        'The team finally knew what changed, why it mattered, and what to do next.',
      opportunity:
        'Reporting that creates momentum rather than passive awareness.',
      callToAction: 'Approve the recommendation and assign the next owner',
    },
  },
  {
    id: 'orbit-webinar',
    name: 'Orbit Webinar',
    tagline:
      'A engaging webinar deck with teaching flow, interaction, and conversion.',
    description:
      'A webinar-ready system with strong opening hooks, agenda clarity, content sequencing, proof moments, audience interaction, and a persuasive close.',
    category: 'Events',
    useCases: ['Webinar', 'Virtual event', 'Workshop'],
    tone: 'Engaging, friendly, polished',
    difficulty: 'Starter',
    popularity: 84,
    theme: makeTheme(
      '#101423',
      '#1A2034',
      '#242C46',
      '#F8FAFC',
      '#A5B4CF',
      '#06B6D4',
      '#A78BFA',
      'Inter',
      'Plus Jakarta Sans',
      'orbs',
      true
    ),
    content: {
      company: 'Orbit Events',
      product: 'A webinar that keeps attention from first slide to final ask',
      audience: 'prospects, customers, community members, and partners',
      problem:
        'Webinars lose audiences when the opening is slow, the teaching is dense, and the close is unclear.',
      solution:
        'A webinar narrative built around attention, interaction, practical teaching, proof, and conversion.',
      differentiator: 'Educational without becoming passive.',
      proof:
        'Attendees stayed longer because every section created a reason to keep watching.',
      opportunity: 'Virtual events that feel useful and memorable.',
      callToAction: 'Take the next step while the lesson is still actionable',
    },
  },
  {
    id: 'mosaic-creative',
    name: 'Mosaic Creative',
    tagline:
      'A vivid creative deck for concepts, moodboards, and multidisciplinary work.',
    description:
      'A flexible creative format with expressive color, modular grids, concept framing, visual placeholders, critique moments, and execution planning.',
    category: 'Creative',
    useCases: ['Creative concept', 'Moodboard', 'Design review'],
    tone: 'Playful, visual, experimental',
    difficulty: 'Advanced',
    popularity: 82,
    theme: makeTheme(
      '#FFF8F1',
      '#FFFFFF',
      '#FFE4D6',
      '#31140A',
      '#8A6A5A',
      '#F97316',
      '#D946EF',
      'Inter',
      'Bricolage Grotesque',
      'orbs'
    ),
    content: {
      company: 'Mosaic Works',
      product: 'Creative concepts that are easier to see, discuss, and approve',
      audience: 'creative teams, clients, brand leaders, and collaborators',
      problem:
        'Creative ideas are hard to evaluate when references, rationale, and execution details are scattered.',
      solution:
        'A concept narrative that connects inspiration, intention, system, craft, and production reality.',
      differentiator:
        'Expressive enough to explore, structured enough to decide.',
      proof:
        'The concept was easier to approve because everyone could see the system behind it.',
      opportunity: 'Creative work with both energy and clarity.',
      callToAction: 'Choose a direction and move it into production',
    },
  },
  {
    id: 'summit-event',
    name: 'Summit Event',
    tagline:
      'A confident event deck for conferences, kickoffs, and community moments.',
    description:
      'An event-ready format with strong opening energy, agenda structure, speaker framing, logistics, audience proof, sponsor moments, and calls to action.',
    category: 'Events',
    useCases: ['Conference', 'Kickoff', 'Community event'],
    tone: 'Inviting, energetic, organized',
    difficulty: 'Starter',
    popularity: 81,
    theme: makeTheme(
      '#F6F4FF',
      '#FFFFFF',
      '#E9E5FF',
      '#241451',
      '#6F6790',
      '#7C3AED',
      '#F59E0B',
      'Inter',
      'Space Grotesk',
      'waves'
    ),
    content: {
      company: 'Summit Collective',
      product: 'Events that feel coherent from invitation to closing moment',
      audience: 'attendees, speakers, sponsors, teams, and community members',
      problem:
        'Events feel chaotic when the audience cannot quickly understand purpose, flow, value, and action.',
      solution:
        'An event narrative that connects purpose, people, program, logistics, participation, and follow-through.',
      differentiator: 'High energy without losing operational clarity.',
      proof:
        'Attendees knew where to be, what mattered, and how to participate.',
      opportunity: 'Events that feel intentional at every touchpoint.',
      callToAction: 'Join the moment and carry the momentum forward',
    },
  },
  {
    id: 'finch-finance',
    name: 'Finch Finance',
    tagline:
      'A precise finance deck for forecasts, budgets, scenarios, and decisions.',
    description:
      'A disciplined financial format with performance summaries, scenarios, assumptions, operating plans, risk framing, ownership, and decision slides.',
    category: 'Finance',
    useCases: ['Budget review', 'Forecast', 'Financial plan'],
    tone: 'Precise, sober, credible',
    difficulty: 'Advanced',
    popularity: 85,
    theme: makeTheme(
      '#F8FAF9',
      '#FFFFFF',
      '#E7F0EA',
      '#10251A',
      '#60756A',
      '#047857',
      '#84CC16',
      'Inter',
      'IBM Plex Sans',
      'blueprint'
    ),
    content: {
      company: 'Finch Finance',
      product: 'Financial stories that make tradeoffs explicit',
      audience: 'finance leaders, executives, investors, and operators',
      problem:
        'Financial conversations stall when assumptions, scenarios, and tradeoffs are difficult to compare.',
      solution:
        'A financial narrative that links performance, assumptions, scenarios, risk, and decision quality.',
      differentiator:
        'Rigorous enough for finance, legible enough for everyone else.',
      proof:
        'The executive team could finally compare scenarios without decoding the spreadsheet first.',
      opportunity: 'Financial clarity that speeds up decisions.',
      callToAction: 'Choose the scenario and lock the operating assumptions',
    },
  },
  {
    id: 'haven-nonprofit',
    name: 'Haven Nonprofit',
    tagline:
      'A heartfelt nonprofit deck for impact stories, fundraising, and community support.',
    description:
      'A mission-centered format with human storytelling, program framing, impact metrics, credibility, community voices, funding use, and direct donation asks.',
    category: 'Nonprofit',
    useCases: ['Fundraising', 'Impact report', 'Community update'],
    tone: 'Warm, human, hopeful',
    difficulty: 'Starter',
    popularity: 83,
    theme: makeTheme(
      '#FFF9F3',
      '#FFFFFF',
      '#FDEBD3',
      '#3E2A1E',
      '#806B5D',
      '#E16A3D',
      '#3A9188',
      'Inter',
      'Fraunces',
      'paper'
    ),
    content: {
      company: 'Haven Foundation',
      product: 'Impact stories that help people feel the mission and fund it',
      audience: 'donors, volunteers, community partners, and board members',
      problem:
        'Important missions struggle for support when impact feels abstract, distant, or difficult to trust.',
      solution:
        'A nonprofit narrative that connects human need, program design, evidence, stewardship, and action.',
      differentiator: 'Emotionally resonant and operationally transparent.',
      proof:
        'Donors understood both the human story and exactly how their support would be used.',
      opportunity:
        'Support that is inspired by empathy and sustained by trust.',
      callToAction: 'Fund the next chapter of impact',
    },
  },
];

const spectrumCoreContent: DeckContent = {
  company: 'Northstar Studio',
  product: 'The universal presentation that moves a decision forward',
  audience: 'teams, leaders, customers, partners, and investors',
  problem:
    'Important presentations often begin with a blank canvas or a visually attractive template that has no narrative structure.',
  solution:
    'A complete decision narrative that connects context, evidence, recommendation, execution, ownership, proof, and next action.',
  differentiator:
    'One reusable narrative architecture with sixteen distinct visual identities.',
  proof:
    'The structure gave the team a clear story before they spent time on visual polish.',
  opportunity: 'A faster path from blank page to decision-ready presentation.',
  callToAction: 'Choose the decision, owner, and next checkpoint',
};

const spectrumCore: SlideTemplate = {
  ...seed(
    {
      ...seeds[0],
      id: 'spectrum-core',
      name: 'Spectrum Core',
      tagline:
        'One universal narrative system with sixteen switchable visual identities.',
      description:
        'The consolidated version of the original color-variant decks: one complete narrative architecture for pitches, reviews, proposals, and updates, with a theme switcher covering sixteen distinct visual systems.',
      category: 'Business',
      useCases: [
        'Investor pitch',
        'Business review',
        'Proposal',
        'Keynote',
        'General presentation',
      ],
      tone: 'Flexible, structured, polished',
      difficulty: 'Starter',
      popularity: 100,
      featured: true,
      content: spectrumCoreContent,
    },
    0
  ),
  themeVariants: seeds.map((item) => ({
    id: item.id,
    name: item.name,
    description: item.tagline,
    theme: item.theme,
  })),
};

export const wideTemplates: SlideTemplate[] = buildAdaptiveCatalog([
  spectrumCore,
  ...specializedTemplates,
]);

export const verticalTemplates: SlideTemplate[] = buildVerticalCatalog();

export const templates: SlideTemplate[] = [
  ...wideTemplates,
  ...verticalTemplates,
];

export const categories = Array.from(
  new Set(templates.map((template) => template.category))
).sort();

export const accentSwatches = [
  '#2563EB',
  '#7C3AED',
  '#EC4899',
  '#F97316',
  '#EAB308',
  '#16A34A',
  '#06B6D4',
  '#EF4444',
];

export const fontChoices = [
  { label: 'Inter', value: 'Inter, Arial, sans-serif' },
  { label: 'Space Grotesk', value: 'Space Grotesk, Inter, sans-serif' },
  { label: 'IBM Plex Sans', value: 'IBM Plex Sans, Arial, sans-serif' },
  { label: 'Manrope', value: 'Manrope, Inter, sans-serif' },
  { label: 'Georgia', value: 'Georgia, serif' },
];
