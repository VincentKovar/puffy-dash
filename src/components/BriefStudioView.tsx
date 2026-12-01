import React, { useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  ExternalLink,
  Plus,
  Search,
} from 'lucide-react';
import { BriefStatus, CreativeBrief, MessageVariant, PaidChannel } from '../types/dashboard';

interface BriefStudioViewProps {
  briefs: CreativeBrief[];
  selectedBriefId: string;
  onSelectBrief: (id: string) => void;
  onUpdateBrief: (updated: CreativeBrief) => void;
  onCreateBlankBrief: () => void;
}

const BRIEF_STATUSES: BriefStatus[] = [
  'Drafting',
  'AI Review Linked',
  'Approved for Paid',
  'Live in Market',
  'Iterated',
];

export const BriefStudioView: React.FC<BriefStudioViewProps> = ({
  briefs,
  selectedBriefId,
  onSelectBrief,
  onUpdateBrief,
  onCreateBlankBrief,
}) => {
  const [search, setSearch] = useState('');
  const [gateWarning, setGateWarning] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [newClaimText, setNewClaimText] = useState('');
  const [newClaimSource, setNewClaimSource] = useState('');
  const [showAddVariant, setShowAddVariant] = useState(false);
  const [varLabel, setVarLabel] = useState('');
  const [varHook, setVarHook] = useState('');
  const [varHypothesis, setVarHypothesis] = useState('');
  const [varTool, setVarTool] = useState<MessageVariant['aiToolUsed']>('Claude');
  const [varExpected, setVarExpected] = useState('');

  const activeBrief = briefs.find((b) => b.id === selectedBriefId) || briefs[0];

  const filteredBriefs = briefs.filter((b) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      b.title.toLowerCase().includes(q) ||
      b.product.toLowerCase().includes(q) ||
      b.channel.toLowerCase().includes(q) ||
      b.shopperQuestion.toLowerCase().includes(q)
    );
  });

  if (!activeBrief) {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-12 text-center space-y-3">
        <p className="text-base font-semibold text-slate-900">No creative briefs yet</p>
        <p className="text-xs text-slate-500">
          Create your first AI-reviewed brief and video script to align creative and paid-channel teams.
        </p>
        <button
          type="button"
          onClick={onCreateBlankBrief}
          className="px-4 py-2 text-xs font-medium text-white bg-blue-700 rounded-md hover:bg-blue-800"
        >
          New Campaign Brief
        </button>
      </div>
    );
  }

  const allClaimsVerified =
    activeBrief.claimChecklist.length > 0 &&
    activeBrief.claimChecklist.every((item) => item.verified);
  const hasAiReviewLink = activeBrief.aiReviewUrl.trim().length > 0;

  const spokenWords = [
    activeBrief.script.problem3to12s,
    activeBrief.script.proof12to24s,
    activeBrief.script.cta24to30s,
  ]
    .join(' ')
    .replace(/\[[^\]]*\]/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const estSeconds = Math.max(4, Math.round(spokenWords / 2.3));

  const handleStatusChange = (nextStatus: BriefStatus) => {
    if (
      (nextStatus === 'Approved for Paid' || nextStatus === 'Live in Market') &&
      (!allClaimsVerified || !hasAiReviewLink)
    ) {
      const reasons: string[] = [];
      if (!allClaimsVerified) reasons.push('verify all product claims against Puffy specs');
      if (!hasAiReviewLink) reasons.push('attach your AI review thread URL');
      setGateWarning(`Cannot mark "${nextStatus}" yet — please ${reasons.join(' and ')}.`);
      return;
    }
    setGateWarning(null);
    onUpdateBrief({
      ...activeBrief,
      status: nextStatus,
      updatedAt: new Date().toISOString().slice(0, 10),
    });
  };

  const handleToggleClaim = (claimId: string) => {
    setGateWarning(null);
    onUpdateBrief({
      ...activeBrief,
      claimChecklist: activeBrief.claimChecklist.map((c) =>
        c.id === claimId ? { ...c, verified: !c.verified } : c
      ),
    });
  };

  const handleAddClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClaimText.trim()) return;
    onUpdateBrief({
      ...activeBrief,
      claimChecklist: [
        ...activeBrief.claimChecklist,
        {
          id: `chk-${Date.now()}`,
          claimText: newClaimText.trim(),
          productSpecSource: newClaimSource.trim() || 'Puffy Product Spec Sheet',
          verified: false,
        },
      ],
    });
    setNewClaimText('');
    setNewClaimSource('');
  };

  const handleSelectVariant = (variantId: string) => {
    onUpdateBrief({
      ...activeBrief,
      messageVariants: activeBrief.messageVariants.map((v) => ({
        ...v,
        selected: v.id === variantId,
      })),
    });
  };

  const handleAddVariant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!varHook.trim()) return;
    const nextVariant: MessageVariant = {
      id: `var-${Date.now()}`,
      label: varLabel.trim() || `Hook ${String.fromCharCode(65 + activeBrief.messageVariants.length)}`,
      hookLine: varHook.trim(),
      hypothesis: varHypothesis.trim() || 'Tests alternative opening frame for scroll stop.',
      aiToolUsed: varTool,
      expectedResponse: varExpected.trim() || 'CTR lift >= 15% vs control',
      selected: false,
    };
    onUpdateBrief({
      ...activeBrief,
      messageVariants: [...activeBrief.messageVariants, nextVariant],
    });
    setVarLabel('');
    setVarHook('');
    setVarHypothesis('');
    setVarExpected('');
    setShowAddVariant(false);
  };

  const handleCopyBrief = () => {
    const summary = [
      `BRIEF: ${activeBrief.title}`,
      `Product: ${activeBrief.product} | Channel: ${activeBrief.channel} | Team: ${activeBrief.primaryTeamHandoff}`,
      `Shopper Question: ${activeBrief.shopperQuestion}`,
      `AI Review URL: ${activeBrief.aiReviewUrl || 'MISSING'}`,
      `0-3s Hook: ${activeBrief.script.hook0to3s}`,
      `3-12s Problem: ${activeBrief.script.problem3to12s}`,
      `12-24s Proof: ${activeBrief.script.proof12to24s}`,
      `24-30s CTA: ${activeBrief.script.cta24to30s}`,
      `Headline: ${activeBrief.script.adHeadline}`,
      `Primary Text: ${activeBrief.script.primaryText}`,
    ].join('\n\n');

    if (navigator.clipboard) {
      navigator.clipboard.writeText(summary).catch(() => {});
    }
    setCopiedId(activeBrief.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* Left Rail: Brief List */}
      <aside className="xl:col-span-4 bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="p-4 border-b border-slate-200 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-slate-900">Creative Briefs & Scripts</h2>
            <button
              type="button"
              onClick={onCreateBlankBrief}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-blue-700 rounded-md hover:bg-blue-800 whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              New Brief
            </button>
          </div>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter briefs by product or channel..."
              className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400"
            />
          </div>
        </div>

        <ul className="divide-y divide-slate-200 max-h-[680px] overflow-y-auto">
          {filteredBriefs.map((brief) => {
            const isSelected = brief.id === activeBrief.id;
            const verifiedCount = brief.claimChecklist.filter((c) => c.verified).length;
            return (
              <li key={brief.id}>
                <button
                  type="button"
                  onClick={() => {
                    setGateWarning(null);
                    onSelectBrief(brief.id);
                  }}
                  className={`w-full px-4 py-3.5 text-left transition-colors ${
                    isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      {brief.channel} · {brief.product}
                    </span>
                    <span
                      className={`font-medium ${
                        brief.status === 'Live in Market' || brief.status === 'Approved for Paid'
                          ? 'text-emerald-700'
                          : brief.status === 'AI Review Linked'
                          ? 'text-blue-700'
                          : 'text-slate-600'
                      }`}
                    >
                      {brief.status}
                    </span>
                  </div>
                  <p
                    className={`mt-1 text-sm font-semibold leading-snug ${
                      isSelected ? 'text-blue-900' : 'text-slate-900'
                    }`}
                  >
                    {brief.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 tabular-nums">
                    Claims {verifiedCount}/{brief.claimChecklist.length} ·{' '}
                    {brief.aiReviewUrl ? 'AI linked' : 'Missing AI link'}
                  </p>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* Right Workbench: Brief Editor, AI Comparison & Claim Verification */}
      <div className="xl:col-span-8 bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
        {/* Header Metadata & Gate Controls */}
        <div className="p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex-1 min-w-[240px]">
              <label className="block text-xs font-medium text-slate-500 mb-1">
                Creative Proposal Title
              </label>
              <input
                type="text"
                value={activeBrief.title}
                onChange={(e) => onUpdateBrief({ ...activeBrief, title: e.target.value })}
                className="w-full text-lg font-semibold text-slate-900 border border-slate-200 rounded-md px-3 py-1.5"
              />
            </div>

            <div className="flex items-center gap-2 shrink-0 pt-5">
              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                {copiedId === activeBrief.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    Copied Brief
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy for Handoff
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Channel</label>
              <select
                value={activeBrief.channel}
                onChange={(e) =>
                  onUpdateBrief({ ...activeBrief, channel: e.target.value as PaidChannel })
                }
                className="w-full px-3 py-1.5 text-xs font-medium border border-slate-200 rounded-md bg-white text-slate-900"
              >
                <option value="Meta">Meta</option>
                <option value="Google Search">Google Search</option>
                <option value="Google Demand Gen">Google Demand Gen</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Executing Team
              </label>
              <select
                value={activeBrief.primaryTeamHandoff}
                onChange={(e) =>
                  onUpdateBrief({
                    ...activeBrief,
                    primaryTeamHandoff: e.target.value as CreativeBrief['primaryTeamHandoff'],
                  })
                }
                className="w-full px-3 py-1.5 text-xs font-medium border border-slate-200 rounded-md bg-white text-slate-900"
              >
                <option value="AI Video Team">AI Video Team</option>
                <option value="Design Team">Design Team</option>
                <option value="Content & Paid Team">Content & Paid Team</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Proposal Status
              </label>
              <select
                value={activeBrief.status}
                onChange={(e) => handleStatusChange(e.target.value as BriefStatus)}
                className="w-full px-3 py-1.5 text-xs font-medium border border-slate-200 rounded-md bg-white text-slate-900"
              >
                {BRIEF_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {gateWarning && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3 bg-amber-50 border border-amber-200 rounded-md text-xs text-amber-900"
            >
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>{gateWarning}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Core Shopper Question Addressed
            </label>
            <input
              type="text"
              value={activeBrief.shopperQuestion}
              onChange={(e) =>
                onUpdateBrief({ ...activeBrief, shopperQuestion: e.target.value })
              }
              className="w-full px-3 py-1.5 text-sm border border-slate-200 rounded-md text-slate-900"
            />
          </div>
        </div>

        {/* 01. AI Message Comparison Matrix */}
        <div className="p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                01. AI Message Comparison
              </h3>
              <p className="text-xs text-slate-500">
                Compare hook hypotheses across ChatGPT, Claude, or n8n before committing to production.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAddVariant((prev) => !prev)}
              className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              {showAddVariant ? 'Cancel Variant' : 'Add Hook Variant'}
            </button>
          </div>

          {showAddVariant && (
            <form
              onSubmit={handleAddVariant}
              className="p-4 bg-slate-50 border border-slate-200 rounded-md space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={varLabel}
                  onChange={(e) => setVarLabel(e.target.value)}
                  placeholder="Label (e.g. Hook D — Edge Sit)"
                  className="px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-md"
                />
                <select
                  value={varTool}
                  onChange={(e) => setVarTool(e.target.value as MessageVariant['aiToolUsed'])}
                  className="px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-md"
                >
                  <option value="Claude">Claude</option>
                  <option value="ChatGPT">ChatGPT</option>
                  <option value="n8n Workflow">n8n Workflow</option>
                </select>
                <input
                  type="text"
                  value={varExpected}
                  onChange={(e) => setVarExpected(e.target.value)}
                  placeholder="Expected response (e.g. CTR >= 2.0%)"
                  className="px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-md"
                />
              </div>
              <input
                type="text"
                required
                value={varHook}
                onChange={(e) => setVarHook(e.target.value)}
                placeholder="Opening hook line..."
                className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-md"
              />
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={varHypothesis}
                  onChange={(e) => setVarHypothesis(e.target.value)}
                  placeholder="Why this hook answers the shopper question..."
                  className="flex-1 px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-md"
                />
                <button
                  type="submit"
                  className="px-3.5 py-1.5 text-xs font-medium text-white bg-blue-700 rounded-md hover:bg-blue-800 whitespace-nowrap"
                >
                  Add Variant
                </button>
              </div>
            </form>
          )}

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-md">
            {activeBrief.messageVariants.map((variant) => (
              <div
                key={variant.id}
                className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  variant.selected ? 'bg-blue-50/50' : 'bg-white'
                }`}
              >
                <div className="space-y-1">
                  <div className="text-xs text-slate-500">
                    {variant.label} · {variant.aiToolUsed} · Expected: {variant.expectedResponse}
                  </div>
                  <p className="text-sm font-semibold text-slate-900">“{variant.hookLine}”</p>
                  <p className="text-xs text-slate-600">{variant.hypothesis}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectVariant(variant.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border whitespace-nowrap shrink-0 transition-colors ${
                    variant.selected
                      ? 'bg-blue-700 text-white border-blue-700'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {variant.selected ? 'Selected Lead Hook' : 'Select Angle'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 02. Editable Video Script & Ad Copy */}
        <div className="p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                02. Actionable Script & Paid Copy
              </h3>
              <p className="text-xs text-slate-500">
                Structured beat-by-beat for AI Video, Design, and Paid-Channel teams.
              </p>
            </div>
            <span className="text-xs font-mono text-slate-600 tabular-nums">
              {spokenWords} spoken words · ~{estSeconds}s read
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                0–3s Visual Hook
              </label>
              <textarea
                rows={3}
                value={activeBrief.script.hook0to3s}
                onChange={(e) =>
                  onUpdateBrief({
                    ...activeBrief,
                    script: { ...activeBrief.script, hook0to3s: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-xs leading-relaxed border border-slate-200 rounded-md text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                3–12s Shopper Problem
              </label>
              <textarea
                rows={3}
                value={activeBrief.script.problem3to12s}
                onChange={(e) =>
                  onUpdateBrief({
                    ...activeBrief,
                    script: { ...activeBrief.script, problem3to12s: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-xs leading-relaxed border border-slate-200 rounded-md text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                12–24s Product Proof Mechanism
              </label>
              <textarea
                rows={3}
                value={activeBrief.script.proof12to24s}
                onChange={(e) =>
                  onUpdateBrief({
                    ...activeBrief,
                    script: { ...activeBrief.script, proof12to24s: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-xs leading-relaxed border border-slate-200 rounded-md text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                24–30s Risk-Reversal CTA
              </label>
              <textarea
                rows={3}
                value={activeBrief.script.cta24to30s}
                onChange={(e) =>
                  onUpdateBrief({
                    ...activeBrief,
                    script: { ...activeBrief.script, cta24to30s: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-xs leading-relaxed border border-slate-200 rounded-md text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Ad Headline ({activeBrief.channel})
              </label>
              <input
                type="text"
                value={activeBrief.script.adHeadline}
                onChange={(e) =>
                  onUpdateBrief({
                    ...activeBrief,
                    script: { ...activeBrief.script, adHeadline: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Primary Ad Copy
              </label>
              <input
                type="text"
                value={activeBrief.script.primaryText}
                onChange={(e) =>
                  onUpdateBrief({
                    ...activeBrief,
                    script: { ...activeBrief.script, primaryText: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md text-slate-900"
              />
            </div>
          </div>
        </div>

        {/* 03. Claim Verification & Mandatory AI Review Link */}
        <div className="p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                03. Claim Verification & AI Review Proposal Link
              </h3>
              <p className="text-xs text-slate-500">
                Never rely on AI to verify its own work. Check each product claim manually and attach your AI review link.
              </p>
            </div>
            <span
              className={`text-xs font-medium ${
                allClaimsVerified && hasAiReviewLink ? 'text-emerald-700' : 'text-amber-700'
              }`}
            >
              {allClaimsVerified && hasAiReviewLink
                ? 'Ready for Paid Handoff'
                : 'Verification Incomplete'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Linked AI Review URL (ChatGPT / Claude / n8n)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="url"
                  value={activeBrief.aiReviewUrl}
                  onChange={(e) => {
                    setGateWarning(null);
                    onUpdateBrief({ ...activeBrief, aiReviewUrl: e.target.value });
                  }}
                  placeholder="https://claude.ai/chat/..."
                  className="flex-1 px-3 py-2 text-xs font-mono border border-slate-200 rounded-md text-slate-900"
                />
                {hasAiReviewLink && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 whitespace-nowrap">
                    <ExternalLink className="w-3.5 h-3.5" />
                    Attached
                  </span>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                AI Multi-Turn Audit Summary
              </label>
              <input
                type="text"
                value={activeBrief.aiSummaryNote}
                onChange={(e) =>
                  onUpdateBrief({ ...activeBrief, aiSummaryNote: e.target.value })
                }
                placeholder="What assumptions did the AI review challenge?"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md text-slate-900"
              />
            </div>
          </div>

          <ul className="divide-y divide-slate-200 border border-slate-200 rounded-md">
            {activeBrief.claimChecklist.map((claim) => (
              <li key={claim.id}>
                <button
                  type="button"
                  onClick={() => handleToggleClaim(claim.id)}
                  className="w-full px-4 py-3 flex items-start gap-3 text-left hover:bg-slate-50 transition-colors"
                >
                  {claim.verified ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  )}
                  <div className="flex-1">
                    <p
                      className={`text-xs font-medium ${
                        claim.verified ? 'text-slate-900' : 'text-slate-800'
                      }`}
                    >
                      {claim.claimText}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Verified against: {claim.productSpecSource}
                    </p>
                  </div>
                </button>
              </li>
            ))}
          </ul>

          <form onSubmit={handleAddClaim} className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={newClaimText}
              onChange={(e) => setNewClaimText(e.target.value)}
              placeholder="Add product or legal claim to verify..."
              className="flex-1 px-3 py-2 text-xs border border-slate-200 rounded-md text-slate-900"
            />
            <input
              type="text"
              value={newClaimSource}
              onChange={(e) => setNewClaimSource(e.target.value)}
              placeholder="Spec source (e.g. Royal Hybrid Spec)"
              className="sm:w-56 px-3 py-2 text-xs border border-slate-200 rounded-md text-slate-900"
            />
            <button
              type="submit"
              className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              Add Claim Check
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
