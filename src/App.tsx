import React, { useEffect, useState } from 'react';
import {
  Award,
  BarChart3,
  FileText,
  Handshake,
  LayoutDashboard,
  Menu,
  Plus,
  SearchCheck,
  X,
} from 'lucide-react';
import { BriefStudioView } from './components/BriefStudioView';
import { CareerTrackView } from './components/CareerTrackView';
import { OverviewView } from './components/OverviewView';
import { PartnershipsView } from './components/PartnershipsView';
import { PerformanceView } from './components/PerformanceView';
import { ResearchView } from './components/ResearchView';
import {
  INITIAL_BRIEFS,
  INITIAL_CADENCE,
  INITIAL_HESITATIONS,
  INITIAL_MILESTONES,
  INITIAL_PARTNERS,
  INITIAL_PERFORMANCE,
} from './data/initialData';
import {
  CadenceTask,
  CampaignPerformanceRecord,
  CareerMilestone,
  CreativeBrief,
  GrowthPartner,
  ShopperHesitation,
  WorkspaceTab,
} from './types/dashboard';

const STORAGE_KEY = 'puffy_growth_command_v1';

interface StoredState {
  hesitations: ShopperHesitation[];
  briefs: CreativeBrief[];
  performance: CampaignPerformanceRecord[];
  partners: GrowthPartner[];
  cadenceTasks: CadenceTask[];
  milestones: CareerMilestone[];
}

function loadInitialState(): StoredState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredState>;
      if (parsed.hesitations && parsed.briefs && parsed.performance && parsed.partners) {
        return {
          hesitations: parsed.hesitations,
          briefs: parsed.briefs,
          performance: parsed.performance,
          partners: parsed.partners,
          cadenceTasks: parsed.cadenceTasks || INITIAL_CADENCE,
          milestones: parsed.milestones || INITIAL_MILESTONES,
        };
      }
    }
  } catch {
    // Fallback to initial seed data if localStorage is unavailable or malformed
  }
  return {
    hesitations: INITIAL_HESITATIONS,
    briefs: INITIAL_BRIEFS,
    performance: INITIAL_PERFORMANCE,
    partners: INITIAL_PARTNERS,
    cadenceTasks: INITIAL_CADENCE,
    milestones: INITIAL_MILESTONES,
  };
}

const NAV_ITEMS: Array<{
  id: WorkspaceTab;
  label: string;
  breadcrumb: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: 'overview',
    label: 'Command Overview',
    breadcrumb: 'Command Overview',
    icon: LayoutDashboard,
  },
  {
    id: 'research',
    label: 'Consumer Research',
    breadcrumb: 'Consumer Research',
    icon: SearchCheck,
  },
  {
    id: 'briefs',
    label: 'Briefs & Scripts',
    breadcrumb: 'Briefs & Scripts',
    icon: FileText,
  },
  {
    id: 'performance',
    label: 'Performance Loop',
    breadcrumb: 'Performance Learning Loop',
    icon: BarChart3,
  },
  {
    id: 'partnerships',
    label: 'Growth Partnerships',
    breadcrumb: 'Growth Partnerships',
    icon: Handshake,
  },
  {
    id: 'career',
    label: 'Owner Track',
    breadcrumb: 'Owner Track & Bonus',
    icon: Award,
  },
];

export default function App() {
  const [state, setState] = useState<StoredState>(loadInitialState);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('overview');
  const [selectedBriefId, setSelectedBriefId] = useState<string>(
    () => loadInitialState().briefs[0]?.id || 'brief-101'
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const activeNav = NAV_ITEMS.find((item) => item.id === activeTab) || NAV_ITEMS[0];

  const handleCreateBlankBrief = () => {
    const newId = `brief-${Date.now()}`;
    const blank: CreativeBrief = {
      id: newId,
      title: 'Untitled Campaign Brief',
      product: 'Puffy Lux Hybrid',
      channel: 'Meta',
      linkedHesitationId: state.hesitations[0]?.id || '',
      shopperQuestion:
        state.hesitations[0]?.question || 'Will this mattress keep me cool all night?',
      status: 'Drafting',
      aiReviewUrl: '',
      aiSummaryNote: '',
      targetAudience: 'In-market mattress researchers',
      primaryTeamHandoff: 'AI Video Team',
      updatedAt: new Date().toISOString().slice(0, 10),
      messageVariants: [
        {
          id: `var-${Date.now()}`,
          label: 'Hook A — Primary Hypothesis',
          hookLine: 'Draft your 0–3s hook line here...',
          hypothesis: 'Explain which shopper objection this answers.',
          aiToolUsed: 'Claude',
          expectedResponse: 'Thumbstop >= 34%, CTR >= 1.8%',
          selected: true,
        },
      ],
      script: {
        hook0to3s: '[Visual opening] Show the product proof immediately in the first 3 seconds.',
        problem3to12s: 'State the exact hesitation holding the shopper back.',
        proof12to24s: 'Demonstrate the Puffy layer mechanism & USA-assembled specs.',
        cta24to30s: '101-Night Sleep Trial & Lifetime Warranty risk reversal.',
        adHeadline: 'Sleep Better for 101 Nights Risk-Free',
        primaryText: 'Try Puffy at home for 101 nights with free shipping and effortless returns.',
      },
      claimChecklist: [
        {
          id: `chk-${Date.now()}-1`,
          claimText: '101-Night Sleep Trial & Lifetime Warranty terms verified',
          productSpecSource: 'Puffy Policy Spec Sheet v4.2',
          verified: false,
        },
        {
          id: `chk-${Date.now()}-2`,
          claimText: 'Product layer specs match selected mattress model',
          productSpecSource: 'Product Engineering Spec',
          verified: false,
        },
      ],
    };

    setState((prev) => ({
      ...prev,
      briefs: [blank, ...prev.briefs],
    }));
    setSelectedBriefId(newId);
    setActiveTab('briefs');
    setMobileMenuOpen(false);
  };

  const handlePromoteHesitationToBrief = (hesitation: ShopperHesitation) => {
    const newId = `brief-${Date.now()}`;
    const newBrief: CreativeBrief = {
      id: newId,
      title: `${hesitation.productFocus} — ${hesitation.question.slice(0, 46)}`,
      product: hesitation.productFocus,
      channel: hesitation.primaryChannel,
      linkedHesitationId: hesitation.id,
      shopperQuestion: hesitation.question,
      status: 'Drafting',
      aiReviewUrl: '',
      aiSummaryNote: `Built from consumer research (${hesitation.exitSharePct}% friction share). Competitor gap: ${hesitation.competitorGap}`,
      targetAudience: `${hesitation.funnelStage} shoppers on ${hesitation.primaryChannel}`,
      primaryTeamHandoff:
        hesitation.primaryChannel === 'Google Search' ? 'Content & Paid Team' : 'AI Video Team',
      updatedAt: new Date().toISOString().slice(0, 10),
      messageVariants: [
        {
          id: `var-${Date.now()}`,
          label: 'Hook A — Visual Proof Lead',
          hookLine: hesitation.visualProofMechanism,
          hypothesis: `Directly answers "${hesitation.question}" in the opening frame.`,
          aiToolUsed: 'Claude',
          expectedResponse:
            hesitation.primaryChannel === 'Google Search'
              ? 'Search CTR >= 6.0%'
              : 'Thumbstop >= 35%, CTR >= 1.8%',
          selected: true,
        },
      ],
      script: {
        hook0to3s: hesitation.visualProofMechanism,
        problem3to12s: `Address directly: "${hesitation.question}" — expose why typical mattresses fail here.`,
        proof12to24s: `Show ${hesitation.productFocus} engineering proof and contrast against competitor gap.`,
        cta24to30s: '101-Night Risk-Free Sleep Trial + Lifetime Warranty.',
        adHeadline: `${hesitation.productFocus} — Answer Before You Buy`,
        primaryText: `${hesitation.visualProofMechanism} Try ${hesitation.productFocus} at home for 101 nights.`,
      },
      claimChecklist: [
        {
          id: `chk-${Date.now()}-1`,
          claimText: `${hesitation.productFocus} layer specs & dimensions verified`,
          productSpecSource: `Product Engineering Spec — ${hesitation.productFocus}`,
          verified: false,
        },
        {
          id: `chk-${Date.now()}-2`,
          claimText: '101-Night Trial & Lifetime Warranty wording verified',
          productSpecSource: 'Puffy Policy Spec Sheet v4.2',
          verified: false,
        },
      ],
    };

    setState((prev) => ({
      ...prev,
      hesitations: prev.hesitations.map((h) =>
        h.id === hesitation.id ? { ...h, status: 'Tested in Brief' } : h
      ),
      briefs: [newBrief, ...prev.briefs],
    }));
    setSelectedBriefId(newId);
    setActiveTab('briefs');
  };

  const handleSpawnNextBriefFromLearning = (record: CampaignPerformanceRecord) => {
    const newId = `brief-${Date.now()}`;
    const v2Brief: CreativeBrief = {
      id: newId,
      title: `${record.campaignName} (v2 Iteration)`,
      product: 'Puffy Lux Hybrid',
      channel: record.channel,
      linkedHesitationId: '',
      shopperQuestion: record.shopperQuestion,
      status: 'Drafting',
      aiReviewUrl: '',
      aiSummaryNote: `v2 iteration from ${record.launchDate} test (${record.actualValue}${record.metricUnit} vs ${record.expectedValue}${record.metricUnit} expected).`,
      targetAudience: `Iterated ${record.channel} cohort`,
      primaryTeamHandoff:
        record.channel === 'Google Search' ? 'Content & Paid Team' : 'AI Video Team',
      updatedAt: new Date().toISOString().slice(0, 10),
      messageVariants: [
        {
          id: `var-${Date.now()}`,
          label: 'v2 Hypothesis — Applied Learning',
          hookLine: record.changeNotes,
          hypothesis: `Retains winning element (${record.keepNotes}) while fixing opening drop-off.`,
          aiToolUsed: 'ChatGPT',
          expectedResponse: `Beat v1 (${record.actualValue}${record.metricUnit}) & lower CPA below $${record.cpaUsd}`,
          selected: true,
        },
      ],
      script: {
        hook0to3s: `APPLY CHANGE: ${record.changeNotes}`,
        problem3to12s: `KEEP ELEMENT: ${record.keepNotes}`,
        proof12to24s: 'Reinforce core product mechanism and verified USA-assembled specs.',
        cta24to30s: '101-Night Home Trial + Lifetime Warranty.',
        adHeadline: 'Updated v2 Headline — Test Against Control',
        primaryText: `${record.keepNotes} ${record.changeNotes}`,
      },
      claimChecklist: [
        {
          id: `chk-${Date.now()}-1`,
          claimText: 'All v2 script edits re-verified against product spec & brand guardrails',
          productSpecSource: 'Puffy Brand & Spec Matrix',
          verified: false,
        },
      ],
    };

    setState((prev) => ({
      ...prev,
      briefs: [v2Brief, ...prev.briefs],
    }));
    setSelectedBriefId(newId);
    setActiveTab('briefs');
  };

  const handleResetWorkspace = () => {
    const fresh: StoredState = {
      hesitations: INITIAL_HESITATIONS,
      briefs: INITIAL_BRIEFS,
      performance: INITIAL_PERFORMANCE,
      partners: INITIAL_PARTNERS,
      cadenceTasks: INITIAL_CADENCE,
      milestones: INITIAL_MILESTONES,
    };
    setState(fresh);
    setSelectedBriefId(fresh.briefs[0].id);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-slate-200 z-20">
        <div className="h-16 px-6 flex items-center border-b border-slate-200">
          <span className="text-base font-bold tracking-tight text-slate-900 whitespace-nowrap">
            Puffy Growth
          </span>
        </div>

        <nav aria-label="Workspace navigation" className="flex-1 px-3 py-5 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-blue-50 text-blue-800'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-blue-700' : 'text-slate-400'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200">
          <div className="flex items-center gap-3">
            <img
              src={`${import.meta.env.BASE_URL}src/assets/images/avatar_marketing_lead_1796155828858.jpg`}
              alt="Marketing Manager, AI-First"
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-full object-cover border border-slate-200 shrink-0"
            />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-900 truncate">
                Marketing Manager
              </p>
              <p className="text-xs text-slate-500 truncate">AI-First · Remote Global</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-64 max-w-[80vw] bg-white border-r border-slate-200 flex flex-col z-50">
            <div className="h-16 px-5 flex items-center justify-between border-b border-slate-200">
              <span className="text-base font-bold text-slate-900">Puffy Growth</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 text-slate-500 hover:text-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md whitespace-nowrap ${
                      isActive
                        ? 'bg-blue-50 text-blue-800'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Header Bar (SaaS Breadcrumb + 1 Primary Action) */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-4 sticky top-0 z-10">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-2 text-slate-600 hover:text-slate-900"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm truncate">
              <span className="text-slate-500 whitespace-nowrap">Puffy Growth</span>
              <span className="text-slate-300" aria-hidden="true">
                /
              </span>
              <h1 className="font-semibold text-slate-900 truncate">{activeNav.breadcrumb}</h1>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCreateBlankBrief}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-700 rounded-md hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            New Campaign Brief
          </button>
        </header>

        {/* Active Workspace Viewport */}
        <main className="flex-1 p-4 sm:p-8 max-w-[1280px] w-full mx-auto">
          {activeTab === 'overview' && (
            <OverviewView
              hesitations={state.hesitations}
              briefs={state.briefs}
              performance={state.performance}
              partners={state.partners}
              cadenceTasks={state.cadenceTasks}
              onToggleCadence={(id) =>
                setState((prev) => ({
                  ...prev,
                  cadenceTasks: prev.cadenceTasks.map((t) =>
                    t.id === id ? { ...t, completed: !t.completed } : t
                  ),
                }))
              }
              onSelectBrief={(briefId) => {
                setSelectedBriefId(briefId);
                setActiveTab('briefs');
              }}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'research' && (
            <ResearchView
              hesitations={state.hesitations}
              onAddHesitation={(item) =>
                setState((prev) => ({
                  ...prev,
                  hesitations: [{ ...item, id: `hes-${Date.now()}` }, ...prev.hesitations],
                }))
              }
              onPromoteToBrief={handlePromoteHesitationToBrief}
            />
          )}

          {activeTab === 'briefs' && (
            <BriefStudioView
              briefs={state.briefs}
              selectedBriefId={selectedBriefId}
              onSelectBrief={setSelectedBriefId}
              onUpdateBrief={(updated) =>
                setState((prev) => ({
                  ...prev,
                  briefs: prev.briefs.map((b) => (b.id === updated.id ? updated : b)),
                }))
              }
              onCreateBlankBrief={handleCreateBlankBrief}
            />
          )}

          {activeTab === 'performance' && (
            <PerformanceView
              records={state.performance}
              onUpdateRecord={(updated) =>
                setState((prev) => ({
                  ...prev,
                  performance: prev.performance.map((r) =>
                    r.id === updated.id ? updated : r
                  ),
                }))
              }
              onAddRecord={(rec) =>
                setState((prev) => ({
                  ...prev,
                  performance: [{ ...rec, id: `perf-${Date.now()}` }, ...prev.performance],
                }))
              }
              onSpawnNextBrief={handleSpawnNextBriefFromLearning}
            />
          )}

          {activeTab === 'partnerships' && (
            <PartnershipsView
              partners={state.partners}
              onUpdatePartner={(updated) =>
                setState((prev) => ({
                  ...prev,
                  partners: prev.partners.map((p) => (p.id === updated.id ? updated : p)),
                }))
              }
              onAddPartner={(partner) =>
                setState((prev) => ({
                  ...prev,
                  partners: [{ ...partner, id: `part-${Date.now()}` }, ...prev.partners],
                }))
              }
            />
          )}

          {activeTab === 'career' && (
            <CareerTrackView
              milestones={state.milestones}
              onToggleMilestone={(id) =>
                setState((prev) => ({
                  ...prev,
                  milestones: prev.milestones.map((m) =>
                    m.id === id ? { ...m, completed: !m.completed } : m
                  ),
                }))
              }
              onResetWorkspace={handleResetWorkspace}
            />
          )}
        </main>
      </div>
    </div>
  );
}
