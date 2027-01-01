import React, { useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, Scale, X } from 'lucide-react';
import AutocompleteInput from '../components/search/AutocompleteInput';
import EmptyState from '../components/common/EmptyState';
import PageHero from '../components/common/PageHero';
import PageLayout from '../components/common/PageLayout';
import { SkeletonSection } from '../components/common/Skeleton';
import { apiFetch, useApi } from '../hooks/useApi';
import {
  COMPARISON_CRITERIA,
  MAX_COMPARED_COURSES,
  averageCriteria,
  findBest,
  parseCourseNumbers,
} from '../utils/courseComparison';

const EMPTY_LIST = [];
const LABEL_CELL = 'bg-slate-50 px-2 py-3 text-right text-xs font-semibold text-slate-700 sm:px-4 sm:text-sm';
const VALUE_CELL = 'px-1.5 py-3 text-center text-xs text-slate-800 sm:px-4 sm:text-sm';

const CompareCourses = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const param = searchParams.get('courses');
  const numbers = useMemo(() => parseCourseNumbers(param), [param]);

  const coursesApi = useApi(({ signal }) => apiFetch('/api/courses', { signal }), []);
  const courses = coursesApi.data || EMPTY_LIST;

  const selected = useMemo(
    () =>
      numbers
        .map((number) => courses.find((c) => String(c.courseNumber) === number))
        .filter(Boolean),
    [numbers, courses]
  );
  const selectedIds = selected.map((c) => c._id).join(',');

  // { [courseId]: averages, or null when the course has no reviews }
  const averagesApi = useApi(
    async ({ signal }) => {
      if (!selectedIds) return {};
      const entries = await Promise.all(
        selectedIds.split(',').map(async (id) => [
          id,
          averageCriteria(await apiFetch(`/api/reviews/course/${id}`, { signal })),
        ])
      );
      return Object.fromEntries(entries);
    },
    [selectedIds]
  );
  const averages = averagesApi.data || {};

  useEffect(() => {
    document.title = 'השוואת קורסים - Course4Me';
    return () => {
      document.title = 'Course4Me';
    };
  }, []);

  const setNumbers = (next) =>
    setSearchParams(next.length ? { courses: next.join(',') } : {}, { replace: true });

  const addCourse = (number) => {
    if (number) setNumbers([...selected.map((c) => String(c.courseNumber)), number]);
  };
  const removeCourse = (course) =>
    setNumbers(
      selected.map((c) => String(c.courseNumber)).filter((n) => n !== String(course.courseNumber))
    );

  const options = courses
    .filter((course) => !selected.includes(course))
    .map((course) => ({
      id: String(course.courseNumber),
      name: `${course.title} (${course.courseNumber})`,
    }));

  const error = coursesApi.error || averagesApi.error;

  const renderTable = () => (
    <div className="overflow-hidden rounded-card-lg border border-slate-200 bg-white shadow-card">
      <table className="w-full table-fixed border-collapse">
        <caption className="sr-only">השוואה בין הקורסים שנבחרו</caption>
        <thead>
          <tr className="border-b border-slate-200 align-top">
            <th scope="col" className={`${LABEL_CELL} w-[4.75rem] sm:w-36`}>
              <span className="sr-only">מאפיין</span>
            </th>
            {selected.map((course) => (
              <th key={course._id} scope="col" className="px-1.5 py-3 text-center sm:px-4">
                <button
                  type="button"
                  onClick={() => removeCourse(course)}
                  aria-label={`הסר את ${course.title} מההשוואה`}
                  className="mb-1 inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors duration-ui hover:bg-danger-soft hover:text-danger focus:outline-none focus-visible:ring-2 focus-visible:ring-danger"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
                <Link
                  to={`/course/${course.courseNumber}`}
                  className="block break-words rounded-button text-sm font-bold text-brand-strong hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:text-base"
                >
                  {course.title}
                </Link>
                <span className="text-xs font-normal text-muted">{course.courseNumber}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {COMPARISON_CRITERIA.map(({ key, label, better }) => {
            const values = selected.map((c) => averages[c._id]?.[key] ?? null);
            const best = findBest(values, better);
            return (
              <tr key={key}>
                <th scope="row" className={LABEL_CELL}>{label}</th>
                {selected.map((course, i) => (
                  <td key={course._id} className={VALUE_CELL}>
                    {values[i] == null ? (
                      <span className="text-muted">{averagesApi.loading ? '...' : 'אין נתונים'}</span>
                    ) : (
                      <span
                        className={`inline-block rounded-full px-2.5 py-1 font-bold tabular-nums ${
                          best[i] ? 'bg-brand-soft text-brand-strong' : ''
                        }`}
                      >
                        {values[i].toFixed(1)}
                        {best[i] && <span className="sr-only"> הטוב ביותר</span>}
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            );
          })}
          <tr>
            <th scope="row" className={LABEL_CELL}>ביקורות</th>
            {selected.map((c) => <td key={c._id} className={VALUE_CELL}>{c.ratingsCount || 0}</td>)}
          </tr>
          <tr>
            <th scope="row" className={LABEL_CELL}>נק"ז</th>
            {selected.map((c) => <td key={c._id} className={VALUE_CELL}>{c.credits}</td>)}
          </tr>
          <tr>
            <th scope="row" className={LABEL_CELL}>מרצים</th>
            {selected.map((c) => (
              <td key={c._id} className={`${VALUE_CELL} break-words`}>
                {(c.lecturers || []).map((l) => l?.name).filter(Boolean).join(', ') || 'לא צוין'}
              </td>
            ))}
          </tr>
          <tr>
            <th scope="row" className={LABEL_CELL}>דרישות קדם</th>
            {selected.map((c) => (
              <td key={c._id} className={`${VALUE_CELL} break-words`}>{c.prerequisites || 'אין'}</td>
            ))}
          </tr>
        </tbody>
      </table>
      <p className="border-t border-slate-100 px-4 py-3 text-xs text-muted">
        הציונים הם ממוצע ביקורות הסטודנטים, מ-1 עד 5. בירוק: הציון הגבוה ביותר, ובקושי ובהשקעה הנמוך ביותר.
      </p>
    </div>
  );

  const renderContent = () => {
    if (error) {
      return (
        <EmptyState
          icon={AlertCircle}
          title="לא הצלחנו לטעון את ההשוואה"
          description={error}
          actionLabel="נסה שוב"
          onAction={coursesApi.error ? coursesApi.refetch : averagesApi.refetch}
        />
      );
    }
    if (coursesApi.loading) return <SkeletonSection />;
    if (selected.length === 0) {
      return (
        <EmptyState
          icon={Scale}
          title="עוד לא נבחרו קורסים"
          description={`בחרו עד ${MAX_COMPARED_COURSES} קורסים כדי לראות אותם זה לצד זה.`}
        />
      );
    }
    return renderTable();
  };

  return (
    <PageLayout
      accent="emerald"
      header={
        <PageHero
          icon={Scale}
          title="השוואת קורסים"
          subtitle="קושי, השקעה, עניין והמלצה זה לצד זה"
          color="course"
        />
      }
    >
      {!coursesApi.loading && !coursesApi.error && selected.length < MAX_COMPARED_COURSES && (
        <div className="mx-auto max-w-xl">
          <AutocompleteInput
            key={selectedIds}
            options={options}
            value=""
            onChange={addCourse}
            placeholder={selected.length ? 'הוסף קורס להשוואה...' : 'בחר קורס ראשון...'}
          />
        </div>
      )}
      {renderContent()}
    </PageLayout>
  );
};

export default CompareCourses;
