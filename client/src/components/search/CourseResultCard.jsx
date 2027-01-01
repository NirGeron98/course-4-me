import React from 'react';
import { Check, Scale } from 'lucide-react';
import Button from '../common/Button';
import CardTop, { CARD_SHELL } from '../common/CardTop';
import RatingBadge from '../common/RatingBadge';

const MAX_LECTURERS = 3;

const CourseResultCard = ({ course, onSelect, isCompared, compareDisabled, onToggleCompare }) => {
  if (!course) return null;

  const department = [].concat(course.department || []).join(', ');
  const facts = [department, course.courseNumber].filter(Boolean).join(' · ');
  const lecturers = (course.lecturers || [])
    .map((lecturer) => (typeof lecturer === 'object' ? lecturer?.name : lecturer))
    .filter(Boolean);
  const hiddenLecturers = lecturers.length - MAX_LECTURERS;

  return (
    <article className={`${CARD_SHELL} hover:border-brand-line`}>
      <CardTop className="!flex-none sm:min-h-[8.5rem]">
      <div className="mb-2 flex justify-between gap-3 text-sm text-slate-700">
        <span className="truncate">{facts}</span>
        {course.credits && <span className="shrink-0">{course.credits} נק"ז</span>}
      </div>
      <h3 className="text-xl font-bold leading-snug text-slate-900">{course.title || 'שם קורס לא זמין'}</h3>
      {lecturers.length > 0 && (
        <p className="mt-1 text-sm text-slate-700">
          {lecturers.slice(0, MAX_LECTURERS).join(', ')}
          {hiddenLecturers > 0 && ` ועוד ${hiddenLecturers}`}
        </p>
      )}
      </CardTop>

      <div className="flex flex-1 flex-col p-5">
      {course.description && (
        <p className="mb-2 line-clamp-2 text-sm leading-relaxed text-slate-700">{course.description}</p>
      )}
      {course.prerequisites && (
        <p className="line-clamp-1 text-sm text-slate-700">
          <span className="font-medium">דרישות קדם:</span> {course.prerequisites}
        </p>
      )}

      <div className="mt-auto pt-2">
        <div className="mb-4">
          <RatingBadge rating={course.averageRating} count={course.ratingsCount} size="lg" />
        </div>
        <div className="flex gap-2">
          <Button onClick={onSelect} variant="soft" className="flex-1">
            לעמוד הקורס
          </Button>
          <Button
            variant={isCompared ? 'primary' : 'secondary'}
            leftIcon={isCompared ? Check : Scale}
            aria-pressed={isCompared}
            disabled={compareDisabled}
            onClick={onToggleCompare}
          >
            {isCompared ? 'בהשוואה' : 'השווה'}
          </Button>
        </div>
      </div>
      </div>
    </article>
  );
};

export default CourseResultCard;
