import React from 'react';
import { Heart } from 'lucide-react';
import EmptyState from '../common/EmptyState';
import CourseCard from '../common/CourseCard';
import CarouselSection from './CarouselSection';

const TrackedCoursesList = ({
  trackedCourses,
  visibleCourses,
  visibleCount,
  carouselIndex,
  onPrev,
  onNext,
  onCourseClick,
  emptyActionLabel,
  onEmptyAction,
}) => (
  <CarouselSection
    id="tracked-courses-heading"
    title="הקורסים שלי"
    total={trackedCourses.length}
    visibleCount={visibleCount}
    index={carouselIndex}
    onPrev={onPrev}
    onNext={onNext}
    allHref="/tracked-courses"
    empty={
      <EmptyState
        icon={Heart}
        title="עדיין אין קורסים במעקב"
        description="הוסף קורסים למעקב כדי לראות אותם כאן ולקבל עדכונים."
        actionLabel={emptyActionLabel}
        onAction={onEmptyAction}
      />
    }
  >
    {visibleCourses
      .filter((tracked) => tracked?.course)
      .map((tracked) => (
        <CourseCard
          key={tracked.course._id}
          course={tracked.course}
          onClick={() => onCourseClick(tracked)}
          highlighted
        />
      ))}
  </CarouselSection>
);

export default TrackedCoursesList;
