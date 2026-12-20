import type {
  ComparisonItem,
  DeckContent,
  Motif,
  SlideTemplate,
  Stat,
  Step,
  Theme,
} from '@/types';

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

const stat = (value: string, label: string, detail?: string): Stat => ({
  value,
  label,
  detail,
});

const step = (title: string, detail: string): Step => ({ title, detail });

const column = (
  title: string,
  detail: string,
  highlight = false
): ComparisonItem => ({ title, detail, highlight });

const content = (item: DeckContent): DeckContent => item;

type HorizontalTemplateInput = Omit<SlideTemplate, 'format'> & {
  format?: SlideTemplate['format'];
};

function annotate(template: HorizontalTemplateInput): SlideTemplate {
  return {
    format: 'wide',
    ...template,
    slides: template.slides.map((slide, index) => ({
      ...slide,
      notes:
        slide.notes ??
        `Introduce “${slide.title}”, explain why this ${slide.type} view matters at this point in the narrative, and connect it to the decision or action on the next slide. Slide ${index + 1} of ${template.slides.length}.`,
    })),
  };
}

const rawTemplates: HorizontalTemplateInput[] = [
  {
    id: 'editorial-impact-report',
    name: 'Editorial Impact Report',
    tagline:
      'A magazine-style report system for impact narratives, evidence, and stewardship.',
    description:
      'Built for annual reports, nonprofit updates, and executive impact narratives that need editorial pacing, human stories, large evidence moments, and document-grade transparency.',
    category: 'Reporting',
    useCases: ['Annual report', 'Impact report', 'Board update'],
    tone: 'Editorial, humane, credible',
    difficulty: 'Polished',
    popularity: 96,
    theme: makeTheme(
      '#F7F1E8',
      '#FFFDF8',
      '#E8DCCB',
      '#2B2118',
      '#7B6A5A',
      '#A94D32',
      '#2F7567',
      'Inter',
      'Fraunces',
      'editorial'
    ),
    content: content({
      company: 'Beacon Impact',
      product: 'A year of measurable community progress',
      audience: 'donors, board members, partners, and community leaders',
      problem:
        'Impact work is often documented as either a dense compliance report or a sentimental story without enough evidence.',
      solution:
        'An editorial report system that pairs human context with clear metrics, program design, financial stewardship, and next-step accountability.',
      differentiator: 'Magazine pacing with boardroom evidence.',
      proof:
        'Readers could move from the human story to the operating evidence without losing trust or momentum.',
      opportunity: 'Impact communication that people actually finish reading.',
      callToAction: 'Sponsor the next year of measurable impact',
    }),
    slides: [
      {
        type: 'poster',
        posterVariant: 'card',
        eyebrow: 'Beacon Impact',
        title: 'A year of measurable community progress',
        subtitle:
          'An editorial impact report for donors, board members, partners, and community leaders.',
        bullets: [
          '2026 annual impact report',
          'Program evidence and financial stewardship',
        ],
        visualLabel: 'Community impact cover image',
      },
      {
        type: 'section',
        eyebrow: 'Section 01',
        title: 'The year in context',
        subtitle:
          'What changed, why it mattered, and where the mission concentrated its effort.',
        bullets: [
          'Demand for services increased in every operating region.',
          'Programs shifted from emergency response toward durable stability.',
          'Evidence collection became part of delivery rather than an afterthought.',
        ],
      },
      {
        type: 'editorial',
        eyebrow: 'The human context',
        title: 'Behind every metric is a household trying to regain stability',
        subtitle:
          'Important missions struggle for support when impact feels abstract, distant, or difficult to trust.',
        bullets: [
          'Start with the lived problem before introducing the program model.',
          'Use specific, respectful language rather than generalized need.',
          'Connect the story directly to the measurable outcome that follows.',
        ],
        visualLabel: 'Portrait or field photography',
      },
      {
        type: 'spotlight',
        eyebrow: 'Headline evidence',
        title: 'Progress that can be understood at a glance',
        stats: [
          stat('18,420', 'people reached', 'Across all active programs'),
          stat(
            '87%',
            'stable after six months',
            'Measured through follow-up interviews'
          ),
          stat(
            '42',
            'community partners',
            'Local organizations coordinating care'
          ),
        ],
      },
      {
        type: 'dashboard',
        eyebrow: 'Program performance',
        title: 'Outcomes improved while cost per participant stayed controlled',
        stats: [
          stat('94%', 'program completion', 'Up eight points year over year'),
          stat(
            '$312',
            'cost per participant',
            'Down eleven percent year over year'
          ),
          stat(
            '6.2 mo',
            'median stability duration',
            'Measured after program exit'
          ),
        ],
        columns: [
          column(
            'Access',
            'Expanded intake hours and mobile service delivery.'
          ),
          column(
            'Quality',
            'Introduced consistent outcome measurement and coaching.'
          ),
          column(
            'Efficiency',
            'Shared operations across regional partners.',
            true
          ),
        ],
      },
      {
        type: 'editorial',
        eyebrow: 'Program model',
        title: 'A simple operating model makes complex support easier to trust',
        subtitle:
          'The program connects intake, stabilization, coaching, and community referral into one visible participant journey.',
        bullets: [
          'One intake record follows the participant across services.',
          'Coaches own milestones rather than disconnected activities.',
          'Partner referrals are measured for completion, not just volume.',
        ],
        visualLabel: 'Program journey illustration',
      },
      {
        type: 'gallery',
        eyebrow: 'Field notes',
        title: 'Four moments that show the model working',
        columns: [
          column(
            'Housing bridge',
            'A family moves from emergency shelter into stable housing.'
          ),
          column(
            'Workforce coaching',
            'A participant completes certification and accepts a new role.',
            true
          ),
          column(
            'Community clinic',
            'Mobile care reaches a neighborhood with limited transport.'
          ),
          column(
            'Partner network',
            'Local organizations coordinate shared intake and referral.'
          ),
        ],
      },
      {
        type: 'memo',
        eyebrow: 'Stewardship memo',
        title: 'How every unrestricted dollar was allocated',
        subtitle:
          'A transparent allocation summary for donors and board reviewers.',
        bullets: [
          '64% directly funded participant programs and frontline delivery.',
          '21% strengthened partner coordination, measurement, and training.',
          '15% supported operations, compliance, and organizational resilience.',
        ],
      },
      {
        type: 'quote',
        eyebrow: 'Community voice',
        title: 'Participant testimony',
        quote:
          'For the first time, I did not have to retell my story at every door. The support finally felt connected.',
        quoteBy: 'Program participant, housing stability cohort',
      },
      {
        type: 'checklist',
        eyebrow: 'Next year commitments',
        title: 'What we will improve next',
        bullets: [
          'Publish outcome definitions and measurement methods with the report.',
          'Increase participant representation in program design reviews.',
          'Expand partner data-sharing agreements without compromising privacy.',
          'Tie every new funding request to a measurable participant outcome.',
        ],
      },
      {
        type: 'closing',
        eyebrow: 'Sponsor the mission',
        title: 'Sponsor the next year of measurable impact',
        subtitle:
          'Turn a clear report into a concrete commitment to the next cohort.',
        bullets: [
          'Choose a program or unrestricted giving level.',
          'Introduce one aligned community partner.',
          'Join the annual impact review session.',
        ],
      },
    ],
  },
  {
    id: 'metrics-operating-review',
    name: 'Metrics Operating Review',
    tagline:
      'A dense executive review system for KPIs, operating tradeoffs, and decisions.',
    description:
      'A data-forward business review format built around dashboards, conversion paths, workstream ownership, scenario comparison, and explicit operating decisions.',
    category: 'Business',
    useCases: [
      'Monthly business review',
      'Executive update',
      'Operating committee',
    ],
    tone: 'Analytical, direct, decision-oriented',
    difficulty: 'Advanced',
    popularity: 95,
    theme: makeTheme(
      '#F4F7FA',
      '#FFFFFF',
      '#E3EAF2',
      '#17233C',
      '#617089',
      '#005EB8',
      '#00A88F',
      'Inter',
      'Aptos Display',
      'grid'
    ),
    content: content({
      company: 'Northline Operations',
      product: 'The operating review that turns metrics into decisions',
      audience:
        'executives, operators, finance partners, and functional leaders',
      problem:
        'Operating reviews often report activity without isolating the few constraints that require leadership action.',
      solution:
        'A metric-led review system that separates signal from noise, assigns ownership, and closes with explicit decisions.',
      differentiator:
        'Dense enough for operators, clear enough for executives.',
      proof:
        'Leadership could see the constraint, owner, tradeoff, and requested decision on the same page.',
      opportunity: 'A faster path from operating signal to executive action.',
      callToAction: 'Approve the operating decision and owners',
    }),
    slides: [
      {
        type: 'memo',
        eyebrow: 'Operating review',
        title: 'The operating review that turns metrics into decisions',
        subtitle: 'Monthly business review · Northline Operations',
        bullets: [
          'Decision owner: executive operating committee',
          'Review cadence: monthly with weekly exception updates',
          'Required outcome: approve the operating decision and owners',
        ],
      },
      {
        type: 'dashboard',
        eyebrow: 'Performance snapshot',
        title: 'Growth is stable, but fulfillment cost is absorbing the gain',
        stats: [
          stat('$4.8M', 'monthly revenue', 'Up 7% month over month'),
          stat('92.4%', 'orders on time', 'Down 1.8 points'),
          stat('18.6%', 'fulfillment cost', 'Up 2.1 points'),
        ],
        columns: [
          column('Demand', 'Inbound volume remains above plan.'),
          column(
            'Delivery',
            'Two regions are below service-level target.',
            true
          ),
          column('Cost', 'Expedites and split shipments drive the variance.'),
        ],
      },
      {
        type: 'spotlight',
        eyebrow: 'North-star constraint',
        title: 'The review centers on one operating constraint',
        stats: [
          stat(
            '2.1 pts',
            'fulfillment cost variance',
            'The primary margin constraint this month'
          ),
          stat(
            '71%',
            'variance from two regions',
            'Concentrated enough to act'
          ),
          stat(
            '14 days',
            'decision window',
            'Before peak inventory commitments'
          ),
        ],
      },
      {
        type: 'funnel',
        eyebrow: 'Order flow',
        title: 'Where fulfillment friction enters the system',
        steps: [
          step(
            'Order accepted',
            '100% of demand enters the standard promise flow.'
          ),
          step(
            'Inventory allocated',
            '86% allocate cleanly in the nearest node.'
          ),
          step('Packed on time', '78% clear pack without exception handling.'),
          step(
            'Delivered on promise',
            '72% arrive without cost or service degradation.'
          ),
        ],
      },
      {
        type: 'lanes',
        eyebrow: 'Workstream performance',
        title: 'Three workstreams own the operating response',
        columns: [
          column(
            'Network planning',
            'Rebalance inventory placement and regional safety stock.',
            true
          ),
          column(
            'Fulfillment operations',
            'Reduce exception queues and standardize escalation.'
          ),
          column(
            'Commercial policy',
            'Tighten promise rules for low-margin split shipments.'
          ),
        ],
      },
      {
        type: 'kanban',
        eyebrow: 'Exception board',
        title: 'Operational blockers by stage of resolution',
        steps: [
          step(
            'Detect',
            'Regional teams flag exceptions in the daily control tower.'
          ),
          step(
            'Diagnose',
            'Planning isolates whether inventory, labor, or promise rules caused it.'
          ),
          step(
            'Correct',
            'Owners implement the smallest intervention that restores flow.'
          ),
          step(
            'Prevent',
            'Recurring causes move into policy, network, or automation work.'
          ),
        ],
      },
      {
        type: 'comparison',
        eyebrow: 'Decision options',
        title:
          'Choose the intervention that protects margin without breaking service',
        columns: [
          column(
            'Do nothing',
            'Service recovers slowly, but cost variance compounds through peak.'
          ),
          column(
            'Regional rebalance',
            'Highest operational effort, strongest structural improvement.',
            true
          ),
          column(
            'Promise tightening',
            'Fastest cost relief, with measurable conversion risk.'
          ),
        ],
      },
      {
        type: 'checklist',
        eyebrow: 'Decision requested',
        title: 'Approve a bounded intervention today',
        bullets: [
          'Approve regional inventory rebalance for the two constrained nodes.',
          'Authorize a four-week expedite-cost exception budget.',
          'Hold commercial promise changes until service exceeds 94%.',
          'Review leading indicators weekly rather than waiting for month end.',
        ],
      },
      {
        type: 'timeline',
        eyebrow: 'Operating cadence',
        title: 'A thirty-day path from decision to measurable correction',
        steps: [
          step(
            'Week 1',
            'Freeze baseline, assign owners, and begin inventory transfer.'
          ),
          step(
            'Week 2',
            'Measure exception queue reduction and expedite frequency.'
          ),
          step('Week 3', 'Evaluate service recovery and customer-facing risk.'),
          step(
            'Week 4',
            'Decide whether to scale, adjust, or stop the intervention.'
          ),
        ],
      },
      {
        type: 'memo',
        eyebrow: 'Assumption log',
        title: 'The decision depends on three explicit assumptions',
        bullets: [
          'Demand remains within 5% of the current monthly run rate.',
          'Inventory transfer completes without disrupting unaffected regions.',
          'Expedite reduction is visible before service-level recovery.',
        ],
      },
      {
        type: 'closing',
        eyebrow: 'Executive action',
        title: 'Approve the operating decision and owners',
        subtitle:
          'Leave the room with one intervention, named owners, and a review date.',
        bullets: [
          'Approve the regional rebalance today.',
          'Confirm the exception budget and service guardrail.',
          'Reconvene in thirty days with the same metric baseline.',
        ],
      },
    ],
  },
  {
    id: 'workshop-board',
    name: 'Workshop Board',
    tagline:
      'A collaborative workshop system built around boards, lanes, exercises, and commitments.',
    description:
      'Designed for facilitators who need a working session deck rather than a passive presentation: framing, group boards, swimlanes, storyboards, prioritization, decision logs, and commitments.',
    category: 'Education',
    useCases: [
      'Team workshop',
      'Planning offsite',
      'Facilitated working session',
    ],
    tone: 'Collaborative, practical, energetic',
    difficulty: 'Starter',
    popularity: 93,
    theme: makeTheme(
      '#FFF7D6',
      '#FFFDF2',
      '#F3E7A6',
      '#293241',
      '#6C6A5A',
      '#E4572E',
      '#2A9D8F',
      'Inter',
      'Archivo',
      'paper'
    ),
    content: content({
      company: 'Northstar Workshop',
      product: 'A working session that ends in visible commitments',
      audience: 'workshop participants, facilitators, sponsors, and team leads',
      problem:
        'Workshops often produce energy in the room but little shared evidence, ownership, or follow-through afterward.',
      solution:
        'A board-centered workshop deck that turns discussion into visible artifacts, decisions, owners, and commitments.',
      differentiator: 'Part facilitation guide, part shared working surface.',
      proof:
        'Participants could see how every exercise contributed to the final commitment board.',
      opportunity:
        'A workshop output people can execute without reconstruction.',
      callToAction: 'Commit to the owners, dates, and next working session',
    }),
    slides: [
      {
        type: 'poster',
        posterVariant: 'centered',
        eyebrow: 'Northstar Workshop',
        title: 'A working session that ends in visible commitments',
        subtitle:
          'A facilitated board for framing, generating, prioritizing, and committing as a group.',
        bullets: [
          '90-minute working session',
          'Bring real constraints and current examples',
        ],
        visualLabel: 'Workshop wall or collaboration photo',
      },
      {
        type: 'schedule',
        eyebrow: 'Session flow',
        title: 'How the ninety minutes will be used',
        steps: [
          step(
            '00:00 · Frame',
            'Align on the problem, desired output, and decision owner.'
          ),
          step(
            '00:15 · Generate',
            'Populate the board with observations, ideas, and constraints.'
          ),
          step(
            '00:40 · Prioritize',
            'Cluster, debate, and select the smallest useful commitments.'
          ),
          step(
            '01:10 · Commit',
            'Assign owners, dates, evidence, and the next checkpoint.'
          ),
        ],
      },
      {
        type: 'section',
        eyebrow: 'Framing',
        title: 'Start with the outcome the room must produce',
        subtitle:
          'A workshop is successful only if the group can name what will be different afterward.',
        bullets: [
          'The output is a commitment board, not a collection of interesting ideas.',
          'The sponsor decides when tradeoffs cannot be resolved by the group.',
          'Every exercise either informs or improves the final commitment.',
        ],
      },
      {
        type: 'kanban',
        eyebrow: 'Idea board',
        title: 'Move raw input toward actionable work',
        steps: [
          step(
            'Observations',
            'Facts, friction, customer evidence, and unresolved questions.'
          ),
          step(
            'Ideas',
            'Possible interventions without ownership or priority yet.'
          ),
          step(
            'Candidates',
            'Ideas with enough value and feasibility to discuss seriously.'
          ),
          step(
            'Commitments',
            'Selected work with an owner, date, and visible evidence.'
          ),
        ],
      },
      {
        type: 'lanes',
        eyebrow: 'Group swimlanes',
        title: 'Split the room where perspectives differ',
        columns: [
          column(
            'Customer lane',
            'Capture friction, language, and evidence from the user experience.',
            true
          ),
          column(
            'Operations lane',
            'Capture process constraints, handoffs, and implementation risk.'
          ),
          column(
            'Business lane',
            'Capture value, cost, urgency, and strategic fit.'
          ),
        ],
      },
      {
        type: 'storyboard',
        eyebrow: 'Exercise sequence',
        title: 'Use three passes to move from divergence to convergence',
        steps: [
          step(
            'Silent write',
            'Participants add observations and ideas without premature debate.'
          ),
          step(
            'Cluster',
            'Groups organize patterns and name the underlying constraints.'
          ),
          step('Commit', 'The room selects a small number of owned actions.'),
        ],
      },
      {
        type: 'matrix',
        eyebrow: 'Prioritization',
        title:
          'Prioritize for useful momentum rather than theoretical completeness',
        columns: [
          column(
            'Commit now',
            'High value, low coordination cost, visible within two weeks.',
            true
          ),
          column('Prototype', 'Valuable but uncertain; test before scaling.'),
          column('Delegate', 'Useful work owned outside this group.'),
          column(
            'Park',
            'Low value or poorly timed; capture without committing.'
          ),
        ],
      },
      {
        type: 'checklist',
        eyebrow: 'Commitment check',
        title: 'A commitment is real only when all four fields are visible',
        bullets: [
          'Owner: one accountable person, not a department.',
          'Date: the next externally visible checkpoint.',
          'Evidence: what the group will be able to inspect.',
          'Support: the decision, resource, or access required.',
        ],
      },
      {
        type: 'memo',
        eyebrow: 'Decision log',
        title: 'Capture decisions while the context is still in the room',
        bullets: [
          'What did the group decide to start, stop, or continue?',
          'Which tradeoff did the sponsor resolve explicitly?',
          'What assumption must be tested before the next checkpoint?',
        ],
      },
      {
        type: 'quote',
        eyebrow: 'Facilitator prompt',
        title: 'Use the prompt when discussion becomes abstract',
        quote:
          'What would we be able to see, inspect, or measure if this idea were real?',
        quoteBy: 'Facilitator guidance',
      },
      {
        type: 'closing',
        eyebrow: 'Close the loop',
        title: 'Commit to the owners, dates, and next working session',
        subtitle:
          'End with visible commitments rather than a vague promise to follow up.',
        bullets: [
          'Read every owner and checkpoint aloud.',
          'Confirm unresolved escalations before leaving.',
          'Schedule the next inspection while the group is present.',
        ],
      },
    ],
  },
  {
    id: 'product-story',
    name: 'Product Story',
    tagline:
      'A cinematic product narrative for launches, vision reviews, and customer journeys.',
    description:
      'A visually driven product deck centered on storyboards, product surfaces, ecosystem relationships, activation funnels, and launch ownership.',
    category: 'Product',
    useCases: ['Product launch', 'Vision review', 'Customer journey'],
    tone: 'Cinematic, concrete, customer-centered',
    difficulty: 'Polished',
    popularity: 94,
    theme: makeTheme(
      '#090D1A',
      '#111A2E',
      '#1E2A45',
      '#F6F8FF',
      '#9AA7C7',
      '#5E7CFF',
      '#24D3A7',
      'Inter',
      'Space Grotesk',
      'orbs',
      true
    ),
    content: content({
      company: 'Atlas Product Studio',
      product: 'A launch story customers can understand in one sitting',
      audience:
        'product teams, executives, customers, and go-to-market partners',
      problem:
        'Product launches often explain features before helping the audience understand the customer transformation.',
      solution:
        'A cinematic product narrative that moves from customer tension through product surfaces, adoption, ecosystem fit, and launch ownership.',
      differentiator: 'Narrative momentum with concrete product evidence.',
      proof:
        'The team could explain the product as a customer story rather than a disconnected feature list.',
      opportunity: 'A launch narrative people remember and repeat accurately.',
      callToAction: 'Approve the launch narrative and release plan',
    }),
    slides: [
      {
        type: 'poster',
        posterVariant: 'cinematic',
        eyebrow: 'Atlas Product Studio',
        title: 'A launch story customers can understand in one sitting',
        subtitle:
          'A cinematic product narrative for product teams, executives, customers, and go-to-market partners.',
        bullets: ['Product vision', 'Launch narrative', 'Adoption plan'],
        visualLabel: 'Hero product visual',
      },
      {
        type: 'storyboard',
        eyebrow: 'Customer journey',
        title: 'Show the transformation before explaining the product',
        steps: [
          step(
            'Before',
            'The customer manually coordinates fragmented context and loses momentum.'
          ),
          step(
            'Moment of change',
            'The product reveals the next best action at the moment of need.'
          ),
          step(
            'After',
            'The customer completes the job with less effort and more confidence.'
          ),
        ],
      },
      {
        type: 'editorial',
        eyebrow: 'Customer insight',
        title: 'The winning insight is emotional before it is technical',
        subtitle:
          'Customers do not buy a feature inventory; they buy relief from a recurring moment of friction.',
        bullets: [
          'Name the recurring situation in the customer’s own language.',
          'Show why existing alternatives create cognitive or operational drag.',
          'Position the product as a shift in the customer’s workflow, not merely a new tool.',
        ],
        visualLabel: 'Customer interview or journey artifact',
      },
      {
        type: 'gallery',
        eyebrow: 'Product surfaces',
        title: 'Use a visual system to explain the product in context',
        columns: [
          column(
            'Command center',
            'The operational home for prioritization and action.',
            true
          ),
          column(
            'Signal feed',
            'A compact stream of changes that require attention.'
          ),
          column(
            'Decision detail',
            'The evidence, owner, and recommendation behind each action.'
          ),
          column(
            'Outcome view',
            'The result customers can inspect after acting.'
          ),
        ],
      },
      {
        type: 'radial',
        eyebrow: 'Product ecosystem',
        title: 'Position the product as the connective layer',
        columns: [
          column(
            'Data sources',
            'Customer, product, revenue, and operational signals.'
          ),
          column('Workflows', 'The actions teams already perform every week.'),
          column(
            'Users',
            'Operators, managers, executives, and customer-facing teams.'
          ),
          column(
            'Outcomes',
            'Faster decisions, clearer ownership, measurable impact.'
          ),
        ],
      },
      {
        type: 'spotlight',
        eyebrow: 'Adoption thesis',
        title: 'One activation moment predicts durable usage',
        stats: [
          stat(
            '7 min',
            'time to first useful action',
            'Target activation experience'
          ),
          stat(
            '3×',
            'weekly return likelihood',
            'When a team completes the first workflow'
          ),
          stat(
            '82%',
            'activation quality target',
            'Measured through completed outcomes'
          ),
        ],
      },
      {
        type: 'funnel',
        eyebrow: 'Adoption path',
        title: 'Design the path from first open to operating habit',
        steps: [
          step(
            'Discover',
            'A customer understands the promise through a concrete workflow.'
          ),
          step(
            'Activate',
            'They complete one useful action in under seven minutes.'
          ),
          step(
            'Habituate',
            'The product becomes part of a recurring team ritual.'
          ),
          step('Expand', 'Adjacent teams adopt because outcomes are visible.'),
        ],
      },
      {
        type: 'lanes',
        eyebrow: 'Launch ownership',
        title:
          'Coordinate product, marketing, sales, and customer success as one system',
        columns: [
          column(
            'Product',
            'Narrative, activation experience, measurement, and readiness.',
            true
          ),
          column(
            'Go-to-market',
            'Positioning, launch assets, enablement, and demand capture.'
          ),
          column(
            'Customer success',
            'Adoption motion, feedback loops, and expansion signals.'
          ),
        ],
      },
      {
        type: 'timeline',
        eyebrow: 'Release plan',
        title: 'Sequence the launch around learning rather than noise',
        steps: [
          step(
            'Alpha',
            'Validate the activation moment with internal and design-partner teams.'
          ),
          step('Beta', 'Measure customer outcomes and tighten the narrative.'),
          step(
            'Launch',
            'Release the story, product surfaces, and enablement together.'
          ),
          step(
            'Scale',
            'Use adoption evidence to expand channels and segments.'
          ),
        ],
      },
      {
        type: 'quote',
        eyebrow: 'Beta customer',
        title: 'Customer language that anchors the story',
        quote:
          'It finally showed us the next action instead of making us search through five dashboards.',
        quoteBy: 'Operations lead, design partner',
      },
      {
        type: 'closing',
        eyebrow: 'Launch decision',
        title: 'Approve the launch narrative and release plan',
        subtitle:
          'Align on the story, activation thesis, owners, and release sequence.',
        bullets: [
          'Approve the customer transformation narrative.',
          'Confirm launch owners across product and go-to-market.',
          'Set the activation review checkpoint after beta.',
        ],
      },
    ],
  },
  {
    id: 'investor-snapshot',
    name: 'Investor Snapshot',
    tagline:
      'A concise investment memo system for traction, economics, use of funds, and the ask.',
    description:
      'A finance-grade pitch format that behaves more like a sharp investment memo than a generic startup deck: headline evidence, traction, growth engine, market position, funding use, milestones, and terms.',
    category: 'Pitch',
    useCases: ['Investor update', 'Seed pitch', 'Board financing discussion'],
    tone: 'Precise, credible, numeric',
    difficulty: 'Advanced',
    popularity: 97,
    theme: makeTheme(
      '#F7F8F4',
      '#FFFFFF',
      '#E7E9DC',
      '#1D271E',
      '#64705F',
      '#315C3A',
      '#C58B2E',
      'Inter',
      'IBM Plex Sans',
      'grid'
    ),
    content: content({
      company: 'Finch & Field',
      product: 'The investment case in nine decision-ready minutes',
      audience: 'investors, board members, founders, and finance partners',
      problem:
        'Investors often receive either vision-heavy stories without evidence or dense data without a clear investment logic.',
      solution:
        'A concise investment memo that connects market timing, traction, unit economics, use of funds, milestones, and the exact ask.',
      differentiator: 'Memo discipline with pitch momentum.',
      proof:
        'Investors could restate the opportunity, evidence, risk, and use of funds after one pass.',
      opportunity: 'A sharper funding conversation with less narrative waste.',
      callToAction: 'Join the round and help reach the next proof point',
    }),
    slides: [
      {
        type: 'memo',
        eyebrow: 'Investment memo',
        title: 'The investment case in nine decision-ready minutes',
        subtitle: 'Finch & Field · Series seed financing narrative',
        bullets: [
          'Round purpose: reach the next proof point',
          'Audience: investors, board members, founders, and finance partners',
          'Decision: join the round and help reach the next proof point',
        ],
      },
      {
        type: 'spotlight',
        eyebrow: 'Headline evidence',
        title: 'The company is past narrative-only proof',
        stats: [
          stat('$1.9M', 'annualized revenue', 'Up 3.1× year over year'),
          stat('118%', 'net revenue retention', 'Existing customers expand'),
          stat('14 mo', 'current runway', 'Before this financing'),
        ],
      },
      {
        type: 'editorial',
        eyebrow: 'Market tension',
        title:
          'The buyer problem is urgent because the workflow is already breaking',
        subtitle:
          'The market is not waiting for a new category label; teams are actively patching around fragmented operating data.',
        bullets: [
          'Manual reconciliation consumes high-value operating time every week.',
          'Current tools expose data but leave prioritization and ownership unresolved.',
          'Budget already exists because the pain appears in operating cost and missed revenue.',
        ],
        visualLabel: 'Market workflow diagram',
      },
      {
        type: 'dashboard',
        eyebrow: 'Traction',
        title: 'Growth is efficient enough to support the next stage of proof',
        stats: [
          stat('$1.9M', 'ARR run-rate', 'Up 3.1× year over year'),
          stat(
            '$18K',
            'average contract',
            'Expanding after initial team adoption'
          ),
          stat(
            '1.8',
            'net expansion coefficient',
            'Cohort expansion divided by churn'
          ),
        ],
        columns: [
          column(
            'Acquisition',
            'Founder-led and partner-led pipeline remains concentrated but repeatable.'
          ),
          column(
            'Retention',
            'Customers expand after workflow adoption across adjacent teams.',
            true
          ),
          column(
            'Efficiency',
            'Sales and onboarding cost remain controlled at current scale.'
          ),
        ],
      },
      {
        type: 'funnel',
        eyebrow: 'Growth engine',
        title:
          'The acquisition motion converts because urgency is visible early',
        steps: [
          step(
            'Qualified pain',
            'Teams already feel reconciliation and decision latency.'
          ),
          step(
            'Workflow pilot',
            'A two-week pilot proves value inside one operating ritual.'
          ),
          step(
            'Team rollout',
            'Adjacent operators adopt because ownership becomes visible.'
          ),
          step(
            'Expansion',
            'More workflows and seats follow measurable outcomes.'
          ),
        ],
      },
      {
        type: 'comparison',
        eyebrow: 'Market position',
        title:
          'Win by connecting data to action rather than adding another dashboard',
        columns: [
          column(
            'Dashboards',
            'Expose metrics but leave interpretation and ownership manual.'
          ),
          column(
            'Finch & Field',
            'Turns signals into prioritized, owned operating actions.',
            true
          ),
          column(
            'Services',
            'Provide episodic analysis without durable workflow adoption.'
          ),
        ],
      },
      {
        type: 'lanes',
        eyebrow: 'Use of funds',
        title: 'Capital maps directly to the next proof points',
        columns: [
          column(
            'Product proof',
            'Deepen workflow automation and measurement quality.',
            true
          ),
          column(
            'Revenue proof',
            'Repeat the acquisition motion beyond founder-led selling.'
          ),
          column(
            'Operating proof',
            'Build implementation and support capacity without diluting margin.'
          ),
        ],
      },
      {
        type: 'timeline',
        eyebrow: 'Milestones',
        title:
          'Eighteen months of proof before the next financing conversation',
        steps: [
          step(
            'Month 3',
            'Complete automation depth for the two highest-value workflows.'
          ),
          step(
            'Month 6',
            'Reach repeatable non-founder pipeline contribution.'
          ),
          step(
            'Month 12',
            'Demonstrate expansion quality across multiple cohorts.'
          ),
          step('Month 18', 'Enter the next raise with category-level proof.'),
        ],
      },
      {
        type: 'memo',
        eyebrow: 'Round structure',
        title:
          'Raise enough capital to prove the next layer, not merely extend time',
        bullets: [
          'Target round size and runway are tied to explicit product and revenue milestones.',
          'Hiring is concentrated in product, implementation, and repeatable revenue capacity.',
          'The round avoids spreading capital across unvalidated adjacent use cases.',
        ],
      },
      {
        type: 'team',
        eyebrow: 'Execution team',
        title: 'Operators with direct experience in the workflow being rebuilt',
        columns: [
          column(
            'Maya Chen',
            'CEO · Previously scaled operations systems in high-growth teams.',
            true
          ),
          column(
            'Ellis Ford',
            'CTO · Built workflow automation and decision-support platforms.'
          ),
          column(
            'Nina Park',
            'CRO · Led repeatable B2B revenue motions from pilot to expansion.'
          ),
        ],
      },
      {
        type: 'closing',
        eyebrow: 'The ask',
        title: 'Join the round and help reach the next proof point',
        subtitle:
          'The next conversation should focus on fit, milestones, and how each investor can help.',
        bullets: [
          'Confirm interest in the round and target ownership.',
          'Pressure-test the eighteen-month milestone plan.',
          'Introduce one customer or operator who sharpens the proof.',
        ],
      },
    ],
  },
  {
    id: 'training-studio',
    name: 'Training Studio',
    tagline:
      'A teaching system for lessons, demonstrations, exercises, feedback, and mastery checks.',
    description:
      'An education format that behaves like a guided learning experience: learning path, concept framing, demonstration storyboard, group exercises, skill checks, rubrics, and learner voice.',
    category: 'Education',
    useCases: ['Training session', 'Course module', 'Enablement workshop'],
    tone: 'Clear, encouraging, practical',
    difficulty: 'Starter',
    popularity: 90,
    theme: makeTheme(
      '#F2F6FF',
      '#FFFFFF',
      '#DDE7FB',
      '#1D2D50',
      '#5F6C8C',
      '#405FD1',
      '#E8923A',
      'Inter',
      'Public Sans',
      'blueprint'
    ),
    content: content({
      company: 'Scholar Studio',
      product: 'A training session people can practice, not just watch',
      audience: 'learners, instructors, team leads, and enablement partners',
      problem:
        'Training often becomes passive content consumption with too little practice, feedback, or evidence of mastery.',
      solution:
        'A learning system that sequences concepts, demonstrations, exercises, feedback, and mastery checks into one practical session.',
      differentiator:
        'Designed around learner action rather than instructor narration.',
      proof:
        'Learners could explain, practice, and inspect the skill before leaving the session.',
      opportunity:
        'Training that produces visible capability instead of attendance.',
      callToAction: 'Run the practice session and inspect mastery evidence',
    }),
    slides: [
      {
        type: 'poster',
        posterVariant: 'split',
        eyebrow: 'Scholar Studio',
        title: 'A training session people can practice, not just watch',
        subtitle:
          'A guided learning experience for learners, instructors, team leads, and enablement partners.',
        bullets: [
          '60-minute module',
          'Concept, demonstration, practice, feedback',
        ],
        visualLabel: 'Learner practice environment',
      },
      {
        type: 'schedule',
        eyebrow: 'Learning path',
        title: 'The session alternates input, demonstration, and practice',
        steps: [
          step('00:00 · Orient', 'Name the job the learner needs to perform.'),
          step('00:10 · Understand', 'Introduce the concept and mental model.'),
          step('00:20 · Practice', 'Apply the skill in a realistic exercise.'),
          step(
            '00:45 · Inspect',
            'Use feedback and mastery evidence to correct gaps.'
          ),
        ],
      },
      {
        type: 'editorial',
        eyebrow: 'Concept frame',
        title: 'Teach the mental model before the interface or procedure',
        subtitle:
          'Learners perform better when they understand what the system is trying to achieve and why the steps exist.',
        bullets: [
          'Start with the job-to-be-done rather than the tool inventory.',
          'Use one concrete example consistently throughout the lesson.',
          'Name common misconceptions before learners practice.',
        ],
        visualLabel: 'Concept diagram or annotated example',
      },
      {
        type: 'section',
        eyebrow: 'Practice block',
        title: 'The learner should do the important work',
        subtitle:
          'Instruction sets up the rep; practice creates the capability.',
        bullets: [
          'Demonstrate once, then let learners perform the task themselves.',
          'Make the exercise realistic enough to expose real mistakes.',
          'Inspect output quality rather than whether people stayed busy.',
        ],
      },
      {
        type: 'storyboard',
        eyebrow: 'Demonstration',
        title: 'Use a three-frame demonstration to make the skill visible',
        steps: [
          step(
            'Frame the situation',
            'Show the realistic input, constraint, and desired outcome.'
          ),
          step(
            'Think aloud',
            'Narrate judgment calls, not just clicks or procedural steps.'
          ),
          step(
            'Inspect the result',
            'Compare the output with the quality rubric.'
          ),
        ],
      },
      {
        type: 'kanban',
        eyebrow: 'Group exercise',
        title: 'Move each learner through practice stages',
        steps: [
          step('Try', 'Attempt the task without intervention.'),
          step('Compare', 'Inspect the result against examples and rubric.'),
          step('Correct', 'Revise the work using targeted feedback.'),
          step(
            'Demonstrate',
            'Perform the skill again with visible improvement.'
          ),
        ],
      },
      {
        type: 'checklist',
        eyebrow: 'Skill check',
        title: 'Mastery evidence is observable',
        bullets: [
          'The learner can explain when the skill should be used.',
          'The learner can perform the core task without instructor prompting.',
          'The learner can identify and correct the most common mistake.',
          'The learner can describe what good output looks like.',
        ],
      },
      {
        type: 'spotlight',
        eyebrow: 'Mastery target',
        title: 'Set the target as performance, not completion',
        stats: [
          stat(
            '85%',
            'rubric proficiency',
            'Minimum target before independent work'
          ),
          stat(
            '2',
            'successful practice reps',
            'One guided and one independent'
          ),
          stat(
            '10 min',
            'feedback cycle',
            'Target time from output to correction'
          ),
        ],
      },
      {
        type: 'memo',
        eyebrow: 'Feedback rubric',
        title: 'Use a compact rubric to make feedback consistent',
        bullets: [
          'Accuracy: does the output satisfy the actual requirement?',
          'Judgment: did the learner make the right tradeoff under constraint?',
          'Fluency: can the learner perform without unnecessary friction?',
        ],
      },
      {
        type: 'quote',
        eyebrow: 'Learner voice',
        title: 'The session should produce this reaction',
        quote:
          'I finally understand not just what to do, but how to tell whether I did it well.',
        quoteBy: 'Target learner response',
      },
      {
        type: 'closing',
        eyebrow: 'Run the session',
        title: 'Run the practice session and inspect mastery evidence',
        subtitle:
          'Finish with real learner output, feedback, and the next practice commitment.',
        bullets: [
          'Assign the independent practice rep.',
          'Collect one piece of mastery evidence per learner.',
          'Schedule the feedback or coaching follow-up.',
        ],
      },
    ],
  },
  {
    id: 'event-runway',
    name: 'Event Runway',
    tagline:
      'A production-ready event briefing system for run-of-show, ownership, and readiness.',
    description:
      'An event operations deck built around timed schedules, production lanes, venue moments, audience journey, readiness checks, contingency plans, and team ownership.',
    category: 'Events',
    useCases: ['Conference', 'Launch event', 'Team offsite'],
    tone: 'Operational, calm, high-energy',
    difficulty: 'Polished',
    popularity: 89,
    theme: makeTheme(
      '#111827',
      '#1D293D',
      '#31435F',
      '#F8FAFC',
      '#A8B3C7',
      '#F97316',
      '#38BDF8',
      'Inter',
      'Barlow Condensed',
      'neon',
      true
    ),
    content: content({
      company: 'Summit House',
      product: 'An event run-of-show everyone can execute',
      audience:
        'producers, speakers, operations teams, sponsors, and venue partners',
      problem:
        'Event teams often carry fragmented runbooks, ownership assumptions, and contingency knowledge that only appears when something goes wrong.',
      solution:
        'A production briefing that unifies schedule, ownership, guest experience, readiness, and contingency response.',
      differentiator: 'Creative energy with operational precision.',
      proof:
        'Every team could see what happens, who owns it, and what to do when conditions change.',
      opportunity: 'A memorable event without avoidable operational chaos.',
      callToAction: 'Approve the run-of-show and production ownership',
    }),
    slides: [
      {
        type: 'poster',
        posterVariant: 'banner',
        eyebrow: 'Summit House',
        title: 'An event run-of-show everyone can execute',
        subtitle:
          'Production briefing for producers, speakers, operations teams, sponsors, and venue partners.',
        bullets: [
          'One shared production source',
          'Readiness reviewed before doors open',
        ],
        visualLabel: 'Stage, venue, or guest experience visual',
      },
      {
        type: 'schedule',
        eyebrow: 'Run of show',
        title: 'The event day in timed production blocks',
        steps: [
          step(
            '07:30 · Load-in',
            'Venue access, equipment check, stage reset, and registration setup.'
          ),
          step(
            '09:00 · Doors',
            'Guest arrival, sponsor activation, music, and seating flow.'
          ),
          step(
            '09:30 · Program',
            'Opening, keynote, panels, transitions, and closing moment.'
          ),
          step(
            '12:30 · Reset',
            'Strike, feedback capture, lead handoff, and production retro.'
          ),
        ],
      },
      {
        type: 'lanes',
        eyebrow: 'Ownership lanes',
        title: 'Every production lane has one accountable owner',
        columns: [
          column(
            'Stage and program',
            'Speaker timing, transitions, content, and show calling.',
            true
          ),
          column(
            'Guest experience',
            'Arrival, accessibility, catering, wayfinding, and atmosphere.'
          ),
          column(
            'Operations',
            'Venue, vendors, equipment, security, and contingency response.'
          ),
        ],
      },
      {
        type: 'gallery',
        eyebrow: 'Experience moments',
        title: 'Design the four moments guests will remember',
        columns: [
          column(
            'Arrival',
            'A clear, welcoming first minute with no uncertainty.',
            true
          ),
          column(
            'Opening',
            'A high-energy signal that the event is intentional.'
          ),
          column(
            'Interaction',
            'A structured moment where guests participate.'
          ),
          column('Departure', 'A memorable close and obvious next action.'),
        ],
      },
      {
        type: 'radial',
        eyebrow: 'Audience journey',
        title: 'Coordinate every guest touchpoint around the central promise',
        columns: [
          column(
            'Before',
            'Invitation, expectation-setting, logistics, and accessibility.'
          ),
          column(
            'Arrival',
            'First impression, orientation, and emotional tone.'
          ),
          column(
            'Program',
            'Content rhythm, participation, and production quality.'
          ),
          column('After', 'Follow-up, assets, feedback, and conversion path.'),
        ],
      },
      {
        type: 'kanban',
        eyebrow: 'Production board',
        title: 'Track readiness across the final production week',
        steps: [
          step(
            'Confirmed',
            'Vendors, speakers, assets, access, and contracts are locked.'
          ),
          step(
            'In rehearsal',
            'Content, transitions, timing, and technical flow are being tested.'
          ),
          step(
            'At risk',
            'Anything missing ownership, confirmation, or fallback coverage.'
          ),
          step(
            'Ready',
            'Inspected, rehearsed, documented, and approved for show day.'
          ),
        ],
      },
      {
        type: 'checklist',
        eyebrow: 'Final readiness',
        title: 'Do not open doors until these checks are complete',
        bullets: [
          'Show caller, stage owner, guest owner, and operations owner are confirmed.',
          'Every speaker transition has timing, content, and technical ownership.',
          'Contingency contacts and escalation paths are printed or pinned.',
          'Accessibility, catering, security, and venue constraints are reconciled.',
        ],
      },
      {
        type: 'spotlight',
        eyebrow: 'Experience target',
        title: 'Operational excellence protects one headline outcome',
        stats: [
          stat('420', 'guests expected', 'Capacity-managed attendance target'),
          stat('9:30', 'hard program start', 'No drift beyond two minutes'),
          stat(
            '95%',
            'readiness threshold',
            'All critical lanes green before doors'
          ),
        ],
      },
      {
        type: 'memo',
        eyebrow: 'Contingency memo',
        title: 'Decide response ownership before something goes wrong',
        bullets: [
          'Speaker delay: program owner adjusts sequence while operations contacts backup.',
          'Technical failure: operations owner executes fallback equipment and communication.',
          'Crowd or access issue: guest owner coordinates venue, security, and accessibility response.',
        ],
      },
      {
        type: 'team',
        eyebrow: 'Production leads',
        title: 'The people who make the room feel effortless',
        columns: [
          column(
            'Riley Stone',
            'Show caller · Program timing, transitions, and speaker flow.',
            true
          ),
          column(
            'Morgan Vale',
            'Guest experience · Arrival, hospitality, accessibility, and atmosphere.'
          ),
          column(
            'Sam Reyes',
            'Operations · Venue, vendors, equipment, safety, and contingency.'
          ),
        ],
      },
      {
        type: 'closing',
        eyebrow: 'Production approval',
        title: 'Approve the run-of-show and production ownership',
        subtitle:
          'Leave with one operational source of truth and clear accountability for show day.',
        bullets: [
          'Approve the timed production schedule.',
          'Confirm lane owners and readiness thresholds.',
          'Lock the contingency escalation path.',
        ],
      },
    ],
  },
  {
    id: 'campaign-war-room',
    name: 'Campaign War Room',
    tagline:
      'A marketing command center for insight, creative, channels, launch, and conversion.',
    description:
      'A marketing campaign system built around audience insight, creative concepts, channel lanes, launch boards, conversion paths, weekly rhythm, and measurable outcomes.',
    category: 'Marketing',
    useCases: ['Campaign planning', 'Go-to-market launch', 'Growth review'],
    tone: 'Sharp, energetic, measurable',
    difficulty: 'Polished',
    popularity: 92,
    theme: makeTheme(
      '#FFF5FA',
      '#FFFFFF',
      '#F9DDEB',
      '#34162B',
      '#806073',
      '#D62576',
      '#6D5DF6',
      'Inter',
      'Manrope',
      'waves'
    ),
    content: content({
      company: 'Prism Campaign Lab',
      product:
        'A campaign system that connects creative energy to measurable action',
      audience:
        'marketers, growth teams, creatives, sales partners, and executives',
      problem:
        'Campaigns often separate creative development, channel planning, launch execution, and measurement until the pieces no longer reinforce one another.',
      solution:
        'A war-room format that connects audience insight, creative concepts, channel ownership, launch execution, conversion, and learning.',
      differentiator: 'Creative momentum with operating discipline.',
      proof:
        'The team could trace every creative and channel decision back to the audience insight and target outcome.',
      opportunity: 'Campaigns that learn fast and convert intentionally.',
      callToAction: 'Approve the campaign system and launch rhythm',
    }),
    slides: [
      {
        type: 'memo',
        eyebrow: 'Campaign brief',
        title:
          'A campaign system that connects creative energy to measurable action',
        subtitle: 'Prism Campaign Lab · integrated campaign war room',
        bullets: [
          'Campaign objective: measurable audience action',
          'Operating rhythm: weekly creative, channel, and conversion review',
          'Decision: approve the campaign system and launch rhythm',
        ],
      },
      {
        type: 'dashboard',
        eyebrow: 'Baseline',
        title: 'Current funnel performance defines the campaign problem',
        stats: [
          stat('2.8%', 'visitor-to-lead rate', 'Below the 4% campaign target'),
          stat(
            '31%',
            'lead-to-opportunity rate',
            'Strong when message fit is high'
          ),
          stat(
            '$420',
            'cost per qualified lead',
            'Rising across paid channels'
          ),
        ],
        columns: [
          column('Attention', 'Reach is sufficient but undifferentiated.'),
          column(
            'Conversion',
            'Landing message does not match audience urgency.',
            true
          ),
          column(
            'Efficiency',
            'Paid spend compensates for weak message-market fit.'
          ),
        ],
      },
      {
        type: 'editorial',
        eyebrow: 'Audience insight',
        title:
          'The audience does not need more information; they need relief from a sharper pain',
        subtitle:
          'Campaign language should mirror the operational cost buyers already recognize.',
        bullets: [
          'Use customer language collected from calls, reviews, and sales objections.',
          'Anchor creative in a specific recurring moment rather than a broad persona claim.',
          'Connect the promise to a measurable operational or emotional cost.',
        ],
        visualLabel: 'Audience evidence wall',
      },
      {
        type: 'storyboard',
        eyebrow: 'Creative concepts',
        title: 'Evaluate three creative routes as narrative systems',
        steps: [
          step(
            'Before and after',
            'Dramatize the operational transformation directly.'
          ),
          step(
            'Inside the moment',
            'Show the exact friction and product response in context.'
          ),
          step(
            'Proof in public',
            'Let customers, metrics, and outcomes carry the story.'
          ),
        ],
      },
      {
        type: 'lanes',
        eyebrow: 'Channel system',
        title: 'Each channel has a distinct job in the same campaign narrative',
        columns: [
          column(
            'Paid acquisition',
            'Test message-market fit and capture high-intent demand.',
            true
          ),
          column(
            'Lifecycle',
            'Convert attention through education, proof, and timely follow-up.'
          ),
          column(
            'Sales enablement',
            'Equip conversations with the same language, evidence, and offers.'
          ),
        ],
      },
      {
        type: 'kanban',
        eyebrow: 'Launch board',
        title: 'Move campaign work from concept to live learning',
        steps: [
          step(
            'Concept',
            'Narrative route, audience tension, offer, and success metric.'
          ),
          step(
            'Production',
            'Assets, landing experience, tracking, and channel adaptation.'
          ),
          step(
            'Live test',
            'Controlled launch with explicit learning questions.'
          ),
          step(
            'Scale or stop',
            'Increase investment, revise, or retire based on evidence.'
          ),
        ],
      },
      {
        type: 'funnel',
        eyebrow: 'Conversion path',
        title: 'Every asset should move the audience one step closer to action',
        steps: [
          step(
            'Attention',
            'Recognize the pain in language that feels specific.'
          ),
          step('Interest', 'Understand the promise and why now matters.'),
          step(
            'Evaluation',
            'Inspect proof, fit, risk, and implementation effort.'
          ),
          step(
            'Action',
            'Book, buy, register, or adopt with minimal friction.'
          ),
        ],
      },
      {
        type: 'spotlight',
        eyebrow: 'Campaign target',
        title: 'One measurable outcome governs creative and channel choices',
        stats: [
          stat('4.0%', 'visitor-to-lead target', 'Up from 2.8% baseline'),
          stat(
            '$310',
            'target cost per qualified lead',
            'Down from $420 baseline'
          ),
          stat('21 days', 'learning window', 'Before scale or stop decisions'),
        ],
      },
      {
        type: 'schedule',
        eyebrow: 'Launch rhythm',
        title: 'A two-week path from creative lock to scale decision',
        steps: [
          step(
            'Day 1–3',
            'Finalize audience proof, creative routes, and measurement plan.'
          ),
          step(
            'Day 4–7',
            'Produce channel assets, landing experience, and enablement.'
          ),
          step('Day 8–14', 'Launch controlled tests and inspect signal daily.'),
          step(
            'Day 15–21',
            'Scale winners, revise weak messages, and close the loop.'
          ),
        ],
      },
      {
        type: 'quote',
        eyebrow: 'Customer language',
        title: 'Use customer words before inventing campaign language',
        quote:
          'We did not need another dashboard. We needed to know what to do next.',
        quoteBy: 'Sales call evidence',
      },
      {
        type: 'closing',
        eyebrow: 'Campaign approval',
        title: 'Approve the campaign system and launch rhythm',
        subtitle:
          'Align on audience insight, creative routes, channel jobs, targets, and learning cadence.',
        bullets: [
          'Select the lead creative route.',
          'Confirm channel owners and launch dates.',
          'Approve the scale-or-stop decision criteria.',
        ],
      },
    ],
  },
  {
    id: 'portfolio-narrative',
    name: 'Portfolio Narrative',
    tagline:
      'A creative portfolio system for selected work, process, capabilities, and client trust.',
    description:
      'A portfolio format that goes beyond image grids: creative thesis, selected work, process storyboard, capabilities, recognition, collaboration model, client voice, and engagement path.',
    category: 'Creative',
    useCases: ['Portfolio review', 'Creative pitch', 'Studio credentials'],
    tone: 'Expressive, curated, confident',
    difficulty: 'Starter',
    popularity: 88,
    theme: makeTheme(
      '#FAF8FF',
      '#FFFFFF',
      '#E9E2FA',
      '#2B203D',
      '#756D85',
      '#7440D6',
      '#EE5D8F',
      'Inter',
      'Clash Display',
      'orbs'
    ),
    content: content({
      company: 'Mosaic Studio',
      product: 'A portfolio that proves taste, process, and client value',
      audience:
        'clients, creative directors, collaborators, and studio partners',
      problem:
        'Portfolios often show attractive artifacts without explaining the creative judgment, process, or client value behind them.',
      solution:
        'A narrative portfolio system that connects selected work, creative thesis, process, capabilities, client collaboration, and engagement fit.',
      differentiator: 'Curated visual proof with strategic context.',
      proof:
        'Clients could understand not only what the studio made, but how it thinks and collaborates.',
      opportunity:
        'A portfolio that wins trust before the first working session.',
      callToAction: 'Start the creative briefing conversation',
    }),
    slides: [
      {
        type: 'poster',
        posterVariant: 'mosaic',
        eyebrow: 'Mosaic Studio',
        title: 'A portfolio that proves taste, process, and client value',
        subtitle:
          'Selected work, creative judgment, collaboration model, and engagement fit for clients and creative partners.',
        bullets: [
          'Selected work 2024–2026',
          'Identity, campaigns, digital experiences',
        ],
        visualLabel: 'Signature portfolio artwork',
      },
      {
        type: 'gallery',
        eyebrow: 'Selected work',
        title:
          'A curated body of work across identity, campaign, and product storytelling',
        columns: [
          column(
            'Identity systems',
            'Visual languages built to scale across touchpoints.',
            true
          ),
          column(
            'Campaign worlds',
            'Launch narratives with distinctive art direction.'
          ),
          column(
            'Digital experiences',
            'Interactive stories shaped around audience behavior.'
          ),
          column(
            'Editorial systems',
            'Print and content design with strong narrative rhythm.'
          ),
        ],
      },
      {
        type: 'editorial',
        eyebrow: 'Creative thesis',
        title:
          'Strong creative work makes a strategic truth impossible to ignore',
        subtitle:
          'The studio starts with the audience tension, then builds a visual world that makes the idea legible and memorable.',
        bullets: [
          'Strategy defines the truth; craft makes it felt.',
          'Distinctiveness matters only when it clarifies the message.',
          'Systems outperform one-off executions because clients need repeatable creative memory.',
        ],
        visualLabel: 'Creative thesis moodboard',
      },
      {
        type: 'storyboard',
        eyebrow: 'Process',
        title:
          'The creative process moves from evidence to world-building to system',
        steps: [
          step(
            'Discover',
            'Understand audience, business context, competitive memory, and constraints.'
          ),
          step(
            'Invent',
            'Create distinct creative territories and test their narrative strength.'
          ),
          step(
            'Systemize',
            'Turn the selected direction into scalable assets, rules, and production craft.'
          ),
        ],
      },
      {
        type: 'spotlight',
        eyebrow: 'Recognition',
        title: 'Creative quality is visible in both craft and client outcomes',
        stats: [
          stat(
            '38',
            'launches shipped',
            'Across identity, campaign, and digital work'
          ),
          stat(
            '9',
            'industry recognitions',
            'Including design and campaign craft'
          ),
          stat('92%', 'clients returning', 'For a second or third engagement'),
        ],
      },
      {
        type: 'radial',
        eyebrow: 'Capabilities',
        title: 'A connected creative system rather than isolated deliverables',
        columns: [
          column(
            'Strategy',
            'Positioning, audience insight, narrative, and creative briefs.'
          ),
          column(
            'Identity',
            'Visual systems, voice, art direction, and brand behavior.'
          ),
          column(
            'Campaigns',
            'Launch concepts, channel adaptation, and content systems.'
          ),
          column(
            'Digital',
            'Web, product storytelling, motion, and interactive experiences.'
          ),
        ],
      },
      {
        type: 'memo',
        eyebrow: 'Project anatomy',
        title: 'How a typical engagement is structured',
        bullets: [
          'Discovery and creative strategy establish the audience truth and decision criteria.',
          'Creative territories make distinct directions visible before production investment.',
          'System design and production turn the chosen direction into usable client assets.',
        ],
      },
      {
        type: 'lanes',
        eyebrow: 'Collaboration model',
        title: 'Clients know where they participate and where the studio leads',
        columns: [
          column(
            'Client input',
            'Business context, audience evidence, constraints, and decision-making.'
          ),
          column(
            'Shared decisions',
            'Creative territory, messaging hierarchy, and production priorities.',
            true
          ),
          column(
            'Studio leadership',
            'Creative direction, design system, craft, and production quality.'
          ),
        ],
      },
      {
        type: 'quote',
        eyebrow: 'Client voice',
        title: 'The proof clients repeat',
        quote:
          'They gave us a creative system we could actually use, not just a beautiful launch moment.',
        quoteBy: 'Marketing director, returning client',
      },
      {
        type: 'checklist',
        eyebrow: 'Engagement fit',
        title: 'The strongest collaborations start with four conditions',
        bullets: [
          'A real audience or business tension worth solving creatively.',
          'A client decision-maker who can evaluate strategy and craft together.',
          'Enough time and production support to make the work excellent.',
          'A willingness to build a system rather than chase isolated assets.',
        ],
      },
      {
        type: 'closing',
        eyebrow: 'Creative briefing',
        title: 'Start the creative briefing conversation',
        subtitle:
          'Bring the business context, audience tension, constraints, and ambition; the studio will shape the creative path.',
        bullets: [
          'Share the business context and audience evidence.',
          'Define the decision-maker and timeline.',
          'Schedule the creative briefing session.',
        ],
      },
    ],
  },
  {
    id: 'mission-impact',
    name: 'Mission Impact',
    tagline:
      'A human-centered nonprofit system for need, programs, community, stewardship, and support.',
    description:
      'A nonprofit narrative built around human context, community ecosystem, program evidence, stewardship, beneficiary journey, community voice, and concrete ways to help.',
    category: 'Nonprofit',
    useCases: [
      'Fundraising presentation',
      'Community update',
      'Donor briefing',
    ],
    tone: 'Warm, concrete, hopeful',
    difficulty: 'Starter',
    popularity: 87,
    theme: makeTheme(
      '#FFF8F0',
      '#FFFFFF',
      '#F8E7D2',
      '#3A281E',
      '#816A5C',
      '#D85C32',
      '#2F8578',
      'Inter',
      'Fraunces',
      'paper'
    ),
    content: content({
      company: 'Haven Collective',
      product: 'A mission story people can trust enough to support',
      audience: 'donors, volunteers, community partners, and board members',
      problem:
        'People care deeply about important missions but need human context, credible evidence, and transparent stewardship before they act.',
      solution:
        'A mission narrative that connects human need, program design, community relationships, measurable impact, funding use, and direct participation.',
      differentiator: 'Emotionally honest and operationally transparent.',
      proof:
        'Supporters understood both why the mission matters and exactly how their contribution helps.',
      opportunity: 'Support inspired by empathy and sustained by trust.',
      callToAction: 'Fund, volunteer, or partner for the next chapter',
    }),
    slides: [
      {
        type: 'poster',
        posterVariant: 'stacked',
        eyebrow: 'Haven Collective',
        title: 'A mission story people can trust enough to support',
        subtitle:
          'A human-centered briefing for donors, volunteers, community partners, and board members.',
        bullets: ['Human need', 'Program evidence', 'Transparent stewardship'],
        visualLabel: 'Community program photography',
      },
      {
        type: 'editorial',
        eyebrow: 'Human context',
        title:
          'Start with the person whose stability the mission exists to protect',
        subtitle:
          'The need is concrete: housing, care, food, work, and community connection often fail together rather than separately.',
        bullets: [
          'Describe the person and situation with dignity rather than spectacle.',
          'Show how fragmented support creates repeated friction and retelling.',
          'Connect the human story to the program design that follows.',
        ],
        visualLabel: 'Respectful participant story visual',
      },
      {
        type: 'spotlight',
        eyebrow: 'Impact measure',
        title: 'The mission measures stability, not just service volume',
        stats: [
          stat('87%', 'stable after six months', 'Primary participant outcome'),
          stat('18,420', 'people supported', 'Across the community network'),
          stat('42', 'local partners', 'Coordinating care and referrals'),
        ],
      },
      {
        type: 'radial',
        eyebrow: 'Community ecosystem',
        title: 'No single organization creates stability alone',
        columns: [
          column(
            'Participants',
            'People and families seeking stability, agency, and support.'
          ),
          column('Frontline team', 'Coaches, coordinators, and program staff.'),
          column(
            'Local partners',
            'Housing, care, workforce, food, and community organizations.'
          ),
          column(
            'Supporters',
            'Donors, volunteers, advocates, and institutional funders.'
          ),
        ],
      },
      {
        type: 'gallery',
        eyebrow: 'Program moments',
        title: 'The mission becomes visible in everyday moments of support',
        columns: [
          column(
            'Welcome intake',
            'A participant enters one connected support journey.',
            true
          ),
          column(
            'Stable housing',
            'A household moves from crisis response toward stability.'
          ),
          column(
            'Skill building',
            'Coaching and community support create momentum.'
          ),
          column(
            'Local partnership',
            'Organizations coordinate rather than duplicate care.'
          ),
        ],
      },
      {
        type: 'dashboard',
        eyebrow: 'Stewardship',
        title: 'Impact and financial discipline reinforce donor trust',
        stats: [
          stat(
            '64%',
            'direct program spending',
            'Frontline participant support'
          ),
          stat(
            '21%',
            'measurement and partners',
            'Quality and coordination investment'
          ),
          stat(
            '15%',
            'operations',
            'Compliance, infrastructure, and resilience'
          ),
        ],
        columns: [
          column(
            'Transparency',
            'Allocation and outcome definitions are published.'
          ),
          column(
            'Effectiveness',
            'Program quality is measured through participant stability.',
            true
          ),
          column(
            'Resilience',
            'Operations support continuity rather than bureaucracy.'
          ),
        ],
      },
      {
        type: 'memo',
        eyebrow: 'Use of funds',
        title: 'What the next funding milestone makes possible',
        bullets: [
          'Expand the housing stability cohort by 120 additional households.',
          'Fund two partner coordinators who reduce referral failure.',
          'Improve outcome measurement without extracting more labor from participants.',
        ],
      },
      {
        type: 'storyboard',
        eyebrow: 'Participant journey',
        title: 'Show how support changes the experience over time',
        steps: [
          step(
            'First contact',
            'The participant is welcomed without repeating their story.'
          ),
          step(
            'Coordinated support',
            'A coach connects housing, care, work, and community resources.'
          ),
          step(
            'Durable stability',
            'The participant measures progress on their own terms.'
          ),
        ],
      },
      {
        type: 'quote',
        eyebrow: 'Community voice',
        title: 'Trust grows when the system feels connected',
        quote:
          'They treated my situation as one whole life, not a set of separate cases.',
        quoteBy: 'Program participant',
      },
      {
        type: 'checklist',
        eyebrow: 'Ways to help',
        title: 'Every supporter can choose a concrete contribution',
        bullets: [
          'Fund a participant journey or an unrestricted operating need.',
          'Volunteer professional skill where the program has a defined need.',
          'Introduce a local partner, employer, venue, or community group.',
          'Share the impact report with one person who can act.',
        ],
      },
      {
        type: 'closing',
        eyebrow: 'Join the mission',
        title: 'Fund, volunteer, or partner for the next chapter',
        subtitle:
          'Move from understanding the mission to choosing one visible way to help.',
        bullets: [
          'Choose the contribution that fits your capacity.',
          'Connect the team with one aligned community partner.',
          'Join the next impact review or program visit.',
        ],
      },
    ],
  },
];

export const specializedTemplates: SlideTemplate[] = rawTemplates.map(annotate);
