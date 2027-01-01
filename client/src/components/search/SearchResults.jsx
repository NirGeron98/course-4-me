import React, { useEffect, useState } from 'react';
import { AlertCircle, SearchX, BookOpen, User } from 'lucide-react';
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
      <div className="bg-white rounded-card-lg shadow-card border border-gray-100 p-4 sm:p-6" role="status">
        <p className="sr-only">
          מחפש {searchType === 'courses' ? 'קורסים' : 'מרצים'} עבורך
        </p>
        <SkeletonResultGrid count={4} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-card-lg shadow-card border border-gray-100 p-6 sm:p-8">
        <EmptyState
          icon={AlertCircle}
          title="לא הצלחנו לטעון את הנתונים"
          description={error}
          actionLabel="נסה שוב"
          onAction={onRetry}
        />
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="bg-white rounded-card-lg shadow-card border border-gray-100 p-6 sm:p-8">
        <EmptyState
          icon={SearchX}
          title="לא נמצאו תוצאות"
          description="נסה לשנות את הפילטרים או להשתמש במילות חיפוש אחרות. טיפ: נסה חיפוש רחב יותר או בדוק את הכתיב."
        />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-card-lg shadow-card border border-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 rounded-t-card-lg">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {searchType === 'courses' ? (
              <div className="bg-blue-100 rounded-full p-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
              </div>
            ) : (
              <div className="bg-purple-100 rounded-full p-2">
                <User className="w-5 h-5 text-purple-600" />
              </div>
            )}
            <div>
              <h3 className="font-semibold text-gray-800 text-base sm:text-lg">
                תוצאות
              </h3>
              <p className="text-xs sm:text-sm text-gray-600" role="status">
                נמצאו {results.length} {searchType === 'courses' ? 'קורסים' : 'מרצים'}
              </p>
            </div>
          </div>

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
      </div>

      {/* Results Grid */}
      <div className="p-4 sm:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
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
            <Button variant="secondary" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
              הצג עוד ({results.length - visibleCount})
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;