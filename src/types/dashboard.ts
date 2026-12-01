export type WorkspaceTab =
  | 'overview'
  | 'research'
  | 'briefs'
  | 'performance'
  | 'partnerships'
  | 'career';

export type PaidChannel = 'Meta' | 'Google Search' | 'Google Demand Gen';

export type FunnelStage = 'Awareness' | 'Consideration' | 'Cart Exit';

export type BriefStatus =
  | 'Drafting'
  | 'AI Review Linked'
  | 'Approved for Paid'
  | 'Live in Market'
  | 'Iterated';

export type LearningDecision = 'Keep & Scale' | 'Change First 3s' | 'Retire Angle' | 'Pending Read';

export type PartnerStage =
  | 'Under Research'
  | 'Active Project'
  | 'Recommend Renewal'
  | 'Declined (Low Intent)';

export interface ShopperHesitation {
  id: string;
  question: string;
  funnelStage: FunnelStage;
  primaryChannel: PaidChannel;
  productFocus: 'Puffy Cloud' | 'Puffy Lux Hybrid' | 'Puffy Royal Hybrid' | 'Puffy Monarch';
  exitSharePct: number;
  competitorGap: string;
  visualProofMechanism: string;
  sourceEvidence: string;
  status: 'Active Priority' | 'Tested in Brief' | 'Backlog';
}

export interface MessageVariant {
  id: string;
  label: string;
  hookLine: string;
  hypothesis: string;
  aiToolUsed: 'ChatGPT' | 'Claude' | 'n8n Workflow';
  expectedResponse: string;
  selected: boolean;
}

export interface ClaimCheckItem {
  id: string;
  claimText: string;
  productSpecSource: string;
  verified: boolean;
}

export interface CreativeBrief {
  id: string;
  title: string;
  product: 'Puffy Cloud' | 'Puffy Lux Hybrid' | 'Puffy Royal Hybrid' | 'Puffy Monarch';
  channel: PaidChannel;
  linkedHesitationId: string;
  shopperQuestion: string;
  status: BriefStatus;
  aiReviewUrl: string;
  aiSummaryNote: string;
  targetAudience: string;
  primaryTeamHandoff: 'AI Video Team' | 'Design Team' | 'Content & Paid Team';
  updatedAt: string;
  messageVariants: MessageVariant[];
  script: {
    hook0to3s: string;
    problem3to12s: string;
    proof12to24s: string;
    cta24to30s: string;
    adHeadline: string;
    primaryText: string;
  };
  claimChecklist: ClaimCheckItem[];
}

export interface CampaignPerformanceRecord {
  id: string;
  briefId: string;
  campaignName: string;
  channel: PaidChannel;
  shopperQuestion: string;
  launchDate: string;
  spendUsd: number;
  expectedMetricLabel: string;
  expectedValue: number;
  actualValue: number;
  metricUnit: '%' | 'x' | '$';
  ctrPct: number;
  cpaUsd: number;
  roas: number;
  decision: LearningDecision;
  keepNotes: string;
  changeNotes: string;
}

export interface GrowthPartner {
  id: string;
  name: string;
  category: 'Sleep Editorial' | 'Health & Orthopedic' | 'Home & Lifestyle' | 'YouTube Creator';
  stage: PartnerStage;
  monthlyReach: number;
  verifiedMattressIntentPct: number;
  conversionRatePct: number;
  dealStructure: string;
  projectCostUsd: number;
  attributedOrders: number;
  revenueUsd: number;
  aiDiscoverySummary: string;
  manualVerificationChecks: {
    serpIntentVerified: boolean;
    audienceOverlapAudited: boolean;
    refundRateChecked: boolean;
  };
  recommendation: string;
}

export interface CadenceTask {
  id: string;
  title: string;
  pillar: 'Be the Owner' | 'Be AI-First' | 'Execute with Urgency' | 'Demand Excellence' | 'Go All-In';
  cadence: 'Daily' | 'Weekly' | 'Per Campaign';
  completed: boolean;
}

export interface CareerMilestone {
  id: string;
  tier: 'Marketing Manager, AI-First' | 'Senior Marketing Manager' | 'Marketing Director / Head of Marketing';
  title: string;
  proofRequired: string;
  currentProgress: string;
  completed: boolean;
}
