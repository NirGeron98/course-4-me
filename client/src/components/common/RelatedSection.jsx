import React, { useMemo } from 'react';
import { apiFetch, useApi } from '../../hooks/useApi';
import { getLecturerDepartments, splitDepartments } from '../../utils/lecturerUtils';
import { byRating } from '../../utils/searchFilters';
import { getLecturerSlug } from '../../utils/slugUtils';
import CourseCard from './CourseCard';
import LecturerCard from './LecturerCard';

const COUNT = 4;

// RelatedSection — one full row of other courses or lecturers, so a page with
// little data of its own still leads somewhere. Prefers the departments of
// `item`, and falls back to the whole catalog when they cannot fill the row.
// Renders nothing until there is a full row to show.
// Props: type ("course" | "lecturer"), item (left out of the row), title.
const RelatedSection = ({ type, item, title }) => {
  const isLecturer = type === 'lecturer';
  const { data } = useApi(
    ({ signal }) => apiFetch(isLecturer ? '/api/lecturers' : '/api/courses', { signal }),
    [isLecturer]
  );

  const { visible, department } = useMemo(() => {
    const departmentsOf = (entry) =>
      isLecturer ? getLecturerDepartments(entry) : splitDepartments(entry?.department);
    const others = (Array.isArray(data) ? data : []).filter(({ _id }) => _id !== item?._id).sort(byRating);
    const own = departmentsOf(item).find(
      (name) => others.filter((entry) => departmentsOf(entry).includes(name)).length >= COUNT
    );
    return {
      department: own,
      visible: (own ? others.filter((entry) => departmentsOf(entry).includes(own)) : others).slice(0, COUNT),
    };
  }, [data, item, isLecturer]);

  if (visible.length < COUNT) return null;

  const noun = isLecturer ? 'מרצים' : 'קורסים';
  const headingId = `related-${type}-heading`;

  return (
    <section aria-labelledby={headingId}>
      <h2 id={headingId} className="mb-3 text-xl font-bold text-slate-900 sm:mb-4 sm:text-2xl">
        {title || (department ? `עוד ${noun} ב${department}` : `עוד ${noun} במערכת`)}
      </h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
        {visible.map((entry) =>
          isLecturer ? (
            <LecturerCard key={entry._id} lecturer={entry} to={`/lecturer/${getLecturerSlug(entry)}`} />
          ) : (
            <CourseCard key={entry._id} course={entry} to={`/course/${entry.courseNumber}`} />
          )
        )}
      </div>
    </section>
  );
};

export default RelatedSection;
