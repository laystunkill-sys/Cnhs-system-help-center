import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  COMMON_PROBLEMS,
  DIAGNOSTIC_TREE,
  type CommonProblem,
  type DiagnosticOption,
} from '../data/knowledgeBase';
import { CalloutBox } from './CalloutBox';

interface TroubleshooterViewProps {
  onOpenSection: (sectionId: string) => void;
  onOpenPdf: (page: number) => void;
}

type IssueFilter = 'all' | CommonProblem['category'];

const CATEGORY_TABS: { id: IssueFilter; label: string }[] = [
  { id: 'all', label: 'All Issues' },
  { id: 'access', label: 'Sign-in & Access' },
  { id: 'records', label: 'Records & Numbers' },
  { id: 'enrollment', label: 'Enrollment & SF10' },
  { id: 'schedule', label: 'Class Schedule' },
];

export function TroubleshooterView({ onOpenSection, onOpenPdf }: TroubleshooterViewProps) {
  const [history, setHistory] = useState<string[]>(['start']);
  const [selectedOutcome, setSelectedOutcome] = useState<DiagnosticOption['outcome'] | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<IssueFilter>('all');
  const [issueQuery, setIssueQuery] = useState('');
  const [expandedProblemId, setExpandedProblemId] = useState<string | null>(COMMON_PROBLEMS[0].id);

  const currentStepId = history[history.length - 1];
  const currentStep = DIAGNOSTIC_TREE[currentStepId];

  const handleSelectOption = (option: DiagnosticOption) => {
    if (option.outcome) {
      setSelectedOutcome(option.outcome);
    } else if (option.nextStepId) {
      setHistory((prev) => [...prev, option.nextStepId!]);
    }
  };

  const handleBack = () => {
    if (selectedOutcome) {
      setSelectedOutcome(null);
      return;
    }
    if (history.length > 1) {
      setHistory((prev) => prev.slice(0, -1));
    }
  };

  const handleReset = () => {
    setHistory(['start']);
    setSelectedOutcome(null);
  };

  const filteredProblems = COMMON_PROBLEMS.filter((item) => {
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    const q = issueQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.problem.toLowerCase().includes(q) ||
      item.symptom.toLowerCase().includes(q) ||
      item.cause.toLowerCase().includes(q) ||
      item.resolutionSteps.some((s) => s.toLowerCase().includes(q));
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-wide text-blue-700 uppercase">
          Self-Service Diagnostics
        </p>
        <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900">
          Troubleshoot Technical Issues
        </h1>
        <p className="mt-2 text-base leading-relaxed text-slate-600">
          Walk through the diagnostic guide below to pinpoint the cause, or browse all documented system issues and fixes.
        </p>
      </div>

      {/* Interactive Diagnostic Wizard */}
      <section
        aria-label="Interactive diagnostic troubleshooter"
        className="mt-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Guided Issue Finder
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 tabular-nums">
              {selectedOutcome
                ? 'Diagnosis ready'
                : `Step ${history.length} · Answer what you see on your screen`}
            </p>
          </div>
          {(history.length > 1 || selectedOutcome) && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Start Over</span>
              </button>
            </div>
          )}
        </div>

        {!selectedOutcome && currentStep ? (
          <div className="mt-6">
            <h3 className="font-display text-xl font-semibold text-slate-900">
              {currentStep.question}
            </h3>
            {currentStep.helperText && (
              <p className="mt-1 text-sm text-slate-500">{currentStep.helperText}</p>
            )}
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {currentStep.options.map((option) => (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => handleSelectOption(option)}
                  className="group flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-4 text-left transition-colors hover:border-blue-300 hover:bg-blue-50/50 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  <span className="text-sm font-medium text-slate-900 group-hover:text-blue-900">
                    {option.label}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-700"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </div>
        ) : (
          selectedOutcome && (
            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {selectedOutcome.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {selectedOutcome.explanation}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                  How to resolve this
                </p>
                <ol className="mt-3 space-y-2.5">
                  {selectedOutcome.steps.map((step, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm text-slate-800">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-50 font-mono text-xs font-semibold text-blue-700 tabular-nums">
                        {index + 1}
                      </span>
                      <span className="pt-0.5 leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {selectedOutcome.callout && <CalloutBox callout={selectedOutcome.callout} />}

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
                <div className="text-xs text-slate-500">
                  Reference: Section {selectedOutcome.sectionId} · PDF Page {selectedOutcome.page}
                  {selectedOutcome.escalateTo && ` · Escalate to: ${selectedOutcome.escalateTo}`}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenSection(selectedOutcome.sectionId)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Read Guide {selectedOutcome.sectionId}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenPdf(selectedOutcome.page)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open PDF p.{selectedOutcome.page}</span>
                  </button>
                </div>
              </div>
            </div>
          )
        )}
      </section>

      {/* Common Problems Directory */}
      <section className="mt-12" aria-label="Common technical issues directory">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Common Technical Issues & Fixes
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              All documented troubleshooting scenarios from Part 4.7 and Part 9 of the User Guide.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={issueQuery}
              onChange={(e) => setIssueQuery(e.target.value)}
              placeholder="Filter issues (e.g. SF10, CSV, orange bar)"
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Segmented Control */}
        <div className="mt-5 flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 w-fit">
          {CATEGORY_TABS.map((tab) => {
            const active = categoryFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {filteredProblems.length === 0 ? (
          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-8 text-center">
            <p className="text-sm font-medium text-slate-900">
              No matching issues found for "{issueQuery}".
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try clearing your filter or checking the full Documentation browser.
            </p>
            <button
              type="button"
              onClick={() => {
                setIssueQuery('');
                setCategoryFilter('all');
              }}
              className="mt-4 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
            {filteredProblems.map((item) => {
              const isExpanded = expandedProblemId === item.id;
              return (
                <div key={item.id} className="p-5 sm:p-6">
                  <button
                    type="button"
                    onClick={() => setExpandedProblemId(isExpanded ? null : item.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full items-start justify-between gap-4 text-left cursor-pointer"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span>Section {item.sectionId}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">Page {item.page}</span>
                        {item.escalateTo && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>Escalate to {item.escalateTo}</span>
                          </>
                        )}
                      </div>
                      <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                        {item.problem}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">{item.symptom}</p>
                    </div>
                    <span className="mt-1 shrink-0 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 whitespace-nowrap">
                      {isExpanded ? 'Hide fix' : 'View fix'}
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="mt-4 border-t border-slate-100 pt-4">
                      <p className="text-sm text-slate-700">
                        <span className="font-semibold text-slate-900">Why this happens: </span>
                        {item.cause}
                      </p>

                      <ol className="mt-3 space-y-2">
                        {item.resolutionSteps.map((step, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-800">
                            <span className="font-mono text-xs font-semibold text-blue-700 pt-0.5 tabular-nums">
                              {idx + 1}.
                            </span>
                            <span className="leading-relaxed">{step}</span>
                          </li>
                        ))}
                      </ol>

                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onOpenSection(item.sectionId)}
                          className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
                        >
                          Open Section {item.sectionId} Documentation →
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenPdf(item.page)}
                          className="text-xs font-semibold text-slate-600 hover:text-slate-900 hover:underline cursor-pointer"
                        >
                          View PDF Page {item.page}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
