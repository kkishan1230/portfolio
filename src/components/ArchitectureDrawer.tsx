import { useState } from 'react';
import {
  ArrowDown,
  ChevronDown,
  Database,
  Globe,
  Info,
  ShieldCheck,
  Webhook,
} from 'lucide-react';
import {
  architectureFlows,
  architectureList,
  type ArchitectureId,
  type ArchitectureStep,
} from '../data/profile';
import { Badge, Drawer } from './ui';

export interface ArchitectureDrawerProps {
  activeId: ArchitectureId | null;
  onSelect: (id: ArchitectureId) => void;
  onClose: () => void;
}

function stepAccent(variant: ArchitectureStep['variant']) {
  switch (variant) {
    case 'security':
      return {
        border: 'border-emerald-400/35',
        nodeBg: 'bg-emerald-400/10 text-emerald-400',
        icon: <ShieldCheck className="h-4 w-4" aria-hidden="true" />,
      };
    case 'data':
      return {
        border: 'border-sky-400/30',
        nodeBg: 'bg-sky-400/10 text-sky-400',
        icon: <Database className="h-4 w-4" aria-hidden="true" />,
      };
    case 'external':
      return {
        border: 'border-amber-400/30',
        nodeBg: 'bg-amber-400/10 text-amber-400',
        icon: <Webhook className="h-4 w-4" aria-hidden="true" />,
      };
    default:
      return {
        border: 'border-slate-700',
        nodeBg: 'bg-slate-800 text-slate-300',
        icon: <Globe className="h-4 w-4" aria-hidden="true" />,
      };
  }
}

export function ArchitectureDrawer({
  activeId,
  onSelect,
  onClose,
}: ArchitectureDrawerProps) {
  const [openBranchIndex, setOpenBranchIndex] = useState<number>(0);

  const flow = activeId ? architectureFlows[activeId] : null;

  return (
    <Drawer
      open={Boolean(flow)}
      onClose={onClose}
      eyebrow="Architecture Inspector"
      title={flow?.title ?? 'Backend Flow'}
      subtitle={flow?.subtitle}
    >
      {flow && (
        <div className="space-y-6">
          {/* Quick switcher across all 3 flows */}
          <div
            role="group"
            aria-label="Switch architecture flow"
            className="flex flex-wrap gap-2 border-b border-slate-800 pb-4"
          >
            {architectureList.map((item) => {
              const isCurrent = item.id === flow.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isCurrent}
                  onClick={() => {
                    onSelect(item.id);
                    setOpenBranchIndex(0);
                  }}
                  className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    isCurrent
                      ? 'border-emerald-400/60 bg-emerald-400/15 text-emerald-300'
                      : 'border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  {item.title.replace(' Backend Flow', '').replace(' & API Inspection', '')}
                </button>
              );
            })}
          </div>

          <p className="text-sm leading-relaxed text-slate-300">{flow.context}</p>

          {/* Primary request pipeline */}
          <div>
            <h3 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-400">
              {flow.primaryFlowLabel}
            </h3>

            <ol className="space-y-0">
              {flow.steps.map((step, idx) => {
                const accent = stepAccent(step.variant);
                const isLast = idx === flow.steps.length - 1;
                return (
                  <li key={step.order}>
                    <div
                      className={`rounded-lg border ${accent.border} bg-slate-900/70 p-4`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${accent.nodeBg}`}
                        >
                          {accent.icon}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] text-slate-500">
                              0{step.order}
                            </span>
                            <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                              {step.layer}
                            </span>
                          </div>
                          <h4 className="mt-0.5 text-sm font-semibold text-slate-100">
                            {step.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-slate-300">
                            {step.detail}
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {step.tech.map((t) => (
                              <Badge key={t} variant="neutral" className="font-mono text-[10px]">
                                {t}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {!isLast && (
                      <div className="flex justify-center py-1.5" aria-hidden="true">
                        <ArrowDown className="h-4 w-4 text-slate-600" />
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Interactive secondary branches */}
          <div className="space-y-2.5">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-400">
              Sub-Flows &amp; Edge-Case Paths
            </h3>
            {flow.branches.map((branch, idx) => {
              const expanded = openBranchIndex === idx;
              return (
                <div
                  key={branch.title}
                  className="overflow-hidden rounded-lg border border-slate-800 bg-slate-900/50"
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpenBranchIndex(expanded ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-slate-900 cursor-pointer"
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-100">{branch.title}</p>
                      <p className="text-xs text-slate-400">{branch.trigger}</p>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 ${
                        expanded ? 'rotate-180 text-emerald-400' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {expanded && (
                    <div className="border-t border-slate-800 px-4 py-3.5">
                      <ol className="space-y-3">
                        {branch.steps.map((sub, sIdx) => (
                          <li key={sub.label} className="flex gap-3">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 font-mono text-[10px] font-semibold text-emerald-300">
                              {sIdx + 1}
                            </span>
                            <div>
                              <p className="text-xs font-semibold text-slate-200">{sub.label}</p>
                              <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                                {sub.detail}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Engineering notes */}
          <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-4">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-200">
              <Info className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span>Implementation Notes</span>
            </div>
            <ul className="space-y-1.5 text-xs leading-relaxed text-slate-400">
              {flow.designNotes.map((note) => (
                <li key={note} className="flex gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400/70" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </Drawer>
  );
}
