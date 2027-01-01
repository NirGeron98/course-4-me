import React from 'react';
import { Link } from 'react-router-dom';
import { getLecturerDepartments } from '../../utils/lecturerUtils';
import CardTop, { CARD_SHELL } from './CardTop';
import Initials from './Initials';
import RatingBadge from './RatingBadge';

// LecturerCard — lecturer tile, the purple counterpart of CourseCard. Renders a
// link when `to` is given and a button otherwise.
const LecturerCard = ({ lecturer, to, onClick }) => {
  const Tag = to ? Link : 'button';
  const departments = getLecturerDepartments(lecturer).join(', ');

  return (
    <Tag
      {...(to ? { to } : { type: 'button', onClick })}
      className={`${CARD_SHELL} hover:border-lecturer-line focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-lecturer focus-visible:ring-offset-2 focus-visible:ring-offset-surface`}
    >
      <CardTop tone="lecturer" className="!flex items-center gap-3.5">
        <Initials name={lecturer.name} solid />
        <span className="min-w-0 flex-1">
          <span className="line-clamp-2 text-lg font-bold leading-snug text-slate-900">{lecturer.name || 'שם לא זמין'}</span>
          {departments && <span className="mt-0.5 block truncate text-sm text-slate-700">{departments}</span>}
        </span>
      </CardTop>
      <span className="flex w-full items-center justify-between gap-3 px-5 py-3.5">
        <RatingBadge rating={lecturer.averageRating} size="lg" />
        {lecturer.ratingsCount > 0 && <span className="text-sm text-muted">{lecturer.ratingsCount} ביקורות</span>}
      </span>
    </Tag>
  );
};

export default LecturerCard;
