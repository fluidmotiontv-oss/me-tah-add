export interface CapabilityItem {
  index: string;
  title: string;
  summary: string;
  detail: string;
  span?: 'wide' | 'standard';
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  vertical: string;
  portraitUrl: string;
  metricLabel: string;
  metricValue: string;
  before: string;
  outcome: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Program' | 'Compliance' | 'Scaling' | 'Billing';
}

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_media_boardroom_1795569287082.jpg',
  alt: 'Meta Advantage executive media strategy conference room overlooking the city skyline',
};

export const HERO_METRICS = [
  {
    value: '$100k+',
    label: 'Monthly spend floor',
    detail: 'Built for established high-volume advertisers',
  },
  {
    value: '1-on-1',
    label: 'Dedicated strategist',
    detail: 'Direct Slack & weekly war-room reviews',
  },
  {
    value: '$10k+/day',
    label: 'Daily scaling capacity',
    detail: 'Resilient account & Business Manager architecture',
  },
  {
    value: '24–48 hr',
    label: 'Pre-flight ad audits',
    detail: 'Copy, creative & funnel compliance review before launch',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01.',
    title: 'Resilient Account & Business Manager Architecture',
    summary:
      'Eliminate single points of failure with properly structured ad accounts, backup assets, and verified domain architecture.',
    detail:
      'We audit your entire Business Manager hierarchy, payment profiles, pixel ownership, and Page health scores to prevent cascading shutdowns during aggressive scaling.',
    span: 'wide',
  },
  {
    index: '02.',
    title: 'Pre-Flight Creative & Funnel Compliance Audits',
    summary:
      'Catch policy triggers in ad copy, VSL hooks, and landing page claims before automated reviewers flag your account.',
    detail:
      'Our specialists review your creatives and destination pages against current 2026 Meta enforcement patterns across telehealth, supplements, fintech, and high-ticket offers.',
    span: 'standard',
  },
  {
    index: '03.',
    title: 'Direct Escalation & Rapid Recovery Protocols',
    summary:
      'When automated flags happen, execute structured appeal workflows with complete evidentiary documentation.',
    detail:
      'Stop burning weeks on generic support tickets. We prepare policy-aligned remediation briefs and guide reinstatement steps to restore delivery quickly.',
    span: 'standard',
  },
  {
    index: '04.',
    title: '1-on-1 High-Spend Scaling & Bid Stability',
    summary:
      'Scale daily budgets past $10,000/day without triggering velocity limits, payment holds, or erratic CPA spikes.',
    detail:
      'Work directly with senior media strategists who help pace budget increases, structure resilient campaign testing, and protect blended acquisition efficiency.',
    span: 'wide',
  },
];

export const PROGRAM_PHASES = {
  onboarding: {
    price: '$2,995',
    cadence: 'One-time onboarding',
    headline: 'Complete Account Audit, Infrastructure Hardening & Remediation',
    items: [
      'Full Business Manager, Ad Account, Pixel & Domain forensic audit',
      'Redundant asset & payment-method architecture blueprint',
      'Line-by-line compliance rewrite for top-spending creatives and landing pages',
      'Immediate remediation & appeal dossier for any active restrictions',
      'Dedicated Slack channel setup with your assigned Meta Advantage strategist',
    ],
  },
  monthly: {
    price: '$1,500',
    cadence: 'Per month ongoing',
    headline: 'Continuous 1-on-1 Compliance Advisory & Scaling Protection',
    items: [
      'Unlimited pre-flight creative, copy & funnel compliance reviews (24–48 hr SLA)',
      'Bi-weekly 1-on-1 strategy & scaling sessions for Founders and CMOs',
      'Real-time policy shift briefings through Meta Advantage + Insiders',
      'Priority escalation support if automated rejections or holds occur',
      'Month-to-month flexibility with zero long-term lock-in contracts',
    ],
  },
};

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'katherine-mercer',
    name: 'Katherine Mercer',
    role: 'Chief Marketing Officer',
    company: 'Veridian Health Labs',
    vertical: 'Telehealth & Diagnostics',
    portraitUrl: '/src/assets/images/client_portrait_1_1795569266837.jpg',
    metricLabel: 'Monthly Spend Stabilized',
    metricValue: '$320k / mo',
    before: 'Three ad accounts disabled in 60 days due to clinical claim triggers.',
    outcome: 'Restored primary BM in 9 days and scaled to $10.5k/day with zero account bans over 7 months.',
    quote:
      'Before Meta Advantage, every creative launch felt like Russian roulette with our Business Manager. Having their compliance team audit our VSL hooks and landing pages before traffic goes live gave us the stability to triple our acquisition budget.',
  },
  {
    id: 'david-alvarez',
    name: 'David Alvarez',
    role: 'Co-Founder & CEO',
    company: 'Northstar Capital Tools',
    vertical: 'Consumer FinTech',
    portraitUrl: '/src/assets/images/client_portrait_2_1795569268494.jpg',
    metricLabel: 'Ad Rejection Reduction',
    metricValue: '-84% in 30 days',
    before: 'Stuck below $3,500/day spend because Special Ad Category & financial disclaimers kept tripping.',
    outcome: 'Cleared policy holds and maintained 3.1x blended LTV-to-CAC across $185k monthly spend.',
    quote:
      'Generic agencies kept telling us to just open new ad accounts. Meta Advantage fixed the root cause in our funnel copy and account structure so our primary pixel could finally compound data without interruptions.',
  },
  {
    id: 'priya-nair',
    name: 'Priya Nair',
    role: 'VP of Growth',
    company: 'Solace BioNutrition',
    vertical: 'Nutraceuticals & Wellness',
    portraitUrl: '/src/assets/images/client_portrait_3_1795569268067.jpg',
    metricLabel: 'Daily Spend Capacity',
    metricValue: '$12,400 / day',
    before: 'Repeated Page feedback drops and sudden CPM spikes halted Q4 scaling.',
    outcome: 'Rebuilt pre-flight creative QA and unlocked consistent $12k+ daily Meta volume.',
    quote:
      'The 1-on-1 access is what makes the difference. Whenever our media buyers want to test an aggressive angle, we get concrete compliant rewrites within 24 hours instead of risking our entire ad infrastructure.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'how-quickly',
    category: 'Program',
    question: 'How quickly will I see results with Meta Advantage?',
    answer:
      'Most brands see immediate operational relief within the first 7 to 14 days. During week one, we complete your full Business Manager and funnel compliance audit, resolve active policy flags, and harden your ad account architecture so your media buyers can launch clean campaigns immediately.',
  },
  {
    id: 'long-term-commitment',
    category: 'Billing',
    question: 'Is there a long-term commitment?',
    answer:
      'No. Meta Advantage operates on a straightforward month-to-month basis after your initial onboarding ($2,995 to get started, then $1,500 per month). You can pause or cancel at any time with 14 days notice before your next billing cycle—we earn your retention through campaign stability and responsiveness.',
  },
  {
    id: 'ensure-compliance',
    category: 'Compliance',
    question: 'How does your team ensure my ads are compliant with Meta’s guidelines?',
    answer:
      'We combine pre-flight human review with up-to-date enforcement intelligence from Meta Advantage + Insiders. Before your ads or landing pages go live, our compliance specialists review headlines, video hooks, visual framing, disclaimers, and post-click checkout flows to replace high-risk phrasing with compliant, high-converting alternatives.',
  },
  {
    id: 'industries',
    category: 'Compliance',
    question: 'What industries do you specialize in?',
    answer:
      'We specialize in high-growth brands operating in regulated or heavily scrutinized categories—including telehealth, supplements and nutraceuticals, personal finance and fintech, credit and debt solutions, high-ticket education and B2B coaching, aesthetics, and regulated wellness products.',
  },
  {
    id: 'scale-over-10k',
    category: 'Scaling',
    question: 'Can you scale my ads to over $10,000 a day?',
    answer:
      'Yes. Scaling past $10,000/day requires both compliant creative velocity and clean infrastructure (aged billing thresholds, verified Business Managers, healthy Page feedback scores, and diversified campaign structures). Our 1-on-1 advisory is engineered specifically to sustain $10k–$30k+ daily spend without triggering velocity restrictions.',
  },
  {
    id: 'program-cost',
    category: 'Billing',
    question: 'What is the cost of the Meta Advantage Program?',
    answer:
      'Getting started is a one-time onboarding fee of $2,995, which covers your complete forensic infrastructure audit, account hardening, and initial creative/funnel remediation. Ongoing membership is $1,500 per month for continuous 1-on-1 strategist access, unlimited pre-flight compliance checks, and scaling support.',
  },
  {
    id: 'recovery-only',
    category: 'Program',
    question: 'Can I just pay you to recover my account and not join the ongoing Meta Advantage program?',
    answer:
      'We do not offer one-off standalone recovery tickets without infrastructure and creative remediation. Reinstating an account without fixing the underlying policy triggers almost always leads to a permanent repeat ban within weeks. Our onboarding and ongoing structure ensures your account stays active once recovered.',
  },
  {
    id: 'never-rejected',
    category: 'Compliance',
    question: 'Does this mean my ads will never get rejected no matter what I do?',
    answer:
      'No one outside Meta can guarantee zero automated rejections—Meta’s automated classifiers occasionally misfire even on clean ads. What Meta Advantage guarantees is a disciplined pre-flight process that dramatically cuts false positives, eliminates structural account bans, and gives you a rapid remediation protocol whenever an automated flag occurs.',
  },
  {
    id: 'ideal-for',
    category: 'Program',
    question: 'Who is this program ideal for?',
    answer:
      'Meta Advantage is built specifically for Founders, CEOs, and CMOs of established brands currently spending $100,000+ per month (or actively scaling toward that level) in regulated industries where ad account downtime directly threatens revenue and cash flow.',
  },
  {
    id: 'what-happens-next',
    category: 'Program',
    question: 'Once I pay, what happens next?',
    answer:
      'Immediately after onboarding, you receive your private Slack channel invite and a secure intake checklist for read-only Business Manager and funnel access. Within 48 hours, we deliver your full infrastructure audit and schedule your 1-on-1 kickoff call to begin stabilizing and scaling your campaigns.',
  },
];

export const STRATEGY_SLOTS = [
  { day: 'Tue, Dec 1', times: ['10:00 AM EST', '1:30 PM EST', '4:00 PM EST'] },
  { day: 'Wed, Dec 2', times: ['9:30 AM EST', '12:00 PM EST', '3:30 PM EST'] },
  { day: 'Thu, Dec 3', times: ['11:00 AM EST', '2:00 PM EST', '4:30 PM EST'] },
  { day: 'Fri, Dec 4', times: ['10:30 AM EST', '1:00 PM EST', '3:00 PM EST'] },
];

export interface CaseStudyItem {
  id: string;
  vertical: 'Telehealth' | 'FinTech' | 'Nutraceuticals';
  headlineMetric: string;
  timeframe: string;
  monthlySpend: string;
  title: string;
  challenge: string;
  remediation: string;
  secondaryMetrics: { label: string; value: string }[];
  steps: string[];
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'telehealth-roas-lift',
    vertical: 'Telehealth',
    headlineMetric: '150% ROAS improvement',
    timeframe: '90-day scaling window',
    monthlySpend: '$240k / mo spend',
    title: 'Telehealth & Metabolic Care Brand Scales Past Repeated Personal-Health Flags',
    challenge:
      'Frequent automated rejections on symptom-focused video hooks and landing page claims capped daily Meta delivery below $2,200/day.',
    remediation:
      'Rewrote top-of-funnel VSL hooks into compliant educational framing, aligned clinical disclaimers with LegitScript standards, and separated testing from core scaling accounts.',
    secondaryMetrics: [
      { label: 'Blended CPA change', value: '-38%' },
      { label: 'Account bans (6 mos)', value: '0' },
    ],
    steps: [
      'Forensic Business Manager & pixel ownership consolidation',
      'Line-by-line pre-flight rewrite of 18 active video creatives',
      'Graduated daily budget ramp from $2.2k to $8k+/day without velocity holds',
    ],
  },
  {
    id: 'fintech-48h-recovery',
    vertical: 'FinTech',
    headlineMetric: 'Account recovery in 48 hours',
    timeframe: '48-hour reinstatement SLA',
    monthlySpend: '$185k / mo spend',
    title: 'Consumer Credit & FinTech Platform Restores Primary Business Manager Mid-Quarter',
    challenge:
      'Primary ad account and Business Manager disabled abruptly following false-positive Special Ad Category enforcement on APR comparison creatives.',
    remediation:
      'Compiled an evidentiary policy compliance dossier, updated credit disclosure placement across 14 checkout pages, and executed structured escalation.',
    secondaryMetrics: [
      { label: 'Post-recovery approval rate', value: '97.4%' },
      { label: 'Sustained daily cap', value: '$11,500/day' },
    ],
    steps: [
      'Same-day policy audit and Special Ad Category tagging standardization',
      'Structured escalation brief with verified corporate & domain documentation',
      'Backup billing & redundant verified ad account architecture deployed',
    ],
  },
  {
    id: 'nutraceuticals-14k-scale',
    vertical: 'Nutraceuticals',
    headlineMetric: '$14,200/day sustained spend',
    timeframe: '120-day stability run',
    monthlySpend: '$420k / mo spend',
    title: 'Direct-Response Supplement Brand Eliminates CPM Spikes at Five-Figure Daily Spend',
    challenge:
      'Aggressive claims triggered sudden Page feedback score drops and 80%+ ad rejection rates whenever daily budgets crossed $5,000.',
    remediation:
      'Instituted 24-hour pre-flight creative QA before every media buyer launch and replaced prohibited structure/function phrasing with compliant customer proof.',
    secondaryMetrics: [
      { label: 'Ad rejection reduction', value: '-86%' },
      { label: 'Page feedback score', value: '4.8 / 5.0' },
    ],
    steps: [
      '24–48 hour creative pre-flight review workflow integrated into Slack',
      'Post-click advertorial & checkout compliance hardening',
      'High-volume bid cap and cost-cap scaling cadence past $14k/day',
    ],
  },
];
