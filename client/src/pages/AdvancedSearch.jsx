import React, { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import SearchTypeToggle from '../components/search/SearchTypeToggle';
import SearchFilters from '../components/search/SearchFilters';
import CompareBar from '../components/search/CompareBar';
import SearchResults from '../components/search/SearchResults';
import CourseDetailsModal from '../components/tracked-courses/CourseDetailsModal';
import PageLayout from '../components/common/PageLayout';
import PageHero from '../components/common/PageHero';
import { apiFetch, useApi } from '../hooks/useApi';
import { getLecturerSlug } from '../utils/slugUtils';
import {
  EMPTY_COURSE_FILTERS,
  EMPTY_LECTURER_FILTERS,
  searchCourses,
  searchLecturers,
} from '../utils/searchFilters';

const EMPTY_LIST = [];

// The course and lecturer lists are loaded once; every filter change then runs
// in the browser, so results update while typing.
const AdvancedSearch = () => {
  const navigate = useNavigate();
  // The home screen links here with ?q= or ?type=lecturers.
  const [searchParams] = useSearchParams();
  const [searchType, setSearchType] = useState(
    searchParams.get('type') === 'lecturers' ? 'lecturers' : 'courses'
  );
  const [courseFilters, setCourseFilters] = useState(() => ({
    ...EMPTY_COURSE_FILTERS,
    searchTerm: searchParams.get('q') || '',
  }));
  const [lecturerFilters, setLecturerFilters] = useState(() => ({
    ...EMPTY_LECTURER_FILTERS,
    searchTerm: searchParams.get('q') || '',
  }));
  const [sortBy, setSortBy] = useState('rating');
  const [comparedCourses, setComparedCourses] = useState(EMPTY_LIST);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const coursesApi = useApi(({ signal }) => apiFetch('/api/courses', { signal }), []);
  const lecturersApi = useApi(({ signal }) => apiFetch('/api/lecturers', { signal }), []);
  const departmentsApi = useApi(({ signal }) => apiFetch('/api/departments', { signal }), []);

  const courses = coursesApi.data || EMPTY_LIST;
  const lecturers = lecturersApi.data || EMPTY_LIST;

  const isCourses = searchType === 'courses';
  const filters = isCourses ? courseFilters : lecturerFilters;
  const activeApi = isCourses ? coursesApi : lecturersApi;

  useEffect(() => {
    document.title = 'חיפוש מתקדם - Course4Me';

    return () => {
      document.title = 'Course4Me';
    };
  }, []);

  const departments = useMemo(
    () => (departmentsApi.data || EMPTY_LIST).map((dept) => dept.name).sort(),
    [departmentsApi.data]
  );
  const institutions = useMemo(
    () =>
      [...new Set([...courses, ...lecturers].map((item) => item.academicInstitution))]
        .filter(Boolean)
        .sort(),
    [courses, lecturers]
  );

  // Deferred so typing stays smooth while a long result list re-renders.
  const deferredCourseFilters = useDeferredValue(courseFilters);
  const deferredLecturerFilters = useDeferredValue(lecturerFilters);
  const results = useMemo(
    () =>
      isCourses
        ? searchCourses(courses, deferredCourseFilters, sortBy)
        : searchLecturers(lecturers, deferredLecturerFilters, sortBy),
    [isCourses, courses, lecturers, deferredCourseFilters, deferredLecturerFilters, sortBy]
  );

  const handleFilterChange = (key, value) => {
    const setActiveFilters = isCourses ? setCourseFilters : setLecturerFilters;
    setActiveFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    if (isCourses) setCourseFilters(EMPTY_COURSE_FILTERS);
    else setLecturerFilters(EMPTY_LECTURER_FILTERS);
  };

  const toggleCompare = (course) =>
    setComparedCourses((prev) =>
      prev.includes(course) ? prev.filter((c) => c !== course) : [...prev, course]
    );

  const handleCourseSelect = (course) => {
    setSelectedCourse(course);
  };

  const handleLecturerSelect = (lecturer) => {
    navigate(`/lecturer/${getLecturerSlug(lecturer)}`);
  };

  return (
    <PageLayout
      header={
        <PageHero
          icon={Search}
          title="חיפוש מתקדם"
          subtitle="חפש קורסים ומרצים עם פילטרים מתקדמים"
        >
          <SearchTypeToggle searchType={searchType} onSearchTypeChange={setSearchType} />
        </PageHero>
      }
    >
      {/* Filters Section */}
      <SearchFilters
        searchType={searchType}
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={clearFilters}
        departments={departments}
        institutions={institutions}
        lecturers={lecturers}
      />

      {/* Results Section */}
      <SearchResults
        searchType={searchType}
        results={results}
        loading={activeApi.loading}
        error={activeApi.error}
        onRetry={activeApi.refetch}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onCourseSelect={handleCourseSelect}
        onLecturerSelect={handleLecturerSelect}
        comparedCourses={comparedCourses}
        onToggleCompare={toggleCompare}
      />

      <CompareBar courses={comparedCourses} onClear={() => setComparedCourses(EMPTY_LIST)} />

      {/* Course Details Modal */}
      {selectedCourse && (
        <CourseDetailsModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
        />
      )}
    </PageLayout>
  );
};

export default AdvancedSearch;