import React from 'react';
import { ArrowUpRight, CheckCircle2, Circle, ExternalLink } from 'lucide-react';
import {
  CadenceTask,
  CampaignPerformanceRecord,
  CreativeBrief,
  GrowthPartner,
  ShopperHesitation,
  WorkspaceTab,
} from '../types/dashboard';

interface OverviewViewProps {
  hesitations: ShopperHesitation[];
  briefs: CreativeBrief[];
  performance: CampaignPerformanceRecord[];
  partners: GrowthPartner[];
  cadenceTasks: CadenceTask[];
  onToggleCadence: (id: string) => void;
  onSelectBrief: (briefId: string) => void;
  onNavigate: (tab: WorkspaceTab) => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  hesitations,
  briefs,
  performance,
  partners,
  cadenceTasks,
  onToggleCadence,
  onSelectBrief,
  onNavigate,
}) => {
  const approvedOrLiveCount = briefs.filter(
    (b) => b.status === 'Approved for Paid' || b.status === 'Live in Market'
  ).length;
  const aiLinkedCount = briefs.filter((b) => b.aiReviewUrl.trim().length > 0).length;

  const topBlocker = [...hesitations].sort((a, b) => b.exitSharePct - a.exitSharePct)[0];

  const winningCampaigns = performance.filter((p) => p.decision === 'Keep & Scale').length;
  const winRatePct =
    performance.length > 0 ? Math.round((winningCampaigns / performance.length) * 100) : 0;

  const partnerRevenue = partners.reduce((sum, p) => sum + p.revenueUsd, 0);
  const partnerSpend = partners.reduce((sum, p) => sum + p.projectCostUsd, 0);
  const partnerBlendedRoas = partnerSpend > 0 ? (partnerRevenue / partnerSpend).toFixed(1) : '0.0';

  const completedCadence = cadenceTasks.filter((t) => t.completed).length;

  return (
    <div className="space-y-8">
      {/* Top 4-Column Stat Strip — single flat surface with hairline dividers */}
      <section aria-label="Key ownership metrics" className="bg-white border border-slate-200 rounded-lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          <div className="p-5">
            <p className="text-xs font-medium text-slate-500">Creative Briefs Ready</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900 tabular-nums">
              {approvedOrLiveCount} / {briefs.length}
            </p>
            <p className="mt-1 text-xs text-slate-500 tabular-nums">
              {aiLinkedCount} with AI review linked
            </p>
          </div>

          <div className="p-5">
            <p className="text-xs font-medium text-slate-500">Top Shopper Blocker</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900 tabular-nums">
              {topBlocker ? `${topBlocker.exitSharePct.toFixed(1)}%` : '0.0%'}
            </p>
            <p className="mt-1 text-xs text-slate-600 truncate" title={topBlocker?.question}>
              {topBlocker ? topBlocker.question : 'No hesitations logged'}
            </p>
          </div>

          <div className="p-5">
            <p className="text-xs font-medium text-slate-500">Creative Keep Rate</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900 tabular-nums">
              {winRatePct}%
            </p>
            <p className="mt-1 text-xs text-slate-500 tabular-nums">
              {winningCampaigns} of {performance.length} tests scaled
            </p>
          </div>

          <div className="p-5">
            <p className="text-xs font-medium text-slate-500">Partner Revenue & ROAS</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900 tabular-nums">
              ${partnerRevenue.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-slate-500 tabular-nums">
              {partnerBlendedRoas}x verified partner ROAS
            </p>
          </div>
        </div>
      </section>

      {/* Primary Ownership Pipeline Table */}
      <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Active Research-to-Paid Campaign Pipeline
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Every creative proposal maps a specific shopper hesitation to an AI-verified script and paid channel outcome.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('briefs')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
          >
            Open Brief Studio
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                <th className="py-2.5 px-6">Campaign Brief</th>
                <th className="py-2.5 px-4">Shopper Question</th>
                <th className="py-2.5 px-4">Channel</th>
                <th className="py-2.5 px-4">Claim Gate</th>
                <th className="py-2.5 px-4">Stage</th>
                <th className="py-2.5 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {briefs.map((brief) => {
                const verifiedClaims = brief.claimChecklist.filter((c) => c.verified).length;
                const totalClaims = brief.claimChecklist.length;
                const allVerified = totalClaims > 0 && verifiedClaims === totalClaims;
                const hasAiLink = brief.aiReviewUrl.trim().length > 0;

                return (
                  <tr key={brief.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-6">
                      <div className="font-medium text-slate-900">{brief.title}</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {brief.product} · {brief.primaryTeamHandoff}
                      </div>
                    </td>
                    <td className="py-3 px-4 max-w-xs">
                      <p className="text-xs text-slate-700 line-clamp-2">{brief.shopperQuestion}</p>
                    </td>
                    <td className="py-3 px-4 text-xs font-medium text-slate-700 whitespace-nowrap">
                      {brief.channel}
                    </td>
                    <td className="py-3 px-4 text-xs tabular-nums whitespace-nowrap">
                      <span
                        className={
                          allVerified && hasAiLink
                            ? 'text-emerald-700 font-medium'
                            : 'text-amber-700 font-medium'
                        }
                      >
                        {verifiedClaims}/{totalClaims} claims ·{' '}
                        {hasAiLink ? 'AI linked' : 'AI link missing'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs whitespace-nowrap">
                      <span
                        className={
                          brief.status === 'Live in Market' || brief.status === 'Approved for Paid'
                            ? 'text-emerald-700 font-medium'
                            : brief.status === 'AI Review Linked'
                            ? 'text-blue-700 font-medium'
                            : 'text-slate-600 font-medium'
                        }
                      >
                        {brief.status}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onSelectBrief(brief.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
                      >
                        Edit Brief
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bottom 2-Column Split: Puffy DNA Cadence & Product Visual Reference */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Owner Cadence Checklist */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-lg flex flex-col">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Owner Cadence & Puffy DNA Execution
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Accountable for results, not activity — daily AI stress-testing and weekly paid-channel reviews.
              </p>
            </div>
            <span className="text-xs font-mono font-medium text-slate-700 tabular-nums whitespace-nowrap shrink-0">
              {completedCadence}/{cadenceTasks.length} completed
            </span>
          </div>

          <ul className="divide-y divide-slate-200 flex-1">
            {cadenceTasks.map((task) => (
              <li key={task.id}>
                <button
                  type="button"
                  onClick={() => onToggleCadence(task.id)}
                  className="w-full px-6 py-3.5 flex items-start gap-3 text-left hover:bg-slate-50/70 transition-colors"
                >
                  {task.completed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-sm font-medium ${
                        task.completed ? 'text-slate-500 line-through' : 'text-slate-900'
                      }`}
                    >
                      {task.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {task.pillar} · {task.cadence}
                    </p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* Right: Primary Problem Anchor & Product Reference */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
          <div className="relative h-56 lg:h-60 bg-slate-100 shrink-0">
            <img
              src={`${import.meta.env.BASE_URL}src/assets/images/puffy_mattress_hero_1796155830006.jpg`}
              alt="Puffy cloud-top hybrid mattress in sunlit minimalist bedroom"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 text-white">
              <p className="text-xs font-medium text-slate-200">
                Primary Ownership Problem · $1B+ D2C Scale
              </p>
              <h3 className="text-base font-semibold mt-0.5 leading-snug">
                Give online shoppers proof to choose Puffy without trying it in a store.
              </h3>
            </div>
          </div>

          <div className="p-6 flex-1 flex flex-col justify-between gap-4">
            <div className="space-y-2 text-xs text-slate-600 leading-relaxed">
              <p>
                <span className="font-semibold text-slate-900">Strategy first:</span> Paid-channel
                teams operate Meta and Google media buying; you own the consumer question, the
                AI-verified creative recommendation, and how performance informs the next brief.
              </p>
              <p>
                <span className="font-semibold text-slate-900">Secondary growth lever:</span> Vet
                publishers and affiliates for verified mattress-buyer intent before recommending an
                exclusive pilot.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => onNavigate('research')}
                className="px-3.5 py-2 text-xs font-medium text-white bg-blue-700 rounded-md hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
              >
                Explore Shopper Blockers
              </button>
              <button
                type="button"
                onClick={() => onNavigate('partnerships')}
                className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                Audit Growth Partners
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
