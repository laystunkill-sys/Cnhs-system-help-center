import type { Callout } from '../data/knowledgeBase';

interface CalloutBoxProps {
  callout: Callout;
}

const CALLOUT_STYLES: Record<
  Callout['type'],
  { label: string; container: string; labelColor: string }
> = {
  tip: {
    label: 'Tip',
    container: 'bg-blue-50/70 border-blue-200 text-slate-800',
    labelColor: 'text-blue-800',
  },
  'good-to-know': {
    label: 'Good to know',
    container: 'bg-emerald-50/70 border-emerald-200 text-slate-800',
    labelColor: 'text-emerald-800',
  },
  note: {
    label: 'Note',
    container: 'bg-slate-100/80 border-slate-200 text-slate-800',
    labelColor: 'text-slate-700',
  },
  careful: {
    label: 'Careful',
    container: 'bg-amber-50/80 border-amber-200 text-slate-900',
    labelColor: 'text-amber-900',
  },
  important: {
    label: 'Important',
    container: 'bg-rose-50/80 border-rose-200 text-slate-900',
    labelColor: 'text-rose-800',
  },
  privacy: {
    label: 'Privacy first',
    container: 'bg-rose-50/80 border-rose-200 text-slate-900',
    labelColor: 'text-rose-800',
  },
};

export function CalloutBox({ callout }: CalloutBoxProps) {
  const style = CALLOUT_STYLES[callout.type];

  return (
    <div className={`rounded-lg border p-4 ${style.container}`}>
      <div className={`font-display text-xs font-bold tracking-wide uppercase ${style.labelColor}`}>
        {callout.title || style.label}
      </div>
      <p className="mt-1.5 text-sm leading-relaxed">{callout.content}</p>
      {callout.bullets && callout.bullets.length > 0 && (
        <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed">
          {callout.bullets.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-current opacity-60" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
