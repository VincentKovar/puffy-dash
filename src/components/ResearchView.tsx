import React, { useState } from 'react';
import { Plus, Search, ArrowRight, X } from 'lucide-react';
import { FunnelStage, PaidChannel, ShopperHesitation } from '../types/dashboard';

interface ResearchViewProps {
  hesitations: ShopperHesitation[];
  onAddHesitation: (item: Omit<ShopperHesitation, 'id'>) => void;
  onPromoteToBrief: (hesitation: ShopperHesitation) => void;
}

const FUNNEL_FILTERS: Array<'All' | FunnelStage> = [
  'All',
  'Awareness',
  'Consideration',
  'Cart Exit',
];

const CHANNEL_FILTERS: Array<'All' | PaidChannel> = [
  'All',
  'Meta',
  'Google Search',
  'Google Demand Gen',
];

export const ResearchView: React.FC<ResearchViewProps> = ({
  hesitations,
  onAddHesitation,
  onPromoteToBrief,
}) => {
  const [funnelFilter, setFunnelFilter] = useState<'All' | FunnelStage>('All');
  const [channelFilter, setChannelFilter] = useState<'All' | PaidChannel>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const [question, setQuestion] = useState('');
  const [funnelStage, setFunnelStage] = useState<FunnelStage>('Consideration');
  const [primaryChannel, setPrimaryChannel] = useState<PaidChannel>('Meta');
  const [productFocus, setProductFocus] =
    useState<ShopperHesitation['productFocus']>('Puffy Lux Hybrid');
  const [exitSharePct, setExitSharePct] = useState('15.0');
  const [competitorGap, setCompetitorGap] = useState('');
  const [visualProofMechanism, setVisualProofMechanism] = useState('');
  const [sourceEvidence, setSourceEvidence] = useState('');

  const filtered = hesitations.filter((item) => {
    const matchesFunnel = funnelFilter === 'All' || item.funnelStage === funnelFilter;
    const matchesChannel = channelFilter === 'All' || item.primaryChannel === channelFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.competitorGap.toLowerCase().includes(q) ||
      item.visualProofMechanism.toLowerCase().includes(q);
    return matchesFunnel && matchesChannel && matchesQuery;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || !visualProofMechanism.trim()) return;

    onAddHesitation({
      question: question.trim(),
      funnelStage,
      primaryChannel,
      productFocus,
      exitSharePct: Math.max(1, Math.min(100, Number(exitSharePct) || 10)),
      competitorGap:
        competitorGap.trim() || 'Competitor messaging ignores this core online buying friction.',
      visualProofMechanism: visualProofMechanism.trim(),
      sourceEvidence: sourceEvidence.trim() || 'Customer support & post-purchase survey log',
      status: 'Active Priority',
    });

    setQuestion('');
    setCompetitorGap('');
    setVisualProofMechanism('');
    setSourceEvidence('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Toolbar & Filters */}
      <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md">
            {FUNNEL_FILTERS.map((stage) => (
              <button
                key={stage}
                type="button"
                onClick={() => setFunnelFilter(stage)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                  funnelFilter === stage
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {stage}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md">
            {CHANNEL_FILTERS.map((channel) => (
              <button
                key={channel}
                type="button"
                onClick={() => setChannelFilter(channel)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                  channelFilter === channel
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {channel}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search shopper questions..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-700 rounded-md hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
          >
            {showAddForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            {showAddForm ? 'Close Form' : 'Log Research Finding'}
          </button>
        </div>
      </div>

      {/* Add Research Finding Form */}
      {showAddForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-200 rounded-lg p-6 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Add Consumer Research Insight
              </h2>
              <p className="text-xs text-slate-500">
                Capture the shopper hesitation holding back conversion and what an ad must visually prove.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Shopper Question Holding Purchase Back
              </label>
              <input
                type="text"
                required
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="e.g. Will a compressed mattress in a box hold up as long as a traditional bed?"
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Funnel Stage</label>
              <select
                value={funnelStage}
                onChange={(e) => setFunnelStage(e.target.value as FunnelStage)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md text-slate-900 bg-white"
              >
                <option value="Awareness">Awareness</option>
                <option value="Consideration">Consideration</option>
                <option value="Cart Exit">Cart Exit</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Recommended Channel
              </label>
              <select
                value={primaryChannel}
                onChange={(e) => setPrimaryChannel(e.target.value as PaidChannel)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md text-slate-900 bg-white"
              >
                <option value="Meta">Meta</option>
                <option value="Google Search">Google Search</option>
                <option value="Google Demand Gen">Google Demand Gen</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Product Focus</label>
              <select
                value={productFocus}
                onChange={(e) =>
                  setProductFocus(e.target.value as ShopperHesitation['productFocus'])
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md text-slate-900 bg-white"
              >
                <option value="Puffy Cloud">Puffy Cloud</option>
                <option value="Puffy Lux Hybrid">Puffy Lux Hybrid</option>
                <option value="Puffy Royal Hybrid">Puffy Royal Hybrid</option>
                <option value="Puffy Monarch">Puffy Monarch</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Estimated Friction Share (%)
              </label>
              <input
                type="number"
                step="0.1"
                min="1"
                max="100"
                value={exitSharePct}
                onChange={(e) => setExitSharePct(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md text-slate-900 tabular-nums"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                What the Ad Must Show (Visual Proof)
              </label>
              <textarea
                rows={2}
                required
                value={visualProofMechanism}
                onChange={(e) => setVisualProofMechanism(e.target.value)}
                placeholder="Describe the concrete 0–3s visual demonstration or proof..."
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Competitor Messaging Gap & Evidence Source
              </label>
              <textarea
                rows={2}
                value={competitorGap}
                onChange={(e) => setCompetitorGap(e.target.value)}
                placeholder="Where competitors fall short and which survey/SERP evidence supports this..."
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md text-slate-900"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-medium text-white bg-blue-700 rounded-md hover:bg-blue-800"
            >
              Save Finding
            </button>
          </div>
        </form>
      )}

      {/* Shopper Hesitation Matrix List */}
      <section className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
        <div className="px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Online Mattress Buyer Hesitation Ledger
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Promote high-impact shopper questions directly into AI-reviewed creative briefs.
            </p>
          </div>
          <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap">
            {filtered.length} insights shown
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <p className="text-sm font-medium text-slate-900">
              No shopper hesitations match the current filter.
            </p>
            <p className="text-xs text-slate-500">
              Clear your search or log a new consumer research finding to build the next brief.
            </p>
            <button
              type="button"
              onClick={() => {
                setFunnelFilter('All');
                setChannelFilter('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              className="p-6 hover:bg-slate-50/60 transition-colors grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
            >
              <div className="lg:col-span-5 space-y-2">
                <p className="text-xs text-slate-500">
                  {item.funnelStage} · {item.primaryChannel} · {item.productFocus}
                </p>
                <h3 className="text-base font-semibold text-slate-900 leading-snug">
                  “{item.question}”
                </h3>
                <p className="text-xs text-slate-500">Evidence: {item.sourceEvidence}</p>
              </div>

              <div className="lg:col-span-5 space-y-2 text-xs">
                <div>
                  <span className="font-semibold text-slate-900">Ad Visual Proof: </span>
                  <span className="text-slate-700">{item.visualProofMechanism}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-900">Competitor Gap: </span>
                  <span className="text-slate-600">{item.competitorGap}</span>
                </div>
              </div>

              <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-end justify-between gap-3">
                <div className="lg:text-right">
                  <div className="text-lg font-semibold text-slate-900 tabular-nums">
                    {item.exitSharePct.toFixed(1)}%
                  </div>
                  <div className="text-xs text-slate-500">{item.status}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onPromoteToBrief(item)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-md hover:bg-blue-100 transition-colors whitespace-nowrap shrink-0"
                >
                  Create Brief
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
};
