import { useState, useMemo } from 'react';
import { ArrowLeft, ArrowRight, FileText, Search } from 'lucide-react';
import {
  DOC_SECTIONS,
  GUIDE_PARTS,
  type RoleId,
} from '../data/knowledgeBase';
import { CalloutBox } from './CalloutBox';

interface DocumentationViewProps {
  activeSectionId: string;
  onSelectSection: (sectionId: string) => void;
  onOpenPdf: (page: number) => void;
}

const ROLE_FILTER_OPTIONS: { id: RoleId; label: string }[] = [
  { id: 'all', label: 'All Roles' },
  { id: 'registrar', label: 'Registrar' },
  { id: 'data-encoder', label: 'Data Encoder / Volunteer' },
  { id: 'department-head', label: 'Department Head' },
  { id: 'class-adviser', label: 'Class Adviser' },
  { id: 'super-admin', label: 'Super Admin' },
  { id: 'viewer', label: 'Viewer' },
];

export function DocumentationView({
  activeSectionId,
  onSelectSection,
  onOpenPdf,
}: DocumentationViewProps) {
  const [roleFilter, setRoleFilter] = useState<RoleId>('all');
  const [sidebarQuery, setSidebarQuery] = useState('');

  const filteredSections = useMemo(() => {
    const q = sidebarQuery.trim().toLowerCase();
    return DOC_SECTIONS.filter((sec) => {
      const matchesRole = roleFilter === 'all' || sec.roles.includes(roleFilter);
      const matchesQuery =
        !q ||
        sec.title.toLowerCase().includes(q) ||
        sec.summary.toLowerCase().includes(q) ||
        sec.keywords.some((k) => k.toLowerCase().includes(q));
      return matchesRole && matchesQuery;
    });
  }, [roleFilter, sidebarQuery]);

  const activeSection =
    DOC_SECTIONS.find((s) => s.id === activeSectionId) ?? DOC_SECTIONS[0];

  const currentIndex = DOC_SECTIONS.findIndex((s) => s.id === activeSection.id);
  const prevSection = currentIndex > 0 ? DOC_SECTIONS[currentIndex - 1] : null;
  const nextSection =
    currentIndex < DOC_SECTIONS.length - 1 ? DOC_SECTIONS[currentIndex + 1] : null;

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        {/* Left Documentation Sidebar */}
        <aside
          aria-label="Documentation sections"
          className="w-full shrink-0 rounded-xl border border-slate-200 bg-white p-4 lg:sticky lg:top-24 lg:w-[280px]"
        >
          <div className="space-y-3 border-b border-slate-100 pb-4">
            <label className="block">
              <span className="text-xs font-semibold text-slate-500">Filter by Role</span>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value as RoleId)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none"
              >
                {ROLE_FILTER_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={sidebarQuery}
                onChange={(e) => setSidebarQuery(e.target.value)}
                placeholder="Filter topics..."
                className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pr-2.5 pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          <nav className="mt-4 max-h-[60vh] space-y-5 overflow-y-auto pr-1">
            {GUIDE_PARTS.map((part) => {
              const sectionsInPart = filteredSections.filter(
                (s) => s.partId === part.id
              );
              if (sectionsInPart.length === 0) return null;
              return (
                <div key={part.id}>
                  <div className="px-2 text-xs font-bold tracking-wide text-slate-500 uppercase">
                    {part.number} · {part.title}
                  </div>
                  <ul className="mt-1.5 space-y-0.5">
                    {sectionsInPart.map((sec) => {
                      const isActive = sec.id === activeSection.id;
                      return (
                        <li key={sec.id}>
                          <button
                            type="button"
                            onClick={() => onSelectSection(sec.id)}
                            className={`flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                              isActive
                                ? 'bg-blue-50 font-semibold text-blue-800'
                                : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                            }`}
                          >
                            <span className="truncate">{sec.title}</span>
                            <span className="shrink-0 font-mono text-[11px] text-slate-400 tabular-nums">
                              p.{sec.page}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}

            {filteredSections.length === 0 && (
              <div className="px-2 py-4 text-center text-xs text-slate-500">
                No sections match this filter.
                <button
                  type="button"
                  onClick={() => {
                    setRoleFilter('all');
                    setSidebarQuery('');
                  }}
                  className="mt-2 block w-full font-semibold text-blue-700 hover:underline cursor-pointer"
                >
                  Clear filters
                </button>
              </div>
            )}
          </nav>
        </aside>

        {/* Main Reading Pane */}
        <article className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10">
          {/* Breadcrumb & Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span>Documentation</span>
                <span aria-hidden="true">/</span>
                <span>
                  {activeSection.partNumber}: {activeSection.partTitle}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  Guide Page {activeSection.page}
                  {activeSection.pageEnd ? `–${activeSection.pageEnd}` : ''}
                </span>
              </div>
              <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {activeSection.title}
              </h1>
              <p className="mt-2 text-xs font-medium text-slate-500">
                Who uses this: <span className="text-slate-700">{activeSection.whoUsesThis}</span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenPdf(activeSection.page)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileText className="h-4 w-4 text-blue-700" aria-hidden="true" />
              <span>View PDF Page {activeSection.page}</span>
            </button>
          </div>

          {/* Summary */}
          <p className="mt-6 max-w-[70ch] text-base leading-relaxed text-slate-700">
            {activeSection.summary}
          </p>

          {/* Step-by-step instructions */}
          {activeSection.steps && activeSection.steps.length > 0 && (
            <section className="mt-8" aria-label="Step by step instructions">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Step-by-step instructions
              </h2>
              <ol className="mt-4 space-y-3">
                {activeSection.steps.map((step, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3.5 rounded-lg border border-slate-100 bg-slate-50/60 p-3.5"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-700 font-mono text-xs font-semibold text-white tabular-nums">
                      {index + 1}
                    </span>
                    <span className="pt-0.5 text-sm leading-relaxed text-slate-800">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Key items / Bullets */}
          {activeSection.bullets && activeSection.bullets.length > 0 && (
            <section className="mt-8" aria-label="Screen details and controls">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Key controls and details
              </h2>
              <dl className="mt-4 divide-y divide-slate-100 rounded-lg border border-slate-200">
                {activeSection.bullets.map((bullet, idx) => (
                  <div key={idx} className="grid gap-1 px-4 py-3.5 sm:grid-cols-3 sm:gap-4">
                    <dt className="text-sm font-semibold text-slate-900">
                      {bullet.label || 'Detail'}
                    </dt>
                    <dd className="text-sm leading-relaxed text-slate-600 sm:col-span-2">
                      {bullet.text}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* Reference Tables */}
          {activeSection.tables &&
            activeSection.tables.map((table, tIdx) => (
              <section key={tIdx} className="mt-8">
                {table.caption && (
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    {table.caption}
                  </h2>
                )}
                <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50">
                        {table.headers.map((header, hIdx) => (
                          <th
                            key={hIdx}
                            className="px-4 py-2.5 text-xs font-bold tracking-wide text-slate-600 uppercase"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50/70">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 align-top leading-relaxed ${
                                cIdx === 0
                                  ? 'font-semibold text-slate-900'
                                  : 'text-slate-600'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            ))}

          {/* Callouts */}
          {activeSection.callouts && activeSection.callouts.length > 0 && (
            <div className="mt-8 space-y-4">
              {activeSection.callouts.map((callout, idx) => (
                <CalloutBox key={idx} callout={callout} />
              ))}
            </div>
          )}

          {/* Section Footer Pagination */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
            {prevSection ? (
              <button
                type="button"
                onClick={() => onSelectSection(prevSection.id)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Previous: {prevSection.title}</span>
              </button>
            ) : (
              <span />
            )}

            {nextSection && (
              <button
                type="button"
                onClick={() => onSelectSection(nextSection.id)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-right text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <span>Next: {nextSection.title}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
