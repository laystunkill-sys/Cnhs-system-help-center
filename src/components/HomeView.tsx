import { useState, useMemo } from 'react';
import { ArrowRight, BookOpen, LifeBuoy, Search } from 'lucide-react';
import {
  COMMON_PROBLEMS,
  DOC_SECTIONS,
  GLOSSARY_TERMS,
  GUIDE_PARTS,
  QUICK_TASKS,
  SYSTEM_INFO,
} from '../data/knowledgeBase';
import type { NavTab } from './TopBar';

interface HomeViewProps {
  onNavigate: (tab: NavTab) => void;
  onOpenSection: (sectionId: string) => void;
  onOpenPdf: (page: number) => void;
}

export function HomeView({ onNavigate, onOpenSection, onOpenPdf }: HomeViewProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;

    const matchingDocs = DOC_SECTIONS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.keywords.some((k) => k.toLowerCase().includes(q))
    ).slice(0, 5);

    const matchingProblems = COMMON_PROBLEMS.filter(
      (p) =>
        p.problem.toLowerCase().includes(q) ||
        p.symptom.toLowerCase().includes(q) ||
        p.cause.toLowerCase().includes(q)
    ).slice(0, 4);

    const matchingTasks = QUICK_TASKS.filter(
      (t) =>
        t.goal.toLowerCase().includes(q) ||
        t.destination.toLowerCase().includes(q)
    ).slice(0, 4);

    const matchingTerms = GLOSSARY_TERMS.filter(
      (g) =>
        g.term.toLowerCase().includes(q) || g.meaning.toLowerCase().includes(q)
    ).slice(0, 3);

    return {
      docs: matchingDocs,
      problems: matchingProblems,
      tasks: matchingTasks,
      terms: matchingTerms,
      total:
        matchingDocs.length +
        matchingProblems.length +
        matchingTasks.length +
        matchingTerms.length,
    };
  }, [searchQuery]);

  return (
    <div>
      {/* Hero & Search Hub */}
      <section className="border-b border-slate-200/80 bg-white/20">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="rounded-xl border border-white/60 bg-white/72 p-6 backdrop-blur-xs sm:p-8 lg:col-span-7">
              <div className="flex items-center gap-3">
                <img
                  src={SYSTEM_INFO.schoolLogoPath}
                  alt="Cuenca National High School official seal"
                  referrerPolicy="no-referrer"
                  className="h-11 w-11 shrink-0 object-contain"
                />
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
                  <span className="font-semibold text-slate-800">Cuenca National High School</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{SYSTEM_INFO.version}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{SYSTEM_INFO.schoolYear}</span>
                </div>
              </div>

              <h1 className="mt-3 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
                Help &amp; Troubleshooting for the CNHS School System
              </h1>
              <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-slate-600">
                Search step-by-step workflows, diagnose sign-in or enrollment issues, check role permissions, or read the complete 63-page User Guide.
              </p>

              {/* Unified Live Search */}
              <div className="relative mt-7 max-w-xl">
                <Search
                  className="pointer-events-none absolute top-3.5 left-4 h-5 w-5 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search a task or issue (e.g. SF10, orange bar, Bulk Import, No Section)..."
                  aria-label="Search documentation and troubleshooting"
                  className="w-full rounded-xl border border-slate-300 bg-white py-3.5 pr-4 pl-12 text-sm text-slate-900 shadow-xs placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                />

                {searchResults && (
                  <div className="mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
                    {searchResults.total === 0 ? (
                      <div className="p-5 text-sm text-slate-600">
                        No exact matches for "{searchQuery}". Try the{' '}
                        <button
                          type="button"
                          onClick={() => onNavigate('troubleshooter')}
                          className="font-semibold text-blue-700 hover:underline cursor-pointer"
                        >
                          Guided Issue Troubleshooter
                        </button>{' '}
                        or browse all documentation.
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-100">
                        {searchResults.problems.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => onNavigate('troubleshooter')}
                            className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left hover:bg-slate-50 cursor-pointer"
                          >
                            <div className="min-w-0">
                              <div className="text-[11px] font-semibold text-amber-800 uppercase">
                                Troubleshooting · Page {p.page}
                              </div>
                              <div className="truncate text-sm font-semibold text-slate-900">
                                {p.problem}
                              </div>
                            </div>
                            <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                          </button>
                        ))}
                        {searchResults.docs.map((d) => (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => onOpenSection(d.id)}
                            className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left hover:bg-slate-50 cursor-pointer"
                          >
                            <div className="min-w-0">
                              <div className="text-[11px] font-semibold text-blue-700 uppercase">
                                {d.partNumber} · Page {d.page}
                              </div>
                              <div className="truncate text-sm font-semibold text-slate-900">
                                {d.title}
                              </div>
                            </div>
                            <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                          </button>
                        ))}
                        {searchResults.tasks.map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => onOpenSection(t.sectionId)}
                            className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left hover:bg-slate-50 cursor-pointer"
                          >
                            <div className="min-w-0">
                              <div className="text-[11px] font-semibold text-slate-500 uppercase">
                                Quick Task · {t.destination}
                              </div>
                              <div className="truncate text-sm font-semibold text-slate-900">
                                {t.goal}
                              </div>
                            </div>
                            <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                          </button>
                        ))}
                        {searchResults.terms.map((g) => (
                          <button
                            key={g.term}
                            type="button"
                            onClick={() => onNavigate('glossary')}
                            className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left hover:bg-slate-50 cursor-pointer"
                          >
                            <div className="min-w-0">
                              <div className="text-[11px] font-semibold text-slate-500 uppercase">
                                Glossary
                              </div>
                              <div className="truncate text-sm text-slate-900">
                                <span className="font-semibold">{g.term}</span> — {g.meaning}
                              </div>
                            </div>
                            <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('troubleshooter')}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <LifeBuoy className="h-4 w-4" aria-hidden="true" />
                  <span>Start Issue Troubleshooter</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('docs')}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookOpen className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  <span>Browse Documentation</span>
                </button>
              </div>
            </div>

            {/* Right Column: Top Urgent Checks */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-white/85 p-6 backdrop-blur-xs">
                <h2 className="font-display text-base font-bold text-slate-900">
                  Most Frequent Help Requests
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Click any issue below to jump straight to the verified fix.
                </p>

                <ul className="mt-4 divide-y divide-slate-200 border-t border-slate-200">
                  {[
                    {
                      title: 'Orange bar at top / Cannot edit records',
                      sectionId: '1.3',
                      meta: 'School Year Switcher · p.9',
                    },
                    {
                      title: 'A page or button is missing from my menu',
                      sectionId: '7.4',
                      meta: 'Role Permissions · p.55',
                    },
                    {
                      title: 'Students missing from SF10 request letter',
                      sectionId: '4.6',
                      meta: 'No School Specified · p.30',
                    },
                    {
                      title: 'Student is promoted but not in a section',
                      sectionId: '3.3',
                      meta: 'No Section Filter · p.15',
                    },
                    {
                      title: 'Bulk CSV dates rejected during upload',
                      sectionId: '4.5',
                      meta: 'YYYY-MM-DD Format · p.28',
                    },
                  ].map((item) => (
                    <li key={item.title}>
                      <button
                        type="button"
                        onClick={() => onOpenSection(item.sectionId)}
                        className="group flex w-full items-center justify-between gap-3 py-3 text-left cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                            {item.title}
                          </div>
                          <div className="text-xs text-slate-500 tabular-nums">
                            {item.meta}
                          </div>
                        </div>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-700"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* "I Want To..." Quick Task Router (from Page 62) */}
      <section className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              I want to...
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Direct shortcuts to the exact screen and step-by-step instructions (Part 9, Page 62).
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenPdf(62)}
            className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
          >
            View Quick Answers in PDF (p.62) →
          </button>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {QUICK_TASKS.map((task) => (
            <button
              key={task.id}
              type="button"
              onClick={() => onOpenSection(task.sectionId)}
              className="group flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-blue-300 hover:bg-blue-50/30 cursor-pointer"
            >
              <div className="min-w-0">
                <div className="text-sm font-bold text-slate-900 group-hover:text-blue-800">
                  {task.goal}
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {task.destination} · Page {task.page}
                </div>
              </div>
              <ArrowRight
                className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-700"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </section>

      {/* Guide Chapters Overview */}
      <section className="border-t border-slate-200/80 bg-white/65 backdrop-blur-[1px]">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Browse by User Guide Section
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Every chapter from the official CNHS School Management System User Guide.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('school-year')}
              className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
            >
              Open Interactive School Year Checklist (Part 8) →
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GUIDE_PARTS.map((part) => {
              const firstSection = DOC_SECTIONS.find((s) => s.partId === part.id);
              const count = DOC_SECTIONS.filter((s) => s.partId === part.id).length;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => firstSection && onOpenSection(firstSection.id)}
                  className="group rounded-xl border border-slate-200 bg-slate-50/50 p-5 text-left transition-colors hover:border-blue-300 hover:bg-white cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                    <span className="font-semibold text-blue-700">{part.number}</span>
                    <span>Pages {part.pages}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 group-hover:text-blue-800">
                    {part.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 tabular-nums">
                    {count} {count === 1 ? 'guide' : 'guides'}
                  </p>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => onNavigate('school-year')}
              className="group rounded-xl border border-slate-200 bg-slate-50/50 p-5 text-left transition-colors hover:border-blue-300 hover:bg-white cursor-pointer"
            >
              <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                <span className="font-semibold text-blue-700">Part 8</span>
                <span>Pages 59–61</span>
              </div>
              <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 group-hover:text-blue-800">
                School Year Lifecycle
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                6-phase interactive checklist
              </p>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
