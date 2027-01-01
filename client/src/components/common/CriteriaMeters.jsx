import React from 'react';

// CriteriaMeters — average per review criterion as labelled bars.
// Props: items [{ label, value }] (empty values are skipped), tone.
const TONES = {
  course: 'bg-emerald-600 dark:bg-brand-line',
  lecturer: 'bg-purple-600 dark:bg-lecturer-line',
};

const CriteriaMeters = ({ items, tone = 'course' }) => (
  <dl className="space-y-4 sm:space-y-5">
    {items
      .filter(({ value }) => value != null && !Number.isNaN(Number(value)))
      .map(({ label, value }) => (
        <div key={label}>
          <div className="mb-1.5 flex items-baseline justify-between gap-3">
            <dt className="text-slate-700">{label}</dt>
            <dd className="text-lg font-bold tabular-nums text-slate-900">{Number(value).toFixed(1)}</dd>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
            <div
              className={`h-full rounded-full ${TONES[tone] || TONES.course}`}
              style={{ width: `${(Number(value) / 5) * 100}%` }}
            />
          </div>
        </div>
      ))}
  </dl>
);

export default CriteriaMeters;
