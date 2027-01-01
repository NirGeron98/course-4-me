import React from 'react';

const CourseDescription = ({ course }) => (
    <section aria-labelledby="course-about-heading">
        <h2 id="course-about-heading" className="mb-3 text-xl font-bold text-slate-900 sm:text-2xl">
            על הקורס
        </h2>
        {course.description ? (
            <p className="max-w-[75ch] whitespace-pre-line leading-relaxed text-slate-700 sm:text-[1.0625rem]">
                {course.description}
            </p>
        ) : (
            <p className="text-muted">אין תיאור זמין לקורס זה</p>
        )}
        {course.prerequisites && (
            <p className="mt-4 text-slate-700">
                <span className="font-bold text-slate-900">דרישות קדם: </span>
                {course.prerequisites}
            </p>
        )}
    </section>
);

export default CourseDescription;
