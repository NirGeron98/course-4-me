import React from 'react';
import Card from './Card';

// CriteriaMeters — the average per review criterion in one full-width card:
// five equal columns, or rows on a phone. A criterion without a value keeps
// its place with an empty bar. Props: items [{ label, value }], tone.
const TONES = {
  course: 'bg-emerald-600 dark:bg-brand-line',
  lecturer: 'bg-purple-600 dark:bg-lecturer-line',
};

const CriteriaMeters = ({ id, items, tone = 'course', emptyNote }) => {
  const isEmpty = items.every(({ value }) => value == null);

  return (
    <section aria-labelledby={id}>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 sm:mb-4">
        <h2 id={id} className="text-xl font-bold text-slate-900 sm:text-2xl">
          איך הסטודנטים דירגו
        </h2>
        {isEmpty && <p className="text-sm text-muted">{emptyNote}</p>}
      </div>
      <Card padding="lg">
        <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-5">
          {items.map(({ label, value }) => {
            const hasValue = value != null && !Number.isNaN(Number(value));
            return (
              <div key={label} className="flex flex-col justify-between">
                <div className="flex items-baseline justify-between gap-3 sm:flex-col sm:items-start sm:gap-1">
                  <dt className="text-sm text-slate-700 sm:text-base">{label}</dt>
                  <dd
                    className={`text-lg font-bold leading-tight tabular-nums sm:text-3xl ${hasValue ? 'text-slate-900' : 'text-slate-400'}`}
                  >
                    {hasValue ? Number(value).toFixed(1) : <span aria-label="אין נתון">–</span>}
                  </dd>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
                  {hasValue && (
                    <div
                      className={`h-full rounded-full ${TONES[tone] || TONES.course}`}
                      style={{ width: `${(Number(value) / 5) * 100}%` }}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </dl>
      </Card>
    </section>
  );
};

export default CriteriaMeters;
