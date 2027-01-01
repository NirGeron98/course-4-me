import React from 'react';
import { Star } from 'lucide-react';

// RatingBadge — compact "★ 4.2 (12)" chip for course and lecturer cards.
const RatingBadge = ({ rating, count = 0, className = '' }) => {
  const value = Number(rating);

  if (!value) {
    return (
      <span className={`inline-flex items-center rounded-full bg-white/70 px-2 py-1 text-xs text-muted ${className}`.trim()}>
        אין דירוג עדיין
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-1 rounded-full bg-white/80 px-2 py-1 text-xs font-semibold text-slate-800 ${className}`.trim()}>
      <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" aria-hidden="true" />
      <span className="sr-only">דירוג</span>
      {value.toFixed(1)}
      {count > 0 && (
        <span className="font-normal text-muted">
          ({count}<span className="sr-only"> ביקורות</span>)
        </span>
      )}
    </span>
  );
};

export default RatingBadge;
