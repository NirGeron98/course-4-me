import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Building, Mail, Award, BookOpen, Hash } from 'lucide-react';
import Modal from '../common/Modal';

const LecturerHeader = ({ lecturer, courses, reviews = [], renderStars }) => {
    const [showAllCourses, setShowAllCourses] = useState(false);

    // Calculate real-time statistics from reviews
    const stats = useMemo(() => {
        if (!reviews.length) {
            return null;
        }

        const total = reviews.length;
        const avgClarity = reviews.reduce((sum, r) => sum + (r.clarity || 0), 0) / total;
        const avgResponsiveness = reviews.reduce((sum, r) => sum + (r.responsiveness || 0), 0) / total;
        const avgAvailability = reviews.reduce((sum, r) => sum + (r.availability || 0), 0) / total;
        const avgOrganization = reviews.reduce((sum, r) => sum + (r.organization || 0), 0) / total;
        const avgKnowledge = reviews.reduce((sum, r) => sum + (r.knowledge || 0), 0) / total;

        const overallRating = (avgClarity + avgResponsiveness + avgAvailability + avgOrganization + avgKnowledge) / 5;

        return {
            total,
            overallRating: overallRating.toFixed(1)
        };
    }, [reviews]);

    // Use calculated stats from reviews if available, otherwise use lecturer data
    const displayRating = stats ? parseFloat(stats.overallRating) :
        (lecturer.averageRating ? parseFloat(lecturer.averageRating) : null);
    const reviewsCount = stats ? stats.total : (lecturer.ratingsCount || 0);

    // Limit courses display
    const maxCoursesToShow = 4;
    const coursesToShow = courses.slice(0, maxCoursesToShow);
    const remainingCourses = courses.length > maxCoursesToShow ? courses.length - maxCoursesToShow : 0;

    // Determine grid columns based on number of courses to show
    const getGridCols = (count) => {
        if (count === 1) return 'grid-cols-1 max-w-sm mx-auto';
        if (count === 2) return 'grid-cols-2 max-w-lg mx-auto';
        if (count === 3) return 'grid-cols-2 lg:grid-cols-3 max-w-2xl mx-auto';
        return 'grid-cols-2 xl:grid-cols-4 max-w-4xl mx-auto';
    };

    return (
        <div className="relative overflow-hidden shadow-card-lg">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800"></div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-10">
                {/* Lecturer Name and Icon - Centered at top */}
                <div className="flex items-center justify-center gap-3 sm:gap-4 mb-3 sm:mb-8">
                    <div className="hidden sm:block bg-white/20 backdrop-blur-md border border-white/30 rounded-card-lg p-3 shadow-card shrink-0">
                        <User className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                    </div>
                    <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-tight">
                        {lecturer.name}
                    </h1>
                </div>

                {/* Content below - lecturer details with rating on the side */}
                <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-3 lg:gap-8">
                    {/* Lecturer Details - Centered */}
                    <div className="flex w-full flex-col items-center text-center flex-1">
                        {/* Lecturer Meta - Compact Pills */}
                        <div className="flex flex-wrap gap-2 mb-3 sm:mb-6 justify-center">
                            {lecturer.department && (
                                <div className="bg-white/25 backdrop-blur-sm border border-white/20 px-3 py-1 sm:py-1.5 rounded-card flex items-center gap-2 text-xs sm:text-sm font-medium text-white">
                                    <Building className="w-3.5 h-3.5" />
                                    {lecturer.department}
                                </div>
                            )}
                            {lecturer.email && (
                                <div className="bg-white/25 backdrop-blur-sm border border-white/20 px-3 py-1 sm:py-1.5 rounded-card flex items-center gap-2 text-xs sm:text-sm font-medium text-white">
                                    <Mail className="w-3.5 h-3.5" />
                                    {lecturer.email}
                                </div>
                            )}
                            {lecturer.academicInstitution && (
                                <div className="bg-white/25 backdrop-blur-sm border border-white/20 px-3 py-1 sm:py-1.5 rounded-card flex items-center gap-2 text-xs sm:text-sm font-medium text-white">
                                    <Building className="w-3.5 h-3.5" />
                                    {lecturer.academicInstitution}
                                </div>
                            )}
                        </div>

                        {/* Courses Section - Centered */}
                        {coursesToShow.length > 0 && (
                            <div className="w-full sm:mb-6">
                                <div className={`bg-white/15 backdrop-blur-md border border-white/20 rounded-card p-2.5 sm:p-4 shadow-card w-full ${getGridCols(coursesToShow.length)}`}>
                                    <div className="flex flex-col items-center gap-2 sm:gap-4">
                                        {/* Courses Label */}
                                        <div className="flex items-center gap-2 text-white font-semibold">
                                            <BookOpen className="w-4 h-4" />
                                            <span>קורסים:</span>
                                        </div>

                                        {/* Courses Grid - Always centered */}
                                        <div className="flex flex-col gap-3 items-center w-full">
                                            <div className={`grid gap-2 sm:gap-3 w-full ${getGridCols(coursesToShow.length)}`}>
                                                {coursesToShow.map((course) => (
                                                    <Link
                                                        key={course._id}
                                                        to={`/course/${course.courseNumber}`}
                                                        className="bg-white/20 backdrop-blur-sm border border-white/20 rounded-card p-2 sm:p-3 hover:bg-white/30 hover:scale-105 transition-all duration-ui group cursor-pointer w-full"
                                                    >
                                                        <div className="font-semibold text-white text-sm mb-1 group-hover:text-white/90 text-center">
                                                            {course.title}
                                                        </div>
                                                        <div className="text-white/80 text-xs group-hover:text-white/70 flex items-center justify-center gap-2 flex-wrap">
                                                            <span className="flex items-center gap-1">
                                                                <Hash className="w-3 h-3" />
                                                                {course.courseNumber}
                                                            </span>
                                                            <span>•</span>
                                                            <span className="flex items-center gap-1">
                                                                <Award className="w-3 h-3" />
                                                                {course.credits} נק"ז
                                                            </span>
                                                        </div>
                                                    </Link>
                                                ))}
                                            </div>

                                            {remainingCourses > 0 && (
                                                <button
                                                    onClick={() => setShowAllCourses(true)}
                                                    className="bg-purple-500/80 backdrop-blur-md border border-purple-400/50 rounded-card px-4 py-1.5 sm:py-2 shadow-card hover:bg-purple-400/80 hover:scale-105 transition-all cursor-pointer sm:mt-2"
                                                >
                                                    <span className="text-white font-semibold text-sm">
                                                        +{remainingCourses} קורסים נוספים
                                                    </span>
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Rating Section - On the left side */}
                    {displayRating && (
                        <div className="flex-shrink-0 order-first lg:order-last">
                            <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-card px-4 py-2 lg:p-6 shadow-card">
                                <div className="flex items-center gap-3 lg:block lg:text-center">
                                    <div className="text-xl lg:text-3xl font-bold text-white lg:mb-3">
                                        {displayRating.toFixed(1)}
                                    </div>
                                    <div className="flex justify-center gap-1 lg:mb-3">
                                        {renderStars(displayRating, 'w-5 h-5')}
                                    </div>
                                    <div className="text-white/90 text-sm font-medium">
                                        <span className="hidden lg:inline">מבוסס על </span>
                                        {reviewsCount} ביקורות
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* All courses popup */}
            <Modal
                isOpen={showAllCourses}
                onClose={() => setShowAllCourses(false)}
                title={`כל הקורסים של ${lecturer.name} (${courses.length})`}
                size="full"
            >
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                                {courses.map((course) => (
                                    <Link
                                        key={course._id}
                                        to={`/course/${course.courseNumber}`}
                                        onClick={() => setShowAllCourses(false)}
                                        className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-card p-4 hover:shadow-card hover:scale-105 transition-all duration-ui group"
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                                                <BookOpen className="w-4 h-4" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h4 className="font-semibold text-gray-800 group-hover:text-purple-700 transition-colors text-sm mb-2 leading-tight">
                                                    {course.title}
                                                </h4>
                                                <div className="space-y-1">
                                                    <div className="text-xs text-gray-600 flex items-center gap-1">
                                                        <Hash className="w-3 h-3" />
                                                        <span>קוד קורס: {course.courseNumber}</span>
                                                    </div>
                                                    <div className="text-xs text-gray-600 flex items-center gap-1">
                                                        <Award className="w-3 h-3" />
                                                        <span>{course.credits} נק"ז</span>
                                                    </div>
                                                    {course.academicInstitution && (
                                                        <div className="text-xs text-gray-600 flex items-center gap-1">
                                                            <Building className="w-3 h-3" />
                                                            <span>{course.academicInstitution}</span>
                                                        </div>
                                                    )}
                                                </div>
                                                <p className="text-xs text-purple-600 mt-2 font-medium">
                                                    לחץ לצפייה בקורס
                                                </p>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
            </Modal>
        </div>
    );
};

export default LecturerHeader;