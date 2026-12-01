import {
  CadenceTask,
  CampaignPerformanceRecord,
  CareerMilestone,
  CreativeBrief,
  GrowthPartner,
  ShopperHesitation,
} from '../types/dashboard';

export const INITIAL_HESITATIONS: ShopperHesitation[] = [
  {
    id: 'hes-1',
    question: 'Will it sleep hot like traditional memory foam?',
    funnelStage: 'Consideration',
    primaryChannel: 'Meta',
    productFocus: 'Puffy Lux Hybrid',
    exitSharePct: 31.4,
    competitorGap:
      'Competitors use vague "cool to the touch" stock claims without showing airflow through plush layers.',
    visualProofMechanism:
      '0–3s thermal camera side-by-side showing heat dissipation across gel-infused Cloud Foam & coil core.',
    sourceEvidence: '4,280 post-purchase & cart-exit survey responses (Q3–Q4)',
    status: 'Tested in Brief',
  },
  {
    id: 'hes-2',
    question: 'How do I know it fits my back without trying it in a store?',
    funnelStage: 'Awareness',
    primaryChannel: 'Google Demand Gen',
    productFocus: 'Puffy Royal Hybrid',
    exitSharePct: 28.8,
    competitorGap:
      'Showroom brands imply online beds collapse in the lumbar zone; generic lifestyle ads never prove zoned alignment.',
    visualProofMechanism:
      'Cutaway pressure-map animation of 5-zone spine support + 101-night in-home trial safety net.',
    sourceEvidence: 'Google Search non-brand queries + support chat transcripts (n=1,940)',
    status: 'Active Priority',
  },
  {
    id: 'hes-3',
    question: 'If my partner tosses and turns, will the whole bed shake?',
    funnelStage: 'Consideration',
    primaryChannel: 'Meta',
    productFocus: 'Puffy Monarch',
    exitSharePct: 19.2,
    competitorGap:
      'Old wine-glass bounce tropes feel staged; shoppers want real-weight movement tests near the mattress edge.',
    visualProofMechanism:
      'Split-screen 180 lb drop test next to undisturbed sleeper + full-perimeter edge-sit compression demo.',
    sourceEvidence: 'Meta comment sentiment audit + couples buying cohort interviews',
    status: 'Tested in Brief',
  },
  {
    id: 'hes-4',
    question: 'Is returning a mattress during the 101-night trial actually hassle-free?',
    funnelStage: 'Cart Exit',
    primaryChannel: 'Google Search',
    productFocus: 'Puffy Cloud',
    exitSharePct: 14.1,
    competitorGap:
      'Rivals hide restocking fees or box-repacking rules in fine print, creating last-step checkout anxiety.',
    visualProofMechanism:
      'Transparent 3-step pickup timeline card + Lifetime Warranty overlay directly beside checkout offer.',
    sourceEvidence: 'Checkout drop-off heatmaps & pre-purchase live chat logs',
    status: 'Active Priority',
  },
  {
    id: 'hes-5',
    question: 'Is a luxury hybrid worth the jump over budget foam beds?',
    funnelStage: 'Consideration',
    primaryChannel: 'Google Demand Gen',
    productFocus: 'Puffy Lux Hybrid',
    exitSharePct: 11.6,
    competitorGap:
      'Discount brands race to the bottom on price while hiding coil count, foam density, and USA assembly.',
    visualProofMechanism:
      'Layer-by-layer build breakdown comparing 12" Puffy Lux Hybrid longevity vs. compressed budget foam.',
    sourceEvidence: 'Compare-page dwell analytics & affiliate reader Q&A',
    status: 'Backlog',
  },
];

export const INITIAL_BRIEFS: CreativeBrief[] = [
  {
    id: 'brief-101',
    title: 'Thermal Proof: Why Cloud Foam Does Not Trap Heat',
    product: 'Puffy Lux Hybrid',
    channel: 'Meta',
    linkedHesitationId: 'hes-1',
    shopperQuestion: 'Will it sleep hot like traditional memory foam?',
    status: 'Live in Market',
    aiReviewUrl: 'https://claude.ai/chat/puffy-thermal-hook-audit-2026',
    aiSummaryNote:
      'Compared 3 cooling hooks in Claude & ChatGPT; visual thermal delta outperformed abstract "sleep cooler" copy by 2.1x predicted clarity score. Verified zero exaggerated medical temperature claims.',
    targetAudience: 'Hot sleepers ages 28–54 comparing hybrid mattresses on Meta Reels & Feeds',
    primaryTeamHandoff: 'AI Video Team',
    updatedAt: '2026-11-28',
    messageVariants: [
      {
        id: 'var-a',
        label: 'Hook A — Thermal Camera Split',
        hookLine: 'Why most "cooling" foam mattresses turn into a furnace by 2 AM.',
        hypothesis: 'Showing real heat-map dissipation in the first 2.5 seconds stops scroll among hot sleepers.',
        aiToolUsed: 'Claude',
        expectedResponse: 'Thumbstop >= 36%, CTR >= 1.9%',
        selected: true,
      },
      {
        id: 'var-b',
        label: 'Hook B — Layer Airflow Cutaway',
        hookLine: '3 breathable cloud layers built so heat has nowhere to hide.',
        hypothesis: 'Educates mechanism early but risks lower initial curiosity before scroll.',
        aiToolUsed: 'ChatGPT',
        expectedResponse: 'Thumbstop >= 28%, Higher dwell',
        selected: false,
      },
      {
        id: 'var-c',
        label: 'Hook C — Risk-Reversal Lead',
        hookLine: 'Test cooler sleep at home for 101 nights before deciding.',
        hypothesis: 'Strong bottom-funnel closer, weaker for cold prospecting awareness.',
        aiToolUsed: 'n8n Workflow',
        expectedResponse: 'Lower CTR, higher retargeting CVR',
        selected: false,
      },
    ],
    script: {
      hook0to3s:
        '[Split thermal cam] Left side shows trapped amber heat on dense memory foam. Right side stays cool blue as hand presses into Puffy Lux Hybrid quilted cover.',
      problem3to12s:
        'VO: "If you kick off the covers at 2 AM, it is usually not your room—it is dense foam trapping body heat underneath you."',
      proof12to24s:
        '[AI-assisted 3D cutaway] Highlight Cooling Cloud Foam + Dual Cloud Foam + pocketed coil airflow channels. Overlay: "Assembled in USA · CertiPUR-US Certified."',
      cta24to30s:
        'VO: "Try the Puffy Lux Hybrid in your own bedroom for 101 nights, backed by our Lifetime Warranty." [Clean end card with seasonal bundle offer]',
      adHeadline: 'Sleep Cooler Without Losing Cloud Plushness',
      primaryText:
        'Tired of waking up overheated on dense foam? Puffy Lux Hybrid pairs cooling gel-infused layers with breathable pocketed coils—delivered free with a 101-night trial.',
    },
    claimChecklist: [
      {
        id: 'chk-1',
        claimText: '101-Night Sleep Trial & free returns accurately stated',
        productSpecSource: 'Puffy Policy Spec Sheet v4.2',
        verified: true,
      },
      {
        id: 'chk-2',
        claimText: '12-inch profile & Cooling Cloud Foam layer order match Lux Hybrid',
        productSpecSource: 'Product Engineering Spec — Lux Hybrid',
        verified: true,
      },
      {
        id: 'chk-3',
        claimText: 'CertiPUR-US & USA assembly wording matches legal brand guardrails',
        productSpecSource: 'Legal & Brand Claim Matrix',
        verified: true,
      },
    ],
  },
  {
    id: 'brief-102',
    title: 'No-Showroom Spine Alignment & 101-Night Proof',
    product: 'Puffy Royal Hybrid',
    channel: 'Google Demand Gen',
    linkedHesitationId: 'hes-2',
    shopperQuestion: 'How do I know it fits my back without trying it in a store?',
    status: 'AI Review Linked',
    aiReviewUrl: 'https://chatgpt.com/share/puffy-demandgen-spine-alignment-v3',
    aiSummaryNote:
      'Multi-turn AI stress-test challenged "best mattress for back pain" wording; replaced medicalized phrasing with "zoned lumbar & shoulder contouring" to satisfy Google Ads & Puffy brand compliance.',
    targetAudience: 'In-market Google Demand Gen & YouTube researchers evaluating Saatva / Casper / Puffy',
    primaryTeamHandoff: 'AI Video Team',
    updatedAt: '2026-11-30',
    messageVariants: [
      {
        id: 'var-2a',
        label: 'Hook A — 5-Minute Showroom Fallacy',
        hookLine: 'Lying on a showroom bed in jeans for 5 minutes tells you nothing.',
        hypothesis: 'Reframes online buying from a disadvantage into an objective 101-night test.',
        aiToolUsed: 'ChatGPT',
        expectedResponse: 'Demand Gen CTR >= 1.4%, View-through lift +18%',
        selected: true,
      },
      {
        id: 'var-2b',
        label: 'Hook B — Zoned Coil Anatomy',
        hookLine: 'Why your shoulders need softness while your lower back needs lift.',
        hypothesis: 'Strong mid-funnel education for side/combo sleepers.',
        aiToolUsed: 'Claude',
        expectedResponse: 'Higher watch completion, moderate CTR',
        selected: false,
      },
    ],
    script: {
      hook0to3s:
        '[Visual] Shopper awkwardly testing a fluorescent showroom bed in street clothes, cut immediately to natural morning sunlight in a quiet bedroom.',
      problem3to12s:
        'VO: "A 5-minute showroom test cannot tell you how your spine feels at hour six. Only real sleep does."',
      proof12to24s:
        '[Cutaway graphic] Show Puffy Royal Hybrid 5-zone ergonomic support: softer cradle at shoulders/knees, firmer lift under lower back.',
      cta24to30s:
        'VO: "Test Puffy Royal at home for 101 nights. Love your mornings or we pick it up free."',
      adHeadline: 'Real Spine Support Beats a 5-Minute Store Test',
      primaryText:
        'Stop guessing under showroom lights. Puffy Royal Hybrid delivers 5-zone contoured support with 101 nights to test it in your own bed.',
    },
    claimChecklist: [
      {
        id: 'chk-21',
        claimText: 'No unverified medical cure claims ("cures sciatica" removed)',
        productSpecSource: 'Google Ads Healthcare & Brand Policy',
        verified: true,
      },
      {
        id: 'chk-22',
        claimText: '14-inch profile and 5-zone support layer details verified',
        productSpecSource: 'Product Engineering Spec — Royal Hybrid',
        verified: true,
      },
      {
        id: 'chk-23',
        claimText: 'Free shipping & 101-night pickup claim double-checked',
        productSpecSource: 'Puffy Policy Spec Sheet v4.2',
        verified: false,
      },
    ],
  },
  {
    id: 'brief-103',
    title: 'Zero-Motion Couple Drop Test (Edge to Center)',
    product: 'Puffy Monarch',
    channel: 'Meta',
    linkedHesitationId: 'hes-3',
    shopperQuestion: 'Will my partner tossing and turns shake the whole bed?',
    status: 'Approved for Paid',
    aiReviewUrl: 'https://claude.ai/chat/puffy-monarch-motion-isolation-audit',
    aiSummaryNote:
      'Audited 4 script iterations in Claude to eliminate clichéd wine-glass imagery; replaced with authentic partner wake-up disruption scenario + perimeter edge-support visual.',
    targetAudience: 'Couples upgrading to King / Cal King sizes on Meta Feed & Stories',
    primaryTeamHandoff: 'Design Team',
    updatedAt: '2026-11-26',
    messageVariants: [
      {
        id: 'var-3a',
        label: 'Hook A — 5:30 AM Alarm Test',
        hookLine: 'One partner wakes up at 5:30 AM. Does the other feel it?',
        hypothesis: 'High relatability hook drives couple shares and saves on Meta.',
        aiToolUsed: 'Claude',
        expectedResponse: 'Save rate >= 1.2%, Thumbstop >= 35%',
        selected: true,
      },
    ],
    script: {
      hook0to3s:
        '[Close-up] 5:30 AM bedside phone alarm silenced; partner sits on the mattress edge to put on shoes while sleeper remains completely still.',
      problem3to12s:
        'VO: "If your partner getting out of bed wakes you up every morning, your mattress is transferring motion across every coil."',
      proof12to24s:
        '[Split test] Show Monarch dual-stage individually pocketed coils + reinforced edge perimeter holding shape with zero sag.',
      cta24to30s:
        'VO: "Upgrade to uninterrupted sleep with Puffy Monarch. 101-night home trial included."',
      adHeadline: 'Early Alarms Should Not Wake Both of You',
      primaryText:
        'Individually wrapped coils isolate movement at the source while reinforced edges keep couples supported from center to corner.',
    },
    claimChecklist: [
      {
        id: 'chk-31',
        claimText: '14.5-inch Monarch dual-coil & Alpaca/Cashmere blend specs verified',
        productSpecSource: 'Product Engineering Spec — Monarch',
        verified: true,
      },
      {
        id: 'chk-32',
        claimText: 'King & Cal King pricing/bundle disclaimers match promo calendar',
        productSpecSource: 'Q4 Promotional Offer Sheet',
        verified: true,
      },
    ],
  },
  {
    id: 'brief-104',
    title: 'Zero-Anxiety 101-Night Checkout Search & RSA Copy',
    product: 'Puffy Cloud',
    channel: 'Google Search',
    linkedHesitationId: 'hes-4',
    shopperQuestion: 'Is returning a mattress during the 101-night trial actually hassle-free?',
    status: 'Drafting',
    aiReviewUrl: '',
    aiSummaryNote:
      'Drafting Responsive Search Ad pin sets & sitelink extensions addressing return anxiety on high-intent non-brand terms.',
    targetAudience: 'High-intent Search buyers querying "best mattress in a box return policy"',
    primaryTeamHandoff: 'Content & Paid Team',
    updatedAt: '2026-12-01',
    messageVariants: [
      {
        id: 'var-4a',
        label: 'Hook A — Direct Return Transparency',
        hookLine: '101-Night Home Trial · Zero Repacking · Free Pickup',
        hypothesis: 'Explicitly addressing box-repacking fear removes the #1 search click hesitation.',
        aiToolUsed: 'ChatGPT',
        expectedResponse: 'Search CTR >= 6.4%, CVR +12%',
        selected: true,
      },
    ],
    script: {
      hook0to3s:
        'Search RSA Headline 1: "Puffy Cloud Mattress — 101-Night Risk-Free Home Trial"',
      problem3to12s:
        'Search RSA Headline 2: "No Box Repacking · Free Shipping & Full Refund Pickup"',
      proof12to24s:
        'Description 1: "Sleep on Puffy Cloud for 101 nights. Over 13,000+ verified 5-star reviews & Lifetime Warranty."',
      cta24to30s:
        'Sitelinks: 101-Night Trial Terms | Lifetime Warranty | Compare Cloud vs. Lux | Seasonal Offer',
      adHeadline: '101-Night Trial — Zero Repacking Required',
      primaryText:
        'Test Puffy Cloud at home for 101 nights with free shipping, zero restocking fees, and effortless pickup if it is not your best sleep.',
    },
    claimChecklist: [
      {
        id: 'chk-41',
        claimText: 'Exact verified review count confirmed with analytics team',
        productSpecSource: 'Live Review Ledger',
        verified: false,
      },
      {
        id: 'chk-42',
        claimText: 'Zero-repacking charity/local pickup policy confirmed accurate',
        productSpecSource: 'CX Operations Handbook',
        verified: true,
      },
    ],
  },
];

export const INITIAL_PERFORMANCE: CampaignPerformanceRecord[] = [
  {
    id: 'perf-1',
    briefId: 'brief-101',
    campaignName: 'Lux Hybrid — Thermal Camera Split',
    channel: 'Meta',
    shopperQuestion: 'Will it sleep hot like traditional memory foam?',
    launchDate: '2026-11-12',
    spendUsd: 48200,
    expectedMetricLabel: 'Thumbstop Rate',
    expectedValue: 36.0,
    actualValue: 41.8,
    metricUnit: '%',
    ctrPct: 2.14,
    cpaUsd: 194,
    roas: 4.4,
    decision: 'Keep & Scale',
    keepNotes: 'Thermal hand-press visual drove +5.8 pts above expected 36% thumbstop. Keep 0–3s visual intact.',
    changeNotes: 'Test a shorter 22s cutdown for Stories placement to push CPA under $185.',
  },
  {
    id: 'perf-2',
    briefId: 'brief-102',
    campaignName: 'Royal Hybrid — Showroom Fallacy',
    channel: 'Google Demand Gen',
    shopperQuestion: 'How do I know it fits my back without trying it in a store?',
    launchDate: '2026-11-08',
    spendUsd: 31500,
    expectedMetricLabel: 'Click-Through Rate',
    expectedValue: 1.4,
    actualValue: 1.12,
    metricUnit: '%',
    ctrPct: 1.12,
    cpaUsd: 268,
    roas: 3.1,
    decision: 'Change First 3s',
    keepNotes: 'Mid-video 5-zone spine cutaway held 64% viewer retention through 20s.',
    changeNotes: 'Opening showroom clip looked too slow on mobile Discovery cards; lead directly with the 5-zone spine graphic.',
  },
  {
    id: 'perf-3',
    briefId: 'brief-103',
    campaignName: 'Monarch — 5:30 AM Alarm Couple Test',
    channel: 'Meta',
    shopperQuestion: 'Will my partner tossing and turning shake the whole bed?',
    launchDate: '2026-11-18',
    spendUsd: 27400,
    expectedMetricLabel: 'Thumbstop Rate',
    expectedValue: 35.0,
    actualValue: 37.9,
    metricUnit: '%',
    ctrPct: 1.96,
    cpaUsd: 212,
    roas: 4.1,
    decision: 'Keep & Scale',
    keepNotes: 'Strong save rate (1.45%) from couples shopping King/Cal King upgrades.',
    changeNotes: 'Add explicit King/Cal King financing callout in final 4s end frame.',
  },
  {
    id: 'perf-4',
    briefId: 'brief-104',
    campaignName: 'Non-Brand Search — Mattress Return Policy',
    channel: 'Google Search',
    shopperQuestion: 'Is returning a mattress during the 101-night trial actually hassle-free?',
    launchDate: '2026-11-04',
    spendUsd: 22900,
    expectedMetricLabel: 'Click-Through Rate',
    expectedValue: 6.4,
    actualValue: 7.3,
    metricUnit: '%',
    ctrPct: 7.3,
    cpaUsd: 162,
    roas: 5.2,
    decision: 'Keep & Scale',
    keepNotes: 'Pinning "No Box Repacking · Free Pickup" beat generic discount headlines by +19% conversion rate.',
    changeNotes: 'Expand winning copy structure to "mattress trial comparison" ad groups.',
  },
  {
    id: 'perf-5',
    briefId: 'brief-101',
    campaignName: 'Cloud Foam — Generic Lifestyle Montage',
    channel: 'Google Demand Gen',
    shopperQuestion: 'Is a luxury hybrid worth the jump over budget foam beds?',
    launchDate: '2026-10-21',
    spendUsd: 19600,
    expectedMetricLabel: 'ROAS Target',
    expectedValue: 3.5,
    actualValue: 2.1,
    metricUnit: 'x',
    ctrPct: 0.88,
    cpaUsd: 334,
    roas: 2.1,
    decision: 'Retire Angle',
    keepNotes: 'Confirmed that pure aesthetic bedroom footage without a specific shopper question underperforms.',
    changeNotes: 'Reallocate budget to thermal proof and layer-by-layer durability comparisons.',
  },
];

export const INITIAL_PARTNERS: GrowthPartner[] = [
  {
    id: 'part-1',
    name: 'RestWell Independent Lab',
    category: 'Sleep Editorial',
    stage: 'Recommend Renewal',
    monthlyReach: 420000,
    verifiedMattressIntentPct: 68,
    conversionRatePct: 2.4,
    dealStructure: 'Exclusive Q1 Comparison Hub + 12% Rev Share',
    projectCostUsd: 18500,
    attributedOrders: 86,
    revenueUsd: 124700,
    aiDiscoverySummary:
      'AI SERP analysis identified top-3 rankings for 42 high-intent hybrid mattress comparison queries with verified buyer review citations.',
    manualVerificationChecks: {
      serpIntentVerified: true,
      audienceOverlapAudited: true,
      refundRateChecked: true,
    },
    recommendation: 'Renew exclusive placement for Q1; 6.7x ROAS and <4.2% return rate beat channel average.',
  },
  {
    id: 'part-2',
    name: 'SpineAlign PT Network',
    category: 'Health & Orthopedic',
    stage: 'Active Project',
    monthlyReach: 185000,
    verifiedMattressIntentPct: 54,
    conversionRatePct: 2.1,
    dealStructure: '$9,500 Flat Pilot + $110 CPA Bonus',
    projectCostUsd: 14200,
    attributedOrders: 49,
    revenueUsd: 73500,
    aiDiscoverySummary:
      'Physical therapist newsletter and back-care guide site; AI highlighted strong overlap with Puffy Royal Hybrid posture buyers.',
    manualVerificationChecks: {
      serpIntentVerified: true,
      audienceOverlapAudited: true,
      refundRateChecked: false,
    },
    recommendation: 'Hold renewal until 60-day refund cohort settles; early 5.1x ROAS looks promising.',
  },
  {
    id: 'part-3',
    name: 'DailyHome Trends Digest',
    category: 'Home & Lifestyle',
    stage: 'Declined (Low Intent)',
    monthlyReach: 2400000,
    verifiedMattressIntentPct: 4,
    conversionRatePct: 0.15,
    dealStructure: '$25,000 Flat Sponsored Feature',
    projectCostUsd: 25000,
    attributedOrders: 11,
    revenueUsd: 15950,
    aiDiscoverySummary:
      'Large 2.4M monthly traffic footprint, but manual audit showed 91% of sessions enter on decor/kitchen roundups—not active mattress replacement intent.',
    manualVerificationChecks: {
      serpIntentVerified: true,
      audienceOverlapAudited: true,
      refundRateChecked: true,
    },
    recommendation: 'Decline renewal. Vanity traffic yielded 0.64x ROAS; audience is not shopping for a mattress.',
  },
  {
    id: 'part-4',
    name: 'Couples Sleep Unfiltered',
    category: 'YouTube Creator',
    stage: 'Under Research',
    monthlyReach: 310000,
    verifiedMattressIntentPct: 46,
    conversionRatePct: 1.85,
    dealStructure: 'Proposed $12,000 Dedicated 90s Integration + Tracking Code',
    projectCostUsd: 12000,
    attributedOrders: 0,
    revenueUsd: 0,
    aiDiscoverySummary:
      'AI transcript clustering across 18 videos confirmed high comment volume asking about partner motion transfer and King-size durability.',
    manualVerificationChecks: {
      serpIntentVerified: true,
      audienceOverlapAudited: false,
      refundRateChecked: false,
    },
    recommendation: 'Complete manual comment & coupon-leak audit before recommending Monarch motion-test pilot.',
  },
];

export const INITIAL_CADENCE: CadenceTask[] = [
  {
    id: 'cad-1',
    title: 'Run multi-turn AI debate (Claude/ChatGPT) to pressure-test next Meta hook hypothesis',
    pillar: 'Be AI-First',
    cadence: 'Daily',
    completed: true,
  },
  {
    id: 'cad-2',
    title: 'Audit every active script claim against Puffy product engineering & legal spec sheet',
    pillar: 'Demand Excellence',
    cadence: 'Per Campaign',
    completed: true,
  },
  {
    id: 'cad-3',
    title: 'Review Meta & Google Demand Gen 72-hour thumbstop vs. expected response with paid buyers',
    pillar: 'Execute with Urgency',
    cadence: 'Weekly',
    completed: false,
  },
  {
    id: 'cad-4',
    title: 'Deliver evidence-backed Keep / Change brief summary to Director of Marketing',
    pillar: 'Be the Owner',
    cadence: 'Weekly',
    completed: false,
  },
  {
    id: 'cad-5',
    title: 'Manually verify publisher traffic intent before approving any new affiliate pilot',
    pillar: 'Go All-In',
    cadence: 'Per Campaign',
    completed: true,
  },
];

export const INITIAL_MILESTONES: CareerMilestone[] = [
  {
    id: 'mile-1',
    tier: 'Marketing Manager, AI-First',
    title: 'Own End-to-End Research-to-Brief Loop',
    proofRequired: 'Ship 8+ AI-reviewed creative briefs directly tied to verified shopper hesitations with documented post-launch learnings.',
    currentProgress: '6 / 8 briefs shipped with AI review links',
    completed: false,
  },
  {
    id: 'mile-2',
    tier: 'Marketing Manager, AI-First',
    title: 'Meta + Google Search/Demand Gen Win Rate',
    proofRequired: 'Demonstrate repeatable creative iteration where v2 scripts beat v1 CPA or CTR across at least 3 channels.',
    currentProgress: '38.5% win rate (+6.2 pts vs baseline)',
    completed: true,
  },
  {
    id: 'mile-3',
    tier: 'Senior Marketing Manager',
    title: 'Multi-Campaign Portfolio Prioritization',
    proofRequired: 'Set creative & research priorities across full Puffy product line (Cloud, Lux, Royal, Monarch) and lead quarterly partner renewals.',
    currentProgress: 'In progress — Q1 roadmap draft due Dec 15',
    completed: false,
  },
  {
    id: 'mile-4',
    tier: 'Marketing Director / Head of Marketing',
    title: 'Cross-Functional Growth Strategy Ownership',
    proofRequired: 'Scale AI-native workflow (n8n + research agents) across creative, CRO, and paid acquisition to drive sustained $1B+ brand velocity.',
    currentProgress: 'Target 12–24 month high-performer track',
    completed: false,
  },
];
