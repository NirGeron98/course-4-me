import React from 'react';
import { Star } from 'lucide-react';

// Building blocks shared by the course and lecturer preview dialogs.

// Rating line inside the colored dialog header.
export const PreviewScore = ({ rating, count = 0, tone = 'course' }) => {
  const value = Number(rating);
  if (!value) {
    return (
      <p className="mt-4 flex items-center gap-2 font-semibold">
        <Star className="h-5 w-5" aria-hidden="true" />
        טרם דורג
      </p>
    );
  }
  return (
    <p className="mt-4 flex items-center gap-2">
      <span className="sr-only">דירוג</span>
      <span className="text-4xl font-extrabold leading-none tabular-nums">{value.toFixed(1)}</span>
      <Star
        className={`h-6 w-6 fill-current ${tone === 'lecturer' ? 'text-accent-lecturer' : 'text-lime'}`}
        aria-hidden="true"
      />
      {count > 0 && <span className="mr-1 text-sm">לפי {count} ביקורות</span>}
    </p>
  );
};

// Equal tiles with one fact each; empty facts are left out.
export const PreviewFacts = ({ items }) => {
  const visible = items.filter(({ value }) => value != null && value !== '');
  return (
    <dl className="flex flex-wrap gap-2.5">
      {visible.map(({ label, value, dir }) => (
        <div key={label} className={`flex-1 rounded-card bg-surface-sunken px-4 py-3 ${dir ? 'min-w-[16rem]' : 'min-w-[8.5rem]'}`}>
          <dt className="text-sm text-muted">{label}</dt>
          <dd className="mt-0.5 break-words font-bold text-slate-900">
            {dir ? <bdi dir={dir}>{value}</bdi> : value}
          </dd>
        </div>
      ))}
    </dl>
  );
};

export const PreviewSection = ({ title, children }) => (
  <section className="mt-6">
    <h3 className="mb-2 text-lg font-bold text-slate-900">{title}</h3>
    {children}
  </section>
);
