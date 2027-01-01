import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import RatingBadge from './RatingBadge';

// CourseRow — one course as a full-width link inside a list card.
const CourseRow = ({ course, onClick }) => {
  const facts = [course.department, course.courseNumber, course.credits != null && `${course.credits} נק״ז`].filter(Boolean);

  return (
    <Link
      to={`/course/${course.courseNumber}`}
      onClick={onClick}
      className="flex items-center gap-4 px-5 py-4 transition-colors duration-ui hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand sm:px-7"
    >
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-bold leading-snug text-slate-900">{course.title}</span>
        <span className="block text-sm text-muted">{facts.join(' · ')}</span>
      </span>
      <RatingBadge rating={course.averageRating} />
      <ChevronLeft className="h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
    </Link>
  );
};

export default CourseRow;
