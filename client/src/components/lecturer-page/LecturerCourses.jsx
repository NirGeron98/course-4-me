import React, { useState } from 'react';
import CourseCard from '../common/CourseCard';
import Button from '../common/Button';

const INITIAL_COUNT = 4;

// LecturerCourses — the courses this lecturer teaches.
const LecturerCourses = ({ courses }) => {
    const [showAll, setShowAll] = useState(false);
    if (courses.length === 0) return null;

    const visible = showAll ? courses : courses.slice(0, INITIAL_COUNT);

    return (
        <section aria-labelledby="lecturer-courses-heading">
            <h2 id="lecturer-courses-heading" className="mb-3 text-xl font-bold text-slate-900 sm:mb-4 sm:text-2xl">
                קורסים בהוראת המרצה
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                {visible.map((course) => (
                    <CourseCard key={course._id} course={course} to={`/course/${course.courseNumber}`} />
                ))}
            </div>
            {courses.length > INITIAL_COUNT && !showAll && (
                <Button variant="secondary" className="mt-4" onClick={() => setShowAll(true)}>
                    הצג עוד {courses.length - INITIAL_COUNT} קורסים
                </Button>
            )}
        </section>
    );
};

export default LecturerCourses;
