import React, { useState } from 'react';
import { ArrowRight, Plus, X } from 'lucide-react';
import { CampaignPerformanceRecord, LearningDecision, PaidChannel } from '../types/dashboard';

interface PerformanceViewProps {
  records: CampaignPerformanceRecord[];
  onUpdateRecord: (record: CampaignPerformanceRecord) => void;
  onAddRecord: (record: Omit<CampaignPerformanceRecord, 'id'>) => void;
  onSpawnNextBrief: (record: CampaignPerformanceRecord) => void;
}

const CHANNEL_OPTIONS: Array<'All' | PaidChannel> = [
  'All',
  'Meta',
  'Google Search',
  'Google Demand Gen',
];

const DECISION_OPTIONS: Array<'All' | LearningDecision> = [
  'All',
  'Keep & Scale',
  'Change First 3s',
  'Retire Angle',
];

export const PerformanceView: React.FC<PerformanceViewProps> = ({
  records,
  onUpdateRecord,
  onAddRecord,
  onSpawnNextBrief,
}) => {
  const [channelFilter, setChannelFilter] = useState<'All' | PaidChannel>('All');
  const [decisionFilter, setDecisionFilter] = useState<'All' | LearningDecision>('All');
  const [selectedId, setSelectedId] = useState<string>(records[0]?.id || '');
  const [showLogForm, setShowLogForm] = useState(false);

  const [newName, setNewName] = useState('');
  const [newChannel, setNewChannel] = useState<PaidChannel>('Meta');
  const [newQuestion, setNewQuestion] = useState('');
  const [newExpected, setNewExpected] = useState('35');
  const [newActual, setNewActual] = useState('38');
  const [newSpend, setNewSpend] = useState('15000');
  const [newRoas, setNewRoas] = useState('3.8');
  const [newKeep, setNewKeep] = useState('');
  const [newChange, setNewChange] = useState('');

  const filtered = records.filter((r) => {
    const chOk = channelFilter === 'All' || r.channel === channelFilter;
    const decOk = decisionFilter === 'All' || r.decision === decisionFilter;
    return chOk && decOk;
  });

  const activeRecord =
    filtered.find((r) => r.id === selectedId) || filtered[0] || records[0] || null;

  const totalSpend = filtered.reduce((sum, r) => sum + r.spendUsd, 0);
  const avgRoas =
    filtered.length > 0
      ? (filtered.reduce((sum, r) => sum + r.roas, 0) / filtered.length).toFixed(1)
      : '0.0';
  const avgCpa =
    filtered.length > 0
      ? Math.round(filtered.reduce((sum, r) => sum + r.cpaUsd, 0) / filtered.length)
      : 0;

  const handleLogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onAddRecord({
      briefId: 'brief-101',
      campaignName: newName.trim(),
      channel: newChannel,
      shopperQuestion: newQuestion.trim() || 'Does Puffy deliver cooler sleep than dense foam?',
      launchDate: new Date().toISOString().slice(0, 10),
      spendUsd: Number(newSpend) || 12000,
      expectedMetricLabel: newChannel === 'Meta' ? 'Thumbstop Rate' : 'Click-Through Rate',
      expectedValue: Number(newExpected) || 30,
      actualValue: Number(newActual) || 32,
      metricUnit: '%',
      ctrPct: newChannel === 'Meta' ? 1.85 : 5.4,
      cpaUsd: 215,
      roas: Number(newRoas) || 3.5,
      decision:
        Number(newActual) >= Number(newExpected) ? 'Keep & Scale' : 'Change First 3s',
      keepNotes: newKeep.trim() || 'Core product proof segment retained viewer attention.',
      changeNotes: newChange.trim() || 'Test tighter opening caption for mobile feed.',
    });
    setNewName('');
    setNewQuestion('');
    setNewKeep('');
    setNewChange('');
    setShowLogForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Filter & Action Toolbar */}
      <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md">
            {CHANNEL_OPTIONS.map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => setChannelFilter(ch)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                  channelFilter === ch
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {ch}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md">
            {DECISION_OPTIONS.map((dec) => (
              <button
                key={dec}
                type="button"
                onClick={() => setDecisionFilter(dec)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                  decisionFilter === dec
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {dec}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowLogForm((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-700 rounded-md hover:bg-blue-800 whitespace-nowrap shrink-0"
        >
          {showLogForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          {showLogForm ? 'Close Logger' : 'Log Paid Test Result'}
        </button>
      </div>

      {/* Add Paid Test Result Form */}
      {showLogForm && (
        <form
          onSubmit={handleLogSubmit}
          className="bg-white border border-slate-200 rounded-lg p-6 space-y-4"
        >
          <h2 className="text-sm font-semibold text-slate-900 border-b border-slate-200 pb-3">
            Log Expected vs. Actual Paid-Channel Result
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Creative / Campaign Name
              </label>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Royal Hybrid — Side Sleeper Shoulder Relief v2"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Channel</label>
              <select
                value={newChannel}
                onChange={(e) => setNewChannel(e.target.value as PaidChannel)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md bg-white"
              >
                <option value="Meta">Meta</option>
                <option value="Google Search">Google Search</option>
                <option value="Google Demand Gen">Google Demand Gen</option>
              </select>
            </div>
            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Shopper Question Tested
              </label>
              <input
                type="text"
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                placeholder="Which online buyer hesitation did this ad answer?"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Expected Target (%)
              </label>
              <input
                type="number"
                step="0.1"
                value={newExpected}
                onChange={(e) => setNewExpected(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Actual Measured (%)
              </label>
              <input
                type="number"
                step="0.1"
                value={newActual}
                onChange={(e) => setNewActual(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Spend (USD) & ROAS
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  value={newSpend}
                  onChange={(e) => setNewSpend(e.target.value)}
                  placeholder="Spend"
                  className="px-3 py-2 text-xs border border-slate-200 rounded-md tabular-nums"
                />
                <input
                  type="number"
                  step="0.1"
                  value={newRoas}
                  onChange={(e) => setNewRoas(e.target.value)}
                  placeholder="ROAS"
                  className="px-3 py-2 text-xs border border-slate-200 rounded-md tabular-nums"
                />
              </div>
            </div>
            <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                value={newKeep}
                onChange={(e) => setNewKeep(e.target.value)}
                placeholder="What worked — keep in next brief..."
                className="px-3 py-2 text-xs border border-slate-200 rounded-md"
              />
              <input
                type="text"
                value={newChange}
                onChange={(e) => setNewChange(e.target.value)}
                placeholder="What underperformed — change in next brief..."
                className="px-3 py-2 text-xs border border-slate-200 rounded-md"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowLogForm(false)}
              className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-medium text-white bg-blue-700 rounded-md hover:bg-blue-800"
            >
              Save Result
            </button>
          </div>
        </form>
      )}

      {/* Channel Summary Strip */}
      <section className="bg-white border border-slate-200 rounded-lg grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Tracked Media Spend</p>
          <p className="mt-1.5 text-2xl font-semibold text-slate-900 tabular-nums">
            ${totalSpend.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-slate-500">Executed by paid-channel buyers</p>
        </div>
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Average CPA</p>
          <p className="mt-1.5 text-2xl font-semibold text-slate-900 tabular-nums">${avgCpa}</p>
          <p className="mt-1 text-xs text-slate-500">Across filtered creative tests</p>
        </div>
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Mean Creative ROAS</p>
          <p className="mt-1.5 text-2xl font-semibold text-slate-900 tabular-nums">{avgRoas}x</p>
          <p className="mt-1 text-xs text-slate-500">Directly attributed test cohorts</p>
        </div>
      </section>

      {/* Main Split: Expected vs Actual Table + Selected Learning Editor */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Table + Visual Delta Bars */}
        <section className="xl:col-span-7 bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200">
            <h2 className="text-base font-semibold text-slate-900">
              Expected vs. Actual Audience Response
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Select a campaign to inspect learnings and decide what to keep or change in the next brief.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                  <th className="py-2.5 px-6">Campaign & Channel</th>
                  <th className="py-2.5 px-4 text-right">Expected</th>
                  <th className="py-2.5 px-4 text-right">Actual</th>
                  <th className="py-2.5 px-4 text-right">ROAS</th>
                  <th className="py-2.5 px-6">Decision</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                {filtered.map((item) => {
                  const isSelected = activeRecord?.id === item.id;
                  const beatTarget = item.actualValue >= item.expectedValue;

                  return (
                    <tr
                      key={item.id}
                      onClick={() => setSelectedId(item.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="py-3 px-6">
                        <div className="font-semibold text-slate-900">{item.campaignName}</div>
                        <div className="text-slate-500 mt-0.5">
                          {item.channel} · ${item.spendUsd.toLocaleString()} spend
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-slate-600 tabular-nums">
                        {item.expectedValue}
                        {item.metricUnit}
                      </td>
                      <td
                        className={`py-3 px-4 text-right font-mono font-semibold tabular-nums ${
                          beatTarget ? 'text-emerald-700' : 'text-amber-700'
                        }`}
                      >
                        {item.actualValue}
                        {item.metricUnit}
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-slate-900 tabular-nums">
                        {item.roas.toFixed(1)}x
                      </td>
                      <td className="py-3 px-6 whitespace-nowrap">
                        <span
                          className={`font-medium ${
                            item.decision === 'Keep & Scale'
                              ? 'text-emerald-700'
                              : item.decision === 'Change First 3s'
                              ? 'text-amber-700'
                              : 'text-rose-700'
                          }`}
                        >
                          {item.decision}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Right: Learning Synthesis & Next Brief Handoff */}
        <section className="xl:col-span-5 bg-white border border-slate-200 rounded-lg p-6 space-y-5">
          {activeRecord ? (
            <>
              <div className="border-b border-slate-200 pb-4">
                <p className="text-xs text-slate-500">
                  {activeRecord.channel} · Launched {activeRecord.launchDate}
                </p>
                <h3 className="text-base font-semibold text-slate-900 mt-1">
                  {activeRecord.campaignName}
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  Question tested: “{activeRecord.shopperQuestion}”
                </p>
              </div>

              {/* Expected vs Actual Visual Meter */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-slate-700">
                    {activeRecord.expectedMetricLabel}
                  </span>
                  <span className="font-mono text-slate-900 tabular-nums">
                    Actual {activeRecord.actualValue}
                    {activeRecord.metricUnit} vs. Expected {activeRecord.expectedValue}
                    {activeRecord.metricUnit}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-400 rounded-full"
                      style={{
                        width: `${Math.min(
                          100,
                          (activeRecord.expectedValue /
                            Math.max(activeRecord.expectedValue, activeRecord.actualValue, 1)) *
                            100
                        )}%`,
                      }}
                    />
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        activeRecord.actualValue >= activeRecord.expectedValue
                          ? 'bg-emerald-600'
                          : 'bg-amber-600'
                      }`}
                      style={{
                        width: `${Math.min(
                          100,
                          (activeRecord.actualValue /
                            Math.max(activeRecord.expectedValue, activeRecord.actualValue, 1)) *
                            100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Owner Decision
                  </label>
                  <select
                    value={activeRecord.decision}
                    onChange={(e) =>
                      onUpdateRecord({
                        ...activeRecord,
                        decision: e.target.value as LearningDecision,
                      })
                    }
                    className="w-full px-3 py-2 text-xs font-medium border border-slate-200 rounded-md bg-white text-slate-900"
                  >
                    <option value="Keep & Scale">Keep & Scale</option>
                    <option value="Change First 3s">Change First 3s</option>
                    <option value="Retire Angle">Retire Angle</option>
                    <option value="Pending Read">Pending Read</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    What to Keep in Next Brief
                  </label>
                  <textarea
                    rows={2}
                    value={activeRecord.keepNotes}
                    onChange={(e) =>
                      onUpdateRecord({ ...activeRecord, keepNotes: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs leading-relaxed border border-slate-200 rounded-md text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    What to Change in Next Brief
                  </label>
                  <textarea
                    rows={2}
                    value={activeRecord.changeNotes}
                    onChange={(e) =>
                      onUpdateRecord({ ...activeRecord, changeNotes: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs leading-relaxed border border-slate-200 rounded-md text-slate-900"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500 tabular-nums">
                  CPA ${activeRecord.cpaUsd} · CTR {activeRecord.ctrPct}%
                </span>
                <button
                  type="button"
                  onClick={() => onSpawnNextBrief(activeRecord)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-blue-700 rounded-md hover:bg-blue-800 whitespace-nowrap shrink-0"
                >
                  Apply to v2 Brief
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          ) : (
            <p className="text-xs text-slate-500">Select a campaign to review its performance.</p>
          )}
        </section>
      </div>
    </div>
  );
};
