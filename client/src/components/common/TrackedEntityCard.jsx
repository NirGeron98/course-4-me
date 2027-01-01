import React from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import RatingBadge from './RatingBadge';

// TrackedEntityCard — card shell for the tracked courses and tracked lecturers
// pages. The whole card is a router <Link>; the remove button stops
// propagation and prevents default so it never triggers navigation.
// Props:
//  - to: router destination
//  - accent: "course" | "lecturer"
//  - leading: optional node before the title (lecturer initials)
//  - eyebrow: small line above the title
//  - title, meta: entity name and the node under it
//  - rating, ratingsCount: shown at the bottom of the card
//  - onRemove / removeLabel: remove button handler and aria-label
//  - footerNote: small trailing text (e.g. institution name)
//  - children: card body (description, etc.)
const ACCENTS = {
  course: 'hover:border-brand-line focus-visible:ring-brand',
  lecturer: 'hover:border-lecturer-line focus-visible:ring-accent-lecturer',
};

const TrackedEntityCard = ({
  to,
  accent = 'course',
  leading,
  eyebrow,
  title,
  meta,
  rating,
  ratingsCount = 0,
  onRemove,
  removeLabel,
  footerNote,
  children,
}) => {
  const handleRemove = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onRemove();
  };

  return (
    <Link
      to={to}
      className={`flex h-full flex-col rounded-card-lg border border-slate-200 bg-surface-raised p-5 transition-all duration-ui ease-ui hover:-translate-y-0.5 hover:shadow-card-hover focus:outline-none focus-visible:ring-2 motion-reduce:transform-none ${ACCENTS[accent] || ACCENTS.course}`}
    >
      <div className="flex items-start gap-3.5">
        {leading}
        <div className="min-w-0 flex-1">
          {eyebrow && <p className="mb-1 truncate text-sm text-muted">{eyebrow}</p>}
          <h3 className="line-clamp-2 text-xl font-bold leading-snug text-slate-900">{title}</h3>
          {meta}
        </div>
        <button
          type="button"
          onClick={handleRemove}
          className="-ml-2 -mt-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-button text-slate-500 transition-colors duration-ui hover:bg-danger-soft hover:text-danger focus:outline-none focus-visible:ring-2 focus-visible:ring-danger"
          title={removeLabel}
          aria-label={removeLabel}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {children}

      <div className="mt-auto flex items-center justify-between gap-3 pt-4">
        <RatingBadge rating={rating} count={ratingsCount} size="lg" />
        {footerNote && <span className="truncate text-sm text-muted">{footerNote}</span>}
      </div>
    </Link>
  );
};

export default TrackedEntityCard;
