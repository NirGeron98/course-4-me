import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { getLecturerSlug } from '../../utils/slugUtils';
import Banner, { BannerNoScore, BannerScore } from '../common/Banner';
import Initials from '../common/Initials';
import Modal from '../common/Modal';

const MAX_LECTURERS = 4;
const LINK_CLASS =
    'rounded font-medium underline decoration-white/40 underline-offset-4 hover:decoration-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white';

// `actions` is rendered under the title (follow, review, compare, share).
const CourseHeader = ({ course, stats, actions }) => {
    const [showAllLecturers, setShowAllLecturers] = useState(false);

    const rating = stats?.avgRecommendation || null;
    const reviewsCount = stats?.total || course.ratingsCount || 0;
    const lecturers = course.lecturers || [];
    const hiddenLecturers = Math.max(0, lecturers.length - MAX_LECTURERS);
    const facts = [
        course.department,
        course.courseNumber,
        course.credits != null && `${course.credits} נק"ז`,
        course.academicInstitution,
    ].filter(Boolean);

    return (
        <>
            <Banner>
                <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
                    <div className="min-w-0 flex-[1_1_28rem]">
                        <p className="text-sm text-hero-soft sm:text-base">{facts.join(' · ')}</p>
                        <h1 className="mt-2 break-words text-3xl font-extrabold leading-[1.1] sm:text-5xl">
                            {course.title}
                        </h1>
                        {lecturers.length > 0 && (
                            <p className="mt-3 sm:text-lg">
                                {lecturers.length > 1 ? 'מלמדים: ' : 'מרצה: '}
                                {lecturers.slice(0, MAX_LECTURERS).map((lecturer, index) => (
                                    <React.Fragment key={lecturer._id || index}>
                                        {index > 0 && ', '}
                                        <Link to={`/lecturer/${getLecturerSlug(lecturer)}`} className={LINK_CLASS}>
                                            {lecturer.name}
                                        </Link>
                                    </React.Fragment>
                                ))}
                                {hiddenLecturers > 0 && (
                                    <>
                                        {' '}
                                        <button type="button" onClick={() => setShowAllLecturers(true)} className={LINK_CLASS}>
                                            ועוד {hiddenLecturers}
                                        </button>
                                    </>
                                )}
                            </p>
                        )}
                        <div className="mt-6">{actions}</div>
                    </div>

                    {rating !== null ? (
                        <BannerScore rating={rating} caption={`המלצה, לפי ${reviewsCount} ביקורות`} />
                    ) : (
                        <BannerNoScore caption="הביקורת הראשונה תקבע את הציון" />
                    )}
                </div>
            </Banner>

        <Modal
            isOpen={showAllLecturers}
            onClose={() => setShowAllLecturers(false)}
            title={`כל המרצים של הקורס (${course.lecturers?.length || 0})`}
            size="xl"
        >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {course.lecturers?.map((lecturer, index) => (
                    <Link
                        key={index}
                        to={`/lecturer/${getLecturerSlug(lecturer)}`}
                        onClick={() => setShowAllLecturers(false)}
                        className="group flex items-center gap-3 rounded-card border border-slate-200 p-3 transition-colors duration-ui hover:border-accent-lecturer hover:bg-accent-lecturer-tint"
                    >
                        <Initials name={lecturer.name} />
                        <span className="min-w-0 font-semibold text-slate-900">{lecturer.name}</span>
                    </Link>
                ))}
            </div>
        </Modal>
        </>
    );
};

export default CourseHeader;
