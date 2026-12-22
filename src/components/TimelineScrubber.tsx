import { useState } from 'react';
import { ArrowRight, CheckCircle2, GraduationCap, Server, Wrench } from 'lucide-react';
import { timelineStages } from '../data/profile';
import { Badge } from './ui';

const stageIcons = [
  <GraduationCap key="edu" className="h-4 w-4" aria-hidden="true" />,
  <Wrench key="qa" className="h-4 w-4" aria-hidden="true" />,
  <Server key="be" className="h-4 w-4" aria-hidden="true" />,
];

export function TimelineScrubber() {
  const [selectedIndex, setSelectedIndex] = useState<number>(2);
  const stage = timelineStages[selectedIndex];

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/50">
      {/* Interactive selector track */}
      <div className="border-b border-slate-800 px-5 py-5 sm:px-6">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] uppercase tracking-widest text-emerald-400">
            Interactive Transition Scrubber
          </p>
          <p className="font-mono text-xs text-slate-400">
            Stage {selectedIndex + 1} of {timelineStages.length} · {stage.period}
          </p>
        </div>

        {/* Range input scrubber for direct dragging + keyboard arrow keys */}
        <div className="mb-5">
          <label htmlFor="career-scrubber" className="sr-only">
            Scrub through career stages from 2014 to 2026
          </label>
          <input
            id="career-scrubber"
            type="range"
            min={0}
            max={timelineStages.length - 1}
            step={1}
            value={selectedIndex}
            onChange={(e) => setSelectedIndex(Number(e.target.value))}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-emerald-400"
          />
        </div>

        {/* Step cards */}
        <div
          role="group"
          aria-label="Career stages"
          className="grid grid-cols-1 gap-2.5 md:grid-cols-3"
        >
          {timelineStages.map((item, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedIndex(idx)}
                className={`group flex flex-col items-start rounded-lg border px-4 py-3 text-left transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'border-emerald-400/60 bg-emerald-400/10'
                    : 'border-slate-800 bg-slate-950/70 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-md border ${
                      active
                        ? 'border-emerald-400/40 bg-emerald-400/15 text-emerald-300'
                        : 'border-slate-800 bg-slate-900 text-slate-400 group-hover:text-slate-200'
                    }`}
                  >
                    {stageIcons[idx]}
                  </span>
                  <span
                    className={`font-mono text-[11px] ${
                      active ? 'text-emerald-300' : 'text-slate-500'
                    }`}
                  >
                    {item.period}
                  </span>
                </div>
                <p className="mt-2.5 text-sm font-semibold text-slate-100">{item.company}</p>
                <p className="text-xs text-slate-400">{item.locationLabel}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active stage detail panel */}
      <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="emerald" className="font-mono text-[11px]">
              {stage.phase}
            </Badge>
            <span className="font-mono text-xs text-slate-400">{stage.period}</span>
          </div>

          <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-100">
            {stage.role}
          </h3>
          <p className="mt-0.5 text-sm font-medium text-emerald-300">{stage.company}</p>

          <ul className="mt-4 space-y-2.5">
            {stage.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {stage.coreFocus.map((item) => (
              <Badge key={item} variant="neutral">
                {item}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-lg border border-slate-800 bg-slate-950/80 p-5 lg:col-span-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
              Engineering Mindset Bridge
            </p>
            <h4 className="mt-2 text-sm font-semibold text-slate-100">
              {stage.mindsetBridgeTitle}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {stage.mindsetBridgeText}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-4">
            <span className="font-mono text-[11px] text-slate-500">
              QA discipline → Backend reliability
            </span>
            {selectedIndex < timelineStages.length - 1 ? (
              <button
                type="button"
                onClick={() => setSelectedIndex((prev) => prev + 1)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 transition-colors hover:text-emerald-300 cursor-pointer"
              >
                <span>Next stage</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setSelectedIndex(1)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-emerald-300 cursor-pointer"
              >
                <span>Compare with QA</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
