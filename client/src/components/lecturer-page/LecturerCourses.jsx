import React, { useState } from 'react';
import Button from '../common/Button';
import Card from '../common/Card';
import CourseRow from '../common/CourseRow';

const INITIAL_COUNT = 4;

// LecturerCourses — the courses this lecturer teaches, one full-width row each.
const LecturerCourses = ({ courses }) => {
    const [showAll, setShowAll] = useState(false);
    if (courses.length === 0) return null;

    const visible = showAll ? courses : courses.slice(0, INITIAL_COUNT);

    return (
        <section aria-labelledby="lecturer-courses-heading">
            <h2 id="lecturer-courses-heading" className="mb-3 text-xl font-bold text-slate-900 sm:mb-4 sm:text-2xl">
                קורסים בהוראת המרצה ({courses.length})
            </h2>
            <Card padding="none" className="divide-y divide-slate-200 overflow-hidden">
                {visible.map((course) => (
                    <CourseRow key={course._id} course={course} />
                ))}
            </Card>
            {courses.length > INITIAL_COUNT && !showAll && (
                <Button variant="secondary" className="mt-4" onClick={() => setShowAll(true)}>
                    הצג עוד {courses.length - INITIAL_COUNT} קורסים
                </Button>
            )}
        </section>
    );
};

export default LecturerCourses;
