import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import RatingBadge from './RatingBadge';

const namesOf = (lecturers, max = 2) => {
  const names = (Array.isArray(lecturers) ? lecturers : [])
    .map((lecturer) => (typeof lecturer === 'string' ? lecturer : lecturer?.name))
    .filter(Boolean);
  const rest = names.length - max;
  return names.slice(0, max).join(', ') + (rest > 0 ? ` ועוד ${rest}` : '');
};

// CourseCard — compact course tile. `highlighted` fills it with the brand
// green (the visitor's own courses). Renders a link when `to` is given and a
// button otherwise.
const CourseCard = ({ course, to, onClick, highlighted = false }) => {
  const Tag = to ? Link : 'button';
  const secondary = highlighted ? 'text-hero-soft' : 'text-muted';
  const lecturers = namesOf(course.lecturers);
  const rating = Number(course.averageRating);

  return (
    <Tag
      {...(to ? { to } : { type: 'button', onClick })}
      className={`flex min-h-[10.5rem] w-full flex-col justify-between gap-4 rounded-card-lg border p-5 text-right transition-all duration-ui ease-ui hover:-translate-y-0.5 hover:shadow-card-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transform-none sm:min-h-[12rem] ${
        highlighted
          ? 'border-transparent bg-hero text-white'
          : 'border-slate-200 bg-surface-raised text-slate-900 hover:border-slate-300'
      }`}
    >
      <span className="block w-full">
        <span className={`mb-2 flex justify-between gap-3 text-sm ${secondary}`}>
          <span className="truncate">{course.department || course.courseNumber}</span>
          {course.credits != null && <span className="shrink-0">{course.credits} נק״ז</span>}
        </span>
        <span className="line-clamp-2 text-balance text-xl font-bold leading-snug">{course.title}</span>
        {lecturers && <span className={`mt-1 block truncate text-sm ${secondary}`}>{lecturers}</span>}
      </span>
      <span className="flex w-full items-center justify-between gap-3">
        {highlighted && rating ? (
          <span className="flex items-center gap-1.5 text-2xl font-bold leading-none tabular-nums">
            <span className="sr-only">דירוג</span>
            {rating.toFixed(1)}
            <Star className="h-[1.125rem] w-[1.125rem] fill-lime text-lime" aria-hidden="true" />
          </span>
        ) : (
          <RatingBadge rating={rating} size="lg" className={highlighted ? '!text-hero-soft' : ''} />
        )}
        {course.ratingsCount > 0 && <span className={`text-sm ${secondary}`}>{course.ratingsCount} ביקורות</span>}
      </span>
    </Tag>
  );
};

export default CourseCard;
