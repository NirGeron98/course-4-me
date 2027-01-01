import React from 'react';
import Initials from '../common/Initials';
import RatingBadge from '../common/RatingBadge';
import { getLecturerDepartments } from '../../utils/lecturerUtils';

const LecturerResultCard = ({ lecturer, onSelect }) => {
  if (!lecturer) return null;

  const departments = getLecturerDepartments(lecturer).join(', ');

  return (
    <button
      type="button"
      onClick={onSelect}
      className="flex h-full w-full flex-col rounded-card-lg border border-slate-200 bg-surface-raised p-5 text-right transition-all duration-ui ease-ui hover:-translate-y-0.5 hover:border-lecturer-line hover:shadow-card-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-lecturer motion-reduce:transform-none"
    >
      <span className="flex w-full items-center gap-3.5">
        <Initials name={lecturer.name} />
        <span className="min-w-0 flex-1">
          <span className="block text-xl font-bold leading-snug text-slate-900">{lecturer.name || 'שם לא זמין'}</span>
          {departments && <span className="block text-sm text-muted">{departments}</span>}
        </span>
      </span>
      {lecturer.bio && (
        <span className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-700">{lecturer.bio}</span>
      )}
      <span className="mt-auto flex w-full items-center justify-between gap-3 pt-4">
        <RatingBadge rating={lecturer.averageRating} count={lecturer.ratingsCount} size="lg" />
        {lecturer.email && (
          <span className="min-w-0 truncate text-sm text-muted" dir="ltr">{lecturer.email}</span>
        )}
      </span>
    </button>
  );
};

export default LecturerResultCard;
