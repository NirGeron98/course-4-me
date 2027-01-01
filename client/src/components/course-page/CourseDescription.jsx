import React from 'react';
import Card from '../common/Card';

const CourseDescription = ({ course }) => {
    const { description, prerequisites } = course;
    if (!description && !prerequisites) return null;

    return (
        <section aria-labelledby="course-about-heading">
            <h2 id="course-about-heading" className="mb-3 text-xl font-bold text-slate-900 sm:mb-4 sm:text-2xl">
                על הקורס
            </h2>
            <Card padding="lg" className="flex flex-col gap-6 lg:flex-row lg:gap-10">
                {description && (
                    <p className="min-w-0 flex-1 whitespace-pre-line leading-relaxed text-slate-700 sm:text-[1.0625rem]">
                        {description}
                    </p>
                )}
                {prerequisites && (
                    <div className={description ? 'shrink-0 lg:w-72' : ''}>
                        <h3 className="font-bold text-slate-900">דרישות קדם</h3>
                        <p className="mt-1 text-slate-700">{prerequisites}</p>
                    </div>
                )}
            </Card>
        </section>
    );
};

export default CourseDescription;
