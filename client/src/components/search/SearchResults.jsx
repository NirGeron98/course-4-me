import React, { useEffect, useState } from 'react';
import { AlertCircle, SearchX } from 'lucide-react';
import CourseResultCard from './CourseResultCard';
import LecturerResultCard from './LecturerResultCard';
import EmptyState from '../common/EmptyState';
import Select from '../common/Select';
import Button from '../common/Button';
import { MAX_COMPARED_COURSES } from '../../utils/courseComparison';
import { SkeletonResultGrid } from '../common/Skeleton';

const PAGE_SIZE = 30;

const SearchResults = ({
  searchType,
  results,
  loading,
  error,
  onRetry,
  sortBy,
  onSortChange,
  onCourseSelect,
  onLecturerSelect,
  comparedCourses,
  onToggleCompare
}) => {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // A new search starts again from the first page of results.
  useEffect(() => setVisibleCount(PAGE_SIZE), [results]);

  if (loading) {
    return (
      <div role="status">
        <p className="sr-only">
          מחפש {searchType === 'courses' ? 'קורסים' : 'מרצים'} עבורך
        </p>
        <SkeletonResultGrid count={4} />
      </div>
    );
  }

  if (error) {
    return (
      <EmptyState
        icon={AlertCircle}
        title="לא הצלחנו לטעון את הנתונים"
        description={error}
        actionLabel="נסה שוב"
        onAction={onRetry}
      />
    );
  }

  if (results.length === 0) {
    return (
      <EmptyState
        icon={SearchX}
        title="לא נמצאו תוצאות"
        description="נסה לשנות את הפילטרים או להשתמש במילות חיפוש אחרות. טיפ: נסה חיפוש רחב יותר או בדוק את הכתיב."
      />
    );
  }

  return (
    <section aria-label="תוצאות חיפוש">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl" role="status">
          נמצאו {results.length} {searchType === 'courses' ? 'קורסים' : 'מרצים'}
        </h2>
        <Select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          aria-label="מיון תוצאות"
          fullWidth={false}
        >
          <option value="rating">דירוג גבוה</option>
          <option value="reviews">הכי הרבה ביקורות</option>
          <option value="name">לפי א-ב</option>
        </Select>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {results.slice(0, visibleCount).map((item) => (
          searchType === 'courses' ? (
            <CourseResultCard
              key={item._id}
              course={item}
              onSelect={() => onCourseSelect(item)}
              isCompared={comparedCourses.includes(item)}
              compareDisabled={
                comparedCourses.length >= MAX_COMPARED_COURSES && !comparedCourses.includes(item)
              }
              onToggleCompare={() => onToggleCompare(item)}
            />
          ) : (
            <LecturerResultCard
              key={item._id}
              lecturer={item}
              onSelect={() => onLecturerSelect(item)}
            />
          )
        ))}
      </div>

      {results.length > visibleCount && (
        <div className="mt-6 flex justify-center">
          <Button variant="secondary" size="lg" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
            הצג עוד ({results.length - visibleCount})
          </Button>
        </div>
      )}
    </section>
  );
};

export default SearchResults;
