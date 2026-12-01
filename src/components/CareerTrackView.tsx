import React, { useState } from 'react';
import { CheckCircle2, Circle, RotateCcw } from 'lucide-react';
import { CareerMilestone } from '../types/dashboard';

interface CareerTrackViewProps {
  milestones: CareerMilestone[];
  onToggleMilestone: (id: string) => void;
  onResetWorkspace: () => void;
}

export const CareerTrackView: React.FC<CareerTrackViewProps> = ({
  milestones,
  onToggleMilestone,
  onResetWorkspace,
}) => {
  const [annualBaseUsd, setAnnualBaseUsd] = useState(130000);
  const [bonusAttainmentPct, setBonusAttainmentPct] = useState(100);

  const maxAnnualBonusUsd = Math.round(annualBaseUsd * 0.1);
  const projectedAnnualBonusUsd = Math.round(maxAnnualBonusUsd * (bonusAttainmentPct / 100));
  const projectedMonthlyBonusUsd = Math.round(projectedAnnualBonusUsd / 12);
  const totalPackageUsd = annualBaseUsd + projectedAnnualBonusUsd;

  const completedMilestones = milestones.filter((m) => m.completed).length;

  return (
    <div className="space-y-6">
      {/* Compensation & Performance Bonus Simulator */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Total Compensation & Monthly Bonus Model
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Package up to $143,000 USD annually (Base salary + up to 10% monthly performance bonus · Remote Global).
            </p>
          </div>
          <button
            type="button"
            onClick={onResetWorkspace}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Demo Data
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium text-slate-700">Annual Base Salary</span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  ${annualBaseUsd.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min={100000}
                max={130000}
                step={1000}
                value={annualBaseUsd}
                onChange={(e) => setAnnualBaseUsd(Number(e.target.value))}
                className="w-full accent-blue-700"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium text-slate-700">
                  Monthly Performance Target Attainment
                </span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {bonusAttainmentPct}% (up to 10% of base)
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={bonusAttainmentPct}
                onChange={(e) => setBonusAttainmentPct(Number(e.target.value))}
                className="w-full accent-blue-700"
              />
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 border border-slate-200 rounded-md bg-slate-50">
            <div className="p-4">
              <p className="text-xs text-slate-500">Monthly Bonus</p>
              <p className="mt-1 text-xl font-semibold text-slate-900 tabular-nums">
                ${projectedMonthlyBonusUsd.toLocaleString()}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                / month at {bonusAttainmentPct}%
              </p>
            </div>
            <div className="p-4">
              <p className="text-xs text-slate-500">Annualized Bonus</p>
              <p className="mt-1 text-xl font-semibold text-slate-900 tabular-nums">
                ${projectedAnnualBonusUsd.toLocaleString()}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                Max ${maxAnnualBonusUsd.toLocaleString()}
              </p>
            </div>
            <div className="p-4">
              <p className="text-xs text-slate-500">Total Package</p>
              <p className="mt-1 text-xl font-semibold text-blue-700 tabular-nums">
                ${totalPackageUsd.toLocaleString()}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">USD / year + benefits</p>
            </div>
          </div>
        </div>
      </section>

      {/* 1–2 Year Career Progression Track */}
      <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              1–2 Year High-Performer Career Path
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Marketing Manager, AI-First → Senior Marketing Manager → Marketing Director / Head of Marketing
            </p>
          </div>
          <span className="text-xs font-mono font-medium text-slate-700 tabular-nums whitespace-nowrap">
            {completedMilestones}/{milestones.length} milestones verified
          </span>
        </div>

        <ul className="divide-y divide-slate-200">
          {milestones.map((mile) => (
            <li key={mile.id}>
              <button
                type="button"
                onClick={() => onToggleMilestone(mile.id)}
                className="w-full px-6 py-4 flex items-start gap-3.5 text-left hover:bg-slate-50 transition-colors"
              >
                {mile.completed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 mt-1 shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-400 mt-1 shrink-0" />
                )}
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-blue-700">{mile.tier}</span>
                    <span className="text-xs text-slate-500 tabular-nums">
                      {mile.currentProgress}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900">{mile.title}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{mile.proofRequired}</p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
