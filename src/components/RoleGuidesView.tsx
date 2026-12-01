import { useState } from 'react';
import { ArrowRight, Check, Minus } from 'lucide-react';
import { ROLE_PROFILES, type RoleProfile } from '../data/knowledgeBase';

interface RoleGuidesViewProps {
  onOpenSection: (sectionId: string) => void;
  onOpenPdf: (page: number) => void;
}

export function RoleGuidesView({ onOpenSection, onOpenPdf }: RoleGuidesViewProps) {
  const [selectedRoleId, setSelectedRoleId] = useState<RoleProfile['id']>('registrar');
  const activeRole =
    ROLE_PROFILES.find((r) => r.id === selectedRoleId) ?? ROLE_PROFILES[0];

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-blue-700 uppercase">
            Roles & Access Permissions
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900">
            What Each Role Can Do
          </h1>
          <p className="mt-2 text-base leading-relaxed text-slate-600">
            Missing a menu item or button? Your account role controls which pages and actions are visible. Select a role to inspect its exact permissions and recommended guides.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenPdf(56)}
          className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
        >
          View Matrix in PDF (p.56)
        </button>
      </div>

      {/* Role Selector Tabs */}
      <div className="mt-8 flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
        {ROLE_PROFILES.map((role) => {
          const isActive = role.id === activeRole.id;
          return (
            <button
              key={role.id}
              type="button"
              onClick={() => setSelectedRoleId(role.id)}
              className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-white text-slate-900 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {role.name}
            </button>
          );
        })}
      </div>

      {/* Active Role Detail Panel */}
      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="border-b border-slate-100 pb-5">
          <div className="text-xs font-medium text-slate-500 tabular-nums">
            {activeRole.permissionsSummary}
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
            {activeRole.name}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
            {activeRole.description}
          </p>
        </div>

        <div className="mt-6 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-xs font-bold tracking-wide text-emerald-800 uppercase">
              Allowed Pages & Actions
            </h3>
            <ul className="mt-3 space-y-2.5">
              {activeRole.canDo.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-800">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-wide text-slate-600 uppercase">
              Restricted / Not Included
            </h3>
            <ul className="mt-3 space-y-2.5">
              {activeRole.cannotDo.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600">
                  <Minus className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6">
          <h3 className="text-xs font-bold tracking-wide text-slate-500 uppercase">
            Recommended Guides for {activeRole.name}
          </h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {activeRole.recommendedGuides.map((guide) => (
              <button
                key={guide.sectionId}
                type="button"
                onClick={() => onOpenSection(guide.sectionId)}
                className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3 text-left text-xs font-semibold text-slate-900 transition-colors hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-800 cursor-pointer"
              >
                <span className="truncate">{guide.label}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Full Comparison Table */}
      <section className="mt-10">
        <h2 className="font-display text-xl font-bold text-slate-900">
          All Six System Roles at a Glance
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-4 py-3 text-xs font-bold tracking-wide text-slate-600 uppercase">
                  Role
                </th>
                <th className="px-4 py-3 text-xs font-bold tracking-wide text-slate-600 uppercase">
                  Permissions
                </th>
                <th className="px-4 py-3 text-xs font-bold tracking-wide text-slate-600 uppercase">
                  Primary Responsibility
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ROLE_PROFILES.map((role) => (
                <tr
                  key={role.id}
                  onClick={() => setSelectedRoleId(role.id)}
                  className={`cursor-pointer transition-colors hover:bg-slate-50 ${
                    role.id === activeRole.id ? 'bg-blue-50/40' : ''
                  }`}
                >
                  <td className="px-4 py-3 font-semibold text-slate-900 whitespace-nowrap">
                    {role.name}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                    {role.permissionsSummary}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{role.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
