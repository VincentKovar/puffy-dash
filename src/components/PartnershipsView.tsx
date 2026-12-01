import React, { useState } from 'react';
import { CheckCircle2, Circle, Plus, X } from 'lucide-react';
import { GrowthPartner, PartnerStage } from '../types/dashboard';

interface PartnershipsViewProps {
  partners: GrowthPartner[];
  onUpdatePartner: (partner: GrowthPartner) => void;
  onAddPartner: (partner: Omit<GrowthPartner, 'id'>) => void;
}

const STAGE_FILTERS: Array<'All' | PartnerStage> = [
  'All',
  'Under Research',
  'Active Project',
  'Recommend Renewal',
  'Declined (Low Intent)',
];

const PUFFY_AOV_USD = 1450;

export const PartnershipsView: React.FC<PartnershipsViewProps> = ({
  partners,
  onUpdatePartner,
  onAddPartner,
}) => {
  const [stageFilter, setStageFilter] = useState<'All' | PartnerStage>('All');
  const [selectedId, setSelectedId] = useState<string>(partners[0]?.id || '');
  const [showNewForm, setShowNewForm] = useState(false);

  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] =
    useState<GrowthPartner['category']>('Sleep Editorial');
  const [newReach, setNewReach] = useState('250000');
  const [newIntentPct, setNewIntentPct] = useState('42');
  const [newCvrPct, setNewCvrPct] = useState('1.8');
  const [newCost, setNewCost] = useState('11000');
  const [newDeal, setNewDeal] = useState('');
  const [newAiSummary, setNewAiSummary] = useState('');

  const filtered = partners.filter(
    (p) => stageFilter === 'All' || p.stage === stageFilter
  );

  const activePartner =
    filtered.find((p) => p.id === selectedId) || filtered[0] || partners[0] || null;

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const reachNum = Math.max(1000, Number(newReach) || 100000);
    const intentNum = Math.max(1, Math.min(100, Number(newIntentPct) || 20));
    const cvrNum = Math.max(0.05, Math.min(20, Number(newCvrPct) || 1.2));
    const costNum = Math.max(500, Number(newCost) || 10000);

    onAddPartner({
      name: newName.trim(),
      category: newCategory,
      stage: 'Under Research',
      monthlyReach: reachNum,
      verifiedMattressIntentPct: intentNum,
      conversionRatePct: cvrNum,
      dealStructure: newDeal.trim() || 'Proposed Pilot Sponsorship + Affiliate CPA',
      projectCostUsd: costNum,
      attributedOrders: 0,
      revenueUsd: 0,
      aiDiscoverySummary:
        newAiSummary.trim() ||
        'Initial AI publisher discovery logged; pending manual SERP & audience intent audit.',
      manualVerificationChecks: {
        serpIntentVerified: false,
        audienceOverlapAudited: false,
        refundRateChecked: false,
      },
      recommendation:
        intentNum >= 30
          ? 'Strong mattress-intent signal — complete manual verification before pilot.'
          : 'Caution: low mattress-intent overlap despite total traffic.',
    });

    setNewName('');
    setNewDeal('');
    setNewAiSummary('');
    setShowNewForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Filter & Action Toolbar */}
      <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-md">
          {STAGE_FILTERS.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStageFilter(st)}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                stageFilter === st
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowNewForm((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-700 rounded-md hover:bg-blue-800 whitespace-nowrap shrink-0"
        >
          {showNewForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          {showNewForm ? 'Close Form' : 'Evaluate New Partner'}
        </button>
      </div>

      {/* New Partner Form */}
      {showNewForm && (
        <form
          onSubmit={handleAddSubmit}
          className="bg-white border border-slate-200 rounded-lg p-6 space-y-4"
        >
          <h2 className="text-sm font-semibold text-slate-900 border-b border-slate-200 pb-3">
            Add Affiliate or Publisher Opportunity
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Publisher / Partner Name
              </label>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. BetterSleep Journal"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Category</label>
              <select
                value={newCategory}
                onChange={(e) =>
                  setNewCategory(e.target.value as GrowthPartner['category'])
                }
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md bg-white"
              >
                <option value="Sleep Editorial">Sleep Editorial</option>
                <option value="Health & Orthopedic">Health & Orthopedic</option>
                <option value="Home & Lifestyle">Home & Lifestyle</option>
                <option value="YouTube Creator">YouTube Creator</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Monthly Audience Reach
              </label>
              <input
                type="number"
                value={newReach}
                onChange={(e) => setNewReach(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Verified Mattress-Intent (%)
              </label>
              <input
                type="number"
                min="1"
                max="100"
                value={newIntentPct}
                onChange={(e) => setNewIntentPct(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Proposed Pilot Cost (USD)
              </label>
              <input
                type="number"
                value={newCost}
                onChange={(e) => setNewCost(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md tabular-nums"
              />
            </div>
            <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                value={newDeal}
                onChange={(e) => setNewDeal(e.target.value)}
                placeholder="Deal structure (e.g. Exclusive landing hub + 10% rev share)"
                className="px-3 py-2 text-xs border border-slate-200 rounded-md"
              />
              <input
                type="text"
                value={newAiSummary}
                onChange={(e) => setNewAiSummary(e.target.value)}
                placeholder="AI research evidence summary..."
                className="px-3 py-2 text-xs border border-slate-200 rounded-md"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowNewForm(false)}
              className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-medium text-white bg-blue-700 rounded-md hover:bg-blue-800"
            >
              Save Partner
            </button>
          </div>
        </form>
      )}

      {/* Split Layout: Partner Ledger + Intent & ROI Verification Workbench */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <section className="xl:col-span-7 bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200">
            <h2 className="text-base font-semibold text-slate-900">
              Strategic Growth Partner Audit
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              High total audience reach does not equal mattress-buying intent. Audit verified intent before recommending spend.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                  <th className="py-2.5 px-6">Partner & Category</th>
                  <th className="py-2.5 px-4 text-right">Total Reach</th>
                  <th className="py-2.5 px-4 text-right">Mattress Intent</th>
                  <th className="py-2.5 px-4 text-right">Actual ROAS</th>
                  <th className="py-2.5 px-6">Decision Stage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {filtered.map((partner) => {
                  const isSelected = activePartner?.id === partner.id;
                  const actualRoas =
                    partner.projectCostUsd > 0 && partner.revenueUsd > 0
                      ? (partner.revenueUsd / partner.projectCostUsd).toFixed(1)
                      : '—';

                  return (
                    <tr
                      key={partner.id}
                      onClick={() => setSelectedId(partner.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="py-3 px-6">
                        <div className="font-semibold text-slate-900">{partner.name}</div>
                        <div className="text-slate-500 mt-0.5">{partner.category}</div>
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-slate-700 tabular-nums">
                        {(partner.monthlyReach / 1000).toFixed(0)}k
                      </td>
                      <td
                        className={`py-3 px-4 text-right font-mono font-semibold tabular-nums ${
                          partner.verifiedMattressIntentPct >= 35
                            ? 'text-emerald-700'
                            : partner.verifiedMattressIntentPct >= 15
                            ? 'text-amber-700'
                            : 'text-rose-700'
                        }`}
                      >
                        {partner.verifiedMattressIntentPct}%
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-slate-900 tabular-nums">
                        {actualRoas === '—' ? 'Pilot' : `${actualRoas}x`}
                      </td>
                      <td className="py-3 px-6 whitespace-nowrap">
                        <span
                          className={`font-medium ${
                            partner.stage === 'Recommend Renewal'
                              ? 'text-emerald-700'
                              : partner.stage === 'Active Project'
                              ? 'text-blue-700'
                              : partner.stage === 'Declined (Low Intent)'
                              ? 'text-rose-700'
                              : 'text-slate-600'
                          }`}
                        >
                          {partner.stage}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Right: Interactive Intent Model & Manual Evidence Verification */}
        <section className="xl:col-span-5 bg-white border border-slate-200 rounded-lg p-6 space-y-5">
          {activePartner ? (
            (() => {
              const trueMattressVisitors = Math.round(
                activePartner.monthlyReach * (activePartner.verifiedMattressIntentPct / 100)
              );
              const projectedOrders = Math.round(
                trueMattressVisitors * (activePartner.conversionRatePct / 100) * 0.035
              );
              const projectedRevenue = projectedOrders * PUFFY_AOV_USD;
              const projectedRoas =
                activePartner.projectCostUsd > 0
                  ? projectedRevenue / activePartner.projectCostUsd
                  : 0;
              const allManualChecks =
                activePartner.manualVerificationChecks.serpIntentVerified &&
                activePartner.manualVerificationChecks.audienceOverlapAudited &&
                activePartner.manualVerificationChecks.refundRateChecked;

              const isAudienceMismatch =
                activePartner.verifiedMattressIntentPct < 15 || projectedRoas < 2.2;

              return (
                <>
                  <div className="border-b border-slate-200 pb-4">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span>{activePartner.category}</span>
                      <span>{activePartner.dealStructure}</span>
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 mt-1">
                      {activePartner.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {activePartner.aiDiscoverySummary}
                    </p>
                  </div>

                  {/* Interactive Intent & Cost Sliders */}
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium text-slate-700">
                          Verified Mattress-Buyer Intent
                        </span>
                        <span className="font-mono font-semibold text-slate-900 tabular-nums">
                          {activePartner.verifiedMattressIntentPct}% ({trueMattressVisitors.toLocaleString()} buyers/mo)
                        </span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={85}
                        value={activePartner.verifiedMattressIntentPct}
                        onChange={(e) =>
                          onUpdatePartner({
                            ...activePartner,
                            verifiedMattressIntentPct: Number(e.target.value),
                          })
                        }
                        className="w-full accent-blue-700"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">
                          Project Cost (USD)
                        </label>
                        <input
                          type="number"
                          value={activePartner.projectCostUsd}
                          onChange={(e) =>
                            onUpdatePartner({
                              ...activePartner,
                              projectCostUsd: Math.max(0, Number(e.target.value) || 0),
                            })
                          }
                          className="w-full px-3 py-1.5 text-xs font-mono border border-slate-200 rounded-md tabular-nums"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">
                          Decision Stage
                        </label>
                        <select
                          value={activePartner.stage}
                          onChange={(e) =>
                            onUpdatePartner({
                              ...activePartner,
                              stage: e.target.value as PartnerStage,
                            })
                          }
                          className="w-full px-3 py-1.5 text-xs font-medium border border-slate-200 rounded-md bg-white"
                        >
                          <option value="Under Research">Under Research</option>
                          <option value="Active Project">Active Project</option>
                          <option value="Recommend Renewal">Recommend Renewal</option>
                          <option value="Declined (Low Intent)">Declined (Low Intent)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Modeled Outcome Box */}
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-md grid grid-cols-3 gap-3">
                    <div>
                      <p className="text-xs text-slate-500">Est. Orders</p>
                      <p className="text-sm font-semibold text-slate-900 tabular-nums mt-0.5">
                        {projectedOrders}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Projected ROAS</p>
                      <p
                        className={`text-sm font-semibold tabular-nums mt-0.5 ${
                          isAudienceMismatch ? 'text-rose-700' : 'text-emerald-700'
                        }`}
                      >
                        {projectedRoas.toFixed(1)}x
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Signal Verdict</p>
                      <p
                        className={`text-xs font-semibold mt-1 ${
                          isAudienceMismatch ? 'text-rose-700' : 'text-emerald-700'
                        }`}
                      >
                        {isAudienceMismatch ? 'Pass / Mismatch' : 'Qualified Intent'}
                      </p>
                    </div>
                  </div>

                  {/* Manual Evidence Verification Checklist */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-900">
                        Manual Evidence Verification
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          allManualChecks ? 'text-emerald-700' : 'text-amber-700'
                        }`}
                      >
                        {allManualChecks ? 'Evidence Complete' : 'Audit Pending'}
                      </span>
                    </div>

                    <ul className="divide-y divide-slate-200 border border-slate-200 rounded-md">
                      {[
                        {
                          key: 'serpIntentVerified' as const,
                          label: 'Verified organic rankings for active mattress-buying queries',
                        },
                        {
                          key: 'audienceOverlapAudited' as const,
                          label: 'Confirmed readership matches mattress shoppers (not general decor)',
                        },
                        {
                          key: 'refundRateChecked' as const,
                          label: 'Audited 60-day refund & coupon leakage impact on net ROAS',
                        },
                      ].map((chk) => {
                        const checked = activePartner.manualVerificationChecks[chk.key];
                        return (
                          <li key={chk.key}>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdatePartner({
                                  ...activePartner,
                                  manualVerificationChecks: {
                                    ...activePartner.manualVerificationChecks,
                                    [chk.key]: !checked,
                                  },
                                })
                              }
                              className="w-full px-3.5 py-2.5 flex items-start gap-2.5 text-left hover:bg-slate-50"
                            >
                              {checked ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
                              ) : (
                                <Circle className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                              )}
                              <span className="text-xs text-slate-700">{chk.label}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Leadership Recommendation Note
                    </label>
                    <textarea
                      rows={2}
                      value={activePartner.recommendation}
                      onChange={(e) =>
                        onUpdatePartner({ ...activePartner, recommendation: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs leading-relaxed border border-slate-200 rounded-md text-slate-900"
                    />
                  </div>
                </>
              );
            })()
          ) : (
            <p className="text-xs text-slate-500">Select a partner to inspect evidence.</p>
          )}
        </section>
      </div>
    </div>
  );
};
