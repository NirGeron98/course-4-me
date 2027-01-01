import React from 'react';
import { BookOpen } from 'lucide-react';
import EmptyState from '../common/EmptyState';
import CourseCard from '../common/CourseCard';
import CarouselSection from './CarouselSection';

const CourseCarousel = ({
  courses,
  visibleCourses,
  visibleCount,
  carouselIndex,
  onPrev,
  onNext,
  onCourseClick,
}) => (
  <CarouselSection
    id="courses-system-heading"
    title="קורסים במערכת"
    total={courses.length}
    visibleCount={visibleCount}
    index={carouselIndex}
    onPrev={onPrev}
    onNext={onNext}
    allHref="/search"
    empty={
      <EmptyState
        icon={BookOpen}
        title="אין קורסים להצגה"
        description="קורסים יופיעו כאן כאשר ייטענו ממערכת."
      />
    }
  >
    {visibleCourses.map((course) => (
      <CourseCard key={course._id} course={course} onClick={() => onCourseClick(course)} />
    ))}
  </CarouselSection>
);

export default CourseCarousel;
