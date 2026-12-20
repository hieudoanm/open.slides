import type {
  Category,
  DeckContent,
  Motif,
  SlideSpec,
  SlideTemplate,
  SlideType,
  Theme,
} from '@/types';
import { fill, generatedFields, permuteLayoutId } from './adaptive-templates';

const fontStack = (font: string) => `${font}, Inter, Arial, sans-serif`;

type Palette = [string, string, string, string, string, string, string];

function makeTheme(
  palette: Palette,
  font: string,
  displayFont: string,
  motif: Motif,
  dark: boolean
): Theme {
  const [background, surface, surfaceAlt, ink, muted, accent, accent2] =
    palette;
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

interface SocialSeed {
  id: string;
  name: string;
  tagline: string;
  category: Category;
  useCases: string[];
  tone: string;
  difficulty: SlideTemplate['difficulty'];
  company: string;
  product: string;
  audience: string;
  domain: string;
  outcome: string;
  callToAction: string;
  motif: Motif;
  dark?: boolean;
}

const socialSeeds: SocialSeed[] = [
  {
    id: 'vertical-hook-studio',
    name: 'Hook Studio',
    tagline: 'Scroll-stopping short-form hooks',
    category: 'Marketing',
    useCases: ['TikTok hooks', 'Reels intros', 'Shorts openers'],
    tone: 'Bold, immediate, energetic',
    difficulty: 'Starter',
    company: 'Attention Lab',
    product: 'A hook system for short-form video',
    audience: 'creators, growth teams, and social editors',
    domain: 'short-form hooks',
    outcome:
      'Open every post with tension, relevance, and a reason to keep watching.',
    callToAction: 'Save the hook framework for the next post',
    motif: 'neon',
    dark: true,
  },
  {
    id: 'vertical-launch-countdown',
    name: 'Launch Countdown',
    tagline: 'A vertical countdown system for product drops',
    category: 'Product',
    useCases: ['Product launch', 'Feature countdown', 'Release teaser'],
    tone: 'Anticipatory, crisp, confident',
    difficulty: 'Starter',
    company: 'Dropframe',
    product: 'A launch sequence that builds demand day by day',
    audience: 'product marketers, founders, and launch teams',
    domain: 'product launch',
    outcome:
      'Turn a release date into a visible sequence of proof, anticipation, and action.',
    callToAction: 'Join the launch list before the drop',
    motif: 'orbs',
    dark: true,
  },
  {
    id: 'vertical-creator-course',
    name: 'Creator Course',
    tagline: 'Educational carousels and video lessons',
    category: 'Education',
    useCases: ['Creator lesson', 'Educational carousel', 'Course promo'],
    tone: 'Clear, generous, practical',
    difficulty: 'Starter',
    company: 'Lesson Loop',
    product: 'A lesson system people can finish on a phone',
    audience: 'creators, educators, coaches, and community builders',
    domain: 'creator education',
    outcome:
      'Turn expertise into short, visual lessons that are easy to save and revisit.',
    callToAction: 'Save this lesson and share it with a learner',
    motif: 'paper',
  },
  {
    id: 'vertical-product-teaser',
    name: 'Product Teaser',
    tagline: 'Feature reveals built for mobile attention',
    category: 'Product',
    useCases: ['Feature reveal', 'Product teaser', 'Launch warmup'],
    tone: 'Sleek, focused, confident',
    difficulty: 'Polished',
    company: 'Framecraft',
    product: 'A feature teaser that makes value visible fast',
    audience: 'product teams, SaaS marketers, and founders',
    domain: 'product teaser',
    outcome:
      'Reveal the problem, product moment, proof, and action without asking for a long attention span.',
    callToAction: 'Preview the feature before the public release',
    motif: 'grid',
    dark: true,
  },
  {
    id: 'vertical-founder-notes',
    name: 'Founder Notes',
    tagline: 'Personal-brand lessons with editorial authority',
    category: 'Business',
    useCases: ['Founder insight', 'Thought leadership', 'Build in public'],
    tone: 'Direct, reflective, credible',
    difficulty: 'Starter',
    company: 'Northmemo',
    product: 'A founder-note format that turns experience into useful lessons',
    audience: 'founders, operators, investors, and ambitious teams',
    domain: 'founder storytelling',
    outcome:
      'Package hard-won operating lessons into concise posts people can apply immediately.',
    callToAction: 'Follow the next founder note',
    motif: 'editorial',
  },
  {
    id: 'vertical-data-story',
    name: 'Data Story',
    tagline: 'Statistics and insights redesigned for vertical scanning',
    category: 'Reporting',
    useCases: ['Data story', 'Metric breakdown', 'Research visual'],
    tone: 'Analytical, visual, sharp',
    difficulty: 'Advanced',
    company: 'Signalform',
    product: 'A data-story system for mobile-first insight',
    audience: 'analysts, researchers, marketers, and executives',
    domain: 'data storytelling',
    outcome:
      'Turn dense evidence into a sequence of readable signals, comparisons, and implications.',
    callToAction: 'Save the chart framework for your next insight',
    motif: 'blueprint',
  },
  {
    id: 'vertical-event-hype',
    name: 'Event Hype',
    tagline: 'Countdowns, speaker reveals, and ticket pushes',
    category: 'Events',
    useCases: ['Event promo', 'Speaker reveal', 'Ticket countdown'],
    tone: 'Energetic, inviting, urgent',
    difficulty: 'Starter',
    company: 'Crowdframe',
    product: 'An event-promo system that makes the moment feel close',
    audience: 'event teams, communities, creators, and sponsors',
    domain: 'event promotion',
    outcome:
      'Build anticipation through people, program, proof, scarcity, and a simple registration action.',
    callToAction: 'Reserve a seat before the countdown ends',
    motif: 'waves',
    dark: true,
  },
  {
    id: 'vertical-testimonial-proof',
    name: 'Testimonial Proof',
    tagline: 'Customer stories compressed for social proof',
    category: 'Marketing',
    useCases: ['Customer story', 'Testimonial carousel', 'Case proof'],
    tone: 'Human, specific, trustworthy',
    difficulty: 'Starter',
    company: 'Proofline',
    product:
      'A customer-proof format that sounds like a person, not a brochure',
    audience: 'customers, founders, marketers, and sales teams',
    domain: 'customer proof',
    outcome:
      'Turn customer outcomes into credible short-form evidence with context, tension, and result.',
    callToAction: 'Read the full customer story',
    motif: 'paper',
  },
  {
    id: 'vertical-behind-scenes',
    name: 'Behind the Scenes',
    tagline: 'Process, craft, and making-of narratives',
    category: 'Creative',
    useCases: ['Behind the scenes', 'Process reveal', 'Studio story'],
    tone: 'Open, tactile, curious',
    difficulty: 'Starter',
    company: 'Process Room',
    product: 'A behind-the-scenes system that makes craft visible',
    audience: 'creative teams, makers, founders, and fans',
    domain: 'process storytelling',
    outcome:
      'Show the messy middle, decisions, craft, and outcome in a way that builds trust.',
    callToAction: 'Follow the next process drop',
    motif: 'editorial',
  },
  {
    id: 'vertical-myth-fact',
    name: 'Myth vs Fact',
    tagline: 'High-contrast educational corrections',
    category: 'Education',
    useCases: ['Myth busting', 'Educational contrast', 'Expert correction'],
    tone: 'Clear, confident, punchy',
    difficulty: 'Starter',
    company: 'Factframe',
    product: 'A correction format that is firm without becoming hostile',
    audience: 'educators, experts, institutions, and curious audiences',
    domain: 'myth busting',
    outcome:
      'Separate misconception, evidence, nuance, and action in a sequence people can remember.',
    callToAction: 'Share this with someone who repeats the myth',
    motif: 'mono',
  },
  {
    id: 'vertical-step-by-step',
    name: 'Step-by-Step',
    tagline: 'Tutorials structured for saves and rewatches',
    category: 'Education',
    useCases: ['Tutorial', 'How-to carousel', 'Process lesson'],
    tone: 'Practical, calm, useful',
    difficulty: 'Starter',
    company: 'Howframe',
    product: 'A tutorial format people can follow without pausing every second',
    audience: 'learners, creators, educators, and operators',
    domain: 'step-by-step teaching',
    outcome:
      'Break a useful process into visible steps, mistakes, proof, and a final action.',
    callToAction: 'Save this tutorial for when you need it',
    motif: 'grid',
  },
  {
    id: 'vertical-trend-response',
    name: 'Trend Response',
    tagline: 'Fast, structured reactions to news and trends',
    category: 'Marketing',
    useCases: ['Trend response', 'News commentary', 'Hot take'],
    tone: 'Fast, sharp, disciplined',
    difficulty: 'Advanced',
    company: 'Signaldesk',
    product: 'A rapid-response format that adds signal instead of noise',
    audience: 'experts, analysts, creators, and communications teams',
    domain: 'trend response',
    outcome:
      'Move from what happened to why it matters, what is uncertain, and what to watch next.',
    callToAction: 'Follow for the next evidence-led response',
    motif: 'neon',
    dark: true,
  },
  {
    id: 'vertical-community-spotlight',
    name: 'Community Spotlight',
    tagline: 'Member stories, UGC, and community proof',
    category: 'Marketing',
    useCases: ['Community spotlight', 'UGC feature', 'Member story'],
    tone: 'Warm, celebratory, inclusive',
    difficulty: 'Starter',
    company: 'Commonframe',
    product: 'A community spotlight system that puts people first',
    audience: 'community teams, creators, members, and partners',
    domain: 'community storytelling',
    outcome:
      'Turn member work, identity, contribution, and impact into a repeatable social format.',
    callToAction: 'Nominate the next community spotlight',
    motif: 'orbs',
  },
  {
    id: 'vertical-offer-launch',
    name: 'Offer Launch',
    tagline: 'Promotions with value, proof, urgency, and action',
    category: 'Marketing',
    useCases: ['Offer launch', 'Promotion', 'Sales campaign'],
    tone: 'Persuasive, clear, energetic',
    difficulty: 'Polished',
    company: 'Offerlab',
    product: 'An offer sequence that sells without hiding the tradeoff',
    audience: 'buyers, growth teams, founders, and sales teams',
    domain: 'offer marketing',
    outcome:
      'Connect pain, promise, proof, bonus, urgency, risk reversal, and action in mobile form.',
    callToAction: 'Claim the offer before the window closes',
    motif: 'waves',
    dark: true,
  },
  {
    id: 'vertical-feature-benefit',
    name: 'Feature Benefit',
    tagline: 'Translate product capabilities into human outcomes',
    category: 'Product',
    useCases: ['Feature benefit', 'Product marketing', 'Value explainer'],
    tone: 'Precise, useful, customer-led',
    difficulty: 'Polished',
    company: 'Benefitworks',
    product: 'A feature-to-benefit system for mobile product marketing',
    audience: 'product marketers, founders, buyers, and sales teams',
    domain: 'feature marketing',
    outcome:
      'Move beyond feature lists by showing the user moment, friction, capability, proof, and result.',
    callToAction: 'Try the feature in the product',
    motif: 'blueprint',
  },
  {
    id: 'vertical-qa-session',
    name: 'Q&A Session',
    tagline: 'Audience questions answered as a vertical series',
    category: 'Education',
    useCases: ['Q&A post', 'AMA recap', 'Audience questions'],
    tone: 'Helpful, conversational, direct',
    difficulty: 'Starter',
    company: 'Answerline',
    product: 'A Q&A format that makes expert answers easy to scan',
    audience: 'creators, experts, communities, and customer teams',
    domain: 'audience Q&A',
    outcome:
      'Turn recurring questions into concise, credible answers with context and a useful next step.',
    callToAction: 'Submit the next question in the comments',
    motif: 'paper',
  },
  {
    id: 'vertical-case-snapshot',
    name: 'Case Snapshot',
    tagline: 'Mini case studies with context, action, and result',
    category: 'Business',
    useCases: ['Mini case study', 'Client result', 'Impact snapshot'],
    tone: 'Evidence-led, crisp, credible',
    difficulty: 'Polished',
    company: 'Resultframe',
    product: 'A compact case-study system for social proof',
    audience: 'buyers, clients, founders, and revenue teams',
    domain: 'case study storytelling',
    outcome:
      'Compress context, constraint, intervention, evidence, result, and lesson into a mobile narrative.',
    callToAction: 'Download the full case study',
    motif: 'grid',
    dark: true,
  },
  {
    id: 'vertical-wellness-series',
    name: 'Wellness Series',
    tagline: 'Habit, health, and care education with calm structure',
    category: 'Education',
    useCases: ['Wellness education', 'Habit series', 'Care guidance'],
    tone: 'Calm, humane, grounded',
    difficulty: 'Polished',
    company: 'Carecadence',
    product: 'A wellness format that teaches without alarmism',
    audience: 'wellness creators, clinicians, coaches, and communities',
    domain: 'wellness education',
    outcome:
      'Turn sensitive guidance into calm, evidence-aware, actionable frames.',
    callToAction: 'Save the habit guide for later',
    motif: 'waves',
  },
  {
    id: 'vertical-finance-explain',
    name: 'Finance Explain',
    tagline: 'Financial literacy with visible tradeoffs',
    category: 'Finance',
    useCases: ['Finance explainer', 'Money literacy', 'Fintech education'],
    tone: 'Sober, clear, trustworthy',
    difficulty: 'Advanced',
    company: 'Ledgerly',
    product: 'A finance-explainer system that makes assumptions visible',
    audience: 'consumers, fintech teams, educators, and advisors',
    domain: 'financial education',
    outcome:
      'Explain money decisions through context, math, risk, tradeoff, and a responsible next step.',
    callToAction: 'Save this before making the decision',
    motif: 'blueprint',
  },
  {
    id: 'vertical-saas-changelog',
    name: 'SaaS Changelog',
    tagline: 'Product updates users can understand in seconds',
    category: 'Product',
    useCases: ['Changelog', 'Product update', 'Release notes'],
    tone: 'Concise, useful, transparent',
    difficulty: 'Starter',
    company: 'Shipnotes',
    product: 'A changelog format that turns shipping into adoption',
    audience: 'users, product teams, customer success, and founders',
    domain: 'product updates',
    outcome:
      'Connect what changed, who it helps, how to use it, and what comes next.',
    callToAction: 'Open the product and try the update',
    motif: 'mono',
  },
  {
    id: 'vertical-app-growth',
    name: 'App Growth',
    tagline: 'Mobile growth loops and experiment stories',
    category: 'Marketing',
    useCases: ['App growth', 'Experiment recap', 'Growth loop'],
    tone: 'Analytical, fast, practical',
    difficulty: 'Advanced',
    company: 'Loopmetrics',
    product: 'A growth-story format for mobile-first teams',
    audience: 'growth teams, app founders, marketers, and analysts',
    domain: 'app growth',
    outcome:
      'Show the growth hypothesis, experiment, evidence, learning, and next iteration clearly.',
    callToAction: 'Save the experiment template',
    motif: 'neon',
    dark: true,
  },
  {
    id: 'vertical-sustainability-story',
    name: 'Sustainability Story',
    tagline: 'Impact evidence without vague green claims',
    category: 'Nonprofit',
    useCases: ['Impact story', 'Sustainability report', 'Climate campaign'],
    tone: 'Grounded, transparent, hopeful',
    difficulty: 'Advanced',
    company: 'Proofplanet',
    product: 'An impact-story system that connects claims to evidence',
    audience: 'impact teams, donors, customers, and communities',
    domain: 'sustainability communication',
    outcome:
      'Pair human impact with measurable evidence, uncertainty, tradeoffs, and participation.',
    callToAction: 'Join the next measurable action',
    motif: 'paper',
  },
  {
    id: 'vertical-recruiting-spotlight',
    name: 'Recruiting Spotlight',
    tagline: 'Roles, teams, and employer proof in vertical form',
    category: 'Business',
    useCases: ['Hiring post', 'Employer brand', 'Team spotlight'],
    tone: 'Inviting, concrete, honest',
    difficulty: 'Starter',
    company: 'Teamvisible',
    product: 'A recruiting format that shows the real work and team',
    audience: 'candidates, hiring teams, employees, and founders',
    domain: 'recruiting communication',
    outcome:
      'Move beyond generic culture claims by showing the problem, team, craft, support, and application path.',
    callToAction: 'Apply or refer someone who should see this',
    motif: 'grid',
  },
  {
    id: 'vertical-research-bites',
    name: 'Research Bites',
    tagline: 'Studies and insights distilled without losing nuance',
    category: 'Education',
    useCases: ['Research summary', 'Insight series', 'Study breakdown'],
    tone: 'Curious, rigorous, accessible',
    difficulty: 'Advanced',
    company: 'Studyframe',
    product: 'A research format that respects evidence and attention',
    audience: 'researchers, educators, analysts, and curious audiences',
    domain: 'research communication',
    outcome:
      'Separate claim, method, evidence, limitation, implication, and next question.',
    callToAction: 'Save the study breakdown for later',
    motif: 'editorial',
  },
  {
    id: 'vertical-design-process',
    name: 'Design Process',
    tagline: 'Visual craft, critique, and creative decisions',
    category: 'Creative',
    useCases: ['Design process', 'Creative critique', 'Portfolio story'],
    tone: 'Visual, reflective, precise',
    difficulty: 'Polished',
    company: 'Craftline',
    product: 'A design-process format that makes taste explainable',
    audience: 'designers, creative teams, clients, and students',
    domain: 'design process',
    outcome:
      'Show references, constraints, iterations, critique, system decisions, and final craft.',
    callToAction: 'Follow the next design breakdown',
    motif: 'orbs',
  },
  {
    id: 'vertical-travel-drop',
    name: 'Travel Drop',
    tagline: 'Destination stories and itinerary-driven visuals',
    category: 'Creative',
    useCases: ['Travel story', 'Itinerary post', 'Destination guide'],
    tone: 'Atmospheric, useful, inviting',
    difficulty: 'Starter',
    company: 'Wanderframe',
    product: 'A travel-story system that combines mood with usable detail',
    audience: 'travelers, creators, hospitality teams, and communities',
    domain: 'travel storytelling',
    outcome:
      'Balance place, feeling, practical detail, cost, timing, and a save-worthy itinerary.',
    callToAction: 'Save this itinerary for your next trip',
    motif: 'waves',
  },
  {
    id: 'vertical-food-series',
    name: 'Food Series',
    tagline: 'Recipes, restaurants, and food stories in vertical frames',
    category: 'Creative',
    useCases: ['Recipe post', 'Restaurant promo', 'Food series'],
    tone: 'Appetizing, warm, practical',
    difficulty: 'Starter',
    company: 'Tasteframe',
    product: 'A food-story format people can save and cook from',
    audience: 'food creators, restaurants, home cooks, and local audiences',
    domain: 'food storytelling',
    outcome:
      'Sequence craving, ingredients, process, texture, proof, and a useful save or visit action.',
    callToAction: 'Save the recipe or plan the visit',
    motif: 'paper',
  },
  {
    id: 'vertical-nonprofit-appeal',
    name: 'Nonprofit Appeal',
    tagline: 'Mission stories with dignity, proof, and a clear ask',
    category: 'Nonprofit',
    useCases: ['Fundraising appeal', 'Mission story', 'Donation campaign'],
    tone: 'Human, dignified, hopeful',
    difficulty: 'Polished',
    company: 'Commoncause',
    product: 'A mission-appeal format that respects the people it represents',
    audience: 'donors, volunteers, partners, and community members',
    domain: 'nonprofit storytelling',
    outcome:
      'Connect human need, program design, evidence, stewardship, urgency, and action.',
    callToAction: 'Donate or share the mission today',
    motif: 'editorial',
  },
  {
    id: 'vertical-podcast-promo',
    name: 'Podcast Promo',
    tagline: 'Episode clips, quotes, and listener conversion',
    category: 'Events',
    useCases: ['Podcast promo', 'Episode clip', 'Quote reel'],
    tone: 'Conversational, sharp, inviting',
    difficulty: 'Starter',
    company: 'Clipcast',
    product: 'A podcast-promo system that turns moments into listens',
    audience: 'podcasters, producers, guests, and listeners',
    domain: 'podcast promotion',
    outcome:
      'Lead with the strongest moment, then add context, credibility, tension, and a listening action.',
    callToAction: 'Listen to the full episode',
    motif: 'neon',
    dark: true,
  },
  {
    id: 'vertical-newsletter-promo',
    name: 'Newsletter Promo',
    tagline: 'Signup sequences that prove recurring value',
    category: 'Marketing',
    useCases: ['Newsletter promo', 'Signup campaign', 'Editorial proof'],
    tone: 'Useful, consistent, credible',
    difficulty: 'Starter',
    company: 'Inboxproof',
    product:
      'A newsletter format that shows why the next issue is worth attention',
    audience: 'writers, creators, marketers, and readers',
    domain: 'newsletter growth',
    outcome:
      'Prove value through examples, cadence, reader outcomes, editorial promise, and signup action.',
    callToAction: 'Subscribe before the next issue',
    motif: 'blueprint',
  },
  {
    id: 'vertical-webinar-promo',
    name: 'Webinar Promo',
    tagline: 'Registration posts with outcome-led proof',
    category: 'Events',
    useCases: ['Webinar promo', 'Live session', 'Registration push'],
    tone: 'Useful, energetic, organized',
    difficulty: 'Starter',
    company: 'Sessionloop',
    product:
      'A webinar-promo system that sells the outcome, not the calendar invite',
    audience: 'prospects, customers, communities, and event teams',
    domain: 'webinar promotion',
    outcome:
      'Show the problem, promise, speaker proof, agenda, urgency, and registration path.',
    callToAction: 'Register for the live session',
    motif: 'grid',
    dark: true,
  },
  {
    id: 'vertical-campaign-burst',
    name: 'Campaign Burst',
    tagline: 'Announcements and advocacy built for rapid distribution',
    category: 'Marketing',
    useCases: ['Campaign announcement', 'Advocacy post', 'Launch burst'],
    tone: 'Bold, organized, urgent',
    difficulty: 'Polished',
    company: 'Burstworks',
    product: 'A campaign format that turns one message into coordinated action',
    audience: 'campaign teams, nonprofits, creators, and communities',
    domain: 'campaign communication',
    outcome:
      'Align message, evidence, audience, distribution, escalation, and a measurable participation action.',
    callToAction: 'Share the campaign and take the next action',
    motif: 'mono',
    dark: true,
  },
];

const palettes: Palette[] = [
  ['#070A16', '#111832', '#1D294D', '#F7F8FF', '#98A3C5', '#7C5CFF', '#21D4A7'],
  ['#080D1D', '#101A33', '#1A2B55', '#F5F8FF', '#91A0C8', '#38BDF8', '#F472B6'],
  ['#FFF8ED', '#FFFFFF', '#F3E4C8', '#2E2115', '#82715F', '#D97706', '#2563EB'],
  ['#08131F', '#102336', '#18354F', '#F1F8FF', '#8CA6BC', '#06B6D4', '#A3E635'],
  ['#FBF7F0', '#FFFFFF', '#ECE1D2', '#2F261E', '#847366', '#9A5B33', '#355E3B'],
  ['#F5F9FF', '#FFFFFF', '#DCEAFF', '#10243E', '#60799B', '#2563EB', '#14B8A6'],
  ['#130A1F', '#241237', '#381D52', '#FFF7FF', '#BCA4CF', '#D946EF', '#FACC15'],
  ['#FFF8F5', '#FFFFFF', '#F7E1D7', '#352019', '#8A6E63', '#E16A3D', '#3A9188'],
  ['#F4F0EA', '#FFFDF8', '#E1D8CA', '#27221D', '#7C7367', '#686256', '#D97706'],
  ['#F7F7F2', '#FFFFFF', '#E3E5D8', '#20251A', '#6F7565', '#4D7C0F', '#0F766E'],
  ['#F5F8FF', '#FFFFFF', '#E0E8FA', '#17233D', '#687896', '#4F46E5', '#F97316'],
  ['#0B0B10', '#171722', '#252536', '#FBFBFF', '#A1A1B8', '#F43F5E', '#38BDF8'],
  ['#F7FBF7', '#FFFFFF', '#DFF0E3', '#183126', '#657C6E', '#16A34A', '#F59E0B'],
  ['#100B18', '#1E162D', '#30234A', '#FBF7FF', '#A995C2', '#8B5CF6', '#FB7185'],
  ['#F4FAFB', '#FFFFFF', '#DAEDF2', '#12313A', '#607D87', '#0284C7', '#84CC16'],
  ['#FFF9F4', '#FFFFFF', '#F4E3D3', '#352417', '#826A58', '#C2410C', '#0F766E'],
  ['#07160F', '#10251B', '#193828', '#F2FFF8', '#8CA99A', '#34D399', '#FBBF24'],
  ['#F6F7FB', '#FFFFFF', '#E2E4F0', '#252839', '#73778D', '#5850EC', '#0EA5E9'],
  ['#F8FAF9', '#FFFFFF', '#E4ECE7', '#10251A', '#63776B', '#047857', '#65A30D'],
  ['#0A1020', '#131D35', '#203056', '#F4F7FF', '#8E9DBF', '#60A5FA', '#A78BFA'],
  ['#F4FBF7', '#FFFFFF', '#DDF0E5', '#173227', '#64796D', '#059669', '#CA8A04'],
  ['#FFF7ED', '#FFFFFF', '#F4E2C8', '#312315', '#806B50', '#EA580C', '#2563EB'],
  ['#F7F5FF', '#FFFFFF', '#E5DFFA', '#2A2142', '#746A8D', '#6D28D9', '#EC4899'],
  ['#FAF7F1', '#FFFFFF', '#E9DFCE', '#29231B', '#7B7060', '#A16207', '#4D7C0F'],
  ['#F5F3EF', '#FFFFFF', '#E4DED1', '#262119', '#7D7467', '#C2410C', '#0F766E'],
  ['#FFF9F0', '#FFFFFF', '#F3E4C9', '#352414', '#846B4F', '#D97706', '#DC2626'],
  ['#FFF7F2', '#FFFFFF', '#F5DFD1', '#3A2118', '#876859', '#C44E32', '#2F855A'],
  ['#0D0B16', '#1A162B', '#2B2348', '#F8F6FF', '#A79FC4', '#A855F7', '#22D3EE'],
  ['#F6F8FC', '#FFFFFF', '#E1E7F2', '#1F2937', '#687386', '#334155', '#0284C7'],
  ['#07111F', '#0D1B2E', '#17283F', '#F5F8FF', '#91A0BA', '#3B82F6', '#F59E0B'],
  ['#0C0A12', '#1B1526', '#2D2440', '#FAF7FF', '#A295BC', '#E879F9', '#34D399'],
  ['#090E14', '#14202D', '#23364A', '#F2F8FF', '#8BA1B7', '#06B6D4', '#F97316'],
];

const fontPairs: Array<[string, string]> = [
  ['Inter', 'Archivo'],
  ['Inter', 'Space Grotesk'],
  ['Inter', 'IBM Plex Sans'],
  ['Inter', 'Manrope'],
  ['Inter', 'Plus Jakarta Sans'],
  ['Inter', 'Libre Franklin'],
  ['Inter', 'Fraunces'],
  ['Inter', 'Barlow Condensed'],
];

interface ProgramEntry {
  type: SlideType;
  eyebrow: string;
  title: string;
  subtitle: string;
  visual: string;
  note: string;
}

const verticalProgram: ProgramEntry[] = [
  {
    type: 'cover',
    eyebrow: '{company}',
    title: '{product}',
    subtitle: '{opportunity}',
    visual: 'Vertical opening frame',
    note: 'Open with the sharpest version of the promise. The first frame must communicate relevance before motion or sound.',
  },
  {
    type: 'memo',
    eyebrow: 'Setup',
    title: 'The context in one glance',
    subtitle: 'One frame of context before the sequence starts moving.',
    visual: 'Annotated setup card',
    note: 'Keep the setup short. Viewers should know who this is for and why it matters within a few seconds.',
  },
  {
    type: 'poster',
    eyebrow: 'Hook',
    title: 'Make {domain} impossible to scroll past',
    subtitle: '{differentiator}',
    visual: 'Large-format mobile hook',
    note: 'This is the boldest statement in the sequence. Use plain language and avoid qualifying the hook too early.',
  },
  {
    type: 'agenda',
    eyebrow: 'Sequence',
    title: 'What this post will cover',
    subtitle: 'Hook, context, proof, then one clear action.',
    visual: 'Four-part vertical sequence',
    note: 'Preview the journey without listing every frame. The sequence itself should feel easy to finish.',
  },
  {
    type: 'problem',
    eyebrow: 'The friction',
    title: '{problem}',
    subtitle:
      'The cost is attention, trust, and action lost one frame at a time.',
    visual: 'Mobile friction map',
    note: 'Name the audience friction precisely. Do not open with a broad market problem.',
  },
  {
    type: 'editorial',
    eyebrow: 'Human moment',
    title: 'Speak to the person holding the phone',
    subtitle:
      'Context, emotion, constraints, and environment shape what people notice.',
    visual: 'Audience portrait frame',
    note: 'Make the audience feel recognized before introducing the system or recommendation.',
  },
  {
    type: 'solution',
    eyebrow: 'The response',
    title: '{solution}',
    subtitle: 'One idea per frame, visible proof, and a single next action.',
    visual: 'Vertical system concept',
    note: 'Frame this as a practical system for attention, not a collection of decorative slides.',
  },
  {
    type: 'framework',
    eyebrow: 'Framework',
    title: 'One idea per frame',
    subtitle: 'Hook, setup, proof, and action stay visible but never compete.',
    visual: 'Four-part vertical framework',
    note: 'Use this frame to explain the underlying structure before the detailed proof.',
  },
  {
    type: 'split',
    eyebrow: 'Contrast',
    title: 'Separate the hook from the payload',
    subtitle:
      'Attention opens the door; usefulness gives people a reason to stay.',
    visual: 'Two-part attention contrast',
    note: 'Clarify what earns attention versus what creates durable value.',
  },
  {
    type: 'dashboard',
    eyebrow: 'Signal check',
    title: 'Know what the audience saw first',
    subtitle:
      'Retention, saves, shares, and clicks answer different questions.',
    visual: 'Mobile signal dashboard',
    note: 'Treat metrics as diagnostic signals rather than a single vanity score.',
  },
  {
    type: 'stats',
    eyebrow: 'Proof signals',
    title: 'Numbers that earn the next second',
    subtitle:
      'Use a small set of measures the audience can verify and remember.',
    visual: 'Vertical proof scoreboard',
    note: 'Replace directional metrics with real performance data before publishing.',
  },
  {
    type: 'funnel',
    eyebrow: 'Attention path',
    title: 'Where viewers drop or continue',
    subtitle:
      'The first transition usually determines whether the rest of the post gets seen.',
    visual: 'Vertical attention funnel',
    note: 'Focus on the exact frame transition where attention is gained or lost.',
  },
  {
    type: 'process',
    eyebrow: 'Build sequence',
    title: 'From raw idea to post-ready frames',
    subtitle:
      'Draft, compress, visualize, proof, and publish as separate decisions.',
    visual: 'Vertical production chain',
    note: 'Show the production sequence as a repeatable system rather than a one-off burst of effort.',
  },
  {
    type: 'lanes',
    eyebrow: 'Roles',
    title: 'One owner for every frame',
    subtitle:
      'Strategy, copy, design, review, and distribution need visible ownership.',
    visual: 'Creative ownership lanes',
    note: 'Resolve ownership before production begins so feedback does not become anonymous pressure.',
  },
  {
    type: 'kanban',
    eyebrow: 'Production board',
    title: 'Keep the post moving',
    subtitle:
      'Draft, design, review, scheduled, and published work should be visible.',
    visual: 'Vertical production board',
    note: 'Use the board to expose bottlenecks, not to create status theater.',
  },
  {
    type: 'storyboard',
    eyebrow: 'Storyboard',
    title: 'Show the moment before explaining it',
    subtitle: 'Concrete moments outperform abstract claims on a small screen.',
    visual: 'Six-frame mobile storyboard',
    note: 'Invite the audience to imagine the moment first, then explain the system behind it.',
  },
  {
    type: 'gallery',
    eyebrow: 'Proof gallery',
    title: 'Evidence that works at phone size',
    subtitle: 'Examples, artifacts, and reactions need room to be legible.',
    visual: 'Mobile proof gallery',
    note: 'Use the strongest proof artifact and connect it directly to the claim.',
  },
  {
    type: 'radial',
    eyebrow: 'Ecosystem',
    title: 'Every channel reinforces the same idea',
    subtitle:
      'Short-form, carousel, story, comment, and profile should not tell different stories.',
    visual: 'Vertical channel ecosystem',
    note: 'Show how each surface reinforces the same central idea without copying the exact same asset.',
  },
  {
    type: 'comparison',
    eyebrow: 'Tradeoff',
    title: 'Make the creative tradeoff explicit',
    subtitle:
      'Speed, polish, reach, trust, and conversion rarely maximize at the same time.',
    visual: 'Creative option comparison',
    note: 'Explain what the chosen creative direction intentionally accepts.',
  },
  {
    type: 'matrix',
    eyebrow: 'Priorities',
    title: 'Post what earns attention and trust',
    subtitle: 'The best ideas are legible, credible, useful, and distinct.',
    visual: 'Mobile priority matrix',
    note: 'Use the matrix to remove weak ideas before production starts.',
  },
  {
    type: 'spotlight',
    eyebrow: 'Key metric',
    title: 'One signal decides the next iteration',
    subtitle:
      'Choose the measure that best represents the audience behavior you need.',
    visual: 'High-contrast mobile metric',
    note: 'Explain what this signal should change in the next iteration.',
  },
  {
    type: 'scorecard',
    eyebrow: 'Scorecard',
    title: 'Score the post before publishing',
    subtitle:
      'Hook, clarity, proof, craft, and action should each pass a visible bar.',
    visual: 'Vertical creative scorecard',
    note: 'Use the scorecard as a quality gate, not as a substitute for audience feedback.',
  },
  {
    type: 'risk',
    eyebrow: 'Risks',
    title: 'Avoid the failure modes early',
    subtitle:
      'The common risks are confusion, overclaiming, weak proof, and too many actions.',
    visual: 'Creative risk register',
    note: 'Name the risk most likely to damage trust or performance.',
  },
  {
    type: 'resources',
    eyebrow: 'Resources',
    title: 'Match effort to the real bottleneck',
    subtitle:
      'Time, design, evidence, review, and distribution are different constraints.',
    visual: 'Creative resource map',
    note: 'Make the production investment concrete enough to adjust.',
  },
  {
    type: 'timeline',
    eyebrow: 'Rollout',
    title: 'Sequence the drop, not just the post',
    subtitle:
      'Tease, publish, respond, remix, and measure as one learning loop.',
    visual: 'Vertical rollout timeline',
    note: 'Emphasize learning gates and follow-up moments rather than dates alone.',
  },
  {
    type: 'schedule',
    eyebrow: 'Cadence',
    title: 'Turn posting into a rhythm',
    subtitle:
      'A sustainable cadence protects quality and creates enough evidence to iterate.',
    visual: 'Weekly vertical cadence',
    note: 'Describe the purpose of each recurring production moment.',
  },
  {
    type: 'checklist',
    eyebrow: 'Readiness',
    title: 'Do not publish before these checks',
    subtitle:
      'Readable type, one idea, visible proof, sound-off clarity, and one action.',
    visual: 'Vertical publishing checklist',
    note: 'Use this as a final quality bar before export or publishing.',
  },
  {
    type: 'decision',
    eyebrow: 'Decision',
    title: 'Choose the next iteration explicitly',
    subtitle:
      'Keep, revise, remix, or retire the format based on the clearest audience signal.',
    visual: 'Creative decision canvas',
    note: 'End the review with a decision rather than a vague intention to test more.',
  },
  {
    type: 'team',
    eyebrow: 'Team',
    title: 'A small team with visible ownership',
    subtitle:
      'Strategy, copy, design, review, and distribution stay connected.',
    visual: 'Mobile content team',
    note: 'Keep the team small enough to move and explicit enough to resolve feedback.',
  },
  {
    type: 'quote',
    eyebrow: 'Audience voice',
    title: 'The audience should repeat the point',
    subtitle:
      'A useful post gives people language they can remember and share.',
    visual: 'Audience voice frame',
    note: 'Use a credible audience reaction and connect it to the central promise.',
  },
  {
    type: 'section',
    eyebrow: 'Synthesis',
    title: 'Everything points to one action',
    subtitle: 'The hook, evidence, proof, and structure now converge.',
    visual: 'Vertical synthesis divider',
    note: 'Pause here and make the logical convergence explicit before the final ask.',
  },
  {
    type: 'closing',
    eyebrow: 'Next action',
    title: '{callToAction}',
    subtitle:
      'Save, share, comment, follow, or click — choose one primary action.',
    visual: 'Vertical commitment frame',
    note: 'End with one action. Do not ask the audience to do everything.',
  },
];

function socialContent(seed: SocialSeed): DeckContent {
  return {
    company: seed.company,
    product: seed.product,
    audience: seed.audience,
    domain: seed.domain,
    problem: `${seed.domain} loses attention when the hook, context, proof, and action compete in one crowded frame.`,
    solution: `A vertical ${seed.domain} system that sequences one idea per frame and keeps the next action visible.`,
    differentiator: `Designed for silent autoplay, fast scanning, mobile typography, and ${seed.useCases[0].toLowerCase()} workflows.`,
    proof: `Replace the placeholder signals with real retention, saves, shares, comments, clicks, and conversion evidence.`,
    opportunity: seed.outcome,
    callToAction: seed.callToAction,
  };
}

function verticalBlueprint(seed: SocialSeed, index: number): SlideTemplate {
  const [font, displayFont] = fontPairs[index % fontPairs.length];
  return {
    id: seed.id,
    name: seed.name,
    tagline: seed.tagline,
    description: `A vertical 9:16 template system for ${seed.useCases
      .map((item) => item.toLowerCase())
      .join(
        ', '
      )}, built around mobile hooks, concise proof, and one clear action.`,
    category: seed.category,
    useCases: seed.useCases,
    tone: seed.tone,
    difficulty: seed.difficulty,
    popularity: 100 - index,
    format: 'vertical',
    theme: makeTheme(
      palettes[index % palettes.length],
      font,
      displayFont,
      seed.motif,
      seed.dark ?? false
    ),
    content: socialContent(seed),
    slides: [],
  };
}

function buildVerticalSlides(
  template: SlideTemplate,
  templateIndex: number
): SlideSpec[] {
  return verticalProgram.map((entry, slideIndex) => {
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

export function buildVerticalCatalog(): SlideTemplate[] {
  return socialSeeds.map((seed, index) => {
    const blueprint = verticalBlueprint(seed, index);
    return { ...blueprint, slides: buildVerticalSlides(blueprint, index) };
  });
}
