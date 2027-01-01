import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import CardTop, { CARD_SHELL } from './CardTop';
import RatingBadge from './RatingBadge';

const namesOf = (lecturers, max = 2) => {
  const names = (Array.isArray(lecturers) ? lecturers : [])
    .map((lecturer) => (typeof lecturer === 'string' ? lecturer : lecturer?.name))
    .filter(Boolean);
  const rest = names.length - max;
  return names.slice(0, max).join(', ') + (rest > 0 ? ` ועוד ${rest}` : '');
};

const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface';

const Facts = ({ course, lecturers, secondary }) => (
  <>
    <span className={`mb-2 flex justify-between gap-3 text-sm ${secondary}`}>
      <span className="truncate">{course.department || course.courseNumber}</span>
      {course.credits != null && <span className="shrink-0">{course.credits} נק״ז</span>}
    </span>
    <span className="line-clamp-2 text-balance text-xl font-bold leading-snug">{course.title}</span>
    {lecturers && <span className={`mt-1 block truncate text-sm ${secondary}`}>{lecturers}</span>}
  </>
);

// CourseCard — compact course tile. `highlighted` fills it with the brand
// green (the visitor's own courses). Renders a link when `to` is given and a
// button otherwise.
const CourseCard = ({ course, to, onClick, highlighted = false }) => {
  const Tag = to ? Link : 'button';
  const target = to ? { to } : { type: 'button', onClick };
  const lecturers = namesOf(course.lecturers);
  const rating = Number(course.averageRating);

  if (highlighted) {
    return (
      <Tag
        {...target}
        className={`flex min-h-[10.5rem] w-full flex-col justify-between gap-4 rounded-card-lg bg-hero p-5 text-right text-white transition-all duration-ui ease-ui hover:-translate-y-0.5 hover:shadow-card-hover motion-reduce:transform-none sm:min-h-[12rem] ${FOCUS}`}
      >
        <span className="block w-full">
          <Facts course={course} lecturers={lecturers} secondary="text-hero-soft" />
        </span>
        <span className="flex w-full items-center justify-between gap-3">
          {rating ? (
            <span className="flex items-center gap-1.5 text-2xl font-bold leading-none tabular-nums">
              <span className="sr-only">דירוג</span>
              {rating.toFixed(1)}
              <Star className="h-[1.125rem] w-[1.125rem] fill-lime text-lime" aria-hidden="true" />
            </span>
          ) : (
            <span className="text-sm text-hero-soft">טרם דורג</span>
          )}
          {course.ratingsCount > 0 && <span className="text-sm text-hero-soft">{course.ratingsCount} ביקורות</span>}
        </span>
      </Tag>
    );
  }

  return (
    <Tag {...target} className={`${CARD_SHELL} hover:border-brand-line sm:min-h-[12rem] ${FOCUS}`}>
      <CardTop className="text-slate-900">
        <Facts course={course} lecturers={lecturers} secondary="text-slate-700" />
      </CardTop>
      <span className="flex w-full items-center justify-between gap-3 px-5 py-3.5">
        <RatingBadge rating={rating} size="lg" />
        {course.ratingsCount > 0 && <span className="text-sm text-muted">{course.ratingsCount} ביקורות</span>}
      </span>
    </Tag>
  );
};

export default CourseCard;
