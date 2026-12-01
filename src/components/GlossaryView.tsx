import { useState } from 'react';
import { ArrowRight, ExternalLink, Search } from 'lucide-react';
import { GLOSSARY_TERMS, GOLDEN_RULES, SYSTEM_INFO } from '../data/knowledgeBase';

interface GlossaryViewProps {
  onOpenSection: (sectionId: string) => void;
}

export function GlossaryView({ onOpenSection }: GlossaryViewProps) {
  const [query, setQuery] = useState('');

  const filteredTerms = GLOSSARY_TERMS.filter((item) => {
    const q = query.trim().toLowerCase();
    return (
      !q ||
      item.term.toLowerCase().includes(q) ||
      item.meaning.toLowerCase().includes(q)
    );
  });

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-blue-700 uppercase">
            Reference & Contacts
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900">
            Glossary, Rules & School Contacts
          </h1>
          <p className="mt-2 text-base leading-relaxed text-slate-600">
            Plain-language definitions for DepEd K–12 and system terms, the six safety rules, and where to escalate when you need administrator help.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search terms (e.g. SF10, LRN)"
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Terms Table */}
        <section className="lg:col-span-2" aria-label="System and DepEd terms">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-4 py-3 text-xs font-bold tracking-wide text-slate-600 uppercase">
                    Term
                  </th>
                  <th className="px-4 py-3 text-xs font-bold tracking-wide text-slate-600 uppercase">
                    Meaning
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-bold tracking-wide text-slate-600 uppercase">
                    Guide
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTerms.map((item) => (
                  <tr key={item.term} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3.5 align-top font-display font-bold text-slate-900 whitespace-nowrap">
                      {item.term}
                    </td>
                    <td className="px-4 py-3.5 align-top leading-relaxed text-slate-600">
                      {item.meaning}
                    </td>
                    <td className="px-4 py-3.5 align-top text-right whitespace-nowrap">
                      {item.sectionId ? (
                        <button
                          type="button"
                          onClick={() => onOpenSection(item.sectionId!)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline cursor-pointer tabular-nums"
                        >
                          <span>§{item.sectionId}</span>
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </button>
                      ) : (
                        <span className="font-mono text-xs text-slate-400 tabular-nums">
                          p.{item.page}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
                {filteredTerms.length === 0 && (
                  <tr>
                    <td colSpan={3} className="px-4 py-8 text-center text-sm text-slate-500">
                      No terms matched "{query}".
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Golden Rules + Support Escalation */}
        <aside className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Six Rules to Remember
            </h2>
            <p className="mt-1 text-xs text-slate-500">From Part 9 (Page 63) of the User Guide</p>
            <ol className="mt-4 space-y-3">
              {GOLDEN_RULES.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <span className="font-mono text-xs font-semibold text-blue-700 pt-0.5 tabular-nums">
                    {idx + 1}.
                  </span>
                  <span className="leading-relaxed">{rule}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Need Administrator Help?
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              For password resets, missing role permissions, or accidental record changes, contact the Registrar’s Office or Super Admin.
            </p>
            <dl className="mt-4 space-y-2.5 border-t border-slate-100 pt-4 text-sm">
              <div>
                <dt className="text-xs font-semibold text-slate-500">School</dt>
                <dd className="font-medium text-slate-900">
                  Cuenca National High School ({SYSTEM_INFO.schoolAddress})
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500">School Registrar</dt>
                <dd className="font-medium text-slate-900">{SYSTEM_INFO.registrarName}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500">Official Email</dt>
                <dd className="font-mono text-xs text-slate-800">{SYSTEM_INFO.email}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500">Telephone</dt>
                <dd className="font-mono text-xs text-slate-800 tabular-nums">
                  {SYSTEM_INFO.phones}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-slate-500">Live System Address</dt>
                <dd>
                  <a
                    href={SYSTEM_INFO.systemUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-blue-700 hover:underline"
                  >
                    <span>{SYSTEM_INFO.systemHostLabel}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </section>
        </aside>
      </div>
    </div>
  );
}
