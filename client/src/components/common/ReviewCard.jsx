import React from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import RatingBadge from './RatingBadge';

// ReviewCard — shared card for course and lecturer reviews.
// Props:
//  - review: the review object (used for name/date/anonymous fields)
//  - contextLabel: text under the reviewer (lecturer name / course title)
//  - overallRating: number 0-5 shown as a score chip
//  - ratings: [{ label, value }] per criterion
//  - accent: "course" (green) | "lecturer" (purple)
//  - canEdit / canDelete + onEdit / onDelete: action visibility and handlers
//  - deleteTitle: tooltip/aria-label for the delete button
const getDisplayName = (review) => {
  if (review.isAnonymous === true) return 'משתמש אנונימי';
  return review.user?.fullName || 'משתמש אנונימי';
};

const ICON_BUTTON =
  'flex h-10 w-10 items-center justify-center rounded-button text-slate-500 transition-colors duration-ui focus:outline-none focus-visible:ring-2';

const ReviewCard = ({
  review,
  contextLabel,
  overallRating = 0,
  ratings = [],
  accent = 'course',
  canEdit = false,
  canDelete = false,
  onEdit,
  onDelete,
  deleteTitle = 'מחק ביקורת',
}) => {
  const editHover =
    accent === 'lecturer'
      ? 'hover:bg-accent-lecturer-tint hover:text-purple-ink focus-visible:ring-accent-lecturer'
      : 'hover:bg-brand-tint hover:text-brand focus-visible:ring-brand';
  const details = [contextLabel, new Date(review.createdAt).toLocaleDateString('he-IL')].filter(Boolean);

  return (
    <article className="rounded-card-lg border border-slate-200 bg-surface-raised p-4 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-bold text-slate-900">{getDisplayName(review)}</p>
          <p className="text-sm text-muted">{details.join(' · ')}</p>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {canEdit && (
            <button type="button" onClick={onEdit} className={`${ICON_BUTTON} ${editHover}`} title="ערוך ביקורת" aria-label="ערוך ביקורת">
              <Pencil className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
            </button>
          )}
          {canDelete && (
            <button
              type="button"
              onClick={onDelete}
              className={`${ICON_BUTTON} hover:bg-danger-soft hover:text-danger focus-visible:ring-danger`}
              title={deleteTitle}
              aria-label={deleteTitle}
            >
              <Trash2 className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
            </button>
          )}
          <RatingBadge rating={overallRating} className="mr-1" />
        </div>
      </div>

      <p
        className={`mt-3 max-w-[75ch] whitespace-pre-line break-words leading-relaxed ${review.comment ? 'text-slate-800' : 'text-muted'}`}
      >
        {review.comment || 'דירוג ללא הערה כתובה'}
      </p>

      {ratings.length > 0 && (
        <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 border-t border-slate-200 pt-3 text-sm sm:justify-between">
          {ratings.map(({ label, value }) => (
            <div key={label} className="flex items-baseline gap-1.5">
              <dt className="text-muted">{label}</dt>
              <dd className="font-bold tabular-nums text-slate-900" aria-label={`${value} מתוך 5`}>
                {value}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  );
};

export { getDisplayName };
export default ReviewCard;
