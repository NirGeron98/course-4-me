import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    BookOpen, Hash, Award, Building,
    BookMarked, Users, Star, ThumbsUp
} from 'lucide-react';
import { getLecturerSlug } from '../../utils/slugUtils';
import Modal from '../common/Modal';

const CourseHeader = ({ course, stats }) => {
    const [showAllLecturers, setShowAllLecturers] = useState(false);

    const renderStars = (rating, size = 'w-4 h-4') => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const decimal = rating - fullStars;

        for (let i = 0; i < fullStars; i++) {
            stars.push(<Star key={i} className={`${size} fill-yellow-400 text-yellow-400`} />);
        }

        if (decimal > 0 && fullStars < 5) {
            const percentage = Math.round(decimal * 100);
            stars.push(
                <div key="partial" className={`relative ${size}`}>
                    <Star className={`${size} text-gray-300 absolute`} />
                    <div className="overflow-hidden" style={{ width: `${percentage}%` }}>
                        <Star className={`${size} fill-yellow-400 text-yellow-400`} />
                    </div>
                </div>
            );
        }

        const emptyStars = 5 - Math.ceil(rating);
        for (let i = 0; i < emptyStars; i++) {
            stars.push(<Star key={`empty-${i}`} className={`${size} text-gray-300`} />);
        }

        return stars;
    };

    const displayRating = stats?.avgRecommendation || null;
    const reviewsCount = stats?.total || course.ratingsCount || 0;

    const maxLecturersToShow = 4;
    const lecturersToShow = course.lecturers?.slice(0, maxLecturersToShow) || [];
    const remainingLecturers = course.lecturers?.length > maxLecturersToShow
        ? course.lecturers.length - maxLecturersToShow
        : 0;

    return (
        <div className="relative overflow-hidden shadow-card-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800"></div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-10">
                {/* Course Name and Icon - Centered at top */}
                <div className="flex items-center justify-center gap-3 sm:gap-4 mb-3 sm:mb-8">
                    <div className="bg-white/20 backdrop-blur-md border border-white/30 hidden rounded-card-lg p-3 sm:block sm:p-4 shadow-card shrink-0">
                        <BookOpen className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                    </div>
                    <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-tight text-center">
                        {course.title}
                    </h1>
                </div>

                {/* One centered course-information block keeps every detail visually connected to the title. */}
                <div className="flex flex-col items-center gap-3 sm:gap-5">
                    <section className="w-full max-w-4xl rounded-card-lg border border-white/20 bg-white/15 p-2.5 sm:p-4 shadow-card backdrop-blur-md" aria-label="פרטי הקורס">
                        <dl className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                            <div className="flex items-center gap-2 rounded-card border border-white/20 bg-white/15 px-2.5 py-1 sm:px-3 sm:py-2 text-white">
                                <Hash className="h-4 w-4 shrink-0 text-white/80" aria-hidden="true" />
                                <div className="text-right leading-tight">
                                    <dt className="sr-only text-[11px] sm:not-sr-only font-medium text-white/65">מספר קורס</dt>
                                    <dd className="text-sm font-semibold" dir="ltr">{course.courseNumber}</dd>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 rounded-card border border-white/20 bg-white/15 px-2.5 py-1 sm:px-3 sm:py-2 text-white">
                                <Award className="h-4 w-4 shrink-0 text-white/80" aria-hidden="true" />
                                <div className="text-right leading-tight">
                                    <dt className="sr-only text-[11px] sm:not-sr-only font-medium text-white/65">נקודות זכות</dt>
                                    <dd className="text-sm font-semibold">{course.credits} נק"ז</dd>
                                </div>
                            </div>
                            {course.academicInstitution && (
                                <div className="flex items-center gap-2 rounded-card border border-white/20 bg-white/15 px-2.5 py-1 sm:px-3 sm:py-2 text-white">
                                    <Building className="h-4 w-4 shrink-0 text-white/80" aria-hidden="true" />
                                    <div className="text-right leading-tight">
                                        <dt className="sr-only text-[11px] sm:not-sr-only font-medium text-white/65">מוסד לימודים</dt>
                                        <dd className="text-sm font-semibold">{course.academicInstitution}</dd>
                                    </div>
                                </div>
                            )}
                            {course.department && (
                                <div className="flex items-center gap-2 rounded-card border border-white/20 bg-white/15 px-2.5 py-1 sm:px-3 sm:py-2 text-white">
                                    <BookMarked className="h-4 w-4 shrink-0 text-white/80" aria-hidden="true" />
                                    <div className="text-right leading-tight">
                                        <dt className="sr-only text-[11px] sm:not-sr-only font-medium text-white/65">מחלקה</dt>
                                        <dd className="text-sm font-semibold">{course.department}</dd>
                                    </div>
                                </div>
                            )}
                        </dl>

                        {lecturersToShow.length > 0 && (
                            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 border-t border-white/20 pt-2.5 sm:mt-3 sm:pt-3">
                                <div className="flex items-center gap-1.5 text-sm font-semibold text-white">
                                    <Users className="h-4 w-4" aria-hidden="true" />
                                    <span>{course.lecturers.length > 1 ? 'מרצים:' : 'מרצה:'}</span>
                                </div>
                                <div className="flex flex-wrap justify-center gap-2">
                                    {lecturersToShow.map((lecturer, index) => (
                                        <Link
                                            key={index}
                                            to={`/lecturer/${getLecturerSlug(lecturer)}`}
                                            className="rounded-card border border-white/20 bg-white/20 px-3 py-1 text-sm font-medium text-white transition-all duration-ui hover:bg-white/30 sm:py-1.5 hover:scale-105"
                                        >
                                            {lecturer.name}
                                        </Link>
                                    ))}
                                    {remainingLecturers > 0 && (
                                        <button
                                            onClick={() => setShowAllLecturers(true)}
                                            className="rounded-card border border-emerald-300/50 bg-emerald-500/80 px-3 py-1.5 text-sm font-semibold text-white transition-all duration-ui hover:scale-105 hover:bg-emerald-400/80"
                                        >
                                            +{remainingLecturers} מרצים נוספים
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}
                    </section>

                    {displayRating !== null && (
                        <div className="w-full sm:w-auto">
                            <div className="rounded-card border border-white/30 bg-white/20 px-4 py-2 shadow-card sm:px-5 sm:py-3 backdrop-blur-md">
                                <div className="flex items-center justify-center gap-3 sm:block sm:text-center">
                                    <div className="text-xl sm:text-2xl font-bold text-white">{displayRating.toFixed(1)}</div>
                                    <div className="flex justify-center gap-1 sm:my-1.5">{renderStars(displayRating, 'h-4 w-4')}</div>
                                    <div className="text-sm font-medium text-white/90"><span className="hidden sm:inline">ציון ההמלצה מתוך </span>{reviewsCount} ביקורות</div>
                                    <div className="mt-1 hidden items-center justify-center gap-1 text-xs sm:flex text-white/70">
                                        <ThumbsUp className="h-3 w-3" />
                                        <span>מבוסס על קריטריון ההמלצה בלבד</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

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
                                className="group rounded-card border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-4 transition-all duration-ui hover:scale-105 hover:shadow-card"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-sm font-bold text-white">
                                        {lecturer.name.split(' ').map(word => word[0]).join('').slice(0, 2)}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="font-semibold text-gray-800 transition-colors group-hover:text-emerald-700">{lecturer.name}</p>
                                        <p className="mt-1 text-xs text-gray-500">לחץ לצפייה בפרופיל</p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </Modal>
            </div>
        </div>
    );
};

export default CourseHeader;
