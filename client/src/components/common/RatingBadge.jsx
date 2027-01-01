import React from 'react';
import { Star } from 'lucide-react';

// RatingBadge — "4.2 ★" chip. Its color tells a good rating (4 and up) from a
// middling (3 and up) and a low one. Pass `count` to show the number of
// reviews next to it.
const SIZES = {
  sm: 'gap-1 px-2 py-0.5 text-sm',
  md: 'gap-1.5 px-2.5 py-1 text-base',
  lg: 'gap-1.5 px-3 py-1 text-xl',
};

const toneFor = (value) => {
  if (value >= 4) return 'bg-score-high text-score-high-ink';
  if (value >= 3) return 'bg-score-mid text-score-mid-ink';
  return 'bg-score-low text-score-low-ink';
};

const RatingBadge = ({ rating, count = 0, size = 'md', className = '' }) => {
  // Rounded first, so a chip that reads 3.0 never gets the color of 2.97.
  const value = Math.round(Number(rating) * 10) / 10;

  if (!value) {
    return (
      <span
        className={`inline-flex shrink-0 items-center rounded-button bg-slate-100 font-medium text-muted ${SIZES[size] || SIZES.md} !text-sm ${size === 'lg' ? 'min-h-[2.25rem]' : ''} ${className}`.trim()}
      >
        <Star className="h-3.5 w-3.5" aria-hidden="true" />
        טרם דורג
      </span>
    );
  }

  return (
    <span className={`inline-flex shrink-0 items-center gap-2 ${className}`.trim()}>
      <span
        className={`inline-flex items-center rounded-button font-bold tabular-nums ${toneFor(value)} ${SIZES[size] || SIZES.md}`}
      >
        <span className="sr-only">דירוג</span>
        {value.toFixed(1)}
        <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
      </span>
      {count > 0 && <span className="text-sm text-muted">{count} ביקורות</span>}
    </span>
  );
};

export default RatingBadge;
