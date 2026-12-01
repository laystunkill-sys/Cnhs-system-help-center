import { useState, useEffect } from 'react';
import { ArrowRight, CheckSquare, RotateCcw, Square } from 'lucide-react';
import { SCHOOL_YEAR_PHASES } from '../data/knowledgeBase';
import { CalloutBox } from './CalloutBox';

interface SchoolYearViewProps {
  onOpenSection: (sectionId: string) => void;
  onOpenPdf: (page: number) => void;
}

const STORAGE_KEY = 'cnhs_help_sy_checklist_v1';

export function SchoolYearView({ onOpenSection, onOpenPdf }: SchoolYearViewProps) {
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage errors
    }
  }, [checkedIds]);

  const totalChecklistItems = SCHOOL_YEAR_PHASES.reduce(
    (sum, phase) => sum + phase.checklist.length,
    0
  );
  const completedCount = Object.values(checkedIds).filter(Boolean).length;

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetChecklist = () => {
    setCheckedIds({});
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-blue-700 uppercase">
            Part 8 · Annual Workflow
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900">
            The School Year, Start to Finish
          </h1>
          <p className="mt-2 text-base leading-relaxed text-slate-600">
            Follow these six phases in order—Promotion always comes before Admission, and Sections must be created before Promotion. Tick off checklist items as you progress.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
            {completedCount} / {totalChecklistItems} checked
          </span>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={resetChecklist}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Checklist</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onOpenPdf(59)}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Open in PDF (p.59)
          </button>
        </div>
      </div>

      {/* 6-Phase Progression Strip */}
      <div className="mt-8 grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {SCHOOL_YEAR_PHASES.map((phase) => {
          const doneInPhase = phase.checklist.filter((c) => checkedIds[c.id]).length;
          const allDone = doneInPhase === phase.checklist.length;
          return (
            <a
              key={phase.id}
              href={`#${phase.id}`}
              className={`rounded-lg border p-3 transition-colors ${
                allDone
                  ? 'border-emerald-200 bg-emerald-50/70'
                  : 'border-slate-200 bg-white hover:border-blue-300'
              }`}
            >
              <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                <span className="font-semibold">Phase {phase.phaseNumber}</span>
                <span>
                  {doneInPhase}/{phase.checklist.length}
                </span>
              </div>
              <div className="mt-1 font-display text-sm font-bold text-slate-900">
                {phase.title}
              </div>
            </a>
          );
        })}
      </div>

      {/* Phase Details */}
      <div className="mt-8 space-y-6">
        {SCHOOL_YEAR_PHASES.map((phase) => (
          <section
            key={phase.id}
            id={phase.id}
            className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-blue-700">Phase {phase.phaseNumber}</span>
                  <span aria-hidden="true">·</span>
                  <span>Owner: {phase.suggestedOwner}</span>
                  <span aria-hidden="true">·</span>
                  <span>{phase.pages}</span>
                </div>
                <h2 className="mt-1 font-display text-xl font-bold text-slate-900">
                  {phase.title}
                </h2>
                <p className="mt-1 text-sm text-slate-600">{phase.summary}</p>
              </div>

              <button
                type="button"
                onClick={() => onOpenSection(phase.relatedSectionId)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Guide {phase.relatedSectionId}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <h3 className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                  Steps in Order ({phase.timing})
                </h3>
                <ol className="mt-3 space-y-2.5">
                  {phase.steps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-800">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-slate-100 font-mono text-xs font-semibold text-slate-700 tabular-nums mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
                {phase.callout && (
                  <div className="mt-5">
                    <CalloutBox callout={phase.callout} />
                  </div>
                )}
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                <h3 className="text-xs font-bold tracking-wide text-slate-600 uppercase">
                  Phase {phase.phaseNumber} Checklist
                </h3>
                <ul className="mt-3 space-y-2">
                  {phase.checklist.map((item) => {
                    const checked = Boolean(checkedIds[item.id]);
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          aria-pressed={checked}
                          className="flex w-full items-start gap-2.5 rounded-md p-1.5 text-left text-xs transition-colors hover:bg-white cursor-pointer"
                        >
                          {checked ? (
                            <CheckSquare
                              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                              aria-hidden="true"
                            />
                          ) : (
                            <Square
                              className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                              aria-hidden="true"
                            />
                          )}
                          <span
                            className={`leading-relaxed ${
                              checked ? 'text-slate-400 line-through' : 'text-slate-800 font-medium'
                            }`}
                          >
                            {item.label}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
